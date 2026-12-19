//! DA-1-dinon i fframes: prov på gång och uttryck (2026-12-19).
//! Modellen är Meshys ansiktslösa dino, riggad som fyrbent (../dino2-rigg.glb). Ingen ben har vila-rotation, så varje ben
//! vrids kring världens axlar: X nickar och svingar benen, Y vrider, Z rullar. Dinon går mot +Z.
//! Toon: två renderingar per bildruta, texturen olyst och en vit ljusmask som SVG delar i tre steg och multiplicerar på.
//! Konturen är ett inverterat skal (baksidan, mörkrosa) på samma skelett. Ansiktet (ögon, mun, kinder) och prickarna
//! ritas i 2D ovanpå, ur punkterna i ../ansikte.json (benens eget rum, exporterade ur three.js-provet ?export).
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde_json::Value;
use std::collections::HashMap;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;
/// gången 0–7 s, uttrycken 7–15 s
const GANG: f64 = 7.0;
/// uttrycken efter gången, var och en UTTR sekunder
const UTTR: f64 = 1.8;
/// i närbilden vänder dinon huvudet mot kameran, så att båda ögonen syns
const VANT: f64 = 0.22;
const LANGD: f64 = GANG + 8. * UTTR + 0.6;
const PAPPER: &str = "#F6EFE4";
const KONTUR: u32 = 0xB23A62;
const KONTUR_TJOCK: f32 = 0.011;
/// munnens bredd mot leendet i ansikte.json (Sanna 19/12: mindre mun)
const MUN_STORLEK: f32 = 0.72;
/// gångens takt: ett helt steg (båda benparen) på 0,9 s, 0,42 m per sekund
/// ett helt steg (båda benparen) på 1,1 s, benen svingar ±0,26 rad. Farten följer steget: en fot i stödfasen
/// går bakåt 2·L·sin(SVING) på ett halvt steg (L ≈ 0,48, höft/axel till tå), så kroppen flyttas lika mycket framåt
const STEG: f64 = 1.1;
const SVING: f64 = 0.26;
const FART: f64 = 4. * 0.48 * 0.257 / STEG;

