//! 097 Motsatser i boken 2 i fframes: boken.js (three.js) överförd. Uppslaget ur data/bok.glb (exportera.mjs: 091:s lekplats med BONDGARD-ljuset),
//! raderna ur data/rader.json, ljudet ur data/ljud.json och kritans teckningar ur data/mal.json (facit097.mjs, ur three.js-scenen en gång).
//! Elefanten (kritan::elsa) och kycklingen (kritan::pip) är var sitt figurkort; glassen i vingen och i tassen ligger i riggarnas SVG,
//! glassarna på gräset och parasollet är egna kort. Tiderna och platserna i tider.rs, uttrycken i figurer.rs.
//! v3 (feedback 18/12 kväll): raderna i ny ordning ur rader-v3.py, ingen himmelscen (solen sitter där från början), parasollet i slutet.
use crate::figurer::{elefanten, kycklingen};
use crate::tider::*;
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, kritiris, skarm, v};
use kritan::bok::{Fallning, Kort, flik_syns, vik};
use kritan::figur::FigurKort;
use kritan::kamera::{Kam, Kamera, Skarpa, V3, VyVal};
use kritan::kritan_ritar::{self as kr, Kritan, Ruta, glimt};
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use kritan::rader::bump;
use kritan::rigg::{Rigg, mix, mjuk};
use kritan::uppslag::{self, Uppslag};
use kritan::{elsa, pip};
use std::f64::consts::PI;
use std::sync::Arc;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
/// BONDGARD-ljuset (himmel ['#FFFFFF', '#C6CBC4', 2.25], sol ['#FFF6EA', 2.2]): Rust-bilden mot three.js, passad med prov/passa.py mot three.js vid 19 tider (2026-12-18, utjämnat fel 5,5 → 3,7 av 255)
const GRADERING: &str = "1.0509 0.0123 -0.0550 0 -0.0012  -0.0438 1.0479 -0.0113 0 0.0155  -0.0372 -0.0249 1.0587 0 0.0141  0 0 0 1 0";
const TON: &str = "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0";
const EE: f64 = EH / (elsa::FOTTER - elsa::TOPP);
const CE: f64 = CH / (pip::FOTTER - pip::TOPP);
const FOTK: f64 = 0.65;   // BONDGARD fotskugga

fn v3(x: f64, y: f64, z: f64) -> Vec3 { vec3(x as f32, y as f32, z as f32) }
fn kamera_av(c: &Kam) -> Camera { Camera::perspective(c.fov as f32).position(v(c.pos)).look_at(v(c.mal)).clip(0.25, 40.) }
fn basic(op: f32, tex: &Arc<Texture>) -> Material { let mut m = Material::unlit(Rgb::linear(1., 1., 1.)).opacity(op).transparent().map(tex.clone()); m.depth_write = false; m }
fn plan_nod(s: &mut Scene, w: f64, d: f64, op: f32, tex: &Arc<Texture>) -> NodeId {
    let mut n = Node::mesh(Geometry::plane(w as f32, d as f32).rotate_x(-std::f32::consts::FRAC_PI_2), basic(op, tex)); n.visible = false; s.add(n)
}
/// MJUK: canvasens radiella toning (256 × 128, cirkel r 128 runt (128, 64)), rgba(30,60,20) 0,55 → 0,22 vid 0,6 → 0
fn mjuk_tex() -> Arc<Texture> {
    Arc::new(Texture::from_fn_data(256, 128, true, |u, vv| {
        let r = ((u as f64 * 256. - 128.).hypot(vv as f64 * 128. - 64.) / 128.).min(1.);
        let a = if r < 0.6 { mix(0.55, 0.22, r / 0.6) } else { mix(0.22, 0., (r - 0.6) / 0.4) };
        [30, 60, 20, (a * 255.).round() as u8]
    }))
}
/// kortmotorns mjuka kontaktskugga (075: ['28,52,18', 0.55, 0.26], mjuk)
fn kskugga_tex() -> Arc<Texture> {
    Arc::new(Texture::from_fn_data(256, 128, true, |u, vv| {
        let e = ((u as f64 * 256. - 127.5) / 127.).hypot((vv as f64 * 128. - 63.5) / 63.);
        let a = 0.26 * mjuk(1. - e) + (0.55 - 0.26) * mjuk(1. - e * 1.7);
        [28, 52, 18, (255. * a).round().clamp(0., 255.) as u8]
    }))
}
fn bild_tex(fil: &str) -> Arc<Texture> { Arc::new(Texture::decode(&std::fs::read(format!("{}/media/{fil}", env!("CARGO_MANIFEST_DIR"))).expect(fil)).expect(fil)) }
/// ett glasskort: urklippt, dubbelsidigt, origo i foten
fn glasskort(s: &mut Scene, h: f64, tex: &Arc<Texture>, namn: &str) -> NodeId {
    kortnod(s, h * 226. / 401., h, tex, namn, true)
}
/// ett urklippt kort w × h, origo i foten
fn kortnod(s: &mut Scene, w: f64, h: f64, tex: &Arc<Texture>, namn: &str, skugga: bool) -> NodeId {
    let mut m = Material::standard(Rgb::linear(1., 1., 1.)).roughness(1.).map(tex.clone()).transparent().double_sided();
    m.depth_write = true;
    let mut n = Node::mesh(Geometry::plane(w as f32, h as f32).translate(0., (h / 2.) as f32, 0.), m).named(namn);
    if let Some(me) = n.mesh_mut() { me.cast_shadow = skugga; me.receive_shadow = true; }
    n.visible = false; s.add(n)
}
/// bettet: glassens överkant i nivån y (427-skalan) med tre runda tandmärken
fn bett_d(y: f64) -> String {
    let bag = |x0: f64, x1: f64| format!("L{x0} {y:.1} A{} 26 0 0 0 {x1} {y:.1}", (x1 - x0) / 2.);
    format!("M-20 460 L-20 {y:.1} {} {} {} L272 {y:.1} L272 460 Z", bag(20., 100.), bag(100., 170.), bag(170., 240.))
}
fn glass_svg<'a>(ctx: &FFramesContext<'a, '_>, id: &'static str, tr: String, y: f64) -> Svgr<'a> {
    let Some(im) = ctx.get_image("glass-rosa.png") else { return Svgr::empty() };
    let url = format!("url(#{id})");
    fframes::svgr!(<g transform={tr}><defs><clipPath id={id}><path d={bett_d(y)} /></clipPath></defs>
        <image href={im.href()} width="252" height="427" clip-path={url} /></g>)
}

