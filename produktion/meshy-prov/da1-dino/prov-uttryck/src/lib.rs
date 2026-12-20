//! DA-1-hjältens uttryck i 3D, prov (2026-12-20). Samma dino, ljus, kontur och 2D-ansikte som ../fframes och
//! ../mat-i-tradet (ögonskuggan, det tunna ögat som tonas bort), men ansiktet har fler reglage: blick, bryn, knipta ögon,
//! munnens böj, bredd och sneda mungipa, tunga, rodnad och hjärtan. Uttrycken står i `uttryck.rs`.
//!
//! Körs: `UTTR_LISTA=glad,stolt,blyg UTTR_D=2.4 cargo run --release -- render …` (utan lista: alla uttryck i tabellen).
//! Kameran står still i en halvnära trekvartsbild, så att huvudets, halsens och svansens rörelser syns.
//! `UTTR_FIGUR=hjalte|mamma|bla|gul` väljer figur (Sanna 20/12: samma uttryck på mamman och syskonen). Figurernas modeller och
//! ansikte.json läses ur deras egna mappar (ändras inte); inställningarna per figur är samma som i familjens videoprov
//! (../../da1-syskon-bla/fframes/src/lib.rs, FIGURER).
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde_json::Value;
use std::collections::HashMap;

pub mod uttryck;
use uttryck::Uttryck;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;
const PAPPER: &str = "#F6EFE4";
const KONTUR_TJOCK: f32 = 0.011;
const TAU: f64 = std::f64::consts::TAU;

fn mjuk(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
fn v3(a: &Value) -> Vec3 { vec3(a[0].as_f64().unwrap() as f32, a[1].as_f64().unwrap() as f32, a[2].as_f64().unwrap() as f32) }

struct Punkt { ben: NodeId, p: Vec3, n: Vec3, r: f64 }

/// en figur: modell, ansikte och färger (samma värden som familjens videoprov och Mat i trädet)
pub struct Fig {
    pub namn: &'static str,
    glb: &'static [u8],
    ansikte: &'static str,
    tex: Option<&'static [u8]>,
    kontur: u32,
    /// halsens ben och deras del av huvudets vridning (det första lyfter halsen, det sista tar emot)
    hals: &'static [(&'static str, f64)],
    /// munnen exporterad i ett halsbens rum (syskonen): räknas om till huvudets rum
    mun_ben: Option<&'static str>,
    ogon_storlek: f64,
    mun_storlek: f32,
    mun_farg: &'static str,
    kind_farg: &'static str,
    tunga: &'static str,
    /// tungans mittfåra
    fara: &'static str,
    /// ögonbågar, bryn, lock och knip
    linje: &'static str,
    /// glada bågens tjocklek mot ögats höjd
    bage: f64,
    /// skuggan under ögonen: färg och opacitet
    skugga: (&'static str, f64),
    /// mammans ögonfransar
    fransar: bool,
    /// näsborrarna isär (halva avståndet, och lyft)
    nos_isar: Option<(f32, f32)>,
    /// egna varianter av uttryck i tabellen (syskonen: nojd → nojd-mjuk)
    byt: &'static [(&'static str, &'static str)],
}

pub const FIGURER: [Fig; 4] = [
    Fig { namn: "hjalte", glb: include_bytes!("../../dino3-rigg.glb"), ansikte: include_str!("../../ansikte.json"), tex: Some(include_bytes!("../../fframes/media/dino-tex-krita.png")),
        kontur: 0xB23A62, hals: &[("neck1", 0.4), ("head", 0.6)], mun_ben: None, ogon_storlek: 1.0, mun_storlek: 0.46,
        mun_farg: "#7A2440", kind_farg: "#FF6E87", tunga: "#E0607F", fara: "#C2456A", linje: "#4A2232", bage: 0.19, skugga: ("#D46389", 0.45), fransar: false, nos_isar: Some((0.03, 0.)), byt: &[] },
    Fig { namn: "mamma", glb: include_bytes!("../../../da1-mamma/mamma3-lila-rigg.glb"), ansikte: include_str!("../../mat-i-tradet/mamma-ansikte.json"), tex: None,
        kontur: 0x5E3A86, hals: &[("neck_01", 0.25), ("neck_02", 0.22), ("neck1", 0.2), ("neck2", 0.18), ("neck_05", 0.15), ("head", 0.)], mun_ben: None,
        ogon_storlek: 1.0, mun_storlek: 1.0,
        mun_farg: "#4A2660", kind_farg: "#F07BB0", tunga: "#C25A8E", fara: "#9A4078", linje: "#3A2148", bage: 0.26, skugga: ("#895BAE", 0.45), fransar: true, nos_isar: Some((0.02, 0.004)), byt: &[] },
    Fig { namn: "bla", glb: include_bytes!("../../../da1-syskon-bla/syskon-bla3-rigg.glb"), ansikte: include_str!("../../../da1-syskon-bla/ansikte.json"), tex: None,
        kontur: 0x2A6F74, hals: &[("neck_01", 0.2), ("neck1", 0.35), ("neck2", 0.45)], mun_ben: Some("neck2"), ogon_storlek: 0.8, mun_storlek: 0.75,
        mun_farg: "#1F3A40", kind_farg: "rgba(255,100,150,0.78)", tunga: "#E07A8E", fara: "#B85068", linje: "#1F3A40", bage: 0.19, skugga: ("#58aeab", 0.45), fransar: false, nos_isar: None, byt: &[("nojd", "nojd-mjuk")] },
    Fig { namn: "gul", glb: include_bytes!("../../../da1-syskon-gul/syskon-gul3-rigg.glb"), ansikte: include_str!("../../../da1-syskon-gul/ansikte.json"), tex: None,
        kontur: 0xB5651D, hals: &[("neck_01", 0.4), ("neck1", 0.6)], mun_ben: Some("neck1"), ogon_storlek: 0.85, mun_storlek: 0.75,
        mun_farg: "#5A2E1A", kind_farg: "rgba(245,120,80,0.5)", tunga: "#D9734E", fara: "#A8502E", linje: "#5A2E1A", bage: 0.19, skugga: ("#fab42a", 0.5), fransar: false, nos_isar: None, byt: &[("nojd", "nojd-mjuk")] },
];
const SVANS: [&str; 8] = ["tail_01", "tail1", "tail2", "tail3", "tail4", "tail_04", "tail_05", "tail_06"];
fn figur() -> &'static Fig { let n = std::env::var("UTTR_FIGUR").unwrap_or_default(); FIGURER.iter().find(|f| f.namn == n).unwrap_or(&FIGURER[0]) }