fn mjuk(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
/// 0 → 1 mellan a och a + d, 1 → 0 mellan b och b + d
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn self_skala(a: &Value) -> f32 { (a["skala"].as_f64().unwrap_or(1.9) / 1.9) as f32 }
fn v3(a: &Value) -> Vec3 { vec3(a[0].as_f64().unwrap() as f32, a[1].as_f64().unwrap() as f32, a[2].as_f64().unwrap() as f32) }

struct Punkt { ben: NodeId, p: Vec3, n: Vec3, r: f64 }

/// ansiktets läge i en bildruta
#[derive(Clone, Copy)]
struct Min { oppen: f64, stor: f64, glad: f64, mun: f64, smal: f64, ledsen: f64 }
const LUGN: Min = Min { oppen: 1., stor: 1., glad: 0., mun: 0., smal: 0., ledsen: 0. };

pub struct Dino {
    farg: Scene,
    mask: Scene,
    rot: NodeId,
    vila_y: f32,
    ben: HashMap<String, NodeId>,
    ogon: Vec<Punkt>,
    nos: Vec<Punkt>,
    /// tårna och deras höjd i vila (fötterna på marken)
    tar: Vec<(NodeId, f32)>,
    kinder: Vec<Punkt>,
    #[allow(dead_code)]
    prickar: Vec<Punkt>,
    mun: Vec<Vec3>,
    huvud: NodeId,
    s: f64,
    renderer: Renderer,
}

impl Dino {
    pub fn new() -> Self {
        let model = Model::from_gltf(include_bytes!("../../dino2-rigg.glb")).expect("dino2-rigg.glb");
        let mut farg = Scene::new();
        let inst = model.add_to(&mut farg, None);
        // fötterna på golvet
        let b = model.bounds();
        let vila_y = -b.min.y;
        farg[inst.root].position = vec3(0., vila_y, 0.);
        // den riggade meshen: texturen olyst; skalet bredvid med samma skelett
        let (mid, parent) = farg.nodes().find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, n)| (id, n.parent())).expect("riggad mesh");
        let (geo, skin, map) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.skin.clone(), m.material.map.clone()) };
        { let m = farg[mid].mesh_mut().unwrap(); let mut mat = Material::unlit(Rgb::WHITE);
            // kritkorn, kritdrag och papperets tand inbakade i dinons egen textur (UV), så de följer kroppen
            mat.map = Texture::decode(include_bytes!("../media/dino-tex-krita.png")).ok().map(std::sync::Arc::new).or(map);
            // felsökning: DINO_UV=1 målar u i rött och v i grönt, för att hitta en plats i texturen ur en bildruta
            if std::env::var("DINO_UV").is_ok() { mat.map = Some(std::sync::Arc::new(Texture::from_fn_data(1024, 1024, false, |u, v| [(u * 255.) as u8, (v * 255.) as u8, 0, 255]))); } m.material = mat; m.cast_shadow = false; }
        let mut skal = Node::mesh(skal_geometri(&geo), Material::unlit(Rgb::hex(KONTUR)).side(Side::Back)).named("skal");
        if let Some(m) = skal.mesh_mut() { m.skin = skin; m.cast_shadow = false; m.receive_shadow = false; }
        let sid = match parent { Some(p) => farg.add_to(p, skal), None => farg.add(skal) };
        // ljusmasken: samma scen, vit matt yta, inget skal, ett huvudljus snett uppifrån framifrån och lite fyllnadsljus
        let mut mask = farg.clone();
        mask[sid].visible = false;
        { let m = mask[mid].mesh_mut().unwrap(); m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); }
        mask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-2., 4., 3.))));
        mask.add(Node::light(Light::ambient(Rgb::WHITE, 0.45)));
        let ben: HashMap<String, NodeId> = ["root", "hips", "chest", "neck1", "head", "frontLeg.L_01", "frontLwr.L", "frontLeg.R_01", "frontLwr.R",
            "rearLeg.L_01", "rearHorselink.L", "rearLwr.R", "rearHorselink.R", "frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R", "tail_01", "tail3", "tail4", "tail_04"]
            .iter().filter_map(|n| inst.find(&farg, n).map(|id| (n.to_string(), id))).collect();
        let a: Value = serde_json::from_str(include_str!("../../ansikte.json")).expect("ansikte.json");
        let las = |k: &str| -> Vec<Punkt> { a[k].as_array().unwrap().iter().filter_map(|p| Some(Punkt {
            ben: { let n = p["ben"].as_str()?; inst.find(&farg, n).or_else(|| inst.find(&farg, &n.replace("LegR_", "Leg.R_").replace("LegL_", "Leg.L_")))? }, p: v3(&p["p"]), n: v3(&p["n"]), r: p["r"].as_f64().unwrap_or(1.) })).collect() };
        let (ogon, kinder, prickar) = (las("ogon"), las("kinder"), las("prickar"));
        // näsborrarna: punkterna i ansikte.json ligger nästan på mittlinjen; flytta isär åt sidorna (huvudets x) så de blir två
        let mut nos = las("nos");
        if nos.len() == 2 { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -0.03 } else { 0.03 }, 0., 0.); } }
        let tar: Vec<(NodeId, f32)> = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"].iter().filter_map(|n| inst.find(&farg, n)).map(|id| (id, farg.world_matrix(id).w_axis.y)).collect();
        // prickarna: små skivor i 3D på benen (inte SVG), så att halsen och kroppen skymmer dem rätt
        if let Ok(tex) = Texture::decode(include_bytes!("../media/prick.png")) {
            let tex = std::sync::Arc::new(tex);
            let skiva = std::sync::Arc::new(Geometry::circle(1., 28));
            for pk in &prickar {
                let mut mat = Material::unlit(Rgb::WHITE).transparent(); mat.map = Some(tex.clone()); mat.depth_write = true;
                let mut nod = Node::mesh(skiva.clone(), mat).named("prick");
                if let Some(m) = nod.mesh_mut() { m.cast_shadow = false; m.receive_shadow = false; }
                let n = pk.n.normalize();
                nod.position = pk.p + n * 0.006;
                nod.rotation = Quat::from_rotation_arc(Vec3::Z, n);
                let sk = self_skala(&a) * pk.r as f32;
                nod.scale = vec3(0.05 * sk, 0.05 * sk, 1.);
                farg.add_to(pk.ben, nod);
            }
        }
        let mun = a["mun"].as_array().unwrap().iter().map(v3).collect();
        let huvud = ben["head"];
        let s = a["skala"].as_f64().unwrap() / 1.9;
        Self { farg, mask, rot: inst.root, vila_y, ben, ogon, nos, tar, kinder, prickar, mun, huvud, s, renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear) }
    }

    /// benens rotation i bildrutan (samma i färg- och maskscenen)
    fn posera(&self, sc: &mut Scene, t: f64) -> (Vec3, Min) {
        let mut vrid = |namn: &str, x: f64, y: f64, z: f64| if let Some(&id) = self.ben.get(namn) { sc[id].rotation = Quat::from_rotation_y(y as f32) * Quat::from_rotation_x(x as f32) * Quat::from_rotation_z(z as f32); };
        let andas = (std::f64::consts::TAU * t / 2.6).sin();
        let mut pos = vec3(0., self.vila_y, 0.);
        let mut min = LUGN;
        if t < GANG {
            // gång: diagonala par (vänster fram + höger bak, sedan tvärtom), övre benet svingar, nedre böjs när foten förs fram
            let fas = std::f64::consts::TAU * t / STEG;
            let ut = mjuk(t / 0.6) * (1. - mjuk((t - (GANG - 0.8)) / 0.6));   // börjar och slutar mjukt
            for (ovre, nedre, f) in [("frontLeg.L_01", "frontLwr.L", 0.), ("rearLwr.R", "rearHorselink.R", 0.), ("frontLeg.R_01", "frontLwr.R", 0.5), ("rearLeg.L_01", "rearHorselink.L", 0.5)] {
                let ph = fas + f * std::f64::consts::TAU;
                vrid(ovre, -SVING * ut * ph.sin(), 0., 0.);
                vrid(nedre, 0.36 * ut * ph.cos().max(0.), 0., 0.);
            }
            let gaende = (t - 0.3).max(0.) * FART;
            pos.z = (-1.45 + gaende.min(FART * (GANG - 0.9))) as f32;
            pos.y += (0.005 * ut * (2. * fas).cos()) as f32;
            vrid("hips", 0., 0.02 * ut * fas.sin(), 0.01 * ut * fas.sin());
            vrid("chest", 0., -0.015 * ut * fas.sin(), 0.);
            vrid("neck1", 0.012 * ut * (2. * fas).sin(), 0.025 * ut * fas.sin(), 0.);
            vrid("head", -0.01 * ut * (2. * fas).sin(), 0., 0.);
            for (i, n) in ["tail_01", "tail3", "tail4", "tail_04"].iter().enumerate() { vrid(n, 0., 0.08 * (fas - 0.7 * i as f64).sin(), 0.); }
            min.oppen = blink(t, &[2.2, 5.4]);
            min.mun = 0.15;
        } else {
            // åtta uttryck i följd: glad, skrattar, förvånad, nyfiken, ledsen, pratar, gäspar, sömnig
            let u = t - GANG;
            let tau = std::f64::consts::TAU;
            let w = |i: f64| fonster(u, 0.3 + i * UTTR, 0.3 + (i + 1.) * UTTR, 0.22);
            let (glad, skratt, forv, nyf, ledsen, prat, gasp, somn) = (w(0.), w(1.), w(2.), w(3.), w(4.), w(5.), w(6.), w(7.));
            let stavelse = 0.5 + 0.5 * (tau * 3.6 * u).sin() * (0.7 + 0.3 * (tau * 1.1 * u).sin());
            let hihi = 0.5 + 0.5 * (tau * 4.5 * u).sin();
            // gäspningen: munnen öppnas långsamt, stort, och stängs
            let gap = (std::f64::consts::PI * ((u - 0.3 - 6. * UTTR) / UTTR).clamp(0., 1.)).sin().powf(0.7);
            min.glad = (glad + skratt).min(1.);
            min.stor = 1. + 0.32 * forv + 0.12 * nyf;
            min.oppen = (1. - 0.92 * gasp * gap - 0.62 * somn - 0.22 * ledsen) * blink(u, &[0.15, 3. * UTTR + 1.0, 4. * UTTR + 1.2, 5. * UTTR + 0.9]);
            min.ledsen = ledsen;
            min.mun = 0.55 * glad + skratt * (0.7 + 0.35 * hihi) + 0.9 * forv + 0.4 * nyf + 0.7 * prat * stavelse + 1.25 * gasp * gap + 0.05;
            min.smal = forv + nyf + 0.75 * gasp;
            // huvudet: lyfts (glad), skakar av skratt, rycker bakåt (förvånad), lutar på sned (nyfiken), sjunker (ledsen, sömnig), nickar (pratar), lyfts i gäspningen
            let x = -0.14 * glad - 0.1 * skratt + 0.05 * skratt * (tau * 4.5 * u).sin() - 0.12 * forv + 0.06 * nyf + 0.07 * ledsen
                + 0.06 * prat * (tau * 1.8 * u).sin() - 0.18 * gasp * gap + 0.3 * somn;
            let y = -0.22 * (glad + skratt + forv + nyf + prat + gasp + ledsen).min(1.) - 0.12 * somn - VANT * mjuk(u / 0.6);
            let z = 0.1 * glad + 0.06 * skratt - 0.3 * nyf - 0.06 * ledsen - 0.08 * somn;
            vrid("neck1", 0.5 * x, 0.4 * y, 0.4 * z);
            vrid("head", 0.5 * x, 0.6 * y, 0.6 * z);
            let vift = (glad + skratt).min(1.);
            for (i, n) in ["tail_01", "tail3", "tail4", "tail_04"].iter().enumerate() {
                vrid(n, 0., (0.05 + 0.2 * vift - 0.03 * ledsen) * (tau * (0.4 + 1.6 * vift) * u - 0.7 * i as f64).sin(), 0.);
            }
        }
        // andningen: bröstet sväller lite, halsen tar tillbaka det så att huvudet inte växer
        if let Some(&c) = self.ben.get("chest") { sc[c].scale = Vec3::splat((1. + 0.016 * andas) as f32); }
        if let Some(&n) = self.ben.get("neck1") { sc[n].scale = Vec3::splat((1. / (1. + 0.016 * andas)) as f32); }
        sc[self.rot].position = pos;
        // fötterna på marken: den lägsta tån (mot vilan) ska stå på marken, så kroppen sänks eller lyfts lika mycket
        let lagst = self.tar.iter().map(|(id, y0)| sc.world_matrix(*id).w_axis.y - y0).fold(f32::MAX, f32::min);
        if lagst.is_finite() { pos.y -= lagst; sc[self.rot].position = pos; }
        (pos, min)
    }

    fn kamera(&self, t: f64, pos: Vec3) -> Camera {
        if t < GANG {
            let z = pos.z * 0.6;
            Camera::perspective(30.).position(vec3(-5.4, 1.25, z + 0.9)).look_at(vec3(0., 1.0, z + 0.15)).clip(0.05, 60.)
        } else {
            Camera::perspective(28.).position(vec3(-1.7, 1.55, pos.z + 3.0)).look_at(vec3(0., 1.08, pos.z + 0.35)).clip(0.05, 60.)
        }
    }
}

