//! Mat i trädet: första berättelseprovet med DA-1-dinon i 3D (2026-12-19). Ett prov, inget avsnitt.
//! Dinon går fram till ett träd med en frukt på en gren, sträcker på halsen men når inte. Kritan ritar en sten,
//! stenen blir riktig, dinon klättrar upp med framfötterna, äter frukten (tuggar) och blir glad.
//!
//! Dinon, toonen, konturen, ansiktet och kornet kommer från ../fframes (gång- och uttrycksprovet), oförändrade.
//! Modellen är Meshys fyrbenta rigg (../dino2-rigg.glb): benen har ingen vila-rotation, så X nickar och svingar benen,
//! Y vrider och dinon går mot +Z (åt höger i bild). Stenen är 3D (samma toon och kontur, så att fötterna står PÅ den);
//! trädet, grenen och frukten är 2D, projicerade ur 3D-punkter. Kritan ritar med 102:s port av kritan-ritar.js.
//! v2 (Sanna 20/12): ny plats och nytt träd, samma manus. Bakgrunden är en platta ur 101:s värld Dis och motljus
//! (`varld.mjs` → media/varld.jpg; molnen, solstrålarna, fröna och vattenfallet rör sig som i 101, `himlen_ror`, `vattenfall`) och trädet en hög palm i samma stil (bladen når mammans mun, frukten hänger i ett blad).
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use kritan::kritan_ritar as kr;
use serde_json::Value;
use std::collections::HashMap;
use std::f64::consts::{PI, TAU};

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;
/// Nytt manus (Sanna 19/12, 24 repliker): en början i närbild där barnet äter blad, tittar sig om efter mamma, ropar, mamma svarar,
/// och kameran går ut medan barnet går till henne. Början är berättelsens tid −FORE..0 (inga pauser), sedan som förut med pauserna i HALL
const FORE: f64 = 24.7;
const LANGD: f64 = 103.1;

/// Malins berättarröst: berättelsen står still i pauserna (berättelsens tid s, längd i s) medan Malin pratar och dinorna
/// pratar med varandra; andning, blinkningar, svansen, mammans ätande och de nya rörelserna (titta på mamma, mamma svarar, sträcker sig
/// högt, tröstar, slutet) går i verklig tid (tv()). Pauserna ligger där inget rör sig (inte i gångerna, sträckningarna, tuggan eller kritans ritande)
const HALL: [(f64, f64); 7] = [(3.45, 6.0), (7.0, 11.9), (8.6, 2.0), (10.4, 2.15), (11.5, 6.05), (17.95, 1.25), (30.0, 30.0)];
/// verklig tid → berättelsens tid
fn berattelse(t: f64) -> f64 {
    let mut off = FORE;
    for &(a, d) in &HALL { if t < a + off { return t - off; } if t < a + off + d { return a; } off += d; }
    t - off
}
/// berättelsens tid → verklig tid (när den nås första gången)
fn verklig(s: f64) -> f64 {
    let mut off = FORE;
    for &(a, d) in &HALL { if s <= a { return s + off; } off += d; }
    s + off
}
thread_local! { static TV: std::cell::Cell<f64> = const { std::cell::Cell::new(0.) }; }
/// bildrutans verkliga tid (sätts i render_frame)
fn tv() -> f64 { TV.with(|c| c.get()) }
/// Malins repliker: fil, verklig starttid och volym (ljud.json vol), så att varje replik ligger kring −15,5 LUFS i filmen
const ROST: [(&str, f64, f64); 23] = [("01-hej-dinon", 3.20, 3.40), ("02-ater-blad", 7.40, 3.26), ("03-brontosaurus", 10.10, 3.41), ("04-bara-vaxter", 12.80, 4.54),
    ("05-var-ar-mamma", 17.90, 4.15), ("06-mamma-svarar", 23.70, 2.59), ("07-dar-ar-mamma", 29.45, 3.22), ("08-titta-frukt", 32.65, 4.71),
    ("09-en-frukt", 36.80, 3.97), ("10-mamma-nar-hogt", 40.10, 3.74), ("11-stor-och-liten", 44.70, 4.69), ("12-kan-dinon-ocksa", 48.20, 6.07),
    ("13-for-hogt", 51.60, 10.60), ("14-nar-inte", 55.10, 6.43), ("15-lite-ledsen", 58.95, 9.51),
    ("17-ritar-nagot", 65.80, 5.98), ("18-en-sten", 71.00, 3.81), ("19-tack-kritan", 73.65, 2.80), ("20-nu-nar-dinon", 76.85, 2.78),
    ("21-mums", 79.35, 3.01), ("22-ater-tillsammans", 87.00, 4.27), ("23-en-dag", 92.00, 4.34), ("24-hej-da", 99.50, 3.11)];
/// dinornas rörelser i verklig tid
/// början: barnet äter blad (dopp med huvudet), tittar i kameran och nickar (hej), tittar åt vänster och höger, ropar, lyssnar
const ATA: [(f64, f64); 2] = [(-0.8, 2.4), (6.9, 15.3)];
const ATA_DOPP: f64 = 1.9;
/// kroppens vridning mot kameran när barnet äter i början (radianer)
const ATA_VRID: f64 = 0.65;
const TITT: (f64, f64) = (2.4, 6.85);
const NICK: f64 = 5.85;
const VANSTER: (f64, f64) = (15.6, 16.6);
const HOGER: (f64, f64) = (16.65, 17.7);
const ROP: (f64, f64) = (19.8, 21.0);
const LYSSNA: (f64, f64) = (21.3, 24.8);
/// framme: tittar upp på mamma och säger hej, mamma vänder huvudet
const TITTA_MAMMA: (f64, f64) = (27.90, 31.80);
const MAMMA_VAND: (f64, f64) = (28.50, 32.00);
/// stor och liten: mamma sträcker sig högt (upp 1,5 s, napp, ner), barnet tittar upp på henne och sedan ner på sig själv
const MAMMA_HOG: f64 = 38.20;
const TITTA_HOG: (f64, f64) = (38.40, 44.00);
const SJALV: (f64, f64) = (44.20, 47.10);
const TROST: (f64, f64) = (61.80, 63.80);
/// slutet: barnet tittar upp på mammas hals, sedan på de höga löven; kameran tippar upp längs trädet och tillbaka
const SLUT_HALS: (f64, f64) = (89.60, 97.60);
const SLUT_LOV: (f64, f64) = (90.70, 97.60);
const TIPP: (f64, f64) = (90.60, 99.00);
/// kamerans tippning uppåt i slutet (radianer)
const TIPP_V: f64 = 0.15;
/// början (Sanna 20/12): kameran börjar uppe i himlen och tippar ner (2,4 s), sedan delar sig det höga gräset framför och visar barnet
const START_TIPP: f64 = 0.36;
const RIDA: (f64, f64) = (1.7, 3.0);
fn tipp(tv: f64) -> f64 { TIPP_V * fonster(tv, TIPP.0, TIPP.1 - 1.8, 1.8) + if tv > -1. { START_TIPP * (1. - mjuk(tv / 2.4)) } else { 0. } }
// (new() räknar neutrala lägen med tv = −66,3: där ska kameran inte tippa)
/// närbilden i början: 1 före gången, 0 när kameran gått ut
fn narbild_start(t: f64) -> f64 { 1. - mjuk((t - GANG1.0) / 2.85) }
/// blinkningar ungefär var 3,2 s
fn blinkar(fas: f64) -> Vec<f64> { (0..36).map(|i| fas + 3.1 * i as f64 + 0.6 * (1.7 * i as f64).sin()).collect() }

/// andra försöket är ett hopp (Sanna 19/12), lugnt som en leksak: sats (ihoptryckt 0,2 s), luften (0,65 s), landning med en liten
/// ihoptryckning och tillbaka. Fötterna står kvar på samma ställen (bara kroppen trycks ihop, benen dras in i luften)
const HOPP: (f64, f64, f64) = (9.1, 9.3, 9.95);   // satsen börjar, frånskjutet, landningen
const HOPP_H: f64 = 0.2;
/// hur långt huvudet sträcks fram i luften
const HOPP_FRAM: f32 = 0.08;
/// hoppet i berättelsens tid: (höjd i luften m, ihoptryckning 0–1, benen indragna 0–1)
fn hopp(s: f64) -> (f64, f64, f64) {
    let sats = mjuk((s - HOPP.0) / 0.18) * (1. - mjuk((s - (HOPP.1 - 0.05)) / 0.07));
    let u = ((s - HOPP.1) / (HOPP.2 - HOPP.1)).clamp(0., 1.);
    let luft = if s > HOPP.1 && s < HOPP.2 { 4. * HOPP_H * u * (1. - u) } else { 0. };
    let in_luft = if s > HOPP.1 && s < HOPP.2 { (PI * u).sin() } else { 0. };
    let land = if s > HOPP.2 { (PI * ((s - HOPP.2) / 0.4).clamp(0., 1.)).sin() } else { 0. };
    (luft, (sats + 0.8 * land).min(1.), in_luft)
}
/// repots rot (ljudfilerna står relativt den)
pub const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../..");
const PAPPER: &str = "#F6EFE4";
const KONTUR: u32 = 0xB23A62;
const KONTUR_TJOCK: f32 = 0.011;
/// munnens bredd mot leendet i ansikte.json (Sanna 19/12: mindre mun)
const MUN_STORLEK: f32 = 0.46;
/// Meshys färdiga hundgång (som ../fframes, format/3d-dinor.md): en cykel tar PRESET_TID s, och kroppen går PRESET_FART enheter/s
/// när gången är helt inblandad (mätt så fötterna står still)
const PRESET_TID: f64 = 1.3;
const PRESET_FART: f64 = 0.8 * 0.85 / PRESET_TID;

// ---- platserna (m). Dinons z är rotens z; framtårna sitter 0,28 före, baktårna 0,22 bakom ----
/// dinons z när den står med framfötterna på stenen
const P: f64 = 1.5;
/// startar i bild, så att gången in håller sig kring 0,3/s
const Z_START: f64 = -1.1;
/// första stoppet under frukten
const Z0: f64 = P - 0.8;
/// framför stenen, innan klättringen
const Z1: f64 = P - 0.58;
/// hur mycket dinon reser sig (kring baktårna)
const RES: f64 = 0.56;
/// trädets stam (bakom dinon)
const TRAD: [f32; 2] = [1.0, (P + 1.2) as f32];
/// palmens krona (m över marken): bladen når mammans mun (2,2 m) och hennes höga nafs (3,1 m)
const PALM_H: f32 = 3.35;
/// stenens form: superellips (plattare topp, brantare sidor), halvaxlar x och z; höjden räknas ur fötterna
const STEN_RX: f32 = 0.5;
const STEN_RZ: f32 = 0.42;
const STEN_E: f32 = 0.7;
/// sulan under tåleden (modellens fot är 0,07 under tåbenet)
const SULA: f32 = 0.07;
/// foten från hälen till tåspetsen, räknat från tåleden längs z
const FOT: (f32, f32) = (-0.05, 0.08);
const STEN_FARG: u32 = 0xBDB1D4;
const STEN_KONTUR: u32 = 0x6C5A8C;
const STEN_LINJE: &str = "#4F416A";
const FRUKT_R: f64 = 0.11;
/// i halvbilden vänder dinon huvudet lite mot kameran, så att båda ögonen syns (VANT i ../fframes)
const VANT: f64 = 0.12;

// ---- tiderna (s) ----
/// gångerna: hundgången blandas in och ut på 0,6 s (eller halva gången) och kroppen följer med i PRESET_FART gånger inblandningen,
/// så längden ur sträckan: Z0 − Z_START = 1,3 → 2,485 s i full fart + 0,6 = 3,085 s
const GANG1: (f64, f64) = (0.5, 3.385);
/// till trädet springer barnet lite (Sanna 20/12): samma gång i SPRING gånger takten och farten, så fötterna står still;
/// samma sträcka Z0 − Z_START = 1,8 på 2,885 s: SPRING · PRESET_FART · (2,885 − 0,6) = 1,8
const SPRING: f64 = 1.8 / (PRESET_FART * (3.385 - 0.5 - 0.6));
/// Z1 − Z0 = 0,22 → 0,42 s i full fart; kortare än två inblandningar, så 2 · 0,42; slutar 0,8 s före klättringen
const GANG2: (f64, f64) = (19.059, 19.9);
const KLATTRA: f64 = 20.7;
const LYFT: (f64, f64) = (21.35, 22.6);
/// bakfötternas steg när dinon glider upp på stenen (vänster, höger): två steg var, en fot i taget
const BAK_STEG: [[(f64, f64); 2]; 2] = [[(21.4, 21.7), (22.0, 22.3)], [(21.7, 22.0), (22.3, 22.6)]];
/// när bakfoten sätts ner: där vilobenet står mitt i nästa stödfas (sist där den står när dinon står still)
const BAK_PLANT: [[f64; 3]; 2] = [[21.15, 21.85, 23.0], [21.15, 22.15, 23.0]];
const BETT: (f64, f64) = (24.7, 25.05);
const TUGGA: (f64, f64) = (25.1, 27.7);
const KR_T: kr::Tider = kr::Tider { inn: [12.4, 12.8], rit: [13.0, 16.2], vanta: [16.4, 17.2], ut: [18.0, 18.8] };
const FYLL: [f64; 2] = [17.2, 17.9];
/// kritan i en scen: samma storlek som i Kritans bok (kritan_ritar.rs KS = 0,33 · 1,25)
const KRITA_S: f64 = 0.33 * 1.25;

/// andningen (Sanna 20/12: svagare, och hela figuren ska inte växa): bara bröstkorgen sväller; allt som sitter i den
/// (hals, framben) får motsatt skala, så att resten av kroppen behåller sin storlek
fn andas_brost(sc: &mut Scene, c: NodeId, e: f64) {
    let s = (1. + e) as f32;
    sc[c].scale = Vec3::splat(s);
    for b in sc[c].children().to_vec() { sc[b].scale = Vec3::splat(1. / s); }
}
fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
/// 0 → 1 mellan a och a + d, 1 → 0 mellan b och b + d
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn v3(a: &Value) -> Vec3 { vec3(a[0].as_f64().unwrap() as f32, a[1].as_f64().unwrap() as f32, a[2].as_f64().unwrap() as f32) }
/// hur långt bakfot i har kommit i sitt steg (0..1), None mellan stegen
fn bak_steg_u(i: usize, t: f64) -> Option<f64> {
    BAK_STEG[i].iter().find(|s| t > s.0 && t < s.1).map(|s| (t - s.0) / (s.1 - s.0))
}
fn rot(x: f64, y: f64, z: f64) -> Quat { Quat::from_rotation_y(y as f32) * Quat::from_rotation_x(x as f32) * Quat::from_rotation_z(z as f32) }

#[derive(Clone)]
struct Punkt { ben: NodeId, p: Vec3, n: Vec3, r: f64 }

/// ansiktets läge i en bildruta
#[derive(Clone, Copy)]
struct Min { oppen: f64, stor: f64, glad: f64, mun: f64, smal: f64, ledsen: f64 }

/// hundgångens inblandning i en gång (s, e): mjukt in och ut på R = min(0,6, halva gången)
fn gang_ut(t: f64) -> f64 {
    [GANG1, GANG2].iter().map(|&(s, e)| { let r = (0.6f64).min((e - s) / 2.); mjuk((t - s) / r) * (1. - mjuk((t - (e - r)) / r)) }).sum()
}
/// sträckan kroppen gått i en gång fram till t: PRESET_FART gånger integralen av inblandningen (∫mjuk = u³ − u⁴/2)
fn gang_strack(t: f64, (s, e): (f64, f64)) -> f64 {
    let r = (0.6f64).min((e - s) / 2.);
    let m = |u: f64| { let u = kl(u); u * u * u - u * u * u * u / 2. };
    let w = kl((t - (e - r)) / r);
    PRESET_FART * (r * m((t - s) / r) + (t - (s + r)).clamp(0., (e - s - 2. * r).max(0.)) + r * (w - m(w)))
}
/// dinons z: gången till trädet, steget fram till stenen och glidningen upp på den
fn dino_z(t: f64) -> f64 {
    Z_START + SPRING * gang_strack(t, GANG1) + gang_strack(t, GANG2) + (P - Z1) * mjuk((t - LYFT.0) / (LYFT.1 - LYFT.0))
}
/// hur mycket dinon har rest sig (radianer)
fn resning(t: f64) -> f64 { RES * mjuk((t - KLATTRA) / 1.5) }

/// ätandet i början (verklig tid): (hur mycket den äter 0–1, doppet ner mot plantan 0–1, munnens tugg)
/// Ett dopp var ATA_DOPP s: ner (0–0,3), nappar (0,3–0,42), upp (0,42–0,75) och tuggar
fn ata(tv: f64) -> (f64, f64, f64) {
    let mut ut = (0., 0., 0.);
    for &(a, b) in &ATA {
        let e = fonster(tv, a, b, 0.4);
        if e <= 0. { continue; }
        let u = ((tv - a) / ATA_DOPP).rem_euclid(1.);
        let d = if u < 0.3 { mjuk(u / 0.3) } else if u < 0.42 { 1. } else { 1. - mjuk((u - 0.42) / 0.33) };
        let tugg = if u > 0.38 { 0.35 * (0.5 - 0.5 * (TAU * 2.4 * (u - 0.38) * ATA_DOPP).cos()) } else { 0.25 * mjuk((u - 0.2) / 0.1) };
        ut = (e, d * e, tugg * e);
    }
    ut
}

/// stenens yta: höjden över marken i (x, z), 0 utanför
fn sten_hojd(c: Vec3, ry: f32, x: f32, z: f32) -> f32 {
    let p = 2. / STEN_E;
    let s = 1. - ((x - c.x) / STEN_RX).abs().powf(p) - ((z - c.z) / STEN_RZ).abs().powf(p);
    if s <= 0. { 0. } else { ry * s.powf(1. / p) }
}

pub struct Dino {
    farg: Scene,
    mask: Scene,
    rot: NodeId,
    vila_y: f32,
    ben: HashMap<String, NodeId>,
    huvud_vila: Vec3,
    /// Meshys hundgång: per ben en kvaternion per bildruta, och rotens höjd per bildruta
    gang: (Vec<(NodeId, Vec<Quat>)>, Vec<f32>),
    /// baktåns led i modellens rum (vridpunkten när dinon reser sig)
    bakta: Vec3,
    ogon: Vec<Punkt>,
    nos: Vec<Punkt>,
    /// tårna och deras höjd i vila (kontaktskuggorna)
    tar: Vec<(NodeId, f32)>,
    /// bakfötternas z där de sätts ner under glidningen upp på stenen (NAN: benen i vila)
    bak_plant: [[f32; 3]; 2],
    kinder: Vec<Punkt>,
    #[allow(dead_code)]
    prickar: Vec<Punkt>,
    mun: Vec<Vec3>,
    huvud: NodeId,
    s: f64,
    // stenen
    sten: Vec<NodeId>,
    sten_c: Vec3,
    sten_ry: f32,
    sten_spricka: Vec<Vec<Vec3>>,
    sten_drag: Vec<kr::Drag>,
    sten_ruta: [f64; 4],
    sten_skal: Vec<[f64; 2]>,
    sten_mitt: [f64; 2],
    sten_radie: f64,
    // frukten
    frukt: Vec3,
    /// dinons 2D-ansikte
    ans: Ansikte,
    mamma: Mamma,
    /// effektljuden på tidslinjen (fotsteg, kritan, stenen, tuggan, glädjen)
    pub ljud: Vec<kritan::ljud::Ljud>,
    /// grästuvor i förgrunden (punkt på marken, höjd i m, frö): framför fötterna, så dinorna står i ängen och inte på den
    tuvor: Vec<(Vec3, f32, u32)>,
    renderer: Renderer,
}

