//! Delarna som alla v2-figurer delar, rad för rad ur verktyg/rigg-motor.js: ligga/golv (kroppRita), tandmunnen (tandmun,
//! tandmunRita), tandborsten (borsteBild, borstMal, borstGrepp, borstArm, borsteRita), tårarna (kansloRita) och saker i handen
//! (sakIn, handPunkt, sakRita) och kläderna (kladIn, kladRita). klaDel (rörelsen) finns inte: posen kommer färdig. Figurens
//! egna tal ges som argument.
//! Allt är avstängt när dess nycklar är 0 eller saknas. Så kopplas de in: prov/figur/README.md och alma.rs.
use super::{f1, par, tal};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2, mjuk};
use fframes::{FFramesContext, Svgr};
use serde::Deserialize;
use serde_json::Value;
use std::f64::consts::PI;

/// en nyckel ur posen som tal, `annars` när den saknas (JS `??`)
fn tal_eller(p: &Pose, k: &str, annars: f64) -> f64 { p.ovrigt.get(k).and_then(Value::as_f64).unwrap_or(annars) }

// ---------- 2D-matrisen (DOMMatrix) ----------

/// [a, b, c, d, e, f] som i SVG: x' = a·x + c·y + e, y' = b·x + d·y + f
#[derive(Clone, Copy)]
pub struct Matris(pub [f64; 6]);

impl Matris {
    pub const ETT: Self = Self([1., 0., 0., 1., 0., 0.]);
    /// en transform-sträng som modulen själv byggt: translate, rotate(a [cx cy]), scale, skewX, matrix
    pub fn las(s: &str) -> Self {
        let mut m = Self::ETT;
        for bit in s.split(')') {
            let Some((namn, arg)) = bit.split_once('(') else { continue };
            let v: Vec<f64> = arg.split([' ', ',']).filter_map(|x| x.parse().ok()).collect();
            let g = |i: usize, annars: f64| v.get(i).copied().unwrap_or(annars);
            let n = match namn.trim() {
                "translate" => Self([1., 0., 0., 1., g(0, 0.), g(1, 0.)]),
                "scale" => Self([g(0, 1.), 0., 0., g(1, g(0, 1.)), 0., 0.]),
                "rotate" => {
                    let (s, c) = g(0, 0.).to_radians().sin_cos();
                    let (x, y) = (g(1, 0.), g(2, 0.));
                    Self([c, s, -s, c, x - c * x + s * y, y - s * x - c * y])
                }
                "matrix" => Self([g(0, 1.), g(1, 0.), g(2, 0.), g(3, 1.), g(4, 0.), g(5, 0.)]),
                "skewX" => Self([1., 0., g(0, 0.).to_radians().tan(), 1., 0., 0.]),
                _ => Self::ETT,
            };
            m = m.gang(n);
        }
        m
    }
    /// self · o (o används först på punkten)
    pub fn gang(self, o: Self) -> Self {
        let ([a, b, c, d, e, f], [g, h, i, j, k, l]) = (self.0, o.0);
        Self([a * g + c * h, b * g + d * h, a * i + c * j, b * i + d * j, a * k + c * l + e, b * k + d * l + f])
    }
    pub fn punkt(&self, [x, y]: [f64; 2]) -> [f64; 2] {
        let [a, b, c, d, e, f] = self.0;
        [a * x + c * y + e, b * x + d * y + f]
    }
    pub fn invers(&self) -> Self {
        let [a, b, c, d, e, f] = self.0;
        let det = a * d - b * c;
        Self([d / det, -b / det, -c / det, a / det, (c * f - d * e) / det, (b * e - a * f) / det])
    }
    /// sakGrader
    pub fn grader(&self) -> f64 { self.0[1].atan2(self.0[0]).to_degrees() }
}

// ---------- Ligga och golv (kroppRita) ----------

/// Det kroppRita lägger FÖRE figurens transform (.figuren): trappans höjd (golv[0]) och liggvridningen (ligg, grader) kring
/// kroppens mitt. kropp = [cx, cy, rx, ry] (RORELSE.lagga.kropp i figurens uttryck.html, annars [512, 506, 290, 326]).
/// Tom sträng när figuren varken ligger eller står på ett steg. Skuggan ritas inte i Rust.
pub fn kropp(f: &Ansikte, p: &Pose, [cx, cy, rx, ry]: [f64; 4], fotter: f64) -> String {
    let (a, g) = (tal(&p.ovrigt, "ligg"), par(&p.ovrigt, "golv")[0]);
    let mut pre = if g != 0. { format!("translate(0 {}) ", f1(-g)) } else { String::new() };
    if a != 0. {
        let (sx, sy, (rs, rc)) = (1. + p.bred, f.strack + p.strack, a.to_radians().sin_cos());
        let my = cy - (sy - 1.) * (fotter - cy) + p.sank; // kroppens mitt efter sträckningen och sjunket
        let dy = ry * sy - (rx * sx * rs).hypot(ry * sy * rc); // ellipsens lägsta punkt stannar på golvet
        pre += &format!("translate(0 {}) rotate({} {} {}) ", f1(dy), f1(a), f1(cx + p.x), f1(my + p.lyft));
    }
    pre
}

// ---------- Tandmunnen (tandmun, tandmunRita) ----------

const MATT: [f64; 3] = [242., 226., 172.];
const BLANK: [f64; 3] = [255., 255., 255.];
const MUN: [f64; 3] = [196., 84., 92.];

/// en tands form i övre raden (tandmun:s form: langa, spetsiga, mjuka); nedre raden är alltid rund
#[derive(Clone, Copy, PartialEq)]
pub enum Tand { Rund, Lang, Spets, Mjuk }

