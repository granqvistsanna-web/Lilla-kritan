//! 130 Bussen till Washington, slutet (STOPP=slut-washington): återblicken, framme vid Vita huset och hej då, utsidan. Samma kamera, buss och takt som slut_paris.rs.
//! Tornet med sin spegelbild och Vita huset ligger längre bort än djuren. Tiderna skrivs av TIDER=<mapp> till slut-washington.json. Replikernas längder: washington_rader.rs.
use crate::{blink, bump, gulkrita, kopenhamn::{bild, flyter, krus}, mjuk, paris::{defs, dis, skugga, slag, stall}, paris_matt::Bild, tona_in, washington::{fontan, kiosken, kvarter, sitter, spegelbild, ungbild, vatten, vila, Djur, PA_DISKEN, BG_FAS, GASEN, TVATTEN}, washington_matt::*, washington_rader::*, washington_vag::vagbana, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// tvättbjörnen, Vita huset, gåsen, tornet, pannkakan, lönnlövet, trädet: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar vid Vita huset strax efter trädet
const T_BROMS: f64 = ORD[6] + 2.2;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.1;
const T_TACK: f64 = T_FRAMME + R56 + 0.6;
const T_TUT: f64 = T_TACK + R57 + 0.2;
const K_NARA: f64 = T_TUT + 1.6;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + R58 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + R59 + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + R60 + 0.15;
const K_NALLE: f64 = T_NICK + 1.7;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R61 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m), som slut_paris.rs ----
const Z: f32 = -0.22;
/// dammarna ligger på gräset bortom vägen, aldrig ut över den: gåsens z, och hur långt bakom tvättbjörnen bäcken ligger
const GAS_Z: f32 = -0.55;
const BACK_DZ: f32 = -0.26;
/// Vita huset och tornet ligger längre bort: z och höjd i återblicken, framme och i hejdå-bilden
const HUS: (f32, f64) = (-0.9, 0.40);
const HUS_FRAMME: (f32, f64, f64) = (-0.9, 0.55, 0.36);
const TORN_LANGT: (f32, f64) = (-1.35, 0.73);
const DAMM_FRAM: f32 = -0.42;
/// husraderna bakom återblicken: djup och höjd
const STAD_Z: f32 = -1.7;
const STAD_H: f64 = 0.52;
/// staden längst bort: djup och höjd
const LANGT_Z: f32 = -3.1;
const LANGT_H: f64 = 0.5;
/// pannkakskioskens höjd
const KIOSK_M: f64 = 0.50;
/// skolbussen står på gatans bortre kant, bakom nallens buss: z och höjd
const SKOLBUSS_Z: f32 = -0.125;
const SKOLBUSS_M: f64 = 0.25;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1150., 1200., 1220., 1290., 1130., 1130., 1130.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): tvättbjörnen, gåsen. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.24, 0.24];
/// hejdå-bilden: x från bussen (m) och z: tvättbjörnen, gåsen, tornet
const VID: [(f64, f32); 3] = [(0.80, -0.26), (0.44, 0.42), (-0.80, -1.2)];

