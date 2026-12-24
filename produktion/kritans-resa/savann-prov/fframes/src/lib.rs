//! Kritans resa, prov: Bussen till savannen (bussen inifrån som Sannas referensbild 21/12) (format/kritans-resa.md, Sanna 21/12). Tre delar, ingen röst:
//! 1. (0–9 s på kodens klocka) var kartan. Den är ersatt av introt, lilla planeten (`../../intro/`, Sanna 21/12 "replace map"):
//!    filmen härifrån börjar vid T_A, och introt fogas på före med kritövergången (README). Tiderna i koden är kvar.
//! 2. bild A, ut genom fönstret (9–21 s): savannen glider förbi, bussen stannar, giraffen står mitt i fönstret,
//!    paus för gissningen, klistermärket poppar. Kattens huvud bakifrån i 3D nere i bild, öronen reagerar.
//! 3. bild B, framifrån (21–29 s): katten på sätet, bussen kör igen, giraffen glider ut ur fönstret bakom, katten vinkar och blir glad.
//! Katten är Meshy-katten (../exportera-katt.mjs: data/katt.glb, data/katt.json) med 101:s 3D-recept: färgen olyst, ljuset i en
//! vit mask genom #toon, konturen ett baksideskal på ett spökskelett som skjuts bort från kameran (konturdjup), så att linjen blir ren
//! (Sanna 21/12: "cat needs to have clean lines"). Ingen line boil eller pastell på katten; svag line boil på 2D-delarna.
pub mod en;
pub mod nalle_bild;
pub mod nalle_flow;
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Duration, FFramesContext, Frame, Svgr, Video};
use kritan::kritan_ritar as kr;
use serde_json::Value;
use std::collections::HashMap;
use std::f64::consts::{PI, TAU};

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;

// tiderna (s)
const T_A: f64 = 9.0;
const T_B: f64 = 21.0;
const SLUT: f64 = 47.5;
const BROMS: [f64; 2] = [11.0, 13.0];   // bussen saktar in, står still vid 13
const POP: f64 = 15.5;                  // giraffens klistermärke, efter 2,5 s gissningspaus
const GAS: [f64; 2] = [19.5, 21.0];     // bussen kör igen
const PX_PER: f64 = 300.;               // mellanlagrets fart i px/s (fönstrets mått)
/// lejonet, andra djurmötet (21/12): samma stopp som giraffens (bromsa, gissa, poppa, kör, titta efter), LEJON_D s senare
const LEJON_D: f64 = 18.5;

// fönstret i bild A: öppningen i fönstrets egna mått (FW × FH), marken på MARK
const FW: f64 = 1640.;
const FH: f64 = 830.; // rutan går längre ner så att mer av utsikten syns (Sanna 21/12: "window is lower down")
const MARK: f64 = 520.;
/// giraffen i fönstret (Sanna 21/12: "in bus window make it bugger"), fötterna nära fönstrets underkant
const GIRAFF_SKALA: f64 = 1.0;
/// Flow-bakgrunden: bredd i fönstrets px, överkant och fart (av vägen)
const BG_B: f64 = 1640.;
const BG_Y: f64 = -40.;
const BG_FART: f64 = 0.15;
/// akaciornas höjd i fönstrets px
const AKACIA_H: f64 = 300.;
/// träden och sakerna i mellanlagret i tur och ordning: fil, bredd/höjd, höjd i förhållande till AKACIA_H, slumpad höjd ±
/// (Flow scene-37–40 21/12, gjorda med akacian som mall, klippta utan vit kant; Sanna 21/12: "some heigh diffrences to trees")
// de första baobab-, rundträds-, palm- och småsaksbilderna (Flow 21/12) avvisades: "new trees and assets look bad"
const TRAD: [(&str, f64, f64, f64); 6] = [("akacia-1.png", 1844. / 1396., 0.8, 0.2), ("buske.png", 1286. / 507., 0.38, 0.1),
    ("akacia-smal.png", 458. / 665., 1.65, 0.15), ("baobab.png", 916. / 650., 0.75, 0.1), ("sten.png", 1259. / 661., 0.28, 0.1),
    ("akacia-2.png", 2068. / 1376., 1.35, 0.2)];
/// lejondockan (assets/rekvisita/lejon-fyra, lejon-rigg.json): delarna i en 1024-ruta; mitten och fötterna i riggens px
const LEJON_O: [f64; 2] = [459., 962.];
/// riggens px → fönstrets px (lejonet ca 470 px högt, giraffen 640)
const LEJON_S: f64 = 0.8;
const LEJON_HUVUD: [f64; 2] = [271., 704.];
/// Flow-giraffens höjd i fönstrets px
const GIRAFF_H: f64 = 640.;
/// giraffens fötter i fönstrets px: strax ovanför rutans nedre kant i bild
const GIRAFF_Y: f64 = 790.;
/// bild A: kameran (x, y, z) och blickpunkten, från huvudet i vila; huvudet vrids SIDA grader mot kameran
const KAM: [f32; 6] = [-1.3, 0.06, 0.4, 0., 0.13, 0.39]; // nära ansiktet, mer av rutan (Sanna 21/12)
/// kameran vriden runt katten mot dess framsida (grader, 0 = rakt från sidan), så att ansiktet syns mer (Sanna 21/12: "turn it more toward us")
const VINKEL: f32 = 30.;
const ARM_NED: f64 = 70.;
const ARM_FRAM: f64 = -55.;
const UNDERARM: f64 = 0.;
/// närmre armen: grader mindre ned och mindre fram än den bortre
const NARA_UT: f64 = 14.;
const NARA_FRAM: f64 = 12.;
/// kattens material som standard (se Prov::mat)
const MAT: &str = "kant,sammet,ao,varm,glans,skugga,krita"; // D Allt (Sanna 21/12) + svag kritskuggning (21/12)
/// varv Taubin-utjämning på kattens yta (0 = som Meshy gav den)
const SLATA: usize = 0; // Meshy 7.5-katten (21/12) är slät nog; remeshen 40k gav bulor
const SIDA: f64 = -14.; // huvudet lite vänt mot kameran
/// katten flyttad åt vänster i bild (Sanna 21/12: "positon cat to the left"), px i A och B
/// bild B: kameran och blickpunkten (y från höften i vila)

// färger (format/regler: kraftigt färgfält + pappersvitt + ljus figur + små varma klickar)
/// bussen inifrån (Sannas referensbild 21/12): korallröd vägg runt rutan, mörkbrun kant, blått säte
const BUSS: &str = "#E9B444";   // syns bara i glipan mellan utsikten och fönsterbildens öppning: väggkantens gula (scene-63)
/// rutan i bild: x, y, bredd (höjden följer FH)
const RUTA: [f64; 3] = [36., 30., 1848.];
/// rutans höjd i bild (nedre kanten där tassarna vilar)
const RUTA_H: f64 = 940.;
const PAPPER: &str = "#F6EFE4";
const KONTUR: u32 = 0x7d5a52;
const KONTUR_TJOCK: f32 = 0.0055;
/// nallens kritljus: ljusbildens del över LJ_TROSKEL (medel av RGB) blir korn, styrka NALLE_LJUS=… (0,25)
/// tröjans rosa ränder: färg, avstånd och bredd i bild (px)
const RAND_FARG: &str = "#F7A8C4"; const RAND_AVST: f64 = 62.; const RAND_BRED: f64 = 20.;
/// nallens kritskugga: ljusbildens del under SK_TROSKEL (medel av RGB) blir korn, styrka NALLE_SKUGGA=… (0,3)
const SK_K: f64 = 4.; const SK_TROSKEL: f64 = 0.6;
fn nalle_skugga() -> f64 { std::env::var("NALLE_SKUGGA").ok().and_then(|v| v.parse().ok()).unwrap_or(0.3) }
/// nallens huvud vänt mot rutan (grader, + bort från kameran), NALLE_TITT=… för prov
fn nalle_titt() -> f64 { std::env::var("NALLE_TITT").ok().and_then(|v| v.parse().ok()).unwrap_or(20.) }
const LJ_K: f64 = 8.; const LJ_TROSKEL: f64 = 0.9;
fn nalle_ljus() -> f64 { std::env::var("NALLE_LJUS").ok().and_then(|v| v.parse().ok()).unwrap_or(0.25) }
const KONTURDJUP: f32 = if NALLE { 0.06 } else { 0.03 };   // nallen: djupare, annars sticker konturen fram vid tröjans fållar och flimrar

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (PI * x).sin() } else { 0. } }
/// ett klistermärke som poppar: 0 → 1 med en studs (fjäder) från t0
fn popp(t: f64, t0: f64) -> f64 { let u = t - t0; if u < 0. { 0. } else { 1. - (-7. * u).exp() * (11. * u).cos() } }
/// en heltalshash, för slumpen som måste vara samma i varje bildruta
fn h(i: i64) -> f64 { let x = ((i as f64 + 1.3) * 12.9898).sin() * 43758.5453; x - x.floor() }

/// vilket djurmöte (0 giraffen, 1 lejonet) och tiden i giraffens tidslinje (lejonets möte är en kopia LEJON_D s senare)
fn episod(t: f64) -> (usize, f64) { if t < T_B + 8. { (0, t) } else { (1, t - LEJON_D) } }

/// bussens fart 0–1
fn fart(t: f64) -> f64 {
    let t = episod(t).1;
    if t < BROMS[0] { 1. } else if t < BROMS[1] { 1. - mjuk((t - BROMS[0]) / (BROMS[1] - BROMS[0])) }
    else if t < GAS[0] { 0. } else { mjuk((t - GAS[0]) / (GAS[1] - GAS[0])) }
}

// ---- katten ----
struct Punkt { p: Vec3, n: Vec3 }
struct Katt {
    /// nallens sittklipp (Meshy "Sitting Clap", data/nalle-sitt.json): leden och dess rotationer per bild (30 bilder/s)
    sitt: Vec<(String, NodeId, Vec<Quat>)>,
    root: NodeId,
    spok_root: NodeId,
    offset: u32,
    spok_offset: u32,
    len: u32,
    ben: HashMap<&'static str, NodeId>,
    vila: Vec<Quat>,
    arm: [f32; 2],
    kna: [f32; 2],
    ora_bak: [f32; 2],
    ora_ut: [f32; 2],
    sv_upp: f32,
    sv_axel: Vec3,
    hb: f64,
    ogon: Vec<Punkt>,
    nos: Punkt,
    kinder: Vec<Punkt>,
}

/// figuren: katten, eller nallen med `--features nalle` (Sanna 21/12: "instead of cat … try a cute teddy"; ../exportera-katt.mjs nalle).
/// Nallen har mörkbruna ögon och en mörk rund nos överst på nosplattan.
#[cfg(not(feature = "nalle"))]
const FIG: (&[u8], &str, [&str; 2]) = (include_bytes!("../data/katt.glb"), include_str!("../data/katt.json"), ["#7A9A34", "#9DB84E"]);
#[cfg(feature = "nalle")]
const FIG: (&[u8], &str, [&str; 2]) = (include_bytes!("../data/nalle.glb"), include_str!("../data/nalle.json"), ["#4A2A1A", "#6E4630"]);
const NALLE: bool = cfg!(feature = "nalle");
#[cfg(feature = "nalle")] const FIG_SITT: &str = include_str!("../data/nalle-sitt.json");
#[cfg(not(feature = "nalle"))] const FIG_SITT: &str = "{}";
/// hur mycket av rörelsen nallen behåller (1 = som katten)
const RORELSE: f32 = 0.3;
/// nallen sänkt (m) och lutad fram (grader) vid rutan; NALLE_POSE=sänkt,lutning för prov
fn nalle_pose() -> [f64; 2] {
    let mut p = [0., 0.];
    if let Ok(v) = std::env::var("NALLE_POSE") { for (i, x) in v.split(',').enumerate().take(2) { if let Ok(x) = x.parse() { p[i] = x; } } }
    p
}
/// pälsmasken: kattens vita päls ljusare än 0,6; nallens bruna (ca 0,54) över 0,45, men inte tröjan (0,28) eller konturen (0,39)
const PALS_TROSKEL: &str = if NALLE { "0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1" } else { "0 0 0 1 1" };
/// nallens huvud är ca 1,37 gånger kattens (HB), så kameran går lika mycket längre bort
const KAM_SKALA: f32 = if NALLE { 1.37 } else { 1. };

const BEN: [&str; 23] = ["Hips", "Spine", "Spine2", "Neck", "Head", "LeftShoulder", "RightShoulder", "LeftArm", "RightArm", "LeftForeArm", "RightForeArm", "LeftHand", "RightHand", "LeftUpLeg", "RightUpLeg", "LeftLeg", "RightLeg",
    "oraV", "oraH", "svans0", "svans1", "svans2", "svans3"];