impl Dino {
    pub fn new() -> Self {
        let model = Model::from_gltf(include_bytes!("../../dino5-rigg.glb")).expect("dino5-rigg.glb");
        let mut farg = Scene::new();
        let inst = model.add_to(&mut farg, None);
        let b = model.bounds();
        let vila_y = -b.min.y;
        farg[inst.root].position = vec3(0., vila_y, 0.);
        let (mid, parent) = farg.nodes().find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, n)| (id, n.parent())).expect("riggad mesh");
        let (geo, skin, map) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.skin.clone(), m.material.map.clone()) };
        { let m = farg[mid].mesh_mut().unwrap(); let mut mat = Material::unlit(Rgb::WHITE);
            // kritkorn, kritdrag och papperets tand inbakade i dinons textur (som ../fframes)
            mat.map = Texture::decode(include_bytes!("../media/dino-tex-krita.png")).ok().map(std::sync::Arc::new).or(map); m.material = mat; m.cast_shadow = false; }
        let mut skal = Node::mesh(skal_geometri(&geo), Material::unlit(Rgb::hex(KONTUR)).side(Side::Back)).named("skal");
        if let Some(m) = skal.mesh_mut() { m.skin = skin; m.cast_shadow = false; m.receive_shadow = false; }
        let sid = match parent { Some(p) => farg.add_to(p, skal), None => farg.add(skal) };
        let ben: HashMap<String, NodeId> = ["root", "hips", "chest", "neck1", "head", "frontLeg.L_01", "frontLwr.L", "frontLeg.R_01", "frontLwr.R",
            "rearLeg.L_01", "rearHorselink.L", "rearLwr.R", "rearHorselink.R", "tail_01", "tail3", "tail4", "tail_04",
            "frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"]
            .iter().filter_map(|n| inst.find(&farg, n).map(|id| (n.to_string(), id))).collect();
        let a: Value = serde_json::from_str(include_str!("../../ansikte.json")).expect("ansikte.json");
        let las = |k: &str| -> Vec<Punkt> { a[k].as_array().unwrap().iter().filter_map(|p| Some(Punkt {
            ben: { let n = p["ben"].as_str()?; inst.find(&farg, n).or_else(|| inst.find(&farg, &n.replace("LegR_", "Leg.R_").replace("LegL_", "Leg.L_")))? }, p: v3(&p["p"]), n: v3(&p["n"]), r: p["r"].as_f64().unwrap_or(1.) })).collect() };
        let (ogon, kinder, prickar) = (las("ogon"), las("kinder"), las("prickar"));
        // näsborrarna isär åt sidorna (som ../fframes)
        let mut nos = las("nos");
        if nos.len() == 2 { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -0.03 } else { 0.03 }, 0., 0.); } }
        let tar: Vec<(NodeId, f32)> = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"].iter().filter_map(|n| inst.find(&farg, n)).map(|id| (id, farg.world_matrix(id).w_axis.y)).collect();
        let mun: Vec<Vec3> = a["mun"].as_array().unwrap().iter().map(v3).collect();
        let huvud = ben["head"];
        let s = a["skala"].as_f64().unwrap() / 1.9;
        let huvud_vila = farg[huvud].position;
        let gang = {
            let g: Value = serde_json::from_str(include_str!("../../meshy-gang/dog-walk.json")).expect("dog-walk.json");
            let q = |v: &Value| Quat::from_xyzw(v[0].as_f64().unwrap() as f32, v[1].as_f64().unwrap() as f32, v[2].as_f64().unwrap() as f32, v[3].as_f64().unwrap() as f32);
            let spar = g["ben"].as_object().unwrap().iter().filter_map(|(k, v)| Some((*ben.get(k.as_str())?, v.as_array()?.iter().map(q).collect::<Vec<_>>()))).collect();
            let hojd = g["ben"]["root_y"].as_array().unwrap().iter().map(|v| v.as_f64().unwrap() as f32).collect();
            (spar, hojd)
        };
        let ans = Ansikte { ogon: ogon.clone(), nos: nos.clone(), kinder: kinder.clone(), mun: mun.clone(), huvud, s,
            mun_storlek: MUN_STORLEK, mun_farg: "#7A2440", kind_farg: "#FF6E87", tunga: "#E0607F", mun_id: "munhal", fransar: false, oga: 1., skugga: "#D46389", skugg_mask: "dinoskugg" };
        let vm = |sc: &Scene, n: &str| sc.world_matrix(ben[n]).transform_point3(Vec3::ZERO);
        let bakta = (vm(&farg, "rearToe.L") + vm(&farg, "rearToe.R")) * 0.5 - vec3(0., vila_y, 0.);
        let mut d = Self { farg, mask: Scene::new(), rot: inst.root, vila_y, ben, huvud_vila, gang, bakta, ogon, nos, tar, bak_plant: [[f32::NAN; 3]; 2], kinder, prickar, mun, huvud, s,
            sten: vec![], sten_c: Vec3::ZERO, sten_ry: 0., sten_spricka: vec![], sten_drag: vec![], sten_ruta: [0.; 4], sten_skal: vec![],
            sten_mitt: [0.; 2], sten_radie: 0., frukt: Vec3::ZERO, ans, mamma: Mamma::ny(), ljud: vec![], tuvor: vec![], renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear) };

        // posera i new() utan rörelserna i verklig tid (andning och huvudets svaj står i noll vid −66,3 s, inget ätande)
        TV.with(|c| c.set(-66.3));
        // bakfötternas platser: där vilobenen står vid de tiderna
        let mut plant = [[0f32; 3]; 2];
        for i in 0..2 { for k in 0..3 {
            let mut sc = d.farg.clone(); d.posera(&mut sc, BAK_PLANT[i][k]);
            plant[i][k] = sc.world_matrix(d.ben[["rearToe.L", "rearToe.R"][i]]).w_axis.z;
        } }
        d.bak_plant = plant;

        // stenen: framfötternas sulor i slutläget avgör var den ligger och hur hög den är
        let mut sc = d.farg.clone();
        d.posera(&mut sc, LYFT.1 + 0.3);
        let fot = |sc: &Scene, n: &str| sc.world_matrix(d.ben[n]).transform_point3(Vec3::ZERO);
        let (fl, fr) = (fot(&sc, "frontToe.L"), fot(&sc, "frontToe.R"));
        let sula = (fl.y + fr.y) * 0.5 - SULA;
        let c = vec3(0., 0., (fl.z + fr.z) * 0.5 + 0.1);
        let p = 2. / STEN_E;
        // höjden så att stenen precis bär hela foten (från hälen till tåspetsen, där kupolen är högst)
        let under = (0..=10).map(|j| { let z = fl.z + FOT.0 + (FOT.1 - FOT.0) * j as f32 / 10.;
            (1. - (fl.x.abs() / STEN_RX).powf(p) - ((z - c.z).abs() / STEN_RZ).powf(p)).max(0.).powf(1. / p) }).fold(0., f32::max);
        let ry = (sula - 0.004) / under;
        d.sten_c = c; d.sten_ry = ry;
        let sten_geo = sten_geometri(c, ry);
        let mut sten_mat = Material::unlit(Rgb::WHITE);
        sten_mat.map = Some(std::sync::Arc::new(sten_textur()));
        let n1 = d.farg.add(Node::mesh(sten_geo.clone(), sten_mat).named("sten"));
        let n2 = d.farg.add(Node::mesh(skal_geometri(&sten_geo), Material::unlit(Rgb::hex(STEN_KONTUR)).side(Side::Back)).named("stenskal"));
        d.sten = vec![n1, n2];
        // inga skuggkartor från stenen
        for n in [n1, n2] { if let Some(m) = d.farg[n].mesh_mut() { m.cast_shadow = false; m.receive_shadow = false; } }
        // sprickorna på framsidan (mot kameran, x < 0), samma i teckningen och på den riktiga stenen
        let pa_ytan = |y: f32, dz: f32| { let z = c.z + dz; let q = (1. - (y / ry).powf(p) - (dz / STEN_RZ).abs().powf(p)).max(0.); vec3(-STEN_RX * q.powf(1. / p) - 0.004, y, z) };
        d.sten_spricka = vec![
            [(0.82, -0.05), (0.62, 0.0), (0.48, -0.04), (0.34, 0.03)].iter().map(|&(y, dz)| pa_ytan(y * ry, dz * STEN_RZ * 2.2)).collect(),
            [(0.55, 0.30), (0.42, 0.40), (0.30, 0.36)].iter().map(|&(y, dz)| pa_ytan(y * ry, dz * STEN_RZ * 2.2)).collect(),
        ];
        // teckningen: stenens kontur i bild (konvexa höljet av den projicerade stenen) och sprickorna, i kamerans px när kritan ritar
        let cam = d.kamera(KR_T.rit[0]);
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let hull = holje(sten_geo.positions.iter().map(|q| pr(*q)).collect());
        // börja uppe till höger (kritan kommer därifrån)
        let i0 = (0..hull.len()).max_by(|&i, &j| (hull[i][0] - hull[i][1]).total_cmp(&(hull[j][0] - hull[j][1]))).unwrap();
        let ring: Vec<[f64; 2]> = (0..hull.len()).map(|k| hull[(i0 + k) % hull.len()]).collect();
        let mut dd = format!("M{:.1} {:.1}", ring[0][0], ring[0][1]);
        for q in &ring[1..] { dd += &format!(" L{:.1} {:.1}", q[0], q[1]); }
        dd += "Z";
        let mut drag = vec![dd];
        for sp in &d.sten_spricka {
            let q: Vec<[f64; 2]> = sp.iter().map(|x| pr(*x)).collect();
            let mut s = format!("M{:.1} {:.1}", q[0][0], q[0][1]);
            for x in &q[1..] { s += &format!(" L{:.1} {:.1}", x[0], x[1]); }
            drag.push(s);
        }
        let (m, r) = kr::mat(&drag);
        d.sten_drag = m; d.sten_ruta = r;
        d.sten_mitt = [(r[0] + r[2]) / 2., (r[1] + r[3]) / 2.];
        d.sten_radie = ((r[2] - r[0]).hypot(r[3] - r[1])) / 2.;
        d.sten_skal = hull;

        // frukten: precis framför munnen när dinon sträcker sig från stenen
        let mut sc = d.farg.clone();
        d.posera(&mut sc, BETT.0);
        let (mitt, _) = d.mun_varld(&sc);
        d.frukt = mitt + vec3(-0.02, -0.03, FRUKT_R as f32 * 0.85);
        if std::env::var_os("DINO_MATT").is_some() {
            for tvv in [ATA[1].0 + 0.36 * ATA_DOPP, ATA[1].0 + 0.9 * ATA_DOPP] { TV.with(|c| c.set(tvv)); let mut sc = d.farg.clone(); d.posera(&mut sc, tvv - FORE);
                let (m, _) = d.mun_varld(&sc); eprintln!("ätandet: munnen vid {tvv:.2} {m:?}"); }
            TV.with(|c| c.set(-66.3));
            for t in [8.3, HOPP.1 + 0.5 * (HOPP.2 - HOPP.1)] { let mut sc = d.farg.clone(); d.posera(&mut sc, t); let (m, _) = d.mun_varld(&sc);
                eprintln!("munnen vid {t} s: {m:?}, frukten {:?}, avstånd {:.2}", d.frukt, (d.frukt - m).length()); }
            eprintln!("sten c {c:?} ry {ry:.3}, sulor {:?} {:?} → {sula:.3}", fl, fr);
            // glidning: en tå som står på marken (båda bildrutorna) ska inte röra sig; hopp: största förflyttning per bildruta
            let namn = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"];
            let las = |t: f64| { let mut sc = d.farg.clone(); d.posera(&mut sc, t);
                d.tar.iter().map(|(id, y0)| { let w = sc.world_matrix(*id).w_axis; vec3(w.x, w.y - y0, w.z) }).collect::<Vec<_>>() };
            let mut forra = las(0.);
            let (mut glid, mut hopp) = ([(0f32, 0f64); 4], [(0f32, 0f64); 4]);
            for k in 1..(25 * 30) { let t = k as f64 / 30.; let nu = las(t);
                for j in 0..4 { let dz = (nu[j] - forra[j]).length();
                    if nu[j].y < 0.0005 && forra[j].y < 0.0005 && t < LYFT.0 - 0.2 && dz > glid[j].0 { glid[j] = (dz, t); }
                    if dz > hopp[j].0 { hopp[j] = (dz, t); } }
                forra = nu; }
            for j in 0..4 { eprintln!("{}: mest glidning {:.4} m/bildruta vid {:.2} s, största steg {:.4} vid {:.2} s", namn[j], glid[j].0, glid[j].1, hopp[j].0, hopp[j].1); }
            for i in 0..=50 {
                let t = KLATTRA - 0.2 + i as f64 * 0.05; let mut sc = d.farg.clone(); d.posera(&mut sc, t);
                let mut v = String::new();
                for n in ["frontToe.L", "frontToe.R"] { let q = fot(&sc, n);
                    // tåspetsen ca 0,1 m före tåleden; minsta marginal längs foten
                    let marg = (0..=10).map(|j| { let z = q.z + FOT.0 + (FOT.1 - FOT.0) * j as f32 / 10.; q.y - SULA - sten_hojd(c, ry, q.x, z) }).fold(f32::MAX, f32::min);
                    v += &format!(" {n}: z {:.2} sula {:.3} marginal {:.3} |", q.z, q.y - SULA, marg); }
                for (id, y0) in &d.tar[2..] { let w = sc.world_matrix(*id).w_axis; v += &format!(" bak {:.3} z {:.3}", w.y - y0, w.z); }
                v += &format!(" rot y {:.3}", sc[d.rot].position.y);
                eprintln!("{t:.2}{v}");
            }
        }

        d.ljud = d.ljudet();
        // tuvorna: närmare kameran (−x) än tårna. Barnet: vid starten, framför bak- och framfötterna där det stannar och framför stenen;
        // mamman: framför framfötterna (mätta i hennes pose)
        // färre tuvor (Sanna 20/12): en vid starten, en där barnet stannar, en vid stenen och en vid mamman
        let mut tuvor = vec![(vec3(-0.55, 0., -1.35), 0.22, 1), (vec3(-0.5, 0., 0.48), 0.21, 2)];
        // två tuvor mot stenens fot, på kamerasidan
        let c = d.sten_c;
        tuvor.push((vec3(-STEN_RX - 0.06, 0., c.z - 0.2), 0.2, 4));
        let mut ms = d.mamma.farg.clone();
        d.mamma.posera(&mut ms, 8.);
        for (i, (id, _)) in d.mamma.tar.iter().take(1).enumerate() {
            let w = ms.world_matrix(*id).w_axis;
            tuvor.push((vec3(w.x - 0.5, 0., w.z + 0.05 - 0.1 * i as f32), 0.34, 5 + i as u32));
        }
        d.tuvor = tuvor;

        // ljusmasken: samma scen, vit matt yta, inget skal, ett huvudljus snett uppifrån framifrån och lite fyllnadsljus
        let mut mask = d.farg.clone();
        mask[sid].visible = false;
        mask[n2].visible = false;
        { let m = mask[mid].mesh_mut().unwrap(); m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); }
        { let m = mask[n1].mesh_mut().unwrap(); m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); }
        // solen som i ängen: lågt till vänster i bild (−Z), lite mot kameran (−X) (som ../fframes)
        mask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-3.2, 2.6, -1.5))));
        mask.add(Node::light(Light::ambient(Rgb::WHITE, 0.45)));
        d.mask = mask;
        d
    }

    /// fötterna i marken eller på stenen: lägsta tån (över marken eller stenens topp under foten) sätts på ytan
    fn plantera(&self, sc: &mut Scene) {
        let lagst = self.tar.iter().map(|(id, y0)| { let w = sc.world_matrix(*id).w_axis;
            w.y - y0 - self.sten_under(w.x, w.z) }).fold(f32::MAX, f32::min);
        if lagst.is_finite() { let p = sc[self.rot].position; sc[self.rot].position = p - vec3(0., lagst, 0.); }
    }

    /// var bakfot i (0 vänster, 1 höger) ska stå i z: stilla mellan stegen, mjukt fram under steget
    fn bak_mal(&self, i: usize, t: f64) -> f32 {
        let p = self.bak_plant[i];
        let s = BAK_STEG[i];
        if t < s[0].0 { p[0] } else if t < s[0].1 { p[0] + (p[1] - p[0]) * mjuk((t - s[0].0) / (s[0].1 - s[0].0)) as f32 }
        else if t < s[1].0 { p[1] } else { p[1] + (p[2] - p[1]) * mjuk((t - s[1].0) / (s[1].1 - s[1].0)) as f32 }
    }

    /// stenens högsta punkt under en fot (tåleden i x, z; foten från hälen till tåspetsen), 0 utanför stenen
    /// Fotstegen i gångerna: varje gång en tå som lyfts minst 1 cm sätts ned igen (mätt med posera var 1/60 s), ett litet tassteg
    /// i gräset, starkare ju högre foten lyftes. Frambenen lite starkare än bakbenen. Klättringen har bestämda tider (se ljudet).
    fn fotsteg(&self) -> Vec<(f64, f64)> {
        let mut ut = vec![];
        let mut topp = [0f32; 4];
        for k in 0..((KLATTRA * 60.) as usize) {
            let t = k as f64 / 60.;
            if t > HOPP.0 - 0.1 && t < HOPP.2 + 0.6 { continue; }
            let mut sc = self.farg.clone();
            self.posera(&mut sc, t);
            for (j, (id, y0)) in self.tar.iter().enumerate() {
                let w = sc.world_matrix(*id).w_axis;
                let h = w.y - y0 - self.sten_under(w.x, w.z);
                if h > topp[j] { topp[j] = h; }
                if h < 0.004 && topp[j] > 0.01 {
                    ut.push((t, (topp[j] as f64 / 0.035).clamp(0.5, 1.) * if j < 2 { 1. } else { 0.8 }));
                    topp[j] = 0.;
                }
                if h < 0.004 { topp[j] = topp[j].min(0.); }
            }
        }
        ut
    }

    /// Ljudet: bara effekter ur assets/ljud/effekter (inga röster, ingen musik). Volymerna ger toppar kring −10 till −16 dBFS i filmen
    /// (las räknar vol × 0,4, mätt med volumedetect per avsnitt).
    fn ljudet(&self) -> Vec<kritan::ljud::Ljud> {
        use serde_json::json;
        let ef = |f: &str| format!("assets/ljud/effekter/{f}.m4a");
        let mut l = vec![];
        let steg = self.fotsteg();
        if std::env::var_os("DINO_MATT").is_some() { eprintln!("gången slutar i z {:.3} (Z0 {Z0:.3}) och {:.3} (Z1 {Z1:.3})", dino_z(GANG1.1), dino_z(GANG2.1)); }
        if std::env::var_os("DINO_MATT").is_some() { eprintln!("fotsteg: {}", steg.iter().map(|(t, s)| format!("{t:.2}({s:.1})")).collect::<Vec<_>>().join(" ")); }
        let v = verklig;
        for (i, (t, s)) in steg.into_iter().enumerate() {
            l.push(json!({ "t": v(t), "fil": ef(&format!("tass/tass-{}", i % 6 + 1)), "vol": 1.2 * s }));
        }
        // klättringen: framfötterna landar på stenen (båda, nästan samtidigt, marginalen når 0 vid 22,5 s), bakfötternas fyra steg (BAK_STEG)
        for (t, vol) in [(22.42, 1.3), (22.5, 1.1)] { l.push(json!({ "t": v(t), "fil": ef("tass/tass-2"), "vol": vol })); }
        for (i, t) in BAK_STEG.iter().flatten().map(|s| s.1).enumerate() { l.push(json!({ "t": v(t), "fil": ef(&format!("tass/tass-{}", i + 3)), "vol": 0.9 })); }
        // kritan ritar stenen: krita-ritar i slinga medan den ritar (som Kritans bok), sedan blir stenen riktig: tindra och en mjuk duns i gräset
        l.push(json!({ "t": v(KR_T.rit[0]), "fil": ef("krita-ritar/krita-ritar-1"), "vol": 2.6, "langd": KR_T.rit[1] - KR_T.rit[0] + 0.3, "loop": true, "fade": 0.4 }));
        l.push(json!({ "t": v(FYLL[0]), "fil": ef("tindra/tindra-3"), "vol": 1.0 }));
        l.push(json!({ "t": v(FYLL[1] - 0.1), "fil": ef("sten-gras/sten-gras-1"), "vol": 1.3 }));
        // tuggan i frukten och tuggandet, sedan glad
        l.push(json!({ "t": v(BETT.0), "fil": ef("knaper-morot/knaper-morot-1"), "vol": 3.0 }));
        l.push(json!({ "t": v(TUGGA.0), "fil": ef("triceratops-tugg/triceratops-tugg-1"), "vol": 3.5, "langd": TUGGA.1 - TUGGA.0, "fade": 0.3 }));
        // tuggandet i början: varje dopp nappar ett blad och tuggar (lågt)
        for &(a, b) in &ATA { for k in 0..8 { let t = a + k as f64 * ATA_DOPP + 0.3 * ATA_DOPP;
            if t >= 0. && t < b { l.push(json!({ "t": t, "fil": ef(&format!("triceratops-tugg/triceratops-tugg-{}", k % 2 + 1)), "vol": 1.5, "langd": 1.1, "fade": 0.3 })); } } }
        // dinornas prat (verklig tid): aldrig under en replik, minst 0,3 s ifrån
        for (t, f, vol) in [(NICK, "dinon-hej/dinon-hej-1", 2.2), (ROP.0 + 0.2, "dinon-rop/dinon-rop-1", 2.0), (ROP.1 + 0.2, "mamma-svar/mamma-svar-1", 2.0),
            (verklig(3.45) + 0.05, "dinon-hej/dinon-hej-2", 1.6),
            (verklig(7.2) + 0.7, "dinon-oj/dinon-oj-1", 2.0), (verklig(HOPP.1 - 0.03), "hopp-mjuk/hopp-mjuk-2", 0.6),
            (verklig(HOPP.2), "tass/tass-3", 1.9), (verklig(HOPP.2) + 0.04, "tass/tass-5", 1.4), (verklig(10.6) + 0.3, "dinon-ledsen/dinon-ledsen-2", 1.9), (TROST.0 + 0.3, "mamma-svar/mamma-svar-2", 0.8),
            (verklig(17.95) + 1.25 + 0.3, "dinon-glad/dinon-glad-1", 2.2), (verklig(17.95) + 1.25 + 0.3 + 9.95, "dinon-glad/dinon-glad-2", 2.2), (verklig(17.95) + 1.25 + 0.3 + 11.25, "mamma-svar/mamma-svar-2", 1.0), (verklig(17.95) + 1.25 + 0.3 + 13.2, "dinon-fniss/dinon-fniss-1", 2.0)] {
            l.push(json!({ "t": t, "fil": ef(f), "vol": vol }));
        }
        // effekterna duckar lite under Malin
        let langd = |f: &str| kritan::ljud::probe(&format!("{ROT}/{f}")).0;
        let repl: Vec<(f64, f64)> = ROST.iter().map(|(f, t, _)| (*t, t + langd(&format!("assets/ljud/roster/mat-i-tradet/{f}.m4a")))).collect();
        for x in l.iter_mut() {
            let t0 = x["t"].as_f64().unwrap();
            let t1 = t0 + x["langd"].as_f64().unwrap_or_else(|| langd(x["fil"].as_str().unwrap()));
            if repl.iter().any(|&(a, b)| t0 < b + 0.1 && t1 > a - 0.1) { x["vol"] = json!(x["vol"].as_f64().unwrap() * 0.7); }
        }
        for (f, t, vol) in ROST { l.push(json!({ "t": t, "fil": format!("assets/ljud/roster/mat-i-tradet/{f}.m4a"), "vol": vol })); }
        kritan::ljud::las(&serde_json::to_string(&l).unwrap(), ROT)
    }

    fn sten_under(&self, x: f32, z: f32) -> f32 {
        (0..=6).map(|j| sten_hojd(self.sten_c, self.sten_ry, x, z + FOT.0 + (FOT.1 - FOT.0) * j as f32 / 6.)).fold(0., f32::max)
    }

    /// munnens mitt i världen och huvudets framåtriktning
    fn mun_varld(&self, sc: &Scene) -> (Vec3, Vec3) {
        let m = sc.world_matrix(self.huvud);
        let mc = self.mun[self.mun.len() / 2];
        (m.transform_point3(mc), m.transform_vector3(Vec3::Z).normalize())
    }

    /// benens rotation i bildrutan (samma i färg- och maskscenen)
    fn posera(&self, sc: &mut Scene, t: f64) -> (Vec3, Min) {
        let mut r: HashMap<&str, [f64; 3]> = HashMap::new();
        let mut vrid = |n: &'static str, x: f64, y: f64, z: f64| { let e = r.entry(n).or_insert([0.; 3]); e[0] += x; e[1] += y; e[2] += z; };
        let tv = tv();
        let andas = (TAU * tv / 2.6).sin();

        // ---- gången: Meshys hundgång (läggs på efter vriden nedan), kroppen följer dino_z ----
        let z = dino_z(t);
        let ut_bak = gang_ut(t);
        // bakbenen tar egna korta steg med fötterna stilla i marken när dinon glider upp på stenen (bak_ik)
        let glid = t > LYFT.0 - 0.2;
        for (i, nedre) in ["rearHorselink.L", "rearHorselink.R"].iter().enumerate() {
            if let Some(u) = bak_steg_u(i, t) { vrid(nedre, 0.5 * (PI * u).sin(), 0., 0.); }
        }

        // ---- klättringen: dinon reser sig kring baktårna, framfötterna lyfts upp på stenen, tårna hålls plana ----
        // första försöket: reser sig lite på bakbenen (så hög den kan bli)
        let a = resning(t) + 0.1 * fonster(t, 7.2, 8.3, 0.6);
        // lyftet: snabbt upp (knät böjs) innan dinon glider fram, långsamt ner på stenen
        let lu = kl((t - KLATTRA) / 2.0);
        let lyft = if lu < 0.35 { mjuk(lu / 0.35) } else { 1. - mjuk((lu - 0.35) / 0.65) };
        for (ovre, nedre) in [("frontLeg.L_01", "frontLwr.L"), ("frontLeg.R_01", "frontLwr.R")] { vrid(ovre, -0.5 * lyft, 0., 0.); vrid(nedre, 1.0 * lyft, 0., 0.); }
        for n in ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"] { vrid(n, a, 0., 0.); }
        let indrag0 = hopp(t).2;
        for (ovre, nedre) in [("frontLeg.L_01", "frontLwr.L"), ("frontLeg.R_01", "frontLwr.R")] { vrid(ovre, -0.3 * indrag0, 0., 0.); vrid(nedre, 0.6 * indrag0, 0., 0.); }
        for n in ["rearHorselink.L", "rearHorselink.R"] { vrid(n, 0.35 * indrag0, 0., 0.); }

        // ---- huvudet och ansiktet ----
        let upp = fonster(t, 5.4, 10.6, 0.6);              // tittar upp på frukten
        let ser = fonster(t, 5.6, 6.9, 0.3);               // får syn på den
        let str1 = fonster(t, 7.2, 8.3, 0.6);              // sträcker sig, når inte
        let str2 = fonster(t, 9.05, 10.15, 0.3);           // hoppet: tittar på frukten, sträcker halsen mot den i luften
        let (luft, tryck, indrag) = hopp(t);
        let ledsen = fonster(t, 10.6, 12.5, 0.45);
        let sten = fonster(t, 12.5, 17.2, 0.6);            // tittar på när kritan ritar
        let forv = fonster(t, 17.2, 18.2, 0.25);           // stenen blir riktig
        let glad1 = fonster(t, 18.2, 19.4, 0.3);
        let ner = fonster(t, 19.0, 21.6, 0.5);             // tittar på stenen när den kliver fram
        let titta = fonster(t, 22.3, 23.4, 0.3);           // uppe: tittar på frukten
        let strack = fonster(t, 23.1, BETT.1 + 0.1, 0.8);  // sträcker sig fram till frukten
        let tugga = fonster(t, TUGGA.0, TUGGA.1, 0.2);
        let glad2 = mjuk((t - 27.5) / 0.4);
        // på väg in tittar dinon mot kameran och nickar två gånger (som ../fframes)
        // i första pausen: hej (nick), sedan tittar dinon upp på mamma medan hon svarar
        let mm = fonster(tv, TITTA_MAMMA.0, TITTA_MAMMA.1, 0.4);
        let titt = fonster(tv, TITT.0, TITT.1, 0.45);
        // början: äter blad ur den låga plantan (dopp ner, nappar, upp och tuggar), tittar åt vänster och höger, ropar, lyssnar
        let (ata, dopp, tugg0) = ata(tv);
        let vl = fonster(tv, VANSTER.0, VANSTER.1, 0.35);
        let hg = fonster(tv, HOGER.0, HOGER.1, 0.35);
        let ropa = fonster(tv, ROP.0, ROP.1, 0.25);
        let lyss = fonster(tv, LYSSNA.0, LYSSNA.1, 0.4);
        // stor och liten: tittar upp på mamma när hon sträcker sig, sedan ner på sig själv; slutet: upp på halsen, sedan de höga löven
        let mh = fonster(tv, TITTA_HOG.0, TITTA_HOG.1, 0.5);
        let sj = fonster(tv, SJALV.0, SJALV.1, 0.5);
        let sh = fonster(tv, SLUT_HALS.0, SLUT_HALS.1, 0.6);
        let sl = fonster(tv, SLUT_LOV.0, SLUT_LOV.1, 0.7);
        let nick = 0.11 * fonster(tv, NICK, NICK + 1.2, 0.15) * (0.5 - 0.5 * (TAU * (tv - NICK) / 0.6).cos());
        vrid("neck1", 0., -0.55 * titt - 0.95 * vl - 0.2 * sj, 0.);
        vrid("head", nick, -0.85 * titt - 1.35 * vl - 0.3 * sj, 0.);
        // första försöket: så lång den kan, halsen helt utsträckt
        let langd = (str1 + str2 + strack).min(1.);   // halsen sträcks
        let hx = 0.12 * ata + 0.55 * dopp - 0.1 * vl - 0.2 * hg - 0.35 * ropa - 0.12 * lyss - 0.45 * mh + 0.95 * sj - 0.35 * sh - 0.3 * sl
            - 0.3 * mm - 0.12 * upp - 0.14 * str1 - 0.22 * str2 + 0.22 * ledsen + 0.14 * sten - 0.2 * forv + 0.1 * ner - 0.08 * titta - 0.12 * strack
            + 0.06 * tugga * (TAU * 2.3 * (t - TUGGA.0)).sin() - 0.06 * glad2;
        let hy = -0.5 * dopp + 0.25 * hg + 0.1 * lyss + 0.12 * sh - 0.2 * ledsen - 0.12 * sten - 0.15 * glad1 - 0.28 * glad2 * (1. - sh) + 0.02 * (TAU * tv / 5.1).sin() * (1. - upp) - VANT * mjuk((t - 21.0) / 3.2);
        let hz = 0.1 * glad1 + 0.09 * glad2 * (TAU * 0.35 * (tv - verklig(27.5))).sin() - 0.08 * ledsen;
        vrid("neck1", 0.5 * hx, 0.4 * hy, 0.4 * hz);
        // tuggar frukten med ansiktet mer mot kameran (Sanna 20/12)
        let tv_t = fonster(t, BETT.1, TUGGA.1 + 0.3, 0.4);
        vrid("neck1", 0., -0.35 * tv_t, 0.);
        vrid("head", 0., -0.4 * tv_t, 0.);
        vrid("head", 0.6 * hx - 0.05 * a, 0.6 * hy, 0.6 * hz);
        // svansen: lyfts när dinon reser sig (annars i marken), viftar när dinon är glad
        let vift = (glad1 + 0.7 * tugga + glad2).min(1.);
        vrid("tail_01", 0.9 * a, 0., 0.);
        for (i, n) in ["tail_01", "tail3", "tail4", "tail_04"].iter().enumerate() {
            vrid(n, 0., (0.05 + 0.22 * vift - 0.03 * ledsen) * (TAU * (0.4 + 1.5 * vift) * tv - 0.7 * i as f64).sin() * (1. - ut_bak), 0.);
        }
        for (n, [x, y, zz]) in r { if let Some(&id) = self.ben.get(n) { sc[id].rotation = rot(x, y, zz); } }
        if let Some(&c) = self.ben.get("chest") { andas_brost(sc, c, 0.007 * andas); }
        // i luften sträcker den nosen fram mot frukten (stannar 5–10 cm från den)
        sc[self.huvud].position = self.huvud_vila + vec3(0., 0.12, 0.08) * langd as f32 + vec3(0., 0.02, HOPP_FRAM) * indrag as f32;

        // roten: reser sig kring baktårna
        let q = Quat::from_rotation_x(-a as f32);
        let mut bas = vec3(0., self.vila_y, z as f32);
        // hundgången: bildrutorna blandas mjukt in (ut_bak); halsens och huvudets titt och nick (satta ovan) läggs ovanpå
        if ut_bak > 1e-4 {
            let (spar, hojd) = &self.gang;
            let n = hojd.len();
            let x = (if t < GANG2.0 - 0.5 { (t - GANG1.0).max(0.) * SPRING } else { t - GANG2.0 }) / PRESET_TID * n as f64;
            let (i, u) = (x.floor() as usize % n, x.fract() as f32);
            let k = (i + 1) % n;
            let nacke = self.ben.get("neck1").copied();
            for (id, qs) in spar {
                let g = Quat::IDENTITY.slerp(qs[i].slerp(qs[k], u), ut_bak as f32);
                sc[*id].rotation = if Some(*id) == nacke || *id == self.huvud { g * sc[*id].rotation } else { g };
            }
            bas.y += (hojd[i] + (hojd[k] - hojd[i]) * u) * ut_bak as f32;
            // springet: en liten studs per steg (två per cykel), bara i första gången
            if t < GANG2.0 - 0.5 { bas.y += (0.022 * (TAU * x / n as f64 * 2.).sin().abs() * ut_bak) as f32; }
        }
        // ätandet i början (Sanna 20/12): kroppen vriden en bit mot kameran medan barnet står still, vrids tillbaka i första gången
        let qy = Quat::from_rotation_y((-ATA_VRID * (1. - mjuk(t / 1.0))) as f32);
        sc[self.rot].rotation = qy * q;
        sc[self.rot].position = bas + qy * (self.bakta - q * self.bakta);
        let sy = 1. - 0.07 * tryck + 0.04 * indrag;
        sc[self.rot].scale *= vec3((1. + 0.025 * tryck) as f32, sy as f32, (1. + 0.025 * tryck) as f32);
        self.plantera(sc);
        if luft > 0. { sc[self.rot].position.y += luft as f32; }
        // bakfötterna står still i marken medan dinon glider fram: lårets vinkel sätts så att foten hamnar där den ska
        if glid && !self.bak_plant[0][0].is_nan() {
            for (i, (ovre, ta)) in [("rearLeg.L_01", "rearToe.L"), ("rearLwr.R", "rearToe.R")].iter().enumerate() {
                let (Some(&ob), Some(&tb)) = (self.ben.get(*ovre), self.ben.get(*ta)) else { continue };
                let mal = self.bak_mal(i, t);
                let bas = sc[ob].rotation;
                let mut zav = |d: f32| { sc[ob].rotation = bas * Quat::from_rotation_x(d); sc.world_matrix(tb).w_axis.z };
                let (mut d0, mut z0, mut d1) = (0f32, zav(0.), 0.05f32);
                let mut z1 = zav(d1);
                for _ in 0..5 {
                    if (z1 - z0).abs() < 1e-6 || (z1 - mal).abs() < 1e-4 { break; }
                    let d2 = (d1 + (mal - z1) * (d1 - d0) / (z1 - z0)).clamp(-0.9, 0.9);
                    (d0, z0, d1) = (d1, z1, d2);
                    z1 = zav(d1);
                }
            }
            self.plantera(sc);
        }

        let blinka = blink(tv, &blinkar(2.4));
        let mun = 0.1 + tugg0 + 1.1 * ropa + 0.3 * ser + 0.35 * str1 + 0.45 * str2 + 0.6 * glad1 + 0.9 * forv + 0.2 * titta
            + 0.95 * strack * (1. - mjuk((t - BETT.0 - 0.15) / 0.2))
            + tugga * 0.62 * (0.5 - 0.5 * (TAU * 2.3 * (t - TUGGA.0)).cos()) + 0.55 * glad2;
        let min = Min {
            oppen: blinka * (1. - 0.25 * ledsen),
            stor: 1. + 0.2 * lyss + 0.15 * mh + 0.12 * sl + 0.25 * ser + 0.1 * sten + 0.3 * forv + 0.18 * titta,
            glad: (glad1 + tugga + glad2 + 0.7 * titt + 0.6 * mm + 0.35 * ata + 0.5 * lyss + 0.5 * mh).min(1.),
            mun: mun.min(1.2),
            smal: (0.6 * ropa + ser + forv + 0.6 * str1 + 0.6 * str2 + 0.4 * strack).min(1.),
            ledsen,
        };
        (bas, min)
    }

    /// helbild till och med klättringen, sedan glider kameran in till en halvbild med stenen, dinon och frukten
    fn kamera(&self, t: f64) -> Camera {
        let u = mjuk((t - 21.0) / 3.2);
        let zc = P as f32 - 0.1;
        // vidare än förut, så att den stora mamman får plats; närbilden i slutet rymmer båda huvudena
        // början: närbild på barnet till vänster (mamma utanför bild); kameran går ut till helbilden medan barnet går till henne
        let w = (1. - narbild_start(t)) as f32;
        // närbilden glider sakta åt höger medan barnet äter (kameran står aldrig helt still)
        let glid = (0.35 * mjuk(tv() / 24.) - 0.15) as f32;
        let pos = vec3(-4.4, 0.95, Z_START as f32 + 0.1 + glid).lerp(vec3(-7.9, 1.6, zc + 0.55), w).lerp(vec3(-5.6, 1.45, P as f32 + 1.5), u as f32);
        // siktar högre än figurerna, så att fötterna och stammen hamnar på den ljusa marken framför ängens buskrad (buskarnas fot y ≈ 895)
        let mot = vec3(0., 0.6, Z_START as f32 + 0.1 + 0.6 * glid).lerp(vec3(0., 1.74, zc + 0.55), w).lerp(vec3(0., 1.5, P as f32 + 0.68), u as f32);
        // slutet: kameran tippar upp längs trädet (ren vridning, ängen flyttas lika mycket i bild)
        let fi = tipp(tv()) as f32;
        let dir = mot - pos;
        let hoger = dir.cross(Vec3::Y).normalize();
        let mot = pos + Quat::from_axis_angle(hoger, fi) * dir;
        Camera::perspective(30.).position(pos).look_at(mot).clip(0.05, 60.)
    }
}

