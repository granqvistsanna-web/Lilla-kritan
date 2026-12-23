//! En hel three.js-scen ur data/scen.glb + data/scen.json (exportera-scen.mjs): världar utan bok, som 099:s dinodal.
//! Samma lagningar som `uppslag` (matt papper, skuggfläckarna, urklippens skuggor), de dolda noderna döljs och ljusen läggs till
//! med three.js ljuset() mått (skuggkameran ±2,6, 4096 px).
use crate::ljus::hex;
use fframes::three_d::*;
use std::sync::Arc;

pub struct Varld {
    pub scen: Scene,
    pub modell: ModelInstance,
    pub json: serde_json::Value,
}

impl Varld {
    pub fn las(data: &str) -> Self {
        let json: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{data}/scen.json")).expect("data/scen.json")).unwrap();
        let glb = std::fs::read(format!("{data}/scen.glb")).expect("data/scen.glb (node produktion/fframes-bok/exportera-scen.mjs <scenmapp> <data>)");
        let mut scen = Scene::new();
        let modell = Model::from_gltf(&glb).expect("scen.glb").add_to(&mut scen, None);
        let alla = |scen: &Scene, f: &dyn Fn(&Mesh) -> bool| -> Vec<NodeId> { scen.nodes().filter(|(_, n)| n.as_mesh().is_some_and(f)).map(|(id, _)| id).collect() };
        for id in alla(&scen, &|m| m.material.transparent && m.material.shading == Shading::Unlit) { if let Some(m) = scen[id].material_mut() { m.depth_write = false; } }
        for id in alla(&scen, &|m| m.material.shading == Shading::Standard) { if let Some(m) = scen[id].material_mut() { m.metalness = 0.; m.roughness = 1.; } }
        for id in alla(&scen, &|m| m.material.transparent) { if let Some(m) = scen[id].mesh_mut() { m.cast_shadow = false; } }
        for n in json["dolda"].as_array().into_iter().flatten().filter_map(|n| n.as_str()) { if let Some(id) = modell.find(&scen, n) { scen[id].visible = false; } }
        for l in json["ljus"].as_array().into_iter().flatten() {
            let (farg, styrka) = (hex(l["farg"].as_str().unwrap()), l["styrka"].as_f64().unwrap() as f32);
            match l["typ"].as_str() {
                Some("HemisphereLight") => { scen.add(Node::light(Light::hemisphere(farg, hex(l["mark"].as_str().unwrap()), styrka))); }
                Some("DirectionalLight") => {
                    let f = &l["fran"]; let fran = vec3(f[0].as_f64().unwrap() as f32, f[1].as_f64().unwrap() as f32, f[2].as_f64().unwrap() as f32);
                    let mut ljus = Light::directional(farg, styrka, fran);
                    if l["skugga"] == true { ljus = ljus.with_shadow(Shadow { map_size: 4096, softness: 8.0, bias: 1.5,
                        bounds: Some(Aabb::from_points([vec3(-2.6, -0.1, -2.6), vec3(2.6, 2.0, 2.6)])), ..Default::default() }); }
                    scen.add(Node::light(ljus));
                }
                _ => {}
            }
        }
        Varld { scen, modell, json }
    }
    /// titeln på ett annat språk: läser {mapp}/scen.glb (bara titelns bokstäver, exportera-scen.mjs), gömmer den svenska och ger de nya grupperna
    pub fn byt_titel(&mut self, mapp: &str, namn: &[&str]) -> Vec<NodeId> {
        let glb = std::fs::read(format!("{mapp}/scen.glb")).unwrap_or_else(|_| panic!("{mapp}/scen.glb"));
        let ny = Model::from_gltf(&glb).expect("titelns scen.glb").add_to(&mut self.scen, None);
        namn.iter().map(|n| { let gammal = self.hitta(n); self.scen[gammal].visible = false; ny.find(&self.scen, n).unwrap_or_else(|| panic!("{n} saknas i {mapp}")) }).collect()
    }
    /// en bild ur data/ (scen.json: maskade, extra)
    pub fn bild(data: &str, fil: &str) -> image::RgbaImage { image::open(format!("{data}/{fil}")).unwrap_or_else(|e| panic!("{data}/{fil}: {e}")).to_rgba8() }
    /// de maskade (alphaMap i three.js), redo att ritas om med en ny förskjutning
    pub fn maskad(&self, data: &str, namn: &str) -> Maskad {
        let j = &self.json["maskade"][namn]; let f = |v: &serde_json::Value, i: usize| v[i].as_f64().unwrap() as f32;
        let mask = Self::bild(data, j["mask"].as_str().unwrap());
        Maskad { nod: self.hitta(namn), karta: Self::bild(data, j["karta"].as_str().unwrap()),
            mask: mask.pixels().map(|p| (p[1] as u16 * p[3] as u16 / 255) as u8).collect(), w: mask.width(), h: mask.height(),
            repeat: [f(&j["repeat"], 0), f(&j["repeat"], 1)], offset: [f(&j["offset"], 0), f(&j["offset"], 1)] }
    }
    pub fn hitta(&self, n: &str) -> NodeId { self.modell.find(&self.scen, n).unwrap_or_else(|| panic!("saknas i scen.glb: {n}")) }
    pub fn finns(&self, n: &str) -> Option<NodeId> { self.modell.find(&self.scen, n) }
}

