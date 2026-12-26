//! 113 Borsta tänderna i två minuter: hela sångfilmen efter storyboard/storyboard.md (36 bilder, hårda klipp, sången från t = 0).
//!   cargo run --release -- render --draft -o <film.mp4>      (genom verktyg/rendera-plats.sh)
//!   cargo run --release -- frame 20s,45.6s -o <mapp>
//! Världen är en funktion av sångtiden t: var djuren står, ansiktet, posen och tänderna räknas ur t, och bilderna (BILDER) är bara
//! kameror med hårda klipp. Tre uppställningar: rummet (helbilden, Sannas val 2026-12-24), nära (djuret ensamt bakom handfatet, som
//! provbild 10 och 31) och de tre ansiktena på rad. Slagen är mätta i sången (T0, SLAG); varje sjungen rad börjar på en etta.
//! Samma film har två uppsättningar djur: 113 (djuren.rs: lejonet, zebran, alligatorn) och 116 på bondgården (djuren_bondgard.rs, med
//! `--features bondgard --bin borsta116`: åsnan, hunden, hästen). Här står rollerna: 0 borstar uppe, 1 nere, 2 har den långa raden;
//! kommentarerna nämner 113:s djur. Allt som hör till figuren själv ligger i de filerna.
//! Rummet är 031:s badrum med ljus och skuggor i kod, allt i scenens px (1920 × 1080). Djuren är 430 px höga i plattan.
use crate::{borsta, djuren::*};
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video, svgr};
use kritan::{bild::kritiris, ljud::{self, Ljud}, rigg::{Ansikte, Pose, Rigg, StegTal, kl, liv, mix, mjuk, vink}, v2::{self, delar}};
use serde_json::json;
use std::{f64::consts::PI, sync::LazyLock};

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
/// 116 på bondgården (featuren `bondgard`): det som skiljer i rollernas logik, resten står i djuren-filerna. 113 är orörd.
const GARD: bool = cfg!(feature = "bondgard");
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;

/// Alla tider i den här filen är tider i 113:s sång (scentid). KARTA i djuren-filen lägger dem på filmens egen sång, bit för bit:
/// [sången från, till, scenen från, till]. 113 har en enda bit; 116:s sång har kortare intro och ett längre slut.
/// sångens tid → scenens
fn scentid(t: f64) -> f64 { let [a, b, c, d] = KARTA[KARTA.iter().rposition(|k| k[0] <= t + 1e-6).unwrap_or(0)]; c + (t - a) * ((d - c) / (b - a)) }
/// scenens tid → sångens, None om filmen hoppar över den
fn sangtid(t: f64) -> Option<f64> { KARTA.iter().find(|k| k[2] <= t && t < k[3]).map(|&[a, b, c, d]| a + (t - c) * ((b - a) / (d - c))) }
/// första slaget och slagets längd, mätta i sang.m4a 2026-12-24 (96,06 slag/min; basens anslag 1,45 … 117,03 s)
const T0: f64 = 0.215;
const SLAG: f64 = 0.6246;
/// slag sedan ettan i rad n (rad 0 = "Nu ska vi borsta tänderna" efter tre takters intro, sedan en rad var åttonde slag)
fn rad(t: f64, n: f64) -> f64 { (t - T0) / SLAG - 12. - 8. * n }

const MARK: f64 = 907.;                   // fötternas linje, 84 % ner
const KROPP: f64 = 430.;                  // kroppshöjden vid zoom 1
/// handfatets skala (bilden är 802 × 775, foten y 769, läppens ovansida y 177), dess plats i rummet och läppens höjd där
const HF: f64 = 0.28;
const HANDFAT: [f64; 2] = [702., 852.];
const LAPP: f64 = HANDFAT[1] - (769. - 177.) * HF;
/// muggen på läppen (78 px bred, 79 hög), den nya tuben bredvid (tandkramen-v2, Sanna 2026-12-24: "better toothpaste tube"; bilden
/// 418 × 903, i rummet 56 × 122, korken = bildens rader från 780, halsen mitt i x 209) och borstens skala när den är lös
const MUGG: [f64; 2] = [606., LAPP - 79.];
const TUB: [f64; 2] = [694., LAPP - 903. * TUB_S];
const TUB_S: f64 = 0.135;
/// introts kamera: muggen med borstarna och tuben. Skåpet och tavlan sitter ovanför bilden (syns: y 362–754). Först titeln och
/// borstarna som dansar; tuben lyfter när titeln har åkt ut (2,7 s).
const INTRO: [f64; 3] = [2.75, 680., 558.];
/// Närbilden i introt (Sanna 2026-12-25: "closeup of tube and toothpaste pressed out"): från slag 6 står kameran tätt på borsthuvudet
/// och tubens mynning, och tandkrämen kläms ut längs borsten på slag 8 (pluppet). På slag 10 klipper bilden till rummet, där en stor
/// tub på väggen klämmer ut samma randiga tandkräm till rutschkanan.
const KRAM_T: [f64; 2] = [3.96, 6.46];
const KRAM: [f64; 3] = [12., 578., 566.];
/// Jättetuben (samma bild som tuben på handfatet, fem gånger större; Sanna 2026-12-25: "that it comes from a massive tube"):
/// mynningens plats, lutningen (mynningen snett ner åt höger) och skalan. Den är så stor att den inte får plats i bild: den glider in
/// uppifrån längs sin egen axel (STOR_T, in och ut) och den veckade änden är kvar ovanför bildkanten.
const STOR: [f64; 2] = [1200., 385.];
const STOR_V: f64 = -38.;
const STOR_S: f64 = 0.7;
const STOR_T: [f64; 3] = [6.46, 16.9, 0.45];
/// strängen kläms ut (början, längd)
const KANA_UT: [f64; 2] = [6.9, 0.7];
const BORST_S: f64 = 0.15;
/// en färg per djur på tandborsten (Sanna 2026-12-25: "diffrent color for each animal tooth brush"): lejonets turkos, zebrans korall,
/// alligatorns gul. Samma bild i tre färger (`rekvisita/tandborsten.md`).
const BORSTBILD: [&str; 3] = ["tandborsten.png", "tandborsten-korall.png", "tandborsten-gul.png"];

static RIGG: LazyLock<[Rigg; 3]> = LazyLock::new(|| [0, 1, 2].map(rigg));
fn skala(i: usize) -> f64 { KROPP / (RIGG[i].fotter - DJUR[i].topp) }
/// en punkt i figurens ruta → rummet, när figuren står på x
fn ut(i: usize, x: f64, p: [f64; 2]) -> [f64; 2] { [x + (p[0] - 512.) * skala(i), MARK - (RIGG[i].fotter - p[1]) * skala(i)] }
/// den gapande munnens mitt och halva bredd i rummet, när figuren står på x
fn gapet(i: usize, x: f64) -> ([f64; 2], f64) {
    let (cx, m) = mun(i, &RIGG[i].uttryck("gapar"));
    (ut(i, x, [cx, m[3]]), m[0] * skala(i))
}

#[derive(Clone, Copy, PartialEq)]
enum Ut { Handfat, Kram, Hel, Ansikte(usize), Mun(usize), Tand(usize), Tre, Runt }
use Ut::*;
/// bilderna i storyboardens ordning: när den börjar (sångtid) och utsnittet
const BILDER: [(f64, Ut); 38] = [
    (0., Handfat), (KRAM_T[0], Kram), (KRAM_T[1], Hel), (12.5, Hel),
    (17.5, Ansikte(0)), (22.5, Mun(0)), (27.5, Ansikte(0)), (32.5, Tand(0)), (37.5, Mun(0)), (42.6, Ansikte(0)),
    (47.5, Hel), (52.5, Mun(1)), (57.6, Ansikte(1)), (62.5, Tand(1)), (67.4, Mun(1)), (72.4, Ansikte(1)),
    (77.4, Hel), (82.3, Ansikte(2)), (87.2, Mun(2)), (92.4, Tand(2)), (97.4, Ansikte(2)), (102.4, Ansikte(2)),
    (107.3, Hel), (112.2, Runt), (117.2, Ansikte(0)), (122.4, Tand(1)), (127.4, Ansikte(2)), (132.3, Hel), (137.2, Hel),
    (142.2, Tre), (148.5, Ansikte(0)), (151., Ansikte(1)), (153.5, Ansikte(2)), (156., Tre), (158.5, Hel), (161., Hel), (163., Hel),
    (SIST[0], Tre),
];
fn utsnitt(t: f64) -> Ut { BILDER[BILDER.iter().rposition(|b| b.0 <= t + 1e-6).unwrap_or(0)].1 }
/// de egna rundorna börjar (lejonet, zebran, alligatorn), alla tre tillsammans, borstarna i muggen, slutet
const RUNDA: [f64; 4] = [17.5, 47.5, 77.4, 107.3];
const MUGGEN: f64 = 137.2;
const SLUT: f64 = 142.2;
/// glansstjärnan på "munnen ler" i varje runda (tandraden uppe i bild får en vit tand samtidigt) och glanssvepet på "ren och vit"
const GLANS: [f64; 4] = [45.5, 75.5, 105.4, 135.4];
const SVEP: [f64; 4] = [35.6, 65.5, 95.5, 125.5];
/// "dom" i de tre första "Där är dom!" (stjärnan), ett slag efter klippet
const DOM: [f64; 3] = [149.5, 152., 154.5];
/// Bara i 116: ett tittut till, alla tre på en gång, för där sjungs "Där är dom! Där är dom!" först efter ett långt mellanspel.
/// Bilden börjar, de tar bort tassarna på första "dom", ett litet hopp på andra. (Scentider efter 113:s slut.)
const SIST: [f64; 3] = [170.106, 173.78, 174.87];
/// borstarna landar i muggen (lejonet, zebran, alligatorn): bågens längd och sista biten ner i muggen
const KLINK: [f64; 3] = [138., 139.2, 140.4];
const FLYG: [f64; 3] = [0.9, 0.95, 1.15];
const NER: f64 = 0.18;
/// helbildens kamera: 15 % närmare än plattan (Sanna 2026-12-24: "characters could be a bit larger"), golvet kvar i nederkant.
/// Syns: x 120–1790, y 141–1080. Lejonets vänstra tass 195 och handduken 1762 har luft till kanterna.
const HEL: [f64; 3] = [1.15, 955., 1080. - 540. / 1.15];
/// stjärnan från leendet till tandraden uppe i bild: startar så här långt efter glansen och är framme efter FRAMME
const STJ: [f64; 2] = [0.35, 1.05];


/// mjukt mellan nycklarna (tid, värde)
fn ny(k: &[(f64, f64)], u: f64) -> f64 {
    if u <= k[0].0 { return k[0].1; }
    for w in k.windows(2) { if u < w[1].0 { return mix(w[0].1, w[1].1, mjuk((u - w[0].0) / (w[1].0 - w[0].0))); } }
    k[k.len() - 1].1
}
/// 0 → 1 → 0: upp vid a, ner vid b, r s i kanterna
fn stund(t: f64, a: f64, b: f64, r: f64) -> f64 { mjuk((t - a) / r) * (1. - mjuk((t - b + r) / r)) }

// ---------- djuren ----------

/// stängd glad mun, blicken i riggens px
fn stangd(i: usize, titt: [f64; 2]) -> Ansikte {
    let r = &RIGG[i];
    let mut f = r.blanda(&r.neutral(), &r.uttryck("glad"), 0.7);
    f.titt = titt;
    f
}
/// tandleendet med vita tänder och glansstjärnan gl 0–1
fn flin(i: usize, gl: f64) -> Ansikte { borsta::leende(&RIGG[i], DJUR[i].n, 1., gl) }
/// Borstarmen. Riggens pose "borstar" flyttar hela armen rakt ner med borsten, så att armens tonade rot hamnar löst på magen eller
/// nedanför kroppen när borsten sänks. Här sitter roten på kroppens sida: armens vinkel räknas från ett fäste till tassen.
/// Armens tal står i djuren.rs (LED, ARM_V, ARM_L, FASTE); här borstens längd från greppet till huvudet och dess lutning (delar.rs, BORSTE.lut).
const BORST_L: f64 = 164.5;
const LUT: f64 = -20.;
/// fästet när tassen håller borsten: på kroppens sida, snett under leden
fn faste(i: usize) -> [f64; 2] { [LED[i][0] + FASTE[i][0], LED[i][1] + FASTE[i][1]] }
fn rikt(v: f64) -> [f64; 2] { [v.to_radians().cos(), v.to_radians().sin()] }
/// posen "borstar" med tassen (greppet) i g i figurens ruta, armen i riktningen vinkel (grader) och borsten vriden bv grader (medurs)
/// kring tassen från riggens lutning. y = borstY (vilken tandrad), mer = resten av borstens tal.
fn tass(i: usize, f: &Ansikte, vinkel: f64, g: [f64; 2], y: f64, bv: f64, mer: &[(&str, serde_json::Value)]) -> Pose {
    let (r, (cx, m), a) = (&RIGG[i], borst_mun(i, f), rikt(LUT));
    let bas = delar::borst_mal(&borsta::hall(r, 0., y, &[]), cx, m)[1];
    // med stängd mun (bredd 0) kan riggen inte flytta borsten i sidled: då står den mitt för munnen
    let mut p = borsta::hall(r, if m[0] > 1. { (g[0] + BORST_L * a[0] - cx) / m[0] } else { 0. }, y, mer);
    let v = p.ovrigt.get("borstV").and_then(|v| v.as_f64()).unwrap_or(0.);
    p.ovrigt.insert("borstNer".into(), json!(g[1] + BORST_L * a[1] - bas));
    p.ovrigt.insert("borstV".into(), json!(v + bv));
    p.armar[0] = vinkel - ARM_V[i] - f.armar[0];
    p.hand = 0.;   // hela armen framför kroppen (lejonets pose har annars bara handen)
    p
}
/// tassens plats i vilan: rakt under borstens plats i sidled, en armlängd från fästet (tassen framför magen)
fn vila_g(i: usize, f: &Ansikte) -> [f64; 2] {
    let (s, (cx, _)) = (faste(i), mun(i, f));
    let dx = cx - BORST_L * rikt(LUT)[0] - s[0];
    [s[0] + dx, s[1] + (ARM_L[i].powi(2) - dx * dx).max(0.).sqrt()]
}
/// armens riktning när tassen är i g: från fästet till tassen
fn vinkel(s: [f64; 2], g: [f64; 2]) -> f64 { (g[1] - s[1]).atan2(g[0] - s[0]).to_degrees() }
/// Armens riktning vid munnen. Nära fästet säger riktningen dit ingenting: gnugget flyttade tassen ett par px fram och tillbaka förbi
/// det, och armen slog om 135° (Sanna 2026-12-25, 0:41: "arm twiches oddly"). Där tar NARA över: djurets egen riktning [x, y] i px
/// och avståndet där den har tonat ut.
fn vinkel_uppe(i: usize, g: [f64; 2]) -> f64 {
    let (s, [nx, ny, r]) = (faste(i), NARA[i]);
    let k = 1. - mjuk((g[0] - s[0]).hypot(g[1] - s[1]) / r);
    let v = vinkel(s, [g[0] + k * nx, g[1] + k * ny]);
    if v > 135. { v - 360. } else { v }   // åt vänster räknas som uppåt och över, så att vägen från vilan (ca 50) aldrig går runt
}
/// borstens vridning i vilan: huvudet snett ner över magen
const VILA_BV: f64 = 30.;
/// posen med borsten: upp 0 = vilan … 1 = borsthuvudet i (x, y) över munnen
fn hall(i: usize, f: &Ansikte, x: f64, y: f64, upp: f64, mer: &[(&str, serde_json::Value)]) -> Pose {
    let ((cx, m), a, g0) = (mun(i, f), rikt(LUT), vila_g(i, f));
    let bm = delar::borst_mal(&borsta::hall(&RIGG[i], x, y, &[]), cx, m);
    let g1 = [bm[0] - BORST_L * a[0], bm[1] - BORST_L * a[1]];
    // vägen upp går nära fästet: blanda de två vinklarna, räkna dem inte ur tassens plats
    let mut p = tass(i, f, mix(vinkel(faste(i), g0), vinkel_uppe(i, g1), upp), [mix(g0[0], g1[0], upp), mix(g0[1], g1[1], upp)], y, VILA_BV * (1. - upp), mer);
    p.hand = HAND[i];
    p
}
/// kastet (bild 46): armen svingar från vilan ner, ut åt sidan och upp (sv 0–1), borsten reser sig; i toppen släpper tassen
fn kast(i: usize, f: &Ansikte, sv: f64) -> Pose {
    let (s, g0) = (faste(i), vila_g(i, f));
    let va = mix(vinkel(s, g0), KAST_V[i], sv);
    let v = rikt(va);
    tass(i, f, va, [s[0] + ARM_L[i] * v[0], s[1] + ARM_L[i] * v[1]], 1., mix(VILA_BV, KAST_BV[i], sv), &[])
}
/// borsthuvudets plats i figurens ruta och borstens riktning (grader), som riggen ritar dem
fn huvud(i: usize, f: &Ansikte, p: &Pose) -> ([f64; 2], f64) {
    let ((cx, m), a) = (borst_mun(i, f), rikt(LUT));
    let bm = delar::borst_mal(p, cx, m);
    let v = LUT + p.ovrigt.get("borstV").and_then(|v| v.as_f64()).unwrap_or(0.);
    ([bm[0] - BORST_L * a[0] + BORST_L * rikt(v)[0], bm[1] - BORST_L * a[1] + BORST_L * rikt(v)[1]], v)
}

