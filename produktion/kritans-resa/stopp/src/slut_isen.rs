//! 106 Bussen till isen, slutet (STOPP=slut-isen): återblicken, framme vid det stora isberget och hej då, utsidan. Samma kamera, buss
//! och takt som savannens slut.rs. Isens egna saker: havet med valen, snön, isberget långt bort och isflaket.
//! Ljudet läggs i ../nalle-flow/ljud/bygg-is.py; tiderna skrivs av TIDER=<mapp> till slut-is.json.
use crate::{gulkrita, blink, bump, fonster, is, isbjornen::ISBJORNEN, mjuk, raven::RAVEN, salen::SALEN, sl, tona_in, valen::VALEN, Lage, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::{bild::kritiris, kritan_ritar as kr};
use std::f64::consts::{PI, TAU};

/// Malins repliker 43–56, längden (s)
const VI_HAR_SETT: f64 = 2.22;
const ORDEN: [f64; 7] = [1.09, 1.0, 0.96, 1.22, 1.08, 0.96, 1.7];
const FRAMME: f64 = 2.96;
const TACK: f64 = 1.19;
const FIN: f64 = 2.07;
const DA: f64 = 1.22;
const HEJDA_PLATS: f64 = 1.11;
const HEJDA: f64 = 1.93;

/// sälen, räven, valen (mer tid, den är stor), isbjörnen, snön, isberget, isflaket
const ORD: [f64; 7] = [3.5, 5.65, 8.9, 12.2, 14.4, 16.6, 18.8];
const FART: f64 = 0.26;
const T_BROMS: f64 = ORD[6] + 0.3;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.8;
const T_TACK: f64 = T_FRAMME + FRAMME + 0.6;
const T_TUT: f64 = T_TACK + TACK + 0.2;
const K_NARA: f64 = T_TUT + 1.2;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + FIN + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + DA + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + HEJDA_PLATS + 0.15;
const K_NALLE: f64 = T_NICK + 1.7;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + HEJDA + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m) ----
const Z_DJUR: f32 = -0.35;
const Z_HAV: f32 = -0.6;
const Z_LANGT: f32 = -1.0;
/// isberget: långt bort, och foten under markplanet så att den står på snön i bakgrunden
const BERG: ([f32; 2], f64) = ([-0.1, -3.2], 1.15);
const FORE: [f64; 2] = [0.27, 0.15];
const ORD_X: f64 = 1330.;
/// sälens, rävens, valens och isbjörnens höjd (m)
const HOJD: [f64; 4] = [0.2, 0.215, 0.56, 0.28];
/// valen i hejdå-bilden, så att hela syns bredvid isflaket
const VAL_HEL: f64 = 0.4;
/// hejdå-bilden: bussens plats i bild, och djurens fötter
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 850.;
const SAMLAD: [f64; 4] = [0., 155., 1590., 440.];
/// havet: bredd och höjd (m), vattenlinjens läge under överkanten; vid stoppet börjar det till höger om bussen
const HAV: [f64; 2] = [1.5, 0.125];
const HAV2_X: f64 = 0.91;
const FLAK_X: f64 = 0.39;
const FLAK_B: f64 = 0.35;
/// vattenlinjen i valens rigg
const LINJE: f64 = 582.;
/// långt bort: fil, bredd/höjd, x (m), höjd (m); inget bakom havet
const LANGT: [(&str, f64, f64, f64); 9] = [("isen-block-2.png", 377. / 274., -0.35, 0.1), ("isen-driva-lag.png", 601. / 212., 0.35, 0.1), ("isen-pelare.png", 137. / 383., 1.0, 0.17), ("isen-hog.png", 318. / 154., 1.55, 0.09),
    ("isen-block-1.png", 278. / 185., 2.05, 0.08), ("isen-driva-lag.png", 601. / 212., 4.05, 0.11), ("isen-block-2.png", 377. / 274., 4.6, 0.1), ("isen-hog.png", 318. / 154., 5.1, 0.09), ("isen-driva-lag.png", 601. / 212., 5.65, 0.1)];

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }

