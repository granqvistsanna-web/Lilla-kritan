//! 094 Frukten dansar i fframes (Kritans musik, ingen bok). Världen ur data/scen.glb (exportera-scen.mjs ur scener/frukten,
//! som förlaga), allt som rör sig här, på sångens slag och ord (data/takt.json). Förlagan för rörelserna: scener/frukten/frukten.js.
//! Sången (sang.m4a, tagning 2, 2:55) är 14 delar som börjar på slagen i takt.json `delar`: 0 skålen (32 slag), 1–4 en frukt var
//! (druvorna bara 8 slag), 5 refräng (de fyra), 6–9 en frukt var, 10 refräng (de fyra nya), 11 alla på rad, 12 refräng (alla), 13 hem i skålen.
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
/// fruktens bredd i m (bildens bredd/höjd × H), för rader med lika mellanrum och utsnitt med två frukter
const BREDD: [f32; 8] = [0.65, 0.48, 0.55, 0.55, 0.89, 0.41, 0.44, 0.34];
/// färgordet per frukt: gul, röd, orange, lila, grön. Samma ord = samma botten och samma prickar ("ananasen är också gul"), mättade (kraftiga bakgrunder)
const FARG: [usize; 8] = [0, 1, 2, 3, 4, 4, 0, 1];
const TON: [&str; 5] = ["#FFE88A", "#FFB3A6", "#FFC786", "#D9C2F7", "#B4E6BE"];
const PRICK: [&str; 5] = ["#FFCB1F", "#F0503C", "#FF8F2B", "#9461CF", "#4DB560"];
/// kompisen med samma färg, som hoppar in på "också" (päronet → melonen, ananasen → bananen, jordgubben → äpplet)
const KOMPIS: [Option<usize>; 8] = [None, None, None, None, None, Some(4), Some(0), Some(1)];
fn kompx(i: usize, p: usize) -> f32 { (BREDD[i] + BREDD[p]) / 2. + 0.08 }
/// delen där frukt i dansar ensam
const SOLO: [usize; 8] = [1, 2, 3, 4, 6, 7, 8, 9];
const HEM: usize = 13;
/// introt: skålen är tom på "Blå, blå, blå, skålen är blå", och frukt j faller ner i den och landar på slag FALL + j i del 0
/// ("Vem gömmer sig där? Frukten är här!", Sanna 2026-12-18: "can bowl be empty at start and maybe fruit fall and fill it")
const FALL: f32 = 9.;

fn mjuk(k: f32) -> f32 { let k = k.clamp(0., 1.); k * k * (3. - 2. * k) }
fn vikt(x: f32) -> f32 { (PI / 2. * (PI * x).cos()).sin() }
/// en stöt som börjar i 0, når 1 efter `a` och klingar av: landningar och tryck utan språng i en bildruta
fn stot(u: f32, a: f32) -> f32 { if u <= 0. { 0. } else { (u / a) * (1. - u / a).exp() } }
/// x för en rad frukter efter bredden: lika mellanrum, mitten i 0
fn rad(lista: &[usize], k: f32, glipa: f32) -> Vec<f32> {
    let mut x = -(lista.iter().map(|&f| BREDD[f] * k).sum::<f32>() + glipa * (lista.len() - 1) as f32) / 2.;
    lista.iter().map(|&f| { let w = BREDD[f] * k; x += w + glipa; x - glipa - w / 2. }).collect()
}
fn studs(k: f32) -> f32 { if k <= 0. { 0. } else if k >= 1. { 1. } else { 1. + 2.2 * (k - 1.).powi(3) + 1.2 * (k - 1.).powi(2) } }

/// sångens slag (librosa) och orden som bilden träffar
struct Takt { b: Vec<f32>, delar: Vec<f32>, ord: serde_json::Value }
impl Takt {
    /// slag nr n (med bråkdel) i sekunder
    fn t(&self, n: f32) -> f32 { let i = (n.floor() as isize).clamp(0, self.b.len() as isize - 2) as usize; self.b[i] + (n - i as f32) * (self.b[i + 1] - self.b[i]) }
    /// vilket slag vi är på vid s
    fn slag(&self, s: f32) -> f32 { let i = self.b.iter().rposition(|&a| a <= s).unwrap_or(0).min(self.b.len() - 2); i as f32 + (s - self.b[i]) / (self.b[i + 1] - self.b[i]) }
    /// första slaget i del k
    fn d(&self, k: usize) -> f32 { self.delar[k] }
    /// slag x av 16 i del k: delarna är skrivna för 16 slag, och druvornas vers (8 slag) går dubbelt så fort
    fn ds(&self, k: usize, x: f32) -> f32 { self.d(k) + x * self.langd(k) / 16. }
    fn langd(&self, k: usize) -> f32 { self.delar.get(k + 1).map_or(16., |n| n - self.delar[k]) }
    /// var i sin del (0–16) slag xb ligger
    fn idel(&self, xb: f32) -> f32 { match self.delar.iter().rposition(|&a| a <= xb) { Some(k) => (xb - self.d(k)) * 16. / self.langd(k), None => (xb - self.d(0)).rem_euclid(16.) } }
    fn o(&self, n: &str) -> f32 { self.ord[n].as_f64().unwrap_or_else(|| panic!("takt.json ord.{n}")) as f32 }
    fn refr(&self, j: usize, n: &str) -> f32 { self.ord["refr"][j][n].as_f64().unwrap() as f32 }
    /// färgord n (0–2) i frukt j:s vers, och det fjärde ("bananen är gul")
    fn farg(&self, j: usize, n: usize) -> f32 { self.ord["farg"][j][n].as_f64().unwrap() as f32 }
    fn ar(&self, j: usize) -> f32 { self.ord["ar"][j].as_f64().unwrap() as f32 }
    /// slaget där frukt j landar efter sitt stora hopp: slag 12 i versen (11 i druvornas korta vers, innan refrängens bild), jordgubben på "jättehopp"
    fn solohopp(&self, j: usize) -> f32 { let k = SOLO[j]; if j == 7 { self.slag(self.o("jattehopp")) + 0.5 } else { self.ds(k, if self.langd(k) < 16. { 11. } else { 12. }) } }
}