fn rgb(a: [f64; 3], b: [f64; 3], k: f64) -> String {
    let c = |i: usize| mix(a[i], b[i], k).round();
    format!("rgb({},{},{})", c(0), c(1), c(2))
}

/// tandMatt: gapets överkant, underkant och tändernas höjd ur mun = [rx, ry, d, my] (bredden, som beror på antalet, räknas i tandmun)
pub fn tand_matt([_, ry, d, my]: [f64; 4]) -> (f64, f64, f64) {
    let (ovre, nedre) = (my - ry * (1. - d), my + ry);
    let h = nedre - ovre;
    (ovre, nedre, 15f64.max(0.24 * h).min(h / 2. + 1.))
}

/// gapets färg: varmt rosaröd när tänderna syns (f.tand); bas = figurens MUNFARG
pub fn mun_farg(f: &Ansikte, bas: [f64; 3]) -> String { rgb(bas, MUN, kl(0., 1., tal(&f.ovrigt, "tand"))) }

/// Tandraden som en båge in i munnen (f.tandBage, bara 116:s häst): tand j av n i raden, mitten och bredden i delar av rx och hur
/// långt bak den sitter (0 framme … 1 längst bak). j = −1 och n är en extra kindtand på var sida, längst in.
pub fn tand_bage(n: usize, j: f64) -> (f64, f64, f64) {
    let kant = |k: f64| 0.94 * ((2. * k / n as f64 - 1.) * 62f64.to_radians()).sin() / 77.5f64.to_radians().sin();
    let (a, b, v) = (kant(j), kant(j + 1.), ((2. * (j + 0.5) / n as f64 - 1.) * 62f64).to_radians());
    ((a + b) / 2., b - a, (1. - v.cos()) / 0.65)
}

