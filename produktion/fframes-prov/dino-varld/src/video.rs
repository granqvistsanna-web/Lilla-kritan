//! Lookprovet: Ormbunksängen och de sju kamerarörelserna ur seriebibeln, en efter en, ca 40 s utan ljud.
//! 1 ner ur himlen (titeln i himlen) · 2 följet (landet rullar, fötterna står still) · 3 trycket (in till närbild) ·
//! 4 kranen (mammas fot, upp längs halsen till ansiktet) · 5 genom bladen (bladen viker undan) · 6 utsikten (båge 10°) ·
//! 7 kartan (rakt upp, landskapet fälls ner till kritans karta, vägen ritas, märket blir 3D och landar).
use crate::figur;
use crate::mamma;
use crate::rorelser as ror;
use crate::varld::{self, ANGEN, ENHET, HOJD, MAMMA, PORT, TITEL, Varld};
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, FontQuery, Frame, Svgr, Video, include_media_dir};
use kritan::bild;
use kritan::disa::{self, Tillagg};
use kritan::rigg::{Rigg, mjuk};
use std::f32::consts::PI;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

pub const LANGD: f64 = 40.;
/// var hon börjar (x) och tiderna för rörelserna (s)
// hon börjar så att hon står där kartan, porten och utsikten väntar (x ca −0,79) när gången är slut
const X0: f32 = -1.07;
const NER: (f32, f32) = (2.6, 6.0);
const GA: (f32, f32) = (6.2, 12.6);
const TRYCK: (f32, f32) = (13.3, 15.5);
const KLIPP_FOT: f32 = 17.0;
const FOT: (f32, f32) = (17.35, 18.15);
const KRAN: (f32, f32) = (18.6, 21.7);
const KLIPP_BLAD: f32 = 23.0;
const BLAD: (f32, f32) = (23.4, 26.6);
const UT: (f32, f32) = (27.4, 29.0);
const BAGE: (f32, f32) = (29.0, 31.6);
const LYFT: (f32, f32) = (31.8, 35.6);
const FALL: (f32, f32) = (32.3, 35.2);
const KARTA: (f32, f32) = (33.6, 35.3);
const VAG: (f32, f32) = (35.2, 36.8);
const MARKE: f32 = 36.6;
/// utsiktens båge (grader, högst 10)
const BAGEN: f32 = -10.;
const TITELTEXT: &str = "Ormbunksängen";
const TITELFARG: &str = "#2F9A4C";
const FONT: &str = "Arial Rounded MT Bold";

fn gl(k: f32) -> f32 { 0.5 - 0.5 * (PI * k.clamp(0., 1.)).cos() }
fn mj(k: f32) -> f32 { mjuk(k as f64) as f32 }
fn fram_ut(k: f32) -> f32 { let k = k.clamp(0., 1.); 1. - (1. - k).powi(3) }
fn studs(k: f32) -> f32 { let k = k.clamp(0., 1.); let c = 1.7; 1. + (c + 1.) * (k - 1.).powi(3) + c * (k - 1.).powi(2) }
fn lerp(a: Vec3, b: Vec3, k: f32) -> Vec3 { a + (b - a) * k }
fn vrid(p: Vec3, kring: Vec3, grader: f32) -> Vec3 { kring + Quat::from_rotation_y(grader.to_radians()) * (p - kring) }
/// Catmull-Rom genom punkterna, u 0–1 över hela vägen
fn spline(p: &[Vec3], u: f32) -> Vec3 {
    let n = p.len() - 1; let x = (u.clamp(0., 1.) * n as f32).min(n as f32 - 1e-4); let i = x.floor() as usize; let t = x - i as f32;
    let (a, b, c, d) = (p[i.saturating_sub(1)], p[i], p[i + 1], p[(i + 2).min(n)]);
    0.5 * (2. * b + (-a + c) * t + (2. * a - 5. * b + 4. * c - d) * t * t + (-a + 3. * b - 3. * c + d) * t * t * t)
}

/// kameran i ett ögonblick: plats, blickpunkt, fov, punkten som är skarp och bländaren
#[derive(Clone, Copy)]
struct Kam { pos: Vec3, mal: Vec3, fov: f32, skarp: Vec3, ap: f32, mb: f32 }

