//! 133 Vad gör räven? Hela filmen före prenumerera-kortet (../film/satt-ihop.sh). Tiderna räknas ur Malins filer i assets/ljud/roster/vad-gor-raven/.
//! Världen är i riggens px (skala 1), marken på y 0 och y uppåt negativt. Slagen är raderna i RADER (numren som i ../rost.txt, s = svar utan tal).
//! Rendera: bash rendera.sh. Stillbilder ur slagen: bash prov.sh. Tiderna: cargo run --release -- slag
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, CombinedMediaProvider, Duration, EncoderOptions, FFramesContext, Frame, MediaDirectory, MediaProvider, RenderOptions, Svgr, Video, cli, include_media_dir, svgr};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{klistermarke, ljud::{self, Ljud}, ludde, rigg::{Ansikte, Pose, Rigg, StegTal, liv, mix, mix2, mjuk}, v2};
use std::{collections::HashMap, f64::consts::PI, process::ExitCode, sync::LazyLock};

include_media_dir!(pub struct Bilder, "media");
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
const ROST: &str = "assets/ljud/roster/vad-gor-raven";

// ---- raderna och tiderna ----
/// (rad, s före talet, s efter talet). Gisspausen (2,5 s) ligger i "efter" på frågorna
const RADER: &[(&str, f64, f64)] = &[("00", 0.8, 0.), ("01", 2.3, 1.3), ("02", 0.4, 0.7),
    ("03", 1.6, 2.5), ("04", 0.3, 0.9), ("05", 0.3, 0.8), ("06", 0.3, 0.9), ("06s", 3.4, 0.),
    ("07", 1.6, 2.6), ("08", 0.3, 0.9), ("09", 0.4, 0.9), ("10", 0.5, 1.5), ("10s", 3.8, 0.),
    ("11", 1.4, 2.5), ("12", 0.3, 0.9), ("13", 0.3, 0.8), ("14", 0.3, 0.8), ("14s", 1.8, 0.),
    ("15", 2.6, 2.8), ("16", 0.9, 1.0), ("17", 0.3, 0.8), ("18", 0.3, 1.0), ("19", 5.4, 2.4), ("19s", 3.4, 0.),
    ("20", 1.9, 2.6), ("21", 0.3, 0.6), ("22", 0.2, 0.8), ("23", 0.9, 0.9), ("24", 0.4, 0.8), ("25", 0.5, 1.7), ("25s", 2.4, 0.),
    ("26", 1.6, 2.5), ("27", 1.3, 0.8), ("28", 0.3, 0.8), ("29", 1.6, 0.9), ("30", 0.8, 2.6),
    ("31", 1.8, 1.8), ("32", 1.0, 2.5), ("33", 0.3, 0.6), ("34", 0.2, 0.8), ("35", 0.3, 1.0), ("36", 0.3, 0.9), ("37", 1.5, 2.8), ("38", 1.3, 1.6), ("38s", 2.4, 0.),
    ("39", 1.6, 2.5), ("40", 0.3, 0.9), ("41", 0.3, 0.9), ("42", 0.4, 1.4), ("42s", 3.0, 0.),
    ("43", 1.4, 2.5), ("44", 0.3, 0.6), ("45", 0.2, 0.8), ("46", 0.3, 1.0), ("47", 0.3, 0.9), ("48", 0.3, 1.0), ("49", 1.7, 1.8),
    ("50", 3.4, 0.6), ("51", 0.3, 1.2), ("52", 0.3, 1.2), ("53", 0.3, 1.2), ("54", 0.3, 1.2), ("55", 0.3, 1.2), ("56", 0.3, 1.2), ("57", 0.3, 1.2), ("58", 0.3, 1.2), ("59", 0.3, 1.4), ("60", 1.4, 1.6)];
struct Rad { id: &'static str, text: String, t0: f64, tal: f64, slut_tal: f64, slut: f64, fil: Option<String> }
static FILM: LazyLock<Vec<Rad>> = LazyLock::new(|| {
    let rost: HashMap<&str, (&str, &str)> = include_str!("../../rost.txt").lines().filter_map(|l| { let (namn, r) = l.split_once(' ')?; Some((&namn[..2], (namn, r.split_once(']')?.1.trim()))) }).collect();
    let mut t = 0.;
    RADER.iter().map(|&(id, fore, efter)| {
        let (text, fil) = rost.get(id).map(|(n, x)| (x.to_string(), Some(format!("{ROST}/{n}.m4a")).filter(|f| std::path::Path::new(&format!("{ROT}/{f}")).exists()))).unwrap_or_default();
        let d = match &fil { Some(f) => ljud::probe(&format!("{ROT}/{f}")).0, None if text.is_empty() => 0., None => 0.45 + 0.065 * text.chars().count() as f64 };
        let r = Rad { id, text, t0: t, tal: t + fore, slut_tal: t + fore + d, slut: t + fore + d + efter, fil }; t = r.slut; r
    }).collect()
});
fn rad(id: &str) -> &'static Rad { FILM.iter().find(|r| r.id == id).unwrap_or_else(|| panic!("rad {id} saknas")) }
fn vid(t: f64) -> &'static Rad { FILM.iter().rev().find(|r| r.t0 <= t + 1e-9).unwrap_or(&FILM[0]) }
fn langd() -> f64 { FILM.last().unwrap().slut }

// ---- hjälp ----
fn ut(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }
fn lin(x: f64, a: f64, b: f64) -> f64 { ((x - a) / (b - a)).clamp(0., 1.) }
fn stund(x: f64, a: f64, b: f64, d: f64) -> f64 { ut(x, a, a + d) * (1. - ut(x, b - d, b)) }
/// hopp från a till b, h px högt över den högsta änden
fn bage(a: [f64; 2], b: [f64; 2], h: f64, k: f64) -> [f64; 2] { let p = mix2(a, b, k); [p[0], p[1] - 4. * (h + (a[1] - b[1]).abs() * 0.25) * k * (1. - k)] }

// ---- världen ----
const START: f64 = -700.;
const STUBBE: f64 = 1000.;
const STOCK: f64 = 2600.;
/// stockens ovansida, där räven står; och var den kliver upp, går till och sätter sig
const STOCK_Y: f64 = -426.;
const UPPE: [f64; 2] = [2390., 2680.];
const RUMPAN: f64 = 3340.;
/// räven när den kastar, och kullens mitt
const F: f64 = 3950.;
const KULLE: f64 = 6815.;
/// 4150: valven är höga nog för räven utan att den duckar (Sanna 2026-12-27: "make the opening of cave larger"; förut 2949)
const KULLE_B: f64 = 4150.;
/// kottarna på golvet före kastet, och där räven lägger dem när den har fångat dem
const KAST_K: [f64; 3] = [4400., 4560., 4720.];
const FANGAD: [f64; 3] = [3290., 3125., 3455.];
const KOTTE_B: f64 = 212.;
/// kotten mot magen, sedd från fötterna
const MAGE: f64 = -205.;
/// där räven och lammet står efter tunneln
const SLUT: [f64; 2] = [3955., 4790.];
const BADA: [f64; 2] = [4330., 0.68];

#[derive(Clone, Copy, PartialEq)]
enum Djur { Rav, Lamm }
use Djur::*;
impl Djur {
    fn fot(self) -> f64 { if self == Rav { 925. } else { ludde::FOTTER } }
    fn mapp(self) -> &'static str { if self == Rav { "raven-rut" } else { "lammet-ludde" } }
}
#[derive(Clone)]
/// fart: −1 … 1 när figuren springer (håll och styrka), för fartstrecken och dammet
struct Q { f: Ansikte, p: Pose, x: f64, y: f64, fart: f64 }
#[derive(Clone, Copy, PartialEq)]
enum Lager { Framme, Tunneln, BakomStocken }
/// kotten: mitten, vridningen, och om den är bakom kullen
struct Kotte { i: usize, p: [f64; 2], v: f64, bakom: bool }
/// kotten räven tar upp och kastar ritas före räven: hela armen ligger då på kotten. (Förut låg kotten mellan underarmen och tassen, som om armen
/// gick rakt igenom, Sanna 2026-12-30.) Kotten den fångar ritas efter räven: den ligger mot magen, med tassarna på var sin sida
fn i_kastet(i: usize, t: f64) -> bool { t < slapp()[i] + FLYKT }
struct Scen { kam: [f64; 3], rav: Option<Q>, lamm: Option<Q>, lager: Lager, kottar: Vec<Kotte>, svis: f64 }
/// kameran med golvet (y 0) på skärmens y 930
fn hel(cx: f64, z: f64) -> [f64; 3] { [cx, -390. / z, z] }

/// lammets vift: precis två för varje av rävens (1,3 gånger/s), så att den stora och den lilla svansen går i takt
const VIFT: f64 = 17.;
/// lammets svans (svans.py): hela ulltofsen, med fästet inne i kroppen så att den far fram och tillbaka i stället för att vridas runt sin egen
/// mitt som riggens ludde-tail (därför utesluten i bygg-media.py). Ritas före figuren, med figurens lutning och böj (som i ludde.rs)
const TOFS_FASTE: [f64; 2] = [650., 655.];
fn tofsen<'a>(c: C<'_, 'a, '_>, q: &Q, z: f64, t: f64) -> S<'a> {
    let im = c.get_image("lamm-svans.png").expect("lammets svans"); let (p, [fx, fy], fot) = (&q.p, TOFS_FASTE, ludde::FOTTER);
    let (w, h) = (im.metadata.width as f64 / 2., im.metadata.height as f64 / 2.);
    let y = -(q.f.strack + p.strack - 1.) * (fot - 746.) + p.sank;
    let inne = svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({:.3} 512 {fot}) translate(512 {fot}) skewX({:.3}) translate(-512 {}) translate({:.2} {y:.2}) rotate({:.3} {fx} {fy})",
        p.x, p.lyft, q.f.luta + p.luta + 2. * p.rikt.clamp(-1., 1.), -p.boj, -fot, p.bred * 230., 0.8 * p.svans)}><image href={im.href()} x="610" y="610" width={w} height={h} /></g>);
    v2::ram("lammsvans", v2::VB, z, t, inne)
}
fn figur<'a>(c: C<'_, 'a, '_>, d: Djur, q: &Q, z: f64, t: f64) -> S<'a> {
    let inne = v2::rita_med(d.mapp(), c, &q.f, &q.p, z, t, v2::VB, &Default::default()).expect("figuren");
    let sk = (1. + q.p.lyft / 300.).clamp(0.4, 1.);
    svgr!(<g>{if q.y == 0. { svgr!(<ellipse cx={q.x + q.p.x} cy="-2" rx={330. * sk} ry="40" fill="url(#skugga)" opacity={sk} />) } else { Svgr::empty() }}{fartstreck(q)}
        <g transform={format!("translate({:.2} {:.2}) translate({} {})", q.x, q.y, v2::VB.0 - 512., v2::VB.1 - d.fot())}>{if d == Lamm { tofsen(c, q, z, t) } else { Svgr::empty() }}{inne}</g></g>)
}
/// en bild: bildens punkt (px, py) på (x, y), med vit kant
fn sak<'a>(c: C<'_, 'a, '_>, id: &str, fil: &str, [px, py]: [f64; 2], [x, y]: [f64; 2], s: f64, v: f64, z: f64) -> S<'a> {
    let im = c.get_image(fil).unwrap_or_else(|| panic!("bilden saknas: {fil}"));
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({s}) translate({} {})", -160. - px, -160. - py)}>{v2::ram(id, (-160., -160., w + 320., h + 320.), s * z, 0., svgr!(<image href={im.href()} width={w} height={h} />))}</g>)
}
fn skugga<'a>(x: f64, rx: f64) -> S<'a> { svgr!(<ellipse cx={x} cy="-2" rx={rx * 1.2} ry={(rx * 0.13).clamp(16., 42.)} fill="url(#skugga)" opacity="0.9" />) }
/// en liten dammtuss i golvets färg: a 0–1 åldern (växer, lyfter och tonas bort)
fn tuss<'a>(x: f64, y: f64, dir: f64, a: f64, s: f64, op: f64) -> S<'a> {
    if a <= 0. || a >= 1. || op <= 0.01 { return Svgr::empty(); }
    let e = 1. - (1. - a) * (1. - a); let r = s * (20. + 34. * e); let (cx, cy) = (x + dir * s * 150. * e, y - 16. - s * 44. * e);
    svgr!(<g fill="#DDD0BC" opacity={(1. - a * a) * op}><circle cx={cx} cy={cy} r={r} /><circle cx={cx + dir * r * 0.95} cy={cy + r * 0.25} r={r * 0.7} /><circle cx={cx - dir * r * 0.85} cy={cy + r * 0.3} r={r * 0.58} /></g>)
}
/// tre korta kritstreck och små dammtussar bakom den som springer. Tussarna står kvar där foten satte ner (var 300:e px)
fn fartstreck<'a>(q: &Q) -> S<'a> {
    let (k, dir) = (q.fart.abs().min(1.), q.fart.signum()); if k < 0.04 || q.y != 0. { return Svgr::empty(); }
    let streck: Vec<S<'a>> = [(-300., 0.), (-430., 1.9), (-545., 4.1)].iter().map(|(y, fas)| { let w = 0.5 + 0.5 * (q.x / 120. + fas).sin(); let x0 = q.x - dir * (345. + 45. * w);
        svgr!(<line x1={x0} y1={*y} x2={x0 - dir * (80. + 120. * w)} y2={*y} opacity={0.3 + 0.5 * w} />) }).collect();
    let n = (q.x * dir / 300.).floor();
    let damm: Vec<S<'a>> = (0..3).map(|j| { let xk = (n - j as f64) * 300. * dir; tuss(xk - dir * 120., -4., -dir, ((q.x - xk).abs() / 880.).min(1.), 0.62, 0.9 * k) }).collect();
    svgr!(<g>{damm}<g stroke="#fff" stroke-width="11" stroke-linecap="round" opacity={0.62 * k}>{streck}</g></g>)
}
/// poff: två dammtussar åt var sitt håll när någon landar. (raden, s, x, hur långt ut de börjar, storlek)
const POFF: &[(&str, f64, f64, f64, f64)] = &[("10s", 0.85, STUBBE + 686., 150., 0.8), ("15", 0.9, RUMPAN, 270., 1.4), ("16", 0.85, RUMPAN, 270., 1.4), ("19s", 0.95, RUMPAN, 190., 0.95)];
fn poff<'a>(t: f64) -> Vec<S<'a>> {
    POFF.iter().flat_map(|&(id, s0, x, ut0, s)| { let a = (t - rad(id).t0 - s0) / 0.75; [tuss(x - ut0, -6., -1., a, s, 0.95), tuss(x + ut0, -6., 1., a, s, 0.95)] }).collect()
}
/// kotten i tassen följer kroppen när räven tar sats. TASS gäller i viloläget [lutning, böj, sträck]
fn i_tassen(q: &Q, [l0, b0, s0]: [f64; 3]) -> [f64; 2] {
    let rot = |[x, y]: [f64; 2], v: f64| { let (s, c) = v.to_radians().sin_cos(); [x * c - y * s, x * s + y * c] };
    let [x, y] = rot(TASS, -l0); let bx = x - y * (-b0).to_radians().tan();
    let y1 = y - (q.f.strack + q.p.strack - s0) * 350.;
    let p = rot([bx + y1 * (-q.p.boj).to_radians().tan(), y1], q.f.luta + q.p.luta + 2. * q.p.rikt);
    [q.x + q.p.x + p[0], q.y + q.p.lyft + p[1]]
}
fn kullen<'a>(c: C<'_, 'a, '_>, fil: &str) -> S<'a> {
    let im = c.get_image(fil).expect("kullen"); let s = KULLE_B / 2752.;
    svgr!(<image href={im.href()} x={KULLE - KULLE_B / 2.} y={-1250. * s} width={im.metadata.width as f64 * s} height={im.metadata.height as f64 * s} />)
}
/// väggen (vaggen.py) efter sig själv i hela bilden och kritstrecket i nederkanten, som i 118
fn vaggen<'a>(c: C<'_, 'a, '_>, [cx, cy, z]: [f64; 3]) -> S<'a> {
    const W: f64 = 2664.;
    const H: f64 = 1888.;
    let im = c.get_image("vagg-bla.png").expect("väggen");
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    let (i0, i1) = (((cx - 960. / z) / W).floor() as i32, ((cx + 960. / z) / W).floor() as i32);
    let j1 = ((-70. - (cy - 540. / z)) / H).ceil().max(1.) as i32;
    let mut l: Vec<S<'a>> = vec![];
    for i in i0..=i1 { for j in (1..=j1).rev() { l.push(svgr!(<image href={im.href()} x={i as f64 * W} y={-70. - j as f64 * H} width={w} height={h} />)); } }
    let st = c.get_image("streck-bla.png").expect("strecket");
    for i in i0..=i1 { l.push(svgr!(<image href={st.href()} x={i as f64 * W} y="-128" width={st.metadata.width as f64} height={st.metadata.height as f64} />)); }
    svgr!(<g>{l}</g>)
}
fn stra<'a>(p: [f64; 2], v: f64, s: f64, op: f64) -> S<'a> {
    let d = "M0 0 Q18 -28 8 -59";
    svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({v:.1}) scale({s})", p[0], p[1])} opacity={op} fill="none" stroke-linecap="round"><path d={d} stroke="#fff" stroke-width="22" /><path d={d} stroke="#5E9A45" stroke-width="13" /></g>)
}

