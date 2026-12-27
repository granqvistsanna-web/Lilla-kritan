//! Slutet (format/kritans-resa.md, Återblick + Framme och hej då), utsidan. Bussen åker genom landskapet och passerar allt vi har sett:
//! de fyra djuren står längs vägen och poppar på sitt ord, solen tänds på himlen, sedan trädet och vattnet, där bussen stannar.
//! Närmare på nallen i fönstret, helbild där djuren har samlats vid vattnet, närbild och kritirisen till svart.
//! Bussen och kameran är utsidans (`kresa_utsidan::VagenIn::rita_buss`), djuren stoppens dockor. Ett nytt land byter `SAKER`, djuren i
//! main och replikerna. Kameran tittar rakt fram, så allt i 2D står på ett djup z och bara skalas och flyttas.
use crate::{blink, bump, fonster, gulkrita, matta, mjuk, tona_in, Lage, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

type Rad = (&'static str, f64);
/// Malins repliker 42–55 och längden (s)
const VI_HAR_SETT: Rad = ("malin-42.m4a", 2.09);
const ORDEN: [Rad; 7] = [("malin-43.m4a", 1.04), ("malin-44.m4a", 1.13), ("malin-45.m4a", 1.05), ("malin-46.m4a", 1.12), ("malin-47.m4a", 1.0), ("malin-48.m4a", 1.04), ("malin-49.m4a", 1.05)];
const FRAMME: Rad = ("malin-50.m4a", 2.91);
const TACK: Rad = ("malin-51.m4a", 1.12);
const FIN: Rad = ("malin-52.m4a", 1.99);
const DA: Rad = ("malin-53.m4a", 1.33);
const HEJDA_PLATS: Rad = ("malin-54.m4a", 1.3);
const HEJDA: Rad = ("malin-55.m4a", 1.99);
/// ljudet till varje ord
const LJUD: [Rad; 7] = [("giraff-hum-1.m4a", 0.22), ("lejon-muller-3.m4a", 0.16), ("gnagg-gullig-2.m4a", 0.3), ("elefant-trut-2.m4a", 0.3), ("glimt-1.m4a", 0.45), ("prassel-lov-1.m4a", 0.4), ("blubb-1.m4a", 0.8)];

// ---- tiderna ----
const ORD0: f64 = 3.5;                  // giraffen
const TAKT: f64 = 2.15;                 // ett ord var 2,15:e sekund
/// solen får ett längre slag, så att trädet inte skymmer den medan den är ny
fn ord(i: usize) -> f64 { ORD0 + TAKT * i as f64 + if i >= 5 { SOLPAUS } else { 0. } }
const SOLPAUS: f64 = 1.3;
const FART: f64 = 0.26;                 // m/s, ca 335 px/s på djurens djup (fönstret i stoppen: 300)
const T_BROMS: f64 = ORD0 + TAKT * 5. + SOLPAUS + 0.5;
const T_STOPP: f64 = T_BROMS + 2.5;     // står under trädet strax efter "Och vattnet"
const T_FRAMME: f64 = T_STOPP + 0.8;
const T_TACK: f64 = T_FRAMME + FRAMME.1 + 0.6;
const T_TUT: f64 = T_TACK + TACK.1 + 0.2;   // bussen svarar
const K_NARA: f64 = T_TUT + 1.2;        // klipp: nallen i fönstret
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + FIN.1 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + DA.1 + 0.6;   // klipp: helbild, djuren vid vattnet
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + HEJDA_PLATS.1 + 0.15;   // djuren svarar
const K_NALLE: f64 = T_NICK + 1.7;      // klipp: nallens ansikte
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + HEJDA.1 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;  // kritirisen 0,95 s, 0,6 s svart

// ---- platserna (m) ----
const Z_DJUR: f32 = -0.35;
const Z_TRAD: f32 = -0.45;
const Z_VATTEN: f32 = -0.3;
const Z_LANGT: f32 = -1.0;
/// kameran ligger före bussen medan den åker (bussen till vänster i bild) och glider in när den stannar
const FORE: [f64; 2] = [0.27, 0.15];
/// var ordets sak är i bild (x) när ordet kommer
const ORD_X: f64 = 1330.;
/// djurens höjd (m): giraffen, lejonet, zebran, elefanten; en meter är ca 1290 px på deras djup
const HOJD: [f64; 4] = [0.44, 0.235, 0.26, 0.27];
/// djuren samlade vid vattnet i hejdå-bilden: x i bild
const SAMLAD: [f64; 4] = [1205., 180., 445., 1685.];
/// hejdå-bilden: kameran längre bak (m) och bussen här i bild, så att alla får plats
const HEL_D: f32 = 1.9;
const HEL_X: f64 = 840.;
const TRAD_H: f64 = 0.53;
/// långt bort: fil, bredd/höjd, x (m), höjd (m)
const LANGT: [(&str, f64, f64, f64); 7] = [("baobab.png", 916. / 650., 0.1, 0.22), ("buske.png", 1286. / 507., 1.0, 0.08), ("akacia-smal.png", 458. / 665., 1.7, 0.31),
    ("sten.png", 1259. / 661., 2.35, 0.055), ("baobab.png", 916. / 650., 3.05, 0.2), ("buske.png", 1286. / 507., 3.75, 0.08), ("buske.png", 1286. / 507., 6.05, 0.08)];
const SOL: [f64; 2] = [1500., 200.];
/// den gula kritkonturen på återblickens ord: s sedan den började, halvannan gång så snabb
fn gul(i: usize, t: f64) -> f64 { 1.5 * (t - ord(i) + 0.25) }

/// bussens x: jämn fart, mjuk inbromsning från T_BROMS till T_STOPP
fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
/// kamerans x i hejdå-bilden (f = brännvidden i px)
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
/// slumptal per plats
fn h(i: i64) -> f64 { let x = (i as f64 * 12.9898).sin() * 43758.5453; x - x.floor() }

pub struct SlutFilm { ute: VagenIn, djur: [StoppFilm; 4], djur_x: [f64; 4], samlad_x: [f64; 4], trad_x: f64, vatten_x: f64, matta0: f64 }

impl SlutFilm {
    pub fn new(djur: [StoppFilm; 4]) -> Self {
        let ute = VagenIn::new(SAVANNEN);
        // x (m) för något som ska vara vid bildens x = px vid t, på djupet z
        let vid = |t: f64, px: f64, z: f32| kam_x(t) + (px - 960.) * (K0[2] - z) as f64 / ute.f as f64;
        let trad_x = buss_x(SLUT) - 0.03;
        let vatten_x = vid(T_STOPP, 1420., Z_VATTEN);
        let f = ute.f as f64;
        let matta0 = djur[3].start.matta + djur[3].t.slut;
        SlutFilm { djur_x: std::array::from_fn(|i| vid(ord(i), ORD_X, Z_DJUR)), samlad_x: SAMLAD.map(|x| hel_x(f) + (x - 960.) * (HEL_D - Z_DJUR) as f64 / f), trad_x, vatten_x, matta0, ute, djur }
    }
    /// kameran: helbild som följer bussen, närmare på fönstret, helbild, nallens ansikte
    fn kamera(&self, t: f64) -> Vec3 {
        let x = kam_x(t) as f32; let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if (K_HEL..K_NALLE).contains(&t) { vec3(hel_x(self.ute.f as f64) as f32, 0.22, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.215) }
        else { vec3(x, K0[1], K0[2]) }
    }
    /// transform för något på djupet z med foten på marken i (0, 0), 1 enhet = 1 m
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }

    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.);
        let s = (d0 / d).max(1.) as f64;
        let dy = (self.ute.f * (k.y - K0[1]) / d) as f64;
        // plattan glider lugnt åt vänster, varannan spegelvänd så att skarven inte syns (som fönstrets utsikt)
        let b = 1920.; let bx = (kam_x(t) * 300.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image(SAVANNEN.bakgrund).map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let tr = if i % 2 == 1 { format!("translate({:.1} -20) scale(-1 1)", x0 + b + 1.5) } else { format!("translate({x0:.1} -20)") };
            fframes::svgr!(<image transform={tr} href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        // solen tänds på sitt ord: växer fram med en liten överskjutning, varma ringar en gång
        let u = t - (ord(4) - 0.35);
        let sol = if u > 0. {
            let sk = mjuk(u / 0.35) * (1. + 0.12 * bump(u, 0.2, 0.4) + 0.02 * (TAU * u / 3.).sin());
            let ringar: Vec<Svgr<'a>> = (0..2).filter_map(|i| { let v = (u - 0.3 - 0.6 * i as f64) / 1.8; if !(0. ..1.).contains(&v) { return None; }
                Some(fframes::svgr!(<circle cx={SOL[0]} cy={SOL[1]} r={115. + 130. * v} fill="none" stroke="#FFE08A" stroke-width={34. * (1. - 0.6 * v)} opacity={0.7 * (PI * v).sin()} />)) }).collect();
            let tr = format!("translate({} {}) scale({sk:.4}) translate(-115 -115)", SOL[0], SOL[1]);
            let bild = || Svgr::from(ctx.get_image("form-sol.png").map(|im| fframes::svgr!(<image href={im.href()} width="230" height="230.8" />)));
            fframes::svgr!(<g>{ringar}<g transform={tr}>{gulkrita::kontur("ord4", vec![bild()], gul(4, t), 12., [115., 115.], [0., 0., 230., 231.])}{bild()}</g></g>)
        } else { Svgr::empty() };
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}{sol}</g>)
    }

    /// djurets rörelse: andas, poppar på sitt ord och gör sin lilla sak, och nickar i hejdå-bilden
    fn lage(&self, i: usize, t: f64) -> Lage {
        let f = i as f64 * 0.7;
        let t0 = ord(i) - 0.25;
        let mut l = Lage { andas: 0.012 * (TAU * t / 2.6 + f).sin(), svans: 6. * (TAU * t / 2.4 + f).sin(), ora: 4. * (2.1 * t + f).sin(), skala: 1. + 0.09 * bump(t, t0, 0.45),
            bl: 1. - blink(t, &[2.6 + f, 7.1 + f, 12.4 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]), gl: mjuk((t - t0) / 0.3), ..Default::default() };
        // ett svar på ordet och ett på "Hej då, savannen!", djuren lite efter varandra
        for (a, stor) in [(t0 + 0.35, true), (T_NICK + 0.12 * i as f64, false)] {
            match i {
                1 if stor => { let g = fonster(t, a, a + 1.0, 0.35); l.gap = g; l.huvud += 12. * g; l.bl = l.bl.min(1. - mjuk((g - 0.15) / 0.3)); }
                2 => { let v = (TAU * 3.4 * (t - a)).sin() * fonster(t, a, a + 0.9, 0.15); l.huvud += 7. * v; l.ora -= 10. * v; }
                3 => { let u = fonster(t, a - 0.1, a + 1.1, 0.35); l.snabel += 34. * u; l.huvud += 7. * u; }
                _ => { l.huvud -= 7. * bump(t, a, 0.8); l.ora -= 8. * bump(t, a, 0.5); }
            }
        }
        if i == 3 { l.snabel += 4. * (TAU * t / 4.2).sin(); }
        l
    }
    fn djuret<'a>(&self, i: usize, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d, st) = (&self.djur[i], &self.djur[i].stopp);
        let (x, y, m) = self.plats(k, if t < K_HEL { self.djur_x[i] } else { self.samlad_x[i] }, Z_DJUR);
        if !(-400. ..2320.).contains(&x) { return Svgr::empty(); }
        let mut l = self.lage(i, t);
        let s = m * HOJD[i] / st.rigg_h;
        if t < K_HEL { l.gul = [gul(i, t), 12. / s]; }
        let id = ["giraff", "lejon", "zebra", "elefant"][i];
        let tr = format!("translate({x:.1} {y:.1}) scale({:.4} {:.4}) translate({} {})", d.sx() * s * l.skala, s * l.skala * (1. + l.andas), -st.fot[0], -st.fot[1]);
        fframes::svgr!(<g transform={tr}>{d.docka(&l, id, ctx)}</g>)
    }
    /// en bild med foten på marken; h i m
    fn sak<'a>(&self, k: Vec3, fil: &str, bh: f64, x: f64, z: f32, h: f64, skala: f64, skev: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z);
        let hp = h * m; let w = hp * bh;
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let tr = format!("translate({sx:.1} {:.1}) skewX({skev:.3}) scale({skala:.4})", sy + 0.01 * hp);
        ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={tr} href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />)).into()
    }
    /// saken med gul kritkontur på sitt ord, som i slut_isen.rs
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, fil: &str, bh: f64, x: f64, z: f32, h: f64, skala: f64, skev: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); let hp = h * m; let w = hp * bh; let bild = || self.sak(k, fil, bh, x, z, h, skala, skev, ctx);
        fframes::svgr!(<g>{gulkrita::kontur(&format!("ord{i}"), vec![bild()], gul(i, t), 12., [sx, sy - hp / 2.], [sx - w / 2., sy - hp, w, hp])}{bild()}</g>)
    }
    fn tuvor<'a>(&self, k: Vec3, z: f32, steg: f64, st: f64) -> Vec<Svgr<'a>> {
        let halv = 1100. * (k.z - z) as f64 / self.ute.f as f64;
        (((k.x as f64 - halv) / steg).floor() as i64..=((k.x as f64 + halv) / steg).ceil() as i64).map(|j| {
            let (x, y, m) = self.plats(k, (j as f64 + 0.6 * h(j * 3)) * steg, z);
            let tr = format!("translate({x:.1} {:.1}) scale({:.3})", y + 4., st * m / 1851. * (0.8 + 0.5 * h(j * 5)));
            fframes::svgr!(<path transform={tr} d="M-40 0 C-36 -30 -30 -46 -22 -60 C-20 -40 -14 -26 -8 -18 C-6 -44 2 -70 10 -84 C12 -56 16 -34 20 -20 C26 -40 34 -52 44 -58 C38 -36 40 -18 42 0 Z" fill={SAVANNEN.tuvfarg[(j.rem_euclid(2)) as usize]} />)
        }).collect()
    }
    fn nallen(&self, t: f64) -> Ute {
        // glad när bussen svarar, när resan var fin, och i hejdå; vänder sig mot oss i närbilderna. Ingen vink (manuset)
        let glad = 0.25 + 0.75 * fonster(t, 0.4, 2.6, 0.2).max(fonster(t, T_TUT, K_NARA - 0.1, 0.15)).max(fonster(t, T_BRUM - 0.2, T_BRUM + 1.6, 0.15)).max(fonster(t, T_HEJDA + HEJDA.1 - 0.5, SLUT, 0.15));
        let mot = if t < K_NARA { 0. } else if t < K_HEL { mjuk((t - K_NARA - 0.2) / 0.7) } else if t < K_NALLE { 0. } else { 1. };
        Ute { glad, blink: blink(t, &[3.1, 8.2, 14.0, K_NARA + 1.1, T_DA + 0.4, K_NALLE + 0.35, T_HEJDA + 1.1]), vrid: 10. - 28. * mot,
            hopp: 0.006 * bump(t, T_HEJDA + HEJDA.1 + 0.1, 0.4), ..Default::default() }
    }
    pub fn skriv(&self) { eprintln!("ord {:.2}–{:.2} stopp {T_STOPP:.2} framme {T_FRAMME:.2} tack {T_TACK:.2} tut {T_TUT:.2} nära {K_NARA:.2} da {T_DA:.2} hel {K_HEL:.2} nick {T_NICK:.2} nalle {K_NALLE:.2} hejda {T_HEJDA:.2} iris {T_IRIS:.2} slut {SLUT:.2}", ord(0), ord(6)); }
}

