// trollsländan i 3D (Sanna 20/12: "we should make trollslända in 3d too"), modellen i ../../../../produktion/sculta/da1-trollslanda.
// Samma bana och tider som den platta (trollslanda(t)), vänd dit den flyger, lutad längs flykten, vingarna fladdrar med
// rörelseoskärpa (tre kopior ur samma slag, lite efter varandra). TROLL2D=1 ger tillbaka den platta bilden.

fn troll2d() -> bool { std::env::var_os("TROLL2D").is_some() }

/// modellens storlek i världen (0,65 m lång; den platta var 0,6 m bred)
const TROLL_SKALA: f32 = 0.95;
/// vingslagen: varv per sekund, utslag (rad), och kopiornas fördröjning (s) och opacitet
const TROLL_SLAG: f64 = 7.3;
const TROLL_UTSLAG: f64 = 0.5;
const TROLL_KOPIOR: [(f64, f32); 3] = [(0., 0.5), (0.014, 0.25), (0.028, 0.14)];

struct Troll3d {
    rot: NodeId,
    /// ögonen (vitorna, pupillerna, glansen och deras kontur) kring ögonens höjd, plattas till när den blinkar
    ogon: NodeId,
    /// kroppen (kropp, ögon, mun): olyst färg, vit i masken, ljus i sakmasken, svart i ID-bilden
    kropp: Vec<NodeId>,
    /// vingarnas leder: nod, sida (+1/−1 i x), bakvinge, kopia
    leder: Vec<(NodeId, f32, bool, usize)>,
    /// vingarnas meshar och opacitet
    vingar: Vec<(NodeId, f32)>,
}

impl Troll3d {
    /// lägger trollsländan i scenen (dold); konturskalen läggs i skal
    fn ny(sc: &mut Scene, korn: &std::sync::Arc<Texture>, skal: &mut Vec<NodeId>) -> Self {
        let model = Model::from_gltf(include_bytes!("../../../../produktion/sculta/da1-trollslanda/trollslanda.glb")).expect("trollslända");
        let rigg: Value = serde_json::from_str(include_str!("../../../../produktion/sculta/da1-trollslanda/rigg.json")).expect("rigg.json");
        let mut tmp = Scene::new();
        let inst = model.add_to(&mut tmp, None);
        let rot = sc.add(Node::group());
        sc[rot].visible = false;
        sc[rot].scale = Vec3::splat(TROLL_SKALA);
        let (mut kropp, mut leder, mut vingar) = (vec![], vec![], vec![]);
        // ögonens mitt i höjd (Sculta z 0,03 = glTF y)
        let ogon = sc.add_to(rot, Node::group());
        sc[ogon].position = vec3(0., 0.03, 0.);
        let mut led: HashMap<(String, usize), NodeId> = HashMap::new();
        for i in 0..inst.len {
            let g = NodeId(inst.offset + i);
            let Some(namn) = tmp[g].name.as_deref().map(str::to_string) else { continue };
            let Some(m) = tmp[g].as_mesh() else { continue };
            // GLB-dedup: delad mesh med nodens transform, så formen bakas i världen (glTF, y upp, huvudet mot +z)
            let geo = (*m.geometry).clone().transform(tmp.world_matrix(g));
            let c = m.material.color;
            if !namn.starts_with("vinge") {
                let oga = matches!(namn.as_str(), "ogon" | "pupiller" | "glans");
                let (far, geo) = if oga { (ogon, geo.translate(0., -0.03, 0.)) } else { (rot, geo) };
                let mut mat = Material::unlit(c);
                if namn == "kropp" { mat.map = Some(korn.clone()); }
                let mut n = Node::mesh(geo.clone(), mat);
                if let Some(x) = n.mesh_mut() { x.cast_shadow = false; x.receive_shadow = false; }
                let id = sc.add_to(far, n);
                kropp.push(id);
                if namn == "kropp" || namn == "ogon" {
                    let mut sk = Node::mesh(skal_tjock(&geo, 0.009), Material::unlit(ljusare(0x2C5A86, 0.22)).side(Side::Back));
                    if let Some(x) = sk.mesh_mut() { x.cast_shadow = false; x.receive_shadow = false; }
                    skal.push(sc.add_to(far, sk));
                }
                continue;
            }
            // vingarna: en led per vinge och kopia vid vridpunkten (rigg.json, Sculta (x, y, z) = glTF (x, z, −y))
            let bas = namn[..8].to_string();
            let v = &rigg["vridpunkter"][&bas];
            let vp = vec3(v[0].as_f64().unwrap() as f32, v[2].as_f64().unwrap() as f32, -v[1].as_f64().unwrap() as f32);
            let geo = geo.translate(-vp.x, -vp.y, -vp.z);
            let adra = namn.ends_with("adror");
            for (k, &(_, op)) in TROLL_KOPIOR.iter().enumerate() {
                // ådrorna bara på den skarpa vingen, i oskärpan syns de inte
                if adra && k > 0 { continue; }
                let l = *led.entry((bas.clone(), k)).or_insert_with(|| {
                    let l = sc.add_to(rot, Node::group());
                    sc[l].position = vp;
                    leder.push((l, vp.x.signum(), bas.ends_with('b'), k));
                    l
                });
                let op = if adra { 0.6 } else { op };
                let mut mat = Material::unlit(c).transparent().side(Side::Double);
                mat.opacity = op; mat.depth_write = false;
                let mut n = Node::mesh(geo.clone(), mat);
                if let Some(x) = n.mesh_mut() { x.cast_shadow = false; x.receive_shadow = false; }
                vingar.push((sc.add_to(l, n), op));
            }
        }
        Troll3d { rot, ogon, kropp, leder, vingar }
    }