/// Borstens bana i djurets egen runda, u = slag sedan rundans första etta: [x, y, uppe vid munnen 0–1, gapet 0–1, glada ögon, leendet].
/// Rad för rad (8 slag var): gapar och borsten kommer upp · gnuggar sin rad i takt (alligatorn åker längs hela raden) · hit och dit ·
/// sin rad blir vit, en tand per slag (alligatorn två) · den andra raden · borsten sänks och munnen ler, stjärnan på ekot.
fn bana(i: usize, u: f64) -> [f64; 6] {
    let z = if i == 1 { 1. } else { -1. };   // zebran börjar nere, de andra uppe
    let glid = |u0: f64| { let g = kl(0., 1., (u - u0) / 4.); 0.7 * g + 0.3 * mjuk(g) };
    let (upp, gap) = match i {
        0 => (ny(&[(4.6, 0.), (5.6, 1.)], u), ny(&[(1.5, 0.), (2.3, 1.)], u)),
        1 => (1., 1.),   // klippet går till zebran som redan borstar
        _ => (ny(&[(4.5, 0.), (5.3, 1.)], u), ny(&[(2.6, 0.), (3.4, 1.)], u)),
    };
    let kant = borsta::tand_x(DJUR[i].n)[DJUR[i].n - 1];   // yttersta tandens mitt: där slutar varje drag, på en tand
    let ut = if i == 2 { LANG_UT } else { 0.8 };
    let hit: &[(f64, f64)] = if i == 2 { &[(16., 0.85), (18.4, -ut), (20.9, ut), (23.9, -kant), (24.4, -kant)] }   // tre lugna drag (ca 1,5 s var); det sista stannar på yttersta tanden vid klippet (slag 24)
        else { &[(16., 0.75), (17.6, 0.3), (19., -ut), (20., ut), (21., -ut), (22., ut), (23., 0.3), (24.4, -kant)] };
    let x = if u < 16. {
        if i == 2 { -0.85 + 1.7 * { let g = kl(0., 1., (u - 8.) / 5.); 0.8 * g + 0.2 * mjuk(g) } }
        else { ny(&[(if i == 0 { 5.6 } else { 0. }, if i == 0 { 0. } else { 0.5 }), (8., 0.75)], u) * (PI * u).cos() }
    } else if u < 24.45 { ny(hit, u) }
    else if u < 32.95 { (-0.85 + 1.7 * glid(24.45)).clamp(-kant, kant) }
    else { (0.85 - 1.7 * glid(32.95)).clamp(-kant, kant) };
    let y = if u < 28.5 { match i { 0 => z * ny(&[(5.6, 0.), (6.4, 1.)], u), 1 => ny(&[(2.5, -1.), (3.3, 1.)], u), _ => z } } 
        // sin rad är klar: borsten åker ner under läppen ett tag, så att den vita raden syns när glansen sveper, och sedan till den andra raden
        else { ny(&[(28.5, z), (29.3, NERE), (30.9, NERE), (31.8, -z)], u) };
    let blund = match i { 0 => stund(u, 16., 24.2, 0.16), 2 => stund(u, 8.2, 16., 0.16), _ => 0. }.max(ny(&[(40.45, 0.), (40.61, 1.)], u));
    [x, y, upp * (1. - ny(&[(40., 0.), (41., 1.)], u)), gap, blund, ny(&[(41., 0.), (42., 1.)], u)]
}
/// borsten under läppen när raden är vit (borstY: 1 = nedre raden)
const NERE: f64 = 2.2;
/// när varje tand sväller till: på halvslaget ungefär ett slag efter att den blev vit, när borsten har lämnat den och den syns
fn popp_vid(i: usize) -> Vec<f64> { vit_vid(i).iter().map(|u| (2. * (u + 0.95)).round() / 2.).collect() }

/// Tänderna i den egna rundan (övre raden först, 0 matt … 1 vit): gnuggandet gör dem lite renare där borsten varit (0,9 s över tanden
/// ger 0,45), "tand för tand" gör den egna raden vit när borsten glider förbi och "lite mer" den andra raden.
fn tander(i: usize, u: f64) -> Vec<f64> {
    let (n, z) = (DJUR[i].n, if i == 1 { 1. } else { -1. });
    let tx = borsta::tand_x(n);
    let mut tid = vec![0.; 2 * n];
    let mut a = 0.;
    while a < u.min(24.4) {
        let [x, y, upp, ..] = bana(i, a);
        if upp > 0.9 { for (j, v) in tid.iter_mut().enumerate() {
            if y * (if j < n { -1. } else { 1. }) > -0.3 && (x - tx[j % n]).abs() < 1.02 / n as f64 { *v += 0.05 * SLAG; }
        } }
        a += 0.05;
    }
    let glid = |u0: f64| { let g = kl(0., 1., (u - u0) / 4.); 0.7 * g + 0.3 * mjuk(g) };
    let (x3, x4) = (-0.85 + 1.7 * glid(24.45), 0.85 - 1.7 * glid(32.95));
    (0..2 * n).map(|j| {
        let egen = (j < n) == (z < 0.);
        let vit = if egen { mjuk((x3 - tx[j % n]) / 0.16 + 0.5) } else { mjuk((tx[j % n] - x4) / 0.16 + 0.5) };
        mix(0.45 * kl(0., 1., tid[j] / 0.9), 1., vit)
    }).collect()
}