/// Lagren efter den öppna munnen i .munnen: tungan och tänderna klippta av munnen, munkanten och glansstjärnan. Munnen själv,
/// framtänderna och linjerna ritar figuren (leendets linje tonas med 1 − kl((rx − 4) / 10)). cx munnens mitt, mun = [rx, ry, d, my]
/// med my i figurens ruta, mun_d = gapets path, kant = tandmun(id, kant), form = övre radens tänder: N (TANDMUN.antal) är
/// antalet per rad, fyra hos alla utom alligatorn (åtta), och f.tander har 2 × N värden.
pub fn tandmun<'a, const N: usize>(namn: &str, f: &Ansikte, cx: f64, mun: [f64; 4], mun_d: &str, kant: Option<&'static str>, form: [Tand; N]) -> Svgr<'a> {
    let [rx, ry, _, my] = mun;
    let (tand, tunga, glimt) = (tal(&f.ovrigt, "tand"), tal(&f.ovrigt, "tunga"), tal(&f.ovrigt, "glimt"));
    let tand_nere = f.ovrigt.get("tandNere").and_then(Value::as_f64).unwrap_or(1.);
    let ((ovre, nedre, th), tw) = (tand_matt(mun), 1.7 * rx / N as f64);
    // f.tandGlans > 0 (113, utelämnad i andra filmer): glansen är ett mjukt streck längs tandens kant i stället för en rund prick
    let glansbage = tal(&f.ovrigt, "tandGlans") > 0.;
    // tänderna och tungan tonar in först när munnen är så öppen att de går att läsa
    let las = kl(0., 1., (rx - 40.) / 10.) * kl(0., 1., (nedre - ovre - 18.) / 8.);
    // f.tandBage (116:s häst, utelämnad i andra filmer): raden går i en båge in i munnen, med en extra kindtand på var sida längst in.
    // Tänderna bak är mindre, sitter längre in från läppen och är lite skuggade, och tandköttet syns ovanför dem.
    let bage = tal(&f.ovrigt, "tandBage") > 0.;
    let (tw0, th0) = (tw, th);
    let ordning: Vec<(usize, f64)> = if bage { let mut o: Vec<_> = (0..2).flat_map(|r| (-1..=N as i32).map(move |k| (r * N + k.clamp(0, N as i32 - 1) as usize, k as f64))).collect();
        o.sort_by(|a, b| tand_bage(N, b.1).2.total_cmp(&tand_bage(N, a.1).2)); o } else { (0..2 * N).map(|j| (j, (j % N) as f64)).collect() };
    let tander: Vec<Svgr<'a>> = if tand * las > 0. { ordning.into_iter().map(|(j, k)| {
        let rad = j >= N;
        let (bx, bw, bak) = if bage { tand_bage(N, k) } else { (0., 0., 0.) };
        let (tw, th) = if bage { (bw * rx + 1.5, th0 * (1.12 - 0.55 * bak)) } else { (tw0, th0) };
        let tx = if bage { cx + bx * rx } else { cx - 0.85 * rx + (k + 0.5) * tw };
        let kurva = (1. - ((tx - cx) / if rx != 0. { rx } else { 1. }).powi(2)).max(0.).sqrt();
        let ty = if rad { my + ry * kurva - th } else { ovre + if ovre < my { (my - ovre) * (1. - kurva) } else { 0. } - 4. };
        let ty = ty + 0.3 * th0 * bak * if rad { -1. } else { 1. };
        let bl = f.ovrigt.get("tander").and_then(|v| v.get(j)).and_then(Value::as_f64).unwrap_or(0.);
        let form = if rad { Tand::Rund } else { form[j] };
        let r = match form { Tand::Spets => 0.2, Tand::Mjuk => 0.28, _ => 0.34 } * tw;
        let luft = if bage { 0.07 * tw } else { 2.5 };
        let (x0, x1, y0) = (tx - tw / 2. + luft + r, tx + tw / 2. - luft - r, ty + r);
        let y1 = ty + th + 4. - r + if form == Tand::Lang { 0.8 * th } else { 0. };
        let spets = |a: f64, b: f64| format!("M{} {} L{} {} L{} {} L{} {} L{} {}Z", f1(x0), f1(y0), f1(x1), f1(y0), f1(x1), f1(ty + a * th), f1(tx), f1(ty + b * th), f1(x0), f1(ty + a * th));
        let d = match form {
            Tand::Spets => spets(0.5, 1.45),
            Tand::Mjuk => spets(0.7, 1.2),
            _ => format!("M{} {} L{} {} L{} {} L{} {}Z", f1(x0), f1(y0), f1(x1), f1(y0), f1(x1), f1(y1), f1(x0), f1(y1)),
        };
        let farg = { let k = 1. - 0.13 * bak; rgb(MATT.map(|v| v * k), BLANK.map(|v| v * k), bl) };
        let (gx, gy, gr) = (tx - tw * 0.18, ty + th * if rad { 0.45 } else { 0.55 }, 3.2f64.max(0.15 * tw));
        let op = tand * las * if rad { tand_nere } else { 1. };
        let kott: Svgr<'a> = if bage { let y = if rad { ty + 0.75 * th } else { ty - 0.9 * th0 };
            fframes::svgr!(<rect x={tx - tw / 2. + 0.75} y={y} width={tw - 1.5} height={1.15 * th0} fill="#e8848f" />) } else { Svgr::empty() };
        let bild = fframes::svgr!(<g opacity={op}>{kott}
            <path d={d} fill={farg.clone()} stroke={farg} stroke-width={2. * r} stroke-linejoin="round" />
            {if glansbage { let (a, b, h) = (tx - 0.29 * tw, ty + th * if rad { 0.1 } else { 0.42 }, 0.36 * th);
                fframes::svgr!(<path d={format!("M{} {} Q{} {} {} {}", f1(a), f1(b), f1(a - 0.01 * tw), f1(b + h), f1(a + 0.13 * tw), f1(b + 1.25 * h))} fill="none" stroke="#c9ebfb" stroke-width={0.1 * tw} stroke-linecap="round" opacity={kl(0., 1., 2. * bl - 1.)} />) }
            else { fframes::svgr!(<circle cx={gx} cy={gy} r={gr} fill="#cfeeff" opacity={if bl > 0.5 { 1. } else { 0. }} />) }}
        </g>);
        // f.tandPop (113, utelämnad i andra filmer): tanden sväller kring sin mitt, 0 = vanlig storlek, ett tal per tand som f.tander
        match f.ovrigt.get("tandPop").and_then(|v| v.get(j)).and_then(Value::as_f64) {
            Some(q) if q != 0. => { let (mx, my) = (tx, ty + th / 2.); fframes::svgr!(<g transform={format!("translate({} {}) scale({}) translate({} {})", f1(mx), f1(my), f1(1. + q), f1(-mx), f1(-my))}>{bild}</g>) }
            _ => bild,
        }
    }).collect() } else { vec![] };
    let tunga: Svgr<'a> = if tunga * las > 0. {
        fframes::svgr!(<ellipse cx={cx} cy={nedre - 2.} rx={0.62 * rx} ry={0.5 * ry} fill="#f6a6b0" opacity={tunga * las} />)
    } else { Svgr::empty() };
    let kant: Svgr<'a> = match kant {
        Some(farg) if tand > 0. => fframes::svgr!(<path d={mun_d.to_string()} fill="none" stroke={farg} stroke-width="3" stroke-linejoin="round" opacity={tand} />),
        _ => Svgr::empty(),
    };
    // glansstjärnan växer fram och krymper på andra tanden uppe
    let stjarna: Svgr<'a> = if glimt > 0. && glimt < 1. {
        let tr = format!("translate({} {}) scale({})", f1(cx + 0.2125 * rx + 0.5 * tw), f1(ovre + 2.), f1((PI * glimt).sin()));
        fframes::svgr!(<path d="M0 -24 Q3 -3 24 0 Q3 3 0 24 Q-3 3 -24 0 Q-3 -3 0 -24Z" transform={tr} fill="#fff" stroke="#6fc3ee" stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };
    // skumskägget (f.ovrigt.skagg 0–1, 113 "lite mer"): vita skumklot i ett U under underläppen, från mungipa till mungipa och
    // fylligast under hakan. Det växer från mitten och ut. Det ligger i ansiktets lager, så borsten och armarna hamnar framför.
    let skagg: Svgr<'a> = match tal(&f.ovrigt, "skagg") {
        g if g > 0. => {
            let (r0, a, b) = (17., rx + 12., 1.33 * ry + 14.);
            let n = (2.4 * a / r0).round().max(3.) as usize;
            let rad = |m: usize, v0: f64, v1: f64, ka: f64, dy: f64, kr: f64, sen: f64| (0..=m).map(move |k| {
                let v = PI * (v0 + (v1 - v0) * k as f64 / m as f64);
                [cx + ka * a * v.cos(), my + b * v.sin() + dy, kr * r0 * (0.75 + 0.45 * v.sin()), sen + (v / PI - 0.5).abs() * 2.]
            });
            let klot: Vec<[f64; 4]> = rad(n, 0., 1., 1., 0., 1., 0.).chain(rad(n / 3, 0.3, 0.7, 0.92, 0.95 * r0, 0.8, 0.3)).collect();
            let ring = |dr: f64| klot.iter().map(|&[x, y, r, sen]| {
                let q = kl(0., 1., (1.6 * g - sen) / 0.3);
                fframes::svgr!(<circle cx={x} cy={y} r={(r + dr) * q * q * (3. - 2. * q) * (1. + 0.2 * (PI * q).sin())} />)
            }).collect::<Vec<Svgr<'a>>>();
            fframes::svgr!(<g><g fill="#c4e1f0">{ring(3.)}</g><g fill="#fff">{ring(0.)}</g></g>)
        }
        _ => Svgr::empty(),
    };
    let (id, url) = (format!("{namn}-mun"), format!("url(#{namn}-mun)"));
    fframes::svgr!(<g>
        <clipPath id={id}><path d={mun_d.to_string()} /></clipPath>
        <g clip-path={url}>{tunga}{tander}</g>
        {skagg}{kant}{stjarna}
    </g>)
}

