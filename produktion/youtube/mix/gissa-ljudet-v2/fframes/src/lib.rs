//! Gissa ljudet v2 (2026-12-22): ett klipp per sak. Kritan flyger in på tomt papper → lätet → "Hör du?" → lätet → "Vem låter så?" →
//! kritan ritar konturen i ett drag och fyller siluetten i sakens egen färg → minst 4 s stilla → färgbilden tonar fram i
//! exakt samma kontur → svaret → säga-raden → lätet → den går, skuttar, kör eller flyger ut, och papperet är tomt i 0,6 s.
//! Ingen musik i klippen (../satt-ihop.sh lägger ett spår under hela filmen). Livet, rösterna, nivåerna, papperet, vaxfiltret och
//! line boil är som i ../../gissa-ljudet-liggande/fframes. Siluetterna: data/<sak>.json (prep.py). Ljuden: ../ljud.json.
use fframes::{AudioMap, AudioTimestamp::*, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde::Deserialize;
use std::f32::consts::PI;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..");
const GISSA: &str = "produktion/youtube/shorts/gissa";

// ---------- tider (gissa.js) ----------
const TOMT: f32 = 0.12; // tomt papper efter att saken lämnat bilden, och lika länge i nästa klipp innan kritan syns
const INNE: f32 = 1.3; // kritan är framme där konturen börjar
const LAT1: f32 = 1.5; // första lätet
const KONTUR: f32 = 2.6; // konturen i ett drag
const MELLAN: f32 = 0.3; // kritan glider till fyllningens början
const FYLL: f32 = 3.0; // hela formen fylls (konturen + fyllningen = 5,9 s)
const PAUS: f32 = 4.0; // gissningspausen, siluetten stilla, aldrig kortare
const TONA: f32 = 0.6; // färgbilden tonar fram
const LAT_LUFS: f32 = -15.5; // de nya lätena nivåas mot rösterna (som ligger kring -16)
const MOTOR_LUFS: f32 = -23.; // och motorn under körningen lägre

// ---------- bilden (16:9, som gissa.js liggande: teckningens ruta × 1,14 kring (960, 560)) ----------
const MITT_X: f32 = 960.;
const BOTTEN: f32 = 891.; // fötterna/hjulen (y 1240 i teckningens ruta)
const MAX_H: f32 = 680.;
const MAX_B: f32 = 1000.;
const VANTA: (f32, f32) = (1584., 412.); // kritan väntar till höger om teckningen
const UT: (f32, f32) = (1760., -40.); // strax utanför bild uppe till höger: hit flyger kritan, och härifrån kommer den
const BANA_K: f32 = 2.13; // gissa.js-banornas dx (teckningens ruta, × BRED) i bildens px
const KRITA: &str = "#3B3431"; // reserv: siluetten och kritan för en sak som ännu saknar färdig kritsiluett
const PAPPER: &str = "#FBF7EE";

/// (sak, fil, undertext, volym mot de andra rösterna)
const EGEN_SAGA: [(&str, &str, &str); 2] = [("tag", "produktion/youtube/mix/gissa-ljudet-v2/rost/tag-saga.m4a", "Tåget säger tuff tuff."),
    ("raket", "produktion/youtube/mix/gissa-ljudet-v2/rost/raket-saga.m4a", "Raketen åker ut i rymden!")];   // Sanna 2026-12-26; teckningen säger "Raketen är silver."

// ---------- Gissa ljudet: bokstäver (format/gissa-ljudet-bokstaver.md), BOKSTAVER=1 ----------
/// mappen med bokstaver.json (per sak: bokstavens drag, tonen, Malins rad) och rost/<sak>-<svar|saga|rad>.m4a
const BOK: &str = "produktion/youtube/mix/gissa-ljudet-bokstaver";
/// märket: mitt x, y och diameter i px, lutning i grader. Uppe till vänster: sakerna lämnar bilden åt höger och får inte gå genom det.
/// Storleken som Gissa teckningens bokstavsmärke i liggande (gissa.js), utseendet ur verktyg/klistermarke.js
const MARKE: (f32, f32, f32, f32) = (210., 210., 230., -5.);
const TILL: f32 = 0.9; // kritan flyger från sin väntplats till märket, i en hög båge över saken
const MARKE_K: f32 = 160. * 0.64 / 140.; // bokstavens ruta (100 × 140) → märkets enheter (diameter 160)
const LINJE: &str = "#6B3F1D"; // bokstavens kritlinje, och kritan medan den ritar den
const RITB: f32 = 1.2; // kritan ritar bokstaven
const FONT: &str = "avsnitt/109-vad-gor-algen/fframes/media/fredoka-600.ttf"; // textremsan, tills rösten är inspelad

#[derive(Deserialize)]
struct BokData { drag: Vec<String>, mitt: f32, ton: String, rad: String, svar: Option<String>, saga: Option<String> }
/// t0: märket landar, rit: kritan ritar bokstaven, hopp: märket hoppar på Malins sista ord, ut: borta med saken
struct Bok { linje: Linje, mitt: f32, t0: f32, rit: (f32, f32), hopp: f32, ut: f32, svar: Option<String>, saga: Option<String>, rad: String }

fn clamp(x: f32) -> f32 { x.clamp(0., 1.) }
fn lerp(a: f32, b: f32, k: f32) -> f32 { a + (b - a) * k }
fn del((a, b): (f32, f32), t: f32) -> f32 { if b <= a { if t >= a { 1. } else { 0. } } else { clamp((t - a) / (b - a)) } }
/// jämn fart med mjuk start och mjukt slut (fyllningens drag)
fn jamn(k: f32) -> f32 { let r = 0.12; let v = 1. / (1. - r); if k < r { v * k * k / (2. * r) } else if k > 1. - r { 1. - v * (1. - k).powi(2) / (2. * r) } else { v * (k - r / 2.) } }
fn in_ut(k: f32) -> f32 { if k < 0.5 { 2. * k * k } else { 1. - (-2. * k + 2.).powi(2) / 2. } }
// ---------- saken (data/<sak>.json) ----------
#[derive(Deserialize)]
struct DelData { fil: String, roll: String, vrid: Option<[f32; 2]>, #[serde(default)] dx: f32, r: Option<f32> }
#[derive(Deserialize)]
struct SakData {
    storlek: [f32; 2], bbox: [f32; 4], form: String, kontur: String, bredd: f32, fyll: String, fyllbredd: f32, delar: Vec<DelData>,
    #[serde(default)] ogon: Vec<[f32; 3]>, #[serde(default)] ogonvita: bool, mun: Option<Vec<f32>>, #[serde(default)] nasa: Vec<Vec<f32>>, nas_farg: Option<String>, #[serde(default)] kinder: Vec<[f32; 3]>, kind_farg: Option<String>,
    siluett: Option<String>, siluettfarg: Option<String>,
    riktning: f32, #[serde(default)] hjulklipp: Vec<[f32; 3]>, propeller: Option<[f32; 3]>,
}

/// Hur saken blir levande (gissa.js liv), per sak som i dess index.html
enum Liv {
    /// går ut: takt (steg/s), studs (px), vagga (grader), sek, pick (hönan pickar först)
    Ga { takt: f32, studs: f32, vagga: f32, sek: f32, pick: u32, ljud: &'static str },
    /// skuttar ut med små hopp
    Skutta { hopp: f32, sek: f32 },
    /// kör efter banan [sekunder, dx, ljud, hopp]
    Kor { bana: Vec<(f32, f32, Option<&'static str>, bool)>, ljud: Option<&'static str> },
    /// rullar fram, lyfter snett uppåt och flyger ut
    Flyga { sek: f32, ljud: Option<&'static str> },
    /// guppar (vågorna, surret) och glider efter bana [(sekunder, dx)] som kor (gissa.js flyta)
    Flyta { bana: Vec<(f32, f32)>, ljud: &'static str },
    /// lyfter rakt upp: helikoptern svävar och flyger ut snett uppåt, raketen (skak) skakar först och åker rakt upp ur bild
    Lyfta { sek: f32, skak: bool, ljud: &'static str },
}

/// om saker frågar rösten "vad", om djuren "vem" (Sanna 2026-12-23)
const FORDON: [&str; 11] = ["traktor", "bil", "buss", "tag", "bat", "flygplan", "cykel", "helikopter", "brandbil", "raket", "cykelklocka"];
/// engelskan när kritan fyller (hmm-4 "Mmm. I wonder." lät konstigt, Sanna 2026-12-23): inspelningarna roster/en/undrar-<n>
const UNDRAR: [&str; 3] = ["Hmm, what could it be?", "Can you guess?", "What do you think it is?"];
fn undrar(sak: &str) -> Option<usize> {
    match sak { "hast" | "mus" | "traktor" => Some(2), "gris" | "katt" | "bi" | "bat" => Some(3), _ => None }
}

/// mappen i shorts/gissa, röst-nr (1–5, varianterna), lätet, livet
fn sak_info(sak: &str) -> (&'static str, u32, &'static str, Liv) {
    use Liv::*;
    let ga = |takt, studs, vagga, sek, pick, ljud| Ga { takt, studs, vagga, sek, pick, ljud };
    match sak {
        "ko" => ("bondgarden/ko", 1, "mu", ga(2.4, 9., 3., 4.5, 0, "steg")),
        "gris" => ("bondgarden/gris", 2, "noff", ga(2.4, 24., 2., 4., 0, "steg")),
        "far" => ("bondgarden/far", 3, "ba", ga(2.6, 12., 2.5, 4.2, 0, "steg")),
        "hast" => ("bondgarden/hast", 4, "gnagg", ga(3.4, 12., 1., 3., 0, "trav")),
        "hona" => ("bondgarden/hona", 5, "kluck", ga(3., 6., 4., 4.7, 2, "steg")),
        "katt" => ("bondgarden/katt", 2, "mjau", ga(1.6, 2., 0.6, 5.5, 0, "steg")),
        "hund" => ("bondgarden/hund", 3, "vov", ga(3.8, 16., 2.5, 2.6, 0, "steg")),
        "traktor" => ("bondgarden/traktor", 4, "tuff-tuff", Kor { bana: vec![(1.6, 190., None, false), (1.0, 190., Some("tuff-tuff"), false), (2.4, 1100., None, false)], ljud: Some("brum") }),
        "groda" => ("skogen/groda", 1, "kvak", Skutta { hopp: 4., sek: 3.5 }),
        "mus" => ("skogen/mus", 2, "mus-pip", ga(4., 4., 1., 2.6, 0, "smasteg")),
        "bil" => ("fordon/bil", 5, "tuta-tut", Kor { bana: vec![(1.2, 165., None, false), (0.5, 165., Some("hjul-gnissel"), false), (1.1, -120., None, false), (0.5, -120., None, false),
            (1.3, 1100., None, false), (0., -950., None, false), (1.9, 0., Some("dunk"), true), (0.8, 0., Some("tuta-tut"), false), (1.5, 1100., None, false)], ljud: Some("brum") }),
        "buss" => ("fordon/buss", 1, "buss-dorr", Kor { bana: vec![(1.3, 165., None, false), (1.2, 165., Some("buss-dorr"), false), (2.0, 1100., None, false)], ljud: Some("brum") }),
        "flygplan" => ("fordon/flygplan", 5, "flygplan", Flyga { sek: 3.6, ljud: None }),
        "anka" => ("bondgarden/anka", 1, "kvack", ga(3.2, 10., 6., 4.5, 0, "steg")),
        "bi" => ("skogen/bi", 4, "surr", Flyta { bana: vec![(1.5, 0.), (2.8, 1100.)], ljud: "surr" }),
        "uggla" => ("skogen/uggla", 3, "uggla", Flyga { sek: 3.6, ljud: Some("fladder") }),
        "tag" => ("fordon/tag", 3, "tag-tjoff", Kor { bana: vec![(4.0, 1150.)].into_iter().map(|(a, b)| (a, b, None, false)).collect(), ljud: Some("tuff-tuff") }),
        "bat" => ("fordon/bat", 4, "bat-tut", Flyta { bana: vec![(1.8, 0.), (3.0, 1100.)], ljud: "vagor" }),
        "cykel" => ("fordon/cykel", 1, "cykelklocka", Kor { bana: vec![(3.4, 1100., None, false)], ljud: None }),
        // fordon-mixen (../fordon-mix/spel.sh, 2026-12-25): samma läten och repliker som teckningarna i shorts/gissa/fordon
        "helikopter" => ("fordon/helikopter", 3, "helikopter-start", Lyfta { sek: 4.4, skak: false, ljud: "helikopter-surr" }),
        "brandbil" => ("fordon/brandbil", 2, "siren", Kor { bana: vec![(0.8, 0., Some("siren"), false), (3.0, 1100., None, false)], ljud: Some("brum") }),
        "raket" => ("fordon/raket", 3, "raket-start", Lyfta { sek: 3.4, skak: true, ljud: "raket-start" }),
        // resa-mixen (../resa-mix/plan.md)
        "orm" => ("savannen/orm", 3, "gissa-orm", ga(1.6, 3., 1.5, 4.5, 0, "glid")),
        "flodhast" => ("savannen/flodhast", 2, "gissa-flodhast", ga(1.9, 10., 3., 5., 0, "steg-stor")),
        "valross" => ("savannen/valross", 5, "gissa-valross", ga(1.7, 16., 3., 5., 0, "steg-stor")),
        // bokstäverna: nya saker har ingen Shorts-mapp, rösterna ligger i BOK/rost
        "grashoppa" => ("bokstaver/grashoppa", 1, "grashoppa", Skutta { hopp: 4., sek: 3.5 }),
        "cykelklocka" => ("bokstaver/cykelklocka", 1, "cykelklocka", Flyta { bana: vec![(1.0, 0.), (2.6, 1100.)], ljud: "cykelklocka" }),
        _ => panic!("okänd sak {sak}"),
    }
}

// ---------- ett streck: polylinje som kan ritas fram till en andel (som apple-porten) ----------
/// lyft[i]: kritan är lyft på väg till punkt i (nytt M i banan): inget streck, och den går dit tre gånger så fort
struct Linje { p: Vec<(f32, f32)>, s: Vec<f32>, lyft: Vec<bool> }
impl Linje {
    fn las(d: &str) -> Self {
        let mut tok: Vec<String> = vec![];
        let mut cur = String::new();
        for c in d.chars() {
            if c.is_ascii_alphabetic() || c == ' ' || c == ',' || (c == '-' && !cur.is_empty()) {
                if !cur.is_empty() { tok.push(std::mem::take(&mut cur)); }
                if c.is_ascii_alphabetic() { tok.push(c.to_string()); } else if c == '-' { cur.push(c); }
            } else { cur.push(c); }
        }
        if !cur.is_empty() { tok.push(cur); }
        let (mut p, mut i, mut cmd, mut start) = (vec![], 0, 'M', (0., 0.));
        let mut nya = vec![];   // var nya drag börjar
        let num = |i: &mut usize| -> f32 { *i += 1; tok.get(*i - 1).and_then(|x| x.parse().ok()).unwrap_or(0.) };
        while i < tok.len() {
            if tok[i].chars().next().is_some_and(|c| c.is_ascii_alphabetic()) { cmd = tok[i].chars().next().unwrap(); i += 1; }
            match cmd {
                'M' | 'L' => { let q = (num(&mut i), num(&mut i)); if cmd == 'M' { start = q; cmd = 'L'; nya.push(p.len()); } p.push(q); }
                'C' => {
                    let a = *p.last().unwrap_or(&(0., 0.));
                    let (b, c, e) = ((num(&mut i), num(&mut i)), (num(&mut i), num(&mut i)), (num(&mut i), num(&mut i)));
                    for n in 1..=8 {
                        let u = n as f32 / 8.; let v = 1. - u;
                        let w = [v * v * v, 3. * v * v * u, 3. * v * u * u, u * u * u];
                        p.push((w[0] * a.0 + w[1] * b.0 + w[2] * c.0 + w[3] * e.0, w[0] * a.1 + w[1] * b.1 + w[2] * c.1 + w[3] * e.1));
                    }
                }
                'Z' | 'z' => p.push(start),
                _ => i += 1,
            }
        }
        let mut s = vec![0.];
        let lyft: Vec<bool> = (0..p.len()).map(|i| i > 0 && nya.contains(&i)).collect();
        for (i, w) in p.windows(2).enumerate() { s.push(s.last().unwrap() + (w[1].0 - w[0].0).hypot(w[1].1 - w[0].1) * if lyft[i + 1] { 0.33 } else { 1. }); }
        Self { p, s, lyft }
    }
    fn langd(&self) -> f32 { *self.s.last().unwrap_or(&0.) }
    fn punkt(&self, k: f32) -> (f32, f32) {
        if self.p.len() < 2 { return self.p.first().copied().unwrap_or((0., 0.)); }
        let l = clamp(k) * self.langd();
        let i = self.s.partition_point(|&x| x < l).clamp(1, self.p.len() - 1);
        let u = if self.s[i] > self.s[i - 1] { (l - self.s[i - 1]) / (self.s[i] - self.s[i - 1]) } else { 1. };
        let bage = if self.lyft[i] { 0.18 * (self.p[i].0 - self.p[i - 1].0).hypot(self.p[i].1 - self.p[i - 1].1) * (PI * u).sin() } else { 0. };   // lyft: i en liten båge
        (lerp(self.p[i - 1].0, self.p[i].0, u), lerp(self.p[i - 1].1, self.p[i].1, u) - bage)
    }
    fn fram_till(&self, k: f32) -> String {
        let l = clamp(k) * self.langd();
        let mut d = format!("M{:.1} {:.1}", self.p[0].0, self.p[0].1);
        for i in 1..self.p.len() {
            if self.s[i] >= l { if !self.lyft[i] { let q = self.punkt(k); d += &format!("L{:.1} {:.1}", q.0, q.1); } break; }
            d += &format!("{}{:.1} {:.1}", if self.lyft[i] { "M" } else { "L" }, self.p[i].0, self.p[i].1);
        }
        d
    }
}

/// en ljudbit: länkens namn i mediamappen, start, slut (None = filen ut), volym, var i filen, toning ut
struct Ljud { fil: String, t0: f32, t1: Option<f32>, vol: f32, ss: f32, fut: f32 }

struct Tider { rit: (f32, f32), fyll: (f32, f32), svar: f32, saga: f32, lat: f32, liv: (f32, f32), slut: f32 }

pub struct GissaLjud {
    sak: SakData,
    kontur: Linje,
    fyll: Linje,
    /// duken (bildens px) → bilden: skala och förskjutning
    s: f32, ox: f32, oy: f32,
    fot: (f32, f32), // fotpunkten i bildens px (vridpunkt för hela teckningen)
    liv: Liv,
    t: Tider,
    ljud: Vec<Ljud>,
    filer: Vec<(String, String)>, // (namn i mediamappen, sökväg från repots rot)
    namn: String,
    /// rösterna (start, slut) i tidsordning, för undertexterna
    roster: Vec<(f32, f32)>,
    srt: String, egen_text: Option<&'static str>,
    /// där musiken sänks: rösterna och lätena
    tyst: Vec<(f32, f32)>,
    bok: Option<Bok>,
    /// textremsor för repliker som inte är inspelade än: (start, längd, text)
    remsor: Vec<(f32, f32, String)>,
}

impl std::fmt::Debug for GissaLjud {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("GissaLjud") }
}

/// ljudfilens längd i s (ffprobe; bara i konstruktorn)
fn probe(fil: &str) -> f32 {
    let o = std::process::Command::new("ffprobe").args(["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", fil]).output().expect("ffprobe");
    String::from_utf8_lossy(&o.stdout).trim().parse().unwrap_or(0.)
}
/// ljudets styrka i LUFS (ebur128; en sekunds tystnad efter, så att korta ljud går att mäta)
fn lufs(fil: &str) -> f32 {
    let o = std::process::Command::new("ffmpeg").args(["-nostats", "-i", &format!("{ROT}/{fil}"), "-af", "apad=pad_dur=1,ebur128", "-f", "null", "-"]).output().expect("ffmpeg");
    let t = String::from_utf8_lossy(&o.stderr).to_string();
    t.rsplit("I:").next().and_then(|x| x.split_whitespace().next()).and_then(|x| x.parse().ok()).expect("ebur128")
}
fn finns(fil: &str) -> bool { std::path::Path::new(&format!("{ROT}/{fil}")).exists() }
fn effekt(n: &str) -> String { format!("assets/ljud/effekter/{n}/{n}-1.m4a") }
fn lank(fil: &str) -> String { fil.replace('/', "_") }

impl GissaLjud {
    pub fn new(sak_namn: &str, en: bool, pl: bool, sist: bool) -> Self {
        let json = std::fs::read_to_string(format!("{}/data/{sak_namn}.json", env!("CARGO_MANIFEST_DIR"))).expect("data/<sak>.json: kör prep.py");
        let sak: SakData = serde_json::from_str(&json).expect("data/<sak>.json");
        let (mapp, nr, lat, liv) = sak_info(sak_namn);
        let mut niva: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{ROT}/{GISSA}/ljudniva.json")).unwrap()).unwrap();

        // de nya ljuden (../ljud.json): nivåade mot rösterna, i samma form som ljudniva.json; saknas filen gäller det gamla ljudet
        let nya: serde_json::Value = std::fs::read_to_string(format!("{}/../ljud.json", env!("CARGO_MANIFEST_DIR"))).ok()
            .map(|x| serde_json::from_str(&x).expect("ljud.json")).unwrap_or_default();
        let mut nytt = |nyckel: &str, mal: f32| -> Option<String> {
            let post = &nya[nyckel];
            let fil = post["fil"].as_str().filter(|f| finns(f))?.to_string();
            let mut n = post.clone();
            n.as_object_mut()?.remove("fil");
            n["x"] = (10f32.powf((mal - lufs(&fil)) / 20.) / (1.5 * 0.4) * post["x"].as_f64().unwrap_or(1.) as f32).into();
            n["liv"] = serde_json::json!({ "x": 10f32.powf((MOTOR_LUFS - lufs(&fil)) / 20.) / (1.5 * 0.4), "ss": post["ss"].as_f64().unwrap_or(0.) });
            niva[&fil] = n;
            Some(fil)
        };
        let latfil = nytt(sak_namn, LAT_LUFS).unwrap_or_else(|| { eprintln!("{sak_namn}: gamla ljudet (saknas i ljud.json)"); effekt(lat) });
        let motor = if sak_namn == "buss" { nytt("buss-kor", MOTOR_LUFS) } else { None };

        // duken in i bild: högst MAX_H hög och MAX_B bred, mitt på x, foten på BOTTEN
        let [x0, y0, x1, y1] = sak.bbox;
        let s = (MAX_H / (y1 - y0)).min(if sak_namn == "tag" { 1240. } else { MAX_B } / (x1 - x0));   // tåget är långt och lågt
        let (ox, oy) = (MITT_X - s * (x0 + x1) / 2., BOTTEN - s * y1);
        let fot = ((x0 + x1) / 2., y1);

        // röster (gissa.js KOMBO, ljudforst: hör du / vem låter så i två varianter efter röst-nr)
        let r = if en { "assets/ljud/roster/en" } else if pl { "assets/ljud/roster/pl" } else { "assets/ljud/roster" };
        let hmm = ["hmm-3", "hmm-4", "hmm-1", "hmm-4", if en { "hmm-5" } else { "hmm-3" }][nr as usize - 1];
        let hmm = if en { undrar(sak_namn).map(|n| format!("undrar-{n}")) } else { None }.unwrap_or(hmm.to_string());
        for n in 1..=3 { niva[&format!("assets/ljud/roster/en/undrar-{n}.m4a")] = serde_json::json!({ "x": 0.75 }); }   // lite svagare än frågan, som de andra hmm
        let hejda = ["hej-da-2", "hej-da-1", "hej-da-1", "hej-da-2", "hej-da-3"][nr as usize - 1];
        let v = (nr - 1) % 2 + 1;
        let fordon = FORDON.contains(&sak_namn);   // hor-du-2 säger "Vem är det?", hor-du-3 "Vad är det?"
        let (hmm, hejda, hor, vem) = (format!("{r}/{hmm}.m4a"), format!("{r}/{hejda}.m4a"), format!("{r}/hor-du-{}.m4a", if v == 2 && fordon { 3 } else { v }), format!("{r}/{}-later-sa-{v}.m4a", if fordon { "vad" } else { "vem" }));
        let egen = if en { format!("{GISSA}/{mapp}/en") } else if pl { format!("{GISSA}/{mapp}/pl") } else { format!("{GISSA}/{mapp}") };
        // bokstäverna: bara på svenska (engelskan får egna ord, polskan har inga). En rad som inte är inspelad än får en textremsa och en uppskattad längd
        let bokdata: Option<BokData> = std::env::var("BOKSTAVER").ok().filter(|v| !en && !pl && !v.is_empty() && v != "0").map(|_| {
            let alla: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{ROT}/{BOK}/bokstaver.json")).expect("bokstaver.json")).expect("bokstaver.json");
            serde_json::from_value(alla[sak_namn].clone()).unwrap_or_else(|e| panic!("{sak_namn} i bokstaver.json: {e}"))
        });
        // står svaret eller sagoraden i bokstaver.json är det en ny replik (BOK/rost), annars Shortsens
        let rost = |namn: &str, ny: bool| if ny { format!("{BOK}/rost/{sak_namn}-{namn}.m4a") } else { format!("{egen}/{namn}.m4a") };
        let mut saga = rost("saga", bokdata.as_ref().is_some_and(|b| b.saga.is_some()));
        let svar = rost("svar", bokdata.as_ref().is_some_and(|b| b.svar.is_some()));
        let rad = format!("{BOK}/rost/{sak_namn}-rad.m4a");
        // filmens egen säga-rad på svenska (tåget, raketen) går före Shortsens; texten till undertexterna i EGEN_SAGA.
        // Saknas inspelningen gäller Shortsens rad. Nivån: -19,2 LUFS i klippet, som tågets rad (x 0,87 vid -18,0).
        let egen_saga = if en || pl { None } else { EGEN_SAGA.iter().find(|x| x.0 == sak_namn && finns(x.1)) };
        if let Some((_, fil, _)) = egen_saga { saga = fil.to_string(); niva[*fil] = serde_json::json!({ "x": 10f32.powf((-19.2 - lufs(fil)) / 20.) }); }
        let nv = &niva[&latfil];
        let latfil_spelas = nv["fil"].as_str().map(String::from).unwrap_or(latfil.clone());
        let d = |f: &str| probe(&format!("{ROT}/{f}"));
        let pe = if en { 0.2 } else { 0. };
        let d_lat = nv["langd"].as_f64().map(|x| x as f32).unwrap_or_else(|| d(&latfil_spelas) - nv["ss"].as_f64().unwrap_or(0.) as f32);
        let mut remsor: Vec<(f32, f32, String)> = vec![];
        let dt = |fil: &str, text: Option<&String>| if finns(fil) { d(fil) } else { text.map_or(0., |x| 0.5 + 0.065 * x.chars().count() as f32) };
        let bd = bokdata.as_ref();
        let (d_hor, d_vem, d_svar, d_saga, d_hejda) = (d(&hor), d(&vem), dt(&svar, bd.and_then(|b| b.svar.as_ref())), dt(&saga, bd.and_then(|b| b.saga.as_ref())), d(&hejda));

        let hor_t = LAT1 + d_lat + 0.6 + pe;
        let lat2 = hor_t + d_hor + 0.5 + pe;
        let vem_t = lat2 + d_lat + 0.6 + pe;
        let rit = (vem_t + d_vem + 0.6 + pe, vem_t + d_vem + 0.6 + pe + KONTUR);
        let fyll = (rit.1 + MELLAN, rit.1 + MELLAN + FYLL);
        let hmm_t = fyll.0;
        let svar_t = fyll.1 + 0.8 + PAUS;   // pausen räknas från att kritan har glidit undan
        let saga_t = svar_t + (d_svar + 0.5 + pe).max(1.);
        let lat_t = saga_t + d_saga + 0.5;
        let liv_sek = match &liv { Liv::Ga { sek, .. } | Liv::Skutta { sek, .. } | Liv::Flyga { sek, .. } | Liv::Lyfta { sek, .. } => *sek, Liv::Kor { bana, .. } => bana.iter().map(|b| b.0).sum(), Liv::Flyta { bana, .. } => bana.iter().map(|b| b.0).sum() };
        // bokstaven efter lätet: märket landar, kritan ritar bokstaven, den säger sin bokstav, 0,6 s, Malins rad, och sedan livet
        let bok_t = lat_t + d_lat + 0.4;
        let bok_rit = (bok_t + TILL, bok_t + TILL + RITB);
        let ton_t = bok_rit.1 + 0.15;
        let rad_t = ton_t + bd.map_or(0., |b| d(&b.ton)) + 0.6;
        let d_rad = dt(&rad, bd.map(|b| &b.rad));
        let liv_t = if bd.is_some() { (rad_t + d_rad + 0.5, rad_t + d_rad + 0.5 + liv_sek) } else { (lat_t + 0.5, lat_t + 0.5 + liv_sek) };
        let hejda_t = liv_t.1 - 0.8;
        if let Some(b) = bd {
            for (fil, t0, langd, text) in [(&svar, svar_t, d_svar, b.svar.as_ref()), (&saga, saga_t, d_saga, b.saga.as_ref()), (&rad, rad_t, d_rad, Some(&b.rad))] {
                if let (false, Some(x)) = (finns(fil), text) { remsor.push((t0, langd, x.clone())); }
            }
        }

        // ljuden (gissa.js LJUD), vol × ljudniva.json, i render.mjs-nivåer (vol × 0,4)
        let mut ljud: Vec<Ljud> = vec![];
        let mut lagg = |fil: &str, t0: f32, vol: f32, langd: Option<f32>, slinga: bool| {
            if !finns(fil) { eprintln!("ljudet saknas, hoppas över: {fil}"); return; }
            let n = if slinga { &niva[fil]["liv"] } else { &niva[fil] };
            let fil = n["fil"].as_str().unwrap_or(fil).to_string();
            let vol = vol * n["x"].as_f64().unwrap_or(1.) as f32;
            let ss = n["ss"].as_f64().unwrap_or(0.) as f32;
            let langd = n["langd"].as_f64().map(|x| x as f32).or(langd);
            let fut = n["fade"].as_f64().map(|x| x as f32).unwrap_or(if slinga { 0.6 } else if langd.is_some() { 0.1 } else { 0. });
            match (langd, slinga) {
                (None, _) => ljud.push(Ljud { fil, t0, t1: None, vol, ss, fut }),
                (Some(l), false) => ljud.push(Ljud { fil, t0, t1: Some(t0 + l), vol, ss, fut }),
                (Some(l), true) => {   // slinga: filen om och om igen (från ss)
                    let fl = (probe(&format!("{ROT}/{fil}")) - ss).max(0.2);
                    let mut a = t0;
                    while a < t0 + l - 1e-3 { let b = (a + fl).min(t0 + l); ljud.push(Ljud { fil: fil.clone(), t0: a, t1: Some(b), vol, ss, fut: if b >= t0 + l - 1e-4 { fut } else { 0. } }); a = b; }
                }
            }
        };
        lagg(&latfil, LAT1, 1.5, None, false);
        lagg(&hor, hor_t, 2.5, None, false);
        lagg(&latfil, lat2, 1.5, None, false);
        lagg(&vem, vem_t, 2.5, None, false);
        for (a, b) in [rit, fyll] { lagg(&effekt("skrrrrt-lang"), a, 3., Some(b - a), true); }
        lagg(&hmm, hmm_t, 2.2, None, false);
        lagg(&effekt("pop"), svar_t, 0.7, None, false);
        lagg(&effekt("pling"), svar_t + 0.1, 0.5, None, false);
        lagg(&svar, svar_t, 2.5, None, false);
        lagg(&saga, saga_t, 2.5, None, false);
        lagg(&latfil, lat_t, 1.5, None, false);
        if let Some(b) = bd {
            lagg(&effekt("pop"), bok_t, 0.6, None, false);
            lagg(&effekt("skrrrrt-lang"), bok_rit.0, 3., Some(RITB), true);
            lagg(&b.ton, ton_t, 2.5, None, false);
            if finns(&rad) { lagg(&rad, rad_t, 2.5, None, false); }
        }
        if sist { lagg(&hejda, hejda_t, 2.5, None, false); }
        match &liv {
            Liv::Ga { pick, ljud: l, .. } => {
                let pk = *pick as f32 * 0.6;
                lagg(&effekt(l), liv_t.0 + pk, 1.5, Some(liv_sek - pk), true);
                for i in 0..*pick { lagg(&effekt("pick"), liv_t.0 + i as f32 * 0.6 + 0.3, 1.5, None, false); }
            }
            Liv::Kor { bana, ljud: l } => {
                // samma läte på vägen som i gissningen (tutan, tuffandet); bussdörren pyser när bussen stannar
                let pa_vag = |lj: &str| if lj == lat && sak_namn != "buss" { latfil.clone() } else { effekt(lj) };
                if let Some(l) = l { lagg(&motor.clone().unwrap_or(effekt(l)), liv_t.0, 1.5, Some(liv_sek), true); }
                let mut t0 = liv_t.0;
                for (sek, _, lj, hopp) in bana { if let Some(lj) = lj { lagg(&pa_vag(lj), if *hopp { t0 + sek / 2. } else { t0 }, 1.5, None, false); } t0 += sek; }
            }
            Liv::Flyga { ljud: Some(l), .. } | Liv::Flyta { ljud: l, .. } | Liv::Lyfta { ljud: l, .. } => lagg(&if *l == lat { latfil.clone() } else { effekt(l) }, liv_t.0, 1.5, Some(liv_sek), true),
            Liv::Skutta { .. } | Liv::Flyga { .. } => {}
        }
        let mut roster: Vec<(f32, f32)> = ljud.iter().filter(|l| l.fil.contains("/roster/") || l.fil.ends_with("/svar.m4a") || l.fil.ends_with("/saga.m4a") || egen_saga.is_some_and(|x| l.fil == x.1) || l.fil.starts_with(&format!("{BOK}/rost/")))
            .filter(|l| !bd.is_some_and(|b| l.fil == b.ton))   // bokstavens ton är ingen replik
            .map(|l| (l.t0, l.t0 + probe(&format!("{ROT}/{}", l.fil)))).collect();
        roster.sort_by(|a, b| a.0.total_cmp(&b.0));
        let tyst = [LAT1, lat2, lat_t].iter().map(|&a| (a, a + d_lat)).chain(roster.iter().copied()).chain(bd.map(|b| (ton_t, ton_t + d(&b.ton)))).collect();
        let srt = format!("produktion/youtube/shorts/undertexter/mix/gissa-{sak_namn}-ljud{}{}.srt", if sist { "-sist" } else { "" }, if en { "-en" } else { "" });
        let mut filer: Vec<(String, String)> = ljud.iter().map(|l| (lank(&l.fil), l.fil.clone())).collect();
        for l in &mut ljud { l.fil = lank(&l.fil); }
        for dl in &sak.delar { filer.push((lank(&dl.fil), dl.fil.clone())); }
        if let Some(f) = &sak.siluett { filer.push((lank(f), f.clone())); }
        if !remsor.is_empty() { filer.push(("fredoka-600.ttf".into(), FONT.into())); }
        filer.sort(); filer.dedup();
        let bok = bokdata.map(|b| Bok { linje: Linje::las(&b.drag.join(" ")), mitt: b.mitt, t0: bok_t, rit: bok_rit, hopp: rad_t + d_rad - 0.45, ut: f32::MAX, svar: b.svar, saga: b.saga, rad: b.rad });

        let mut v = Self { kontur: Linje::las(&sak.kontur), fyll: Linje::las(&sak.fyll), s, ox, oy, fot, liv, ljud, filer, roster, srt, tyst, egen_text: egen_saga.map(|x| x.2), namn: format!("gissaljud-v2-{sak_namn}{}", if en { "-en" } else if pl { "-pl" } else { "" }),
            t: Tider { rit, fyll, svar: svar_t, saga: saga_t, lat: lat_t, liv: liv_t, slut: 0. }, sak, bok, remsor };
        // klippet slutar TOMT efter att saken har lämnat bilden; livets ljud tonas ut med den
        let borta = v.borta();
        // märket tonar bort första gången saken är ute: bilen kommer tillbaka från vänster, under märkets plats
        let (a, n) = (liv_t.0, ((borta - liv_t.0) * 30.) as i32);
        let ute = (0..=n).map(|i| a + i as f32 / 30.).find(|&t| !v.syns(t)).unwrap_or(borta);
        if let Some(b) = &mut v.bok { b.ut = ute; }
        v.t.slut = (borta + TOMT).max(if sist { hejda_t + d_hejda + 0.4 } else { 0. });
        v.ljud.retain(|l| l.t0 < borta || l.t0 < hejda_t + 0.01);
        for l in &mut v.ljud { if l.t0 >= liv_t.0 && l.t1.is_some_and(|b| b > borta + 0.2) { l.t1 = Some(borta + 0.2); l.fut = 0.6; } }
        v
    }

    /// när saken senast syns i bild (bilen kommer tillbaka en gång)
    fn borta(&self) -> f32 {
        let (a, b) = self.t.liv;
        let n = ((b - a) * 30.) as i32;
        (0..=n).rev().map(|i| a + i as f32 / 30.).find(|&t| self.syns(t)).map_or(b, |t| (t + 1. / 30.).min(b))
    }
    /// syns något av saken i bild vid t
    fn syns(&self, t: f32) -> bool {
        let [x0, y0, x1, y1] = self.sak.bbox;
        let (vx, hx, uy, ny) = (self.ox + self.s * x0, self.ox + self.s * x1, self.oy + self.s * y0, self.oy + self.s * y1);
        let (dx, dy, ..) = self.levande(t);
        vx + dx < 1930. && hx + dx > -10. && ny + dy > -10. && uy + dy < 1090.
    }

    /// undertexterna (<ut>.srt: raderna ur den gamla filmens srt, i tidsordning, med de här tiderna) och
    /// var musiken ska sänkas (<ut>.tyst: start slut per rad)
    pub fn skriv_srt(&self, ut: &str) {
        // en ny sak i bokstavsfilmen har ingen gammal film: frågorna är ankans (röst 1), svaret och sagoraden står i bokstaver.json
        let ny = self.bok.as_ref().is_some_and(|b| b.svar.is_some()) && !std::path::Path::new(&format!("{ROT}/{}", self.srt)).exists();
        let srt = if ny { "produktion/youtube/shorts/undertexter/mix/gissa-anka-ljud.srt" } else { self.srt.as_str() };
        let gammal = std::fs::read_to_string(format!("{ROT}/{srt}")).expect("undertexterna (srt.mjs --mix --ljudforst) saknas");
        let mut texter: Vec<&str> = gammal.split("\n\n").filter_map(|b| { let r: Vec<&str> = b.trim().lines().collect(); (r.len() >= 3).then(|| r[2]) }).collect();
        if let Some(t) = self.egen_text { texter.insert(4, t); }   // efter svaret
        // det som är nytt mot den gamla filmens undertexter: "vad" om fordonen, och engelskans fraser
        let en = self.namn.ends_with("-en");
        let sak = self.namn.trim_start_matches("gissaljud-v2-").trim_end_matches("-en");
        let (fordon, tva) = (FORDON.contains(&sak), sak_info(sak).1 % 2 == 0);
        match (en, fordon, tva) {
            (false, true, false) => texter[1] = "Vad låter så?",
            (false, true, true) => { texter[0] = "Hör du? Vad är det?"; texter[1] = "Hmm … vad låter så?"; }
            (true, true, false) => texter[1] = "What makes that sound?",
            (true, true, true) => { texter[0] = "Do you hear that? What is it?"; texter[1] = "Hmm… what makes that sound?"; }
            (true, false, true) => { texter[0] = "Do you hear it? Who is that?"; texter[1] = "Hmm… who makes that sound?"; }
            _ => {}
        }
        if let (true, Some(n)) = (en, undrar(sak)) { texter[2] = UNDRAR[n - 1]; }
        if let Some(b) = &self.bok {   // bokstavsfilmen: nya svar och sagorader, och "Ko börjar på K!" sist när den är inspelad
            if let Some(t) = &b.svar { texter[3] = t; }
            if let Some(t) = &b.saga { texter[4] = t; }
            if texter.len() < self.roster.len() { texter.push(&b.rad); }
        }
        assert_eq!(texter.len(), self.roster.len(), "{}: {} rader i srt, {} röster (bokstavsfilmen: är alla rader i rost/ inspelade?)", self.srt, texter.len(), self.roster.len());
        let tid = |s: f32| { let ms = (s * 1000.).round() as u64; format!("{:02}:{:02}:{:02},{:03}", ms / 3_600_000, ms / 60_000 % 60, ms / 1000 % 60, ms % 1000) };
        let rader: Vec<String> = self.roster.iter().zip(&texter).enumerate().map(|(i, ((a, e), t))| format!("{}\n{} --> {}\n{t}\n", i + 1, tid(*a), tid(*e))).collect();
        std::fs::write(format!("{ut}.srt"), rader.join("\n")).expect("srt");
        std::fs::write(format!("{ut}.tyst"), self.tyst.iter().map(|(a, b)| format!("{a:.3} {b:.3}\n")).collect::<String>()).expect("tyst");
    }

    /// mappen med länkar till bilderna och ljuden (MediaDirectory läser en platt mapp)
    pub fn mediamapp(&self) -> std::path::PathBuf {
        let mapp = std::env::temp_dir().join(&self.namn);
        let _ = std::fs::remove_dir_all(&mapp);
        std::fs::create_dir_all(&mapp).expect("mediamappen");
        for (n, f) in &self.filer { let _ = std::os::unix::fs::symlink(format!("{ROT}/{f}"), mapp.join(n)); }
        mapp
    }

    /// livet: (dx, dy, vrid i grader, benens sving, hjulens rullning i px, sving för svans/huvud)
    fn levande(&self, t: f32) -> (f32, f32, f32, f32, f32) {
        let (a, b) = self.t.liv;
        let tt = t - a;
        let r = self.sak.riktning;
        if tt <= 0. { return (0., 0., 0., 0., 0.); }
        let k = clamp(tt / (b - a));
        let ut = 1650.;   // ut ur bild från mitten
        match &self.liv {
            Liv::Ga { takt, studs, vagga, pick, .. } => {
                let pk = *pick as f32 * 0.6;
                if tt < pk { return (0., 0., 20. * (PI * (tt / 0.6 % 1.)).sin().powi(2) * -r, 0., 0.); }   // pickar: lutar fram mot huvudet
                let tg = tt - pk; let kg = clamp(tg / (b - a - pk));
                let fas = tg * takt * PI; let start = clamp(kg / 0.15);
                let dx = r * ut * (if kg < 0.2 { kg * kg / 0.4 } else { kg - 0.1 }) / 0.9;
                (dx, -studs * 1.14 * fas.sin().abs() * start, vagga * fas.sin() * start, 14. * fas.sin() * start, dx)
            }
            Liv::Skutta { hopp, .. } => {
                let u = (k * hopp) % 1.; let luft = (PI * u).sin();
                (r * ut * k, -68. * luft, -4. * r * (2. * PI * u).sin(), 14. * luft, 0.)
            }
            Liv::Kor { bana, .. } => {
                let (mut t0, mut dx0) = (0., 0.);
                for (i, (sek, dx, _, hopp)) in bana.iter().enumerate() {
                    let dx = dx * BANA_K;
                    if tt < t0 + sek || i == bana.len() - 1 {
                        let kb = in_ut(del((t0, t0 + sek), tt));
                        let x = r * lerp(dx0, dx, kb);
                        let rullar = dx != dx0 && kb < 1.;
                        let dy = (if rullar { -4. * (tt * 9.).sin().abs() } else { 0. }) - if *hopp { 38. * (PI * del((0.4, 0.6), kb)).sin() } else { 0. };
                        return (x, dy, 0., 0., x);
                    }
                    t0 += sek; dx0 = dx;
                }
                (0., 0., 0., 0., 0.)
            }
            Liv::Flyta { bana, .. } => {
                let s = clamp(tt / 0.5);
                let (mut t0, mut dx0) = (0., 0.);
                let mut x = 0.;
                for (i, (sek, dx)) in bana.iter().enumerate() {
                    let dx = dx * BANA_K;
                    if tt < t0 + sek || i == bana.len() - 1 { x = r * lerp(dx0, dx, in_ut(del((t0, t0 + sek), tt))); break; }
                    t0 += sek; dx0 = dx;
                }
                (x, 22. * (tt * 3.4).sin() * s, 2.5 * (tt * 3.4 - 1.).sin() * s, 0., 0.)
            }
            Liv::Lyfta { skak: true, .. } => {   // raketen: skakar på stället, sedan rakt upp, fortare och fortare
                let u = clamp((k - 0.3) / 0.7);
                (5. * (tt * 38.).sin() * (1. - u), -1500. * u * u, 0., 0., 0.)
            }
            Liv::Lyfta { .. } => {   // helikoptern: lyfter rakt upp och svävar, sedan ut snett uppåt med nosen lite ner
                let (upp, bort) = (in_ut(clamp(k / 0.4)), clamp((k - 0.45) / 0.55));
                (r * ut * bort * bort, -230. * upp + 8. * (tt * 3.4).sin() * upp - 420. * bort * bort, 7. * r * in_ut(clamp(bort / 0.3)), 0., 0.)
            }
            Liv::Flyga { .. } => {
                let dx = 3200. * k * k; let upp = (dx - 530.).max(0.);
                (r * dx, -0.5 * upp, -12. * r * clamp(upp / 530.), 0., r * dx)
            }
        }
    }

    /// märkets rörelse (klistermarke.js markeSlag och gung): (dy, vrid, sx, sy); och ett litet hopp på Malins sista ord
    fn marke_lage(&self, b: &Bok, t: f32) -> (f32, f32, f32, f32) {
        let q = t - b.t0;
        if q < 0. { let k = clamp(1. + q / 0.18); return (-46. * (1. - k * k), 10. * (1. - k), 1.15 - 0.15 * k, 1.15 - 0.15 * k); }
        let (s, g) = ((-q * 9.).exp() * (q * 28.).cos(), (1.9 * t + MARKE.0 * 0.01).sin());
        (3. * g - 14. * (PI * del((b.hopp, b.hopp + 0.4), t)).sin(), 5. * (-q * 6.).exp() * (q * 26.).sin() + 1.2 * g, 1. + 0.12 * s, 1. - 0.14 * s)
    }
    /// bokstavslinjens ände i bildens px när andelen k är ritad (hoptryckningen när märket landar är över då)
    fn marke_spets(&self, b: &Bok, k: f32, t: f32) -> (f32, f32) {
        let (dy, rot, ..) = self.marke_lage(b, t);
        let (p, s, v) = (b.linje.punkt(k), MARKE.2 / 160., (MARKE.3 + rot).to_radians());
        let (x, y) = (s * MARKE_K * (p.0 - b.mitt), s * MARKE_K * (p.1 - 70.));
        (MARKE.0 + x * v.cos() - y * v.sin(), MARKE.1 + dy * s + x * v.sin() + y * v.cos())
    }
    /// bokstavsmärket: vit kant, ljust gyllene platta, mjuk skugga, bokstaven i krita och tre gnistor när det landar (klistermarke.js)
    fn marke<'a>(&self, b: &Bok, t: f32) -> Svgr<'a> {
        let q = t - b.t0;
        if q < -0.18 || t > b.ut { return Svgr::empty(); }
        let (dy, rot, sx, sy) = self.marke_lage(b, t);
        let (x, y, d, tilt) = MARKE;
        let (s, op) = (d / 160., clamp((b.ut - t) / 0.3));
        let kant = (3. + 0.01 * d) / s;
        let ritat = in_ut(del(b.rit, t));
        let bokstav = if ritat > 0. { fframes::svgr!(<g transform={format!("scale({MARKE_K:.4}) translate({} -70)", -b.mitt)}>
            <path d={b.linje.fram_till(ritat)} fill="none" stroke={LINJE} stroke-width={10. / MARKE_K} stroke-linecap="round" stroke-linejoin="round" /></g>) } else { Svgr::empty() };
        let stj = |x: f32, y: f32, r: f32| { let c = r * 0.16; format!("M{x} {}Q{} {} {} {y}Q{} {} {x} {}Q{} {} {} {y}Q{} {} {x} {}Z", y - r, x + c, y - c, x + r, x + c, y + c, y + r, x - c, y + c, x - r, x - c, y - c, y - r) };
        let p = if q < 0. || q > 0.5 { 0. } else if q < 0.08 { 1.15 * q / 0.08 } else if q < 0.16 { 1.15 - 0.15 * (q - 0.08) / 0.08 } else { let k = clamp((q - 0.38) / 0.12); 1. - k * k * (3. - 2. * k) };
        let gnistor: Vec<Svgr<'a>> = [(-1., -1.), (1., -0.6), (0.8, 1.)].iter().enumerate().filter(|_| 16. * s * p > 0.5).map(|(j, &(a, c))| {
            let (gx, gy, r) = (x + a * (d / 2. + 22. * s), y + c * (d / 2. + 10. * s), 16. * s * p);
            fframes::svgr!(<g transform={format!("rotate({} {gx:.1} {gy:.1})", j * 20)}><path d={stj(gx, gy, r)} fill="#F2C94C" stroke="#fff" stroke-width={3. + 0.16 * r} stroke-linejoin="round" paint-order="stroke" /><path d={stj(gx, gy, r * 0.5)} fill="#FFF7D6" /></g>)
        }).collect();
        let tr = format!("translate({x:.2} {:.2}) rotate({:.2}) scale({s:.4}) translate(0 80) scale({sx:.4} {sy:.4}) translate(0 -80)", y + dy * s, tilt + rot);
        fframes::svgr!(<g opacity={op}><g transform={tr}>
            <circle cx="3.4" cy="5.7" r="80" fill="rgba(70,45,20,0.22)" filter="url(#mk-skugga)" />
            <circle r="80" fill="#fff" filter="url(#mk-kant)" /><circle r={80. - kant} fill="#F6DC94" />{bokstav}</g>{gnistor}</g>)
    }
    /// textremsan: en replik som inte är inspelad än (som ABC väska)
    fn remsa<'a>(&self, t: f32) -> Svgr<'a> {
        let Some((a, l, text)) = self.remsor.iter().find(|r| t >= r.0 && t < r.0 + r.1 + 0.5) else { return Svgr::empty() };
        let (k, b) = (del((*a, a + 0.15), t) * (1. - del((a + l + 0.3, a + l + 0.5), t)), 80. + 23.5 * text.chars().count() as f32);
        fframes::svgr!(<g opacity={k}>
            <rect x={960. - b / 2.} y="984" width={b} height="72" rx="36" fill="#FFFFFF" opacity="0.9" />
            <text x="960" y="1035" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill={LINJE}>{text.clone()}</text>
        </g>)
    }

    /// kritan: spetsen i bildens px (skärmen), eller None när den är utanför bild
    fn kritan(&self, t: f32) -> Option<(f32, f32)> {
        let tt = &self.t;
        let skarm = |p: (f32, f32)| (self.ox + self.s * p.0, self.oy + self.s * p.1);
        // mellan två punkter i en liten båge
        let glid = |a: (f32, f32), b: (f32, f32), k: f32, bage: f32| (lerp(a.0, b.0, k), lerp(a.1, b.1, k) - bage * (PI * k).sin());
        let start = skarm(self.kontur.punkt(0.));
        if t < TOMT { return None; }
        if t < tt.rit.0 {   // flyger in och svajar där konturen börjar medan lätet hörs; svajet lägger sig innan den ritar
            let p = glid(UT, start, in_ut(del((TOMT, INNE), t)), 0.);
            let svaj = del((INNE, INNE + 0.6), t) * (1. - del((tt.rit.0 - 0.6, tt.rit.0), t));
            return Some((p.0, p.1 - 10. * (1. - (t * 3.).cos()) * svaj));
        }
        if t < tt.rit.1 { return Some(skarm(self.kontur.punkt(in_ut(del(tt.rit, t))))); }
        if t < tt.fyll.0 { return Some(glid(skarm(self.kontur.punkt(1.)), skarm(self.fyll.punkt(0.)), in_ut(del((tt.rit.1, tt.fyll.0), t)), 0.)); }
        if t < tt.fyll.1 { return Some(skarm(self.fyll.punkt(jamn(del(tt.fyll, t))))); }
        let k = in_ut(del((tt.fyll.1, tt.fyll.1 + 0.8), t));
        let mut p = glid(skarm(self.fyll.punkt(1.)), VANTA, k, 40.);
        p.1 += (t * 3.).sin() * 7. * del((tt.fyll.1 + 0.8, tt.fyll.1 + 1.6), t);
        if let Some(b) = &self.bok {   // bokstaven: kritan väntar kvar, flyger i en båge till märket, ritar bokstaven och lyfter sedan ut
            let (a, e) = b.rit;
            if t < b.t0 { return Some(p); }
            if t < a { return Some(glid(p, self.marke_spets(b, 0., t), in_ut(del((b.t0, a), t)), 230.)); }
            if t < e { return Some(self.marke_spets(b, in_ut(del(b.rit, t)), t)); }
            let u = in_ut(del((e + 0.15, e + 0.85), t));
            return (u < 1.).then(|| glid(self.marke_spets(b, 1., t), UT, u, 0.));
        }
        let u = in_ut(del((tt.saga + 0.3, tt.lat), t)).powf(1.6);
        (u < 1.).then(|| glid(p, UT, u, 0.))
    }

    /// bilden: delarna i lager, benen och hjulen vridna, ögon, kinder och mun i kod
    fn bild<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f32, ben: f32, rull: f32) -> Svgr<'a> {
        let [w, h] = self.sak.storlek;
        let rull_grad = |r: f32| rull / self.s / r * 180. / PI;
        // delarna ligger i siluettens läge när bilden tonar fram, sedan börjar öronen, svansen och huvudet röra sig
        let mjukt = in_ut(del((self.t.svar + TONA, self.t.svar + TONA + 1.), t));
        let gung = (t * 2.3).sin() * mjukt;
        // vingarna: biet fladdrar lätt hela tiden (4 slag/s), ugglan rör dem lite och slår på riktigt när den flyger (2,5 slag/s)
        let vingar: Vec<f32> = self.sak.delar.iter().filter(|d| d.roll == "vinge").filter_map(|d| d.vrid).map(|v| v[0]).collect();
        let vingmitt = vingar.iter().sum::<f32>() / vingar.len().max(1) as f32;
        let ving = if let Liv::Flyga { .. } = self.liv {
            let flyger = clamp((t - self.t.liv.0) / 0.4);
            5. * (t * 4.).sin() * mjukt * (1. - flyger) + 22. * ((t - self.t.liv.0) * 5. * PI).sin() * flyger
        } else { 9. * (t * 8. * PI).sin() * mjukt };
        let delar: Vec<Svgr<'a>> = self.sak.delar.iter().filter_map(|dl| {
            let im = ctx.get_image(&lank(&dl.fil))?;
            let [vx, vy] = dl.vrid.unwrap_or([0., 0.]);
            let vinkel = match dl.roll.as_str() {
                "ben-a" => ben, "ben-b" => -ben,
                "svans" => 10. * (t * 5.).sin() * mjukt,
                "ora" => 4. * (t * 3.1 + vx * 0.01).sin() * mjukt,
                "huvud" => 2.5 * gung,
                "vinge" => if vx < vingmitt { ving } else { -ving },   // speglat: båda lyfter utåt samtidigt
                "hjul" => rull_grad(dl.r.unwrap_or(110.)),
                _ => 0.,
            };
            let tr = format!("translate({} 0) rotate({vinkel:.2} {} {})", dl.dx, vx - dl.dx, vy);
            Some(fframes::svgr!(<image href={im.href()} width={w} height={h} transform={tr} />))
        }).collect();
        // bussens målade hjul: en cirkel ur bilden som rullar
        let hjulklipp: Vec<Svgr<'a>> = self.sak.hjulklipp.iter().enumerate().filter_map(|(i, &[cx, cy, r])| {
            let im = ctx.get_image(&lank(&self.sak.delar[0].fil))?;
            let id = format!("hk{i}");
            let tr = format!("rotate({:.2} {cx} {cy})", rull_grad(r));
            Some(fframes::svgr!(<g><clipPath id={id.clone()}><circle cx={cx} cy={cy} r={r} /></clipPath>
                <g clip-path={format!("url(#{id})")}><image href={im.href()} width={w} height={h} transform={tr} /></g></g>))
        }).collect();
        // blinkar var tredje sekund (0,15 s), som gissa.js
        let f = ((t - self.t.svar) % 3. + 3.) % 3.;
        let blink = if f > 1.2 && f < 1.35 { (PI * (f - 1.2) / 0.15).cos().abs() } else { 1. };
        let ogon: Vec<Svgr<'a>> = self.sak.ogon.iter().map(|&[x, y, r]| {
            let ry = r * blink.max(0.12);
            let gl = if blink > 0.6 { fframes::svgr!(<circle cx={x + r * 0.3} cy={y - r * 0.35} r={r * 0.32} fill="#fff" />) } else { Svgr::empty() };
            // ögonvita: på ett mörkt huvud (biet) ett vitt öga runt pupillen, annars syns den inte
            let vita = if self.sak.ogonvita { fframes::svgr!(<ellipse cx={x} cy={y} rx={r * 1.4} ry={r * 1.4 * blink.max(0.12)} fill="#FFFDF7" />) } else { Svgr::empty() };
            fframes::svgr!(<g>{vita}<ellipse cx={x} cy={y} rx={r} ry={ry} fill="#2B2523" />{gl}</g>)
        }).collect();
        let kind_farg = self.sak.kind_farg.clone().unwrap_or("#EFA3A8".into());
        let kinder: Vec<Svgr<'a>> = self.sak.kinder.iter().map(|&[x, y, r]| fframes::svgr!(<circle cx={x} cy={y} r={r} fill={kind_farg.clone()} opacity="0.75" />)).collect();
        // näsborrarna: [x, y, rx, ry, (lutning)], munnen: [x, y, bredd, (lutning)]
        let nas_farg = self.sak.nas_farg.clone().unwrap_or("#6B3A2E".into());
        let nasa: Vec<Svgr<'a>> = self.sak.nasa.iter().map(|n| { let (x, y) = (n[0], n[1]); let v = n.get(4).unwrap_or(&0.); fframes::svgr!(<ellipse cx={x} cy={y} rx={n[2]} ry={n[3]} transform={format!("rotate({v} {x} {y})")} fill={nas_farg.clone()} />) }).collect();
        let mun = self.sak.mun.as_ref().map(|m| { let (x, y, b) = (m[0], m[1], m[2]); let v = m.get(3).unwrap_or(&0.); fframes::svgr!(<path transform={format!("rotate({v} {x} {y})")} d={format!("M{} {y} Q{x} {} {} {y}", x - b / 2., y + b * 0.42, x + b / 2.)}
            fill="none" stroke={if self.sak.ogonvita { "#FFFDF7" } else { "#2B1D1D" }} stroke-width={b * 0.13} stroke-linecap="round" />) }).unwrap_or(Svgr::empty());
        // planets propeller: två grå blad som trycks ihop när de snurrar, navet framför
        let prop = self.sak.propeller.map(|[px, py, r]| {
            let v = 22. * (t - self.t.svar - TONA).max(0.);
            let hh = r * v.cos().abs().max(0.1);
            fframes::svgr!(<g><rect x={px - 16.} y={py - hh} width="32" height={2. * hh} rx="16" fill="#8F9198" stroke="#fff" stroke-width="12" paint-order="stroke" />
                <circle cx={px} cy={py} r="30" fill="#C9CBD0" stroke="#fff" stroke-width="10" paint-order="stroke" /></g>)
        }).unwrap_or(Svgr::empty());
        fframes::svgr!(<g>{delar}{hjulklipp}{kinder}{nasa}{ogon}{mun}{prop}</g>)
    }
}

