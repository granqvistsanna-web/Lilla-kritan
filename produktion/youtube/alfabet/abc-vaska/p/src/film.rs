//! ABC väska P – Älgen ska leka i snön, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-p/manus.md.
//! Fem slingor (päron, popcorn, skridskorna som är fel, pottan som hatt, pepparkakan), snön med pulkan, backen och drivan.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const PARON: SakTal = sak("paron.png", 297., 420., (150., 385.), (30., 300.), 0.60, None, &[]);
const POPCORN: SakTal = sak("popcorn.png", 433., 560., (216., 520.), (60., 420.), 0.48, None, &[]);
const SKRIDSKO: SakTal = sak("skridsko.png", 440., 395., (290., 60.), (290., 60.), 0.40, None, &[]);
const POTTA: SakTal = sak("potta.png", 640., 564., (330., 530.), (60., 420.), 0.515, None, &[]);
const KAKA: SakTal = sak("pepparkaka.png", 516., 640., (165., 590.), (60., 420.), 0.46, None, &[]);
/// ett löst popcorn i handen, som äts upp i ett bett
const POPP: SakTal = sak("popcorn-1.png", 240., 233., (128., 222.), (120., 200.), 0.62, Some((120., 116.)), &[[120., 116., 220.]]);

const SLAG: &[Slag] = &[
    // öppningen: älgen hälsar tillbaka, och kylan syns innan Malin säger den
    slag("a1", Sidan, 7.3, &[(1.6, "Hej, älgen!"), (5.9, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.2, &[(1.9, "Älgen ska leka i snön!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven P!")]),
    slag("a4", Sidan, 4.4, &[(0.5, "Bara saker på P får följa med.")]),
    // 1 päronet: det faller mellan hornen på pannbandet
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.2, &[(0.4, "Vad letar älgen efter?")]),
    slag("1c", Sidan, 3.6, &[(1.7, "Hittade älgen något?")]),
    slag("1x", Sidan, 4.8, &[(2.0, "Nämen! Var kom det ifrån?")]),
    slag("1d", Sidan, 2.6, &[(0.4, "Ett päron!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar päron på P?")]),
    slag("1f", Sidan, 2.8, &[(0.2, "Ja! Päron börjar på P.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.6, &[(1.5, "Päronet ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 popcornen, gissa ljudet: det poppar utanför bild i 3 s innan något syns. Sedan hoppar de in själva, och ett landar på P:et
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 7.8, &[(0.6, "Vad är det som poppar?")]),
    slag("2x", Sidan, 3.8, &[(1.5, "Titta på P!")]),
    slag("2c", Sidan, 2.5, &[]),
    slag("2d", Sidan, 2.4, &[(0.4, "Popcorn!")]),
    slag("2e", Sidan, 2.8, &[]),
    slag("2f", Sidan, 3.2, &[(0.2, "Ja! Popcorn börjar också på P.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.8, &[(1.7, "Popcornen ligger i väskan.")]),
    // 3 skridskorna börjar på S: älgen åker in, och benen glider isär
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 3.6, &[(0.7, "Vad är det för ljud?")]),
    slag("3c", Sidan, 3.2, &[]),
    slag("3x", Sidan, 5.0, &[(1.9, "Hoppsan! Så halt det var!")]),
    slag("3d", Sidan, 2.6, &[(0.4, "Skridskor!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar skridskor på P?")]),
    slag("3f", Sidan, 3.4, &[(0.3, "Nej. Skridskor börjar på S.")]),
    slag("3g", Sidan, 5.2, &[(0.5, "Skridskorna får stanna hemma.")]),
    // 4 pottan: det tokiga. Ingen siluett före: den avslöjade skämtet
    slag("4a", Sidan, 2.3, &[(0.35, "Vad letar älgen efter?")]),
    slag("4b", Sidan, 2.6, &[]),
    slag("4c", Sidan, 3.6, &[]),
    slag("4x", Sidan, 7.0, &[(0.4, "Har älgen en ny hatt?")]),
    slag("4d", Sidan, 2.8, &[(0.4, "Det är ju en potta!")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.5, &[]),
    // 5 pepparkakan, gissa siluetten: filmens enda. Älgen gör likadant
    slag("5q", Uppifran, 4.8, &[(0.4, "Vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.6, &[(1.0, "Vad är det som luktar så gott?")]),
    slag("5c", Sidan, 2.5, &[]),
    slag("5d", Sidan, 2.4, &[(0.4, "En pepparkaka!")]),
    slag("5x", Sidan, 6.4, &[(1.7, "Älgen gör likadant!")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.5, &[]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska, popcornet i smyg, vägen dit
    slag("f1", Uppifran, 2.6, &[(0.4, "Väskan är full.")]),
    slag("f2", Sidan, 3.9, &[]),
    slag("f2b", Sidan, 4.3, &[]),       // närbild: tittar sig omkring och äter upp popcornet
    slag("f3", Sidan, 4.4, &[(0.9, "Nu går älgen ut i snön.")]),
    // snön: kritan ritar pulkan, backen, drivan
    slag("g1", Sidan, 5.4, &[(3.9, "Framme!")]),
    slag("g2", Sidan, 5.6, &[(0.5, "Men vad ska älgen åka på?"), (3.2, "Skridskorna är ju hemma.")]),
    slag("g3", Sidan, 7.2, &[(0.6, "Kritan ritar något på P."), (3.4, "Hmm."), (5.1, "Vad blir det?")]),
    slag("g4", Sidan, 6.0, &[(0.5, "En pulka!"), (2.2, "Pulka börjar på P."), (4.4, "Tack, kritan!")]),
    slag("g5", Sidan, 5.2, &[(2.6, "Päron."), (3.9, "Popcorn.")]),
    slag("g6", Sidan, 4.0, &[(0.4, "Pepparkaka."), (2.0, "Och en potta!")]),
    slag("g7", Sidan, 2.5, &[]),
    slag("g7b", Sidan, 1.9, &[]),
    slag("g8", Sidan, 9.4, &[(1.1, "Oj! Älgen är alldeles vit!")]),
    slag("g9", Sidan, 3.2, &[(0.7, "En gång till!")]),      // här klipps filmen i en mix
    // P:et i helbild och hej då
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven P."), (2.2, "Päron."), (3.4, "Popcorn."), (4.6, "Potta."), (5.8, "Pepparkaka."), (7.0, "Pulka."), (8.6, "Alla börjar på P!")]),
    slag("h2", Sidan, 6.6, &[(0.3, "Hej då, älgen!"), (2.8, "Hej då, P!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-p",
    vagg: "#F9DDD6", golv: "#FDF0EC", list: "#EDC2B7", skugga: "#7A2E2A", farg: "#5B5FC7", linje: "#41459E",      // ljust varmrosa, en ljus ton av den röda väskan
    toner: ["abc-p-recept-3/x-glad.m4a", "abc-p-recept-3/x-ja.m4a", "abc-p-recept-3/x-nej.m4a", "abc-p-recept-3/x-hejda.m4a"],
    huvud: [-80., -238., 48., 60.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [273.5, 195.5, 469.5, 176.5], plagg_under: true,      // pannbandet: ögonbrynen ovanpå
    ting: [
        Ting { bild: "paron", wh: [297., 420.], ord: "päron", tal: &PARON, v: -10., ut: 1., hand: [942., 452.], slapp: [919., 442.] },
        Ting { bild: "popcorn", wh: [433., 560.], ord: "popcorn", tal: &POPCORN, v: -8., ut: -1., hand: [944., 444.], slapp: [922., 431.] },
        Ting { bild: "skridsko", wh: [440., 395.], ord: "skridsko", tal: &SKRIDSKO, v: 0., ut: 1., hand: [HEMMA, 850.], slapp: [HEMMA, 850.] },
        Ting { bild: "potta", wh: [640., 564.], ord: "potta", tal: &POTTA, v: -8., ut: -1., hand: [938., 436.], slapp: [912., 426.] },
        Ting { bild: "pepparkaka", wh: [516., 640.], ord: "pepparkaka", tal: &KAKA, v: -8., ut: 1., hand: [980., 433.], slapp: [952., 420.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 1.5, 5.0, 2.2, 2.2],
    broms: &[2, 5],
    charm: true, bonk: true, ute_kam: [900., 480., 0.9], vaska_ute: 240., alg_ute: 780.,
    ritad: Ritad { bild: "pulka.png", wh: [1200., 392.], skala: 0.6, x: PX, fot: MARK + 16., ord: "pulka", kontur: include_str!("../data/pulka-kontur.json"), vanta: [-40., -330.], farg: "#1F6FAE" },
    hopp: &[Hopp { i: 1, slag: "g5", s: 2.5, mal: [600., MARK + 60.], b: 122., hojd: 330. }, Hopp { i: 2, slag: "g5", s: 3.8, mal: [770., MARK + 60.], b: 142., hojd: 330. }, Hopp { i: 5, slag: "g6", s: 0.3, mal: [945., MARK + 60.], b: 150., hojd: 330. }],
};

// ---- måtten ----
const PX: f64 = 1400.;                    // pulkan, och älgen på den
const ALG_PX: f64 = PX - 30.;
const SITS: f64 = 62.;                    // så högt älgen sitter på pulkan
const HB: f64 = 640. * 0.515 * ES;        // pottans bredd i bild, lika stor i handen och på huvudet
const HATT_Y: f64 = 258.;                 // hattens kant på huvudet, i riggens y
const SB: f64 = 172.;                     // skridskons bredd på klöven
const SKLYFT: f64 = 41.;                  // så mycket skenan lyfter älgen (riggpx)
const HEJ: f64 = 1.5;                     // s i a1 då älgen hälsar tillbaka, från 3,0. Resten av öppningen kommer så mycket senare
const BONKAR: f64 = 0.75;                 // s in i 1x då päronet slår i pannbandet
const I_HANDEN: f64 = 1.55;               // och landar i handen
const PA_PET: f64 = 1.1;                  // s in i 2x då popcornet landar på P:et
const NER: f64 = 3.1;                     // s in i 4x då pottan åker ner över ögonen, och upp igen
const UPP: f64 = 4.5;
const AV: f64 = 5.7;                      // och då den hoppar av till handen
const POPPAR: f64 = 2.9;                  // s in i f2 då popcornet far ur väskan
const SKUTT: f64 = 5.2;                   // s in i 5x då den skuttar upp i handen, framme 0,65 s senare
const KAKA_X: f64 = 1590.;                // pepparkaksgubben på golvet, till höger om älgen
const B0: f64 = 10000.;                   // backen (g7) och drivan (g7b, g8, g9) ligger långt bort i samma värld
const C0: f64 = 20000.;
const LUT: f64 = 11.;                     // backens lutning
const KRASCH: f64 = 1.0;                 // s in i g7b då pulkan når drivan
const ALG_C: f64 = C0 + 830.;             // där älgen står efteråt
const TRILLAR: f64 = 3.5;                 // s in i g8: pottan trillar av, älgen skakar av sig snön, popcornet hoppar, äts upp
const SKAKAR: f64 = 5.3;
const HOPPAR: f64 = 6.3;
const ATER: f64 = 6.9;
const POPHAND: [f64; 2] = [446., 603.];   // popcornet i handen framför magen, i riggen

fn skaka(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
fn vrid([x, y]: [f64; 2], g: f64) -> [f64; 2] { let (s, c) = g.to_radians().sin_cos(); [x * c - y * s, x * s + y * c] }
/// en båge från a till b, u 0–1, h px hög
fn bage(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
/// riggens punkt i bild när älgen står rak
fn varld(x: f64, [rx, ry]: [f64; 2]) -> [f64; 2] { [x + (rx - 512.) * ES, MARK + (ry - ella::FOTTER) * ES] }
/// blicken, efter att uttrycket är satt
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
/// älgens lutning och plats i bilden, som ella::rita räknar den: [punkten i världen, lutningen]. Punkten är riggens, efter kroppens töjning
fn figuren(x: f64, (f, p): &Fp, [mut px, mut py]: [f64; 2]) -> ([f64; 2], f64) {
    let b = &p.bas; let lut = f.luta + b.luta + 2. * b.rikt;
    px -= 512.; py -= ella::FOTTER;
    px -= b.boj.to_radians().tan() * py;
    let [vx, vy] = vrid([px, py], lut);
    ([x + (vx + b.x) * ES, MARK + (vy + b.lyft - p.golv.first().copied().unwrap_or(0.)) * ES], lut + b.boj)
}
/// en punkt på huvudet: den följer nicken, vridningen och kroppens töjning
fn huvudet(x: f64, fp: &Fp, [px, py]: [f64; 2]) -> ([f64; 2], f64) {
    let (f, p) = fp; let b = &p.bas; let r = b.rikt;
    let [vx, vy] = vrid([(px - 512.) * (1. - 0.08 * r.abs()), py - 430.], 5. * r);
    let (hx, hy) = (512. + vx + 36. * r, 430. + vy + 4. * r.abs() - 10. * b.upp);
    let kna = (45. * (-b.strack).max(0.)).min(3.5);
    let (q, v) = figuren(x, fp, [512. + (hx - 512.) * (1. + b.bred), ella::FOTTER + (hy - ella::FOTTER) * (f.strack + b.strack) + b.sank + kna]);
    (q, v + 5. * r)
}
/// klöven i (0 vänster, 1 höger i bild): var skridskons sula sitter
fn kloven(x: f64, fp: &Fp, i: usize) -> [f64; 2] {
    let b = &fp.1.bas; let s = if i == 0 { 1. } else { -1. };
    let lyfts = kl(0., 1., -b.ben_y[i] / 40.);
    let [dx, dy] = vrid([0., 99.], s * b.ben[i]);
    figuren(x, fp, [[434., 604.][i] + dx + 11. * s * lyfts + fp.1.ben_x[i], 806. + dy + b.sank + b.ben_y[i] - 4. * lyfts]).0
}
/// en skridsko med sulan i (x, y), vriden v grader. Tån pekar åt vänster
fn skridskon<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], v: f64, sx: f64) -> Svgr<'a> {
    let k = SB / 440.; let [dx, dy] = vrid([(220. - 285.) * k * sx, (197.5 - 298.) * k], v);
    bild(ctx, "skridsko.png", [440., 395.], x + dx, y + dy, SB, v, [sx, 1.], 1.)
}
/// pottan med kantens mitt (320, 334 i bilden) i punkten: hel, eller bara skålen (hatten)
fn pottan<'a>(ctx: &FFramesContext<'a, '_>, hatt: bool, [x, y]: [f64; 2], v: f64) -> Svgr<'a> {
    let [dx, dy] = vrid([0., -52. * HB / 640.], v);
    bild(ctx, if hatt { "potta-hatt.png" } else { "potta.png" }, [640., 564.], x + dx, y + dy, HB, v, [1., 1.], 1.)
}
/// pottan från huvudet till en punkt (dess mitt i bild när den är framme), ett halvt varv. Ryggstödet är bakom huvudet tills den är ovanför
fn pottan_av<'a>(ctx: &FFramesContext<'a, '_>, l: &mut Lager<'a>, fran: ([f64; 2], f64), mal: [f64; 2], v: f64, u: f64, h: f64) {
    let [dx, dy] = vrid([0., 52. * HB / 640.], v);      // kantens mitt ur bildens mitt
    let (p, g) = (bage(fran.0, [mal[0] + dx, mal[1] + dy], u, h), 180. + fran.1 + (180. + v - fran.1) * e(u, 0.12, 1.));
    // ryggstödet, som var bakom huvudet, kommer fram bakom skålens kant
    let fram = e(u, 0.08, 0.42); if fram >= 1. { l.fram.push(pottan(ctx, false, p, g)); return; }
    let Some(im) = ctx.get_image("potta.png") else { return };
    l.fram.push(svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({g:.2}) scale({:.4})", p[0], p[1], HB / 640.)}>
        <clipPath id="stodet"><rect x="-330" y={-334. + 330. * (1. - fram)} width="660" height="900" /></clipPath>
        <g clip-path="url(#stodet)"><image href={im.href()} x="-320" y="-334" width="640" height="564" /></g></g>));
    l.fram.push(pottan(ctx, true, p, g));
}
fn popp<'a>(ctx: &FFramesContext<'a, '_>, i: usize, [x, y]: [f64; 2], b: f64, v: f64) -> Svgr<'a> {
    let (namn, h) = [("popcorn-1.png", 233.), ("popcorn-2.png", 231.), ("popcorn-3.png", 222.)][i % 3]; bild(ctx, namn, [240., h], x, y, b, v, [1., 1.], 1.)
}
/// vänster arm fram framför magen (greppet i ata_del), k 0–1
fn fram_arm((f, mut p): Fp, k: f64) -> Fp {
    if k > 0. { let b = &mut p.bas; b.hall[0] = 1.; b.hand = if k < 0.6 { 0. } else { 1. }; b.klapp = FRAM[1] * k; b.arm_y = mix(-20., FRAM[2], k); b.fram[0] = 1.; b.armar[0] = mix(b.armar[0], FRAM[0], k); }
    (f, p)
}
/// båda armarna till höjden h (0 rakt ut) med axlarna kvar utanför kroppen: motorn gömmer annars armar mellan −11 och 43 grader
fn armar_ut(fp: Fp, h: f64, k: f64) -> Fp {
    let (f, mut p) = bas(bas(fp, |f, p| R.satt(f, p, 0, h, k)), |f, p| R.satt(f, p, 1, h, k));
    let v = f.armar[0] + p.bas.armar[0];
    p.bas.klapp = -110. * mjuk((v - 26.) / 12.) * mjuk((80. - v) / 12.); (f, p)
}
/// sitter på pulkan
fn sitter(t: f64) -> Fp { let (f, mut p) = satta_sig(&param("glad"), &p0(), 9., 0.9, false); p.golv = vec![SITS / ES, SITS / ES - 14., 0.]; (blinka(f, t), p) }

/// det poppar utanför bild (s in i 2b): väskan och P:et hoppar till för varje
const POPP_UTE: [f64; 6] = [0.25, 2.45, 2.9, 3.5, 4.1, 4.4];
/// popcornen som hoppar in i den tomma bilden (2b): [s, x på golvet, y under MARK]
const HOPPAR_IN: [[f64; 3]; 5] = [[5.1, 1010., 24.], [6.0, 330., 74.], [6.4, 700., 30.], [6.7, 1480., 60.], [6.9, 90., 58.]];
/// popcornen som far ur bägaren i kastet och regnar ner i den i facket: s in i 2h då de landar
const REGN: [f64; 3] = [1.15, 1.4, 1.65];

/// marken i drivans bild: backen planar ut
fn mark_c(x: f64) -> f64 { let d = C0 + 760. - x; let k = LUT.to_radians().tan(); MARK - if d <= 0. { 0. } else if d < 300. { k * d * d / 600. } else { k * (d - 150.) } }
/// pulkan och älgen på väg ner: [x, y, lutning] i g7 och g7b
fn aker(id: &str, s: f64) -> [f64; 3] {
    if id == "g7" { let x = fard(s, B0 + 560., B0 + 2330., 2.5, 0., 0.); [x, 860. + (x - B0 - 960.) * LUT.to_radians().tan(), LUT] }
    else { let x = fard(s, C0 + 350., C0 + 1010., KRASCH, 0., 0.35); [x, mark_c(x), ((mark_c(x + 60.) - mark_c(x - 60.)) / 120.).atan().to_degrees()] }
}
/// snömolnet: runda tussar som växer kring (x, y), k 0–1
fn snomoln<'a>([x, y]: [f64; 2], k: f64) -> Svgr<'a> {
    if k <= 0. { return Svgr::empty(); }
    const T: [[f64; 3]; 12] = [[0., -60., 230.], [-210., 60., 190.], [215., 50., 200.], [-120., -230., 190.], [130., -250., 185.], [-290., 170., 130.], [300., 175., 140.], [0., 150., 200.], [-250., -120., 140.], [265., -130., 145.], [0., -390., 135.], [-60., -310., 130.]];
    let runda = |r0: f64, farg: &'static str| -> Vec<Svgr<'a>> { T.iter().map(|[dx, dy, r]| svgr!(<circle cx={x + dx * (0.3 + 0.7 * k)} cy={y + dy * (0.3 + 0.7 * k)} r={r * k + r0 * k} fill={farg} />)).collect() };
    svgr!(<g>{runda(6., "#BFD9E8")}{runda(0., "#F8FCFE")}{T.iter().take(9).map(|[dx, dy, r]| { let (cx, cy, r) = (x + dx * (0.3 + 0.7 * k), y + dy * (0.3 + 0.7 * k), 0.62 * r * k); svgr!(<path d={format!("M{:.1} {:.1} Q{:.1} {:.1} {:.1} {:.1}", cx - r, cy + 0.55 * r, cx - 0.1 * r, cy + 1.45 * r, cx + 0.9 * r, cy + 0.6 * r)} fill="none" stroke="#D3E7F2" stroke-width={9. * k} stroke-linecap="round" />) }).collect::<Vec<Svgr<'a>>>()}</g>)
}

pub struct P;
/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-leka-i-snon", "04-kritan-ritar-en-bokstav", "05-bokstaven-pe-glad", "06-bara-saker-pa-pe-far", "07-vad-letar-algen-efter", "08-hittade-algen-nagot", "09-namen-var-kom-det-ifran", "10-ett-paron", "11-borjar-paron-pa-pe", "12-ja-paron-borjar-pa-pe", "13-paronet-ligger-i-vaskan", "14-vad-ar-det-som-poppar", "15-titta-pa-pe", "16-popcorn-glad", "18-ja-popcorn-borjar-ocksa-pa", "19-popcornen-ligger-i-vaskan", "20-vad-ar-det-for-ljud", "21-hoppsan-sa-halt-det-var", "22-skridskor", "23-borjar-skridskor-pa-pe", "24-nej-skridskor-borjar-pa-ess", "25-skridskorna-far-stanna-hemma", "07-vad-letar-algen-efter", "27-har-algen-en-ny-hatt", "28-det-ar-ju-en-potta", "26-vad-fattas-har", "32-vad-ar-det-som-luktar", "33-en-pepparkaka", "34-algen-gor-likadant", "44-vaskan-ar-full", "45-nu-gar-algen-ut-i", "46-framme", "47-men-vad-ska-algen-aka", "48-skridskorna-ar-ju-hemma", "49-kritan-ritar-nagot-pa-pe", "50-hmm", "51-vad-blir-det", "52-en-pulka", "53-pulka-borjar-pa-pe", "54-tack-kritan", "38-paron", "16-popcorn-glad", "41-pepparkaka", "55-och-en-potta", "56-oj-algen-ar-alldeles-vit", "57-en-gang-till", "58-bokstaven-pe", "38-paron", "16-popcorn-glad", "40-potta", "41-pepparkaka", "42-pulka", "43-alla-borjar-pa-pe", "59-hej-da-algen", "60-hej-da-pe"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("a1", 3.2, "alg-hej/alg-hej-1", 0.62), ("a2", 0.15, "alg-hihi/alg-hihi-1", 1.12), ("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("3a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("3g", 2.7, "alg-hmpf/alg-hmpf-1", 0.62), ("4x", 2.25, "alg-hihi/alg-hihi-2", 1.01), ("f2", 2.2, "alg-suck/alg-suck-2", 1.06), ("h2", 1.55, "alg-hej/alg-hej-1", 0.62)];

impl Bokstav for P {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-p", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }

    fn small(&self, m: &M) -> Vec<f64> { [("1b", 1.9), ("3b", 0.3), ("3b", 1.0), ("4b", 1.2)].into_iter().chain(POPP_UTE.map(|s| ("2b", s))).map(|(id, s)| m.t0(id) + s).collect() }
    fn market(&self, _m: &M, _t: f64, id: &str, s: f64) -> Min {
        match id {
            // popcornet landar, P:et skakar av sig det
            "2x" => Min { blick: Some(-0.5 * stund(s, 2.9, 3.7, 0.2)), hopp: -12. * puls(s, PA_PET, PA_PET + 0.3) + 16. * puls(s, PA_PET + 0.3, PA_PET + 0.7), vick: 13. * skaka(s - 2.2, 3.) * stund(s, 2.2, 3.1, 0.15), ..Min::default() },
            "2b" => Min { blick: Some(lin(s, &[(2.4, 0.6), (2.6, -0.7), (3.7, -0.7), (3.9, 0.6), (4.9, 0.6), (5.1, -0.7)])), ..Min::default() },
            "3b" => Min { blick: Some(0.95 * e(s, 0.4, 0.7)), hopp: 12. * puls(s, 0.3, 0.6) + 12. * puls(s, 1.0, 1.3), vick: 9. * e(s, 1.5, 1.9), ..Min::default() },
            "3c" => Min { blick: Some(mix(1., 0.85, s / 3.2)), ..Min::default() },
            // det luktar gott: P:et lutar sig mot kanten för att se
            "5b" => Min { blick: Some(0.95 * e(s, 0.7, 1.0)), vick: 13. * stund(s, 0.8, 3.5, 0.4), hopp: 10. * puls(s, 1.6, 2.0) + 10. * puls(s, 2.2, 2.6), ..Min::default() },
            "g7" => Min { blick: Some(mix(-0.8, 0.95, s / 2.5)), ..Min::default() },
            "g7b" | "g8" => Min { blick: Some(0.6), ..Min::default() },
            _ => Min::default(),
        }
    }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let s = t - m.t0("2x");
        if !(PA_PET..3.7).contains(&s) { return Svgr::empty(); }
        let u = kl(0., 1., (s - 2.75) / 0.75);      // glider av på vänster sida och faller ut ur bild
        popp(ctx, 1, [-240. * u, -116. - 50. * (PI * kl(0., 1., u * 1.6)).sin() + 420. * u * u], 92., 12. * skaka(s, 3.) * stund(s, 2.2, 2.75, 0.1) - 200. * u)
    }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id {
            "3d" => Some([HEMMA - 20., 810., 2.2]),
            "3f" => Some([HEMMA, 480., 1.7]),
            "4x" => Some([HEMMA - 120., 500., 1.25]),
            "f2b" => Some([HEMMA - 20., 590., 1.5]),
            "g7" => Some([B0 + 960., 540., 1.]),
            "g7b" => Some([C0 + 960., 540., 1.]),
            "g8" | "g9" => Some([C0 + 930., 545., 1.15]),
            _ => None,
        }
    }
    /// varje sak flyger som sig själv: päronet lågt och tungt, bägaren upprätt, pottan sakta runt, gubben seglar med armarna ut
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i { 1 => [0., 70. * k, 110. * u], 2 => [0., -50. * k, 170. * u + 14. * (2. * PI * u).sin()], 4 => [0., -20. * k, -190. * u], 5 => [0., -70. * k, 170. * u + 16. * (3. * PI * u).sin()], _ => [0.; 3] }
    }
    /// och landar som sig själv: ett litet studs, ett skutt per popcorn, en gungning, mjukt till rätta
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        let ut = |hz: f64, tid: f64| if s > 0. { (2. * PI * hz * s).sin() * (1. - kl(0., 1., s / tid)) } else { 0. };
        match i { 1 => [0., -34. * puls(s, 0.2, 0.62), 6. * puls(s, 0.2, 0.62)], 2 => [0., REGN.iter().map(|a| 7. * puls(s + 0.7, *a, a + 0.2)).sum::<f64>(), 0.], 4 => [0., 0., 11. * ut(1.9, 1.5)], 5 => [16. * ut(0.9, 1.6), 0., 8. * ut(0.9, 1.6)], _ => [0.; 3] }
    }
    /// facken är tomma tills saken landar, så att väskan inte avslöjar gissningarna. Bara pepparkakan får sin siluett, när Malin frågar
    fn siluett(&self, m: &M, i: usize, t: f64) -> f64 { if i == 5 { e(t, m.t0("5q"), m.t0("5q") + 0.4) } else { 0. } }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { (i == 4).then_some(("ding-1", 0.35)) }
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] { let s = t - m.t0("f2") - POPPAR; [1.6 * skaka(s, 8.) * stund(s, -0.5, 0.25, 0.1), 14. * puls(s, -0.05, 0.3)] }

    /// pannbandet hoppar i kylan och trycks ihop av päronet, och snön ligger över hela älgen i drivan
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (a, x, g8, h) = (t - m.t0("a1"), t - m.t0("1x") - BONKAR, t - m.t0("g8"), t - m.t0("4x"));
        let y = -9. * puls(a - HEJ, 3.95, 4.2) + 9. * puls(x, 0., 0.3) + 92. * e(h, NER, NER + 0.25) * (1. - e(h, UPP, UPP + 0.25));
        if !(0. ..SKAKAR + 0.7).contains(&g8) { return svgr!(<g transform={format!("translate(0 {y:.2})")}>{plagg}</g>); }
        let Some(im) = ctx.get_image("alg-sno.png") else { return plagg };
        // under pottan är det torrt: mitten av pannbandet syns, med en vågig snökant runt om. Snön rinner av uppifrån och ner
        svgr!(<g>{plagg.clone()}
            <clipPath id="kvar"><path d={format!("M0 {0:.1} {1} V1100 H0Z", mix(0., 1000., e(g8, SKAKAR + 0.1, SKAKAR + 0.7)), "q64 46 128 0 ".repeat(8))} /></clipPath>
            <g clip-path="url(#kvar)"><image href={im.href()} x="152.5" y="79.5" width="707.5" height="862" /></g>
            <clipPath id="torrt"><path d="M404 190 H620 Q650 204 642 232 Q664 252 648 276 Q634 304 602 288 Q574 304 546 284 Q512 300 478 284 Q450 304 422 288 Q390 304 376 276 Q360 252 382 232 Q374 204 404 190Z" /></clipPath>
            <g clip-path="url(#torrt)">{plagg}</g>
        </g>)
    }

    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        // på skridskor: skenan lyfter älgen
        let pa_is = |(f, mut p): Fp| { p.golv = vec![SKLYFT]; (f, p) };
        let ryck = |(f, mut p): Fp, a: f64| { p.bas.strack += 0.045 * puls(s, a, a + 0.45) - 0.03 * puls(s, a + 0.4, a + 0.75); let k = stund(s, a, a + 0.75, 0.2); bas(bas((f, p), |f, p| R.satt(f, p, 0, 52., k)), |f, p| R.satt(f, p, 1, 52., k)) };
        // ett popcorn i handen: äter i 1,3 gånger ata_dels takt
        let ater = |u: f64| { let (f, p) = ata_del(1.3 * u, 0.); (blinka(f, t), p) };
        let (x, fp, sak): Alg = match id {
            // öppningen: springer in, vinkar, huttrar i hela kroppen och rättar till pannbandet
            "a1" | "a2" => {
                let r = if id == "a1" { s } else { s + 5.8 + HEJ };
                let s = if r < 3.0 { r } else { (r - HEJ).max(3.0) };      // står kvar medan älgen hälsar
                let hej = stund(r, 3.05, 4.5, 0.2);
                if s < 1.7 { let (x, fp) = springer(s, UTE_H, HEMMA, 1.7, 0.45, None, t); return Some(Some((x, fp, None))); }
                let k = stund(s, 3.15, 4.0, 0.12) + 0.6 * stund(s, 5.6, 6.2, 0.12);
                let ner = e(s, 8.3, 8.7);
                let fp = vinka(star_fp(-0.5 * ner, [-13. * ner, 4. * ner], t), r - 3.05, hej);
                let (f, mut p) = min(min(min(fp, "overraskad", stund(s, 3.05, 4.2, 0.12)), "jatteglad", stund(s, 7.0, 8.4, 0.15) + hej), "glad", e(s, 8.4, 8.6));
                p.bas.x += 5. * skaka(s, 9.) * k; p.bas.bred += 0.02 * k; p.bas.strack += -0.03 * k + 0.05 * puls(s, 6.95, 7.5); p.bas.luta += 1.2 * skaka(s, 9.) * k; p.bas.oron = [8. * skaka(s, 9.) * k; 2]; p.bas.lyft -= 40. * puls(s, 7.0, 7.4) + 34. * puls(r, 3.1, 3.5);
                (HEMMA, (f, p), None)
            }
            // päronet: tillbaka med tomma händer, rycker på sig
            "1c" => if s < 1.7 { let (x, (f, mut p)) = springer(s, UTE_H, HEMMA, 1.7, 0.45, None, t); p.bas.luta += 9. * puls(s, 1.25, 1.75); (x, (f, p), None) }
                    else { (HEMMA, ryck(min(star_fp(0., [0., 0.], t), "klurig", stund(s, 2.3, 3.6, 0.2)), 2.4), None) },
            "1x" => {
                let (b, h) = (s - BONKAR, s - I_HANDEN);
                // tittar upp, på päronet, och upp igen
                let upp = e(s, BONKAR + 0.05, BONKAR + 0.2) * (1. - e(s, I_HANDEN - 0.1, I_HANDEN + 0.1)) + stund(s, 2.7, 3.6, 0.2);
                let vid = stund(s, I_HANDEN, 2.7, 0.2) + e(s, 3.6, 3.85);
                let fp = ser(min(min(star_fp(-0.25 * vid, [0., 0.], t), "overraskad", stund(s, BONKAR, 3.8, 0.12)), "jatteglad", e(s, 3.9, 4.1)), [-13. * vid, -13. * upp - 6. * vid], 1.);
                let (f, mut p) = haller(fp, 50. - 9. * puls(h, 0., 0.35), e(s, BONKAR + 0.1, I_HANDEN - 0.15), v);
                if h < 0. { p.bas.hall[0] = 0.; }
                p.bas.strack += -0.06 * puls(b, 0., 0.35) - 0.02 * puls(h, 0., 0.3); p.bas.upp += 0.5 * upp;
                (HEMMA, (f, p), (h >= 0.).then_some(&PARON))
            }
            "2x" => return Some(None),
            // skridskorna: ett skär med ena benet, ett med det andra. Platsen ligger i posen, så att motorn inte hör steg
            "3c" => {
                let (x, ph) = (fard(s, UTE_H, HEMMA, 3.2, 0., 1.0), s / 0.8);
                let (n, sv) = (ph as usize % 2, (PI * ph).sin() * (1. - e(s, 2.7, 3.2)));
                let (f, mut p) = min(star_fp(-0.5, [-12., 0.], t), "jatteglad", 1. - e(s, 2.8, 3.0));
                p.bas.x = (x - HEMMA) / ES; p.bas.luta += -4. * (1. - e(s, 2.6, 3.2)) + 5. * sv; p.ben_x[n] += 58. * (PI * ph.fract()).sin() * (1. - e(s, 2.7, 3.2)); p.bas.strack -= 0.02 * sv.abs();
                (HEMMA, armar_ut(pa_is((f, p)), 54. + 7. * sv, 1.), None)
            }
            // vill stanna: benen glider isär, längre och längre. Tittar ner på klövarna och drar ihop benen
            "3x" => {
                let k = e(s, 0.1, 1.9) * (1. - e(s, 3.4, 4.1));
                let ner = stund(s, 2.7, 3.7, 0.2);
                let fp = min(min(star_fp(-0.5 * (1. - e(s, 0., 0.3)), [0., 0.], t), "overraskad", stund(s, 0.2, 3.9, 0.12)), "jatteglad", e(s, 4.1, 4.3));
                let (f, mut p) = armar_ut(ser(fp, [0., 13.], ner), 54. + 16. * k + 5. * skaka(s, 2.2) * stund(s, 0.4, 2.4, 0.3), 1. - e(s, 4.2, 4.7));
                p.bas.ben = [38. * k; 2]; p.ben_x = [-46. * k, 46. * k]; p.bas.sank += 21. * k; p.bas.upp -= 0.5 * ner; p.bas.luta += 2.5 * skaka(s, 1.1) * stund(s, 0.4, 2.4, 0.4);
                (HEMMA, pa_is((f, p)), None)
            }
            "3d" => (HEMMA, pa_is(star_fp(0., [0., 10.], t)), None),
            // lyfter ena klöven och visar skridskon för P:et
            "3e" => { let j = m.f.ja_s[2]; let k = stund(s, 1.1, j + 0.2, 0.3);
                let (f, mut p) = min(bl(star_fp(-0.15, [-4., 8.], t), m.pa_market(t), e(s, 1.2, 1.6)), "skeptisk", e(s, j + 0.5, j + 0.8));
                p.bas.ben_y[0] = -46. * k; p.bas.luta += 3. * k; (HEMMA, pa_is((f, p)), None) }
            "3f" => (HEMMA, pa_is(bas(min(star_fp(0., [0., 0.], t), "skeptisk", 1.), |f, p| R.skaka_huvud(f, p, s - 0.9, 1.7, 2.))), None),
            // de glider ut av sig själva: älgen ser efter dem och rycker på sig
            "3g" => { let k = stund(s, 0.3, 3.9, 0.3);
                (HEMMA, ryck(min(min(star_fp(0.45 * k, [13. * k, 6. * k], t), "ledsen", stund(s, -0.5, 3.9, 0.15)), "jatteglad", e(s, 4.3, 4.5)), 4.0), None) }
            // pottan som hatt: skrider in, helt säker på sin sak
            "4c" => { let g = gang(s, UTE_V, HEMMA, 3.4, 0., 0.6, 130., 0.9); let (f, mut p) = min(g.3, "mallig", 1.); p.bas.upp += 0.25; (g.0, (f, p), None) }
            "4x" => {
                let under = stund(s, NER + 0.1, UPP + 0.15, 0.1);
                let mot_p = stund(s, UPP + 0.35, AV - 0.1, 0.2);
                let fp = min(min(star_fp(-0.35 * mot_p, [0., 0.], t), "mallig", 1. - e(s, NER, NER + 0.15)), "forvanad", stund(s, UPP + 0.1, AV, 0.12));
                let fp = bas(min(ser(fp, [-13., -7.], mot_p), "jatteglad", e(s, AV + 0.1, AV + 0.3)), |f, p| R.nicka(f, p, s - 1.9, 1.2, 2.));
                let (f, mut p) = haller(fp, 50. - 8. * puls(s, AV + 0.75, AV + 1.1), e(s, AV - 0.05, AV + 0.5), v);
                let har = s >= AV + 0.75; if !har { p.bas.hall[0] = 0.; }
                p.bas.upp += 0.25 * (1. - e(s, NER, NER + 0.2)); p.bas.luta += 3. * skaka(s, 1.2) * under;
                p.bas.lyft -= 60. * puls(s, UPP - 0.1, UPP + 0.3) + 34. * puls(s, AV - 0.05, AV + 0.3); p.bas.strack += -0.05 * puls(s, UPP - 0.4, UPP - 0.05) - 0.05 * puls(s, AV - 0.35, AV) - 0.03 * puls(s, NER + 0.2, NER + 0.5);
                (HEMMA, (f, p), har.then_some(&POTTA))
            }
            // gör likadant som gubben: armarna rakt ut, alldeles stilla. Gubben lutar, och älgen tar emot den
            "5x" => { let k = e(s, 1.3, 1.6) * (1. - e(s, 4.2, 4.5)); let mot = 1. - stund(s, 1.5, 3.8, 0.25);
                let fp = min(min(star_fp(0.4 * mot, [12. * mot, 5. * mot], if (1.6..4.0).contains(&s) { m.t0("5x") + 1.6 } else { t }), "overraskad", stund(s, 3.9, 4.6, 0.12)), "jatteglad", stund(s, 1.5, 3.8, 0.15) + e(s, 4.7, 4.9));
                let (f, mut p) = armar_ut(fp, 3., k); p.bas.strack += 0.03 * k; p.bas.luta += 2.5 * e(s, 4.4, 4.7);
                let har = s >= SKUTT + 0.65;
                let (f, mut p) = haller((f, p), 50. - 8. * puls(s, SKUTT + 0.65, SKUTT + 1.0), e(s, SKUTT - 0.1, SKUTT + 0.45), v); if !har { p.bas.hall[0] = 0.; }
                (HEMMA, (f, p), har.then_some(&KAKA)) }
            // popcornet i smyg: fångar det, ser åt ena hållet, åt andra och sist på oss, och äter upp det
            "f2" | "f2b" => {
                let s = if id == "f2b" { s + 3.9 } else { s };
                const FANG: f64 = POPPAR + 0.65; const TAR: f64 = 5.7;
                if s < POPPAR - 0.4 { return None; }
                if s >= 7.9 { return Some(Some((HEMMA, fram_arm(ser(min(star_fp(0., [0., 0.], t), "klurig", 1.), [12., -10.], 1.), 0.), None))); }
                if s >= TAR { return Some(Some((HEMMA, { let (f, p) = ater(s - TAR); let k = e(s, 7.55, 7.9); if k > 0. { bl((f, p), star_fp(0., [0., 0.], t), k) } else { (f, p) } }, (s < TAR + 1.35).then_some(&POPP)))); }
                let bl2 = lin(s, &[(3.8, 0.), (4.0, -1.), (4.5, -1.), (4.7, 1.), (5.15, 1.), (5.35, 0.)]);
                let fp = min(min(star_fp(0.4 * bl2, [0., 0.], t), "overraskad", stund(s, POPPAR, 3.9, 0.12)), "klurig", e(s, 5.35, 5.5));
                let (f, mut p) = fram_arm(ser(fp, [15. * bl2 - 9. * stund(s, POPPAR, 3.8, 0.1), 8. * stund(s, FANG, 3.85, 0.1) - 8. * stund(s, POPPAR, FANG, 0.1)], if s < 5.35 { 1. } else { 0. }), e(s, POPPAR - 0.1, FANG - 0.1));
                p.sak_grepp = 1.; p.bas.strack -= 0.03 * puls(s, FANG, FANG + 0.3); p.bas.lyft -= 26. * puls(s, POPPAR, POPPAR + 0.35);
                if s < FANG { p.bas.hall[0] = 0.; }
                (HEMMA, (f, p), (s >= FANG).then_some(&POPP))
            }
            "g2" => { let v = lin(s, &[(0.4, 0.), (0.7, 1.), (1.7, 1.), (2.1, -1.), (2.9, -1.), (3.2, 0.)]); let ner = stund(s, 3.3, 4.6, 0.2);
                (m.f.alg_ute, ryck(ser(min(min(star_fp(0.6 * v, [0., 0.], t), "tanker", stund(s, 0.4, 3.2, 0.15)), "ledsen", stund(s, 3.3, 4.7, 0.15)), [16. * v, 15. * ner], 1.), 4.5), None) }
            // till pulkan, sätter sig med ett litet hopp, och ser efter sakerna
            "g5" => if s < 1.5 { let g = gang(s, m.f.alg_ute, ALG_PX, 1.5, 0.3, 0.3, 112.5, 1.); (g.0, g.3, None) }
                    else { let u = kl(0., 1., (s - 1.6) / 0.5);
                        let (f, mut q) = bl(star_fp(0., [0., 0.], t), sitter(t), e(s, 1.6, 2.1));
                        q.golv = vec![(SITS * u + 4. * 60. * u * (1. - u)) / ES, (SITS / ES - 14.) * u, 1. - u];
                        q.bas.strack -= 0.05 * puls(s, 1.35, 1.7) + 0.05 * puls(s, 2.05, 2.4);
                        let b = stund(s, 2.5, 6., 0.25); (ALG_PX, ser(min((f, q), "jatteglad", e(s, 2.2, 2.4)), [-14., 2.], b), None) },
            "g6" => { let (f, mut p) = ser(min(sitter(t), "jatteglad", e(s, 0., 0.01)), [-13. * (1. - e(s, 2.4, 2.7)), 3. - 11. * stund(s, 1.7, 2.7, 0.2)], 1. - e(s, 2.9, 3.0));
                p.bas.strack -= 0.05 * puls(s, 2.55, 2.9); fniss(&mut p, s, stund(s, 2.9, 4.0, 0.2)); (ALG_PX, (f, p), None) }
            // nerför backen, med pottan som hjälm: armarna upp
            "g7" | "g7b" => {
                if id == "g7b" && s > KRASCH + 0.3 { return Some(None); }
                let [x, y, lut] = aker(id, s); let x0 = if id == "g7" { B0 + 1400. } else { C0 + 700. };      // figurens ruta är ca 1 600 px åt varje håll
                let (f, mut p) = min(sitter(t), if id == "g7b" && s > KRASCH - 0.45 { "overraskad" } else { "jatteglad" }, 1.);
                p.golv = vec![(SITS + MARK - y) / ES, 0., 0.]; p.bas.x = (x - x0) / ES; p.bas.rikt = 0.35; p.bas.luta += lut - 5.; p.bas.strack += 0.012 * skaka(s, 3.);
                (x0, armar_ut((f, p), 60. + 6. * skaka(s, 1.5), 1.), None)
            }
            // full av snö: tittar ner på sig, pottan trillar av, popcornet ligger kvar. Skakar av sig snön, fångar popcornet och äter upp det
            "g8" => {
                if s >= ATER { return Some(Some((ALG_C, ater(s - ATER), (s < ATER + 1.35).then_some(&POPP)))); }
                let ner = lin(s, &[(1.6, 0.), (1.8, -1.), (2.3, -1.), (2.5, 1.), (3.0, 1.), (3.2, 0.)]);
                let upp = stund(s, TRILLAR + 0.7, SKAKAR - 0.1, 0.2) + stund(s, HOPPAR, ATER, 0.12);
                let fp = min(min(star_fp(0., [0., 0.], t), "overraskad", stund(s, 0., SKAKAR - 0.2, 0.05)), "jatteglad", e(s, SKAKAR + 0.7, SKAKAR + 0.9));
                let (f, mut p) = ser(fp, [13. * ner, 13. * ner.abs() - 13. * upp], if s < SKAKAR + 0.7 || s > HOPPAR { 1. } else { 0. });
                let sk = stund(s, SKAKAR, SKAKAR + 0.8, 0.12);
                p.bas.x += 8. * skaka(s, 5.) * sk; p.bas.luta += 3. * skaka(s, 5.) * sk + 6. * stund(s, TRILLAR - 0.35, TRILLAR + 0.5, 0.25); p.bas.strack -= 0.04 * puls(s, HOPPAR - 0.3, HOPPAR);
                let gomd = if s < SKAKAR + 0.4 { 1. } else { 0. };      // tills snökanten når armarna: armarna och svansen bakom kroppen: snöbilden har egna
                for i in 0..2 { p.bas.armar[i] = mix(p.bas.armar[i], 53. - f.armar[i], gomd); } p.svans_v = 0.5 * gomd;
                (ALG_C, fram_arm((f, { p.sak_grepp = 1.; p }), e(s, HOPPAR, ATER - 0.1)), None)
            }
            // skrattar med armarna rakt ut som pepparkakan, och tittar upp mot backen
            "g9" => { let k = e(s, 0.5, 0.8); let (f, mut p) = armar_ut(min(star_fp(-0.35 * k, [-12. * k, -8. * k], t), "jatteglad", 1.), 3., k); p.bas.lyft -= 26. * (puls(s, 0.7, 1.05) + puls(s, 1.2, 1.55)); fniss(&mut p, s, stund(s, 0., 0.8, 0.2) + stund(s, 1.8, 3.2, 0.3)); (ALG_C, (f, p), None) }
            "h2" => (ALG_PX, vinka(min(sitter(t), "jatteglad", stund(s, 0.3, 2.6, 0.3)), s - 0.5, stund(s, 0.5, 5.9, 0.4)), None),
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        let alg = m.algen(t);
        let hatt = |l: &mut Lager<'a>, dy: f64| if let Some((x, fp, _)) = &alg { let (p, v) = huvudet(*x, fp, [512., HATT_Y + dy]); l.mellan.push(pottan(ctx, false, p, 180. + v)); l.fram.push(pottan(ctx, true, p, 180. + v)); };
        let v5 = m.f.ting[4].v;
        match id {
            // andedräkten: ett litet moln som stiger och löses upp
            "a1" | "a2" => { let u = (s + if id == "a2" { 5.8 + HEJ } else { 0. } - 4.1 - HEJ) / 2.0;
                if (0. ..1.).contains(&u) { let (x, y, r) = (HEMMA + 50. + 300. * e(u, 0., 1.1), 560. - 130. * u, 12. + 40. * e(u, 0., 0.7));
                    l.fram.push(svgr!(<g opacity={0.92 * stund(u, 0., 1., 0.3)} fill="#FFFFFF"><circle cx={x} cy={y} r={r} /><circle cx={x + 1.1 * r} cy={y + 0.2 * r} r={0.8 * r} /><circle cx={x - r} cy={y + 0.25 * r} r={0.7 * r} /><circle cx={x + 0.2 * r} cy={y + 0.45 * r} r={0.85 * r} /></g>)); } }
            // löven singlar in från trädet utanför bild
            "1b" | "1c" | "1x" => { let s = s + match id { "1c" => 3.2, "1x" => 6.8, _ => 0. };
                for (i, [a, x1, dy]) in [[0.9, 1560., 40.], [1.3, 1130., 66.], [1.8, 1730., 78.]].into_iter().enumerate() { let u = kl(0., 1., (s - a) / 2.2); if u > 0. {
                    let sv = (2. * PI * 0.6 * (s - a) + i as f64).sin() * (1. - u * u);
                    l.bak.push(bild(ctx, "lov.png", [240., 302.], mix(2060., x1, 1. - (1. - u) * (1. - u)) + 50. * sv, mix(220. + 60. * i as f64, MARK + dy - 60., u * u), 78., 30. * sv + 90. * u + 40. * i as f64, [1., 1.], 1.)); } } }
            // skridskorna på golvet: glider ut åt höger, en i taget
            "3g" => for (x, a) in [(1600., 2.0), (1800., 1.2)] { let x = x + if s > a { 0.5 * 700. * (s - a).powi(2) } else { 0. }; if x < 2150. { let y = MARK + 6. - 97. * SB / 440.;
                l.fram.push(m.skugga(x + 4., MARK + 6., 74., 8., 0.12)); l.fram.push(skridskon(ctx, [x, y], 1.2 * skaka(s, 3.) * stund(s, a - 0.4, a + 0.2, 0.1), -1.)); } },
            "4c" => hatt(&mut l, 0.),
            "4x" => if s < AV { hatt(&mut l, 146. * e(s, NER, NER + 0.25) * (1. - e(s, UPP, UPP + 0.25)) - 24. * puls(s, UPP + 0.1, UPP + 0.5)) }
                    else if s < AV + 0.75 { if let Some((x, fp, _)) = &alg { pottan_av(ctx, &mut l, huvudet(*x, fp, [512., HATT_Y]), m.f.ting[3].hand, m.f.ting[3].v, (s - AV) / 0.75, 130.); } },
            // gubben står bredvid med armarna rakt ut, och lutar till slut mot älgen
            "5x" if s >= SKUTT => { let u = (s - SKUTT) / 0.65; if u < 1. { let [x, y] = bage([KAKA_X - 70., MARK - 130.], m.f.ting[4].hand, u, 380.); let g = sakbild(ctx, &m.f.ting[4], x, y, KAKA.w * KAKA.skala * ES, mix(-16., v5, u), [1., 1.]); if u < 0.85 { l.mellan.push(g) } else { l.fram.push(g) } } }      // bakom huvudet
            "5x" => { let b = KAKA.w * KAKA.skala * ES; let a = -(19. * kl(0., 1., (s - 3.8) / 0.65).powi(2) - 3. * puls(s, 4.45, 4.75)); let px = KAKA_X - 34.;
                l.mellan.push(svgr!(<g>{m.skugga(KAKA_X, MARK + 4., b * 0.4, 9., 0.13)}<g transform={format!("rotate({a:.2} {px} {MARK})")}>{star_bild(ctx, "pepparkaka.png", m.f.ting[4].wh, KAKA_X, MARK + 6., b)}</g></g>)); }
            // popcornet far ur springan i väskan och landar i handen
            "f2" => { if s < 1.7 { for (k, i, b, v) in [(-1.5, 0usize, 100., -8.), (-0.5, 1, 118., 5.), (0.5, 3, 170., 0.), (1.5, 4, 126., 9.)] { let tg = &m.f.ting[i];
                    l.i_vaskan.push(sakbild(ctx, tg, VX + 152. * k, 752. + 150. * e(s, 1.0, 1.45), b, v, [1., 1.])); } }
                let u = (s - POPPAR) / 0.65; if (0. ..1.).contains(&u) { l.fram.push(popp(ctx, 0, bage([VX + 300., 700.], varld(HEMMA, POPHAND), u, 110.), 240. * POPP.skala * ES, 360. * u)); } }
            _ => {}
        }
        // lövet på hornet, tills päronet slår i
        let c = t - m.t0("1c");
        if c > 0. && t < m.t0("1d") { if let Some((x, fp, _)) = &alg { let u = kl(0., 1., (t - m.t0("1x") - BONKAR) / 1.3);
            let ([hx, hy], v) = huvudet(*x, fp, [742., 118.]); let sv = (2. * PI * u).sin();
            if u < 1. { l.fram.push(bild(ctx, "lov.png", [240., 302.], hx + 60. * u + 34. * sv, mix(hy, MARK + 30., u * u), 78., v - 28. + 70. * u + 24. * sv, [1., 1.], 1.)); } } }
        // päronet: rakt ner mellan hornen, duns på pannbandet, i en båge över hornet ner i handen
        if id == "1x" { let u = kl(0., 1., s / BONKAR); let (topp, hand, b) = ([HEMMA, MARK + (205. - ella::FOTTER) * ES - 0.44 * 420. * PARON.skala * ES], m.f.ting[0].hand, PARON.w * PARON.skala * ES);
            if s > 0.2 && s < BONKAR { l.fram.push(sakbild(ctx, &m.f.ting[0], topp[0], mix(-900., topp[1], u * u), b, 0., [1., 1.])); }
            else if s >= BONKAR && s < I_HANDEN { let w = (s - BONKAR) / (I_HANDEN - BONKAR); let d = puls(s, BONKAR - 0.01, BONKAR + 0.16); l.fram.push({ let [x, y] = bage(topp, hand, w, 250.); sakbild(ctx, &m.f.ting[0], x, y, b, m.f.ting[0].v * w - 24. * (PI * w).sin(), [1. + 0.07 * d, 1. - 0.09 * d]) }); } }
        // popcornen: hoppar in, ligger kvar på golvet tills bägaren är i väskan, och ett far upp på P:et
        let a = t - m.t0("2b");
        if a > 0. && t < m.t0("2h") { for (i, [t0, x1, dy]) in HOPPAR_IN.into_iter().enumerate() { let w = a - t0; if w < 0. { continue; }
            let (u, st) = (kl(0., 1., w / 0.75), kl(0., 1., (w - 0.75) / 0.3)); let fran = if i == 3 { [2010., 780.] } else { [-90., 760.] };
            let [x, y] = bage(fran, [x1 - 24., MARK + dy], u, 430.); let y = y - 4. * 34. * st * (1. - st);
            if u >= 1. { l.fram.push(m.skugga(x + 24. * st, MARK + dy + 26., 32., 7., 0.13)); }
            l.fram.push(popp(ctx, i, [x + 24. * st, y], 78., (260. + 50. * i as f64) * u + 20. * st)); } }
        if id == "2x" && s < PA_PET { let u = s / PA_PET; l.fram.push(popp(ctx, 1, bage([-90., 700.], [195., 64.], u, 200.), 92., -330. * (1. - u))); }
        if id == "2g" { for k in 0..3 { let k = k as f64; let u = (s - SLAPP - 0.05 * k) / 1.25; if u > 0. { let h = m.f.ting[1].slapp;
            l.fram.push(popp(ctx, k as usize, bage([h[0] - 30. + 40. * k, h[1] - 90.], [VX + 60. * k, 700.], u, 300. + 45. * k), 70., 260. * u + 70. * k)); } } }
        // skridskorna på klövarna
        if ["3c", "3x", "3d", "3e", "3f"].contains(&id) { if let Some((x, fp, _)) = &alg { for i in [1, 0] {
            let p = kloven(*x, fp, i);
            let v = match id { "3d" => 9. * (skaka(s + 0.28 * i as f64, 0.9)).max(0.), "3e" if i == 0 => 14. * kl(0., 1., -fp.1.bas.ben_y[0] / 46.) + 5. * skaka(s, 1.1) * stund(s, 1.6, 4.8, 0.3), _ => 0. };
            l.fram.push(skridskon(ctx, p, v, 1.)); } } }
        l
    }

    /// snön: himlen, granar långt bort, och marken. Tre platser: överst på backen, mitt i den, och drivan längst ner
    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let id = m.slag_vid(t).0.id;
        let (x0, mark) = match id {
            "g7" => { let k = LUT.to_radians().tan(); let y = |x: f64| 860. + (x - 960.) * k; (B0, format!("M-400 {:.0} L2400 {:.0} V1600 H-400Z", y(-400.) - 30., y(2400.) - 30.)) }
            "g7b" | "g8" | "g9" => { let mut d = format!("M-400 {:.0}", mark_c(C0 - 400.) - 30.); for i in 0..=30 { let x = -400. + 50. * i as f64; d += &format!(" L{x} {:.1}", mark_c(C0 + x) - 30. - 60. * e(x, 300., 900.)); } (C0, d + " L2400 822 V1600 H-400Z") }
            _ => (0., format!("M-600 {GOLVKANT} H1700 Q1860 {GOLVKANT} 2060 900 L2600 1160 V1700 H-600Z")),
        };
        let gran = |x: f64, fot: f64, b: f64| svgr!(<g opacity="0.95">{star_bild(ctx, "gran.png", [666., 1082.], x, fot, b)}</g>);
        let granar = match id { "g7" => vec![gran(330., 722., 200.), gran(1560., 958., 250.)], "g7b" | "g8" | "g9" => vec![gran(1740., 850., 300.), gran(1540., 830., 200.)], _ => vec![gran(-10., 830., 330.), gran(1080., 806., 190.), gran(1640., 812., 250.)] };
        svgr!(<g transform={format!("translate({x0} 0)")}>
            <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A9D5EE" /><stop offset="100%" stop-color="#DDF0F9" /></linearGradient>
            <rect x="-800" y="-900" width="3600" height="701" fill="#A9D5EE" /><rect x="-800" y="-200" width="3600" height="1400" fill="url(#himmel)" />
            <path d="M-600 760 C-200 600 250 610 640 700 C1000 610 1500 560 2000 660 C2300 700 2500 720 2700 740 V1300 H-600Z" fill="#CFE6F2" />
            {granar}
            <path d={mark.clone()} fill="#F7FBFE" /><path d={mark.split(" V1").next().unwrap_or("").to_string()} fill="none" stroke="#C3DCEA" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
        </g>)
    }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        let alg = m.algen(t);
        // pottan far ur väskan i en hög båge och landar upp och ner på huvudet. Hjälm i backen, tills den trillar av i snön
        let i_luften = t - m.t0("g6") - 1.7;
        if id == "g6" && (0. ..0.9).contains(&i_luften) { let u = i_luften / 0.9; let ([hx, hy], v) = huvudet(ALG_PX, &alg.as_ref().map(|a| a.1.clone()).unwrap_or_else(|| sitter(t)), [512., HATT_Y]);
            let (p, g) = (bage([m.vaskan_x(t), MARK - 105.], [hx, hy], u, 560.), (180. + v) * e(u, 0.1, 0.8)); let b = pottan(ctx, false, p, g);
            if u < 0.12 { l.i_vaskan.push(b) } else if u > 0.85 { l.mellan.push(b); l.fram.push(pottan(ctx, true, p, g)) } else { l.fram.push(b) } }
        let pa = (id == "g6" && i_luften >= 0.9) || ["g7", "g7b", "h2"].contains(&id) || (id == "g8" && s < TRILLAR);
        // pulkan i backen, med snöyr bakom
        if id == "g7" || (id == "g7b" && s < KRASCH + 0.3) { let [x, y, v] = aker(id, s);
            for k in 0..4 { let u = (1.6 * s + 0.25 * k as f64).fract(); l.mellan.push(svgr!(<circle cx={x - 330. - 190. * u} cy={y - 30. - 90. * u - (330. + 190. * u) * v.to_radians().tan()} r={14. + 20. * u} fill="#FFFFFF" stroke="#CFE4F0" stroke-width="4" opacity={1. - u} />)); }
            l.mellan.push(svgr!(<g transform={format!("rotate({v:.2} {x:.2} {y:.2})")}>{m.skugga(x, y + 18., 330., 11., 0.10)}{star_bild(ctx, "pulka.png", m.f.ritad.wh, x + 30., y + 16., 720.)}</g>)); }
        let c = ["g7b", "g8", "g9"].contains(&id);
        if c { let (dx, h) = (C0 + 1420., 240.);
            // drivan, och pulkan med framänden i den
            if id != "g7b" || s >= KRASCH + 0.3 { l.mellan.push(svgr!(<g transform={format!("rotate(7 {} {})", C0 + 1300., MARK)}>{star_bild(ctx, "pulka.png", m.f.ritad.wh, C0 + 1300., MARK - 8., 620.)}</g>)); }
            let topp = format!("M{} {} C{} {} {} {} {} {} S{} {} {} {}", dx - 330., MARK + 16., dx - 260., MARK - 20., dx - 190., MARK - h, dx - 30., MARK - h, dx + 330., MARK - 60., dx + 520., MARK + 16.); let d = format!("{topp} V{0} H{1}Z", MARK + 60., dx - 330.);
            l.mellan.push(svgr!(<path d={d} fill="#F9FCFE" />));
            l.mellan.push(svgr!(<path d={topp} fill="none" stroke="#C3DCEA" stroke-width="7" stroke-linecap="round" />)); }
        if let Some((x, fp, _)) = &alg {
            // popcornet under pottan: ligger på huvudet, hoppar upp i en båge över hornet och ner i handen
            if id == "g8" && (TRILLAR..ATER).contains(&s) { let b = 240. * POPP.skala * ES * e(s, TRILLAR - 0.05, TRILLAR + 0.15); let (p, v) = huvudet(*x, fp, [512., 176.]);
                if s < HOPPAR { l.fram.push(popp(ctx, 0, p, 0.65 * b, v)); } else { let u = (s - HOPPAR) / (ATER - HOPPAR); l.fram.push(popp(ctx, 0, bage(p, varld(ALG_C, POPHAND), u, 150.), mix(0.65, 1., u) * b, -360. * u)); } }
            let av = kl(0., 1., (s - TRILLAR) / 0.75);
            if pa { let (p, v) = huvudet(*x, fp, [512., HATT_Y + if id == "g8" { 12. } else { 0. }]); l.mellan.push(pottan(ctx, false, p, 180. + v)); l.fram.push(pottan(ctx, true, p, 180. + v)); }
            else if id == "g8" && av < 1. { pottan_av(ctx, &mut l, huvudet(ALG_C, fp, [512., HATT_Y + 12.]), [POTT_C, MARK - 80.], 0., av, 190.); }
        }
        if (id == "g8" && s >= TRILLAR + 0.75) || id == "g9" { let d = if id == "g8" { puls(s, TRILLAR + 0.75, TRILLAR + 1.05) } else { 0. };
            l.fram.push(m.skugga(POTT_C, MARK + 40., 120., 10., 0.10)); l.fram.push(bild(ctx, "potta.png", [640., 564.], POTT_C, MARK - 80. + 8. * d, HB, 0., [1. + 0.05 * d, 1. - 0.07 * d], 1.)); }
        // snömolnet när pulkan når drivan, och när det lägger sig
        if id == "g7b" { l.fram.push(snomoln([C0 + 1010., 660.], if s < KRASCH { 0. } else { mix(0.5, 1., e(s, KRASCH, KRASCH + 0.3)) })); }
        if id == "g8" && s < 0.8 { l.fram.push(snomoln([ALG_C, 640. + 300. * e(s, 0.05, 0.8)], 1. - e(s, 0.05, 0.8))); }
        // snön som flyger av när älgen skakar sig
        if id == "g8" { let u = (s - SKAKAR - 0.15) / 1.1; if (0. ..1.).contains(&u) { for k in 0..14 { let v = PI * (1.08 - 1.16 * (k as f64) / 13.); let r = 210. + (300. + 60. * (k as f64 * 2.4).sin()) * (1. - (1. - u) * (1. - u));
            l.fram.push(svgr!(<circle cx={ALG_C + r * v.cos()} cy={590. - 0.8 * r * v.sin() + 420. * u * u} r={(26. + 9. * (k as f64 * 1.7).cos()) * (1. - 0.5 * u)} fill="#FBFDFE" stroke="#C3DCEA" stroke-width="4" opacity={1. - e(u, 0.7, 1.)} />)); } } }
        l
    }
    /// uppifrån i 2h: popcornen regnar ner i bägaren. Ute: några stora snöflingor som faller sakta
    fn over<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t);
        if sl.id == "2h" {
            let p = [U0[0] + FACK[1][0] * US, U0[1] + FACK[1][1] * US - 130.];
            let regn: Vec<Svgr<'a>> = REGN.iter().enumerate().filter_map(|(k, a)| { let u = 1. - (a - s) / 0.55; (0. ..1.).contains(&u).then(|| { let fall = 1. - u * u; popp(ctx, k, [p[0] - 34. + 34. * k as f64 + 210. * fall, p[1] - 420. * fall], 62. * (1. + 0.9 * fall), 200. * fall) }) }).collect();
            return svgr!(<g>{regn}</g>);
        }
        if !m.ute(t) || sl.vy != Sidan { return Svgr::empty(); }
        let flingor: Vec<Svgr<'a>> = (0..14).map(|i| { let i = i as f64; let (f, r) = (46. + 7. * (i * 2.1).sin(), 7. + 3.5 * (i * 1.3).cos());
            svgr!(<circle cx={(i * 397.) % 1960. - 20. + 26. * (0.5 * t + i).sin()} cy={(i * 251. + f * t) % 1140. - 30.} r={r} fill="#FFFFFF" opacity="0.92" />) }).collect();
        svgr!(<g>{flingor}</g>)
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s;
        let kort = |fil: &str, t: f64, vol: f64, langd: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}"), "t": t, "vol": vol, "langd": langd, "fade": 0.25 });
        let mut l = vec![matta("effekter/vinterljud/vinterljud-2.m4a", at("g1", 0.), m.langd, 0.12, 1.5, 2.0)];
        // kylan
        l.extend([fx("huttra-1", at("a1", 3.15 + HEJ), 0.6), fx("moln-puff-2", at("a1", 4.1 + HEJ), 0.4), fx("jippi-4", at("a2", 1.2), 0.4)]);
        // trädet och päronet
        l.extend([fx("tra-knarr-1", at("1b", 0.3), 0.5), fx("prassel-krona-1", at("1b", 0.7), 0.7), fx("prassel-krona-2", at("1b", 1.9), 0.7), fx("prassel-lov-1", at("1b", 1.2), 0.4)]);
        l.extend([fx("apple-studs-1", at("1x", BONKAR), 0.8), fx("boing-1", at("1x", BONKAR + 0.03), 0.4), fx("landa-mjuk-1", at("1x", I_HANDEN), 0.7), fx("ooh-1", at("1x", I_HANDEN + 0.25), 0.25), fx("fniss-6", at("1x", 4.0), 0.5)]);
        l.push(fx("apple-studs-2", at("1h", 0.7 + 0.62), 0.5));
        // popcornen
        l.extend(HOPPAR_IN.iter().enumerate().flat_map(|(i, [a, ..])| [fx(&format!("pop-{}", 1 + i % 4), at("2b", *a), 0.8), fx(&format!("pop-{}", 1 + (i + 2) % 4), at("2b", a + 0.75), 0.25)]));
        // först utanför bild: ledtråden
        l.extend(POPP_UTE.iter().enumerate().map(|(i, a)| fx(&format!("pop-{}", 1 + i % 4), at("2b", *a), 0.6)));
        l.extend([fx("popcorn-1", at("2b", 2.3), 0.5), fx("popcorn-1", at("2b", 5.0), 0.35)]);
        l.extend([fx("pop-3", at("2x", 0.05), 0.7), fx("pop-2", at("2x", PA_PET), 0.7), fx("boing-1", at("2x", PA_PET + 0.05), 0.35), fx("plopp-1", at("2x", 2.8), 0.4)]);
        l.extend(REGN.iter().enumerate().map(|(k, a)| fx(&format!("pop-{}", k + 1), at("2h", *a), 0.6)));
        // skridskorna
        l.extend([fx("klonk-1", at("3b", 0.3), 0.6), fx("klonk-1", at("3b", 1.0), 0.6), fx("is-glid-1", at("3b", 1.7), 0.7), fx("is-glid-1", at("3c", 0.2), 0.7), fx("is-glid-2", at("3c", 1.5), 0.6), fx("is-glid-3", at("3x", 0.2), 0.7), fx("gasp-1", at("3x", 0.9), 0.5), fx("is-glid-2", at("3x", 3.4), 0.4), fx("fniss-5", at("3x", 4.1), 0.5)]);
        l.extend([fx("is-glid-1", at("3g", 1.2), 0.5), fx("is-glid-1", at("3g", 2.0), 0.4)]);
        // pottan
        l.extend([fx("tra-knarr-2", at("4b", 0.2), 0.5), fx("skrammel-2", at("4b", 1.2), 0.6)]);
        l.extend([fx("klunk-1", at("4x", NER + 0.2), 0.8), fx("ooh-2", at("4x", NER + 0.5), 0.25), fx("boing-2", at("4x", UPP), 0.4), fx("swoosh-2", at("4x", AV), 0.4), fx("pop-2", at("4x", AV + 0.75), 0.6), fx("klonk-1", at("4h", 0.72), 0.5)]);
        // ugnen och pepparkakan
        l.extend([fx("ugnslucka-1", at("5b", 0.1), 0.6), fx("ding-2", at("5b", 0.6), 0.5), fx("mmm-1", at("5b", 2.6), 0.5), fx("duns-4", at("5x", 4.42), 0.4), fx("fniss-7", at("5x", 4.7), 0.6), fx("boing-1", at("5x", SKUTT), 0.3), fx("landa-mjuk-1", at("5x", SKUTT + 0.65), 0.5)]);
        // popcornet i smyg
        l.extend([fx("pop-2", at("f2", POPPAR), 0.8), fx("landa-mjuk-1", at("f2", POPPAR + 0.65), 0.4), kort("knaper-morot/knaper-morot-1.m4a", at("f2", 6.65), 0.45, 0.9)]);
        // snön: stegen, pulkan, drivan
        l.extend((0..5).map(|k| fx(&format!("knarr-sno-{}", 1 + k % 2), at("g1", 0.3 + 0.55 * k as f64), 0.5)));
        l.extend([fx("knarr-sno-1", at("g5", 0.2), 0.4), fx("knarr-sno-2", at("g5", 0.8), 0.4), fx("duns-2", at("g5", 2.05), 0.5), fx("boing-3", at("g6", 1.7), 0.5), fx("klonk-1", at("g6", 2.6), 0.5)]);
        l.extend([fx("pulka-glid-1", at("g7", 0.), 0.8), fx("jippi-4", at("g7", 0.5), 0.5), fx("pulka-glid-3", at("g7b", 0.), 0.8), fx("sno-dyk-1", at("g7b", KRASCH), 0.9), fx("moln-puff-3", at("g7b", KRASCH + 0.1), 0.6)]);
        l.extend([fx("klunk-1", at("g8", TRILLAR + 0.75), 0.5), kort("prassel/prassel-tyg.mp3", at("g8", SKAKAR), 0.5, 0.8), fx("moln-puff-1", at("g8", SKAKAR + 0.15), 0.7), fx("pop-4", at("g8", HOPPAR), 0.6), kort("knaper-morot/knaper-morot-1.m4a", at("g8", ATER + 0.95), 0.45, 0.9), fx("fniss-4", at("g9", 0.1), 0.6), fx("jippi-4", at("g9", 1.8), 0.4)]);
        l
    }
}
const POTT_C: f64 = C0 + 1190.;           // pottan i snön