fn lista() -> Vec<&'static str> {
    let byt = |n: &str| -> String { figur().byt.iter().find(|b| b.0 == n).map_or(n, |b| b.1).to_string() };
    match std::env::var("UTTR_LISTA") {
        Ok(s) => s.split(',').filter_map(|n| { let n = byt(n.trim()); uttryck::UTTRYCK.iter().find(|u| u.0 == n).map(|u| u.0) }).collect(),
        Err(_) => uttryck::UTTRYCK.iter().map(|u| u.0).collect(),
    }
}
/// UTTR_STUND=hor-mamma,ide … (eller alla) spelar stunder i stället för en uttryckslista
fn stunder() -> Vec<(&'static str, f64)> {
    match std::env::var("UTTR_STUND") {
        Ok(s) if s == "alla" => uttryck::STUNDER.to_vec(),
        Ok(s) => s.split(',').filter_map(|n| uttryck::STUNDER.iter().find(|u| u.0 == n.trim()).copied()).collect(),
        Err(_) => vec![],
    }
}
fn slot() -> f64 { std::env::var("UTTR_D").ok().and_then(|s| s.parse().ok()).unwrap_or(2.4) }

pub struct Dino {
    f: &'static Fig,
    svans: Vec<NodeId>,
    farg: Scene,
    mask: Scene,
    rot: NodeId,
    vila_y: f32,
    ben: HashMap<String, NodeId>,
    ogon: Vec<Punkt>,
    nos: Vec<Punkt>,
    tar: Vec<(NodeId, f32)>,
    kinder: Vec<Punkt>,
    mun: Vec<Vec3>,
    huvud: NodeId,
    huvud_vila: Vec3,
    s: f64,
    /// ögats storlek: figurens `ogon_storlek` gånger `ogon_storlek` i ansikte.json (mamman 1,0 × 0,75 sedan 20/12, Sanna: "moms eye look too large", 25 % mindre, och "Match the films": samma storlek som i filmerna; förut 0,8 × 0,75 = 0,6)
    oga: f64,
    lista: Vec<&'static str>,
    d: f64,
    stunder: Vec<(Vec<uttryck::Nyckel>, f64, f64)>,
    renderer: Renderer,
}

impl Dino {
    pub fn new() -> Self {
        let f = figur();
        let model = Model::from_gltf(f.glb).expect("glb");
        let mut farg = Scene::new();
        let inst = model.add_to(&mut farg, None);
        let b = model.bounds();
        let vila_y = -b.min.y;
        farg[inst.root].position = vec3(0., vila_y, 0.);
        let (mid, parent) = farg.nodes().find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, n)| (id, n.parent())).expect("riggad mesh");
        let (geo, skin, map) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.skin.clone(), m.material.map.clone()) };
        { let m = farg[mid].mesh_mut().unwrap(); let mut mat = Material::unlit(Rgb::WHITE);
            // kritkornet inbakat i texturen (hjälten: samma fil som ../fframes; de andra: modellens egen)
            mat.map = f.tex.and_then(|t| Texture::decode(t).ok()).map(std::sync::Arc::new).or(map); m.material = mat; m.cast_shadow = false; }
        let mut skal = Node::mesh(skal_geometri(&geo), Material::unlit(Rgb::hex(f.kontur)).side(Side::Back)).named("skal");
        if let Some(m) = skal.mesh_mut() { m.skin = skin; m.cast_shadow = false; m.receive_shadow = false; }
        let sid = match parent { Some(p) => farg.add_to(p, skal), None => farg.add(skal) };
        let mut mask = farg.clone();
        mask[sid].visible = false;
        { let m = mask[mid].mesh_mut().unwrap(); m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); }
        mask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-3.2, 2.6, -1.5))));
        mask.add(Node::light(Light::ambient(Rgb::WHITE, 0.45)));
        let ben: HashMap<String, NodeId> = f.hals.iter().map(|h| h.0).chain(["chest", "head"]).chain(f.mun_ben)
            .filter_map(|n| inst.find(&farg, n).map(|id| (n.to_string(), id))).collect();
        let svans: Vec<NodeId> = SVANS.iter().filter_map(|n| inst.find(&farg, n)).take(4).collect();
        let a: Value = serde_json::from_str(f.ansikte).expect("ansikte.json");
        let las = |k: &str| -> Vec<Punkt> { a[k].as_array().unwrap().iter().filter_map(|p| Some(Punkt {
            ben: { let n = p["ben"].as_str()?; inst.find(&farg, n).or_else(|| inst.find(&farg, &n.replace("LegR_", "Leg.R_").replace("LegL_", "Leg.L_")))? }, p: v3(&p["p"]), n: v3(&p["n"]), r: p["r"].as_f64().unwrap_or(1.) })).collect() };
        let (ogon, kinder) = (las("ogon"), las("kinder"));
        let mut nos = las("nos");
        if let (2, Some((d, l))) = (nos.len(), f.nos_isar) { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -d } else { d }, l, 0.); } }
        let tar: Vec<(NodeId, f32)> = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"].iter().filter_map(|n| inst.find(&farg, n)).map(|id| (id, farg.world_matrix(id).w_axis.y)).collect();
        let mut mun: Vec<Vec3> = a["mun"].as_array().unwrap().iter().map(v3).collect();
        let huvud = ben["head"];
        if let Some(&mb) = f.mun_ben.and_then(|n| ben.get(n)) {
            let m = farg.world_matrix(huvud).inverse() * farg.world_matrix(mb);
            for p in mun.iter_mut() { *p = m.transform_point3(*p); }
        }
        // kameran siktar på ögonen i vila (huvudbenets egen punkt sitter lägre, vid halsen)
        let hm = farg.world_matrix(huvud);
        let huvud_vila = ogon.iter().map(|o| { let m = farg.world_matrix(o.ben); m.transform_point3(o.p) }).fold(Vec3::ZERO, |a, b| a + b) / ogon.len().max(1) as f32;
        if std::env::var("UTTR_DEBUG").is_ok() { eprintln!("head {:?} ogon {:?}", hm.w_axis, huvud_vila); }
        let s = a["skala"].as_f64().unwrap() / 1.9;
        Self { f, svans, farg, mask, rot: inst.root, vila_y, ben, ogon, nos, tar, kinder, mun, huvud, huvud_vila, s, oga: f.ogon_storlek * a["ogon_storlek"].as_f64().unwrap_or(1.), lista: lista(), d: slot(),
            stunder: { let mut t0 = 0.; stunder().into_iter().map(|(n, l)| { let s = (uttryck::stund(n), t0, l); t0 += l; s }).collect() },
            renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear) }
    }

    /// kroppen i uttrycket: huvud och hals, svans, tryck och bröst; dinon står still
    fn posera(&self, sc: &mut Scene, t: f64, x: &Uttryck) -> Vec3 {
        let mut vrid = |namn: &str, rx: f64, ry: f64, rz: f64| if let Some(&id) = self.ben.get(namn) { sc[id].rotation = Quat::from_rotation_y(ry as f32) * Quat::from_rotation_x(rx as f32) * Quat::from_rotation_z(rz as f32); };
        // inom riggtestets säkra vinklar (../prov-rigg/README.md, 20/12): neck1 X ±30°, Y ±40°, Z ±20°; head X −30…+40°, Y ±60°, Z ±25°
        let g = |v: f64, a: f64, b: f64| v.clamp(a.to_radians(), b.to_radians());
        // huvudets vridning fördelas på halsens ben (figurens andelar); halsen lyfts i första benet och tas emot i sista
        let n = self.f.hals.len();
        for (i, (namn, del)) in self.f.hals.iter().enumerate() {
            let hals = if i == 0 { x.hals } else if i == n - 1 { -0.6 * x.hals } else { 0. };
            vrid(namn, g(x.nick / n as f64 + hals, -30., 40.), g(del * x.vrid, -60., 60.), g(del * x.luta, -25., 25.));
        }
        for (i, &id) in self.svans.iter().enumerate() {
            let fi = i as f64;
            let vift = x.svans * (TAU * x.svans_takt * t - 0.7 * fi).sin();
            let lyft = x.svans_lyft * if i == 0 { 0.4 } else { 0.15 };
            sc[id].rotation = Quat::from_rotation_y((vift + 0.28 * x.svans_krok) as f32) * Quat::from_rotation_x(lyft as f32);
        }
        let andas = (TAU * t / 2.6).sin();
        let b = 1. + 0.016 * andas + 0.03 * x.brost;   // högst ±5 % (riggtestet)
        if let Some(&c) = self.ben.get("chest") { sc[c].scale = Vec3::splat(b as f32); }
        if let Some(&n) = self.f.hals.first().and_then(|h| self.ben.get(h.0)) { sc[n].scale = Vec3::splat((1. / b) as f32); }
        sc[self.rot].scale = vec3((1. + 0.5 * x.tryck) as f32, (1. - x.tryck) as f32, (1. + 0.5 * x.tryck) as f32);
        let mut pos = vec3(0., self.vila_y, 0.);
        sc[self.rot].position = pos;
        let lagst = self.tar.iter().map(|(id, y0)| sc.world_matrix(*id).w_axis.y - y0).fold(f32::MAX, f32::min);
        if lagst.is_finite() { pos.y -= lagst; sc[self.rot].position = pos; }
        pos
    }

    /// halvnära trekvart på huvudet, still
    fn kamera(&self) -> Camera {
        let k = (self.s / 0.82) as f32;
        let mal = self.huvud_vila + vec3(0., -0.17, -0.2) * k;
        let fran = vec3(-1.7, 0.42, 2.65).normalize() * (2.85 * self.s / 0.82) as f32;
        Camera::perspective(24.).position(mal + fran).look_at(mal).clip(0.05, 60.)
    }

    fn uttryck_vid(&self, t: f64) -> Uttryck {
        if let Some((n, t0, _)) = self.stunder.iter().rev().find(|s| s.1 <= t).or(self.stunder.first()) { return uttryck::spela(n, t - t0); }
        uttryck::folj(&self.lista, self.d, t)
    }
    fn langd(&self) -> f64 { if self.stunder.is_empty() { self.lista.len() as f64 * self.d } else { self.stunder.iter().map(|s| s.2).sum() } }
}

