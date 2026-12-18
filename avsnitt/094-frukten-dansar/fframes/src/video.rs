//! 094 Frukten dansar i fframes (Kritans musik, ingen bok). Världen ur data/scen.glb (exportera-scen.mjs ur scener/frukten,
//! som förlaga), allt som rör sig här, på sångens slag och ord (data/takt.json). Förlagan för rörelserna: scener/frukten/frukten.js.
//! Sången (sang.m4a, 2:57) är 14 delar à 16 slag från slag 15: 0 skålen, 1–4 en frukt var, 5 refräng (de fyra), 6–9 en frukt var,
//! 10 refräng (de fyra nya), 11 alla på rad, 12 refräng (alla), 13 hem i skålen.
//! Världen exporteras om (data/scen.glb och data/bilder/, inte i git) när scener/frukten/frukten.js ändras:
//!   node produktion/fframes-bok/exportera-scen.mjs avsnitt/094-frukten-dansar/scener/frukten avsnitt/094-frukten-dansar/fframes/data --t 0
//! Rendera (härifrån): bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../scener/frukten/frukten.mp4
//!   och cargo run --release -- audio render -o ../scener/frukten/frukten-effekter.wav
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, kritiris, skarm};
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use kritan::varld::Varld;
use std::f32::consts::PI;
use std::sync::Arc;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
/// index.html: canvas-filtret saturate(1.14) contrast(1.06). ponytail: ingen passad PBR-matris för dagsljuset än (passa.py)
const GRADERING: &str = "1.1768 -0.1061 -0.0107 0 -0.03  -0.0316 1.1023 -0.0107 0 -0.03  -0.0316 -0.1061 1.1977 0 -0.03  0 0 0 1 0";
/// frukterna: banan, äpple, apelsin, druvor, vattenmelon, päron, ananas, jordgubbe. Höjd på tonbotten och bottnens ton (frukten.js FRUKT)
const H: [f32; 8] = [0.6, 0.55, 0.5, 0.66, 0.72, 0.58, 0.8, 0.4];   // melonen jättestor, jordgubben pytteliten (granskningen 2026-12-18)
const TON: [&str; 8] = ["#FFF3C4", "#F8C0B6", "#FBCB98", "#DCCAF3", "#C2E9CF", "#E3F1B2", "#F9D49C", "#F9C9DC"];
/// delen där frukt i dansar ensam
const SOLO: [usize; 8] = [1, 2, 3, 4, 6, 7, 8, 9];
const HEM: usize = 13;

fn mjuk(k: f32) -> f32 { let k = k.clamp(0., 1.); k * k * (3. - 2. * k) }
fn vikt(x: f32) -> f32 { (PI / 2. * (PI * x).cos()).sin() }
fn studs(k: f32) -> f32 { if k <= 0. { 0. } else if k >= 1. { 1. } else { 1. + 2.2 * (k - 1.).powi(3) + 1.2 * (k - 1.).powi(2) } }

/// sångens slag (librosa) och orden som bilden träffar
struct Takt { b: Vec<f32>, d0: f32, ord: serde_json::Value }
impl Takt {
    /// slag nr n (med bråkdel) i sekunder
    fn t(&self, n: f32) -> f32 { let i = (n.floor() as isize).clamp(0, self.b.len() as isize - 2) as usize; self.b[i] + (n - i as f32) * (self.b[i + 1] - self.b[i]) }
    /// vilket slag vi är på vid s
    fn slag(&self, s: f32) -> f32 { let i = self.b.iter().rposition(|&a| a <= s).unwrap_or(0).min(self.b.len() - 2); i as f32 + (s - self.b[i]) / (self.b[i + 1] - self.b[i]) }
    /// första slaget i del k
    fn d(&self, k: usize) -> f32 { self.d0 + 16. * k as f32 }
    fn o(&self, n: &str) -> f32 { self.ord[n].as_f64().unwrap_or_else(|| panic!("takt.json ord.{n}")) as f32 }
    fn refr(&self, j: usize, n: &str) -> f32 { self.ord["refr"][j][n].as_f64().unwrap() as f32 }
}

