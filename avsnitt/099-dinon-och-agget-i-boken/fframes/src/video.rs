//! 099 Dinon och ägget i fframes: dinodalen ur data/scen.glb (exportera-scen.mjs, dal.rs får den att leva) och allt som rör sig
//! ur Rust, rad för rad efter scener/boken/boken.js bildruta(t): titeln, bron, ringarna, ägget vi bär, äggen i boet och skalen,
//! de fem små (fyrben), lila dinon (disa på sitt kort), bladet, skenen, kritan, siffrorna, kameran och kritringen. Ljudet ur raderna (ljud099).
//! v2 (manus-v2-forslag.md, bara här): raderna ur rader-v2.mjs, stenen, ögat i ägget (18b), mamma (mamma.rs) och långhalsen som går ut ur bild.
use crate::dal::Dal;
use crate::lila::disa_fp;
use crate::mamma::{Lage, MX, MZ, Mamma};
use crate::tider::*;
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, skarm, v};
use kritan::disa::{self, Tillagg};
use kritan::figur::FigurKort;
use kritan::fyrben::{self, Fyrben, Stall};
use kritan::kamera::{Kam, Kamera, Skarpa, V3, VyVal};
use kritan::kritan_ritar::{self as kr, Kritan, Ruta, glimt};
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use kritan::rader::bump;
use kritan::rigg::{Rigg, mjuk};
use kritan::varld::Varld;
use std::f64::consts::PI;
use std::sync::Arc;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

/// dalens ljus (ljuset(scen, { himmel: ['#FFF9F0', '#A9CDB8', 2.0], sol: ['#FFEFD2', 2.5], moln: 0.22 })): passad med prov/passa.py mot three.js
/// vid elva tider (2026-12-18, utjämnat fel 4,5 → 3,6 av 255; Rust var 3–6 för mörkt i grönt)
const GRADERING: &str = "1.0281 0.0212 -0.0326 0 -0.0079  -0.0340 1.0882 -0.0303 0 -0.0101  -0.0272 0.0103 1.0358 0 -0.0064  0 0 0 1 0";
/// lila dinons ton (kortets färg): som three.js utan egen matris
const DISA_TON: &str = "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0";
/// figurKort { fot: 921, topp: 161, hojd: 0.26 }
const HOJD: f64 = 0.26 * STOR;
/// v2: så mycket boet sjunker ner i marken (m), så att kortets nedre kant göms
const BO_SJUNK: f32 = 0.008;
const ENHET: f64 = HOJD / (disa::FOTTER - disa::TOPP);
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
const GSTYRKA: [f64; 3] = [0.6, 0.38, 0.5];
const SKEN: [&str; 3] = ["agg", "bo", "bro"];
const TILT: [f64; 5] = [-5., 4., -3., 5., -4.];

pub fn ljudmapp(l: &[Ljud]) -> std::path::PathBuf { ljud::ljudmapp(l, ROT, "bok099") }
fn kamera_av(c: &Kam) -> Camera { Camera::perspective(c.fov as f32).position(v(c.pos)).look_at(v(c.mal)).clip(0.05, 60.) }
fn v3(x: f64, y: f64, z: f64) -> Vec3 { vec3(x as f32, y as f32, z as f32) }
fn bild_tex(data: &str, fil: &str) -> Arc<Texture> {   // GLB:ns kort läser bilden med v uppåt: vänd PNG:n
    let b = image::imageops::flip_vertical(&Varld::bild(data, fil));
    Arc::new(Texture::from_rgba8(b.width(), b.height(), b.as_raw(), true))
}

/// boken.js VY (storyboardens vyer) och kameran (kamera() med fovGlid, GLIDER, irisVid)
fn kameran(td: &Tider) -> Kamera<'static> {
    let blur = |n: &str| match n { "himmel" => 0.001, "hel" | "hel26" | "ut" => 0.002, "glid" | "bo" => 0.003, "rader" => 0.0015,
        "agg" | "dino" | "bonara" | "sovnara" | "vatten" | "slut" => 0.006, "bron" => 0.005, "tradet" | "tradut" | "mammahel" | "mammabo" => 0.002, _ => 0.004 };
    let mut k = Kamera::ny(blur, |_, _| 0., true);
    fn vy(x: f64, y: f64, avst: f64, mx: f64, my: f64, z: f64) -> impl Fn(Option<V3>) -> (V3, V3, f64) { move |_| ([x, Y0 + y, z + avst], [mx, Y0 + my, z], 30.) }
    let bc = td.bc;
    k.lagg("himmel", |_| ([0., Y0 + 2.2, 3.4], [0., Y0 + 3.0, -3.], 30.));
    k.lagg("hel", |_| ([0.1, Y0 + 0.62, 3.0], [0.1, Y0 + 0.5, -0.6], 34.));
    k.lagg("hel26", |_| ([0.45, Y0 + 0.62, 3.0], [0.45, Y0 + 0.5, -0.6], 34.));
    k.lagg("ut", |_| ([0.1, Y0 + 0.75, 3.35], [0.1, Y0 + 0.55, -0.6], 34.));
    // vyerna nära lila dinon följer hennes storlek (STOR)
    // v5 (Sanna 0:23, "raise camera"): högre, så att hon har luft över huvudet och busken bakom stenarna syns
    k.lagg("agg", vy(DINO.0 + 0.14, 0.27 * STOR, 0.68 * STOR, DINO.0 + 0.14, 0.135 * STOR, DINO.1));
    k.lagg("dino", vy(DINO.0 + 0.1, 0.24 * STOR, 1.0 * STOR, DINO.0 + 0.1, 0.16 * STOR, DINO.1));
    k.lagg("glid", vy(0.35, 0.42, 2.0, 0.35, 0.28, 0.1));
    k.lagg("bo", vy(BO.0 - 0.1, 0.32, 1.3, BO.0 - 0.1, 0.17, BO.1 + 0.2));
    k.lagg("bonara", vy(BO.0 - 0.1, 0.36, 0.95, BO.0 - 0.1, 0.155, BO.1));
    k.lagg("sovnara", vy(BO.0 + bc + 0.05, 0.34, 0.85, BO.0 + bc + 0.05, 0.155, BO.1));
    k.lagg("vatten", vy(0.05, 0.3 * STOR, 1.05 * STOR, 0.05, 0.14 * STOR, DINO.1));
    k.lagg("bron", vy(BL.0, 0.36, 1.45, BL.0, 0.18, BL.1));
    k.lagg("rader", vy(BO.0 - 0.14, 0.62, 1.15, BO.0 - 0.14, 0.1, BO.1 + 0.27));
    k.lagg("tag", vy(1.32, 0.38, 1.7, 1.32, 0.2, 0.45));
    k.lagg("saker", vy(0.72, 0.4, 1.75, 0.72, 0.2, 0.05));
    k.lagg("slut", vy(DV[0], 0.24 * STOR, 1.05 * STOR, DV[0], 0.15 * STOR, DV[1]));
    // v2: palmen (växt 5) med bladen högt upp, mamma
    k.lagg("tradet", |_| ([1.3, Y0 + 0.42, 1.25], [1.78, Y0 + 0.95, -0.55], 30.));
    k.lagg("tradut", |_| ([1.15, Y0 + 0.55, 2.2], [1.25, Y0 + 0.52, -0.1], 34.));
    k.lagg("foten", vy(1.75, 0.3, 1.3, 1.82, 0.22, MZ));
    k.lagg("ansikte", |_| ([MX - 0.4, Y0 + 1.08, MZ + 1.1], [MX - 0.3, Y0 + 1.18, MZ], 30.));
    // v5 (Sanna: "mama head get clipped at top at trees"): högre, så att huvudet får plats när hon sträcker sig upp i palmen (26i)
    k.lagg("mammahel", |_| ([1.5, Y0 + 1.0, 3.1], [1.55, Y0 + 0.78, 0.], 36.));
    k.lagg("puff", |_| ([1.0, Y0 + 0.45, 1.6], [1.05, Y0 + 0.25, 0.15], 30.));
    // v5 (Sanna: "mama head get clipped at top at trees"): längre bort och högre, så att hela huvudet syns framför palmerna (27–28)
    k.lagg("mammabo", |_| ([1.4, Y0 + 0.72, 2.25], [1.4, Y0 + 0.45, 0.], 32.));
    k.lagg("mammasover", |_| ([1.45, Y0 + 0.38, 1.0], [1.55, Y0 + 0.28, MZ], 30.));
    let glider = |id: &str| match id { "02" => (0.1, 3.2), "03" => (-0.7, 1.4), "05" => (-0.4, 1.4), "08" => (0.9, 2.6), "09" => (0., 1.4), "10" => (-0.5, 1.4), "11" => (-0.1, 1.4),
        "15" => (-0.3, 1.7), "16" => (0., 1.5), "21" => (0.2, 1.6), "23" => (0., 1.4), "25" => (-0.1, 1.8), "26" => (0.2, 1.8), "27" => (-0.3, 1.8), "29" => (0., 1.6),
        "30" => (0., 1.5), "31" => (0., 1.4), "32" => (0., 1.5), "33" => (0., 1.4),
        "25b" | "26d" | "26e" => (0., 1.4), "26c" => (0.35, 1.6), "26g" => (-1.2, 1.2), "26h" => (0.2, 2.8), "26i" | "26j" => (0.1, 1.6), "26k" => (0., 1.3), "31b" => (0., 1.2), _ => (0., 1.5) };
    let mut forra = "himmel".to_string();
    for r in &td.rad {
        if r.id == "01" { k.vy(0., "himmel", None, VyVal::default()); continue; }
        let namn = match r.id.as_str() { "31" => Some("sovnara".to_string()), _ => td.vy.get(&r.id).cloned() };
        let Some(namn) = namn else { continue }; if namn == forra { continue; } forra = namn.clone();
        let (o, d) = glider(&r.id); k.glid(r.s + o, d, &namn, None);
    }
    k.plan(td.duration);
    k
}

