//! 092 Kritan överraskar med färger (v2 "Picknickkorgen") i fframes: 2D-scenen ur scener/rummet/index.html porterad till Rust
//! (Sanna 2026-12-18: "rebuild in rust"). Samma rum, papper, korg, filt, saker, kanin, kritan och kamera; tiderna, replikerna
//! och händelserna ur storyboard/rader.mjs (node fframes/hamta.mjs → data/rader.json).
//!
//! Feedback 2026-12-18 på förhandsvisningen (renderad 00:51) inbyggd här:
//!   0:17 "lower music": ABC-bädden 0,22 → 0,11 (−6 dB).
//!   0:37 "better drawing": äpplets teckning ritad om efter bilden (rund kropp, stjälk, blad med mittnerv, glans) i stället för
//!        den taggiga konturen där stjälken och bladet var ett enda drag.
//!   0:46 "remove clock ticking": hemmaljudet (hemmaljud-1, där klockan tickar) är borta.
//!   0:52 "make the red color big first and then small in the row": färgmärket slås upp stort bredvid saken på färgordet,
//!        står 1 s och flyger sedan i en båge och krymper till sin plats i raden.
//!   0:54 "make basket much larger, and maybe things can go inside basket": korgen 1,45 × (förut 0,86), och sakerna sjunker
//!        ner i den så att de inte syns (de åker över kanten och ner, inte genom sidan). Grodan sitter kvar på kanten.
//!
//! Feedback 2026-12-18 på v3 (renderad 17:30):
//!   1:29 "lower music": ABC-bädden 0,11 → 0,05 (−7 dB till), i hela scenen (bädden är lika stark hela tiden, inget ställe sticker ut).
//!   1:53 "polish all drawings": banan, groda, glass, druvor och nalle ritade om efter bilderna (se drag()); alla åtta lagda ovanpå
//!        sina bilder och kontrollerade, nallens kontur ritad för hand (den spårade hade hack) och öronens ringar flyttade till öronen.
//!
//! Feedback 2026-12-22 på renderingen 19/12 23:26:
//!   1:35 "avoid banana peeking through at bottom under basket": sakerna i korgen klipps av korgens insida (ikorgen).
//!   1:53, 3:30 "much more detailed": alla teckningar omgjorda del för del, i tre tjocklekar med kritskugga (teckningar.py), och de får längre tid.
//!   2:35 "improve eating animation": moroten äts i en egen närbild (vy "ata"): tassen, tandmärkena, tuggandet, smulorna.
//!   "remove the blanket", "blueberries": filten är borta, det blå är tre blåbär (dela-bar.py delar bilden så att kaninen kan smaka ett).
//!   4:29 "dont have the bg change color on egg": samma papper och vägg hela filmen.
//!
//! QA 2026-12-23: 3:38 och 4:47 kaninen blundar glatt i stället för halvt; 4:47 armarna runt nallen (kram_armar);
//!   5:09 ägget vitt med grå skugga (vitt-agg.py).
//!
//! Rendera (härifrån): bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../scener/rummet/rummet.mp4
//!   och cargo run --release -- audio render -o ../scener/rummet/rummet-effekter.wav   (samma filnamn som Playwright-scenen)
//!   Språken: -- --sprak en|de|pl före render/audio, data/rader-<språk>.json (hamta.mjs --sprak), filerna rummet-<språk>.mp4 och -effekter.wav
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::kanel;
use kritan::klistermarke;
use kritan::kritan_ritar::{self as kr, Drag, Tider};
use kritan::ljud::{self, Ljud};
use kritan::rigg::{Ansikte, Blinka, Pose, Rigg};
use kritan::sak::{Innehall, Sak};
use serde_json::{Value, json};
use std::f64::consts::PI;

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
type P = [f64; 2];

// ---- små hjälpare (som i index.html) ----
fn kl(k: f64) -> f64 { k.clamp(0., 1.) }
fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
fn mjuk(k: f64) -> f64 { let k = kl(k); k * k * (3. - 2. * k) }
fn del(a: f64, b: f64, t: f64) -> f64 { mjuk((t - a) / (b - a)) }
fn bump(a: f64, b: f64, t: f64) -> f64 { if t <= a || t >= b { 0. } else { (PI * (t - a) / (b - a)).sin() } }
fn f1(x: f64) -> String { format!("{:.1}", x) }
fn f3(x: f64) -> String { format!("{:.3}", x) }
/// en ellips som fyra kurvor (kritan_ritar mäter inte bågkommandon): vänster → ner → höger → upp → vänster, som JS ring()
/// en halvcirkel över (x, y) som två kurvor, från vänster (medsols) eller från höger (motsols)
fn halv(x: f64, y: f64, r: f64, fran_vanster: bool) -> String {
    let k = 0.5523 * r;
    if fran_vanster { format!("C{} {} {} {} {x} {} C{} {} {} {} {} {y}", x - r, y - k, x - k, y - r, y - r, x + k, y - r, x + r, y - k, x + r) }
    else { format!("C{} {} {} {} {x} {} C{} {} {} {} {} {y}", x + r, y - k, x + k, y - r, y - r, x - k, y - r, x - r, y - k, x - r) }
}

// ---- mått (1920 × 1080) ----
const DS: f64 = 0.9;
const GOLV: f64 = 1012.;
const KAN0: P = [380., GOLV];
const SVART: f64 = 0.6;
const PAP: (f64, f64, f64, f64) = (760., 110., 900., 580.);
const PAP_MITT: P = [PAP.0 + PAP.2 / 2., PAP.1 + PAP.3 * 0.52];
const SAK_STOR: f64 = 440.;
const VANT: P = [PAP.0 + PAP.2 - 60., PAP.1 + 80.];
const RAD_Y: f64 = 64.;
const RAD_D: f64 = 70.;
fn rad_x(i: usize) -> f64 { PAP.0 + 70. + i as f64 * 95. }
/// färgmärket stort först (feedback 0:52): uppe till vänster på papperet, bredvid saken
const STOR_MARKE: P = [868., 228.];
const STOR_D: f64 = 175.;
/// korgen (feedback 0:54: mycket större): botten mitt, skala
const KORG: P = [900., 1040.];
const KS: f64 = 1.45;
const KORG_W: f64 = 300. * KS;
const KORG_WB: f64 = 250. * KS;
const KORG_H: f64 = 150. * KS;
const KORG_RY: f64 = 28. * KS;
const KORG_TOPP: f64 = KORG[1] - KORG_H;
const BAGE: [&str; 6] = ["#D9412B", "#EE8A2B", "#F2C230", "#5E9E3A", "#3C86D0", "#8A55B5"];
/// regnbågen till höger om kaninen (feedback 1:53 i v3: förut 960/700, då gick vänstra foten, linjen och kritan över kaninens ansikte)
const BX: f64 = 1270.;
const BY: f64 = 822.;
const BR: f64 = 580.;
const BB: f64 = 34.;
const BI: f64 = BR - 6. * BB;
const LINJE: &str = "#3a2c28";   // neutral kritlinje (godkänt avsteg: linjen får inte avslöja färgen)
const BRED: f64 = 12.;
/// moroten i kaninens tass: riggpx per bildpx, vinkeln (spetsen snett upp mot munnen), var den är avbiten efter varje tugga; munnen i riggpx
const MOROT_S: f64 = 0.42;
const MOROT_V: f64 = -115.;
const MOROT_X: [f64; 4] = [945., 765., 590., 410.];
const MUN: P = [512., 466.];
/// nallen på golvet och kritan på picknicken: till höger om den större korgen
const NALLE_GOLV: P = [1262., GOLV - 104.];
const KRITA_PLATS: P = [1432., 902.];
/// ABC-bädden (feedback 0:17: lägre, 0,22 → 0,11; feedback 1:29 i v3: ännu lägre, 0,11 → 0,05, −7 dB; bädden är jämn,
/// så hela scenen sänks, inte bara 1:29; 2026-12-22 halverad igen, 0,05 → 0,025)
const BADD_VOL: f64 = 0.025;

// ---- sakerna ----
/// [namn, bild i media/, w, h]
const SAKER: [(&str, &str, [f64; 2]); 9] = [
    ("bar", "blabar-klunga.png", [849., 760.]), ("applet", "applet-rott-v3-tunn.png", [729., 836.]), ("banan", "banan-v2-tunn.png", [1659., 1535.]), ("groda", "groda-abc.png", [785., 682.]),
    ("morot", "morot.png", [1024., 572.]), ("glass", "glass-rosa.png", [252., 427.]), ("druvor", "druvor-tunn.png", [752., 900.]),
    ("nalle", "nalle-v2-ljus-tunn.png", [848., 856.]), ("agg", "agg-abc.png", [620., 834.]),
];
/// teckningarna: konturen, detaljerna och kritskuggan per sak som [bana, tjocklek], ritade efter bilderna (feedback 1:53 och 3:30:
/// "much more detailed"). Källan är teckningar.py, som skriver data/teckningar.json
fn drag(j: &Value, n: &str) -> Vec<(String, f64)> {
    j[n].as_array().unwrap().iter().map(|x| (x[0].as_str().unwrap().to_string(), x[1].as_f64().unwrap())).collect()
}
/// detaljernas och kritskuggans tjocklek mot konturen (som i teckningar.py)
const DETALJ: f64 = 0.72;
/// var i korgen sakerna ligger: [dx från korgens mitt, storlek, rot]; feedback 0:54: helt nere i korgen (toppen under framkanten)
const I_KORG: [(&str, f64, f64, f64); 6] = [("druvor", -80., 128., 8.), ("applet", 60., 116., -10.), ("glass", -10., 150., 16.), ("banan", 20., 190., -24.), ("agg", 90., 96., 12.), ("bar", -20., 110., 0.)];
const I_ORDNING: [&str; 6] = ["bar", "druvor", "applet", "glass", "banan", "agg"];
const GLADA: [&str; 7] = ["glad", "jatteglad", "fnissig", "stolt", "kawaii", "skrattar", "ivrig"];

/// en ritning: dragen mätta som i webbläsaren, rutan och var varje drag slutar (andel av hela ritandet, med glidningarna)
struct Ritning { drag: Vec<Drag>, ruta: [f64; 4], gr: Vec<f64> }
impl Ritning {
    fn ny(d: &[(String, f64)]) -> Self {
        let (mut drag, ruta) = kr::mat(&d.iter().map(|x| x.0.clone()).collect::<Vec<_>>());
        for (x, (_, b)) in drag.iter_mut().zip(d) { x.bred = *b; }
        let (mut acc, mut slut) = (0., vec![]);
        for i in 0..drag.len() {
            if i > 0 { let dist = (drag[i].a[0] - drag[i - 1].b[0]).hypot(drag[i].a[1] - drag[i - 1].b[1]); if dist > 4. { acc += 0.4 + dist / 700.; } }
            acc += drag[i].l / 300.; slut.push(acc);
        }
        Self { drag, ruta, gr: slut.iter().map(|x| x / acc).collect() }
    }
}
struct Teckning { namn: &'static str, bild: &'static str, wh: [f64; 2], bbox: [f64; 4], rit: Ritning }