impl Video for SlutFilm {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> {
        let s = |t: f64| Second(t as f32);
        let mut malin = vec![(0.6, VI_HAR_SETT)];
        malin.extend(ORDEN.iter().enumerate().map(|(i, r)| (ord(i), *r)));
        malin.extend([(T_FRAMME, FRAMME), (T_TACK, TACK), (T_FIN, FIN), (T_DA, DA), (T_PLATS, HEJDA_PLATS), (T_HEJDA, HEJDA)]);
        let b = (T_STOPP - T_BROMS) as f32;
        let mut ut = vec![
            AudioTrack::new("buss-brum.m4a", s(0.)..s(T_STOPP)).offset(4.).volume(0.4).fade_in(0.1).fade_out(b),
            AudioTrack::new("buss-brum.m4a", s(T_BROMS)..s(T_FRAMME)).offset(4. + T_BROMS as f32).volume(0.15).fade_in(b).fade_out(0.6),   // motorn stängs av: vi är framme
            AudioTrack::new("buss-skrammel.m4a", s(0.)..s(T_STOPP)).offset(2.).volume(0.4).fade_in(0.1).fade_out(b),
            AudioTrack::new("leksak-broms.m4a", s(T_STOPP - 2.1)..Eof),
            AudioTrack::new("buss-dorr-pschhh-2.m4a", s(T_STOPP + 0.05)..Eof).volume(0.3),
            AudioTrack::new("leksakstut-2.m4a", s(T_TUT)..Eof).volume(0.5),
            AudioTrack::new("brum-gullig-4.m4a", s(T_BRUM)..Eof).volume(0.26),
            AudioTrack::new("elefant-trut-2.m4a", s(T_NICK + 0.3)..Eof).volume(0.22),
            AudioTrack::new("gnagg-gullig-8.m4a", s(T_NICK + 0.1)..Eof).volume(0.16),
            AudioTrack::new("brum-gullig-8.m4a", s(T_HEJDA + HEJDA.1 + 0.05)..Eof).volume(0.24),
        ];
        for (i, l) in LJUD.iter().enumerate() {
            let t0 = ord(i) - 0.25;
            ut.push(AudioTrack::new("pop-2.m4a", s(t0)..Eof).volume(0.5));
            // djurets ljud efter ordet, så att det inte ligger under Malin
            ut.push(AudioTrack::new(l.0, s(if i < 4 { ord(i) + ORDEN[i].1 - 0.1 } else { t0 + 0.05 })..Eof).volume(l.1 as f32));
        }
        for &(t0, (fil, _)) in &malin { ut.push(AudioTrack::new(fil, s(t0)..Eof)); }
        AudioMap::from([matta(&malin, self.matta0.rem_euclid(30.), SLUT, 0.1), ut].concat())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let k = self.kamera(t);
        let xb = buss_x(t);
        let nos = -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36);
        let hopp = 0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36);
        let buss = self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx);
        let langt: Vec<Svgr<'a>> = LANGT.iter().map(|&(f, bh, x, hh)| self.sak(k, f, bh, x, Z_LANGT, hh, 1., 0., ctx)).collect();
        // trädet och vattnet poppar på sina ord som djuren, kronan gungar lite
        let u5 = t - ord(5) + 0.25;
        let trad = self.sak_ord(5, t, k, "akacia-1.png", 1844. / 1396., self.trad_x, Z_TRAD, TRAD_H, 1. + 0.05 * bump(u5, 0., 0.45), 0.9 * (TAU * u5 / 2.4).sin() * fonster(u5, 0.1, 3.4, 0.6), ctx);
        let vatten = self.sak_ord(6, t, k, "vattenhal.png", 3.3, self.vatten_x, Z_VATTEN, 0.085, 1. + 0.09 * bump(t, ord(6) - 0.25, 0.45), 0., ctx);
        let djur: Vec<Svgr<'a>> = (0..4).map(|i| self.djuret(i, t, k, ctx)).collect();
        let c = self.ute.nalle_px(k, xb as f32);
        let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]);   // mitt i ansiktet
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            // sakerna ritas direkt i bildens px, så boilen är 2,5 px i alla utsnitt
            <defs>{tona_in()}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {self.bakgrund(t, k, ctx)}
            <g filter="url(#boil-slut)">{langt}{self.tuvor(k, -0.7, 0.33, 0.8)}{trad}{djur}{vatten}</g>
            {buss}
            <g filter="url(#boil-slut)">{self.tuvor(k, 0.16, 0.17, 1.)}</g>
            {iris}
        </svg>)
    }
}
