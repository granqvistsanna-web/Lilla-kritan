//! 126 Bussen till Köpenhamn: de fyra stoppen (måsen, cykeln, svanen, bron). Som paris.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/126-bussen-till-kopenhamn/dockor/bygg.py, lagren och måtten: ../klipp-kopenhamn.py. Alla mått i fönstrets px (1640 × 923, ca 830 syns). Grader som i SVG: + = medurs.
//! Bakifrån: himlen, husen på andra sidan, vattnet, kajen, sakerna. Bron i klippen utifrån ritas av kopenhamn_vag.rs, i samma stopp.
use crate::{bump, fonster, gulkrita, kopenhamn_matt::*, kopenhamn_rader::*, mjuk, paris::{defs, liv_sak, mul, narbild, remsa, skugga, stall, steg, vrid, Mat, Pose}, paris_matt::Bild, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Mas, Cykel, Svan, Bro }
use Djur::*;

pub const KOPENHAMN: Land = Land { bakgrund: "kopenhamn.jpg", nara: Some(("", 1.)), saker: &[(LYKTA.0, LYKTA.1, 0.001, 0.)], liv: Some((staden, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;
/// kajen där måsen går, och kajkanten mot vattnet
pub const MARKEN: f64 = 806.;
pub const KANT: f64 = 764.;

// ---- staden: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
/// husraden på andra sidan vattnet: så fort glider den (1 = som djuren), botten och höjden
const HUS_P: f64 = 0.5;
const HUS_Y: f64 = 650.;
const HUS_H: f64 = 400.;
/// raderna i tur och ordning: varannan tegelhusen, varannan de blandade husen med de gula (Sanna 27/12: "more houses for some variation, maybe a yellow house"), som är vända varannan gång. (bilden, vänd)
pub fn husrad(i: usize) -> (Bild, bool) { if i % 2 == 0 { (HUS2, i % 4 == 2) } else { (HUS, false) } }
struct Karta { l: [f64; 4] }
fn kartan() -> &'static Karta { static K: std::sync::OnceLock<Karta> = std::sync::OnceLock::new(); K.get_or_init(|| { let f = crate::kopenhamn_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("staden: bakgrunden hinner runt ett varv {s:.0}"); } Karta { l: f.map(|f| f.lag_x) } }) }
/// fast slump per plats
fn h(i: i64) -> f64 { let x = ((i as f64 * 12.9898).sin() * 43758.5453).abs(); x - x.floor() }
/// markens överkant vid lagrets x: kajen, vattnet som når ända fram till bussen vid svanen, och brons körbana sist
fn kanty(l: &[f64; 4], x: f64) -> f64 { KANT + 88. * fonster(x, l[2] - 1500., l[2] + 1050., 380.) }
/// bron i fönstret börjar här (x från stopp 4:s mitt)
const BRO_GRON: &str = "#62A082"; const BRO_LJUS: &str = "#8FC4A6";   // brohalvans färger, mätta i lager/broklaff.png
const BRO_FRAN: f64 = 640.;
/// gräsbackarna ner mot vattnet på båda sidor om svanen
const BACKAR: [[f64; 2]; 2] = [[-2050., -1050.], [860., 2300.]];
fn staden<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stad(t, bx, 0., 1640., ctx) }
/// molnen som glider sakta på himlen (129, 132, 134): x i bakgrundens varv, y, höjd. Ritas också långt till vänster om fönstret, för utifrån är bilden flyttad ca 1000 px och annars dyker ett moln upp mitt på himlen
pub fn molnen<'a>(t: f64, bx: f64, (fil, bh): Bild, lista: &[(f64, f64, f64)], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = lista.iter().flat_map(|&(x, y, h)| { let x = (x - 0.6 * bx + 12. * t).rem_euclid(3280.); let w = h * bh; [x, x - 3280.].into_iter().filter(move |x| (-1500. ..2700.).contains(x)).filter_map(move |x| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={y - h} width={w} height={h} preserveAspectRatio="none" />))) }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// en bild med mitten nertill på (x, y)
pub fn bild<'a>((fil, bh): Bild, x: f64, y: f64, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (y, h) = crate::paris::mark(fil, y, h); let w = h * bh; if h < 2. || !(-w..2400. + w).contains(&x) { return Svgr::empty(); }
    ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {y:.1}) scale({} 1)", if vand { -1 } else { 1 })} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />)).into() }
/// lugna krusningar i vattnet mellan y0 och y1: ljusa och mörka kritstreck i rader, långsammast längst bort. b: bildens bredd
pub fn krus<'a>(t: f64, s: f64, y0: f64, y1: f64, b: f64, k: f64) -> Svgr<'a> {
    let n = ((y1 - y0) / (24. * k)).round().max(1.) as i64; let mut ut: Vec<Svgr<'a>> = vec![];
    for r in 0..n { let u = (r as f64 + 0.5) / n as f64; let y = y0 + (y1 - y0) * u; let p = 0.5 + 0.45 * u; let steg = (300. + 160. * u) * k; let i0 = ((s * p - 300.) / steg).floor() as i64;
        for i in i0..i0 + ((b + 600.) / steg) as i64 + 2 { let q = i * 31 + r * 977; let x = (i as f64 + 0.7 * h(q)) * steg - s * p + 9. * k * (TAU * t / 4.6 + 6. * h(q + 5)).sin(); let w = (60. + 90. * h(q + 1)) * (0.7 + 0.6 * u) * k; let th = (2.2 + 2.4 * u) * k; let yy = y + 9. * k * (h(q + 2) - 0.5) + 1.2 * k * (TAU * t / 3.3 + 5. * h(q)).sin();
            let ljus = h(q + 3) < 0.62; let op = (0.35 + 0.25 * (TAU * t / 5. + 6. * h(q + 4)).sin()) * if ljus { 1. } else { 0.7 };
            ut.push(fframes::svgr!(<path d={format!("M{:.1} {yy:.1} q{:.1} {:.1} {:.1} 0 t{:.1} 0", x - w / 2., w / 4., -3. * k, w / 2., w / 2.)} fill="none" stroke={if ljus { "#F2FAFA" } else { "#7FA9C0" }} stroke-width={th} stroke-linecap="round" opacity={op} />)); } }
    fframes::svgr!(<g>{ut}</g>)
}
/// ringar i vattenytan runt något som flyter: mitten, halva bredden
pub fn ringar<'a>(t: f64, x: f64, y: f64, rx: f64, op: f64) -> Svgr<'a> {
    let r: Vec<Svgr<'a>> = (0..2).map(|i| { let u = (t / 2.6 + 0.5 * i as f64).rem_euclid(1.); fframes::svgr!(<ellipse cx={x} cy={y} rx={rx * (1. + 0.16 * u)} ry={rx * (0.075 + 0.05 * u)} fill="none" stroke="#F4FBFB" stroke-width={(0.012 * rx).max(2.)} opacity={op * 0.75 * (PI * u).sin()} />) }).collect();
    fframes::svgr!(<g><ellipse cx={x} cy={y + 0.02 * rx} rx={rx} ry={0.085 * rx} fill="#5F8FAA" opacity={0.4 * op} />{r}</g>)
}
/// något som flyter: spegelbilden under vattenlinjen, bilden klippt vid den, och ringar. form ritar saken med vattenlinjen på (x, y)
pub fn flyter<'a>(id: &str, t: f64, x: f64, y: f64, rx: f64, spegel: f64, form: Svgr<'a>) -> Svgr<'a> {
    fframes::svgr!(<g><clipPath id={format!("{id}-ned")}><rect x="-4000" y={y} width="9000" height={spegel} /></clipPath><clipPath id={format!("{id}-upp")}><rect x="-4000" y="-4000" width="9000" height={4000. + y + 1.} /></clipPath>
        <g clip-path={format!("url(#{id}-ned)")} opacity="0.2"><g transform={format!("translate(0 {:.1}) scale(1 -1)", 2. * y)}>{form.clone()}</g></g>{ringar(t, x, y, rx, 1.)}<g clip-path={format!("url(#{id}-upp)")}>{form}</g></g>)
}
/// stadens kaj på andra sidan vattnet: så hög är muren mellan gatan och vattenytan
pub const KAJ_H: f64 = 40.;
const BAK_P: f64 = 0.36;
/// husen i en obruten rad på en kaj med gata, stenmur, skugga och spegelbild. x0: skarven där hus 0 börjar (hus -1, -2 … till vänster om det), y: husens fot, k: skalan (1 = 400 px höga hus), b: ritas så långt åt höger
#[allow(clippy::too_many_arguments)]
pub fn husen<'a>(x0: f64, y: f64, k: f64, b: f64, vilka: impl Fn(i64) -> (Bild, bool), pdis: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (h, van, ihop) = (HUS_H * k, -900. * k.max(0.3), 22. * k);   // taken sticker ut: utan överlappet syns vattnet mellan bilderna
    let mut rad: Vec<(Bild, bool, f64, f64)> = vec![];
    let mut x = x0; let mut i = 0; while x < b + 60. && i < 60 { let (q, v) = vilka(i); let w = h * q.1; if x + w > van { rad.push((q, v, x, w)); } x += w - ihop; i += 1; }
    let mut x = x0; let mut i = -1; while x > van && i > -60 { let (q, v) = vilka(i); let w = h * q.1; x -= w - ihop; if x < b + 60. { rad.push((q, v, x, w)); } i -= 1; }
    let hus = |sy: f64, yy: f64, filter: &str| -> Vec<Svgr<'a>> { rad.iter().map(|&((fil, _), v, x, w)| ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({:.1} {yy:.1}) scale({} {sy})", x + w / 2., if v { -1 } else { 1 })} href={im.href()} x={-w / 2.} y={-h} width={w + 1.} height={h} preserveAspectRatio="none" filter={filter.to_string()} />)).into()).collect() };
    let id = format!("ko-spegel{:.0}", y * 10. + 7. * k); let vy = y + KAJ_H * k;
    fframes::svgr!(<g><clipPath id={id.clone()}><rect x="-900" y={vy} width="3800" height={96. * k} /></clipPath><g clip-path={format!("url(#{id})")} opacity="0.22">{hus(-0.6, vy + 6. * k, "none")}</g>{hus(1., y, if pdis { "url(#pdis)" } else { "none" })}{kajmur(x0, y, k, b)}</g>)
}
/// gatan framför husen, muren ner till vattnet med sina stenar, och skuggan på vattenytan
pub fn kajmur<'a>(x0: f64, y: f64, k: f64, b: f64) -> Svgr<'a> {
    let (a, w) = (-900., b + 1000.); let steg = 118. * k; let i0 = ((a - x0) / steg).floor() as i64;
    let sten: Vec<Svgr<'a>> = (i0..i0 + (w / steg) as i64 + 2).flat_map(|i| [(0., 0.40), (0.5, 0.70)].map(|(d, r)| (x0 + (i as f64 + d + 0.12 * h(i + 60)) * steg, r))).map(|(x, r)| fframes::svgr!(<rect x={x} y={y + (r * KAJ_H - 1.) * k} width={46. * k} height={6. * k} rx={3. * k} fill="#8B929A" opacity="0.55" />)).collect();
    let ringar: Vec<Svgr<'a>> = (i0 / 4..i0 / 4 + (w / steg / 4.) as i64 + 3).map(|i| x0 + (4 * i) as f64 * steg + 70. * k).map(|x| fframes::svgr!(<rect x={x} y={y + 12. * k} width={9. * k} height={(KAJ_H - 14.) * k} rx={4. * k} fill="#6E5A48" opacity="0.8" />)).collect();
    fframes::svgr!(<g><rect x={a} y={y + (KAJ_H - 3.) * k} width={w} height={26. * k} rx={6. * k} fill="#3F6C86" opacity="0.30" /><rect x={a} y={y - 5. * k} width={w} height={16. * k} fill="#CFCDC5" /><rect x={a} y={y - 5. * k} width={w} height={5. * k} fill="#8E8A84" opacity="0.35" />
        <rect x={a} y={y + 9. * k} width={w} height={(KAJ_H - 9.) * k} fill="#A5ABB1" /><rect x={a} y={y + 7. * k} width={w} height={7. * k} fill="#EAE8E0" />{sten}{ringar}<rect x={a} y={y + (KAJ_H - 6.) * k} width={w} height={6. * k} fill="#5B7482" opacity="0.7" /></g>)
}
/// den bortre raden: högre upp och blekare, med tre gröna kopparspiror
pub fn bakrad<'a>(x0: f64, y: f64, k: f64, b: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let hh = 0.9 * HUS_H * k; let lyft = 92. * k; let w = |i: i64| hh * if i.rem_euclid(2) == 0 { HUS2_LANGT.1 } else { HUS_LANGT.1 }; let par = w(0) + w(1); let j0 = ((-60. - x0) / par).floor() as i64;
    let rad: Vec<Svgr<'a>> = (j0..j0 + (b / par) as i64 + 3).flat_map(|j| [(HUS2_LANGT, x0 + j as f64 * par), (HUS_LANGT, x0 + j as f64 * par + w(0))]).map(|(q, x)| ctx.get_image(q.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - lyft - hh} width={hh * q.1 + 1.} height={hh} preserveAspectRatio="none" />)).into()).collect();
    // spirorna: koppargröna, bleka som raden, en smal kon på ett torn med två avsatser
    let spira = |x: f64, q: f64| { let (x, t, r) = (x, y - lyft - hh + 60. * k, k * q); fframes::svgr!(<g transform={format!("translate({x:.1} {t:.1}) scale({r:.4})")}><path d="M-34 90 L-34 -40 L34 -40 L34 90 Z" fill="#C9A9A0" /><path d="M4 90 L4 -40 L34 -40 L34 90 Z" fill="#B99990" opacity="0.6" /><rect x="-13" y="-24" width="26" height="40" rx="13" fill="#8FA6B2" /><path d="M-42 -38 Q0 -52 42 -38 Q30 -62 20 -78 L-20 -78 Q-30 -62 -42 -38 Z" fill="#A9CFC0" /><rect x="-18" y="-104" width="36" height="28" fill="#BCDCCF" /><path d="M-25 -102 Q-8 -134 -3 -232 L3 -232 Q8 -134 25 -102 Z" fill="#A9CFC0" /><path d="M2 -102 Q6 -134 1 -232 L3 -232 Q8 -134 25 -102 Z" fill="#8DBBA9" opacity="0.8" /><circle cx="0" cy="-236" r="7" fill="#E9CF86" /></g>) };
    let spiror: Vec<Svgr<'a>> = (j0..j0 + (b / par) as i64 + 3).flat_map(|j| [(x0 + (j as f64 + 0.23) * par, 0.92), (x0 + (j as f64 + 0.71) * par, 0.74)]).filter(|q| (-120. ..b + 120.).contains(&q.0)).map(|(x, q)| spira(x, q)).collect();
    fframes::svgr!(<g>{spiror}{rad}</g>)
}
/// väderkvarnen med vingarna vridna `grader`, foten i (x, y) och hela höjden h (till hättans topp)
pub fn kvarn<'a>(x: f64, y: f64, h: f64, grader: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (hus, vingar) = if liten { (KVARNHUS_LITEN, VINGAR_LITEN) } else { (KVARNHUS, VINGAR) }; let d = h * NAV[2];
    fframes::svgr!(<g>{bild(hus, x, y, h, false, ctx)}{ctx.get_image(vingar.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({:.1} {:.1}) rotate({grader:.2})", x + (NAV[0] - 0.5) * h * hus.1, y - h + NAV[1] * h)} x={-d / 2.} y={-d / 2.} width={d} height={d} preserveAspectRatio="none" />))}</g>)
}
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit. dy: hur långt upp kajkanten flyttas (utifrån, så att bussen står på kajen). b: så långt åt höger ritas allt
pub fn stad<'a>(t: f64, bx: f64, dy: f64, b: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let k = kartan(); let l = &k.l; let hy = HUS_Y - 0.6 * dy; let kant = |x: f64| kanty(l, x) - dy;
    // staden är en enda lång rad på sin kaj, utan luckor (Sanna 28/12: "sometimes too little city or floating city in water"), och bakom den en högre, blekare rad som glider långsammare
    let slut = (l[2] - 1500.) * HUS_P + 420.;
    let stan = fframes::svgr!(<g>{bakrad(slut * BAK_P / HUS_P - s * BAK_P, hy - 6., 1., b, ctx)}{husen(slut - s * HUS_P, hy, 1., b, |i| husrad(i.unsigned_abs() as usize), true, ctx)}</g>);
    // båtarna som ligger förtöjda intill kajen
    let batar: Vec<Svgr<'a>> = [(l[0] - 1500., 122., false), (l[1] - 980., 116., true), (l[3] - 960., 120., false)].iter().map(|&(x, h, v)| { let (x, y) = (x - s, KANT - dy - 8.); if !(-400. ..b + 400.).contains(&x) { return Svgr::empty(); } let g = 3. * (TAU * t / 3.8 + x * 0.).sin(); flyter(&format!("bat{}", v as u8), t, x, y, 0.42 * h * TRAEBAT.1, 40., bild(TRAEBAT, x, y + 0.2 * h + g, h, v, ctx)) }).collect();
    fframes::svgr!(<g>{defs()}{stan}
        {krus(t, s, hy + KAJ_H + 14., 900., b, 1.)}{batar}{kajen(s, dy, l, &kant, b + 80.)}</g>)
}
/// kajen närmast: kantstenen, stenläggningen, och gräsbackarna vid svanen
fn kajen<'a>(s: f64, dy: f64, l: &[f64; 4], kant: &dyn Fn(f64) -> f64, hoger: f64) -> Svgr<'a> {
    let pkt = |a: f64, b: f64, ner: f64| { let n = ((b - a) / 40.).ceil().max(1.) as usize; (0..=n).map(|i| { let x = a + (b - a) * i as f64 / n as f64; format!("{x:.1} {:.1}", kant(x + s) + ner) }).collect::<Vec<_>>() };
    let slut = (l[3] + BRO_FRAN - s).min(hoger); if slut < -60. { return Svgr::empty(); }
    let p = pkt(-60., slut, 0.); let yta = format!("M{} L{slut:.1} 1000 L-60 1000 Z", p.join(" L")); let linje = |ner: f64| format!("M{}", pkt(-60., slut, ner).join(" L"));
    // fogarna i kantstenen och några få flata stenar i marken
    let fog: Vec<Svgr<'a>> = { let i0 = ((s - 60.) / 190.).floor() as i64; (i0..i0 + 17).filter_map(|i| { let x = i as f64 * 190. - s; if x > slut { return None; } let y = kant(x + s); Some(fframes::svgr!(<rect x={x} y={y + 3.} width="4" height="17" rx="2" fill="#A9ABAC" opacity="0.8" />)) }).collect() };
    let sten: Vec<Svgr<'a>> = { let i0 = ((s - 200.) / 330.).floor() as i64; (i0..i0 + 11).flat_map(|i| { let x = i as f64 * 330. + 150. * h(i) - s; let y = kant(x + s) + 44. + (18. + 0.9 * dy) * h(i + 40); let k = 1. + 0.006 * dy * h(i + 40); [(0., 0., 1.), (84., 4., 0.8), (38., 25., 0.9)].map(move |(a, b, q)| (x + a * k, y + b * k, 74. * q * k, 18. * k)) }).filter(|q| q.0 < slut - 90.).map(|(x, y, w, h)| fframes::svgr!(<rect x={x} y={y} width={w} height={h} rx={0.45 * h} fill="#B9B8B3" opacity="0.5" />)).collect() };
    let back: Vec<Svgr<'a>> = BACKAR.iter().filter_map(|&[a, b]| { let (a, b) = ((l[2] + a - s).max(-60.), (l[2] + b - s).min(hoger)); if b <= a { return None; }
        // mjuka vågor i överkanten, och ändarna rundas ner i marken
        let n = ((b - a) / 26.).ceil() as usize; let (a0, b0) = (l[2] + BACKAR[if a + s < l[2] { 0 } else { 1 }][0], l[2] + BACKAR[if a + s < l[2] { 0 } else { 1 }][1]);
        let q: Vec<String> = (0..=n).map(|i| { let x = a + (b - a) * i as f64 / n as f64; let xw = x + s; let r = if b0 > l[2] { 520. } else { 130. }; let e = mjuk((xw - a0) / r).min(mjuk((b0 - xw) / r)); format!("{x:.1} {:.1}", kant(xw) - (16. + 5. * (xw / 47.).sin() + 3. * (xw / 19.).sin()) * e + 150. * (1. - e)) }).collect();
        Some(fframes::svgr!(<path d={format!("M{} L{b:.1} 1000 L{a:.1} 1000 Z", q.join(" L"))} fill={GRON} />)) }).collect();
    fframes::svgr!(<g><linearGradient id="ko-kaj" gradientUnits="userSpaceOnUse" x1="0" y1={KANT - dy} x2="0" y2={KANT - dy + 110. + dy}><stop offset="0" stop-color="#D5D3CB" /><stop offset="1" stop-color="#C3C2BC" /></linearGradient>
        <path d={linje(-3.)} fill="none" stroke="#3F6C86" stroke-width="10" opacity="0.28" /><path d={yta} fill="url(#ko-kaj)" /><path d={linje(12.)} fill="none" stroke="#E6E4DC" stroke-width="22" /><path d={linje(25.)} fill="none" stroke="#3C465C" stroke-width="5" opacity="0.16" />{fog}{sten}{back}</g>)
}
/// gräsets gröna ton (Flows tuvor)
pub const GRON: &str = "#93BE5B";

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Kopenhamn(Mas), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// måsen: tittar upp över kajkanten och kliver upp på gräset
pub const MASEN: Stopp = Stopp { djur: "mas", rigg: include_str!("../../../../avsnitt/126-bussen-till-kopenhamn/dockor/mas/mas-rigg.json"), hojd: 300., fot: MAS_FOT, nos_x: 60., x: 900.,
    kliv: 130., kliv_d: 2.5, repliker: [("", R05), ("", R06), ("", R08), ("", R09), ("", R10), ("", R11)], ..GRUND };
