//! 128 Bussen till Berlin: de fyra stoppen (sparven, spårvagnen, vildsvinet, stenbjörnen). Byggd av paris.rs delar: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/128-bussen-till-berlin/dockor/bygg.py, lagren och måtten: ../klipp-berlin.py. Alla mått i fönstrets px (1640 × 923). Grader som i SVG: + = medurs.
//! Marken har djup: `pp(y)` är hur fort en punkt på höjden y glider (1 vid djuren), så att skenorna, trottoaren och gräskanten hänger ihop med husen.
use crate::{berlin_matt::*, berlin_rader::*, bump, fonster, gulkrita, mjuk, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use crate::{paris::{defs, narbild, senare, skugga, stall, steg, Pose, MARKEN}, paris_matt::Bild};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Sparv, Vagn, Svin, Bjorn }
use Djur::*;

pub const BERLIN: Land = Land { bakgrund: "berlin.jpg", nara: Some(("", 1.)), saker: &[(LYKTA.0, LYKTA.1, 0.001, 0.)], liv: Some((gatan, crate::paris::liv_sak)) };
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;

// ---- staden: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
/// hur fort marken glider på höjden y: 0,15 vid horisonten, 1 vid djuren
fn pp(y: f64) -> f64 { 0.15 + 0.85 * (y - HORISONT) / (MARKEN - HORISONT) }
/// x i bild för en punkt på marken, `xw` = platsen räknad vid djurens linje
fn mark_x(xw: f64, y: f64, s: f64) -> f64 { 820. + (xw - s - 820.) * pp(y) }
const HUS_Y: f64 = 716.;
const HUS_H: f64 = 560.;
/// tv-tornet långt bort i staden (Sanna 28/12): platsen räknad från vildsvinet vid djurens linje, och höjden vid horisonten
const TORN_LANGT: [f64; 2] = [4450., 330.];
/// trottoaren längs husen slutar här, sedan kommer spåren
/// skenorna: det bortre spåret och det närmre (två skenor var)
const SPAR: [[f64; 2]; 2] = [[798., 808.], [833., 849.]];      // hjulens underkant + 40: allt i `gata` ritas 40 px högre upp än djuren (BG_Y i kresa-savann)
/// sidogatan där spåren kommer fram mellan husen, och tomrummet efter sista huset där de svänger in igen: bredd vid djurens linje
const GRAND: f64 = 520.;
/// kurvan ut ur sidogatan: så långt bort börjar raka spåret (till vänster om spårvagnen när den står)
const KURVA: f64 = 130.;
/// (första husradens slut, sidogatans mitt, andra husradens slut, gräsets början) vid djurens linje
fn staden() -> [f64; 4] { let l = lagen(); let slut = l[2] - 1650.; let b = HUS_H * GATA_KORT.1 / pp(HUS_Y); [slut - b - GRAND, slut - b - GRAND / 2., slut, l[2] - 1250.] }
pub(crate) fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| crate::berlin_vag::stoppen().map(|f| f.lag_x)) }
/// den stora trottoaren framför häcken och boden vid sparvens stopp slutar här (vid djurens linje, från sparven)
const PLATTA: f64 = 900.;
/// parkens träd (mitten räknad från vildsvinet), botten, höjd, ek?
const PARK: [(f64, f64, f64, bool); 11] = [(-1000., 752., 500., false), (-560., 742., 420., true), (-250., 752., 520., false), (640., 746., 470., false), (1010., 760., 600., true), (1560., 748., 480., false), (2080., 760., 590., true), (2560., 748., 480., false), (3080., 758., 560., true), (3600., 748., 500., false), (4150., 758., 580., true)];
fn gatan<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { gata(t, bx, HUS_Y, ctx) }
/// allt bakom djuren, i bildens px. bx: hur långt bakgrunden glidit. hus_y: husens fot (lägre tal = längre bort)
pub fn gata<'a>(t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen(); let [a_slut, grand, b_slut, gras] = staden(); let ute = hus_y < HUS_Y; let lyft = HUS_Y - hus_y;
    let langt: Vec<Svgr<'a>> = [(180., 1.), (1290., 0.9), (2380., 1.05)].iter().flat_map(|&(start, k)| { let (h, w) = (96. * k, 96. * k * GATA_LANGT.1); let x = (start - bx).rem_euclid(3280.); [x, x - 3280.].into_iter().filter(move |x| (-w..2900.).contains(x)).map(move |x| (x, w, h)) })
        .filter_map(|(x, w, h)| ctx.get_image(GATA_LANGT.0).map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={HORISONT + 4. - h} width={w} height={h} preserveAspectRatio="none" />))).collect();
    // tornet vid horisonten med en egen husrad framför foten
    let tx = mark_x(l[2] + TORN_LANGT[0], HORISONT, s);
    let tornet = fframes::svgr!(<g><g opacity="0.85">{crate::kopenhamn::bild(TORN_LITEN, tx, HORISONT + 4., TORN_LANGT[1], false, ctx)}</g>{crate::kopenhamn::bild(GATA_LANGT, tx, HORISONT + 4., 96., false, ctx)}</g>);
    // husraderna: hela raden om och om igen fram till sidogatan, en kortare rad efter den
    let hx = |xw: f64| mark_x(xw, HUS_Y, s); let hus = |(fil, bh): Bild, x: f64| { let w = HUS_H * bh; if !(-w - 20. ..2900.).contains(&x) { return None; } ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={hus_y - HUS_H} width={w + 1.} height={HUS_H} preserveAspectRatio="none" filter="url(#pdis)" />)) };
    let w = HUS_H * GATA.1; let mut rad: Vec<Svgr<'a>> = (0..8).filter_map(|i| hus(GATA, hx(a_slut) - w - 0.977 * w * i as f64)).collect(); rad.extend(hus(GATA_KORT, hx(b_slut) - HUS_H * GATA_KORT.1));
    let trott = |a: f64, b: f64| { let (a, b) = (a.max(-900.), b.min(3400.)); if b <= a { Svgr::empty() } else { let w = b - a; fframes::svgr!(<g><rect x={a} y={hus_y - 3.} width={w} height="27" rx="5" fill="#DDD8CE" /><rect x={a} y={hus_y + 19.} width={w} height="7" rx="3" fill="#B3B4BA" /><rect x={a} y={hus_y - 2.} width={w} height="20" fill="url(#pner)" /><rect x={a} y={hus_y + 26.} width={w} height="14" fill="url(#pner)" opacity="0.7" /></g>) } };
    let trottoar = fframes::svgr!(<g>{trott(-9000., hx(a_slut) + 14.)}{trott(hx(b_slut) - HUS_H * GATA_KORT.1 - 14., hx(b_slut) + 22.)}</g>);
    // lindarna på trottoaren längs husen, och lyktorna mellan dem
    let gatutrad: Vec<Svgr<'a>> = (0..14).filter_map(|i| { let xw = l[0] - 2900. + 1050. * i as f64; if (xw - grand).abs() < 520. || xw > b_slut - 60. { return None; } let x = mark_x(xw, 736., s);
        Some(if i % 2 == 0 { stall(t, LIND_LAGT, x, 737. - lyft, 372., i % 4 == 0, 0., ctx) } else { stall(t, LYKTA, x, 737. - lyft, 300., false, 0., ctx) }) }).collect();
    // gräset i parken: kanten är en rak linje i marken
    let g0 = |y: f64| mark_x(gras, y, s); let park_syns = g0(930.).min(g0(640.)) < 1700.;
    let (gras_, trad) = if !park_syns { (Svgr::empty(), vec![]) } else {          // gräset ligger bakom husen, träden framför
        let trad: Vec<Svgr<'a>> = PARK.iter().map(|&(dx, y, h, ek)| stall(t, if ek { EK } else { LIND }, l[2] + dx - s, y, h, dx.rem_euclid(200.) < 100., 0., ctx)).collect();
        let y0 = HORISONT + 12.; let d = |ut: f64| { let v = |y: f64| (g0(y) - ut * pp(y)).max(-900.); format!("M{:.1} {y0} Q{:.1} 720 {:.1} 806 L{:.1} 1000 L3000 1000 L3000 {y0} Z", v(y0), v(720.) - 14., v(806.), v(1000.)) };
        let tuvor: Vec<Svgr<'a>> = (0..46).filter_map(|i| { let f = i as f64; let y = 690. + (f * 47.) % 215.; let xw = gras + 160. + f * 173.; let x = mark_x(xw, y, s); if !(-60. ..1700.).contains(&x) { return None; } let k = 0.5 + 0.7 * pp(y);
            Some(fframes::svgr!(<path d={format!("M{:.1} {y:.1} q{:.1} {:.1} {:.1} {:.1} M{x:.1} {y:.1} q0 {:.1} {:.1} {:.1} M{:.1} {y:.1} q{:.1} {:.1} {:.1} {:.1}", x - 8. * k, -3. * k, -9. * k, -7. * k, -14. * k, -11. * k, 2. * k, -19. * k, x + 8. * k, 3. * k, -8. * k, 8. * k, -13. * k)} fill="none" stroke="#7FA04E" stroke-width={4. * k} stroke-linecap="round" opacity="0.55" />)) }).collect();
        (fframes::svgr!(<g><path d={d(26.)} fill="#C9C6BE" /><path d={d(0.)} fill="url(#bgras)" />{tuvor}</g>), trad) };
    fframes::svgr!(<g>{defs()}{bdefs()}{langt}{tornet}{gras_}{skenor(s, ute)}{rad}{trottoar}{trad}<g opacity={1. - lyft / 50.}>{platta(s)}</g>{gatutrad}{ledningar(s, ute)}</g>)
}
pub(crate) fn bdefs<'a>() -> Svgr<'a> { fframes::svgr!(<g><linearGradient id="bgras" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9CC86" /><stop offset="0.45" stop-color="#A3BF6B" /><stop offset="1" stop-color="#94B45C" /></linearGradient>
    <radialGradient id="bmoln"><stop offset="0" stop-color="#EED9A9" stop-opacity="0.85" /><stop offset="0.55" stop-color="#EED9A9" stop-opacity="0.5" /><stop offset="1" stop-color="#EED9A9" stop-opacity="0" /></radialGradient>
    <radialGradient id="bsand" cx="0.5" cy="0.62" r="0.62"><stop offset="0.35" stop-color="#F0DBAE" /><stop offset="1" stop-color="#D3B47E" /></radialGradient>
    <linearGradient id="bstal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E959C" /><stop offset="0.5" stop-color="#EEF3F6" /><stop offset="1" stop-color="#8E959C" /></linearGradient></g>) }