/// skalet för konturen (som ../fframes)
fn skal_geometri(g: &Geometry) -> Geometry {
    let mut summa: HashMap<[i32; 3], Vec3> = HashMap::new();
    let nyckel = |p: Vec3| [(p.x * 1e4).round() as i32, (p.y * 1e4).round() as i32, (p.z * 1e4).round() as i32];
    for (p, n) in g.positions.iter().zip(&g.normals) { *summa.entry(nyckel(*p)).or_insert(Vec3::ZERO) += *n; }
    let mut h = g.clone();
    h.uvs = vec![Vec2::ZERO; g.positions.len()];
    for p in h.positions.iter_mut() {
        let n = summa[&nyckel(*p)].normalize_or_zero();
        let k = 0.75 + 0.25 * (p.x * 37. + p.y * 23.).sin() * (p.z * 31. - p.y * 17.).sin();
        *p += n * KONTUR_TJOCK * k;
    }
    h.update_bounds();
    h
}

/// en platt form på ytan (som ../fframes): (x, y) i ytans eget plan → bildpunkt
struct Yta { c: [f64; 2], u: [f64; 2], v: [f64; 2], synlig: bool }
impl Yta {
    fn ny(cam: &Camera, p: Vec3, n: Vec3, rx: f64, ry: f64) -> Self {
        let n = n.normalize();
        let u = if n.y.abs() < 0.95 { Vec3::Y.cross(n).normalize() } else { Vec3::X };
        let v = n.cross(u).normalize();
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let c = pr(p);
        let (a, b) = (pr(p + u * rx as f32), pr(p + v * ry as f32));
        let synlig = n.dot((cam.position - p).normalize()) > -0.22;
        Yta { c, u: [a[0] - c[0], a[1] - c[1]], v: [b[0] - c[0], b[1] - c[1]], synlig }
    }
    fn pt(&self, x: f64, y: f64) -> [f64; 2] { [self.c[0] + x * self.u[0] + y * self.v[0], self.c[1] + x * self.u[1] + y * self.v[1]] }
    fn ellips(&self, x: f64, y: f64, sx: f64, sy: f64) -> String {
        let mut d = String::new();
        for i in 0..=28 { let a = i as f64 / 28. * TAU; let q = self.pt(x + sx * a.cos(), y + sy * a.sin());
            d += &format!("{}{:.1},{:.1}", if i == 0 { "M" } else { "L" }, q[0], q[1]); }
        d + "Z"
    }
    fn hojd(&self) -> f64 { self.v[0].hypot(self.v[1]) }
}

