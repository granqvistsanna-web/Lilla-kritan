//! ABC väska S – Älgen ska till stranden, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-s/manus.md.
//! Fem slingor (spade, simring, vattenkannan som är fel, sandaler, smörgås), stranden med tornet som rinner isär, och sandslottet.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

/// spaden: i handen mitt på skaftet, och framför magen (när älgen gräver) i handtaget
const SPADE: SakTal = sak("spade.png", 282., 560., (197., 123.), (141., 62.), 0.72, None, &[]);
const SIMRING: SakTal = sak("simring.png", 600., 384., (300., 352.), (300., 352.), 0.46, None, &[]);
const KANNA: SakTal = sak("vattenkanna.png", 388., 336., (232., 306.), (232., 306.), 0.62, None, &[]);
const SANDALER: SakTal = sak("sandaler.png", 520., 385., (260., 345.), (260., 345.), 0.52, None, &[]);
const SMORGAS: SakTal = sak("smorgas.png", 448., 480., (213., 454.), (20., 300.), 0.56, None, &[]);
const SMORGAS_2: SakTal = sak("smorgas-2.png", 448., 480., (215., 440.), (20., 300.), 0.56, None, &[]);

const SLAG: &[Slag] = &[
    // öppningen: älgen simmar in genom luften
    // och hälsar tillbaka på Malins hej (Sanna 2026-12-29: "the älg need to respond more at start and say hello")
    slag("a1", Sidan, 9.9, &[(3.0, "Hej, älgen!"), (6.4, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska till stranden!")]),
    slag("a3", Kort, 8.6, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven S!")]),
    slag("a4", Sidan, 5.4, &[(0.5, "Bara saker på S får följa med.")]),
    // 1 spaden: sanden far in, och älgen kommer upp bakom högen
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.8, &[(0.9, "Vad letar älgen efter?")]),
    slag("1x", Sidan, 6.4, &[(2.6, "Nämen! Så mycket sand!")]),
    slag("1c", Sidan, 2.8, &[]),
    slag("1d", Sidan, 2.6, &[(0.4, "En spade!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar spade på S?")]),
    slag("1f", Sidan, 2.6, &[(0.2, "Ja! Spade börjar på S.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.5, "Spaden ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 simringen: en rockring runt magen
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.6, &[(0.5, "Vad hämtar älgen nu?")]),
    slag("2c", Sidan, 2.6, &[]),
    slag("2x", Sidan, 8.4, &[(0.6, "Titta! Den gungar runt magen."), (5.1, "Hoppsan! Där ramlade den.")]),
    slag("2d", Sidan, 2.6, &[(0.4, "En simring!")]),
    slag("2e", Sidan, 5.2, &[(0.5, "Börjar simring på S?")]),
    slag("2f", Sidan, 3.2, &[(0.2, "Ja! Simring börjar också på S.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.8, &[(1.5, "Simringen ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 vattenkannan: älgen duschar. Den stannar hemma
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 3.4, &[(0.9, "Vad är det som rinner?")]),
    slag("3c", Sidan, 3.0, &[]),
    slag("3x", Sidan, 8.6, &[(2.9, "Oj! Älgen duschar!")]),
    slag("3d", Sidan, 2.6, &[(0.4, "En vattenkanna!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar vattenkanna på S?")]),
    slag("3f", Sidan, 3.6, &[(0.3, "Nej. Vattenkanna börjar på V.")]),
    slag("3g", Sidan, 7.4, &[(0.5, "Vattenkannan får stanna hemma.")]),
    // 4 sandalerna: på händerna
    slag("4q", Uppifran, 2.6, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 4.0, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 3.8, &[(1.2, "Vad är det som klapprar?")]),
    slag("4c", Sidan, 3.2, &[]),
    slag("4x", Sidan, 9.0, &[(0.7, "Sandaler på händerna?"), (5.0, "De ska ju sitta på fötterna!")]),
    slag("4d", Sidan, 2.4, &[]),
    slag("4e", Sidan, 3.8, &[(0.4, "Sandaler börjar på S.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 4.0, &[(1.7, "Sandalerna ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 smörgåsen: en tugga är borta
    slag("5q", Uppifran, 4.6, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.8, &[(1.5, "Vem är det som smaskar?")]),
    slag("5c", Sidan, 3.4, &[]),
    slag("5x", Sidan, 8.4, &[(0.5, "Har älgen ätit något?"), (6.0, "En tugga är borta!")]),
    slag("5d", Sidan, 2.6, &[(0.4, "En smörgås!")]),
    slag("5e", Sidan, 3.8, &[(0.4, "Smörgås börjar på S.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.8, &[(1.5, "Smörgåsen ligger i väskan.")]),
    slag("5i", Sidan, 2.8, &[]),
    // väskan är full, och lite sand rinner ut
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Spade."), (3.6, "Simring."), (4.8, "Sandaler."), (6.0, "Smörgås."), (7.3, "Alla börjar på S!")]),
    slag("f2", Sidan, 7.6, &[(1.5, "Väskan är full.")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu går älgen till stranden.")]),
    // stranden
    slag("g1", Sidan, 6.4, &[(3.9, "Framme!")]),
    slag("g2", Sidan, 12.6, &[(3.9, "Varför går tornet sönder?"), (8.0, "Sanden är för torr."), (10.3, "Vattenkannan är ju hemma.")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på S."), (3.4, "Hmm."), (4.9, "Vad blir det?")]),
    slag("g4", Sidan, 6.6, &[(0.5, "Ett sandslott!"), (2.5, "Sandslott börjar på S."), (5.0, "Tack, kritan!")]),
    slag("g5", Sidan, 4.6, &[(0.9, "Spade."), (2.9, "Simring.")]),
    slag("g6", Sidan, 6.2, &[(0.9, "Sandaler."), (4.2, "Och en smörgås!")]),
    slag("g7", Sidan, 2.6, &[]),
    slag("g8", Sidan, 6.6, &[(2.2, "En tugga till!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 11.0, &[(0.3, "Bokstaven S."), (2.2, "Spade."), (3.4, "Simring."), (4.6, "Sandaler."), (5.8, "Smörgås."), (7.0, "Sandslott."), (8.8, "Alla börjar på S!")]),
    slag("h2", Sidan, 6.2, &[(0.3, "Hej då, älgen!"), (2.8, "Hej då, S!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-s",
    vagg: "#D6E8F5", golv: "#EBF4FA", list: "#B6D0E4", skugga: "#1F4A6E", farg: "#1E9E6A", linje: "#147A50",      // ljusblått, en ljus ton av väskan
    toner: ["abc-s-recept-3/x-glad.m4a", "abc-s-recept-3/x-ja.m4a", "abc-s-recept-3/x-nej.m4a", "abc-s-recept-3/x-hejda.m4a"],
    huvud: [-6., -262., 31., 46.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [290., 188., 445., 186.5], plagg_under: true,      // simglasögonen: ögonen och ögonbrynen ritas ovanpå
    ting: [
        Ting { bild: "spade", wh: [282., 560.], ord: "spade", tal: &SPADE, v: -10., ut: 1., hand: [943., 641.], slapp: [931., 629.] },
        Ting { bild: "simring", wh: [600., 384.], ord: "simring", tal: &SIMRING, v: -12., ut: -1., hand: [945., 481.], slapp: [927., 470.] },
        Ting { bild: "vattenkanna", wh: [388., 336.], ord: "vattenkanna", tal: &KANNA, v: -12., ut: 1., hand: [924., 474.], slapp: [904., 464.] },
        Ting { bild: "sandaler", wh: [520., 385.], ord: "sandaler", tal: &SANDALER, v: -8., ut: -1., hand: [950., 476.], slapp: [928., 466.] },
        Ting { bild: "smorgas", wh: [448., 480.], ord: "smörgås", tal: &SMORGAS, v: -8., ut: 1., hand: [949., 439.], slapp: [927., 426.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.4, 2.4],
    broms: &[],
    charm: true, bonk: true, ute_kam: [960., 470., 0.85], vaska_ute: 230., alg_ute: AX,
    ritad: Ritad { bild: "sandslott.png", wh: [852., 725.], skala: 0.73, x: 1730., fot: MARK + 6., ord: "sandslott", kontur: include_str!("../data/sandslott-kontur.json"), vanta: [-60., -330.], farg: "#8A6430" },
    hopp: &[],      // det som hoppar upp ur väskan ritas här: spaden till handen, ringen, sandalerna och smörgåsen
};

// ---- måtten ----
const AX: f64 = 740.;                     // älgen på stranden
const HOG: [f64; 3] = [1730., 730., 330.];      // sandhögen hemma: mitten, bredden, höjden
const TORN: f64 = 1190.;                  // tornet av torr sand
const RING_B: f64 = 740.;                 // simringen runt magen i världens px, 354 hög: ett tjockt uppblåst rör (Sanna 2026-12-29: "tjockare när den är runt älgen")
const RING_WH: [f64; 2] = [1040., 680.];  // ringens bilder: ringen är 1000 px bred, 478 hög runt magen (bilder.py)
const RING_STEG: f64 = 6.;                // ring-1 … ring-6: hålet krymper från runt magen till ringen i handen
const RING_Y: f64 = 672.;                 // ringens mitt runt magen: hovarna syns under den
const RING_G: f64 = MARK - 16.;           // och på golvet: älgen står i hålet
const RX: f64 = 1185.;                    // ringen på stranden, där älgen sedan sitter
const RY: f64 = MARK - 4.;
const SPADE_X: f64 = 480.;                // spaden i sanden framme
const FOT: [f64; 2] = [435., 606.];       // fötternas mitt i riggen
const HAND: [[f64; 2]; 2] = [[196., 606.], [820., 606.]];
const MAGE: [f64; 2] = [92., 38.];        // armarnas höjd med smörgåsen framför magen, och uppe vid munnen
const RAMLAR: f64 = 4.25;                 // s in i 2x då ringen ramlar
const STRIL: [f64; 2] = [2.3, 4.4];       // s in i 3x då vattnet faller
const UPP_NER: [f64; 4] = [1.65, 2.2, 4.55, 5.1];      // kannan hoppar ur handen upp på hornet, och ner igen
const PA_HORNET: [f64; 3] = [1112., 122., 50.];       // där sitter den: mitten och lutningen
const SKAK: f64 = 5.6;                    // s in i 3x då älgen skakar av sig
const BLOTT: f64 = 6.0;                   // och då dropparna träffar bokstaven
const GULP: f64 = 4.4;                    // s in i 5x
const TUGGA: f64 = 1.5;                   // s in i g8
const GULP_2: f64 = 3.9;
/// klipp och klapp när älgen klappar ihop sandalerna: sekunder i filmen
fn klapp(m: &M) -> Vec<f64> {
    let (b, c, x) = (m.t0("4b"), m.t0("4c"), m.t0("4x"));
    let mut v: Vec<f64> = (0..4).map(|k| b + 0.5 + 0.42 * k as f64).collect();
    v.extend((0..5).map(|k| b + 2.7 + 0.42 * k as f64).filter(|t| *t < c));
    v.extend((0..14).map(|k| c + 0.35 + 0.42 * k as f64).filter(|t| *t < x + 1.0));
    v.extend([x + 3.3, x + 3.72, x + 4.14]);
    v
}
fn mjukt(u: f64) -> f64 { e(u, 0., 1.) }
fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
/// ett tal 0–1 som ser slumpat ut men alltid är detsamma
fn slump(i: usize, k: usize) -> f64 { ((i as f64 * 12.9898 + k as f64 * 78.233).sin() * 43758.5453).rem_euclid(1.) }

/// simglasögonen: 0 uppe i pannan, 1 för ögonen. Ner snäpper de, upp skjuts de
fn glas(m: &M, t: f64) -> f64 {
    let k = |ner: f64, upp: f64| e(t, ner, ner + 0.1) * (1. - e(t, upp, upp + 0.25));
    k(m.t0("a1") + 2.75, m.t0("a1") + 3.9).max(k(m.t0("3x") + 1.3, m.t0("3g") + 6.0)).max(k(m.t0("g8") + 5.0, m.langd + 9.))
}
/// kinderna fulla av smörgås, 0–1
fn kinder(m: &M, t: f64) -> f64 {
    let (a, b) = (m.t0("5x") + GULP, m.t0("g8"));
    stund(t, m.t0("5c") - 1., a + 0.12, 0.2) + stund(t, b + TUGGA, b + GULP_2 + 0.12, 0.2)
}

// ---- i älgens rigg ----
/// något ritat i älgens rigg (1024-rutan) med samma plats, storlek och line boil som älgen själv. x: där den står
fn i_riggen<'a>(x: f64, inre: Vec<Svgr<'a>>) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)">
        <g transform={format!("translate(960 1000) scale({ES}) translate(-512 {})", -ella::FOTTER)}>{inre}</g></g>)
}
/// hela figurens läge i riggen: skutten, golvet och lutningen (som figuren i ella.rs, utan böjningen)
fn figuren((f, p): &Fp) -> String {
    let b = &p.bas;
    format!("translate({:.2} {:.2}) rotate({:.3} 512 {})", b.x, b.lyft - p.golv.first().copied().unwrap_or(0.), f.luta + b.luta + 2. * b.rikt, ella::FOTTER)
}
/// armen i, framför kroppen (fram 1) eller ut åt sidan: [dx, dy, grader kring axeln], som i ella.rs
fn arm((f, p): &Fp, i: usize) -> ([f64; 3], [f64; 2]) {
    let (b, s, axel) = (&p.bas, if i == 0 { 1. } else { -1. }, [[257., 560.], [758., 560.]][i]);
    let strack = f.strack + b.strack; let kna = (45. * (-b.strack).max(0.)).min(3.5);
    let v = f.armar[i] + b.armar[i]; let bak = 1. - b.fram[i];
    let (gom, ut) = (bak * e(v, 26., 38.) * (1. - e(v, 68., 80.)), bak * e(v, 68., 90.));
    ([b.bred * (axel[0] - 512.) + s * (b.klapp + 110. * gom - 36. * ut), -(strack - 1.) * (ella::FOTTER - axel[1]) + b.sank + kna + 20. * b.fram[i] + b.arm_y - 20. * ut, s * v], axel)
}
/// sandalerna på händerna: sulan, handen ovanpå, och den breda remmen över
fn sandaler_pa_handerna<'a>(ctx: &FFramesContext<'a, '_>, x: f64, fp: &Fp) -> Svgr<'a> {
    let delar: Vec<Svgr<'a>> = (0..2).map(|i| {
        let ([dx, dy, v], [ax, ay]) = arm(fp, i);
        let (n, sida) = (["v", "h"][i], if i == 0 { 1. } else { -1. });
        let pa = |namn: String| ctx.get_image(&namn).map(|im| svgr!(<g transform={format!("translate({} {}) rotate({}) scale(0.37) translate(-180 -290)", HAND[i][0], HAND[i][1], 53. * sida)}><image href={im.href()} width="360" height="529" /></g>));
        let hand = ctx.get_image(["ella-arm-l-klapp.png", "ella-arm-r-klapp.png"][i]).map(|im| svgr!(<image href={im.href()} width="1024" height="1024" />));
        svgr!(<g transform={format!("translate({dx:.2} {dy:.2}) rotate({v:.3} {ax} {ay})")}>{pa(format!("sandal-{n}.png"))}{hand}{pa(format!("sandal-{n}-fram.png"))}</g>)
    }).collect();
    i_riggen(x, vec![svgr!(<g transform={figuren(fp)}>{delar}</g>)])
}
/// en sandal på golvet, sedd lite uppifrån. fram: bara remmen
fn sandal<'a>(ctx: &FFramesContext<'a, '_>, i: usize, fram: bool, [x, y]: [f64; 2], v: f64, sy: f64) -> Svgr<'a> {
    bild(ctx, &format!("sandal-{}{}.png", ["v", "h"][i], if fram { "-fram" } else { "" }), [360., 529.], x, y, 122., v, [1., sy], 1.)
}
/// sand på nosen
fn sand_pa_nosen<'a>(x: f64, fp: &Fp, k: f64) -> Svgr<'a> {
    let r = fp.1.bas.rikt;
    let korn: Vec<Svgr<'a>> = (0..15).map(|i| { let (u, w) = (slump(i, 1) * 2. - 1., slump(i, 2) * 2. - 1.);
        svgr!(<ellipse cx={512. + 36. * r + 66. * u} cy={404. - 10. * fp.1.bas.upp + 13. * w + 14. * u * u} rx={6. + 4. * slump(i, 3)} ry={5. + 2. * slump(i, 4)} fill={if i % 3 == 0 { "#C9A264" } else { "#EBD09A" }} />) }).collect();
    i_riggen(x, vec![svgr!(<g transform={figuren(fp)} opacity={k}>{korn}</g>)])
}

// ---- sanden, vattnet och ringen ----
/// simringen kring något: baksidan eller framsidan, med mitten i (x, y)
fn ring<'a>(ctx: &FFramesContext<'a, '_>, fram: bool, x: f64, y: f64, v: f64, sy: f64) -> Svgr<'a> {
    bild(ctx, if fram { "ring-fram.png" } else { "ring-bak.png" }, RING_WH, x, y, RING_B * 1.04, v, [1., sy], 1.)
}
/// hela ringen i luften, bredden b: k 0 som runt magen, 1 som i handen. Hålet krymper stegvis, så att bilden inte byts på en gång
fn ring_hel<'a>(ctx: &FFramesContext<'a, '_>, k: f64, x: f64, y: f64, b: f64, v: f64) -> Svgr<'a> {
    let i = (k * RING_STEG).round() as i64;
    if i == 0 { let d = |n| bild(ctx, n, RING_WH, x, y, b * 1.04, v, [1., 1.], 1.); return svgr!(<g>{d("ring-bak.png")}{d("ring-fram.png")}</g>); }
    bild(ctx, &format!("ring-{i}.png"), RING_WH, x, y, b * 1.04, v, [1., 1.], 1.)
}
/// en hög av sand med foten i y: vit kant, en mörkare linje i sandens egen färg och några korn
fn hog<'a>(x: f64, y: f64, b: f64, h: f64) -> Svgr<'a> {
    if h < 2. { return Svgr::empty(); }
    let p = |u: f64, v: f64| format!("{:.1} {:.1}", x + u * b, y - v * h);
    let d = format!("M{} C{} {} {} C{} {} {} C{} {} {} C{} {} {}Z", p(-0.5, 0.), p(-0.38, 0.05), p(-0.3, 0.62), p(-0.16, 0.86), p(-0.08, 1.0), p(0.06, 1.05), p(0.14, 0.88), p(0.27, 0.62), p(0.36, 0.08), p(0.5, 0.), p(0.3, -0.1), p(-0.3, -0.1), p(-0.5, 0.));
    let korn: Vec<Svgr<'a>> = (0..if b > 300. { 26 } else { 0 }).map(|i| { let u = 0.76 * (slump(i, 1) - 0.5); let v = (0.08 + 0.72 * slump(i, 2)) * (1. - (2.2 * u.abs()).powf(1.5));
        svgr!(<ellipse cx={x + u * b} cy={y - v * h} rx={5. + 3. * slump(i, 3)} ry="4" fill={if i % 2 == 0 { "#CFA968" } else { "#F6E4BC" }} />) }).collect();
    let k = kl(0.35, 1., b / 400.);
    svgr!(<g><path d={d.clone()} fill="none" stroke="#FFFFFF" stroke-width={24. * k} stroke-linejoin="round" /><path d={d} fill="#E9CD96" stroke="#C59C5A" stroke-width={7. * k} stroke-linejoin="round" />{korn}</g>)
}
/// sandkorn som far i en båge från a till b under tiden 0–d (s), spridda
fn sandstrale<'a>(s: f64, d: f64, a: [f64; 2], b: [f64; 2], hojd: f64, sprid: f64, n: usize) -> Svgr<'a> {
    let korn: Vec<Svgr<'a>> = (0..n).filter_map(|i| { let u = (s - 0.35 * d * slump(i, 5)) / (0.65 * d); if !(0. ..1.).contains(&u) { return None; }
        let (x, y) = (mix(a[0], b[0] + sprid * (slump(i, 6) - 0.5), u), mix(a[1], b[1] - 0.2 * sprid * slump(i, 7), u) - 4. * hojd * (0.7 + 0.6 * slump(i, 8)) * u * (1. - u));
        Some(svgr!(<circle cx={x} cy={y} r={7. + 9. * slump(i, 9)} fill={["#E9CD96", "#D9B677", "#F3DFB4"][i % 3]} />)) }).collect();
    svgr!(<g>{korn}</g>)
}
/// tornet av torr sand: byggt 0–1, och isär 0–1 (rinner ut till en hög och försvinner i sanden)
fn torn<'a>(byggt: f64, isar: f64) -> Svgr<'a> {
    if byggt <= 0. || isar >= 1. { return Svgr::empty(); }
    let (m1, m2) = (e(isar, 0., 0.62), e(isar, 0.45, 1.));
    let h = 215. * byggt;
    let profil = |u: f64| { let tinne = if (((u + 1.) * 3.5).floor() as i64) % 2 == 0 { 1. } else { 0.86 };
        let rakt = h * tinne * kl(0., 1., (0.44 - u.abs() * 0.44 / 0.98) / 0.05);      // tornet: raka väggar och tinnar
        let kulle = 0.62 * h * (-(u * 1.55).powi(2) * 2.).exp() * kl(0., 1., (1. - u.abs()) / 0.15);
        mix(rakt, kulle, m1) * (1. - m2) };
    let bredd = mix(88., 235., m1);
    let d: String = (0..=84).map(|i| { let u = i as f64 / 42. - 1.; format!("{}{:.1} {:.1}", if i == 0 { "M" } else { " L" }, TORN + bredd * u, MARK - 2. - profil(u)) }).collect();
    let d = format!("{d}Z");
    let op = 1. - e(isar, 0.85, 1.);
    svgr!(<g opacity={op}><path d={d.clone()} fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linejoin="round" /><path d={d} fill="#E3C288" stroke="#BF9654" stroke-width="6" stroke-linejoin="round" />
        {(isar <= 0. && byggt > 0.5).then(|| { let y = |v: f64| MARK - 2. - v * h; let k = e(byggt, 0.5, 1.);
            let korn: Vec<Svgr<'a>> = (0..16).map(|i| svgr!(<ellipse cx={TORN + 66. * (2. * slump(i, 1) - 1.)} cy={y(0.06 + 0.64 * slump(i, 2))} rx="4.5" ry="3" fill={if i % 2 == 0 { "#CDA765" } else { "#F3DFB4" }} />)).collect();
            svgr!(<g opacity={k}><path d={format!("M{} {:.1} Q{TORN} {:.1} {} {:.1}", TORN - 72., y(0.8), y(0.74), TORN + 72., y(0.8))} fill="none" stroke="#F3DFB4" stroke-width="17" stroke-linecap="round" />
                <path d={format!("M{} {:.1} q30 9 58 3 M{} {:.1} q26 8 46 2", TORN - 66., y(0.52), TORN + 14., y(0.3))} fill="none" stroke="#C9A264" stroke-width="7" stroke-linecap="round" />{korn}</g>) })}
        <path d={format!("M{} {} q22 -26 58 -17 q40 -22 84 -4 q44 -16 72 21Z", TORN - 107., MARK + 9.)} fill="#E9CD96" stroke="#D0AC70" stroke-width="5" stroke-linejoin="round" opacity={(1. - m1) * byggt} /></g>)
}
fn droppe<'a>(x: f64, y: f64, r: f64, op: f64) -> Svgr<'a> {
    svgr!(<path d={format!("M{x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1}Z", y - 1.7 * r, x + 1.4 * r, y - 0.1 * r, x + 1.1 * r, y + r, y + r, x - 1.1 * r, y + r, x - 1.4 * r, y - 0.1 * r, y - 1.7 * r)} fill="#58ACE6" stroke="#FFFFFF" stroke-width={0.4 * r} opacity={op} style="paint-order:stroke" />)
}

// ---- älgen i skämten ----
/// ett simtag i luften: armarna går runt var för sig, den ena uppe när den andra är nere
fn simtag(fp: Fp, s: f64, k: f64) -> Fp {
    let h = |i: f64| 23. + 54. * sv(s, 0.75 + 0. * i).mul_add(if i > 0. { -1. } else { 1. }, 0.);
    let (f, mut p) = bas(bas(fp, |f, p| R.satt(f, p, 0, h(0.), k)), |f, p| R.satt(f, p, 1, h(1.), k));
    p.bas.luta += 3. * sv(s, 0.75) * k;
    (f, p)
}
/// sandalerna på händerna framför magen, uppåt. isar: 0 ihop, 1 isär
fn handerna_fram((f, mut p): Fp, isar: f64) -> Fp {
    let b = &mut p.bas;
    b.hand = 1.; b.klapp = 150. - 62. * isar; b.arm_y = 104.;
    for i in 0..2 { b.fram[i] = 1.; b.armar[i] = -200. + 16. * isar - f.armar[i]; }
    (f, p)
}
/// hur långt isär händerna är: ihop precis på varje klapp
fn klappar(m: &M, t: f64) -> f64 { klapp(m).into_iter().map(|a| 1. - kl(0., 1., (t - a).abs() / 0.2)).fold(0., f64::max).mul_add(-1., 1.) }
/// gräver: tl i ella_ror::grava (0,1–3,6), med spaden framför magen
fn graver(tl: f64, t: f64) -> Fp { let (f, mut p) = grava(tl.clamp(0., 4.39)); p.sak_grepp = 1.; (blinka(f, t), p) }
/// taget i g2: slagets sekund → tl i grava. Två tag, och sedan står älgen med händerna på handtaget
fn taget(s: f64) -> f64 { lin(s, &[(0.35, 0.), (2.6, 3.6), (3.0, 4.39), (4.3, 4.4), (4.31, 0.), (6.5, 3.6), (6.9, 4.39), (30., 4.39)]) }
/// sitter i simringen på stranden
fn sitter(t: f64) -> Fp { let (f, mut p) = satta_sig(&param("glad"), &p0(), 9., 0.9, false); p.golv = vec![SITT / ES, 0., 0.]; (blinka(f, t), p) }
const SITT: f64 = -52.;                  // så långt ner älgen sitter i ringen, i världens px

pub struct S;
impl S {
    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // simmar in genom luften, bromsar, glasögonen snäpper ner och åker upp igen. Svarar på hejet (3,0–4,5): ett litet skutt, en stor vink
            // och ett eget hej. Efter frågan två simtag till
            "a1" => {
                let kommer = (fard(s, UTE_H, HEMMA, 2.6, 0., 0.7) - HEMMA) / ES;
                let i_luften = 1. - e(s, 2.2, 2.65);
                let svar = stund(s, 7.8, 9.9, 0.25);
                let blick = lin(s, &[(2.2, 1.), (2.6, 0.)]);
                let (f, mut p) = simtag(star_fp(-0.4 * blick, [-11. * blick, 0.], t), if s < 4. { s } else { s - 7.8 }, i_luften.max(svar));
                p.bas.x = kommer; p.bas.lyft -= (58. + 12. * sv(s, 0.75)) * i_luften + 26. * svar * (0.6 + 0.4 * sv(s, 0.75)); p.bas.luta -= 17. * i_luften;
                p.bas.ben = [p.bas.ben[0] + 9. * i_luften * sv(s, 1.5), p.bas.ben[1] - 9. * i_luften * sv(s, 1.5)];
                p.bas.strack += 0.04 * puls(s, 4.45, 4.75) - 0.06 * puls(s, 2.55, 2.95) - 0.05 * puls(s, 4.95, 5.35);
                p.bas.lyft -= 38. * puls(s, 4.5, 5.0); p.bas.luta += 3. * sv(s - 5.0, 0.9) * stund(s, 5.0, 6.4, 0.3);
                let fp = min(min((f, p), "overraskad", stund(s, 2.8, 3.8, 0.12)), "jatteglad", stund(s, 4.0, 6.3, 0.2) + stund(s, 7.8, 9.8, 0.2));
                (HEMMA, vinka(fp, s - 4.6, stund(s, 4.6, 6.6, 0.3)), None)
            }
            // spaden: hornen upp bakom högen, sedan ögonen, sedan hela ansiktet med sand på nosen. Ner igen, och upp med spaden
            "1x" => {
                let ner = lin(s, &[(0.7, 760.), (1.15, 318.), (1.7, 318.), (2.0, 150.), (2.5, 150.), (2.85, 30.), (4.7, 30.), (5.05, 400.), (5.3, 400.), (5.65, 20.), (9., 20.)]);
                let blas = puls(s, 3.7, 4.2);
                let (f, p) = star_fp(-0.25 * e(s, 5.6, 5.9), [0., 9. * stund(s, 1.9, 3.6, 0.2)], t);
                let fp = min(min((f, p), "overraskad", stund(s, 1.0, 3.6, 0.15)), "jatteglad", e(s, 4.2, 4.5));
                let spade = s > 5.15;
                let (f, mut p) = if spade { haller(fp, 50., 1., v) } else { fp };
                p.golv = vec![-ner / ES, 0., 0.]; p.bas.strack += 0.04 * blas;
                // nere bakom högen står den längre in, så att spaden kommer upp bakom sanden och inte ur golvet bredvid
                (HOG[0] + 230. * e(s, 4.75, 5.05) * (1. - e(s, 5.38, 5.8)), (f, p), spade.then_some(&SPADE))
            }
            // och ut åt sidan bakom högen, till sin plats vid väskan
            "1c" => { let (x, fp) = if s < 1.9 { let (x, fp) = springer(s, HOG[0], HEMMA, 1.9, 0.5, Some(v), t); (x, fp) } else { (HEMMA, haller(star_fp(-0.15, [-9., -9.], t), 48. + 8. * puls(s, 1.9, 2.4), 1., v)) };
                (x, min(fp, "jatteglad", 1.), Some(&SPADE)) }
            // simringen runt magen, tre varv som en rockring, och så ramlar den
            "2c" => if s < 2.3 { let g = gang(s, UTE_V, HEMMA, 2.3, 0.2, 0.5, 130., 1.); let (f, mut p) = g.3; p.bas.gang = 0.; (g.0, armar_ut(min((f, p), "jatteglad", 1.), 46., 1.), None) }
                    else { (HEMMA, armar_ut(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), 46., 1.), None) },
            "2x" => {
                let gung = stund(s, 0.2, RAMLAR + 0.2, 0.4); let fas = 0.8 * (s - 0.2);
                let bl = lin(s, &[(RAMLAR, 0.), (RAMLAR + 0.3, 1.), (6.0, 1.), (6.25, 0.)]); let upp = stund(s, 6.25, 7.3, 0.25);
                let fp = star_fp(-0.35 * upp, [-11. * upp, 12. * bl - 8. * upp], t);
                let fp = min(min(min(fp, "mallig", stund(s, -1., RAMLAR, 0.15)), "overraskad", stund(s, RAMLAR + 0.05, 6.2, 0.12)), "jatteglad", e(s, 6.9, 7.1));
                let (f, mut p) = armar_ut(fp, 46. + 4. * sv(fas, 1.), 1. - e(s, RAMLAR + 0.9, RAMLAR + 1.3));
                p.bas.x -= 4. * sv(fas, 1.) * gung; p.bas.luta -= 1.8 * sv(fas, 1.) * gung; p.bas.upp -= 0.4 * bl;
                p.bas.lyft -= 24. * puls(s, RAMLAR + 0.38, RAMLAR + 0.8); fniss(&mut p, s, stund(s, 7.1, 8.3, 0.2));
                p.bas.lyft -= 4. * 120. * lin(s, &[(7.25, 0.), (7.75, 1.)]) * (1. - lin(s, &[(7.25, 0.), (7.75, 1.)]));
                if s < 7.45 { return Some(Some((HEMMA, (f, p), None))); }
                let har = s >= 7.95; let (f, mut p) = haller((f, p), 50. - 7. * puls(s, 7.95, 8.25), e(s, 7.45, 7.8), v); if !har { p.bas.hall[0] = 0.; }
                (HEMMA, (f, p), har.then_some(&SIMRING))
            }
            // vattenkannan skvalpar för varje steg
            "3c" => if s < 2.3 { let g = gang(s, UTE_V, HEMMA, 2.3, 0.2, 0.5, 130., 1.); let (f, mut p) = g.3; p.bas.gang = 0.; (g.0, haller(min((f, p), "jatteglad", 1.), 48., 1., v + 6. * sv(s, 2.)), Some(&KANNA)) }
                    else { (HEMMA, haller(min(star_fp(-0.15, [-8., -5.], t), "jatteglad", 1.), 48., 1., v + 6. * sv(s, 2.) * (1. - e(s, 2.3, 2.9))), Some(&KANNA)) },
            // en droppe på nosen, glasögonen ner, och så duschar älgen
            "3x" => {
                let [a, b] = STRIL;
                let nos = stund(s, 0.45, 1.2, 0.12);
                let fp = min(min(min(star_fp(0., [0., 11. * nos], t), "forvanad", nos), "jatteglad", stund(s, a + 0.5, b, 0.2)), "overraskad", stund(s, b + 0.1, SKAK, 0.15));
                let fp = min(fp, "jatteglad", e(s, SKAK + 1.2, SKAK + 1.5));
                let [u0, u1, _, n1] = UPP_NER; let har = s < u0 || s >= n1;
                let (f, mut p) = haller(fp, 50. - 9. * puls(s, u0 - 0.35, u0 + 0.1) - 7. * puls(s, n1, n1 + 0.3) + 14. * stund(s, u0, n1, 0.25), 1., v); if !har { p.bas.hall[0] = 0.; }
                p.bas.strack -= 0.03 * stund(s, a + 0.1, b, 0.3) + 0.04 * puls(s, u1 - 0.03, u1 + 0.3);
                let (f, mut p) = bas((f, p), |f, p| R.skaka_huvud(f, p, s - SKAK, 1.2, 4.)); let k = stund(s, SKAK, SKAK + 1.2, 0.25);
                p.bas.luta += 3. * sv(s, 3.3) * k; p.bas.x += 8. * sv(s, 3.3) * k;
                (HEMMA, (f, p), har.then_some(&KANNA))
            }
            // vattenkannan får stanna hemma: älgen ser på den, bär ut den, kommer tillbaka, skjuter upp glasögonen och rycker på sig
            "3g" => {
                if s < 1.5 { (HEMMA, haller(min(star_fp(-0.2, [-10., -4.], t), "ledsen", stund(s, 0.2, 9., 0.2)), 50., 1., v), Some(&KANNA)) }
                else if s < 3.7 { let g = gang(s - 1.5, HEMMA, UTE_H + 60., 2.2, 0.4, 0., 130., 1.); let (f, mut p) = g.3; p.bas.gang = 0.; (g.0, haller((f, p), 48., 1., v + 5. * sv(s, 2.)), Some(&KANNA)) }
                else if s < 4.2 { return Some(None); }
                else if s < 5.7 { let (x, fp) = springer(s - 4.2, UTE_H, HEMMA, 1.5, 0.5, None, t); (x, fp, None) }
                else { let (f, mut p) = min(star_fp(0., [0., 0.], t), "jatteglad", e(s, 6.4, 6.6)); p.bas.strack += 0.045 * puls(s, 5.9, 6.4) - 0.03 * puls(s, 6.35, 6.7);
                    (HEMMA, bas(bas((f, p), |f, p| R.satt(f, p, 0, 8., puls(s, 5.8, 6.5))), |f, p| R.satt(f, p, 1, 8., puls(s, 5.8, 6.5))), None) }
            }
            // sandalerna på händerna: klipp, klapp
            "4c" => if s < 2.6 { let g = gang(s, UTE_V, HEMMA, 2.6, 0.2, 0.5, 130., 1.); let (f, mut p) = g.3; p.bas.gang = 0.; (g.0, handerna_fram(min((f, p), "jatteglad", 1.), klappar(m, t)), None) }
                    else { (HEMMA, handerna_fram(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), klappar(m, t)), None) },
            "4x" => {
                // nickar stolt åt frågan. Sedan: händerna, fötterna, händerna
                let ner = lin(s, &[(5.9, 0.), (6.15, 1.), (6.7, 1.), (6.95, 2.), (7.5, 2.), (7.7, 1.), (8.0, 1.), (8.2, 0.)]);
                let fp = star_fp(0., [0., 9. * ner], t);
                let fp = min(min(min(fp, "mallig", stund(s, -1., 4.6, 0.15)), "overraskad", stund(s, 5.9, 7.8, 0.15)), "jatteglad", e(s, 7.9, 8.1));
                let slar: Vec<f64> = (0..2).map(|i| klapp(m).into_iter().enumerate().filter(|(k, _)| k % 2 == i).map(|(_, a)| puls(t - a, -0.16, 0.24)).sum()).collect();
                let fp = bas(bas(fp, |f, p| R.satt(f, p, 0, 50. + 16. * slar[0], 1.)), |f, p| R.satt(f, p, 1, 50. + 16. * slar[1], 1.));
                let (f, mut p) = bas(fp, |f, p| R.nicka(f, p, s - 2.3, 1.3, 2.));
                let fot = stund(s, 6.05, 6.9, 0.2); p.bas.ben_y[0] -= 34. * fot; p.bas.ben[0] += 9. * fot * sv(s, 2.); p.bas.luta += 4. * fot;
                p.bas.upp -= 0.22 * ner; p.bas.boj += 0.; fniss(&mut p, s, stund(s, 8.0, 9.2, 0.2));
                (HEMMA, (f, p), None)
            }
            // smörgåsen: långsamt in med runda kinder och ena handen bakom ryggen
            "5c" => { let (x, (f, mut p)) = if s < 3.0 { let g = gang(s, UTE_V, HEMMA, 3.0, 0.2, 0.5, 112., 0.8); (g.0, g.3) } else { (HEMMA, star_fp(0., [0., 0.], t)) };
                p.bas.gang = 0.; (x, bakom_ryggen(tuggar((f, p), t), 1.), None) }
            // skakar på huvudet, en blick rakt in i kameran, gulp, och så kommer smörgåsen fram
            "5x" => {
                let sida = lin(s, &[(0., 0.), (0.3, -1.), (1.5, -1.), (1.7, 0.)]);
                let fp = star_fp(0.3 * sida, [11. * sida, -5. * sida.abs()], t);
                let fp = if s < GULP { tuggar(fp, if s < 3.4 { t } else { 0. }) } else { fp };
                let fp = min(fp, "overraskad", stund(s, GULP + 0.05, GULP + 0.8, 0.12));
                let fram = e(s, 5.3, 5.6);
                let fp = min(fp, "mallig", stund(s, 5.3, 6.6, 0.15));
                let (f, mut p) = if s < 5.45 { bakom_ryggen(fp, 1.) } else { haller(min(fp, "jatteglad", e(s, 6.8, 7.0)), 30. + 20. * fram, 1., v) };
                let (f, mut p2) = bas((f, { p.bas.strack += 0.05 * puls(s, GULP - 0.35, GULP) - 0.06 * puls(s, GULP, GULP + 0.4); p }), |f, p| R.skaka_huvud(f, p, s - 1.9, 1.5, 2.));
                fniss(&mut p2, s, stund(s, 6.9, 8.2, 0.2));
                (HEMMA, (f, p2), (s >= 5.45).then_some(&SMORGAS))
            }
            // sanden rinner ur väskan: ser på högen, på väskan, och fnissar
            "f2" => { let s = s - 0.8; let k = e(s, 2.6, 2.9) * (1. - e(s, 5.0, 5.3)); let upp = stund(s, 3.7, 4.4, 0.2);
                let (f, mut p) = min(min(star_fp(-0.5 * (1. - e(s, 5.0, 5.3)), [-13. * (1. - e(s, 5.0, 5.3)), 4. * (1. - e(s, 5.0, 5.3)) + 7. * k * (1. - upp) - 6. * upp], t), "overraskad", stund(s, 2.6, 4.7, 0.15)), "jatteglad", stund(s, 1.9, 2.5, 0.15) + e(s, 4.8, 5.0));
                fniss(&mut p, s, stund(s, 5.0, 6.4, 0.2)); (HEMMA, (f, p), None) }
            // stranden: spaden hoppar upp i handen
            "g1" if s >= 4.4 => { let k = e(s, 4.5, 5.0); let har = s >= 5.7;
                let fp = min(star_fp(-0.35 * (1. - e(s, 5.8, 6.1)), [-12. * (1. - e(s, 5.8, 6.1)), -7. * puls(s, 4.7, 5.8)], t), "jatteglad", 1.);
                let (f, mut p) = haller(fp, 50. - 7. * puls(s, 5.7, 6.0), k, m.f.ting[0].v); if !har { p.bas.hall[0] = 0.; }
                (AX, (f, p), har.then_some(&SPADE)) }
            // gräver ett torn, det rinner isär, ett till, och det rinner också isär
            "g2" => {
                let tl = taget(s);
                let (f, p) = graver(tl, t);
                let star = star_fp(0.4, [12., 6.], t);
                let vilar = stund(s, 2.95, 4.35, 0.1).max(e(s, 6.85, 7.0));      // ansiktet efter tagen: ser på tornet
                let f = if vilar > 0. { bl((f.clone(), p0()), star.clone(), vilar).0 } else { f };
                let fp = min(min((f, p), "overraskad", stund(s, 3.0, 4.3, 0.12) + stund(s, 7.0, 8.3, 0.12)), "ledsen", e(s, 8.4, 8.7));
                (AX, fp, Some(&SPADE))
            }
            // kritan ritar: älgen står med händerna på spadens handtag och ser på
            "g3" | "g4" => { let (_, (f, q), _) = m.steget(t, m.slag_vid(t).0, s)?; let (_, mut p) = graver(4.39, t); p.bas.rikt = q.bas.rikt;
                p.bas.lyft -= if id == "g4" { 46. * puls(s, 0.9, 1.3) + 34. * puls(s, 1.4, 1.75) } else { 0. };
                (AX, if id == "g3" { min((f, p), "ledsen", 1. - e(s, 0.4, 0.6)) } else { (f, p) }, Some(&SPADE)) }
            // spaden i sanden, och ögonen följer ringen
            "g5" => { let titt = lin(s, &[(0., 0.), (0.2, -1.), (1.6, -1.), (1.9, -0.8), (2.9, 1.), (9., 1.)]);
                let (f, mut p) = min(star_fp(0.4 * titt, [12. * titt, mix(5., -5., stund(s, 1.8, 2.8, 0.2))], t), "jatteglad", 1.);
                p.bas.strack -= 0.04 * puls(s, 0.55, 0.95); (AX, (f, p), None) }
            // hoppar i sandalerna, klipp, klapp, och smörgåsen landar i handen
            "g6" => { let hopp = kl(0., 1., (s - HOPP_I) / 0.5); let blick = stund(s, 0.3, 3.4, 0.2);
                let titt = lin(s, &[(0., 1.), (0.3, -1.), (1.0, -0.2), (1.8, 0.), (3.4, 0.), (3.6, -1.), (4.7, -1.), (4.9, 0.)]);
                let fp = min(star_fp(0.35 * titt, [12. * titt, 9. * blick - 8. * puls(s, 3.7, 4.6)], t), "jatteglad", 1.);
                let (f, mut p) = haller(fp, 50. - 7. * puls(s, 4.6, 4.9), e(s, 3.6, 4.0), m.f.ting[4].v);
                let har = s >= 4.6; if !har { p.bas.hall[0] = 0.; }
                p.golv = vec![-FRAMAT / ES * e(hopp, 0., 1.), -FRAMAT / ES * e(hopp, 0., 1.), 1.];
                p.bas.lyft -= 4. * 105. * hopp * (1. - hopp); p.bas.strack -= 0.06 * puls(s, HOPP_I - 0.3, HOPP_I + 0.05) + 0.05 * puls(s, HOPP_I + 0.48, HOPP_I + 0.8);
                // trampar: klipp, klapp
                p.bas.ben_y = [p.bas.ben_y[0] - TRAMP[0] * puls(s, HOPP_I + 0.95, HOPP_I + 1.2), p.bas.ben_y[1] - TRAMP[1] * puls(s, HOPP_I + 1.25, HOPP_I + 1.5)];
                (AX, (f, p), har.then_some(&SMORGAS)) }
            "g7" => (RX, fram_haller(min(sitter(t), "jatteglad", stund(s, 0.3, 2.4, 0.2)), MAGE, 0., true), Some(&SMORGAS)),
            // en tugga till, runda kinder, gulp, och glasögonen ner
            "g8" => { let upp = e(s, 0.5, TUGGA - 0.2) * (1. - e(s, TUGGA + 0.35, TUGGA + 0.9));
                let gap = stund(s, TUGGA - 0.55, TUGGA + 0.05, 0.15);
                let fp = gasp_fp(sitter(t), [0.75 * gap, 0.]);
                let fp = if s > TUGGA && s < GULP_2 { tuggar(fp, t) } else { fp };
                let (f, mut p) = min(min(fp, "overraskad", stund(s, GULP_2 + 0.05, GULP_2 + 0.6, 0.12)), "jatteglad", e(s, GULP_2 + 0.7, GULP_2 + 0.9));
                p.bas.strack += 0.04 * puls(s, GULP_2 - 0.3, GULP_2) - 0.05 * puls(s, GULP_2, GULP_2 + 0.4);
                (RX, fram_haller((f, p), MAGE, upp, true), Some(if s < TUGGA { &SMORGAS } else { &SMORGAS_2 })) }
            "h2" => (RX, fram_haller(vinka(min(sitter(t), "jatteglad", stund(s, 0.3, 2.6, 0.3)), s - 0.5, stund(s, 0.5, 5.9, 0.4)), MAGE, 0., false), Some(&SMORGAS_2)),
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
}
const HOPP_I: f64 = 2.1;                  // s in i g6 då älgen hoppar i sandalerna
const FRAMAT: f64 = 42.;                  // och så långt fram mot oss den landar
const TRAMP: [f64; 2] = [26., 26.];
/// båda armarna ut åt sidorna, ovanför ringen
fn armar_ut(fp: Fp, h: f64, k: f64) -> Fp { bas(bas(fp, |f, p| R.satt(f, p, 0, h, k)), |f, p| R.satt(f, p, 1, h, k)) }
/// vänster arm göms bakom kroppen
fn bakom_ryggen((f, mut p): Fp, k: f64) -> Fp { p.bas.armar[0] = mix(p.bas.armar[0], 53. - f.armar[0], k); (f, p) }
/// tuggar med munnen stängd: kroppen gungar lite i takt
fn tuggar((mut f, mut p): Fp, t: f64) -> Fp { let k = sv(t, 1.6).abs(); f.streck = 1.; f.le = 0.35; f.le_bred = 0.6; p.bas.strack -= 0.012 * k; p.bas.bred += 0.008 * k; (f, p) }

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-till-stranden", "04-kritan-ritar-en-bokstav", "05-bokstaven-ess", "06-bara-saker-pa-ess-far", "07-vad-letar-algen-efter", "08-namen-sa-mycket-sand", "09-en-spade", "10-borjar-spade-pa-ess", "11-ja-spade-borjar-pa-ess", "12-spaden-ligger-i-vaskan", "13-vad-hamtar-algen-nu", "14-titta-den-gungar-runt-magen", "15-hoppsan-dar-ramlade-den", "16-en-simring", "17-borjar-simring-pa-ess", "18-ja-simring-borjar-ocksa-pa", "19-simringen-ligger-i-vaskan", "20-vad-ar-det-som-rinner", "21-oj-algen-duschar", "22-en-vattenkanna", "23-borjar-vattenkanna-pa-ess", "24-nej-vattenkanna-borjar-pa-ve", "25-vattenkannan-far-stanna-hemma", "26-vad-fattas-har", "27-vad-ar-det-som-klapprar", "28-sandaler-pa-handerna", "29-de-ska-ju-sitta-pa", "30-sandaler-borjar-pa-ess", "31-sandalerna-ligger-i-vaskan", "32-och-vad-fattas-har", "33-vem-ar-det-som-smaskar", "34-har-algen-atit-nagot", "35-en-tugga-ar-borta", "36-en-smorgas", "37-smorgas-borjar-pa-ess", "38-smorgasen-ligger-i-vaskan", "39-vad-ligger-i-vaskan", "40-spade", "41-simring", "42-sandaler", "43-smorgas", "44-alla-borjar-pa-ess", "45-vaskan-ar-full", "46-nu-gar-algen-till-stranden", "47-framme", "48-varfor-gar-tornet-sonder", "49-sanden-ar-for-torr", "50-vattenkannan-ar-ju-hemma", "51-kritan-ritar-nagot-pa-ess", "52-hmm", "53-vad-blir-det", "54-ett-sandslott", "55-sandslott-borjar-pa-ess", "56-tack-kritan", "40-spade", "41-simring", "42-sandaler", "57-och-en-smorgas", "58-en-tugga-till", "59-bokstaven-ess", "40-spade", "41-simring", "42-sandaler", "43-smorgas", "60-sandslott", "44-alla-borjar-pa-ess", "61-hej-da-algen", "62-hej-da-ess"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("a1", 4.8, "alg-hej/alg-hej-1", 0.62), ("a1", 7.95, "alg-hihi/alg-hihi-3", 1.76), ("1a", 0.3, "alg-aha/alg-aha-1", 0.77), ("2i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("3a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("3g", 2.7, "alg-hmpf/alg-hmpf-1", 0.62), ("4i", 0.5, "alg-hihi/alg-hihi-2", 1.01), ("f2", 3.3, "alg-suck/alg-suck-1", 0.87), ("h2", 1.55, "alg-hej/alg-hej-1", 0.62)];

impl Bokstav for S {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-s", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }

    /// skämten, och ögonbrynen gömda när glasögonen är för ögonen
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let nere = glas(m, t) >= 0.5;
        Some(self.skamt(m, t, id, s).unwrap_or_else(|| m.steget(t, m.slag_vid(t).0, s)).map(|(x, (mut f, p), sak)| {
            if nere { f.bryn = 0.; f.lock = f.lock.map(|l| if l < 0.6 { 0. } else { l }); }
            else { for i in 0..2 { f.bryn_y[i] = f.bryn_y[i].max(6. + 30. * (f.ogon_s[1] - 1.) - 0.5 * f.titt[1]); } }
            (x, (f, p), sak) }))
    }
    fn small(&self, m: &M) -> Vec<f64> { vec![m.t0("1b") + 1.15, m.t0("1b") + 2.55, m.t0("2x") + RAMLAR + 0.4] }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        let takt = |v: f64| Min { vick: v * klapp(m).into_iter().enumerate().map(|(i, a)| if i % 2 == 0 { 1. } else { -1. } * puls(t - a, -0.1, 0.3)).sum::<f64>(), ..Min::default() };
        match id {
            "a1" => Min { blick: Some(kl(-1., 1., mix(1., 0.95, e(s, 0., 2.6)))), ..Min::default() },
            "2b" => Min { blick: Some(-0.5), hopp: 9. * PUFF.iter().map(|a| puls(s, *a, a + 0.4)).sum::<f64>(), ..Min::default() },
            "3b" => Min { blick: Some(0.9), ..Min::default() },
            // vattnet stänker på bokstaven: den blinkar och ruskar på sig
            "3x" if s > BLOTT => Min { blundar: s < BLOTT + 0.45, vick: 12. * sv(s - BLOTT, 3.) * stund(s, BLOTT + 0.6, BLOTT + 1.7, 0.2), ..Min::default() },
            "4b" => Min { blick: Some(-0.6), ..takt(7.) },
            "4c" | "4x" => takt(6.),
            "5b" => Min { blick: Some(mix(0., 0.9, e(s, 0.8, 1.1))), ..Min::default() },
            "g5" | "g6" | "g7" | "g8" | "h2" => Min { blick: Some(0.6), ..Min::default() },
            _ => Min::default(),
        }
    }
    /// dropparna på märket: de rinner ner och torkar
    fn pa_market<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let s = t - m.t0("3x") - BLOTT; if !(0. ..2.4).contains(&s) { return Svgr::empty(); }
        let d: Vec<Svgr<'a>> = [[-52., -34., 13.], [46., -52., 11.], [58., 18., 14.], [-30., 52., 10.]].iter().enumerate().map(|(i, [x, y, r])| droppe(*x, y + 16. * e(s, 0.2, 1.3), r * (1. + 0.4 * puls(s, 0., 0.25)), 1. - e(s, 1.1 + 0.1 * i as f64, 1.6 + 0.1 * i as f64))).collect();
        svgr!(<g>{d}</g>)
    }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id {
            "4x" => Some([HEMMA, 610., 1.32]),
            "5x" => Some([HEMMA - 60., 480., 1.45]),
            "g7" => Some([RX + 60., 610., 1.12]),
            "g2" => Some([900., 560., 1.12]),
            "g8" => Some([RX, 545., 1.45]),
            _ => None,
        }
    }
    /// spaden snurrar lite, ringen trillar på högkant, sandalerna fladdrar
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] { let k = (PI * u).sin(); match i { 1 => [0., -30. * k, 40. * u * k], 2 => [0., -40. * k, -100. * k], 4 => [0., -20. * k, 24. * (4. * PI * u).sin() * k], _ => [0.; 3] } }
    /// spaden står på bladet ett ögonblick och välter ner på sin plats, ringen vinglar, sandalerna klipp-klappar, smörgåsen gungar till
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        let ut = |hz: f64, tid: f64| if s > 0. { sv(s, hz) * (1. - kl(0., 1., s / tid)) } else { 0. };
        match i { 1 => { let k = 1. - e(s, 0.35, 0.8); [26. * k, -12. * k, 16. * k + 4. * (if s > 0.8 { sv(s - 0.8, 2.) * (1. - kl(0., 1., (s - 0.8) / 0.6)) } else { 0. })] }
            2 => [0., -8. * ut(2.2, 1.2).abs(), 11. * ut(1.7, 1.3)],
            4 => { let (a, b) = (puls(s, 0.1, 0.42), puls(s, 0.42, 0.78)); [0., -9. * (a + b), 9. * a - 9. * b] }
            5 => [0., 0., 6. * ut(1.5, 0.9)], _ => [0.; 3] }
    }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { (i == 4).then_some(("klipp-klapp-2", 0.5)) }
    /// framme öppnas locket strax före spaden
    fn lock(&self, m: &M, t: f64) -> f64 { if m.ute(t) { e(t, m.t0("g1") + 4.1, m.t0("g1") + 4.6) } else { m.lock(t) } }

    fn over<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (h1, h2) = (m.t0("h1"), m.t0("h2")); let a = t - h1 - 5.8;
        if a < 0. || t > h2 + ARK_UPP { return Svgr::empty(); }
        let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let b = 290. * 448. / 480.;
        let y = 690. + 3. * (2. * PI * 0.4 * t + 3.).sin() - 1200. * e(t, h2, h2 + ARK_UPP);
        svgr!(<g>{bild(ctx, "smorgas-lapp.png", [448., 480.], 1530., y, b, 0., [sk, sk], 1.)}{bild(ctx, "smorgas-2.png", [448., 480.], 1530., y, b, 0., [sk, sk], 1.)}</g>)
    }

    /// glasögonen glider mellan pannan och ögonen, och kinderna är runda när älgen tuggar
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (k, c) = (glas(m, t), kinder(m, t));
        let nere = ctx.get_image("glas-nere.png").map(|im| svgr!(<image href={im.href()} x="275.5" y="295" width="468.5" height="131.5" />));
        let kind = |i: f64| svgr!(<g transform={format!("translate({:.2} {:.2}) scale({:.3} {c:.3})", 510. + i * (188. + 5. * sv(t, 1.6) * i), 478. + 3. * sv(t, 1.6), c * i)}>
            <path d="M52 -48 C70 -34 78 -16 78 4 C78 24 68 42 52 54" fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="butt" /><path d="M-60 -56 C-30 -66 -20 -66 -6 -66 C46 -66 78 -34 78 4 C78 44 42 70 -10 68 C-40 66 -60 50 -70 30Z" fill="#96542F" />
            <path d="M-6 -66 C46 -66 78 -34 78 4 C78 44 42 70 -10 68 C-34 66 -50 58 -60 46" fill="none" stroke="#7A3F24" stroke-width="6" stroke-linecap="round" /></g>);
        svgr!(<g>
            {(k < 0.55).then(|| svgr!(<g transform={format!("translate(0 {:.1})", 98. * k)}>{plagg}</g>))}
            {(k >= 0.55).then(|| svgr!(<g transform={format!("translate(0 {:.1})", -98. * (1. - k))}>{nere}</g>))}
            {(c > 0.02).then(|| svgr!(<g>{kind(-1.)}{kind(1.)}</g>))}</g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        // sandhögen: två svep sand in från höger, och högen växer. Den står kvar tills vi har sett väskan uppifrån
        let b = t - m.t0("1b");
        if b > 0. && t < m.t0("1h") {
            let k = 0.5 * e(b, 1.05, 1.7) + 0.5 * e(b, 2.45, 3.1);
            let [x, w, h] = HOG;
            if id == "1x" || id == "1c" { l.fram.push(svgr!(<rect x={x - 0.47 * w} y={MARK + 14.} width={0.94 * w} height="600" fill={m.f.golv} />)); }      // golvet framför älgen, som är nere i hålet
            if k > 0. { l.fram.push(m.skugga(x, MARK + 30., 0.52 * w * (0.4 + 0.6 * k), 20., 0.12)); l.fram.push(hog(x, MARK + 24., w * (0.45 + 0.55 * k), h * k)); }
            for a in [0.35, 1.75] { l.fram.push(sandstrale(b - a, 1.3, [2060., 640.], [x - 20., MARK - 60.], 190., 420., 44)); }
        }
        if id == "1x" { if let Some((x, fp, _)) = m.algen(t) {
            // sanden på nosen, som fnyses bort
            if s < 3.85 { l.mellan.push(Svgr::empty()); l.fram.insert(0, sand_pa_nosen(x, &fp, 1.)); }
            let u = (s - 3.8) / 0.7; if (0. ..1.).contains(&u) { for i in 0..12 { let (v, r) = (PI * (0.15 + 0.7 * slump(i, 1)), 60. + 150. * slump(i, 2)); l.fram.push(svgr!(<circle cx={x + v.cos() * r * u * 1.6} cy={505. + v.sin() * r * u * 0.5 + 60. * u * u} r={7. * (1. - 0.5 * u)} fill="#E3C288" opacity={1. - u * u} />)); } } } }
        // simringen runt magen: baksidan bakom älgen, framsidan framför
        if id == "2c" || id == "2x" { if let Some((x, (f, p), _)) = m.algen(t) {
            let faller = if id == "2x" { kl(0., 1., (s - RAMLAR) / 0.4) } else { 0. };
            let gung = if id == "2x" { stund(s, 0.2, RAMLAR + 0.2, 0.4) } else { 0. }; let fas = 0.8 * (s - 0.2);
            let studs = if id == "2x" { 26. * puls(s, RAMLAR + 0.4, RAMLAR + 0.66) } else { 0. };
            let y = mix(RING_Y + p.bas.lyft * ES * 0.8, RING_G, faller * faller) - studs + 8. * (2. * PI * fas).cos() * gung;
            // ringen följer med när kroppen lutar sig, tills den ramlar
            let lut = (f.luta + p.bas.luta + 2. * p.bas.rikt) * (1. - faller); let kropp = p.bas.x * ES * (1. - faller) + (MARK - RING_Y) * lut.to_radians().tan();
            let (rx, v, sy) = (x + kropp + 21. * sv(fas, 1.) * gung, 0.6 * lut + 6.5 * (2. * PI * fas + 0.7).sin() * gung + 2. * sv(s, 3.) * puls(s, RAMLAR + 0.4, RAMLAR + 1.1), 1. - 0.12 * puls(s, RAMLAR + 0.36, RAMLAR + 0.6));
            if faller > 0.5 && s < 7.4 { l.mellan.push(m.skugga(rx, RING_G + 16., 0.5 * RING_B, 0.239 * RING_B, 0.10 * faller)); }
            let u = if id == "2x" { kl(0., 1., (s - 7.4) / 0.55) } else { 0. };
            if u <= 0. { l.mellan.push(ring(ctx, false, rx, y, v, sy)); l.fram.push(ring(ctx, true, rx, y, v, sy)); }
            else if u < 1. { let tg = &m.f.ting[1]; let k = mjukt(u); l.fram.push(ring_hel(ctx, k, mix(rx, tg.hand[0], (0.5 * PI * u).sin()), mix(y, tg.hand[1], k) - 4. * 40. * u * (1. - u), mix(RING_B, tg.tal.w * tg.tal.skala * ES, k), tg.v * k)); }
        } }
        // vattnet: droppen på nosen, strålarna, dropparna efteråt och när älgen skakar av sig
        if id == "3c" { for (i, a) in [0.7, 1.25, 1.8].iter().enumerate() { let u = (s - a) / 0.5; if (0. ..1.).contains(&u) { let x = m.algen(t).map_or(0., |a| a.0) - 205. + 40. * i as f64; l.fram.push(droppe(x, 560. + (MARK - 560.) * u * u, 11., 1.)); } } }
        if id == "3x" {
            let [u0, u1, n0, n1] = UPP_NER; let [hx, hy, hv] = PA_HORNET;
            if s >= u0 && s < n1 { let tg = &m.f.ting[2]; let (u, n) = (kl(0., 1., (s - u0) / (u1 - u0)), kl(0., 1., (s - n0) / (n1 - n0)));
                let k = u * (1. - n); let b = 4. * 70. * (u * (1. - u) + n * (1. - n));
                l.fram.push(sakbild(ctx, tg, mix(tg.hand[0], hx, k), mix(tg.hand[1], hy, k) - b, tg.tal.w * tg.tal.skala * ES, mix(tg.v, hv, k) + 4. * sv(s, 1.4) * stund(s, u1, n0, 0.2), [1., 1.])); }
            l.fram.push(self.vattnet(m, t, s));
        }
        if id == "4c" || id == "4x" { if let Some((x, fp, _)) = m.algen(t) { l.fram.push(sandaler_pa_handerna(ctx, x, &fp)); } }
        // en rännil sand ur springan, och en liten hög på golvet
        let f = t - m.t0("f2") - 0.8;
        if f > 2.2 { const X: f64 = 742.; let k = e(f, 2.5, 4.2); let rinner = e(f, 2.2, 2.4) * (1. - e(f, 3.9, 4.2));
            l.mellan.push(m.skugga(X, MARK + 12., 78. * k, 9., 0.12 * k)); l.mellan.push(hog(X, MARK + 10., 60. + 110. * k, 46. * k));
            if rinner > 0. { let (y0, y1) = (V_MARK - (V_FOT - SKARV) * VS, MARK - 34. * k); let ner = mix(y0, y1, e(f, 2.2, 2.5));
                let korn: Vec<Svgr<'a>> = (0..34).filter_map(|i| { let u = (f * 1.5 + slump(i, 3)).rem_euclid(1.); let y = y0 + (y1 - y0) * u.powf(1.4); if y > ner { return None; }
                    Some(svgr!(<circle cx={X + (3. + 7. * u) * (2. * slump(i, 1) - 1.)} cy={y} r={3.5 + 2.5 * slump(i, 2)} fill={["#E9CD96", "#D9B677", "#F3DFB4"][i % 3]} />)) }).collect();
                l.mellan.push(svgr!(<g opacity={rinner}><path d={format!("M{X} {y0} L{X} {ner}")} stroke="#E3C288" stroke-width="7" stroke-linecap="round" />{korn}</g>)); } }
        l
    }

    /// stranden: slät himmel, en smal blå rand hav långt bort, och ljus sand
    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let dt = t - m.t0("g1");
        let nara = m.slag_vid(t).0.id == "g8";
        let vagor: Vec<Svgr<'a>> = (0..16).map(|i| { let i = i as f64; let x = -520. + 190. * i + 14. * sv(t + 0.7 * i, 0.12); let y = GOLVKANT - 40. + 13. * (i % 3.);
            svgr!(<path d={format!("M{x:.1} {y} q17 -7 34 0 t34 0")} fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.65" />) }).collect();
        svgr!(<g>
            <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BFE2F5" /><stop offset="100%" stop-color="#EAF6FB" /></linearGradient>
            <rect x="-2000" y="-2000" width="6000" height="1801" fill="#BFE2F5" /><rect x="-2000" y="-200" width="6000" height={GOLVKANT + 200.} fill="url(#himmel)" />
            {(!nara).then(|| svgr!(<g>{bild(ctx, "moln-liten.png", [300., 174.], 1130. + dt, 60. + 5. * sv(t, 0.06), 280., 0., [1., 1.], 0.95)}{bild(ctx, "moln-mellan.png", [420., 239.], 1900. + 1.3 * dt, 30. + 4. * sv(t + 3., 0.05), 380., 0., [1., 1.], 0.95)}</g>))}
            <rect x="-2000" y={GOLVKANT - 56.} width="6000" height="60" fill="#79BEE0" />{vagor}
            <rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill="#F3E2BF" /><path d={format!("M-2000 {GOLVKANT} H4000")} stroke="#E2CA98" stroke-width="7" stroke-linecap="round" />
            {(0..26).map(|i| svgr!(<ellipse cx={-180. + 2280. * slump(i, 1)} cy={GOLVKANT + 26. + 270. * slump(i, 2)} rx={7. + 7. * slump(i, 3)} ry="4" fill="#E6CF9F" />)).collect::<Vec<_>>()}
        </g>)
    }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        let vx = m.vaskan_x(t);
        // något hoppar upp ur väskan i en båge: läget, eller None före och efter
        let bage = |a: f64, d: f64, mal: [f64; 2], hojd: f64| { let u = (t - a) / d; (0. ..1.).contains(&u).then(|| ([mix(vx, mal[0], u), mix(MARK - 105., mal[1], u) - 4. * hojd * u * (1. - u)], u)) };
        let hand = |i: usize| { let tg = &m.f.ting[i]; [AX + tg.hand[0] - HEMMA, tg.hand[1]] };
        let ibild = |tg: &Ting| tg.tal.w * tg.tal.skala * ES;
        // spaden till handen (g1)
        let tg = &m.f.ting[0];
        if let Some(([x, y], u)) = bage(m.t0("g1") + 4.8, 0.9, hand(0), 300.) { let b = sakbild(ctx, tg, x, y, ibild(tg), tg.v * u - 30. * (PI * u).sin(), [1., 1.]); if u < 0.22 { l.i_vaskan.push(b) } else { l.fram.push(b) } }
        // tornen (g2)
        if id == "g2" {
            for (a, isar) in [(2.05, 3.4), (6.0, 7.3)] { l.bak.push(torn(e(s, a, a + 0.8), kl(0., 1., (s - isar) / 1.1))); l.fram.push(sandstrale(s - a + 0.25, 0.8, [AX + 200., MARK - 170.], [TORN, MARK - 40.], 120., 130., 26)); }
            l.bak.push(m.skugga(TORN, MARK + 2., 120., 9., 0.09 * (stund(s, 1.6, 4.1, 0.4) + stund(s, 5.4, 7.9, 0.4))));
        }
        // bladet står nere i sanden när älgen gräver och lutar sig på spaden
        if ["g2", "g3", "g4"].contains(&id) { let tl = if id == "g2" { taget(s) } else { 4.39 }; let k = e(tl, 0.7, 0.95) * (1. - e(tl, 1.75, 2.0)) + e(tl, 3.7, 4.0);
            l.fram.push(hog(AX - 6., MARK + 34., 190., 62. * k)); }
        // spaden i sanden (från g5): faller ur handen och står kvar med bladet nere i sanden
        let a = t - m.t0("g5") - 0.62;
        if a >= -0.62 { let b = ibild(tg); let h = b * 560. / 282.; let u = kl(0., 1., (a + 0.56) / 0.56); let slut = MARK + 34. - h / 2. + 62.;
            let v = 5. * sv(a, 3.) * (1. - kl(0., 1., (a - 0.1) / 0.6)) * u;
            let ner = MARK + 34.;      // sandens yta vid spaden
            l.fram.push(svgr!(<g>{m.skugga(SPADE_X, ner + 2., 62., 9., 0.13 * u)}<clipPath id="i-sanden"><rect x="-900" y="-900" width="4000" height={900. + ner} /></clipPath><g clip-path="url(#i-sanden)">{sakbild(ctx, tg, mix(AX - 6., SPADE_X, u), mix(MARK - 167., slut, u) - 4. * 110. * u * (1. - u), b, v - 14. * (PI * u).sin(), [1., 1.])}</g>
                <path d={format!("M{} {ner} q18 -20 40 -11 q22 -14 44 0 q20 -4 34 11Z", SPADE_X - 60.)} fill="#E9CD96" stroke="#D0AC70" stroke-width="4" stroke-linejoin="round" opacity={e(a, -0.04, 0.02)} /></g>)); }
        // simringen: ur väskan i en hög båge över älgen, och platt på sanden framför slottet
        let a = m.t0("g5") + 1.7;
        if let Some(([_, y], u)) = bage(a, 1.1, [RX, RY], 1250.) { let x = mix(vx, RX, e(u, 0.2, 0.62)); let k = mix(0.42, 1., e(u, 0.22, 0.6));
            let b = ring_hel(ctx, 1. - e(u, 0.45, 1.), x, y, RING_B * k, -14. * (PI * u).sin()); if u < 0.14 { l.i_vaskan.push(b) } else if u < 0.45 { l.fram.push(b) } else { l.mellan.push(b) } }      // ner bakom älgen, där den sedan ligger
        if t >= a + 1.1 { let i_ringen = ["g7", "g8", "h2"].contains(&id); let duns = puls(t, a + 1.1, a + 1.4);
            let (y, sy) = (RY, 1. - 0.12 * duns);
            l.mellan.push(m.skugga(RX, y + 14., 0.5 * RING_B + 8., 0.239 * RING_B * sy + 6., 0.12));
            l.mellan.push(ring(ctx, false, RX, y, 0., sy)); if i_ringen { l.fram.push(ring(ctx, true, RX, y, 0., sy)) } else { l.mellan.push(ring(ctx, true, RX, y, 0., sy)) } }
        // sandalerna: en i taget framför älgen, som hoppar i dem
        let g6 = m.t0("g6"); let i_sandalerna = t >= g6 + HOPP_I + 0.5;
        if t >= g6 && ["g6"].contains(&id) {
            let tramp = [TRAMP[0] * ES * puls(s, HOPP_I + 0.95, HOPP_I + 1.2), TRAMP[1] * ES * puls(s, HOPP_I + 1.25, HOPP_I + 1.5)];
            for i in 0..2 { let mal = [AX + (FOT[i] - 512.) * ES, MARK + FRAMAT - 6.]; let a = g6 + 0.35 + 0.45 * i as f64;
                if let Some(([x, y], u)) = bage(a, 0.8, mal, 260.) { let b = sandal(ctx, i, false, [x, y], 200. * (1. - u), 0.7); if u < 0.2 { l.i_vaskan.push(b) } else { l.fram.push(b) } }
                if t >= a + 0.8 { let p = [mal[0], mal[1] - tramp[i]]; l.mellan.push(m.skugga(mal[0], MARK + FRAMAT + 40., 62., 9., 0.12)); l.mellan.push(sandal(ctx, i, false, p, 0., 0.7)); if i_sandalerna { l.fram.push(sandal(ctx, i, true, p, 0., 0.7)); } } }
            let tg = &m.f.ting[4]; let till = hand(4);
            if let Some(([x, y], u)) = bage(g6 + 3.7, 0.9, [till[0], till[1] + FRAMAT], 330.) { let b = sakbild(ctx, tg, x, y, ibild(tg), tg.v * u + 24. * (PI * u).sin(), [1., 1.]); if u < 0.22 { l.i_vaskan.push(b) } else { l.fram.push(b) } }
        }
        if ["g7", "g8", "h2"].contains(&id) { l.fram.push(fotterna(ctx, t)); }
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s;
        let kort = |fil: &str, t: f64, vol: f64, langd: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}"), "t": t, "vol": vol, "langd": langd, "fade": 0.12 });
        let snapp = |t: f64, vol: f64| kort("strumpa/strumpa-1.m4a", t - 0.16, vol, 0.45);
        // havet, långt bort
        let mut l = vec![matta("effekter/vagor/vagor-1.m4a", at("g1", 0.), m.langd, 0.5, 1.5, 2.0), matta("effekter/vagor/vagor-4.m4a", at("g1", 2.4), m.langd, 0.4, 1.5, 2.0)];
        // öppningen
        l.extend([kort("simma/simma-2.m4a", at("a1", 0.1), 0.7, 2.5), snapp(at("a1", 2.8), 1.0), kort("simma/simma-2.m4a", at("a1", 7.8), 0.5, 2.0)]);
        // sanden
        l.extend([fx("grav-1", at("1b", 0.05), 1.6), fx("swoosh-1", at("1b", 0.35), 0.3), fx("sand-1", at("1b", 1.1), 2.2), fx("grav-1", at("1b", 1.5), 1.6), fx("swoosh-1", at("1b", 1.75), 0.3), fx("sand-2", at("1b", 2.5), 2.4)]);
        l.extend([fx("sand-3", at("1x", 0.75), 1.6), fx("pop-2", at("1x", 1.0), 0.3), fx("ooh-2", at("1x", 2.1), 0.25), fx("fnys-sot-1", at("1x", 3.75), 0.7), fx("fniss-6", at("1x", 4.25), 0.5), fx("sand-4", at("1x", 4.9), 1.4), fx("pop-1", at("1x", 5.5), 0.6)]);
        // simringen
        l.extend(PUFF.iter().enumerate().map(|(i, s)| fx(["triceratops-puff-1", "triceratops-puff-2"][i % 2], at("2b", *s), 0.4 + 0.08 * i as f64)));
        l.extend([0.35, 1.6, 2.85].map(|s| fx("swoosh-1", at("2x", s), 0.14)));
        l.extend([fx("landa-mjuk-8", at("2x", RAMLAR + 0.4), 0.8), fx("puff-2", at("2x", RAMLAR + 0.42), 0.8), fx("fniss-5", at("2x", 7.0), 0.6)]);
        // vattnet
        l.push(kort("gissa-kran/gissa-kran-1.m4a", at("3b", 0.1), 0.9, 2.4)); l.push(kort("gissa-kran/gissa-kran-3.m4a", at("3b", 1.8), 0.7, 1.5));
        l.extend([fx("plask-4", at("3c", 0.7), 0.6), fx("plask-2", at("3c", 1.25), 0.3), fx("plask-4", at("3c", 1.8), 0.6), fx("droppar-1", at("3x", 0.45), 0.7), snapp(at("3x", 1.35), 1.0)]);
        l.extend([fx("swoosh-1", at("3x", UPP_NER[0]), 0.16), fx("hink-dunk-1", at("3x", UPP_NER[1]), 0.25), fx("pop-1", at("3x", UPP_NER[3]), 0.5)]);
        l.push(json!({ "fil": "assets/ljud/effekter/slang-spruta/slang-spruta-1.m4a", "t": at("3x", STRIL[0]), "vol": 0.16, "langd": STRIL[1] - STRIL[0] + 0.3, "fadeIn": 0.2, "fade": 0.5 }));
        l.extend([fx("droppar-1", at("3x", 4.95), 0.5), fx("droppar-1", at("3x", 5.35), 0.4), kort("skaka-vatten/skaka-vatten-1.m4a", at("3x", SKAK - 0.3), 0.45, 1.6), fx("plask-2", at("3x", BLOTT), 0.3), fx("fniss-7", at("3x", SKAK + 1.4), 0.5)]);
        l.extend([fx("plask-4", at("3g", 1.9), 0.5), fx("plask-4", at("3g", 2.7), 0.4), fx("duns-4", at("3g", 3.95), 0.4), snapp(at("3g", 6.1), 0.5)]);
        // klipp, klapp: långt borta först, sedan närmare
        l.extend(klapp(m).into_iter().enumerate().map(|(i, t)| { let s = t - m.t0("4b"); fx(["klipp-klapp-1", "klipp-klapp-2"][i % 2], t, if s < 2.5 { 0.14 } else if s < 3.8 { 0.24 } else { 0.42 }) }));
        l.extend([fx("mmm-1", at("4x", 2.4), 0.4), fx("fniss-8", at("4x", 8.0), 0.6), fx("klipp-klapp-1", m.landar(4) + 0.22, 0.5)]);
        // smörgåsen
        l.extend([fx("nom-2", at("5b", 0.7), 1.1), fx("nom-2", at("5b", 2.6), 1.1), kort("glugg/glugg-2.m4a", at("5x", GULP - 0.22), 1.6, 0.5), fx("pop-3", at("5x", 5.5), 0.6), fx("fniss-4", at("5x", 6.9), 0.6)]);
        // sanden ur väskan, stranden
        l.extend([fx("sand-3", at("f2", 3.05), 2.4), fx("ooh-1", at("f2", 3.6), 0.2), fx("fniss-6", at("f2", 5.8), 0.6), fx("lampa-klick-3", at("g1", 4.2), 0.7), fx("boing-1", at("g1", 4.8), 0.5), fx("pop-1", at("g1", 5.7), 0.6)]);
        for s in [0.75, 4.7] { l.extend([fx("grav-1", at("g2", s), 1.6), fx("sand-1", at("g2", s + 1.2), 1.4), fx("klapp-1", at("g2", s + 2.05), 0.4), fx("sand-4", at("g2", if s < 2. { 3.4 } else { 7.3 }), 2.6)]); }
        l.extend([fx("hink-dunk-1", at("g5", 0.76), 0.35), fx("sand-1", at("g5", 0.76), 1.6), fx("boing-2", at("g5", 1.7), 0.5), fx("landa-mjuk-8", at("g5", 2.8), 0.6), fx("puff-2", at("g5", 2.82), 0.6)]);
        l.extend([fx("boing-3", at("g6", 0.35), 0.4), fx("klipp-klapp-1", at("g6", 1.15), 0.5), fx("klipp-klapp-2", at("g6", 1.6), 0.5), fx("duns-4", at("g6", HOPP_I + 0.5), 0.5), fx("klipp-klapp-1", at("g6", HOPP_I + 1.2), 0.5), fx("klipp-klapp-2", at("g6", HOPP_I + 1.5), 0.5), fx("boing-4", at("g6", 3.7), 0.5), fx("pop-1", at("g6", 4.6), 0.6)]);
        l.extend([fx("bett-saftigt-2", at("g8", TUGGA), 0.6), fx("nom-2", at("g8", TUGGA + 0.8), 0.8), kort("glugg/glugg-2.m4a", at("g8", GULP_2 - 0.22), 1.6, 0.5), fx("mmm-3", at("g8", GULP_2 + 0.5), 0.5), snapp(at("g8", 5.05), 1.0)]);
        l
    }
}
const PUFF: [f64; 3] = [0.5, 1.4, 2.3];
/// fötterna i sandaler, utanför ringens kant, när älgen sitter i den
fn fotterna<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let ben: Vec<Svgr<'a>> = (0..2).map(|i| { let sida = if i == 0 { -1. } else { 1. }; let (x, y) = (RX + 118. * sida, RY + 74.); let v = -10. * sida + 3. * sv(t + 0.4 * i as f64, 0.35);
        let namn = ["ella-leg-l.png", "ella-leg-r.png"][i];
        svgr!(<g transform={format!("rotate({v:.2} {x} {})", y - 90.)}>{sandal(ctx, i, false, [x, y], 0., 0.86)}
            {ctx.get_image(namn).map(|im| svgr!(<g transform={format!("translate({x} {}) scale({ES}) translate({} -926)", y + 18., -FOT[i])}><clipPath id={format!("vad-{i}")}><rect x="300" y="838" width="420" height="120" /></clipPath><g clip-path={format!("url(#vad-{i})")}><image href={im.href()} width="1024" height="1024" /></g></g>))}
            {sandal(ctx, i, true, [x, y], 0., 0.86)}</g>) }).collect();
    svgr!(<g>{ben}</g>)
}
impl S {
    /// dropparna i 3x
    fn vattnet<'a>(&self, m: &M, t: f64, s: f64) -> Svgr<'a> {
        let mut d: Vec<Svgr<'a>> = vec![];
        // en droppe skvätter upp ur kannan och landar på nosen
        let u = (s - 0.05) / 0.45; if (0. ..1.).contains(&u) { d.push(droppe(mix(STRILEN[0], HEMMA, u), mix(STRILEN[1], 478., u) - 4. * 80. * u * (1. - u), 13., 1.)); }
        // ur strilen ner över huvudet, stänk åt sidorna när det träffar
        let [a, b] = STRIL; let (sx, sy) = (PA_HORNET[0] + 94., PA_HORNET[1] + 46.);
        for i in 0..90 { let i0 = a + (b - a) * i as f64 / 90.; let u = (s - i0) / 0.4; if !(0. ..1.).contains(&u) { continue; }
            let r = 2. * slump(i, 1) - 1.; d.push(droppe(sx + 12. * r + (HEMMA - sx + 100. * r) * u, mix(sy, 318., u * u), 9. + 4. * slump(i, 4), 1. - e(u, 0.92, 1.))); }
        for i in 0..34 { let i0 = a + 0.4 + (b - a) * i as f64 / 34.; let u = (s - i0) / 0.5; if !(0. ..1.).contains(&u) { continue; }
            let r = if i % 2 == 0 { 1. } else { -1. }; d.push(droppe(HEMMA + r * (60. + (110. + 90. * slump(i, 2)) * u), 300. + 240. * u * u - 110. * u, 7. + 3. * slump(i, 3), 1. - e(u, 0.8, 1.))); }
        // rinner ner längs sidorna och droppar
        for i in 0..16 { let i0 = a + 0.7 + 0.22 * i as f64; let u = (s - i0) / 0.7; if !(0. ..1.).contains(&u) || i0 > SKAK - 0.2 { continue; }
            let x = HEMMA + [-215., 205., -120., 228., 120., -238.][i % 6]; d.push(droppe(x, mix(560., MARK, u * u), 10., 1. - e(u, 0.92, 1.))); }
        // skakar av sig: dropparna far åt alla håll, tre av dem upp på bokstaven
        for i in 0..26 { let i0 = SKAK + 0.1 + 0.9 * slump(i, 5); let u = (s - i0) / 0.6; if !(0. ..1.).contains(&u) { continue; }
            let v = PI * (1.05 + 0.9 * slump(i, 6)); let r = 300. + 220. * slump(i, 7);
            d.push(droppe(HEMMA + v.cos() * (150. + r * u), 420. + v.sin() * (90. + 0.7 * r * u) + 300. * u * u, 11. * (1. - 0.4 * u), 1. - e(u, 0.8, 1.))); }
        for (i, [mx, my]) in [[-52., -34.], [46., -52.], [58., 18.]].iter().enumerate() { let u = (s - BLOTT + 0.55 - 0.05 * i as f64) / 0.55; if (0. ..1.).contains(&u) { d.push(droppe(mix(HEMMA - 150., 195. + mx, u), mix(360., 180. + my, u) - 4. * 60. * u * (1. - u), 13., 1.)); } }
        let _ = (m, t);
        svgr!(<g>{d}</g>)
    }
}
const STRILEN: [f64; 2] = [1040., 400.];      // strilens mitt, mätt i bild