/// ansiktet och posen ur banan: gapet med tänderna, leendet le med stjärnan gl, borsten i (x, y) eller sänkt
/// v = dansens styrka (0–1): tyngden landar på slaget, huvudet och öronen följer efter i fas och ögonen följer borsten
fn borstar(i: usize, [x, y, upp, gap, blund, le]: [f64; 6], ta: Vec<f64>, gl: f64, skum: f64, u: f64, t: f64, v: f64) -> (Ansikte, Pose) {
    let r = &RIGG[i];
    let v = v * if matches!(utsnitt(t), Tand(_)) { 0.4 } else { 1. };   // i närbilden på tänderna bara en liten gung
    let sk = 0.3 * v * (PI * (u - 0.18)).cos();   // huvudet efter kroppen; munnen flyttar sig SKAK_MUN · sk och borsten följer med
    let gn = (4. * PI * u).sin();   // två små gnugg per slag
    let mut f = r.blanda(&stangd(i, [0., 0.]), &borsta::gap(r, ta.clone(), [9. * x * upp, 1. + 2.5 * y * upp], blund), gap);
    if le > 0. { f = r.blanda(&f, &flin(i, 0.), le); }
    f.ovrigt.insert("tander".into(), json!(ta));
    f.ovrigt.insert("glimt".into(), json!(gl));
    f.ovrigt.insert("tandGlans".into(), json!(1.));
    // skumskägget på "lite mer" (radens slag 32–40, i den egna rundan och i runda 4): växer fram till ekot och är borta när munnen ler
    // (116: de första kloten kommer ihop på 0,3 s, annars är skägget först en lös prick under munnen)
    f.ovrigt.insert("skagg".into(), json!(ny(if GARD { &[(32.6, 0.), (33.1, 0.35), (37., 1.), (40.2, 1.), (41., 0.)] } else { &[(32.6, 0.), (37., 1.), (40.2, 1.), (41., 0.)] }, u)));
    f.glad = [blund; 2];   // ögonen byter mellan öppna och glada bågar på 0,1 s (0,16 slag), aldrig i takt med munnens långsamma blandning
    let mut p = hall(i, &f, x + 0.04 * gn + if f.mun[0] > 1. { SKAK_MUN * sk * upp / mun(i, &f).1[0] } else { 0. }, y, upp, &[("borstV", json!(1.5 * gn * upp)), ("skum", json!(skum * upp)), ("bubblor", json!({ "k": upp * kl(0., 1., skum / 0.5), "t": t }))]);
    p.skak = [sk, 0.3 * v * (PI * (u - 0.3)).cos()];
    p.luta += 1.8 * v * (PI * u).cos();
    p.strack -= 0.006 * v * (2. * PI * u).cos();   // sjunker lite på slaget
    let ora = 3. * v * (PI * (u - 0.32)).cos();
    p.oron = [p.oron[0] + ora, p.oron[1] - ora];
    (f, p)
}
/// så långt flyttar sig munnen (px i figurens ruta) när huvudet skakas 1: 24 px åt sidan och 3° kring en punkt 110 px ovanför munnen
const SKAK_MUN: f64 = 18.;
/// en punkt på figuren i rummet (räknad när den står rak på x) dit den hamnar när figuren lutar, sträcker sig och vrider huvudet
fn med(i: usize, x: f64, f: &Ansikte, p: &Pose, q: [f64; 2]) -> [f64; 2] {
    let (s, c) = (f.luta + p.luta + 2. * p.rikt).to_radians().sin_cos();
    let (dx, dy) = (q[0] - x + (SKAK_MUN * p.skak[0] + 36. * p.rikt) * skala(i), (q[1] - MARK) * (f.strack + p.strack));
    [x + c * dx - s * dy, MARK + s * dx + c * dy]
}
/// den egna rundan
fn egen(i: usize, u: f64, t: f64) -> (Ansikte, Pose) {
    let b = bana(i, u);
    let (mut f, mut p) = borstar(i, b, tander(i, u), kl(0., 1., (t - GLANS[i]) / 0.7), if i == 1 { 0.6 } else { ny(&[(6., 0.), (9., 0.6)], u) }, u, t, b[2].max(0.6));
    // lutar sig lite mot borsten: på "hit och dit" och när den glider längs raderna. Zebrans öron vickar i takt
    p.luta += b[2] * b[0] * (1.5 * stund(u, 17., 24., 1.) + 0.8 * stund(u, 24., 41., 1.));
    // varje tand sväller till i takt när den har blivit vit
    f.ovrigt.insert("tandPop".into(), json!(popp_vid(i).iter().map(|uj| 0.24 * pop_kurva((u - uj) * SLAG)).collect::<Vec<_>>()));
    if i == 1 { let v = 6. * (PI * u).cos() * stund(u, 16., 24., 1.); p.oron = [p.oron[0] + v, p.oron[1] - v]; }
    f.luta += 2. * b[5];
    (f, p)
}
/// en tands svällning, s = sekunder sedan den blev vit: upp på 0,1 s, mjukt ner på 0,35 s
fn pop_kurva(s: f64) -> f64 { mjuk((s + 0.05) / 0.1) * (1. - mjuk((s - 0.05) / 0.35)) }
/// runda 4: tänderna är redan vita och glänser till en i taget, två per slag, på "ren och vit" (radens slag 24–32)
fn glans4(n: usize) -> Vec<f64> { (0..2 * n).map(|j| 25. + 4. * (if j < n { j } else { 3 * n - 1 - j } as f64) / n as f64 * if n > 4 { 0.5 } else { 0.75 }).collect() }
/// runda 4, alla tre i takt: tandleende, börjar borsta på "igång", små cirklar (ett varv per slag), sänker borstarna och ler
fn alla(i: usize, u: f64, t: f64) -> (Ansikte, Pose) {
    let k = ny(&[(7., 0.), (8.5, 1.)], u);   // gnugg → cirklar
    let mitt = if i == 2 { 0.55 * (PI * u / 4.).sin() * k } else { 0. };   // alligatorn går längs den långa raden
    let x = mitt + mix(0.4 * (PI * u).cos(), 0.3 * (2. * PI * u).cos(), k);
    let gap = ny(&[(2.2, 0.), (3., 1.)], u);
    let b = [x, 0.6 * (2. * PI * u).sin() * k, ny(&[(2.2, 0.), (3.2, 1.), (40., 1.), (41., 0.)], u), 1., (1. - ny(&[(2.2, 0.), (2.36, 1.)], u)).max(ny(&[(40.45, 0.), (40.61, 1.)], u)), (1. - gap).max(ny(&[(41., 0.), (42., 1.)], u))];
    let (mut f, mut p) = borstar(i, b, vec![1.; 2 * DJUR[i].n], kl(0., 1., (t - GLANS[3] - 0.35 * i as f64) / 0.7), ny(&[(3., 0.), (6., 0.6)], u), u, t, b[2] * ny(&[(3., 0.), (5., 1.)], u));
    f.ovrigt.insert("tandPop".into(), json!(glans4(DJUR[i].n).iter().map(|uj| 0.16 * pop_kurva((u - uj) * SLAG)).collect::<Vec<_>>()));
    p.luta += 0.8 * b[2] * mitt;   // alligatorn lutar sig med borsten
    (f, p)
}
/// borstarna i muggen: tassen lyfter borsten lite och släpper den (scenen ritar den sedan), blicken följer med; munnen stängs före frågan
fn mugg(i: usize, t: f64) -> (Ansikte, Pose) {
    let (r, slapp) = (&RIGG[i], KLINK[i] - NER - FLYG[i]);
    let mot = (0..3).map(|j| 7. * (HANDFAT[0] - DJUR[i].x).signum() * stund(t, KLINK[j] - NER - FLYG[j], KLINK[j] + 0.25, 0.25)).fold(0., |a: f64, b| if b.abs() > a.abs() { b } else { a });
    // tandleendet med öppna ögon som följer borsten som flyger; munnen stängs 2:21
    let mut f = flin(i, 0.);
    f.titt = [mot, -1.5 * mot.abs() / 7.];
    let mut f = r.blanda(&f, &stangd(i, [0., 0.]), mjuk((t - 141.) / 0.4));
    f.glad = [1. - mjuk((t - 136.65) / 0.1); 2];   // ögonen öppnas på 0,1 s före första kastet och är sedan öppna
    f.ovrigt.insert("tander".into(), json!(vec![1.; 2 * DJUR[i].n]));
    // armen svingar ut och upp och släpper borsten i svingens topp (scenen ritar den sedan). Sedan går den tomma armen ner till vilan:
    // samma arm bakom kroppen (fram 0,5 visar riggens arm bakom och gömmer borsten), fästet och vinkeln till riggens egen vila.
    let (sving, ner) = (0.5, 0.6);
    let p = if t < slapp { kast(i, &f, mjuk((t - slapp + sving) / sving)) } else if t < slapp + ner {
        let (k, s0) = (mjuk((t - slapp) / ner), faste(i));
        let (s, va) = ([mix(s0[0], LED[i][0], k), mix(s0[1], LED[i][1], k)], mix(KAST_V[i], ARM_V[i], k));
        let v = rikt(va);
        let mut p = tass(i, &f, va, [s[0] + ARM_L[i] * v[0], s[1] + ARM_L[i] * v[1]], 1., 0., &[]);
        p.fram[0] = 0.5;
        p
    } else { r.pose0() };
    (f, p)
}
/// slutet: "Var är tänderna?" med stängda munnar, sex "Där är dom!", hoppet och vinkningen
/// Tittut med tassarna (Sanna 2026-12-25): på "Var är tänderna?" lägger de tassarna för munnen, och på sitt eget "dom" tar var och en
/// bort dem. Tassarna ligger platt bredvid varandra under nosen, aldrig korsade (granskningen 25/12: korsade såg de ut som en mustasch
/// och en sur mun). Riggens armar göms bakom kroppen och scenen ritar samma låsta armbilder framför, med en mjuk skugga under så att
/// zebrans vita armar syns mot den vita kroppen. Talen per djur: TASS, ARMBILD och LED_R i djuren.rs.
/// hur långt tassarna är uppe vid munnen (0–1): från "Var" (zebran först, de andra strax efter) till strax före det egna "dom"
fn gomd(i: usize, t: f64) -> f64 {
    let (a, dom) = if t < SIST[0] { (142.5, DOM[i]) } else { (SIST[0] + 0.3, SIST[1]) };
    mjuk((t - a - 0.12 * (i as f64 - 1.).abs()) / 0.45) * (1. - mjuk((t - dom + 0.5) / 0.3))
}
/// riggens armar bakom kroppen medan scenens armar ligger framför
fn tittut(i: usize, k: f64) -> Pose { let mut p = RIGG[i].pose0(); if k > FRAMFOR { p.klapp = 200.; } p }
const FRAMFOR: f64 = 0.1;
/// armarna framför munnen i figurens ruta, i samma vridning som figuren
fn tassar<'a>(ctx: C<'_, 'a, '_>, i: usize, f: &Ansikte, p: &Pose, t: f64) -> S<'a> {
    let k = if (142. ..156.).contains(&t) || t >= SIST[0] { gomd(i, t) } else { 0. };
    if k <= FRAMFOR { return Svgr::empty(); }
    let ([dx, y, v1, l], fot, cx) = (TASS[i], RIGG[i].fotter, mun(i, &RIGG[i].neutral()).0 + 36. * p.rikt);
    let arm = |j: usize| -> S<'a> {
        let (led, sg) = (if j == 0 { LED[i] } else { LED_R[i] }, if j == 0 { 1. } else { -1. });
        // räknat för vänster arm; höger speglas i vridningen och i sidled
        let v = mix(ARM_V[i], v1, k);
        let slut = [cx - sg * (dx + l * rikt(v1)[0]), y - l * rikt(v1)[1]];
        let s = [mix(led[0], slut[0], k * k), mix(led[1], slut[1], k)];   // in mot mitten sist, så att tassarna aldrig korsas på vägen
        ctx.get_image(ARMBILD[i][j]).map_or(Svgr::empty(), |im| svgr!(<g filter="url(#armskugga)"><image href={im.href()} width="1024" height="1024"
            transform={format!("translate({:.2} {:.2}) rotate({:.2} {} {})", s[0] - led[0], s[1] - led[1], sg * (v - ARM_V[i]), led[0], led[1])} /></g>))
    };
    svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({:.3} 512 {fot})", p.x, p.lyft, f.luta + p.luta + 2. * p.rikt)}>{arm(0)}{arm(1)}</g>)
}
fn slut(i: usize, t: f64) -> (Ansikte, Pose) {
    let r = &RIGG[i];
    let sida = i as f64 - 1.;
    let mut p = if t < 156. || t >= SIST[0] { tittut(i, gomd(i, t)) } else { r.pose0() };
    if t < 148.5 {   // lutar huvudet lite, tittar på varandra ca 2:26 och tillbaka
        // tittar lugnt på varandra: de yttre in mot zebran, zebran först åt vänster och sedan åt höger, och tillbaka på tittaren före frågan
        let (titt, at) = (stund(t, 145.3, 147.9, 0.45), if i == 1 { 1. - 2. * mjuk((t - 146.35) / 0.5) } else { sida });
        let mut f = stangd(i, [-13. * at * titt, 0.]);
        p.rikt = -0.4 * at * titt;
        f.luta += [3., -2., -3.][i] * mjuk((t - 142.6) / 0.8) * (1. - 0.6 * titt) + 1.2 * (PI * rad(t, 0.) / 2. + i as f64).sin();
        f.armar = [0.; 2];   // på rad: armarna intill kroppen
        return (f, p);
    }
    if t >= SIST[0] {   // samma tittut, alla på en gång: tittar på varandra bakom tassarna och sedan på tittaren
        let (titt, at) = (stund(t, 171.1, 173.1, 0.45), if i == 1 { 1. - 2. * mjuk((t - 171.9) / 0.5) } else { sida });
        let (k, h) = (mjuk((t - SIST[1] + 0.5) / 0.3), (PI * kl(0., 1., (t - SIST[2] + 0.2) / 0.45)).sin());
        let mut f = r.blanda(&stangd(i, [-13. * at * titt, 0.]), &flin(i, kl(0., 1., (t - if t < SIST[2] { SIST[1] } else { SIST[2] }) / 0.7)), k);
        p.rikt = -0.4 * at * titt;
        p.lyft -= 22. * h;
        f.luta += 1.5 * (PI * rad(t, 0.) / 2.).sin();
        if k > 0. { f.armar = [0.; 2]; }
        return (f, p);
    }
    if t < 158.5 {
        let d = if t < 156. { DOM[i] } else { 0. };
        // munnen är stängd bakom tassarna och öppnas till tandleendet när de tas bort
        let mut f = r.blanda(&stangd(i, [0., 0.]), &flin(i, kl(0., 1., (t - d) / 0.7)), mjuk((t - d + 0.5) / 0.3));
        f.luta += 1.5 * (2. * PI * (t - T0) / (4. * SLAG)).sin();
        if t >= 156. { f.armar = [0.; 2]; }   // på rad: armarna intill kroppen
        return (f, p);
    }
    if t < 163. {   // bubbelstudsen: armarna upp medan de står på bubblan, en liten huk i varje landning
        let (uppe, huk) = (mjuk((t - 158.9) / 0.6) * (1. - mjuk((t - 162.) / 0.3)), STUDS.iter().map(|h| h[1]).chain([162.]).map(|b| (PI * kl(0., 1., (t - b) / 0.35)).sin()).sum::<f64>());
        p = r.blanda_pose(&p, &r.pa(&p, "hurra"), 0.7 * uppe);
        p.lyft = -studs(i, t).2 / skala(i);
        p.strack -= 0.05 * huk; p.bred += 0.04 * huk;
        return (flin(i, if t < 162. { 1. } else { 0. }), p);
    }
    let mut f = r.uttryck("glad");
    f.titt = [0., 0.];
    vinka(i, &f, &p, t - 163.1, 2.7, true)
}
/// Bubbelstudsen i slutet (Sanna 2026-12-24: "jump on bubbles"), bild 51e–51f: en stor bubbla växer upp under var och en (158,7–159,5),
/// de studsar två mjuka hopp på den och landar på slagen (160,37 och 161,0). I det tredje hoppets topp spricker bubblorna (POFF) och
/// de landar på golvet på "dom" (162,0). Fötterna står 14 px ner i bubblans topp och bubblan trycks ihop under dem: inget går igenom något.
const BUBBLA_R: f64 = 95.;
/// hoppen på bubblan: (lämnar den, landar på den)
const STUDS: [[f64; 2]; 2] = [[159.92, 160.37], [160.55, 161.]];
const UPP: f64 = 161.45;
const POFF: f64 = 161.75;
/// bubblan under djur i vid t: radien, hoptryckningen (0 = rund) och hur högt djurets fötter är över golvet (rummets px)
fn studs(i: usize, t: f64) -> (f64, f64, f64) {
    let hogst = 2. * BUBBLA_R - 32. + 50.;
    if t >= POFF { let q = kl(0., 1., (t - POFF) / (162. - POFF)); return (0., 0., hogst * (1. - q * q)); }
    let r = BUBBLA_R * mjuk((t - 158.7 - 0.1 * i as f64) / 0.8);
    let avlastad = |a: f64, b: f64| mjuk((t - a + 0.12) / 0.12) * (1. - mjuk((t - b) / 0.12));   // bubblan fjädrar ut strax före hoppet
    let s = 0.11 * (1. - STUDS.iter().map(|h| avlastad(h[0], h[1])).sum::<f64>() - mjuk((t - UPP + 0.12) / 0.12))
        + 0.08 * STUDS.iter().map(|h| (PI * kl(0., 1., (t - h[1]) / 0.35)).sin()).sum::<f64>();
    let hopp = STUDS.iter().map(|h| { let q = kl(0., 1., (t - h[0]) / (h[1] - h[0])); 4. * 42. * q * (1. - q) }).sum::<f64>();
    let sist = 50. * (1. - (1. - kl(0., 1., (t - UPP) / (POFF - UPP))).powi(2));
    (r, s, (2. * r * (1. - s) - 32.).max(0.) + hopp + sist)
}
/// andelen 0–1 av en sträcka som gås mellan tiderna a och b: 0,45 s mjuk start och inbromsning, jämn fart däremellan
fn fard(t: f64, a: f64, b: f64) -> f64 {
    let (d, r) = (b - a, 0.45);
    let (u, v) = (kl(0., d, t - a), 1. / (d - r));
    if u < r { v * u * u / (2. * r) } else if u < d - r { v * (u - r / 2.) } else { 1. - v * (d - u).powi(2) / (2. * r) }
}
/// ett steg är så här långt i rummet: stegens fas följer sträckan (som 112:s gång), så att fötterna inte glider
const STEG: f64 = 100.;
/// Tandkrämsrutschkanan i öppningen (Sanna 2026-12-24: "scenes where they go down toothpaste slide"): en randig sträng tandkräm som
/// den stora tuben på väggen klämmer ut (2026-12-25: det ska synas att det är tandkräm). Den börjar inne i tubens mynning, går snett
/// ner över den tomma väggen och planar ut längs väggen, bakom platsen där de går. Mittlinjen är en kubisk kurva och djuren åker på
/// ovansidan. Den slutar bakom alligatorns plats: de hoppar av framåt och går framför den, ingen går igenom den.
/// Den går fri från zebrans plats (1010) och från tandraden och handduken uppe till höger.
const KANA: [[f64; 2]; 4] = [[1242., 439.], [1334., 557.], [1420., 805.], [1580., 805.]];
const KANA_T: f64 = 84.;
/// mittlinjens längd (räknad ur KANA)
const KANA_L: f64 = 518.;
/// punkten på kanans ovansida vid u (0 uppe, 1 där den slutar) och lutningen där (grader, 0 = vågrätt)
fn kana(u: f64) -> ([f64; 2], f64) {
    let a = 1. - u;
    let b = |j: usize, k: [f64; 4]| (0..4).map(|n| k[n] * KANA[n][j]).sum::<f64>();
    let (p, d) = ([a * a * a, 3. * a * a * u, 3. * a * u * u, u * u * u], [-3. * a * a, 3. * a * a - 6. * a * u, 6. * a * u - 3. * u * u, 3. * u * u]);
    let (dx, dy) = (b(0, d), b(1, d));
    ([b(0, p) + dy / dx.hypot(dy) * KANA_T / 2., b(1, p) - dx / dx.hypot(dy) * KANA_T / 2.], dy.atan2(dx).to_degrees())
}
/// när de åker: (ploppar ut ur tuben, står på golvet, är på sin plats). Lejonet först (på radens etta), det har längst att gå; nästa
/// åker när den före har gått undan.
const AKER: [[f64; 3]; 3] = [[7.71, 9.31, 13.7], [10.83, 12.43, 14.1], [13.65, 15.25, 15.5]];
/// tuben suger in kanan igen när alla har åkt
const KANA_BORT: [f64; 2] = [15.75, 16.7];
/// ur tuben: djuret kommer ut litet ur mynningen och växer till full storlek på kanans första bit (1 = full storlek)
fn pop(i: usize, t: f64) -> f64 { mix(0.15, 1., mjuk((t - AKER[i][0]) / 0.8)) }
/// Öppningen: en i taget ploppar ut ur tuben och åker ner för kanan med armarna i luften (1,3 s), hoppar av i en liten båge och går i lugn takt till sin
/// plats (högst ca 240 px/s; stegen följer sträckan, 100 px per steg). Alla vinkar på ekot.
fn in_(i: usize, t: f64) -> (Ansikte, Pose, f64) {
    let (r, [t0, t1, t2], golv) = (&RIGG[i], AKER[i], DJUR[2].x);
    let (f, p, x) = if t < t1 {
        let (c, v) = kana({ let q = kl(0., 1., (t - t0) / 1.3); 0.05 + 0.95 * (0.45 * q * q + 0.55 * mjuk(q)) });   // börjar i mynningen
        let av = mjuk((t - t0 - 1.3) / (t1 - t0 - 1.3));   // av kanan: reser sig och landar på golvet framför den
        let mut p = r.blanda_pose(&r.pa(&r.pa(&r.pose0(), "sitter"), "hurra"), &r.pose0(), av);
        p.lyft = mix((c[1] - MARK) / skala(i) + SITS[i], 0., av) - 55. * (PI * av).sin();
        p.luta -= 0.2 * v * (1. - av);   // lutar sig bakåt i backen
        p.rikt = 0.6 * (1. - av);
        (r.uttryck("jatteglad"), p, mix(c[0], golv, av))
    } else {
        let d = DJUR[i].x - golv;
        let (k, fart) = (fard(t, t1, t2), (fard(t + 0.02, t1, t2) - fard(t - 0.02, t1, t2)) / 0.04 * d);
        let amp = kl(0., 1., fart.abs() / 120.);
        let (mut f, p) = r.steg(d.abs() * k / STEG * 0.4167, amp, 0.6 * fart.signum() * amp, 0., &StegTal { luta: 3., boj: false });
        if amp < 0.05 { let k = 1. - mjuk((t - 15.3) / 0.3); f.titt = [5. * k, -3. * k]; }   // på plats: tittar på nästa som åker, sedan på tittaren
        (f, p, golv + d * k)
    };
    let (f, p) = vinka(i, &f, &p, t - 15.6, 1.8, false);
    (f, p, x)
}
/// riggens vinkning med djurets egen höjd (VINK)
fn vinka(i: usize, f: &Ansikte, p: &Pose, tl: f64, d: f64, stor: bool) -> (Ansikte, Pose) {
    let (f, mut q) = vink(f, p, tl, d, stor);
    q.armar[0] = mix(p.armar[0], q.armar[0], VINK[i]);
    (f, q)
}
/// djuret i vid tiden t: ansiktet, posen och var det står i rummet
fn lage(i: usize, t: f64) -> (Ansikte, Pose, f64) {
    let r = &RIGG[i];
    let (f, p, x) = if t < RUNDA[0] { in_(i, t) } else {
        let titta = |mot: usize| [6. * (DJUR[mot].x - DJUR[i].x).signum(), 0.];   // blicken mot den som borstar
        // De som väntar lever (Sanna 2026-12-25): tyngden på slaget och huvudet och öronen efter i fas, som dansen i runda 4, och
        // en egen liten reaktion på den som borstar i varje helbild (ekot i raden): glada ögon och borsten lite upp, eller mjuka klappar.
        let u0 = rad(t, 0.);
        let vag = |f: &mut Ansikte, mut p: Pose| { p.luta += 2. * (PI * u0).cos(); f.luta -= 1.4 * (PI * (u0 - 0.15)).cos();
            let o = 3. * (PI * (u0 - 0.3)).cos(); p.oron = [p.oron[0] + o, p.oron[1] - o]; p };
        let glad = [stund(t, 50.3, 51.7, 0.15), stund(t, 80.4, 81.8, 0.15)][if t < RUNDA[2] { 0 } else { 1 }];   // "Nere sen!", "En lång rad!"
        let (f, p) = if t < RUNDA[i] {
                let mut f = stangd(i, titta(if t < RUNDA[1] { 0 } else { 1 }));
                // alligatorn klappar mjukt i takt när zebran börjar (händerna möts på slagen 49,56, 50,18 och 50,81)
                // (hästens bruna armar syns inte mot kroppen, bara hovarna över mulen: den svajar som de andra, med glada ögon på ekot)
                if GARD && i == 2 { f.glad = [glad; 2]; }
                let mut p = if !GARD && i == 2 && (48.31..52.06).contains(&t) { let mut k = r.klappa((t - 48.31) * 0.5 / SLAG); k.gnista = 0.; k } else { r.pose0() };
                p = vag(&mut f, p);
                (f, p)
            }
            else if t < RUNDA[i + 1] { egen(i, rad(t, 2. + 6. * i as f64), t) }
            else if t < RUNDA[3] {   // väntar med borsten i tassen; zebran gör stora ögon när alligatorn gapar
                let mut f = stangd(i, titta(if t < RUNDA[2] { 1 } else { 2 }));
                if i == 1 { f = r.blanda(&f, &{ let mut g = r.uttryck("forvanad"); g.titt = f.titt; g }, stund(rad(t, 14.), 2.8, 7., 0.6)); }
                if i == 0 { f.glad = [glad; 2]; }   // lejonet: glada ögon och borsten lite upp på ekot
                let p = hall(i, &f, 0., 1., 0.04 + 0.03 * (PI * u0).cos() + if i == 0 { 0.2 * glad } else { 0. }, &[]);
                let p = vag(&mut f, p);
                (f, p)
            }
            else if t < MUGGEN - 0.7 { alla(i, rad(t, 20.), t) }   // sista 0,7 s står de som i mugg(): lejonets kast börjar före klippet
            else if t < SLUT { mugg(i, t) }
            else { slut(i, t) };
        (f, p, DJUR[i].x)
    };
    let mut f = f;
    // åsnans leende är bredare än tassarna: i tittut drar det ihop sig bakom dem
    if GARD && i == 0 { let k = gomd(i, t); f.le = mix(f.le, 0.5, k); f.le_bred = mix(f.le_bred, 0.5, k); }
    // ögonen byter mellan öppna och glada bågar i en ruta: halvvägs i en blandning syns båda på en gång som en brun fläck
    f.glad = f.glad.map(|g| if g > 0.5 { 1. } else { 0. });
    // blinkningen: rena ögon (öppna eller slutna, inga halva ögonlock, som ser stränga ut); glada bågar och kawaii-ögon blinkar inte
    let f = if f.glad[0] > 0.5 || f.kawaii > 0.5 { f } else { r.rena_ogon(&f, t) };
    let (f, p) = r.vila(&f, &p, t);
    let mut p = liv(&f, &p, t);
    p.svans += SVANS[i];
    p.ovrigt.insert("borstBild".into(), json!(BORSTBILD[i]));
    (f, p, x)
}

