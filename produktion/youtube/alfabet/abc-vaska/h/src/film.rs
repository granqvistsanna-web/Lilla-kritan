//! ABC väska H: Älgen ska ut och rida. Manuset: ../../../abc-vaska-h/manus.md
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

//                         bild            bildens mått   greppet       framför magen  storlek i handen
const REP: SakTal = sak("hopprep.png", HOPPREP[0], HOPPREP[1], (HOPPREP[0] * 0.5, HOPPREP[1] * 0.67), (HOPPREP[0] * 0.5, HOPPREP[1] * 0.67), 0.46, None, &[]);
const HO: SakTal = sak("ho.png", HOBAL[0], HOBAL[1], (HOBAL[0] * 0.5, HOBAL[1] * 0.82), (HOBAL[0] * 0.14, HOBAL[1] * 0.60), 0.46, None, &[]);
const SAD: SakTal = sak("sadel.png", SADEL[0], SADEL[1], (SADEL[0] * 0.45, SADEL[1] * 0.60), (SADEL[0] * 0.45, SADEL[1] * 0.60), 0.56, None, &[]);
const HI: SakTal = sak("hink.png", HINK[0], HINK[1], (HINK[0] * 0.5, HINK[1] * 0.84), (HINK[0] * 0.13, HINK[1] * 0.72), 0.44, None, &[]);
const HI_NER: SakTal = sak("hink-ner.png", HINK[0], HINK[1], (HINK[0] * 0.01, HINK[1] * 0.60), (HINK[0] * 0.01, HINK[1] * 0.60), 0.44, None, &[]);      // handtaget nerfällt, så att munnen syns
const HI_SV1: SakTal = sak("hink-svang-1.png", HINK[0], HINK[1], (HINK[0] * 0.01, HINK[1] * 0.60), (HINK[0] * 0.01, HINK[1] * 0.60), 0.44, None, &[]);      // handtaget svänger upp i kastet
const HI_SV2: SakTal = sak("hink-svang-2.png", HINK[0], HINK[1], (HINK[0] * 0.01, HINK[1] * 0.60), (HINK[0] * 0.01, HINK[1] * 0.60), 0.44, None, &[]);
const HI_UPP: SakTal = sak("hink.png", HINK[0], HINK[1], (HINK[0] * 0.01, HINK[1] * 0.60), (HINK[0] * 0.01, HINK[1] * 0.60), 0.44, None, &[]);
const BO: SakTal = sak("harborste.png", BORSTE[0], BORSTE[1], (BORSTE[0] * 0.80, BORSTE[1] * 0.62), (BORSTE[0] * 0.80, BORSTE[1] * 0.62), 0.46, None, &[]);
// bildernas mått (data/matt.json)
const HOPPREP: [f64; 2] = [502., 700.];
const HOBAL: [f64; 2] = [700., 530.];
const SADEL: [f64; 2] = [509., 680.];
const HINK: [f64; 2] = [550., 690.];
const BORSTE: [f64; 2] = [710., 350.];
const HAST: [f64; 2] = [1200., 966.];
const TOFS: [f64; 2] = [420., 552.];
const BOCK: [f64; 2] = [620., 452.];
const STAKET: [f64; 2] = [597., 334.];
const HORN: [f64; 2] = [195., 180.];      // märkets hörn i bild (motorns HORN)

