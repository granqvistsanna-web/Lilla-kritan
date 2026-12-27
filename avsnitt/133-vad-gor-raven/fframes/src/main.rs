//! 133 Vad gör räven? Animatiken: hela filmen i tid. Rösten läggs in av sig själv när den finns i assets/ljud/roster/vad-gor-raven/
//! (tiderna räknas ur filerna); tills dess är replikerna en textremsa och talets längd en uppskattning.
//! Världen är i riggens px (skala 1), marken på y 0 och y uppåt negativt. Slagen är raderna i RADER (numren som i ../rost.txt, s = svar utan tal).
//! Rendera: bash animatik.sh. Stillbilder ur slagen: bash prov.sh. Tiderna: cargo run --release -- slag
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
const RADER: &[(&str, f64, f64)] = &[("00", 3.6, 0.), ("01", 2.6, 1.0), ("02", 0.4, 0.7),
    ("03", 1.6, 2.5), ("04", 0.3, 0.9), ("05", 0.3, 0.8), ("06", 0.3, 0.9), ("06s", 3.4, 0.),
    ("07", 1.6, 2.6), ("08", 0.3, 0.9), ("09", 0.4, 0.9), ("10", 0.5, 1.5), ("10s", 3.8, 0.),
    ("11", 1.4, 2.5), ("12", 0.3, 0.9), ("13", 0.3, 0.8), ("14", 0.3, 0.8), ("14s", 1.8, 0.),
    ("15", 2.6, 2.8), ("16", 0.9, 1.0), ("17", 0.3, 0.8), ("18", 0.3, 1.0), ("19", 5.4, 2.4), ("19s", 3.4, 0.),
    ("20", 1.9, 2.6), ("21", 0.3, 0.6), ("22", 0.2, 0.8), ("23", 0.9, 0.9), ("24", 0.4, 0.8), ("25", 0.5, 1.7), ("25s", 2.4, 0.),
    ("26", 1.6, 2.5), ("27", 1.3, 0.8), ("28", 0.3, 0.8), ("29", 1.6, 0.9), ("30", 0.8, 2.6),
    ("31", 1.6, 1.7), ("32", 1.0, 2.5), ("33", 0.3, 0.6), ("34", 0.2, 0.8), ("35", 0.3, 1.0), ("36", 0.3, 0.9), ("37", 1.5, 2.8), ("38", 1.3, 1.6), ("38s", 2.4, 0.),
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
const KULLE: f64 = 6260.;
const KULLE_B: f64 = 2949.;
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
struct Q { f: Ansikte, p: Pose, x: f64, y: f64 }
#[derive(Clone, Copy, PartialEq)]
enum Lager { Framme, Tunneln, BakomStocken }
/// kotten: mitten, vridningen, och om den är bakom kullen
struct Kotte { p: [f64; 2], v: f64, bakom: bool }
struct Scen { kam: [f64; 3], rav: Option<Q>, lamm: Option<Q>, lager: Lager, kottar: Vec<Kotte>, haller: bool }
/// kameran med golvet (y 0) på skärmens y 930
fn hel(cx: f64, z: f64) -> [f64; 3] { [cx, -390. / z, z] }

fn figur<'a>(c: C<'_, 'a, '_>, d: Djur, q: &Q, z: f64, t: f64) -> S<'a> {
    let inne = v2::rita_med(d.mapp(), c, &q.f, &q.p, z, t, v2::VB, &Default::default()).expect("figuren");
    let sk = (1. + q.p.lyft / 300.).clamp(0.4, 1.);
    svgr!(<g>{if q.y == 0. { svgr!(<ellipse cx={q.x + q.p.x} cy="-4" rx={270. * sk} ry="27" fill="#000" opacity={0.1 * sk} />) } else { Svgr::empty() }}
        <g transform={format!("translate({:.2} {:.2}) translate({} {})", q.x, q.y, v2::VB.0 - 512., v2::VB.1 - d.fot())}>{inne}</g></g>)
}
/// rävens armar en gång till, över kotten (samma räkning som i kritan::v2::rut när armarna är framför kroppen)
fn armar<'a>(c: C<'_, 'a, '_>, q: &Q) -> S<'a> {
    let l: Vec<S<'a>> = [("l", 240., 1.), ("r", 776., -1.)].iter().enumerate().filter_map(|(i, (n, ax, s))| { let im = c.get_image(&format!("rut-arm-{n}-klapp.png"))?;
        let y = -(q.f.strack + q.p.strack - 1.) * (925. - 575.) + q.p.sank + 20. + q.p.arm_y;
        Some(svgr!(<image href={im.href()} width="1024" height="1024" transform={format!("translate({} {y}) rotate({} {ax} 575)", q.p.bred * (ax - 512.) + s * q.p.klapp, s * (q.f.armar[i] + q.p.armar[i]))} />)) }).collect();
    svgr!(<g transform={format!("translate({} {}) rotate({}) translate(-512 -925)", q.x, q.y, q.f.luta + q.p.luta)}>{l}</g>)
}
/// en bild: bildens punkt (px, py) på (x, y), med vit kant
fn sak<'a>(c: C<'_, 'a, '_>, id: &str, fil: &str, [px, py]: [f64; 2], [x, y]: [f64; 2], s: f64, v: f64, z: f64) -> S<'a> {
    let im = c.get_image(fil).unwrap_or_else(|| panic!("bilden saknas: {fil}"));
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({s}) translate({} {})", -160. - px, -160. - py)}>{v2::ram(id, (-160., -160., w + 320., h + 320.), s * z, 0., svgr!(<image href={im.href()} width={w} height={h} />))}</g>)
}
fn skugga<'a>(x: f64, rx: f64) -> S<'a> { svgr!(<ellipse cx={x} cy="-4" rx={rx} ry={(rx * 0.09).clamp(12., 28.)} fill="#000" opacity="0.09" />) }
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
/// tassens plats när armen är sträckt framåt
const TASS: [f64; 2] = [352., -440.];
fn kast_punkt(i: usize, k: f64, tillbaka: bool) -> [f64; 2] {
    let (a, b) = if tillbaka { ([KULLE - 100., -450.], [F, MAGE]) } else { ([F + TASS[0], TASS[1]], [KULLE + 100., -450.]) };
    let h = -2350. - 130. * i as f64; let j = 1. - k;
    [j * j * a[0] + 2. * j * k * (a[0] + b[0]) / 2. + k * k * b[0], j * j * a[1] + 2. * j * k * h + k * k * b[1]]
}
/// alla tre kottarna på tiden t. q: räven, så att kotten i tassen och mot magen följer med
fn kottarna(t: f64) -> (Vec<Kotte>, bool) {
    let mut haller = false;
    let l = (0..3).filter_map(|i| {
        let (u, s, f, n) = (tas_upp()[i], slapp()[i], fangas()[i], laggs()[i]);
        let v0 = [-6., 8., 3.][i];
        if t < u + 0.5 { let k = ut(t, u, u + 0.5); return Some(Kotte { p: bage([KAST_K[i], -128.], [F + TASS[0], TASS[1]], 40., k), v: v0 * (1. - k), bakom: false }); }
        if t < s { let k = stund(t, s - 0.4, s + 0.2, 0.3); return Some(Kotte { p: [F + TASS[0] - 35. * k, TASS[1] - 40. * k], v: -10. * k, bakom: false }); }
        if t < s + FLYKT { let k = (t - s) / FLYKT; return Some(Kotte { p: kast_punkt(i, k, false), v: 300. * k, bakom: k > 0.5 }); }
        if t < f - FLYKT { return None; }
        if t < f { let k = 1. - (f - t) / FLYKT; return Some(Kotte { p: kast_punkt(i, k, true), v: 360. * k, bakom: k < 0.45 }); }
        let k = ut(t, n, n + 0.6);
        if t < n + 0.6 { if k < 0.15 { haller = true; } return Some(Kotte { p: bage([F, MAGE], [FANGAD[i], -128.], 60., k), v: v0 * k, bakom: false }); }
        Some(Kotte { p: [FANGAD[i], -128.], v: v0, bakom: false })
    }).collect();
    (l, haller)
}