// ---------- ritningen ----------

/// en sak ur media/ med vit kant, övre vänstra hörnet i (x, y), z = kamerans zoom; inne ritar bilden (hela, klippt eller med något på)
fn sak_med<'a>(ctx: C<'_, 'a, '_>, fil: &str, id: &str, x: f64, y: f64, s: f64, z: f64, t: f64, inne: impl FnOnce(String, f64, f64) -> S<'a>) -> S<'a> {
    let Some(im) = ctx.get_image(fil) else { eprintln!("bilden saknas: {fil}"); return Svgr::empty() };
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale({s}) translate(-160 -160)")}>{v2::ram(id, (-160., -160., w + 320., h + 320.), s * z, t, inne(im.href().to_string(), w, h))}</g>)
}
fn sak<'a>(ctx: C<'_, 'a, '_>, fil: &str, x: f64, y: f64, s: f64, z: f64, t: f64, over: S<'a>) -> S<'a> {
    sak_med(ctx, fil, fil.trim_end_matches(".png"), x, y, s, z, t, |href, w, h| svgr!(<g><image href={href} width={w} height={h} />{over}</g>))
}
/// handfatet med 031:s kran i kod, x = mitten, y = foten
fn handfatet<'a>(ctx: C<'_, 'a, '_>, x: f64, y: f64, z: f64, t: f64) -> S<'a> {
    let d = "M698 168 L698 72 C698 30 672 14 646 14 C619 14 600 31 600 58 L600 72";
    let ratt: Vec<S<'a>> = [660., 736.].iter().map(|x| svgr!(<g><circle cx={*x} cy="150" r="24" fill="#e0705a" /><circle cx={*x} cy="150" r="20" fill="#f08e76" /><circle cx={x - 8.} cy="142" r="6" fill="#fff" opacity="0.75" /></g>)).collect();
    // bilden saknar vit kant på läppen där den gamla kranen satt (x 556–786)
    let kran = svgr!(<g><path d="M556 173 H786" stroke="#fff" stroke-width="5" /><rect x="664" y="156" width="68" height="24" rx="11" fill="#a9bfcf" />
        <path d={d} fill="none" stroke="#9fb6c8" stroke-width="40" stroke-linecap="round" /><path d={d} fill="none" stroke="#d6e4ee" stroke-width="31" stroke-linecap="round" />
        <path d="M687 158 L687 74 C687 42 668 27 646 26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.9" />
        <rect x="585" y="64" width="30" height="20" rx="7" fill="#9fb6c8" /><rect x="589" y="67" width="22" height="13" rx="5" fill="#c3d5e2" />{ratt}</g>);
    svgr!(<g>{golvskugga(x, y, 125.)}{sak(ctx, "handfatet-utan-kran.png", x - 401. * HF, y - 769. * HF, HF, z, t, kran)}</g>)
}
/// djuret med fötterna på (x, MARK), med sin skugga på väggen och golvet
fn djur<'a>(ctx: C<'_, 'a, '_>, i: usize, x: f64, z: f64, f: &Ansikte, p: &Pose, t: f64) -> S<'a> {
    let (s, vb, k) = (skala(i), v2::VB, pop(i, t));
    // högt uppe på kanan sticker öronen upp ur figurens ruta: högre ruta där, annars kapas de rakt av
    let vb = if p.lyft < -20. { (vb.0, vb.1 - 900., vb.2, vb.3 + 900.) } else { vb };
    let inne = v2::rita_med(DJUR[i].mapp, ctx, f, p, s * z * k, t, vb, &v2::Tillagg::default()).expect("figurens feature");
    let upp = -p.lyft * s;   // i luften: skuggan på golvet krymper lite
    // ut ur tuben: hela djuret växer från platsen där det sitter
    svgr!(<g transform={format!("translate({x:.2} {0:.2}) scale({k:.3}) translate({1:.2} {2:.2})", MARK - upp, -x, upp - MARK)}><g opacity={kl(0., 1., 2.5 * k - 1.5)}>{vaggskugga(x - 150., MARK - KROPP + 10. - upp, 300., KROPP - 40., 150., 16.)}</g>{golvskugga(x, MARK, (165. - 0.5 * upp).max(0.))}
        <g transform={format!("translate({x:.2} {MARK}) scale({s}) translate({} {})", vb.0 - 512., vb.1 - RIGG[i].fotter)}>{inne}<g transform={format!("translate({} {})", -vb.0, -vb.1)}>{tassar(ctx, i, f, p, t)}</g></g></g>)
}
/// tandkrämens mittlinje på borsten (borstbildens mått): en våg längs borsthuvudet och sista biten upp i toppen
const KRAM_BANA: [[f64; 2]; 7] = [[30., 4.], [76., -20.], [108., 18.], [158., 2.], [182., -6.], [200., -20.], [204., -46.]];
/// en lös tandborste: borsthuvudets mitt i h, v = riktningen från greppet mot huvudet (grader, 0 åt höger, −90 uppåt). Liggande
/// (ligger = true) har den huvudet åt vänster och borsten uppåt, och kan ha en rand tandkräm (0–1, och toppen 1–2).
fn borste_los<'a>(ctx: C<'_, 'a, '_>, id: &str, h: [f64; 2], v: f64, ligger: bool, ute: f64, z: f64, t: f64) -> S<'a> {
    // tandkrämen på borsten: samma randiga sträng som kanan i en mjuk våg; toppen dras upp när tuben lyfter (ute 1–2)
    let rand = if ute > 0. { let bana = kubisk(&KRAM_BANA);
        let topp = kl(0., 1., ute - 1.);   // den första klicken fyller glipan under mynningen direkt
        kram(&bana, 74., 146. * (6. * ute).min(mix(0.22, 1., ute.min(1.))) + 62. * topp, topp, false) } else { Svgr::empty() };
    // bildens huvud (115, 95), greppet (700, 150): riggen ritar den spegelvänd, så även här när den inte ligger
    let vrid = if ligger { String::new() } else { format!(" rotate({:.2}) scale(-1 1)", v + 5.37) };
    svgr!(<g transform={format!("translate({:.2} {:.2}){vrid} translate({} {})", h[0], h[1], -115. * BORST_S, -95. * BORST_S)}>{
        sak_med(ctx, BORSTBILD[id.strip_prefix("borste-").and_then(|n| n.parse::<usize>().ok()).unwrap_or(0)], id, 0., 0., BORST_S, z, t, |href, w, hh| svgr!(<g><image href={href} width={w} height={hh} />{rand}</g>))}</g>)
}
/// punkter längs kubiska kurvor (start, sedan tre punkter per kurva)
fn kubisk(p: &[[f64; 2]]) -> Vec<[f64; 2]> {
    (0..p.len() / 3).flat_map(|k| (if k == 0 { 0 } else { 1 }..=40).map(move |n| { let (u, q) = (n as f64 / 40., &p[3 * k..3 * k + 4]); let a = 1. - u;
        [0, 1].map(|j| a * a * a * q[0][j] + 3. * a * a * u * q[1][j] + 3. * a * u * u * q[2][j] + u * u * u * q[3][j]) })).collect()
}
/// Tandkrämen: en enda form längs mittlinjen `bana`, b bred: vit med två turkosa ränder, en korallröd i mitten, skugga på undersidan och
/// glans på ovansidan. Samma på borsten och i rutschkanan, så att det syns att kanan är tandkräm. ute = hur långt strängen har kommit,
/// ur_tuben: börjar rakt av inne i mynningen (annars rund). spets: 0 = rund ände, 1 = den smalnar av till en topp, och ränderna löper ihop i den (Sanna 2026-12-25: "polish toothpaste shape").
fn kram<'a>(bana: &[[f64; 2]], b: f64, ute: f64, spets: f64, ur_tuben: bool) -> S<'a> {
    let (h, mut s, mut mitt) = (b / 2., 0., vec![]);
    let hel: f64 = bana.windows(2).map(|w| (w[1][0] - w[0][0]).hypot(w[1][1] - w[0][1])).sum();
    let (ute, avsmal) = (ute.min(hel), mix(h.min(if ur_tuben { h } else { 0.5 * ute }), 1.7 * b, spets));
    for w in bana.windows(2) {
        let (dx, dy) = (w[1][0] - w[0][0], w[1][1] - w[0][1]); let l = dx.hypot(dy);
        let n = (l / 2.).ceil().max(1.) as usize;
        for k in 0..n { let u = k as f64 / n as f64; if s + u * l < ute { mitt.push((s + u * l, w[0][0] + u * dx, w[0][1] + u * dy)); } }
        if s < ute && ute <= s + l { let u = (ute - s) / l; mitt.push((ute, w[0][0] + u * dx, w[0][1] + u * dy)); }
        s += l;
    }
    // riktningen ur grannpunkterna, så att kanten blir mjuk där kurvorna möts
    let n = mitt.len();
    if n < 3 { return Svgr::empty(); }
    let mitt: Vec<_> = (0..n).map(|i| { let (a, b) = (&mitt[i.saturating_sub(3)], &mitt[(i + 3).min(n - 1)]); let (dx, dy) = (b.1 - a.1, b.2 - a.2); let l = dx.hypot(dy).max(1e-6);
        (mitt[i].0, mitt[i].1, mitt[i].2, -dy / l, dx / l) }).collect();
    let rund = |q: f64| (1. - (1. - kl(0., 1., q)).powi(2)).sqrt();
    let bredd = |s: f64| { let q = kl(0., 1., (ute - s) / avsmal); (if ur_tuben { h } else { h.min(0.55 * ute) }) * (if ur_tuben { 1. } else { rund(s / h.min(0.5 * ute)) }).min(mix(rund(q), (PI / 2. * q).sin(), spets)) };
    // bandet mellan två andelar av halva bredden (−1 = ovansidan, 1 = undersidan)
    let band = |f0: f64, f1: f64, farg: &'static str, op: f64| {
        let pa = |f: f64, m: &(f64, f64, f64, f64, f64)| format!("{:.2} {:.2}", m.1 + f * bredd(m.0) * m.3, m.2 + f * bredd(m.0) * m.4);
        let d = format!("M{}Z", mitt.iter().map(|m| pa(f0, m)).chain(mitt.iter().rev().map(|m| pa(f1, m))).collect::<Vec<_>>().join("L"));
        svgr!(<path d={d} fill={farg} fill-opacity={op} />)
    };
    svgr!(<g>{band(-1., 1., "#ffffff", 1.)}{band(-0.72, -0.42, "#2fb5a8", 1.)}{band(0.42, 0.72, "#2fb5a8", 1.)}{band(-0.17, 0.17, "#f07a5f", 1.)}
        {band(0.3, 1., "#2a8fa0", 0.1)}{band(0.68, 1., "#2a8fa0", 0.12)}{band(-0.64, -0.54, "#ffffff", 0.6)}</g>)
}
/// tandraden uppe i bild: fyra små tänder, en per runda, vit när rundan är klar. Ligger på bildytan, uppe till höger i alla utsnitt
/// (mitt i bild krockar den med huvudet i ansiktsbilderna). Tonas in under bild 01 och bort 2:20,5.
fn tandraden<'a>(t: f64) -> S<'a> {
    // kommer när alla har åkt kanan (den går förbi tandradens plats uppe till höger) och kanan dras upp
    let op = mjuk((t - 16.) / 0.8) * (1. - mjuk((t - 140.5) / 0.8));
    if op <= 0. { return Svgr::empty(); }
    let d = "M-46 -28 C-46 -62 -20 -66 0 -54 C20 -66 46 -62 46 -28 C46 0 37 18 33 42 C29 64 13 64 9 42 C6 26 -6 26 -9 42 C-13 64 -29 64 -33 42 C-37 18 -46 0 -46 -28Z";
    let tand: Vec<S<'a>> = (0..4).map(|i| {
        let vit = mjuk((t - GLANS[i] - STJ[1]) / 0.3);
        // den nya tanden växer till när den blir vit, och alla fyra glänser till när den sista är klar
        let puls = 1. + 0.28 * (PI * kl(0., 1., (t - GLANS[i] - STJ[1]) / 0.6)).sin() + 0.18 * (PI * kl(0., 1., (t - GLANS[3] - STJ[1] - 0.6 - 0.12 * i as f64) / 0.5)).sin();
        svgr!(<g transform={format!("translate({} 92) scale({:.3})", 1650. + 98. * (i as f64 - 1.5), 0.78 * puls)}>
            <path d={d} fill="#fff" stroke="#fff" stroke-width="17" stroke-linejoin="round" /><path d={d} fill="#f2e2ac" stroke="#c9b069" stroke-width="5" stroke-linejoin="round" filter="url(#korn)" />
            <g opacity={vit}><path d={d} fill="#ffffff" stroke="#a9cfdc" stroke-width="5" stroke-linejoin="round" />
                <path d="M-29 -28 C-29 -42 -22 -46 -14 -46" fill="none" stroke="#cfeeff" stroke-width="9" stroke-linecap="round" /></g></g>)
    }).collect();
    svgr!(<g opacity={op}>{tand}</g>)
}
/// en glansstjärna (fyra uddar), storleken r
fn stjarna<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    if r <= 0.5 { return Svgr::empty(); }
    let d = format!("M0 {0} Q0 0 {1} 0 Q0 0 0 {1} Q0 0 {0} 0 Q0 0 0 {0}Z", -r, r);
    svgr!(<g transform={format!("translate({x:.1} {y:.1})")}><path d={d.clone()} fill="#fff" stroke="#bfe6f5" stroke-width={0.14 * r} stroke-linejoin="round" /><circle r={0.2 * r} fill="#fff" /></g>)
}

