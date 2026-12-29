//! 123 Bussen till Madagaskar, slutet (STOPP=slut-madagaskar): återblicken, framme vid det stora baobabträdet och hej då, utsidan. Samma kamera, buss
//! och takt som slut_havet.rs. Alla djur tittar åt vänster. Tiderna skrivs av TIDER=<mapp> till slut-madagaskar.json. Replikernas längder: mada_rader.rs.
use crate::{blink, bump, gulkrita, mada_matt::*, mada_rader::*, madagaskar::{fjarran, himmel, LILA, over_ytan, ringar, skugga, solar, stall, stam_kant, vila, SITT, vind, Djur, BG_FAS, FLAMINGON, GECKON, KAMELEONTEN, LEMUREN}, mjuk, sl, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// lemuren, flamingon, geckon, kameleonten, vaniljen, båten, kakaofrukten (29/12, förr stenen, trädet, grenen): 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
/// bussen stannar vid det stora trädet strax efter kakaofrukten
const T_BROMS: f64 = ORD[6] + 0.7;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.1;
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

// ---- platserna (m), som slut_havet.rs ----
const Z: f32 = -0.22;
const Z_LANGT: f32 = -0.6;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1330., 1330., 1330., 1330., 1330., 1330., 1300.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): samma inbördes storlek som i fönstret. Bussen är 0,22 m hög
const HOJD: [f64; 4] = [0.27, 0.3, 0.2, 0.27];
/// hejdå-bilden: x från bussen (m): lemuren framför stammen, flamingon, geckon på stammens kant, mitten på trädet med grenen (h HEL_GREN)
const VID: [f64; 4] = [0.33, 0.95, 0.68, -0.5];
const HEL_GREN: f64 = 0.29;
/// geckon på sin stam och kameleonten på sin gren: trädets höjd (m) och hur högt fötterna är (delar av höjden)
const STAM_H: f64 = 0.62;
const GECKO_UPPE: f64 = 0.3;
const GREN_TRAD: f64 = 0.29;   // 29/12: det nya låga trädet är lika högt som kameleontens rigg, som i fönstret
/// det stora trädet: höjd (m), och var bussen stannar bredvid det (x från bussen, m)
const TRAD_H: f64 = 0.52;
const TRAD_X: f64 = 0.52;
/// långt bort: x, höjd (m)
const LANGT: [(Bild, f64, f64); 6] = [(BAOBAB2_LITEN, -0.3, 0.26), (BUSKE_LITEN, 0.7, 0.05), (BAOBAB1_LITEN, 1.5, 0.34), (BUSKE_LITEN, 2.6, 0.055), (BAOBAB2_LITEN, 3.3, 0.27), (BUSKE_LITEN, 4.7, 0.05)];

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutMadagaskar { ute: VagenIn, djur: [StoppFilm; 4], x: [f64; 7] }