// ---------- Tandborsten (borsteBild, borstMal, borstGrepp, borstArm, borsteRita) ----------

const GREP: [f64; 2] = [700., 150.];
const HUVUD: [f64; 2] = [115., 95.];
const SK: f64 = 0.28;

/// figurens borstarm (BORSTARM i uttryck.html) och dess egna TANDMUN-tal (langd standard 1, bubbDx 0)
pub struct Borste { pub axel: f64, pub l: f64, pub lut: f64, pub langd: f64, pub bubb_dx: f64 }

/// borstMal: borsthuvudets plats i ansiktets ruta, mun = [rx, ry, d, my] med my i figurens ruta
pub fn borst_mal(p: &Pose, cx: f64, mun: [f64; 4]) -> [f64; 2] {
    let (ovre, nedre, th) = tand_matt(mun);
    [cx + tal(&p.ovrigt, "borstX") * mun[0], (ovre + nedre) / 2. + tal(&p.ovrigt, "borstY") * (nedre - ovre - th) / 2. + tal(&p.ovrigt, "borstNer")]
}

/// borstGrepp: handens plats, en borstlängd från målet
pub fn borst_grepp(b: &Borste, mal: [f64; 2]) -> [f64; 2] {
    let l = (GREP[0] - HUVUD[0]).hypot(GREP[1] - HUVUD[1]) * SK * b.langd;
    let (s, c) = b.lut.to_radians().sin_cos();
    [mal[0] - l * c, mal[1] - l * s]
}

/// borstArm: vänstra armens (dx, y0) så att handen hamnar i greppet, blandat med posens borste. Oförändrade när borste är 0.
pub fn borst_arm(b: &Borste, p: &Pose, grepp: [f64; 2], vinkel: f64, (px, py): (f64, f64), sx: f64, dx: f64, y0: f64) -> (f64, f64) {
    let k = tal(&p.ovrigt, "borste");
    if k == 0. { return (dx, y0); }
    let (s, c) = (b.axel + vinkel).to_radians().sin_cos();
    (mix(dx, grepp[0] - 0.8 * b.l * c - px - (sx - 1.) * (px - 512.), k), mix(y0, grepp[1] - 0.8 * b.l * s - py, k))
}

/// borsteBild + borsteRita: borsten med skummet (bilden tandborsten.png) och bubblorna. Lagret: efter .kropp, före benen och
/// armarna framför, så att handen hamnar ovanpå skaftet.
pub fn borste<'a>(ctx: &FFramesContext<'a, '_>, b: &Borste, p: &Pose, grepp: [f64; 2], mal: [f64; 2]) -> Svgr<'a> {
    let [gx, gy] = grepp;
    let syns = tal(&p.ovrigt, "borste") > 0.5 && p.fram[0] > 0.85;
    // posens borstBild: samma borste i en annan färg (samma form och mått som tandborsten.png), t.ex. en per djur i 113
    let fil = p.ovrigt.get("borstBild").and_then(Value::as_str).unwrap_or("tandborsten.png");
    let borsten: Svgr<'a> = match ctx.get_image(fil).filter(|_| syns) {
        Some(im) => {
            let vin = ((mal[1] - gy).atan2(mal[0] - gx) - (HUVUD[1] - GREP[1]).atan2(GREP[0] - HUVUD[0])).to_degrees() + tal(&p.ovrigt, "borstV");
            let sk = SK * b.langd;
            let tr = format!("translate({} {}) rotate({}) scale({} {}) translate({} {})", f1(gx), f1(gy), f1(vin), -sk, sk, -GREP[0], -GREP[1]);
            let skum = kl(0., 1., tal(&p.ovrigt, "skum"));
            let skum: Svgr<'a> = if skum > 0. {
                let tr = format!("translate(118 40) scale({}) translate(-118 -40)", f1(skum));
                let klot: Vec<Svgr<'a>> = [[62., 30., 34.], [122., 6., 40.], [176., 34., 30.], [112., 52., 26.]].iter()
                    .map(|&[x, y, r]: &[f64; 3]| fframes::svgr!(<circle cx={x} cy={y} r={r} />)).collect();
                fframes::svgr!(<g transform={tr} fill="#fff" stroke="#cfe6f2" stroke-width="7">{klot}</g>)
            } else { Svgr::empty() };
            fframes::svgr!(<g transform={tr}><image href={im.href()} width="877" height="238" />{skum}</g>)
        }
        None => Svgr::empty(),
    };
    // bubblorna (posens bubblor = { k, t }): sex små som stiger lugnt från borsthuvudet och tonar bort
    let tal_i = |n: &str| p.ovrigt.get("bubblor").and_then(|v| v.get(n)).and_then(Value::as_f64).unwrap_or(0.);
    let (k, t) = (tal_i("k"), tal_i("t"));
    let bubblor: Vec<Svgr<'a>> = if k > 0.01 { (0..6).map(|i| {
        let n = i as f64;
        let a = (t * 0.42 + n / 6.) % 1.;
        let r = (5. + 3. * (i % 3) as f64) * (0.7 + 0.5 * a);
        let x = mal[0] + b.bubb_dx * (0.35 + 0.65 * a) + if i % 2 == 1 { 1. } else { -1. } * (8. + 7. * (i % 3) as f64) + 9. * (a * 5. + n * 1.7).sin();
        let y = mal[1] - 22. - 120. * a;
        let o = k * (PI * a).sin().max(0.).sqrt();
        let bage = format!("M{} {} A{} {} 0 0 1 {} {}", f1(x - 0.55 * r), f1(y - 0.15 * r), f1(0.6 * r), f1(0.6 * r), f1(x - 0.1 * r), f1(y - 0.58 * r));
        fframes::svgr!(<g opacity={o}><circle cx={x} cy={y} r={r} fill="#e6f6fc" fill-opacity="0.45" stroke="#fff" stroke-width="2.2" />
            <path d={bage} fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" /></g>)
    }).collect() } else { vec![] };
    fframes::svgr!(<g>{borsten}{bubblor}</g>)
}