// ---- kottarnas kast ----
/// (raden, s då kotten släpps): kasten och de tre som kommer tillbaka (raden, s då den fångas)
fn slapp() -> [f64; 3] { [rad("20").t0 + 1.3, rad("23").t0 + 0.55, rad("25").t0 + 0.8] }
fn fangas() -> [f64; 3] { [rad("26").t0 + 0.4, rad("27").t0 + 0.9, rad("29").t0 + 1.6] }
/// när kotten tas upp från golvet, och när den fångade läggs ner
fn tas_upp() -> [f64; 3] { [rad("20").t0 + 0.2, rad("20").slut - 1.3, rad("23").slut - 0.6] }
fn laggs() -> [f64; 3] { [rad("26").slut_tal + 0.1, rad("28").slut - 0.1, rad("31").slut_tal + 0.1] }
const FLYKT: f64 = 1.5;
/// kottens mitt när armen är sträckt framåt: tassen (352, -440) ligger på kottens nedre del
const TASS: [f64; 2] = [382., -492.];
/// där en kotte som kommer tillbaka möter tassen, bredvid kroppen: den far aldrig förbi ansiktet. Sedan tar tassarna in den mot magen
const MOTE: [f64; 2] = [355., -345.];
const IN: f64 = 0.35;
fn kast_punkt(i: usize, k: f64, tillbaka: bool) -> [f64; 2] {
    let (a, b) = if tillbaka { ([KULLE - 655., -450.], [F + MOTE[0], MOTE[1]]) } else { ([F + TASS[0], TASS[1]], [KULLE - 455., -450.]) };
    let h = -2950. - 40. * i as f64; let j = 1. - k;
    [j * j * a[0] + 2. * j * k * (a[0] + b[0]) / 2. + k * k * b[0], j * j * a[1] + 2. * j * k * h + k * k * b[1]]
}
/// alla tre kottarna på tiden t. q: räven, så att kotten i tassen och mot magen följer med
fn kottarna(t: f64) -> Vec<Kotte> {
    (0..3).filter_map(|i| {
        let (u, s, f, n) = (tas_upp()[i], slapp()[i], fangas()[i], laggs()[i]);
        let v0 = [-6., 8., 3.][i];
        if t < u + 0.5 { let k = ut(t, u, u + 0.5); return Some(Kotte { i, p: bage([KAST_K[i], -128.], [F + TASS[0], TASS[1]], 40., k), v: v0 * (1. - k), bakom: false }); }
        if t < s { let k = stund(t, s - 0.4, s + 0.2, 0.3); return Some(Kotte { i, p: [F + TASS[0] - 35. * k, TASS[1] - 40. * k], v: -10. * k, bakom: false }); }
        if t < s + FLYKT { let k = (t - s) / FLYKT; return Some(Kotte { i, p: kast_punkt(i, k, false), v: 300. * k, bakom: k > 0.5 }); }
        if t < f - FLYKT { return None; }
        if t < f { let k = 1. - (f - t) / FLYKT; return Some(Kotte { i, p: kast_punkt(i, k, true), v: 360. * k, bakom: k < 0.45 }); }
        if t < f + IN { let p = mix2([F + MOTE[0], MOTE[1]], [F, MAGE], ut(t, f, f + IN)); return Some(Kotte { i, p, v: 0., bakom: false }); }
        let k = ut(t, n, n + 0.6);
        if t < n + 0.6 { return Some(Kotte { i, p: bage([F, MAGE], [FANGAD[i], -128.], 60., k), v: v0 * k, bakom: false }); }
        Some(Kotte { i, p: [FANGAD[i], -128.], v: v0, bakom: false })
    }).collect()
}

