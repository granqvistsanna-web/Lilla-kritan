//! Sångintro v2 i fframes: samma bild och rörelse som den godkända HTML-scenen (../index.html, Sanna 2026-12-22), rad för rad.
//! Kritan skriver "LILLA KRITAN", varje bokstav blir ett gräddvitt klistermärke, titeln poppar på "Kom och se!", kritsvepet stänger.
//! In: FARG (FARGER nedan, standard turkos), TITEL (standard färgens egen), SPRAK=en|de|pl (TINY CRAYON TV, KLEINE KREIDE, MAŁA KREDKA) och JINGEL=a|b|c|c2|c-kort (nya jinglar, förhandsvisning). Se README.md.
//! Alla SVG-filter räknar i sRGB: fframes gör annars om förskjutningens brus till sRGB (Chrome gör det inte), och kanterna flyttas.
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Duration, FFramesContext, FadeCurve, Frame, Svgr, Video, svgr};
use kritan::kritan_ritar::{self as kr, Bana, Drag, Tider};
use std::f64::consts::PI;

mod kort;
/// botten till Kritans resas prenumerera-kort, annars None
pub(crate) fn resa() -> Option<&'static str> { match std::env::var("RESA").as_deref() { Ok("svart") => Some("#000000"), Ok("vitt") => Some("#ffffff"), _ => None } }
pub use kort::Kort;

fframes::include_media_dir!(pub struct Bilder, "media", stereo);
static FREDOKA: &[u8] = include_bytes!("../media/fredoka-600.ttf");
static FREDOKA_PL: &[u8] = include_bytes!("../media/fredoka-pl-600.ttf");   // samma font med ą, ł, ż …

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
type P = [f64; 2];

