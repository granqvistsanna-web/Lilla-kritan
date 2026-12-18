//! Gissa ljudet: djur och fordon, i fframes (2026-12-18). En Short per sak i mixläget med ljudet först, som gissa.js
//! `?liggande&mix&ljudforst`: tomt papper, kritan väntar och gungar → lätet → "Hör du?" → lätet → "Vem låter så?" → kritan
//! ritar barnteckningen → 4 s paus → svaret → säga-raden → lätet → den blir levande och går, skuttar, kör eller flyger ut.
//! Teckningen och bilden är art direction v2 (data/<sak>.json, mätt ur bilden med prep.py: teckningen är bilden).
//! Tiderna, nivåerna, kritan, papperet, vaxfiltret och line boil är gissa.js:s (produktion/youtube/shorts/gissa/gissa.js).
use fframes::{AudioMap, AudioTimestamp::*, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde::Deserialize;
use std::f32::consts::PI;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..");
const GISSA: &str = "produktion/youtube/shorts/gissa";

// ---------- tider (gissa.js) ----------
const MIX_KRITA: f32 = 0.8; // kritan poppar fram
const MIX_RITA: f32 = 1.3; // första lätet
const MIX_SLUT: f32 = 1.0; // efter att saken gått ut
const PAUS_MELLAN: f32 = 0.12;
const PAUS: f32 = 4.0; // gissningspausen, aldrig kortare
const RITA_SV: f32 = 7.0; // teckningen ritas på ca 7 s (svenska); engelska lugnare, som TEMPO 0,9 / 0,7
const RITA_EN: f32 = 9.0;

// ---------- bilden (16:9, som gissa.js liggande: teckningens ruta × 1,14 kring (960, 560)) ----------
const MITT_X: f32 = 960.;
const BOTTEN: f32 = 891.; // fötterna/hjulen (y 1240 i teckningens ruta)
const MAX_H: f32 = 680.;
const MAX_B: f32 = 1000.;
const VANTA: (f32, f32) = (1584., 412.); // kritan väntar till höger om teckningen
const UT: (f32, f32) = (1698., -181.);
const BANA_K: f32 = 2.13; // gissa.js-banornas dx (teckningens ruta, × BRED) i bildens px
const SVART: &str = "#2A2421";
const PAPPER: &str = "#FBF7EE";

fn clamp(x: f32) -> f32 { x.clamp(0., 1.) }
fn lerp(a: f32, b: f32, k: f32) -> f32 { a + (b - a) * k }
fn del((a, b): (f32, f32), t: f32) -> f32 { if b <= a { if t >= a { 1. } else { 0. } } else { clamp((t - a) / (b - a)) } }
fn in_ut(k: f32) -> f32 { if k < 0.5 { 2. * k * k } else { 1. - (-2. * k + 2.).powi(2) / 2. } }
fn pop(tau: f32) -> f32 { if tau <= 0. { 0. } else { 1. - (-7. * tau).exp() * (16. * tau).cos() } }

// ---------- saken (data/<sak>.json) ----------
#[derive(Deserialize)]
struct StreckData { d: String, farg: String, bredd: f32, vikt: f32, klipp: Option<String> }
#[derive(Deserialize)]
struct DelData { fil: String, roll: String, vrid: Option<[f32; 2]>, #[serde(default)] dx: f32, r: Option<f32> }
#[derive(Deserialize)]
struct SakData {
    storlek: [f32; 2], bbox: [f32; 4], streck: Vec<StreckData>, delar: Vec<DelData>,
    #[serde(default)] ogon: Vec<[f32; 3]>, #[serde(default)] ogonvita: bool, mun: Option<[f32; 3]>, #[serde(default)] kinder: Vec<[f32; 3]>, kind_farg: Option<String>,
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
        "traktor" => ("bondgarden/traktor", 4, "tuff-tuff", Kor { bana: vec![(1.6, 260., None, false), (1.0, 260., Some("tuff-tuff"), false), (2.4, 1100., None, false)], ljud: Some("brum") }),
        "groda" => ("skogen/groda", 1, "kvak", Skutta { hopp: 4., sek: 3.5 }),
        "mus" => ("skogen/mus", 2, "mus-pip", ga(4., 4., 1., 2.6, 0, "smasteg")),
        "bil" => ("fordon/bil", 5, "tuta-tut", Kor { bana: vec![(1.2, 220., None, false), (0.5, 220., Some("hjul-gnissel"), false), (1.1, -120., None, false), (0.5, -120., None, false),
            (1.3, 1100., None, false), (0., -950., None, false), (1.9, 0., Some("dunk"), true), (0.8, 0., Some("tuta-tut"), false), (1.5, 1100., None, false)], ljud: Some("brum") }),
        "buss" => ("fordon/buss", 1, "buss-dorr", Kor { bana: vec![(1.3, 200., None, false), (1.2, 200., Some("buss-dorr"), false), (2.0, 1100., None, false)], ljud: Some("brum") }),
        "flygplan" => ("fordon/flygplan", 5, "flygplan", Flyga { sek: 3.6, ljud: None }),
        "anka" => ("bondgarden/anka", 1, "kvack", ga(3.2, 10., 6., 4.5, 0, "steg")),
        "bi" => ("skogen/bi", 4, "surr", Flyta { bana: vec![(1.5, 0.), (2.8, 1100.)], ljud: "surr" }),
        "uggla" => ("skogen/uggla", 3, "uggla", Flyga { sek: 3.6, ljud: Some("fladder") }),
        "tag" => ("fordon/tag", 3, "tag-tjoff", Kor { bana: vec![(4.0, 1150.)].into_iter().map(|(a, b)| (a, b, None, false)).collect(), ljud: Some("tuff-tuff") }),
        "bat" => ("fordon/bat", 4, "bat-tut", Flyta { bana: vec![(1.8, 0.), (3.0, 1100.)], ljud: "vagor" }),
        "cykel" => ("fordon/cykel", 1, "cykelklocka", Kor { bana: vec![(3.4, 1100., None, false)], ljud: None }),
        _ => panic!("okänd sak {sak}"),
    }
}

// ---------- ett streck: polylinje som kan ritas fram till en andel (som apple-porten) ----------
struct Linje { p: Vec<(f32, f32)>, s: Vec<f32> }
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
        let num = |i: &mut usize| -> f32 { *i += 1; tok.get(*i - 1).and_then(|x| x.parse().ok()).unwrap_or(0.) };
        while i < tok.len() {
            if tok[i].chars().next().is_some_and(|c| c.is_ascii_alphabetic()) { cmd = tok[i].chars().next().unwrap(); i += 1; }
            match cmd {
                'M' | 'L' => { let q = (num(&mut i), num(&mut i)); if cmd == 'M' { start = q; cmd = 'L'; } p.push(q); }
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
        for w in p.windows(2) { s.push(s.last().unwrap() + (w[1].0 - w[0].0).hypot(w[1].1 - w[0].1)); }
        Self { p, s }
    }
    fn langd(&self) -> f32 { *self.s.last().unwrap_or(&0.) }
    fn punkt(&self, k: f32) -> (f32, f32) {
        if self.p.len() < 2 { return self.p.first().copied().unwrap_or((0., 0.)); }
        let l = clamp(k) * self.langd();
        let i = self.s.partition_point(|&x| x < l).clamp(1, self.p.len() - 1);
        let u = if self.s[i] > self.s[i - 1] { (l - self.s[i - 1]) / (self.s[i] - self.s[i - 1]) } else { 1. };
        (lerp(self.p[i - 1].0, self.p[i].0, u), lerp(self.p[i - 1].1, self.p[i].1, u))
    }
    fn fram_till(&self, k: f32) -> String {
        let l = clamp(k) * self.langd();
        let mut d = format!("M{:.1} {:.1}", self.p[0].0, self.p[0].1);
        for i in 1..self.p.len() {
            if self.s[i] >= l { let q = self.punkt(k); d += &format!("L{:.1} {:.1}", q.0, q.1); break; }
            d += &format!("L{:.1} {:.1}", self.p[i].0, self.p[i].1);
        }
        d
    }
}

struct Streck { linje: Linje, farg: String, bredd: f32, tid: (f32, f32), klipp: Option<usize> }

/// en ljudbit: länkens namn i mediamappen, start, slut (None = filen ut), volym, var i filen, toning ut
struct Ljud { fil: String, t0: f32, t1: Option<f32>, vol: f32, ss: f32, fut: f32 }

struct Tider { lat1: f32, hor: f32, lat2: f32, vem: f32, klar: f32, hmm: f32, svar: f32, saga: f32, lat: f32, liv: (f32, f32), hejda: f32, slut: f32 }

pub struct GissaLjud {
    sak: SakData,
    streck: Vec<Streck>,
    klipp: Vec<String>,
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
}

impl std::fmt::Debug for GissaLjud {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("GissaLjud") }
}