// ---- filmen ----
struct Film { r: Rigg, l: Rigg, ljud: Vec<Ljud> }
impl Film {
    fn rig(&self, d: Djur) -> &Rigg { if d == Rav { &self.r } else { &self.l } }
    fn sta(&self, d: Djur, min: &str, titt: [f64; 2], x: f64, t: f64) -> Q {
        let (r, o) = (self.rig(d), d as usize as f64);
        let mut f = r.uttryck(min); f.titt = titt;
        let (f, p) = r.vila(&f, &r.pose0(), t + 2.3 * o);
        let f = r.blinka(&f, t + 0.7 * o);
        let mut p = liv(&f, &p, t + 1.1 * o); p.svans += 3.5 * (2.6 * t + 1.7 * o).sin();
        Q { f, p, x, y: 0., fart: 0. }
    }
    fn min(&self, d: Djur, q: &mut Q, min: &str, k: f64) { let r = self.rig(d); let titt = q.f.titt; let mut u = r.uttryck(min); u.tungan = [0.; 3]; q.f = Ansikte { titt, ..r.blanda(&q.f, &u, k) }; }   // busig utan tunga (Sanna 2027-01-01: "less with the tounge")
    fn pose(&self, d: Djur, q: &mut Q, p: &Pose, k: f64) { q.p = self.rig(d).blanda_rak(&q.p, p, k); }
    /// går från x0 till x1 mellan s0 och s1. Stegen följer sträckan (steg px per steg), så att fötterna inte glider
    #[allow(clippy::too_many_arguments)]
    fn ga(&self, d: Djur, q: Q, x0: f64, x1: f64, s: f64, s0: f64, s1: f64, steg: f64) -> Q {
        if s <= s0 { return Q { x: x0, ..q }; }
        if s >= s1 { return Q { x: x1, ..q }; }
        let (r, dir, x) = (self.rig(d), (x1 - x0).signum(), mix(x0, x1, mjuk((s - s0) / (s1 - s0))));
        let kant = (s - s0).min(s1 - s);
        let (_, p) = r.steg((x - x0).abs() / steg / 2.4, mjuk(kant / 0.3), dir, 0., &StegTal { luta: 3., boj: false });
        let k = mjuk(kant / 0.35);
        let mut p = r.blanda_rak(&q.p, &p, k); p.svans += 7. * k * (PI * (x - x0).abs() / steg - 0.7).sin();
        Q { f: Ansikte { titt: mix2(q.f.titt, [6. * dir, 0.], k), ..q.f }, p, x, y: 0., fart: 0. }
    }
    /// smyger: låg kropp och höga, långsamma steg. lag 0–1: ännu lägre med öronen bakåt
    /// fi: stegens fas (π per steg). paus −1 … 1: står stilla på tå och lyssnar, bakåt (+) eller ut mot oss (−), med öronen upp
    fn smyg(&self, x: f64, fi: f64, lag: f64, paus: f64, t: f64) -> Q {
        let mut q = self.sta(Rav, "nyfiken", [7., 0.], x, t);
        let (f, pa) = (fi.sin(), paus.abs());
        q.p.rikt = 0.8 - 0.35 * pa; q.p.bada = 1.; q.p.strack = -0.13 - 0.08 * lag + 0.04 * pa; q.p.bred = 0.05 + 0.02 * lag; q.p.luta = 3. + 1.5 * f - 1.5 * pa; q.p.lyft = -5. * f.abs();
        q.p.ben = [14. * f, 14. * f]; q.p.ben_y = [-62. * (-f).max(0.), -62. * f.max(0.)]; let o = 10. + 12. * lag - 15. * pa; q.p.oron = [o, o - 6. * pa * (2. * PI * 1.4 * t).sin()];
        q.p.svans = 6. * (fi - 0.8).sin() + 6. * pa * (2. * PI * 1.5 * t).sin();
        q.f.titt[0] -= if paus > 0. { 15. * paus } else { 7. * pa };
        q
    }
    /// bakom stubben: g −1 … 1 kikar fram åt vänster eller höger, 0 gömd
    fn kika(&self, g: f64, t: f64) -> Q {
        let a = g.abs().min(1.);
        let mut q = self.sta(Rav, "nyfiken", [5. * g.clamp(-1., 1.), 0.], STUBBE + 520. * g, t);
        q.p.strack = mix(-0.35, -0.17, a); q.p.bred = 0.04; q.p.luta = 8. * g.clamp(-1., 1.); q.p.rikt = 0.6 * g.clamp(-1., 1.); q.p.oron = [6. * (1. - a), 6. * (1. - a)];
        q
    }
    /// balanserar på stocken: armarna ut, små steg, kroppen vajar och svansen väger emot. v: hur mycket den vajar
    fn balans(&self, x: f64, v: f64, t: f64) -> Q {
        let mut q = self.sta(Rav, "klurig", [3., 6.], x, t); q.y = STOCK_Y;
        let (w, fi) = ((2. * PI * 0.42 * t).sin(), PI * (x - UPPE[0]) / 62.); let f = fi.sin();
        let w2 = (2. * PI * 0.42 * t - 0.6).sin();
        q.p.armar = [82. + 13. * v.min(1.6) * w, 82. - 13. * v.min(1.6) * w]; q.p.luta = 4.5 * v * w; q.p.boj = -2.6 * v * w2; q.p.svans = -15. * v * w2; q.p.oron = [5. * v * w2, -5. * v * w2];
        q.p.ben_y = [-30. * (-f).max(0.), -30. * f.max(0.)]; q.p.ben = [7. * f, 7. * f];
        q
    }
    fn sitt(&self) -> Pose { let mut p = self.r.pose("sitter"); p.ben = [46., 46.]; p.ben_y = [-36., -36.]; p.ben_s = [0.3, 0.3]; p.armar = [14., 14.]; p }
    /// springer: täta, höga steg och kroppen framåt. dir −1 åt vänster, 1 åt höger, k 0 stannat.
    fn spring(&self, d: Djur, min: &str, x: f64, dir: f64, k: f64, t: f64) -> Q {
        let mut q = self.sta(d, min, [6. * dir * k, 0.], x, t);
        let (_, mut p) = self.rig(d).steg(x.abs() / 190. / 2.4, 1., dir, 0., &StegTal { luta: 3., boj: false });
        let fi = x.abs() / 190. * PI;
        p.luta += 7. * dir; p.lyft *= 1.8; for n in 0..2 { p.ben[n] *= 1.6; p.ben_y[n] *= 1.35; p.oron[n] += 7. + 3. * (2. * fi).sin(); } p.svans = if d == Rav { -8. } else { 0. } + 7. * (2. * fi - 0.9).sin();
        self.pose(d, &mut q, &p, k); q.fart = dir * k;
        q
    }
    /// ett lopp från x0 till x1 mellan s0 och s1, mjukt i starten och slutet
    #[allow(clippy::too_many_arguments)]
    fn lopp(&self, d: Djur, min: &str, x0: f64, x1: f64, s0: f64, s1: f64, s: f64, t: f64) -> Q {
        let (l, a) = (lin(s, s0, s1), 0.12);
        let m = if l < a { l * l / (2. * a) } else if l > 1. - a { 1. - a - (1. - l) * (1. - l) / (2. * a) } else { l - a / 2. } / (1. - a);
        self.spring(d, min, mix(x0, x1, m), (x1 - x0).signum(), ut(s, s0, s0 + 0.2) * (1. - ut(s, s1 - 0.25, s1)), t)
    }
    /// tassarna från sidorna in på magen: armen sveper från där den hänger, som i riggens klappa(). Hela armen (-fram) tills den ligger på magen
    fn in_mot(&self, d: Djur, q: &mut Q, k: f64, mer: f64) {
        let m = self.rig(d).pose("magen"); let f = (k / 0.12).min(1.); q.p.fram = [f, f]; q.p.hand = if k > 0.6 { 1. } else { 0. };
        for n in 0..2 { q.p.armar[n] = mix(q.p.armar[n], m.armar[n] - mer, k); } q.p.klapp = 104. * k + 0.01; q.p.arm_y = mix(q.p.arm_y, 22., k);
    }
    /// räven med kotten mot magen (k 0–1: armarna kommer fram)
    fn famn(&self, q: &mut Q, k: f64) {
        if k <= 0. { return; }
        self.in_mot(Rav, q, k, 6.);
    }
    /// händerna på magen, så att svansen syns
    fn magen(&self, d: Djur, q: &mut Q, k: f64) {
        if k <= 0. { return; }
        self.in_mot(d, q, k, 0.);
    }
    /// skakar hela kroppen: öronen och svansen släpar efter
    fn skaka(&self, d: Djur, q: &mut Q, s: f64, k: f64) {
        if k <= 0. { return; }
        let w = |sl: f64| (2. * PI * 2.7 * s - sl).sin();
        self.min(d, q, "fnissig", k);
        q.p.luta += 5. * k * w(0.); q.p.boj += 4. * k * w(0.4); q.p.bred += 0.025 * k; q.p.strack -= 0.03 * k; q.p.skak = [0.5 * k * w(0.5), 0.5 * k * w(0.8)];
        q.p.oron = [11. * k * w(1.), -11. * k * w(1.)]; q.p.svans += 17. * k * w(1.3); q.p.armar = [q.p.armar[0] + 14. * k * w(0.3), q.p.armar[1] - 14. * k * w(0.3)];
    }

    /// i luften (l 0–1 genom hoppet): öronen och svansen släpar efter, fötterna dras upp lite
    fn luft(&self, q: &mut Q, l: f64) {
        if l <= 0. || l >= 1. { return; }
        let (kant, v) = (mjuk(l / 0.12) * mjuk((1. - l) / 0.12), 1. - 2. * l);
        for n in 0..2 { q.p.oron[n] += 9. * v * kant; q.p.ben_y[n] -= 20. * kant; } q.p.svans += 11. * v * kant;
    }