/// cykeln: x är mitten, bussen rullar `kryp` px i gisspausen
pub const CYKELN: Stopp = Stopp { djur: "cykel", x: 1110., kliv_d: 2.6, kryp: 210., handling: Handling::Kopenhamn(Cykel), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
pub const SVANEN: Stopp = Stopp { djur: "svan", rigg: include_str!("../../../../avsnitt/126-bussen-till-kopenhamn/dockor/svan/svan-rigg.json"), hojd: 640., fot: SVAN_FOT, nos_x: 60., x: 1030.,
    kliv: 330., kliv_d: 2.7, handling: Handling::Kopenhamn(Svan), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 43, 44, 45, 46, 47 (41 och 42 när halvorna reser sig, se `Bron`)
pub const BRON: Stopp = Stopp { djur: "bro", x: 1200., kryp: 0., handling: Handling::Kopenhamn(Bro), repliker: [("", R40), ("", R43), ("", R44), ("", R45), ("", R46), ("", R47)], ..GRUND };

/// måsens närbild: masken kommer upp, gömmer sig, och bilden slutar
#[derive(Clone, Copy)]
pub struct Masken { pub upp: f64, pub ner: f64 }
pub(crate) fn masken(t: &Tider) -> Masken { let upp = t.fakta[0] + 0.6 + R07 + 0.7; Masken { upp, ner: upp + 0.6 + R08 + 0.8 } }
/// brons tider: klippet ut (detaljen), helbilden, halvorna reser sig, står öppna, båten kommer, halvorna går ner, är nere, klippet in
#[derive(Clone, Copy)]
pub struct Bron { pub ut: f64, pub hel: f64, pub res: [f64; 2], pub bat: [f64; 2], pub ner: [f64; 2], pub inn: f64 }
pub fn bron(vem: f64) -> Bron { let ut = vem - 0.5; let hel = vem + R40 + 0.4; let r0 = vem + R40 + 3.; let r1 = r0 + 0.6 + R41 + 0.7 + R42 + 0.9; let b0 = r1 + 0.3 + 0.5 + R43 + 1.1; let n0 = b0 + 6.4; let n1 = n0 + 3.2; Bron { ut, hel, res: [r0, r1], bat: [b0, b0 + 9.], ner: [n0, n1], inn: n1 + 0.3 + R45 + 0.8 } }
/// 0 = detaljen på springan, 1 = helbilden, None = inne i bussen
pub(crate) fn utifran(tt: &Tider, t: f64) -> Option<usize> { let b = bron(tt.vem); let t = t + 1e-3; if t >= b.ut && t < b.hel { Some(0) } else if t >= b.hel && t < b.inn { Some(1) } else { None } }

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, if djur == Mas { R07 + 1.3 } else { 0. });
    match djur {
        Mas => { let m = masken(&t); t.handl = m.upp; t.m_handl = m.upp + 0.6; let a = m.ner + 0.9 + R09 + 1.1; narbild(&mut t, a, a, a, a + 0.6); }   // hela maskhistorien i en enda närbild
        Cykel => { let a = t.handl + 0.6 + R14 + 1.; let rad = a + 0.35; let b = rad + R15 + 1.7; narbild(&mut t, a, rad, b, b + 0.4); }          // hjulen och pedalerna snurrar, sedan cyklarna längs väggen
        Svan => { let a = t.handl + 0.9 + R20 + 0.7; t.m_handl = t.handl + 0.9; let rad = a + 0.35; let b = rad + R21 + 1.4; narbild(&mut t, a, rad, b, b + 0.4); }
        Bro => {
            t.vem = t.k1 + 2.2; let b = bron(t.vem); t.kliv = b.res; t.pop = b.res[1] + 0.3; t.namn = t.pop + 0.5; t.handl = b.bat[0]; t.m_handl = t.handl + 0.6;
            t.k2 = b.inn; t.harm = b.inn; t.m_harm = b.inn; t.k3 = b.inn; t.nick = b.inn + 0.2; t.hejda = b.inn + 1.2; t.tut = t.hejda + R46 + 1.5;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.rull = [b.inn + 0.2, t.gas[0] - 0.8]; t.rull_v = 0.34; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Mas => Pose { v: vec![("huvud", 2.2 * s(3.4, 0.)), ("vinge", 1. * s(2.8, 0.2))], ..Default::default() },
        Svan => Pose { v: vec![("huvud", 1.8 * s(4.2, 0.)), ("vinge", 0.8 * s(3.4, 0.2))], ..Default::default() },
        _ => Pose::default(),
    }
}
/// svanens hals: huvudet tar hela rörelsen, fästet i bröstet ingen, och halsen däremellan böjs mjukt
fn hals(p: &Pose, y: f64) -> Mat { let w = 1. - mjuk((y - SVAN_HALS[0]) / (SVAN_HALS[1] - SVAN_HALS[0])); let (g, v) = (p.dx("huvud"), p.g("huvud")); mul([1., 0., 0., 1., g[0] * w, g[1] * w], vrid(v * w, SVAN_FASTE)) }
fn remsor() -> Vec<Vec<f64>> { RUTOR.with(|r| serde_json::from_value(r["remsor"]["svan"].clone()).expect("remsor")) }

/// 1: måsen syns så här långt över kajkanten (px), hålet där masken bor, bageriet
const TITTAR: f64 = 82.;
const HAL_X: f64 = -196.;
const HAL_Y: f64 = 818.;
const MASK_H: f64 = 74.;
const BAGERI_X: f64 = 590.;
const BAGERI_H: f64 = 540.;
/// bageriets fönster ovanför disken (vänster, topp, höger, disken), kafékvinnan (vänster, topp, skala) och fatet (mitten, foten, bredden), i kioskens px (1662 × 1341)
const KIOSK_PX: f64 = 1341.;
const FONSTER: [f64; 4] = [240., 628., 1024., 1106.];
const KVINNA_VID: [f64; 3] = [530., 664., 0.45];
const FATET_VID: [f64; 3] = [420., 1156., 340.];
/// 2: cykelns höjd, var hjulen står, häcken som glider undan, och stället med fem cyklar (x från cykeln)
const CYKEL_H: f64 = 380.;
const CYKEL_Y: f64 = 812.;
const HACK_H: f64 = 372.;
const UNDAN: f64 = 520.;
const STALL_X: f64 = 1500.;
/// 3: vattenlinjen där svanen simmar, och ungarnas storlek
pub const VATTEN: f64 = 772.;
/// det som glider förbi före och efter stoppet: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Mas => &[(POLLARE, -1330., 800., 76.), (LYKTA, -1010., 800., 520.), (TUVA_BLOM, -560., 812., 92.)],
        Cykel => &[],
        Svan => &[(LYKTA, -2280., 800., 520.), (TUVA_BLOM, -1880., 826., 96.), (TUVA, -1680., 836., 70.), (TUVA_BLOM, 1500., 826., 96.), (TUVA, 1750., 838., 70.)],
        Bro => &[(LYKTA, -1250., 800., 520.), (POLLARE, -700., 800., 76.), (LYKTA, 330., 800., 520.)],
    }
}