/// avsnittets färg och färgsångens titel (som FARGER i ../index.html). Vita avsnittet har också bokstävernas kant och titelns färg, annars syns de inte
struct Farg { namn: &'static str, f: &'static str, sv: &'static str, en: &'static str, de: &'static str, pl: &'static str, vit: Option<[&'static str; 2]> }
const fn farg(namn: &'static str, f: &'static str, sv: &'static str, en: &'static str, de: &'static str, pl: &'static str) -> Farg { Farg { namn, f, sv, en, de, pl, vit: None } }
const FARGER: [Farg; 12] = [
    farg("turkos", "#22b3a6", "Borsta, borsta", "Brush, Brush", "Schrubb, schrubb", "Szoru, szoru"),
    farg("rosa", "#ec5fa0", "Rosa sången", "The Pink Song", "Das rosa Lied", "Różowa piosenka"),
    farg("orange", "#f2862e", "Orangea sången", "The Orange Song", "Das orange Lied", "Pomarańczowa piosenka"),
    farg("brun", "#9a5a32", "Bruna sången", "The Brown Song", "Das braune Lied", "Brązowa piosenka"),
    farg("lila", "#8e4fc9", "Lila sången", "The Purple Song", "Das lila Lied", "Fioletowa piosenka"),
    farg("svart", "#2b2b33", "Svarta sången", "The Black Song", "Das schwarze Lied", "Czarna piosenka"),
    farg("gul", "#f6b81f", "Gula sången", "The Yellow Song", "Das gelbe Lied", "Żółta piosenka"),
    farg("bla", "#2f6fe0", "Blå sången", "The Blue Song", "Das blaue Lied", "Niebieska piosenka"),
    farg("morkbla", "#2b3a8f", "God natt", "Good Night", "Gute Nacht", "Dobranoc"),   // godnattmixen
    farg("rod", "#e2402f", "Röda sången", "The Red Song", "Das rote Lied", "Czerwona piosenka"),
    farg("gron", "#3f9b3c", "Gröna sången", "The Green Song", "Das grüne Lied", "Zielona piosenka"),
    Farg { namn: "vit", f: "#ffffff", sv: "Vita sången", en: "The White Song", de: "Das weiße Lied", pl: "Biała piosenka", vit: Some(["#3f8f7c", "#2f6f60"]) },
];

/// tiderna, på jingelns klocka: ca 98 bpm, åttondel 0,305 s; sången börjar 1,39
struct Tid {
    langd: f64,
    krita_in: P,                // kritan kommer in uppifrån höger
    fia_in: f64,                // Fia börjar flyga in
    skriv: P,                   // kritan skriver namnet
    flack: P,                   // kritan klottrar fram titelfläcken; när den är klar (flack[1]) poppar titeln
    slag: &'static [f64],       // Fia landar på varje fjärdedel
    blommor: [f64; 3],
    krita_ut: P,
}
/// "Kom och se!" 4,95 s
const SV: Tid = Tid { langd: 8.7, krita_in: [0.12, 0.55], fia_in: 0.3, skriv: [0.55, 4.0], flack: [4.47, 4.95], slag: &[1.39, 2.0, 2.61, 3.22, 3.83, 4.44], blommor: [5.56, 6.17, 6.78], krita_ut: [7.05, 7.85] };
/// engelska jingeln: "TV!" 6,2 s. Blommorna kommer före titeln, och kritan stannar på väntplatsen tills svepet går över den
const EN: Tid = Tid { langd: 7.75, krita_in: [0.12, 0.55], fia_in: 0.3, skriv: [0.55, 5.25], flack: [5.72, 6.2], slag: &[1.39, 2.0, 2.61, 3.22, 3.83, 4.44, 5.05, 5.66], blommor: [4.44, 5.05, 5.66], krita_ut: [8.75, 9.75] };
const STEG: f64 = 0.305;

/// ett språk: namnet kritan skriver, tiderna, jingeln (och hur länge den tonas ut) och titelns typsnitt.
/// fia_framfor: kritan byter rad tvärs över det långa namnet, så Fia ligger framför den och håller sig två bokstäver bakom
struct Sprak { ord: &'static str, tid: &'static Tid, jingel: &'static str, tona_ut: f32, font: &'static str, fia_framfor: bool }
/// De nya jinglarna har tystnad (c2: två slags upptakt) före, så att de går på svenska introts tider (första ordet eller slaget 1,39 s, "Come and see!" eller ta-da ca 5,05 s)
fn sprak(sprak: &str, jingel: Option<&str>) -> Result<Sprak, String> {
    let ny = |ord, jingel, font| Sprak { ord, tid: &SV, jingel, tona_ut: 0.35, font, fia_framfor: true };
    let instr = match jingel { Some("a") => "jingel-instr-a.m4a", Some("b") => "jingel-instr-b.m4a", Some("c") => "jingel-instr-c.m4a", _ => "jingel-instr-c2.m4a" };
    let kort = |ord, font| Sprak { ord, tid: &TID_KORT, jingel: "jingel-instr-c-kort.m4a", tona_ut: 0.45, font, fia_framfor: true };
    Ok(match (sprak, jingel) {
        ("en", Some("c-kort")) => kort("TINY CRAYON TV", "Fredoka"),
        ("de", Some("c-kort")) => kort("KLEINE KREIDE", "Fredoka"),
        ("pl", Some("c-kort")) => kort("MAŁA KREDKA", "Fredoka PL"),
        ("sv", None) => Sprak { ord: "LILLA KRITAN", tid: &SV, jingel: "jingel.m4a", tona_ut: 0.35, font: "Fredoka", fia_framfor: false },
        ("en", None) => Sprak { ord: "TINY CRAYON TV", tid: &EN, jingel: "jingel-en.m4a", tona_ut: 0.5, font: "Fredoka", fia_framfor: true },
        ("en", Some("a")) => ny("TINY CRAYON TV", "jingel-en-v2-a.m4a", "Fredoka"),
        ("en", Some("b")) => ny("TINY CRAYON TV", "jingel-en-v2-b.m4a", "Fredoka"),
        ("en", Some("c")) => ny("TINY CRAYON TV", "jingel-en-v2-c.m4a", "Fredoka"),
        ("en", Some("c2")) => ny("TINY CRAYON TV", "jingel-en-v2-c2.m4a", "Fredoka"),   // c med två slags upptakt
        ("de", None | Some("a" | "b" | "c" | "c2")) => ny("KLEINE KREIDE", instr, "Fredoka"),
        ("pl", None | Some("a" | "b" | "c" | "c2")) => ny("MAŁA KREDKA", instr, "Fredoka PL"),
        (s, j) => return Err(format!("SPRAK={s} JINGEL={} finns inte. Språk: sv, en, de, pl. Jingel: a, b, c, c2 eller c-kort (inte svenska)", j.unwrap_or(""))),
    })
}
/// korta varianten (Sanna 2026-12-22: "can it be around 5s max"), instrumentala jingel c från sin egen början: slagen 0,065 + 0,612 k, ta-da 3,7 s,
/// slutackordet 4,93 s. 5,5 s: med 5,0 täcker kritsvepet titeln så fort den är framme, och slutackordet kapas
const TID_KORT: Tid = Tid { langd: 5.5, krita_in: [0., 0.25], fia_in: 0.15, skriv: [0.25, 2.8], flack: [3.1, 3.63], slag: &[1.29, 1.9, 2.51, 3.13], blommor: [2.41, 3.03, 3.64], krita_ut: [6.5, 7.5] };
impl Tid {
    fn kom(&self) -> f64 { self.flack[1] }
    /// Fia flyger iväg; kritsvepet börjar langd − 0,8
    fn lyft(&self) -> P { [self.langd - 0.95, self.langd - 0.1] }
}

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
fn mjuk(t: f64) -> f64 { let t = kl(t); t * t * (3. - 2. * t) }
fn del([a, b]: P, t: f64) -> f64 { kl((t - a) / (b - a)) }
fn in_ut(k: f64) -> f64 { let k = kl(k); if k < 0.5 { 4. * k * k * k } else { 1. - (-2. * k + 2.).powi(3) / 2. } }
fn ut_ease(k: f64) -> f64 { 1. - (1. - kl(k)).powi(3) }
/// mjuk fjäder: en liten översväng, en gång
fn back(k: f64, o: f64) -> f64 { let k = kl(k) - 1.; 1. + (o + 1.) * k.powi(3) + o * k * k }
/// lugn pop, 10 % översväng
fn pop(k: f64) -> f64 { if k <= 0. { 0. } else if k < 1. { ut_ease(k) * (1. + 0.1 * (k * PI).sin()) } else { 1. } }
fn f1(x: f64) -> String { format!("{:.1}", x) }
fn f2(x: f64) -> String { format!("{:.2}", x) }
fn f4(x: f64) -> String { format!("{:.4}", x) }

fn hex(h: &str) -> [f64; 3] { [1, 3, 5].map(|i| u8::from_str_radix(&h[i..i + 2], 16).expect("färg") as f64) }
fn blanda(a: &str, b: &str, k: f64) -> String { let (a, b) = (hex(a), hex(b)); let c: Vec<u8> = (0..3).map(|i| (a[i] + (b[i] - a[i]) * k).round() as u8).collect(); format!("#{:02x}{:02x}{:02x}", c[0], c[1], c[2]) }

// ---------- bokstäverna: varje bokstav är ett kritdrag (versalhöjd 170); b = bredd, fx = där Fia sitter ----------
fn vers(ch: char) -> (&'static str, f64, f64) {
    match ch {
        'Ł' => ("M24 -168 Q20 -80 24 -4 Q58 -9 94 -2 M2 -66 Q28 -84 58 -106", 96., 24.),
        'E' => ("M14 -170 Q10 -84 14 -4 Q48 -9 84 -2 M16 -166 Q50 -172 84 -167 M16 -86 Q44 -92 72 -87", 86., 48.),
        'D' => ("M14 0 Q12 -86 14 -170 Q98 -172 98 -86 Q98 0 14 -2", 102., 46.),
        'M' => ("M10 0 Q12 -86 20 -170 Q40 -112 64 -58 Q88 -112 108 -170 Q115 -86 118 0", 128., 20.),
        'L' => ("M14 -168 Q10 -80 14 -4 Q48 -9 84 -2", 86., 14.),
        'I' => ("M18 -170 Q22 -84 18 0", 36., 18.),
        'A' => ("M2 0 Q26 -88 48 -172 Q72 -86 96 0 M24 -60 Q50 -66 76 -58", 98., 48.),
        'K' => ("M14 -170 Q11 -84 16 0 M88 -168 Q52 -122 20 -82 Q56 -40 92 0", 94., 14.),
        'R' => ("M14 0 Q12 -86 14 -170 Q90 -178 90 -126 Q88 -86 20 -86 Q58 -44 92 0", 96., 46.),
        'T' => ("M2 -164 Q50 -172 98 -167 M50 -168 Q47 -84 52 0", 100., 50.),
        'N' => ("M14 0 Q12 -86 14 -170 Q50 -84 86 0 Q83 -86 88 -170", 102., 80.),
        'Y' => ("M4 -170 Q28 -122 50 -86 Q72 -122 96 -170 M50 -86 Q48 -40 51 0", 100., 90.),
        'C' => ("M90 -150 Q70 -174 46 -170 Q6 -160 6 -86 Q6 -6 50 -2 Q76 0 92 -22", 96., 46.),
        'O' => ("M50 -170 Q4 -168 6 -86 Q8 -2 50 -2 Q94 -2 94 -86 Q94 -170 50 -168", 100., 50.),
        'V' => ("M2 -170 Q26 -84 50 0 Q74 -84 98 -170", 100., 10.),
        c => panic!("bokstaven {c} saknas i vers()"),
    }
}
struct Bokstav { d: &'static str, x: f64, y: f64, r: f64, topp: P, pop: f64 }
struct Tecken { ch: char, x: f64, t0: f64 }

const LX: f64 = 960.;
const LY: f64 = 478.;    // baslinjen
const BRED: f64 = 30.;
const KANT: f64 = 54.;
const TY: f64 = 668.;    // titelns mitt
const PX: f64 = 96.;
const KVALLSKANT: f64 = 12.;   // så mycket bredare är den ljusa kanten runt kritstrecken och bokstäverna på kvällen (px i bild)

// ---------- kullar ----------
fn bak(x: f64) -> f64 { 800. + 46. * (2. * PI * (x - 960.) / 1500.).cos() + 8. * (x / 130.).sin() }
fn fram(x: f64) -> f64 { 930. - 30. * (2. * PI * (x - 620.) / 2300.).cos() + 5. * (x / 90.).sin() }
fn kant(f: impl Fn(f64) -> f64) -> String { (0..=104).map(|i| { let x = -80. + 20. * i as f64; format!("{x} {:.1}", f(x)) }).collect::<Vec<_>>().join(" L") }

/// en mjuk våg genom namnet när titeln kommer (kom) och sedan på varje halvnot, en bokstav i taget från vänster
fn vag(i: usize, t: f64, kom: f64) -> f64 {
    [(kom, 7.), (kom + 4. * STEG, 5.), (kom + 8. * STEG, 5.)].iter()
        .map(|(tv, h)| { let q = (t - tv - i as f64 * 0.045) / 0.5; if q > 0. && q < 1. { h * (q * PI).sin().powi(2) } else { 0. } }).sum()
}
/// mjuk kurva genom punkter (Catmull-Rom)
fn kurva(p: &[P], u: f64) -> P {
    let n = p.len() - 1; let f = kl(u) * n as f64; let i = (f as usize).min(n - 1); let k = f - i as f64;
    let (p0, p1, p2, p3) = (p[i.saturating_sub(1)], p[i], p[i + 1], p[(i + 2).min(n)]);
    [0, 1].map(|j| 0.5 * (2. * p1[j] + (-p0[j] + p2[j]) * k + (2. * p0[j] - 5. * p1[j] + 4. * p2[j] - p3[j]) * k * k + (-p0[j] + 3. * p1[j] - 3. * p2[j] + p3[j]) * k * k * k))
}

/// världens ljus: färgerna i himlen, kullarna och gräset. LJUS=kvall väljer kvällen (God natt-mixen), annars dagen
struct Ljus {
    kvall: bool,
    himmel: [&'static str; 3], vinjett: &'static str,
    kulle_bak: [&'static str; 2], kulle_fram: [&'static str; 2], kulle_skugga: &'static str,
    kanter: [&'static str; 3],      // kritlinjerna: bakre kullen, främre kullen, linjen i gräset
    stran: [&'static str; 2],
    moln: &'static str, blomma: &'static str,   // filtren
    pop: [&'static str; 3],         // det som poppar på slagen efter titeln: blommor, löv eller snöflingor
    pop_y: Option<[f64; 3]>,        // None: tittar upp bakom främre kullen. Some: fast höjd i himlen (snöflingorna)
}
const DAG: Ljus = Ljus { kvall: false, himmel: ["#2f8fe4", "#63b8f0", "#b4e1f8"], vinjett: "#10305a", kulle_bak: ["#9adba0", "#7fcd8a"], kulle_fram: ["#63c064", "#3f9f4b"], kulle_skugga: "#145a3a",
    kanter: ["#b4e6b4", "#82d27c", "#8bd884"], stran: ["#2a8a44", "#36994f"], moln: "url(#sk-moln)", blomma: "url(#sk-moln)", pop: BLOMMOR, pop_y: None };
const BLOMMOR: [&str; 3] = ["blomma-gul-1.png", "blomma-gul-3.png", "blomma-gul-2.png"];
const FLINGOR: [&str; 3] = ["snoflinga.png"; 3];
/// årstiderna (Sanna 2026-12-25, LJUS=var|host|vinter|vinterkvall): samma värld i andra färger, sommaren är DAG. En sorts blomma, löv eller flinga per årstid
const VAR: Ljus = Ljus { himmel: ["#3d9be9", "#7cc4f3", "#c9eafa"], kulle_bak: ["#c3e89c", "#acdd86"], kulle_fram: ["#93d662", "#66ba48"], kulle_skugga: "#2a6a2a",
    kanter: ["#d9f2ba", "#ade27e", "#b6e68a"], stran: ["#3f9a40", "#55ad4a"], pop: ["tulpan-lila.png"; 3], ..DAG };
const HOST: Ljus = Ljus { himmel: ["#3a8fd8", "#84c0e4", "#f6e7c6"], kulle_bak: ["#f2c267", "#eab050"], kulle_fram: ["#e59440", "#cf7430"], kulle_skugga: "#7a3a12",
    kanter: ["#f9dc9a", "#f2b36c", "#f0a862"], stran: ["#b85a28", "#c96d32"], pop: ["lov-orange.png"; 3], ..DAG };
const VINTER: Ljus = Ljus { himmel: ["#2f7fd6", "#72b0ea", "#d4e9f8"], kulle_bak: ["#e6eff8", "#d3e1f0"], kulle_fram: ["#ffffff", "#e4edf7"], kulle_skugga: "#2f5a94",
    kanter: ["#ffffff", "#c7d8ec", "#c7d8ec"], stran: ["#a9c2de", "#bdd1e8"], pop: FLINGOR, pop_y: Some([665., 625., 715.]), ..DAG };
const VINTERKVALL: Ljus = Ljus { kulle_bak: ["#7f95bd", "#6c83ad"], kulle_fram: ["#a3b6d8", "#8399c2"], kanter: ["#c3d1ea", "#6f86b0", "#6f86b0"], stran: ["#44598a", "#52689a"],
    pop: FLINGOR, pop_y: Some([665., 625., 715.]), ..KVALL };
/// teman (Sanna 2026-12-25, TEMA=fordon|djur|berattelser): EN sak poppar på krönet i stället för årstidens blommor
/// (flera saker blir rörigt, en räcker). Bild, mitt-x, bredd, höjd, lutning
type Tema = (&'static str, f64, f64, f64, f64);
const FORDON: Tema = ("tema-tag.png", 390., 253., 165., -2.);
const DJUR: Tema = ("tema-ko.png", 390., 217., 175., -2.);
const BERATTELSER: Tema = ("tema-bok.png", 390., 176., 160., -4.);
fn tema() -> Option<&'static Tema> { match std::env::var("TEMA").as_deref() { Ok("fordon") => Some(&FORDON), Ok("djur") => Some(&DJUR), Ok("berattelser") => Some(&BERATTELSER), _ => None } }
/// UTAN_SVEP=1: inget eget kritsvep. Introt fogas då ihop med nästa klipp med verktyg/kritovergang/skarv.sh, så att svepet har samma textur hela vägen
fn utan_svep() -> bool { std::env::var("UTAN_SVEP").is_ok() }
/// himlen är nattens sista steg i 105 Blunda, blunda (HIMMEL i dess video.rs), kullarna ligger mellan 105:s och slutet av 093
const KVALL: Ljus = Ljus { kvall: true, himmel: ["#213472", "#354785", "#525c92"], vinjett: "#0d1738", kulle_bak: ["#45687a", "#3a5a6a"], kulle_fram: ["#365f55", "#27463f"], kulle_skugga: "#10203a",
    kanter: ["#7d9fae", "#5f8f80", "#5f8f80"], stran: ["#17332f", "#1d3d37"], moln: "url(#sk-moln-kvall)", blomma: "url(#sk-blomma-kvall)", pop: BLOMMOR, pop_y: None };
fn ljus() -> &'static Ljus { match std::env::var("LJUS").as_deref() { Ok("kvall") => &KVALL, Ok("var") => &VAR, Ok("host") => &HOST, Ok("vinter") => &VINTER, Ok("vinterkvall") => &VINTERKVALL, _ => &DAG } }
/// kvällens stilla stjärnor: x, y, radie. Över och bredvid namnet, aldrig bakom det
const STJARNOR: [[f64; 3]; 9] = [[420., 92., 4.], [596., 176., 3.], [778., 70., 3.5], [1010., 150., 4.5], [1236., 62., 3.], [1420., 138., 3.5], [1850., 70., 4.], [96., 420., 3.5], [1846., 520., 3.]];

pub struct Intro {
    tid: &'static Tid, sprak: Sprak,
    farg: &'static str, kant: &'static str, mork: String, ljus: String, svepstreck: String,
    /// bokstävernas yta, och titelns text (vita avsnittet: blågrön, utan skugga)
    yta: &'static str, text: &'static str, textskugga: bool,
    kritmatris: String,
    s: f64, linje: f64,   // namnets skala och kritstreckets bredd i bild
    bokst: Vec<Bokstav>,
    tecken: Vec<Tecken>,
    flack_d: String, flack_w: f64, vanta: P,
    drag: Vec<Drag>, banor: Vec<Bana>, ruta: [f64; 4], vikt: Vec<f64>,
    ka: f64, kb: f64,
    fia_mal: Vec<usize>,
    varld: Varld,
}

/// introts värld: himmel, sol, moln i tre djup, två rader kullar, blommor och suddigt gräs i förgrunden. Också prenumerera-kortets (kort.rs)
struct Varld { ljus: &'static Ljus, flingor: P /* flyttar snöflingorna: introt [0, 0], kortet se kort.rs */, kulle_bak: String, kant_bak: String, kulle_fram: String, kant_fram: String, stran: Vec<(String, &'static str)> }

/// kritan i en färg: rött → färgen, det gräddvita omslaget lämnas orört
fn kritmatris(farg: &str) -> String {
    let (bas, c) = ([0.878, 0.294, 0.208], hex(farg).map(|v| v / 255.));
    (0..3).map(|i| { let d = (c[i] - bas[i]) / (bas[0] - bas[1]); let e = |j: usize| (i == j) as u8 as f64;
        format!("{:.3} {:.3} {} 0 0", e(0) + d, e(1) - d, e(2)) }).collect::<Vec<_>>().join("  ") + "  0 0 0 1 0"
}

/// Fia i (x, y), skala s; flax = vingarnas bredd, tx/ty = dit pupillerna tittar
#[allow(clippy::too_many_arguments)]
fn fia_bild<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: P, s: f64, tilt: f64, flax: f64, glad: bool, blink: bool, [tx, ty]: P) -> Svgr<'a> {
    let del_ = |namn: &str, tr: String| ctx.get_image(namn).map(|im| svgr!(<g transform={tr}><image href={im.href()} width="1024" height="1024" /></g>));
    let vinge = |namn: &str, px: f64, py: f64| del_(namn, format!("translate({px} {py}) scale({:.3} {:.3}) translate({} {})", flax, 1. - 0.05 * (1. - flax), -px, -py));
    let oga = |ox: f64, oy: f64| if glad {
        svgr!(<path transform={format!("translate({ox} {oy})")} d="M-17 6 Q0 -16 17 6" fill="none" stroke="#2a1d1a" stroke-width="7" stroke-linecap="round" />)
    } else {
        svgr!(<g transform={format!("translate({ox} {oy}) translate({} {}) scale(1 {})", f2(tx), f2(ty), if blink { 0.08 } else { 1. })}><ellipse cx="0" cy="0" rx="16" ry="22" fill="#2a1d1a" /><circle cx="-5" cy="-9" r="5.5" fill="#fff" /></g>)
    };
    svgr!(<g filter="url(#sk-sak)"><g transform={format!("translate({} {}) rotate({}) scale({s}) translate(-512 -500)", f1(x), f1(y), f2(tilt))}>
        {vinge("fia-wing-l.png", 440., 557.)}{vinge("fia-wing-r.png", 584., 551.)}{del_("fia-body-ljus.png", "translate(0 0)".into())}
        <g><ellipse cx="436" cy="453" rx="24" ry="15" fill="#ec8f96" /><ellipse cx="587" cy="452" rx="24" ry="15" fill="#ec8f96" /></g>
        {oga(457., 411.)}{oga(566., 410.)}
        <path d="M496 446 Q514 464 532 446" fill="none" stroke="#2a1d1a" stroke-width="6" stroke-linecap="round" />
    </g></g>)
}

impl Intro {
    pub fn new(farg: &str, titel: Option<&str>, sprakkod: &str, jingel: Option<&str>) -> Result<Self, String> {
        let Some(ep) = FARGER.iter().find(|f| f.namn == farg) else {
            return Err(format!("FARG={farg} finns inte. Välj en av: {}", FARGER.each_ref().map(|f| f.namn).join(", ")));
        };
        let sprak = sprak(sprakkod, jingel)?;
        let (tid, ord, std) = (sprak.tid, sprak.ord, match sprakkod { "en" => ep.en, "de" => ep.de, "pl" => ep.pl, _ => ep.sv });
        let (farg, titel, slag) = (ep.f, titel.unwrap_or(std), tid.slag);
        let [kantf, text] = ep.vit.unwrap_or([farg, "#fff7e6"]);

        // bokstävernas plats, och dragen i bildens koordinater, ett per delbana
        let mut bokst: Vec<Bokstav> = vec![];
        let mut x = 0.;
        for ch in ord.chars() {
            if ch == ' ' { x += 50.; continue; }
            let (n, (d, b, fx)) = (bokst.len(), vers(ch));
            bokst.push(Bokstav { d, x, y: (n % 2) as f64 * -6., r: ((n % 3) as f64 - 1.) * 2.2, topp: [fx, 0.], pop: 0. });
            x += b + 22.;
        }
        let bredd = x - 22.;
        let s = 1400. / bredd;
        let bred = (BRED * s).round();
        let (mut drag, mut sista): (Vec<String>, Vec<usize>) = (vec![], vec![]);
        let mut andar: Vec<[P; 2]> = vec![];
        let mut vikt: Vec<f64> = vec![];
        let sk = (s * 1e4).round() / 1e4;   // som skalan står i SVG:n
        let linje = |p: &[P]| format!("M{}", p.iter().map(|q| format!("{:.1} {:.1}", q[0], q[1])).collect::<Vec<_>>().join(" L"));
        for b in &mut bokst {
            b.x -= bredd / 2.;
            b.topp = [LX + (b.x + b.topp[0]) * s, LY + (b.y - 172.) * s];
            let (sn, cs) = b.r.to_radians().sin_cos();
            for m in b.d.split('M').skip(1) {
                let e = Bana::ny(&format!("M{}", m.trim()));
                let n = (e.l / 5.).ceil().max(8.) as usize;
                let p: Vec<P> = (0..=n).map(|i| { let q = e.punkt(e.l * i as f64 / n as f64); let (u, v) = (q[0] - 50., q[1] + 85.);
                    [LX + sk * (b.x + 50. + u * cs - v * sn), LY + sk * (b.y - 85. + u * sn + v * cs)] }).collect();
                drag.push(linje(&p)); andar.push([p[0], p[n]]); vikt.push(e.l * s / 300.);
            }
            sista.push(drag.len() - 1);
        }

        // titeln: fläcken kritan klottrar, och ett tecken i taget, 0,035 s isär, orden 0,2 s isär
        let typsnitt = rustybuzz::Face::from_slice(if sprak.font == "Fredoka" { FREDOKA } else { FREDOKA_PL }, 0).ok_or("Fredoka går inte att läsa")?;
        let bredd_av = |text: &str| { let mut b = rustybuzz::UnicodeBuffer::new(); b.push_str(text);
            rustybuzz::shape(&typsnitt, &[], b).glyph_positions().iter().map(|g| g.x_advance as f64).sum::<f64>() * PX / typsnitt.units_per_em() as f64 };
        let tw = bredd_av(titel);
        let w = tw + 120.;
        let (x0, x1) = (-w / 2., w / 2.);
        let steg = 14.43 * s;
        let n = ((x1 - x0) / steg).ceil() as usize;
        let (sn, cs) = (-1.5f64).to_radians().sin_cos();
        let fl: Vec<P> = (0..=n).map(|i| {
            let i_ = i as f64; let x = x0 + i_ * steg; let j = (i_ * 2.3).sin() * 7.;
            let r = 20. * (1. - kl((x - x0).min(x1 - x) / 60.).sqrt());
            let (px, py) = if i % 2 == 1 { (x + j * 0.5, 44. - r + (i_ * 0.7).cos() * 4.) } else { (x + j * 0.5 - 20., -44. + r + (i_ * 0.9).sin() * 4.) };
            [960. + px * cs - py * sn, TY + px * sn + py * cs]
        }).collect();
        let flack_d = linje(&fl);
        drag.push(flack_d.clone()); andar.push([fl[0], fl[n]]); vikt.push(4.);
        let mut tecken = vec![];
        let mut x = -tw / 2.;
        for (i, ord) in titel.split(' ').enumerate() {
            let mut fore = 0.;
            for (j, (ix, ch)) in ord.char_indices().enumerate() {
                let till = bredd_av(&ord[..ix + ch.len_utf8()]);
                tecken.push(Tecken { ch, x: x + (fore + till) / 2., t0: tid.kom() + i as f64 * 0.2 + j as f64 * 0.035 });
                fore = till;
            }
            x += bredd_av(&format!("{ord} "));
        }

        // kritans väg: tiden per del, så att namnet är klart 4,0 och fläcken på "Kom och se!"
        let resa = |i: usize| if i == 0 { 0. } else { let (a, b) = (andar[i - 1][1], andar[i][0]); resa_vikt(a, b) };
        let mut acc = 0.;
        let efter: Vec<f64> = vikt.iter().enumerate().map(|(i, w)| { acc += resa(i) + w; acc }).collect();
        let n = drag.len();
        let (ka, kb) = (efter[n - 2] / acc, (efter[n - 2] + resa(n - 1)) / acc);
        for i in 0..bokst.len() {   // klistermärket: på nästa sextondel efter att draget är klart, i takt
            let klar = lerp(tid.skriv[0], tid.skriv[1], efter[sista[i]] / efter[n - 2]);
            let p = slag[0] + ((klar - slag[0]) / (STEG / 2.) - 1e-6).ceil() * STEG / 2.;
            bokst[i].pop = if i > 0 && p <= bokst[i - 1].pop { bokst[i - 1].pop + STEG / 2. } else { p };
        }
        // Fia landar på den senast färdiga bokstaven vid varje slag (sista slaget: sista bokstaven); fia_framfor: minst två bokstäver bakom kritan
        let sist = bokst.len() - 1;
        let mut fia_mal: Vec<usize> = slag.iter().map(|tb| bokst.iter().rposition(|b| b.pop <= tb - 0.1).unwrap_or(0).min(if sprak.fia_framfor { sist - 2 } else { sist })).collect();
        fia_mal[slag.len() - 1] = sist;
        let (matt, ruta) = kr::mat(&drag);
        let banor = matt.iter().map(|m| Bana::ny(&m.d)).collect();

        let kritmatris = kritmatris(farg);

        Ok(Intro { tid, sprak, farg, kant: kantf, mork: blanda(kantf, "#0a2238", 0.42), ljus: blanda(kantf, "#ffffff", 0.35),
            svepstreck: if ep.vit.is_some() { blanda(farg, kantf, 0.3) } else { blanda(farg, "#000000", 0.24) },
            yta: if ep.vit.is_some() { "#ffffff" } else { "#fff7e6" }, text, textskugga: ep.vit.is_none(), kritmatris,
            s, linje: bred, bokst, tecken, flack_d, flack_w: w, vanta: [960. + w / 2. + 104., TY + 84.], drag: matt, banor, ruta, vikt, ka, kb, fia_mal,
            varld: Varld::ny() })
    }

    /// hur långt kritan har kommit (0–1 av hela vägen)
    fn k(&self, t: f64) -> f64 {
        let Tid { skriv, flack, .. } = *self.tid;
        if t <= skriv[0] { 0. } else if t < skriv[1] { self.ka * del(skriv, t) } else if t < flack[0] { lerp(self.ka, self.kb, del([skriv[1], flack[0]], t)) } else { lerp(self.kb, 1., del(flack, t)) }
    }

    /// ritBana ur verktyg/kritan-ritar.js med egna vikter per drag och underlaget (k 0,9, op 0,82, blur 0,03).
    /// ponytail: kritan::kritan_ritar::bana saknar `vikt`; när craten får den kan den här funktionen bort.
    fn rit_bana<'a>(&'a self, t: f64) -> (Svgr<'a>, P) {
        let (k, w) = (self.k(t), self.linje);
        enum Steg { Rita(usize), Resa(usize) }
        let mut steg = vec![];
        for i in 0..self.drag.len() {
            if i > 0 { let r = resa_vikt(self.drag[i - 1].b, self.drag[i].a); if r > 0. { steg.push((Steg::Resa(i), r)); } }
            steg.push((Steg::Rita(i), self.vikt[i]));
        }
        let sum: f64 = steg.iter().map(|x| x.1).sum();
        let (mut acc, mut spets) = (0., self.drag[self.drag.len() - 1].b);
        let (mut kant, mut under, mut over): (Vec<Svgr<'a>>, Vec<Svgr<'a>>, Vec<Svgr<'a>>) = Default::default();
        for (st, sw) in steg {
            let a = acc / sum; acc += sw; let b = acc / sum;
            match st {
                Steg::Rita(i) => {
                    let u = ramp((k - a) / (b - a), (0.3 / sw).max(0.12).min(0.45));
                    if u > 0. {
                        let l = self.drag[i].l;
                        let (dash, off) = (format!("{l} {l}"), (1. - u) * l);
                        let streck_i = |farg: &'a str, bred: String| svgr!(<path d={self.drag[i].d.as_str()} fill="none" stroke={farg} stroke-width={bred} stroke-linecap="round" stroke-linejoin="round" stroke-dasharray={dash.clone()} stroke-dashoffset={off} />);
                        let streck = |bred: String| streck_i(self.farg, bred);
                        if self.varld.ljus.kvall { kant.push(streck_i(&self.ljus, f1(w + KVALLSKANT))); }
                        under.push(streck(f1(w * 0.9)));
                        over.push(streck(f1(w)));
                    }
                    if k >= a && k < b { spets = self.banor[i].punkt(self.drag[i].l * u); }
                }
                Steg::Resa(i) => if k >= a && k < b {
                    let (p0, p1, m) = (self.drag[i - 1].b, self.drag[i].a, mjuk((k - a) / (b - a)));
                    spets = [lerp(p0[0], p1[0], m), lerp(p0[1], p1[1], m) - 40. * (PI * m).sin()];
                },
            }
        }
        if over.is_empty() { return (Svgr::empty(), spets); }
        // vaxkornet (kritKorn): byts 6 gånger/s, räknat mot linjens bredd
        let (sd, q, p) = (1 + (t * 6.).floor() as i64 % 97, 14. / w, 2. * w);
        let up = w * 0.9 + 3. * w * 0.03;
        let [x0, y0, x1, y1] = self.ruta;
        (svgr!(<g>
            <defs>
                <filter id="vax-under" filterUnits="userSpaceOnUse" x={f1(x0 - up)} y={f1(y0 - up)} width={f1(x1 - x0 + 2. * up)} height={f1(y1 - y0 + 2. * up)}><feGaussianBlur stdDeviation={f1(w * 0.03)} /></filter>
                <filter id="vax-linje" filterUnits="userSpaceOnUse" x={f1(x0 - p)} y={f1(y0 - p)} width={f1(x1 - x0 + 2. * p)} height={f1(y1 - y0 + 2. * p)} color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency={f4(0.08 * q)} numOctaves="2" seed={sd} result="b" />
                    <feDisplacementMap in="SourceGraphic" in2="b" scale={f2(2.5 / q)} xChannelSelector="R" yChannelSelector="G" result="d" />
                    <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5} {:.4}", 0.22 * q, 0.5 * q)} numOctaves="3" seed={sd + 50} result="k" />
                    <feColorMatrix in="k" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.15" result="m" />
                    <feComposite in="d" in2="m" operator="in" />
                </filter>
            </defs>
            {kant}
            <g filter="url(#vax-under)" opacity="0.82">{under}</g>
            <g filter="url(#vax-linje)">{over}</g>
        </g>), spets)
    }

    /// bokstäverna: när draget är klart blir bokstaven ett klistermärke (kanten växer ut, det gräddvita växer ur mittlinjen, en liten studs)
    fn logo<'a>(&'a self, t: f64) -> Svgr<'a> {
        let (mut skugga, mut yttre, mut djup, mut plan, mut nara, mut vax): (Vec<Svgr<'a>>, Vec<Svgr<'a>>, Vec<Svgr<'a>>, Vec<Svgr<'a>>, Vec<Svgr<'a>>, Vec<Svgr<'a>>) = Default::default();
        for (i, b) in self.bokst.iter().enumerate() {
            let tau = t - b.pop;
            if tau <= 0. { continue; }
            let (e, ek, u) = (back(tau / 0.34, 1.4), back((tau - 0.06) / 0.32, 1.2).max(0.), tau / 0.42);
            let h = if u < 1. { (u * PI).sin() * (1. - u) } else { 0. };
            let mut tyngd = 0.;   // Fia landar: bokstaven sjunker lite
            for (j, &m) in self.fia_mal.iter().enumerate() { let q = (t - self.tid.slag[j]) / 0.3; if m == i && q > 0. && q < 1. { tyngd = 7. * (q * PI).sin() * (1. - q); } }
            let tr = format!("translate({} {}) rotate({} 50 -85) translate(50 {}) rotate({}) scale({}) translate(-50 85)",
                b.x, b.y, b.r, f2(-85. + tyngd - vag(i, t, self.tid.kom()) - 8. * h), f2(-2.5 * h), f4(1. + 0.07 * h));
            let streck = |farg: &'a str, bred: f64, inre: String, op: f64| svgr!(<g transform={tr.clone()}><path transform={inre} opacity={op} d={b.d} fill="none" stroke={farg} stroke-width={f1(bred)} stroke-linecap="round" stroke-linejoin="round" /></g>);
            let (bk, still) = (lerp(BRED, KANT, e), String::from("translate(0 0)"));
            skugga.push(streck("#0b2a55", bk, still.clone(), kl(tau / 0.25)));
            djup.push(streck(&self.mork, bk, format!("translate({} {})", f2(5. * kl(e)), f2(13. * kl(e))), 1.));
            if self.varld.ljus.kvall { yttre.push(streck(&self.ljus, bk + KVALLSKANT / self.s, still.clone(), 1.)); yttre.push(streck(&self.ljus, bk + KVALLSKANT / self.s, format!("translate({} {})", f2(5. * kl(e)), f2(13. * kl(e))), 1.)); }
            plan.push(streck(&self.ljus, bk, "translate(-2 -3)".into(), 1.));
            plan.push(streck(self.kant, bk, still.clone(), 1.));
            if ek * BRED >= 0.05 {
                nara.push(streck(&self.mork, BRED * ek, still.clone(), 1.));
                vax.push(streck(self.yta, BRED * ek, still, 1.));
            }
        }
        if skugga.is_empty() { return Svgr::empty(); }
        svgr!(<g transform={format!("translate({LX} {LY}) scale({})", f4(self.s))}>
            <g filter="url(#sk-mjuk)" opacity="0.34" transform="translate(9 20)">{skugga}</g>
            {yttre}
            <g>{djup}</g><g>{plan}</g>
            <g filter="url(#sk-nara)" opacity="0.3" transform="translate(2 4)">{nara}</g>
            // kornet snett, som dragen av en krita
            <g transform="rotate(-28)"><g filter="url(#krita)"><g transform="rotate(28)">{vax}</g></g></g>
        </g>)
    }

    /// titeln: varje tecken kommer upp underifrån och sätter sig
    fn titel<'a>(&'a self, t: f64) -> Svgr<'a> {
        let v: Vec<Svgr<'a>> = self.tecken.iter().filter(|o| t > o.t0).map(|o| {
            let k = (t - o.t0) / 0.38; let e = ut_ease(k);
            let tr = format!("translate({} {}) translate(0 {}) rotate({}) scale({}) translate(0 30)", f1(o.x), PX * 0.34, f2(26. * (1. - e) - 30.), f2(-6. * (1. - e)), f4(back(k, 1.7).max(0.01)));
            svgr!(<g transform={tr}>
                {Svgr::from(self.textskugga.then(|| svgr!(<text x="0" y="6" text-anchor="middle" font-family={self.sprak.font} font-weight="600" font-size={PX} fill={self.mork.as_str()} opacity="0.75">{o.ch.to_string()}</text>)))}
                <text x="0" y="0" text-anchor="middle" font-family={self.sprak.font} font-weight="600" font-size={PX} fill={self.text}>{o.ch.to_string()}</text>
            </g>)
        }).collect();
        if v.is_empty() { return Svgr::empty(); }
        svgr!(<g transform={format!("translate(960 {TY}) rotate(-1.5)")}>{v}</g>)
    }

    /// skuggan under fläcken, när fläcken är klar. Bara klottret och en mjuk skugga i klottrets egen bredd: ingen ljus kant och inget djup (Sanna 2026-12-25)
    fn titel_under<'a>(&'a self, t: f64) -> Svgr<'a> {
        if t <= self.tid.kom() { return Svgr::empty(); }
        let tu = back((t - self.tid.kom()) / 0.32, 1.4);
        svgr!(<g filter="url(#sk-mjuk)" opacity={f2(0.3 * kl(tu))} transform="translate(6 14)">
            <path d={self.flack_d.as_str()} fill="none" stroke="#0b2a55" stroke-width={f1(self.linje)} stroke-linecap="round" stroke-linejoin="round" /></g>)
    }

    /// tre gnistor vid titeln
    fn gnistor<'a>(&self, t: f64) -> Svgr<'a> {
        let v: Vec<Svgr<'a>> = [(-self.flack_w / 2. - 70., -50., 26.), (self.flack_w / 2. + 20., -78., 17.), (-self.flack_w / 2. - 118., 22., 15.)].into_iter().enumerate().filter_map(|(i, (dx, dy, stor))| {
            let u = (t - self.tid.kom() - 0.12 * i as f64) / 1.6;
            if u <= 0. || u >= 1. { return None; }
            let (r, x, y) = (stor * (PI * (u * 1.6).min(1.)).sin() * (1. - 0.3 * u), 960. + dx, TY + dy);
            if r <= 0.5 { return None; }
            let k = r * 0.18;
            let d = format!("M{x} {} Q{} {} {} {y} Q{} {} {x} {} Q{} {} {} {y} Q{} {} {x} {}Z", y - r, x + k, y - k, x + r, x + k, y + k, y + r, x - k, y + k, x - r, x - k, y - k, y - r);
            Some(svgr!(<path d={d} fill="#ffd23f" stroke="#fff" stroke-width={f1((stor / 7.).max(3.))} stroke-linejoin="round" paint-order="stroke" transform={format!("rotate({} {x} {y})", f1(20. * u))} />))
        }).collect();
        svgr!(<g>{v}</g>)
    }

    /// Fia: flyger in från vänster, landar på en färdig bokstav på varje fjärdedel, sitter på sista bokstaven, flyger iväg
    fn fia<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64, spets: P) -> Svgr<'a> {
        let sitt = |i: usize| [self.bokst[i].topp[0], self.bokst[i].topp[1] - 58.];
        let svava = 7. * (t * 2. * PI * 1.4).sin();
        let (sl, n) = (self.tid.slag, self.tid.slag.len() - 1);
        let (sist, lyft) = (sitt(self.fia_mal[n]), self.tid.lyft());
        let (mut tilt, mut flax, mut glad, mut blink) = (0., 0.6 + 0.4 * (t * 2. * PI * 2.8).cos(), false, false);
        let [x, y] = if t < sl[0] {
            let k = in_ut(del([self.tid.fia_in, sl[0]], t)); let p = kurva(&[[-240., 700.], [120., 330.], sitt(self.fia_mal[0])], k);
            tilt = 10. * (1. - k); [p[0], p[1] + svava * (1. - k)]
        } else if t < sl[n] {
            let j = (((t - sl[0]) / (2. * STEG)) as usize).min(n - 1); let k = (t - sl[j]) / (2. * STEG); let (a, b, e) = (sitt(self.fia_mal[j]), sitt(self.fia_mal[j + 1]), in_ut(k));
            flax = 0.62 + 0.38 * (k * PI).cos().abs(); glad = j == 1 || j == 2;   // "två, tre": glad
            [lerp(a[0], b[0], e), lerp(a[1], b[1], e) - 50. * (k * PI).sin()]
        } else if t < lyft[0] {
            let e = t - sl[n]; flax = 0.78 + 0.22 * (e * 4.2).cos();
            blink = (e > 1.5 && e < 1.62) || (e > 2.9 && e < 3.02); glad = e > 0.51 && e < 1.3;   // glad på "Kom och se!"
            [sist[0], sist[1] + if e < 0.6 { (-e * 8.).exp() * (e * 30.).sin() * 6. } else { 0. } - vag(self.bokst.len() - 1, t, self.tid.kom()) * self.s]
        } else {
            let k = del(lyft, t).powi(3); tilt = 10. * k; [sist[0] + 180. * k, lerp(sist[1], -260., k) + svava]
        };
        let mal = if t < self.tid.kom() { spets } else { [960., TY] };   // hon tittar på kritans spets, sedan på titeln
        let (tx, ty) = (((mal[0] - x) / 260.).clamp(-1., 1.) * 6., ((mal[1] - y) / 260.).clamp(-1., 1.) * 5.);
        fia_bild(ctx, [x, y], 0.34, tilt, flax, glad, blink, [tx, ty])
    }

    /// kritsvepet in mot kritan ritar, i avsnittets färg
    fn svep<'a>(&'a self, ctx: &FFramesContext<'a, '_>, k: f64) -> Svgr<'a> {
        let Some(korn) = ctx.get_image("kritsvep-korn.png").filter(|_| k > 0.) else { return Svgr::empty() };
        let (inne, u) = (k >= 0.46, (k / 0.46).min(1.));
        let e = if inne { 2200. } else { lerp(-260., 2200., 1. - (1. - u) * (1. - u)) };
        let kant = (0..34).map(|i| { let y = -120. + 40. * i as f64; format!("{:.2} {y}", e + 30. * (y * 0.013).sin() + 14. * (y * 0.07 + 1.3).sin() + 6. * (y * 0.31).sin()) }).collect::<Vec<_>>().join(" L");
        let yta = format!("M-400 -200 L{kant} L-400 1300Z");
        let drag: Vec<Svgr<'a>> = (0..11).map(|i| { let i = i as f64;
            let (x, w, o, b) = (i * 250. - 380. + 30. * (i * 2.7).sin(), 46. + 20. * (i * 1.9).sin().abs(), 0.22 + 0.12 * (i * 3.1).sin().abs(), 24. * (i * 1.3).sin());
            svgr!(<path d={format!("M{x:.0} -100 Q{:.0} 540 {:.0} 1180", x + 160. + b, x + 320.)} stroke-width={format!("{w:.0}")} opacity={f2(o)} />) }).collect();
        let rand = (!inne).then(|| svgr!(<path d={yta.clone()} fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="70 9 26 7" opacity="0.6" />));
        let krita = (!inne).then(|| svgr!(<g filter="url(#boil-svep)" transform={format!("translate({e} {}) rotate({}) scale(2.8)", 540. + 360. * (u * PI * 4.).sin(), 28. + 8. * (u * PI * 4.).cos())}>
            <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill={self.farg} stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke" />
            <path d="M-19 -78 Q0 -84 19 -78 L19 -232 Q0 -238 -19 -232 Z" fill={self.svepstreck.as_str()} />
        </g>));
        svgr!(<g>
            <defs>
                <pattern id="svep-korn" patternUnits="userSpaceOnUse" width="890" height="510" patternTransform="rotate(10) scale(1.45)"><image href={korn.href()} width="890" height="510" /></pattern>
                <mask id="svep-m" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2920" height="2080"><rect x="-500" y="-500" width="2920" height="2080" fill="url(#svep-korn)" /></mask>
                <clipPath id="svep-yta"><path d={yta.clone()} /></clipPath>
            </defs>
            <g filter="url(#boil-svep)"><g filter="url(#svep-rand)">
                <g clip-path="url(#svep-yta)">
                    <rect x="-400" y="-200" width="2800" height="1500" fill="#FBF7EE" /><rect x="-400" y="-200" width="2800" height="1500" fill={self.farg} opacity="0.3" />
                    <rect x="-400" y="-200" width="2800" height="1500" fill={self.farg} mask="url(#svep-m)" />
                    <g fill="none" stroke={self.svepstreck.as_str()} stroke-linecap="round" mask="url(#svep-m)">{drag}</g>
                </g>
                {Svgr::from(rand)}
            </g></g>
            {Svgr::from(krita)}
        </g>)
    }
}

