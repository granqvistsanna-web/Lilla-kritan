//! 125 Älgen dukar till fika. Animatiken (grind 3): hela filmen i tid, utan röst, med Malins repliker som textremsa.
//! Från sidan är världen i älgens riggpx, marken på y 0 och y uppåt negativt. Uppifrån och arket är skärmens px.
//! Slagen står i SLAG med sina längder; `cargo run --release -- slag` skriver ut när vart och ett börjar.
//! Rendera: bash animatik.sh. Stillbilder ur slagen: bash prov.sh
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, CombinedMediaProvider, Duration, EncoderOptions, FFramesContext, Frame, MediaDirectory, MediaProvider, RenderOptions, Svgr, Video, cli, include_media_dir, svgr};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{ella, fagel, klistermarke::{self, Marke}, kritan_ritar, ljud::{self, Ljud}, rigg::{Ansikte, Pose, Rigg, StegTal, liv, mix, mix2, mjuk}, ror::Ror, v2};
use std::{f64::consts::PI, process::ExitCode};

include_media_dir!(pub struct Bilder, "media");
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
const MAPP: [&str; 3] = ["raven-rut", "grisen-greta", "algen-ella"];

/// Alla djur har samma kroppshöjd (fötterna till hjässan, format/bildutsnitt.md): älgens 695 riggpx är måttet.
#[derive(Clone, Copy, PartialEq)]
enum Djur { Rav, Gris, Alg }
use Djur::*;
impl Djur {
    /// (skala mot älgen, fötternas y i riggen, ansiktets mitt i riggen, underläggets färg)
    fn tal(self) -> (f64, f64, [f64; 2], &'static str) {
        match self { Rav => (695. / 740., 925., [510., 400.], "#9CCB8E"), Gris => (695. / 757., 937., [510., 410.], "#C9B6EC"), Alg => (1., ella::FOTTER, [511., 385.], "#8CB7E0") }
    }
}
/// från sidan: var djuren står (räven, grisen, älgen), helbilden och golvets saker
const X: [f64; 3] = [-720., 0., 690.];
const HEL: [f64; 3] = [0., -330., 0.62];
/// fågelns underlägg: turkos, så att det syns mot dukens ränder, mot den gula bilden uppifrån och under den röda fågeln
const FAGELFARG: &str = "#49BFB3";
/// halvnära: grisen, älgen, fatet mellan dem och fågelns plats till höger (räven är utanför bild)
const NARA: [f64; 3] = [782., -280., 0.85];
/// närbilden på fågelns plats
const FNARA: [f64; 3] = [1200., 110., 3.2];
/// så långt till höger om sin plats stannar älgen när den bär något högt i handen: saken hålls 397 px till vänster om älgen och ska gå fri från grisen
const BAR: f64 = 330.;
/// uppifrån: underläggens mitt, brickornas rad, underläggens rad och raden med det som inte är utdelat
const OX4: [f64; 4] = [590., 1000., 1410., 1735.];
const OX3: [f64; 4] = [690., 1100., 1510., 0.];
fn ox(platser: usize) -> [f64; 4] { if platser == 4 { OX4 } else { OX3 } }
const BY: f64 = 185.;
const UY: f64 = 550.;
const RY: f64 = 905.;

#[derive(Clone)]
struct Fig { f: Ansikte, p: Pose, x: f64, y: f64 }
/// 0 → 1 mellan a och b, mjukt; och 0 → 1 → 0 mellan a och b med d s in och ut
fn ut(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }
fn stund(x: f64, a: f64, b: f64, d: f64) -> f64 { ut(x, a, a + d) * (1. - ut(x, b - d, b)) }
fn lin(x: f64, a: f64, b: f64) -> f64 { ((x - a) / (b - a)).clamp(0., 1.) }
/// ett litet hopp som börjar på s0 (0,5 s, h riggpx)
fn hopp(q: &mut Fig, s: f64, s0: f64, h: f64) { let l = (s - s0) / 0.5; if (0. ..1.).contains(&l) { q.p.lyft -= 4. * h * l * (1. - l); q.p.strack += 0.03 * (PI * l).sin(); } }
/// saken som hoppar på sitt ord uppifrån: (flytt i y, skala). h: hur stort hoppet är (1 = 22 px och 12 %)
fn skutt(t: f64, t0: f64, h: f64) -> (f64, f64) { let l = (t - t0) / 0.4; if (0. ..1.).contains(&l) { let k = 4. * l * (1. - l) * h; (-22. * k, 1. + 0.12 * k) } else { (0., 1.) } }
/// sakerna uppifrån hoppar högt på sitt räkneord; arkets stora märken hoppar lite
const ORD: f64 = 1.8;

/// djuret med fötterna i (q.x, q.y), k gånger sin vanliga storlek
fn djur<'a>(c: C<'_, 'a, '_>, d: Djur, q: &Fig, k: f64, z: f64, t: f64) -> S<'a> {
    let (s0, fot, ..) = d.tal(); let s = s0 * k;
    let inne = match d {
        Alg => ella::rita_med(c, &q.f, &q.p, s * z, t, v2::VB, &Default::default()),
        Rav => v2::rita_med("raven-rut", c, &q.f, &q.p, s * z, t, v2::VB, &Default::default()).expect("räven"),
        Gris => v2::rita_med("grisen-greta", c, &q.f, &q.p, s * z, t, v2::VB, &Default::default()).expect("grisen"),
    };
    svgr!(<g transform={format!("translate({} {}) scale({s}) translate({} {})", q.x, q.y, v2::VB.0 - 512., v2::VB.1 - fot)}>{inne}</g>)
}
/// en bild: bildens punkt (px, py) på (x, y), vriden v grader, med vit kant
#[allow(clippy::too_many_arguments)]
fn sak<'a>(c: C<'_, 'a, '_>, id: &str, fil: &str, [px, py]: [f64; 2], [x, y]: [f64; 2], s: f64, v: f64, z: f64) -> S<'a> {
    let im = c.get_image(fil).unwrap_or_else(|| panic!("bilden saknas: {fil}"));
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    svgr!(<g transform={format!("translate({x} {y}) rotate({v}) scale({s}) translate({} {})", -160. - px, -160. - py)}>{v2::ram(id, (-160., -160., w + 320., h + 320.), s * z, 0., svgr!(<image href={im.href()} width={w} height={h} />))}</g>)
}
/// från sidan: tallriken (nederkanten i x, y; 300 bred), muggen (botten i x, y; 150 bred) och bullen (botten i x, y; 150 bred)
fn tallrik<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, v: f64, z: f64) -> S<'a> { sak(c, id, "tallrik.png", [496., 545.], [x, y], 300. / 992., v, z) }
const MUGG: f64 = 130.;
fn mugg<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, v: f64, z: f64) -> S<'a> { sak(c, id, "muggen.png", [330., 655.], [x, y], MUGG / 804., v, z) }
fn bulle<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, w: f64, z: f64) -> S<'a> { sak(c, id, "kanelbulle-v3.png", [403., 780.], [x, y], w / 807., 0., z) }
/// fågeln med fötterna i (x, y), näbben åt vänster, lutad v grader framåt
fn fageln<'a>(c: C<'_, 'a, '_>, x: f64, y: f64, s: f64, v: f64, blink: f64, flax: f64, t: f64) -> S<'a> { fagel_min(c, x, y, s, v, blink, flax, t, 0.) }
/// ledsen 0–1: ett ögonbryn som lutar upp mot näbben (kritan::fagel har inga miner, så brynet ritas här ovanpå)
#[allow(clippy::too_many_arguments)]
fn fagel_min<'a>(c: C<'_, 'a, '_>, x: f64, y: f64, s: f64, v: f64, blink: f64, flax: f64, t: f64, ledsen: f64) -> S<'a> {
    let [ox, oy] = fagel::OGA;
    let bryn = format!("M{} {} Q{} {} {} {}", ox - 40., oy - 30., ox - 8., oy - 58., ox + 22., oy - 74.);
    svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({:.1}) scale({} {s}) translate(-400 -689)", -v, -s)}>
        {fagel::fagel(c, fagel::Farg::Rod, &fagel::Lage { t, flax, blink, ..Default::default() })}
        <path d={bryn} fill="none" stroke="#2B2321" stroke-width="8" stroke-linecap="round" opacity={ledsen} />
    </g>)
}
/// fågelns plats på duken (kritan ritar den i v5): bullen ligger på den och fågeln står bakom, som djuren bakom sina underlägg.
/// Fatet står mellan grisen och älgen, längst fram på duken där det som inte är utdelat står (som muggarnas rad i 2e), så att det inte ser ut som en fjärde plats
const FP: [f64; 4] = [915., 112., 270., 120.];
const FAGEL: [f64; 2] = [1140., 112.];
const FBULLE: [f64; 2] = [1010., 218.];
const FAT: [f64; 2] = [345., 300.];
const BULLE: f64 = 130.;
fn fagelplats<'a>(k: f64) -> S<'a> {
    let [x, y, w, h] = FP;
    svgr!(<g filter="url(#rugg)" opacity={k}><rect x={x} y={y} width={w} height={h} rx="28" fill={FAGELFARG} />
        <rect x={x + 12.} y={y + 10.} width={w - 24.} height={h - 20.} rx="20" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity="0.6" /></g>)
}