impl Video for GissaLjud {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;

    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.t.slut) }

    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from(self.ljud.iter().map(|l| {
            let r = match l.t1 { Some(e) => Second(l.t0)..Second(e), None => Second(l.t0)..Eof };
            let mut a = AudioTrack::new(&l.fil, r).volume(l.vol * 0.4).fade_in(0.02);
            if l.ss > 0. { a = a.offset(l.ss); }
            if l.fut > 0. { a = a.fade_out(l.fut); }
            a
        }).collect::<Vec<_>>())
    }

    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds();
        let tt = &self.t;
        // siluetten: konturen och fyllningen i samma färg, allt klippt i formen (hålen är öppna), så att kanten är bildens egen
        let kfarg = self.sak.siluettfarg.clone().unwrap_or(KRITA.to_string());
        let drag = |l: &Linje, k: f32, b: f32, farg: &str| if k > 0. { fframes::svgr!(<path d={l.fram_till(k)} fill="none" stroke={farg.to_string()} stroke-width={b} stroke-linecap="round" stroke-linejoin="round" />) } else { Svgr::empty() };
        let kontur = drag(&self.kontur, in_ut(del(tt.rit, t)), self.sak.bredd, &kfarg);
        let fyllt = jamn(del(tt.fyll, t));
        let fyll = drag(&self.fyll, fyllt, self.sak.fyllbredd, &kfarg);
        // de sista glipporna mellan dragen fylls först när kritan är framme, annars bleknar resten in före den
        let helt = del((tt.fyll.1 - 0.08, tt.fyll.1 + 0.12), t);

        // svaret: poppar och tonar över i bilden; på lätet ett litet hopp; sedan livet
        let p = if t > tt.svar { 1. + 0.08 * (PI * clamp((t - tt.svar) / 0.5)).sin() } else { 1. };
        let hopp = -28. * 1.14 * (PI * del((tt.lat, tt.lat + 0.45), t)).sin();
        let (dx, dy, vrid, ben, rull) = self.levande(t);
        let b = in_ut(del((tt.svar, tt.svar + TONA), t));   // siluetten ligger kvar under tills bilden täcker
        let (fx, fy) = (self.ox + self.s * self.fot.0, self.oy + self.s * self.fot.1);
        let hela = format!("translate({:.1} {:.1}) rotate({vrid:.2}) scale({p:.4}) translate({:.1} {:.1}) translate({:.2} {:.2}) scale({:.5})",
            fx + dx, fy + hopp + dy, -fx, -fy, self.ox, self.oy, self.s);
        let bild = if b > 0. { fframes::svgr!(<g opacity={b}>{self.bild(ctx, t, ben, rull)}</g>) } else { Svgr::empty() };
        let synlig = if t >= tt.liv.1 { 0. } else { 1. };

        let kritfarg = if self.bok.as_ref().is_some_and(|b| t >= b.t0) { LINJE.to_string() } else { kfarg.clone() };
        let marke = self.bok.as_ref().map_or(Svgr::empty(), |b| self.marke(b, t));
        let krita = if let Some((kx, ky)) = self.kritan(t) { fframes::svgr!(
            <g transform={format!("translate({kx:.1} {ky:.1}) rotate(38) scale(0.91)")}>
                <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z"
                    fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" />
                <g filter="url(#vax)">
                    <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill={kritfarg} />
                    <path d="M-19 -78 Q0 -84 19 -78 L19 -232 Q0 -238 -19 -232 Z" fill="#fff" opacity="0.35" />
                </g>
            </g>
        ) } else { Svgr::empty() };
        // reserven: vaxkornet ovanpå en svagare jämn botten, så att siluetten blir en tydlig mörk form och inte prickig
        let yta = fframes::svgr!(<g clip-path="url(#form)">{kontur.clone()}{fyll}<path d={self.sak.form.as_str()} fill={KRITA} fill-rule="evenodd" opacity={helt} /></g>);
        // dragen tar fram den färdiga kritsiluetten (sakens egen färg med svag skuggning, verktyg/kritsiluett.py), som visas som den är
        let egen = self.sak.siluett.as_ref().and_then(|f| ctx.get_image(&lank(f))).map(|im| {
            let [w, h] = self.sak.storlek;
            fframes::svgr!(<g><defs><mask id="framme" maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
                <g filter="url(#kritkant)">{drag(&self.fyll, fyllt, self.sak.fyllbredd, "#ffffff")}</g><rect width={w} height={h} fill="#fff" opacity={helt} /></mask></defs>
                <g filter="url(#vax)" opacity={1. - helt}><g clip-path="url(#form)">{kontur}</g></g>
                <g mask="url(#framme)"><image href={im.href()} width={w} height={h} /></g></g>)
        });
        let siluett = if b < 1. && t >= tt.rit.0 { fframes::svgr!(<g>
            <defs><clipPath id="form"><path d={self.sak.form.as_str()} clip-rule="evenodd" /></clipPath></defs>
            {egen.unwrap_or_else(|| fframes::svgr!(<g><g opacity="0.6">{yta.clone()}</g><g filter="url(#vax)">{yta}</g></g>))}
        </g>) } else { Svgr::empty() };

        // line boil: 2,5 px, ny brusbild 6 gånger/s
        let seed = (1 + (t * 6.) as i32 % 4).to_string();
        fframes::svgr!(
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width={WIDTH} height={HEIGHT}>
                <defs>
                    <filter id="vax" x="-15%" y="-15%" width="130%" height="130%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="3" result="korn" />
                        <feTurbulence type="fractalNoise" baseFrequency="0.035 0.55" numOctaves="2" seed="8" result="strak" />
                        <feComposite in="korn" in2="strak" operator="arithmetic" k2="0.55" k3="0.45" result="mix" />
                        <feColorMatrix in="mix" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -7 0 0 0 4.5" result="tand" />
                        <feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll" />
                        <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="5" result="kant" />
                        <feDisplacementMap in="fyll" in2="kant" scale="5" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <filter id="kritkant" x="-15%" y="-15%" width="130%" height="130%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="7" />
                        <feDisplacementMap in="SourceGraphic" scale="34" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <filter id="korn" x="0" y="0" width="1" height="1">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  1.1 0 0 0 -0.47" />
                    </filter>
                    <filter id="mk-kant" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" /><feDisplacementMap in="SourceGraphic" scale="2" /></filter>
                    <filter id="mk-skugga" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2" /></filter>
                    <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={seed} />
                        <feDisplacementMap in="SourceGraphic" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </defs>
                <rect width="1920" height="1080" fill={PAPPER} />
                <rect width="1920" height="1080" filter="url(#korn)" />
                <g filter="url(#boil)"><g transform={hela} opacity={synlig}>
                    {siluett}
                    {bild}
                </g></g>
                {marke}
                <g filter="url(#boil)">{krita}</g>
                {self.remsa(t)}
            </svg>
        )
    }
}