/// kritans resa mellan två drag (KRITAN.RESA): 0,4 + sträckan / 700, ingen resa under 4 px
fn resa_vikt(a: P, b: P) -> f64 { let d = (b[0] - a[0]).hypot(b[1] - a[1]); if d > 4. { 0.4 + d / 700. } else { 0. } }
/// _ramp i kritan-ritar.js: läge längs strecket med mjuk start och mjukt slut
fn ramp(u: f64, r: f64) -> f64 {
    let u = kl(u); let v = 1. / (1. - r);
    if u < r { v * u * u / (2. * r) } else if u > 1. - r { 1. - v * (1. - u) * (1. - u) / (2. * r) } else { v * (u - r / 2.) }
}

impl Video for Intro {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Frames((self.tid.langd * 30.).round() as usize) }

    /// jingeln, och effekterna som window.LJUD i ../index.html (render.mjs spelar dem på 0,4 × vol)
    fn audio(&self) -> AudioMap<'_> {
        let ljud = |fil, fran: f64, till: f64, vol: f64, tona_in: f32, tona_ut: f32| AudioTrack::new(fil, Second(fran as f32)..if till > 0. { Second(till as f32) } else { Eof })
            .volume(vol as f32).fade_in(tona_in).fade_out(tona_ut).fade_curve(FadeCurve::Linear);
        let Tid { langd, skriv, flack, krita_in, .. } = *self.tid;
        let krita = skriv[0] + 4.;   // krita-ritar-1 är 4,0 s och går runt en gång till, till fläcken är klar
        let mut v = vec![
            ljud(self.sprak.jingel, 0., langd, 1., 0., self.sprak.tona_ut),
            ljud("swoosh-1.m4a", krita_in[0], krita_in[0] + 0.5, 0.4 * 0.5, 0.02, 0.2),
            ljud("krita-ritar-1.m4a", skriv[0], krita.min(flack[1]), 0.4 * 0.8, 0.02, if krita < flack[1] { 0. } else { 0.4 }),
            ljud("tindra-1.m4a", flack[1], 0., 0.4 * 0.6, 0.02, 0.),
        ];
        if krita < flack[1] { v.push(ljud("krita-ritar-1.m4a", krita, flack[1], 0.4 * 0.8, 0., 0.4)); }
        v.extend(self.tid.blommor.iter().take(if tema().is_some() { 1 } else { 3 }).enumerate().map(|(i, t)| ljud("plopp-1.m4a", t + 0.05, 0., 0.4 * (0.6 - i as f64 * 0.08), 0.02, 0.)));
        AudioMap::from(v)
    }

    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, langd) = (frame.index as f64 / 30., self.tid.langd);
        // kritan skriver; spetsen sitter alltid i linjens ände, sedan väntplatsen bredvid titeln
        let (rit, spets) = self.rit_bana(t);
        let tider = Tider { inn: self.tid.krita_in, rit: self.tid.skriv, vanta: [self.tid.kom(), self.tid.kom() + 0.8], ut: self.tid.krita_ut };
        let krita = kr::krita_fas(t, &tider, self.drag[0].a, spets, self.drag[self.drag.len() - 1].b, self.vanta)
            .map(|f| svgr!(<g filter="url(#sk-sak)"><g filter="url(#kritfarg)">{kr::krita_bild(ctx, f.x, f.y, f.v, 0.42)}</g></g>));
        // line boil: nytt brus 6 gånger/s, sista rutan seed 1
        let seed = 1 + (frame.index as i64 / 5 - ((langd * 30. - 1.) / 5.) as i64).rem_euclid(50);

        // Fia ligger framför kritan där den annars täcker henne när den byter rad (se Sprak)
        let (fia, krita) = (self.fia(ctx, t, spets), Svgr::from(krita));
        let (under, over) = if self.sprak.fia_framfor { (krita, fia) } else { (fia, krita) };

        let mitt = svgr!(<g>
            {self.titel_under(t)}
            {rit}
            <g filter="url(#boil)">{self.logo(t)}{self.titel(t)}</g>
            {self.gnistor(t)}
            {under}
            {over}
        </g>);
        self.varld.bild(ctx, t, langd, seed, &self.kritmatris, self.tid.blommor, mitt, if utan_svep() { Svgr::empty() } else { self.svep(ctx, 0.5 + (t - langd) / 1.6) })
    }
}