/// väggen (vaggen.py) efter sig själv i hela bilden och kritstrecket i nederkanten, som i 118
fn vaggen<'a>(c: C<'_, 'a, '_>, [cx, cy, z]: [f64; 3]) -> S<'a> {
    const W: f64 = 2664.;
    const H: f64 = 1888.;
    let im = c.get_image("vagg-gul.png").expect("väggen");
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    let (i0, i1) = (((cx - 960. / z) / W).floor() as i32, ((cx + 960. / z) / W).floor() as i32);
    let j1 = ((-70. - (cy - 540. / z)) / H).ceil().max(1.) as i32;
    let mut l: Vec<S<'a>> = vec![];
    for i in i0..=i1 { for j in (1..=j1).rev() { l.push(svgr!(<image href={im.href()} x={i as f64 * W} y={-70. - j as f64 * H} width={w} height={h} />)); } }
    let st = c.get_image("streck-gul.png").expect("strecket");
    for i in i0..=i1 { l.push(svgr!(<image href={st.href()} x={i as f64 * W} y="-128" width={st.metadata.width as f64} height={st.metadata.height as f64} />)); }
    svgr!(<g>{l}</g>)
}
/// duken på golvet (en randig oval) med ett underlägg framför varje djur, och djurens skuggor
fn duken<'a>(platser: usize) -> S<'a> {
    let rander: Vec<S<'a>> = (-9..=9).map(|i| svgr!(<rect x={i as f64 * 140. - 35.} y="-60" width="70" height="420" fill="#F3A68F" opacity="0.75" />)).collect();
    let under: Vec<S<'a>> = [Rav, Gris, Alg].iter().take(platser).enumerate().map(|(i, d)| svgr!(<g><rect x={X[i] - 205.} y="112" width="410" height="128" rx="34" fill={d.tal().3} />
        <rect x={X[i] - 190.} y="124" width="380" height="104" rx="26" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity="0.6" /></g>)).collect();
    svgr!(<g><clipPath id="duk"><ellipse cx="0" cy="150" rx="1290" ry="186" /></clipPath>
        <g filter="url(#rugg)"><ellipse cx="0" cy="158" rx="1294" ry="188" fill="#000" opacity="0.07" /><ellipse cx="0" cy="150" rx="1290" ry="186" fill="#FFF6E4" />
            <g clip-path="url(#duk)">{rander}</g>{under}</g></g>)
}

// ---- uppifrån ----
fn underlagg<'a>(x: f64, w: f64, h: f64, farg: &'static str) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><rect x={x - w / 2.} y={UY - h / 2. + 7.} width={w} height={h} rx="36" fill="#000" opacity="0.08" /><rect x={x - w / 2.} y={UY - h / 2.} width={w} height={h} rx="36" fill={farg} />
        <rect x={x - w / 2. + 16.} y={UY - h / 2. + 16.} width={w - 32.} height={h - 32.} rx="24" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity="0.6" /></g>)
}
/// fatet uppifrån: ett brett ovalt fat
fn fat_ovan<'a>(x: f64, y: f64) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><ellipse cx={x} cy={y + 6.} rx="348" ry="100" fill="#000" opacity="0.1" /><ellipse cx={x} cy={y} rx="348" ry="100" fill="#fff" /><ellipse cx={x} cy={y} rx="340" ry="92" fill="#8EC3E6" />
        <ellipse cx={x} cy={y} rx="322" ry="78" fill="#FFF4E2" /></g>)
}
fn tallrik_ovan<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><circle cx={x} cy={y + 6.} r={r + 8.} fill="#000" opacity="0.1" /><circle cx={x} cy={y} r={r + 8.} fill="#fff" /><circle cx={x} cy={y} r={r} fill="#8EC3E6" />
        <circle cx={x} cy={y} r={r * 0.87} fill="#FFF4E2" /><circle cx={x} cy={y} r={r * 0.56} fill="none" stroke="#EFE2C8" stroke-width="4" /></g>)
}
/// platsen där en tallrik fattas: en svag siluett
fn tallrik_sil<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><circle cx={x} cy={y} r={r} fill="#FFF4E2" opacity="0.45" /><circle cx={x} cy={y} r={r * 0.93} fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 16" stroke-linecap="round" opacity="0.8" /></g>)
}
fn mugg_ovan<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    let ora = |extra: f64, farg: &'static str| svgr!(<rect x={x + r * 0.7 - extra} y={y - r * 0.27 - extra} width={r * 0.85 + 2. * extra} height={r * 0.54 + 2. * extra} rx={r * 0.22 + extra} fill={farg} />);
    svgr!(<g filter="url(#rugg)"><circle cx={x} cy={y + 5.} r={r + 7.} fill="#000" opacity="0.1" />{ora(7., "#fff")}<circle cx={x} cy={y} r={r + 7.} fill="#fff" />{ora(0., "#EE6F57")}
        <circle cx={x} cy={y} r={r} fill="#EE6F57" /><circle cx={x} cy={y} r={r * 0.74} fill="#D9573F" /><circle cx={x - r * 0.12} cy={y + r * 0.1} r={r * 0.6} fill="#F6E7D0" /></g>)
}
fn bulle_ovan<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, w: f64) -> S<'a> { sak(c, id, "kanelbulle-v3.png", [403., 398.], [x, y], w / 807., 0., 1.) }
/// djurets ansikte i en rund bricka; vick: brickan lutar och har små streck på var sida (den som blev utan)
fn bricka<'a>(c: C<'_, 'a, '_>, r: &[Rigg; 3], i: usize, x: f64, vk: f64, t: f64) -> S<'a> {
    let (rad, vick) = (86., vk > 0.5);
    let inne = if i == 3 { fageln(c, x + 4., BY + 52., 0.19, 0., 0., 0., 0.) } else {
        let d = [Rav, Gris, Alg][i]; let (s0, fot, [hx, hy], _) = d.tal(); let k = 0.34 / s0;
        let q = Fig { f: r[i].uttryck(if vick { "ledsen" } else { "glad" }), p: r[i].pose0(), x: x - (hx - 512.) * 0.34, y: BY - (hy - fot) * 0.34 };
        djur(c, d, &q, k, 1., 0.) };
    let farg = if i == 3 { FAGELFARG } else { [Rav, Gris, Alg][i].tal().3 };
    let (id, url) = (format!("bricka{i}"), format!("url(#bricka{i})"));
    let streck = if vick { svgr!(<path d={format!("M{} {} q-14 22 0 44 M{} {} q-12 30 0 60 M{} {} q14 22 0 44 M{} {} q12 30 0 60", x - 106., BY - 22., x - 126., BY - 30., x + 106., BY - 22., x + 126., BY - 30.)}
        fill="none" stroke="#8A6A3A" stroke-width="6" stroke-linecap="round" opacity="0.75" />) } else { Svgr::empty() };
    svgr!(<g>{streck}<g transform={format!("rotate({:.2} {x} {BY})", -7. * vk * (2. * PI * 1.4 * t).sin())}><clipPath id={id}><circle cx={x} cy={BY} r={rad} /></clipPath>
        <circle cx={x} cy={BY + 5.} r={rad + 8.} fill="#000" opacity="0.1" /><circle cx={x} cy={BY} r={rad + 8.} fill="#fff" /><circle cx={x} cy={BY} r={rad} fill={farg} />
        <g clip-path={url}>{inne}</g></g></g>)
}
/// kritans streck från a till b, ritat till k (kritan_ritar::bana, samma vaxlinje som i alla filmer); o: hur mycket som syns. Ger också spetsen
fn streck<'a>(id: &str, a: [f64; 2], b: [f64; 2], k: f64, t: f64, o: f64) -> (S<'a>, [f64; 2]) {
    if k <= 0. || o <= 0. { return (Svgr::empty(), a); }
    let d = format!("M{:.1} {:.1} Q{:.1} {:.1} {:.1} {:.1}", a[0], a[1], (a[0] + b[0]) / 2. + 9., (a[1] + b[1]) / 2., b[0], b[1]);
    let (m, ruta) = kritan_ritar::mat(&[d]);
    let rb = kritan_ritar::bana(id, &m, ruta, "#5B3A29", k.min(1.), t, 9.);
    (svgr!(<g opacity={o}>{rb.html}</g>), rb.spets)
}
/// Kritan: in före första draget, i spetsen medan den ritar, glider till nästa och flyger ut. drag: (från t, till t, start, slut, spetsen nu)
fn kritan<'a>(c: C<'_, 'a, '_>, t: f64, drag: &[(f64, f64, [f64; 2], [f64; 2], [f64; 2])], ute: [f64; 2], sk: f64) -> S<'a> {
    let (Some(f), Some(l)) = (drag.first(), drag.last()) else { return Svgr::empty() };
    if t < f.0 - 0.7 || t > l.1 + 0.9 { return Svgr::empty(); }
    let mut p = mix2(ute, f.2, ut(t, f.0 - 0.7, f.0));
    for (i, d) in drag.iter().enumerate() {
        if t >= d.0 && t <= d.1 { p = d.4; }
        else if t > d.1 { p = match drag.get(i + 1) { Some(n) => mix2(d.3, n.2, ut(t, d.1, n.0)), None => mix2(d.3, ute, ut(t, d.1 + 0.15, d.1 + 0.9)) }; }
    }
    kritan_ritar::krita_bild(c, p[0], p[1], 125., sk)
}
/// siffermärket: landar på t0 och är borta på t1
fn marke<'a>(t: f64, n: u8, x: f64, y: f64, d: f64, tilt: f64, t0: f64, t1: f64) -> S<'a> { klistermarke::klistermarke(t, &Marke { x, y, d, t0, t1, siffra: n, tilt, rit_fran: 0. }) }
/// det vända märket i gisspausen
fn fraga<'a>(t: f64, x: f64, y: f64, d: f64, t0: f64, t1: f64) -> S<'a> {
    if t < t0 + 0.25 || t > t1 - 0.15 { return klistermarke::skiva(t, x, y, d, t0, t1, "#F6DC94", 4., false); }
    svgr!(<g>{klistermarke::skiva(t, x, y, d, t0, t1, "#F6DC94", 4., false)}
        <text x={x} y={y + d * 0.2} text-anchor="middle" font-family="Fredoka" font-weight="600" font-size={d * 0.58} fill="#6B3F1D" transform={format!("rotate(4 {x} {y})")}>{"?"}</text></g>)
}
const ALLTID: (f64, f64) = (-10., 1e6);

