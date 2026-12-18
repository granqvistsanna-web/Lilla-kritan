//! Dinodalen som lever: dalen.js lev(t) i Rust. Scenen ur data/scen.glb är exporterad vid t = 0, så varje del har lev(0) i sig;
//! grundläget räknas tillbaka ur det (x0 = x − svängen vid 0). Talen är dalen.js.
use fframes::three_d::*;
use kritan::varld::{Maskad, Varld};
use std::f32::consts::PI;
use std::sync::Arc;

const FX: f32 = 0.3; // vattenfallets mitt (dalen.js FX)

pub struct Dal {
    an: Maskad,
    strimmor: Maskad,
    skum_fall: Maskad,
    sjon: NodeId,
    moln: Vec<(NodeId, f32)>,
    puff: Vec<(NodeId, f32)>,
    skum: Vec<(NodeId, f32)>,
    stank: Vec<NodeId>,
    ring: Vec<NodeId>,
    dimma: Vec<NodeId>,
    strimma: Vec<NodeId>,
    vaxt: Vec<(NodeId, f32)>,
    lang: NodeId,
    lang_pos: Vec3,
    lang_p0: Vec<Vec3>,
    lang_bild: [Arc<Texture>; 2],
    sida: f32,
}

fn alla(v: &Varld, namn: &str) -> Vec<NodeId> { (0..).map_while(|i| v.finns(&format!("{namn} {i}"))).collect() }
fn mj(k: f32) -> f32 { let k = k.clamp(0., 1.); k * k * (3. - 2. * k) }

impl Dal {
    pub fn ny(v: &mut Varld, data: &str) -> Self {
        let sida = v.scen[v.hitta("ring 0")].position.y - 0.0026;
        let moln = alla(v, "moln").into_iter().enumerate().map(|(i, id)| { let i = i as f32; (id, v.scen[id].position.x - 0.05 * (2. * i).sin()) }).collect();
        let puff = alla(v, "puff").into_iter().enumerate().map(|(i, id)| (id, v.scen[id].position.x - 0.03 * (i as f32).sin())).collect();
        let skum = alla(v, "skum").into_iter().enumerate().map(|(i, id)| (id, v.scen[id].position.y - 0.006 * (i as f32 * 2.3).sin())).collect();
        let mut vaxt = vec![];
        for i in 0.. { if let Some(id) = v.finns(&format!("växt {i} gungar")) { vaxt.push((id, i as f32)); } else if v.finns(&format!("växt {i}")).is_none() { break; } }
        // dimman: sprites i three.js (glTF tar inte med dem): mjuka vita fläckar, plattor mot kameran
        let prick = Arc::new(Texture::from_fn_data(256, 256, true, |u, w| { let r = ((u - 0.5).hypot(w - 0.5) * 2.).min(1.);
            let a = if r < 0.5 { 0.9 - 0.55 * r / 0.5 } else { 0.35 * (1. - (r - 0.5) / 0.5) }; [255, 255, 255, (a * 255.) as u8] }));
        let dimma = alla(v, "dimma").into_iter().map(|id| { let mut m = Material::unlit(Rgb::WHITE).transparent(); m.map = Some(prick.clone()); m.depth_write = false;
            let n = &v.scen[id]; let mut ny = Node::mesh(Geometry::plane(1., 1.), m); ny.position = n.position; ny.scale = n.scale; v.scen.add(ny) }).collect();
        // långhalsen: plattan (36 × 30 rutor, w × h, fötterna i y = 0) som three.js PlaneGeometry, innan ror() böjer den
        let lang = v.hitta("långhalsen");
        let (w, h) = (1.3 * 1.2, 1.3);
        let lang_p0: Vec<Vec3> = (0..=30).flat_map(|iy| (0..=36).map(move |ix| vec3(-w / 2. + ix as f32 * w / 36., h - iy as f32 * h / 30., 0.))).collect();
        let g = &v.scen[lang].as_mesh().unwrap().geometry;
        assert!(g.positions.len() == lang_p0.len() && g.positions.iter().zip(&lang_p0).all(|(a, b)| (*a - *b).length() < 0.06), "långhalsens platta har en annan ordning");
        let oppen = v.scen[lang].as_mesh().unwrap().material.map.clone().unwrap();
        // PNG:n vänds: GLB:ns bilder läses med v uppåt
        let b = image::imageops::flip_vertical(&Varld::bild(data, v.json["extra"]["långhalsen blund"].as_str().unwrap()));
        let blund = Arc::new(Texture::from_rgba8(b.width(), b.height(), b.as_raw(), true));
        Dal { an: v.maskad(data, "ån"), strimmor: v.maskad(data, "fallet strimmor"), skum_fall: v.maskad(data, "fallet skum"), sjon: v.hitta("sjön"),
            moln, puff, skum, stank: alla(v, "stank"), ring: alla(v, "ring"), dimma, strimma: alla(v, "strimma"), vaxt, lang, lang_pos: v.scen[lang].position, lang_p0, lang_bild: [oppen, blund], sida }
    }

