//! DA-1 videoprov i ängen (2026-12-20, Sanna: "do a video test with bg"): alla DA-1-figurer i samma bild.
//! Hjälten, mamman, det gula och det blå syskonet och gästerna stegosaurusen, långhalsen och triceratopsen går in
//! från sidorna i tur och ordning, stannar, tittar mot kameran och nickar; till sist nickar alla tillsammans.
//! Varje figur har sin godkända rigg, sin ansikte.json, sin gång och sin kontur ur sin egen mapp (läses, ändras inte).
//! Receptet som familjescenen (git c0d600df3) och Mat i trädet (format/3d-dinor.md): texturen olyst, en vit ljusmask
//! genom #toon, ett konturskal per figur och 2D-ansiktet ovanpå. Nytt: en ID-bild (varje figur i sin egen röda ton) maskar
//! varje ansikte till sin egen figur, så att en figur längre bak inte ritar sitt ansikte över en som står framför.
//! Svag line boil (2,5 px, ny brusbild 6 gånger/s, CLAUDE.md) på figurerna. Flygödlan är inte med: riggen finns bara i three.js.
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde_json::Value;
use std::collections::HashMap;
use std::f64::consts::{PI, TAU};

include!("delat.rs");

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;
const LANGD: f64 = 18.6;
const PAPPER: &str = "#F6EFE4";
const KONTUR_TJOCK: f32 = 0.011;
/// konturen ritas i 2D runt varje figurs silhuett ur ID-bilden (px i 1920-bilden), i stället för 3D-skalet: skalet stack igenom
/// ytan i vecken (armhålor, krage, hals) och blinkade som korta streck (Sanna 20/12: "some lines flicker a bit")
const KONTUR_PX: f64 = 2.1;
/// hur långt skalet skjuts bort från kameran (m per skala 1); mamman i three.js: 3 cm
const KONTURDJUP: f32 = 0.03;
/// alla nickar tillsammans (två nickar) och blundar glatt
const SLUTNICK: f64 = 16.0;
/// kameran: still, från sidan (åt −x); +z är höger i bild. Matchad mot ängens bild (Sanna 20/12: "the grass overly them, so it looks
/// like they float in air"): horisonten ligger på bildrad HORISONT, så att fötterna landar på det öppna ängsgolvet nedanför
/// grästuvorna (främre raden runt y 1040, bakre runt 945) och marken krymper med djupet som i bilden
const HORISONT: f32 = 622.;
const KAM_POS: [f32; 3] = [-12.2, 2.42, 0.];
const KAM_MAL: [f32; 3] = [-12.2 + 20., 2.42 + 20. * (HORISONT - 540.) / 2015., 0.];
/// ängsgolvets skugga: grön, inte grå
const SKUGGA: &str = "#3E7A5C";
const KAM_FOV: f64 = 30.;

fn mjuk(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn v3(a: &Value) -> Vec3 { vec3(a[0].as_f64().unwrap() as f32, a[1].as_f64().unwrap() as f32, a[2].as_f64().unwrap() as f32) }
fn rot(x: f64, y: f64, z: f64) -> Quat { Quat::from_rotation_y(y as f32) * Quat::from_rotation_x(x as f32) * Quat::from_rotation_z(z as f32) }
/// blinkning: ögat stängs 0,08 s, halvt 0,05 s på var sida
fn blink(t: f64, nar: &[f64]) -> f64 { nar.iter().fold(1., |m: f64, &b| { let d = (t - b).abs(); m.min(if d < 0.08 { 0.08 } else if d < 0.15 { 0.5 } else { 1. }) }) }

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
    /// rad (avstånd från kameran) och platsen den stannar på
    x: f32,
    z: f32,
    /// +1: kommer från vänster och går åt +z; −1: från höger
    sida: f32,
    start: f64,
    /// gångens tempo: 1 = som i provsidan; högre går fortare med samma steglängd
    tempo: f64,
    gang: Gang,
    kontur: u32,
    /// halsens ben med sin del av vridningen mot kameran; det sista nickar
    hals: &'static [(&'static str, f64)],
    titt: f64,
    /// huvudet alltid lite vänt mot kameran (långhalsen, Sanna 20/12)
    vrid0: f64,
    mun_ben: Option<&'static str>,
    ogon_storlek: f64,
    mun_storlek: f32, mun_farg: &'static str, kind_farg: &'static str, tunga: &'static str, mun_id: &'static str, fransar: bool,
    blinkar: &'static [f64],
    /// skuggan under ögonen, om den ska vara en annan än i ansikte.json (gästerna med anpassad färg)
    skugga: Option<(&'static str, f64)>,
}

