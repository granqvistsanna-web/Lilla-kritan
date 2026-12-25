//! 120 Bussen till havet, slutet (STOPP=slut-havet): återblicken, framme vid den stora korallen (den kritan ritade) och hej då, utsidan. Samma kamera, buss
//! och takt som slut_floden.rs, men bussen bromsar redan på "Och korallen": den stannar vid samma korall, i samma tagning. Alla djur tittar åt vänster eller mot oss.
//! Tiderna skrivs av TIDER=<mapp> till slut-havet.json. Replikernas längder: hav_rader.rs.
use crate::{blink, bump, gulkrita, hav_rader::*, havet::{bubblor, botten, dyning, skugga, stall, vila, Bild, Djur, BG_FAS, BLACKFISKEN, DELFINEN, KRABBAN, SKOLDPADDAN}, havet, mjuk, sl, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// krabban, sköldpaddan, bläckfisken, delfinen, snäckan, sjögräset, korallen: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
const T_BROMS: f64 = ORD[6] - 0.3;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.5;
const T_TACK: f64 = T_FRAMME + R57 + 0.6;
const T_TUT: f64 = T_TACK + R58 + 0.2;
const K_NARA: f64 = T_TUT + 1.6;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + R59 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + R60 + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + R61 + 0.15;
const K_NALLE: f64 = T_NICK + 1.7;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R62 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m), som slut_floden.rs ----
const Z: f32 = -0.22;
const Z_LANGT: f32 = -0.6;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs. Korallen längre åt höger: där bromsar bussen
const ORD_X: [f64; 7] = [1330., 1330., 1330., 1300., 1330., 1330., 1610.];
const HEL_D: f32 = 1.75;
const HEL_X: f64 = 800.;
/// riggarnas höjd (m, hela 1000-riggen). Bussen är 0,22 m hög
const HOJD: [f64; 4] = [0.17, 0.22, 0.21, 0.3];
/// hur högt över sanden de svävar i återblicken (m)
const UPPE: [f64; 4] = [0., 0.245, 0., 0.32];
/// hejdå-bilden: x från bussen (m), höjd över sanden (m)
const VID: [[f64; 2]; 4] = [[0.77, -0.035], [-0.575, 0.31], [-0.33, -0.03], [0.5, 0.5]];
/// den stora korallen och de två fiskarna: höjd i m, fiskarnas plats från korallens fot (x, y, bredd)
const KORALL_H: f64 = 0.33;
const FISK: [(Bild, f64, f64, f64); 2] = [(("havet-fisk-gul-liten.png", 348. / 200.), -0.17, 0.285, 0.085), (("havet-fisk-bla-liten.png", 364. / 180.), -0.06, 0.4, 0.08)];
const SJOGRAS: Bild = ("havet-sjogras-liten.png", 430. / 900.);
/// långt bort: x, höjd (m)
const LANGT: [(Bild, f64, f64); 5] = [(havet::MELLAN_LITEN, -0.4, 0.09), (havet::REV_LITEN, 1.15, 0.19), (havet::LITEN_LITEN, 2.5, 0.075), (havet::MELLAN_LITEN, 3.7, 0.09), (havet::REV_LITEN, 5.75, 0.19)];

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutHavet { ute: VagenIn, djur: [StoppFilm; 4], x: [f64; 7] }