// ---------- Tårarna (kansloRita) ----------

/// Gruppen .kanslor, sist i .drag: pölen under ögat, tungan (figurens egen, `tunga`) och tårarna. ogon och kinder = figurens OGON
/// och KINDER, ogon_ry = KANSLOR.ogonRy, annars OGONR[1], annars 25.
pub fn kanslor<'a>(f: &Ansikte, ogon: [[f64; 2]; 2], kinder: [[f64; 2]; 2], ogon_ry: f64, tunga: Svgr<'a>) -> Svgr<'a> {
    let [ak, fas] = par(&f.ovrigt, "tar");
    let ry = ogon_ry;
    let oga = |i: usize| (ogon[i][0] + f.titt[0], ogon[i][1] + f.ogon_y + f.titt[1] * 0.5 + ry * (f.ogon_s[1] - 1.));
    let n = if ak > 0.001 { 2 } else { 0 };
    let pool: Vec<Svgr<'a>> = (0..n).map(|i| {
        let (ex, ey) = oga(i);
        let d = format!("M{} {} Q{} {} {} {}", f1(ex - 0.52 * ry), f1(ey + ry - 1.), f1(ex), f1(ey + ry + 8.), f1(ex + 0.52 * ry), f1(ey + ry - 1.));
        fframes::svgr!(<path d={d} opacity={kl(0., 1., ak * 3.)} fill="none" stroke="#bfe7fb" stroke-width="7" stroke-linecap="round" />)
    }).collect();
    let tarar: Vec<Svgr<'a>> = (0..n).map(|i| {
        let ((ex, ey), [kx, ky], s) = (oga(i), kinder[i], if i == 1 { 1. } else { -1. });
        let u = (fas + 0.5 * i as f64).rem_euclid(1.);
        let y0 = ey + ry + 6.;
        let y1 = (y0 + 36.).max(ky + 28.);
        let (x0, x1) = (ex + s * 7., ex + (kx - ex) * 0.45 + s * 4.);
        let o = ak * kl(0., 1., u / 0.12) * kl(0., 1., (1. - u) / 0.3);
        let sk = (0.6 + 0.4 * kl(0., 1., u / 0.25)) * 13. / 10.; // KANSLOR0.tarB
        let tr = format!("translate({} {}) scale({})", f1(x0 + (x1 - x0) * u), f1(y0 + (y1 - y0) * (0.55 * u + 0.45 * u * u)), f1(sk));
        fframes::svgr!(<g transform={tr} opacity={o}>
            <path d="M0 -15 C7 -5 10 1 10 6 A10 10 0 0 1 -10 6 C-10 1 -7 -5 0 -15Z" fill="#bfe7fb" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M-5 3 Q-6 8 -2 10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" />
        </g>)
    }).collect();
    fframes::svgr!(<g>{pool}{tunga}{tarar}</g>)
}

/// munPunkt: [x, y, halv bredd] för tungan. mun = [rx, ry, d, my]: den öppna munnens ruta, annars leendets (mitt cx, le_y, halv bredd le_halv)
pub fn mun_punkt(cx: f64, [rx, ry, d, my]: [f64; 4], le_y: f64, le_halv: f64) -> [f64; 3] {
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    if 2. * rx > 1. { [cx, my - 0.75 * topp + 0.75 * (topp + h) * 0.62, rx.max(10.)] }
    else if 2. * le_halv > 1. { [cx, le_y, le_halv.max(10.)] } else { [512., 462., 20.] }
}

/// kansloRitas tunga med standardmåtten (KANSLOR0: 22 × 42) vid [mx, my, mb] = mun_punkt; ges till `kanslor`
pub fn tunga<'a>(f: &Ansikte, [mx, my, mb]: [f64; 3]) -> Svgr<'a> {
    let [tk, tx, tv] = f.tungan;
    if tk <= 0.001 { return Svgr::empty(); }
    let (l, w) = (42. * kl(0., 1., tk), 11.);
    let d = if l < 2. { String::new() } else { let y = (l - w).max(0.); format!("M-11 -6 L-11 {} A11 11 0 0 0 11 {} L11 -6Z", f1(y), f1(y)) };
    let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my), f1(-tv));
    fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill="#f6a6b0" stroke="#d9707f" stroke-width="3" stroke-linejoin="round" />)
}

// ---------- Saker i handen (sakIn, handPunkt, sakRita) ----------

/// saken på kroppen (sak.pa)
#[derive(Clone, Copy, Debug, Default, Deserialize)]
#[serde(default)]
pub struct Pa { pub punkt: [f64; 2], pub drag: f64, pub v: f64, pub bage: Option<f64> }