pub struct Boken {
    td: Tider,
    ljud: Vec<Ljud>,
    namn: String,
    scen: Scene,
    renderer: Renderer,
    fall: Fallning,
    kort: Vec<(uppslag::Nod, Kort)>,
    kam: Vec<Kam>,
    skarpa: Vec<Skarpa>,
    iris: Option<(f64, V3)>,
    parmen: NodeId,
    sol: NodeId,
    solpos: Vec3,
    molnskugga: Option<NodeId>,
    rutsch: NodeId,
    tradskugga: NodeId,
    glas: NodeId, glasskugga: NodeId, stor: NodeId, sskugga: NodeId,
    parasoll: NodeId, pskugga: NodeId,
    stor_rutsch: NodeId,
    eskugga: NodeId, cskugga: NodeId,
    ele: FigurKort, kyc: FigurKort,
    elsa: Rigg, pip: Rigg,
    kritan: Kritan<'static>,
}

impl Boken {
    pub fn new(sprak: Option<&str>) -> Self {
        let dir = env!("CARGO_MANIFEST_DIR");
        let las = |f: &str| std::fs::read_to_string(format!("{dir}/data/{f}")).unwrap_or_else(|_| panic!("data/{f} (exportera.mjs, facit097.mjs data)"));
        let _ = sprak;
        let rjson = las("rader.json");
        let mal: serde_json::Value = serde_json::from_str(&las("mal.json")).unwrap();
        let td = Tider::ny(&rjson, &mal);
        let ljud = ljud::las(&las("ljud.json"), ROT);
        let s = |id: &str| td.s(id);

        let Uppslag { mut scen, json: u, noder, parmen, bok, .. } = Uppslag::las(&format!("{dir}/data"));
        let hitta = |sc: &Scene, n: &str| bok.find(sc, n);
        // BONDGARD: ljuset(scen, { himmel: ['#FFFFFF', '#C6CBC4', 2.25], sol: ['#FFF6EA', 2.2], fotskugga: 0.65, moln: 0.25 }), solen på höjd 3,4 (NYLJUS)
        scen.add(Node::light(Light::hemisphere(hex("#FFFFFF"), hex("#C6CBC4"), 2.25)));
        scen.add(Node::light(Light::directional(hex("#FFF6EA"), 2.2, vec3(-2.2, 3.4, 3.0)).with_shadow(Shadow {
            map_size: 4096, softness: 8.0, bias: 1.5,
            bounds: Some(Aabb::from_points([vec3(-2.6, -0.1, -2.6), vec3(2.6, 2.0, 2.6)])), ..Default::default() })));
        let sol = hitta(&scen, "solen").expect("solen");
        if let Some(k) = hitta(&scen, "solkontur") { scen[k].visible = false; }
        let molnskugga = hitta(&scen, "molnskugga");
        let rutsch = hitta(&scen, "rutsch").expect("rutsch");

        let fall = Fallning::ny(td.oppna, td.stang, [0.35, 0.35], [0.85, 1.3], true);
        let mut kort: Vec<(uppslag::Nod, Kort)> = u["kort"].as_array().unwrap().iter().zip(noder).map(|(k, (_, nod))| {
            (nod, Kort { z: k["z"].as_f64().unwrap(), y: k["y"].as_f64().unwrap(), hog: k["hog"].as_f64().unwrap(), upp: None, ner: None })
        }).collect();
        { let mut upp: Vec<&mut Kort> = kort.iter_mut().map(|k| &mut k.1).collect(); fall.upp(&mut upp); fall.ner(&mut upp); }
        // sandlådan med bollen och spaden till vänster (v5)
        for (k, (nod, _)) in u["kort"].as_array().unwrap().iter().zip(&kort) {
            if !matches!(k["namn"].as_str().unwrap(), "sand" | "gard-4" | "gard-6") { continue; }
            scen[nod.id].position.x += SAND_DX as f32;
            if let Some(f) = nod.flik { if !scen.descendants(nod.id).contains(&f) { scen[f].position.x += SAND_DX as f32; } }
        }
        // gungorna borta (Sanna 18/12 "remove the swings from scene"), den lilla rutschkanan i 3/4 storlek
        let gungor = u["kort"].as_array().unwrap().iter().position(|k| k["namn"] == "gard-12").expect("gungorna");
        { let (nod, _) = kort.remove(gungor); scen[nod.id].visible = false; if let Some(f) = nod.flik { scen[f].visible = false; } }
        scen[rutsch].scale = Vec3::splat(LITEN as f32); scen[rutsch].position.x = RK[0] as f32;

        // solens plats med boken öppen (himmel-vyn och glimtarna)
        let solpos = { let mut s2 = scen.clone(); s2[parmen].rotation = euler(fall.parm(td.oppna + 5.) as f32, 0., 0.); s2.world_matrix(sol).transform_point3(Vec3::ZERO) };

        // skuggfläckarna, glassarna och kontaktskuggorna
        let mt = mjuk_tex();
        let tradskugga = plan_nod(&mut scen, 1.0, 0.5, 1.0, &mt);
        scen[tradskugga].position = v3(SKUGGTRAD[0] + 0.02, SIDA + 0.003, 0.13);
        let glasskugga = plan_nod(&mut scen, 0.07, 0.03, 0.8, &mt);
        let gbw = GBH * 226. / 401.;
        let sskugga = plan_nod(&mut scen, gbw * 0.9, 0.035, 0.8, &mt);
        scen[sskugga].position = v3(EBR + 0.24, SIDA + 0.0009, EZ + 0.024);
        let gt = bild_tex("glass-trim.png");
        let glas = glasskort(&mut scen, GH0, &gt, "glassen");
        let stor = glasskort(&mut scen, GBH, &gt, "stora glassen");
        // parasollet (rad 34b–39) och skuggan under det
        let pskugga = plan_nod(&mut scen, 0.66, 0.32, 1.0, &mt);
        scen[pskugga].position = v3(PARASOLL[0] + 0.01, SIDA + 0.0012, 0.12);
        let parasoll = kortnod(&mut scen, PARASOLL[2] * 931. / 1197., PARASOLL[2], &bild_tex("parasoll-trim.png"), "parasollet", false);
        // den stora rutschkanan (v5): samma bild som den lilla, 1,6 gånger så stor, poppar upp när kritan fyllt den
        let stor_rutsch = { let h = RK[2] * STOR[2]; kortnod(&mut scen, h * 1863. / 1158., h, &bild_tex("rutschkana-rod-v2.png"), "stora rutschkanan", true) };
        let kt = kskugga_tex();
        let eskugga = { let k = EH / 0.335; plan_nod(&mut scen, 0.21 * k, 0.075 * k, 1., &kt) };
        let cskugga = { let k = CH / 0.335; plan_nod(&mut scen, 0.21 * k, 0.075 * k, 1., &kt) };
        let kyc = FigurKort::ny(&mut scen, "kycklingen", pip::VB, pip::FOTTER, CE, Rgb::WHITE);
        let ele = FigurKort::ny(&mut scen, "elefanten", elsa::VB, elsa::FOTTER, EE, Rgb::WHITE);
        for f in [&kyc, &ele] { f.skugga(&mut scen, 1.); }

        // kameran: storyboardens vyer (uppslaget.js VY) med boken.js egna, KV per rad
        let (c, dj) = ([0, 1, 2].map(|i| u["slutet"]["C"][i].as_f64().unwrap()), u["slutet"]["DJ"].as_f64().unwrap());
        let sp = [solpos.x as f64, solpos.y as f64, solpos.z as f64];
        let (kam, skarpa, iris) = {
            let blur = |n: &str| match n { "himmel" | "solen" => 0.002, "stor" | "tva" => 0.004, "hel" | "ut" => 0.003, "halv" | "hog" => 0.006, "spring" | "rutsch" | "skugga" => 0.005, "kyc" | "glassnara" => 0.008, "rita" => 0.007, _ => 0.005 };
            let mut k = Kamera::ny(blur, |_, _| 0., true);
            let gx = |g: Option<V3>| g.map_or(0., |g| g[0]);
            k.lagg("hel", |_| ([0.0, 0.52, 2.15], [0.0, 0.34, -0.05], 33.));
            k.lagg("halv", move |g| ([gx(g), 0.42, 1.4], [gx(g), 0.27, 0.1], 28.));
            k.lagg("hog", move |g| ([gx(g), 0.5, 1.6], [gx(g), 0.32, 0.1], 28.));
            k.lagg("spring", move |g| ([gx(g), 0.36, 1.4], [gx(g), 0.2, 0.18], 28.));
            k.lagg("rutsch", |_| ([RK[0] + 0.12, 0.42, 1.45], [RK[0] + 0.12, 0.24, 0.08], 30.));
            k.lagg("stor", |_| ([STOR[0] - 0.05, 0.5, 1.8], [STOR[0] - 0.05, 0.28, -0.05], 30.));
            k.lagg("tva", |_| ([0.0, 0.54, 2.1], [0.0, 0.3, -0.02], 32.));
            k.lagg("skugga", |_| ([PARASOLL[0], 0.5, 1.62], [PARASOLL[0], 0.34, 0.08], 30.));
            k.lagg("ut", |_| ([0.0, 0.58, 2.3], [0.0, 0.38, 0.], 33.));
            k.lagg("himmel", move |_| ([sp[0] - 0.1, sp[1] - 0.1, sp[2] + 1.3], sp, 30.));
            // rad 20 (feedback 18/12 2:33): kameran står kvar framför dem och tittar upp mot solen, målet på strålen vid z 0,1 så att vridpunkten
            // stannar vid figurerna (himmel-vyns vridpunkt på bakre sidan svängde kameran ut över bokens kant i glidningen)
            k.lagg("solen", move |_| { let (p, m) = ([0.3, 0.5, 1.75], [sp[0] - 0.5, sp[1] - 0.16, sp[2]]); let k = (0.1 - p[2]) / (m[2] - p[2]); (p, [p[0] + k * (m[0] - p[0]), p[1] + k * (m[1] - p[1]), 0.1], 26.) });
            k.lagg("rita", move |g| ([gx(g), 0.3, 1.15], [gx(g), 0.13, 0.26], 26.));
            k.lagg("glassnara", move |g| ([gx(g), 0.2, 0.6], [gx(g), 0.15, 0.24], 22.));
            k.lagg("kyc", move |g| ([gx(g), 0.24, 0.78], [gx(g), 0.145, 0.24], 25.));
            let kv: &[(&str, &str, Option<f64>, f64, f64)] = &[
                ("03", "halv", Some(0.38), 0., 0.), ("09", "halv", Some(0.38), 0., 0.), ("10", "halv", Some(0.28), 1.0, 0.0), ("11", "rita", Some(0.17), 0., 0.),
                ("14", "kyc", Some(0.25), 0., 0.), ("16", "glassnara", Some(0.26), 1.2, 0.0), ("18", "halv", Some(0.38), 0., 0.), ("18d", "halv", Some(0.32), 0.8, 0.0), ("20", "solen", None, 1.0, -0.1),
                ("21", "halv", Some(0.28), 0., 0.), ("22b", "rutsch", None, 0.7, 0.0), ("23", "kyc", Some(SANDP[0] + 0.05), 0., 0.), ("24b", "rutsch", None, 0., 0.), ("24d", "tva", None, 0.8, 0.0),
                ("26", "rutsch", None, 0.8, 0.0), ("27b", "stor", None, 1.2, 0.0), ("27t", "halv", Some(-0.05), 0., 0.), ("27d", "tva", None, 0.9, 0.0),
                ("27e", "stor", None, 1.4, 0.3), ("27f", "halv", Some(-0.12), 0., 0.), ("27g", "tva", None, 0., 0.), ("31", "halv", Some(0.0), 0., 0.), ("32", "hel", None, 0., 0.),
                ("33", "halv", Some(0.35), 0., 0.), ("34b", "skugga", None, 1.0, 0.0), ("35", "ut", None, 1.4, 0.0), ("36", "hel", None, 0., 0.), ("37", "skugga", None, 0., 0.)];
            let g3 = |g: Option<f64>| g.map(|x| [x, 0., 0.]);
            for r in &td.r.rad {
                if r.id == "01" { k.oppning(r.s, s("02") + 0.6, "hel"); continue; }
                if r.id == "39" { k.slutet(r.s, c, dj); continue; }
                let Some(&(_, namn, g, d, o)) = kv.iter().find(|x| x.0 == r.id) else { continue };
                if d > 0. { k.glid(r.s + o, d, namn, g3(g)); } else { k.vy(r.s + o, namn, g3(g), VyVal::default()); }
                if r.id == "20" { k.glid(td.ms("20") + 0.95, 1.0, "halv", g3(Some(0.32))); }
            }
            k.plan(td.r.duration);
            let n = (td.r.duration * FPS as f64) as usize;
            ((0..=n).map(|i| k.vid(i as f64 / FPS as f64)).collect::<Vec<_>>(), (0..=n).map(|i| k.aktiv(i as f64 / FPS as f64)).collect::<Vec<_>>(), k.iris)
        };
        let kritan = kritan_097(&mal, &kam);
        let namn = env!("CARGO_PKG_NAME").to_string();
        Self { td, ljud, namn, scen, renderer: bild::renderer(), fall, kort, kam, skarpa, iris, parmen, sol, solpos, molnskugga, rutsch, tradskugga,
            glas, glasskugga, stor, sskugga, parasoll, pskugga, stor_rutsch, eskugga, cskugga, ele, kyc, elsa: Rigg::elsa(), pip: Rigg::pip(), kritan }
    }

    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, &self.namn) }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let td = &self.td;
        let s_ = |id: &str| td.s(id);
        let mut s = self.scen.clone();
        s[self.parmen].rotation = euler(self.fall.parm(t) as f32, 0., 0.);
        let hej = s_("36");
        // den lilla rutschkanan vickar på "liten" (27d) och "lilla" (36)
        let rz: f64 = td.liten_vick.iter().map(|&a| 0.02 * (2. * PI * 2.2 * (t - a)).sin() * bump(a, a + 1.0, t, 0.25)).sum();
        for (nod, k) in &self.kort {
            let e = self.fall.e(k, t, None);
            let (rx, y) = vik(k, e);
            s[nod.id].rotation = euler(rx as f32, 0., if nod.id == self.rutsch { rz as f32 } else { 0. });
            s[nod.id].position.y = y as f32;
            if let Some(f) = nod.flik { s[f].visible = flik_syns(e); }
            let skriv = e > 0.3;
            for id in std::iter::once(nod.id).chain(s.descendants(nod.id)) { if let Some(m) = s[id].material_mut() { m.depth_write = skriv; } }
        }
        // solen: i himlen från början (v3), studsar på "varma solen" och "Solen är varm"
        s[self.sol].visible = true;
        s[self.sol].scale = Vec3::splat(((1. + 0.08 * (PI * k01((t - td.sol_studs + 0.2) / 0.45)).sin()) * (1. + 0.08 * (PI * k01((t - td.ms("20") - 0.55) / 0.45)).sin())) as f32);
        if let Some(m) = self.molnskugga { s[m].position = v3(0.5 * (2. * PI * t / 70. + 0.6).sin(), SIDA + 0.0006, 0.05 + 0.25 * (2. * PI * t / 110.).sin()); }
        s[self.tradskugga].visible = t > td.oppna + 1.4 && t < td.stang + 0.4;

        let c = self.kam[((t * FPS as f64).round() as usize).min(self.kam.len() - 1)];
        let (pos, mal) = (v(c.pos), v(c.mal));
        let kamera = kamera_av(&c);
        let px = |p: Vec3, e: f64| { let d = (p - pos).dot((mal - pos).normalize()).max(0.1); HEIGHT as f64 / 2. / (d as f64 * (c.fov.to_radians() / 2.).tan()) * e };
        let fall_fig = |t: f64| if t >= td.stang + 0.15 { PI / 2. * mjuk((t - td.stang - 0.15) / 0.3) } else { 0. };
        let rad = td.r.rad_vid(t);

        // elefanten
        let epl = td.elefant_plats(t);
        let ep = epl.p;
        let epos = [ep[0], SIDA + 0.004 + ep[1], ep[2]];
        let e_syns = t >= s_("03") - 0.3 && t < td.stang + 0.5;
        let fid = self.ele.fram;
        s[fid].visible = e_syns; s[fid].position = v3(epos[0], epos[1], epos[2]); s[fid].rotation = euler(fall_fig(t) as f32, 0., epl.rot as f32);
        let fig2varld = |p: [f64; 3], e: f64, fot: f64, x: f64, y: f64| [p[0] + (x - 512.) * e, p[1] + (fot - y) * e, p[2] + 0.01];
        let (ef, epose) = elefanten(&self.elsa, td, t, rad, &epl);
        let ehand = elsa::arm_fram_punkt(&ef, &epose, 1, (831., 646.));
        if e_syns {
            let vis = t >= td.egrab[1] && t < td.gone2;
            let a = ef.armar[1] + epose.armar[1];
            let sk = EGS / (400. * EE) * td.st(t);
            let tr = format!("translate(831 646) rotate({:.2}) scale({sk:.4}) translate(-126 -300)", a - 6.);
            let y = Tider::niva(&td.ebett, t);
            let lagg = move |pl: elsa::Plats| -> Svgr<'a> { match pl { elsa::Plats::FramFore(1) if vis => glass_svg(ctx, "bett097e", tr.clone(), y), _ => Svgr::empty() } };
            let svg = elsa::rita(ctx, &ef, &epose, px(v3(epos[0], epos[1] + EH / 2., epos[2]), EE), t, &elsa::Tillagg { lagg: &lagg, byt_ben: [false, false] });
            self.ele.satt(&mut s, ctx, svg, TON, 1.);
        }

        // kycklingen
        let pl = td.kyckling_plats(t);
        let cpos = [pl.x, SIDA + 0.003 + pl.y, pl.z];
        let c_syns = t >= s_("04") - 0.2 && t < td.stang + 0.5;
        let kid = self.kyc.fram;
        s[kid].visible = c_syns; s[kid].position = v3(cpos[0], cpos[1], cpos[2]); s[kid].rotation = euler(fall_fig(t) as f32, 0., pl.rot as f32);
        if c_syns {
            let (cf, cp) = kycklingen(&self.pip, td, t, rad, &pl);
            let ivinge = t >= td.grab[1] && t < td.gone;
            let rot = if s_("14") <= t && t < s_("15") { mix(-10., -24., i_(s_("14") + 0.1, s_("14") + 1.4, t)) } else { -10. };
            let tr = format!("translate({} {}) rotate({rot:.2}) scale({:.3}) translate(-126 -300)", GAT[0], GAT[1], GS * td.lt(t));
            let y = Tider::niva(&td.bett, t);
            let lagg = move |p: pip::Plats| -> Svgr<'a> { match p { pip::Plats::FramArm(1) if ivinge => glass_svg(ctx, "bett097", tr.clone(), y), _ => Svgr::empty() } };
            let svg = pip::rita(ctx, &cf, &cp, px(v3(cpos[0], cpos[1] + CH / 2., cpos[2]), CE), t, &pip::Tillagg { lagg: &lagg });
            self.kyc.satt(&mut s, ctx, svg, TON, 1.);
        }

        // glassen på gräset, tills kycklingen tar den
        if t >= td.glf[1] && t < td.grab[1] {
            let vinge = { let w = fig2varld(cpos, CE, pip::FOTTER, GAT[0], GAT[1]); [w[0], w[1] - 114. * GS * CE, w[2] + 0.004] };
            let gvis = (414. - 14.) * GS * CE;
            let (p, h, rzz) = if t < td.grab[0] { ([GX, SIDA, GZ], GH0 * (1. + 0.1 * (PI * k01((t - td.glf[1] - 0.1) / 0.35)).sin()), 0.) }
                else { let u = mjuk((t - td.grab[0]) / (td.grab[1] - td.grab[0])); ([mix(GX, vinge[0], u), mix(SIDA, vinge[1], u), mix(GZ, vinge[2], u)], mix(GH0, gvis, u), -10. * PI / 180. * u) };
            s[self.glas].visible = true; s[self.glas].position = v3(p[0], p[1], p[2]); s[self.glas].rotation = euler(0., 0., rzz as f32); s[self.glas].scale = Vec3::splat((h / GH0) as f32);
            s[self.glasskugga].visible = p[1] < SIDA + 0.005; s[self.glasskugga].position = v3(p[0], SIDA + 0.0009, p[2] + 0.004);
        }
        // den stora glassen: på gräset, sedan upp i tassen
        if t >= td.f2[1] && t < td.egrab[1] {
            let gsx = EBR + 0.24;
            s[self.stor].visible = true;
            s[self.sskugga].visible = t < td.egrab[0] + 0.1;
            if t < td.egrab[0] { s[self.stor].position = v3(gsx, SIDA, EZ + 0.02); s[self.stor].scale = Vec3::splat((1. + 0.08 * (PI * k01((t - td.f2[1] - 0.05) / 0.35)).sin()) as f32); }
            else {
                let u = mjuk((t - td.egrab[0]) / (td.egrab[1] - td.egrab[0]));
                let w = fig2varld(epos, EE, elsa::FOTTER, ehand.0, ehand.1);
                s[self.stor].position = v3(mix(gsx, w[0], u), mix(SIDA, w[1] - 114. * EGS / 400., u), mix(EZ + 0.02, w[2] + 0.004, u));
                s[self.stor].scale = Vec3::splat(mix(1., EGS / GBH, u) as f32);
            }
        }
        // parasollet: poppar upp när kritan fyllt det, skuggan tonar in under, fälls ner med figurerna när boken stängs
        if t >= td.pf[1] && t < td.stang + 0.5 {
            s[self.parasoll].visible = true;
            s[self.parasoll].position = v3(PARASOLL[0], SIDA, PARASOLL[1]);
            s[self.parasoll].rotation = euler(fall_fig(t) as f32, 0., 0.);
            s[self.parasoll].scale = Vec3::splat((1. + 0.08 * (PI * k01((t - td.pf[1] - 0.05) / 0.35)).sin()) as f32);
            s[self.pskugga].visible = fall_fig(t) < 0.3;
            if let Some(m) = s[self.pskugga].material_mut() { m.opacity = (0.75 * mjuk((t - td.pf[1]) / 0.6)) as f32; }
        }
        // den stora rutschkanan: poppar upp när kritan fyllt den, studsar på "stor" (27d) och "stora" (36), fälls ner när boken stängs
        if t >= td.sf[1] && t < td.stang + 0.5 {
            let n = self.stor_rutsch;
            let studs = td.stor_studs.iter().fold(1. + 0.08 * (PI * k01((t - td.sf[1] - 0.05) / 0.35)).sin(), |a, &b| a * (1. + 0.08 * (PI * k01((t - b) / 0.4)).sin()));
            s[n].visible = true; s[n].position = v3(STOR[0], SIDA, STOR[1]); s[n].rotation = euler(fall_fig(t) as f32, 0., 0.); s[n].scale = Vec3::splat(studs as f32);
        }
        // kontaktskuggorna under fötterna (figurKort): krymper och tonar när figuren är uppe
        for (id, p, syns, fid) in [(self.eskugga, epos, e_syns, fid), (self.cskugga, cpos, c_syns, kid)] {
            let h = p[1] - SIDA; let k = if h < -0.01 { 0. } else { 1. - k01((h - 0.002) / 0.08) };
            s[id].visible = syns && fall_fig(t) < 0.3 && k > 0.02 && s[fid].visible;
            s[id].position = v3(p[0], SIDA + 0.0009, p[2] + 0.004); s[id].scale = Vec3::splat((0.6 + 0.4 * k) as f32);
            if let Some(m) = s[id].material_mut() { m.opacity = (1.5 * k * FOTK) as f32; }
        }

        // #ov: kritan, värmen, rysningen, glimtarna, kritirisen
        let mut ov: Vec<Svgr<'a>> = vec![self.kritan.rita(ctx, t)];
        let kv = bump(s_("32"), s_("11") - 0.3, t, 0.5);
        if kv > 0.01 { ov.extend(varme(t, skarm(&kamera, v3((epos[0] + cpos[0]) / 2., SIDA + 0.33, EZ)), 260., kv)); }
        // svetten (Sanna 18/12 2:19 "add a bit of sweat to highlight heat"): droppar på pannan, samma tid som värmen
        let rigg_px = |p: [f64; 3], e: f64, fot: f64, x: f64, y: f64| { let w = fig2varld(p, e, fot, x, y); (skarm(&kamera, v3(w[0], w[1], w[2])), px(v3(w[0], w[1], w[2]), e)) };
        if kv > 0.01 {
            for (fig, x, y, fas, syns) in [(0, 318., 250., 0.0, e_syns), (0, 712., 240., 0.45, e_syns), (1, 330., 300., 0.2, c_syns), (1, 700., 290., 0.7, c_syns)] {
                if !syns { continue; }
                let (p, e, fot, r) = if fig == 0 { (epos, EE, elsa::FOTTER, 22.) } else { (cpos, CE, pip::FOTTER, 34.) };
                let (q, s1) = rigg_px(p, e, fot, x, y);
                ov.push(svett(t, q, r * s1, 2.2 * r * s1, fas, kv));
            }
        }
        // vinden från öronen (Sanna 18/12 2:22 "show wind animation"): en pust ut från varje öra per öronslag (figurer.rs 09: 2 Hz)
        let kw = bump(s_("09") - 0.1, s_("10") + 0.3, t, 0.3);
        if kw > 0.01 && e_syns {
            for (x, y, rikt, fas, styrka) in [(95., 330., -1., 0., 1.), (929., 330., 1., -0.6 / (4. * PI), 0.75)] {
                let (q, s1) = rigg_px(epos, EE, elsa::FOTTER, x, y);
                ov.extend(vind(t, q, s1, rikt, fas, kw * styrka));
            }
        }
        let kr_ = bump(s_("15"), s_("15") + 1.6, t, 0.15);
        if kr_ > 0.01 { ov.extend(rys(t, skarm(&kamera, v3(pl.x, SIDA + CH * 0.55, pl.z)), 70., kr_)); }
        let sp = self.solpos;
        let (sm, lm) = (v3(STOR[0], SIDA + RK[2] * STOR[2] * 0.6, STOR[1] + 0.02), v3(RK[0], SIDA + 0.2 * LITEN, RK[1] + 0.02));
        let _ = hej;
        for (t0, p) in [(td.sol_studs - 0.2, sp), (td.liten_vick[0] + 0.03, lm), (td.liten_vick[1] + 0.03, lm), (td.stor_studs[0] + 0.05, sm), (td.stor_studs[1] + 0.05, sm), (td.sf[1] + 0.05, sm), (td.ms("20") + 0.6, sp), (td.pf[1] + 0.05, v3(PARASOLL[0], SIDA + PARASOLL[2] * 0.75, PARASOLL[1] + 0.02)),
            (td.glf[1] + 0.05, v3(GX, SIDA + 0.05, GZ)), (td.f2[1] + 0.05, v3(EBR + 0.24, SIDA + GBH * 0.6, EZ + 0.02))] {
            ov.push(glimt(t, t0, skarm(&kamera, p), 70., 4, 30.));
        }
        if let Some((t0, cc)) = self.iris { ov.extend(kritiris(t, t0, skarm(&kamera, v(cc)))); }

        let sk = self.skarpa[((t * FPS as f64).round() as usize).min(self.skarpa.len() - 1)];
        let fig = s[fid].visible.then(|| s[fid].position + vec3(0., (EH / 2.) as f32, 0.));
        let fokus = bild::fokus(&kamera, pos, mal, v(sk.mal), fig);
        let kamera = kamera.bokeh(fokus as f32, (sk.ap * 1.8) as f32, (sk.blur * 1.5) as f32);
        (self.renderer.render(&s, &kamera), fframes::svgr!(<g>{ov}</g>))
    }
}

