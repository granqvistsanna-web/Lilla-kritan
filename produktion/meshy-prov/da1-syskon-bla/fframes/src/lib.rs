//! DA-1-familjen i fframes (2026-12-20): den rosa hjälten, mamman och det blå syskonet i samma ängsbild
//! (kopia av ../../da1-syskon-gul/fframes med det blå syskonet i det gulas ställe).
//! Receptet som ../../da1-dino/mat-i-tradet (format/3d-dinor.md): två renderingar per bildruta (texturen olyst och en vit
//! ljusmask genom #toon), ett konturskal per figur i dess egen färg och 2D-ansiktet ovanpå, maskat av silhuetterna.
//! Alla tre står i en scen, i en rad mot +z som i ../storlek. En efter en vänder de huvudet mot kameran och ler,
//! sist nickar alla tre tillsammans. Ingen gång, ingen line boil (Sanna 19/12).
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde_json::Value;
use std::collections::HashMap;
use std::f64::consts::TAU;

include!("delat.rs");

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;
const LANGD: f64 = 9.0;
const PAPPER: &str = "#F6EFE4";
const KONTUR_TJOCK: f32 = 0.011;
const SKUGGA: &str = "#5A4A7A";

fn mjuk(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn v3(a: &Value) -> Vec3 { vec3(a[0].as_f64().unwrap() as f32, a[1].as_f64().unwrap() as f32, a[2].as_f64().unwrap() as f32) }
fn rot(x: f64, y: f64, z: f64) -> Quat { Quat::from_rotation_y(y as f32) * Quat::from_rotation_x(x as f32) * Quat::from_rotation_z(z as f32) }
/// blinkning: ögat stängs 0,08 s, halvt 0,05 s på var sida
fn blink(t: f64, nar: &[f64]) -> f64 { nar.iter().fold(1., |m: f64, &b| { let d = (t - b).abs(); m.min(if d < 0.08 { 0.08 } else if d < 0.15 { 0.5 } else { 1. }) }) }

#[derive(Clone)]
struct Punkt { ben: NodeId, p: Vec3, n: Vec3, #[allow(dead_code)] r: f64 }
#[derive(Clone, Copy)]
struct Min { oppen: f64, stor: f64, glad: f64, mun: f64, smal: f64, ledsen: f64 }

/// en figur: modellen, var den står och hur den ser ut
struct Spec {
    glb: &'static [u8],
    ansikte: &'static str,
    /// egen textur (hjältens kritkorn), annars modellens
    tex: Option<&'static [u8]>,
    skala: f32,
    z: f32,
    kontur: u32,
    /// halsens ben nerifrån och upp med sin del av vridningen; det sista nickar
    hals: &'static [(&'static str, f64)],
    /// benet vars rum munnen är exporterad i, om inte huvudets
    mun_ben: Option<&'static str>,
    mun_storlek: f32, mun_farg: &'static str, kind_farg: &'static str, tunga: &'static str, mun_id: &'static str, fransar: bool,
    /// när figuren vänder sig mot kameran och ler (s)
    titt: f64,
    blinkar: &'static [f64],
}