// ---- filmen i tid ----
/// Slagen ur manuset i ordning: (namn, längd i s). Tiderna räknas om ur rösten vid grind 4.
const SLAG: &[(&str, f64)] = &[
    ("a1", 4.5), ("a2", 5.5), ("a3", 6.0), ("a4", 8.5),
    ("1a", 5.0), ("1b", 3.5), ("1c", 4.0), ("1d", 2.5), ("1e", 8.7), ("1q", 7.0), ("1r", 10.5), ("1x", 8.4), ("1y", 5.8), ("1z", 7.5), ("1f", 4.0),
    ("2a", 7.0), ("2b", 3.0), ("2c", 5.0), ("2d", 2.5), ("2e", 7.0), ("2q", 6.0), ("2r", 11.5), ("2f", 4.0),
    ("3a", 5.5), ("3b", 3.0), ("3c", 4.5), ("3d", 2.5), ("3q", 7.5), ("3r", 14.0),
    ("v1", 5.8), ("v2", 4.5), ("v3", 7.0), ("v4", 7.2), ("v5", 7.8), ("v6", 8.5), ("v7", 7.6),
    ("s1", 11.0), ("s2", 8.0), ("h1", 8.2),
];
/// Malins repliker som textremsa: (slag, s in i slaget, texten). Rörelsen först, repliken 0,4–0,8 s efter.
const TEXT: &[(&str, f64, &str)] = &[
    ("a1", 2.2, "Hej, älgen!"), ("a2", 3.75, "Hej, räven! Hej, grisen!"), ("a3", 2.0, "Nu blir det fika!"), ("a3", 4.0, "Älgen ska duka."),
    ("a4", 0.4, "Hur många ska fika?"), ("a4", 3.0, "Ett."), ("a4", 4.0, "Två."), ("a4", 5.0, "Tre."), ("a4", 6.4, "Tre djur!"),
    ("1a", 3.3, "Vad hämtar älgen?"), ("1c", 2.2, "Tallrikar!"), ("1e", 2.5, "En tallrik till räven."), ("1e", 4.6, "En tallrik till grisen."),
    ("1q", 0.6, "Tre djur. Räcker tallrikarna?"),
    ("1r", 0.5, "Ett."), ("1r", 1.5, "Två."), ("1r", 2.9, "Två tallrikar."), ("1r", 7.8, "Nej! Det räcker inte."),
    ("1x", 1.4, "Oj! Älgen har ingen tallrik."), ("1x", 5.6, "Älgen glömde sig själv!"),
    ("1y", 4.3, "En tallrik till!"), ("1z", 3.0, "Tre djur. Tre tallrikar."), ("1z", 5.4, "Lika många!"),
    ("2a", 0.6, "Räven, grisen … och älgen!"), ("2a", 4.6, "Vad hämtar älgen nu?"), ("2c", 2.4, "Muggar! På hornen!"),
    ("2q", 0.6, "Räcker muggarna?"), ("2r", 0.5, "Ett."), ("2r", 1.3, "Två."), ("2r", 2.1, "Tre."), ("2r", 3.4, "Tre muggar!"), ("2r", 9.4, "Ja! En till var och en!"),
    ("3a", 1.0, "Mmm. Vad luktar så gott?"), ("3c", 2.6, "Bullar!"), ("3q", 0.6, "Räcker bullarna?"),
    ("3r", 0.5, "Ett."), ("3r", 1.3, "Två."), ("3r", 2.1, "Tre."), ("3r", 2.9, "Fyra."), ("3r", 4.2, "Fyra bullar!"), ("3r", 9.7, "Ja! En till var och en!"), ("3r", 11.8, "Och en över!"),
    ("v1", 1.7, "Vem ska ha den sista bullen?"), ("v2", 1.7, "En liten fågel!"), ("v3", 1.7, "Fågeln har ingen bulle."), ("v3", 4.3, "Fågeln blir lite ledsen."),
    ("v4", 4.5, "Älgen ger bullen till fågeln."), ("v5", 2.6, "Kritan ritar en plats till fågeln."), ("v5", 6.2, "Tack, kritan!"),
    ("v6", 3.0, "Fyra bullar. Fyra som fikar."), ("v6", 5.8, "Lika många!"), ("v7", 2.7, "Mums!"),
    ("s1", 1.0, "En gång till!"), ("s1", 4.0, "Tre tallrikar."), ("s1", 5.6, "Tre muggar."), ("s1", 7.2, "Fyra bullar."), ("s2", 0.4, "Var är det fyra?"), ("s2", 4.8, "Där! Fyra bullar."),
    ("h1", 0.8, "Hej då, älgen!"), ("h1", 2.6, "Hej då, räven och grisen!"), ("h1", 5.5, "Hej då, lilla fågeln!"),
];
/// Ljuden ur ljudbanken (assets/ljud/effekter/): (slag, s, fil, volym, längd i s eller 0 för hela).
/// Ett djurljud i taget, och aldrig under Malins replik: `python3 ljudkrock.py` skriver ut de ljud som krockar
const LJUDEN: &[(&str, f64, &str, f32, f64)] = &[
    ("a2", 2.1, "noff-glad/noff-glad-2", 0.35, 0.), ("a2", 3.0, "rav-gullig/rav-gullig-1", 0.35, 0.),
    ("1b", 0.4, "skrammel/skrammel-1", 0.3, 2.2), ("1b", 1.6, "glas-klirr/glas-klirr-1", 0.25, 0.),
    ("1e", 2.0, "mugg-klink/mugg-klink-1", 0.35, 0.), ("1e", 4.1, "mugg-klink/mugg-klink-2", 0.35, 0.),
    ("1r", 4.2, "krita-ritar/krita-ritar-1", 0.3, 1.2), ("1r", 5.8, "krita-ritar/krita-ritar-2", 0.3, 1.2),
    ("1y", 1.5, "glas-klirr/glas-klirr-1", 0.25, 0.), ("1y", 3.9, "mugg-klink/mugg-klink-1", 0.35, 0.), ("1z", 0.6, "krita-ritar/krita-ritar-3", 0.3, 1.2),
    ("2b", 0.3, "skrammel/skrammel-2", 0.3, 1.2), ("2b", 1.3, "mugg-klink/mugg-klink-3", 0.3, 0.), ("2b", 1.7, "mugg-klink/mugg-klink-4", 0.3, 0.), ("2b", 2.1, "mugg-klink/mugg-klink-3", 0.3, 0.),
    ("2c", 1.0, "mugg-klink/mugg-klink-4", 0.2, 0.), ("2c", 1.9, "mugg-klink/mugg-klink-3", 0.2, 0.), ("2c", 2.8, "mugg-klink/mugg-klink-4", 0.2, 0.),
    ("2e", 1.45, "mugg-klink/mugg-klink-1", 0.35, 0.), ("2e", 2.92, "mugg-klink/mugg-klink-2", 0.35, 0.), ("2e", 4.65, "mugg-klink/mugg-klink-1", 0.35, 0.),
    ("2e", 5.3, "noff-glad/noff-glad-1", 0.3, 0.),
    ("2r", 5.0, "krita-ritar/krita-ritar-1", 0.3, 0.7), ("2r", 6.4, "krita-ritar/krita-ritar-2", 0.3, 0.7), ("2r", 7.8, "krita-ritar/krita-ritar-3", 0.3, 0.7),
    ("3a", 0.3, "nos/nos-1", 0.35, 0.6), ("3b", 0.4, "nos/nos-1", 0.3, 0.), ("3b", 1.5, "skrammel/skrammel-1", 0.3, 1.4),
    ("3r", 6.45, "krita-ritar/krita-ritar-1", 0.3, 0.55), ("3r", 7.7, "krita-ritar/krita-ritar-2", 0.3, 0.55), ("3r", 8.95, "krita-ritar/krita-ritar-3", 0.3, 0.55),
    ("v2", 0.3, "fagel-pip/fagel-pip-1", 0.35, 0.), ("v3", 0.5, "fagel-ledsen/fagel-ledsen-1", 0.35, 0.), ("v4", 4.0, "fagel-pip/fagel-pip-2", 0.3, 0.),
    ("v5", 0.6, "krita-ritar/krita-ritar-4", 0.3, 1.6), ("v5", 5.6, "fagel-pip/fagel-pip-3", 0.35, 0.), ("v6", 0.6, "krita-ritar/krita-ritar-1", 0.3, 1.2),
    ("v7", 1.3, "noff-mums/noff-mums-1", 0.3, 0.), ("v7", 7.0, "fagel-pip/fagel-pip-2", 0.3, 0.), ("h1", 4.8, "fagel-pip/fagel-pip-1", 0.3, 0.),
];
/// älgens ljud, som i ABC väska B (fniss, ooh, mmm, bett). `gasp-1` och `gasp-2` i ljudbanken är tysta filer och `fniss-1`–`3` är platshållare:
/// älgen har inget ljud när den blir förvånad i 1x (Malin säger "Oj!"), och fnisset är `fniss-6` och `fniss-8`
const ALGEN: &[(&str, f64, &str, f32, f64)] = &[
    ("a3", 1.0, "ooh/ooh-1", 0.18, 0.9), ("1x", 4.3, "fniss/fniss-6", 0.4, 0.),
    ("v1", 0.3, "ooh/ooh-2", 0.18, 0.9), ("v4", 1.7, "fniss/fniss-8", 0.4, 0.),
    ("v7", 0.95, "bett-saftigt/bett-saftigt-1", 0.45, 0.), ("v7", 3.45, "bett-saftigt/bett-saftigt-1", 0.45, 0.), ("v7", 4.0, "mmm/mmm-3", 0.6, 0.),
];
/// stegen när någon går eller springer: (slag, från, till, s mellan stegen)
const STEG: &[(&str, f64, f64, f64)] = &[
    ("a1", 0.3, 1.7, 0.28), ("a2", 0.3, 2.5, 0.3), ("1a", 2.9, 4.2, 0.28), ("1c", 0.3, 1.6, 0.28), ("1e", 4.6, 5.4, 0.3), ("1y", 0.1, 1.1, 0.28), ("1y", 2.0, 3.0, 0.28), ("1y", 4.4, 5.2, 0.3),
    ("2a", 4.4, 5.7, 0.28), ("2c", 0.4, 3.4, 0.45), ("3a", 3.6, 4.9, 0.28), ("3c", 0.3, 2.0, 0.3),
];
/// effekterna i LJUDEN är satta mot en svag musik: allt höjs lika mycket, till nivåerna i ABC väska B (musik 0,24, effekter 0,5–0,8)
const FX: f32 = 1.6;
const MUSIK: (&str, f32) = ("assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a", 0.2);

fn ix(namn: &str) -> usize { SLAG.iter().position(|s| s.0 == namn).unwrap_or_else(|| panic!("slaget {namn} finns inte")) }
/// när slaget börjar, plus s
fn at(namn: &str, s: f64) -> f64 { SLAG[..ix(namn)].iter().map(|s| s.1).sum::<f64>() + s }
fn langd() -> f64 { SLAG.iter().map(|s| s.1).sum() }
/// slaget på tiden t och hur långt in i det
fn slag(t: f64) -> (usize, f64) {
    let mut t0 = 0.;
    for (i, s) in SLAG.iter().enumerate() { if t < t0 + s.1 || i + 1 == SLAG.len() { return (i, t - t0); } t0 += s.1; }
    unreachable!()
}