/// blinkning: ögat stängs 0,08 s, halvt 0,05 s på var sida
fn blink(t: f64, nar: &[f64]) -> f64 { nar.iter().fold(1., |m: f64, &b| { let d = (t - b).abs(); m.min(if d < 0.08 { 0.08 } else if d < 0.15 { 0.5 } else { 1. }) }) }

/// stenen: en kupol som superellips (plattare topp), lite ojämn på sidorna men slät upptill där fötterna står
fn sten_geometri(c: Vec3, ry: f32) -> Geometry {
    let mut g = Geometry::sphere_partial(1., 48, 20, 0., std::f32::consts::FRAC_PI_2);
    let e = STEN_E;
    let sp = |v: f32| v.signum() * v.abs().powf(e);
    for p in g.positions.iter_mut() {
        let n = *p;
        let brus = 1. + 0.05 * (1. - n.y * n.y) * ((n.x * 3.1 + n.z * 2.3).sin() * (n.z * 4.7 - n.x * 1.3 + 0.8).sin());
        *p = vec3(sp(n.x) * STEN_RX * brus, sp(n.y) * ry, sp(n.z) * STEN_RZ * brus) + c;
    }
    g.compute_vertex_normals();
    g.update_bounds();
    g
}

/// stenens textur: lila med kritkorn och några mjuka fläckar (texturen följer stenen, som dinons inbakade korn)
fn sten_textur() -> Texture {
    let h = |x: i32, y: i32| { let mut n = (x.wrapping_mul(374761393) ^ y.wrapping_mul(668265263)) as u32; n = (n ^ (n >> 13)).wrapping_mul(1274126177); ((n ^ (n >> 16)) & 0xffff) as f32 / 65535. };
    let bas = [(STEN_FARG >> 16) as f32, ((STEN_FARG >> 8) & 255) as f32, (STEN_FARG & 255) as f32];
    Texture::from_fn_data(512, 512, true, move |u, v| {
        let (x, y) = ((u * 512.) as i32, (v * 512.) as i32);
        let korn = h(x, y) * 0.6 + h(x / 2, y / 2) * 0.4;
        let flack = 0.5 + 0.5 * ((u * 19.).sin() * (v * 23. + u * 7.).sin());
        let k = 0.9 + 0.07 * flack + 0.06 * (korn - 0.5) - if korn > 0.93 { 0.07 } else { 0. };
        let c = |x: f32| (x * k).clamp(0., 255.) as u8;
        [c(bas[0]), c(bas[1]), c(bas[2]), 255]
    })
}