impl Dino {
    fn ansikte<'a>(&self, sc: &Scene, cam: &Camera, x: &Uttryck) -> Svgr<'a> {
        let mut ut: Vec<Svgr<'a>> = vec![];
        let varld = |b: NodeId, p: Vec3, n: Vec3| { let m = sc.world_matrix(b); (m.transform_point3(p), m.transform_vector3(n)) };
        let pr = |p: Vec3| cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([0.; 2], |q| [q.x as f64, q.y as f64]);
        let s = self.s;
        // kinderna: rodnaden växer och blir starkare i blyg och kärlek
        for k in &self.kinder {
            let (p, n) = varld(k.ben, k.p, k.n); let r = (1. + 0.25 * x.kind) * k.r; let y = Yta::ny(cam, p, n, 0.07 * s * r, 0.05 * s * r);
            if y.synlig { let d = y.ellips(0., 0., 1., 1.); ut.push(fframes::svgr!(<path d={d} fill={self.f.kind_farg} opacity={(0.42 + 0.25 * x.glad.min(1.) + 0.35 * x.kind).min(0.95)} filter="url(#mjuk)" />)); }
        }
        for k in &self.nos {
            let (p, n) = varld(k.ben, k.p, k.n);
            // näsborrarna rör sig (Sanna 20/12): vidgas i vädrandet, när dinon anstränger sig och när en nysning är på väg
            let vid = (1. + 0.35 * x.nasa).max(0.6);
            let y = Yta::ny(cam, p, n, 0.017 * s * vid * k.r, 0.011 * s * (1. + 0.5 * (vid - 1.)) * k.r);
            // tonas bort mot huvudets kant (som familjens videoprov): en bortvänd näsborre blev en fläck vid nosens kant
            let fv = n.normalize().dot((cam.position - p).normalize()) as f64;
            let o = 0.85 * mjuk((fv - 0.15) / 0.3);
            if o < 0.02 { continue; }
            if y.synlig { let d = y.ellips(0., 0., 1., 1.); ut.push(fframes::svgr!(<path d={d} fill={self.f.mun_farg} opacity={o} />)); }
        }
        let nos = self.nos.first().map(|k| pr(varld(k.ben, k.p, k.n).0)).unwrap_or([960., 540.]);
        let mut ytor: Vec<(Yta, f64)> = self.ogon.iter().map(|o| { let (p, n) = varld(o.ben, o.p, o.n);
            (Yta::ny(cam, p, n, 0.055 * s * x.stor * self.oga, 0.068 * s * x.stor * self.oga), n.normalize().dot((cam.position - p).normalize()) as f64) }).collect();
        if ytor.len() == 2 {
            let (c0, c1) = (ytor[0].0.c, ytor[1].0.c);
            for (i, (y, f)) in ytor.iter_mut().enumerate() {
                let k = ((0.4 - *f) * 0.45).clamp(0., 0.22); let o = if i == 0 { c1 } else { c0 };
                y.c = [y.c[0] + (o[0] - y.c[0]) * k, y.c[1] + (o[1] - y.c[1]) * k];
            }
        }
        let narmast = ytor.iter().enumerate().max_by(|a, b| a.1 .1.total_cmp(&b.1 .1)).map_or(0, |(i, _)| i);
        for (i, (y, f)) in ytor.iter().enumerate() {
            let tona = mjuk((*f + 0.22) / 0.3);
            // mammans stängda bortre öga syns från sidan som ett streck vid nosen: tonas bort tidigare (som Mat i trädet)
            let tona = if self.f.fransar { tona * mjuk((*f - 0.05) / 0.25) } else { tona };
            let smal = (y.u[0].hypot(y.u[1]) / y.hojd().max(1e-6)).min(1.);
            let tona = tona * mjuk((smal - 0.1) / 0.15);
            if !y.synlig || tona < 0.02 { continue; }
            let mut oga: Vec<Svgr<'a>> = vec![];
            // skuggan under ögat är hud: står kvar när ögat blinkar, kniper eller blir en båge
            let sk = y.ellips(0., -1.4, 1.3, 0.5);
            ut.push(fframes::svgr!(<g mask="url(#dinoskugg)"><path d={sk} fill={self.f.skugga.0} opacity={self.f.skugga.1 * tona} filter="url(#mjuk)" /></g>));
            // inre = sidan mot nosen (i ögats eget plan, ±1)
            let inre = if (y.pt(-1., 0.)[0] - nos[0]).abs() < (y.pt(1., 0.)[0] - nos[0]).abs() { -1. } else { 1. };
            let linje = (y.hojd() * self.f.bage).max(2.);
            if x.knip > 0.5 {
                // hopknipt öga: en mjuk vinkel som pekar mot nosen (> <)
                let (a, b, c) = (y.pt(-inre * 0.8, 0.55), y.pt(inre * 0.55, -0.05), y.pt(-inre * 0.8, -0.6));
                let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", a[0], a[1], (a[0] + b[0]) / 2. + 0., (a[1] + b[1]) / 2., b[0], b[1], (b[0] + c[0]) / 2., (b[1] + c[1]) / 2., c[0], c[1]);
                oga.push(fframes::svgr!(<path d={d} fill="none" stroke={self.f.linje} stroke-width={linje} stroke-linecap="round" stroke-linejoin="round" />));
            } else if x.glad > 0.5 || (x.ett_oga > 0.5 && i == narmast) {
                let (a, b, c) = (y.pt(-1.0, -0.15), y.pt(0., 1.0), y.pt(1.0, -0.15));
                let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", a[0], a[1], b[0], b[1], c[0], c[1]);
                oga.push(fframes::svgr!(<path d={d} fill="none" stroke={self.f.linje} stroke-width={linje} stroke-linecap="round" />));
            } else if x.blund > 0.5 {
                // avslappnat blundande: en mjuk båge nedåt, som ett stängt lock
                let (a, b, c) = (y.pt(-1.0, -0.05), y.pt(0., -0.75), y.pt(1.0, -0.05));
                let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", a[0], a[1], b[0], b[1], c[0], c[1]);
                oga.push(fframes::svgr!(<path d={d} fill="none" stroke={self.f.linje} stroke-width={linje} stroke-linecap="round" />));
            } else {
                // blicken: ovalen flyttas lite i bild, glansen hälften så mycket (den följer ljuset), så ögat ser ut att vridas
                let r = y.hojd();
                let off = [x.blick[0] * r * 0.24 * smal * smal, -x.blick[1] * r * 0.2];
                let h = x.oppen.max(0.06);
                let d = y.ellips(0., -(1. - h), 1., h);
                let t1 = format!("translate({:.1} {:.1})", off[0], off[1]);
                let t2 = format!("translate({:.1} {:.1})", off[0] * 0.5, off[1] * 0.5);
                // lock och kinder: ögat klipps av ett ritat lock uppifrån och/eller en båge underifrån (aldrig en halv blandning)
                let (cy, ry) = (-(1. - h), h);
                let (lock, kl) = (x.lock.clamp(0., 0.7), x.kindlyft.clamp(0., 0.6));
                let lockl = |xx: f64| cy + ry * (1. - 2. * lock) + x.lock_lut * 0.35 * ry * xx * inre + 0.12 * ry * (1. - xx * xx);
                let kindl = |xx: f64| cy - ry + 2. * kl * ry * (1. - 0.55 * xx * xx);
                let klipp_id = format!("ogaklipp{i}");
                let klipp_url = format!("url(#{klipp_id})");
                let har_klipp = lock > 0.02 || kl > 0.02;
                if har_klipp {
                    let n = 16;
                    let mut d = String::new();
                    for j in 0..=n { let xx = -1.3 + 2.6 * j as f64 / n as f64; let q = y.pt(xx, if lock > 0.02 { lockl(xx) } else { 2. }); d += &format!("{}{:.1},{:.1}", if j == 0 { "M" } else { "L" }, q[0], q[1]); }
                    for j in (0..=n).rev() { let xx = -1.3 + 2.6 * j as f64 / n as f64; let q = y.pt(xx, if kl > 0.02 { kindl(xx) } else { -3. }); d += &format!("L{:.1},{:.1}", q[0], q[1]); }
                    d += "Z";
                    oga.push(fframes::svgr!(<clipPath id={klipp_id}><path d={d} transform={t1.clone()} /></clipPath>));
                }
                let klipp = if har_klipp { klipp_url } else { "none".to_string() };
                oga.push(fframes::svgr!(<path d={d} fill="#24141A" transform={t1.clone()} clip-path={klipp.clone()} />));
                // lockets och kindens linjer, bara över ögat
                for (finns, f, bred) in [(lock > 0.02, 0, 0.85), (kl > 0.02, 1, 0.6)] {
                    if !finns { continue; }
                    let ln: Vec<[f64; 2]> = (0..=14).filter_map(|j| { let xx = -1.15 + 2.3 * j as f64 / 14.; let yy = if f == 0 { lockl(xx) } else { kindl(xx) };
                        let e = (yy - cy) / ry; if xx * xx + e * e <= 1.25 { Some(y.pt(xx, yy)) } else { None } }).collect();
                    if ln.len() < 2 { continue; }
                    let d = ln.iter().enumerate().map(|(j, q)| format!("{}{:.1},{:.1}", if j == 0 { "M" } else { "L" }, q[0], q[1])).collect::<String>();
                    oga.push(fframes::svgr!(<path d={d} fill="none" stroke={self.f.linje} stroke-width={linje * bred} stroke-linecap="round" stroke-linejoin="round" transform={t1.clone()} />));
                }
                if h > 0.45 {
                    let g = y.ellips(0.3, 0.38 - (1. - h), 0.33, 0.27);
                    let g2 = y.ellips(-0.32, -0.42 - (1. - h) * 0.5, 0.13, 0.11);
                    oga.push(fframes::svgr!(<g clip-path={klipp}><g transform={t2}><path d={g} fill="#FFFFFF" /><path d={g2} fill="#FFFFFF" opacity="0.8" /></g></g>));
                }
            }
            // ögonbrynen: korta, mjukt böjda, runda ändar; bara när uttrycket behöver dem.
            // ledsen och orolig lyfter inre änden, bestämd sänker den, förvånad lyfter båda, tänker lyfter bara det närmre
            // bortre ögats bryn tonades bort när ögat blev smalt, så det högra brynet syntes sällan (Sanna 20/12). Nu ritas brynet
            // med en minsta bredd i bild (0,75 × ögats höjd), så det syns som ett kort streck även när ögat vänts nästan på kant
            let bryn = x.bryn.max(x.ledsen).min(1.) * mjuk((smal - 0.1) / 0.15);
            let yb = { let lu = y.u[0].hypot(y.u[1]).max(1e-6); let k = (0.75 * y.hojd() / lu).max(1.);
                Yta { c: y.c, u: [y.u[0] * k, y.u[1] * k], v: y.v, synlig: y.synlig } };
            if bryn > 0.03 {
                let lut = x.bryn_lut + 0.55 * x.ledsen;
                let y0 = 1.18 + 0.38 * x.bryn_hojd + if i == narmast { 0.4 * x.bryn_sned } else { -0.05 * x.bryn_sned };
                let (yu, yi) = (y0 - 0.08 * lut, y0 + 0.45 * lut);
                let (a, c) = (yb.pt(-inre * 0.75, yu), yb.pt(inre * 0.55, yi));
                let m = yb.pt(-inre * 0.1, (yu + yi) / 2. + 0.14);
                let w = (y.hojd() * 0.24).max(2.);
                let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", a[0], a[1], m[0], m[1], c[0], c[1]);
                oga.push(fframes::svgr!(<path d={d} fill="none" stroke={self.f.linje} stroke-width={w} stroke-linecap="round" opacity={bryn} />));
            }
            // mammans fransar (som familjens videoprov): tre på det öppna ögats övre bakre kant, två på bågens bakre ände
            if self.f.fransar && x.knip <= 0.5 && x.blund <= 0.5 {
                let bak = -inre;
                let w = (y.hojd() * 0.2).max(1.4);
                let mut drag = |p0: [f64; 2], p1: [f64; 2]| oga.push(fframes::svgr!(<path d={format!("M{:.1},{:.1} L{:.1},{:.1}", p0[0], p0[1], p1[0], p1[1])} fill="none" stroke={self.f.linje} stroke-width={w} stroke-linecap="round" />));
                if x.glad > 0.5 || (x.ett_oga > 0.5 && i == narmast) {
                    let bage = |u: f64| { let m = 1. - u; (m * m * -bak + u * u * bak, m * m * -0.15 + 2. * m * u + u * u * -0.15) };
                    for (u, a, l) in [(0.8f64, 0.75f64, 0.3), (0.93, 0.35, 0.28)] {
                        let (bx, by) = bage(u);
                        drag(y.pt(bx, by), y.pt(bx + bak * a.cos() * l, by + a.sin() * l));
                    }
                } else if x.lock < 0.3 {
                    let h = x.oppen.max(0.06);
                    let r = y.hojd();
                    let off = [x.blick[0] * r * 0.24 * smal * smal, -x.blick[1] * r * 0.2];
                    for (a, l) in [(0.35f64, 0.42), (0.75, 0.5), (1.15, 0.4)] {
                        let (ca, sa) = (bak * a.cos(), a.sin());
                        let (p0, p1) = (y.pt(ca * 0.95, sa * 0.95 * h - (1. - h)), y.pt(ca * (0.95 + l), sa * (0.95 + l) * h - (1. - h)));
                        drag([p0[0] + off[0], p0[1] + off[1]], [p1[0] + off[0], p1[1] + off[1]]);
                    }
                }
            }
            ut.push(fframes::svgr!(<g opacity={tona}>{oga}</g>));
        }
        ut.push(self.munnen(sc, cam, x));
        fframes::svgr!(<g>{ut}</g>)
    }