/// en gnista som klistermärke (firandet och stjärnan till tandraden): fyra uddar, vit kant, fyllning i färg med kritkorn
fn gnista<'a>(x: f64, y: f64, r: f64, farg: &'static str) -> S<'a> {
    if r <= 0.5 { return Svgr::empty(); }
    let (a, b) = (0.16 * r, -0.16 * r);
    let d = format!("M0 {0} Q{a} {b} {1} 0 Q{a} {a} 0 {1} Q{b} {a} {0} 0 Q{b} {b} 0 {0}Z", -r, r);
    svgr!(<g transform={format!("translate({x:.1} {y:.1})")}><path d={d.clone()} fill="#fff" stroke="#fff" stroke-width={0.42 * r} stroke-linejoin="round" />
        <path d={d} fill={farg} stroke={farg} stroke-width={0.1 * r} stroke-linejoin="round" filter="url(#korn)" /></g>)
}
/// tonala ljusstrålar bakom huvudet när munnen ler: väggens egen färg, bara ljusare, som vrider sig långsamt (k 0–1)
fn stralar<'a>(x: f64, y: f64, k: f64, t: f64) -> S<'a> {
    if k <= 0. { return Svgr::empty(); }
    let d: String = (0..12).map(|j| { let a = (j as f64 * 30. + 4. * t).to_radians(); let p = |v: f64| format!("{:.0} {:.0}", 1400. * v.cos(), 1400. * v.sin());
        format!("M0 0 L{} L{}Z", p(a - 0.1), p(a + 0.1)) }).collect();
    svgr!(<g clip-path="url(#vagg)"><g transform={format!("translate({x:.1} {y:.1}) scale({:.3})", 0.6 + 0.4 * k)} opacity={k}>
        <circle r="560" fill="url(#glod)" /><path d={d} fill="url(#stral)" /></g></g>)
}
/// när varje tand blir vit i den egna rundan (slag sedan rundans etta): då glider borsten över tandens mitt (som i tander())
fn vit_vid(i: usize) -> Vec<f64> {
    let (n, z) = (DJUR[i].n, if i == 1 { 1. } else { -1. });
    let inv = |m: f64| { let (mut a, mut b) = (0., 1.); for _ in 0..24 { let g = (a + b) / 2.; if 0.7 * g + 0.3 * mjuk(g) < m { a = g } else { b = g } } 4. * a };
    let tx = borsta::tand_x(n);
    (0..2 * n).map(|j| if (j < n) == (z < 0.) { 24.45 + inv((tx[j % n] + 0.85) / 1.7) } else { 32.95 + inv((0.85 - tx[j % n]) / 1.7) }).collect()
}
/// tand j (övre raden först) i rummet när djuret står på x och gapar: mitten och halva bredden
fn tand_plats(i: usize, x: f64, j: usize) -> ([f64; 2], f64) {
    let (n, r) = (DJUR[i].n, &RIGG[i]);
    let (cx, m) = mun(i, &r.uttryck("gapar"));
    // hästens båge (116): tänderna sitter inte jämnt fördelade
    let bage = r.uttryck("gapar").ovrigt.contains_key("tandBage");
    let (tx, tb) = if bage { let b = delar::tand_bage(n, (j % n) as f64); (b.0, b.1) } else { (borsta::tand_x(n)[j % n], 1.7 / n as f64) };
    let p = borsta::hall(r, tx, if j < n { -1. } else { 1. }, &[("borstNer", json!(0.))]);
    (ut(i, x, delar::borst_mal(&p, cx, m)), 0.5 * tb * m[0] * skala(i))
}
fn slump(i: usize, k: f64) -> f64 { ((i as f64 * 12.9898 + k * 78.233).sin() * 43758.5453).rem_euclid(1.) }
/// en såpbubbla: tunn hinna, glans uppe till vänster och en rosa skiftning nere till höger
fn bubbla<'a>(x: f64, y: f64, r: f64, op: f64) -> S<'a> {
    let bage = |k: f64| format!("M{} {} A{} {} 0 0 1 {} {}", 0.62 * k * r, 0.2 * k * r, 0.65 * r, 0.65 * r, 0.2 * k * r, 0.62 * k * r);
    svgr!(<g transform={format!("translate({x:.1} {y:.1})")} opacity={op}>
        <circle r={r} fill="#eafffb" fill-opacity="0.16" stroke="#f3fffd" stroke-opacity="0.8" stroke-width={0.09 * r + 1.5} />
        <path d={bage(1.)} fill="none" stroke="#ffcfe8" stroke-opacity="0.75" stroke-width={0.11 * r} stroke-linecap="round" />
        <path d={bage(-1.)} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width={0.14 * r} stroke-linecap="round" /></g>)
}
/// n bubblor som stiger sakta från y0 till y1 (tonas in nere och bort uppe); var(i, slump) ger x och radie
fn stiger<'a>(t: f64, n: usize, period: [f64; 2], var: impl Fn(usize, f64, f64) -> (f64, f64, f64, f64)) -> Vec<S<'a>> {
    (0..n).map(|i| {
        let q = (t / (period[0] + period[1] * slump(i, 1.)) + slump(i, 2.)).rem_euclid(1.);
        let (x, y0, y1, r) = var(i, slump(i, 3.), slump(i, 4.).powi(2));
        bubbla(x + 12. * (0.5 * t + i as f64).sin(), mix(y0, y1, q), r, mjuk(q / 0.06) * (1. - mjuk((q - 0.8) / 0.2)))
    }).collect()
}
/// rundan vid t: 0 före lejonet, sedan 1–4. Något har förändrats för varje refräng: det blir fler bubblor i rummet
fn runda(t: f64) -> usize { RUNDA.iter().filter(|r| **r <= t).count() }
/// bubblorna i rummet (helbilden och de tre på rad), bakom djuren: från runda 2, fler för varje runda
fn rumsbubblor<'a>(t: f64) -> S<'a> {
    if t < RUNDA[1] { return Svgr::empty(); }
    svgr!(<g clip-path="url(#vagg)">{stiger(t, 1 + 4 * runda(t), [22., 12.], |_, a, b| (150. + 1620. * a, 830., 110., 9. + 15. * b))}</g>)
}
/// bubblorna framför väggen i de nära bilderna (bildytans px), på sidorna om ansiktet; till höger stannar de under tandraden
fn bubblor<'a>(t: f64) -> S<'a> {
    svgr!(<g>{stiger(t, 3 + 3 * runda(t), [15., 9.], |i, a, b| if i % 2 == 1 { (1530. + 330. * a, 1130., 190., 14. + 32. * b) } else { (60. + 330. * a, 1130., -60., 14. + 32. * b) })}</g>)
}