const SVANS: [&str; 8] = ["tail_01", "tail1", "tail2", "tail3", "tail4", "tail_04", "tail_05", "tail_06"];
const TAR: [&str; 4] = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"];

// Storlekar: hjälten 1, mamman 2,57 (Mat i trädet), syskonen 0,9 (Sanna 20/12), triceratopsen 1,35 × hjältens höjd (README).
// Färger (Sanna 20/12: "can the red dino be a bit paler red", "review color use of dinos and consider how tones can match"): gästernas texturer
// är omfärgade kopior i farg/ (farga.py i README): stegosaurusen blekare korallröd, triceratopsen pastell, långhalsen mot mint. Familjen orörd.
// Ej bestämt, valt här: stegosaurusen 1,25 × hjältens höjd (skala 1,87), långhalsen skala 2,0 (höjd 3,0, lite lägre än mamman).
const FIGURER: [Spec; 5] = [
    // bakre raden: mamman från vänster
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-mamma/mamma3-lila-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-dino/mat-i-tradet/mamma-ansikte.json"), tex: None,
        skala: 2.57, x: 3.8, z: -4.3, sida: 1., start: 5.6, tempo: 1.0,
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-mamma/dog-walk.json"), tid: 1.3, fart: 0.42, hoft: 0.7, ta: 1.0, lar: ["clavicle.L", "clavicle.R", "rearLeg.L_01", "rearLeg.R_01"] },
        kontur: 0x5E3A86, hals: &[("neck_01", 0.25), ("neck_02", 0.22), ("neck1", 0.2), ("neck2", 0.18), ("neck_05", 0.15), ("head", 0.)], titt: 1.15, vrid0: 0.,
        mun_ben: None, ogon_storlek: 1.0, mun_storlek: 1.0, mun_farg: "#4A2660", kind_farg: "#F07BB0", tunga: "#C25A8E", mun_id: "mun1", fransar: true, blinkar: &[3.0, 8.8, 13.6], skugga: None },
    // mellanraden: triceratopsen från vänster
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-triceratops/triceratops3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-triceratops/ansikte.json"), tex: Some(include_bytes!("../farg/trice.jpg")),
        skala: 1.64, x: 1.8, z: -2.6, sida: 1., start: 0.8, tempo: 1.0,
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-triceratops/cat-walk.json"), tid: 1.6, fart: 0.47, hoft: 1.0, ta: 1.0, lar: ["frontUpr.L", "clavicle.R", "rearLwr.L", "rearLwr.R"] },
        kontur: 0x2C5A86, hals: &[("neck1", 0.39), ("head", 0.61)], titt: 1.15, vrid0: 0.,
        mun_ben: None, ogon_storlek: 1.15, mun_storlek: 1.0, mun_farg: "#243A5A", kind_farg: "rgba(255,110,135,0.55)", tunga: "#E0607F", mun_id: "mun2", fransar: false, blinkar: &[2.6, 7.9, 12.4], skugga: Some(("#5E9FC6", 0.4)) },
    // främre raden: hjälten från vänster först, det blå syskonet från höger, det gula från vänster efter hjälten
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-dino/dino3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-dino/ansikte.json"), tex: Some(include_bytes!("../../../../produktion/meshy-prov/da1-dino/mat-i-tradet/media/dino-tex-krita.png")),
        skala: 1.0, x: 0., z: -0.7, sida: 1., start: 0.0, tempo: 1.25,
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-dino/meshy-gang/dog-walk.json"), tid: 1.3, fart: 0.8 * 0.85 / 1.3, hoft: 1.0, ta: 1.0, lar: ["", "", "", ""] },
        kontur: 0xB23A62, hals: &[("neck1", 0.4), ("head", 0.6)], titt: 1.15, vrid0: 0.,
        mun_ben: None, ogon_storlek: 1.0, mun_storlek: 0.46, mun_farg: "#7A2440", kind_farg: "#FF6E87", tunga: "#E0607F", mun_id: "mun4", fransar: false, blinkar: &[2.2, 7.1, 12.0], skugga: None },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-syskon-bla/syskon-bla3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-syskon-bla/ansikte.json"), tex: None,
        skala: 1.0, x: 0., z: 3.2, sida: -1., start: 1.2, tempo: 1.0,
        gang: Gang::Ik { ben: [["rearLwr.L", "rearLeg.L_03", "rearFoot.L", "rearToe.L"], ["frontUpr.L", "frontLwr.L", "frontHorselink.L", "frontToe.L"],
            ["rearLwr.R", "rearLeg.R_03", "rearFoot.R", "rearToe.R"], ["frontUpr.R", "frontLwr.R", "frontHorselink.R", "frontToe.R"]], steg: 0.55, fart: 0.5 },
        kontur: 0x2A6F74, hals: &[("neck_01", 0.2), ("neck1", 0.35), ("neck2", 0.45)], titt: 1.15, vrid0: 0.,
        mun_ben: Some("neck2"), ogon_storlek: 0.8, mun_storlek: 0.75, mun_farg: "#1F3A40", kind_farg: "rgba(240,130,150,0.45)", tunga: "#E07A8E", mun_id: "mun5", fransar: false, blinkar: &[3.7, 9.1, 13.4], skugga: None },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-syskon-gul/syskon-gul3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-syskon-gul/ansikte.json"), tex: None,
        skala: 0.9, x: 0., z: -4.4, sida: 1., start: 4.6, tempo: 1.0,
        gang: Gang::Ik { ben: [["rearLwr.L", "rearHorselink.L", "rearFoot.L", "rearToe.L"], ["frontUpr.L", "frontLeg.L_02", "frontHorselink.L", "frontToe.L"],
            ["rearLwr.R", "rearHorselink.R", "rearFoot.R", "rearToe.R"], ["frontUpr.R", "frontLeg.R_02", "frontHorselink.R", "frontToe.R"]], steg: 0.55, fart: 0.5 },
        kontur: 0xB5651D, hals: &[("neck_01", 0.4), ("neck1", 0.6)], titt: 1.15, vrid0: 0.,
        mun_ben: Some("neck1"), ogon_storlek: 0.85, mun_storlek: 0.75, mun_farg: "#5A2E1A", kind_farg: "rgba(245,120,80,0.5)", tunga: "#D9734E", mun_id: "mun6", fransar: false, blinkar: &[2.9, 8.4, 12.8], skugga: None },
];