const FIGURER: [Spec; 3] = [
    // mamman längst bak (lila kontur, ansiktet ur Mat i trädet, fransar)
    Spec { glb: include_bytes!("../../../da1-mamma/mamma-lila-rigg.glb"), ansikte: include_str!("../../../da1-dino/mat-i-tradet/mamma-ansikte.json"), tex: None,
        skala: 2.57, z: -2.6, kontur: 0x5E3A86, hals: &[("neck_01", 0.25), ("neck_02", 0.22), ("neck1", 0.2), ("neck2", 0.18), ("neck_05", 0.15), ("head", 0.)],
        mun_ben: None, mun_storlek: 1.0, mun_farg: "#4A2660", kind_farg: "#F07BB0", tunga: "#C25A8E", mun_id: "mun0", fransar: true, titt: 3.6, blinkar: &[1.4, 5.9, 8.3] },
    // hjälten i mitten
    Spec { glb: include_bytes!("../../../da1-dino/dino3-rigg.glb"), ansikte: include_str!("../../../da1-dino/ansikte.json"), tex: Some(include_bytes!("../../../da1-dino/mat-i-tradet/media/dino-tex-krita.png")),
        skala: 1.0, z: 0.85, kontur: 0xB23A62, hals: &[("neck1", 0.4), ("head", 0.6)],
        mun_ben: None, mun_storlek: 0.46, mun_farg: "#7A2440", kind_farg: "#FF6E87", tunga: "#E0607F", mun_id: "mun1", fransar: false, titt: 2.2, blinkar: &[0.9, 4.6, 7.7] },
    // det blå syskonet längst fram, skala 0,9 som det gula (Sanna 20/12). Ansiktet sitter på neck2 (se ../index.html, VRIDBEN),
    // så vridningen och nicken går i halsen upp till neck2, inte i head-benet
    Spec { glb: include_bytes!("../../syskon-bla3-rigg.glb"), ansikte: include_str!("../../ansikte.json"), tex: None,
        skala: 0.9, z: 3.0, kontur: 0x2A6F74, hals: &[("neck_01", 0.2), ("neck1", 0.35), ("neck2", 0.45)],
        mun_ben: Some("neck2"), mun_storlek: 0.75, mun_farg: "#1F3A40", kind_farg: "rgba(240,130,150,0.45)", tunga: "#E07A8E", mun_id: "mun2", fransar: false, titt: 0.8, blinkar: &[3.1, 6.4] },
];

struct Figur {
    spec: &'static Spec,
    ben: HashMap<String, NodeId>,
    ans: Ansikte,
    tar: Vec<NodeId>,
}

pub struct Familj {
    farg: Scene,
    mask: Scene,
    figurer: Vec<Figur>,
    renderer: Renderer,
}