/// blinkning: ögat stängs 0,08 s, halvt 0,05 s på var sida
fn blink(t: f64, nar: &[f64]) -> f64 { nar.iter().fold(1., |m: f64, &b| { let d = (t - b).abs(); m.min(if d < 0.08 { 0.08 } else if d < 0.15 { 0.5 } else { 1. }) }) }

/// skalet för konturen: varje punkt flyttad utåt längs en mjuk normal (sömmarna sammanslagna, annars spricker konturen),
/// lite ojämnt som en kritlinje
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

/// en platt form på ytan: (x, y) i ytans eget plan → bildpunkt. u åt sidan, v uppåt längs ytan.
struct Yta { c: [f64; 2], u: [f64; 2], v: [f64; 2], synlig: bool }
impl Yta {
    fn ny(cam: &Camera, p: Vec3, n: Vec3, rx: f64, ry: f64) -> Self {
        let n = n.normalize();
        let u = if n.y.abs() < 0.95 { Vec3::Y.cross(n).normalize() } else { Vec3::X };
        let v = n.cross(u).normalize();
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let c = pr(p);
        let (a, b) = (pr(p + u * rx as f32), pr(p + v * ry as f32));
        let synlig = n.dot((cam.position - p).normalize()) > -0.22;   // lite bakom kanten syns också; ritas inom dinons form (mask)
        Yta { c, u: [a[0] - c[0], a[1] - c[1]], v: [b[0] - c[0], b[1] - c[1]], synlig }
    }
    fn pt(&self, x: f64, y: f64) -> [f64; 2] { [self.c[0] + x * self.u[0] + y * self.v[0], self.c[1] + x * self.u[1] + y * self.v[1]] }
    /// en ellips med halvaxlarna sx, sy kring (x, y)
    fn ellips(&self, x: f64, y: f64, sx: f64, sy: f64) -> String {
        let mut d = String::new();
        for i in 0..=28 { let a = i as f64 / 28. * std::f64::consts::TAU; let q = self.pt(x + sx * a.cos(), y + sy * a.sin());
            d += &format!("{}{:.1},{:.1}", if i == 0 { "M" } else { "L" }, q[0], q[1]); }
        d + "Z"
    }
}