/// sakerna i 3D (Sculta, ../../../../produktion/sculta/da1-trad och da1-sten): glb, delen (tom = alla), plats på marken (x, z),
/// vridning kring y, skala, konturfärg. Färgen är Scultas materialfärg, olyst; ljuset kommer ur ljusmasken som på figurerna
struct Sak { glb: &'static [u8], del: &'static str, x: f32, z: f32, vrid: f32, skala: f32, kontur: u32 }
const SAKER: [Sak; 3] = [
    Sak { glb: include_bytes!("../modeller/trad.glb"), del: "", x: 7.5, z: 5.2, vrid: 0.4, skala: 1.0, kontur: 0x1F5A4A },
    Sak { glb: include_bytes!("../modeller/sten.glb"), del: "sten_liten", x: -1.2, z: 1.0, vrid: 0.3, skala: 1.0, kontur: 0x6C5A8C },
    Sak { glb: include_bytes!("../modeller/sten.glb"), del: "sten_stor", x: -0.6, z: 2.6, vrid: 0.2, skala: 1.0, kontur: 0x6C5A8C },
];

/// halva bildens bredd (i världens enheter) på en rads avstånd
/// en färg blandad en bit mot papperet (konturen ska inte bli för mörk mot den mjuka ängen)
fn ljusare(c: u32, k: f32) -> Rgb {
    let f = |v: u32, p: f32| ((v & 255) as f32 * (1. - k) + p * k).round() as u32;
    Rgb::hex((f(c >> 16, 246.) << 16) | (f(c >> 8, 239.) << 8) | f(c, 228.))
}
fn halvbredd(x: f32) -> f32 { (x - KAM_POS[0]) * ((KAM_FOV / 2.).to_radians().tan() as f32) * WIDTH as f32 / HEIGHT as f32 }