/// skalet: hörnen flyttas ut längs den svetsade normalen, jämnt (inget brus: ren linje)
fn skal(g: &Geometry, tjock: f32) -> Geometry {
    let mut summa: HashMap<[i32; 3], Vec3> = HashMap::new();
    let nyckel = |p: Vec3| [(p.x * 1e4).round() as i32, (p.y * 1e4).round() as i32, (p.z * 1e4).round() as i32];
    for (p, n) in g.positions.iter().zip(&g.normals) { *summa.entry(nyckel(*p)).or_insert(Vec3::ZERO) += *n; }
    let mut s = g.clone();
    s.uvs = vec![Vec2::ZERO; g.positions.len()];
    for p in s.positions.iter_mut() { *p += summa[&nyckel(*p)].normalize_or_zero() * tjock; }
    s.update_bounds();
    s
}

/// jämnar ut Meshys bulor (Sanna 21/12, remesh "to have better model"): Taubin-utjämning på den svetsade ytan
/// (krymper inte), sedan normaler som delas över UV-sömmarna så att ljuset blir mjukt
fn slata(g: &mut Geometry, varv: usize) {
    let nyckel = |p: Vec3| [(p.x * 1e4).round() as i32, (p.y * 1e4).round() as i32, (p.z * 1e4).round() as i32];
    let mut id: HashMap<[i32; 3], usize> = HashMap::new();
    let rep: Vec<usize> = g.positions.iter().map(|p| { let n = id.len(); *id.entry(nyckel(*p)).or_insert(n) }).collect();
    let mut p = vec![Vec3::ZERO; id.len()];
    for (i, &k) in rep.iter().enumerate() { p[k] = g.positions[i]; }
    let mut gr: Vec<Vec<usize>> = vec![vec![]; p.len()];
    for t in g.indices.chunks(3) {
        let [a, b, c] = [rep[t[0] as usize], rep[t[1] as usize], rep[t[2] as usize]];
        for (u, v) in [(a, b), (b, c), (c, a)] { if u != v { if !gr[u].contains(&v) { gr[u].push(v); } if !gr[v].contains(&u) { gr[v].push(u); } } }
    }
    for k in 0..varv * 2 {
        let f = if k % 2 == 0 { 0.5 } else { -0.53 };
        let q: Vec<Vec3> = (0..p.len()).map(|i| if gr[i].is_empty() { p[i] } else {
            let m = gr[i].iter().fold(Vec3::ZERO, |s, &j| s + p[j]) / gr[i].len() as f32; p[i] + (m - p[i]) * f }).collect();
        p = q;
    }
    let mut n = vec![Vec3::ZERO; p.len()];
    for t in g.indices.chunks(3) {
        let [a, b, c] = [rep[t[0] as usize], rep[t[1] as usize], rep[t[2] as usize]];
        let fn_ = (p[b] - p[a]).cross(p[c] - p[a]);
        n[a] += fn_; n[b] += fn_; n[c] += fn_;
    }
    for (i, &k) in rep.iter().enumerate() { g.positions[i] = p[k]; g.normals[i] = n[k].normalize_or_zero(); }
    g.update_bounds();
}

impl Katt {
    fn ny(farg: &mut Scene, mask: &mut Scene) -> Self {
        let model = Model::from_gltf(FIG.0).expect("figurens glb");
        let j: Value = serde_json::from_str(FIG.1).expect("figurens json");
        let mut ut = None;
        for (i, sc) in [farg, mask].into_iter().enumerate() {
            let inst = model.add_to(sc, None);
            let mid = (inst.offset..inst.offset + inst.len).map(NodeId).find(|id| matches!(&sc[*id].object, Object::Mesh(m) if m.skin.is_some())).expect("riggad mesh");
            { let m = sc[mid].mesh_mut().unwrap(); let mut g = (*m.geometry).clone(); slata(&mut g, SLATA); m.geometry = std::sync::Arc::new(g); }
            let geo = sc[mid].mesh_mut().unwrap().geometry.clone();
            { let m = sc[mid].mesh_mut().unwrap();
              if i == 0 { let mut mat = Material::unlit(Rgb::WHITE); mat.map = m.material.map.clone(); m.material = mat; }
              else { m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.).env_intensity(0.);
                     // nallens tyg (Sanna 21/12: "more fabric material for teddy"): normalkartan ur meshy-prov/nalle/nalle-tyg.py, bara i ljuset
                     #[cfg(feature = "nalle")] {
                         let tyg = Texture::decode_linear(include_bytes!("../data/nalle-tyg.png")).expect("nalle-tyg.png");
                         m.material.normal_map = Some(std::sync::Arc::new(tyg));
                         m.material.normal_scale = std::env::var("TYG").ok().and_then(|s| s.parse().ok()).unwrap_or(1.);
                     } }
              m.cast_shadow = false; }
            // spökskelettet med konturskalet
            let spok = model.add_to(sc, None);
            let smid = NodeId(mid.0 - inst.offset + spok.offset);
            { let m = sc[smid].mesh_mut().unwrap(); m.geometry = std::sync::Arc::new(skal(&geo, KONTUR_TJOCK));
              m.material = if i == 0 { Material::unlit(Rgb::hex(KONTUR)) } else { Material::unlit(Rgb::WHITE) }.side(Side::Back); m.cast_shadow = false; }
            if i == 1 {
                sc.add(Node::light(Light::ambient(Rgb::WHITE, 0.55)));
                sc.add(Node::light(Light::directional(Rgb::WHITE, 2.2, vec3(-1.5, 2.5, 2.0))));
            }
            if ut.is_none() {
                let ben = BEN.iter().map(|n| (*n, inst.find(sc, &format!("mixamorig{n}")).or_else(|| inst.find(sc, n)).unwrap_or_else(|| panic!("ben {n}")))).collect::<HashMap<_, _>>();
                let vila = (0..inst.len).map(|k| sc[NodeId(inst.offset + k)].rotation).collect();
                let f = |v: &Value| v.as_f64().unwrap() as f32;
                let tk = &j["tecken"];
                let v3 = |a: &Value| vec3(f(&a[0]), f(&a[1]), f(&a[2]));
                let pk = |a: &Value| Punkt { p: v3(&a["p"]), n: v3(&a["n"]) };
                // nallens sittklipp: bild 0 är den lugna sittposen, bild 8– klappar händerna
                let sitt = if NALLE {
                    let sj: Value = serde_json::from_str(FIG_SITT).expect("nalle-sitt.json");
                    sj["ben"].as_object().unwrap().iter().filter_map(|(n, v)| {
                        let id = inst.find(sc, n)?;
                        Some((n.clone(), id, v.as_array().unwrap().iter().map(|q| Quat::from_xyzw(f(&q[0]), f(&q[1]), f(&q[2]), f(&q[3]))).collect()))
                    }).collect()
                } else { vec![] };
                ut = Some(Katt { sitt, root: inst.root, spok_root: spok.root, offset: inst.offset, spok_offset: spok.offset, len: inst.len, ben, vila,
                    arm: [f(&tk["ARM"]["Left"]), f(&tk["ARM"]["Right"])], kna: [f(&tk["KNA"]["Left"]), f(&tk["KNA"]["Right"])],
                    ora_bak: [f(&tk["ORA_BAK"]["V"]), f(&tk["ORA_BAK"]["H"])], ora_ut: [f(&tk["ORA_UT"]["V"]), f(&tk["ORA_UT"]["H"])],
                    sv_upp: f(&tk["SV_UPP"]), sv_axel: v3(&tk["SV_AXEL"]),
                    hb: j["HB"].as_f64().unwrap(), ogon: j["ogon"].as_array().unwrap().iter().map(pk).collect(), nos: pk(&j["nos"]),
                    kinder: j["kinder"].as_array().unwrap().iter().map(pk).collect() });
            }
        }
        ut.unwrap()
    }

    /// vrid ett ben kring en axel i kattens eget rum (som vridV i riggtestet), ovanpå det nuvarande läget
    fn vrid(&self, sc: &mut Scene, n: &str, axel: Vec3, grader: f64) {
        let b = self.ben[n];
        let rot = sc.world_matrix(self.root).to_scale_rotation_translation().1;
        let par = sc[b].parent().map(|p| sc.world_matrix(p).to_scale_rotation_translation().1).unwrap_or(Quat::IDENTITY);
        let q = Quat::from_axis_angle((rot * axel).normalize(), (grader as f32).to_radians());
        sc[b].rotation = par.inverse() * q * par * sc[b].rotation;
    }
    fn huvud(&self, sc: &mut Scene, x: f64, y: f64, z: f64) {
        for (n, a) in [("Neck", 0.4), ("Head", 0.6)] { self.vrid(sc, n, Vec3::Y, a * y); self.vrid(sc, n, Vec3::X, a * x); self.vrid(sc, n, Vec3::Z, a * z); }
    }
    /// öronen: bak (+ bakåt, − spetsade framåt), ut (+ hänger åt sidan), vrid kring höjden
    fn oron(&self, sc: &mut Scene, i: usize, bak: f64, ut: f64, vr: f64) {
        let n = ["oraV", "oraH"][i];
        self.vrid(sc, n, Vec3::X, self.ora_bak[i] as f64 * bak); self.vrid(sc, n, Vec3::Z, self.ora_ut[i] as f64 * ut); self.vrid(sc, n, Vec3::Y, vr);
    }
    fn svans(&self, sc: &mut Scene, upp: f64, vift: f64, fas: f64) {
        for (i, n) in ["svans0", "svans1", "svans2", "svans3"].iter().enumerate() {
            self.vrid(sc, n, self.sv_axel, self.sv_upp as f64 * if i == 0 { upp } else { 0. });
            self.vrid(sc, n, Vec3::Y, vift * (0.5 + 0.25 * i as f64) * (fas - 0.8 * i as f64).sin());
        }
    }
    /// sittande grundpose: armarna ned (66°, som riggtestet), låren fram, knäna böjda
    fn sitt(&self, sc: &mut Scene) {
        for k in 0..self.len { sc[NodeId(self.offset + k)].rotation = self.vila[k as usize]; }
        for (i, s) in ["Left", "Right"].iter().enumerate() {
            self.vrid(sc, &format!("{s}Arm"), Vec3::Z, self.arm[i] as f64 * 66.);
            self.vrid(sc, &format!("{s}ForeArm"), Vec3::Z, self.arm[i] as f64 * 8.);
            self.vrid(sc, &format!("{s}Arm"), Vec3::X, -self.kna[i] as f64 * 18.);   // händerna lite fram, mot knäna
            self.vrid(sc, &format!("{s}UpLeg"), Vec3::X, self.kna[i] as f64 * 88.);
            self.vrid(sc, &format!("{s}Leg"), Vec3::X, -self.kna[i] as f64 * 88.);
        }
    }
    /// står vid rutan (Sanna 21/12: "cats bottom body looks odd sitting"): benen raka under väggen,
    /// armarna fram så att tassarna vilar på rutans nedre kant
    /// sittklippets bild f (mellan bilderna mjukt), bara lederna där vikt > 0 blandas in; filt väljer lederna
    fn sitt_bild(&self, sc: &mut Scene, f: f64, vikt: f32, filt: impl Fn(&str) -> bool) {
        for (n, id, q) in &self.sitt { if !filt(n) { continue; }
            let i = (f.max(0.) as usize).min(q.len() - 1); let j = (i + 1).min(q.len() - 1); let u = (f - i as f64).clamp(0., 1.) as f32;
            let m = q[i].slerp(q[j], u); sc[*id].rotation = sc[*id].rotation.slerp(m, vikt); }
    }
    fn vid_rutan(&self, sc: &mut Scene) {
        for k in 0..self.len { sc[NodeId(self.offset + k)].rotation = self.vila[k as usize]; }
        // nallen sitter som Meshys "Sitting Clap" bild 0: tassarna vilar på knäna (Sanna 21/12: "sitting position and arms look more natural")
        if NALLE { self.sitt_bild(sc, 0., 1., |n| !n.contains("Hips")); return; }
        for (i, s) in ["Left", "Right"].iter().enumerate() {
            // närmre armen (höger, mot kameran) lite ut från kroppen, så att den inte trycks in i bröstet (Sanna 21/12: "smooth the chest")
            let (ned, fram) = if i == 1 { (ARM_NED - NARA_UT, ARM_FRAM + NARA_FRAM) } else { (ARM_NED, ARM_FRAM) };
            self.vrid(sc, &format!("{s}Arm"), Vec3::Z, self.arm[i] as f64 * ned);
            self.vrid(sc, &format!("{s}Arm"), Vec3::X, -self.kna[i] as f64 * fram);
            self.vrid(sc, &format!("{s}ForeArm"), Vec3::X, -self.kna[i] as f64 * UNDERARM);
        }
    }
    /// vinka med armen i (0 vänster, 1 höger), k 0–1, u fasen
    fn vinka(&self, sc: &mut Scene, i: usize, k: f64, u: f64) {
        let s = ["Left", "Right"][i];
        let a = self.arm[i] as f64;
        let in_ = mjuk((u - 0.25) / 0.5); // svängen börjar när armen nästan är uppe
        let sv = |d: f64| (TAU * 1.6 * (u - d)).sin() * in_;
        self.vrid(sc, &format!("{s}Shoulder"), Vec3::Z, -a * 10. * k);
        // armen högt och ut åt sidan så att tassen vinkar bredvid kinden, trampdynan mot oss (inte framför munnen)
        self.vrid(sc, &format!("{s}Arm"), Vec3::Z, -a * (114. + 6. * sv(0.)) * k);
        self.vrid(sc, &format!("{s}Arm"), Vec3::X, -self.kna[i] as f64 * 30. * k);
        self.vrid(sc, &format!("{s}Arm"), Vec3::Z, -a * 75. * k);
        self.vrid(sc, &format!("{s}ForeArm"), Vec3::Z, -a * (26. + 15. * sv(0.06)) * k);
        self.vrid(sc, &format!("{s}Hand"), Vec3::Z, -a * 16. * sv(0.16) * k);
    }
    /// vinken utifrån (../../utsidan, Sanna 21/12: "wave is not clear looks odd"): bortre armen lyfts fram och upp bakom kroppen,
    /// så att tassen står bredvid huvudet mot utsikten; svängen ligger i bildplanet (fram/bak), långsam och stor, från axeln
    /// (raka armar, ingen snurr). Provat 21/12: att lyfta armen åt sidan (Z) gömmer tassen bakom huvudet i profil
    fn vinka_ute(&self, sc: &mut Scene, i: usize, k: f64, u: f64) {
        let e = |n: &str, d: f64| std::env::var(n).ok().and_then(|s| s.parse().ok()).unwrap_or(d);
        let (upp, fram, sv_a, hz) = (e("VINK_UPP", 40.), e("VINK_FRAM", -62.), e("VINK_SV", 16.), e("VINK_HZ", 1.3));
        let s = ["Left", "Right"][i];
        let a = self.arm[i] as f64;
        let in_ = mjuk((u - 0.3) / 0.4);
        let sv = |d: f64| (TAU * hz * (u - d)).sin() * in_;
        self.vrid(sc, &format!("{s}Shoulder"), Vec3::Z, -a * 14. * k);
        self.vrid(sc, &format!("{s}Arm"), Vec3::Z, -a * upp * k);
        self.vrid(sc, &format!("{s}Arm"), Vec3::X, -self.kna[i] as f64 * (fram + sv_a * sv(0.)) * k);
        self.vrid(sc, &format!("{s}Hand"), Vec3::X, -self.kna[i] as f64 * 10. * sv(0.12) * k);
    }
    /// spökskelettet följer kroppen och skjuts bort från kameran (konturdjup, 101)
    fn konturdjup(&self, sc: &mut Scene, kam: Vec3) {
        for k in 0..self.len {
            let (b, g) = (NodeId(self.offset + k), NodeId(self.spok_offset + k));
            let (p, r, s) = (sc[b].position, sc[b].rotation, sc[b].scale);
            sc[g].position = p; sc[g].rotation = r; sc[g].scale = s;
        }
        let rw = sc.world_matrix(self.root);
        let d = (rw.w_axis.truncate() - kam).length().max(0.5);
        let k = (d + KONTURDJUP) / d;
        let m = Mat4::from_translation(kam) * Mat4::from_scale(Vec3::splat(k)) * Mat4::from_translation(-kam) * rw;
        let (s_, r, p) = m.to_scale_rotation_translation();
        sc[self.spok_root].scale = s_; sc[self.spok_root].rotation = r; sc[self.spok_root].position = p;
    }
}