const SLAG: &[Slag] = &[
    slag("a1", Sidan, 9.1, &[(3.0, "Hej, älgen!"), (6.2, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska ut och rida!")]),
    slag("a3", Kort, 8.4, &[(0.5, "Kritan ritar en bokstav."), (6.1, "Bokstaven H!")]),
    slag("a4", Sidan, 5.2, &[(0.5, "Bara saker på H får följa med.")]),
    // 1 hopprepet är ett lasso
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.2, &[(0.9, "Vad letar älgen efter?")]),
    slag("1x", Sidan, 11.2, &[(2.5, "Är det ett lasso?"), (6.7, "Oj! H sitter fast!")]),
    slag("1d", Sidan, 2.9, &[(0.4, "Det är ju ett hopprep!")]),
    slag("1e", Sidan, 6.0, &[(0.5, "Börjar hopprep på H?")]),
    slag("1f", Sidan, 3.0, &[(0.2, "Ja! Hopprep börjar på H.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.4, "Hopprepet ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 höet kittlas
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.2, &[(0.9, "Vad hämtar älgen nu?")]),
    slag("2x", Sidan, 3.5, &[(2.2, "Hö!")]),
    slag("2y", Sidan, 4.6, &[(1.7, "Höet kittlas!")]),
    slag("2z", Sidan, 4.6, &[]),
    slag("2e", Sidan, 5.2, &[(0.4, "Börjar hö på H?")]),
    slag("2f", Sidan, 3.1, &[(0.2, "Ja! Hö börjar också på H.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Höet ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 sadeln på väskan
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 4.1, &[(1.6, "Vad är det som klirrar?")]),
    slag("3x", Sidan, 12.3, &[(2.95, "Vill väskan ha den där?"), (9.2, "Nej, det ville den inte!")]),
    slag("3d", Sidan, 2.4, &[(0.4, "En sadel!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar sadel på H?")]),
    slag("3f", Sidan, 3.8, &[(0.3, "Nej. Sadel börjar på S.")]),
    slag("3g", Sidan, 5.0, &[(0.8, "Sadeln får stanna hemma.")]),
    // 4 hinken ekar
    slag("4q", Uppifran, 2.4, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.4, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 4.6, &[(2.4, "Vem är det som ropar?")]),
    slag("4c", Sidan, 2.4, &[]),
    slag("4d", Sidan, 2.2, &[(0.4, "En hink!")]),
    slag("4x", Sidan, 14.1, &[(8.2, "Oj! Hinken svarar!"), (11.4, "Det var ju H!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Hink börjar på H.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.5, &[(1.4, "Hinken ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 hårborsten: håret reser sig
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5x", Sidan, 8.6, &[(2.3, "Vad håller älgen på med?"), (6.0, "Nämen! Vilket hår!")]),
    slag("5d", Sidan, 2.6, &[(0.4, "En hårborste!")]),
    slag("5e", Sidan, 4.2, &[(0.4, "Hårborste börjar på H.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.5, &[(1.4, "Hårborsten ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: den är kittlig
    slag("f1", Uppifran, 9.6, &[(0.2, "Vad ligger i väskan?"), (2.4, "Hopprep."), (3.6, "Hö."), (4.8, "Hink."), (6.0, "Hårborste."), (7.6, "Alla börjar på H!")]),
    slag("f2", Sidan, 7.0, &[(3.5, "Titta! Väskan är kittlig!")]),
    slag("f3", Sidan, 4.8, &[(0.6, "Nu ska älgen ut och rida.")]),
    // hagen
    slag("g1", Sidan, 5.4, &[(4.0, "Framme!")]),
    slag("g2", Sidan, 5.9, &[(0.7, "Vad ska älgen rida på?"), (3.8, "Hagen är ju tom.")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på H."), (3.4, "Hmm."), (5.1, "Vad blir det?")]),
    slag("g4", Sidan, 6.2, &[(0.5, "En häst!"), (2.5, "Häst börjar på H."), (4.5, "Tack, kritan!")]),
    slag("g5", Sidan, 9.0, &[(0.9, "Hö."), (4.7, "Höet kittlas!"), (7.0, "Hink.")]),
    slag("g6", Sidan, 7.4, &[(0.8, "Hårborste."), (4.6, "Nämen! Vilket hår!")]),
    slag("g7", Sidan, 3.8, &[(1.0, "Och ett hopprep!")]),
    slag("g8", Sidan, 8.0, &[(1.2, "Nu rider älgen!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.2, "Bokstaven H."), (2.2, "Hopprep."), (3.4, "Hö."), (4.6, "Hink."), (5.8, "Hårborste."), (7.0, "Häst."), (8.6, "Alla börjar på H!")]),
    slag("h2", Sidan, 6.2, &[(0.3, "Hej då, älgen!"), (2.9, "Hej då, H!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-h",
    vagg: "#EAF2C6", golv: "#F6FAE4", list: "#D2DF9C", skugga: "#46560F", farg: "#D8719C", linje: "#B4527E",
    toner: ["abc-h-recept-3/x-glad.m4a", "abc-h-recept-3/x-ja.m4a", "abc-h-recept-3/x-nej.m4a", "abc-h-recept-3/x-hejda.m4a"],
    huvud: [-170., -125., 40., 42.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [290., 35., 444.5, 265.], plagg_under: true,
    ting: [
        Ting { bild: "hopprep", wh: HOPPREP, ord: "hopprep", tal: &REP, v: -6., ut: 1., hand: [954., 496.], slapp: [930., 482.] },
        Ting { bild: "ho", wh: HOBAL, ord: "hö", tal: &HO, v: 0., ut: -1., hand: [1216., 663.], slapp: [1177., 621.] },
        Ting { bild: "sadel", wh: SADEL, ord: "sadel", tal: &SAD, v: 0., ut: 1., hand: [971., 510.], slapp: [950., 500.] },
        Ting { bild: "hink", wh: HINK, ord: "hink", tal: &HI, v: 0., ut: -1., hand: [1224., 629.], slapp: [1181., 584.] },
        Ting { bild: "harborste", wh: BORSTE, ord: "hårborste", tal: &BO, v: BORST_V, ut: 1., hand: [931., 458.], slapp: [906., 450.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[4],
    charm: true, bonk: true, ute_kam: [930., 430., 0.84], vaska_ute: 170., alg_ute: AX,
    ritad: Ritad { bild: "hast.png", wh: HAST, skala: HK, x: HX, fot: MARK, ord: "häst", kontur: include_str!("../data/hast-kontur.json"), vanta: [-430., -330.], farg: "#7A4A22" },
    hopp: &[],
};

// ---- måtten ----
const BORST_V: f64 = 62.;
const AX: f64 = 730.;
const HB: f64 = 900.;                     // hästens bredd, mitt och skala
const HX: f64 = 1480.;
const HK: f64 = HB / HAST[0];
const B0: f64 = -6000.;                   // g5–h2: samma hage på en annan plats i världen, så att motorns stillastående häst inte syns
const SKARV_Y: f64 = V_MARK - (V_FOT - SKARV) * VS;
const TUFS: f64 = 285.;                   // hårtofsens höjd, i riggpx
const HEJ: f64 = 4.5;                     // s in i a1: älgen svarar på Malins hej
// 1x, s in i slaget
const KAST: f64 = 5.3;                    // öglan lämnar handen
const OVER: f64 = 5.95;                   // är rakt över H:et
const PA: f64 = 6.2;                      // ligger runt det
const AV: f64 = 9.5;                      // åker av igen
const LYFT: f64 = 9.9;
const HEM: f64 = 10.6;                    // och är i handen
const RING: f64 = 232.;                   // öglans höjd i bild när den sitter
// 2z
const STRA: [f64; 5] = [0.35, 1.15, 2.7, 3.7, 3.7];      // strået far iväg, är framme vid H:et, släpper, landar i väskan
// 3x
const VID: f64 = 1030.;                   // älgen bredvid väskan
const LAGG: [f64; 2] = [2.35, 6.75];      // sadeln läggs på väskan, två gånger
const SKAK: [f64; 2] = [4.7, 5.6];        // väskan skakar av den
const SKUTT: f64 = 8.0;                   // och skuttar till
const TILLBAKA: [[f64; 2]; 2] = [[5.45, 6.05], [8.15, 9.0]];
const SADEL_PA: [f64; 2] = [520., 600.];      // sadelns undersida på locket
const SADEL_B: f64 = 0.56 * SADEL[0] * ES;      // lika stor som i klöven
const BOCKEN: [f64; 3] = [1690., 886., 290.];      // mitten x, foten y, bredden
const SADEL_BOCK: [f64; 2] = [1690., 706.];
const DIT: f64 = 1980.;                   // älgen när den hänger upp sadeln
// 4x: älgen ropar, ropar, hinken ropar själv, och en gång till
const ROP: [f64; 4] = [1.3, 4.3, 7.0, 10.6];
const BOING: f64 = 5.4;                   // s in i 5x: håret reser sig
const PYS: [f64; 2] = [3.0, 3.35];        // s in i 5e: hatten sjunker
// g5–g7: sakerna lämnar väskan
const HO_UPP: f64 = 0.6; const HO_NER: f64 = 5.9; const HINK_UPP: f64 = 6.7; const BORST_UPP: f64 = 0.5; const BORST_NER: f64 = 6.3; const REP_UPP: f64 = 0.7;
const SVAV: f64 = 0.9;
const NARA: f64 = 60.;                    // älgen tar ett steg närmare hästen när den ska borsta
const HAR: f64 = 4.1;                     // s in i g6: hästens tofs
const BHOPP: [f64; 2] = [3.6, 4.3];       // älgen hoppar upp och borstar luggen
const UPP: f64 = 3.45; const NED: f64 = 0.24;      // s in i g7: älgen tar sats och hoppar, s in i g8: landar på hästens rygg
const KITTLAS: f64 = 3.6;                 // s in i g5: hästen
const HO_MARK: [f64; 3] = [1010., 1000., 200.];
const HINK_MARK: [f64; 3] = [1215., 1012., 150.];
const BORST_MARK: [f64; 3] = [830., 1010., 190.];

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
fn arm(fp: Fp, i: usize, h: f64, k: f64) -> Fp { bas(fp, move |f, p| R.satt(f, p, i, h, k)) }
fn nickar(fp: Fp, s: f64, d: f64, n: f64) -> Fp { bas(fp, move |f, p| R.nicka(f, p, s, d, n)) }
fn nar((f, mut p): Fp, i: usize, mal: [f64; 2], k: f64) -> Fp { p.rack[i] = k; p.mal[i] = mal; (f, p) }
fn guppar(tau: f64) -> f64 { if tau < 0. { 0. } else { (-2.6 * tau).exp() * (2. * PI * 2.2 * tau).sin() } }
fn vrid([a, b]: [f64; 2], g: f64) -> [f64; 2] { let (s, c) = g.to_radians().sin_cos(); [a * c - b * s, a * s + b * c] }
/// mellan nycklarna med mjuk start och mjukt stopp
fn nyckel(s: f64, n: &[(f64, f64)]) -> f64 { let i = n.iter().rposition(|q| s >= q.0).unwrap_or(0); if i + 1 >= n.len() || s < n[0].0 { return n[i].1; } mix(n[i].1, n[i + 1].1, e(s, n[i].0, n[i + 1].0)) }
/// små steg ur hur långt och hur fort älgen har gått
fn stegar((f, mut p): Fp, x: f64, fart: f64, px: f64) -> Fp {
    let (n, k) = (x / px, kl(0., 1., fart.abs() / 220.)); for i in 0..2 { p.bas.ben_y[i] -= 30. * (PI * (n + i as f64)).sin().max(0.) * k; }
    p.bas.lyft -= 10. * (PI * n).sin().abs() * k; (f, p)
}
/// en väg genom nycklarna: x och farten
fn vagen(s: f64, n: &[(f64, f64)]) -> (f64, f64) { let x = nyckel(s, n); (x, (nyckel(s + 0.05, n) - nyckel(s - 0.05, n)) / 0.1) }
/// galopp på stället: som om den redan red. k styrkan
fn galopp((f, mut p): Fp, s: f64, k: f64) -> Fp {
    let g = sv(s, 1.9); p.bas.lyft -= 30. * g.max(0.) * k; p.bas.luta += 3. * sv(s, 0.95) * k; p.bas.strack -= 0.03 * (-g).max(0.) * k;
    for i in 0..2 { p.bas.ben_y[i] -= 22. * (if i == 0 { sv(s, 0.95) } else { -sv(s, 0.95) }).max(0.) * k; } (f, p)
}
/// klöv i (0 vänster, 1 höger i bild) i världen när armen är uppe, ur posen som ella.rs räknar den
fn klov(x: f64, (f, p): &Fp, i: usize) -> [f64; 2] {
    let b = &p.bas; let s = [1., -1.][i]; let v = f.armar[i] + b.armar[i]; let ut = mjuk((v - 68.) / 22.);
    let h = vrid([[-61., 46.], [62., 46.]][i], s * v); let ax = [257., 758.][i];
    let q = vrid([ax + b.bred * (ax - 512.) - s * 36. * ut + h[0] - 512., 560. - (f.strack + b.strack - 1.) * (ella::FOTTER - 560.) + b.sank - 20. * ut + h[1] - ella::FOTTER], f.luta + b.luta + 2. * b.rikt);
    [x + ES * (q[0] + b.x), MARK + ES * (q[1] + b.lyft - p.golv.first().unwrap_or(&0.))]
}

// ---- repet ----
fn rep<'a>(d: String) -> Svgr<'a> {
    svgr!(<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d={d.clone()} stroke="#FFFFFF" stroke-width="27" /><path d={d.clone()} stroke="#A92C2A" stroke-width="19" /><path d={d.clone()} stroke="#DB3F3A" stroke-width="13" /><path d={d} stroke="#EE7A70" stroke-width="3" stroke-dasharray="9 15" opacity="0.8" /></g>)
}
/// en bit av öglan, från vinkeln a till b (0 är höger, 90 är närmast oss)
fn ogla(c: [f64; 2], rx: f64, ry: f64, a: f64, b: f64) -> String {
    (0..=24).map(|i| { let v = mix(a, b, i as f64 / 24.).to_radians(); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { " L" }, c[0] + rx * v.cos(), c[1] + ry * v.sin()) }).collect()
}
fn hanger(a: [f64; 2], b: [f64; 2], slak: f64) -> String { format!("M{:.1} {:.1} Q{:.1} {:.1} {:.1} {:.1}", a[0], a[1], (a[0] + b[0]) / 2., (a[1] + b[1]) / 2. + slak, b[0], b[1]) }
/// handtaget: repet går in i (x, y), handtaget pekar åt v grader (0 rakt ner)
fn handtag<'a>([x, y]: [f64; 2], v: f64, k: f64) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({k:.3})")}><rect x="-22" y="-14" width="44" height="98" rx="20" fill="#FFFFFF" /><rect x="-16" y="-8" width="32" height="86" rx="15" fill="#C98E1B" /><rect x="-13" y="-5" width="26" height="80" rx="13" fill="#F6C63C" /><rect x="-13" y="8" width="26" height="13" fill="#2B6CB0" /></g>)
}
/// lassot s in i 1x, med handen i h: (öglans mitt, bredd, höjd, knutens vinkel i grader, om öglan är kring H:et, slak lina)
fn lasso(s: f64, h: [f64; 2]) -> ([f64; 2], f64, f64, f64, bool, f64) {
    let c0 = |s: f64| [h[0] - 140. + 12. * sv(s, 1.7), h[1] - 320. + 8. * sv(s + 0.2, 1.7)];
    let hall = [h[0] - 12., h[1] - 118.];
    if s < KAST { let v = 360. * 1.7 * (s - KAST); (c0(s), 178. + 8. * sv(s, 3.4), 42. + 5. * sv(s, 1.7), v, false, 0.) }
    else if s < OVER { let u = kl(0., 1., (s - KAST) / (OVER - KAST)); (kurva(c0(KAST), [HORN[0], 46.], u, 6.), mix(178., 150., u), mix(42., 36., u), 0., false, 90. * u) }
    else if s < LYFT { let ner = kl(0., 1., (s - OVER) / (PA - OVER)); let av = e(s, AV, LYFT); let at = e(s, PA, PA + 0.3) * (1. - e(s, AV - 0.3, AV)); let y = mix(mix(46., RING, ner * ner), 46., av);
        (  [HORN[0], y], mix(150., 101., at), mix(36., 25., at), 0., true, mix(120., 14. - 12. * drag(s), e(s, PA, PA + 0.5)) + 60. * e(s, AV - 0.3, LYFT)) }
    else { let u = kl(0., 1., (s - LYFT) / (HEM - LYFT)); (kurva([HORN[0], 46.], hall, u, 30.), mix(150., 90., u), mix(36., 100., e(u, 0.5, 1.)), mix(0., 90., e(u, 0.4, 1.)), false, 100. * (1. - u)) }
}
/// hur hårt älgen drar i repet (positivt) och H:et drar tillbaka (negativt)
fn drag(s: f64) -> f64 { stund(s, 7.0, 8.5, 0.35) * (0.75 + 0.25 * sv(s, 1.4)) - 1.1 * puls(s, 8.5, 9.3) }

// ---- höet ----
/// ett strå med mitten i (x, y)
fn stra<'a>([x, y]: [f64; 2], v: f64, l: f64) -> Svgr<'a> {
    let d = format!("M{:.1} 4 Q0 {:.1} {:.1} 2", -l / 2., -0.16 * l, l / 2.);
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2})")} fill="none" stroke-linecap="round"><path d={d.clone()} stroke="#FFFFFF" stroke-width="22" /><path d={d.clone()} stroke="#A97416" stroke-width="14" /><path d={d} stroke="#F0C04A" stroke-width="8.5" /></g>)
}
/// höet som sticker ut i skarvens ändar på den stängda väskan: k hur långt, i väskans läge (mitten x, vriden v grader, lyft)
fn stran_ur<'a>(x: f64, [v, lyft]: [f64; 2], k: f64, t: f64) -> Svgr<'a> {
    if k <= 0. { return Svgr::empty(); }
    // var strået börjar i skarven, åt vilket håll det pekar, hur långt
    const UT: [(f64, f64, f64); 6] = [(-18., -36., 92.), (-10., 2., 138.), (-3., -19., 124.), (5., 26., 116.), (12., 10., 96.), (18., 42., 78.)];
    let q: Vec<Svgr<'a>> = [-1., 1.].into_iter().map(|sida| {
        let g0 = 5. * sv(t + 0.4 * sida, 0.7);
        let d: String = UT.iter().map(|&(b, g, l)| { let g = if sida > 0. { g } else { 180. - g }; let a = vrid([l * k, 0.], g + g0); let m = vrid([l * k * 0.55, 0.], g + g0 - 9. * b.signum()); format!("M0 {b:.1} Q{:.1} {:.1} {:.1} {:.1} ", m[0], b + m[1], a[0], b + a[1]) }).collect();
        svgr!(<g transform={format!("translate({} {:.1})", 334. * sida, SKARV_Y - V_MARK)}><path d={d.clone()} stroke="#FFFFFF" stroke-width="24" /><path d={d.clone()} stroke="#A97416" stroke-width="16" /><path d={d} stroke="#F0C04A" stroke-width="10" /></g>) }).collect();
    svgr!(<g transform={format!("translate({x:.2} {:.2}) rotate({v:.2})", V_MARK - lyft)} fill="none" stroke-linecap="round">{q}</g>)
}
/// höbalen framför magen, med klövarna på sidorna
fn med_bal(fp: Fp, y: f64) -> Fp { let (f, mut p) = fram_haller(fp, [y, y], 1., true); p.bas.klapp = BAL_K; p.bas.gang = 0.; p.sak_v = 0.; (f, p) }
const BAL_K: f64 = 26.; const BAL_Y: f64 = 64.;
fn med_hink(fp: Fp, y: f64) -> Fp { let (f, mut p) = fram_haller(fp, [y, y], 1., true); p.bas.klapp = HINK_K; p.bas.gang = 0.; p.sak_v = 0.; (f, p) }
const HINK_K: f64 = 33.; const HINK_Y: f64 = 30.;
/// ljudet ur hinken: bågar åt båda håll från (x, y)
fn ekot<'a>([x, y]: [f64; 2], s: f64, farg: &'static str, stor: f64) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = (0..3).flat_map(|i| { let u = (s - 0.16 * i as f64) / 0.75; let r = stor * (0.75 + 0.55 * u); let op = if (0. ..1.).contains(&u) { e(u, 0., 0.15) * (1. - e(u, 0.55, 1.)) } else { 0. };
        [-1., 1.].map(|sd| if op <= 0. { Svgr::empty() } else { let p = |g: f64| { let g = g.to_radians(); format!("{:.1} {:.1}", x + sd * r * g.cos(), y - r * g.sin()) }; let d = format!("M{} A{r:.1} {r:.1} 0 0 {} {}", p(-24.), if sd > 0. { 0 } else { 1 }, p(30.));
            svgr!(<g fill="none" stroke-linecap="round" opacity={op}><path d={d.clone()} stroke="#FFFFFF" stroke-width="24" /><path d={d} stroke={farg} stroke-width="13" /></g>) }) }).collect();
    svgr!(<g>{v}</g>)
}

// ---- hästen ----
/// ansiktet och tofsen på hästen, i bildens px. blund 0–1, mun 0–1 (öppen), glad: ögonen blir bågar, tofs 0–1
#[derive(Clone, Copy, Default)]
struct Min_ { blund: f64, mun: f64, glad: f64, tofs: f64, vaj: f64 }
const H_OGA: [f64; 2] = [225., 168.];
const H_MUN: [f64; 2] = [90., 278.];
const H_TOPP: [f64; 2] = [226., 92.];
fn hastansikte<'a>(ctx: &FFramesContext<'a, '_>, m: Min_) -> Svgr<'a> {
    let ([ox, oy], [mx, my]) = (H_OGA, H_MUN);
    let oga = if m.glad > 0.5 { svgr!(<path d={format!("M{} {} Q{ox} {} {} {}", ox - 24., oy + 8., oy - 24., ox + 24., oy + 8.)} fill="none" stroke="#2A1A14" stroke-width="10" stroke-linecap="round" />) }
        else { svgr!(<g><ellipse cx={ox} cy={oy} rx="19" ry={27. * (1. - 0.9 * m.blund)} fill="#2A1A14" /><circle cx={ox - 6.} cy={oy - 10.} r="7" fill="#FFFFFF" opacity={f64::from(m.blund < 0.4)} /></g>) };
    let mun = if m.mun < 0.06 { svgr!(<path d={format!("M{} {} Q{mx} {} {} {}", mx - 26., my - 4., my + 20., mx + 30., my - 12.)} fill="none" stroke="#4A2C1A" stroke-width="9" stroke-linecap="round" />) }
        else { svgr!(<g transform={format!("rotate(-14 {mx} {my})")}><ellipse cx={mx} cy={my + 6.} rx="27" ry={6. + 20. * m.mun} fill="#4A2018" /><ellipse cx={mx} cy={my + 6. + 11. * m.mun} rx="15" ry={3. + 7. * m.mun} fill="#E8736F" /></g>) };
    let tofs = if m.tofs > 0.02 { tofsen(ctx, H_TOPP, 230., m.tofs, m.vaj) } else { Svgr::empty() };
    svgr!(<g>{tofs}{oga}{mun}<ellipse cx="54" cy="212" rx="8" ry="11" fill="#8A5A2C" /><ellipse cx="196" cy="236" rx="27" ry="17" fill="#EE8F76" opacity="0.65" /></g>)
}
/// hårtofsen med roten i (x, y), höjden h, k hur långt den har rest sig, v lutningen
fn tofsen<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], h: f64, k: f64, v: f64) -> Svgr<'a> {
    let s = h / TOFS[1]; ctx.get_image("tofs.png").map(|im| svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({:.4} {:.4}) translate({} {})", s * (0.6 + 0.4 * k.min(1.)), s * k, -TOFS[0] / 2., -TOFS[1])}><image href={im.href()} width={TOFS[0]} height={TOFS[1]} /></g>)).unwrap_or_else(Svgr::empty)
}
/// en punkt i hästens bild, i hagens mått när den står still
fn pa_hast([x, y]: [f64; 2]) -> [f64; 2] { [HX - HB / 2. + x * HK, MARK - (HAST[1] - y) * HK] }
/// gungningen: [grader, meden rullar så här långt], och en punkt på hästen när den gungar
const RR: f64 = 1150.;                    // medens radie
fn rullar(v: f64) -> [f64; 2] { [v, v.to_radians() * RR] }
fn gungad(p: [f64; 2], [v, dx]: [f64; 2]) -> [f64; 2] { let q = vrid([p[0] - HX, p[1] - (MARK - RR)], v); [HX + q[0] + dx, MARK - RR + q[1]] }
fn gung_tr([v, dx]: [f64; 2]) -> String { format!("translate({dx:.3} 0) rotate({v:.3} {HX} {})", MARK - RR) }

// ---- hagen ----
fn hagen<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Svgr<'a> {
    let moln = |v: f64, x: f64, y: f64, b: f64, i: usize| { let (n, wh) = [("moln-mellan.png", [514., 292.]), ("moln-liten.png", [404., 234.])][i]; bild(ctx, n, wh, (x + v * t).rem_euclid(3700.) - 800., y, b, 0., [1., 1.], 0.97) };
    let st = |x: f64| star_bild(ctx, "staket.png", STAKET, x, 846., STAKET_B);
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <linearGradient id="dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A9DDF2" /><stop offset="100%" stop-color="#EAF7EE" /></linearGradient>
        <rect x="-900" y="-1000" width="4600" height="790" fill="#A9DDF2" /><rect x="-900" y="-211" width="4600" height="860" fill="url(#dag)" />
        {moln(8., 900., 10., 420., 0)}{moln(5., 2100., 150., 290., 1)}{moln(8., 3200., -70., 370., 0)}
        <path d="M-900 640 C-500 560 -80 556 420 630 C900 700 1500 560 2050 590 C2500 612 3000 660 3700 600 V900 H-900Z" fill="#A5D38C" />
        <path d="M-900 742 C-200 690 500 724 1100 742 C1800 764 2600 700 3700 742 V900 H-900Z" fill="#8FC578" />
        <rect x="-900" y="812" width="4600" height="1200" fill="#F5E6C0" /><path d="M-900 812 C0 800 900 822 1700 810 S3000 806 3700 812" fill="none" stroke="#E2CB95" stroke-width="9" stroke-linecap="round" />
        {st(150.)}{st(150. + STAKET_B * 0.84)}{st(2230.)}
    </g>)
}
const STAKET_B: f64 = 430.;
fn tuvor<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Vec<Svgr<'a>> {
    [(-60., 1110., "tuva-bred.png", [460., 270.], 300.), (1990., 1100., "tuva-klover.png", [300., 302.], 220.)].into_iter().map(|(x, y, n, wh, b)| { let x = x0 + x; vajar(star_bild(ctx, n, wh, x, y, b), t, x, y, 1.4, 0.35, 0.003 * x) }).collect()
}

/// det kritan ritade, större i samlingen (h1), som i D, F, L och R
fn storre<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, bild: &str, wh: [f64; 2], h: f64, y: f64) -> Svgr<'a> {
    let s = t - m.t0("h1"); let a = s - 7.0; let slut = m.t0("h2") - m.t0("h1"); if a < 0. || s >= slut { return Svgr::empty(); }
    let ton = |c: f64| 34. * (puls(s, c, c + 0.4) + 0.6 * puls(s, c + 0.45, c + 0.8)); let hopp = ton(0.9) + ton(8.9) + (0..5).map(|k| 16. * puls(s - 2.2 - 1.2 * k as f64, 0., 0.35)).sum::<f64>();
    let ut = e(s, slut - 0.7, slut - 0.35); let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let h = mix(h, 165., ut) * sk; let b = h * wh[0] / wh[1]; let y = mix(y, 118., ut) + 3. * (2. * PI * 0.4 * t + 4.).sin();
    ctx.get_image(bild).map(|im| svgr!(<g transform={format!("scale({:.6}) rotate({:.4}) translate(-960 {:.3})", 1. / 2.3, -2. * (1.3 * t).sin(), -(570. - 1.6 * hopp))} opacity={1. - e(s, slut - 0.45, slut - 0.32)}>
        <g transform={format!("translate({:.3} {:.3}) scale({:.5})", 960. - b / 2., y - h / 2., b / wh[0])}><image href={im.href()} width={wh[0]} height={wh[1]} />{hastansikte(ctx, Min_::default())}</g></g>)).unwrap_or_else(Svgr::empty)
}

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan).
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-ut-och-rida", "04-kritan-ritar-en-bokstav", "05-bokstaven-ha", "06-bara-saker-pa-ha-far-folja", "07-vad-letar-algen-efter", "08-ar-det-ett-lasso", "09-oj-ha-sitter-fast", "10-det-ar-ju-ett-hopprep", "11-borjar-hopprep-pa-ha", "12-ja-hopprep-borjar-pa-ha", "13-hopprepet-ligger-i-vaskan", "14-vad-hamtar-algen-nu", "15-ho", "16-hoet-kittlas", "17-borjar-ho-pa-ha", "18-ja-ho-borjar-ocksa-pa-ha", "19-hoet-ligger-i-vaskan", "20-vad-ar-det-som-klirrar", "21-vill-vaskan-ha-den-dar", "22-nej-det-ville-den-inte", "23-en-sadel", "24-borjar-sadel-pa-ha", "25-nej-sadel-borjar-pa-ess", "26-sadeln-far-stanna-hemma", "27-vad-fattas-har", "28-vem-ar-det-som-ropar", "29-en-hink", "30-oj-hinken-svarar", "31-det-var-ju-ha", "32-hink-borjar-pa-ha", "33-hinken-ligger-i-vaskan", "34-och-vad-fattas-har", "35-vad-haller-algen-pa-med", "36-namen-vilket-har", "37-en-harborste", "38-harborste-borjar-pa-ha", "39-harborsten-ligger-i-vaskan", "40-vad-ligger-i-vaskan", "41-hopprep", "42-ho", "43-hink", "44-harborste", "46-alla-borjar-pa-ha", "47-titta-vaskan-ar-kittlig", "48-nu-ska-algen-ut-och-rida", "49-framme", "50-vad-ska-algen-rida-pa", "51-hagen-ar-ju-tom", "52-kritan-ritar-nagot-pa-ha", "53-hmm", "54-vad-blir-det", "55-en-hast", "56-hast-borjar-pa-ha", "57-tack-kritan", "15-ho", "16-hoet-kittlas", "43-hink", "44-harborste", "36-namen-vilket-har", "58-och-ett-hopprep", "59-nu-rider-algen", "60-bokstaven-ha", "41-hopprep", "15-ho", "43-hink", "44-harborste", "45-hast", "46-alla-borjar-pa-ha", "61-hej-da-algen", "62-hej-da-ha"];

/// älgens stämningsljud utöver skämtens i ljud() (verktyg/algljud.json), aldrig över Malins röst
const ALG: &[(&str, f64, &str, f64)] = &[("a1", HEJ + 0.05, "alg-hej/alg-hej-1", 0.62), ("a1", 7.75, "alg-hihi/alg-hihi-2", 1.01), ("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("2i", 0.5, "alg-hihi/alg-hihi-3", 1.76), ("3a", 0.3, "alg-hmm/alg-hmm-2", 1.00), ("4i", 0.5, "alg-hihi/alg-hihi-3", 1.76), ("h2", 1.6, "alg-hej/alg-hej-2", 0.66)];

pub struct H;
impl H {
    /// hästens gungning
    fn gung(&self, id: &str, s: f64, t: f64) -> [f64; 2] { rullar(match id { "g5" => 2.6 * sv(s - KITTLAS, 0.9) * stund(s, KITTLAS, 5.9, 0.3), "g6" => 2.4 * guppar(s - HAR), "g7" => 1.5 * guppar(s - REP_UPP - SVAV), "g8" => 4.6 * sv(s, 0.42) * e(s, 0.6, 1.9) + 2.2 * guppar(s - NED), "h2" => 4.6 * sv(t, 0.42), _ => 0. }) }
    /// älgens hår i 5x–5e: hur långt tofsen har rest sig och hur den svajar
    fn haret(&self, id: &str, s: f64) -> [f64; 2] { match id { "5x" => { let a = s - BOING; if a <= 0. { [0.; 2] } else { [e(a, 0., 0.1) + 0.35 * guppar(a), 9. * guppar(a - 0.1) + 2.5 * sv(s, 0.8)] } }, "5d" => [1., 2.5 * sv(s, 0.8)], "5e" => [1. - e(s, PYS[0], PYS[1]), 2.5 * sv(s, 0.8)], _ => [0.; 2] } }
    /// sadeln i 3x: (mitten, i älgens hand)
    fn sadeln(&self, m: &M, s: f64) -> Option<[f64; 3]> {
        let h = [m.f.ting[2].hand[0] + VID - HEMMA, m.f.ting[2].hand[1]]; let [v, l] = self.vaskskak("3x", s);
        let pa = |v: f64, l: f64| { let q = vrid([SADEL_PA[0] - VX, SADEL_PA[1] - V_MARK], v); [VX + q[0], V_MARK + q[1] - l] };
        if s < LAGG[0] { None }
        else if s < LAGG[0] + 0.5 { let q = kurva(h, pa(0., 0.), (s - LAGG[0]) / 0.5, 70.); Some([q[0], q[1], 0.]) }
        else if s < TILLBAKA[0][0] { let q = pa(v, l); let glid = e(s, SKAK[0] + 0.2, TILLBAKA[0][0]); Some([q[0] + 60. * glid, q[1] + 8. * glid, v + 9. * glid]) }
        else if s < TILLBAKA[0][1] { let u = (s - TILLBAKA[0][0]) / (TILLBAKA[0][1] - TILLBAKA[0][0]); let q = kurva([pa(0., 0.)[0] + 60., pa(0., 0.)[1] + 8.], h, u, 110.); Some([q[0], q[1], 9. * (1. - u)]) }
        else if s < LAGG[1] { None }
        else if s < LAGG[1] + 0.5 { let q = kurva(h, pa(0., 0.), (s - LAGG[1]) / 0.5, 70.); Some([q[0], q[1], 0.]) }
        else if s < TILLBAKA[1][0] { let q = pa(v, l); Some([q[0], q[1], v]) }
        else if s < TILLBAKA[1][1] { let u = (s - TILLBAKA[1][0]) / (TILLBAKA[1][1] - TILLBAKA[1][0]); let [v0, l0] = self.vaskskak("3x", TILLBAKA[1][0]); let q = kurva(pa(v0, l0), h, u, 230.); Some([q[0], q[1], 14. * (2. * PI * u).sin()]) }
        else { None }
    }
    /// väskan skakar av sig sadeln (3x) och är kittlig (f2): [grader, lyft]
    fn vaskskak(&self, id: &str, s: f64) -> [f64; 2] { match id {
        "3x" => { let k = stund(s, SKAK[0], SKAK[1], 0.15); [3.6 * sv(s, 3.6) * k, 12. * sv(s, 3.6).abs() * k + 78. * bage(s, SKUTT, SKUTT + 0.5)] }
        "f2" => { let k = stund(s, 2.1, 6.3, 0.3); [2.6 * sv(s, 3.2) * k, 16. * sv(s, 1.6).abs() * k] }
        _ => [0.; 2] } }
    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let mot_h = [-13., -9.];
        let (x, fp, sak): Alg = match id {
            "a1" => if s < 2.6 { let (x, fp) = springer(s, UTE_H, HEMMA, 2.6, 0.5, None, t); (x, galopp(fp, s, 1. - e(s, 2.1, 2.6)), None) }
                    else { let fp = min(min(star_fp(0., [0., 0.], t), "jatteglad", stund(s, HEJ - 0.05, HEJ + 1.5, 0.15)), "klurig", stund(s, 7.3, 9.1, 0.15));      // hälsar tillbaka: ett litet skutt, en stor vink och ett eget hej
                        let (f, mut p) = vinka(fp, s - HEJ - 0.1, stund(s, HEJ + 0.1, HEJ + 1.7, 0.25)); p.bas.strack += 0.03 * stund(s, 3.1, 4.3, 0.25) - 0.05 * puls(s, HEJ - 0.2, HEJ + 0.05) - 0.05 * puls(s, HEJ + 0.45, HEJ + 0.85);
                        p.bas.lyft -= 38. * puls(s, HEJ, HEJ + 0.5); (HEMMA, galopp((f, p), s, 0.6 * stund(s, 7.5, 9.7, 0.3)), None) },
            "a2" => { let g = stund(s, 0., 1.8, 0.25); (HEMMA, galopp(min(m.pa_vaskan(e(s, 1.9, 2.3), t), "jatteglad", stund(s, 0.2, 1.9, 0.2)), s, g), None) }
            // lassot: snurrar, nickar, siktar, kastar, drar, dras tillbaka, och hämtar hem
            "1x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_H), (1.9, HEMMA)]); let d = drag(s); let oj = stund(s, PA + 0.1, 7.1, 0.08); let blick = stund(s, 4.2, 4.95, 0.12);
                let fp = min(min(min(star_fp(-0.25, [0., 0.], t), "mallig", stund(s, 2.9, 5.0, 0.1)), "overraskad", oj), "jatteglad", e(s, 7.2, 7.35));
                let fp = ser(ser(ser(fp, [-8., -12.], (1. - e(s, 2.6, 2.9)) + stund(s, HEM - 0.4, 12., 0.2)), [0., 0.], blick), [-13., -9.], stund(s, 4.95, HEM - 0.4, 0.1));
                let fp = nickar(stegar(fp, x, fart, 104.), s - 3.2, 0.9, 2.); let hojd = 72. - 26. * bage(s, KAST - 0.35, KAST) - 14. * puls(s, KAST, KAST + 0.5) - 10. * e(s, PA, PA + 0.4) + 6. * sv(s, 1.7) * (1. - e(s, KAST - 0.4, KAST));
                let (f, mut p) = arm(fp, 0, hojd - 12. * e(s, HEM - 0.5, HEM), 1.); p.bas.luta += 6. * d.max(0.) + 5. * d.min(0.) - 5. * puls(s, KAST - 0.05, KAST + 0.4) + 3. * bage(s, KAST - 0.4, KAST); p.bas.strack -= 0.04 * d.max(0.); p.bas.lyft -= 24. * bage(s, 8.65, 9.05);
                let mut p = p; fniss(&mut p, s, stund(s, 9.4, 11.2, 0.2)); if s >= HEM { p.bas.hall[0] = 1.; p.sak_lager = 2.; p.sak_v = -6. + 12. * guppar(s - HEM); } (x + 22. * d, (f, p), (s >= HEM).then_some(&REP)) }
            // höbalen i famnen: stråna kittlar
            "2x" => { let (x, fart) = vagen(s, &[(-0.4, UTE_V), (1.7, HEMMA)]); let fp = min(star_fp(0., [0., 0.], t), "jatteglad", e(s, 1.9, 2.05)); let (f, mut p) = med_bal(stegar(fp, x, fart, 104.), BAL_Y); p.bas.strack += 0.03 * puls(s, 1.7, 2.2); (x, (f, p), Some(&HO)) }
            "2y" | "2z" => { let k = if id == "2y" { stund(s, 0.35, 9., 0.2) } else { 0.8 * (1. - stund(s, 0.3, 1.6, 0.2)) }; let titt = if id == "2z" { stund(s, 0.3, 4.2, 0.12) } else { 0. };
                let fp = ser(ser(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), [0., 10.], if id == "2y" { stund(s, 0.05, 0.75, 0.1) } else { 0. }), mot_h, titt); let (f, mut p) = med_bal(fp, BAL_Y); fniss(&mut p, s, 1.5 * k); p.bas.luta += 4. * sv(s, 1.15) * k; p.bas.x += 7. * sv(s, 2.3) * k; p.bas.oron = p.bas.oron.map(|o| o + 7. * sv(s, 2.3) * k); (HEMMA, (f, p), Some(&HO)) }
            // sadeln på väskan
            "3x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_H), (2.05, VID), (10.2, VID), (11.0, HEMMA)]); let i_handen = self.sadeln(m, s).is_none(); let oj = stund(s, SKAK[0] + 0.1, 6.2, 0.08) + stund(s, SKUTT, 9.0, 0.08); let hm = stund(s, 6.2, LAGG[1] + 0.2, 0.1); let glad = e(s, 9.1, 9.25);
                let fp = min(min(min(star_fp(-0.35 * (1. - e(s, 9.9, 10.4)), [-10., 2.], t), "overraskad", oj), "klurig", hm), "jatteglad", glad + stund(s, 2.9, 4.6, 0.15)); let fp = ser(ser(fp, [-13., 5.], stund(s, 2.2, 9.1, 0.15)), [-8., -12.], stund(s, 8.2, 8.85, 0.1));
                let h = 50. + LAGG.iter().map(|&a| 14. * bage(s, a - 0.3, a + 0.2)).sum::<f64>() - TILLBAKA.iter().map(|q| 8. * puls(s, q[1] - 0.03, q[1] + 0.3)).sum::<f64>(); let (f, mut p) = haller(stegar(fp, x, fart, 104.), h, 1., 0.);
                if !i_handen { p.bas.hall[0] = 0.; } p.bas.luta -= 4. * LAGG.iter().map(|&a| puls(s, a - 0.1, a + 0.5)).sum::<f64>(); p.bas.strack -= 0.05 * TILLBAKA.iter().map(|q| puls(s, q[1] - 0.03, q[1] + 0.35)).sum::<f64>(); fniss(&mut p, s, stund(s, 9.2, 12.3, 0.2)); (x, (f, p), i_handen.then_some(&SAD)) }
            // hänger upp den på bocken
            "3g" => { let (x, fart) = vagen(s, &[(0., HEMMA), (1.6, DIT), (2.7, DIT), (4.2, HEMMA)]); let har = s < 1.9; let fp = min(min(star_fp(0.3 * (1. - e(s, 1.4, 1.8)) - 0.3 * e(s, 2.5, 2.9) * (1. - e(s, 3.9, 4.3)), [0., 0.], t), "ledsen", 1. - e(s, 2.4, 2.55)), "jatteglad", e(s, 4.1, 4.25)); let fp = ser(fp, [-12., 7.], stund(s, 1.3, 2.6, 0.15)); let fp = stegar(fp, x, fart, 104.);
                let (f, mut p) = if har { haller(fp, 50. - 4. * e(s, 1.6, 1.9), 1., 0.) } else { arm(fp, 0, 46., 1. - e(s, 2.1, 2.5)) }; if har { p.bas.hall[0] = 1.; } (x, (f, p), har.then_some(&SAD)) }
            // höet och hinken bärs i famnen ända till kastet
            "2e" | "2f" | "2g" => self.famnen(m, t, &id[1..], s, 2), "4c" | "4d" | "4e" | "4g" => self.famnen(m, t, &id[1..], s, 4),
            // ropar ner i hinken
            "4x" => { let ropar = ROP[..2].iter().map(|&a| stund(s, a, a + 0.75, 0.1)).sum::<f64>(); let lyssnar = ROP[..2].iter().map(|&a| stund(s, a + 0.75, a + 2.0, 0.15)).sum::<f64>(); let oj = stund(s, ROP[2] + 0.1, 9.7, 0.07); let ner = stund(s, 0.2, 3.4, 0.2) + stund(s, 3.9, 6.6, 0.2) + stund(s, 9.2, 10.4, 0.15); let glad = e(s, 11.4, 11.55) + stund(s, 3.3, 4.2, 0.15) + stund(s, 6.1, 7.05, 0.15);
                let fp = min(min(min(star_fp(0., [0., 0.], t), "overraskad", oj + stund(s, 10.65, 11.3, 0.07)), "nyfiken", lyssnar), "jatteglad", glad); let (mut f, p) = ser(ser(fp, [0., 11.], ner), mot_h, stund(s, 10.65, 13.5, 0.1)); if ropar > 0.02 { f.mun = [mix(f.mun[0], 17., ropar), mix(f.mun[1], 21., ropar), 0., 468.]; f.streck *= 1. - ropar; }
                let (f, mut p) = med_hink((f, p), HINK_Y - 8. * ropar); p.bas.luta += 2. * ropar; p.bas.strack -= 0.035 * ropar; p.bas.lyft -= 46. * bage(s, ROP[2] + 0.1, ROP[2] + 0.5); p.bas.oron = p.bas.oron.map(|o| o + 9. * lyssnar); fniss(&mut p, s, stund(s, 11.8, 14.1, 0.2)); (HEMMA, (f, p), Some(&HI_NER)) }
            // borstar sig, tittar på oss, och håret reser sig
            "5x" => { let (x, fart) = vagen(s, &[(-0.4, UTE_H), (1.8, HEMMA)]); let k = 1. - e(s, 4.2, 4.5); let oj = stund(s, BOING, 7.4, 0.06); let fp = min(min(min(star_fp(-0.1, [0., 0.], t), "mallig", 1. - e(s, BOING - 0.05, BOING)), "overraskad", oj), "jatteglad", e(s, 7.4, 7.55)); let fp = ser(fp, [0., -13.], stund(s, BOING + 0.1, 7.3, 0.08));
                let b = sv(s, 1.15); let (f, mut p) = haller(stegar(fp, x, fart, 104.), 58. + 9. * b * k - 6. * (1. - k), 1., mix(BORST_V, 84. - 6. * b, k)); p.bas.luta -= 2.5 * b * k; p.bas.strack -= 0.05 * puls(s, BOING - 0.02, BOING + 0.3) - 0.04 * puls(s, BOING + 0.1, BOING + 0.6); (x, (f, p), Some(&BO)) }
            "f2" => (HEMMA, ser(min(min(m.pa_vaskan(1., t), "overraskad", stund(s, 2.2, 3.3, 0.08)), "jatteglad", e(s, 3.3, 3.45)), [0., 0.], stund(s, 4.4, 9., 0.15)), None),
            "g1" => { if s < 3.0 { return None; } let v = lin(s, &[(3.0, 0.), (3.4, 1.), (4.0, 1.), (4.5, -1.), (5.4, -1.)]); let (f, mut p) = min(star_fp(0.45 * v, [12. * v, -2.], t), "jatteglad", stund(s, 3.3, 9., 0.3)); p.bas.lyft -= 34. * puls(s, BONK, BONK + 0.4); p.bas.luta += 4. * puls(s, BONK, BONK + 0.5); (AX, (f, p), None) }
            // letar: höger, vänster, och så axlarna
            "g2" => { let v = lin(s, &[(0., -1.), (0.6, 1.), (1.9, 1.), (2.5, -1.), (3.3, -1.), (3.8, 0.)]); let (f, mut p) = min(min(star_fp(0.4 * v, [12. * v, 2.], t), "nyfiken", stund(s, 0.3, 3.3, 0.15)), "ledsen", e(s, 3.7, 3.85)); p.bas.strack += 0.04 * stund(s, 1.0, 1.9, 0.2) + 0.04 * puls(s, 3.9, 4.4); (AX, (f, p), None) }
            // matar hästen, borstar den, och sadlar med hopprepet
            "g5" => { let a = s - HO_UPP; let hall = e(s, 0.7, 1.2) * (1. - e(s, HO_NER, HO_NER + 0.35)); let fp = min(star_fp(0.3, [12., -3.], t), "jatteglad", stund(s, 0.9, 2.2, 0.2) + e(s, KITTLAS + 0.2, KITTLAS + 0.35)); let fp = ser(fp, [4., 12.], stund(s, HO_NER, 8.6, 0.15)); let (f, mut p) = arm(fp, 1, 56. + 2. * sv(s, 0.8), hall); p.bas.strack -= 0.03 * puls(a, SVAV - 0.05, SVAV + 0.3); fniss(&mut p, s, stund(s, 4.2, 6., 0.2)); (B0 + AX, (f, p), None) }
            "g6" => { let (x, fart) = vagen(s, &[(0.05, B0 + AX), (0.65, B0 + AX + NARA)]); let hall = e(s, 0.6, 1.1) * (1. - e(s, BORST_NER, BORST_NER + 0.35)); let j = bage(s, BHOPP[0], BHOPP[1]); let oj = stund(s, HAR, 5.2, 0.07); let fp = min(min(star_fp(0.3, [12., -5.], t), "overraskad", oj), "jatteglad", e(s, 5.2, 5.35) + stund(s, 0.7, 1.7, 0.2)); let fp = ser(fp, [12., -12.], oj); let (f, mut p) = arm(fp, 1, 56. + 10. * sv(s, 1.15) * stund(s, 1.7, 3.3, 0.3) + 30. * j, hall); p.bas.strack -= 0.07 * puls(s, BHOPP[0] - 0.3, BHOPP[0] + 0.05) + 0.05 * puls(s, BHOPP[1] - 0.02, BHOPP[1] + 0.3); p.bas.lyft -= 215. * j; fniss(&mut p, s, stund(s, 5.4, 7.4, 0.2)); (x + 57. * j, stegar((f, p), x, fart, 104.), None) }
            "g7" => { let u = kl(0., 1., (s - REP_UPP) / SVAV); let (f, mut p) = min(ser(star_fp(0.3, [0., 0.], t), [mix(-8., 13., u), -11. * bage(u, 0., 1.) - 3.], 1.), "jatteglad", e(s, 1.5, 1.65)); let u = kl(0., 1., (s - UPP) / (3.8 - UPP)); p.bas.lyft -= 30. * bage(s, 2.4, 2.8) + 300. * u * (2. - u); p.bas.strack += 0.05 * u - 0.09 * puls(s, UPP - 0.35, UPP + 0.05); (B0 + AX + NARA + 170. * u, (f, p), None) }
            // rider
            "g8" | "h2" => { let g = self.gung(id, s, t); let (f, mut p) = min(star_fp(0., [0., 0.], t), "jatteglad", 1.); let fp = ser((f, { p.bas.x = 0.; p }), mot_h, if id == "g8" { stund(s, 3.6, 5.2, 0.15) } else { 0. });
                let fp = if id == "h2" { vinka(fp, s - 1.2, stund(s, 1.2, 5.9, 0.4)) } else { fp }; let u = if id == "g8" { kl(0., 1., s / NED) } else { 1. }; let (x, (f, mut p)) = self.rider(fp, g, if id == "g8" { e(s, NED, NED + 0.3) } else { 1. });
                if id == "g8" { p.bas.lyft -= 95. * (1. - u * u); p.bas.strack -= 0.08 * puls(s, NED - 0.02, NED + 0.4); } (x - 90. * (1. - u), (f, p), None) }
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
    /// höet (2) eller hinken (4) i famnen: in, visar, svaret, och kastet med båda klövarna
    fn famnen(&self, m: &M, t: f64, steg: &str, s: f64, i: usize) -> Alg {
        let (tal, y0): (&'static SakTal, f64) = if i == 2 { (&HO, BAL_Y) } else { (&HI_NER, HINK_Y) }; let bar = |fp: Fp, y: f64| if i == 2 { med_bal(fp, y) } else { med_hink(fp, y) }; let ja = m.f.ja_s[i - 1];
        match steg {
            "c" => { let (x, fart) = vagen(s, &[(-0.3, UTE_V), (1.7, HEMMA)]); let (f, mut p) = bar(stegar(min(star_fp(0., [0., 0.], t), "jatteglad", e(s, 1.3, 1.45)), x, fart, 104.), y0); p.bas.strack += 0.03 * puls(s, 1.7, 2.2); (x, (f, p), Some(tal)) }
            "d" => (HEMMA, bar(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), y0), Some(tal)),
            "e" => { let fp = bl(star_fp(-0.1, [-6., 8.], t), m.pa_market(t), e(s, 0.9, 1.4)); let pausen = stund(s, 1.4, ja - 0.2, 0.3); let (f, mut p) = bar(min(fp, "jatteglad", e(s, ja + 0.5, ja + 0.8)), y0 - 4. * e(s, 0.9, 1.4)); p.bas.luta += 3. * sv(s, 1.1) * pausen; (HEMMA, (f, p), Some(tal)) }
            "f" => (HEMMA, bar(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), y0 - 4.), Some(tal)),
            _ => { let kast = e(s, 0.42, 0.62); let slappt = s >= SLAPP - 1e-6; let (f, mut p) = bar(star_fp(-0.35, [-12., -3. - 8. * e(s, 0.5, 0.8)], t), y0 - 4. + 16. * e(s, 0., 0.4) * (1. - kast) - 34. * kast);
                p.bas.luta += 4. * puls(s, 0.05, 0.5) - 7. * puls(s, 0.42, 1.1); p.bas.x -= 26. * puls(s, 0.42, 1.1); p.bas.strack += -0.05 * puls(s, 0.1, 0.5) + 0.05 * puls(s, 0.45, 0.9); p.bas.lyft -= 26. * puls(s, 0.5, 0.85);
                if slappt { let k = e(s, 0.62, 0.95); p.bas.hall = [0.; 2]; p.bas.fram = [if k < 0.5 { 1. } else { 0. }; 2]; if k >= 0.5 { p.bas.armar = [0.; 2]; p.bas.klapp = 0.; p.bas.arm_y = 0.; } }
                let tal = if i == 4 { if s < 0.36 { &HI_NER } else if s < 0.43 { &HI_SV1 } else if s < 0.5 { &HI_SV2 } else { &HI_UPP } } else { tal }; (HEMMA, (f, p), (!slappt).then_some(tal)) }
        }
    }
    /// älgen på hästens rygg: sitsen följer gungningen, klövarna hänger, och vänster klöv håller repet
    fn rider(&self, (f, mut p): Fp, g: [f64; 2], hall: f64) -> (f64, Fp) {
        let sits = gungad(pa_hast(H_SITS), g); let v = 0.7 * g[0]; let d = vrid([0., -(ella::FOTTER - SITS_R) * ES], v); let fot = [sits[0] - d[0], sits[1] - d[1]];
        let h = (MARK - fot[1]) / ES; p.golv = vec![h, h, 0.]; p.bas.luta += v; for i in 0..2 { p.bas.ben[i] = 0.; p.bas.ben_y[i] = -90.; p.bas.ben_s[i] = -0.95; }      // riggens ben göms, benen() ritar dem
        let x = B0 + fot[0];
        let hand = gungad(pa_hast(H_TYGEL), g); (x, nar((f, p), 0, [512. + (B0 + hand[0] - x) / ES, ella::FOTTER + (hand[1] - MARK) / ES], hall))
    }
}
/// älgens ben på hästen, som på ankan i A (benvariant 2, Sannas val 29/12): bakom kroppen och framför hästens sida, så att bara nedre delen och klövarna sticker fram. De dinglar i otakt
const BEN: [f64; 3] = [27., 30., -8.];    // vinkel, isär, ner
fn benen<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let Some((x, (f, p), _)) = m.algen(t) else { return Svgr::empty() }; let b = &p.bas; let [v, isar, ner] = BEN;
    let ben: Vec<Svgr<'a>> = [("ella-leg-l.png", 434., 1.), ("ella-leg-r.png", 604., -1.)].into_iter().enumerate().filter_map(|(i, (n, px, sg))| ctx.get_image(n).map(|im| svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({:.3} {px} 730)", -sg * isar, b.sank + ner, sg * v + 4. * sv(t + 0.8 * i as f64, 0.45))}><image href={im.href()} width="1024" height="1024" /></g>))).collect();
    svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)"><g transform={format!("translate(960 1000) scale({ES}) translate({:.3} {:.3}) rotate({:.3} 512 {})", b.x - 512., b.lyft - p.golv.first().unwrap_or(&0.) - ella::FOTTER, f.luta + b.luta + 2. * b.rikt, ella::FOTTER)}>{ben}</g></g>)
}
const H_SITS: [f64; 2] = [715., 366.];    // hästens rygg under älgen, i bildens px
const SITS_R: f64 = 786.;                 // den punkt på älgen som ligger mot ryggen, i riggpx
const H_TYGEL: [f64; 2] = [372., 190.];   // där klöven håller repet

impl Bokstav for H {
    fn hel_arm(&self) -> bool { true }      // hela armen framför saken (Sanna 2026-12-30)
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-h", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> { match id { "2y" => Some([HEMMA, 560., 1.75]), "4d" => Some([HEMMA, 560., 1.7]), "5a" | "5x" | "5e" | "5g" => Some([1000., 452., 0.86]), "3g" => Some([1200., 465., 0.86]), "g5" | "g6" | "g7" => Some([B0 + 930., 430., 0.84]), "g8" | "h2" => Some([B0 + 1030., 385., 0.8]), _ => None } }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { if t >= m.t0("g5") - 1e-4 { B0 + 170. } else { m.vaskan_x(t) } }
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] { let (sl, s) = m.slag_vid(t); self.vaskskak(sl.id, s) }
    fn lock(&self, m: &M, t: f64) -> f64 {
        let g = t - m.t0("g5"); if g > -1e-4 { return e(g, 0.05, 0.45); } if m.ute(t) { return 0.; }
        m.lock(t) * (1. - e(t, m.t0("3x") + 1.0, m.t0("3x") + 1.6) * (1. - e(t, m.t0("3g") + 3.2, m.t0("3g") + 3.8)))
    }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { vec![(m.t0("1x") + HEM + 0.1, 1, false), (m.t0("2z") + STRA[1] + 0.1, 1, false), (m.t0("4x") + ROP[3], 1, false), (m.t0("g8") + 3.9, 1, false)] }
    fn market(&self, _m: &M, t: f64, id: &str, s: f64) -> Min {
        match id {
            "1b" => Min { blick: Some(0.9), ..Min::default() },
            "1x" => { let k = stund(s, PA, AV, 0.2); let d = drag(s); Min { blick: Some(mix(0.8, 0.5, k)), vick: 10. * d + 3. * sv(s, 1.1) * k, kisar: 0.25 * k * f64::from(d < 0.), ..Min::default() } }
            "2b" => Min { blick: Some(-0.6), ..Min::default() },
            "2z" => { let k = stund(s, STRA[1], STRA[2], 0.15); let ef = stund(s, STRA[1], 4.2, 0.2); Min { blick: Some(mix(0.8, 0.9, k)), vick: 8. * sv(s, 2.4) * k, hopp: 10. * sv(s, 2.4).abs() * k, kisar: 0.8 * k + 0.3 * (ef - k).max(0.), ..Min::default() } }
            "3b" => Min { blick: Some(0.9), ..Min::default() },
            "4b" => Min { blick: Some(-0.7 + 1.4 * e(s, 1.2, 1.5)), ..Min::default() },
            // busar: tittar åt andra hållet när hinken svarar
            "4x" => { let oskyldig = stund(s, 7.5, ROP[3] - 0.1, 0.15); let k = stund(s, 11.7, 13.8, 0.2); Min { blick: Some(mix(0.8, -0.9, oskyldig)), vick: 5. * sv(s, 0.7) * oskyldig + 6. * sv(s, 2.4) * k, hopp: 14. * sv(s, 2.4).abs() * k + 9. * sv(s, 2.4).abs() * oskyldig, kisar: 0.7 * k + 0.5 * oskyldig, ..Min::default() } }
            "5x" => Min { blick: Some(0.8), hopp: 26. * puls(s, BOING, BOING + 0.4), ..Min::default() },
            "f2" => { let k = stund(s, 2.4, 6.3, 0.3); Min { blick: Some(0.3), hopp: 8. * sv(s, 1.6).abs() * k, ..Min::default() } }
            // gungar i samma takt som hästen
            "g8" | "h2" => Min { blick: Some(0.6), vick: 2.2 * self.gung(id, s, t)[0], ..Min::default() },
            "g5" | "g6" | "g7" => Min { blick: Some(0.7), ..Min::default() },
            _ => Min::default(),
        }
    }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] { let k = (PI * u).sin(); match i { 1 => [0., -30. * k, -190. * u], 2 => [0., 40. * k, 150. * u], 4 => [0., -20. * k, 170. * u + 16. * (4. * PI * u).sin() * k], _ => [0., -40. * k, -190. * u] } }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] { if s <= 0. { return [0.; 3]; } let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid)); match i { 1 => [0., 0., 8. * ut(2.6, 0.9)], 2 => [0., -10. * ut(2.2, 1.0).abs(), 2. * ut(2.2, 1.0)], 4 => [0., -3. * ut(3.6, 1.0).abs(), 6. * ut(1.8, 1.4)], _ => [14. * ut(1.4, 1.2), 0., 4. * ut(1.4, 1.2)] } }
    fn landljud(&self, _m: &M, _i: usize) -> Option<(&'static str, f64)> { None }

    /// hatten guppar efter i galoppen, och åker upp på hårtofsen
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); let ly = |t: f64| if t < m.t0(sl.id) { None } else { m.algen(t).map(|q| q.1.1.bas.lyft) };
        let gupp = match (ly(t), ly(t - 0.08)) { (Some(a), Some(b)) => kl(0., 34., 0.9 * (a - b)), _ => 0. };
        let [k, v] = self.haret(sl.id, s); let upp = (TUFS - 30.) * k + gupp; let vv = v * k;
        let hatt = svgr!(<g transform={format!("rotate({:.2} 512 {ROT_Y}) translate(0 {:.2})", 1.2 * vv, -upp)}>{plagg}</g>);
        svgr!(<g>{(k > 0.02).then(|| tofsen(ctx, [512., ROT_Y], TUFS, k, vv))}{hatt}</g>)
    }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t);
        match sl.id {
            "1x" => { let (c, rx, ry, _, kring, _) = lasso(s, [0.; 2]); if kring { rep(ogla([0., c[1] - HORN[1]], rx, ry, 0., 180.)) } else { Svgr::empty() } }
            "2z" if (STRA[1]..STRA[2]).contains(&s) => stra([96. + 5. * sv(s, 4.), 14. + 12. * sv(s, 4.)], 20. + 12. * sv(s, 4.), 96.),
            _ => storre(m, ctx, t, "hast.png", HAST, 205., 107.),
        }
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); let [bx, by, bb] = BOCKEN;
        l.bak.push(m.skugga(bx, by - 2., bb * 0.46, 9., 0.14)); l.bak.push(star_bild(ctx, "bock.png", BOCK, bx, by, bb));
        let sadel = |[x, y]: [f64; 2], v: f64| sakbild(ctx, &m.f.ting[2], x, y, SADEL_B, v, [1., 1.]);
        if t > m.t0("3g") + 1.9 { let a = t - m.t0("3g") - 1.9; let h = m.f.ting[2].hand; let u = kl(0., 1., a / 0.35); let q = kurva([h[0] + DIT - HEMMA, h[1]], SADEL_BOCK, u * u, 0.); let k = 0.06 * puls(a, 0.33, 0.6); l.bak.push(sakbild(ctx, &m.f.ting[2], q[0], q[1], SADEL_B, 0., [1. + k, 1. - k])); }
        // stråna som blåser in i 2b ligger kvar på golvet tills höet är packat
        let s2 = t - m.t0("2b"); if (0. ..m.t0("2h") - m.t0("2b")).contains(&s2) { for i in 0..3 { let a = s2 - 0.35 - 0.55 * i as f64; if a <= 0. { continue; } let u = kl(0., 1., a / 2.3); let x = [330., 210., 440.][i];
            l.bak.push(stra([mix(-60., x, e(u, 0., 1.)), mix([520., 420., 600.][i], [962., 985., 1000.][i], u * u) - 60. * bage(u, 0., 0.5)], 30. * sv(a.min(2.3), 0.8) * (1. - e(u, 0.8, 1.)) + [8., -14., 20.][i] + 30. * (1. - u), 90.)); } }
        match id {
            // det som låter utanför bild syns som ljudbågar i kanten
            "3b" => for a in [0.2, 0.85] { l.fram.push(ekot([1990., 640.], s - a, "#D9A21B", 200.)); },
            "4b" => for (a, r) in [(0.3, 330.), (1.25, 270.), (1.85, 220.)] { l.fram.push(ekot([-90., 620.], s - a, "#3F8FD6", r)); },
            "1x" => { if let Some((x, fp, _)) = m.algen(t).filter(|_| s < HEM) { let h = klov(x, &fp, 0); let (c, rx, ry, v, kring, slak) = lasso(s, h);
                let kn = [c[0] + rx * v.to_radians().cos(), c[1] + ry * v.to_radians().sin()]; let r = if kring { 2. * (1.3 * t).sin() + self.market(m, t, id, s).vick } else { 0. };
                let kn = if kring { let q = vrid([kn[0] - HORN[0], kn[1] - HORN[1]], r); [HORN[0] + q[0], HORN[1] + q[1]] } else { kn };
                let runt = if kring { rep(ogla(c, rx, ry, 180., 360.)) } else { rep(ogla(c, rx, ry, 0., 360.)) };
                l.mellan.push(svgr!(<g transform={format!("rotate({r:.2} {} {})", HORN[0], HORN[1])}>{runt}</g>)); l.mellan.push(rep(hanger(kn, h, slak)));
                let g = (h[1] - kn[1]).atan2(h[0] - kn[0]).to_degrees(); l.mellan.push(handtag(kn, g - 90. + if kring { 0. } else { 180. }, 0.62)); l.fram.push(handtag([h[0] - 14. * g.to_radians().cos(), h[1] - 14. * g.to_radians().sin()], g - 90., 0.9)); } }
            "2z" => { let bal = [HEMMA - 90., MARK + (560. - ella::FOTTER) * ES]; let vid = [HORN[0] + 96., HORN[1] + 14.]; let mal = [430., 700.];
                if (STRA[0]..STRA[1]).contains(&s) { let u = (s - STRA[0]) / (STRA[1] - STRA[0]); let q = kurva(bal, vid, u, 120.); l.fram.push(stra(q, 20. - 360. * (1. - u), 96.)); }
                else if (STRA[2]..STRA[3]).contains(&s) { let u = (s - STRA[2]) / (STRA[3] - STRA[2]); let q = [mix(vid[0], mal[0], e(u, 0., 1.)) + 26. * sv(u, 1.5) * (1. - u), mix(vid[1], mal[1], u)]; let b = stra(q, 20. + 34. * sv(u, 1.5), 96.); if u < 0.75 { l.fram.push(b); } else { l.i_vaskan.push(b); } } }
            "3x" => if let Some([x, y, v]) = self.sadeln(m, s) { l.mellan.push(sadel([x, y], v)); },
            "4x" => { let c = [HEMMA, MARK + (HINK_MITT - ella::FOTTER) * ES]; for (i, &a) in ROP.iter().enumerate() { let rosa = "#D8719C"; let bla = "#3F8FD6";
                if i < 2 { l.fram.push(ekot(c, s - a - 0.95, bla, 185.)); l.fram.push(ekot(c, s - a - 1.55, bla, 160.)); } else if i == 2 { l.fram.push(ekot(c, s - a, rosa, 185.)); l.fram.push(ekot(c, s - a - 0.6, rosa, 160.)); } else { l.fram.push(ekot(HORN, s - a, rosa, 150.)); } } }
            "f2" | "f3" => { let k = if id == "f2" { e(s, 1.45, 1.75) } else { 1. }; l.mellan.push(stran_ur(self.vaskan_x(m, t), self.vaskskak(id, s), k, t)); }
            _ => {}
        }
        l
    }
    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { hagen(ctx, t, if t >= m.t0("g5") - 1e-4 { B0 } else { 0. }) }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); let blinkar = f64::from((t * 0.29).fract() > 0.95);
        if t < m.t0("g5") - 1e-4 {
            l.mellan.push(stran_ur(self.vaskan_x(m, t), [0.; 2], 1., t)); let a = t - m.t0("g4");
            if a >= 0.8 { let ny = e(a, 1.0, 1.3); l.mellan.push(svgr!(<g opacity={ny} transform={format!("translate({} {}) scale({HK})", HX - HB / 2., MARK - HAST[1] * HK)}>{hastansikte(ctx, Min_ { blund: blinkar, mun: stund(a, 1.5, 2.1, 0.1), glad: f64::from((2.4..4.2).contains(&a)), ..Min_::default() })}</g>)); }
            l.fram.extend(tuvor(ctx, t, 0.)); return l;
        }
        if id == "g5" { l.mellan.push(stran_ur(B0 + 170., [0.; 2], 1. - e(s, 0., 0.16), t)); }
        // hästen gungar, med ansiktet
        let g = self.gung(id, s, t); let rider = matches!(id, "g8" | "h2"); let g6 = t - m.t0("g6");
        let tofs = if g6 < HAR { 0. } else { let a = g6 - HAR; e(a, 0., 0.1) + 0.35 * guppar(a) };
        let hm = match id { "g5" => { let ater = stund(s, 1.9, KITTLAS, 0.15); let k = stund(s, KITTLAS, 5.9, 0.1); Min_ { blund: blinkar, mun: ater * sv(s, 1.6).abs() * 0.7 + 0.8 * k, glad: k + stund(s, 7.6, 8.8, 0.1), ..Min_::default() } }
            "g6" => { let oj = stund(s, HAR, 5.2, 0.05); Min_ { blund: blinkar, mun: 0.9 * oj, glad: stund(s, 1.9, HAR - 0.15, 0.1) + e(s, 5.2, 5.3), tofs, vaj: 8. * guppar(s - HAR - 0.1) } }
            _ => Min_ { blund: blinkar, glad: f64::from(rider && (s % 5.) > 3.4), mun: 0., tofs, vaj: 2. * g[0] * f64::from(rider) } };
        let mut h: Vec<Svgr<'a>> = vec![star_bild(ctx, "hast.png", HAST, HX, MARK, HB), svgr!(<g transform={format!("translate({} {}) scale({HK})", HX - HB / 2., MARK - HAST[1] * HK)}>{hastansikte(ctx, hm)}</g>)];
        let g7 = t - m.t0("g7");
        if g7 >= REP_UPP { let [baksida, framsida] = self.repet(g7); h.insert(0, baksida); h.push(framsida); }
        l.bak.push(m.skugga(B0 + HX + g[1], MARK + 5., HB * 0.42, 12., 0.13)); l.bak.push(svgr!(<g transform={format!("translate({B0} 0) {}", gung_tr(g))}>{h}</g>)); if rider { l.mellan.push(benen(m, ctx, t)); }
        // sakerna ur väskan
        let fran = [B0 + 170., MARK - 110.]; let hand = m.algen(t).filter(|_| !rider).map(|(x, fp, _)| klov(x, &fp, 1)).unwrap_or([0.; 2]);
        let g5 = t - m.t0("g5");
        let mut sak = |i: usize, [x, y]: [f64; 2], b: f64, v: f64, sk: [f64; 2], ur: bool, bakom: bool| { let q = sakbild(ctx, &m.f.ting[i], x, y, b, v, sk); if ur { l.i_vaskan.push(q); } else if bakom { l.mellan.push(q); } else { l.fram.push(q); } };
        let pa_mark = |i: usize, [x, y, b]: [f64; 3]| { let wh = m.f.ting[i].wh; [B0 + x, y - b * wh[1] / wh[0] / 2.] };
        let duns = |a: f64| { let k = puls(a, 0., 0.35); [1. + 0.08 * k, 1. - 0.1 * k] };
        // höet: till klöven, hästen äter, ner på marken
        let i_hand = |h: [f64; 2], dx: f64, dy: f64| [h[0] + dx, h[1] + dy];
        if g5 >= HO_UPP { let u = kl(0., 1., (g5 - HO_UPP) / SVAV); let hh = i_hand(hand, 34., -46.);
            if g5 < HO_UPP + SVAV { sak(1, kurva(fran, hh, u, 520.), 210., -20. * (PI * u).sin(), [mix(0.7, 1., u); 2], u < 0.18, true); }
            else if g5 < HO_NER { sak(1, hh, 210., 4. * sv(g5, 1.6) * stund(g5, 1.9, 5.8, 0.2), [1., 1.], false, false); }
            else { let u = kl(0., 1., (g5 - HO_NER) / 0.55); let hh = if g5 < HO_NER + 0.02 { hh } else { let (x, fp, _) = m.algen(m.t0("g5") + HO_NER).unwrap(); i_hand(klov(x, &fp, 1), 34., -46.) }; sak(1, kurva(hh, pa_mark(1, HO_MARK), u, 40.), mix(210., HO_MARK[2], u), 0., duns(g5 - HO_NER - 0.55), false, false); } }
        if g5 >= HINK_UPP { let u = kl(0., 1., (g5 - HINK_UPP) / SVAV); sak(3, kurva(fran, pa_mark(3, HINK_MARK), u, 660.), HINK_MARK[2], 14. * sv(u, 1.5) * (1. - u), if u < 1. { [mix(0.7, 1., u); 2] } else { duns(g5 - HINK_UPP - SVAV) }, u < 0.18, true); }
        if g6 >= BORST_UPP { let u = kl(0., 1., (g6 - BORST_UPP) / SVAV); let bv = 130. + 14. * sv(g6, 1.15) * stund(g6, 1.7, 3.3, 0.3) + 10. * bage(g6, BHOPP[0], BHOPP[1]); let hh = i_hand(hand, 74., -84.);
            if g6 < BORST_UPP + SVAV { sak(4, kurva(fran, hh, u, 520.), 250., -360. * (1. - u) + bv, [mix(0.7, 1., u); 2], u < 0.18, true); }
            else if g6 < BORST_NER { sak(4, hh, 250., bv, [1., 1.], false, false); }
            else { let u = kl(0., 1., (g6 - BORST_NER) / 0.55); let (x, fp, _) = m.algen(m.t0("g6") + BORST_NER).unwrap(); sak(4, kurva(i_hand(klov(x, &fp, 1), 74., -84.), pa_mark(4, BORST_MARK), u, 40.), mix(250., BORST_MARK[2], u), mix(bv, 180., u), duns(g6 - BORST_NER - 0.55), false, false); } }
        l.fram.extend(tuvor(ctx, t, B0)); l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let bit = |fil: &str, t: f64, vol: f64, langd: f64, fade: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol, "langd": langd, "fadeIn": 0.03, "fade": fade });
        let ton = |namn: &str, t: f64, vol: f64| json!({ "fil": format!("assets/ljud/roster/alfabet/abc-h-recept-3/{namn}.m4a"), "t": t, "vol": vol });
        let klapp = |t: f64, n: usize, v: f64| (0..n).map(|i| fx(&format!("klipp-klapp-{}", 1 + i % 2), t + 0.263 * i as f64, v)).collect::<Vec<_>>();
        let mut l = klapp(at("a1", 0.1), 9, 0.5); l.extend([fx("hopp-mjuk-1", at("a1", HEJ + 0.05), 0.35), fx("landa-mjuk-1", at("a1", HEJ + 0.5), 0.35)]); l.extend(klapp(at("a1", 7.7), 5, 0.35)); l.extend(klapp(at("a2", 0.15), 6, 0.5));
        // lassot
        for i in 0..4 { l.push(fx("swoosh-1", at("1b", 0.3 + 0.62 * i as f64), 0.3)); } for i in 0..8 { l.push(fx("swoosh-1", at("1x", 0.1 + 0.59 * i as f64), 0.22)); }
        l.extend([fx("svansvift-2", at("1x", KAST), 0.6), fx("landa-mjuk-1", at("1x", PA), 0.6), fx("tra-knarr-1", at("1x", 7.2), 0.25), fx("svansvift-1", at("1x", 8.5), 0.4), fx("fniss-5", at("1x", 9.2), 0.45), fx("swoosh-2", at("1x", LYFT), 0.4), fx("klapp-1", at("1h", 0.72), 0.4)]);
        // höet
        l.extend([fx("prassel-ho-1", at("2b", 0.2), 0.7), fx("prassel-ho-1", at("2b", 1.7), 0.5), fx("prassel-ho-1", at("2x", 1.0), 0.4), fx("alg-hihi-1", at("2y", 0.4), 1.12), fx("alg-hihi-3", at("2y", 3.4), 1.76), fx("svansvift-1", at("2z", STRA[0]), 0.35), fx("fniss-6", at("2z", 1.5), 0.55), fx("alg-hihi-2", at("2z", 2.9), 0.9), fx("prassel-ho-1", at("2h", 0.7), 0.6)]);
        // sadeln
        l.extend([bit("galgar/galgar-1", at("3b", 0.2), 0.4, 0.6, 0.15), bit("galgar/galgar-1", at("3b", 0.85), 0.35, 0.6, 0.15), bit("galgar/galgar-1", at("3x", 0.6), 0.25, 0.5, 0.15), fx("landa-mjuk-2", at("3x", LAGG[0] + 0.48), 0.6), fx("landa-mjuk-3", at("3x", LAGG[1] + 0.48), 0.6), fx("skrammel-1", at("3x", SKAK[0]), 0.4), fx("swoosh-1", at("3x", TILLBAKA[0][0]), 0.35), fx("boing-1", at("3x", SKUTT), 0.45), fx("landa-mjuk-1", at("3x", TILLBAKA[1][1]), 0.6), fx("alg-hmpf-1", at("3x", 6.15), 0.6), fx("alg-hihi-1", at("3x", 11.3), 0.9), fx("landa-mjuk-4", at("3g", 2.2), 0.7)]);
        // hinken: ekot är samma ljud lägre och lägre
        let eka = |fil: &str, t: f64, v: f64| [(0., 1.), (0.95, 0.5), (1.55, 0.25)].map(|(d, k)| fx(fil, t + d, v * k));
        l.extend(eka("alg-ooo-1", at("4b", 0.2), 0.7)); l.extend(eka("alg-ooo-1", at("4x", ROP[0]), 1.0)); l.extend(eka("alg-ooo-3", at("4x", ROP[1]), 1.0));
        for (d, k) in [(0., 2.0), (0.6, 0.9)] { l.push(ton("x-halsar", at("4x", ROP[2] + d), k)); } l.extend([fx("alg-oj-1", at("4x", ROP[2] + 0.25), 0.4), fx("fniss-7", at("4x", 12.95), 0.5), fx("alg-hihi-2", at("4x", 13.15), 0.8), fx("hink-dunk-1", at("4h", 0.7), 0.4)]);
        // borsten
        l.extend([bit("borsta/borsta-1", at("5a", 2.0), 0.7, 2.2, 0.2), bit("borsta/borsta-2", at("5x", 1.9), 0.7, 2.2, 0.2), fx("boing-2", at("5x", BOING), 0.6), fx("swoosh-1", at("5e", PYS[0]), 0.3), bit("borsta/borsta-3", at("5h", 0.75), 0.5, 0.7, 0.2)]);
        l.extend([fx("prassel-ho-1", at("f2", 2.2), 0.5), fx("fniss-8", at("f2", 2.5), 0.45), fx("prassel-ho-1", at("f2", 5.4), 0.3)]);
        // hagen
        l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("g1", 0.), at("h1", -0.3), 0.12, 1.5, 0.8)); l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("h2", 0.), m.langd, 0.12, 0.6, 1.5));
        l.extend([fx("alg-hmm-1", at("g2", 2.65), 0.9), bit("gnagg/gnagg-3", at("g4", 1.5), 0.7, 1.0, 0.3), fx("lampa-klick-3", at("g5", 0.1), 0.6), fx("swoosh-2", at("g5", HO_UPP), 0.35), fx("prassel-ho-1", at("g5", HO_UPP + SVAV), 0.6), bit("hast-ater/hast-ater-1", at("g5", 1.9), 0.6, 1.7, 0.2), bit("gnagg-fniss/gnagg-fniss-1", at("g5", KITTLAS), 0.7, 1.2, 0.3), fx("landa-mjuk-2", at("g5", HO_NER + 0.5), 0.6), fx("boing-1", at("g5", HINK_UPP), 0.3), fx("hink-dunk-1", at("g5", HINK_UPP + SVAV), 0.4)]);
        l.extend([fx("swoosh-1", at("g6", BORST_UPP), 0.35), bit("borsta/borsta-1", at("g6", 1.7), 0.7, 1.9, 0.2), fx("swoosh-2", at("g6", BHOPP[0]), 0.35), bit("borsta/borsta-2", at("g6", 3.75), 0.6, 0.45, 0.15), fx("boing-2", at("g6", HAR), 0.6), bit("gnagg-fniss/gnagg-fniss-2", at("g6", 6.6), 0.6, 1.1, 0.3), fx("landa-mjuk-1", at("g6", BORST_NER + 0.5), 0.5), fx("svansvift-2", at("g7", REP_UPP), 0.5), fx("landa-mjuk-3", at("g7", REP_UPP + SVAV), 0.6)]);
        l.extend([fx("swoosh-2", at("g7", UPP), 0.4), fx("landa-mjuk-2", at("g8", NED), 0.6)]); for i in 0..6 { l.push(fx("gung-knarr-1", at("g8", 0.6 + 1.19 * i as f64), 0.14)); } for i in 0..5 { l.push(fx("gung-knarr-1", at("h2", 0.3 + 1.19 * i as f64), 0.14)); }
        l
    }
}
const ROT_Y: f64 = 250.;                  // hårtofsens rot i pannan, i riggpx
const HINK_MITT: f64 = 600.;              // hinkens öppning framför magen, i riggpx
impl H {
    /// hopprepet i hagens mått på den stillastående hästen, s in i g7: öglan flyger ur väskan, träs över mulen (baksidan bakom hästen), och ändarna svingas över nacken
    fn repet<'a>(&self, s: f64) -> [Svgr<'a>; 2] {
        let [a, b] = H_GRIMMA.map(pa_hast); let (hand, fran) = (pa_hast(H_TYGEL), [170., MARK - 110.]); let u = kl(0., 1., (s - REP_UPP) / SVAV);
        let k = e(s, REP_UPP + 0.62 * SVAV, REP_UPP + SVAV + 0.12); let w = e(s, REP_UPP + SVAV + 0.05, REP_UPP + SVAV + 0.5); let stor = mix(0.5, 1., e(u, 0., 0.35));
        let c = kurva(fran, [(a[0] + b[0]) / 2., (a[1] + b[1]) / 2.], u, 560.); let l = ((b[0] - a[0]).powi(2) + (b[1] - a[1]).powi(2)).sqrt() / 2.; let v = (b[1] - a[1]).atan2(b[0] - a[0]).to_degrees() + 200. * (1. - u) * (1. - k);
        let (rx, ry) = (mix(100., l, k) * stor, mix(84., 17., k) * stor); let varld = |q: [f64; 2]| { let r = vrid(q, v); [c[0] + r[0], c[1] + r[1]] };
        let bit = |fr: f64, till: f64| (0..=24).map(|i| { let g = mix(fr, till, i as f64 / 24.).to_radians(); let q = varld([rx * g.cos(), ry * g.sin()]); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { " L" }, q[0], q[1]) }).collect::<String>();
        let knut = varld([rx, 0.]); let andar: Vec<Svgr<'a>> = [-1., 1.].into_iter().map(|d| { let slap = [knut[0] - 80. * stor + 16. * d, knut[1] - 105. * stor + 26. * d]; let q = kurva(slap, [hand[0] + 6. + 9. * d, hand[1] + 26.], w, 190.);
            let pek = mix((slap[1] - knut[1]).atan2(slap[0] - knut[0]).to_degrees() - 90., -22. - 17. * d, w); svgr!(<g>{rep(hanger(knut, q, mix(-20., 52. + 8. * d, w)))}{handtag(q, pek, 0.85 * stor)}</g>) }).collect();
        // sidan mot oss är den som buktar åt höger, över kinden
        let hel = k < 0.25; [if hel { Svgr::empty() } else { rep(bit(0., 180.)) }, svgr!(<g>{rep(bit(if hel { 0. } else { 180. }, 360.))}{andar}</g>)]
    }
}
const H_GRIMMA: [[f64; 2]; 2] = [[122., 118.], [160., 312.]];