/// en sak i scenen: bildens px → scenen (sakT)
struct Tr { s: f64, cx: f64, cy: f64, mx: f64, my: f64, rot: f64 }
impl Tr {
    fn ny(b: [f64; 4], cx: f64, cy: f64, stor: f64, rot: f64) -> Self {
        Tr { s: stor / (b[2] - b[0]).max(b[3] - b[1]), cx, cy, mx: (b[0] + b[2]) / 2., my: (b[1] + b[3]) / 2., rot }
    }
    fn t(&self) -> String { format!("translate({} {}) rotate({}) scale({:.4}) translate({} {})", f1(self.cx), f1(self.cy), f1(self.rot), self.s, f1(-self.mx), f1(-self.my)) }
    fn i(&self, [px, py]: P) -> P {
        let (c, si) = (self.rot.to_radians().cos(), self.rot.to_radians().sin());
        [self.cx + self.s * ((px - self.mx) * c - (py - self.my) * si), self.cy + self.s * ((px - self.mx) * si + (py - self.my) * c)]
    }
}

#[derive(Default, Clone)]
struct Ev { rit: Vec<(f64, f64, i64)>, fyll: Vec<(f64, Option<String>)>, flytt: Vec<(f64, f64, String, f64)>, vanta: Option<f64>, ut: Option<f64> }
struct Rad { id: String, vy: String, s: f64, d: f64, sak: String, malin: Vec<(usize, f64)> }

/// fargLage: bas = senaste klara fyllningen, ny = den som växer just nu (färg, 0–1), forsta = första fyllningens förlopp
struct FargLage { bas: Option<String>, ny: Option<(String, f64)>, forsta: f64 }

#[derive(Default)]
struct Lager<'a> { platta: Vec<Svgr<'a>>, papper: Vec<Svgr<'a>>, golv: Vec<Svgr<'a>>, figurer: Vec<Svgr<'a>>, korgbak: Vec<Svgr<'a>>, ikorg: Vec<Svgr<'a>>,
    korgfram: Vec<Svgr<'a>>, saker: Vec<Svgr<'a>>, krita: Vec<Svgr<'a>> }

#[derive(Clone, Copy, PartialEq)]
enum Lag { Saker, Ikorg }

/// tillval för en sak (sak() i index.html)
#[derive(Clone, Copy)]
struct SakOpt { rot: f64, sx: f64, sy: f64, linje: bool, klipp: Option<f64> }
const OPT: SakOpt = SakOpt { rot: 0., sx: 1., sy: 1., linje: false, klipp: None };

/// sakens läge: mitt, storlek, rot, var (plats eller "luft"), förloppet i luften, flygningens start- och målplats
struct Lage { x: f64, y: f64, stor: f64, rot: f64, var: String, u: f64, fran: String, dit: String }

struct Skutt { pos: P, luft: bool, u: f64, strack: f64 }

pub struct Rummet {
    rader: Vec<Rad>,
    rost: Vec<(String, f64)>,
    rostmapp: String,
    farger: Vec<(String, String)>,   // (sak, hex) i ordning
    saker: Vec<Teckning>,
    regn_rit: Ritning,
    ev: Vec<(String, Ev)>,
    t_nick: f64, t_rulla: f64, t_krita_filt: f64,
    bett: Vec<f64>,
    /// blåbäret flyger in i munnen: [från, till] s in i raden bar-smaka
    smak: [f64; 2],
    duration: f64,
    rigg: Rigg,
    blink: Blinka,
    ljud: Vec<Ljud>,
}

impl Default for Rummet { fn default() -> Self { Self::new(None) } }

