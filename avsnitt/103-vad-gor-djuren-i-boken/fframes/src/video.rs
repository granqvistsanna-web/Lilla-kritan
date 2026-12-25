//! 103 Vad gör djuren? i fframes (grind 6). Uppslaget ur data/bok.glb (exportera.mjs: 097:s lekplats, BONDGARD-ljuset, sandlådans framkant
//! "sandfram" och 091:s trätraktor "traktor-3d"), raderna ur data/rader.json. Djuren står där storyboardens kort står (djur.rs);
//! kritan ritar radion (rad 22a) och radions låt går under dansen. Kameran: storyboardens vyer (uppslaget.js VY), ett klipp per rad.
use crate::djur::{self, Akt, Djur, Fig, Lage, RADIO, Tid};
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, kritiris, skarm, v};
use kritan::bok::{Fallning, Kort, flik_syns, vik};
use kritan::figur::FigurKort;
use kritan::kamera::{Kam, Kamera, Skarpa, V3, VyVal};
use kritan::kritan_ritar::{self as kr, Kritan, Ruta, glimt};
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use kritan::rader::{Rader, bump};
use kritan::rigg::{Rigg, mix, mjuk};
use kritan::uppslag::{self, Uppslag};
use kritan::{kanel, ludde, pip};
use std::f64::consts::PI;
use std::sync::Arc;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
const SIDA: f64 = 0.075;
/// BONDGARD-graderingen (097, passad mot three.js 2026-12-18)
const GRADERING: &str = "1.0509 0.0123 -0.0550 0 -0.0012  -0.0438 1.0479 -0.0113 0 0.0155  -0.0372 -0.0249 1.0587 0 0.0141  0 0 0 1 0";
const TON: &str = "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0";
const FOTK: f64 = 0.65;
/// alla djur lika höga (Sanna 21/12 "make all animals same size")
const FH: f64 = 0.22;
/// trädet vid rutschkanan (uppslaget.js SKUGGTRAD, kortet gard-10) är borttaget, med sin skugga (Sanna 21/12 "remove the tree by rutchana and the shade it brings")
const TRADET: &str = "gard-10";
/// sandlådans extra framkant är borttagen: den ritade plankorna en gång till framför lådan och skar av kaninen rakt (Sanna 22/12 "sandbox still
/// looks bad, and bunny placement inside looks bad"). Nu är lådan en enda bild och kaninen sitter mitt på dess sand, bakom en sandhög (SANDHOG).
const FRAMKANT: &str = "sandfram";
/// busken under kanan: bredd och höjd (819 × 495), läget från kanans kort
const BUSKE: ([f64; 2], [f64; 3]) = ([0.215, 0.13], [0.004, 0.003, -0.045]);
/// sandhögen framför kaninen: bredd, höjd (bilden 1000 × 260) och foten [x från lådans mitt, y från kortets nollpunkt, z framför lådan]
const SANDHOG: ([f64; 2], [f64; 3]) = ([0.29, 0.0598], [0.022, 0.085, 0.03]);
/// djurens kort ligger några mm isär i djup, så att armar som överlappar inte flimrar (Sanna 21/12 "polish flicker overlap arms")
fn djup(d: Djur) -> f64 { match d { Djur::Kanin => 0.012, Djur::Kyc => 0.006, Djur::Lamm => 0. } }
/// radion: höjden på bilden (alfans ruta 20–658 av 678 px), bredd ur 804 × 678
const RH: f64 = 0.09;

fn v3(x: f64, y: f64, z: f64) -> Vec3 { vec3(x as f32, y as f32, z as f32) }
fn kamera_av(c: &Kam) -> Camera { Camera::perspective(c.fov as f32).position(v(c.pos)).look_at(v(c.mal)).clip(0.25, 40.) }
fn k01(x: f64) -> f64 { x.clamp(0., 1.) }
fn basic(op: f32, tex: &Arc<Texture>) -> Material { let mut m = Material::unlit(Rgb::linear(1., 1., 1.)).opacity(op).transparent().map(tex.clone()); m.depth_write = false; m }
fn plan_nod(s: &mut Scene, w: f64, d: f64, op: f32, tex: &Arc<Texture>) -> NodeId {
    let mut n = Node::mesh(Geometry::plane(w as f32, d as f32).rotate_x(-std::f32::consts::FRAC_PI_2), basic(op, tex)); n.visible = false; s.add(n)
}
fn mjuk_tex() -> Arc<Texture> {
    Arc::new(Texture::from_fn_data(256, 128, true, |u, vv| {
        let r = ((u as f64 * 256. - 128.).hypot(vv as f64 * 128. - 64.) / 128.).min(1.);
        let a = if r < 0.6 { mix(0.55, 0.22, r / 0.6) } else { mix(0.22, 0., (r - 0.6) / 0.4) };
        [30, 60, 20, (a * 255.).round() as u8]
    }))
}
fn kskugga_tex() -> Arc<Texture> {
    Arc::new(Texture::from_fn_data(256, 128, true, |u, vv| {
        let e = ((u as f64 * 256. - 127.5) / 127.).hypot((vv as f64 * 128. - 63.5) / 63.);
        let a = 0.26 * mjuk(1. - e) + (0.55 - 0.26) * mjuk(1. - e * 1.7);
        [28, 52, 18, (255. * a).round().clamp(0., 255.) as u8]
    }))
}
fn bild_tex(fil: &str) -> Arc<Texture> { Arc::new(Texture::decode(&std::fs::read(format!("{}/media/{fil}", env!("CARGO_MANIFEST_DIR"))).expect(fil)).expect(fil)) }
fn kortnod(s: &mut Scene, w: f64, h: f64, y0: f64, tex: &Arc<Texture>, namn: &str) -> NodeId {
    let mut m = Material::standard(Rgb::linear(1., 1., 1.)).roughness(1.).map(tex.clone()).transparent().double_sided();
    m.depth_write = true;
    let mut n = Node::mesh(Geometry::plane(w as f32, h as f32).translate(0., (h / 2. + y0) as f32, 0.), m).named(namn);
    if let Some(me) = n.mesh_mut() { me.cast_shadow = true; me.receive_shadow = true; }
    n.visible = false; s.add(n)
}
/// pop: kort studs när något kommer (1 → 1,08 → 1)
fn pop(t: f64, t0: f64) -> f64 { 1. + 0.08 * (PI * k01((t - t0) / 0.35)).sin() }

