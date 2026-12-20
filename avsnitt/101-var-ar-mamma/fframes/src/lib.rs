//! 101 Var är mamma? utkast 4 i 3D (2026-12-20, Sanna: "recreate 101 with 3d characters", "Yes, port the story").
//! Manus 2 rad för rad med 3D-dinorna i den rena ängen. Tiderna är utkast 3:s (src/rader.rs ur ../storyboard/rader-2.mjs,
//! forbered.mjs), så ljudet tas rakt ur utkast 3:s mix (README). Receptet som familjescenen och Mat i trädet (format/3d-dinor.md):
//! texturen olyst, en vit ljusmask genom #toon, ett konturskal per figur (spökskelett, konturdjup), 2D-ansiktet ovanpå, maskat
//! av sin egen figur i ID-bilden. Sakerna (trädet, stenarna) i 2D-stil: olyst färg × kritkorn, ljuset i toonband ur sakmasken.
//! Ormbunkarna är platta kort (urklipp med alfagräns, vendrade 3D:n) bakom dinorna, aldrig i förgrunden (Sanna 20/12: "less grass fg").
//! Kameran står still och vrider sig och zoomar (pan, tilt, fov): då ligger ängens bild exakt rätt på alla djup, och bakgrunden ritas
//! med samma vridning (bild_matris). Svag line boil (2,5 px, 6 gånger/s).
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde_json::Value;
use std::collections::HashMap;
use std::f64::consts::{PI, TAU};

include!("delat.rs");
include!("rader.rs");

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;
const PAPPER: &str = "#F6EFE4";
const KONTUR_TJOCK: f32 = 0.011;
/// hur långt skalet skjuts bort från kameran (m per skala 1); mamman i three.js: 3 cm
const KONTURDJUP: f32 = 0.03;
/// kameran: står still åt −x och tittar mot +x (+z är höger i bild). Grundvyn är matchad mot ängens bild: horisonten på bildrad
/// HORISONT, fov 30. Alla vyer är samma kamera vriden och zoomad
const HORISONT: f32 = 622.;
const KAM_POS: [f32; 3] = [-12.2, 2.42, 0.];
const KAM_MAL: [f32; 3] = [-12.2 + 20., 2.42 + 20. * (HORISONT - 540.) / 2015., 0.];
const KAM_FOV: f64 = 30.;
/// ängsgolvets skugga: grön, inte grå
const SKUGGA: &str = "#3E7A5C";

const MAMMA: usize = 0;
const TRI: usize = 1;
const DINO: usize = 2;
const BLA: usize = 3;
const GUL: usize = 4;

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
/// en båge 0 → 1 → 0 under d s från t0
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (PI * x).sin() } else { 0. } }
/// ett lugnt hopp, 0,55 s, höjd h
fn hopp(t: f64, t0: f64, h: f64) -> f64 { let x = (t - t0) / 0.55; if (0. ..1.).contains(&x) { 4. * h * x * (1. - x) } else { 0. } }
/// tuggar: munnen öppnas och stängs 2,2 gånger/s
fn tugg(t: f64, a: f64, b: f64) -> f64 { 0.25 * (0.5 + 0.5 * (TAU * 2.2 * (t - a)).sin()) * fonster(t, a, b, 0.3) }
fn v3(a: &Value) -> Vec3 { vec3(a[0].as_f64().unwrap() as f32, a[1].as_f64().unwrap() as f32, a[2].as_f64().unwrap() as f32) }
fn rot(x: f64, y: f64, z: f64) -> Quat { Quat::from_rotation_y(y as f32) * Quat::from_rotation_x(x as f32) * Quat::from_rotation_z(z as f32) }
fn vinkel_runt(a: f64) -> f64 { (a + PI).rem_euclid(TAU) - PI }
/// radens start och längd (s)
fn r(id: &str) -> f64 { RADER.iter().find(|x| x.0 == id).unwrap_or_else(|| panic!("rad {id}")).1 }
/// blinkar var 4–5:e s, i egen takt per figur
fn blink(t: f64, i: usize) -> f64 {
    let p = 4.1 + 0.37 * i as f64;
    let d = ((t + 1.3 * i as f64).rem_euclid(p) - p * 0.5).abs();
    if d < 0.08 { 0.08 } else if d < 0.15 { 0.5 } else { 1. }
}

#[derive(Clone)]
struct Punkt { ben: NodeId, p: Vec3, n: Vec3, r: f64 }
#[derive(Clone, Copy)]
struct Min { oppen: f64, stor: f64, glad: f64, mun: f64, smal: f64, ledsen: f64 }

/// gången: Meshys bakade gång (bake-gang.py i figurens mapp) eller den egna IK-gången (syskonen)
enum Gang {
    /// tid: s per cykel i provsidan (?tid), fart: kroppens fart i modellens enheter/s vid den tiden (mätt med ?fotkoll),
    /// hoft: lårens sving (?hoft), ta: tåbenens (?ta), lar: lårens ben
    Bakad { json: &'static str, tid: f64, fart: f64, hoft: f64, ta: f64, lar: [&'static str; 4] },
    /// fötterna står kvar (IK med två leder i benets plan): övre led, knä, fotled, tå; vänster bak, vänster fram, höger bak, höger fram
    Ik { ben: [[&'static str; 4]; 4], steg: f64, fart: f64 },
}

struct Spec {
    glb: &'static [u8],
    ansikte: &'static str,
    tex: Option<&'static [u8]>,
    skala: f32,
    gang: Gang,
    kontur: u32,
    /// halsens ben med sin del av vridningen; det sista nickar
    hals: &'static [(&'static str, f64)],
    /// hur långt huvudet vrids som mest (rad)
    titt: f64,
    mun_ben: Option<&'static str>,
    ogon_storlek: f64,
    mun_storlek: f32, mun_farg: &'static str, kind_farg: &'static str, tunga: &'static str, mun_id: &'static str, fransar: bool,
    /// skuggan under ögonen, om den ska vara en annan än i ansikte.json (gästerna med anpassad färg)
    skugga: Option<(&'static str, f64)>,
}

const SVANS: [&str; 8] = ["tail_01", "tail1", "tail2", "tail3", "tail4", "tail_04", "tail_05", "tail_06"];
const TAR: [&str; 4] = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"];
/// hjältens bortre framben (vinkar, som "vinka" i ../../../produktion/meshy-prov/da1-dino/prov-poser)
const VINK_BEN: (&str, &str, &str) = ("frontLeg.L_01", "frontLwr.L", "frontToe.L");

// Storlekar: hjälten 1, mamman 2,57 (Mat i trädet), syskonen 0,9 (Sanna 20/12), triceratopsen 1,35 × hjältens höjd (README).
// Triceratopsens textur är en omfärgad kopia i farg/ (pastell). Familjen orörd.
const FIGURER: [Spec; 5] = [
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-mamma/mamma3-lila-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-dino/mat-i-tradet/mamma-ansikte.json"), tex: None,
        skala: 2.57,
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-mamma/dog-walk.json"), tid: 1.3, fart: 0.42, hoft: 0.7, ta: 1.0, lar: ["clavicle.L", "clavicle.R", "rearLeg.L_01", "rearLeg.R_01"] },
        kontur: 0x5E3A86, hals: &[("neck_01", 0.25), ("neck_02", 0.22), ("neck1", 0.2), ("neck2", 0.18), ("neck_05", 0.15), ("head", 0.)], titt: 1.15,
        mun_ben: None, ogon_storlek: 1.0, mun_storlek: 1.0, mun_farg: "#4A2660", kind_farg: "#F07BB0", tunga: "#C25A8E", mun_id: "mun1", fransar: true, skugga: None },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-triceratops/triceratops3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-triceratops/ansikte.json"), tex: Some(include_bytes!("../farg/trice.jpg")),
        skala: 1.64,
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-triceratops/cat-walk.json"), tid: 1.6, fart: 0.47, hoft: 1.0, ta: 1.0, lar: ["frontUpr.L", "clavicle.R", "rearLwr.L", "rearLwr.R"] },
        kontur: 0x2C5A86, hals: &[("neck1", 0.39), ("head", 0.61)], titt: 1.15,
        mun_ben: None, ogon_storlek: 1.15, mun_storlek: 1.0, mun_farg: "#243A5A", kind_farg: "rgba(255,110,135,0.55)", tunga: "#E0607F", mun_id: "mun2", fransar: false, skugga: Some(("#5E9FC6", 0.4)) },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-dino/dino3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-dino/ansikte.json"), tex: Some(include_bytes!("../../../../produktion/meshy-prov/da1-dino/mat-i-tradet/media/dino-tex-krita.png")),
        skala: 1.0,
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-dino/meshy-gang/dog-walk.json"), tid: 1.3, fart: 0.8 * 0.85 / 1.3, hoft: 1.0, ta: 1.0, lar: ["", "", "", ""] },
        kontur: 0xB23A62, hals: &[("neck1", 0.4), ("head", 0.6)], titt: 1.15,
        mun_ben: None, ogon_storlek: 1.0, mun_storlek: 0.46, mun_farg: "#7A2440", kind_farg: "#FF6E87", tunga: "#E0607F", mun_id: "mun4", fransar: false, skugga: None },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-syskon-bla/syskon-bla3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-syskon-bla/ansikte.json"), tex: None,
        skala: 1.0,
        gang: Gang::Ik { ben: [["rearLwr.L", "rearLeg.L_03", "rearFoot.L", "rearToe.L"], ["frontUpr.L", "frontLwr.L", "frontHorselink.L", "frontToe.L"],
            ["rearLwr.R", "rearLeg.R_03", "rearFoot.R", "rearToe.R"], ["frontUpr.R", "frontLwr.R", "frontHorselink.R", "frontToe.R"]], steg: 0.55, fart: 0.5 },
        kontur: 0x2A6F74, hals: &[("neck_01", 0.2), ("neck1", 0.35), ("neck2", 0.45)], titt: 1.15,
        mun_ben: Some("neck2"), ogon_storlek: 0.8, mun_storlek: 0.75, mun_farg: "#1F3A40", kind_farg: "rgba(240,130,150,0.45)", tunga: "#E07A8E", mun_id: "mun5", fransar: false, skugga: None },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-syskon-gul/syskon-gul3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-syskon-gul/ansikte.json"), tex: None,
        skala: 0.9,
        gang: Gang::Ik { ben: [["rearLwr.L", "rearHorselink.L", "rearFoot.L", "rearToe.L"], ["frontUpr.L", "frontLeg.L_02", "frontHorselink.L", "frontToe.L"],
            ["rearLwr.R", "rearHorselink.R", "rearFoot.R", "rearToe.R"], ["frontUpr.R", "frontLeg.R_02", "frontHorselink.R", "frontToe.R"]], steg: 0.55, fart: 0.5 },
        kontur: 0xB5651D, hals: &[("neck_01", 0.4), ("neck1", 0.6)], titt: 1.15,
        mun_ben: Some("neck1"), ogon_storlek: 0.85, mun_storlek: 0.75, mun_farg: "#5A2E1A", kind_farg: "rgba(245,120,80,0.5)", tunga: "#D9734E", mun_id: "mun6", fransar: false, skugga: None },
];

