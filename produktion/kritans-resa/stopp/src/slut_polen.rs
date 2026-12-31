//! 141 Bussen till Polen, slutet (STOPP=slut-polen): återblicken, framme vid slottet och hej då, utsidan. Samma kamera, buss och takt som slut_london.rs.
//! Tiderna skrivs av TIDER=<mapp> till slut-polen.json. Replikernas längder: polen_rader.rs.
use crate::{blink, bump, gulkrita, kopenhamn::krus, mjuk, paris::{defs, dis, skugga, slag, stall}, paris_matt::Bild, polen::{draken, kiosken, klapp, sten, vila, Djur, BG_FAS, OMLOTT, PA_DISKEN, STORKEN, VISENTEN}, polen_matt::*, polen_rader::*, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// storken, huset, visenten, draken, pierogin, papperstuppen, storkboet: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar när storkboet har åkt ut ur bild, med slottet på andra sidan floden
const T_BROMS: f64 = ORD[6] + 2.9;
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
/// sakerna står på gräset precis bakom vägen, huset en bit längre in
const Z: f32 = -0.45; const Z_HUS: f32 = -0.60;
fn ord_z(i: usize) -> f32 { if i == 1 { Z_HUS } else { Z } }
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1230., 1230., 1230., 1180., 1130., 1130., 1130.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): storken, visenten. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.28, 0.40];
const HUS_M: f64 = 0.37; const DRAKE_M: f64 = 0.29; const KIOSK_M: f64 = 0.46; const BO_M: f64 = 0.40;
/// stenmuren som papperstuppen står på (m), och tuppens höjd
const MUR_M: f64 = 0.075; const TUPP_M: f64 = 0.20;
/// husraden bakom slutet av återblicken: z, höjden (m), från vilket ord den börjar. Den slutar strax till höger om bussen när den är framme, och där börjar floden (dess strand: VATTEN_Z)
const RAD_Z: f32 = -1.0; const RAD_M: f64 = 0.44; const RAD_SLUT: f64 = 0.10; const VATTEN_Z: f32 = -0.80;
/// slottet när bussen är framme: z, höjden (m), x från bussen
const SLOTT_BORTA: (f32, f64, f64) = (-1.25, 0.50, 0.50);
/// hejdå-bilden: x från bussen (m): storken, visenten, draken
const VID: [f64; 3] = [-0.52, 0.50, 1.02];
/// gatan som bussen kör på börjar här (z)
const GATA_Z: f32 = -0.13;

