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
    /// (skala mot älgen, fötternas y i riggen, ansiktets mitt i riggen)
    fn tal(self) -> (f64, f64, [f64; 2]) {
        match self { Rav => (695. / 740., 925., [510., 400.]), Gris => (695. / 757., 937., [510., 410.]), Alg => (1., ella::FOTTER, [511., 385.]) }
    }
    /// klövarna framför magen: (bildernas namn, axlarna i riggen)
    fn arm(self) -> (&'static str, [[f64; 2]; 2]) {
        match self { Rav => ("rut", [[240., 575.], [776., 575.]]), Gris => ("greta", [[223., 582.], [793., 580.]]), Alg => ("ella", [[257., 560.], [758., 560.]]) }
    }
}
/// från sidan: var djuren står (räven, grisen, älgen), helbilden och golvets saker
const X: [f64; 3] = [-720., 0., 690.];
const HEL: [f64; 3] = [0., -330., 0.62];
/// alla underlägg har samma färg, också fågelns (Sanna 27/12: "make underlägg for plates same color and set on low table")
const UNDERLAGG: &str = "#5DB8AC";
/// det låga bordet från sidan: skivans kanter i sidled, bak- och framkant i höjd, framsidans höjd och benens längd. Bakkanten ligger under djurens fötter, så att de syns
const BORD: [f64; 4] = [-1010., 1320., 26., 312.];
const BORD_FRAM: f64 = 32.;
const BORD_BEN: f64 = 40.;
/// halvnära: grisen, älgen, fatet mellan dem och fågelns plats till höger (räven är utanför bild)
const NARA: [f64; 3] = [782., -280., 0.85];
/// närbilden på fågelns plats
const FNARA: [f64; 3] = [1200., 110., 3.2];
/// så långt till höger om sin plats stannar älgen med muggarna på hornen, så att de har en lucka att hoppa ner i mellan grisen och älgen
const BAR: f64 = 400.;
/// ett steg när någon springer och när någon går och bär, i px
const SPRING: f64 = 150.;
const GAR: f64 = 105.;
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
const MUGG: f64 = 150.;
fn mugg<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, v: f64, z: f64) -> S<'a> { sak(c, id, "muggen.png", [330., 655.], [x, y], MUGG / 804., v, z) }
/// muggen med mitten i (x, y), w bred
fn mugg_fri<'a>(c: C<'_, 'a, '_>, id: &str, p: [f64; 2], w: f64, v: f64, z: f64) -> S<'a> { sak(c, id, "muggen.png", MITT, p, w / 804., v, z) }
const MITT: [f64; 2] = [402., 332.];
fn bulle<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, w: f64, z: f64) -> S<'a> { sak(c, id, "kanelbulle-v3.png", [403., 780.], [x, y], w / 807., 0., z) }
/// matriser: figurens och hornens plats i världen, så att det djuret bär sitter fast i samma rörelse som djuret
type M = [f64; 6];
fn mul(a: M, b: M) -> M { [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]] }
fn flytt(x: f64, y: f64) -> M { [1., 0., 0., 1., x, y] }
fn vrid(g: f64, x: f64, y: f64) -> M { let (s, c) = g.to_radians().sin_cos(); mul(mul(flytt(x, y), [c, s, -s, c, 0., 0.]), flytt(-x, -y)) }
fn pkt(m: M, [x, y]: [f64; 2]) -> [f64; 2] { [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]] }
fn ms(m: M) -> String { format!("matrix({:.5} {:.5} {:.5} {:.5} {:.3} {:.3})", m[0], m[1], m[2], m[3], m[4], m[5]) }
/// riggens ruta → världen, med djurets lutning och lyft (som `figuren` i riggarna)
fn i_varlden(d: Djur, q: &Fig) -> M { let (s0, fot, _) = d.tal(); mul(mul([s0, 0., 0., s0, q.x, q.y], flytt(q.p.x - 512., q.p.lyft - fot)), vrid(q.f.luta + q.p.luta + 2. * q.p.rikt, 512., fot)) }
/// hur mycket en del på höjden y flyttas när kroppen sträcks eller trycks ihop
fn strackt(d: Djur, q: &Fig, y: f64) -> f64 { let fot = d.tal().1; -(q.f.strack + q.p.strack - 1.) * (fot - y) + q.p.sank + if d == Alg { (45. * (-q.p.strack).max(0.)).min(3.5) } else { 0. } }
/// Klövarna framför magen: armens vinkel (som ABC väska B: armen kommer in från sidan, klöven ligger på sakens kant) och klövens plats sedd från axeln i den vinkeln
const GREPP: f64 = -135.;
const KLOV: [f64; 3] = [65., 58., 75.];   // räven, grisen, älgen; 9 px nedanför axeln
/// (vinkel, flytt i x, flytt i y) för arm n, som riggarna räknar den
fn armen(d: Djur, q: &Fig, n: usize) -> (f64, f64, f64) { let (s, [ax, ay]) = (if n == 1 { -1. } else { 1. }, d.arm().1[n]); (s * (q.f.armar[n] + q.p.armar[n]), q.p.bred * (ax - 512.) + s * q.p.klapp, strackt(d, q, ay) + 20. + q.p.arm_y) }
/// klövarna en gång till, ovanpå det som djuret håller (bilden -klapp har tonad rot, så att armen växer ihop med kroppen)
fn klovar<'a>(c: C<'_, 'a, '_>, d: Djur, q: &Fig) -> S<'a> {
    let (namn, ax) = d.arm();
    let l: Vec<S<'a>> = (0..2).filter_map(|n| { let (v, dx, dy) = armen(d, q, n); let im = c.get_image(&format!("{namn}-arm-{}-klapp.png", ["l", "r"][n]))?;
        Some(svgr!(<image href={im.href()} width="1024" height="1024" transform={ms(mul(flytt(dx, dy), vrid(v, ax[n][0], ax[n][1])))} />)) }).collect();
    svgr!(<g transform={ms(i_varlden(d, q))}>{l}</g>)
}
/// bullen med tuggor: bett 0, 1, 2 … tuggor ur ovankanten (fagel: näbbens hack i högra kanten). Mitten i (x, y)
#[allow(clippy::too_many_arguments)]
fn bulle_bett<'a>(c: C<'_, 'a, '_>, id: &str, [x, y]: [f64; 2], w: f64, bett: f64, fagel: bool, z: f64) -> S<'a> {
    const TUGGA: [&[[f64; 3]]; 2] = [&[[407., 70., 160.], [262., 50., 140.], [552., 50., 140.]], &[[400., 262., 165.], [205., 190., 172.], [602., 190., 172.]]];
    const HACK: [&[[f64; 3]]; 3] = [&[[800., 300., 95.]], &[[770., 440., 95.]], &[[715., 200., 100.]]];
    let im = c.get_image("kanelbulle-v3.png").expect("bullen"); let s = w / 807.;
    let hal: Vec<S<'a>> = (if fagel { &HACK[..] } else { &TUGGA[..] }).iter().enumerate().flat_map(|(j, b)| b.iter().map(move |b| svgr!(<circle cx={b[0]} cy={b[1]} r={b[2] * ut(bett - j as f64, 0., 1.)} fill="#000" />))).collect();
    let (mask, url) = (format!("tugga-{id}"), format!("url(#tugga-{id})"));
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale({s}) translate(-563.5 -558.5)")}>{v2::ram(id, (-160., -160., 1127., 1117.), s * z, 0., svgr!(<g><mask id={mask} maskUnits="userSpaceOnUse" x="-160" y="-160" width="1127" height="1117">
        <rect x="-160" y="-160" width="1127" height="1117" fill="#fff" />{hal}</mask><g mask={url}><image href={im.href()} width="807" height="797" /></g></g>))}</g>)
}
/// gapar g (0–1) runt om en bulle: samma runda mun som i tuggandet, utan tänder
fn gapa(f: &mut Ansikte, g: f64) { if g > 0.05 { f.streck = 0.; f.glad = [0., 0.]; f.mun = [15. + 9. * g, 4. + 17. * g, 0., 462. + 4. * g]; } }
/// några smulor som ramlar från (x, y) när någon tar en tugga (l: s efter bettet)
fn smulor<'a>([x, y]: [f64; 2], l: f64, k: f64) -> S<'a> {
    if !(0. ..0.75).contains(&l) { return Svgr::empty(); }
    let p: Vec<S<'a>> = [(-62., -40., 7.), (-24., -90., 5.), (14., -60., 8.), (46., -100., 5.), (70., -30., 6.)].iter().map(|(vx, vy, r)|
        svgr!(<circle cx={x + k * vx * (0.4 + l)} cy={y + k * (vy * l + 420. * l * l)} r={k * r} fill="#C98A3C" />)).collect();
    svgr!(<g opacity={1. - ut(l, 0.5, 0.75)}>{p}</g>)
}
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
/// fågeln pickar: kroppen vippar pick grader fram kring höften och benen står kvar (kritan::fagel::anka)
fn fagel_pick<'a>(c: C<'_, 'a, '_>, x: f64, y: f64, s: f64, pick: f64, oppen: f64, t: f64) -> S<'a> {
    let k = 1100. / 660.;
    svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({} {s}) translate(-550 -1019) scale({k})", -s)}>{fagel::anka(c, &fagel::Anka { t, pick, oppen, ..Default::default() })}</g>)
}
/// fågelns plats på bordet (kritan ritar den i v5): bullen ligger på den och fågeln står bakom, som djuren bakom sina underlägg.
/// Fatet står mellan grisen och älgen, längst fram på bordet där det som inte är utdelat står (som muggarnas rad i 2e), så att det inte ser ut som en fjärde plats
const FP: [f64; 4] = [915., 112., 320., 128.];
/// fågeln står på underlägget bredvid bullen, så nära att näbben når den
const FAGEL: [f64; 2] = [1176., 196.];
const FBULLE: [f64; 2] = [1010., 224.];
const FAT: [f64; 2] = [345., 300.];
const BULLE: f64 = 160.;
/// bullens bredd när djuret håller den i klövarna
const BULLE_HAND: f64 = 200.;
fn fagelplats<'a>(k: f64) -> S<'a> {
    let [x, y, w, h] = FP;
    svgr!(<g filter="url(#rugg)" opacity={k}>{platsen(x, y, w, h)}</g>)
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
/// Det låga bordet framför djuren: skivan sedd lite uppifrån, framkanten, fyra korta ben och skuggan på golvet
fn bordet<'a>(platser: usize) -> S<'a> {
    let [x0, x1, y0, y1] = BORD; let (w, h) = (x1 - x0, y1 - y0);
    let ben: Vec<S<'a>> = [x0 + 90., x1 - 190.].iter().map(|x| svgr!(<rect x={*x} y={y1} width="100" height={BORD_FRAM + BORD_BEN} rx="24" fill="#C98F55" />)).collect();
    let under: Vec<S<'a>> = X.iter().take(platser).map(|x| platsen(x - 205., 112., 410., 128.)).collect();
    svgr!(<g><ellipse cx={(x0 + x1) / 2.} cy={y1 + BORD_FRAM + BORD_BEN - 14.} rx={w * 0.485} ry="26" fill="#000" opacity="0.09" />
        <g filter="url(#rugg)">{ben}<rect x={x0} y={y0} width={w} height={h + BORD_FRAM} rx="70" fill="#D9A163" /><rect x={x0} y={y0} width={w} height={h} rx="70" fill={TRA} />
            <path d={format!("M{} {} H{} M{} {} H{} M{} {} H{}", x0 + 130., y0 + 40., x0 + 760., x0 + 1500., y0 + 58., x1 - 240., x0 + 420., y1 - 26., x0 + 1240.)} fill="none" stroke="#DDAF74" stroke-width="5" stroke-linecap="round" opacity="0.55" /></g>
        <g filter="url(#rugg)">{under}</g></g>)
}
/// bordets trä
const TRA: &str = "#F0CB95";
/// ett underlägg med stygn, från sidan
fn platsen<'a>(x: f64, y: f64, w: f64, h: f64) -> S<'a> {
    svgr!(<g><rect x={x} y={y} width={w} height={h} rx="32" fill={UNDERLAGG} />
        <rect x={x + 13.} y={y + 11.} width={w - 26.} height={h - 22.} rx="23" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity="0.6" /></g>)
}

// ---- uppifrån ----
fn underlagg<'a>(x: f64, w: f64, h: f64) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><rect x={x - w / 2.} y={UY - h / 2. + 7.} width={w} height={h} rx="36" fill="#000" opacity="0.08" /><rect x={x - w / 2.} y={UY - h / 2.} width={w} height={h} rx="36" fill={UNDERLAGG} />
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
        let d = [Rav, Gris, Alg][i]; let (s0, fot, [hx, hy]) = d.tal(); let k = 0.34 / s0;
        let q = Fig { f: r[i].uttryck(if vick { "ledsen" } else { "glad" }), p: r[i].pose0(), x: x - (hx - 512.) * 0.34, y: BY - (hy - fot) * 0.34 };
        djur(c, d, &q, k, 1., 0.) };
    let (id, url) = (format!("bricka{i}"), format!("url(#bricka{i})"));
    let streck = if vick { svgr!(<path d={format!("M{} {} q-14 22 0 44 M{} {} q-12 30 0 60 M{} {} q14 22 0 44 M{} {} q12 30 0 60", x - 106., BY - 22., x - 126., BY - 30., x + 106., BY - 22., x + 126., BY - 30.)}
        fill="none" stroke="#8A6A3A" stroke-width="6" stroke-linecap="round" opacity="0.75" />) } else { Svgr::empty() };
    svgr!(<g>{streck}<g transform={format!("rotate({:.2} {x} {BY})", -7. * vk * (2. * PI * 1.4 * t).sin())}><clipPath id={id}><circle cx={x} cy={BY} r={rad} /></clipPath>
        <circle cx={x} cy={BY + 5.} r={rad + 8.} fill="#000" opacity="0.1" /><circle cx={x} cy={BY} r={rad + 8.} fill="#fff" /><circle cx={x} cy={BY} r={rad} fill={UNDERLAGG} />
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
    ("1a", 5.0), ("1b", 3.5), ("1c", 4.8), ("1d", 2.5), ("1e", 8.7), ("1q", 7.0), ("1r", 10.5), ("1x", 8.4), ("1y", 6.6), ("1z", 7.5), ("1f", 4.0),
    ("2a", 7.0), ("2b", 3.0), ("2c", 5.0), ("2d", 2.5), ("2e", 7.0), ("2q", 6.0), ("2r", 11.5), ("2f", 4.0),
    ("3a", 5.5), ("3b", 3.0), ("3c", 4.8), ("3d", 2.5), ("3q", 7.5), ("3r", 14.0),
    ("v1", 5.8), ("v2", 4.5), ("v3", 7.0), ("v4", 7.2), ("v5", 7.8), ("v6", 8.5), ("v7", 9.6),
    ("s1", 11.0), ("s2", 8.0), ("h1", 8.2),
];
/// Malins repliker som textremsa: (slag, s in i slaget, texten). Rörelsen först, repliken 0,4–0,8 s efter.
const TEXT: &[(&str, f64, &str)] = &[
    ("a1", 2.2, "Hej, älgen!"), ("a2", 3.75, "Hej, räven! Hej, grisen!"), ("a3", 2.0, "Nu blir det fika!"), ("a3", 4.0, "Älgen ska duka."),
    ("a4", 0.4, "Hur många ska fika?"), ("a4", 3.0, "Ett."), ("a4", 4.0, "Två."), ("a4", 5.0, "Tre."), ("a4", 6.4, "Tre djur!"),
    ("1a", 3.3, "Vad hämtar älgen?"), ("1c", 3.0, "Tallrikar!"), ("1e", 2.8, "En tallrik till räven."), ("1e", 4.75, "En tallrik till grisen."),
    ("1q", 0.6, "Tre djur. Räcker tallrikarna?"),
    ("1r", 0.5, "Ett."), ("1r", 1.5, "Två."), ("1r", 2.9, "Två tallrikar."), ("1r", 7.8, "Nej! Det räcker inte."),
    ("1x", 1.4, "Oj! Älgen har ingen tallrik."), ("1x", 5.6, "Älgen glömde sig själv!"),
    ("1y", 5.2, "En tallrik till!"), ("1z", 3.0, "Tre djur. Tre tallrikar."), ("1z", 5.4, "Lika många!"),
    ("2a", 0.6, "Räven, grisen … och älgen!"), ("2a", 4.6, "Vad hämtar älgen nu?"), ("2c", 2.4, "Muggar! På hornen!"),
    ("2q", 0.6, "Räcker muggarna?"), ("2r", 0.5, "Ett."), ("2r", 1.3, "Två."), ("2r", 2.1, "Tre."), ("2r", 3.4, "Tre muggar!"), ("2r", 9.4, "Ja! En till var och en!"),
    ("3a", 1.0, "Mmm. Vad luktar så gott?"), ("3c", 3.0, "Bullar!"), ("3q", 0.6, "Räcker bullarna?"),
    ("3r", 0.5, "Ett."), ("3r", 1.3, "Två."), ("3r", 2.1, "Tre."), ("3r", 2.9, "Fyra."), ("3r", 4.2, "Fyra bullar!"), ("3r", 9.7, "Ja! En till var och en!"), ("3r", 11.8, "Och en över!"),
    ("v1", 1.7, "Vem ska ha den sista bullen?"), ("v2", 1.7, "En liten fågel!"), ("v3", 1.7, "Fågeln har ingen bulle."), ("v3", 4.3, "Fågeln blir lite ledsen."),
    ("v4", 4.5, "Älgen ger bullen till fågeln."), ("v5", 2.6, "Kritan ritar en plats till fågeln."), ("v5", 6.2, "Tack, kritan!"),
    ("v6", 3.0, "Fyra bullar. Fyra som fikar."), ("v6", 5.8, "Lika många!"), ("v7", 5.55, "Mums!"),
    ("s1", 1.0, "En gång till!"), ("s1", 4.0, "Tre tallrikar."), ("s1", 5.6, "Tre muggar."), ("s1", 7.2, "Fyra bullar."), ("s2", 0.4, "Var är det fyra?"), ("s2", 4.8, "Där! Fyra bullar."),
    ("h1", 0.8, "Hej då, älgen!"), ("h1", 2.6, "Hej då, räven och grisen!"), ("h1", 5.5, "Hej då, lilla fågeln!"),
];
/// Ljuden ur ljudbanken (assets/ljud/effekter/): (slag, s, fil, volym, längd i s eller 0 för hela).
/// Ett djurljud i taget, och aldrig under Malins replik: `python3 ljudkrock.py` skriver ut de ljud som krockar
const LJUDEN: &[(&str, f64, &str, f32, f64)] = &[
    ("a2", 2.1, "noff-glad/noff-glad-2", 0.35, 0.), ("a2", 3.0, "rav-gullig/rav-gullig-1", 0.35, 0.),
    ("1b", 0.4, "skrammel/skrammel-1", 0.3, 2.2), ("1b", 1.6, "glas-klirr/glas-klirr-1", 0.25, 0.),
    ("1e", 1.0, "glas-klirr/glas-klirr-1", 0.2, 0.), ("1e", 2.6, "mugg-klink/mugg-klink-1", 0.3, 0.), ("1e", 4.2, "mugg-klink/mugg-klink-2", 0.3, 0.),
    ("1r", 4.2, "krita-ritar/krita-ritar-1", 0.3, 1.2), ("1r", 5.8, "krita-ritar/krita-ritar-2", 0.3, 1.2),
    ("1y", 1.5, "glas-klirr/glas-klirr-1", 0.25, 0.), ("1y", 4.75, "mugg-klink/mugg-klink-1", 0.35, 0.), ("1z", 0.6, "krita-ritar/krita-ritar-3", 0.3, 1.2),
    ("2b", 0.3, "skrammel/skrammel-2", 0.3, 1.2), ("2b", 1.3, "mugg-klink/mugg-klink-3", 0.3, 0.), ("2b", 1.7, "mugg-klink/mugg-klink-4", 0.3, 0.), ("2b", 2.1, "mugg-klink/mugg-klink-3", 0.3, 0.),
    ("2c", 1.0, "mugg-klink/mugg-klink-4", 0.2, 0.), ("2c", 1.9, "mugg-klink/mugg-klink-3", 0.2, 0.), ("2c", 2.8, "mugg-klink/mugg-klink-4", 0.2, 0.),
    ("2e", 2.05, "mugg-klink/mugg-klink-1", 0.35, 0.), ("2e", 3.45, "mugg-klink/mugg-klink-2", 0.35, 0.), ("2e", 4.95, "mugg-klink/mugg-klink-1", 0.35, 0.),
    ("2e", 5.3, "noff-glad/noff-glad-1", 0.3, 0.),
    ("2r", 5.0, "krita-ritar/krita-ritar-1", 0.3, 0.7), ("2r", 6.4, "krita-ritar/krita-ritar-2", 0.3, 0.7), ("2r", 7.8, "krita-ritar/krita-ritar-3", 0.3, 0.7),
    ("3a", 0.3, "nos/nos-1", 0.35, 0.6), ("3b", 0.4, "nos/nos-1", 0.3, 0.), ("3b", 1.5, "skrammel/skrammel-1", 0.3, 1.4),
    ("3r", 6.45, "krita-ritar/krita-ritar-1", 0.3, 0.55), ("3r", 7.7, "krita-ritar/krita-ritar-2", 0.3, 0.55), ("3r", 8.95, "krita-ritar/krita-ritar-3", 0.3, 0.55),
    ("v2", 0.3, "fagel-pip/fagel-pip-1", 0.35, 0.), ("v3", 0.5, "fagel-ledsen/fagel-ledsen-1", 0.35, 0.), ("v4", 4.0, "fagel-pip/fagel-pip-2", 0.3, 0.),
    ("v5", 0.6, "krita-ritar/krita-ritar-4", 0.3, 1.6), ("v5", 5.6, "fagel-pip/fagel-pip-3", 0.35, 0.), ("v6", 0.6, "krita-ritar/krita-ritar-1", 0.3, 1.2),
    ("v7", 2.0, "noff-mums/noff-mums-1", 0.3, 0.), ("v7", 9.0, "fagel-pip/fagel-pip-2", 0.3, 0.), ("h1", 4.8, "fagel-pip/fagel-pip-1", 0.3, 0.),
];
/// älgens ljud, som i ABC väska B (fniss, ooh, mmm, bett). `gasp-1` och `gasp-2` i ljudbanken är tysta filer och `fniss-1`–`3` är platshållare:
/// älgen har inget ljud när den blir förvånad i 1x (Malin säger "Oj!"), och fnisset är `fniss-6` och `fniss-8`
const ALGEN: &[(&str, f64, &str, f32, f64)] = &[
    ("a3", 1.0, "ooh/ooh-1", 0.18, 0.9), ("1x", 4.3, "fniss/fniss-6", 0.4, 0.),
    ("v1", 0.3, "ooh/ooh-2", 0.18, 0.9), ("v4", 1.7, "fniss/fniss-8", 0.4, 0.),
    ("v7", 1.6, "bett-saftigt/bett-saftigt-1", 0.45, 0.), ("v7", 4.2, "bett-saftigt/bett-saftigt-1", 0.45, 0.), ("v7", 4.75, "mmm/mmm-3", 0.6, 0.),
];
/// stegen när någon går eller springer: (slag, från, till, s mellan stegen)
const STEG: &[(&str, f64, f64, f64)] = &[
    ("a1", 0.3, 1.8, 0.22), ("a2", 0.3, 2.7, 0.24), ("1a", 3.0, 4.2, 0.2), ("1c", 0.4, 2.7, 0.26), ("1y", 0.2, 1.3, 0.2), ("1y", 2.1, 3.9, 0.24),
    ("2a", 4.5, 5.7, 0.2), ("2c", 0.4, 3.3, 0.35), ("3a", 3.7, 4.9, 0.2), ("3c", 0.4, 2.7, 0.26),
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

/// Muggen i 2e: hoppar upp från hornet, över älgens huvud åt vänster och ner i luckan mellan grisen och älgen, till sin plats på bordet
fn av_hornet(a: [f64; 2], fri: f64, topp: f64, b: [f64; 2], k: f64) -> [f64; 2] {
    // åt sidan först när muggen är ovanför hornen, och neråt först när den är förbi älgen (fri)
    let bort = ut(k, 0.18, 0.78); let x = mix(a[0], b[0], bort);
    let k_fri = (0..100).map(|i| 0.18 + 0.006 * i as f64).find(|k| mix(a[0], b[0], ut(*k, 0.18, 0.78)) <= fri).unwrap_or(0.6);
    let upp = mix(a[1], topp, ut(k, 0., 0.3));
    [x, mix(upp, b[1], lin(k, k_fri, 1.).powi(2))]
}
/// hur mycket älgen trycker ihop sig när den bugar i 2e (delen av sin höjd)
const BUG: f64 = 0.15;
/// klövarnas höjd (arm_y) när djuret håller något: framför magen och uppe vid munnen (bullen i sin största bredd)
const MAGE: f64 = 100.;
/// halva avståndet mellan klövarna när älgen bär tallrikar (300 breda)
const TALLRIK_HALV: f64 = 136.;
/// muggarna sitter upp och ner som mössor på hornens spetsar, en på varje ytterspets och en på höger inre spets: (horn, spetsen, muggens lutning).
/// Spetsen går in i muggens öppning. Muggen vrids kring spetsen när älgen går, och lyfts rakt upp när den ska av
const HORN: [(usize, [f64; 2], f64); 3] = [(0, [287., 100.], -13.), (1, [625., 168.], -15.), (1, [731., 98.], 13.)];
/// muggens kropp i bilden (mitten, utan handtaget), hur långt ovanför kroppens mitt spetsen når, och muggens bredd med handtaget på hornen
const KROPP: [f64; 2] = [330., 332.];
const INNE: f64 = 14.;
const MUGG_HORN: f64 = 138.;
/// muggarnas rad på bordet i 2e, mellan grisen och älgen, innan de har fått sin plats (älgen står BAR till höger om sin plats)
const RAD: [f64; 3] = [412., 527., 642.];

enum Bak { Rum([f64; 3]), Bord, Papper }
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
    /// går från x0 till x1 mellan s0 och s1; före står den som q på x0, efter på x1. Stegen följer sträckan (steg px per steg), så att fötterna inte glider.
    /// Minen är q:s, och posen glider in i och ur gången. rikt: 1 vänd i färdriktningen, 0 rakt fram
    #[allow(clippy::too_many_arguments)]
    fn ga(&self, q: Fig, d: Djur, x0: f64, x1: f64, s: f64, s0: f64, s1: f64, steg: f64, rikt: f64) -> Fig {
        if s <= s0 { return Fig { x: x0, ..q }; }
        if s >= s1 { return Fig { x: x1, ..q }; }
        let (r, dir) = (&self.r[d as usize], (x1 - x0).signum());
        let x = mix(x0, x1, mjuk((s - s0) / (s1 - s0)));
        let kant = (s - s0).min(s1 - s);
        // steg(): sin(2,4 π t), så ett steg är 1/2,4 s
        let (_, p) = r.steg((x - x0).abs() / steg / 2.4, mjuk(kant / 0.3), rikt * dir, 0., &StegTal { luta: 3., boj: false });
        let k = mjuk(kant / 0.35);
        let f = Ansikte { titt: mix2(q.f.titt, [6. * dir, 0.], k * rikt), ..q.f };
        Fig { f, p: r.blanda_rak(&q.p, &p, k), x, y: 0. }
    }
    /// en färdig rörelse ur rigg-motorn (dansa, mumsa); utan den står figuren glad
    fn ror(&self, d: Djur, namn: &str, s: f64, t: f64) -> Fig {
        let i = d as usize;
        match Ror::ny(&self.r[i], MAPP[i]).motor(namn, s) { Some((f, p)) => Fig { f, p, x: X[i], y: 0. }, None => self.sta(d, "jatteglad", [0., 0.], t) }
    }
    /// Klövarna framför magen (ta 0–1: armarna kommer fram från sidorna), lyft arm_y, och halva sakens bredd i världen. Resten av posen (stegen, lutningen, bugningen) är kvar.
    /// Ger också punkten mitt emellan klövarna i världen
    fn haller(&self, d: Djur, mut q: Fig, ta: f64, arm_y: f64, halv: f64) -> (Fig, [f64; 2]) {
        let (s0, ax) = (d.tal().0, d.arm().1);
        if ta > 0. {
            q.p.gang = 0.; q.p.fram = [1., 1.]; q.p.hand = if ta < 0.6 { 0. } else { 1. };
            for n in 0..2 { q.p.armar[n] = mix(q.p.armar[n], GREPP - q.f.armar[n], ta); }
            q.p.klapp = (512. - halv / s0 - ax[0][0] - KLOV[d as usize]) * ta + 0.01; q.p.arm_y = mix(-20., arm_y, ta);
        }
        let p = pkt(i_varlden(d, &q), [512., ax[0][1] + 29. + arm_y + strackt(d, &q, ax[0][1])]);
        (q, p)
    }
    /// älgen med n tallrikar på klövarna (0: bara klövarna). Den översta släpar lite efter i stegen. Ger också stapelns underkant i världen
    fn stapel<'a>(&self, c: C<'_, 'a, '_>, q: Fig, ta: f64, arm_y: f64, n: usize, z: f64) -> (S<'a>, [f64; 2]) {
        if ta <= 0. { return (Svgr::empty(), [q.x, 0.]); }
        let (gung, luta) = (0.35 * -q.p.lyft, -0.5 * q.p.luta);
        let (e, h) = self.haller(Alg, q, ta, arm_y, TALLRIK_HALV);
        let b = [h[0], h[1] + 48.];
        let mut l = vec![];
        if n > 0 { l.push(tallrik(c, "s1", b[0], b[1], luta, z)); }
        if n > 1 { l.push(tallrik(c, "s2", b[0] + 4. * luta, b[1] - 34. - gung, luta, z)); }
        (svgr!(<g>{l}{klovar(c, Alg, &e)}</g>), b)
    }
    /// klövarnas höjd när bullen (w bred i världen) är vid munnen, nere tuggor längre upp
    fn vid_munnen(&self, d: Djur, w: f64, bett: f64) -> f64 {
        let (s0, ..) = d.tal(); let mun = match d { Rav => 496., Gris => 550., Alg => 486. };
        mun - 14. + (0.5 - 0.2 * bett.min(1.)) * w / s0 - d.arm().1[0][1] - 29.
    }
    /// Äter bullen i handen: (figuren, klövarnas mitt, tuggor). l: s från att bullen är i klövarna, bett: när tuggorna tas.
    /// Före bettet ser djuret på bullen, lyfter den och gapar; munnen stängs om tuggan, bullen sänks och djuret tuggar med stängda ögon
    fn ater(&self, d: Djur, mut q: Fig, l: f64, ta: f64, bett: &[f64]) -> (Fig, [f64; 2], f64) {
        let r = &self.r[d as usize];
        let (mut lyft, mut tagna) = (0., 0.);
        q.f.titt = mix2(q.f.titt, [0., 10.], ta * (1. - ut(l, bett[0] - 0.4, bett[0] - 0.1)));
        for &b in bett {
            let k = stund(l, b - 0.55, b + 0.65, 0.4);
            lyft += k * (self.vid_munnen(d, BULLE_HAND, tagna) - MAGE);
            // gapar när bullen är på väg upp och stänger om den
            let g = ut(l, b - 0.4, b - 0.1) * (1. - ut(l, b, b + 0.12));
            gapa(&mut q.f, g);
            // tuggar: munnen går runt, kinderna och magen med
            let tugg = stund(l, b + 0.12, b + 1.75, 0.15);
            if tugg > 0. {
                let v = (PI * (l - b - 0.12) / 0.38).sin().abs();
                let mut m = r.uttryck("jatteglad"); m.streck = 0.; m.kind = 1.; m.mun = [15. - 4. * v, 4. + 8. * v, 0., 462. + 4. * v]; m.le_x = 5. * (PI * (l - b) / 0.38).sin();
                if tugg > 0.5 || l > b + 0.9 { q.f = Ansikte { titt: q.f.titt, ..m }; }
                q.p.strack -= 0.012 * v * tugg; q.p.bred += 0.01 * v * tugg;
            } else if l >= b + 1.75 { q.f = Ansikte { titt: q.f.titt, ..r.uttryck("jatteglad") }; }
            if l > b - 0.4 && l < b + 0.12 && l >= bett[0] { q.f.glad = [0., 0.]; }
            tagna += ut(l, b, b + 0.1);
        }
        let (q, h) = self.haller(d, q, ta, MAGE + lyft, BULLE_HAND / 2. - 4.);
        (q, h, tagna)
    }
    /// hornet n i världen, när huvudet vrids och älgen bugar (som `horn` i ella.rs)
    fn hornet(q: &Fig, n: usize) -> M {
        let ([hx, hy], a) = ([[392., 262.], [628., 262.]][n], q.p.rikt.abs());
        mul(mul(i_varlden(Alg, q), flytt(q.p.bred * (hx - 512.) + 18. * q.p.rikt, strackt(Alg, q, hy) + 4. * a - 6. * q.p.upp)), vrid(4. * q.p.rikt, hx, hy))
    }
    /// en mugg upp och ner på hornets spets, med sving grader till. lyft: hur långt upp den är på väg av. Ger också muggens mitt i världen och dess lutning
    fn mugg_pa_horn<'a>(c: C<'_, 'a, '_>, q: &Fig, n: usize, sving: f64, lyft: f64, z: f64) -> (S<'a>, [f64; 2], f64) {
        let (h, [x, y], v) = HORN[n]; let (m, s, v) = (Self::hornet(q, h), MUGG_HORN / 804., 180. + v + sving);
        let mitt = pkt(vrid(v, x, y), [x + (MITT[0] - KROPP[0]) * s, y - INNE + (MITT[1] - KROPP[1]) * s]); let mitt = [mitt[0], mitt[1] - lyft];
        (svgr!(<g transform={ms(m)}>{mugg_fri(c, &format!("h{n}"), mitt, MUGG_HORN, v, z)}</g>), pkt(m, mitt), v)
    }

    /// Bilden från sidan i slaget `namn`, s in i det (t = filmens tid)
    fn sida<'a>(&self, c: C<'_, 'a, '_>, namn: &str, s: f64, t: f64) -> (Bak, Vec<S<'a>>, Vec<S<'a>>) {
        let i = ix(namn); let ef = |n: &str| i > ix(n);
        let ra = &self.r[2];
        let sta = |d: Djur, min: &str, titt: [f64; 2]| self.sta(d, min, titt, t);
        let horn = |e: &Fig| pkt(Self::hornet(e, 1), [726., 158.]);   // där fågeln sitter
        let mut sc = Sida { kam: HEL, fig: [Some(sta(Rav, "glad", [0., 0.])), Some(sta(Gris, "glad", [0., 0.])), Some(sta(Alg, "glad", [0., 0.]))],
            lagt: [if ef("1y") { 3 } else if ef("1e") { 2 } else { 0 }, if ef("2r") { 3 } else { 0 }, if ef("v7") { 0 } else if ef("3r") { 3 } else { 0 }],
            bulle_w: BULLE, fat: ef("3r").then_some(if ef("v4") { 0 } else { 1 }), plats4: if ef("v5") { 1. } else { 0. }, fagel: None, fbulle: if ef("v4") && !ef("v7") { BULLE } else { 0. },
            bak: vec![], fram: vec![], skarm: vec![] };
        // hörnets märke: de som fikar
        if ef("a4") { sc.skarm.push(marke(t, if ef("v6") { 4 } else { 3 }, 190., 175., 230., -5., ALLTID.0, ALLTID.1)); }
        let z = |sc: &Sida| sc.kam[2];
        match namn {
            "a1" => {   // älgen springer in från höger, bromsar och vinkar
                let mut e = self.ga(sta(Alg, "glad", [0., 0.]), Alg, 1950., X[2], s, 0.2, 1.9, SPRING, 1.);
                if s > 1.9 { let q = sta(Alg, "jatteglad", [0., 0.]); let (f, p) = ra.vinka(&q.f, &q.p, s - 2., stund(s, 2., 4.3, 0.3), 1); e = Fig { f, p, ..q }; }
                sc.fig = [None, None, Some(e)];
            }
            "a2" => {   // grisen och räven kommer in från vänster med var sitt lilla hopp (grisen först, så går ingen genom den andra)
                let mut b = self.ga(sta(Gris, "glad", [8., 0.]), Gris, -1950., X[1], s, 0.2, 2.0, SPRING, 1.); hopp(&mut b, s, 2.1, 60.);
                let mut a = self.ga(sta(Rav, "glad", [8., 0.]), Rav, -1950., X[0], s, 1.3, 2.8, SPRING, 1.); hopp(&mut a, s, 3.1, 60.);
                sc.fig = [Some(a), Some(b), Some(sta(Alg, "glad", [-10., 0.]))];
            }
            "a3" => {   // älgen ser på den tomma bordet och blir jätteglad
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
                let e = self.ga(e, Alg, X[2], 1950., s, ut0, ut0 + 1.4, SPRING, 1.);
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
            "1c" | "1d" => {   // älgen kommer gående med två tallrikar i en stapel, på båda klövarna framför magen, och ser på dem; stapeln gungar med stegen. 1d: närbild
                let u = if namn == "1d" { 4.8 + s } else { s };
                let se = stund(u, 0.8, 2.3, 0.4);
                let e = self.ga(sta(Alg, "mallig", [-3., 4. * se]), Alg, 1950., X[2], u, 0.2, 2.8, GAR, 0.7);
                let (l, _) = self.stapel(c, e.clone(), 1., MAGE + 25., 2, if namn == "1d" { 1.6 } else { HEL[2] });
                sc.fram.push(l);
                if namn == "1d" { sc.kam = [X[2], -400., 1.6]; }   // tallrikarna och hela älgens ansikte
                let titt = [10., 0.];
                sc.fig = [Some(sta(Rav, "nyfiken", titt)), Some(sta(Gris, "nyfiken", titt)), Some(self.haller(Alg, e, 1., MAGE + 25., TALLRIK_HALV).0)];
            }
            "1e" => {   // älgen ställer ner stapeln på bordet framför sig och skjuter fram en tallrik i taget: till räven, till grisen. Sedan står den mallig och nöjd
                let (ner, slapp) = (stund(s, 0.2, 1.5, 0.5), ut(s, 0.6, 1.0));
                let (ga, gb) = (stund(s, 1.5, 2.8, 0.35), stund(s, 3.2, 4.4, 0.35));
                let st = ut(s, 5.0, 5.4);
                let mut e = sta(Alg, "glad", [-11. * ga.max(gb), 9. * ner + 6. * ga.max(gb)]); e.f = self.bl(Alg, &e.f, "mallig", st); e.p = self.bp(Alg, &e.p, "stolt", st);
                e.p.strack -= 0.1 * ner; e.p.bred += 0.03 * ner; e.p.luta -= 4. * ga.max(gb);
                // armen följer med åt vänster när tallriken åker iväg
                if s > 1.4 { (e.f, e.p) = ra.satt(&e.f, &e.p, 0, 12., ga.max(gb)); }
                let ta = 1. - ut(s, 1.0, 1.4);
                let (l, h) = self.stapel(c, e.clone(), ta, MAGE + 25. + 40. * ner, if slapp > 0. { 0 } else { 2 }, HEL[2]);
                // stapeln: från klövarna rakt ner på bordet, och sedan glider en i taget längs bordet, den översta först
                let bas = mix2(h, [X[2], 226.], slapp * slapp);
                let skjut = |till: f64, y0: f64, k: f64| [mix(bas[0], till, ut(k, 0., 1.)), mix(y0, 226., ut(k, 0.35, 0.6))];
                let (pa, pb) = (skjut(X[0] - 30., bas[1] - 34., lin(s, 1.6, 2.7)), skjut(X[1] - 30., bas[1], lin(s, 3.3, 4.3)));
                if slapp > 0. { sc.fram.push(tallrik(c, "s1", pb[0], pb[1], 0., HEL[2])); sc.fram.push(tallrik(c, "s2", pa[0], pa[1], 0., HEL[2])); }
                sc.fram.push(l);
                let mut a = sta(Rav, "glad", [8., 4.]); a.f = self.bl(Rav, &a.f, "jatteglad", stund(s, 2.6, 4.0, 0.2)); hopp(&mut a, s, 2.7, 55.);
                let mut b = sta(Gris, "glad", [8., 4.]); b.f = self.bl(Gris, &b.f, "jatteglad", stund(s, 4.2, 5.8, 0.2)); hopp(&mut b, s, 4.3, 55.);
                sc.fig = [Some(a), Some(b), Some(if ta > 0. { self.haller(Alg, e, ta, MAGE + 25. + 40. * ner, TALLRIK_HALV).0 } else { e })];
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
            "1y" => {   // älgen springer ut, ett klirr, och är tillbaka med en tallrik på klövarna. Klink på det tomma underlägget
                let q = sta(Alg, "glad", [0., 0.]);
                let mut e = if s < 1.6 { self.ga(q, Alg, X[2], 1950., s, 0.1, 1.5, SPRING, 1.) } else { self.ga(q, Alg, 1950., X[2], s, 2.0, 4.0, 120., 0.7) };
                let ner = stund(s, 4.1, 5.3, 0.4); e.f.titt[1] += 10. * ner; e.p.strack -= 0.1 * ner; e.p.bred += 0.03 * ner;
                e.f = self.bl(Alg, &e.f, "jatteglad", ut(s, 5.2, 5.4));
                if s >= 2.0 {
                    let (ta, slapp) = (1. - ut(s, 4.8, 5.2), ut(s, 4.4, 4.8));
                    let (l, h) = self.stapel(c, e.clone(), ta, MAGE + 25. + 40. * ner, if slapp > 0. { 0 } else { 1 }, HEL[2]);
                    if slapp > 0. { let p = mix2(h, [X[2] - 30., 226.], slapp * slapp); sc.fram.push(tallrik(c, "s1", p[0], p[1], 0., HEL[2])); }
                    sc.fram.push(l);
                    if ta > 0. { e = self.haller(Alg, e, ta, MAGE + 25. + 40. * ner, TALLRIK_HALV).0; }
                }
                sc.fig[2] = (!(1.5..2.0).contains(&s)).then_some(e);
                let titt = [10., 0.]; sc.fig[0] = Some(sta(Rav, "glad", titt)); sc.fig[1] = Some(sta(Gris, "glad", titt));
            }
            "1f" | "2f" => {   // älgens glada dans (2f: räven och grisen hoppar med)
                sc.fig[2] = Some(self.ror(Alg, "dansa", s, t));
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "jatteglad", [8., 0.]);
                    if namn == "2f" { for h0 in [0.5, 1.6, 2.7] { hopp(&mut q, s, h0 + 0.25 * n as f64, 55.); } }
                    sc.fig[n] = Some(q); }
            }
            "2c" | "2d" | "2e" => {   // älgen kommer gående sakta med tre muggar upp och ner på hornens spetsar, som gungar lite med stegen; 2d: närbild; 2e: halvnära, den bugar och muggarna hoppar av en i taget
                let u = if namn == "2d" { 5. + s } else if namn == "2e" { 7.5 + s } else { s };
                let mut e = self.ga(sta(Alg, "stolt", [-6., -4.]), Alg, 1950., X[2] + BAR, u, 0.2, 3.4, GAR, 0.5);
                if namn == "2e" { let bug = stund(s, 0.3, 5.6, 0.6); e.p.strack -= BUG * bug; e.p.bred += 0.05 * bug; e.p.upp = -bug; e.f.titt = [-6., -4. + 16. * bug]; sc.kam = NARA; }
                if namn == "2d" { sc.kam = [e.x, -640., 1.75]; }
                let zz = z(&sc);
                // muggarna gungar på spetsarna: i takt med stegen, och en stund efter att älgen har stannat
                let gung = if u < 3.4 { mjuk((u - 0.2) / 0.5) } else { (-0.9 * (u - 3.4)).exp() };
                for n in [2, 1, 0] {
                    let sving = 4. * gung * (4.2 * u - 0.7 * n as f64).sin();
                    let (t0, d) = [(0.9, 1.2), (2.2, 1.3), (3.6, 1.4)][n];
                    let k = if namn == "2e" { lin(s, t0, t0 + d) } else { 0. };
                    let (bild, _, v) = Self::mugg_pa_horn(c, &e, n, sving, 0., zz);
                    if k <= 0. { sc.fram.push(bild); continue; }
                    // av hornet: först rakt upp från spetsen, sedan i en båge över huvudet
                    let topp: f64 = -830.;
                    if k < 0.16 { sc.fram.push(Self::mugg_pa_horn(c, &e, n, sving, 95. * ut(k, 0., 0.16), zz).0); continue; }
                    let start = Self::mugg_pa_horn(c, &e, n, sving, 95., zz).1;
                    let kk = lin(k, 0.16, 1.);
                    let w = mix(MUGG_HORN, MUGG, kk); let mal = [RAD[n] + (MITT[0] - 330.) * MUGG / 804., 300. - (655. - MITT[1]) * MUGG / 804.];
                    let p = av_hornet(start, e.x - 330., topp.min(start[1]), mal, kk);
                    sc.fram.push(mugg_fri(c, &format!("h{n}"), p, w, mix(v, 360., ut(kk, 0.05, 0.75)), zz));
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
                let e = self.ga(e, Alg, X[2], 1950., s, 3.6, 5.0, SPRING, 1.);
                sc.fig[2] = (s < 5.).then_some(e);
                let titt = [10., -3.]; sc.fig[0] = Some(sta(Rav, "nyfiken", titt)); sc.fig[1] = Some(sta(Gris, "nyfiken", titt));
            }
            "3c" | "3d" => {   // älgen kommer gående med ett fat bullar på klövarna, räven och grisen sträcker på sig; 3d: närbild på fatet
                let u = if namn == "3d" { 4.8 + s } else { s };
                let e = self.ga(sta(Alg, "jatteglad", [0., 0.]), Alg, 1950., X[2], u, 0.2, 2.8, GAR, 0.7);
                if namn == "3d" { sc.kam = [X[2], -400., 1.6]; }   // fatet och hela älgens ansikte
                let zz = z(&sc);
                let (e, h) = self.haller(Alg, e, 1., MAGE + 25., 178.);
                let y = h[1] + 62.;
                sc.fram.push(sak(c, "fat", "tallrik.png", [496., 545.], [h[0], y], 400. / 992., 0., zz));
                for (n, dx) in [-126., -42., 42., 126.].into_iter().enumerate() { sc.fram.push(bulle(c, &format!("fb{n}"), h[0] + dx, y - 62. - 8. * (n % 2) as f64, 118., zz)); }
                sc.fram.push(klovar(c, Alg, &e));
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "jatteglad", [10., -8.]); q.p = self.bp(d, &q.p, "strack", ut(u, 1.4, 1.9)); sc.fig[n] = Some(q); }
                sc.fig[2] = Some(e);
            }
            "v1" => {   // halvnära. Älgen ser på den sista bullen, in i kameran, och så hoppar bullen upp i klövarna: älgen lyfter den mot munnen och gapar …
                sc.kam = NARA;
                let (ser, kam, ta, lyft, gap) = (stund(s, 0.2, 1.6, 0.3).max(ut(s, 2.8, 3.1)), stund(s, 1.5, 2.9, 0.3), ut(s, 3.2, 3.8), ut(s, 4.1, 4.7), ut(s, 4.3, 4.8));
                let mut e = sta(Alg, "glad", [0., 0.]);
                e.f.titt = mix2([-11. * ser, 10. * ser], [0., 8.], ta); e.f = self.bl(Alg, &e.f, "busig", kam); gapa(&mut e.f, gap);
                let (e, h) = self.haller(Alg, e, ta, mix(MAGE, self.vid_munnen(Alg, BULLE_HAND, 0.) + 26., lyft), BULLE_HAND / 2. - 4.);
                sc.fat = Some(if ta > 0. { 0 } else { 1 });
                if ta > 0. { let b = mix2([FAT[0], FAT[1] - 20. - 0.49 * BULLE], h, ta); sc.fram.push(bulle_bett(c, "sista", [b[0], b[1] - 110. * (PI * ta).sin()], mix(BULLE, BULLE_HAND, ta), 0., false, NARA[2])); sc.fram.push(klovar(c, Alg, &e)); }
                sc.fig[2] = Some(e);
                // räven och grisen ser på bullen, följer den med blicken och gör stora ögon när älgen gapar
                for (n, d) in [Rav, Gris].into_iter().enumerate() { let mut q = sta(d, "nyfiken", mix2([10., 7.], [10., -1.], ta)); q.f = self.bl(d, &q.f, "overraskad", gap); sc.fig[n] = Some(q); }
            }
            "v2" => {   // pip! En liten fågel landar på hornet. Älgen stannar mitt i gapet, ser upp och sänker bullen från munnen
                sc.kam = NARA;
                let (gap, upp) = (1. - ut(s, 0.6, 1.1), ut(s, 0.9, 1.3));
                let mut e = sta(Alg, "glad", [0., 0.]);
                e.f.titt = mix2([0., 8.], [7., -13.], ut(s, 0.5, 1.1)); e.f = self.bl(Alg, &e.f, "overraskad", 1. - gap); if gap > 0.5 { gapa(&mut e.f, gap); } e.p.upp = 0.5 * upp;
                let (e, h) = self.haller(Alg, e, 1., mix(self.vid_munnen(Alg, BULLE_HAND, 0.) + 26., MAGE, ut(s, 1.0, 1.6)), BULLE_HAND / 2. - 4.);
                sc.fat = Some(0); sc.fram.push(bulle_bett(c, "sista", h, BULLE_HAND, 0., false, NARA[2])); sc.fram.push(klovar(c, Alg, &e));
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
                let (e, h) = self.haller(Alg, e, 1., MAGE, BULLE_HAND / 2. - 4.);
                sc.kam = [e.x + 280., -545., 1.5]; sc.fat = Some(0); sc.fram.push(bulle_bett(c, "sista", h, BULLE_HAND, 0., false, 1.5)); sc.fram.push(klovar(c, Alg, &e));
                let k = ut(s, 0.5, 1.4); let hn = horn(&e);
                sc.fagel = Some(fagel_min(c, hn[0], hn[1], 0.2, 14. * k, 0.3 * k, 0., t, k));
                sc.fig[2] = Some(e);
            }
            "v4" => {   // halvnära. Älgen ser på bullen, ser på fågeln och blir glad. Den böjer sig och lägger bullen på bordet bredvid sig, och fågeln flyger ner till den
                sc.kam = NARA;
                let (pa_b, pa_f, glad, boj, slapp) = (stund(s, 0.2, 1.1, 0.25), stund(s, 0.9, 2.0, 0.25), ut(s, 1.6, 1.9), stund(s, 2.0, 3.5, 0.5), ut(s, 2.5, 3.1));
                let mut e = sta(Alg, "glad", [0., 0.]);
                e.f.titt = [7. * pa_f + 10. * ut(s, 2.0, 2.5), 10. * pa_b - 13. * pa_f + 9. * ut(s, 2.0, 2.5)]; e.p.upp = 0.5 * pa_f;
                e.f = self.bl(Alg, &e.f, "jatteglad", glad);
                e.p = self.bp(Alg, &e.p, "ner", boj); e.p.strack -= 0.1 * boj; e.p.bred += 0.03 * boj;
                let (e, h) = self.haller(Alg, e, 1. - ut(s, 3.0, 3.4), MAGE + 50. * boj.max(ut(s, 2.0, 2.5)), BULLE_HAND / 2. - 4.);
                // bullen lämnar klövarna när älgen är längst ner och landar på bordet till höger om älgen
                sc.fat = Some(0); sc.fbulle = if slapp >= 1. { BULLE } else { 0. };
                if slapp < 1. { let b = mix2(h, [FBULLE[0], FBULLE[1] - 0.49 * BULLE], slapp); sc.fram.push(bulle_bett(c, "sista", [b[0], b[1] - 70. * (PI * slapp).sin()], mix(BULLE_HAND, BULLE, slapp), 0., false, NARA[2])); }
                if s < 3.4 { sc.fram.push(klovar(c, Alg, &e)); }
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
            "v7" => {   // alla äter. 3,1–6,4 s närbild på älgen, som tar en tugga till, tuggar och blir jätteglad; sedan närbild på fågeln, som pickar hack i sin bulle
                if s >= 6.4 { sc.kam = FNARA; } else if s >= 3.1 { sc.kam = [X[2], -405., 1.9]; }
                let zz = z(&sc);
                for (n, d) in [Rav, Gris, Alg].into_iter().enumerate() {
                    // armarna kommer fram, bullen hoppar upp från tallriken och landar i klövarna. Djuren tar sina tuggor efter varandra
                    let s = s - [0., 0.35, 0.15][n];
                    let (ta, upp) = (ut(s, 0.1, 0.5), ut(s, 0.25, 0.85));
                    let (q, h, bett) = self.ater(d, sta(d, "glad", [0., 0.]), s, ta, &[1.45, 4.05]);
                    let b = mix2([X[n] - 30., 206. - 0.49 * BULLE], h, upp);
                    sc.fram.push(bulle_bett(c, &format!("b{n}"), [b[0], b[1] - 80. * (PI * upp).sin()], mix(BULLE, BULLE_HAND, upp), bett, false, zz));
                    sc.fram.push(klovar(c, d, &q));
                    for t0 in [1.45, 4.05] { sc.fram.push(smulor([h[0], h[1] - 60.], s - t0, 1.)); }
                    sc.fig[n] = Some(q);
                }
                // fågeln pickar tre gånger i närbilden, och för varje pick blir det ett hack i bullen
                const PICK: [f64; 3] = [7.0, 7.75, 8.5];
                let pick = PICK.into_iter().map(|p| stund(s, p - 0.22, p + 0.25, 0.2)).fold(0., f64::max);
                sc.lagt[2] = 0; sc.fbulle = 0.;
                sc.fram.push(bulle_bett(c, "sista", [FBULLE[0], FBULLE[1] - 0.49 * BULLE], BULLE, PICK.into_iter().map(|p| ut(s, p, p + 0.08)).sum(), true, zz));
                for p in PICK { sc.fram.push(smulor([FBULLE[0] + 72., FBULLE[1] - 70.], s - p, 0.45)); }
                sc.fagel = None; sc.fram.push(fagel_pick(c, FAGEL[0], FAGEL[1], 0.17, 42. * pick, 0.6 * PICK.into_iter().map(|p| stund(s, p - 0.2, p + 0.02, 0.08) + stund(s, p + 0.3, p + 0.55, 0.08)).fold(0., f64::max), t));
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
        // lagren bakifrån och fram: djuren med skuggor, bordet, fågelns plats, det kritan ritar, det dukade, fatet, fågeln, det som bärs och flyger
        let zz = sc.kam[2];
        if zz != HEL[2] { sc.skarm.clear(); }   // närbilderna har inget märke i hörnet
        let mut l = vec![];
        for (n, d) in [Rav, Gris, Alg].into_iter().enumerate() { if let Some(q) = &sc.fig[n] {
            l.push(svgr!(<ellipse cx={q.x} cy="-2" rx="215" ry="24" fill="#000" opacity={0.1 * (1. + q.p.lyft / 300.).clamp(0.4, 1.)} />)); l.push(djur(c, d, q, 1., zz, t)); } }
        l.push(bordet(3));
        if sc.plats4 > 0. { l.push(fagelplats(sc.plats4)); }
        l.append(&mut sc.bak);
        for n in 0..3 {
            if n < sc.lagt[0] { l.push(tallrik(c, &format!("t{n}"), X[n] - 30., 226., 0., zz)); }
            if n < sc.lagt[2] { l.push(bulle(c, &format!("b{n}"), X[n] - 30., 206., sc.bulle_w, zz)); }
            if n < sc.lagt[1] { l.push(mugg(c, &format!("m{n}"), X[n] + 128., 222., 0., zz)); }
        }
        if let Some(n) = sc.fat { l.push(tallrik(c, "fat", FAT[0], FAT[1], 0., zz)); if n > 0 { l.push(bulle(c, "sista", FAT[0], FAT[1] - 20., BULLE, zz)); } }
        if sc.fbulle > 0. { l.push(bulle(c, "sista", FBULLE[0], FBULLE[1], sc.fbulle, zz)); }
        if sc.fagel.is_none() && ef("v4") && namn != "v7" && !ef("s2") { sc.fagel = Some(fageln(c, FAGEL[0], FAGEL[1], 0.17, 0., 0., 0., t)); }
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
            l.push(underlagg(o[n], 350., 360.));
            let (dy, sk) = if n < 2 { skutt(t, at("1r", 0.5 + n as f64), ORD) } else { (0., 1.) };
            l.push(if n < 2 || t >= at("1z", 0.) { tallrik_ovan(o[n] - 30., UY + 26. + dy, 118. * sk) } else { tallrik_sil(o[n] - 30., UY + 26., 118.) });
        }
        if fyra { l.push(underlagg(o[3], 210., 230.)); }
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
        (Bak::Bord, vec![], l)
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
                // uppifrån: bordets skiva med några svaga ådror
                Bak::Bord => svgr!(<g><rect width="1920" height="1080" fill={TRA} />
                    <path d="M-20 62 Q500 48 1040 60 M1180 352 Q1560 366 1940 350 M-20 742 Q300 756 620 744 M900 1036 Q1400 1022 1940 1038 M60 1050 H420" fill="none" stroke="#DDAF74" stroke-width="6" stroke-linecap="round" opacity="0.5" /></g>),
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