/// ljudfilens längd i s (ffprobe; bara i konstruktorn)
fn probe(fil: &str) -> f32 {
    let o = std::process::Command::new("ffprobe").args(["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", fil]).output().expect("ffprobe");
    String::from_utf8_lossy(&o.stdout).trim().parse().unwrap_or(0.)
}
fn finns(fil: &str) -> bool { std::path::Path::new(&format!("{ROT}/{fil}")).exists() }
fn effekt(n: &str) -> String { format!("assets/ljud/effekter/{n}/{n}-1.m4a") }
fn lank(fil: &str) -> String { fil.replace('/', "_") }

impl GissaLjud {
    pub fn new(sak_namn: &str, en: bool, sist: bool) -> Self {
        let json = std::fs::read_to_string(format!("{}/data/{sak_namn}.json", env!("CARGO_MANIFEST_DIR"))).expect("data/<sak>.json: kör prep.py");
        let sak: SakData = serde_json::from_str(&json).expect("data/<sak>.json");
        let (mapp, nr, lat, liv) = sak_info(sak_namn);
        let niva: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{ROT}/{GISSA}/ljudniva.json")).unwrap()).unwrap();

        // duken in i bild: högst MAX_H hög och MAX_B bred, mitt på x, foten på BOTTEN
        let [x0, y0, x1, y1] = sak.bbox;
        let s = (MAX_H / (y1 - y0)).min(MAX_B / (x1 - x0));
        let (ox, oy) = (MITT_X - s * (x0 + x1) / 2., BOTTEN - s * y1);
        let fot = ((x0 + x1) / 2., y1);

        // röster (gissa.js KOMBO, ljudforst: hör du / vem låter så i två varianter efter röst-nr)
        let r = if en { "assets/ljud/roster/en" } else { "assets/ljud/roster" };
        let hmm = ["hmm-3", "hmm-4", "hmm-1", "hmm-4", if en { "hmm-5" } else { "hmm-3" }][nr as usize - 1];
        let hejda = ["hej-da-2", "hej-da-1", "hej-da-1", "hej-da-2", "hej-da-3"][nr as usize - 1];
        let v = (nr - 1) % 2 + 1;
        let (hmm, hejda, hor, vem) = (format!("{r}/{hmm}.m4a"), format!("{r}/{hejda}.m4a"), format!("{r}/hor-du-{v}.m4a"), format!("{r}/vem-later-sa-{v}.m4a"));
        let egen = if en { format!("{GISSA}/{mapp}/en") } else { format!("{GISSA}/{mapp}") };
        let (svar, saga) = (format!("{egen}/svar.m4a"), format!("{egen}/saga.m4a"));
        let latfil = effekt(lat);
        let nv = &niva[&latfil];
        let latfil_spelas = nv["fil"].as_str().map(String::from).unwrap_or(latfil.clone());
        let d = |f: &str| probe(&format!("{ROT}/{f}"));
        let pe = if en { 0.2 } else { 0. };
        let d_lat = nv["langd"].as_f64().map(|x| x as f32).unwrap_or_else(|| d(&latfil_spelas) - nv["ss"].as_f64().unwrap_or(0.) as f32);
        let (d_hor, d_vem, d_hmm, d_svar, d_saga, d_hejda) = (d(&hor), d(&vem), d(&hmm), d(&svar), d(&saga), d(&hejda));

        let lat1 = MIX_RITA;
        let hor_t = lat1 + d_lat + 0.6 + pe;
        let lat2 = hor_t + d_hor + 0.5 + pe;
        let vem_t = lat2 + d_lat + 0.6 + pe;
        let rit0 = vem_t + d_vem + 0.6 + pe;

        // strecken i följd; varje streck får tid efter sin vikt (längden), totalt RITA_SV/EN
        let tot = if en { RITA_EN } else { RITA_SV };
        let summa: f32 = sak.streck.iter().map(|x| x.vikt).sum();
        let mut klipp: Vec<String> = vec![];
        let mut t = rit0;
        let ra: Vec<f32> = sak.streck.iter().map(|x| (x.vikt / summa).max(0.035)).collect();   // korta streck får minst en liten stund
        let rs: f32 = ra.iter().sum();
        let streck: Vec<Streck> = sak.streck.iter().zip(&ra).map(|(x, r)| {
            let sek = r / rs * (tot - PAUS_MELLAN * sak.streck.len() as f32).max(3.);
            let k = x.klipp.as_ref().map(|d| { klipp.push(d.clone()); klipp.len() - 1 });
            let st = Streck { linje: Linje::las(&x.d), farg: x.farg.clone(), bredd: x.bredd, tid: (t, t + sek), klipp: k };
            t += sek + PAUS_MELLAN;
            st
        }).collect();
        let klar = streck.last().unwrap().tid.1;
        let hmm_t = streck[streck.len() / 3].tid.0;
        let svar_t = klar + 0.3 + PAUS;
        let saga_t = svar_t + (d_svar + 0.5 + pe).max(1.);
        let lat_t = saga_t + d_saga + 0.5;
        let liv_sek = match &liv { Liv::Ga { sek, .. } | Liv::Skutta { sek, .. } | Liv::Flyga { sek, .. } => *sek, Liv::Kor { bana, .. } => bana.iter().map(|b| b.0).sum(), Liv::Flyta { bana, .. } => bana.iter().map(|b| b.0).sum() };
        let liv_t = (lat_t + 0.5, lat_t + 0.5 + liv_sek);
        let hejda_t = liv_t.1 - 0.8;
        let slut = (liv_t.1 + MIX_SLUT).max(if sist { hejda_t + d_hejda + 0.4 } else { 0. });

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
        lagg("assets/ljud/musik/abc-bad-lang.m4a", 0., if en { 0.4 } else { 0.55 }, Some(slut), true);
        lagg(&effekt("pop"), MIX_KRITA + 0.05, 0.6, None, false);
        lagg(&latfil, lat1, 1.5, None, false);
        lagg(&hor, hor_t, 2.5, None, false);
        lagg(&latfil, lat2, 1.5, None, false);
        lagg(&vem, vem_t, 2.5, None, false);
        for st in &streck { lagg(&effekt("skrrrrt-lang"), st.tid.0, 4., Some(st.tid.1 - st.tid.0), true); }
        lagg(&hmm, hmm_t, 2.2, None, false);
        lagg(&effekt("pop"), svar_t, 0.7, None, false);
        lagg(&effekt("pling"), svar_t + 0.1, 0.5, None, false);
        lagg(&svar, svar_t, 2.5, None, false);
        lagg(&saga, saga_t, 2.5, None, false);
        lagg(&latfil, lat_t, 1.5, None, false);
        if sist { lagg(&hejda, hejda_t, 2.5, None, false); }
        match &liv {
            Liv::Ga { pick, ljud: l, .. } => {
                let pk = *pick as f32 * 0.6;
                lagg(&effekt(l), liv_t.0 + pk, 1.5, Some(liv_sek - pk), true);
                for i in 0..*pick { lagg(&effekt("pick"), liv_t.0 + i as f32 * 0.6 + 0.3, 1.5, None, false); }
            }
            Liv::Kor { bana, ljud: l } => {
                if let Some(l) = l { lagg(&effekt(l), liv_t.0, 1.5, Some(liv_sek), true); }
                let mut t0 = liv_t.0;
                for (sek, _, lj, hopp) in bana { if let Some(lj) = lj { lagg(&effekt(lj), if *hopp { t0 + sek / 2. } else { t0 }, 1.5, None, false); } t0 += sek; }
            }
            Liv::Flyga { ljud: Some(l), .. } | Liv::Flyta { ljud: l, .. } => lagg(&effekt(l), liv_t.0, 1.5, Some(liv_sek), true),
            Liv::Skutta { .. } | Liv::Flyga { .. } => {}
        }
        // musiken loopas i bitar (abc-bad-lang är längre än en Short, så det blir en bit); toning ut på slutet
        if let Some(m) = ljud.iter_mut().find(|l| l.fil.contains("abc-bad-lang")) { m.fut = 0.8; }

        let mut roster: Vec<(f32, f32)> = ljud.iter().filter(|l| l.fil.contains("/roster/") || l.fil.ends_with("/svar.m4a") || l.fil.ends_with("/saga.m4a"))
            .map(|l| (l.t0, l.t0 + probe(&format!("{ROT}/{}", l.fil)))).collect();
        roster.sort_by(|a, b| a.0.total_cmp(&b.0));
        let srt = format!("produktion/youtube/shorts/undertexter/mix/gissa-{sak_namn}-ljud{}{}.srt", if sist { "-sist" } else { "" }, if en { "-en" } else { "" });
        let mut filer: Vec<(String, String)> = ljud.iter().map(|l| (lank(&l.fil), l.fil.clone())).collect();
        for l in &mut ljud { l.fil = lank(&l.fil); }
        for dl in &sak.delar { filer.push((lank(&dl.fil), dl.fil.clone())); }
        filer.sort(); filer.dedup();

        Self { streck, klipp, s, ox, oy, fot, liv, ljud, filer, roster, srt, namn: format!("gissaljud-{sak_namn}{}", if en { "-en" } else { "" }),
            t: Tider { lat1, hor: hor_t, lat2, vem: vem_t, klar, hmm: hmm_t, svar: svar_t, saga: saga_t, lat: lat_t, liv: liv_t, hejda: hejda_t, slut }, sak }
    }