/// kakelväggen i kod (2026-12-25, i stället för badrummet-v1.jpeg, 1376 px bred, som blev suddig i närbilderna): samma färger, samma
/// rutor (68,4 × 76,8 px, var och en med sin egen ljusgröna kritram) och samma sneda ljusstreck, men skarp i varje zoom.
const RUTA: [f64; 2] = [68.45, 76.8];
/// kakelramarna i tre styrkor (trycket på kritan), rutornas toner och kritprickarna, för den del av väggen som kameran ser
fn kaklet<'a>([z, cx, cy]: [f64; 3]) -> S<'a> {
    let ((x0, x1), (y0, y1)) = ((cx - 960. / z - 80., cx + 960. / z + 80.), (cy - 540. / z - 80., (cy + 540. / z + 80.).min(817.)));
    let (mut ram, mut ton) = ([String::new(), String::new(), String::new()], [String::new(), String::new()]);
    for r in 0..11 { for k in 0..29 {
        let n = r * 29 + k;
        let j = |m: f64, s: f64| (slump(n, m) - 0.5) * s;   // handens darr
        let (x, y) = (k as f64 * RUTA[0] - 6. + j(1., 3.), r as f64 * RUTA[1] - 1. + j(2., 3.));
        if x + 70. < x0 || x > x1 || y + 80. < y0 || y > y1 { continue; }
        let (b, h) = (58.5 + j(3., 3.), 66.5 + j(4., 3.));
        let d = format!("M{:.1} {:.1}Q{:.1} {:.1} {:.1} {:.1}Q{:.1} {:.1} {:.1} {:.1}Q{:.1} {:.1} {:.1} {:.1}Q{:.1} {:.1} {:.1} {:.1}", x + j(5., 4.), y,
            x + b / 2., y + j(6., 4.), x + b, y + j(7., 3.), x + b + j(8., 4.), y + h / 2., x + b + j(9., 3.), y + h,
            x + b / 2., y + h + j(10., 4.), x + j(11., 3.), y + h + j(12., 3.), x + j(13., 4.), y + h / 2., x + j(14., 2.), y + j(15., 5.) - 1.);
        ram[(slump(n, 16.) * 3.) as usize] += &d;
        let q = slump(n, 17.);
        if q < 0.2 { ton[0] += &(d + "Z") } else if q > 0.86 { ton[1] += &(d + "Z") }
    } }
    // tre prickar per ruta: små korn av krita, ljusa och mörka
    let mut korn = [String::new(), String::new()];
    for n in 0..620 { let (x, y, r) = (1930. * slump(n, 31.), 805. * slump(n, 32.), 0.7 + 1. * slump(n, 33.).powi(3));
        if x > x0 && x < x1 && y > y0 && y < y1 { korn[n % 2] += &format!("M{:.1} {y:.1}a{r:.2} {r:.2} 0 1 0 {:.2} 0a{r:.2} {r:.2} 0 1 0 {:.2} 0", x - r, 2. * r, -2. * r); } }
    let sneda = "M140 393L340 168M457 400L864 70M328 520L443 372M693 794L864 597M1241 231L1382 49M1338 213L1462 66M1360 242L1525 66M1326 506L1430 397";
    svgr!(<g clip-path="url(#vagg)">
        <rect width="1920" height="817" fill="url(#vaggfarg)" />
        <path d={std::mem::take(&mut ton[0])} fill="#a6ecd6" opacity="0.13" /><path d={std::mem::take(&mut ton[1])} fill="#2f8f95" opacity="0.10" />
        <path d={std::mem::take(&mut korn[0])} fill="#3f9296" opacity="0.6" /><path d={std::mem::take(&mut korn[1])} fill="#a5e8c4" opacity="0.7" />
        <g filter="url(#krita)" fill="none" stroke="#93deb6" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
            {ram.into_iter().zip([0.95, 0.8, 0.62]).map(|(d, o)| svgr!(<path d={d} opacity={o} />)).collect::<Vec<_>>()}
            <path d={sneda} stroke="#a2e8bd" stroke-width="5" opacity="0.8" />
        </g></g>)
}
/// Rummets ljus och djup i kod: kaklet, ljusfläck på väggen (mitten och radier), mörkare vägg ner mot golvet, varmt golv, skugga längs väggen.
fn rummet<'a>([lx, ly, lrx, lry]: [f64; 4], kam: [f64; 3]) -> S<'a> {
    // fönsterljuset på väggen och ljusfläcken på golvet är borttagna (Sanna 2026-12-25)
    svgr!(<g>
        {kaklet(kam)}
        <rect y="817" width="1920" height="263" fill="#fbfaf5" />
        <ellipse cx={lx} cy={ly} rx={lrx} ry={lry} fill="url(#ljus)" />
        <rect y="560" width="1920" height="258" fill="url(#vaggfot)" />
        <rect y="818" width="1920" height="262" fill="url(#golv)" />
        <rect y="816" width="1920" height="46" fill="url(#golvskugga)" />
        <path d="M-10 811 Q480 815 960 812 T1930 811" fill="none" stroke="#4a9ea2" stroke-width="11" filter="url(#krita)" />
    </g>)
}
/// svag spegling av de tre i det blanka golvet: figuren upp och ner kring fotlinjen, tonad nedåt
fn speglingar<'a>(ctx: C<'_, 'a, '_>, l: &[(Ansikte, Pose, f64); 3], x: [f64; 3], z: f64, t: f64) -> S<'a> {
    let vb = v2::VB;
    let en = |i: usize| -> S<'a> { if t < AKER[i][1] { return Svgr::empty(); }   // de som åker kanan är inte på golvet än
        let s = skala(i);
        svgr!(<g transform={format!("translate({:.2} {}) scale({s} {}) translate({} {})", x[i], MARK + 6., -s, vb.0 - 512., vb.1 - RIGG[i].fotter)}>{v2::rita_med(DJUR[i].mapp, ctx, &l[i].0, &l[i].1, s * z, t, vb, &v2::Tillagg::default()).expect("figurens feature")}</g>) };
    svgr!(<g mask="url(#spegel)"><g clip-path="url(#golvet)">{en(0)}{en(2)}{en(1)}</g></g>)
}
/// skuggan på golvet under något som står där: x = mitten, y = fotlinjen
fn golvskugga<'a>(x: f64, y: f64, rx: f64) -> S<'a> { svgr!(<ellipse cx={x + 0.08 * rx} cy={y + 2.} rx={rx} ry={0.14 * rx} fill="url(#sk)" />) }
/// skuggan på väggen bakom något som hänger eller står framför den: rutan (x, y, b, h) med hörnradien r, flyttad snett ner åt höger
fn vaggskugga<'a>(x: f64, y: f64, b: f64, h: f64, r: f64, d: f64) -> S<'a> {
    svgr!(<g clip-path="url(#vagg)"><rect x={x + 0.7 * d} y={y + d} width={b} height={h} rx={r} fill="#1c5b60" opacity="0.26" filter="url(#mjuk)" /></g>)
}
/// Helbildens rum: Sannas val 2026-12-24 (handfatet mellan lejonet och zebran, skåpet och tavlan uppe till vänster, handduken till höger,
/// ankan i förgrunden, ingen matta). Muggen och tuben står på handfatets läpp, så att borstarna når muggen i bild 46.
fn helbild<'a>(ctx: C<'_, 'a, '_>, l: &[(Ansikte, Pose, f64); 3], z: f64, t: f64, bara: Option<usize>) -> Vec<S<'a>> {
    // väggsaken med sin skugga: (fil, x, y, bredd i bild, bildens bredd och höjd, hörnradie, lutning)
    let pa_vagg = |fil: &'static str, x: f64, y: f64, bred: f64, (w, h): (f64, f64), r: f64, v: f64| { let s = bred / w;
        svgr!(<g transform={format!("rotate({v} {} {})", x + bred / 2., y + s * h / 2.)}>{vaggskugga(x + 6., y + 10., bred - 12., s * h - 20., r, 10.)}{sak(ctx, fil, x, y, s, z, t, Svgr::empty())}</g>) };
    // badankan har ett öga i kod över bilden (Sanna 25/12: "add eye to duck"; bilden själv har inget).
    // badankan gungar i takt (tyngden på slaget, som borstarna i muggen) och hoppar till på det stora pluppet (6,92, när den stora
    // tuben klämmer ut kanan). Den kommer först i helbilden (6,46): i introts två närbilder syns inte golvet, och en anka utan
    // nederdel såg avskuren ut (granskningen 25/12).
    let anka = if t < KRAM_T[1] { Svgr::empty() } else { let (x, y, bred) = (1195., 940., 130.);
        let (gung, q) = (if t < 17.5 { 5. } else { 3. } * (PI * rad(t, 0.)).cos(), kl(0., 1., (t - KANA_UT[0] - 0.02) / 0.5));
        let (hopp, huk) = (0.7 * bred * q * (1. - q), 0.06 * ((PI * kl(0., 1., (t - KANA_UT[0] - 0.52) / 0.3)).sin() - (PI * q).sin()));
        let (fx, fy) = (x + bred / 2., y + 0.9 * bred);
        svgr!(<g>{golvskugga(fx, fy, 0.55 * bred)}
            <g transform={format!("translate({fx} {:.1}) rotate({gung:.2}) scale({:.3} {:.3}) translate({} {})", fy - hopp, 1. + huk, 1. - huk, -fx, -fy)}>{sak(ctx, "badanka.png", x, y, bred / 716., z, t, svgr!(<g><circle cx="222" cy="150" r="21" fill="#3b2a20" /><circle cx="214" cy="142" r="7" fill="#fff" /></g>))}</g></g>) };

    // Tuben (bild 00): lyfter från korken (plopp 2,71, korken står kvar på läppen), lutar sig över borsten och klämmer ut tandkrämen
    // längs borsthuvudet (plupp 5,21; i närbild från 3,96, mynningen följer strängens ände). Från 6,46 till lejonets runda är det den
    // stora tuben på väggen som syns, sedan står tuben på sin kork igen.
    let ute = kl(0., 1., (t - 5.21) / 0.8);   // tandkrämen på borsten
    let (dx, dy, vrid) = (ny(&[(3.1, 0.), (3.85, -160.75)], t) + 21. * ute, ny(&[(2.71, 0.), (3.15, -150.), (3.9, -150.), (4.8, -106.9), (6.05, -106.9), (6.4, -126.)], t), ny(&[(3.3, 0.), (3.9, -25.)], t));
    // efter närbilden sätter den sig på korken igen (0,5 s) och står kvar bredvid jättetuben: då syns det hur stor den är
    let (hem, oppen) = (1. - mjuk((t - KRAM_T[1]) / 0.5), t > 2.71 && t < KRAM_T[1] + 0.5);
    let (dx, dy, vrid) = (dx * hem, dy * hem, vrid * hem);
    let klam = 0.07 * ((PI * kl(0., 1., (t - 2.3) / 0.4)).sin() + stund(t, 5.05, 6.1, 0.15));
    // halsen där korken satt (bara när korken är av): en ljus axel, en gängad hals med tre varv och öppningen. `mynning` = Some(hålet
    // syns); medan den stora tuben klämmer ut kanan syns inte hålet, det är fullt av tandkräm. Spetsen ligger på rad 852.
    let del = |id: &'static str, [y0, hojd]: [f64; 2], [x, y, s]: [f64; 3], tr: String, mynning: Option<bool>| svgr!(<g transform={tr}>{sak_med(ctx, "tandkramen-v2.png", id, x, y, s, z, t,
        |href, w, h| svgr!(<g>{if let Some(hal) = mynning { svgr!(<g>
                <path d="M103 756 H314 V778 Q314 802 272 808 H146 Q103 802 103 778Z" fill="#dfeae7" />
                <path d="M118 790 Q209 806 300 790" fill="none" stroke="#c3d3cf" stroke-width="7" stroke-linecap="round" />
                <rect x="152" y="800" width="114" height="50" fill="#f3f6f2" />
                {[808., 824., 840.].iter().map(|y| svgr!(<g transform={format!("rotate(-5 209 {})", y + 6.)}><rect x="142" y={y + 5.} width="134" height="12" rx="6" fill="#c3d3cf" /><rect x="142" y={*y} width="134" height="12" rx="6" fill="#ffffff" /></g>)).collect::<Vec<_>>()}
                <ellipse cx="209" cy="852" rx="54" ry="9" fill="#f3f6f2" />
                {if hal { svgr!(<ellipse cx="209" cy="853" rx="34" ry="5.5" fill="#8fa9a4" />) } else { Svgr::empty() }}</g>) } else { Svgr::empty() }}
            <svg y={y0} width={w} height={hojd} viewBox={format!("0 {y0} {w} {hojd}")}><image href={href} width={w} height={h} /></svg></g>))}</g>);
    let (mx, my, liten) = (TUB[0] + 209. * TUB_S, TUB[1] + 780. * TUB_S, [TUB[0], TUB[1], TUB_S]);   // tubens öppning, där korken sitter
    let pa_vaggen = (KRAM_T[1]..RUNDA[0]).contains(&t);
    let tub = svgr!(<g>{del("kork", [780., 123.], liten, String::new(), None)}
        {del("tub", [0., if oppen { 768. } else { 780. }], liten, format!("translate({dx:.2} {dy:.2}) rotate({vrid:.2} {mx} {my}) translate({mx} {my}) scale({:.3} {:.3}) translate({} {})", 1. + klam, 1. - klam, -mx, -my), if oppen { Some(!(5.15..6.05).contains(&t)) } else { None })}</g>);
    // Den stora tuben på väggen: kläms ihop när tandkrämen kommer ut (6,6–7,5) och strax före varje djur, blir smal när den suger in
    // kanan igen, och vaggar annars lite i takt kring mynningen. Skuggan på väggen följer med.
    let stor = if pa_vaggen {
        let klam = 0.07 * (stund(t, KANA_UT[0] - 0.05, KANA_UT[0] + KANA_UT[1] + 0.05, 0.15) + AKER.iter().map(|a| (PI * kl(0., 1., (t - a[0] + 0.3) / 0.45)).sin()).sum::<f64>() - stund(t, KANA_BORT[0], KANA_BORT[1] + 0.1, 0.15));
        // in uppifrån och ut igen längs sin egen axel (hela den synliga biten, 560 px)
        let glid = -560. * (1. - mjuk((t - STOR_T[0]) / STOR_T[2]) + mjuk((t - STOR_T[1]) / STOR_T[2]));
        let tr = format!("translate({} {}) rotate({:.2}) translate(0 {glid:.1}) scale({:.3} {:.3})", STOR[0], STOR[1], STOR_V + 1.2 * (PI * rad(t, 0.)).cos(), 1. + klam, 1. - klam);
        let k = STOR_S / 0.42;
        svgr!(<g><g transform={format!("translate(14 18) {tr}")}><rect x={-85. * k} y={-300. * k} width={160. * k} height={310. * k} rx={24. * k} fill="#1c5b60" opacity="0.22" filter="url(#mjuk)" /></g>
            {del("tub-stor", [0., 768.], [-209. * STOR_S, -780. * STOR_S, STOR_S], tr, Some(!(KANA_UT[0] - 0.02..KANA_BORT[1]).contains(&t)))}</g>)
    } else { Svgr::empty() };

    // borstarna: en ligger över muggen med tandkrämen tills lejonet tar den (klippet 0:17,5); i bild 46 flyger de i en båge från tassarna
    // över muggens kant och ner bakom dess framsida
    let (mut i_muggen, mut i_luften) = (vec![], vec![]);
    let ligger = if t < RUNDA[0] { borste_los(ctx, "borste", [575., MUGG[1] - 16.], 0., true, ute + mjuk((t - 6.0) / 0.22), z, t) } else { Svgr::empty() };
    // en gnista på tandkrämen när tuben lyfter (närbilden)
    let glimt = { let q = (t - 6.02) / 0.42; if (0. ..1.).contains(&q) { svgr!(<g>{gnista(582., 564., 5. * (PI * q).sin(), "#ffd34d")}{gnista(592., 570., 2.6 * (PI * kl(0., 1., q * 1.3 - 0.3)).sin(), "#ffffff")}</g>) } else { Svgr::empty() } };
    // borstarna som står i muggen dansar: de lutar åt samma håll på varje slag (tyngden på slaget), mest i introt. `upp` lyfter borsten
    // rakt upp ur muggen (landningen). Foten står kvar i muggens botten, 88 px (borstens längd från greppet till huvudet) under huvudet.
    // (i närbilden bara lite: där fyller borstarna bildens högerkant, och blicken ska ligga på tandkrämen)
    let dans = 9. * (PI * rad(t, 0.)).cos() * if t < KRAM_T[0] { 1. } else if t < KRAM_T[1] { 0.3 } else { 0.55 };
    let i_mugg = |i: usize, upp: f64, k: f64| { let (lut, v) = ((-90. + 9. * (i as f64 - 1.)).to_radians(), (-90. + 9. * (i as f64 - 1.) + k * dans).to_radians());
        let fot = [MUGG[0] + 39. + 16. * (i as f64 - 1.) - 88. * lut.cos(), MUGG[1] - 48. - if i == 1 { 10. } else { 0. } - 88. * lut.sin()];
        borste_los(ctx, ["borste-0", "borste-1", "borste-2"][i], [fot[0] + 88. * v.cos(), fot[1] + 88. * v.sin() - upp], v.to_degrees(), false, 0., z, t) };
    for i in 1..3 { if t < RUNDA[i] { i_muggen.push(i_mugg(i, 0., 1.)); } }   // zebrans och alligatorns borstar väntar i muggen på sin runda
    for i in 0..3 {
        let slapp = KLINK[i] - NER - FLYG[i];
        if t < slapp { continue; }
        // starten: borsthuvudet där riggen ritade det när tassen släppte, i svingens topp
        let f = mugg(i, slapp).0;
        let p = kast(i, &f, 1.);
        let ((h, v0), sy) = (huvud(i, &f, &p), f.strack + p.strack);
        let a = ut(i, DJUR[i].x, [h[0], RIGG[i].fotter + sy * (h[1] - RIGG[i].fotter)]);
        let (plats, lut) = ([MUGG[0] + 39. + 16. * (i as f64 - 1.), MUGG[1] - 48. - if i == 1 { 10. } else { 0. }], -90. + 9. * (i as f64 - 1.));
        let over = [plats[0], MUGG[1] - 118.];   // hela borsten ovanför muggens kant
        let id = ["borste-0", "borste-1", "borste-2"][i];
        if t < KLINK[i] - NER {
            // bågen går rakt upp från tassen vid sidan och över huvudet (lejonet över sitt eget, alligatorn över zebrans) ner i muggen,
            // aldrig framför ett ansikte
            let q = (t - slapp) / FLYG[i];
            let (k, b1, b2) = (0.6 * q + 0.4 * mjuk(q), [a[0] + [-60., -30., -40.][i], a[1] - [330., 300., 420.][i]], [over[0] + [-190., 110., 330.][i], over[1] - [330., 260., 400.][i]]);
            let pa = |j: usize| (1. - k).powi(3) * a[j] + 3. * (1. - k).powi(2) * k * b1[j] + 3. * (1. - k) * k * k * b2[j] + k.powi(3) * over[j];
            i_luften.push(borste_los(ctx, id, [pa(0), pa(1)], mix(v0, lut, mjuk(q)), false, 0., z, t));
        } else {
            i_muggen.push(i_mugg(i, (plats[1] - over[1]) * (1. - mjuk((t - (KLINK[i] - NER)) / NER)), mjuk((t - KLINK[i]) / 0.6)));
        }
    }
    // rutschkanan: tuben klämmer ut strängen (6,62–7,47, den faller allt fortare), toppen sätter sig i änden, och när alla har åkt
    // suger tuben in den igen från golvet. Skugga på väggen.
    let kanan = { let ute = { let q = kl(0., 1., (t - KANA_UT[0]) / KANA_UT[1]); 0.35 * q + 0.65 * q * q } * (1. - mjuk((t - KANA_BORT[0]) / (KANA_BORT[1] - KANA_BORT[0])));
        if pa_vaggen && ute > 0.004 {
            let d = format!("M{} {} C{} {} {} {} {} {}", KANA[0][0], KANA[0][1], KANA[1][0], KANA[1][1], KANA[2][0], KANA[2][1], KANA[3][0], KANA[3][1]);
            let streck = format!("{:.0} {}", KANA_L * ute, 2. * KANA_L);
            let spets = mjuk((t - KANA_UT[0] - KANA_UT[1] + 0.04) / 0.25) * (1. - mjuk((t - KANA_BORT[0] + 0.12) / 0.12));
            let mut bana = kubisk(&[KANA[0], KANA[1], KANA[2], KANA[3], [1630., 805.], [1668., 782.], [1664., 728.]]);
            bana.insert(0, [KANA[0][0] - 20.9, KANA[0][1] - 26.8]);   // 34 px till, upp i halsen: ingen glipa mot tuben
            svgr!(<g><g clip-path="url(#vagg)" transform="translate(12 16)" opacity="0.24" filter="url(#mjuk)"><path d={d.clone()} fill="none" stroke="#1c5b60" stroke-width={KANA_T} stroke-linecap="round" stroke-dasharray={streck.clone()} /></g>
{kram(&bana, KANA_T + 6., 34. + KANA_L * ute + 112. * spets, spets, true)}</g>)
        } else { Svgr::empty() } };
    // bubblorna de studsar på (bild 51e–51f), framför fötterna; när de spricker (POFF) flyger sex gnistor ut från var och en
    let studsbubblor: Vec<S<'a>> = if (158.5..POFF + 0.6).contains(&t) { (0..3).map(|i| { let ((r, s, _), x, q) = (studs(i, t), DJUR[i].x, (t - POFF) / 0.55);
        if t < POFF { svgr!(<g>{golvskugga(x, MARK + 14., 0.9 * r)}<g transform={format!("translate({x} {}) scale({:.3} {:.3}) translate(0 {:.1})", MARK + 18., 1. + s, 1. - s, -r)}><circle r={r} fill="#d9fcf6" fill-opacity="0.36" stroke="#ffffff" stroke-width="5" />{bubbla(0., 0., r, 1.)}</g></g>) }
        else { svgr!(<g>{(0..6).map(|j| { let (v, d) = ((60. * j as f64 + 20. * i as f64 - 90.).to_radians(), BUBBLA_R * (0.7 + 1.1 * mjuk(q)));
            gnista(x + d * v.cos(), MARK + 18. - BUBBLA_R + 0.8 * d * v.sin(), [26., 17.][j % 2] * (PI * kl(0., 1., q)).sin(), ["#ffd34d", "#ffffff", "#ff8f7a"][(i + j) % 3]) }).collect::<Vec<_>>()}</g>) } }).collect() } else { vec![] };

    // den som åker (1,3 s från att den ploppar ut) ritas bakom jättetuben och kommer fram bakom halsen
    let aker = |i: usize| (AKER[i][0]..AKER[i][0] + 1.3).contains(&t);
    vec![
        pa_vagg("vaggskap.png", 182., 166., 280., (945., 623.), 14., 0.),
        pa_vagg("tavlan.png", 536., 198., 160., (680., 679.), 20., -3.),
        // hästens munbild: handduken ligger rakt bakom tandraden uppe till höger, och de gula tänderna syns dåligt mot den
        if GARD && bara == Some(2) && z == MUN_Z[2] { Svgr::empty() } else { pa_vagg("handduk-krok.png", 1602., 292., 160., (538., 1033.), 50., 0.) },
        if bara.is_some() { Svgr::empty() } else { rumsbubblor(t) },
        if z == HEL[0] { speglingar(ctx, l, l.each_ref().map(|d| d.2), z, t) } else { Svgr::empty() },
        kanan,
        svgr!(<g>{(0..3).filter(|i| bara.map_or(true, |b| b == *i) && aker(*i)).map(|i| djur(ctx, i, l[i].2, z, &l[i].0, &l[i].1, t)).collect::<Vec<_>>()}</g>),
        stor,
        handfatet(ctx, HANDFAT[0], HANDFAT[1], z, t),
        svgr!(<g>{i_muggen}</g>),
        sak(ctx, "tandborstmuggen.png", MUGG[0], MUGG[1], 78. / 758., z, t, Svgr::empty()),
        if bara == Some(1) && z == MUN_Z[1] { Svgr::empty() } else { tub },   // zebrans munbild: annars syns bara en smal kant av tuben
        ligger,
        glimt,
        svgr!(<g>{(0..3).filter(|i| bara.map_or(true, |b| b == *i) && t >= AKER[*i][0] && !aker(*i)).map(|i| djur(ctx, i, l[i].2, z, &l[i].0, &l[i].1, t)).collect::<Vec<_>>()}</g>),
        anka,
        svgr!(<g>{i_luften}{studsbubblor}</g>),
    ]
}