impl Familj {
    pub fn new() -> Self {
        let mut farg = Scene::new();
        let mut skal = vec![];
        let mut figurer = vec![];
        for spec in &FIGURER {
            let model = Model::from_gltf(spec.glb).expect("glb");
            let fore: Vec<NodeId> = farg.nodes().map(|(id, _)| id).collect();
            let inst = model.add_to(&mut farg, None);
            let b = model.bounds();
            farg[inst.root].scale = Vec3::splat(spec.skala);
            farg[inst.root].position = vec3(0., -b.min.y * spec.skala, spec.z);
            let (mid, parent) = farg.nodes().filter(|(id, _)| !fore.contains(id))
                .find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, n)| (id, n.parent())).expect("riggad mesh");
            let (geo, sk, map) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.skin.clone(), m.material.map.clone()) };
            { let m = farg[mid].mesh_mut().unwrap(); let mut mat = Material::unlit(Rgb::WHITE);
                mat.map = spec.tex.and_then(|t| Texture::decode(t).ok()).map(std::sync::Arc::new).or(map); m.material = mat; m.cast_shadow = false; }
            let mut s = Node::mesh(skal_tjock(&geo, KONTUR_TJOCK / spec.skala), Material::unlit(Rgb::hex(spec.kontur)).side(Side::Back)).named("skal");
            if let Some(m) = s.mesh_mut() { m.skin = sk; m.cast_shadow = false; m.receive_shadow = false; }
            skal.push(match parent { Some(p) => farg.add_to(p, s), None => farg.add(s) });
            let ben: HashMap<String, NodeId> = spec.hals.iter().map(|(n, _)| *n).chain(["head", "chest", "tail_01", "tail2", "tail3", "tail4", "tail_04", "tail_05"])
                .filter_map(|n| inst.find(&farg, n).map(|id| (n.to_string(), id))).collect();
            let a: Value = serde_json::from_str(spec.ansikte).expect("ansikte.json");
            let las = |k: &str| -> Vec<Punkt> { a[k].as_array().unwrap().iter().filter_map(|p| Some(Punkt {
                ben: { let n = p["ben"].as_str()?; inst.find(&farg, n).or_else(|| inst.find(&farg, &n.replace("LegR_", "Leg.R_").replace("LegL_", "Leg.L_")))? },
                p: v3(&p["p"]), n: v3(&p["n"]), r: p["r"].as_f64().unwrap_or(1.) })).collect() };
            let huvud = ben["head"];
            let mut mun: Vec<Vec3> = a["mun"].as_array().unwrap().iter().map(v3).collect();
            // det blå syskonets mun är exporterad i neck2:s rum: räkna om den till huvudets rum
            if let Some(&n1) = spec.mun_ben.and_then(|n| ben.get(n)) {
                let m = farg.world_matrix(huvud).inverse() * farg.world_matrix(n1);
                for p in mun.iter_mut() { *p = m.transform_point3(*p); }
            }
            let mut nos = las("nos");
            // hjältens näsborrar isär åt sidorna (som ../../da1-dino/fframes)
            if spec.mun_id == "mun1" && nos.len() == 2 { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -0.03 } else { 0.03 }, 0., 0.); } }
            let ans = Ansikte { ogon: las("ogon"), nos, kinder: las("kinder"), mun, huvud,
                s: a["skala"].as_f64().unwrap() / 1.9 * spec.skala as f64,
                mun_storlek: spec.mun_storlek, mun_farg: spec.mun_farg, kind_farg: spec.kind_farg, tunga: spec.tunga, mun_id: spec.mun_id, fransar: spec.fransar,
                skugga: (a["ogonskugga"]["farg"].as_str().unwrap_or(spec.mun_farg).to_string(), a["ogonskugga"]["opacitet"].as_f64().unwrap_or(0.22)) };
            let tar = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"].iter().filter_map(|n| inst.find(&farg, n)).collect();
            figurer.push(Figur { spec, ben, ans, tar });
        }
        // ljusmasken: samma scen, vit matt yta, inga skal, solen uppe till vänster och lite fyllnadsljus
        let mut mask = farg.clone();
        for id in skal { mask[id].visible = false; }
        let meshar: Vec<NodeId> = mask.nodes().filter(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some()) && n.visible).map(|(id, _)| id).collect();
        for id in meshar { if let Some(m) = mask[id].mesh_mut() { m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); } }
        mask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-3.2, 2.6, -1.5))));
        mask.add(Node::light(Light::ambient(Rgb::WHITE, 0.45)));
        Familj { farg, mask, figurer, renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear) }
    }

    /// varje figur: andas, svänger på svansen, vänder sig mot kameran och ler i sin tur, nickar med de andra på slutet
    fn posera(&self, sc: &mut Scene, t: f64) -> Vec<Min> {
        self.figurer.iter().enumerate().map(|(i, f)| {
            let sp = f.spec;
            let fas = i as f64 * 1.7;
            let titt = mjuk((t - sp.titt) / 0.6);
            // alla tre nickar två gånger tillsammans (6,2–7,4 s)
            let nick = 0.1 * fonster(t, 6.2, 7.4, 0.15) * (0.5 - 0.5 * (TAU * (t - 6.2) / 0.6).cos());
            let svaj = 0.03 * (TAU * t / 4.1 + fas).sin();
            let n = sp.hals.len();
            for (k, (namn, w)) in sp.hals.iter().enumerate() {
                let Some(&id) = f.ben.get(*namn) else { continue };
                // hela vridningen −1,15 rad (kameran står åt −x), fördelad längs halsen; nicken i sista benet
                let y = -1.15 * titt * w + svaj * w;
                let x = if k + 1 == n { nick } else { 0. };
                sc[id].rotation = rot(x, y, 0.);
            }
            for (k, namn) in ["tail_01", "tail2", "tail3", "tail4", "tail_04", "tail_05"].iter().enumerate() {
                if let Some(&id) = f.ben.get(*namn) { sc[id].rotation = rot(0., (0.05 + 0.04 * titt) * (TAU * t / (2.6 - 0.6 * titt) - 0.7 * k as f64 + fas).sin(), 0.); }
            }
            let andas = (TAU * t / (2.6 + 0.4 * i as f64) + fas).sin();
            if let Some(&c) = f.ben.get("chest") { sc[c].scale = Vec3::splat((1. + 0.014 * andas) as f32); }
            let glad = mjuk((t - sp.titt - 0.3) / 0.4);
            Min { oppen: blink(t, sp.blinkar), stor: 1., glad, mun: 0.12 + 0.35 * fonster(t, sp.titt + 0.4, sp.titt + 1.3, 0.2) + 0.1 * fonster(t, 6.2, 7.6, 0.3),
                smal: 0., ledsen: 0. }
        }).collect()
    }

    fn kamera(&self, t: f64) -> Camera {
        // 3/4 från vänster som i ../storlek, glider sakta lite närmare
        let u = mjuk(t / LANGD) as f32;
        Camera::perspective(30.).position(vec3(-11. + 1.2 * u, 3.2 - 0.2 * u, 8.5 - 0.6 * u)).look_at(vec3(0., 1.6, 0.4)).clip(0.05, 80.)
    }
}

