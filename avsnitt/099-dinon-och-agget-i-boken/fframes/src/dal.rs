//! Dinodalen som lever: dalen.js lev(t) i Rust. Scenen ur data/scen.glb är exporterad vid t = 0, så varje del har lev(0) i sig;
//! grundläget räknas tillbaka ur det (x0 = x − svängen vid 0). Talen är dalen.js.
use fframes::three_d::*;
use kritan::varld::{Maskad, Varld};
use std::f32::consts::PI;
use std::sync::Arc;

const FX: f32 = 0.3; // vattenfallets mitt (dalen.js FX)

pub struct Dal {
    an: An,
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
    /// v5: busken som prasslar innan lila dinon kikar fram (växten närmast tider::BUSKE, så att en ny export inte byter den)
    buske: NodeId,
    flyg: Vec<(NodeId, Vec3)>,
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
        let buske = vaxt.iter().map(|&(id, _)| id).min_by(|&a, &b| { let d = |id: NodeId| { let p = v.scen[id].position; (p.x - crate::tider::BUSKE[0] as f32).hypot(p.z - crate::tider::BUSKE[1] as f32) }; d(a).total_cmp(&d(b)) }).expect("växterna");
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
        // v2: solens strimmor fick en hård kant i introt (bilden låg upp och ner, starkast i ena änden) och låg framför titeln
        // (Sanna: "light in intro looks clipped and overlap text"). Ny mjuk strimma som tonas ut i båda ändar och åt sidorna, bakom titeln.
        let strimma = alla(v, "strimma");
        { let (w, h) = (64u32, 256u32); let mut px = Vec::with_capacity((w * h * 4) as usize);
          for y in 0..h { for x in 0..w { let u = (x as f32 + 0.5) / w as f32 * 2. - 1.; let q = (y as f32 + 0.5) / h as f32;
              let a = (1. - u * u).max(0.).powf(1.5) * (std::f32::consts::PI * q).sin().powf(1.6);
              px.extend_from_slice(&[255, 255, 255, (a * 200.) as u8]); } }
          let tex = std::sync::Arc::new(Texture::from_rgba8(w, h, &px, true));
          for &id in &strimma { v.scen[id].position.z -= 0.6; if let Some(m) = v.scen[id].material_mut() { m.map = Some(tex.clone()); } } }
        Dal { an: An::ny(v, data), strimmor: v.maskad(data, "fallet strimmor"), skum_fall: v.maskad(data, "fallet skum"), sjon: v.hitta("sjön"),
            flyg: alla(v, "flyg").into_iter().map(|id| (id, v.scen[id].position)).collect(), moln, puff, skum, stank: alla(v, "stank"), ring: alla(v, "ring"), dimma, strimma, vaxt, buske, lang, lang_pos: v.scen[lang].position, lang_p0, lang_bild: [oppen, blund], sida }
    }

    /// v2: långhalsen går (dx åt höger, dy gungar), och syns inte när hon gått ut ur dalen
    pub fn ga(&self, s: &mut Scene, dx: f64, dy: f64, syns: bool) {
        s[self.lang].position = self.lang_pos + vec3(dx as f32, dy as f32, 0.); s[self.lang].visible = syns;
    }

    /// v2: växterna darrar till när mammas steg dunsar (d: stöten, -1–1), ovanpå sitt vanliga gungande
    pub fn darra(&self, s: &mut Scene, t: f32, d: f32) {
        for &(id, i) in &self.vaxt { s[id].rotation = Quat::from_rotation_z(0.014 * (t * 0.9 + i * 1.3).sin() + 0.03 * d * (1. + 0.3 * (i * 2.1).sin())); }
    }

    /// Flygödlorna (flyg 3i kroppen, 3i + 1 och 3i + 2 vingarna): pass = (tid in i passet, var de tre är när det börjar). De glider sakta åt höger
    /// och vingarna slår långsamt (höjden skalas kring vridpunkten). Utan pass syns de inte.
    /// v5: busken prasslar (a = vinkeln ur tider::prassel): vickar snabbt runt foten och darrar lite i bredd
    pub fn prassla(&self, s: &mut Scene, a: f32) {
        let n = &mut s[self.buske]; n.rotation = n.rotation * Quat::from_rotation_z(a); n.scale = vec3(1. + 0.5 * a.abs(), 1. - 0.25 * a.abs(), 1.);
    }
    /// v6 (Sanna: "only one flying dino"): bara flygödla ETT syns, de andra två är borta hela filmen
    pub fn flyg(&self, s: &mut Scene, t: f32, pass: Option<(f32, [f32; 3])>) {
        const ETT: usize = 0;
        for (n, &(id, p)) in self.flyg.iter().enumerate() { let i = n / 3; s[id].visible = pass.is_some() && i == ETT; let Some((e, x)) = pass else { continue };
            s[id].position = vec3(x[i] + [0.10, 0.07, 0.06][i] * e, p.y + 0.03 * (t * 0.5 + 2. * i as f32).sin(), p.z);
            if n % 3 > 0 { s[id].scale = vec3(1., 0.72 + 0.28 * (t * 2.4 + 1.7 * i as f32).sin(), 1.); } }
    }

    pub fn lev(&self, s: &mut Scene, t: f32) {
        self.an.satt(s, t);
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

/// v2: ån uppe på berget, ritad här i stället för den upprepade vågbilden (32 × 8 gånger, med vågbågarna upp och ner):
/// sjöns turkos, mörkare bakåt och ljusare mot fallets kant, mjuka ljusa strimmor som glider ner mot fallet och några
/// glittrande prickar (Sanna: "polish water above waterfall"). Samma mask som förut, mjukad lite i kanten.
pub struct An { nod: NodeId, mask: Vec<f32>, w: u32, h: u32, ruta: [u32; 4] }

impl An {
    fn ny(v: &Varld, data: &str) -> Self {
        let j = &v.json["maskade"]["ån"];
        let m = Varld::bild(data, j["mask"].as_str().unwrap());
        let (w, h) = (m.width(), m.height());
        let rå: Vec<f32> = m.pixels().map(|p| p[1] as f32 * p[3] as f32 / 65025.).collect();
        // mjuk kant: medel över 5 × 5
        let mut mask = vec![0f32; rå.len()];
        let (mut x0, mut y0, mut x1, mut y1) = (w, h, 0, 0);
        for y in 0..h { for x in 0..w { let i = (y * w + x) as usize; if rå[i] > 0. { x0 = x0.min(x); y0 = y0.min(y); x1 = x1.max(x); y1 = y1.max(y); } } }
        let (x0, y0, x1, y1) = (x0.saturating_sub(3), y0.saturating_sub(3), (x1 + 3).min(w - 1), (y1 + 3).min(h - 1));
        for y in y0..=y1 { for x in x0..=x1 { let mut a = 0.; let mut n = 0.;
            for dy in -2i32..=2 { for dx in -2i32..=2 { let (xx, yy) = (x as i32 + dx, y as i32 + dy); if xx >= 0 && yy >= 0 && (xx as u32) < w && (yy as u32) < h { a += rå[(yy as u32 * w + xx as u32) as usize]; n += 1.; } } }
            mask[(y * w + x) as usize] = (a / n).min(rå[(y * w + x) as usize] + 0.5).min(1.); } }
        An { nod: v.hitta("ån"), mask, w, h, ruta: [x0, y0, x1, y1] }
    }

    fn satt(&self, s: &mut Scene, t: f32) {
        let [x0, y0, x1, y1] = self.ruta;
        let mut ut = vec![0u8; (self.w * self.h * 4) as usize];
        let hash = |a: f32, b: f32| ((a * 127.1 + b * 311.7).sin() * 43758.545).rem_euclid(1.);
        for y in y0..=y1 { for x in x0..=x1 {
            let a = self.mask[(y * self.w + x) as usize]; if a <= 0.01 { continue; }
            let v = (y - y0) as f32 / (y1 - y0).max(1) as f32;   // 0 bak, 1 vid fallets kant
            let (xf, yf) = (x as f32, y as f32);
            // grundfärgen: sjöns turkos, ljusare mot kanten
            let mut c = [lerp_f(58., 92., v), lerp_f(176., 200., v), lerp_f(202., 218., v)];   // landskap: sjöns turkos hela vägen (förut ljusblå mot kanten)
            // strimmor som glider ner mot fallet (fart ökar mot kanten)
            let fy = yf - t * (14. + 22. * v);
            let st = ((xf * 0.33 + 1.6 * (fy * 0.045).sin()).sin() * 0.5 + 0.5).powf(6.) * (0.5 + 0.5 * (fy * 0.11 + xf * 0.05).sin());
            let k = 0.35 * st;
            for i in 0..3 { c[i] = c[i] + (255. - c[i]) * k; }
            // mot kanten blir vattnet skum, så att det går mjukt över i fallets vita kant
            let sk = ((v - 0.72) / 0.28).clamp(0., 1.); let sk = sk * sk * (3. - 2. * sk) * 0.65;
            for i in 0..3 { c[i] = c[i] + ([232., 247., 250.][i] - c[i]) * sk; }
            // glitter: några prickar per ruta som tänds och släcks
            let (cx, cy) = ((xf / 9.).floor(), ((yf - t * 10.) / 9.).floor());
            if hash(cx, cy) > 0.86 { let (px, py) = (cx * 9. + 4.5, cy * 9. + 4.5 + t * 10.); let d = ((xf - px).powi(2) + (yf - py).powi(2)).sqrt();
                let g = (1. - d / 1.8).max(0.) * (0.5 + 0.5 * (t * 3. + hash(cy, cx) * 6.3).sin()).powf(3.);
                for i in 0..3 { c[i] = c[i] + (255. - c[i]) * g; } }
            let i = ((self.h - 1 - y) * self.w + x) as usize;   // GLB:ns kort läser bilden med v uppåt
            ut[i * 4] = c[0] as u8; ut[i * 4 + 1] = c[1] as u8; ut[i * 4 + 2] = c[2] as u8; ut[i * 4 + 3] = (a * 255.) as u8;
        } }
        let tx = Arc::new(Texture::from_rgba8(self.w, self.h, &ut, true));
        if let Some(m) = s[self.nod].material_mut() { m.map = Some(tx); }
    }
}
fn lerp_f(a: f32, b: f32, k: f32) -> f32 { a + (b - a) * k }
