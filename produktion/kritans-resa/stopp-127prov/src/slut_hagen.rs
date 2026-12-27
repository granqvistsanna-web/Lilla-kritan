//! 122 Bussen till hagen, slutet (STOPP=slut-hagen): återblicken, framme vid det stora äppelträdet och hej då, utsidan. Samma kamera, buss och takt
//! som slut_floden.rs och slut_havet.rs. Ljudet läggs i ../nalle-flow/ljud/bygg-hage.py; tiderna skrivs av TIDER=<mapp> till slut-hagen.json.
use crate::{blink, bump, gulkrita, hagen::*, mjuk, sl, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use crate::hagen_rader::*;
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// hästen, ankan, hunden, geten, gräset, äppelträdet, dammen: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
const T_BROMS: f64 = ORD[6] + 2.35;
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
const Z: f32 = -0.35;
const Z_LANGT: f32 = -0.8;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: f64 = 1330.;
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 850.;
/// djurens höjd (m, som Stopp::rigg_h). Bussen är 0,22 m hög: hästen når över taket, geten till fönstren, hunden och ankan är små
const HOJD: [f64; 4] = [0.29, 0.115, 0.155, 0.205];
/// hejdå-bilden: x från bussen (m) och djup
const VID: [(f64, f32); 4] = [(-0.47, -0.35), (0.62, 0.22), (0.87, 0.0), (0.41, -0.3)];
/// det stora äppelträdet: från bussen (m), höjd
const TRADET: [f64; 2] = [0.66, 0.62];
/// långt bort: x, höjd (m)
const LANGT: [(Bild, f64, f64); 5] = [(TRAD_LITEN, -0.6, 0.4), (BUSKE_LITEN, 0.45, 0.13), (STANGSEL_LITEN, 1.7, 0.13), (TRAD_LITEN, 3.0, 0.38), (STANGSEL_LITEN, 4.5, 0.13)];

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
/// gul kritkontur på ordet. s: skalan
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}

pub struct SlutHagen { ute: VagenIn, djur: [StoppFilm; 4], x: [f64; 7] }

