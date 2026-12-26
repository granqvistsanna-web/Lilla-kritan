//! 077 Leoparden mjölkar kon, uppspelad i fframes: three.js-scenen har räknat varje bildrutas läge (produktion/fframes-bok/exportera-lagen.mjs,
//! data/), och här ritas de. Inga rörelser, tider eller kameror finns i Rust: ändra i scener/boken/ och exportera om.
use crate::svg::{Bild, tolka};
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use kritan::bild::{self, HEIGHT, WIDTH};
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use serde_json::Value;
use std::collections::{HashMap, HashSet};
use std::sync::{Arc, OnceLock};

const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
/// oskärpan mot three.js BokehPass (bäst av 1–1,6 i jamfor.py, 12 bilder i prov6/)
const SUDD: f32 = 1.35;

pub fn ljudmapp(l: &[Ljud]) -> std::path::PathBuf { ljud::ljudmapp(l, ROT, "bok077") }

/// något som ändras i vissa bildrutor: (ruta, värde), i ordning
type Spar<T> = Vec<(u32, T)>;
fn vid<T>(s: &Spar<T>, f: u32) -> Option<&T> { let i = s.partition_point(|x| x.0 <= f); (i > 0).then(|| &s[i - 1].1) }

struct Lage { geo: usize, mat: usize, opacitet: f32, kastar: bool, tar: bool, pos: Vec3, rot: Quat, skala: Vec3 }
struct Yta { mat: Material, map: Option<usize>, emap: Option<usize>, tonas: bool }
enum Tex { Bild(String), Svg { text: String, w: u32, h: u32 } }

/// en del av filmen (exporten går i flera webbläsare samtidigt), med egna nummer på noder, ytor och texturer
struct Del { n0: u32, n1: u32, noder: Vec<Spar<Option<Lage>>>, geo: Vec<Arc<Geometry>>, ytor: Vec<Yta>, tex: Vec<Spar<Tex>>, ov: Spar<String>, iris: Spar<String>, kam: Spar<[f32; 10]> }

struct Fil { rgba: image::RgbaImage, storlek: [u32; 2], bild: OnceLock<Bild>, tex: OnceLock<Arc<Texture>> }

pub struct Boken { pub ljud: Vec<Ljud>, langd: f32, bas: Scene, delar: Vec<Del>, filer: HashMap<String, Fil>, renderer: Renderer }

fn tal(v: &Value) -> f32 { v.as_f64().unwrap_or(0.) as f32 }
fn farg(v: &Value) -> Rgb { Rgb::linear(tal(&v[0]), tal(&v[1]), tal(&v[2])) }

/// three.js Lambert är helt matt, fframes Standard har alltid en svag glans som lägger ett ljust dis: dra bort det som negativ glöd
fn dis(c: Rgb) -> Rgb { let d = 0.008; Rgb::linear(c.r() - d, c.g() - d, c.b() - d) }