/// En karta som klipps av en mask (three.js alphaMap): kartan upprepas och förskjuts som i three.js (uv · repeat + offset,
/// RepeatWrapping), i maskens upplösning, och blir nodens nya karta. Vattnet som glider ritas om så varje bildruta.
pub struct Maskad { pub nod: NodeId, karta: image::RgbaImage, mask: Vec<u8>, w: u32, h: u32, pub repeat: [f32; 2], pub offset: [f32; 2] }

impl Maskad {
    pub fn satt(&self, s: &mut Scene, offset: [f32; 2]) {
        let (tw, th) = (self.karta.width() as f32, self.karta.height() as f32);
        let mut ut = vec![0u8; (self.w * self.h * 4) as usize];
        for y in 0..self.h {
            let v = 1. - (y as f32 + 0.5) / self.h as f32; let ty = (1. - (v * self.repeat[1] + offset[1]).rem_euclid(1.)) * th - 0.5;
            for x in 0..self.w {
                let i = (y * self.w + x) as usize; let a = self.mask[i]; if a == 0 { continue; }
                let i = ((self.h - 1 - y) * self.w + x) as usize;   // GLB:ns kort läser bilden med v uppåt: raderna vända (som dal.rs vänder PNG:erna)
                let u = (x as f32 + 0.5) / self.w as f32; let tx = (u * self.repeat[0] + offset[0]).rem_euclid(1.) * tw - 0.5;
                let p = bilinjar(&self.karta, tx, ty);
                ut[i * 4..i * 4 + 3].copy_from_slice(&p[..3]); ut[i * 4 + 3] = (p[3] as u16 * a as u16 / 255) as u8;
            }
        }
        let t = Arc::new(Texture::from_rgba8(self.w, self.h, &ut, true));
        if let Some(m) = s[self.nod].material_mut() { m.map = Some(t); }
    }
}

/// bilinjär punkt ur en bild som upprepas
fn bilinjar(b: &image::RgbaImage, x: f32, y: f32) -> [u8; 4] {
    let (w, h) = (b.width() as i64, b.height() as i64); let (x0, y0) = (x.floor(), y.floor()); let (fx, fy) = (x - x0, y - y0);
    let px = |x: i64, y: i64| b.get_pixel(x.rem_euclid(w) as u32, y.rem_euclid(h) as u32).0;
    let (a, b_, c, d) = (px(x0 as i64, y0 as i64), px(x0 as i64 + 1, y0 as i64), px(x0 as i64, y0 as i64 + 1), px(x0 as i64 + 1, y0 as i64 + 1));
    let mut ut = [0u8; 4];
    for k in 0..4 { ut[k] = ((a[k] as f32 * (1. - fx) + b_[k] as f32 * fx) * (1. - fy) + (c[k] as f32 * (1. - fx) + d[k] as f32 * fx) * fy).round() as u8; }
    ut
}