/// den ljusa trottoaren närmast bussen, med kantsten bort mot gatan, fram till efter sparvens stopp
fn platta<'a>(s: f64) -> Svgr<'a> {
    let slut = lagen()[0] + PLATTA; let x = |y: f64| mark_x(slut, y, s); if x(806.) < -120. { return Svgr::empty(); }
    let y0 = 768.; let d = |dy: f64, ut: f64| format!("M-900 {:.1} L{:.1} {:.1} Q{:.1} {:.1} {:.1} {:.1} L{:.1} 1000 L-900 1000 Z", y0 + dy, x(y0) - 90. + ut, y0 + dy, x(y0) + ut, y0 + dy, x(806.) + ut, 806. + dy, x(1000.) + ut);
    let fog: Vec<Svgr<'a>> = (0..26).filter_map(|i| { let xw = ((s - 900.) / 300.).floor() * 300. + 300. * i as f64 - 1500.; if xw > slut - 60. { return None; } let (a, b) = (mark_x(xw, y0 + 8., s), mark_x(xw, 960., s)); if b < -200. && a < -200. || a > 1900. { return None; } Some(fframes::svgr!(<path d={format!("M{a:.1} {:.1} L{b:.1} 960", y0 + 8.)} stroke="#C4BCAE" stroke-width="4" opacity="0.55" />)) }).collect();
    fframes::svgr!(<g><path d={d(-6., 10.)} fill="#B3B4BA" /><path d={d(0., 0.)} fill="#E2DCD0" /><g>{fog}<path d={format!("M-900 836 L{:.1} 836", x(836.) - 16.)} stroke="#C4BCAE" stroke-width="4" opacity="0.55" /></g></g>)
}
/// kontaktledningen: en svag tråd över varje spår, på bygelns höjd, från stolpen på trottoaren efter sidogatan (rälsens kurva ligger före den) till sista stolpen vid spårets slut (Sanna 28/12: "spårvagn need line above too", sedan "make top lines more faint").
/// Trådarna går bara mellan stolpar, aldrig in i sidogatan. Stolparna står på trottoarkanten mellan lindarna och lyktorna och håller båda trådarna med en liten isolator
const LEDNING: [f64; 2] = [VAGN2[1] - (1. - BYGEL[1]) * VAGN2[0] + 41., VAGN_Y - (1. - BYGEL[1]) * VAGN_H + 41.];      // +40: som SPAR
const STOLP_Y: f64 = 768.;
fn ledningar<'a>(s: f64, ute: bool) -> Svgr<'a> {
    if ute { return Svgr::empty(); } let [_, grand, b_slut, _] = staden(); let l0 = lagen()[0]; let sx = |xw: f64| mark_x(xw, STOLP_Y, s);
    let (start, slut) = (grand + 330., b_slut + 40.); let (a, b) = (sx(start), sx(slut)); if b < -80. || a > 1900. { return Svgr::empty(); }
    let mut stolpar: Vec<f64> = (0..14).map(|i| l0 - 2900. + 525. + 1050. * i as f64).filter(|&x| x > start + 500. && x < slut - 300.).collect(); stolpar.extend([start, slut]);
    let trad: Vec<Svgr<'a>> = [(LEDNING[0], 1.8), (LEDNING[1], 2.2)].iter().map(|&(h, w)| fframes::svgr!(<path d={format!("M{:.1} {h:.1} L{:.1} {h:.1}", a.max(-80.), b.min(2400.))} stroke="#8E9AA3" stroke-width={w} opacity="0.7" />)).collect();
    let st: Vec<Svgr<'a>> = stolpar.iter().map(|&x| sx(x)).filter(|x| (-60. ..1720.).contains(x)).map(|x| { let topp = LEDNING[1] - 26.;
        fframes::svgr!(<g>{skugga(x, STOLP_Y - 1., 20., 0.8)}<rect x={x - 6.} y={topp} width="12" height={STOLP_Y - topp} rx="5" fill="#4F6B62" /><rect x={x - 6.} y={topp} width="4.5" height={STOLP_Y - topp} rx="2.2" fill="#6F8C82" /><rect x={x - 11.} y={STOLP_Y - 26.} width="22" height="26" rx="5" fill="#46605A" /><circle cx={x} cy={topp} r="9" fill="#4F6B62" />
            <rect x={x - 9.} y={LEDNING[0] - 7.} width="18" height="14" rx="5" fill="#D9D3C4" /><rect x={x - 10.} y={LEDNING[1] - 8.} width="20" height="16" rx="5" fill="#D9D3C4" /></g>) }).collect();
    fframes::svgr!(<g>{trad}{st}</g>)
}
/// skenorna: ut ur sidogatan, längs gatan, och in bakom sista huset. Ett stycke i taget med samma djup som marken
fn skenor<'a>(s: f64, ute: bool) -> Svgr<'a> {
    if ute { return Svgr::empty(); }
    let [_, grand, b_slut, _] = staden();
    // kurvan ut ur sidogatan (kvartsbåge), raka spåret, och en liten vändslinga som går in bakom sista huset. Slingan kommer tillbaka ovanför husets fot (`yb`), den yttersta skenan längst bort, och slutar långt in bakom huset
    let linje = |y: f64, inn: f64| { let mut p: Vec<(f64, f64)> = (0..=14).rev().map(|i| { let a = i as f64 / 14. * PI / 2.; (mark_x(grand + inn + KURVA * (1. - a.sin()), y - (y - HORISONT - 26.) * (1. - a.cos()), s), y - (y - HORISONT - 26.) * (1. - a.cos())) }).collect();
        let (a, b) = (grand + inn + KURVA, b_slut + 60.); for i in 1..40 { p.push((mark_x(a + (b - a) * i as f64 / 40., y, s), y)); }
        let yb = HUS_Y - (y - SPAR[0][0]) * 0.55; for i in 0..=32 { let v = i as f64 / 32. * PI; let yy = (y + yb) / 2. + (y - yb) / 2. * v.cos(); p.push((mark_x(b + (120. + (y - SPAR[0][0]) * 1.4) * v.sin(), yy, s), yy)); } p.push((mark_x(b_slut - 400., yb, s), yb)); p };
    let rita = |y: f64, inn: f64, w: f64| { let p = linje(y, inn); let q = p; if q.iter().all(|a| a.0 < -80.) || q.iter().all(|a| a.0 > 1720.) { return Svgr::empty(); }
        // först hela den mörka linjen, sedan den ljusa ovanpå, så att bitarna inte ger mörka tvärstreck
        let drag = |farg: &'static str, k: f64, ut: f64| -> Vec<Svgr<'a>> { q.windows(2).filter(|a| a[1].0.max(a[0].0) > -80. && a[0].0.min(a[1].0) < 1720.).map(|a| { let b = w * (0.35 + 0.65 * pp(a[0].1)); let d = format!("M{:.1} {:.1} L{:.1} {:.1}", a[0].0, a[0].1, a[1].0, a[1].1); fframes::svgr!(<path d={d} stroke={farg.to_string()} stroke-width={b * k + ut} stroke-linecap="round" fill="none" />) }).collect() }; fframes::svgr!(<g>{drag("#6F7780", 1., 5.)}{drag("#D5DBDF", 0.72, 0.)}</g>) };
    fframes::svgr!(<g>{rita(SPAR[0][0], 90., 5.)}{rita(SPAR[0][1], 70., 5.5)}{rita(SPAR[1][0], 20., 7.)}{rita(SPAR[1][1], 0., 8.)}</g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Berlin(Sparv), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// sparven: x är där den står när den hoppat ur gropen, gropen ligger `kliv` till höger. Ungefär en tredjedel av duvan i 124
pub const SPARVEN: Stopp = Stopp { djur: "sparv", rigg: include_str!("../../../../avsnitt/128-bussen-till-berlin/dockor/sparv/sparv-rigg.json"), hojd: 140., fot: SPARV_FOT, nos_x: 60., x: 905.,
    kliv: 150., kliv_d: 1.7, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// spårvagnen: x är mitten när den står
pub const SPARVAGNEN: Stopp = Stopp { djur: "sparvagn", x: 1150., kliv_d: 2.6, handling: Handling::Berlin(Vagn), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
pub const VILDSVINET: Stopp = Stopp { djur: "vildsvin", rigg: include_str!("../../../../avsnitt/128-bussen-till-berlin/dockor/vildsvin/vildsvin-rigg.json"), hojd: 520., fot: VILDSVIN_FOT, nos_x: 60., x: 1050.,
    kliv: 530., kliv_d: 2.6, handling: Handling::Berlin(Svin), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// stenbjörnen: bussen rullar `kryp` px i gisspausen, så att häcken tar slut. 44 och 45 ligger i `bjornen`
pub const STENBJORNEN: Stopp = Stopp { djur: "stenbjorn", x: 1150., kliv_d: 2.5, kryp: 300., handling: Handling::Berlin(Bjorn), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

/// allt från poppet kommer d senare
fn fran_pop(t: &mut Tider, d: f64) { for v in [&mut t.pop, &mut t.namn, &mut t.handl, &mut t.m_handl, &mut t.k2, &mut t.harm, &mut t.m_harm, &mut t.k3] { *v += d; } senare(t, d); }
fn avfard(t: &mut Tider, d: f64) { t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }
/// nallens tysta närbild, björnen i halvbild med 1,5 s tystnad, sedan stenen: (klippet till närbilden, rad 44, lövet släpper, lövet har landat, rad 45)
pub(crate) fn bjornen(t: &Tider) -> [f64; 5] { let sten = t.m_harm + R43 + 1.5; [sten, sten + 0.4, t.k3 + 0.1, t.k3 + 2.2, t.k3 + 0.8] }
/// spårvagnen glider ut åt vänster: från, till
fn ut(t: &Tider) -> [f64; 2] { [t.hejda - 0.05, t.hejda + 3.3] }
/// spårvagnens två pling vid handlingen, och gnistan
pub(crate) const PLING: [f64; 3] = [0., 0.55, 1.2];
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        Sparv => { let a = t.m_handl + R07 + 0.7; let rad = a + 0.6; let b = rad + R08 + 1.5; narbild(&mut t, a, rad, b, b + 0.4); }   // badar, ruskar på sig, nallen fnissar
        Vagn => { fran_pop(&mut t, 0.4); let a = t.m_handl + R14 + 0.8; let rad = a + 0.6; let b = rad + R15 + 0.7; narbild(&mut t, a, rad, b, b + 0.35); avfard(&mut t, 1.6); }
        Svin => { fran_pop(&mut t, 0.3); let a = t.m_handl + R20 + 2.4; let rad = a + 1.1; let b = rad + R21 + 0.6; narbild(&mut t, a, rad, b, b + 0.7); }
        Bjorn => { fran_pop(&mut t, 0.3); let a = t.m_handl + R42 + 1.1; let rad = a + 0.8; let b = rad + R43 + 1.5 + 0.4 + R44 + 1.7; narbild(&mut t, a, rad, b, b + 0.8 + R45 + 0.9); }
    }
    t
}
/// de klipp där kameran står till höger i rutan och nallen är utanför bilden
pub(crate) fn utan_nalle(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; match djur { Sparv => t >= tt.handl && t < tt.k3, _ => t >= tt.k2 && t < tt.k3 } }

/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Sparv => Pose { v: vec![("huvud", 3. * s(2.6, 0.)), ("vinge", 1.2 * s(2.2, 0.2)), ("stjart", 5. * s(1.9, 0.1))], ..Default::default() },
        Svin => Pose { v: vec![("huvud", 1.6 * s(3.4, 0.)), ("ora", 4. * s(2.7, 0.1)), ("svans", 9. * s(1.7, 0.))], ..Default::default() },
        _ => Pose::default(),
    }
}
/// vildsvinet kör ner trynet: 0–1, och bökar fram och tillbaka (fas i varv)
pub fn bokar(p: &mut Pose, u: f64, fas: f64) { let g = (TAU * fas).sin(); p.v.push(("huvud", (SVIN_NER[0] + 5. * g) * u)); p.glid.push(("huvud", [(SVIN_NER[1] + 16. * g) * u, SVIN_NER[2] * u])); p.v.push(("ora", -8. * u)); }
/// huvudets vridning och glid (riggens px) när trynet är i löven
const SVIN_NER: [f64; 3] = [-17., -8., 34.];

/// stoppens saker: x från djurets slutplats
/// 1: gropen (rx, ry), linden, häcken, boden
const GROP: [f64; 3] = [790., 118., 21.];
const BOD_H: f64 = 440.;
/// 2: spårvagnens höjd, dess botten på det närmre spåret, och den bortre vagnens
const VAGN_H: f64 = 430.;
const VAGN_Y: f64 = 806.;
const VAGN2: [f64; 2] = [300., 766.];
/// 3: lövhögen
const HOG: [f64; 3] = [-262., 822., 150.];
/// 4: björnens höjd med sockeln, foten, häckens höjd och hur långt den glider undan
const BJORN_H: f64 = 430.;
const BJORN_Y: f64 = 812.;
const HACK4: [f64; 3] = [840., 398., 700.];
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Sparv => &[(LYKTA, -1500., 796., 560.), (LIND, -1020., 792., 620.), (LYKTA, -480., 796., 560.), (LYKTA, 760., 796., 560.)],
        Vagn => &[],
        Svin => &[(BUSKE, -900., 806., 190.), (LOVHOG, 1000., 812., 110.), (BUSKE, 1500., 806., 220.)],
        Bjorn => &[(BUSKE, 1330., 808., 210.), (LIND, 1800., 792., 640.), (BUSKE, 2500., 808., 230.)],
    }
}