/// kritringen (uppslag.js kritiris med irisVid: egna tider [0, 1,1, 2,1, 3,0], ring 250, len: jämn ring utan boil). t0 = när den börjar
fn kritring<'a>(t: f64, t0: f64, [cx, cy]: [f64; 2]) -> Option<Svgr<'a>> {
    let (e, [i0, i1, i2, i3], r0, ring0) = (t - t0, [0., 1.1, 2.1, 3.0], 1400., 250.);
    let r = if e < i0 { r0 } else if e < i2 { r0 + (ring0 - r0) * mjuk((e - i0) / (i1 - i0)) } else { ring0 * (1. - mjuk((e - i2) / (i3 - i2))) };
    if r >= r0 { return None; }
    let n = 720;
    let ring = (0..=n).map(|j| { let a = j as f64 / n as f64 * 2. * PI; let rr = r * (1. + 0.007 * (3. * a + t * 0.5).sin() + 0.008 * (5. * a - t * 0.4).sin());
        format!("{:.1} {:.1}", cx + rr * a.cos(), cy + rr * a.sin()) }).collect::<Vec<_>>().join("L");
    let ring = format!("M{ring}Z");
    let svart = if r > 1. { format!("M-50 -50H1970V1130H-50Z {ring}") } else { "M-50 -50H1970V1130H-50Z".to_string() };
    let bredd = format!("{:.1}", (r / 4.).min(14.));
    Some(fframes::svgr!(<g>
        <path d={svart} fill="#101010" fill-rule="evenodd" />
        {if r > 1. { fframes::svgr!(<path d={ring} fill="none" stroke="#fff8e0" stroke-width={bredd} stroke-linejoin="round" />) } else { Svgr::empty() }}
    </g>))
}

/// 099:s ram: som bild::ram men med scenens egen vinjett (CSS: radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(18,26,58,0.13)), farthest-corner)
fn ram<'a>(b: &fframes::media::ImageData<'static>, ov: Svgr<'a>) -> Svgr<'a> {
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
        <defs>
            <radialGradient id="vinjett" gradientUnits="userSpaceOnUse" cx="960" cy="486" r="1516" gradientTransform="translate(960 486) scale(1 0.50633) translate(-960 -486)">
                <stop offset="55%" stop-color="rgb(18,26,58)" stop-opacity="0" />
                <stop offset="100%" stop-color="rgb(18,26,58)" stop-opacity="0.13" />
            </radialGradient>
            <filter id="gradering" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values={GRADERING} />
            </filter>
        </defs>
        <rect width="1920" height="1080" fill="#E9D9C2" />
        <image href={b.href()} x="0" y="0" width="1920" height="1080" filter="url(#gradering)" />
        <rect width="1920" height="1080" fill="url(#vinjett)" />
        {ov}
    </svg>)
}

/// Ett ägg i boet: kortet, skalets topp och botten, bilden hel och sprucken
struct Agg { egg: NodeId, topp: NodeId, botten: NodeId, hel: Arc<Texture>, spr: Arc<Texture> }

pub struct Boken {
    pub ljud: Vec<Ljud>,
    scen: Scene,
    dal: Dal,
    renderer: Renderer,
    td: Tider,
    rigg: Rigg,
    kam: Vec<Kam>,
    skarpa: Vec<Skarpa>,
    figur: FigurKort,
    kontakt: NodeId,
    titel: NodeId,
    bokstaver: Vec<NodeId>,
    bron: NodeId,
    bron_flik: Option<NodeId>,
    ringar: [NodeId; 2],
    agg: Vec<Agg>,
    aggskugga: NodeId,
    sma: Vec<Fyrben>,
    sma_kort: Vec<(NodeId, NodeId, NodeId)>,
    blad: NodeId,
    sken: Vec<NodeId>,
    molnskugga: NodeId,
    boet: NodeId,
    kant: NodeId,
    kritan: Kritan<'static>,
    // v2
    sten: NodeId,
    mamma: Mamma,
    ring0: Vec3,
}

