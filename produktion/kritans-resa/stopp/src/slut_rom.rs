//! 135 Bussen till Rom, slutet (STOPP=slut-rom): återblicken, framme vid Colosseum och hej då, utsidan i kvällsljus. Samma kamera, buss och takt som slut_kapstaden.rs.
//! Tiderna skrivs av TIDER=<mapp> till slut-rom.json. Replikernas längder: rom_rader.rs.
use crate::{blink, bump, gulkrita, mjuk, paris::{defs, skugga, slag, stall}, paris_matt::Bild, rom::{gatstenar, kiosken, kvallshimmel, raden, siluetten, trottoaren, vattnet, vila, Djur, Form, BG_FAS, HAGERN, PA_DISKEN, SVALAN}, rom_matt::*, rom_rader::*, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::PI;

/// svalan, fontänen, hägern, Colosseum, glassen, skotern, pelaren: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar strax efter pelaren, med Colosseum bakom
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
const ORD_X: [f64; 7] = [1180., 1230., 1330., 1060., 1130., 1130., 1130.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): svalan, hägern. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.135, 0.36];
/// Colosseum i återblicken, och när bussen är framme: z och bredd (m)
const COL_ORD: (f32, f64) = (Z - 0.40, 0.92);
const COL_BORTA: (f32, f64) = (-1.1, 1.36);
/// svalans hus med boet: höjden (m). Boets mitt, kant och bredd i delar av husets höjd är samma som i stoppet (rom.rs: VAGG_H, BO_Y, BO_W)
const TAK_M: f64 = 0.37;
/// skotern, pelaren och glasskiosken: höjden (m)
const SKOTER_M: f64 = 0.19;
const PELARE_M: f64 = 0.42;
const KIOSK_M: f64 = 0.50;
/// husraden och siluetten bakom allt: djup och höjd (Sanna 28/12)
const STAD: (f32, f64) = (-1.7, 0.56);
const LANGT: (f32, f64) = (-4.6, 1.75);
/// hejdå-bilden: x från bussen (m): hägern, pelaren med svalan, fontänen, Colosseum
const VID: [f64; 4] = [0.40, 0.88, -0.60, 0.34];
/// så mycket av himlen ligger ovanför bilden
const UPP: f64 = 190.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
/// kvällshimlen genom Colosseums öppna valv, så att husraden bakom inte syns i dem
fn valven<'a>(x: f64, y: f64, w: f64, h: f64) -> Svgr<'a> { let r = |[a, b, c, d]: [f64; 4]| format!("M{:.1} {:.1}H{:.1}V{:.1}H{:.1}Z", x + (a - 0.5) * w, y - (1. - b) * h, x + (c - 0.5) * w, y - (1. - d) * h, x + (a - 0.5) * w); fframes::svgr!(<path d={r([0.17, 0.13, 0.60, 0.32]) + &r([0.12, 0.34, 0.68, 0.54])} fill="#F6DC9E" />) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutRom { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutRom {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - if i == 3 { COL_ORD.0 } else { Z }) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutRom { x, djur: [ny("svalaliten", SVALAN), ny("hagerliten", HAGERN)], ute }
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
    /// himlen i kvällsljus, träden längst bort och torget, som i vägen in
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (s, dy) = self.vy(k); let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b); let ned = 1262. - UPP;
        let plattor: Vec<Svgr<'a>> = ctx.get_image("rom.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y={-UPP} href={im.href()} width={b + 5.} height="1262" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}><linearGradient id="rslut" gradientUnits="userSpaceOnUse" x1="0" y1={ned - 170.} x2="0" y2={ned - 20.}><stop offset="0" stop-color={TORG_N} stop-opacity="0" /><stop offset="1" stop-color={TORG_N} /></linearGradient>
            {plattor}<g transform={format!("translate(0 {:.1})", -UPP)}>{kvallshimmel("rkv", 1., 1920., 1262.)}</g><rect x="-200" y={ned - 170.} width="2320" height="420" fill="url(#rslut)" /></g>)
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
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("rom-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild. i: 0 svalan, 1 hägern
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL); let s = m * HOJD[i] / 1000.; let ord = ORD[2 * i];
        let mut p = vila([Djur::Svala, Djur::Hager][i], t + f); p.kring = st.fot; let u = if hel { t - T_NICK } else { t - ord - 0.1 };
        if i == 0 { p.v.push(("stjart", 13. * (2. * PI * 2.2 * u).sin() * fonster3(u, 0., 1.4))); p.v.push(("huvud", -7. * fonster3(u, 0.2, 0.9))); }
        else { p.v.push(("huvud", -11. * fonster3(u, 0.1, 1.))); p.v.push(("hals", -3. * fonster3(u, 0.1, 1.))); }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ord - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let g = if hel { [-1., 12.] } else { gul(2 * i, t, s) };
        fframes::svgr!(<g>{if i == 1 { skugga(x, y, 0.05 * m, 1.) } else { Svgr::empty() }}<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].ro_fri(1. - blink(t, &blinkar), g, &p, Form { ut: false, slag: 1. }, "", ctx)}</g></g>)
    }
    /// staden bakom återblicken och slutplatsen: kupolen i dis, husraden vägg i vägg, trottoaren och stenläggningen fram till bussen
    fn staden<'a>(&self, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let v = [-120., 2040.]; let (hx, hy, hm) = self.plats(k, 0., STAD.0); let (lx, ly, lm) = self.plats(k, 0.6, LANGT.0);
        let sten: Vec<Svgr<'a>> = (0..18).filter_map(|i| { let z = -1.42 + 0.17 * i as f32; let (a, b) = (self.plats(k, 0.03 * i as f64, z), self.plats(k, 0., z + 0.17)); (z < k.z - 0.2 && a.1 < 1120.).then(|| gatstenar(a.0, a.1, 0.55 * (b.1 - a.1).min(60.), v)) }).collect();
        fframes::svgr!(<g>{siluetten(lx, ly.max(hy - 0.1 * hm), LANGT.1 * lm, v, ctx)}{raden(hx, hy, STAD.1 * hm, v, ctx)}{trottoaren(hy, 1.1 * hm / 715., v)}{sten}</g>)
    }
    /// svalans hus med boet under takkanten: svalan sitter nere i skålen, framför boets bakre kant och bakom den främre. x: boets mitt
    fn bohuset<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z - 0.03); let q = TAK_M * m / 930.; let w = 930. * q * TAKVAGG.1; if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let b = |b: Bild, x: f64, y: f64, h: f64| crate::kopenhamn::bild(b, x, y, h, false, ctx); let bh = 250. / BO.1; let by = sy - (860. - 402. + BO_RAND * bh - bh) * q; let hus = |x: f64, y: f64| b(TAKVAGG, x, y, 930. * q);
        fframes::svgr!(<g>{slag(sx + 40. * q, sy - 2., [0.4, 0.13], hus(0., 0.))}{skugga(sx + 40. * q, sy - 2., 0.46 * w, 1.)}{hus(sx + 40. * q, sy)}<g transform={format!("translate({:.1} {:.1})", 9. * q, 11. * q)} opacity="0.8" filter="url(#pvagg)">{b(BO, sx, by, bh * q)}</g>{b(BO, sx, by, bh * q)}{self.djuret(0, t, sx + 40. * q, sy - (860. - 428.) * q, 0.38 * TAK_M / 0.93 / HOJD[0] * m, ctx)}{b(BO_FRAM, sx, by, bh * q)}</g>)
    }
    /// fontänen med vattnet. x: mitten (m), b: bredden (m), st: mittstrålens höjd
    fn fontanen<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, b: f64, st: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); let w = b * m; if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        fframes::svgr!(<g>{self.sak(t, k, FONTAN_LITEN, x, z, b / FONTAN.1, false, ctx)}{vattnet(t, sx, sy, w, st)}</g>)
    }
    /// återblickens Colosseum: på torget bakom vägen
    fn colosseum_ord<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (z, b) = COL_ORD; let (sx, sy, m) = self.plats(k, self.x[3], z); let w = b * m; if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); } let h = w / COLOS_LITEN.1;
        let s = 1. + 0.04 * bump(t, ORD[3] - 0.25, 0.45); let [g, r] = gul(3, t, 1.); let form = || fframes::svgr!(<g>{valven(sx, sy, w, h)}{crate::kopenhamn::bild(COLOS_LITEN, sx, sy, h, false, ctx)}</g>);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur("rom-ord3", vec![form()], g, r, [sx, sy - h / 2.], [sx - w / 2. - 40., sy - h - 40., w + 80., h + 80.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{skugga(sx, sy - 2., 0.52 * w, 1.)}<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4}) translate({:.1} {:.1})", -sx, -sy)}>{kontur}{form()}</g></g>)
    }
    /// kiosken där kafémannen säljer glassen. Glassen på disken ritas av sak_ord, med gul kontur på sitt ord
    fn glasskiosken<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, self.x[4] - (PA_DISKEN[0] - 0.5) * KIOSK_M * KIOSK.1, Z); kiosken("sl-roglass", t, ORD[4] - 0.5, sx, sy, KIOSK_M * m, false, ctx) }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.12, h, false, ctx);
        let bild = |(fil, bh): Bild, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        let (hx, hy, hm) = self.plats(k, self.x[2], Z); let (fx, fy, fm) = self.plats(k, self.x[1], Z); let v = 1. + 0.8 * mjuk((t - ORD[1]) / 0.8);
        let vatten = if (-700. ..2620.).contains(&fx) { vattnet(t, fx, fy, 0.40 * fm, v) } else { Svgr::empty() };
        fframes::svgr!(<g>{self.colosseum_ord(t, k, ctx)}{self.bohuset(t, k, self.x[0], ctx)}
            {self.sak_ord(1, t, k, 0.40 / FONTAN.1, FONTAN_LITEN.1, 0.5, 0., |hp| bild(FONTAN_LITEN, hp))}{vatten}
            {runt(TRAD1, 2, 0.24, 0.62)}{self.djuret(1, t, hx, hy, hm, ctx)}
            {self.glasskiosken(t, k, ctx)}{self.sak_ord(4, t, k, PA_DISKEN[2] * KIOSK_M, GLASSEN_LITEN.1, 0., (1. - PA_DISKEN[1]) * KIOSK_M, |hp| bild(GLASSEN_LITEN, hp))}
            {self.sak_ord(5, t, k, SKOTER_M, SKOTERN_LITEN.1, 0.45, 0., |hp| bild(SKOTERN_LITEN, hp))}{runt(APELSIN, 5, 0.33, 0.44)}
            {self.sak_ord(6, t, k, PELARE_M, PELAREN_LITEN.1, 0.42, 0., |hp| bild(PELAREN_LITEN, hp))}</g>)
    }
    /// framme: Colosseum på andra sidan torget, och i hejdå-bilden djuren, fontänen och pelaren
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let (z, b) = COL_BORTA; let (sx, sy, m) = self.plats(k, xb + VID[3], z); let w = b * m;
        let huset = if sx - w / 2. > 1960. { Svgr::empty() } else { fframes::svgr!(<g>{skugga(sx, sy - 2., 0.54 * w, 1.)}{valven(sx, sy, w, w / COLOS.1)}{crate::kopenhamn::bild(COLOS, sx, sy, w / COLOS.1, false, ctx)}{self.sak(t, k, TRAD1, xb + VID[3] - 0.98, z + 0.2, 0.92, false, ctx)}{self.sak(t, k, TRAD2, xb + VID[3] + 1.04, z + 0.2, 0.84, false, ctx)}</g>) };
        if !(K_HEL..K_NALLE).contains(&t) { return huset; }
        // svalan sitter högst upp på pelaren, som i fikapausen
        let (hx, hy, hm) = self.plats(k, xb + VID[0], Z + 0.42); let (tx, ty, tm) = self.plats(k, xb + VID[1], Z + 0.1); let h = PELARE_M * tm; let pel = |x: f64, y: f64| crate::kopenhamn::bild(PELAREN_LITEN, x, y, h, false, ctx);
        fframes::svgr!(<g>{huset}{self.fontanen(t, k, xb + VID[2], Z - 0.05, 0.46, 1. + 0.9 * mjuk((t - T_NICK + 0.2) / 0.7), ctx)}{slag(tx, ty - 2., [0.4, 0.13], pel(0., 0.))}{skugga(tx, ty - 2., 0.45 * h * PELAREN_LITEN.1, 1.)}{pel(tx, ty)}{self.djuret(0, t, tx, ty - h * (1. - PELARE_TOPP), 1.5 * tm, ctx)}{self.djuret(1, t, hx, hy, hm, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-rom.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-rom.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-rom.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-rom.txt"), rader.join("\n") + "\n").expect("lage-slut-rom.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutRom {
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
            <g filter="url(#boil-slut)">{self.staden(k, ctx)}{self.framme(t, k, ctx)}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}</g>
            {buss}
            {iris}
        </svg>)
    }
}
