//! 101 Var är mamma? utkast 4 i 3D (2026-12-20, Sanna: "recreate 101 with 3d characters", "Yes, port the story").
//! Manus 2 rad för rad med 3D-dinorna i den rena ängen. Tiderna är utkast 3:s (src/rader.rs ur ../storyboard/rader-2.mjs,
//! forbered.mjs), så ljudet tas rakt ur utkast 3:s mix (README). Receptet som familjescenen och Mat i trädet (format/3d-dinor.md):
//! texturen olyst, en vit ljusmask genom #toon, ett konturskal per figur (spökskelett, konturdjup), 2D-ansiktet ovanpå, maskat
//! av sin egen figur i ID-bilden. Sakerna (trädet, stenarna) i 2D-stil: olyst färg × kritkorn, ljuset i toonband ur sakmasken.
//! Ormbunkarna är platta kort (urklipp med alfagräns, vendrade 3D:n) bakom dinorna, aldrig i förgrunden (Sanna 20/12: "less grass fg").
//! Kameran står still och vrider sig och zoomar (pan, tilt, fov): då ligger ängens bild exakt rätt på alla djup, och bakgrunden ritas
//! med samma vridning (bild_matris). Svag line boil (2,5 px, 6 gånger/s).
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde_json::Value;
use std::collections::HashMap;
use std::f64::consts::{PI, TAU};
use kritan::kritan_ritar as kr;

include!("delat.rs");
include!("rader.rs");
include!("utseende.rs");
include!("lager.rs");
include!("troll3d.rs");
include!("scenprov.rs");

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;
const PAPPER: &str = "#F6EFE4";
const KONTUR_TJOCK: f32 = 0.011;
/// hur långt skalet skjuts bort från kameran (m per skala 1); mamman i three.js: 3 cm
const KONTURDJUP: f32 = 0.03;
/// kameran: står still åt −x och tittar mot +x (+z är höger i bild). Grundvyn är matchad mot ängens bild: horisonten på bildrad
/// HORISONT, fov 30. Alla vyer är samma kamera vriden och zoomad
const HORISONT: f32 = 622.;
const KAM_POS: [f32; 3] = [-12.2, 2.42, 0.];
const KAM_MAL: [f32; 3] = [-12.2 + 20., 2.42 + 20. * (HORISONT - 540.) / 2015., 0.];
const KAM_FOV: f64 = 30.;
/// längst ner kameran får se i grundvyns px (marken under målningen, laga-platta.py)
const MARK_SLUT: f64 = 1230.;
/// ängens bild: gras-2-bred (Sanna 20/12: "Use b2", ny målning skarp ända ut i kanterna, sandstig från dammen). gras-1-bred
/// (BAKGRUND=gras-1-bred.jpg) är den sparade gamla versionen tills den nya filmen är godkänd
/// utkast 5 (manus 3): samma ängsbild som utkast 4 (Sanna 20/12: "the bg we had before"), inte Flow-ängarna
const PLATTA: &str = "gras-2-bred.jpg";
fn platta2() -> bool { std::env::var("BAKGRUND").map_or(true, |v| !v.starts_with("gras-1")) }
/// ängsgolvets skugga: grön, inte grå
const SKUGGA: &str = "#3E7A5C";

const MAMMA: usize = 0;
const TRI: usize = 1;
const DINO: usize = 2;
const BLA: usize = 3;
const GUL: usize = 4;

// akt 2 (rad 10–42): platserna på marken (x, z). Ormbunksväggen står på x 2,2–3,1 med stigen (luckan) på z 0,9–3,3
const H_PLATS: (f32, f32) = (0.3, -1.2);
const STEN_LITEN: (f32, f32) = (-0.6, -2.4);
const STEN_STOR: (f32, f32) = (0.9, -3.6);
/// triceratopsen gömd bakom ormbunkarna (rad 17–18), vänd mot kameran; den kliver ut rakt fram (bladen viker undan)
const GOM: (f32, f32) = (4.9, 5.2);
const TRI_FRAM: (f32, f32) = (1.2, 3.8);
/// där den puffar på dinon (rad 26), vänd åt vänster
const TRI_PUFF: (f32, f32) = (0.5, 0.75);
const TRI_KANT: (f32, f32) = (1.1, 4.6);
const H_KANT: (f32, f32) = (-0.2, 1.6);
const H_STIG: (f32, f32) = (1.6, 2.0);
/// kritan ritar den lilla stenen (rad 27) och den stora (rad 30); fyllningen (start, slut)
const KR_LITEN: kr::Tider = kr::Tider { inn: [178.0, 178.45], rit: [178.5, 180.6], vanta: [180.7, 181.4], ut: [185.7, 186.4] };
const FYLL_LITEN: [f64; 2] = [184.75, 185.45];
const KR_STOR: kr::Tider = kr::Tider { inn: [194.35, 194.75], rit: [194.8, 196.4], vanta: [196.5, 197.1], ut: [197.4, 198.1] };
const FYLL_STOR: [f64; 2] = [196.45, 197.1];
/// kritan i en scen: samma storlek som i Kritans bok
const KRITA_S: f64 = 0.33 * 1.25;
const STEN_LINJE: &str = "#4F416A";
/// kritans väntplats uppe till höger (som i utkast 3)
const VANTA: [f64; 2] = [1640., 300.];
/// dinons höjd på stenarna (rad 28–29 och 32–37) för kamerans vyer och blickarna: (start, slut, från, till).
/// Kroppen bärs av stenarnas yta (Hojd), inte av den här tabellen
const LYFT: [(f64, f64, f64, f64); 4] = [(188.35, 188.85, 0., 0.30), (191.85, 192.25, 0.30, 0.), (205.0, 205.6, 0., 0.70), (237.25, 237.65, 0.70, 0.)];
fn lyft(t: f64) -> f64 {
    let mut h = 0.;
    for &(a, b, f, ti) in &LYFT { if t >= a { let u = kl((t - a) / (b - a)); h = f + (ti - f) * mjuk(u) + 0.12 * (PI * u).sin(); } }
    h
}

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
/// en båge 0 → 1 → 0 under d s från t0
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (PI * x).sin() } else { 0. } }
/// ett lugnt hopp, 0,55 s, höjd h
fn hopp(t: f64, t0: f64, h: f64) -> f64 { let x = (t - t0) / 0.55; if (0. ..1.).contains(&x) { 4. * h * x * (1. - x) } else { 0. } }
/// tuggar: munnen öppnas och stängs 2,2 gånger/s
fn tugg(t: f64, a: f64, b: f64) -> f64 { 0.25 * (0.5 + 0.5 * (TAU * 2.2 * (t - a)).sin()) * fonster(t, a, b, 0.3) }
/// ett tecknat skutt kring t0 (avfärd), Sanna 20/12 "jumping needs work": huk före (förberedelse), snabb uppfart, häng i toppen
/// med benen uppdragna, landning i huk och en liten efterstuds. Ger (höjd över marken, huk) i m; huken böjer benen med fötterna i marken
fn skutt(t: f64, t0: f64, h: f64) -> (f64, f64) {
    const LUFT: f64 = 0.5;
    let x = (t - t0) / LUFT;
    let upp = 0.04 * bump(t, t0 + 0.04, LUFT - 0.08);   // benen dras upp i luften; kroppen lyfts lika mycket så att bågen står kvar
    let y = if (0. ..1.).contains(&x) { h * (1. - (2. * x - 1.).powi(4)) + upp } else { 0. };
    let huk = 0.08 * bump(t, t0 - 0.34, 0.38) + upp + 0.09 * bump(t, t0 + LUFT - 0.03, 0.28) + 0.025 * bump(t, t0 + LUFT + 0.25, 0.3);
    (y, huk)
}
/// syskonen leker (Sanna 20/12: "add play animation to the siblings"): de tittar på varandra och skuttar i tur och ordning, på stället.
/// Buga ner (förberedelse), skutt, landa med en liten nick (efterföljd) och fnissa; var tredje gång bara en nyfiken lutning.
/// Vägarna är orörda, så ingen går genom någon och fötterna står kvar mellan skutten
fn lek(h: &mut Hand, t: f64, bla: bool, andra: Vec3, fonstren: &[(f64, f64)]) {
    let (s, o) = if bla { (0., 0) } else { (1.7, 1) };
    for &(a, b) in fonstren {
        let v = fonster(t, a, b, 0.6);
        if v <= 0. { continue; }
        h.mal = Some(andra);
        h.titt += 0.8 * v;
        h.glad += 0.8 * v;
        h.vifta += 0.14 * v;
        let mut k = 0;
        while a + 0.9 + s + 3.4 * k as f64 + 1.2 <= b {
            let th = a + 0.9 + s + 3.4 * k as f64;
            if (k + o) % 3 == 2 {
                h.lut += 0.2 * bump(t, th - 0.3, 1.2);
                h.mun += 0.3 * bump(t, th, 0.7);
            } else {
                h.upp -= 0.22 * bump(t, th - 0.45, 0.5) - 0.12 * bump(t, th, 0.5);   // nosen ner i huken, upp i luften
                let (y, k) = skutt(t, th, 0.2);
                h.hopp += y;
                h.huk += k;
                h.nick += 0.12 * bump(t, th + 0.5, 0.35);
                h.mun += 0.4 * bump(t, th + 0.5, 0.6);
            }
            k += 1;
        }
    }
}
fn v3(a: &Value) -> Vec3 { vec3(a[0].as_f64().unwrap() as f32, a[1].as_f64().unwrap() as f32, a[2].as_f64().unwrap() as f32) }
/// hjältens godkända uttryck (Sanna 20/12), tabellen läses direkt ur provet så att den bara finns på ett ställe
#[path = "../../../../produktion/meshy-prov/da1-dino/prov-uttryck/src/uttryck.rs"]
#[allow(dead_code)]
mod uttryck;

/// hjältens riggränser i grader, (min, max) kring x (nick), y (vrid), z (luta), ur prov-poser (GRANSER, dino5) för de ben
/// som filmen vrider: halsen, huvudet och svansen. Vridning och lutning kläms inom dem; nicken (x) inte än: halsens sträck
/// på rad 15–16 och 32 når ca 58° på huvudet mot gränsens 30°, och klämd blir huvudet lägre och ansiktet vänds bort
/// (granskningen 20/12, väntar på Sanna)
const GRANSER: [(&str, [(f64, f64); 3]); 6] = [
    ("neck1", [(-30., 30.), (-40., 40.), (-20., 20.)]), ("head", [(-30., 40.), (-90., 60.), (-25., 25.)]),
    ("tail_01", [(-20., 45.), (-45., 45.), (-20., 20.)]), ("tail3", [(-45., 45.), (-45., 45.), (-20., 20.)]),
    ("tail4", [(-10., 20.), (-20., 20.), (-20., 20.)]), ("tail_04", [(-10., 20.), (-20., 20.), (-20., 20.)]),
];
/// rot() inom hjältens gränser för benet (oförändrad för andra ben och figurer)
fn rot_inom(hjalten: bool, ben: &str, x: f64, y: f64, z: f64) -> Quat {
    let Some(g) = GRANSER.iter().find(|g| hjalten && g.0 == ben).map(|g| g.1) else { return rot(x, y, z) };
    let k = |v: f64, (a, b): (f64, f64)| v.clamp(a.to_radians(), b.to_radians());
    rot(x, k(y, g[1]), k(z, g[2]))
}

/// rad 11 med de godkända uttrycken (prov-uttryck, stunden hor-mamma): dinon ropar (72,61), tyst, fryser när mammas svar
/// hörs (74,31), lyssnar mot ljudet, blir hoppfull och glad på skuttet (76,51). Ansiktet i filmen ritar ögonens storlek,
/// glada bågar, munnen och ledsen; brynen, blicken, locken och kinderna ur tabellen väntar på att ansiktet porteras
fn rad11(t: f64) -> Option<uttryck::Uttryck> {
    use uttryck::{uttryck as u, Nyckel, Uttryck};
    if !(r("11")..r("12")).contains(&t) { return None; }
    let n = |t: f64, over: f64, namn: &'static str, blinka: bool, f: &dyn Fn(&mut Uttryck)| { let mut x = u(namn); f(&mut x); Nyckel { t, over, namn, x, blinka } };
    let k = [
        n(r("11"), 0., "lugn", true, &|_| {}),
        // ropet: filmen lyfter redan nosen (h.upp, 72,4–73,4); uttryckets egen nick och hals lagt ovanpå tog ögonen över huvudet
        n(72.45, 0.25, "ropar", true, &|x| { x.nick = 0.; x.hals = 0.; }),
        n(73.45, 0.35, "lugn", true, &|x| { x.le = 0.6; x.svans = 0.; }),
        n(74.35, 0.14, "lugn", false, &|x| { x.stor = 1.22; x.bryn = 0.8; x.bryn_hojd = 0.8; x.le = 0.2; x.sned = 0.; x.svans = 0.; x.tryck = -0.03; x.nick = -0.04; }),
        n(74.95, 0.55, "lyssnar", true, &|x| { x.luta = 0.28; x.nick = -0.08; x.svans = 0.; }),
        n(75.6, 0.5, "lyssnar", true, &|x| { x.le = 1.0; x.sned = 0.25; x.stor = 1.12; x.luta = 0.18; x.svans = 0.06; x.svans_takt = 1.; }),
        n(76.25, 0.4, "glad-hopp", true, &|x| { *x = u("glad"); x.mun = 0.55; x.kind = 0.6; x.nick = -0.18; x.svans = 0.32; x.svans_takt = 2.6; x.svans_lyft = 0.3; }),
    ];
    Some(uttryck::spela(&k, t))
}

fn rot(x: f64, y: f64, z: f64) -> Quat { Quat::from_rotation_y(y as f32) * Quat::from_rotation_x(x as f32) * Quat::from_rotation_z(z as f32) }
fn vinkel_runt(a: f64) -> f64 { (a + PI).rem_euclid(TAU) - PI }
/// radens start och längd (s)
fn r(id: &str) -> f64 { RADER.iter().find(|x| x.0 == id).unwrap_or_else(|| panic!("rad {id}")).1 }
/// blinkar var 4–5:e s, i egen takt per figur
fn blink(t: f64, i: usize) -> f64 {
    let p = 4.1 + 0.37 * i as f64;
    let d = ((t + 1.3 * i as f64).rem_euclid(p) - p * 0.5).abs();
    if d < 0.08 { 0.08 } else if d < 0.15 { 0.5 } else { 1. }
}

#[derive(Clone)]
struct Punkt { ben: NodeId, p: Vec3, n: Vec3, r: f64 }
#[derive(Clone, Copy)]
struct Min { oppen: f64, stor: f64, glad: f64, mun: f64, smal: f64, ledsen: f64 }

/// gången: Meshys bakade gång (bake-gang.py i figurens mapp) eller den egna IK-gången (syskonen)
enum Gang {
    /// tid: s per cykel i provsidan (?tid), fart: kroppens fart i modellens enheter/s vid den tiden (mätt med ?fotkoll),
    /// hoft: lårens sving (?hoft), ta: tåbenens (?ta), lar: lårens ben
    Bakad { json: &'static str, tid: f64, fart: f64, hoft: f64, ta: f64, lar: [&'static str; 4] },
    /// fötterna står kvar (IK med två leder i benets plan): övre led, knä, fotled, tå; vänster bak, vänster fram, höger bak, höger fram
    Ik { ben: [[&'static str; 4]; 4], steg: f64, fart: f64 },
}

struct Spec {
    glb: &'static [u8],
    ansikte: &'static str,
    tex: Option<&'static [u8]>,
    skala: f32,
    gang: Gang,
    kontur: u32,
    /// halsens ben med sin del av vridningen; det sista nickar
    hals: &'static [(&'static str, f64)],
    /// hur långt huvudet vrids som mest (rad)
    titt: f64,
    mun_ben: Option<&'static str>,
    ogon_storlek: f64,
    mun_storlek: f32, mun_farg: &'static str, kind_farg: &'static str, tunga: &'static str, mun_id: &'static str, fransar: bool,
    /// skuggan under ögonen, om den ska vara en annan än i ansikte.json (gästerna med anpassad färg)
    skugga: Option<(&'static str, f64)>,
}

const SVANS: [&str; 8] = ["tail_01", "tail1", "tail2", "tail3", "tail4", "tail_04", "tail_05", "tail_06"];
const TAR: [&str; 4] = ["frontToe.L", "frontToe.R", "rearToe.L", "rearToe.R"];
/// hjältens bortre framben (vinkar, som "vinka" i ../../../produktion/meshy-prov/da1-dino/prov-poser)
const VINK_BEN: (&str, &str, &str) = ("frontLeg.L_01", "frontLwr.L", "frontToe.L");
/// hjältens ben när den sätter sig: bakbenens lår och hasor (riggen heter olika på vänster och höger), frambenens överarmar
const SITT_BAK: [(&str, &str); 2] = [("rearLeg.L_01", "rearHorselink.L"), ("rearLwr.R", "rearHorselink.R")];
const SITT_FRAM: [&str; 2] = ["frontLeg.L_01", "frontLeg.R_01"];

// Storlekar: hjälten 1, mamman 2,57 (Mat i trädet), syskonen 0,9 (Sanna 20/12), triceratopsen 1,35 × hjältens höjd (README).
// Triceratopsens textur är en omfärgad kopia i farg/ (pastell). Det blå syskonet är omfärgat från turkos (178°) till blått (210°) i farg/syskon-bla.jpg
// (Sanna 20/12: "make it blue instead as green blends too much with bg"; farga.py 178 32 1.7 0.08), kontur, mun och ögonskugga följer med.
const FIGURER: [Spec; 5] = [
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-mamma/mamma3-lila-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-dino/mat-i-tradet/mamma-ansikte.json"),
        // utkast 5: rena ovala prickar på ryggen i stället för Meshys flammiga (Sanna 20/12: "dots on mamas back look a bit blotchy")
        tex: Some(include_bytes!("../farg/mamma-rena-prickar.png")),
        skala: 2.57,
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-mamma/dog-walk.json"), tid: 1.3, fart: 0.42, hoft: 0.7, ta: 1.0, lar: ["clavicle.L", "clavicle.R", "rearLeg.L_01", "rearLeg.R_01"] },
        kontur: 0x5E3A86, hals: &[("neck_01", 0.25), ("neck_02", 0.22), ("neck1", 0.2), ("neck2", 0.18), ("neck_05", 0.15), ("head", 0.)], titt: 1.15,
        mun_ben: None, ogon_storlek: 1.0, mun_storlek: 1.0, mun_farg: "#4A2660", kind_farg: "#F07BB0", tunga: "#C25A8E", mun_id: "mun1", fransar: true, skugga: None },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-triceratops/triceratops3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-triceratops/ansikte.json"), tex: Some(include_bytes!("../farg/trice.jpg")),
        skala: 1.64,
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-triceratops/cat-walk.json"), tid: 1.6, fart: 0.47, hoft: 1.0, ta: 1.0, lar: ["frontUpr.L", "clavicle.R", "rearLwr.L", "rearLwr.R"] },
        kontur: 0x2C5A86, hals: &[("neck1", 0.39), ("head", 0.61)], titt: 1.15,
        mun_ben: None, ogon_storlek: 1.15, mun_storlek: 1.0, mun_farg: "#243A5A", kind_farg: "#FF6B6B", tunga: "#E0607F", mun_id: "mun2", fransar: false, skugga: Some(("#5E9FC6", 0.4)) },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-dino/dino5-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-dino/ansikte.json"), tex: Some(include_bytes!("../../../../produktion/meshy-prov/da1-dino/mat-i-tradet/media/dino-tex-krita.png")),
        skala: 0.75,   // utkast 5: minst i familjen (Sanna 20/12: "pink dino should be smaller")
        gang: Gang::Bakad { json: include_str!("../../../../produktion/meshy-prov/da1-dino/meshy-gang/dog-walk.json"), tid: 1.3, fart: 0.8 * 0.85 / 1.3, hoft: 1.0, ta: 1.0, lar: ["", "", "", ""] },
        kontur: 0xB23A62, hals: &[("neck1", 0.4), ("head", 0.6)], titt: 1.15,
        mun_ben: None, ogon_storlek: 1.0, mun_storlek: 0.46, mun_farg: "#7A2440", kind_farg: "#FF6E87", tunga: "#E0607F", mun_id: "mun4", fransar: false, skugga: None },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-syskon-bla/syskon-bla3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-syskon-bla/ansikte.json"), tex: Some(include_bytes!("../farg/syskon-bla.jpg")),
        skala: 1.0,
        gang: Gang::Ik { ben: [["rearLwr.L", "rearLeg.L_03", "rearFoot.L", "rearToe.L"], ["frontUpr.L", "frontLwr.L", "frontHorselink.L", "frontToe.L"],
            ["rearLwr.R", "rearLeg.R_03", "rearFoot.R", "rearToe.R"], ["frontUpr.R", "frontLwr.R", "frontHorselink.R", "frontToe.R"]], steg: 0.55, fart: 0.5 },
        kontur: 0x2A4874, hals: &[("neck_01", 0.2), ("neck1", 0.35), ("neck2", 0.45)], titt: 1.15,
        mun_ben: Some("neck2"), ogon_storlek: 0.8, mun_storlek: 0.75, mun_farg: "#1F2840", kind_farg: "rgba(240,130,150,0.45)", tunga: "#E07A8E", mun_id: "mun5", fransar: false, skugga: Some(("#5883AE", 0.45)) },
    Spec { glb: include_bytes!("../../../../produktion/meshy-prov/da1-syskon-gul/syskon-gul3-rigg.glb"), ansikte: include_str!("../../../../produktion/meshy-prov/da1-syskon-gul/ansikte.json"), tex: None,
        skala: 0.9,
        gang: Gang::Ik { ben: [["rearLwr.L", "rearHorselink.L", "rearFoot.L", "rearToe.L"], ["frontUpr.L", "frontLeg.L_02", "frontHorselink.L", "frontToe.L"],
            ["rearLwr.R", "rearHorselink.R", "rearFoot.R", "rearToe.R"], ["frontUpr.R", "frontLeg.R_02", "frontHorselink.R", "frontToe.R"]], steg: 0.55, fart: 0.5 },
        kontur: 0xB5651D, hals: &[("neck_01", 0.4), ("neck1", 0.6)], titt: 1.15,
        mun_ben: Some("neck1"), ogon_storlek: 0.85, mun_storlek: 0.75, mun_farg: "#5A2E1A", kind_farg: "rgba(245,120,80,0.5)", tunga: "#D9734E", mun_id: "mun6", fransar: false, skugga: None },
];