/// JS-sakens objekt (sakBild): en bild ur media. grepp och fot i sakens px (sakBild: [w/2, h/2] och [w/2, h]).
#[derive(Clone, Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct Sak {
    pub fil: String,
    pub w: f64,
    pub h: f64,
    pub grepp: [f64; 2],
    pub grepp_fram: Option<[f64; 2]>,
    pub fot: [f64; 2],
    /// sakens px → figurens px (0 = 1)
    pub skala: f64,
    /// 0–1 hur mycket saken vrids med armen (saknas = 1)
    pub folj: Option<f64>,
    pub v: f64,
    pub v_fram: Option<f64>,
    /// den inbakade vita kanten, sakens px
    pub kant: f64,
    pub spegel: bool,
    pub mun: Option<[f64; 2]>,
    /// tuggorna [x, y, r] i sakens px; de klipps bara ur en sak med mat: true
    pub bett: Option<Vec<[f64; 3]>>,
    pub mat: bool,
    pub pa: Option<Pa>,
}

/// det en figur kan få utöver ansikte och pose
#[derive(Clone, Copy, Default)]
pub struct Tillagg<'t> { pub sak: Option<&'t Sak>, pub klad: Option<&'t Klader> }

/// figurens HAND i uttryck.html
pub struct Hand { pub l: [f64; 2], pub r: [f64; 2], pub mun: [f64; 2], pub kant: f64 }

/// sakRita: placerar saken ur posen och ger de tre lagren [bak (före armarna), fram (efter benen framför, före armarna framför),
/// over (sist i figuren)]. Anropas EFTER att armarnas transform och opacity räknats och FÖRE de ritas: rack och sakMun
/// skjuter armen (arm_tr[i], samma för alla tre kopiorna), bytet bakom → framför ändrar arm_op[i] ([bak, fram, klapp]).
/// figuren = transformen på .figuren (med kroppRita före och boj efter), kropp_tr = .kropp, drag_tr = .drag (med huvud() före).
#[allow(clippy::too_many_arguments)]
pub fn sak<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, sak: Option<&Sak>, p: &Pose, hand: &Hand, fotter: f64, figuren: &str, kropp_tr: &str,
    drag_tr: &str, arm_tr: &mut [String; 2], arm_op: &mut [[f64; 3]; 2]) -> [Svgr<'a>; 3] {
    let tom = [Svgr::empty(), Svgr::empty(), Svgr::empty()];
    let Some(sak) = sak else { return tom };
    let (hall, rack) = (p.hall, par(&p.ovrigt, "rack"));
    let i = if hall[1] + rack[1] > hall[0] + rack[0] { 1 } else { 0 };
    let k = kl(0., 1., hall[i]);
    let mk = Matris::las(figuren);
    let [fx, fy, fv] = match p.ovrigt.get("sakFri").and_then(Value::as_array) {
        Some(a) => { let g = |i: usize| a.get(i).and_then(Value::as_f64).unwrap_or(0.); [g(0), g(1), g(2)] }
        None => [512., fotter, 0.],
    };
    let s = if sak.skala != 0. { sak.skala } else { 1. };
    let sx = if sak.spegel { -1. } else { 1. };
    let sak_grepp = kl(0., 1., tal(&p.ovrigt, "sakGrepp"));
    let g = mix2(sak.grepp, sak.grepp_fram.unwrap_or(sak.grepp), sak_grepp); // greppet: vid sidan → framför magen
    // fri: foten i (fx, fy) med vinkeln fv → greppets plats, omräknat till .figuren
    let (sa, ca) = fv.to_radians().sin_cos();
    let (gx, gy) = ((g[0] - sak.fot[0]) * s * sx, (g[1] - sak.fot[1]) * s);
    let fri = mk.invers().punkt([fx + gx * ca - gy * sa, fy + gx * sa + gy * ca]);
    let i_handen = if i == 1 { hand.r } else { hand.l };
    let lager_i = arm_op[i].iter().position(|&o| o != 0.).unwrap_or(0);
    // handPunkt: handens plats, armens vridning
    let hand_punkt = |tr: &str| { let m = Matris::las(tr); (m.punkt(i_handen), m.grader()) };
    let skjut = |tr: &mut String, dx: f64, dy: f64| *tr = format!("translate({} {}) {tr}", f1(dx), f1(dy));
    let (mut hd, mut hv) = hand_punkt(&arm_tr[i]);
    let r = kl(0., 1., rack[i]);
    if r > 0. {
        skjut(&mut arm_tr[i], (fri[0] - hd[0]) * r, (fri[1] - hd[1]) * r);
        (hd, hv) = hand_punkt(&arm_tr[i]);
    }
    let v = mix(sak.v, sak.v_fram.unwrap_or(sak.v), sak_grepp) + mix(fv - mk.grader(), sak.folj.unwrap_or(1.) * hv + tal(&p.ovrigt, "sakV"), k);
    // till munnen: armen glider i ett stycke tills sakens mun-punkt ligger i munnen
    let mu = kl(0., 1., tal(&p.ovrigt, "sakMun"));
    if let Some(sm) = sak.mun.filter(|_| mu > 0.) {
        let m = Matris::las(kropp_tr).gang(Matris::las(drag_tr)).punkt(hand.mun);
        let (sb, cb) = v.to_radians().sin_cos();
        let (ux, uy) = ((sm[0] - g[0]) * s * sx, (sm[1] - g[1]) * s);
        skjut(&mut arm_tr[i], (m[0] - hd[0] - ux * cb + uy * sb) * mu, (m[1] - hd[1] - ux * sb - uy * cb) * mu);
        (hd, _) = hand_punkt(&arm_tr[i]);
    }
    let (x, y) = (mix(fri[0], hd[0], k), mix(fri[1], hd[1], k));
    let bt = tal(&p.ovrigt, "sakBett");
    // lager: 0 bak, 1 fram, 2 över
    let mut lager = if k > 0.5 { usize::from(lager_i > 0) } else { usize::from(tal_eller(p, "sakLager", 1.) > 0.5) };
    let fr = p.fram[i];
    let (mut px, mut py, mut pv) = (x, y, v);
    // på kroppen: en båge från handen upp över bärplatsen och ner på plats
    let pa = kl(0., 1., tal(&p.ovrigt, "sakPa"));
    if let Some(pl) = sak.pa.filter(|_| pa > 0.) {
        let km = Matris::las(kropp_tr);
        let (kp, dp) = (km.punkt(pl.punkt), km.gang(Matris::las(drag_tr)).punkt(pl.punkt));
        let (sb, cb) = pl.v.to_radians().sin_cos();
        let (ux, uy) = ((g[0] - sak.fot[0]) * s * sx, (g[1] - sak.fot[1]) * s);
        let tx = mix(kp[0], dp[0], pl.drag) + ux * cb - uy * sb;
        let ty = mix(kp[1], dp[1], pl.drag) + ux * sb + uy * cb;
        let (cx, cy, w) = (x, y.min(ty) - pl.bage.unwrap_or(220.), 1. - pa);
        px = w * w * x + 2. * w * pa * cx + pa * pa * tx;
        py = w * w * y + 2. * w * pa * cy + pa * pa * ty;
        pv = mix(v, pl.v, pa);
        if pa > 0.5 { lager = 2; }
    }
    // bytet bakom → framför med handen (sakFramVag): handkopian och saken i den tonar in, kopiorna bakom ligger kvar hela
    let tona = if p.hand > 0.5 && fr > 0. && fr < 1. { Some(mjuk(fr)) } else { None };
    if let Some(t) = tona {
        let syns = arm_op[i].iter().cloned().fold(0., f64::max);
        arm_op[i][0] = syns;
        arm_op[i][2] = t * syns;
    }
    let tr = format!("translate({} {}) rotate({}) scale({} {s}) translate({} {})", f1(px), f1(py), f1(pv), sx * s, f1(-g[0]), f1(-g[1]));
    let Some(im) = ctx.get_image(&sak.fil) else { return tom };
    let rk = (hand.kant - sak.kant * s).max(0.); // den vita kanten: figurens minus den inbakade
    std::array::from_fn(|n| {
        let op = match tona { Some(t) if k > 0.5 => [1., t, 0.][n], _ => if n == lager { 1. } else { 0. } };
        if op <= 0. { return Svgr::empty(); }
        let bild: Svgr<'a> = match sak.bett.as_ref().filter(|_| sak.mat) {
            // tuggorna: cirklar som klipps ur maten före kanten
            Some(bett) => {
                let (id, url) = (format!("{namn}-sak-{n}-b"), format!("url(#{namn}-sak-{n}-b)"));
                let hal: Vec<Svgr<'a>> = bett.iter().enumerate().map(|(j, &[cx, cy, br])| {
                    let r = br * mjuk(kl(0., 1., bt - j as f64));
                    if r < 0.05 { return Svgr::empty(); }
                    fframes::svgr!(<circle cx={cx} cy={cy} r={f1(r)} fill="#000" />)
                }).collect();
                fframes::svgr!(<g>
                    <mask id={id} maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="10000" height="10000"><rect x="-5000" y="-5000" width="10000" height="10000" fill="#fff" />{hal}</mask>
                    <image href={im.href()} width={sak.w} height={sak.h} mask={url} />
                </g>)
            }
            None => fframes::svgr!(<image href={im.href()} width={sak.w} height={sak.h} />),
        };
        let ting: Svgr<'a> = fframes::svgr!(<g transform={tr.clone()}>{bild}</g>);
        if rk < 0.05 { return fframes::svgr!(<g opacity={op}>{ting}</g>); }
        let (id, url) = (format!("{namn}-sak-{n}"), format!("url(#{namn}-sak-{n})"));
        fframes::svgr!(<g opacity={op}>
            <filter id={id} x="-0.5" y="-0.5" width="2" height="2">
                <feMorphology in="SourceAlpha" operator="dilate" radius={format!("{rk:.1}")} result="d" /><feFlood flood-color="#fff" /><feComposite in2="d" operator="in" />
                <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <g filter={url}>{ting}</g>
        </g>)
    })
}

