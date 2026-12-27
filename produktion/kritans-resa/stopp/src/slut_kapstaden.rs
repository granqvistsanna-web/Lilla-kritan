//! 132 Bussen till Kapstaden, slutet (STOPP=slut-kapstaden): återblicken, framme vid Taffelberget och hej då, utsidan. Samma kamera, buss och takt som slut_tokyo.rs.
//! Berget med sin molnduk ligger på andra sidan vattnet när bussen är framme. Tiderna skrivs av TIDER=<mapp> till slut-kapstaden.json. Replikernas längder: kapstaden_rader.rs.
use crate::{blink, bump, gulkrita, kapstaden::{berg, havet, molnbank, molnduk, platt, sprattar, vila, Djur, BG_FAS, KLIPPIS, PARLAN}, kapstaden_matt::*, kapstaden_rader::*, mjuk, paris::{defs, skugga, slag, stall}, paris_matt::Bild, paris_vag::glimt, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// pärlhönan, fyren, klippgrävlingen, Taffelberget, skorpan, blomman, stenen: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar strax efter stenen, med berget på andra sidan vattnet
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
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1330., 1230., 1330., 1180., 1130., 1130., 1130.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): pärlhönan, klippgrävlingen. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.20, 0.15];
/// den platta stenen klippgrävlingen ligger på (m)
const STEN_M: f64 = 0.075;
/// berget i återblicken: z och bredd (m). När bussen är framme ligger det på andra sidan vattnet: z och bredd
const BERG_ORD: (f32, f64) = (Z - 0.34, 1.06);
const BERG_BORTA: (f32, f64) = (-2.6, 2.75);
/// hejdå-bilden: x från bussen (m): pärlhönan, klippgrävlingens sten, fyren, berget
const VID: [f64; 4] = [0.36, 0.80, -0.56, 0.16];

