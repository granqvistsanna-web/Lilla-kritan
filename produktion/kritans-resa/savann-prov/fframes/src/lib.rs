//! Kritans resa, prov: Bilen till savannen (kattens egen bil, förut buss) (format/kritans-resa.md, Sanna 21/12). Tre delar, ingen röst:
//! 1. kartan (0–9 s): kritan ritar vägen hemifrån till savannen, bussen åker längs den, akacian poppar, zoom in.
//! 2. bild A, ut genom fönstret (9–21 s): savannen glider förbi, bussen stannar, giraffen står mitt i fönstret,
//!    paus för gissningen, klistermärket poppar. Kattens huvud bakifrån i 3D nere i bild, öronen reagerar.
//! 3. bild B, framifrån (21–29 s): katten på sätet, bussen kör igen, giraffen glider ut ur fönstret bakom, katten vinkar och blir glad.
//! Katten är Meshy-katten (../exportera-katt.mjs: data/katt.glb, data/katt.json) med 101:s 3D-recept: färgen olyst, ljuset i en
//! vit mask genom #toon, konturen ett baksideskal på ett spökskelett som skjuts bort från kameran (konturdjup), så att linjen blir ren
//! (Sanna 21/12: "cat needs to have clean lines"). Ingen line boil eller pastell på katten; svag line boil på 2D-delarna.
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
const SLUT: f64 = 29.0;
const BROMS: [f64; 2] = [11.0, 13.0];   // bussen saktar in, står still vid 13
const POP: f64 = 15.5;                  // giraffens klistermärke, efter 2,5 s gissningspaus
const GAS: [f64; 2] = [19.5, 21.0];     // bussen kör igen
const PX_PER: f64 = 300.;               // mellanlagrets fart i px/s (fönstrets mått)

// fönstret i bild A: öppningen i fönstrets egna mått (FW × FH), marken på MARK
const FW: f64 = 1640.;
const FH: f64 = 680.;
const MARK: f64 = 520.;
/// giraffen i fönstret (Sanna 21/12: "in bus window make it bugger"), fötterna nära fönstrets underkant
const GIRAFF_SKALA: f64 = 1.08;
/// bild A: kameran (x, y, z) och blickpunkten, från huvudet i vila; huvudet vrids SIDA grader mot kameran
const KAM_A: [f32; 6] = [0.95, 0.04, -0.6, -0.15, 0.30, 0.55];
const SIDA: f64 = 40.;
/// bild B: kameran och blickpunkten (y från höften i vila)
const KAM_B: [f32; 6] = [1.55, 0.42, -1.05, -0.45, 0.22, 0.45];

// färger (format/regler: kraftigt färgfält + pappersvitt + ljus figur + små varma klickar)
const VAGG: &str = "#3E8FA8";
/// bilen: röd lack, dörrens insida och taket inne i bilen
const BIL: &str = "#E0524A";
const DORR: &str = "#D04A43";
const DORR_LIST: &str = "#EE7A66";
const TAK: &str = "#356F84";
const VAGG_MORK: &str = "#327A91";
const PAPPER: &str = "#F6EFE4";
const KONTUR: u32 = 0x7d5a52;
const KONTUR_TJOCK: f32 = 0.0055;
const KONTURDJUP: f32 = 0.03;

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (PI * x).sin() } else { 0. } }
/// ett klistermärke som poppar: 0 → 1 med en studs (fjäder) från t0
fn popp(t: f64, t0: f64) -> f64 { let u = t - t0; if u < 0. { 0. } else { 1. - (-7. * u).exp() * (11. * u).cos() } }
/// en heltalshash, för slumpen som måste vara samma i varje bildruta
fn h(i: i64) -> f64 { let x = ((i as f64 + 1.3) * 12.9898).sin() * 43758.5453; x - x.floor() }

/// bussens fart 0–1
fn fart(t: f64) -> f64 {
    if t < BROMS[0] { 1. } else if t < BROMS[1] { 1. - mjuk((t - BROMS[0]) / (BROMS[1] - BROMS[0])) }
    else if t < GAS[0] { 0. } else { mjuk((t - GAS[0]) / (GAS[1] - GAS[0])) }
}