pub struct SlutIsen { ute: VagenIn, djur: [StoppFilm; 4], bjorn_liten: StoppFilm, x: [f64; 4], samlad: [f64; 4], hav: [f64; 2], flak: f64, berg: f64 }

/// gul kritkontur på ordet: orden ligger tätt, så den går en och en halv gång så fort och är borta till nästa. s: skalan
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { if gulkrita::pa() { [1.5 * (t - ORD[i] + 0.25), 12. / s] } else { [0.; 2] } }

impl SlutIsen {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let z = |i: usize| if i == 2 { Z_HAV } else { Z_DJUR };
        let vid = |t: f64, px: f64, z: f32| kam_x(t) + (px - 960.) * (K0[2] - z) as f64 / f;
        let x: [f64; 4] = std::array::from_fn(|i| vid(ORD[i], ORD_X, z(i)));
        let flak = buss_x(SLUT) + FLAK_X;
        let mut samlad: [f64; 4] = std::array::from_fn(|i| hel_x(f) + (SAMLAD[i] - 960.) * (HEL_D - z(i)) as f64 / f);
        samlad[0] = flak + 0.02;   // sälen sitter på isflaket
        let ny = |s: Stopp| StoppFilm::new(s, None);
        SlutIsen { x, samlad, hav: [x[2], buss_x(SLUT) + HAV2_X], flak, berg: vid(T_STOPP, 1150., BERG.0[1]),
            djur: [ny(Stopp { djur: "salliten", ..SALEN }), ny(Stopp { djur: "ravliten", ..RAVEN }), ny(VALEN), ny(ISBJORNEN)], bjorn_liten: ny(Stopp { djur: "isbjornliten", ..ISBJORNEN }), ute }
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
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.);
        let s = (d0 / d).max(1.) as f64;
        let dy = (self.ute.f * (k.y - K0[1]) / d) as f64;
        let b = 1920.; let bx = (kam_x(t) * 300.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("isen.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let tr = if i % 2 == 1 { format!("translate({:.1} -20) scale(-1 1)", x0 + b + 1.5) } else { format!("translate({x0:.1} -20)") };
            fframes::svgr!(<image transform={tr} href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        // en snöhög över spegelskarven, så att högarna i förgrunden inte ser ut som en fjäril
        let skarv: Vec<Svgr<'a>> = (0..3).map(|i| self.bild("isen-hog.png", 2.9, i as f64 * b - bx + 20., 1022., 150., 1., ctx)).collect();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}{skarv}</g>)
    }
    /// en bild med foten i (sx, sy)
    fn bild<'a>(&self, fil: &str, bh: f64, sx: f64, sy: f64, hp: f64, skala: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let w = hp * bh;
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({sx:.1} {sy:.1}) scale({skala:.4})")} href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />)).into()
    }
    /// bilden med gul kritkontur på sitt ord i återblicken
    #[allow(clippy::too_many_arguments)]
    fn bild_ord<'a>(&self, i: usize, t: f64, fil: &str, bh: f64, sx: f64, sy: f64, hp: f64, skala: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let [u, r] = gul(i, t, 1.); let w = hp * bh;
        let kontur = if u > 0. && t < K_NARA { gulkrita::kontur(&format!("ord{i}"), vec![self.bild(fil, bh, sx, sy, hp, skala, ctx)], u, r, [sx, sy - hp / 2.], [sx - w / 2., sy - hp, w, hp]) } else { Svgr::empty() };
        fframes::svgr!(<g>{kontur}{self.bild(fil, bh, sx, sy, hp, skala, ctx)}</g>)
    }
    fn sak<'a>(&self, k: Vec3, fil: &str, bh: f64, x: f64, z: f32, h: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); self.bild(fil, bh, sx, sy + 0.05 * h * m, h * m, 1., ctx)
    }
    /// låga snöhögar i stället för savannens tuvor
    fn hogar<'a>(&self, k: Vec3, z: f32, steg: f64, h: f64, ctx: &FFramesContext<'a, '_>) -> Vec<Svgr<'a>> {
        let halv = 1150. * (k.z - z) as f64 / self.ute.f as f64;
        (((k.x as f64 - halv) / steg).floor() as i64..=((k.x as f64 + halv) / steg).ceil() as i64).map(|j| { let j = j as f64;
            self.sak(k, "isen-hog.png", 318. / 154. * (1.1 + 0.5 * sl(j * 7. + 3.)), (j + 0.6 * sl(j * 3. + 1.)) * steg, z, h * (0.7 + 0.6 * sl(j * 5. + 2.)), ctx) }).collect()
    }
    fn lage(&self, i: usize, t: f64) -> Lage {
        let f = i as f64 * 0.7;
        let t0 = ORD[i] - 0.25;
        let mut l = Lage { andas: 0.012 * (TAU * t / 2.6 + f).sin(), svans: 6. * (TAU * t / 2.4 + f).sin(), ora: 4. * (2.1 * t + f).sin(), skala: 1. + 0.09 * bump(t, t0, 0.45),
            bl: 1. - blink(t, &[2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]), gl: mjuk((t - t0) / 0.3), ..Default::default() };
        // ett svar på ordet och ett på "Hej då, isen!", djuren lite efter varandra
        for a in [t0 + 0.35, T_NICK + 0.12 * i as f64] {
            l.huvud -= 7. * bump(t, a, 0.8); l.ora -= 8. * bump(t, a, 0.5);
            match i { 0 => l.ben[1] += 16. * bump(t, a, 0.7), 1 => l.svans += 14. * (TAU * 2.4 * (t - a)).sin() * fonster(t, a, a + 1., 0.2), 2 => { l.ben[1] -= 14. * bump(t, a, 0.9); l.svans += 10. * bump(t, a, 0.9); } _ => {} }
        }
        l
    }
    fn djuret<'a>(&self, i: usize, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let hel = t >= K_HEL;
        let d = if hel && i == 3 { &self.bjorn_liten } else { &self.djur[i] }; let st = &d.stopp;
        let z = if hel && i == 0 { Z_HAV } else { Z_DJUR };
        let (x, mut y, m) = self.plats(k, if hel { self.samlad[i] } else { self.x[i] }, z);
        if !(-500. ..2420.).contains(&x) { return Svgr::empty(); }
        if hel && i == 0 { y = self.flak_y(t, k) - 0.036 * m; }
        let mut l = self.lage(i, t);
        let s = m * HOJD[i] / st.rigg_h;
        if !hel { l.gul = gul(i, t, s); }
        // i hejdå-bilden tittar räven och björnen på bussen (höger)
        let sx = if hel && (i == 1 || i == 3) { -1. } else { 1. };
        let tr = format!("translate({x:.1} {y:.1}) scale({:.4} {:.4}) translate({} {})", sx * s * l.skala, s * l.skala * (1. + l.andas), -st.fot[0], -st.fot[1]);
        fframes::svgr!(<g transform={tr}>{d.docka(&l, ["issal", "israv", "", "isbjorn"][i], ctx)}</g>)
    }
    /// vattenytan vid havets mitt i bild
    fn vatten_y(&self, k: Vec3) -> f64 { let (_, y, m) = self.plats(k, 0., Z_HAV); y - 0.004 * m }
    fn flak_y(&self, t: f64, k: Vec3) -> f64 { let m = self.plats(k, 0., Z_HAV).2; self.vatten_y(k) + 0.025 * m + m * (0.004 * (TAU * t / 3.).sin() + 0.014 * bump(t, ORD[6] - 0.25, 0.5)) }
    /// havet n, med valen (0: återblicken, 1: hejdå-bilden) och isflaket. Valen är klippt vid vattenlinjen
    fn havet<'a>(&self, n: usize, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (hx, hy, m) = self.plats(k, self.hav[n], Z_HAV);
        if (hx - 960.).abs() > 1100. + 0.5 * HAV[0] * m { return Svgr::empty(); }
        let vy = self.vatten_y(k);
        let hel = t >= K_HEL;
        let val = if (n == 0) != hel {
            let (st, mut l) = (&self.djur[2].stopp, self.lage(2, t));
            let s = m * if hel { VAL_HEL } else { HOJD[2] } / st.rigg_h;
            if !hel { l.gul = gul(2, t, s); }
            // kommer upp till sitt ord, gungar sedan lugnt
            let upp = if hel { 1. } else { mjuk((t - ORD[2] + 1.5) / 1.35) };
            let djup = 0.5 * m * (1. - upp) + 0.005 * m * (TAU * t / 3.2).sin();
            let vx = self.plats(k, if hel { self.samlad[2] } else { self.x[2] }, Z_HAV).0;
            let tr = format!("translate({vx:.1} {:.1}) scale({s:.4}) translate({} {})", vy + djup, -st.fot[0], -LINJE);
            let halv = 0.46 * HAV[0] * m;
            let vag = |dy: f64| (0..=40).map(|i| { let x = hx - halv + 2. * halv * i as f64 / 40.; format!("{}{x:.1} {:.1}", if i == 0 { "" } else { " L" }, vy + dy + 2.6 * (x / 40. + 1.7 * t).sin() + 1.5 * (x / 17. - 1.1 * t).sin()) }).collect::<String>();
            let klipp = format!("M{} L{:.1} -900 L{:.1} -900 Z", vag(0.), hx + halv, hx - halv);
            let band = format!("M{} L{:.1} {:.1} L{:.1} {:.1} Z", vag(-6.), hx + halv, vy + 40., hx - halv, vy + 40.);
            let d = |id: &str| self.djur[2].docka(&l, id, ctx);
            let hal = [vx + (288. - st.fot[0]) * s, vy + djup + (273. - LINJE) * s];
            let t0 = if hel { T_NICK + 0.25 } else { ORD[2] - 0.45 };
            fframes::svgr!(<g>
                <clipPath id="vattenlinje"><path d={klipp} /></clipPath><clipPath id="skumband"><path d={band} /></clipPath>
                <g clip-path="url(#vattenlinje)"><g transform={tr.clone()}>{d("isval")}</g>
                    <g clip-path="url(#skumband)" opacity="0.85"><g filter="url(#vitt)"><g transform={tr}>{d("isskum")}</g></g></g></g>
                <g transform={format!("translate({:.1} {:.1}) scale({:.3})", hal[0], hal[1] + 3., 0.8 * m / 1122.)}>{is::strale(0., 0., t - t0)}</g>
            </g>)
        } else { Svgr::empty() };
        let flak = if n == 1 { let (fx, _, _) = self.plats(k, self.flak, Z_HAV); let b = FLAK_B * m;
            fframes::svgr!(<g transform={format!("rotate({:.2} {fx:.1} {vy:.1})", 0.9 * (TAU * t / 4.1).sin())}>{self.bild_ord(6, t, "form-isflak-liten.png", 1062. / 369., fx, self.flak_y(t, k) + 0.04 * m, b * 369. / 1062., 1. + 0.07 * bump(t, ORD[6] - 0.25, 0.45), ctx)}</g>) } else { Svgr::empty() };
        fframes::svgr!(<g>{self.bild("isen-hav.png", HAV[0] / HAV[1], hx, hy + 0.052 * m, HAV[1] * m, 1., ctx)}{val}{flak}</g>)
    }
    /// snön: på ordet poppar flingor fram på himlen och faller, och små prickar fortsätter tills vi är framme
    fn sno<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t0 = ORD[4] - 0.25;
        if t < t0 { return Svgr::empty(); }
        if t >= K_NARA { return is::snofall(t, 0.85); }
        let flingor: Vec<Svgr<'a>> = (0..14).filter(|&i| i != 6).filter_map(|i| { let f = i as f64;   /* 6 föll över nallens ansikte */ let u = t - t0 - 0.05 * f; if u <= 0. { return None; }
            let y = 70. + 420. * sl(f + 21.) + (70. + 30. * sl(f + 5.)) * u; if y > 1160. { return None; }
            let x = 90. + 134. * ((i * 5) % 14) as f64 + 26. * (TAU * u / 3.6 + f).sin();
            let s = (0.55 + 0.32 * sl(f + 9.)) * (0.2 + 0.8 * mjuk(u / 0.3)) * (1. + 0.12 * bump(u, 0.2, 0.35));
            ctx.get_image("form-snoflinga-liten.png").map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {y:.1}) rotate({:.1}) scale({s:.3})", 14. * (TAU * u / 5. + f).sin())} href={im.href()} x="-70" y="-70" width="140" height="140" />)) }).collect();
        fframes::svgr!(<g>{is::snofall(t, 0.85 * mjuk((t - t0) / 0.8))}{flingor}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa.py) och ljudet (ljud/bygg-is.py)
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", VI_HAR_SETT), ("ord_l", ORDEN[6])];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-is.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-is.json");
    }
}