/// en vy som frukten.js V(): kameran d bort, vinkeln v°, dy över målet (x, y, 0)
#[derive(Clone, Copy)]
struct V { x: f32, y: f32, d: f32, v: f32, dy: f32 }
const fn vy(x: f32, y: f32, d: f32, v: f32, dy: f32) -> V { V { x, y, d, v, dy } }
const HIMMEL: V = vy(0., 2.25, 1.75, 0., -0.05);
// högre vinkel mot skålen (Sanna 2026-12-18, 0:17: "can angle be a bit higher")
const KORG: V = vy(0., 0.2, 1.5, -3., 0.4);
const KORGN: V = vy(0., 0.32, 1.4, 3., 0.26);
// tonbottnarna: dansgruppen flyttas ner till y = 0 när den syns (frukten.js hade den 5 upp)
const GRUPP: V = vy(0., 0.24, 2.35, -5., 0.18);
// raden: x per frukt efter bredden (melonen bred, jordgubben smal), k 0,5
const RADX: [f32; 8] = [-1.22, -0.87, -0.57, -0.27, 0.08, 0.44, 0.73, 1.02];
const RADK: f32 = 0.5;
// de roliga stegen per frukt (efter texten): (steg, studsa, vicka, sträcka) som slagintervall i delen på 16 slag
type Fas = [(f32, f32); 2];
const STIL: [[Fas; 4]; 8] = [
    [[(1., 4.5), (13., 16.)], [(4.5, 7.5), (0., 0.)], [(7.5, 10.), (0., 0.)], [(10., 11.5), (0., 0.)]],   // banan
    [[(0., 0.), (0., 0.)], [(1., 10.), (13., 16.)], [(0., 0.), (0., 0.)], [(10., 11.5), (0., 0.)]],      // äpplet studsar som en boll
    [[(1., 10.), (13., 16.)], [(0., 0.), (0., 0.)], [(0., 0.), (0., 0.)], [(10., 11.5), (0., 0.)]],      // apelsinen gungar runt
    [[(4.5, 7.5), (13., 16.)], [(0., 0.), (0., 0.)], [(1., 4.5), (7.5, 10.)], [(10., 11.5), (0., 0.)]], // druvorna vickar
    [[(1., 6.), (13., 16.)], [(6., 10.), (0., 0.)], [(0., 0.), (0., 0.)], [(10., 11.5), (0., 0.)]],      // melonen tung
    [[(1., 4.5), (13., 16.)], [(4.5, 7.5), (0., 0.)], [(7.5, 10.), (0., 0.)], [(10., 11.5), (0., 0.)]], // päronet
    [[(3., 6.), (13., 16.)], [(0., 0.), (0., 0.)], [(8., 10.), (0., 0.)], [(1., 3.), (6., 8.)]],         // ananasen sträcker på sig som en kung
    [[(1., 4.5), (14., 16.)], [(4.5, 7.5), (0., 0.)], [(7.5, 11.5), (0., 0.)], [(11.5, 12.5), (0., 0.)]],// jordgubben
];
const FEST: [f32; 8] = [1., 1., 1., 1., 0.6, 1., 1., 1.2];
impl V {
    /// åkningen i en bild: vinkeln vrids dv°, avståndet och höjden krymper till k, målet flyttas dx
    fn mot(self, dv: f32, k: f32, dx: f32) -> V { V { v: self.v + dv, d: self.d * k, dy: self.dy * k, x: self.x + dx, ..self } }
    fn lerp(a: V, b: V, k: f32) -> V { let l = |p: f32, q: f32| p + (q - p) * k; V { x: l(a.x, b.x), y: l(a.y, b.y), d: l(a.d, b.d), v: l(a.v, b.v), dy: l(a.dy, b.dy) } }
    fn kamera(self) -> (Vec3, Vec3) { let a = self.v.to_radians(); (vec3(self.x + self.d * a.sin(), self.y + self.dy, self.d * a.cos()), vec3(self.x, self.y, 0.)) }
}

/// vad bilden visar
#[derive(Clone, Copy, PartialEq)]
enum Vad { Angen, Solo(usize), Grupp(usize), Rad, Alla }
/// en bild: från t0 till nästa bilds t0 åker kameran från `fran` till `till`
struct Bild { t0: f32, fran: V, till: V, vad: Vad }