/// en vy som frukten.js V(): kameran d bort, vinkeln v°, dy över målet (x, y, 0)
#[derive(Clone, Copy)]
struct V { x: f32, y: f32, d: f32, v: f32, dy: f32 }
const fn vy(x: f32, y: f32, d: f32, v: f32, dy: f32) -> V { V { x, y, d, v, dy } }
const HIMMEL: V = vy(0., 2.25, 1.75, 0., -0.05);
// högre vinkel mot skålen (Sanna 2026-12-18, 0:17: "can angle be a bit higher")
// skålen från Sculta står på fot och är 0,10 högre (2026-12-18): alla skålvyer 0,10 upp
const KORG: V = vy(0., 0.3, 1.5, -3., 0.4);
const KORGN: V = vy(0., 0.42, 1.4, 3., 0.26);
// högt, ner i skålen: alla frukterna gungar i takt på "Hör musiken? Är du med?"
const KORGH: V = vy(0., 0.37, 1.4, 0., 0.5);
// tonbottnarna: dansgruppen flyttas ner till y = 0 när den syns (frukten.js hade den 5 upp)
const GRUPP: V = vy(0., 0.24, 2.35, -5., 0.18);
// raden: k 0,48 och 5 cm mellan, så att hela raden (2,42 m) ryms i helbilden; grupperna om fyra k 0,62
const RADK: f32 = 0.48;
const GRUPPK: f32 = 0.62;
// de roliga stegen per frukt (efter texten): (steg, studsa, vicka, sträcka) som slagintervall i delen på 16 slag.
// Stegen följer bilderna (2026-12-18): A slag 1–4 (landar, visar sig), B slag 4–8 nära (på stället: vicka eller sträcka), C slag 8–10,5 det texten säger, sedan stora hoppet
type Fas = [(f32, f32); 2];
const A: (f32, f32) = (1.2, 3.8); const B: (f32, f32) = (4.3, 7.7); const C: (f32, f32) = (8.2, 10.6); const EFTER: (f32, f32) = (12.6, 16.); const INGEN: (f32, f32) = (0., 0.);
const STIL: [[Fas; 4]; 9] = [
    [[C, EFTER], [A, INGEN], [B, INGEN], [INGEN, INGEN]],   // bananen svänger loss
    [[A, EFTER], [C, INGEN], [B, INGEN], [INGEN, INGEN]],   // äpplet studsar som en boll
    [[C, EFTER], [INGEN, INGEN], [B, INGEN], [A, INGEN]],   // apelsinen gungar runt som en sol
    [[C, EFTER], [A, INGEN], [INGEN, INGEN], [B, INGEN]],   // druvorna tar en sväng
    [[EFTER, INGEN], [C, INGEN], [B, INGEN], [A, INGEN]],   // melonen jättestor och tung: hoppa med
    [[C, EFTER], [A, INGEN], [B, INGEN], [INGEN, INGEN]],   // päronet dansar jätteglatt
    [[EFTER, INGEN], [A, INGEN], [B, INGEN], [C, INGEN]],   // ananasen sträcker på sig som en kung
    [[(8.2, 11.6), (14., 16.)], [A, INGEN], [B, INGEN], [INGEN, INGEN]],   // jordgubben
    [[(0., 2.5), (8.5, 11.)], [(12.6, 15.5), INGEN], [INGEN, INGEN], [INGEN, INGEN]],   // alla ihop (refrängen): samma steg på samma slag
];
const IHOP: usize = 8;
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
/// `glid`: 0 jämnt genom hela bilden (kameran är i rörelse när klippet kommer, och stannar inte före nästa), 1 mjuk start och mjukt stopp, 2 mjukare (åkningen ner), 3 fort först
struct Bild { t0: f32, fran: V, till: V, vad: Vad, glid: u8 }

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
    /// tre prickar i fruktens färg på väggen, en per färgord ("gul, gul, gul")
    prickar: Vec<NodeId>,
    /// vit klistermärkskant bakom varje prick: gult på gul botten syntes inte (Sanna 2026-12-18: "yellow dots dont show")
    kanter: Vec<NodeId>,
    radx: Vec<f32>,
    gruppx: [Vec<f32>; 2],
    iris: f32,
}