impl Varld {
    fn ny() -> Self {
        let ljus = ljus();
        // förgrunden: mörka grässtrån nära kameran
        let mut stran = vec![];
        for (gx, h0) in [(40., 330.), (1880., 300.)] {
            for (i, v) in [-0.95f64, -0.55, -0.2, 0.15, 0.5, 0.9].into_iter().enumerate() {
                let (x, y, h, vv) = (gx + v * 120., 1130., h0 * (1. - 0.3 * v.abs()) * if i % 2 == 1 { 0.8 } else { 1. }, v * 0.8);
                let (b, tx, ty, mx, my) = (h * 0.13, x + vv.sin() * h, y - vv.cos() * h, x + (vv * 0.35).sin() * h * 0.55, y - h * 0.55);
                stran.push((format!("M{} {y} Q{} {my} {tx} {ty} Q{} {my} {} {y}Z", x - b, mx - b * 1.1, mx + b * 1.1, x + b), ljus.stran[(i + 1) % 2]));
            }
        }
        let kulle = |f: fn(f64) -> f64| format!("M-80 1160 L{} L2000 1160Z", kant(f));
        Varld { ljus, flingor: [0., 0.], kulle_bak: kulle(bak), kant_bak: format!("M{}", kant(|x| bak(x) + 62. + 10. * (x / 210.).sin())),
            kulle_fram: kulle(fram), kant_fram: format!("M{}", kant(|x| fram(x) + 8.)), stran }
    }

