//! Packa väskan B – Älgen ska på picknick (Kritans ABC recept 4, format/abc-recept-4-packa-vaskan.md, manus i ../manus.md).
//! Riktningen från Sanna 2026-12-25: älgen springer ut och hämtar varje sak (ljud av letande medan den är borta), håller upp den,
//! visar den för B:et i hörnet och kastar den i väskan. Närbilder på saken och ansiktet, halmhatt för picknicken, ljus teal botten,
//! B:et i hörnet som i Kritans ABC och i helbild mot slutet. Fem slingor (banan, bulle, filt som är fel, blåbär, bok), var och en med
//! sitt eget lilla skämt. Malins repliker är inte inspelade: de står som textremsa nere i bild (SLAG).
//! Sakernas plats i handen (TING.hand, TING.slapp, BULL_HAND) mäts med ../mat-hand.py.
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::ella::{self, Pose, Sak, SakTal};
use kritan::ella_ror::*;
use kritan::kritan_ritar::{self, Kritan, Ruta, Tider};
use kritan::ljud::{self, Ljud};
use kritan::rigg::{kl, liv, mix, mjuk, puls};
use serde_json::json;
use std::{f64::consts::PI, sync::LazyLock};

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..");
const VAGG: &str = "#D3ECE5";     // ljus teal, en ljus ton av väskans färg (Sanna 2026-12-25). Också himlen ute
const GOLV: &str = "#EAF6F2";
const LIST: &str = "#B5DBD1";     // linjen mellan vägg och golv
const GRAS: &str = "#DDF0D8";     // marken på picknicken
const GRASKANT: &str = "#BCDDB8";
const BRUN: &str = "#6B4A3A";
const BLA: &str = "#2E78D2";      // B:ets färg, som i Kritans ABC
const MARK: f64 = 912.;           // där älgen står
const GOLVKANT: f64 = 800.;

// ---- måtten (data/matt.json, bygg-media.py) ----
const ES: f64 = 0.85;                     // älgen: riggpx → bild
const VS: f64 = 0.74;                     // väskan från sidan
const V_FOT: f64 = 712.;                  // hjulens underkant i väskans bild
const SKARV: f64 = 473.;                  // skarven mellan lock och låda (den stängda väskan)
// den öppna väskan, sedd lite uppifrån (bygg-media.py vaska_oppen): [x, y, b, h] i väskans bild
const O_LOCK: [f64; 4] = [62.85, 44.31, 875.32, 397.22];
const O_LADA: [f64; 4] = [0., 427.61, 1000., 294.18];
const O_FRAM: [f64; 4] = [0., 536.32, 1000., 185.47];
const GANGJARN: f64 = 429.;               // där locket sitter fast i lådans bakkant
const LAPP: f64 = 541.;                   // öppningens framkant: det som ligger i väskan ritas bakom framväggen nedanför den
const VX: f64 = 520.;                     // väskans mitt, hemma
const V_MARK: f64 = MARK - 14.;           // väskan står lite längre in än älgen, som springer framför den
const US: f64 = 0.95;                     // väskan uppifrån
const U0: [f64; 2] = [470., 62.];         // dess övre vänstra hörn i bild
const FACK: [[f64; 2]; 4] = [[330., 350.], [870., 350.], [330., 722.], [870., 722.]];   // fackens mitt i väskans bild
const HEMMA: f64 = 1250.;                 // där älgen står
const UTE_H: f64 = 2330.;                 // utanför bild till höger och vänster
const UTE_V: f64 = -400.;
// picknicken: bilden är lite vidare (0,9), så att älgen får plats sittande på bänken
const UTE_KAM: [f64; 3] = [900., 480., 0.9];      // lite åt vänster: hela den öppna väskan ryms i bild
const VASKA_BORTA: f64 = 240.;
const ALG_BORTA: f64 = 780.;
const BANK: [f64; 2] = [1200., 625.];     // bänkens bild
const BS: f64 = 0.75;
const BX: f64 = 1400.;                    // bänkens mitt
const SITS: f64 = 345.;                   // sitsens ovankant i bänkens bild
const ALG_BANK: f64 = 1660.;              // där älgen sitter
const PA_BANK: [f64; 3] = [1050., 1195., 1340.];   // bananen, blåbären och boken på bänken
const BULL_HAND: [f64; 2] = [1649., 571.];         // bullens mitt i den sittande älgens hand (mätt, mat-hand.py)
// eken är stor (Sanna 2026-12-25: "bigger tree"): kronan går ur bild upptill och älgen kommer fram under den. Stammen står i luckan
// mellan väskan och bänken, så att den syns när älgen har satt sig. Bänken ritas i det öppna till höger, med bara himmel bakom
const EK: [f64; 2] = [1400., 1529.];               // ekens bild
const EK_X: f64 = 550.;
const EK_B: f64 = 1000.;
const SKUGGFARG: &str = "#1F5F54";                  // skuggornas färg: väskans teal, mörk
// arket: bokstavskortet är ett ark papper som dras ner över bilden och upp igen (Sanna 2026-12-25: "improve transition")
const ARK_NER: f64 = 0.55;                         // s före kortets slag då arket börjar komma
const ARK_UPP: f64 = 0.75;                         // s in i nästa slag då det är borta
const ARK_NERE: f64 = 1140.;                       // arkets underkant när det täcker bilden (utanför bild, så att kanten bara syns i rörelsen)