// ---- filmen ----
struct Film { r: Rigg, l: Rigg, ljud: Vec<Ljud> }
impl Film {
    fn rig(&self, d: Djur) -> &Rigg { if d == Rav { &self.r } else { &self.l } }
    fn sta(&self, d: Djur, min: &str, titt: [f64; 2], x: f64, t: f64) -> Q {
        let (r, o) = (self.rig(d), d as usize as f64);
        let mut f = r.blinka(&r.uttryck(min), t + 0.7 * o); f.titt = titt;
        let p = liv(&f, &r.pose0(), t + 1.1 * o);
        Q { f, p, x, y: 0. }
    }
    fn min(&self, d: Djur, q: &mut Q, min: &str, k: f64) { let r = self.rig(d); let titt = q.f.titt; q.f = Ansikte { titt, ..r.blanda(&q.f, &r.uttryck(min), k) }; }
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
        Q { f: Ansikte { titt: mix2(q.f.titt, [6. * dir, 0.], k), ..q.f }, p: r.blanda_rak(&q.p, &p, k), x, y: 0. }
    }
    /// smyger: låg kropp och höga, långsamma steg. lag 0–1: ännu lägre med öronen bakåt
    fn smyg(&self, x: f64, x0: f64, lag: f64, t: f64) -> Q {
        let mut q = self.sta(Rav, "nyfiken", [7., 0.], x, t);
        let fi = PI * (x - x0) / 135.; let f = fi.sin();
        q.p.rikt = 0.8; q.p.bada = 1.; q.p.strack = -0.13 - 0.08 * lag; q.p.bred = 0.05 + 0.02 * lag; q.p.luta = 3. + 1.5 * f; q.p.lyft = -5. * f.abs();
        q.p.ben = [14. * f, 14. * f]; q.p.ben_y = [-62. * (-f).max(0.), -62. * f.max(0.)]; q.p.oron = [10. + 12. * lag, 10. + 12. * lag]; q.p.svans = 6. * (fi - 0.8).sin();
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
        q.p.armar = [84. + 9. * w, 84. - 9. * w]; q.p.luta = 4.5 * v * w; q.p.svans = -13. * v * (2. * PI * 0.42 * t - 0.5).sin(); q.p.ben_y = [-26. * (-f).max(0.), -26. * f.max(0.)]; q.p.ben = [6. * f, 6. * f];
        q
    }
    fn sitt(&self) -> Pose { let mut p = self.r.pose("sitter"); p.ben = [46., 46.]; p.ben_y = [-36., -36.]; p.ben_s = [0.3, 0.3]; p.armar = [14., 14.]; p }
    /// springer: täta, höga steg och kroppen framåt. dir −1 åt vänster, 1 åt höger, k 0 stannat. Inne i valven duckar den
    fn spring(&self, d: Djur, min: &str, x: f64, dir: f64, k: f64, t: f64) -> Q {
        let mut q = self.sta(d, min, [6. * dir * k, 0.], x, t);
        let (_, mut p) = self.rig(d).steg(x.abs() / 190. / 2.4, 1., dir, 0., &StegTal { luta: 3., boj: false });
        p.luta += 7. * dir; p.lyft *= 1.8; for n in 0..2 { p.ben[n] *= 1.6; p.ben_y[n] *= 1.35; } if d == Rav { p.svans = -8.; }
        self.pose(d, &mut q, &p, k);
        let i = 1. - ut(((x - KULLE).abs() - 1060.).abs(), 170., 420.); q.p.strack -= 0.13 * i; q.p.oron = [q.p.oron[0] + 14. * i, q.p.oron[1] + 14. * i];
        q
    }
    /// ett lopp från x0 till x1 mellan s0 och s1, mjukt i starten och slutet
    #[allow(clippy::too_many_arguments)]
    fn lopp(&self, d: Djur, min: &str, x0: f64, x1: f64, s0: f64, s1: f64, s: f64, t: f64) -> Q {
        let (l, a) = (lin(s, s0, s1), 0.12);
        let m = if l < a { l * l / (2. * a) } else if l > 1. - a { 1. - a - (1. - l) * (1. - l) / (2. * a) } else { l - a / 2. } / (1. - a);
        self.spring(d, min, mix(x0, x1, m), (x1 - x0).signum(), ut(s, s0, s0 + 0.2) * (1. - ut(s, s1 - 0.25, s1)), t)
    }
    /// räven med kotten mot magen (k 0–1: armarna kommer fram)
    fn famn(&self, q: &mut Q, k: f64) {
        if k <= 0. { return; }
        let m = self.r.pose("magen"); q.p.fram = [1., 1.]; q.p.hand = 1.;
        for n in 0..2 { q.p.armar[n] = mix(-150., m.armar[n] - 6., k); } q.p.klapp = 104. * k + 0.01; q.p.arm_y = 22.;
    }
    /// händerna på magen, så att svansen syns
    fn magen(&self, d: Djur, q: &mut Q, k: f64) {
        if k <= 0. { return; }
        let m = self.rig(d).pose("magen"); q.p.fram = [1., 1.]; q.p.hand = 1.;
        for n in 0..2 { q.p.armar[n] = mix(-150., m.armar[n], k); } q.p.klapp = 104. * k + 0.01; q.p.arm_y = 22.;
    }
    /// skakar hela kroppen: öronen och svansen släpar efter
    fn skaka(&self, d: Djur, q: &mut Q, s: f64, k: f64) {
        if k <= 0. { return; }
        let w = |sl: f64| (2. * PI * 2.7 * s - sl).sin();
        self.min(d, q, "fnissig", k);
        q.p.luta += 5. * k * w(0.); q.p.boj += 4. * k * w(0.4); q.p.bred += 0.025 * k; q.p.strack -= 0.03 * k; q.p.skak = [0.5 * k * w(0.5), 0.5 * k * w(0.8)];
        q.p.oron = [11. * k * w(1.), -11. * k * w(1.)]; q.p.svans += 17. * k * w(1.3); q.p.armar = [q.p.armar[0] + 14. * k * w(0.3), q.p.armar[1] - 14. * k * w(0.3)];
    }

    fn scen(&self, id: &str, s: f64, t: f64) -> Scen {
        let r = rad(id); let (tal, ts, d) = (r.tal - r.t0, r.slut_tal - r.t0, r.slut - r.t0);
        let nr: i32 = id[..2].parse().unwrap(); let svar = id.ends_with('s');
        let (kottar, haller) = kottarna(t);
        let mut sc = Scen { kam: hel(0., 0.78), rav: None, lamm: None, lager: Lager::Framme, kottar, haller };
        // räven väntar till höger om stubben … varje del har en egen väg i x som bara beror på filmens tid
        let smyg_x = || mix(START, 440., lin(t, rad("03").t0, rad("06").slut));
        let bal_x = || mix(UPPE[0], UPPE[1], lin(t, rad("11").t0, rad("14").slut));
        match (nr, svar) {
            (0..=1, _) => {   // räven kommer in från vänster och vinkar
                sc.kam = hel(-400., 0.78);
                let (a, b) = (rad("01").t0 - 1.0, rad("01").t0 + 2.4);
                if t >= a { let mut q = self.ga(Rav, self.sta(Rav, "glad", [0., 0.], START, t), -2000., START, t, a, b, 150.);
                    if nr == 1 { let tl = s - tal - 0.3; let (f, p) = self.r.vinka(&q.f, &q.p, tl, stund(s, tal + 0.3, d - 0.1, 0.35), 0); q.f = f; q.p = p; }
                    sc.rav = Some(q); }
            }
            (2, _) => { sc.kam = [START + 60., -430., 1.25]; let mut q = self.sta(Rav, "glad", [0., 0.], START, t); self.min(Rav, &mut q, "busig", ut(s, 0.2, 0.6)); q.f.titt = [9. * ut(s, ts, ts + 0.3), 0.]; q.p.rikt = 0.5 * ut(s, ts, ts + 0.4); sc.rav = Some(q); }
            (3..=6, false) => {
                let x = smyg_x(); let mut q = self.smyg(x, START, if nr == 6 { 1. } else { 0. }, t);
                self.min(Rav, &mut q, "busig", match nr { 3 => 1. - ut(s, 0.3, 0.7), 4 => stund(s, tal, d - 0.3, 0.3), 6 => ut(s, 0.3, 0.6), _ => 0. });
                sc.kam = match nr { 5 => [x + 30., -290., 1.55], 6 => [x + 90., -330., 1.25], _ => hel(x + 260., 0.78) }; sc.rav = Some(q);
            }
            (6, true) => {   // fnissar, och smyger in bakom stubben
                sc.kam = hel(900., 0.78);
                let mut q = self.smyg(mix(440., STUBBE, ut(s, 0.7, 3.)), 440., 0.6, t); self.min(Rav, &mut q, "fnissig", stund(s, 0., 0.9, 0.2));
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
                if nr == 7 { q.p.strack -= 0.17 * stund(s, ts + 0.4, ts + 1.5, 0.25); }
                self.min(Rav, &mut q, "jatteglad", fram);
                sc.kam = match nr { 7 => hel(STUBBE, 0.78), 8 => hel(STUBBE + 60., 1.0), 9 => [STUBBE + 110., -470., 1.55], _ => hel(STUBBE + 200., 0.82) };
                sc.rav = Some(q);
            }
            (10, true) => {   // ett glatt hopp, till stocken och upp
                sc.kam = hel(2150., 0.66); let x0 = STUBBE + 520. * 1.32;
                let mut q = self.ga(Rav, self.sta(Rav, "jatteglad", [0., 0.], x0, t), x0, 1870., s, 0.9, 1.8, 105.);
                let g = self.kika(1.32, t); let k = 1. - ut(s, 0., 0.3); q.p = self.r.blanda_rak(&q.p, &g.p, k);
                let l = lin(s, 0.3, 0.85); q.p.lyft -= 240. * l * (1. - l);
                if s > 1.9 { let l = lin(s, 2.2, 2.9); q.p.strack -= 0.07 * stund(s, 1.95, 2.3, 0.15) + 0.06 * stund(s, 2.85, 3.15, 0.12); let p = bage([1870., 0.], [UPPE[0], STOCK_Y], 130., l); q.x = p[0]; q.y = p[1];
                    let b = self.balans(UPPE[0], 0.6, t); let k = ut(s, 2.8, 3.3); q.p = self.r.blanda_rak(&q.p, &b.p, k); self.min(Rav, &mut q, "klurig", k); }
                sc.rav = Some(q);
            }
            (11..=14, false) => { let x = bal_x(); sc.kam = match nr { 13 => [x + 40., STOCK_Y - 110., 1.9], _ => hel(STOCK, 0.67) }; let mut q = self.balans(x, 1., t); if nr == 14 { self.min(Rav, &mut q, "glad", ut(s, 0.2, 0.6)); } sc.rav = Some(q); }
            (14, true) => { sc.kam = [STOCK + 60., -790., 1.05]; let mut q = self.balans(UPPE[1], 1. + 0.7 * ut(s, 0.9, 1.8), t); self.min(Rav, &mut q, "mallig", stund(s, 0., 1.4, 0.3)); self.min(Rav, &mut q, "forvanad", ut(s, 1.3, 1.6)); q.f.titt = [0., 0.]; sc.rav = Some(q); }
            (15..=16, _) => {   // glider ner på rumpan, blir förvånad och skrattar; klättrar upp igen i gisspausen och ramlar en gång till på ordet
                sc.kam = hel(2850., 0.67);
                let ner = |s: f64, s0: f64| { let l = lin(s, s0, s0 + 0.75); let mut q = self.balans(UPPE[1], 1.7, t); let sitt = self.sitt(); let p = bage([UPPE[1], STOCK_Y], [RUMPAN, 0.], 60., l);
                    q.p = self.r.blanda_rak(&q.p, &sitt, ut(l, 0.15, 0.85)); q.p.luta += 7. * (PI * l).sin(); q.p.strack -= 0.06 * stund(s, s0 + 0.7, s0 + 1.1, 0.15); q.x = p[0]; q.y = p[1]; self.min(Rav, &mut q, "forvanad", 1.); q.f.titt = [0., 0.]; q };
                let q = if nr == 15 {
                    if s < ts + 0.7 { let mut q = ner(s, 0.15); self.min(Rav, &mut q, "skrattar", ut(s, 1.7, 2.)); if s > 1.8 { q.p.strack += 0.012 * (2. * PI * 3. * s).sin() * stund(s, 1.8, tal, 0.2); } q }
                    else { let l = lin(s, ts + 1.05, ts + 1.75); let mut q = self.sta(Rav, "glad", [0., 0.], RUMPAN, t); let si = self.sitt(); self.pose(Rav, &mut q, &si, 1. - ut(s, ts + 0.7, ts + 1.05));
                        let p = bage([RUMPAN, 0.], [UPPE[1], STOCK_Y], 130., l); q.x = p[0]; q.y = p[1]; let b = self.balans(UPPE[1], 1.5, t); let k = ut(s, ts + 1.6, ts + 2.); q.p = self.r.blanda_rak(&q.p, &b.p, k); self.min(Rav, &mut q, "klurig", k); q }
                } else { let mut q = ner(s, 0.1); self.min(Rav, &mut q, "skrattar", ut(s, tal + 0.2, tal + 0.5)); q };
                sc.rav = Some(q);
            }
            (17..=18, _) => { sc.kam = if nr == 17 { [RUMPAN, -400., 1.2] } else { hel(3000., 0.72) }; let mut q = self.sta(Rav, "skrattar", [0., 0.], RUMPAN, t); q.p = self.sitt(); if nr == 18 { let k = stund(s, 0.1, d, 0.3); q.p.luta = 5. * k * (2. * PI * 0.9 * s).sin(); q.p.svans = -8. * k * (2. * PI * 0.9 * s - 0.6).sin(); } sc.rav = Some(q); }
            (19, false) => {   // reser sig, går tillbaka bakom stocken, upp och hela vägen
                sc.kam = hel(2620., 0.64);
                let mut q = self.ga(Rav, self.sta(Rav, "glad", [0., 0.], RUMPAN, t), RUMPAN, 1870., s, 0.5, 4., 150.); let si = self.sitt(); self.pose(Rav, &mut q, &si, 1. - ut(s, 0., 0.45));
                if s < 4.1 { sc.lager = Lager::BakomStocken; }
                if s > 4.1 { let l = lin(s, 4.35, 5.05); let p = bage([1870., 0.], [UPPE[0], STOCK_Y], 130., l); q.p.strack -= 0.07 * stund(s, 4.1, 4.45, 0.15); q.x = p[0]; q.y = p[1];
                    if s > 4.95 { let x = mix(UPPE[0], UPPE[1], lin(s, 5.2, d)); let b = self.balans(x, 0.8, t); q.p = self.r.blanda_rak(&q.p, &b.p, ut(s, 4.95, 5.35)); q.x = if s > 5.05 { x } else { q.x }; self.min(Rav, &mut q, "stolt", ut(s, 5., 5.4)); } }
                sc.rav = Some(q);
            }
            (19, true) => {
                sc.kam = hel(mix(3000., 3700., ut(s, 0.6, 3.)), 0.62); let l = lin(s, 0.25, 0.95);
                let mut q = self.ga(Rav, self.sta(Rav, "stolt", [6., 0.], RUMPAN, t), RUMPAN, F, s, 1.5, 3.2, 125.); let b = self.balans(UPPE[1], 0.5, t); q.p = self.r.blanda_rak(&q.p, &b.p, 1. - ut(s, 0.1, 0.7)); q.p.strack -= 0.07 * stund(s, 0.92, 1.25, 0.13);
                if s < 1.3 { let p = bage([UPPE[1], STOCK_Y], [RUMPAN, 0.], 110., l); q.x = p[0]; q.y = p[1]; } sc.rav = Some(q);
            }
            (20..=30, _) => {
                sc.kam = match nr { 22 | 21 => [F + 60., -430., 1.1], 24 => [F + 170., -430., 1.5], 28 => [F, -330., 1.7], 30 => [F + 80., -430., 1.], _ => hel(5010., 0.5) };
                let mut q = self.sta(Rav, "glad", [7., -3.], F, t);
                // armen fram när en kotte tas upp, bakåt och fram i kastet
                for i in 0..3 { let (u, sl) = (tas_upp()[i], slapp()[i]); let k = stund(t, u, sl + 0.7, 0.4);
                    if k > 0. { let mut p = self.r.pose("nar"); p.bada = 0.; p.rikt = 0.6; p.luta = -5. * stund(t, sl - 0.45, sl + 0.05, 0.25) + 6. * stund(t, sl, sl + 0.6, 0.2); self.pose(Rav, &mut q, &p, k); self.min(Rav, &mut q, "jatteglad", ut(t, sl + 0.1, sl + 0.4)); } }
                if nr == 22 { self.min(Rav, &mut q, "fnissig", ut(s, 0.1, 0.4)); let (f, p) = self.r.skaka_huvud(&q.f, &q.p, s - 0.1, 1.2, 2.); q.f = f; q.p = p; }
                // kotten som flyger: blicken följer den
                if nr >= 25 && t > slapp()[2] + FLYKT { self.min(Rav, &mut q, if svar { "stolt" } else { "nyfiken" }, 1.); for f in fangas() { let k = stund(t, f - FLYKT + 0.3, f + 0.1, 0.25); if k > 0. { self.min(Rav, &mut q, "forvanad", k); q.f.titt = [8. * k, -9. * k]; } } }
                for i in 0..3 { let (f, n) = (fangas()[i], laggs()[i]); let k = stund(t, f - 0.4, n + 0.2, 0.35); self.famn(&mut q, k); q.p.strack -= 0.05 * stund(t, f - 0.02, f + 0.4, 0.12); if t > f && t < n { self.min(Rav, &mut q, "jatteglad", ut(t, f, f + 0.2)); q.f.titt = [0., 6.]; } }
                if nr == 30 { self.min(Rav, &mut q, "tanker", ut(s, 0.2, 0.6)); q.f.titt = mix2(mix2([0., 10.], [10., 0.], ut(s, 1., 1.4)), [0., 0.], ut(s, ts + 0.3, ts + 0.7)); }
                sc.rav = Some(q);
            }
            (31..=36, _) => {
                sc.lager = Lager::Tunneln;
                let mut q = self.sta(Rav, "glad", [9., 5.], F, t); let n = laggs()[2]; self.famn(&mut q, 1. - ut(t, n - 0.1, n + 0.4)); if nr == 31 { self.min(Rav, &mut q, "jatteglad", ut(s, 0.8, 1.1)); } if nr == 34 { self.min(Rav, &mut q, "fnissig", 1.); }
                sc.rav = Some(q);
                // lammet springer ut ur tunneln, in igen, ut på andra sidan och bort längs väggen, stannar på "Nej!" och springer tillbaka
                let (a, b, c, e) = (rad("32").t0 + 0.1, rad("34").t0 + 0.1, rad("35").t0, rad("36").slut);
                let mut l = match nr {
                    31 if s < ts + 0.6 => { let mut l = self.lopp(Lamm, "jatteglad", 5700., SLUT[1], 0.1, 1.4, s, t); if s > 1.4 { let (f, p) = self.l.vinka(&l.f, &l.p, s - 1.4, stund(s, 1.4, ts + 0.5, 0.3), 1); l.f = f; l.p = p; } l }
                    31 => self.lopp(Lamm, "jatteglad", SLUT[1], 5900., ts + 0.6, d + 0.05, s, t),
                    32 | 33 => self.lopp(Lamm, "jatteglad", 7000., 10500., a, b, t, t),
                    34 => self.lopp(Lamm, "jatteglad", 7000., 10500., a, b, t, t),
                    _ => self.lopp(Lamm, "jatteglad", 10500., 8860., c, e, t, t),
                };
                if nr == 34 { let k = ut(s, 0.1, 0.4); l.f.titt = [0., 0.]; self.min(Lamm, &mut l, "fnissig", k); let (f, p) = self.l.skaka_huvud(&l.f, &l.p, s - 0.1, 1.2, 2.); l.f = f; l.p = p; }
                sc.kam = match nr { 31 => hel(4720., 0.62), 32 => hel((l.x + 180.).max(7500.), 0.72), 33 | 34 => hel(l.x + 60., 1.0), 35 => hel(l.x - 180., 0.72), _ => [l.x - 40., -170., 1.7] };
                sc.lamm = Some(l);
            }
            (37, _) => {   // räven kommer också springande ur kullen. De skrattar, och springer in tillsammans
                sc.kam = hel(7900., 0.62); sc.lager = Lager::Tunneln; let v = d - 2.0;
                sc.rav = Some(if s < v { self.lopp(Rav, "jatteglad", 6900., 8020., 0.1, 1.7, s, t) } else { self.lopp(Rav, "jatteglad", 8020., 6700., v, d - 0.1, s, t) });
                let mut l = if s < v { self.sta(Lamm, "glad", [-9., 3.], 8860., t) } else { self.lopp(Lamm, "jatteglad", 8860., 7000., v + 0.1, d + 0.3, s, t) };
                if s < v { l.p.rikt = -0.4 * (1. - ut(s, v - 0.3, v)); self.min(Lamm, &mut l, "jatteglad", ut(s, 0.8, 1.1)); }
                sc.lamm = Some(l);
            }
            (38, false) => {   // ut ur det vänstra valvet, räven först
                sc.kam = hel(4650., 0.62); sc.lager = Lager::Tunneln;
                sc.rav = Some(self.lopp(Rav, "jatteglad", 5700., SLUT[0], 0.1, 2.3, s, t));
                sc.lamm = Some(self.lopp(Lamm, "jatteglad", 5900., SLUT[1], 1.3, 3.0, s, t));
            }
            (38, true) => {   // de stannar och ser gräset
                sc.kam = hel(BADA[0], BADA[1]); sc.lager = Lager::Tunneln;
                for (d, x) in [(Rav, SLUT[0]), (Lamm, SLUT[1])] { let dir = if d == Rav { 1. } else { -1. }; let mut q = self.sta(d, "glad", [9. * dir * ut(s, 0.4, 0.7), 0.], x, t); self.min(d, &mut q, "forvanad", stund(s, 0.5, 1.7, 0.2)); q.p.rikt = 0.4 * dir * ut(s, 0.4, 0.8); if d == Rav { sc.rav = Some(q) } else { sc.lamm = Some(q) } }
            }
            (39..=49, _) => {
                let mut q = self.sta(Rav, "glad", [0., 0.], SLUT[0], t); let mut l = self.sta(Lamm, "glad", [-8., 0.], SLUT[1], t);
                sc.kam = match (nr, svar) { (39, _) => hel(SLUT[0] + 130., 0.95), (41, _) => [SLUT[0] + 60., -330., 1.5], (42, true) => [SLUT[0] + 330., -430., 0.9], (43..=46, _) => hel(SLUT[0] + 260., 0.9), (47, _) => [SLUT[0] + 255., -235., 2.3], (48, _) => hel(SLUT[0] + 150., 1.05), (49, _) if s < tal + 0.1 => [SLUT[1] + 150., -300., 1.7], _ => hel(BADA[0], BADA[1]) };
                match (nr, svar) {
                    (39, _) => { let k = stund(s, 0.1, 1.5, 0.25) + stund(s, ts + 0.3, d + 1., 0.25); self.skaka(Rav, &mut q, s, k); }
                    (40..=41, _) => self.skaka(Rav, &mut q, s, if nr == 41 { stund(s, 0., d - 0.2, 0.2) } else { 1. - ut(s, d - 0.3, d) }),
                    (42, false) => { let k = stund(s, 0.1, d - 0.6, 0.3); self.skaka(Rav, &mut q, s, k); self.skaka(Lamm, &mut l, s + 0.15, k); }
                    (42, true) => {   // räven blåser bort strået på lammets huvud
                        q.f.titt = [10., -8.]; q.p.rikt = 0.8 * ut(s, 0.3, 0.7); let b = stund(s, 1.2, 1.9, 0.15); q.f.streck = mix(q.f.streck, 0., b); q.f.mun = [mix(q.f.mun[0], 8., b), mix(q.f.mun[1], 8., b), q.f.mun[2], q.f.mun[3]]; q.p.strack += 0.03 * stund(s, 0.8, 1.3, 0.2); q.p.luta += 3. * b;
                        l.f.titt = [-3., -10.]; self.min(Lamm, &mut l, "fnissig", ut(s, 1.8, 2.1)); self.min(Rav, &mut q, "glad", ut(s, 2.2, 2.5)); }
                    _ => {   self.magen(Lamm, &mut l, 1.);   // viftar: stora mjuka vift med svansen, som stannar i 44 och 45
                        let k = match nr { 43 => ut(s, 0.1, 0.5), 44 => 1. - ut(s, 0., 0.35), 45 => 0., 46 => ut(s, 0., 0.3), _ => 1. };
                        let w = (2. * PI * 1.3 * t).sin(); q.p.svans = k * (-14. + 24. * w); self.magen(Rav, &mut q, 1.); q.p.luta += 1.6 * k * w; q.p.x += 7. * k * w;   // händerna på magen: en lyft arm skymmer svansen och ser ut som en vinkning
                        if nr == 45 { self.min(Rav, &mut q, "fnissig", ut(s, 0.1, 0.4)); let (f, p) = self.r.skaka_huvud(&q.f, &q.p, s - 0.1, 1.2, 2.); q.f = f; q.p = p; self.min(Lamm, &mut l, "fnissig", ut(s, 0.3, 0.6)); }
                        if nr >= 46 { self.min(Rav, &mut q, "jatteglad", 1.); }
                        if nr == 49 { l.f.titt = [0., 0.]; self.min(Lamm, &mut l, "jatteglad", 1.); l.p.svans = 22. * (2. * PI * 2.1 * t).sin(); l.p.luta += 1.4 * w; }
                    }
                }
                sc.rav = Some(q); sc.lamm = Some(l);
            }
            _ => {   // arket och hej då: kameran glider upp till den tomma väggen och ner igen
                let k = if nr == 50 { ut(s, 0., 1.3) } else if nr == 60 { 1. - ut(s, 0., 1.2) } else { 1. };
                sc.kam = hel(BADA[0], BADA[1]); sc.kam[1] -= 1650. * k;
                if k < 1. { for (d, x, a) in [(Rav, SLUT[0], 0.), (Lamm, SLUT[1], 1.2)] { let mut q = self.sta(d, "glad", [0., 0.], x, t); if nr == 50 { self.magen(d, &mut q, 1. - ut(s, 0.1, 0.5)); }
                    if nr == 60 { let s0 = tal + a; let (f, p) = self.rig(d).vinka(&q.f, &q.p, s - s0, stund(s, s0, d_slut(), 0.35), if d == Rav { 0 } else { 1 }); q.f = f; q.p = p; }
                    if d == Rav { sc.rav = Some(q) } else { sc.lamm = Some(q) } } }
            }
        }
        sc
    }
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
fn marken<'a>(c: C<'_, 'a, '_>, r: &Rad, t: f64) -> Vec<S<'a>> {
    let ett = |i: usize, x: f64, y: f64, d: f64, t0: f64, t1: f64| { let im = c.get_image(&format!("marke-{}.png", i + 1)).expect("märket"); klistermarke::skiva_bild(t, x, y, d, t0, t1, FARG[i], TILT[i], true, Some((&im, 1.))) };
    let nr: usize = r.id[..2].parse().unwrap();
    if nr < 50 { return MARKE.iter().enumerate().filter(|(_, m)| m.0 == r.id).map(|(i, m)| ett(i, m.1, m.2, 360., r.tal + 0.1, 1e9)).collect(); }
    let a = rad("50"); let dy = if nr == 60 { 1080. * ut(t, r.t0, r.t0 + 1.2) * 1.15 } else { 0. };
    let mut l: Vec<(bool, S<'a>)> = (0..9).map(|i| { let k = i as f64; let o = rad(["51", "52", "53", "54", "55", "56", "57", "58", "59"][i]); let stor = stund(t, o.tal - 0.1, o.slut_tal + 0.5, 0.25);
        (stor > 0., ett(i, if i < 5 { 960. + (k - 2.) * 350. } else { 960. + (k - 6.5) * 350. }, if i < 5 { 300. } else { 700. } + dy, 310. + 70. * stor, a.t0 + 1.3 + 0.2 * k, 1e9)) }).collect();
    l.sort_by_key(|m| m.0); l.into_iter().map(|m| m.1).collect()
}