// ---------- Kläderna (kladIn, kladRita) ----------

/// PROVKLADER.troja: tröjan ritad i kod
#[derive(Clone, Debug, Default, Deserialize)]
#[serde(default)]
pub struct Troja { pub farg: String, pub mork: String, pub hals: f64, pub fall: f64, pub topp: f64, pub hand: f64 }

/// PROVKLADER.stovlar: två urklipp [vänster, höger] ur media
#[derive(Clone, Debug, Default, Deserialize)]
#[serde(default)]
pub struct Stovlar { pub fil: [String; 2], pub w: f64, pub h: f64, pub fot: [f64; 2], pub skala: f64, pub spegel: [bool; 2], pub ben: [[f64; 2]; 2], pub golv: [[f64; 2]; 2] }

/// figurens kläder (kladIn). Posens troja 0–1 och stovlar [v, h] 0–1 flyttar dem.
#[derive(Clone, Debug, Default, Deserialize)]
#[serde(default)]
pub struct Klader { pub troja: Option<Troja>, pub stovlar: Option<Stovlar> }

/// den vita kanten runt ett plagg (kant i kladIn)
fn klad_kant<'a>(id: String, r: f64) -> Svgr<'a> {
    fframes::svgr!(<filter id={id} x="-0.5" y="-0.5" width="2" height="2">
        <feMorphology in="SourceAlpha" operator="dilate" radius={r} result="d" /><feFlood flood-color="#fff" /><feComposite in2="d" operator="in" />
        <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>)
}

/// masken i en bilds form, krympt r px (innanför den vita kanten). Görs vit, så att alfa och ljushet ger samma mask.
fn klad_mask<'a>(ctx: &FFramesContext<'a, '_>, id: &str, fil: &str, r: f64) -> Svgr<'a> {
    let Some(im) = ctx.get_image(fil) else { return Svgr::empty() };
    let (f, m) = (format!("{id}-krymp"), id.to_string());
    let url = format!("url(#{f})");
    fframes::svgr!(<g><filter id={f}><feMorphology operator="erode" radius={r} />
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" /></filter>
        <mask id={m} maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><image href={im.href()} width="1024" height="1024" filter={url} /></mask></g>)
}