impl Frukten {
    pub fn new() -> Self {
        let dir = env!("CARGO_MANIFEST_DIR");
        let data = format!("{dir}/data");
        let tj: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{data}/takt.json")).expect("data/takt.json")).unwrap();
        let takt = Takt { b: tj["slag"].as_array().unwrap().iter().map(|v| v.as_f64().unwrap() as f32).collect(), delar: tj["delar"].as_array().unwrap().iter().map(|v| v.as_f64().unwrap() as f32).collect(), ord: tj["ord"].clone() };
        let sang = tj["sang"].as_f64().unwrap() as f32;
        let mut v = Varld::las(&data);
        let alla = |v: &Varld, n: &str| -> Vec<NodeId> { (0..).map_while(|i| v.finns(&format!("{n} {i}"))).collect() };
        let dansgrupp = v.hitta("dansgrupp");
        let mut inne: Vec<NodeId> = v.scen.descendants(dansgrupp); inne.push(dansgrupp);
        let bokstaver: Vec<(NodeId, f32)> = alla(&v, "bokstav").into_iter().map(|id| (id, v.scen[id].position.y)).collect();
        let angen = v.scen.nodes().filter(|(id, n)| n.as_mesh().is_some() && !inne.contains(id) && !bokstaver.iter().any(|b| b.0 == *id)).map(|(id, _)| id).collect();
        let dans = alla(&v, "dans").into_iter().enumerate().map(|(i, id)| {
            let b = image::imageops::flip_vertical(&Varld::bild(&data, v.json["extra"][format!("dans {i} blund")].as_str().unwrap()));
            Dans { id, oppen: v.scen[id].as_mesh().unwrap().material.map.clone().unwrap(), blund: Arc::new(Texture::from_rgba8(b.width(), b.height(), b.as_raw(), true)) }
        }).collect();
        let i_skalen = alla(&v, "i skålen").into_iter().enumerate().map(|(i, id)| {
            let b = image::imageops::flip_vertical(&Varld::bild(&data, v.json["extra"][format!("skål {i} blund")].as_str().unwrap()));
            (id, v.scen[id].position, Dans { id, oppen: v.scen[id].as_mesh().unwrap().material.map.clone().unwrap(), blund: Arc::new(Texture::from_rgba8(b.width(), b.height(), b.as_raw(), true)) })
        }).collect();
        let extra = alla(&v, "extra i skålen").into_iter().zip([7usize, 7, 1, 2]).map(|(id, tv)| (id, v.scen[id].position, tv)).collect();
        let moln = alla(&v, "moln").into_iter().map(|id| (id, v.scen[id].position.x)).collect();
        let blommor = alla(&v, "blomma");
        // prickarna: platta skivor strax framför tonbottnens vägg (z −0,95), utan ljus och skugga
        let skiva = Arc::new(Geometry::circle(0.13, 64));
        let prickar = (0..3).map(|_| v.scen.add_to(dansgrupp, Node::mesh(skiva.clone(), Material::unlit(Rgb::WHITE)).shadows(false, false))).collect();
        let kant = Arc::new(Geometry::circle(0.13 * 1.16, 64));
        let kanter = (0..3).map(|_| v.scen.add_to(dansgrupp, Node::mesh(kant.clone(), Material::unlit(hex("#FFFDF4"))).shadows(false, false))).collect();
        let radx = rad(&[0, 1, 2, 3, 4, 5, 6, 7], RADK, 0.05);
        let gruppx = [rad(&[0, 1, 2, 3], GRUPPK, 0.1), rad(&[4, 5, 6, 7], GRUPPK, 0.1)];

        // bilderna: raka klipp på slaget, kameran glider jämnt genom varje bild (frukten.js KAMERA). Två bilder i följd skiljer sig
        // alltid tydligt i storlek och vinkel: två nästan lika utsnitt ser ut som ett hack (Sanna 2026-12-18: "some cuts and motion looks jagged")
        let t = |n: f32| takt.t(n);
        let ny = |t0: f32, fran: V, till: V, vad: Vad| Bild { t0, fran, till, vad, glid: 0 };
        let d0 = takt.d(0);
        // introt (32 slag, en bild per två rader): titeln, ner till skålen, nära på "Blå, blå, blå", högt ner i skålen på "Vem gömmer sig där?
        // Frukten är här!" (uppropet), framifrån på "Gul och röd och grön och lila" (färgerna hoppar), högt igen på "Klappa händerna, ett, två, tre"
        let mut bilder = vec![ny(0., HIMMEL, HIMMEL.mot(0., 0.97, 0.), Vad::Angen),
            Bild { glid: 2, ..ny(2.4, HIMMEL.mot(0., 0.97, 0.), KORG, Vad::Angen) },
            ny(t(d0), KORGN.mot(9., 1., 0.), KORGN.mot(-3., 0.9, 0.), Vad::Angen),
            ny(t(d0 + 8.), KORGH.mot(-7., 1., 0.), KORGH.mot(6., 0.96, 0.), Vad::Angen),
            ny(t(d0 + 16.), KORG.mot(-10., 1., 0.), KORG.mot(8., 0.92, 0.), Vad::Angen),
            ny(t(d0 + 24.), KORGH.mot(10., 0.9, 0.), KORGH.mot(-4., 0.84, 0.), Vad::Angen)];
        for (i, &k) in SOLO.iter().enumerate() {
            let (d, ds) = (takt.d(k), |x: f32| takt.ds(k, x));
            bilder.push(ny(t(d - 3.), KORGN, KORGN.mot(-10., 0.9, 0.), Vad::Angen));
            // tre bilder per frukt, klipp på radens början (slag 0, 4, 8): helbild där den landar och prickarna kommer, nära på "bananen är gul"
            // (två frukter i bild när kompisen kommer på "också"), vid båge över det texten säger och det stora hoppet (landar på slag 12)
            let r = if k % 2 == 1 { 1. } else { -1. };
            let sk = |v: V| V { y: v.y * H[i] / 0.57, d: v.d * (0.2 + 0.8 * H[i] / 0.57), ..v };   // melonen större, jordgubben mindre i bild
            let a = sk(vy(0., 0.4, 2.2, -8. * r, 0.14));
            bilder.push(ny(t(d), a, a.mot(10. * r, 0.9, 0.), Vad::Solo(i)));
            let (n, n2) = match KOMPIS[i] {
                None => { let n = sk(vy(0., 0.4, 1.6, 12. * r, 0.03)); (n, n.mot(-10. * r, 0.9, 0.)) }
                Some(p) => { let (xp, hm) = (kompx(i, p), H[i].max(H[p])); let w = BREDD[i] / 2. + xp + BREDD[p] / 2.;
                    let n = vy((xp + (BREDD[p] - BREDD[i]) / 2.) / 2., 0.5 * hm + 0.03, 1.22 * (w * 1.3 / 0.953).max(hm * 1.35 / 0.536), 10. * r, 0.03); (n, n.mot(-8. * r, 0.94, 0.)) }
            };
            bilder.push(ny(t(ds(4.)), n, n2, Vad::Solo(i)));
            let h = sk(vy(0., 0.36, 2.35, -14. * r, 0.4));
            bilder.push(ny(t(ds(8.)), h, h.mot(22. * r, 0.92, 0.), Vad::Solo(i)));
        }
        // refrängen med fyra: helbild rakt framifrån över färgorden, sedan lågt och snett längs raden (annan vinkel, inte samma utsnitt en gång till)
        for (k, g) in [(5, 0), (10, 1)] { let r = if g == 0 { 1. } else { -1. };
            bilder.push(ny(t(takt.d(k) - 2.), GRUPP.mot(-6. * r, 1., 0.), GRUPP.mot(6. * r, 0.93, 0.), Vad::Grupp(g)));
            bilder.push(ny(t(takt.d(k) + 8.), vy(0.1 * r, 0.22, 1.95, 27. * r, 0.03), vy(0., 0.22, 2.1, 15. * r, 0.05), Vad::Grupp(g))); }
        // raden (granskningen): en låg åkning längs raden till "stora", sedan hela raden så att storlekarna syns, närbild på de fyra till höger på "upp på tå"
        bilder.push(ny(t(takt.d(11) - 1.), vy(-0.45, 0.2, 1.9, 10., 0.1), vy(0.45, 0.2, 1.9, -10., 0.1), Vad::Rad));
        let stora = t(takt.slag(takt.o("stora")).floor());
        bilder.push(ny(stora, vy(0., 0.18, 2.8, -4., 0.04), vy(0., 0.18, 2.7, 4., 0.04), Vad::Rad));
        let ta = t(takt.slag(takt.o("upp_pa_ta")).floor()); let hx = (radx[4] + radx[7]) / 2.;
        bilder.push(ny(ta, vy(hx, 0.24, 1.75, -8., 0.02), vy(hx, 0.24, 1.6, 6., 0.05), Vad::Rad));
        bilder.push(ny(t(takt.d(12) - 2.), vy(-0.45, 0.2, 1.8, -8., 0.1), vy(0.2, 0.2, 1.8, 6., 0.1), Vad::Alla));
        // drar sig ut fort först, så att hela raden syns när alla gör det stora hoppet (slag 12)
        bilder.push(Bild { glid: 3, ..ny(t(takt.d(12) + 8.), vy(0.3, 0.2, 2.15, 8., 0.1), vy(0., 0.18, 2.8, -5., 0.05), Vad::Alla) });
        bilder.push(ny(t(takt.d(HEM)), KORG, KORG.mot(5., 0.9, 0.), Vad::Angen));
        bilder.push(Bild { glid: 1, ..ny(takt.o("kikar") - 1.6, KORG.mot(5., 0.9, 0.), KORGN, Vad::Angen) });
        // en enda lång, mjuk åkning in till närbilden på "hej då" (ögonen sluts), i stället för ett klipp mellan två nästan lika utsnitt
        let hej = takt.o("hej_da"); let nara = vy(0., 0.4, 1.1, -2., 0.18);
        bilder.push(Bild { glid: 1, ..ny(takt.o("kikar") + 0.4, KORGN, nara, Vad::Angen) });
        bilder.push(ny(hej + 1., nara, vy(0., 0.4, 0.98, 3., 0.16), Vad::Angen));
        bilder.sort_by(|a, b| a.t0.total_cmp(&b.t0));

        // ljudet: sången hel och starkast. Svaga effekter på handlingen: popp i uppropet och när en frukt hoppar ur skålen, en mjuk duns när den
        // landar på tonbottnen och efter det stora hoppet, plopp när de landar hemma. Inget fågelkvitter inomhus (granskningen)
        let f = |fil: &str| format!("assets/ljud/effekter/{fil}.m4a");
        let mut lj = vec![serde_json::json!({ "t": 0, "fil": "avsnitt/094-frukten-dansar/sang.m4a", "vol": 1.0 })];
        for j in 0..8 { lj.push(serde_json::json!({ "t": t(d0 + FALL + j as f32), "fil": f("pop/pop-2"), "vol": 0.18 })); }   // plopp när de landar i skålen, som hemma
        for (i, &k) in SOLO.iter().enumerate() { let d = takt.d(k);
            lj.push(serde_json::json!({ "t": t(d - 2.5), "fil": f("pop/pop-1"), "vol": 0.2 }));
            lj.push(serde_json::json!({ "t": t(takt.ds(k, 1.)), "fil": f(&format!("landa-mjuk/landa-mjuk-{}", 1 + i % 4)), "vol": 0.22 }));
            let hopp = takt.solohopp(i);
            lj.push(serde_json::json!({ "t": t(hopp), "fil": f(&format!("landa-mjuk/landa-mjuk-{}", 5 + i % 4)), "vol": 0.3 })); }
        for b in [takt.slag(takt.o("stort_hopp")) + 0.5, takt.d(12) + 12.] { lj.push(serde_json::json!({ "t": t(b), "fil": f("landa-mjuk/landa-mjuk-8"), "vol": 0.35 })); }
        for i in 0..8 { lj.push(serde_json::json!({ "t": t(takt.d(HEM) + 2. + 0.5 * i as f32), "fil": f("pop/pop-2"), "vol": 0.18 })); }
        let ljud = ljud::las(&serde_json::Value::Array(lj).to_string(), ROT);

        Frukten { iris: sang - 3.35, ljud, renderer: bild::renderer(), bilder, dansgrupp, botten: v.hitta("botten"), angen, dans, i_skalen, extra, skalen: v.hitta("skålen"), moln,
            blommor, bokstaver, prickar, kanter, radx, gruppx, scen: v.scen, takt }
    }

    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "frukten094") }

    /// frukt i dansar (frukten.js dansa): från fot till fot över två slag, landningen på varje slag, tyngre på taktens ettor och treor.
    /// `hopp`: stora hopp, `skutt`: små, båda som slaget där frukten landar. `strack`: 0–1, upp på tå
    /// `fest`: 0–1, de roliga stegen ur STIL[stil] över varje del på 16 slag (Sanna 2026-12-18, 0:37: "much more fun dancing"):
    /// sidosteg med lutning, studs på varje slag, vicka hit och dit, sträcka på sig.
    /// Allt är mjukt i varje bildruta (Sanna 2026-12-18: "motion looks jagged"): landningens tryck växer på två bildrutor (stot), vickningen
    /// är framme PÅ slaget (vikt) i stället för att snäppa tillbaka, och ett hopp tar över dansen gradvis (`ut`) i stället för att nolla den tvärt
    fn dansa(&self, s: &mut Scene, i: usize, stil: usize, t: f32, x: f32, k: f32, hopp: &[f32], skutt: &[f32], strack: f32, fest: f32) {
        let tk = &self.takt; let xb = tk.slag(t); let u = xb.rem_euclid(1.); let n = xb.floor() as i64;
        let bas = if n.rem_euclid(2) == 1 { 1. } else { 0.45 };
        let h = H[i];
        let (mut y, mut land, mut huk, mut luft, mut ut) = (0.035 * h * (PI * u).sin().powf(1.6), stot(u, 0.09) * bas, 0f32, 0f32, 0f32);
        for (&b, e) in hopp.iter().map(|b| (b, 0.42)).chain(skutt.iter().map(|b| (b, 0.26))) {
            let (a, z) = (tk.t(b - 1.), tk.t(b)); let q = (t - a) / (z - a); let full = if e > 0.3 { 1. } else { 0.5 }; let e = e * (0.5 + 0.5 * FEST[i].min(1.));
            if q > -0.7 && q < 0. { let c = (q + 0.7) / 0.7; huk = huk.max((PI * c * c).sin() * full); }   // tar sats: djupast strax före avstampet
            if (0. ..1.).contains(&q) { y = e * h * (PI * q).sin(); luft = luft.max(full * (PI * q).sin().powf(0.6)); land = 0.; }
            if (1. ..2.).contains(&q) { land = land.max(1.5 * full * stot(q - 1., 0.07)); }
            ut = ut.max(full * mjuk((q + 0.6) / 0.5) * mjuk((1.5 - q) / 0.5));
        }
        let sv = vikt(xb) * (1. - ut) * (1. - strack.min(1.));
        let p = tk.idel(xb); let fas = |a: f32, b: f32| mjuk((p - a) / 0.5) * mjuk((b - p) / 0.5) * fest * (1. - ut);
        let f4 = |k: usize| STIL[stil][k].iter().filter(|(a, b)| b > a).map(|&(a, b)| fas(a, b)).fold(0f32, f32::max) * FEST[i];
        let (steg, studsa, vicka, upp) = (f4(0), f4(1), f4(2), f4(3));
        let dx = 0.34 * h * k * steg * (PI * xb / 2.).sin();
        y += 0.22 * h * studsa * (PI * u).sin().powf(0.8) + 0.06 * h * upp * (PI * u).sin() + 0.05 * h * strack;   // upp på tå lyfter också
        let rot = -(0.07 * sv + 0.3 * vicka * vikt(xb)) - 0.24 * steg * (PI * xb / 2.).cos();
        let st = 0.16 * upp;
        let d = &self.dans[i]; let n_ = &mut s[d.id];
        n_.visible = true;
        n_.position = vec3(x + 0.022 * h * sv + dx, y, 0.);
        n_.rotation = Quat::from_rotation_z(rot);
        let tryck = (0.14 * studsa + 0.06 * vicka) * stot(u, 0.08);
        n_.scale = vec3(k * (1. + 0.06 * land + 0.07 * huk - 0.04 * luft - 0.05 * strack + tryck - 0.5 * st), k * (1. - 0.08 * land - 0.11 * huk + 0.07 * luft + 0.14 * strack - tryck + st), k);
        let blunda = luft > 0.3 || (t + 1.7 * i as f32).rem_euclid(3.9) < 0.13;   // blinkar ibland, blundar glatt i hoppen
        if let Some(m) = s[d.id].material_mut() { let b = if blunda { &d.blund } else { &d.oppen }; m.map = Some(b.clone()); m.emissive_map = Some(b.clone()); }
    }

    fn rendera<'a>(&'a self, t: f32) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let tk = &self.takt; let sl = tk.slag(t); let u = sl.rem_euclid(1.);
        let mut s = self.scen.clone();

        // kameran
        let i = self.bilder.iter().rposition(|b| b.t0 <= t).unwrap_or(0); let b = &self.bilder[i];
        let t1 = self.bilder.get(i + 1).map_or(b.t0 + 16., |n| n.t0);
        let p = ((t - b.t0) / (t1 - b.t0)).clamp(0., 1.);
        let glid = match b.glid { 0 => p, 1 => mjuk(p), 2 => mjuk(mjuk(p)), _ => 1. - (1. - p).powi(2) };
        let (pos, mal) = V::lerp(b.fran, b.till, glid).kamera();
        let kamera = Camera::perspective(30.).position(pos).look_at(mal).clip(0.05, 40.);

        let pa_botten = b.vad != Vad::Angen;
        for &id in &self.angen { s[id].visible = !pa_botten; }
        s[self.dansgrupp].visible = pa_botten; s[self.dansgrupp].position.y = 0.;
        for d in &self.dans { s[d.id].visible = false; }
        for &id in self.prickar.iter().chain(&self.kanter) { s[id].visible = false; }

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
        let (d0, dh) = (tk.d(0), tk.d(HEM));
        let hej = tk.o("hej_da");
        // alla gungar lite i takt i skålen (skålen själv står still), mer på "ingen frukt vill sitta stilla" och "frukten dansar, kom och se"
        // (slag 20–24 och 28–32 i del 0), och stilla när de somnar
        let mer = |a: f32, b: f32| mjuk((sl - d0 - a) / 0.5) * mjuk((d0 + b - sl) / 0.5);
        let gung = (0.02 + 0.05 * (mer(20., 24.) + mer(28., 32.))) * mjuk((t - 4.4) / 1.) * (1. - mjuk((t - hej) / 2.));
        // outrot (2:51, "polish outro"): musiken spelar för fullt till ca 2:52 efter "hej då", så de stod helt stilla i 12 s.
        // Nu gungar de sömnigt på vartannat slag och andas, alla i samma fas, och lugnar sig när kritringen kommer
        let somn = mjuk((t - hej - 2.) / 1.5) * (1. - mjuk((t - self.iris - 1.) / 1.2));
        let vagga = 0.045 * somn * (PI * sl / 2.).sin();
        let andas = 1. + 0.018 * somn * (PI * sl / 2.).cos().abs();
        for (j, (id, p0, dn)) in self.i_skalen.iter().enumerate() { let (id, p0) = (*id, *p0);
            let d = tk.d(SOLO[j]); let (a, b1, b2, z) = (tk.t(d - 2.5), tk.t(d - 2.), tk.t(d - 0.75), tk.t(d)); let (ha, hz) = (tk.t(dh + 1. + 0.5 * j as f32), tk.t(dh + 2. + 0.5 * j as f32));
            let mut p = p0 + vec3(0., 0.004 * gung / 0.02 * (PI * u).sin(), 0.);
            let (mut sx, mut sy) = (1f32, 1f32);
            // ett litet hopp på stället (landar på slag b): sträckt i luften, platt en kort stund i landningen. Kortet står på sin underkant, så inget går genom skålen
            // ger (dy, dsx, dsy), som läggs på efteråt
            let hopp = |b: f32, hojd: f32, langd: f32| -> (f32, f32, f32) { let q = (sl - (b - langd)) / langd;
                if (0. ..1.).contains(&q) { let v = (PI * q).sin(); (hojd * v, -0.05 * v, 0.08 * v) }
                else if q >= 1. { let v = stot((q - 1.) * langd, 0.09); (0., 0.06 * v, -0.08 * v) } else { (0., 0., 0.) } };
            let lagg = |(dy, dx, dyy): (f32, f32, f32), p: &mut Vec3, sx: &mut f32, sy: &mut f32| { p.y += dy; *sx += dx; *sy += dyy; };
            let (fa, fz) = (tk.t(d0 + FALL - 1. + j as f32), tk.t(d0 + FALL + j as f32));
            let synlig = if t < fa { false } else if t < fz { let q = (t - fa) / (fz - fa); p.y += 0.8 * (1. - q * q); true }   // faller ner i den tomma skålen
                else if t < a || t >= hz { true } else if t < z {
                let upp = 0.17 * studs((t - a) / (b1 - a)); let st = 1. + 0.15 * mjuk((t - a) / (b1 - a)); sx *= st; sy *= st;   // upp över de andra (inte fram: då går den genom skålens kant), lite större
                p.y += upp + if t < b2 { 0.02 * (PI * (sl - d)).sin().abs() } else { 1.3 * ((t - b2) / (z - b2)).powi(2) }; true }
                else if t >= ha { let q = (t - ha) / (hz - ha); p.y += 0.8 * (1. - q * q); true } else { false };
            if j == 7 { let k = tk.o("kikar"); p.y += 0.06 * mjuk((t - k) / 0.35) * mjuk((k + 2.2 - t) / 0.4); }
            if t < a {
                // introt: landar i skålen (platt en kort stund), "Gul och röd och grön och lila" frukterna i den färgen, "ett, två, tre" alla tre gånger
                lagg(hopp(d0 + FALL + j as f32, 0., 1.), &mut p, &mut sx, &mut sy);
                for (n, vem) in [&[0usize, 6][..], &[1, 7], &[4, 5], &[3]].iter().enumerate() {
                    if vem.contains(&j) { lagg(hopp(tk.slag(tk.ord["intro_farg"][n].as_f64().unwrap() as f32) + 0.5, 0.07, 0.7), &mut p, &mut sx, &mut sy); } }
                for n in 0..3 { lagg(hopp(tk.slag(tk.ord["klapp"][n].as_f64().unwrap() as f32) + 0.4, 0.04, 0.45), &mut p, &mut sx, &mut sy); }
            }
            if t >= hz { lagg(hopp(dh + 2. + 0.5 * j as f32, 0., 1.), &mut p, &mut sx, &mut sy); }   // landar hemma: platt en kort stund
            // hej då: alla hoppar till en i taget, sedan blundar de en i taget på slagen och vilar
            let hq = (t - hej - 0.09 * j as f32) / 0.45; if (0. ..1.).contains(&hq) { p.y += 0.05 * (PI * hq).sin(); }
            let blunda = t > tk.t(tk.slag(hej) + 3. + j as f32) || (t + 1.3 * j as f32).rem_euclid(4.1) < 0.13;
            if let Some(m) = s[id].material_mut() { let b = if blunda { &dn.blund } else { &dn.oppen }; m.map = Some(b.clone()); m.emissive_map = Some(b.clone()); }
            let vrid = Quat::from_rotation_z(-gung * vikt(sl) - vagga); sy *= andas;
            s[id].visible = synlig && !pa_botten; s[id].position = p; s[id].scale = vec3(sx, sy, 1.); s[id].rotation = s[id].rotation * vrid;
            for &(eid, e0, tv) in &self.extra { if tv == j { s[eid].visible = synlig && !pa_botten; s[eid].position = e0 + (p - p0); s[eid].rotation = s[eid].rotation * vrid; } }
        }

        // tonbottnarna
        let ton = |j: usize| hex(TON[FARG[j]]);
        let mut farg = ton(0);
        // landningar som får dammpuffar: (tid, x, bredd, styrka)
        let mut land: Vec<(f32, f32, f32, f32)> = vec![];
        match b.vad {
            Vad::Solo(j) => { farg = ton(j); let k = SOLO[j]; let q = tk.idel(sl);
                let hopp = tk.solohopp(j);
                let ar = tk.slag(tk.ar(j)) + 0.5;   // ett glatt skutt med toppen på färgordet i "bananen är gul"
                self.dansa(&mut s, j, j, t, 0., 1., &[hopp], &[ar], 0., 1.);
                // faller in uppifrån och landar på slag 2 (andra färgordet): sträckt i fallet, platt i landningen
                { let n = &mut s[self.dans[j].id];
                    if q < 1. { n.position.y = 1.1 * (1. - q * q); n.scale = vec3(1. - 0.05 * q, 1. + 0.08 * q, 1.); }
                    else if q < 2. { let v = stot(q - 1., 0.08); n.scale.x *= 1. + 0.1 * v; n.scale.y *= 1. - 0.13 * v; } }
                land.push((tk.t(tk.ds(k, 1.)), 0., BREDD[j], H[j] / 0.57)); land.push((tk.t(hopp), 0., BREDD[j], 1.2 * H[j] / 0.57));
                // prickarna: en per färgord ("gul, gul, gul" = en, två, tre), i en båge över frukten. De pulserar ihop på "bananen är gul" och lite på varje slag
                let (pf, y0) = (hex(PRICK[FARG[j]]), 0.3 + 0.7 * H[j]);   // lågt nog, men över ananasens blad att hela prickarna syns i helbilden
                for (n, (&id, &kid)) in self.prickar.iter().zip(&self.kanter).enumerate() {
                    let e = studs((t - tk.farg(j, n)) / 0.3) * (1. + 0.16 * stot(t - tk.ar(j), 0.08) + 0.025 * stot(u, 0.1));
                    s[id].visible = e > 0.01; s[id].position = vec3(0.72 * (n as f32 - 1.), y0 + if n == 1 { 0.12 } else { 0. }, -0.93); s[id].scale = Vec3::splat(0.85 * e.max(0.01));
                    if let Some(m) = s[id].material_mut() { m.color = pf; }
                    s[kid].visible = s[id].visible; s[kid].position = s[id].position - vec3(0., 0., 0.004); s[kid].scale = s[id].scale;
                }
                // kompisen med samma färg: hoppar in från höger och landar på slag 5 ("också"), dansar samma steg bredvid och hoppar ut före klippet på slag 8
                if let (Some(k), true) = (KOMPIS[j], q > 4. && q < 8.) {
                    self.dansa(&mut s, k, j, t, kompx(j, k), 1., &[], &[ar], 0., 1.);
                    let (qi, qu) = ((q - 4.).min(1.), ((q - 7.2) / 0.8).clamp(0., 1.)); let n = &mut s[self.dans[k].id];
                    n.position.x += 1.6 * (1. - qi) + 1.8 * qu * qu; n.position.y += 0.3 * (PI * qi).sin() + 0.3 * (PI * qu).sin();
                    let v = stot(q - 5., 0.08); n.scale.x *= 1. + 0.1 * v; n.scale.y *= 1. - 0.13 * v;
                    land.push((tk.t(tk.ds(SOLO[j], 5.)), kompx(j, k), BREDD[k], 0.8 * H[k] / 0.57));
                }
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
                    let (x, k) = if alla { (self.radx[f], RADK) } else { (self.gruppx[rj][j], GRUPPK) };
                    self.dansa(&mut s, f, IHOP, t, x, k, &hopp, &sk, 0., if alla { 0.5 } else { 0.8 });
                    if alla { land.push((tk.t(tk.d(12) + 12.), x, BREDD[f] * k, 0.75 * H[f] / 0.57)); }
                }
            }
            Vad::Rad => {
                // alla på rad: ett stort hopp på "hopp", de stora skuttar på "stora", de små på "små", upp på tå
                // granskningen: de stora växer och hoppar på "stora", de små hukar sig på "små", alla sträcker på sig på "upp på tå"; bottnen byter på orden
                let (os, om, ot) = (tk.o("stora"), tk.o("sma"), tk.o("upp_pa_ta"));
                let st = mjuk((t - ot) / 0.4) * mjuk((ot + 1.6 - t) / 0.4);
                let vara = |a: f32| mjuk((t - a + 0.1) / 0.3) * mjuk((a + 1.2 - t) / 0.3);
                // stegen ihop före "stora" och efter "upp på tå" (studsar in i refrängen), stilla däremellan så att storlekarna syns
                let fest = 0.4 * (1. - mjuk((t - os + 1.) / 0.6)) + 0.5 * mjuk((t - ot - 1.6) / 0.5);
                let h0 = tk.slag(tk.o("stort_hopp")) + 0.5;
                for f in 0..8 {
                    let stor = [0, 4, 6].contains(&f); let liten = [1, 3, 7].contains(&f);
                    let hopp = if stor { vec![h0, tk.slag(os) + 0.5] } else { vec![h0] };
                    let k = RADK * if stor { 1. + 0.25 * vara(os) } else if liten { 1. - 0.2 * vara(om) } else { 1. };
                    self.dansa(&mut s, f, IHOP, t, self.radx[f], k, &hopp, &[], 2.5 * st, fest);
                    land.push((tk.t(h0), self.radx[f], BREDD[f] * k, 0.75 * H[f] / 0.57));
                }
                farg = ton(3);
                for (o, f) in [(os, 4), (om, 7), (ot, 6)] { if t >= o { farg = ton(f); } }   // rakt byte på ordet: en mjuk toning grön → rosa gick genom grått (granskning 2)
            }
            _ => {}
        }
        if let Some(m) = s[self.botten].material_mut() { m.color = farg; m.emissive = Rgb(farg.0 * 0.1); }   // svagt eget ljus: väggen blir inte smutsig i skuggan

        // skärpan på vyns mål (djupskarpa: blur 0,0015, bländare 0,002, × NYLJUS)
        let kamera = kamera.bokeh((pos - mal).length(), 0.002 * 1.8, 0.0015 * 1.5);
        let mut ov: Vec<Svgr<'a>> = vec![];
        for (t0, x, bredd, styrka) in land { puffar(&mut ov, &kamera, t, t0, x, bredd, styrka); }
        ov.extend(kritiris(t as f64, self.iris as f64, skarm(&kamera, s[self.skalen].position + vec3(0., 0.26, 0.))));
        (self.renderer.render(&s, &kamera), fframes::svgr!(<g>{ov}</g>))
    }
}