impl Del {
    fn las(mapp: &str) -> (Self, Value) {
        let las = |f: &str| std::fs::read(format!("{mapp}/{f}")).unwrap_or_else(|_| panic!("{mapp}/{f}: kör exportera-lagen.mjs"));
        let fast: Value = serde_json::from_slice(&las("fast.json")).unwrap();
        let bin = las("geo.bin");
        let f32s = |o: &Value, n: usize| -> Vec<f32> { let o = o.as_u64().unwrap() as usize; bin[o..o + 4 * n].chunks_exact(4).map(|c| f32::from_le_bytes(c.try_into().unwrap())).collect() };
        let geo = fast["GEO"].as_array().unwrap().iter().map(|g| { let (n, i) = (g["n"].as_u64().unwrap() as usize, g["i"].as_u64().unwrap() as usize);
            let v3 = |o: &Value| f32s(o, 3 * n).chunks_exact(3).map(|c| vec3(c[0], c[1], c[2])).collect::<Vec<_>>();
            let o = g["ix"].as_u64().unwrap() as usize; let ix = bin[o..o + 4 * i].chunks_exact(4).map(|c| u32::from_le_bytes(c.try_into().unwrap())).collect();
            Arc::new(Geometry::new(v3(&g["p"]), v3(&g["nm"]), f32s(&g["uv"], 2 * n).chunks_exact(2).map(|c| Vec2::new(c[0], c[1])).collect(), ix)) }).collect();
        let ytor = fast["MAT"].as_array().unwrap().iter().map(|m| {
            let mut y = if m["typ"] == "MeshBasicMaterial" { Material::unlit(farg(&m["farg"])) } else { Material::standard(farg(&m["farg"])).roughness(1.).metalness(0.).emissive(dis(farg(&m["emissive"])), 1.) };
            y.side = match m["sida"].as_u64() { Some(1) => Side::Back, Some(2) => Side::Double, _ => Side::Front };
            let urklipp = tal(&m["alfa"]) > 0.;   // alphaTest: blandat som skriver djup (vendor/README.md, lapp 1)
            y.transparent = urklipp || m["genom"] == true; y.depth_write = m["djup"] == true;
            let nr = |k: &str| m[k].as_i64().filter(|&n| n >= 0).map(|n| n as usize);
            Yta { mat: y, map: nr("map"), emap: nr("emap"), tonas: !urklipp && m["genom"] == true } }).collect();
        let (n0, n1) = (fast["n0"].as_u64().unwrap() as u32, fast["n1"].as_u64().unwrap() as u32);
        // renderOrder 1 (kontaktskuggor, molnskugga) ritas sist i three.js. fframes sorterar blandade ytor på avståndet till lådans mitt,
        // så de får en lös punkt långt mot kameran (uppåt och framåt), som inte hör till någon triangel
        let ordn: Vec<bool> = fast["NOD"].as_array().unwrap().iter().map(|n| tal(&n["ordn"]) > 0.).collect();
        let mut fram: HashMap<(usize, usize), usize> = HashMap::new();
        let mut d = Del { n0, n1, geo, ytor, noder: (0..fast["NOD"].as_array().unwrap().len()).map(|_| vec![]).collect(), tex: (0..fast["TEX"].as_u64().unwrap()).map(|_| vec![]).collect(), ov: vec![], iris: vec![], kam: vec![] };
        for rad in std::str::from_utf8(&las("lagen.jsonl")).unwrap().lines() {
            let u: Value = serde_json::from_str(rad).unwrap(); let f = u["f"].as_u64().unwrap() as u32;
            let mut k = [0f32; 10]; for (j, v) in u["c"].as_array().unwrap().iter().chain(u["b"].as_array().unwrap()).enumerate() { k[j] = tal(v); } d.kam.push((f, k));
            for l in u["n"].as_array().unwrap() { let g = |j: usize| tal(&l[j]);
                let ny = (l.as_array().unwrap().len() > 1).then(|| Lage { geo: g(1) as usize, mat: g(2) as usize, opacitet: g(3), kastar: g(4) > 0., tar: g(5) > 0., pos: vec3(g(6), g(7), g(8)), rot: Quat::from_xyzw(g(9), g(10), g(11), g(12)).normalize(), skala: vec3(g(13), g(14), g(15)) });
                let nr = g(0) as usize;
                let ny = ny.map(|mut l| { if ordn[nr] { l.geo = *fram.entry((nr, l.geo)).or_insert_with(|| {
                    let g = &d.geo[l.geo]; let lok = l.rot.inverse() * vec3(0., 40., 40.) / l.skala.abs().max(Vec3::splat(0.05));
                    let (mut p, mut n, mut u) = (g.positions.clone(), g.normals.clone(), g.uvs.clone()); p.push(lok); n.push(Vec3::Z); u.push(Vec2::ZERO);
                    d.geo.push(Arc::new(Geometry::new(p, n, u, g.indices.clone()))); d.geo.len() - 1 }); } l });
                d.noder[nr].push((f, ny)); }
            for x in u["x"].as_array().unwrap() { let s = x[1].as_str().unwrap();
                d.tex[tal(&x[0]) as usize].push((f, match s.strip_prefix("bild:") { Some(b) => Tex::Bild(b.into()), None => Tex::Svg { text: s.into(), w: tal(&x[2]) as u32, h: tal(&x[3]) as u32 } })); }
            if let Some(s) = u["ov"].as_str() { d.ov.push((f, s.into())); }
            if let Some(s) = u["ir"].as_str() { d.iris.push((f, s.into())); }
        }
        (d, fast)
    }
}

