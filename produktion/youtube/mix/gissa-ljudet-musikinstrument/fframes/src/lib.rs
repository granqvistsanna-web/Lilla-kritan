//! Gissa ljudet: musikinstrument (2026-12-22). Kopia av ../../gissa-ljudet-hemma/fframes: samma tider, krita, papper och ljudnivåer.
//! Eget här: instrumenten spelar när ljudet kommer efter svaret (delarna: slagen i ../ljud.json, delarna ur ../delar/bygg.py, 2026-12-24),
//! de lämnar bilden först när tonen har klingat ut, och hur de gör det (sak_info).
use fframes::{AudioMap, AudioTimestamp::*, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde::Deserialize;
use std::f32::consts::PI;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..");
const GISSA: &str = "produktion/youtube/shorts/gissa";
const MAPP: &str = "produktion/youtube/mix/gissa-ljudet-musikinstrument";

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
const KRITA: &str = "#3B3431"; // reserv: siluetten och kritan för en sak som ännu saknar färdig kritsiluett
const PAPPER: &str = "#FBF7EE";

fn clamp(x: f32) -> f32 { x.clamp(0., 1.) }
fn lerp(a: f32, b: f32, k: f32) -> f32 { a + (b - a) * k }
fn del((a, b): (f32, f32), t: f32) -> f32 { if b <= a { if t >= a { 1. } else { 0. } } else { clamp((t - a) / (b - a)) } }
/// jämn fart med mjuk start och mjukt slut (fyllningens drag)
fn jamn(k: f32) -> f32 { let r = 0.12; let v = 1. / (1. - r); if k < r { v * k * k / (2. * r) } else if k > 1. - r { 1. - v * (1. - k).powi(2) / (2. * r) } else { v * (k - r / 2.) } }
fn in_ut(k: f32) -> f32 { if k < 0.5 { 2. * k * k } else { 1. - (-2. * k + 2.).powi(2) / 2. } }
// ---------- saken (data/<sak>.json) ----------
#[derive(Deserialize)]
struct DelData { fil: String, roll: String }
#[derive(Deserialize)]
struct SakData {
    storlek: [f32; 2], bbox: [f32; 4], form: String, kontur: String, bredd: f32, fyll: String, fyllbredd: f32, delar: Vec<DelData>,
    siluett: Option<String>, siluettfarg: Option<String>,
}

/// Hur saken blir levande (gissa.js liv), per sak som i dess index.html
enum Liv {
    /// går ut åt vänster: takt (steg/s), studs (px), vagga (grader)
    Ga { takt: f32, studs: f32, vagga: f32, sek: f32, ljud: &'static str },
    /// steg för steg till (sekunder, dx, dy, grader) i bildens px; skak: darr i px; iris: kritringen stängs runt saken.
    /// ljud: effekten (EGET = gissningsljudet), och om den går hela vägen (svagt, som en motor) eller en gång
    Vag { steg: Vec<(f32, f32, f32, f32)>, skak: f32, iris: bool, ljud: Option<(&'static str, bool)> },
}
const EGET: &str = "";

/// engelskan när kritan fyller (hmm-4 "Mmm. I wonder." lät konstigt, Sanna 2026-12-23): inspelningarna roster/en/undrar-<n>
const UNDRAR: [&str; 3] = ["Hmm, what could it be?", "Can you guess?", "What do you think it is?"];
fn undrar(sak: &str) -> Option<usize> {
    match sak { "piano" | "dragspel" => Some(1), "trumpet" => Some(2), "triangel" => Some(3), _ => None }
}

/// röst-nr (1–5, varianterna av hör du och hmm) och livet, per sak
fn sak_info(sak: &str) -> (u32, Liv) {
    let vag = |steg: &[(f32, f32, f32, f32)], skak, ljud| Liv::Vag { steg: steg.to_vec(), skak, iris: false, ljud };
    match sak {
        "trumma" => (1, vag(&[(0.35, 170., -70., 3.), (0.3, 300., 0., 0.), (0.35, 520., -70., 3.), (0.3, 700., 0., 0.), (0.35, 960., -70., 3.), (0.3, 1200., 0., 0.), (0.6, 1750., -60., 3.)], 0., Some(("smasteg", true)))),   // små skutt åt höger
        "piano" => (2, vag(&[(0.5, 40., 0., 0.), (3.2, -1650., 0., 0.)], 0., Some(("glid", false)))),   // rullar långsamt åt vänster
        "gitarr" => (3, vag(&[(0.6, 0., 0., -6.), (0.6, 0., 0., 6.), (0.6, 0., 0., -6.), (2.2, 1700., 0., 8.)], 0., Some(("glid", false)))),   // gungar och glider ut åt höger
        "trumpet" => (4, vag(&[(0.7, -90., 0., -4.), (0.4, -90., 0., -4.), (1.8, 1700., -260., -10.)], 0., Some(("swoosh", false)))),   // backar och far iväg
        "flojt" => (5, vag(&[(0.6, -40., 30., 0.), (2.4, 1500., -1120., 0.)], 0., Some(("glid", false)))),   // svävar snett uppåt längs sin egen riktning
        "fiol" => (1, vag(&[(0.7, 40., -20., 4.), (0.7, -40., 0., -4.), (2.4, -1650., 0., 0.)], 0., Some(("glid", false)))),   // vaggar ut åt vänster med stråken
        "triangel" => (2, vag(&[(0.5, 0., 0., 5.), (0.6, 0., 0., -5.), (0.5, 0., 0., 0.), (1.8, 0., -1150., 0.)], 0., Some(("glid", false)))),   // pendlar och lyfts rakt upp
        "maracas" => (3, vag(&[(0.25, 0., 0., 4.), (0.3, 0., 0., -4.), (0.3, 0., 0., 4.), (0.3, 0., 0., 0.), (1.7, 0., 1050., 0.)], 0., Some(("glid", false)))),   // skakar till och sjunker rakt ner
        "dragspel" => (4, Liv::Ga { takt: 1.6, studs: 8., vagga: 3., sek: 4.6, ljud: "steg" }),   // går åt vänster med bälgen ut och in
        // sist: skuttar uppför en osynlig trappa, ett steg per ton, och ut uppe till höger
        "xylofon" => (5, vag(&[(0.32, 90., -70., 2.), (0.32, 210., -150., -2.), (0.32, 340., -240., 2.), (0.32, 480., -340., -2.), (0.32, 640., -450., 2.), (1.1, 1500., -1150., 0.)], 0., Some((EGET, false)))),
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
    srt: String,
    /// när tonerna kommer efter svaret (sekunder i filmen)
    slag: Vec<f32>,
    /// där musiken sänks: rösterna och lätena
    tyst: Vec<(f32, f32)>,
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
    pub fn new(sak_namn: &str, en: bool, sist: bool) -> Self {
        let json = std::fs::read_to_string(format!("{}/data/{sak_namn}.json", env!("CARGO_MANIFEST_DIR"))).expect("data/<sak>.json: kör prep.py");
        let sak: SakData = serde_json::from_str(&json).expect("data/<sak>.json");
        let (nr, liv) = sak_info(sak_namn);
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
        let slag_i: Vec<f32> = nya[sak_namn]["slag"].as_array().map(|v| v.iter().filter_map(|x| x.as_f64()).map(|x| x as f32).collect()).unwrap_or_default();
        let latfil = nytt(sak_namn, LAT_LUFS).expect("ljudet saknas i ljud.json");

        // duken in i bild: högst MAX_H hög och MAX_B bred, mitt på x, foten på BOTTEN
        let [x0, y0, x1, y1] = sak.bbox;
        let s = (MAX_H / (y1 - y0)).min(MAX_B / (x1 - x0));
        let (ox, oy) = (MITT_X - s * (x0 + x1) / 2., BOTTEN - s * y1 - if sak_namn == "trumpet" { 100. } else { 0. });   // trumpeten är låg och hänger lite högre upp
        let fot = ((x0 + x1) / 2., y1);

        // röster (gissa.js KOMBO, ljudforst: hör du / vem låter så i två varianter efter röst-nr)
        let r = if en { "assets/ljud/roster/en" } else { "assets/ljud/roster" };
        let hmm = ["hmm-3", "hmm-4", "hmm-1", "hmm-4", if en { "hmm-5" } else { "hmm-3" }][nr as usize - 1];
        let hmm = if en { undrar(sak_namn).map(|n| format!("undrar-{n}")) } else { None }.unwrap_or(hmm.to_string());
        for n in 1..=3 { niva[&format!("assets/ljud/roster/en/undrar-{n}.m4a")] = serde_json::json!({ "x": 0.75 }); }   // lite svagare än frågan, som de andra hmm
        let hejda = ["hej-da-2", "hej-da-1", "hej-da-1", "hej-da-2", "hej-da-3"][nr as usize - 1];
        let v = 1;   // hor-du-2 säger "Vem är det?" och passar bara djur
        let (hmm, hejda, hor, vem) = (format!("{r}/{hmm}.m4a"), format!("{r}/{hejda}.m4a"), format!("{r}/hor-du-{v}.m4a"), format!("{r}/vad-later-sa-1.m4a"));
        let egen = format!("assets/ljud/roster/gissa-ljudet-musikinstrument{}/{sak_namn}", if en { "-en" } else { "" });
        let (svar, saga) = (format!("{egen}-svar.m4a"), format!("{egen}-saga.m4a"));
        let nv = &niva[&latfil];
        let latfil_spelas = nv["fil"].as_str().map(String::from).unwrap_or(latfil.clone());
        let d = |f: &str| probe(&format!("{ROT}/{f}"));
        let pe = if en { 0.2 } else { 0. };
        let d_lat = nv["langd"].as_f64().map(|x| x as f32).unwrap_or_else(|| d(&latfil_spelas) - nv["ss"].as_f64().unwrap_or(0.) as f32);
        let (d_hor, d_vem, d_svar, d_saga, d_hejda) = (d(&hor), d(&vem), d(&svar), d(&saga), d(&hejda));

        let hor_t = LAT1 + d_lat + 0.6 + pe;
        let lat2 = hor_t + d_hor + 0.5 + pe;
        let vem_t = lat2 + d_lat + 0.6 + pe;
        let rit = (vem_t + d_vem + 0.6 + pe, vem_t + d_vem + 0.6 + pe + KONTUR);
        let fyll = (rit.1 + MELLAN, rit.1 + MELLAN + FYLL);
        let hmm_t = fyll.0;
        let svar_t = fyll.1 + 0.8 + PAUS;   // pausen räknas från att kritan har glidit undan
        let saga_t = svar_t + (d_svar + 0.5 + pe).max(1.);
        let lat_t = saga_t + d_saga + 0.5;
        let liv_sek = match &liv { Liv::Ga { sek, .. } => *sek, Liv::Vag { steg, .. } => steg.iter().map(|s| s.0).sum() };
        let liv_t = (lat_t + d_lat + 0.3, lat_t + d_lat + 0.3 + liv_sek);   // tonen klingar ut först
        let hejda_t = liv_t.1 - 0.8;
        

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
        if sist { lagg(&hejda, hejda_t, 2.5, None, false); }
        match &liv {
            Liv::Ga { ljud: l, .. } => lagg(&effekt(l), liv_t.0, 1.5, Some(liv_sek), true),
            Liv::Vag { ljud: Some((l, hela)), .. } => lagg(&if *l == EGET { latfil.clone() } else { effekt(l) }, liv_t.0, if *l == EGET { 1.2 } else { 0.7 }, hela.then_some(liv_sek), *hela),
            Liv::Vag { .. } => {}
        }
        let mut roster: Vec<(f32, f32)> = ljud.iter().filter(|l| l.fil.contains("/roster/") || l.fil.ends_with("/svar.m4a") || l.fil.ends_with("/saga.m4a"))
            .map(|l| (l.t0, l.t0 + probe(&format!("{ROT}/{}", l.fil)))).collect();
        roster.sort_by(|a, b| a.0.total_cmp(&b.0));
        let tyst = [LAT1, lat2, lat_t].iter().map(|&a| (a, a + d_lat)).chain(roster.iter().copied()).collect();
        let srt = format!("{ROT}/{MAPP}/rost{}.txt", if en { "-en" } else { "" });
        let mut filer: Vec<(String, String)> = ljud.iter().map(|l| (lank(&l.fil), l.fil.clone())).collect();
        for l in &mut ljud { l.fil = lank(&l.fil); }
        for dl in &sak.delar { filer.push((lank(&dl.fil), dl.fil.clone())); }
        if let Ok(m) = std::fs::read_dir(format!("{ROT}/{MAPP}/delar/{sak_namn}")) {
            for f in m.flatten() { let n = f.file_name().to_string_lossy().to_string(); if n.ends_with(".png") { filer.push((format!("del_{n}"), format!("{MAPP}/delar/{sak_namn}/{n}"))); } }
        } else if ["piano", "gitarr", "trumpet", "fiol", "dragspel", "xylofon"].contains(&sak_namn) { panic!("kör python3 ../delar/bygg.py {sak_namn}"); }
        if let Some(f) = &sak.siluett { filer.push((lank(f), f.clone())); }
        filer.sort(); filer.dedup();

        let mut v = Self { kontur: Linje::las(&sak.kontur), fyll: Linje::las(&sak.fyll), s, ox, oy, fot, liv, ljud, filer, roster, srt, tyst, slag: slag_i.iter().map(|x| lat_t + x).collect(), namn: format!("gissaljud-musik-{sak_namn}{}", if en { "-en" } else { "" }),
            t: Tider { rit, fyll, svar: svar_t, saga: saga_t, lat: lat_t, liv: liv_t, slut: 0. }, sak };
        // klippet slutar TOMT efter att saken har lämnat bilden; livets ljud tonas ut med den
        let borta = v.borta();
        v.t.slut = (borta + TOMT).max(if sist { hejda_t + d_hejda + 0.4 } else { 0. });
        v.ljud.retain(|l| l.t0 < borta || l.t0 < hejda_t + 0.01);
        for l in &mut v.ljud { if l.t0 >= liv_t.0 && l.t1.is_some_and(|b| b > borta + 0.2) { l.t1 = Some(borta + 0.2); l.fut = 0.6; } }
        v
    }

    /// när saken senast syns i bild (bilen kommer tillbaka en gång)
    fn borta(&self) -> f32 {
        let [x0, y0, x1, y1] = self.sak.bbox;
        let (a, b) = self.t.liv;
        let (vx, hx, uy, ny) = (self.ox + self.s * x0, self.ox + self.s * x1, self.oy + self.s * y0, self.oy + self.s * y1);
        let n = ((b - a) * 30.) as i32;
        (0..=n).rev().map(|i| a + i as f32 / 30.).find(|&t| {
            let (dx, dy, ..) = self.levande(t);
            vx + dx < 1930. && hx + dx > -10. && ny + dy > -10. && uy + dy < 1090.
        }).map_or(b, |t| (t + 1. / 30.).min(b))
    }

    /// undertexterna (<ut>.srt: raderna ur den gamla filmens srt, i tidsordning, med de här tiderna) och
    /// var musiken ska sänkas (<ut>.tyst: start slut per rad)
    pub fn skriv_srt(&self, ut: &str) {
        let rost = std::fs::read_to_string(&self.srt).expect("rost.txt");
        let rad = |namn: String| rost.lines().find(|l| l.split_whitespace().next() == Some(&namn)).and_then(|l| l.split_once("] ")).map(|l| l.1.trim().to_string()).expect("raden i rost.txt");
        let en = self.namn.ends_with("-en");
        let sak = self.namn.trim_start_matches("gissaljud-musik-").trim_end_matches("-en");
        // vad hör du- och hmm-filerna säger, per röst-nr (ur v2:s undertexter)
        let (hor, hmm) = if en { [("Do you hear that?", "Ooh! Look!"), ("Do you hear that?", "Mmm. I wonder."), ("Do you hear that?", "Hmm."), ("Do you hear that?", "Mmm. I wonder."), ("Do you hear that?", "Hmm. Drawing, drawing.")] } else { [("Hör du?", "Oj! Titta…"), ("Hör du?", "Mmm… jag undrar…"), ("Hör du?", "Hmm…"), ("Hör du?", "Mmm… jag undrar…"), ("Hör du?", "Oj! Titta…")] }[sak_info(sak).0 as usize - 1];
        let hmm = if en { undrar(sak).map(|n| UNDRAR[n - 1]) } else { None }.unwrap_or(hmm);
        // i tidsordning: hör du, frågan, hmm, svaret, sagan
        let mut texter = vec![hor.to_string(), rad("vad-later-sa-1".into()), hmm.to_string(), rad(format!("{sak}-svar")), rad(format!("{sak}-saga"))];
        if self.roster.len() == 6 { texter.push(if en { "Thanks for guessing! Bye-bye!" } else { "Tack för att du gissade! Hej då!" }.into()); }   // hej-da-3 sist
        assert_eq!(texter.len(), self.roster.len(), "{sak}: röster");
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
        if tt <= 0. { return (0., 0., 0., 0., 0.); }
        let k = clamp(tt / (b - a));
        let ut = 1650.;   // ut ur bild från mitten
        match &self.liv {
            Liv::Ga { takt, studs, vagga, .. } => {
                let fas = tt * takt * PI; let start = clamp(k / 0.15);
                let dx = -ut * (if k < 0.2 { k * k / 0.4 } else { k - 0.1 }) / 0.9;
                (dx, -studs * 1.14 * fas.sin().abs() * start, vagga * fas.sin() * start, 0., 0.)
            }
            Liv::Vag { steg, skak, .. } => {
                let (mut t0, mut fran, mut p) = (0., (0., 0., 0.), (0., 0., 0.));
                for &(sek, x, y, v) in steg {
                    let q = in_ut(del((t0, t0 + sek), tt));
                    p = (lerp(fran.0, x, q), lerp(fran.1, y, q), lerp(fran.2, v, q));
                    if tt < t0 + sek { break; }
                    t0 += sek; fran = (x, y, v);
                }
                let sk = skak * clamp(tt / 0.3) * (1. - clamp((tt - steg[0].0) / 0.5));
                (p.0 + sk * (tt * 14. * PI).sin(), p.1, p.2 + 0.2 * sk * (tt * 14. * PI).cos(), 0., 0.)
            }
        }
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
        let u = in_ut(del((tt.saga + 0.3, tt.lat), t)).powf(1.6);
        let mut p = glid(skarm(self.fyll.punkt(1.)), VANTA, k, 40.);
        p.1 += (t * 3.).sin() * 7. * del((tt.fyll.1 + 0.8, tt.fyll.1 + 1.6), t);
        (u < 1.).then(|| glid(p, UT, u, 0.))
    }

    /// 0–1: slaget. Lyfter `lyft` åt andra hållet före (0,36 s innan), slår ner på 0,1 s och är tillbaka 0,18 s efter
    fn slaget(x: f32, lyft: f32) -> f32 {
        if x < 0. { lerp(-lyft * in_ut(del((-0.36, -0.12), x)), 1., del((-0.1, 0.), x).powi(2)) } else { 1. - in_ut(del((0.02, 0.2), x)) }
    }
    /// korta kritstreck ut från en träffpunkt, borta på 0,36 s; vinklar i grader, 0 = höger, -90 = upp
    fn streck<'a>(x: f32, (cx, cy): (f32, f32), vinklar: &[f32], (r0, r1): (f32, f32), farg: &str) -> Svgr<'a> {
        if !(0. ..0.36).contains(&x) { return Svgr::empty(); }
        let u = x / 0.36; let ut = 1. - (1. - u) * (1. - u); let l = (r1 - r0) * 0.55;
        let d: String = vinklar.iter().map(|v| { let (s, c) = v.to_radians().sin_cos(); let a = r0 + (r1 - r0 - l) * ut; format!("M{:.1} {:.1}L{:.1} {:.1}", cx + a * c, cy + a * s, cx + (a + l) * c, cy + (a + l) * s) }).collect();
        fframes::svgr!(<path d={d} fill="none" stroke={farg.to_string()} stroke-width="22" stroke-linecap="round" opacity={1. - u * u * u} />)
    }
    /// en not som kommer ut ur instrumentet och seglar från a till b på 1,5 s
    fn not<'a>(x: f32, a: (f32, f32), b: (f32, f32), stor: f32, farg: &str) -> Svgr<'a> {
        if !(0. ..1.5).contains(&x) { return Svgr::empty(); }
        let u = x / 1.5; let k = 1. - (1. - u).powi(3);
        let (px, py) = (lerp(a.0, b.0, k) + 14. * (x * 5.).sin(), lerp(a.1, b.1, k));
        let tr = format!("translate({px:.1} {py:.1}) rotate({:.1}) scale({:.3})", 7. * (x * 4.).sin(), stor * lerp(0.35, 1., in_ut(del((0., 0.35), x))));
        fframes::svgr!(<g transform={tr} opacity={del((0., 0.1), x) * (1. - del((1.15, 1.5), x))} stroke-linejoin="round" stroke-linecap="round">
            <path d="M-6 34 L-6 -52 Q26 -44 28 -14 M-26 34 a20 16 0 1 0 40 0 a20 16 0 1 0 -40 0" fill="none" stroke="#fff" stroke-width="38" />
            <path d="M-6 34 L-6 -52 Q26 -44 28 -14" transform="translate(16 0)" fill="none" stroke="#fff" stroke-width="38" />
            <ellipse cx="-6" cy="34" rx="25" ry="20" fill={farg.to_string()} />
            <path d="M10 32 L10 -52 Q42 -44 44 -14" fill="none" stroke={farg.to_string()} stroke-width="14" />
        </g>)
    }
    /// en sträng mellan två fästen som svänger åt sidan med d px på mitten; suddig när den svänger
    fn strang<'a>((x0, y0): (f32, f32), (x1, y1): (f32, f32), d: f32, bredd: f32) -> Svgr<'a> {
        let l = (x1 - x0).hypot(y1 - y0); let (nx, ny) = (-(y1 - y0) / l, (x1 - x0) / l);
        let bana = |d: f32| format!("M{x0} {y0}Q{:.1} {:.1} {x1} {y1}", (x0 + x1) / 2. + 2. * d * nx, (y0 + y1) / 2. + 2. * d * ny);
        let skugga = if d.abs() > 1.5 { fframes::svgr!(<path d={bana(-0.7 * d)} fill="none" stroke="#FFEFC9" stroke-width={bredd} stroke-linecap="round" opacity="0.4" />) } else { Svgr::empty() };
        fframes::svgr!(<g>{skugga}<path d={bana(d)} fill="none" stroke="#FCE3B4" stroke-width={bredd} stroke-linecap="round" /></g>)
    }

    /// instrumentet som det spelas: bara delen som låter rör sig, i takt med slagen i ../ljud.json (delarna: ../delar/bygg.py). Allt i dukens px
    fn delarna<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f32) -> Svgr<'a> {
        let sak = self.namn.trim_start_matches("gissaljud-musik-").trim_end_matches("-en");
        let [w, h] = self.sak.storlek;
        let s = &self.slag; let (s0, sn) = (s[0], *s.last().unwrap());
        let x = |i: usize| t - s[i];
        let mjuk = |a: f32, b: f32| in_ut(del((a, b), t));
        let img = |f: String, tr: String| ctx.get_image(&f).map_or(Svgr::empty(), |im| fframes::svgr!(<image href={im.href()} width={w} height={h} transform={tr} />));
        let bit = |n: &str, tr: String| img(format!("del_{n}.png"), tr);
        let roll = |r: &str, tr: String| self.sak.delar.iter().find(|d| d.roll == r).map_or(Svgr::empty(), |d| img(lank(&d.fil), tr));
        let vrid = |v: f32, (x, y): (f32, f32)| format!("rotate({v:.2} {x} {y})");
        let still = String::new;
        // nedtryckt från slag i till strax före nästa (tangent, ventil, knapp)
        let nere = |i: usize, slut: f32| { let b = s.get(i + 1).copied().unwrap_or(slut); del((s[i] - 0.03, s[i] + 0.05), t) * (1. - del((b - 0.09, b), t)) };
        match sak {
            // ---------- trumman: pinnen lyfts och slår, skinnet ger efter där den träffar, en ring går ut i skinnet och trumman trycks ihop lite
            "trumma" => {
                let traff = [(575., 556.), (935., 556.)];
                let pinne = |j: usize| s.iter().enumerate().filter(|(i, _)| i % 2 == j).map(|(_, &k)| Self::slaget(t - k, 0.55)).fold(0., |a: f32, b| if b.abs() > a.abs() { b } else { a });
                let ner: f32 = (0..s.len()).map(|i| if x(i) < 0. { 0. } else { del((0., 0.05), x(i)) * (1. - in_ut(del((0.05, 0.3), x(i)))) }).sum();
                let ringar: Vec<Svgr<'a>> = (0..s.len()).filter(|&i| (0. ..0.5).contains(&x(i))).map(|i| {
                    let (cx, cy) = traff[i % 2]; let u = x(i) / 0.5; let k = 1. - (1. - u) * (1. - u); let dal = 1. - in_ut(del((0.04, 0.3), x(i)));
                    fframes::svgr!(<g><ellipse cx={cx} cy={cy} rx="120" ry="40" fill="#E9C98C" opacity={0.9 * dal} />
                        <ellipse cx={cx} cy={cy} rx={90. + 260. * k} ry={30. + 80. * k} fill="none" stroke="#E3B765" stroke-width="16" opacity={1. - u * u} /></g>)
                }).collect();
                let streck: Vec<Svgr<'a>> = (0..s.len()).map(|i| Self::streck(x(i), traff[i % 2], if i % 2 == 0 { &[-190., -160.] } else { &[10., -20.] }, (95., 235.), "#E0301E")).collect();
                fframes::svgr!(<g><defs><clipPath id="skinn"><ellipse cx="742" cy="568" rx="380" ry="111" /></clipPath></defs>
                    <g transform={format!("translate(742 1022) scale({:.4} {:.4}) translate(-742 -1022)", 1. + 0.012 * ner, 1. - 0.035 * ner)}>{roll("kropp", still())}<g clip-path="url(#skinn)">{ringar}</g></g>
                    {streck}{roll("slag-a", format!("translate({:.1} {:.1}) {}", 20. * pinne(0), 70. * pinne(0), vrid(17. * pinne(0), (193., 153.))))}{roll("slag-b", format!("translate({:.1} {:.1}) {}", -20. * pinne(1), 70. * pinne(1), vrid(-17. * pinne(1), (1324., 159.))))}</g>)
            }
            // ---------- pianot: rätt tangent går ner på varje ton, och en not stiger ur flygeln
            "piano" => {
                let tangenter: Vec<Svgr<'a>> = (0..5).map(|i| { let n = nere(i, sn + 0.75); let tr = format!("translate(0 {:.1})", 15. * n);
                    fframes::svgr!(<g>{bit(&format!("tangent-{i}"), tr.clone())}<g opacity={n}>{bit(&format!("ton-{i}"), tr)}</g></g>) }).collect();
                let gnist: Vec<Svgr<'a>> = (0..5).map(|i| { let u = ([0., 2., 4., 7., 9.][i] + 0.5) / 14.; Self::streck(x(i), (346. + 635. * u, 700. + 25. * u), &[-125., -90., -55.], (22., 88.), "#FFDF9E") }).collect();
                let noter: Vec<Svgr<'a>> = [0, 2, 4].into_iter().map(|i| Self::not(x(i), (1160., 455.), [(1430., 400.), (1330., 200.), (1540., 230.)][i / 2], 1.4, "#F2A01E")).collect();
                fframes::svgr!(<g><defs><clipPath id="klaviatur"><path d="M340 690 L985 715 L964 776 L294 743 L294 722 Z" /></clipPath></defs>
                    {bit("kropp", still())}<g clip-path="url(#klaviatur)">{tangenter}</g>{bit("svarta", still())}{gnist}{noter}</g>)
            }
            // ---------- gitarren: strängarna dras åt sidan en efter en, släpps på slaget och svänger ut
            "gitarr" => {
                let strangar: Vec<Svgr<'a>> = [((371., 736.), (1187., 223.)), ((386., 762.), (1208., 252.)), ((407., 797.), (1157., 308.))].iter().enumerate().map(|(j, &(p, q))| {
                    let d: f32 = (0..s.len()).map(|i| { let y = x(i) - 0.045 * j as f32; if y < 0. { 19. * in_ut(del((-0.1, 0.), y)) } else { 19. * (-y / 0.42).exp() * (y * 7.3 * 2. * PI).cos() * (1. - del((0.85, 0.98), y)) } }).sum();
                    Self::strang(p, q, d, 10.)
                }).collect();
                let noter: Vec<Svgr<'a>> = (0..s.len()).map(|i| Self::not(x(i) - 0.05, (540., 510.), [(330., 380.), (470., 250.), (300., 250.)][i], 1.6, "#C2571B")).collect();
                fframes::svgr!(<g>{bit("kropp", still())}{strangar}{noter}</g>)
            }
            // ---------- trumpeten: höjs, en ventil i taget går ner, klockstycket vidgas och ljudet far ut
            "trumpet" => {
                let slut = s0 + 1.68;
                let lyft = -6. * mjuk(s0 - 0.5, s0 - 0.08) * (1. - mjuk(slut, slut + 0.4));
                let e = if t < s0 || t > slut + 0.2 { 0. } else {
                    let i = s.iter().rposition(|&k| t >= k).unwrap_or(0); let y = x(i); let b = s.get(i + 1).copied().unwrap_or(slut + 0.1);
                    lerp(if i == 0 { 0. } else { 0.25 }, 1., del((0., 0.07), y)) * (1. - 0.3 * in_ut(del((0.08, 0.3), y))) * (1. - 0.75 * del((b - 0.08, b), t)) + if y > 0.35 { 0.2 * (y * 5. * 2. * PI).sin() * (1. - del((slut - 0.1, slut), t)) } else { 0. } };
                let n = (9. * e.clamp(0., 1.)).round() as usize;
                let v: Vec<(String, String)> = (0..3).map(|i| (format!("ventil-{i}"), format!("translate(0 {:.1})", 40. * nere(i, slut)))).collect();
                let kanter: Vec<Svgr<'a>> = v.iter().map(|(f, tr)| bit(&format!("{f}-kant"), tr.clone())).collect(); let ventiler: Vec<Svgr<'a>> = v.iter().map(|(f, tr)| bit(f, tr.clone())).collect();
                let ljud: Vec<Svgr<'a>> = s.iter().copied().chain([sn + 0.34, sn + 0.68]).map(|k| Self::streck(t - k, (1330., 578.), &[2., 24., 46.], (190., 400.), "#F29A00")).collect();
                let noter: Vec<Svgr<'a>> = (0..3).map(|i| Self::not(x(i) - 0.04, (1460., 520.), [(1790., 480.), (1730., 300.), (1590., 190.)][i], 1.3 + 0.2 * i as f32, ["#E8542F", "#2F8FD0", "#4FA53C"][i])).collect();
                fframes::svgr!(<g transform={vrid(lyft, (140., 600.))}>{bit(&format!("kropp-{n}-kant"), still())}{kanter}{ventiler}{bit(&format!("kropp-{n}"), still())}{ljud}{noter}</g>)
            }
            // ---------- flöjten: luften far genom röret till hålet som låter, hålet öppnar sig och en not kommer ut, högre upp för varje ton
            "flojt" => {
                let hal = [(480., 803.), (627., 687.), (786., 570.), (933., 453.)];
                let i = s.iter().rposition(|&k| t >= k).unwrap_or(0); let pa = nere(i, sn + 0.75); let (hx, hy) = hal[i];
                let luft: Vec<Svgr<'a>> = (0..5).map(|j| { let u = ((t - s0) * 1.7 + j as f32 / 5.).rem_euclid(1.); let (a, b): ((f32, f32), (f32, f32)) = ((1110., 318.), (hx, hy)); let l = (b.0 - a.0).hypot(b.1 - a.1); let (ex, ey) = ((b.0 - a.0) / l, (b.1 - a.1) / l); let sida = [-26., 24., 0., -20., 27.][j];
                    let (px, py) = (lerp(a.0, b.0, u) - ey * sida, lerp(a.1, b.1, u) + ex * sida);
                    fframes::svgr!(<path d={format!("M{px:.1} {py:.1}l{:.1} {:.1}", ex * 62., ey * 62.)} stroke="#FFF7FF" stroke-width="13" stroke-linecap="round" opacity={0.85 * pa * (6. * u * (1. - u)).min(1.)} />) }).collect();
                let halet = fframes::svgr!(<ellipse cx={hx} cy={hy} rx={17. + 15. * pa} ry={16. + 15. * pa} fill="#5A2A6B" />);
                let ut: Vec<Svgr<'a>> = (0..4).map(|i| fframes::svgr!(<g>{Self::streck(x(i), hal[i], &[-157., -127., -97.], (75., 200.), "#8E4FC0")}{Self::not(x(i) - 0.06, (hal[i].0 - 45., hal[i].1 - 60.), (hal[i].0 - 190., hal[i].1 - 270.), 1.35, "#8E4FC0")}</g>)).collect();
                fframes::svgr!(<g>{roll("kropp", still())}{luft}{halet}{ut}</g>)
            }
            // ---------- fiolen: stråken stryker ett drag per ton och strängen under den svänger så länge den stryks
            "fiol" => {
                let slut = sn + 0.62; let i = s.iter().rposition(|&k| t >= k).unwrap_or(0);
                let e = if t < s0 { 0. } else { del((0., 0.08), x(i)) * (1. - del((slut, slut + 0.25), t)) };
                let strangar: Vec<Svgr<'a>> = [((852., 336.), (610., 781.)), ((869., 345.), (636., 791.)), ((886., 354.), (663., 803.))].iter().enumerate().map(|(j, &(p, q))| Self::strang(p, q, e * if j == 2 - i.min(2) { 10. } else { 2.5 } * (t * 8.2 * 2. * PI + j as f32).sin(), 8.)).collect();
                // stråken läggs tvärs över strängarna, stryker och läggs tillbaka
                let b = self.t.liv.0 - 0.1; let pa = mjuk(s0 - 0.6, s0 - 0.05) * (1. - mjuk(b - 0.5, b));
                let (mut d, mut fran) = (-1., -1.);
                for (i, &k) in s.iter().enumerate() { let till = if i % 2 == 0 { 1. } else { -1. }; let sl = s.get(i + 1).copied().unwrap_or(slut) - 0.04; d = lerp(fran, till, jamn(del((k, sl), t))); if t < sl { break; } fran = till; }
                let strake = format!("translate({:.1} {:.1}) {}", pa * (-448. + 150. * d), pa * (17. + 76. * d), vrid(-91. * pa, (1113., 718.)));
                let noter: Vec<Svgr<'a>> = (0..s.len()).map(|i| Self::not(x(i) - 0.05, (560., 470.), [(330., 330.), (430., 170.), (600., 90.)][i], 1.45, "#9C3F12")).collect();
                fframes::svgr!(<g>{bit("kropp", still())}{strangar}{roll("strake", strake)}{noter}</g>)
            }
            // ---------- triangeln: pinnen slår, triangeln gungar i sin topp och darrar, klangen går ut i bågar tills den har klingat av
            "triangel" => {
                let y = x(0);
                let v = if y < 0. { 0. } else { (-y / 1.1).exp() * (6. * (y * 2. * PI / 1.05).sin() + 0.5 * (y * 11. * 2. * PI).sin()) };
                let klang: Vec<Svgr<'a>> = (0..4).filter_map(|i| { let u = (y - 0.06 - 0.42 * i as f32) / 0.8; (0. ..1.).contains(&u).then(|| { let r = 60. + 150. * u; let op = (1. - u * u) * (1. - 0.18 * i as f32);
                    // vågen följer triangelns vänstra sida och topp, utanför den
                    let d = format!("M{:.1} {:.1}L{:.1} {:.1}M{:.1} {:.1}Q{:.1} {:.1} {:.1} {:.1}", 250. - 0.87 * r, 690. - 0.5 * r, 430. - 0.87 * r, 380. - 0.5 * r, 520. - 0.5 * r, 230. - 0.85 * r, 593., 130. - 1.05 * r, 666. + 0.5 * r, 230. - 0.85 * r);
                    fframes::svgr!(<path d={d} fill="none" stroke="#38A9E8" stroke-width={24. - 6. * u} stroke-linecap="round" opacity={op} />) }) }).collect();
                fframes::svgr!(<g>{klang}{roll("kropp", vrid(v, (593., 215.)))}{Self::streck(y, (800., 350.), &[-85., -52., -19.], (85., 230.), "#1B86C9")}{roll("pinne", vrid(-8. * Self::slaget(y, 0.9), (1366., 980.)))}</g>)
            }
            // ---------- maracasen: svänger kring handtagen, lyfts och slås ner på varje skak; på det långa skaket går det fort
            "maracas" => {
                let aktiv = mjuk(s0 - 0.3, s0 - 0.1) * (1. - mjuk(sn + 0.15, sn + 0.4));
                let k = (0..s.len()).map(|i| { let fore = if i == 0 { 0.2 } else { ((s[i] - s[i - 1]) / 2.).min(0.13) }; let efter = s.get(i + 1).map_or(0.2, |n| ((n - s[i]) / 2.).min(0.2)); in_ut(if x(i) < 0. { clamp(1. + x(i) / fore) } else { clamp(1. - x(i) / efter) }) }).fold(0., f32::max);
                let v = aktiv * (22. * k - 8.); let ner = aktiv * (34. * k - 24.);
                let streck: Vec<Svgr<'a>> = (0..s.len()).map(|i| fframes::svgr!(<g>{Self::streck(x(i), (300., 340.), &[180., 207., 234.], (235., 350.), "#D94B8C")}{Self::streck(x(i), (1125., 340.), &[0., -27., -54.], (235., 350.), "#D94B8C")}</g>)).collect();
                fframes::svgr!(<g>{streck}{roll("skak-a", format!("translate(0 {ner:.1}) {}", vrid(-v, (503., 956.))))}{roll("skak-b", format!("translate(0 {ner:.1}) {}", vrid(v, (895., 959.))))}</g>)
            }
            // ---------- dragspelet: gavlarna dras isär och trycks ihop, bälgens veck följer med, och en knapp och en tangent trycks ner per ton
            "dragspel" => {
                let liv = self.t.liv.0; let mal = [1., -0.9, 0.35, -0.9]; let slut = [s0 + 1.0, s[1] + 0.82, s[2] + 0.58, s0 + 4.4];
                let mut d = 0.; let mut fran = 0.;
                for i in 0..4 { d = lerp(fran, mal[i], jamn(del((s[i], slut[i]), t))); if t < slut[i] { break; } fran = mal[i]; }
                if t > liv { d = -0.9 * ((t - liv) * 1.6 * PI).cos(); }   // bälgen går ut och in när det går därifrån
                let n = (12. + d * if d > 0. { 10. } else { 12. }).round(); let gav = (n - 12.) * 7.;
                let ner = |i: usize| del((s[i] - 0.03, s[i] + 0.05), t) * (1. - del((slut[i] - 0.1, slut[i]), t));
                let knappar: Vec<Svgr<'a>> = [(201., 422.), (226., 526.), (254., 628.), (281., 734.)].iter().enumerate().map(|(j, &(cx, cy))| { let i = [0, 2, 1, 3][j]; let k = 1. - 0.24 * ner(i); bit(&format!("knapp-{j}"), format!("translate({:.1} {:.1}) scale({k:.3}) translate({} {})", cx - gav, cy + 5. * ner(i), -cx, -cy)) }).collect();
                let tangenter: Vec<Svgr<'a>> = [("M1066 312 L1136 327 L1127 396 L1048 379 Z", 3), ("M1044 394 L1124 412 L1108 468 L1024 463 Z", 2), ("M1022 480 L1102 495 L1099 534 L1243 561 L1236 590 L1003 549 Z", 0), ("M977 645 L1066 663 L1050 716 L960 717 Z", 1)].iter().map(|&(d, i)| fframes::svgr!(<path d={d} transform={format!("translate({gav:.1} 0)")} fill="#F2A63A" stroke="#F2A63A" stroke-width="8" stroke-linejoin="round" opacity={0.85 * ner(i)} />)).collect();
                let noter: Vec<Svgr<'a>> = (0..4).map(|i| Self::not(x(i) - 0.05, (640., 190.), [(500., 0.), (760., -20.), (560., -50.), (720., 10.)][i], 1.3, "#D9481C")).collect();
                fframes::svgr!(<g>{noter}{bit(&format!("dragspel-{n:02}"), still())}{knappar}{tangenter}</g>)
            }
            // ---------- xylofonen: klubborna klättrar uppför stavarna, en stav per ton, och staven ger efter där de träffar; en gång till när den skuttar i väg
            "xylofon" => {
                let bar = |i: usize| ([286., 433., 573., 707., 838.][i], [460., 503., 543., 582., 616.][i]);
                let om = self.t.liv.0 - self.t.lat; let slag: Vec<(f32, usize)> = s.iter().enumerate().map(|(i, &k)| (k, i)).chain(s.iter().enumerate().map(|(i, &k)| (k + om, i))).collect();
                let ner = |i: usize| slag.iter().filter(|(_, j)| *j == i).map(|(k, _)| { let y = t - k; if y < 0. { 0. } else { del((0., 0.04), y) * (1. - in_ut(del((0.05, 0.24), y))) } }).sum::<f32>();
                let klubba = |vila: (f32, f32), vinkel: f32, mina: std::ops::Range<usize>, upp: f32| {   // (läget, vinkeln)
                    let m: Vec<(f32, (f32, f32))> = slag.iter().filter(|(_, j)| mina.contains(j)).map(|&(k, j)| (k, bar(j))).collect(); let hojd = 105.;
                    let fram = mjuk(m[0].0 - upp, m[0].0 - 0.14); let nu = m.iter().rposition(|p| t >= p.0);
                    let mut p = (lerp(vila.0, m[0].1.0, fram), lerp(vila.1, m[0].1.1 - hojd, fram)); let slar;
                    match nu {
                        None => { let k = del((m[0].0 - 0.11, m[0].0), t).powi(2); p.1 += hojd * k; slar = k; }
                        Some(i) => { let y = t - m[i].0; let (a, b) = (m[i].1, m.get(i + 1).copied()); let gap = b.map_or(9., |b| b.0 - m[i].0);
                            let studs = in_ut(del((0.02, 0.17), y)); let till = b.map_or(a, |b| b.1); let g = in_ut(if gap < 0.5 { del((0.03, gap - 0.08), y) } else { del((0.02, 0.42), y) });
                            let slag = del((gap - 0.11, gap), y).powi(2); p = (lerp(a.0, till.0, g), lerp(a.1, till.1, g) - hojd * studs * (1. - slag)); slar = (1. - studs).max(slag); }
                    }
                    (p, vinkel * fram * (1. - 0.16 * slar))
                };
                let (pa, va) = klubba((269., 225.), -100., 0..3, 0.75); let (pb, vb) = klubba((1210., 225.), 100., 3..5, 0.8);
                let namn = ["rest", "stav-0", "stav-1", "stav-2", "stav-3", "stav-4"]; let tr = |i: usize| if i == 0 { String::new() } else { format!("translate(0 {:.1})", 15. * ner(i - 1)) };
                let kanter: Vec<Svgr<'a>> = (0..6).map(|i| bit(&format!("{}-kant", namn[i]), tr(i))).collect(); let stavar: Vec<Svgr<'a>> = (0..6).map(|i| bit(namn[i], tr(i))).collect();
                let streck: Vec<Svgr<'a>> = slag.iter().map(|&(k, i)| Self::streck(t - k, bar(i), &[-138., -42.], (100., 215.), ["#2E6B35", "#E2503F", "#E89A12", "#7C9A4C", "#EE7A66"][i])).collect();
                let sla = |r: &str, vila: (f32, f32), p: (f32, f32), v: f32| roll(r, format!("translate({:.1} {:.1}) {}", p.0 - vila.0, p.1 - vila.1, vrid(v, vila)));
                fframes::svgr!(<g>{kanter}{stavar}{streck}{sla("slag-a", (269., 225.), pa, va)}{sla("slag-b", (1210., 225.), pb, vb)}</g>)
            }
            _ => panic!("okänd sak {sak}"),
        }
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
        // de sista glipporna mellan dragen fylls medan kritan gör klart
        let helt = del((tt.fyll.1 - 0.08, tt.fyll.1 + 0.12), t);

        // svaret: poppar och tonar över i bilden; sedan livet
        let p = if t > tt.svar { 1. + 0.08 * (PI * clamp((t - tt.svar) / 0.5)).sin() } else { 1. };
        let (dx, dy, vrid, ..) = self.levande(t);
        let b = in_ut(del((tt.svar, tt.svar + TONA), t));   // siluetten ligger kvar under tills bilden täcker
        let (fx, fy) = (self.ox + self.s * self.fot.0, self.oy + self.s * self.fot.1);
        let hela = format!("translate({:.1} {:.1}) rotate({vrid:.2}) scale({p:.4}) translate({:.1} {:.1}) translate({:.2} {:.2}) scale({:.5})",
            fx + dx, fy + dy, -fx, -fy, self.ox, self.oy, self.s);
        let bild = if b > 0. { fframes::svgr!(<g opacity={b}>{self.delarna(ctx, t)}</g>) } else { Svgr::empty() };
        let synlig = if t >= tt.liv.1 { 0. } else { 1. };

        let krita = if let Some((kx, ky)) = self.kritan(t) { fframes::svgr!(
            <g transform={format!("translate({kx:.1} {ky:.1}) rotate(38) scale(0.91)")}>
                <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z"
                    fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" />
                <g filter="url(#vax)">
                    <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill={kfarg.clone()} />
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

        // sängen: en kritring stängs runt den tills papperet är tomt
        let (mut klipp, mut ring) = (Svgr::empty(), Svgr::empty());
        let mut iris = "none";
        if matches!(self.liv, Liv::Vag { iris: true, .. }) && t > tt.liv.0 {
            let [x0, y0, x1, y1] = self.sak.bbox;
            let (cx, cy) = (self.ox + self.s * (x0 + x1) / 2., self.oy + self.s * (y0 + y1) / 2.);
            let r = 1150. * (1. - in_ut(del(tt.liv, t))) - 20.;
            klipp = fframes::svgr!(<clipPath id="iris"><circle cx={cx} cy={cy} r={r.max(0.1)} /></clipPath>);
            iris = "url(#iris)";
            if r > 0. { ring = fframes::svgr!(<g filter="url(#vax)"><circle cx={cx} cy={cy} r={r} fill="none" stroke={kfarg.clone()} stroke-width="30" /></g>); }
        }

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
                    <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={seed} />
                        <feDisplacementMap in="SourceGraphic" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    {klipp}
                </defs>
                <rect width="1920" height="1080" fill={PAPPER} />
                <rect width="1920" height="1080" filter="url(#korn)" />
                <g clip-path={iris}><g filter="url(#boil)"><g transform={hela} opacity={synlig}>
                    {siluett}
                    {bild}
                </g></g></g>
                <g filter="url(#boil)">{ring}</g>
                <g filter="url(#boil)">{krita}</g>
            </svg>
        )
    }
}