impl Boken {
    /// `sprak`: None = svenska, annars data/*-<sprak>.json (fframes/rader-v2.mjs --sprak)
    pub fn new(sprak: Option<&str>) -> Self {
        let x = sprak.map_or(String::new(), |s| format!("-{s}"));
        let dir = env!("CARGO_MANIFEST_DIR");
        let data = format!("{dir}/data");
        let las = |f: &str| std::fs::read_to_string(format!("{data}/{f}")).unwrap_or_else(|_| panic!("data/{f}"));
        let (rader, mal) = (las(&format!("rader{x}.json")), las(&format!("mal{x}.json")));
        let td = Tider::las(&rader, &mal);
        let ljud = ljud::las(&ljud_lista(&td, &rader, &mal, sprak), ROT);
        let mut v = Varld::las(&data);
        let dal = Dal::ny(&mut v, &data);
        if let Some(b) = v.json["bakgrund"].as_str() { v.scen.background = Background::Color(hex(b)); }
        // v6 (Sanna: "remove sun"): solen och dess strimmor är borta hela filmen
        for n in ["solen", "strimma 0", "strimma 1", "strimma 2"] { if let Some(id) = v.finns(n) { v.scen[id].visible = false; } }
        let ny_titel = sprak.map(|_| v.byt_titel(&format!("{data}/titel{x}"), &["titel"])[0]);
        let h = |n: &str| v.hitta(n);
        let (titel, bron, aggskugga, kontakt, blad, molnskugga, boet, kant) =
            (h("titel"), h("bron"), h("äggets skugga"), h("lila dinons skugga"), h("bladet"), h("molnskuggan"), h("boet"), h("boets kant"));
        let titel = ny_titel.unwrap_or(titel);
        let bokstaver = v.scen[titel].children().to_vec();
        let bron_flik = v.scen[bron].children().iter().copied().find(|&c| v.scen[c].as_mesh().is_some());
        let ringar = [h("vattenring 0"), h("vattenring 0.35")];
        let agg: Vec<Agg> = (0..ANTAL).map(|s| {
            let egg = h(&format!("ägg {s}"));
            let hel = v.scen[egg].as_mesh().and_then(|m| m.material.map.clone()).expect("äggets bild");
            Agg { egg, topp: h(&format!("skal {s}")), botten: h(&format!("skalbotten {s}")), hel,
                spr: bild_tex(&data, v.json["extra"][format!("ägg spricka {}", FARGI[s])].as_str().unwrap()) }
        }).collect();
        // de små: fyrben-riggen, kortens plattor ur fyrben (bilden läses rakt, inte vänd som GLB:ns), kontaktskuggan sitter kvar som barn
        let blek = |f: &str| { let p = |i: usize| u8::from_str_radix(&f[i..i + 2], 16).unwrap() as f64; format!("#{}", [1, 3, 5].map(|i| format!("{:02x}", (p(i) * 0.7 + 255. * 0.3).round() as u8)).concat()) };
        let sma: Vec<Fyrben> = FARG.iter().map(|f| Fyrben::ny(&format!("{ROT}/assets/rekvisita"), "dino", SH, Some(&blek(f)), (*f == "#F28DB2").then_some("#E0607A"))).collect();
        let sma_kort = (0..ANTAL).map(|i| {
            let (k, sk, zz) = (v.hitta(&format!("lilla dinon {}", i + 1)), v.hitta(&format!("skugga lilla dinon {}", i + 1)), v.hitta(&format!("sover {}", i + 1)));
            let [w, hh, dx, dy] = sma[i].kort();
            if let Some(m) = v.scen[k].mesh_mut() { m.geometry = Arc::new(Geometry::plane(w as f32, hh as f32).translate(dx as f32, dy as f32, 0.)); }
            let [w, hh, dx, dy] = sma[i].sov_kort();
            if let Some(m) = v.scen[zz].mesh_mut() { m.geometry = Arc::new(Geometry::plane(w as f32, hh as f32).translate(dx as f32, dy as f32, 0.)); }
            (k, sk, zz)
        }).collect();
        // skenen (sprites i three.js, additiva, utan djuptest): plattor mot kameran, som ritas närmare kameran så att marken inte klipper dem
        let glod = bild_tex(&data, v.json["extra"]["glöd"].as_str().unwrap());
        let sken = SKEN.iter().map(|n| { let mut m = Material::unlit(Rgb::WHITE).transparent().additive(); m.map = Some(glod.clone()); m.depth_write = false;
            let mut nod = Node::mesh(Geometry::plane(1., 1.), m).named(&format!("sken {n} fframes")); nod.visible = false; v.scen.add(nod) }).collect();
        // lila dinon: figurKort (origo i fötterna, ny textur ur riggen varje bildruta), ingen kastad skugga framifrån
        let figur = FigurKort::ny(&mut v.scen, "lila dinon", disa::VB, disa::FOTTER, ENHET, Rgb::WHITE);
        figur.skugga(&mut v.scen, 1.);
        // kameran för varje bildruta (Kamera håller closures och är inte Sync)
        let k = kameran(&td);
        let n = (td.duration * FPS as f64) as usize;
        let kam: Vec<Kam> = (0..=n).map(|i| k.vid(i as f64 / FPS as f64)).collect();
        let skarpa = (0..=n).map(|i| k.aktiv(i as f64 / FPS as f64)).collect();
        let kritan = kritan_099(&td, &v, &mal, &kam);
        // v2: stenen (26b) är dalens lilla sten (växt 17), en kopia som lila dinon kan bära
        // v2 (Sanna: "polish nest ... flush to the ground with brown around it"): boet sjunker en aning ner i marken, så att kortets
        // nedre vita kant göms, och jordfläcken ritas om här: en mjuk kritfläck i brunt mitt under boet (inte framför), mörkare där
        // boet står, med kritstreck och en mjuk, ojämn kant
        { let id = v.hitta("boet"); v.scen[id].position.y -= BO_SJUNK;
          let id = v.hitta("jorden runt boet"); let (w, h) = (512u32, 220u32);
          let hash = |a: f32, b: f32| ((a * 127.1 + b * 311.7).sin() * 43758.545).rem_euclid(1.);
          let mut px = Vec::with_capacity((w * h * 4) as usize);
          for y in 0..h { for x in 0..w {
              let (u, q) = ((x as f32 + 0.5) / w as f32 * 2. - 1., (y as f32 + 0.5) / h as f32 * 2. - 1.);
              let vin = q.atan2(u);
              let kant = 0.86 + 0.06 * (3. * vin + 0.7).sin() + 0.04 * (7. * vin + 2.).sin() + 0.025 * (13. * vin).sin();
              let r = (u * u + q * q).sqrt() / kant;
              let a = 1. - ((r - 0.9) / 0.07).clamp(0., 1.);   // landskap: skarp kritkant som sanden vid sjön, inte en mjuk fläck (den såg ut som en skugga under ett svävande bo)
              // kritstreck: korta vågräta drag och korn
              let streck = 0.5 + 0.5 * ((y as f32 * 0.9 + 3. * (x as f32 * 0.02).sin()).sin());
              let korn = hash(x as f32, y as f32);
              let mork = 0.;   // landskap: jämn jord, kullen står på den
              let ljus = 0.9 + 0.1 * streck - 0.08 * korn - 0.12 * mork;
              let c = [192. * ljus, 142. * ljus, 94. * ljus];
              let al = a * (0.86 + 0.14 * streck) * (0.92 + 0.08 * korn);
              px.extend_from_slice(&[c[0] as u8, c[1] as u8, c[2] as u8, (al.min(1.) * 255.) as u8]); } }
          let tex = Arc::new(Texture::from_rgba8(w, h, &px, true));
          v.scen[id].position = v3(BO.0, Y0 + 0.0012, BO.1 + 0.03); v.scen[id].scale = Vec3::new(0.9, 0.42, 1.);
          if let Some(m) = v.scen[id].material_mut() { m.map = Some(tex); m.opacity = 1.; m.depth_write = false; } }
        let sten = { let m = v.scen[v.hitta("växt 17")].as_mesh().expect("stenen"); let mut n = Node::mesh((*m.geometry).clone(), m.material.clone()).named("stenen fframes");
            n.position = v3(STEN[0], Y0, STEN[1]); n.scale = Vec3::splat(STENK as f32); v.scen.add(n) };
        let mamma = Mamma::ny(&mut v.scen, ROT, kontakt);
        let ring0 = v.scen[ringar[0]].position;
        // v2: bilden räknas i 2× (1,5 × 4/3) i stället för 1,5×, så strandkanten och sanden inte flimrar när kameran glider (Sanna 0:24)
        Self { ljud, scen: v.scen, dal, renderer: bild::renderer().scaled(4. / 3.), rigg: Rigg::disa(), kam, skarpa, figur, kontakt, titel, bokstaver, bron, bron_flik, ringar, agg, aggskugga,
            sma, sma_kort, blad, sken, molnskugga, boet, kant, kritan, sten, mamma, ring0, td }
    }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let td = &self.td;
        let s_ = |id: &str| td.s(id);
        let mut s = self.scen.clone();
        let r = td.rad_vid(t);
        self.dal.lev(&mut s, t as f32);
        // flygödlorna syns bara i de vida bilderna där inget ska gissas: öppningen, palmen (26c–26d2) och hej då. Passen byts när himlen inte är i bild.
        self.dal.flyg(&mut s, t as f32, [(0., s_("04"), [-0.9, 0.32, -3.24]), (s_("26c"), s_("26e") + 1.5, [-2.1, 1.6, -1.76]), (s_("28"), f64::MAX, [-1.6, 0.9, -3.0])]
            .into_iter().find(|p| t >= p.0 && t < p.1).map(|p| ((t - p.0) as f32, p.2)));
        // v2: mammas steg (26e–26g): växterna darrar till, och bilden skakar lite, mer ju närmare hon kommer
        let darr = td.darr(t);
        if darr != 0. { self.dal.darra(&mut s, t as f32, darr as f32); }
        self.dal.prassla(&mut s, td.prassel(t) as f32);
        // v2: långhalsen långt borta går ut ur bild åt höger under räkningen (20–25) och är borta sedan; nära är hon mamma
        { let (a, b) = (s_("20"), s_("25b")); let u = k01((t - a) / (b - a));
          self.dal.ga(&mut s, 6.5 * ease(u), 0.012 * (2. * PI * 0.55 * t).sin().abs() * bump(a, b, t, 0.8), t < b); }
        let mut c = self.kam[((t * FPS as f64).round() as usize).min(self.kam.len() - 1)];
        c.pos[1] += 0.0035 * darr; c.mal[1] += 0.0035 * darr;
        let (pos, mal) = (v(c.pos), v(c.mal));
        let kamera = kamera_av(&c);
        // titeln
        s[self.titel].visible = t < s_("02") + 2.6;
        if s[self.titel].visible { for (i, &o) in self.bokstaver.iter().enumerate() { let e = reser((t - 0.3 - i as f64 * 0.07) / 0.4); s[o].visible = e > 0.01; s[o].scale = Vec3::splat(e.max(0.01) as f32); } }
        // bron: syns när fyllningen är klar, gungar lite under lila dinons steg och på "Hej då, bron!"
        let (dx, dy, dz, gang) = td.disa_plats(t);
        let pa_bron = dz < 0.2 && dx > td.bro0 && dx < td.bro1;
        let syns = t >= td.brofyll[1];
        s[self.bron].visible = syns; if let Some(f) = self.bron_flik { s[f].visible = syns; }
        let rz = (if pa_bron { gang.map_or(0., |g| 0.004 * (PI * g.fas * 2.).sin() * g.k) } else { 0. }) + 0.008 * (2. * PI * 1.6 * (t - s_("30") - 0.3)).sin() * bump(s_("30") + 0.3, s_("30") + 1.6, t, 0.3);
        s[self.bron].rotation = Quat::from_rotation_z(rz as f32);
        // ringarna
        // ringarna: tån i 10, och v2: mammas steg i 26f (på sjön bakom boet)
        let sjo = v3(SJO[0], self.ring0.y as f64, SJO[1]);
        // v2 (Sanna: "more anticipation"): ringarna växer med stegen, från ett litet krusande långt bort till stora ringar
        let plask: Vec<(f64, Vec3, f64)> = std::iter::once((s_("10") + 0.3, self.ring0, 1.)).chain(td.mammas_steg().into_iter().filter(|st| st.0 < s_("26g")).map(|(t0, k)| (t0, sjo, 1.2 + 2.4 * k))).collect();
        for (j, &m) in self.ringar.iter().enumerate() {
            let akt = plask.iter().rev().find(|p| { let u = (t - p.0 - [0., 0.35][j]) / 1.6; u > 0. && u < 1. });
            s[m].visible = akt.is_some();
            if let Some(&(t0, pos, k)) = akt { let u = (t - t0 - [0., 0.35][j]) / 1.6; s[m].position = pos;
                s[m].scale = Vec3::splat(((0.015 + 0.07 * u) * k) as f32); if let Some(mm) = s[m].material_mut() { mm.opacity = (0.8 * (1. - u)) as f32; } } }
        // ägget vi bär
        let b = td.burna(t);
        let byt = |s: &mut Scene, id: NodeId, tex: &Arc<Texture>| if let Some(m) = s[id].material_mut() { m.map = Some(tex.clone()); };
        let burna = &self.agg[CS];
        if let Some([x, y, z, th, k]) = b {
            s[burna.egg].visible = t >= td.aggfyll[1]; byt(&mut s, burna.egg, &burna.hel);
            // v2 (Sanna 0:41): när hon håller ägget ritas det på hennes kort, mellan kroppen och armarna framför, så att tassarna
            // ligger runt det och det följer magen när hon andas och vänder sig
            if halls(td, t) { s[burna.egg].visible = false; }
            s[burna.egg].position = v3(x, Y0 + y, z); s[burna.egg].rotation = Quat::from_rotation_z(th as f32); s[burna.egg].scale = Vec3::splat(k as f32);
            let golv = if z < 0.2 && x > td.bro0 && x < td.bro1 { td.yta(x) } else { 0. };
            let syns = s[burna.egg].visible && golv == 0.; skugga_vid(&mut s, self.aggskugga, syns, x, z, y - stod(th));
        } else { s[self.aggskugga].visible = false; }
        // v2: stenen
        { let (u, n2) = (td.sten_upp, td.sten_ner);
          let hand = |t: f64| { let (x, y, z, _) = td.disa_plats(t); [x + 0.03 + 0.05 * bump(s_("26b") + 2.2, n2[0] + 0.1, t, 0.3), y + 0.07 * STOR, z + 0.03] };
          let mark = { let h = hand(n2[0]); [h[0] + 0.03, 0., h[2] + 0.04] };
          let p = if t < u[0] { [STEN[0], 0., STEN[1]] } else if t < u[1] { let k = mjuk((t - u[0]) / (u[1] - u[0])); let h = hand(t); [0, 1, 2].map(|i| lerp([STEN[0], 0., STEN[1]][i], h[i], k)) }
              else if t < n2[0] { hand(t) } else if t < n2[1] { let k = k01((t - n2[0]) / (n2[1] - n2[0])); let h = hand(n2[0]); [lerp(h[0], mark[0], k), h[1] * (1. - k * k), lerp(h[2], mark[2], k)] } else { mark };
          s[self.sten].position = v3(p[0], Y0 + p[1], p[2]);
          if b.is_none() { skugga_vid(&mut s, self.aggskugga, true, p[0], p[2], p[1] * 0.6); s[self.aggskugga].scale *= 0.6; } }
        // äggen i boet, skalen och de små
        let mut inne = [None; ANTAL];
        for (sl, a) in self.agg.iter().enumerate() {
            if sl == CS && b.is_some() { s[a.botten].visible = false; s[a.topp].visible = false; continue; }
            let ba = td.bo_agg(sl, t);
            s[a.egg].visible = ba.egg.syns; s[a.botten].visible = ba.botten.syns; s[a.topp].visible = ba.topp.syns;
            if ba.egg.syns { byt(&mut s, a.egg, if ba.sprucket { &a.spr } else { &a.hel }); satt_del(&mut s, a.egg, &ba.egg); }
            if ba.botten.syns { satt_del(&mut s, a.botten, &ba.botten); satt_del(&mut s, a.topp, &ba.topp); }
            inne[sl] = ba.inne;
        }
        let mut smpl: [Option<Liten>; ANTAL] = [None; ANTAL];
        for (i, d) in self.sma.iter().enumerate() {
            let (kort, sk, zz) = self.sma_kort[i];
            let st = td.lilla(i, t, inne[slot_av(i)]);
            s[kort].visible = false;
            let sover = st.is_some_and(|o| o.sover) && d.har_sov();
            s[zz].visible = sover;
            if sover { let o = st.unwrap(); let a = 1. + 0.025 * (2. * PI * (t / 3. + i as f64 * 0.37)).sin();
                s[zz].position = v3(o.x, SIDA_ + o.y, o.z); s[zz].scale = v3(if i == VAND { -1. } else { 1. } * (1. + (a - 1.) * 0.4), a, 1.);
                if let Some(im) = d.sov_bild(ctx) { byt(&mut s, zz, &Arc::new(Texture::from_image(&im))); } }
            let Some(o) = st.filter(|o| !o.sover) else { continue };
            let fi = i as f64 * 1.7;
            let steg = if o.gar { (2. * PI * 2.2 * t + fi).sin() } else { 0. };
            let sv = o.svans.unwrap_or(1.);
            // v2: den första ungen (längst till vänster i raden) står vänd åt höger, mot syskonen (Sanna 2026-12-18)
            // går den, vänder den sig dit den går (bytet sker på ett steg, inget vridande); står den still tittar den åt höger
            let o = Liten { hoger: if i == VAND && !o.gar { true } else { o.hoger }, ..o };
            let stall = Stall { hoger: o.hoger, oga: oga(o.oga), mun: mun(o.mun), ned: o.ned, ben: if o.hopp { [0.5, 0.5] } else { [0.7 * steg.max(0.), 0.7 * (-steg).max(0.)] },
                hg: (if o.gar { 4. * (2. * PI * 2.2 * t + fi).sin() } else if o.ligg > 0.7 { 3. } else { 2. * (2. * PI * 0.4 * t + fi).sin() - 5. * o.str }) + o.hg,
                svans: if o.ligg > 0.7 { 2. * (2. * PI * 0.3 * t + fi).sin() } else { 8. * sv * (2. * PI * 1.6 * sv * t + fi).sin() }, ligg: o.ligg, oron: [0., 0.] };
            s[kort].visible = true;
            s[kort].position = v3(o.x, SIDA_ + o.y - d.sjunk(o.ligg), o.z);
            if let Some(im) = d.bild(ctx, &stall) { byt(&mut s, kort, &Arc::new(Texture::from_image(&im))); }
            let ligg = o.ligg != 0.;
            let andas = 1. + if ligg { 0.025 } else { 0.012 } * (2. * PI * (t / if ligg { 3. } else { 2.2 } + i as f64 * 0.37)).sin();
            let vaxt = lerp(0.8, 1., mjuk((t - td.ut(i)) / 0.6));
            s[kort].scale = v3(if o.hoger { -1. } else { 1. } * vaxt * (1. - 0.05 * o.str), vaxt * (andas + 0.1 * o.str), 1.);
            s[sk].visible = !o.inne && o.z > 0.1 && o.y < 0.03; s[sk].position.y = (0.0012 - o.y) as f32;
            smpl[i] = Some(o);
        }
        // lila dinon
        let fid = self.figur.fram;
        let syns = t >= td.seg[0].0;
        s[fid].visible = syns;
        let ml = Mamma::lage(td, t);
        self.mamma.satt(&mut s, ctx, ml);
        self.bladet(&mut s, t, ml);
        let dpos = v3(dx, Y0 + 0.004 + if pa_bron { td.yta(dx) } else { 0. } + dy, dz);
        s[fid].position = dpos;
        if syns {
            let dir = (mal - pos).normalize();
            let d = (dpos + vec3(0., (HOJD / 2.) as f32, 0.) - pos).dot(dir);
            let d = if d == 0. { 3. } else { d };
            let px = HEIGHT as f64 / 2. / (d as f64 * (c.fov.to_radians() / 2.).tan()) * ENHET;
            let (f, p) = disa_fp(td, &self.rigg, t, r, gang);
            let held = halls(td, t);
            let agget = |pl: disa::Plats| if held && matches!(pl, disa::Plats::EfterKropp) { agg_i_famnen(ctx, td, t) } else { Svgr::empty() };
            let svg = disa::rita(ctx, &f, &p, px, t, &Tillagg { lagg: &agget, byt_ben: [false, false] });
            self.figur.satt(&mut s, ctx, svg, DISA_TON, 0.);   // v3-fix (Sanna 0:22): kortet skriver inget djup, annars syns dess rektangel som ett flimrande lager över strandkanten (099 har ingen bok som fäller kortet)
        }
        // figurKort:s kontaktskugga: krymper och tonar när hon hoppar
        { let (y, golv) = (dpos.y as f64, Y0); let hh = y - golv; let k = if hh < -0.01 { 0. } else { 1. - k01((hh - 0.002) / 0.08) };
          let ks = self.kontakt; s[ks].visible = syns && k > 0.02; s[ks].position = v3(dx, golv + 0.0009, dz + 0.004); s[ks].scale = Vec3::splat((0.6 + 0.4 * k) as f32);
          if let Some(m) = s[ks].material_mut() { m.opacity = (1.5 * k) as f32; } }
        // molnskuggan driver långsamt över dalen
        s[self.molnskugga].position = v3(0.5 * (2. * PI * t / 70. + 0.6).sin(), SIDA_ + 0.0006, 0.05 + 0.25 * (2. * PI * t / 110.).sin());
        // glimtarnas sken
        for (j, &id) in self.sken.iter().enumerate() {
            let op = glimtar(td).iter().filter(|g| g.0 == SKEN[j]).map(|g| bump(g.1, g.1 + 0.9, t, 0.25)).fold(0., f64::max);
            s[id].visible = op > 0.01;
            if s[id].visible {
                let p = gplats(td, SKEN[j]); let rr = if j == 0 { 0.26 } else { 0.36 };
                let till = pos - p; let l = till.length(); let fram = (0.3f32).min(l * 0.5);   // närmare kameran, lika stort i bild
                let k = (l - fram) / l;
                s[id].position = p + till.normalize() * fram;
                s[id].rotation = Quat::from_mat4(&kamera.view_matrix().inverse());
                s[id].scale = Vec3::splat(rr as f32 * k);
                if let Some(m) = s[id].material_mut() { m.opacity = (op * GSTYRKA[j]) as f32; }
            }
        }
        // boets främre kant: skalad runt kameran (kantPaBoet), så att den står 0,05 framför boet men ser ut som boet
        { let bp = s[self.boet].position; let ss = (pos.z - (BO.1 as f32 + 0.05)) / (pos.z - BO.1 as f32);
          s[self.kant].position = (bp - pos) * ss + pos; s[self.kant].scale = Vec3::splat(ss); }