// ---- katten ----
struct Punkt { p: Vec3, n: Vec3 }
struct Katt {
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

const BEN: [&str; 18] = ["Hips", "Spine", "Neck", "Head", "LeftArm", "RightArm", "LeftForeArm", "RightForeArm", "LeftUpLeg", "RightUpLeg", "LeftLeg", "RightLeg",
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

impl Katt {
    fn ny(farg: &mut Scene, mask: &mut Scene) -> Self {
        let model = Model::from_gltf(include_bytes!("../data/katt.glb")).expect("katt.glb");
        let j: Value = serde_json::from_str(include_str!("../data/katt.json")).expect("katt.json");
        let mut ut = None;
        for (i, sc) in [farg, mask].into_iter().enumerate() {
            let inst = model.add_to(sc, None);
            let mid = (inst.offset..inst.offset + inst.len).map(NodeId).find(|id| matches!(&sc[*id].object, Object::Mesh(m) if m.skin.is_some())).expect("riggad mesh");
            let geo = sc[mid].mesh_mut().unwrap().geometry.clone();
            { let m = sc[mid].mesh_mut().unwrap();
              if i == 0 { let mut mat = Material::unlit(Rgb::WHITE); mat.map = m.material.map.clone(); m.material = mat; }
              else { m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.).env_intensity(0.); }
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
                ut = Some(Katt { root: inst.root, spok_root: spok.root, offset: inst.offset, spok_offset: spok.offset, len: inst.len, ben, vila,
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
    /// vinka med armen i (0 vänster, 1 höger), k 0–1, u fasen
    fn vinka(&self, sc: &mut Scene, i: usize, k: f64, u: f64) {
        let s = ["Left", "Right"][i];
        self.vrid(sc, &format!("{s}Arm"), Vec3::Z, -self.arm[i] as f64 * 105. * k);
        self.vrid(sc, &format!("{s}ForeArm"), Vec3::Z, -self.arm[i] as f64 * (24. + 16. * (TAU * 1.6 * u).sin()) * k);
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
struct Min { glad: f64, blink: bool, forv: f64 }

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

/// akacian: stam, platt krona i två lager, vit kant (klistermärke: 3 px + 1 % av höjden)
fn akacia<'a>(x: f64, y: f64, s: f64) -> Svgr<'a> {
    let tr = format!("translate({x:.1} {y:.1}) scale({s:.3})");
    fframes::svgr!(<g transform={tr} stroke="#FFFFFF" stroke-width="16" stroke-linejoin="round" paint-order="stroke">
        <path d="M-10 0 C-8 -60 -14 -120 -30 -170 L-18 -174 C-2 -130 0 -100 4 -80 C14 -110 34 -140 60 -162 L68 -152 C40 -128 20 -90 14 0 Z" fill="#8A5A3C" />
        <path d="M-150 -170 C-150 -205 -90 -226 -20 -222 C40 -240 120 -226 150 -196 C176 -174 150 -150 110 -152 L-110 -150 C-140 -150 -152 -158 -150 -170 Z" fill="#5E9A47" />
        <path d="M-100 -205 C-70 -228 0 -236 60 -226 C100 -222 120 -206 104 -196 C60 -204 -40 -206 -100 -205 Z" fill="#7DB85A" stroke="none" />
    </g>)
}
fn tuva<'a>(x: f64, y: f64, s: f64, f: &'static str) -> Svgr<'a> {
    let tr = format!("translate({x:.1} {y:.1}) scale({s:.3})");
    fframes::svgr!(<path transform={tr} d="M-40 0 C-36 -30 -30 -46 -22 -60 C-20 -40 -14 -26 -8 -18 C-6 -44 2 -70 10 -84 C12 -56 16 -34 20 -20 C26 -40 34 -52 44 -58 C38 -36 40 -18 42 0 Z" fill={f} />)
}

/// giraffen, från sidan, vänd åt vänster; fotpunkten i (0, 0), höjd ca 560. nack = nackens vinkel, blink, öra 0–1, svans fas
fn giraff<'a>(nack: f64, blink: bool, ora: f64, svans: f64, glad: f64) -> Svgr<'a> {
    let flackar = |pts: &[(f64, f64, f64)]| pts.iter().map(|&(x, y, r)| fframes::svgr!(<ellipse cx={x} cy={y} rx={r} ry={r * 0.8} fill="#D98A3D" />)).collect::<Vec<_>>();
    let kropp_fl = flackar(&[(-60., -300., 24.), (0., -320., 20.), (55., -298., 24.), (-20., -270., 16.), (30., -262., 14.), (85., -318., 13.)]);
    let hals_fl = flackar(&[(-6., -40., 14.), (8., -90., 12.), (-4., -138., 13.)]);
    let oga = if blink { fframes::svgr!(<path d="M-58 -232 Q-50 -226 -42 -232" stroke="#3A2418" stroke-width="5" fill="none" stroke-linecap="round" />) }
        else { fframes::svgr!(<g><ellipse cx="-50" cy="-234" rx="9" ry="11" fill="#3A2418" /><circle cx="-47" cy="-238" r="3.4" fill="#FFFFFF" /></g>) };
    let mun = format!("M-102 -200 Q-90 {:.1} -76 -202", -196. + 7. * glad);
    let nacke = format!("translate(-80 -330) rotate({:.2})", nack);
    let ora_tr = format!("rotate({:.2} -20 -246)", -10. + 26. * ora);
    let svans_tr = format!("rotate({:.2} 112 -318)", 8. * svans.sin());
    fframes::svgr!(<g stroke-linejoin="round" stroke-linecap="round" filter="url(#kant)">
        <g transform={svans_tr}><path d="M112 -318 C130 -290 134 -260 132 -230" stroke="#E8B04F" stroke-width="7" fill="none" /><ellipse cx="132" cy="-224" rx="7" ry="12" fill="#6B3E22" /></g>
        // benen (de bortre mörkare)
        <path d="M-60 -270 L-62 -10 M70 -270 L74 -10" stroke="#D9A246" stroke-width="22" />
        <path d="M-40 -270 L-44 -4 M92 -270 L96 -4" stroke="#F0BC55" stroke-width="24" />
        <path d="M-62 -10 L-62 0 M74 -10 L74 0 M-44 -4 L-44 4 M96 -4 L96 4" stroke="#6B3E22" stroke-width="22" />
        <ellipse cx="18" cy="-300" rx="118" ry="62" fill="#F0BC55" />
        {kropp_fl}
        <g transform={nacke}>
            <path d="M-6 6 C-16 -60 -14 -140 -24 -200 L22 -206 C24 -140 30 -60 40 8 Z" fill="#F0BC55" />
            {hals_fl}
            <path d="M24 -196 C30 -150 34 -100 40 -40" stroke="#C97A3A" stroke-width="10" fill="none" />
            <g transform={ora_tr}><ellipse cx="-4" cy="-252" rx="22" ry="10" fill="#F0BC55" transform="rotate(-25 -4 -252)" /></g>
            <path d="M-40 -250 L-42 -290 M-18 -254 L-16 -294" stroke="#C97A3A" stroke-width="8" />
            <circle cx="-42" cy="-294" r="9" fill="#6B3E22" /><circle cx="-16" cy="-298" r="9" fill="#6B3E22" />
            <path d="M-70 -244 C-60 -270 -20 -262 -4 -238 C8 -218 0 -200 -20 -196 L-90 -188 C-112 -188 -118 -208 -106 -222 C-96 -234 -82 -236 -70 -244 Z" fill="#F4C766" />
            <ellipse cx="-104" cy="-212" rx="3.5" ry="2.6" fill="#6B3E22" />
            <path d={mun} stroke="#6B3E22" stroke-width="4" fill="none" />
            <ellipse cx="-64" cy="-208" rx="12" ry="7" fill="#F28C8C" opacity="0.55" />
            {oga}
        </g>
    </g>)
}

/// kattens egen bil på kartan (klistermärke), framåt åt höger (Sanna 21/12: egen bil i stället för buss)
fn bil_ikon<'a>(x: f64, y: f64, s: f64, gung: f64) -> Svgr<'a> {
    let tr = format!("translate({x:.1} {:.1}) scale({s:.3})", y + gung);
    fframes::svgr!(<g transform={tr} stroke-linejoin="round">
        <g stroke="#FFFFFF" stroke-width="14" paint-order="stroke">
            <path d="M-66 -4 L-66 -30 Q-66 -38 -56 -40 L-34 -42 L-20 -66 Q-16 -72 -8 -72 L26 -72 Q34 -72 38 -66 L52 -42 L62 -38 Q70 -34 70 -24 L70 -4 Z" fill={BIL} />
        </g>
        <path d="M-26 -44 L-14 -64 L4 -64 L4 -44 Z" fill="#BFE6F5" /><path d="M12 -44 L12 -64 L30 -64 L42 -44 Z" fill="#BFE6F5" />
        <circle cx="62" cy="-26" r="5" fill="#FFE27A" />
        <circle cx="-38" cy="2" r="14" fill="#3B3340" stroke="#FFFFFF" stroke-width="5" /><circle cx="40" cy="2" r="14" fill="#3B3340" stroke="#FFFFFF" stroke-width="5" />
    </g>)
}

/// bilens sidoruta i fönstrets px: rak underkant, sned bakre och främre stolpe
fn bilruta() -> String {
    format!("M0 {h} L{w} {h} L{w} {a:.0} L{b:.0} 0 L150 0 L0 {c:.0} Z", w = FW, h = FH, a = 0.40 * FH, b = FW - 330., c = 0.30 * FH)
}

/// huset hemma (klistermärke)
fn hus<'a>(x: f64, y: f64) -> Svgr<'a> {
    let tr = format!("translate({x} {y})");
    fframes::svgr!(<g transform={tr} stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round" paint-order="stroke">
        <path d="M-56 0 L-56 -70 L56 -70 L56 0 Z" fill="#E0524A" />
        <path d="M-72 -64 L0 -124 L72 -64 Z" fill="#8A4B3A" />
        <rect x="-14" y="-40" width="28" height="40" fill="#FFF3DA" stroke="none" />
        <rect x="24" y="-56" width="22" height="20" fill="#BFE6F5" stroke="none" />
    </g>)
}

const VAG: &str = "M430 610 C600 470 760 800 960 650 C1160 500 1300 430 1480 600";
const AKACIA_KARTA: [f64; 2] = [1560., 640.];

pub struct Prov {
    farg: Scene,
    mask: Scene,
    katt: Katt,
    renderer: Renderer,
    /// bussens väg i fönstrets px: s(t) var 1/120 s från 0
    vag: Vec<f64>,
    /// giraffens plats i lagret (fönstrets px) så att den står mitt i fönstret när bussen stannar
    giraff_x: f64,
    karta: (Vec<kr::Drag>, [f64; 4]),
    karta_bana: kr::Bana,
    /// huvudets och höftens plats i den sittande grundposen (kamerorna står still när huvudet rör sig)
    vila_pos: (Vec3, Vec3),
}

impl Prov {
    pub fn new() -> Self {
        let (mut farg, mut mask) = (Scene::new(), Scene::new());
        let katt = Katt::ny(&mut farg, &mut mask);
        let n = (SLUT * 120.) as usize + 2;
        let mut vag = vec![0.; n];
        for i in 1..n { vag[i] = vag[i - 1] + fart(i as f64 / 120.) / 120.; }
        let stopp = vag[(BROMS[1] * 120.) as usize];
        let vila_pos = { let mut sc = farg.clone(); katt.sitt(&mut sc); (sc.world_position(katt.ben["Head"]), sc.world_position(katt.ben["Hips"])) };
        Prov { farg, mask, katt, vila_pos, renderer: kritan::bild::renderer(), vag, giraff_x: FW / 2. + stopp * PX_PER,
            karta: kr::mat(&[VAG.to_string()]), karta_bana: kr::Bana::ny(VAG) }
    }
    fn s(&self, t: f64) -> f64 { let i = (t * 120.).clamp(0., (self.vag.len() - 2) as f64); let a = i.floor() as usize; self.vag[a] + (self.vag[a + 1] - self.vag[a]) * (i - a as f64) }

    /// kattens pose vid t (båda scenerna), returnerar minen
    fn posera(&self, sc: &mut Scene, t: f64, bild_b: bool) -> Min {
        let k = &self.katt;
        sc[k.root].position = Vec3::ZERO;
        sc[k.root].rotation = Quat::IDENTITY;
        k.sitt(sc);
        let gung = (TAU * 1.7 * t).sin() * fart(t);
        k.vrid(sc, "Spine", Vec3::Z, 1.2 * gung);
        let mut min = Min { glad: 0., blink: [10.4, 14.2, 17.6, 22.9, 26.8].iter().any(|&b| t > b && t < b + 0.14), forv: 0. };
        // öronen ryck ibland
        for (i, t0) in [(0, 10.9), (1, 12.1), (0, 25.9)] { let u = t - t0; if (0. ..0.35).contains(&u) { k.oron(sc, i, 0., -14. * (PI * u / 0.35).sin(), 0.); } }
        if !bild_b {
            // bild A: huvudet följer det som glider förbi, öronen vrids efter det; vid stoppet spetsas öronen, vid poppet ett litet nick
            let folj = (1. - fonster(t, BROMS[1] - 0.6, GAS[0], 0.5)) * 9. * (TAU * t / 3.1).sin();
            let spets = fonster(t, BROMS[1] - 0.3, GAS[0] + 0.5, 0.5);
            // huvudet lite vänt mot kameran (Sanna 21/12: "in window show part of cats face so you see reactions")
            k.huvud(sc, -6. * spets - 8. * bump(t, POP + 0.1, 0.6), SIDA + folj, 5. * bump(t, POP + 0.6, 1.6));
            min.forv = fonster(t, BROMS[1] - 0.2, POP, 0.3);
            min.glad = fonster(t, POP + 0.1, GAS[0] - 0.5, 0.25);
            for i in 0..2 { k.oron(sc, i, -16. * spets, 0., folj * 1.4 + 10. * bump(t, POP + 0.1, 0.5) * if i == 0 { 1. } else { -1. }); }
            k.svans(sc, 0., 7., TAU * t / 2.4);
        } else {
            // bild B (Sanna 21/12: "dont show cat sitting front facing on seat, sits and looks out window"): sitter vänd mot fönstret,
            // ses snett bakifrån från sidan. Följer giraffen när den glider ut, vinkar hej då, blir glad
            let folj = -26. * mjuk((t - 21.3) / 2.6);
            k.huvud(sc, -8. + 4. * bump(t, 25.4, 0.8), SIDA - 6. + folj + 10. * mjuk((t - 24.6) / 0.8), 4. * fonster(t, 25.2, 28.4, 0.4) * (TAU * t / 1.6).sin());
            let vk = fonster(t, 22.0, 24.4, 0.4);
            k.vinka(sc, 1, vk, t - 22.0);
            for i in 0..2 { k.oron(sc, i, -14. - 8. * fonster(t, 25.2, 28.6, 0.3), 0., 0.); }
            let glad = fonster(t, 25.0, 28.8, 0.25);
            min.glad = glad;
            k.svans(sc, 12. * glad, 7. + 9. * glad, TAU * t / if glad > 0.5 { 0.9 } else { 2.4 });
        }
        min
    }

    /// 3D-katten (färgen, ljusmasken) och ansiktet i 2D
    /// ger bilden och sätets överkant i bild (där kattens rumpa sitter)
    fn katt3d<'a>(&self, t: f64, b: bool) -> (Svgr<'a>, [f64; 2]) {
        let (mut f, mut m) = (self.farg.clone(), self.mask.clone());
        let min = self.posera(&mut f, t, b);
        self.posera(&mut m, t, b);
        let (huvud, hoft) = self.vila_pos;
        let (pos, mal, fov) = if b {
            // halvnära snett bakifrån från sidan: katten nere till höger, fönstret framför den
            (vec3(KAM_B[0], hoft.y + KAM_B[1], KAM_B[2]), vec3(KAM_B[3], hoft.y + KAM_B[4], KAM_B[5]), 30.)
        } else {
            // bakifrån: huvudet nere i bild, ca en fjärdedel av bredden, öronen mot fönstret
            // bakifrån snett från sidan: kinden, ett öga och nosen syns, så att man ser hur katten reagerar
            (huvud + vec3(KAM_A[0], KAM_A[1], KAM_A[2]), huvud + vec3(KAM_A[3], KAM_A[4], KAM_A[5]), 34.)
        };
        let cam = Camera::perspective(fov).position(pos).look_at(mal).clip(0.05, 50.);
        self.katt.konturdjup(&mut f, pos);
        self.katt.konturdjup(&mut m, pos);
        let (bf, bm) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam));
        let ansikte = self.ansikte(&f, &cam, &min);
        (fframes::svgr!(<g>
            <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
            <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
            {ansikte}
        </g>), cam.project(hoft + vec3(0., -0.07, 0.06), WIDTH as f32, HEIGHT as f32).map_or([1300., 900.], |q| [q.x as f64, q.y as f64]))
    }

    /// ansiktet som i riggtestet (ansikte()), i 2D ovanpå: kinder, ögon med glans, nos och mun ("w")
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
            let (y, f) = yta(kn, 0.17 * hb, 0.11 * hb); if f < 0.1 { continue; }
            let op = 0.4 * mjuk((f - 0.1) / 0.25);
            ut.push(fframes::svgr!(<path d={y.ellips(0., 0., 1., 1.)} fill="#FF8C96" opacity={op} filter="url(#kind)" />));
        }
        for og in &k.ogon {
            let s = 1. + 0.25 * min.forv;
            let (y, f) = yta(og, 0.13 * hb * s, 0.16 * hb * s);
            let tona = mjuk((f - 0.05) / 0.25); if tona < 0.02 { continue; }
            if min.glad > 0.5 {
                let p: Vec<[f64; 2]> = (0..20).map(|i| { let a = (0.12 + 0.76 * i as f64 / 19.) * PI; [a.cos(), a.sin() * 0.75 - 0.2] }).collect();
                ut.push(fframes::svgr!(<path d={y.linje(&p)} stroke="#2a1a1e" stroke-width={(y.bredd() * 0.32).max(2.)} stroke-linecap="round" fill="none" opacity={tona} />));
                continue;
            }
            let hh = if min.blink { 0.07 } else { 1. };
            ut.push(fframes::svgr!(<path d={y.ellips(0., -(1. - hh), 1., hh)} fill="#2a1a1e" opacity={tona} />));
            if hh > 0.3 {
                ut.push(fframes::svgr!(<path d={y.ellips(0.3, 1.38 * hh - 1., 0.33, 0.28)} fill="#FFFFFF" opacity={tona} />));
                ut.push(fframes::svgr!(<path d={y.ellips(-0.32, -0.42, 0.13, 0.11)} fill="#FFFFFF" opacity={tona * 0.8} />));
            }
        }
        let (y, f) = yta(&k.nos, hb, hb);
        let tona = mjuk((f + 0.05) / 0.3);
        if tona > 0.02 {
            let bred = (y.bredd() * 0.028).max(2.);
            let kk = 1. + 0.6 * min.glad; let b = 0.06 * kk;
            let o = if min.forv > 0.5 { let r0 = 0.07 * ((min.forv - 0.5) * 4.).min(1.); y.ellips(0., -0.17, r0 * 0.85, r0) } else { String::new() };
            let mun: String = [-1., 1.].iter().map(|s| y.linje(&(0..12).map(|i| { let u = i as f64 / 11.; [s * 0.13 * u, -0.1 - b * (PI * u).sin() + 0.02 * u] }).collect::<Vec<_>>())).collect::<String>()
                + &y.linje(&[[0., -0.045], [0., -0.1]]);
            ut.push(fframes::svgr!(<g opacity={tona}>
                <path d={y.linje(&[[-0.075, 0.03], [0.075, 0.03], [0., -0.045]]) + "Z"} fill="#e98f97" stroke="#e98f97" stroke-width={(y.bredd() * 0.035).max(2.)} stroke-linejoin="round" />
                <path d={if min.forv > 0.5 { y.linje(&[[0., -0.045], [0., -0.09]]) } else { mun }} stroke="#7d4a4e" stroke-width={bred} stroke-linecap="round" fill="none" />
                <path d={o} fill="#7d4a4e" />
            </g>));
        }
        fframes::svgr!(<g>{ut}</g>)
    }

    /// utsikten genom fönstret i fönstrets egna px (FW × FH), förskjuten s
    fn utsikt<'a>(&self, t: f64) -> Svgr<'a> {
        let s = self.s(t) * PX_PER;
        // fjärran kullar och en sol, långsamt
        let kx = -(s * 0.15).rem_euclid(1600.);
        let kullar = format!("translate({kx:.1} 0)");
        // mellanlagret: akacior
        let mut mitt: Vec<Svgr<'a>> = vec![];
        let i0 = ((s - 400.) / 560.).floor() as i64;
        for i in i0..i0 + 5 {
            let x = i as f64 * 560. + 140. * h(i);
            if (x - self.giraff_x).abs() < 330. { continue; }
            let sx = x - s; if sx < -300. || sx > FW + 300. { continue; }
            mitt.push(akacia(sx, MARK + 8. + 18. * h(i + 7), 0.8 + 0.35 * h(i + 3)));
        }
        // nära: gräs som far förbi
        let mut nara: Vec<Svgr<'a>> = vec![];
        let sn = s * 2.2; let j0 = (sn / 170.).floor() as i64;
        for j in j0 - 1..j0 + 12 {
            let x = j as f64 * 170. + 60. * h(j * 3) - sn;
            nara.push(tuva(x, FH + 6., 0.9 + 0.7 * h(j * 5), if h(j) > 0.5 { "#D9A03C" } else { "#E8B84E" }));
        }
        // giraffen
        let gx = self.giraff_x - s;
        let giraffen = if gx > -300. && gx < FW + 300. {
            let pp = popp(t, POP);
            let sk = 1. + 0.12 * (pp - mjuk((t - POP) / 0.9)).max(0.) * 0. + 0.1 * bump(t, POP, 0.45);
            let nack = -2. + 2.5 * (TAU * t / 3.7).sin() - 8. * fonster(t, POP + 0.6, GAS[0] - 0.4, 0.6);
            let blink = [12.6, 16.8, 18.9].iter().any(|&b| t > b && t < b + 0.15);
            let ora = bump(t, 14.0, 0.4) + bump(t, POP + 0.3, 0.4) + bump(t, 17.9, 0.4);
            let tr = format!("translate({gx:.1} {:.1}) scale({:.3})", FH - 30., GIRAFF_SKALA * sk);
            Some(fframes::svgr!(<g transform={tr}>{giraff(nack, blink, ora, TAU * t / 1.3, kl((t - POP) / 0.3))}</g>))
        } else { None };
        let glimten = if gx > -300. && gx < FW + 300. { kr::glimt(t, POP, [gx + 10., FH - 30. - 330. * GIRAFF_SKALA], 300., 6, 44.) } else { Svgr::empty() };
        fframes::svgr!(<g>
            <rect width={FW} height={FH} fill="url(#himmel)" />
            <circle cx="1320" cy="140" r="64" fill="#FFE07A" />
            <g transform={kullar} filter="url(#boil)">
                <path d="M0 470 C200 400 380 420 560 440 C760 380 980 400 1160 450 C1320 410 1460 420 1600 470 C1800 400 1980 420 2160 440 C2360 380 2580 400 2760 450 C2920 410 3060 420 3200 470 L3200 680 L0 680 Z" fill="#E9B96A" />
            </g>
            <rect x="0" y={MARK - 30.} width={FW} height={FH - MARK + 30.} fill="#F2CB66" />
            <g filter="url(#boil)">{mitt}{Svgr::from(giraffen)}{nara}</g>
            {glimten}
        </g>)
    }

    fn defs<'a>(&self, t: f64) -> Svgr<'a> {
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<defs>
            <filter id="toon" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feComponentTransfer>
                    <feFuncR type="discrete" tableValues="0.82 0.92 1 1" />
                    <feFuncG type="discrete" tableValues="0.8 0.9 0.99 0.99" />
                    <feFuncB type="discrete" tableValues="0.88 0.93 0.97 0.97" />
                </feComponentTransfer>
                <feGaussianBlur stdDeviation="2.2" />
            </filter>
            <filter id="boil" x="-0.02" y="-0.02" width="1.04" height="1.04">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            // klistermärkets vita kant (skillen vita-kanter: 3 px + 1 % av höjden; giraffen ca 460 px i bild, skalad 0,82)
            <filter id="kant" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d" />
                <feFlood flood-color="#FFFFFF" result="v" /><feComposite in="v" in2="d" operator="in" result="k" />
                <feMerge><feMergeNode in="k" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="kind" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="4" /></filter>
            <linearGradient id="himmel" x1="0" y1="0" x2="0" y2={MARK}  gradientUnits="userSpaceOnUse">
                <stop offset="0" stop-color="#5DB7E4" /><stop offset="0.75" stop-color="#A9DDF2" /><stop offset="1" stop-color="#F6E6B8" />
            </linearGradient>
        </defs>)
    }