impl Boken {
    pub fn new() -> Self {
        let data = std::env::var("LK_DATA").unwrap_or_else(|_| concat!(env!("CARGO_MANIFEST_DIR"), "/data").into()); let data = data.as_str();   // LK_DATA: prov/ med några rutor (--rutor)
        let n = (0..).take_while(|i| std::path::Path::new(&format!("{data}/del-{i}")).exists()).count();
        assert!(n > 0, "{data} är tom: kör produktion/fframes-bok/exportera-lagen.mjs");
        let mut alla: Vec<(Del, Value)> = std::thread::scope(|s| { let h: Vec<_> = (0..n).map(|i| s.spawn(move || Del::las(&format!("{data}/del-{i}")))).collect(); h.into_iter().map(|h| h.join().unwrap()).collect() });
        alla.sort_by_key(|d| d.0.n0);
        let fast = alla[0].1.clone(); let delar: Vec<Del> = alla.into_iter().map(|d| d.0).collect();
        let mut namn: Vec<_> = std::fs::read_dir(format!("{data}/bilder")).expect("data/bilder").map(|f| f.unwrap().path()).filter(|p| p.extension().is_some_and(|e| e == "png")).collect(); namn.sort();
        let mut tagna = HashSet::new();
        let bilder: Vec<image::RgbaImage> = std::thread::scope(|s| { let bit = namn.len().div_ceil(8).max(1); let h: Vec<_> = namn.chunks(bit).map(|c| s.spawn(move || c.iter().map(|p| image::open(p).unwrap_or_else(|e| panic!("{p:?}: {e}")).to_rgba8()).collect::<Vec<_>>())).collect(); h.into_iter().flat_map(|h| h.join().unwrap()).collect() });
        let filer = namn.iter().zip(bilder).map(|(p, rgba)| { let (w, h) = rgba.dimensions();
            let storlek = (0u32..).flat_map(|n| (0..=n).map(move |a| [w + a, h + n - a])).find(|m| !tagna.contains(m)).unwrap(); tagna.insert(storlek);
            (p.file_stem().unwrap().to_str().unwrap().to_string(), Fil { rgba, storlek, bild: OnceLock::new(), tex: OnceLock::new() }) }).collect();
        let mut bas = Scene::new(); bas.background = Background::Color(hex(fast["bakgrund"].as_str().unwrap()));
        for l in fast["ljus"].as_array().unwrap() { let (f, styrka) = (hex(l["farg"].as_str().unwrap()), tal(&l["styrka"]));
            if l["typ"] == "HemisphereLight" { bas.add(Node::light(Light::hemisphere(f, hex(l["mark"].as_str().unwrap()), styrka))); }
            if l["typ"] == "DirectionalLight" { let mut s = Light::directional(f, styrka, vec3(tal(&l["fran"][0]), tal(&l["fran"][1]), tal(&l["fran"][2])));   // bias 1,5 (som kritan::varld) lät ytorna skugga sig själva: 20 % av solen borta och fläckar på pärmen
                if l["skugga"] == true { s = s.with_shadow(Shadow { map_size: 4096, softness: 4.0, bias: 12.0, bounds: Some(Aabb::from_points([vec3(-2.6, -0.1, -2.6), vec3(2.6, 2.0, 2.6)])), ..Default::default() }); }
                bas.add(Node::light(s)); } }
        let ljud = ljud::las(&std::fs::read_to_string(format!("{data}/ljud.json")).expect("ljud.json"), ROT);
        Self { ljud, langd: tal(&fast["DURATION"]), bas, delar, filer, renderer: bild::renderer() }
    }