        // överlägget: kritan, gnistorna och siffrorna
        let mut ov: Vec<Svgr<'a>> = vec![self.kritan.rita(ctx, t)];
        for (n, t0) in glimtar(td) { ov.push(glimt(t, t0, skarm(&kamera, gplats(td, n)), 70., 4, 30.)); }
        if let Some(o) = ogat(td, t, &kamera) { ov.push(o); }
        // v2: dammolnet när mammas fot landar i 26g
        { let t0 = s_("26g") + FOT_LAND; if t > t0 - 0.02 && t < t0 + 1.3 { if let Some(l) = Mamma::lage(td, t) {
            let fot = v3(MX + l.fx - 0.03, Y0 + 0.01, MZ + 0.03); let p = skarm(&kamera, fot); let p2 = skarm(&kamera, fot + vec3(0.1, 0., 0.));
            ov.push(dammoln(t - t0, p, (p2[0] - p[0]).abs())); } } }
        for sl in 0..ANTAL { let k1 = td.klack[sl][1]; ov.push(glimt(t, k1, skarm(&kamera, v3(BO.0 + td.ibo[sl][0], Y0 + td.ibo[sl][1] + 0.06, zs(sl) + 0.05)), 40., 3, 20.)); }
        if t > td.tal[0] - 0.3 && t < s_("25") + 0.2 {
            for (i, o) in smpl.iter().enumerate() { let Some(o) = o else { continue };
                let [sx, sy] = skarm(&kamera, v3(o.x, Y0 + o.y + SMHOJD, o.z)); let [_, fy] = skarm(&kamera, v3(o.x, Y0 + o.y, o.z)); let hp = fy - sy;
                ov.push(siffra(ctx, t, sx, sy - 0.08 * hp, i, 0.95 * hp, td.tal[i], s_("25") + 0.1, TILT[i])); }
        }
        if let Some(i) = kritring(t, s_("33") + 1.0, skarm(&kamera, v3(DV[0], Y0 + 0.13, DV[1]))) { ov.push(i); }
        // skärpedjupet: fokus på vyns mål, lila dinon skarp när hon syns i bild och står närmare
        let sk = self.skarpa[((t * FPS as f64).round() as usize).min(self.skarpa.len() - 1)];
        // fokus på hennes plats utan hopp och andning: annars gungar skärpan med henne och den suddiga stranden nära kameran flimrar (Sanna 0:24)
        let fig = syns.then(|| v3(dx, Y0 + 0.004 + if pa_bron { td.yta(dx) } else { 0. } + HOJD / 2., dz));
        let fokus = bild::fokus(&kamera, pos, mal, v(sk.mal), fig);
        let kamera = kamera.bokeh(fokus as f32, (sk.ap * 1.8) as f32, (sk.blur * 1.5) as f32);
        if let Ok(d) = std::env::var("DOLJ") { for n in d.split(',') { if let Some(id) = s.find(n) { s[id].visible = false; } } }
        (self.renderer.render(&s, &kamera), fframes::svgr!(<g>{ov}</g>))
    }

    /// v2: bladet i mammas mun (plockat i palmen), sedan sänkt och lagt platt framför de små, äts i fyra tuggor
    fn bladet(&self, s: &mut Scene, t: f64, ml: Option<Lage>) {
        let td = &self.td; let b = self.blad;
        s[b].visible = t >= td.plock && t < td.atit[1] + 0.1 && ml.is_some(); if !s[b].visible { return; }
        let mun = Mamma::mun(&ml.unwrap());
        let u = mjuk((t - td.lagg[0]) / (td.lagg[1] - td.lagg[0])); let vv = mjuk((u * 1.8).min(1.));
        let hand = [mun.x as f64, mun.y as f64 - 0.05, mun.z as f64 + 0.004]; let mark = [BLADP[0], Y0 + 0.003, BLADP[1] + 0.05];
        let tugg = td.bitar.iter().fold(1., |k, &bb| k - 0.2 * mjuk((t - bb) / 0.15)) * (1. - mjuk((t - td.atit[1] + 0.35) / 0.3));
        let p = [0, 1, 2].map(|k| lerp(hand[k], mark[k], u));
        s[b].position = v3(p[0], p[1] + 0.12 * (PI * u).sin(), p[2]);   // en båge över de små
        s[b].rotation = euler((-PI / 2. * vv) as f32, 0., (PI / 2. * vv + 0.08 * (2. * PI * 0.8 * t).sin() * (1. - vv)) as f32);
        s[b].scale = Vec3::splat((lerp(mjuk((t - td.plock) / 0.25), BLADM, mjuk((t - td.lagg[1] + 0.05) / 0.25)) * if t > td.lagg[1] { tugg.max(0.001) } else { 1. }) as f32);
    }
}