pub struct Filmen { ljud: Vec<Ljud> }
impl Filmen {
    pub fn new() -> Self {
        // t = när det hörs (scentid), tyst = så lång tystnad filen har före ljudet; None om filmen hoppar över stället
        let ef_tyst = |fil: &str, t: f64, tyst: f64, vol: f64| sangtid(t).map(|t| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t - tyst, "vol": vol }));
        let ef = |fil: &str, t: f64, vol: f64| ef_tyst(fil, t, 0., vol);
        let mut l = vec![ef("plopp/plopp-1", 2.71, 1.0), ef_tyst("plupp/plupp-1", 5.21, 1., 1.6)];
        // den stora tuben: klämmer ut kanan (plupp-filen: ljudet hörs 6,92), varje djur ploppar ut och åker, kanan sugs in (slurp-filen börjar 0,14 s in)
        l.push(ef_tyst("plupp/plupp-1", KANA_UT[0], 1., 1.4));
        for a in AKER { l.push(ef("plopp/plopp-1", a[0], 0.9)); l.push(ef("glid/glid-1", a[0] + 0.1, 0.7)); }
        l.push(ef_tyst("slurp/slurp-3", KANA_BORT[0], 0.14, 0.9));
        // borstljudet: från borsten kommer upp till den sänks, i varje runda (alla tre i runda 4)
        for (a, b, vol) in [(20.6, 42.6, 1.2), (47.5, 72.4, 1.2), (80.6, 102.4, 1.2), (109.2, 132.5, 1.5)] {
            let (a, b) = (sangtid(a).unwrap(), sangtid(b).unwrap());
            l.push(Some(json!({ "fil": "assets/ljud/effekter/skrubb/skrubb-1.m4a", "t": a, "vol": vol, "langd": b - a, "loop": true, "fadeIn": 0.3, "fade": 0.4 })));
        }
        for t in SVEP { l.push(ef("tindra/tindra-4", t, 0.9)); }
        for (i, t) in GLANS.iter().enumerate() { l.push(ef("tindra/tindra-3", *t, 1.0)); if i == 3 { for j in 1..3 { l.push(ef("tindra/tindra-3", t + 0.35 * j as f64, 1.0)); } } }
        for t in DOM.into_iter().chain([SIST[1], SIST[2]]) { l.push(ef("tindra/tindra-3", t, 1.0)); }
        l.push(ef("plopp/plopp-1", POFF, 0.8));   // bubblorna spricker
        l.push(ef("tindra/tindra-4", POFF, 0.9));
        // muggklinket när borsten når muggens botten (filerna har 0,03 s tystnad före anslaget)
        for (i, t) in KLINK.iter().enumerate() { l.push(ef_tyst(&format!("mugg-klink/mugg-klink-{}", i + 2), *t, 0.03, [1.8, 2.4, 1.8][i])); }   // ca 17 dB under sången
        let mut ljud = ljud::las(&serde_json::Value::from(l.into_iter().flatten().collect::<Vec<_>>()).to_string(), ROT);
        // sången orörd från t = 0: full styrka, ingen toning, aldrig klippt
        ljud.insert(0, Ljud { namn: "sang.m4a".into(), fil: SANG.into(), t0: 0., t1: None, vol: 1., fin: 0., fut: 0. });
        Filmen { ljud }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, NAMN) }
}
impl Default for Filmen { fn default() -> Self { Self::new() } }

