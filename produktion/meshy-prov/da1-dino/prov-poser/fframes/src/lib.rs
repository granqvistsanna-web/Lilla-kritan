//! DA-1-hjälten: poser och rörelser för berättelser (prov 2026-12-20).
//! Samma dino som Mat i trädet (../../dino3-rigg.glb, toon, kontur, 2D-ansiktet ur ../../ansikte.json), men varje rörelse är en
//! egen bit: `POSE=sitta cargo run --release -- …` ger bara den, utan POSE kommer alla efter varandra (kontaktarket).
//! Benen har ingen vila-rotation: X nickar och svingar benen (negativt = framåt/uppåt), Y vrider (negativt = mot kameran),
//! Z rullar. Dinon tittar mot +Z. Vänster (L) är bortre sidan, höger (R) närmast kameran.
//! Kroppen sätts på marken med sin lägsta punkt (huden räknad på CPU:n), så att inget går genom marken, och fötter som ska
//! stå still (`fast`) hålls kvar där de stod.
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde_json::Value;
use std::collections::HashMap;
use std::f64::consts::{PI, TAU};

mod ansikte;
use ansikte::*;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;
const PAPPER: &str = "#F6EFE4";
const KONTUR: u32 = 0xB23A62;
const KONTUR_TJOCK: f32 = 0.011;
const MUN_STORLEK: f32 = 0.46;
/// hundgången (Meshy Dog-Walk, ../../meshy-gang/dog-walk.json): en cykel på PRESET_TID s, kroppen PRESET_FART m/s
const PRESET_TID: f64 = 1.3;
const PRESET_FART: f64 = 0.8 * 0.85 / PRESET_TID;
/// springet i Mat i trädet: samma gång 1,8 gånger fortare
const SPRING: f64 = 1.8;

/// rörelserna i kontaktarkets ordning: (namn, längd s, stillbildens tid s)
pub const RORELSER: [(&str, f64, f64); 24] = [
    ("sta", 3.0, 1.5), ("sitta", 5.0, 2.6), ("ligga", 6.5, 3.2), ("sova", 12.0, 6.4), ("kura", 7.5, 4.2),
    ("stracka", 5.0, 2.5), ("titta-under", 5.0, 2.6), ("titta-bakom", 5.0, 2.5), ("nosa", 5.0, 2.4), ("gladhopp", 4.5, 2.17),
    ("skaka-nej", 4.5, 1.72), ("luta-huvud", 4.5, 2.3), ("vifta", 4.5, 2.05), ("titta-fram", 6.0, 3.6), ("vinka", 6.5, 3.25),
    ("stampa", 5.0, 1.95), ("vanda", 6.5, 3.0), ("springa", 4.0, 1.75), ("tassa", 6.5, 2.3), ("ramla", 7.0, 2.4),
    // spelade små scener (Sanna 20/12: personlighet, förväntan, drama): nyfiken, lättdistraherad, liten men modig
    ("scen-blomman", 11.0, 4.0), ("scen-fjarilen", 10.5, 5.0), ("scen-bladet", 12.0, 8.6), ("scen-somnig", 13.0, 1.5),
];
/// antal enskilda poser (kontaktarket); resten är scener
pub const ENSKILDA: usize = 20;

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
/// 0 → 1 mellan a och a + d, 1 → 0 mellan b och b + d
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn v3(a: &Value) -> Vec3 { vec3(a[0].as_f64().unwrap() as f32, a[1].as_f64().unwrap() as f32, a[2].as_f64().unwrap() as f32) }
fn rot(x: f64, y: f64, z: f64) -> Quat { Quat::from_rotation_y(y as f32) * Quat::from_rotation_x(x as f32) * Quat::from_rotation_z(z as f32) }
/// efterdrag: en del som fortsätter och klingar av när kroppen stannat vid t0 (kammen, huvudet, svansen)
fn efter(u: f64, t0: f64, f: f64, d: f64) -> f64 { if u < t0 { 0. } else { (TAU * f * (u - t0)).sin() * (-d * (u - t0)).exp() } }
/// en lugn väg genom nycklar (tid, punkt), mjuk mellan varje
fn bana(u: f64, k: &[(f64, Vec3)]) -> Vec3 {
    if u <= k[0].0 { return k[0].1; }
    for w in k.windows(2) { if u <= w[1].0 { return w[0].1.lerp(w[1].1, mjuk((u - w[0].0) / (w[1].0 - w[0].0)) as f32); } }
    k[k.len() - 1].1
}
/// ett lugnt hopp: sats (ihoptryckt) från s0, frånskjut h1, landning h2, höjd m. Ger (luft, ihoptryckning, benen indragna)
fn hopp(u: f64, s0: f64, h1: f64, h2: f64, hojd: f64) -> (f64, f64, f64) {
    let sats = mjuk((u - s0) / (h1 - 0.05 - s0).max(0.05)) * (1. - mjuk((u - (h1 - 0.05)) / 0.07));
    let x = kl((u - h1) / (h2 - h1));
    let luft = if u > h1 && u < h2 { 4. * hojd * x * (1. - x) } else { 0. };
    let indrag = if u > h1 && u < h2 { (PI * x).sin() } else { 0. };
    let land = if u > h2 { (PI * kl((u - h2) / 0.4)).sin() } else { 0. };
    (luft, (sats + 0.8 * land).min(1.), indrag)
}

/// blinkning: ögat stängs 0,08 s, halvt 0,05 s på var sida
fn blink(t: f64, nar: &[f64]) -> f64 { nar.iter().fold(1., |m: f64, &b| { let d = (t - b).abs(); m.min(if d < 0.08 { 0.08 } else if d < 0.15 { 0.5 } else { 1. }) }) }

#[derive(Clone)]
struct Punkt { ben: NodeId, p: Vec3, n: Vec3, #[allow(dead_code)] r: f64 }

/// ansiktets läge i en bildruta
#[derive(Clone, Copy)]
struct Min { oppen: f64, stor: f64, glad: f64, mun: f64, smal: f64, ledsen: f64 }
const LUGN: Min = Min { oppen: 1., stor: 1., glad: 0., mun: 0.05, smal: 0., ledsen: 0. };

/// benen per ben: (övre, nedre, tå). Bortre (L) först, sedan närmre (R). Det högra bakbenets övre ben heter rearLwr.R i Meshys rigg
const FRAM: [(&str, &str, &str); 2] = [("frontLeg.L_01", "frontLwr.L", "frontToe.L"), ("frontLeg.R_01", "frontLwr.R", "frontToe.R")];
const BAK: [(&str, &str, &str); 2] = [("rearLeg.L_01", "rearHorselink.L", "rearToe.L"), ("rearLwr.R", "rearHorselink.R", "rearToe.R")];
const SVANS: [&str; 4] = ["tail_01", "tail3", "tail4", "tail_04"];

#[derive(Clone, Copy, PartialEq)]
enum Piv { Mitt, Framtar, Baktar }

/// en pose i en bildruta: benens vridning, kroppens vridning kring en vridpunkt, lyft, fötter som står kvar, ansiktet
#[derive(Clone)]
struct Stall {
    r: HashMap<&'static str, [f64; 3]>,
    kropp: [f64; 3],
    piv: Piv,
    /// lyft över marken efter att kroppen satts på marken (hopp)
    lyft: f64,
    /// ihoptryckning (hopp): 1 − 0,07·tryck på höjden
    tryck: f64,
    /// tårna som ska stå kvar där de står i vila
    fast: Vec<&'static str>,
    /// kroppen framåt (m), springet
    z: f64,
    /// fötter med mål i världen (tå, tåns läge, fotens vridning kring Y, vikt 0–1): benet räknas så att tån når dit (`fotter`)
    fot: Vec<(&'static str, Vec3, f64, f64)>,
    /// kroppen sänks (m) innan fötterna sätts, så att benen böjs (smyga)
    sank: f64,
    /// huvudet sträcks (m i huvudbenets rum)
    hals: Vec3,
    /// hundgångens bildruta och inblandning
    gang: Option<(f64, f64)>,
    andas: f64,
    /// ett djupt andetag (bröstet sväller), 0–1
    blas: f64,
    min: Min,
    saker: Vec<Sak>,
}

/// rekvisita i 2D, projicerad ur 3D-punkter: blomman, fjärilen (punkt, vingarna öppna 0–1), bladet (punkt, i munnen)
#[derive(Clone, Copy)]
enum Sak { Blomma(Vec3), Fjaril(Vec3, f64), Kvist(Vec3, f64, bool), BladIMun, Buske }
/// säkra lägen per ben (grader, X, Y, Z) ur riggtestet 20/12 (prov-rigg/README.md). Y−: mot kameran (huvudet tål −90 dit)
const GRANSER: [(&str, [(f64, f64); 3]); 22] = [
    ("neck1", [(-30., 30.), (-40., 40.), (-20., 20.)]), ("head", [(-30., 40.), (-90., 60.), (-25., 25.)]),
    ("tail_01", [(-20., 45.), (-45., 45.), (-20., 20.)]), ("tail3", [(-45., 45.), (-45., 45.), (-20., 20.)]),
    ("tail4", [(-10., 20.), (-20., 20.), (-20., 20.)]), ("tail_04", [(-10., 20.), (-20., 20.), (-20., 20.)]),
    ("frontLeg.L_01", [(-45., 20.), (-15., 15.), (-10., 15.)]), ("frontLeg.R_01", [(-45., 20.), (-15., 15.), (-15., 10.)]),
    ("frontLwr.L", [(-45., 45.), (-15., 15.), (-15., 15.)]), ("frontLwr.R", [(-45., 45.), (-15., 15.), (-15., 15.)]),
    ("frontToe.L", [(-30., 30.), (-15., 15.), (-15., 15.)]), ("frontToe.R", [(-30., 30.), (-15., 15.), (-15., 15.)]),
    ("rearLeg.L_01", [(-30., 30.), (-15., 15.), (-20., 20.)]), ("rearLwr.R", [(-30., 30.), (-15., 15.), (-20., 20.)]),
    ("rearHorselink.L", [(-45., 45.), (-15., 15.), (-15., 15.)]), ("rearHorselink.R", [(-45., 45.), (-15., 15.), (-15., 15.)]),
    ("rearToe.L", [(-30., 30.), (-15., 15.), (-15., 15.)]), ("rearToe.R", [(-30., 30.), (-15., 15.), (-15., 15.)]),
    ("chest", [(-10., 10.), (-15., 15.), (-10., 10.)]), ("hips", [(-10., 10.), (-10., 10.), (-10., 10.)]),
    ("head_02", [(0., 0.), (0., 0.), (0., 0.)]), ("head_01", [(0., 0.), (0., 0.), (0., 0.)]),
];

/// dino5 (hjältens rigg sedan 20/12) som standard; RIGG=dino4 eller dino3 för jämförelse
fn dino5() -> bool { !std::env::var("RIGG").is_ok_and(|r| r == "dino4" || r == "dino3") }
/// gränserna för ett ben (grader) i den rigg som används: dino5 viker knän och hasor längre (riggtestet 20/12)
fn grans(n: &str) -> Option<[(f64, f64); 3]> {
    let mut g = GRANSER.iter().find(|(b, _)| *b == n)?.1;
    if dino5() {
        if n.starts_with("frontLwr") { g[0].1 = 90.; }
        if n.starts_with("rearHorselink") { g[0].1 = 110.; }
        if n.starts_with("frontLeg") { g[0].1 = 35.; }
        if n.starts_with("rearLeg") || n.starts_with("rearLwr") { g[0].0 = -55.; }
    }
    Some(g)
}

/// scen-bladet: när munnen når bladet (mitt i hoppet)
const BETT: f64 = 7.625;
impl Stall {
    fn ny() -> Self { Stall { r: HashMap::new(), kropp: [0.; 3], piv: Piv::Mitt, lyft: 0., tryck: 0., fast: vec![], z: 0., fot: vec![], sank: 0., hals: Vec3::ZERO, gang: None, andas: 1., blas: 0., min: LUGN, saker: vec![] } }
    fn v(&mut self, n: &'static str, x: f64, y: f64, z: f64) { let e = self.r.entry(n).or_insert([0.; 3]); e[0] += x; e[1] += y; e[2] += z; }
}

pub struct Dino {
    farg: Scene,
    mask: Scene,
    rot: NodeId,
    vila_y: f32,
    ben: HashMap<String, NodeId>,
    #[allow(dead_code)]
    tar: Vec<(NodeId, f32)>,
    /// tårnas läge i vila (världen), för `fast`
    tar_vila: HashMap<&'static str, Vec3>,
    /// huden på CPU:n (var 5:e punkt): position, leder, vikter; lederna och deras inversa bindmatriser
    hud: Vec<(Vec3, [u16; 4], [f32; 4])>,
    leder: Vec<NodeId>,
    ibm: Vec<Mat4>,
    huvud: NodeId,
    huvud_vila: Vec3,
    gang: (Vec<(NodeId, Vec<Quat>)>, Vec<f32>),
    ans: Ansikte,
    /// POSE=namn: bara den rörelsen
    bara: Option<usize>,
    profil: bool,
    /// blommans huvud (scen-blomman) och bladet (scen-bladet), mätta ur dinons mun i new()
    blomma: Vec3,
    blad: Vec3,
    /// spökskelettet för konturdjupet: (rot, figurens första nod, spökets första nod, antal noder), och djupet (m)
    spok: (NodeId, u32, u32, u32),
    djup: f32,
    renderer: Renderer,
}

/// konturdjupet (riggtestet: 0,03, rent bakben till +45° och inga sprickor vid frambenens axlar)
const KONTURDJUP: f32 = 0.03;

impl Dino {
    /// spöket får figurens pose ben för ben och skalas kring kameran, så att skalet ligger `djup` längre bort men ser likadant ut
    fn konturdjup(&self, sc: &mut Scene, c: Vec3) {
        let (rot, fo, so, n) = self.spok;
        if self.djup <= 0. { return; }
        for i in 0..n { let (b, g) = (NodeId(fo + i), NodeId(so + i)); let (p, r, s) = (sc[b].position, sc[b].rotation, sc[b].scale);
            sc[g].position = p; sc[g].rotation = r; sc[g].scale = s; }
        let rw = sc.world_matrix(self.rot);
        let d = (rw.w_axis.truncate() - c).length().max(0.5);
        let k = (d + self.djup) / d;
        let sk = Mat4::from_translation(c) * Mat4::from_scale(Vec3::splat(k)) * Mat4::from_translation(-c);
        let (s_, r, p) = (sk * rw).to_scale_rotation_translation();
        sc[rot].scale = s_; sc[rot].rotation = r; sc[rot].position = p;
    }