    /// munnen (som ../mat-i-tradet) med böj (`le`), bredd, sned mungipa och tunga
    fn munnen<'a>(&self, sc: &Scene, cam: &Camera, x: &Uttryck) -> Svgr<'a> {
        let m = sc.world_matrix(self.huvud);
        let (o0, o1) = (m.transform_point3(self.ogon[0].p), m.transform_point3(self.ogon[1].p));
        let (mitt, sida) = ((o0 + o1) * 0.5, (o0 - o1).normalize());
        let mot = cam.position - mitt;
        let c = sida.dot(mot) as f64 / mot.length() as f64;
        let mc = self.mun[self.mun.len() / 2];
        let storlek = self.f.mun_storlek * x.bredd as f32;
        let pts: Vec<(f64, [f64; 2])> = self.mun.iter().map(|p| { let w = m.transform_point3(mc + (*p - mc) * storlek);
            let q = cam.project(w, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]); ((w - mitt).dot(sida) as f64, q) }).collect();
        let l = pts.iter().map(|(x, _)| x.abs()).fold(0., f64::max).max(1e-6);
        let grans = -l * (1. - c.abs()) * 0.9;
        let sv = |x: f64| x * c.signum() - grans;
        let mut syn: Vec<[f64; 2]> = Vec::new();
        for (i, (xx, q)) in pts.iter().enumerate() {
            if i > 0 {
                let (px_, pq) = pts[i - 1];
                let (a, b) = (sv(px_), sv(*xx));
                if (a > 0.) != (b > 0.) { let u = a / (a - b); syn.push([pq[0] + (q[0] - pq[0]) * u, pq[1] + (q[1] - pq[1]) * u]); }
            }
            if sv(*xx) > 0. { syn.push(*q); }
        }
        if syn.len() < 3 { return Svgr::empty(); }
        let px = cam.pixel_size(mitt, 1., HEIGHT as f32) as f64;
        let w = (0.012 * self.s * px).max(2.);
        let mut syn = jamna(&syn);
        let nn = syn.len() as f64 - 1.;
        // böjen: avståndet från linjen mellan mungiporna skalas med `le` (0 = rakt, under 0 = nedåt)
        let (p0, p1) = (syn[0], syn[syn.len() - 1]);
        for (i, q) in syn.iter_mut().enumerate() {
            let u = i as f64 / nn;
            let k = [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u];
            *q = [k[0] + (q[0] - k[0]) * x.le, k[1] + (q[1] - k[1]) * x.le];
        }
        let bojd = 0.075 * self.s * px * x.ledsen;
        let sned = 0.12 * self.s * px * x.sned;
        let darr = 0.022 * self.s * px * x.vag;
        for (i, q) in syn.iter_mut().enumerate() { let u = i as f64 / nn; q[1] -= bojd * (std::f64::consts::PI * u).sin() + sned * u * u
            + darr * (3. * std::f64::consts::PI * u).sin() * (std::f64::consts::PI * u).sin(); }
        // putmun: munnen krymper mot en liten rund, spetsad mun lite åt sidan
        if x.puss > 0.5 {
            let mi = syn[syn.len() / 2];
            let l = (syn[0][0] - syn[syn.len() - 1][0]).hypot(syn[0][1] - syn[syn.len() - 1][1]);
            let (rx, ry) = (0.12 * l, 0.15 * l);
            return fframes::svgr!(<g>
                <ellipse cx={mi[0]} cy={mi[1] + 0.3 * ry} rx={rx} ry={ry} fill={self.f.mun_farg} />
                <ellipse cx={mi[0]} cy={mi[1] + 0.3 * ry} rx={rx * 0.45} ry={ry * 0.4} fill={self.f.tunga} opacity="0.7" />
            </g>);
        }
        let n = syn.len() as f64;
        let ovre = mjuk_vag(&syn, true);
        // tungan: en liten rund tunga som sticker ut under munlinjen och går längs den (slickar sig om munnen)
        let tunga: Svgr<'a> = if x.tunga > 0.02 {
            let f = ((x.tunga_x + 1.) / 2. * nn).clamp(0., nn);
            let (j, r) = (f.floor() as usize, f.fract());
            let k = (j + 1).min(syn.len() - 1);
            let q = [syn[j][0] + (syn[k][0] - syn[j][0]) * r, syn[j][1] + (syn[k][1] - syn[j][1]) * r];
            // tungan kommer ut ur munnen (Sanna 20/12: "tongue needs work"): bred vid munlinjen, rund spets, lutar ut mot
            // mungipan den slickar, en mittfåra; munlinjen ritas ovanpå basen så att den ser ut att komma inifrån
            let (dx, dy) = (syn[k][0] - syn[j][0], syn[k][1] - syn[j][1]);
            let tl = dx.hypot(dy).max(1e-6);
            let t = [dx / tl, dy / tl];
            let nv = if -t[1] * 0. + t[0] >= 0. { [-t[1], t[0]] } else { [t[1], -t[0]] };
            let nv = if nv[1] < 0. { [-nv[0], -nv[1]] } else { nv };
            let (bw, len, lut) = (2.3 * w, 4.6 * w * x.tunga, 0.45 * x.tunga_x * 4.6 * w * x.tunga);
            let p = |a: [f64; 2], tt: f64, nn: f64| [a[0] + t[0] * tt + nv[0] * nn, a[1] + t[1] * tt + nv[1] * nn];
            let (l, r) = (p(q, -bw, -0.4 * w), p(q, bw, -0.4 * w));
            let spets = p(q, lut, len);
            let (c1, c2, c3, c4) = (p(l, 0., 0.8 * len), p(spets, -0.95 * bw, 0.), p(spets, 0.95 * bw, 0.), p(r, 0., 0.8 * len));
            let d = format!("M{:.1},{:.1} C{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} C{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} Z",
                l[0], l[1], c1[0], c1[1], c2[0], c2[1], spets[0], spets[1], c3[0], c3[1], c4[0], c4[1], r[0], r[1]);
            let (f0, f1) = (p(q, 0.1 * lut, 0.2 * len), p(q, 0.45 * lut, 0.6 * len));
            let fara = format!("M{:.1},{:.1} L{:.1},{:.1}", f0[0], f0[1], f1[0], f1[1]);
            fframes::svgr!(<g>
                <path d={d} fill={self.f.tunga} stroke={self.f.mun_farg} stroke-width={0.75 * w} stroke-linejoin="round" />
                <path d={fara} fill="none" stroke={self.f.fara} stroke-width={0.6 * w} stroke-linecap="round" opacity={x.tunga.min(1.)} />
            </g>)
        } else { Svgr::empty() };
        if x.mun < 0.12 {
            let gropar = gropar(&syn, w, x, self.f.mun_farg);
            return fframes::svgr!(<g>{tunga}<path d={ovre} fill="none" stroke={self.f.mun_farg} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />{gropar}</g>);
        }
        let djup = 0.055 * (self.f.mun_storlek / 0.72) as f64 * self.s * px * x.mun;
        let under: Vec<[f64; 2]> = syn.iter().enumerate().rev().map(|(i, q)| {
            let t = i as f64 / (n - 1.);
            let form = (std::f64::consts::PI * t).sin().powf(1. + 3. * x.smal);
            [q[0], q[1] + djup * form]
        }).collect();
        let d = format!("{}{}Z", ovre, mjuk_vag(&under, false));
        let gropar = gropar(&syn, w, x, self.f.mun_farg);
        let mi = syn[syn.len() / 2];
        let (tx, ty, trx, tr_y) = (mi[0], mi[1] + djup * 0.62, (0.25 + 0.2 * (1. - x.smal)) * (syn[0][0] - syn[syn.len() - 1][0]).abs() * 0.5, djup * 0.32);
        fframes::svgr!(<g>
            {tunga}
            <clipPath id="munhal"><path d={d.clone()} /></clipPath>
            <path d={d.clone()} fill={self.f.mun_farg} />
            <ellipse cx={tx} cy={ty} rx={trx} ry={tr_y} fill={self.f.tunga} clip-path="url(#munhal)" />
            <path d={d} fill="none" stroke={self.f.mun_farg} stroke-width={w} stroke-linejoin="round" />
            <path d={ovre} fill="none" stroke={self.f.mun_farg} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />
            {gropar}
        </g>)
    }

    /// små hjärtan som stiger snett upp från huvudet och tonas bort (kärlek)
    fn hjartan<'a>(&self, sc: &Scene, cam: &Camera, x: &Uttryck, t: f64) -> Svgr<'a> {
        if x.hjarta < 0.02 { return Svgr::empty(); }
        let m = sc.world_matrix(self.huvud);
        let h = self.ogon.iter().map(|o| m.transform_point3(o.p)).fold(Vec3::ZERO, |a, b| a + b) / self.ogon.len().max(1) as f32;
        let c = cam.project(h + vec3(-0.05, 0.17, 0.12), WIDTH as f32, HEIGHT as f32).map_or([960., 300.], |q| [q.x as f64, q.y as f64]);
        let px = cam.pixel_size(h, 1., HEIGHT as f32) as f64;
        let ut: Vec<Svgr<'a>> = (0..3).map(|i| {
            let fas = ((t / 1.6 + i as f64 / 3.) % 1. + 1.) % 1.;
            let r = 0.045 * px * (0.8 + 0.25 * i as f64) * (0.6 + 0.4 * mjuk(fas / 0.25));
            let (cx, cy) = (c[0] + (i as f64 - 1.) * 0.12 * px + 0.02 * px * (TAU * fas).sin(), c[1] - fas * 0.25 * px);
            let o = x.hjarta * mjuk(fas / 0.15) * (1. - mjuk((fas - 0.65) / 0.35));
            let mut d = String::new();
            for k in 0..=40 { let a = k as f64 / 40. * TAU; let (hx, hy) = (16. * a.sin().powi(3), 13. * a.cos() - 5. * (2. * a).cos() - 2. * (3. * a).cos() - (4. * a).cos());
                d += &format!("{}{:.1},{:.1}", if k == 0 { "M" } else { "L" }, cx + hx / 16. * r, cy - hy / 16. * r); }
            d += "Z";
            fframes::svgr!(<path d={d} fill={self.f.kind_farg} stroke="#B23A62" stroke-width={(0.08 * r).max(1.5)} stroke-linejoin="round" opacity={o} />)
        }).collect();
        fframes::svgr!(<g>{ut}</g>)
    }
}