    fn bild(&self, namn: &str) -> Option<&Bild> { let f = self.filer.get(namn)?;
        Some(f.bild.get_or_init(|| { let (w, h) = f.rgba.dimensions(); let [bw, bh] = f.storlek;
            let ut = image::RgbaImage::from_fn(bw, bh, |x, y| *f.rgba.get_pixel(x.min(w - 1), y.min(h - 1)));   // kantens px upprepas i utfyllnaden
            let m = fframes::usvgr::PreloadedImageData::new(namn.to_string(), bw, bh, ut.as_raw());
            Bild { data: fframes::media::ImageData::new_from_raw_data(Arc::new(m), namn.to_string(), fframes::media::ImageMetadata { width: bw, height: bh }), matt: [w as f64, h as f64] } })) }
    fn textur(&self, namn: &str) -> Option<Arc<Texture>> { let f = self.filer.get(namn)?; Some(f.tex.get_or_init(|| Arc::new(Texture::from_rgba8(f.rgba.width(), f.rgba.height(), f.rgba.as_raw(), true))).clone()) }
}
impl Default for Boken { fn default() -> Self { Self::new() } }
impl std::fmt::Debug for Boken { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Boken") } }

impl Video for Boken {
    const FPS: usize = bild::FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.langd) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let f = (frame.seconds() as f64 * bild::FPS as f64).round() as u32;
        let Some(d) = self.delar.iter().find(|d| f < d.n1).or(self.delar.last()) else { return Svgr::empty() };
        let f = f.clamp(d.n0, d.n1 - 1); let hamta = |n: &str| self.bild(n);
        let mut s = self.bas.clone(); let mut ritade: HashMap<usize, Option<Arc<Texture>>> = HashMap::new();
        let mut tex = |nr: usize| ritade.entry(nr).or_insert_with(|| match vid(&d.tex[nr], f)? {
            Tex::Bild(b) => self.textur(b),
            Tex::Svg { text, w, h } => ctx.render_svgr(tolka(text, &hamta), *w, *h).map(|im| Arc::new(Texture::from_image(&im))) }).clone();
        for n in &d.noder { let Some(Some(l)) = vid(n, f) else { continue }; let y = &d.ytor[l.mat];
            let mut m = y.mat.clone(); m.opacity = l.opacitet; if y.tonas && l.opacitet < 0.999 { m.depth_write = false; }   // bladet som tonas bort är blandat, inte ett urklipp med gräns 0,5
            if y.map.is_some() { m.map = y.map.and_then(&mut tex); } if y.emap.is_some() { m.emissive_map = y.emap.and_then(&mut tex); }
            let mut nod = Node::mesh(d.geo[l.geo].clone(), m).shadows(l.kastar, l.tar); nod.position = l.pos; nod.rotation = l.rot; nod.scale = l.skala; s.add(nod); }
        let [x, y, z, dx, dy, dz, fov, fokus, bland, max] = *vid(&d.kam, f).expect("kameran"); let pos = vec3(x, y, z);
        let kamera = Camera::perspective(fov).position(pos).look_at(pos + vec3(dx, dy, dz)).clip(0.05, 40.).bokeh_linear(fokus, bland * SUDD, max * SUDD);
        let b = self.renderer.render(&s, &kamera);
        let [ov, iris] = [&d.ov, &d.iris].map(|s| vid(s, f).filter(|t| !t.is_empty()).map_or_else(Svgr::empty, |t| tolka(t, &hamta)));
        // sidans #vinjett: radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(18, 26, 58, 0.13) 100%), till hörnet längst bort
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs>
                <radialGradient id="vinjett" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(960 486) scale(1357.65 840.04)"><stop offset="55%" stop-color="#121A3A" stop-opacity="0" /><stop offset="100%" stop-color="#121A3A" stop-opacity="0.13" /></radialGradient>
            </defs>
            <image href={b.href()} x="0" y="0" width="1920" height="1080" />
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {ov}
            {iris}
        </svg>)
    }
}
