//! 131 Bussen till Brasilia, slutet (STOPP=slut-brasilia): återblicken, framme vid katedralen och hej då, utsidan. Samma kamera, buss och takt som slut_paris.rs.
//! Katedralen står bakom husraderna hela vägen och kommer närmare (Sanna 28/12: en riktig stad i återblicken och på slutplatsen). Tiderna skrivs av TIDER=<mapp> till slut-brasilia.json. Replikernas längder: brasilia_rader.rs.
use crate::{blink, brasilia::{bild, bron, fagel, katedral, kiosken, stall, vila, Djur, BG_FAS, KAPYBARAN, PA_DISKEN, TUKANEN}, brasilia_matt::*, brasilia_rader::*, bump, gulkrita, mjuk, paris::{defs, dis, skugga, slag, Pose}, paris_matt::Bild, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// tukanen, katedralen, bron, kapybaran, ostbrödet, fotbollen, sjön: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
/// bussen stannar vid katedralen strax efter sjön
const T_BROMS: f64 = ORD[6] + 1.6;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.1;
const T_TACK: f64 = T_FRAMME + R56 + 0.6;
const T_TUT: f64 = T_TACK + R57 + 0.2;
/// 0,01 s före bildrutan (26,39 s): mitt på rutan (26,400 s) fick nallens tabell helbildens storlek i en ruta
const K_NARA: f64 = T_TUT + 1.59;
const T_FIN: f64 = K_NARA + 0.51;
const T_BRUM: f64 = T_FIN + R58 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + R59 + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + R60 + 0.15;
const K_NALLE: f64 = T_NICK + 1.7;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R61 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

/// sjön i återblicken (Sanna 29/12: "better integrate sjön"): en yta i markens perspektiv, mellan husraden och vägen, med den bortre husraden på andra sidan.
/// Målad av avsnitt/131-bussen-till-brasilia/lager/sjo-mark.py som den ser ut när kameran står mitt för: bildens ruta i px (x, y, bredd, höjd)
const SJO_MARK: &str = "brasilia-sjo-mark.png";
const SJO_RUTA: [f64; 4] = [500., 690., 920., 125.];
/// sjöns mitt, och var den främre husraden slutar vid stranden (m)
const SJO_X: f64 = 4.77;
const SJO_KANT: f64 = 4.42;
/// nallens närbilder: var husen slutar och börjar igen (bildens px: främre raden, bortre raden), och katedralens mitt och storlek. Kameran är så nära att helbildens torg hamnar utanför fönstret (Sanna 29/12: "polish bg here")
const NARA: [([[f64; 2]; 2], [f64; 2]); 2] = [([[1210., 2000.], [1250., 1960.]], [1640., 0.8]), ([[1080., 1800.], [1110., 1735.]], [1322., 0.76])];
// ---- platserna (m), som slut_madagaskar.rs ----
const Z: f32 = -0.22;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs (katedralen står i bakgrunden, se `kat_px`)
const ORD_X: [f64; 7] = [1300., 1330., 1220., 1290., 1130., 1130., 1130.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): tukanen, kapybaran. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.15, 0.235];
/// hejdå-bilden: x från bussen (m): tukanen i trädet, kapybaran med fåglarna
const VID: [f64; 2] = [-0.45, 0.80];
/// grenen tukanen sitter på, trädets höjd och hur långt till höger om tukanen det står
const GREN_M: f64 = 0.17;
const TRAD_M: [f64; 2] = [0.5, 0.17];
/// katedralen i bakgrunden: höjden i bild (px) när bussen åker och när den är framme
const KAT_PX: [f64; 2] = [330., 440.];
/// husraderna (z, husens höjd i m): den främre på en ljus trottoar, den bortre högre och i dis
const RAD_FRAM: (f32, f64) = (-0.77, 0.245);
const RAD_BAK: (f32, f64) = (-1.0, 0.31);
/// luckorna i raderna, i bildens px: gatan där katedralen syns på sitt ord, och torget där den står när bussen är framme
const LUCKOR: [[f64; 2]; 2] = [[1440., 1860.], [1130., 1650.]];
/// kioskens höjd (m)
const KIOSK_M: f64 = 0.4;
/// var horisonten ligger i bild (bakgrundens trädrand)
const HOR: f64 = 687.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
/// vilken av nallens närbilder det är
fn nara(t: f64) -> Option<usize> { if t >= K_NALLE { Some(1) } else if (K_NARA..K_HEL).contains(&t) { Some(0) } else { None } }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutBrasilia { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutBrasilia {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - Z) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutBrasilia { x, djur: [ny("tukanliten", TUKANEN), ny("kapybaraliten", KAPYBARAN)], ute }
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
    /// katedralen (x, fot, höjd) i helbildens px: närmar sig med vägen, geometriskt som något man åker mot
    fn kat_px(t: f64) -> [f64; 3] { let u = (buss_x(t) / buss_x(SLUT)).clamp(0., 1.); let v = u.powf(1.6); if let Some(n) = nara(t) { let [x, s] = NARA[n].1; return [x, HOR + 30., s * KAT_PX[1]]; } [if t >= K_HEL { 1268. } else { 1660. - 270. * u.powi(4) }, HOR + 6. + 24. * v, if t >= K_HEL { 0.86 } else { 1. } * KAT_PX[0] * (KAT_PX[1] / KAT_PX[0]).powf(v)] }
    /// glaset: tänds på ordet, lyser när bussen är framme, och glittrar till på "Hej då, Brasilia!"
    fn ljus(t: f64) -> [f64; 3] { [0., 0.18, 0.36].map(|d| (0.9 * bump(t, ORD[1] + d, 1.3) + 0.6 * mjuk((t - T_FRAMME - d) / 0.5) + 0.4 * bump(t, T_NICK + d, 1.1)).min(1.)) }
    /// himlen och den röda jorden som i vägen in, och katedralen för sig (husen ligger mellan dem eller framför, se render_frame)
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> [Svgr<'a>; 2] {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("brasilia.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y="-132" href={im.href()} width={b + 5.} height="1216" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        // vita moln långt bort
        let moln: Vec<Svgr<'a>> = [(300., 330., 120., MOLN1), (1500., 240., 90., MOLN2), (2700., 360., 80., MOLN3), (3700., 280., 110., MOLN1)].iter().map(|&(x, y, h, b)| bild(b, (x - bx * 0.6 - 4. * t).rem_euclid(4320.) - 600., y, h, false, ctx)).collect();
        // den vita staden långt bort, blek vid horisonten bakom torget
        let stad_px: [f64; 2] = match nara(t) { Some(0) => [1410., 1800.], Some(_) => [1200., 1640.], None => [1130., 1680.] };
        let langt: Vec<Svgr<'a>> = stad_px.iter().map(|&x| { let x = x + (kam_x(SLUT) - kam_x(t)) * 300.; fframes::svgr!(<g opacity="0.75">{bild(HUS_LANGT, x, HOR + 3., 66., false, ctx)}</g>) }).collect();
        let [tx, ty, th] = Self::kat_px(t); let g = gul(1, t, 1.); let pop = 1. + 0.05 * bump(t, ORD[1] - 0.25, 0.45); let lj = Self::ljus(t); let kat = |id: &str| katedral(id, tx, ty, th, lj, true, ctx);
        // långt bort ligger det i dis, som husen vid horisonten, och klarnar när bussen kommer närmare
        let u = (buss_x(t) / buss_x(SLUT)).clamp(0., 1.);
        let kontur = if g[0] > 0. && t < T_TUT { gulkrita::kontur("brasilia-ord1", vec![kat("kat-g")], g[0], 12., [tx, ty - th / 2.], [tx - 0.7 * th - 30., ty - th - 30., 1.4 * th + 60., th + 60.]) } else { Svgr::empty() };
        let tr = format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy);
        [fframes::svgr!(<g transform={tr.clone()}>{plattor}{moln}{langt}</g>),
         fframes::svgr!(<g transform={tr}>{dis("tdis", 0.16 * (1. - u) + 0.04)}{skugga(tx, ty, 0.42 * th * KATEDRAL.1, 0.8)}<g transform={format!("translate({tx:.1} {ty:.1}) scale({pop:.4}) translate({:.1} {:.1})", -tx, -ty)}>{kontur}<g filter="url(#tdis)">{kat("kat-slut")}</g></g></g>)]
    }
    /// staden: två husrader på varsitt djup, från återblickens början till förbi torget, med en gata och ett torg mellan husen. Husen dras ut lite så att varje kvarter går jämnt upp
    fn staden<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let f = self.ute.f as f64; let lucka = |z: f32, i: usize| { let kx = kam_x([ORD[1] + 0.35, SLUT][i]); LUCKOR[i].map(|px| kx + (px - 960.) * (K0[2] - z) as f64 / f) };
        let sjo = t < K_NARA;
        // i nallens närbilder flyttas husen till vänster och till höger om torget så att katedralen syns fritt mellan dem
        let flytt = |z: f32| -> [f64; 2] { nara(t).map_or([0.; 2], |n| { let (l, g) = (NARA[n].0[(z == RAD_BAK.0) as usize], lucka(z, 1)); std::array::from_fn(|i| k.x as f64 + (l[i] - 960.) * (k.z - z) as f64 / f - g[i]) }) };
        let rad = |(z, h): (f32, f64), b: Bild, fas: f64| -> Svgr<'a> {
            let ([a0, a1], [b0, b1], [dv, dh]) = (lucka(z, 0), lucka(z, 1), flytt(z)); let w = h * b.1; let slut = if sjo && z == RAD_FRAM.0 { SJO_KANT } else { b0 };
            let v: Vec<Svgr<'a>> = [(a0 - 3. * w, a0, 3.), (a1 + dv, slut + dv, ((slut - a1) / w).round().max(1.)), (b1 + dh, b1 + dh + 3. * w, 3.)].iter().flat_map(|&(x0, x1, n)| (0..n as usize).map(move |i| (x0 + (x1 - x0) * i as f64 / n, (x1 - x0) / n)))
                .filter_map(|(x, w)| { let (sx, sy, m) = self.plats(k, x, z); if sx > 1960. || sx + w * m < -40. { return None; } ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={sx} y={sy - h * m} width={w * m / 0.973 + fas} height={h * m} preserveAspectRatio="none" />)) }).collect();
            fframes::svgr!(<g>{v}</g>) };
        let (_, y, m) = self.plats(k, 0., RAD_FRAM.0); let s = m / 1000.;
        // träden står på trottoaren framför skarvarna mellan husen
        let [_, a1] = lucka(RAD_FRAM.0, 0); let trad: Vec<Svgr<'a>> = [(-1.9, GULTRAD), (-1.02, MANGOTRAD), (0.08, MANGOTRAD), (0.95, GULTRAD), (if sjo { 1.5 } else { 1.85 }, MANGOTRAD), (3.45, MANGOTRAD), (4.3, GULTRAD)].iter().map(|&(dx, b)| self.sak(t, k, b, a1 + dx + flytt(RAD_FRAM.0)[(dx > 3.) as usize], RAD_FRAM.0 + 0.03, 0.27, false, ctx)).collect();
        let trottoar = fframes::svgr!(<g><rect x="-20" y={y - 5. * s} width="1960" height={26. * s} fill="#EFE3D2" /><rect x="-20" y={y + 15. * s} width="1960" height={8. * s} fill="#CDB49C" /><rect x="-20" y={y + 23. * s} width="1960" height={12. * s} fill="#7A3B22" opacity="0.18" /></g>);
        fframes::svgr!(<g>{rad(RAD_BAK, HUS_BAK, 1.)}{trottoar}{if sjo { self.sjon(t, k, ctx) } else { Svgr::empty() }}{rad(RAD_FRAM, HUS, 1.)}{trad}{if sjo { self.stranden(t, k, ctx) } else { Svgr::empty() }}{if nara(t) == Some(1) { fframes::svgr!(<g>{stall(t, SAVTRAD, 1728., 742., 215., false, ctx)}{stall(t, BUSKE, 1545., 748., 52., false, ctx)}</g>) } else { Svgr::empty() }}</g>)
    }
    /// sjön på marken. Kameran åker i sidled på samma höjd, så markens perspektiv blir en skevning kring ögonhöjden (y 540)
    fn sjon<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let [x, y, b, h] = SJO_RUTA; let q = (SJO_X - k.x as f64) / k.y as f64; let mitt = 960. + q * 205.; if !(-600. ..2520.).contains(&mitt) { return Svgr::empty(); }
        let im = || -> Svgr<'a> { ctx.get_image(SJO_MARK).map(|im| fframes::svgr!(<g transform={format!("matrix(1 0 {q:.5} 1 {:.2} 0)", -540. * q)}><image href={im.href()} x={x} y={y} width={b} height={h} preserveAspectRatio="none" /></g>)).into() };
        let [g, r] = gul(6, t, 1.); let kontur = if g > 0. && t < T_TUT { gulkrita::kontur("brasilia-ord6", vec![im()], g, r, [mitt, 750.], [mitt - 520., 660., 1040., 190.]) } else { Svgr::empty() };
        // vattnet glittrar sakta
        let glitter: Vec<Svgr<'a>> = (0..9).map(|i| { let f = i as f64; let (gx, gy) = (690. + (f * 337.).rem_euclid(540.) + 5. * (TAU * t / 5. + f).sin(), 722. + (f * 23.).rem_euclid(41.)); let w = 26. + 0.6 * (gy - 720.);
            fframes::svgr!(<path d={format!("M{:.1} {gy:.1} q{:.1} -2.5 {w:.1} 0", gx + q * (gy - 540.), w / 2.)} stroke="#F1FBFC" stroke-width="2.4" stroke-linecap="round" fill="none" opacity={(0.32 + 0.3 * (TAU * t / 3.4 + 1.7 * f).sin()).max(0.03)} />) }).collect();
        fframes::svgr!(<g>{kontur}{im()}{glitter}</g>)
    }
    /// vassen och gräset som växer in över sjöns kant, bakifrån och fram. (bild, x och y i sjöns ruta, höjd i m, speglas i vattnet)
    fn stranden<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let v: Vec<Svgr<'a>> = [(GRASLAG, 800., 710., 0.026, false), (GRASLAG, 1120., 711., 0.03, false), (GRASHOG, 640., 723., 0.062, false), (VASS, 690., 724., 0.105, true), (GRASLAG, 1290., 726., 0.04, false), (VASS, 1245., 724., 0.08, true), (GRASLAG, 590., 760., 0.04, false), (GRASHOG, 1262., 776., 0.07, false), (GRASLAG, 1190., 786., 0.03, false)].iter().map(|&(b, px, py, h, sp)| {
            let (d, x) = (py - 540., SJO_X + (px - 960.) * k.y as f64 / (py - 540.)); let z = k.z - (self.ute.f as f64 * k.y as f64 / d) as f32; let (sx, sy, m) = self.plats(k, x, z); let hp = h * m;
            let spegel = if sp { fframes::svgr!(<g opacity="0.24" transform={format!("translate({sx:.1} {:.1}) scale(1 -0.42)", sy - 2.)}>{bild(b, 0., 0., hp, false, ctx)}</g>) } else { Svgr::empty() };
            fframes::svgr!(<g>{spegel}{stall(t, b, sx, sy, hp, px > 960. && !sp, ctx)}</g>) }).collect();
        fframes::svgr!(<g>{v}</g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `bild` ritar den med foten i (0, 0) och höjden 1 × hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, bh: f64, sk: f64, lyft: f64, bild: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], Z); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("brasilia-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djurets pose: svaret på ordet och på "Hej då, Brasilia!". Tukanen nickar med hela näbben, kapybaran bara lite
    fn pose(&self, i: usize, t: f64) -> Pose {
        let hel = t >= K_HEL; let v = (if hel { fonster3(t, T_NICK + 0.15 * i as f64, 1.3) } else { fonster3(t, ORD[3 * i] + 0.05, 1.3) }) * (TAU * t / 1.1).sin();
        let mut p = vila([Djur::Tukan, Djur::Kapybara][i], t + i as f64 * 0.7); p.v.push(("huvud", if i == 0 { 9. } else { 2.2 } * v)); p
    }
    /// djuret med fotpunkten på (x, y) i bild
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL); let s = m * HOJD[i] / 1000.;
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[3 * i] - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let sakta = if i == 1 { mjuk(1.4 * bump(t, T_NICK + 0.2, 1.2)) } else { 0. };   // kapybaran blinkar sakta till hej då
        let g = if hel { [-1., 12.] } else { gul(3 * i, t, s) };
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].br_fri((1. - blink(t, &blinkar)).min(1. - sakta), g, p, ctx)}</g>)
    }
    /// tukanen på en gren ur sitt träd
    fn tukanen<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); let gh = 0.05 * m; let gy = sy - GREN_M * m; let p = self.pose(0, t);
        fframes::svgr!(<g>{self.sak(t, k, TUKANTRAD, x + TRAD_M[1], Z, TRAD_M[0], false, ctx)}{bild(GREN, sx + 0.03 * m, gy + (1. - GREN_FOT) * gh, gh, false, ctx)}{self.djuret(0, t, sx, gy + 1., m, &p, ctx)}</g>)
    }
    /// kapybaran i gräset vid stranden, med de två fåglarna på ryggen och huvudet
    fn kapybaran<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); let s = m * HOJD[1] / 1000.; let p = self.pose(1, t); let st = &self.djur[1];
        let fag = |i: usize, del: &str, q: [f64; 2]| { let v = st.br_pa(&p, del, q); let pip = if t >= K_HEL { bump(t, T_NICK + 0.5 + 0.25 * i as f64, 0.4) } else { 0. };
            fagel(sx + (v[0] - st.stopp.fot[0]) * s, sy + (v[1] - st.stopp.fot[1]) * s, 0.038 * m, -9. * pip + 2. * (TAU * t / 2.3 + 2. * i as f64).sin(), 1., 1. - blink(t, &[3.4 + i as f64, 8.8, 11.6 + i as f64, K_HEL + 1.4 + i as f64]), true, ctx) };
        fframes::svgr!(<g>{self.sak(t, k, GRASHOG, x + 0.17, Z - 0.04, 0.14, false, ctx)}{self.sak(t, k, GRASLAG, x - 0.17, Z - 0.02, 0.04, false, ctx)}{skugga(sx, sy, 0.4 * HOJD[1] * m, 1.)}{self.djuret(1, t, sx, sy, m, &p, ctx)}{fag(0, "kropp", KAPYBARA_BAK)}{fag(1, "huvud", KAPYBARA_HJASSA)}</g>)
    }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, false, ctx);
        let b0 = |b: Bild, hp: f64| -> Svgr<'a> { ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * b.1 / 2.} y={-hp} width={hp * b.1} height={hp} preserveAspectRatio="none" />)).into() };
        // vattnet under bron, kiosken där brödet säljs, och gräsmattan bollen ligger på
        let (vx, vy, m) = self.plats(k, self.x[2], Z); let vatten = fframes::svgr!(<g><ellipse cx={vx} cy={vy + 5.} rx={0.275 * m} ry={0.021 * m} fill="#F0D9AE" /><ellipse cx={vx} cy={vy + 2.} rx={0.264 * m} ry={0.017 * m} fill="#74C0E4" /></g>);
        let kioskx = self.x[4] - (PA_DISKEN[0] - 0.5) * KIOSK_M * KIOSK.1; let (hx, hy, hm) = self.plats(k, kioskx, Z);
        let (gx, gy, gm) = self.plats(k, self.x[5], Z); let gras = fframes::svgr!(<g><ellipse cx={gx + 0.03 * gm} cy={gy + 4.} rx={0.235 * gm} ry={0.024 * gm} fill="#6E9B45" /><ellipse cx={gx + 0.03 * gm} cy={gy + 1.} rx={0.228 * gm} ry={0.021 * gm} fill="#8FB95A" />{bild(GRASLAG, gx + 0.17 * gm, gy + 2., 0.05 * gm, false, ctx)}{bild(GRASLAG, gx - 0.13 * gm, gy - 2., 0.036 * gm, true, ctx)}</g>);
        fframes::svgr!(<g>{runt(SAVTRAD, 1, -0.1, 0.3)}{runt(PALM, 3, -0.27, 0.42)}
            {self.tukanen(t, k, self.x[0], ctx)}{vatten}
            {self.sak_ord(2, t, k, 0.075, 6.2, 0., 0., |hp| bron("bro-ord", -0.99 * hp * BAGE.1, 0., hp * BAGE.1, 0.99 * hp * BAGE.1, true, ctx))}
            {self.kapybaran(t, k, self.x[3], ctx)}
            {kiosken("br-slutkiosk", (t - 9.6).clamp(0., 5.99), hx, hy, KIOSK_M * hm, false, ctx)}{self.sak_ord(4, t, k, 0.082, BROD_LITEN.1, 0., (1. - PA_DISKEN[1]) * KIOSK_M, |hp| fframes::svgr!(<g><ellipse cx="0" cy={-0.02 * hp} rx={0.78 * hp} ry={0.13 * hp} fill="#5FA9D6" /><ellipse cx="0" cy={-0.06 * hp} rx={0.72 * hp} ry={0.1 * hp} fill="#FFFDF6" /><g transform={format!("translate(0 {:.2})", -0.05 * hp)}>{b0(BROD_LITEN, hp)}</g></g>))}
            {gras}{self.sak_ord(5, t, k, 0.115, BOLL_LITEN.1, 0.4, 0., |hp| b0(BOLL_LITEN, hp))}
            {self.sak(t, k, PALM2, 4.33, -0.5, 0.33, false, ctx)}</g>)
    }
    /// framme: låga träd vid katedralen, och i hejdå-bilden tukanen i sitt träd och kapybaran med fåglarna
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let s = |b: Bild, dx: f64, h: f64| self.sak(t, k, b, xb + dx, Z - 0.05, h, false, ctx);
        if !(K_HEL..K_NALLE).contains(&t) { return fframes::svgr!(<g>{s(SAVTRAD, 0.84, 0.28)}{s(BUSKE, 0.62, 0.06)}</g>); }
        fframes::svgr!(<g>{self.tukanen(t, k, xb + VID[0], ctx)}{self.kapybaran(t, k, xb + VID[1], ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-brasilia.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-brasilia.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-brasilia.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-brasilia.txt"), rader.join("\n") + "\n").expect("lage-slut-brasilia.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutBrasilia {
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
        // katedralen står bakom husen, på torget mellan dem
        let [himmel, kat] = self.bakgrund(t, k, ctx); let stad = self.staden(t, k, ctx); let landet = fframes::svgr!(<g>{kat}{stad}</g>);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {himmel}{landet}
            <g filter="url(#boil-slut)">{if t < K_NARA { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.framme(t, k, ctx)}</g>
            {buss}
            {iris}
        </svg>)
    }
}