/// Saken sjunker från a ner på duken vid x = ner (första 30 %) och glider sedan längs duken till b: den går aldrig framför någons kropp
fn glid(a: [f64; 2], ner: f64, b: [f64; 2], k: f64) -> [f64; 2] {
    let (f, g) = (ut(k, 0., 0.3), 1. - (1. - lin(k, 0.3, 1.)).powi(2));
    [mix(mix(a[0], ner, f), b[0], g), mix(a[1], b[1], f) - 60. * (PI * lin(k, 0., 0.3)).sin()]
}
/// Muggen i 2e: glider längs hornen ut över spetsen (till k1), faller rakt ner utanför älgen till duken (till k2) och glider längs duken till b
fn av_hornet(a: [f64; 2], spets: f64, b: [f64; 2], k: f64, [k1, k2]: [f64; 2]) -> [f64; 2] {
    let fall = lin(k, k1, k2);
    [mix(mix(a[0], spets, ut(k, 0., k1)), b[0], 1. - (1. - lin(k, k2, 1.)).powi(2)), mix(a[1] - 24. * (PI * lin(k, 0., k1)).sin(), b[1], fall * fall)]
}
/// hur mycket älgen trycker ihop sig när den bugar i 2e (delen av sin höjd)
const BUG: f64 = 0.15;
/// när djuren äter i v7: klövarna framför magen (riggens pose "magen" med klapp), bullens mitt i riggen och lyftet mot munnen vid ett bett
const KLAPP: f64 = 132.;
const MAGE: f64 = 700.;
const BETT: f64 = 115.;
/// muggarna på älgen (två på hornen, en på huvudet): riggens punkt och muggens lutning
const HORN: [(f64, f64, f64); 3] = [(292., 262., -16.), (512., 238., 3.), (724., 262., 16.)];
/// muggarnas rad på duken i 2e, mellan grisen och älgen, innan de har fått sin plats. De faller i luckan mellan grisens och älgens tassar (älgen står BAR till höger om sin plats)
const RAD: [f64; 3] = [220., 370., 520.];

enum Bak { Rum([f64; 3]), Duk, Papper }
/// från sidan: kameran, de tre (None = inte i bild), det som ligger dukat och lagren bakom och framför djuren
struct Sida<'a> { kam: [f64; 3], fig: [Option<Fig>; 3], lagt: [usize; 3], bulle_w: f64, fat: Option<usize>, plats4: f64, fagel: Option<S<'a>>, fbulle: f64, bak: Vec<S<'a>>, fram: Vec<S<'a>>, skarm: Vec<S<'a>> }

struct Film { r: [Rigg; 3], ljud: Vec<Ljud>, text: Vec<(f64, f64, &'static str)> }
impl Film {
    fn new() -> Self {
        let r = [v2::rigg("raven-rut").expect("rävens rigg"), v2::rigg("grisen-greta").expect("grisens rigg"), Rigg::ella()];
        let mut ljud: Vec<Ljud> = LJUDEN.iter().chain(ALGEN).map(|(n, s, fil, vol, l)| { let t0 = at(n, *s) as f32;
            Ljud { namn: format!("{}.m4a", fil.rsplit('/').next().unwrap()), fil: format!("assets/ljud/effekter/{fil}.m4a"), t0, t1: (*l > 0.).then(|| t0 + *l as f32), vol: *vol * FX, fin: 0.02, fut: if *l > 0. { 0.2 } else { 0. } } }).collect();
        let mut k = 0;
        for (n, a, b, d) in STEG { let mut u = *a; while u < *b { k += 1; let nr = 1 + k % 4;
            ljud.push(Ljud { namn: format!("steg-{nr}.m4a"), fil: format!("assets/ljud/effekter/steg/steg-{nr}.m4a"), t0: at(n, u) as f32, t1: None, vol: 0.4, fin: 0.01, fut: 0. }); u += d; } }
        ljud.push(Ljud { namn: "musik.m4a".into(), fil: MUSIK.0.into(), t0: 0., t1: Some(langd() as f32), vol: MUSIK.1, fin: 0.5, fut: 2. });
        // remsan står kvar 0,6 s + 0,07 s per tecken, eller tills nästa replik
        let start: Vec<f64> = TEXT.iter().map(|(n, s, _)| at(n, *s)).collect();
        let text = TEXT.iter().enumerate().map(|(i, (_, _, x))| (start[i], (start[i] + 0.6 + 0.07 * x.chars().count() as f64).min(*start.get(i + 1).unwrap_or(&1e9) - 0.05), *x)).collect();
        Film { r, ljud, text }
    }
    fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "matte125") }

    /// står och lever: uttrycket, blicken, andningen och blinkningen
    fn sta(&self, d: Djur, min: &str, titt: [f64; 2], t: f64) -> Fig {
        let (i, r) = (d as usize, &self.r[d as usize]);
        let mut f = r.blinka(&r.uttryck(min), t + 0.7 * i as f64); f.titt = titt;
        let p = liv(&f, &r.pose0(), t + 1.1 * i as f64);
        Fig { f, p, x: X[i], y: 0. }
    }
    fn bl(&self, d: Djur, f: &Ansikte, min: &str, k: f64) -> Ansikte { let r = &self.r[d as usize]; let titt = f.titt; Ansikte { titt, ..r.blanda(f, &r.uttryck(min), k) } }
    fn bp(&self, d: Djur, p: &Pose, pose: &str, k: f64) -> Pose { let r = &self.r[d as usize]; r.blanda_pose(p, &r.pose(pose), k) }
    /// går från x0 till x1 mellan s0 och s1; före står den som q på x0, efter på x1. fart: stegen per s, rikt: 1 vänd i färdriktningen, 0 rakt fram
    #[allow(clippy::too_many_arguments)]
    fn ga(&self, q: Fig, d: Djur, x0: f64, x1: f64, s: f64, s0: f64, s1: f64, fart: f64, rikt: f64) -> Fig {
        if s <= s0 { return Fig { x: x0, ..q }; }
        if s >= s1 { return Fig { x: x1, ..q }; }
        let u = (s - s0) / (s1 - s0);
        let amp = (u.min(1. - u) * 6.).min(1.);
        let (f, p) = self.r[d as usize].steg((s - s0) * fart, amp, rikt * (x1 - x0).signum(), 0., &StegTal { luta: 4., boj: false });
        Fig { f, p, x: mix(x0, x1, mjuk(u)), y: 0. }
    }
    /// en färdig rörelse ur rigg-motorn (dansa, mumsa); utan den står figuren glad
    fn ror(&self, d: Djur, namn: &str, s: f64, t: f64) -> Fig {
        let i = d as usize;
        match Ror::ny(&self.r[i], MAPP[i]).motor(namn, s) { Some((f, p)) => Fig { f, p, x: X[i], y: 0. }, None => self.sta(d, "jatteglad", [0., 0.], t) }
    }
    /// älgen med vänster arm högt (bär något, k 0–1) och handens punkt i världen
    fn bar(&self, mut q: Fig, k: f64) -> (Fig, [f64; 2]) {
        let ra = &self.r[2];
        if k > 0. { (q.f, q.p) = ra.satt(&q.f, &q.p, 0, 52., k); }
        let h = ra.tass(0, 52.);
        let p = [q.x + h[0] - 512. - 95., h[1] - ella::FOTTER - 16. + q.p.lyft];
        (q, p)
    }

    /// klövarna om bullen framför magen (ta 0–1, riggens pose "magen"), flyttade dy riggpx (uppåt negativt, -BETT är vid munnen). Ger också bullens botten i världen
    fn haller(&self, d: Djur, mut q: Fig, ta: f64, dy: f64, w: f64) -> (Fig, [f64; 2]) {
        let (s0, fot, ..) = d.tal();
        q.p = self.bp(d, &q.p, "magen", ta); q.p.klapp = (KLAPP + (BULLE - w) / 2.) * ta; q.p.arm_y = dy;
        let hand = [q.x, (MAGE + dy - fot) * s0 * (1. + q.p.strack.min(0.)) + q.p.lyft];
        (q, hand)
    }