    /// kvällens stjärnor, och månen i solens hörn: 105:s måne med blundande ansikte (manen() i dess video.rs), stilla
    fn manen<'a>(&self, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let stjarnor: Vec<Svgr<'a>> = STJARNOR.iter().map(|[x, y, r]| svgr!(<circle cx={*x} cy={*y} r={r * 3.} fill="url(#stjarnsken)" />)).collect();
        let mane = ctx.get_image("manen.png").map(|im| svgr!(<g transform="translate(42 26) scale(0.38)">
            <circle cx="256" cy="256" r="640" fill="url(#mansken)" />
            <image href={im.href()} width="512" height="512" />
            <path d="M175 225 Q196 251 217 225 M279 225 Q300 251 321 225" fill="none" stroke="#5A3A22" stroke-width="13" stroke-linecap="round" />
            <ellipse cx="166" cy="272" rx="26" ry="17" fill="#F08C82" opacity="0.45" /><ellipse cx="334" cy="272" rx="26" ry="17" fill="#F08C82" opacity="0.45" />
            <path d="M223 282 Q250 306 277 282" fill="none" stroke="#5A3A22" stroke-width="12" stroke-linecap="round" />
        </g>));
        svgr!(<g>{stjarnor}{Svgr::from(mane)}</g>)
    }

    /// hela bilden: `mitt` ligger i världen (kameran åker in 3 %), `over` ligger överst, utanför kameran (kritsvepet, kritirisen).
    /// seed = line boilens brus, blomtider = när de tre blommorna poppar
    #[allow(clippy::too_many_arguments)]
    fn bild<'a>(&'a self, ctx: &FFramesContext<'a, '_>, t: f64, langd: f64, seed: i64, kritmatris: &'a str, blomtider: [f64; 3], mitt: Svgr<'a>, over: Svgr<'a>) -> Svgr<'a> {
        // kameran åker lugnt in (3 % på mitten); lagren bakom rör sig mindre och de framför mer
        let kam = |z: f64| format!("translate(960 500) scale({:.5}) translate(-960 -500)", 1. + z * t / langd);
        let bild = |namn: &str| ctx.get_image(namn);
        let lj = self.ljus;
        let dag = |s: Svgr<'a>| if lj.kvall { Svgr::empty() } else { s };   // det som bara syns på dagen
        let moln = |namn: &str, w: f64, h: f64, x: f64, y: f64, sk: f64, fart: f64, op: f64| bild(namn).map(|im| svgr!(
            <g transform={format!("translate({} 0)", f2(fart * t))}><image href={im.href()} x={x} y={y} width={w * sk} height={h * sk} opacity={op} filter={lj.moln} /></g>));
        let sol = if lj.kvall { Some(self.manen(ctx)) } else { bild("sol-gul-fyll.png").map(|im| svgr!(<image href={im.href()} x="-140" y="-150" width="440" height="441" filter="url(#sk-moln)" />)) };
        // blommor som tittar upp bakom den främre kullen, en i taget på slutet
        // årstidens tre till vänster, eller temats enda sak på krönet. Bild, mitt-x, bredd, höjd, lutning, fotens y
        let poppar: Vec<(&str, f64, f64, f64, f64, f64)> = match tema() {
            Some(&(n, x, w, h, rot)) => vec![(n, x, w, h, rot, fram(x) + 12.)],
            None => [(340., 0.15, -5.), (462., 0.12, 4.), (248., 0.1, -9.)].into_iter().enumerate().map(|(i, (x, sk, rot))| { let (w, h) = (800. * sk, 1060. * sk);
                let (dx, y) = lj.pop_y.map_or((0., fram(x + 60.) + h * 0.28), |y| (self.flingor[0], y[i] + self.flingor[1]));
                (lj.pop[i], x + w / 2. + dx, w, h, rot, y) }).collect() };
        let blommor: Vec<Svgr<'a>> = poppar.into_iter().enumerate().filter_map(|(i, (namn, x, w, h, rot, y))| {
            let s = pop((t - blomtider[i]) / 0.45);
            if s <= 0. { return None; }
            let im = bild(namn)?;
            Some(svgr!(<g transform={format!("translate({x} {y}) rotate({rot}) scale({})", f4(s))}><image href={im.href()} x={-w / 2.} y={-h} width={w} height={h} filter={lj.blomma} /></g>))
        }).collect();
        let stran: Vec<Svgr<'a>> = self.stran.iter().map(|(d, farg)| svgr!(<path d={d.as_str()} fill={*farg} />)).collect();
        // kritväggens korn och några få svaga streck (ljusheten ur en riktig kritplatta) över himlen och kullarna, aldrig över figurer och bokstäver.
        // Varje lager har sin egen bild (eget korn, egen riktning på strecken), så att det inte ser ut som ett filter över hela bilden
        let struktur = |namn: &str, y: f64, h: f64, op: f64| bild(namn).map(|im| svgr!(
            <image href={im.href()} x="-100" y={y} width="2120" height={h} preserveAspectRatio="none" opacity={op} style="mix-blend-mode:overlay" />));

        // Kritans resas kort (RESA=svart|vitt): bara knappen, klockan och kritan på en slät botten, planeten läggs bakom (kritans-resa/nalle-flow/kort/)
        let varld = if let Some(botten) = resa() { svgr!(<g><rect width="1920" height="1080" fill={botten} /><g transform={kam(0.03)}>{mitt}</g></g>) } else { svgr!(<g>
            <g transform={kam(0.012)}>
                <rect x="-100" y="-100" width="2120" height="1280" fill="url(#himmelton)" />
                {dag(svgr!(<rect x="-100" y="-100" width="2120" height="1280" fill="url(#solsken)" style="mix-blend-mode:screen" />))}
                {Svgr::from(struktur("struktur-himmel.png", -100., 1280., 0.6))}
                {Svgr::from(sol)}
                // långt bort: små, lite disiga; mitten
                {dag(svgr!(<g filter="url(#dis)">{moln("moln-liten.png", 404., 234., 980., 64., 0.32, 3., 0.92)}</g>))}
                <g filter="url(#dis)">{moln("moln-lang.png", 677., 260., 1130., 742., 0.36, 3., 0.92)}</g>
                {dag(svgr!(<g filter="url(#dis)">{moln("moln-liten.png", 404., 234., 1320., 150., 0.22, 2., 0.85)}</g>))}
                {moln("moln-lang.png", 677., 260., 1690., 610., 0.52, 5., 1.)}
            </g>
            <g transform={kam(0.02)}>
                <g filter="url(#sk-kulle)"><g filter="url(#klippt)"><path d={self.kulle_bak.as_str()} fill="url(#kulle-bak)" /><g clip-path="url(#klipp-bak)">{Svgr::from(struktur("struktur-bak.png", 680., 520., 0.6))}</g></g></g>
                <path d={self.kant_bak.as_str()} fill="none" stroke={lj.kanter[0]} stroke-width="9" stroke-linecap="round" opacity="0.55" filter="url(#krita)" />
            </g>
            // nära moln: stora, går ut ur bild
            <g transform={kam(0.022)}>{dag(Svgr::from(moln("moln-stor.png", 641., 366., 330., -20., 0.6, 8., 1.)))}{moln("moln-mellan.png", 514., 292., -170., 520., 0.74, 8., 1.)}</g>
            <g transform={kam(0.04)}>
                <g>{blommor}</g>
                <g filter="url(#sk-kulle)"><g filter="url(#klippt)"><path d={self.kulle_fram.as_str()} fill="url(#kulle-fram)" /><g clip-path="url(#klipp-fram)">{Svgr::from(struktur("struktur-fram.png", 780., 440., 0.9))}</g></g></g>
                <path d={self.kant_fram.as_str()} fill="none" stroke={lj.kanter[1]} stroke-width="10" stroke-linecap="round" opacity="0.8" filter="url(#krita)" />
                <path d="M-40 1010 Q420 950 900 1004 T1960 985" fill="none" stroke={lj.kanter[2]} stroke-width="10" stroke-linecap="round" opacity="0.4" filter="url(#krita)" />
            </g>
            <g transform={kam(0.03)}>
                {mitt}
            </g>
            <g transform={kam(0.09)}><g filter="url(#oskarpa)">{stran}</g></g>
            <rect width="1920" height="1080" filter="url(#papper)" opacity="0.10" style="mix-blend-mode:multiply" />
            <rect width="1920" height="1080" fill="url(#vinjett)" />
        </g>) };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs>
                <clipPath id="klipp-bak"><path d={self.kulle_bak.as_str()} /></clipPath><clipPath id="klipp-fram"><path d={self.kulle_fram.as_str()} /></clipPath>
                <linearGradient id="himmelton" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color={lj.himmel[0]} /><stop offset="0.5" stop-color={lj.himmel[1]} /><stop offset="0.8" stop-color={lj.himmel[2]} /></linearGradient>
                <radialGradient id="solsken" cx="0.07" cy="0.08" r="0.75"><stop offset="0" stop-color="#ffe7a0" stop-opacity="0.6" /><stop offset="0.35" stop-color="#ffe9b0" stop-opacity="0.2" /><stop offset="1" stop-color="#ffe9b0" stop-opacity="0" /></radialGradient>
                <radialGradient id="vinjett" cx="0.5" cy="0.46" r="0.78"><stop offset="0.62" stop-color={lj.vinjett} stop-opacity="0" /><stop offset="1" stop-color={lj.vinjett} stop-opacity="0.26" /></radialGradient>
                <linearGradient id="kulle-bak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color={lj.kulle_bak[0]} /><stop offset="1" stop-color={lj.kulle_bak[1]} /></linearGradient>
                <linearGradient id="kulle-fram" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color={lj.kulle_fram[0]} /><stop offset="1" stop-color={lj.kulle_fram[1]} /></linearGradient>
                // line boil: 2,5 px (kameran zoomar bara 3 %, så skalan är fast). Oskärpan 0,45 px här och i sk-sak: Chrome ritar filtren i 100 %
                // och förstorar dem med kameran, så kanterna blir lite mjukare än fframes egna (uppmätt mot HTML-scenen)
                <filter id="boil" filterUnits="userSpaceOnUse" x="-100" y="-100" width="2120" height="1280" color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="A" yChannelSelector="A" />
                    <feGaussianBlur stdDeviation="0.45" />
                </filter>
                // samma darr för kritsvepet, som ligger utanför kameran och har skarpa kanter
                <filter id="boil-svep" filterUnits="userSpaceOnUse" x="-100" y="-100" width="2120" height="1280" color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="A" yChannelSelector="A" />
                </filter>
                // vaxkritan
                <filter id="krita" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000" color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="11" result="korn" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.05 0.6" numOctaves="2" seed="4" result="strak" />
                    <feComposite in="korn" in2="strak" operator="arithmetic" k1="0" k2="0.5" k3="0.5" k4="0" result="mix" />
                    <feColorMatrix in="mix" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.2 0 0 0 2.9" result="tand" />
                    <feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="7" result="vag" />
                    <feDisplacementMap in="fyll" in2="vag" scale="7" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <filter id="klippt" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000" color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="7" result="vag" />
                    <feDisplacementMap in="SourceGraphic" in2="vag" scale="6" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <filter id="svep-rand" filterUnits="userSpaceOnUse" x="-500" y="-500" width="2920" height="2080" color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="31" result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="18" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <filter id="sk-mjuk" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000"><feGaussianBlur stdDeviation="14" /></filter>
                <filter id="sk-nara" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000"><feGaussianBlur stdDeviation="5" /></filter>
                <filter id="sk-moln" x="-0.2" y="-0.2" width="1.4" height="1.6" color-interpolation-filters="sRGB"><feDropShadow dx="10" dy="18" stdDeviation="14" flood-color="#0f3f7a" flood-opacity="0.22" /></filter>
                // kvällen: molnen blågrå, blommorna i skymning
                <filter id="sk-moln-kvall" x="-0.2" y="-0.2" width="1.4" height="1.6" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.42 0 0 0 0  0 0.48 0 0 0  0 0 0.7 0 0  0 0 0 1 0" /><feDropShadow dx="10" dy="18" stdDeviation="14" flood-color="#0b1638" flood-opacity="0.22" /></filter>
                <filter id="sk-blomma-kvall" x="-0.2" y="-0.2" width="1.4" height="1.6" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.78 0 0 0 0  0 0.74 0 0 0  0 0 0.86 0 0  0 0 0 1 0" /><feDropShadow dx="10" dy="18" stdDeviation="14" flood-color="#0b1638" flood-opacity="0.22" /></filter>
                <radialGradient id="mansken"><stop offset="0.3" stop-color="#ffe9b0" stop-opacity="0.42" /><stop offset="0.6" stop-color="#ffe9b0" stop-opacity="0.12" /><stop offset="1" stop-color="#ffe9b0" stop-opacity="0" /></radialGradient>
                <radialGradient id="stjarnsken"><stop offset="0" stop-color="#fff6dc" /><stop offset="0.28" stop-color="#fff6dc" stop-opacity="0.9" /><stop offset="0.45" stop-color="#fff6dc" stop-opacity="0.18" /><stop offset="1" stop-color="#fff6dc" stop-opacity="0" /></radialGradient>
                <filter id="sk-sak" filterUnits="userSpaceOnUse" x="-200" y="-400" width="2500" height="1800" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0.45" /><feDropShadow dx="7" dy="12" stdDeviation="9" flood-color="#0f3f7a" flood-opacity="0.3" /></filter>
                <filter id="sk-kulle" filterUnits="userSpaceOnUse" x="-100" y="0" width="2120" height="1200" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="-8" stdDeviation="12" flood-color={lj.kulle_skugga} flood-opacity="0.28" /></filter>
                <filter id="oskarpa" x="-0.2" y="-0.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="4" /></filter>
                <filter id="dis" x="-0.2" y="-0.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="1.6" /></filter>
                <filter id="papper" x="0" y="0" width="1" height="1">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.3  1.1 0 0 0 -0.47" />
                </filter>
                <filter id="kritfarg" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={kritmatris} /></filter>
            </defs>
            {varld}
            {over}
        </svg>)
    }
}
