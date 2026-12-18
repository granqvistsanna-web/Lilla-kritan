//! Uppslaget ur data/bok.glb + data/uppslag.json (exportera.mjs): scenen med korten, pärmen och molnen,
//! och det glTF tappar ur three.js lagat på ett ställe (receiveShadow, matt papper, skuggfläckarna, urklippens skuggor).
use fframes::three_d::*;

pub struct Nod { pub id: NodeId, pub flik: Option<NodeId> }

pub struct Uppslag {
    pub scen: Scene,
    /// bokens noder i scenen (find för namn som inte står i uppslag.json, som flikarna)
    pub bok: ModelInstance,
    /// uppslag.json som den är (kort, moln, slutet …)
    pub json: serde_json::Value,
    pub noder: Vec<(String, Nod)>,
    /// molnen: nod, x, fas (svajar sakta i x)
    pub moln: Vec<(NodeId, f64, f64)>,
    pub parmen: NodeId,
}

impl Uppslag {
    /// `data` är avsnittets data-mapp. DOLJ=namn,namn (eller förälder/barn) döljer noder vid felsökning.
    pub fn las(data: &str) -> Self {
        let json: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{data}/uppslag.json")).expect("data/uppslag.json")).unwrap();
        let glb = std::fs::read(format!("{data}/bok.glb")).expect("data/bok.glb (node produktion/fframes-bok/exportera.mjs avsnitt/NNN-…)");
        let modell = Model::from_gltf(&glb).expect("bok.glb");
        let mut scen = Scene::new();
        let bok = modell.add_to(&mut scen, None);
        let hitta = |scen: &Scene, n: &str| bok.find(scen, n).unwrap_or_else(|| panic!("saknas i bok.glb: {n}"));
        let noder = json["kort"].as_array().unwrap().iter().map(|k| { let n = k["namn"].as_str().unwrap();
            (n.to_string(), Nod { id: hitta(&scen, n), flik: k["flik"].as_str().map(|f| hitta(&scen, f)) }) }).collect();
        let moln = json["moln"].as_array().unwrap().iter().map(|m| (hitta(&scen, m["namn"].as_str().unwrap()), m["x"].as_f64().unwrap(), m["i"].as_f64().unwrap())).collect();
        let parmen = hitta(&scen, "parmen");
        if let Ok(dolj) = std::env::var("DOLJ") {
            let mut ids: Vec<NodeId> = scen.nodes().filter(|(_, n)| n.name.as_deref().is_some_and(|x| dolj.split(',').any(|d| d == x))).map(|(id, _)| id).collect();
            for d in dolj.split(',').filter_map(|d| d.split_once('/')) {   // förälder/barn: bara barnet
                if let Some(f) = bok.find(&scen, d.0) { for b in scen.descendants(f) { if scen[b].name.as_deref() == Some(d.1) { ids.push(b); } } }
            }
            for id in ids { scen[id].visible = false; }
        }
        // kort som inte tar skugga i three.js (uppslaget.js receiveShadow = false: kullarna, träden, granarna, buskarna)
        for k in json["kort"].as_array().unwrap().iter().filter(|k| k["skugga"] == false) {
            let id = hitta(&scen, k["namn"].as_str().unwrap());
            let ids: Vec<NodeId> = std::iter::once(id).chain(scen.descendants(id)).collect();
            for i in ids { if let Some(m) = scen[i].mesh_mut() { m.receive_shadow = false; } }
        }
        // skuggfläckarna skriver inget djup, allt papper är matt (GLTFExporter skriver Lambert som metall 0,5)
        let flackar: Vec<NodeId> = scen.nodes().filter(|(_, n)| n.as_mesh().is_some_and(|m| m.material.transparent && m.material.shading == Shading::Unlit)).map(|(id, _)| id).collect();
        for id in flackar { if let Some(m) = scen[id].material_mut() { m.depth_write = false; } }
        let alla: Vec<NodeId> = scen.nodes().filter(|(_, n)| n.as_mesh().is_some_and(|m| m.material.shading == Shading::Standard)).map(|(id, _)| id).collect();
        for id in alla { if let Some(m) = scen[id].material_mut() { m.metalness = 0.; m.roughness = 1.; } }
        // urklippta kort kastar skugga genom sina skuggkroppar (export.js); bara DoubleSide-kort (fågeln) kastar genom alfa (vendor-lappen, skuggpasset)
        let urklipp: Vec<NodeId> = scen.nodes().filter(|(_, n)| n.as_mesh().is_some_and(|m| m.material.transparent)).map(|(id, _)| id).collect();
        for id in urklipp { if let Some(m) = scen[id].mesh_mut() { m.cast_shadow = false; } }
        Uppslag { scen, bok, json, noder, moln, parmen }
    }

    pub fn hitta(&self, n: &str) -> NodeId { self.bok.find(&self.scen, n).unwrap_or_else(|| panic!("saknas i bok.glb: {n}")) }
    pub fn nod(&self, n: &str) -> &Nod { &self.noder.iter().find(|(m, _)| m == n).unwrap().1 }
}

/// molnen svajar sakta (uppslag.js)
pub fn moln(s: &mut Scene, moln: &[(NodeId, f64, f64)], t: f64) {
    for &(id, x, i) in moln { s[id].position.x = (x + 0.025 * (t * 0.06 + i * 2.).sin()) as f32; }
}