    fn scen(&self, id: &str, s: f64, t: f64) -> Scen {
        let r = rad(id); let (tal, ts, d) = (r.tal - r.t0, r.slut_tal - r.t0, r.slut - r.t0);
        let nr: i32 = id[..2].parse().unwrap(); let svar = id.ends_with('s');
        let kottar = kottarna(t);
        let mut sc = Scen { kam: hel(0., 0.78), rav: None, lamm: None, lager: Lager::Framme, kottar, svis: 0. };
        // räven väntar till höger om stubben … varje del har en egen väg i x som bara beror på filmens tid
        let smyg_x = || mix(START, 440., lin(t, rad("03").t0, rad("06").slut));
        // smyger på tå: ett steg, stannar och lyssnar, ett steg till. (x, stegens fas, pausen −1 … 1)
        let smyg = || { let (a, dd, n) = smyg_steg(); let u = ((t - a) / dd).clamp(0., n as f64); let (i, fr) = (u.floor(), u.fract());
            let g = (i + ut(fr, 0., 0.62)) / n as f64; (mix(START, 440., g), PI * n as f64 * g, stund(fr, 0.62, 1., 0.14) * if i as i32 % 2 == 0 { 1. } else { -1. }) };
        let bal_x = || mix(UPPE[0], UPPE[1], lin(t, rad("11").t0, rad("14").slut));
        match (nr, svar) {
            (0..=1, _) => {   // introt som i 112: titeln poppar in, räven går in under den, ser upp på den och vinkar. Kameran går mjukt in
                sc.kam = hel(START, mix(0.78, 0.8, ut(t, 0., 4.4)));
                { let mut q = self.ga(Rav, self.sta(Rav, "glad", [0., 0.], START, t), START - 1700., START, t, 0., 3.2, 150.);
                    q.f.titt = mix2(q.f.titt, [2., -10.], stund(t, titel_ut() - 0.1, rad("02").t0 + 0.05, 0.2));
                    if nr == 1 { let tl = s - tal - 0.3; let (f, p) = self.r.vinka(&q.f, &q.p, tl, stund(s, tal + 0.3, d - 0.1, 0.35), 0); q.f = f; q.p = p; }
                    sc.rav = Some(q); }
            }
            (2, _) => { sc.kam = [START + 60., -430., 1.25]; let mut q = self.sta(Rav, "glad", [0., 0.], START, t); self.min(Rav, &mut q, "busig", ut(s, 0.2, 0.6)); q.f.titt = [9. * ut(s, ts, ts + 0.3), 0.]; q.p.rikt = 0.5 * ut(s, ts, ts + 0.4); sc.rav = Some(q); }
            (3..=6, false) => {
                let x = smyg_x(); let (rx, fi, paus) = smyg(); let mut q = self.smyg(rx, fi, if nr == 6 { 1. } else { 0. }, paus, t);
                self.min(Rav, &mut q, "busig", match nr { 3 => 1. - ut(s, 0.3, 0.7), 4 => stund(s, tal, d - 0.3, 0.3), 6 => ut(s, 0.3, 0.6), _ => 0. });
                sc.kam = match nr { 5 => [x + 30., -290., 1.55], 6 => [x + 90., -330., 1.25], _ => hel(x + 260., 0.78) }; sc.rav = Some(q);
            }
            (6, true) => {   // fnissar, och smyger in bakom stubben
                sc.kam = hel(900., 0.78);
                let x = mix(440., STUBBE, ut(s, 0.7, 3.)); let mut q = self.smyg(x, PI * (x - 440.) / 140., 0.6, 0., t); self.min(Rav, &mut q, "fnissig", stund(s, 0., 0.9, 0.2));
                let g = self.kika(0., t); let k = ut(s, 1.9, 3.); q.p = self.r.blanda_rak(&q.p, &g.p, k); sc.rav = Some(q);
            }
            // gömd bakom stubben: bara öronen och svansen syns, och de kan inte vara stilla. Den duckar en gång i pausen
            (7..=9, _) | (10, false) => {
                let fram = if nr == 10 { ut(s, ts + 0.45, d - 0.35) } else { 0. };
                let mut q = self.kika(1.32 * fram, t); let g = 1. - fram;
                let ryck = |a: f64| stund(s, a, a + 0.7, 0.15) * (2. * PI * 3. * (s - a)).sin();
                let o = 13. * g * match nr { 7 => ryck(0.5) + ryck(ts + 1.7), 8 => ryck(0.7), 9 => ryck(0.2) + ryck(1.2), _ => ryck(0.9) };
                q.p.oron[0] += o; q.p.oron[1] -= o; q.p.svans += g * (-6. + 9. * (2. * PI * 0.8 * t).sin());
                q.p.strack += g * 0.05;
                // tittut: ögonen kommer upp över stubben och ser sig om. I gisspausen duckar den sedan helt
                let upp = match nr { 7 => stund(s, ts + 0.4, ts + 1.4, 0.28), 9 => stund(s, 0.25, d - 0.1, 0.4), _ => 0. };
                q.p.strack += KIK * upp; q.p.lyft -= 90. * upp; q.p.oron = [q.p.oron[0] - 6. * upp, q.p.oron[1] - 6. * upp]; q.f.titt = [q.f.titt[0] + 9. * upp * (2. * PI * 0.5 * (s - 0.3)).sin(), -3. * upp];
                if nr == 7 { q.p.strack -= 0.15 * stund(s, ts + 1.35, ts + 2.25, 0.2); }
                if nr == 8 { q.p.svans += 13. * stund(s, tal, d, 0.3) * (2. * PI * 2.2 * t).sin(); }
                self.min(Rav, &mut q, "jatteglad", fram);
                sc.kam = match nr { 7 => hel(STUBBE, 0.78), 8 => hel(STUBBE + 60., 1.0), 9 => [STUBBE + 80., -540., 1.4], _ => hel(STUBBE + 200., 0.82) };
                sc.rav = Some(q);
            }
            (10, true) => {   // ett glatt hopp, till stocken och upp (bakifrån: framför stocken först när fötterna är över den)
                if s < 2.6 { sc.lager = Lager::BakomStocken; }
                sc.kam = hel(2150., 0.66); let x0 = STUBBE + 520. * 1.32;
                let mut q = self.ga(Rav, self.sta(Rav, "jatteglad", [0., 0.], x0, t), x0, 1870., s, 0.9, 1.8, 105.);
                let g = self.kika(1.32, t); let k = 1. - ut(s, 0., 0.3); q.p = self.r.blanda_rak(&q.p, &g.p, k);
                let l = lin(s, 0.3, 0.85); q.p.lyft -= 240. * l * (1. - l); self.luft(&mut q, l); q.p.strack -= 0.05 * stund(s, 0.83, 1.1, 0.1);
                if s > 1.9 { let l = lin(s, 2.2, 2.9); self.luft(&mut q, l); q.p.strack -= 0.07 * stund(s, 1.95, 2.3, 0.15) + 0.06 * stund(s, 2.85, 3.15, 0.12); let p = bage([1870., 0.], [UPPE[0], STOCK_Y], 130., l); q.x = p[0]; q.y = p[1];
                    let b = self.balans(UPPE[0], 0.6, t); let k = ut(s, 2.8, 3.3); q.p = self.r.blanda_rak(&q.p, &b.p, k); self.min(Rav, &mut q, "klurig", k); }
                sc.rav = Some(q);
            }
            (11..=14, false) => { let x = bal_x(); sc.kam = match nr { 13 => [x + 40., STOCK_Y - 110., 1.9], _ => hel(STOCK, 0.67) }; let oj = if nr == 11 { stund(s, ts + 0.8, ts + 2.1, 0.35) } else { 0. }; let mut q = self.balans(x, 1. + 0.8 * oj, t); self.min(Rav, &mut q, "overraskad", 0.85 * oj);
                if nr == 11 { q.f.tungan = [0.42 * stund(s, 0.5, tal + 0.1, 0.2), 0.3, 12.]; }   // filmens enda tunga: en liten spets medan räven koncentrerar sig, före frågan
                if nr == 14 { self.min(Rav, &mut q, "glad", ut(s, 0.2, 0.6)); } sc.rav = Some(q); }
            (14, true) => { sc.kam = [STOCK + 60., -790., 1.05]; let mut q = self.balans(UPPE[1], 1. + 0.7 * ut(s, 0.9, 1.8), t); self.min(Rav, &mut q, "mallig", stund(s, 0., 1.4, 0.3)); self.min(Rav, &mut q, "forvanad", ut(s, 1.3, 1.6)); q.f.titt = [0., 0.]; sc.rav = Some(q); }
            (15..=16, _) => {   // glider ner på rumpan, blir förvånad och skrattar; klättrar upp igen i gisspausen och ramlar en gång till på ordet
                sc.kam = hel(2850., 0.67);
                let ner = |s: f64, s0: f64| { let l = lin(s, s0, s0 + 0.75); let mut q = self.balans(UPPE[1], 1.7, t); let sitt = self.sitt(); let p = bage([UPPE[1], STOCK_Y], [RUMPAN, 0.], 60., l);
                    q.p = self.r.blanda_rak(&q.p, &sitt, ut(l, 0.15, 0.85)); q.p.luta += 7. * (PI * l).sin(); q.p.strack -= 0.06 * stund(s, s0 + 0.7, s0 + 1.1, 0.15); q.x = p[0]; q.y = p[1]; self.min(Rav, &mut q, "forvanad", 1.); q.f.titt = [0., 0.]; q };
                let q = if nr == 15 {
                    if s < ts + 0.7 { let mut q = ner(s, 0.15); self.min(Rav, &mut q, "skrattar", ut(s, 1.7, 2.)); if s > 1.8 { q.p.strack += 0.012 * (2. * PI * 3. * s).sin() * stund(s, 1.8, tal, 0.2); } q }
                    else { let l = lin(s, ts + 1.05, ts + 1.75); let mut q = self.sta(Rav, "glad", [0., 0.], RUMPAN, t); let si = self.sitt(); self.pose(Rav, &mut q, &si, 1. - ut(s, ts + 0.7, ts + 1.05));
                        let p = bage([RUMPAN, 0.], [UPPE[1], STOCK_Y], 130., l); q.x = p[0]; q.y = p[1]; self.luft(&mut q, l); let b = self.balans(UPPE[1], 1.5, t); let k = ut(s, ts + 1.6, ts + 2.); q.p = self.r.blanda_rak(&q.p, &b.p, k); self.min(Rav, &mut q, "klurig", k); q }
                } else { let mut q = ner(s, 0.1); self.min(Rav, &mut q, "skrattar", ut(s, tal + 0.2, tal + 0.5)); q };
                sc.rav = Some(q);
            }
            (17..=18, _) => { sc.kam = if nr == 17 { [RUMPAN, -400., 1.2] } else { hel(3000., 0.72) }; let mut q = self.sta(Rav, "skrattar", [0., 0.], RUMPAN, t); q.p = self.sitt(); if nr == 18 { let k = stund(s, 0.1, d, 0.3); q.p.luta = 5. * k * (2. * PI * 0.9 * s).sin(); q.p.svans = -8. * k * (2. * PI * 0.9 * s - 0.6).sin(); } sc.rav = Some(q); }
            (19, false) => {   // reser sig, går tillbaka bakom stocken, upp och hela vägen
                sc.kam = hel(2620., 0.64);
                let mut q = self.ga(Rav, self.sta(Rav, "glad", [0., 0.], RUMPAN, t), RUMPAN, 1870., s, 0.5, 4., 150.); let si = self.sitt(); self.pose(Rav, &mut q, &si, 1. - ut(s, 0., 0.45));
                if s < 4.75 { sc.lager = Lager::BakomStocken; }
                if s > 4.1 { let l = lin(s, 4.35, 5.05); self.luft(&mut q, l); let p = bage([1870., 0.], [UPPE[0], STOCK_Y], 130., l); q.p.strack -= 0.07 * stund(s, 4.1, 4.45, 0.15); q.x = p[0]; q.y = p[1];
                    if s > 4.95 { let x = mix(UPPE[0], UPPE[1], lin(s, 5.2, d)); let b = self.balans(x, 0.8, t); q.p = self.r.blanda_rak(&q.p, &b.p, ut(s, 4.95, 5.35)); q.x = if s > 5.05 { x } else { q.x }; self.min(Rav, &mut q, "stolt", ut(s, 5., 5.4)); } }
                sc.rav = Some(q);
            }
            (19, true) => {
                sc.kam = hel(mix(3000., 3700., ut(s, 0.6, 3.)), 0.62); let l = lin(s, 0.25, 0.95);
                let mut q = self.ga(Rav, self.sta(Rav, "stolt", [6., 0.], RUMPAN, t), RUMPAN, F, s, 1.5, 3.2, 125.); let b = self.balans(UPPE[1], 0.5, t); q.p = self.r.blanda_rak(&q.p, &b.p, 1. - ut(s, 0.1, 0.7)); q.p.strack -= 0.07 * stund(s, 0.92, 1.25, 0.13);
                if s < 1.3 { let p = bage([UPPE[1], STOCK_Y], [RUMPAN, 0.], 110., l); q.x = p[0]; q.y = p[1]; self.luft(&mut q, l); } sc.rav = Some(q);
            }
            (20..=30, _) => {
                // halvbild när räven tar sats och när den kramar kotten, helbild när kotten flyger (klipp i kastet och efter fångsten)
                let (vid, kast, fanga, nara) = (hel(5010., 0.5), [F + 60., -430., 1.1], [F - 40., -430., 1.05], [F + 170., -430., 1.5]);
                let (sl, fa) = (slapp(), fangas());
                sc.kam = match nr { 20 => if t < sl[0] + 0.12 { hel(F + 330., 0.8) } else { vid }, 21 | 22 => kast, 23 => if t < sl[1] + 0.12 { kast } else { vid }, 24 => nara, 25 if !svar => if t < sl[2] + 0.12 { nara } else { vid },
                    26 => if t < fa[0] - 0.45 || t > fa[1] - FLYKT - 0.15 { vid } else { fanga }, 27 => if t < fa[1] - 0.45 { vid } else { fanga }, 28 => [F, -330., 1.7], 29 => if t < fa[2] - 0.45 { vid } else { fanga }, 30 => fanga, _ => vid };
                let mut q = self.sta(Rav, "glad", [7., -3.], F, t);
                // armen fram när en kotte tas upp. Kastet: tar sats bakåt och ner, och följer med framåt upp på tå
                for i in 0..3 { let (u, sl) = (tas_upp()[i], sl[i]); let k = stund(t, u, sl + 0.85, 0.4);
                    if k > 0. { let mut p = self.r.pose("nar"); p.bada = 0.; p.rikt = 0.6; p.luta = 0.; self.pose(Rav, &mut q, &p, k);
                        let vila = [q.f.luta + q.p.luta + 2. * q.p.rikt, q.p.boj, q.f.strack + q.p.strack];
                        let (w, f) = (ut(t, sl - 0.62, sl - 0.3) * (1. - ut(t, sl - 0.15, sl)), stund(t, sl, sl + 0.8, 0.2));
                        q.p.luta += -9. * w + 6. * f; q.p.boj += -4. * w + 3. * f; q.p.strack += -0.065 * w + 0.035 * f; q.p.bred += 0.03 * w; q.p.lyft -= 16. * f;
                        q.p.oron = [q.p.oron[0] + 8. * w - 6. * f, q.p.oron[1] + 8. * w - 6. * f]; q.p.svans += 12. * w - 9. * f;
                        self.min(Rav, &mut q, "klurig", w); self.min(Rav, &mut q, "jatteglad", ut(t, sl + 0.1, sl + 0.4));
                        if t >= u + 0.5 && t < sl { let p = i_tassen(&q, vila); if let Some(k) = sc.kottar.iter_mut().find(|k| k.i == i) { k.p = p; k.v = q.f.luta + q.p.luta + 2. * q.p.rikt - vila[0]; } } } }
                if nr == 21 { self.min(Rav, &mut q, "skeptisk", ut(s, tal + 0.3, tal + 0.8)); }
                if nr == 22 { self.min(Rav, &mut q, "skeptisk", 1. - ut(s, 0., 0.3)); self.min(Rav, &mut q, "fnissig", ut(s, 0.1, 0.4)); let (f, p) = self.r.skaka_huvud(&q.f, &q.p, s - 0.1, 1.2, 2.); q.f = f; q.p = p; }
                if nr == 24 { let (f, p) = self.r.nicka(&q.f, &q.p, s - tal - 0.5, 1.3, 2.); q.f = f; q.p = p; }
                // kotten som flyger: blicken följer den
                if nr >= 25 && t > sl[2] + FLYKT { self.min(Rav, &mut q, if svar { "stolt" } else { "nyfiken" }, 1.); for f in fa { let k = stund(t, f - FLYKT + 0.3, f + 0.1, 0.25); if k > 0. { self.min(Rav, &mut q, "forvanad", k); q.f.titt = [8. * k, -9. * k]; } } }
                // fångar: kotten trycker räven lite bakåt, öronen och svansen far efter, och sedan vaggar den kotten
                for i in 0..3 { let (f, n) = (fa[i], laggs()[i]); let k = stund(t, f, n + 0.35, IN); self.famn(&mut q, k); q.p.strack -= 0.05 * stund(t, f - 0.02, f + 0.4, 0.12);
                    let (st, va) = (stund(t, f, f + 0.6, 0.14), stund(t, f + 0.7, n.min(rad("30").slut), 0.3)); let lu = -4.5 * st + 2.4 * va * (2. * PI * 0.8 * (t - f)).sin();
                    q.p.luta += lu; q.p.oron = [q.p.oron[0] + 9. * st, q.p.oron[1] + 9. * st]; q.p.svans += 10. * st + 6. * va * (2. * PI * 0.8 * (t - f) - 0.7).sin();
                    if t > f && t < n { self.min(Rav, &mut q, "jatteglad", ut(t, f, f + 0.2)); q.f.titt = [0., 6.];
                        let v = (q.f.luta + q.p.luta).to_radians() * ut(t, f, f + IN); if let Some(k) = sc.kottar.iter_mut().find(|k| k.i == i) { k.p = [k.p[0] - MAGE * v.sin(), k.p[1] + MAGE * (v.cos() - 1.)]; k.v += v.to_degrees(); } } }
                if nr == 28 { self.min(Rav, &mut q, "kawaii", 1.); q.f.titt = [0., 0.]; }
                if nr == 30 { self.min(Rav, &mut q, "tanker", ut(s, 0.2, 0.6)); q.f.titt = mix2(mix2([0., 10.], [10., 0.], ut(s, 1., 1.4)), [0., 0.], ut(s, ts + 0.3, ts + 0.7)); }
                sc.rav = Some(q);
            }
            (31..=36, _) => {
                sc.lager = Lager::Tunneln;
                let mut q = self.sta(Rav, "glad", [9., 5.], F, t); let n = laggs()[2]; self.famn(&mut q, 1. - ut(t, n, n + 0.35)); if nr == 31 { self.min(Rav, &mut q, "jatteglad", ut(s, 0.8, 1.1)); } if nr == 34 { self.min(Rav, &mut q, "fnissig", 1.); }
                sc.rav = Some(q);
                // lammet springer ut ur tunneln, in igen, ut på andra sidan och bort längs väggen, stannar på "Nej!" och springer tillbaka
                let (a, b, c, e) = (rad("32").t0 + 0.1, rad("34").t0 + 0.1, rad("35").t0, rad("36").slut);
                let mut l = match nr {
                    31 if s < ts + 0.6 => { let mut l = self.lopp(Lamm, "jatteglad", 6050., SLUT[1], 0.1, 1.6, s, t); if s > 1.6 { let (f, p) = self.l.vinka(&l.f, &l.p, s - 1.6, stund(s, 1.6, ts + 0.5, 0.3), 1); l.f = f; l.p = p; } l }
                    31 => self.lopp(Lamm, "jatteglad", SLUT[1], 6100., ts + 0.6, d + 0.05, s, t),
                    32 | 33 => self.lopp(Lamm, "jatteglad", 8000., 11600., a, b, t, t),
                    34 => self.lopp(Lamm, "jatteglad", 8000., 11600., a, b, t, t),
                    _ => self.lopp(Lamm, "jatteglad", 11600., 9970., c, e, t, t),
                };
                if nr == 34 { let k = ut(s, 0.1, 0.4); l.f.titt = [0., 0.]; self.min(Lamm, &mut l, "fnissig", k); let (f, p) = self.l.skaka_huvud(&l.f, &l.p, s - 0.1, 1.2, 2.); l.f = f; l.p = p; }
                sc.kam = match nr { 31 => hel(4720., 0.62), 32 => hel((l.x + 180.).max(8620.), 0.72), 33 | 34 => hel(l.x + 60., 1.0), 35 => hel(l.x - 180., 0.72), _ => [l.x - 40., -170., 1.7] };
                sc.lamm = Some(l);
            }
            (37, _) => {   // räven kommer också springande ur kullen. De skrattar, och springer in tillsammans
                sc.kam = hel(9010., 0.62); sc.lager = Lager::Tunneln; let v = d - 2.0;
                sc.rav = Some(if s < v { self.lopp(Rav, "jatteglad", 7750., 9130., 0.1, 1.7, s, t) } else { self.lopp(Rav, "jatteglad", 9130., 7500., v, d - 0.1, s, t) });
                let mut l = if s < v { self.sta(Lamm, "glad", [-9., 3.], 9970., t) } else { self.lopp(Lamm, "jatteglad", 9970., 8050., v + 0.1, d + 0.3, s, t) };
                if s < v { l.p.rikt = -0.4 * (1. - ut(s, v - 0.3, v)); self.min(Lamm, &mut l, "jatteglad", ut(s, 0.8, 1.1)); }
                sc.lamm = Some(l);
            }
            (38, false) => {   // ut ur det vänstra valvet, räven först
                sc.kam = hel(4650., 0.62); sc.lager = Lager::Tunneln;
                sc.rav = Some(self.lopp(Rav, "jatteglad", 6050., SLUT[0], 0.1, 2.5, s, t));
                sc.lamm = Some(self.lopp(Lamm, "jatteglad", 6100., SLUT[1], 1.4, 3.2, s, t));
            }
            (38, true) => {   // de stannar och ser gräset
                sc.kam = hel(BADA[0], BADA[1]); sc.lager = Lager::Tunneln;
                for (d, x) in [(Rav, SLUT[0]), (Lamm, SLUT[1])] { let dir = if d == Rav { 1. } else { -1. }; let mut q = self.sta(d, "glad", [9. * dir * ut(s, 0.4, 0.7), 0.], x, t); self.min(d, &mut q, "forvanad", stund(s, 0.5, 1.7, 0.2)); q.p.rikt = 0.4 * dir * ut(s, 0.4, 0.8); if d == Rav { sc.rav = Some(q) } else { sc.lamm = Some(q) } }
            }
            (39..=49, _) => {
                let mut q = self.sta(Rav, "glad", [0., 0.], SLUT[0], t); let mut l = self.sta(Lamm, "glad", [-8., 0.], SLUT[1], t);
                sc.kam = match (nr, svar) { (39, _) => hel(SLUT[0] + 130., 0.95), (41, _) => [SLUT[0] + 60., -330., 1.5], (42, true) => [SLUT[0] + 330., -430., 0.9], (43, _) => { let (a, b, k) = ([SLUT[0] + 330., -430., 0.9], hel(SLUT[0] + 260., 0.9), ut(s, 0., 0.6)); [mix(a[0], b[0], k), mix(a[1], b[1], k), 0.9] }, (44..=46, _) => hel(SLUT[0] + 260., 0.9), (47, _) => [SLUT[0] + 255., -235., 2.3], (48, _) => hel(SLUT[0] + 150., 1.05), (49, _) if s < tal + 0.1 => [SLUT[1] + 150., -300., 1.7], _ => hel(BADA[0], BADA[1]) };
                match (nr, svar) {
                    (39, _) => { let k = stund(s, 0.1, 1.5, 0.25) + stund(s, ts + 0.3, d + 1., 0.25); self.skaka(Rav, &mut q, s, k); }
                    (40..=41, _) => self.skaka(Rav, &mut q, s, if nr == 41 { stund(s, 0., d - 0.2, 0.2) } else { 1. - ut(s, d - 0.3, d) }),
                    (42, false) => { let k = stund(s, 0.1, d - 0.6, 0.3); self.skaka(Rav, &mut q, s, k); self.skaka(Lamm, &mut l, s + 0.15, k); }
                    (42, true) => {   // räven blåser bort strået på lammets huvud
                        q.f.titt = [10., -8.]; q.p.rikt = 0.8 * ut(s, 0.3, 0.7); let b = stund(s, 1.2, 1.9, 0.15); q.f.streck = mix(q.f.streck, 0., b); q.f.mun = [mix(q.f.mun[0], 8., b), mix(q.f.mun[1], 8., b), q.f.mun[2], q.f.mun[3]]; q.p.strack += 0.03 * stund(s, 0.8, 1.3, 0.2); q.p.luta += 3. * b;
                        l.f.titt = [-3., -10.]; self.min(Lamm, &mut l, "fnissig", ut(s, 1.8, 2.1)); self.min(Rav, &mut q, "glad", ut(s, 2.2, 2.5)); }
                    _ => {   let fm = if nr == 43 { ut(s, 0.05, 0.5) } else { 1. }; if nr == 43 { q.p.rikt = 0.8 * (1. - ut(s, 0., 0.4)); q.f.titt = mix2([10., -8.], [0., 0.], ut(s, 0., 0.4)); self.min(Lamm, &mut l, "fnissig", 1. - ut(s, 0., 0.4)); }
                        self.magen(Lamm, &mut l, fm);   // viftar: stora mjuka vift med svansen, som stannar i 44 och 45
                        let k = match nr { 43 => ut(s, 0.3, 0.9), 44 => 1. - ut(s, 0., 0.35), 45 => 0., 46 => ut(s, 0., 0.3), _ => 1. };
                        let w = (2. * PI * 1.3 * t).sin(); q.p.svans = k * (-14. + 24. * w); sc.svis = k * (2. * PI * 1.3 * t).cos(); self.magen(Rav, &mut q, fm); q.p.luta += 1.6 * k * w; q.p.x += 7. * k * w;   // händerna på magen: en lyft arm skymmer svansen och ser ut som en vinkning
                        if nr == 44 { self.min(Rav, &mut q, "skeptisk", ut(s, tal + 0.3, tal + 0.8)); }
                        if nr == 45 { self.min(Rav, &mut q, "skeptisk", 1. - ut(s, 0., 0.3)); self.min(Rav, &mut q, "fnissig", ut(s, 0.1, 0.4)); let (f, p) = self.r.skaka_huvud(&q.f, &q.p, s - 0.1, 1.2, 2.); q.f = f; q.p = p; self.min(Lamm, &mut l, "fnissig", ut(s, 0.3, 0.6)); }
                        if nr >= 46 { self.min(Rav, &mut q, "jatteglad", 1.); }
                        if nr == 49 { l.f.titt = [0., 0.]; self.min(Lamm, &mut l, "jatteglad", 1.); l.p.svans = VIFT * (2. * PI * 2.6 * t).sin(); l.p.luta += 1.4 * w; }
                    }
                }
                sc.rav = Some(q); sc.lamm = Some(l);
            }
            _ => {   // arket och hej då: kameran glider upp till den tomma väggen och ner igen
                let k = if nr == 50 { ut(s, 0., 1.3) } else if nr == 60 { 1. - ut(s, 0., 1.2) } else { 1. };
                sc.kam = hel(BADA[0], BADA[1]); sc.kam[1] -= 1650. * k;
                if k < 1. { for (d, x, a) in [(Rav, SLUT[0], 0.), (Lamm, SLUT[1], 1.2)] { let mut q = self.sta(d, "glad", [0., 0.], x, t); if nr == 50 { let v = 1. - ut(s, 0., 0.5); let w = (2. * PI * 1.3 * t).sin(); self.min(d, &mut q, "jatteglad", v);   // vinkas av: svansarna stannar mjukt, händerna släpper magen
                        if d == Rav { q.p.svans = v * (-14. + 24. * w); q.p.luta += 1.6 * v * w; q.p.x += 7. * v * w; } else { q.p.svans = v * VIFT * (2. * PI * 2.6 * t).sin(); q.p.luta += 1.4 * v * w; }
                        self.magen(d, &mut q, 1. - ut(s, 0.1, 0.5)); }
                    if nr == 60 { let s0 = tal + a; let (f, p) = self.rig(d).vinka(&q.f, &q.p, s - s0, stund(s, s0, d_slut(), 0.35), if d == Rav { 0 } else { 1 }); q.f = f; q.p = p; }
                    if d == Rav { sc.rav = Some(q) } else { sc.lamm = Some(q) } } }
            }
        }
        // räven ser upp på märket när det poppar in, med öronen upp och en liten sträckning
        if let (Some(m), Some(q)) = (MARKE.iter().find(|m| m.0 == id && ["04", "12", "23", "27", "46"].contains(&id)), sc.rav.as_mut()) {
            let a = tal + ordet(id); let (k, sida) = (stund(s, a + 0.08, a + 1.15, 0.2), if m.1 > 960. { 1. } else { -1. });
            q.f.titt = mix2(q.f.titt, [8. * sida, -9.], k); q.p.strack += 0.022 * stund(s, a + 0.1, a + 0.55, 0.16); q.p.oron = [q.p.oron[0] - 6. * k, q.p.oron[1] - 6. * k]; }
        // öronen fälls mjukt utåt och aldrig längre än 20° (förut 38° när räven smög: som lösa blad). Räknat som rut.rs: uttrycket, posen och riktningen
        if let Some(q) = sc.rav.as_mut() { let r = q.p.rikt.clamp(-1., 1.); for i in 0..2 { let sg = if i == 1 { r } else { -r }; let u = q.f.oron[i] + q.p.oron[i] + sg * if sg > 0. { 10. } else { 6. };
            if u > 8. { q.p.oron[i] += 8. + 12. * ((u - 8.) / 12.).tanh() - u; } } }
        // lammets vänstra arm hänger, så att klöven inte når in i rävens svans när de står bredvid varandra
        if let Some(l) = sc.lamm.as_mut() { l.p.armar[0] -= (48. + match (nr, svar) { (31, _) => 34. * stund(s, 1.3, ts + 0.8, 0.3), (37, _) => 34. * stund(s, 1.0, d - 1.7, 0.3), (38, false) => 34. * ut(s, 2.7, 3.1), _ => 0. }) * (1. - l.p.klapp / 104.); }
        sc
    }
}
/// svansens fäste från fötterna, riktningen i vila (grader, medurs från höger) och spetsens avstånd: för svisstrecken
const SVANS: [f64; 2] = [178., -145.];
const SVANS_V: f64 = -36.;
const SVANS_R: f64 = 348.;
/// hur högt räven sträcker sig när den kikar över stubben
const KIK: f64 = 0.3;
/// smygstegen: (start, s per steg, antal) från rad 03 till rad 06, ett steg och en liten paus
fn smyg_steg() -> (f64, f64, usize) { let (a, b) = (rad("03").t0 + 0.3, rad("06").slut); let n = ((b - a) / 1.45).round() as usize; (a, (b - a) / n as f64, n) }
/// titelns ord poppar in från 0,12 s med 0,2 s emellan, och flyger upp ur bild före närbilden (rad 02)
fn titel_ut() -> f64 { rad("02").t0 - 0.95 }
/// titeln på väggen ovanför räven (världens px), samma som i 112
fn titeln<'a>(t: f64) -> S<'a> {
    let u0 = titel_ut(); if t > u0 + 0.8 { return Svgr::empty(); }
    let sv = |f: f64, x: f64| (2. * PI * f * x).sin();
    let lyft = |i: usize| { let k = ut(t, u0 + 0.07 * i as f64, u0 + 0.07 * i as f64 + 0.5); 560. * k * k };
    let ord: Vec<S<'a>> = [("Vad", -435., "#FAF8F2", -2.), ("gör", -108., "#FAF8F2", 1.5), ("räven?", 325., "#FAF8F2", -1.)].into_iter().enumerate().map(|(i, (o, x, farg, v))| {
        let a = 0.12 + 0.2 * i as f64; let k = ut(t, a, a + 0.16); if k <= 0. { return Svgr::empty(); }
        let s = k * (1. + 0.07 * stund(t, a + 0.06, a + 0.44, 0.15));
        svgr!(<g transform={format!("translate({x} {:.1}) rotate({:.1}) scale({s:.3})", 3. * sv(0.3, t + 0.9 * i as f64) - lyft(i), v - 7. * (1. - k))} font-family="Fredoka" font-weight="600" font-size="165" text-anchor="middle">
            <text x="0" y="9" fill="#24526F" opacity="0.55">{o}</text><text x="0" y="0" fill={farg}>{o}</text></g>) }).collect();
    let glimtar: Vec<S<'a>> = [(-655., -88., 30., 0.), (655., -112., 34., 0.12), (600., 50., 18., 0.24), (-570., 48., 16., 0.3)].into_iter().enumerate().map(|(i, (x, y, r, d))| {
        let (q, a) = (i as f64, 0.62 + d); let r = r * ut(t, a, a + 0.18) * (0.78 + 0.22 * sv(0.55, t + 0.4 * q)) * (1. - ut(t, u0, u0 + 0.3)); if r < 0.5 { return Svgr::empty(); }
        svgr!(<path transform={format!("translate({x} {:.1}) rotate({:.1}) scale({r:.1})", y - lyft(i % 3), 10. * sv(0.35, t + q))} d="M0 -1 L0.2 -0.2 L1 0 L0.2 0.2 L0 1 L-0.2 0.2 L-1 0 L-0.2 -0.2Z" fill="#fff0a8" stroke="#e6b422" stroke-width="0.09" stroke-linejoin="round" />) }).collect();
    svgr!(<g transform={format!("translate({START} -950) scale(1.28)")}>{ord}{glimtar}</g>)
}
fn d_slut() -> f64 { let r = rad("60"); r.slut - r.t0 - 0.2 }