/// smilgropar i mungiporna när dinon är glad
fn gropar<'a>(syn: &[[f64; 2]], w: f64, x: &Uttryck, farg: &'static str) -> Svgr<'a> {
    let g = (x.glad * x.le.clamp(0., 1.)).min(1.);
    if g < 0.2 || syn.len() < 3 { return Svgr::empty(); }
    let n = syn.len();
    let streck: Vec<Svgr<'a>> = [(syn[0], syn[1]), (syn[n - 1], syn[n - 2])].iter().map(|(a, b)| {
        let (dx, dy) = (a[0] - b[0], a[1] - b[1]); let l = (dx * dx + dy * dy).sqrt().max(1e-6); let (tx, ty) = (dx / l, dy / l);
        let k = 4.2 * w;
        let (p0, p1, p2) = ([a[0] + tx * 0.3 * w - ty * 0.6 * k * 0.5, a[1] + ty * 0.3 * w + tx * 0.6 * k * 0.5], [a[0] + tx * 1.2 * w, a[1] + ty * 1.2 * w], [a[0] + tx * 0.3 * w + ty * 0.6 * k * 0.5, a[1] + ty * 0.3 * w - tx * 0.6 * k * 0.5]);
        let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", p0[0], p0[1], p1[0], p1[1], p2[0], p2[1]);
        fframes::svgr!(<path d={d} fill="none" stroke={farg} stroke-width={0.8 * w} stroke-linecap="round" opacity={g} />)
    }).collect();
    fframes::svgr!(<g>{streck}</g>)
}