impl Dino {
    fn ansikte<'a>(&self, sc: &Scene, cam: &Camera, min: Min) -> Svgr<'a> {
        let mut ut: Vec<Svgr<'a>> = vec![];
        let varld = |b: NodeId, p: Vec3, n: Vec3| { let m = sc.world_matrix(b); (m.transform_point3(p), m.transform_vector3(n)) };
        let s = self.s;
        // prickarna är 3D-skivor (se new), kinderna mjuka här
        for k in &self.kinder {
            let (p, n) = varld(k.ben, k.p, k.n); let y = Yta::ny(cam, p, n, 0.07 * s, 0.05 * s);
            if y.synlig { let d = y.ellips(0., 0., 1., 1.); ut.push(fframes::svgr!(<path d={d} fill="#FF6E87" opacity={0.42 + 0.25 * min.glad} filter="url(#mjuk)" />)); }
        }
        // ögonen: svart oval med glans; glad = uppåtvänd båge; blink och sömnig trycker ihop ovalen nerifrån och upp
        for k in &self.nos {
            let (p, n) = varld(k.ben, k.p, k.n); let y = Yta::ny(cam, p, n, 0.017 * s, 0.011 * s);
            if y.synlig { let d = y.ellips(0., 0., 1., 1.); ut.push(fframes::svgr!(<path d={d} fill="#7A2440" opacity="0.85" />)); }
        }
        // ögonen: det bortre ögat (som vänder sig bort) flyttas lite in mot det andra, så att det inte klipps av huvudets kant
        let mut ytor: Vec<(Yta, f64)> = self.ogon.iter().map(|o| { let (p, n) = varld(o.ben, o.p, o.n);
            (Yta::ny(cam, p, n, 0.055 * s * min.stor, 0.068 * s * min.stor), n.normalize().dot((cam.position - p).normalize()) as f64) }).collect();
        if ytor.len() == 2 {
            let (c0, c1) = (ytor[0].0.c, ytor[1].0.c);
            for (i, (y, f)) in ytor.iter_mut().enumerate() {
                let k = ((0.4 - *f) * 0.45).clamp(0., 0.22); let o = if i == 0 { c1 } else { c0 };
                y.c = [y.c[0] + (o[0] - y.c[0]) * k, y.c[1] + (o[1] - y.c[1]) * k];
            }
        }
        for (y, _) in &ytor {
            if !y.synlig { continue; }
            if min.glad > 0.5 {
                let (a, b, c) = (y.pt(-1.0, -0.15), y.pt(0., 1.0), y.pt(1.0, -0.15));
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * 0.42).max(2.);
                let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", a[0], a[1], b[0], b[1], c[0], c[1]);
                ut.push(fframes::svgr!(<path d={d} fill="none" stroke="#1D1416" stroke-width={w} stroke-linecap="round" />));
            } else {
                let h = min.oppen.max(0.06);
                let d = y.ellips(0., -(1. - h), 1., h);
                ut.push(fframes::svgr!(<path d={d} fill="#24141A" />));
                // två glansprickar: en stor uppe mot ljuset, en liten nere på andra sidan
                if h > 0.45 {
                    let g = y.ellips(0.3, 0.38 - (1. - h), 0.33, 0.27); ut.push(fframes::svgr!(<path d={g} fill="#FFFFFF" />));
                    let g2 = y.ellips(-0.32, -0.42 - (1. - h) * 0.5, 0.13, 0.11); ut.push(fframes::svgr!(<path d={g2} fill="#FFFFFF" opacity="0.8" />));
                }
            }
            // ledsen: ett ögonbryn som lutar nedåt mot sidan, inre änden högre
            if min.ledsen > 0.05 {
                // inre änden = den som ligger närmast nosen i bild; den lyfts
                let nos = self.nos.first().map(|k| { let (p, _) = varld(k.ben, k.p, k.n); cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([0.; 2], |q| [q.x as f64, q.y as f64]) }).unwrap_or(y.c);
                let (e1, e2) = (y.pt(-0.9, 1.05), y.pt(0.9, 1.05));
                let inre = if (e1[0] - nos[0]).abs() < (e2[0] - nos[0]).abs() { -0.9 } else { 0.9 };
                let (a, b) = (y.pt(-inre, 1.05 - 0.05 * min.ledsen), y.pt(inre, 1.05 + 0.55 * min.ledsen));
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * 0.3).max(2.);
                let d = format!("M{:.1},{:.1} L{:.1},{:.1}", a[0], a[1], b[0], b[1]);
                ut.push(fframes::svgr!(<path d={d} fill="none" stroke="#1D1416" stroke-width={w} stroke-linecap="round" opacity={min.ledsen.min(1.)} />));
            }
        }
        ut.push(self.munnen(sc, cam, min));
        fframes::svgr!(<g>{ut}</g>)
    }

    /// munnen: leendet ur ansikte.json (huvudets rum). Den bortre halvan döljs när huvudet syns från sidan.
    /// Öppen mun = en underläpp som sjunker nedåt i bild mitt på, fylld mörk med en ljusare tunga.
    fn munnen<'a>(&self, sc: &Scene, cam: &Camera, min: Min) -> Svgr<'a> {
        let m = sc.world_matrix(self.huvud);
        let (o0, o1) = (m.transform_point3(self.ogon[0].p), m.transform_point3(self.ogon[1].p));
        let (mitt, sida) = ((o0 + o1) * 0.5, (o0 - o1).normalize());
        let mot = cam.position - mitt;
        let c = sida.dot(mot) as f64 / mot.length() as f64;
        let mc = self.mun[self.mun.len() / 2];
        let pts: Vec<(f64, [f64; 2])> = self.mun.iter().map(|p| { let w = m.transform_point3(mc + (*p - mc) * MUN_STORLEK);
            let q = cam.project(w, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]); ((w - mitt).dot(sida) as f64, q) }).collect();
        let l = pts.iter().map(|(x, _)| x.abs()).fold(0., f64::max).max(1e-6);
        // synlig om punkten ligger på kamerans sida, eller hela munnen när huvudet syns framifrån
        let syn: Vec<[f64; 2]> = pts.iter().filter(|(x, _)| x * c.signum() > -l * (1. - c.abs()) * 0.9).map(|(_, q)| *q).collect();
        if syn.len() < 3 { return Svgr::empty(); }
        let px = cam.pixel_size(mitt, 1., HEIGHT as f32) as f64;
        let w = (0.012 * self.s * px).max(2.);
        let mut syn = jamna(&syn);
        // ledsen: mitten lyfts så att leendet vänds till en liten nedåtböj
        let nn = syn.len() as f64 - 1.;
        let bojd = 0.075 * self.s * cam.pixel_size(mitt, 1., HEIGHT as f32) as f64 * min.ledsen;
        for (i, q) in syn.iter_mut().enumerate() { q[1] -= bojd * (std::f64::consts::PI * i as f64 / nn).sin(); }
        let n = syn.len() as f64;
        let ovre = mjuk_vag(&syn, true);
        if min.mun < 0.12 { let gropar = self.gropar(&syn, w, min); return fframes::svgr!(<g><path d={ovre} fill="none" stroke="#7A2440" stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />{gropar}</g>); }
        // underläppen: smal mun (förvånad) öppnar bara på mitten, bred (glad) längs nästan hela leendet
        let djup = 0.055 * self.s * px * min.mun;
        let under: Vec<[f64; 2]> = syn.iter().enumerate().rev().map(|(i, q)| {
            let t = i as f64 / (n - 1.);
            let form = (std::f64::consts::PI * t).sin().powf(1. + 3. * min.smal);
            [q[0], q[1] + djup * form]
        }).collect();
        let d = format!("{}{}Z", ovre, mjuk_vag(&under, false));
        let gropar = self.gropar(&syn, w, min);
        let mi = syn[syn.len() / 2];
        let (tx, ty, trx, tr_y) = (mi[0], mi[1] + djup * 0.62, (0.25 + 0.2 * (1. - min.smal)) * (syn[0][0] - syn[syn.len() - 1][0]).abs() * 0.5, djup * 0.32);
        fframes::svgr!(<g>
            <clipPath id="munhal"><path d={d.clone()} /></clipPath>
            <path d={d.clone()} fill="#7A2440" />
            <ellipse cx={tx} cy={ty} rx={trx} ry={tr_y} fill="#E0607F" clip-path="url(#munhal)" />
            <path d={d} fill="none" stroke="#7A2440" stroke-width={w} stroke-linejoin="round" />
            <path d={ovre} fill="none" stroke="#7A2440" stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />
            {gropar}
        </g>)
    }
}