/// v2: stenen i 0,6 × dalens sten (växt 17: 0,13 × 0,09 m); sjön bakom boet, där mammas steg ger ringar (26f)
const STENK: f64 = 0.6;
/// v2: ungen som är vänd åt andra hållet (spegelvänt kort hela filmen)
const VAND: usize = 0;
const SJO: [f64; 2] = [0.3, -0.42];

/// v2 (18b): ett litet hål i det burna ägget och ett öga som tittar ut och blinkar, ritat ovanpå bilden på äggets plats
fn ogat<'a>(td: &Tider, t: f64, kam: &Camera) -> Option<Svgr<'a>> {
    let (a, b) = (td.s("18b") + 0.9, td.klack[CS][1] - 0.05);
    if t < a || t > b { return None; }
    let [dx, dy] = td.ibo[CS];
    let c = v3(BO.0 + dx + 0.004, Y0 + dy + AK * EB + 0.014, zs(CS) + 0.03);
    let [x, y] = skarm(kam, c); let [x2, _] = skarm(kam, c + vec3(0.011, 0., 0.)); let r = (x2 - x).abs();
    let hal = mjuk((t - a) / 0.25) * (1. - mjuk((t - b + 0.12) / 0.12));
    let blink = |c: f64| bump(c - 0.08, c + 0.08, t, 0.05);
    let oppen = mjuk((t - a - 0.25) / 0.2) * (1. - blink(a + 1.5) - blink(a + 2.7)).max(0.) * hal;
    let titt = 0.25 * r * (2. * PI * 0.35 * (t - a)).sin();
    let f = |v: f64| format!("{v:.1}");
    Some(fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1})")}>
        <ellipse cx="0" cy="0" rx={f(1.25 * r * hal)} ry={f(r * hal)} fill="#3B2A22" />
        <ellipse cx="0" cy="0" rx={f(0.78 * r * hal)} ry={f(0.62 * r * oppen)} fill="#FFFDF6" />
        <circle cx={f(titt)} cy="0" r={f(0.36 * r * oppen.min(hal))} fill="#2A1E1A" />
        <circle cx={f(titt + 0.12 * r)} cy={f(-0.12 * r)} r={f(0.1 * r * oppen)} fill="#FFFFFF" />
    </g>))
}