/// tröjan på kroppen: sist i .kropp. kant = HAND.kant, kropp_fil = kroppsbilden.
pub fn klad_troja<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, k: Option<&Klader>, p: &Pose, kant: f64, kropp_fil: &str) -> Svgr<'a> {
    let Some(t) = k.and_then(|k| k.troja.as_ref()) else { return Svgr::empty() };
    let dy = -(1. - mjuk(kl(0., 1., tal(&p.ovrigt, "troja")))) * (t.fall - t.topp);
    // halsen en mjuk båge (lägst i mitten), resår i halsen och fållen, några stickade ränder
    let hals = format!("M0 {} Q512 {} 1024 {}", t.hals - 30., t.hals + 50., t.hals - 30.);
    let form = format!("{hals} V{} H0Z", t.fall);
    let ranna: Vec<Svgr<'a>> = [380, 450, 512, 574, 644].iter().map(|x| {
        let d = format!("M{x} {} V{}", t.hals + 40., t.fall - 40.);
        fframes::svgr!(<path d={d} stroke={t.mork.clone()} stroke-width="5" opacity="0.35" />)
    }).collect();
    let (mask, ram, klipp) = (format!("{namn}-klad-kropp"), format!("{namn}-klad-troja"), format!("{namn}-klad-form"));
    let (mask_u, ram_u, klipp_u) = (format!("url(#{mask})"), format!("url(#{ram})"), format!("url(#{klipp})"));
    fframes::svgr!(<g transform={format!("translate(0 {})", f1(dy))}>
        {klad_mask(ctx, &mask, kropp_fil, kant)}{klad_kant(ram, kant)}
        <clipPath id={klipp}><path d={form} /></clipPath>
        <g filter={ram_u}><g mask={mask_u}><g clip-path={klipp_u}>
            <rect width="1024" height="1024" fill={t.farg.clone()} />{ranna}<path d={hals} fill="none" stroke={t.mork.clone()} stroke-width="36" />
            <rect y={t.fall - 30.} width="1024" height="30" fill={t.mork.clone()} />
        </g></g></g>
    </g>)
}

/// tröjans ärm på en armkopia: direkt efter armen, med dess transform och opacity. i: 0 vänster, 1 höger, j: kopian (unika id),
/// fil: armkopians bild. Ingen vit kant: i kladIn har ärmens filter samma id som masken, så Chrome ritar den utan.
#[allow(clippy::too_many_arguments)]
pub fn klad_arm<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, k: Option<&Klader>, p: &Pose, hand: &Hand, i: usize, j: usize, fil: &str, tr: &str, op: f64) -> Svgr<'a> {
    let Some(t) = k.and_then(|k| k.troja.as_ref()) else { return Svgr::empty() };
    // ärmarna tonar in när tröjan passerar axlarna
    let o = mjuk(kl(0., 1., (tal(&p.ovrigt, "troja") - 0.72) / 0.18)) * op;
    if o <= 0. { return Svgr::empty(); }
    let [hx, hy] = if i == 1 { hand.r } else { hand.l };
    let m = format!("{namn}-klad-arm{i}{j}");
    let klipp = format!("{m}-c");
    let (mask_u, klipp_u) = (format!("url(#{m})"), format!("url(#{klipp})"));
    let r = t.hand;
    let form = format!("M0 0H1024V1024H0Z M{} {hy} a{r} {r} 0 1 0 {} 0 a{r} {r} 0 1 0 {} 0Z", hx - r, 2. * r, -2. * r);
    fframes::svgr!(<g transform={tr.to_string()} opacity={o}>
        {klad_mask(ctx, &m, fil, hand.kant)}
        <clipPath id={klipp}><path d={form} clip-rule="evenodd" /></clipPath>
        <g clip-path={klipp_u}><g mask={mask_u}><rect width="1024" height="1024" fill={t.farg.clone()} /></g></g>
    </g>)
}

/// stöveln vid ett ben: direkt efter den synliga benkopian. ben_tr = benets transform, i: 0 vänster, 1 höger.
pub fn klad_ben<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, k: Option<&Klader>, p: &Pose, kant: f64, i: usize, ben_tr: &str) -> Svgr<'a> {
    let Some(s) = k.and_then(|k| k.stovlar.as_ref()) else { return Svgr::empty() };
    let Some(im) = ctx.get_image(&s.fil[i]) else { return Svgr::empty() };
    let u = kl(0., 1., par(&p.ovrigt, "stovlar")[i]);
    let m = Matris::las(ben_tr);
    // på foten: benets plats och vridning (stel); på golvet bredvid: rak, i figurens ruta; däremellan en låg båge
    let (pt, [gx, gy]) = (m.punkt(s.ben[i]), s.golv[i]);
    let (x, y, v) = (mix(gx, pt[0], mjuk(u)), mix(gy, pt[1], mjuk(u)) - 30. * (PI * u).sin(), mix(0., m.grader(), mjuk(u)));
    let tr = format!("translate({} {}) rotate({}) scale({} {}) translate({} {})", f1(x), f1(y), f1(v), if s.spegel[i] { -s.skala } else { s.skala }, s.skala, -s.fot[0], -s.fot[1]);
    let id = format!("{namn}-klad-s{i}");
    let url = format!("url(#{id})");
    fframes::svgr!(<g>{klad_kant(id, kant)}<g filter={url}><image href={im.href()} width={s.w} height={s.h} transform={tr} /></g></g>)
}