impl SlutHavet {
    pub fn new() -> Self {
        let mut ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        ute.glas = Some(|_| 1.);
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - Z) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutHavet { x, djur: [ny("krabbaliten", KRABBAN), ny("skoldpaddaliten", SKOLDPADDAN), ny("blackfiskliten", BLACKFISKEN), ny("delfinliten", DELFINEN)], ute }
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if (K_HEL..K_NALLE).contains(&t) { vec3(hel_x(self.ute.f as f64) as f32, 0.22, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.215) }
        else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    /// foten på sanden i bild och px per meter där
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }
    /// samma hav som i vägen in
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("havet.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y="-132" href={im.href()} width={b + 5.} height="1216" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}<g transform="translate(0 -132) scale(1.317073 1.318)">{botten(t, bx * 1640. / b, ctx)}</g></g>)
    }
    /// en sak på sanden, vajar i dyningen
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, (fil, bh): Bild, h: f64, vaj: f64, sk: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, self.x[i], Z); let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let u = t - ORD[i]; let v = vaj * (dyning(t, 1.) + if u > 0. { 3. * (-0.9 * u).exp() * (TAU * u / 1.3).sin() } else { 0. });
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45);
        let b = || ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({sx:.1} {:.1}) skewX({v:.2}) scale({s:.4})", sy + 0.02 * hp)} href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />));
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("hav-ord{i}"), b().into_iter().collect(), g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 25., w + 60., hp + 50.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{skugga(sx, sy, sk * w, 1.)}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL);
        let djur = [Djur::Krabba, Djur::Skoldpadda, Djur::Blackfisk, Djur::Delfin][i];
        let s = m * HOJD[i] / 1000.;
        let svar = if hel { fonster3(t, T_NICK + 0.12 * i as f64, 1.3) } else { fonster3(t, ORD[i] + 0.05, 1.3) };
        let mut p = vila(djur, t + f);
        // svaret på ordet och på "Hej då, havet!": krabban klapprar, sköldpaddan nickar, bläckfisken vinkar, delfinen viftar med stjärten
        match djur {
            Djur::Krabba => { let nyp = svar * (PI * t / 0.45).sin().powi(2); p.v.extend([("arm-v", -7. * svar), ("arm-h", 7. * svar), ("finger-v", 24. * nyp), ("finger-h", -24. * nyp)]); }
            Djur::Skoldpadda => { p.v.push(("huvud", 7. * svar * (TAU * t / 1.1).sin())); p.v.push(("fena", 10. * svar * (TAU * t / 1.1).sin())); }
            Djur::Blackfisk => { let v = 10. * svar * (TAU * t / 0.8).sin(); p.v.extend([("arm-v1", v), ("arm-h1", -5. * svar + 0.5 * v), ("arm-v2", 0.7 * v), ("arm-h2", -0.7 * v)]); }
            Djur::Delfin => { p.v.push(("stjart", 7. * svar * (TAU * t / 0.8).sin())); p.hel -= 4. * svar; }
        }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[i] - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let g = if hel { [-1., 12.] } else { gul(i, t, s) };
        let gupp = if matches!(djur, Djur::Skoldpadda | Djur::Delfin) { 5. * (TAU * t / 3.2 + f).sin() } else { 0. };
        let tr = format!("translate({x:.1} {:.1}) scale({:.4}) translate({} {})", y + gupp, s * skala, -st.fot[0], -st.fot[1]);
        fframes::svgr!(<g transform={tr}>{self.djur[i].hv_fri(1. - blink(t, &blinkar), g, &p, ctx)}</g>)
    }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let p = |i: usize| self.plats(k, self.x[i], Z);
        let djur = |i: usize| { let (x, y, m) = p(i); fframes::svgr!(<g>{if UPPE[i] == 0. { skugga(x, y, 0.42 * HOJD[i] * m, 1.) } else { Svgr::empty() }}{self.djuret(i, t, x, y - UPPE[i] * m, m, ctx)}</g>) };
        let runt = |b: Bild, i: usize, dx: f64, h: f64, v: bool| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, v, ctx);
        fframes::svgr!(<g>{runt(havet::STEN, 0, 0.17, 0.12, false)}{runt(havet::STOR, 0, 0.36, 0.17, false)}{runt(havet::HOGT, 1, 0.03, 0.285, false)}{runt(havet::GRAS2, 1, -0.09, 0.17, true)}{runt(havet::LAG, 2, 0.19, 0.08, false)}
            {runt(havet::ROSA, 3, 0.13, 0.25, false)}{runt(havet::KUPOL, 3, 0.02, 0.04, false)}{runt(havet::SVAMP, 4, 0.2, 0.09, false)}{djur(0)}{djur(1)}{djur(2)}{djur(3)}
            {self.sak_ord(4, t, k, havet::SNACKA, 0.105, 0., 0.42, ctx)}{self.sak_ord(5, t, k, SJOGRAS, 0.33, 1.6, 0.3, ctx)}</g>)
    }
    /// den stora korallen med de två små fiskarna, och i hejdå-bilden alla djuren
    fn korallen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (x, y, m) = self.plats(k, self.x[6], Z);
        let fiskar: Vec<Svgr<'a>> = FISK.iter().enumerate().map(|(i, &((fil, bh), fx, fy, w))| { let i = i as f64; let w = w * m;
            // de kikar fram bakom korallen när ordet sägs
            let ut = mjuk((t - ORD[6] - 0.1 - 0.25 * i) / 1.1); let (px, py) = (x + (fx * ut - 0.02) * m + 5. * (TAU * t / 3.1 + 2. * i).sin(), y - fy * (0.5 + 0.5 * ut) * m + 4. * (TAU * t / 2.4 + i).sin());
            ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({px:.1} {py:.1}) rotate({:.2})", 3. * (TAU * t / 1.7 + i).sin())} x={-w / 2.} y={-w / bh / 2.} width={w} height={w / bh} />)).into() }).collect();
        let samlade = if (K_HEL..K_NALLE).contains(&t) {
            let xb = buss_x(SLUT); let gr = |b: Bild, dx: f64, h: f64, v: bool| self.sak(t, k, b, xb + dx, Z - 0.05, h, v, ctx);
            let d = |i: usize| { let (x, y, m) = self.plats(k, xb + VID[i][0], Z); fframes::svgr!(<g>{if VID[i][1] < 0. { skugga(x, y - VID[i][1] * m, 0.42 * HOJD[i] * m, 1.) } else { Svgr::empty() }}{self.djuret(i, t, x, y - VID[i][1] * m, m, ctx)}</g>) };
            fframes::svgr!(<g>{gr(havet::HOGT, -0.62, 0.32, false)}{gr(havet::GRAS1, -0.5, 0.22, true)}{gr(havet::ROSA, 0.93, 0.32, true)}{d(1)}{d(3)}{d(0)}{d(2)}</g>)
        } else { Svgr::empty() };
        fframes::svgr!(<g>{if (K_HEL..K_NALLE).contains(&t) { samlade } else { Svgr::empty() }}{fiskar}{self.sak_ord(6, t, k, havet::ORANGE, KORALL_H, 0., 0.46, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-hav.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R49), ("ord_l", R56)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-havet.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-havet.json");
        // nallens läge per bildruta (som NALLE_LAGE ger, men utan att rendera): tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-havet.txt"), rader.join("\n") + "\n").expect("lage-slut-havet.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutHavet {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let k = self.kamera(t);
        let xb = buss_x(t);
        let (hopp, nos) = gung(t);
        let buss = self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx);
        let langt: Vec<Svgr<'a>> = LANGT.iter().map(|&(b, x, h)| self.sak(t, k, b, x, Z_LANGT, h, false, ctx)).collect();
        // gräsknippen och småstenar framför bussen, glest. Inga bubblor i närbilderna på nallen
        let steg = 0.74; let halv = 1200. * (k.z - 0.2) as f64 / self.ute.f as f64;
        let nara: Vec<Svgr<'a>> = (((k.x as f64 - halv) / steg).floor() as i64..=((k.x as f64 + halv) / steg).ceil() as i64).map(|j| { let j = j as f64; let x = (j + 0.5 * sl(j * 3. + 1.)) * steg;
            let sten = if j.rem_euclid(3.) == 0. { self.sak(t, k, havet::STEN_LITEN, x + 0.06, 0.19, 0.022, false, ctx) } else { Svgr::empty() };
            fframes::svgr!(<g>{sten}{self.sak(t, k, havet::KNIPPE, x, 0.2, 0.045 + 0.014 * sl(j * 5. + 2.), false, ctx)}</g>) }).collect();
        let luft = if t < K_NARA { let bak = self.ute.px(k, vec3(xb as f32 - 0.2, 0.09, 0.)); let topp = self.plats(k, self.x[6], Z); let m = topp.2;
            fframes::svgr!(<g>{bubblor(t, bak[0], bak[1], &[(1.2, 0., 8.), (5., 0., 7.), (9., 0., 8.), (13.2, 0., 7.), (T_TUT + 0.1, 0., 10.), (T_TUT + 0.35, 12., 8.)])}{bubblor(t, topp.0 + 0.12 * m, topp.1 - (KORALL_H - 0.03) * m, &[(T_STOPP + 0.1, 0., 9.), (T_STOPP + 0.35, 16., 7.), (T_STOPP + 0.6, -10., 8.), (T_STOPP + 0.95, 8., 6.)])}</g>) } else { Svgr::empty() };
        let c = self.ute.nalle_px(k, xb as f32);
        let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]);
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
            <g filter="url(#boil-slut)">{langt}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.korallen(t, k, ctx)}{luft}</g>
            {buss}
            <g filter="url(#boil-slut)">{nara}</g>
            {iris}
        </svg>)
    }
}
