//! 134 Bussen till London: de fyra stoppen (korpen, den röda bussen, pelikanen, klocktornet). Som kapstaden.rs och berlin.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/134-bussen-till-london/dockor/bygg.py, lagren och måtten: ../klipp-london.py. Alla mått i fönstrets px (1640 × 923, ca 834 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 470. Marken har djup: `pp(y)` är hur fort en punkt på höjden y glider (1 vid djuren), så att gatan, husen och gräskanten hänger ihop.
//! Klocktornet står långt bort och är bakom de nära husen tills bussen har rullat förbi dem. Klippen utifrån (helbild, urtavlan, helbild) ritas av london_vag.rs.
use crate::{blink, bump, fonster, gulkrita, kopenhamn::{bild, i_fonstret_med, krus, ringar}, kopenhamn_matt::BAGERI_LITEN, london_matt::*, london_rader::*, mjuk, paris::{defs, dis, liv_sak, mul, narbild, pa, senare, skugga, stall, vind, vrid, Mat, Pose}, paris_matt::Bild, paris_vag::glimt, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Korp, Buss, Pelikan, Torn }
use Djur::*;

pub const LONDON: Land = Land { bakgrund: "london.jpg", nara: Some(("", 1.)), saker: &[(GRAS.0, GRAS.1, 0.001, 0.)], liv: Some((gatan, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;
pub const MARKEN: f64 = 806.;

// ---- staden: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
fn pp(y: f64) -> f64 { 0.15 + 0.85 * (y - HORISONT) / (MARKEN - HORISONT) }
/// x i bild för en punkt på marken, `xw` = platsen räknad vid djurens linje
fn mark_x(xw: f64, y: f64, s: f64) -> f64 { 820. + (xw - s - 820.) * pp(y) }
pub const HUS_Y: f64 = 716.;
const HUS_H: f64 = 560.;
/// lagrets x per stopp
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::london_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("london: bakgrunden hinner runt ett varv {s:.0}"); } f.map(|f| f.lag_x) }) }
/// gatorna (från, till, husen till) vid djurens linje. Emellan är det park: korpen, och pelikanens damm. Den sista gatan är kajen vid klocktornet, där de nära husen står i stället (`Torn`)
fn gatorna() -> [[f64; 3]; 3] { let l = lagen(); [[l[0] - 12000., l[0] - 400., l[0] - 470.], [l[1] - 1500., l[1] + 1550., l[1] + 1450.], [l[3] - 1770., l[3] + 9000., 0.]] }
/// parkens träd: (stopp, mitten från stoppets mitt, botten, höjd, stort?)
const PARK: [(usize, f64, f64, f64, bool); 13] = [(0, 60., 744., 440., false), (0, 1080., 744., 460., false), (2, -900., 744., 450., false), (2, 250., 744., 430., false), (2, 1280., 744., 470., false), (2, 2330., 744., 460., false), (0, -290., 758., 580., true), (0, 560., 758., 600., true), (2, -1450., 758., 560., true), (2, -420., 758., 590., true), (2, 760., 758., 600., true), (2, 1800., 758., 570., true), (3, 1560., 758., 520., true)];          // två djup: de små först, de stora framför, samma fart i varje djup
/// molnen högt på himlen: x i bakgrundens varv, y, höjd
const MOLNEN: [(f64, f64, f64); 4] = [(260., 190., 74.), (1180., 128., 60.), (2050., 210., 80.), (2830., 140., 64.)];
/// husraden är genomskinlig 20 av 1597 px i varje ände: nästa bit läggs så här långt bort, så att väggarna möts
pub const OMLOTT: f64 = 0.972;
fn gatan<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { gata(t, bx, HUS_Y, ctx) }
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit. hus_y: husens fot (lägre tal = längre bort, i helbilden utifrån)
pub fn gata<'a>(t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen(); let upp = 14. / 18. * (HUS_Y - hus_y);
    let moln = crate::kopenhamn::molnen(t, bx, MOLN, &MOLNEN, ctx);
    let w = HUS_H * RAD.1; let steg = w * OMLOTT;
    let gator: Vec<Svgr<'a>> = gatorna().iter().map(|&[a, b, hus_slut]| {
        let (g0, g1) = (if hus_slut == 0. { KAJ_Y } else { hus_y + 20. }, 1100.); let kant = |xw: f64, y: f64| mark_x(xw, y, s).clamp(-1200., 3400.); if kant(a, g0) >= 3399. && kant(a, g1) >= 3399. || kant(b, g1) <= -1199. && kant(b, g0) <= -1199. { return Svgr::empty(); }
        let form = |y0: f64, y1: f64, ut: f64| format!("M{:.1} {y0:.1} L{:.1} {y0:.1} L{:.1} {y1:.1} L{:.1} {y1:.1} Z", kant(a - ut, y0), kant(b + ut, y0), kant(b + ut, y1), kant(a - ut, y1));
        let hus: Vec<Svgr<'a>> = if hus_slut == 0. { vec![] } else { let (h0, h1) = (mark_x(a + 90., HUS_Y, s), mark_x(hus_slut, HUS_Y, s)); (0..9).filter_map(|i| { let x = h1 - w - steg * i as f64; if !(-w - 20. ..2900.).contains(&x) || x + 0.3 * w < h0 { return None; }
            ctx.get_image(RAD.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={hus_y - HUS_H} width={w + 1.} height={HUS_H} preserveAspectRatio="none" filter="url(#pdis)" />)) }).collect() };
        // trottoaren med kantsten längs husen, och körbanan
        let utan_hus = hus.is_empty();
        fframes::svgr!(<g><path d={form(g0, g1, 16.)} fill="#D8D3CA" /><path d={form(g0 + 14., g1, 0.)} fill={GATA_F} /><path d={form(g0 + 14., g0 + 30., 0.)} fill="#3C465C" opacity="0.10" />{hus}{if utan_hus { Svgr::empty() } else { fframes::svgr!(<path d={form(hus_y - 3., g0 + 7., 16.)} fill="#E4DFD5" />) }}{if utan_hus { Svgr::empty() } else { fframes::svgr!(<path d={form(hus_y - 3., hus_y + 12., 0.)} fill="#3C465C" opacity="0.16" />) }}<path d={form(g0 + 6., g0 + 14., 16.)} fill="#B9B7B4" /></g>)
    }).collect();
    // staden vid horisonten: husradens siluett i en enda disig ton (inga fönster eller dörrar som visar skalan), långt bakom gräset och med träden längst bort framför. Den glider lika sakta som himlen, så att den aldrig läses som små hus
    // bredvid de stora (Sanna 29/12: "houses are very large and then small next to eachother"). Alla hus på gatan har en och samma storlek. Där floden börjar (`vk`) tar vid_floden över
    let bak: Svgr<'a> = { let (h, fot) = (100., HORISONT + 3.); let w = h * RAD_LANGT.1; let x0 = mark_x(0., HORISONT, s); let steg = w * OMLOTT; let i0 = ((-1150. - x0) / steg).floor(); let vk = (l[3] - s - 1100.).clamp(-1150., 3400.);
        let hus: Vec<Svgr<'a>> = (0..20).map(|i| ctx.get_image(RAD_LANGT.0).map(|im| fframes::svgr!(<image href={im.href()} x={x0 + (i0 + i as f64) * steg} y={fot - h} width={w + 1.} height={h} preserveAspectRatio="none" />)).into()).collect();
        // träden framför: mjuka kronor i samma blågröna ton som bakgrundens trädrad
        let kronor: String = { let b = 46.; let j0 = ((-1190. - x0) / b).floor(); (0..88).map(|j| { let n = j0 + j as f64; let r = 33. + 9. * (n * 2.39).sin() + 6. * (n * 5.17).sin(); let x = x0 + n * b; format!("M{:.1} {fot} a{:.1} {r:.1} 0 0 1 {:.1} 0 Z ", x - 1.25 * r, 1.25 * r, 2.5 * r) }).collect() };
        fframes::svgr!(<g><clipPath id="lo-stad"><rect x="-1150" y="0" width={vk + 1150.} height="900" /></clipPath><g clip-path="url(#lo-stad)"><filter id="lo-dimma" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.05 0 0 0 0.69  0 0.05 0 0 0.78  0 0 0.05 0 0.82  0 0 0 0.9 0" /></filter><g filter="url(#lo-dimma)">{hus}</g><path d={kronor} fill="#9CC3C6" /></g></g>) };
    // kiosken med fisk och pommes, på trottoaren framför husen: det första vi ser när bussen börjar rulla
    let kx = mark_x(l[0] - 640., HUS_Y, s); let kiosken = kiosken("lo-gatukiosk", t - crate::london_vag::stoppen()[0].start.t0, kx, hus_y + 10., 350., true, ctx);          // till höger om bussen i första bilden, aldrig bakom den (Sanna 28/12)
    let trad: Vec<Svgr<'a>> = PARK.iter().map(|&(i, dx, y, h, stor)| { let x = mark_x(l[i] + dx, y + 40., s); stall(t, if stor { TRAD } else { TRAD_UNGT }, x, y - upp, h, dx.rem_euclid(200.) < 100., 0., ctx) }).collect();
    fframes::svgr!(<g>{defs()}{flygplanet(t, ctx)}{moln}{tornet_langt(t, l[3] - s, ctx)}{bak}{gator}{kiosken}{trad}</g>)
}
/// kiosken med kafékvinnan (samma hus och kvinna som i 126), och fatet med fisk och pommes på disken: `FAT` i husets px (1662 × 1341): mitten, foten, bredden
pub const FAT: [f64; 3] = [446., 1146., 370.];
/// t: sekunder från att hon syns. Hon vinkar en gång och står sedan stilla (Sanna 28/12)
pub fn kiosken<'a>(id: &str, t: f64, x: f64, y: f64, h: f64, maten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * BAGERI_LITEN.1; if !(-w..2400. + w).contains(&x) { return Svgr::empty(); } let k = h / 1341.; let fat = if maten { bild(FISKPOMMES_LITEN, x - w / 2. + FAT[0] * k, y - h + FAT[1] * k, FAT[2] * k / FISKPOMMES_LITEN.1, false, ctx) } else { Svgr::empty() };
    fframes::svgr!(<g>{skugga(x, y, 0.5 * w, 0.5)}{bild(BAGERI_LITEN, x, y, h, false, ctx)}{i_fonstret_med(id, (t * 1.25 + 0.2).clamp(0., 5.99), x, y, h, true, false, ctx)}{fat}</g>)
}
/// ett litet flygplan högt på himlen åt höger, från det att den röda bussen har rullat iväg tills pelikanen kliver fram. (s från stopp 3:s början, s över himlen, y). Malin nämner det inte
const FLYG: [f64; 3] = [-7., 17., 98.];
fn flygplanet<'a>(t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { static T0: std::sync::OnceLock<f64> = std::sync::OnceLock::new(); let u = (t - T0.get_or_init(|| crate::london_vag::stoppen()[2].start.t0 + FLYG[0])) / FLYG[1]; if !(0. ..1.).contains(&u) { return Svgr::empty(); }
    let y = FLYG[2] - 16. * u + 2.5 * (TAU * t / 4.3).sin(); fframes::svgr!(<g transform={format!("rotate(-1.5 820 {y:.1})")}>{bild(FLYGPLAN, -120. + 1880. * u, y + 27., 54., false, ctx)}</g>) }