impl Video for Dino {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.langd() as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let x = self.uttryck_vid(t);
        let mut f = self.farg.clone();
        let mut m = self.mask.clone();
        let pos = self.posera(&mut f, t, &x);
        self.posera(&mut m, t, &x);
        let cam = self.kamera();
        let (bf, bm) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam));
        let ansikte = self.ansikte(&f, &cam, &x);
        let hjartan = self.hjartan(&f, &cam, &x, t);
        let Some(ang) = ctx.get_image("ang.jpg") else { return Svgr::empty() };
        let sk = cam.project(vec3(pos.x, 0., pos.z), WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let skr = cam.pixel_size(vec3(pos.x, 0., pos.z), 1.0, HEIGHT as f32) as f64;
        // toonkantens mjukhet: 3,2 px (inställt i helbild). TOON_SKALA=1 (förslag 20/12, inte standard): skalas med figurens
        // storlek i bild mot plattans kroppshöjd 430 px (format/bildutsnitt.md; hjälten 1,56 m → 276 px/m), aldrig under 3,2
        let toon_mjuk = if std::env::var_os("TOON_SKALA").is_some() { 3.2 * (skr / 276.).max(1.) } else { 3.2 };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs>
                <filter id="toon" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feComponentTransfer>
                        <feFuncR type="discrete" tableValues="0.8 0.9 1 1" />
                        <feFuncG type="discrete" tableValues="0.76 0.865 0.985 0.985" />
                        <feFuncB type="discrete" tableValues="0.86 0.91 0.95 0.95" />
                    </feComponentTransfer>
                    <feGaussianBlur stdDeviation={toon_mjuk} />
                </filter>
                <filter id="suddig"><feGaussianBlur stdDeviation="4" /></filter>
                <mask id="dinoform" mask-type="alpha"><image href={bm.href()} x="0" y="0" width="1920" height="1080" /></mask>
                <filter id="inat" x="0" y="0" width="1" height="1"><feMorphology in="SourceAlpha" operator="erode" radius="9" /><feGaussianBlur stdDeviation="6" /></filter>
                <mask id="dinoskugg" mask-type="alpha"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#inat)" /></mask>
                <filter id="mjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="5" /></filter>
                <radialGradient id="skugga"><stop offset="0" stop-color="#5E2A35" stop-opacity="0.28" /><stop offset="1" stop-color="#5E2A35" stop-opacity="0" /></radialGradient>
            </defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            <g filter="url(#suddig)"><image href={ang.href()} x="0" y="0" width="1920" height="1080" transform="translate(960 900) scale(1.9) translate(-960 -640)" /></g>
            <ellipse cx={sk[0]} cy={sk[1]} rx={0.95 * skr} ry={0.16 * skr} fill="url(#skugga)" />
            <g>
                <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
                <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
                <g mask="url(#dinoform)">{ansikte}</g>
            </g>
            {hjartan}
        </svg>)
    }
}