    /// undertexterna: samma rader som srt.mjs skrev (texterna i tidsordning), med de här tiderna
    pub fn skriv_srt(&self) {
        let fil = format!("{ROT}/{}", self.srt);
        let gammal = std::fs::read_to_string(&fil).expect("undertexterna (srt.mjs --mix --ljudforst) saknas");
        let texter: Vec<&str> = gammal.split("\n\n").filter_map(|b| { let r: Vec<&str> = b.trim().lines().collect(); (r.len() >= 3).then(|| r[2]) }).collect();
        assert_eq!(texter.len(), self.roster.len(), "{}: {} rader i srt, {} röster", self.srt, texter.len(), self.roster.len());
        let tid = |s: f32| { let ms = (s * 1000.).round() as u64; format!("{:02}:{:02}:{:02},{:03}", ms / 3_600_000, ms / 60_000 % 60, ms / 1000 % 60, ms % 1000) };
        let ut: Vec<String> = self.roster.iter().zip(&texter).enumerate().map(|(i, ((a, e), t))| format!("{}\n{} --> {}\n{t}\n", i + 1, tid(*a), tid(*e))).collect();
        std::fs::write(&fil, ut.join("\n")).expect("srt");
        eprintln!("skrev {}", self.srt);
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
            Liv::Flyga { .. } => {
                let dx = 3200. * k * k; let upp = (dx - 530.).max(0.);
                (r * dx, -0.5 * upp, -12. * r * clamp(upp / 530.), 0., r * dx)
            }
        }
    }

    /// kritan: spetsen i bildens px (skärmen), syns, poppens skala, färgen
    fn kritan(&self, t: f32) -> ((f32, f32), bool, f32, String) {
        let s = &self.streck;
        let skarm = |p: (f32, f32)| (self.ox + self.s * p.0, self.oy + self.s * p.1);
        if t < s[0].tid.0 {   // väntar och gungar på tomt papper medan ljudet hörs
            let (x, y) = skarm(s[0].linje.punkt(0.));
            return ((x, y - 10. * (t * 4.).sin()), t > MIX_KRITA + 0.05, pop((t - MIX_KRITA) / 0.5), s[0].farg.clone());
        }
        if let Some(i) = s.iter().position(|x| t < x.tid.1) {
            let st = &s[i];
            if t >= st.tid.0 {
                let (x, y) = skarm(st.linje.punkt(in_ut(del(st.tid, t))));
                return ((x, y + (t * 107.).sin() * 1.2), true, 1., st.farg.clone());
            }
            let (q, r) = (skarm(s[i - 1].linje.punkt(1.)), skarm(st.linje.punkt(0.)));
            let k = in_ut(del((s[i - 1].tid.1, st.tid.0), t));
            return ((lerp(q.0, r.0, k), lerp(q.1, r.1, k) - 50. * (PI * k).sin()), true, 1., st.farg.clone());
        }
        let slut = skarm(s.last().unwrap().linje.punkt(1.));
        let k = in_ut(del((self.t.klar, self.t.klar + 0.8), t));
        let u = in_ut(del((self.t.saga + 0.3, self.t.lat), t)).powf(1.6);
        let vila = (lerp(slut.0, VANTA.0, k), lerp(slut.1, VANTA.1, k) + (t * 3.7).sin() * 7. * k);
        ((lerp(vila.0, UT.0, u), lerp(vila.1, UT.1, u)), u < 1., 1., s[0].farg.clone())   // väntar i konturens mörka färg
    }

    /// bilden: delarna i lager, benen och hjulen vridna, ögon, kinder och mun i kod
    fn bild<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f32, ben: f32, rull: f32) -> Svgr<'a> {
        let [w, h] = self.sak.storlek;
        let rull_grad = |r: f32| rull / self.s / r * 180. / PI;
        let gung = (t * 2.3).sin();
        let delar: Vec<Svgr<'a>> = self.sak.delar.iter().filter_map(|dl| {
            let im = ctx.get_image(&lank(&dl.fil))?;
            let [vx, vy] = dl.vrid.unwrap_or([0., 0.]);
            let vinkel = match dl.roll.as_str() {
                "ben-a" => ben, "ben-b" => -ben,
                "svans" => 10. * (t * 5.).sin(),
                "ora" => 4. * (t * 3.1 + vx * 0.01).sin(),
                "huvud" => 2.5 * gung,
                "vinge" => 6. * (t * 4.).sin().max(0.),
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
            let vita = if self.sak.ogonvita { fframes::svgr!(<ellipse cx={x - r * 0.25} cy={y} rx={r * 1.7} ry={r * 1.7 * blink.max(0.12)} fill="#FFFDF7" />) } else { Svgr::empty() };
            fframes::svgr!(<g>{vita}<ellipse cx={x} cy={y} rx={r} ry={ry} fill="#2B2523" />{gl}</g>)
        }).collect();
        let kind_farg = self.sak.kind_farg.clone().unwrap_or("#EFA3A8".into());
        let kinder: Vec<Svgr<'a>> = self.sak.kinder.iter().map(|&[x, y, r]| fframes::svgr!(<circle cx={x} cy={y} r={r} fill={kind_farg.clone()} opacity="0.75" />)).collect();
        let mun = self.sak.mun.map(|[x, y, b]| fframes::svgr!(<path d={format!("M{} {y} Q{x} {} {} {y}", x - b / 2., y + b * 0.42, x + b / 2.)}
            fill="none" stroke="#2B1D1D" stroke-width={b * 0.13} stroke-linecap="round" />)).unwrap_or(Svgr::empty());
        // planets propeller: två grå blad som trycks ihop när de snurrar, navet framför
        let prop = self.sak.propeller.map(|[px, py, r]| {
            let v = 22. * (t - self.t.svar).max(0.);
            let hh = r * v.cos().abs().max(0.1);
            fframes::svgr!(<g><rect x={px - 16.} y={py - hh} width="32" height={2. * hh} rx="16" fill="#8F9198" stroke="#fff" stroke-width="12" paint-order="stroke" />
                <circle cx={px} cy={py} r="30" fill="#C9CBD0" stroke="#fff" stroke-width="10" paint-order="stroke" /></g>)
        }).unwrap_or(Svgr::empty());
        fframes::svgr!(<g>{delar}{hjulklipp}{kinder}{ogon}{mun}{prop}</g>)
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
        let _ = (tt.lat1, tt.hor, tt.lat2, tt.vem);

        // strecken; fyllningar som klipps ligger först, konturerna överst
        let drag = |st: &Streck| -> Svgr<'a> {
            let k = in_ut(del(st.tid, t));
            if k <= 0. { return Svgr::empty(); }
            let p = fframes::svgr!(<path d={st.linje.fram_till(k)} fill="none" stroke={st.farg.clone()} stroke-width={st.bredd}
                stroke-linecap="round" stroke-linejoin="round" />);
            match st.klipp { Some(i) => fframes::svgr!(<g clip-path={format!("url(#k{i})")}>{p}</g>), None => p }
        };
        let fyll: Vec<Svgr<'a>> = self.streck.iter().filter(|s| s.klipp.is_some()).map(drag).collect();
        let linjer: Vec<Svgr<'a>> = self.streck.iter().filter(|s| s.klipp.is_none()).map(drag).collect();
        let klipp: Vec<Svgr<'a>> = self.klipp.iter().enumerate().map(|(i, d)| fframes::svgr!(<clipPath id={format!("k{i}")}><path d={d.as_str()} /></clipPath>)).collect();

        // svaret: poppar och tonar över i bilden; på lätet ett litet hopp; sedan livet
        let p = if t > tt.svar { 1. + 0.08 * (PI * clamp((t - tt.svar) / 0.5)).sin() } else { 1. };
        let hopp = -28. * 1.14 * (PI * del((tt.lat, tt.lat + 0.45), t)).sin();
        let (dx, dy, vrid, ben, rull) = self.levande(t);
        let b = del((tt.svar, tt.svar + 0.35), t);
        let (fx, fy) = (self.ox + self.s * self.fot.0, self.oy + self.s * self.fot.1);
        let hela = format!("translate({:.1} {:.1}) rotate({vrid:.2}) scale({p:.4}) translate({:.1} {:.1}) translate({:.2} {:.2}) scale({:.5})",
            fx + dx, fy + hopp + dy, -fx, -fy, self.ox, self.oy, self.s);
        let bild = if b > 0. { fframes::svgr!(<g opacity={b}>{self.bild(ctx, t, ben, rull)}</g>) } else { Svgr::empty() };
        let synlig = if t >= tt.liv.1 { 0. } else { 1. };

        let ((kx, ky), syns, sk, farg) = self.kritan(t);
        let kfarg = if farg == SVART { "#3B3431".to_string() } else { farg };
        // mycket ljus krita (gräddvit, ljusgrå): en tonad kant i konturens färg, annars syns den inte mot papperet
        let ljus = u32::from_str_radix(kfarg.trim_start_matches('#'), 16).map(|v| { let (r, g, b) = ((v >> 16) as f32, ((v >> 8) & 255) as f32, (v & 255) as f32); (0.3 * r + 0.59 * g + 0.11 * b) / 255. }).unwrap_or(0.);
        let kkant = if ljus > 0.75 { self.streck[0].farg.clone() } else { "none".to_string() };
        let krita = if syns && sk > 0. { fframes::svgr!(
            <g transform={format!("translate({kx:.1} {ky:.1}) rotate(38) scale({:.4})", 0.91 * sk)}>
                <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z"
                    fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" />
                <g filter="url(#vax)">
                    <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill={kfarg} stroke={kkant} stroke-width="7" />
                    <path d="M-19 -78 Q0 -84 19 -78 L19 -232 Q0 -238 -19 -232 Z" fill="#fff" opacity="0.35" />
                </g>
            </g>
        ) } else { Svgr::empty() };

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
                    <filter id="korn" x="0" y="0" width="1" height="1">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  1.1 0 0 0 -0.47" />
                    </filter>
                    <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={seed} />
                        <feDisplacementMap in="SourceGraphic" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </defs>
                <rect width="1920" height="1080" fill={PAPPER} />
                <rect width="1920" height="1080" filter="url(#korn)" />
                <g filter="url(#boil)"><g transform={hela} opacity={synlig}>
                    <defs>{klipp}</defs>
                    <g filter="url(#vax)" opacity={1. - b}>{fyll}{linjer}</g>
                    {bild}
                </g></g>
                <g filter="url(#boil)">{krita}</g>
            </svg>
        )
    }
}