    /// v2: långhalsen går (dx åt höger, dy gungar), och syns inte när hon gått ut ur dalen
    pub fn ga(&self, s: &mut Scene, dx: f64, dy: f64, syns: bool) {
        s[self.lang].position = self.lang_pos + vec3(dx as f32, dy as f32, 0.); s[self.lang].visible = syns;
    }

    pub fn lev(&self, s: &mut Scene, t: f32) {
        self.an.satt(s, [0., t * 0.25]);
        self.strimmor.satt(s, [0., t * 0.22]);
        self.skum_fall.satt(s, [0., t * 0.5]);
        if let Some(m) = s[self.sjon].material_mut() { if let Some(k) = &m.map { let mut k = (**k).clone(); k.offset = vec2(0., t * 0.02); m.map = Some(Arc::new(k)); } }
        for (i, &(id, x0)) in self.moln.iter().enumerate() { let i = i as f32; s[id].position.x = x0 + 0.05 * (t * 0.06 * (1. + 0.3 * i) + 2. * i).sin(); }
        for (i, &(id, x0)) in self.puff.iter().enumerate() { let i = i as f32; s[id].position.x = x0 + 0.03 * (t * 0.5 + i).sin(); s[id].scale = Vec3::splat(1. + 0.05 * (t * 0.7 + 2. * i).sin()); }
        for (i, &(id, y0)) in self.skum.iter().enumerate() { let i = i as f32; s[id].scale = Vec3::splat(1. + 0.1 * (t * 2.6 + i * 1.7).sin()); s[id].position.y = y0 + 0.006 * (t * 2.1 + i * 2.3).sin(); }
        for (i, &id) in self.dimma.iter().enumerate() { if let Some(m) = s[id].material_mut() { m.opacity = 0.34 + 0.08 * (t * 0.8 + 2. * i as f32).sin(); } }
        for (i, &id) in self.stank.iter().enumerate() {
            let fi = i as f32; let (dx, vx, vy, p, f) = ((fi / 9. - 0.5) * 0.5, if i % 2 == 1 { 1. } else { -1. } * (0.05 + 0.03 * (i % 4) as f32), 0.32 + 0.08 * (i % 3) as f32, 1.1 + 0.13 * (i % 5) as f32, fi * 0.37);
            let k = ((t + f) / p).rem_euclid(1.); let u = k * p; let y = 0.07 + vy * u - 0.45 * u * u;
            s[id].position.x = FX + dx + vx * k; s[id].position.y = self.sida + y;
            if let Some(m) = s[id].material_mut() { m.opacity = if y > 0.06 { 0.9 * (4. * (1. - k)).min(1.) } else { 0. }; }
        }
        for (i, &id) in self.ring.iter().enumerate() {
            let k = (t / 3.2 + i as f32 / 3.).rem_euclid(1.); s[id].scale = Vec3::splat(1. + 2.6 * k);
            if let Some(m) = s[id].material_mut() { m.opacity = 0.55 * (PI * (k * 1.2).min(1.)).sin() * (1. - k); }
        }
        for (i, &id) in self.strimma.iter().enumerate() { if let Some(m) = s[id].material_mut() { m.opacity = 0.17 + 0.06 * (t * 0.35 + 2. * i as f32).sin(); } }
        for &(id, i) in &self.vaxt { s[id].rotation = Quat::from_rotation_z(0.014 * (t * 0.9 + i * 1.3).sin()); }
        // långhalsen: halsen vajar, nickar, svansen gungar, han andas och blinkar (dalen.js LANG.ror)
        let (w, h) = (1.3 * 1.2, 1.3);
        let (hals, nick, sv, and) = (0.05 * (t * 0.7).sin() + 0.02 * (t * 0.31 + 1.).sin(), 0.018 * (t * 1.4 + 0.6).sin(), 0.035 * (t * 0.9 + 2.).sin(), 0.006 * (t * 1.1).sin());
        if let Some(m) = s[self.lang].mesh_mut() {
            let mut g = (*m.geometry).clone();
            for (p, p0) in g.positions.iter_mut().zip(&self.lang_p0) {
                let (u, v) = (p0.x / w + 0.5, p0.y / h); let k = mj((v - 0.42) / 0.6) * mj((u - 0.52) / 0.12); let sk = mj((0.3 - u) / 0.3); let hu = mj((u - 0.74) / 0.16) * mj((v - 0.72) / 0.15);
                *p = vec3(p0.x + hals * k, p0.y + nick * hu + sv * sk + and * mj((v - 0.2) / 0.3) * (1. - k), 0.);
            }
            g.update_bounds(); m.geometry = Arc::new(g);
            m.material.map = Some(self.lang_bild[(t.rem_euclid(4.7) > 4.5) as usize].clone());
        }
    }
}