const SIDA_: f64 = Y0;
fn satt_del(s: &mut Scene, id: NodeId, d: &Del) { s[id].position = v3(d.p[0], d.p[1], d.p[2]); s[id].rotation = Quat::from_rotation_z(d.rz as f32); s[id].scale = Vec3::splat(d.k as f32); }
/// skuggaVid: fotskuggan under en sak som står (eller studsar lite) på marken
fn skugga_vid(s: &mut Scene, f: NodeId, syns: bool, x: f64, z: f64, h: f64) {
    s[f].visible = syns && h < 0.05;
    if s[f].visible { s[f].position = v3(x, Y0 + 0.0009, z + 0.004); s[f].scale = Vec3::splat((1. - h * 8.) as f32); }
}
fn oga(o: Oga) -> fyrben::Oga { match o { Oga::Oppen => fyrben::Oga::Oppen, Oga::Stor => fyrben::Oga::Stor, Oga::Glad => fyrben::Oga::Glad, Oga::Blund => fyrben::Oga::Blund } }
fn mun(m: Mun) -> fyrben::Mun { match m { Mun::Le => fyrben::Mun::Le, Mun::O => fyrben::Mun::O, Mun::Gap => fyrben::Mun::Gap } }
/// GLIMT: [vilket sken, när]
fn glimtar(td: &Tider) -> [(&'static str, f64); 6] {
    [("agg", td.aggfyll[1] + 0.05), ("bo", td.s("09") + 0.1), ("bro", td.brofyll[1] + 0.05), ("bo", td.s("16") + 0.1), ("bro", td.s("30") + 0.3), ("bo", td.s("30") + td.bo30)]
}
fn gplats(td: &Tider, n: &str) -> Vec3 {
    match n { "agg" => v3(XE0, Y0 + EB, ZE + 0.02), "bo" => v3(BO.0, Y0 + 0.17, BO.1 + 0.06), _ => v3(BL.0, Y0 + td.dack * 0.6, BL.1 + 0.02) }
}

/// en siffra som poppar upp på sitt ord (0,35 s, studsar lite) och tonas bort vid t1; y = siffrans fot. Siffran är förritad i Fredoka 700
/// (media/siffra-N.png, facit099.mjs: fs 300, foten i (250, 420) i en 500 × 560-ruta), skalad till fs
#[allow(clippy::too_many_arguments)]
fn siffra<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x: f64, y: f64, i: usize, fs: f64, t0: f64, t1: f64, tilt: f64) -> Svgr<'a> {
    let u = (t - t0 + 0.05) / 0.35; if u <= 0. || t > t1 + 0.3 { return Svgr::empty(); }
    let k = if u >= 1. { 1. } else { mjuk(u) * (1. + 0.2 * (PI * u).sin()) }; let op = 1. - k01((t - t1) / 0.3);
    let Some(im) = ctx.get_image(&format!("siffra-{}.png", i + 1)) else { return Svgr::empty() };
    let tr = format!("translate({x:.1} {y:.1}) rotate({tilt}) scale({:.4}) translate(-250 -420)", k.max(0.) * fs / 300.);
    fframes::svgr!(<image href={im.href()} width="500" height="560" transform={tr} opacity={format!("{op:.3}")} />)
}