    pub fn new() -> Self {
        // dino5 (dino4 + knälagningen, hjältens rigg sedan 20/12) som standard; RIGG=dino4/dino3 för jämförelse
        let model = Model::from_gltf(match std::env::var("RIGG").as_deref() {
            Ok("dino3") => &include_bytes!("../../../dino3-rigg.glb")[..],
            Ok("dino4") => &include_bytes!("../../../prov-rigg/dino4-rigg.glb")[..],
            _ => &include_bytes!("../../../dino5-rigg.glb")[..],
        }).expect("riggen");
        let mut farg = Scene::new();
        let inst = model.add_to(&mut farg, None);
        let b = model.bounds();
        let vila_y = -b.min.y;
        farg[inst.root].position = vec3(0., vila_y, 0.);
        let (mid, parent) = farg.nodes().find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, n)| (id, n.parent())).expect("riggad mesh");
        let (geo, skin, map) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.skin.clone(), m.material.map.clone()) };
        { let m = farg[mid].mesh_mut().unwrap(); let mut mat = Material::unlit(Rgb::WHITE);
            // kritkorn, kritdrag och papperets tand inbakade i texturen (samma fil som Mat i trädet)
            mat.map = Texture::decode(include_bytes!("../../../mat-i-tradet/media/dino-tex-krita.png")).ok().map(std::sync::Arc::new).or(map); m.material = mat; m.cast_shadow = false; }
        let mut skal = Node::mesh(skal_geometri(&geo), Material::unlit(Rgb::hex(KONTUR)).side(Side::Back)).named("skal");
        if let Some(m) = skal.mesh_mut() { m.skin = skin.clone(); m.cast_shadow = false; m.receive_shadow = false; }
        let sid = match parent { Some(p) => farg.add_to(p, skal), None => farg.add(skal) };
        // konturdjupet: skalet på en egen kopia av figuren (ett spökskelett) som skalas kring kameran varje bildruta (som det blå
        // syskonet), så att vecken där skalet sticker genom huden hamnar bakom kroppen. DJUP=0 stänger av
        let djup = std::env::var("DJUP").map_or(KONTURDJUP, |d| d.parse().unwrap());
        let spok = model.add_to(&mut farg, None);
        let smid = NodeId(mid.0 - inst.offset + spok.offset);
        for i in 0..spok.len { let g = NodeId(spok.offset + i); if matches!(farg[g].object, Object::Mesh(_)) && g != smid { farg[g].visible = false; } }
        { let m = farg[smid].mesh_mut().unwrap(); m.geometry = std::sync::Arc::new(skal_geometri(&geo));
          m.material = Material::unlit(Rgb::hex(KONTUR)).side(Side::Back); m.cast_shadow = false; m.receive_shadow = false; }
        if djup > 0. { farg[sid].visible = false; } else { farg[smid].visible = false; }
        let ben: HashMap<String, NodeId> = ["root", "spine_04", "hips", "chest", "neck1", "head", "frontLeg.L_01", "frontLwr.L", "frontLeg.R_01", "frontLwr.R",
            "rearLeg.L_01", "rearHorselink.L", "rearLwr.R", "rearHorselink.R", "tail_01", "tail3", "tail4", "tail_04",
            "frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"]
            .iter().filter_map(|n| inst.find(&farg, n).map(|id| (n.to_string(), id))).collect();
        let a: Value = serde_json::from_str(include_str!("../../../ansikte.json")).expect("ansikte.json");
        let las = |k: &str| -> Vec<Punkt> { a[k].as_array().unwrap().iter().filter_map(|p| Some(Punkt {
            ben: { let n = p["ben"].as_str()?; inst.find(&farg, n).or_else(|| inst.find(&farg, &n.replace("LegR_", "Leg.R_").replace("LegL_", "Leg.L_")))? }, p: v3(&p["p"]), n: v3(&p["n"]), r: p["r"].as_f64().unwrap_or(1.) })).collect() };
        let (ogon, kinder) = (las("ogon"), las("kinder"));
        let mut nos = las("nos");
        if nos.len() == 2 { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -0.03 } else { 0.03 }, 0., 0.); } }
        let tar: Vec<(NodeId, f32)> = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"].iter().filter_map(|n| inst.find(&farg, n)).map(|id| (id, farg.world_matrix(id).w_axis.y)).collect();
        let tar_vila = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"].iter().map(|n| (*n, farg.world_matrix(ben[*n]).w_axis.truncate())).collect();
        let mun: Vec<Vec3> = a["mun"].as_array().unwrap().iter().map(v3).collect();
        let huvud = ben["head"];
        let s = a["skala"].as_f64().unwrap() / 1.9;
        let huvud_vila = farg[huvud].position;
        let gang = {
            let g: Value = serde_json::from_str(include_str!("../../../meshy-gang/dog-walk.json")).expect("dog-walk.json");
            let q = |v: &Value| Quat::from_xyzw(v[0].as_f64().unwrap() as f32, v[1].as_f64().unwrap() as f32, v[2].as_f64().unwrap() as f32, v[3].as_f64().unwrap() as f32);
            let spar = g["ben"].as_object().unwrap().iter().filter_map(|(k, v)| Some((*ben.get(k.as_str())?, v.as_array()?.iter().map(q).collect::<Vec<_>>()))).collect();
            let hojd = g["ben"]["root_y"].as_array().unwrap().iter().map(|v| v.as_f64().unwrap() as f32).collect();
            (spar, hojd)
        };
        let ans = Ansikte { ogon, nos, kinder, mun, huvud, s, mun_storlek: MUN_STORLEK, mun_farg: "#7A2440", kind_farg: "#FF6E87", tunga: "#E0607F",
            mun_id: "munhal", fransar: false, skugga: "#D46389", skugg_mask: "dinoskugg" };
        // huden på CPU:n för markkontakten
        let sw = geo.skin.as_ref().expect("hudvikter");
        let hud = (0..geo.positions.len()).step_by(5).map(|i| (geo.positions[i], sw.joints[i], sw.weights[i])).collect();
        let sk = skin.expect("skelett");
        let (leder, ibm) = (sk.joints.clone(), sk.inverse_bind_matrices.to_vec());
        let bara = std::env::var("POSE").ok().map(|p| RORELSER.iter().position(|r| r.0 == p).unwrap_or_else(|| panic!("ingen rörelse {p}")));
        let profil = std::env::var("KAMERA").is_ok_and(|k| k == "profil");
        let mut mask = farg.clone();
        mask[sid].visible = false;
        mask[smid].visible = false;
        { let m = mask[mid].mesh_mut().unwrap(); m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); }
        // solen som i ängen: lågt till vänster i bild, lite mot kameran
        mask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-3.2, 2.6, -1.5))));
        mask.add(Node::light(Light::ambient(Rgb::WHITE, 0.45)));
        let mut d = Self { spok: (spok.root, inst.offset, spok.offset, spok.len), djup, farg, mask, rot: inst.root, vila_y, ben, tar, tar_vila, hud, leder, ibm, huvud, huvud_vila, gang, ans, bara, profil,
            blomma: vec3(0., 0.3, 0.9), blad: vec3(0., 1.6, 0.6), renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear) };
        let nr = |n: &str| RORELSER.iter().position(|r| r.0 == n).unwrap();
        // blomman där nosen är när dinon nosar första gången; bladet där munnen når i hoppet (två varv: blicken följer bladet)
        let mut sc = d.farg.clone(); let st = d.pose(nr("scen-blomman"), 3.2); d.stall(&mut sc, &st);
        d.blomma = d.mun_varld(&sc) + vec3(0., -0.05, 0.07);
        for _ in 0..2 { let mut sc = d.farg.clone(); let st = d.pose(nr("scen-bladet"), BETT); d.stall(&mut sc, &st); d.blad = d.mun_varld(&sc) + vec3(0., 0.03, 0.04); }
        if std::env::var_os("DINO_MATT").is_some() { eprintln!("blomman {:?}, bladet {:?}", d.blomma, d.blad); }
        if std::env::var_os("VINKLAR").is_some() { d.vinklar(); std::process::exit(0); }
        if std::env::var_os("GLID").is_some() { d.glid(); std::process::exit(0); }
        if let Ok(t) = std::env::var("MARK") { d.mark(t.parse().unwrap()); std::process::exit(0); }
        d
    }

    /// VINKLAR=1: varje rörelse mot riggtestets säkra lägen (prov-rigg/README.md), det värsta per ben och axel
    fn vinklar(&self) {
        for (i, (namn, l, _)) in RORELSER.iter().enumerate() {
            let mut varst: HashMap<(&str, usize), (f64, f64, f64)> = HashMap::new();
            let n = (l * 30.) as usize;
            for k in 0..=n {
                let u = *l * k as f64 / n as f64;
                let st = self.pose(i, u);
                for (ben, v) in &st.r {
                    let Some(g) = grans(ben) else { continue };
                    for ax in 0..3 {
                        let d = v[ax].to_degrees(); let (lo, hi) = g[ax];
                        let over = (lo - d).max(d - hi);
                        let e = varst.entry((*ben, ax)).or_insert((f64::MIN, 0., 0.));
                        if over > e.0 { *e = (over, d, u); }
                    }
                }
            }
            let mut ut: Vec<_> = varst.into_iter().filter(|(_, v)| v.0 > 2.).collect();
            ut.sort_by(|a, b| b.1 .0.partial_cmp(&a.1 .0).unwrap());
            for ((ben, ax), (over, d, u)) in ut { println!("{namn:14} {ben:16} {} {d:7.0}° vid {u:5.2}s  ({over:+.0}° utanför)", ["X", "Y", "Z"][ax]); }
        }
    }

    /// GLID=1 [POSE=…]: hur långt varje tå glider längs marken medan den står på den (mm, summa och värsta bildruta, 30 bilder/s)
    fn glid(&self) {
        let tar = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"];
        for (i, (namn, l, _)) in RORELSER.iter().enumerate() {
            if self.bara.is_some_and(|b| b != i) { continue; }
            let mut forra: Option<Vec<Vec3>> = None; let (mut summa, mut varst) = ([0f32; 4], [0f32; 4]);
            for k in 0..=(l * 30.) as usize {
                let mut sc = self.farg.clone(); self.stall(&mut sc, &self.pose(i, k as f64 / 30.));
                let nu: Vec<Vec3> = tar.iter().map(|n| sc.world_matrix(self.ben[*n]).w_axis.truncate()).collect();
                if let Some(f) = &forra { for j in 0..4 {
                    let nere = |p: Vec3| p.y - self.tar_vila[tar[j]].y < 0.008;
                    if nere(nu[j]) && nere(f[j]) { let d = vec3(nu[j].x - f[j].x, 0., nu[j].z - f[j].z).length() * 1000.; summa[j] += d; varst[j] = varst[j].max(d); }
                } }
                if let Some(Ok(fil)) = std::env::var_os("GLID").map(|v| v.into_string()) { if fil != "1" {
                    use std::io::Write;
                    let mut f = std::fs::OpenOptions::new().create(true).append(true).open(&fil).unwrap();
                    for j in 0..4 { writeln!(f, "{namn},{:.3},{},{:.4},{:.4},{}", k as f64 / 30., tar[j], nu[j].x, nu[j].z, (nu[j].y - self.tar_vila[tar[j]].y < 0.008) as u8).unwrap(); }
                } }
                forra = Some(nu);
            }
            println!("{namn:14} {}", tar.iter().enumerate().map(|(j, n)| format!("{n} {:4.0} ({:2.0})", summa[j], varst[j])).collect::<Vec<_>>().join("  "));
        }
    }

    /// MARK=sekund POSE=…: hur högt över marken varje kroppsdel ligger (lägsta hudpunkt per led, cm): vilar dinon på magen och
    /// flanken eller står den på fötterna?
    fn mark(&self, t: f64) {
        let i = self.bara.expect("POSE=…");
        let mut sc = self.farg.clone(); self.stall(&mut sc, &self.pose(i, t));
        let m: Vec<Mat4> = self.leder.iter().zip(&self.ibm).map(|(j, b)| sc.world_matrix(*j) * *b).collect();
        let mut min: std::collections::BTreeMap<String, f32> = Default::default();
        for (p, j, w) in &self.hud {
            let q = (0..4).map(|k| m[j[k] as usize].transform_point3(*p) * w[k]).fold(Vec3::ZERO, |a, b| a + b);
            let k = (0..4).max_by(|a, b| w[*a].partial_cmp(&w[*b]).unwrap()).unwrap();
            let n = sc[self.leder[j[k] as usize]].name.as_deref().unwrap_or("?").to_string();
            let e = min.entry(n).or_insert(f32::MAX); *e = e.min(q.y);
        }
        let mut v: Vec<_> = min.into_iter().collect(); v.sort_by(|a, b| a.1.partial_cmp(&b.1).unwrap());
        for (n, y) in v.iter().take(14) { println!("{n:18} {:5.1} cm", y * 100.); }
    }

    /// munnens mitt i världen
    fn mun_varld(&self, sc: &Scene) -> Vec3 { sc.world_matrix(self.huvud).transform_point3(self.ans.mun[self.ans.mun.len() / 2]) }

    /// halsen och huvudet vänds mot en punkt (ungefär: huvudet antas sitta 0,95 m upp, 0,45 m före roten)
    fn titta(s: &mut Stall, mal: Vec3, w: f64) {
        let h = vec3(0., 0.95, s.z as f32 + 0.45);
        let d = mal - h;
        let yaw = (d.x as f64).atan2(d.z as f64).clamp(-1.3, 1.3);
        let pitch = (-(d.y as f64).atan2((d.x as f64).hypot(d.z as f64))).clamp(-1.0, 0.7);
        s.v("neck1", 0.45 * pitch * w, 0.45 * yaw * w, 0.); s.v("head", 0.55 * pitch * w, 0.55 * yaw * w, 0.);
    }

    /// (rörelsens nummer, tiden i den) för videons tid t
    fn var(&self, t: f64) -> (usize, f64) {
        if let Some(i) = self.bara { return (i, t); }
        let mut a = 0.;
        for (i, r) in RORELSER.iter().enumerate() { if t < a + r.1 || i == RORELSER.len() - 1 { return (i, t - a); } a += r.1; }
        unreachable!()
    }

    /// huden i världen: lägsta punkten, och punkterna nära marken (för kontaktskuggan)
    fn huden(&self, sc: &Scene) -> (f32, Vec<Vec3>) {
        let m: Vec<Mat4> = self.leder.iter().zip(&self.ibm).map(|(j, b)| sc.world_matrix(*j) * *b).collect();
        let pts: Vec<Vec3> = self.hud.iter().map(|(p, j, w)| (0..4).map(|k| m[j[k] as usize].transform_point3(*p) * w[k]).fold(Vec3::ZERO, |a, b| a + b)).collect();
        let lagst = pts.iter().map(|p| p.y).fold(f32::MAX, f32::min);
        (lagst, pts.into_iter().filter(|p| p.y < lagst + 0.035).collect())
    }

    /// sätter posen i scenen och kroppen på marken; ger kroppens läge och marknära hud
    fn stall(&self, sc: &mut Scene, s: &Stall) -> (Vec3, Vec<Vec3>) {
        for n in self.ben.values() { sc[*n].rotation = Quat::IDENTITY; }
        let vild = std::env::var_os("VILD").is_some();
        for (n, v) in &s.r { if let Some(&id) = self.ben.get(*n) {
            let mut v = *v;
            if !vild { if let Some(g) = grans(n) {
                for a in 0..3 { v[a] = v[a].clamp(g[a].0.to_radians(), g[a].1.to_radians()); }
            } }
            sc[id].rotation = rot(v[0], v[1], v[2]);
        } }
        // NOLL="rearToe.L,…": de benen i vila (felsökning: vad sticker genom vad)
        if let Ok(noll) = std::env::var("NOLL") { for n in noll.split(',') { if let Some(&id) = self.ben.get(n) { sc[id].rotation = Quat::IDENTITY; } } }
        let mut bas = vec3(0., self.vila_y - s.sank as f32, s.z as f32);
        if let Some((x, ut)) = s.gang {
            // hundgången blandas in; halsen och huvudet läggs ovanpå
            let (spar, hojd) = &self.gang;
            let n = hojd.len();
            let x = x / PRESET_TID * n as f64;
            let (i, u) = (x.floor() as usize % n, x.fract() as f32);
            let k = (i + 1) % n;
            let nacke = self.ben.get("neck1").copied();
            for (id, qs) in spar {
                let g = Quat::IDENTITY.slerp(qs[i].slerp(qs[k], u), ut as f32);
                sc[*id].rotation = if Some(*id) == nacke || *id == self.huvud { g * sc[*id].rotation } else { g * sc[*id].rotation };
            }
            bas.y += (hojd[i] + (hojd[k] - hojd[i]) * u) * ut as f32;
        }
        let andas = (TAU * s.andas).sin();
        let bro = 1. + 0.016 * andas + 0.05 * s.blas;
        if let Some(&c) = self.ben.get("chest") { sc[c].scale = Vec3::splat(bro as f32); }
        if let Some(&n) = self.ben.get("neck1") { sc[n].scale = Vec3::splat((1. / bro) as f32); }
        sc[self.huvud].position = self.huvud_vila + s.hals;
        // kroppen vrids kring vridpunkten (i vila, kroppens eget rum)
        let piv = match s.piv {
            Piv::Mitt => vec3(0., 0.45, 0.),
            Piv::Framtar => (self.tar_vila["frontToe.L"] + self.tar_vila["frontToe.R"]) * 0.5 - vec3(0., self.vila_y, 0.),
            Piv::Baktar => (self.tar_vila["rearToe.L"] + self.tar_vila["rearToe.R"]) * 0.5 - vec3(0., self.vila_y, 0.),
        };
        let q = rot(s.kropp[0], s.kropp[1], s.kropp[2]);
        sc[self.rot].rotation = q;
        sc[self.rot].position = bas + piv - q * piv;
        sc[self.rot].scale = vec3((1. + 0.025 * s.tryck) as f32, (1. - 0.07 * s.tryck) as f32, (1. + 0.025 * s.tryck) as f32);
        // fötter som står kvar: medelpunkten av de tårna flyttas tillbaka dit de stod (i marken: bara x och z)
        if !s.fast.is_empty() {
            let nu = s.fast.iter().map(|n| sc.world_matrix(self.ben[*n]).w_axis.truncate()).fold(Vec3::ZERO, |a, b| a + b) / s.fast.len() as f32;
            let da = s.fast.iter().map(|n| self.tar_vila[*n]).fold(Vec3::ZERO, |a, b| a + b) / s.fast.len() as f32 + vec3(0., 0., s.z as f32);
            sc[self.rot].position += vec3(da.x - nu.x, 0., da.z - nu.z);
        }
        self.fotter(sc, s);
        // den lägsta punkten på huden på marken
        let (lagst, _) = self.huden(sc);
        sc[self.rot].position.y -= lagst;
        sc[self.rot].position.y += s.lyft as f32;
        let (_, nara) = self.huden(sc);
        (sc[self.rot].position, nara)
    }

    /// fötter som står still där de står i vila (vifta, titta-bakom, sitta …): benen räknas ur dem i `fotter`, så att kroppen
    /// kan vicka, vridas eller sätta sig utan att tassarna glider (20/12)
    fn sta_kvar(&self, s: &mut Stall, tar: &[&'static str]) { self.sta_kvar_w(s, tar, s.z, 1.); }
    /// samma, med fötterna `z` framåt och vikten `w` (0: benen som posen satt dem, 1: foten står kvar; däremellan blandat)
    fn sta_kvar_w(&self, s: &mut Stall, tar: &[&'static str], z: f64, w: f64) {
        for &t in tar { s.fot.push((t, self.plant(t, 0., z), 0., w)); }
    }

    /// tåns läge i världen när kroppen står i vila vänd `yaw` kring mitten, `z` framåt (där en fot sätts ned)
    fn plant(&self, ta: &str, yaw: f64, z: f64) -> Vec3 {
        let piv = vec3(0., self.vila_y + 0.45, 0.);
        piv + rot(0., yaw, 0.) * (self.tar_vila[ta] - piv) + vec3(0., 0., z as f32)
    }

    /// fötter som står där de satts ned (`Stall::fot`), som gångens fötter i Mat i trädet: benets övre led (X och Z) och knät (X)
    /// räknas så att tån når målet (Gauss–Newton, inom riggens gränser), foten ligger platt och behåller sin vridning på marken
    fn fotter(&self, sc: &mut Scene, s: &Stall) {
        use fframes::three_d::math::EulerRot;
        for &(ta, mal, yaw, w) in &s.fot {
            if w <= 1e-4 { continue; }
            let (on, nn, _) = *FRAM.iter().chain(&BAK).find(|b| b.2 == ta).expect("tå");
            let (o, n, f) = (self.ben[on], self.ben[nn], self.ben[ta]);
            let lokal = Mat4::from_scale_rotation_translation(sc[o].scale, sc[o].rotation, sc[o].position);
            let pw = sc.world_matrix(o) * lokal.inverse();
            let (po, pk, pt) = (sc[o].position, sc[n].position, sc[f].position);
            let tan = |p: [f64; 3]| pw.transform_point3(po + rot(p[0], 0., p[1]) * (pk + rot(p[2], 0., 0.) * pt));
            let (go, gn) = (grans(on).unwrap(), grans(nn).unwrap());
            let (lo, hi) = ([go[0].0, go[2].0, gn[0].0].map(f64::to_radians), [go[0].1, go[2].1, gn[0].1].map(f64::to_radians));
            let start = |b: &str, a: usize| s.r.get(b).map_or(0., |v| v[a]);
            let mut p = [start(on, 0), start(on, 2), start(nn, 0) + 0.15];   // knät lite böjt framåt från början, så att det inte sträcks bakåt
            for _ in 0..15 {
                let e = mal - tan(p);
                if e.length() < 2e-4 { break; }
                let j: Vec<Vec3> = (0..3).map(|a| { let mut q = p; q[a] += 1e-3; (tan(q) - tan(p)) / 1e-3 }).collect();
                let jm = Mat3::from_cols(j[0], j[1], j[2]);
                let d = (jm.transpose() * jm + Mat3::from_diagonal(Vec3::splat(1e-3))).inverse() * (jm.transpose() * e);
                for a in 0..3 { p[a] = (p[a] + d[a] as f64).clamp(lo[a], hi[a]); }
            }
            // vikten blandar lösningen med benen som posen satte dem (en fot kan släppa och ta mark mjukt)
            let (eo, en) = (sc[o].rotation.to_euler(EulerRot::YXZ), sc[n].rotation.to_euler(EulerRot::YXZ));
            let fk = [eo.1 as f64, eo.2 as f64, en.1 as f64];   // som scenen står nu: posen, gränserna och gången
            let p: [f64; 3] = std::array::from_fn(|a| fk[a] + (p[a] - fk[a]) * w);
            let tfk = sc[f].rotation;
            sc[o].rotation = rot(p[0], 0., p[1]);
            sc[n].rotation = rot(p[2], 0., 0.);
            // foten platt och vänd som när den sattes ned
            let (_, qn, _) = sc.world_matrix(n).to_scale_rotation_translation();
            let (y, x, z) = (qn.inverse() * rot(0., yaw, 0.)).to_euler(EulerRot::YXZ);
            let g = grans(ta).unwrap();
            let k = |v: f32, a: usize| (v as f64).clamp(g[a].0.to_radians(), g[a].1.to_radians());
            sc[f].rotation = tfk.slerp(rot(k(x, 0), k(y, 1), k(z, 2)), w as f32);
        }
    }

    /// posen för rörelse i vid tiden u (s) i den
    fn pose(&self, i: usize, u: f64) -> Stall {
        let (namn, l, _) = RORELSER[i];
        let mut s = Stall::ny();
        s.andas = u / 2.6;
        // svansen svajar alltid lite
        for (k, n) in SVANS.iter().enumerate() { s.v(n, 0., 0.05 * (TAU * u / 3.0 - 0.7 * k as f64).sin(), 0.); }
        let mut oppen = blink(u, &[0.9, l - 1.2]);
        match namn {
            "sta" => { s.min.glad = 0.4; s.v("head", 0., -0.15, 0.); }
            "sitta" => {
                let w = fonster(u, 0.4, l - 1.6, 1.0);
                self.sitt(&mut s, w);
                self.sta_kvar(&mut s, &["rearToe.L", "rearToe.R"]);
                // tittar ner bakom sig innan den sätter sig; huvudet klingar av när rumpan landat
                let koll = fonster(u, 0.2, 0.9, 0.3);
                s.v("neck1", 0.15 * koll, 0.35 * koll, 0.); s.v("head", 0.2 * koll + 0.05 * efter(u, 1.4, 1.3, 3.0), 0.3 * koll, 0.);
                s.min.glad = 0.6 * w; s.min.mun = 0.05 + 0.25 * w;
            }
            "ligga" => {
                // fram först, sedan bak; reser sig i omvänd ordning (resa sig)
                let (wf, wb) = (fonster(u, 0.5, l - 2.2, 1.0), fonster(u, 1.1, l - 2.7, 1.0));
                self.ligg(&mut s, wf, wb);
                s.min.glad = 0.5 * wb;
            }
            "sova" => {
                let (wf, wb) = (fonster(u, 0.4, l - 1.9, 0.9), fonster(u, 0.9, l - 2.4, 0.9));
                let wr = fonster(u, 2.0, l - 3.6, 1.3);   // lägger sig på sidan, magen mot kameran
                self.ligg(&mut s, wf * (1. - wr), wb * (1. - wr));
                self.sida(&mut s, wr);
                let blund = fonster(u, 2.6, l - 3.4, 0.9);
                oppen = 1. - 0.94 * blund;
                s.andas = u / 2.6 + 0.4 * blund * (u - 2.6).max(0.) / 2.6 * -0.35;   // lugnare andning i sömnen
                s.min.glad = 0.2 * blund;
                s.blas = 0.9 * (PI * kl((u - 6.4) / 1.4)).sin();   // en liten suck i sömnen
                s.v("head", -0.06 * s.blas, 0., 0.);
            }
            "kura" => {
                // lägger sig på sidan och kurar ihop sig: svansen fram runt kroppen, huvudet ner mot magen
                let (wf, wb) = (fonster(u, 0.4, l - 1.9, 0.9), fonster(u, 0.9, l - 2.4, 0.9));
                let wr = fonster(u, 1.5, l - 2.8, 1.1);
                self.ligg(&mut s, wf * (1. - wr), wb * (1. - wr));
                self.sida(&mut s, wr);
                let wk = fonster(u, 2.2, l - 3.0, 1.0);
                // svansen lindas fram över magen framför benen (Y −43°, spetsen −19°): det som skiljer kura från sova, där svansen ligger
                // bakom (20/12 kväll; förut +0,3 åt andra hållet, så att båda såg likadana ut). KURA="huvx,huvy,svans_y,spets_y" provar andra
                let kk: Vec<f64> = std::env::var("KURA").unwrap_or("0.05,0,-0.75,-0.34".into()).split(',').map(|x| x.parse().unwrap()).collect();
                s.v("head", kk[0] * wk, kk[1] * wk, 0.);
                for (k, n) in SVANS.iter().enumerate() { s.v(n, 0.05 * wk, if k < 2 { kk[2] * wk } else { kk[3] * wk }, 0.); }   // spetsen tål 20°
                let blund = fonster(u, 3.0, l - 2.6, 0.8);
                oppen = 1. - 0.94 * blund;
                s.min.glad = 0.3 * wk;
            }
            "stracka" => {
                let w = fonster(u, 0.4, l - 1.7, 1.0);
                s.piv = Piv::Baktar; s.fast = vec!["rearToe.L", "rearToe.R"];
                s.kropp[0] = -0.34 * w;
                for (o, _, t) in BAK { s.v(o, 0.34 * w, 0., 0.); s.v(t, 0., 0., 0.); }
                for (o, n, t) in FRAM { s.v(o, -0.25 * w, 0., 0.); s.v(n, 0.35 * w, 0., 0.); s.v(t, 0.2 * w, 0., 0.); }
                s.v("tail_01", 0.6 * w, 0., 0.);
                s.v("neck1", -0.3 * w, -0.1 * w, 0.); s.v("head", -0.2 * w, -0.1 * w, 0.);
                s.hals = vec3(0., 0.12, 0.08) * w as f32;
                s.min.stor = 1. + 0.15 * w; s.min.mun = 0.05 + 0.35 * w; s.min.smal = 0.7 * w;
            }
            "titta-under" => {
                let w = fonster(u, 0.4, l - 1.6, 1.0);
                s.piv = Piv::Baktar; s.fast = vec!["rearToe.L", "rearToe.R"];
                s.kropp[0] = 0.12 * w;
                for (o, n, t) in FRAM { s.v(o, -0.35 * w, 0., 0.); s.v(n, 0.8 * w, 0., 0.); s.v(t, -0.33 * w, 0., 0.); }
                for (o, _, t) in BAK { s.v(o, -0.12 * w, 0., 0.); s.v(t, 0., 0., 0.); }
                s.v("neck1", 0.45 * w, -0.3 * w, -0.1 * w); s.v("head", 0.3 * w, -0.4 * w, -0.25 * w);
                s.min.stor = 1. + 0.18 * w; s.min.smal = 0.7 * w; s.min.mun = 0.05 + 0.25 * w;
            }
            "titta-bakom" => {
                let w = fonster(u, 0.4, l - 1.6, 1.0);
                s.v("spine_04", 0., -0.12 * w, 0.); s.v("chest", 0., -0.1 * w, 0.);
                s.v("neck1", -0.05 * w, -0.68 * w, 0.); s.v("head", -0.05 * w, -1.1 * w, 0.15 * w);
                self.sta_kvar(&mut s, &["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"]);
                s.min.stor = 1. + 0.15 * w; s.min.smal = 0.6 * w; s.min.mun = 0.05 + 0.2 * w;
            }
            "nosa" => {
                let w = fonster(u, 0.4, l - 1.6, 1.0);
                let sniff = 0.03 * fonster(u, 1.3, l - 2.0, 0.2) * (TAU * 2.2 * u).sin();
                for (o, n, t) in FRAM { s.v(o, -0.08 * w, 0., 0.); s.v(n, 0.16 * w, 0., 0.); s.v(t, -0.08 * w, 0., 0.); }
                s.v("neck1", 0.55 * w, -0.2 * w, 0.); s.v("head", 0.4 * w + sniff, -0.15 * w, 0.);
                oppen *= 1. - 0.3 * w; s.min.mun = 0.05;
            }
            "gladhopp" => {
                // ett lugnt hopp (som hoppet i Mat i trädet): sats 0,2 s, luften 0,65 s, landning med liten ihoptryckning
                let (h0, h1, h2) = (1.55, 1.85, 2.5);
                let (luft, tryck, indrag) = hopp(u, h0, h1, h2, 0.14);
                s.lyft = luft; s.tryck = tryck;
                // förväntan: huvudet dippar med satsen; efterdrag: huvudet och svansen klingar av efter landningen
                s.v("head", 0.12 * tryck * (u < h1) as i32 as f64 + 0.06 * efter(u, h2 + 0.1, 1.4, 3.0), 0., 0.);
                for (k, n) in SVANS.iter().enumerate() { s.v(n, 0.12 * efter(u, h2 + 0.05 * k as f64, 1.3, 3.0), 0., 0.); }
                for (o, n, _) in FRAM { s.v(o, -0.3 * indrag, 0., 0.); s.v(n, 0.6 * indrag, 0., 0.); }
                for (_, n, _) in BAK { s.v(n, 0.35 * indrag, 0., 0.); }
                let g = fonster(u, 1.0, l - 1.0, 0.4);
                s.v("neck1", -0.1 * g, -0.2 * g, 0.); s.v("head", -0.1 * g, -0.25 * g, 0.08 * g);
                for (k, n) in SVANS.iter().enumerate() { s.v(n, 0.3 * indrag, 0.15 * g * (TAU * 1.6 * u - 0.7 * k as f64).sin(), 0.); }
                s.min.glad = g; s.min.mun = 0.05 + 0.5 * g + 0.35 * indrag;
            }
            "skaka-nej" => {
                let w = fonster(u, 0.5, l - 1.3, 0.5);
                let sk = (TAU * 1.1 * (u - 1.0)).sin() * fonster(u, 1.0, l - 1.3, 0.3);
                s.v("neck1", 0., -0.1 * w + 0.12 * sk, 0.); s.v("head", 0.05 * w, -0.15 * w + 0.3 * sk, 0.);
                s.min.ledsen = 0.35 * w; s.min.mun = 0.05;
            }
            "luta-huvud" => {
                let w = fonster(u, 0.4, l - 1.4, 0.9);
                s.v("neck1", 0., -0.15 * w, -0.33 * w); s.v("head", -0.05 * w, -0.25 * w, -0.43 * w);
                s.min.stor = 1. + 0.2 * w; s.min.smal = 0.8 * w; s.min.mun = 0.05 + 0.3 * w;
            }
            "vifta" => {
                let w = fonster(u, 0.4, l - 1.2, 0.6);
                for (k, n) in SVANS.iter().enumerate() { s.v(n, 0.1 * w, 0.3 * w * (TAU * 1.6 * u - 0.6 * k as f64).sin(), 0.); }
                s.v("hips", 0., -0.04 * w * (TAU * 1.6 * u).sin(), 0.);
                self.sta_kvar(&mut s, &["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"]);
                s.v("neck1", -0.05 * w, -0.2 * w, 0.); s.v("head", -0.1 * w, -0.25 * w, 0.06 * w);
                s.min.glad = w; s.min.mun = 0.05 + 0.55 * w;
            }
            "titta-fram" => {
                // bakom en buske: huvudet nere och gömt, sedan upp, fram och mot kameran (tittut)
                let ner = 1. - mjuk((u - 1.6) / 0.9) + mjuk((u - (l - 1.4)) / 0.9);
                let fram = fonster(u, 1.6, l - 1.4, 0.9);
                s.v("neck1", 0.5 * ner - 0.15 * fram, -0.55 * fram, 0.); s.v("head", 0.5 * ner, -0.55 * fram, 0.1 * fram);
                s.hals = vec3(0., 0.02, 0.06) * fram as f32;
                s.saker.push(Sak::Buske);
                s.min.glad = mjuk((u - 2.3) / 0.3) * (1. - mjuk((u - (l - 1.4)) / 0.4)); s.min.stor = 1. + 0.25 * fram;
                s.min.mun = 0.05 + 0.6 * s.min.glad;
            }
            "vinka" => {
                // sitter och vinkar med bortre framtassen, högt så att tassen syns ovanför axeln
                let w = fonster(u, 0.4, l - 1.6, 1.0);
                self.sitt(&mut s, w);
                self.sta_kvar(&mut s, &["rearToe.L", "rearToe.R"]);
                let lyft = fonster(u, 1.4, l - 2.2, 0.6);
                let vink = (TAU * 1.2 * (u - 1.9)).sin() * fonster(u, 1.9, l - 2.4, 0.3);
                let (o, n, t) = FRAM[0];
                s.v(o, -0.78 * lyft, 0., 0.12 * lyft); s.v(n, -0.53 * lyft + 0.25 * vink, 0., 0.); s.v(t, 0.3 * lyft, 0., 0.);
                s.v("head", 0., -0.15 * w, 0.06 * vink);
                s.min.glad = w; s.min.mun = 0.05 + 0.5 * w;
            }
            "stampa" => {
                // lyfter närmre framfoten och stampar ner den två gånger
                let (o, n, t) = FRAM[1];
                let mut lyft = 0.;
                for (a, b) in [(1.0, 2.15), (2.4, 3.4)] { let x = kl((u - a) / (b - a)); lyft += if x < 0.6 { mjuk(x / 0.6) } else { 1. - ((x - 0.6) / 0.4).powi(2) }; }
                let lyft = if u > 3.4 { 0. } else { lyft };
                s.v(o, -0.75 * lyft, 0., 0.); s.v(n, 0.78 * lyft, 0., 0.); s.v(t, -0.3 * lyft, 0., 0.);
                s.kropp[2] = 0.05 * lyft;
                // de tre andra fötterna står kvar; den stampande lyfts rakt upp och sätts ned på samma ställe (STAMP m upp)
                self.sta_kvar(&mut s, &["frontToe.L", "rearToe.L", "rearToe.R"]);
                let h: f64 = std::env::var("STAMP").ok().and_then(|v| v.parse().ok()).unwrap_or(0.12);
                s.fot.push((t, self.plant(t, 0., s.z) + vec3(0., (h * lyft) as f32, 0.), 0., 1.));
                let g = fonster(u, 0.8, l - 1.1, 0.4);
                s.v("neck1", 0.1 * g, -0.2 * g, 0.); s.v("head", 0.15 * g, -0.2 * g, 0.);
                s.min.glad = g; s.min.mun = 0.05 + 0.45 * g;
            }
            "vanda" => {
                // vänder sig om i sex små steg (ingen snurr), ett diagonalt benpar i taget. Fötterna står där de satts ned
                // (`fotter`): paret som lyfts sätts ned ett halvt steg före kroppen, så att de stående benen vrids högst ±18°
                // mot kroppen. Kroppen vrider sig π/10, π/5 ×4, π/10 (första och sista steget halva).
                const D: f64 = PI / 5.;
                let vrid = [0.5, 1., 1., 1., 1., 0.5];
                let a = |k: usize| 0.7 + 0.8 * k as f64;
                let x = |k: usize| mjuk((u - a(k)) / 0.55);
                let fore = |k: usize| vrid[..k].iter().sum::<f64>() * D;   // kroppens vridning före steg k
                s.kropp[1] = -(0..6).map(|k| vrid[k] * D * x(k)).sum::<f64>();
                // var paret som tas i steg k sätts ned (vänd mot −Y som kroppen)
                let ned = |k: usize| -(fore(k + 1) + D / 2.).min(PI);
                for (par, ks) in [([FRAM[0], BAK[1]], [0, 2, 4]), ([FRAM[1], BAK[0]], [1, 3, 5])] {
                    let (mut fran, mut till, mut w, mut lyft) = (0., 0., 0., 0.);
                    for &k in &ks { if u >= a(k) { fran = till; till = ned(k); w = x(k); lyft = (PI * kl((u - a(k)) / 0.55)).sin(); } }
                    let yaw = fran + (till - fran) * w;
                    for (_, _, t) in par { s.fot.push((t, self.plant(t, yaw, 0.) + vec3(0., 0.05 * lyft as f32, 0.), yaw, 1.)); }
                }
                let vand = s.kropp[1];
                // huvudet leder: tittar dit den ska innan kroppen kommer efter, och mot kameran halvvägs
                s.v("neck1", 0., -0.15 * fonster(u, 0.4, l - 1.4, 0.6), 0.);
                s.min.glad = 0.5 * (vand.abs() / PI * PI).sin().abs();
            }
            "springa" => {
                // Mat i trädets spring: hundgången 1,8 gånger fortare, en liten studs per steg; kameran står still
                let ut = fonster(u, 0.3, l - 1.1, 0.5);
                let x = u * SPRING;
                s.gang = Some((x, ut));
                let fart = SPRING * PRESET_FART;
                // sträckan: farten gånger inblandningen (integral, ungefär)
                let mut z = 0.; let n = 200; for k in 0..n { let t = u * k as f64 / n as f64; z += fart * fonster(t, 0.3, l - 1.1, 0.5) * u / n as f64; }
                s.z = z - 1.15;
                s.lyft = 0.022 * (TAU * x / PRESET_TID * 2.).sin().abs() * ut;
                s.min.glad = 0.8; s.min.mun = 0.35;
            }
            "tassa" => {
                // smyger framåt: lågt huvud, kroppen sänkt, höga långsamma steg ett ben i taget. Varje fot flyttas ett steg (STEG m)
                // och står där den sattes ned (`fotter`); kroppen glider fram lika långt, mjukt, under de fyra stegen
                const STEG: f64 = 0.16;
                let w = fonster(u, 0.3, l - 1.0, 0.6);
                s.sank = 0.04 * w;
                s.z = -STEG / 2. + STEG * mjuk((u - 0.8) / 4.0);
                let ordning = [BAK[1], FRAM[1], BAK[0], FRAM[0]];
                for (k, (_, _, t)) in ordning.iter().enumerate() {
                    let a = 0.9 + 1.0 * k as f64; let x = kl((u - a) / 0.85); let lyft = (PI * x).sin().powf(0.8);
                    let z = -STEG / 2. + STEG * mjuk(x);
                    s.fot.push((t, self.plant(t, 0., z) + vec3(0., 0.07 * lyft as f32, 0.), 0., 1.));
                }
                s.v("neck1", 0.2 * w, -0.25 * w, 0.); s.v("head", 0.05 * w, -0.3 * w, 0.);
                s.min.stor = 1. + 0.2 * w; s.min.smal = 0.9 * w; s.min.mun = 0.05 + 0.15 * w;
            }
            "ramla" => {
                // halkar och plumsar ner på rumpan (snabbt men mjukt), skrattar, reser sig
                let plums = mjuk((u - 1.5) / 0.45) * (1. - mjuk((u - (l - 2.4)) / 1.0));
                self.sitt(&mut s, plums);
                s.kropp[0] -= 0.12 * plums;
                for (o, _, t) in FRAM { s.v(o, -0.35 * plums, 0., 0.); s.v(t, 0.35 * plums, 0., 0.); }
                let stud = (PI * kl((u - 1.95) / 0.3)).sin();
                s.tryck = 0.6 * stud;
                let forv = fonster(u, 1.6, 2.9, 0.2);
                let skratt = fonster(u, 3.0, l - 2.2, 0.3);
                s.min.stor = 1. + 0.3 * forv; s.min.smal = forv; s.min.glad = skratt;
                s.min.mun = 0.05 + 0.85 * forv + skratt * (0.6 + 0.3 * (0.5 + 0.5 * (TAU * 4.5 * u).sin()));
                s.v("head", -0.1 * forv + 0.05 * skratt * (TAU * 4.5 * u).sin(), -0.2 * (forv + skratt).min(1.), 0.);
            }
            "scen-blomman" => {
                // ser blomman, nyfiken, nosar, fjärilen flyger upp: fryser, hoppar lite bakåt, fnissar, tvekar och försöker igen
                let r = |a: f64, b: f64| mjuk((u - a) / (b - a));
                let fl = self.blomma;
                let fj = bana(u, &[(3.6, fl), (4.1, fl + vec3(-0.05, 0.42, -0.1)), (4.9, fl + vec3(-0.25, 0.6, -0.3)), (5.7, fl + vec3(-0.1, 0.72, 0.12)),
                    (6.5, fl + vec3(-0.3, 0.45, 0.05)), (7.3, fl + vec3(0., 0.04, 0.))]) + vec3(0., (0.035 * (TAU * 1.7 * u).sin() * fonster(u, 3.8, 7.1, 0.2)) as f32, 0.);
                let flax = if u < 7.35 { (TAU * 5. * u).cos().abs() } else { 0.3 + 0.7 * (TAU * 0.5 * u).cos().abs().powi(6) };
                s.saker.push(Sak::Blomma(fl));
                if u > 3.6 { s.saker.push(Sak::Fjaril(fj, flax)); }
                let ser = r(0.8, 1.05) * (1. - r(3.8, 4.0));
                let lut = r(1.6, 2.2) * (1. - r(3.8, 4.0));
                let nos1 = r(2.4, 2.95) * (1. - r(3.8, 4.05));
                let (luft, tryck, _) = hopp(u, 3.72, 3.85, 4.25, 0.06);
                s.lyft = luft; s.tryck = tryck; s.z = -0.12 * r(3.85, 4.25);
                let forv = r(3.62, 3.7) * (1. - r(4.6, 5.0));
                let vakt = r(4.4, 4.8) * (1. - r(8.2, 8.8));
                let skratt = fonster(u, 6.0, 6.9, 0.2);
                let tvek = 0.45 * fonster(u, 7.4, 7.85, 0.35);
                let nos2 = r(8.4, 9.2);
                let glad = r(9.55, 9.9);
                let nos = nos1.max(nos2).max(tvek);
                for (o, n, t) in FRAM { s.v(o, -0.08 * nos, 0., 0.); s.v(n, 0.16 * nos, 0., 0.); s.v(t, -0.08 * nos, 0., 0.); }
                let sniff = 0.03 * (fonster(u, 2.95, 3.6, 0.15) + fonster(u, 9.2, 9.55, 0.15)) * (TAU * 2.4 * u).sin();
                s.v("neck1", 0.15 * ser + 0.35 * nos - 0.25 * forv, -0.12 * ser, -0.1 * lut);
                s.v("head", 0.15 * ser + 0.5 * nos + sniff - 0.1 * forv + 0.08 * efter(u, 4.25, 1.3, 3.0) + 0.04 * skratt * (TAU * 4.5 * u).sin(), -0.1 * ser, -0.35 * lut);
                s.hals = vec3(0., 0., 0.1) * nos2 as f32;
                Self::titta(&mut s, fj, 0.8 * vakt);
                let vift = 0.2 * fonster(u, 2.7, 3.6, 0.3) + 0.3 * fonster(u, 9.6, l, 0.4);
                for (k, n) in SVANS.iter().enumerate() { s.v(n, 0.14 * efter(u, 4.25 + 0.05 * k as f64, 1.3, 3.0), vift * (TAU * 1.6 * u - 0.6 * k as f64).sin(), 0.); }
                oppen = blink(u, &[0.5, 5.3, 8.7, 10.3]) * (1. - 0.3 * nos);
                s.min.stor = 1. + 0.15 * ser + 0.35 * forv + 0.1 * vakt + 0.12 * fonster(u, 7.85, 8.4, 0.2);
                s.min.smal = 0.7 * lut;
                s.min.glad = (skratt + glad + 0.3 * fonster(u, 7.85, 8.4, 0.2)).min(1.);
                s.min.mun = 0.05 + 0.2 * lut + 0.5 * forv + skratt * (0.45 + 0.3 * (0.5 + 0.5 * (TAU * 4.5 * u).sin())) + 0.4 * glad;
                // fötterna står kvar (hoppet bakåt landar 12 cm bakom); framfötterna släpper när den sträcker nosen mot blomman
                let z = s.z;
                self.sta_kvar_w(&mut s, &["rearToe.L", "rearToe.R"], z, 1.);
                self.sta_kvar_w(&mut s, &["frontToe.L", "frontToe.R"], z, 1. - nos);
            }
            "scen-fjarilen" => {
                // går med nosen i luften efter fjärilen, stannar, fjärilen flyger bort, dubbeltitt, var är jag?
                let r = |a: f64, b: f64| mjuk((u - a) / (b - a));
                let ut = fonster(u, 0.2, 4.6, 0.6);
                s.gang = Some((u, ut));
                let mut z = 0.; let n = 200; for k in 0..n { let t = u * k as f64 / n as f64; z += PRESET_FART * fonster(t, 0.2, 4.6, 0.6) * u / n as f64; }
                s.z = z - 1.3;
                // när gången tonas in och ut står fötterna där den börjar och slutar (annars glider de medan benen går till vila)
                let mut zs = 0.; for k in 0..n { let t = l * k as f64 / n as f64; zs += PRESET_FART * fonster(t, 0.2, 4.6, 0.6) * l / n as f64; }
                self.sta_kvar_w(&mut s, &["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"], if u < 2.4 { -1.3 } else { zs - 1.3 }, 1. - ut);
                let hz = s.z as f32 + 0.5;
                let dans = |t: f64| vec3((-0.12 + 0.08 * (TAU * 0.4 * t).sin()) as f32, (1.45 + 0.08 * (TAU * 0.7 * t).sin()) as f32, hz + (0.4 + 0.1 * (TAU * 0.3 * t).sin()) as f32);
                let bort = bana(u, &[(5.0, Vec3::ZERO), (6.6, vec3(0.5, 1.4, 1.8))]);
                let fj = dans(u) + bort;
                if u < 6.6 { s.saker.push(Sak::Fjaril(fj, (TAU * 5. * u).cos().abs())); }
                let vakt = 1. - r(6.25, 6.5);
                let kam = r(6.3, 6.55) * (1. - r(6.85, 7.05));
                let tillbaka = r(6.85, 7.05) * (1. - r(7.35, 7.55));
                let kam2 = r(7.35, 7.55) * (1. - r(8.2, 8.6));
                let sok = (TAU * 0.45 * (u - 8.4)).sin() * fonster(u, 8.4, 10.1, 0.4);
                let ledsen = r(8.6, 9.4);
                Self::titta(&mut s, fj, 0.85 * vakt);
                Self::titta(&mut s, dans(6.6) + vec3(0.5, 1.4, 1.8), tillbaka);
                let k = kam.max(kam2);
                s.v("neck1", 0.12 * ledsen + 0.1 * efter(u, 5.1, 1.2, 2.5), -0.5 * k + 0.55 * sok, 0.);
                s.v("head", 0.05 * ledsen, -0.55 * k + 0.4 * sok, 0.08 * kam2);
                for (j, n) in SVANS.iter().enumerate() { s.v(n, 0., 0.15 * efter(u, 5.1 + 0.07 * j as f64, 1.0, 2.0), 0.); }
                oppen = blink(u, &[1.4, 3.6, 6.7, 9.2]);
                s.min.glad = 0.6 * vakt * (1. - kam);
                s.min.mun = 0.05 + 0.3 * vakt + 0.3 * kam2;
                s.min.stor = 1. + 0.1 * kam + 0.35 * kam2 + 0.1 * tillbaka;
                s.min.ledsen = 0.55 * ledsen;
            }
            "scen-bladet" => {
                // bladet sitter för högt: sträcker sig, når inte, ledsen, andas djupt och bestämmer sig, hoppar och tar det, stolt
                let r = |a: f64, b: f64| mjuk((u - a) / (b - a));
                let (h0, h1, h2) = (6.95, 7.3, 7.95);
                s.saker.push(Sak::Kvist(self.blad, 0.04 * efter(u, BETT, 1.6, 2.2), u < BETT));
                if u >= BETT { s.saker.push(Sak::BladIMun); }
                let upp1 = fonster(u, 1.4, 3.3, 0.7);
                let anstr = fonster(u, 2.2, 3.3, 0.2);
                let ledsen = fonster(u, 3.6, 4.9, 0.4);
                let kam = fonster(u, 4.7, 6.3, 0.3);
                let ser = r(0.6, 0.85) * (1. - ledsen) * (1. - kam) * (1. - r(8.4, 9.0)) * (1. - 0.6 * (PI * kl((u - h1) / (h2 - h1))).sin());
                let (luft, tryck, indrag) = hopp(u, h0, h1, h2, 0.12);
                s.lyft = luft; s.tryck = tryck;
                let strack = (PI * kl((u - h1) / (h2 - h1))).sin();
                let stolt = r(8.6, 9.2);
                let kam2 = r(9.2, 9.6);
                s.piv = Piv::Baktar; s.fast = vec!["rearToe.L", "rearToe.R"];
                s.kropp[0] = -0.34 * upp1;
                for (o, _, _) in BAK { s.v(o, 0.34 * upp1, 0., 0.); }
                for (o, n, t) in FRAM { s.v(o, -0.25 * upp1 - 0.3 * indrag, 0., 0.); s.v(n, 0.35 * upp1 + 0.6 * indrag, 0., 0.); s.v(t, 0.2 * upp1, 0., 0.); }
                for (_, n, _) in BAK { s.v(n, 0.35 * indrag, 0., 0.); }
                // fötterna står kvar (sucken, satsen och landningen); framfötterna släpper när den sträcker sig upp, alla när benen dras in i luften
                self.sta_kvar_w(&mut s, &["rearToe.L", "rearToe.R"], 0., 1. - indrag);
                self.sta_kvar_w(&mut s, &["frontToe.L", "frontToe.R"], 0., 1. - upp1.max(indrag));
                let darr = 0.012 * anstr * (TAU * 9. * u).sin();
                let nick = 0.12 * (PI * kl((u - 5.9) / 0.35)).sin();
                s.v("neck1", -0.45 * ser * (1. - 0.85 * upp1) - 0.12 * upp1 - 0.05 * strack + 0.25 * ledsen - 0.2 * stolt, -0.45 * kam - 0.35 * kam2, 0.);
                s.v("head", -0.25 * ser * (1. - 0.85 * upp1) - 0.08 * upp1 + darr + 0.1 * ledsen + nick - 0.15 * stolt + 0.1 * efter(u, h2 + 0.05, 1.3, 3.0), -0.5 * kam - 0.35 * kam2, 0.);
                s.hals = (vec3(0., 0.12, 0.08) * upp1 as f32) + vec3(0., 0.1, 0.06) * strack as f32;
                s.blas = (PI * kl((u - 5.0) / 0.9)).sin();
                let vift = 0.3 * fonster(u, 9.0, l, 0.4);
                for (k, n) in SVANS.iter().enumerate() { s.v(n, 0.6 * upp1 * (k == 0) as i32 as f64 + 0.14 * efter(u, h2 + 0.05 * k as f64, 1.3, 3.0), vift * (TAU * 1.6 * u - 0.6 * k as f64).sin(), 0.); }
                oppen = blink(u, &[0.4, 4.3, 6.5, 11.2]) * (1. - 0.6 * anstr);
                let tugg = fonster(u, 9.4, 11.0, 0.2) * (0.5 + 0.5 * (TAU * 2.2 * u).sin());
                s.min.stor = 1. + 0.2 * ser * (1. - stolt) + 0.15 * strack;
                s.min.smal = 0.9 * anstr;
                s.min.ledsen = 0.6 * ledsen;
                s.min.glad = (0.25 * kam + stolt).min(1.);
                s.min.mun = 0.05 + 0.4 * fonster(u, 7.35, BETT, 0.1) + 0.06 * (u >= BETT) as i32 as f64 + 0.12 * tugg;
            }
            "scen-somnig" => {
                // gäspar, blir trött i ögonen, vänder sig i små steg, lägger sig, kurar ihop sig, en stor suck, sover
                let r = |a: f64, b: f64| mjuk((u - a) / (b - a));
                s.blas = 0.6 * (PI * kl((u - 0.5) / 0.7)).sin() + 0.8 * (PI * kl((u - 9.3) / 1.3)).sin();
                let gap = fonster(u, 1.0, 2.3, 0.45);
                let trott = r(2.6, 3.2);
                let steg = [4.0, 4.75, 5.5];
                s.kropp[1] = steg.iter().zip([0.22, -0.44, 0.22]).map(|(&a, v)| v * mjuk((u - a) / 0.6)).sum::<f64>();
                for (k, &a) in steg.iter().enumerate() {
                    let lyft = (PI * kl((u - a) / 0.6)).sin();
                    let par = if k % 2 == 0 { [FRAM[0], BAK[1]] } else { [FRAM[1], BAK[0]] };
                    for (o, n, t) in par { s.v(o, -0.2 * lyft, 0., 0.); s.v(n, 0.45 * lyft, 0., 0.); s.v(t, -0.25 * lyft, 0., 0.); }
                }
                let (wf, wb) = (r(6.2, 7.1), r(6.6, 7.5));
                // stegen som i vanda: paret som lyfts sätts ned där kroppen vrids, de andra står kvar; släpper när den lägger sig
                {
                    let x = |k: usize| mjuk((u - steg[k]) / 0.6);
                    let ly = |k: usize| (PI * kl((u - steg[k]) / 0.6)).sin();
                    for (par, yaw, lyft) in [([FRAM[0], BAK[1]], 0.22 * x(0) - 0.22 * x(2), ly(0).max(ly(2))), ([FRAM[1], BAK[0]], -0.22 * x(1), ly(1))] {
                        for (_, _, t) in par { s.fot.push((t, self.plant(t, -yaw, 0.) + vec3(0., 0.05 * lyft as f32, 0.), -yaw, 1. - wf.max(wb))); }
                    }
                }
                let wr = r(7.2, 8.4);
                self.ligg(&mut s, wf * (1. - wr), wb * (1. - wr));
                self.sida(&mut s, wr);
                let wk = r(7.8, 8.8);
                s.v("neck1", -0.3 * gap + 0.15 * trott * (1. - wr), 0., 0.);
                s.v("head", -0.45 * gap + 0.1 * trott * (1. - wr) + 0.07 * efter(u, 2.75, 1.1, 2.5) + 0.05 * (PI * kl((u - 9.3) / 1.3)).sin(), 0., 0.);
                for (k, n) in SVANS.iter().enumerate() { s.v(n, 0.05 * wk, if k < 2 { 0.3 * wk } else { 0. }, 0.); }   // spetsen tål 20°
                s.v("tail3", 0., 0.15 * efter(u, 11.3, 2.5, 3.0), 0.);
                let blund = r(8.3, 9.0);
                let tung = fonster(u, 3.5, 3.85, 0.15);
                oppen = blink(u, &[0.3]).min(1. - 0.9 * gap).min(1. - 0.5 * trott).min(1. - 0.85 * tung).min(1. - 0.94 * blund);
                s.andas = if u < 9. { u / 2.6 } else { 9. / 2.6 + (u - 9.) / 4.0 };
                s.min.mun = 0.05 + 0.85 * gap; s.min.stor = 1. - 0.1 * gap; s.min.glad = 0.3 * blund;
            }
            _ => {}
        }
        s.min.oppen = s.min.oppen.min(oppen);
        s
    }

    /// sitter: kroppen lutar bakåt kring framtårna, framfötterna står kvar, baklåren fram längs marken
    fn sitt(&self, s: &mut Stall, w: f64) {
        s.piv = Piv::Framtar; s.fast = vec!["frontToe.L", "frontToe.R"];
        s.kropp[0] = -0.5 * w;
        for (o, _, t) in FRAM { s.v(o, 0.33 * w, 0., 0.); s.v(t, 0., 0., 0.); }
        for (o, n, t) in BAK { s.v(o, -0.45 * w, 0., 0.); s.v(n, 0.75 * w, 0., 0.); s.v(t, 0.26 * w, 0., 0.); }
        s.v("neck1", 0.2 * w, -0.1 * w, 0.); s.v("head", 0.3 * w, -0.12 * w, 0.);
        s.v("tail_01", 0.42 * w, 0., 0.);
        for (k, n) in SVANS.iter().enumerate().skip(1) { s.v(n, -0.15 * w, 0.25 * w * k as f64 / 3., 0.); }
    }

    /// på sidan (riggtestets ligga på sidan): magen mot kameran, benen löst ut, halsen fram mot marken
    /// och huvudet rullat tillbaka upprätt, så att 2D-ansiktet läses som vanligt
    fn sida(&self, s: &mut Stall, wr: f64) {
        // provvärden: SIDA="rull,fram_övre,fram_nedre,bak_övre,has,halsx,halsy,halsz,huvx,huvy,huvz,svansx,svansy"
        // med dino5 viks benen tätt mot magen (knä 86°, has 100°), annars inom dino4:s gränser. 20/12 (granskningen): frambenet
        // fram mot bröstet (övre −0,2) i stället för bakåt, så att tassens klo inte sticker ut genom flanken; rullen −0,75 och
        // huvudet vridet mot kameran (Y −1,1) så att det vilar mot axeln med munnen som ett leende och båda ögonen i höjd
        // (förut −1,0 och Y −0,4: lodrät mun och det bortre ögat som ett streck vid nosen)
        // 20/12 kväll (granskningen av sova-sida.jpg): kroppen stod på det undre frambenets underarm och hasen med höften 12 cm
        // över marken (MARK=8 POSE=sova) och huvudet satt uppe på axeln. Nu rullen −1,2, de undre benen vikta in mot magen (Z −10…−20°)
        // så att höften ligger på marken och bröstet vilar på det vikta frambenet, och huvudet lågt framför tassarna (halsen i
        // gränsen, huvudet nickat 0,4 och vridet −0,8 mot kameran). Lägre huvud med plan mun går inte inom GRANSER: mindre nick
        // lyfter huvudet, mer nick ställer munnen lodrätt
        let std = if dino5() { "-1.2,-0.2,1.5,-0.96,1.75,0.52,0.7,0.35,0.4,-0.8,0.43,0.2,0.35,0,-0.17,-0.26,0,-0.35,-0.26" } else { "-1.0,0.35,0.78,-0.52,0.78,0.6,0.4,0.35,0.7,-0.4,0.45,0.2,0.35" };
        let k: Vec<f64> = std::env::var("SIDA").unwrap_or(std.into())
            .split(',').map(|x| x.parse().unwrap()).collect();
        // benen vikta mot magen, tassarna ihop: frambenen bakåt och nedre benet bakåt, bakbenen fram mot magen och hasen bakåt
        for (o, n, t) in FRAM { s.v(o, k[1] * wr, 0., 0.); s.v(n, k[2] * wr, 0., 0.); s.v(t, -0.3 * wr, 0., 0.); }
        for (o, n, t) in BAK { s.v(o, k[3] * wr, 0., 0.); s.v(n, k[4] * wr, 0., 0.); s.v(t, -0.3 * wr, 0., 0.); }
        s.kropp[2] += k[0] * wr;
        // halsen kröks ner mot marken (Y+ mot den bortre sidan, som ligger mot marken) och fram mot tassarna, huvudet vilar
        s.v("neck1", k[5] * wr, k[6] * wr, k[7] * wr); s.v("head", k[8] * wr, k[9] * wr, k[10] * wr);
        // svansspetsen (tail4, tail_04) tål bara 20° åt sidan, med svajet
        for (j, n) in SVANS.iter().enumerate() { s.v(n, k[11] * wr * if j == 0 { 1.5 } else { 1. }, k[12] * wr * if j >= 2 { 0.8 } else { 1. }, 0.); }
        // de undre benen (vänster sida mot marken): extra vikning (X) och ut mot magen (Z), så att kroppen vilar på flanken
        // i stället för att stå på underarmen och hasen. Provvärden 14–19: fram_övre_x, fram_övre_z, fram_nedre_z, bak_övre_x, bak_övre_z, has_z
        if let Some(u) = k.get(13..19) {
            s.v("frontLeg.L_01", u[0] * wr, 0., u[1] * wr); s.v("frontLwr.L", 0., 0., u[2] * wr);
            s.v("rearLeg.L_01", u[3] * wr, 0., u[4] * wr); s.v("rearHorselink.L", 0., 0., u[5] * wr);
        }
        // 20: kroppen tippad framåt (nosen ner), så att huvudet kommer lägre utan att halsen går utanför gränserna
        if let Some(p) = k.get(19) { s.kropp[0] += p * wr; }
    }

    /// ligger (som en sfinx): frambenen fram längs marken (wf), bakbenen vikta under kroppen (wb)
    fn ligg(&self, s: &mut Stall, wf: f64, wb: f64) {
        for (o, n, t) in FRAM { s.v(o, -0.78 * wf, 0., 0.); s.v(n, 0.3 * wf, 0., 0.); s.v(t, 0.45 * wf, 0., 0.); }
        for (o, n, t) in BAK { s.v(o, -0.52 * wb, 0., 0.); s.v(n, 0.78 * wb, 0., 0.); s.v(t, -0.26 * wb, 0., 0.); }
        // kroppen sjunker med framdelen först (hela figuren lutar, inga ben utanför gränserna)
        s.kropp[0] += 0.08 * wf - 0.05 * wb;
        s.v("tail_01", 0.15 * wb, 0., 0.);
        s.v("neck1", -0.05 * wf, 0., 0.); s.v("head", 0.05 * wf, -0.12 * wf, 0.);
    }

    fn kam_pos(&self, i: usize) -> Vec3 {
        let vid = if matches!(RORELSER[i].0, "springa" | "scen-fjarilen") { 1.6 } else { 1.2 };
        // trekvart framifrån, eller profil
        if self.profil { vec3(-4.6 * vid, 1.0, 0.15) } else { vec3(-3.7 * vid, 1.3, 2.3 * vid) }
    }

    fn kamera(&self, i: usize) -> Camera {
        // NARA="x,y,z,fov": närbild från samma plats, riktad mot en punkt (veck, ögon, fötter)
        if let Ok(n) = std::env::var("NARA") {
            let k: Vec<f32> = n.split(',').map(|x| x.parse().unwrap()).collect();
            return Camera::perspective(k[3]).position(self.kam_pos(i)).look_at(vec3(k[0], k[1], k[2])).clip(0.05, 60.);
        }
        Camera::perspective(30.).position(self.kam_pos(i)).look_at(vec3(0., 0.62, 0.15)).clip(0.05, 60.)
    }

    /// rekvisitan i 2D: blomman, fjärilen, kvisten med bladet, bladet i munnen, busken
    fn rita_saker<'a>(&self, s: &Stall, f: &Scene, cam: &Camera) -> Svgr<'a> {
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let px = |q: Vec3| cam.pixel_size(q, 1., HEIGHT as f32) as f64;
        let blad = |c: [f64; 2], k: f64, vinkel: f64| -> Svgr<'a> {
            let (l, w) = (0.11 * k, 0.04 * k);
            let d = format!("M0,0 Q{:.1},{:.1} {:.1},0 Q{:.1},{:.1} 0,0 Z", l / 2., -w, l, l / 2., w);
            let ad = format!("M{:.1},0 L{:.1},0", 0.1 * l, 0.8 * l);
            fframes::svgr!(<g transform={format!("translate({:.1},{:.1}) rotate({:.1})", c[0], c[1], vinkel)}>
                <path d={d} fill="#55A58B" stroke="#22604F" stroke-width={0.006 * k} />
                <path d={ad} stroke="#2D7A66" stroke-width={0.004 * k} fill="none" />
            </g>)
        };
        let mut ut: Vec<Svgr<'a>> = vec![];
        for sak in &s.saker { match *sak {
            Sak::Buske => ut.push(self.buske(cam)),
            Sak::Blomma(p) => {
                let (a, b, k) = (pr(vec3(p.x, 0., p.z)), pr(p), 1.7 * px(p));
                let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", a[0], a[1], a[0] - 0.05 * k, (a[1] + b[1]) / 2., b[0], b[1]);
                ut.push(fframes::svgr!(<path d={d} fill="none" stroke="#3F7F5E" stroke-width={0.014 * k} stroke-linecap="round" />));
                ut.push(blad([a[0] - 0.02 * k, (2. * a[1] + b[1]) / 3.], 0.7 * k, -150.));
                for j in 0..6 {
                    let v = 60. * j as f64 + 15.; let q = v.to_radians();
                    ut.push(fframes::svgr!(<ellipse cx={b[0] + 0.04 * k * q.cos()} cy={b[1] + 0.04 * k * q.sin()} rx={0.032 * k} ry={0.019 * k}
                        transform={format!("rotate({:.1} {:.1} {:.1})", v, b[0] + 0.04 * k * q.cos(), b[1] + 0.04 * k * q.sin())}
                        fill="#F6CF5A" stroke="#C9963A" stroke-width={0.005 * k} />));
                }
                ut.push(fframes::svgr!(<circle cx={b[0]} cy={b[1]} r={0.022 * k} fill="#E58A4E" stroke="#B8643A" stroke-width={0.004 * k} />));
            }
            Sak::Fjaril(p, oppen) => {
                let (c, k) = (pr(p), 2.0 * px(p));
                let o = oppen.max(0.15);
                for sid in [-1., 1.] {
                    ut.push(fframes::svgr!(<ellipse cx={c[0] + sid * 0.035 * k * o} cy={c[1] - 0.014 * k} rx={0.036 * k * o} ry={0.03 * k} fill="#B389C9" stroke="#7E5A9A" stroke-width={0.005 * k} />));
                    ut.push(fframes::svgr!(<ellipse cx={c[0] + sid * 0.025 * k * o} cy={c[1] + 0.02 * k} rx={0.025 * k * o} ry={0.02 * k} fill="#C9A3DA" stroke="#7E5A9A" stroke-width={0.005 * k} />));
                }
                ut.push(fframes::svgr!(<ellipse cx={c[0]} cy={c[1]} rx={0.007 * k} ry={0.03 * k} fill="#5A3F6E" />));
            }
            Sak::Kvist(p, svaj, med_blad) => {
                let (b, k) = (pr(p), px(p));
                let b = [b[0] + svaj * k, b[1]];
                let kb = 1.6 * k;
                let d = format!("M{:.1},-30 Q{:.1},{:.1} {:.1},{:.1}", b[0] + 0.5 * k, b[0] + 0.25 * k, b[1] - 0.45 * k, b[0] + 0.02 * k, b[1] - 0.03 * k);
                ut.push(fframes::svgr!(<path d={d} fill="none" stroke="#8A6A4A" stroke-width={0.018 * k} stroke-linecap="round" />));
                ut.push(blad([b[0] + 0.4 * k, b[1] - 0.6 * k], 0.8 * k, 60.));
                if med_blad { ut.push(blad([b[0] + 0.02 * k, b[1] - 0.03 * k], kb, 100.)); }
            }
            Sak::BladIMun => {
                let q = self.mun_varld(f);
                ut.push(blad(pr(q), 1.6 * px(q), 25.));
            }
        }}
        fframes::svgr!(<g>{ut}</g>)
    }

    /// buske framför dinon (titta-fram): en klunga i ängens teal, i bild
    fn buske<'a>(&self, cam: &Camera) -> Svgr<'a> {
        let bas = vec3(-0.75, 0., 0.25);
        let Some(b) = cam.project(bas, WIDTH as f32, HEIGHT as f32) else { return Svgr::empty() };
        let k = cam.pixel_size(bas, 1., HEIGHT as f32) as f64;
        let mut ut: Vec<Svgr<'a>> = vec![];
        for (j, &(u, v, r, f)) in [(-0.45, 0.28, 0.3, "#2D7A66"), (0.4, 0.3, 0.32, "#2D7A66"), (-0.15, 0.45, 0.36, "#3F917A"), (0.25, 0.5, 0.34, "#3F917A"), (0.0, 0.66, 0.3, "#55A58B")].iter().enumerate() {
            let c = [b.x as f64 + u * k, b.y as f64 - v * k];
            let n = 9; let mut d = String::new();
            for q in 0..=n {
                let a = TAU * q as f64 / n as f64 + 0.4 * j as f64; let rr = r * k;
                let p = [c[0] + rr * a.cos(), c[1] + rr * a.sin()];
                if q == 0 { d += &format!("M{:.1},{:.1}", p[0], p[1]); } else { let am = a - 0.5 * TAU / n as f64;
                    d += &format!(" Q{:.1},{:.1} {:.1},{:.1}", c[0] + 1.16 * rr * am.cos(), c[1] + 1.16 * rr * am.sin(), p[0], p[1]); }
            }
            ut.push(fframes::svgr!(<path d={d + " Z"} fill={f} stroke="#22604F" stroke-width={0.02 * k} />));
        }
        fframes::svgr!(<g>{ut}</g>)
    }
}

impl Video for Dino {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> {
        Duration::Seconds(match self.bara { Some(i) => RORELSER[i].1, None => RORELSER.iter().map(|r| r.1).sum::<f64>() } as f32)
    }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (i, u) = self.var(frame.seconds() as f64);
        let s = self.pose(i, u);
        let mut f = self.farg.clone();
        let mut m = self.mask.clone();
        let (pos, nara) = self.stall(&mut f, &s);
        self.konturdjup(&mut f, self.kam_pos(i));
        self.stall(&mut m, &s);
        let cam = self.kamera(i);
        let (bf, bm) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam));
        let ansikte = self.ans.rita(&f, &cam, s.min);
        let _ = ctx;
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        // horisonten: där marken långt bort möter himlen
        let hor = pr(vec3(40., 0., 0.15))[1].clamp(0., 1080.);
        // golvskuggan under kroppen och kontaktskuggor där huden når marken (svagare ju högre dinon är i ett hopp)
        let mitt = vec3(pos.x, 0., pos.z);
        let sk = pr(mitt);
        let skr = cam.pixel_size(mitt, 1.0, HEIGHT as f32) as f64;
        let o = (1. - s.lyft / 0.2).clamp(0.3, 1.);
        let kontakt: Vec<Svgr<'a>> = if s.lyft > 0.01 { vec![] } else { nara.iter().step_by(6).map(|p| {
            let q = pr(vec3(p.x, 0., p.z)); let r = cam.pixel_size(*p, 1., HEIGHT as f32) as f64;
            fframes::svgr!(<ellipse cx={q[0]} cy={q[1]} rx={0.06 * r} ry={0.018 * r} fill="#5A4A7A" opacity="0.05" />)
        }).collect() };
        let buske = self.rita_saker(&s, &f, &cam);
        let namn = if std::env::var("ETIKETT").is_ok() { RORELSER[i].0 } else { "" };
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
                <filter id="suddig"><feGaussianBlur stdDeviation="2.5" /></filter>
                <mask id="dinoform" mask-type="alpha"><image href={bm.href()} x="0" y="0" width="1920" height="1080" /></mask>
                <filter id="inat" x="0" y="0" width="1" height="1"><feMorphology in="SourceAlpha" operator="erode" radius="9" /><feGaussianBlur stdDeviation="6" /></filter>
                <mask id="dinoskugg" mask-type="alpha"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#inat)" /></mask>
                <filter id="mjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="5" /></filter>
                <filter id="kontakt" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="7" /></filter>
                <linearGradient id="mark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4EBD2" /><stop offset="1" stop-color="#CFE0BE" /></linearGradient>
                <radialGradient id="skugga"><stop offset="0" stop-color="#5A4A7A" stop-opacity="0.3" /><stop offset="1" stop-color="#5A4A7A" stop-opacity="0" /></radialGradient>
            </defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            <rect x="0" y={hor} width="1920" height={1080. - hor} fill="url(#mark)" />
            <ellipse cx={sk[0]} cy={sk[1]} rx={0.95 * skr} ry={0.2 * skr} fill="url(#skugga)" opacity={o} />
            <g filter="url(#kontakt)" style="mix-blend-mode:multiply">{kontakt}</g>
            <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
            <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
            <g mask="url(#dinoform)">{ansikte}</g>
            {buske}
            <text x="60" y="1030" font-family="Helvetica" font-size="64" fill="#7A2440">{namn}</text>
        </svg>)
    }
}