/// konvexa höljet (monoton kedja), punkterna i ordning runt om
fn holje(mut p: Vec<[f64; 2]>) -> Vec<[f64; 2]> {
    p.retain(|q| q[0] > -9000.);
    p.sort_by(|a, b| a[0].total_cmp(&b[0]).then(a[1].total_cmp(&b[1])));
    let kors = |o: [f64; 2], a: [f64; 2], b: [f64; 2]| (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    let mut h: Vec<[f64; 2]> = vec![];
    for pass in 0..2 {
        let start = h.len();
        let it: Box<dyn Iterator<Item = &[f64; 2]>> = if pass == 0 { Box::new(p.iter()) } else { Box::new(p.iter().rev()) };
        for q in it {
            while h.len() >= start + 2 && kors(h[h.len() - 2], h[h.len() - 1], *q) <= 0. { h.pop(); }
            h.push(*q);
        }
        h.pop();
    }
    h
}


// ---------------- mamman: står bakom trädet och äter löv ur kronan ----------------

/// mammans storlek mot modellen (modellen är lika stor som barnets)
/// 2,57 gånger modellen: ca 2,05 gånger barnets höjd (Sanna 19/12: stor, men lite mindre än 2,35)
const MAMMA_S: f32 = 2.57;
/// var mamman står: x (djupet, bakom trädet) och z (till höger om stammen)
/// i trädets djup (x), så att fötterna står på samma mark som stammen; till höger om stammen (z)
const MAMMA_POS: [f32; 2] = [0.75, 6.05];
/// vridning kring y: vänd mot trädet (−z) och lite mot kameran
const MAMMA_VRID: f32 = -2.55;
const MAMMA_KONTUR: u32 = 0x5E3A86;
/// halsens ben nerifrån och upp
const MAMMA_HALS: [&str; 5] = ["neck_01", "neck_02", "neck1", "neck2", "neck_05"];

struct Mamma {
    farg: Scene,
    mask: Scene,
    rot: NodeId,
    ben: HashMap<String, NodeId>,
    ans: Ansikte,
    /// tårna och deras höjd över marken i vila (fötterna planteras mot den lägsta)
    tar: Vec<(NodeId, f32)>,
    /// löven hon äter: en kvist som hänger ner ur kronan precis framför munnen när hon sträcker sig
    lov: Vec3,
    /// de höga löven hon når när hon sträcker sig (stor och liten)
    lov_hog: Vec3,
}

impl Mamma {
    fn ny() -> Self {
        let model = Model::from_gltf(include_bytes!("../../../da1-mamma/mamma-lila-rigg.glb")).expect("mamma-lila-rigg.glb");
        let mut farg = Scene::new();
        let inst = model.add_to(&mut farg, None);
        let b = model.bounds();
        farg[inst.root].scale = Vec3::splat(MAMMA_S);
        farg[inst.root].rotation = Quat::from_rotation_y(MAMMA_VRID);
        farg[inst.root].position = vec3(MAMMA_POS[0], -b.min.y * MAMMA_S, MAMMA_POS[1]);
        let (mid, parent) = farg.nodes().find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, n)| (id, n.parent())).expect("riggad mesh");
        let (geo, skin, map) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.skin.clone(), m.material.map.clone()) };
        { let m = farg[mid].mesh_mut().unwrap(); let mut mat = Material::unlit(Rgb::WHITE); mat.map = map; m.material = mat; m.cast_shadow = false; }
        let mut skal = Node::mesh(skal_tjock(&geo, KONTUR_TJOCK / MAMMA_S), Material::unlit(Rgb::hex(MAMMA_KONTUR)).side(Side::Back)).named("skal");
        if let Some(m) = skal.mesh_mut() { m.skin = skin; m.cast_shadow = false; m.receive_shadow = false; }
        let sid = match parent { Some(p) => farg.add_to(p, skal), None => farg.add(skal) };
        let ben: HashMap<String, NodeId> = MAMMA_HALS.iter().chain(&["head", "hips", "chest", "tail_01", "tail2", "tail3", "tail4", "tail_05", "tail_06"])
            .filter_map(|n| inst.find(&farg, n).map(|id| (n.to_string(), id))).collect();
        let a: Value = serde_json::from_str(include_str!("../mamma-ansikte.json")).expect("mamma-ansikte.json");
        let las = |k: &str| -> Vec<Punkt> { a[k].as_array().unwrap().iter().filter_map(|p| Some(Punkt {
            ben: inst.find(&farg, p["ben"].as_str()?)?, p: v3(&p["p"]), n: v3(&p["n"]), r: p["r"].as_f64().unwrap_or(1.) })).collect() };
        let ans = Ansikte {
            ogon: las("ogon"), nos: las("nos"), kinder: las("kinder"),
            mun: a["mun"].as_array().unwrap().iter().map(v3).collect(),
            huvud: ben["head"],
            s: a["skala"].as_f64().unwrap() / 1.9 * MAMMA_S as f64 * MAMMA_ANSIKTE,
            mun_storlek: 1.0, mun_farg: "#4A2660", kind_farg: "#F07BB0", tunga: "#C25A8E", mun_id: "mammamun", fransar: true, skugga: "#895BAE", skugg_mask: "mammaskugg",
            oga: std::env::var("MAMMA_OGA").ok().and_then(|v| v.parse().ok()).unwrap_or_else(|| a["ogon_storlek"].as_f64().unwrap_or(1.)),
        };
        let mut mask = farg.clone();
        mask[sid].visible = false;
        { let m = mask[mid].mesh_mut().unwrap(); m.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); }
        mask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-3.2, 2.6, -1.5))));
        mask.add(Node::light(Light::ambient(Rgb::WHITE, 0.45)));
        let tar: Vec<(NodeId, f32)> = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"].iter().filter_map(|n| inst.find(&farg, n)).map(|id| (id, farg.world_matrix(id).w_axis.y)).collect();
        let mut d = Mamma { farg, mask, rot: inst.root, ben, ans, tar, lov: Vec3::ZERO, lov_hog: Vec3::ZERO };
        if std::env::var_os("DINO_MATT").is_some() {
            let ty: Vec<f32> = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"].iter().filter_map(|n| inst.find(&d.farg, n)).map(|id| d.farg.world_matrix(id).w_axis.y).collect();
            let hy = d.farg.world_matrix(d.ans.huvud).w_axis.y;
            eprintln!("mamma: bounds {:?}..{:?}, tår y {ty:?}, huvud y {hy:.3}, rot y {:.3}", b.min, b.max, d.farg[d.rot].position.y);
        }
        let mut sc = d.farg.clone();
        // munnen när hon nappar (ätandet går i verklig tid)
        TV.with(|c| c.set(0.18 * MAMMA_NAPP - 1.3 + MAMMA_NAPP));
        d.posera(&mut sc, 0.18 * MAMMA_NAPP - 1.3 + MAMMA_NAPP);
        TV.with(|c| c.set(0.));
        let fram = vec3(MAMMA_VRID.sin(), 0., MAMMA_VRID.cos());
        d.lov = d.mun_varld(&sc) + fram * 0.07 + vec3(0., 0.03, 0.);
        // högst upp i sträckningen
        let mut sc = d.farg.clone();
        TV.with(|c| c.set(MAMMA_HOG + 1.6));
        d.posera(&mut sc, 0.);
        TV.with(|c| c.set(-66.3));
        d.lov_hog = d.mun_varld(&sc) + fram * 0.08 + vec3(0., 0.05, 0.);
        if std::env::var_os("DINO_MATT").is_some() { eprintln!("mamma: munnen vid löven {:?}, högt {:?}", d.lov, d.lov_hog); }
        d
    }

    /// munnens mitt i världen
    fn mun_varld(&self, sc: &Scene) -> Vec3 {
        sc.world_matrix(self.ans.huvud).transform_point3(self.ans.mun[self.ans.mun.len() / 2])
    }


    /// mamman äter: sträcker huvudet in i kronan, nappar ett löv, tuggar; i slutet tittar hon ner på barnet och ler
    fn posera(&self, sc: &mut Scene, t: f64) -> Min {
        let mut r: HashMap<&str, [f64; 3]> = HashMap::new();
        let mut vrid = |n: &'static str, x: f64, y: f64, z: f64| { let e = r.entry(n).or_insert([0.; 3]); e[0] += x; e[1] += y; e[2] += z; };
        // ett napp var 4,6 s: sträck (0–0,18), bit (0,18–0,26), tugga (0,3–0,85), vila
        let tv = tv();
        let titta = mjuk((t - 27.4) / 1.0);                 // tittar ner på barnet som äter
        // tröstar: sänker huvudet en bit mot barnet i ca 1,5 s och går sedan tillbaka till löven; svarar: vänder huvudet lite mot barnet
        let trost = fonster(tv, TROST.0, TROST.1, 0.5);
        let vand = fonster(tv, MAMMA_VAND.0, MAMMA_VAND.1, 0.4);
        // stor och liten: sträcker halsen upp till de högsta löven (1,5 s), nappar, tuggar lite och går ner igen (1,5 s)
        let hog = mjuk((tv - MAMMA_HOG) / 1.5) * (1. - mjuk((tv - MAMMA_HOG - 2.4) / 1.5));
        let hbett = fonster(tv, MAMMA_HOG + 1.5, MAMMA_HOG + 1.8, 0.08);
        let htugg = fonster(tv, MAMMA_HOG + 1.85, MAMMA_HOG + 2.5, 0.08) * (0.5 - 0.5 * (TAU * 2.4 * (tv - MAMMA_HOG)).cos());
        let ater = mamma_ater(t, tv);
        let u = ((tv + 1.3) / MAMMA_NAPP).fract();
        let strack = if u < 0.18 { mjuk(u / 0.18) } else { 1. - mjuk((u - 0.18) / 0.25) };
        let gap = fonster(u, 0.05, 0.2, 0.05);
        let tugg = fonster(u, 0.3, 0.85, 0.06);
        let tuggu = 0.5 - 0.5 * (TAU * 1.3 * (tv + 1.3)).cos();
        // halsen upp mot kronan; huvudet nappar framåt
        for (i, n) in MAMMA_HALS.iter().enumerate() {
            let w = [0.3, 0.25, 0.2, 0.15, 0.1][i];
            vrid(n, -MAMMA_HOG_V * hog * w - MAMMA_UPP * w - 0.05 * strack * ater * w + 0.45 * titta * w + 0.45 * trost * w, 0.03 * (TAU * tv / 6.1).sin() * ater + MAMMA_NER_Y * titta * w + MAMMA_VAND_Y * vand * w, 0.);
        }
        vrid("head", (0.12 * strack - 0.05 * tugg * tuggu) * ater + 0.25 * titta - 0.2 * hog + 0.08 * hbett, 0., 0.);
        let andas = (TAU * tv / 3.2).sin();
        if let Some(&c) = self.ben.get("chest") { andas_brost(sc, c, 0.006 * andas); }
        for (i, n) in ["tail_01", "tail2", "tail3", "tail4", "tail_05", "tail_06"].iter().enumerate() {
            vrid(n, 0., 0.06 * (TAU * tv / 5.3 - 0.6 * i as f64).sin(), 0.);
        }
        for (n, [x, y, zz]) in r { if let Some(&id) = self.ben.get(n) { sc[id].rotation = rot(x, y, zz); } }
        // fötterna på marken: den lägsta tån (mot vilan) står på marken
        let lagst = self.tar.iter().map(|(id, y0)| sc.world_matrix(*id).w_axis.y - y0).fold(f32::MAX, f32::min);
        if lagst.is_finite() { let p = sc[self.rot].position; sc[self.rot].position = p - vec3(0., lagst, 0.); }
        Min {
            oppen: blink(tv, &blinkar(1.1)),
            stor: 1.,
            glad: (0.3 * hog + 0.25 * ater + titta + 0.6 * trost + 0.4 * vand).min(1.),
            mun: ((0.7 * gap + 0.3 * tugg * tuggu) * ater + 0.15 * titta + 0.7 * hbett + 0.3 * htugg).min(1.),
            smal: 0.3 * gap + 0.3 * hbett,
            ledsen: 0.,
        }
    }
}

/// hur mycket mamman äter i kronan (0–1): inte när hon tittar på barnet, tröstar eller sträcker sig till de högsta löven
fn mamma_ater(t: f64, tv: f64) -> f64 {
    let titta = mjuk((t - 27.4) / 1.0);
    let trost = fonster(tv, TROST.0, TROST.1, 0.5);
    let hog = mjuk((tv - MAMMA_HOG) / 1.5) * (1. - mjuk((tv - MAMMA_HOG - 2.4) / 1.5));
    (1. - titta) * (1. - trost) * (1. - hog)
}
/// biten av bladet som mamman nappar av (m)
const BIT: f32 = 0.16;

/// mammans ansiktsstorlek mot modellen (mäts i bild)
const MAMMA_ANSIKTE: f64 = 1.0;
/// hur mycket halsen lyfts mot kronan (radianer totalt)
const MAMMA_UPP: f64 = -0.3;
/// halsen vrids mot barnet i slutet
const MAMMA_NER_Y: f64 = 0.0;
/// halsen vrids lite mot barnet när hon svarar (radianer totalt)
const MAMMA_VAND_Y: f64 = 0.25;