/// kritans två teckningar: ägget (03) på det burna ägget och bron (11), tider och drag ur mal.json (RIT, mätt i three.js)
fn kritan_099(td: &Tider, v: &Varld, mal: &str, kam: &[Kam]) -> Kritan<'static> {
    let m: serde_json::Value = serde_json::from_str(mal).unwrap();
    let kams: Vec<Camera> = kam.iter().map(kamera_av).collect();
    let mut k = Kritan::new();
    for d in m["RIT"].as_array().unwrap() {
        let namn = d["namn"].as_str().unwrap();
        let (r, bild, mesh, vm) = match namn {
            "agg" => { let rr = &m["FF"]["AGGR"]; let e = v.hitta(&format!("ägg {CS}"));
                (rr.clone(), "agg-hel.png", e, Mat4::from_translation(v3(XE0, Y0 + EB, ZE))) }
            _ => { let e = v.hitta("bron"); (m["FF"]["BROR"].clone(), "bro-tra.png", e, v.scen.world_matrix(e)) }
        };
        let g = |k: &str| r[k].as_f64().unwrap();
        let r = Ruta { ox: g("ox"), oy: g("oy"), w: g("w"), h: g("h"), W: g("W"), H: g("H") };
        let bb = v.scen[mesh].as_mesh().unwrap().geometry.bounds();
        let varld = |ix: f64, iy: f64| vm.transform_point3(vec3(bb.min.x + (bb.max.x - bb.min.x) * ((ix - r.ox) / r.w) as f32, bb.max.y + (bb.min.y - bb.max.y) * ((iy - r.oy) / r.h) as f32, 0.));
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
    let _ = td;
    k
}

/// ljudet (boken.js): raderna utan de ljud som följer rörelsen här (BORT), ritljudet per teckning och EXTRA (hopp, rull, knarr, duns, pip, pop, mattan)
fn ljud_lista(td: &Tider, rader: &str, mal: &str, sprak: Option<&str>) -> String {
    use serde_json::json;
    let niv: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{}/data/nivaer{}.json", env!("CARGO_MANIFEST_DIR"), sprak.map_or(String::new(), |s| format!("-{s}")))).expect("data/nivaer.json (rader-v2.mjs)")).unwrap();
    let vol = |f: &str| 0.7 * niv[f].as_f64().unwrap_or(1.) / 0.4;
    let bort = |id: &str, f: &str| { let p: &[&str] = match id { "05" => &["hopp-mjuk/", "rar-hej/"], "07" => &["rull/"], "14" => &["rull/", "tra-knarr/"], "15" => &["duns/"],
        "21b" => &["pip-dino/"], "24a" | "24b" => &["pop/"], "33" => &["hopp-mjuk/"], _ => &[] }; p.iter().any(|x| f.starts_with(x)) };
    let mut rj: serde_json::Value = serde_json::from_str(rader).unwrap();
    for r in rj["RAD"].as_array_mut().unwrap() {
        let id = r["id"].as_str().unwrap().to_string();
        if let Some(l) = r["ljud"].as_array_mut() { l.retain(|x| !bort(&id, x[0].as_str().unwrap())); }
    }
    rj["MATTA"][1] = json!(0);   // mattan läggs i EXTRA från rad 02
    let m: serde_json::Value = serde_json::from_str(mal).unwrap();
    let rit: Vec<[f64; 2]> = m["RIT"].as_array().unwrap().iter().map(|d| [d["T"]["rit"][0].as_f64().unwrap(), d["T"]["rit"][1].as_f64().unwrap()]).collect();
    let e_ = |t: f64, f: &str, v: f64| json!({ "t": t, "fil": format!("assets/ljud/effekter/{f}.m4a"), "vol": vol(f) * v / 0.7 });
    let med = |mut x: serde_json::Value, o: serde_json::Value| { for (k, w) in o.as_object().unwrap() { x[k] = w.clone(); } x };
    let s = |id: &str| td.s(id);
    let pa = |x0: f64, t0: f64, t1: f64, f: &dyn Fn(f64) -> f64| { let mut t = t0; while t < t1 { if f(t) >= x0 { return t; } t += 0.01; } t1 };
    let pabro = pa(td.bro0 + 0.04, td.putt[0], td.putt[1], &|t| td.x_putt(t) + GRIPP);
    let mittbro = pa(BL.0, td.putt[0], td.putt[1], &|t| td.x_putt(t));
    let mut extra: Vec<serde_json::Value> = td.hoppland.iter().enumerate().map(|(i, &l)| e_(l, &format!("hopp-mjuk/hopp-mjuk-{}", i % 3 + 1), 0.3)).collect();
    extra.push(e_(s("05") + 2.1, "rar-hej/rar-hej-1", 0.55));   // v5: när hon har skuttat ut ur busken
    extra.push(e_(rop(td), "langhals-svar/langhals-svar-1", 0.9));   // v6 (Sanna 4:14, "mom reply"): mamma svarar "Hej, mamma!"
    extra.push(med(e_(td.rull[0], "rull/rull-1", 0.45), json!({ "langd": td.rull[1] - td.rull[0] + 0.1, "fade": 0.4 })));
    // v2: rullandet tystnar när ägget stannar mitt på bron (14b)
    extra.push(med(e_(td.putt[0], "rull/rull-2", 0.3), json!({ "langd": td.paus[0] - td.putt[0], "loop": true, "fadeIn": 0.3, "fade": 0.5 })));
    extra.push(med(e_(td.paus[1], "rull/rull-2", 0.3), json!({ "langd": td.putt[1] - td.paus[1], "loop": true, "fadeIn": 0.3, "fade": 0.5 })));
    extra.push(e_(pabro, "tra-knarr/tra-knarr-1", 0.3)); extra.push(e_(mittbro, "tra-knarr/tra-knarr-2", 0.22));
    extra.push(e_(td.lyft[1] - 0.05, "duns/duns-1", 0.3));
    extra.extend(td.pip[2..].iter().enumerate().map(|(i, &t)| e_(t, &format!("pip-dino/pip-dino-{}", i % 3 + 1), 0.4)));
    extra.extend(td.tal.iter().enumerate().map(|(i, &t)| e_(t, &format!("pop/pop-{}", i % 4 + 1), 0.3)));
    let matta = rj["MATTA"][0].as_str().unwrap().trim_end_matches(".m4a").to_string();
    extra.push(med(e_(s("02"), &matta, m_vol(rader)), json!({ "langd": td.duration - s("02"), "loop": true, "fadeIn": 2, "fade": 2.5 })));
    let ut = ljud::ur_rader(&rj.to_string(), sprak, &vol, &rit, extra);
    // mattan med volym 0 (starta får matta [fil, 0]) behövs inte
    let mut v: Vec<serde_json::Value> = serde_json::from_str(&ut).unwrap();
    v.retain(|x| x["vol"].as_f64().unwrap() > 0.);
    serde_json::to_string(&v).unwrap()
}
/// ljudlistan som JSON (bin/ljudlista: jämförs med three.js data/ljud.json)
pub fn ljud_json() -> String {
    let d = concat!(env!("CARGO_MANIFEST_DIR"), "/data");
    let (r, m) = (std::fs::read_to_string(format!("{d}/rader.json")).unwrap(), std::fs::read_to_string(format!("{d}/mal.json")).unwrap());
    ljud_lista(&Tider::las(&r, &m), &r, &m, None)
}
/// MATTA[1] i rader.json (mattans volym i EXTRA)
fn m_vol(rader: &str) -> f64 { let v: serde_json::Value = serde_json::from_str(rader).unwrap(); v["MATTA"][1].as_f64().unwrap() }