struct Figuren { d: Djur, kort: FigurKort, skugga: NodeId, rigg: Rigg, e: f64 }

pub struct Boken {
    rader: Rader,
    plan: Vec<Vec<Fig>>,
    /// djuren som inte är med i raden: där de slutade sist (figuren och raden), så att ingen försvinner (Sanna 21/12 "dont cut away animals")
    vila: Vec<Vec<(Fig, usize)>>,
    td: Tid,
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
    sol: Option<NodeId>,
    moln: Vec<(NodeId, f64, f64)>,
    molnskugga: Option<NodeId>,
    traktor: Option<(NodeId, Vec3)>,
    radio: NodeId, rskugga: NodeId, sandskugga: NodeId,
    fig: Vec<Figuren>,
    kritan: Kritan<'static>,
    /// tider: öppningen (djuren reser sig), stängningen, radion klar
    upp: f64, stang: f64, radio_klar: f64,
}

impl Boken {
    pub fn new(sprak: Option<&str>) -> Self {
        let dir = env!("CARGO_MANIFEST_DIR");
        let fil = sprak.map_or("rader.json".to_string(), |s| format!("rader-{s}.json"));
        let rjson = std::fs::read_to_string(format!("{dir}/data/{fil}")).unwrap_or_else(|_| panic!("data/{fil} (node produktion/fframes-bok/exportera.mjs avsnitt/103-vad-gor-djuren-i-boken)"));
        let rader = Rader::las(&rjson);
        let rv: serde_json::Value = serde_json::from_str(&rjson).unwrap();
        let s = |id: &str| rader.s(id);
        let mut plan: Vec<Vec<Fig>> = rv["RAD"].as_array().unwrap().iter().map(|r| djur::ur_rad(&r["st"], r["id"].as_str().unwrap())).collect();
        // radions låt: tiden ur raden 22b (rader.mjs MUSIK)
        let musik = rv["RAD"].as_array().unwrap().iter().find_map(|r| {
            let s0 = r["s"].as_f64()?;
            r["ljud"].as_array()?.iter().find(|l| l[0].as_str().is_some_and(|f| f.contains("stada-radion"))).map(|l| s0 + l[1].as_f64().unwrap())
        }).expect("radions låt i rad 22b");
        let td = Tid { musik, gang: [s("11"), s("12"), s("13"), s("14"), s("15")] };
        let (oppna, stang) = (s("02"), s("55"));

        // kritan ritar radion: kontur under repliken och gisspausen, fylls när radion kommer (22b)
        let (r22a, r22b) = (s("22a"), s("22b"));
        let rt = kr::Tider { inn: [r22a + 0.2, r22a + 0.6], rit: [r22a + 0.65, r22a + 3.4], vanta: [r22a + 3.5, r22b], ut: [r22b + 0.75, r22b + 1.5] };
        let fyll = [r22b + 0.05, r22b + 0.6];

        let mut lj: Vec<serde_json::Value> = serde_json::from_str(&ljud::ur_rader(&rjson, sprak, &|_| 0.7, &[rt.rit], vec![])).unwrap();
        for c in &mut lj { if c["fil"].as_str().is_some_and(|f| f.contains("stada-radion")) { c["langd"] = 18.5.into(); c["fade"] = 2.5.into(); } }
        // kaninens hopp: ett ljud vid varje avstamp och varje landning, i takt med bilden, i stället för ett per rad
        lj.retain(|c| !c["fil"].as_str().unwrap().contains("hopp-mjuk"));
        for (r, pl) in rader.rad.iter().zip(&plan) {
            let Some((per, n)) = pl.iter().find_map(|f| djur::hoppen(f, r.d)) else { continue };
            // radens egen landning (06) låg inte på bildens landning
            lj.retain(|c| { let t = c["t"].as_f64().unwrap(); t < r.s || t >= r.s + r.d || !c["fil"].as_str().unwrap().contains("landa-mjuk") });
            for i in 0..n {
                let (av, ner) = (r.s + i as f64 * per + 0.05, r.s + (i + 1) as f64 * per - 0.03);
                let mut lagg = |namn: &str, nr: usize, t: f64, vol: f64| if t < r.s + r.d - 0.05 { lj.push(serde_json::json!({ "t": t, "fil": format!("assets/ljud/effekter/{namn}/{namn}-{nr}.m4a"), "vol": vol })) };
                lagg("hopp-mjuk", i % 6 + 1, av, 3.0);
                lagg("landa-mjuk", i % 4 + 1, ner, 2.2);
            }
        }
        let ljud = ljud::las(&serde_json::to_string(&lj).unwrap(), ROT);

        let Uppslag { mut scen, json: u, noder, moln, parmen, bok, .. } = Uppslag::las(&format!("{dir}/data"));
        let hitta = |sc: &Scene, n: &str| bok.find(sc, n);
        scen.add(Node::light(Light::hemisphere(hex("#FFFFFF"), hex("#C6CBC4"), 1.7)));
        scen.add(Node::light(Light::directional(hex("#FFF6EA"), 2.25, vec3(-2.2, 3.4, 3.0)).with_shadow(Shadow {
            map_size: 4096, softness: 8.0, bias: 1.5,
            bounds: Some(Aabb::from_points([vec3(-2.6, -0.1, -2.6), vec3(2.6, 2.0, 2.6)])), ..Default::default() })));
        let sol = hitta(&scen, "solen");
        if let Some(k) = hitta(&scen, "solkontur") { scen[k].visible = false; }
        let molnskugga = hitta(&scen, "molnskugga");
        let traktor = hitta(&scen, "traktor-3d").map(|n| (n, scen[n].scale));

        let fall = Fallning::ny(oppna, stang, [0.35, 0.35], [0.85, 1.3], true);
        let mut dolda = vec![];
        let mut kort: Vec<(uppslag::Nod, Kort)> = u["kort"].as_array().unwrap().iter().zip(noder).filter_map(|(k, (namn, nod))| {
            if namn == TRADET || namn == FRAMKANT { dolda.push(nod); return None; }
            Some((nod, Kort { z: k["z"].as_f64().unwrap(), y: k["y"].as_f64().unwrap(), hog: k["hog"].as_f64().unwrap(), upp: None, ner: None }))
        }).collect();
        for nod in dolda {
            let ids: Vec<NodeId> = std::iter::once(nod.id).chain(scen.descendants(nod.id)).chain(nod.flik).collect();
            for id in ids { scen[id].visible = false; if let Some(m) = scen[id].mesh_mut() { m.cast_shadow = false; } }
        }
        { let mut upp: Vec<&mut Kort> = kort.iter_mut().map(|k| &mut k.1).collect(); fall.upp(&mut upp); fall.ner(&mut upp); }

        let mt = mjuk_tex();
        // sandhögen och kaninens skugga på sanden sitter fast i sandlådans kort, så att de fälls upp och ner med det
        let sandkort = hitta(&scen, "sand").expect("sandlådan");
        let hog = kortnod(&mut scen, SANDHOG.0[0], SANDHOG.0[1], 0., &bild_tex("sandhog.png"), "sandhögen");
        let mut hn = scen[hog].clone(); hn.visible = true; hn.position = v3(SANDHOG.1[0], SANDHOG.1[1], SANDHOG.1[2]);
        if let Some(m) = hn.mesh_mut() { m.cast_shadow = false; }
        scen.add_to(sandkort, hn);
        // busken under rutschkanan som lammet gömmer sig bakom (assets/stiltest-premium/cut/buske.png), fast i kanans kort
        let kana = hitta(&scen, "rutsch").expect("rutschkanan");
        let busk = kortnod(&mut scen, BUSKE.0[0], BUSKE.0[1], 0., &bild_tex("buske.png"), "busken");
        let mut bn = scen[busk].clone(); bn.visible = true; bn.position = v3(BUSKE.1[0], BUSKE.1[1], BUSKE.1[2]);
        scen.add_to(kana, bn);
        let mut gn = Node::mesh(Geometry::plane(0.25, 0.05), basic(0., &mt)); gn.position = v3(0., 0.1, 0.004);
        let sandskugga = scen.add_to(sandkort, gn);
        let rhel = RH * 678. / 638.;
        let radio = kortnod(&mut scen, rhel * 804. / 678., rhel, -rhel * 20. / 678., &bild_tex("radio.png"), "radion");
        let rskugga = plan_nod(&mut scen, 0.13, 0.04, 0.8, &mt);
        scen[rskugga].position = v3(RADIO[0], SIDA + 0.0045, RADIO[1] + 0.019);

        let kt = kskugga_tex();
        let mut fig = vec![];
        // kaninens topp är öronspetsarna, så kroppen blev mindre än de andras: 1,1 gör kropparna lika stora (Sanna 21/12 "make bunny a bit larger")
        for (d, namn, vb, fot, topp, rigg, st) in [
            (Djur::Kanin, "kaninen", kanel::VB, kanel::FOTTER, kanel::TOPP, Rigg::kanel(), 1.1),
            (Djur::Lamm, "lammet", ludde::VB, ludde::FOTTER, ludde::TOPP, Rigg::ludde(), 1.),
            (Djur::Kyc, "kycklingen", pip::VB, pip::FOTTER, pip::TOPP, Rigg::pip(), 1.),
        ] {
            let e = FH * st / (fot - topp);
            let kort = FigurKort::ny(&mut scen, namn, vb, fot, e, Rgb::WHITE);
            kort.skugga(&mut scen, 1.);
            let k = FH / 0.335;
            let skugga = plan_nod(&mut scen, 0.25 * k, 0.115 * k, 1., &kt);
            fig.push(Figuren { d, kort, skugga, rigg, e });
        }

        // var djuren står: den som gör något utgår från där den stod (fran), de andra står kvar där de slutade.
        // Samlingen (44–53) visar de andra som de stod första gången handlingen kom.
        let rigg_av = |d: Djur| &fig.iter().find(|f| f.d == d).unwrap().rigg;
        let mut vila: Vec<Vec<(Fig, usize)>> = vec![vec![]; rader.rad.len()];
        let mut sist: [Option<(Fig, usize)>; 3] = [None; 3];
        for i in 0..rader.rad.len() {
            let id = rader.rad[i].id.clone();
            if let Some(o) = djur::samling(&id) { vila[i] = vila[rader.rad.iter().position(|r| r.id == o).unwrap()].clone(); continue; }
            if id == "01" || id == "55" { continue; }
            for d in [Djur::Kanin, Djur::Lamm, Djur::Kyc] {
                if let Some(v) = sist[d as usize].filter(|_| !plan[i].iter().any(|f| f.d == d)) { vila[i].push(v); }
            }
            for f in plan[i].iter_mut() {
                if let Some((sf, j)) = sist[f.d as usize] {
                    let r = &rader.rad[j];
                    let p = djur::lage(rigg_av(f.d), &sf, r, r.s + r.d - 0.001, &td).pos;
                    f.fran = [p[0], p[2]];
                }
            }
            for f in &plan[i] { sist[f.d as usize] = Some((*f, i)); }
        }

        // kameran: storyboardens vyer (103 storyboard/uppslaget.js VY), ett klipp per rad
        let (c, dj) = ([0, 1, 2].map(|i| u["slutet"]["C"][i].as_f64().unwrap()), u["slutet"]["DJ"].as_f64().unwrap());
        let (kam, skarpa, iris) = {
            let blur = |n: &str| match n { "hel" | "ut" | "bred" => 0.003, "fig" | "fot" | "toppnara" | "spade" | "sandnara" => 0.008, _ => 0.005 };
            let mut k = Kamera::ny(blur, |_, _| 0., true);
            let gx = |g: Option<V3>| g.map_or(0.38, |g| g[0]);
            k.lagg("hel", |_| ([0.0, 0.52, 2.15], [0.0, 0.34, -0.05], 33.));
            // lite högre och vidare, så att öronen inte når överkanten i hoppen (Sanna 21/12 "animals are not clipped heads")
            // högst ±0,6 i x: vid gungorna syntes annars sidans kant uppe till höger (QA 22/12)
            k.lagg("mid", move |g| { let x = gx(g).clamp(-0.6, 0.6); ([x, 0.45, 1.18], [x, 0.21, 0.2], 27.) });
            // högst ±0,34 i x, annars syns sidans kant och bordet vid gungorna (QA 22/12, rad 08 och 20)
            k.lagg("bred", move |g| { let x = gx(g).clamp(-0.34, 0.34); ([x, 0.5, 1.56], [x, 0.17, 0.12], 30.) });
            // högre och lite längre bort, så att huvudet inte klipps (Sanna 21/12 "move up camera", 0:28)
            k.lagg("fig", move |g| ([gx(g), 0.4, 0.88], [gx(g), 0.21, 0.24], 25.));
            k.lagg("fot", move |g| ([gx(g), 0.21, 0.64], [gx(g), 0.1, 0.24], 24.));
            k.lagg("sand", |_| ([-0.66, 0.4, 0.98], [-0.7, 0.12, 0.1], 27.));
            // rad 34 och 51: kaninen sitter högre i lådan sedan den stod på sanden i bilden (22/12), så att öronen får plats
            k.lagg("sandgrav", |_| ([-0.66, 0.43, 1.0], [-0.7, 0.205, 0.1], 27.));
            // rad 31: lite vidare och högre, så att kaninens hopp in i sandlådan syns hela vägen
            k.lagg("sandbred", |_| ([-0.6, 0.46, 1.14], [-0.64, 0.22, 0.1], 29.));
            // högre (Sanna 21/12 "raise camera and place bunny more in sandbox", 1:55)
            k.lagg("sandnara", |_| ([-0.72, 0.43, 0.9], [-0.73, 0.235, 0.1], 26.));
            k.lagg("spade", |_| ([-0.7, 0.41, 0.82], [-0.71, 0.245, 0.1], 26.));
            k.lagg("radio", |_| ([0.53, 0.32, 0.98], [0.53, 0.12, 0.2], 27.));
            k.lagg("bakom", |_| ([-0.08, 0.36, 0.95], [-0.08, 0.2, 0.0], 26.));
            // högre, så att kycklingens huvud inte klipps i toppen (Sanna 21/12 "raise camera make sure animals are not clipped heads")
            k.lagg("topp", |_| ([0.03, 0.48, 0.99], [0.03, 0.315, 0.09], 27.));
            k.lagg("stege", |_| ([0.0, 0.38, 1.1], [0.0, 0.2, 0.08], 28.));
            k.lagg("toppnara", |_| ([0.03, 0.43, 0.82], [0.03, 0.35, 0.09], 26.));
            // lite till vänster och vidare, så att kaninen i sandlådan är helt i bild och inte halvt avklippt vid kanten (QA 22/12)
            k.lagg("rutsch", |_| ([-0.18, 0.42, 1.45], [-0.18, 0.24, 0.08], 31.));
            // kameran ställer in sig på djuren i raden (deras x mitt i raden); byts djuret eller platsen glider den dit i stället för att klippa
            let g_vyer = ["mid", "bred", "fig", "fot"];
            let mut forra: Option<(Vec<Djur>, f64)> = None;
            let mut sist_vy = ("", 0.);
            for (i, (r, rj)) in rader.rad.iter().zip(rv["RAD"].as_array().unwrap()).enumerate() {
                match r.id.as_str() {
                    "01" => { k.oppning(r.s, s("02") + 0.6, "hel"); }
                    "02" => {}
                    "55" => { k.slutet(r.s, c, dj); }
                    _ => {
                        let st = &rj["st"];
                        let vy = match r.id.as_str() { "31" => "sandbred", "34" | "51" => "sandgrav", _ => st["vy"].as_str().unwrap_or("mid") };
                        let mitt = r.s + r.d / 2.;
                        let xs: Vec<f64> = plan[i].iter().map(|pl| djur::lage(&fig.iter().find(|f| f.d == pl.d).unwrap().rigg, pl, r, mitt, &td).pos[0]).collect();
                        let gx = if xs.is_empty() { st["g"].as_f64().unwrap_or(0.38) } else { xs.iter().sum::<f64>() / xs.len() as f64 };
                        let djuren: Vec<Djur> = plan[i].iter().map(|pl| pl.d).collect();
                        let g = Some([gx, 0., 0.]);
                        // samlingen och raden efter den klipper (de andra djuren står på andra platser där), inget glid
                        let klipp = djur::samling(&r.id).is_some() || (i > 0 && djur::samling(&rader.rad[i - 1].id).is_some());
                        let ny_plats = !klipp && g_vyer.contains(&vy) && forra.as_ref().is_some_and(|(d, x): &(Vec<Djur>, f64)| *d != djuren || (x - gx).abs() > 0.15);
                        // samma vy på samma plats som raden före: låt den långsamma glidningen fortsätta, annars börjar den om och
                        // bilden rycker till (22a→22b 1:19, 37→38→39, 54b→54c, QA 22/12)
                        let samma = !klipp && sist_vy.0 == vy && (!g_vyer.contains(&vy) || (sist_vy.1 - gx).abs() < 0.02);
                        sist_vy = (vy, gx);
                        if samma { continue; }
                        if ny_plats { k.glid(r.s, if r.d < 3. { 0.8 } else { 1.1 }, vy, g); } else { k.vy(r.s, vy, g, VyVal::default()); }
                        forra = Some((djuren, if g_vyer.contains(&vy) { gx } else { f64::NAN }));
                        continue;
                    }
                }
                sist_vy = ("", 0.);
                forra = Some((vec![], f64::NAN));   // efter öppningen och helbilden glider nästa vy in
            }
            k.plan(rader.duration);
            let n = (rader.duration * FPS as f64) as usize;
            ((0..=n).map(|i| k.vid(i as f64 / FPS as f64)).collect::<Vec<_>>(), (0..=n).map(|i| k.aktiv(i as f64 / FPS as f64)).collect::<Vec<_>>(), k.iris)
        };

        // rad 26–27: kameran följer kycklingen (Sanna 21/12 "camera follow chick"): lyfts med den när den klättrar upp och står
        // på toppen (så att huvudet inte klipps), och glider med i x när den åker ner, mjukt efter
        let mut kam = kam;
        let rk = &fig.iter().find(|f| f.d == Djur::Kyc).unwrap().rigg;
        let (mut xs, mut ys) = (0., 0.);
        for i in 0..rader.rad.len() {
            let r = &rader.rad[i];
            if r.id != "26" && r.id != "27" { continue; }
            let Some(pl) = plan[i].iter().find(|f| f.d == Djur::Kyc) else { continue };
            let (f0, f1) = ((r.s * FPS as f64).ceil() as usize, (((r.s + r.d) * FPS as f64) as usize).min(kam.len() - 1));
            let bas = kam[f0].mal[0];
            if r.id == "26" { xs = 0.; }
            for f in f0..=f1 {
                let t = f as f64 / FPS as f64;
                let p = djur::lage(rk, pl, r, t, &td).pos;
                let wx = if r.id == "27" { mjuk((t - r.s - 3.6) / 0.5) } else { 0. };
                xs += (mix(0., p[0] + 0.05 - bas, wx) - xs) * 0.14;
                ys += (0.55 * p[1] - ys) * 0.1;
                kam[f].pos[0] += xs; kam[f].mal[0] += xs;
                kam[f].pos[1] += ys; kam[f].mal[1] += ys;
            }
        }

        // rad 15 och 17: kameran följer kaninen när den springer, mjukt efter
        let rk = &fig.iter().find(|f| f.d == Djur::Kanin).unwrap().rigg;
        let mut efter: f64 = 0.;
        for i in 0..rader.rad.len() {
            let r = &rader.rad[i];
            if r.id == "16" {
                // glidet till 16 börjar där kameran var när 15 slutade, inte där vyn hade stått utan att följa
                for f in (r.s * FPS as f64).ceil() as usize..=((r.s + r.d) * FPS as f64) as usize {
                    let d = efter * (1. - mjuk((f as f64 / FPS as f64 - r.s) / 0.9));
                    kam[f].pos[0] += d; kam[f].mal[0] += d;
                }
            }
            if r.id != "15" && r.id != "17" { continue; }
            let Some(pl) = plan[i].iter().find(|f| f.d == Djur::Kanin) else { continue };
            let (f0, f1) = ((r.s * FPS as f64).ceil() as usize, (((r.s + r.d) * FPS as f64) as usize).min(kam.len() - 1));
            let mut dx = None;
            if r.id == "17" { efter = 0.; }
            for f in f0..=f1 {
                let t = f as f64 / FPS as f64;
                // lite före kaninen i farten, aldrig utanför sidans kant
                let vill = (djur::lage(rk, pl, r, t, &td).pos[0] - if r.id == "15" { 0.05 } else { 0. }).clamp(-0.6, 0.6) - kam[f].mal[0];
                let d = match dx { None => if r.id == "17" { vill } else { 0. }, Some(d) => d + (vill - d) * 0.09 };
                dx = Some(d); if r.id == "15" { efter = d; }
                kam[f].pos[0] += d; kam[f].mal[0] += d;
            }
        }

        // radions teckning: bildens px → världen (radiokortets yta), sedan → skärmen per bildruta
        let kritan = {
            let kams: Vec<Camera> = kam.iter().map(kamera_av).collect();
            let r = Ruta { ox: 20., oy: 20., w: 764., h: 638., W: 804., H: 678. };
            let w = RH * 764. / 638.;
            let varld = move |ix: f64, iy: f64| v3(RADIO[0] + mix(-w / 2., w / 2., (ix - r.ox) / r.w), SIDA + mix(RH, 0., (iy - r.oy) / r.h), RADIO[1] + 0.002);
            let (cx, cy, dd) = (r.W / 2., r.H / 2., r.W / 4.);
            let aff: Vec<[f64; 6]> = kams.iter().map(|c| {
                let ([x0, y0], [x1, y1], [x2, y2]) = (skarm(c, varld(cx, cy)), skarm(c, varld(cx + dd, cy)), skarm(c, varld(cx, cy + dd)));
                let (a, b2, c_, e) = ((x1 - x0) / dd, (y1 - y0) / dd, (x2 - x0) / dd, (y2 - y0) / dd);
                [a, b2, c_, e, x0 - a * cx - c_ * cy, y0 - b2 * cx - e * cy]
            }).collect();
            let drag = kr::kontur(&std::fs::read_to_string(format!("{dir}/data/radio-kontur.json")).expect("radio-kontur.json"));
            let mut k = Kritan::new();
            k.teckning("radio", "radio.png", &drag, r, move |t| aff[((t * FPS as f64).round() as usize).min(aff.len() - 1)], rt, fyll, [-170., -40.], "hsl(40 70% 30%)");
            k
        };
        let namn = env!("CARGO_PKG_NAME").to_string();
        Self { rader, plan, vila, td, ljud, namn, scen, renderer: bild::renderer(), fall, kort, kam, skarpa, iris, parmen, sol, moln, molnskugga, traktor,
            radio, rskugga, sandskugga, fig, kritan, upp: oppna + 1.5, stang, radio_klar: fyll[1] }
    }

    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, &self.namn) }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let mut s = self.scen.clone();
        s[self.parmen].rotation = euler(self.fall.parm(t) as f32, 0., 0.);
        for (nod, k) in &self.kort {
            let e = self.fall.e(k, t, None);
            let (rx, y) = vik(k, e);
            s[nod.id].rotation = euler(rx as f32, 0., 0.);
            s[nod.id].position.y = y as f32;
            if let Some(f) = nod.flik { s[f].visible = flik_syns(e); }
            let skriv = e > 0.3;
            for id in std::iter::once(nod.id).chain(s.descendants(nod.id)) { if let Some(m) = s[id].material_mut() { m.depth_write = skriv; } }
        }
        if let Some(sol) = self.sol { s[sol].visible = true; }
        uppslag::moln(&mut s, &self.moln, t);
        if let Some(m) = self.molnskugga { s[m].position = v3(0.5 * (2. * PI * t / 70. + 0.6).sin(), SIDA + 0.0006, 0.05 + 0.25 * (2. * PI * t / 110.).sin()); }
        // korten (djuren, radion, traktorn) reser sig när boken öppnas och fälls ner när den stängs
        let res = |t: f64| if t < self.upp + 0.35 { PI / 2. * (1. - mjuk((t - self.upp) / 0.35)) } else if t >= self.stang + 0.15 { PI / 2. * mjuk((t - self.stang - 0.15) / 0.3) } else { 0. };
        if let Some((n, sk)) = self.traktor {
            let k = mjuk((t - self.upp - 0.1) / 0.3) * (1. - mjuk((t - self.stang - 0.1) / 0.3));
            s[n].visible = k > 0.01; s[n].scale = sk * (k * pop(t, self.upp + 0.3)) as f32;
        }

        let c = self.kam[((t * FPS as f64).round() as usize).min(self.kam.len() - 1)];
        let (pos, mal) = (v(c.pos), v(c.mal));
        let kamera = kamera_av(&c);
        let px = |p: Vec3, e: f64| { let d = (p - pos).dot((mal - pos).normalize()).max(0.1); HEIGHT as f64 / 2. / (d as f64 * (c.fov.to_radians() / 2.).tan()) * e };

        // raden som gäller: under stängningen står djuren kvar som på sista raden
        let i = self.rader.rad.iter().rposition(|r| r.s <= t + 1e-4).unwrap_or(0);   // t är f32: utan marginalen byter djuren en ruta efter kameran när raden börjar exakt på en ruta (en 5067)
        let i = if self.rader.rad[i].id == "55" { i - 1 } else { i };
        let rad = &self.rader.rad[i];
        let mut ov: Vec<Svgr<'a>> = vec![];
        let mut fokus_fig = None;

        for fg in &self.fig {
            let fid = fg.kort.fram;
            let mot = self.plan[i].first().map(|f| f.x);
            let lage = if let Some(pl) = self.plan[i].iter().find(|f| f.d == fg.d) { Some((pl, djur::lage(&fg.rigg, pl, rad, t, &self.td))) }
                else { self.vila[i].iter().find(|(f, _)| f.d == fg.d).map(|(f, j)| (f, djur::vila(&fg.rigg, f, &self.rader.rad[*j], t, &self.td, mot))) };
            let Some((pl, Lage { pos: p, f, p: pose, damm, spade, dingel })) = lage else { s[fid].visible = false; s[fg.skugga].visible = false; continue };
            let w = [p[0], SIDA + 0.003 + p[1], p[2] + djup(fg.d)];
            let rx = res(t);
            s[fid].visible = rx < 1.5; s[fid].position = v3(w[0], w[1], w[2]); s[fid].rotation = euler(rx as f32, 0., 0.);
            if fokus_fig.is_none() && self.plan[i].iter().any(|f| f.d == fg.d) { fokus_fig = Some(v3(w[0], w[1] + FH / 2., w[2])); }
            let skala = px(v3(w[0], w[1] + FH / 2., w[2]), fg.e);
            let svg = match fg.d {
                Djur::Kanin => {
                    // spaden står nästan rakt oavsett armen och tippar utåt när den lyfter sand
                    let skopa = spade.map_or(0., |u| (PI * u).sin());
                    // en klick sand på bladet från att spaden går upp tills den kastas (sanden())
                    let sandop = spade.map_or(0., |u| mjuk((u - 0.12) / 0.1) * (1. - mjuk((u - 0.36) / 0.08)));
                    let arm = -(8. * (1. - pose.armar[1].abs() / 30.).max(0.) + pose.armar[1]);
                    let spadtr = format!("translate(872 632) rotate({:.2}) scale(0.32) translate(-512 -100)", mix(-4., -26., skopa) - arm);
                    let lagg = move |pl: kanel::Plats| -> Svgr<'a> {
                        // spaden med bladet ner i sanden; tassen ritas en gång till ovanpå handtaget, så att den håller i det
                        let tass = match ctx.get_image("kanel-arm-r.png") {
                            Some(im) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" />),
                            None => Svgr::empty(),
                        };
                        match (pl, spade) {
                            (kanel::Plats::Arm(1), Some(_)) => match ctx.get_image("spade.png") {
                                Some(im) => fframes::svgr!(<g><g transform={spadtr.clone()}><image href={im.href()} width="1024" height="1024" />
                                        <path d="M385 640 Q400 560 455 545 Q512 505 570 548 Q628 565 640 640 Q512 700 385 640Z" fill="#E3C188" stroke="#C9A263" stroke-width="10" opacity={sandop} /></g>
                                    {tass.clone()}</g>),
                                None => Svgr::empty(),
                            },
                            _ => Svgr::empty(),
                        }
                    };
                    kanel::rita(ctx, &f, &pose, skala, t, &kanel::Tillagg { lagg: &lagg, byt_ben: [false, false] })
                }
                Djur::Lamm => ludde::rita(ctx, &f, &pose, skala, t, &ludde::Tillagg { sak: None }),
                Djur::Kyc => { let lagg = |pl: pip::Plats| -> Svgr<'a> { match (pl, dingel) { (pip::Plats::FramArm(0), Some(v)) => sittben(ctx, v), _ => Svgr::empty() } }; pip::rita(ctx, &f, &pose, skala, t, &pip::Tillagg { lagg: &lagg }) }
            };
            fg.kort.satt(&mut s, ctx, svg, TON, 1.);
            if fg.d == Djur::Kanin { if let Some(m) = s[self.sandskugga].material_mut() { m.opacity = if pl.akt == Akt::Grav { (0.9 * (1. - k01((p[2] - pl.z) / 0.08))) as f32 } else { 0. }; } }
            // kontaktskuggan: krymper när djuret är uppe (hopp, stegen, rutschkanans topp), ingen i sandlådan
            let hgt = p[1]; let k = if pl.akt == Akt::Grav && p[2] < 0.2 { 0. } else { 1. - 0.6 * k01((hgt - 0.002) / 0.13) };   // skuggan ligger kvar (svagare, mindre) i hoppet
            s[fg.skugga].visible = rx < 0.3 && k > 0.02;
            // en hel, mjuk oval runt fötterna: större och djupare än förut, mest framför fötterna så att den inte blir en tunn skiva
            // under dem (Sanna 21/12 "shadow on ground is still clipped"); i hoppet krymper den lite och blir svagare
            let sk = 0.7 + 0.3 * k;
            s[fg.skugga].position = v3(w[0], SIDA + 0.0045, w[2] + 0.4 * 0.0575 * FH / 0.335 * sk); s[fg.skugga].scale = Vec3::splat(sk as f32);
            if let Some(m) = s[fg.skugga].material_mut() { m.opacity = (1.5 * k * FOTK) as f32; }
            let e1 = px(v3(w[0], SIDA, w[2]), 1.);   // px per världsenhet vid djuret
            if damm != 0. { ov.extend(dammet(t, skarm(&kamera, v3(w[0] - 0.05 * damm.signum(), SIDA + 0.008, w[2] + 0.01)), e1, damm)); }
            if let Some(u) = spade { ov.extend(sanden(u, skarm(&kamera, v3(w[0] + 0.135, SIDA + 0.12, w[2] + 0.02)), e1)); }
        }

        // radion: poppar upp när kritan fyllt den, noterna stiger medan låten går
        let rk = t >= self.radio_klar && t < self.stang + 0.5;
        s[self.radio].visible = rk;
        if rk {
            s[self.radio].position = v3(RADIO[0], SIDA, RADIO[1]);
            s[self.radio].rotation = euler(res(t) as f32, 0., 0.);
            let takt = 1. + 0.025 * (2. * PI * self.td.slag(t).max(0.)).cos().max(0.) * bump(self.td.musik, self.td.musik + 18., t, 0.5);
            s[self.radio].scale = Vec3::splat((pop(t, self.radio_klar) * takt) as f32);
            s[self.rskugga].visible = res(t) < 0.3;
            if let Some(m) = s[self.rskugga].material_mut() { m.opacity = (0.8 * mjuk((t - self.radio_klar) / 0.5)) as f32; }
            let kn = bump(self.td.musik, self.td.musik + 18., t, 0.6);
            if kn > 0.01 { ov.extend(noterna(t, skarm(&kamera, v3(RADIO[0] + 0.02, SIDA + RH + 0.01, RADIO[1])), px(v3(RADIO[0], SIDA, RADIO[1]), 1.), kn)); }
        } else { s[self.rskugga].visible = false; }

        ov.push(self.kritan.rita(ctx, t));
        ov.push(glimt(t, self.radio_klar, skarm(&kamera, v3(RADIO[0], SIDA + RH * 0.6, RADIO[1] + 0.02)), 70., 4, 30.));
        if let Some((t0, cc)) = self.iris { ov.extend(kritiris(t, t0, skarm(&kamera, v(cc)))); }

        let sk = self.skarpa[((t * FPS as f64).round() as usize).min(self.skarpa.len() - 1)];
        let fokus = bild::fokus(&kamera, pos, mal, v(sk.mal), fokus_fig);
        let kamera = kamera.bokeh(fokus as f32, (sk.ap * 1.8) as f32, (sk.blur * 1.5) as f32);
        (self.renderer.render(&s, &kamera), fframes::svgr!(<g>{ov}</g>))
    }
}