    /// Bilden från sidan i slaget `namn`, s in i det (t = filmens tid)
    fn sida<'a>(&self, c: C<'_, 'a, '_>, namn: &str, s: f64, t: f64) -> (Bak, Vec<S<'a>>, Vec<S<'a>>) {
        let i = ix(namn); let ef = |n: &str| i > ix(n);
        let ra = &self.r[2];
        let sta = |d: Djur, min: &str, titt: [f64; 2]| self.sta(d, min, titt, t);
        let horn = |e: &Fig| [e.x + 214., (176. - ella::FOTTER) * (1. + e.p.strack.min(0.)) + e.p.lyft];
        let mut sc = Sida { kam: HEL, fig: [Some(sta(Rav, "glad", [0., 0.])), Some(sta(Gris, "glad", [0., 0.])), Some(sta(Alg, "glad", [0., 0.]))],
            lagt: [if ef("1y") { 3 } else if ef("1e") { 2 } else { 0 }, if ef("2r") { 3 } else { 0 }, if ef("v7") { 0 } else if ef("3r") { 3 } else { 0 }],
            bulle_w: BULLE, fat: ef("3r").then_some(if ef("v4") { 0 } else { 1 }), plats4: if ef("v5") { 1. } else { 0. }, fagel: None, fbulle: if ef("v4") && !ef("v7") { BULLE } else { 0. },
            bak: vec![], fram: vec![], skarm: vec![] };
        // hörnets märke: de som fikar
        if ef("a4") { sc.skarm.push(marke(t, if ef("v6") { 4 } else { 3 }, 190., 175., 230., -5., ALLTID.0, ALLTID.1)); }
        let z = |sc: &Sida| sc.kam[2];
        match namn {
            "a1" => {   // älgen springer in från höger, bromsar och vinkar
                let mut e = self.ga(sta(Alg, "glad", [0., 0.]), Alg, 1950., X[2], s, 0.2, 1.7, 1.7, 1.);
                if s > 1.7 { let q = sta(Alg, "jatteglad", [0., 0.]); let (f, p) = ra.vinka(&q.f, &q.p, s - 1.9, stund(s, 1.9, 4.2, 0.3), 1); e = Fig { f, p, ..q }; }
                sc.fig = [None, None, Some(e)];
            }
            "a2" => {   // grisen och räven kommer in från vänster med var sitt lilla hopp (grisen först, så går ingen genom den andra)
                let mut b = self.ga(sta(Gris, "glad", [8., 0.]), Gris, -1950., X[1], s, 0.2, 1.9, 1.5, 1.); hopp(&mut b, s, 2.1, 60.);
                let mut a = self.ga(sta(Rav, "glad", [8., 0.]), Rav, -1950., X[0], s, 1.3, 2.5, 1.5, 1.); hopp(&mut a, s, 3.0, 60.);
                sc.fig = [Some(a), Some(b), Some(sta(Alg, "glad", [-10., 0.]))];
            }
            "a3" => {   // älgen ser på den tomma duken och blir jätteglad
                let mut e = sta(Alg, "glad", [0., 0.]); let ned = stund(s, 0.2, 1.3, 0.4);
                e.f.titt = [-6. * ned, 10. * ned]; e.f = self.bl(Alg, &e.f, "jatteglad", stund(s, 1.0, 5.2, 0.3)); hopp(&mut e, s, 1.1, 50.);
                sc.fig[2] = Some(e);
                let titt = [10. - 4. * ned, 9. * ned]; sc.fig[0] = Some(sta(Rav, "glad", titt)); sc.fig[1] = Some(sta(Gris, "glad", titt));
            }
            "a4" => {   // djuren hoppar på sitt ord, från vänster, och märket slås upp: 1, 2, 3
                for (n, d) in [Rav, Gris, Alg].into_iter().enumerate() {
                    let t0 = 3. + n as f64; let mut q = sta(d, "glad", [0., 0.]);
                    q.f = self.bl(d, &q.f, "jatteglad", stund(s, t0 - 0.1, t0 + 0.9, 0.2).max(stund(s, 6.3, 8.2, 0.3))); hopp(&mut q, s, t0, 70.); hopp(&mut q, s, 6.4 + 0.08 * n as f64, 45.);
                    sc.fig[n] = Some(q);
                }
                for (n, (t0, t1)) in [(3., 4.), (4., 5.), (5., 1e6)].into_iter().enumerate() { sc.skarm.push(marke(t, n as u8 + 1, 190., 175., 230., -5., at("a4", t0), at("a4", t1))); }
            }
            "1a" | "2a" => {   // älgen nickar mot räven, mot grisen (och i 2a mot sig själv), blir klurig och springer ut åt höger
                let egen = namn == "2a"; let (n1, n2, n3, ut0) = if egen { (0.5, 1.5, 3.0, 4.4) } else { (0.35, 1.35, 99., 2.9) };
                let mut e = sta(Alg, "glad", [0., 0.]);
                let (k1, k2, k3) = (stund(s, n1 - 0.2, n1 + 0.8, 0.25), stund(s, n2 - 0.2, n2 + 0.8, 0.25), stund(s, n3 - 0.6, n3 + 1., 0.25));
                e.f.titt = [-12. * k1 - 8. * k2, 2. * k2 + 12. * k3];
                for n0 in [n1, n2, n3] { (e.f, e.p) = ra.nicka(&e.f, &e.p, s - n0, 0.6, 1.); }
                e.f = self.bl(Alg, &e.f, "klurig", stund(s, ut0 - 0.9, ut0, 0.25));
                let e = self.ga(e, Alg, X[2], 1950., s, ut0, ut0 + 1.4, 1.7, 1.);
                sc.fig[2] = (s < ut0 + 1.4).then_some(e);
                let titt = [10. + 2. * ut(s, ut0, ut0 + 1.), 0.];
                sc.fig[0] = Some(sta(Rav, "glad", titt)); sc.fig[1] = Some(sta(Gris, "glad", titt));
            }
            "1b" | "2b" | "3b" => {   // räven och grisen ser efter älgen; det skramlar utanför bild (1b: de hoppar till, 3b: de sniffar)
                for (n, d) in [Rav, Gris].into_iter().enumerate() {
                    let mut q = sta(d, "nyfiken", if namn == "3b" { [6., -8.] } else { [12., 0.] });
                    if namn == "1b" { q.f = self.bl(d, &q.f, "overraskad", stund(s, 1.6, 2.9, 0.2)); hopp(&mut q, s, 1.7 + 0.1 * n as f64, 45.); }
                    if namn == "3b" { for n0 in [0.4, 0.95] { (q.f, q.p) = self.r[n].nicka(&q.f, &q.p, s - n0 - 0.15 * n as f64, 0.45, 1.); } }
                    sc.fig[n] = Some(q);
                }
                sc.fig[2] = None;
            }
            "1c" | "1d" => {   // älgen springer in med två tallrikar i en stapel högt i handen, bromsar, stapeln svajar; 1d: närbild
                let u = if namn == "1d" { 4. + s } else { s };
                let e = self.ga(sta(Alg, "mallig", [-6., 0.]), Alg, 1950., X[2] + BAR, u, 0.2, 1.6, 1.7, 1.);
                let (e, h) = self.bar(e, 1.);
                let v = if u < 1.6 { 3. * (9. * u).sin() } else { 9. * (7. * (u - 1.6)).sin() * (-1.1 * (u - 1.6)).exp() };
                if namn == "1d" { sc.kam = [h[0] + 350., h[1] - 40., 1.6]; }   // tallrikarna och hela älgens ansikte
                let zz = z(&sc);
                sc.fram.push(svgr!(<g transform={format!("rotate({v:.2} {:.1} {:.1})", h[0], h[1])}>{tallrik(c, "s1", h[0] - 6., h[1], 0., zz)}{tallrik(c, "s2", h[0] + 5., h[1] - 34., 0., zz)}</g>));
                let titt = [10., -3.];
                sc.fig = [Some(sta(Rav, "nyfiken", titt)), Some(sta(Gris, "nyfiken", titt)), Some(e)];
            }
            "1e" => {   // tallrikarna landar på var sitt underlägg, klink, klink; älgen kliver fram till sin plats och står mallig och nöjd
                let st = ut(s, 5.6, 6.0);
                let mut e = sta(Alg, "glad", [-8., 4.]); e.f = self.bl(Alg, &e.f, "mallig", st); e.p = self.bp(Alg, &e.p, "stolt", st);
                let e = self.ga(e, Alg, X[2] + BAR, X[2], s, 4.6, 5.4, 1.5, 1.);
                let (e, h) = self.bar(e, 1. - ut(s, 4.1, 4.5));
                // tallriken lämnar handen, sjunker ner på duken bredvid älgen och glider längs duken fram till sitt underlägg
                let flyg = |a: [f64; 2], b: [f64; 2], k: f64| glid(a, a[0] - 40., b, k);
                let pa = flyg([h[0] + 5., h[1] - 34.], [X[0] - 30., 226.], lin(s, 0.6, 2.0));
                let pb = flyg([h[0] - 6., h[1]], [X[1] - 30., 226.], lin(s, 2.9, 4.1));
                sc.fram.push(tallrik(c, "s1", pb[0], pb[1], 0., HEL[2])); sc.fram.push(tallrik(c, "s2", pa[0], pa[1], 0., HEL[2]));
                let mut a = sta(Rav, "glad", [8., 2.]); a.f = self.bl(Rav, &a.f, "jatteglad", stund(s, 2.0, 3.5, 0.2)); hopp(&mut a, s, 2.1, 55.);
                let mut b = sta(Gris, "glad", [8., 2.]); b.f = self.bl(Gris, &b.f, "jatteglad", stund(s, 4.1, 5.6, 0.2)); hopp(&mut b, s, 4.2, 55.);
                sc.fig = [Some(a), Some(b), Some(e)];
            }
            "1x" => {   // halvnära på älgen och det tomma underlägget: älgen ser ner på det, blir förvånad, ser upp i kameran och fnissar. Grisen ser också
                sc.kam = NARA;
                let mut e = sta(Alg, "glad", [0., 0.]); let ner = stund(s, 0.2, 4.0, 0.4);
                e.f.titt = [0., 13. * ner];
                e.f = self.bl(Alg, &e.f, "overraskad", stund(s, 1.0, 4.4, 0.3)); e.f = self.bl(Alg, &e.f, "fnissig", ut(s, 4.2, 4.6));
                if s > 4.4 { e.p.lyft -= 9. * (2. * PI * 2.6 * (s - 4.4)).sin().abs() * (1. - ut(s, 6.2, 7.2)); }
                let mut b = sta(Gris, "glad", mix2([10., 0.], [11., 9.], stund(s, 0.6, 4.2, 0.4))); b.f = self.bl(Gris, &b.f, "overraskad", stund(s, 1.3, 4.4, 0.3));
                sc.fig[1] = Some(b); sc.fig[2] = Some(e); sc.skarm.clear();
            }
            "1y" => {   // älgen springer ut, ett klirr, och är tillbaka direkt med en tallrik. Klink på det blå underlägget, och älgen kliver fram till sin plats
                let q = sta(Alg, "glad", [0., 0.]);
                let e = if s < 1.5 { self.ga(q, Alg, X[2], 1950., s, 0.1, 1.2, 1.7, 1.) } else if s < 4.3 { self.ga(q, Alg, 1950., X[2] + BAR, s, 1.9, 3.0, 1.7, 1.) } else { self.ga(q, Alg, X[2] + BAR, X[2], s, 4.4, 5.2, 1.5, 1.) };
                let (e, h) = self.bar(e, if s < 1.5 { 0. } else { 1. - ut(s, 3.9, 4.3) });
                if s >= 1.9 { let p = mix2(h, [X[2] - 30., 226.], ut(s, 3.3, 3.9)); sc.fram.push(tallrik(c, "s1", p[0], p[1], 0., HEL[2])); }
                sc.fig[2] = (!(1.2..1.9).contains(&s)).then_some(e);
                let titt = [10., 0.]; sc.fig[0] = Some(sta(Rav, "glad", titt)); sc.fig[1] = Some(sta(Gris, "glad", titt));
            }
            "1f" | "2f" => {   // älgens glada dans (2f: räven och grisen hoppar med)
                sc.fig[2] = Some(self.ror(Alg, "dansa", s, t));
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "jatteglad", [8., 0.]);
                    if namn == "2f" { for h0 in [0.5, 1.6, 2.7] { hopp(&mut q, s, h0 + 0.25 * n as f64, 55.); } }
                    sc.fig[n] = Some(q); }
            }
            "2c" | "2d" | "2e" => {   // älgen kommer in sakta och rak i ryggen med tre muggar och stannar till höger om sin plats; 2d: närbild; 2e: halvnära, den bugar och muggarna glider av en i taget
                let u = if namn == "2d" { 5. + s } else if namn == "2e" { 7.5 + s } else { s };
                let mut e = self.ga(sta(Alg, "stolt", [-6., -4.]), Alg, 1950., X[2] + BAR, u, 0.2, 3.4, 1.1, 0.);
                if namn == "2e" { let bug = stund(s, 0.3, 5.6, 0.6); e.p = self.bp(Alg, &e.p, "ner", bug); e.p.strack -= BUG * bug; e.p.bred += 0.05 * bug; e.f.titt = [-6., -4. + 16. * bug]; sc.kam = NARA; }
                if namn == "2d" { sc.kam = [e.x, -700., 1.5]; }
                let (zz, sving) = (z(&sc), 6. * (7.5 * u).sin() * (1. - ut(u, 3.4, 4.6)));
                for (n, (hx, hy, v)) in HORN.into_iter().enumerate() {
                    let a = [e.x + (hx - 512.) * (1. + e.p.bred), (hy - ella::FOTTER) * (1. + e.p.strack) + e.p.lyft - 6. * e.p.upp];   // muggarna följer med ner i bugningen
                    // en i taget: längs hornen ut över vänster spets, rakt ner i luckan mellan grisen och älgen och längs duken till raden. Den som har längst väg på hornen får mest tid där
                    let (t0, d, del) = [(0.9, 1.1, [0.25, 0.5]), (2.2, 1.2, [0.35, 0.6]), (3.6, 1.4, [0.5, 0.75])][n];
                    let k = if namn == "2e" { lin(s, t0, t0 + d) } else { 0. };
                    let p = av_hornet(a, e.x - 450., [RAD[n], 305.], k, del);
                    sc.fram.push(mugg(c, &format!("h{n}"), p[0], p[1], (v + sving * [1., 0.5, 1.][n]) * (1. - k), zz));
                }
                for (n, d) in [Rav, Gris].into_iter().enumerate() {
                    let mut q = sta(d, "overraskad", [10., -9.]);
                    if namn == "2e" { q = sta(d, "glad", [10., 4.]); q.f = self.bl(d, &q.f, "jatteglad", ut(s, 5.2, 5.5)); hopp(&mut q, s, 5.3 + 0.2 * n as f64, 55.); }
                    sc.fig[n] = Some(q);
                }
                sc.fig[2] = Some(e);
            }
            "3a" => {   // älgen sniffar i luften, blundar, blir jätteglad och springer ut
                let mut e = sta(Alg, "nyfiken", [0., -8.]);
                for n0 in [0.3, 0.9] { (e.f, e.p) = ra.nicka(&e.f, &e.p, s - n0, 0.5, 1.); }
                e.f = self.bl(Alg, &e.f, "jatteglad", ut(s, 1.6, 2.0));
                let e = self.ga(e, Alg, X[2], 1950., s, 3.6, 5.0, 1.7, 1.);
                sc.fig[2] = (s < 5.).then_some(e);
                let titt = [10., -3.]; sc.fig[0] = Some(sta(Rav, "nyfiken", titt)); sc.fig[1] = Some(sta(Gris, "nyfiken", titt));
            }
            "3c" | "3d" => {   // älgen kommer in med ett fat bullar högt i handen, räven och grisen sträcker på sig; 3d: närbild på fatet
                let u = if namn == "3d" { 4.5 + s } else { s };
                let e = self.ga(sta(Alg, "jatteglad", [-6., 0.]), Alg, 1950., X[2] + BAR, u, 0.2, 2.0, 1.4, 1.);
                let (e, h) = self.bar(e, 1.);
                if namn == "3d" { sc.kam = [h[0] + 405., h[1] - 40., 1.5]; }   // fatet och hela älgens ansikte
                let zz = z(&sc);
                sc.fram.push(tallrik(c, "fat", h[0], h[1], 0., zz));
                for (n, dx) in [-105., -35., 35., 105.].into_iter().enumerate() { sc.fram.push(bulle(c, &format!("fb{n}"), h[0] + dx, h[1] - 20., 95., zz)); }
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "jatteglad", [10., -8.]); q.p = self.bp(d, &q.p, "strack", ut(u, 1.4, 1.9)); sc.fig[n] = Some(q); }
                sc.fig[2] = Some(e);
            }
            "v1" => {   // halvnära. Älgen ser på den sista bullen, in i kameran, och så hoppar bullen upp i klövarna: älgen lyfter den mot munnen och gapar …
                sc.kam = NARA;
                let (ser, kam, ta, lyft, gap) = (stund(s, 0.2, 1.6, 0.3).max(ut(s, 2.8, 3.1)), stund(s, 1.5, 2.9, 0.3), ut(s, 3.2, 3.8), ut(s, 4.1, 4.7), ut(s, 4.3, 4.8));
                let mut e = sta(Alg, "glad", [0., 0.]);
                e.f.titt = mix2([-11. * ser, 10. * ser], [0., 8.], ta); e.f = self.bl(Alg, &e.f, "busig", kam); e.f = self.bl(Alg, &e.f, "gapar", gap);
                let (e, h) = self.haller(Alg, e, ta, -BETT * lyft, BULLE);
                sc.fat = Some(if ta > 0. { 0 } else { 1 });
                if ta > 0. { let b = mix2([FAT[0], FAT[1] - 20.], h, ta); sc.fram.push(bulle(c, "sista", b[0], b[1] - 110. * (PI * ta).sin(), BULLE, NARA[2])); }
                sc.fig[2] = Some(e);
                // räven och grisen ser på bullen, följer den med blicken och gör stora ögon när älgen gapar
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "nyfiken", mix2([10., 7.], [10., -1.], ta)); q.f = self.bl(d, &q.f, "overraskad", gap); sc.fig[n] = Some(q); }
            }
            "v2" => {   // pip! En liten fågel landar på hornet. Älgen stannar mitt i gapet, ser upp och sänker bullen från munnen
                sc.kam = NARA;
                let (gap, upp) = (1. - ut(s, 0.6, 1.1), ut(s, 0.9, 1.3));
                let mut e = sta(Alg, "glad", [0., 0.]);
                e.f.titt = mix2([0., 8.], [7., -13.], ut(s, 0.5, 1.1)); e.f = self.bl(Alg, &e.f, "gapar", gap); e.f = self.bl(Alg, &e.f, "overraskad", 1. - gap); e.p.upp = 0.5 * upp;
                let (e, h) = self.haller(Alg, e, 1., -BETT * (1. - 0.7 * ut(s, 1.0, 1.6)), BULLE);
                sc.fat = Some(0); sc.fram.push(bulle(c, "sista", h[0], h[1], BULLE, NARA[2]));
                let k = lin(s, 0.3, 1.15); let hn = horn(&e);
                let p = [mix(1950., hn[0], 1. - (1. - k).powi(2)), mix(-1500., hn[1], k) - 140. * (PI * k).sin()];
                sc.fagel = Some(fageln(c, p[0], p[1], 0.2, 0., 0., if k < 1. { 1. } else { 0. }, t));
                let titt = mix2([10., -1.], [10., -9.], upp);
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "overraskad", titt); q.f = self.bl(d, &q.f, "nyfiken", ut(s, 1.6, 2.0)); sc.fig[n] = Some(q); }
                sc.fig[2] = Some(e);
            }
            "v3" => {   // närbild på fågeln på hornet och älgen med bullen i klövarna: fågeln ser på bullen och hänger med huvudet. Älgen ser på bullen och på fågeln
                let ser = stund(s, 3.0, 4.2, 0.4);
                let mut e = sta(Alg, "nyfiken", mix2([7., -13.], [0., 11.], ser)); e.p.upp = 0.5 * (1. - ser);
                let (e, h) = self.haller(Alg, e, 1., -0.3 * BETT, BULLE);
                sc.kam = [e.x + 280., -545., 1.5]; sc.fat = Some(0); sc.fram.push(bulle(c, "sista", h[0], h[1], BULLE, 1.5));
                let k = ut(s, 0.5, 1.4); let hn = horn(&e);
                sc.fagel = Some(fagel_min(c, hn[0], hn[1], 0.2, 14. * k, 0.3 * k, 0., t, k));
                sc.fig[2] = Some(e);
            }
            "v4" => {   // halvnära. Älgen ser på bullen, ser på fågeln och blir glad. Den böjer sig och lägger bullen på duken bredvid sig, och fågeln flyger ner till den
                sc.kam = NARA;
                let (pa_b, pa_f, glad, boj, slapp) = (stund(s, 0.2, 1.1, 0.25), stund(s, 0.9, 2.0, 0.25), ut(s, 1.6, 1.9), stund(s, 2.0, 3.5, 0.5), ut(s, 2.5, 3.1));
                let mut e = sta(Alg, "glad", [0., 0.]);
                e.f.titt = [7. * pa_f + 10. * ut(s, 2.0, 2.5), 10. * pa_b - 13. * pa_f + 9. * ut(s, 2.0, 2.5)]; e.p.upp = 0.5 * pa_f;
                e.f = self.bl(Alg, &e.f, "jatteglad", glad);
                e.p = self.bp(Alg, &e.p, "ner", boj); e.p.strack -= 0.1 * boj; e.p.bred += 0.03 * boj;
                let (e, h) = self.haller(Alg, e, 1. - ut(s, 3.0, 3.4), mix(-0.3 * BETT, 70., boj.max(ut(s, 2.0, 2.5))), BULLE);
                // bullen lämnar klövarna när älgen är längst ner och landar på duken till höger om älgen
                sc.fat = Some(0); sc.fbulle = if slapp >= 1. { BULLE } else { 0. };
                if slapp < 1. { let b = mix2(h, FBULLE, slapp); sc.fram.push(bulle(c, "sista", b[0], b[1] - 70. * (PI * slapp).sin(), BULLE, NARA[2])); }
                let k = lin(s, 3.2, 4.0); let hn = horn(&e);
                let p = [mix(hn[0], FAGEL[0], k), mix(hn[1], FAGEL[1], k * k) - 160. * (PI * k).sin() * (1. - k)];
                let led = 1. - ut(s, 1.6, 2.0);   // fortfarande ledsen tills älgen ler mot den
                sc.fagel = Some(fagel_min(c, p[0], p[1], mix(0.2, 0.17, k), 14. * led, 0.3 * led, if k > 0. && k < 1. { 1. } else { 0. }, t, led));
                sc.fig[2] = Some(e);
                // räven och grisen ser på fågeln där uppe, följer den ner och blir glada när den har fått bullen
                let titt = mix2([10., -9.], [10., 5.], ut(s, 2.4, 4.0));
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "glad", titt); q.f = self.bl(d, &q.f, "jatteglad", ut(s, 4.0, 4.3)); hopp(&mut q, s, 4.1 + 0.2 * n as f64, 45.); sc.fig[n] = Some(q); }
            }
            "v5" => {   // halvnära: kritan ritar ett underlägg under fågelns bulle, och det fylls i. Från 4,4 s närbild på fågeln vid sin plats: den hoppar till av glädje
                if s >= 4.4 { sc.kam = FNARA; } else { sc.kam = NARA; }
                let [x, y, w, h] = FP; let (x1, y1) = (x + w, y + h);
                let (xa, xb, ya, yb) = (x + 26., x1 - 26., y + 26., y1 - 26.);
                let d = format!("M{xa} {y} L{xb} {y} Q{x1} {y} {x1} {ya} L{x1} {yb} Q{x1} {y1} {xb} {y1} L{xa} {y1} Q{x} {y1} {x} {yb} L{x} {ya} Q{x} {y} {xa} {y}");
                let (m, ruta) = kritan_ritar::mat(&[d]);
                let rb = kritan_ritar::bana("plats4", &m, ruta, "#5B3A29", lin(s, 0.6, 2.2), t, 9.);
                sc.plats4 = ut(s, 2.2, 2.8);
                sc.bak.push(svgr!(<g opacity={1. - ut(s, 2.4, 3.1)}>{rb.html}</g>));
                sc.fram.push(kritan(c, s, &[(0.6, 2.2, rb.start, rb.slut, rb.spets)], [1750., -1500.], 0.65));
                let mut e = sta(Alg, "glad", [10., 9.]); e.f = self.bl(Alg, &e.f, "jatteglad", ut(s, 2.4, 2.8)); sc.fig[2] = Some(e);
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "nyfiken", [10., 5.]); q.f = self.bl(d, &q.f, "jatteglad", ut(s, 2.4, 2.8)); sc.fig[n] = Some(q); }
                let l = (s - 5.6) / 0.45; let hoppar = (0. ..1.).contains(&l);
                sc.fagel = Some(fageln(c, FAGEL[0], FAGEL[1] - if hoppar { 44. * 4. * l * (1. - l) } else { 0. }, 0.17, 0., 0., if hoppar { 1. } else { 0. }, t));
            }
            "v7" => {   // alla äter; 2,4–4,8 s närbild på älgen som tuggar och blundar; sedan närbild på fågeln, som pickar på sin bulle
                if s >= 4.8 { sc.kam = FNARA; } else if s >= 2.4 { sc.kam = [X[2] + 75., -440., 2.]; }
                let zz = z(&sc);
                let w = BULLE * (1. - 0.25 * ut(s, 1.0, 1.1) - 0.25 * ut(s, 3.5, 3.6));
                for (n, d) in [Rav, Gris, Alg].into_iter().enumerate() {
                    // bullen hoppar upp från tallriken, klövarna tar den framför magen och lyfter den till munnen för varje bett
                    let dn = 0.12 * n as f64;
                    let (ta, bett) = (ut(s, 0.1 + dn, 0.6 + dn), stund(s, 0.75 + dn, 1.35 + dn, 0.25) + stund(s, 3.25 + dn, 3.85 + dn, 0.25));
                    let (q, i_hand) = self.haller(d, self.ror(d, "mumsa", (s - 1.2 - dn).max(0.), t), ta, -BETT * bett, w);
                    let b = mix2([X[n] - 30., 206.], i_hand, ta);
                    sc.fram.push(bulle(c, &format!("b{n}"), b[0], b[1] - 90. * (PI * ta).sin(), w, zz));
                    sc.fig[n] = Some(q);
                }
                // fågeln pickar tre gånger i närbilden, och dess bulle blir lite mindre för varje pick
                let pick = [5.4, 6.0, 6.6].into_iter().map(|p| stund(s, p, p + 0.36, 0.15)).fold(0., f64::max);
                sc.lagt[2] = 0; sc.fbulle = BULLE * (1. - 0.1 * [5.6, 6.2, 6.8].into_iter().filter(|p| s > *p).count() as f64);
                sc.fagel = Some(fageln(c, FAGEL[0], FAGEL[1], 0.17, 30. * pick, 0., 0., t));
            }
            "h1" => {   // tillbaka till fikat: alla tre vinkar, fågeln sitter på älgens horn och hoppar till på sitt hej då
                for (n, d) in [Rav, Gris, Alg].into_iter().enumerate() {
                    let q = sta(d, "glad", [0., 0.]); let (f, p) = self.r[n].vinka(&q.f, &q.p, s - 0.6 - 0.15 * n as f64, stund(s, 0.6, 7.6, 0.3), 1);
                    sc.fig[n] = Some(Fig { f, p, ..q });
                }
                let l = (s - 4.8) / 0.45; let hoppar = (0. ..1.).contains(&l);
                let h = horn(sc.fig[2].as_ref().unwrap()); sc.fagel = Some(fageln(c, h[0], h[1] - if hoppar { 40. * 4. * l * (1. - l) } else { 0. }, 0.2, 0., 0., if hoppar { 1. } else { 0. }, t));
            }
            _ => panic!("slaget {namn} har ingen bild från sidan"),
        }
        if sc.kam == NARA { sc.fig[0] = None; }   // räven står utanför den halvnära bilden: utan den här raden sticker en tass in i kanten
        // lagren bakifrån och fram: duken, fågelns plats, det kritan ritar, djuren med skuggor, det dukade, fatet, det som bärs och flyger, fågeln
        let zz = sc.kam[2];
        if zz != HEL[2] { sc.skarm.clear(); }   // närbilderna har inget märke i hörnet
        let mut l = vec![duken(3)];
        if sc.plats4 > 0. { l.push(fagelplats(sc.plats4)); }
        l.append(&mut sc.bak);
        for (n, d) in [Rav, Gris, Alg].into_iter().enumerate() { if let Some(q) = &sc.fig[n] {
            l.push(svgr!(<ellipse cx={q.x} cy="-2" rx="215" ry="24" fill="#000" opacity={0.1 * (1. + q.p.lyft / 300.).clamp(0.4, 1.)} />)); l.push(djur(c, d, q, 1., zz, t)); } }
        for n in 0..3 {
            if n < sc.lagt[0] { l.push(tallrik(c, &format!("t{n}"), X[n] - 30., 226., 0., zz)); }
            if n < sc.lagt[2] { l.push(bulle(c, &format!("b{n}"), X[n] - 30., 206., sc.bulle_w, zz)); }
            if n < sc.lagt[1] { l.push(mugg(c, &format!("m{n}"), X[n] + 128., 222., 0., zz)); }
        }
        if let Some(n) = sc.fat { l.push(tallrik(c, "fat", FAT[0], FAT[1], 0., zz)); if n > 0 { l.push(bulle(c, "sista", FAT[0], FAT[1] - 20., BULLE, zz)); } }
        if sc.fbulle > 0. { l.push(bulle(c, "sista", FBULLE[0], FBULLE[1], sc.fbulle, zz)); }
        if sc.fagel.is_none() && ef("v4") && !ef("s2") { sc.fagel = Some(fageln(c, FAGEL[0], FAGEL[1], 0.17, 0., 0., 0., t)); }
        l.extend(sc.fagel); l.append(&mut sc.fram);
        (Bak::Rum(sc.kam), l, sc.skarm)
    }

    /// Bilden uppifrån. Allt räknas ur filmens tid t, så att det som är ritat och dukat ligger kvar till nästa gång bilden kommer.
    fn ovan<'a>(&self, c: C<'_, 'a, '_>, namn: &str, t: f64) -> (Bak, Vec<S<'a>>, Vec<S<'a>>) {
        let r = &self.r; let fyra = namn == "v6";
        let o = ox(if fyra { 4 } else { 3 }); let topp = BY + 100.;
        let varv = namn.as_bytes()[0];   // b'1', b'2', b'3' eller b'v'
        let mut l: Vec<S<'a>> = vec![]; let mut drag = vec![];
        // underläggen och tallrikarna (älgens kommer i 1z)
        for n in 0..3 {
            l.push(underlagg(o[n], 350., 360., [Rav, Gris, Alg][n].tal().3));
            let (dy, sk) = if n < 2 { skutt(t, at("1r", 0.5 + n as f64), ORD) } else { (0., 1.) };
            l.push(if n < 2 || t >= at("1z", 0.) { tallrik_ovan(o[n] - 30., UY + 26. + dy, 118. * sk) } else { tallrik_sil(o[n] - 30., UY + 26., 118.) });
        }
        if fyra { l.push(underlagg(o[3], 210., 230., FAGELFARG)); }
        // varv 1: ett streck från varje tallrik till sitt djur
        if varv == b'1' { for n in 0..3 {
            let (t0, t1) = if n < 2 { (at("1r", 4.2 + 1.6 * n as f64), at("1r", 5.4 + 1.6 * n as f64)) } else { (at("1z", 0.6), at("1z", 1.8)) };
            let (a, b) = ([o[n] - 30., UY - 96.], [o[n] - 30., topp]);
            let (bild, spets) = streck(&format!("st{n}"), a, b, lin(t, t0, t1), t, 1.); l.push(bild);
            if (namn == "1r") == (n < 2) { drag.push((t0, t1, a, b, spets)); }
        } }
        // muggarna: på rad nedanför i varv 2, sedan glider var och en längs sitt streck till sin plats
        if varv != b'1' { for n in 0..3 {
            let (t0, t1) = (at("2r", 5. + 1.4 * n as f64), at("2r", 5.7 + 1.4 * n as f64)); let g = ut(t, t1, t1 + 0.6);
            let (a, b) = ([o[n] + 82., RY], [o[n] + 108., UY - 112.]);
            if varv == b'2' { let (bild, spets) = streck(&format!("sm{n}"), [a[0] + 8., a[1] - 62.], [b[0], b[1] + 50.], lin(t, t0, t1), t, 1. - g); l.push(bild); if namn == "2r" { drag.push((t0, t1, [a[0] + 8., a[1] - 62.], [b[0], b[1] + 50.], spets)); } }
            let (p, (dy, sk)) = (mix2(a, b, g), skutt(t, at("2r", 0.5 + 0.8 * n as f64), ORD));
            l.push(mugg_ovan(p[0], p[1] + dy, mix(52., 46., g) * sk));
        } }
        // bullarna: fyra på fatet i varv 3, tre glider till var sin tallrik och får ett streck till sitt djur; den fjärde blir över
        if varv == b'3' || fyra {
            let fx = if fyra { 1000. } else { 1100. };   // i v6 står det tomma fatet kvar, som från sidan
            l.push(fat_ovan(fx, RY));
            for n in 0..4 {
                let a = [fx - 225. + 150. * n as f64, RY];
                let (t0, t1) = (at("3r", 5.8 + 1.25 * n as f64), at("3r", 6.4 + 1.25 * n as f64));
                let (dy, sk) = skutt(t, at("3r", 0.5 + 0.8 * n as f64), ORD);
                if n == 3 {
                    if fyra {   // fågelns bulle, och det fjärde strecket
                        let (a, b) = ([o[3], UY - 68.], [o[3], topp]); let (t0, t1) = (at("v6", 0.6), at("v6", 1.8));
                        l.push(bulle_ovan(c, "b3", o[3], UY + 10., 150.));
                        let (bild, spets) = streck("sb3", a, b, lin(t, t0, t1), t, 1.); l.push(bild); drag.push((t0, t1, a, b, spets));
                    } else {
                        let vk = ut(t, at("3r", 11.2), at("3r", 11.6));
                        l.push(svgr!(<g transform={format!("rotate({:.2} {} {RY})", 7. * vk * (2. * PI * 1.4 * t).sin(), a[0])}>{bulle_ovan(c, "b3", a[0], RY + dy, 150. * sk)}</g>));
                        if vk > 0.5 { l.push(svgr!(<path d={format!("M{} {} q-14 30 0 60 M{} {} q14 30 0 60", a[0] - 100., RY - 30., a[0] + 100., RY - 30.)} fill="none" stroke="#8A6A3A" stroke-width="6" stroke-linecap="round" opacity="0.75" />)); }
                    }
                    continue;
                }
                let b = [o[n] - 30., UY + 26.]; let p = mix2(a, b, ut(t, t0, t1));
                l.push(bulle_ovan(c, &format!("b{n}"), p[0], p[1] + dy, 150. * sk));
                let (sa, sb) = ([b[0], UY - 62.], [b[0], topp]);
                let (bild, spets) = streck(&format!("sb{n}"), sa, sb, lin(t, t1 + 0.05, t1 + 0.6), t, 1.); l.push(bild);
                if namn == "3r" { drag.push((t1 + 0.05, t1 + 0.6, sa, sb, spets)); }
            }
        }
        // brickorna: älgens vickar när den blev utan (slutet av 1r)
        let antal = if fyra { 4 } else { 3 };
        for n in 0..antal { l.push(bricka(c, r, n, o[n], if n == 2 && namn == "1r" { ut(t, at("1r", 7.3), at("1r", 7.6)) } else { 0. }, t)); }
        // märkena: de som fikar där uppe, sakerna där nere. Det undre är vänt i gisspausen
        if fyra { l.push(marke(t, 3, 190., BY, 210., -5., ALLTID.0, at("v6", 2.3))); l.push(marke(t, 4, 190., BY, 210., -5., at("v6", 2.5), 1e6)); l.push(marke(t, 4, 190., UY, 210., 4., ALLTID.0, 1e6)); }
        else {
            l.push(marke(t, 3, 190., BY, 210., -5., ALLTID.0, 1e6));
            // det vända märket slås upp på första räkneordet och räknar med: 1, 2 (3, 4), ett tal per ord. Varje tal sitter kvar tills nästa har landat ovanpå, det sista sitter kvar
            let (q, rr, steg, tal): (&str, &str, f64, u8) = match varv { b'1' => ("1q", "1r", 1.0, 2), b'2' => ("2q", "2r", 0.8, 3), _ => ("3q", "3r", 0.8, 4) };
            l.push(fraga(t, 190., UY, 210., at(q, 0.3), at(rr, 0.5)));
            for n in 1..=tal { l.push(marke(t, n, 190., UY, 210., 4., at(rr, 0.5 + steg * (n - 1) as f64), if n < tal { at(rr, 0.8 + steg * n as f64) } else if varv == b'1' { at("1z", 2.3) } else { 1e6 })); }
            if varv == b'1' { l.push(marke(t, 3, 190., UY, 210., 4., at("1z", 2.5), 1e6)); }
        }
        l.push(kritan(c, t, &drag, [2100., -160.], 0.4));
        // varv 1 har ingen rad nedanför: bilden görs större och läggs mitt i rutan
        if varv == b'1' { l = vec![svgr!(<g transform="translate(960 525) scale(1.12) translate(-887 -413)">{l}</g>)]; }
        (Bak::Duk, vec![], l)
    }

    /// Arket: tre märken faller in i ordning med siffran under, och studsar på sina ord
    fn arket<'a>(&self, c: C<'_, 'a, '_>, t: f64) -> (Bak, Vec<S<'a>>, Vec<S<'a>>) {
        let mut l: Vec<S<'a>> = vec![];
        for (n, x) in [410., 960., 1510.].into_iter().enumerate() {
            let (t0, ord) = (at("s1", 2. + 0.6 * n as f64), at("s1", 4. + 1.6 * n as f64));
            let (mut dy, mut sk) = skutt(t, ord, 1.);
            if n == 2 { for h in [4.4, 4.95] { let (a, b) = skutt(t, at("s2", h), 1.); dy += a; sk *= b; } }
            let inne = ut(t, t0 + 0.1, t0 + 0.35);
            let p: &[(f64, f64)] = if n == 2 { &[(-82., -76.), (82., -76.), (-82., 84.), (82., 84.)] } else { &[(-90., -60.), (90., -60.), (0., 90.)] };
            let saker: Vec<S<'a>> = p.iter().enumerate().map(|(j, (dx, dy))| match n { 0 => tallrik_ovan(x + dx, 430. + dy, 72.), 1 => mugg_ovan(x + dx - 14., 430. + dy, 56.), _ => bulle_ovan(c, &format!("a{j}"), x + dx, 430. + dy, 144.) }).collect();
            l.push(svgr!(<g transform={format!("translate({x} {:.1}) scale({sk:.3}) translate({} -430)", 430. + dy, -x)}>{klistermarke::skiva(t, x, 430., 460., t0, 1e6, ["#BFE0D2", "#BFD9F2", "#F7D98B"][n], [-3., 2., -2.][n], false)}
                <g opacity={inne} transform={format!("translate({x} 430) scale({:.3}) translate({} -430)", 0.8 + 0.2 * inne, -x)}>{saker}</g></g>));
            l.push(marke(t, [3, 3, 4][n], x, 820., 200., [4., -4., 3.][n], ord, 1e6));
        }
        (Bak::Papper, vec![], l)
    }
}
impl std::fmt::Debug for Film { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Film") } }
impl Video for Film {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(langd() as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = ((frame.seconds() as f64 * Self::FPS as f64).round() + 0.01) / Self::FPS as f64;
        let (i, s) = slag(t); let namn = SLAG[i].0;
        let bild = |namn: &str, s: f64, t: f64| match namn {
            "1q" | "1r" | "1z" | "2q" | "2r" | "3q" | "3r" | "v6" => self.ovan(ctx, namn, t),
            "s1" | "s2" => self.arket(ctx, t),
            _ => self.sida(ctx, namn, s, t),
        };
        let rita = |(bak, varld, skarm): (Bak, Vec<Svgr<'a>>, Vec<Svgr<'a>>)| {
            let botten = match bak {
                Bak::Rum([cx, cy, z]) => svgr!(<g transform={format!("translate(960 540) scale({z}) translate({} {})", -cx, -cy)}>{vaggen(ctx, [cx, cy, z])}{varld}</g>),
                // uppifrån: en ljus ton av väggens gula med svaga ränder, som en duk
                Bak::Duk => { let rander: Vec<Svgr<'a>> = (0..14).map(|i| svgr!(<rect x={i as f64 * 150. - 30.} y="0" width="75" height="1080" fill="#F8E0A2" opacity="0.6" />)).collect();
                    svgr!(<g><rect width="1920" height="1080" fill="#FBEBC2" />{rander}</g>) }
                Bak::Papper => svgr!(<rect width="1920" height="1080" fill="#FAF8F2" />),
            };
            svgr!(<g>{botten}{skarm}</g>)
        };
        // arket glider ner över fikat de första 0,8 s
        let lager = if namn == "s1" && s < 0.8 { svgr!(<g>{rita(bild("v7", SLAG[ix("v7")].1, t))}<g transform={format!("translate(0 {:.1})", -1080. * (1. - ut(s, 0., 0.8)))}>{rita(bild(namn, s, t))}</g></g>) } else { rita(bild(namn, s, t)) };
        let textur = ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />));
        // textremsan (Malins replik) och slagets namn med tiden, för granskningen
        let remsa = self.text.iter().find(|(a, b, _)| t >= *a && t < *b).map(|(_, _, x)| { let w = x.chars().count() as f64 * 23. + 90.;
            svgr!(<g><rect x={960. - w / 2.} y="988" width={w} height="72" rx="36" fill="#fff" opacity="0.94" /><text x="960" y="1038" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill="#4A2F1D">{*x}</text></g>) });
        let skylt = format!("{namn}  {}:{:02}", t as usize / 60, t as usize % 60);
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs><filter id="rugg" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5" /><feDisplacementMap in="SourceGraphic" scale="4" /></filter></defs>
            <rect width="1920" height="1080" fill="#FAF8F2" />{lager}{textur}{remsa}
            <rect x="1716" y="24" width="180" height="50" rx="25" fill="#4A2F1D" opacity="0.5" /><text x="1806" y="60" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="30" fill="#fff">{skylt}</text>
        </svg>)
    }
}

fn main() -> ExitCode {
    // `slag`: när varje slag börjar (s och bildruta), för prov.sh och manuset
    if std::env::args().nth(1).as_deref() == Some("slag") { for s in SLAG { println!("{} {:.1} {:.1}", s.0, at(s.0, 0.), s.1); } println!("slut {:.1}", langd()); return ExitCode::SUCCESS; }
    let bilder = Bilder::new().expect("media");
    let video = Film::new();
    let ljudmapp = MediaDirectory::read_folder(video.ljudmapp()).expect("ljudmappen");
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