/// sakerna i 3D (Sculta, ../../../../produktion/sculta/da1-trad och da1-sten): glb, delen (tom = alla), plats på marken (x, z),
/// vridning kring y, skala, konturfärg, och från när den syns (stenarna ritas av kritan, rad 27 och 30)
struct Sak { glb: &'static [u8], del: &'static str, x: f32, z: f32, vrid: f32, skala: f32, kontur: u32, fran: &'static str }
const SAKER: [Sak; 3] = [
    // trädet är kottepalmen som mamman äter ur (rad 06c): kronans underkant 3,1 m, i höjd med mammans huvud
    Sak { glb: include_bytes!("../modeller/trad.glb"), del: "", x: 5.4, z: 5.6, vrid: 0.4, skala: 0.75, kontur: 0x1F5A4A, fran: "" },
    Sak { glb: include_bytes!("../modeller/sten.glb"), del: "sten_liten", x: -1.2, z: 1.0, vrid: 0.3, skala: 1.0, kontur: 0x6C5A8C, fran: "28" },
    Sak { glb: include_bytes!("../modeller/sten.glb"), del: "sten_stor", x: -0.6, z: 2.6, vrid: 0.2, skala: 1.0, kontur: 0x6C5A8C, fran: "31" },
];

/// en färg blandad en bit mot papperet (konturen ska inte bli för mörk mot den mjuka ängen)
fn ljusare(c: u32, k: f32) -> Rgb {
    let f = |v: u32, p: f32| ((v & 255) as f32 * (1. - k) + p * k).round() as u32;
    Rgb::hex((f(c >> 16, 246.) << 16) | (f(c >> 8, 239.) << 8) | f(c, 228.))
}

/// en väg på marken: (tid, plats). Mellan två olika platser går figuren (fart upp och ner 0,4 s i början och slutet),
/// mellan två lika står den
struct Vag { k: Vec<(f64, Vec3)> }
impl Vag {
    fn ny(k: &[(f64, f32, f32)]) -> Self { Vag { k: k.iter().map(|&(t, x, z)| (t, vec3(x, 0., z))).collect() } }
    /// var i sträckan 0–1 (trapetsfart med ramper på 0,4 s)
    fn andel(a: f64, b: f64, t: f64) -> f64 {
        let (l, u) = (b - a, kl((t - a) / (b - a)));
        let k = (0.4 / l).min(0.45);
        let n = 2. * k * (1. - k);
        if u < k { u * u / n } else if u > 1. - k { 1. - (1. - u) * (1. - u) / n } else { (u - k / 2.) / (1. - k) }
    }
    fn pos(&self, t: f64) -> Vec3 {
        for w in self.k.windows(2) {
            let ((a, p), (b, q)) = (w[0], w[1]);
            if t < b { return if t <= a { p } else { p + (q - p) * Self::andel(a, b, t) as f32 }; }
        }
        self.k.last().unwrap().1
    }
    /// gången sträcka (m)
    fn dist(&self, t: f64) -> f64 {
        let mut s = 0.;
        for w in self.k.windows(2) {
            let ((a, p), (b, q)) = (w[0], w[1]);
            let l = (q - p).length() as f64;
            if t >= b { s += l; } else { if t > a { s += l * Self::andel(a, b, t); } break; }
        }
        s
    }
    /// hur mycket gången syns
    fn gar(&self, t: f64) -> f64 {
        for w in self.k.windows(2) {
            let ((a, p), (b, q)) = (w[0], w[1]);
            if t >= a && t < b && (q - p).length() > 1e-3 { return mjuk((t - a) / 0.4) * (1. - mjuk((t - (b - 0.4)) / 0.4)); }
        }
        0.
    }
    /// figurens riktning: mot den senaste sträckan den gått, vänder sig 0,7 s i början av varje sträcka
    fn vrid(&self, t: f64, y0: f64) -> f64 {
        let mut y = y0;
        for w in self.k.windows(2) {
            let ((a, p), (b, q)) = (w[0], w[1]);
            let d = q - p;
            if t < a { break; }
            if d.length() < 1e-3 { continue; }
            let mal = (d.x as f64).atan2(d.z as f64);
            y += vinkel_runt(mal - y) * mjuk((t - a) / 0.7);
            let _ = b;
        }
        y
    }
}

/// figurens handling i en bildruta (manus 2): vart den tittar, halsen, hopp, svans, vinkning, ansiktet
#[derive(Default, Clone, Copy)]
struct Hand {
    /// 0–1: huvudet vänt mot mal (kameran om mal saknas)
    titt: f64,
    mal: Option<Vec3>,
    nick: f64,
    /// nosen och halsen uppåt (rad)
    upp: f64,
    lut: f64,
    /// hopp: höjd över marken (m)
    hopp: f64,
    /// svansens svep (långsamt) och viftning (snabb)
    svans: f64,
    vifta: f64,
    vink: f64,
    glad: f64,
    mun: f64,
    stor: f64,
    ledsen: f64,
}

struct Figur {
    spec: &'static Spec,
    rot: NodeId,
    ben: HashMap<String, NodeId>,
    ans: Ansikte,
    /// tårna och deras höjd i vila
    tar: Vec<(NodeId, f32)>,
    y0: f32,
    vag: Vag,
    /// riktningen innan den gått något (rad kring y; 0 = åt +z, åt höger i bild)
    yaw0: f64,
    /// huvudets plats i vila i förhållande till roten på marken (i figurens riktning 0)
    huvud: Vec3,
    /// bakad gång: spåren (ben, bildrutor, vikt) och sträckan per cykel (m)
    spar: Vec<(NodeId, Vec<Quat>, f32)>,
    per_cykel: f64,
    /// IK-gång: benen (övre, knä, fotled) med fas, stegtid och fart (för lyftet)
    ik: Vec<([NodeId; 3], f64)>,
    steg: f64,
    fart: f64,
}

/// en vy: kameran vänd mot mal med zoom k (1 = grundvyn, fov 30), dit den åker under t0–t1 (t1 = t0: klipp)
struct Vy { t0: f64, t1: f64, mal: Vec3, k: f64 }

pub struct Prov {
    farg: Scene,
    mask: Scene,
    smask: Scene,
    id: Scene,
    figurer: Vec<Figur>,
    renderer: Renderer,
    /// spökskeletten för konturskalen: (figurens rot, spökets rot, figurens offset, spökets offset, antal noder, skala)
    skal: Vec<(NodeId, NodeId, u32, u32, u32, f32)>,
    /// ID-bilden utan kantutjämning: blandade kantpixlar hamnade annars i en annan figurs ton
    renderer_id: Renderer,
    /// sakernas noder (mesh och skal) som syns först från en viss tid
    dolda: Vec<(NodeId, f64)>,
    /// ormbunkarna: nod och vindens fas
    ormar: Vec<(NodeId, f64)>,
    vyer: Vec<Vy>,
    /// filmbiten som renderas (FRAN/TILL i miljön, s)
    fran: f64,
    till: f64,
    /// ängens bild i media/ (BAKGRUND i miljön för att prova andra)
    bakgrund: String,
}

/// figurens röda ton i ID-bilden (9 band; 0 och 8 = bakgrunden, som blir vit)
fn id_ton(i: usize) -> f32 { (i as f32 + 1.5) / 9. }

/// grundvyns riktning genom en bildpunkt i ängens bild
fn bas_riktning(px: f64, py: f64) -> Vec3 {
    let f0 = (Vec3::from(KAM_MAL) - Vec3::from(KAM_POS)).normalize();
    let r0 = f0.cross(Vec3::Y).normalize();
    let u0 = r0.cross(f0);
    let h = (KAM_FOV / 2.).to_radians().tan() as f32;
    let w = h * WIDTH as f32 / HEIGHT as f32;
    f0 + r0 * ((px as f32 - 960.) / 960. * w) + u0 * ((540. - py as f32) / 540. * h)
}
/// en punkt långt bort i grundvyns bildpunkt (px, py)
fn bas_punkt(px: f64, py: f64) -> Vec3 { Vec3::from(KAM_POS) + bas_riktning(px, py).normalize() * 60. }

/// vägarna (manus 2, rad för rad). Raderna längs z: ‑13 vänster utanför bild … +13 höger; x är djupet (0 = främre raden)
fn vagar() -> [Vag; 5] {
    [
        // mamman leder familjen över ängen, tar några tunga steg (06b), går till kottepalmen, går vidare mot berget (08)
        Vag::ny(&[(4.0, 4.0, -9.5), (14.0, 3.8, 0.5), (r("06b") + 0.1, 3.8, 0.5), (r("06b") + 3.1, 3.6, 2.9), (r("08") + 0.3, 3.6, 2.9), (r("08") + 11.5, 3.9, 17.)]),
        // triceratopsen kommer först i rad 18
        Vag::ny(&[(0.0, 6.0, -40.)]),
        // dinon sist i familjen, stannar; skuttar efter trollsländan (08)
        Vag::ny(&[(5.0, 0.0, -13.), (16.0, 0.0, -5.2), (59.0, 0.0, -5.2), (59.55, 0.0, -4.6), (59.85, 0.0, -4.6), (60.4, 0.0, -4.0)]),
        // det blå syskonet, går med mamman (08)
        Vag::ny(&[(4.5, 0.8, -11.5), (15.5, 0.8, -1.0), (r("08") + 0.7, 0.8, -1.0), (r("08") + 11.5, 1.2, 11.)]),
        // det gula syskonet
        Vag::ny(&[(4.5, 1.6, -10.), (15.5, 1.6, -2.8), (r("08") + 0.5, 1.6, -2.8), (r("08") + 11.5, 2.0, 10.)]),
    ]
}

impl Prov {
    pub fn new() -> Self {
        let mut farg = Scene::new();
        let mut skal = vec![];
        let mut skal_far: Vec<(NodeId, NodeId, u32, u32, u32, f32)> = vec![];
        let mut figurer = vec![];
        let mut meshar = vec![];
        for (spec, vag) in FIGURER.iter().zip(vagar()) {
            let model = Model::from_gltf(spec.glb).expect("glb");
            let fore: Vec<NodeId> = farg.nodes().map(|(id, _)| id).collect();
            let inst = model.add_to(&mut farg, None);
            let b = model.bounds();
            let y0 = -b.min.y * spec.skala;
            farg[inst.root].scale = Vec3::splat(spec.skala);
            farg[inst.root].rotation = Quat::IDENTITY;
            farg[inst.root].position = vec3(0., y0, 0.);
            let mid = farg.nodes().filter(|(id, _)| !fore.contains(id))
                .find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, _)| id).expect("riggad mesh");
            meshar.push(mid);
            let (geo, map) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.material.map.clone()) };
            { let m = farg[mid].mesh_mut().unwrap(); let mut mat = Material::unlit(Rgb::WHITE);
                mat.map = spec.tex.and_then(|t| Texture::decode(t).ok()).map(std::sync::Arc::new).or(map); m.material = mat; m.cast_shadow = false; }
            // konturskalet sitter på en egen kopia av figuren (ett spökskelett), se konturdjup
            let spok = model.add_to(&mut farg, None);
            let smid = NodeId(mid.0 - inst.offset + spok.offset);
            for i in 0..spok.len { let g = NodeId(spok.offset + i); if matches!(farg[g].object, Object::Mesh(_)) { skal.push(g); if g != smid { farg[g].visible = false; } } }
            { let m = farg[smid].mesh_mut().unwrap(); m.geometry = std::sync::Arc::new(skal_tjock(&geo, KONTUR_TJOCK / spec.skala));
              m.material = Material::unlit(ljusare(spec.kontur, 0.22)).side(Side::Back); m.cast_shadow = false; m.receive_shadow = false; }
            skal_far.push((inst.root, spok.root, inst.offset, spok.offset, spok.len, spec.skala));

            let mut namn: Vec<String> = spec.hals.iter().map(|(n, _)| n.to_string()).collect();
            namn.extend(["head", "chest", VINK_BEN.0, VINK_BEN.1].iter().chain(SVANS.iter()).chain(TAR.iter()).map(|s| s.to_string()));
            if let Some(m) = spec.mun_ben { namn.push(m.to_string()); }
            let ben: HashMap<String, NodeId> = namn.into_iter().filter_map(|n| inst.find(&farg, &n).map(|id| (n, id))).collect();

            let a: Value = serde_json::from_str(spec.ansikte).expect("ansikte.json");
            let las = |k: &str| -> Vec<Punkt> { a[k].as_array().map(|v| v.iter().filter_map(|p| Some(Punkt {
                ben: { let n = p["ben"].as_str()?; inst.find(&farg, n).or_else(|| inst.find(&farg, &n.replace("LegR_", "Leg.R_").replace("LegL_", "Leg.L_")))? },
                p: v3(&p["p"]), n: v3(&p["n"]), r: p["r"].as_f64().unwrap_or(1.) })).collect()).unwrap_or_default() };
            let huvud = ben["head"];
            let mut mun: Vec<Vec3> = a["mun"].as_array().unwrap().iter().map(v3).collect();
            // syskonens mun är exporterad i halsbenets rum (huden där följer halsen): räkna om den till huvudets rum
            if let Some(&mb) = spec.mun_ben.and_then(|n| ben.get(n)) {
                let m = farg.world_matrix(huvud).inverse() * farg.world_matrix(mb);
                for p in mun.iter_mut() { *p = m.transform_point3(*p); }
            }
            let mut nos = las("nos");
            if spec.mun_id == "mun4" && nos.len() == 2 { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -0.03 } else { 0.03 }, 0., 0.); } }
            // mammans näsborrar sitter en cm isär och flöt ihop till en fläck framifrån: lite isär
            if spec.mun_id == "mun1" && nos.len() == 2 { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -0.02 } else { 0.02 }, 0.004, 0.); } }
            let mut ogon = las("ogon");
            // triceratopsens ögon lite mer åt sidorna och lite lägre (Sanna 20/12); ansikte.json i ../da1-triceratops är orörd
            if spec.mun_id == "mun2" && ogon.len() == 2 {
                let c = (ogon[0].p.x + ogon[1].p.x) * 0.5;
                for o in ogon.iter_mut() { let sd = (o.p.x - c).signum(); o.p.x = c + sd * ((o.p.x - c).abs() + 0.022); o.p.y -= 0.024; o.n = vec3(o.n.x * 1.3, o.n.y * 0.8, o.n.z).normalize(); }
            }
            let ans = Ansikte { ogon, nos, kinder: las("kinder"), mun, huvud,
                s: a["skala"].as_f64().unwrap() / 1.9 * spec.skala as f64,
                mun_storlek: spec.mun_storlek, mun_farg: spec.mun_farg, kind_farg: spec.kind_farg, tunga: spec.tunga, mun_id: spec.mun_id, fransar: spec.fransar,
                skugga: spec.skugga.map(|(f, o)| (f.to_string(), o)).unwrap_or((a["ogonskugga"]["farg"].as_str().unwrap_or(spec.mun_farg).to_string(), a["ogonskugga"]["opacitet"].as_f64().unwrap_or(0.22))),
                ogon_storlek: spec.ogon_storlek, mun_tjock: a["muntjock"].as_f64().unwrap_or(1.) };
            let tar = TAR.iter().filter_map(|n| ben.get(*n)).map(|&id| (id, farg.world_matrix(id).w_axis.y)).collect();
            let huvud_pos = farg.world_matrix(huvud).w_axis.truncate();

            let (mut spar, mut ik, mut per_cykel, mut steg, mut fart) = (vec![], vec![], 1., 0.55, 0.5);
            match &spec.gang {
                Gang::Bakad { json, tid, fart: f, hoft, ta, lar } => {
                    let g: Value = serde_json::from_str(json).expect("gång");
                    let q = |v: &Value| Quat::from_xyzw(v[0].as_f64().unwrap() as f32, v[1].as_f64().unwrap() as f32, v[2].as_f64().unwrap() as f32, v[3].as_f64().unwrap() as f32);
                    for (k, v) in g["ben"].as_object().unwrap() {
                        if k == "root_y" || k == "head" { continue; }
                        let Some(id) = inst.find(&farg, k) else { continue };
                        let w = if k.starts_with("tail") { 0.5 } else if lar.contains(&k.as_str()) { *hoft } else if k.contains("Toe") { *ta } else { 1. };
                        spar.push((id, v.as_array().unwrap().iter().map(q).collect(), w as f32));
                    }
                    per_cykel = f * tid * spec.skala as f64;
                }
                Gang::Ik { ben: bb, steg: s, fart: f } => {
                    for (i, kedja) in bb.iter().enumerate() {
                        let ids: Vec<NodeId> = kedja[..3].iter().filter_map(|n| inst.find(&farg, n)).collect();
                        if ids.len() == 3 { ik.push(([ids[0], ids[1], ids[2]], i as f64 * 0.25)); }
                    }
                    steg = *s; fart = f * spec.skala as f64;
                }
            }
            figurer.push(Figur { spec, rot: inst.root, ben, ans, tar, y0, vag, yaw0: 0., huvud: huvud_pos, spar, per_cykel, ik, steg, fart });
        }
        // sakerna: varje mesh olyst i sin egen färg × kritkornet, ett konturskal som barn (samma form, vidgad, baksidan)
        let mut saker = vec![];
        let mut dolda = vec![];
        let korn = std::sync::Arc::new(Texture::decode(include_bytes!("../modeller/kritkorn.png")).expect("kritkorn"));
        for sak in &SAKER {
            let model = Model::from_gltf(sak.glb).expect("sak glb");
            let inst = model.add_to(&mut farg, None);
            farg[inst.root].position = vec3(sak.x, 0., sak.z);
            farg[inst.root].rotation = Quat::from_rotation_y(sak.vrid);
            farg[inst.root].scale = Vec3::splat(sak.skala);
            let behall = if sak.del.is_empty() { None } else { inst.find(&farg, sak.del) };
            let fran = if sak.fran.is_empty() { f64::NEG_INFINITY } else { r(sak.fran) };
            for i in 0..inst.len {
                let g = NodeId(inst.offset + i);
                let Some(m) = farg[g].mesh_mut() else { continue };
                if behall.is_some() && behall != Some(g) { farg[g].visible = false; continue; }
                let (geo, c) = (m.geometry.clone(), m.material.color);
                let mut mat = Material::unlit(c); mat.map = Some(korn.clone()); m.material = mat; m.cast_shadow = false;
                saker.push(g);
                let mut sk = Node::mesh(skal_tjock(&geo, 0.03 / sak.skala), Material::unlit(ljusare(sak.kontur, 0.22)).side(Side::Back));
                if let Some(x) = sk.mesh_mut() { x.cast_shadow = false; x.receive_shadow = false; }
                let s_ = farg.add_to(g, sk);
                skal.push(s_);
                if fran.is_finite() { dolda.push((g, fran)); dolda.push((s_, fran)); }
            }
        }
        // ormbunkarna: platta kort mot kameran (urklipp, alfagräns 0,5), ett band bakom dinorna och små grupper vid kanterna,
        // aldrig framför den främre raden. Fyra varianter (../../../../produktion/sculta/da1-krita/ormbunkar.py)
        let bilder: [(&[u8], &[u8]); 4] = [
            (include_bytes!("../modeller/ormbunke-1.png"), include_bytes!("../modeller/ormbunke-1-vit.png")),
            (include_bytes!("../modeller/ormbunke-2.png"), include_bytes!("../modeller/ormbunke-2-vit.png")),
            (include_bytes!("../modeller/ormbunke-3.png"), include_bytes!("../modeller/ormbunke-3-vit.png")),
            (include_bytes!("../modeller/ormbunke-4.png"), include_bytes!("../modeller/ormbunke-4-vit.png")),
        ];
        let tex: Vec<(std::sync::Arc<Texture>, std::sync::Arc<Texture>)> = bilder.iter().map(|(a, b)| (std::sync::Arc::new(Texture::decode(a).expect("ormbunke")), std::sync::Arc::new(Texture::decode(b).expect("ormbunke vit")))).collect();
        let mut fro = 7u32;
        let mut slump = || { fro = fro.wrapping_mul(1664525).wrapping_add(1013904223); (fro >> 8) as f32 / 16777216. };
        let mut platser: Vec<(f32, f32, f32, usize)> = vec![];
        let mut z = -16.;
        // tuvor om 2–3 kort med luckor emellan, så att ängen syns
        while z < 16. {
            let (x0, n) = (7.0 + slump() * 3.0, 2 + (slump() * 2.) as usize);
            for k in 0..n {
                let (x, zk) = (x0 + slump() * 0.6, z + k as f32 * 0.55);
                let (hh, v) = (1.25 + 0.08 * (x - 7.) + slump() * 0.45, (slump() * 4.) as usize % 4);
                // en lucka mot vattenfallet: stigen som familjen går bort längs (08) och fotspåren (33)
                if !(-1.8..7.0).contains(&zk) { platser.push((x, zk, hh, v)); }
            }
            z += 2.2 + slump() * 2.6;
        }
        for (z0, z1) in [(-12.5f32, -9.0f32), (9.5, 12.5)] {
            let mut z = z0;
            while z < z1 { platser.push((2.6 + slump() * 1.4, z, 1.1 + slump() * 0.35, (slump() * 4.) as usize % 4)); z += 0.9 + slump() * 0.8; }
        }
        // bakifrån och fram, så att korten ritas i rätt ordning
        platser.sort_by(|a, b| b.0.total_cmp(&a.0));
        let mut ormar = vec![];
        for (k, (x, z, h, v)) in platser.into_iter().enumerate() {
            let geo = Geometry::plane(h * 0.8, h).translate(0., h / 2., 0.);
            let mut mat = Material::unlit(Rgb::WHITE).transparent().side(Side::Double); mat.map = Some(tex[v].0.clone()); mat.depth_write = true;
            let mut n = Node::mesh(geo, mat);
            if let Some(m) = n.mesh_mut() { m.cast_shadow = false; m.receive_shadow = false; }
            n.position = vec3(x, 0., z);
            n.rotation = Quat::from_rotation_y(-std::f32::consts::FRAC_PI_2);
            let id = farg.add(n);
            ormar.push((id, k as f64 * 1.37, v));
        }
        let mut mask = farg.clone();
        let mut id = farg.clone();
        // sakmasken: sakerna vita och lysta av en sol uppe till vänster bakom (som solen i bilden), figurerna vita och olysta;
        // den går genom samma #toon som figurernas ljusmask (Sanna 20/12: "more 2d look for tree")
        let mut smask = farg.clone();
        for &s_ in &skal { smask[s_].visible = false; }
        for &m in &meshar { if let Some(x) = smask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); } }
        for &m in &saker { if let Some(x) = smask[m].mesh_mut() { x.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); } }
        smask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-2.4, 2.6, -2.2))));
        smask.add(Node::light(Light::ambient(Rgb::WHITE, 0.3)));
        for &s in &skal { mask[s].visible = false; id[s].visible = false; }
        for &m in &meshar { if let Some(x) = mask[m].mesh_mut() { x.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); } }
        mask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-3.2, 2.6, -1.5))));
        mask.add(Node::light(Light::ambient(Rgb::WHITE, 0.45)));
        for (i, &m) in meshar.iter().enumerate() { if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(((id_ton(i) * 255.).round() as u32) << 16)); } }
        for &m in &saker { if let Some(x) = mask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); } }
        for &m in &saker { if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(0)); } }
        // ormbunkarna: vita i maskerna (platt målade, inget ljus), svarta i ID-bilden (skymmer ansikten bakom sig); formen ur alfan
        for &(o, _, v) in &ormar {
            let vit = |c: Rgb| { let mut m = Material::unlit(c).transparent().side(Side::Double); m.map = Some(tex[v].1.clone()); m.depth_write = true; m };
            if let Some(x) = mask[o].mesh_mut() { x.material = vit(Rgb::WHITE); }
            if let Some(x) = smask[o].mesh_mut() { x.material = vit(Rgb::WHITE); }
            if let Some(x) = id[o].mesh_mut() { x.material = vit(Rgb::hex(0)); }
        }
        let ormar = ormar.into_iter().map(|(o, f, _)| (o, f)).collect();
        let tid = |k: &str| std::env::var(k).ok().and_then(|v| v.parse::<f64>().ok());
        let mut p = Prov { farg, mask, smask, id, figurer, skal: skal_far, renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear),
            renderer_id: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).antialias(false), dolda, ormar, vyer: vec![],
            fran: tid("FRAN").unwrap_or(0.), till: tid("TILL").unwrap_or(SCENLANGD), bakgrund: std::env::var("BAKGRUND").unwrap_or("gras-1-bred.jpg".into()) };
        // gräset är målat i bakgrunden (gras-1, Sanna 20/12: "can we create a bg with high grass built in to it", "Use 1"):
        // 3D-ormbunkarna är avstängda; ORMAR=1 tar fram dem (behövs nära dinon i rad 15–16, där gräset ska skymma)
        if std::env::var("ORMAR").as_deref() != Ok("1") { for &(o, _) in &p.ormar { for sc in [&mut p.farg, &mut p.mask, &mut p.smask, &mut p.id] { sc[o].visible = false; } } }
        p.vyer = p.vyer();
        p
    }

    /// figur i:s huvud vid tiden t, ur vägen (utan pose): för kamerans vyer och blickar
    fn huvud(&self, i: usize, t: f64) -> Vec3 {
        let f = &self.figurer[i];
        let y = f.vag.vrid(t, f.yaw0) as f32;
        f.vag.pos(t) + Quat::from_rotation_y(y) * f.huvud
    }

    /// kamerans vyer, rad för rad (manus 2)
    fn vyer(&self) -> Vec<Vy> {
        let h = |i: usize, t: f64| self.huvud(i, t);
        let bas = |px: f64, py: f64| bas_punkt(px, py);
        let vy = |t0: f64, t1: f64, mal: Vec3, k: f64| Vy { t0, t1, mal, k };
        let mitt = |a: Vec3, b: Vec3| (a + b) * 0.5;
        vec![
            // 01: titeln i himlen, sedan ner till ängen
            vy(0., 0., bas(960., 345.), 1.6),
            vy(3.2, 8.7, bas(960., 540.), 1.0),
            // 03: glider till mamma; 03b: lite vidare när halsen sträcks
            vy(r("03"), r("03") + 1.5, h(MAMMA, 16.), 1.7),
            vy(r("03b"), r("03b") + 1.2, h(MAMMA, 20.) + vec3(0., 0.5, -0.4), 1.35),
            // 04: halvnära på dinon
            vy(r("04"), r("04"), h(DINO, r("04")) + vec3(0., -0.15, 0.25), 2.2),
            // 05: dinon och mamma i samma bild
            vy(r("05"), r("05"), mitt(h(DINO, r("05")), h(MAMMA, r("05"))) + vec3(0., -0.4, 0.), 1.15),
            // 06: närbild på dinon
            vy(r("06"), r("06"), h(DINO, r("06")) + vec3(0., -0.1, 0.15), 2.8),
            // 06b: helbild, mammas tunga steg
            vy(r("06b"), r("06b"), bas(960., 560.), 1.05),
            // 06c: mamma i kottepalmen
            vy(r("06c"), r("06c"), vec3(4.6, 3.0, 4.6), 1.5),
            // 07: trollsländan framför dinons nos
            vy(r("07"), r("07"), h(DINO, r("07")) + vec3(0., 0.0, 0.35), 2.4),
            // 08: följer dinon som skuttar efter, familjen går i bakgrunden
            vy(r("08"), r("08") + 1.2, h(DINO, 60.) + vec3(0., 0.35, 1.2), 1.4),
            // 09: trollsländan flyger mot himlen
            vy(r("09"), r("09") + 2.6, h(DINO, r("09")) + vec3(0., 0.9, 1.4), 1.5),
        ]
    }

    /// kameran vid t: vyerna efter varandra, varje åkning mjuk från förra läget
    fn kamera(&self, t: f64) -> (Camera, Vec3) {
        let c = Vec3::from(KAM_POS);
        let (mut d, mut k) = ((self.vyer[0].mal - c).normalize(), self.vyer[0].k);
        for v in &self.vyer {
            if t < v.t0 { break; }
            let m = if v.t1 > v.t0 { mjuk((t - v.t0) / (v.t1 - v.t0)) } else { 1. };
            let nd = (v.mal - c).normalize();
            d = d.lerp(nd, m as f32).normalize();
            k = (k.ln() + (v.k.ln() - k.ln()) * m).exp();
        }
        // 06b: marken skakar lite under mammas tunga steg
        let skak = [r("06b") + 0.2, r("06b") + 1.1].iter().map(|&a| bump(t, a, 0.5) * (TAU * 9. * (t - a)).sin()).sum::<f64>();
        let d = d + vec3(0., 0.0016 * skak as f32, 0.);
        let fov = 2. * ((KAM_FOV / 2.).to_radians().tan() / k).atan().to_degrees();
        (Camera::perspective(fov as f32).position(c).look_at(c + d * 20.).clip(0.05, 120.), d.normalize())
    }

    /// trollsländan (rad 07–09): plats i världen och om den flyger åt höger (då vänds bilden)
    fn trollslanda(&self, t: f64) -> Option<(Vec3, bool, f64)> {
        let (a, b) = (r("07"), r("09") + 2.9);
        if t < a || t > b { return None; }
        let h = self.huvud(DINO, r("07") + 1.);
        let k = [(a, vec3(0.1, 0.35, 2.4)), (a + 0.9, vec3(0., 0.05, 0.5)), (r("08") + 0.1, vec3(0., 0.05, 0.5)), (r("08") + 1.3, vec3(0.15, 0.3, 1.6)),
            (r("08") + 2.5, vec3(0.2, 0.25, 2.6)), (r("08") + 4.2, vec3(0.15, 0.4, 2.4)), (r("08") + 6.2, vec3(0.2, 0.3, 2.7)), (r("09") + 0.2, vec3(0.2, 0.35, 2.6)), (b, vec3(1.0, 3.0, 4.0))];
        let mut p = k[0].1;
        for w in k.windows(2) { if t >= w[0].0 { p = w[0].1 + (w[1].1 - w[0].1) * mjuk((t - w[0].0) / (w[1].0 - w[0].0)) as f32; } }
        let gupp = vec3(0., 0.05 * (t * 3.1).sin() as f32, 0.04 * (t * 2.3).sin() as f32);
        Some((h + p + gupp, t > r("08") + 0.1, 1. - mjuk((t - (b - 0.5)) / 0.5)))
    }

    /// vad figur i gör vid t (manus 2)
    fn hand(&self, i: usize, t: f64) -> Hand {
        let mut h = Hand::default();
        let fo = fonster;
        match i {
            MAMMA => {
                // 03 tittar på oss och är glad; 03b sträcker halsen upp, svansen sveper; 05 vänder sig mot dinon och svarar;
                // 06c sträcker sig upp i kottepalmen och tuggar
                h.titt = fo(t, r("03") + 0.2, r("04") - 0.3, 0.6) * (1. - 0.4 * fo(t, r("03b") + 0.4, r("04") - 0.8, 0.9)) + fo(t, 28.9, 34.8, 0.5) + 0.6 * fo(t, r("06") + 0.1, r("06b"), 0.6);
                if (28.6..35.3).contains(&t) { h.mal = Some(self.huvud(DINO, t)); }
                h.upp = 0.42 * fo(t, r("03b") + 0.4, r("04") - 0.8, 0.9) + 0.5 * fo(t, r("06c") + 0.4, r("07") - 0.3, 0.9);
                h.glad = fo(t, r("03") + 0.5, r("04"), 0.4) + 0.6 * fo(t, 30.3, 35.3, 0.4) + 0.7 * fo(t, 50.0, r("07") - 0.2, 0.5);
                h.mun = 0.45 * bump(t, 29.61, 0.9) + tugg(t, 49.4, r("07") - 0.4);
                h.svans = 0.22 * fo(t, r("03b") + 0.3, r("04") - 0.3, 0.8);
            }
            DINO => {
                // 04 ser oss, ler och vinkar först; 05 ropar, lyssnar på mamma, skuttar till; 06 stolt nick, viftar;
                // 07 trollsländan framför nosen; 08 skuttar efter den, fnissar; 09 vinkar hej då
                let tr = self.trollslanda(t).map(|x| x.0);
                h.titt = fo(t, r("04") + 0.1, r("05") - 0.2, 0.4) + fo(t, 29.3, 35.3, 0.4) + fo(t, r("06") + 0.1, r("06b") - 0.1, 0.4)
                    + fo(t, r("07") + 0.4, r("10"), 0.4);
                h.mal = if tr.is_some() { tr } else if (29.0..35.5).contains(&t) { Some(self.huvud(MAMMA, t)) } else { None };
                h.vink = fo(t, r("04") + 0.3, r("05") - 1.0, 0.5) + fo(t, r("09") + 0.1, r("09") + 2.9, 0.5);
                h.glad = fo(t, r("04") + 0.2, r("05") - 0.2, 0.3) + fo(t, 31.3, r("06b") + 4., 0.4) + fo(t, 61.3, 63.0, 0.3) + fo(t, r("09"), r("10") - 0.3, 0.3);
                h.upp = 0.5 * fo(t, 28.75, 29.7, 0.2) + 0.15 * fo(t, r("09") + 0.4, r("10") - 0.2, 0.6);
                h.mun = 0.35 * bump(t, 24.67, 0.6) + 0.6 * fo(t, 28.81, 29.55, 0.12) + 0.3 * bump(t, 38.21, 0.6) + 0.35 * bump(t, 61.48, 0.8) + 0.2 * h.glad;
                h.nick = 0.12 * bump(t, r("06") + 0.5, 0.6);
                h.vifta = 0.22 * fo(t, r("06") + 0.2, r("06b") - 0.2, 0.4);
                h.stor = 0.2 * fo(t, r("07") + 0.3, r("08") + 0.4, 0.4);
                h.hopp = hopp(t, 31.11, 0.1) + hopp(t, 59.0, 0.18) + hopp(t, 59.85, 0.18);
            }
            BLA | GUL => {
                // 03 tittar upp mellan bladen; 06b skuttar till och fnissar när marken skakar
                let s = if i == BLA { 0. } else { 0.12 };
                h.titt = 0.7 * fo(t, r("03") + 0.6 + s, r("03b") + 2.0, 0.5);
                h.upp = 0.28 * fo(t, r("03") + 0.6 + s, r("03b") + 2.0, 0.5);
                h.glad = fo(t, r("03") + 0.8, r("03b") + 2.0, 0.4) + fo(t, 41.0, 43.5, 0.3);
                h.mun = 0.3 * h.glad + 0.3 * bump(t, 41.11 + s, 0.9);
                h.hopp = hopp(t, 39.55 + s, 0.12) + hopp(t, 40.45 + s, 0.12);
            }
            _ => {}
        }
        h
    }

    /// IK-gången (syskonen): som ../index.html ?gang, i rotens eget rum så att vändning och skala inte spelar roll
    fn ik(&self, sc: &mut Scene, f: &Figur, t: f64) {
        const STA: f64 = 0.55;
        const LYFT: f32 = 0.035;
        let s = f.spec.skala as f64;
        let (steg, fl) = (f.steg, f.fart / s);
        let d = |tt: f64| (f.vag.dist(tt) / s) as f32;   // gången sträcka i modellens enheter vid tiden tt
        let vinkel = |v: Vec3| v.z.atan2(-v.y);
        let yz = |v: Vec3| vec3(0., v.y, v.z);
        for (ids, p) in &f.ik {
            let [o, n, fot] = *ids;
            for id in [o, n, fot] { sc[id].rotation = Quat::IDENTITY; }
            let inv = sc.world_matrix(f.rot).inverse();
            let lok = |sc: &Scene, id: NodeId| inv.transform_point3(sc.world_matrix(id).w_axis.truncate());
            let (h, k0, t0) = (lok(sc, o), lok(sc, n), lok(sc, fot));
            let x = t / steg + p;
            let (varv, del) = (x.floor(), x.fract());
            let nu = d(t);
            let plant = |c: f64| t0.z + d((c - p + STA / 2.) * steg) - nu;
            let (z, lyft) = if del < STA { (plant(varv), 0.) } else {
                let u = (del - STA) / (1. - STA);
                let (a, b) = (plant(varv), plant(varv + 1.));
                (a + (b - a) * mjuk(u) as f32, LYFT * (PI * u).sin() as f32 * ((b - a).abs() / (fl * steg) as f32).min(1.))
            };
            let mal = vec3(t0.x, t0.y + lyft, z);
            let (l1, l2) = (yz(k0 - h).length(), yz(t0 - k0).length());
            let dd = yz(mal - h);
            let dist = dd.length().clamp((l1 - l2).abs() + 1e-3, (l1 + l2) * 0.999);
            let alfa = ((l1 * l1 + dist * dist - l2 * l2) / (2. * l1 * dist)).clamp(-1., 1.).acos();
            let sida = (vinkel(k0 - h) - vinkel(t0 - h)).signum();
            let kv = vinkel(dd) + sida * alfa;
            let knae = h + vec3(0., -kv.cos(), kv.sin()) * l1;
            let th1 = -(kv - vinkel(k0 - h));
            let th2 = -(vinkel(mal - knae) - vinkel(t0 - k0)) - th1;
            sc[o].rotation = Quat::from_rotation_x(th1);
            sc[n].rotation = Quat::from_rotation_x(th2);
            sc[fot].rotation = Quat::from_rotation_x(-(th1 + th2));
        }
    }

    /// alla figurer i bildrutan: väg, gång, blick, hals, svans, hopp, vinkning; saker och ormbunkar
    fn posera(&self, sc: &mut Scene, t: f64) -> Vec<Min> {
        for &(n, fran) in &self.dolda { sc[n].visible = t >= fran; }
        // ormbunkarna vajar lite i vinden kring sin fot
        for &(n, fas) in &self.ormar { sc[n].rotation = Quat::from_rotation_y(-std::f32::consts::FRAC_PI_2) * Quat::from_rotation_z((0.025 * (TAU * t / 3.7 + fas).sin()) as f32); }
        self.figurer.iter().enumerate().map(|(i, f)| {
            let sp = f.spec;
            let h = self.hand(i, t);
            let fas = i as f64 * 1.7;
            let gar = if h.hopp > 0.003 { 0. } else { f.vag.gar(t) };
            let pos = f.vag.pos(t);
            let yaw = f.vag.vrid(t, f.yaw0);
            // gången: fas ur gången sträcka, så att fötterna inte glider
            if !f.spar.is_empty() {
                let n = f.spar[0].1.len();
                let x = f.vag.dist(t) / f.per_cykel * n as f64;
                let (a, u) = (x.floor() as usize % n, x.fract() as f32);
                let b = (a + 1) % n;
                for (id, qs, w) in &f.spar { sc[*id].rotation = Quat::IDENTITY.slerp(qs[a].slerp(qs[b], u), gar as f32 * w); }
            }
            sc[f.rot].position = vec3(pos.x, f.y0, pos.z);
            sc[f.rot].rotation = Quat::from_rotation_y(yaw as f32);
            if !f.ik.is_empty() { self.ik(sc, f, t); }
            // blicken: mot kameran eller mot mal, så långt halsen räcker
            let mal = h.mal.unwrap_or(Vec3::from(KAM_POS));
            let rel = vinkel_runt(((mal.x - pos.x) as f64).atan2((mal.z - pos.z) as f64) - yaw).clamp(-sp.titt, sp.titt);
            let svaj = 0.03 * (TAU * t / 4.1 + fas).sin() * (1. - gar);
            let nn = sp.hals.len();
            for (k, (namn, w)) in sp.hals.iter().enumerate() {
                let Some(&id) = f.ben.get(*namn) else { continue };
                let y = (rel * h.titt + svaj) * w;
                let x = -h.upp * w * 1.6 + if k + 1 == nn { h.nick } else { 0. };
                sc[id].rotation = sc[id].rotation * rot(x, y, h.lut * w);
            }
            for (k, namn) in SVANS.iter().enumerate() {
                if let Some(&id) = f.ben.get(*namn) {
                    let y = (1. - gar) * (0.05 + 0.03 * h.titt + h.svans) * (TAU * t / 2.6 - 0.7 * k as f64 + fas).sin() + h.vifta * (TAU * t / 0.8 - 0.9 * k as f64).sin();
                    sc[id].rotation = sc[id].rotation * rot(0., y, 0.);
                }
            }
            // vinkar med bortre framtassen (hjälten)
            if h.vink > 0. {
                let v = (TAU * 1.2 * t).sin() * kl(h.vink);
                let l = mjuk(h.vink);
                if let Some(&o) = f.ben.get(VINK_BEN.0) { sc[o].rotation = sc[o].rotation * rot(-1.5 * l, 0., -0.12 * l + 0.22 * v); }
                if let Some(&n) = f.ben.get(VINK_BEN.1) { sc[n].rotation = sc[n].rotation * rot(0.35 * l, 0., 0.); }
            }
            let andas = (TAU * t / (2.6 + 0.3 * i as f64) + fas).sin() * (1. - gar);
            if let Some(&c) = f.ben.get("chest") { sc[c].scale = Vec3::splat((1. + 0.012 * andas) as f32); }
            // den lägsta tån på marken, sedan hoppet
            let lagst = f.tar.iter().map(|(id, y)| sc.world_matrix(*id).w_axis.y - y).fold(f32::INFINITY, f32::min);
            if lagst.is_finite() { sc[f.rot].position.y -= lagst; }
            sc[f.rot].position.y += h.hopp as f32;
            Min { oppen: blink(t, i), stor: 1. + h.stor, glad: kl(h.glad), mun: 0.12 + h.mun, smal: 0., ledsen: h.ledsen }
        }).collect()
    }

    /// konturdjupet: skalet skjuts bort från kameran längs synlinjen (en skalning kring kameran), så att vecken hamnar bakom kroppen
    fn konturdjup(&self, sc: &mut Scene) {
        let c = Vec3::from(KAM_POS);
        for &(rot, spok, fo, so, n, skala) in &self.skal {
            for i in 0..n {
                let (b, g) = (NodeId(fo + i), NodeId(so + i));
                let (p, r, s) = (sc[b].position, sc[b].rotation, sc[b].scale);
                sc[g].position = p; sc[g].rotation = r; sc[g].scale = s;
            }
            let rw = sc.world_matrix(rot);
            let d = (rw.w_axis.truncate() - c).length().max(0.5);
            let k = (d + KONTURDJUP * skala) / d;
            let sk = Mat4::from_translation(c) * Mat4::from_scale(Vec3::splat(k)) * Mat4::from_translation(-c);
            let (s_, r, p) = (sk * rw).to_scale_rotation_translation();
            sc[spok].scale = s_; sc[spok].rotation = r; sc[spok].position = p;
        }
    }
}