impl Default for Boken { fn default() -> Self { Self::new(None) } }
impl std::fmt::Debug for Boken { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Boken") } }

impl Video for Boken {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.td.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (b, ov) = self.bild(frame.seconds() as f64, ctx);
        ram(&b, ov)
    }
}

/// v2: håller hon ägget i famnen (efter att ha lyft upp det, tills hon sätter ner det)?
fn halls(td: &Tider, t: f64) -> bool { t >= td.ta[1] && t < td.ned[0] }

/// v2: ägget i famnen, i figurens riggpixlar (1024-riggen, foten på FOTTER): mitt för magen, i samma höjd som det burna ägget
fn agg_i_famnen<'a>(ctx: &FFramesContext<'a, '_>, td: &Tider, t: f64) -> Svgr<'a> {
    let Some([x, y, _, _, k]) = td.burna(t) else { return Svgr::empty() };
    let (dx, dy, _, _) = td.disa_plats(t);
    let e = ENHET;
    let (h, w) = (AH * k / e, AH * k * 620. / 834. / e);
    let (cx, cy) = (512. + (x - dx) / e, disa::FOTTER - (y - dy) / e + 8.);
    match ctx.get_image("agg-hel.png") {
        Some(im) => fframes::svgr!(<image href={im.href()} x={format!("{:.1}", cx - w / 2.)} y={format!("{:.1}", cy - h / 2.)} width={format!("{w:.1}")} height={format!("{h:.1}")} preserveAspectRatio="none" />),
        None => Svgr::empty(),
    }
}

/// v6 (Sanna 4:05, "improve appear effect of mom"): dammolnet när mammas fot landar, i samma klistermärkesstil som molnen: runda gräddvita
/// tussar med vit kant och en tunn varm kontur, utan oskärpa. De poppar ut åt båda sidor längs marken (lite överslag), glider ut och upp
/// och krymper bort. u: s efter landningen, p: foten i bild, m: px per 0,1 m.
fn dammoln<'a>(u: f64, p: [f64; 2], m: f64) -> Svgr<'a> {
    if !(0. ..1.3).contains(&u) { return Svgr::empty(); }
    let f = |v: f64| format!("{v:.1}");
    // (sida, avstånd ut, höjd, storlek, fördröjning)
    const T: [(f64, f64, f64, f64, f64); 10] = [(-1., 1.6, 0.05, 0.62, 0.), (-1., 2.5, 0.18, 0.5, 0.03), (-1., 3.3, 0.06, 0.4, 0.06), (-1., 2.1, 0.42, 0.34, 0.08), (-1., 3.9, 0.3, 0.26, 0.1),
        (1., 1.4, 0.05, 0.58, 0.), (1., 2.3, 0.2, 0.48, 0.03), (1., 3.1, 0.06, 0.38, 0.06), (1., 1.9, 0.45, 0.32, 0.08), (1., 3.6, 0.28, 0.24, 0.1)];
    let tuss: Vec<(f64, f64, f64)> = T.iter().filter_map(|&(sid, ut, upp, st, d)| { let e = u - d; if e <= 0. { return None; }
        let pop = if e < 0.18 { let k = e / 0.18; k * (1. + 0.25 * (PI * k).sin()) } else { 1. };   // poppar ut med litet överslag
        let krymp = 1. - mjuk((e - 0.45) / 0.6);
        let g = 1. - (-e * 5.).exp();   // glider ut fort och saktar in
        let r = 0.7 * m * st * pop * krymp; if r < 0.5 { return None; }
        // börjar utanför foten (tårna åt vänster når 0,19 m, hälen åt höger 0,14 m), så att tårna syns
        let x0 = if sid < 0. { 2.2 } else { 1.7 };
        let ut = if sid < 0. { 0.55 * (ut - 1.25) } else { ut - 1.25 };   // åt vänster står de små: dammet stannar framför dem
        Some((p[0] + sid * m * (x0 + ut * g), p[1] - m * (0.1 + upp * g + 0.25 * e), r)) }).collect();
    let lager = |extra: f64, farg: &'static str| tuss.iter().map(|&(x, y, r)| fframes::svgr!(<circle cx={f(x)} cy={f(y)} r={f(r + extra)} fill={farg} />)).collect::<Vec<_>>();
    let (vit, kontur) = (0.09 * m, 0.035 * m);
    let op = 1. - mjuk((u - 0.55) / 0.5);   // tonas bort medan de krymper, så att inga små prickar blir kvar
    fframes::svgr!(<g opacity={format!("{op:.3}")}>
        {lager(vit + kontur, "#FFFFFF")}
        {lager(kontur, "#D8C3A0")}
        {lager(0., "#F4EAD6")}
        {tuss.iter().map(|&(x, y, r)| fframes::svgr!(<circle cx={f(x - 0.3 * r)} cy={f(y - 0.3 * r)} r={f(0.32 * r)} fill="#FFFDF7" opacity="0.8" />)).collect::<Vec<_>>()}
    </g>)
}
/// v6: när mamma svarar Malins "Hej, mamma!" (26h): strax efter repliken
pub fn rop(td: &Tider) -> f64 { td.me("26h") + 0.25 }