/// dammpuffar vid en landning (överlägget): två små krämvita moln som far ut åt sidorna längs golvet och tonar bort på 0,45 s. Inga gnistor
fn puffar<'a>(ut: &mut Vec<Svgr<'a>>, kamera: &Camera, t: f32, t0: f32, x: f32, bredd: f32, styrka: f32) {
    let a = ((t - t0) / 0.45) as f64; if !(0. ..1.).contains(&a) { return; }
    let ([px, py], [qx, _]) = (skarm(kamera, vec3(x, 0.01, 0.03)), skarm(kamera, vec3(x + 1., 0.01, 0.03)));
    if px < -9000. || qx < -9000. { return; }
    let (m, fram, o, st) = ((qx - px).abs(), 1. - (1. - a).powi(2), format!("{:.3}", 0.8 * (1. - a).powf(1.5)), styrka as f64);   // m: px per meter vid frukten
    for sida in [-1f64, 1.] { for (dx, dy, r) in [(0., 0., 1.), (0.05, -0.035, 0.72), (-0.045, -0.02, 0.6)] {
        let cx = format!("{:.1}", px + sida * (bredd as f64 * 0.42 + (0.17 * fram + dx) * st) * m);
        let cy = format!("{:.1}", py + (dy * st - 0.035 * fram) * m);
        let rr = format!("{:.1}", (0.028 + 0.03 * fram) * r * st * m);
        ut.push(fframes::svgr!(<circle cx={cx} cy={cy} r={rr} fill="#FFFDF4" opacity={o.clone()} />));
    } }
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