// ---- klocktornet ----
/// tornet i fönstret: foten, höjden, och så fort det glider. När bussen står still är mitten vid TORN_X
const TORN_Y: f64 = 712.; const TORN_H: f64 = 632.; const TORN_P: f64 = 0.35; const TORN_X: f64 = 1060.;
/// kajens kant: floden syns ner till hit, och gatan börjar
const KAJ_Y: f64 = 802.;
fn torn_x(x0: f64) -> f64 { TORN_X + (x0 - KLOCKTORNET.x) * TORN_P }
/// staden vid floden glider som tornet. Dess vänsterkant är alltid gömd bakom de nära husen
fn tornet_langt<'a>(t: f64, x0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let vk = x0 - 1100.; if !(-8000. ..1700.).contains(&vk) { return Svgr::empty(); } let tt = tiden(); vid_floden("lo-flod", t, torn_x(x0), TORN_Y, TORN_H, [vk, vk, KAJ_Y + 2.], minut(tt, t - tt.t0), ctx) }
/// platsen vid klocktornet, samma i fönstret, utifrån och i slutet: floden, husen på andra sidan, tornet på stenkajen och bron därifrån åt höger. (x, y): tornets fot, h: tornets höjd.
/// I fönstret (lo-flod) är de halvstora husen vid kajen lika disiga som de på andra sidan, så att de syns stå längre bort än gatans stora hus (Sanna 29/12).
/// `ner`: flodens vänsterkant upptill och nedtill, och hur långt ner i bild vattnet går
#[allow(clippy::too_many_arguments)]
pub fn vid_floden<'a>(id: &str, t: f64, x: f64, y: f64, h: f64, ner: [f64; 3], min: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = h / TORN_H; let [v0, v1, yn] = ner; let y0 = y - 58. * k; let nara = k > 1.25; let rad = if nara { RAD } else { RAD_LITEN };
    let hus = |b: Bild, x: f64, y: f64, h: f64| -> Svgr<'a> { let w = h * b.1; if !(-w..1980.).contains(&x) { return Svgr::empty(); } ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - h} width={w + 1.} height={h} preserveAspectRatio="none" />)).into() };
    let (hl, hn, hb) = (176. * k, 318. * k, 150. * k); let (wl, wn, wb) = (hl * RAD_LANGT.1, hn * rad.1, hb * BRO.1);
    let langt: Vec<Svgr<'a>> = (0..9).map(|i| hus(RAD_LANGT, x + 30. * k + i as f64 * wl * OMLOTT, y0 + 2., hl)).collect();
    let nara_hus: Vec<Svgr<'a>> = (1..8).map(|i| hus(rad, x - 104. * k - i as f64 * wn * OMLOTT, y - 8. * k, hn)).collect();
    let bro: Vec<Svgr<'a>> = (0..5).map(|i| bild(BRO, x + 58. * k + wb * (i as f64 + 0.5) - 3. * k * i as f64, y + 2. * k, hb, false, ctx)).collect();
    let kl = format!("{id}-klipp"); let (kv, kh) = (x - 6000. * k, x + 76. * k);
    fframes::svgr!(<g>{dis("lo-dis", 0.42)}{dis("lo-dis2", if id == "lo-flod" { 0.42 } else { 0.16 })}<clipPath id={kl.clone()}><path d={format!("M{v0:.1} -900 L4000 -900 L4000 {yn:.1} L{v1:.1} {yn:.1} L{v0:.1} {y0:.1} Z")} /></clipPath>
        <g clip-path={format!("url(#{kl})")}><rect x="-300" y={y0} width="4300" height={yn - y0} fill="#8FBFD6" /><rect x="-300" y={y0} width="4300" height={7. * k} fill="#6FA3BC" opacity="0.5" /><g filter="url(#lo-dis)">{langt}</g>
            {krus(t, 0.6 * (x - 820.) + 4000., y0 + 14. * k, yn - 4., 1920., 0.62 * k)}{bro}
            <rect x={kv} y={y - 14. * k} width={kh - kv} height={36. * k} fill="#BFB5A3" /><rect x={kv} y={y - 14. * k} width={kh - kv} height={9. * k} fill="#DAD2C3" /><rect x={kv} y={y + 18. * k} width={kh - kv} height={6. * k} fill="#5F8FA8" opacity="0.55" /><g filter="url(#lo-dis2)">{nara_hus}</g></g>
        {skugga(x, y - 5. * k, 0.5 * h * TORN.1, 0.8)}{torn(x, y - 5. * k, h, !nara && h < 460., min, ctx)}</g>)
}
/// urtavlans mitt och radie i fönstret
pub(crate) fn tavlan(x0: f64) -> [f64; 3] { [torn_x(x0) + TAVLA[0] * TORN_H, TORN_Y - 5. - TORN_H + TAVLA[1] * TORN_H, TAVLA[2] * TORN_H] }
/// provets klocka när stopp 4 börjar
pub(crate) fn klockan0() -> f64 { tiden().t0 }
/// stopp 4:s egna tider, och när det börjar på provets klocka (som `t` i landskapet)
struct Klockslaget { t0: f64, hopp: f64 }
fn tiden() -> &'static Klockslaget { static L: std::sync::OnceLock<Klockslaget> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::london_vag::stoppen(); let g = &f[3]; Klockslaget { t0: g.start.t0, hopp: slagen(g.t.namn).hopp } }) }
/// den långa visarens vinkel: en minut i tre, och rakt upp efter hoppet
fn minut(k: &Klockslaget, t: f64) -> f64 { visarvinkel(t - k.hopp) }
/// u: s sedan hoppet började. Hoppar på 0,18 s och studsar tillbaka lite
pub fn visarvinkel(u: f64) -> f64 { -6. + 6. * mjuk(u / 0.18) + 1.5 * bump(u, 0.14, 0.2) - 0.6 * bump(u, 0.32, 0.18) }
/// tornet med foten på (x, botten): bilden, urtavlan på den tomma skivan (TAVLA: mitten och radien i delar av höjden) och visarna
pub fn torn<'a>(x: f64, botten: f64, h: f64, liten: bool, min: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let r = TAVLA[2] * h; let (cx, cy) = (x + TAVLA[0] * h, botten - h + TAVLA[1] * h);
    fframes::svgr!(<g>{bild(if liten { TORN_LITEN } else { TORN }, x, botten, h, false, ctx)}{bild(URTAVLA_LITEN, cx, cy + r, 2. * r, false, ctx)}{visare(cx, cy, r, min)}</g>)
}
/// visarna: klockan tre, den långa på `min` grader från tolvan. Rundade, mörkblå, utan skarp spets
pub fn visare<'a>(cx: f64, cy: f64, r: f64, min: f64) -> Svgr<'a> {
    let arm = |v: f64, l: f64, b: f64| fframes::svgr!(<path transform={format!("translate({cx:.2} {cy:.2}) rotate({v:.2})")} d={format!("M{:.2} {:.2} L{:.2} {:.2} Q0 {:.2} {:.2} {:.2} L{:.2} {:.2} Q0 {:.2} {:.2} {:.2} Z", -b / 2., 0.16 * r, -0.32 * b, -l + 0.4 * b, -l - 0.5 * b, 0.32 * b, -l + 0.4 * b, b / 2., 0.16 * r, 0.16 * r + 0.5 * b, -b / 2., 0.16 * r)} fill="#33436B" />);
    fframes::svgr!(<g>{arm(90. + min / 12., 0.50 * r, 0.115 * r)}{arm(min, 0.74 * r, 0.085 * r)}<circle cx={cx} cy={cy} r={0.085 * r} fill="#33436B" /><circle cx={cx} cy={cy} r={0.035 * r} fill="#D9B25A" /></g>)
}
/// klockslaget syns: en mjuk gul kritring går ut från urtavlan och tonar bort. u: s sedan slaget
pub fn ring<'a>(cx: f64, cy: f64, r: f64, u: f64) -> Svgr<'a> {
    let en = |u: f64, k: f64| { if !(0. ..2.2).contains(&u) { return Svgr::empty(); } let v = 1. - (1. - u / 2.2).powi(2); fframes::svgr!(<circle cx={cx} cy={cy} r={r * (1.08 + 1.25 * v)} fill="none" stroke="#F6C945" stroke-width={(0.13 - 0.07 * v) * r * k} opacity={0.85 * k * mjuk(u / 0.12) * (1. - mjuk((u - 0.7) / 1.5))} />) };
    fframes::svgr!(<g>{en(u, 1.)}{en(u - 0.35, 0.6)}</g>)
}
/// det stora ögonblickets tider: ut till tornet, 42, närbilden, visaren hoppar, 43, slag 1, vidbilden, slag 2 och 3, 44, in till bussen igen
#[derive(Clone, Copy)]
pub struct Slagen { pub ut: f64, pub m42: f64, pub nar: f64, pub hopp: f64, pub m43: f64, pub slag: [f64; 3], pub vid: f64, pub m44: f64, pub inn: f64 }
pub fn slagen(namn: f64) -> Slagen { let ut = namn + R41 + 1.2; let m42 = ut + 0.7; let nar = m42 + R42 + 0.9; let hopp = nar + 1.; let m43 = hopp + 0.6; let s = m43 + R43 + 0.7; let m44 = s + 5.2 + 1.2; Slagen { ut, m42, nar, hopp, m43, slag: [s, s + 2.6, s + 5.2], vid: s + 1.9, m44, inn: m44 + R44 + 1.6 } }
/// klippen utifrån
pub(crate) fn utifran(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; djur == Torn && { let m = slagen(tt.namn); t >= m.ut && t < m.inn } }

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::London(Korp), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// korpen: hoppar upp på stenmuren
pub const KORPEN: Stopp = Stopp { djur: "korp", rigg: include_str!("../../../../avsnitt/134-bussen-till-london/dockor/korp/korp-rigg.json"), hojd: KORP_HOJD, fot: KORP_FOT, nos_x: 60., x: 1090.,
    kliv_d: 2.0, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// den röda bussen: x är dess mitt när den har rullat fram
pub const RODA: Stopp = Stopp { djur: "rod-buss", x: 930., kliv: 560., kliv_d: 2.5, handling: Handling::London(Buss), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// pelikanen: kliver fram ur vassen till dammens kant
pub const PELIKANEN: Stopp = Stopp { djur: "pelikan", rigg: include_str!("../../../../avsnitt/134-bussen-till-london/dockor/pelikan/pelikan-rigg.json"), hojd: PELIKAN_HOJD, fot: PELIKAN_FOT, nos_x: 60., x: 1230.,
    kliv: 270., kliv_d: 2.4, handling: Handling::London(Pelikan), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 41, 42, 43, 46, 47 (44 i klippet utifrån, se `Slagen`)
pub const KLOCKTORNET: Stopp = Stopp { djur: "klocktorn", x: 1200., kliv_d: 2.7, kryp: 640., handling: Handling::London(Torn), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        Korp => { let a = (t.m_handl + R07 + 1.).max(t.handl + STEN[5] + 0.3); let rad = a + 0.7; let b = rad + R08 + 1.3; narbild(&mut t, a, rad, b, b + 0.4); }          // stenen är undan, bäret i närbild
        Buss => { let a = t.m_handl + R14 + 0.9; let rad = a + 1.2; let b = rad + R15 + 1.2; narbild(&mut t, a, rad, b, b + 0.3); let d = 1.7; t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }   // röda bussen hinner rulla iväg före vårt tut
        Pelikan => { t.m_handl = t.handl + DOPP[2] + 0.45; let a = t.m_handl + R20 + 1.; let rad = a + 0.6; let b = rad + R21 + 1.4; let d = t.m_handl - t.handl - 0.6; senare(&mut t, d); narbild(&mut t, a, rad, b, b + 0.4); }
        Torn => {
            t.kliv = [t.vem + R40 + 0.3, t.vem + R40 + 0.3 + stopp.kliv_d]; t.pop = t.kliv[1] + 0.3; t.namn = t.pop + 0.4; let m = slagen(t.namn);
            t.handl = m.ut; t.m_handl = m.m42; t.k2 = m.nar; t.harm = m.nar; t.m_harm = m.m43; t.k3 = m.inn; t.nick = m.inn + 0.2; t.hejda = m.inn + 0.9; t.tut = t.hejda + R46 + 1.;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// lugn vila, samma i fönstret, i fikan och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Korp => Pose { v: vec![("huvud", 2.2 * s(3.3, 0.)), ("vinge", 1. * s(2.7, 0.2))], ..Default::default() },
        Pelikan => Pose { v: vec![("huvud", 1.5 * s(3.9, 0.)), ("vinge", 1. * s(3.1, 0.3))], ..Default::default() },
        _ => Pose::default(),
    }
}

// ---- 1: korpen ----
/// stenmuren: höjden, foten. Ovansidan: MUR_TOPP (del av höjden)
const MUR_H: f64 = 184.; const MUR_Y: f64 = 812.;
pub const TOPP_Y: f64 = MUR_Y - MUR_H * (1. - MUR_TOPP);
/// den platta stenen och bäret: x från korpens fot, höjderna. Bäret ligger mitt under stenen
const STEN_H: f64 = 36.; const BAR_H: f64 = 27.;
/// s efter handlingen: böjer sig, tar tag, lyft, har klivit åt sidan, lägger ner, står rakt igen
pub const STEN: [f64; 6] = [0.1, 0.7, 1.45, 1.8, 2.3, 3.1];
/// så långt åt vänster flyttar korpen stenen
const UNDAN: f64 = 92.;
/// böjer sig ner med näbben (0–1): kroppen fram, benen kvar, huvudet ner
pub fn bojer(p: &mut Pose, u: f64) { p.hel += PLOCK[0] * u; p.v.push(("huvud", PLOCK[1] * u)); p.glid.push(("huvud", [PLOCK[2] * u, PLOCK[3] * u])); }
/// hur böjd korpen är och hur långt åt sidan den har klivit, u: s sedan handlingen började
fn plockar(u: f64) -> (f64, f64) { let [a, g, l, k, n, s] = STEN; (mjuk((u - a) / (g - a - 0.05)) - 0.5 * fonster(u, g + 0.15, k, 0.45) - mjuk((u - n - 0.1) / 0.5), mjuk((u - l + 0.15) / (k - l + 0.15)) - mjuk((u - s + 0.45) / 0.45)) }
/// korpen tar bäret, s från klippet efter närbilden: börjar böja sig, tar bäret, står rakt med bäret i näbben. Den står kvar där den tog det
const TAR: [f64; 3] = [-1.75, -1.05, -0.35];
fn tar(u: f64) -> (f64, f64) { let v = mjuk((u - TAR[0]) / (TAR[1] - TAR[0] - 0.05)); (v - mjuk((u - TAR[1] - 0.1) / (TAR[2] - TAR[1] - 0.1)), 0.14 * v) }
/// uppskuttet på muren: s in i klivet när stjärten har dykt, när den lämnar marken, och när den landar
const HOPP: [f64; 3] = [0.35, 0.6, 1.2];

// ---- 2: den röda bussen ----
/// höjden, hjulens linje, tegelmurens vänstra kant, höjd och fot (murens höjd döljer nedre våningen)
const ROD_H: f64 = 440.; const ROD_Y: f64 = 786.; const RMUR_X: f64 = 330.; const RMUR_H: f64 = 214.; const RMUR_Y: f64 = 812.;
/// så här långt efter klippet öppnas och stängs dörrarna
pub const DORR: [f64; 2] = [0.45, 2.7];
fn oppen(u: f64) -> f64 { mjuk((u - DORR[0]) / 0.8) - mjuk((u - DORR[1]) / 0.8) }
/// när den röda bussen rullar iväg, och hur långt (fönstrets px) den har kommit
pub(crate) fn ivag(tt: &Tider, t: f64) -> f64 { let u = t - tt.hejda - 0.7; if u <= 0. { 0. } else { 1700. * (u / 3.6).min(1.6).powi(2) } }
/// den röda bussen från sidan, med hjulen på (x, botten). v: hur långt den rullat (px), o: dörrarna 0–1 öppna
pub fn rod_buss<'a>(id: &str, x: f64, botten: f64, h: f64, v: f64, o: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let b = if liten { ROD_BUSS_LITEN } else { ROD_BUSS }; let w = h * b.1; let (vx, vy) = (x - w / 2., botten - h); let [dx, dy, db, dh] = DORRAR; let (dx, dy, db, dh) = (vx + dx * w, vy + dy * h, db * w, dh * h);
    let dorrar = if o > 0.001 { let blad = |fil: &str, x: f64| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={dy} width={db / 2. + 0.6} height={dh} preserveAspectRatio="none" />)); let g = 0.44 * db * o;
        fframes::svgr!(<g><clipPath id={format!("{id}-dorr")}><rect x={dx} y={dy} width={db} height={dh} rx={0.04 * db} /></clipPath><g clip-path={format!("url(#{id}-dorr)")}><rect x={dx} y={dy} width={db} height={dh} fill="#6B4A44" /><rect x={dx} y={dy + 0.86 * dh} width={db} height={0.14 * dh} fill="#C9BBA6" /><rect x={dx} y={dy + 0.93 * dh} width={db} height={0.07 * dh} fill="#A99A86" /><rect x={dx + 0.47 * db} y={dy} width={0.06 * db} height={0.88 * dh} rx={0.03 * db} fill="#F0C24B" /><rect x={dx} y={dy} width={db} height={0.05 * dh} fill="#3C2B2C" opacity="0.35" />{blad(DORR_V.0, dx - g)}{blad(DORR_H.0, dx + db / 2. + g)}</g></g>) } else { Svgr::empty() };
    // hjulen rullar: fem små bultar i navet
    let nav: Vec<Svgr<'a>> = HJULEN.iter().map(|&[hx, hy, hr]| { let (hx, hy, r) = (vx + hx * w, vy + hy * h, hr * h); let g = -v / r; let bult: Vec<Svgr<'a>> = (0..5).map(|i| { let a = g + TAU * i as f64 / 5.; fframes::svgr!(<circle cx={hx + 0.27 * r * a.cos()} cy={hy + 0.27 * r * a.sin()} r={0.065 * r} fill="#8C8478" />) }).collect(); fframes::svgr!(<g>{bult}</g>) }).collect();
    fframes::svgr!(<g>{bild(b, x, botten, h, false, ctx)}{dorrar}{nav}</g>)
}
/// ljuset som blänker till i en rad fönster, från vänster till höger. y: del av höjden, u: s sedan det började
fn blanker<'a>(x: f64, botten: f64, h: f64, rad: [f64; 3], u: f64) -> Svgr<'a> { let w = h * ROD_BUSS.1; let g: Vec<Svgr<'a>> = (0..3).map(|i| glimt(x - w / 2. + w * (rad[0] + (rad[1] - rad[0]) * i as f64 / 2.), botten - h * (1. - rad[2]), 0.085 * h, u - 0.22 * i as f64)).collect(); fframes::svgr!(<g>{g}</g>) }

// ---- 3: pelikanen ----
/// dammen: mitten från pelikanens fot, bottenkanten, bredden. Vattnet där näbben doppas: `VATTEN` är ytans höjd i fönstret
const DAMM_X: f64 = -470.; const DAMM_Y: f64 = 852.; const DAMM_B: f64 = 830.; const VATTEN: f64 = 806.;
/// vassen som den står i: mitten från platsen där den börjar, höjden
const VASS_X: f64 = 90.; const VASS_H: f64 = 440.;
/// påsen i vila, utan fisk: hopfälld (längs näbben, ut från den)
pub const PASE_VILA: [f64; 2] = [0., -0.45];
/// s efter handlingen: näbben på väg ner, i vattnet, uppe med fisken, fisken sväljs
pub const DOPP: [f64; 4] = [0.1, 0.95, 2.0, 3.9];
/// näbben ner i vattnet (0–1)
pub fn doppar(p: &mut Pose, u: f64) { p.hel += DOPPA[0] * u; p.v.push(("huvud", DOPPA[1] * u)); p.glid.push(("huvud", [DOPPA[2] * u, DOPPA[3] * u])); }
/// lugna steg: benen mot varandra, kroppen gungar lite
pub fn gar(p: &mut Pose, fas: f64, a: f64) { let q = (PI * fas).sin(); p.v.push(("ben", 17. * q * a)); p.v.push(("ben-bort", -17. * q * a)); p.v.push(("huvud", 2.5 * (TAU * fas).sin() * a)); }
/// vilar på bänken: benen under kroppen och näbben mot bröstet (0–1)
pub fn vilar(p: &mut Pose, u: f64) { p.v.push(("huvud", VILAR[0] * u)); p.glid.push(("huvud", [VILAR[1] * u, VILAR[2] * u])); for d in ["ben", "ben-bort"] { p.glid.push((d, [0., VILAR[3] * u])); } }

/// det som glider förbi före och efter stoppet: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        // parkens grind och den stora rosenbusken glider förbi efter korpen
        Korp => &[(GRIND, 1010., 786., 400.), (GRAS, 1480., 806., 78.), (ROSBUSKE, 1880., 802., 292.)],
        Buss => &[],
        Pelikan => &[(GRAS, -1180., 806., 74.), (TELEFON, 900., 794., 372.), (VASS_LITEN, 1230., 800., 210.), (GRAS, 1330., 806., 78.)],
        Torn => &[],
    }
}