    /// maskerna (kopior av färgscenen): kroppen som sakerna, vingarna genomskinligt vita och borta ur ID-bilden (ansikten syns genom dem)
    fn masker(&self, mask: &mut Scene, smask: &mut Scene, id: &mut Scene) {
        for &m in &self.kropp {
            if let Some(x) = mask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); }
            if let Some(x) = smask[m].mesh_mut() { x.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); }
            if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(0)); }
        }
        for &(m, op) in &self.vingar {
            let vit = || { let mut x = Material::unlit(Rgb::WHITE).transparent().side(Side::Double); x.opacity = op; x.depth_write = false; x };
            if let Some(x) = mask[m].mesh_mut() { x.material = vit(); }
            if let Some(x) = smask[m].mesh_mut() { x.material = vit(); }
            id[m].visible = false;
        }
    }
}

impl Prov {
    /// trollsländan vid t: plats ur trollslanda(t), vänd mot flykten (står den still: åt det håll den tittar), lutad längs flykten
    fn posera_troll(&self, sc: &mut Scene, t: f64) {
        let Some(tr) = &self.troll3d else { return };
        let Some((p, _, op)) = self.trollslanda(t) else { sc[tr.rot].visible = false; return };
        sc[tr.rot].visible = op > 0.01;
        let pos = |u: f64| self.trollslanda(u).map_or(p, |x| x.0);
        let v = (pos(t + 0.25) - pos(t - 0.25)) / 0.5;
        // kameran: den platta ritades alltid ovanpå dinon, så trollsländan flyttas en bit mot kameran längs synlinjen och
        // skalas ner lika mycket (samma plats och storlek i bild), då hamnar den framför dinon i alla vyer
        let (kam, kd) = (self.kam_pos(t), self.kamera(t).1);
        let till = kam - p;
        let fram = (0.5f32).min(0.35 * till.length());
        let pk = p + till.normalize() * fram;
        let krymp = 1. - fram / till.length();
        // står den still tittar den åt höger eller vänster i bild som den platta (mjukt över 0,8 s), lite mot kameran
        let sida = (-4..=4).map(|k| match self.trollslanda(t + k as f64 * 0.1) { Some((_, true, _)) => 1., Some(_) => -1., None => 0. }).sum::<f32>() / 9.;
        let hoger = vec3(kd.z, 0., -kd.x).normalize_or_zero() * -1.;
        // nära dinon vänder den sig mot nosen (Sanna 21/12), så att stjärten pekar bort från dinon och inte in i halsen
        let fd = &self.figurer[DINO];
        let mot_dino = fd.vag.pos(t) + Quat::from_rotation_y(self.visad_yaw(DINO, t) as f32) * fd.huvud - p;
        let nara = (1. - mjuk((vec3(mot_dino.x, 0., mot_dino.z).length() as f64 - 0.8) / 0.6)) as f32;
        let f0 = (hoger * sida - vec3(kd.x, 0., kd.z).normalize_or_zero() * 0.4).lerp(vec3(mot_dino.x, 0., mot_dino.z).normalize_or_zero(), nara);
        let h = vec3(v.x, 0., v.z) * 0.5 + f0 * 0.6;
        let yaw = h.x.atan2(h.z);
        let fart = (v.x * v.x + v.z * v.z).sqrt();
        let pitch = v.y.atan2(fart + 0.6).clamp(-0.6, 0.6);
        let roll = 0.07 * (t * 2.7).sin() as f32;
        sc[tr.rot].position = pk;
        sc[tr.rot].rotation = Quat::from_rotation_y(yaw) * Quat::from_rotation_x(-pitch) * Quat::from_rotation_z(roll);
        sc[tr.rot].scale = Vec3::splat(TROLL_SKALA * krymp * op.powf(0.6) as f32);
        // blinkar ungefär var tredje sekund (0,16 s), ögonen plattas till ett streck och öppnas igen
        let b = (t / 3.1 + 0.37 * (t / 3.1).floor().sin()).fract() * 3.1;
        let blink = if b < 0.16 { (b / 0.16 * PI).sin() } else { 0. };
        sc[tr.ogon].scale = vec3(1., (1. - 0.9 * blink) as f32, 1.);
        for &(l, s, bak, k) in &tr.leder {
            let u = t - TROLL_KOPIOR[k].0;
            let a = 0.12 + TROLL_UTSLAG * (TAU * TROLL_SLAG * u + if bak { PI * 0.8 } else { 0. }).sin();
            sc[l].rotation = Quat::from_rotation_z(s * a as f32);
        }
    }
}