pub struct Provet {
    v: Varld,
    renderer: Renderer,
    rigg: Rigg,
    /// hur långt hon gått (m) var 1/120 s
    x: Vec<f32>,
    x1: f32,
    utsikt: (Vec3, Vec3),
    karta: Vec3,
    vag: Vec<Vec3>,
}

impl Provet {
    pub fn new() -> Self {
        // gångens väg: farten gånger styrkan, summerad (så går hon exakt så långt som fötterna tar henne)
        let fart = figur::fart(ENHET) as f32;
        let mut x = vec![0f32]; let dt = 1. / 120.;
        for i in 1..=(LANGD as usize * 120) { let t = i as f32 * dt; let k = Self::k_ga(t); x.push(x[i - 1] + fart * k * dt); }
        let x1 = X0 + *x.last().unwrap();
        // utsikten: snett bakom henne, lågt, mot Vattenfallsberget; bågen 10° runt henne
        let d = Vec3::new(x1, 0., 0.);
        let pos = d + vec3(-0.5, 0.26, 0.95);
        let mal = d + (varld::BERG - d).normalize() * 3.2 + vec3(0., 0.1, 0.);
        let utsikt = (pos, mal);
        let slut = vrid(pos, d, BAGEN);
        let _ = slut;
        // kartans mitt: strax bakom henne, så att hon (nerfälld) och märket ligger mitt i bild
        let karta = d + vec3(0.1, 0., -0.2);
        let vag = [(-1.55, 0.98), (-1.0, 0.8), (-0.45, 0.62), (0.05, 0.55), (0.36, 0.38), (0.44, 0.13)].iter().map(|&(a, b)| karta + vec3(a, 0.004, b)).collect();
        let data = concat!(env!("CARGO_MANIFEST_DIR"), "/data");
        let v = Varld::ny(data, &ANGEN, [karta.x, karta.z]);
        Provet { v, renderer: bild::renderer(), rigg: Rigg::disa(), x, x1, utsikt, karta, vag }
    }
    /// gångens styrka 0–1
    fn k_ga(t: f32) -> f32 { mj((t - GA.0) / 0.6) * (1. - mj((t - GA.1 + 0.6) / 0.6)) }
    fn xd(&self, t: f32) -> f32 { X0 + self.x[((t.max(0.) * 120.).round() as usize).min(self.x.len() - 1)] }

    /// halvnära på henne vid x (helbild 40 %, halvnära 60 % av höjden: bildutsnitt.md)
    fn halvnara(x: f32) -> (Vec3, Vec3) { (vec3(x + 0.04, 0.27, 0.95), vec3(x + 0.04, 0.16, 0.)) }
    fn narbild(x: f32) -> (Vec3, Vec3) { (vec3(x + 0.02, 0.215, 0.5), vec3(x + 0.02, 0.19, 0.)) }
    fn mamma_lage(t: f32) -> mamma::Lage {
        // foten lyfts lite och sätts ner (FOT), annars står hon still och andas
        let u = ((t - FOT.0) / (FOT.1 - FOT.0)).clamp(0., 1.);
        mamma::staende(t as f64, (0.07 * (PI * u).sin().max(0.).powf(1.4)) as f64)
    }
    fn i_mamma(q: [f64; 2]) -> Vec3 { vec3(MAMMA.0 + q[0] as f32, q[1] as f32, MAMMA.1 + 0.02) }