/// kattens läge vid t: (glad 0–1, blink, förvånad 0–1)
/// blick: punkten i bild som katten tittar på och hur mycket (0 = rakt fram mot tittaren)
struct Min { glad: f64, blink: f64, forv: f64, blick: [f64; 2], titt: f64, gasp: f64 }

// ---- 2D ----
/// en yta på huvudet, projicerad: c, u (åt sidan), v (uppåt längs ytan)
struct Yta { c: [f64; 2], u: [f64; 2], v: [f64; 2] }
impl Yta {
    fn pt(&self, x: f64, y: f64) -> [f64; 2] { [self.c[0] + x * self.u[0] + y * self.v[0], self.c[1] + x * self.u[1] + y * self.v[1]] }
    fn ellips(&self, x: f64, y: f64, sx: f64, sy: f64) -> String {
        let mut s = String::new();
        for i in 0..=28 { let a = i as f64 / 28. * TAU; let p = self.pt(x + sx * a.cos(), y + sy * a.sin()); s += &format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, p[0], p[1]); }
        s + "Z"
    }
    fn linje(&self, p: &[[f64; 2]]) -> String { p.iter().enumerate().map(|(i, q)| { let r = self.pt(q[0], q[1]); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, r[0], r[1]) }).collect() }
    fn bredd(&self) -> f64 { self.v[0].hypot(self.v[1]) }
}

fn tuva<'a>(x: f64, y: f64, s: f64, f: &'static str) -> Svgr<'a> {
    let tr = format!("translate({x:.1} {y:.1}) scale({s:.3})");
    fframes::svgr!(<path transform={tr} d="M-40 0 C-36 -30 -30 -46 -22 -60 C-20 -40 -14 -26 -8 -18 C-6 -44 2 -70 10 -84 C12 -56 16 -34 20 -20 C26 -40 34 -52 44 -58 C38 -36 40 -18 42 0 Z" fill={f} />)
}


/// en Flow-akacia med foten i (x, y) och höjden hh
fn akacia<'a>(ctx: &FFramesContext<'a, '_>, fil: &str, bw: f64, x: f64, y: f64, hh: f64) -> Svgr<'a> {
    match ctx.get_image(fil) { Some(im) => fframes::svgr!(<image href={im.href()} x={x - hh * bw / 2.} y={y - hh} width={hh * bw} height={hh} />), None => Svgr::empty() }
}


pub struct Prov {
    farg: Scene,
    mask: Scene,
    katt: Katt,
    renderer: Renderer,
    /// bussens väg i fönstrets px: s(t) var 1/120 s från 0
    vag: Vec<f64>,
    /// giraffens plats i lagret (fönstrets px) så att den står mitt i fönstret när bussen stannar
    giraff_x: f64,
    /// lejonets mitt i lagret, mitt i fönstret (lite till höger, katten sitter nere till vänster) vid andra stoppet
    lejon_x: f64,
    /// 106: var i lagret inga lösa saker får stå i `bild` och `landskap` (vägen in), som i första stoppet
    pub fri: Vec<(f64, f64)>,
    /// huvudets och höftens plats i den sittande grundposen (kamerorna står still när huvudet rör sig)
    vila_pos: (Vec3, Vec3),
    /// kattens material (Sanna 21/12 "try all"): kanter, sammet, ao, varm, glans, skugga; KATT_MAT=… väljer för prov
    mat: String,
    /// djuren i fönstret (giraffen, lejonet); false i vägen in (../../utsidan), där fönsterbilden börjar utan djur
    pub djur: bool,
    /// landskapet i fönstret: SAVANNEN, eller stoppens eget (../../stopp/src/salen.rs: ISEN)
    pub land: Land,
    /// 107: egna saker i mellanlagret i `bild` och `landskap` (vägen in): fil, bredd/höjd, x i lagret, botten, höjd (fönstrets px)
    pub extra: Vec<(&'static str, f64, f64, f64, f64)>,
    /// bakgrunden förskjuten så här långt åt vänster (fönstrets px), så att skarven mellan plattorna inte hamnar mitt i bild vid ett stopp (110)
    pub bg_fas: f64,
}

/// ett landskap: bakgrundsbilden, sakerna i mellanlagret (som TRAD) och det som far förbi närmast (None = grästuvor, annars en bild)
#[derive(Clone, Copy)]
pub struct Land { pub bakgrund: &'static str, pub saker: &'static [(&'static str, f64, f64, f64)], pub nara: Option<(&'static str, f64)>,
    /// liv i landskapet (110 floden, ../../stopp/src/floden.rs): moln, vågor, skuggor och vind. None = bara bilderna
    pub liv: Option<(LivBak, LivSak)> }
/// ritas över bakgrundsbilden, i bildens px (1640 × 923): tiden och hur långt bilden glidit
pub type LivBak = for<'a, 'b, 'c> fn(f64, f64, &'c FFramesContext<'a, 'b>) -> Svgr<'a>;
/// en sak på marken: tiden, (fil, bredd/höjd), [x, botten, höjd]
pub type LivSak = for<'a, 'b, 'c> fn(f64, (&'static str, f64), [f64; 3], &'c FFramesContext<'a, 'b>) -> Svgr<'a>;
pub const SAVANNEN: Land = Land { bakgrund: "savann.jpg", saker: &TRAD, nara: None, liv: None };

/// nallen sedd utifrån, i bussens fönster (../../utsidan): lugn sittpose, egen min. vrid: huvudet i grader (+ bort från kameran,
/// som NALLE_TITT), hopp: m uppåt
/// vink 0–1 lyfter bortre armen och vinkar (Sanna 21/12: "can bear wave on hej"), vfas sekunder sedan vinken började
/// lut: kroppen lutar fram (grader, − bakåt), upp 0–1: sträcker på halsen (../../stopp), fran 0–1: blandas mot provets pose vid fran_t
/// (stoppet börjar där vägen in slutar, så att inget hoppar i skarven)
#[derive(Default, Clone, Copy)]
/// gasp 0–1: nallen gäspar (ögonen ihop, munnen ett O, huvudet lite upp)
/// klapp 0–1: armarna tar sittklippets klapp (Meshy "Sitting Clap") vid klippets bild kbild (stopp 3: i takt med zebrans hovar)
pub struct Ute { pub glad: f64, pub blink: f64, pub vrid: f64, pub hopp: f64, pub vink: f64, pub vfas: f64, pub lut: f64, pub upp: f64, pub fran: f64, pub fran_t: f64, pub gasp: f64, pub klapp: f64, pub kbild: f64,
    /// stora ögon och runt O (elefanten sprutar på rutan)
    pub forv: f64 }

impl Prov {
    pub fn new() -> Self {
        let (mut farg, mut mask) = (Scene::new(), Scene::new());
        let katt = Katt::ny(&mut farg, &mut mask);
        let n = (SLUT * 120.) as usize + 2;
        let mut vag = vec![0.; n];
        for i in 1..n { vag[i] = vag[i - 1] + fart(i as f64 / 120.) / 120.; }
        let stopp = vag[(BROMS[1] * 120.) as usize];
        let lejon_x = FW / 2. + 150. + vag[((BROMS[1] + LEJON_D) * 120.) as usize] * PX_PER;
        let vila_pos = { let mut sc = farg.clone(); katt.sitt(&mut sc); (sc.world_position(katt.ben["Head"]), sc.world_position(katt.ben["Hips"])) };
        Prov { mat: std::env::var("KATT_MAT").unwrap_or_else(|_| MAT.into()), farg, mask, katt, vila_pos, renderer: kritan::bild::renderer(), vag, giraff_x: FW / 2. + stopp * PX_PER, lejon_x, fri: vec![], djur: true, land: SAVANNEN, extra: vec![], bg_fas: 0. }
    }
    fn s(&self, t: f64) -> f64 { let i = (t * 120.).clamp(0., (self.vag.len() - 2) as f64); let a = i.floor() as usize; self.vag[a] + (self.vag[a + 1] - self.vag[a]) * (i - a as f64) }