impl Dino {
    /// smilgropar: små böjda streck i mungiporna när dinon är glad
    fn gropar<'a>(&self, syn: &[[f64; 2]], w: f64, min: Min) -> Svgr<'a> {
        if min.glad < 0.2 || syn.len() < 3 { return Svgr::empty(); }
        let n = syn.len();
        let streck: Vec<Svgr<'a>> = [(syn[0], syn[1]), (syn[n - 1], syn[n - 2])].iter().map(|(a, b)| {
            let (dx, dy) = (a[0] - b[0], a[1] - b[1]); let l = (dx * dx + dy * dy).sqrt().max(1e-6); let (tx, ty) = (dx / l, dy / l);
            let k = 4.2 * w;   // längd
            let (p0, p1, p2) = ([a[0] + tx * 0.3 * w - ty * 0.6 * k * 0.5, a[1] + ty * 0.3 * w + tx * 0.6 * k * 0.5], [a[0] + tx * 1.2 * w, a[1] + ty * 1.2 * w], [a[0] + tx * 0.3 * w + ty * 0.6 * k * 0.5, a[1] + ty * 0.3 * w - tx * 0.6 * k * 0.5]);
            let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", p0[0], p0[1], p1[0], p1[1], p2[0], p2[1]);
            fframes::svgr!(<path d={d} fill="none" stroke="#7A2440" stroke-width={0.8 * w} stroke-linecap="round" opacity={min.glad.min(1.)} />)
        }).collect();
        fframes::svgr!(<g>{streck}</g>)
    }
}