impl SlutHagen {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X - 960.) * (K0[2] - Z) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutHagen { x, djur: [ny("hastliten", HASTEN), ny("ankaliten", ANKAN), ny("hundliten", HUNDEN), ny("getliten", GETEN)], ute }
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
    /// samma hage som i fönstret; gräset tonar ner i slät mark, annars syns speglingen
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 1920.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("hagen.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<g transform={format!("translate({x:.1} 0) scale({sx} 1)")}><image transform="translate(0 2033) scale(1 -1)" href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" />
                <image y="-165" href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" /></g>) }).collect()).unwrap_or_default();
        // ljusa mjuka fläckar i gräset närmast oss, så att den nedre tredjedelen inte är ett tomt fält (26/12)
        let flackar: Vec<Svgr<'a>> = [(200., 1010., 620., 60., 0), (1130., 960., 520., 46., 1), (1700., 1080., 700., 70., 0), (2500., 990., 600., 54., 1), (3330., 1060., 680., 64., 0)].iter().map(|&(x, y, rx, ry, m)| { let x = (x - bx + 900.).rem_euclid(3840.) - 900.;
            fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={if m == 0 { "url(#ljusflack)" } else { "url(#morkflack)" }} />) }).collect();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}
            <defs><linearGradient id="mark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FBE58" stop-opacity="0" /><stop offset="1" stop-color="#8FBE58" /></linearGradient>
                <radialGradient id="ljusflack"><stop offset="0" stop-color="#B4DA7C" stop-opacity="0.75" /><stop offset="1" stop-color="#B4DA7C" stop-opacity="0" /></radialGradient>
                <radialGradient id="morkflack"><stop offset="0" stop-color="#74A746" stop-opacity="0.4" /><stop offset="1" stop-color="#74A746" stop-opacity="0" /></radialGradient></defs>
            <rect x="-400" y="800" width="2720" height="125" fill="url(#mark)" /><rect x="-400" y="924.5" width="2720" height="1200" fill="#8FBE58" />{flackar}
            <g transform="translate(0 -165) scale(1.170732 1.191766)">{liv_bak(t, bx * 1640. / b, ctx)}</g></g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, [sx, sy + 0.02 * h * m, h * m], vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord. vaj: svänger till när ordet sägs (grader)
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, (fil, bh): Bild, h: f64, vaj: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, self.x[i], Z); let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let u = t - ORD[i]; let v = vaj * (0.6 * vind(t, 1.) + if u > 0. { 3. * (-0.9 * u).exp() * (TAU * u / 1.3).sin() } else { 0. });
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45);
        let b = || ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({sx:.1} {:.1}) skewX({v:.2}) scale({s:.4})", sy + 0.02 * hp)} href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />));
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < K_NARA { gulkrita::kontur(&format!("hage-ord{i}"), b().into_iter().collect(), g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 25., w + 60., hp + 60.]) } else { Svgr::empty() };
        let sk = liv((fil, bh)).1; fframes::svgr!(<g>{if sk > 0. { skugga(sx, sy, sk * w) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild
    fn djuret<'a>(&self, i: usize, t: f64, (x, y, m): (f64, f64, f64), ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL);
        let s = m * HOJD[i] / st.rigg_h;
        // ett svar på ordet och ett på "Hej då, hagen!", djuren lite efter varandra
        let a = if hel { T_NICK + 0.12 * i as f64 } else { ORD[i] + 0.1 }; let nick = bump(t, a, 0.8); let svar = mjuk((t - a) / 0.2) - mjuk((t - a - 1.4) / 0.3);
        let g = TAU * 2.2 * t;
        let mut p = Pose { huvud: 1.2 * (TAU * t / 2.8 + f).sin() - 8. * nick, ora: 4. * (2.1 * t + f).sin(), svans: 6. * (TAU * t / 2.4 + f).sin(), man: 1. * vind(t, f), pinne: i == 2, ..Default::default() };
        match i { 0 => p.man += 4. * svar * g.sin(), 1 => { p.svans += 15. * svar * g.sin(); p.kropp[2] = 2.2 * svar * (g + 0.6).sin(); } 2 => p.svans += (7. + 10. * svar) * g.sin(), _ => p.ora += 8. * svar * g.sin() }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[i] - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let g = if hel { [-1., 12.] } else { gul(i, t, s) };
        let andas = 0.008 * (TAU * t / 2.6 + f).sin();
        fframes::svgr!(<g>{skugga(x, y, self.djur[i].rv(&["skugga"]) * s)}<g transform={format!("translate({x:.1} {y:.1}) scale({:.4} {:.4}) translate({} {})", s * skala, s * skala * (1. + andas), -st.fot[0], -st.fot[1])}>{self.djur[i].hg_fri(1. - blink(t, &blinkar), g, &p, ctx)}</g></g>)
    }
    /// återblickens djur och saker, i ordningen de passerar
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let djur: Vec<Svgr<'a>> = (0..4).map(|i| self.djuret(i, t, self.plats(k, self.x[i], Z), ctx)).collect();
        fframes::svgr!(<g>{self.sak(t, k, STANGSEL, self.x[3] + 0.21, Z - 0.05, 0.14, false, ctx)}{self.sak(t, k, GRAS_BLOM, self.x[2] + 0.17, Z - 0.05, 0.13, false, ctx)}{self.sak(t, k, TUVA_BLOM, self.x[0] - 0.24, Z - 0.05, 0.07, false, ctx)}
            {djur}{self.sak_ord(4, t, k, GRAS_FIKA, 0.27, 1.4, ctx)}{self.sak_ord(5, t, k, TRAD, 0.4, 0.5, ctx)}{self.sak_ord(6, t, k, DAMM_FIKA, 0.27, 0., ctx)}</g>)
    }
    /// det stora äppelträdet, och i hejdå-bilden alla djuren
    fn tradet<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT);
        let samlade = |bak: bool| if (K_HEL..K_NALLE).contains(&t) { let d: Vec<Svgr<'a>> = [0, 3, 2, 1].iter().filter(|&&i| (VID[i].1 < -0.2) == bak).map(|&i| self.djuret(i, t, self.plats(k, xb + VID[i].0, VID[i].1), ctx)).collect(); fframes::svgr!(<g>{d}</g>) } else { Svgr::empty() };
        fframes::svgr!(<g>{self.sak(t, k, STANGSEL, xb + 1.12, Z - 0.1, 0.16, false, ctx)}{self.sak(t, k, TRAD, xb + TRADET[0], Z - 0.05, TRADET[1], false, ctx)}{samlade(true)}{samlade(false)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna och nallens läge till ../nalle-flow (lagg-pa-hage.py) och ljudet, som slut_havet.rs
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R49), ("ord_l", R56)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-hagen.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-hagen.json");
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-hagen.txt"), rader.join("\n") + "\n").expect("lage-slut-hagen.txt");
    }
}

impl Video for SlutHagen {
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
        // framför bussen: låga tuvor strax intill, och närmast oss några stora blommor som åker förbi snabbare (djup). Aldrig framför bussens fönster
        let rad = |z: f32, steg: f64, h0: f64, bilder: [Bild; 3], fro: f64| -> Vec<Svgr<'a>> { let halv = 1200. * (k.z - z) as f64 / self.ute.f as f64;
            (((k.x as f64 - halv) / steg).floor() as i64..=((k.x as f64 + halv) / steg).ceil() as i64).map(|j| { let j = j as f64; let x = (j + 0.5 * sl(j * 3. + fro)) * steg;
                self.sak(t, k, bilder[j.rem_euclid(3.) as usize], x, z, h0 * (1. + 0.3 * sl(j * 5. + fro + 1.)), false, ctx) }).collect() };
        let nara = rad(0.2, 0.62, 0.036, [TUVA_LAG, KLOVER, TUVA_LAG], 1.);
        let fram = if t < K_NARA || (K_HEL..K_NALLE).contains(&t) { rad(0.42, 0.55, 0.05, [TUVA_BLOM, TUVA_LAG, KLOVER], 4.) } else { vec![] };
        let nast = if (K_HEL..K_NALLE).contains(&t) { rad(1.12, 0.3, 0.055, [TUVA_BLOM, KLOVER, GRAS_BLOM], 2.) } else { vec![] };   // hejdå-bilden: blommor längst fram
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
            <g filter="url(#boil-slut)">{nara}{fram}{nast}</g>
            {iris}
        </svg>)
    }
}