impl Video for SlutIsen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let k = self.kamera(t);
        let xb = buss_x(t);
        let nos = -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36);
        let hopp = 0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36);
        let buss = self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx);
        let langt: Vec<Svgr<'a>> = LANGT.iter().map(|&(f, bh, x, hh)| self.sak(k, f, bh, x, Z_LANGT, hh, ctx)).collect();
        // isberget långt bort, med snödrivor framför foten
        let bp = self.ute.px(k, vec3(self.berg as f32, BERG.0[0], BERG.0[1])); let bm = (self.ute.f / (k.z - BERG.0[1])) as f64; let bh = BERG.1 * bm;
        let berg = fframes::svgr!(<g>{self.bild_ord(5, t, "isen-berg.png", 1019. / 660., bp[0], bp[1], bh, 1. + 0.05 * bump(t, ORD[5] - 0.25, 0.45), ctx)}
            {self.bild("isen-driva-lag.png", 4.6, bp[0] - 0.62 * bh, bp[1] + 0.03 * bh, 0.17 * bh, 1., ctx)}{self.bild("isen-driva-lag.png", 5.2, bp[0] + 0.1 * bh, bp[1] + 0.045 * bh, 0.13 * bh, 1., ctx)}{self.bild("isen-driva-lag.png", 4.4, bp[0] + 0.7 * bh, bp[1] + 0.03 * bh, 0.16 * bh, 1., ctx)}</g>);
        // drivorna vid räven och isbjörnen
        let drivor = if t < K_HEL { fframes::svgr!(<g>{self.sak(k, "isen-driva-hog.png", 579. / 468., self.x[1] - 0.17, -0.42, 0.17, ctx)}{self.sak(k, "isen-driva-lag.png", 601. / 212., self.x[3] + 0.26, -0.42, 0.15, ctx)}</g>) } else { Svgr::empty() };
        let djur: Vec<Svgr<'a>> = [0, 3, 1].iter().map(|&i| self.djuret(i, t, k, ctx)).collect();
        let gnistor: Vec<Svgr<'a>> = (0..7).filter(|_| !gulkrita::pa()).filter(|&i| t >= ORD[i] - 0.25 && t < ORD[i] + 1.).map(|i| {
            let (mitt, r) = match i {
                0 | 1 | 3 => { let p = self.plats(k, self.x[i], Z_DJUR); ([p.0, p.1 - 0.5 * HOJD[i] * p.2], 0.6 * HOJD[i].max(0.3) * p.2) }
                2 => { let p = self.plats(k, self.x[2], Z_HAV); ([p.0, p.1 - 0.2 * p.2], 400.) }
                4 => ([1330., 250.], 260.),
                5 => ([bp[0], bp[1] - 0.55 * bh], 0.6 * bh),
                _ => { let p = self.plats(k, self.flak, Z_HAV); ([p.0, p.1 - 20.], 230.) }
            };
            kr::glimt(t, ORD[i] - 0.25, mitt, r, 6, 40.) }).collect();
        let c = self.ute.nalle_px(k, xb as f32);
        let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]);
        // i närbilderna snöar det bakom bussen, utanför rutorna
        let nara = (K_NARA..K_HEL).contains(&t) || t >= K_NALLE;
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            <defs>{tona_in()}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {self.bakgrund(t, k, ctx)}
            <g filter="url(#boil-slut)">{berg}{langt}{self.havet(0, t, k, ctx)}{self.havet(1, t, k, ctx)}{drivor}{djur}</g>
            {if nara { self.sno(t, ctx) } else { Svgr::empty() }}
            {buss}
            <g filter="url(#boil-slut)">{self.hogar(k, 0.2, 0.36, 0.036, ctx)}</g>
            {if nara { Svgr::empty() } else { self.sno(t, ctx) }}
            {gnistor}
            {iris}
        </svg>)
    }
}