/// gräset: (djuret, plats från fötterna, vinkel, när det lossnar: raden och s). Det sista sitter på lammets huvud tills räven blåser
const GRAS: &[(Djur, [f64; 2], f64, &str, f64)] = &[(Rav, [-170., -560.], -30., "39", 0.5), (Rav, [150., -620.], 40., "39", 0.9), (Rav, [215., -420.], 70., "39", 3.4), (Rav, [-60., -745.], -10., "40", 0.5), (Rav, [-225., -330.], -60., "41", 0.4), (Rav, [90., -720.], 25., "41", 0.8), (Rav, [185., -240.], 80., "41", 1.3),
    (Rav, [-120., -190.], 100., "42", 0.4), (Lamm, [-180., -560.], -35., "42", 0.5), (Lamm, [190., -520.], 50., "42", 0.7), (Lamm, [-230., -380.], -70., "42", 0.9), (Lamm, [130., -250.], 95., "42", 1.2), (Lamm, [215., -350.], 60., "42", 1.5), (Lamm, [20., -705.], 10., "42s", 1.45)];
fn graset<'a>(sc: &Scen, id: &str, t: f64) -> Vec<S<'a>> {
    if t < rad("38").t0 || t > rad("43").slut || id == "37" { return vec![]; }
    GRAS.iter().filter_map(|(d, o, v, r, s)| {
        let q = if *d == Rav { sc.rav.as_ref()? } else { sc.lamm.as_ref()? }; let t0 = rad(r).t0 + s;
        // sitter på kroppen: följer lutningen och höjden
        let (hk, lu) = (q.f.strack + q.p.strack, (q.f.luta + q.p.luta).to_radians());
        let (a, b) = (0.88 * o[0] * (1. + q.p.bred), 0.94 * o[1] * hk + q.p.sank); let fast = [q.x + a * lu.cos() - b * lu.sin(), q.y + a * lu.sin() + b * lu.cos()];
        let l = t - t0; if l < 0. { return Some(stra(fast, v + q.p.luta, 1., 1.)); }
        let sida = if *r == "42s" { 1.6 } else { o[0].signum() }; let fall = 1.7; let k = (l / fall).min(1.);
        let x = q.x + o[0] + sida * 260. * (1. - (1. - k).powi(2)) + 26. * (5. * l).sin() * (1. - k); let y = mix(o[1], -6., k * k) - 170. * (PI * k).sin() * (1. - k);
        Some(stra([x, y], v + sida * 200. * k, 1., 1. - ut(l, fall + 0.8, fall + 1.4)))
    }).collect()
}