// ---- ljuden ----
/// (rad, från: b radens början, t talets början, e talets slut, s, fil, volym)
const LJUDEN: &[(&str, char, f64, &str, f32)] = &[("00", 'b', 0.4, "glimt/glimt-2", 0.35), ("01", 'b', 1.9, "rav-gullig/rav-gullig-2", 0.4), ("06s", 'b', 0.1, "rav-gullig/rav-gullig-3", 0.4), ("07", 'b', 0.5, "rav-fniss/rav-fniss-4", 0.2), ("10", 'e', 0.1, "rav-gullig/rav-gullig-2b", 0.35),
    ("10s", 'b', 0.3, "hopp-mjuk/hopp-mjuk-2", 0.35), ("10s", 'b', 0.82, "landa-mjuk/landa-mjuk-4", 0.35), ("10s", 'b', 2.2, "hopp-mjuk/hopp-mjuk-3", 0.35), ("10s", 'b', 2.88, "tra-knarr/tra-knarr-1", 0.4),
    ("11", 'b', 0.6, "tra-knarr/tra-knarr-2", 0.3), ("11", 'e', 1.2, "tra-knarr/tra-knarr-1", 0.3), ("13", 'b', 0.1, "tra-knarr/tra-knarr-2", 0.3), ("14", 'e', 0.1, "rav-gullig/rav-gullig-2c", 0.35), ("14s", 'b', 0.9, "tra-knarr/tra-knarr-1", 0.4),
    ("15", 'b', 0.85, "landa-mjuk/landa-mjuk-5", 0.45), ("15", 'b', 1.7, "rav-gullig/rav-gullig-3b", 0.4), ("15", 'e', 1.05, "hopp-mjuk/hopp-mjuk-2", 0.35), ("15", 'e', 1.75, "tra-knarr/tra-knarr-2", 0.4), ("16", 'b', 0.8, "landa-mjuk/landa-mjuk-5", 0.45), ("18", 'e', 0., "rav-fniss/rav-fniss-4", 0.35),
    ("19", 'b', 4.35, "hopp-mjuk/hopp-mjuk-3", 0.35), ("19", 'b', 5.0, "tra-knarr/tra-knarr-1", 0.4), ("19s", 'b', 0.25, "hopp-mjuk/hopp-mjuk-2", 0.35), ("19s", 'b', 0.93, "landa-mjuk/landa-mjuk-4", 0.4),
    ("20", 'b', 1.3, "frukt-kast/frukt-kast-1", 0.4), ("22", 'e', 0., "rav-gullig/rav-gullig-3", 0.35), ("23", 'b', 0.55, "frukt-kast/frukt-kast-1", 0.4), ("25", 'b', 0.8, "frukt-kast/frukt-kast-1", 0.45), ("25s", 'b', 0.4, "rav-gullig/rav-gullig-2", 0.35), ("26", 'b', 0.4, "landa-mjuk/landa-mjuk-4", 0.4), ("27", 'b', 0.9, "landa-mjuk/landa-mjuk-5", 0.4), ("29", 'b', 1.6, "landa-mjuk/landa-mjuk-4", 0.4),
    ("30", 'b', 0.2, "rav-gullig/rav-gullig-5b", 0.35), ("30", 'e', 1.6, "prassel-gras/prassel-gras-1", 0.4), ("31", 'b', 0.9, "ba-gullig/ba-gullig-2", 0.4), ("31", 'e', 0.9, "prassel-gras/prassel-gras-2", 0.35), ("34", 'e', 0., "ba-gullig/ba-gullig-3", 0.4), 
    ("37", 'b', 0.4, "prassel-gras/prassel-gras-2", 0.4), ("37", 'e', 0.1, "ba-gullig/ba-gullig-3b", 0.4), ("38", 'b', 0.2, "prassel-gras/prassel-gras-1", 0.4), ("38s", 'b', 1.1, "rav-gullig/rav-gullig-5c", 0.35),
    ("39", 'b', 0.2, "prassel-gras/prassel-gras-1", 0.4), ("39", 'e', 0.4, "prassel-gras/prassel-gras-2", 0.4), ("41", 'b', 0.1, "prassel-gras/prassel-gras-2", 0.35), ("42", 'b', 0.2, "prassel-gras/prassel-gras-1", 0.4), ("42", 'e', 0.2, "ba-gullig/ba-gullig-2b", 0.35), ("42s", 'b', 2.1, "rav-gullig/rav-gullig-3c", 0.35),
    ("43", 'b', 0.3, "svansvift/svansvift-1", 0.35), ("45", 'e', 0., "rav-gullig/rav-gullig-3d", 0.35), ("46", 'e', 0.2, "svansvift/svansvift-2", 0.35), ("47", 'e', 0., "svansvift/svansvift-3", 0.35), ("48", 'e', 0., "svansvift/svansvift-1", 0.35), ("49", 'b', 0.2, "svansvift/svansvift-4", 0.35), ("49", 'e', 0.2, "ba-gullig/ba-gullig-2", 0.35),
    ("50", 'b', 0.2, "glimt/glimt-2", 0.35), ("60", 't', 0.9, "rav-gullig/rav-gullig-8", 0.35), ("60", 't', 2.2, "ba-gullig/ba-gullig-8", 0.35)];
