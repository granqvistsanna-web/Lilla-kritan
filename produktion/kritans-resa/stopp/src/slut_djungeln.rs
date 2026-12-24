//! 107 Bussen till djungeln, slutet (STOPP=slut-djungeln): återblicken, framme vid den höga palmen och hej då, utsidan. Samma kamera, buss och takt
//! som slut_isen.rs. Djuren står i samma läge som på sina stopp: grodan på bladet, apan i lianen, sengångaren under och papegojan på samma långa gren.
//! Ljudet läggs i ../nalle-flow/ljud/bygg-djungel.py; tiderna skrivs av TIDER=<mapp> till slut-djungeln.json.
use crate::{blink, bump, droppe, djungeln::{APAN, GRODAN, PAPEGOJAN, SENGANGAREN}, gulkrita, mjuk, sl, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// Malins repliker 47–60, längden (s)
const VI_HAR_SETT: f64 = 2.17;
const ORDEN: [f64; 7] = [1.03, 0.92, 1.28, 1.07, 1.24, 0.95, 1.74];
const FRAMME: f64 = 2.63;
const TACK: f64 = 1.11;
const FIN: f64 = 1.97;
const DA: f64 = 1.2;
const HEJDA_PLATS: f64 = 1.12;
const HEJDA: f64 = 1.96;

/// grodan, apan, sengångaren, papegojan, regnet, bananerna, det stora bladet: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
const T_BROMS: f64 = ORD[6] + 2.35;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.5;
const T_TACK: f64 = T_FRAMME + FRAMME + 0.6;
const T_TUT: f64 = T_TACK + TACK + 0.2;
/// papegojan tutar tillbaka
const T_PTUT: f64 = T_TUT + 1.0;
const K_NARA: f64 = T_PTUT + 1.2;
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
const Z: f32 = -0.35;
const Z_PALM: f32 = -0.45;
const Z_MOLN: f32 = -1.0;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: f64 = 1330.;
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 850.;
/// riggarnas höjd (m)
const HOJD: [f64; 4] = [0.2, 0.3, 0.34, 0.3];
/// grenträdet: höjd, och stammens och grenens läge i bilden (delar av höjden)
const GREN_H: f64 = 0.62;
const GREN_STAM: f64 = 390.5 / 635.;
const GREN_Y: f64 = 277.5 / 635.;
const PALM_X: f64 = 0.36;
/// vid palmen: grenträdets stam (spegelvänt, grenen slutar bakom palmens stam), och djuren från bussen
const VID_STAM: f64 = 0.97;
const VID: [f64; 4] = [0., -0.62, 0.7, 0.53];
/// långt bort: fil, bredd/höjd, x, höjd (m)
const TRAD: (&str, f64) = ("djungel-trad-stort.png", 569. / 665.);
const PLANTA: (&str, f64) = ("djungel-planta.png", 475. / 347.);
const LANGT: [((&str, f64), f64, f64); 11] = [(TRAD, -0.55, 0.45), (PLANTA, 0.0, 0.1), (TRAD, 0.55, 0.42), (PLANTA, 1.0, 0.11), (PLANTA, 1.95, 0.1), (PLANTA, 2.85, 0.11), (PLANTA, 3.75, 0.1), (PLANTA, 4.6, 0.11), (PLANTA, 5.2, 0.1), (PLANTA, 5.75, 0.1), (PLANTA, 6.6, 0.11)];

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
/// gul kritkontur på ordet (som slut_isen.rs). s: skalan
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutDjungeln { ute: VagenIn, djur: [StoppFilm; 4], x: [f64; 7] }

impl SlutDjungeln {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X - 960.) * (K0[2] - if i == 4 { Z_MOLN } else { Z }) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutDjungeln { x, djur: [ny("grodaliten", GRODAN), ny("apaliten", APAN), ny("sengangareliten", SENGANGAREN), ny("papegojaliten", PAPEGOJAN)], ute }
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
    /// bilden högre upp än i fönstret, så att allt står på gräset och inte ovanför horisonten; gräset under är samma bild speglad
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.);
        let s = (d0 / d).max(1.) as f64;
        let dy = (self.ute.f * (k.y - K0[1]) / d) as f64;
        let b = 1920.; let bx = (kam_x(t) * 300.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("djungel.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<g transform={format!("translate({x:.1} 0) scale({sx} 1)")}><image transform="translate(0 2098) scale(1 -1)" href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" />
                <image y="-100" href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" /></g>) }).collect()).unwrap_or_default();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}</g>)
    }
    /// en bild med foten i (sx, sy); sp: spegelvänd, vrid: grader kring foten
    #[allow(clippy::too_many_arguments)]
    fn bild<'a>(&self, (fil, bh): (&str, f64), sx: f64, sy: f64, hp: f64, skala: f64, sp: bool, vrid: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let w = hp * bh;
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({sx:.1} {sy:.1}) skewX({vrid:.2}) scale({:.4} {skala:.4})", if sp { -skala } else { skala })} href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />)).into()
    }
    /// bilden med gul kritkontur på sitt ord i återblicken
    #[allow(clippy::too_many_arguments)]
    fn bild_ord<'a>(&self, i: usize, t: f64, fil: (&str, f64), sx: f64, sy: f64, hp: f64, vrid: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let [u, r] = gul(i, t, 1.); let w = hp * fil.1;
        let b = || self.bild(fil, sx, sy, hp, 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45), false, vrid, ctx);
        let kontur = if u > 0. && t < K_NARA { gulkrita::kontur(&format!("ord{i}"), vec![b()], u, r, [sx, sy - hp / 2.], [sx - w / 2. - 20., sy - hp - 20., w + 40., hp + 40.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{kontur}{b()}</g>)
    }
    fn sak<'a>(&self, k: Vec3, fil: (&str, f64), x: f64, z: f32, h: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); self.bild(fil, sx, sy + 0.02 * h * m, h * m, 1., false, 0., ctx)
    }
    /// grenträdet med stammen på x; vand: grenen åt vänster. Ger också grenens höjd i bild
    fn gren<'a>(&self, k: Vec3, x: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> (Svgr<'a>, f64) {
        let (sx, sy, m) = self.plats(k, x, Z); let h = GREN_H * m;
        (self.bild(("djungel-gren-slut.png", 1221. / 635.), sx + h * if vand { -GREN_STAM } else { GREN_STAM }, sy, h, 1., vand, 0., ctx), sy - GREN_Y * h)
    }
    /// djuret med riggens fotpunkt på (x, y) i bild. vand: tittar åt andra hållet
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, vand: bool, bara: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= T_STOPP);
        let s = m * HOJD[i] / st.rigg_h;
        // ett svar på ordet och ett på "Hej då, djungeln!", djuren lite efter varandra; papegojan tutar också tillbaka till bussen
        let t0 = ORD[i] + 0.1; let svar = [t0, T_NICK + 0.12 * i as f64, if i == 3 { T_PTUT } else { -9. }];
        let nick = svar.iter().map(|&a| bump(t, a, 0.8)).fold(0., f64::max);
        // grodan svarar med ett litet hopp rakt upp
        let hopp = if i == 0 { svar.iter().map(|&a| (t - a) / 0.75).find(|u| (0. ..1.).contains(u)).unwrap_or(1.) } else { 1. };
        let y = y - 0.075 * m * 4. * hopp * (1. - hopp);
        let skala = 1. + if hel || i == 0 { 0. } else { 0.06 * bump(t, ORD[i] - 0.25, 0.45) };
        let andas = 0.01 * (TAU * t / 2.6 + f).sin() * if i == 1 || i == 2 { 0. } else { 1. };
        let g = if hel { [-1., 12.] } else { gul(i, t, s) };
        let sving = if i == 1 { 3.5 * (TAU * t / 3.2).sin() } else { 0. };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, T_STOPP + 1.4 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let tr = format!("translate({x:.1} {y:.1}) rotate({sving:.2}) scale({:.4} {:.4}) translate({} {})", if vand { -s * skala } else { s * skala }, s * skala * (1. + andas), -st.fot[0], -st.fot[1]);
        fframes::svgr!(<g transform={tr}>{self.djur[i].dj_docka(t, hopp, nick, &blinkar, g, bara, ctx)}</g>)
    }
    /// apan i sin lian från (x, topp) ner till handen på y
    fn apan<'a>(&self, t: f64, x: f64, topp: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        // lianen svänger lugnt kring sitt fäste och handen följer med
        let v = 1.6 * (TAU * t / 3.2).sin(); let r = 0.0055 * m;
        fframes::svgr!(<g transform={format!("rotate({v:.3} {x:.1} {topp:.1})")}>
            <path d={format!("M{:.1} {topp:.1} V{:.1} a{r:.1} {r:.1} 0 0 0 {:.1} 0 V{topp:.1} Z", x - r, y + 0.2 * m, 2. * r)} fill="#83A04C" />
            {self.djuret(1, t, x, y, m, false, "", ctx)}</g>)
    }
    /// återblickens djur och saker, i ordningen de passerar
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let p = |i: usize| self.plats(k, self.x[i], Z);
        let groda = { let (x, y, m) = p(0); let h = 0.13 * m;
            fframes::svgr!(<g>{self.bild(("djungel-blad-platt.png", 417. / 231.), x, y + 0.02 * m, h, 1., false, 0., ctx)}{self.djuret(0, t, x, y + 0.02 * m - 0.845 * h, m, false, "", ctx)}</g>) };
        let apa = { let (x, y, m) = p(1); self.apan(t, x, -300., y - 0.4 * m, m, ctx) };
        // en enda lång gren: sengångaren hänger under den och papegojan sitter längre ut
        let (trad, gy) = self.gren(k, self.x[2] - 0.27, false, ctx);
        let (sx, _, m) = p(2); let (px, ..) = p(3);
        // bananerna högt upp under kronan, till höger om stammen
        let bananer = { let (x, y, m) = p(5); let h = 0.56 * m; let q = h / 700.;
            fframes::svgr!(<g>{self.bild_ord(5, t, ("djungel-bananklase.png", 377. / 324.), x, y - 250. * q, 175. * q, 0., ctx)}{self.bild(TRAD, x - 127. * q, y + 8., h, 1., false, 0., ctx)}</g>) };
        fframes::svgr!(<g>{groda}{self.djuret(3, t, px, gy, m, false, "svans", ctx)}{trad}{apa}{self.djuret(2, t, sx, gy, m, false, "", ctx)}{self.djuret(3, t, px, gy, m, false, "ej svans", ctx)}{bananer}{self.bladet(t, k, ctx).0}</g>)
    }
    /// det stora bladet vajar på sitt ord. Ger också platsen där grodan sitter i hejdå-bilden (fika/src/djungeln.rs: PLATS)
    fn bladet<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> (Svgr<'a>, [f64; 2]) {
        let (x, y, m) = self.plats(k, self.x[6], Z); let h = 0.3 * m; let y = y + 0.015 * m;
        let u = t - ORD[6]; let vrid = 1.2 * (TAU * t / 3.2).sin() + if u > 0. { 5. * (-0.9 * u).exp() * (TAU * u / 1.3).sin() } else { 0. };
        let q = [0.1715 * h * 325. / 387., -0.965 * h];
        (self.bild_ord(6, t, ("djungel-blad-stort.png", 325. / 387.), x, y, h, vrid, ctx), [x + q[0] + vrid.to_radians().tan() * q[1], y + q[1]])
    }
    /// regnmolnet långt bort: på ordet faller stora droppar ner bakom bussen
    fn regnet<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (x, y, m) = self.plats(k, self.x[4], Z_MOLN);
        if !(-900. ..2400.).contains(&x) || t > K_NARA { return Svgr::empty(); }
        let h = 0.26 * m; let bas = 330.;
        let droppar: Vec<Svgr<'a>> = (0..44).filter_map(|i| { let i = i as f64; let u = (t - ORD[4] + 0.1 - 0.09 * i) / 1.15; if !(0. ..1.).contains(&u) { return None; }
            Some(droppe(x + 0.36 * m * ((i * 0.618) % 1. - 0.5), bas - 40. + (y - bas + 40.) * (0.5 * u + 0.5 * u * u), 13. + 5. * sl(i + 3.), 1.45, 1. - mjuk((u - 0.92) / 0.08))) }).collect();
        fframes::svgr!(<g>{droppar}{self.bild_ord(4, t, ("djungel-moln.png", 366. / 214.), x, bas, h, 0., ctx)}</g>)
    }
    /// vid den höga palmen: papegojan och sengångaren på grenen redan när bussen stannar, i hejdå-bilden också apan i sin lian och grodan på det stora bladet
    fn palmen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT);
        let (_, _, m) = self.plats(k, xb, Z);
        if self.plats(k, xb + PALM_X, Z).0 > 2300. { return Svgr::empty(); }
        let (trad, gy) = self.gren(k, xb + VID_STAM, true, ctx);
        let px = |i: usize| self.plats(k, xb + VID[i], Z).0;
        let palm = { let (x, y, m) = self.plats(k, xb + PALM_X, Z_PALM); self.bild(("djungel-palm.png", 757. / 958.), x, y + 0.02 * m, 0.6 * m, 1., false, 0., ctx) };
        let fot = self.sak(k, PLANTA, xb + PALM_X + 0.05, Z_PALM + 0.02, 0.075, ctx);   // en buske vid palmens fot
        let samlade = if t >= K_HEL { let (blad, q) = self.bladet(t, k, ctx); let (ax, ay, _) = self.plats(k, xb + VID[1], Z);
            fframes::svgr!(<g>{self.apan(t, ax, ay - 0.62 * m, ay - 0.36 * m, m, ctx)}{self.bild(TRAD, ax - 0.17 * m, ay + 8., 0.74 * m, 1., false, 0., ctx)}{blad}{self.djuret(0, t, q[0], q[1], m, false, "", ctx)}</g>) } else { Svgr::empty() };
        // papegojan tittar mot bussen
        fframes::svgr!(<g>{self.djuret(3, t, px(3), gy, m, true, "svans", ctx)}<clipPath id="bakom-palmen"><rect x={self.plats(k, xb + PALM_X, Z_PALM).0 - 0.025 * m} y="-400" width="3000" height="2000" /></clipPath><g clip-path="url(#bakom-palmen)">{trad}</g>{palm}{fot}{self.djuret(2, t, px(2), gy, m, true, "", ctx)}{self.djuret(3, t, px(3), gy, m, true, "ej svans", ctx)}{samlade}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-djungel.py) och ljudet (ljud/bygg-djungel.py)
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("ptut", T_PTUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", VI_HAR_SETT), ("ord_l", ORDEN[6])];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-djungeln.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-djungeln.json");
    }
}

impl Video for SlutDjungeln {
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
        let langt: Vec<Svgr<'a>> = LANGT.iter().map(|&(f, x, hh)| self.sak(k, f, x, Z_MOLN, hh, ctx)).collect();
        // låga plantor framför bussen, glest
        let steg = 0.62; let halv = 1200. * (k.z - 0.2) as f64 / self.ute.f as f64;
        let nara: Vec<Svgr<'a>> = (((k.x as f64 - halv) / steg).floor() as i64..=((k.x as f64 + halv) / steg).ceil() as i64).map(|j| { let j = j as f64; self.sak(k, PLANTA, (j + 0.5 * sl(j * 3. + 1.)) * steg, 0.2, 0.034 + 0.012 * sl(j * 5. + 2.), ctx) }).collect();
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
            <g filter="url(#boil-slut)">{langt}{self.regnet(t, k, ctx)}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.palmen(t, k, ctx)}</g>
            {buss}
            <g filter="url(#boil-slut)">{nara}</g>
            {iris}
        </svg>)
    }
}