/// det älgen hämtar: bilden, dess mått, ordet, i handen (SakTal), vinkeln i handen, sidan älgen springer ut åt,
/// och sakens mitt i bild när den hålls upp (armen 52°) och när handen släpper den i kastet. De två sista är mätta med mat-hand.py
struct Ting { bild: &'static str, wh: [f64; 2], ord: &'static str, tal: &'static SakTal, v: f64, ut: f64, hand: [f64; 2], slapp: [f64; 2] }
const fn sak(fil: &'static str, w: f64, h: f64, grepp: (f64, f64), grepp_fram: (f64, f64), skala: f64, mun: Option<(f64, f64)>, bett: &'static [[f64; 3]]) -> SakTal {
    SakTal { fil, w, h, grepp, grepp_fram, fot: (w / 2., h / 2.), skala, kant: 12., mun, bett, mun_steg: (0., 0.), hand_over: true }
}
// greppet nere på saken, så att den reser sig ur handen och inte täcker ansiktet. Bullen och boken kan också hållas framför magen
// och lyftas mot munnen (grepp_fram, mun): bullen när älgen luktar på den och äter, boken när älgen läser
const BANAN: SakTal = sak("banan.png", 420., 389., (48., 266.), (48., 266.), 0.7, None, &[]);
const BULLE: SakTal = sak("bulle.png", 420., 415., (210., 385.), (15., 255.), 0.62, None, &[[212., 42., 82.], [140., 28., 72.], [284., 28., 72.]]);      // tuggan: tre bågar bredvid varandra, mitten först
const FILT: SakTal = sak("filt.png", 700., 283., (520., 262.), (520., 262.), 0.6, None, &[]);
const BLABAR: SakTal = sak("blabar.png", 420., 374., (210., 345.), (210., 345.), 0.62, None, &[]);
const BOK: SakTal = sak("bok.png", 420., 381., (150., 350.), (27., 358.), 0.66, None, &[]);
/// slinga 1–5 i ordning. Filten (3) är den som får stanna hemma
const TING: [Ting; 5] = [
    Ting { bild: "banan", wh: [420., 389.], ord: "banan", tal: &BANAN, v: -50., ut: 1., hand: [987., 438.], slapp: [965., 432.] },
    Ting { bild: "bulle", wh: [420., 415.], ord: "bulle", tal: &BULLE, v: -12., ut: -1., hand: [938., 448.], slapp: [916., 440.] },
    Ting { bild: "filt", wh: [700., 283.], ord: "filt", tal: &FILT, v: -6., ut: 1., hand: [865., 490.], slapp: [899., 448.] },
    Ting { bild: "blabar", wh: [420., 374.], ord: "blåbär", tal: &BLABAR, v: -12., ut: -1., hand: [942., 461.], slapp: [919., 451.] },
    Ting { bild: "bok", wh: [420., 381.], ord: "bok", tal: &BOK, v: -14., ut: 1., hand: [969., 445.], slapp: [945., 432.] },
];
/// slingorna vars sak hamnar i väskan, i fackens ordning
const PACKAS: [usize; 4] = [1, 2, 4, 5];

// ---- slagen: en rörelse var, i ordning ----
#[derive(Clone, Copy, PartialEq)]
enum Vy { Sidan, Uppifran, Kort }
use Vy::*;
/// id, bild, längd i s, textremsan [(s in i slaget, repliken)]
struct Slag { id: &'static str, vy: Vy, d: f64, text: &'static [(f64, &'static str)] }
const fn slag(id: &'static str, vy: Vy, d: f64, text: &'static [(f64, &'static str)]) -> Slag { Slag { id, vy, d, text } }
/// Slingornas slag heter siffran + bokstaven: a idén och ut ur bild, b letandet, c in med saken, d närbild på saken, e frågan till B:et,
/// f närbild på ansiktet, g kastet, h väskan uppifrån, i reaktionen. x är slingans eget skämt, q och r frågan om det tomma facket.
const SLAG: &[Slag] = &[
    // öppningen
    slag("a1", Sidan, 5.2, &[(3.0, "Hej älgen!")]),
    slag("a2", Sidan, 5.4, &[(0.4, "Älgen ska på picknick!"), (3.0, "Väskan är tom.")]),
    slag("a3", Kort, 8.6, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven B!")]),
    slag("a4", Sidan, 5.4, &[(0.5, "Bara saker på B får följa med.")]),
    // 1 bananen: älgen letar på båda sidor och springer tvärs över bilden
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 5.0, &[(0.2, "Vad letar älgen efter?")]),
    slag("1c", Sidan, 2.6, &[]),
    slag("1d", Sidan, 2.6, &[(0.4, "En banan!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar banan på B?")]),
    slag("1f", Sidan, 2.6, &[(0.2, "Ja! Banan börjar på B.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.5, "Bananen ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 bullen: den luktar gott, och älgen är nära att ta en tugga
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.6, &[(0.3, "Vad hämtar älgen nu?")]),
    slag("2c", Sidan, 2.6, &[]),
    slag("2d", Sidan, 2.6, &[(0.4, "En bulle!")]),
    slag("2x", Sidan, 4.8, &[(2.2, "Vänta, älgen!")]),
    slag("2e", Sidan, 5.2, &[(0.5, "Börjar bulle på B?")]),
    slag("2f", Sidan, 2.8, &[(0.2, "Ja! Bulle börjar också på B.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.8, &[(1.5, "Bullen ligger i väskan.")]),
    slag("2i", Sidan, 3.0, &[]),
    // 3 filten: ett brak, och in kommer en rutig klump med horn. Filt börjar på F
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 4.2, &[(2.2, "Oj! Vad hände?")]),
    slag("3c", Sidan, 4.4, &[]),
    slag("3x", Sidan, 5.0, &[(0.3, "Vem är det där?"), (3.2, "Tittut! Det var älgen.")]),
    slag("3d", Sidan, 2.6, &[(0.4, "En filt!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar filt på B?")]),
    slag("3f", Sidan, 3.4, &[(0.3, "Nej. Filt börjar på F.")]),
    slag("3g", Sidan, 4.0, &[(0.3, "Filten får stanna hemma.")]),
    // 4 blåbären: ett bär rullar iväg och hoppar tillbaka
    slag("4q", Uppifran, 2.6, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 4.0, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 3.0, &[]),
    slag("4c", Sidan, 2.6, &[]),
    slag("4x", Sidan, 4.6, &[(0.2, "Oj! Ett blåbär rullar iväg.")]),
    slag("4d", Sidan, 2.6, &[(0.4, "Blåbär!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Blåbär börjar på B.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.8, &[(1.5, "Blåbären ligger i väskan.")]),
    slag("4i", Sidan, 3.0, &[]),
    // 5 boken: det blir tyst, och älgen kommer läsande rakt in i väskan
    slag("5q", Uppifran, 4.6, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.0, &[(0.8, "Var är älgen?")]),
    slag("5c", Sidan, 5.8, &[(1.2, "Där! Älgen läser.")]),
    slag("5d", Sidan, 2.6, &[(0.4, "En bok!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Bok börjar på B.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.8, &[(1.5, "Boken ligger i väskan.")]),
    slag("5i", Sidan, 2.8, &[]),
    // väskan är full, vägen dit
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Banan."), (3.6, "Bulle."), (4.8, "Blåbär."), (6.0, "Bok."), (7.3, "Alla börjar på B!")]),
    slag("f2", Sidan, 5.6, &[(0.3, "Väskan är full.")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu går älgen på picknick.")]),
    // picknicken
    slag("g1", Sidan, 5.2, &[(3.5, "Framme!")]),
    slag("g2", Sidan, 4.8, &[(0.5, "Men var ska älgen sitta?")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på B."), (3.4, "Hmm."), (4.8, "Vad blir det?")]),
    slag("g4", Sidan, 5.6, &[(0.5, "En bänk!"), (2.2, "Bänk börjar på B."), (4.0, "Tack, kritan!")]),
    slag("g5", Sidan, 5.8, &[]),
    slag("g6", Sidan, 5.4, &[(0.7, "Banan."), (2.0, "Blåbär."), (3.3, "Bok.")]),
    slag("g7", Sidan, 2.0, &[(0.2, "Och en bulle!")]),
    slag("g8", Sidan, 5.0, &[(3.3, "Mums!")]),     // här klipps filmen i en mix (efter Mums)
    // B:et i helbild och hej då
    slag("h1", Kort, 11.0, &[(0.5, "Bokstaven B."), (2.2, "Banan."), (3.4, "Bulle."), (4.6, "Blåbär."), (5.8, "Bok."), (7.0, "Bänk."), (8.6, "Alla börjar på B!")]),
    slag("h2", Sidan, 6.2, &[(0.5, "Hej då, älgen!"), (2.8, "Hej då, B!")]),
];
static START: LazyLock<Vec<f64>> = LazyLock::new(|| SLAG.iter().scan(0., |t, s| { let a = *t; *t += s.d; Some(a) }).collect());
pub static LANGD: LazyLock<f64> = LazyLock::new(|| SLAG.iter().map(|s| s.d).sum());
fn t0(id: &str) -> f64 { START[SLAG.iter().position(|s| s.id == id).unwrap_or_else(|| panic!("slaget {id} saknas"))] }
fn slag_vid(t: f64) -> (&'static Slag, f64) { let i = START.iter().rposition(|&a| a <= t + 1e-9).unwrap_or(0); (&SLAG[i], t - START[i]) }
/// slingans nummer (1–5) och steg (b'a' …) för ett slag i en slinga
fn slinga(id: &str) -> Option<(usize, u8)> { let b = id.as_bytes(); b[0].is_ascii_digit().then(|| ((b[0] - b'0') as usize, b[1])) }
fn ute(t: f64) -> bool { t >= t0("g1") }

// ---- tider och platser som flera delar läser ----
const SLAPP: f64 = 0.6;                   // s in i kastet då handen släpper saken
const FLYG: f64 = 0.9;                    // så länge är den i luften
const SLAPP3: f64 = 1.9;                  // filten: s in i 3g då älgen kastar den över axeln
const REV: f64 = 2.4;                     // s in i 3x då filten far av
const FANG: f64 = 0.6;                    // och så länge är den i luften innan älgen har den i handen
/// s in i slingans e-slag då B:et svarar: efter frågan och gisspausen (3 s, 2 s för bullen), eller direkt efter Malins mening (4 och 5)
fn ja_s(i: usize) -> f64 { [5.0, 4.0, 5.0, 2.2, 2.2][i - 1] }
fn ja(i: usize) -> f64 { t0(&format!("{i}e")) + ja_s(i) }
/// slingans sak landar i sitt fack (bilden uppifrån)
fn landar(i: usize) -> f64 { t0(&format!("{i}h")) + 0.7 }
/// sak k (0–3) poppar i uppräkningen (f1)
fn pop(k: usize) -> f64 { t0("f1") + 2.4 + 1.2 * k as f64 }
/// sak k (0–2: banan, blåbär, bok) hoppar upp på bänken (g6), 0,9 s i luften
fn pa_bank(k: usize) -> f64 { t0("g6") + 0.6 + 1.3 * k as f64 }
/// smällarna när älgen letar eller går in i väskan: locket skakar till och B:et hoppar
static SMALL: LazyLock<Vec<f64>> = LazyLock::new(|| vec![t0("1b") + 0.95, t0("1b") + 3.2, t0("2b") + 1.3, t0("3b") + 1.0, t0("4b") + 1.2, t0("5c") + 3.9]);
/// B:ets toner: (tid, 1 glad / 2 ja / 3 nej, växer B:et som när det svarar)
static TONER: LazyLock<Vec<(f64, u8, bool)>> = LazyLock::new(|| {
    let mut v = vec![(t0("a3") + 5.7, 1, false), (t0("a4") + 2.3, 1, false), (t0("f1") + 7.5, 1, false), (t0("g4") + 0.3, 2, true), (t0("h1") + 0.9, 1, false), (t0("h1") + 8.9, 1, false), (t0("h2") + 3.8, 1, false)];
    v.extend((1..=5).map(|i| (ja(i), if i == 3 { 3 } else { 2 }, true)));
    v
});
/// locket: 0 stängt, 1 uppfällt. Hemma öppnas det i a2 och stängs i f2 (där det poppar upp en gång till), ute öppnas det i g6
fn lock(t: f64) -> f64 {
    let s = t - t0("f2");
    if t >= t0("g6") { e(t, t0("g6") + 0.1, t0("g6") + 0.6) }
    else if s < 0. { e(t, t0("a2") + 1.9, t0("a2") + 2.7) }
    else { 1. - e(s, 1.0, 1.7) }
}
/// locket glipar upp i framkanten (f2): väskan är för full, och bananen tittar ut. 0–1
fn glip(t: f64) -> f64 { let s = t - t0("f2"); e(s, 2.2, 2.35) * (1. + 0.3 * puls(s, 2.25, 2.65)) * (1. - e(s, 3.72, 3.82)) }
fn alg_f3(s: f64) -> f64 { if s < 0.8 { HEMMA } else { fard(s - 0.8, HEMMA, 2700., 3.6, 0.4, 0.) } }
fn alg_g1(s: f64) -> f64 { fard(s, -330., ALG_BORTA, 3.0, 0., 0.5) }
/// väskan rullar efter älgen när de går (f3, g1)
fn vaska_x(t: f64) -> f64 {
    if ute(t) { alg_g1(t - t0("g1")) - (ALG_BORTA - VASKA_BORTA) } else { VX + (alg_f3(t - t0("f3")) - HEMMA).max(0.) }
}
/// kameran: mitten i bild och zoomen. Närbilderna är raka klipp
fn kamera(t: f64) -> [f64; 3] {
    let (sl, _) = slag_vid(t);
    if let Some((i, steg)) = slinga(sl.id) {
        let h = TING[i - 1].hand;
        return match (i, steg) {
            (4, b'r') => [750., 770., 2.3], (5, b'q') => [1330., 770., 2.3],      // bara det tomma facket, inga halva ord
            (3, b'd') => [h[0] + 70., h[1] + 40., 1.7],          // filten är bredare
            (_, b'd') => [h[0] + 55., h[1] + 25., 2.2],          // saken stor, ansiktet i kanten
            (_, b'f') => [HEMMA, 480., 1.8],
            (2, b'x') => [HEMMA - 10., 520., 1.5],
            _ => [960., 540., 1.],
        };
    }
    match sl.id { "g8" => [ALG_BANK + 5., 330., 1.6],      // ekens krona slutar strax utanför bildens vänsterkant
         _ if sl.vy == Sidan && ute(t) => UTE_KAM, _ => [960., 540., 1.] }
}
fn kam_m(t: f64) -> [f64; 6] { let [x, y, z] = kamera(t); [z, 0., 0., z, 960. - z * x, 540. - z * y] }

// ---- älgen ----
fn star_fp(rikt: f64, titt: [f64; 2], t: f64) -> Fp { lev(star("glad", "neutral", rikt, Some(titt)), t) }
/// byter uttryck. Bytet görs på en tredjedel av tiden: i en långsam blandning syns två munnar samtidigt
fn min(fp: Fp, u: &str, k: f64) -> Fp { (byt(fp.0, u, kl(0., 1., (k - 0.5) * 3. + 0.5)), fp.1) }
/// vänster arm (mot väskan och B:et) till höjden h grader över vågrätt, med saken i handen i vinkeln v.
/// Armen hålls över ca 38°: lägre ligger den bakom den runda kroppen och saken hamnar över ansiktet
fn haller(fp: Fp, h: f64, k: f64, v: f64) -> Fp {
    let (f, mut p) = bas(fp, |f, p| R.satt(f, p, 0, h, k));
    p.bas.hall[0] = 1.; p.sak_lager = 2.; p.sak_v = v;
    (f, p)
}
/// Greppet framför magen: armens vinkel och hur långt in axeln flyttas. Armens rot ligger på den bruna kroppen vid sidan av saken, så att
/// den växer ihop med kroppen, och bara klöven ligger på sakens kant (Sanna 2026-12-25: "polish arm and bulle"; förr låg hela armen på bullen)
const GREPP: [f64; 2] = [-135., 58.];
/// armarnas höjd (arm_y) med saken framför magen, och med den lyft till munnen (bullen) eller ansiktet (boken)
const BULLE_Y: [f64; 2] = [80., 35.];
const BOK_Y: [f64; 2] = [140., -30.];
/// saken framför magen, lyft från y[0] till y[1] (upp 0–1). tva: båda klövarna håller, en på var sida. Annars bara vänster (höger vinkar)
fn fram_haller((f, mut p): Fp, y: [f64; 2], upp: f64, tva: bool) -> Fp {
    p.sak_grepp = 1.;
    let b = &mut p.bas;
    b.hall[0] = 1.; b.hand = 1.; b.klapp = GREPP[1]; b.arm_y = mix(y[0], y[1], upp);
    for i in 0..if tva { 2 } else { 1 } { b.fram[i] = 1.; b.armar[i] = GREPP[0] - f.armar[i]; }
    (f, p)
}
/// springer x0 → x1 på d s. hall: saken högt i vänster hand, i den vinkeln (armarna pendlar då inte)
fn springer(s: f64, x0: f64, x1: f64, d: f64, ut: f64, hall: Option<f64>, t: f64) -> (f64, Fp) {
    let g = gang(s, x0, x1, d, 0.25, ut, 150., 1.25);
    let (x, (f, mut p)) = (g.0, g.3);
    p.bas.luta += 5. * (x1 - x0).signum() * (1. - e(s, d - 0.5, d));   // framåtlutad i farten
    let Some(v) = hall else { return (x, (f, p)) };
    p.bas.gang = 0.;
    (x, haller((blinka(f, t), p), 44. + 3. * (2. * PI * 3. * s).sin(), 1., v))
}
/// sitter på bänken, tl s efter att den börjar sätta sig (ett litet hopp upp på sitsen först)
fn sitter(tl: f64, t: f64) -> Fp {
    let hojd = (BANK[1] - SITS - 40.) * BS / ES;
    let p = Pose { golv: vec![hojd * e(tl, -0.45, 0.0), 0., 1.], ..p0() };
    let (f, mut q) = satta_sig(&param("glad"), &p, tl, 0.9, false);
    q.bas.lyft -= 70. * puls(tl, -0.5, 0.05);
    (blinka(f, t), q)
}
type Alg = (f64, Fp, Option<&'static SakTal>);
/// älgen i sekund t: var den står (x), ansikte och pose, och saken i handen. None när den är utanför bild eller inte syns i bilden
fn algen(t: f64) -> Option<Alg> {
    let (sl, s) = slag_vid(t);
    if sl.vy != Sidan { return None; }
    let d = sl.d;
    let pa_b = || star_fp(-0.4, [-12., -8.], t);            // tittar upp mot B:et
    let (x, fp, sak): Alg = if let Some((i, steg)) = slinga(sl.id) {
        let tg = &TING[i - 1];
        let sak = Some(tg.tal);
        let bort = if tg.ut > 0. { UTE_H } else { UTE_V };
        let glad = |k: f64| min(star_fp(-0.15, [-9., -9.], t), "jatteglad", k);
        match (steg, i) {
            // idén: ögonen åt sidan, klurig min, ett litet huk, och iväg
            (b'a', _) => if s < 0.9 { let (f, mut p) = min(star_fp(0.35 * tg.ut * e(s, 0.1, 0.5), [12. * tg.ut * e(s, 0.1, 0.4), -4.], t), "klurig", stund(s, 0.15, 0.9, 0.15));
                            p.bas.strack -= 0.06 * puls(s, 0.55, 0.9); (HEMMA, (f, p), None) }
                         else { let (x, fp) = springer(s - 0.9, HEMMA, bort, 1.4, 0., None, t); (x, fp, None) },
            // bananen: älgen hittar inget till höger och springer tvärs över bilden
            (b'b', 1) if (1.5..3.1).contains(&s) => { let (x, fp) = springer(s - 1.5, UTE_H, UTE_V, 1.6, 0., None, t); (x, fp, None) }
            (b'b', _) | (b'c', 3) => return None,
            // boken: älgen läser, med boken framför ansiktet, och går rakt in i väskan. Då tittar den upp och backar ett steg
            (b'c', 5) => {
                const STOT: f64 = 1150.;
                if s < 3.9 { let g = gang(s, UTE_H, STOT, 3.9, 0., 0.25, 112.5, 1.); let (f, mut p) = g.3; p.bas.gang = 0.; (g.0, fram_haller((blinka(f, t), p), BOK_Y, 1., true), sak) }
                else { let (f, mut p) = min(min(star_fp(-0.25 * (1. - e(s, 4.9, 5.4)), [-9. * (1. - e(s, 4.9, 5.4)), 2.], t), "overraskad", stund(s, 3.9, 5.0, 0.12)), "jatteglad", e(s, 5.0, 5.3));
                       p.bas.strack -= 0.05 * puls(s, 3.9, 4.25); p.bas.luta += 5. * puls(s, 3.9, 4.4);
                       (mix(STOT, HEMMA, e(s, 4.2, 5.0)), fram_haller((f, p), BOK_Y, 1. - e(s, 3.95, 4.35), true), sak) }
            }
            // in med saken högt: bromsar med kroppen bakåt och gungar till
            (b'c', _) => if s < 1.7 { let (x, (f, mut p)) = springer(s, UTE_V, HEMMA, 1.7, 0.45, Some(tg.v), t);      // alltid in från vänster
                            p.bas.luta -= 9. * puls(s, 1.25, 1.75); p.bas.strack -= 0.05 * puls(s, 1.45, 1.9); (x, min((f, p), "jatteglad", e(s, 1.2, 1.5)), sak) }
                         else { let (f, mut p) = haller(glad(1.), 48. + 8. * puls(s, 1.7, 2.3), 1., tg.v); p.bas.strack += 0.03 * puls(s, 1.7, 2.2); (HEMMA, (f, p), sak) },
            // bullen: framför magen, upp mot nosen, älgen luktar och blundar, gapar … "Vänta, älgen!" … och fnissar
            (b'x', 2) => {
                let (upp, gap) = (0.42 * e(s, 0.4, 1.0) * (1. - e(s, 2.45, 3.0)) + 0.1 * stund(s, 1.55, 2.6, 0.25), stund(s, 1.6, 2.5, 0.2));      // bullen stannar under munnen, så att gapet syns
                let fp = min(star_fp(0., [-3., 7. * e(s, 0.2, 0.6) * (1. - e(s, 2.4, 2.7))], t), "jatteglad", stund(s, 0.9, 1.6, 0.15) + e(s, 3.3, 3.6));
                let (f, mut p) = min(gasp_fp(fp, [0.85 * gap, 0.]), "overraskad", stund(s, 2.45, 3.3, 0.12));
                p.bas.strack += 0.03 * stund(s, 0.9, 1.5, 0.2) - 0.04 * puls(s, 2.4, 2.75); fniss(&mut p, s, stund(s, 3.4, 4.6, 0.2));
                (HEMMA, fram_haller((f, p), BULLE_Y, upp, true), sak)
            }
            // filten far av: armen upp, jätteglad, och filten landar i handen
            (b'x', 3) => { if s < REV { return None; }
                let k = s - REV;
                let (f, mut p) = haller(min(star_fp(0., [0., -6. * (1. - e(k, 0.5, 0.9))], t), "jatteglad", 1.), 58. - 6. * e(k, FANG, FANG + 0.3), 1., tg.v);
                p.bas.strack += 0.06 * puls(k, 0., 0.5) - 0.03 * puls(k, FANG, FANG + 0.3); p.bas.lyft -= 30. * puls(k, 0., 0.45);
                if k < FANG { p.bas.hall[0] = 0.; }
                (HEMMA, (f, p), (k >= FANG).then_some(tg.tal)) }
            // ett bär rullar iväg: älgen ser efter det, följer det med blicken när det hoppar tillbaka över hornen, och fnissar
            (b'x', 4) => { let u = e(s, 2.45, 3.2);
                let (f, mut p) = haller(min(min(star_fp(mix(0.45, -0.2, u) * e(s, 0.1, 0.5), [mix(13., -9., u) * e(s, 0.1, 0.4), mix(7., -9., u) - 10. * puls(s, 2.45, 3.2)], t), "overraskad", stund(s, 0.15, 3.3, 0.15)), "jatteglad", e(s, 3.3, 3.6)), 50. - 8. * puls(s, 3.2, 3.55), 1., tg.v);      // handen sviktar när bäret landar
                fniss(&mut p, s, stund(s, 3.5, 4.5, 0.2));
                (HEMMA, (f, p), sak) }
            (b'd', _) => (HEMMA, haller(glad(1. - e(s, d - 0.5, d - 0.2)), 50. + 2.5 * (2. * PI * 0.9 * s).sin(), 1., tg.v), sak),
            // visar saken för B:et: tittar på saken, sedan upp på B:et, saken vickar i handen under pausen. Efter svaret: glad, eller tveksam (filten)
            (b'e', _) => { let (j, pausen) = (ja_s(i), stund(s, 1.4, ja_s(i) - 0.2, 0.3));
                let (f, mut p) = haller(bl(star_fp(-0.2, [-9., -6.], t), pa_b(), e(s, 0.9, 1.4)), 50. + 8. * e(s, 0.9, 1.4) + 4. * (2. * PI * 1.1 * s).sin() * pausen, 1., tg.v);
                p.sak_v = tg.v + 9. * (2. * PI * 1.1 * s).sin() * pausen;
                (HEMMA, min((f, p), if i == 3 { "skeptisk" } else { "jatteglad" }, e(s, j + 0.5, j + 0.8)), sak) }
            (b'f', 3) => (HEMMA, bas(haller(min(star_fp(0., [0., 0.], t), "skeptisk", 1.), 50., 1., tg.v), |f, p| R.skaka_huvud(f, p, s - 0.9, 1.7, 2.)), sak),
            (b'f', _) => (HEMMA, haller(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), 52., 1., tg.v), sak),
            // filten får stanna hemma: älgen ser på den, lite ledsen, kastar den över axeln, ser efter den och rycker på sig
            (b'g', 3) => { let h = 50. - 10. * e(s, 1.3, 1.7) + 44. * e(s, 1.72, 2.02);
                let efter = stund(s, SLAPP3, 3.0, 0.25);
                let (f, mut p) = haller(min(min(star_fp(mix(-0.2, 0.45, efter), [mix(-9., 13., efter), mix(-6., -10., efter)], t), "skeptisk", 1. - e(s, 0.25, 0.45)), "ledsen", stund(s, 0.3, 1.5, 0.2)), h, 1. - e(s, 2.3, 2.8), tg.v);
                p.bas.strack += -0.05 * puls(s, 1.3, 1.72) + 0.05 * puls(s, 1.72, 2.2) + 0.03 * puls(s, 3.1, 3.6); p.bas.luta += 5. * puls(s, 1.72, 2.4);
                let har = s < SLAPP3 - 1e-6;
                if !har { p.bas.hall[0] = 0.; }
                (HEMMA, min((f, p), "jatteglad", e(s, 3.2, 3.5)), har.then_some(tg.tal)) }
            // kastet: ett litet huk med armen lite ner, sedan sträcker älgen på sig och armen far upp, handen släpper mitt i svingen
            (b'g', _) => { let h = 52. - 14. * e(s, 0.0, 0.4) + 46. * e(s, 0.45, 0.7);
                let (f, mut p) = haller(star_fp(-0.35, [-12., -3. - 8. * e(s, 0.5, 0.8)], t), h, 1. - e(s, 0.95, 1.4), tg.v);
                p.bas.luta += 4. * puls(s, 0.05, 0.5) - 6. * puls(s, 0.45, 1.1); p.bas.strack += -0.05 * puls(s, 0.1, 0.5) + 0.05 * puls(s, 0.45, 0.9); p.bas.lyft -= 26. * puls(s, 0.5, 0.85);
                let har = s < SLAPP - 1e-6;
                if !har { p.bas.hall[0] = 0.; }
                (HEMMA, (f, p), har.then_some(tg.tal)) }
            (b'i', 2) => (HEMMA, mallig(s + 0.2), None),
            (b'i', 4) => (HEMMA, klurig(s + 0.1), None),
            (b'i', _) => { let (f, mut p) = gladhopp(s + 0.35); p.bas.lyft *= 0.6; (HEMMA, (f, p), None) }      // lägre: hornen når annars bildens överkant
            _ => (HEMMA, star_fp(0., [0., 0.], t), None),
        }
    } else {
        let pa_vaskan = |k: f64| star_fp(-0.5 * k, [-13. * k, 4. * k], t);
        let (x, fp) = match sl.id {
            "a1" => if s < 2.6 { springer(s, UTE_H, HEMMA, 2.6, 0.5, None, t) } else { (HEMMA, vinka(star_fp(0., [0., 0.], t), s - 2.9, stund(s, 2.9, 5.0, 0.3))) },
            "a2" => (HEMMA, min(pa_vaskan(e(s, 1.6, 2.1)), "jatteglad", stund(s, 0.4, 1.7, 0.3))),
            "a4" => (HEMMA, bas(min(pa_b(), "jatteglad", stund(s, 2.4, 5.0, 0.3)), |f, p| R.nicka(f, p, s - 2.8, 1.3, 2.))),
            // locket poppar upp igen: älgen blir förvånad, tar ett skutt, och när den landar slår locket igen
            "f2" => { let luft = kl(0., 1., (s - 3.05) / 0.7);
                let (f, mut p) = min(min(pa_vaskan(1.), "overraskad", stund(s, 2.25, 3.0, 0.12)), "jatteglad", e(s, 3.85, 4.1));
                p.bas.lyft -= 4. * 150. * luft * (1. - luft); p.bas.strack += -0.07 * puls(s, 2.75, 3.1) + 0.04 * puls(s, 3.05, 3.5) - 0.06 * puls(s, 3.72, 4.1);
                (HEMMA, (f, p)) }
            "f3" => if s < 0.8 { (HEMMA, star_fp(0.45, [12., 0.], t)) } else { (alg_f3(s), gang(s - 0.8, HEMMA, 2700., 3.6, 0.4, 0., 112.5, 1.).3) },
            "g1" => if s < 3.0 { (alg_g1(s), gang(s, -330., ALG_BORTA, 3.0, 0., 0.5, 112.5, 1.).3) }
                    else { let v = lin(s, &[(3.0, 0.), (3.4, 1.), (4.0, 1.), (4.5, -1.), (5.2, -1.)]); (ALG_BORTA, min(star_fp(0.45 * v, [12. * v, -2.], t), "jatteglad", stund(s, 3.3, 5.6, 0.3))) },
            "g2" => (ALG_BORTA, min(star_fp(0.4, [11., 1.], t), "klurig", stund(s, 0.5, 4.6, 0.4))),
            "g3" => (ALG_BORTA, min(star_fp(0.5, [13., 1.], t), "overraskad", stund(s, 0.9, 2.2, 0.2))),
            "g4" => (ALG_BORTA, min(star_fp(0.5, [13., 2.], t), "jatteglad", stund(s, 0.5, 5.4, 0.3))),
            "g5" => if s < 2.6 { let g = gang(s, ALG_BORTA, ALG_BANK, 2.6, 0.4, 0.5, 112.5, 1.); (g.0, g.3) } else { (ALG_BANK, min(sitter(s - 3.1, t), "jatteglad", stund(s, 4.2, 5.7, 0.3))) },
            "g6" => (ALG_BANK, { let (mut f, p) = sitter(9., t); f.titt = [-13., 3.]; (f, p) }),
            // bullen hoppar ur väskan och landar i handen framför magen
            "g7" => (ALG_BANK, { let (mut f, mut p) = sitter(9., t); f.titt = [-12., mix(3., -3., puls(s, 0.3, 1.2))];
                let k = e(s, 0.4, 1.0);      // armarna fram framför magen innan bullen landar mellan klövarna. Hel rot medan de är utanför kroppen, sedan den tonade
                if k > 0. && s < 1.2 { let b = &mut p.bas; b.hand = if k < 0.6 { 0. } else { 1. }; b.klapp = GREPP[1] * k; b.arm_y = mix(-20., BULLE_Y[0], k);
                    for i in 0..2 { b.fram[i] = 1.; b.armar[i] = mix(b.armar[i], GREPP[0] - f.armar[i], k); } }
                min((f, p), "jatteglad", e(s, 1.2, 1.5)) }),
            // en tugga: ansiktet och handen ur ata_del, på den sittande älgen
            "g8" => (ALG_BANK, { let ((f, a), (_, p)) = (ata_del(s, 0.), sitter(9., t));
                let (f, mut p) = fram_haller((f, p), BULLE_Y, a.sak_mun, true); p.sak_bett = 3. * a.sak_bett; p.bas.strack += a.bas.strack; (f, p) }),
            "h2" => (ALG_BANK, vinka(sitter(9., t), s - 0.5, stund(s, 0.5, 5.9, 0.4))),
            _ => (if ute(t) { ALG_BORTA } else { HEMMA }, star_fp(0., [0., 0.], t)),
        };
        // bullen i handen från att den landar (g7) till slutet
        let bulle = (t >= t0("g7") + 1.2).then_some(&BULLE);
        let fp = if bulle.is_some() && sl.id != "g8" { let (f, mut p) = fram_haller(fp, BULLE_Y, 0., sl.id == "g7"); p.sak_bett = if t > t0("g8") { 3. } else { 0. }; (f, p) } else { fp };
        (x, fp, bulle)
    };
    let (f, p) = fp;
    let p = Pose { bas: liv(&f, &p.bas, t), ..p };
    Some((x, (f, p), sak))
}
/// halmhatten: älgens plagg för picknicken, klippt ur en Flow-bild av älgen i hatten (bygg-hatt.py), så att den sitter runt huvudet
/// med hornen genom brättet och en skugga i pannan. I riggens ruta, följer huvudet (rutan är "hatt" i data/matt.json)
fn rita_algen<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Option<Svgr<'a>> {
    algen(t).map(|(x, (f, p), sak)| {
        let sak = sak.map_or(Sak::Ingen, Sak::Annan);
        let hatt = ctx.get_image("hatt.png").map(|im| svgr!(<image href={im.href()} x="191.5" y="116.5" width="640" height="291" />)).unwrap_or_else(Svgr::empty);
        svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)">
            <g transform={format!("translate(960 1000) scale({ES}) translate(-512 {})", -ella::FOTTER)}>{ella::rita_del(ctx, &f, &p, sak, ella::Del::Allt, hatt)}</g></g>)
    })
}

// ---- B:et: samma märke som i Kritans ABC (recept 3), fast i skärmens hörn. Kritan ritar det stort i början (a3), och det får helbild i h1 ----
const B_HORN: [f64; 2] = [195., 180.];                       // AHORN i abc/src/film.rs
const B_R: f64 = 105.;                                       // märkets radie i vila (AHS 210)
const B_BILD: f64 = 160.;                                    // bokstavsbilden (512 px) i märket: bokstaven 133 px hög
const BU: f64 = 0.78 * 512. / 660. * B_BILD / 512.;          // ett bokstavsmått i märkets px
const HUVUD: [f64; 4] = [-15., -150., 54., 68.];             // ansiktet i bokstavens mått: [x, y, ögonradie, halvt ögonavstånd] (abc-b-recept-3)
const KORT_B: [f64; 2] = [960., 570.];                       // B:et i helbild
const KORT_S: f64 = 2.3;
/// [växer 0–1, hopp i px, vickning i grader, blicken x, blicken y (−1–1), ansiktet 0–1, munnen 0–1]
fn b_ror(t: f64) -> [f64; 7] {
    let (mut svar, mut hopp, mut vick, mut mun) = (0., 0., 2. * (1.3 * t).sin(), 0f64);
    for &(tt, n, vaxer) in TONER.iter() {
        let s = t - tt;
        if !(-0.5..2.2).contains(&s) { continue; }
        mun = mun.max(puls(s, -0.04, 0.3));
        if n == 3 { vick += 13. * (2. * PI * 2.6 * s).sin() * stund(s, 0., 1.3, 0.25); } else { hopp += 34. * (puls(s, 0., 0.4) + 0.6 * puls(s, 0.45, 0.8)); }
        if vaxer { svar += stund(s, -0.25, 0.85, 0.25); }      // liten igen före klippet till närbilden
    }
    for &c in SMALL.iter() { hopp += 14. * puls(t - c, 0., 0.3); }
    for k in 0..5 { hopp += 16. * puls(t - t0("h1") - 2.2 - 1.2 * k as f64, 0., 0.35); }       // ett litet skutt för varje sak i helbilden
    // blicken följer älgen hemma, annars rakt fram. När älgen är borta och det är tyst (5b) ser B:et sig om
    let (sl, s) = slag_vid(t);
    if sl.id == "5b" { hopp += 12. * puls(s, 1.8, 2.1); }
    let bx = if sl.id == "5b" { 0.95 * (2. * PI * 0.42 * s).sin() / (1. - svar).max(0.01) } else if ute(t) { 0.5 } else { algen(t).map_or(0., |a| kl(-1., 1., (a.0 - 300.) / 900.)) } * (1. - svar);
    let a3 = t0("a3");
    [svar, hopp, vick, bx, 0.45 * bx.abs(), e(t, a3 + 5.3, a3 + 5.6), mun]
}
/// arkets underkant i bild (y), eller None när inget ark syns. Kommer uppifrån före kortets slag och dras upp i början av nästa
fn ark(t: f64) -> Option<f64> {
    [("a3", "a4"), ("h1", "h2")].into_iter().find_map(|(inn, ut)| { let (a, b) = (t0(inn), t0(ut));
        (t >= a - ARK_NER && t < b + ARK_UPP).then(|| mix(-60., ARK_NERE, e(t, a - ARK_NER, a) * (1. - e(t, b, b + ARK_UPP)))) })
}
/// var märket är: [x, y, skala]. None innan kritan har ritat det. Stort mitt på arket (a3, h1), annars i hörnet;
/// det flyger i en båge över klippet, medan arket dras upp eller ner bakom det
fn b_plats(t: f64, svar: f64) -> Option<[f64; 3]> {
    let (a3, a4, h1, h2) = (t0("a3"), t0("a4"), t0("h1"), t0("h2"));
    if t < a3 + 4.5 { return None; }
    let horn = [B_HORN[0] + 45. * svar, B_HORN[1] + 40. * svar, 1. + 0.45 * svar];
    let k = if t < h1 - 1. { 1. - e(t, a4 - 0.35, a4 + 0.6) } else { e(t, h1 - 0.3, h1 + 0.55) * (1. - e(t, h2 - 0.3, h2 + 0.6)) };
    let pop = e(t, a3 + 4.5, a3 + 4.75) * (1. + 0.12 * puls(t, a3 + 4.6, a3 + 5.0));
    Some([mix(horn[0], KORT_B[0], k), mix(horn[1], KORT_B[1], k) - 110. * (PI * k).sin(), mix(horn[2], KORT_S, k) * pop])
}
fn b_market<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let [svar, hopp, vick, bx, by, ans, mun] = b_ror(t);
    let Some([x, y, s]) = b_plats(t, svar) else { return Svgr::empty() };
    let y = y - hopp * s.min(1.6);
    let (r, hh, hx, hy) = (HUVUD[2] * BU * ans, HUVUD[3] * BU, HUVUD[0] * BU, HUVUD[1] * BU);
    let blundar = (t * 0.3125).fract() > 0.953;
    let bl = 1. - bx.hypot(by);
    let oga = |sida: f64| { let (ex, ey) = (hx + sida * hh + 0.22 * r * bx, hy + 0.22 * r * by);
        svgr!(<g><ellipse cx={ex + sida * 0.45 * r} cy={ey + 1.25 * r} rx={0.5 * r} ry={0.3 * r} fill="#FF8FA3" opacity="0.75" />
            <ellipse cx={ex} cy={ey} rx={r} ry={r * if blundar { 0.12 } else { 1. }} fill="#231A16" />
            <circle cx={ex - 0.32 * r * bl + 0.4 * r * bx} cy={ey - 0.35 * r * bl + 0.4 * r * by} r={0.4 * r} fill="#fff" opacity={if blundar { 0. } else { 1. }} /></g>) };
    // munnen: leendet, eller öppen med tunga när den säger sin ton (munnen() i abc/src/bild.rs)
    let (mx, my) = (hx, hy + 2.1 * r);
    let munnen = if mun <= 0.05 { svgr!(<path d={format!("M{} {y} Q{mx} {} {} {y}", mx - 0.95 * r, my + 0.82 * r, mx + 0.95 * r, y = my - 0.18 * r)} fill="none" stroke="#231A16" stroke-linecap="round" stroke-width={0.36 * r} />) }
        else { let (top, h) = (my - 0.3 * r, (0.35 + 1.25 * mun) * r);
            svgr!(<g><path d={format!("M{} {top} Q{mx} {} {} {top} Q{} {b} {mx} {b} Q{} {b} {} {top}Z", mx - 1.15 * r, top + 0.15 * r, mx + 1.15 * r, mx + r, mx - r, mx - 1.15 * r, b = top + h)} fill="#231A16" />
                <ellipse cx={mx} cy={top + 0.72 * h} rx={0.55 * r} ry={0.3 * r} fill="#FF7E8E" /></g>) };
    let ansikte = (r >= 0.5).then(|| svgr!(<g>{oga(-1.)}{oga(1.)}{munnen}</g>));
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({vick:.2}) scale({s:.4})")}>
        <circle cy="5" r={B_R + 3.} fill="#5A3714" opacity="0.07" /><circle cy="3" r={B_R + 1.} fill="#5A3714" opacity="0.10" />
        <circle r={B_R} fill="#FFFFFF" /><circle r={B_R - 5.} fill="#FAF7F1" />
        <circle r={B_R - 9.} fill="none" stroke="#A06E3C" stroke-opacity="0.14" stroke-width="1.6" />
        {ctx.get_image("bokstav-b.png").map(|im| svgr!(<image href={im.href()} x={-B_BILD / 2.} y={-B_BILD / 2.} width={B_BILD} height={B_BILD} />))}
        {ansikte}
    </g>)
}

// ---- ljudet ----
fn ljudlista() -> Vec<serde_json::Value> {
    let fx = |namn: &str, t: f64, vol: f64| json!({ "fil": format!("assets/ljud/effekter/{}/{namn}.m4a", namn.rsplit_once('-').unwrap().0), "t": t, "vol": vol });
    let mut l = vec![json!({ "fil": "assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a", "t": 0., "vol": 0.24, "langd": *LANGD, "loop": true, "fade": 2.0 })];
    // stegen: snabba när älgen springer, vartannat när den går
    let (mut t, mut n) = (0.1, 0);
    while t < *LANGD { if let (Some(a), Some(b)) = (algen(t - 0.05), algen(t + 0.05)) { let v = (b.0 - a.0).abs() / 0.1;
            if (500. ..4000.).contains(&v) || (v > 120. && v < 500. && n % 2 == 0) { l.push(fx(&format!("steg-{}", 1 + n % 4), t, if v > 500. { 0.55 } else { 0.4 })); } }
        n += 1; t += 0.2; }
    let at = |id: &str, s: f64| t0(id) + s;
    // öppningen: locket, kritan ritar B:et, märket flyger till hörnet
    l.extend([fx("lampa-klick-1", at("a2", 2.1), 0.8), fx("ding-1", at("a3", 4.6), 0.6), fx("pop-1", at("a3", 4.55), 0.5), fx("swoosh-1", at("a4", -0.3), 0.4)]);
    // arket: ner före bokstavskortet, upp efter det
    l.extend([fx("swoosh-4", at("a3", -ARK_NER), 0.3), fx("swoosh-4", at("h1", -ARK_NER), 0.3), fx("swoosh-1", at("h2", -0.25), 0.35)]);
    // ute: fågelkvitter från att älgen kommer fram
    l.push(json!({ "fil": "assets/ljud/effekter/fagelkvitter/fagelkvitter-2.m4a", "t": at("g1", 0.), "vol": 0.16, "langd": *LANGD - t0("g1"), "loop": true, "fadeIn": 1.5, "fade": 2.0 }));
    l.push(json!({ "fil": "assets/ljud/effekter/krita-ritar/krita-ritar-1.m4a", "t": at("a3", 0.9), "vol": 0.7, "langd": 2.9 }));
    for &(tt, n, _) in TONER.iter() { l.push(json!({ "fil": format!("assets/ljud/roster/alfabet/abc-b-recept-3/b-ljud-{n}.m4a"), "t": tt, "vol": 1.6 })); }
    // letandet utanför bild
    l.extend([fx("skrammel-1", at("1b", 0.25), 0.7), fx("klonk-1", at("1b", 0.95), 0.8), fx("swoosh-1", at("1b", 1.7), 0.45), fx("skrammel-2", at("1b", 3.2), 0.7), fx("badanka-pip-1", at("1b", 3.75), 0.7), fx("ooh-1", at("1b", 4.4), 0.6)]);
    l.extend([fx("skrammel-2", at("2b", 0.5), 0.7), fx("glas-klirr-1", at("2b", 1.3), 0.6), fx("nos-1", at("2b", 2.3), 0.7), fx("mmm-1", at("2b", 2.9), 0.6)]);
    l.extend([fx("skrammel-1", at("3b", 0.2), 0.7), fx("klonk-1", at("3b", 1.0), 0.9), fx("duns-2", at("3b", 1.15), 0.8), fx("skrammel-2", at("3b", 1.3), 0.7), fx("boing-1", at("3b", 1.5), 0.4)]);
    l.extend([fx("skrammel-1", at("4b", 0.3), 0.7), fx("plopp-1", at("4b", 1.2), 0.7), fx("rull-1", at("4b", 1.6), 0.6)]);
    l.extend([fx("bokblad-1", at("5b", 0.4), 0.8), fx("fniss-3", at("5b", 1.8), 0.6), fx("bokblad-1", at("5b", 2.4), 0.8)]);
    // slingorna: bromsen, kastet, dunsen i facket
    for i in [1, 2, 4] { l.extend([fx(&format!("skrrrrt-kort-{i}"), at(&format!("{i}c"), 1.2), 0.5), fx("pop-1", at(&format!("{i}c"), 1.75), 0.6)]); }
    for (k, i) in PACKAS.into_iter().enumerate() { l.extend([fx("swoosh-2", at(&format!("{i}g"), SLAPP), 0.5), fx(&format!("duns-{}", k + 1), landar(i), 0.9), fx(&format!("pling-{}", k + 1), landar(i) + 0.55, 0.4)]); }
    l.extend([fx("jippi-4", at("1f", 0.1), 0.6), fx("jippi-4", at("1i", 0.5), 0.6), fx("jippi-4", at("5i", 0.5), 0.6)]);
    // bullen: älgen luktar, gapar och fnissar
    l.extend([fx("nos-2", at("2x", 0.95), 0.8), fx("mmm-2", at("2x", 1.35), 0.6), fx("gasp-1", at("2x", 2.5), 0.5), fx("fniss-2", at("2x", 3.5), 0.7)]);
    // filten: klumpen hasar in, filten far av, och kastas bort
    let (c3, mut k) = (t0("3c"), 0);
    while (k as f64) * 0.45 < 3.5 { l.push(fx(&format!("steg-{}", 1 + k % 4), c3 + 0.2 + 0.45 * k as f64, 0.3)); k += 1; }
    l.push(json!({ "fil": "assets/ljud/effekter/prassel/prassel-tyg.mp3", "t": c3 + 0.2, "vol": 0.5, "langd": 3.5, "fade": 0.4 }));
    l.extend([fx("swoosh-3", at("3x", REV), 0.5), fx("pop-2", at("3x", REV + FANG), 0.6), fx("fniss-1", at("3x", REV + 0.9), 0.7), fx("swoosh-2", at("3g", SLAPP3), 0.5), fx("duns-3", at("3g", SLAPP3 + 1.0), 0.45)]);
    // blåbäret: ploppar loss, rullar, och hoppar tillbaka
    l.extend([fx("plopp-1", at("4c", 1.5), 0.7), fx("duns-4", at("4c", 2.4), 0.4), fx("rull-2", at("4c", 2.5), 0.6), fx("boing-2", at("4x", 2.45), 0.6), fx("pop-3", at("4x", 3.2), 0.6), fx("fniss-4", at("4x", 3.6), 0.6)]);
    // boken: älgen bläddrar, går in i väskan
    l.extend([fx("bokblad-1", at("5c", 1.6), 0.7), fx("duns-1", at("5c", 3.9), 0.9), fx("ooh-2", at("5c", 4.15), 0.6)]);
    // uppräkningen, locket, picknicken
    for k in 0..4 { l.push(fx(&format!("pop-{}", k + 1), pop(k), 0.7)); }
    l.extend([fx("lampa-klick-2", at("f2", 1.6), 0.9), fx("boing-3", at("f2", 2.2), 0.6), fx("duns-1", at("f2", 3.75), 0.8), fx("lampa-klick-1", at("f2", 3.82), 0.9), fx("jippi-4", at("g1", 3.4), 0.5)]);
    l.push(json!({ "fil": "assets/ljud/effekter/krita-ritar/krita-ritar-2.m4a", "t": at("g3", 0.9), "vol": 0.7, "langd": 4.7 }));
    l.extend([fx("ding-2", at("g4", 0.1), 0.6), fx("duns-2", at("g5", 3.25), 0.5), fx("lampa-klick-3", at("g6", 0.3), 0.7)]);
    for k in 0..3 { l.extend([fx(&format!("boing-{}", k + 1), pa_bank(k), 0.5), fx(&format!("duns-{}", k + 1), pa_bank(k) + 0.9, 0.5)]); }
    l.extend([fx("boing-4", at("g7", 0.3), 0.5), fx("pop-1", at("g7", 1.2), 0.5), fx("bett-saftigt-1", at("g8", 1.45), 0.8), fx("mmm-3", at("g8", 2.3), 0.6)]);
    for k in 0..5 { l.push(fx(&format!("pop-{}", 1 + k % 4), at("h1", 2.2 + 1.2 * k as f64), 0.7)); }
    // allt dubbelt så starkt: utan Malin låg förhandsvisningen på −34 LUFS. Vägs om mot rösten när den är inspelad
    for x in l.iter_mut() { x["vol"] = json!(x["vol"].as_f64().unwrap() * 2.); }
    l
}

pub struct Filmen { ljud: Vec<Ljud>, kritan: Kritan<'static> }
impl Filmen {
    pub fn new() -> Self {
        let mut kritan = Kritan::new();
        // B:et stort mitt i bilden (a3) och bänken (g3–g4)
        let a = t0("a3");
        kritan.teckning("b", "bokstav-b.png", &kritan_ritar::kontur(include_str!("../data/b-kontur.json")), Ruta { ox: 0., oy: 0., w: 512., h: 512., W: 512., H: 512. },
            |_| { let s = B_BILD * KORT_S / 512.; [s, 0., 0., s, KORT_B[0] - 256. * s, KORT_B[1] - 256. * s] },
            Tider { inn: [a + 0.2, a + 0.9], rit: [a + 0.9, a + 3.7], vanta: [a + 3.7, a + 4.9], ut: [a + 4.9, a + 5.7] }, [a + 3.8, a + 4.5], [470., -90.], "#1F5AA8");
        let (g, g4) = (t0("g3"), t0("g4"));
        kritan.teckning("bank", "bank.png", &kritan_ritar::kontur(include_str!("../data/bank-kontur.json")), Ruta { ox: 0., oy: 0., w: BANK[0], h: BANK[1], W: BANK[0], H: BANK[1] },
            |_| { let (z, s) = (UTE_KAM[2], UTE_KAM[2] * BS); [s, 0., 0., s, 960. + z * (BX - BANK[0] * BS / 2. - UTE_KAM[0]), 540. + z * (MARK - BANK[1] * BS - UTE_KAM[1])] },
            Tider { inn: [g + 0.2, g + 0.9], rit: [g + 0.9, g + 5.6], vanta: [g + 5.6, g4 + 0.9], ut: [g4 + 0.9, g4 + 1.7] }, [g4, g4 + 0.8], [-40., -330.], "#8A5A1E");
        Filmen { ljud: ljud::las(&serde_json::to_string(&ljudlista()).unwrap(), ROT), kritan }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "packa-b") }
}
impl Default for Filmen { fn default() -> Self { Self::new() } }

/// en bild med mitten i (x, y), bredden b, vriden v grader och skalad (sx, sy) runt mitten
#[allow(clippy::too_many_arguments)]
fn bild<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, [w, h]: [f64; 2], x: f64, y: f64, b: f64, v: f64, [sx, sy]: [f64; 2], op: f64) -> Svgr<'a> {
    let Some(im) = ctx.get_image(namn) else { return Svgr::empty() };
    let k = b / w;
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({:.4} {:.4}) translate({:.2} {:.2})", k * sx, k * sy, -w / 2., -h / 2.)} opacity={op}><image href={im.href()} width={w} height={h} /></g>)
}
fn sakbild<'a>(ctx: &FFramesContext<'a, '_>, tg: &Ting, x: f64, y: f64, b: f64, v: f64, sk: [f64; 2]) -> Svgr<'a> { bild(ctx, &format!("{}.png", tg.bild), tg.wh, x, y, b, v, sk, 1.) }
fn skugga<'a>(x: f64, y: f64, rx: f64, ry: f64, op: f64) -> Svgr<'a> { svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={SKUGGFARG} opacity={op} />) }
/// ordet under saken: första bokstaven i B:ets färg
fn ordet<'a>(ord: &'static str, x: f64, y: f64, k: f64) -> Svgr<'a> {
    if k <= 0. { return Svgr::empty(); }
    let forsta: String = ord.chars().take(1).collect();
    let resten: String = ord.chars().skip(1).collect();
    svgr!(<g opacity={k} transform={format!("translate(0 {:.1})", 10. * (1. - k))}>
        <text x={x} y={y} text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="60" fill={BRUN}><tspan fill={BLA}>{forsta}</tspan>{resten}</text>
    </g>)
}
/// väskan från sidan, i delar: (bakom det som ligger i den, framför). Stängd är den två bilder (lådan och locket utifrån).
/// Öppen är den tre: locket med fodret, lådan där man ser ner i öppningen, och framväggen som det som läggs i hamnar bakom.
/// Locket trycks ihop mot gångjärnet och fälls upp på andra sidan; lådan byts mjukt medan locket är som smalast
fn vaskan<'a>(ctx: &FFramesContext<'a, '_>, x: f64, skak: f64, lyft: f64, k: f64, glip: f64) -> (Svgr<'a>, Svgr<'a>) {
    let tr = format!("translate({:.2} {:.2}) rotate({skak:.2} 500 {V_FOT}) scale({VS})", x - 500. * VS, V_MARK - V_FOT * VS - lyft);
    let kring = |y: f64, sy: f64, b: Svgr<'a>| svgr!(<g transform={format!("translate(0 {y}) scale(1 {sy:.4}) translate(0 {})", -y)}>{b}</g>);
    let stangd = |namn: &str| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} width="1000" height="722" />));
    let oppen = |namn: &str, r: [f64; 4]| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} x={r[0]} y={r[1]} width={r[2]} height={r[3]} />));
    let ny = e(k, 0.25, 0.5);                 // hur mycket av den öppna lådan som syns
    let lock_in = (k > 0.5).then(|| oppen("vaska-oppen-lock.png", O_LOCK)).flatten().map(|l| kring(GANGJARN, mjuk((k - 0.5) * 2.).max(0.12), l));
    // glipan: locket vrids upp kring bakkanten, i glipan syns fodret och bananen
    let v = 5.5 * glip;
    let lock_ut = (k <= 0.5).then(|| stangd("vaska-lock-ut.png")).flatten().map(|l| svgr!(<g transform={format!("translate(0 {:.1}) rotate({:.2} 70 {SKARV})", (GANGJARN - SKARV) * ny, -v)}>{kring(SKARV, (1. - mjuk(k * 2.)).max(0.12), l)}</g>));
    let i_glipan = (glip > 0.).then(|| svgr!(<g>
        <path d={format!("M70 {SKARV} L935 {} L935 {:.1}Z", SKARV + 6., SKARV - 865. * v.to_radians().tan())} fill="#E2CDA2" />
        <clipPath id="glipa"><path d={format!("M70 {SKARV} L1200 {} L1200 {:.1}Z", SKARV + 8., SKARV - 1130. * v.to_radians().tan())} /></clipPath>
        <g clip-path="url(#glipa)">{bild(ctx, "banan.png", [420., 389.], 850., SKARV - 20. - 40. * glip, 300., -24., [1., 1.], 1.)}</g></g>));
    let lada = (ny > 0.).then(|| oppen("vaska-oppen-lada.png", O_LADA)).flatten();
    let (bak, fram) = if ny < 1. { (None, svgr!(<g>{stangd("vaska-bas.png")}<g opacity={ny}>{lada}</g></g>)) }
        else { (lada, svgr!(<g>{oppen("vaska-oppen-fram.png", O_FRAM)}</g>)) };
    (svgr!(<g>{skugga(x + 10., V_MARK + 4., 500. * VS * 0.9, 12., 0.13)}<g transform={tr.clone()}>{lock_in}{i_glipan}{bak}</g></g>), svgr!(<g transform={tr}>{fram}{lock_ut}</g>))
}
/// blåbäret som rullar iväg i slinga 4: [x, y, vinkel]. Det ploppar loss när älgen bromsar, far i en hög båge över hornen,
/// studsar och rullar åt höger, och hoppar sedan tillbaka över hornen till de andra
fn baret(t: f64) -> Option<[f64; 3]> {
    const VILA: [f64; 2] = [1800., MARK - 50.];
    let h = TING[3].hand;
    let (c, x) = (t - t0("4c") - 1.5, t - t0("4x"));
    if c < 0. || x >= 3.2 { return None; }
    Some(if c < 0.9 { let u = c / 0.9; [mix(h[0] + 30., 1700., u), mix(h[1] - 40., VILA[1], u) - 4. * 600. * u * (1. - u), 300. * u] }
        else if x < 2.45 { let u = e(c, 0.9, 2.1); [mix(1700., VILA[0], u), VILA[1] - 60. * puls(c, 0.9, 1.3) - 12. * puls(x, 1.75, 2.0) - 12. * puls(x, 2.05, 2.3), 300. + 420. * u] }
        else { let u = (x - 2.45) / 0.75; [mix(VILA[0], h[0] + 20., u), mix(VILA[1], h[1] - 30., u) - 4. * 560. * u * (1. - u), 720. - 360. * u] })
}

/// bilden uppifrån: väskan med fyra fack och siluetterna. Saken faller in uppifrån (stor → liten) och landar på sin siluett
fn uppifran<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let plats = |k: usize| [U0[0] + FACK[k][0] * US, U0[1] + FACK[k][1] * US - 34.];
    let mut lager: Vec<Svgr<'a>> = vec![];
    for (k, i) in PACKAS.into_iter().enumerate() {
        let tg = &TING[i - 1];
        let [x, y] = plats(k); let b = 250. * tg.wh[0] / tg.wh[0].max(1.1 * tg.wh[1]);      // höga saker (bullen) lite mindre, så att ordet får plats under
        let s = t - landar(i);
        // siluetten vickar när Malin frågar vad som fattas
        let fr = match k { 2 => t - t0("4q"), 3 => t - t0("5q"), _ => -9. };
        let vick = 7. * (2. * PI * 1.1 * fr).sin() * stund(fr, 0.8, if k == 2 { 6.4 } else { 4.4 }, 0.4);
        let andas = 1. + 0.03 * (2. * PI * 0.45 * t + k as f64).sin() + 0.05 * stund(fr, 0.8, 4.4, 0.4);
        lager.push(bild(ctx, &format!("{}-siluett.png", tg.bild), tg.wh, x, y, b, vick, [andas, andas], 0.5 * (1. - e(s, 0., 0.3))));
        if s > -0.7 {
            let u = kl(0., 1., (s + 0.7) / 0.7); let fall = 1. - u * u;                 // faller bort från oss: fortare och fortare
            let (duns, p) = (puls(s, 0., 0.32), puls(t - pop(k), 0., 0.5));
            let sk = 1. + 1.5 * fall + 0.16 * p;
            lager.push(skugga(x + 8., y + b * 0.36 + 30. * fall, b * 0.38 * (1. + 0.5 * fall), b * 0.09 * (1. + 0.5 * fall), 0.18 * (1. - 0.7 * fall)));
            lager.push(bild(ctx, &format!("{}.png", tg.bild), tg.wh, x + 380. * fall, y - 700. * fall - 12. * p, b, -28. * fall, [sk * (1. + 0.08 * duns), sk * (1. - 0.1 * duns)], 1.));      // in i bild uppifrån höger, där älgen står
            lager.push(ordet(tg.ord, x, y + b * tg.wh[1] / tg.wh[0] / 2. + 48., e(s, 0.45, 0.8)));
        }
    }
    svgr!(<g>
        {skugga(U0[0] + 600. * US + 14., U0[1] + 930. * US, 520. * US, 26., 0.10)}
        {bild(ctx, "vaska-uppifran.png", [1200., 971.], U0[0] + 600. * US, U0[1] + 485.5 * US, 1200. * US, 0., [1., 1.], 1.)}
        {lager}
    </g>)
}

/// hemma, från sidan: väskan i delar, älgen med saken i handen, saken i luften efter kastet, och det som flyger förbi när älgen letar
fn hemma<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let (sl, s) = slag_vid(t);
    let skak = 2.2 * SMALL.iter().map(|&c| (2. * PI * 9. * (t - c)).sin() * puls(t - c, 0., 0.4)).sum::<f64>();
    let rull = 3. * (2. * PI * 2.4 * t).sin().abs() * stund(t - t0("f3"), 0.9, 6., 0.3);
    let (vaska_bak, vaska_fram) = vaskan(ctx, vaska_x(t), skak, rull, lock(t), glip(t));
    let mut fram: Vec<Svgr<'a>> = vec![];
    let mut i_vaskan = Svgr::empty();
    let mut klump = Svgr::empty();
    if let Some((i, steg)) = slinga(sl.id) {
        let tg = &TING[i - 1];
        let b = tg.tal.w * tg.tal.skala * ES;
        match (steg, i) {
            // saken i luften: från handen i en båge mot väskans öppning, ett halvt varv. Först framför älgen, sedan ner bakom väskans framkant
            (b'g', 3) => { let u = (s - SLAPP3 + 1e-6) / 1.1;
                if (0. ..1.).contains(&u) { fram.push(sakbild(ctx, tg, mix(tg.slapp[0], 2500., u), mix(tg.slapp[1], 600., u) - 4. * 820. * u * (1. - u), b, tg.v + 220. * u, [1., 1.])); } }      // högt över hornen
            (b'g', _) => { let u = (s - SLAPP + 1e-6) / FLYG;
                if (0. ..1.).contains(&u) { let sak = sakbild(ctx, tg, mix(tg.slapp[0], VX + 30., u), mix(tg.slapp[1], V_MARK - (V_FOT - LAPP) * VS + 45., u) - 4. * 210. * u * (1. - u), b, tg.v - 170. * u, [1., 1.]);
                    if u < 0.5 { fram.push(sak); } else { i_vaskan = sak; } } }
            // det som flyger förbi på smällarna: en blå strumpa från höger (1), en rosa som hoppar upp till vänster (1), en rosa från höger (3)
            (b'b', 1) | (b'b', 3) => {
                let fs = (s - if i == 1 { 0.95 } else { 1.0 }) / 1.5;
                if (0. ..1.).contains(&fs) { fram.push(bild(ctx, if i == 1 { "strumpa.png" } else { "strumpa-rosa.png" }, if i == 1 { [291., 398.] } else { [290., 397.] }, mix(2060., -160., fs), 560. - 4. * 330. * fs * (1. - fs), 150., -300. * fs, [1., 1.], 1.)); }
                let fs = (s - 3.75) / 0.9;
                if i == 1 && (0. ..1.).contains(&fs) { fram.push(bild(ctx, "strumpa-rosa.png", [290., 397.], -90. + 4. * 190. * fs * (1. - fs), 760. - 4. * 300. * fs * (1. - fs), 140., 40. - 220. * fs, [1., 1.], 1.)); }
            }
            // den rutiga klumpen med horn hasar in från höger, står och vickar, och trycker ihop sig innan filten far av
            (b'c', 3) | (b'x', 3) => {
                const KL: [f64; 2] = [712., 847.];
                let (bb, hh) = (KL[0] * ES, KL[1] * ES);
                let klumpskugga = |x: f64| skugga(x, MARK + 4., 190., 13., 0.12);
                if steg == b'c' { let (x, gar) = (fard(s, UTE_H + 100., HEMMA, 3.6, 0., 0.5), 1. - e(s, 3.4, 3.7));
                    klump = svgr!(<g>{klumpskugga(x)}{bild(ctx, "filt-alg.png", KL, x, MARK - hh / 2. + 4. - 12. * gar * (2. * PI * 1.1 * s).sin().abs(), bb, 3.5 * gar * (2. * PI * 1.1 * s).sin(), [1., 1.], 1.)}</g>); }
                else if s < REV { let (ihop, v) = (0.12 * e(s, 2.0, REV - 0.03), 3. * (2. * PI * 1.8 * s).sin() * stund(s, 0.7, 1.9, 0.3));
                    klump = svgr!(<g transform={format!("translate({HEMMA} {MARK}) rotate({v:.2}) scale({:.4} {:.4}) translate({} {})", 1. + 0.5 * ihop, 1. - ihop, -HEMMA, -MARK)}>{klumpskugga(HEMMA)}{bild(ctx, "filt-alg.png", KL, HEMMA, MARK - hh / 2. + 4., bb, 0., [1., 1.], 1.)}</g>); }
                else if s < REV + FANG { let (u, q) = ((s - REV) / FANG, e(s, REV, REV + 0.3));      // filten far av: först stor som klumpen, sedan upp över hornen och ner i handen
                    fram.push(sakbild(ctx, tg, mix(HEMMA, tg.hand[0], u * u), mix(MARK - 400., tg.hand[1], u) - 4. * 250. * u * (1. - u), b, tg.v * u + 35. * (PI * u).sin(), [mix(1.7, 1., q), mix(3.3, 1., q)])); }
            }
            _ => {}
        }
    }
    if let Some([x, y, v]) = baret(t) { fram.push(skugga(x, MARK + 2., 40., 8., 0.12 * kl(0., 1., 1. - (MARK - 50. - y) / 300.))); fram.push(bild(ctx, "bar.png", [222., 222.], x, y, 104., v, [1., 1.], 1.)); }
    svgr!(<g>
        {vaska_bak}
        <clipPath id="ivaskan"><rect x="-3000" y="-3000" width="9000" height={3000. + V_MARK - (V_FOT - 668.) * VS} /></clipPath>
        <g clip-path="url(#ivaskan)">{i_vaskan}</g>
        {vaska_fram}
        {klump}
        {rita_algen(ctx, t)}
        {fram}
    </g>)
}

/// picknickens bakgrund, fast i världen: himlen (lite blåare uppåt), kullar långt bort till vänster och höger (inte bakom bänken,
/// där kritan ritar) och två moln som glider sakta åt höger, utanför hornen
fn ute_bak<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let dt = t - t0("g1");
    let moln = |namn: &str, wh: [f64; 2], x: f64, y: f64| bild(ctx, namn, wh, x, y, wh[0], 0., [1., 1.], 0.95);
    svgr!(<g>
        <rect x="-2000" y="-2000" width="6000" height="1800" fill="#BEE3EE" />
        <rect x="-2000" y="-201" width="6000" height={GOLVKANT + 201.} fill="url(#himmel)" />
        {(slag_vid(t).0.id != "g8").then(|| svgr!(<g>
            {moln("moln-liten.png", [300., 174.], 1240. + dt, 110. + 5. * (0.4 * t).sin())}
            {moln("moln-mellan.png", [420., 239.], 1960. + 1.5 * dt, -45. + 4. * (0.33 * t + 2.).sin())}</g>))}      // i luckan mellan kronan och hornen, och uppe i hörnet. Inte i närbilden: där hamnar de bakom B:et och i bildkanten
        <path d={format!("M-400 {g} V742 C-150 688 150 664 420 678 C700 692 860 760 1050 {g}Z M1830 {g} C1940 752 2090 716 2400 704 V{g}Z", g = GOLVKANT)} fill="#C6E6D3" />
        <rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill={GRAS} />
        <path d={format!("M-2000 {GOLVKANT} H4000")} stroke={GRASKANT} stroke-width="7" stroke-linecap="round" />
    </g>)
}
/// picknicken, från sidan: eken, blommorna, bänken när kritan har ritat den, väskan, sakerna som hoppar upp på bänken, älgen,
/// och tuvor närmast oss i bildens nederkant
fn picknick<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let pa = |namn: &str, wh: [f64; 2], x: f64, fot: f64, b: f64| bild(ctx, namn, wh, x, fot - b * wh[1] / wh[0] / 2., b, 0., [1., 1.], 1.);
    // det som växer vajar lite kring foten: v grader, f Hz
    let vajar = |b: Svgr<'a>, x: f64, fot: f64, v: f64, f: f64, fas: f64| svgr!(<g transform={format!("rotate({:.3} {x} {fot})", v * (2. * PI * f * t + fas).sin())}>{b}</g>);
    let g1 = t - t0("g1");
    let rull = 3. * (2. * PI * 2.4 * t).sin().abs() * stund(g1, -1., 3.0, 0.3);
    let (vx, k) = (vaska_x(t), lock(t));
    let (vaska_bak, vaska_fram) = vaskan(ctx, vx, 0., rull, k, 0.);
    let sits_y = MARK - (BANK[1] - SITS) * BS;
    let (mut saker, mut i_vaskan, mut fram): (Vec<Svgr<'a>>, Vec<Svgr<'a>>, Vec<Svgr<'a>>) = (vec![], vec![], vec![]);
    // sakerna hoppar upp ur väskan och ställer sig på bänken
    for (n, tg) in [&TING[0], &TING[3], &TING[4]].into_iter().enumerate() {
        let a = t - pa_bank(n); if a < 0. { continue; }
        let u = kl(0., 1., a / 0.9); let b = 165.; let h = b * tg.wh[1] / tg.wh[0];
        let mal = [PA_BANK[n], sits_y - h / 2. + 8.];
        let (x, y) = (mix(vx, mal[0], u), mix(MARK - 105., mal[1], u) - 4. * 330. * u * (1. - u));      // rakt upp ur väskan, högt över lockets kant
        let duns = puls(a, 0.9, 1.2);
        let sak = sakbild(ctx, tg, x, y, b, 0., [(0.85 + 0.15 * u) * (1. + 0.08 * duns), (0.85 + 0.15 * u) * (1. - 0.1 * duns)]);
        if u < 0.3 { i_vaskan.push(sak); } else { saker.push(sak); }
    }
    // bullen: ur väskan i en båge till älgens hand
    let a = (t - t0("g7") - 0.3) / 0.9;
    if (0. ..1.).contains(&a) { let b = BULLE.w * BULLE.skala * ES;
        let sak = sakbild(ctx, &TING[1], mix(vx, BULL_HAND[0], a), mix(MARK - 105., BULL_HAND[1], a) - 4. * 330. * a * (1. - a), b, 0., [0.9 + 0.1 * a; 2]);
        if a < 0.2 { i_vaskan.push(sak); } else { fram.push(sak); } }
    let bank = (t >= t0("g4") + 0.8).then(|| svgr!(<g>{skugga(BX, MARK + 5., BANK[0] * BS * 0.46, 11., 0.12)}{pa("bank.png", BANK, BX, MARK, BANK[0] * BS)}</g>));
    svgr!(<g>
        {skugga(EK_X + 20., GOLVKANT + 36., EK_B * 0.43, 30., 0.10)}
        {vajar(pa("ek.png", EK, EK_X, GOLVKANT + 30., EK_B), EK_X, GOLVKANT + 30., 0.45, 0.11, 0.)}
        {vajar(pa("blom-bla.png", [290., 325.], 900., GOLVKANT + 22., 150.), 900., GOLVKANT + 22., 1.3, 0.21, 1.)}
        {vajar(pa("blom-rosa.png", [420., 229.], 1965., GOLVKANT + 26., 250.), 1965., GOLVKANT + 26., 1.1, 0.19, 2.)}
        {bank}
        {vaska_bak}
        <clipPath id="ivaskan"><rect x="-3000" y="-3000" width="9000" height={3000. + V_MARK - (V_FOT - 668.) * VS} /></clipPath>
        <g clip-path="url(#ivaskan)">{i_vaskan}</g>
        {vaska_fram}
        {saker}
        {rita_algen(ctx, t)}
        {fram}
        {vajar(pa("tuva-bred.png", [460., 270.], 130., 1112., 460.), 130., 1112., 1.0, 0.17, 3.)}
        {vajar(pa("blom-gul.png", [330., 295.], 2010., 1104., 230.), 2010., 1104., 1.2, 0.2, 4.)}
        {vajar(pa("tuva-klover.png", [300., 302.], 1900., 1110., 250.), 1900., 1110., 0.9, 0.15, 5.)}
    </g>)
}

/// B:et i helbild (h1): sakerna poppar fram runt det, en i taget, med ordet under
fn kortet<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let s = t - t0("h1");
    if s < 0. { return Svgr::empty(); }
    const P: [[f64; 2]; 5] = [[390., 290.], [1530., 290.], [390., 690.], [1530., 690.], [960., 118.]];
    let mut lager: Vec<Svgr<'a>> = vec![];
    for (k, [x, y]) in P.into_iter().enumerate() {
        let a = s - 2.2 - 1.2 * k as f64; if a < 0. { continue; }
        let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5));
        let (namn, wh, b, ord) = if k < 4 { let tg = &TING[PACKAS[k] - 1]; (format!("{}.png", tg.bild), tg.wh, 290. * tg.wh[0] / tg.wh[0].max(tg.wh[1]), tg.ord) } else { ("bank.png".to_string(), BANK, 300., "bänk") };
        let dy = b * wh[1] / wh[0] / 2. + 55.;
        lager.push(bild(ctx, &namn, wh, x, y + 3. * (2. * PI * 0.4 * t + k as f64).sin(), b, 0., [sk, sk], 1.));
        lager.push(ordet(ord, x, y + dy, e(a, 0.3, 0.6)));
    }
    svgr!(<g>{lager}</g>)
}