    fn kam(&self, t: f32) -> Kam {
        // största oskärpan: mer i följet och genom bladen, där förgrunden är nära
        let mbf = |t: f32| if (NER.1..TRYCK.0).contains(&t) || (KLIPP_BLAD..UT.0).contains(&t) { 0.014 } else { 0.009 };
        let disa_mitt = |x: f32| vec3(x, (HOJD * 0.55) as f32, 0.);
        let x1 = self.x1;
        // 1 ner ur himlen: först titeln mitt i himlen, sedan glider kameran ner och vinklas ner till henne
        if t < NER.1 {
            let (s0, (e0, em)) = (vec3(X0, 2.4, 2.4), Self::halvnara(X0));
            let k = gl((t - NER.0) / (NER.1 - NER.0));
            let pos = lerp(s0, e0, fram_ut(k.powf(0.9)));
            let dir = lerp((TITEL - s0).normalize(), (em - e0).normalize(), k).normalize();
            let skarp = lerp(TITEL, disa_mitt(X0), k.powf(3.));
            return Kam { pos, mal: pos + dir, fov: 30., skarp, ap: 0.002 + 0.01 * k, mb: mbf(t) };
        }
        // 2 följet: kameran följer 0,4 s efter, med lite luft framför henne medan hon går
        if t < TRYCK.0 {
            let x = self.xd(t - 0.4) + 0.07 * Self::k_ga(t - 0.2);
            // felsökning: STILLA=1 håller kameran still i följet, så att man ser att fötterna står still mot marken
            let x = if std::env::var("STILLA").is_ok() { self.xd(9.3) } else { x };
            let (pos, mal) = Self::halvnara(x);
            let x = self.xd(t);
            return Kam { pos, mal, fov: 30., skarp: disa_mitt(x), ap: 0.012, mb: mbf(t) };
        }
        // 3 trycket: långsamt in till närbild (2,2 s), står sedan still
        if t < KLIPP_FOT {
            let k = gl((t - TRYCK.0) / (TRYCK.1 - TRYCK.0));
            let ((a, am), (b, bm)) = (Self::halvnara(x1), Self::narbild(x1));
            return Kam { pos: lerp(a, b, k), mal: lerp(am, bm, k), fov: 30., skarp: disa_mitt(x1) + vec3(0., 0.04 * k, 0.), ap: 0.012, mb: mbf(t) };
        }
        // 4 kranen: klipp till mammas fot (ingen har flyttat sig), sedan upp längs benet och halsen till ett glatt ansikte
        if t < KLIPP_BLAD {
            let l = Self::mamma_lage(t);
            let ansikte = mamma::huvud_lokal(&l, [-0.17, 0.06]);
            let bana = [Self::i_mamma([0.03, 0.09]), Self::i_mamma([0.03, 0.09]), Self::i_mamma([0.13, 0.42]), Self::i_mamma([0.04, 0.86]), Self::i_mamma(ansikte)];
            let k = gl((t - KRAN.0) / (KRAN.1 - KRAN.0));
            let mal = spline(&bana, k);
            let pos = mal + lerp(vec3(-0.06, 0.035, 0.78), vec3(-0.2, -0.04, 0.95), k);
            return Kam { pos, mal, fov: 30., skarp: mal, ap: 0.012, mb: mbf(t) };
        }
        // 5 genom bladen: klipp till bakom två stora blad, kameran åker fram mellan dem medan de viker undan
        let blad_slut = (vec3(PORT.0, 0.5, 2.45), vec3(PORT.0, 0.42, -0.5));
        if t < UT.0 {
            let k = gl((t - BLAD.0) / (BLAD.1 - BLAD.0));
            let (a, am) = (vec3(PORT.0, 0.24, PORT.1 + 0.55), vec3(PORT.0, 0.26, -0.5));
            return Kam { pos: lerp(a, blad_slut.0, k), mal: lerp(am, blad_slut.1, k), fov: 30., skarp: disa_mitt(x1), ap: 0.012, mb: mbf(t) };
        }
        // 6 utsikten: glid ner bakom henne, mot berget, och en lugn båge på 10° runt henne
        let d = vec3(x1, 0., 0.);
        if t < LYFT.0 {
            let (up, um) = self.utsikt;
            if t < UT.1 { let k = gl((t - UT.0) / (UT.1 - UT.0)); return Kam { pos: lerp(blad_slut.0, up, k), mal: lerp(blad_slut.1, um, k), fov: 30., skarp: disa_mitt(x1), ap: 0.012 - 0.004 * k, mb: mbf(t) }; }
            let g = BAGEN * gl((t - BAGE.0) / (BAGE.1 - BAGE.0));
            return Kam { pos: vrid(up, d, g), mal: vrid(um, d, g), fov: 30., skarp: disa_mitt(x1), ap: 0.008, mb: mbf(t) };
        }
        // 7 kartan: rakt upp från där bågen slutade, blicken vinklas ner tills marken ligger platt under kameran
        let (up, um) = (vrid(self.utsikt.0, d, BAGEN), vrid(self.utsikt.1, d, BAGEN));
        let k = gl((t - LYFT.0) / (LYFT.1 - LYFT.0));
        // rakt upp, och glider samtidigt in över kartans mitt så att den till slut ligger platt under kameran
        let topp = self.karta;
        let over = vec3(topp.x, 3.2, topp.z + 0.3);
        let pos = vec3(up.x + (over.x - up.x) * mj(k * 1.2), up.y + (3.2 - up.y) * k, up.z + (over.z - up.z) * mj(k * 1.2));
        let dir = lerp((um - up).normalize(), (topp - over).normalize(), mj(k * 1.15)).normalize();
        Kam { pos, mal: pos + dir, fov: 30., skarp: lerp(disa_mitt(x1), topp, k), ap: 0.008 - 0.005 * k, mb: mbf(t) }
    }