/// en cirkel med radie r på marken kring p, som oval i bild
fn markoval(cam: &Camera, p: Vec3, r: f32) -> Option<(f64, f64, f64, f64)> {
    let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32);
    let (c, a, b, n, f) = (pr(p)?, pr(p + vec3(0., 0., r))?, pr(p - vec3(0., 0., r))?, pr(p - vec3(r, 0., 0.))?, pr(p + vec3(r, 0., 0.))?);
    Some((c.x as f64, ((n.y + f.y) / 2.) as f64, ((a - b).length() / 2.) as f64, ((n.y - f.y).abs() / 2.).max(0.5) as f64))
}

/// ängens bild i den vridna kameran: tre punkter långt bort kring bildens mitt (de syns alltid; project ger None utanför bilden),
/// i grundvyns bildpunkter, projicerade med kameran. Affin, vridningarna är små
fn bild_matris(cam: &Camera, d: Vec3) -> String {
    let bas = Camera::perspective(KAM_FOV as f32).position(Vec3::from(KAM_POS)).look_at(Vec3::from(KAM_MAL)).clip(0.05, 120.);
    let c = bas.project(Vec3::from(KAM_POS) + d * 60., WIDTH as f32, HEIGHT as f32).map(|q| [q.x as f64, q.y as f64]).unwrap_or([960., 540.]);
    let pr = |px: f64, py: f64| cam.project(bas_punkt(px, py), WIDTH as f32, HEIGHT as f32).map(|q| [q.x as f64, q.y as f64]).unwrap_or([0., 0.]);
    let (p, q, r_) = (pr(c[0], c[1]), pr(c[0] + 100., c[1]), pr(c[0], c[1] + 100.));
    let (a, b, cc, dd) = ((q[0] - p[0]) / 100., (q[1] - p[1]) / 100., (r_[0] - p[0]) / 100., (r_[1] - p[1]) / 100.);
    format!("matrix({:.5} {:.5} {:.5} {:.5} {:.2} {:.2})", a, b, cc, dd, p[0] - a * c[0] - cc * c[1], p[1] - b * c[0] - dd * c[1])
}