    /// kartan (0–9 s)
    fn karta<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let tider = kr::Tider { inn: [0.4, 1.2], rit: [1.2, 3.6], vanta: [3.6, 4.4], ut: [4.4, 5.2] };
        let k = kr::ritfart((t - tider.rit[0]) / (tider.rit[1] - tider.rit[0]));
        let (mm, ruta) = &self.karta;
        let rb = kr::bana("vag", mm, *ruta, "#5B4636", k, t, 12.);
        let linje = Svgr::from(rb.html);
        let kritan = kr::krita_fas_fran(t, &tider, rb.start, rb.spets, rb.slut, [rb.slut[0] - 120., rb.slut[1] - 260.], [2100., 60.])
            .map(|f| kr::krita_bild(ctx, f.x, f.y, f.v, 0.41));
        // bussen längs vägen 4,2–7,0 s
        let u = mjuk((t - 4.2) / 2.8);
        let bp = self.karta_bana.punkt(self.karta_bana.l * u);
        let buss = if t > 4.0 { bil_ikon(bp[0], bp[1] - 6., 0.75 * popp(t, 4.0), -4. * (TAU * 3. * t).sin().abs() * (u > 0. && u < 1.) as i32 as f64) } else { Svgr::empty() };
        // akacian poppar när bussen är framme
        let ap = popp(t, 7.0);
        let ak = if ap > 0. { akacia(AKACIA_KARTA[0], AKACIA_KARTA[1], 0.95 * ap) } else { Svgr::empty() };
        let glimt = kr::glimt(t, 7.0, [AKACIA_KARTA[0], AKACIA_KARTA[1] - 110.], 170., 6, 40.);
        // zoom in mot akacian, sedan klipp till fönstret
        let z = (4f64.ln() * mjuk((t - 7.7) / 1.3).powf(1.6)).exp();
        let zt = format!("translate({:.1} {:.1}) scale({z:.4}) translate({:.1} {:.1})", AKACIA_KARTA[0], AKACIA_KARTA[1] - 100., -AKACIA_KARTA[0], -(AKACIA_KARTA[1] - 100.));
        fframes::svgr!(<g>
            <rect width="1920" height="1080" fill="#A9DDF0" />
            <g transform={zt}>
                <g filter="url(#boil)" stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round" paint-order="stroke">
                    <path d="M90 300 C160 160 400 120 560 190 C700 250 760 380 720 520 C690 640 760 760 690 880 C600 1000 380 990 250 930 C120 870 60 720 80 580 C90 470 50 400 90 300 Z" fill="#9CCB7A" />
                    <path d="M1180 330 C1300 220 1560 210 1720 290 C1860 360 1890 520 1850 660 C1810 800 1880 900 1760 960 C1600 1030 1380 990 1260 900 C1150 820 1170 700 1130 600 C1090 490 1100 400 1180 330 Z" fill="#F2C462" />
                </g>
                <path d="M200 820 C230 800 260 820 290 800 M1250 450 C1280 430 1310 450 1340 430 M1620 860 C1650 840 1680 860 1710 840" stroke="#FFFFFF" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round" />
                {hus(400., 600.)}
                {linje}
                {ak}
                {buss}
                {glimt}
            </g>
            {Svgr::from(kritan)}
        </g>)
    }

    /// bild A: ut genom fönstret, kattens huvud bakifrån
    fn bild_a<'a>(&self, t: f64) -> Svgr<'a> {
        let gung = 2.5 * (TAU * 1.7 * t).sin() * fart(t);
        let (katt, _) = self.katt3d(t, false);
        let ut = format!("translate(140 {:.1})", 90. + gung * 0.3);
        let inne = format!("translate(0 {gung:.2})");
        fframes::svgr!(<g>
            <rect width="1920" height="1080" fill={TAK} />
            <clipPath id="fonsterA"><path d={bilruta()} /></clipPath>
            <g transform={ut}><g clip-path="url(#fonsterA)">{self.utsikt(t)}</g></g>
            <g transform={inne}>
                <path transform="translate(140 90)" d={bilruta()} fill="none" stroke="#5A3E3A" stroke-width="18" stroke-linejoin="round" />
                // dörren under rutan: listen, panelen och handtaget
                <rect x="0" y="770" width="1920" height="310" fill={DORR} />
                <rect x="0" y="770" width="1920" height="36" rx="18" fill={DORR_LIST} />
                <rect x="1480" y="880" width="150" height="26" rx="13" fill="#F6EFE4" opacity="0.85" />
                {katt}
            </g>
        </g>)
    }

    /// bild B: katten på sätet framifrån, fönstret bakom
    fn bild_b<'a>(&self, t: f64) -> Svgr<'a> {
        let gung = 2.5 * (TAU * 1.7 * t).sin() * fart(t);
        let (katt, [sx, sy]) = self.katt3d(t, true);
        let s = 1480. / FW;
        let ut = format!("translate(90 {:.1}) scale({s:.4})", 70. + gung * 0.3);
        let inne = format!("translate(0 {gung:.2})");
        fframes::svgr!(<g>
            <rect width="1920" height="1080" fill={TAK} />
            <clipPath id="fonsterB"><path d={bilruta()} /></clipPath>
            <g transform={ut}><g clip-path="url(#fonsterB)">{self.utsikt(t)}</g></g>
            <g transform={inne}>
                <g transform={format!("translate(90 70) scale({s:.4})")}><path d={bilruta()} fill="none" stroke="#5A3E3A" stroke-width="20" stroke-linejoin="round" /></g>
                <rect x="0" y={70. + FH * s} width="1920" height="400" fill={DORR} />
                <rect x="0" y={70. + FH * s} width="1920" height="32" rx="16" fill={DORR_LIST} />
                // sätet: dynan där rumpan sitter, sedd från sidan
                <rect x={sx - 380.} y={sy - 12.} width="760" height="120" rx="34" fill="#7A4E3E" />
                <rect x={sx - 380.} y={sy - 12.} width="760" height="22" rx="11" fill="#9A6A55" />
                <ellipse cx={sx} cy={sy + 2.} rx="160" ry="14" fill="#4A2E25" opacity="0.35" />
                {katt}
            </g>
        </g>)
    }
}