/// sakerna i 3D (Sculta, ../../../../produktion/sculta/da1-trad och da1-sten): glb, delen (tom = alla), plats på marken (x, z),
/// vridning kring y, skala, konturfärg, och från när den syns (stenarna ritas av kritan, rad 27 och 30)
struct Sak { glb: &'static [u8], del: &'static str, x: f32, z: f32, vrid: f32, skala: f32, kontur: u32, fran: f64 }
const SAKER: [Sak; 5] = [
    // trädet är kottepalmen som mamman äter ur (rad 06c): kronans underkant 3,1 m, i höjd med mammans huvud
    Sak { glb: include_bytes!("../modeller/trad.glb"), del: "", x: 5.4, z: 5.6, vrid: 0.4, skala: 0.75, kontur: 0x1F5A4A, fran: f64::NEG_INFINITY },
    // stenarna syns när kritans teckning fylls i; den stora med långsidan längs z, så att dinon ryms på den
    Sak { glb: include_bytes!("../modeller/sten.glb"), del: "sten_liten", x: STEN_LITEN.0, z: STEN_LITEN.1, vrid: 0.3, skala: 1.0, kontur: 0x6C5A8C, fran: FYLL_LITEN[0] },
    Sak { glb: include_bytes!("../modeller/sten.glb"), del: "sten_stor", x: STEN_STOR.0, z: STEN_STOR.1, vrid: 1.77, skala: 1.0, kontur: 0x6C5A8C, fran: FYLL_STOR[0] },
    // utkast 5: två träd till åt vänster, bakom familjens väg in (Sanna 20/12: "add more trees to the left")
    Sak { glb: include_bytes!("../modeller/trad.glb"), del: "", x: 8.2, z: -6.6, vrid: 1.3, skala: 0.68, kontur: 0x1F5A4A, fran: f64::NEG_INFINITY },
    Sak { glb: include_bytes!("../modeller/trad.glb"), del: "", x: 11.0, z: -9.6, vrid: 2.4, skala: 0.82, kontur: 0x1F5A4A, fran: f64::NEG_INFINITY },
];

/// STALL: kottepalmen flyttas så här långt åt höger (m), ur bergets väg
const TRAD_FLYTT: f32 = 1.4;
/// sakens z (trädet flyttat med STALL)
fn sak_z(sak: &Sak) -> f32 { sak.z + if sak.del.is_empty() && pa("STALL") { TRAD_FLYTT } else { 0. } }

/// en färg blandad en bit mot papperet (konturen ska inte bli för mörk mot den mjuka ängen)
fn ljusare(c: u32, k: f32) -> Rgb {
    // TUSCH (scenprov.rs): konturen blir en mörk, varm tusch ur sakens egen färg i stället för en ljusare kant
    if tusch() { let f = |v: u32, p: f32| ((v & 255) as f32 * 0.3 + p * 0.7).round() as u32; return Rgb::hex((f(c >> 16, 46.) << 16) | (f(c >> 8, 34.) << 8) | f(c, 28.)); }
    let f = |v: u32, p: f32| ((v & 255) as f32 * (1. - k) + p * k).round() as u32;
    Rgb::hex((f(c >> 16, 246.) << 16) | (f(c >> 8, 239.) << 8) | f(c, 228.))
}

/// en väg på marken: (tid, plats). Mellan två olika platser går figuren (fart upp och ner 0,4 s i början och slutet),
/// mellan två lika står den
struct Vag { k: Vec<(f64, Vec3)>, v: Vec<(f64, f64)> }
impl Vag {
    fn ny(k: &[(f64, f32, f32)]) -> Self { Vag { k: k.iter().map(|&(t, x, z)| (t, vec3(x, 0., z))).collect(), v: vec![] } }
    /// vändningar på stället: (tid, riktning)
    fn vand(mut self, v: &[(f64, f64)]) -> Self { self.v = v.to_vec(); self }
    /// var i sträckan 0–1 (trapetsfart med ramper på 0,4 s)
    fn andel(a: f64, b: f64, t: f64) -> f64 {
        let (l, u) = (b - a, kl((t - a) / (b - a)));
        let k = (0.4 / l).min(0.45);
        let n = 2. * k * (1. - k);
        if u < k { u * u / n } else if u > 1. - k { 1. - (1. - u) * (1. - u) / n } else { (u - k / 2.) / (1. - k) }
    }
    fn pos(&self, t: f64) -> Vec3 {
        for w in self.k.windows(2) {
            let ((a, p), (b, q)) = (w[0], w[1]);
            if t < b { return if t <= a { p } else { p + (q - p) * Self::andel(a, b, t) as f32 }; }
        }
        self.k.last().unwrap().1
    }
    /// gången sträcka (m)
    fn dist(&self, t: f64) -> f64 {
        let mut s = 0.;
        for w in self.k.windows(2) {
            let ((a, p), (b, q)) = (w[0], w[1]);
            let l = (q - p).length() as f64;
            if t >= b { s += l; } else { if t > a { s += l * Self::andel(a, b, t); } break; }
        }
        s
    }
    /// hur mycket gången syns
    fn gar(&self, t: f64) -> f64 {
        for w in self.k.windows(2) {
            let ((a, p), (b, q)) = (w[0], w[1]);
            if t >= a && t < b && (q - p).length() > 1e-3 { return mjuk((t - a) / 0.4) * (1. - mjuk((t - (b - 0.4)) / 0.4)); }
        }
        0.
    }
    /// figurens riktning: mot den senaste sträckan den gått, vänder sig 0,7 s i början av varje sträcka
    fn vrid(&self, t: f64, y0: f64) -> f64 {
        let mut ev: Vec<(f64, f64)> = self.k.windows(2).filter_map(|w| { let d = w[1].1 - w[0].1; (d.length() > 1e-3).then(|| (w[0].0, (d.x as f64).atan2(d.z as f64))) }).collect();
        ev.extend(self.v.iter().copied());
        ev.sort_by(|a, b| a.0.total_cmp(&b.0));
        let mut y = y0;
        for (a, mal) in ev { if t < a { break; } y += vinkel_runt(mal - y) * mjuk((t - a) / 0.7); }
        y
    }
}

/// figurens handling i en bildruta (manus 2): vart den tittar, halsen, hopp, svans, vinkning, ansiktet
#[derive(Default, Clone, Copy)]
struct Hand {
    /// 0–1: huvudet vänt mot mal (kameran om mal saknas)
    titt: f64,
    mal: Option<Vec3>,
    nick: f64,
    /// nosen och halsen uppåt (rad)
    upp: f64,
    lut: f64,
    /// hopp: höjd över marken (m)
    hopp: f64,
    /// svansens svep (långsamt) och viftning (snabb)
    svans: f64,
    vifta: f64,
    vink: f64,
    glad: f64,
    mun: f64,
    stor: f64,
    ledsen: f64,
    /// skakar på huvudet (rad)
    skak: f64,
    /// huk: benen böjs och kroppen sänks (m), fötterna kvar i marken (skuttens förberedelse och landning)
    huk: f64,
}

struct Figur {
    spec: &'static Spec,
    rot: NodeId,
    ben: HashMap<String, NodeId>,
    ans: Ansikte,
    y0: f32,
    vag: Vag,
    /// riktningen innan den gått något (rad kring y; 0 = åt +z, åt höger i bild)
    yaw0: f64,
    /// huvudets plats i vila i förhållande till roten på marken (i figurens riktning 0)
    huvud: Vec3,
    /// bakad gång: spåren (ben, bildrutor, vikt) och sträckan per cykel (m)
    spar: Vec<(NodeId, Vec<Quat>, f32)>,
    per_cykel: f64,
    /// IK-gång: benen (övre, knä, fotled) med fas, stegtid och fart (för lyftet)
    ik: Vec<([NodeId; 3], f64)>,
    steg: f64,
    fart: f64,
    /// huden på CPU:n (var 5:e punkt): läge, leder, vikter; lederna och deras inversa bindmatriser (som prov-poser).
    /// Kroppen sätts på marken med sin lägsta hudpunkt, kontaktskuggorna läggs där huden når marken, och ansiktet döljs bakom huvudet
    hud: Vec<(Vec3, [u16; 4], [f32; 4])>,
    leder: Vec<NodeId>,
    ibm: Vec<Mat4>,
    /// Meshys kattsömn (Cat-Sleep, bakad med baka-handling.py) för hjälten: ihoprullad på marken, andas i en loop på 1,6 s
    sov: Vec<(NodeId, Vec<Quat>)>,
}

/// figurens hud i världen (var 5:e punkt)
fn huden(sc: &Scene, f: &Figur) -> Vec<Vec3> {
    let m: Vec<Mat4> = f.leder.iter().zip(&f.ibm).map(|(j, b)| sc.world_matrix(*j) * *b).collect();
    f.hud.iter().map(|(p, j, w)| (0..4).map(|k| m[j[k] as usize].transform_point3(*p) * w[k]).fold(Vec3::ZERO, |a, b| a + b)).collect()
}

/// en vy: kameran vänd mot mal med zoom k (1 = grundvyn, fov 30), dit den åker under t0–t1 (t1 = t0: klipp)
struct Vy { t0: f64, t1: f64, mal: Vec3, k: f64 }

/// en stens yta som höjdkarta i världen (4 cm rutor ur stenens egna hörn, varje ruta den högsta inom 8 cm):
/// stenen bär figurerna, ingen hudpunkt hamnar under ytan (granskningen 20/12: dinon sjönk in i den stora stenen)
struct Hojd { x0: f32, z0: f32, nx: usize, nz: usize, h: Vec<f32>, fran: f64 }
const RUTA: f32 = 0.04;
impl Hojd {
    fn ny(pts: &[Vec3], fran: f64) -> Self {
        let lo = pts.iter().fold(Vec3::splat(f32::INFINITY), |a, p| a.min(*p)) - Vec3::splat(3. * RUTA);
        let hi = pts.iter().fold(Vec3::splat(f32::NEG_INFINITY), |a, p| a.max(*p)) + Vec3::splat(3. * RUTA);
        let (nx, nz) = (((hi.x - lo.x) / RUTA) as usize + 1, ((hi.z - lo.z) / RUTA) as usize + 1);
        let mut h = vec![0f32; nx * nz];
        for p in pts { let k = ((p.z - lo.z) / RUTA) as usize * nx + ((p.x - lo.x) / RUTA) as usize; h[k] = h[k].max(p.y); }
        let g = (0..nx * nz).map(|k| {
            let (i, j) = ((k % nx) as i64, (k / nx) as i64);
            let mut m = 0f32;
            for dj in -2..=2i64 { for di in -2..=2i64 {
                let (a, b) = (i + di, j + dj);
                if a >= 0 && b >= 0 && (a as usize) < nx && (b as usize) < nz { m = m.max(h[b as usize * nx + a as usize]); }
            } }
            m
        }).collect();
        Hojd { x0: lo.x, z0: lo.z, nx, nz, h: g, fran }
    }
    fn vid(&self, x: f32, z: f32) -> f32 {
        let (i, j) = ((x - self.x0) / RUTA, (z - self.z0) / RUTA);
        if i < 0. || j < 0. || i as usize >= self.nx || j as usize >= self.nz { 0. } else { self.h[j as usize * self.nx + i as usize] }
    }
}

pub struct Prov {
    farg: Scene,
    mask: Scene,
    smask: Scene,
    /// TRAD (utseendeprovet): trädets egen ljusmask
    tmask: Option<Scene>,
    id: Scene,
    figurer: Vec<Figur>,
    renderer: Renderer,
    /// spökskeletten för konturskalen: (figurens rot, spökets rot, figurens offset, spökets offset, antal noder, skala)
    skal: Vec<(NodeId, NodeId, u32, u32, u32, f32)>,
    /// ID-bilden utan kantutjämning: blandade kantpixlar hamnade annars i en annan figurs ton
    renderer_id: Renderer,
    /// sakernas noder (mesh och skal) som syns först från en viss tid
    dolda: Vec<(NodeId, f64)>,
    /// ormbunkarna: nod, vindens fas och plats (x, z)
    ormar: Vec<(NodeId, f64, f32, f32)>,
    /// bärbusken (lager.rs), i bild till rad 10
    buske: Option<NodeId>,
    /// kritans teckningar av stenarna (rad 27 och 30), i bild när kritan ritar
    sten_rit: Vec<StenRit>,
    /// mammas och syskonens fotspår (rad 33–41) i ängens bild: x, y, rx, ry, stort
    spar: Vec<(f64, f64, f64, f64, bool)>,
    /// fotspårsmärkets kontur (rad 36), i märkets egna px (536 × 602, som i utkast 3)
    spar_drag: Vec<kr::Drag>,
    spar_ruta: [f64; 4],
    vyer: Vec<Vy>,
    /// stenarnas ytor (bär figurerna)
    stenyta: Vec<Hojd>,
    /// filmbiten som renderas (FRAN/TILL i miljön, s)
    fran: f64,
    till: f64,
    /// ängens bild i media/ (BAKGRUND i miljön för att prova andra)
    bakgrund: String,
    /// kameravinklarna ur fusklappen, kamerans höjd per rad (Sanna 20/12: "Keep all four"); ANGLAR=0 stänger av dem för jämförelse
    anglar: bool,
    /// trollsländan i 3D (troll3d.rs); None med TROLL2D=1
    troll3d: Option<Troll3d>,
}

/// en sten som kritan ritar: dragen och rutan (kr::mat), konturen i bild (för fyllmasken), mitt och radie
struct StenRit { drag: Vec<kr::Drag>, ruta: [f64; 4], skal: Vec<[f64; 2]>, mitt: [f64; 2], radie: f64, tider: kr::Tider, fyll: [f64; 2] }

/// konvexa höljet (Mat i trädet)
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

/// figurens röda ton i ID-bilden (9 band; 0 och 8 = bakgrunden, som blir vit)
fn id_ton(i: usize) -> f32 { (i as f32 + 1.5) / 9. }

/// grundvyns riktning genom en bildpunkt i ängens bild
fn bas_riktning(px: f64, py: f64) -> Vec3 {
    let f0 = (Vec3::from(KAM_MAL) - Vec3::from(KAM_POS)).normalize();
    let r0 = f0.cross(Vec3::Y).normalize();
    let u0 = r0.cross(f0);
    let h = (KAM_FOV / 2.).to_radians().tan() as f32;
    let w = h * WIDTH as f32 / HEIGHT as f32;
    f0 + r0 * ((px as f32 - 960.) / 960. * w) + u0 * ((540. - py as f32) / 540. * h)
}
/// en punkt långt bort i grundvyns bildpunkt (px, py)
fn bas_punkt(px: f64, py: f64) -> Vec3 { Vec3::from(KAM_POS) + bas_riktning(px, py).normalize() * 60. }

/// vägarna (manus 2, rad för rad). Raderna längs z: ‑13 vänster utanför bild … +13 höger; x är djupet (0 = främre raden)
fn vagar() -> [Vag; 5] {
    // FORSLAG=1 (punkt 8): triceratopsen 0,6 m åt vänster, så att trädets stam inte växer ur huvudet vid 160 s
    let tri_flytt = if std::env::var_os("FORSLAG").is_some() { -0.6 } else { 0. };
    // STALL (utseendeprovet): mamman stannar längre åt höger, så att huvudet inte står på vattenfallet; kottepalmen flyttas lika mycket
    let (mz, mz2) = if pa("STALL") { (2.3, 2.9 + TRAD_FLYTT) } else { (0.5, 2.9) };
    // KANT: hjälten går in tidigare och är helt i bild vid 14 s
    let (d0, d1) = if pa("KANT") { ((3.5, -10.), 12.5) } else { ((5.0, -13.), 16.0) };
    let mut v = [
        // mamman leder familjen över ängen, tar några tunga steg (06b), går till kottepalmen, går vidare mot berget (08)
        // manus 3: in under titeln (utom bild), stannar i 03; till kottepalmen i 06; går vidare mot berget i 08
        // manus 4: utom bild till vänster tills bladen öppnar sig (Sanna 20/12: mammas huvud syntes i kanten i introt), går in under titeln
        Vag::ny(&[(6.0, 4.0, -18.0), (19.6, 3.8, mz), (r("06") + 0.1, 3.8, mz), (r("06") + 2.4, 3.6, mz2), (r("08") + 0.3, 3.6, mz2), (r("08") + 11.5, 3.9, 17.), (r("10") - 0.05, 3.9, 17.), (r("10"), 3.9, 60.)]),
        // triceratopsen: utom bild tills rad 17, gömd bakom ormbunkarna; kliver ut (19), går fram till dinon och puffar (25–26),
        // följer med till ängens kant (37)
        Vag::ny(&[(0.0, 6.0, -40.), (r("17") - 0.05, 6.0, -40.), (r("17"), GOM.0, GOM.1), (r("19") + 0.0, GOM.0, GOM.1), (r("19") + 2.0, TRI_FRAM.0, TRI_FRAM.1 + tri_flytt),
            (r("25") + 1.8, TRI_FRAM.0, TRI_FRAM.1 + tri_flytt), (r("25") + 4.8, TRI_PUFF.0, TRI_PUFF.1), (r("37") + 0.2, TRI_PUFF.0, TRI_PUFF.1), (r("37") + 3.4, TRI_KANT.0, TRI_KANT.1)])
            .vand(&[(r("17") + 0.02, -PI / 2.), (r("26") + 3.6, -2.1)]),
        // dinon sist i familjen, stannar (z −4,4: kameran stannar i målningen, granskningen 20/12); skuttar efter trollsländan (08). Akt 2: går mot berget (15), upp på den lilla stenen och ner (28–29),
        // upp på den stora (32), ner och längs fotspåren (37), in på stigen (41)
        // manus 3: sist i raden (03b), på väg till mamma i 06b men stannar av trollsländan (07), skuttar efter den (08)
        Vag::ny(&[(d0.0 + 5.5, 0.0, d0.1), (d1 + 5.5, 0.0, -4.4), (r("06b") + 1.0, 0.0, -4.4), (r("06b") + 3.0, 0.0, -3.8), (r("08") + 0.7, 0.0, -3.8), (r("08") + 1.25, 0.0, -3.5), (r("08") + 1.55, 0.0, -3.5), (r("08") + 2.1, 0.0, -3.2), (r("10") + 0.5, 0.0, -3.2),
            (r("15") + 0.1, 0.0, -3.2), (r("15") + 3.2, H_PLATS.0, H_PLATS.1),
            (r("28") + 0.5, H_PLATS.0, H_PLATS.1), (r("28") + 1.9, STEN_LITEN.0, STEN_LITEN.1), (r("29") + 0.2, STEN_LITEN.0, STEN_LITEN.1), (r("29") + 1.3, H_PLATS.0, H_PLATS.1),
            (r("32") + 0.3, H_PLATS.0, H_PLATS.1), (r("32") + 2.4, STEN_STOR.0, STEN_STOR.1), (r("37") + 0.3, STEN_STOR.0, STEN_STOR.1), (r("37") + 5.2, H_KANT.0, H_KANT.1),
            (r("41") + 0.2, H_KANT.0, H_KANT.1), (r("41") + 1.6, H_STIG.0, H_STIG.1)])
            .vand(&[(r("10") + 0.2, -2.3), (r("25") + 0.3, -PI / 2.), (r("29") + 1.4, -1.1), (r("32") + 2.5, 0.6), (r("41") + 3.6, -0.7)]),
        // det blå syskonet, går med mamman (08)
        Vag::ny(&[(10.0, 0.8, -11.5), (21.0, 0.8, -1.0), (r("06b") + 0.8, 0.8, -1.0), (r("06b") + 2.8, 1.5, 1.6), (r("08") + 0.7, 1.5, 1.6), (r("08") + 11.5, 1.6, 11.), (r("10") - 0.05, 1.6, 11.), (r("10"), 1.6, 60.)]),
        // det gula syskonet
        Vag::ny(&[(10.0, 1.6, -10.), (21.0, 1.6, -2.8), (r("06b") + 0.95, 1.6, -2.8), (r("06b") + 3.0, 2.3, 0.4), (r("08") + 0.5, 2.3, 0.4), (r("08") + 11.5, 2.4, 10.), (r("10") - 0.05, 2.4, 10.), (r("10"), 2.4, 60.)]),
    ];
    till_busken(&mut v);
    v
}