impl Video for Dino {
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
        let (pos, min) = self.posera(&mut f, t);
        self.posera(&mut m, t);
        let cam = self.kamera(t, pos);
        let (bf, bm) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam));
        let ansikte = self.ansikte(&f, &cam, min);
        let Some(ang) = ctx.get_image("ang.jpg") else { return Svgr::empty() };
        // närbilden: ängen förstorad och mjukare, som om kameran gått nära
        let (bs, bblur) = if t < GANG { (1., 0.) } else { (1.45, 2.5) };
        let btr = format!("translate(960 640) scale({bs}) translate(-960 -640)");
        // golvskuggan under dinon
        let sk = cam.project(vec3(pos.x, 0., pos.z), WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let skr = cam.pixel_size(vec3(pos.x, 0., pos.z), 1.0, HEIGHT as f32) as f64;
        // kontaktskuggor: mörkare och mindre ju närmare marken tån är
        let fotskugga: Vec<Svgr<'a>> = self.tar.iter().filter_map(|(id, y0)| {
            let w = f.world_matrix(*id).w_axis; let hojd = (w.y - y0).max(0.) as f64;
            let q = cam.project(vec3(w.x, 0., w.z + 0.02), WIDTH as f32, HEIGHT as f32)?; let r = cam.pixel_size(vec3(w.x, 0., w.z), 1., HEIGHT as f32) as f64;
            let o = 0.32 * (1. - hojd / 0.08).clamp(0., 1.);
            Some(fframes::svgr!(<ellipse cx={q.x as f64} cy={q.y as f64} rx={0.11 * r} ry={0.03 * r} fill="#3E2A30" opacity={o} filter="url(#mjuk)" />))
        }).collect();
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs>
                <filter id="toon" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feComponentTransfer>
                        <feFuncR type="discrete" tableValues="0.62 0.8 1 1" />
                        <feFuncG type="discrete" tableValues="0.62 0.8 1 1" />
                        <feFuncB type="discrete" tableValues="0.62 0.8 1 1" />
                    </feComponentTransfer>
                </filter>
                <filter id="krita" x="-0.2" y="-0.2" width="1.4" height="1.4">
                    <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="4" result="korn" />
                    <feColorMatrix in="korn" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.15" result="halor" />
                    <feComposite in="SourceGraphic" in2="halor" operator="in" />
                </filter>
                <filter id="suddig"><feGaussianBlur stdDeviation={bblur} /></filter>
                <mask id="dinoform" mask-type="alpha"><image href={bm.href()} x="0" y="0" width="1920" height="1080" /></mask>
                <filter id="mjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="5" /></filter>
                <radialGradient id="skugga"><stop offset="0" stop-color="#5E2A35" stop-opacity="0.28" /><stop offset="1" stop-color="#5E2A35" stop-opacity="0" /></radialGradient>
            </defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            <g filter="url(#suddig)"><image href={ang.href()} x="0" y="0" width="1920" height="1080" transform={btr} /></g>
            <ellipse cx={sk[0]} cy={sk[1]} rx={0.95 * skr} ry={0.16 * skr} fill="url(#skugga)" />
            {fotskugga}
            <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
            <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
            <g mask="url(#dinoform)">{ansikte}</g>
        </svg>)
    }
}