/// bussens klocka i återblicken på andra språk (EN_TID): jämn fart fram till inbromsningen, även där en längre replik sträcker tiden.
/// Orden och sakernas pop följer t som förut. Utan EN_TID är den t, så den svenska filmen är oförändrad
fn kor_t(t: f64) -> f64 {
    static TID: std::sync::OnceLock<Option<Vec<f64>>> = std::sync::OnceLock::new();
    let tid = TID.get_or_init(|| std::env::var("EN_TID").ok().map(|f| std::fs::read_to_string(&f).expect("EN_TID").split_whitespace().map(|x| x.parse().expect("tid")).collect()));
    let Some(tid) = tid else { return t }; if t <= 0. || t >= T_BROMS || tid[tid.len() - 1] < T_BROMS { return t; }
    let ruta = |t: f64| { let i = tid.partition_point(|x| *x < t).max(1); i as f64 - 1. + (t - tid[i - 1]) / (tid[i] - tid[i - 1]) };
    T_BROMS * ruta(t) / ruta(T_BROMS)
}
fn buss_x(t: f64) -> f64 {
    let t = kor_t(t);
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutWashington { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutWashington {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - [Z, HUS.0, GAS_Z, TORN_LANGT.0, Z, SKOLBUSS_Z, Z][i]) as f64 / f + if i == 5 { 0.13 } else if i == 6 { FART * (ORD[6] - kor_t(ORD[6])) } else { 0. });   // raketen står kvar på sin plats, annars sticker fenan in i bild när bussen har stannat
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutWashington { x, djur: [ny("tvattliten", TVATTEN), ny("gasliten", GASEN)], ute }
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if (K_HEL..K_NALLE).contains(&t) { vec3(hel_x(self.ute.f as f64) as f32, 0.22, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.215) }
        else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    /// foten på marken i bild och px per meter där
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }
    /// himlen och gatan som i vägen in
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("washington.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y="-132" href={im.href()} width={b + 5.} height="1216" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g><g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}</g>{vagbana(self.plats(k, 0., -0.14).1, self.plats(k, 0., 0.3).1.min(1100.), 1.)}</g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `bild` ritar den med foten i (0, 0) och höjden 1 × hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, bh: f64, sk: f64, lyft: f64, bild: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], if i == 5 { SKOLBUSS_Z } else { Z }); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("washington-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild. i: 0 tvättbjörnen, som sitter med nöten, 1 gåsen
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL); let s = m * HOJD[i] / 1000.;
        let v = (if hel { fonster3(t, T_NICK + 0.15 * f, 1.3) } else { fonster3(t, ORD[2 * i] + 0.05, 1.3) }) * (TAU * t / 1.1).sin();
        let mut p = vila([Djur::Tvatt, Djur::Gas][i], t + f); p.v.push(("huvud", 6. * v));
        // tvättbjörnen lyfter nöten på "Hej då, Washington!"
        if i == 0 { sitter(&mut p, 1.); let upp = if hel { -11. * fonster3(t, T_NICK - 0.2, 1.6) } else { 0. }; p.v.push(("ben-fram", upp)); p.v.push(("ben-fram-bort", upp)); }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[2 * i] - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let g = if hel { [-1., 12.] } else { gul(2 * i, t, s) };
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].wa_fri(1. - blink(t, &blinkar), g, i == 0, &p, ctx)}</g>)
    }
    /// en liten rund damm med mitten på x, `b` m bred
    fn dammen<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, b: f64) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); let (rx, ry) = (0.5 * b * m, 0.045 * b * m + 6.); if sx + rx < -150. || sx - rx > 2070. { return Svgr::empty(); } let id = format!("sdamm{:.0}", x.abs() * 100.);
        fframes::svgr!(<g><ellipse cx={sx} cy={sy} rx={rx + 9.} ry={ry + 6.} fill="#C9BE9F" /><ellipse cx={sx} cy={sy} rx={rx} ry={ry} fill="url(#wa-damm)" /><clipPath id={id.clone()}><ellipse cx={sx} cy={sy} rx={rx} ry={ry} /></clipPath><g clip-path={format!("url(#{id})")}><g transform={format!("translate({:.1} 0)", sx - 960.)}>{krus(t, 300., sy - ry, sy + ry, 1920., 0.6)}</g></g></g>)
    }
    /// tvättbjörnen med nöten, vid sin bäck
    fn tvatten<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z);
        fframes::svgr!(<g>{self.dammen(t, k, x - 0.27, z + BACK_DZ, 0.3)}{self.sak(t, k, STEN, x - 0.36, z + BACK_DZ + 0.01, 0.035, false, ctx)}{skugga(sx + 0.05 * HOJD[0] * m, sy, 0.3 * HOJD[0] * m, 1.)}{self.djuret(0, t, sx, sy, m, ctx)}</g>)
    }
    /// gåsen som simmar med ungarna på rad efter sig, eller (`land`) går med dem på gräset. x: gåsen
    fn gasen<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, land: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); if !(-1200. ..2600.).contains(&sx) { return Svgr::empty(); } let s = m * HOJD[1] / 1000.; let q = m * HOJD[1] / GAS_H;
        let blund = [3.4, 8.9, 13.6, K_HEL + 1.5].iter().any(|b| (0. ..0.13).contains(&(t - b)));
        let unge = |n: usize| { let ux = sx + (0.115 + 0.075 * n as f64) * m; let gupp = 1.5 * (TAU * t / 2.3 + n as f64).sin(); let nick = if t >= K_HEL { 5. * bump(t, T_NICK + 0.15 + 0.15 * n as f64, 0.5) } else { 0. };
            if land { fframes::svgr!(<g>{skugga(ux, sy, 0.02 * m, 0.8)}<g transform={format!("translate({ux:.1} {:.1}) scale({q:.4})", sy - nick)}>{ungbild(true, blund, ctx)}</g></g>) }
            else { flyter(&format!("sl-unge{n}"), t + n as f64, ux, sy, 0.03 * m, 30., fframes::svgr!(<g transform={format!("translate({ux:.1} {:.1}) scale({q:.4})", sy + UNGE_DJUP * UNGE_SIM_H * q + gupp)}>{ungbild(false, blund, ctx)}</g>)) } };
        let ungar: Vec<Svgr<'a>> = (0..3).map(unge).collect();
        if land { return fframes::svgr!(<g>{skugga(sx, sy, 0.24 * HOJD[1] * m, 1.)}{self.djuret(1, t, sx, sy, m, ctx)}{ungar}</g>); }
        let y = sy + (GAS_FOT[1] - GAS_VATTEN) * s + 1.6 * (TAU * t / 2.9).sin();
        fframes::svgr!(<g>{self.dammen(t, k, x + 0.08, z, 0.5)}{flyter("sl-gas", t, sx, sy, 0.26 * HOJD[1] * m, 60., self.djuret(1, t, sx, y, m, ctx))}{ungar}</g>)
    }
    /// Vita huset med häcken och fontänen. x: husets mitt, st: fontänens stråle (m)
    #[allow(clippy::too_many_arguments)]
    fn huset<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, h: f64, st: f64, ord: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); let (ho, w) = (h * m, h * m * VITAHUSET.1); if sx + w < -200. || sx - w > 2200. { return Svgr::empty(); }
        let g = gul(1, t, 1.); let hus = || bild(VITAHUSET, sx, sy, ho, false, ctx); let kontur = if ord && g[0] > 0. && t < T_TUT { gulkrita::kontur("washington-ord1", vec![hus()], g[0], 12., [sx, sy - ho / 2.], [sx - w / 2. - 40., sy - ho - 40., w + 80., ho + 80.]) } else { Svgr::empty() };
        let q = 1. + if ord { 0.04 * bump(t, ORD[1] - 0.25, 0.45) } else { 0. }; let hh = 0.075 * h; let (fx, fy, fm) = self.plats(k, x, z + 0.3); let fh = 0.085 * h * fm;
        let hack: Vec<Svgr<'a>> = (-1..2).map(|i| { let (a, b, c) = self.plats(k, x + i as f64 * hh * HACK.1 * 0.98, z + 0.08); bild(HACK, a, b, hh * c, i % 2 != 0, ctx) }).collect();
        fframes::svgr!(<g>{skugga(sx, sy, 0.46 * w, 0.6)}<g transform={format!("translate({sx:.1} {sy:.1}) scale({q:.4}) translate({:.1} {:.1})", -sx, -sy)}>{kontur}{hus()}</g>{hack}{skugga(fx, fy, 0.5 * fh * FONTAN.1, 0.7)}{bild(FONTAN, fx, fy, fh, false, ctx)}{fontan(t, fx, fy - FONTAN_YTA * fh, st * fm, 0.6)}</g>)
    }
    /// tornet vid den långa dammen med spegelbilden. x: tornet, a och b: dammens ändar från tornet (m)
    #[allow(clippy::too_many_arguments)]
    fn tornet<'a>(&self, t: f64, k: Vec3, x: f64, [a, b]: [f64; 2], h: f64, ord: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let z = TORN_LANGT.0; let (sx, sy, m) = self.plats(k, x, z); if !(-1600. ..3600.).contains(&sx) { return Svgr::empty(); } let ho = h * m; let w = ho * TORN.1;
        let p = |dx: f64, z: f32| self.plats(k, x + dx, z); let (zb, zf) = (z + 0.4, DAMM_FRAM); let d = |ut: f64| { let (l0, r0, l1, r1) = (p(a, zb), p(b, zb), p(a, zf), p(b, zf)); format!("M{:.1} {:.1} L{:.1} {:.1} L{:.1} {:.1} L{:.1} {:.1} Z", l0.0 - ut, l0.1 - 0.5 * ut, r0.0 + ut, r0.1 - 0.5 * ut, r1.0 + 1.5 * ut, r1.1 + 0.7 * ut, l1.0 - 1.5 * ut, l1.1 + 0.7 * ut) };
        let (y0, y1) = (p(0., zb).1, p(0., zf).1); let g = gul(3, t, 1.); let torn = || bild(TORN, sx, sy, ho, false, ctx);
        let kontur = if ord && g[0] > 0. && t < T_TUT { gulkrita::kontur("washington-ord3", vec![torn()], g[0], 12., [sx, sy - ho / 2.], [sx - w - 40., sy - ho - 40., 2. * w + 80., ho + 80.]) } else { Svgr::empty() };
        let q = 1. + if ord { 0.04 * bump(t, ORD[3] - 0.25, 0.45) } else { 0. }; let vick = 1.2 + 5. * if t >= K_HEL { fonster3(t, T_NICK, 1.8) } else { 0. }; let id = if ord { "slord" } else { "slhel" };
        fframes::svgr!(<g>{self.sak(t, k, ALMRAD, x - 0.62, z - 0.05, 0.27, false, ctx)}{self.sak(t, k, ALMRAD, x + 0.62, z - 0.05, 0.27, true, ctx)}{skugga(sx, sy, 0.7 * w, 0.8)}<g transform={format!("translate({sx:.1} {sy:.1}) scale({q:.4}) translate({:.1} {:.1})", -sx, -sy)}>{kontur}{torn()}</g>
            <path d={d(9.)} fill="#D9D4C6" /><path d={d(3.)} fill="#B5B0A3" /><path d={d(0.)} fill="url(#wa-damm)" /><clipPath id={format!("{id}-d")}><path d={d(0.)} /></clipPath><g clip-path={format!("url(#{id}-d)")}>{spegelbild(id, t, TORN, sx, y0, (0.45 * ho).min(0.92 * (y1 - y0)), w, 0., vick, ctx)}{krus(t, 300., y0 + 4., y1, 1920., 0.5)}</g></g>)
    }
    /// husraderna bakom allt, i två bitar runt Vita huset och tornet: staden tar aldrig slut (Sanna 28/12). a, b: från och till (m), raden slutar alltid med ett helt hus
    fn stad<'a>(&self, k: Vec3, a: f64, b: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (h, (sa, y, m)) = (STAD_H, self.plats(k, a, STAD_Z)); let n = ((b - a) / (h * HUSRAD.1)).round().max(1.); kvarter(false, sa, n as i32, y, h * m, 2100., ctx)
    }
    /// staden längst bort, i dis: en rad utan avbrott från återblickens början till förbi slutplatsen, som syns i öppningarna mellan husen, runt Vita huset och bakom tornet (krav 3, Sanna 28/12)
    fn langt_bort<'a>(&self, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (x0, y, m) = self.plats(k, self.x[0] - 6., LANGT_Z); let h = LANGT_H * m; let w = h * HUSRAD.1; let steg = 0.974 * w; let i0 = ((-60. - x0) / steg).floor() as i32; let i1 = ((1980. - x0) / steg).ceil() as i32;
        let hus: Vec<Svgr<'a>> = (i0..i1).map(|i| x0 + steg * i as f64).filter_map(|x| ctx.get_image(HUSRAD.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - h} width={w + 1.} height={h} preserveAspectRatio="none" filter="url(#wlangt)" />))).collect();
        fframes::svgr!(<g>{hus}<rect x="-20" y={y - 3.} width="1960" height="14" fill="url(#pner)" opacity="0.6" /></g>)
    }
    /// kiosken där kafémannen säljer pannkakorna. Pannkakorna på disken ritas av sak_ord, med gul kontur på sitt ord
    fn kiosk<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, self.x[4] - (PA_DISKEN[0] - 0.5) * KIOSK_M * KIOSK.1, Z); kiosken("sl-kiosk", t, ORD[4] - 0.5, sx, sy, KIOSK_M * m, false, ctx) }
    /// den runda plattan i gräset som raketen står på
    fn plattan<'a>(&self, k: Vec3) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, self.x[6], Z); let r = 0.19 * m; if sx + r < 0. || sx - r > 1920. { return Svgr::empty(); }
        fframes::svgr!(<g><ellipse cx={sx} cy={sy - 0.02 * r} rx={r} ry={0.17 * r} fill="#A9A79C" /><ellipse cx={sx} cy={sy - 0.05 * r} rx={r} ry={0.17 * r} fill="#D2D0C6" /></g>) }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, false, ctx); let x = |i: usize| self.x[i];
        let en = |(fil, bh): Bild, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        fframes::svgr!(<g>{self.langt_bort(k, ctx)}{self.stad(k, x(0) - 4.0, x(1) - 0.5, ctx)}{self.stad(k, x(1) + 0.55, x(3) - 0.55, ctx)}{self.stad(k, x(3) + 0.75, buss_x(SLUT) + 4.5, ctx)}{self.huset(t, k, x(1), HUS.0, HUS.1, 0.05 + 0.05 * mjuk((t - ORD[1]) / 0.5), true, ctx)}{self.tornet(t, k, x(3), [-0.24, 0.95], TORN_LANGT.1, true, ctx)}
            {self.sak(t, k, SKOGTRAD, x(0) + 0.24, Z - 0.3, 0.46, false, ctx)}{self.tvatten(t, k, x(0), Z, ctx)}{self.gasen(t, k, x(2), GAS_Z, false, ctx)}
            {self.kiosk(t, k, ctx)}{self.sak_ord(4, t, k, PA_DISKEN[2] * KIOSK_M, PANNKAKA_LITEN.1, 0., (1. - PA_DISKEN[1]) * KIOSK_M, |hp| en(PANNKAKA_LITEN, hp))}
            {runt(LONN, 5, 0.42, 0.46)}{self.sak_ord(5, t, k, SKOLBUSS_M, SKOLBUSS_LITEN.1, 0.45, 0., |hp| en(SKOLBUSS_LITEN, hp))}
            {self.plattan(k)}{self.sak_ord(6, t, k, 0.42, RAKET_LITEN.1, 0.36, 0., |hp| en(RAKET_LITEN, hp))}</g>)
    }
    /// framme vid Vita huset, och i hejdå-bilden också djuren och tornet med sin spegelbild
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let (z, h, dx) = HUS_FRAMME; let hel = (K_HEL..K_NALLE).contains(&t); let st = 0.10 + 0.045 * if hel { fonster3(t, T_NICK, 1.6) } else { mjuk((t - T_FRAMME) / 0.6) };
        let hus = self.huset(t, k, xb + dx, z, h, st, false, ctx); let trad = |x: f64, h: f64| self.sak(t, k, PARKTRAD, xb + x, z + 0.12, h, x > 0., ctx);
        if !hel { return fframes::svgr!(<g>{hus}{trad(1.36, 0.42)}</g>); }
        let [tv, ga, to] = VID;
        fframes::svgr!(<g>{self.langt_bort(k, ctx)}{self.stad(k, xb - 5.0, xb + to.0 - 0.45, ctx)}{self.stad(k, xb + to.0 + 0.45, xb + 4.5, ctx)}{self.tornet(t, k, xb + to.0, [-0.9, 0.26], 0.88, false, ctx)}{hus}{self.sak(t, k, SKOGTRAD, xb + tv.0 + 0.26, tv.1 - 0.2, 0.46, false, ctx)}{self.tvatten(t, k, xb + tv.0, tv.1, ctx)}{self.gasen(t, k, xb + ga.0, ga.1, true, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-washington.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-washington.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-washington.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-washington.txt"), rader.join("\n") + "\n").expect("lage-slut-washington.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutWashington {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64 + 1e-4;   // avrundas annars nedåt på klippen
        let k = self.kamera(t);
        let xb = buss_x(t);
        let (hopp, nos) = gung(t);
        let buss = self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx);
        let c = self.ute.nalle_px(k, xb as f32);
        let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]);
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            <defs>{tona_in()}{defs()}{dis("wbort", 0.3)}{dis("wlangt", 0.32)}{vatten("wa-damm")}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {self.bakgrund(t, k, ctx)}
            <g filter="url(#boil-slut)">{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.framme(t, k, ctx)}</g>
            {buss}
            {iris}
        </svg>)
    }
}
