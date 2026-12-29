//! 129 Bussen till Tokyo, slutet (STOPP=slut-tokyo): återblicken, framme vid de röda lyktorna och hej då, utsidan. Samma kamera, buss och takt som slut_paris.rs.
//! De röda lyktorna syns först när bussen är nästan framme. Kronbladet från blomregnet ligger kvar på fönsterbrädan. Tiderna skrivs av TIDER=<mapp> till slut-tokyo.json. Replikernas längder: tokyo_rader.rs.
use crate::{blink, bump, gulkrita, kopenhamn::{krus, ringar}, mjuk, paris::{defs, skugga, slag, stall}, paris_matt::Bild, tokyo::{kiosken, klar, kronblad, perrongen, raden, taget, trottoaren, vall, vila, Djur, BG_FAS, FAGELN, KARPEN}, tokyo_matt::*, tokyo_rader::*, tokyo_vag::LANDAT, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// karpen, tåget, glasögonfågeln, körsbärsträden, risbollen, solfjädern, bron: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar vid lyktorna strax efter bron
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
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs (tåget: nosens spets)
const ORD_X: [f64; 7] = [1330., 1010., 1330., 1330., 1130., 1130., 1010.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): karpen, fågeln. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.21, 0.10];
/// banvallen med tåget ligger längre bort: z, rälsens höjd över gatan, tågets höjd (m)
const TAG_Z: f32 = -0.7;
const TAG: [f64; 2] = [0.10, 0.13];
/// muren och grenen fågeln sitter på: murens höjd, grenens överkant och bredd (m)
const MUR_M: f64 = 0.12;
const GREN_M: [f64; 2] = [0.21, 0.5];
/// lyktornas rep: höjden, x från bussen där det börjar och slutar, antal (m)
const REP: [f64; 3] = [0.40, -1.0, 1.55];
const LYKTOR: usize = 9;
/// staden på två djup, hela vägen (Sanna 28/12, krav 3): trähusen (z, höjd i m), och höghusen långt bort (px per m kameran åker, foten och höjden i helbilden)
const HUS: (f32, f64) = (-0.95, 0.40);
const LANGT: [f64; 3] = [430., 696., 480.];
/// kioskens höjd i återblicken och på slutplatsen, och var den står där (m från bussen)
const KIOSK_M: f64 = 0.33;
const KIOSK_DX: f64 = 0.60;
/// det lilla bordet med solfjädern: bordets höjd, solfjäderns höjd (m)
const BORD_M: [f64; 2] = [0.085, 0.2];
/// hejdå-bilden: x från bussen (m): dammen, muren med grenen, trädet, tågets nos
const VID: [f64; 4] = [0.36, 0.86, -0.62, -0.42];

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutTokyo { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutTokyo {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - Z) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutTokyo { x, djur: [ny("karpliten", KARPEN), ny("fagelliten", FAGELN)], ute }
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if (K_HEL..K_NALLE).contains(&t) { vec3(hel_x(self.ute.f as f64) as f32, 0.22, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.232) }
        else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    /// foten på marken i bild och px per meter där
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }
    /// himlen och gatan som i vägen in
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("tokyo.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y="-132" href={im.href()} width={b + 5.} height="1216" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}{raden(LANGHUS, -kam_x(t) * LANGT[0], LANGT[1], LANGT[2], -100., 2020., "url(#tdis)", ctx)}<rect x="-100" y={LANGT[1] - 4.} width="2120" height="24" fill="url(#pner)" opacity="0.7" /></g>)
    }
    /// trähusen utan avbrott på andra sidan gatan, med trottoar
    fn husen<'a>(&self, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (x0, y, m) = self.plats(k, 0., HUS.0); fframes::svgr!(<g>{raden(HUSRAD, x0, y, HUS.1 * m, -100., 2020., "url(#hdis)", ctx)}{trottoaren(-100., 2020., y, m / 900.)}</g>) }
    /// bordet solfjädern står på, med sin lilla träfot
    fn bordet<'a>(&self, k: Vec3, x: f64) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); let (h, w) = (BORD_M[0] * m, 0.26 * m); if sx + w < -50. || sx - w > 1970. { return Svgr::empty(); } let ben = |d: f64| fframes::svgr!(<rect x={sx + d * w - 0.035 * w} y={sy - h} width={0.07 * w} height={h} rx="3" fill="#7A5643" />);
        fframes::svgr!(<g>{skugga(sx, sy - 0.02 * m, 0.55 * w, 1.)}{ben(-0.38)}{ben(0.38)}<rect x={sx - 0.5 * w} y={sy - h} width={w} height={0.17 * w} rx="5" fill="#A9754B" /><rect x={sx - 0.5 * w} y={sy - h} width={w} height={0.06 * w} rx="4" fill="#C08E60" /><rect x={sx - 0.11 * w} y={sy - 1.12 * h} width={0.22 * w} height={0.13 * h} rx="4" fill="#6B4A3A" /></g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `bild` ritar den med foten i (0, 0) och höjden 1 × hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, bh: f64, sk: f64, lyft: f64, bild: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], Z); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("tokyo-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild. i: 0 karpen (munnen), 1 fågeln
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, gap: f64, lut: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL); let s = m * HOJD[i] / 1000.;
        let v = (if hel { fonster3(t, T_NICK + 0.15 * i as f64, 1.3) } else { fonster3(t, ORD[2 * i] + 0.05, 1.3) }) * (TAU * t / 1.1).sin();
        let mut p = vila([Djur::Karp, Djur::Fagel][i], t + f); p.hel = lut; p.kring = st.fot; if i == 1 { p.v.push(("huvud", 9. * v)); }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[2 * i] - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let g = if hel { [-1., 12.] } else { gul(2 * i, t, s) };
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].to_fri(1. - blink(t, &blinkar), g, gap, &p, ctx)}</g>)
    }
    /// en liten damm på gatan med mitten på x, `b` m bred
    fn dammen<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, b: f64) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); let (rx, ry) = (0.5 * b * m, 0.085 * b * m + 14.); if sx + rx < -150. || sx - rx > 2070. { return Svgr::empty(); } let id = format!("sdamm{:.0}", x.abs() * 100.);
        fframes::svgr!(<g><ellipse cx={sx} cy={sy} rx={rx + 26.} ry={ry + 13.} fill="#A5C97A" /><ellipse cx={sx} cy={sy} rx={rx + 9.} ry={ry + 6.} fill="#C6C4BA" /><ellipse cx={sx} cy={sy} rx={rx} ry={ry} fill="#8FC0CB" /><clipPath id={id.clone()}><ellipse cx={sx} cy={sy} rx={rx} ry={ry} /></clipPath><g clip-path={format!("url(#{id})")}><g transform={format!("translate({:.1} 0)", sx - 960.)}>{krus(t, 300., sy - ry, sy + ry, 1920., 0.6)}</g></g></g>)
    }
    /// karpen med munnen i ytan; det under ytan syns genom vattnet. x: dammens mitt
    fn karpen<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, b: f64, gap: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); if !(-900. ..2800.).contains(&sx) { return Svgr::empty(); } let (px, py) = (sx - 0.075 * m, sy - 0.006 * m + 1.5 * (TAU * t / 3.3).sin()); let id = format!("skarp{:.0}", x.abs() * 100.);
        let d = || self.djuret(0, t, px, py - 0.004 * m, m, gap, 17., ctx); let l = py + 0.004 * m;
        fframes::svgr!(<g>{self.dammen(t, k, x, z, b)}<clipPath id={format!("{id}n")}><rect x="-900" y={l} width="3800" height={0.075 * m} /></clipPath><clipPath id={format!("{id}u")}><rect x="-900" y="-200" width="3800" height={l + 200.} /></clipPath>
            <g clip-path={format!("url(#{id}n)")} opacity="0.55"><g clip-path={format!("url(#sdamm{:.0})", x.abs() * 100.)}>{d()}</g></g>{ringar(t, px + 0.02 * m, l, 0.034 * m, 1.)}<g clip-path={format!("url(#{id}u)")}>{d()}</g>
            {self.sak(t, k, BLAD, x + 0.36 * b, z + 0.03, 0.02, false, ctx)}</g>)
    }
    /// fågeln på sin gren över muren. x: där fågeln sitter
    fn fageln<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); if !(-900. ..2800.).contains(&sx) { return Svgr::empty(); } let gb = GREN_M[1] * m; let y = sy - GREN_M[0] * m; let gh = gb / GREN.1;
        let v = 0.5 * (TAU * t / 5.2).sin() - 0.9 * fonster3(t, T_NICK + 0.3, 0.9);
        let gren = ctx.get_image(GREN.0).map(|im| fframes::svgr!(<image href={im.href()} x={sx - GREN_SITT[0] * gb} y={y - GREN_SITT[1] * gh} width={gb} height={gh} preserveAspectRatio="none" />));
        fframes::svgr!(<g>{self.sak(t, k, MUR, x + 0.06, Z - 0.02, MUR_M, false, ctx)}<g transform={format!("rotate({v:.2} {:.1} {y:.1})", sx + (1. - GREN_SITT[0]) * gb)}>{Svgr::from(gren)}{self.djuret(1, t, sx, y, m, 0., 0., ctx)}</g></g>)
    }
    /// tåget vid sin perrong på banvallen, långt bak. x: nosens spets. ord: gul kontur på ordet
    fn taget<'a>(&self, t: f64, k: Vec3, x: f64, ord: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, TAG_Z); if !(-3000. ..3200.).contains(&sx) { return Svgr::empty(); } let (r, h) = (sy - TAG[0] * m, TAG[1] * m); let tak = 0.27 * m;
        let g = gul(1, t, 1.); let kontur = if ord && g[0] > 0. && t < T_TUT { gulkrita::kontur("tokyo-ord1", vec![taget(sx, r, h, true, ctx)], g[0], 12., [sx + h, r - h / 2.], [sx - 40., r - h - 40., 1900., h + 80.]) } else { Svgr::empty() };
        let q = 1. + if ord { 0.04 * bump(t, ORD[1] - 0.25, 0.45) } else { 0. }; let px = sx + 1.7 * h + 0.5 * tak * PERRONGTAK.1; let ph = 0.05 * m; let p = |b: Bild, y: f64, h: f64| crate::kopenhamn::bild(b, px, y, h, false, ctx);
        fframes::svgr!(<g>{vall(sx - 3.4 * m, if ord { self.plats(k, buss_x(SLUT) - 0.3, TAG_Z).0 } else { sx + 2.6 * m }, r, sy)}<g transform={format!("translate({:.1} {r:.1}) scale({q:.4}) translate({:.1} {:.1})", sx + h, -sx - h, -r)}>{kontur}{taget(sx, r, h, true, ctx)}</g>{perrongen(px, r + 0.6 * ph, ph, tak * PERRONGTAK.1, ctx)}{p(PERRONGTAK, r + 0.2 * ph, tak)}{self.sak(t, k, BUSKAR, x - 0.14, TAG_Z + 0.14, 0.07, false, ctx)}{self.sak(t, k, BUSKE, x + 0.5, TAG_Z + 0.14, 0.065, false, ctx)}</g>)
    }
    /// raden av röda lyktor på ett rep mellan stolpar, sakta gungande. x: från bussens slutplats
    fn lyktorna<'a>(&self, t: f64, k: Vec3, z: f32, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let [hm, a, b] = REP; let p = |x: f64, y: f64| { let (sx, sy, m) = self.plats(k, xb + x, z); [sx, sy - y * m, m] }; let q0 = p(a, hm); if q0[0] > 2200. { return Svgr::empty(); }
        let falt = 3; let bagge = (b - a) / falt as f64; let hang = |x: f64| { let u = ((x - a) / bagge).fract(); hm - 0.05 * 4. * u * (1. - u) };
        let rep = (0..=60).map(|i| { let x = a + (b - a) * i as f64 / 60.; let q = p(x, if i % 20 == 0 { hm } else { hang(x) }); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, q[0], q[1]) }).collect::<String>();
        let stolpar: Vec<Svgr<'a>> = (0..=falt).map(|i| { let (n, u) = (p(a + bagge * i as f64, 0.), p(a + bagge * i as f64, hm + 0.012)); let w = 0.014 * n[2]; fframes::svgr!(<g>{skugga(n[0], n[1], 2.2 * w, 0.9)}<rect x={n[0] - w / 2.} y={u[1]} width={w} height={n[1] - u[1]} rx={w / 3.} fill="#7A5643" /><rect x={n[0] - 0.3 * w} y={u[1] + 4.} width={0.22 * w} height={n[1] - u[1] - 10.} rx={0.1 * w} fill="#9A7259" opacity="0.8" /></g>) }).collect();
        let l: Vec<Svgr<'a>> = (0..LYKTOR).map(|i| { let x = a + bagge * (i as f64 + 0.5) / 3. ; let q = p(x, hang(x)); let h = if i % 3 == 1 { 0.105 } else { 0.092 } * q[2]; let v = 2.2 * (TAU * t / 3.6 + 0.8 * i as f64).sin();
            fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({v:.2})", q[0], q[1] - 2.)}><circle cx="0" cy={0.55 * h} r={0.95 * h} fill="url(#lyktsken)" />{crate::kopenhamn::bild(if i % 3 == 1 { LYKTA_ROD } else { LYKTA_OVAL }, 0., h, h, false, ctx)}</g>) }).collect();
        fframes::svgr!(<g><radialGradient id="lyktsken"><stop offset="0.3" stop-color="#FFD9A0" stop-opacity="0.55" /><stop offset="1" stop-color="#FFD9A0" stop-opacity="0" /></radialGradient>{stolpar}<path d={rep} fill="none" stroke="#6B4A3A" stroke-width={0.005 * q0[2]} stroke-linecap="round" />{l}</g>)
    }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, false, ctx);
        let bild = |(fil, bh): Bild, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        let gap = fonster3(t, ORD[0] + 0.5, 0.8).max(fonster3(t, ORD[0] - 1.4, 0.8));
        fframes::svgr!(<g>{self.taget(t, k, self.x[1], true, ctx)}{runt(LYKTA, 0, -0.36, 0.42)}
            {self.karpen(t, k, self.x[0], Z, 0.44, gap, ctx)}{self.fageln(t, k, self.x[2], ctx)}
            {self.sak(t, k, TRAD_LITEN, self.x[3] + 0.38, Z - 0.3, 0.44, false, ctx)}{self.sak_ord(3, t, k, 0.56, TRAD_STOR_LITEN.1, 0.2, 0., |hp| bild(TRAD_STOR_LITEN, hp))}{self.sak(t, k, MATTA, self.x[3] + 0.02, Z + 0.03, 0.035, false, ctx)}
            {let (sx, sy, m) = self.plats(k, self.x[4] - (PA_DISKEN[0] - 0.5) * KIOSK.1 * KIOSK_M, Z); kiosken("sto-kiosk", t, f64::MAX, sx, sy, KIOSK_M * m, false, ctx)}{self.sak_ord(4, t, k, PA_DISKEN[2] * KIOSK_M, RISBOLL_LITEN.1, 0., (1. - PA_DISKEN[1]) * KIOSK_M, |hp| bild(RISBOLL_LITEN, hp))}
            {self.bordet(k, self.x[5])}{self.sak_ord(5, t, k, BORD_M[1], SOLFJADER_LITEN.1, 0., 1.04 * BORD_M[0], |hp| bild(SOLFJADER_LITEN, hp))}
            {self.dammen(t, k, self.x[6], Z - 0.02, 0.15)}{[-0.125, 0.125].iter().map(|d| { let (a, b, m) = self.plats(k, self.x[6] + d, Z); skugga(a, b, 0.04 * m, 0.8) }).collect::<Vec<Svgr<'a>>>()}{self.sak_ord(6, t, k, 0.17, BRON_LITEN.1, 0., 0., |hp| bild(BRON_LITEN, hp))}</g>)
    }
    /// framme: de röda lyktorna och kiosken, och i hejdå-bilden djuren, tåget och ett träd
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let s = |b: Bild, dx: f64, z: f32, h: f64| self.sak(t, k, b, xb + dx, z, h, false, ctx);
        if !(K_HEL..K_NALLE).contains(&t) { let (sx, sy, m) = self.plats(k, xb + KIOSK_DX, Z - 0.04); return fframes::svgr!(<g>{self.lyktorna(t, k, Z - 0.1, ctx)}{kiosken("sto-framme", t, T_FRAMME, sx, sy, KIOSK_M * m, true, ctx)}</g>); }
        let gap = fonster3(t, T_PLATS + 0.3, 0.8).max(fonster3(t, T_NICK + 0.2, 0.8)); let (kx, ky, km) = self.plats(k, xb + VID[2], Z + 0.1); let u = (t - K_HEL) / 5.2;
        fframes::svgr!(<g>{self.taget(t, k, xb + VID[3], false, ctx)}{self.lyktorna(t, k, Z - 0.12, ctx)}{s(TRAD_STOR_LITEN, VID[2], Z - 0.02, 0.56)}{s(MATTA, VID[2] + 0.02, Z + 0.02, 0.035)}{self.fageln(t, k, xb + VID[1], ctx)}{self.karpen(t, k, xb + VID[0], Z + 0.42, 0.4, gap, ctx)}
            {kronblad(0, kx + (0.24 + 0.03 * (TAU * u * 1.6).sin()) * km, ky - (0.42 - 0.42 * u.min(1.)) * km, 0.026 * km, 30. * (TAU * u * 1.6).cos(), 0.85, 1., ctx)}</g>)
    }
    /// kronbladet på nallens fönsterbräda
    fn landat<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (hopp, _) = gung(t); let p = self.ute.px(k, vec3((buss_x(t) + LANDAT[0]) as f32, (LANDAT[1] + hopp) as f32, 0.08)); let m = self.ute.f as f64 / (k.z - 0.08) as f64; kronblad(0, p[0], p[1], 0.0125 * m, -6., 0.45, 1., ctx) }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-tokyo.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-tokyo.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-tokyo.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-tokyo.txt"), rader.join("\n") + "\n").expect("lage-slut-tokyo.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutTokyo {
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
            <defs>{tona_in()}{defs()}{klar("tdis", 1.15, 1., -0.01, 0.26)}{klar("hdis", 1.28, 1.06, 0.03, 0.16)}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {self.bakgrund(t, k, ctx)}
            <g filter="url(#boil-slut)">{self.husen(k, ctx)}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.framme(t, k, ctx)}</g>
            {buss}{self.landat(t, k, ctx)}
            {iris}
        </svg>)
    }
}