impl Rummet {
    /// `sprak`: None = svenska, annars data/rader-<språk>.json (längder, tider, röstmapp och ljud ur hamta.mjs --sprak)
    pub fn new(sprak: Option<&str>) -> Self {
        let fil = format!("{}/data/rader{}.json", env!("CARGO_MANIFEST_DIR"), sprak.map_or(String::new(), |s| format!("-{s}")));
        let j: Value = serde_json::from_str(&std::fs::read_to_string(&fil).unwrap_or_else(|e| panic!("{fil}: {e} (node fframes/hamta.mjs)"))).expect("raderna");
        let rost: Vec<(String, f64)> = j["ROST"].as_array().unwrap().iter().map(|r| (r[0].as_str().unwrap().to_string(), r[1].as_f64().unwrap())).collect();
        let mut acc = 0.;
        let mut rader = vec![];
        let mut ev: Vec<(String, Ev)> = vec![];
        let (mut bett, mut smak) = (vec![], [0.; 2]);
        let (mut t_nick, mut t_rulla, mut t_krita_filt) = (0., 1e9, 1e9);
        fn e<'e>(ev: &'e mut Vec<(String, Ev)>, n: &str) -> &'e mut Ev {
            if let Some(i) = ev.iter().position(|x| x.0 == n) { &mut ev[i].1 } else { ev.push((n.to_string(), Ev::default())); &mut ev.last_mut().unwrap().1 }
        }
        for r in j["RADER"].as_array().unwrap() {
            let (d, s) = (r["d"].as_f64().unwrap(), acc);
            acc += d;
            for x in r["ev"].as_array().unwrap() {
                let a = x.as_array().unwrap();
                let (typ, n) = (a[0].as_str().unwrap(), a[1].as_str().unwrap_or(""));
                let fl = |i: usize| a[i].as_f64().unwrap();
                match typ {
                    "rit" => e(&mut ev, n).rit.push((s + fl(2), s + fl(3), a[4].as_i64().unwrap())),
                    "fyll" => e(&mut ev, n).fyll.push((s + fl(2), a[3].as_str().map(String::from))),
                    "flytt" => e(&mut ev, n).flytt.push((s + fl(2), fl(3), a[4].as_str().unwrap().to_string(), fl(5))),
                    "vanta" => { let x = e(&mut ev, n); if x.vanta.is_none() { x.vanta = Some(s + fl(2)); } }
                    "ut" => { let x = e(&mut ev, n); if x.ut.is_none() { x.ut = Some(s + fl(2)); } }
                    "bett" => bett = (2..a.len()).map(fl).collect(),   // s in i raden
                    "smaka" => smak = [fl(2), fl(3)],
                    "nick" => t_nick = s + fl(1),
                    "rulla" => t_rulla = s + fl(1),
                    "krita-filt" => t_krita_filt = s + fl(1),
                    _ => {}
                }
            }
            rader.push(Rad { id: r["id"].as_str().unwrap().into(), vy: r["vy"].as_str().unwrap_or("").into(), s, d, sak: r["sak"].as_str().unwrap_or("").into(),
                malin: r["malin"].as_array().unwrap().iter().map(|m| (m[0].as_u64().unwrap() as usize, m[1].as_f64().unwrap())).collect() });
        }
        let duration = acc + SVART;
        let teck: Value = serde_json::from_str(include_str!("../data/teckningar.json")).expect("data/teckningar.json (uv run fframes/teckningar.py)");
        let saker = SAKER.iter().map(|&(namn, bild, wh)| {
            let k = &j["KONTUR"][namn];
            let bbox: Vec<f64> = k["bbox"].as_array().unwrap().iter().map(|v| v.as_f64().unwrap()).collect();
            Teckning { namn, bild, wh, bbox: [bbox[0], bbox[1], bbox[2], bbox[3]], rit: Ritning::ny(&drag(&teck, namn)) }
        }).collect();
        // regnbågen: ytterbågen och innerbågen i ett drag, sedan alla fem randkanterna, varannan från vänster och varannan från höger
        let mut regn = vec![(format!("M{} {BY} {} L{} {BY} {} Z", BX - BR, halv(BX, BY, BR, true), BX + BI, halv(BX, BY, BI, false)), 1.)];
        for i in 1..6 { let (r, v) = (BR - i as f64 * BB, i % 2 == 1); regn.push((format!("M{} {BY} {}", if v { BX - r } else { BX + r }, halv(BX, BY, r, v)), DETALJ)); }
        let regn_rit = Ritning::ny(&regn);
        let farger = j["FARGER"].as_array().unwrap().iter().map(|f| (f["sak"].as_str().unwrap().to_string(), f["hex"].as_str().unwrap().to_string())).collect();
        let mut v = Rummet { rader, rost, rostmapp: j["ROSTMAPP"].as_str().unwrap().into(), farger, saker, regn_rit, ev, t_nick, t_rulla, t_krita_filt, bett, smak,
            duration, rigg: Rigg::kanel(), blink: Blinka::new(92), ljud: vec![] };
        v.ljud = ljud::las(&v.ljudlista(&j), ROT);
        v
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "farger092") }

    // ---- ljudet (ljud() i index.html), utan hemmaljudet (feedback 0:46) och med bädden lägre (0:17) ----
    fn ljudlista(&self, j: &Value) -> String {
        let e = "assets/ljud/effekter/";
        let vol = |f: &str| { let n = f.rsplit('/').next().unwrap(); if n.starts_with("kanin-") || n.starts_with("glitter") || n.starts_with("pling") { 0.85 } else { 1. } };
        let mut ut = vec![];
        for (r, rj) in self.rader.iter().zip(j["RADER"].as_array().unwrap()) {
            for &(n, o) in &r.malin {
                let fil = &self.rost[n - 1].0;
                let fil = match fil.strip_prefix("../") { Some(x) => format!("assets/ljud/roster/{x}.m4a"), None => format!("assets/ljud/roster/{}/{fil}.m4a", self.rostmapp) };
                ut.push(json!({ "t": r.s + o, "fil": fil, "vol": 2.5 }));
            }
            for l in rj["ljud"].as_array().unwrap() {
                let f = l[0].as_str().unwrap();
                let k = l.get(2).and_then(|v| v.as_f64()).map_or(1., |v| v / 0.7);
                let mut x = json!({ "t": r.s + l[1].as_f64().unwrap(), "fil": format!("{e}{f}.m4a"), "vol": vol(f) * k });
                if let Some(langd) = l.get(3).and_then(|v| v.as_f64()) { x["langd"] = json!(langd); x["fade"] = json!(0.4); x["loop"] = json!(f.contains("krita-ritar")); }
                ut.push(x);
            }
        }
        ut.push(json!({ "t": 0, "fil": "assets/ljud/musik/abc-bad-lang.m4a", "vol": BADD_VOL / 0.7, "loop": true, "langd": self.duration - SVART, "fade": 2.0 }));
        ut.retain(|c| c["t"].as_f64().unwrap() < self.duration);
        serde_json::to_string(&ut).unwrap()
    }

    // ---- uppslag ----
    fn rr(&self, id: &str) -> &Rad { self.rader.iter().find(|r| r.id == id).unwrap_or_else(|| panic!("raden {id}")) }
    fn ln(&self, n: usize) -> f64 { self.rost[n - 1].1 }
    fn ev(&self, n: &str) -> Option<&Ev> { self.ev.iter().find(|x| x.0 == n).map(|x| &x.1) }
    fn sak_i(&self, n: &str) -> usize { self.saker.iter().position(|s| s.namn == n).unwrap() }
    fn hex(&self, sak: &str) -> Option<&str> { self.farger.iter().find(|f| f.0 == sak).map(|f| f.1.as_str()) }

    fn rit_k(&self, n: &str, gr: &[f64], t: f64) -> f64 {
        let Some(e) = self.ev(n) else { return 0. };
        if e.rit.is_empty() || t < e.rit[0].0 { return 0.; }
        let mut k0 = 0.;
        for &(a, b, till) in &e.rit {
            let k1 = if till < 0 { 1. } else { gr[till as usize] };
            if t < a { return k0; }
            if t < b { return lerp(k0, k1, kr::ritfart((t - a) / (b - a))); }
            k0 = k1;
        }
        k0
    }
    fn farg_lage(&self, n: &str, t: f64) -> FargLage {
        let f: Vec<&(f64, Option<String>)> = self.ev(n).map_or(vec![], |e| e.fyll.iter().filter(|x| t >= x.0).collect());
        let (mut bas, mut ny) = (None, None);
        for (a, fel) in &f { let k = (t - a) / 0.8; let farg = fel.clone().unwrap_or_else(|| "ratt".into()); if k >= 1. { bas = Some(farg); } else { ny = Some((farg, k)); } }
        FargLage { bas, ny, forsta: f.first().map_or(0., |x| kl((t - x.0) / 0.8)) }
    }
    fn krita_t(&self, n: &str) -> Tider {
        let e = self.ev(n).unwrap();
        let (r0, r1) = (e.rit[0].0, e.rit.last().unwrap().1);
        let v = e.vanta.unwrap_or(r1 + 0.2).max(r1 + 0.05);
        let u = e.ut.unwrap_or(1e9);
        Tider { inn: [r0 - 0.7, r0], rit: [r0, r1], vanta: [v, v + 0.8], ut: [u, u + 0.8] }
    }
    fn i_fig(&self, [x, fot]: P, [px, py]: P) -> P { [x + (px - 512.) * DS, fot + (py - kanel::FOTTER) * DS] }

    /// PLATS[var](sak): [mitt x, mitt y, storlek, rot]
    fn plats(&self, var: &str, n: &str) -> [f64; 4] {
        match var {
            "korg" => { let &(_, dx, st, r) = I_KORG.iter().find(|x| x.0 == n).unwrap(); [KORG[0] + dx, KORG_TOPP + KORG_RY * 1.1 + st / 2., st, r] }
            "kant" => [KORG[0] + 0.36 * KORG_W, KORG_TOPP - 66., 150., 0.],
            "hand" => { let h = self.i_fig(KAN0, [870., 600.]); [h[0] + 20., h[1] - 10., 230., -22.] }
            "famn" => { let k = KAN0; [k[0], GOLV - 222., 240., 0.] }
            "golv" => [NALLE_GOLV[0], NALLE_GOLV[1], 210., 0.],
            "visa" => { let h = self.i_fig(KAN0, [880., 560.]); [h[0] + 60., h[1] - 40., if n == "banan" { 230. } else { 190. }, if n == "banan" { -20. } else { 0. }] }
            _ => [PAP_MITT[0], PAP_MITT[1], SAK_STOR, 0.],
        }
    }
    fn sak_lage(&self, n: &str, t: f64) -> Lage {
        let (mut var, mut fran) = ("papper".to_string(), self.plats("papper", n));
        for (a, d, dit, h) in self.ev(n).map_or(&[][..], |e| &e.flytt[..]) {
            if t < *a { break; }
            let mal = self.plats(dit, n);
            if t < a + d {   // lyfter (en femtedel av tiden: större) och flyger i en båge
                let u = (t - a) / d;
                let lyft = (u / 0.25).min(1.);
                let [x, y, s, r] = if u < 0.2 { [fran[0], fran[1] - 14. * lyft, fran[2] * (1. + 0.06 * lyft), fran[3] - 4. * lyft] } else {
                    let w = kl((u - 0.2) / 0.8); let m = 0.75 * w + 0.25 * mjuk(w);
                    [lerp(fran[0], mal[0], m), lerp(fran[1], mal[1], m) - h * (PI * w).sin(), lerp(fran[2], mal[2], m), lerp(fran[3], mal[3], m)] };
                return Lage { x, y, stor: s, rot: r, var: "luft".into(), u, fran: var, dit: dit.clone() };
            }
            var = dit.clone(); fran = mal;
        }
        Lage { x: fran[0], y: fran[1], stor: fran[2], rot: fran[3], var, u: 1., fran: String::new(), dit: String::new() }
    }
    fn landat(&self, n: &str, t: f64) -> f64 { let mut s = -1.; for (a, d, _, _) in self.ev(n).map_or(&[][..], |e| &e.flytt[..]) { if t >= a + d { s = a + d; } } s }

    // ---- kaninens rörelser ----
    fn ff(&self, n: &str) -> Ansikte { let mut f = kanel::ny_uttryck(&self.rigg, n); if GLADA.contains(&n) { f.glad = [0., 0.]; } f }
    /// kaninen vid t: (fötterna, ansiktet, posen, i luften), med andningen (liv) när den står
    fn kanin_lage(&self, t: f64) -> (P, Ansikte, Pose, bool) {
        let r = &self.rader[self.rader.iter().rposition(|x| x.s <= t).unwrap_or(0)];
        let (pos, f, p, luft) = self.kanin_vy(r, t - r.s, t, KAN0);
        (pos, f, if luft { p } else { liv(&p, t) }, luft)
    }
    /// när rätt färg börjar fyllas i raden (s in i raden), eller när fel färg gör det
    fn fyll_tl(&self, r: &Rad, fel: bool) -> f64 { self.ev(&r.sak).and_then(|e| e.fyll.iter().find(|x| x.1.is_some() == fel && x.0 >= r.s - 0.01)).map_or(0., |x| x.0 - r.s) }
    fn fft(&self, n: &str, titt: P) -> Ansikte { let mut f = self.ff(n); f.titt = titt; f }
    fn pp(&self) -> Pose { self.rigg.pose0() }
    fn vink(&self, tl: f64, rikt: f64) -> Pose { let mut p = self.pp(); p.luta = -3.; p.rikt = rikt; p.armar = [0., 86. + 14. * (2. * PI * 1.1 * tl).sin()]; p }

    // ---- bilden ----
    fn rita<'a>(&'a self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let mut l = Lager::default();
        let r = &self.rader[self.rader.iter().rposition(|x| x.s <= t).unwrap_or(0)];
        let tl = t - r.s;
        let kan = KAN0;

        // kameran: klipp mellan utsnitten, i väntan kryper den sakta in
        let pz = |z: f64| [z, PAP_MITT[0] + 70., PAP.1 + PAP.3 / 2.];
        let halv = [1.32, kan[0] + 300., GOLV - 380.];
        let nara = [1.95, kan[0] + 30., GOLV - 500.];
        let hel = [1., 960., 540.];
        let kam: [f64; 3] = match r.vy.as_str() {
            "hej" | "picknick" | "regn-ritar" | "regn-vanta" | "regn-fyll" | "hejda" => hel,
            "korg" | "nej" | "ge" | "pekar" | "kram" | "plocka" => halv,
            "ata" | "smaka" => [1.75, kan[0] + 40., GOLV - 400.],
            "tom" => [1.55, kan[0] + 260., GOLV - 330.],
            "kritan-kommer" | "in" => [1.04, 1000., 520.],
            "ritar" | "boll" | "vet-redan" => [1.08, 1010., 530.],
            "ritar-nara" | "fyll" => pz(1.42),
            "fel" => [1.18, 900., 458.],   // tvåbild: kaninens min syns när fel färg kommer (rycker till, blir skeptisk)
            "vanta" => pz(lerp(1.42, 1.55, del(0., r.d, tl))),
            "fraga" => pz(lerp(1.42, 1.52, del(0., r.d, tl))),
            "namn" | "mmm" | "hejda-nara" => nara,
            "groda-hopp" => [1.04, 1000., 560.],
            "tillkorg" => [1.04, 990., 560.],
            "plocka-groda" => [1.6, KORG[0] + 0.3 * KORG_W, KORG_TOPP - 40.],
            "regn-tack" => [1.12, 1010., 560.],   // regnbågen flyttad åt höger (1:53 i v3): hela bågen och kaninen i bild
            _ => hel,
        };
        let zoom: f64 = kam[0];
        let tx = (1920. - 1920. * zoom).max((960. - kam[1] * zoom).min(0.));
        let ty = (1080. - 1080. * zoom).max((540. - kam[2] * zoom).min(0.));
        let ks = 0.33 / zoom.sqrt();   // kritaSkala
        let lw = BRED / zoom.sqrt();   // linjens bredd i scenens px

        self.rum(&mut l, t);

        self.papper(&mut l, t);

        // färgmärkena: stort först bredvid saken, sedan litet i raden (feedback 0:52)
        for (i, (sak, hex)) in self.farger.iter().enumerate() {
            let Some(tf) = self.ev(sak).and_then(|e| e.fyll.iter().find(|x| x.1.is_none())).map(|x| x.0) else { continue };
            if t < tf + 0.6 { continue; }
            let t0 = tf + 0.9;
            let u = mjuk((t - t0 - 1.0) / 0.6);
            let (x, y, d) = (lerp(STOR_MARKE[0], rad_x(i), u), lerp(STOR_MARKE[1], RAD_Y, u) - 70. * (PI * u).sin(), lerp(STOR_D, RAD_D, u));
            l.krita.push(klistermarke::skiva(t, x, y, d, t0, 1e9, hex, [-5., 4., -4., 5.][i % 4], true));
        }

        // regnbågen på väggen
        if let Some(e) = self.ev("regn") { if t >= e.rit[0].0 {
            let k = self.rit_k("regn", &self.regn_rit.gr, t);
            let fl = self.farg_lage("regn", t);
            let fyll = fl.ny.as_ref().map_or(if fl.bas.is_some() { 1. } else { 0. }, |x| x.1);
            for (i, c) in BAGE.iter().enumerate() {
                let u = kl(fyll * 6. - i as f64 * 0.8); if u <= 0. { continue; }
                let rr = BR - BB / 2. - i as f64 * BB;
                let len = PI * rr;
                l.platta.push(svgr!(<path d={format!("M{} {BY} A{rr} {rr} 0 0 1 {} {BY}", BX - rr, BX + rr)} stroke-dasharray={format!("{:.1} {:.1}", mjuk(u) * len, 2. * len)}
                    fill="none" stroke={*c} stroke-width={BB + 1.} />));
            }
            if fyll >= 1. {
                l.platta.push(svgr!(<path d={format!("M{} {BY} A{} {} 0 0 1 {} {BY} M{} {BY} A{} {} 0 0 1 {} {BY}", BX - BR - 5., BR + 5., BR + 5., BX + BR + 5., BX - BI + 5., BI - 5., BI - 5., BX + BI - 5.)}
                    fill="none" stroke="#fff" stroke-width="9" />));
            }
            let tt = self.krita_t("regn");
            let mid = [BX - BR, BY];
            if k > 0. && fyll < 1. {
                let rb = kr::bana("regn", &self.regn_rit.drag, self.regn_rit.ruta, LINJE, k, t, lw);
                if let Some(h) = rb.html { l.platta.push(svgr!(<g opacity={format!("{:.2}", kr::linje_opacitet(fl.forsta))}>{h}</g>)); }   // på väggen: bakom kaninen och korgen, som färgen
                self.krita(ctx, &mut l, t, &tt, rb.start, rb.spets, rb.slut, [1640., 240.], None, ks, 0.);
            } else if fyll >= 1. || k >= 1. {
                self.krita(ctx, &mut l, t, &tt, mid, mid, mid, [1640., 240.], None, ks, 0.);
            }
            if fyll > 0. { l.krita.push(kr::gnistor(BX, BY - 0.75 * BR, 0.9 * BR, t - e.fyll[0].0, 7, 54.)); }
        } }

        // korgen: studsar till när en sak landar i den och när kaninen visar den
        let t_korg = self.rr("i2").s + 0.5 + self.ln(2);
        let mut gung = [1., 1.];
        for n in I_ORDNING.iter().chain(["groda"].iter()) { let ld = self.landat(n, t); if ld > 0. && t - ld < 0.35 { let b = bump(ld, ld + 0.35, t); gung = [1. + 0.05 * b, 1. - 0.07 * b]; } }
        if t >= t_korg && t < t_korg + 0.5 { let b = bump(t_korg, t_korg + 0.5, t); gung = [1. + 0.04 * b, 1. + 0.08 * b]; }
        self.korg(&mut l, [KORG[0], KORG[1] - 26. * bump(t_korg, t_korg + 0.45, t)], gung, zoom);
        for n in I_ORDNING { let q = self.sak_lage(n, t); if q.var == "korg" { self.sak(ctx, &mut l, Lag::Ikorg, n, q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom); } }

        // kritan i introt: kommer in, nickar (ja!), står kvar tills äpplet börjar ritas
        let i4 = self.rr("i4").s;
        if r.vy == "kritan-kommer" || self.ev("applet").is_some_and(|e| t < e.rit[0].0 && t >= i4) {
            let a = i4 + 0.3 + self.ln(4) - 0.4;
            let nk = 16. * (bump(self.t_nick, self.t_nick + 0.35, t) + bump(self.t_nick + 0.4, self.t_nick + 0.75, t));
            let tt = Tider { inn: [a, a + 0.8], rit: [a + 0.8, a + 0.8], vanta: [a + 0.8, a + 0.81], ut: [1e9, 1e9] };
            self.krita(ctx, &mut l, t, &tt, VANT, VANT, VANT, VANT, None, ks, nk);
        }

        // saken på papperet (teckningen och färgen) och kritan; i famnen; i luften
        for s in &self.saker {
            let n = s.namn;
            let Some(e) = self.ev(n) else { continue };
            if e.rit.is_empty() || t < e.rit[0].0 - 0.7 { continue; }
            let q = self.sak_lage(n, t);
            match q.var.as_str() {
                "papper" => {
                    let pts = self.sak(ctx, &mut l, Lag::Saker, n, q.x, q.y, q.stor, SakOpt { linje: true, ..OPT }, t, zoom);
                    let tt = self.krita_t(n);
                    let fran = if n == "applet" { Some(VANT) } else { None };
                    if t < tt.ut[1] {
                        let [st, sp, sl] = pts.unwrap_or([VANT, VANT, VANT]);
                        self.krita(ctx, &mut l, t, &tt, st, sp, sl, VANT, fran, ks, 0.);
                    }
                    if let Some(tf) = e.fyll.iter().filter(|x| t >= x.0).last() { if t < tf.0 + 1.8 { l.krita.push(kr::gnistor(q.x, q.y, SAK_STOR * 0.55, t - tf.0, 5, 44.)); } }
                }
                "famn" => {   // vaggar med kaninen
                    let mut f = Lager::default(); self.sak(ctx, &mut f, Lag::Saker, n, q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom);
                    l.saker.push(svgr!(<g transform={format!("rotate({:.3} {} {GOLV})", self.kram(t)[1], KAN0[0])}>{f.saker}</g>));
                }
                "luft" => {
                    // feedback 0:54: på väg ner i korgen (eller upp ur den) ritas saken bakom korgens framsida när den är under kanten,
                    // så att den åker över kanten och ner, aldrig genom sidan
                    let vid_korg = (q.dit == "korg" || q.fran == "korg") && (q.x - KORG[0]).abs() < KORG_W / 2. && q.y + q.stor / 2. > KORG_TOPP + KORG_RY;
                    if vid_korg { self.sak(ctx, &mut l, Lag::Ikorg, n, q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom); } else {
                        let lyft = (q.u / 0.25).min(1.);
                        l.saker.push(svgr!(<ellipse cx={f1(q.x + 18.)} cy={f1(q.y + 26.)} rx={f1(q.stor * 0.42)} ry={f1(q.stor * 0.46)} fill="#2a1a0a" opacity={f3(0.18 * lyft)} filter="url(#lyftskugga)" />));
                        self.sak(ctx, &mut l, Lag::Saker, n, q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom);
                    }
                }
                _ => {}
            }
        }
        if r.vy == "kram" { let [k, luta] = self.kram(t); if k > 0. {
            l.saker.push(svgr!(<g transform={format!("rotate({luta:.3} {} {GOLV})", KAN0[0])}>{self.kram_armar(ctx, k)}</g>));
        } }
        // grodan på korgkanten (studsar när den kväkar i picknicken), nallen på filten, moroten i handen
        { let q = self.sak_lage("groda", t); if q.var == "kant" {
            let b = if r.vy == "plocka-groda" { bump(0.1, 0.5, tl) + bump(0.75, 1.15, tl) } else { 0. };
            let ld = self.landat("groda", t); let s2 = if ld > 0. { bump(ld, ld + 0.3, t) } else { 0. };
            self.sak(ctx, &mut l, Lag::Saker, "groda", q.x, q.y - 50. * b, q.stor, SakOpt { sx: 1. + 0.06 * s2, sy: 1. - 0.08 * s2 + 0.05 * b, ..OPT }, t, zoom);
        } }
        { let q = self.sak_lage("nalle", t); if q.var == "golv" {
            l.golv.push(skugga(q.x, q.y + q.stor / 2. - 4., q.stor * 0.4, 0.12));
            self.sak(ctx, &mut l, Lag::Saker, "nalle", q.x, q.y, q.stor, OPT, t, zoom);
        } }
        if r.vy == "ge" { let q = self.sak_lage("morot", t); if q.var == "hand" {
            self.sak(ctx, &mut l, Lag::Saker, "morot", q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom);
        } }

        // kaninen
        let (pos, f, p, luft) = self.kanin_lage(t);
        // nya stilen (Sanna 2026-12-23, "update to latest kanel"): öronens och svansens spetsar följer efter rörelsen, hoppen räknas med
        let ny = kanel::folj(&|u| { let (q, f, p, _) = self.kanin_lage(u); (f, p, [(q[0] - KAN0[0]) / DS, (q[1] - GOLV) / DS]) }, t);
        l.platta.push(svgr!(<ellipse cx={f1(pos[0] + 46.)} cy={f1(pos[1] - 372.)} rx="262" ry="330" fill="#1f4a78" opacity="0.13" filter="url(#vaggskugga)" clip-path="url(#vaggklipp)" />));
        if !luft { l.golv.push(skugga(pos[0], pos[1], 300. * DS, 0.22)); }
        let f = if r.vy == "smaka" && tl < self.smak[1] { f } else { self.blink.bl(&f, t) };   // ingen blinkning när bäret kommer (ögonen blev arga)
        let morot = if r.vy == "ata" { self.morot_kvar(tl) } else { None };
        let fig = kanel::rita_ny(ctx, &f, &p, DS * zoom, t, &kanel::Tillagg { lagg: &|_| Svgr::empty(), byt_ben: [false, false] }, &kanel::Ritning { sak: morot.as_ref(), ..Default::default() }, &ny);
        let ftr = format!("translate({} {}) scale({DS}) translate({} {})", f1(pos[0]), f1(pos[1]), -(512. - kanel::VB.0), -(kanel::FOTTER - kanel::VB.1));
        l.figurer.push(svgr!(<g transform={ftr}>{fig}</g>));
        if r.vy == "smaka" { l.figurer.push(self.baret(ctx, tl, self.i_fig(pos, MUN))); }
        if r.vy == "ata" { l.figurer.push(self.smulor(tl, self.i_fig(pos, MUN))); }

        // i picknicken: saken visas upp bredvid kaninen
        for n in I_ORDNING { let q = self.sak_lage(n, t); if q.var == "visa" {
            let ld = self.landat(n, t); let b = if ld > 0. { bump(ld, ld + 0.35, t) } else { 0. };
            self.sak(ctx, &mut l, Lag::Saker, n, q.x, q.y, q.stor, SakOpt { rot: q.rot + 4. * (t * 2.2).sin(), sx: 1. + 0.05 * b, sy: 1. - 0.06 * b, ..OPT }, t, zoom);
        } }
        // kritan får vara med på picknicken: den kommer in och står på filten bredvid korgen
        if t >= self.t_krita_filt {
            let a = self.t_krita_filt;
            let tt = Tider { inn: [a, a + 0.9], rit: [a + 0.9, a + 0.9], vanta: [a + 0.9, a + 0.91], ut: [1e9, 1e9] };
            self.krita(ctx, &mut l, t, &tt, KRITA_PLATS, KRITA_PLATS, KRITA_PLATS, KRITA_PLATS, None, ks, 0.);
        }
        // kritirisen runt kaninen sist
        if r.vy == "hejda" {
            let (a, cx, cy) = (r.d - 2.5, kan[0] + 40., GOLV - 330.);
            let u = tl - a;
            if u > 0. {
                let rr0 = if u < 1.5 { lerp(1500., 470., mjuk(u / 1.5)) } else if u < 1.9 { 470. } else { lerp(470., 0., mjuk((u - 1.9) / 0.6)) };
                let rg = format!("M{}Z", (0..145).map(|j| { let v = j as f64 / 144. * 2. * PI; let rr = rr0 * (1. + 0.07 * (9. * v + t * 0.8).sin()); format!("{} {}", f1(cx + rr * v.cos()), f1(cy + rr * v.sin())) }).collect::<Vec<_>>().join("L"));
                let svart = format!("M-50 -50H1970V1130H-50Z {}", if rr0 > 1. { rg.as_str() } else { "" });
                l.krita.push(svgr!(<path d={svart} fill="#101010" fill-rule="evenodd" />));
                if rr0 > 1. { l.krita.push(svgr!(<path d={rg} fill="none" stroke="#fff8e0" stroke-width={f1((rr0 / 4.).min(14.))} filter="url(#boil)" />)); }
            }
        }

        let kam_tr = format!("translate({} {}) scale({zoom})", f1(tx), f1(ty));
        // feedback 1:35: sakerna i korgen syns bara ovanför kanten och bakom flätan, aldrig under botten eller vid sidorna
        let i_korgen = format!("M-2000 -2000H4000V{KORG_TOPP}H{} L{} {} H{} L{} {KORG_TOPP} H-2000Z", KORG[0] + KORG_W / 2. - 12., KORG[0] + KORG_WB / 2. - 16., KORG[1] - 30., KORG[0] - KORG_WB / 2. + 16., KORG[0] - KORG_W / 2. + 12.);
        let seed = (t * 6.).floor() as i64 % 50 + 1;
        let slut = if t > self.duration - SVART { Some(svgr!(<rect x="-50" y="-50" width="2020" height="1180" fill="#101010" />)) } else { None };
        let Lager { platta, papper, golv, figurer, korgbak, ikorg, korgfram, saker, krita } = l;
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs>
                <filter id="boil" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000">
                    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                    <feDisplacementMap in="SourceGraphic" scale={format!("{:.2}", 2.5 / zoom)} />
                </filter>
                <clipPath id="ikorgen"><path d={i_korgen} /></clipPath>
                <filter id="mjukskugga" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="7" /></filter>
                <filter id="lyftskugga" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14" /></filter>
                <filter id="skugga" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="4" dy="6" stdDeviation="5" flood-color="#46301a" flood-opacity="0.2" /></filter>
                <radialGradient id="vinjett" cx="50%" cy="50%" r="75%"><stop offset="0.55" stop-color="#3a2410" stop-opacity="0" /><stop offset="1" stop-color="#3a2410" stop-opacity="0.14" /></radialGradient>
                <linearGradient id="vagg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B6D8F2" /><stop offset="1" stop-color="#9CC8EC" /></linearGradient>
                <linearGradient id="golvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EBCB94" /><stop offset="1" stop-color="#F4DDB0" /></linearGradient>
                <clipPath id="vaggklipp"><rect x="-100" y="-100" width="2120" height="912" /></clipPath>
                <filter id="vaggskugga" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="34" /></filter>
                <filter id="ljusmjuk" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16" /></filter>
                <pattern id="tapet" width="150" height="150" patternUnits="userSpaceOnUse">
                    <circle cx="38" cy="38" r="9" fill="#fff" opacity="0.16" /><circle cx="113" cy="113" r="9" fill="#fff" opacity="0.16" />
                </pattern>
                <radialGradient id="sol" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0.55" /><stop offset="1" stop-color="#FFF6D8" stop-opacity="0" /></radialGradient>
                {tint("#3C86D0")}{tint("#5E9E3A")}
            </defs>
            <rect width="1920" height="1080" fill="#FAF8F2" />
            <g transform={kam_tr}>
                <g>{platta}</g>
                <g>{papper}</g>
                <g filter="url(#boil)"><g>{golv}</g></g>
                <g>{figurer}</g>
                <g filter="url(#boil)"><g>{korgbak}</g></g>
                <g clip-path="url(#ikorgen)"><g filter="url(#boil)"><g>{ikorg}</g></g></g>
                <g filter="url(#boil)"><g>{korgfram}</g></g>
                <g filter="url(#boil)"><g>{saker}</g></g>
                <g>{krita}</g>
            </g>
            <rect x="-50" y="-50" width="2020" height="1180" fill="#FFB46A" opacity="0.07" style="mix-blend-mode:soft-light" />
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {slut}
        </svg>)
    }

    /// kritan: kritaFas + kritaBild (dy: nicken i introt)
    #[allow(clippy::too_many_arguments)]
    fn krita<'a>(&self, ctx: &FFramesContext<'a, '_>, l: &mut Lager<'a>, t: f64, tt: &Tider, start: P, spets: P, slut: P, vanta: P, fran: Option<P>, s: f64, dy: f64) {
        if let Some(k) = kr::krita_fas_fran(t, tt, start, spets, slut, vanta, fran.unwrap_or([2100., 60.])) { l.krita.push(kr::krita_bild(ctx, k.x, k.y + dy, k.v, s)); }
    }

    // ---- rummet: väggen, golvet, solfläcken och färgskenet bakom papperet ----
    fn rum<'a>(&self, l: &mut Lager<'a>, t: f64) {
        l.platta.push(svgr!(<g>
            <rect x="-100" y="-100" width="2120" height="920" fill="url(#vagg)" /><rect x="-100" y="820" width="2120" height="360" fill="url(#golvg)" />
            <rect x="-100" y="812" width="2120" height="10" fill="#fff" /><rect x="-100" y="821" width="2120" height="3" fill="#7fb0d8" opacity=".6" />
        </g>));
        // bildlyft 2026-12-23 ("more visually engaging and stunning"): tapet ton i ton och ljuset från ett fönster snett över väggen ner på golvet
        let dx = 14. * (t * 0.07).sin();
        let ruta = |x: f64| format!("M{} -100 L{} -100 L{} 812 L{} 812 Z", f1(x), f1(x + 430.), f1(x + 790.), f1(x + 360.));
        l.platta.push(svgr!(<g>
            <rect x="-100" y="-100" width="2120" height="912" fill="url(#tapet)" />
            <g clip-path="url(#vaggklipp)"><g filter="url(#ljusmjuk)" opacity="0.15"><path d={ruta(270. + dx)} fill="#FFF8E2" /></g></g>
            <ellipse cx={f1(1010. + dx)} cy="950" rx="470" ry="92" fill="url(#sol)" />
        </g>));
        // färgfältet: när rätt färg kommit blommar ett stort kritfält i färgen ut bakom papperet (det tar vid där fyllningen i saken
        // slutar) och ligger kvar tills saken lämnar papperet. Lugnt, en gång per sak; inte för fel färg och inte för det vita ägget (4:29)
        for (sak, e) in &self.ev {
            if sak == "regn" { continue; }
            let Some(hex) = self.hex(sak).filter(|h| *h != "#FFFFFF") else { continue };
            for (tf, _) in e.fyll.iter().filter(|x| x.1.is_none()) {
                let slut = e.flytt.iter().map(|x| x.0).find(|a| a >= tf).unwrap_or(tf + 4.5);
                let u = t - tf - 0.35; if u < 0. || t > slut + 1. { continue; }
                let k = 1. - (1. - kl(u / 1.1)).powi(3);
                let op = 0.94 * kl(u / 0.25) * (1. - del(slut - 0.15, slut + 0.9, t));
                let (rx, ry) = (lerp(430., 700., k), lerp(280., 520., k));
                let d = falt_d(PAP_MITT[0], PAP.1 + PAP.3 / 2., rx, ry, t);
                let id = format!("falt-{sak}");
                // ren yta i en färg (inget korn, inga ränder): ljusare närmast papperet, och kanten ritad med en mörkare kritlinje
                l.platta.push(svgr!(<g clip-path="url(#vaggklipp)"><g opacity={f3(op)}>
                    <radialGradient id={id.clone()} gradientUnits="userSpaceOnUse" cx={PAP_MITT[0]} cy={PAP.1 + PAP.3 / 2.} r={f1(rx)}>
                        <stop offset="0.45" stop-color="#fff" stop-opacity="0.2" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></radialGradient>
                    <path d={d.clone()} fill={hex.to_string()} />
                    <path d={d.clone()} fill={format!("url(#{id})")} />
                    <path d={d} fill="none" stroke="#2a1608" stroke-opacity="0.2" stroke-width="9" stroke-linejoin="round" />
                </g></g>));
            }
        }
    }

    /// papperet på väggen, samma färg hela filmen (feedback 4:29: ägget hade ett ljusblått blad); rullas upp i picknicken
    fn papper<'a>(&self, l: &mut Lager<'a>, t: f64) {
        let r = del(self.t_rulla, self.t_rulla + 0.9, t); if r >= 1. { return; }
        let (x, y, w) = (PAP.0, PAP.1, PAP.2);
        let h = PAP.3 * (1. - r);
        let dy = if r > 0.6 { -260. * mjuk((t - self.t_rulla - 0.6) / 0.6) } else { 0. };
        let horn = format!("M{} {} Q{} {} {} {} L{} {} Z", x + w - 70., y + h, x + w - 20., y + h - 10., x + w, y + h - 46., x + w, y + h);
        let rulle = if r > 0. { Some(svgr!(<rect x={x - 6.} y={f1(y + h - 22.)} width={w + 12.} height="44" rx="22" fill="#F2ECDD" stroke="#e2d8c2" stroke-width="3" />)) } else { None };
        let mut tejper = vec![tejp(x + 8., y + 8., -38.), tejp(x + w - 8., y + 8., 38.)];
        if r < 0.05 { tejper.push(tejp(x + 8., y + PAP.3 - 8., 38.)); tejper.push(tejp(x + w - 8., y + PAP.3 - 8., -38.)); }
        l.papper.push(svgr!(<g transform={format!("translate(0 {})", f1(dy))}>
            <g filter="url(#skugga)"><rect x={x} y={y} width={w} height={f1(h)} rx="6" fill="#FBF7EE" /><path d={horn} fill="#000" opacity={f1(0.05 * (1. - r))} /></g>
            {rulle}{tejper}
        </g>));
    }

    /// korgen i kod: bakre kanten och handtaget bakom sakerna, flätan framför (feedback 0:54: 1,45 × i stället för 0,86)
    fn korg<'a>(&self, l: &mut Lager<'a>, [cx, by]: P, [sx, sy]: [f64; 2], zoom: f64) {
        let (s, w, wb, h, ry) = (KS, KORG_W, KORG_WB, KORG_H, KORG_RY);
        let top = by - h;
        let tr = format!("translate({} {}) scale({:.3} {:.3}) translate({} {})", f1(cx), f1(by), sx, sy, f1(-cx), f1(-by));
        let handtag = format!("M{} {} Q{} {} {} {}", f1(cx - w / 2. + 18. * s), f1(top), f1(cx), f1(top - 175. * s), f1(cx + w / 2. - 18. * s), f1(top));
        // vita kanten (kant.js andel 0,006): 3 px + 0,6 % av höjden i bild, i scenens enheter
        let ru = (3. + 0.006 * h * zoom) / zoom;
        let kant = |id: &str| svgr!(<filter id={id.to_string()} x="-0.1" y="-0.2" width="1.2" height="1.4" color-interpolation-filters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius={f3(ru)} result="d" />
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="b" />
            <feDisplacementMap in="d" in2="b" scale={f3(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
            <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="1" seed="2" result="k" />
            <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
            <feComposite in="kk" in2="dd" operator="in" result="vit" />
            <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>);
        l.korgbak.push(svgr!(<g>{kant("kant-korgbak")}<g filter="url(#kant-korgbak)"><g transform={tr.clone()}>
            <ellipse cx={f1(cx)} cy={f1(top)} rx={f1(w / 2.)} ry={f1(ry)} fill="#8A5528" />
            <path d={handtag.clone()} fill="none" stroke="#B77A3E" stroke-width={f1(16. * s)} stroke-linecap="round" />
            <path d={handtag} fill="none" stroke="#D9A066" stroke-width={f1(5. * s)} stroke-dasharray={format!("{} {}", f1(14. * s), f1(10. * s))} />
        </g></g></g>));
        let mut fl: Vec<Svgr<'a>> = vec![];
        for i in 1..4 { let y = top + h * i as f64 / 4.; let hw = lerp(w, wb, i as f64 / 4.) / 2.;
            fl.push(svgr!(<path d={format!("M{} {} Q{} {} {} {}", f1(cx - hw), f1(y), f1(cx), f1(y + 16. * s), f1(cx + hw), f1(y))} fill="none" stroke="#9A6230" stroke-width={f1(4. * s)} opacity=".7" />)); }
        for i in 1..8 { let u = i as f64 / 8. - 0.5;
            fl.push(svgr!(<path d={format!("M{} {} L{} {}", f1(cx + u * w), f1(top + ry * 0.6), f1(cx + u * wb), f1(by - 4. * s))} stroke="#9A6230" stroke-width={f1(3.5 * s)} opacity=".55" />)); }
        let kropp = format!("M{} {} Q{} {} {} {} L{} {} Q{} {} {} {} Z", f1(cx - w / 2.), f1(top), f1(cx), f1(top + ry * 2.), f1(cx + w / 2.), f1(top), f1(cx + wb / 2.), f1(by - 10. * s), f1(cx), f1(by + 8. * s), f1(cx - wb / 2.), f1(by - 10. * s));
        let kant_d = format!("M{} {} Q{} {} {} {}", f1(cx - w / 2.), f1(top), f1(cx), f1(top + ry * 2.), f1(cx + w / 2.), f1(top));
        let kant2 = format!("M{} {} Q{} {} {} {}", f1(cx - w / 2. + 10. * s), f1(top - 2. * s), f1(cx), f1(top + ry * 2. - 4. * s), f1(cx + w / 2. - 10. * s), f1(top - 2. * s));
        l.korgfram.push(svgr!(<g>{kant("kant-korgfram")}<g filter="url(#kant-korgfram)"><g transform={tr}>
            <path d={kropp} fill="#C98B4B" />
            {fl}
            <path d={kant_d} fill="none" stroke="#E2AD6B" stroke-width={f1(14. * s)} stroke-linecap="round" />
            <path d={kant2} fill="none" stroke="#B77A3E" stroke-width={f1(3. * s)} stroke-dasharray={format!("{} {}", f1(12. * s), f1(9. * s))} />
        </g></g></g>));
        l.golv.push(svgr!(<ellipse cx={f1(cx)} cy={f1(by - 2.)} rx={f1(w * 0.52)} ry={f1(14. * s)} fill="#3a2a1a" opacity=".16" filter="url(#mjukskugga)" />));
    }

    /// en sak: bilden (med fel färg tonad, fyllningen inifrån), ansiktet, vita kanten; med linje = teckningen och kritans punkter
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&'a self, ctx: &FFramesContext<'a, '_>, l: &mut Lager<'a>, lag: Lag, n: &str, cx: f64, cy: f64, stor: f64, o: SakOpt, t: f64, zoom: f64) -> Option<[P; 3]> {
        let s = &self.saker[self.sak_i(n)];
        let [w, h] = s.wh;
        let [x0, y0, x1, y1] = s.bbox;
        let tr = Tr::ny(s.bbox, cx, cy, stor, o.rot);
        let rr = (x1 - x0).hypot(y1 - y0) / 2.;
        let fl = self.farg_lage(n, t);
        let im = ctx.get_image(if n == "bar" && t >= self.rr("bar-smaka").s { "bar-2.png" } else { s.bild });   // två bär kvar när kaninen tagit ett
        let bild = |farg: &str| -> Svgr<'a> {
            let Some(im) = im.as_ref() else { return Svgr::empty() };
            let ansikte = ansikte(n, blink_sak(t, n.len() as f64));
            if farg == "ratt" { svgr!(<g><image href={im.href()} width={w} height={h} />{ansikte}</g>) }
            else { svgr!(<g><g filter={format!("url(#tint{})", &farg[1..])}><image href={im.href()} width={w} height={h} /></g>{ansikte}</g>) }
        };
        let mut g: Vec<Svgr<'a>> = vec![];
        if let Some(b) = &fl.bas { g.push(bild(b)); }
        if let Some((farg, k)) = &fl.ny {
            let id = format!("fy{n}");
            g.push(svgr!(<g><clipPath id={id.clone()}><circle cx={f1((x0 + x1) / 2.)} cy={f1((y0 + y1) / 2.)} r={f1(rr * mjuk(*k).powf(1.2))} /></clipPath>
                <g clip-path={format!("url(#{id})")}>{bild(farg)}</g></g>));
        }
        if !g.is_empty() {
            let mut inne = svgr!(<g>{g}</g>);
            if let Some(k) = o.klipp {
                let id = format!("kl{n}");
                inne = svgr!(<g><clipPath id={id.clone()}><rect x={x0 - 20.} y={y0 - 20.} width={f1((x1 - x0 + 40.) * k)} height={y1 - y0 + 40.} /></clipPath><g clip-path={format!("url(#{id})")}>{inne}</g></g>);
            }
            // vita kanten (kant.js): 3 px + 1 % av höjden i bild; kornet och vågen räknas på sakens fasta skala (inget glitter när kameran åker)
            let sp = tr.s * zoom;
            let ru = (3. + 0.01 * (y1 - y0) * sp) / sp;
            let s0 = tr.s * 1.3;
            let kid = format!("kant-{n}");
            let st = if o.sx != 1. || o.sy != 1. { format!("translate({} {}) scale({:.3} {:.3}) translate({} {}) ", f1(cx), f1(cy + stor / 2.), o.sx, o.sy, f1(-cx), f1(-cy - stor / 2.)) } else { String::new() };
            let gtr = format!("{st}{}", tr.t());
            let el = svgr!(<g transform={gtr}>
                <filter id={kid.clone()} x="-0.15" y="-0.15" width="1.3" height="1.3" color-interpolation-filters="sRGB">
                    <feMorphology in="SourceAlpha" operator="dilate" radius={f3(ru)} result="d" />
                    <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s0)} numOctaves="2" seed="8" result="b" />
                    <feDisplacementMap in="d" in2="b" scale={f3(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                    <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s0)} numOctaves="1" seed="2" result="k" />
                    <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                    <feComposite in="kk" in2="dd" operator="in" result="vit" />
                    <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <g filter={format!("url(#{kid})")}>{inne}</g>
            </g>);
            match lag { Lag::Saker => l.saker.push(el), Lag::Ikorg => l.ikorg.push(el) }
        }
        if !o.linje { return None; }
        let k = self.rit_k(n, &s.rit.gr, t);
        if fl.forsta >= 1. { return None; }
        let rb = kr::bana(n, &s.rit.drag, s.rit.ruta, LINJE, k, t, BRED / tr.s / zoom.sqrt());
        if let Some(hh) = rb.html { l.krita.push(svgr!(<g opacity={format!("{:.2}", kr::linje_opacitet(fl.forsta))}><g transform={tr.t()}>{hh}</g></g>)); }
        Some([tr.i(rb.start), tr.i(rb.spets), tr.i(rb.slut)])
    }

    // ---- kramen (QA 23/12: armarna runt nallen) ----
    /// [k, luta]: k 0–1 armarna runt nallen, luta = kaninen och nallen vaggar en gång tillsammans medan den hålls
    fn kram(&self, t: f64) -> [f64; 2] {
        let e = self.ev("nalle").unwrap(); let (a, b) = (e.flytt[0].0 + e.flytt[0].1, e.flytt[1].0);
        [del(a - 0.12, a + 0.18, t) * (1. - del(b - 0.24, b + 0.06, t)), if t > a && t < b { 2.4 * (2. * PI * (t - a) / (b - a)).sin() * bump(a, b, t) } else { 0. }]
    }
    /// armarna framför kroppen och nallen, tassarna på nallens sidor (samma tonade armbilder som när moroten hålls)
    fn kram_armar<'a>(&'a self, ctx: &FFramesContext<'a, '_>, k: f64) -> Svgr<'a> {
        let arm = |hoger: bool| -> Svgr<'a> {
            let Some(im) = ctx.get_image(if hoger { "kanel-arm-r-klapp.png" } else { "kanel-arm-l-klapp.png" }) else { return Svgr::empty() };
            let sg = if hoger { -1. } else { 1. };
            let [x, y] = self.i_fig(KAN0, [512. - sg * lerp(236., 112., k), lerp(735., 702., k)]);
            let tr = format!("translate({} {}) scale({DS}) rotate({}) translate({} -632)", f1(x), f1(y), f1(sg * lerp(-56., -124., k)), if hoger { -877. } else { -147. });
            svgr!(<image href={im.href()} width="1024" height="1024" transform={tr} opacity={f3((k * 6.).min(1.))} />)
        };
        svgr!(<g filter="url(#boil)">{arm(false)}{arm(true)}</g>)
    }

    // ---- moroten äts (feedback 2:35) ----
    /// var i moroten den är avbiten just nu (bildens x; None = slut) och hur många tuggor som tagits
    fn biten(&self, tl: f64) -> (Option<f64>, usize) { let n = self.bett.iter().filter(|&&b| tl >= b).count(); (MOROT_X.get(n).copied(), n) }
    /// 1 när moroten är i munnen (just före och i bettet), 0 när kaninen tuggar med den en bit ifrån
    fn vid_mun(&self, tl: f64) -> f64 { self.bett.iter().map(|&b| del(b - 0.32, b - 0.04, tl) * (1. - del(b + 0.1, b + 0.4, tl))).fold(0., f64::max) }
    fn morot_kvar(&self, tl: f64) -> Option<Sak> {
        let (Some(x), n) = self.biten(tl) else { return None };
        // morotens över- och underkant vid x (mätta på bilden), tre små tandmärken mellan dem
        let u = kl((x - 400.) / 545.); let (y0, y1) = (lerp(145., 268., u.powf(1.3)), lerp(428., 310., u.powf(1.3)));
        let h = (y1 - y0) / 3.;
        let bett = if n == 0 { String::new() } else { format!("M{x} {y0} {}", (0..3).map(|i| { let y = y0 + h * i as f64; format!("Q{} {} {x} {}", x - 46., y + h / 2., y + h) }).collect::<Vec<_>>().join(" ")) };
        let d = if n == 0 { "M0 0H1024V572H0Z".into() } else { format!("M0 0H{} V{y0} {} H{} V572 H0Z", x + 12., bett.replacen('M', "L", 1), x + 12.) };
        Some(Sak { innehall: Innehall::Biten { fil: "morot.png".into(), w: 1024., h: 572., d, bett: if n == 0 { "M0 0".into() } else { bett }, farg: "#FBC88F" }, grepp: [self.grepp(tl), 286.], skala: MOROT_S, folj: 0., v: MOROT_V })
    }
    /// tassen flyttar bakåt på moroten medan den blir kortare
    fn grepp(&self, tl: f64) -> f64 { let mut g = 430.; for (&b, &x) in self.bett.iter().zip(&[330., 230., 130., 130.]) { g = lerp(g, x, del(b + 0.3, b + 0.6, tl)); } g }
    fn ater(&self, tl: f64) -> (Ansikte, Pose) {
        let (kvar, n) = self.biten(tl);
        let slut = *self.bett.last().unwrap();
        let k = self.vid_mun(tl);
        // efter varje bett tuggar kaninen med glada ögon; munnen går upp och ner tre gånger i sekunden
        let sen = if n > 0 { tl - self.bett[n - 1] } else { 1e9 };
        let tuggtid = if kvar.is_none() { 1.15 } else { 0.72 };
        let tugg = del(0.02, 0.12, sen) * (1. - del(tuggtid, tuggtid + 0.12, sen));
        let vag = (2. * PI * 3. * sen).sin();
        let mut f = if tl > slut + 1.25 { self.ff("jatteglad") } else if tugg > 0. { self.ff("mums") } else { self.fft("glad", [2., 12.]) };
        if tugg > 0. { f.mun = tuggmun(vag); }
        else if k > 0. { f.streck = 0.; f.mun = [lerp(4., 34., k), lerp(3., 26., k), 0.25, 458.]; }   // gapar stort mot moroten
        f.armar = [8., 8.];
        let mut p = self.pp(); p.armar[0] = 14.;
        p.luta = 2. * tugg * (2. * PI * 1.5 * sen).sin();
        p.strack = -0.012 * tugg * vag.abs() - 0.03 * bump(slut + 1.25, slut + 1.5, tl) + 0.05 * bump(slut + 1.45, slut + 1.95, tl);
        p.nick = [0.45 * k, 0.45 * k];
        p.oron = [-5. * k + 3. * tugg * vag, -5. * k + 3. * tugg * vag];
        if let Some(x) = kvar {
            // tassen: där morotens avbitna ände når munnen; mellan tuggorna 58 px längre ner
            let l = (x - self.grepp(tl)) * MOROT_S + 58. * (1. - k) - 14. * k;
            let (si, co) = MOROT_V.to_radians().sin_cos();
            let hand = [MUN[0] - l * co, MUN[1] + 9. * k - l * si];
            p.fram[1] = 1.; p.hand = 1.; p.hall[1] = 1.; p.armar[1] = -140.;
            p.klapp = 692. - hand[0]; p.arm_y = hand[1] - 577.;   // handens plats vid -140° i kanel.rs
        } else {
            let u = del(slut + 1.25, slut + 1.6, tl); p.armar = [lerp(14., 55., u), 55. * u];
        }
        (f, p)
    }
    /// blåbäret: gapar när det kommer, tuggar med glada ögon, blir jätteglad
    fn smakar(&self, tl: f64) -> (Ansikte, Pose) {
        let [a, b] = self.smak;
        let (sen, k) = (tl - b, del(a + 0.25, b - 0.1, tl));
        let vag = (2. * PI * 3. * sen).sin();
        let tugg = del(0.02, 0.12, sen) * (1. - del(1.7, 1.82, sen));
        let mut f = if sen > 1.82 { self.ff("jatteglad") } else if sen > 0.02 { self.ff("mums") } else { self.fft("ivrig", [14. * (1. - k), -8. + 14. * k]) };
        if tugg > 0. { f.mun = tuggmun(vag); } else if sen <= 0.02 && k > 0. { f.streck = 0.; f.mun = [lerp(4., 34., k), lerp(3., 26., k), 0.25, 458.]; }
        f.armar = [8., 8.];
        let mut p = self.pp(); let u = del(1.8, 2.15, sen);
        p.armar = [lerp(14., 55., u); 2]; p.luta = 2. * tugg * (2. * PI * 1.5 * sen).sin(); p.oron = [3. * tugg * vag; 2];
        p.strack = -0.012 * tugg * vag.abs() - 0.03 * bump(1.8, 2.05, sen) + 0.05 * bump(2., 2.5, sen);
        (f, p)
    }
    /// bäret i en båge från papperet till munnen; det blir mindre när det åker in
    fn baret<'a>(&self, ctx: &FFramesContext<'a, '_>, tl: f64, m: P) -> Svgr<'a> {
        let [a, b] = self.smak;
        let Some(im) = ctx.get_image("bar-ett.png").filter(|_| tl >= a && tl < b) else { return Svgr::empty() };
        let u = mjuk((tl - a) / (b - a));
        let (x, y) = (lerp(PAP_MITT[0], m[0], u), lerp(PAP_MITT[1] + 60., m[1] - 2., u) - 110. * (PI * u).sin());
        let s = lerp(0.42, 0.15, u) * (1. - 0.45 * mjuk((u - 0.93) / 0.07));
        svgr!(<g transform={format!("translate({} {}) rotate({}) scale({s:.4}) translate(-616 -530)", f1(x), f1(y), f1(-200. * u))}><image href={im.href()} width="849" height="760" /></g>)
    }
    /// smulorna: sex orange bitar som hoppar ut ur munnen vid varje bett och faller
    fn smulor<'a>(&self, tl: f64, m: P) -> Svgr<'a> {
        let s: Vec<Svgr<'a>> = self.bett.iter().enumerate().flat_map(|(j, &b)| (0..6).filter_map(move |i| {
            let u = (tl - b - 0.03 * i as f64) / 0.75; if !(0. ..1.).contains(&u) { return None; }
            let fro = (i * 7 + j * 3) as f64;
            let vx = (i as f64 - 2.5) * 34. + 10. * fro.sin();
            let (x, y) = (m[0] + vx * u, m[1] + 14. - 70. * (1. + 0.4 * fro.cos()) * u + 260. * u * u);
            let r = (9.5 + 3.5 * (fro * 1.7).sin()) * (1. - mjuk((u - 0.7) / 0.3));
            Some(svgr!(<path d={format!("M{} 0L0 {}L{} {}L{} {}Z", f1(-r), f1(-r * 0.8), f1(r), f1(-r * 0.2), f1(r * 0.3), f1(r * 0.8))} fill={if i % 3 == 0 { "#FBC88F" } else { "#EE8A2B" }} stroke="#C9651B" stroke-width="1.2" stroke-linejoin="round"
                transform={format!("translate({} {}) rotate({})", f1(x), f1(y), f1(fro * 50. + 220. * u))} />))
        })).collect();
        svgr!(<g>{s}</g>)
    }

    /// kaninen per vy: (fötterna, ansiktet, posen, i luften)
    fn kanin_vy(&self, r: &Rad, tl: f64, t: f64, kan: P) -> (P, Ansikte, Pose, bool) {
        let pp = |rikt: f64| { let mut p = self.pp(); p.rikt = rikt; p };
        let titt_pap = [14., -8.];
        let ln = |n: usize| self.ln(n);
        match r.vy.as_str() {
            "hej" => {
                let s = hoppa(tl, &[[-300., GOLV], [-40., GOLV], [200., GOLV], KAN0], &[0.6, 1.05, 1.5], 0.42, 55.);
                let p = if tl > 1.9 { self.vink(tl - 1.9, 0.) } else { let mut p = pp(0.6); p.strack = s.strack; p.armar = [0., 30.]; hopp(&s, p) };
                (if tl > 1.5 { KAN0 } else { s.pos }, self.ff("jatteglad"), p, s.luft)
            }
            "korg" => { let k = mjuk(tl / 0.4) * (1. - del(r.d - 0.9, r.d - 0.4, tl)); let (f, p) = self.rigg.peka(&self.ff("stolt"), &self.pp(), [1000., 900.], k); (kan, f, p, false) }
            "tom" => {
                let f = if tl > 0.3 + ln(3) * 0.6 { self.fft("tanker", [12., 10.]) } else { self.fft("nyfiken", [12., 10.]) };
                let mut p = pp(0.5); p.luta = -4. * del(0., 0.6, tl); let o = 10. * del(1.5, 2.4, tl); p.oron = [o, o];
                (kan, f, p, false)
            }
            "kritan-kommer" => {
                let t5 = 0.3 + ln(4) + 1.4 + ln(5); let s = hippa(kan, tl, t5 + 0.5, 60.);
                let f = if tl > 0.3 + ln(4) + 0.6 { self.fft("jatteglad", [14., -14.]) } else { self.fft("nyfiken", [14., -14.]) };
                let mut p = pp(0.45); p.strack = s.strack;
                (s.pos, f, hopp(&s, p), s.luft)
            }
            "ritar" | "in" => {
                let perk = del(1.2, 1.8, tl);
                let mut p = pp(0.5); p.luta = 3. * (tl * 1.4).sin(); p.oron = [-8. * perk, -8. * perk];
                (kan, self.fft(if perk > 0.5 { "ivrig" } else { "nyfiken" }, titt_pap), p, false)
            }
            "boll" => { let mut p = pp(0.45); p.luta = 6. * (tl * 1.1).sin(); let a = 24. * del(0.3, 0.8, tl); p.armar = [a, a]; (kan, self.fft(if tl > 1.6 { "klurig" } else { "tanker" }, [14., -8.]), p, false) }
            "vet-redan" => {
                let s = hoppa(tl, &[kan, kan, kan], &[2.35, 2.85], 0.38, 45.); let perk = del(1.5, 1.8, tl);
                // efter hoppet är kaninen mallig en stund (den visste!), sedan tittar den på när blasten ritas
                let f = if tl > 3.3 && tl < 5.1 { self.ff("mallig") } else if tl > 2.0 { self.fft("jatteglad", titt_pap) } else { self.fft(if perk > 0. { "ivrig" } else { "nyfiken" }, titt_pap) };
                let mut p = pp(0.5); p.strack = s.strack + 0.04 * del(3.3, 3.7, tl) * (1. - del(4.8, 5.2, tl)); p.oron = [-12. * perk, -12. * perk];
                (s.pos, f, hopp(&s, p), s.luft)
            }
            "namn" => {
                let s = hippa(kan, tl, 0.2 + ln(r.malin[0].0) + 0.5, 42.);
                let mut p = pp(0.35); p.strack = s.strack;
                (s.pos, self.fft(if r.sak.len() % 2 == 1 { "kawaii" } else { "jatteglad" }, [14., -4.]), hopp(&s, p), s.luft)
            }
            "nej" => { let (f, p) = self.rigg.skaka_huvud(&self.fft("fnissig", [10., -4.]), &pp(0.3), tl - 0.2, 2.6, 2.5); (kan, f, p, false) }
            "pekar" => { let k = mjuk(tl / 0.5) * (1. - del(r.d - 1.2, r.d - 0.7, tl)); let (f, p) = self.rigg.peka(&self.fft("stolt", [4., 10.]), &self.pp(), [470., 700.], k); (kan, f, p, false) }
            "groda-hopp" => {
                let ld = self.landat("groda", t);
                let s = if ld > 0. { hippa(kan, t - ld, 0.55, 40.) } else { Skutt { pos: kan, luft: false, u: 0., strack: 0. } };
                let mut p = pp(0.4); p.strack = s.strack;
                (s.pos, self.fft(if ld > 0. { "skrattar" } else { "forvanad" }, [14., if ld > 0. { 4. } else { -4. }]), hopp(&s, p), s.luft)
            }
            "ge" => {
                let f = if tl > 0.9 { self.fft("jatteglad", [12., 4.]) } else { self.fft("ivrig", [14., -4.]) };
                let mut p = pp(0.3); p.armar = [6., if tl > 0.8 { 62. } else { 10. }];
                (kan, f, p, false)
            }
            "smaka" => { let (f, p) = self.smakar(tl); (kan, f, p, false) }
            "ata" => {
                let (f, p) = self.ater(tl);
                (kan, f, p, false)
            }
            "mmm" => { let mut f = self.ff("glad"); f.glad = [1., 1.]; let mut p = self.pp(); p.luta = 3. * (tl * 1.2).sin(); (kan, f, p, false) }
            "tillkorg" => {
                let ld = self.landat(&r.sak, t);
                let s = if ld > 0. { hippa(kan, t - ld, 0.5, 34.) } else { Skutt { pos: kan, luft: false, u: 0., strack: 0. } };
                let mut p = pp(0.4); p.strack = s.strack;
                (s.pos, self.fft(if ld > 0. { "fnissig" } else { "nyfiken" }, [14., if ld > 0. { 8. } else { -6. }]), hopp(&s, p), s.luft)
            }
            "kram" => {
                let ([k, luta], e) = (self.kram(t), self.ev("nalle").unwrap());
                let (a, b) = (e.flytt[0].0 + e.flytt[0].1, e.flytt[1].0);
                let mut f = self.ff("jatteglad"); f.glad = [del(a, a + 0.15, t) * (1. - del(b - 0.15, b, t)); 2];   // blundar glatt, helt (inte halvt)
                let mut p = self.pp(); p.gom = [k; 2]; p.luta = luta;   // riggens armar in bakom kroppen; kramens armar ritas framför nallen
                (kan, f, p, false)
            }
            "picknick" => { let s = hippa(kan, tl, 0.5 + ln(57) + 0.3, 60.); let mut p = self.pp(); p.strack = s.strack; (s.pos, self.ff("jatteglad"), hopp(&s, p), s.luft) }
            "plocka" => {
                let a = self.ev(&r.sak).and_then(|e| e.flytt.iter().find(|x| x.2 == "visa" && x.0 >= r.s)).map_or(1e9, |x| x.0);
                let vis = t >= a + 0.4;
                let mut p = pp(0.35); p.armar = [6., if vis { 64. } else { 10. }];
                (kan, if vis { self.fft("jatteglad", [14., -2.]) } else { self.fft("nyfiken", [14., 8.]) }, p, false)
            }
            "plocka-groda" => (kan, self.fft("skrattar", [14., 4.]), pp(0.45), false),
            "regn-ritar" | "regn-vanta" => (kan, self.fft("nyfiken", [8., -14.]), pp(0.2), false),
            "regn-fyll" => {
                let t1 = 1.1 + ln(69) + ln(70); let s = hoppa(tl, &[kan, kan, kan], &[t1 - 0.1, t1 + 0.4], 0.42, 70.);
                let mut p = pp(0.2); p.strack = s.strack;
                (s.pos, self.fft(if tl > 0.8 { "jatteglad" } else { "nyfiken" }, [8., -14.]), hopp(&s, p), s.luft)
            }
            "regn-tack" => (kan, self.fft("glad", [12., -12.]), self.vink(tl, 0.3), false),
            "hejda-nara" => {
                let n0 = 0.4 + ln(72);
                let (f, p) = if tl > n0 && tl < n0 + 1.2 { self.rigg.nicka(&self.ff("glad"), &self.pp(), tl - n0, 1.2, 2.) } else { (self.ff("glad"), self.pp()) };
                (kan, f, p, false)
            }
            "hejda" => (kan, self.ff("jatteglad"), if tl > 0.3 { self.vink(tl - 0.3, 0.) } else { self.pp() }, false),
            "fel" => {   // fel färg: kaninen rycker till (överraskad) och blir sedan skeptisk, med ett ögonbryn uppe
                let tf = self.fyll_tl(r, true);
                let (a, b) = (del(tf + 0.2, tf + 0.4, tl), del(tf + 1.5, tf + 1.9, tl));
                let f = self.rigg.blanda(&self.rigg.blanda(&self.fft("nyfiken", titt_pap), &self.fft("overraskad", titt_pap), a), &self.fft("skeptisk", [12., -3.]), b);
                let mut p = pp(0.45); p.strack = 0.035 * bump(tf + 0.2, tf + 0.8, tl); p.luta = -3.5 * b;
                (kan, f, p, false)
            }
            "fyll" => {   // rätt färg: öronen upp och stora ögon, sedan jätteglad med armarna lite upp
                let tf = self.fyll_tl(r, false);
                let (a, b) = (del(tf + 0.15, tf + 0.35, tl), del(tf + 0.9, tf + 1.2, tl));
                let f = self.rigg.blanda(&self.rigg.blanda(&self.fft("nyfiken", titt_pap), &self.fft("overraskad", titt_pap), a), &self.fft("jatteglad", titt_pap), b);
                let mut p = pp(0.45); p.strack = 0.03 * bump(tf + 0.15, tf + 0.7, tl); p.armar = [18. * b, 18. * b]; p.luta = 2.5 * b * ((tl - tf) * 2.2).sin();
                (kan, f, p, false)
            }
            "vanta" | "fraga" => (kan, self.fft("nyfiken", titt_pap), pp(0.45), false),
            _ => (kan, self.fft("glad", [14., -6.]), pp(0.45), false),
        }
    }
}