impl Video for Prov {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds((self.till - self.fran) as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64 + self.fran;
        let (mut f, mut m, mut d, mut sm) = (self.farg.clone(), self.mask.clone(), self.id.clone(), self.smask.clone());
        self.posera(&mut sm, t);
        let min = self.posera(&mut f, t);
        self.konturdjup(&mut f);
        self.posera(&mut m, t);
        self.posera(&mut d, t);
        let (cam, kam_d) = self.kamera(t);
        let (bf, bm, bd) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam), self.renderer_id.render(&d, &cam));
        let bs = self.renderer.render(&sm, &cam);
        // varje ansikte maskas av sin egen figur i ID-bilden
        let mut maskar: Vec<Svgr<'a>> = vec![];
        let mut ansikten: Vec<Svgr<'a>> = vec![];
        for (i, (fi, mi)) in self.figurer.iter().zip(&min).enumerate() {
            if cam.project(f.world_matrix(fi.ans.huvud).w_axis.truncate(), WIDTH as f32, HEIGHT as f32).is_none_or(|q| q.x < -300. || q.x > 2220. || q.y < -300. || q.y > 1380.) { continue; }
            let tabell: String = (0..9).map(|k| if k == i + 1 { "1" } else { "0" }).collect::<Vec<_>>().join(" ");
            let (fid, mid) = (format!("id{i}"), format!("idm{i}"));
            maskar.push(fframes::svgr!(<filter id={fid.clone()} x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feComponentTransfer><feFuncR type="discrete" tableValues={tabell} /></feComponentTransfer>
                <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" />
            </filter>));
            maskar.push(fframes::svgr!(<mask id={mid.clone()}><image href={bd.href()} x="0" y="0" width="1920" height="1080" filter={format!("url(#{fid})")} /></mask>));
            let a = fi.ans.rita(&f, &cam, *mi);
            ansikten.push(fframes::svgr!(<g mask={format!("url(#{mid})")}>{a}</g>));
        }
        // skuggor: en mjuk pöl under kroppen och kontaktskuggor under tårna, svagare ju högre tån lyfts
        let mut skuggor: Vec<Svgr<'a>> = vec![];
        for fi in &self.figurer {
            let s = fi.spec.skala;
            let fot: Vec<(Vec3, f32)> = fi.tar.iter().map(|(id, y)| { let w = f.world_matrix(*id).w_axis; (vec3(w.x, 0., w.z), (w.y - y).max(0.)) }).collect();
            let lyft_min = fot.iter().map(|x| x.1).fold(f32::INFINITY, f32::min);
            let c = fot.iter().map(|x| x.0).sum::<Vec3>() / fot.len().max(1) as f32;
            let pol = (1. - lyft_min / (0.4 * s)).clamp(0.3, 1.) as f64;
            if let Some((x, y, rx, ry)) = markoval(&cam, c, 0.5 * s) { skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#pol)" opacity={pol} />)); }
            for (p, lyft) in fot {
                let o = 0.72 * (1. - lyft / (0.06 * s)).clamp(0., 1.);
                if o < 0.01 { continue; }
                if let Some((x, y, rx, ry)) = markoval(&cam, p + vec3(0., 0., 0.03 * s), 0.12 * s) {
                    skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={SKUGGA} opacity={o as f64} filter="url(#mjuk)" />)); }
            }
        }
        for sak in &SAKER {
            if !sak.fran.is_empty() && t < r(sak.fran) { continue; }
            let (dz, r_) = if sak.del.is_empty() { (0.9, 1.9) } else if sak.del == "sten_stor" { (0.2, 1.15) } else { (0.08, 0.42) };
            if let Some((x, y, rx, ry)) = markoval(&cam, vec3(sak.x, 0., sak.z + dz * sak.skala), r_ * sak.skala) { skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#pol)" />)); }
        }
        // titeln i himlen (rad 01), bokstav för bokstav i ängens bild (åker upp ur bild när kameran åker ner)
        let mut titel: Vec<Svgr<'a>> = vec![];
        if t < r("02") {
            // titeln skalad 0,66 i ängens bild, så att den ryms i den inzoomade himlen (1,6)
            const TS: f64 = 0.66;
            let w: f64 = TITEL_W.iter().sum::<f64>() * TS;
            let mut x = 960. - w / 2.;
            for (i, bw) in TITEL_W.iter().enumerate() {
                let a = 0.5 + i as f64 * 0.16;
                let s = TS * mjuk((t - a) / 0.3) * (1. + 0.25 * bump(t, a, 0.45));
                if s > 0.01 { if let Some(im) = ctx.get_image(&format!("titel-{i}.png")) {
                    let tr = format!("translate({:.1} 330) scale({:.3}) translate(-120 -200)", x + bw * TS / 2., s);
                    titel.push(fframes::svgr!(<image href={im.href()} width="240" height="260" transform={tr} />));
                } }
                x += bw * TS;
            }
        }
        // trollsländan (rad 07–09): kroppen och två vingar som slår, framför dinon
        let mut troll: Vec<Svgr<'a>> = vec![];
        if let (Some((p, hoger, op)), Some(kr), Some(vi)) = (self.trollslanda(t), ctx.get_image("trollslanda-kropp.png"), ctx.get_image("trollslanda-vinge.png")) {
            if let Some(q) = cam.project(p, WIDTH as f32, HEIGHT as f32) {
                let w = cam.pixel_size(p, 0.42, HEIGHT as f32) as f64;
                let hh = w * 400. / 1137.;
                let tr = format!("translate({:.1} {:.1}) scale({} 1)", q.x, q.y, if hoger { -1 } else { 1 });
                let vingar: Vec<Svgr<'a>> = [(-62., 0.), (-32., 0.5)].iter().map(|&(a, o): &(f64, f64)| {
                    let vt = format!("translate({:.1} {:.1}) rotate({:.1})", -w * 0.08, -hh * 0.05, a + 10. * (t * 60. + o * 3.).sin());
                    fframes::svgr!(<g transform={vt}><image href={vi.href()} x={-w * 0.03} y={-w * 0.15} width={w * 0.5} height={w * 0.21} opacity="0.85" /></g>)
                }).collect();
                troll.push(fframes::svgr!(<g transform={tr} opacity={op}>{vingar}<image href={kr.href()} x={-w * 0.42} y={-hh / 2.} width={w} height={hh} /></g>));
            }
        }
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        let Some(ang) = ctx.get_image(&self.bakgrund) else { return Svgr::empty() };
        let bm_ = bild_matris(&cam, kam_d);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs>
                <filter id="toon" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feComponentTransfer>
                        <feFuncR type="discrete" tableValues="0.8 0.9 1 1" />
                        <feFuncG type="discrete" tableValues="0.76 0.865 0.985 0.985" />
                        <feFuncB type="discrete" tableValues="0.86 0.91 0.95 0.95" />
                    </feComponentTransfer>
                    <feGaussianBlur stdDeviation="3.2" />
                </filter>
                <filter id="boil" x="-0.02" y="-0.02" width="1.04" height="1.04">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <filter id="mjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="5" /></filter>
                <radialGradient id="pol"><stop offset="0" stop-color={SKUGGA} stop-opacity="0.5" /><stop offset="0.6" stop-color={SKUGGA} stop-opacity="0.26" /><stop offset="1" stop-color={SKUGGA} stop-opacity="0" /></radialGradient>
                <filter id="dis" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.9 0 0 0 0.098  0 0.9 0 0 0.093  0 0 0.9 0 0.082  0 0 0 1 0" /></filter>
                {maskar}
            </defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            <g transform={bm_}><image href={ang.href()} x="-480" y="-270" width="2880" height="1620" />{titel}</g>
            <g style="mix-blend-mode:multiply">{skuggor}</g>
            <g filter="url(#boil)"><g filter="url(#dis)">
                <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
                <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
                <g style="mix-blend-mode:multiply"><image href={bs.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
                {ansikten}
            </g></g>
            {troll}
        </svg>)
    }
}