impl Prov {
    pub fn new() -> Self {
        let mut farg = Scene::new();
        let mut skal = vec![];
        let mut skal_far: Vec<(NodeId, NodeId, u32, u32, u32, f32)> = vec![];
        let mut figurer = vec![];
        let mut meshar = vec![];
        for (spec, vag) in FIGURER.iter().zip(vagar()) {
            let model = Model::from_gltf(spec.glb).expect("glb");
            let fore: Vec<NodeId> = farg.nodes().map(|(id, _)| id).collect();
            let inst = model.add_to(&mut farg, None);
            let b = model.bounds();
            let y0 = -b.min.y * spec.skala;
            farg[inst.root].scale = Vec3::splat(spec.skala);
            farg[inst.root].rotation = Quat::IDENTITY;
            farg[inst.root].position = vec3(0., y0, 0.);
            let mid = farg.nodes().filter(|(id, _)| !fore.contains(id))
                .find(|(_, n)| matches!(&n.object, Object::Mesh(m) if m.skin.is_some())).map(|(id, _)| id).expect("riggad mesh");
            meshar.push(mid);
            let (geo, map, skin) = { let m = farg[mid].mesh_mut().unwrap(); (m.geometry.clone(), m.material.map.clone(), m.skin.clone()) };
            let sw = geo.skin.as_ref().expect("hudvikter");
            let hud: Vec<(Vec3, [u16; 4], [f32; 4])> = (0..geo.positions.len()).step_by(5).map(|i| (geo.positions[i], sw.joints[i], sw.weights[i])).collect();
            let sk = skin.expect("skelett");
            let (leder, ibm) = (sk.joints.clone(), sk.inverse_bind_matrices.to_vec());
            { let m = farg[mid].mesh_mut().unwrap();
                // MAMMAROSA (förslag, utseendeprovet): mamman en aning varmare och rosare lila
                let mut mat = Material::unlit(if spec.mun_id == "mun1" && std::env::var_os("MAMMAROSA").is_some() { Rgb(vec3(1.0, 0.9, 0.94)) } else { Rgb::WHITE });
                // KORN (utseendeprovet): samma svaga kritkorn som hjältens textur på mamman och syskonen (korn-textur.py)
                let korn: Option<&[u8]> = if pa("KORN") { match spec.mun_id { "mun1" => Some(include_bytes!("../farg/korn-mamma.jpg")),
                    "mun5" => Some(include_bytes!("../farg/korn-bla.jpg")), "mun6" => Some(include_bytes!("../farg/korn-gul.jpg")), _ => None } } else { None };
                // lager 1 och 2 (Sanna 20/12: "All three, faint", "make it rather subtle"): färgskiftet och prickarna i skuggan bakade i
                // texturen (farg/fargskift.py), ljusare rygg, mörkare och varmare buk med svaga prickar; SKIFT=0 stänger av
                let skift: Option<&[u8]> = if !std::env::var("SKIFT").is_ok_and(|v| v == "0") { match spec.mun_id { "mun1" if akv_dino() => Some(include_bytes!("../farg/mamma-akv.png")), "mun1" => Some(include_bytes!("../farg/mamma-skift.png")),
                    "mun2" => Some(include_bytes!("../farg/trice-skift.jpg")), "mun4" if akv_dino() => Some(include_bytes!("../farg/dino-akv.png")), "mun4" => Some(include_bytes!("../farg/dino-skift.png")),
                    "mun5" if akv_dino() => Some(include_bytes!("../farg/bla-akv.png")), "mun6" if akv_dino() => Some(include_bytes!("../farg/gul-akv.png")),
                    "mun5" => Some(include_bytes!("../farg/bla-skift.jpg")), "mun6" => Some(include_bytes!("../farg/gul-skift.jpg")), _ => None } } else { None };
                mat.map = korn.or(skift).or(spec.tex).and_then(|t| Texture::decode(t).ok()).map(std::sync::Arc::new).or(map); m.material = mat; m.cast_shadow = false; }
            // konturskalet sitter på en egen kopia av figuren (ett spökskelett), se konturdjup
            let spok = model.add_to(&mut farg, None);
            let smid = NodeId(mid.0 - inst.offset + spok.offset);
            for i in 0..spok.len { let g = NodeId(spok.offset + i); if matches!(farg[g].object, Object::Mesh(_)) { skal.push(g); if g != smid { farg[g].visible = false; } } }
            { let m = farg[smid].mesh_mut().unwrap(); m.geometry = std::sync::Arc::new(skal_tjock(&geo, KONTUR_TJOCK / spec.skala));
              m.material = Material::unlit(ljusare(spec.kontur, 0.22)).side(Side::Back); m.cast_shadow = false; m.receive_shadow = false;
              // AKVDINO: hjälten får en tunn mörkbrun tuschlinje som trädens (#4A3628), inte en ljusare kant i egen färg
              if akv_dino() && spec.mun_id != "mun2" { m.geometry = std::sync::Arc::new(skal_tjock(&geo, scen_tal("AKV_LINJE").first().copied().unwrap_or(1.0) as f32 * KONTUR_TJOCK / spec.skala)); m.material = Material::unlit(Rgb::hex(0x4A3628)).side(Side::Back); } }
            skal_far.push((inst.root, spok.root, inst.offset, spok.offset, spok.len, spec.skala));

            let mut namn: Vec<String> = spec.hals.iter().map(|(n, _)| n.to_string()).collect();
            namn.extend(["head", "chest", VINK_BEN.0, VINK_BEN.1].iter().chain(SITT_BAK.iter().flat_map(|(a, b)| [a, b])).chain(SITT_FRAM.iter()).chain(SVANS.iter()).chain(TAR.iter()).map(|s| s.to_string()));
            if let Some(m) = spec.mun_ben { namn.push(m.to_string()); }
            let ben: HashMap<String, NodeId> = namn.into_iter().filter_map(|n| inst.find(&farg, &n).map(|id| (n, id))).collect();

            let a: Value = serde_json::from_str(spec.ansikte).expect("ansikte.json");
            let las = |k: &str| -> Vec<Punkt> { a[k].as_array().map(|v| v.iter().filter_map(|p| Some(Punkt {
                ben: { let n = p["ben"].as_str()?; inst.find(&farg, n).or_else(|| inst.find(&farg, &n.replace("LegR_", "Leg.R_").replace("LegL_", "Leg.L_")))? },
                p: v3(&p["p"]), n: v3(&p["n"]), r: p["r"].as_f64().unwrap_or(1.) })).collect()).unwrap_or_default() };
            let huvud = ben["head"];
            let mut mun: Vec<Vec3> = a["mun"].as_array().unwrap().iter().map(v3).collect();
            // syskonens mun är exporterad i halsbenets rum (huden där följer halsen): räkna om den till huvudets rum
            if let Some(&mb) = spec.mun_ben.and_then(|n| ben.get(n)) {
                let m = farg.world_matrix(huvud).inverse() * farg.world_matrix(mb);
                for p in mun.iter_mut() { *p = m.transform_point3(*p); }
            }
            let mut nos = las("nos");
            if spec.mun_id == "mun4" && nos.len() == 2 { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -0.03 } else { 0.03 }, 0., 0.); } }
            // mammans näsborrar sitter en cm isär och flöt ihop till en fläck framifrån: lite isär
            if spec.mun_id == "mun1" && nos.len() == 2 { let c = (nos[0].p + nos[1].p) * 0.5; for (i, n) in nos.iter_mut().enumerate() { n.p = c + vec3(if i == 0 { -0.02 } else { 0.02 }, 0.004, 0.); } }
            let mut ogon = las("ogon");
            // triceratopsens ögon lite mer åt sidorna och lite lägre (Sanna 20/12); ansikte.json i ../da1-triceratops är orörd
            if spec.mun_id == "mun2" && ogon.len() == 2 {
                let c = (ogon[0].p.x + ogon[1].p.x) * 0.5;
                for o in ogon.iter_mut() { let sd = (o.p.x - c).signum(); o.p.x = c + sd * ((o.p.x - c).abs() + 0.022); o.p.y -= 0.024; o.n = vec3(o.n.x * 1.3, o.n.y * 0.8, o.n.z).normalize(); }
            }
            let ans = Ansikte { ogon, nos, kinder: las("kinder"), mun, huvud,
                s: a["skala"].as_f64().unwrap() / 1.9 * spec.skala as f64,
                mun_storlek: spec.mun_storlek, mun_farg: if akv_dino() && spec.mun_id != "mun2" { AKV_TUSCH } else { spec.mun_farg }, kind_farg: spec.kind_farg, tunga: spec.tunga, mun_id: spec.mun_id, fransar: spec.fransar,
                skugga: spec.skugga.map(|(f, o)| (f.to_string(), o)).unwrap_or((a["ogonskugga"]["farg"].as_str().unwrap_or(spec.mun_farg).to_string(), a["ogonskugga"]["opacitet"].as_f64().unwrap_or(0.22))),
                // ögats storlek ur ansikte.json om den finns där (mammans 0,85, Sanna 20/12: "moms eye look too large"; samma fil som Mat i trädet läser)
                ogon_storlek: spec.ogon_storlek * a["ogon_storlek"].as_f64().unwrap_or(1.), mun_tjock: a["muntjock"].as_f64().unwrap_or(1.) };
            let huvud_pos = farg.world_matrix(huvud).w_axis.truncate();

            let (mut spar, mut ik, mut per_cykel, mut steg, mut fart) = (vec![], vec![], 1., 0.55, 0.5);
            match &spec.gang {
                Gang::Bakad { json, tid, fart: f, hoft, ta, lar } => {
                    let g: Value = serde_json::from_str(json).expect("gång");
                    let q = |v: &Value| Quat::from_xyzw(v[0].as_f64().unwrap() as f32, v[1].as_f64().unwrap() as f32, v[2].as_f64().unwrap() as f32, v[3].as_f64().unwrap() as f32);
                    for (k, v) in g["ben"].as_object().unwrap() {
                        if k == "root_y" || k == "head" { continue; }
                        let Some(id) = inst.find(&farg, k) else { continue };
                        let w = if k.starts_with("tail") { 0.5 } else if lar.contains(&k.as_str()) { *hoft } else if k.contains("Toe") { *ta } else { 1. };
                        spar.push((id, v.as_array().unwrap().iter().map(q).collect(), w as f32));
                    }
                    per_cykel = f * tid * spec.skala as f64;
                }
                Gang::Ik { ben: bb, steg: s, fart: f } => {
                    for (i, kedja) in bb.iter().enumerate() {
                        let ids: Vec<NodeId> = kedja[..3].iter().filter_map(|n| inst.find(&farg, n)).collect();
                        if ids.len() == 3 { ik.push(([ids[0], ids[1], ids[2]], i as f64 * 0.25)); }
                    }
                    steg = *s; fart = f * spec.skala as f64;
                }
            }
            // sover liggande som i Meshys Cat-Sleep (Sanna 21/12: "i like laying down", valde kattsömnen); samma skelett som dinon
            let sov = if figurer.len() == DINO {
                let g: Value = serde_json::from_str(include_str!("../../../../produktion/meshy-prov/da1-dino/meshy-gang/cat-sleep.json")).expect("sov");
                let q = |v: &Value| Quat::from_xyzw(v[0].as_f64().unwrap() as f32, v[1].as_f64().unwrap() as f32, v[2].as_f64().unwrap() as f32, v[3].as_f64().unwrap() as f32);
                g["ben"].as_object().unwrap().iter().filter(|(k, _)| k.as_str() != "root_y")
                    .filter_map(|(k, v)| Some((inst.find(&farg, k)?, v.as_array().unwrap().iter().map(q).collect()))).collect()
            } else { vec![] };
            figurer.push(Figur { spec, rot: inst.root, ben, ans, y0, vag, yaw0: 0., huvud: huvud_pos, spar, per_cykel, ik, steg, fart, hud, leder, ibm, sov });
        }
        // sakerna: varje mesh olyst i sin egen färg × kritkornet, ett konturskal som barn (samma form, vidgad, baksidan)
        let mut saker = vec![];
        let mut trad_noder = vec![];
        let mut dolda = vec![];
        let mut stenyta = vec![];
        let mut sten_nod: Vec<(NodeId, kr::Tider, [f64; 2])> = vec![];
        let korn = std::sync::Arc::new(Texture::decode(include_bytes!("../modeller/kritkorn.png")).expect("kritkorn"));
        // stammarna: kritkornet plus mörkare kritdrag (Sanna 20/12: "add a bit more texture to tree trunks")
        let bark = std::sync::Arc::new(Texture::decode(include_bytes!("../modeller/bark.png")).expect("bark"));
        // kronorna: Flows kritlöv (farg/flow-lov-original.jpg), bara ljusheten och svagt
        let lov = std::sync::Arc::new(Texture::decode(include_bytes!("../modeller/lov.png")).expect("lov"));
        for sak in &SAKER {
            // TUSCH_MALAD (Sanna 20/12: "make new trees and not use 3d trees"): träden kommer ur de målade lagren
            if (malad() || akvarell()) && sak.del.is_empty() { continue; }
            let model = Model::from_gltf(sak.glb).expect("sak glb");
            let inst = model.add_to(&mut farg, None);
            farg[inst.root].position = vec3(sak.x, 0., sak_z(sak));
            farg[inst.root].rotation = Quat::from_rotation_y(sak.vrid);
            farg[inst.root].scale = Vec3::splat(sak.skala);
            let behall = if sak.del.is_empty() { None } else { inst.find(&farg, sak.del) };
            let fran = sak.fran;
            for i in 0..inst.len {
                let g = NodeId(inst.offset + i);
                let Some(m) = farg[g].mesh_mut() else { continue };
                if behall.is_some() && behall != Some(g) { farg[g].visible = false; continue; }
                let (geo, c) = (m.geometry.clone(), m.material.color);
                let c = if std::env::var_os("FORSLAG").is_some() && sak.del.is_empty() && c.0.y > c.0.x { Rgb(c.0.lerp(vec3(0.36, 0.72, 0.42), 0.4)) } else { c };
                // TRAD (utseendeprovet): kronan mot plattans gröna, stammen ljusare och varmare
                let c = if pa("TRAD") && sak.del.is_empty() { if c.0.y > c.0.x { Rgb(c.0.lerp(vec3(0.55, 0.80, 0.62), 0.5)) } else { Rgb(c.0.lerp(vec3(0.80, 0.62, 0.44), 0.45)) } } else { c };
                let stam = sak.del.is_empty() && c.0.x > c.0.y;
                let mut mat = Material::unlit(c); mat.map = Some(if stam { bark.clone() } else if sak.del.is_empty() { lov.clone() } else { korn.clone() }); m.material = mat; m.cast_shadow = false;
                saker.push(g);
                if sak.del.is_empty() { trad_noder.push(g); }
                if sak.del.starts_with("sten") { let w = farg.world_matrix(g); stenyta.push(Hojd::ny(&geo.positions.iter().map(|v| w.transform_point3(*v)).collect::<Vec<_>>(), fran)); }
                if sak.del == "sten_liten" { sten_nod.push((g, KR_LITEN, FYLL_LITEN)); }
                if sak.del == "sten_stor" { sten_nod.push((g, KR_STOR, FYLL_STOR)); }
                // stammen får en brun kontur, inte kronans gröna (Sanna 20/12: "more premium and not so jagged")
                let kontur = if stam { 0x6B4A32 } else { sak.kontur };
                let mut sk = Node::mesh(skal_tjock(&geo, if tusch() { 0.016 } else { 0.03 } / sak.skala), Material::unlit(ljusare(kontur, 0.22)).side(Side::Back));
                if let Some(x) = sk.mesh_mut() { x.cast_shadow = false; x.receive_shadow = false; }
                let s_ = farg.add_to(g, sk);
                skal.push(s_);
                if fran.is_finite() { dolda.push((g, fran)); dolda.push((s_, fran)); }
            }
        }
        let troll3d = (!troll2d()).then(|| Troll3d::ny(&mut farg, &korn, &mut skal));
        // ormbunkarna: platta kort mot kameran (urklipp, alfagräns 0,5), ett band bakom dinorna och små grupper vid kanterna,
        // aldrig framför den främre raden. Fyra varianter (../../../../produktion/sculta/da1-krita/ormbunkar.py)
        let bilder: [(&[u8], &[u8]); 4] = [
            (include_bytes!("../modeller/ormbunke-1.png"), include_bytes!("../modeller/ormbunke-1-vit.png")),
            (include_bytes!("../modeller/ormbunke-2.png"), include_bytes!("../modeller/ormbunke-2-vit.png")),
            (include_bytes!("../modeller/ormbunke-3.png"), include_bytes!("../modeller/ormbunke-3-vit.png")),
            (include_bytes!("../modeller/ormbunke-4.png"), include_bytes!("../modeller/ormbunke-4-vit.png")),
        ];
        // FORSLAG=1: förslagen ur granskningen 20/12 (punkt 7–8), inte godkända: korten med foten tonad in i marken (gras-mjuk.py)
        // och olika höjd, ljusare trädkrona, triceratopsen ur stammens linje. Standardfilmen är oförändrad
        let forslag = std::env::var_os("FORSLAG").is_some();
        let mjuka: [&[u8]; 4] = [include_bytes!("../modeller/ormbunke-1-mjuk.png"), include_bytes!("../modeller/ormbunke-2-mjuk.png"),
            include_bytes!("../modeller/ormbunke-3-mjuk.png"), include_bytes!("../modeller/ormbunke-4-mjuk.png")];
        let bilder: Vec<(&[u8], &[u8])> = bilder.iter().zip(mjuka).map(|(&(a, b), m)| (if forslag { m } else { a }, b)).collect();
        let tex: Vec<(std::sync::Arc<Texture>, std::sync::Arc<Texture>)> = bilder.iter().map(|(a, b)| (std::sync::Arc::new(Texture::decode(a).expect("ormbunke")), std::sync::Arc::new(Texture::decode(b).expect("ormbunke vit")))).collect();
        let mut fro = 7u32;
        let mut slump = || { fro = fro.wrapping_mul(1664525).wrapping_add(1013904223); (fro >> 8) as f32 / 16777216. };
        let mut platser: Vec<(f32, f32, f32, usize)> = vec![];
        // akt 2: en vägg av höga ormbunkar bakom dinon (x 2,2–3,1), två rader, med stigen mot vattenfallet (z 0,9–3,3) öppen.
        // Högst bakom triceratopsen (den når inte över), lägst bakom stenarna (dinon ser över från den stora stenen). Gömstället
        // ligger bakom väggen till höger (x 4,9)
        let mut z = -6.8f32;
        while z < 8.4 {
            for rad in 0..2 {
                let x = if rad == 0 { 2.2 + slump() * 0.3 } else { 2.75 + slump() * 0.35 };
                let zk = z + rad as f32 * 0.42 + slump() * 0.2;
                let hh = if zk > 3.3 { 2.0 + slump() * 0.25 } else if zk > -3.2 { 1.32 + slump() * 0.18 } else { 1.5 + slump() * 0.25 };
                if zk + 0.36 * hh > 0.9 && zk - 0.36 * hh < 3.3 { continue; }
                let hh = if forslag { hh * (0.8 + 0.4 * slump()) } else { hh };
                platser.push((x, zk, hh, (slump() * 4.) as usize % 4));
            }
            z += 0.72 + slump() * 0.3;
        }
        // inga ormbunkskort, bara gräset i ängens bild (Sanna 20/12: "dont use the grass tufts anymore please"); ORMAR=1 tar tillbaka dem
        if !std::env::var("ORMAR").is_ok_and(|v| v == "1") { platser.clear(); }
        // bakifrån och fram, så att korten ritas i rätt ordning
        platser.sort_by(|a, b| b.0.total_cmp(&a.0));
        let mut ormar = vec![];
        for (k, (x, z, h, v)) in platser.into_iter().enumerate() {
            let geo = Geometry::plane(h * 0.8, h).translate(0., h / 2., 0.);
            let mut mat = Material::unlit(Rgb::WHITE).transparent().side(Side::Double); mat.map = Some(tex[v].0.clone()); mat.depth_write = true;
            let mut n = Node::mesh(geo, mat);
            if let Some(m) = n.mesh_mut() { m.cast_shadow = false; m.receive_shadow = false; }
            n.position = vec3(x, 0., z);
            n.rotation = Quat::from_rotation_y(-std::f32::consts::FRAC_PI_2);
            let id = farg.add(n);
            ormar.push((id, k as f64 * 1.37, v, x, z));
            dolda.push((id, r("10")));
        }
        let buske = if malad() || akvarell() { None } else { buske_3d(&mut farg) };   // TUSCH_MALAD: målad buske (malad_kort)
        let scen_orm = scen_ormbunkar(&mut farg);   // scenprov.rs
        let mut malade = malad_kort(&mut farg);   // scenprov.rs
        malade.extend(akv_kort(&mut farg));   // scenprov.rs, AKVARELL
        let mut mask = farg.clone();
        let mut id = farg.clone();
        // sakmasken: sakerna vita och lysta av en sol uppe till vänster bakom (som solen i bilden), figurerna vita och olysta;
        // den går genom samma #toon som figurernas ljusmask (Sanna 20/12: "more 2d look for tree")
        let mut smask = farg.clone();
        for &s_ in &skal { smask[s_].visible = false; }
        for &m in &meshar { if let Some(x) = smask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); } }
        for &m in &saker { if let Some(x) = smask[m].mesh_mut() { x.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); } }
        smask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-2.4, 2.6, -2.2))));
        smask.add(Node::light(Light::ambient(Rgb::WHITE, 0.3)));
        // TRAD: trädets ljus i en egen mask med teal skuggsida (toon_teal); stenarna kvar i sakmasken
        let tmask = pa("TRAD").then(|| {
            let mut tm = smask.clone();
            for &m in saker.iter().filter(|m| !trad_noder.contains(m)) { if let Some(x) = tm[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); } }
            for &m in &trad_noder { if let Some(x) = smask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); } }
            tm
        });
        for &s in &skal { mask[s].visible = false; id[s].visible = false; }
        for &m in &meshar { if let Some(x) = mask[m].mesh_mut() { x.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); } }
        mask.add(Node::light(Light::directional(Rgb::WHITE, 2.4, vec3(-3.2, 2.6, -1.5))));
        mask.add(Node::light(Light::ambient(Rgb::WHITE, 0.45)));
        for (i, &m) in meshar.iter().enumerate() { if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(((id_ton(i) * 255.).round() as u32) << 16)); } }
        for &m in &saker { if let Some(x) = mask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); } }
        for &m in &saker { if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(0)); } }
        if let Some(tr) = &troll3d { tr.masker(&mut mask, &mut smask, &mut id); }
        // ormbunkarna: vita i maskerna (platt målade, inget ljus), svarta i ID-bilden (skymmer ansikten bakom sig); formen ur alfan
        for &(o, _, v, _, _) in &ormar {
            let vit = |c: Rgb| { let mut m = Material::unlit(c).transparent().side(Side::Double); m.map = Some(tex[v].1.clone()); m.depth_write = true; m };
            if let Some(x) = mask[o].mesh_mut() { x.material = vit(Rgb::WHITE); }
            if let Some(x) = smask[o].mesh_mut() { x.material = vit(Rgb::WHITE); }
            if let Some(x) = id[o].mesh_mut() { x.material = vit(Rgb::hex(0)); }
        }
        buske_masker(&buske, &mut mask, &mut smask, &mut id);
        for (m, vit) in &malade {
            let v = |c: Rgb| { let mut x = Material::unlit(c).transparent().side(Side::Double); x.map = Some(vit.clone()); x.depth_write = true; x };
            if let Some(x) = mask[*m].mesh_mut() { x.material = v(Rgb::WHITE); }
            if let Some(x) = smask[*m].mesh_mut() { x.material = v(Rgb::WHITE); }
            if let Some(x) = id[*m].mesh_mut() { x.material = v(Rgb::hex(0)); }
        }
        for &m in &scen_orm {
            if let Some(x) = mask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE).side(Side::Double); }
            if let Some(x) = smask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE).side(Side::Double); }
            if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(0)).side(Side::Double); }
        }
        let ormar = ormar.into_iter().map(|(o, f, _, x, z)| (o, f, x, z)).collect();
        let tid = |k: &str| std::env::var(k).ok().and_then(|v| v.parse::<f64>().ok());
        let mut p = Prov { farg, mask, smask, tmask, id, figurer, skal: skal_far, renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear),
            renderer_id: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).antialias(false), dolda, ormar, buske: buske.map(|b| b.rot), vyer: vec![], stenyta, sten_rit: vec![], spar: vec![], spar_drag: vec![], spar_ruta: [0.; 4],
            fran: tid("FRAN").unwrap_or(0.), till: tid("TILL").unwrap_or(SCENLANGD), bakgrund: std::env::var("BAKGRUND").unwrap_or(PLATTA.into()),
            anglar: std::env::var("ANGLAR").map_or(true, |v| v != "0"), troll3d };
        // gräset är målat i bakgrunden (gras-1, Sanna 20/12: "can we create a bg with high grass built in to it", "Use 1");
        // 3D-ormbunkarna är bara väggen i akt 2, där gräset ska vara för högt för dinon
        p.vyer = p.vyer();
        // kritans teckningar av stenarna: konturen (konvexa höljet av stenen i bild) när kritan ritar; kameran står still till fyllningen är klar
        for (g, tider, fyll) in sten_nod {
            if scen().is_some() { continue; }   // scenprov.rs: inga kritstenar i provbilderna
            let cam = p.kamera(tider.rit[0]).0;
            let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
            let w = p.farg.world_matrix(g);
            let geo = p.farg[g].mesh_mut().map(|m| m.geometry.clone()).expect("sten");
            let hull = holje(geo.positions.iter().map(|q| pr(w.transform_point3(*q))).collect());
            // börja uppe till höger (kritan kommer därifrån)
            let i0 = (0..hull.len()).max_by(|&i, &j| (hull[i][0] - hull[i][1]).total_cmp(&(hull[j][0] - hull[j][1]))).unwrap();
            let ring: Vec<[f64; 2]> = (0..hull.len()).map(|k| hull[(i0 + k) % hull.len()]).collect();
            let mut dd = format!("M{:.1} {:.1}", ring[0][0], ring[0][1]);
            for q in &ring[1..] { dd += &format!(" L{:.1} {:.1}", q[0], q[1]); }
            dd += "Z";
            let (drag, ruta) = kr::mat(&[dd]);
            let mitt = [(ruta[0] + ruta[2]) / 2., (ruta[1] + ruta[3]) / 2.];
            let radie = (ruta[2] - ruta[0]).hypot(ruta[3] - ruta[1]) / 2.;
            p.sten_rit.push(StenRit { drag, ruta, skal: hull, mitt, radie, tider, fyll });
        }
        // fotspårsmärket: kritan ritar en ellips (KONTUR.spar i utkast 3)
        {
            let (cx, cy, a, b, k) = (268., 332., 227., 253., 0.5523);
            let d = format!("M{cx} {} C{} {} {} {} {} {cy} C{} {} {} {} {cx} {} C{} {} {} {} {} {cy} C{} {} {} {} {cx} {}",
                cy - b, cx + k * a, cy - b, cx + a, cy - k * b, cx + a, cx + a, cy + k * b, cx + k * a, cy + b, cy + b,
                cx - k * a, cy + b, cx - a, cy + k * b, cx - a, cx - a, cy - k * b, cx - k * a, cy - b, cy - b);
            let (m, r_) = kr::mat(&[d]);
            p.spar_drag = m; p.spar_ruta = r_;
        }
        // fotspåren i ängens bild (grundvyns px): närmast på marken från stigens mynning (x 1–7,4), sedan längs den målade stigen mot vattenfallet
        let bas = Camera::perspective(KAM_FOV as f32).position(Vec3::from(KAM_POS)).look_at(Vec3::from(KAM_MAL)).clip(0.05, 120.);
        let mut x = 1.0f32;
        let mut stor = true;
        // SPAR (utseendeprovet): spåren går i par på bäckens högra kant, inte tvärs över vattnet (som stegpinnar vid 250 s)
        // den målade stigen i grundvyns px, från mynningen på ängen upp till dammen. gras-2: sandstigen (mätt i plattan 20/12)
        let stig: &[(f64, f64)] = if platta2() {
            &[(1068., 855.), (1052., 820.), (1042., 795.), (1050., 770.), (1080., 750.), (1112., 730.), (1136., 710.), (1152., 690.), (1150., 645.)]
        } else { &[(1085., 875.), (1110., 840.), (1150., 800.), (1185., 760.), (1205., 720.), (1218., 680.), (1228., 650.), (1232., 636.)] };
        let topp = stig[stig.len() - 1].1;
        // mynningen på marken (djup x, sida z): där spåren på 3D-marken möter den målade stigen
        let (xm, zm) = if platta2() {
            let mut b = (9f32, 1f32, f64::MAX);
            for i in 0..1200 { for j in 0..300 {
                let (x, z) = (4. + i as f32 * 0.01, j as f32 * 0.01);
                if let Some(q) = bas.project(vec3(x, 0., z), WIDTH as f32, HEIGHT as f32) {
                    let e = (q.x as f64 - stig[0].0).hypot(q.y as f64 - stig[0].1);
                    if e < b.2 { b = (x, z, e); }
                }
            } }
            (b.0, b.1)
        } else { (7.4, 1.25) };
        // gras-2: spåren går på sandstigen; gras-1: på bäckens högra kant (0,42 m)
        let bank = if platta2() { 0. } else { 0.42 };
        let spar_par = pa("SPAR") || platta2();
        let kant = 0f32;
        if spar_par {
            // SPAR (utseendeprovet): mammas spår på bäckens högra kant, vänster och höger fot om vartannat, aldrig på vattnet.
            // Steget växer med avståndet så att spåren aldrig ligger tätare än 2,2 spårhöjder i bild (annars en stege)
            let mut x = 1.0f64;
            let mut sida = 1.;
            while x < 60. {
                let d = x + 12.2;
                let (cx, cy) = if x < xm as f64 {
                    let z = 2.1 + (zm as f64 - 2.1) * (x - 1.) / (xm as f64 - 1.) + bank;
                    match bas.project(vec3(x as f32, 0., z as f32), WIDTH as f32, HEIGHT as f32) { Some(b) => (b.x as f64, b.y as f64), None => { x += 0.9; continue; } }
                } else {
                    let py = 622. + 2.42 * 2015. / d;
                    if py < topp { break; }
                    let px = stig.windows(2).find(|w| py <= w[0].1 && py >= w[1].1).map(|w| w[0].0 + (w[1].0 - w[0].0) * (py - w[0].1) / (w[1].1 - w[0].1)).unwrap_or(stig[0].0);
                    (px + bank * 2015. / d, py)
                };
                let rx = 0.16 * 2015. / d;
                let ry = (rx * 2.42 / d).max(0.38 * rx);
                p.spar.push((cx + sida * 0.13 * 2015. / d, cy, rx, ry, true));
                sida = -sida;
                x += (2.2 * ry * d * d / 4876.).max(0.75);
            }
        }
        while x < 7.4 && !spar_par {
            let z = 2.1 + (1.25 - 2.1) * (x - 1.) / 6.4 + kant + if spar_par { if stor { 0.13 } else { -0.13 } } else if stor { 0.2 } else { -0.22 };
            let q = vec3(x, 0., z);
            let d = (q - Vec3::from(KAM_POS)).length() as f64;
            if let Some(b) = bas.project(q, WIDTH as f32, HEIGHT as f32) {
                let rx = if stor { 0.3 } else { 0.15 } * 2015. / d;
                p.spar.push((b.x as f64, b.y as f64, rx, rx * 2.42 / d, stor));
            }
            x += if stor { 0.55 } else { 0.4 };
            stor = !stor;
        }
        let mut x = 8.2f64;
        while x < 60. && !spar_par {
            let d = x + 12.2;
            let py = 622. + 2.42 * 2015. / d;
            if py < topp { break; }
            let px = stig.windows(2).find(|w| py <= w[0].1 && py >= w[1].1).map(|w| w[0].0 + (w[1].0 - w[0].0) * (py - w[0].1) / (w[1].1 - w[0].1)).unwrap_or(stig[0].0);
            let rx = if stor { 0.3 } else { 0.15 } * 2015. / d;
            p.spar.push((px + (kant as f64 + if stor { 1. } else { -1. } * if spar_par { 0.12 } else { 0.25 }) * 2015. / d, py, rx, rx * 2.42 / d, stor));
            x += if stor { 0.55 } else { 0.4 } * (1. + (x - 8.) / 15.);
            stor = !stor;
        }
        // SKANNA=1: hela filmen (FRAN–TILL) 6 bilder/s, varje figur med huvudet i bild: hur mycket ansiktet vänds mot kameran
        // (Ansikte::fram), för att hitta alla stunder där ett ansikte vänds bort (granskningen 20/12)
        if std::env::var_os("SKANNA").is_some() {
            let stenar: Vec<(&str, f64, Vec<Vec3>)> = SAKER.iter().filter(|s| s.del.starts_with("sten")).map(|sak| {
                let mut sc = p.farg.clone();
                let inst = Model::from_gltf(sak.glb).expect("sten").add_to(&mut sc, None);
                sc[inst.root].position = vec3(sak.x, 0., sak.z);
                sc[inst.root].rotation = Quat::from_rotation_y(sak.vrid);
                let g = inst.find(&sc, sak.del).expect("stenens del");
                let m = sc.world_matrix(g);
                let pos = sc[g].mesh_mut().unwrap().geometry.positions.clone();
                (sak.del, sak.fran, pos.iter().map(|v| m.transform_point3(*v)).collect())
            }).collect();
            let mut t = p.fran;
            while t < p.till {
                let mut f = p.farg.clone();
                p.posera(&mut f, t);
                let (cam, _) = p.kamera(t);
                for (i, fi) in p.figurer.iter().enumerate() {
                    let Some(q) = cam.project(f.world_matrix(fi.ans.huvud).w_axis.truncate(), WIDTH as f32, HEIGHT as f32) else { continue };
                    if q.x < 0. || q.x > 1920. || q.y < 0. || q.y > 1080. { continue; }
                    eprintln!("t={t:.2} figur {i}");
                    eprintln!("fram={:.2}", fi.ans.fram(&f, &cam));
                }
                // och hur djupt någon figur går in i en sten: hudpunkter under stenens yta (stenens egna hörn inom 6 cm i sidled), i cm
                for (i, fi) in p.figurer.iter().enumerate() {
                    for (namn, fran, sh) in &stenar {
                        if t < *fran { continue; }
                        let djup = huden(&f, fi).iter().map(|pt| sh.iter().filter(|v| (v.x - pt.x).hypot(v.z - pt.z) < 0.06).map(|v| v.y - pt.y).fold(0f32, f32::max)).fold(0f32, f32::max);
                        if djup > 0.01 { eprintln!("t={t:.2} figur {i} i {namn} {:.0} cm", djup * 100.); }
                    }
                }
                t += 1. / 6.;
            }
            std::process::exit(0);
        }
        p
    }

    /// kroppens vridning i bild: vägens, men vänd mot kameran när figuren står still
    fn visad_yaw(&self, i: usize, tp: f64) -> f64 {
        let f = &self.figurer[i];
        let (pos, yaw) = (f.vag.pos(tp), f.vag.vrid(tp, f.yaw0));
        // scenprov.rs, SCEN_MOT=v (Sanna 20/12: "simplify motion of characters and focus them to the viewer mostly"): figurerna står
        // still, kroppen vänds mot kameran så att den står högst v rad från rakt mot oss (åt det håll den redan tittade), blicken på oss
        let mot_oss = scen_tal("SCEN_MOT").first().copied().filter(|_| scen().is_some());
        // filmen (Sanna 20/12: "Yes, in the film"): när figuren står still vrids kroppen mot oss, högst 0,7 rad från rakt mot
        // kameran; medan den går följer kroppen vägen (annars glider fötterna åt sidan). Blicken följer manus som förut
        let k = ((KAM_POS[0] - pos.x) as f64).atan2((KAM_POS[2] - pos.z) as f64);
        // (Sanna 20/12: "not like straight facing but that faces are visable mostly"): trekvart, 0,45–v rad från rakt mot oss,
        // åt den sida figuren redan vette
        let mot_k = |v: f64| { let d = vinkel_runt(yaw - k); k + d.signum() * d.abs().clamp(0.45, v) };
        // dinon visar aldrig ryggen (Sanna 21/12: "dinos head is often turned away from camera"): vägen räknas runt kameran och
        // speglas till framsidan (bort från oss blir mot oss), så att den vrider sig genom framsidan och aldrig runt ryggen. Speglingen
        // är kontinuerlig (rakt bort och rakt mot oss möts i 0), så den hoppar aldrig. I vila högst 0,8 rad från kameran
        if i == DINO && mot_oss.is_none() {
            let d = vinkel_runt(yaw - k);
            let dv = if d.abs() > PI / 2. { d.signum() * (PI - d.abs()) } else { d };
            let dr = dv.clamp(-0.8, 0.8);
            return k + dr + (dv - dr) * f.vag.gar(tp);
        }
        match mot_oss { Some(v) => mot_k(v), None => yaw + vinkel_runt(mot_k(0.8) - yaw) * (1. - f.vag.gar(tp)) }
    }

    /// figur i:s huvud vid tiden t, ur vägen (utan pose): för kamerans vyer och blickar
    fn huvud(&self, i: usize, t: f64) -> Vec3 {
        let f = &self.figurer[i];
        let y = f.vag.vrid(t, f.yaw0) as f32;
        f.vag.pos(t) + Quat::from_rotation_y(y) * f.huvud + vec3(0., if i == DINO { lyft(t) as f32 } else { 0. }, 0.)
    }

    /// kamerans vyer, rad för rad (manus 2)
    fn vyer(&self) -> Vec<Vy> {
        let h = |i: usize, t: f64| self.huvud(i, t);
        let bas = |px: f64, py: f64| bas_punkt(px, py);
        let vy = |t0: f64, t1: f64, mal: Vec3, k: f64| Vy { t0, t1, mal, k };
        let mitt = |a: Vec3, b: Vec3| (a + b) * 0.5;
        // NARA (utseendeprovet): något närmare på familjen och mötet med triceratopsen
        let nk = if pa("NARA") { 1.25 } else { 1. };
        let trad_dz = if pa("STALL") { TRAD_FLYTT } else { 0. };
        vec![
            // manus 3, 01: närbild på vattenfallet, drar ut till hela dalen; 02: lite upp för titeln
            // manus 4: först himlen, solen och molnen; tippar ner till dalen medan kameran sjunker, sedan in mot vattenfallet
            vy(0., 0., bas(560., 80.), 2.2),
            vy(0.4, 6.4, bas(1100., 520.), 1.0),
            vy(5.6, 9.4, bas(1160., 540.), 1.2),
            vy(r("02") - 1.0, r("02") + 1.5, bas(960., 300.), 1.6),
            // 03: kranen ner till familjen; 03b: helbild på raden
            // manus 4: först mamma och hennes långa hals (Sanna 20/12: "camera should first be focused on mamma and her hals"), sedan familjen i 03b
            vy(r("03"), r("03") + 1.8, h(MAMMA, r("03") + 2.0) + vec3(0., -0.9, 0.), 1.6),
            vy(r("03") + 1.8, r("03") + 4.0, h(MAMMA, r("03b")) + vec3(0., -0.9, 0.), 1.75),
            vy(r("03b"), r("03b") + 1.0, mitt(h(MAMMA, r("03b") + 1.), h(DINO, r("03b") + 1.)) + vec3(0., -0.4, 0.), 1.15),
            // 04: dinons höjd, halvnära
            vy(r("04"), r("04"), h(DINO, r("04")) + vec3(0., -0.1, 0.3), 2.2),
            // 05: låg vinkel, alla äter
            vy(r("05"), r("05"), mitt(h(MAMMA, r("05")), h(DINO, r("05"))) + vec3(0., -0.4, 0.), 1.15),
            // 06: kranen upp längs mammas hals till trädkronan
            vy(r("06"), r("06"), h(MAMMA, r("06") + 2.4) + vec3(0., -1.4, 0.), 1.5),
            vy(r("06") + 2.0, r("06") + 4.2, h(MAMMA, r("06") + 4.0) + vec3(0., 0.1, 0.), 1.6),
            // 06b–06c: helbild, mamma ropar och barnen kommer
            vy(r("06b"), r("06b"), mitt(h(MAMMA, r("06b") + 3.), h(DINO, r("06b") + 3.)) + vec3(0., -0.4, 0.), 1.1),
            // 07: trollsländan framför dinons nos
            vy(r("07"), r("07"), h(DINO, r("07")) + vec3(0., 0.0, 0.35), 2.4),
            // 08: följer dinon, familjen går iväg i bakgrunden till höger
            vy(r("08"), r("08") + 1.2, h(DINO, r("08") + 2.) + vec3(0., 0.2, 1.0), 1.6),
            // 09: trollsländan flyger mot himlen
            vy(r("09"), r("09") + 2.6, h(DINO, r("09")) + vec3(0., 0.9, 1.0), 1.5),
            // ---- akt 2 ----
            // 10: klipp, dinon vänder sig om mot ormbunkarna; glider in till halvnära
            vy(r("10"), r("10"), h(DINO, r("10") + 1.0) + vec3(0., -0.2, 0.9), 1.45),
            vy(r("10") + 0.3, r("10") + 2.9, h(DINO, r("10") + 1.5) + vec3(0., -0.1, 0.35), 2.2),
            // 12: över ormbunkstopparna till vattenfallet
            vy(r("12"), r("12") + 2.8, bas(1228., 500.), 2.3),
            // 13: tillbaka till dinon; 13b: plats för kritan uppe till höger
            vy(r("13"), r("13"), h(DINO, r("13")) + vec3(0., -0.1, 0.45), 2.2),
            vy(r("13b") + 0.4, r("13b") + 2.2, h(DINO, r("13b")) + vec3(0., 0.35, 1.3), 1.6),
            // 14: kameran lyfter mot himlen medan kartan tonas in (kartan ur utkast 3 läggs på i bygg-utkast4.sh)
            vy(r("14"), r("14") + 0.9, bas(1100., 260.), 1.4),
            // 15: dinon går mot berget och stannar
            vy(r("15"), r("15"), h(DINO, r("15") + 1.6) + vec3(0., -0.15, 0.3), 1.45),
            vy(r("15") + 0.4, r("15") + 3.3, h(DINO, r("15") + 3.3) + vec3(0., 0.05, 0.25), 1.9),
            // 16: närbild, gräset är för högt
            vy(r("16"), r("16"), h(DINO, r("16")) + vec3(0., 0.3, 0.2), 2.4),
            // 17: ljuden till höger
            vy(r("17"), r("17"), h(DINO, r("17")) + vec3(0., 0.2, 1.3), 1.6),
            // 18: hornen över ormbunkstopparna
            vy(r("18"), r("18"), h(TRI, r("18") + 1.) + vec3(0., 0.55, 0.), 2.0),
            // 19: triceratopsen kliver ut
            vy(r("19"), r("19"), mitt(h(DINO, r("19")), h(TRI, r("19") + 2.2)), 1.1 * nk),
            // 20–21: närbild på triceratopsens huvud
            vy(r("20"), r("20"), h(TRI, r("20")) + vec3(0., 0.3, 0.), 2.8),
            // 22: båda äter
            vy(r("22"), r("22"), mitt(h(DINO, r("22")), h(TRI, r("22"))) + vec3(0., -0.35, 0.), 1.2 * nk),
            // 23: triceratopsen sträcker sig; 24: sänker huvudet
            vy(r("23"), r("23"), h(TRI, r("23")) + vec3(0., 0.45, 0.), 2.05),
            vy(r("24"), r("24"), mitt(h(DINO, r("24")), h(TRI, r("24"))) + vec3(0., -0.2, 0.), 1.2 * nk),
            // 25: närbild, dinon blir ledsen
            vy(r("25"), r("25"), h(DINO, r("25") + 1.5) + vec3(0., -0.15, 0.), 2.8),
            // 26: triceratopsen tröstar
            vy(r("26"), r("26"), mitt(h(DINO, r("26")), h(TRI, r("26"))) + vec3(0., -0.1, 0.), 1.7),
            // 27: kritan ritar den lilla stenen (kameran stilla tills stenen är ifylld)
            vy(r("27"), r("27"), (h(DINO, r("27")) + vec3(STEN_LITEN.0, 0.3, STEN_LITEN.1)) * 0.5 + vec3(0., 0.2, 0.), 1.5),
            // 28: upp på stenen; 29: tvåbild med triceratopsen
            vy(r("28"), r("28"), h(DINO, r("28") + 2.0) + vec3(0., -0.1, 0.6), 1.7),
            vy(r("29"), r("29"), mitt(h(DINO, r("29") + 1.5), h(TRI, r("29"))) + vec3(0., -0.1, 0.), 1.3),
            // 30: den stora stenen (stilla)
            vy(r("30"), r("30"), mitt(h(DINO, r("30")), vec3(STEN_STOR.0, 0.5, STEN_STOR.1)) + vec3(0., 0.2, 0.), 1.35),
            // 31: tack; 32: kliver upp och sträcker på halsen över gräset
            vy(r("31"), r("31"), h(DINO, r("31")) + vec3(0., 0., 0.3), 2.0),
            vy(r("32"), r("32"), vec3(STEN_STOR.0, 0.9, STEN_STOR.1 + 1.2), 1.4),
            vy(r("32") + 3.0, r("32") + 5.0, h(DINO, r("32") + 5.0) + vec3(0., 0.1, 0.4), 2.0),
            // 33–35: utsikten, fotspåren, följer dem till vattenfallet
            vy(r("33"), r("33") + 2.2, bas(1150., 830.), 1.45),
            vy(r("35"), r("35") + 3.6, bas(1228., 540.), 2.1),
            // 36: kritan ritar fotspåret i luften (stilla)
            vy(r("36"), r("36"), mitt(h(DINO, r("36")), h(TRI, r("36"))) + vec3(0., 0.4, 0.), 1.2),
            // 37: ner från stenen och längs fotspåren
            vy(r("37"), r("37"), vec3(0.4, 0.8, -0.8), 1.05),
            vy(r("37") + 0.8, r("37") + 5.2, mitt(h(DINO, r("37") + 5.2), h(TRI, r("37") + 5.2)) + vec3(0., -0.1, 0.), 1.35),
            // 38–39: triceratopsen vid ängens kant; 40: hej då
            vy(r("38"), r("38"), h(TRI, r("38") + 1.) + vec3(0., 0.1, -0.3), 1.9),
            vy(r("40"), r("40"), mitt(h(DINO, r("40")), h(TRI, r("40"))) + vec3(0., -0.1, 0.), 1.3),
            // 41: dinon går in på stigen och ropar; sist närmare för kritringen
            vy(r("41"), r("41") + 1.6, h(DINO, r("41") + 1.6) + vec3(0., 0.2, 0.2), 1.6),
            vy(r("41") + 5.2, r("41") + 6.8, h(DINO, r("41") + 7.0), 2.1),
        ]
    }

    /// kamerans plats vid t: KAM_POS, men i fusklappens vinklar (godkända 20/12; ANGLAR=0 stänger av) byts höjden
    /// på klippet in i raden och tillbaka på klippet ut; rad 32 stiger med dinon upp på stenen
    fn kam_pos(&self, t: f64) -> Vec3 {
        let c = Vec3::from(KAM_POS);
        if let Some((_, y, _, _, z)) = scen_kam() { return vec3(c.x, y, z); }   // scenprov.rs
        if !self.anglar { return c; }
        let steg = |a: f64, b: f64| if t >= a && t < b { 1. } else { 0. };
        // LAG = hur mycket lägre i de låga vinklarna (m). Helt nere (1,5–1,8 m) svävar figurerna i den målade ormbunksraden
        // och berget syns mer i stället för mindre: målningen ligger som oändligt långt bort (prov 20/12)
        let lag = std::env::var("LAG").ok().and_then(|v| v.parse::<f64>().ok()).unwrap_or(0.7);
        // rad 15–16 (dinons höjd) provades och togs bort: lägre kamera visar mer av berget över ormbunkarna, tvärtom mot repliken
        // manus 3: introt stiger till flygbild och sjunker ner till familjen (03); dinons höjd (04); låg vinkel när de äter (05)
        // manus 4 (Sanna 20/12: "let camera come down from sky and move in to view"): börjar 6 m upp i himlen och sjunker till
        // flygbilden (2,6 m) medan den åker in 6 m mot dalen; sedan ner till familjen i 03 som förut
        let intro = if t < r("03b") { (2.6 + 3.4 * (1. - mjuk((t - 0.3) / 6.0))) * (1. - mjuk((t - r("03")) / 3.0)) } else { 0. };
        let inn = if lager_pa() && t < r("03") { -6. * (1. - mjuk((t - 1.0) / 8.5)) } else { 0. };
        let dy = intro - 0.75 * steg(r("04"), r("05")) - lag * steg(r("05"), r("06"))
            - lag * steg(r("19"), r("20"))               // låg vinkel: triceratopsen kliver ut
            + 0.6 * steg(r("25"), r("26"))               // hög vinkel: dinon blir ledsen
            + steg(r("32"), r("33")) * (-1.3 + 0.95 * mjuk((t - 205.0) / 1.6)); // upp med dinon
        c + vec3(inn as f32, dy as f32, 0.)
    }

    /// kameran vid t: vyerna efter varandra, varje åkning mjuk från förra läget
    fn kamera(&self, t: f64) -> (Camera, Vec3) {
        let c = self.kam_pos(t);
        // scenprov.rs: kameran rakt mot målet, utan målningens gränser
        if let Some((k, _, m, fig, _)) = scen_kam() {
            // SCEN_KAMT=t: kameran låst på figurens huvud vid den tiden, så att den står still i hela bilden (film/manus5.sh)
            let tk = scen_tal("SCEN_KAMT").first().copied().unwrap_or(t);
            let mal = fig.map_or(m, |i| self.huvud(i, tk) + m);
            if std::env::var_os("SCEN_LOGG").is_some() { for (i, f) in self.figurer.iter().enumerate() { let (p, h) = (f.vag.pos(t), self.huvud(i, t)); eprintln!("FIG {i} t {t:.1} pos {:.2} {:.2} {:.2} huvud {:.2} {:.2} {:.2}", p.x, p.y, p.z, h.x, h.y, h.z); } }
            let d = (mal - c).normalize();
            let fov = 2. * ((KAM_FOV / 2.).to_radians().tan() / k).atan().to_degrees();
            return (Camera::perspective(fov as f32).position(c).look_at(c + d * 20.).clip(0.05, 120.), d);
        }
        let (mut d, mut k) = ((self.vyer[0].mal - c).normalize(), self.vyer[0].k);
        for v in &self.vyer {
            if t < v.t0 { break; }
            // åkningar minst 2 s (Sanna 20/12: "camera movements looks a bit jagged"): 1 s-åkningarna gick upp till 40 px/bildruta
            let m = if v.t1 > v.t0 { mjuk((t - v.t0) / (v.t1 - v.t0).max(2.0)) } else { 1. };
            let nd = (v.mal - c).normalize();
            d = d.lerp(nd, m as f32).normalize();
            k = (k.ln() + (v.k.ln() - k.ln()) * m).exp();
        }
        // ANGLAR, rad 25: den höga vinkeln behöver en vidare bild, annars stoppar målningens nederkant kameran innan dinon är med
        if self.anglar && t >= r("25") && t < r("26") { k *= 0.62; }
        // 06b: marken skakar lite under mammas tunga steg
        let skak = 0.;   // manus 3: inga tunga steg (åsködlan struken)
        let d = d + vec3(0., 0.0016 * skak as f32, 0.);
        // rutan ska alltid ligga i den skarpa målningen (grundvyns px 0–1920 × 0–1080; runt den har plattan bara utsmetade kanter,
        // granskningen 20/12: sömmen syntes vid 22, 160 och 205 s). Nedåt får den gå till rad 1230: marken under målningen är
        // omgjord till en jämn gradient med målningens korn (laga-platta.py). 20 px marginal för perspektivet
        let d = {
            let f0 = (Vec3::from(KAM_MAL) - Vec3::from(KAM_POS)).normalize();
            let r0 = f0.cross(Vec3::Y).normalize();
            let u0 = r0.cross(f0);
            let h = (KAM_FOV / 2.).to_radians().tan();
            let w = h * WIDTH as f64 / HEIGHT as f64;
            let fz = d.dot(f0) as f64;
            let px = 960. + 960. * (d.dot(r0) as f64 / fz) / w;
            let py = 540. - 540. * (d.dot(u0) as f64 / fz) / h;
            // mjuk gräns (förut en hård clamp som stannade åkningen på en bildruta): de sista 80 px bromsar in exponentiellt, så att
            // rörelsen aldrig byter fart tvärt när kanten tar emot eller släpper
            let inom = |v: f64, lo: f64, hi: f64| if lo < hi {
                let w = (80.0f64).min((hi - lo) / 2.);
                let g = |x: f64| if x >= 1. { x } else { (x - 1.).exp() };
                let v = lo + w * g((v - lo) / w);
                hi - w * g((hi - v) / w)
            } else { (lo + hi) / 2. };
            let (mx, my) = (960. / k + 20., 540. / k + 20.);
            // gras-2-bred är skarp i hela plattan (grundvyns px −480–2400 × −270–1350), men vyerna är komponerade mot den gamla
            // gränsen (den styr t.ex. 100 och 250 s), så den gäller tills varje vy är omgjord. FRIKAMERA=1 provar hela plattan
            let (x0, x1, y0, y1) = if platta2() && std::env::var_os("FRIKAMERA").is_some() { (-480., 2400., -270., 1350.) } else { (0., 1920., if lager_pa() { -270. * (1. - mjuk((t - (r("03") - 1.0)) / 3.0)) } else { 0. }, MARK_SLUT) };   // introt: himmelslagret räcker högre upp
            let (qx, qy) = (inom(px, x0 + mx, x1 - mx), inom(py, y0 + my, y1 - my));
            if std::env::var_os("KAMLOGG").is_some() { eprintln!("KAM {t:.3} {px:.1} {py:.1} {qx:.1} {qy:.1} {k:.4} {:.3}", c.y); }
            bas_riktning(qx, qy).normalize()
        };
        let fov = 2. * ((KAM_FOV / 2.).to_radians().tan() / k).atan().to_degrees();
        (Camera::perspective(fov as f32).position(c).look_at(c + d * 20.).clip(0.05, 120.), d.normalize())
    }

    /// trollsländan (rad 07–09): plats i världen och om den flyger åt höger (då vänds bilden)
    fn trollslanda(&self, t: f64) -> Option<(Vec3, bool, f64)> {
        // rad 41: den surrar förbi framför dinon
        let (c, e) = (261.5, 264.6);
        if (c..e).contains(&t) {
            let h = self.huvud(DINO, c);
            let k = [(c, vec3(-0.6, 0.7, -2.2)), (c + 1.2, vec3(-0.4, 0.45, -0.3)), (c + 2.0, vec3(-0.2, 0.6, 0.9)), (e, vec3(0.6, 1.8, 2.8))];
            let mut p = k[0].1;
            for w in k.windows(2) { if t >= w[0].0 { p = w[0].1 + (w[1].1 - w[0].1) * mjuk((t - w[0].0) / (w[1].0 - w[0].0)) as f32; } }
            let gupp = vec3(0., 0.05 * (t * 3.1).sin() as f32, 0.);
            return Some((h + p + gupp, true, mjuk((t - c) / 0.3) * (1. - mjuk((t - (e - 0.5)) / 0.5))));
        }
        let (a, b) = (r("07"), r("09") + 2.9);
        if t < a || t > b { return None; }
        // x −0,4: vid sidan av nosen i bild, så att det syns luft mellan dem och dinon tittar på den i profil (+x hamnade mitt i ansiktet)
        // banan räknas i dinons kropp som den syns (visad_yaw: vänd mot kameran), +z framåt ur nosen. Förut i världen kring huvudet
        // som det stod på vägen, så när kroppen vreds mot oss hamnade trollsländan på halsen (Sanna 21/12: "through head of dino")
        // kroppens vridning utjämnad över 0,8 s: när dinon vänder sig för att skutta svänger trollsländan runt i en båge i stället för
        // att hoppa till andra sidan på en halv sekund
        let (sx, sz) = (0..9).map(|k| self.visad_yaw(DINO, t - 0.1 * k as f64)).fold((0., 0.), |(x, z), y| (x + y.sin(), z + y.cos()));
        let q = Quat::from_rotation_y(sx.atan2(sz) as f32);
        // mitt i svängen lyfts den över huvudet, så att den inte drar förbi framför ansiktet
        let over = vec3(0., 0.7 * vinkel_runt(self.visad_yaw(DINO, t) - sx.atan2(sz)).abs().min(1.).sqrt() as f32, 0.);
        let f = &self.figurer[DINO];
        let h = f.vag.pos(t) + q * f.huvud + vec3(0., lyft(t) as f32, 0.);
        let k = [(a, vec3(-0.6, 0.4, 2.4)), (a + 0.9, vec3(-0.4, 0.36, 0.85)), (r("08") + 0.1, vec3(-0.38, 0.38, 0.85)), (r("08") + 1.3, vec3(-0.5, 0.42, 1.3)),
            (r("08") + 2.5, vec3(-0.55, 0.38, 1.45)), (r("08") + 4.2, vec3(-0.5, 0.5, 1.3)), (r("08") + 6.2, vec3(-0.55, 0.42, 1.5)), (r("09") + 0.2, vec3(-0.5, 0.42, 1.35)), (b, vec3(-1.0, 3.0, 3.0))];
        let mut p = k[0].1;
        for w in k.windows(2) { if t >= w[0].0 { p = w[0].1 + (w[1].1 - w[0].1) * mjuk((t - w[0].0) / (w[1].0 - w[0].0)) as f32; } }
        let gupp = vec3(0., 0.05 * (t * 3.1).sin() as f32, 0.04 * (t * 2.3).sin() as f32);
        Some((h + q * p + over + gupp, t > r("08") + 0.1, 1. - mjuk((t - (b - 0.5)) / 0.5)))
    }

    /// vart blicken går ur en tabell (tid, punkt; None = kameran), mjukt 0,6 s mellan punkterna
    fn blick(t: f64, tab: &[(f64, Option<Vec3>)]) -> Option<Vec3> {
        let k = tab.iter().rposition(|x| x.0 <= t)?;
        let p = |o: Option<Vec3>| o.unwrap_or(Vec3::from(KAM_POS));
        let nu = p(tab[k].1);
        let fore = if k > 0 { p(tab[k - 1].1) } else { nu };
        Some(fore.lerp(nu, mjuk((t - tab[k].0) / 0.6) as f32))
    }

    /// vad figur i gör vid t (manus 2)
    fn hand(&self, i: usize, t: f64) -> Hand {
        let mut h = Hand::default();
        let fo = fonster;
        match i {
            MAMMA => {
                // 03 tittar på oss och är glad; 03b sträcker halsen upp, svansen sveper; 05 vänder sig mot dinon och svarar;
                // 06c sträcker sig upp i kottepalmen och tuggar
                // manus 3: 03–03b tittar på oss, glad; 05 äter lågt; 06 sträcker halsen upp i trädet och tuggar; 06b ropar på barnen
                h.titt = fo(t, r("03") + 0.2, r("04") - 0.3, 0.6) + 0.5 * fo(t, r("06b") + 1.6, r("07"), 0.5);
                if (r("06b")..r("06b") + 1.4).contains(&t) { h.mal = Some(self.huvud(BLA, t)); }
                h.upp = -0.3 * mamma_ater_05() * fo(t, r("05") + 0.3, r("06") - 0.2, 0.5) + 0.5 * fo(t, r("06") + 2.4, r("06b") - 0.1, 0.9) + 0.3 * fo(t, r("06b") + 0.1, r("06b") + 1.3, 0.25);
                h.glad = fo(t, r("03") + 0.5, r("04"), 0.4) + 0.7 * fo(t, r("06") + 2.6, r("06b"), 0.5) + fo(t, r("06b") + 2.0, r("07") + 1.0, 0.5);
                h.mun = mamma_ater_05() * tugg(t, r("05") + 0.6, r("06") - 0.3) + tugg(t, r("06") + 2.9, r("06b") - 0.3) + 0.55 * bump(t, r("06b") + 0.3, 1.0);
                h.svans = 0.22 * fo(t, r("06b") + 2.2, r("07") + 1.0, 0.5);
            }
            DINO => {
                // 04 ser oss, ler och vinkar först; 05 ropar, lyssnar på mamma, skuttar till; 06 stolt nick, viftar;
                // 07 trollsländan framför nosen; 08 skuttar efter den, fnissar; 09 vinkar hej då
                let tr = self.trollslanda(t).map(|x| x.0);
                // manus 3: 04 ser oss och vinkar först; 05 äter; 06b på väg till mamma; 07 trollsländan; 08 skuttar efter den; 09 vinkar hej då
                h.titt = fo(t, r("04") + 0.1, r("05") - 0.2, 0.4) + fo(t, r("07") + 0.4, r("10"), 0.4);
                h.mal = if tr.is_some() { tr } else if (r("06b")..r("07")).contains(&t) { Some(self.huvud(MAMMA, t)) } else { None };
                h.vink = fo(t, r("04") + 0.3, r("05") - 1.0, 0.5) + fo(t, r("09") + 0.1, r("09") + 2.9, 0.5);
                h.glad = fo(t, r("04") + 0.2, r("05") - 0.2, 0.3) + fo(t, r("05") + 0.5, r("06"), 0.4) + fo(t, r("08") + 0.6, r("08") + 6.0, 0.3) + fo(t, r("09"), r("10") - 0.3, 0.3);
                h.upp = -0.3 * fo(t, r("05") + 0.3 + busk_fordrojning(), r("06") - 0.2, 0.5) + 0.15 * fo(t, r("09") + 0.4, r("10") - 0.2, 0.6);
                h.mun = 0.35 * bump(t, r("04") + 0.1, 0.6) + tugg(t, r("05") + 0.6 + busk_fordrojning(), r("06") - 0.3) + 0.35 * bump(t, r("08") + 3.2, 0.8) + 0.2 * h.glad;
                h.stor = 0.2 * fo(t, r("07") + 0.3, r("08") + 0.4, 0.4);
                h.hopp = hopp(t, r("08") + 0.72, 0.18) + hopp(t, r("08") + 1.57, 0.18);
                if t >= r("10") - 0.5 {
                    // akt 2 (rad 10–42)
                    let vf = bas_punkt(1228., 560.);
                    let hh = self.huvud(DINO, t);
                    let ormb = vec3(2.6, 1.5, -0.3);
                    let tri = Some(self.huvud(TRI, t));
                    h.mal = Self::blick(t, &[(r("10"), Some(ormb)), (r("11") + 1.5, Some(vf)), (r("13b") + 0.3, Some(hh + vec3(-0.5, 1.6, 1.8))), (r("15") + 3.0, Some(ormb)),
                        (r("17") + 0.3, tri), (r("20"), None), (r("22") + 1.0, tri), (r("25"), None), (r("27") + 0.3, Some(vec3(STEN_LITEN.0, 0.3, STEN_LITEN.1))),
                        (r("28") + 1.0, None), (r("29") + 1.2, tri), (r("30") + 0.3, Some(vec3(STEN_STOR.0, 0.5, STEN_STOR.1))), (r("31"), None), (r("32") + 2.6, Some(vf)),
                        (r("36"), Some(hh + vec3(-2.0, 0.9, 1.0))), (r("37") + 0.5, tri), (r("41") + 1.0, Some(vf)), (r("41") + 4.0, None)]);
                    h.titt += 0.85 * fo(t, r("10") + 0.1, 271., 0.4);
                    h.lut += 0.25 * fo(t, r("10") + 0.8, r("11"), 0.5) + 0.2 * fo(t, 113.8, 115.3, 0.4) + 0.16 * (TAU * 2.4 * t).sin() * fo(t, 189.3, 190.9, 0.3);
                    h.upp += 0.35 * fo(t, 72.4, 73.4, 0.25) + 0.12 * fo(t, 74.4, 79.5, 0.6) + 0.2 * bump(t, 87.15, 0.6) + 0.5 * fo(t, 111.0, 113.7, 0.5)
                        + 0.4 * fo(t, 115.6, 120.3, 0.7) + 0.2 * bump(t, 117.4, 1.5) + 0.2 * fo(t, r("17") + 0.2, r("19"), 0.4) - 0.35 * fo(t, r("22") + 0.1, r("22") + 0.9, 0.3)
                        - 0.35 * fo(t, r("25") + 0.4, r("26") + 0.6, 1.6) - 0.15 * fo(t, r("26") + 0.6, r("27") + 0.5, 0.6) + 0.55 * fo(t, 206.0, r("37") - 0.2, 0.8)
                        + 0.55 * fo(t, 258.0, 259.0, 0.2) + 0.12 * fo(t, 259.3, 260.6, 0.4);
                    h.glad += fo(t, 76.6, r("12") + 0.5, 0.4) + fo(t, r("13b") + 0.2, r("14") + 0.6, 0.3) + fo(t, r("19") + 2.2, r("20") + 1., 0.4) + 0.6 * fo(t, r("22") + 0.5, r("23"), 0.4)
                        + fo(t, r("28") + 0.3, r("28") + 2.4, 0.3) + fo(t, r("31"), r("33"), 0.3) + 0.7 * fo(t, r("34"), r("36") + 1., 0.4) + fo(t, r("37"), r("38"), 0.4)
                        + fo(t, r("40"), r("41") + 0.8, 0.3) + fo(t, 260.4, 271., 0.4);
                    h.ledsen += 0.35 * fo(t, r("16") + 3.0, r("17"), 0.5) + fo(t, r("25") + 0.5, r("26") + 0.4, 1.2) + 0.5 * fo(t, r("26") + 0.4, r("27") + 2., 0.5) + 0.4 * fo(t, r("29"), r("30") + 0.5, 0.3);
                    h.mun += 0.6 * fo(t, 72.61, 73.35, 0.12) + 0.35 * bump(t, 87.29, 0.5) + 0.3 * bump(t, 114.03, 0.6) + tugg(t, r("22") + 0.8, r("22") + 4.8) + 0.3 * bump(t, 189.57, 0.5)
                        + 0.4 * bump(t, 202.33, 0.7) + 0.6 * fo(t, 258.11, 258.9, 0.12) + 0.35 * bump(t, 267.77, 0.7) + 0.2 * kl(h.glad) * fo(t, r("10"), 271., 0.1);
                    h.stor += 0.2 * fo(t, r("18") + 0.2, r("19") + 2., 0.4) + 0.15 * fo(t, r("27") + 0.4, r("28"), 0.4) + 0.15 * fo(t, r("30") + 0.3, r("31"), 0.4) + 0.2 * fo(t, r("33"), r("34") + 1., 0.4);
                    h.hopp += hopp(t, 76.51, 0.12) + hopp(t, 111.83, 0.1) + hopp(t, 112.63, 0.1) + hopp(t, 202.3, 0.16) + hopp(t, 217.9, 0.08) + hopp(t, 262.11, 0.16);
                    h.vink += fo(t, r("40") + 0.1, r("40") + 2.8, 0.5);
                    h.vifta += 0.22 * fo(t, 260.8, 264.0, 0.4) + 0.15 * fo(t, r("34"), r("35"), 0.3);
                    h.nick += 0.15 * bump(t, 87.0, 0.5) + 0.15 * bump(t, 89.6, 0.5);
                }
            }
            TRI => {
                // 17 gömd, tuggar med huvudet nere; 18 hornen över bladen, vickar; 19 kliver ut, hej; 20–21 hornen; 22 äter; 23 sträcker sig,
                // skakar på huvudet; 25–26 går fram och puffar; 29 fnissar; 37 följer med; 38–39 nosar och äter; 40 hej då
                let dino = Some(self.huvud(DINO, t));
                h.mal = Self::blick(t, &[(r("17"), None), (r("19") + 2.0, None), (r("22") + 0.2, dino), (r("23"), None), (r("25") + 1.6, dino), (r("27") + 0.3, Some(vec3(STEN_LITEN.0, 0.3, STEN_LITEN.1))),
                    (r("28") + 0.5, dino), (r("30") + 0.3, Some(vec3(STEN_STOR.0, 0.5, STEN_STOR.1))), (r("31"), dino), (r("37") + 0.3, None), (r("38") + 0.3, Some(vec3(2.4, 1.2, 5.6))), (r("39") + 0.2, None), (r("40"), dino)]);
                h.titt = 0.9 * fo(t, r("19") + 1.6, 271., 0.5);
                h.upp = -0.3 * fo(t, r("17") - 0.1, r("18") + 0.1, 0.4) + 0.5 * fo(t, r("18") + 0.1, r("19"), 0.5) - 0.4 * fo(t, r("22") + 0.1, r("22") + 0.9, 0.3)
                    + 0.55 * fo(t, 160.2, 162.6, 0.8) - 0.15 * bump(t, 173.3, 0.6);
                h.lut = 0.15 * (TAU * 1.4 * t).sin() * fo(t, r("18") + 0.3, r("19"), 0.4);
                h.skak = 0.22 * fo(t, 161.2, 162.6, 0.3);
                h.glad = fo(t, 138.3, r("21") + 5.5, 0.4) + 0.6 * fo(t, r("22") + 0.5, r("23"), 0.4) + fo(t, 193.6, 195.5, 0.3) + fo(t, r("34"), r("36") + 3., 0.5) + fo(t, r("38") + 3., r("41") + 1., 0.4);
                h.ledsen = 0.4 * fo(t, 162.6, r("26"), 0.6);
                h.mun = tugg(t, 121.65, 122.9) + tugg(t, 124.75, 126.0) + 0.5 * bump(t, 138.51, 0.6) + tugg(t, r("22") + 0.8, r("22") + 5.0) + 0.3 * bump(t, 161.76, 0.5)
                    + 0.3 * bump(t, 173.4, 0.4) + 0.4 * bump(t, 193.7, 0.6) + 0.4 * bump(t, 246.21, 0.6) + tugg(t, 247.4, 252.0) + 0.5 * bump(t, 255.51, 0.6) + 0.2 * kl(h.glad);
                h.nick = 0.15 * bump(t, 138.6, 0.5) + 0.08 * (bump(t, 146.49, 0.35) + bump(t, 147.39, 0.35) + bump(t, 148.19, 0.35)) + 0.15 * bump(t, 246.0, 0.5) + 0.15 * bump(t, 255.4, 0.5);
                h.vifta = 0.22 * fo(t, r("40") + 2.4, r("41") + 1., 0.4);
                h.stor = 0.15 * fo(t, r("20"), r("21") + 5., 0.4);
            }
            BLA | GUL => {
                // 03 tittar upp mellan bladen; 06b skuttar till och fnissar när marken skakar
                let s = if i == BLA { 0. } else { 0.12 };
                // manus 3: 03b tittar upp på rad; 05 äter lågt; 06b skuttar till mamma när hon ropar
                h.titt = 0.7 * fo(t, r("03b") + 0.3 + s, r("04"), 0.5);
                h.upp = 0.28 * fo(t, r("03b") + 0.3 + s, r("04"), 0.5) - 0.3 * fo(t, r("05") + 0.3 + busk_fordrojning(), r("06") - 0.2, 0.5);
                h.glad = fo(t, r("03b") + 0.4, r("04") + 0.5, 0.4) + fo(t, r("06b") + 0.5, r("07"), 0.3);
                h.mun = 0.3 * h.glad + tugg(t, r("05") + 0.6 + s + busk_fordrojning(), r("06") - 0.3);
                h.hopp = hopp(t, r("06b") + 0.6 + s, 0.12);
                // hos mamma (06b–08) leker de tills de går vidare med henne
                lek(&mut h, t, i == BLA, self.huvud(if i == BLA { GUL } else { BLA }, t), &[(r("06b") + 3.5, r("08") - 0.1)]);
            }
            _ => {}
        }
        h
    }

    /// IK-gången (syskonen): som ../index.html ?gang, i rotens eget rum så att vändning och skala inte spelar roll
    fn ik(&self, sc: &mut Scene, f: &Figur, t: f64, huk: f64) {
        const STA: f64 = 0.55;
        const LYFT: f32 = 0.035;
        let s = f.spec.skala as f64;
        let (steg, fl) = (f.steg, f.fart / s);
        let d = |tt: f64| (f.vag.dist(tt) / s) as f32;   // gången sträcka i modellens enheter vid tiden tt
        let vinkel = |v: Vec3| v.z.atan2(-v.y);
        let yz = |v: Vec3| vec3(0., v.y, v.z);
        for (ids, p) in &f.ik {
            let [o, n, fot] = *ids;
            for id in [o, n, fot] { sc[id].rotation = Quat::IDENTITY; }
            let inv = sc.world_matrix(f.rot).inverse();
            let lok = |sc: &Scene, id: NodeId| inv.transform_point3(sc.world_matrix(id).w_axis.truncate());
            let (h, k0, t0) = (lok(sc, o), lok(sc, n), lok(sc, fot));
            let x = t / steg + p;
            let (varv, del) = (x.floor(), x.fract());
            let nu = d(t);
            let plant = |c: f64| t0.z + d((c - p + STA / 2.) * steg) - nu;
            let (z, lyft) = if del < STA { (plant(varv), 0.) } else {
                let u = (del - STA) / (1. - STA);
                let (a, b) = (plant(varv), plant(varv + 1.));
                (a + (b - a) * mjuk(u) as f32, LYFT * (PI * u).sin() as f32 * ((b - a).abs() / (fl * steg) as f32).min(1.))
            };
            let mal = vec3(t0.x, t0.y + lyft + (huk / s) as f32, z);   // huk: foten upp mot kroppen, kroppen ställs sedan ner på marken
            let (l1, l2) = (yz(k0 - h).length(), yz(t0 - k0).length());
            let dd = yz(mal - h);
            let dist = dd.length().clamp((l1 - l2).abs() + 1e-3, (l1 + l2) * 0.999);
            let alfa = ((l1 * l1 + dist * dist - l2 * l2) / (2. * l1 * dist)).clamp(-1., 1.).acos();
            let sida = (vinkel(k0 - h) - vinkel(t0 - h)).signum();
            let kv = vinkel(dd) + sida * alfa;
            let knae = h + vec3(0., -kv.cos(), kv.sin()) * l1;
            let th1 = -(kv - vinkel(k0 - h));
            let th2 = -(vinkel(mal - knae) - vinkel(t0 - k0)) - th1;
            sc[o].rotation = Quat::from_rotation_x(th1);
            sc[n].rotation = Quat::from_rotation_x(th2);
            sc[fot].rotation = Quat::from_rotation_x(-(th1 + th2));
        }
    }

    /// alla figurer i bildrutan: väg, gång, blick, hals, svans, hopp, vinkning; saker och ormbunkar
    fn posera(&self, sc: &mut Scene, t: f64) -> Vec<Min> {
        // SCEN_FRYS=t (manus5.mjs, Sanna 20/12: "too many cuts and bg's change"): figurerna står kvar som vid t (plats, vridning,
        // handling); blinkningen, andningen och svansen går vidare i realtid, så att bilden lever. SCEN_SOV=1: ögonen stängda (sover)
        let tp = scen_tal("SCEN_FRYS").first().copied().filter(|_| scen().is_some()).unwrap_or(t);
        let sov = if scen().is_some() && std::env::var_os("SCEN_SOV").is_some() { 0. } else { 1. };
        for &(n, fran) in &self.dolda { sc[n].visible = t >= fran; }
        self.posera_troll(sc, tp);
        if let Some(b) = self.buske { sc[b].position.y = if t < r("10") { 0. } else { -1000. }; }   // busken bara i akt 1
        // scenprov.rs: busken flyttad och alltid i bild
        if let (Some(b), [x, z]) = (self.buske, scen_tal("SCEN_BUSKE").as_slice()) { if scen().is_some() { sc[b].position = vec3(*x as f32, 0., *z as f32); } }
        // ormbunkarna vajar lite i vinden kring sin fot och viker undan åt sidan där triceratopsen går (inget går genom bladen)
        let tf = &self.figurer[TRI];
        let (tpos, ty) = (tf.vag.pos(tp), tf.vag.vrid(tp, tf.yaw0) as f32);
        let fram = vec3(ty.sin(), 0., ty.cos());
        let (a, b) = (tpos - fram * 0.9, tpos + fram * 1.2);
        for &(n, fas, x, z) in &self.ormar {
            let q = vec3(x, 0., z);
            let ab = b - a;
            let u = ((q - a).dot(ab) / ab.length_squared()).clamp(0., 1.);
            let c = a + ab * u;
            let d = (q - c).length();
            let vik = 1.2 * mjuk(1. - d as f64 / 0.75) * if z >= c.z { 1. } else { -1. };
            sc[n].rotation = Quat::from_rotation_x(vik as f32) * Quat::from_rotation_y(-std::f32::consts::FRAC_PI_2) * Quat::from_rotation_z((0.025 * (TAU * t / 3.7 + fas).sin()) as f32);
        }
        self.figurer.iter().enumerate().map(|(i, f)| {
            let sp = f.spec;
            let mut h = self.hand(i, tp);
            // uttrycken ur tabellen styr ansiktet och lägger till i kroppen (än så länge rad 11)
            let utt = if i == DINO { rad11(tp) } else { None };
            if let Some(x) = &utt { h.nick += x.nick; h.lut += x.luta; h.upp -= x.hals; h.svans += x.svans - 0.05; }
            let fas = i as f64 * 1.7;
            let pos = f.vag.pos(tp);
            let mot_oss = scen_tal("SCEN_MOT").first().copied().filter(|_| scen().is_some());
            let gar_v = f.vag.gar(tp);
            let yaw = self.visad_yaw(i, tp);
            if mot_oss.is_some() { h.mal = None; h.titt = 1.; }
            // blicken upp och ner (Sanna 21/12: "polish dinos gaze so it looks like it looking at the object it should"): halsen och
            // nosen lutar mot målets höjd, inte bara åt sidan, så att dinon tittar på trollsländan och inte över den
            if let Some(m) = h.mal {
                let hd = self.huvud(i, tp);
                let elev = ((m.y - hd.y) as f64).atan2(((m.x - hd.x).powi(2) + (m.z - hd.z).powi(2)).sqrt().max(0.05) as f64).clamp(-0.6, 0.6);
                h.upp += elev / 1.6 * h.titt.min(1.);
            }
            let gar = if h.hopp > 0.003 || mot_oss.is_some() { 0. } else { gar_v };
            // gången: fas ur gången sträcka, så att fötterna inte glider
            if !f.spar.is_empty() {
                let n = f.spar[0].1.len();
                let x = f.vag.dist(tp) / f.per_cykel * n as f64;
                let (a, u) = (x.floor() as usize % n, x.fract() as f32);
                let b = (a + 1) % n;
                for (id, qs, w) in &f.spar { sc[*id].rotation = Quat::IDENTITY.slerp(qs[a].slerp(qs[b], u), gar as f32 * w); }
            }
            // SCEN_LIGG="t0,t1,vinkel" (Sanna 21/12: "make the dino sleep lying on its side"): dinon rullar över på sidan mellan t0 och t1
            // (bildens egen tid, inte den frysta), vinkeln i rad kring kroppens längdaxel. Markanpassningen nedan lägger den på marken
            let lv = scen_tal("SCEN_LIGG");
            let la = match lv.as_slice() { [a, b, ..] if i == DINO && scen().is_some() => mjuk((t - a) / (b - a).max(0.01)), _ => 0. };
            // andas i sömnen (Sanna 21/12: "sleeping looks too stiff"): långsamt, 3,6 s, kroppen gungar lite kring längdaxeln och halsen följer
            let andas = la * (TAU * t / 3.6).sin();
            // först vänds den i sidled och viker benen (vik), sedan rullar den över på sidan (lr), så att den lägger sig och inte välter
            let (vik, lr) = (mjuk(la / 0.5), mjuk((la - 0.35) / 0.65));
            let ligg = lr * lv.get(2).copied().unwrap_or(0.) + 0.035 * andas;
            // liggande vänds kroppen i profil mot oss (åt det håll den redan vette), så att man ser en dino som ligger på sidan och inte
            // en stock rakt mot kameran; halsen kröks in mot magen (fjärde talet, rad) och huvudet vilar
            let yaw = if la > 0. && lv.get(2).copied().unwrap_or(0.) != 0. {   // bara när den rullar; sitter den kvar i trekvart mot oss
                let k = ((KAM_POS[0] - pos.x) as f64).atan2((KAM_POS[2] - pos.z) as f64);
                let d = vinkel_runt(yaw - k);
                yaw + (k + d.signum() * 1.5 - yaw) * la
            } else { yaw };
            if la > 0. { h.titt *= 1. - la; h.mal = None; h.upp -= lv.get(5).copied().unwrap_or(0.) * if f.sov.is_empty() { la } else { mjuk((la - 0.45) / 0.55) } + 0.06 * andas; }   // sjätte talet: hakan ner mot marken; nickar sakta i andningen
            // huvudet rullas tillbaka mot rakt (femte talet, andel av kroppens rullning), så att kammen hamnar ovanpå huvudet och inte över ansiktet
            h.lut -= lr * lv.get(2).copied().unwrap_or(0.) * lv.get(4).copied().unwrap_or(0.);
            let krok = la * lv.get(3).copied().unwrap_or(0.) + 0.03 * andas;
            sc[f.rot].position = vec3(pos.x, f.y0, pos.z);
            // sjunde talet: sitter, kroppen lutas bakåt kring tvärs axeln så att baken går ner i marken (Sanna 21/12: "maybe just sit down and
            // hang head with eyes closed to sleep"); framben och hals kvar
            let sitt = vik * lv.get(6).copied().unwrap_or(0.);
            // elfte talet: kattsömnen vrids runt så att ansiktet och magen vetter mot kameran och inte ryggen (rad, glider in med la)
            let yaw = yaw + mjuk((la - 0.25) / 0.6) * lv.get(10).copied().unwrap_or(0.);   // vänds med kroppen, inte med benen
            sc[f.rot].rotation = Quat::from_rotation_y(yaw as f32) * Quat::from_rotation_x(sitt as f32) * Quat::from_rotation_z(ligg as f32);
            // sitter: bakbenen viks in under baken (lår fram, has bak), frambenen vrids tillbaka lika mycket som kroppen lutar så att de står rakt ner
            if sitt != 0. {
                let g = |k: usize, d: f64| lv.get(k).copied().unwrap_or(d) * vik;
                for (lar, has) in SITT_BAK {
                    if let Some(&id) = f.ben.get(lar) { sc[id].rotation = sc[id].rotation * rot(g(7, 1.0), 0., 0.); }
                    if let Some(&id) = f.ben.get(has) { sc[id].rotation = sc[id].rotation * rot(g(8, -1.6), 0., 0.); }
                }
                for fr in SITT_FRAM { if let Some(&id) = f.ben.get(fr) { sc[id].rotation = sc[id].rotation * rot(g(9, 1.0) * -sitt, 0., 0.); } }
            }
            // SCEN_LIGG med kattsömnen: dinon lägger sig ihoprullad (Meshys pose, glidande in under t0–t1) och andas i dess loop
            if la > 0. && !f.sov.is_empty() && sitt == 0. && lv.get(2).copied().unwrap_or(0.) == 0. {
                let n = f.sov[0].1.len() - 1;
                let x = t * 30. % n as f64;
                let (a, u) = (x.floor() as usize, x.fract() as f32);
                // i steg (Sanna 21/12: "Yes, smooth it"): benen viks först så att den sjunker ner på stället, sedan lägger sig kroppen och
                // svansen, sist sjunker halsen och huvudet ner; allt samtidigt tippade den framåt med benen i luften
                for (id, qs) in &f.sov {
                    let nm = sc[*id].name.as_deref().unwrap_or("").to_string();
                    let v = if ["Leg", "Lwr", "Upr", "Toe", "Horselink", "clavicle"].iter().any(|b| nm.contains(b)) { mjuk(la / 0.55) }
                        else if nm.starts_with("neck") || nm == "head" { mjuk((la - 0.45) / 0.55) } else { mjuk((la - 0.25) / 0.6) };
                    sc[*id].rotation = sc[*id].rotation.slerp(qs[a].slerp(qs[a + 1], u), v as f32);
                }
            }
            // benen viks in under kroppen (huk drar fötterna upp mot kroppen), annars sticker de rakt ut som på en vält leksak
            if !f.ik.is_empty() { self.ik(sc, f, tp, h.huk + 0.5 * vik); }
            // blicken: mot kameran eller mot mal, så långt halsen räcker
            let mal = h.mal.unwrap_or(Vec3::from(KAM_POS));
            let mot = |m: Vec3| vinkel_runt(((m.x - pos.x) as f64).atan2((m.z - pos.z) as f64) - yaw).clamp(-sp.titt, sp.titt);
            let mut rel = mot(mal);
            // triceratopsen vänder aldrig huvudet i profil: då blir kragen en skiva och hornen ligger på varandra (granskningen 20/12).
            // Huvudet stannar i trekvart, högst 0,85 rad från kameran, och tittar ändå åt rätt håll
            if i == TRI { let k = mot(Vec3::from(KAM_POS)); rel = rel.clamp(k - 0.85, k + 0.85); }
            // de spelade uttrycken (rad 11) ska gå att läsa: hjälten vänder huvudet i trekvart mot kameran medan hon lyssnar
            // (bakifrån i profil var ansiktet ett öga i kanten, granskningen 20/12)
            if i == DINO && utt.is_some() { let k = mot(Vec3::from(KAM_POS)); rel += (rel.clamp(k - 0.8, k + 0.8) - rel) * fonster(t, 73.0, r("12") - 0.2, 0.5); }
            let svaj = 0.03 * (TAU * t / 4.1 + fas).sin() * (1. - gar);
            let nn = sp.hals.len();
            for (k, (namn, w)) in sp.hals.iter().enumerate() {
                let Some(&id) = f.ben.get(*namn) else { continue };
                let y = (rel * h.titt.min(1.) + svaj + h.skak * (TAU * 2.0 * t).sin() + krok) * w;
                let x = -h.upp * w * 1.6 + if k + 1 == nn { h.nick } else { 0. };
                sc[id].rotation = sc[id].rotation * rot_inom(i == DINO, namn, x, y, h.lut * w);
            }
            // mammans svans i gången (Sanna 20/12: "add more movement to mom tail on walking"): böjer sig i en båge åt ena sidan, rak,
            // åt andra sidan, en gång per stegcykel ("more curved", alla ben nästan i samma fas, spetsen släpar lite). Den lyfts också
            // lite från marken och gungar upp och ner i varje steg (bara uppåt); lägger sig mjukt på 1,2 s när hon stannar
            let (svang, cyk) = if i == MAMMA {
                ((0..=12).map(|s| f.vag.gar(tp - 0.1 * s as f64) * (1. - mjuk(s as f64 / 12.))).fold(0., f64::max), f.vag.dist(tp) / f.per_cykel)
            } else { (0., 0.) };
            for (k, namn) in SVANS.iter().enumerate() {
                if let Some(&id) = f.ben.get(*namn) {
                    let kf = k as f64;
                    let y = (1. - gar) * (0.05 + 0.03 * h.titt + h.svans) * (TAU * t / 2.6 - 0.7 * kf + fas).sin() + h.vifta * (TAU * t / 0.8 - 0.9 * kf).sin()
                        + svang * 0.13 * (TAU * cyk - 0.15 * kf).sin();
                    // lyftet: +z böjer mammans svansben uppåt (−z ner i marken, x vrider bara). Bågen syns knappt i profil (Sanna 20/12:
                    // "tail swing is still hard to see from the side"), så svansen lyfts när den svänger ut åt sidan och sänks mitt i svepet
                    let z = svang * ((0.018 + 0.006 * kf) + 0.06 * (TAU * cyk - 0.15 * kf).sin().abs());
                    sc[id].rotation = sc[id].rotation * rot_inom(i == DINO, namn, 0., y, z);
                }
            }
            // vinkar med bortre framtassen (hjälten)
            if h.vink > 0. {
                let v = (TAU * 1.2 * t).sin() * kl(h.vink);
                let l = mjuk(h.vink);
                if let Some(&o) = f.ben.get(VINK_BEN.0) { sc[o].rotation = sc[o].rotation * rot(-1.5 * l, 0., -0.12 * l + 0.22 * v); }
                if let Some(&n) = f.ben.get(VINK_BEN.1) { sc[n].rotation = sc[n].rotation * rot(0.35 * l, 0., 0.); }
            }
            // ingen andning i vila (Sanna 20/12: "remove the breathing animation")
            // den lägsta punkten på huden på marken (tårnas leder gav 1–3 cm luft under syskonen), sedan hoppet
            // stenarna bär: ingen hudpunkt under en stens yta (dinon kliver upp och ner längs stenen), hoppen läggs ovanpå
            let mut hud = huden(sc, f);
            // mammans svans bär inte kroppen (Sanna 20/12: "now she is jumping on walk"): i gången doppade svansspetsen under fötterna och
            // lyfte hela mamman 10–25 cm i varje steg. Hon står på kroppen, och svansen böjs upp vid roten när den skulle gå ner i marken
            if i == MAMMA {
                let sv: Vec<NodeId> = SVANS.iter().filter_map(|n| f.ben.get(*n).copied()).collect();
                let ar_svans = |k: usize| { let (_, j, w) = &f.hud[k]; let m = (0..4).max_by(|a, b| w[*a].total_cmp(&w[*b])).unwrap(); sv.contains(&f.leder[j[m] as usize]) };
                for _ in 0..3 {
                    let kropp = (0..hud.len()).filter(|&k| !ar_svans(k)).map(|k| hud[k].y).fold(f32::INFINITY, f32::min);
                    let Some(k) = (0..hud.len()).filter(|&k| ar_svans(k)).min_by(|&a, &b| hud[a].y.total_cmp(&hud[b].y)) else { break };
                    let Some(&rb) = f.ben.get("tail_01") else { break };
                    if hud[k].y >= kropp { break; }
                    let bas = sc.world_matrix(rb).w_axis.truncate();
                    let l = ((hud[k].x - bas.x).powi(2) + (hud[k].z - bas.z).powi(2)).sqrt().max(0.3);
                    sc[rb].rotation = sc[rb].rotation * rot(0., 0., ((kropp - hud[k].y + 0.005) / l).atan() as f64);
                    hud = huden(sc, f);
                }
            }
            let lagst = hud.iter().map(|p| p.y).fold(f32::INFINITY, f32::min);
            if lagst.is_finite() {
                let bar = hud.iter().map(|p| self.sten_hojd(p.x, p.z, tp) - (p.y - lagst)).fold(0f32, f32::max);
                sc[f.rot].position.y += bar + h.hopp as f32 - lagst;
            }
            // SCEN_DOLJ="i,j": figurerna tas ur bild (scenprov.rs, manus5.mjs); efter markanpassningen, som annars lyfter upp dem igen
            if scen().is_some() && scen_tal("SCEN_DOLJ").iter().any(|&d| d as usize == i) { sc[f.rot].position.y = -1000.; }
            match utt {
                Some(x) => Min { oppen: blink(t, i).min(x.oppen) * sov, stor: x.stor + h.stor, glad: kl(x.glad), mun: (0.07 + x.mun).min(1.), smal: x.smal, ledsen: x.ledsen },
                None => Min { oppen: blink(t, i) * sov * (1. - la), stor: 1. + h.stor, glad: kl(h.glad), mun: 0.12 + h.mun, smal: 0., ledsen: h.ledsen },
            }
        }).collect()
    }

    /// stenarnas höjd i (x, z) vid tiden t (0 utanför stenarna och innan de ritats)
    fn sten_hojd(&self, x: f32, z: f32, t: f64) -> f32 {
        self.stenyta.iter().filter(|s| t >= s.fran).map(|s| s.vid(x, z)).fold(0., f32::max)
    }

    /// konturdjupet: skalet skjuts bort från kameran längs synlinjen (en skalning kring kameran), så att vecken hamnar bakom kroppen
    fn konturdjup(&self, sc: &mut Scene, c: Vec3) {
        for &(rot, spok, fo, so, n, skala) in &self.skal {
            for i in 0..n {
                let (b, g) = (NodeId(fo + i), NodeId(so + i));
                let (p, r, s) = (sc[b].position, sc[b].rotation, sc[b].scale);
                sc[g].position = p; sc[g].rotation = r; sc[g].scale = s;
            }
            let rw = sc.world_matrix(rot);
            let d = (rw.w_axis.truncate() - c).length().max(0.5);
            let k = (d + KONTURDJUP * skala) / d;
            let sk = Mat4::from_translation(c) * Mat4::from_scale(Vec3::splat(k)) * Mat4::from_translation(-c);
            let (s_, r, p) = (sk * rw).to_scale_rotation_translation();
            sc[spok].scale = s_; sc[spok].rotation = r; sc[spok].position = p;
        }
    }
}