/// hur mycket halsen lyfts till de högsta löven (radianer totalt)
const MAMMA_HOG_V: f64 = 0.85;
/// ett napp i kronan var MAMMA_NAPP s (Sanna 20/12: hon äter långsamt; förut 4,6)
const MAMMA_NAPP: f64 = 8.0;
/// skalet för konturen: varje punkt flyttad utåt längs en mjuk normal (sömmarna sammanslagna, annars spricker konturen),
/// lite ojämnt som en kritlinje
fn skal_geometri(g: &Geometry) -> Geometry { skal_tjock(g, KONTUR_TJOCK) }
/// samma med egen tjocklek (i modellens enheter: en uppskalad figur får en tunnare)
fn skal_tjock(g: &Geometry, tjock: f32) -> Geometry {
    let mut summa: HashMap<[i32; 3], Vec3> = HashMap::new();
    let nyckel = |p: Vec3| [(p.x * 1e4).round() as i32, (p.y * 1e4).round() as i32, (p.z * 1e4).round() as i32];
    for (p, n) in g.positions.iter().zip(&g.normals) { *summa.entry(nyckel(*p)).or_insert(Vec3::ZERO) += *n; }
    let mut h = g.clone();
    h.uvs = vec![Vec2::ZERO; g.positions.len()];
    for p in h.positions.iter_mut() {
        let n = summa[&nyckel(*p)].normalize_or_zero();
        let k = 0.75 + 0.25 * (p.x * 37. + p.y * 23.).sin() * (p.z * 31. - p.y * 17.).sin();
        *p += n * tjock * k;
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

/// ett 2D-ansikte på en figur: punkterna i huvudets rum (ur ansikte.json), färgerna per figur
#[derive(Clone)]
struct Ansikte {
    ogon: Vec<Punkt>,
    nos: Vec<Punkt>,
    kinder: Vec<Punkt>,
    mun: Vec<Vec3>,
    huvud: NodeId,
    s: f64,
    mun_storlek: f32,
    mun_farg: &'static str,
    kind_farg: &'static str,
    tunga: &'static str,
    /// klipp-id för munhålan (unikt per figur)
    mun_id: &'static str,
    /// tre ögonfransar vid ögats övre bakre kant (mamman)
    fransar: bool,
    /// ögats storlek (ovalen; glansen, fransarna, brynet och skuggan följer med, mitten står kvar). Mamman: `ogon_storlek` i
    /// mamma-ansikte.json (0,75 sedan 20/12, Sanna: "moms eye look too large", valde 25 % mindre); MAMMA_OGA=0.85 provar en annan
    oga: f64,
    /// skuggan under ögonen: huden i skugga (samma ton, ca 20 % mörkare; mamman lite mättare enligt DA-1-specen, barnet undantag: ca 38 % mindre mättad mot en sval gråmauve, så den inte ser ut som en andra rodnad, Sanna 20/12) och masken som tonar ut den innan huvudets kant
    skugga: &'static str,
    skugg_mask: &'static str,
}

impl Ansikte {
    fn rita<'a>(&self, sc: &Scene, cam: &Camera, min: Min) -> Svgr<'a> {
        let mut ut: Vec<Svgr<'a>> = vec![];
        let varld = |b: NodeId, p: Vec3, n: Vec3| { let m = sc.world_matrix(b); (m.transform_point3(p), m.transform_vector3(n)) };
        let s = self.s;
        for k in &self.kinder {
            let (p, n) = varld(k.ben, k.p, k.n); let y = Yta::ny(cam, p, n, 0.07 * s, 0.05 * s);
            if y.synlig { let d = y.ellips(0., 0., 1., 1.); ut.push(fframes::svgr!(<path d={d} fill={self.kind_farg} opacity={0.42 + 0.25 * min.glad} filter="url(#mjuk)" />)); }
        }
        // ögonen: svart oval med glans; glad = uppåtvänd båge; blink och sömnig trycker ihop ovalen nerifrån och upp
        for k in &self.nos {
            let (p, n) = varld(k.ben, k.p, k.n); let y = Yta::ny(cam, p, n, 0.017 * s, 0.011 * s);
            if y.synlig { let d = y.ellips(0., 0., 1., 1.); ut.push(fframes::svgr!(<path d={d} fill={self.mun_farg} opacity="0.85" />)); }
        }
        // ögonen: det bortre ögat (som vänder sig bort) flyttas lite in mot det andra, så att det inte klipps av huvudets kant
        let mut ytor: Vec<(Yta, f64)> = self.ogon.iter().map(|o| { let (p, n) = varld(o.ben, o.p, o.n);
            (Yta::ny(cam, p, n, 0.055 * s * min.stor * self.oga, 0.068 * s * min.stor * self.oga), n.normalize().dot((cam.position - p).normalize()) as f64) }).collect();
        if ytor.len() == 2 {
            let (c0, c1) = (ytor[0].0.c, ytor[1].0.c);
            for (i, (y, f)) in ytor.iter_mut().enumerate() {
                let k = ((0.4 - *f) * 0.45).clamp(0., 0.22); let o = if i == 0 { c1 } else { c0 };
                y.c = [y.c[0] + (o[0] - y.c[0]) * k, y.c[1] + (o[1] - y.c[1]) * k];
            }
        }
        for (y, f) in &ytor {
            // ögat tonas bort mjukt när det vänds bort, i stället för att poppa (bortre ögat på nosen när huvudet lyfts)
            let tona = mjuk((*f + 0.22) / 0.3);
            // mammans stängda bortre öga syns från sidan som ett streck vid nosen: tonas bort tidigare
            let tona = if self.fransar { tona * mjuk((*f - 0.05) / 0.25) } else { tona };
            // ett öga som vänts nästan helt på kant blir en tunn skiva (ett par px bred) längs nosens kant: den ritades som en prickig
            // hårlinje från näsborren upp mot pannan (barnet i trekvart, Sanna 20/12). Tonas bort efter hur smal ovalen blir i bild
            let smal = (y.u[0].hypot(y.u[1]) / y.v[0].hypot(y.v[1]).max(1e-6)).min(1.);
            let tona = tona * mjuk((smal - 0.1) / 0.15);
            let mut oga: Vec<Svgr<'a>> = vec![];
            if !y.synlig || tona < 0.02 { continue; }
            // mjuk skugga under ögat (alla DA-1-figurer, Sanna 20/12): hud, så den står kvar när ögat blinkar, sover eller blir en glad båge
            let sk = y.ellips(0., -1.4, 1.3, 0.5);
            let m = format!("url(#{})", self.skugg_mask);
            ut.push(fframes::svgr!(<g mask={m}><path d={sk} fill={self.skugga} opacity={0.45 * tona} filter="url(#mjuk)" /></g>));
            if min.glad > 0.5 {
                let (a, b, c) = (y.pt(-1.0, -0.15), y.pt(0., 1.0), y.pt(1.0, -0.15));
                // mammans stora öga: tunnare båge i en mjukare mörklila (Sanna 20/12: det stängda ögat var för kraftigt)
                let (fw, farg) = if self.fransar { (0.26, "#3A2148") } else { (0.19, "#4A2232") };
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * fw).max(2.);
                let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", a[0], a[1], b[0], b[1], c[0], c[1]);
                oga.push(fframes::svgr!(<path d={d} fill="none" stroke={farg} stroke-width={w} stroke-linecap="round" />));
            } else {
                let h = min.oppen.max(0.06);
                let d = y.ellips(0., -(1. - h), 1., h);
                oga.push(fframes::svgr!(<path d={d} fill="#24141A" />));
                // två glansprickar: en stor uppe mot ljuset, en liten nere på andra sidan
                if h > 0.45 {
                    let g = y.ellips(0.3, 0.38 - (1. - h), 0.33, 0.27); oga.push(fframes::svgr!(<path d={g} fill="#FFFFFF" />));
                    let g2 = y.ellips(-0.32, -0.42 - (1. - h) * 0.5, 0.13, 0.11); oga.push(fframes::svgr!(<path d={g2} fill="#FFFFFF" opacity="0.8" />));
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
                oga.push(fframes::svgr!(<path d={d} fill="none" stroke="#1D1416" stroke-width={w} stroke-linecap="round" opacity={min.ledsen.min(1.)} />));
            }
            if self.fransar && min.glad > 0.5 {
                // stängt öga: två korta, tunna fransar som sitter på bågens bakre ände
                let nos = self.nos.first().map(|k| { let (p, _) = varld(k.ben, k.p, k.n); cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([0.; 2], |q| [q.x as f64, q.y as f64]) }).unwrap_or(y.c);
                let bak = if (y.pt(1., 0.)[0] - nos[0]).abs() > (y.pt(-1., 0.)[0] - nos[0]).abs() { 1. } else { -1. };
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * 0.15).max(1.3);
                let bage = |u: f64| { let (x0, y0, x1, y1, x2, y2) = (-bak, -0.15, 0., 1.0, bak, -0.15); let m = 1. - u;
                    (m * m * x0 + 2. * m * u * x1 + u * u * x2, m * m * y0 + 2. * m * u * y1 + u * u * y2) };
                for (u, a, l) in [(0.8f64, 0.75f64, 0.3), (0.93, 0.35, 0.28)] {
                    let (bx, by) = bage(u);
                    let (p0, p1) = (y.pt(bx, by), y.pt(bx + bak * a.cos() * l, by + a.sin() * l));
                    let d = format!("M{:.1},{:.1} L{:.1},{:.1}", p0[0], p0[1], p1[0], p1[1]);
                    oga.push(fframes::svgr!(<path d={d} fill="none" stroke="#3A2148" stroke-width={w} stroke-linecap="round" />));
                }
            } else if self.fransar {
                // bakre sidan = bort från nosen i bild
                let nos = self.nos.first().map(|k| { let (p, _) = varld(k.ben, k.p, k.n); cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([0.; 2], |q| [q.x as f64, q.y as f64]) }).unwrap_or(y.c);
                let bak = if (y.pt(1., 0.)[0] - nos[0]).abs() > (y.pt(-1., 0.)[0] - nos[0]).abs() { 1. } else { -1. };
                let h = if min.glad > 0.5 { 1. } else { min.oppen.max(0.06) };
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * 0.22).max(1.6);
                for (a, l) in [(0.35f64, 0.42), (0.75, 0.5), (1.15, 0.4)] {
                    let (ca, sa) = (bak * a.cos(), a.sin());
                    let p0 = y.pt(ca * 0.95, (sa * 0.95) * h - (1. - h) + if min.glad > 0.5 { 0. } else { 0. });
                    let p1 = y.pt(ca * (0.95 + l), (sa * (0.95 + l)) * h - (1. - h));
                    let d = format!("M{:.1},{:.1} L{:.1},{:.1}", p0[0], p0[1], p1[0], p1[1]);
                    oga.push(fframes::svgr!(<path d={d} fill="none" stroke="#1D1416" stroke-width={w} stroke-linecap="round" />));
                }
            }
            ut.push(fframes::svgr!(<g opacity={tona}>{oga}</g>));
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
        let pts: Vec<(f64, [f64; 2])> = self.mun.iter().map(|p| { let w = m.transform_point3(mc + (*p - mc) * self.mun_storlek);
            let q = cam.project(w, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]); ((w - mitt).dot(sida) as f64, q) }).collect();
        let l = pts.iter().map(|(x, _)| x.abs()).fold(0., f64::max).max(1e-6);
        // synlig om punkten ligger på kamerans sida, eller hela munnen när huvudet syns framifrån
        // bortre änden kortas mjukt: där gränsen går mellan två punkter läggs en mellanpunkt, så munnen inte hoppar en punkt i taget när huvudet vrids
        let grans = -l * (1. - c.abs()) * 0.9;
        let sv = |x: f64| x * c.signum() - grans;
        let mut syn: Vec<[f64; 2]> = Vec::new();
        for (i, (x, q)) in pts.iter().enumerate() {
            if i > 0 {
                let (px_, pq) = pts[i - 1];
                let (a, b) = (sv(px_), sv(*x));
                if (a > 0.) != (b > 0.) { let u = a / (a - b); syn.push([pq[0] + (q[0] - pq[0]) * u, pq[1] + (q[1] - pq[1]) * u]); }
            }
            if sv(*x) > 0. { syn.push(*q); }
        }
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
        if min.mun < 0.12 { let gropar = self.gropar(&syn, w, min); return fframes::svgr!(<g><path d={ovre} fill="none" stroke={self.mun_farg} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />{gropar}</g>); }
        // underläppen: smal mun (förvånad) öppnar bara på mitten, bred (glad) längs nästan hela leendet
        let djup = 0.055 * (self.mun_storlek / 0.72).min(1.) as f64 * self.s * px * min.mun;   // öppningen krymper med en mindre mun (barnet 0,58)
        let under: Vec<[f64; 2]> = syn.iter().enumerate().rev().map(|(i, q)| {
            let t = i as f64 / (n - 1.);
            let form = (std::f64::consts::PI * t).sin().powf(1. + 3. * min.smal);
            [q[0], q[1] + djup * form]
        }).collect();
        let d = format!("{}{}Z", ovre, mjuk_vag(&under, false));
        let gropar = self.gropar(&syn, w, min);
        let mi = syn[syn.len() / 2];
        let (tx, ty, trx, tr_y) = (mi[0], mi[1] + djup * 0.62, (0.25 + 0.2 * (1. - min.smal)) * (syn[0][0] - syn[syn.len() - 1][0]).abs() * 0.5, djup * 0.32);
        let klipp = format!("url(#{})", self.mun_id);
        fframes::svgr!(<g>
            <clipPath id={self.mun_id}><path d={d.clone()} /></clipPath>
            <path d={d.clone()} fill={self.mun_farg} />
            <ellipse cx={tx} cy={ty} rx={trx} ry={tr_y} fill={self.tunga} clip-path={klipp} />
            <path d={d} fill="none" stroke={self.mun_farg} stroke-width={w} stroke-linejoin="round" />
            <path d={ovre} fill="none" stroke={self.mun_farg} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />
            {gropar}
        </g>)
    }
}

impl Ansikte {
    /// smilgropar: små böjda streck i mungiporna när dinon är glad
    fn gropar<'a>(&self, syn: &[[f64; 2]], w: f64, min: Min) -> Svgr<'a> {
        if min.glad < 0.2 || syn.len() < 3 { return Svgr::empty(); }
        let n = syn.len();
        let streck: Vec<Svgr<'a>> = [(syn[0], syn[1]), (syn[n - 1], syn[n - 2])].iter().map(|(a, b)| {
            let (dx, dy) = (a[0] - b[0], a[1] - b[1]); let l = (dx * dx + dy * dy).sqrt().max(1e-6); let (tx, ty) = (dx / l, dy / l);
            let k = 4.2 * w;   // längd
            let (p0, p1, p2) = ([a[0] + tx * 0.3 * w - ty * 0.6 * k * 0.5, a[1] + ty * 0.3 * w + tx * 0.6 * k * 0.5], [a[0] + tx * 1.2 * w, a[1] + ty * 1.2 * w], [a[0] + tx * 0.3 * w + ty * 0.6 * k * 0.5, a[1] + ty * 0.3 * w - tx * 0.6 * k * 0.5]);
            let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", p0[0], p0[1], p1[0], p1[1], p2[0], p2[1]);
            fframes::svgr!(<path d={d} fill="none" stroke={self.mun_farg} stroke-width={0.8 * w} stroke-linecap="round" opacity={min.glad.min(1.)} />)
        }).collect();
        fframes::svgr!(<g>{streck}</g>)
    }
}

impl Dino {
    /// palmen bakom dinon (Mat i trädet v2, Sanna 20/12: en hög DA-1-palm i 101:s Dis och motljus): lång lätt böjd stam med ringar,
    /// breda platta blad som bakgrundens palmer (varld.js palmbild), solen uppe till vänster. Allt 2D, projicerat ur 3D-punkter.
    /// Mamman nappar i två bladspetsar (en låg, en hög) och frukten hänger i spetsen på ett hängande blad åt vänster
    fn tradet<'a>(&self, cam: &Camera, t: f64, mun: Vec3) -> (Svgr<'a>, Svgr<'a>, Svgr<'a>) {
        let bas = vec3(TRAD[0], 0., TRAD[1]);
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let b = pr(bas);
        let k = cam.pixel_size(bas, 1., HEIGHT as f32) as f64;
        let s = |u: f64, v: f64| [b[0] + k * u, b[1] - k * v];
        let pt = |p: [f64; 2]| format!("{:.1},{:.1}", p[0], p[1]);
        // kronans mitt; stammen böjer sig lätt åt vänster och tillbaka
        let krona = vec3(TRAD[0], PALM_H, TRAD[1] + 0.05);
        let c = pr(krona);
        let stam_pt = |v: f64| { let u = v / PALM_H as f64; [b[0] + (c[0] - b[0]) * u * u - 0.16 * k * (PI * u).sin(), b[1] + (c[1] - b[1]) * u] };
        let bredd = |v: f64| k * (0.115 - 0.045 * v / PALM_H as f64);
        let n = 12;
        let (mut va, mut ho, mut skugg) = (vec![], vec![], vec![]);
        for i in 0..=n {
            let v = PALM_H as f64 * i as f64 / n as f64;
            let p = stam_pt(v);
            va.push([p[0] - bredd(v), p[1]]); ho.push([p[0] + bredd(v), p[1]]); skugg.push([p[0] + 0.15 * bredd(v), p[1]]);
        }
        let yta = |a: &[[f64; 2]], h: &[[f64; 2]]| { let mut d = format!("M{}", pt(a[0])); for p in a.iter().skip(1) { d += &format!(" L{}", pt(*p)); } for p in h.iter().rev() { d += &format!(" L{}", pt(*p)); } d + " Z" };
        let stam = yta(&va, &ho);
        let stam_h = yta(&skugg, &ho);
        let rot = format!("M{} Q{} {} Q{} {} Z", pt(s(-0.17, -0.02)), pt(s(-0.28, -0.06)), pt(s(-0.32, -0.04)), pt(s(0.0, 0.07)), pt(s(0.32, -0.04)));
        // ringarna på stammen: korta mörka bågar
        let ringar: Vec<Svgr<'a>> = (1..12).map(|i| {
            let v = PALM_H as f64 * (i as f64 + 0.3) / 12.5;
            let (p, w) = (stam_pt(v), bredd(v));
            let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", p[0] - 0.85 * w, p[1] - 0.1 * w, p[0], p[1] + 0.3 * w, p[0] + 0.9 * w, p[1] - 0.1 * w);
            fframes::svgr!(<path d={d} fill="none" stroke="#6F5D4C" stroke-width={0.012 * k} stroke-linecap="round" opacity="0.55" />)
        }).collect();

        // ett blad: från kronan till spetsen, en båge uppåt (som palmbild), översidan smalare än undersidan; mittnerven mörkare
        let kp = cam.pixel_size(krona, 1., HEIGHT as f32) as f64;
        let blad = |e: [f64; 2], fill: &'static str, nerv: &'static str| -> Svgr<'a> {
            let (dx, dy) = (e[0] - c[0], e[1] - c[1]);
            let l = (dx * dx + dy * dy).sqrt().max(1.);
            let bule = 0.16 * l + 0.1 * dx.abs();
            let m = [c[0] + 0.5 * dx, c[1] + 0.5 * dy - bule];
            let mut nx = -dy / l; let mut ny = dx / l;
            if ny > 0. { nx = -nx; ny = -ny; }   // normalen uppåt
            let w = 0.27 * l.min(1.7 * kp);
            let d = format!("M{} Q{:.1},{:.1} {} Q{:.1},{:.1} {} Z", pt(c), m[0] + nx * w, m[1] + ny * w, pt(e), m[0] - 1.3 * nx * w, m[1] - 1.3 * ny * w, pt(c));
            let nv = format!("M{} Q{:.1},{:.1} {}", pt(c), m[0] + 0.1 * nx * w, m[1] + 0.1 * ny * w, pt(e));
            fframes::svgr!(<g><path d={d} fill={fill} /><path d={nv} fill="none" stroke={nerv} stroke-width={0.014 * kp} stroke-linecap="round" opacity="0.6" /></g>)
        };
        let ut = |dz: f32, dy: f32| pr(krona + vec3(0., 1.35 * dy, 1.35 * dz));   // bladen 35 % längre (Sanna 20/12: "bigger leafs")
        // mamman nappar i bladspetsarna, som rycker till och fjädrar tillbaka (spetsen göms bakom hennes nos)
        let lu = ((tv() + 1.3) / MAMMA_NAPP).fract();
        let ryck = if lu > 0.18 { let s = (lu - 0.18) * MAMMA_NAPP; -0.03 * (TAU * 1.4 * s).cos() * (-2.2 * s).exp() } else { 0. };
        let hs = tv() - (MAMMA_HOG + 1.6);
        let hryck = if hs > 0. { -0.03 * (TAU * 1.4 * hs).cos() * (-2.2 * hs).exp() } else { 0. };
        // mamman biter av en bit av bladspetsen (Sanna 20/12: "release a leaf and eat it"): spetsen når fram till munnen utifrån
        // (aldrig in i huvudet), efter bettet är bladet en bit kortare och biten sitter i munnen, framför henne, och tuggas in;
        // bladet växer långsamt ut igen innan nästa napp. Bara när hon äter (mamma_ater), annars är bladet helt
        // Sanna 20/12: bladet växer inte ut igen. Hon drar bladspetsen till munnen (sträcket), biter av en bit (BIT) och släpper;
        // bladet fjädrar tillbaka en bit kortare för varje bett och förblir så
        let napp = ((tv() + 1.3) / MAMMA_NAPP).floor();
        let tb_k = |k: f64| k * MAMMA_NAPP - 1.3 + 0.18 * MAMMA_NAPP;
        let bet_k = |k: f64| mamma_ater(berattelse(tb_k(k)), tb_k(k)) > 0.5;
        let fore = (-20..napp as i32).filter(|&k| bet_k(k as f64)).count() as f32;
        let bet = bet_k(napp);
        let ner = if bet { if lu < 0.18 { mjuk(lu / 0.18) } else { 1. - mjuk((lu - 0.18) / 0.12) } } else { 0. };
        let nu = if bet && lu > 0.18 { 1. } else { 0. };
        let bit = if bet { 1. - mjuk((lu - 0.3) / 0.5) } else { 0. };
        let lov_l = (self.mamma.lov - krona).length();
        let avbitet = (BIT * (fore + nu)).min(0.6 * lov_l);
        // det höga bettet (stor och liten): samma sak en gång, biten stannar borta
        let hb = tv() - (MAMMA_HOG + 1.62);
        let (hkort, hbit) = if hb > 0. { (1., 1. - mjuk((hb - 0.3) / 0.8)) } else { (0., 0.) };
        let spets = |lov: Vec3, ry: f64, av: f32| { let full = lov + vec3(0., ry as f32 - 0.02, 0.); full + (krona - full).normalize() * av };
        // vilospetsen (kortad) dras till munnen (helt blad) medan hon sträcker sig
        let vila = spets(self.mamma.lov, ryck, avbitet);
        let lag_spets = pr(vila.lerp(spets(self.mamma.lov, 0., 0.), ner as f32));
        let hog_spets = pr(spets(self.mamma.lov_hog, hryck, BIT * hkort as f32));
        let tugg = (TAU * 1.3 * tv()).sin() as f32;
        let mut bitar: Vec<Svgr<'a>> = vec![];
        for (lov, b) in [(self.mamma.lov, bit), (self.mamma.lov_hog, hbit)] {
            if b < 0.03 { continue; }
            let fram = (lov - mun).normalize();
            let a = pr(mun + fram * 0.02);
            let e = pr(mun + fram * (0.02 + BIT * b as f32) + vec3(0., -0.05 * b as f32 + 0.012 * tugg, 0.));
            let (dx, dy) = (e[0] - a[0], e[1] - a[1]);
            let l = (dx * dx + dy * dy).sqrt().max(1.);
            let (nx, ny) = (-dy / l, dx / l);
            let w = 0.4 * l;
            let mm = [a[0] + 0.5 * dx, a[1] + 0.5 * dy];
            let d = format!("M{} Q{:.1},{:.1} {} Q{:.1},{:.1} {} Z", pt(a), mm[0] + nx * w, mm[1] + ny * w, pt(e), mm[0] - nx * w, mm[1] - ny * w, pt(a));
            let nv = format!("M{} L{}", pt(a), pt(e));
            bitar.push(fframes::svgr!(<g><path d={d} fill="#3E9B80" /><path d={nv} fill="none" stroke="#267E68" stroke-width={0.012 * kp} stroke-linecap="round" opacity="0.6" /></g>));
        }
        // svaj i vinden (verklig tid), mjukt
        let sv = |i: f32| 0.025 * (TAU as f32 * tv() as f32 / 4.3 + 1.7 * i).sin();
        let bak: Vec<Svgr<'a>> = vec![
            blad(ut(-1.05, -0.5 + sv(0.)), "#267E68", "#1C6152"), blad(ut(0.35, 0.62 + sv(1.)), "#267E68", "#1C6152"),
            blad(ut(-0.45, 0.6 + sv(2.)), "#2F8C74", "#1F6F62"), blad(hog_spets, "#2F8C74", "#1F6F62"),
            blad(ut(1.1, -0.55 + sv(3.)), "#2F8C74", "#1F6F62"),
        ];
        let fram: Vec<Svgr<'a>> = vec![
            blad(ut(-0.85, 0.3 + sv(4.)), "#3E9B80", "#267E68"), blad(lag_spets, "#3E9B80", "#267E68"),
            blad(ut(0.05, 0.5 + sv(5.)), "#52A98C", "#2F8C74"),
        ];
        // kronans fäste: en liten mörk knopp där bladen möts
        let knopp = format!("M{:.1},{:.1} a{r:.1},{r:.1} 0 1 0 0.1,0 Z", c[0], c[1] - 0.07 * kp, r = 0.08 * kp);
        let klase: Vec<Svgr<'a>> = [(-0.16f32, -0.2f32, -0.05f32, 0.95f64), (0.0, -0.27, 0.08, 1.0), (0.14, -0.19, -0.02, 0.9), (0.05, -0.12, -0.14, 0.85)].iter().map(|&(dz, dy, dx, r)| {
            let f = pr(krona + vec3(dx - 0.1, dy, dz));
            let d = format!("M{} L{:.1},{:.1}", pt(c), f[0], f[1]);
            fframes::svgr!(<g><path d={d} stroke="#6E5240" stroke-width={0.014 * kp} stroke-linecap="round" />{rita_frukt(f[0], f[1], r * FRUKT_R * kp)}</g>)
        }).collect();
        let trad = fframes::svgr!(<g filter="url(#korn)">
            <path d={rot} fill="#8A7562" />
            <path d={stam} fill="#A08A72" />
            <path d={stam_h} fill="#85705D" />
            {ringar}
            {bak}
            {klase}
            <path d={knopp} fill="#5E4E40" />
            {fram}
        </g>);

        // bladet med frukten: hänger ner åt vänster, frukten i ett skaft från spetsen. När frukten släpper fjädrar det upp
        let tips = self.frukt + frukt_svaj(t) + vec3(0.0, FRUKT_R as f32 + 0.14, 0.03);
        let snapp = t - (BETT.0 + 0.04);
        let fjader = if snapp > 0. { 0.05 * (TAU * 1.3 * snapp).sin() * (-2.4 * snapp).exp() } else { -0.012 * mjuk((t - BETT.0 + 0.3) / 0.3) };
        let g1 = pr(tips + vec3(0., fjader as f32, 0.));
        let kg = cam.pixel_size(tips, 1., HEIGHT as f32) as f64;
        let mut gr: Vec<Svgr<'a>> = vec![blad(g1, "#3E9B80", "#267E68")];
        // frukten sitter i en klase (Sanna 20/12: "fruit doesn't look integrated"): två syskonfrukter på korta skaft vid bladspetsen,
        // som blir kvar, och en klase under kronan, så att trädet är ett fruktträd
        let stjalk = "#6E5240";
        for (dx, dy, dz, r) in [(0.03f32, -0.06f32, -0.13f32, 0.8f64), (0.05, -0.02, 0.12, 0.72)] {
            let fp = tips + vec3(dx, -0.14 + dy, dz) + vec3(0., fjader as f32, 0.);
            let f = pr(fp);
            let d = format!("M{} Q{:.1},{:.1} {:.1},{:.1}", pt(g1), (g1[0] + f[0]) / 2., g1[1], f[0], f[1] - r * FRUKT_R * kg * 0.8);
            gr.push(fframes::svgr!(<path d={d} fill="none" stroke={stjalk} stroke-width={0.014 * kg} stroke-linecap="round" />));
            gr.push(rita_frukt(f[0], f[1], r * FRUKT_R * kg));
        }
        if t < BETT.0 + 0.04 {
            let f = pr(self.frukt + frukt_svaj(t) + vec3(0., FRUKT_R as f32 * 0.85, 0.));
            let d = format!("M{} Q{:.1},{:.1} {}", pt(g1), g1[0] - 0.01 * kg, (g1[1] + f[1]) / 2., pt(f));
            gr.push(fframes::svgr!(<path d={d} fill="none" stroke={stjalk} stroke-width={0.016 * kg} stroke-linecap="round" />));
        }
        (trad, fframes::svgr!(<g filter="url(#korn)">{gr}</g>), fframes::svgr!(<g filter="url(#korn)">{bitar}</g>))
    }

    /// frukten: rund och röd-orange med ett litet blad; i bettet glider den in i munnen och krymper
    fn frukten<'a>(&self, sc: &Scene, cam: &Camera, t: f64) -> Svgr<'a> {
        if t > BETT.1 { return Svgr::empty(); }
        let u = mjuk((t - BETT.0) / (BETT.1 - BETT.0));
        // målet: munnen på kamerans sida (leendets mitt ligger längst fram på nosen och syns i profil som nostippen)
        let m = sc.world_matrix(self.huvud);
        let mc = self.mun[self.mun.len() / 2];
        let mun = m.transform_point3(mc + (self.mun[self.mun.len() / 4] - mc) * MUN_STORLEK * 0.8);
        let c = (self.frukt + frukt_svaj(t)).lerp(mun, u as f32);
        let r = FRUKT_R * (1. - 0.85 * u);
        let p = cam.project(c, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let k = cam.pixel_size(c, 1., HEIGHT as f32) as f64;
        let rr = r * k;
        rita_frukt(p[0], p[1], rr)
    }

    /// stenens sprickor på den riktiga stenen (samma som detaljstrecken i teckningen)
    fn sprickor<'a>(&self, cam: &Camera) -> Svgr<'a> {
        let v: Vec<Svgr<'a>> = self.sten_spricka.iter().map(|sp| {
            let q: Vec<[f64; 2]> = sp.iter().map(|x| cam.project(*x, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64])).collect();
            let k = cam.pixel_size(sp[0], 1., HEIGHT as f32) as f64;
            fframes::svgr!(<path d={mjuk_vag(&q, true)} fill="none" stroke={STEN_LINJE} stroke-width={(0.012 * k).max(2.)} stroke-linecap="round" stroke-linejoin="round" opacity="0.6" />)
        }).collect();
        fframes::svgr!(<g>{v}</g>)
    }
}