/// krit-gnistor, i skärmens mått: när saken visas i närbild, när B:et säger ja och när saken landar i sitt fack
fn gnistor<'a>(t: f64) -> Svgr<'a> {
    let (sl, s) = slag_vid(t);
    let Some((i, steg)) = slinga(sl.id) else { return Svgr::empty() };
    match steg {
        b'd' => { let [x, y, z] = kamera(t); let h = TING[i - 1].hand;
            kritan_ritar::gnistor(900. + z * (h[0] - x), 540. + z * (h[1] - y) - 30., 310., s - 0.35, 3, 40.) }
        b'e' if i != 3 => kritan_ritar::gnistor(B_HORN[0] + 45., B_HORN[1] + 40., 190., s - ja_s(i) - 0.05, 3, 30.),
        b'h' => { let k = PACKAS.iter().position(|&p| p == i).unwrap();
            kritan_ritar::gnistor(U0[0] + FACK[k][0] * US, U0[1] + FACK[k][1] * US - 34., 185., t - landar(i) - 0.05, 3, 30.) }
        _ => Svgr::empty(),
    }
}

/// väggens tapet: svaga ljusa prickar i förband (Sanna 2026-12-25: "slight pattern bg to scene"). Fast i världen, så att den ligger still
/// i närbilderna. m är kamerans matris; bara prickarna som syns ritas, i en enda path, och bara på väggen (ovanför golvlinjen)
fn tapet<'a>(m: [f64; 6]) -> Svgr<'a> {
    const DX: f64 = 132.; const DY: f64 = 88.; const R: f64 = 9.; const Y0: f64 = GOLVKANT - 64.;
    let z = m[0];
    let (x0, x1, y0, y1) = (-m[4] / z, (1920. - m[4]) / z, -m[5] / z, (1080. - m[5]) / z);
    let j0 = (((Y0 - y1 - R) / DY).ceil() as i64).max(0);
    let mut d = String::new();
    for j in j0..=((Y0 - y0 + R) / DY).floor() as i64 {
        let (y, dx) = (Y0 - j as f64 * DY, if j.rem_euclid(2) == 1 { DX / 2. } else { 0. });
        for i in ((x0 - R - dx) / DX).ceil() as i64..=((x1 + R - dx) / DX).floor() as i64 {
            d += &format!("M{:.1} {y:.1}a{R} {R} 0 1 0 {} 0a{R} {R} 0 1 0 {} 0", i as f64 * DX + dx - R, 2. * R, -2. * R);
        }
    }
    svgr!(<path d={d} fill="#FFFFFF" opacity="0.42" />)
}