/// så mycket av himlen ligger ovanför bilden
const UPP: f64 = 250.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutPolen { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutPolen {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - ord_z(i)) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutPolen { x, djur: [ny("storkliten", STORKEN), ny("visentliten", VISENTEN)], ute }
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
    /// bakgrundens skala och höjdläge: horisonten i bild
    fn vy(&self, k: Vec3) -> (f64, f64) { let (d0, d) = (K0[2] + 14., k.z + 14.); ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64) }
    /// himlen, träden längst bort och gräset som i vägen in, och gatan som bussen kör på
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (s, dy) = self.vy(k); let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("polen.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y={-UPP} href={im.href()} width={b + 5.} height="1262" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        let g = self.plats(k, 0., GATA_Z).1; let h = 0.012 * self.plats(k, 0., GATA_Z).2;
        // stenen följer marken vid bussens hjul
        let (x0, _, m) = self.plats(k, 0., 0.); let sk = m / (self.ute.f / K0[2]) as f64; let gatsten = if g > 1080. { vec![] } else { vec![fframes::svgr!(<g transform={format!("translate(0 {g:.1}) scale({sk:.4})")}>{sten(x0 / sk, 0., 366_f64.max((1092. - g) / sk), ctx)}</g>)] };
        let gata = if g > 1080. { Svgr::empty() } else { fframes::svgr!(<g><rect y={g - 2.4 * h} width="1920" height={2.4 * h} fill="#E6DCCB" /><rect y={g - 0.7 * h} width="1920" height={0.7 * h} fill="#B9A992" />{gatsten}<rect y={g} width="1920" height={0.9 * h} fill="#3C465C" opacity="0.10" /></g>) };
        fframes::svgr!(<g><g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}><rect x="-200" y={1262. - UPP - 10.} width="2320" height="420" fill="#96BB7C" />{plattor}</g>{gata}</g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `bild` ritar den med foten i (0, 0) och höjden 1 × hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, bh: f64, sk: f64, lyft: f64, bild: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], ord_z(i)); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("polen-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild. i: 0 storken, 1 visenten
    fn djuret<'a>(&self, i: usize, t: f64, k: Vec3, x: f64, z: f32, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (x, y, m) = self.plats(k, x, z); if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL); let s = m * HOJD[i] / 1000.; let ord = ORD[2 * i];
        let mut p = vila([Djur::Stork, Djur::Visent][i], t + f); p.kring = st.fot; let u = t - if hel { T_NICK } else { ord + 0.05 }; let nick = fonster3(t, t - u, 1.);
        if i == 0 { p.v.push(("huvud", 8. * nick)); p.v.push(("nabb", klapp(u - 0.15, 0.95))); } else { p.v.push(("huvud", -7. * nick)); }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ord - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let g = if hel { [-1., 12.] } else { gul(2 * i, t, s) };
        fframes::svgr!(<g>{skugga(x, y, [0.035, 0.15][i] * m, 1.)}<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].pl_fri(1. - blink(t, &blinkar), g, &p, "", ctx)}</g></g>)
    }
    /// kiosken med kafémannen, ställd så att fatet på disken hamnar på ordets plats
    fn matkiosken<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, self.x[4] + (0.5 - PA_DISKEN[0]) * KIOSK_M * KIOSK.1, Z); kiosken("pl-slutkiosk", t, ORD[4] - 1.5, sx, sy, KIOSK_M * m, false, ctx) }
    /// husraden på två djup bakom slutet av återblicken, fram till floden
    fn husraden<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, buss_x(SLUT) + RAD_SLUT, RAD_Z); let h = RAD_M * m; let b = if h > 270. { RAD } else { RAD_LITEN }; let w = h * b.1; let n = ((buss_x(SLUT) + RAD_SLUT - self.x[3] - 0.32) / (RAD_M * b.1 * OMLOTT)).ceil() as usize; let x0 = sx - w * (1. + (n - 1) as f64 * OMLOTT);
        let rad = |x1: f64, y: f64, n: usize| -> Vec<Svgr<'a>> { (0..n).filter_map(|i| { let x = x1 - (1. + i as f64 * OMLOTT) * w; if !(-w..1960.).contains(&x) { return None; } ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - h} width={w + 1.} height={h} preserveAspectRatio="none" />)) }).collect() };
        let (hus, bak) = (rad(sx, sy, n), rad(sx - 0.12 * w, sy - 0.13 * h, n.saturating_sub(1).max(1)));
        fframes::svgr!(<g><g filter="url(#pl-dis)">{bak}</g><rect x={x0 - 0.01 * m} y={sy - 2.} width={(sx - x0 + 0.02 * m).max(0.)} height={0.018 * m} fill="#E6DCCB" />{hus}{stall(t, LINDTRAD, x0 - 0.04 * m, sy + 0.012 * m, 1.12 * h, false, 0., ctx)}{stall(t, HACK, x0 + 0.17 * m, sy + 0.022 * m, 0.24 * h, false, 0., ctx)}</g>)
    }
    /// floden och slottet på sin kulle med husen bredvid, på andra sidan. (x, y): slottets fot, h: höjden. v: flodens vänsterkant upptill och nedtill, yn: hur långt ner vattnet går
    #[allow(clippy::too_many_arguments)]
    fn slottet<'a>(&self, t: f64, x: f64, y: f64, h: f64, [v0, v1, yn]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let k = h / 466.; let y0 = y - 28. * k; let rh = 208. * k; let b = if rh > 270. { RAD } else { RAD_LITEN }; let w = rh * b.1; let vh = yn - y0; let vb = 1640. * k;
        let hus: Vec<Svgr<'a>> = (0..14).filter_map(|i| { let a = x - 3. * w + (i as f64 - 1.) * w * OMLOTT; if !(-w..1960.).contains(&a) { return None; } ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={a} y={y - 7. * k - rh} width={w + 1.} height={rh} preserveAspectRatio="none" />)) }).collect();
        let a0 = x - 3. * vb; let vatten: Vec<Svgr<'a>> = (0..8).filter_map(|i| { let a = a0 + i as f64 * vb; if !(-vb..1960.).contains(&a) { return None; } ctx.get_image(VATTEN.0).map(|im| fframes::svgr!(<image href={im.href()} transform={if i % 2 == 1 { format!("translate({:.1} 0) scale(-1 1)", a + vb + 1.5) } else { format!("translate({a:.1} 0)") }} y={y0} width={vb + 3.} height={vh} preserveAspectRatio="none" />)) }).collect();
        fframes::svgr!(<g><clipPath id="slutflod"><path d={format!("M{v0:.1} -900 L4000 -900 L4000 {yn:.1} L{v1:.1} {yn:.1} L{v0:.1} {y0:.1} Z")} /></clipPath><g clip-path="url(#slutflod)">{vatten}{krus(t, 4000. - x, y0 + 0.25 * vh, yn - 6., 1920., 0.62 * k.max(1.))}<g filter="url(#pl-dis2)">{hus}</g>{crate::kopenhamn::bild(SLOTT, x, y, h, false, ctx)}</g></g>)
    }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, dz: f32, h: f64| self.sak(t, k, b, self.x[i] + dx, Z + dz, h, false, ctx);
        let bild = |(fil, bh): Bild, vand: bool, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={if vand { "scale(-1 1)" } else { "scale(1 1)" }} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        let mur = self.plats(k, self.x[5], Z);
        fframes::svgr!(<g>{runt(APPELTRAD, 1, 0.40, -0.17, 0.42)}{runt(GRAN_1, 2, 0.30, -0.12, 0.52)}{runt(SMAGRAN_1, 2, -0.29, -0.05, 0.19)}
            {runt(VALLMO, 0, 0.16, -0.05, 0.06)}{self.djuret(0, t, k, self.x[0], Z, ctx)}{runt(GRAS_LAGT_LITEN, 0, -0.17, 0.02, 0.10)}{runt(GRASREMSA, 0, 0.42, 0.10, 0.035)}{runt(GRASREMSA, 1, 0.45, 0.12, 0.035)}
            {self.sak_ord(1, t, k, HUS_M, HUSET_LITEN.1, 0.47, 0., |hp| bild(if hp > 400. { HUSET } else { HUSET_LITEN }, true, hp))}
            {self.djuret(1, t, k, self.x[2], Z, ctx)}
            {self.sak_ord(3, t, k, DRAKE_M, DRAKE.1, 0.48, 0., |hp| draken("orddrake", 0., 0., hp, &[], t - ORD[3] - 0.1, -1., ctx))}
            {self.matkiosken(t, k, ctx)}{self.sak_ord(4, t, k, PA_DISKEN[2] * KIOSK_M, PIEROGI_LITEN.1, 0., (1. - PA_DISKEN[1]) * KIOSK_M, |hp| bild(PIEROGI_LITEN, false, hp))}
            {stall(t, MUR_LITEN, mur.0, mur.1, MUR_M * mur.2, false, 0., ctx)}{self.sak_ord(5, t, k, TUPP_M, TUPP_LITEN.1, 0., MUR_M - 0.003, |hp| bild(TUPP_LITEN, false, hp))}
            {self.sak_ord(6, t, k, BO_M, BO.1, 0.06, 0., |hp| bild(BO, false, hp))}</g>)
    }
    /// framme: husraden, floden och slottet, och i hejdå-bilden storken, visenten och draken på sin sten
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let (z, h, dx) = SLOTT_BORTA; let (sx, sy, m) = self.plats(k, xb + dx, z); let h = h * m; let b = h * SLOTT.1 / 2.; let slott_h = h;
        let (v0, v1) = (self.plats(k, xb + RAD_SLUT, RAD_Z), self.plats(k, xb + RAD_SLUT, VATTEN_Z));
        let bort = if v0.0.min(v1.0) > 1960. && sx - b > 1960. { self.husraden(t, k, ctx) } else { let (x, y, h) = (v1.0 - 4., v1.1 - 2., 0.022 * v1.2); let nere = self.plats(k, 0., GATA_Z).1; let ner = if nere > y { nere } else { 1090. };          // kajen: stenkant och sand fram till gatan
            fframes::svgr!(<g>{self.slottet(t, sx, sy, slott_h, [v0.0 - 4., v1.0 - 4., v1.1], ctx)}<path d={format!("M{x:.1} {y:.1} L1940 {y:.1} L1940 {ner:.1} L{:.1} {ner:.1} Z", x - 0.5 * (ner - y))} fill="#EDD6B6" /><path d={format!("M{x:.1} {y:.1} L1940 {y:.1} L1940 {:.1} L{x:.1} {:.1} Z", y + h, y + h)} fill="#C4B09C" />{self.husraden(t, k, ctx)}</g>) };
        if !(K_HEL..K_NALLE).contains(&t) { return bort; }
        let (dx, dy, dm) = self.plats(k, xb + VID[2], Z);
        fframes::svgr!(<g>{bort}{draken("hejdrake", dx, dy, DRAKE_M * dm, &[], -1., t - T_NICK - 0.3, ctx)}{self.djuret(0, t, k, xb + VID[0], Z + 0.1, ctx)}{self.djuret(1, t, k, xb + VID[1], Z + 0.05, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-polen.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-polen.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-polen.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-polen.txt"), rader.join("\n") + "\n").expect("lage-slut-polen.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutPolen {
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
            <defs>{tona_in()}{defs()}{dis("pl-dis", 0.32)}{dis("pl-dis2", 0.18)}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {self.bakgrund(t, k, ctx)}
            <g filter="url(#boil-slut)">{self.framme(t, k, ctx)}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}</g>
            {buss}
            {iris}
        </svg>)
    }
}