// ---- klistermärkena ----
const FARG: [&str; 9] = ["#BFE0D2", "#F7D98B", "#F6C6B6", "#D9CBEA", "#BFD9F2", "#F9DFA6", "#CFE3B4", "#F3C9D6", "#FBE3C0"];
const TILT: [f64; 9] = [-4., 3., -2., 4., -3., 2., -4., 3., -2.];
/// ordets rad, märkets mitt, och raden där märket försvinner
const MARKE: [(&str, f64, f64); 9] = [("04", 1640., 260.), ("08", 300., 215.), ("12", 1620., 270.), ("16", 420., 260.), ("23", 300., 250.), ("27", 300., 250.), ("35", 300., 250.), ("40", 300., 250.), ("46", 300., 250.)];
/// när själva ordet börjar i repliken ("Jag vet! Smyger!"), mätt i filerna: märket landar på ordet
fn ordet(id: &str) -> f64 { match id { "04" | "12" => 0.8, "08" | "40" => 0.78, "27" => 0.87, _ => 0.05 } }
fn marken<'a>(c: C<'_, 'a, '_>, r: &Rad, t: f64) -> Vec<S<'a>> {
    let ett = |i: usize, x: f64, y: f64, d: f64, t0: f64, t1: f64| { let im = c.get_image(&format!("marke-{}.png", i + 1)).expect("märket"); klistermarke::skiva_bild(t, x, y, d, t0, t1, FARG[i], TILT[i], true, Some((&im, 1.))) };
    let nr: usize = r.id[..2].parse().unwrap();
    if nr < 50 { return MARKE.iter().enumerate().filter(|(_, m)| m.0 == r.id).map(|(i, m)| ett(i, m.1, m.2, 360., r.tal + ordet(r.id), 1e9)).collect(); }
    let a = rad("50"); let dy = if nr == 60 { 1080. * ut(t, r.t0, r.t0 + 1.2) * 1.15 } else { 0. };
    let mut l: Vec<(bool, S<'a>)> = (0..9).map(|i| { let k = i as f64; let o = rad(["51", "52", "53", "54", "55", "56", "57", "58", "59"][i]); let stor = stund(t, o.tal - 0.1, o.slut_tal + 0.5, 0.25);
        let (x, y) = (if i < 5 { 960. + (k - 2.) * 350. } else { 960. + (k - 6.5) * 350. }, if i < 5 { 300. } else { 700. } + dy);
        // märket gör sitt ord: (dx, dy, vridning, höjd)
        let (u, w) = (t - o.tal, |f: f64| (2. * PI * f * (t - o.tal)).sin());
        let [mx, my, mv, ms] = match i {
            0 => [34. * w(0.75), -12. * w(1.5).abs(), 3. * w(0.75), 0.],                                             // smyger: på tå åt sidan
            1 => { let g = stund(u, 0.15, 1.15, 0.22); [0., 46. * g, 0., -0.34 * g] }                             // gömmer sig: duckar och kommer upp
            2 => [0., 0., 9. * w(0.6), 0.],                                                                          // balanserar: vajar
            3 => { let g = stund(u, 0.1, 1.2, 0.2); [16. * g, 30. * stund(u, 0.45, 1.2, 0.14), 20. * g, -0.08 * stund(u, 0.5, 0.9, 0.1)] }   // ramlar: tippar och dunsar
            4 => { let l = lin(u, 0.1, 0.85); [0., -62. * (PI * l).sin(), -8. * (2. * PI * l).sin(), 0.] }           // kastar: en båge upp
            5 => { let g = stund(u, 0.1, 0.75, 0.14); [0., 34. * g, 0., -0.12 * g] }                              // fångar: tar emot
            6 => [58. * w(1.1), -8. * w(2.2).abs(), 5. * (2. * PI * 1.1 * u).cos(), 0.],                              // springer: fram och tillbaka
            7 => [5. * w(3.2), 0., 7. * w(3.2), 0.],                                                                  // skakar på sig
            _ => [0., 0., 12. * w(1.6), 0.] }.map(|v| v * stor.min(1.));
        let m = ett(i, x, y, 310. + 70. * stor, a.t0 + 1.3 + 0.2 * k, 1e9);
        (stor > 0., svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({mv:.2}) scale({:.3}) translate({} {})", x + mx, y + 150. + my, 1. + ms, -x, -y - 150.)}>{m}</g>)) }).collect();
    l.sort_by_key(|m| m.0); l.into_iter().map(|m| m.1).collect()
}

// ---- ljuden ----
/// (rad, från: b radens början, t talets början, e talets slut, s, fil, volym)
const LJUDEN: &[(&str, char, f64, &str, f32)] = &[("00", 'b', 0.12, "pop/pop-1", 0.2), ("00", 'b', 0.32, "pop/pop-2", 0.2), ("00", 'b', 0.52, "pop/pop-3", 0.22), ("00", 'b', 0.62, "glimt/glimt-2", 0.35), ("01", 'e', 0.15, "rav-gullig/rav-gullig-2", 0.4), ("06s", 'b', 0.1, "rav-gullig/rav-gullig-3", 0.4), ("07", 'b', 0.5, "rav-fniss/rav-fniss-4", 0.2), ("10", 'e', 0.1, "rav-gullig/rav-gullig-2b", 0.35),
    ("10s", 'b', 0.3, "hopp-mjuk/hopp-mjuk-2", 0.35), ("10s", 'b', 0.82, "landa-mjuk/landa-mjuk-4", 0.35), ("10s", 'b', 2.2, "hopp-mjuk/hopp-mjuk-3", 0.35), ("10s", 'b', 2.88, "tra-knarr/tra-knarr-1", 0.4),
    ("11", 'b', 0.6, "tra-knarr/tra-knarr-2", 0.3), ("11", 'e', 1.2, "tra-knarr/tra-knarr-1", 0.3), ("13", 'b', 0.1, "tra-knarr/tra-knarr-2", 0.3), ("14", 'e', 0.1, "rav-gullig/rav-gullig-2c", 0.35), ("14s", 'b', 0.9, "tra-knarr/tra-knarr-1", 0.4),
    ("15", 'b', 0.85, "landa-mjuk/landa-mjuk-5", 0.45), ("15", 'b', 1.7, "rav-gullig/rav-gullig-3b", 0.4), ("15", 'e', 1.05, "hopp-mjuk/hopp-mjuk-2", 0.35), ("15", 'e', 1.75, "tra-knarr/tra-knarr-2", 0.4), ("16", 'b', 0.8, "landa-mjuk/landa-mjuk-5", 0.45), ("18", 'e', 0., "rav-fniss/rav-fniss-4", 0.35),
    ("19", 'b', 4.35, "hopp-mjuk/hopp-mjuk-3", 0.35), ("19", 'b', 5.0, "tra-knarr/tra-knarr-1", 0.4), ("19s", 'b', 0.25, "hopp-mjuk/hopp-mjuk-2", 0.35), ("19s", 'b', 0.93, "landa-mjuk/landa-mjuk-4", 0.4),
    ("20", 'b', 1.3, "frukt-kast/frukt-kast-1", 0.4), ("22", 'e', 0., "rav-gullig/rav-gullig-3", 0.35), ("23", 'b', 0.55, "../../../avsnitt/133-vad-gor-raven/fframes/ljud/frukt-kast-1b", 0.4), ("25", 'b', 0.8, "../../../avsnitt/133-vad-gor-raven/fframes/ljud/frukt-kast-1a", 0.45), ("25s", 'b', 0.4, "rav-gullig/rav-gullig-2", 0.35), ("26", 'b', 0.4, "landa-mjuk/landa-mjuk-4", 0.4), ("26", 'b', -1.1, "../../../avsnitt/133-vad-gor-raven/fframes/ljud/frukt-kast-1b", 0.35), ("27", 'b', -0.6, "frukt-kast/frukt-kast-1", 0.35), ("29", 'b', 0.1, "../../../avsnitt/133-vad-gor-raven/fframes/ljud/frukt-kast-1a", 0.38), ("27", 'b', 0.9, "landa-mjuk/landa-mjuk-5", 0.4), ("29", 'b', 1.6, "landa-mjuk/landa-mjuk-4", 0.4),
    ("30", 'b', 0.2, "rav-gullig/rav-gullig-5b", 0.35), ("30", 'e', 1.6, "prassel-gras/prassel-gras-1", 0.4), ("31", 'b', 0.9, "ba-gullig/ba-gullig-2", 0.4), ("31", 'e', 0.9, "prassel-gras/prassel-gras-2", 0.35), ("34", 'e', 0., "ba-gullig/ba-gullig-3", 0.4), 
    ("37", 'b', 0.4, "prassel-gras/prassel-gras-2", 0.4), ("37", 'e', 0.1, "ba-gullig/ba-gullig-3b", 0.4), ("38", 'b', 0.2, "prassel-gras/prassel-gras-1", 0.4), ("38s", 'b', 1.1, "rav-gullig/rav-gullig-5c", 0.35),
    ("39", 'b', 0.2, "prassel-gras/prassel-gras-1", 0.4), ("39", 'e', 0.4, "prassel-gras/prassel-gras-2", 0.4), ("41", 'b', 0.1, "prassel-gras/prassel-gras-2", 0.35), ("42", 'b', 0.2, "prassel-gras/prassel-gras-1", 0.4), ("42", 'e', 0.2, "ba-gullig/ba-gullig-2b", 0.35), ("42s", 'b', 2.1, "rav-gullig/rav-gullig-3c", 0.35),
    ("43", 'b', 0.3, "svansvift/svansvift-1", 0.35), ("45", 'e', 0., "rav-gullig/rav-gullig-3d", 0.35), ("46", 'e', 0.2, "svansvift/svansvift-2", 0.35), ("47", 'e', 0., "svansvift/svansvift-3", 0.35), ("48", 'e', 0., "svansvift/svansvift-1", 0.35), ("49", 'b', 0.2, "svansvift/svansvift-4", 0.35), ("49", 'e', 0.2, "ba-gullig/ba-gullig-2", 0.35),
    ("50", 'b', 0.2, "glimt/glimt-2", 0.35), // arket: handlingens ljud, lågt
    ("51", 'e', 0.05, "smyg/smyg-2", 0.3), ("52", 'e', 0.05, "rav-fniss/rav-fniss-4", 0.18), ("53", 'e', 0.05, "tra-knarr/tra-knarr-1", 0.22), ("54", 'e', 0.05, "landa-mjuk/landa-mjuk-5", 0.25), ("55", 'e', 0.05, "frukt-kast/frukt-kast-1", 0.22), ("56", 'e', 0.05, "landa-mjuk/landa-mjuk-4", 0.25), ("57", 'e', 0., "smasteg/smasteg-1", 0.22), ("58", 'e', 0., "prassel-gras/prassel-gras-1", 0.22), ("59", 'e', 0., "svansvift/svansvift-1", 0.2),
    ("60", 't', 0.9, "rav-gullig/rav-gullig-8", 0.35), ("60", 't', 2.2, "ba-gullig/ba-gullig-8", 0.35)];
/// steg: (rad, s från, s till, s mellan stegen, mapp, antal filer, volym)
const STEG: &[(&str, f64, f64, f64, &str, usize, f32)] = &[("01", 0.1, 2.2, 0.3, "steg", 4, 0.25), ("06s", 1., 3., 0.6, "smyg", 5, 0.3), ("10s", 1., 1.7, 0.35, "steg", 4, 0.25), ("19", 0.7, 3.9, 0.35, "steg", 4, 0.25), ("19s", 1.6, 3.1, 0.35, "steg", 4, 0.25), ("31", 0.2, 1.6, 0.2, "smasteg", 2, 0.3), ("32", 0.2, 99., 0.2, "smasteg", 2, 0.3), ("33", 0., 99., 0.2, "smasteg", 2, 0.25), ("35", 0.2, 99., 0.2, "smasteg", 2, 0.3), ("36", 0., 99., 0.2, "smasteg", 2, 0.4), ("37", 0.2, 1.6, 0.2, "smasteg", 2, 0.3), ("37", 4., 99., 0.2, "smasteg", 2, 0.3), ("38", 0.2, 3., 0.2, "smasteg", 2, 0.3)];
const FX: f32 = 1.6;
fn ljuden() -> Vec<Ljud> {
    let bit = |t0: f64, fil: String, vol: f32| Ljud { namn: fil.rsplit('/').next().unwrap().into(), fil, t0: t0 as f32, t1: None, vol, fin: 0.01, fut: 0. };
    let mut l: Vec<Ljud> = LJUDEN.iter().map(|(id, v, s, fil, vol)| { let r = rad(id); bit(match v { 'b' => r.t0, 't' => r.tal, _ => r.slut_tal } + s, format!("assets/ljud/effekter/{fil}.m4a"), vol * FX) }).collect();
    let mut k = 0;
    for (id, a, b, d, mapp, n, vol) in STEG { let r = rad(id); let mut u = *a; while u < b.min(r.slut - r.t0 - 0.2) { k += 1; l.push(bit(r.t0 + u, format!("assets/ljud/effekter/{mapp}/{mapp}-{}.m4a", 1 + k % n), vol * FX)); u += d; } }
    { let (a, d, n) = smyg_steg(); l.extend((0..n).map(|i| { let t0 = a + (i as f64 + 0.55) * d; bit(t0, format!("assets/ljud/effekter/smyg/smyg-{}.m4a", 1 + i % 5), if t0 > rad("06").t0 { 0.25 } else { 0.4 } * FX) })); }
    l.extend(MARKE.iter().enumerate().map(|(i, m)| bit(rad(m.0).tal + ordet(m.0), format!("assets/ljud/effekter/pop/pop-{}.m4a", 1 + i % 4), 0.35 * FX)));
    l.extend((0..9).map(|i| bit(rad("50").t0 + 1.3 + 0.2 * i as f64, format!("assets/ljud/effekter/pop/pop-{}.m4a", 1 + i % 4), 0.22 * FX)));
    l.extend(FILM.iter().filter_map(|r| r.fil.clone().map(|f| bit(r.tal, f, 1.))));
    let musik = "assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a"; let n = ljud::probe(&format!("{ROT}/{musik}")).0; let mut a = 0.;
    while a < langd() - 1. { let b = (a + n).min(langd()); l.push(Ljud { t1: Some(b as f32), fin: 0.5, fut: 1.5, ..bit(a, musik.into(), 0.2) }); a += n; }
    l
}

impl std::fmt::Debug for Film { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Film") } }
impl Video for Film {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(langd() as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, c: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = ((frame.seconds() as f64 * Self::FPS as f64).round() + 0.01) / Self::FPS as f64;
        let r = vid(t); let s = t - r.t0; let sc = self.scen(r.id, s, t);
        // kameran andas: en knappt märkbar, långsam rörelse (6 px i bild), så att stilla bilder inte är helt frusna
        let kam = { let [x, y, z] = sc.kam; [x + 6. / z * (2. * PI * t / 11.).sin(), y + 3.5 / z * (2. * PI * t / 7.3 + 1.).sin(), z] };
        let [cx, cy, z] = kam;
        let syns = |x: f64, w: f64| (x - cx).abs() < 960. / z + w;
        let kotte = |i: usize, k: &Kotte| sak(c, &format!("kotte{i}"), "kotte-v2-premium.png", [346., 440.], k.p, KOTTE_B / 693., k.v, z);
        let fig = |d: Djur| { let q = if d == Rav { &sc.rav } else { &sc.lamm }; q.as_ref().filter(|q| syns(q.x, 600.)).map(|q| figur(c, d, q, z, t)) };
        let mut l: Vec<Svgr<'a>> = vec![];
        for (i, k) in sc.kottar.iter().enumerate().filter(|(_, k)| k.bakom) { l.push(kotte(i, k)); }
        let kulle = syns(KULLE, KULLE_B / 2.);
        if kulle { l.push(kullen(c, "tunnel-bak.png")); }
        // svansens vift: två små kritbågar efter svansspetsen, starkast när svansen far som fortast. Bakom figurerna, så att de aldrig ligger på räven eller lammet
        if let (true, Some(q)) = (sc.svis.abs() > 0.2, &sc.rav) { let (v, dir) = (SVANS_V + q.p.svans, sc.svis.signum()); let op = ((sc.svis.abs() - 0.2) / 0.5).min(1.) * 0.75;
            let bage = |r: f64, a: f64, b: f64| { let pt = |g: f64| { let g = (v + g).to_radians(); format!("{:.1} {:.1}", q.x + q.p.x + SVANS[0] + r * g.cos(), SVANS[1] + r * g.sin()) }; format!("M{} A{r} {r} 0 0 {} {}", pt(-dir * a), if dir > 0. { 1 } else { 0 }, pt(-dir * b)) };
            l.push(svgr!(<g fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity={op}><path d={bage(SVANS_R, 20., 4.)} /><path d={bage(SVANS_R - 36., 24., 9.)} /></g>)); }
        // lammet är alltid i eller vid tunneln, räven bara när den springer
        if sc.lager == Lager::Tunneln { let utanfor = (31..=36).contains(&r.id[..2].parse::<i32>().unwrap()); if !utanfor { l.extend(fig(Rav)); } l.extend(fig(Lamm)); }
        // gräset följer med ut ur tunneln: bakom kullens framsida tills de är ute
        if r.id == "38" { l.extend(graset(&sc, r.id, t)); }
        if kulle { l.push(kullen(c, "tunnel-fram.png")); }
        if sc.lager == Lager::BakomStocken { l.extend(fig(Rav)); }
        if syns(STOCK, 420.) { l.push(skugga(STOCK, 400.)); l.push(sak(c, "stock", "stock-abc.png", [435., 484.], [STOCK, 12.], 820. / 871., 0., z)); }
        for (i, k) in sc.kottar.iter().enumerate().filter(|(_, k)| !k.bakom && (k.p[1] > -129. || i_kastet(k.i, t))) { if syns(k.p[0], 200.) { if k.p[1] > -129. { l.push(skugga(k.p[0], 85.)); } l.push(kotte(i, k)); } }
        if sc.lager == Lager::Framme || (31..=36).contains(&r.id[..2].parse::<i32>().unwrap()) { l.extend(fig(Rav)); if sc.lager == Lager::Framme { l.extend(fig(Lamm)); } }
        l.extend(poff(t));
        if syns(STUBBE, 460.) { l.push(skugga(STUBBE, 440.)); l.push(sak(c, "stubbe", "stubbe.png", [556., 718.], [STUBBE, 18.], 897. / 1068., 0., z)); }
        for (i, k) in sc.kottar.iter().enumerate().filter(|(_, k)| !k.bakom && k.p[1] <= -129. && !i_kastet(k.i, t)) { if syns(k.p[0], 200.) { l.push(kotte(i, k)); } }
        for f in fangas() { l.extend(v2::gnistor((t - f) / 0.32, F + MOTE[0] + 20., MOTE[1], [128., 58.])); }
        if r.id != "38" { l.extend(graset(&sc, r.id, t)); }
        let textur = c.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />));
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs>
                <radialGradient id="skugga"><stop offset="0" stop-color="#2a2018" stop-opacity="0.2" /><stop offset="0.55" stop-color="#2a2018" stop-opacity="0.1" /><stop offset="1" stop-color="#2a2018" stop-opacity="0" /></radialGradient>
                <radialGradient id="ljus" cx="0.3" cy="0.12" r="0.85"><stop offset="0" stop-color="#ffe2a0" stop-opacity="0.16" /><stop offset="1" stop-color="#ffe2a0" stop-opacity="0" /></radialGradient>
                <radialGradient id="vinjett" cx="0.5" cy="0.5" r="0.75"><stop offset="0.62" stop-color="#3a2416" stop-opacity="0" /><stop offset="1" stop-color="#3a2416" stop-opacity="0.11" /></radialGradient>
            </defs>
            <rect width="1920" height="1080" fill="#FAF8F2" />
            <g transform={format!("translate(960 540) scale({z}) translate({} {})", -cx, -cy)}>{vaggen(c, kam)}{titeln(t)}{l}</g>
            <rect width="1920" height="1080" fill="url(#ljus)" style="mix-blend-mode:soft-light" /><rect width="1920" height="1080" fill="#FFC98A" opacity="0.07" style="mix-blend-mode:soft-light" /><rect width="1920" height="1080" fill="url(#vinjett)" />
            {marken(c, r, t)}{textur}
        </svg>)
    }
}