impl StoppFilm {
    /// var riggens fot är (lagret), skalan och posen
    fn lo_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t); p.kring = match djur { Korp => KORP_HOFT, Pelikan => PELIKAN_HOFT, _ => self.stopp.fot };
        match djur {
            Korp => {
                let u = t - tt.kliv[0];
                if u < HOPP[1] {          // huvudet nere bakom muren, bara stjärten syns och vickar till. Sedan dyker den
                    let v = mjuk(u / HOPP[0]); p.v.push(("vinge", GOM[3])); p.hel = GOM[2] + 7. * (TAU * 1.5 * (t - tt.vem)).sin() * fonster(t, tt.vem + 0.2, tt.vem + 1.6, 0.25);
                    return ([self.lag_x + GOM[0], TOPP_Y + GOM[1] + 150. * v], rs, p);
                }
                let v = ((u - HOPP[1]) / (HOPP[2] - HOPP[1])).clamp(0., 1.); let land = bump(u, HOPP[2] - 0.02, 0.35); let (y0, h) = (300., 150.);
                let y = TOPP_Y + y0 * (1. - v) - 4. * h * v * (1. - v); p.v.push(("vinge", -16. * (PI * v).sin())); p.v.push(("huvud", 7. * land)); p.hel -= 4. * land;
                let (ner, steg) = plockar(t - tt.handl); let (n2, s2) = tar(t - tt.k3); let (ner, steg) = (ner + n2, steg + s2); bojer(&mut p, ner.max(0.)); let b = (PI * steg).sin(); p.v.push(("ben", 11. * b)); p.v.push(("ben-bort", -11. * b));
                p.v.push(("huvud", -13. * fonster(t, tt.k2 + 0.35, tt.k3 + TAR[0], 0.4) - 9. * bump(t, tt.nick, 0.9)));          // huvudet på sned, och en nick upp mot bussen
                self.benen_kvar(&mut p); ([self.lag_x + 26. * (1. - v) - UNDAN * steg, y], rs, p)
            }
            Pelikan => {
                let u = ((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])).clamp(0., 1.); let v = mjuk(u); let a = fonster(t, tt.kliv[0], tt.kliv[1] - 0.05, 0.25); let strack = v * self.stopp.kliv; gar(&mut p, strack / 52., a);
                let w = t - tt.handl; let ner = mjuk((w - DOPP[0]) / (DOPP[1] - DOPP[0])) - mjuk((w - DOPP[1] - 0.35) / (DOPP[2] - DOPP[1] - 0.35)); doppar(&mut p, ner);
                p.v.push(("huvud", 15. * fonster(w, DOPP[2] + 1.35, DOPP[3] + 0.1, 0.35)));          // näbben upp när fisken glider ner i påsen
                let pas = t - tt.k2; p.glid.push(("pase-skala", [0.05 * mjuk((w - DOPP[3] + 0.5) / 0.4), PASE * mjuk((w - DOPP[3] + 0.5) / 0.4) * (1. + 0.22 * (TAU * 1.25 * pas).sin() * fonster(t, tt.k2 + 0.3, tt.k3 - 0.5, 0.4)) * (1. - mjuk((t - tt.k3 - 0.2) / 0.8))]));
                p.v.push(("vinge", 9. * (TAU * 2.4 * (t - tt.nick)).sin() * fonster(t, tt.nick, tt.nick + 1.1, 0.2))); p.v.push(("huvud", 9. * bump(t, tt.nick, 1.2)));
                self.benen_kvar(&mut p); ([self.lag_x + self.stopp.kliv * (1. - v), MARKEN - 5. * (PI * strack / 52.).sin().abs() * a], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// kroppen lutar kring höften, men benen står kvar lodrätt på samma ställe
    fn benen_kvar(&self, p: &mut Pose) { for d in ["ben", "ben-bort"] { let c = [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])]; let g = pa(vrid(-p.hel, p.kring), c[0], c[1]); p.v.push((d, -p.hel)); p.glid.push((d, [g[0] - c[0], g[1] - c[1]])); } }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn lo_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.lo_lage(djur, t); if matches!(djur, Buss | Torn) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn lo_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        // raka klipp: halvbilden på det Malin berättar om, från strax före handlingen till k2
        if matches!(djur, Korp | Pelikan) && t >= tt.handl - 0.25 && t < tt.k2 { return if djur == Korp { (Prov::i_bild([x - 70., TOPP_Y - 130.]), 1.85) } else { (Prov::i_bild([x - 130., 604.]), 1.85) }; }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Korp => [x + 15., TOPP_Y - 50.], Buss => [x + self.stopp.kliv - 60., ROD_Y - 0.72 * ROD_H], Pelikan => [x + self.stopp.kliv - 170., 540.], Torn => [torn_x(x + self.stopp.kryp), 190.] });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], if djur == Korp { 2.8_f64 } else { 2.3 }.powf(1. - u));
        }
        match djur { Korp => (Prov::i_bild([x + STEN_X + 140., TOPP_Y - 137.]), 2.5), Buss => (Prov::i_bild([x - ROD_H * ROD_BUSS.1 * (0.5 - DORRAR[0] - DORRAR[2] / 2.) + 62., ROD_Y - ROD_H * (1. - DORRAR[1] - DORRAR[3] / 2.)]), 2.6), Pelikan => (Prov::i_bild([x + PASE_BILD[0], PASE_BILD[1]]), 3.2), Torn => hel }
    }
    /// delens matris i riggens px: huvudets vridning och glid, och hela kroppens
    pub(crate) fn lo_mat(&self, p: &Pose, d: &str) -> Mat { let g = p.dx(d); mul(vrid(p.hel, p.kring), mul([1., 0., 0., 1., g[0], g[1]], vrid(p.g(d), [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])]))) }
    /// dockan i riggens px, som ka_docka (132): ytterkanten längst bak, delarna utan vit kant, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod.
    /// `i_nabb` ritas bakom huvudet och framför kroppen (stenen, bäret, fisken), i riggens px
    fn lo_docka<'a>(&self, l: &Lage, p: &Pose, i_nabb: Svgr<'a>, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        // påsen följer huvudet och buktar ut från näbbens underkant
        let tr = |d: &str| if d == "pase" { let k = p.dx("pase-skala"); let (x, y) = (self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])); format!("{} translate({x} {y}) rotate({NABB_V}) scale({:.4} {:.4}) rotate({}) translate({} {})", vr("huvud"), 1. + k[0], 1. + k[1], -NABB_V, -x, -y) } else { vr(d) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, tr(d))).collect();
        let en1 = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("london-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let fylld = p.dx("pase-skala")[1] > 0.005;
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { if !fylld || !matches!(d, "pase" | "kant-pase") { return en1(d, tr, filter); }
            fframes::svgr!(<g filter={filter.to_string()}>{en1(d, &vr("huvud"), "")}<g transform={tr.to_string()}><g clip-path={format!("url(#{id}-pase)")}>{en1(d, "", "")}</g></g></g>) };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let klipp = if fylld { let (x, y) = (self.rv(&["delar", "pase", "vridpunkt", "0"]), self.rv(&["delar", "pase", "vridpunkt", "1"])); fframes::svgr!(<clipPath id={format!("{id}-pase")}><rect x={x - 2000.} y={y} width="4000" height="2000" transform={format!("rotate({NABB_V} {x} {y})")} /></clipPath>) } else { Svgr::empty() };
        let mut ut: Vec<Svgr<'a>> = vec![klipp, gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        let mitt = lager.iter().position(|(d, _)| *d == "pase" || *d == "huvud").unwrap_or(0); let mut i_nabb = Some(i_nabb);
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i == mitt { ut.extend(i_nabb.take()); }
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) {
                // korpens öga är mörkt på ett mörkt huvud: en ljus, gråblå rund fläck under ögat, som följer huvudet
                if rigg == "korp" { let o = |i: &str| self.rv(&["oga", "0", i]); ut.push(fframes::svgr!(<g transform={tr.clone()}><ellipse cx={o("0")} cy={o("1")} rx={1.32 * o("2")} ry={1.42 * o("2")} fill="#C3D0E2" /></g>)); }
                ut.push(self.ansikte(l, tr.clone()));
            }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i fikan och slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn lo_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, i_nabb: Svgr<'a>, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.lo_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, i_nabb, &format!("fri-{}{id}", self.stopp.djur), ctx) }
    /// en sak i näbben: bilden med `fast` (delar av bilden) på näbbens spets, h hög, i riggens px. Ritas i hela kroppens vridning, så bara huvudets matris behövs
    pub fn lo_nabb<'a>(&self, p: &Pose, b: Bild, h: f64, fast: [f64; 2], vinkel: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let c = self.lo_tipp(p); let q = pa(vrid(-p.hel, p.kring), c[0], c[1]); let w = h * b.1;
        ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({:.2} {:.2}) rotate({:.2})", q[0], q[1], vinkel - p.hel)} x={-fast[0] * w} y={-fast[1] * h} width={w} height={h} preserveAspectRatio="none" />)).into()
    }
    /// näbbens spets i riggens px
    pub fn lo_tipp(&self, p: &Pose) -> [f64; 2] { let n = if self.stopp.djur.starts_with("korp") { KORP_NABB } else { PELIKAN_NABB }; pa(self.lo_mat(p, "huvud"), n[0], n[1]) }

    pub(crate) fn lo_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.lo_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x);
        let mut l = self.lage(t); l.gul[1] = 13. / rs; l.gl = 1.;
        let fot = self.stopp.fot; let docka = |id: &str, i_nabb: Svgr<'a>| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.4 * l.andas), -fot[0], -fot[1])}>{self.lo_docka(&l, &p, i_nabb, id, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx);
        let scen = match djur {
            Korp => {
                let u = t - tt.handl; let gomd = t - tt.kliv[0] < HOPP[1] + 0.5 * (HOPP[2] - HOPP[1]); let mur = fframes::svgr!(<g>{skugga(x0 + 20., MUR_Y - 2., 0.5 * MUR_H * STENMUR.1, 0.9)}{bild(STENMUR, x0 + 20., MUR_Y, MUR_H, false, ctx)}</g>);
                // stenen: ligger på bäret, följer näbben från greppet, och ligger sedan bredvid
                let ligger = |dx: f64| bild(FLATSTEN, x0 + STEN_X + dx, TOPP_Y + 5., STEN_H, false, ctx); let bar_ = |y: f64| fframes::svgr!(<g><ellipse cx={x0 + STEN_X} cy={TOPP_Y + 2.} rx="13" ry="3.5" fill="#3C465C" opacity="0.28" />{bild(BAR, x0 + STEN_X, y, BAR_H, false, ctx)}</g>);
                let i_tag = u >= STEN[1] && u < STEN[4]; let i_nabb = if i_tag { self.lo_nabb(&p, FLATSTEN, STEN_H / rs, [0.93, 0.45], 0., ctx) } else if t >= tt.k3 + TAR[1] { self.lo_nabb(&p, BAR, BAR_H / rs, [0.5, 0.42], 0., ctx) } else { Svgr::empty() };
                let saker = fframes::svgr!(<g>{if u >= STEN[1] && t < tt.k3 + TAR[1] { bar_(TOPP_Y + 3.) } else { Svgr::empty() }}{if u < STEN[1] { ligger(0.) } else if u >= STEN[4] { ligger(-UNDAN) } else { Svgr::empty() }}</g>);
                let korp = if syns { docka("korp", i_nabb) } else { Svgr::empty() };
                fframes::svgr!(<g>{if gomd { fframes::svgr!(<g><clipPath id="lmur"><rect x={x0 - 700.} y="-200" width="1500" height={TOPP_Y + 200. + 60.} /></clipPath><g clip-path="url(#lmur)">{korp.clone()}</g></g>) } else { Svgr::empty() }}{mur}{if gomd { Svgr::empty() } else { fframes::svgr!(<g><ellipse cx={x + 6.} cy={TOPP_Y + 3.} rx={78. * (1. - 0.5 * mjuk((TOPP_Y - q[1]) / 120.))} ry="8" fill="url(#gatskugga)" /></g>) }}{saker}{if gomd { Svgr::empty() } else { korp }}{i(GRAS, -330., 822., 66.)}{i(GRAS, 420., 826., 74.)}</g>)
            }
            Buss => {
                let v = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let ut = ivag(tt, t); let bx = x0 + self.stopp.kliv * (1. - v) - ut; let rullat = self.stopp.kliv * v + ut; let w = ROD_H * ROD_BUSS.1; let gung = 1.4 * (TAU * 2.1 * t).sin() * (fonster(t, tt.kliv[0], tt.kliv[1], 0.3) + mjuk(ut / 200.)).min(1.) + 1.3 * (TAU * 1.1 * t).sin() * (1. - mjuk((t - tt.kliv[0]) / 0.3));      // går på tomgång bakom muren, annars står bilden helt still i 3 s
               
                let o = if t >= tt.k2 && t < tt.k3 { oppen(t - tt.k2) } else { 0. }; let pop = 1. + 0.025 * bump(t, tt.pop, 0.45); let g = t - tt.pop;
                let form = |id: &str, o: f64| fframes::svgr!(<g transform={format!("translate({bx:.1} {:.1}) scale({pop:.4}) translate({:.1} {:.1})", ROD_Y + gung, -bx, -ROD_Y)}>{rod_buss(id, bx, ROD_Y, ROD_H, rullat, o, false, ctx)}</g>);
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("rodbuss", vec![form("rbk", 0.)], g, 14., [bx, ROD_Y - ROD_H / 2.], [bx - w / 2. - 50., ROD_Y - ROD_H - 50., w + 100., ROD_H + 100.]) } else { Svgr::empty() };
                let bussen = if (-w..2300.).contains(&bx) { fframes::svgr!(<g>{skugga(bx, ROD_Y - 2., 0.5 * w, 1.)}{gul}{form("rb", o)}{blanker(bx, ROD_Y, ROD_H, FONSTER_NED, t - tt.handl)}{blanker(bx, ROD_Y, ROD_H, FONSTER_UPP, t - tt.handl - 1.1)}</g>) } else { Svgr::empty() };
                let mw = RMUR_H * ROD_MUR.1; let mx = x0 + RMUR_X + mw / 2.;
                fframes::svgr!(<g>{bussen}{skugga(mx, RMUR_Y - 2., 0.5 * mw, 0.9)}{bild(ROD_MUR, mx, RMUR_Y, RMUR_H, false, ctx)}{i(ROSBUSKE, RMUR_X + 0.74 * mw, 832., 190.)}</g>)
            }
            Pelikan => {
                let w = t - tt.handl; let fisk = w >= DOPP[1] + 0.15 && w < DOPP[3]; let djup = mjuk((w - DOPP[0]) / 0.8) - mjuk((w - DOPP[2] + 0.25) / 0.2);
                // fisken sitter i näbbens spets och glider sedan in i näbben (bakom påsen)
                let inn = mjuk((w - DOPP[2] - 1.5) / 0.4); let i_nabb = if fisk { let m = self.lo_mat(&p, "huvud"); let k = |a: [f64; 2], b: [f64; 2]| [a[0] + (b[0] - a[0]) * inn, a[1] + (b[1] - a[1]) * inn]; let c = k(PELIKAN_NABB, PASE_MITT); let c = pa(m, c[0], c[1]); let q = pa(vrid(-p.hel, p.kring), c[0], c[1]); let h = 50. / rs * (1. - 0.4 * inn); let bw = h * FISK.1;
                    ctx.get_image(FISK.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({:.2} {:.2}) rotate({:.2})", q[0], q[1], 9. * (TAU * 3. * w).sin() * (1. - inn) - p.hel)} x={-0.72 * bw} y={-0.5 * h} width={bw} height={h} preserveAspectRatio="none" />)).into() } else { Svgr::empty() };
                let damm = bild(DAMM, x0 + DAMM_X, DAMM_Y, DAMM_B / DAMM.1, false, ctx); let tipp = self.lo_tipp(&p); let nx = x + (tipp[0] - fot[0]) * rs;
                let pel = if syns { fframes::svgr!(<g>{skugga(x + 8., MARKEN - 1., 88., 1.)}{docka("pelikan", i_nabb)}</g>) } else { Svgr::empty() };
                // näbben går ner i vattnet: dammens främre del ligger framför den, med ringar där den doppas
                let framfor = if w > DOPP[0] && w < DOPP[2] + 0.4 { fframes::svgr!(<g><clipPath id="lvatten"><rect x={x0 + DAMM_X - DAMM_B / 2.} y={VATTEN} width={DAMM_B - 30.} height="120" /></clipPath><g clip-path="url(#lvatten)">{damm.clone()}</g></g>) } else { Svgr::empty() };
                let plask = if w > DOPP[1] - 0.25 && w < DOPP[2] + 1.6 { ringar(t, nx.min(x0 + DAMM_X + DAMM_B / 2. - 90.), VATTEN + 1., 62., (djup.max(0.) + 0.7 * fonster(w, DOPP[1], DOPP[2] + 0.9, 0.5)).min(1.)) } else { Svgr::empty() };
                let vass = |b: Bild, dx: f64, y: f64, h: f64, f: f64| stall(t, b, x0 + dx, y, h, false, 1.1 * vind(t, f) + 2.2 * bump(t, tt.kliv[0] + 0.1, 0.9), ctx);
                fframes::svgr!(<g>{damm}{vass(VASS_LITEN, -770., 800., 190., 0.4)}{pel}{framfor}{plask}{vass(VASS, self.stopp.kliv + VASS_X, 818., VASS_H, 1.3)}{vass(VASS_LITEN, self.stopp.kliv + 270., 822., 230., 2.1)}{i(GRAS, -40., 838., 58.)}</g>)
            }
            Torn => {          // `gata` ligger 40 px högre än landskapet (savann-prov: BG_Y)
                // de nära husen döljer tornet utom toppen tills bussen har rullat förbi dem
                let w = NARA_H * RAD.1; let hus = |n: f64, vand: bool| bild(RAD, x0 + NARA_R - w * (0.5 + OMLOTT * n), 802., NARA_H, vand, ctx); let g = t - tt.pop; let tx = torn_x(x0);
                let gul = if (0. ..2.6).contains(&g) { let b = TORN_H * TORN.1; let form = || torn(tx, TORN_Y - 5., TORN_H, false, visarvinkel(-1.), ctx); fframes::svgr!(<g transform="translate(0 -40)">{gulkrita::kontur("torn", vec![form()], g, 13., [tx, TORN_Y - TORN_H / 2.], [tx - b / 2. - 50., TORN_Y - TORN_H - 50., b + 100., TORN_H + 100.])}{form()}</g>) } else { Svgr::empty() };
                fframes::svgr!(<g>{gul}{hus(1., false)}{skugga(x0 + NARA_R - w / 2., 800., 0.5 * w, 0.6)}{hus(0., false)}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// de nära husen vid stopp 4: höjden, och högra kanten från stoppets mitt
const NARA_H: f64 = 600.; const NARA_R: f64 = -485.;
/// blinkningarna i slutet
pub fn blinkar(t: f64) -> f64 { 1. - blink(t, &[2.2, 6.1, 10.4, 15.3, 19.6, 24.2, 28.8, 33.1, 37.]) }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("london-rutor.json")).expect("london-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn lo_skarven_inte_i_mitten() { let mut ok = true; for f in crate::london_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn lo_tiderna_gar_framat() {
        for (d, s) in [(Korp, KORPEN), (Buss, RODA), (Pelikan, PELIKANEN), (Torn, KLOCKTORNET)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
        // tornet syns inte före stopp 4, och är bakom husen tills bussen har rullat fram
        let f = crate::london_vag::stoppen(); let fore = torn_x(f[3].lag_x - f[2].s(f[2].t.slut) - crate::london_vag::FIKA[1]); assert!(fore > 1640. + 120., "tornet i fikapausen {fore:.0}");
        let (a, b) = (KLOCKTORNET.x + KLOCKTORNET.kryp, KLOCKTORNET.x); let w = TORN_H * TORN.1 / 2.; assert!(a + NARA_R > torn_x(a) + w && b + NARA_R < torn_x(b) - w, "husen och tornet");
    }
}