/// så mycket av himlen ligger ovanför bilden: vattenlinjen hamnar på y ≈ 686, minst 45 px bakom allt som står på sanden (testet räknar)
const UPP: f64 = 250.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutKapstaden { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutKapstaden {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - if i == 3 { BERG_ORD.0 } else { Z }) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutKapstaden { x, djur: [ny("parlhonaliten", PARLAN), ny("klippgravlingliten", KLIPPIS)], ute }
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
    /// vattenlinjen i bild
    fn stranden(&self, k: Vec3) -> f64 { let (s, dy) = self.vy(k); (STRAND / 923. * 1262. - UPP - 540.) * s + 540. + dy }
    /// himlen, havet och sanden som i vägen in
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (s, dy) = self.vy(k); let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b); let y = |v: f64| v / 923. * 1262. - UPP; let ned = 1262. - UPP;
        let plattor: Vec<Svgr<'a>> = ctx.get_image("kapstaden.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y={-UPP} href={im.href()} width={b + 5.} height="1262" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}><linearGradient id="kslut" gradientUnits="userSpaceOnUse" x1="0" y1={ned - 170.} x2="0" y2={ned - 20.}><stop offset="0" stop-color={SAND_N} stop-opacity="0" /><stop offset="1" stop-color={SAND_N} /></linearGradient>
            {plattor}<rect x="-200" y={ned - 170.} width="2320" height="420" fill="url(#kslut)" />{havet(t, kam_x(t) * 300., y(HORISONT), y(STRAND), 1920.)}</g>)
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
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("kapstaden-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild. i: 0 pärlhönan, 1 klippgrävlingen
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL); let s = m * HOJD[i] / 1000.; let ord = ORD[2 * i];
        let mut p = vila([Djur::Parla, Djur::Klipp][i], t + f); p.kring = st.fot;
        if i == 0 { sprattar(&mut p, t - if hel { T_PLATS + 0.1 } else { ord + 0.1 }); p.v.push(("huvud", -8. * fonster3(t, T_NICK, 0.9))); }
        else { platt(&mut p, 1.); let lyft = if hel { fonster3(t, T_NICK - 0.2, 2.2) } else { fonster3(t, ord + 0.05, 1.3) }; p.v.push(("huvud", 11. * lyft)); p.v.push(("ora", 10. * lyft * (TAU * 2. * t).sin())); }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ord - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let g = if hel { [-1., 12.] } else { gul(2 * i, t, s) };
        fframes::svgr!(<g>{if i == 0 { skugga(x, y, 0.045 * m, 1.) } else { Svgr::empty() }}<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].ka_fri(1. - blink(t, &blinkar), g, &p, "", ctx)}</g></g>)
    }
    /// klippgrävlingen platt på sin sten, med en stenhög bakom. x: stenens mitt
    fn klippis<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, hog: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); if !(-900. ..2800.).contains(&sx) { return Svgr::empty(); }
        fframes::svgr!(<g>{if hog { self.sak(t, k, STENHOG, x + 0.15, z - 0.12, 0.15, false, ctx) } else { Svgr::empty() }}{self.sak(t, k, SITTSTEN, x, z, STEN_M, false, ctx)}{self.djuret(1, t, sx, sy - STEN_M * (1. - STEN_TOPP) * m, m, ctx)}{self.sak(t, k, SMASTENAR, x + 0.17, z + 0.04, 0.022, false, ctx)}</g>)
    }
    /// berget med molnet som en duk. (x, y): kantens mitt i bild, w: bergets bredd
    #[allow(clippy::too_many_arguments)]
    fn berget<'a>(&self, id: &str, t: f64, x: f64, y: f64, w: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (kx, kw) = (x + 0.5 * (BERG_KANTB[0] + BERG_KANTB[1] - 1.) * w, (BERG_KANTB[1] - BERG_KANTB[0]) * w);
        fframes::svgr!(<g>{molnbank(t, 9., kx, y, kw, ctx)}{berg(x, y, w, true, ctx)}{molnduk(id, t, 9., kx, y, kw, ctx)}</g>)
    }
    /// återblickens berg: på stranden bakom vägen, med en rad vita hus vid foten
    fn berget_ord<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (z, b) = BERG_ORD; let (sx, sy, m) = self.plats(k, self.x[3], z); let w = b * m; if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); } let h = w / BERG_LITEN.1; let y = sy - (1. - BERG_KANT) * h;
        let s = 1. + 0.04 * bump(t, ORD[3] - 0.25, 0.45); let [g, r] = gul(3, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur("kapstaden-ord3", vec![self.berget("sduk-g", t, sx, y, w, ctx)], g, r, [sx, sy - h / 2.], [sx - w / 2. - 40., sy - 1.25 * h - 40., w + 80., 1.25 * h + 80.]) } else { Svgr::empty() };
        let (_, _, mh) = self.plats(k, self.x[3], z + 0.06); let hh = 0.05 * mh; let hw = hh * PLATTA_LITEN.1;
        fframes::svgr!(<g><g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4}) translate({:.1} {:.1})", -sx, -sy)}>{kontur}{self.berget("sduk", t, sx, y, w, ctx)}</g>{skugga(sx - 0.55 * hw, sy + 0.012 * m, 0.48 * hw, 0.7)}{crate::kopenhamn::bild(PLATTA_LITEN, sx - 0.55 * hw, sy + 0.016 * m, hh, false, ctx)}{skugga(sx + 0.75 * hw, sy + 0.012 * m, 0.48 * hw, 0.7)}{crate::kopenhamn::bild(PLATTA_LITEN, sx + 0.75 * hw, sy + 0.016 * m, hh, true, ctx)}</g>)
    }
    /// en låg vit trädgårdsmur, som skorpan ligger på. x: mitten
    fn muren<'a>(&self, k: Vec3, x: f64) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z - 0.02); let (w, h) = (0.42 * m, MUR_M * m); if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        fframes::svgr!(<g>{skugga(sx, sy - 1., 0.5 * w, 1.)}<rect x={sx - w / 2. + 6.} y={sy - h + 8.} width={w - 12.} height={h - 8.} rx="6" fill="#EFE9DC" /><rect x={sx - w / 2. + 6.} y={sy - 0.32 * h} width={w - 12.} height={0.32 * h} rx="6" fill="#E3DBCB" /><rect x={sx - w / 2.} y={sy - h} width={w} height={0.2 * h} rx={0.08 * h} fill="#FBF8F1" /></g>)
    }
    /// skorpans blå fat på muren, som fatet i fönstret (mat som står framme ligger på ett fat, Sanna 27/12)
    fn fatet<'a>(&self, k: Vec3, x: f64) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z - 0.02); let r = 0.115 * m; let y = sy - (MUR_M + 0.016) * m; if !(-300. ..2220.).contains(&sx) { return Svgr::empty(); }
        fframes::svgr!(<g><ellipse cx={sx} cy={y + 0.2 * r} rx={0.7 * r} ry={0.09 * r} fill="#8E8574" opacity="0.4" /><path d={format!("M{:.1} {y:.1} Q{:.1} {:.1} {:.1} {:.1} L{:.1} {:.1} Q{:.1} {:.1} {:.1} {y:.1} Z", sx - r, sx - 0.8 * r, y + 0.2 * r, sx - 0.5 * r, y + 0.2 * r, sx + 0.5 * r, y + 0.2 * r, sx + 0.8 * r, y + 0.2 * r, sx + r)} fill="#5E9BC4" /><ellipse cx={sx} cy={y} rx={r} ry={0.11 * r} fill="#7FB6D8" /></g>)
    }
    /// det blänker i lyktan när ordet sägs och när vi säger hej då
    fn lyktan<'a>(&self, k: Vec3, x: f64, z: f32, h: f64, u: f64) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); glimt(sx - 0.02 * h * m, sy - h * m * (1. - LYKTA_Y + 0.01), 0.1 * h * m, u) }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, false, ctx);
        let bild = |(fil, bh): Bild, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        let (hx, hy, hm) = self.plats(k, self.x[0], Z);
        fframes::svgr!(<g>{self.berget_ord(t, k, ctx)}{runt(BUSKE, 0, 0.27, 0.15)}{runt(GRASTUVA, 0, -0.3, 0.07)}{self.djuret(0, t, hx, hy, hm, ctx)}
            {runt(DYN_LAG, 1, 0.2, 0.06)}{self.sak_ord(1, t, k, 0.5, FYREN_LITEN.1, 0.3, 0., |hp| bild(FYREN_LITEN, hp))}{self.lyktan(k, self.x[1], Z, 0.5, t - ORD[1] - 0.15)}{runt(GRASTUVA2, 1, -0.24, 0.06)}
            {self.klippis(t, k, self.x[2], Z, true, ctx)}
            {self.muren(k, self.x[4])}{self.fatet(k, self.x[4])}{self.sak_ord(4, t, k, 0.085, SKORPAN_LITEN.1, 0., 0.96 * MUR_M + 0.016, |hp| bild(SKORPAN_LITEN, hp))}
            {self.sak(t, k, GRASTUVA2, self.x[5] + 0.3, Z - 0.03, 0.06, false, ctx)}{self.sak(t, k, BUSKE_GRON, self.x[5], Z - 0.02, 0.13, false, ctx)}{self.sak_ord(5, t, k, 0.17, BLOMMAN_LITEN.1, 0., 0.05, |hp| bild(BLOMMAN_LITEN, hp))}
            {self.sak_ord(6, t, k, 0.12, STENEN_LITEN.1, 0.46, 0., |hp| bild(STENEN_LITEN, hp))}{self.sak(t, k, SMASTENAR, self.x[6] + 0.25, Z + 0.02, 0.022, false, ctx)}</g>)
    }
    /// framme: berget med duken på stranden, och i hejdå-bilden djuren och fyren
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let (z, b) = BERG_BORTA; let (sx, _, m) = self.plats(k, xb + VID[3], z); let w = b * m;
        let berget = if sx - w / 2. > 1960. { Svgr::empty() } else { let h = w / BERG_LITEN.1; let fot = self.stranden(k) + 0.012 * w; let dh = 0.62 * w / DYN_LAG.1;
            // foten står på sanden innanför vattenlinjen, bakom en låg dyn: inget får se ut att flyta på vattnet (Sanna 27/12, 127)
            fframes::svgr!(<g>{self.berget("fduk", t, sx, fot - (1. - BERG_KANT) * h, w, ctx)}{skugga(sx, fot, 0.46 * w, 0.8)}{crate::kopenhamn::bild(DYN_LAG, sx - 0.29 * w, fot + 0.16 * dh, dh, false, ctx)}{crate::kopenhamn::bild(DYN_LAG, sx + 0.29 * w, fot + 0.2 * dh, dh, true, ctx)}</g>) };
        if !(K_HEL..K_NALLE).contains(&t) { return berget; }
        let (hx, hy, hm) = self.plats(k, xb + VID[0], Z + 0.42);
        fframes::svgr!(<g>{berget}{self.sak(t, k, DYN_LAG, xb + VID[2] - 0.12, Z - 0.1, 0.055, false, ctx)}{self.sak(t, k, FYREN_LITEN, xb + VID[2], Z - 0.02, 0.5, false, ctx)}{self.lyktan(k, xb + VID[2], Z - 0.02, 0.5, t - T_NICK)}{self.sak(t, k, BUSKE_LITEN, xb + 0.42, Z - 0.05, 0.13, false, ctx)}{self.klippis(t, k, xb + VID[1], Z + 0.1, false, ctx)}{self.djuret(0, t, hx, hy, hm, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-kapstaden.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-kapstaden.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-kapstaden.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-kapstaden.txt"), rader.join("\n") + "\n").expect("lage-slut-kapstaden.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutKapstaden {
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
            <defs>{tona_in()}{defs()}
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
#[cfg(test)]
mod tests {
    use super::*;
    /// inget står i vattnet (Sanna 27/12, 127): foten längst bak i varje kamera ligger på sanden
    #[test]
    fn slut_ka_pa_sanden() { let f = SlutKapstaden::new(); for (t, z) in [(ORD[3], BERG_ORD.0), (ORD[0], Z - 0.05), (K_HEL + 0.1, Z - 0.1)] { let k = f.kamera(t); let (fot, vatten) = (f.plats(k, 0., z).1, f.stranden(k)); eprintln!("fot {fot:.0} vatten {vatten:.0}"); assert!(fot > vatten + 25.); } }
}