impl Video for Filmen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames((KARTA[KARTA.len() - 1][1] * Self::FPS as f64).round() as usize) }
    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from(self.ljud.iter().map(|l| {
            let sp = AudioTrack::new(&l.namn, match l.t1 { Some(e) => Second(l.t0)..Second(e), None => Second(l.t0)..Eof }).volume(l.vol);
            if l.namn == "sang.m4a" { sp } else { sp.fade_in(l.fin).fade_out(l.fut) }
        }).collect::<Vec<_>>())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = scentid(frame.index as f64 / Self::FPS as f64);
        let utsnitt = utsnitt(t);
        let l = [0, 1, 2].map(|i| lage(i, t));
        let ([z, cx, cy], ljus, lager, over): ([f64; 3], [f64; 4], Vec<S<'a>>, S<'a>) = match utsnitt {
            Hel => (HEL, [960., 420., 900., 520.], helbild(ctx, &l, HEL[0], t, None), Svgr::empty()),
            Handfat => (INTRO, [680., 540., 520., 400.], helbild(ctx, &l, INTRO[0], t, None), Svgr::empty()),
            Kram => (KRAM, [KRAM[1], KRAM[2], 110., 70.], helbild(ctx, &l, KRAM[0], t, None), Svgr::empty()),
            Ansikte(i) | Mun(i) | Tand(i) => {
                // samma rum med kameran nära och djuret ensamt: lejonet med handfatet till höger, zebran med det till vänster,
                // alligatorn med handduken (ANS_X flyttar kameran i sidled). Muggen, tuben och borstarna står där de står i helbilden.
                let x = DJUR[i].x;
                let ((m, rx), mun_bild) = (gapet(i, x), matches!(utsnitt, Mun(_)));
                let k = if let Tand(_) = utsnitt { [TAND_Z[i], m[0], m[1] + TAND_Y[i]] } else if !mun_bild { [ANS_Z[i], x + ANS_X[i] + if t > SLUT { SLUT_X[i] } else { 0. }, MARK - KROPP - ORON[i] + (540. - 65.) / ANS_Z[i]] }  else { [MUN_Z[i], x + MUN_X[i], MARK - KROPP - 25. + 540. / MUN_Z[i]] };
                // glanssvepet över tandraden på "ren och vit": en stjärna från kant till kant, två små efter
                let svep: Vec<S<'a>> = (0..3).map(|j| { let q = (t - SVEP.iter().cloned().fold(f64::MIN, |a, s| if s <= t { s } else { a }) - 0.12 * j as f64) / 0.8;
                    if !(0. ..1.).contains(&q) || t >= SLUT { Svgr::empty() } else { { 
                        // i närbilden längs tandraden som just blev vit, annars mitt över munnen
                        let y = if let Tand(_) = utsnitt { tand_plats(i, x, if i == 1 && t < RUNDA[3] { DJUR[i].n } else { 0 }).0[1] + 2. * j as f64 } else { m[1] - 0.2 * rx.min(40.) + 6. * j as f64 };
                        let c = med(i, x, &l[i].0, &l[i].1, [m[0] + rx * (2. * q - 1.), y]); stjarna(c[0], c[1], [30., 17., 11.][j] / (k[0] / 2.8) * (PI * q).sin()) } } }).collect();
                // strålarna bakom huvudet när munnen ler ("hela munnen ler" och "Där är dom!")
                let (egen_runda, u) = (t >= RUNDA[i] && t < RUNDA[i + 1], rad(t, 2. + 6. * i as f64));
                let ler = if t >= SLUT { mjuk((t - DOM[i] + 1.) / 0.35) } else if egen_runda { bana(i, u)[5] } else { 0. };
                // "tand för tand blir ren och vit": en liten gnista på varje tand strax efter att borsten gått förbi
                let runda4 = t >= RUNDA[3] && t < MUGGEN;
                let nar = if egen_runda { popp_vid(i) } else if runda4 { glans4(DJUR[i].n) } else { vec![] };
                let u = if runda4 { rad(t, 20.) } else { u };
                // i närbilden är gnistan liten och sitter i tandens övre hörn, så att den vita tanden syns
                let (gs, gd) = if let Tand(_) = utsnitt { (0.75, 0.6) } else { (1.6, 0.) };
                let pling: Vec<S<'a>> = { nar.iter().enumerate().map(|(j, uj)| { let (q, (c, hw)) = (((u - uj) * SLAG - 0.12) / 0.5, tand_plats(i, x, j)); let c = med(i, x, &l[i].0, &l[i].1, [c[0] + gd * hw, c[1] - gd * hw]);
                    if (0. ..1.).contains(&q) { stjarna(c[0], c[1], gs * hw * (PI * q).sin()) } else { Svgr::empty() } }).collect() };
                // bubblorna i de nära bilderna; i 116 bakom djuret (utom i närbilden på tänderna, där det fyller hela bilden)
                let bubb = if t < MUGGEN { bubblor(t) } else { Svgr::empty() };
                let (bakom, over) = if GARD && !matches!(utsnitt, Tand(_)) { (svgr!(<g transform={format!("translate({:.3} {:.3}) scale({:.5})", k[1] - 960. / k[0], k[2] - 540. / k[0], 1. / k[0])}>{bubb}</g>), Svgr::empty()) } else { (Svgr::empty(), bubb) };
                (k, [x, 600., 600., 420.], std::iter::once(if SKEN[i] { svgr!(<ellipse cx={x + 20.} cy="600" rx="330" ry="330" fill="url(#sken)" clip-path="url(#vagg)" />) } else { Svgr::empty() }).chain(std::iter::once(stralar(x, m[1] - 50., ler, t))).chain(std::iter::once(bakom)).chain(helbild(ctx, &l, k[0], t, Some(i))).chain(std::iter::once(svgr!(<g>{svep}{pling}</g>))).collect(),
                    over)
            }
            Tre | Runt => (if utsnitt == Tre { TRE } else { RUNT }, [960., 620., 820., 480.], [stralar(960., 560., mjuk((t - if t < SIST[0] { 156. } else { SIST[1] }) / 0.35), t), rumsbubblor(t), speglingar(ctx, &l, [0, 1, 2].map(|i| 960. + (i as f64 - 1.) * TRIO_D), TRE[0], t)].into_iter().chain([0, 2, 1].into_iter().map(|i| djur(ctx, i, 960. + (i as f64 - 1.) * TRIO_D, TRE[0], &l[i].0, &l[i].1, t))).collect(), Svgr::empty()),
        };
        // stjärnan från leendet till tandraden uppe i bild: en per runda, i runda 4 en från var och en. Två små följer efter.
        let till_raden: Vec<S<'a>> = (0..4).flat_map(|n| (0..if n == 3 { 3 } else { 1 }).flat_map(move |j| (0..3).map(move |svans| (n, j, svans)))).map(|(n, j, svans)| {
            let (i, q) = (if n == 3 { j } else { n }, (t - GLANS[n] - STJ[0] - 0.12 * j as f64 - 0.07 * svans as f64) / (STJ[1] - STJ[0]));
            if !(0. ..1.).contains(&q) { return Svgr::empty(); }
            let m = med(i, DJUR[i].x, &l[i].0, &l[i].1, gapet(i, DJUR[i].x).0);
            let (a, b, k) = ([(m[0] - cx) * z + 960., (m[1] - cy) * z + 540.], [1650. + 98. * (n as f64 - 1.5), 92.], 0.5 * q + 0.5 * mjuk(q));
            let pa = |c: usize, topp: f64| (1. - k).powi(2) * a[c] + 2. * (1. - k) * k * ((a[c] + b[c]) / 2. - topp) + k * k * b[c];
            gnista(pa(0, 0.), pa(1, 170.), [34., 18., 11.][svans] * (0.35 + 0.65 * (PI * q).sin()), "#ffd34d")
        }).collect();
        // titeln över öppningen (ingen egen introbild): två ord som klistermärken, ett per slag, och ut uppåt före första raden
        let titel = if t < 3.3 {
            let ord = |text: &'static str, x: f64, ankare: &'static str, mitt: f64, t0: f64| { let k = kl(0., 1., (t - t0) / 0.45);
                let rad = |fyll: &'static str, kant: f64| svgr!(<text x={x} y="178" font-family="Fredoka" font-weight="600" font-size="124" text-anchor={ankare} fill={fyll} stroke={fyll} stroke-width={kant} stroke-linejoin="round">{text}</text>);
                svgr!(<g transform={format!("translate({mitt} 135) scale({:.3}) translate({} -135)", mjuk(k) * (1. + 0.12 * (PI * k).sin()), -mitt)} opacity={kl(0., 1., 4. * k)}>
                    <g opacity="0.25" transform="translate(4 9)">{rad("#12383c", 30.)}</g>{rad("#ffffff", 30.)}<g filter="url(#korn)">{rad("#f0654a", 0.)}</g></g>) };
            svgr!(<g transform={format!("translate(0 {:.1})", -280. * mjuk((t - 2.6) / 0.6))}>{ord("Borsta", 872., "end", 697., T0)}{ord("tänderna", 906., "start", 1156., T0 + SLAG)}</g>)
        } else { Svgr::empty() };
        // mättnaden (Sanna 2026-12-24: "a bit more saturated video"): mättnad 1,22 och kontrast 1,04 kring mellangrått, över hela bilden
        let matt = { let (ms, mc, lum) = (1.22, 1.04, [0.213, 0.715, 0.072]);
            (0..3).map(|a| (0..3).map(|b| format!("{:.4}", mc * (lum[b] * (1. - ms) + if a == b { ms } else { 0. }))).collect::<Vec<_>>().join(" ") + &format!(" 0 {:.4}  ", 0.5 * (1. - mc))).collect::<String>() + "0 0 0 1 0" };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                <radialGradient id="ljus"><stop offset="0" stop-color="#f4fff2" stop-opacity="0.30" /><stop offset="0.55" stop-color="#f4fff2" stop-opacity="0.10" /><stop offset="1" stop-color="#f4fff2" stop-opacity="0" /></radialGradient>
                <linearGradient id="vaggfot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c5b60" stop-opacity="0" /><stop offset="1" stop-color="#1c5b60" stop-opacity="0.20" /></linearGradient>
                <linearGradient id="golv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e2c4" stop-opacity="0.25" /><stop offset="1" stop-color="#eed9b4" stop-opacity="0.75" /></linearGradient>
                <linearGradient id="golvskugga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d7f80" stop-opacity="0.08" /><stop offset="1" stop-color="#3d7f80" stop-opacity="0" /></linearGradient>
                <radialGradient id="sk"><stop offset="0" stop-color="#3b3024" stop-opacity="0.34" /><stop offset="0.6" stop-color="#3b3024" stop-opacity="0.16" /><stop offset="1" stop-color="#3b3024" stop-opacity="0" /></radialGradient>
                <radialGradient id="vinjett" gradientUnits="userSpaceOnUse" cx="960" cy="500" r="1150"><stop offset="0.6" stop-color="#12383c" stop-opacity="0" /><stop offset="1" stop-color="#12383c" stop-opacity="0.13" /></radialGradient>
                <filter id="mjuk" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="11" /></filter>
                <filter id="mjuk3" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3" /></filter>
                <radialGradient id="glod"><stop offset="0" stop-color="#f4fff2" stop-opacity="0.42" /><stop offset="1" stop-color="#f4fff2" stop-opacity="0" /></radialGradient>
                <radialGradient id="stral" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1000"><stop offset="0.15" stop-color="#f4fff2" stop-opacity="0.26" /><stop offset="1" stop-color="#f4fff2" stop-opacity="0" /></radialGradient>
                <filter id="korn" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4" result="k" />
                    <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.75 0.42" result="kk" />
                    <feComposite in="kk" in2="SourceAlpha" operator="in" result="vit" />
                    <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="vit" /></feMerge>
                </filter>
                <filter id="matt" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={matt} /></filter>
                <linearGradient id="vaggfarg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74bec0" /><stop offset="1" stop-color="#6cb8ab" /></linearGradient>
                <radialGradient id="sken"><stop offset="0" stop-color="#fdffe2" stop-opacity="0.75" /><stop offset="0.6" stop-color="#f4ffe6" stop-opacity="0.42" /><stop offset="1" stop-color="#f4fff2" stop-opacity="0" /></radialGradient>
                <filter id="krita" filterUnits="userSpaceOnUse" x={cx - 960. / z - 20.} y={cy - 540. / z - 20.} width={1920. / z + 40.} height={1080. / z + 40.} color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" result="v" />
                    <feDisplacementMap in="SourceGraphic" in2="v" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="d" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves={if z < 2. { "2" } else if z < 6. { "3" } else { "5" }} seed="11" result="k" />
                    <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  4. 0 0 0 -1.1" result="kk" />
                    <feComposite in="d" in2="kk" operator="in" />
                </filter>
                <filter id="armskugga" filterUnits="userSpaceOnUse" x="-100" y="0" width="1224" height="1100" color-interpolation-filters="sRGB">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" />
                    <feOffset in="b" dx="3" dy="8" result="o" />
                    <feColorMatrix in="o" type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.16  0 0 0 0 0.12  0 0 0 0.45 0" result="s" />
                    <feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <linearGradient id="spegelton" gradientUnits="userSpaceOnUse" x1="0" y1="907" x2="0" y2="1060"><stop offset="0" stop-color="#fff" stop-opacity="0.18" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></linearGradient>
                <mask id="spegel" maskUnits="userSpaceOnUse" x="0" y="817" width="1920" height="263"><rect y="817" width="1920" height="263" fill="url(#spegelton)" /></mask>
                <clipPath id="golvet"><rect y="818" width="1920" height="262" /></clipPath>
                <clipPath id="vagg"><rect width="1920" height="817" /></clipPath>
            </defs>
            <g filter="url(#matt)">
            <g transform={format!("scale({z}) translate({:.2} {:.2})", 960. / z - cx, 540. / z - cy)}>
                {rummet(ljus, [z, cx, cy])}
                {lager}
            </g>
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {over}
            {tandraden(t)}
            {till_raden}
            {titel}
            </g>
            {if t < SIST[0] { kritiris(t, 162.5, [1010., 640.]) } else { None }}
        </svg>)
    }
}

#[cfg(test)]
mod test {
    use super::*;
    /// Hela filmen ruta för ruta: armen som håller borsten får inte rycka (Sanna 2026-12-25, 0:41: "arm twiches oddly"). Kastet är
    /// menat snabbt, och vid ett klipp får armen byta läge.   cargo test --release [--features bondgard] armen -- --nocapture
    #[test]
    fn armen_rycker_inte() {
        let mut fel = 0;
        for i in 0..3 {
            let mut forra: Option<(f64, usize)> = None;
            let mut varst = (0., 0.);
            for n in 0..(KARTA[KARTA.len() - 1][1] * 30.) as usize {
                let t = scentid(n as f64 / 30.);
                let (f, p, _) = lage(i, t);
                let bild = BILDER.iter().filter(|b| b.0 <= t + 1e-6).count();
                let v = ARM_V[i] + p.armar[0] + f.armar[0];
                let haller = p.ovrigt.get("borste").and_then(|b| b.as_f64()).unwrap_or(0.) > 0.;
                if !haller || (KLINK[i] - NER - FLYG[i] - 0.6..KLINK[i]).contains(&t) { forra = None; continue; }
                if let Some((v0, b0)) = forra && b0 == bild {
                    let d = ((v - v0 + 180.).rem_euclid(360.) - 180.).abs();
                    if d > varst.0 { varst = (d, t); }
                    if d > ARM_MAX { fel += 1; let a = rikt(LUT); let ((cx, m), s) = (borst_mun(i, &f), faste(i)); let bm = delar::borst_mal(&p, cx, m);
                        println!("{} {t:.2} s: {d:.1}° på en ruta, vinkel {v:.1}, |g-s| {:.1}", DJUR[i].mapp, (bm[0] - BORST_L * a[0] - s[0]).hypot(bm[1] - BORST_L * a[1] - s[1])); }
                }
                forra = Some((v, bild));
            }
            println!("{}: värst {:.1}° på en ruta ({:.2} s)", DJUR[i].mapp, varst.0, varst.1);
        }
        assert_eq!(fel, 0, "borstarmen rycker");
    }
    /// grader per ruta: alligatorns jämna lyft på en halv sekund är 16, rycket var 75–121
    const ARM_MAX: f64 = 18.;
}