/// munnen när kaninen tuggar: upp och ner med vågen (−1–1)
fn tuggmun(vag: f64) -> [f64; 4] { [13. + 3. * vag, 5. + 5. * (0.5 + 0.5 * vag), 0., 458.] }

// ---- kaninens hopp (skutt, hoppa, luftPose, hippa) och liv ----
fn skutt(a: P, b: P, tl: f64, t1: f64, d: f64, h: f64) -> Skutt {
    let u = kl((tl - (t1 - d)) / d); let x = 0.75 * u + 0.25 * mjuk(u); let luft = u > 0. && u < 1.;
    Skutt { pos: [lerp(a[0], b[0], x), lerp(a[1], b[1], x) - h * (PI * u).sin()], luft, u,
        strack: -0.06 * bump(t1 - d - 0.2, t1 - d + 0.02, tl) + if luft { 0.04 * (PI * u).sin() } else { 0. } - 0.05 * bump(t1 - 0.02, t1 + 0.28, tl) }
}
fn hoppa(tl: f64, pts: &[P], lands: &[f64], d: f64, h: f64) -> Skutt {
    let mut i = 0;
    for (k, &t1) in lands.iter().enumerate() { if k > 0 && tl >= lands[k - 1].max(t1 - d - 0.2) { i = k; } }
    let mut s = skutt(pts[i], pts[i + 1], tl, lands[i], d, h);
    if i > 0 { s.strack -= 0.05 * bump(lands[i - 1] - 0.02, lands[i - 1] + 0.28, tl); }
    s
}
fn hippa(kan: P, tl: f64, t1: f64, h: f64) -> Skutt { skutt(kan, kan, tl, t1, 0.42, h) }
fn hopp(s: &Skutt, p: Pose) -> Pose {
    if !s.luft { return p; }
    let u = s.u; let k = mjuk(kl(u / 0.15)) * mjuk(kl((1. - u) / 0.15)); let si = (PI * u).sin();
    let mut p = p;
    p.armar = p.armar.map(|a| a + 12. * si * k); p.ben_y = p.ben_y.map(|b| b - 22. * k); p.oron = p.oron.map(|o| o - 12. * (1. - 2. * u) * k);
    p
}
fn liv(p: &Pose, t: f64) -> Pose {
    let a = (1. - (2. * PI * t / 3.6).cos()) / 2.;
    let mut p = p.clone();
    p.strack += 0.012 * a;
    p.oron = [p.oron[0] - 1.5 * a + 1.2 * (t * 1.3).sin(), p.oron[1] - 1.5 * a - 1.2 * (t * 1.3 + 2.).sin()];
    p
}