/// en cirkel med radie r på marken kring p, som oval i bild
fn markoval(cam: &Camera, p: Vec3, r: f32) -> Option<(f64, f64, f64, f64)> {
    let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32);
    let (c, a, b, n, f) = (pr(p)?, pr(p + vec3(0., 0., r))?, pr(p - vec3(0., 0., r))?, pr(p - vec3(r, 0., 0.))?, pr(p + vec3(r, 0., 0.))?);
    Some((c.x as f64, ((n.y + f.y) / 2.) as f64, ((a - b).length() / 2.) as f64, ((n.y - f.y).abs() / 2.).max(0.5) as f64))
}

impl Video for Familj {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(LANGD as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let mut f = self.farg.clone();
        let mut m = self.mask.clone();
        let min = self.posera(&mut f, t);
        self.posera(&mut m, t);
        let cam = self.kamera(t);
        let (bf, bm) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam));
        let ansikten: Vec<Svgr<'a>> = self.figurer.iter().zip(&min).map(|(fi, mi)| fi.ans.rita(&f, &cam, *mi)).collect();
        // skuggor: en mjuk pöl under kroppen och kontaktskuggor under tårna
        let mut skuggor: Vec<Svgr<'a>> = vec![];
        for fi in &self.figurer {
            let fot: Vec<Vec3> = fi.tar.iter().map(|id| { let w = f.world_matrix(*id).w_axis; vec3(w.x, 0., w.z) }).collect();
            let c = fot.iter().copied().sum::<Vec3>() / fot.len().max(1) as f32;
            if let Some((x, y, rx, ry)) = markoval(&cam, c, 0.5 * fi.spec.skala) { skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#pol)" />)); }
            for p in fot { if let Some((x, y, rx, ry)) = markoval(&cam, p + vec3(0., 0., 0.03), 0.1 * fi.spec.skala) {
                skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={SKUGGA} opacity="0.32" filter="url(#mjuk)" />)); } }
        }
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
                <mask id="dinoform" mask-type="alpha"><image href={bm.href()} x="0" y="0" width="1920" height="1080" /></mask>
                <filter id="mjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="5" /></filter>
                <radialGradient id="pol"><stop offset="0" stop-color="#5A4A7A" stop-opacity="0.3" /><stop offset="0.6" stop-color="#5A4A7A" stop-opacity="0.16" /><stop offset="1" stop-color="#5A4A7A" stop-opacity="0" /></radialGradient>
            </defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            <image href={ang.href()} x="0" y="0" width="1920" height="1080" />
            <g style="mix-blend-mode:multiply">{skuggor}</g>
            <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
            <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
            <g mask="url(#dinoform)">{ansikten}</g>
        </svg>)
    }
}