fn cam_pos(c: &Camera) -> Vec3 { c.position }

impl Video for Prov {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from(vec![
            AudioTrack::new("krita-ritar-1.m4a", Second(1.2)..Second(3.7)).volume(0.6).fade_out(0.3),
            AudioTrack::new("pop-2.m4a", Second(7.0)..Eof).volume(0.7),
            AudioTrack::new("glimt-1.m4a", Second(7.05)..Eof).volume(0.5),
            AudioTrack::new("buss-brum.m4a", Second(T_A as f32)..Second(SLUT as f32)).volume(0.4).fade_in(0.4).fade_out(1.0),
            AudioTrack::new("buss-broms.m4a", Second(12.3)..Eof).volume(0.7),
            // bilen tutar när den kör hemifrån på kartan (minne leksakstut: inte tuta-tut)
            AudioTrack::new("leksakstut-2.m4a", Second(4.3)..Eof).volume(0.5),
            AudioTrack::new("pop-2.m4a", Second(POP as f32)..Eof).volume(0.7),
            AudioTrack::new("glimt-1.m4a", Second(POP as f32 + 0.05)..Eof).volume(0.5),
        ])
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let bild = if t < T_A { self.karta(t, ctx) } else if t < T_B { self.bild_a(t) } else { self.bild_b(t) };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            {self.defs(t)}
            <rect width="1920" height="1080" fill={PAPPER} />
            {bild}
        </svg>)
    }
}