    /// lila dinons ansikte och pose vid t
    fn disa_fp(&self, t: f32) -> (kritan::rigg::Ansikte, kritan::rigg::Pose) {
        let l = &self.rigg;
        let (mut f, mut p) = ror::bas(l, t as f64);
        let k = Self::k_ga(t);
        if t > GA.0 { figur::ga(&mut f, &mut p, (figur::TAKT * (t - GA.0) as f64).max(0.), k as f64); }
        // innan hon går: tittar mot kameran när den kommer ner; i trycket: nyfiken, tittar upp mot berget
        let nyf = mj((t - TRYCK.0 - 0.3) / 0.5) * (1. - mj((t - KLIPP_FOT + 0.2) / 0.3));
        f = ror::uttryck(l, &f, "nyfiken", nyf as f64);
        f.titt[0] += 12. * nyf as f64; f.titt[1] -= 10. * nyf as f64;
        // utsikten: glad, tittar mot berget
        let ut = mj((t - UT.0) / 0.6);
        if ut > 0. { f = ror::uttryck(l, &f, "glad", ut as f64); f.titt[0] += 10. * ut as f64; f.titt[1] -= 8. * ut as f64; }
        (l.rena_ogon(&f, t as f64), p)
    }

    fn bild<'a>(&'a self, t: f32, frame: &mut Frame, ctx: &FFramesContext<'a, '_>) -> (fframes::media::ImageData<'static>, Svgr<'a>, Svgr<'a>) {
        let mut s = self.v.scen.clone();
        let v = &self.v;
        let c = self.kam(t);
        let kamera = Camera::perspective(c.fov).position(c.pos).look_at(c.mal).clip(0.03, 260.);
        // molnen och puffen: nästan stilla
        for (i, &(id, p)) in v.moln.iter().enumerate() { s[id].position = p + vec3(0.6 * (t * 0.02 + i as f32).sin(), 0., 0.); }
        { let (id, p) = v.puff; let k = 1. + 0.06 * (t * 0.5).sin(); s[id].position = p + vec3(0.15 * (t * 0.15).sin(), 0.1 * (t * 0.3).sin(), 0.); s[id].scale = Vec3::splat(k); }
        // förgrundsbladen och bladen i "genom bladen" gungar svagt; porten viker undan
        let port_k = gl((t - BLAD.0 - 0.25) / (BLAD.1 - BLAD.0 - 0.6));
        for (i, &id) in v.port.iter().enumerate() {
            let sg = if i == 0 { 1. } else { -1. };
            // när kameran åker ut mot utsikten sjunker dörrarna ner under marken, så att stjälkarna inte drar förbi framför henne
            s[id].visible = t >= KLIPP_BLAD && t < UT.1;
            s[id].position.y = -0.6 * mj((t - UT.0) / 0.5);
            s[id].rotation = Quat::from_rotation_y(sg * (82f32).to_radians() * port_k + 0.02 * (t * 1.3 + i as f32).sin());
        }
        // kartan: korten fälls ner bakåt (de bortre först), skuggorna tonas bort, papperet tonas fram
        let fall = |z: f32| mj((t - FALL.0 - (-z * 0.12).clamp(0., 0.5)) / (FALL.1 - FALL.0 - 0.5));
        for k in &v.fallbara {
            let f = fall(k.z);
            s[k.id].rotation = Quat::from_rotation_x(-PI / 2. * f * 0.985);
            if let Some(sk) = k.skugga { if let Some(m) = s[sk].material_mut() { m.opacity = 1. - f; } }
        }
        if let Some(m) = s[v.karta].material_mut() { m.opacity = mj((t - KARTA.0) / (KARTA.1 - KARTA.0)); }
        s[v.karta].visible = t > KARTA.0;
        // lila dinon: går, står; kortet med kontaktskuggan
        let xd = self.xd(t);
        let fd = fall(0.);
        let dpos = vec3(xd, 0.002, 0.);
        s[v.disa.fram].position = dpos;
        s[v.disa.fram].rotation = Quat::from_rotation_x(-PI / 2. * fd * 0.985);
        s[v.disa_skugga].position = vec3(xd, 0.002, 0.012);
        if let Some(m) = s[v.disa_skugga].material_mut() { m.opacity = 1. - fd; }
        let fwd = (c.mal - c.pos).normalize();
        let dd = (dpos + vec3(0., (HOJD / 2.) as f32, 0.) - c.pos).dot(fwd).max(0.05) as f64;
        let px = HEIGHT as f64 / 2. / (dd * (c.fov.to_radians() as f64 / 2.).tan()) * ENHET;
        let (f, p) = self.disa_fp(t);
        let tom = |_: disa::Plats| Svgr::empty();
        let svg = disa::rita(ctx, &f, &p, px.min(3.), t as f64, &Tillagg { lagg: &tom, byt_ben: [false, false] });
        v.disa.satt(&mut s, ctx, svg, "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0", 1.);
        // mamma långhals: syns från kranen (hon står där hela tiden, utanför bild innan)
        let ml = Self::mamma_lage(t);
        let fm = fall(MAMMA.1);
        s[v.mamma.fram].rotation = Quat::from_rotation_x(-PI / 2. * fm * 0.985);
        for &sk in &v.mamma_skugga { if let Some(m) = s[sk].material_mut() { m.opacity = 1. - fm; } }
        { let h = (ml.lyft / 0.07) as f32; if let Some(m) = s[v.mamma_skugga[0]].material_mut() { m.opacity *= 1. - 0.4 * h; } }
        if t > KLIPP_FOT - 0.5 { v.mamma.satt(&mut s, ctx, mamma::rita(&ml), "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0", 1.); }
        else { s[v.mamma.fram].visible = false; for &sk in &v.mamma_skugga { s[sk].visible = false; } }
        // märket: platt klistermärke som växer, vänder sig som ett kort och är ett 3D-ägg när det landar på kartan
        let mp = self.karta + vec3(0.42, 0., -0.05);
        let (pop, vand, ner) = (MARKE, MARKE + 0.7, MARKE + 1.35);
        let hojd = 0.32 * (1. - studs((t - ner) / 0.75).min(1.0).max(0.)) ;
        let vinkel = PI * gl((t - vand) / 0.6) + PI * 0.5 * gl((t - ner) / 0.9);
        let lagd = Quat::from_rotation_z(vinkel) * Quat::from_rotation_x(-PI / 2.);
        let skala = studs((t - pop) / 0.4) * (1. + 0.12 * gl((t - pop - 0.3) / 0.4));
        let tre_d = vinkel >= PI * 0.5;
        s[v.aggkort].visible = t >= pop && !tre_d;
        s[v.aggkort].position = mp + vec3(0., varld::AGG_R + hojd, 0.); s[v.aggkort].rotation = lagd; s[v.aggkort].scale = Vec3::splat(skala.max(0.001));
        s[v.agg3d].visible = tre_d;
        s[v.agg3d].position = mp + vec3(0., varld::AGG_R * skala + hojd, 0.); s[v.agg3d].rotation = lagd; s[v.agg3d].scale = Vec3::splat(skala);
        s[v.aggskugga].visible = t >= pop;
        s[v.aggskugga].position = mp + vec3(0., 0.0025, 0.);
        if let Some(m) = s[v.aggskugga].material_mut() { m.opacity = (1. - hojd / 0.32) * mj((t - pop) / 0.3); }
        // skärpedjupet: skarpt på det kameran tittar på (henne, mammas fot och ansikte, kartan), förgrunden och fjärran mjuka
        let dist = (c.skarp - c.pos).dot(fwd).max(0.05);
        let kamera = kamera.bokeh(dist, c.ap * 1.8, c.mb * 1.5);
        if let Ok(d) = std::env::var("DOLJ") { for n in d.split(',') { if let Some(id) = s.find(n) { s[id].visible = false; } } }
        let img = self.renderer.render(&s, &kamera);
        // överlägget i bilden: titeln i himlen och vägen på kartan
        let titel = self.titel(t, &kamera, frame, ctx);
        let vag = self.vagen(t, &kamera);
        (img, titel, vag)
    }

    /// titeln bokstav för bokstav i himlen, en färg, vit kant, mitt i bild; den åker ut uppåt när kameran går ner
    fn titel<'a>(&self, t: f32, kam: &Camera, frame: &mut Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if t > NER.1 { return Svgr::empty(); }
        let [cx, cy] = bild::skarm(kam, TITEL);
        if cy < -300. { return Svgr::empty(); }
        let font = FontQuery { family: FONT, size: 150, weight: 700, ..Default::default() };
        let hel = frame.text_width(ctx, font, TITELTEXT).unwrap_or(1300) as f64;
        let mut ut = vec![];
        for (i, (b, ch)) in TITELTEXT.char_indices().enumerate() {
            let x0 = frame.text_width(ctx, font, &TITELTEXT[..b]).unwrap_or(0) as f64;
            let w = frame.text_width(ctx, font, &TITELTEXT[..b + ch.len_utf8()]).unwrap_or(0) as f64 - x0;
            let k = studs(((t - 0.5 - 0.07 * i as f32) / 0.32).max(0.)) as f64;
            let ut_k = mj((t - NER.0) / 0.9) as f64;
            if k <= 0.001 { continue; }
            let (lx, ly) = (cx - hel / 2. + x0 + w / 2., cy + 52.);
            let tr = format!("translate({lx:.1} {:.1}) scale({k:.3}) translate({:.1} 0)", ly - 60. * ut_k, -w / 2.);
            let s = ch.to_string();
            ut.push(fframes::svgr!(<g transform={tr} opacity={format!("{:.3}", 1. - ut_k)}>
                <text x="0" y="0" font-family={FONT} font-size="150" font-weight="700" fill="#FFFDF6" stroke="#FFFDF6" stroke-width="22" stroke-linejoin="round">{s.clone()}</text>
                <text x="0" y="0" font-family={FONT} font-size="150" font-weight="700" fill={TITELFARG}>{s}</text>
            </g>));
        }
        fframes::svgr!(<g>{ut}</g>)
    }

    /// kritans väg på kartan: runda prickar i kritbrunt som kommer en i taget nedifrån och in i ängen
    fn vagen<'a>(&self, t: f32, kam: &Camera) -> Svgr<'a> {
        if t < VAG.0 { return Svgr::empty(); }
        let n = 34;
        let k = gl((t - VAG.0) / (VAG.1 - VAG.0));
        let mut ut = vec![];
        for i in 0..n {
            let u = i as f32 / (n - 1) as f32;
            let op = ((k - u) * 12.).clamp(0., 1.);
            if op <= 0. { continue; }
            let p = spline(&self.vag, u);
            let [x, y] = bild::skarm(kam, p);
            let r = kam.pixel_size(p, 0.016, HEIGHT as f32) as f64 * (0.6 + 0.4 * op as f64);
            ut.push(fframes::svgr!(<circle cx={format!("{x:.1}")} cy={format!("{y:.1}")} r={format!("{r:.1}")} fill="#7A4E2E" opacity={format!("{:.2}", 0.92 * op)} />));
        }
        fframes::svgr!(<g>{ut}</g>)
    }
}