struct Figur {
    spec: &'static Spec,
    rot: NodeId,
    ben: HashMap<String, NodeId>,
    ans: Ansikte,
    /// tårna och deras höjd i vila
    tar: Vec<(NodeId, f32)>,
    y0: f32,
    /// startplatsen (utanför bild), sträckan och farten i världen
    z_start: f32,
    stracka: f64,
    fart: f64,
    /// bakad gång: spåren (ben, bildrutor, vikt), cykeltid
    spar: Vec<(NodeId, Vec<Quat>, f32)>,
    cykel: f64,
    /// IK-gång: benen (övre, knä, fotled) med vilopunkter i rotens rum
    ik: Vec<([NodeId; 3], f64)>,
}

impl Figur {
    /// när den är framme (s)
    fn framme(&self) -> f64 { self.spec.start + 0.3 + self.stracka / self.fart }
    /// sträckan gången till tiden t (världens enheter)
    fn gatt(&self, t: f64) -> f64 { ((t - self.spec.start - 0.3).max(0.) * self.fart).min(self.stracka) }
    /// hur mycket gången syns: tonas in i början och ut när den är framme
    fn gar(&self, t: f64) -> f64 { let l = t - self.spec.start; mjuk(l / 0.6) * (1. - mjuk((t - (self.framme() - 0.2)) / 0.6)) }
}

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
}

/// figurens röda ton i ID-bilden (9 band; 0 och 8 = bakgrunden, som blir vit)
fn id_ton(i: usize) -> f32 { (i as f32 + 1.5) / 9. }