impl StoppFilm {
    pub fn be_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> { vagen(djur).iter().map(|v| (v.0.0, v.0.1, self.lag_x + v.1, v.2, v.3)).collect() }
    /// var riggens fot är (lagret), skalan och posen, och 0–1 hur uppburrad sparven är
    fn be_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose, f64) {
        let tt = &self.t; let rs = self.rs(); let nicka = bump(t, tt.nick, 0.9); let mut p = vila(djur, t); let d = tt.kliv[1] - tt.kliv[0]; let u = ((t - tt.kliv[0]) / d).clamp(0., 1.);
        match djur {
            Sparv => {
                let grop = self.stopp.kliv;
                if (tt.handl..tt.k3).contains(&(t + 1e-3)) {
                    // badet: lägger sig till rätta, gungar och flaxar i omgångar, och ruskar sedan på sig en gång
                    let (flax, rusk) = (badar(tt, t), ruskar(tt, t)); let f = (TAU * 5. * t).sin();
                    p.v.push(("vinge", (-26. - 20. * f) * flax + 9. * (TAU * 7. * t).sin() * rusk)); p.v.push(("huvud", 7. * (TAU * 1.25 * t).sin() * flax + 9. * (TAU * 7. * t + 1.).sin() * rusk)); p.v.push(("stjart", 12. * f * flax + 10. * (TAU * 7. * t + 2.).sin() * rusk));
                    p.hel += 4. * (TAU * 1.25 * t).sin() * flax + 3. * (TAU * 7. * t).sin() * rusk; p.kring = self.stopp.fot;
                    return ([self.lag_x + grop, GROP[0] + 22. - 5. * rusk + 2. * (TAU * 2.5 * t).sin() * flax], rs, p, 1.);
                }
                // nosen ner i gropen och bara stjärten uppe, sedan två små hopp: upp på kanten och ut på trottoaren
                let ner = 1. - mjuk((t - tt.kliv[0]) / 0.35); let h = |i: f64| ((u * 2. - i) / 0.72).clamp(0., 1.); let fram = (mjuk(h(0.)) + mjuk(h(1.))) / 2.; let luft = 30. * (PI * h(0.)).sin() + 22. * (PI * h(1.)).sin();
                p.hel += -34. * ner; p.kring = self.stopp.fot; p.v.push(("stjart", ner * 15. * (TAU * 1.6 * t).sin() * (0.45 + 0.55 * mjuk((TAU * t / 2.4).sin() + 0.5)))); p.v.push(("vinge", -14. * (PI * h(0.)).sin() - 10. * (PI * h(1.)).sin()));
                p.v.push(("huvud", -16. * nicka)); p.v.push(("ben", 16. * (PI * h(0.)).sin() + 16. * (PI * h(1.)).sin())); p.v.push(("ben-bort", 16. * (PI * h(0.)).sin() + 16. * (PI * h(1.)).sin()));
                ([self.lag_x + grop * (1. - fram), MARKEN + 4. + 36. * (1. - mjuk(h(0.) / 0.6)) - luft], rs, p, 0.)
            }
            Svin => {
                let vag = self.stopp.kliv * mjuk(u); let gar = fonster(t, tt.kliv[0], tt.kliv[1], 0.3);
                for (d, f) in [("ben-fram", 0.), ("ben-bak", 0.5), ("ben-fram-bort", 0.5), ("ben-bak-bort", 0.)] { p.v.push((d, 13. * gar * steg(vag / 120. + 0.25 + f))); }
                // bakom busken: bökar i marken, så att ryggen gungar
                let gomd = 1. - mjuk((t - tt.kliv[0]) / 0.5); p.v.push(("huvud", -24. * gomd)); let gung = 7. * gomd * (TAU * t / 1.5).sin();
                let ner = self.be_ner(t); bokar(&mut p, ner, (t - tt.handl) / 0.85);
                let tugg = self.be_tugg(t); p.v.push(("huvud", 1.6 * (TAU * 2.2 * t).sin() * tugg - 11. * nicka));
                ([self.lag_x + self.stopp.kliv - vag, MARKEN + 6. + gung - 4. * gar * (TAU * vag / 120.).sin().abs()], rs, p, 0.)
            }
            _ => ([self.lag_x, MARKEN], 1., p, 0.),
        }
    }
    /// trynet i löven 0–1: vid handlingen, och en gång till i halvbilden
    fn be_ner(&self, t: f64) -> f64 { let tt = &self.t; fonster(t, tt.handl, tt.m_handl + R20 + 0.35, 0.45) }
    /// tuggar på ekollonet
    fn be_tugg(&self, t: f64) -> f64 { let a = self.t.m_handl + R20 + 0.9; fonster(t, a, self.t.m_harm + 0.4, 0.2) }
    /// spårvagnens mitt i lagret: glider in från höger, står, och glider ut åt vänster. I halvbilden står den längre åt höger, så att den bortre vagnen syns
    pub(crate) fn be_vagn(&self, t: f64) -> f64 { let tt = &self.t; let u = ((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])).clamp(0., 1.); let [a, b] = ut(tt); let v = ((t - a) / (b - a)).clamp(0., 1.);
        self.lag_x + 1650. * (1. - u).powi(3) - 2500. * v * v * (1.6 - 0.6 * v) + if utan_nalle(Vagn, tt, t) { 330. } else { 0. } }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn be_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _, _) = self.be_lage(djur, t); if matches!(djur, Vagn | Bjorn) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn be_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        if djur == Sparv && t >= tt.handl && t < tt.k3 { return (Prov::i_bild([x + self.stopp.kliv, 752.]), 4.); }
        if djur == Bjorn && t >= tt.handl && t < tt.k2 { let (c, h) = self.nalle; return ([c[0] + 0.25 * h, c[1] - 0.05 * h], 1.75); }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            // detaljen, och ut till helbilden medan djuret kliver fram
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let (del, z) = match djur { Sparv => ([x + self.stopp.kliv, 740.], 3.4), Vagn => ([1220., 760.], 2.1), Svin => ([x + self.stopp.kliv - 40., 600.], 2.1), Bjorn => ([x + 0.8 * self.stopp.kryp, 470.], 2.3) };
            let del = Prov::i_bild(del); return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], f64::powf(z, 1. - u));
        }
        match djur { Vagn => (Prov::i_bild([1100., 560.]), 1.55), Svin => (Prov::i_bild([1070., 520.]), 1.45), _ => if t < bjornen(tt)[0] { (Prov::i_bild([1150., 560.]), 1.6) } else { (Prov::i_bild([1150., BJORN_Y - 0.7 * BJORN_H]), 2.7) } }
    }
    /// dockan i riggens px, som pa_docka utan remsor. burr: kroppen byts mot den uppburrade
    fn be_docka<'a>(&self, l: &Lage, p: &Pose, burr: bool, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let tr = |d: &str| format!("{} {}", self.rigg["kopplad"][d].as_str().map(|k| vr(k)).unwrap_or_default(), vr(d));
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| match *d { "burr" => burr, "kropp" => !(burr && rigg == "sparv"), _ => true }).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("berlin-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        // ytterkanten: varje dels vita siluett bakom hela djuret. Delarna själva har ingen vit kant, så ingen vit linje syns inne i djuret i någon pose (Sanna 27/12, som 127)
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, "")); if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i slutet och i fikapausen (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn be_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.be_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, false, &format!("fri-{}", self.stopp.djur), ctx) }

    pub(crate) fn be_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s); if !(-4600. ..5000.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| crate::paris::liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p, burr) = self.be_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x); let id = format!("be-{}", self.stopp.djur);
        let mut l = self.lage(t); l.gul[1] = if djur == Sparv { 11. } else { 17. } / rs; if djur == Sparv && t + 1e-3 >= tt.handl { l.gul[0] = -1.; }
        let docka = || { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.5 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.be_docka(&l, &p, burr > 0.5, &id, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx);
        // saken poppar 5 %, med kritkontur
        let gang = t - tt.pop; let popp = 1. + 0.05 * bump(t, tt.pop, 0.45);
        let scen = match djur {
            Sparv => {
                let gx = x0 + self.stopp.kliv; let gomd = t < tt.kliv[0] + 0.34 * (tt.kliv[1] - tt.kliv[0]) || burr > 0.5; let sparv = if syns { docka() } else { Svgr::empty() };
                // i gropen: allt under den främre kanten är gömt
                let sparv = if gomd { let [gy, rx, ry] = GROP; fframes::svgr!(<g><clipPath id="be-grop"><path d={format!("M-3000 -3000 L4000 -3000 L4000 {gy} L{:.1} {gy} Q{:.1} {:.1} {gx:.1} {:.1} Q{:.1} {:.1} {:.1} {gy} L-3000 {gy} Z", gx + 0.86 * rx, gx + 0.6 * rx, gy + 0.8 * ry, gy + 0.8 * ry, gx - 0.6 * rx, gy + 0.8 * ry, gx - 0.86 * rx)} /></clipPath><g clip-path="url(#be-grop)">{sparv}</g></g>) }
                    else { fframes::svgr!(<g>{skugga(x + 4., MARKEN + 5., 0.3 * rs * 1000., 1. - 0.5 * mjuk((MARKEN + 4. - q[1]) / 30.))}{sparv}</g>) };
                fframes::svgr!(<g>{i(HACK, -330., 770., 158.)}{i(HACK, 40., 770., 158.)}{i(HACK, 410., 770., 158.)}{bod("be-bod", t, x0 + 565., 800., BOD_H, false, true, ctx)}{i(LIND, self.stopp.kliv + 95., 780., 690.)}{grop(gx)}{sparv}{grop_fram(gx)}{sand(tt, t, gx)}</g>)
            }
            Vagn => {
                // utom i halvbilden: en vagn till på det bortre spåret, åt höger
                let bort = if utan_nalle(Vagn, tt, t) { let u = t - tt.k2; let h = VAGN2[0]; sparvagn(x0 - 700. + 215. * u, VAGN2[1], h, true, 0., ctx) } else { Svgr::empty() };
                let vx = self.be_vagn(t) - s; let bild = || fframes::svgr!(<g transform={format!("translate({vx:.1} {VAGN_Y}) scale({popp:.4}) translate({:.1} {})", -vx, -VAGN_Y)}>{sparvagn_fri(vx, VAGN_Y, VAGN_H, false, gnistan(tt, t), ctx)}</g>);
                let w = VAGN_H * SPARVAGN.1; let gul = if (0. ..2.6).contains(&gang) { kontur_vagn(&id, bild(), gang, vx, w) } else { Svgr::empty() };
                if vx - w > 1700. || vx + w < -60. { bort } else { fframes::svgr!(<g>{bort}{vagnskugga(vx, VAGN_Y, VAGN_H, w)}{gul}{bild()}</g>) }
            }
            Svin => {
                let svin = if syns { fframes::svgr!(<g>{skugga(x + 14., MARKEN + 6., 0.4 * rs * 1000., 1.)}{docka()}</g>) } else { Svgr::empty() };
                let [hx, hy, hh] = HOG; let ner = self.be_ner(t); let hog = stall(t, LOVHOG, x0 + hx, hy, hh * (1. - 0.12 * mjuk((t - tt.handl - 0.6) / 1.2)), false, 1.6 * ner * (TAU * (t - tt.handl) / 0.85).sin(), ctx);
                fframes::svgr!(<g>{i(EK, 70., 772., 700.)}{i(LOVHOG, 860., 800., 96.)}{svin}{hog}{i(BUSKE, 604., 816., 196.)}{i(BUSKE, 352., 826., 290.)}{self.loven(t, x0, ctx)}</g>)
            }
            Bjorn => {
                let und = HACK4[2] * mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let b = || crate::kopenhamn::bild(STENBJORN, x0, BJORN_Y, BJORN_H, false, ctx);
                let gul = if (0. ..2.6).contains(&gang) { gulkrita::kontur(&id, vec![b()], gang, 15., [x0, BJORN_Y - BJORN_H / 2.], [x0 - 0.5 * BJORN_H * STENBJORN.1 - 40., BJORN_Y - BJORN_H - 40., BJORN_H * STENBJORN.1 + 80., BJORN_H + 80.]) } else { Svgr::empty() };
                let hw = HACK4[1] * HACK_HOG.1; let hack: Vec<Svgr<'a>> = (0..4).map(|n| stall(t, HACK_HOG, x0 + 330. - und - hw * (n as f64 + 0.5) + 44. * n as f64, HACK4[0], HACK4[1], n % 2 == 1, 0., ctx)).collect();
                fframes::svgr!(<g>{i(LIND, 215., 782., 730.)}{skugga(x0 + 8., BJORN_Y - 3., 0.5 * BJORN_H * STENBJORN.1, 1.)}<g transform={format!("translate({x0:.1} {BJORN_Y}) scale({popp:.4}) translate({:.1} {})", -x0, -BJORN_Y)}>{gul}{b()}</g>{self.lovet(t, x0, ctx)}{hack}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
    /// löven som yr när vildsvinet bökar, ekollonet det hittar, och lövet på nosen vid hej då
    fn loven<'a>(&self, t: f64, x0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let tt = &self.t; let [hx, hy, hh] = HOG; let (cx, cy) = (x0 + hx, hy - 0.45 * hh);
        let en = |b: Bild, x: f64, y: f64, h: f64, v: f64, op: f64| -> Svgr<'a> { ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} opacity={op} transform={format!("translate({x:.1} {y:.1}) rotate({v:.1})")} x={-h * b.1 / 2.} y={-h / 2.} width={h * b.1} height={h} preserveAspectRatio="none" />)).into() };
        let slut = tt.m_handl + R20; let n = ((slut - tt.handl - 0.4) / 0.17) as usize;
        let yr: Vec<Svgr<'a>> = (0..n).filter_map(|j| { let f = j as f64; let u = (t - tt.handl - 0.35 - 0.17 * f) / 1.15; if !(0. ..1.15).contains(&u) { return None; } let (a, b) = (sl(f + 0.3), sl(1.7 * f + 5.));
            let vx = -150. + 250. * a; let x = cx + 50. * (b - 0.5) + vx * u; let y = (cy - (190. + 130. * b) * u + 330. * u * u).min(hy + 6. - 10. * a); Some(en(if j % 2 == 0 { LOV1 } else { LOV2 }, x, y, 40. + 12. * a, 300. * (a - 0.5) * u + 90. * b, 1. - mjuk((u - 0.95) / 0.2))) }).collect();
        // trynet i helbildens px (fönstrets), med huvudets vridning
        let tryne = self.be_tryne(t, x0);
        let a = slut + 0.4; let i_mun = fonster(t, a, a + 1.15, 0.12); let kollon = if t > a && t < a + 1.3 { en(EKOLLON, tryne[0] + 16., tryne[1] + 24. , 40. * i_mun.max(0.02), 62., 1.) } else { Svgr::empty() };
        let lov = if t + 1e-3 >= tt.k3 && t < tt.slut { en(LOV1, tryne[0] + 8., tryne[1] - 24., 46., -8. + tryne[2], 1.) } else { Svgr::empty() };
        fframes::svgr!(<g>{yr}{kollon}{lov}</g>)
    }
    /// trynets spets i fönstrets px, och huvudets vridning
    fn be_tryne(&self, t: f64, x0: f64) -> [f64; 3] {
        let (q, rs, p, _) = self.be_lage(Svin, t); let v = p.g("huvud"); let g = p.dx("huvud"); let c = [self.rv(&["delar", "huvud", "vridpunkt", "0"]), self.rv(&["delar", "huvud", "vridpunkt", "1"])]; let (s, k) = v.to_radians().sin_cos(); let (dx, dy) = (VILDSVIN_TRYNE[0] - c[0], VILDSVIN_TRYNE[1] - c[1]);
        let r = [c[0] + dx * k - dy * s + g[0], c[1] + dx * s + dy * k + g[1]]; [x0 + (q[0] - self.lag_x) + (r[0] - self.stopp.fot[0]) * rs, q[1] + (r[1] - self.stopp.fot[1]) * rs, v]
    }
    /// ett lindblad singlar ner ur kronan och lägger sig på björnens huvud, där det blir liggande
    fn lovet<'a>(&self, t: f64, x0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let b = bjornen(&self.t); let u = ((t - b[2]) / (b[3] - b[2])).clamp(0., 1.); if t < b[2] { return Svgr::empty(); }
        let w = BJORN_H * STENBJORN.1; let mal = [x0 + (BJORN_TOPP[0] - 0.5) * w, BJORN_Y - (1. - BJORN_TOPP[1]) * BJORN_H]; let kvar = 1. - u; let gung = (TAU * 1.5 * u).sin();
        let y = mal[1] - 330. * (1. - u.powf(1.15)); let x = mal[0] + 105. * gung * kvar.powf(0.6) + 40. * kvar; blad_ligger(x, y, BLAD_H, 1. - mjuk((u - 0.8) / 0.2), 34. * (TAU * 1.5 * u).cos() * kvar.sqrt(), ctx)
    }
}
/// lindbladet: `fritt` 1 = rakt framifrån (i luften), 0 = ligger platt ovanpå huvudet, sett från sidan med undersidan mot stenen. (x, y) = där det rör vid stenen
pub fn blad_ligger<'a>(x: f64, y: f64, h: f64, fritt: f64, v: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (w, platt, ligg) = (h * LINDBLAD.1, 0.55 + 0.45 * fritt, 1. - fritt);   // `ligg` sänker bladet, så att det vilar på stenen i stället för att sväva
    let sk = if fritt < 0.5 { fframes::svgr!(<ellipse cx={x + 3.} cy={y + 0.105 * h} rx={0.36 * w} ry={0.07 * w} fill="#3C465C" opacity={0.34 * (1. - 2. * fritt)} />) } else { Svgr::empty() };
    fframes::svgr!(<g>{sk}{Svgr::from(ctx.get_image(LINDBLAD.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {:.1}) rotate({:.2}) scale(1 {platt:.3}) rotate({:.1} 0 {:.1})", y + 0.186 * h * ligg, v - 8. * ligg, 50. * ligg, -h / 2.)} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />)))}</g>)
}
pub const BLAD_H: f64 = 86.;
/// 0–1: sparven flaxar i sanden, i två omgångar
fn badar(tt: &Tider, t: f64) -> f64 { fonster(t, tt.handl + 0.15, tt.handl + 1.35, 0.2).max(fonster(t, tt.handl + 1.75, tt.k2 - 0.25, 0.2)) }
fn ruskar(tt: &Tider, t: f64) -> f64 { fonster(t, tt.k2 + 0.1, tt.k2 + 1.1, 0.15) }
fn sl(i: f64) -> f64 { let x = (i * 12.9898).sin() * 43758.5453; x - x.floor() }
/// gropen med torr sand vid lindens fot: jordkanten, sanden och skuggan innanför den bortre kanten
fn grop<'a>(x: f64) -> Svgr<'a> {
    let [y, rx, ry] = GROP; let kant = |r: f64, k: f64, f: f64| { let n = 26; (0..=n).map(|i| { let a = TAU * i as f64 / n as f64; let q = r * (1. + 0.035 * (3. * a + f).sin() + 0.022 * (7. * a + 2. * f).sin()); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, x + rx * q * a.cos(), y + ry * k * q * a.sin()) }).collect::<Vec<_>>().join(" ") + " Z" };
    let korn: Vec<Svgr<'a>> = (0..34).map(|i| { let f = i as f64; let (a, r) = (TAU * sl(f), 0.95 * sl(f + 40.).sqrt()); fframes::svgr!(<ellipse cx={x + rx * r * a.cos()} cy={y + 1. + ry * r * a.sin()} rx={1.2 + 1.3 * sl(f + 9.)} ry="1.1" fill={if i % 3 == 0 { "#FBEFD0" } else { "#B9965C" }} opacity="0.7" />) }).collect();
    fframes::svgr!(<g><path d={kant(1.34, 1.42, 0.4)} fill="#CDB07C" /><path d={kant(1.2, 1.26, 1.3)} fill="#E3C891" /><path d={kant(1., 1., 2.)} fill="url(#bsand)" /><path d={format!("M{:.1} {y} Q{x:.1} {:.1} {:.1} {y} Q{x:.1} {:.1} {:.1} {y} Z", x - 0.97 * rx, y - 1.75 * ry, x + 0.97 * rx, y - 0.5 * ry, x - 0.97 * rx)} fill="#A98750" opacity="0.45" />{korn}</g>)
}
/// gropens främre sandkant, framför sparven
fn grop_fram<'a>(x: f64) -> Svgr<'a> { let [y, rx, ry] = GROP; fframes::svgr!(<path d={format!("M{:.1} {y} Q{:.1} {:.1} {x:.1} {:.1} Q{:.1} {:.1} {:.1} {y} Q{:.1} {:.1} {x:.1} {:.1} Q{:.1} {:.1} {:.1} {y} Z", x - 0.98 * rx, x - 0.62 * rx, y + 0.62 * ry, y + 0.68 * ry, x + 0.62 * rx, y + 0.62 * ry, x + 0.98 * rx, x + 0.8 * rx, y + 1.32 * ry, y + 1.3 * ry, x - 0.8 * rx, y + 1.32 * ry, x - 0.98 * rx)} fill="#E9D09B" />) }
/// sanden som yr runt sparven medan den flaxar, och det lilla molnet när den ruskar på sig
fn sand<'a>(tt: &Tider, t: f64, x: f64) -> Svgr<'a> {
    if !(tt.handl..tt.k3).contains(&(t + 1e-3)) { return Svgr::empty(); } let y = GROP[0];
    let korn: Vec<Svgr<'a>> = (0..130).filter_map(|i| { let f = i as f64; let fodd = tt.handl + 0.2 + f * (tt.k2 - tt.handl - 0.4) / 130.; if badar(tt, fodd) < 0.5 { return None; } let u = (t - fodd) / (0.62 + 0.25 * sl(f)); if !(0. ..1.).contains(&u) { return None; }
        let sida = if i % 2 == 0 { 1. } else { -1. }; let (a, b) = (sl(f + 3.), sl(f + 77.)); let px = x + sida * (16. + (26. + 74. * a) * u); let py = y - 14. - (52. + 66. * b) * u + (70. + 62. * b) * u * u; let r = 1.5 + 2.6 * sl(f + 21.);
        Some(fframes::svgr!(<ellipse cx={px} cy={py} rx={r} ry={0.86 * r} fill={["#E9CF98", "#D9B878", "#F6E6BF"][i % 3]} opacity={1. - mjuk((u - 0.75) / 0.25)} />)) }).collect();
    // ett mjukt litet sandmoln som lättar åt båda sidor
    let moln: Vec<Svgr<'a>> = (0..8).filter_map(|i| { let f = i as f64; let u = (t - tt.k2 - 0.15 - 0.05 * f) / 1.9; if !(0. ..1.).contains(&u) { return None; } let sida = if i % 2 == 0 { 1. } else { -1. }; let ut = 30. + 20. * sl(f + 5.) + (26. + 34. * sl(f)) * mjuk(u); let r = 26. + 12. * sl(f + 9.) + 26. * mjuk(u);
        Some(fframes::svgr!(<ellipse cx={x + sida * ut} cy={y - 6. - 13. * f / 2. * 0.6 - (16. + 26. * sl(f + 31.)) * mjuk(u)} rx={1.2 * r} ry={0.8 * r} fill="url(#bmoln)" opacity={0.8 * mjuk(u / 0.15) * (1. - mjuk((u - 0.3) / 0.7))} />)) }).collect();
    let mal: Vec<Svgr<'a>> = (0..5).filter_map(|i| { let a = tt.handl + 0.5 + 0.5 * i as f64; if badar(tt, a) < 0.5 { return None; } let u = (t - a) / 1.; if !(0. ..1.).contains(&u) { return None; } let s = if i % 2 == 0 { 1. } else { -1. }; Some(fframes::svgr!(<ellipse cx={x + s * (44. + 22. * u)} cy={y - 14. - 16. * u} rx={16. + 14. * u} ry={9. + 8. * u} fill="url(#bmoln)" opacity={0.7 * bump(u, 0., 1.)} />)) }).collect();
    fframes::svgr!(<g>{mal}{moln}{korn}</g>)
}
/// boden med randigt tak, och kafékvinnan ur 126 bakom disken (Sanna 28/12). mat: fatet med munken och kringlan framför henne; i återblicken ritas de för sig (slut_berlin.rs)
#[allow(clippy::too_many_arguments)]
pub(crate) fn bod<'a>(id: &str, t: f64, x: f64, y: f64, h: f64, liten: bool, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let disk = |p: [f64; 2]| (x + (p[0] - 0.5) * h * BOD.1, y - (1. - p[1]) * h);
    // hennes fönster i kioskens px (1662 × 1341): disken på 1106, kroppens mitt på 705
    let k = 0.30 * h / BOD_H; let hk = 1341. * k; let kx = x - 4. * h / BOD_H + 0.5 * 1662. * k - 705. * k; let ky = y - (1. - 0.642) * h + 235. * k;
    let (mx, my) = disk(DISK); let (bx, by) = disk(KRINGLA_DISK);
    let fat = if mat { fframes::svgr!(<g>{crate::kopenhamn::bild(MUNK_LITEN, mx, my, FAT_B * h / MUNK_LITEN.1, false, ctx)}{crate::kopenhamn::bild(KRINGLA_LITEN, bx, by, FAT_B * h / KRINGLA_LITEN.1, false, ctx)}</g>) } else { Svgr::empty() };
    fframes::svgr!(<g>{stall(t, BOD, x, y, h, false, 0., ctx)}{crate::kopenhamn::i_fonstret_med(id, t, kx, ky, hk, liten, false, ctx)}{fat}</g>)
}
/// kringlan på bodens disk: mitten och foten i bodens mått, och fatens bredd. Munken och kringlan ligger ner på varsitt fat (Sanna 28/12)
pub(crate) const KRINGLA_DISK: [f64; 2] = [0.70, 0.668];
pub(crate) const FAT_B: f64 = 0.26;
/// gnistan vid bygeln, 0–1
fn gnistan(tt: &Tider, t: f64) -> f64 { bump(t, tt.handl + PLING[2], 0.4) }
/// spårvagnen med mitten nertill på (x, botten). gnista: 0–1 vid bygeln
pub fn sparvagn<'a>(x: f64, botten: f64, h: f64, vand: bool, gnista: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    fframes::svgr!(<g>{vagnskugga(x, botten, h, h * SPARVAGN.1)}{sparvagn_fri(x, botten, h, vand, gnista, ctx)}</g>)
}
fn vagnskugga<'a>(x: f64, botten: f64, h: f64, w: f64) -> Svgr<'a> { fframes::svgr!(<rect x={x - 0.47 * w} y={botten - 0.05 * h} width={0.94 * w} height={0.065 * h} rx={0.03 * h} fill="#3C465C" opacity="0.42" />) }
/// utan skugga, så att kritkonturen följer vagnen
fn sparvagn_fri<'a>(x: f64, botten: f64, h: f64, vand: bool, gnista: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (fil, bh) = if h < 320. { SPARVAGN_LITEN } else { SPARVAGN }; let w = h * bh; let sp = if vand { -1. } else { 1. };
    let g = if gnista <= 0. { Svgr::empty() } else { crate::paris_vag::glimt(x + sp * (BYGEL[0] - 0.5) * w, botten - (1. - BYGEL[1]) * h, 0.13 * h * gnista, 0.7) };
    fframes::svgr!(<g>{Svgr::from(ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {botten:.1}) scale({sp} 1)")} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />)))}{g}</g>)
}
/// kritkonturen runt spårvagnen: den vanliga gula, omfärgad av filtret `vagnkontur`
fn kontur_vagn<'a>(id: &str, form: Svgr<'a>, g: f64, x: f64, w: f64) -> Svgr<'a> { fframes::svgr!(<g>{vagnkontur()}<g filter="url(#vagnkontur)">{gulkrita::kontur(id, vec![form], g, 17., [x, VAGN_Y - VAGN_H / 2.], [x - w / 2. - 50., VAGN_Y - VAGN_H - 50., w + 100., VAGN_H + 90.])}</g></g>) }
/// spårvagnen är gul: konturen runt den är vit
pub(crate) fn vagnkontur<'a>() -> Svgr<'a> { fframes::svgr!(<filter id="vagnkontur" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.99  0 0 0 0 0.96  0 0 0 1 0" /></filter>) }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("berlin-rutor.json")).expect("berlin-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn be_skarven_inte_i_mitten() { let mut ok = true; for f in crate::berlin_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } eprintln!("staden {:?}", staden()); assert!(ok, "BG_FAS"); }
    #[test]
    fn be_skenorna_syns_forst_nar_sparven_ar_borta() { let v = crate::berlin_vag::stoppen(); let (f, g) = (&v[0], &v[1]); let s = f.lag_x - 200.; let x = mark_x(staden()[1] - GRAND / 2., 716., s); let start = mark_x(staden()[1] + KURVA, SPAR[1][1], g.s(g.t.pop)); eprintln!("sidogatan när sparven är bakom nallen {x:.0}, raka spåret börjar i fönstret vid stopp 2: {start:.0}"); assert!(x > 1640. && start < 620.); }
    #[test]
    fn be_tiderna_gar_framat() {
        for (d, s) in [(Sparv, SPARVEN), (Vagn, SPARVAGNEN), (Svin, VILDSVINET), (Bjorn, STENBJORNEN)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); assert!(t.pop - t.kliv[1] >= 0.4 - 1e-9, "{}: står still 0,4 s före poppet", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
        let t = tider(Bjorn, &STENBJORNEN); let b = bjornen(&t); assert!(t.m_harm + R43 + 1.45 < b[0] && b[1] + R44 < t.k3 && b[3] < t.nick && b[4] + R45 < t.nick);
        let t = tider(Vagn, &SPARVAGNEN); assert!(ut(&t)[1] < t.tut + 0.5);
    }
}