struct Dans { id: NodeId, oppen: Arc<Texture>, blund: Arc<Texture> }

pub struct Frukten {
    takt: Takt,
    ljud: Vec<Ljud>,
    scen: Scene,
    renderer: Renderer,
    bilder: Vec<Bild>,
    dansgrupp: NodeId,
    botten: NodeId,
    angen: Vec<NodeId>,
    dans: Vec<Dans>,
    i_skalen: Vec<(NodeId, Vec3, Dans)>,
    /// kopiorna i skålen (två jordgubbar, ett äpple, en apelsin): följer sin tvilling ut och hem, så att skålen blir tom (granskning 2)
    extra: Vec<(NodeId, Vec3, usize)>,
    skalen: NodeId,
    moln: Vec<(NodeId, f32)>,
    blommor: Vec<NodeId>,
    bokstaver: Vec<(NodeId, f32)>,
    iris: f32,
}

impl Frukten {
    pub fn new() -> Self {
        let dir = env!("CARGO_MANIFEST_DIR");
        let data = format!("{dir}/data");
        let tj: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{data}/takt.json")).expect("data/takt.json")).unwrap();
        let takt = Takt { b: tj["slag"].as_array().unwrap().iter().map(|v| v.as_f64().unwrap() as f32).collect(), d0: tj["d0"].as_f64().unwrap() as f32, ord: tj["ord"].clone() };
        let sang = tj["sang"].as_f64().unwrap() as f32;
        let v = Varld::las(&data);
        let alla = |n: &str| -> Vec<NodeId> { (0..).map_while(|i| v.finns(&format!("{n} {i}"))).collect() };
        let dansgrupp = v.hitta("dansgrupp");
        let mut inne: Vec<NodeId> = v.scen.descendants(dansgrupp); inne.push(dansgrupp);
        let bokstaver: Vec<(NodeId, f32)> = alla("bokstav").into_iter().map(|id| (id, v.scen[id].position.y)).collect();
        let angen = v.scen.nodes().filter(|(id, n)| n.as_mesh().is_some() && !inne.contains(id) && !bokstaver.iter().any(|b| b.0 == *id)).map(|(id, _)| id).collect();
        let dans = alla("dans").into_iter().enumerate().map(|(i, id)| {
            let b = image::imageops::flip_vertical(&Varld::bild(&data, v.json["extra"][format!("dans {i} blund")].as_str().unwrap()));
            Dans { id, oppen: v.scen[id].as_mesh().unwrap().material.map.clone().unwrap(), blund: Arc::new(Texture::from_rgba8(b.width(), b.height(), b.as_raw(), true)) }
        }).collect();
        let i_skalen = alla("i skålen").into_iter().enumerate().map(|(i, id)| {
            let b = image::imageops::flip_vertical(&Varld::bild(&data, v.json["extra"][format!("skål {i} blund")].as_str().unwrap()));
            (id, v.scen[id].position, Dans { id, oppen: v.scen[id].as_mesh().unwrap().material.map.clone().unwrap(), blund: Arc::new(Texture::from_rgba8(b.width(), b.height(), b.as_raw(), true)) })
        }).collect();
        let extra = alla("extra i skålen").into_iter().zip([7usize, 7, 1, 2]).map(|(id, tv)| (id, v.scen[id].position, tv)).collect();
        let moln = alla("moln").into_iter().map(|id| (id, v.scen[id].position.x)).collect();

        // bilderna: raka klipp på slaget, en lugn åkning i varje (frukten.js KAMERA)
        let t = |n: f32| takt.t(n);
        // snabbare intro (Sanna 2026-12-18, 0:05): titeln direkt, ner till skålen efter 2,4 s, sedan närmare på första slaget
        let mut bilder = vec![Bild { t0: 0., fran: HIMMEL, till: HIMMEL.mot(0., 0.97, 0.), vad: Vad::Angen },
            Bild { t0: 2.4, fran: HIMMEL, till: KORG, vad: Vad::Angen },
            Bild { t0: 4.4, fran: KORG, till: KORG.mot(-8., 0.9, 0.), vad: Vad::Angen },
            Bild { t0: t(takt.d(0)), fran: KORGN.mot(8., 1., 0.), till: KORGN.mot(-4., 0.88, 0.), vad: Vad::Angen }];
        for (i, &k) in SOLO.iter().enumerate() {
            let d = takt.d(k);
            { bilder.push(Bild { t0: t(d - 3.), fran: KORGN, till: KORGN.mot(-10., 0.9, 0.), vad: Vad::Angen }); }
            // fler kamerarörelser (Sanna 2026-12-18): tre bilder per frukt, klipp på slaget: båge, låg närbild som åker in, högre båge över det stora hoppet
            let r = if k % 2 == 1 { 1. } else { -1. };
            let sk = |v: V| V { y: v.y * H[i] / 0.57, d: v.d * (0.2 + 0.8 * H[i] / 0.57), ..v };   // melonen större, jordgubben mindre i bild
            let s = sk(vy(0., 0.3, 1.8, -6. * r, 0.17));
            bilder.push(Bild { t0: t(d), fran: s, till: s.mot(14. * r, 0.88, 0.), vad: Vad::Solo(i) });
            let n = sk(vy(0., 0.3, 1.45, 10. * r, 0.02));
            bilder.push(Bild { t0: t(d + 6.), fran: n, till: n.mot(-8. * r, 0.82, 0.), vad: Vad::Solo(i) });
            // bilden över det stora hoppet börjar på d+10, hoppet landar på d+12 (jordgubben på "jättehopp") så att landningen syns före klippet (granskningen)
            let h = sk(vy(0., 0.32, 2.1, -16. * r, 0.42));
            bilder.push(Bild { t0: t(d + 10.), fran: h, till: h.mot(26. * r, 0.92, 0.), vad: Vad::Solo(i) });
        }
        for (k, g) in [(5, 0), (10, 1)] { let r = if g == 0 { 1. } else { -1. };
            bilder.push(Bild { t0: t(takt.d(k) - 2.), fran: GRUPP, till: GRUPP.mot(14. * r, 0.88, 0.), vad: Vad::Grupp(g) });
            let a = vy(-0.4 * r, 0.24, 1.7, 12. * r, 0.06);   // låg åkning längs de fyra
            bilder.push(Bild { t0: t(takt.d(k) + 8.), fran: a, till: vy(0.4 * r, 0.24, 1.7, -12. * r, 0.06), vad: Vad::Grupp(g) }); }
        // raden (granskningen): en låg åkning längs raden till "stora", sedan hela raden nära nog att se storlekarna, närbild på "upp på tå"
        bilder.push(Bild { t0: t(takt.d(11) - 1.), fran: vy(-0.5, 0.2, 1.9, 10., 0.1), till: vy(0.5, 0.2, 1.9, -10., 0.1), vad: Vad::Rad });
        let stora = t(takt.slag(takt.o("stora")).floor());
        bilder.push(Bild { t0: stora, fran: vy(-0.1, 0.18, 2.65, -4., 0.04), till: vy(-0.1, 0.18, 2.55, 4., 0.04), vad: Vad::Rad });
        let ta = t(takt.slag(takt.o("upp_pa_ta")).floor());
        bilder.push(Bild { t0: ta, fran: vy(0.5, 0.24, 1.75, -8., 0.02), till: vy(0.5, 0.24, 1.6, 6., 0.05), vad: Vad::Rad });
        bilder.push(Bild { t0: t(takt.d(12) - 2.), fran: vy(-0.55, 0.2, 1.8, -8., 0.1), till: vy(0.1, 0.2, 1.8, 6., 0.1), vad: Vad::Alla });
        bilder.push(Bild { t0: t(takt.d(12) + 8.), fran: vy(0.5, 0.2, 1.8, 8., 0.12), till: vy(-0.1, 0.18, 2.6, -6., 0.05), vad: Vad::Alla });
        bilder.push(Bild { t0: t(takt.d(HEM)), fran: KORG, till: KORG.mot(5., 0.9, 0.), vad: Vad::Angen });
        bilder.push(Bild { t0: takt.o("kikar") - 1.6, fran: KORG.mot(5., 0.9, 0.), till: KORGN, vad: Vad::Angen });
        bilder.push(Bild { t0: takt.o("kikar") + 0.4, fran: KORGN, till: KORGN.mot(6., 0.9, 0.), vad: Vad::Angen });   // långsam push in i slutet (granskningen)
        let hej = t(takt.slag(takt.o("hej_da")).floor());   // nära på "hej då", så att det syns när ögonen sluts (granskning 2)
        bilder.push(Bild { t0: hej, fran: vy(0., 0.3, 1.1, -4., 0.18), till: vy(0., 0.3, 0.95, 4., 0.15), vad: Vad::Angen });
        bilder.sort_by(|a, b| a.t0.total_cmp(&b.t0));

        // ljudet: sången hel (som frukten.js bädden), plopp när en frukt hoppar ur skålen och när den landar hemma, fågelkvitter mycket lågt
        let f = |fil: &str| format!("assets/ljud/effekter/{fil}.m4a");
        let mut lj = vec![serde_json::json!({ "t": 0, "fil": "avsnitt/094-frukten-dansar/sang.m4a", "vol": 1.0 }),
];   // inget fågelkvitter inomhus (granskningen)
        for &k in &SOLO { lj.push(serde_json::json!({ "t": t(takt.d(k) - 2.5), "fil": f("pop/pop-1"), "vol": 0.2 })); }
        for i in 0..8 { lj.push(serde_json::json!({ "t": t(takt.d(HEM) + 2. + 0.5 * i as f32), "fil": f("pop/pop-2"), "vol": 0.18 })); }
        let ljud = ljud::las(&serde_json::Value::Array(lj).to_string(), ROT);

        Frukten { iris: sang - 3.35, ljud, renderer: bild::renderer(), bilder, dansgrupp, botten: v.hitta("botten"), angen, dans, i_skalen, extra, skalen: v.hitta("skålen"), moln,
            blommor: alla("blomma"), bokstaver, scen: v.scen, takt }
    }

    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "frukten094") }

    /// frukt i dansar (frukten.js dansa): från fot till fot över två slag, landningen på varje slag, tyngre på taktens ettor och treor.
    /// `hopp`: stora hopp, `skutt`: små, båda som slaget där frukten landar. `strack`: 0–1, upp på tå
    /// `fest`: 0–1, de roliga stegen över varje del på 16 slag (Sanna 2026-12-18, 0:37: "much more fun dancing"):
    /// sidosteg med lutning (slag 1–5), studs på varje slag (5–8), vicka hit och dit (8–12), sträcka på sig före det stora hoppet (12–14)
    fn dansa(&self, s: &mut Scene, i: usize, t: f32, x: f32, k: f32, hopp: &[f32], skutt: &[f32], strack: f32, fest: f32) {
        let tk = &self.takt; let xb = tk.slag(t); let u = xb.rem_euclid(1.); let n = xb.floor() as i64;
        let bas = if n.rem_euclid(2) == 1 { 1. } else { 0.45 };
        let h = H[i];
        let (mut y, mut land, mut huk, mut stor) = (0.035 * h * (PI * u).sin().powf(1.6), (-7. * u).exp() * bas, 0f32, 0f32);
        for (&b, e) in hopp.iter().map(|b| (b, 0.42)).chain(skutt.iter().map(|b| (b, 0.26))) {
            let (a, z) = (tk.t(b - 1.), tk.t(b)); let q = (t - a) / (z - a); let full = if e > 0.3 { 1. } else { 0.5 }; let e = e * (0.5 + 0.5 * FEST[i].min(1.));
            if q > -0.7 && q < 0. { huk = huk.max((PI * (q + 0.7) / 0.7).sin() * full); }
            if (0. ..1.).contains(&q) { y = e * h * (PI * q).sin(); stor = stor.max(full); land = 0.; }
            if (1. ..1.6).contains(&q) { land = land.max(1.4 * (-6. * (q - 1.)).exp()); }
        }
        let sv = vikt(xb) * (1. - stor) * (1. - strack.min(1.));
        let p = (xb - tk.d0).rem_euclid(16.); let fas = |a: f32, b: f32| mjuk((p - a) / 0.5) * mjuk((b - p) / 0.5) * fest * (1. - stor);
        let f4 = |k: usize| STIL[i][k].iter().filter(|(a, b)| b > a).map(|&(a, b)| fas(a, b)).fold(0f32, f32::max) * FEST[i];
        let (steg, studsa, vicka, upp) = (f4(0), f4(1), f4(2), f4(3));
        let sida = (PI * xb / 2.).sin();
        let dx = 0.34 * h * k * steg * sida;
        let vick = if n.rem_euclid(2) == 0 { 1. } else { -1. } * (1. - (-8. * u).exp());
        y += 0.22 * h * studsa * (PI * u).sin().powf(0.8) + 0.06 * h * upp * (PI * u).sin() + 0.05 * h * strack;   // upp på tå lyfter också
        let rot = -0.07 * sv - 0.24 * steg * (PI * xb / 2.).cos() + 0.32 * vicka * vick;
        let st = 0.16 * upp;
        let d = &self.dans[i]; let n_ = &mut s[d.id];
        n_.visible = true;
        n_.position = vec3(x + 0.022 * h * sv + dx, y, 0.);
        n_.rotation = Quat::from_rotation_z(rot);
        let tryck = 0.14 * studsa * (-7. * u).exp() + 0.06 * vicka * (-7. * u).exp();
        n_.scale = vec3(k * (1. + 0.05 * land + 0.06 * huk - 0.05 * strack + tryck - 0.5 * st), k * (1. - 0.06 * land - 0.09 * huk + 0.04 * stor + 0.14 * strack - tryck + st), k);
        let blunda = stor > 0.3 || (t + 1.7 * i as f32).rem_euclid(3.9) < 0.13;   // blinkar ibland, blundar glatt i hoppen
        if let Some(m) = s[d.id].material_mut() { let b = if blunda { &d.blund } else { &d.oppen }; m.map = Some(b.clone()); m.emissive_map = Some(b.clone()); }
    }

    fn rendera<'a>(&'a self, t: f32) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let tk = &self.takt; let sl = tk.slag(t);
        let mut s = self.scen.clone();

        // kameran
        let i = self.bilder.iter().rposition(|b| b.t0 <= t).unwrap_or(0); let b = &self.bilder[i];
        let t1 = self.bilder.get(i + 1).map_or(b.t0 + 12., |n| n.t0);
        let glid = if b.fran.d != b.till.d && (t1 - b.t0) < 4. { mjuk((t - b.t0) / (t1 - b.t0)) } else { (t - b.t0) / (t1 - b.t0) };
        let (pos, mal) = V::lerp(b.fran, b.till, mjuk(glid)).kamera();
        let kamera = Camera::perspective(30.).position(pos).look_at(mal).clip(0.05, 40.);

        let pa_botten = b.vad != Vad::Angen;
        for &id in &self.angen { s[id].visible = !pa_botten; }
        s[self.dansgrupp].visible = pa_botten; s[self.dansgrupp].position.y = 0.;
        for d in &self.dans { s[d.id].visible = false; }

        // ängen: molnen står nästan still i bild, blommorna vajar, skålen gungar på slaget, titeln ett ord i taget
        if !pa_botten {
            let dr = (mal - pos).normalize(); let hdx = 0.85 * (pos.x + dr.x * (-2.28 - pos.z) / dr.z);
            for &(id, x) in &self.moln { s[id].position.x = x + hdx; }
            for (j, &id) in self.blommor.iter().enumerate() { s[id].rotation = Quat::from_rotation_z(0.035 * (PI * (sl / 2. + j as f32 * 0.13)).sin()); }
            // skålen står still (0:14: "remove the twitching of bowl")
        }
        for &(id, y0) in &self.bokstaver {
            let j = self.bokstaver.iter().position(|b| b.0 == id).unwrap() as f32;
            let e = if t < 4.4 { studs((t - if j < 7. { 0.25 } else { 0.75 } - 0.035 * (j % 7.)) / 0.3) } else { 0. };   // båda orden inom 1 s (0:05: "text should show quicker")
            s[id].visible = e > 0.01 && !pa_botten;
            s[id].position.y = y0 + 0.007 * (PI * (sl - 0.18 * j)).sin();
            s[id].rotation = Quat::from_rotation_z(0.03 * (PI * (sl / 2. - 0.2 * j)).sin());
            s[id].scale = Vec3::splat(e.max(0.01));
        }

        // frukterna i skålen: hoppar upp ur skålen 2,5 slag före sin del, stannar i luften och flyger sedan upp ur bild (0:18: "more clear one fruit goes up"); faller hem en i taget på halvslagen i del 13, den sista kikar upp
        let dh = tk.d(HEM);
        let hej = tk.o("hej_da");
        for (j, (id, p0, dn)) in self.i_skalen.iter().enumerate() { let (id, p0) = (*id, *p0);
            let d = tk.d(SOLO[j]); let (a, b1, b2, z) = (tk.t(d - 2.5), tk.t(d - 2.), tk.t(d - 0.75), tk.t(d)); let (ha, hz) = (tk.t(dh + 1. + 0.5 * j as f32), tk.t(dh + 2. + 0.5 * j as f32));
            let mut p = p0 + vec3(0., 0.006 * (PI * (sl / 2. + j as f32 * 0.4)).sin(), 0.);
            let mut sk = 1.;
            let synlig = if t < a || t >= hz { true } else if t < z {
                let upp = 0.17 * studs((t - a) / (b1 - a)); sk = 1. + 0.15 * mjuk((t - a) / (b1 - a));   // upp över de andra (inte fram: då går den genom skålens kant), lite större
                p.y += upp + if t < b2 { 0.02 * (PI * (sl - d)).sin().abs() } else { 1.3 * ((t - b2) / (z - b2)).powi(2) }; true }
                else if t >= ha { let q = (t - ha) / (hz - ha); p.y += 0.8 * (1. - q * q); true } else { false };
            if j == 7 { let k = tk.o("kikar"); p.y += 0.06 * mjuk((t - k) / 0.35) * mjuk((k + 2.2 - t) / 0.4); }
            // introt: en frukt i taget kikar upp på varannat slag (granskningen)
            if t > 4.4 && t < tk.t(tk.d(1) - 3.) { let h2 = sl / 2.; if (h2.floor() as i64).rem_euclid(8) == j as i64 { p.y += 0.035 * (PI * h2.rem_euclid(1.)).sin(); } }
            // hej då: alla hoppar till en i taget, sedan blundar de en i taget på slagen och vilar
            let hq = (t - hej - 0.09 * j as f32) / 0.45; if (0. ..1.).contains(&hq) { p.y += 0.05 * (PI * hq).sin(); }
            let blunda = t > tk.t(tk.slag(hej) + 3. + j as f32) || (t + 1.3 * j as f32).rem_euclid(4.1) < 0.13;
            if let Some(m) = s[id].material_mut() { let b = if blunda { &dn.blund } else { &dn.oppen }; m.map = Some(b.clone()); m.emissive_map = Some(b.clone()); }
            s[id].visible = synlig && !pa_botten; s[id].position = p; s[id].scale = Vec3::splat(sk);
            for &(eid, e0, tv) in &self.extra { if tv == j { s[eid].visible = synlig && !pa_botten; s[eid].position = e0 + (p - p0); } }
        }

        // tonbottnarna
        let ton = |j: usize| hex(TON[j]);
        let mut farg = ton(0);
        match b.vad {
            Vad::Solo(j) => { farg = ton(j); let d = tk.d(SOLO[j]);
                let hopp = if j == 7 { tk.slag(tk.o("jattehopp")) + 0.5 } else { d + 12. };
                self.dansa(&mut s, j, t, 0., 1., &[hopp], &[d + 6., d + 9.], 0., 1.);
                if t < tk.t(d + 1.) { let q = (t - tk.t(d)) / (tk.t(d + 1.) - tk.t(d)); let n = &mut s[self.dans[j].id]; n.position.y = 0.35 * (1. - q * q); n.scale = Vec3::ONE; }   // faller in uppifrån, landar på slag 2
            }
            Vad::Grupp(_) | Vad::Alla => {
                let (lista, rj, ord): (Vec<usize>, usize, [(&str, &[usize]); 4]) = match b.vad {
                    Vad::Grupp(0) => ((0..4).collect(), 0, [("gul", &[0]), ("rod", &[1]), ("tredje", &[2]), ("lila", &[3])]),
                    Vad::Grupp(_) => ((4..8).collect(), 1, [("gul", &[6]), ("rod", &[7]), ("tredje", &[4, 5]), ("lila", &[])]),
                    _ => ((0..8).collect(), 2, [("gul", &[0, 6]), ("rod", &[1, 7]), ("tredje", &[2]), ("lila", &[3])]),
                };
                // färgordet: de frukterna skuttar och bottnen tar deras ton; "upp": alla skuttar
                let upp = tk.slag(tk.refr(rj, "upp")) + 1.;
                farg = ton(lista[0]);
                for (o, vem) in &ord { let to = tk.refr(rj, o); if let (Some(&f), true) = (vem.first(), t >= to) { farg = Rgb(farg.0.lerp(ton(f).0, mjuk((t - to) / 0.35))); } }
                let alla = matches!(b.vad, Vad::Alla); let hopp = if alla { vec![tk.d(12) + 12.] } else { vec![] };
                for (j, &f) in lista.iter().enumerate() {
                    let mut sk = vec![upp];
                    for (o, vem) in &ord { if vem.contains(&f) { sk.push(tk.slag(tk.refr(rj, o)) + 0.5); } }
                    let (x, k) = if alla { (RADX[f], RADK) } else { (-0.72 + 0.48 * j as f32, 0.68) };
                    self.dansa(&mut s, f, t, x, k, &hopp, &sk, 0., if alla { 0.35 } else { 0.8 });
                }
            }
            Vad::Rad => {
                // alla på rad: ett stort hopp på "hopp", de stora skuttar på "stora", de små på "små", upp på tå
                // granskningen: de stora växer och hoppar på "stora", de små hukar sig på "små", alla sträcker på sig på "upp på tå"; bottnen byter mjukt på orden
                let (os, om, ot) = (tk.o("stora"), tk.o("sma"), tk.o("upp_pa_ta"));
                let st = mjuk((t - ot) / 0.4) * mjuk((ot + 1.6 - t) / 0.4);
                let vara = |a: f32| mjuk((t - a + 0.1) / 0.3) * mjuk((a + 1.2 - t) / 0.3);
                for f in 0..8 {
                    let stor = [0, 4, 6].contains(&f); let liten = [1, 3, 7].contains(&f);
                    let hopp = if stor { vec![tk.slag(tk.o("stort_hopp")) + 0.5, tk.slag(os) + 0.5] } else { vec![tk.slag(tk.o("stort_hopp")) + 0.5] };
                    let k = RADK * if stor { 1. + 0.25 * vara(os) } else if liten { 1. - 0.2 * vara(om) } else { 1. };
                    self.dansa(&mut s, f, t, RADX[f], k, &hopp, &[], 2.5 * st, 0.3);
                }
                farg = ton(5);
                for (o, f) in [(os, 4), (om, 7), (ot, 6)] { if t >= o { farg = ton(f); } }   // rakt byte på ordet: en mjuk toning grön → rosa gick genom grått (granskning 2)
            }
            _ => {}
        }
        if let Some(m) = s[self.botten].material_mut() { m.color = farg; }

        // skärpan på vyns mål (djupskarpa: blur 0,0015, bländare 0,002, × NYLJUS)
        let kamera = kamera.bokeh((pos - mal).length(), 0.002 * 1.8, 0.0015 * 1.5);
        let ov: Vec<Svgr<'a>> = kritiris(t as f64, self.iris as f64, skarm(&kamera, s[self.skalen].position + vec3(0., 0.16, 0.))).into_iter().collect();
        (self.renderer.render(&s, &kamera), fframes::svgr!(<g>{ov}</g>))
    }
}

impl Default for Frukten { fn default() -> Self { Self::new() } }
impl std::fmt::Debug for Frukten { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Frukten") } }

impl Video for Frukten {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.iris + 3.35) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, _ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (bild, ov) = self.rendera(frame.seconds());
        bild::ram(&bild, GRADERING, ov)
    }
}