impl SlutMadagaskar {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - Z) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutMadagaskar { x, djur: [ny("lemurliten", LEMUREN), ny("flamingoliten", FLAMINGON), ny("geckoliten", GECKON), ny("kameleontliten", KAMELEONTEN)], ute }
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
    /// samma land som i vägen in
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("madagaskar.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y="-132" href={im.href()} width={b + 5.} height="1216" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}<g transform="translate(0 -132) scale(1.317073 1.318)">{himmel(LILA)}{fjarran(bx * 1640. / b, ctx)}</g></g>)
    }
    /// en sak på marken, vajar i vinden
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, (fil, bh): Bild, x: f64, h: f64, vaj: f64, sk: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45);
        let b = || ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({sx:.1} {:.1}) skewX({:.2}) scale({s:.4})", sy + 0.012 * hp, vaj * vind(t, 1.))} href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />));
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("mada-ord{i}"), b().into_iter().collect(), g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 25., w + 60., hp + 50.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { skugga(sx, sy, sk * w, 1.) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL);
        let djur = [Djur::Lemur, Djur::Flamingo, Djur::Gecko, Djur::Kameleont][i];
        let s = m * HOJD[i] / 1000.;
        let svar = if hel { fonster3(t, T_NICK + 0.12 * i as f64, 1.3) } else { fonster3(t, ORD[i] + 0.05, 1.3) };
        let mut p = vila(djur, t + f); let mut dy = 0.;
        // svaret på ordet och på "Hej då, Madagaskar!": lemuren viftar med svansen, flamingon och geckon nickar, kameleonten byter färg
        let v = svar * (TAU * t / 1.1).sin();
        match djur {
            Djur::Lemur => { if hel { solar(&mut p, 1., 1.); dy = SITT.4 * s; } p.v.push(("svans", 8. * v)); p.v.push(("huvud", 5. * v)); }
            Djur::Flamingo => p.v.push(("hals", 6. * v)),
            Djur::Gecko => { p.hel = 90.; p.kring = st.fot; p.v.push(("svans", 12. * v)); p.v.push(("huvud", 5. * v)); }
            Djur::Kameleont => { p.farg = if hel { 1. + mjuk((t - T_NICK) / 1.4) } else { mjuk((t - ORD[3] - 0.3) / 1.4) }; p.v.push(("huvud", 5. * v)); }
        }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[i] - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let g = if hel { [-1., 12.] } else { gul(i, t, s) };
        fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({:.4}) translate({} {})", y + dy, s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].md_fri(1. - blink(t, &blinkar), g, &p, ctx)}</g>)
    }
    /// geckon på sin stam: trädets mitt på x (m), höjden h (m)
    fn gecko<'a>(&self, t: f64, k: Vec3, trad: usize, x: f64, h: f64, uppe: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, Z); self.djuret(2, t, sx + stam_kant(trad, uppe) * h * m, sy - uppe * h * m, m, ctx) }
    /// kameleonten på sin gren: trädets mitt på x (m)
    fn pa_gren<'a>(&self, t: f64, k: Vec3, x: f64, hojd: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); let (h, w) = (hojd * m, hojd * m * GREN.1); if !(-w..1920. + w).contains(&sx) { return Svgr::empty(); }
        let b = |f: Bild| ctx.get_image(f.0).map(|im| fframes::svgr!(<image href={im.href()} x={sx - w / 2.} y={sy - h} width={w} height={h} preserveAspectRatio="none" />));
        fframes::svgr!(<g>{skugga(sx + (GREN_MATT[2] - 0.5) * w, sy, 0.1 * w, 1.)}{b(GREN_LITEN)}{self.djuret(3, t, sx + (GREN_SITTER - 0.5) * w, sy - (1. - GREN_MATT[0]) * h, m, ctx)}{b(GREN_FRAM_LITEN)}</g>)
    }
    fn lagunen<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); fframes::svgr!(<g>{stall(t, LAGUN, sx + 0.02 * m, sy + 0.022 * m, 0.045 * m, false, 0., ctx)}{ringar(t, sx, sy + 3., 0.05 * m, 1.)}{over_ytan("mada-yta", sy + 0.006 * m, self.djuret(1, t, sx, sy + 0.004 * m, m, ctx))}</g>)
    }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64, v: bool| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, v, ctx);
        let lemur = { let (x, y, m) = self.plats(k, self.x[0], Z); fframes::svgr!(<g>{skugga(x, y, 0.3 * HOJD[0] * m, 1.)}{self.djuret(0, t, x, y, m, ctx)}</g>) };
        fframes::svgr!(<g>{runt(GRAS1, 0, 0.17, 0.13, false)}{runt(GRAS2, 0, 0.26, 0.11, true)}{runt(VASS, 1, 0.15, 0.2, false)}{runt(BUSKE, 2, 0.24, 0.06, false)}{runt(GRAS1, 4, 0.2, 0.09, true)}{runt(PALM_LITEN, 1, 0.31, 0.3, false)}{runt(BLOMMOR_LITEN, 3, 0.3, 0.05, false)}{runt(BLOMMOR_LITEN, 5, 0.26, 0.045, true)}
            {self.lagunen(t, k, self.x[1], ctx)}{self.sak(t, k, BAOBAB1, self.x[2] - stam_kant(0, GECKO_UPPE) * STAM_H, Z, STAM_H, false, ctx)}{self.gecko(t, k, 0, self.x[2] - stam_kant(0, GECKO_UPPE) * STAM_H, STAM_H, GECKO_UPPE, ctx)}
            {self.pa_gren(t, k, self.x[3] - (GREN_SITTER - 0.5) * GREN_TRAD * GREN.1, GREN_TRAD, ctx)}{lemur}
            {self.sak_ord(4, t, k, VANILJ_LITEN, self.x[4], 0.115, 0., 0.3, ctx)}{self.sak_ord(5, t, k, BAT_LITEN, self.x[5], 0.13, 0., 0., ctx)}{self.sak_ord(6, t, k, KAKAO_LITEN, self.x[6], 0.12, 0., 0.4, ctx)}</g>)
    }
    /// det stora baobabträdet där bussen stannar, och i hejdå-bilden alla djuren
    fn tradet<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let tx = xb + if t >= K_HEL { VID[2] - stam_kant(1, 0.27) * TRAD_H } else { TRAD_X };
        let trad = self.sak(t, k, BAOBAB2, tx, Z - 0.02, TRAD_H, false, ctx);
        if !(K_HEL..K_NALLE).contains(&t) { return trad; }
        let gr = |b: Bild, dx: f64, h: f64, v: bool| self.sak(t, k, b, xb + dx, Z - 0.05, h, v, ctx);
        let lemur = { let (x, y, m) = self.plats(k, xb + VID[0], Z + 0.08); fframes::svgr!(<g>{skugga(x, y, 0.3 * HOJD[0] * m, 1.)}{self.djuret(0, t, x, y, m, ctx)}</g>) };
        fframes::svgr!(<g>{gr(GRAS1, -0.95, 0.16, false)}{gr(VASS, 1.07, 0.2, false)}{trad}{self.gecko(t, k, 1, tx, TRAD_H, 0.27, ctx)}{self.pa_gren(t, k, xb + VID[3], HEL_GREN, ctx)}{self.lagunen(t, k, xb + VID[1], ctx)}{lemur}
            {self.sak(t, k, GRAS2, xb - 0.33, 0.75, 0.13, false, ctx)}{self.sak(t, k, GRAS1, xb + 0.44, 0.8, 0.1, false, ctx)}{self.sak(t, k, TUVA, xb + 0.1, 0.62, 0.035, false, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-madagaskar.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R49), ("ord_l", R56)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-madagaskar.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-madagaskar.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-madagaskar.txt"), rader.join("\n") + "\n").expect("lage-slut-madagaskar.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutMadagaskar {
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
        // tuvor framför bussen, glest. Inga i närbilderna på nallen
        let steg = 0.74; let halv = 1200. * (k.z - 0.2) as f64 / self.ute.f as f64;
        let nara: Vec<Svgr<'a>> = (((k.x as f64 - halv) / steg).floor() as i64..=((k.x as f64 + halv) / steg).ceil() as i64).map(|j| { let j = j as f64; let x = (j + 0.5 * sl(j * 3. + 1.)) * steg;
            self.sak(t, k, TUVA, x, 0.2, 0.04 + 0.014 * sl(j * 5. + 2.), false, ctx) }).collect();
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
            <g filter="url(#boil-slut)">{langt}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.tradet(t, k, ctx)}</g>
            {buss}
            <g filter="url(#boil-slut)">{nara}</g>
            {iris}
        </svg>)
    }
}