/// det som finns i bageriets fönster, ovanpå bilden av huset med foten på (x, y) och höjden h: kafékvinnan bakom disken, som vinkar och blinkar men inte säger något, och fatet med wienerbröden på disken (Sanna 27/12).
/// Armen ligger bakom kroppen och hänger ner mellan vinkningarna. Kvinnan ritas bara med KVINNA=1, som rendera-kopenhamn.sh sätter (godkänd av Sanna 27/12)
pub fn i_fonstret<'a>(id: &str, t: f64, x: f64, y: f64, h: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { i_fonstret_med(id, t, x, y, h, liten, true, ctx) }
/// klockan till `i_fonstret`: hon vinkar en enda gång, från t0, och blinkar annars bara (Sanna 28/12: "just wave once when in view")
pub fn en_gang(t: f64, t0: f64) -> f64 { if (0. ..6.).contains(&(t - t0)) { t - t0 } else { 1008. + t } }
/// fat: false = bara kafékvinnan, för en annan plats mat (137: pirogen)
#[allow(clippy::too_many_arguments)]
pub fn i_fonstret_med<'a>(id: &str, t: f64, x: f64, y: f64, h: f64, liten: bool, med_fat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { i_fonstret_av(None, id, t, x, y, h, liten, med_fat, ctx) }
/// person: en annan kropp i kvinnans ruta (779 × 1556) med samma armar och ögon på samma ställe, som kafémannen (130, washington_matt::KAFEMAN)
#[allow(clippy::too_many_arguments)]
pub fn i_fonstret_av<'a>(person: Option<Bild>, id: &str, t: f64, x: f64, y: f64, h: f64, liten: bool, med_fat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let fat = if liten { FATET_LITEN } else { FATET };
    let bild = |(fil, _): Bild, x: f64, y: f64, w: f64, h: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />)).into() };
    let k = h / KIOSK_PX; let [fx, fy, fb] = FATET_VID; let fh = fb / fat.1;
    let hon = if std::env::var_os("KVINNA").is_none() { Svgr::empty() } else { kvinnan_av(person, id, t, FONSTER, KVINNA_VID, liten, ctx) };
    fframes::svgr!(<g transform={format!("translate({:.2} {:.2}) scale({k:.5})", x - 0.5 * h * BAGERI.1, y - h)}>{hon}{if med_fat { fframes::svgr!(<g><ellipse cx={fx} cy={fy - 4.} rx={0.36 * fb} ry="9" fill="#7A4A18" opacity="0.35" />{bild(fat, fx - fb / 2., fy - fh, fb, fh)}</g>) } else { Svgr::empty() }}</g>)
}
/// kafékvinnan bakom en disk: vinkar och blinkar. fönstret (vänster, topp, höger, disken) och hon (vänster, topp, skala) i samma px (136 har henne i en annan kiosk)
pub fn kvinnan<'a>(id: &str, t: f64, [v, topp, ho, disk]: [f64; 4], [kx, ky, s]: [f64; 3], liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { kvinnan_av(None, id, t, [v, topp, ho, disk], [kx, ky, s], liten, ctx) }
#[allow(clippy::too_many_arguments)]
pub fn kvinnan_av<'a>(person: Option<Bild>, id: &str, t: f64, [v, topp, ho, disk]: [f64; 4], [kx, ky, s]: [f64; 3], liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (kvinna, arm) = if liten { (KVINNA_LITEN, [OVERARM_LITEN, UNDERARM_LITEN, OVERARM_FYLL_LITEN]) } else { (KVINNA, [OVERARM, UNDERARM, OVERARM_FYLL]) };
    let kvinna = person.unwrap_or(kvinna);
    let bild = |(fil, _): Bild, x: f64, y: f64, w: f64, h: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />)).into() };
        // i bildens egna px (779 × 1556): axeln (655, 872), ögonen (365, 471) och (564, 471). 6 s i taget: armen upp, tre vinkningar, ner igen.
        // vinkningen kommer från armbågen: överarmen rör sig lite, underarmen svänger mer och följer efter (Sanna 27/12: "add elbows rig to her"). Armen i sina px (235 × 934): axeln (117, 803), armbågen (127, 520)
        let u = if t > 1000. { 0. } else { t.rem_euclid(6.) }; let vag = |d: f64| (TAU * (u - 1.2 - d) / 1.1).sin();
        // på väg upp och ner är armbågen böjd, så att handen går nära kroppen och stannar innanför fönstret
        let a = mjuk(u - 0.3) - mjuk(u - 4.2); let b = mjuk(u - 0.1) - mjuk(u - 4.5);
        let axel = 173. - 122. * a + 2.5 * a * vag(0.); let armb = 3. - 39. * b - 225. * a * (1. - a) + 13. * a * vag(0.14);
        let lock = crate::blink(t.rem_euclid(9.), &[1.6, 5.1, 8.2]); let gunga = 0.8 * a * (TAU * (u - 1.2) / 2.2).sin();
        let oga = |ox: f64| fframes::svgr!(<g><ellipse cx={ox} cy="471" rx="24" ry="33" fill="#F9C7AA" /><path d={format!("M{} 474 Q{ox} 486 {} 474", ox - 20., ox + 20.)} fill="none" stroke="#4A3029" stroke-width="7" stroke-linecap="round" /></g>);
        fframes::svgr!(<g><clipPath id={format!("{id}-ruta")}><rect x={v} y={topp} width={ho - v} height={disk - topp} /></clipPath><g clip-path={format!("url(#{id}-ruta)")}><g transform={format!("translate({kx} {ky}) scale({s}) rotate({gunga:.2} 390 1500)")}>
            <g transform={format!("translate(655 872) rotate({axel:.2}) scale(0.86) translate(-117 -803)")}>{bild(arm[0], 0., 414., 235., 520.)}<g transform={format!("rotate({armb:.2} 127 520)")}>{bild(arm[1], 0., 0., 235., 626.)}</g>{bild(arm[2], 0., 414., 235., 520.)}</g>{bild(kvinna, 0., 0., 779., 1556.)}{if lock > 0.5 { fframes::svgr!(<g>{oga(365.)}{oga(564.)}</g>) } else { Svgr::empty() }}</g></g></g>)
}
impl StoppFilm {
    pub fn ko_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> { vagen(djur).iter().map(|v| (v.0.0, v.0.1, self.lag_x + v.1, v.2, v.3)).collect() }
    /// bilden på cyklarna längs väggen ligger längre fram på samma vägg: så långt flyttas landskapet i klippet
    fn ko_skift(&self, t: f64) -> f64 { let t = t + 1e-3; if let Handling::Kopenhamn(Cykel) = self.stopp.handling { if t >= self.t.k2 && t < self.t.k3 { return STALL_X - 80.; } } 0. }
    /// var riggens fot är (lagret), skalan och posen
    fn ko_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let nicka = bump(t, tt.nick, 0.9); let mut p = vila(djur, t); let u = (t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]);
        match djur {
            Mas => {
                // huvudet guppar bakom kajkanten, sedan ett litet skutt upp på kanten och några steg fram på gräset
                let upp = mjuk(u / 0.22); let ga = mjuk((u - 0.34) / 0.66); let vag = self.stopp.kliv * ga; let gar = fonster(t, tt.kliv[0] + 0.34 * (tt.kliv[1] - tt.kliv[0]), tt.kliv[1], 0.2);
                for (d, f) in [("ben", 0.), ("ben-bort", 0.5)] { p.v.push((d, 22. * gar * steg(vag / 62. + 0.25 + f))); }
                p.v.push(("vinge", 9. * bump(t, tt.kliv[0], 0.75))); p.v.push(("huvud", 5. * (1. - upp) * (TAU * 0.8 * (t - tt.vem)).sin()));
                // trampar: benen lyfts växelvis, kroppen gungar med
                let m = masken(tt); let tr = fonster(t, tt.fakta[0] + 0.15, m.upp + 0.1, 0.25); let f = (t - tt.fakta[0]) * 2.1;
                for (d, q) in [("ben", 0.), ("ben-bort", 0.5)] { let l = (TAU * (f + q)).sin().max(0.); p.glid.push((d, [0., -58. * tr * l])); p.v.push((d, 9. * tr * l)); }
                p.hel += 2.2 * tr * (TAU * f).sin(); p.kring = self.stopp.fot;
                // tittar ner på masken med huvudet på sned, och sedan ner i hålet
                let ser = fonster(t, m.upp + 0.25, m.ner + 0.1, 0.35); let hal = fonster(t, m.ner + 0.45, tt.k3 + 0.1, 0.45); p.v.push(("huvud", -15. * ser - 27. * hal - 12. * nicka)); p.hel += -9. * hal; p.glid.push(("huvud", [-26. * hal, 22. * hal]));
                for d in ["ben", "ben-bort"] { p.v.push((d, 9. * hal)); }
                let gupp = 5. * (TAU * t / 2.4).sin() * (1. - upp); let y = KANT + 4. + ((self.stopp.fot[1] - 241.) * rs - TITTAR - 48.) * (1. - upp) + gupp - 52. * bump(u, 0.12, 0.24) + (MARKEN - KANT - 4.) * ga;
                ([self.lag_x + self.stopp.kliv * (1. - ga), y], rs, p)
            }
            Svan => {
                // simmar ur vassen: jämn fart, halsen lite bakåt när den tar fart, sedan stilla på vattnet
                let sim = self.stopp.kliv * (1. - mjuk(u)); let drar = fonster(t, tt.kliv[0], tt.kliv[1], 0.5); p.v.push(("huvud", 3. * drar - 13. * nicka - 9. * bump(t, tt.hejda + 0.2, 1.8)));
                // vänder sig mot ungarna på ryggen i närbilden
                p.v.push(("huvud", 5. * fonster(t, tt.handl + 0.2, tt.k3, 0.6)));
                ([self.lag_x + sim, VATTEN + 3. * (TAU * t / 3.2).sin()], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn ko_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.ko_lage(djur, t); if matches!(djur, Cykel | Bro) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn ko_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.);
        if djur == Bro { return hel; }
        // måsen: trampar, masken upp och ner i samma närbild
        if djur == Mas && t >= tt.fakta[0] - 0.2 && t < tt.k3 { return (Prov::i_bild([self.stopp.x - 90., 645.]), 2.3); }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Mas => [self.stopp.x + self.stopp.kliv - 20., 640.], Cykel => [self.stopp.x + self.stopp.kryp + 130., 660.], _ => [self.stopp.x + self.stopp.kliv - 90., 590.] });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], 2.1_f64.powf(1. - u));
        }
        if djur == Cykel { (Prov::i_bild([1150., 560.]), 1.72) } else { (self.ko_px(djur, tt.k2, [SVAN_RYGG[0] - 40., SVAN_RYGG[1] - 60.]), 2.5) }
    }
    /// dockan i riggens px, som pa_docka: halsen i remsor för svanen, och `mellan` ritas just före delen med det namnet
    fn ko_docka<'a>(&self, l: &Lage, p: &Pose, mellan: Option<(&str, Svgr<'a>)>, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten"); let remsad = rigg == "svan"; let halsen = if remsad { remsor() } else { vec![] };
        let vr = |d: &str| { if remsad && d == "huvud" { return remsa(&halsen[0], hals(p, halsen[0][4]), hals(p, halsen[0][5])); } let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, vr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str, kant: &str| -> Svgr<'a> { if remsad && d == "huvud" {
            let r: Vec<Svgr<'a>> = halsen.iter().enumerate().rev().map(|(i, q)| ctx.get_image(&format!("kopenhamn-{namn}-huvud-{i}{kant}.png")).map(|im| fframes::svgr!(<image href={im.href()} transform={remsa(q, hals(p, q[4]), hals(p, q[5]))} x={q[0]} y={q[1]} width={q[2]} height={q[3]} preserveAspectRatio="none" />)).into()).collect();
            fframes::svgr!(<g filter={filter.to_string()}>{r}</g>) } else { ctx.get_image(&format!("kopenhamn-{namn}-{d}{kant}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() } };
        let alla = |n: usize, kant: &str| lager[..n].iter().map(|(d, tr)| en(d, tr, "", kant)).collect::<Vec<Svgr<'a>>>();
        // hela djuret med vit kant underst, sedan delarna utan kant: vitt syns bara utanför djuret, hur det än rör sig
        let hel = alla(lager.len(), "-kant"); let mut bak = hel.clone(); if let Some((_, m)) = &mellan { bak.push(m.clone()); }
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, bak, l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])]; ut.extend(hel);
        for (i, (d, tr)) in lager.iter().enumerate() {
            if let Some((v, m)) = &mellan { if v == d { ut.push(m.clone()); } }
            // halsen får ingen skugga: den tonas ut i bröstet, och skuggan skulle lysa igenom där
            if i > 0 && !(remsad && *d == "huvud") { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i, "")}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)", "")}</g></g>)); }
            ut.push(en(d, tr, "", "")); if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten"). Riggens px. upp: ungarna på svanens rygg (0–1)
    pub fn ko_fri<'a>(&self, t: f64, bl: f64, gul: [f64; 2], upp: f64, p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let m = self.stopp.djur.starts_with("svan").then(|| ("vinge", ungar(t, upp, 0., ctx))); self.ko_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, m, &format!("fri-{}", self.stopp.djur), ctx) }

    pub(crate) fn ko_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-4600. ..5000.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.ko_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x); let id = format!("ko-{}", self.stopp.djur);
        let mut l = self.lage(t); l.gul[1] = if djur == Mas { 13. } else { 17. } / rs; if djur == Mas && t > tt.fakta[0] - 0.2 { l.gul[0] = -1.; }
        let docka = |m: Option<(&str, Svgr<'a>)>| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.5 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.ko_docka(&l, &p, m, &id, ctx)}</g>) };
        let platt = |b: Bild, dx: f64, y: f64, h: f64| bild(b, x0 + dx, y, h, false, ctx);
        let scen = match djur {
            Mas => {
                let m = masken(tt); let uppe = t >= tt.kliv[0] + 0.24 * (tt.kliv[1] - tt.kliv[0]);
                let mas = if !syns { Svgr::empty() } else if uppe { fframes::svgr!(<g>{skugga(x + 10., q[1] + 2., 0.24 * rs * 1000., mjuk((t - tt.kliv[0] - 0.9) / 0.3))}{docka(None)}</g>) }
                    else { fframes::svgr!(<g><clipPath id="ko-kant"><rect x="-3000" y="-3000" width="9000" height={3000. + KANT - 45.} /></clipPath><g clip-path="url(#ko-kant)">{docka(None)}</g></g>) };
                // masken: tittar upp, vickar lite, och drar sig ner igen. Klippt i hålets mörka öppning
                let (hx, u) = (x0 + HAL_X, mjuk((t - m.upp) / 0.55) - mjuk((t - m.ner) / 0.28)); let hal = mjuk((t - m.upp + 0.12) / 0.2);
                let mask = if hal <= 0. || !syns { Svgr::empty() } else { let vick = 5. * (TAU * (t - m.upp) / 1.3).sin();
                    fframes::svgr!(<g><g transform={format!("translate({hx:.1} {HAL_Y}) scale({hal:.3})")}>{bild(HAL, 0., 13., 26., false, ctx)}</g><clipPath id="ko-hal"><path d={format!("M{:.1} 0 L{:.1} 0 L{:.1} {HAL_Y} Q{hx:.1} {:.1} {:.1} {HAL_Y} Z", hx - 90., hx + 90., hx + 27., HAL_Y + 13., hx - 27.)} /></clipPath>
                        <g clip-path="url(#ko-hal)"><g transform={format!("translate({hx:.1} {:.1}) rotate({vick:.2})", HAL_Y + 12. + (MASK_H + 14.) * (1. - u))}>{bild(MASK, 0., 0., MASK_H * 1.15, false, ctx)}</g></g></g>) };
                let syns_kiosk = (-900. ..2600.).contains(&(x0 + BAGERI_X)); let gx = x0 - 40.; let grasmatta = fframes::svgr!(<path d={format!("M{:.1} 842 Q{:.1} 786 {:.1} 782 Q{gx:.1} 772 {:.1} 782 Q{:.1} 786 {:.1} 842 L{:.1} 1000 L{:.1} 1000 Z", gx - 460., gx - 440., gx - 340., gx + 700., gx + 1010., gx + 1060., gx + 1060., gx - 460.)} fill={GRON} />);
                // en liten motorbåt i kanalen (Sanna 27/12: "add a boat at some point going in river too", "byt båten i kanalen mot en annan"): fram bakom kiosken när bussen har åkt, lugnt åt höger, tills cykelns mur skymmer den. Malin nämner den inte
                // Sanna 28/12: "boat go slower and more placed in middle of water": den följer vattnet (0,62 av bussens fart, som krusningarna där) och åker själv bara 70 px/s. Vattnet går från y 626 till kajkanten 723 i lagret, vattenlinjen ligger på 692
                let u = t - tt.tut; let bat = if (-0.4..8.5).contains(&u) { let (bx, by, bh) = (1477. + 70. * u - 0.62 * (s - self.s(tt.tut)), 692., 186. / KANALBAT.1); flyter("ko-kanal", t, bx, by, 64., 26., bild(KANALBAT, bx, by + 0.1 * bh + 1.2 * (TAU * t / 3.1).sin(), bh, false, ctx)) } else { Svgr::empty() };
                // måsen är bakom gräsmattan tills den står på kanten
                fframes::svgr!(<g>{bat}{if uppe { Svgr::empty() } else { mas.clone() }}{platt(BAGERI, BAGERI_X, 788., BAGERI_H)}{if syns_kiosk { i_fonstret("ko-kiosk", en_gang(t, self.t.hejda - 0.2), x0 + BAGERI_X, 788., BAGERI_H, false, ctx) } else { Svgr::empty() }}{grasmatta}{skugga(x0 + BAGERI_X, 792., 0.5 * BAGERI_H * BAGERI.1, 0.8)}{platt(GRASREMSA, BAGERI_X + 190., 806., 62.)}{platt(TUVA_BLOM, -350., 812., 84.)}{mask}{if uppe { mas } else { Svgr::empty() }}{platt(TUVA, 150., 850., 50.)}{platt(TUVA, -390., 856., 46.)}</g>)
            }
            Cykel => {
                let und = UNDAN * mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let x1 = x0 - self.ko_skift(t);
                let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x1 + dx, y, h, false, 0., ctx); let vh = 470.; let vb = vh * TEGELVAGG.1 - 46.;
                let i_bild = self.ko_skift(t) > 0.; let antal = if i_bild { 3 } else { 2 };          // muren slutar före svanens vatten; i närbilden går den hela vägen
                let vagg: Vec<Svgr<'a>> = (0..antal).map(|n| bild(TEGELVAGG, x1 - 900. + vb * n as f64, 786., vh, n == 1, ctx)).collect();
                let snurr = 1.7 * varv(t, tt.handl - 0.1, tt.k2 + 1.); let k = 1. + 0.05 * bump(t, tt.pop, 0.45); let g = t - tt.pop; let c = || ladcykel(x1, CYKEL_Y, CYKEL_H, snurr, 0., false, ctx); let ch = CYKEL_H;
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur(&id, vec![c()], g, 17., [x1, CYKEL_Y - ch / 2.], [x1 - 0.5 * ch * LADCYKEL.1 - 40., CYKEL_Y - ch - 40., ch * LADCYKEL.1 + 80., ch + 80.]) } else { Svgr::empty() };
                let stolpe = |x: f64| fframes::svgr!(<g><rect x={x - 40.} y="296" width="80" height="494" rx="5" fill="#A94F3B" /><rect x={x + 14.} y="300" width="26" height="488" fill="#8E3F30" opacity="0.35" /><rect x={x - 52.} y="272" width="104" height="38" rx="9" fill="#D3D1C9" /><rect x={x - 52.} y="298" width="104" height="12" rx="6" fill="#3C465C" opacity="0.16" /><rect x={x - 48.} y="768" width="96" height="26" rx="6" fill="#CFCDC5" /></g>);
                let ra: Vec<Svgr<'a>> = CYKLAR.iter().enumerate().filter(|_| i_bild).map(|(n, &b)| i(b, STALL_X + 215. * (n as f64 - 2.), 806., 232.)).collect();
                fframes::svgr!(<g>{vagg}{stolpe(x1 - 900. - vb / 2.)}{stolpe(x1 - 900. + (antal as f64 - 0.5) * vb)}<rect x={x1 - 900. - vb / 2.} y="783" width={antal as f64 * vb} height="24" fill="url(#pner)" />{skugga(x1, CYKEL_Y - 3., 0.44 * ch * LADCYKEL.1, 1.)}<g transform={format!("translate({x1:.1} {CYKEL_Y}) scale({k:.4}) translate({:.1} {})", -x1, -CYKEL_Y)}>{gul}{c()}</g>
                    {ra}{if i_bild { bild(CYKELSTALL, x1 + STALL_X, 815., 1090. / CYKELSTALL.1, false, ctx) } else { Svgr::empty() }}{i(HACK, -300. - und, 822., HACK_H)}</g>)
            }
            Svan => {
                let upp = mjuk((t - tt.handl) / 0.55) + 0.12 * bump(t, tt.handl + 0.25, 0.5); let ner = 0.14 * mjuk((t - tt.k2 - 0.5) / 1.6);          // ungarna tittar upp, och lägger sig till rätta i närbilden
                let svan = if syns { flyter(&id, t, x + 14., VATTEN, 0.33 * rs * 1000., 62., docka(Some(("vinge", ungar(t, upp - ner, ner / 0.14, ctx))))) } else { Svgr::empty() };
                let v = |b: Bild, dx: f64, y: f64, h: f64, f: f64| { let lut = 0.9 * (TAU * t / 5.2 + f).sin(); let w = h * b.1; let xx = x0 + dx; if !(-w..1640. + w).contains(&xx) { return Svgr::empty(); } ctx.get_image(b.0).map(|im| fframes::svgr!(<g><ellipse cx={xx} cy={y - 6.} rx={0.46 * w} ry={0.045 * w} fill="#5F8FAA" opacity="0.4" /><image transform={format!("translate({xx:.1} {y:.1}) skewX({lut:.3})")} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" /></g>)).into() };
                fframes::svgr!(<g>{v(VASS_LAG, 760., 742., 210., 1.)}{v(VASS_HOG, -1210., 772., 330., 2.)}{platt(BO, -1000., 800., 128.)}{v(VASS_LAG, -790., 806., 200., 0.4)}{v(VASS_LAG, -1260., 826., 190., 3.)}
                    {svan}{v(VASS_HOG, 420., 846., 400., 0.)}{v(VASS_LAG, 190., 852., 250., 1.7)}{v(VASS_LAG, 700., 856., 270., 4.)}</g>)
            }
            Bro => {
                // efter klippet in: segelbåten seglar bort på vattnet, och bussen rullar ut på bron med sitt räcke
                let b = bron(tt.vem); let u = t - b.inn; let bat = if u > -0.1 { let bh = 330. - 9. * u; let (bx, by) = (1240. - 38. * u - 0.35 * (s - self.s(b.inn)), 704. - 1.2 * u); flyter("ko-segel", t, bx, by, 0.34 * bh * SEGELBAT.1, 40., bild(SEGELBAT, bx, by + 0.045 * bh + 2. * (TAU * t / 3.1).sin(), bh, false, ctx)) } else { Svgr::empty() };
                fframes::svgr!(<g>{bat}{racket(x0 + BRO_FRAN)}</g>)
            }
        };
        fframes::svgr!(<g>{if djur == Bro { Svgr::empty() } else { fframes::svgr!(<g>{vag.clone()}</g>) }}{scen}{if djur == Bro { fframes::svgr!(<g>{vag}</g>) } else { Svgr::empty() }}</g>)
    }
}
/// brons körbana och gröna räcke närmast bussen, från x och åt höger
fn racket<'a>(x: f64) -> Svgr<'a> {
    if x > 1700. { return Svgr::empty(); } let (v, h) = (x.max(-60.), 1720.); let (y0, y1) = (672., 800.);
    let i0 = ((v - x) / 170.).floor().max(0.) as i64; let st: Vec<Svgr<'a>> = (i0..i0 + 12).map(|i| { let q = x + 18. + 170. * i as f64; fframes::svgr!(<g><rect x={q} y={y0} width="18" height={y1 - y0 + 6.} rx="6" fill={BRO_GRON} /><rect x={q + 3.} y={y0 + 6.} width="5" height={y1 - y0 - 8.} rx="2.5" fill={BRO_LJUS} opacity="0.7" /></g>) }).collect();
    fframes::svgr!(<g><rect x={v} y={y1 - 4.} width={h - v} height="200" fill="#9AA0A4" /><rect x={v} y={y1 - 6.} width={h - v} height="16" fill={BRO_GRON} />{st}<rect x={v} y={y0 - 12.} width={h - v} height="22" rx="9" fill={BRO_GRON} /><rect x={v + 4.} y={y0 - 9.} width={h - v} height="6" rx="3" fill={BRO_LJUS} opacity="0.7" /><rect x={v} y={y0 + 58.} width={h - v} height="11" rx="5" fill={BRO_GRON} /></g>)
}
/// hjulens varv när man trampar: mjukt i gång, lugn fart, och stannar mjukt
pub fn varv(t: f64, a: f64, b: f64) -> f64 { let i = |x: f64| if x <= 0. { 0. } else if x < 1. { x.powi(3) - x.powi(4) / 2. } else { x - 0.5 }; (1.4 * i((t - a) / 1.4) - 2. * i((t - b) / 2.)) * 0.3 }
/// lådcykeln med hjulen på (x, botten): båda hjulen snurrar v varv och pedalerna med dem (Sanna 29/12: "snurrar när man trampar", inte i vinden), blommorna i lådan vajar (grader)
pub fn ladcykel<'a>(x: f64, botten: f64, h: f64, v: f64, vind: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * LADCYKEL.1; let (kropp, hj, bl) = if liten { (LADCYKEL_LITEN, LADHJUL_LITEN, LADBLOM_LITEN) } else { (LADCYKEL, LADHJUL, LADBLOM) }; let r = |[cx, cy, d]: [f64; 3]| (x - w / 2. + cx * w, botten - h + cy * h, d * h);
    let hjul = |m: [f64; 3], grader: f64| { let (cx, cy, d) = r(m); ctx.get_image(hj.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({cx:.1} {cy:.1}) rotate({grader:.2})")} x={-d / 2.} y={-d / 2.} width={d} height={d} preserveAspectRatio="none" />)) };
    let (bx, by) = (x - w / 2. + BLOM[0] * w, botten - h + BLOM[1] * h); let (bb, bh) = (BLOM[2] * w, BLOM[2] * w / bl.1);
    let blom = ctx.get_image(bl.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({bx:.1} {by:.1}) skewX({:.2})", 3.5 * vind)} x={-bb / 2.} y={-bh} width={bb} height={bh} preserveAspectRatio="none" />));
    // veven går 0,6 varv per hjulvarv, pedalen ligger alltid plant. Den bortre armen är ett halvt varv efter, bakom ramen
    let (mx, my, l) = r(VEV); let k = l / 135.6; let vev = |halv: f64, arm: &'static str, pedal: &'static str| { let a = (64.5 + 216. * v + halv).to_radians(); let (px, py) = (mx + l * a.cos(), my + l * a.sin());
        fframes::svgr!(<g><line x1={mx} y1={my} x2={px} y2={py} stroke={arm} stroke-width={25. * k} stroke-linecap="round" /><rect x={px - 49. * k} y={py - 12.5 * k} width={98. * k} height={25. * k} rx={8. * k} fill={pedal} /></g>) };
    fframes::svgr!(<g>{hjul(HJUL_BAK, 360. * v)}{hjul(HJUL_FRAM, 360. * v)}{vev(180., "#35585F", "#45423F")}{bild(kropp, x, botten, h, false, ctx)}{vev(0., "#3D6770", "#56534F")}{blom}</g>)
}
/// svanens två ungar på ryggen, i riggens px: upp 0 = gömda bakom vingen, 1 = huvudena uppe. ro: 0–1 hur mycket de lagt sig till rätta (blundar)
pub fn ungar<'a>(t: f64, upp: f64, ro: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if upp <= 0.01 { return Svgr::empty(); }
    let en = |(fil, bh): Bild, [dx, h]: [f64; 2], oga: [f64; 3], f: f64| { let up = upp - 0.10 * f * (1. - upp.min(1.)); let (x, y) = (SVAN_RYGG[0] + dx, SVAN_RYGG[1] + 0.34 * h + (0.72 * h) * (1. - up)); let v = 3. * (TAU * (t / 2.7 + f)).sin() * (1. - 0.6 * ro); let w = h * bh;
        let bl = 1. - crate::blink(t, &[2.3 + f, 5.9 + f, 9.4 + f, 13.1 + f, 17.2 + f, 21.8 + f, 26.3 + f]); let (ox, oy, or) = (-w / 2. + oga[0] * w, -h + oga[1] * h, oga[2] * w);
        ctx.get_image(fil).map(|im| fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({v:.2})")}><image href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" /><ellipse cx={ox + 1.9 * or} cy={oy + 2.1 * or} rx={1.1 * or} ry={0.75 * or} fill="#EE8C95" opacity="0.5" /><ellipse cx={ox} cy={oy} rx={or} ry={(1.2 * or * bl).max(0.18 * or)} fill="#2B2523" /><circle cx={ox - 0.3 * or} cy={oy - 0.45 * or} r={0.32 * or * bl} fill="#FFFFFF" opacity="0.9" /></g>)) };
    fframes::svgr!(<g>{en(UNGE1, UNGE_PLATS[0], UNGE_OGA[0], 0.)}{en(UNGE2, UNGE_PLATS[1], UNGE_OGA[1], 0.6)}</g>)
}
/// dx från ryggens mitt och höjden, riggens px
const UNGE_PLATS: [[f64; 2]; 2] = [[-40., 230.], [92., 205.]];
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("kopenhamn-rutor.json")).expect("kopenhamn-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn ko_skarven_inte_i_mitten() { let mut ok = true; for f in crate::kopenhamn_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn ko_tiderna_gar_framat() {
        for (d, s) in [(Mas, MASEN), (Cykel, CYKELN), (Svan, SVANEN), (Bro, BRON)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
        let t = tider(Bro, &BRON); let b = bron(t.vem); assert!(b.hel < b.res[0] && b.res[1] < t.pop && t.pop + 0.5 + R43 < b.bat[0] && b.bat[0] + 0.6 + R44 < b.ner[0] && b.ner[1] + 0.3 + R45 < b.inn);
    }
}