/// textremsan: Malins replik, tills rösten är inspelad
fn remsa<'a>(t: f64) -> Svgr<'a> {
    let (sl, s) = slag_vid(t);
    let Some(&(a, text)) = sl.text.iter().rev().find(|x| x.0 <= s) else { return Svgr::empty() };
    let d = 1.0 + 0.075 * text.chars().count() as f64;
    let k = e(s, a, a + 0.15) * (1. - e(s, a + d - 0.2, a + d));
    if k <= 0. { return Svgr::empty(); }
    let b = 80. + 23.5 * text.chars().count() as f64;
    svgr!(<g opacity={k}>
        <rect x={960. - b / 2.} y="984" width={b} height="72" rx="36" fill="#FFFFFF" opacity="0.9" />
        <text x="960" y="1035" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill={BRUN}>{text}</text>
    </g>)
}

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(*LANGD as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = (frame.seconds() as f64 * FPS as f64).round() / FPS as f64;
        let (sl, _) = slag_vid(t);
        let m = kam_m(t);
        let kam = format!("matrix({} 0 0 {} {:.2} {:.2})", m[0], m[3], m[4], m[5]);
        // bokstavskortet (a3, h1) ligger på arket, som också syns över slagen före och efter medan det dras ner och upp
        let varlden = match sl.vy { Uppifran => uppifran(ctx, t), Kort => Svgr::empty(), Sidan if ute(t) => picknick(ctx, t), Sidan => hemma(ctx, t) };
        // botten: rummet (vägg och ljusare golv) eller picknicken (himmel, kullar och gräs), fast i världen. Uppifrån bara golvet
        let botten = match sl.vy { Uppifran => svgr!(<rect width="1920" height="1080" fill={GOLV} />), Kort => svgr!(<rect width="1920" height="1080" fill={VAGG} />),
            Sidan if ute(t) => svgr!(<g transform={kam.clone()}>{ute_bak(ctx, t)}</g>),
            Sidan => svgr!(<g transform={kam.clone()}>
                <rect x="-2000" y="-2000" width="6000" height={2000. + GOLVKANT} fill={VAGG} />{tapet(m)}<rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill={GOLV} />
                <path d={format!("M-2000 {GOLVKANT} H4000")} stroke={LIST} stroke-width="7" stroke-linecap="round" /></g>) };
        let textur = |y: f64| ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} y={y} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />));
        // arket i tre lager: skuggan under kanten och papperet, dess textur (ytterst i bilden, som bottnens, så att den blandas likadant),
        // och den vita kanten med det som ligger på kortet
        let ark_y = ark(t);
        let vag = |y: f64| format!("M-20 {y:.2} q245 -10 490 0 t490 0 t490 0 t490 0");      // underkanten: lätt vågig, som klippt för hand
        let ark_bak = ark_y.map(|y| svgr!(<g><rect y={y} width="1920" height="54" fill="url(#arkskugga)" /><rect y="-200" width="1920" height={y + 200.} fill={VAGG} /></g>));
        let ark_textur = ark_y.and_then(|y| textur(y - 1920.));
        let ark_fram = ark_y.map(|y| svgr!(<g><path d={vag(y - 3.)} fill="none" stroke={VAGG} stroke-width="16" /><path d={vag(y + 1.)} fill="none" stroke="#FFFFFF" stroke-width="10" /><g transform={format!("translate(0 {:.2})", y - ARK_NERE)}>{kortet(ctx, t)}</g></g>));
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                <filter id="boil-a" filterUnits="userSpaceOnUse" x="-600" y="-300" width="3200" height="1700">
                    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={(t * 6.).floor() % 50. + 1.} />
                    <feDisplacementMap in="SourceGraphic" scale={2.5 / m[0]} />
                </filter>
                <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BEE3EE" /><stop offset="100%" stop-color="#E4F5EE" /></linearGradient>
                <linearGradient id="arkskugga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color={SKUGGFARG} stop-opacity="0.24" /><stop offset="100%" stop-color={SKUGGFARG} stop-opacity="0" /></linearGradient>
                <radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%"><stop offset="55%" stop-color={SKUGGFARG} stop-opacity="0" /><stop offset="100%" stop-color={SKUGGFARG} stop-opacity="0.12" /></radialGradient>
            </defs>
            {botten}
            {textur(0.)}
            <g transform={kam}>{varlden}</g>
            {ark_bak}{ark_textur}{ark_fram}
            {b_market(ctx, t)}
            {self.kritan.rita(ctx, t)}
            {gnistor(t)}
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {remsa(t)}
        </svg>)
    }
}