impl Prov {
    pub fn new() -> Self {
        let mut farg = Scene::new();
        let mut skal = vec![];
        let mut skal_far: Vec<(NodeId, NodeId, u32, u32, u32, f32)> = vec![];
        let mut figurer = vec![];
        let mut meshar = vec![];
        for spec in &FIGURER {
            let model = Model::from_gltf(spec.glb).expect("glb");
            let fore: Vec<NodeId> = farg.nodes().map(|(id, _)| id).collect();
            let inst = model.add_to(&mut farg, None);
            let b = model.bounds();
            let y0 = -b.min.y * spec.skala;
            let halv = 0.95 * spec.skala;   // Meshy normaliserar längden till 1,9
            let z_start = spec.z - spec.sida * (halvbredd(spec.x) + spec.z * spec.sida + halv + 0.4);
            farg[inst.root].scale = Vec3::splat(spec.skala);
            farg[inst.root].rotation = Quat::from_rotation_y(if spec.sida > 0. { 0. } else { PI as f32 });
            farg[inst.root].position = vec3(spec.x, y0, z_start);
            let (mid, parent) = farg.nodes().filter(|(id, _)| !fore.contains(id))
                .find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, n)| (id, n.parent())).expect("riggad mesh");
            meshar.push(mid);
            let (geo, sk, map) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.skin.clone(), m.material.map.clone()) };
            { let m = farg[mid].mesh_mut().unwrap(); let mut mat = Material::unlit(Rgb::WHITE);
                mat.map = spec.tex.and_then(|t| Texture::decode(t).ok()).map(std::sync::Arc::new).or(map); m.material = mat; m.cast_shadow = false; }
            // konturskalet sitter på en egen kopia av figuren (ett spökskelett): renderaren skinnar med benen och struntar i skalets
            // egen nod, så konturdjupet görs genom att flytta hela kopian (se konturdjup)
            let _ = (sk, parent);
            let spok = model.add_to(&mut farg, None);
            let smid = NodeId(mid.0 - inst.offset + spok.offset);
            for i in 0..spok.len { let g = NodeId(spok.offset + i); if matches!(farg[g].object, Object::Mesh(_)) { skal.push(g); if g != smid { farg[g].visible = false; } } }
            { let m = farg[smid].mesh_mut().unwrap(); m.geometry = std::sync::Arc::new(skal_tjock(&geo, KONTUR_TJOCK / spec.skala));
              m.material = Material::unlit(ljusare(spec.kontur, 0.22)).side(Side::Back); m.cast_shadow = false; m.receive_shadow = false; }
            skal_far.push((inst.root, spok.root, inst.offset, spok.offset, spok.len, spec.skala));

            let mut namn: Vec<String> = spec.hals.iter().map(|(n, _)| n.to_string()).collect();
            namn.extend(["head", "chest"].iter().chain(SVANS.iter()).chain(TAR.iter()).map(|s| s.to_string()));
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

            let (mut spar, cykel, mut ik, fart);
            spar = vec![]; ik = vec![];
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
                    cykel = tid / spec.tempo;
                    fart = f * spec.tempo * spec.skala as f64;
                }
                Gang::Ik { ben: bb, steg, fart: f } => {
                    for (i, kedja) in bb.iter().enumerate() {
                        let ids: Vec<NodeId> = kedja[..3].iter().filter_map(|n| inst.find(&farg, n)).collect();
                        if ids.len() == 3 { ik.push(([ids[0], ids[1], ids[2]], i as f64 * 0.25)); }
                    }
                    cykel = *steg;
                    fart = f * spec.skala as f64;
                }
            }
            let stracka = ((spec.z - z_start) * spec.sida) as f64;
            figurer.push(Figur { spec, rot: inst.root, ben, ans, tar, y0, z_start, stracka, fart, spar, cykel, ik });
        }
        // sakerna: varje mesh olyst i sin egen färg, ett konturskal som barn (samma form, vidgad, baksidan)
        let mut saker = vec![];
        let korn = std::sync::Arc::new(Texture::decode(include_bytes!("../modeller/kritkorn.png")).expect("kritkorn"));
        for sak in &SAKER {
            let model = Model::from_gltf(sak.glb).expect("sak glb");
            let inst = model.add_to(&mut farg, None);
            farg[inst.root].position = vec3(sak.x, 0., sak.z);
            farg[inst.root].rotation = Quat::from_rotation_y(sak.vrid);
            farg[inst.root].scale = Vec3::splat(sak.skala);
            let behall = if sak.del.is_empty() { None } else { inst.find(&farg, sak.del) };
            for i in 0..inst.len {
                let g = NodeId(inst.offset + i);
                let Some(m) = farg[g].mesh_mut() else { continue };
                if behall.is_some() && behall != Some(g) { farg[g].visible = false; continue; }
                let (geo, c) = (m.geometry.clone(), m.material.color);
                // olyst färg × kritkornet (som dinornas målade textur); ljuset kommer i toonband ur sakmasken, som på figurerna
                let mut mat = Material::unlit(c); mat.map = Some(korn.clone()); m.material = mat; m.cast_shadow = false;
                saker.push(g);
                let mut sk = Node::mesh(skal_tjock(&geo, 0.03 / sak.skala), Material::unlit(ljusare(sak.kontur, 0.22)).side(Side::Back));
                if let Some(x) = sk.mesh_mut() { x.cast_shadow = false; x.receive_shadow = false; }
                skal.push(farg.add_to(g, sk));
            }
        }
        // ljusmasken: samma scen, vit matt yta, inga skal, solen uppe till vänster och lite fyllnadsljus
        let mut mask = farg.clone();
        let mut id = farg.clone();
        // sakmasken: sakerna vita och lysta av en sol uppe till vänster bakom (som solen i bilden), figurerna vita och olysta;
        // den går genom samma #toon som figurernas ljusmask, så att sakerna får samma platta ljusband (Sanna 20/12: "more 2d look for tree")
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
        // ID-bilden: varje figur platt i sin egen röda ton
        for (i, &m) in meshar.iter().enumerate() { if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(((id_ton(i) * 255.).round() as u32) << 16)); } }
        // sakerna i ljusmasken: vita och olysta (de har eget ljus i färgbilden)
        for &m in &saker { if let Some(x) = mask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); } }
        // sakerna i ID-bilden: svarta (band 0 som bakgrunden), så att de skymmer ansiktena bakom sig
        for &m in &saker { if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(0)); } }
        // PROV_RING=1: 2D-konturen runt silhuetten i stället för skalet (avvisad 20/12: "the lines look pixalated and bad")
        if std::env::var_os("PROV_RING").is_some() { for &s in &skal { farg[s].visible = false; } }
        let p = Prov { farg, mask, smask, id, figurer, skal: skal_far, renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear),
            renderer_id: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).antialias(false) };
        if std::env::var_os("PROV_TIDER").is_some() { for f in &p.figurer { eprintln!("{}: start {:.1}, framme {:.1}, sträcka {:.2}, fart {:.2}", f.spec.mun_id, f.spec.start, f.framme(), f.stracka, f.fart); } }
        p
    }

    /// IK-gången (syskonen): som ../index.html ?gang, i rotens eget rum så att vändning och skala inte spelar roll
    fn ik(&self, sc: &mut Scene, f: &Figur, t: f64) {
        const STA: f64 = 0.55;
        const LYFT: f32 = 0.035;
        let s = f.spec.skala as f64;
        let (steg, fl) = (f.cykel, f.fart / s);
        let lt = t - f.spec.start;
        let d = |tt: f64| (f.gatt(tt + f.spec.start) / s) as f32;   // gången sträcka i modellens enheter vid gångtiden tt
        let vinkel = |v: Vec3| v.z.atan2(-v.y);
        let yz = |v: Vec3| vec3(0., v.y, v.z);
        for (ids, p) in &f.ik {
            let [o, n, fot] = *ids;
            for id in [o, n, fot] { sc[id].rotation = Quat::IDENTITY; }
            let inv = sc.world_matrix(f.rot).inverse();
            let lok = |sc: &Scene, id: NodeId| inv.transform_point3(sc.world_matrix(id).w_axis.truncate());
            let (h, k0, t0) = (lok(sc, o), lok(sc, n), lok(sc, fot));
            let x = lt.max(0.) / steg + p;
            let (varv, del) = (x.floor(), x.fract());
            let nu = d(lt);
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

    /// varje figur: går in, stannar, tittar mot kameran och nickar; andas, svänger på svansen, nickar med alla på slutet
    fn posera(&self, sc: &mut Scene, t: f64) -> Vec<Min> {
        self.figurer.iter().enumerate().map(|(i, f)| {
            let sp = f.spec;
            let fas = i as f64 * 1.7;
            let gar = f.gar(t);
            // gången
            if !f.spar.is_empty() {
                let n = f.spar[0].1.len();
                let x = (t - sp.start).max(0.) / f.cykel * n as f64;
                let (a, u) = (x.floor() as usize % n, x.fract() as f32);
                let b = (a + 1) % n;
                for (id, qs, w) in &f.spar { sc[*id].rotation = Quat::IDENTITY.slerp(qs[a].slerp(qs[b], u), gar as f32 * w); }
            }
            if !f.ik.is_empty() { self.ik(sc, f, t); }
            // titta mot kameran när den är framme, en nick; på slutet två nickar med alla
            let fr = f.framme();
            let titt = mjuk((t - fr - 0.2) / 0.6);
            let nick1 = 0.1 * fonster(t, fr + 0.9, fr + 1.5, 0.15) * (0.5 - 0.5 * (TAU * (t - fr - 0.9) / 0.6).cos());
            let nick2 = 0.1 * fonster(t, SLUTNICK, SLUTNICK + 1.2, 0.15) * (0.5 - 0.5 * (TAU * (t - SLUTNICK) / 0.6).cos());
            let svaj = 0.03 * (TAU * t / 4.1 + fas).sin() * (1. - gar);
            let nn = sp.hals.len();
            for (k, (namn, w)) in sp.hals.iter().enumerate() {
                let Some(&id) = f.ben.get(*namn) else { continue };
                // kameran står åt −x: en figur som går åt +z vrider sig med −y, en som går åt −z med +y
                let y = (-(sp.titt * titt + sp.vrid0) * w + svaj * w) * sp.sida as f64;
                let x = if k + 1 == nn { nick1 + nick2 } else { 0. };
                sc[id].rotation = sc[id].rotation * rot(x, y, 0.);
            }
            for (k, namn) in SVANS.iter().enumerate() {
                if let Some(&id) = f.ben.get(*namn) { sc[id].rotation = sc[id].rotation * rot(0., (1. - gar) * (0.05 + 0.03 * titt) * (TAU * t / 2.6 - 0.7 * k as f64 + fas).sin(), 0.); }
            }
            let andas = (TAU * t / (2.6 + 0.3 * i as f64) + fas).sin() * (1. - gar);
            if let Some(&c) = f.ben.get("chest") { sc[c].scale = Vec3::splat((1. + 0.012 * andas) as f32); }
            // roten: framåt längs z, och den lägsta tån på marken
            sc[f.rot].position = vec3(sp.x, f.y0, f.z_start + sp.sida * f.gatt(t) as f32);
            let lagst = f.tar.iter().map(|(id, y)| sc.world_matrix(*id).w_axis.y - y).fold(f32::INFINITY, f32::min);
            if lagst.is_finite() { sc[f.rot].position.y -= lagst; }
            let glad = fonster(t, SLUTNICK - 0.1, SLUTNICK + 1.7, 0.25);
            Min { oppen: blink(t, sp.blinkar), stor: 1., glad, mun: 0.12 + 0.3 * fonster(t, fr + 0.4, fr + 1.4, 0.2) + 0.15 * glad, smal: 0., ledsen: 0. }
        }).collect()
    }

    /// konturdjupet (som ?konturdjup i ../../da1-mamma/index.html): skalet skjuts bort från kameran längs synlinjen, så att vecken
    /// där det sticker igenom huden (flanken, höften, kragen i gången) hamnar bakom kroppen, medan konturen runt silhuetten och de
    /// inre linjerna (ett ben framför kroppen) blir kvar. Görs exakt som en skalning kring kameran: bilden av skalet blir densamma,
    /// bara djupet ökar med KONTURDJUP × figurens skala
    fn konturdjup(&self, sc: &mut Scene) {
        let c = Vec3::from(KAM_POS);
        for &(rot, spok, fo, so, n, skala) in &self.skal {
            // spöket får figurens pose ben för ben ...
            for i in 0..n {
                let (b, g) = (NodeId(fo + i), NodeId(so + i));
                let (p, r, s) = (sc[b].position, sc[b].rotation, sc[b].scale);
                sc[g].position = p; sc[g].rotation = r; sc[g].scale = s;
            }
            // ... och hela kopian skalas kring kameran, så att den ligger KONTURDJUP × skala längre bort men ser likadan ut
            let rw = sc.world_matrix(rot);
            let d = (rw.w_axis.truncate() - c).length().max(0.5);
            let k = (d + KONTURDJUP * skala) / d;
            let sk = Mat4::from_translation(c) * Mat4::from_scale(Vec3::splat(k)) * Mat4::from_translation(-c);
            let (s_, r, p) = (sk * rw).to_scale_rotation_translation();
            sc[spok].scale = s_; sc[spok].rotation = r; sc[spok].position = p;
        }
    }

    fn kamera(&self) -> Camera {
        Camera::perspective(KAM_FOV as f32).position(Vec3::from(KAM_POS)).look_at(Vec3::from(KAM_MAL)).clip(0.05, 80.)
    }
}

/// en cirkel med radie r på marken kring p, som oval i bild
fn markoval(cam: &Camera, p: Vec3, r: f32) -> Option<(f64, f64, f64, f64)> {
    let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32);
    let (c, a, b, n, f) = (pr(p)?, pr(p + vec3(0., 0., r))?, pr(p - vec3(0., 0., r))?, pr(p - vec3(r, 0., 0.))?, pr(p + vec3(r, 0., 0.))?);
    Some((c.x as f64, ((n.y + f.y) / 2.) as f64, ((a - b).length() / 2.) as f64, ((n.y - f.y).abs() / 2.).max(0.5) as f64))
}