/// munlinjen i bild: utjämnad och anpassad till en ren båge (som ../fframes)
fn jamna(p: &[[f64; 2]]) -> Vec<[f64; 2]> {
    let mut a = p.to_vec();
    for _ in 0..3 {
        let b = a.clone();
        for i in 1..a.len() - 1 { for k in 0..2 { a[i][k] = (b[i - 1][k] + 2. * b[i][k] + b[i + 1][k]) / 4.; } }
    }
    let mut s = vec![0.];
    for i in 1..a.len() { s.push(s[i - 1] + ((a[i][0] - a[i - 1][0]).powi(2) + (a[i][1] - a[i - 1][1]).powi(2)).sqrt()); }
    let (l, n) = (*s.last().unwrap(), 20);
    let r = (0..=n).map(|j| {
        let m = l * j as f64 / n as f64;
        let i = s.iter().position(|&x| x >= m).unwrap_or(a.len() - 1).max(1);
        let f = ((m - s[i - 1]) / (s[i] - s[i - 1]).max(1e-9)).clamp(0., 1.);
        [a[i - 1][0] + (a[i][0] - a[i - 1][0]) * f, a[i - 1][1] + (a[i][1] - a[i - 1][1]) * f]
    }).collect::<Vec<_>>();
    let (p0, p1) = (r[0], r[n]);
    let (dx, dy) = (p1[0] - p0[0], p1[1] - p0[1]);
    let ll = (dx * dx + dy * dy).max(1e-9);
    let nv = [-dy / ll.sqrt(), dx / ll.sqrt()];
    let (mut saa, mut sab, mut sbb, mut sav, mut sbv) = (0., 0., 0., 0., 0.);
    for q in &r {
        let (x, y) = (q[0] - p0[0], q[1] - p0[1]);
        let u = (x * dx + y * dy) / ll;
        let v = x * nv[0] + y * nv[1];
        let (fa, fb) = (u * (1. - u), u * (1. - u) * (2. * u - 1.));
        saa += fa * fa; sab += fa * fb; sbb += fb * fb; sav += fa * v; sbv += fb * v;
    }
    let det = (saa * sbb - sab * sab).max(1e-12);
    let (ka, kb) = ((sav * sbb - sbv * sab) / det, (sbv * saa - sav * sab) / det);
    (0..=n).map(|j| {
        let u = j as f64 / n as f64;
        let v = ka * u * (1. - u) + kb * u * (1. - u) * (2. * u - 1.);
        [p0[0] + dx * u + nv[0] * v, p0[1] + dy * u + nv[1] * v]
    }).collect()
}

fn mjuk_vag(p: &[[f64; 2]], borja: bool) -> String {
    let mut d = format!("{}{:.1},{:.1}", if borja { "M" } else { "L" }, p[0][0], p[0][1]);
    for i in 1..p.len() - 1 {
        let m = [(p[i][0] + p[i + 1][0]) / 2., (p[i][1] + p[i + 1][1]) / 2.];
        d += &format!(" Q{:.1},{:.1} {:.1},{:.1}", p[i][0], p[i][1], if i == p.len() - 2 { p[i + 1][0] } else { m[0] }, if i == p.len() - 2 { p[i + 1][1] } else { m[1] });
    }
    d
}