/// kycklingens ben när den sitter på en kant: benets bild från knäet och ner, som hänger från ett runt lår framför magen
fn sittben<'a>(ctx: &FFramesContext<'a, '_>, v: [f64; 2]) -> Svgr<'a> {
    let ben: Vec<Svgr<'a>> = [("pip-leg-l.png", 437., v[0]), ("pip-leg-r.png", 603., -v[1])].iter().map(|&(fil, x, grader)| {
        let Some(im) = ctx.get_image(fil) else { return Svgr::empty() };
        let tr = format!("translate(0 -14) rotate({grader:.2} {x} 812)");
        fframes::svgr!(<g>
            <g transform={tr}><image href={im.href()} width="1024" height="1024" clip-path="url(#knaet)" /></g>
            <ellipse cx={x} cy="800" rx="52" ry="40" fill="#F0BB38" stroke="#D3931F" stroke-width="7" />
        </g>)
    }).collect();
    fframes::svgr!(<g><clipPath id="knaet"><rect x="0" y="826" width="1024" height="198" /></clipPath>{ben}</g>)
}

/// dammet bakom fötterna när kaninen springer: små moln som blir kvar och tonar bort, ett nytt var 0,18 s; e = px per världsenhet
fn dammet<'a>(t: f64, [x, y]: [f64; 2], e: f64, fart: f64) -> Vec<Svgr<'a>> {
    let n = (t / 0.18).floor();
    (0..4).map(|j| {
        let alder = t - (n - j as f64) * 0.18; let u = alder / 0.72;
        let r = e * 0.013 * (0.5 + 0.9 * u); let op = 0.8 * (1. - mjuk(u)).max(0.);
        let (cx, cy) = (x - fart * e * alder, y - e * 0.012 * u);
        // ett litet moln av tre bollar i en färg
        fframes::svgr!(<g transform={format!("translate({cx:.1} {cy:.1}) scale({r:.2})")} opacity={format!("{op:.3}")} fill="#F1E8D4">
            <path d="M-1.9 0.5 A0.75 0.75 0 0 1 -1.2 -0.45 A1 1 0 0 1 0.6 -0.75 A0.8 0.8 0 0 1 1.8 0.5 Z" stroke="#F1E8D4" stroke-width="0.3" stroke-linejoin="round" />
        </g>)
    }).collect()
}
/// sanden som stänker när spaden lyfter (skopans fas 0,35–0,8)
fn sanden<'a>(u: f64, [x, y]: [f64; 2], e: f64) -> Vec<Svgr<'a>> {
    let k = (u - 0.35) / 0.45; if !(0. ..1.).contains(&k) { return vec![]; }
    let op = 1. - mjuk((k - 0.6) / 0.4);
    [(-0.6, 1.0, 0.007), (-0.2, 1.3, 0.006), (0.3, 1.15, 0.008), (0.7, 0.9, 0.005), (0.1, 1.5, 0.005), (-0.9, 0.8, 0.006)].iter().map(|&(vx, vy, r)| {
        let (cx, cy) = (x + e * 0.06 * vx * k, y - e * (0.07 * vy * k - 0.09 * k * k));
        fframes::svgr!(<circle cx={format!("{cx:.1}")} cy={format!("{cy:.1}")} r={format!("{:.1}", e * r * 0.6)} fill="#E3C188" stroke="#C9A263" stroke-width="1.5" opacity={format!("{op:.3}")} />)
    }).collect()
}
/// noterna över radion: tre åttondelsnoter som stiger, vickar och tonar bort, en ny var 0,9 s
fn noterna<'a>(t: f64, [x, y]: [f64; 2], e: f64, k: f64) -> Vec<Svgr<'a>> {
    let n = (t / 0.9).floor();
    (0..3).map(|j| {
        let i = n - j as f64; let u = (t - i * 0.9) / 2.7;
        let s = e * 0.0006;   // nottecknets 0–50 px → världen
        let dx = e * 0.035 * ((i * 1.7).sin()) + e * 0.01 * (2. * PI * u).sin();
        let (cx, cy) = (x + dx, y - e * 0.09 * u);
        let op = k * mjuk(u / 0.15) * (1. - mjuk((u - 0.6) / 0.4));
        let farg = ["#3FA7A0", "#E8453C", "#F5A623"][(i.rem_euclid(3.)) as usize];
        let tr = format!("translate({cx:.1} {cy:.1}) scale({s:.4}) rotate({:.1})", 12. * (2. * PI * u * 1.5).sin());
        fframes::svgr!(<g transform={tr} opacity={format!("{op:.3}")}>
            <path d="M-14 10 a12 9 -20 1 0 24 -6 a12 9 -20 1 0 -24 6 M8 4 L8 -44 Q20 -36 26 -22" fill={farg} stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke" />
            <path d="M8 4 L8 -44 Q20 -36 26 -22" fill="none" stroke={farg} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect()
}

/// ramen: bilden genom BONDGARD-graderingen, den grå vinjetten (097), överlägget
fn ram<'a>(bild: &fframes::media::ImageData<'static>, ov: Svgr<'a>) -> Svgr<'a> {
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
        <defs>
            <radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%">
                <stop offset="55%" stop-color="#1E2028" stop-opacity="0" />
                <stop offset="100%" stop-color="#1E2028" stop-opacity="0.10" />
            </radialGradient>
            <filter id="gradering" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values={GRADERING} />
                <feColorMatrix type="saturate" values="1.1" />
                <feComponentTransfer><feFuncR type="linear" slope="1.05" intercept="-0.05" /><feFuncG type="linear" slope="1.05" intercept="-0.05" /><feFuncB type="linear" slope="1.05" intercept="-0.05" /></feComponentTransfer>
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
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.rader.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (bild, ov) = self.bild(frame.seconds() as f64, ctx);
        ram(&bild, ov)
    }
}
