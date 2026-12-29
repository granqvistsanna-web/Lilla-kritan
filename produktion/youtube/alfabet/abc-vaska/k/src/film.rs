//! ABC väska K – Älgen ska sova i skogen, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../packa-k/manus.md.
//! Fem slingor (karta, korv, tält som är fel, klocka, kudde), skogen med kojan, natten och morgonen.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const KARTA: SakTal = sak("karta.png", 420., 351., (210., 322.), (14., 235.), 0.68, None, &[]);
/// kartan upp och ner: samma grepp i bild när den är vriden ett halvt varv
const KARTA_UPP: SakTal = sak("karta.png", 420., 351., (210., 29.), (406., 116.), 0.68, None, &[]);
const KORV: SakTal = sak("korv.png", 420., 211., (210., 180.), (15., 90.), 0.68, None, &[]);
const PASE: SakTal = sak("pase.png", 420., 443., (210., 415.), (15., 290.), 0.62, None, &[]);
const KLOCKA: SakTal = sak("klocka.png", 400., 420., (200., 385.), (35., 290.), 0.62, None, &[]);
const KUDDE: SakTal = sak("kudde.png", 700., 540., (350., 505.), (20., 360.), 0.42, None, &[]);

const SLAG: &[Slag] = &[
    // öppningen
    slag("a1", Sidan, 5.2, &[(3.0, "Hej, älgen!")]),
    slag("a2", Sidan, 5.4, &[(0.4, "Älgen ska sova i skogen!"), (3.1, "Väskan är tom.")]),
    slag("a3", Kort, 8.6, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven K!")]),
    slag("a4", Sidan, 5.4, &[(0.5, "Bara saker på K får följa med.")]),
    // 1 kartan: älgen går med näsan i kartan rakt förbi väskan, och kartan är upp och ner
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 4.2, &[(0.4, "Vad letar älgen efter?")]),
    slag("1c", Sidan, 4.2, &[]),
    slag("1x", Sidan, 6.4, &[(0.5, "Oj! Älgen går åt fel håll.")]),
    slag("1d", Sidan, 2.6, &[(0.4, "En karta!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar karta på K?")]),
    slag("1f", Sidan, 2.6, &[(0.2, "Ja! Karta börjar på K.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.5, "Kartan ligger i väskan.")]),
    slag("1i", Sidan, 2.8, &[]),
    // 2 korven: det är älgens mage som låter
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.8, &[(0.4, "Vad hämtar älgen nu?")]),
    slag("2c", Sidan, 2.6, &[]),
    slag("2d", Sidan, 2.6, &[(0.4, "En korv!")]),
    slag("2x", Sidan, 5.6, &[(1.0, "Vad låter så?"), (3.5, "Det är älgens mage!")]),
    slag("2e", Sidan, 5.2, &[(0.5, "Börjar korv på K?")]),
    slag("2f", Sidan, 2.8, &[(0.2, "Ja! Korv börjar också på K.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.8, &[(1.5, "Korven ligger i väskan.")]),
    slag("2i", Sidan, 2.8, &[]),
    // 3 tältet: en liten påse som slår upp sig. Tält börjar på T
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 4.0, &[(0.5, "Vad är det som prasslar?")]),
    slag("3c", Sidan, 2.8, &[]),
    slag("3x", Sidan, 7.2, &[(4.7, "Oj! Vad stort det blev!")]),
    slag("3d", Sidan, 2.6, &[(0.4, "Ett tält!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar tält på K?")]),
    slag("3f", Sidan, 3.4, &[(0.3, "Nej. Tält börjar på T.")]),
    slag("3g", Sidan, 7.4, &[(0.4, "Tältet får stanna hemma.")]),
    // 4 klockan: tyst, och sedan ringer det
    slag("4q", Uppifran, 2.6, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 4.0, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 4.4, &[(2.4, "Nämen! Vad var det?")]),
    slag("4c", Sidan, 2.8, &[]),
    slag("4x", Sidan, 4.0, &[(1.5, "Nu är den tyst.")]),
    slag("4d", Sidan, 2.6, &[(0.4, "En klocka!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Klocka börjar på K.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.8, &[(1.5, "Klockan ligger i väskan.")]),
    slag("4i", Sidan, 2.8, &[]),
    // 5 kudden: en fjäder landar på nosen
    slag("5q", Uppifran, 4.6, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 4.2, &[(0.9, "Var kommer alla fjädrar ifrån?")]),
    slag("5c", Sidan, 2.6, &[]),
    slag("5x", Sidan, 6.2, &[(1.8, "En fjäder på nosen!")]),
    slag("5d", Sidan, 2.6, &[(0.4, "En kudde!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Kudde börjar på K.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.8, &[(1.5, "Kudden ligger i väskan.")]),
    slag("5i", Sidan, 2.8, &[]),
    // väskan är full och ringer, vägen dit
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Karta."), (3.6, "Korv."), (4.8, "Klocka."), (6.0, "Kudde."), (7.3, "Alla börjar på K!")]),
    slag("f2", Sidan, 7.0, &[(1.1, "Väskan är full.")]),
    slag("f3", Sidan, 4.4, &[(1.2, "Nu går älgen till skogen.")]),
    // skogen: kväll, kritan ritar kojan, natt och morgon
    slag("g1", Sidan, 5.4, &[(3.9, "Framme!")]),
    slag("g2", Sidan, 6.2, &[(0.5, "Men var ska älgen sova?"), (3.6, "Tältet är ju hemma.")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på K."), (3.4, "Hmm."), (4.9, "Vad blir det?")]),
    slag("g4", Sidan, 6.1, &[(0.5, "En koja!"), (2.3, "Koja börjar på K."), (4.4, "Tack, kritan!")]),
    slag("g5", Sidan, 5.6, &[(0.9, "Karta."), (2.2, "Korv."), (3.5, "Klocka.")]),
    slag("g6", Sidan, 3.0, &[(0.6, "Och en kudde!")]),
    slag("g7", Sidan, 7.0, &[]),
    slag("n1", Sidan, 4.0, &[(0.7, "God natt, älgen.")]),
    slag("g8", Sidan, 7.4, &[(2.6, "God morgon, älgen!")]),      // här klipps filmen i en mix
    // K:et i helbild och hej då
    slag("h1", Kort, 11.0, &[(0.3, "Bokstaven K."), (2.2, "Karta."), (3.4, "Korv."), (4.6, "Klocka."), (5.8, "Kudde."), (7.0, "Koja."), (8.6, "Alla börjar på K!")]),
    slag("h2", Sidan, 6.2, &[(0.5, "Hej då, älgen!"), (2.8, "Hej då, K!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-k",
    vagg: "#FCEFBF", golv: "#FEF8E2", list: "#EBD594", skugga: "#6B4A12", farg: "#8B4A7E", linje: "#6E3763",      // ljusgult, en ljus ton av väskan (Sanna 2026-12-25: "set in yellow")
    toner: ["abc-k-recept-3/x-glad.m4a", "abc-k-recept-3/x-ja.m4a", "abc-k-recept-3/x-nej.m4a", "abc-k-recept-3/x-hejda.m4a"],
    huvud: [-95., -200., 36., 46.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [290., 198., 443., 177.5], plagg_under: true,      // pannlampan: ansiktet ovanpå, så att höjda ögonbryn syns
    ting: [
        Ting { bild: "karta", wh: [420., 351.], ord: "karta", tal: &KARTA, v: -10., ut: 1., hand: [940., 450.], slapp: [920., 440.] },
        Ting { bild: "korv", wh: [420., 211.], ord: "korv", tal: &KORV, v: -14., ut: -1., hand: [940., 480.], slapp: [920., 470.] },
        Ting { bild: "talt", wh: [900., 793.], ord: "tält", tal: &PASE, v: 0., ut: 1., hand: [1400., 660.], slapp: [1400., 660.] },
        Ting { bild: "klocka", wh: [400., 420.], ord: "klocka", tal: &KLOCKA, v: -10., ut: -1., hand: [940., 440.], slapp: [920., 430.] },
        Ting { bild: "kudde", wh: [700., 540.], ord: "kudde", tal: &KUDDE, v: -10., ut: 1., hand: [940., 450.], slapp: [920., 440.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[2, 3, 4, 5],
    charm: true, bonk: true, ute_kam: [960., 470., 0.85], vaska_ute: 190., alg_ute: 720.,
    ritad: Ritad { bild: "koja.png", wh: [1200., 860.], skala: 0.66, x: KOJA_X, fot: MARK - 34., ord: "koja", kontur: include_str!("../data/koja-kontur.json"), vanta: [-40., -350.], farg: "#7A4522" },
    hopp: &[Hopp { i: 1, slag: "g5", s: 0.8, mal: [1850., MARK + 82.], b: 240., hojd: 800. }, Hopp { i: 2, slag: "g5", s: 2.1, mal: [1966., STUBBE_Y], b: 200., hojd: 800. },
            Hopp { i: 4, slag: "g5", s: 3.4, mal: [1798., STUBBE_Y], b: 165., hojd: 800. }],
};

// ---- måtten ----
const PA_MAGEN: [f64; 2] = [110., 20.];   // armarnas höjd med saken framför magen, och uppe under ögonen
const TALT_X: f64 = 1410.;                // tältet, och älgen till vänster om det
const TALT_B: f64 = 600.;
const BREDVID: f64 = 960.;
const SLAR_UPP: f64 = 3.9;                // s in i 3x då tältet slår upp sig
const SKJUT: [f64; 2] = [2.1, 4.3];       // s in i 3g då älgen skjuter ut det
const KOJA_X: f64 = 1330.;
const STUBBE_X: f64 = 1900.;
const STUBBE_Y: f64 = 718.;               // det som står på stubben
const KUDDE_B: f64 = 420.;                // kudden ur väskan när den landar: bredden, och hur mycket den plattas till. Sedan pöser den upp till golvkudden
const KUDDE_PLATT: f64 = 0.5;
const MADRASS: [f64; 2] = [1000., 386.];  // golvkudden, den tjocka madrassen från 109 (Sanna 2026-12-26: "use the madrass bed kudde")
const MADRASS_B: f64 = 840.;
const SANG_X: f64 = 1300.;                // dess mitt: lite till vänster om kojans, så att kartan får plats
const KUDDE_FOT: f64 = MARK + 36.;
const PA_KUDDEN: f64 = 104.;              // så högt älgen sitter och ligger: mitt på madrassens ovansida
const BREDVID_KUDDEN: f64 = 800.;          // där älgen hoppar från
const SLACK: f64 = 6.7;                   // s in i g7 då lampan släcks
const PUST: f64 = 3.3;                    // s in i 5x då älgen blåser

/// ringningarna: [start, slut] (högst 1,6 s): utanför bild, i handen, inne i väskan och på morgonen
fn ringer(m: &M) -> [[f64; 2]; 4] {
    [[m.t0("4b") + 1.5, m.t0("4b") + 2.9], [m.t0("4c") + 1.7, m.t0("4x") + 0.7], [m.t0("f2") + 2.8, m.t0("f2") + 4.1], [m.t0("g8") + 0.4, m.t0("g8") + 1.9]]
}
fn ring(m: &M, t: f64, i: usize) -> f64 { let [a, b] = ringer(m)[i]; stund(t, a, b, 0.12) }
fn skaka(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }

/// på kudden: sitter (tl från att den sätter sig)
fn pa_kudden((f, mut p): Fp, lyft: f64) -> Fp { p.golv = vec![lyft / ES, PA_KUDDEN / ES, 0.45]; (f, p) }
/// blicken, efter att uttrycket är satt: uttrycket har sin egen blick och skriver annars över den
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
/// sover på madrassen: helt på sidan, så att huvudet vilar mot den (motorns ligg stannar på 76 grader, och då hänger huvudet i luften)
const LIGG: f64 = 1.24;
fn sover(tl: f64) -> Fp { let (f, mut p) = sover_pa_kudde(tl); p.ligg *= LIGG; (f, p) }
fn sitter(t: f64) -> Fp { let (f, p) = satta_sig(&param("glad"), &p0(), 9., 0.9, false); pa_kudden((blinka(f, t), p), PA_KUDDEN) }

/// fjädrarna som singlar in i den tomma bilden (5b) och lägger sig på golvet: [x, y, grader, bredd]
fn fjadrar(s: f64) -> Vec<[f64; 4]> {
    const F: [[f64; 5]; 6] = [[0.5, 1500., 300., 1560., 20.], [0.9, 1250., 200., 1180., 44.], [1.2, 1700., 420., 1740., 60.], [1.5, 1000., 260., 960., 30.], [1.9, 1420., 180., 1380., 74.], [2.2, 1650., 260., 1600., 36.]];
    F.iter().enumerate().filter(|(_, f)| s > f[0]).map(|(i, &[a, x0, y0, x1, dy])| {
        // in från höger i en båge, sedan ner i mjuka svängar
        let (inn, ner) = (e(s, a, a + 0.8), kl(0., 1., (s - a - 0.6) / 2.2)); let i = i as f64;
        let sving = (2. * PI * 0.55 * (s - a) + i).sin() * (1. - ner * ner);
        [mix(2050., mix(x0, x1, ner), inn) + 60. * sving * inn, mix(mix(y0 + 160., y0, inn), MARK + dy, ner), 24. * sving - 20. * (1. - ner) + (14. + 9. * i) * ner, 118. + 8. * (i % 3.)]
    }).collect()
}
/// fjädern som följer efter älgen, landar på nosen och blåses bort över hornen: [x, y, grader]
fn fjader(m: &M, t: f64) -> Option<[f64; 3]> {
    const NOS: [f64; 2] = [HEMMA + 2., 484.];
    let (c, x) = (t - m.t0("5c") - 0.9, t - m.t0("5x"));
    if c < 0. || x > PUST + 1.7 { return None; }
    Some(if x < PUST { let u = kl(0., 1., c / 3.1); let sving = (2. * PI * 0.5 * c).sin() * (1. - u);      // landar 1,4 s in i 5x
            [mix(2050., NOS[0], 1. - (1. - u) * (1. - u)) + 70. * sving, mix(150., NOS[1], u * u) + 3. * puls(x, 1.4, 1.7), mix(-30., 38., u) + 26. * sving + 2. * (2. * PI * 0.5 * x).sin() * e(x, 1.5, 1.8)] }
        else { let u = (x - PUST) / 1.7; [NOS[0] + 90. * (2. * PI * 0.8 * u).sin() + 460. * u * u, NOS[1] - 980. * (1. - (1. - u) * (1. - u)), 38. + 150. * u] })
}
fn fjaderbild<'a>(ctx: &FFramesContext<'a, '_>, [x, y, v]: [f64; 3], b: f64) -> Svgr<'a> { bild(ctx, "fjader.png", [300., 252.], x, y, b, v, [1., 1.], 1.) }

pub struct K;
/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-algen-ska-sova-i-skogen", "03-vaskan-ar-tom", "04-kritan-ritar-en-bokstav", "05-bokstaven-ka", "06-bara-saker-pa-ka-far-folja", "07-vad-letar-algen-efter", "08-oj-algen-gar-at-fel-hall", "09-en-karta", "10-borjar-karta-pa-ka", "11-ja-karta-borjar-pa-ka", "12-kartan-ligger-i-vaskan", "13-vad-hamtar-algen-nu", "14-en-korv", "15-vad-later-sa", "16-det-ar-algens-mage", "17-borjar-korv-pa-ka", "18-ja-korv-borjar-ocksa-pa-ka", "19-korven-ligger-i-vaskan", "20-vad-ar-det-som-prasslar", "21-oj-vad-stort-det-blev", "22-ett-talt", "23-borjar-talt-pa-ka", "24-nej-talt-borjar-pa-te", "25-taltet-far-stanna-hemma", "26-vad-fattas-har", "27-namen-vad-var-det", "28-nu-ar-den-tyst", "29-en-klocka", "30-klocka-borjar-pa-ka", "31-klockan-ligger-i-vaskan", "32-och-vad-fattas-har", "33-var-kommer-alla-fjadrar-ifran", "34-en-fjader-pa-nosen", "35-en-kudde", "36-kudde-borjar-pa-ka", "37-kudden-ligger-i-vaskan", "38-vad-ligger-i-vaskan", "39-karta", "40-korv", "41-klocka", "42-kudde", "43-alla-borjar-pa-ka", "44-vaskan-ar-full", "45-nu-gar-algen-till-skogen", "46-framme", "47-men-var-ska-algen-sova", "48-taltet-ar-ju-hemma", "49-kritan-ritar-nagot-pa-ka", "50-hmm", "51-vad-blir-det", "52-en-koja", "53-koja-borjar-pa-ka", "54-tack-kritan", "39-karta", "40-korv", "41-klocka", "55-och-en-kudde", "56-god-natt-algen", "57-god-morgon-algen", "58-bokstaven-ka", "39-karta", "40-korv", "41-klocka", "42-kudde", "59-koja", "43-alla-borjar-pa-ka", "60-hej-da-algen", "61-hej-da-ka"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-1", 0.77), ("2i", 0.5, "alg-hihi/alg-hihi-2", 1.01), ("3a", 0.3, "alg-hmm/alg-hmm-2", 1.00), ("3g", 2.4, "alg-hmpf/alg-hmpf-2", 0.69), ("4i", 0.5, "alg-hihi/alg-hihi-3", 1.76), ("f2", 3.0, "alg-suck/alg-suck-1", 0.87)];

impl Bokstav for K {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-k", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }

    fn small(&self, m: &M) -> Vec<f64> { [("1b", 2.6), ("2b", 1.2), ("3x", SLAR_UPP), ("4b", 1.5), ("f2", 2.8)].map(|(id, s)| m.t0(id) + s).to_vec() }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        // ljuskäglan sveper förbi bokstaven, som kisar
        if id == "2b" { return Min { blick: Some(0.6), kisar: stund(s, 1.55, 2.75, 0.2), ..Min::default() }; }
        match id { "n1" => Min { blick: Some(0.), blundar: true, ..Min::default() }, "4b" => Min { hopp: 34. * skaka(s, 1.6).abs() * ring(m, t, 0), blick: Some(if s < 1.5 { 0.9 * (2. * PI * 0.4 * s).sin() } else { -0.5 }), ..Min::default() }, "g7" => Min { blick: Some(0.7), ..Min::default() }, _ => Min::default() }
    }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id {
            "2x" => Some([HEMMA - 40., 560., 1.4]),
            "3d" => Some([1230., 640., 1.4]),                // hela tältet, älgen i kanten
            "3f" => Some([BREDVID, 480., 1.8]),
            "4x" => Some([HEMMA, 540., 1.45]),
            "5x" => Some([HEMMA, 420., 1.5]),
            _ => None,
        }
    }
    /// sakerna flyger som sig själva: kartan fladdrar, korven snurrar inte lika långt, kudden seglar mjukt
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i { 1 => [0., -26. * (3. * PI * u).sin() * k, 26. * (4. * PI * u).sin() * k], 5 => [0., -46. * k, 60. * u], _ => [0.; 3] }
    }
    /// och landar som sig själva: korven gungar, klockan skakar till på sitt pling, kudden sjunker in, kartan rätar ut sig
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        let ut = |hz: f64, tid: f64| if s > 0. { (2. * PI * hz * s).sin() * (1. - kl(0., 1., s / tid)) } else { 0. };
        match i { 1 => [0., 0., 7. * ut(1.8, 1.1)], 2 => [0., 0., 16. * ut(1.4, 1.5)], 4 => [0., 0., if s > 0.5 { 7. * skaka(s, 8.) * (1. - kl(0., 1., (s - 0.5) / 0.6)) } else { 0. }], 5 => [0., 9. * puls(s, 0., 0.9), 0.], _ => [0.; 3] }
    }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { (i == 4).then_some(("ding-1", 0.5)) }
    /// klockan ringer inne i väskan: den skuttar
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] { let k = ring(m, t, 2) + 0.6 * ring(m, t, 0); [1.6 * skaka(t, 9.) * k, 20. * skaka(t, 2.6).abs() * k] }
    fn sakens_ror(&self, m: &M, t: f64, i: usize) -> [f64; 3] { if i == 4 { let k = ring(m, t, 3); [0., -20. * skaka(t, 3.2).abs() * k, 7. * skaka(t, 9.) * k] } else { [0.; 3] } }

    /// lampan lyser från att älgen springer iväg första gången tills den ska sova
    fn plagget<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let k = e(t, m.t0("1a") + 0.6, m.t0("1a") + 0.7) * (1. - e(t, m.t0("g7") + SLACK, m.t0("g7") + SLACK + 0.08));
        svgr!(<g>{plagg}<g opacity={k}>
            <radialGradient id="lampsken" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFF6B8" stop-opacity="0.85" /><stop offset="38%" stop-color="#FFF1A0" stop-opacity="0.45" /><stop offset="100%" stop-color="#FFF1A0" stop-opacity="0" /></radialGradient>
            <circle cx="506" cy="261" r="118" fill="url(#lampsken)" /><circle cx="506" cy="261" r="36" fill="#FFFBE0" opacity="0.9" /></g></g>)
    }
    /// ljuskäglan när älgen letar utanför bild: en svag ljus form som sveper över väggen, bakom väskan
    fn pa_vaggen<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t);
        let Some((i, b'b')) = slinga(sl.id) else { return Svgr::empty() };
        let sida = m.f.ting[i - 1].ut;
        let k = stund(s, 0.05, sl.d, 0.35);
        let w = 2. * PI * 0.24 * s + i as f64;
        // korvens slinga: ljuset når bokstaven i hörnet mitt i svepet
        let (cx, cy, rx, ry) = if i == 2 { let k = stund(s, 1.0, 3.3, 0.8); (mix(800. + 60. * w.sin(), 215., k), mix(390., 215., k), 215., 190.) } else { (960. + 250. * sida + 420. * w.sin(), 330. + 90. * (1.3 * w).cos(), 215., 190.) };
        let ox = 960. + 1250. * sida;
        svgr!(<g opacity={k}>
            <clipPath id="vagg"><rect x="-500" y="-500" width="3000" height={500. + GOLVKANT - 4.} /></clipPath>
            <radialGradient id="kagla" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" /><stop offset="72%" stop-color="#FFFEF4" stop-opacity="0.8" /><stop offset="100%" stop-color="#FFFDEB" stop-opacity="0.25" /></radialGradient>
            <g clip-path="url(#vagg)">
                <path d={format!("M{ox} 470 L{cx} {:.1} L{cx} {:.1} L{ox} 530Z", cy - ry * 0.98, cy + ry * 0.98)} fill="#FFFEF4" opacity="0.42" />
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#kagla)" /></g></g>)
    }

    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let uppner = |(f, mut p): Fp| { p.sak_v = 180.; (f, p) };
        let (x, fp, sak): Alg = match id {
            // kartan: med näsan i den (upp och ner), rakt förbi väskan och ut
            "1c" => { let g = gang(s, UTE_V, UTE_H + 60., 4.2, 0., 0., 112.5, 1.); let (f, mut p) = g.3; p.bas.gang = 0.; let mut f = byt(f, "tanker", 1.); f.titt[1] = 14.;      // ögonen i kartan
                (g.0, uppner(fram_haller((f, p), PA_MAGEN, 1., true)), Some(&KARTA_UPP)) }
            // hornen tittar fram i kanten, älgen kommer tillbaka, ser på kartan och vänder den rätt
            "1x" => {
                const VANDER: f64 = 1560.;
                let x = if s < 2.1 { mix(UTE_H, 2060., e(s, 1.1, 1.6)) } else if s < 4.4 { fard(s - 2.1, 2060., VANDER, 1.1, 0.4, 0.4) } else { fard(s - 4.4, VANDER, HEMMA, 1.0, 0.4, 0.4) };
                if s < 0.9 { return Some(None); }
                let (f, mut p) = if (2.1..3.2).contains(&s) { gang(s - 2.1, 2060., VANDER, 1.1, 0.4, 0.4, 112.5, 1.).3 } else if (4.4..5.4).contains(&s) { gang(s - 4.4, VANDER, HEMMA, 1.0, 0.4, 0.4, 112.5, 1.).3 }
                    else if s < 2.1 { star_fp(-0.35, [-11., 0.], t) } else { let ner = stund(s, 3.2, 4.1, 0.15); star_fp(0., [0., 11. * ner], t) };
                p.bas.gang = 0.;
                let fp = min(min((f, p), "overraskad", stund(s, 1.1, 2.6, 0.15)), "jatteglad", e(s, 3.95, 4.1));
                let upp = 1. - 0.85 * e(s, 1.6, 2.4);
                if s < 3.35 { (x, uppner(fram_haller(fp, PA_MAGEN, upp, true)), Some(&KARTA_UPP)) }
                else if s < 3.85 { let (f, mut p) = fram_haller(fp, PA_MAGEN, upp, true); p.bas.hall[0] = 0.; (x, (f, p), None) }      // kartan vrids i hemma()
                else { let (f, mut p) = fram_haller(fp, PA_MAGEN, upp, true); p.sak_v = 0.; (x, (f, p), Some(&KARTA)) }
            }
            // magen kurrar: älgen stelnar till, ser åt båda håll, ser ner på magen och fnissar
            "2x" => {
                let bl = lin(s, &[(0.8, 0.), (1.0, -1.), (1.5, -1.), (1.7, 1.), (2.2, 1.), (2.4, 0.)]);
                let ner = stund(s, 2.9, 4.1, 0.2);
                let (f, mut p) = haller(ser(min(min(star_fp(0.4 * bl, [0., 0.], t), "overraskad", stund(s, 0.45, 3.9, 0.15)), "jatteglad", e(s, 3.9, 4.05)), [15. * bl, 15. * ner], e(s, 0.5, 0.8)), 50., 1., v);
                for a in [0.3, 2.3] { let k = stund(s, a, a + 1.4, 0.2); p.bas.bred += 0.05 * skaka(s, 4.) * k; p.bas.strack += (0.02 - 0.035 * skaka(s, 4.)) * k; }
                p.bas.upp -= 0.5 * ner; fniss(&mut p, s, stund(s, 4.0, 5.4, 0.2));
                (HEMMA, (f, p), Some(&KORV))
            }
            // tältpåsen: framför magen, ner på golvet, och älgen backar
            "3c" => if s < 2.1 { let g = gang(s, UTE_H, HEMMA, 2.1, 0.25, 0.5, 130., 1.); let (f, mut p) = g.3; p.bas.gang = 0.; (g.0, fram_haller((f, p), PA_MAGEN, 0.2, true), Some(&PASE)) }
                    else { (HEMMA, fram_haller(min(star_fp(0., [0., 0.], t), "jatteglad", e(s, 2.1, 2.4)), PA_MAGEN, 0.2, true), Some(&PASE)) },
            "3x" => {
                if s < 0.9 { let (f, mut p) = fram_haller(star_fp(0., [0., 9. * e(s, 0.1, 0.4)], t), PA_MAGEN, 0.2 - 0.4 * e(s, 0.4, 0.85), true); p.bas.strack -= 0.07 * e(s, 0.4, 0.85); (HEMMA, (f, p), Some(&PASE)) }
                else {
                    let bakat = |s: f64| HEMMA + BREDVID - fard(s, BREDVID, HEMMA, 1.1, 0.3, 0.3);
                    let (f, mut p) = if (1.2..2.3).contains(&s) { gang(s - 1.2, BREDVID, HEMMA, 1.1, 0.3, 0.3, 100., 0.8).3 } else { star_fp(0.45 * e(s, 0.9, 1.1), [12., 7. - 5. * e(s, SLAR_UPP, SLAR_UPP + 0.2)], t) };
                    p.bas.strack -= 0.07 * (1. - e(s, 0.9, 1.15));
                    let h = s - SLAR_UPP; let luft = kl(0., 1., (h - 0.05) / 0.5);
                    p.bas.lyft -= 4. * 110. * luft * (1. - luft); p.bas.strack -= 0.06 * puls(h, 0.55, 0.9);
                    (bakat(kl(0., 1.1, s - 1.2)), min(min((f, p), "nyfiken", stund(s, 2.4, SLAR_UPP, 0.2)), "overraskad", e(h, 0., 0.12)), None)
                }
            }
            "3d" => (BREDVID, min(star_fp(0.45, [12., 0.], t), "jatteglad", e(s, 0.2, 0.5)), None),
            "3e" => { let j = m.f.ja_s[2]; (BREDVID, min(bl(star_fp(0.45, [12., 0.], t), m.pa_market(t), e(s, 1.6, 2.1)), "skeptisk", e(s, j + 0.5, j + 0.8)), None) }
            "3f" => (BREDVID, bas(min(star_fp(0., [0., 0.], t), "skeptisk", 1.), |f, p| R.skaka_huvud(f, p, s - 0.9, 1.7, 2.)), None),
            // tältet får stanna hemma: älgen ser på det och på väskan, skjuter det framför sig ut, kommer tillbaka och rycker på sig
            "3g" => {
                let [a, b] = SKJUT;
                if s < b { let bl = lin(s, &[(0.2, 1.), (0.9, 1.), (1.15, -1.), (1.6, -1.), (1.85, 1.)]);
                    let (x, (f, mut p)) = if s < a { (BREDVID, star_fp(0.45 * bl, [12. * bl, 3.], t)) } else { let g = gang(s - a, BREDVID, 2560., b - a, 0.5, 0., 100., 1.); (g.0, g.3) };
                    p.bas.gang = 0.; p.bas.luta += 4. * e(s, a - 0.1, a + 0.4);
                    (x, min((f, p), "ledsen", stund(s, 0.3, 1.9, 0.2)), None) }
                else if s < 4.7 { return Some(None); }
                else if s < 6.2 { let (x, fp) = springer(s - 4.7, UTE_H, HEMMA, 1.5, 0.5, None, t); (x, fp, None) }
                else { let (f, mut p) = min(star_fp(0., [0., 0.], t), "jatteglad", e(s, 6.5, 6.7)); p.bas.strack += 0.045 * puls(s, 6.25, 6.7) - 0.03 * puls(s, 6.65, 7.0); (HEMMA, bas(bas((f, p), |f, p| R.satt(f, p, 0, 52., stund(s, 6.2, 6.95, 0.2))), |f, p| R.satt(f, p, 1, 52., stund(s, 6.2, 6.95, 0.2))), None) }
            }
            // klockan ringer i handen så att hela älgen skakar
            "4c" if s >= 1.7 => { let k = ring(m, t, 1);
                let (f, mut p) = haller(min(star_fp(-0.2, [-10., -6.], t), "overraskad", e(s, 1.7, 1.85)), 48. + 4. * skaka(s, 7.) * k, 1., v + 7. * skaka(s, 9.) * k);
                p.bas.luta += 1.2 * skaka(s, 8.) * k; (HEMMA + 4. * skaka(s, 9.) * k, (f, p), Some(&KLOCKA)) }
            // den trycks mot magen, tystnar, och älgen pustar ut
            "4x" => { let k = ring(m, t, 1); let tryck = e(s, 0.45, 0.75);
                let (f, mut p) = fram_haller(min(min(star_fp(0., [0., 9. * stund(s, 0.2, 1.4, 0.2)], t), "overraskad", 1. - e(s, 1.0, 1.15)), "jatteglad", e(s, 2.7, 2.9)), PA_MAGEN, -0.25 * tryck, true);
                p.sak_v = 6. * skaka(s, 9.) * k; p.bas.luta += 1.2 * skaka(s, 8.) * k; p.bas.strack += -0.05 * puls(s, 0.4, 0.95) + 0.05 * puls(s, 1.3, 2.0) - 0.05 * puls(s, 1.9, 2.7);
                (HEMMA + 4. * skaka(s, 9.) * k, (f, p), Some(&KLOCKA)) }
            // fjädern på nosen: älgen tittar på den, tar sats och blåser
            "5x" => { let pa = stund(s, 1.4, PUST + 0.1, 0.15);
                let upp = stund(s, PUST + 0.15, PUST + 1.7, 0.2);
                let fp = min(min(star_fp(0., [-6. * (1. - e(s, 0.9, 1.4)) + 5. * upp, 13. * pa - 8. * (1. - e(s, 0.6, 1.4)) - 11. * upp], t), "forvanad", stund(s, 1.4, PUST + 0.5, 0.12)), "jatteglad", e(s, PUST + 1.2, PUST + 1.5));
                let (f, mut p) = haller(fp, 50., 1., v);
                p.bas.strack += 0.05 * e(s, PUST - 0.7, PUST - 0.1) * (1. - e(s, PUST, PUST + 0.25)) - 0.04 * puls(s, PUST, PUST + 0.6); p.bas.lyft -= 10. * puls(s, PUST, PUST + 0.35);
                fniss(&mut p, s, stund(s, PUST + 1.4, 6.0, 0.2));
                (HEMMA, (f, p), Some(&KUDDE)) }
            // klockan ringer inne i väskan: älgen hoppar till, går fram och klappar på den
            "f2" => {
                const VID: f64 = 1120.;
                let (x, (f, mut p)) = if (3.7..4.5).contains(&s) { let g = gang(s - 3.7, HEMMA, VID, 0.8, 0.3, 0.3, 90., 0.8); (g.0, g.3) } else if (5.7..6.5).contains(&s) { let g = gang(s - 5.7, VID, HEMMA, 0.8, 0.3, 0.3, 90., 0.8); (g.0, g.3) }
                    else { (if (4.5..5.7).contains(&s) { VID } else { HEMMA }, m.pa_vaskan(1. - e(s, 5.4, 5.7), t)) };
                let luft = kl(0., 1., (s - 2.85) / 0.45); p.bas.lyft -= 4. * 90. * luft * (1. - luft);
                let klapp = puls(s, 4.45, 4.9) + puls(s, 4.9, 5.35);
                let fp = min(min(min((f, p), "jatteglad", stund(s, 1.9, 2.8, 0.2)), "overraskad", stund(s, 2.8, 4.4, 0.12)), "jatteglad", e(s, 5.0, 5.3));
                let (f, mut p) = fp; p.rack[0] = stund(s, 4.2, 5.7, 0.25); p.mal[0] = [186., 468. + 82. * klapp]; p.bas.luta -= 2.5 * klapp;      // handen på lockets kant
                (x, (f, p), None)
            }
            // skogen: ser efter sakerna som hoppar, och kudden
            "g5" | "g6" => { let s = if id == "g5" { s } else { s + 5.6 };
                let k = [0.8, 2.1, 3.4, 6.0].iter().map(|a| stund(s, *a + 0.35, *a + 1.3, 0.25)).sum::<f64>().min(1.);
                (m.f.alg_ute, min(star_fp(mix(-0.45, 0.45, k), [mix(-12., 13., k), mix(3., -3., k)], t), "jatteglad", e(s, 0.9, 1.1)), None) }
            // upp på kudden, sätter sig, blundar och lägger sig
            "g2" => { let v = lin(s, &[(0.5, 0.), (0.9, 1.), (1.9, 1.), (2.4, -1.), (3.3, -1.), (3.8, 0.)]);
                (m.f.alg_ute, ser(min(star_fp(0.45 * v, [0., 0.], t), "nyfiken", e(s, 0.4, 0.55)), [15. * v, 0.], 1.), None) }
            "g7" => if s < 1.2 { let g = gang(s, m.f.alg_ute, BREDVID_KUDDEN, 1.2, 0.3, 0.3, 100., 1.); (g.0, g.3, None) }
                    else { let tl = s - 2.9; let u = kl(0., 1., (s - 1.6) / 0.75);
                        let (f, mut p) = bl(star_fp(0.4 * (1. - e(s, 2.1, 2.6)), [0., 3.], t), sover(tl.max(0.)), e(tl, 0., 0.3));
                        p.bas.strack -= 0.07 * puls(s, 1.25, 1.65) + 0.05 * puls(s, 2.3, 2.65);
                        let (f, mut p) = pa_kudden(min(min((f, p), "glad", 1.), "sover", e(tl, 1.9, 2.05)), PA_KUDDEN * u + 4. * 110. * u * (1. - u));
                        p.golv[1] *= e(u, 0.35, 0.7); p.golv[2] = mix(1., 0.45, u);
                        (mix(BREDVID_KUDDEN, SANG_X, u), (f, p), None) },
            "n1" => (SANG_X, pa_kudden(sover(s + 4.1), PA_KUDDEN), None),
            // klockan ringer: älgen sätter sig upp med stora ögon, blir glad, och magen kurrar
            "g8" => { let tl = mix(3.6, 1.62, e(s, 0.95, 1.75));
                if s < 1.75 { let (f, p) = sover(if s < 0.95 { s + 8.1 } else { tl }); (SANG_X, pa_kudden(min((f, p), "overraskad", e(s, 0.9, 1.05)), PA_KUDDEN), None) }
                else { let mot = stund(s, 5.0, 7.4, 0.25); let ner = stund(s, 4.4, 5.1, 0.2);
                    let (f, p) = sitter(t); let (r, _) = star_fp(0., [0., 0.], t);
                    let (mut f, mut p) = min(min(({ let mut f = f; f.titt = r.titt; f }, p), "overraskad", 1. - e(s, 2.3, 2.5)), "jatteglad", stund(s, 2.4, 4.1, 0.15) + e(s, 6.1, 6.25));
                    f.titt = [15. * mot, 15. * ner * (1. - mot) + 6. * mot];
                    p.bas.rikt += 0.5 * mot; p.bas.strack += 0.05 * puls(s, 1.75, 2.2); let k = stund(s, 4.0, 5.2, 0.2); p.bas.bred += 0.05 * skaka(s, 4.) * k; p.bas.strack -= 0.035 * skaka(s, 4.) * k; p.bas.upp -= 0.4 * ner;
                    fniss(&mut p, s, stund(s, 6.1, 7.2, 0.2)); (SANG_X, (f, p), None) } }
            "h2" => (SANG_X, vinka(min(sitter(t), "jatteglad", stund(s, 0.3, 2.6, 0.3)), s - 0.5, stund(s, 0.5, 5.9, 0.4)), None),
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        // kartan vrids rätt framför magen
        if id == "1x" && (3.35..3.85).contains(&s) { let u = e(s, 3.35, 3.85); let x = KARTVRID; l.fram.push(sakbild(ctx, &m.f.ting[0], x[0], x[1] + 14. * puls(s, 3.35, 3.85), KARTA.w * KARTA.skala * ES, 180. + 180. * u, [1., 1.])); }
        // tältet: påsen på golvet som vickar, och tältet som slår upp sig ur den
        let talt = |x: f64, sx: f64, sy: f64| { let tg = &m.f.ting[2]; let h = TALT_B * tg.wh[1] / tg.wh[0];
            svgr!(<g>{m.skugga(x, MARK + 8., TALT_B * 0.47 * sx, 14., 0.13)}{bild(ctx, "talt.png", tg.wh, x, MARK + 12. - h * sy / 2., TALT_B, 0., [sx, sy], 1.)}</g>) };
        match id {
            "3x" if s >= 0.9 && s < SLAR_UPP => {
                let b = PASE.w * PASE.skala * ES; let h = b * PASE.h / PASE.w; let u = kl(0., 1., (s - 0.9) / 0.4);
                let duns = puls(s, 1.3, 1.6); let vick = stund(s, 2.4, 2.9, 0.1) + 1.4 * stund(s, 3.2, 3.6, 0.1);
                let (x, y) = (mix(HEMMA, TALT_X, u), mix(PASE_Y, MARK + 8. - h / 2., u) - 4. * 15. * u * (1. - u));
                l.fram.push(svgr!(<g>{(u >= 1.).then(|| m.skugga(x, MARK + 8., b * 0.4, 9., 0.13))}<g transform={format!("rotate({:.2} {x} {})", 6. * skaka(s, 5.) * vick, MARK + 8.)}>{bild(ctx, "pase.png", [420., 443.], x, y + 0.06 * h * duns, b, 0., [1. + 0.08 * duns, 1. - 0.12 * duns], 1.)}</g></g>));
            }
            "3x" if s >= SLAR_UPP => { let h = s - SLAR_UPP; let fj = 1. - (1. - 0.3) * (-7. * h).exp() * (2. * PI * 1.5 * h).cos(); l.mellan.push(talt(TALT_X, fj, 1. + (fj - 1.) * 1.25)); }      // fjädrar ut och lägger sig
            "3d" | "3e" | "3f" => l.mellan.push(talt(TALT_X, 1., 1.)),
            "3g" if s < SKJUT[1] + 0.4 => { let ut = if s < SKJUT[0] { 0. } else { fard(s - SKJUT[0], BREDVID, 2560., SKJUT[1] - SKJUT[0], 0.5, 0.) - BREDVID };
                l.mellan.push(talt(TALT_X + ut, 1. - 0.04 * e(s, SKJUT[0] - 0.1, SKJUT[0] + 0.2), 1. + 0.012 * skaka(s, 2.4) * e(ut, 0., 60.))); }
            _ => {}
        }
        // fjädrarna: de som landat ligger kvar tills kudden är i väskan
        let f = t - m.t0("5b");
        if f > 0. && t < m.t0("5h") { for (i, [x, y, v, b]) in fjadrar(f).into_iter().enumerate() { let b2 = fjaderbild(ctx, [x, y, v], b); if i % 2 == 0 { l.fram.push(b2) } else { l.bak.push(b2) } } }
        if let Some(p) = fjader(m, t) { l.fram.push(fjaderbild(ctx, p, 100.)); }
        l
    }

    /// skogen: kvällen är persika, morgonen ljusgul. Granar långt bort som en mjuk rad
    fn ute_bak<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let morgon = t >= m.t0("g8");
        let [upp, ner, bort, mark, kant] = if morgon { ["#FFE9A8", "#FFF8E0", "#CFE3B4", "#DCEFC9", "#BBD8A4"] } else { ["#F6C6AE", "#FDEBD8", "#C9CBA0", "#CBDDB0", "#A9C48F"] };
        let mut d = format!("M-900 {GOLVKANT}");      // topparna: olika höga, runda i spetsen
        for i in 0..22 { let i = i as f64; let (x, h) = (-600. + 150. * i, 130. + 46. * (2.4 * i).sin() + 22. * (5.1 * i).cos()); let y = GOLVKANT - h;
            d += &format!(" L{:.0} {GOLVKANT} Q{:.0} {:.0} {:.0} {:.0} Q{x:.0} {:.0} {:.0} {:.0} Q{:.0} {:.0} {:.0} {GOLVKANT}", x - 92., x - 40., GOLVKANT - 0.45 * h, x - 12., y + 14., y - 10., x + 12., y + 14., x + 40., GOLVKANT - 0.45 * h, x + 92.); }
        svgr!(<g>
            <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color={upp} /><stop offset="100%" stop-color={ner} /></linearGradient>
            <rect x="-2000" y="-2000" width="6000" height="1801" fill={upp} /><rect x="-2000" y="-200" width="6000" height={GOLVKANT + 200.} fill="url(#himmel)" />
            <path d={format!("{d}Z")} fill={bort} opacity="0.75" />
            <rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill={mark} /><path d={format!("M-2000 {GOLVKANT} H4000")} stroke={kant} stroke-width="7" stroke-linecap="round" />
        </g>)
    }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, _id: &str, _s: f64) -> Lager<'a> {
        const GRAN: [f64; 2] = [666., 1082.];
        let gran = |x: f64, fot: f64, b: f64, fas: f64| svgr!(<g>{m.skugga(x, fot - 4., b * 0.36, 16., 0.10)}{vajar(star_bild(ctx, "gran.png", GRAN, x, fot, b), t, x, fot, 0.4, 0.12, fas)}</g>);
        let vaxt = |namn: &str, wh: [f64; 2], x: f64, fot: f64, b: f64, fas: f64| vajar(star_bild(ctx, namn, wh, x, fot, b), t, x, fot, 0.9, 0.16, fas);
        let mut l = Lager { bak: vec![gran(340., GOLVKANT + 28., 430., 0.), gran(2010., GOLVKANT + 26., 400., 2.),
            m.skugga(STUBBE_X, MARK + 3., 170., 12., 0.13), star_bild(ctx, "stubbe.png", [420., 280.], STUBBE_X, MARK + 8., 340.)], ..Lager::default() };
        // kudden: ur väskan i en hög båge över älgen, landar platt framför kojan, och pöser upp till en tjock madrass att sova på
        let a = (t - m.t0("g6") - 0.4) / 1.1;
        if a >= 0. && a < 1. { let tg = &m.f.ting[4]; let u = a; let platt = mix(1., KUDDE_PLATT, e(u, 0.8, 1.));
            let h = KUDDE_B * tg.wh[1] / tg.wh[0]; let k = mix(0.6, 1., e(u, 0.2, 1.));
            let y = mix(MARK - 105., KUDDE_FOT, u) - 4. * 620. * u * (1. - u) - h * k * platt / 2.;
            let b = sakbild(ctx, tg, mix(m.vaskan_x(t), SANG_X, u), y, KUDDE_B, -20. * (PI * u).sin(), [k, k * platt]);
            if u < 0.14 { l.i_vaskan.push(b); } else { l.mellan.push(b); } }
        else if a >= 1. { let s = (a - 1.) * 1.1; let fj = 1. - 0.5 * (-6.5 * s).exp() * (2. * PI * 1.3 * s).cos();
            let tyngd = 0.05 * e(t, m.t0("g7") + 2.3, m.t0("g7") + 2.6) * if t < m.t0("h1") || t >= m.t0("h2") { 1. } else { 0. };      // sjunker ihop lite under älgen
            let sy = (1. + (fj - 1.) * 1.1) * (1. - tyngd); let h = MADRASS_B * MADRASS[1] / MADRASS[0];
            l.mellan.push(m.skugga(SANG_X, KUDDE_FOT - 4., MADRASS_B * 0.48 * fj, 16., 0.14)); l.mellan.push(bild(ctx, "golvkudde.png", MADRASS, SANG_X, KUDDE_FOT - h * sy / 2., MADRASS_B, 0., [fj, sy], 1.)); }
        l.fram.extend([vaxt("tuva-bred.png", [460., 270.], 90., 1130., 440., 3.), vaxt("tuva-klover.png", [300., 302.], 2060., 1134., 230., 5.)]);
        l
    }
    /// natten: allt blir mjukt lila, med måne och stjärnor
    fn over<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t);
        if sl.id != "n1" { return Svgr::empty(); }
        const ST: [[f64; 3]; 8] = [[420., 90., 7.], [640., 210., 5.], [860., 70., 6.], [1060., 170., 5.], [1330., 60., 6.], [1700., 230., 5.], [1820., 80., 7.], [760., 340., 4.]];
        let stjarnor: Vec<Svgr<'a>> = ST.iter().enumerate().map(|(i, [x, y, r])| svgr!(<circle cx={*x} cy={*y} r={*r} fill="#FFF3C2" opacity={0.75 + 0.2 * (1.6 * s + i as f64).sin()} />)).collect();
        svgr!(<g><rect width="1920" height="1080" fill="#8E84D2" style="mix-blend-mode:multiply" />{stjarnor}
            <radialGradient id="mansken" cx="50%" cy="50%" r="50%"><stop offset="35%" stop-color="#FFF3C2" stop-opacity="0.35" /><stop offset="100%" stop-color="#FFF3C2" stop-opacity="0" /></radialGradient><circle cx="1510" cy="165" r="230" fill="url(#mansken)" />{bild(ctx, "mane.png", [300., 300.], 1510., 165. - 4. * s, 190., 0., [1., 1.], 1.)}</g>)
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s;
        let kort = |fil: &str, t: f64, vol: f64, langd: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}"), "t": t, "vol": vol, "langd": langd, "fade": 0.25 });
        // skogen: syrsor på kvällen och natten, fåglar på morgonen
        let mut l = vec![matta("effekter/syrsor/syrsor-1.m4a", at("g1", 0.), at("g8", 0.2), 0.10, 1.5, 0.3), matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("g8", 0.), m.langd, 0.16, 0.6, 2.0)];
        l.extend(ringer(m).into_iter().zip([0.42, 0.42, 0.26, 0.36]).map(|([a, b], vol)| kort("ringklocka/ringklocka-1.m4a", a, vol, b - a)));
        // lampan, letandet
        l.extend([fx("lampa-klick-2", at("1a", 0.6), 0.8), fx("bokblad-1", at("1b", 0.5), 0.8), fx("skrammel-1", at("1b", 1.3), 0.6), fx("duns-2", at("1b", 2.6), 0.8), fx("bokblad-1", at("1b", 3.4), 0.7)]);
        l.extend([fx("kista-lock-1", at("2b", 0.4), 0.6), fx("glas-klirr-1", at("2b", 1.2), 0.6), fx("skrammel-2", at("2b", 2.4), 0.6)]);
        l.extend([0.2, 1.4, 2.5].map(|s| kort("prassel/prassel-tyg.mp3", at("3b", s), 0.6, 1.2)));
        l.extend([fx("moln-puff-1", at("5b", 0.1), 0.6), fx("moln-puff-3", at("5b", 0.9), 0.6), fx("fjader-prassel-2", at("5b", 1.8), 0.4)]);
        // kartan
        l.extend([fx("bokblad-1", at("1c", 1.4), 0.6), fx("ooh-1", at("1x", 1.2), 0.25), fx("bokblad-1", at("1x", 3.4), 0.9), fx("fniss-6", at("1x", 4.0), 0.6)]);
        // magen
        l.extend([fx("kurr-1", at("2x", 0.3), 0.9), fx("kurr-1", at("2x", 2.3), 1.0), fx("fniss-4", at("2x", 4.0), 0.6)]);
        // tältet
        l.extend([fx("duns-4", at("3x", 1.3), 0.6), kort("prassel/prassel-tyg.mp3", at("3x", 2.4), 0.5, 0.6), kort("prassel/prassel-tyg.mp3", at("3x", 3.2), 0.6, 0.5), fx("boing-2", at("3x", SLAR_UPP), 0.8), fx("moln-puff-2", at("3x", SLAR_UPP), 0.6), fx("gasp-1", at("3x", SLAR_UPP + 0.15), 0.8)]);
        l.extend([fx("glid-1", at("3g", SKJUT[0]), 0.5), kort("prassel/prassel-tyg.mp3", at("3g", SKJUT[0] + 0.1), 0.5, 1.8)]);
        // klockan
        l.extend([fx("duns-4", at("4x", 0.6), 0.4), fx("puff-2", at("4x", 1.95), 0.5)]);
        // fjädern
        l.extend([fx("pling-3", at("5x", 1.4), 0.25), fx("puff-3", at("5x", PUST), 0.9), fx("fjader-prassel-1", at("5x", PUST + 0.1), 0.5), fx("fniss-7", at("5x", PUST + 1.5), 0.7)]);
        // väskan ringer, älgen klappar på den
        l.extend([fx("gasp-2", at("f2", 2.95), 0.7), fx("dunk-1", at("f2", 4.68), 0.6), fx("dunk-1", at("f2", 5.12), 0.6)]);
        // kudden, lampan släcks, snarkningen, morgonen
        l.extend([fx("boing-4", at("g6", 0.4), 0.5), fx("moln-puff-3", at("g6", 1.45), 0.8), fx("moln-puff-1", at("g7", 2.7), 0.4), fx("lampa-klick-2", at("g7", SLACK), 0.8), kort("snark-katt/snark-katt-1.m4a", at("n1", 0.8), 0.5, 3.0)]);
        l.extend([fx("ooh-2", at("g8", 1.2), 0.25), fx("kurr-1", at("g8", 4.0), 0.9), fx("fniss-5", at("g8", 6.1), 0.6)]);
        l
    }
}
/// var kartan är framför magen när den vrids, och påsen (mätta, mat-hand.py k --till …)
const KARTVRID: [f64; 2] = [1560., 690.];
const PASE_Y: f64 = 722.;