/// värmen (rad 09, 10, 32): fyra vågiga streck som stiger
fn varme<'a>(t: f64, [cx, cy]: [f64; 2], w: f64, k: f64) -> Vec<Svgr<'a>> {
    (0..4).map(|i| {
        let x = cx + (i as f64 - 1.5) * w / 4.; let ph = (t * 0.7 + i as f64 * 0.29) % 1.; let y = cy - 40. * ph; let op = 0.6 * k * (PI * ph).sin();
        let d = format!("M{x:.1} {y:.1} q10 -12 0 -24 q-10 -12 0 -24");
        fframes::svgr!(<path d={d} fill="none" stroke="#F4A64A" stroke-width="5" stroke-linecap="round" opacity={format!("{op:.3}")} />)
    }).collect()
}
/// en svettdroppe: växer fram, glider ner en bit och tonar bort, var 1,8 s; r är droppens radie och fall glidningen i px
fn svett<'a>(t: f64, [x, y]: [f64; 2], r: f64, fall: f64, fas: f64, k: f64) -> Svgr<'a> {
    let u = (t / 1.8 + fas).rem_euclid(1.);
    let sk = mjuk(u / 0.18);
    let y = y + fall * mjuk((u - 0.25) / 0.6).powf(1.6);
    let op = k * (1. - mjuk((u - 0.8) / 0.2));
    let r = r * (0.4 + 0.6 * sk);
    let d = format!("M0 {:.1} C{:.1} {:.1} {r:.1} {:.1} {r:.1} {:.1} A{r:.1} {r:.1} 0 0 1 {:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} 0 {:.1} Z",
        -1.8 * r, 0.45 * r, -0.9 * r, -0.2 * r, 0.3 * r, -r, 0.3 * r, -r, -0.2 * r, -0.45 * r, -0.9 * r, -1.8 * r);
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1})")} opacity={format!("{op:.3}")}>
        <path d={d.clone()} fill="#FFFFFF" stroke="#FFFFFF" stroke-width={format!("{:.1}", 0.7 * r)} stroke-linejoin="round" />
        <path d={d} fill="#8ED3F5" />
        <circle cx={format!("{:.1}", -0.35 * r)} cy={format!("{:.1}", 0.05 * r)} r={format!("{:.1}", 0.28 * r)} fill="#FFFFFF" opacity="0.85" />
    </g>)
}
/// vinden (rad 09): tre vågiga streck som blåser ut från örat vid varje öronslag (2 Hz) och tonar bort; s är px per riggenhet
fn vind<'a>(t: f64, [x0, y0]: [f64; 2], s: f64, rikt: f64, fas: f64, k: f64) -> Vec<Svgr<'a>> {
    let n = ((t - fas) / 0.5).floor();
    let mut ut = vec![];
    for g in [n - 1., n] {
        let alder = t - fas - g * 0.5;
        if !(0. ..0.85).contains(&alder) { continue; }
        let u = alder / 0.85;
        let op = k * mjuk(u / 0.15) * (1. - mjuk((u - 0.55) / 0.45));
        for (i, (dy, l, ut0)) in [(-70., 150., 0.), (0., 210., 20.), (70., 130., 10.)].iter().enumerate() {
            let fram = ut0 - 30. + 170. * (1. - (1. - u).powi(2));
            let (xa, ya) = (x0 + rikt * fram * s, y0 + (dy + 18. * (i as f64 - 1.) * u) * s);
            let (l, a) = (l * s * (0.5 + 0.5 * mjuk(u / 0.4)), 22. * s);
            let d = format!("M{xa:.1} {ya:.1} c{:.1} {:.1} {:.1} {:.1} {:.1} 0", rikt * l / 3., -a, rikt * 2. * l / 3., a, rikt * l);
            let w = format!("{:.1}", (9. * s).max(3.));
            ut.push(fframes::svgr!(<g opacity={format!("{op:.3}")}>
                <path d={d.clone()} fill="none" stroke="#9ED8F2" stroke-width={format!("{:.1}", (17. * s).max(5.))} stroke-linecap="round" opacity="0.7" />
                <path d={d} fill="none" stroke="#FFFFFF" stroke-width={w} stroke-linecap="round" />
            </g>));
        }
    }
    ut
}
/// rysningen (rad 15): två sicksack på sidorna
fn rys<'a>(t: f64, [cx, cy]: [f64; 2], r: f64, k: f64) -> Vec<Svgr<'a>> {
    let d = 2. * (2. * PI * 9. * t).sin();
    [-1., 1.].iter().map(|&s| {
        let p = format!("M{:.1} {} l{} 10 l{} 10 l{} 10 l{} 10", cx + s * r + d, cy - 30., s * 12., -s * 12., s * 12., -s * 12.);
        fframes::svgr!(<path d={p} fill="none" stroke="#7EC8F0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity={format!("{k:.2}")} />)
    }).collect()
}

/// kritans teckningar (glass, storglass, parasoll) ur mal.json: ytans matris och mått i three.js, kameran för varje bildruta
fn kritan_097(m: &serde_json::Value, kam: &[Kam]) -> Kritan<'static> {
    let kams: Vec<Camera> = kam.iter().map(kamera_av).collect();
    let mut k = Kritan::new();
    for d in m["RIT"].as_array().unwrap() {
        let namn = d["namn"].as_str().unwrap();
        let bild = match namn { "sol" => "sol-ansikte.png", "parasoll" => "parasoll.png", "rutsch" => "rutschkana-rod-v2.png", _ => "glass-rosa.png" };
        let g = |k: &str| d["r"][k].as_f64().unwrap();
        let r = Ruta { ox: g("ox"), oy: g("oy"), w: g("w"), h: g("h"), W: g("W"), H: g("H") };
        let mm: Vec<f32> = d["matris"].as_array().unwrap().iter().map(|x| x.as_f64().unwrap() as f32).collect();
        let vm = Mat4::from_cols_slice(&mm);
        let bb: Vec<f64> = d["bb"].as_array().unwrap().iter().map(|x| x.as_f64().unwrap()).collect();
        let varld = |ix: f64, iy: f64| vm.transform_point3(v3(mix(bb[0], bb[2], (ix - r.ox) / r.w), mix(bb[3], bb[1], (iy - r.oy) / r.h), 0.));
        let (cx, cy, dd) = (r.W / 2., r.H / 2., r.W / 4.);
        let aff: Vec<[f64; 6]> = kams.iter().map(|c| {
            let ([x0, y0], [x1, y1], [x2, y2]) = (skarm(c, varld(cx, cy)), skarm(c, varld(cx + dd, cy)), skarm(c, varld(cx, cy + dd)));
            let (a, b2, c_, e) = ((x1 - x0) / dd, (y1 - y0) / dd, (x2 - x0) / dd, (y2 - y0) / dd);
            [a, b2, c_, e, x0 - a * cx - c_ * cy, y0 - b2 * cx - e * cy]
        }).collect();
        let tt: kr::Tider = serde_json::from_value(d["T"].clone()).unwrap();
        let p2 = |x: &serde_json::Value| [x[0].as_f64().unwrap(), x[1].as_f64().unwrap()];
        let drag: Vec<String> = d["drag"].as_array().unwrap().iter().map(|x| x.as_str().unwrap().to_string()).collect();
        k.teckning(namn, bild, &drag, r, move |t| aff[((t * FPS as f64).round() as usize).min(aff.len() - 1)], tt, p2(&d["fyll"]), p2(&d["vanta"]), d["farg"].as_str().unwrap());
        let sist = k.rit.last_mut().unwrap(); sist.gnista = d["gnista"].as_f64().unwrap_or(44.); sist.tona = d["tona"].as_f64().unwrap_or(0.2);
    }
    k
}

/// ramen: bilden genom graderingen, 097:s grå vinjett (index.html: rgba(30, 32, 40, 0,10)), överlägget
fn ram<'a>(bild: &fframes::media::ImageData<'static>, ov: Svgr<'a>) -> Svgr<'a> {
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
        <defs>
            <radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%">
                <stop offset="55%" stop-color="#1E2028" stop-opacity="0" />
                <stop offset="100%" stop-color="#1E2028" stop-opacity="0.10" />
            </radialGradient>
            <filter id="gradering" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values={GRADERING} />
            </filter>
        </defs>
        <rect width="1920" height="1080" fill="#E9D9C2" />
        <image href={bild.href()} x="0" y="0" width="1920" height="1080" filter="url(#gradering)" />
        <rect width="1920" height="1080" fill="url(#vinjett)" />
        {ov}
    </svg>)
}

impl std::fmt::Debug for Boken { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Boken") } }

impl Video for Boken {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.td.r.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (bild, ov) = self.bild(frame.seconds() as f64, ctx);
        ram(&bild, ov)
    }
}