impl Video for Dino {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(LANGD as f32) }
    fn audio(&self) -> AudioMap<'_> { kritan::ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        TV.with(|c| c.set(t));
        let t = berattelse(t);
        let mut f = self.farg.clone();
        let mut m = self.mask.clone();
        let (pos, min) = self.posera(&mut f, t);
        self.posera(&mut m, t);
        // stenen finns från att kritans fyllning börjar
        let fyll = kl((t - FYLL[0]) / (FYLL[1] - FYLL[0]));
        let sten_syns = t >= FYLL[0];
        for &n in &self.sten { f[n].visible = sten_syns; }
        m[self.sten[0]].visible = sten_syns;
        let cam = self.kamera(t);
        let (bf, bm) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam));
        let ansikte = self.ans.rita(&f, &cam, min);
        // ingen line boil på 3D-dinorna (Sanna 19/12): den fick munnen och konturen att darra
        // mamman: egen bild bakom trädet
        let mut mf = self.mamma.farg.clone();
        let mut mm = self.mamma.mask.clone();
        let mmin = self.mamma.posera(&mut mf, t);
        self.mamma.posera(&mut mm, t);
        let (mbf, mbm) = (self.renderer.render(&mf, &cam), self.renderer.render(&mm, &cam));
        let mansikte = self.mamma.ans.rita(&mf, &cam, mmin);
        let frukt = self.frukten(&f, &cam, t);
        let (trad, gren, blad) = self.tradet(&cam, t, self.mamma.mun_varld(&mf));
        let Some(ang) = ctx.get_image(if plattgron() { "varld-somlos.jpg" } else { "varld.jpg" }) else { return Svgr::empty() };
        // den långa helbilden står inte still: hela bilden glider sakta 3,5 % närmare (som en zoom, så inget glider mot ängen);
        // när kameran åker in mot närbilden går zoomen tillbaka
        let zf = 1. + 0.035 * mjuk(t / 20.) * (1. - mjuk((t - 21.) / 3.2));
        let skjut = format!("translate(960 560) scale({zf:.5}) translate(-960 -560)");
        // när kameran går närmare: ängen förstoras och blir mjukare
        let u = mjuk((t - 21.0) / 3.2).max(narbild_start(t));
        let (bs, bblur) = (1. + 0.32 * u, 2.2 * u);
        // kamerans tippning i slutet: ängen (långt bort) flyttas ner lika mycket som vridningen
        let tipp_px = 540. / (15f64).to_radians().tan() * tipp(tv()).tan();
        // bakgrundsplattan (101:s Dis och motljus) 12 % större; vattenfallet står mellan palmen och mamman
        // himlen ovanför ängens bild (syns när kameran tittar upp): samma ton som bildens överkant, ljusare uppåt, och några mjuka moln
        let himmel_tr = format!("translate(0 {tipp_px:.1}) translate(960 700) scale({bs}) translate(-960 -700) translate(960 700) scale(1.12) translate(-960 -700)");
        let mtv = tv();
        let moln: Vec<Svgr<'a>> = [(300., -420., 260., 70.), (1250., -620., 340., 80.), (1700., -300., 220., 55.), (700., -880., 300., 70.)].iter().enumerate()
            .map(|(i, &(x, y, rx, ry))| { let x = x + 6. * mtv * (0.6 + 0.2 * i as f64); fframes::svgr!(<g><ellipse cx={x} cy={y} rx={rx} ry={ry} /><ellipse cx={x + 0.4 * rx} cy={y - 0.45 * ry} rx={0.6 * rx} ry={0.8 * ry} /><ellipse cx={x - 0.45 * rx} cy={y - 0.25 * ry} rx={0.5 * rx} ry={0.7 * ry} /></g>) }).collect();
        let btr = format!("translate(0 {tipp_px:.1}) translate(960 700) scale({bs}) translate(-960 -700) translate(960 700) scale(1.12) translate(-960 -700)");
        // det som rör sig i 101:s värld (varld.js, i plattans koordinater, kam.x 760): tre moln glider 2,2 px/s, solstrålarna
        // andas (screen, bara ovanför marken) och 18 frön svävar i ljuset
        let (himmel_moln, solstralar, fron) = himlen_ror(ctx, tv());
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        // mammans skugga mitt under fötterna
        let mfot = self.mamma.tar.iter().map(|(id, _)| { let w = mf.world_matrix(*id).w_axis; vec3(w.x, 0., w.z) }).sum::<Vec3>() / self.mamma.tar.len().max(1) as f32;
        // mammans kontaktskuggor under tårna (som barnets, större)
        let mfotskugga: Vec<Svgr<'a>> = self.mamma.tar.iter().map(|(id, _)| {
            let w = mf.world_matrix(*id).w_axis;
            match markoval(&cam, vec3(w.x, 0., w.z + 0.03), 0.1 * MAMMA_S / 1.6) {
                Some((x, y, rx, ry)) => fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={SKUGGA} opacity="0.32" filter="url(#mjuk)" />),
                None => Svgr::empty() }
        }).collect();
        // mjuka skuggpölar under kropparna och trädets skugga till höger om kronan (solen uppe till vänster), i markens perspektiv
        let pol = |p: Vec3, r: f32, id: &'static str| -> Svgr<'a> { match markoval(&cam, p, r) {
            Some((x, y, rx, ry)) => { let f = format!("url(#{id})"); fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={f} />) }
            None => Svgr::empty() } };
        let tradskugga = pol(vec3(TRAD[0] + 0.2, 0., TRAD[1] + 0.3), 1.9, "tradskugga");   // når ut till barnet vid stenen
        let mpol = pol(mfot, 0.62 * MAMMA_S, "pol");
        // i hoppet krymper och bleknar skuggpölen (tårnas skuggor bleknar av sig själva med höjden)
        let luft = hopp(t).0 / HOPP_H;
        let bpol = if luft > 0.02 { let r = 0.5 * (1. - 0.35 * luft) as f32; fframes::svgr!(<g opacity={1. - 0.5 * luft}>{pol(vec3(pos.x, 0., pos.z - 0.02), r, "pol")}</g>) } else { pol(vec3(pos.x, 0., pos.z - 0.02), 0.5, "pol") };
        let flugor = eldflugor(tv());
        let plantan = planta(&cam);
        // förgrunden: stora oskarpa grästuvor längst fram i de nedre hörnen (nära kameran), som gungar lite; aldrig över barnet
        let tvf = tv();
        let mut forgr: Vec<Svgr<'a>> = Vec::<(f64, f64, f64, u32)>::new()
            .iter().enumerate().map(|(i, &(x, y, h, fro))| {
                let sv = 1.2 * (TAU * tvf / (5.5 + i as f64) + i as f64).sin();
                let tr = format!("translate(0 {:.1}) rotate({sv:.2} {x} {y})", 1.3 * tipp_px);
                fframes::svgr!(<g transform={tr}>{tuva_bild(x, y, h, fro, "none")}</g>)
            }).collect();
        // ridån i början: högt oskarpt gräs nära kameran som täcker barnet och delar sig åt sidorna (vänster åt vänster, höger åt höger)
        let mut rida_g: Vec<Svgr<'a>> = Vec::new();
        let rida = mjuk((tvf - RIDA.0) / (RIDA.1 - RIDA.0));
        if rida < 1. {
            for (i, &(x0, h, fro)) in [(470., 820., 31u32), (1240., 960., 33), (1800., 820., 35)].iter().enumerate() {
                let sida = if x0 < 1000. { -1. } else { 1. };
                let x = x0 + sida * 1700. * rida;
                let vr = sida * 16. * rida + 1.5 * (TAU * tvf / 3.7 + i as f64).sin();
                let tr = format!("translate(0 {:.1}) rotate({vr:.1} {x:.0} 1200)", 0.85 * tipp_px);
                rida_g.push(fframes::svgr!(<g transform={tr}>{tuva_bild(x, 1200., h + 380., fro, "none")}</g>));
            }
        }
        // drama (verklig tid): kameran trycker sakta in på stunderna – mot frukten vid frågan, in på barnet när det blir ledset,
        // mot stenen när den blir riktig – och går tillbaka; vinjetten mörknar lite i det ledsna (högst 0,14)
        let tv_ = tv();
        // fler kamerarörelser (Sanna 20/12): in mot barnet vid "Var är mamma?", upp mot mamma när hon sträcker sig, ner mot barnet när det
        // tittar på sig själv, in vid hoppet och sakta in på båda när de äter tillsammans
        let tryck = [(15.4, 21.0, 0.07, [880., 420.]), (32.4, 37.4, 0.07, [900., 600.]), (38.0, 42.8, 0.08, [1450., 260.]), (44.2, 47.6, 0.08, [700., 760.]),
            (49.6, 55.6, 0.08, [800., 620.]), (57.05, 63.95, 0.13, [790., 660.]), (69.6, 73.3, 0.09, [1040., 900.]), (80.6, 89.0, 0.07, [1000., 560.])];
        let (mut dz, mut cx, mut cy, mut vikt) = (0., 0., 0., 0.);
        for (a, b, z, c) in tryck {
            let w = mjuk((tv_ - a) / 2.2) * (1. - mjuk((tv_ - b) / 1.4));
            dz += z * w; cx += c[0] * w; cy += c[1] * w; vikt += w;
        }
        let (cx, cy) = if vikt > 1e-6 { (cx / vikt, cy / vikt) } else { (960., 540.) };
        let drama = format!("translate({cx:.1} {cy:.1}) scale({:.5}) translate({:.1} {:.1})", 1. + dz, -cx, -cy);
        let ledsen_ljus = mjuk((tv_ - 57.05) / 1.5) * (1. - mjuk((tv_ - 63.45) / 1.5));
        let vinj = 0.08 + 0.06 * ledsen_ljus;
        // solstrålar från solen uppe till vänster, andas sakta; svagare i det ledsna
        // glädjen när frukten är uppäten: strålarna lyser upp och vinjetten lättar
        let glad_ljus = mjuk((tv_ - verklig(27.5)) / 1.5) * (1. - mjuk((tv_ - verklig(27.5) - 6.) / 2.));
        let stral_o = (0.55 + 0.15 * (TAU * tv_ / 9.).sin()) * (1. - 0.6 * ledsen_ljus) * (1. + 0.4 * glad_ljus);
        let stralar: Vec<Svgr<'a>> = [(-8., 0.16, 240.), (4., 0.12, 160.), (14., 0.1, 300.), (24., 0.08, 200.)].iter().enumerate().map(|(i, &(vinkel, o, bredd))| {
            let a = (25. + vinkel + 1.5 * (TAU * tv_ / (13. + 2. * i as f64)).sin()).to_radians();
            let (sx, sy) = (150., 260.);
            let l = 2400.;
            let (dx, dy) = (a.cos(), a.sin());
            let (nx, ny) = (-dy * bredd, dx * bredd);
            let d = format!("M{sx},{sy} L{:.1},{:.1} L{:.1},{:.1} Z", sx + dx * l + nx, sy + dy * l + ny, sx + dx * l - nx, sy + dy * l - ny);
            fframes::svgr!(<path d={d} fill="url(#stral)" opacity={o} />)
        }).collect();
        let tuvor: Vec<Svgr<'a>> = self.tuvor.iter().map(|&(p, h, fro)| tuva(&cam, p, h, fro)).collect();
        // kontaktskuggor: mörkare och mindre ju närmare marken tån är (som ../fframes)
        let mut fotskugga: Vec<Svgr<'a>> = vec![];
        let skugg = |p: Vec3, r: f32, o: f64| -> Svgr<'a> { match markoval(&cam, p, r) {
            Some((x, y, rx, ry)) => fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={SKUGGA} opacity={o} filter="url(#mjuk)" />),
            None => Svgr::empty() } };
        let mut stenskugga: Vec<Svgr<'a>> = vec![];
        for (id, y0) in &self.tar {
            let w = f.world_matrix(*id).w_axis;
            let yta = if sten_syns { self.sten_under(w.x, w.z) } else { 0. };
            let hojd = (w.y - y0 - yta).max(0.) as f64;
            let o = 0.32 * (1. - hojd / 0.08).clamp(0., 1.);
            if o <= 0.005 { continue; }
            let e = skugg(vec3(w.x, yta, w.z + 0.02), 0.1, o / 0.32 * 0.3);
            if yta > 0.01 { stenskugga.push(e) } else { fotskugga.push(e) }
        }
        let ss = pr(self.sten_c);
        let ssr = cam.pixel_size(self.sten_c, 1.0, HEIGHT as f32) as f64;
        // stenens skugga: violett kontaktskugga som fötternas, i markens perspektiv, och en mjuk pöl runt
        let sten_skugga = if sten_syns {
            let c = vec3(self.sten_c.x, 0., self.sten_c.z);
            // lite mot kameran, så att skuggan syns under stenens framkant och inte bara bakom den
            let kontakt = match markoval(&cam, c - vec3(STEN_RX * 0.45, 0., 0.), STEN_RZ * 1.08) {
                Some((x, y, rx, ry)) => fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry * 0.7} fill={SKUGGA} opacity="0.34" filter="url(#mjuk)" />),
                None => Svgr::empty() };
            let pol = match markoval(&cam, c, STEN_RZ * 1.5) {
                Some((x, y, rx, ry)) => fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#pol)" />),
                None => Svgr::empty() };
            fframes::svgr!(<g style="mix-blend-mode:multiply">{pol}{kontakt}</g>)
        } else { Svgr::empty() };
        let _ = (ss, ssr);
        let sprickor = if sten_syns { self.sprickor(&cam) } else { Svgr::empty() };
        // fyllningen: den riktiga stenen syns i en cirkel som växer från teckningens mitt (bara stenen; dinon står utanför)
        let fyllmask = if fyll > 0. && fyll < 1. {
            let mut d = String::new();
            for (i, q) in self.sten_skal.iter().enumerate() { d += &format!("{}{:.1},{:.1}", if i == 0 { "M" } else { "L" }, q[0], q[1]); }
            d += "Z";
            let rr = self.sten_radie * 1.15 * mjuk(fyll).powf(1.2);
            fframes::svgr!(<mask id="stenfyll" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
                <rect width="1920" height="1080" fill="#fff" />
                <path d={d} fill="#000" stroke="#000" stroke-width="30" stroke-linejoin="round" />
                <circle cx={self.sten_mitt[0]} cy={self.sten_mitt[1]} r={rr} fill="#fff" />
            </mask>)
        } else { Svgr::empty() };

        // ljuset: solen uppe till vänster ger en svag varm kant upptill/till vänster, gräset en svag grön ton på magen (multiply)
        let grön = |p: Vec3, id: &'static str| -> (f64, f64) {
            let g = pr(p);
            let k = cam.pixel_size(p, 1., HEIGHT as f32) as f64;
            let _ = id;
            (g[1] - 0.45 * k, g[1])
        };
        let (bg0, bg1) = grön(vec3(pos.x, 0., pos.z), "barn");
        let (mg0, mg1) = grön(mfot, "mamma");
        let kant_px = 4. + 3. * u;
        let lager3d = fframes::svgr!(<g>
            {sten_skugga}
            <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
            <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
            <g style="mix-blend-mode:screen" opacity="0.5"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#kantljus)" /></g>
            <g style="mix-blend-mode:multiply" opacity="0.22" mask="url(#dinoform)"><rect width="1920" height="1080" fill="url(#gronbarn)" /></g>
            {sprickor}
            <g mask="url(#stenfyll)">{stenskugga}</g>
        </g>);
        let lager3d = if fyll > 0. && fyll < 1. { fframes::svgr!(<g mask="url(#stenfyll)">{lager3d}</g>) } else { lager3d };
        // kritan ritar stenen
        let mut krita: Vec<Svgr<'a>> = vec![];
        if t >= KR_T.inn[0] && t <= KR_T.ut[1] + 0.1 {
            let k = kr::ritfart((t - KR_T.rit[0]) / (KR_T.rit[1] - KR_T.rit[0]));
            let rb = kr::bana("sten", &self.sten_drag, self.sten_ruta, STEN_LINJE, k, t, 14.);
            if k > 0. && fyll < 1. { if let Some(h) = rb.html { krita.push(fframes::svgr!(<g opacity={kr::linje_opacitet(fyll)}>{h}</g>)); } }
            // väntar i himlen till vänster om kronan (ovanför stenen ligger mammans huvud); flyger ut uppe till höger men stiger först över hennes huvud
            // och tar sedan av åt höger, så den aldrig går över henne (kritan_ritar flyger rakt mot hörnet)
            let vanta = [self.sten_mitt[0] - 220., self.sten_mitt[1] - 720.];
            if let Some(mut kf) = kr::krita_fas(t, &KR_T, rb.start, rb.spets, rb.slut, vanta) {
                if t >= KR_T.ut[0] {
                    let m = mjuk((t - KR_T.ut[0]) / (KR_T.ut[1] - KR_T.ut[0]));
                    // väntplatsen med svajet, som krita_fas räknar den (den flyger rakt mot 2100, 60 därifrån)
                    let sv = [(kf.x - 2100. * m) / (1. - m).max(1e-6), (kf.y - 60. * m) / (1. - m).max(1e-6)];
                    kf.x = sv[0] + (2100. - sv[0]) * m.powf(1.8);
                    kf.y = sv[1] + (40. - sv[1]) * mjuk((2.2 * m).min(1.));
                }
                krita.push(kr::krita_bild(ctx, kf.x, kf.y, kf.v, KRITA_S));
            }
            if fyll > 0. { krita.push(kr::gnistor(self.sten_mitt[0], self.sten_mitt[1], self.sten_radie * 1.1, tv() - verklig(FYLL[0]), 5, 44.)); }
        }
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs>
                <filter id="toon" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feComponentTransfer>
                        <feFuncR type="discrete" tableValues="0.8 0.9 1 1" />
                        <feFuncG type="discrete" tableValues="0.76 0.865 0.985 0.985" />
                        <feFuncB type="discrete" tableValues="0.86 0.91 0.95 0.95" />
                    </feComponentTransfer>
                    <feGaussianBlur stdDeviation="3.2" />
                </filter>
                <filter id="krita" x="-0.2" y="-0.2" width="1.4" height="1.4">
                    <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="4" result="korn" />
                    <feColorMatrix in="korn" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.15" result="halor" />
                    <feComposite in="SourceGraphic" in2="halor" operator="in" />
                </filter>
                <filter id="suddig"><feGaussianBlur stdDeviation={bblur} /></filter>
                <filter id="korn" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" result="fint" />
                    <feColorMatrix in="fint" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0.9 0 0 0 -0.3" result="fintA" />
                    <feComposite in="fintA" in2="SourceAlpha" operator="in" result="f2" />
                    <feBlend in="f2" in2="SourceGraphic" mode="overlay" />
                </filter>
                <mask id="mammaform" mask-type="alpha"><image href={mbm.href()} x="0" y="0" width="1920" height="1080" /></mask>
                <mask id="dinoform" mask-type="alpha"><image href={bm.href()} x="0" y="0" width="1920" height="1080" /></mask>
                <filter id="inat" x="0" y="0" width="1" height="1"><feMorphology in="SourceAlpha" operator="erode" radius="9" /><feGaussianBlur stdDeviation="6" /></filter>
                <mask id="mammaskugg" mask-type="alpha"><image href={mbm.href()} x="0" y="0" width="1920" height="1080" filter="url(#inat)" /></mask>
                <mask id="dinoskugg" mask-type="alpha"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#inat)" /></mask>
                {fyllmask}
                <linearGradient id="himmelton" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4E5D3" /><stop offset="0.25" stop-color="#E4E5D3" stop-opacity="0.85" /><stop offset="1" stop-color="#E4E5D3" stop-opacity="0" /></linearGradient>
                <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BEDDE3" /><stop offset="0.75" stop-color="#E6E7D6" /><stop offset="1" stop-color="#E4E5D3" /></linearGradient>
                <filter id="ridamjuk" x="-0.3" y="-0.3" width="1.6" height="1.6" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="13" /><feColorMatrix type="matrix" values="0.8 0 0 0 0.16  0 0.82 0 0 0.17  0 0 0.8 0 0.13  0 0 0 1 0" /></filter>
                <filter id="mjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="5" /></filter>
                <radialGradient id="skugga"><stop offset="0" stop-color="#5A4A7A" stop-opacity="0.3" /><stop offset="1" stop-color="#5A4A7A" stop-opacity="0" /></radialGradient>
                <radialGradient id="pol"><stop offset="0" stop-color="#5A4A7A" stop-opacity="0.3" /><stop offset="0.6" stop-color="#5A4A7A" stop-opacity="0.16" /><stop offset="1" stop-color="#5A4A7A" stop-opacity="0" /></radialGradient>
                <radialGradient id="tradskugga"><stop offset="0" stop-color="#5A4A7A" stop-opacity="0.18" /><stop offset="0.65" stop-color="#5A4A7A" stop-opacity="0.13" /><stop offset="1" stop-color="#5A4A7A" stop-opacity="0" /></radialGradient>
                <clipPath id="ovanmark"><rect x="-3000" y="-3000" width="8000" height="3835" /></clipPath>
                <radialGradient id="fro_vit"><stop offset="0" stop-color="#FFFFFF" /><stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0.55" /><stop offset="1" stop-color="#FFFFFF" stop-opacity="0" /></radialGradient>
                <radialGradient id="fro"><stop offset="0" stop-color="#FFFBE0" /><stop offset="0.5" stop-color="#FFFBE0" stop-opacity="0.55" /><stop offset="1" stop-color="#FFFBE0" stop-opacity="0" /></radialGradient>
                <radialGradient id="lov" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stop-color="#4B9A84" /><stop offset="1" stop-color="#3F917A" /></radialGradient>
                <linearGradient id="tuva1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color={gron("#4B9A84")} /><stop offset="1" stop-color={gron("#2D7A66")} /></linearGradient>
                <linearGradient id="tuva2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color={gron("#3F917A")} /><stop offset="1" stop-color={gron("#236350")} /></linearGradient>
                <linearGradient id="tuvbas" x1="0" y1="0" x2="0" y2="1"><stop offset="0.9" stop-color="#fff" /><stop offset="1" stop-color="#fff" stop-opacity="0.15" /></linearGradient>
                <mask id="tuvmask" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#tuvbas)" /></mask>
                <radialGradient id="stral" gradientUnits="userSpaceOnUse" cx="150" cy="260" r="1700"><stop offset="0" stop-color="#FFE6B0" /><stop offset="0.5" stop-color="#FFE6B0" stop-opacity="0.5" /><stop offset="1" stop-color="#FFE6B0" stop-opacity="0" /></radialGradient>
                <radialGradient id="vinjett" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#fff" /><stop offset="1" stop-color="#3A2E4A" /></radialGradient>
                <filter id="stralmjuk" x="-0.2" y="-0.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="18" /></filter>
                <filter id="forgrund" x="-0.2" y="-0.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="6" /><feColorMatrix type="matrix" values="0.85 0 0 0 0  0 0.85 0 0 0.02  0 0 0.85 0 0.02  0 0 0 1 0" /></filter>
                <filter id="glod" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="5" /></filter>
                <filter id="bokeh" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="7" /></filter>
                <filter id="kantmjuk" x="-0.1" y="-0.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="2.2" /></filter>
                <radialGradient id="frukt" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stop-color="#FF9A62" /><stop offset="1" stop-color="#E8553A" /></radialGradient>
                <filter id="kantljus" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feOffset in="SourceAlpha" dx={kant_px} dy={kant_px * 1.2} result="o" />
                    <feComposite in="SourceAlpha" in2="o" operator="out" result="kant" />
                    <feGaussianBlur in="kant" stdDeviation="1.6" result="kb" />
                    <feFlood flood-color="#FFE3AE" />
                    <feComposite in2="kb" operator="in" />
                </filter>
                <linearGradient id="gronbarn" gradientUnits="userSpaceOnUse" x1="0" y1={bg0} x2="0" y2={bg1}><stop offset="0" stop-color="#fff" /><stop offset="1" stop-color="#8CC79A" /></linearGradient>
                <linearGradient id="gronmamma" gradientUnits="userSpaceOnUse" x1="0" y1={mg0 - (mg1 - mg0) * 1.2} x2="0" y2={mg1}><stop offset="0" stop-color="#fff" /><stop offset="1" stop-color="#8CC79A" /></linearGradient>
            </defs>
            <g transform={drama}>
            <g transform={skjut}>
            <rect width="1920" height="1080" fill={PAPPER} />
            <g transform={himmel_tr.clone()}><rect x="-400" y="-1600" width="2720" height="1700" fill="url(#himmel)" /><g filter="url(#mjuk)" fill="#FFFDF6" opacity="0.75">{moln}</g></g>
            <g filter="url(#suddig)"><g transform={btr.clone()}>
                <image href={ang.href()} x="0" y="0" width="1920" height="1080" />
                {vattenfall(tv())}
                {himmel_moln}
                <g clip-path="url(#ovanmark)" style="mix-blend-mode:screen">{solstralar}</g>
            </g></g>
            <g transform={btr}>{fron}</g>
            <g transform={himmel_tr.clone()}><rect x="-400" y="-40" width="2720" height="300" fill="url(#himmelton)" /></g>
            {trad}
            {gren}
            <g style="mix-blend-mode:multiply">{tradskugga}{mpol}</g>
            {mfotskugga}
            <image href={mbf.href()} x="0" y="0" width="1920" height="1080" />
            <g style="mix-blend-mode:multiply"><image href={mbm.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon)" /></g>
            <g style="mix-blend-mode:screen" opacity="0.5"><image href={mbm.href()} x="0" y="0" width="1920" height="1080" filter="url(#kantljus)" /></g>
            <g style="mix-blend-mode:multiply" opacity="0.22" mask="url(#mammaform)"><rect width="1920" height="1080" fill="url(#gronmamma)" /></g>
            <g mask="url(#mammaform)">{mansikte}</g>
            {blad}
            <g style="mix-blend-mode:multiply">{bpol}</g>
            {fotskugga}
            {lager3d}
            {frukt}
            <g mask="url(#dinoform)">{ansikte}</g>
            {plantan}
            <g filter="url(#korn)">{tuvor}</g>
            {flugor}
            <g filter="url(#forgrund)">{forgr}</g>
            <g filter="url(#ridamjuk)">{rida_g}</g>
            {krita}
            </g>
            </g>
            <g style="mix-blend-mode:screen" filter="url(#stralmjuk)" opacity={stral_o}>{stralar}</g>
            <rect width="1920" height="1080" fill="url(#vinjett)" opacity={vinj} style="mix-blend-mode:multiply" />
        </svg>)
    }
}