/// 0 → 1, håll, → 0 (hall i utkast 3)
fn hall(u: f64, a: f64, b: f64, f: f64) -> f64 { mjuk((u - a) / f) * (1. - mjuk((u - b) / f)) }

/// brontosaurusens fotspår (utkast 3, BLD.spar): stort och runt, fyra trubbiga tår, 536 × 602
fn spar_bild<'a>() -> Svgr<'a> {
    let tar = [(-140., -212., 36.), (-48., -250., 38.), (48., -250., 38.), (140., -212., 36.)];
    let form = |u: f64, f: &'static str| -> Vec<Svgr<'a>> {
        let mut v = vec![fframes::svgr!(<ellipse cx="268" cy="332" rx={236. + u} ry={248. + u} fill={f} />)];
        for (a, b, r_) in tar { v.push(fframes::svgr!(<circle cx={268. + a} cy={318. + b * 0.92} r={r_ + u} fill={f} />)); }
        v
    };
    fframes::svgr!(<g>{form(0., "#FFFDF6")}{form(-18., "#EF9837")}<ellipse cx="268" cy="358" rx="166" ry="182" fill="#D9792A" /></g>)
}

/// en cirkel med radie r på marken kring p, som oval i bild
fn markoval(cam: &Camera, p: Vec3, r: f32) -> Option<(f64, f64, f64, f64)> {
    let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32);
    let (c, a, b, n, f) = (pr(p)?, pr(p + vec3(0., 0., r))?, pr(p - vec3(0., 0., r))?, pr(p - vec3(r, 0., 0.))?, pr(p + vec3(r, 0., 0.))?);
    Some((c.x as f64, ((n.y + f.y) / 2.) as f64, ((a - b).length() / 2.) as f64, ((n.y - f.y).abs() / 2.).max(0.5) as f64))
}