    /// kattens pose vid t (båda scenerna), returnerar minen
    /// nallen rör sig lite (Sanna 21/12: "minimal movement, no wave"): hela posen blandas mot en stilla grundpose
    /// (vid rutan, huvudet lite vänt mot kameran), bara RORELSE av rörelsen är kvar; ansiktets uttryck är som förut
    fn posera(&self, sc: &mut Scene, t: f64, bild_b: bool) -> Min {
        let min = self.posera_full(sc, t, bild_b);
        if !NALLE { return min; }
        let k = &self.katt;
        let nu: Vec<Quat> = (0..k.len).map(|i| sc[NodeId(k.offset + i)].rotation).collect();
        let y = sc[k.root].position.y;
        k.vid_rutan(sc);
        // tittar ut genom rutan, mot djuren (Sanna 21/12: "have bear look out of window"; klappen togs bort, "clap looks bad")
        k.huvud(sc, -4., nalle_titt(), 0.);
        for i in 0..k.len { let n = NodeId(k.offset + i); sc[n].rotation = sc[n].rotation.slerp(nu[i as usize], RORELSE); }
        // sitter vid rutan: lite lägre och lutad fram mot den, huvudet rätas upp igen
        let p = nalle_pose();
        k.vrid(sc, "Spine", Vec3::X, p[1] * 0.6); k.vrid(sc, "Spine2", Vec3::X, p[1] * 0.4); k.huvud(sc, -p[1], 0., 0.);
        sc[k.root].position.y = y * RORELSE - p[0] as f32;
        min
    }

    fn posera_full(&self, sc: &mut Scene, t: f64, bild_b: bool) -> Min {
        let k = &self.katt;
        sc[k.root].position = Vec3::ZERO;
        sc[k.root].rotation = Quat::IDENTITY;
        k.vid_rutan(sc);
        // händelserna i tiden te (giraffens tidslinje), svängningarna i t så att inget hoppar när lejonets möte börjar
        let (ep, te) = episod(t);
        let gung = (TAU * 1.7 * t).sin() * fart(t);
        k.vrid(sc, "Spine", Vec3::Z, 1.2 * gung);
        // tröghet (Sanna 21/12: "polish animation of cat"): kroppen tippar fram när bussen bromsar och bak när den gasar,
        // huvudet kommer efter (0,2 s senare) och svänger tillbaka; + X = framåt i färdriktningen
        let acc = |t: f64| (fart(t + 0.08) - fart(t - 0.08)) / 0.16;
        let lut = |t: f64| (0..8).map(|i| acc(t - 0.05 * i as f64)).sum::<f64>() / 8.; // mjukad, så att stopp inte rycker
        k.vrid(sc, "Spine", Vec3::X, -9. * lut(t) + 1.6 * (TAU * t / 3.4).sin()); // + andning
        k.vrid(sc, "Spine2", Vec3::X, 0.8 * (TAU * t / 3.4 - 0.6).sin());
        // vägens små gupp: kroppen studsar lite, huvudet släpar efter
        let gupp = |t: f64| ((TAU * 2.3 * t).sin().max(0.).powi(3) * 0.6 + 0.4 * (TAU * 3.7 * t + 1.).sin().max(0.).powi(4)) * fart(t);
        sc[k.root].position.y = -0.006 * gupp(t) as f32;
        let slap = 6. * lut(t - 0.2) + 2.2 * gupp(t - 0.09);
        // armarna och tassarna (Sanna 21/12: "polish hands and arms animations so they look more natural"):
        // tassarna vilar på rutans kant och följer guppen med eftersläp (överarm → underarm → tass),
        // tar spjärn när bussen bromsar, och klappar två gånger på kanten när giraffen poppar upp
        let klapp = |i: usize| { let t0 = POP + 0.15 + 0.12 * i as f64; bump(te, t0, 0.32) + 0.8 * bump(te, t0 + 0.38, 0.3) };
        for (i, sd) in ["Left", "Right"].iter().enumerate() {
            let (arm, kna) = (k.arm[i] as f64, k.kna[i] as f64);
            let fas = 0.05 * i as f64; // armarna inte exakt i takt
            k.vrid(sc, &format!("{sd}Arm"), Vec3::Z, arm * (1.6 * gupp(t - 0.05 - fas) + 1.2 * (TAU * t / 3.4 - 0.3).sin()));
            k.vrid(sc, &format!("{sd}Arm"), Vec3::X, kna * (5. * lut(t - 0.1) - 22. * klapp(i)));
            k.vrid(sc, &format!("{sd}ForeArm"), Vec3::X, -kna * (2.5 * gupp(t - 0.11 - fas) + 3. * lut(t - 0.18) - 16. * klapp(i)));
            k.vrid(sc, &format!("{sd}Hand"), Vec3::X, kna * (4. * gupp(t - 0.17 - fas) + 12. * klapp(i - 0).max(0.) * (1. - (te - POP).abs().min(1.))));
        }
        // blinket stängs snabbt (0,06 s) och öppnas mjukare (0,1 s)
        let blink = [10.4, 14.2, 17.6, 22.9, 26.8].iter().map(|&b| { let u = te - b; if u < 0. || u > 0.2 { 0. } else if u < 0.06 { mjuk(u / 0.06) } else if u < 0.1 { 1. } else { 1. - mjuk((u - 0.1) / 0.1) } }).fold(0., f64::max);
        let mut min = Min { glad: 0., blink, forv: 0., blick: [0., 0.], titt: 0., gasp: 0. };
        // öronen följer huvudet med eftersläp (gupp och inbromsning)
        let oronslap = 5. * gupp(t - 0.16) + 10. * lut(t - 0.3);
        // öronen ryck ibland
        for (i, t0) in [(0, 10.9), (1, 12.1), (0, 25.9)] { let u = te - t0; if (0. ..0.35).contains(&u) { k.oron(sc, i, 0., -14. * (PI * u / 0.35).sin(), 0.); } }
        if !bild_b {
            // del 1: tittar framåt och ut, huvudet följer det som glider förbi; vid stoppet spetsas öronen, vid poppet ett nick
            // vid lejonets möte tonas följandet in (annars hoppar huvudet när mötet börjar)
            let in_ = if ep == 1 { mjuk((t - T_B - 8.) / 1.5) } else { 1. };
            let folj = in_ * (1. - fonster(te, BROMS[1] - 0.6, GAS[0], 0.5)) * 7. * (TAU * t / 3.1).sin();
            let spets = fonster(te, BROMS[1] - 0.3, GAS[0] + 0.5, 0.5);
            // tydligare poser (Sanna 21/12: "stage bigger, clearer poses"): kroppen lutar fram mot rutan när djuret dyker upp,
            // drar sig först lite bak (förvånad, 0,3 s), och gör ett litet glatt hopp när klistermärket poppar (sätter sig mjukt)
            let in_titt = if ep == 1 { mjuk((t - T_B - 8.) / 1.5) } else { 1. };
            let titta = in_titt * fonster(te, BROMS[1] - 0.5, GAS[0] + 0.3, 0.6);
            let ryck = bump(te, BROMS[1] - 0.75, 0.45);
            k.vrid(sc, "Spine", Vec3::X, 8. * titta - 5. * ryck);
            k.vrid(sc, "Spine2", Vec3::X, 4. * titta);
            let hopp = bump(te, POP + 0.05, 0.42) - 0.3 * bump(te, POP - 0.13, 0.18) + 0.25 * bump(te, POP + 0.47, 0.22) * -1.;
            sc[k.root].position.y += 0.035 * hopp as f32;
            // nicket vid poppet: liten förberedelse uppåt (0,15 s) före nicken ner
            let nick = -8. * bump(te, POP + 0.1, 0.6) + 2.5 * bump(te, POP - 0.1, 0.25);
            k.huvud(sc, -8. - 9. * spets + 6. * ryck + nick + slap, SIDA + folj - 12. * spets, 12. * bump(te, POP + 0.5, 1.8));
            min.forv = fonster(te, BROMS[1] - 0.2, POP, 0.3);
            min.glad = fonster(te, POP + 0.1, GAS[0] - 0.5, 0.25);
            for i in 0..2 { k.oron(sc, i, -26. * spets + oronslap, 0., folj * 1.4 + 14. * bump(te, POP + 0.1, 0.5) * if i == 0 { 1. } else { -1. }); }
            let gl = fonster(te, POP + 0.1, GAS[0] - 0.5, 0.3);
            k.svans(sc, 14. * gl, 7. + 8. * gl, TAU * t / if gl > 0.5 { 0.9 } else { 2.4 });
        } else {
            // del 2: bussen kör, giraffen glider bakåt; katten vänder huvudet efter den (mot tittaren), vinkar hej då, blir glad
            // huvudvridningen: liten förberedelse åt andra hållet, sedan efter giraffen; tillbaka med mjuk översväng
            let bak = mjuk((te - 21.3) / 2.2) * (1. - mjuk((te - 25.6) / 1.0));
            let forb = 5. * bump(te, 20.9, 0.55) - 6. * bump(te, 26.45, 0.75);
            k.huvud(sc, -8. + 4. * bump(te, 25.4, 0.8) + slap, SIDA - 48. * bak + forb, 4. * fonster(te, 25.2, 28.4, 0.4) * (TAU * t / 1.6).sin());
            // vinken: armen upp med lätt översväng, ner mjukt
            let vk = popp(te, 22.0).max(0.) * (1. - mjuk((te - 24.0) / 0.55));
            if !NALLE { k.vinka(sc, 0, vk, te - 22.0); }   // nallen vinkar inte // bortre armen (Sanna 21/12: vinken skymde munnen när katten vreds mot oss)
            // öronen bakåt medan djuret glider bort, sedan fram igen inför nästa möte
            let bakat = -14. * (1. - mjuk((te - 27.4) / 1.4));
            for i in 0..2 { k.oron(sc, i, bakat - 8. * fonster(te, 25.2, 28.6, 0.3) + oronslap, 0., -8. * bump(te, 21.6, 1.4) * if i == 0 { 1. } else { -1. }); }
            let glad = fonster(te, 25.0, 28.8, 0.25);
            min.glad = glad;
            sc[k.root].position.y += 0.03 * (bump(te, 25.05, 0.4) - 0.3 * bump(te, 24.9, 0.16)) as f32;
            k.svans(sc, 12. * glad, 7. + 9. * glad, TAU * t / if glad > 0.5 { 0.9 } else { 2.4 });
        }
        min
    }