/// munlinjen i bild: utjämnad (tre pass [1 2 1], ändarna kvar) och omsamplad till jämna steg längs linjen,
/// så att projektionen inte ger knyckar eller tätare punkter på den bortre sidan
fn jamna(p: &[[f64; 2]]) -> Vec<[f64; 2]> {
    let mut a = p.to_vec();
    for _ in 0..3 {
        let b = a.clone();
        for i in 1..a.len() - 1 { for k in 0..2 { a[i][k] = (b[i - 1][k] + 2. * b[i][k] + b[i + 1][k]) / 4.; } }
    }
    let mut s = vec![0.];
    for i in 1..a.len() { s.push(s[i - 1] + ((a[i][0] - a[i - 1][0]).powi(2) + (a[i][1] - a[i - 1][1]).powi(2)).sqrt()); }
    let (l, n) = (*s.last().unwrap(), 20);
    (0..=n).map(|j| {
        let m = l * j as f64 / n as f64;
        let i = s.iter().position(|&x| x >= m).unwrap_or(a.len() - 1).max(1);
        let f = ((m - s[i - 1]) / (s[i] - s[i - 1]).max(1e-9)).clamp(0., 1.);
        [a[i - 1][0] + (a[i][0] - a[i - 1][0]) * f, a[i - 1][1] + (a[i][1] - a[i - 1][1]) * f]
    }).collect()
}

/// en mjuk väg genom punkterna: kvadratiska kurvor mellan mittpunkterna. `borja` = börja med M, annars L till första punkten.
fn mjuk_vag(p: &[[f64; 2]], borja: bool) -> String {
    let mut d = format!("{}{:.1},{:.1}", if borja { "M" } else { "L" }, p[0][0], p[0][1]);
    for i in 1..p.len() - 1 {
        let m = [(p[i][0] + p[i + 1][0]) / 2., (p[i][1] + p[i + 1][1]) / 2.];
        d += &format!(" Q{:.1},{:.1} {:.1},{:.1}", p[i][0], p[i][1], if i == p.len() - 2 { p[i + 1][0] } else { m[0] }, if i == p.len() - 2 { p[i + 1][1] } else { m[1] });
    }
    d
}