/// skuggfärgen: sval violett, som ängens skuggor
const SKUGGA: &str = "#5A4A7A";

/// en cirkel med radie r på marken kring p, som oval i bild (markens perspektiv): bredd längs z, höjd ur djupet x
/// den låga plantan i början som barnet äter blad ur: breda gröna blad på korta skaft (inget gräs, det fanns inte då), i förgrunden
/// framför barnets mun (närmare kameran än kroppen, ritas framför barnet) och bakom stället där barnet sedan stannar, så att den aldrig täcker det. Bladen närmast munnen rycker till vid varje napp
const PLANTA: [f32; 2] = [-0.75, -0.3];
fn planta<'a>(cam: &Camera) -> Svgr<'a> {
    let tv = tv();
    // senaste nappet (dopp ner vid 0,3 av doppet)
    let mut s_napp = 99.;
    for &(a, b) in &ATA { for k in 0..8 { let tb = a + (k as f64 + 0.33) * ATA_DOPP; if tb < b && tv >= tb && tv - tb < s_napp { s_napp = tv - tb; } } }
    let jig = if s_napp < 2. { 7. * (TAU * 2.2 * s_napp).sin() * (-3. * s_napp).exp() } else { 0. };
    let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map(|q| [q.x as f64, q.y as f64]);
    let bas = vec3(PLANTA[0], 0., PLANTA[1]);
    let Some(b0) = pr(bas) else { return Svgr::empty() };
    let k = cam.pixel_size(bas, 1., HEIGHT as f32) as f64;
    // blad: fäste (x, y, z relativt basen), längd m, vinkel i bild (grader, 0 = åt höger, −90 = upp), färg, nära munnen
    let blad = [(0.06, 0.1, -0.12, 0.26, -150., "#2D7A66", false), (0.05, 0.12, 0.12, 0.27, -28., "#2D7A66", false),
        (0.0, 0.2, -0.06, 0.3, -125., "#3F917A", false), (0.0, 0.22, 0.06, 0.3, -55., "#3F917A", false),
        (-0.04, 0.3, -0.08, 0.26, -105., "#55A58B", true), (-0.04, 0.32, 0.03, 0.27, -75., "#55A58B", true), (-0.08, 0.36, -0.02, 0.22, -92., "#6DB894", true),
        (0.08, 0.16, 0.0, 0.24, -12., "#2D7A66", false), (0.08, 0.15, -0.04, 0.25, -168., "#2D7A66", false), (-0.02, 0.27, 0.1, 0.25, -40., "#55A58B", true), (-0.02, 0.26, -0.12, 0.25, -140., "#55A58B", true)];
    let mut ut: Vec<Svgr<'a>> = vec![];
    for &(x, y, z, l, vinkel, farg, nara) in &blad {
        let Some(f) = pr(bas + vec3(x, y, z)) else { continue };
        let skaft = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", b0[0], b0[1], (b0[0] + f[0]) / 2. + 2., (b0[1] + f[1]) / 2., f[0], f[1]);
        ut.push(fframes::svgr!(<path d={skaft} fill="none" stroke={gron("#2A6B57")} stroke-width={0.018 * k} stroke-linecap="round" />));
        let a = vinkel + if nara { jig } else { 0.2 * jig } + 2. * (TAU * tv / 4.3 + x as f64 * 9.).sin();
        let (ll, w) = (l as f64 * k, 0.2 * l as f64 * k);
        let d = format!("M0,0 C{:.1},{:.1} {:.1},{:.1} {:.1},0 C{:.1},{:.1} {:.1},{:.1} 0,0 Z", 0.25 * ll, -w, 0.7 * ll, -w, ll, 0.7 * ll, w, 0.25 * ll, w);
        let ader = format!("M{:.1},0 L{:.1},0", 0.08 * ll, 0.85 * ll);
        let tr = format!("translate({:.1} {:.1}) rotate({a:.1})", f[0], f[1]);
        let kant = if plattgron() { 0.011 } else { 0.02 };
        ut.push(fframes::svgr!(<g transform={tr}><path d={d.clone()} fill={gron("#22604F")} stroke={gron("#22604F")} stroke-width={kant * k} stroke-linejoin="round" /><path d={d} fill={gron(farg)} />
            <path d={ader} stroke={gron("#22604F")} stroke-width={0.006 * k} opacity="0.5" stroke-linecap="round" /></g>));
    }
    fframes::svgr!(<g filter="url(#korn)">{ut}</g>)
}

/// PLATTGRON=1 (förslag 20/12, inte standard): plattan utan sömmen mellan 101-världens mark och ängen (somlos-platta.py →
/// media/varld-somlos.jpg), och tuvorna och plantan i plattans egna gröna (mätta ur plattans bladbuskar) med tunnare kant
fn plattgron() -> bool { std::env::var_os("PLATTGRON").is_some() }
fn gron(c: &'static str) -> &'static str {
    if !plattgron() { return c; }
    match c {
        "#4B9A84" => "#70AD8E", "#2D7A66" => "#56957A", "#3F917A" => "#64A585", "#236350" => "#519377",
        "#55A58B" => "#6DAA8A", "#6DB894" => "#7DB898", "#2A6B57" => "#4F8F74", "#22604F" => "#4A8A70",
        _ => c,
    }
}

fn markoval(cam: &Camera, p: Vec3, r: f32) -> Option<(f64, f64, f64, f64)> {
    let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32);
    let (c, a, b, n, f) = (pr(p)?, pr(p + vec3(0., 0., r))?, pr(p - vec3(0., 0., r))?, pr(p - vec3(r, 0., 0.))?, pr(p + vec3(r, 0., 0.))?);
    Some((c.x as f64, ((n.y + f.y) / 2.) as f64, ((a - b).length() / 2.) as f64, ((n.y - f.y).abs() / 2.).max(0.5) as f64))
}