/// ramen: papperet, 3D-bilden, titeln och vägen, papperskornet över allt och en grå vinjett (0,13, högst 0,14)
fn ram<'a>(b: &fframes::media::ImageData<'static>, titel: Svgr<'a>, vag: Svgr<'a>) -> Svgr<'a> {
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
        <defs>
            <radialGradient id="vinjett" cx="50%" cy="48%" r="72%">
                <stop offset="55%" stop-color="rgb(38,44,52)" stop-opacity="0" />
                <stop offset="100%" stop-color="rgb(38,44,52)" stop-opacity="0.13" />
            </radialGradient>
            <filter id="korn" x="0" y="0" width="1" height="1">
                <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.2  0 0 0 0 0.16  1.6 0 0 0 -0.78" />
            </filter>
        </defs>
        <rect width="1920" height="1080" fill={std::env::var("PAPPER").unwrap_or("#E9D9C2".into())} />
        <image href={b.href()} x="0" y="0" width="1920" height="1080" />
        {vag}
        {titel}
        <rect width="1920" height="1080" filter="url(#korn)" opacity="0.22" />
        <rect width="1920" height="1080" fill="url(#vinjett)" />
    </svg>)
}

impl Default for Provet { fn default() -> Self { Self::new() } }
impl std::fmt::Debug for Provet { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Provet") } }

impl Video for Provet {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(LANGD as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, mut frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (b, titel, vag) = self.bild(frame.seconds() as f32, &mut frame, ctx);
        ram(&b, titel, vag)
    }
}