impl Video for Prov {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(LANGD as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let (mut f, mut m, mut d, mut sm) = (self.farg.clone(), self.mask.clone(), self.id.clone(), self.smask.clone());
        self.posera(&mut sm, t);
        let min = self.posera(&mut f, t);
        self.konturdjup(&mut f);
        self.posera(&mut m, t);
        self.posera(&mut d, t);
        let cam = self.kamera();
        let (bf, bm, bd) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam), self.renderer_id.render(&d, &cam));
        let bs = self.renderer.render(&sm, &cam);
        if std::env::var_os("PROV_ID").is_some() { return fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><image href={bd.href()} x="0" y="0" width="1920" height="1080" /></svg>); }
        // varje ansikte maskas av sin egen figur i ID-bilden
        let mut maskar: Vec<Svgr<'a>> = vec![];
        let mut ansikten: Vec<Svgr<'a>> = vec![];
        let mut ringar: Vec<Svgr<'a>> = vec![];
        for (i, (fi, mi)) in self.figurer.iter().zip(&min).enumerate() {
            let tabell: String = (0..9).map(|k| if k == i + 1 { "1" } else { "0" }).collect::<Vec<_>>().join(" ");
            let (fid, mid) = (format!("id{i}"), format!("idm{i}"));
            maskar.push(fframes::svgr!(<filter id={fid.clone()} x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feComponentTransfer><feFuncR type="discrete" tableValues={tabell.clone()} /></feComponentTransfer>
                <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" />
            </filter>));
            maskar.push(fframes::svgr!(<mask id={mid.clone()}><image href={bd.href()} x="0" y="0" width="1920" height="1080" filter={format!("url(#{fid})")} /></mask>));
            // konturen: silhuetten vidgad KONTUR_PX, minus figuren själv och minus figurer som står närmare kameran (lägre x)
            let fram: String = (0..9).map(|k| if k >= 1 && k <= self.figurer.len() && k != i + 1 && self.figurer[k - 1].spec.x < fi.spec.x { "1" } else { "0" }).collect::<Vec<_>>().join(" ");
            let kf = ljusare(fi.spec.kontur, 0.3);
            let kfarg = format!("#{:02x}{:02x}{:02x}", (kf.r() * 255.).round() as u8, (kf.g() * 255.).round() as u8, (kf.b() * 255.).round() as u8);
            let rid = format!("ring{i}");
            maskar.push(fframes::svgr!(<filter id={rid.clone()} x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feComponentTransfer in="SourceGraphic"><feFuncR type="discrete" tableValues={tabell.clone()} /></feComponentTransfer>
                <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="a" />
                <feComponentTransfer in="SourceGraphic"><feFuncR type="discrete" tableValues={fram} /></feComponentTransfer>
                <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="fram" />
                <feMorphology in="a" operator="dilate" radius={KONTUR_PX} result="d" />
                <feComposite in="d" in2="a" operator="out" result="r1" />
                <feComposite in="r1" in2="fram" operator="out" result="r2" />
                <feFlood flood-color={kfarg} />
                <feComposite in2="r2" operator="in" />
                <feGaussianBlur stdDeviation="0.55" />
            </filter>));
            if std::env::var_os("PROV_RING").is_some() { ringar.push(fframes::svgr!(<image href={bd.href()} x="0" y="0" width="1920" height="1080" filter={format!("url(#{rid})")} />)); }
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
            if let Some((x, y, rx, ry)) = markoval(&cam, c, 0.5 * s) { skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#pol)" />)); }
            for (p, lyft) in fot {
                let o = 0.72 * (1. - (lyft - lyft_min.min(lyft)) / (0.06 * s)).clamp(0., 1.);
                if o < 0.01 { continue; }
                if let Some((x, y, rx, ry)) = markoval(&cam, p + vec3(0., 0., 0.03 * s), 0.12 * s) {
                    skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={SKUGGA} opacity={o as f64} filter="url(#mjuk)" />)); }
            }
        }
        // sakernas skuggor: en mjuk pöl på marken under var och en (trädet lite åt höger, bort från solen)
        for sak in &SAKER {
            let (dz, r) = if sak.del.is_empty() { (0.9, 1.9) } else if sak.del == "sten_stor" { (0.2, 1.15) } else { (0.08, 0.42) };
            if let Some((x, y, rx, ry)) = markoval(&cam, vec3(sak.x, 0., sak.z + dz), r * sak.skala) { skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#pol)" />)); }
        }
        // line boil: 2,5 px, ny brusbild 6 gånger/s (CLAUDE.md); kameran står still, så skalan är fast
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        let Some(ang) = ctx.get_image("ang.jpg") else { return Svgr::empty() };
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
            <image href={ang.href()} x="0" y="0" width="1920" height="1080" />
            <g style="mix-blend-mode:multiply">{skuggor}</g>
            <g filter="url(#boil)"><g filter="url(#dis)">
                <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
                <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
                <g style="mix-blend-mode:multiply"><image href={bs.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
                {ansikten}
            </g>{ringar}</g>
        </svg>)
    }
}