/// ängens bild i den vridna kameran: tre punkter långt bort kring bildens mitt (de syns alltid; project ger None utanför bilden),
/// i grundvyns bildpunkter, projicerade med kameran. Affin, vridningarna är små
/// pos = kamerans plats: bilden ligger som om den vore oändligt långt bort (samma riktningar från kameran var den än står)
fn bild_matris(cam: &Camera, d: Vec3, pos: Vec3) -> String {
    let bas = Camera::perspective(KAM_FOV as f32).position(pos).look_at(pos + Vec3::from(KAM_MAL) - Vec3::from(KAM_POS)).clip(0.05, 120.);
    let c = bas.project(pos + d * 60., WIDTH as f32, HEIGHT as f32).map(|q| [q.x as f64, q.y as f64]).unwrap_or([960., 540.]);
    let pr = |px: f64, py: f64| cam.project(pos + bas_riktning(px, py).normalize() * 60., WIDTH as f32, HEIGHT as f32).map(|q| [q.x as f64, q.y as f64]).unwrap_or([0., 0.]);
    let (p, q, r_) = (pr(c[0], c[1]), pr(c[0] + 100., c[1]), pr(c[0], c[1] + 100.));
    let (a, b, cc, dd) = ((q[0] - p[0]) / 100., (q[1] - p[1]) / 100., (r_[0] - p[0]) / 100., (r_[1] - p[1]) / 100.);
    format!("matrix({:.5} {:.5} {:.5} {:.5} {:.2} {:.2})", a, b, cc, dd, p[0] - a * c[0] - cc * c[1], p[1] - b * c[0] - dd * c[1])
}