/// en grästuva i förgrunden som ängens buskar: 5–6 breda spetsiga blad ur en punkt på marken, mörk teal nedtill, foten tonar mjukt in i marken
fn tuva<'a>(cam: &Camera, p: Vec3, h: f32, fro: u32) -> Svgr<'a> {
    let Some(b) = cam.project(p, WIDTH as f32, HEIGHT as f32) else { return Svgr::empty() };
    let k = cam.pixel_size(p, 1., HEIGHT as f32) as f64;
    tuva_bild(b.x as f64, b.y as f64, h as f64 * k, fro, "url(#tuvmask)")
}

/// en tuva i bildens koordinater (fot bx, by, höjd hh px)
fn tuva_bild<'a>(bx: f64, by: f64, hh: f64, fro: u32, mask: &'static str) -> Svgr<'a> {
    let slump = |i: u32, m: u32| (((fro * 31 + i * 17) * 2654435761u32) >> 16) % m;
    let n = 5 + slump(0, 2);
    let mut blad: Vec<Svgr<'a>> = vec![];
    // ytterbladen först, mittbladen (högst) sist, som ängens klungor
    let mut ordning: Vec<u32> = (0..n).collect();
    ordning.sort_by(|a, b| { let m = (n - 1) as f64 / 2.; ((*b as f64 - m).abs()).partial_cmp(&(*a as f64 - m).abs()).unwrap() });
    for i in ordning {
        let u = i as f64 / (n - 1) as f64 - 0.5;                       // −0,5 … 0,5 över tuvan
        let x0 = bx + u * 0.75 * hh;
        let lut = u * 1.3 + (slump(i + 1, 7) as f64 - 3.) * 0.05;       // lutar utåt
        let hi = hh * (0.55 + 0.45 * (1. - 2. * u.abs())) * (0.88 + 0.06 * slump(i + 9, 4) as f64);
        let (tx, ty) = (x0 + lut * hi * 0.5, by - hi);
        let w = 0.2 * hh;
        // ett blad: buktar ut på båda sidor och smalnar till en spets
        let d = format!("M{:.1},{:.1} C{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} C{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} Z",
            x0 - w * 0.5, by,
            x0 - w * 1.1 + lut * hi * 0.12, by - hi * 0.45, tx - w * 0.25, ty + hi * 0.25, tx, ty,
            tx + w * 0.35, ty + hi * 0.3, x0 + w * 1.1 + lut * hi * 0.2, by - hi * 0.4, x0 + w * 0.5, by);
        let fill = if (i + fro) % 2 == 0 { "url(#tuva1)" } else { "url(#tuva2)" };
        blad.push(fframes::svgr!(<path d={d} fill={fill} />));
    }
    fframes::svgr!(<g mask={mask}>{blad}</g>)
}

/// 101:s hash (varld.js), samma tal som där
fn hash101(i: f64, k: u32) -> f64 {
    let mut h = ((i.round() as i64 as u32) ^ (k + 1).wrapping_mul(0x9E37_79B1)).wrapping_mul(0x85EB_CA6B);
    h ^= h >> 15; h = h.wrapping_mul(0xC2B2_AE35); h ^= h >> 13; h = h.wrapping_mul(0x27D4_EB2F); h ^= h >> 16;
    h as f64 / 4294967296.
}
/// molnen, solstrålarna och fröna ur 101:s värld (varld.js himmel, stralar, fron) med kameran där plattan gjordes (kam.x 760, z 1)
fn himlen_ror<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> (Vec<Svgr<'a>>, Vec<Svgr<'a>>, Vec<Svgr<'a>>) {
    let mut moln = vec![];
    for (fil, wx, wy, w, h) in [("moln-1.png", -480., 150., 760., 230.), ("moln-2.png", 330., 70., 560., 180.), ("moln-3.png", 1180., 215., 680., 210.)] {
        if let Some(b) = ctx.get_image(fil) { let x = 960. + wx + t * 2.2 - 760. * 0.06; moln.push(fframes::svgr!(<image href={b.href()} x={x} y={wy} width={w} height={h} />)); }
    }
    let mut stralar = vec![];
    if let Some(b) = ctx.get_image("strale.png") {
        for i in -3..=3 {
            let i = i as f64;
            if hash101(i, 71) < 0.3 { continue; }
            let wx = i * 620. + 240. * hash101(i, 72);
            let w = 90. + 110. * hash101(i, 73);
            let a = 0.27 * 1.5 * (0.75 + 0.25 * (t * 0.45 + i * 2.3).sin());
            let tr = format!("translate({:.1} 820) rotate({:.3})", 960. + wx - 760. * 0.6, 0.5f64.to_degrees());
            stralar.push(fframes::svgr!(<image href={b.href()} x="-1300" y={-w / 2.} width="1300" height={w} transform={tr} opacity={a} />));
        }
    }
    let fron = (0..18).map(|i| {
        let i = i as f64;
        let x = ((hash101(i, 81) * 2500. + t * (7. + 9. * hash101(i, 83)) - 760. * 1.25) % 2500. + 2500.) % 2500. - 290.;
        let y = 330. + hash101(i, 82) * 470. + 16. * (t * 0.6 + i).sin();
        let r = 5. + 5. * hash101(i, 84);
        fframes::svgr!(<circle cx={x} cy={y} r={r} fill="url(#fro)" opacity={0.55 + 0.35 * (t * 1.3 + i * 2.7).sin()} />)
    }).collect();
    (moln, stralar, fron)
}

/// vattenfallet i plattans koordinater, rörligt (Sanna 20/12: "improve waterfall in bg"): 101:s vattenfall (varld.js vattenfall)
/// ritat ovanpå plattans stillastående, utan diset över sig, så att det blir klarare: banden faller med strimmor, skummet
/// bubblar, ringar i dammen, diset andas och glittret tänds och släcks. Berget sitter i plattan vid (900, 230), skala 680/1400
fn vattenfall<'a>(t: f64) -> Svgr<'a> {
    let lerp = |a: f64, b: f64, u: f64| a + (b - a) * u;
    let (fx, ft, fb) = (690., 322., 790.);
    let hylla = ft + 0.42 * (fb - ft);
    let mut v: Vec<Svgr<'a>> = vec![];
    v.push(fframes::svgr!(<ellipse cx={fx} cy={fb + 26.} rx="250" ry="30" fill="#DAEFF2" />));
    for i in 0..3 {
        let u = (t * 0.16 + i as f64 / 3.).rem_euclid(1.);
        v.push(fframes::svgr!(<ellipse cx={fx} cy={fb + 26.} rx={90. + 150. * u} ry={9. + 19. * u} fill="none" stroke="#FFFFFF" stroke-width="4" opacity={0.75 * (PI * u).sin()} />));
    }
    let band = [(0., 0., ft, hylla + 8., 30., 46.), (0., 0., hylla, fb, 60., 100.), (-34., -116., hylla + 2., fb, 16., 42.), (32., 108., hylla + 6., fb, 14., 36.)];
    for (bi, &(x0, x1, y0, y1, w0, w1)) in band.iter().enumerate() {
        let m: Vec<[f64; 3]> = (0..=14).map(|i| { let u = i as f64 / 14.; [fx + lerp(x0, x1, u.powf(1.4)), lerp(y0, y1, u), lerp(w0, w1, u.sqrt())] }).collect();
        let mut d = format!("M{:.1},{:.1}", m[0][0] - m[0][2] / 2., m[0][1]);
        for p in m.iter().skip(1) { d += &format!(" L{:.1},{:.1}", p[0] - p[2] / 2., p[1]); }
        for p in m.iter().rev() { d += &format!(" L{:.1},{:.1}", p[0] + p[2] / 2., p[1]); }
        d += " Z";
        let linje = |s: f64| { let mut d = String::new(); for (i, p) in m.iter().enumerate().skip(1) { d += &format!("{}{:.1},{:.1}", if i == 1 { "M" } else { " L" }, p[0] + p[2] * s, p[1]); } d };
        v.push(fframes::svgr!(<path d={d} fill="#FFFFFF" />));
        v.push(fframes::svgr!(<circle cx={m[0][0]} cy={m[0][1]} r={m[0][2] / 2.} fill="#FFFFFF" />));
        v.push(fframes::svgr!(<path d={linje(0.36)} fill="none" stroke="#CDEAEE" stroke-opacity="0.75" stroke-width={m[7][2] * 0.2} stroke-linecap="round" />));
        for (k, &(s, fa)) in [(-0.2, 0.), (0.12, 61.)].iter().enumerate() {
            if bi > 1 && k > 0 { continue; }
            let off = -(t * if bi > 0 { 120. } else { 96. } + fa + bi as f64 * 37.);
            v.push(fframes::svgr!(<path d={linje(s)} fill="none" stroke="#9FD3DD" stroke-opacity="0.7" stroke-width={(m[7][2] * 0.09).max(3.)} stroke-linecap="round" stroke-dasharray="54 82" stroke-dashoffset={off} />));
        }
    }
    let rund = |x: f64, y: f64, r: f64, a: f64, sy: f64| fframes::svgr!(<ellipse cx={x} cy={y} rx={r} ry={r * sy} fill="url(#fro_vit)" opacity={a} />);
    for i in 0..4 { let i = i as f64; v.push(rund(fx + (i - 1.5) * 30., hylla + 8. - 4. * (t * 1.1 + i * 2.).sin(), 44. + 5. * (t * 0.9 + i).sin(), 0.95, 1.)); }
    for i in 0..7 { let i = i as f64; v.push(rund(fx + (i - 3.) * 56. + 10. * (t * 0.5 + i * 1.7).sin(), fb + 2. - 16. * (i % 2.) - 5. * (t * 0.4 + i).sin(), 66. + 14. * (t * 0.35 + i * 2.1).sin(), 0.95, 1.)); }
    v.push(rund(fx, fb - 40., 330., 0.4 + 0.1 * (t * 0.5).sin(), 0.5));
    for (i, &(dx, u)) in [(-4., 0.2), (8., 0.38), (-20., 0.62), (22., 0.78), (-96., 0.86), (92., 0.9), (-150., 1.06), (130., 1.05), (10., 1.07)].iter().enumerate() {
        let a = (t * 2.1 + i as f64 * 1.9).sin().max(0.).powi(3);
        if a < 0.02 { continue; }
        let (x, y, r) = (fx + dx, lerp(ft, fb, u), 12. + 5. * (i % 2) as f64);
        let d = format!("M{x:.1},{:.1} Q{:.1},{:.1} {:.1},{y:.1} Q{:.1},{:.1} {x:.1},{:.1} Q{:.1},{:.1} {:.1},{y:.1} Q{:.1},{:.1} {x:.1},{:.1}",
            y - r, x + 0.16 * r, y - 0.16 * r, x + r, x + 0.16 * r, y + 0.16 * r, y + r, x - 0.16 * r, y + 0.16 * r, x - r, x - 0.16 * r, y - 0.16 * r, y - r);
        v.push(fframes::svgr!(<path d={d} fill="#FFFFFF" opacity={a} />));
    }
    let s = 680. / 1400.;
    let tr = format!("translate({:.1} {:.1}) scale({s:.4})", 960. + 318. - 760. * 0.05 - 700. * s, 648. - 860. * s);
    fframes::svgr!(<g transform={tr}>{v}</g>)
}

/// frukten gungar sakta på sitt skaft (verklig tid, så den gungar också i pauserna)
/// en frukt i bild (mitt x, y, radie rr px): äppelform, skugga, glans, litet blad
fn rita_frukt<'a>(x: f64, y: f64, rr: f64) -> Svgr<'a> {
    let q = |dx: f64, dy: f64| format!("{:.1},{:.1}", x + dx * rr, y + dy * rr);
    // äppelform: bred upptill med en liten grop vid skaftet, rundad botten
    let form = format!("M{} C{} {} {} C{} {} {} C{} {} {} C{} {} {} Z", q(0., -0.78),
        q(0.35, -1.02), q(1.02, -0.9), q(1.0, -0.15), q(0.98, 0.55), q(0.5, 0.98), q(0., 0.95),
        q(-0.5, 0.98), q(-0.98, 0.55), q(-1.0, -0.15), q(-1.02, -0.9), q(-0.35, -1.02), q(0., -0.78));
    let skugga = format!("M{} C{} {} {} C{} {} {} C{} {} {} Z", q(0.62, -0.62), q(1.0, -0.2), q(0.95, 0.6), q(0.05, 0.93),
        q(0.5, 0.92), q(0.98, 0.55), q(1.0, -0.15), q(1.0, -0.4), q(0.85, -0.55), q(0.62, -0.62));
    let blad = format!("M{} Q{} {} Q{} {} Z", q(0.04, -0.82), q(0.42, -1.32), q(0.98, -1.1), q(0.5, -0.82), q(0.04, -0.82));
    let nerv = format!("M{} Q{} {}", q(0.1, -0.86), q(0.5, -1.02), q(0.88, -1.08));
    fframes::svgr!(<g filter="url(#korn)">
        <path d={form} fill="#EE6B45" stroke="#B9452C" stroke-width={(0.07 * rr).max(1.2)} stroke-linejoin="round" />
        <path d={skugga} fill="#D0502F" />
        <ellipse cx={x - 0.4 * rr} cy={y - 0.38 * rr} rx={0.2 * rr} ry={0.13 * rr} fill="#FFC9A0" opacity="0.75" transform={format!("rotate(-30 {:.1} {:.1})", x - 0.4 * rr, y - 0.38 * rr)} />
        <path d={blad} fill="#4E9A76" />
        <path d={nerv} fill="none" stroke="#3B7A5D" stroke-width={(0.04 * rr).max(0.8)} stroke-linecap="round" />
    </g>)
}

fn frukt_svaj(t: f64) -> Vec3 {
    let tv = tv();
    let g = 1. - mjuk((t - BETT.0 + 0.6) / 0.5);   // stilla när dinon tar den
    // luftdraget från hoppet: frukten gungar till lite efter att dinon nått som högst
    let d = t - (HOPP.1 + HOPP.2) / 2.;
    let drag = if d > 0. { 0.022 * (TAU * 1.6 * d).sin() * (-2.5 * d).exp() } else { 0. };
    vec3(0., 0.004 * (TAU * tv / 2.7 + 1.).sin() as f32, (0.018 * (TAU * tv / 3.4).sin() + drag) as f32) * g as f32
}

/// eldflugor: små varma ljus som svävar långsamt och tindrar, i himlen och ängen vid kanterna (aldrig över ansiktena),
/// några stora och oskarpa nära kameran
fn eldflugor<'a>(tv: f64) -> Svgr<'a> {
    // (x, y, svep x, svep y, period, fas, storlek)
    let f: [(f64, f64, f64, f64, f64, f64, f64); 12] = [
        (180., 300., 70., 40., 11., 0.1, 1.), (420., 210., 55., 35., 13., 1.7, 0.8), (300., 430., 60., 30., 9.5, 3.1, 0.9),
        (120., 700., 50., 45., 12., 4.4, 1.1), (360., 800., 70., 35., 10.5, 2.2, 0.8), (560., 260., 45., 40., 14., 5.3, 0.7),
        (1600., 150., 60., 35., 12.5, 0.8, 0.9), (1790., 260., 50., 45., 10., 2.9, 0.8), (1450., 90., 60., 25., 15., 4.0, 0.7),
        (980., 150., 50., 30., 13.5, 3.6, 0.6), (240., 560., 45., 40., 11.5, 5.9, 1.0), (1850., 520., 40., 50., 12., 1.3, 0.9)];
    let mut sma = vec![];
    for (i, &(x, y, ax, ay, per, fas, st)) in f.iter().enumerate() {
        let w = TAU * tv / per + fas;
        let (px, py) = (x + ax * w.sin() + 0.3 * ax * (2.3 * w).cos(), y + ay * (1.4 * w + 0.7).sin());
        let tindra = 0.3 + 0.7 * (0.5 + 0.5 * (TAU * tv / (2.1 + 0.37 * i as f64) + fas * 3.).sin()).powi(2);
        let o = tindra * mjuk(tv / 1.5);
        sma.push(fframes::svgr!(<g opacity={o}>
            <circle cx={px} cy={py} r={13. * st} fill="#FFCF5E" filter="url(#glod)" />
            <circle cx={px} cy={py} r={6. * st} fill="#FFE9A0" filter="url(#glod)" />
            <circle cx={px} cy={py} r={3.4 * st} fill="#FFFBE6" />
        </g>));
    }
    // stora oskarpa ljus i förgrunden, i hörnen
    let mut stora = vec![];
    for (i, &(x, y, r, per)) in [(90., 960., 22., 17.), (1830., 990., 18., 19.), (60., 120., 16., 21.)].iter().enumerate() {
        let w = TAU * tv / per + i as f64 * 2.;
        let o = (0.14 + 0.1 * (1.3 * w).sin()) * mjuk(tv / 2.);
        stora.push(fframes::svgr!(<circle cx={x + 30. * w.sin()} cy={y + 18. * w.cos()} r={r} fill="#FFE29A" filter="url(#bokeh)" opacity={o} />));
    }
    fframes::svgr!(<g style="mix-blend-mode:screen">{stora}{sma}</g>)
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
    let r = (0..=n).map(|j| {
        let m = l * j as f64 / n as f64;
        let i = s.iter().position(|&x| x >= m).unwrap_or(a.len() - 1).max(1);
        let f = ((m - s[i - 1]) / (s[i] - s[i - 1]).max(1e-9)).clamp(0., 1.);
        [a[i - 1][0] + (a[i][0] - a[i - 1][0]) * f, a[i - 1][1] + (a[i][1] - a[i - 1][1]) * f]
    }).collect::<Vec<_>>();
    // en ren båge: avståndet från linjen mellan mungiporna anpassas till u(1-u) plus en sned del u(1-u)(2u-1) (minsta kvadrat),
    // så att nätets ojämna punkter inte ger bulor i munnen
    let (p0, p1) = (r[0], r[n]);
    let (dx, dy) = (p1[0] - p0[0], p1[1] - p0[1]);
    let ll = (dx * dx + dy * dy).max(1e-9);
    let nv = [-dy / ll.sqrt(), dx / ll.sqrt()];
    let (mut saa, mut sab, mut sbb, mut sav, mut sbv) = (0., 0., 0., 0., 0.);
    for q in &r {
        let (x, y) = (q[0] - p0[0], q[1] - p0[1]);
        let u = (x * dx + y * dy) / ll;
        let v = x * nv[0] + y * nv[1];
        let (fa, fb) = (u * (1. - u), u * (1. - u) * (2. * u - 1.));
        saa += fa * fa; sab += fa * fb; sbb += fb * fb; sav += fa * v; sbv += fb * v;
    }
    let det = (saa * sbb - sab * sab).max(1e-12);
    let (ka, kb) = ((sav * sbb - sbv * sab) / det, (sbv * saa - sav * sab) / det);
    (0..=n).map(|j| {
        let u = j as f64 / n as f64;
        let v = ka * u * (1. - u) + kb * u * (1. - u) * (2. * u - 1.);
        [p0[0] + dx * u + nv[0] * v, p0[1] + dy * u + nv[1] * v]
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