/// färgfältets form bakom papperet: en rundad ruta (superellips) med en mjuk, handklippt kant som rör sig mycket sakta
fn falt_d(cx: f64, cy: f64, rx: f64, ry: f64, t: f64) -> String {
    let p: Vec<String> = (0..96).map(|i| {
        let v = i as f64 / 96. * 2. * PI;
        let k = 1. + 0.03 * (5. * v + 0.6 + 0.22 * t).sin() + 0.018 * (9. * v + 2.1 - 0.16 * t).sin();
        let (c, si) = (v.cos(), v.sin());
        format!("{} {}", f1(cx + rx * k * c.signum() * c.abs().powf(0.72)), f1(cy + ry * k * si.signum() * si.abs().powf(0.72)))
    }).collect();
    format!("M{}Z", p.join("L"))
}

// ---- småsaker ----
fn skugga<'a>(x: f64, fot: f64, rx: f64, op: f64) -> Svgr<'a> {
    svgr!(<ellipse cx={f1(x)} cy={f1(fot - 2.)} rx={f1(rx)} ry={f1(rx * 0.14)} fill="#3a2a1a" opacity={f3(op)} filter="url(#mjukskugga)" />)
}
fn tejp<'a>(tx: f64, ty: f64, v: f64) -> Svgr<'a> {
    svgr!(<rect x={tx - 46.} y={ty - 15.} width="92" height="30" rx="3" fill="#F3E3B5" opacity=".88" transform={format!("rotate({v} {tx} {ty})")} />)
}
/// kritan skojar med fel färg: bilden i gråskala, tonad (ett filter per färg)
fn tint<'a>(hex: &str) -> Svgr<'a> {
    let c = |i: usize| u8::from_str_radix(&hex[i..i + 2], 16).unwrap() as f64 / 255.;
    let rad = |c: f64| format!("{} {} {} 0 0", f1(c * 1.25 * 0.3), f1(c * 1.25 * 0.59), f1(c * 1.25 * 0.11));
    let v = format!("{} {} {} 0 0 0 1 0", rad(c(1)), rad(c(3)), rad(c(5)));
    svgr!(<filter id={format!("tint{}", &hex[1..])} color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={v} /></filter>)
}
/// grodans och nallens ögon blinkar (blinkSak)
fn blink_sak(t: f64, fro: f64) -> f64 { let d = (t + fro) % 3.7; if d < 0.07 { d / 0.07 } else if d < 0.1 { 1. } else if d < 0.25 { 1. - (d - 0.1) / 0.15 } else { 0. } }
fn oga<'a>(x: f64, y: f64, rx: f64, ry: f64, b: f64, s: f64) -> Svgr<'a> {
    let glans = if b < 0.5 { Some(svgr!(<circle cx={-rx / 3.} cy={-ry / 2.6} r={rx / 2.8} fill="#fff" />)) } else { None };
    svgr!(<g transform={format!("translate({x} {y}) scale({s} {:.2})", 1. - 0.9 * b)}><ellipse rx={rx} ry={ry} fill="#140c08" stroke="#f3e6d6" stroke-width={rx / 5.} />{glans}</g>)
}
fn ansikte<'a>(n: &str, b: f64) -> Svgr<'a> {
    match n {
        "groda" => svgr!(<g>{oga(281., 88., 24., 28., b, 1.)}<path d="M24 197 Q72 190 118 202 Q150 210 166 188" fill="none" stroke="#3E6B2E" stroke-width="8" stroke-linecap="round" /></g>),
        "nalle" => svgr!(<g>
            <ellipse cx="425" cy="314" rx="70" ry="52" fill="#F1DFC1" /><ellipse cx="425" cy="300" rx="20" ry="14" fill="#3a1d12" />
            <path d="M425 312 L425 326" stroke="#3a2a22" stroke-width="5" stroke-linecap="round" />
            <ellipse cx="306" cy="304" rx="28" ry="17" fill="#ec8f96" opacity=".8" /><ellipse cx="544" cy="304" rx="28" ry="17" fill="#ec8f96" opacity=".8" />
            {oga(352., 246., 19., 26., b, 1.)}{oga(498., 246., 19., 26., b, 0.92)}
            <path d="M403 332 Q414 344 425 334 Q436 344 447 332" fill="none" stroke="#3a2a22" stroke-width="5" stroke-linecap="round" />
        </g>),
        _ => Svgr::empty(),
    }
}

impl Video for Rummet {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.rita(ctx, frame.seconds() as f64) }
}