fn main() -> ExitCode {
    // `slag`: raden, när den börjar och hur lång den är, för prov.sh och manuset
    if std::env::args().nth(1).as_deref() == Some("slag") { for r in FILM.iter() { println!("{} {:.2} {:.2}", r.id, r.t0, r.slut - r.t0); } println!("slut {:.2}", langd()); return ExitCode::SUCCESS; }
    let bilder = Bilder::new().expect("media");
    let video = Film { r: v2::rigg("raven-rut").expect("rävens rigg"), l: Rigg::ludde(), ljud: ljuden() };
    let ljudmapp = MediaDirectory::read_folder(ljud::ljudmapp(&video.ljud, ROT, "raven133")).expect("ljudmappen");
    let ljudet = ljudmapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([&bilder as &dyn MediaProvider, &ljudet]);
    let gpu = SkiaMetalCtx::new(Film::WIDTH, Film::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media),
        video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"), codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() },
        ..Default::default() })
        // OnePipeline: MaxPerformance ger enstaka fel bildrutor, se format/fframes.md
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia"))
        .run()
}

#[cfg(test)]
mod test {
    use super::*;
    /// inget hoppar mellan två bildrutor utom vid ett bildklipp (kameran flyttar sig tvärt): figurernas läge, armar, ben, öron, svans och kottarna
    #[test]
    fn inga_hopp() {
        let f = Film { r: v2::rigg("raven-rut").unwrap(), l: Rigg::ludde(), ljud: vec![] };
        let tal = |q: &Option<Q>| q.as_ref().map(|q| { let p = &q.p; [("x", q.x + p.x, 60.), ("y", q.y + p.lyft, 75.), ("luta", q.f.luta + p.luta, 6.), ("strack", q.f.strack + p.strack, 0.06), ("rikt", p.rikt, 0.3), ("arm v", q.f.armar[0] + p.armar[0], 34.), ("arm h", q.f.armar[1] + p.armar[1], 34.),
            ("ben v", p.ben[0], 25.), ("ben h", p.ben[1], 25.), ("fot v", p.ben_y[0], 40.), ("fot h", p.ben_y[1], 40.), ("ora", p.oron[0], 14.), ("svans", p.svans, 14.), ("klapp", p.klapp, 30.)] });
        let scen = |i: usize| { let t = (i as f64 + 0.01) / 30.; let r = vid(t); (r.id, t - r.t0, f.scen(r.id, t - r.t0, t)) };
        let (mut fel, mut a) = (vec![], scen(0));
        for i in 1..(langd() * 30.) as usize { let b = scen(i); let (k, l) = (a.2.kam, b.2.kam);
            if (k[0] - l[0]).abs() < 90. && (k[2] - l[2]).abs() < 0.02 {
                for (n, p, q) in [("räven", &a.2.rav, &b.2.rav), ("lammet", &a.2.lamm, &b.2.lamm)] { if let (Some(p), Some(q)) = (tal(p), tal(q)) { for (p, q) in p.iter().zip(&q) {
                    let d = if p.0.starts_with("arm") { ((p.1 - q.1 + 540.).rem_euclid(360.) - 180.).abs() } else { (p.1 - q.1).abs() }; if d > p.2 { fel.push(format!("{}+{:.2} {n} {}: {:.2} -> {:.2}", b.0, b.1, p.0, p.1, q.1)); } } } }
                if a.2.kottar.len() == b.2.kottar.len() { for (n, (p, q)) in a.2.kottar.iter().zip(&b.2.kottar).enumerate() { let d = (p.p[0] - q.p[0]).hypot(p.p[1] - q.p[1]); if d > 260. { fel.push(format!("{}+{:.2} kotte {n}: {d:.0} px", b.0, b.1)); } } }
            }
            a = b; }
        assert!(fel.is_empty(), "{} hopp\n{}", fel.len(), fel[..fel.len().min(70)].join("\n"));
    }
}