    /// 3D-katten (färgen, ljusmasken) och ansiktet i 2D
    /// ger bilden och sätets överkant i bild (där kattens rumpa sitter)
    /// nallen utifrån (../../utsidan): bilden, huvudets mitt i bild och huvudets höjd i px
    pub fn nalle_ute<'a>(&self, t: f64, ute: Ute) -> (Svgr<'a>, [f64; 2], f64) { let (s, _, h) = self.katt3d(t, false, Some(ute), ([960., 540.], 1.)); (s, [h[0], h[1]], h[2]) }

    /// zoom: (punkt i bild, z) – kameran smalnar av mot punkten, så att nallen blir skarp i närbild (2D-lagren zoomas likadant)
    fn katt3d<'a>(&self, t: f64, b: bool, ute: Option<Ute>, zoom: ([f64; 2], f64)) -> (Svgr<'a>, [f64; 2], [f64; 3]) {
        let (mut f, mut m) = (self.farg.clone(), self.mask.clone());
        let min = match &ute {
            None => { self.posera(&mut m, t, b); self.posera(&mut f, t, b) }
            Some(u) => {
                for sc in [&mut f, &mut m] {
                    let k = &self.katt;
                    sc[k.root].position = Vec3::ZERO; sc[k.root].rotation = Quat::IDENTITY;
                    k.vid_rutan(sc);
                    k.vrid(sc, "Spine", Vec3::X, RORELSE as f64 * 1.6 * (TAU * t / 3.4).sin());   // andas
                    k.vrid(sc, "Spine", Vec3::X, u.lut * 0.6); k.vrid(sc, "Spine2", Vec3::X, u.lut * 0.4);
                    k.vrid(sc, "Neck", Vec3::X, -14. * u.upp - 14. * u.gasp);   // halsen sträcks: huvudet upp och lite bak
                    k.huvud(sc, -4. + 0.5 * u.lut - 10. * u.upp, u.vrid, 0.);
                    if u.vink > 0. { k.vinka_ute(sc, 0, u.vink, u.vfas); }   // bortre armen, bakom kroppen (aldrig framför)
                    if u.klapp > 0. { k.sitt_bild(sc, u.kbild, u.klapp as f32, |n| n.contains("Arm") || n.contains("Hand")); }
                    sc[k.root].position.y = (u.hopp + 0.02 * u.upp) as f32;
                    if u.fran > 0. {
                        let mut p = sc.clone(); self.posera(&mut p, u.fran_t, false);
                        for i in 0..k.len { let n = NodeId(k.offset + i); sc[n].rotation = sc[n].rotation.slerp(p[n].rotation, u.fran as f32); }
                        let y = sc[k.root].position.y; sc[k.root].position.y = y + (p[k.root].position.y - y) * u.fran as f32;
                    }
                }
                Min { glad: u.glad, blink: u.blink.max(mjuk((u.gasp - 0.2) / 0.3)), forv: u.forv, blick: [0., 0.], titt: 0., gasp: u.gasp }
            }
        };
        let (huvud, hoft) = self.vila_pos;
        // som Sannas referensbild (21/12, "bus again more like ref image but no steering wheel"): katten i profil nere till
        // vänster, vänd framåt (åt höger i bild), stora rutan bakom; ses från gången, lite framifrån så att ansiktet syns
        let _ = (b, hoft);
        let v = std::env::var("KATT_VINKEL").ok().and_then(|s| s.parse().ok()).unwrap_or(VINKEL).to_radians();
        let (dir, hoger) = (vec3(-v.cos(), 0., v.sin()), vec3(v.sin(), 0., v.cos())); // från huvudet mot kameran, bildens höger
        let (pos, mal, fov) = (huvud + (dir * -KAM[0] + Vec3::Y * KAM[1] + hoger * KAM[2]) * KAM_SKALA, huvud + (Vec3::Y * KAM[4] + hoger * KAM[5]) * KAM_SKALA, 32.);
        let cam = Camera::perspective(fov).position(pos).look_at(mal).clip(0.05, 50.);
        let cam = if zoom.1 == 1. { cam } else {
            let f = 540. / (fov / 2.).to_radians().tan();
            let dir = cam.forward() + cam.right() * ((zoom.0[0] - 960.) as f32 / f) - cam.up_vector() * ((zoom.0[1] - 540.) as f32 / f);
            Camera::perspective(2. * ((fov / 2.).to_radians().tan() / zoom.1 as f32).atan().to_degrees()).position(pos).look_at(pos + dir).clip(0.05, 50.)
        };
        self.katt.konturdjup(&mut f, pos);
        self.katt.konturdjup(&mut m, pos);
        let huvud_px = {
            let hp = f.world_position(self.katt.ben["Head"]);
            let pr = |p: Vec3| cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([0., 0.], |q| [q.x as f64, q.y as f64]);
            let (a, c) = (pr(hp), pr(hp + Vec3::Y * self.katt.hb as f32));
            [a[0], a[1], (c[1] - a[1]).abs().max((c[0] - a[0]).abs())]
        };
        let (bf, bm) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam));
        let mut min = min;
        let (blick, titt) = self.blick(t, b);
        min.blick = blick; min.titt = titt;
        let ansikte = self.ansikte(&f, &cam, &min);
        let har = |n: &str| self.mat.split(',').any(|m| m == n);
        let farg_filter = if har("varm") { "url(#varm)" } else { "" };
        let skugga = if har("skugga") { fframes::svgr!(<g mask="url(#inte-rutan)" opacity="0.3"><image href={bf.href()} x="0" y="0" width="1920" height="1080" filter="url(#kattskugga)" /></g>) } else { Svgr::empty() };
        let kant = if har("kant") { fframes::svgr!(<g style="mix-blend-mode:screen" mask="url(#palsmask)" opacity="0.8"><image href={bf.href()} x="0" y="0" width="1920" height="1080" filter="url(#kantljus)" /></g>) } else { Svgr::empty() };
        let sammet = if har("sammet") { fframes::svgr!(<g style="mix-blend-mode:screen" mask="url(#palsmask)" opacity="0.45"><image href={bf.href()} x="0" y="0" width="1920" height="1080" filter="url(#sammet)" /></g>) } else { Svgr::empty() };
        // svag kritskuggning (Sanna 21/12: "crayon shading to the cat, highlights and shadows, like a subtle crayon texture"):
        // kornig krita bara i skuggorna och på ljuset, inte över hela pälsen (det jämna kornet avvisades tidigare)
        let krita = if har("krita") { fframes::svgr!(<g>
            <filter id="kritskugga" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
                <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.6 -1.6 -1.6 0 3.6" result="sk0" />
                <feComposite in="sk0" in2="SourceAlpha" operator="in" result="sk" />
                <feTurbulence type="fractalNoise" baseFrequency="0.75 0.22" numOctaves="2" seed="4" result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.2" result="g" />
                <feComposite in="sk" in2="g" operator="in" result="skg" />
                <feFlood flood-color="#9C6256" />
                <feComposite in2="skg" operator="in" />
            </filter>
            <filter id="kritljus" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
                <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.6 2.6 2.6 0 -7.2" result="lj0" />
                <feComposite in="lj0" in2="SourceAlpha" operator="in" result="lj" />
                <feTurbulence type="fractalNoise" baseFrequency="0.7 0.2" numOctaves="2" seed="11" result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.2" result="g" />
                <feComposite in="lj" in2="g" operator="in" result="ljg" />
                <feFlood flood-color="#FFF7EA" />
                <feComposite in2="ljg" operator="in" />
            </filter>
            <g style="mix-blend-mode:multiply" mask="url(#palsmask)" opacity="0.13"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#kritskugga)" /></g>
            <g style="mix-blend-mode:screen" mask="url(#palsmask)" opacity="0.16"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#kritljus)" /></g>
        </g>) } else { Svgr::empty() };
        // nallens tröja: rött ändras knappt av det varma ljuset (R gånger minst 0,68), så skuggan och stickningen syntes inte.
        // Ett starkare, neutralt ljus bara på det röda (Sanna 21/12: "more fabric material")
        let troj_ljus = if NALLE { fframes::svgr!(<g>
            <filter id="trojval" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.5 -3 -3 0 -0.3" />
                <feComponentTransfer><feFuncA type="discrete" tableValues="0 0 1 1" /></feComponentTransfer>
            </filter>
            <filter id="trojljus" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feComponentTransfer>
                    <feFuncR type="table" tableValues="0.5 0.64 0.8 0.94 1" />
                    <feFuncG type="table" tableValues="0.5 0.64 0.8 0.94 1" />
                    <feFuncB type="table" tableValues="0.5 0.64 0.8 0.94 1" />
                </feComponentTransfer>
            </filter>
            <mask id="trojmask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><image href={bf.href()} x="0" y="0" width="1920" height="1080" filter="url(#trojval)" /></mask>
            <g style="mix-blend-mode:multiply" mask="url(#trojmask)"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#trojljus)" /></g>
        </g>) } else { Svgr::empty() };
        let ao = if har("ao") { fframes::svgr!(<g style="mix-blend-mode:multiply" mask="url(#palsmask)" opacity="0.4"><image href={bf.href()} x="0" y="0" width="1920" height="1080" filter="url(#ao)" /></g>) } else { Svgr::empty() };
        // nallen platt som ett klistermärke (Sanna 21/12: "white rim and flat look"): bara den platta färgen, konturen och ansiktet,
        // inget 3D-ljus, och en vit kant (skillen vita-kanter: 3 px + 1 % av höjden, nallen ca 900 px i bild)
        if NALLE {
            let mitt = cam.project(hoft + vec3(0., -0.07, 0.06), WIDTH as f32, HEIGHT as f32).map_or([1300., 900.], |q| [q.x as f64, q.y as f64]);
            let (rx, ry) = (mitt[0], mitt[1]);
            let rander = fframes::svgr!(<g filter="url(#randkrita)" fill={RAND_FARG} opacity="0.9">{
                (-12..8).map(|i| { let y = ry + i as f64 * RAND_AVST; fframes::svgr!(<rect x={(rx - 800.).to_string()} y={y.to_string()} width="1600" height={RAND_BRED.to_string()} rx="6" />) }).collect::<Vec<_>>()
            }</g>);
            return (fframes::svgr!(<g>
                <filter id="nallekant" x="-0.05" y="-0.05" width="1.1" height="1.1" color-interpolation-filters="sRGB">
                    <feMorphology in="SourceAlpha" operator="dilate" radius={(3. + 9. * zoom.1).to_string()} result="d" />
                    <feGaussianBlur in="d" stdDeviation="0.8" result="dm" />
                    <feFlood flood-color="#FFFDF8" result="v" /><feComposite in="v" in2="dm" operator="in" result="k" />
                    <feMerge><feMergeNode in="k" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <mask id="palsmask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><image href={bf.href()} x="0" y="0" width="1920" height="1080" filter="url(#pals)" /></mask>
                // svagt kritljus där ljuset faller (Sanna 21/12: "add some subtle crayon texture highlight to bear"): ljusa delar av
                // ljusbilden (med tygets normalkarta) blir korniga kritdrag i varm vit, stilla korn (ingen boil)
                <filter id="nalleljus" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080" color-interpolation-filters="sRGB">
                    <feColorMatrix in="SourceGraphic" type="matrix" values={format!("0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  {LJ_K} {LJ_K} {LJ_K} 0 {}", -LJ_K * 3. * LJ_TROSKEL)} result="lj0" />
                    <feGaussianBlur in="lj0" stdDeviation="2" result="lj1" />
                    <feComposite in="lj1" in2="SourceAlpha" operator="in" result="lj" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.7 0.18" numOctaves="2" seed="11" result="n" />
                    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.2" result="g" />
                    <feComposite in="lj" in2="g" operator="in" result="ljg" />
                    <feFlood flood-color="#FFF4E2" />
                    <feComposite in2="ljg" operator="in" />
                </filter>
                // rosa kritränder på tröjan (Sanna 21/12: "try to add some pink crayon stripes to teddy t.shirt"): vågräta drag som följer
                // nallen, bara på tröjans röda, med kritkant och korn (stilla, ingen boil)
                <filter id="trojval2" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.5 -3 -3 0 -0.3" />
                    <feComponentTransfer><feFuncA type="discrete" tableValues="0 0 1 1" /></feComponentTransfer>
                </filter>
                <mask id="nalletroja" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><image href={bf.href()} x="0" y="0" width="1920" height="1080" filter="url(#trojval2)" /></mask>
                <filter id="randkrita" x="-0.1" y="-0.1" width="1.2" height="1.2">
                    <feTurbulence type="fractalNoise" baseFrequency="0.05 0.3" numOctaves="2" seed="7" result="v" />
                    <feDisplacementMap in="SourceGraphic" in2="v" scale="7" xChannelSelector="R" yChannelSelector="G" result="d" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.8 0.25" numOctaves="2" seed="3" result="n" />
                    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.0" result="g" />
                    <feComposite in="d" in2="g" operator="in" />
                </filter>
                // svag kritskugga där ljuset inte når (Sanna 21/12: "add a bit of crayon texture shadow to teddy"): ljusbildens mörka
                // del under SK_TROSKEL blir korniga, varmbruna kritdrag som multipliceras, stilla korn (ingen boil)
                <filter id="nalleskugga" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080" color-interpolation-filters="sRGB">
                    <feColorMatrix in="SourceGraphic" type="matrix" values={format!("0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  {} {} {} 0 {}", -SK_K, -SK_K, -SK_K, SK_K * 3. * SK_TROSKEL)} result="sk0" />
                    <feGaussianBlur in="sk0" stdDeviation="2" result="sk1" />
                    <feComposite in="sk1" in2="SourceAlpha" operator="in" result="sk" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.75 0.22" numOctaves="2" seed="4" result="n" />
                    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.2" result="g" />
                    <feComposite in="sk" in2="g" operator="in" result="skg" />
                    <feFlood flood-color="#7A3E22" />
                    <feComposite in2="skg" operator="in" />
                </filter>
                <g filter="url(#nallekant)">
                    <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
                    <g style="mix-blend-mode:multiply" opacity={nalle_skugga().to_string()}><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#nalleskugga)" /></g>
                    <g style="mix-blend-mode:screen" opacity={nalle_ljus().to_string()}><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#nalleljus)" /></g>
                    <g mask="url(#palsmask)">{ansikte}</g>
                </g>
            </g>), mitt, huvud_px);
        }
        (fframes::svgr!(<g>
            {skugga}
            <image href={bf.href()} x="0" y="0" width="1920" height="1080" filter={farg_filter} />
            <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
            // glansen bara på pälsen: masken är färgbildens ljusa delar, så konturen förblir mörk
            <mask id="palsmask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><image href={bf.href()} x="0" y="0" width="1920" height="1080" filter="url(#pals)" /></mask>
            <g style="mix-blend-mode:screen" mask="url(#palsmask)"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#glans)" /></g>
            {troj_ljus}
            {ao}
            {krita}
            {sammet}
            {kant}
            <g mask="url(#palsmask)">{ansikte}</g>
        </g>), cam.project(hoft + vec3(0., -0.07, 0.06), WIDTH as f32, HEIGHT as f32).map_or([1300., 900.], |q| [q.x as f64, q.y as f64]), huvud_px)
    }

    /// ansiktet som i riggtestet (ansikte()), i 2D ovanpå: kinder, ögon med glans, nos och mun ("w")
    /// vart ögonen tittar (Sanna 21/12: "eyes should follow what cats looking at"): framåt ut genom rutan när bussen kör,
    /// på giraffens huvud från stoppet tills den glidit förbi, sedan på tittaren när katten vinkar och blir glad
    fn blick(&self, t: f64, b: bool) -> ([f64; 2], f64) {
        let sc = RUTA[2] / FW;
        let (ep, te) = episod(t);
        // djurets huvud i fönstrets px: giraffens, eller lejonets mellan ögonen
        let djur = if ep == 0 {
            let (gx, gw) = (self.giraff_x - self.s(t) * PX_PER, GIRAFF_H * 933. / 1439.);
            [gx - 0.33 * gw, GIRAFF_Y - 0.88 * GIRAFF_H]
        } else {
            [self.lejon_x - self.s(t) * PX_PER + (222. - LEJON_O[0]) * LEJON_S, GIRAFF_Y + (568. - LEJON_O[1]) * LEJON_S]
        };
        let giraff = [RUTA[0] + djur[0] * sc, RUTA[1] + djur[1] * sc];
        let fram = [1750. + 140. * (TAU * t / 3.1).sin(), 430. + 40. * (TAU * t / 4.3).sin()];
        let blanda = |a: [f64; 2], b: [f64; 2], k: f64| [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
        // efter giraffen tittar katten på tittaren; vid lejonets möte går blicken mjukt ut genom rutan igen
        let ut_igen = if ep == 1 { mjuk((t - T_B - 8.) / 0.5) } else { 1. };
        let t = te;
        if !b {
            // djuret syns i rutan strax före stoppet: blicken hittar det lite före huvudet vänds (ögon leder)
            let k = mjuk((t - (BROMS[1] - 1.0)) / 0.35);
            (blanda(fram, giraff, k), ut_igen)
        } else {
            let mot_tittaren = mjuk((t - 25.3) / 0.3);
            (giraff, 1. - mot_tittaren)
        }
    }

    fn ansikte<'a>(&self, sc: &Scene, cam: &Camera, min: &Min) -> Svgr<'a> {
        let k = &self.katt;
        let hm = sc.world_matrix(k.ben["Head"]);
        let upp = (hm.to_scale_rotation_translation().1 * Vec3::Y).normalize();
        let proj = |p: Vec3| cam.project(p, WIDTH as f32, HEIGHT as f32).map(|q| [q.x as f64, q.y as f64]).unwrap_or([-9999., -9999.]);
        let yta = |pk: &Punkt, rx: f64, ry: f64| -> (Yta, f64) {
            let (p, n) = (hm.transform_point3(pk.p), hm.transform_vector3(pk.n).normalize());
            let u = upp.cross(n).normalize(); let v = n.cross(u).normalize();
            let c = proj(p); let a = proj(p + u * rx as f32); let b = proj(p + v * ry as f32);
            let fram = n.dot((cam_pos(cam) - p).normalize()) as f64;
            (Yta { c, u: [a[0] - c[0], a[1] - c[1]], v: [b[0] - c[0], b[1] - c[1]] }, fram)
        };
        let hb = k.hb;
        let mut ut: Vec<Svgr<'a>> = vec![];
        for kn in &k.kinder {
            let (y, f) = if NALLE { yta(kn, 0.13 * hb, 0.12 * hb) } else { yta(kn, 0.17 * hb, 0.11 * hb) }; if f < 0.1 { continue; }
            let op = if NALLE { 0.6 } else { 0.4 } * mjuk((f - 0.1) / 0.25);   // nallen: runda, tydligare kinder
            ut.push(fframes::svgr!(<path d={y.ellips(0., 0., 1., 1.)} fill="#FF8C96" opacity={op} filter="url(#kind)" />));
        }
        for og in &k.ogon {
            let s = (1. + 0.25 * min.forv) * if NALLE { 0.5 } else { 1. };   // nallen: små runda ögon (Sanna 21/12, bilden)
            let (y, f) = yta(og, 0.175 * hb * s, 0.215 * hb * s) /* större ögon (Sanna 21/12) */;
            let tona = mjuk((f - 0.12) / 0.25); if tona < 0.02 { continue; }
            if min.glad > 0.5 {
                let p: Vec<[f64; 2]> = (0..20).map(|i| { let a = (0.12 + 0.76 * i as f64 / 19.) * PI; [a.cos(), a.sin() * 0.75 - 0.2] }).collect();
                ut.push(fframes::svgr!(<path d={y.linje(&p)} stroke="#2a1a1e" stroke-width={(y.bredd() * if NALLE { 0.26 } else { 0.32 }).max(2.)} /* nallen tunnare (Sanna 21/12: "eyes closed line look very thick") */ stroke-linecap="round" fill="none" opacity={tona} />));
                continue;
            }
            let hh = 1. - 0.93 * min.blink;
            let kant = (y.bredd() * 0.07).max(1.5);
            if hh < 0.3 {
                // blinket: bara locket som en mjuk båge
                let p: Vec<[f64; 2]> = (0..16).map(|i| { let a = (0.1 + 0.8 * i as f64 / 15.) * PI; [a.cos(), -0.25 * a.sin() - 0.35] }).collect();
                ut.push(fframes::svgr!(<path d={y.linje(&p)} stroke="#3a2622" stroke-width={kant * if NALLE { 1.8 } else { 1.6 }} stroke-linecap="round" fill="none" opacity={tona} />));
                continue;
            }
            // nallen: svarta knappögon med en glimt, ingen ögonvita (Sanna 21/12: "polish face just black eyes")
            if NALLE {
                ut.push(fframes::svgr!(<g opacity={tona}>
                    <path d={y.ellips(0., -(1. - hh), 0.82, 0.82 * hh)} fill="#1E1410" />
                    <path d={y.ellips(0.28, 0.3 - 0.6 * (1. - hh), 0.2, 0.18 * hh)} fill="#FFFFFF" opacity="0.85" />
                </g>));
                continue;
            }
            // irisen mot blickpunkten, i ögats egna axlar (u åt sidan, v uppåt)
            let (dx, dy) = (min.blick[0] - y.c[0], min.blick[1] - y.c[1]);
            let det = y.u[0] * y.v[1] - y.u[1] * y.v[0];
            let (a, bb) = if det.abs() > 1e-6 { ((dx * y.v[1] - dy * y.v[0]) / det, (y.u[0] * dy - y.u[1] * dx) / det) } else { (0., 0.) };
            let l = a.hypot(bb).max(1e-6);
            let (ix, iy) = (0.27 * min.titt * a / l, -0.06 + 0.2 * min.titt * bb / l - 0.3 * (1. - hh));
            ut.push(fframes::svgr!(<g opacity={tona}>
                <path d={y.ellips(0., -(1. - hh), 1., hh)} fill="#FFFDF8" />
                <path d={y.ellips(ix, iy, 0.64, 0.68 * hh)} fill={FIG.2[0]} />
                <path d={y.ellips(ix, iy - 0.2 * hh, 0.5, 0.3 * hh)} fill={FIG.2[1]} opacity="0.6" />
                <path d={y.ellips(ix, iy, 0.36, 0.42 * hh)} fill="#1E1416" />
                <path d={y.ellips(ix + 0.2, iy + 0.24 * hh, 0.16, 0.14 * hh)} fill="#FFFFFF" />
                <path d={y.ellips(0., -(1. - hh), 1., hh)} fill="none" stroke="#3a2622" stroke-width={kant} />
                <path d={y.linje(&(0..16).map(|i| { let a = (0.12 + 0.76 * i as f64 / 15.) * PI; [a.cos() * 1.02, (a.sin() * 1.02) * hh - (1. - hh)] }).collect::<Vec<_>>())} stroke="#3a2622" stroke-width={kant * 1.9} stroke-linecap="round" fill="none" />
            </g>));
        }
        let (y, f) = yta(&k.nos, hb, hb);
        let tona = mjuk((f + 0.05) / 0.3);
        if tona > 0.02 {
            let bred = (y.bredd() * 0.028).max(2.);
            let kk = 1. + 0.6 * min.glad; let b = 0.06 * kk;
            // gäspningen: ett runt O under nosen i stället för leendet
            let g = mjuk(min.gasp / 0.6);
            let gasp = if g > 0.05 { y.ellips(0.02, -0.28 - 0.06 * g, 0.15 * g + 0.02, 0.21 * g) } else { String::new() };
            let o = if min.forv > 0.5 { let r0 = 0.07 * ((min.forv - 0.5) * 4.).min(1.); y.ellips(0., -0.17, r0 * 0.85, r0) } else { String::new() };
            // nallen: ett enkelt leende under nosen i stället för "w" (Sanna 21/12, bilden)
            let leende = y.linje(&(0..16).map(|i| { let u = i as f64 / 15.; [-0.15 + 0.3 * u, -0.17 - (0.05 + 0.025 * min.glad) * (PI * u).sin()] }).collect::<Vec<_>>());
            let mun: String = [-1., 1.].iter().map(|s| y.linje(&(0..12).map(|i| { let u = i as f64 / 11.; [s * 0.13 * u, -0.1 - b * (PI * u).sin() + 0.02 * u] }).collect::<Vec<_>>())).collect::<String>()
                + &y.linje(&[[0., -0.045], [0., -0.1]]);
            ut.push(fframes::svgr!(<g opacity={tona}>
                <path d={if NALLE { String::new() } else { y.linje(&[[-0.075, 0.03], [0.075, 0.03], [0., -0.045]]) + "Z" }} fill="#e98f97" stroke="#e98f97" stroke-width={(y.bredd() * 0.035).max(2.)} stroke-linejoin="round" />
                <path d={if min.forv > 0.5 { y.linje(&[[0., -0.045], [0., -0.09]]) } else if NALLE { if g > 0.3 { String::new() } else { leende } } else { mun }} stroke={if NALLE { "#3A2418" } else { "#7d4a4e" }} stroke-width={if NALLE { bred * 1.4 } else { bred }} stroke-linecap="round" fill="none" />
                <path d={o} fill="#7d4a4e" />
                <path d={gasp} fill="#5A2A1E" />
                <path d={if NALLE { y.ellips(0., 0., 0.16, 0.1) } else { String::new() }} fill="#3A2418" />
                <path d={if self.mat.split(',').any(|m| m == "glans") { y.ellips(-0.025, 0.012, 0.028, 0.016) } else { String::new() }} fill="#FFFFFF" opacity="0.85" />
            </g>));
        }
        fframes::svgr!(<g>{ut}</g>)
    }

    /// utsikten genom fönstret i fönstrets egna px (FW × FH), förskjuten s
    fn utsikt<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let s = self.s(t) * PX_PER;
        let extra: Vec<Svgr<'a>> = self.extra.iter().filter_map(|&(fil, bh, x, y, h)| match self.land.liv { Some((_, sak)) => Some(sak(t, (fil, bh), [x - s, y, h], ctx)),
            None => ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - s - h * bh / 2.} y={y - h} width={h * bh} height={h} />)) }).collect();
        self.utsikt_med(t, s, &self.fri, if extra.is_empty() { Svgr::empty() } else { fframes::svgr!(<g>{extra}</g>) }, ctx)
    }
    /// bussens sträcka i fönstrets px vid t på provets klocka (stoppen fortsätter härifrån)
    pub fn s_px(&self, t: f64) -> f64 { self.s(t) * PX_PER }
    /// utsikten vid sträckan s (fönstrets px). fri: (x, halva bredden) i lagret där inga träd ställs; extra ritas i mellanlagret
    /// (djuret och det som hör till stoppet), framför träden och bakom gräset
    fn utsikt_med<'a>(&self, t: f64, s: f64, fri: &[(f64, f64)], extra: Svgr<'a>, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        // fjärran kullar, långsamt
        let kx = -(s * 0.15).rem_euclid(1600.);
        let _kullar = format!("translate({kx:.1} 0)");
        // bakgrunden: himmel, kullar och slätt i en Flow-bild, 1640 × 922 i fönstrets px
        let bx = (s * BG_FART + self.bg_fas).rem_euclid(2. * BG_B);
        let bakgrund: Vec<Svgr<'a>> = match ctx.get_image(self.land.bakgrund) {
            Some(im) => (0..3).map(|k| {
                let x0 = k as f64 * BG_B - bx;
                // den speglade plattan går 1,5 px in under nästa, så att de två mjuka kanterna inte lämnar en svag skarv
                let (tr, w) = if k % 2 == 1 { (format!("translate({:.1} {BG_Y}) scale(-1 1)", x0 + BG_B + 1.5), BG_B + 5.5) } else { (format!("translate({x0:.1} {BG_Y})"), BG_B + 4.) };
                // sträckt till rutan (preserveAspectRatio none): bilden är 1640 × 923 och rutan 1644 × 922, så med bildens egna
                // proportioner blev det ca 3 px tomt i varje kant, en gul linje i hela fönstrets höjd vid vissa sträckor (stopp 3, 22/12)
                fframes::svgr!(<image transform={tr} href={im.href()} width={w} height={BG_B * 922. / 1640.} preserveAspectRatio="none" />)
            }).collect(),
            None => vec![],
        };
        let liv = Svgr::from(self.land.liv.map(|(bak, _)| fframes::svgr!(<g transform={format!("translate(0 {BG_Y})")}>{bak(t, bx, ctx)}</g>)));
        // mellanlagret: akacior
        let mut mitt: Vec<Svgr<'a>> = vec![];
        let i0 = ((s - 400.) / 560.).floor() as i64;
        for i in i0..i0 + 5 {
            let x = i as f64 * 560. + 140. * h(i);
            if (x - self.giraff_x).abs() < 330. || (x - self.lejon_x).abs() < 560. || fri.iter().any(|&(fx, fw)| (x - fx).abs() < fw) { continue; }
            let sx = x - s; if sx < -300. || sx > FW + 300. { continue; }
            // Flow-träd och saker (Nano Banana 2.1, 21/12) i tur och ordning, utan vit kant (Sanna 21/12)
            let (fil, bw, hk, sl) = self.land.saker[i.rem_euclid(self.land.saker.len() as i64) as usize];
            let hh = AKACIA_H * hk * (1. + sl * (2. * h(i + 3) - 1.));
            let y = MARK + 8. + 18. * h(i + 7);
            mitt.push(akacia(ctx, fil, bw, sx, y, hh));
        }
        // nära: gräs som far förbi
        let mut nara: Vec<Svgr<'a>> = vec![];
        let sn = s * 2.2; let j0 = (sn / 170.).floor() as i64;
        for j in j0 - 1..j0 + 12 {
            let x = j as f64 * 170. + 60. * h(j * 3) - sn;
            if let Some((fil, bh)) = self.land.nara { if j % 4 == 0 { let hh = 70. + 40. * h(j * 5); nara.push(match self.land.liv { Some((_, sak)) => sak(t, (fil, bh), [x, FH + 34., hh], ctx), None => akacia(ctx, fil, bh, x, FH + 34., hh) }); } continue; }
            nara.push(tuva(x, FH + 6., 0.9 + 0.7 * h(j * 5), if h(j) > 0.5 { "#D9A03C" } else { "#E8B84E" }));
        }
        // giraffen
        let gx = self.giraff_x - s;
        let giraffen = if self.djur && gx > -300. && gx < FW + 300. {
            let pp = popp(t, POP);
            let sk = 1. + 0.12 * (pp - mjuk((t - POP) / 0.9)).max(0.) * 0. + 0.1 * bump(t, POP, 0.45);
            // Flow-giraffen (Nano Banana 2.1, 21/12), fötterna på marken, gungar lite kring fötterna
            let vagg = 1.2 * (TAU * t / 3.7).sin();
            let tr = format!("translate({gx:.1} {GIRAFF_Y:.1}) rotate({vagg:.2}) scale({:.3})", GIRAFF_SKALA * sk);
            let (h, w) = (GIRAFF_H, GIRAFF_H * 933. / 1439.);
            ctx.get_image("giraff.png").map(|im| fframes::svgr!(<g transform={tr}><image href={im.href()} x={-w / 2.} y={-h} width={w} height={h} /></g>))
        } else { None };
        let glimten = if self.djur && gx > -300. && gx < FW + 300. { kr::glimt(t, POP, [gx - 40., GIRAFF_Y - 0.8 * GIRAFF_H * GIRAFF_SKALA], 300., 6, 44.) } else { Svgr::empty() };
        // lejonet
        let lx = self.lejon_x - s;
        let (lejonet, lglimt) = if self.djur && lx > -500. && lx < FW + 500. {
            (self.lejon(t, lx, ctx), kr::glimt(t, POP + LEJON_D, [lx - 80., GIRAFF_Y - 430.], 320., 6, 44.))
        } else { (Svgr::empty(), Svgr::empty()) };
        fframes::svgr!(<g>
            // Flow-savannen (Nano Banana 2.1, 21/12) glider långsamt, varannan spegelvänd så att skarven inte syns
            {bakgrund}{liv}
            // ingen sol (Sanna 21/12: "remove sun")
            <g filter="url(#boil)">{mitt}{Svgr::from(giraffen)}{lejonet}{extra}{nara}</g>
            {glimten}
            {lglimt}
        </g>)
    }

    /// lejondockan som riggtestet (verktyg/djur_rund_riggtest.py, rekvisita/lejon-fyra.md): lagren bakifrån och fram, varje del
    /// skuggar det som ligger bakom (mjuk skugga, bara inom lejonets kontur), ansiktet i kod. Lugna rörelser: andas, svansen
    /// svänger, öronen rör sig, blinkar; ögonen och huvudet följer bussen (katten nere till vänster), glad och nick när det poppar
    fn lejon<'a>(&self, t: f64, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let te = t - LEJON_D;
        let dx = ((300. - x) / 700.).clamp(-1., 1.); // < 0: katten till vänster om lejonet
        let andas = 0.012 * (TAU * t / 2.6).sin();
        let svans = 6. * (TAU * t / 2.4).sin();
        let huvud = 4. * dx + 1.5 * (TAU * t / 5.3).sin() - 5. * bump(te, POP + 0.1, 0.6);
        let ora = [4. * (2.1 * t).sin() - 10. * bump(te, POP, 0.5), -4. * (2.1 * t + 1.).sin() + 10. * bump(te, POP, 0.5)];
        let bl = 1. - [14.3, 17.9, 23.6].iter().map(|&b| fonster(te, b, b + 0.22, 0.08)).fold(0., f64::max);
        let glad = fonster(te, POP + 0.1, GAS[0] + 1.0, 0.3);
        let sk = 1. + 0.08 * bump(te, POP, 0.45);
        let hv = format!("rotate({huvud:.2} {} {})", LEJON_HUVUD[0], LEJON_HUVUD[1]);
        let lager: [(&str, String); 9] = [
            ("svans", format!("rotate({:.2} 694 632)", -svans)), ("ben-1", String::new()), ("ben-3", String::new()),
            ("ben-2", String::new()), ("ben-4", String::new()), ("body", String::new()), ("huvud", hv.clone()),
            ("ora-1", format!("{hv} rotate({:.2} 128 479)", -ora[0])), ("ora-2", format!("{hv} rotate({:.2} 321 479)", -ora[1])),
        ];
        let bild = |del: &str, tr: &str, filter: &str| ctx.get_image(&format!("lejon-{del}.png"))
            .map(|im| fframes::svgr!(<image href={im.href()} transform={tr.to_string()} width="1024" height="1024" filter={filter.to_string()} />));
        let mask: Vec<Svgr<'a>> = lager.iter().filter_map(|(d, tr)| bild(d, tr, "")).collect();
        let mut delar: Vec<Svgr<'a>> = vec![];
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { if let Some(s) = bild(d, tr, "url(#lskugga)") { delar.push(fframes::svgr!(<g mask="url(#lejonmask)">{s}</g>)); } }
            if let Some(b) = bild(d, tr, "") { delar.push(b); }
            if *d == "huvud" { delar.push(self.lejon_ansikte(dx, bl, glad, hv.clone())); }
        }
        let tr = format!("translate({x:.1} {GIRAFF_Y}) scale({:.4} {:.4}) translate({} {})", LEJON_S * sk, LEJON_S * sk * (1. + andas), -LEJON_O[0], -LEJON_O[1]);
        fframes::svgr!(<g transform={tr}>
            <mask id="lejonmask" maskUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><g filter="url(#vitt)">{mask}</g></mask>
            {delar}
        </g>)
    }

    /// lejonets ansikte (riggtestets ansikte()): kinder, ögon med glans som följer bussen, mun som ler mer när det är glatt
    fn lejon_ansikte<'a>(&self, dx: f64, bl: f64, glad: f64, hv: String) -> Svgr<'a> {
        let bx = 7. * dx;
        let kinder: Vec<Svgr<'a>> = [[136., 619., 21.], [309., 619., 21.]].iter().map(|&[x, y, r]| fframes::svgr!(
            <ellipse cx={x + 0.4 * bx} cy={y} rx={r * 0.8} ry={r * 0.62} fill="#EE8C95" opacity="0.67" filter="url(#lkind)" />)).collect();
        let ogon: Vec<Svgr<'a>> = [[182., 568., 13.], [263., 568., 13.]].iter().map(|&[x, y, r]| {
            let (x, y, ry) = (x + bx, y + 2. * dx.abs(), (r * 1.12 * bl).max(1.5));
            let glans = if bl > 0.5 { fframes::svgr!(<ellipse cx={x - 0.35 * r} cy={y - 0.4 * r} rx={0.32 * r} ry={0.32 * r} fill="#FFFFFF" opacity="0.84" />) } else { Svgr::empty() };
            fframes::svgr!(<g><ellipse cx={x} cy={y} rx={r} ry={ry} fill="#2B2523" />{glans}</g>)
        }).collect();
        let (mx, my, w, le) = (221. + 0.4 * bx, 661., 35., 6. + 8. * glad);
        let mun = format!("M{:.1} {:.1} Q{mx:.1} {:.1} {:.1} {:.1}", mx - w / 2., my - 3., my + 2. * le, mx + w / 2., my - 3.);
        fframes::svgr!(<g transform={hv}>{kinder}{ogon}<path d={mun} stroke="#5A2E14" stroke-width="5" stroke-linecap="round" fill="none" /></g>)
    }

    pub fn defs<'a>(&self, t: f64) -> Svgr<'a> { self.defs_z(t, 1.) }
    /// defs för en zoomad bild: line boil 2,5 px i bild, alltså delad med rutans skala och zoomen (CLAUDE.md)
    pub fn defs_z<'a>(&self, t: f64, z: f64) -> Svgr<'a> {
        let boil = if z == 1. { 2.5 } else { 2.5 / (z * RUTA[2] / FW) };
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<defs>
            <filter id="toon" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                // mjukt 3D-ljus i stället för hårda toonsteg (Sanna 21/12: "try the 3d effect"), varma rosabruna skuggor
                <feComponentTransfer>
                    <feFuncR type="table" tableValues="0.68 0.80 0.92 1 1" />
                    <feFuncG type="table" tableValues="0.58 0.73 0.89 0.99 1" />
                    <feFuncB type="table" tableValues="0.62 0.74 0.87 0.97 0.99" />
                </feComponentTransfer>
                <feGaussianBlur stdDeviation="1.4" />
            </filter>
            // glansen: bara de ljusaste delarna av ljusmasken, mjuk och svag, läggs på med screen
            <filter id="glans" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.98  0 0 0 0 0.94  0.33 0.34 0.33 0 0" />
                <feComponentTransfer><feFuncA type="table" tableValues="0 0 0 0 0.05 0.32" /></feComponentTransfer>
                <feGaussianBlur stdDeviation="6" />
                // inom kattens kontur, annars blir det en ljus gloria runt konturen
                <feComposite in2="SourceAlpha" operator="in" />
            </filter>
            <filter id="pals" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.3 0.59 0.11 0 0" />
                <feComponentTransfer><feFuncA type="discrete" tableValues={PALS_TROSKEL} /></feComponentTransfer>
            </filter>
            // kattens material (Sanna 21/12 "try all")
            <filter id="varm" color-interpolation-filters="sRGB">
                <feColorMatrix type="saturate" values="1.2" />
                <feColorMatrix type="matrix" values="1.03 0 0 0 0.01  0 1 0 0 0  0 0 0.94 0 0  0 0 0 1 0" />
            </filter>
            <filter id="kantljus" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feOffset in="SourceAlpha" dx="-18" dy="12" result="o" />
                <feComposite in="SourceAlpha" in2="o" operator="out" />
                <feGaussianBlur stdDeviation="5" result="b" />
                <feFlood flood-color="#FFF3D6" /><feComposite in2="b" operator="in" />
            </filter>
            <filter id="sammet" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="erode" radius="16" result="e" />
                <feComposite in="SourceAlpha" in2="e" operator="out" />
                <feGaussianBlur stdDeviation="9" result="b" />
                <feFlood flood-color="#FFD9D2" /><feComposite in2="b" operator="in" />
            </filter>
            <filter id="ao" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.3 -0.59 -0.11 0 1" result="mork" />
                <feMorphology in="SourceAlpha" operator="erode" radius="10" result="inne" />
                <feComposite in="mork" in2="inne" operator="in" />
                <feComponentTransfer><feFuncA type="discrete" tableValues="0 0 1 1" /></feComponentTransfer>
                <feGaussianBlur stdDeviation="14" result="b" />
                <feFlood flood-color="#7A4434" /><feComposite in2="b" operator="in" />
            </filter>
            <filter id="kattskugga" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB">
                <feOffset in="SourceAlpha" dx="-34" dy="22" />
                <feGaussianBlur stdDeviation="16" result="b" />
                <feFlood flood-color="#3A1E2A" /><feComposite in2="b" operator="in" />
            </filter>
            <filter id="boil" x="-0.02" y="-0.02" width="1.04" height="1.04">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                <feDisplacementMap in="SourceGraphic" in2="brus" scale={boil.to_string()} xChannelSelector="R" yChannelSelector="G" />
            </filter>
            // klistermärkets vita kant (skillen vita-kanter: 3 px + 1 % av höjden; giraffen ca 460 px i bild, skalad 0,82)
            <filter id="kant" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d" />
                <feFlood flood-color="#FFFFFF" result="v" /><feComposite in="v" in2="d" operator="in" result="k" />
                <feMerge><feMergeNode in="k" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="kind" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="4" /></filter>
            // lejondockan (riggtestet): kindernas oskärpa, skuggan [oskärpa 7, dx 3, dy 6, styrka 0,35] och vit mask av delarna
            <filter id="lkind" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="6" /></filter>
            <filter id="lskugga" x="-0.05" y="-0.05" width="1.1" height="1.1" color-interpolation-filters="sRGB">
                <feGaussianBlur in="SourceAlpha" stdDeviation="7" /><feOffset dx="3" dy="6" result="b" />
                <feFlood flood-color="#46280F" flood-opacity="0.35" /><feComposite in2="b" operator="in" />
            </filter>
            <filter id="vitt" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" /></filter>
            <linearGradient id="himmel" x1="0" y1="0" x2="0" y2={MARK}  gradientUnits="userSpaceOnUse">
                <stop offset="0" stop-color="#5DB7E4" /><stop offset="0.75" stop-color="#A9DDF2" /><stop offset="1" stop-color="#F6E6B8" />
            </linearGradient>
        </defs>)
    }

    /// bild A: ut genom fönstret, kattens huvud bakifrån

    /// bussen inifrån som Sannas referensbild: en stor ruta nästan över hela bilden i en korallröd ram,
    /// sätets rygg till vänster, katten i profil framför med tassarna på rutans nedre kant
    pub fn bild<'a>(&self, t: f64, b: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let gung = 2.5 * (TAU * 1.7 * t).sin() * fart(t);
        let katt = if std::env::var("UTAN_NALLE").is_ok() { Svgr::empty() } else { self.katt3d(t, b, None, ([960., 540.], 1.)).0 };
        self.bild_inre(gung, self.utsikt(t, ctx), katt, Svgr::empty(), ([960., 540.], 1.), ctx)
    }

    /// fönsterbilden i ett stopp (../../stopp): utsikten vid sträckan s (fönstrets px) med stoppets lager (djuret, sakerna),
    /// nallen i egen pose, over på ramen (klistermärkena). fart 0–1 ger gungningen. zoom: (punkt i bild, z), 1 = helbild
    pub fn fonsterbild<'a>(&self, t: f64, s: f64, fart: f64, fri: &[(f64, f64)], landskap: Svgr<'a>, ute: Ute, over: Svgr<'a>, zoom: ([f64; 2], f64), ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let gung = 2.5 * (TAU * 1.7 * t).sin() * fart;
        // UTAN_NALLE=1: bara plattan, för nallen ur Flow (../../nalle-flow)
        let katt = if std::env::var("UTAN_NALLE").is_ok() { Svgr::empty() } else { self.katt3d(t, false, Some(ute), zoom).0 };
        self.bild_inre(gung, self.utsikt_med(t, s, fri, landskap, ctx), katt, over, zoom, ctx)
    }
    /// för glidet genom fönstret (../../utsidan, GLID=1): bara landskapet i bildens px, som i `bild` när bussen står still
    pub fn landskap<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let s = RUTA[2] / FW; let ut = format!("translate({} {}) scale({s:.4})", RUTA[0], RUTA[1]);
        fframes::svgr!(<g transform={ut}>{self.utsikt(t, ctx)}</g>)
    }
    /// för glidet: fönstrets träram (samma bild och plats som i `bild_inre`), med mjuk ytterkant så att den smälter ihop med den röda väggen
    pub fn ram<'a>(&self, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (x, y, w, h) = (RUTA[0], RUTA[1], RUTA[2], RUTA_H); let (fsx, fsy) = (w / 1661., h / 827.);
        let (ix, iy, iw, ih) = (x - 129. * fsx, y - 125. * fsy, 1920. * fsx, 1080. * fsy);
        ctx.get_image("buss-fonster-ny.png").map(|im| fframes::svgr!(<g>
            <filter id="ramkant" x="-0.1" y="-0.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="16" /></filter>
            <mask id="ramen" maskUnits="userSpaceOnUse" x={ix} y={iy} width={iw} height={ih}><rect x={ix + 42.} y={iy + 42.} width={iw - 84.} height={ih - 84.} rx="60" fill="#FFFFFF" filter="url(#ramkant)" /></mask>
            <g mask="url(#ramen)"><image href={im.href()} x={ix} y={iy} width={iw} height={ih} preserveAspectRatio="none" /></g>
        </g>)).into()
    }
    /// fönstret i fönstrets px → bild (för stoppen)
    pub fn i_bild(p: [f64; 2]) -> [f64; 2] { let s = RUTA[2] / FW; [RUTA[0] + p[0] * s, RUTA[1] + p[1] * s] }

    fn bild_inre<'a>(&self, gung: f64, utsikt: Svgr<'a>, katt: Svgr<'a>, over: Svgr<'a>, zoom: ([f64; 2], f64), ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let s = RUTA[2] / FW;
        let ut = format!("translate({} {:.1}) scale({s:.4})", RUTA[0], RUTA[1] + gung * 0.3);
        let inne = format!("translate(0 {gung:.2})");
        let (x, y, w, h) = (RUTA[0], RUTA[1], RUTA[2], RUTA_H);
        // öppningen i buss-fonster-ny.png (1920 × 1080, grönt urklippt): x 129–1790, y 125–952
        let (fsx, fsy) = (w / 1661., h / 827.);
        let fonster = ctx.get_image("buss-fonster-ny.png").map(|im| fframes::svgr!(<image href={im.href()} x={x - 129. * fsx} y={y - 125. * fsy} width={1920. * fsx} height={1080. * fsy} preserveAspectRatio="none" />));
        let tva_d = fframes::svgr!(<g>
            <rect width="1920" height="1080" fill={BUSS} />
            <clipPath id="ruta"><rect x="0" y="0" width={FW} height={FH} rx={60. / s} /></clipPath>
            <g transform={ut}><g clip-path="url(#ruta)">{utsikt}</g></g>
            <g transform={inne}>
                // Flow-fönstret inifrån (Nano Banana 2.1, scene-63 v1, Sanna 21/12: "generate a new flow image from inside pov window"):
                // korallröd vägg, list i ljust trä som hjulen med målat 3D-ljus, gul väggkant innanför; öppningen urklippt och sträckt över rutan
                {fonster}
                // inga ritade kritdrag över fönstret (Sanna 22/12: "around window, is there some odd texture drawn on?"): Flow-bilden har eget ljus och skugga
                // inget säte (Sanna 21/12: "remove the seat")
                <mask id="inte-rutan" maskUnits="userSpaceOnUse" x="-100" y="-100" width="2120" height="1280"><rect x="-100" y="-100" width="2120" height="1280" fill="#FFFFFF" /><rect x={x} y={y} width={w} height={h} rx="60" fill="#000000" /></mask>
                {over}
            </g>
        </g>);
        // 2D zoomas med en transform, nallen är redan renderad med den zoomade kameran
        let (z, c) = (zoom.1, zoom.0);
        let zt = format!("translate(960 540) scale({z:.4}) translate({:.2} {:.2})", -c[0], -c[1]);
        fframes::svgr!(<g><g transform={zt}>{tva_d}</g><g transform={format!("translate(0 {:.2})", gung * z)}>{katt}</g></g>)
    }
}