impl Video for Prov {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds((self.till - self.fran) as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64 + self.fran;
        let (mut f, mut m, mut d, mut sm) = (self.farg.clone(), self.mask.clone(), self.id.clone(), self.smask.clone());
        self.posera(&mut sm, t);
        let min = self.posera(&mut f, t);
        self.konturdjup(&mut f, self.kam_pos(t));
        self.posera(&mut m, t);
        self.posera(&mut d, t);
        let (cam, kam_d) = self.kamera(t);
        let (bf, bm, bd) = (self.renderer.render(&f, &cam), self.renderer.render(&m, &cam), self.renderer_id.render(&d, &cam));
        let bs = self.renderer.render(&sm, &cam);
        // TRAD (utseendeprovet): trädets ljusmask för sig, med teal skuggsida
        let bt = self.tmask.as_ref().map(|tm| { let mut tm = tm.clone(); self.posera(&mut tm, t); self.renderer.render(&tm, &cam) });
        let hudar: Vec<Vec<Vec3>> = self.figurer.iter().map(|fi| huden(&f, fi)).collect();
        // varje ansikte maskas av sin egen figur i ID-bilden
        let mut maskar: Vec<Svgr<'a>> = vec![];
        let mut ansikten: Vec<Svgr<'a>> = vec![];
        let mut disig: Vec<Svgr<'a>> = vec![];
        for (i, (fi, mi)) in self.figurer.iter().zip(&min).enumerate() {
            if cam.project(f.world_matrix(fi.ans.huvud).w_axis.truncate(), WIDTH as f32, HEIGHT as f32).is_none_or(|q| q.x < -300. || q.x > 2220. || q.y < -300. || q.y > 1380.) { continue; }
            let tabell: String = (0..9).map(|k| if k == i + 1 { "1" } else { "0" }).collect::<Vec<_>>().join(" ");
            let (fid, mid) = (format!("id{i}"), format!("idm{i}"));
            maskar.push(fframes::svgr!(<filter id={fid.clone()} x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feComponentTransfer><feFuncR type="discrete" tableValues={tabell} /></feComponentTransfer>
                <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" />
            </filter>));
            maskar.push(fframes::svgr!(<mask id={mid.clone()}><image href={bd.href()} x="0" y="0" width="1920" height="1080" filter={format!("url(#{fid})")} /></mask>));
            let a = fi.ans.rita(&f, &cam, *mi);
            // DIS (utseendeprovet): en figur långt bak (vid ormbunkarna) tar lite av disets färg
            let djup = kl((fi.vag.pos(t).x as f64 - 1.0) / 4.5);
            if pa("DIS") && djup > 0.01 { disig.push(fframes::svgr!(<rect width="1920" height="1080" fill="#FBF3E4" opacity={0.3 * djup} mask={format!("url(#{mid})")} />)); }
            ansikten.push(fframes::svgr!(<g mask={format!("url(#{mid})")}>{a}</g>));
        }
        // skuggor: en mjuk pöl under kroppen och kontaktskuggor där huden når marken (prov-poser), svagare ju högre figuren är.
        // Förr lades de under tårnas leder, som satt 1–3 cm över fotsulan: syskonen svävade över sina skuggor (rad 06b)
        let mut skuggor: Vec<Svgr<'a>> = vec![];
        for (fi, hud) in self.figurer.iter().zip(&hudar) {
            let s = fi.spec.skala;
            let lagst = hud.iter().map(|p| p.y).fold(f32::INFINITY, f32::min);
            if !lagst.is_finite() || lagst < -100. { continue; }   // dold (SCEN_DOLJ): ingen skugga
            let nara: Vec<Vec3> = hud.iter().filter(|p| p.y < lagst + 0.02 * s).copied().collect();
            let stod = nara.iter().map(|p| self.sten_hojd(p.x, p.z, t)).fold(0f32, f32::max);
            let c = nara.iter().copied().sum::<Vec3>() / nara.len().max(1) as f32;
            let luft = (lagst - stod).max(0.);
            let pol = (1. - (lagst / (0.4 * s))).clamp(0.3, 1.) as f64;
            if let Some((x, y, rx, ry)) = markoval(&cam, vec3(c.x, 0., c.z), 0.5 * s) { skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#pol)" opacity={pol} />)); }
            // SKUGGOR (utseendeprovet): lång mjuk slagskugga åt höger, förankrad i fötterna, svagare när figuren är i luften
            if pa("SKUGGOR") {
                let h = hud.iter().map(|p| p.y).fold(f32::NEG_INFINITY, f32::max) - lagst;
                skuggor.push(lang_skugga(&cam, c, h, stod, 0.32 * (1. - luft / (0.3 * s)).clamp(0.2, 1.) as f64));
            }
            let o = 0.55 * (1. - luft / (0.06 * s)).clamp(0., 1.) as f64;
            if o < 0.01 { continue; }
            let fl: Vec<Svgr<'a>> = nara.iter().step_by(2).filter_map(|p| markoval(&cam, vec3(p.x, lagst, p.z), 0.05 * s))
                .map(|(x, y, rx, ry)| fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={SKUGGA} />)).collect();
            skuggor.push(fframes::svgr!(<g opacity={o} filter="url(#mjuk)">{fl}</g>));
        }
        for sak in &SAKER {
            if t < sak.fran || ((malad() || akvarell()) && sak.del.is_empty()) { continue; }
            let (dz, r_) = if sak.del.is_empty() { (0.9, 1.9) } else if sak.del == "sten_stor" { (0.2, 1.15) } else { (0.08, 0.42) };
            if let Some((x, y, rx, ry)) = markoval(&cam, vec3(sak.x, 0., sak_z(sak) + dz * sak.skala), r_ * sak.skala) { skuggor.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#pol)" />)); }
            if pa("SKUGGOR") { let h = if sak.del.is_empty() { 3.6 } else if sak.del == "sten_stor" { 1.0 } else { 0.55 };
                skuggor.push(lang_skugga(&cam, vec3(sak.x, 0., sak_z(sak)), h, 0., 0.3)); }
        }
        // manus 4 (Sanna 20/12: "add a flying dino far away in intro"): en liten flygödla långt bort i himlen medan kameran sjunker,
        // från höger till vänster, lugna vingslag och glid; i ängens bild (oändligt långt bort). FLYGDINO=0 stänger av
        let flyg = if (0. ..12.).contains(&t) && !std::env::var("FLYGDINO").is_ok_and(|v| v == "0") {
            let (x, y) = (1020. - 62. * t, 190. - 3. * t + 7. * (t * 1.1).sin());
            // vingslag 1,1 /s med glid: slaget dämpas varannan sekund
            let f = (t * TAU * 1.1).sin() * (0.55 + 0.45 * (t * 1.7).cos().abs());
            let vinge = |dx: f64, s: f64| format!("M{:.1} -1 Q{:.1} {:.1} {:.1} {:.1} Q{:.1} {:.1} {:.1} -1 Z", -7. + dx, -3. + dx, -15. * f * s - 2., 3. + dx, -30. * f * s, 6. + dx, -12. * f * s, 10. + dx);
            let op = mjuk(t / 0.8) * (1. - mjuk((t - 11.) / 1.));
            fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale(1.7)")} opacity={0.82 * op} filter="url(#flygmjuk)">
                <defs><filter id="flygmjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="0.6" /></filter></defs>
                <path d={vinge(2., 0.8)} fill="#A898BE" />
                <path d="M-16 -1 Q-4 -5 10 -2 Q18 -1 24 1 Q16 3 8 3 Q-4 4 -16 2 Z" fill="#8C7BA6" />
                <path d="M-15 -1 L-31 2 L-15 2 Z M-17 -2 L-23 -9 L-12 -3 Z" fill="#8C7BA6" />
                <path d={vinge(0., 1.)} fill="#8C7BA6" />
            </g>)
        } else { Svgr::empty() };
        // titeln i himlen (rad 01), bokstav för bokstav i ängens bild (åker upp ur bild när kameran åker ner)
        let mut titel: Vec<Svgr<'a>> = vec![];
        // manus 4: bladen kommer upp från r03 − 0,9 s, så titeln är borta innan dess (förut till r03 + 1,5)
        let titel_ut = if lager_pa() { r("03") - 0.3 } else { r("03") + 1.5 };
        if (r("02")..titel_ut).contains(&t) {
            // titeln skalad 0,66 i ängens bild, så att den ryms i den inzoomade himlen (1,6)
            const TS: f64 = 0.66;
            let w: f64 = TITEL_W.iter().sum::<f64>() * TS;
            let mut x = 960. - w / 2.;
            for (i, bw) in TITEL_W.iter().enumerate() {
                let a = r("02") + 0.3 + i as f64 * 0.16;
                let s = TS * mjuk((t - a) / 0.3) * (1. + 0.25 * bump(t, a, 0.45));
                if s > 0.01 { if let Some(im) = ctx.get_image(&format!("titel-{i}.png")) {
                    let tr = format!("translate({:.1} 330) scale({:.3}) translate(-120 -200)", x + bw * TS / 2., s);
                    let op = 1. - mjuk((t - (titel_ut - 0.6)) / 0.6);
                    titel.push(fframes::svgr!(<image href={im.href()} width="240" height="260" transform={tr} opacity={op} />));
                } }
                x += bw * TS;
            }
        }
        // trollsländan (rad 07–09): kroppen och två vingar som slår, framför dinon
        let mut troll: Vec<Svgr<'a>> = vec![];
        // TROLL2D=1: den platta bilden (annars är trollsländan i 3D, troll3d.rs)
        if let (true, Some((p, hoger, op)), Some(kr), Some(vi)) = (troll2d(), self.trollslanda(t), ctx.get_image("trollslanda-kropp.png"), ctx.get_image("trollslanda-vinge.png")) {
            if let Some(q) = cam.project(p, WIDTH as f32, HEIGHT as f32) {
                let w = cam.pixel_size(p, 0.6, HEIGHT as f32) as f64;
                let hh = w * 400. / 1137.;
                let tr = format!("translate({:.1} {:.1}) scale({} 1)", q.x, q.y, if hoger { -1 } else { 1 });
                let vingar: Vec<Svgr<'a>> = [(-62., 0.), (-32., 0.5)].iter().map(|&(a, o): &(f64, f64)| {
                    let vt = format!("translate({:.1} {:.1}) rotate({:.1})", -w * 0.08, -hh * 0.05, a + 10. * (t * 60. + o * 3.).sin());
                    fframes::svgr!(<g transform={vt}><image href={vi.href()} x={-w * 0.03} y={-w * 0.15} width={w * 0.5} height={w * 0.21} opacity="0.85" /></g>)
                }).collect();
                troll.push(fframes::svgr!(<g transform={tr} opacity={op}>{vingar}<image href={kr.href()} x={-w * 0.42} y={-hh / 2.} width={w} height={hh} /></g>));
            }
        }
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        // i ängens bild (grundvyns px): fotspåren (rad 33–), glimten i vattenfallet (rad 12), glimtarna längs spåren (rad 34–35)
        let mut i_bild: Vec<Svgr<'a>> = vec![];
        if t >= r("33") {
            for &(x, y, rx, ry, stor) in &self.spar {
                i_bild.push(fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry.max(1.2)} fill={SKUGGA} opacity={if stor { 0.34 } else { 0.28 }} />));
            }
        }
        i_bild.push(kr::glimt(t, 80.42, [1228., 540.], 70., 6, 30.));
        if (r("34")..r("36")).contains(&t) {
            for (k, &(x, y, rx, _, _)) in self.spar.iter().enumerate() { i_bild.push(kr::glimt(t, r("34") + 0.3 * k as f64, [x, y], rx.max(14.), 4, 16.)); }
        }
        // ovanpå 3D: kritan, teckningarna, glimtar, räknaren, fotspårsmärket
        let mut over: Vec<Svgr<'a>> = vec![];
        // 13b: kritan kommer in uppe till höger och väntar (kartan tar över i rad 14)
        if (89.25..93.4).contains(&t) {
            let m = mjuk((t - 89.25) / 0.7);
            let sv = [VANTA[0] + 5. * (t * 1.2).sin(), VANTA[1] + 4. * (t * 1.7).sin()];
            over.push(kr::krita_bild(ctx, 2100. + (sv[0] - 2100.) * m, 60. + (sv[1] - 60.) * m, 125. + (140. + 1.5 * t.sin() - 125.) * m, KRITA_S));
        }
        // 27 och 30: kritan ritar stenarna; fyllningen är en cirkel som växer i konturen (figurerna syns alltid)
        let mut fyllmask = Svgr::empty();
        let mut maskref = "none".to_string();
        for (k, sr) in self.sten_rit.iter().enumerate() {
            let tt = &sr.tider;
            if t < tt.inn[0] || t > tt.ut[1] + 0.1 { continue; }
            let fyll = kl((t - sr.fyll[0]) / (sr.fyll[1] - sr.fyll[0]));
            let kk = kr::ritfart((t - tt.rit[0]) / (tt.rit[1] - tt.rit[0]));
            let rb = kr::bana(&format!("sten{k}"), &sr.drag, sr.ruta, STEN_LINJE, kk, t, 14.);
            if kk > 0. && fyll < 1. { if let Some(h) = rb.html { over.push(fframes::svgr!(<g opacity={kr::linje_opacitet(fyll)}>{h}</g>)); } }
            if let Some(kf) = kr::krita_fas(t, tt, rb.start, rb.spets, rb.slut, VANTA) { over.push(kr::krita_bild(ctx, kf.x, kf.y, kf.v, KRITA_S)); }
            if fyll > 0. { over.push(kr::gnistor(sr.mitt[0], sr.mitt[1], sr.radie * 1.1, t - sr.fyll[0], 5, 44.)); }
            if fyll > 0. && fyll < 1. {
                let mut d = String::new();
                for (i, q) in sr.skal.iter().enumerate() { d += &format!("{}{:.1},{:.1}", if i == 0 { "M" } else { "L" }, q[0], q[1]); }
                d += "Z";
                let rr = sr.radie * 1.15 * mjuk(fyll).powf(1.2);
                fyllmask = fframes::svgr!(<mask id="stenfyll" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
                    <rect width="1920" height="1080" fill="#fff" />
                    <path d={d} fill="#000" stroke="#000" stroke-width="30" stroke-linejoin="round" />
                    <circle cx={sr.mitt[0]} cy={sr.mitt[1]} r={rr} fill="#fff" />
                    <image href={bd.href()} x="0" y="0" width="1920" height="1080" filter="url(#idalla)" />
                </mask>);
                maskref = "url(#stenfyll)".into();
            }
        }
        // 28: stenen glimtar
        over.push(kr::glimt(t, 186.87, pr(vec3(STEN_LITEN.0, 0.45, STEN_LITEN.1)), 60., 5, 26.));
        // 21: ett horn i taget glimtar, räknaren uppe till vänster (som i utkast 3). Manus 4 räknar inte (Sanna 20/12: "skip the learning
        // elements"), så den är av; RAKNARE=1 visar den igen
        if std::env::var_os("RAKNARE").is_some() {
            let tri = &self.figurer[TRI];
            let m = f.world_matrix(tri.ans.huvud);
            let upp = vec3(0., 0.34 * tri.spec.skala, 0.);
            let horn: Vec<Vec3> = tri.ans.ogon.iter().map(|o| f.world_matrix(o.ben).transform_point3(o.p) + upp)
                .chain(tri.ans.nos.first().map(|n| f.world_matrix(n.ben).transform_point3(n.p) + upp * 0.3)).collect();
            let _ = m;
            for (k, &t0) in [146.49, 147.39, 148.19].iter().enumerate() { if let Some(&hp) = horn.get(k) { over.push(kr::glimt(t, t0, pr(hp), 40., 4, 22.)); } }
            let u = t - r("21");
            let l = r("22") - r("21");
            let n = if u < 0.3 { 0 } else if u < 1.2 { 1 } else if u < 2.0 { 2 } else { 3 };
            if (0. ..l).contains(&u) && n > 0 { if let Some(im) = ctx.get_image(&format!("siffra-{n}.png")) {
                let st = 1. + 0.18 * (bump(u, 0.3, 0.3) + bump(u, 1.2, 0.3) + bump(u, 2.0, 0.3) + bump(u, 2.8, 0.4));
                let op = 1. - mjuk((u - (l - 0.4)) / 0.4);
                over.push(fframes::svgr!(<g transform={format!("translate(190 180) scale({st:.3})")} opacity={op}><circle r="110" fill="rgba(255,253,246,0.94)" /><image href={im.href()} x="-100" y="-100" width="200" height="200" /></g>));
            } }
        }
        // 36: kritan ritar fotspåret platt i luften, det fylls, växer, vänder sig som ett kort och flyger dit där det landar på kartan
        // (samma tider och platser som utkast 3, så att kartan ur utkast 3 tar över mitt i flygningen)
        let u = t - r("36");
        if (0. ..6.5).contains(&u) {
            let (cx, cy, h0) = (960., 620., 360.);
            let sk = h0 / 602.;
            let (ox, oy) = (cx - 268. * sk, cy - h0);
            over.push(fframes::svgr!(<rect width="1920" height="1080" fill="#FBF6E8" opacity={0.35 * hall(u, 0., 6., 0.4)} />));
            let kk = kr::ritfart((u - 0.4) / 3.0);
            let rb = kr::bana("spar", &self.spar_drag, self.spar_ruta, "#3a2c28", kk, t, 14. / sk);
            if u < 4.4 {
                let fy = kl((u - 3.5) / 0.8);
                let mut g: Vec<Svgr<'a>> = vec![];
                if fy > 0. { g.push(fframes::svgr!(<g><defs><clipPath id="sparklipp"><circle cx="268" cy="301" r={602. * 0.72 * mjuk(fy)} /></clipPath></defs><g clip-path="url(#sparklipp)">{spar_bild()}</g></g>)); }
                if let Some(h) = rb.html { g.push(fframes::svgr!(<g opacity={kr::linje_opacitet(fy)}>{h}</g>)); }
                over.push(fframes::svgr!(<g transform={format!("translate({ox:.1} {oy:.1}) scale({sk:.4})")}>{g}</g>));
            } else {
                let m = mjuk((u - 4.4) / 0.6);
                let vand = (2. * PI * mjuk((u - 4.6) / 0.8)).cos();
                let fl = mjuk((u - 5.4) / 1.0);
                let s_ = (1. + 0.35 * m) * (1. - fl) + 0.3 * 602. / h0 * fl;
                let (x, y) = (cx + (600. - cx) * fl, (cy - h0 / 2.) + (800. - (cy - h0 / 2.)) * fl);
                let tr = format!("translate({x:.1} {y:.1}) scale({:.4} {:.4}) translate(-268 -301)", s_ * vand * h0 / 602., s_ * h0 / 602.);
                over.push(fframes::svgr!(<g transform={tr}>{spar_bild()}</g>));
            }
            let sp = [ox + rb.spets[0] * sk, oy + rb.spets[1] * sk];
            let r36 = r("36");
            let tt = kr::Tider { inn: [r36, r36 + 0.4], rit: [r36 + 0.4, r36 + 3.4], vanta: [r36 + 3.4, r36 + 4.0], ut: [r36 + 4.0, r36 + 4.6] };
            if let Some(kf) = kr::krita_fas(t, &tt, sp, sp, sp, VANTA) { over.push(kr::krita_bild(ctx, kf.x, kf.y, kf.v, KRITA_S)); }
        }
        // 42: kritringen runt dinons ansikte (som i utkast 3: krymper på 1,2 s och står kvar), vinglig krämvit kant
        let mut ring = Svgr::empty();
        let u = t - r("42");
        if u >= 0. {
            let c = pr(self.huvud(DINO, t));
            let (hx, hy) = (c[0], c[1] + 40.);
            let rr = 1500. + (330. - 1500.) * mjuk(u / 1.2);
            let kant = (0..=144).map(|j| { let a = j as f64 / 144. * TAU; let q = rr * (1. + 0.02 * (9. * a + t * 0.8).sin()); format!("{:.1} {:.1}", hx + q * a.cos(), hy + q * a.sin()) }).collect::<Vec<_>>().join("L");
            let svart = format!("M-50 -50H1970V1130H-50Z M{kant}Z");
            ring = fframes::svgr!(<g><path d={svart} fill="#1b1420" fill-rule="evenodd" /><path d={format!("M{kant}Z")} fill="none" stroke="#fff8e0" stroke-width="12" stroke-linejoin="round" /></g>);
        }
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        let Some(ang) = ctx.get_image(&self.bakgrund) else { return Svgr::empty() };
        let bm_ = bild_matris(&cam, kam_d, self.kam_pos(t));
        // BG=enkel (förslag 20/12, manus 3): den enkla bakgrunden. Under horisonten bara jämn mark (inget målat som kan glida mot fötterna
        // när kameran sänks), himmel, moln, kullar och berget står helt ovanför horisonten. Grundvyns px, ritas med bm_ som målningen
        static ENKEL: std::sync::OnceLock<bool> = std::sync::OnceLock::new();
        let bg_bild = if *ENKEL.get_or_init(|| std::env::var("BG").is_ok_and(|v| v == "enkel")) {
            let hz = HORISONT as f64;
            let moln = |x: f64, y: f64, s: f64| fframes::svgr!(<g transform={format!("translate({x} {y}) scale({s})")} fill="#FFF8EE" opacity="0.92">
                <circle cx="-120" cy="20" r="70" /><circle cx="0" cy="-20" r="100" /><circle cx="130" cy="10" r="80" /><rect x="-190" y="10" width="400" height="80" rx="40" /></g>);
            fframes::svgr!(<g>
                <defs>
                    <linearGradient id="enkel-himmel" x1="0" y1="-270" x2="0" y2={hz} gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9ED0EE" /><stop offset="0.7" stop-color="#CBE6F3" /><stop offset="1" stop-color="#F4ECD8" /></linearGradient>
                    <linearGradient id="enkel-mark" x1="0" y1={hz} x2="0" y2="1350" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#CFE3AE" /><stop offset="0.25" stop-color="#A9D38F" /><stop offset="1" stop-color="#86C07C" /></linearGradient>
                </defs>
                <rect x="-480" y="-270" width="2880" height={hz + 270.} fill="url(#enkel-himmel)" />
                {moln(560., 190., 1.0)}{moln(1560., 120., 0.75)}
                <path d={format!("M-480 {hz} L-480 {} C-100 {} 300 {} 700 {} S1500 {} 1900 {} S2300 {} 2400 {} L2400 {hz} Z", hz - 70., hz - 120., hz - 60., hz - 95., hz - 130., hz - 80., hz - 115., hz - 90.)} fill="#D9CBE8" />
                <g stroke="#FFFDF6" stroke-width="5" stroke-linejoin="round" transform={format!("translate(1240 {hz}) scale(0.62) translate(-1330 {})", -hz)}>
                    <path d={format!("M1040 {hz} C1060 {} 1140 {} 1200 {} C1240 {} 1300 {} 1330 {} C1380 {} 1470 {} 1480 {} C1520 {} 1590 {} 1620 {hz} Z",
                        hz - 120., hz - 170., hz - 150., hz - 260., hz - 330., hz - 330., hz - 330., hz - 260., hz - 160., hz - 180., hz - 120.)} fill="#A88BD3" />
                    <path d={format!("M1325 {} C1320 {} 1312 {} 1300 {hz} L1360 {hz} C1348 {} 1340 {} 1335 {} Z", hz - 300., hz - 200., hz - 80., hz - 80., hz - 200., hz - 300.)} fill="#FFFFFF" stroke="none" opacity="0.95" />
                    <ellipse cx="1330" cy={hz - 8.} rx="70" ry="18" fill="#FFFFFF" stroke="none" opacity="0.8" />
                </g>
                <path d={format!("M-480 {hz} L-480 {} C0 {} 400 {} 800 {} S1700 {} 2000 {} S2400 {} 2400 {} L2400 {hz} Z", hz - 30., hz - 55., hz - 20., hz - 40., hz - 15., hz - 45., hz - 20., hz - 30.)} fill="#A9D392" />
                <rect x="-480" y={hz} width="2880" height={1350. - hz} fill="url(#enkel-mark)" />
            </g>)
        } else if lager_pa() { Svgr::empty() } else { fframes::svgr!(<image href={ang.href()} x="-480" y="-270" width="2880" height="1620" />) };
        // LAGER=1: ängen i djuplager (lager.rs)
        let lagren = if scen().is_some() { Svgr::empty() } else if lager_pa() { lager_bg(ctx, &cam, kam_d, &bm_, t) } else { Svgr::empty() };
        // utseendeprovet: lagren i ängens bild och kring figurerna (se utseende.rs)
        let berg = if pa("BERG") {
            let bas = ctx.get_image("berg.png").map(|b| fframes::svgr!(<image href={b.href()} x={BERG_RUTA[0]} y={BERG_RUTA[1]} width={BERG_RUTA[2]} height={BERG_RUTA[3]} />));
            berg_lager(t, kam_d, bas)
        } else { Svgr::empty() };
        let mark = if pa("MARK") { mark_lager() } else { Svgr::empty() };
        let blom = if pa("BLOMMOR") { blommor(t) } else { Svgr::empty() };
        let luften = if pa("LUFT") { luft(t) } else { Svgr::empty() };
        let ljus = pa("LJUS");
        let rim_d = (0.012 * cam.pixel_size(self.huvud(DINO, t), 1., HEIGHT as f32) as f64).clamp(2.5, 9.);
        let glod = if ljus { fframes::svgr!(<image href={bd.href()} x="0" y="0" width="1920" height="1080" filter="url(#glod)" opacity="0.35" />) } else { Svgr::empty() };
        let sval = if ljus { fframes::svgr!(<g style="mix-blend-mode:multiply" opacity="0.6"><image href={bd.href()} x="0" y="0" width="1920" height="1080" filter="url(#svalsida)" /></g>) } else { Svgr::empty() };
        // bildboksprovet 20/12 (Sanna: "more texture to dinos inspired by this art style"): STANK = lager 1, prickar på skuggsidan;
        // RIM = lager 4, bara den varma ljuskanten ur LJUS
        let stank = if std::env::var_os("STANK").is_some() { fframes::svgr!(<g>
            <mask id="figurmask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><image href={bd.href()} x="0" y="0" width="1920" height="1080" filter="url(#idalla)" /></mask>
            <g mask="url(#figurmask)"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter="url(#stank)" opacity="0.4" /></g></g>) } else { Svgr::empty() };
        // lager 4: ljuskanten är på som standard, svag (RIM=0 stänger av); LJUS ger den gamla starkare
        let rim_pa = !std::env::var("RIM").is_ok_and(|v| v == "0");
        let toon = if akv_dino() { "url(#toon_akv)" } else { "url(#toon)" };
        let rim = if (ljus || rim_pa) && !akv_dino() { fframes::svgr!(<image href={bd.href()} x="0" y="0" width="1920" height="1080" filter="url(#rim)" opacity={if ljus { "0.65" } else { "0.4" }} />) } else { Svgr::empty() };
        let tradljus = match &bt { Some(b) => fframes::svgr!(<g style="mix-blend-mode:multiply"><image href={b.href()} x="0" y="0" width="1920" height="1080" filter="url(#toon_teal)" /></g>), None => Svgr::empty() };
        let vinj = if pa("DIS") { fframes::svgr!(<g style="mix-blend-mode:multiply"><rect width="1920" height="1080" fill="url(#vinj)" /></g>) } else { Svgr::empty() };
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
                // AKVDINO: ljuset som en mjuk lavyr utan band, ljusare och mindre skugga, utsmetat
                <filter id="toon_akv" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feComponentTransfer>
                        <feFuncR type="table" tableValues="0.88 0.95 1" />
                        <feFuncG type="table" tableValues="0.86 0.93 0.99" />
                        <feFuncB type="table" tableValues="0.9 0.95 0.97" />
                    </feComponentTransfer>
                    <feGaussianBlur stdDeviation="9" />
                </filter>
                <filter id="boil" x="-0.02" y="-0.02" width="1.04" height="1.04">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <filter id="mjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="5" /></filter>
                <radialGradient id="pol"><stop offset="0" stop-color={SKUGGA} stop-opacity="0.5" /><stop offset="0.6" stop-color={SKUGGA} stop-opacity="0.26" /><stop offset="1" stop-color={SKUGGA} stop-opacity="0" /></radialGradient>
                <filter id="dis" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.9 0 0 0 0.098  0 0.9 0 0 0.093  0 0 0.9 0 0.082  0 0 0 1 0" /></filter>
                <filter id="idalla" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feComponentTransfer><feFuncR type="discrete" tableValues="0 1 1 1 1 1 1 1 0" /></feComponentTransfer>
                    <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  1 0 0 0 0" />
                </filter>
                {maskar}
                {fyllmask}
                {utseende_defs(rim_d)}
                // lager 1: skuggsidan ur ljusmasken (mörk = skugga), små mörka prickar i figurens egen mörka ton där
                <filter id="stank" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.5 -1.5 -1.5 0 3.9" result="sk" />
                    <feGaussianBlur in="sk" stdDeviation="10" result="skm" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.3" numOctaves="2" seed="11" result="n" />
                    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.14  0 0 0 0 0.28  10 0 0 0 -6.1" result="prick" />
                    <feComposite in="prick" in2="skm" operator="in" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            {lagren}
            {if scen().is_none() && lager_pa() && t < r("10") { buskar_svg(ctx, &cam, &[(vec3(BUSKE.0, 0., BUSKE.1), BUSKE.2, 0.)]) } else { Svgr::empty() }}
            {if akvarell() { fframes::svgr!(<g>{akv_lager(ctx, &bm_, t)}{akv_bak(ctx, t)}{if std::env::var_os("LUFT").is_some() { akv_luft(t, true) } else { Svgr::empty() }}</g>) }
             else if scen().is_some() && malad() { fframes::svgr!(<g>{tusch_defs()}{malad_lager(ctx, &cam, kam_d, &bm_)}{if scen() == Some("a") { malad_a(ctx) } else { scen_bak() }}</g>) }
             else if scen().is_some() && tusch() { fframes::svgr!(<g>{tusch_defs()}<g filter="url(#tusch)"><g transform={bm_.clone()}>{scen_varld()}</g>{scen_bak()}</g><g transform={bm_.clone()}>{tusch_gras()}</g>{if scen() == Some("e2") { Svgr::empty() } else { sc_korn() }}</g>) }
             else if scen().is_some() { fframes::svgr!(<g><g transform={bm_}>{scen_varld()}</g>{scen_bak()}</g>) } else { fframes::svgr!(<g transform={bm_}>{bg_bild}{luften}{berg}{mark}{blom}{flyg}{titel}{i_bild}</g>) }}
            <g style="mix-blend-mode:multiply">{skuggor}</g>
            {glod}
            <g mask={maskref}><g filter="url(#boil)"><g filter="url(#dis)">
                <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
                <g style="mix-blend-mode:multiply"><image href={bm.href()} x="0" y="0" width="1920" height="1080" filter={toon} /></g>
                <g style="mix-blend-mode:multiply"><image href={bs.href()} x="0" y="0" width="1920" height="1080" filter={toon} /></g>
                {tradljus}
                {sval}
                {stank}
                {rim}
                {ansikten}
                {disig}
            </g></g></g>
            {if akvarell() && std::env::var_os("LUFT").is_some() { akv_luft(t, false) } else { Svgr::empty() }}
            {if scen().is_some() { scen_fram() } else { fframes::svgr!(<g>
            {troll}
            {if lager_pa() { forgrund(t, &cam, kam_d, self.kam_pos(t).y) } else { Svgr::empty() }}
            {vinj}
            {over}
            {if lager_pa() { blad_rida(ctx, t) } else { Svgr::empty() }}
            {ring}
            </g>) }}
        </svg>)
    }
}