/// steg: (rad, s från, s till, s mellan stegen, mapp, antal filer, volym)
const STEG: &[(&str, f64, f64, f64, &str, usize, f32)] = &[("01", 0., 2.2, 0.3, "steg", 4, 0.25), ("03", 0.3, 99., 1.5, "smyg", 5, 0.4), ("04", 0.3, 99., 1.5, "smyg", 5, 0.4), ("05", 0.3, 99., 1.5, "smyg", 5, 0.45), ("06", 0.3, 99., 1.5, "smyg", 5, 0.25), ("06s", 1., 3., 0.6, "smyg", 5, 0.3), ("10s", 1., 1.7, 0.35, "steg", 4, 0.25), ("19", 0.7, 3.9, 0.35, "steg", 4, 0.25), ("19s", 1.6, 3.1, 0.35, "steg", 4, 0.25), ("31", 0.2, 1.4, 0.2, "smasteg", 2, 0.3), ("32", 0.2, 99., 0.2, "smasteg", 2, 0.3), ("33", 0., 99., 0.2, "smasteg", 2, 0.25), ("35", 0.2, 99., 0.2, "smasteg", 2, 0.3), ("36", 0., 99., 0.2, "smasteg", 2, 0.4), ("37", 0.2, 1.6, 0.2, "smasteg", 2, 0.3), ("37", 4., 99., 0.2, "smasteg", 2, 0.3), ("38", 0.2, 3., 0.2, "smasteg", 2, 0.3)];
const FX: f32 = 1.6;
fn ljuden() -> Vec<Ljud> {
    let bit = |t0: f64, fil: String, vol: f32| Ljud { namn: fil.rsplit('/').next().unwrap().into(), fil, t0: t0 as f32, t1: None, vol, fin: 0.01, fut: 0. };
    let mut l: Vec<Ljud> = LJUDEN.iter().map(|(id, v, s, fil, vol)| { let r = rad(id); bit(match v { 'b' => r.t0, 't' => r.tal, _ => r.slut_tal } + s, format!("assets/ljud/effekter/{fil}.m4a"), vol * FX) }).collect();
    let mut k = 0;
    for (id, a, b, d, mapp, n, vol) in STEG { let r = rad(id); let mut u = *a; while u < b.min(r.slut - r.t0 - 0.2) { k += 1; l.push(bit(r.t0 + u, format!("assets/ljud/effekter/{mapp}/{mapp}-{}.m4a", 1 + k % n), vol * FX)); u += d; } }
    l.extend(MARKE.iter().enumerate().map(|(i, m)| bit(rad(m.0).tal + 0.1, format!("assets/ljud/effekter/pop/pop-{}.m4a", 1 + i % 4), 0.35 * FX)));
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
        let [cx, cy, z] = sc.kam;
        let syns = |x: f64, w: f64| (x - cx).abs() < 960. / z + w;
        let kotte = |i: usize, k: &Kotte| sak(c, &format!("kotte{i}"), "kotte-v2-premium.png", [346., 440.], k.p, KOTTE_B / 693., k.v, z);
        let fig = |d: Djur| { let q = if d == Rav { &sc.rav } else { &sc.lamm }; q.as_ref().filter(|q| syns(q.x, 600.)).map(|q| figur(c, d, q, z, t)) };
        let mut l: Vec<Svgr<'a>> = vec![];
        for (i, k) in sc.kottar.iter().enumerate().filter(|(_, k)| k.bakom) { l.push(kotte(i, k)); }
        let kulle = syns(KULLE, KULLE_B / 2.);
        if kulle { l.push(kullen(c, "tunnel-bak.png")); }
        // lammet är alltid i eller vid tunneln, räven bara när den springer
        if sc.lager == Lager::Tunneln { let utanfor = (31..=36).contains(&r.id[..2].parse::<i32>().unwrap()); if !utanfor { l.extend(fig(Rav)); } l.extend(fig(Lamm)); }
        // gräset följer med ut ur tunneln: bakom kullens framsida tills de är ute
        if r.id == "38" { l.extend(graset(&sc, r.id, t)); }
        if kulle { l.push(kullen(c, "tunnel-fram.png")); }
        if sc.lager == Lager::BakomStocken { l.extend(fig(Rav)); }
        if syns(STOCK, 420.) { l.push(skugga(STOCK, 400.)); l.push(sak(c, "stock", "stock-abc.png", [435., 484.], [STOCK, 12.], 820. / 871., 0., z)); }
        for (i, k) in sc.kottar.iter().enumerate().filter(|(i, k)| !k.bakom && k.p[1] > -129. && !(sc.haller && *i == 9)) { if syns(k.p[0], 200.) { l.push(skugga(k.p[0], 85.)); l.push(kotte(i, k)); } }
        if sc.lager == Lager::Framme || (31..=36).contains(&r.id[..2].parse::<i32>().unwrap()) { l.extend(fig(Rav)); if sc.lager == Lager::Framme { l.extend(fig(Lamm)); } }
        if syns(STUBBE, 460.) { l.push(skugga(STUBBE, 440.)); l.push(sak(c, "stubbe", "stubbe.png", [556., 718.], [STUBBE, 18.], 897. / 1068., 0., z)); }
        for (i, k) in sc.kottar.iter().enumerate().filter(|(_, k)| !k.bakom && k.p[1] <= -129.) { if syns(k.p[0], 200.) { l.push(kotte(i, k)); } }
        if let (true, Some(q)) = (sc.haller, &sc.rav) { l.push(armar(c, q)); }
        if r.id != "38" { l.extend(graset(&sc, r.id, t)); }
        let titel = if r.id == "00" { stund(s, 0.4, 3.4, 0.4) } else { 0. };
        let remsa = (r.fil.is_none() && !r.text.is_empty() && t >= r.tal && t < r.slut_tal + 0.5).then(|| { let w = r.text.chars().count() as f64 * 23. + 90.;
            svgr!(<g><rect x={960. - w / 2.} y="988" width={w} height="72" rx="36" fill="#fff" opacity="0.94" /><text x="960" y="1038" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill="#4A2F1D">{r.text.as_str()}</text></g>) });
        let textur = c.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />));
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <rect width="1920" height="1080" fill="#FAF8F2" />
            <g transform={format!("translate(960 540) scale({z}) translate({} {})", -cx, -cy)}>{vaggen(c, sc.kam)}{l}</g>
            <text x="960" y="430" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="170" fill="#FFF8EA" opacity={titel}>{"Vad gör räven?"}</text>
            {marken(c, r, t)}{textur}{remsa}
            <rect x="1716" y="1012" width="180" height="46" rx="23" fill="#4A2F1D" opacity="0.4" /><text x="1806" y="1045" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="28" fill="#fff">{format!("{}  {}:{:02}", r.id, t as usize / 60, t as usize % 60)}</text>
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