fn cam_pos(c: &Camera) -> Vec3 { c.position }

impl Video for Prov {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds((SLUT - T_A) as f32) }
    fn audio(&self) -> AudioMap<'_> {
        let s = |t: f64| Second((t - T_A) as f32);   // kodens klocka → filmens
        AudioMap::from(vec![
            // brummet (Sanna 21/12: "make the bus hum dip when it stops"): 0,4 när bussen kör, 0,15 när den står still.
            // Samma fil och samma ställe i filen (offset) i båda, så att toningen under inbromsningen och gasen blir en jämn dipp
            AudioTrack::new("buss-brum.m4a", s(T_A)..s(BROMS[1])).volume(0.4).fade_in(0.4).fade_out((BROMS[1] - BROMS[0]) as f32),
            AudioTrack::new("buss-brum.m4a", s(BROMS[0])..s(GAS[1])).offset((BROMS[0] - T_A) as f32).volume(0.15).fade_in((BROMS[1] - BROMS[0]) as f32).fade_out((GAS[1] - GAS[0]) as f32),
            AudioTrack::new("buss-brum.m4a", s(GAS[0])..s(BROMS[1] + LEJON_D)).offset((GAS[0] - T_A) as f32).volume(0.4).fade_in((GAS[1] - GAS[0]) as f32).fade_out((BROMS[1] - BROMS[0]) as f32),
            AudioTrack::new("buss-brum.m4a", s(BROMS[0] + LEJON_D)..s(GAS[1] + LEJON_D)).offset((BROMS[0] + LEJON_D - T_A) as f32).volume(0.15).fade_in((BROMS[1] - BROMS[0]) as f32).fade_out((GAS[1] - GAS[0]) as f32),
            AudioTrack::new("buss-brum.m4a", s(GAS[0] + LEJON_D)..s(SLUT)).offset((GAS[0] + LEJON_D - T_A) as f32).volume(0.4).fade_in((GAS[1] - GAS[0]) as f32).fade_out(1.0),
            AudioTrack::new("buss-broms.m4a", s(12.3)..Eof).volume(0.7),
            AudioTrack::new("pop-2.m4a", s(POP)..Eof).volume(0.7),
            AudioTrack::new("glimt-1.m4a", s(POP + 0.05)..Eof).volume(0.5),
            // lejonets möte
            AudioTrack::new("buss-broms.m4a", s(12.3 + LEJON_D)..Eof).volume(0.7),
            AudioTrack::new("pop-2.m4a", s(POP + LEJON_D)..Eof).volume(0.7),
            AudioTrack::new("glimt-1.m4a", s(POP + LEJON_D + 0.05)..Eof).volume(0.5),
            // bakgrundsljud (Sanna 21/12: "need more bg sounds for video"): savannen hela resan, och ett lågt
            // skrammel inne i bussen som följer farten (tonas ut när bussen bromsar, in när den gasar), så att stoppen hörs
            AudioTrack::new("savannljud-1.m4a", s(T_A)..s(SLUT)).volume(0.4).fade_in(0.4).fade_out(1.0),
            AudioTrack::new("buss-skrammel.m4a", s(T_A)..s(BROMS[1])).volume(0.5).fade_in(0.4).fade_out((BROMS[1] - BROMS[0]) as f32),
            AudioTrack::new("buss-skrammel.m4a", s(GAS[0])..s(BROMS[1] + LEJON_D)).offset(4.).volume(0.5).fade_in((GAS[1] - GAS[0]) as f32).fade_out((BROMS[1] - BROMS[0]) as f32),
            AudioTrack::new("buss-skrammel.m4a", s(GAS[0] + LEJON_D)..s(SLUT)).offset(8.).volume(0.5).fade_in((GAS[1] - GAS[0]) as f32).fade_out(1.0),
        ])
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64 + T_A;   // kodens klocka: filmen börjar vid T_A, introt ligger före
        let bild = self.bild(t, episod(t).1 >= T_B, ctx);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            {self.defs(t)}
            <rect width="1920" height="1080" fill={PAPPER} />
            {bild}
        </svg>)
    }
}
