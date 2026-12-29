//! ABC väska G – Älgen ska till parken, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-g/manus.md.
//! Fem slingor (gurkan som telefon, gaffeln som kliar ryggen, hängmattan som sjunker, grävskopan som norpar kepsen, glasögonen med jättestora
//! ögon), gungan och parken. Grävskopan stänger väskan inifrån och tar kepsen på riktigt i parken.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const GURKA: SakTal = SakTal { fil: "gurka.png", w: 760., h: 349., grepp: (430., 300.), grepp_fram: (430., 300.), fot: (380., 170.), skala: 0.46, kant: 12., mun: None, bett: &[], mun_steg: (0., 0.), hand_over: true };
const GAFFEL: SakTal = sak("gaffel.png", 253., 760., (126., 640.), (126., 640.), 0.50, None, &[]);
const MATTA: SakTal = sak("hangmatta.png", 1000., 707., (500., 640.), (500., 640.), 0.35, None, &[]);
const GRAV: SakTal = sak("gravskopa.png", 760., 590., (430., 540.), (430., 540.), 0.48, None, &[]);
const GLAS: SakTal = sak("glasogon.png", 760., 345., (380., 300.), (380., 300.), 0.50, None, &[]);

const SLAG: &[Slag] = &[
    // öppningen: hoppar hage in, och kepsen skuttar efter
    slag("a1", Sidan, 7.2, &[(3.3, "Hej, älgen!"), (5.3, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska till parken!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven G!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på G får följa med.")]),
    // 1 gurkan är en telefon
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.2, &[(1.1, "Vem pratar älgen med?")]),
    slag("1x", Sidan, 10.6, &[(6.0, "G svarar!"), (8.8, "Det är ju en gurka!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar gurka på G?")]),
    slag("1f", Sidan, 2.7, &[(0.2, "Ja! Gurka börjar på G.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.5, &[(1.5, "Gurkan ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 gaffeln kliar ryggen
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.5, &[(1.0, "Vad är det som krafsar?")]),
    slag("2x", Sidan, 7.0, &[(3.0, "Kliar det på ryggen?")]),
    slag("2d", Sidan, 2.4, &[(0.4, "En gaffel!")]),
    slag("2e", Sidan, 5.2, &[(0.5, "Börjar gaffel på G?")]),
    slag("2f", Sidan, 3.0, &[(0.2, "Ja! Gaffel börjar också på G.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Gaffeln ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 hängmattan sjunker
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 3.0, &[(0.8, "Vad är det som släpar?")]),
    slag("3c", Sidan, 2.6, &[]),
    slag("3d", Sidan, 2.4, &[(0.4, "En hängmatta!")]),
    slag("3x", Sidan, 12.4, &[(3.2, "Är hängmattan skön?"), (9.5, "Hoppsan! Ända ner på golvet!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar hängmatta på G?")]),
    slag("3f", Sidan, 3.2, &[(0.2, "Nej. Hängmatta börjar på H.")]),
    slag("3g", Sidan, 5.0, &[(0.4, "Hängmattan får stanna hemma.")]),
    // 4 grävskopan norpar kepsen
    slag("4q", Uppifran, 2.6, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.6, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 2.8, &[(0.8, "Vad är det som brummar?")]),
    slag("4c", Sidan, 2.6, &[]),
    slag("4d", Sidan, 2.4, &[(0.4, "En grävskopa!")]),
    slag("4x", Sidan, 7.6, &[(2.5, "Oj! Grävskopan tog kepsen!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Grävskopa börjar på G.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.6, &[(1.4, "Grävskopan ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 glasögonen: jättestora ögon, närmare och närmare
    slag("5q", Uppifran, 4.6, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 4.2, &[(2.0, "Vad var det som dunsade?")]),
    slag("5x", Sidan, 5.9, &[(3.2, "Titta, vilka stora ögon!")]),
    slag("5y", Sidan, 1.8, &[]),
    slag("5z", Sidan, 2.4, &[]),
    slag("5d", Sidan, 2.4, &[(0.4, "Glasögon!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Glasögon börjar på G.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.6, &[(1.4, "Glasögonen ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska. Grävskopan stänger den inifrån
    slag("f1", Uppifran, 9.6, &[(0.3, "Vad ligger i väskan?"), (2.4, "Gurka."), (3.6, "Gaffel."), (4.8, "Grävskopa."), (6.0, "Glasögon."), (7.8, "Alla börjar på G!")]),
    slag("f2", Sidan, 8.2, &[(5.4, "Grävskopan stänger väskan!")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu går älgen till parken.")]),
    // parken
    slag("g1", Sidan, 5.2, &[(3.7, "Framme!")]),
    slag("g2", Sidan, 6.4, &[(1.0, "Men vad ska älgen göra här?"), (4.3, "Hängmattan är ju hemma.")]),
    slag("g3", Sidan, 7.0, &[(0.4, "Kritan ritar något på G."), (3.2, "Hmm."), (4.8, "Vad blir det?")]),
    slag("g4", Sidan, 5.7, &[(0.4, "En gunga!"), (2.1, "Gunga börjar på G."), (4.2, "Tack, kritan!")]),
    slag("g5", Sidan, 8.4, &[(0.4, "Gurka."), (1.6, "Gaffel."), (2.8, "Grävskopa."), (5.4, "Och glasögon!")]),
    slag("g6", Sidan, 8.0, &[(1.0, "Nu gungar älgen!")]),
    slag("g7", Sidan, 5.2, &[(0.9, "Och G gungar med!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven G."), (2.2, "Gurka."), (3.4, "Gaffel."), (4.6, "Grävskopa."), (5.8, "Glasögon."), (7.0, "Gunga."), (8.6, "Alla börjar på G!")]),
    slag("h2", Sidan, 6.0, &[(0.8, "Hej då, älgen!"), (2.9, "Hej då, G!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-g",
    vagg: "#EEE1D3", golv: "#F8F2EA", list: "#D6C2AD", skugga: "#4A3020", farg: "#C98A0C", linje: "#B07A12",
    toner: ["abc-g-recept-3/x-glad.m4a", "abc-g-recept-3/x-ja.m4a", "abc-g-recept-3/x-nej.m4a", "abc-g-recept-3/x-hejda.m4a"],
    huvud: [-65., -218., 46., 62.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [368.1, 84.95, 285.45, 221.65], plagg_under: false,
    ting: [
        Ting { bild: "gurka", wh: [760., 349.], ord: "gurka", tal: &GURKA, v: -8., ut: 1., hand: [931., 494.], slapp: [905., 489.] },
        Ting { bild: "gaffel", wh: [253., 760.], ord: "gaffel", tal: &GAFFEL, v: -8., ut: -1., hand: [943., 433.], slapp: [920., 415.] },
        Ting { bild: "hangmatta", wh: [1000., 707.], ord: "hängmatta", tal: &MATTA, v: -4., ut: 1., hand: [950., 455.], slapp: [929., 432.] },
        Ting { bild: "gravskopa", wh: [760., 590.], ord: "grävskopa", tal: &GRAV, v: 0., ut: -1., hand: [938., 440.], slapp: [913., 428.] },
        Ting { bild: "glasogon", wh: [760., 345.], ord: "glasögon", tal: &GLAS, v: -6., ut: 1., hand: [952., 488.], slapp: [932., 472.] },
    ],
    slag: SLAG,
    ja_s: [4.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[3, 4],
    charm: true, bonk: true, ute_kam: [965., 470., 0.74], vaska_ute: 50., alg_ute: AX,
    ritad: Ritad { bild: "gunga.png", wh: [1300., 849.], skala: GB / 1300., x: GX, fot: GFOT, ord: "gunga", kontur: include_str!("../data/gunga-kontur.json"), vanta: [0., 40.], farg: "#7A4A1E" },
    hopp: &[Hopp { i: 1, slag: "g5", s: 0.3, mal: [250., 1130.], b: 250., hojd: 330. }, Hopp { i: 2, slag: "g5", s: 1.5, mal: [40., 1150.], b: 92., hojd: 560. }],
};

// ---- måtten ----
const AX: f64 = 500.;                     // älgen i parken
const GX: f64 = 1480.;                    // gungans mitt, bredd och fot
const GB: f64 = 1450.;
const GFOT: f64 = MARK + 12.;
const GK: f64 = GB / 1818.;               // gungställningens bild (1818 × 1187) → världen
const GA: f64 = 0.92;                     // älgen på gungan, i ställningens mått
const GT: f64 = 2.6;                      // en gungning, s
const B0: f64 = 4200.;                    // gungandet (g6–): samma park på en annan plats i världen, så att motorns stilla gunga och väskan inte syns
const HAGE: f64 = 0.52;                   // ett hopp i hagen, s. Fem hopp
const LUR: f64 = 98.;                    // gurkans vinkel som telefonlur
const SVAR: [f64; 2] = [3.4, 5.1];        // s in i 1x: G svarar
const RULL: [f64; 2] = [5.4, 8.0];        // s in i 3x: väskan rullar, hängmattan sjunker
const RULLAR: f64 = 110.;
const NAPP: f64 = 1.5;                    // s in i 4x: skopan tar kepsen
const TILLBAKA: f64 = 5.1;                // och släpper den på sned
const GRAV_G5: [f64; 2] = [2.8, 4.1];     // s in i g5: grävskopan far ur väskan, över älgens huvud
const NORP: f64 = 0.5;                    // andel av den bågen då den norpar kepsen
const GLAS_G5: [f64; 2] = [5.3, 6.2];
const GRAV_X: f64 = 985.;                 // där grävskopan landar i gräset
const GRAV_FOT: f64 = 1150.;
const GRAV_B: f64 = 320.;
const LOCK_G: [f64; 2] = [4.2, 4.75];     // s in i f2: skopan drar igen locket

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
/// ett hopp: 0–1–0 som en parabel mellan a och b
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
/// blicken, efter att uttrycket är satt: uttrycket har sin egen blick och skriver annars över den
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn mix2(a: [f64; 2], b: [f64; 2], u: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u)] }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { let [x, y] = mix2(a, b, u); [x, y - 4. * h * u * (1. - u)] }
fn arm(fp: Fp, i: usize, h: f64, k: f64) -> Fp { bas(fp, move |f, p| R.satt(f, p, i, h, k)) }
/// riggens punkt i världen när älgen står i x
fn rigg(x: f64, [rx, ry]: [f64; 2]) -> [f64; 2] { [x + (rx - 512.) * ES, MARK + (ry - ella::FOTTER) * ES] }
/// jättestora ögon bakom glasen (k 0–1), och en långsam blinkning (b 0–1). Riggens egen blinkning (locket) kapar de stora ögonen rakt av, så den är av
fn stora((mut f, p): Fp, k: f64, b: f64) -> Fp { f.lock = f.lock.map(|l| l * (1. - (4. * k).min(1.))); f.ogon_s = [f.ogon_s[0] * mix(1., 2.4, k), f.ogon_s[1] * mix(1., 2.4, k) * (1. - 0.93 * b)]; (f, p) }

// ---- grävskopan ----
const BAS_T: [f64; 2] = [397., 293.];     // tapparna i bilden (760 × 590): bommens fäste, armbågen, skopans fäste
const ARMB: [f64; 2] = [529., 50.];
const SKOP: [f64; 2] = [687., 275.];
/// grävskopan med mitten i c, bredden b och lutningen v. mal: skopans tapp i världen (armen böjs dit), None: armen i vila. bas: karossen med
fn grav<'a>(ctx: &FFramesContext<'a, '_>, c: [f64; 2], b: f64, v: f64, mal: Option<[f64; 2]>, skopa_v: f64, bas: bool) -> Svgr<'a> {
    let k = b / 760.; let del = |n: &str| ctx.get_image(n).map(|im| svgr!(<image href={im.href()} width="760" height="590" />));
    let (l1, l2) = ((ARMB[0] - BAS_T[0]).hypot(ARMB[1] - BAS_T[1]), (SKOP[0] - ARMB[0]).hypot(SKOP[1] - ARMB[1])); let vink = |a: [f64; 2], b: [f64; 2]| (b[1] - a[1]).atan2(b[0] - a[0]);
    let t = mal.map_or(SKOP, |[x, y]| [(x - c[0]) / k + 380., (y - c[1]) / k + 295.]); let (d0, a0) = ((t[0] - BAS_T[0]).hypot(t[1] - BAS_T[1]), vink(BAS_T, t)); let d = kl(60., l1 + l2 - 3., d0); let t = [BAS_T[0] + d * a0.cos(), BAS_T[1] + d * a0.sin()];
    let a1 = a0 - ((l1 * l1 + d * d - l2 * l2) / (2. * l1 * d)).acos(); let bage = [BAS_T[0] + l1 * a1.cos(), BAS_T[1] + l1 * a1.sin()];
    let (v1, v2) = ((a1 - vink(BAS_T, ARMB)).to_degrees(), (vink(bage, t) - vink(ARMB, SKOP)).to_degrees());
    svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({v:.2}) scale({k:.5}) translate(-380 -295)", c[0], c[1])}>{bas.then(|| del("gravskopa-bas.png")).flatten()}
        <g transform={format!("translate({:.2} {:.2}) rotate({v2:.2}) translate({} {})", bage[0], bage[1], -ARMB[0], -ARMB[1])}>{del("gravskopa-sticka.png")}</g>
        <g transform={format!("rotate({v1:.2} {} {})", BAS_T[0], BAS_T[1])}>{del("gravskopa-bom.png")}</g>
        <g transform={format!("translate({:.2} {:.2}) rotate({skopa_v:.2}) translate({} {})", t[0], t[1], -SKOP[0], -SKOP[1])}>{del("gravskopa-skopa.png")}</g></g>)
}
/// skopans tapp i vila, i världen
fn tapp(c: [f64; 2], b: f64) -> [f64; 2] { let k = b / 760.; [c[0] + (SKOP[0] - 380.) * k, c[1] + (SKOP[1] - 295.) * k] }
/// grävskopan i parken med kepsen på taket. gung: skopan och karossen gungar med (grader)
fn i_parken<'a>(ctx: &FFramesContext<'a, '_>, m: &M, x0: f64, c: [f64; 2], gung: f64) -> Svgr<'a> {
    let t0 = tapp(c, GRAV_B); let k = GRAV_B / 760.;
    svgr!(<g transform={format!("translate({x0} 0)")}>{m.skugga(c[0] - 36., GRAV_FOT + 2., 128., 9., 0.13)}<g transform={format!("rotate({:.2} {} {GRAV_FOT})", 0.22 * gung, c[0] - 40.)}>{grav(ctx, c, GRAV_B, 0., Some([t0[0] + 1.6 * gung, t0[1] - 2.6 * gung]), 1.2 * gung, true)}{kepsen(ctx, c[0] + (194. - 380.) * k, c[1] + (62. - 295.) * k, 150., -3. + 0.4 * gung)}</g></g>)
}
fn kepsen<'a>(ctx: &FFramesContext<'a, '_>, x: f64, y: f64, b: f64, v: f64) -> Svgr<'a> { bild(ctx, "plagg.png", [519., 403.], x, y, b, v, [1., 1.], 1.) }
const KEPS_B: f64 = 285.45 * ES;
/// glasögonen på nosen, i riggens mått
fn glasen<'a>(ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { svgr!(<g><circle cx="396" cy="359" r="82" fill="#FFFFFF" opacity="0.12" /><circle cx="622" cy="359" r="82" fill="#FFFFFF" opacity="0.12" />{ctx.get_image("glasogon.png").map(|im| svgr!(<image href={im.href()} x="276.5" y="253.5" width="465" height="211" />))}</g>) }
const GLAS_MITT: [f64; 2] = [509., 359.];

// ---- hängmattan ----
/// hängmattan mellan två ringar, h hög från ringarna till botten: (hela, framsidan)
fn hangmattan<'a>(ctx: &FFramesContext<'a, '_>, x0: f64, x1: f64, y: f64, h: f64) -> (Svgr<'a>, Svgr<'a>) {
    let (sx, sy) = ((x1 - x0) / 890., h / 642.); let del = |n: &str| ctx.get_image(n).map(|im| svgr!(<g transform={format!("translate({:.2} {:.2}) scale({sx:.4} {sy:.4})", x0 - 55. * sx, y - 55. * sy)}><image href={im.href()} width="1000" height="707" /></g>)).unwrap_or_else(Svgr::empty);
    (del("hangmatta.png"), del("hangmatta-fram.png"))
}
fn rep<'a>([x0, y0]: [f64; 2], [x1, y1]: [f64; 2], slak: f64) -> Svgr<'a> {
    let d = format!("M{x0:.1} {y0:.1} Q{:.1} {:.1} {x1:.1} {y1:.1}", (x0 + x1) / 2., (y0 + y1) / 2. + slak);
    svgr!(<g><path d={d.clone()} fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" /><path d={d} fill="none" stroke="#B98A52" stroke-width="11" stroke-linecap="round" /></g>)
}
/// hängmattans mitt när handen släpper den (3x, s 0,9). Den sjunker först, vecklas ut under hakan och spänns sedan upp
const MATTA_0: [f64; 2] = [958., 453.];
/// 3x: [vänstra ringen, högra ringen, ringarnas höjd, höjden ner till botten], och hur långt älgen har sjunkit i tyget (px)
fn matta_lage(s: f64) -> ([f64; 4], f64) {
    let (ner, ut, upp) = (e(s, 0.9, 1.12), e(s, 1.08, 1.45), e(s, 1.4, 1.7)); let k = MATTA.skala * ES; let studs = puls(s, 1.45, 2.0) + 1.4 * puls(s, 2.55, 3.1); let d = e(s, RULL[0], RULL[1]); let gung = 9. * sv(s, 0.42) * stund(s, 3.0, RULL[0] + 0.4, 0.5);
    ([mix(MATTA_0[0] - 445. * k, 800., ut) + RULLAR * d + gung, mix(MATTA_0[0] + 445. * k, 1720., ut) + gung, mix(mix(MATTA_0[1] - 298.5 * k, 620., ner), mix(478., 560., d), upp), mix(mix(642. * k, 285., ner), mix(372., 345., d), upp) * (1. + 0.035 * studs)], 300. * e(s, RULL[1], RULL[1] + 0.25) - 105. * e(s, 9.0, 9.35))
}

// ---- parken ----
fn parken<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Svgr<'a> {
    let moln = |n: &str, wh: [f64; 2], x: f64, y: f64, b: f64| bild(ctx, n, wh, x, y, b, 0., [1., 1.], 0.97);
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <linearGradient id="dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9ED4F0" /><stop offset="100%" stop-color="#E4F4F3" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="760" fill="#9ED4F0" /><rect x="-900" y="-241" width="4200" height={GOLVKANT + 241.} fill="url(#dag)" />
        {moln("moln-mellan.png", [514., 292.], 760. + 14. * sv(t, 0.02), -30., 400.)}{moln("moln-liten.png", [404., 234.], 2140. + 12. * sv(t + 9., 0.02), 60., 290.)}
        <path d="M-900 760 C-500 600 300 560 900 700 C1300 780 1500 640 2100 600 C2700 570 3100 700 3300 760 V900 H-900Z" fill="#BFE0B4" />
        <path d={format!("M-900 1700 V835 C-200 {y} 600 {y} 1200 {y} C1900 {y} 2700 {y} 3300 845 V1700Z", y = GOLVKANT)} fill="#A3D386" /><path d={format!("M-900 835 C-200 {y} 600 {y} 1200 {y} C1900 {y} 2700 {y} 3300 845", y = GOLVKANT)} fill="none" stroke="#88BB6C" stroke-width="7" />
    </g>)
}
fn eken<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, x: f64) -> Svgr<'a> { svgr!(<g>{m.skugga(x, 820., 230., 13., 0.12)}{vajar(star_bild(ctx, "ek.png", [1100., 1201.], x, 824., 900.), t, x, 824., 0.4, 0.13, 0.)}</g>) }
fn blommor<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Vec<Svgr<'a>> {
    [(-200., "tuva-bred.png", [460., 270.], 340., 1175.), (2130., "blom-gul.png", [330., 295.], 190., 1160.), (1560., "tuva-klover.png", [300., 302.], 150., 1190.)].into_iter().map(|(x, n, wh, b, y)| vajar(star_bild(ctx, n, wh, x0 + x, y, b), t, x0 + x, y, 1., 0.17, x)).collect()
}
/// gungans vinkel (−1–1, + = mot oss) och älgens pose på den (109 Vad gör älgen?)
fn gung_v(m: &M, t: f64) -> f64 { let s = t - m.t0("g6"); if t < m.t0("h1") { mix(0.4, 1., e(s, 0., 3.2)) * (2. * PI * s / GT + 3.4).sin() } else { 0.3 * sv(t - m.t0("h2"), 1. / 3.2) } }
fn gungan<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, x0: f64, (f, p): Fp, vn: f64) -> Svgr<'a> {
    let r = vn * 30f64.to_radians(); let (k, y) = (1. / (1. - r.sin() / 4.), 985. - 815. * (1. - r.cos())); let (b, by) = (2.07 * k, 1.5 * k); let yr = y - 106. * by;
    let repet = |x: f64| { let sy = (yr - 170.) / 631.; let sh = (x - 634.) * (b - 2.07) / (yr - 170.) * sy; ctx.get_image("gung-rep.png").map(|im| svgr!(<g transform={format!("translate({} 170) matrix(1.7 0 {sh:.5} {sy:.5} 0 0) translate(-30 0)", 909. + (x - 634.) * 2.07)}><image href={im.href()} width="60" height="631" /></g>)) };
    let a = GA * k * GK; let (ax, ay) = (GX + x0, GFOT + (y + 6. - 1187.) * GK);
    svgr!(<g>{m.skugga(GX + x0, GFOT + 8., 200. * (1. + 0.12 * vn), 12., 0.12)}
        <g transform={format!("translate({:.2} {:.2}) scale({GK:.5})", GX + x0 - GB / 2., GFOT - 1187. * GK)}>{ctx.get_image("gung-ram.png").map(|im| svgr!(<image href={im.href()} width="1818" height="1187" />))}{repet(489.)}{repet(781.)}
            {ctx.get_image("gung-sits.png").map(|im| svgr!(<g transform={format!("translate(909 {y:.2}) scale({b:.4} {by:.4}) translate(-215 -106)")}><image href={im.href()} width="430" height="210" /></g>))}</g>
        <g transform={format!("translate({ax:.2} {ay:.2}) translate(-960 -1000)")} filter="url(#boil-a)"><g transform={format!("translate(960 1000) scale({a:.5}) translate(-512 -830)")}>{ella::rita_plagg(ctx, &f, &p, ella::Sak::Ingen, Svgr::empty(), glasen(ctx))}</g></g></g>)
}

pub struct G;
impl G {
    /// kepsen: [x, y, grader] i riggens mått, och om den sitter på huvudet
    fn keps(&self, m: &M, t: f64) -> ([f64; 3], bool) {
        let (sl, s) = m.slag_vid(t); let sned = e(t, m.t0("4x") + TILLBAKA, m.t0("4x") + TILLBAKA + 0.01) * (1. - e(t, m.t0("5a") + 1.0, m.t0("5a") + 1.01));
        let borta = (sl.id == "4x" && (NAPP..TILLBAKA).contains(&s)) || t >= m.t0("g5") + mix(GRAV_G5[0], GRAV_G5[1], NORP);
        let efter = if sl.id == "a1" { ((hage(s - 0.13).1 - hage(s).1).max(0.) / ES).min(70.) } else { 0. };      // i hopphagen: kepsen kommer ner ett ögonblick senare
        ([14. * sned, -efter, 9. * sned + 0.09 * efter], !borta)
    }
    /// det som är packat syns över framkanten när väskan är öppen och ses från sidan. Det sjunker undan när locket går igen
    fn packat<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Vec<Svgr<'a>> {
        let k = self.lock(m, t); if k < 0.5 { return vec![]; } let ner = 120. * kl(0., 1., (0.76 - k) / 0.22); let x = self.vaskan_x(m, t); let g5 = m.t0("g5"); let f2 = m.t0("f2");
        [(1, "2i", 1.5, -215., 58., 14., 720.), (0, "1i", 0.3, -90., 210., -14., 752.), (3, "4i", GRAV_G5[0], 60., 190., 0., 750.), (4, "5i", GLAS_G5[0], 215., 165., 10., 748.)].into_iter().filter(|&(i, in_, ut, ..)| t >= m.t0(in_) && t < g5 + ut && !(i == 3 && t >= f2 && !m.ute(t)))
            .map(|(i, _, _, dx, b, v, y)| sakbild(ctx, &m.f.ting[i], x + dx, y + ner, b, v, [1., 1.])).collect()
    }
    /// grävskopan i handen (4x): skopans tapp, skopans vinkel, och kepsen när skopan har den: [x, y, grader]
    fn norpar(&self, m: &M, s: f64) -> ([f64; 2], f64, Option<[f64; 3]>) {
        let c = m.f.ting[3].hand; let vila = tapp(c, 760. * GRAV.skala * ES); let ta = rigg(HEMMA, [384., 262.]); let upp = [ta[0] - 62., ta[1] - 66.]; let k = kl(0., 1., e(s, 1.75, 2.35) - e(s, 4.3, TILLBAKA));
        let mal = if s < NAPP { kurva(vila, ta, e(s, 0.7, NAPP), 34.) } else if s < TILLBAKA { mix2(ta, upp, k) } else { kurva(ta, vila, e(s, TILLBAKA + 0.15, TILLBAKA + 0.9), 34.) };
        let dingel = (9. * sv(s - 2.3, 1.1) * (-0.5 * (s - 2.3).max(0.)).exp() + 3. * sv(s, 0.8)) * k; let hem = rigg(HEMMA, [510.8 + 14. * e(s, 4.3, TILLBAKA), 195.8]);
        (mal, 26. * e(s, 0.9, 1.4) * (1. - e(s, TILLBAKA, TILLBAKA + 0.6)) - 10. * puls(s, NAPP - 0.05, NAPP + 0.25), (NAPP..TILLBAKA).contains(&s).then(|| [hem[0] + mal[0] - ta[0], hem[1] + mal[1] - ta[1], -13. * k + dingel + 9. * e(s, 4.3, TILLBAKA)]))
    }
    /// g5: grävskopan i luften, från väskan över älgens huvud till gräset. På vägen ner svänger den ut, så att den inte går över ögonen
    fn over_alg(&self, u: f64) -> [f64; 2] { let b = GRAV_B; let slut = [GRAV_X, GRAV_FOT - b * 590. / 760. / 2.]; [mix(20., slut[0], u) + 140. * (2. * PI * (u - 0.5).max(0.)).sin(), mix(MARK - 120., slut[1], u) - 4. * 830. * u * (1. - u)] }

    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // hoppar hage: från sida till sida, sista hoppet på båda klövarna
            "a1" => { let (x, h, luta, fot) = hage(s); let klar = 5. * HAGE; let nojd = e(s, klar, klar + 0.15); let duns = puls(s, klar - 0.04, klar + 0.3); let titt = stund(s, 3.4, 5.0, 0.2);
                let (f, mut p) = min(star_fp(if s < klar { -0.2 } else { 0. }, [0., 0.], t), "jatteglad", stund(s, -1., 3.6, 0.2).max(e(s, 5.0, 5.2) * (1. - e(s, 6.3, 6.5)))); let (f, p2) = ser((f, p.clone()), [4., -14.], titt); p = p2;
                p.bas.lyft -= h; p.bas.luta += luta; for i in 0..2 { p.bas.ben_y[i] -= if fot == 2 { 10. } else if fot == i { 0. } else { 46. } * kl(0., 1., h / 50.).max(if s < klar && fot != 2 && fot != i { 0.6 } else { 0. }); } p.bas.strack -= 0.07 * duns + if s < klar { 0.04 * (1. - kl(0., 1., h / 30.)) } else { 0. };
                let (f, mut p) = arm(arm((f, p), 0, 58. + 6. * sv(s, 1.9), 1. - e(s, klar + 0.1, klar + 0.28)), 1, 58. - 6. * sv(s, 1.9), 1. - e(s, klar + 0.1, klar + 0.28)); fniss(&mut p, s, stund(s, 5.1, 6.2, 0.15)); let _ = nojd; (x, (f, p), None) }
            // gurkan mot örat: nickar, frågar, lyssnar. G svarar
            "1x" => { let x = fard(s, UTE_H, HEMMA, 2.3, 0., 0.4); let gar = 1. - e(s, 2.0, 2.3); let n = 2.3 * s; let lur = 1. - e(s, 8.0, 8.5); let mmh = puls(s, 2.7, 3.2) + puls(s, 4.4, 4.9); let paff = stund(s, SVAR[0] + 0.1, 4.3, 0.1) + stund(s, SVAR[1] + 0.1, 6.0, 0.1); let gurkan = stund(s, 6.3, 7.1, 0.12); let g = stund(s, 7.1, 7.9, 0.12); let glad = e(s, 7.95, 8.1);
                let fp = min(min(min(star_fp(-0.22, [-6., -2.], t), "mallig", stund(s, -1., SVAR[0], 0.12)), "overraskad", paff), "jatteglad", glad); let fp = ser(ser(ser(fp, [-14., 4.], gurkan), [-14., -12.], g), [-13., -10.], paff);
                let (f, mut p) = bas(bas(fp, |f, p| R.nicka(f, p, s - 1.0, 1.4, 3.)), |f, p| R.nicka(f, p, s - 4.95, 0.1, 1.)); p.bas.luta += 4. * (PI * n).cos() * gar - 3. * mmh; for i in 0..2 { p.bas.ben_y[i] -= 26. * (PI * (n + i as f64)).sin().max(0.) * gar; }
                let (f, mut p) = haller((f, p), mix(50., 60. + 3. * mmh, lur), 1., mix(v, LUR + 5. * mmh, lur)); fniss(&mut p, s, stund(s, 8.2, 9.8, 0.2)); (x, (f, p), Some(&GURKA)) }
            // kliar sig på ryggen med gaffeln: blundar, lutar sig, och ena klöven stampar av sig själv
            "2x" => { let (x, (f, p)) = if s < 1.9 { (fard(s, UTE_V, HEMMA, 1.9, 0., 0.4), star_fp(0.15, [4., 0.], t)) } else { (HEMMA, star_fp(0., [0., 0.], t)) }; let gar = 1. - e(s, 1.6, 1.9); let n = 2.6 * s; let kliar = stund(s, 2.0, 3.6, 0.2) + stund(s, 4.7, 6.8, 0.2); let njuter = stund(s, 4.8, 6.6, 0.1) + 0.6 * stund(s, 2.2, 3.1, 0.15);
                let fp = min(min((f, p), "mallig", stund(s, 1.9, 4.7, 0.15)), "jatteglad", stund(s, 4.75, 6.7, 0.1)); let (mut f, mut p) = bas(fp, |f, p| R.nicka(f, p, s - 3.9, 0.8, 2.)); f.ogon_s[1] *= 1. - 0.9 * if s > 4.7 { stund(s, 4.8, 6.4, 0.1) } else { 0. };
                p.bas.luta += 4. * (PI * n).cos() * gar + 7. * njuter; for i in 0..2 { p.bas.ben_y[i] -= 26. * (PI * (n + i as f64)).sin().max(0.) * gar; } p.bas.ben_y[0] -= 30. * sv(s, 2.2).max(0.) * stund(s, 5.0, 6.5, 0.15); p.bas.lyft -= 3. * sv(s, 4.) * kliar;
                let (f, p) = arm((f, p), 1, R.hojd(1, 53.), 1.); (x, (f, p), None) }
            // hängmattan: älgen ritas i hemma(), klippt bakom tygets framkant
            "3x" => if s < 0.9 { (HEMMA, haller(ser(min(star_fp(0., [0., 0.], t), "klurig", stund(s, 0.2, 1.4, 0.12)), [0., 0.], stund(s, 0.45, 0.9, 0.1)), 50. - 12. * e(s, 0.5, 0.75) + 26. * e(s, 0.75, 0.9), 1., v), Some(&MATTA)) } else { return Some(None) },
            // hängmattan glider ut längs golvet. Älgen rullar tillbaka väskan
            "3g" => { let har = s < 1.4; let foljer = stund(s, 1.5, 2.6, 0.15); let puffar = stund(s, 3.0, 3.9, 0.2); let fp = min(min(star_fp(-0.2 * (1. - foljer) + 0.45 * foljer - 0.35 * puffar, [0., 0.], t), "ledsen", stund(s, -1., 2.7, 0.15)), "jatteglad", e(s, 3.9, 4.05)); let fp = ser(fp, [13. * foljer - 13. * puffar, 6.], (foljer + puffar).min(1.));
                let (f, mut p) = haller(fp, 50. + 10. * puffar, 1. - e(s, 1.45, 1.8) + e(s, 2.8, 3.1) * (1. - e(s, 3.8, 4.1)), v); if !har { p.bas.hall[0] = 0.; } p.bas.luta -= 6. * puffar; p.bas.x -= 26. * puffar; for i in 0..2 { p.bas.ben_y[i] -= 26. * bage(s, 4.15 + 0.3 * i as f64, 4.42 + 0.3 * i as f64); } (HEMMA, (f, p), har.then_some(&MATTA)) }
            // skopan tar kepsen. Älgen tittar upp, och sedan på grävskopan
            "4x" => { let ser_arm = stund(s, 0.5, 1.6, 0.15); let upp = stund(s, 1.65, 4.3, 0.12); let kanner = stund(s, 5.3, 7.6, 0.15); let fp = min(min(min(star_fp(-0.1, [0., 0.], t), "jatteglad", stund(s, -1., 0.8, 0.12)), "overraskad", stund(s, NAPP, 4.4, 0.08)), "skeptisk", kanner); let fp = ser(ser(ser(fp, [-13., 0.], ser_arm), [-5., -15.], upp), [-14., 2.], kanner);
                let (f, mut p) = haller(fp, 50., 1., 0.); p.bas.strack -= 0.05 * e(s, 1.75, 2.35) * (1. - e(s, 4.3, TILLBAKA)); (HEMMA, (f, p), None) }
            // glasögonen: trevar sig in, jättestora ögon. Tittar på G, på väskan, på oss
            "5x" => { let x = fard(s, UTE_H, HEMMA, 2.4, 0., 0.5); let gar = 1. - e(s, 2.1, 2.4); let n = 2. * s; let g = stund(s, 3.0, 3.7, 0.12); let vask = stund(s, 3.7, 4.4, 0.12); let fp = min(star_fp(-0.15 * (1. - e(s, 4.4, 4.6)), [0., 0.], t), "overraskad", 0.35 * stund(s, 2.3, 5.4, 0.2)); let fp = ser(ser(fp, [-12., -10.], g), [-13., 9.], vask);
                let (f, mut p) = stora(fp, 1., stund(s, 2.45, 2.85, 0.13)); p.bas.luta += 4. * (PI * n).cos() * gar; for i in 0..2 { p.bas.ben_y[i] -= 22. * (PI * (n + i as f64)).sin().max(0.) * gar; } let tr = 1. - e(s, 2.45, 2.63); let (f, p) = arm(arm((f, p), 0, 54. + 6. * sv(s, 1.1), tr), 1, 54. - 6. * sv(s, 1.1), tr); (x, (f, p), None) }
            "5y" | "5z" => { let (f, p) = stora(star_fp(0., [0., 0.], t), 1., if id == "5z" { stund(s, 0.75, 1.3, 0.16) } else { 0. }); let (f, p) = min((f, p), "jatteglad", if id == "5z" { e(s, 1.6, 1.75) } else { 0. }); (HEMMA, (f, p), None) }
            // locket stannar på halva vägen. Skopan drar igen det
            "f2" => { let oj = stund(s, 2.9, 4.3, 0.1); let undrar = stund(s, 1.75, 2.9, 0.12); let fp = min(min(min(star_fp(-0.35, [-13., 5.], t), "skeptisk", undrar), "overraskad", oj), "jatteglad", e(s, 4.8, 4.95)); let (f, mut p) = ser(fp, [-13., 5.], (undrar + oj).min(1.)); p.bas.lyft -= 34. * bage(s, 5.0, 5.35); fniss(&mut p, s, stund(s, 5.8, 7.4, 0.2)); (HEMMA, (f, p), None) }
            // ser sig om åt båda håll. Ingenting att leka på
            "g2" => { let r = lin(s, &[(0.3, 0.), (0.7, 1.), (1.7, 1.), (2.2, -1.), (3.2, -1.), (3.6, 0.), (6.4, 0.)]); let fp = min(min(star_fp(0.45 * r, [0., 0.], t), "skeptisk", stund(s, 0.5, 4.1, 0.12)), "ledsen", e(s, 4.4, 4.55)); (AX, ser(ser(fp, [13. * r, -1.], r.abs()), [0., 9.], e(s, 4.5, 4.8)), None) }
            // följer grävskopan över huvudet, känner efter kepsen, får glasögonen
            "g5" => { let u = kl(0., 1., (s - GRAV_G5[0]) / (GRAV_G5[1] - GRAV_G5[0])); let flyger = stund(s, GRAV_G5[0], GRAV_G5[1] + 0.8, 0.1); let sak = stund(s, 0.3, 2.7, 0.15); let pa = s >= GLAS_G5[1]; let fp = min(min(star_fp(mix(-0.35, 0.4, u) * flyger, [0., 0.], t), "jatteglad", stund(s, -1., 2.7, 0.15).max(e(s, 7.0, 7.15))), "overraskad", stund(s, 3.3, 6.3, 0.1));
                let fp = ser(ser(ser(fp, [mix(-12., 13., u), if u < 1. { -13. } else { 9. }], flyger), [-13., 9.], sak), [-11., -8.], stund(s, GLAS_G5[0], GLAS_G5[1], 0.1)); let (f, mut p) = if pa { stora(fp, e(s, GLAS_G5[1], GLAS_G5[1] + 0.15), stund(s, 6.5, 6.95, 0.13)) } else { fp }; p.bas.strack -= 0.05 * puls(s, 3.35, 3.7) + 0.03 * puls(s, GLAS_G5[1], GLAS_G5[1] + 0.3); (AX, (f, p), None) }
            "g6" | "g7" | "h2" => return Some(None),
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
    /// älgen på gungan (g6, g7, h2)
    fn gungar(&self, m: &M, t: f64, id: &str, s: f64) -> Fp {
        let v = gung_v(m, t); let (fr, ba) = (v.max(0.), (-v).max(0.)); let hej = if id == "h2" { stund(s, 0.4, 5.8, 0.3) } else { 0. };
        let (f, mut p) = stora(min(star_fp(0., [0., 0.], t), "jatteglad", if id == "h2" { e(s, 4.6, 4.75) } else { kl(0., 1., -4. * v - 1.) }), if id == "h2" { 1. - e(s, 4.55, 4.7) } else { kl(0., 1., 0.35 + 1.1 * v) }, if id == "h2" { stund(s, 2.2, 2.6, 0.13) } else { 0. });
        let b = &mut p.bas; b.svans = 20.; b.upp = 0.35 * fr - 0.3 * ba; b.ben = [4. + 10. * fr; 2]; b.ben_y = [14. - 20. * fr; 2]; b.ben_s = [0.1 * fr - 0.25 * ba; 2]; b.strack = 0.02 * fr - 0.02 * ba; b.oron = [-7. * v; 2];
        for i in 0..2 { p.bas.armar[i] = 86. - f.armar[i]; } if hej > 0. { let (f, p) = arm((f, p), 0, 74. + 15. * sv(s, 1.5), hej); return (f, p); } (f, p)
    }
}
/// hopphagen: älgens x, höjden, lutningen och foten som bär (0 vänster, 1 höger, 2 båda)
fn hage(s: f64) -> (f64, f64, f64, usize) {
    let n = kl(0., 4.999, s / HAGE); let (i, u) = (n.floor(), n.fract()); if s >= 5. * HAGE || s < 0. { return (if s < 0. { UTE_H } else { HEMMA }, 0., 0., 2); }
    let g = kl(0., 1., (u - 0.14) / 0.72); let fot = if i as usize == 4 { 2 } else { i as usize % 2 }; let steg = (UTE_H - HEMMA) / 5.; (UTE_H - steg * (i + g), 4. * 92. * g * (1. - g), [5., -5., 0.][fot] * (PI * u).sin(), fot)
}

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-till-parken", "04-kritan-ritar-en-bokstav", "05-bokstaven-ghe", "06-bara-saker-pa-ghe-far-folja", "07-vem-pratar-algen-med", "08-ghe-svarar", "09-det-ar-ju-en-gurka", "10-borjar-gurka-pa-ghe", "11-ja-gurka-borjar-pa-ghe", "12-gurkan-ligger-i-vaskan", "13-vad-ar-det-som-krafsar", "14-kliar-det-pa-ryggen", "15-en-gaffel", "16-borjar-gaffel-pa-ghe", "17-ja-gaffel-borjar-ocksa-pa", "18-gaffeln-ligger-i-vaskan", "19-vad-ar-det-som-slapar", "20-en-hangmatta", "21-ar-hangmattan-skon", "22-hoppsan-anda-ner-pa-golvet", "23-borjar-hangmatta-pa-ghe", "24-nej-hangmatta-borjar-pa-ha", "25-hangmattan-far-stanna-hemma", "26-vad-fattas-har", "27-vad-ar-det-som-brummar", "28-en-gravskopa", "29-oj-gravskopan-tog-kepsen", "30-gravskopa-borjar-pa-ghe", "31-gravskopan-ligger-i-vaskan", "32-och-vad-fattas-har", "33-vad-var-det-som-dunsade", "34-titta-vilka-stora-ogon", "35-glasogon", "36-glasogon-borjar-pa-ghe", "37-glasogonen-ligger-i-vaskan", "38-vad-ligger-i-vaskan", "39-gurka", "40-gaffel", "41-gravskopa", "42-glasogon", "44-alla-borjar-pa-ghe", "45-gravskopan-stanger-vaskan", "46-nu-gar-algen-till-parken", "47-framme", "48-men-vad-ska-algen-gora-har", "49-hangmattan-ar-ju-hemma", "50-kritan-ritar-nagot-pa-ghe", "51-hmm", "52-vad-blir-det", "53-en-gunga", "54-gunga-borjar-pa-ghe", "55-tack-kritan", "39-gurka", "40-gaffel", "41-gravskopa", "56-och-glasogon", "57-nu-gungar-algen", "58-och-ghe-gungar-med", "59-bokstaven-ghe", "39-gurka", "40-gaffel", "41-gravskopa", "35-glasogon", "43-gunga", "44-alla-borjar-pa-ghe", "60-hej-da-algen", "61-hej-da-ghe"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-1", 0.77), ("2i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("3a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("3g", 2.5, "alg-hmpf/alg-hmpf-1", 0.62), ("4i", 0.5, "alg-hihi/alg-hihi-2", 1.01), ("f2", 2.2, "alg-suck/alg-suck-1", 0.87)];

impl Bokstav for G {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-g", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id { "1x" => Some([1120., 520., 1.2]), "2x" => Some([1290., 540., 1.15]), "3x" => Some([1130., 565., 1.08]), "4x" => Some([1140., 470., 1.35]), "5y" => Some([HEMMA, 470., 1.75]), "5z" => Some([HEMMA, 432., 3.1]), "f2" => Some([900., 560., 1.12]), "g6" => Some([B0 + GX, 440., 1.0]), "g7" => Some([B0 + 1330., 510., 0.86]), "h2" => Some([B0 + 1360., 470., 0.9]), _ => None }
    }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { if t >= m.t0("g6") - 1e-4 { return B0 - 900.; } let r = e(t - m.t0("3x"), RULL[0], RULL[1]) * (1. - e(t - m.t0("3g"), 3.05, 3.85)); if m.ute(t) { m.vaskan_x(t) } else { m.vaskan_x(t) + RULLAR * r } }
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] { let (x, f) = (t - m.t0("3x"), t - m.t0("f2")); [1.2 * sv(x, 3.) * stund(x, RULL[0], RULL[1], 0.3) + 1.3 * sv(f, 4.) * stund(f, 2.5, 3.0, 0.1), 0.] }
    fn lock(&self, m: &M, t: f64) -> f64 { let (f, g) = (t - m.t0("f2"), t - m.t0("g5")); if f < 0. { m.lock(t) } else if !m.ute(t) { mix(1. - 0.24 * e(f, 0.9, 1.5) + 0.03 * puls(f, 1.45, 1.8), 0., e(f, LOCK_G[0], LOCK_G[1])) } else { e(g, -0.1, 0.3) } }
    fn small(&self, m: &M) -> Vec<f64> { vec![m.t0("3x") + RULL[1], m.t0("f2") + LOCK_G[1], m.t0("5b") + 0.9, m.t0("5b") + 1.7] }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { let x = m.t0("1x"); vec![(x + SVAR[0], 1, false), (x + SVAR[1], 1, false), (m.t0("1h") + 0.95, 1, false), (m.t0("g7") + 2.6, 1, false)] }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        let gung = |k: f64| Min { vick: 17. * k * gung_v(m, t), blick: Some(0.5), ..Min::default() };
        match id {
            "1b" | "3b" | "5b" => Min { blick: Some(0.8), ..Min::default() }, "2b" | "4b" => Min { blick: Some(-0.8), ..Min::default() }, "3x" => Min { blick: Some(0.7), ..Min::default() },
            "4x" => Min { blick: Some(0.7), hopp: 12. * puls(s, NAPP + 0.1, NAPP + 0.5), ..Min::default() },
            "g7" => gung(e(s, 0.3, 1.0)), "h2" => Min { blick: Some(0.6), ..Min::default() },
            _ => Min::default(),
        }
    }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i {
            1 => [0., 0., 170. * u + 34. * sv(u, 2.) * k],           // gungar som en telefonlur
            2 => [0., -120. * k, 170. * u],                          // rakt upp och rakt ner
            4 => [0., -30. * k, 170. * u - 10. * k],                 // rätt upp, tung
            _ => [0., 14. * sv(u, 3.) * k, 170. * u + 22. * sv(u, 3.) * k],      // öppnas och stängs, som en fjäril
        }
    }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        if s <= 0. { return [0.; 3]; } let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid));
        match i { 1 => [0., 0., 9. * ut(1.5, 1.0)], 2 => [0., 0., 3.5 * ut(5., 0.7)], 4 => [10. * ut(1.5, 0.8), 0., 0.], _ => [0., -14. * bage(s, 0.3, 0.6), 5. * ut(2., 1.)] }
    }
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); let ([x, y, v], pa) = self.keps(m, t); let glas = matches!(sl.id, "5x" | "5y" | "5z") || (sl.id == "g5" && s >= GLAS_G5[1]);
        svgr!(<g>{glas.then(|| glasen(ctx))}{pa.then(|| svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2} 510 285)")}>{plagg}</g>))}</g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager { i_vaskan: self.packat(m, ctx, t), ..Lager::default() };
        match id {
            // gaffelns spetsar bakom axeln, upp och ner
            "2x" => if let Some((x, (f, p), _)) = m.algen(t) { let kliar = stund(s, 2.0, 3.6, 0.2) + stund(s, 4.7, 6.8, 0.2); let d = 20. * sv(s, 2.4) * kliar; let v = 35f64; let c = [x + 200. + d * v.to_radians().sin(), 520. - d * v.to_radians().cos() + p.bas.lyft * ES];
                l.mellan.push(svgr!(<g transform={format!("rotate({:.2} {x:.2} {MARK})", f.luta + p.bas.luta + 2. * p.bas.rikt)}>{sakbild(ctx, &m.f.ting[1], c[0], c[1], 253. * GAFFEL.skala * ES, v, [1., 1.])}</g>)); }
            "3x" => if s >= 0.9 {
                let ([x0, x1, y, h], ner) = matta_lage(s); let (hel, fram) = hangmattan(ctx, x0, x1, y, h); let mitt = (x0 + x1) / 2.; let kant = y + 330. * h / 642.; let ut = e(s, 0.95, 1.5);
                let grepp = [self.vaskan_x(m, t) + 8., V_MARK + (84. - V_FOT) * VS]; l.mellan.push(rep(mix2([x0, y], grepp, ut), [x0, y], 26. * (1. - ut) + 30. * e(s, RULL[0], RULL[1]))); l.mellan.push(rep([x1, y], mix2([x1, y], [2100., y - 90.], ut), 20.)); l.mellan.push(hel);
                // hoppar upp i den och sitter: klövarna över kanten
                let sitter = s >= 2.55; let hopp = bage(s, 2.05, 2.55); let nick = stund(s, 4.1, 5.2, 0.1); let markte = stund(s, RULL[0] + 0.9, RULL[1], 0.2); let botten = s >= RULL[1]; let kikar = e(s, 9.0, 9.35);
                let fp = min(min(min(star_fp(0., [0., 0.], t), "klurig", stund(s, 0.9, 1.9, 0.1)), "jatteglad", stund(s, 1.9, RULL[0] + 0.8, 0.12)), "overraskad", e(s, RULL[0] + 0.9, RULL[0] + 1.1)); let fp = min(fp, "jatteglad", e(s, 10.9, 11.05)); let fp = ser(ser(fp, [-13., 3.], markte), [-12. + 24. * e(s, 9.7, 9.9), 0.], kikar * (1. - e(s, 10.4, 10.6)));
                let (f, mut p) = bas(fp, |f, p| R.nicka(f, p, s - 4.2, 0.9, 2.)); let _ = (nick, botten); p.bas.ben_y = [-20. * hopp; 2]; p.bas.strack -= 0.05 * puls(s, 1.85, 2.1) + 0.03 * puls(s, 2.5, 2.8); let (f, p) = if sitter { arm(arm((f, p), 0, 52., 0.), 1, 52., 0.) } else { arm(arm((f, p), 0, 62., hopp), 1, 62., hopp) };
                let fot = if sitter { kant + (ella::FOTTER - 614.) * ES + ner } else { MARK - 150. * hopp + mix(0., kant + (ella::FOTTER - 614.) * ES - MARK, e(s, 2.3, 2.55)) }; let ax = if sitter { mitt } else { mix(HEMMA, mitt, e(s, 2.05, 2.55)) };
                let plagg = { let [px, py, pb, ph] = FILM.plagg; ctx.get_image("plagg.png").map(|im| svgr!(<image href={im.href()} x={px} y={py} width={pb} height={ph} />)).unwrap_or_else(Svgr::empty) };
                let alg = svgr!(<g transform={format!("translate({ax:.2} {fot:.2}) translate(-960 -1000)")} filter="url(#boil-a)"><g transform={format!("translate(960 1000) scale({ES}) translate(-512 {})", -ella::FOTTER)}>{ella::rita_plagg(ctx, &f, &p, ella::Sak::Ingen, Svgr::empty(), plagg)}</g></g>);
                l.mellan.push(svgr!(<g><clipPath id="i-tyget"><rect x="-500" y="-900" width="3500" height={900. + if sitter { kant + 0.42 * (y + h - kant) } else { 1100. }} /></clipPath><g clip-path="url(#i-tyget)">{alg}</g></g>)); l.mellan.push(fram);
                if sitter { let upp = 1. - 0.12 * puls(s, 2.55, 2.85); for (i, n) in ["ella-leg-l.png", "ella-leg-r.png"].into_iter().enumerate() { let sg = [-1., 1.][i]; let dx = sg * (92. + 70. * e(s, RULL[0], RULL[1])) + 4. * sv(s + 0.4 * i as f64, 0.6); let topp = kant - 6. - 5.;
                    l.mellan.push(ctx.get_image(n).map(|im| svgr!(<g transform={format!("translate({:.2} {topp:.2}) rotate({:.2}) scale({ES} {:.3}) translate({} -822)", mitt + dx, -sg * 9. + 5. * sv(s, 0.8 + 0.2 * i as f64), ES * upp, -[434., 604.][i])}><clipPath id={["ben-v", "ben-h"][i]}><rect x="300" y="822" width="440" height="150" /></clipPath><g clip-path={["url(#ben-v)", "url(#ben-h)"][i]}><image href={im.href()} width="1024" height="1024" /></g></g>)).unwrap_or_else(Svgr::empty)); } } }
            // hängmattan faller och glider ut åt höger
            "3g" => if s >= 1.4 && s < 2.7 { let tg = &m.f.ting[2]; let u = kl(0., 1., (s - 1.4) / 0.35); let ut = ((s - 1.75).max(0.) / 0.9).powi(2); let b = 1000. * MATTA.skala * ES; l.fram.push(sakbild(ctx, tg, tg.hand[0] + 40. * u + 1500. * ut, mix(tg.hand[1], MARK + 40. - b * 0.3, u * u), b, tg.v * (1. - u) + 6. * (ut).min(1.), [1. + 0.12 * ut.min(1.), 1. - 0.12 * ut.min(1.)])); },
            "4x" => { let (mal, v, keps) = self.norpar(m, s); if let Some([x, y, kv]) = keps { l.fram.push(kepsen(ctx, x, y, KEPS_B, kv)); } l.fram.push(grav(ctx, m.f.ting[3].hand, 760. * GRAV.skala * ES, 0., Some(mal), v, true)); }
            // skopan kommer upp ur väskan, tar locket och drar igen det
            "f2" => { let upp = e(s, 2.6, 3.4); let k = self.lock(m, t); if k > 0.5 { let lk = mjuk((k - 0.5) * 2.).max(0.12); let kant = [VX + 118., V_MARK + (429. - 385. * lk - V_FOT) * VS - 24.]; let vila = [VX + 120., 800.]; let over = [kant[0] + 10., kant[1] - 70.]; let ta = e(s, 3.65, 4.0); let ner = 190. * kl(0., 1., (0.74 - k) / 0.22); let mal = mix2(mix2(vila, over, upp), kant, ta);
                l.i_vaskan.push(grav(ctx, [VX - 60., 830. + ner], 400., 0., Some([mal[0], mal[1] + ner]), 24. * ta, false)); } }
            _ => {}
        }
        l
    }

    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { parken(ctx, t, if t < m.t0("g6") - 1e-4 { 0. } else { B0 }) }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager { i_vaskan: self.packat(m, ctx, t), ..Lager::default() }; let landad = [GRAV_X, GRAV_FOT - GRAV_B * 590. / 760. / 2.];
        if t >= m.t0("g6") - 1e-4 {
            let v = gung_v(m, t); l.bak.push(eken(m, ctx, t, B0 + 10.)); l.mellan.push(gungan(m, ctx, t, B0, self.gungar(m, t, id, s), v)); l.fram.extend(blommor(ctx, t, B0));
            if id != "g6" { l.fram.push(svgr!(<g transform="translate(0 -95)">{i_parken(ctx, m, B0 - 400., landad, 9. * if id == "g7" { v * e(s, 0.6, 1.3) } else { 0. })}</g>)); } return l;
        }
        l.bak.push(eken(m, ctx, t, 10.));
        if id == "g5" {
            // grävskopan far över älgens huvud och norpar kepsen i farten
            let u = (s - GRAV_G5[0]) / (GRAV_G5[1] - GRAV_G5[0]);
            if u >= 1. { l.fram.push(i_parken(ctx, m, 0., landad, 7. * puls(s, GRAV_G5[1], GRAV_G5[1] + 0.35))); }
            else if u >= 0. { let c = self.over_alg(u); let k = GRAV_B / 760.; let b = GRAV_B * mix(0.8, 1., (2. * u).min(1.));
                let w = kl(0., 1., (u - NORP) / 0.32); let [x, y] = mix2(rigg(AX, [510.8, 195.8]), [c[0] + (194. - 380.) * k, c[1] + (62. - 295.) * k], w);
                // armen sträcks mot kepsens topp, håller den tills den ligger på taket och går tillbaka till vila
                let tar = e(u, 0.25, NORP) * (1. - e(u, 0.84, 1.)); let mal = mix2(tapp(c, b), [x + 10., y - mix(105., 60., w)], tar);
                let mut g = vec![grav(ctx, c, b, -14. * (1. - u) + 6. * u, Some(mal), 20. * tar, true)];
                if u >= NORP { g.push(kepsen(ctx, x, y, mix(KEPS_B, 150., w), 14. * (PI * w).sin() - 3. * w)); }
                if u < 0.16 { l.i_vaskan.extend(g); } else { l.fram.extend(g); } }
            // glasögonen landar på nosen
            let u = (s - GLAS_G5[0]) / (GLAS_G5[1] - GLAS_G5[0]); if (0. ..1.).contains(&u) { let [x, y] = kurva([20., MARK - 105.], rigg(AX, GLAS_MITT), u, 330.); let g = bild(ctx, "glasogon.png", [760., 345.], x, y, 465. * ES * mix(0.8, 1., u), 24. * sv(u, 2.) * (1. - u), [1., 1.], 1.); if u < 0.16 { l.i_vaskan.push(g); } else { l.fram.push(g); } }
        }
        l.fram.extend(blommor(ctx, t, 0.)); l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let bit = |fil: &str, t: f64, vol: f64, langd: f64, fade: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol, "langd": langd, "fadeIn": 0.05, "fade": fade });
        let mut l = vec![fx("fniss-5", at("a1", 5.1), 0.4)]; for i in 0..5 { l.extend([fx(&format!("hopp-mjuk-{}", 1 + i % 6), at("a1", HAGE * i as f64 + 0.07), 0.5), fx(&format!("landa-mjuk-{}", 1 + i % 8), at("a1", HAGE * (i + 1) as f64 - 0.07), 0.7)]); }
        // gurkan: letar, mumlar, och G svarar
        l.extend([fx("klonk-1", at("1b", 0.2), 0.25), fx("klad-sus-2", at("1b", 0.5), 0.5), fx("rar-undrar-1", at("1b", 0.1), 0.4), fx("hast-mhm-1", at("1b", 2.1), 0.3), fx("hast-mhm-1", at("1x", 2.4), 0.5), fx("rar-undrar-2", at("1x", 4.1), 0.6), fx("fniss-6", at("1x", 8.2), 0.5), fx("landa-mjuk-2", at("1h", 0.7), 0.6)]);
        // gaffeln: krats, krats
        for s in [0.5, 0.85, 1.2, 1.9, 2.25] { l.push(fx(if s < 1.5 { "skrap-bark-1" } else { "skrap-bark-2" }, at("2b", s), 0.8)); } for i in 0..4 { l.push(fx("skrap-bark-1", at("2x", 2.05 + 0.42 * i as f64), 0.5)); } for i in 0..5 { l.push(fx("skrap-bark-2", at("2x", 4.75 + 0.42 * i as f64), 0.5)); }
        for i in 0..4 { l.push(fx("steg-1", at("2x", 5.15 + 0.4545 * i as f64), 0.4)); } l.push(fx("gran-suck-1", at("2x", 5.6), 0.4));
        // hängmattan: släpar, viks ut, gnisslar, sjunker
        l.extend([bit("prassel-tyg/prassel-tyg-1", at("3b", 0.1), 0.7, 1.6, 0.3), bit("prassel-tyg/prassel-tyg-1", at("3b", 1.5), 0.8, 1.3, 0.3), fx("swoosh-1", at("3x", 0.85), 0.5), fx("pop-2", at("3x", 1.45), 0.5), fx("hopp-mjuk-2", at("3x", 2.05), 0.6), fx("landa-mjuk-2", at("3x", 2.55), 0.8), bit("vagn-rull/vagn-rull-1", at("3x", RULL[0]), 0.45, 2.6, 0.3), fx("tra-knarr-1", at("3x", RULL[0] + 0.5), 0.6), fx("tra-knarr-2", at("3x", RULL[0] + 1.6), 0.7), fx("landa-mjuk-6", at("3x", RULL[1]), 1.0), fx("fniss-7", at("3x", 10.9), 0.5)]);
        l.extend([bit("prassel-tyg/prassel-tyg-1", at("3g", 1.6), 0.7, 0.9, 0.3), fx("swoosh-2", at("3g", 1.8), 0.4), bit("vagn-rull/vagn-rull-2", at("3g", 3.05), 0.4, 0.8, 0.2), fx("tass-1", at("3g", 4.42), 0.5), fx("tass-2", at("3g", 4.72), 0.5)]);
        // grävskopan: brummar och gnisslar
        let brum = |t: f64, vol: f64, d: f64| bit("traktor-nara/traktor-nara-1", t, vol, d, 0.3);
        l.extend([brum(at("4b", 0.1), 0.35, 2.6), fx("gravskopa-arm-1", at("4b", 1.2), 0.6), fx("gravskopa-arm-1", at("4x", 0.7), 0.5), fx("gravskopa-arm-2", at("4x", 1.75), 0.5), fx("gravskopa-arm-2", at("4x", 4.1), 0.45), brum(at("4x", 0.6), 0.25, 1.0), fx("pop-3", at("4x", NAPP), 0.6), brum(at("4x", 1.75), 0.2, 0.7), brum(at("4x", 4.3), 0.2, 0.8), fx("landa-mjuk-1", at("4x", TILLBAKA), 0.7), brum(at("4h", 0.75), 0.2, 0.7)]);
        // glasögonen: tyst, duns, tyst, duns
        l.extend([fx("dunk-2", at("5b", 0.9), 0.8), fx("dunk-3", at("5b", 1.7), 0.9), fx("boing-2", at("5z", 1.55), 0.3), fx("lampa-klick-3", at("5h", 0.75), 0.6)]);
        // skopan stänger väskan
        l.extend([brum(at("f2", 2.6), 0.22, 1.4), fx("gravskopa-arm-1", at("f2", 2.6), 0.6), fx("lampa-klick-3", at("f2", 4.0), 0.5), brum(at("f2", 4.2), 0.22, 0.6), fx("kista-lock-1", at("f2", LOCK_G[1] - 0.05), 0.7), fx("lampa-klick-2", at("f2", LOCK_G[1]), 0.8), fx("fniss-8", at("f2", 5.8), 0.5)]);
        // parken
        l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("g1", 0.), at("h1", -0.2), 0.12, 1.5, 0.6)); l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("h2", 0.), m.langd, 0.12, 0.6, 1.2));
        l.extend([fx("lampa-klick-3", at("g5", 0.05), 0.7), fx("swoosh-1", at("g5", GRAV_G5[0]), 0.6), brum(at("g5", GRAV_G5[0]), 0.25, 1.3), fx("pop-3", at("g5", mix(GRAV_G5[0], GRAV_G5[1], NORP)), 0.6), fx("landa-mjuk-6", at("g5", GRAV_G5[1]), 0.9), fx("boing-2", at("g5", GLAS_G5[0]), 0.5), fx("landa-mjuk-2", at("g5", GLAS_G5[1]), 0.6), fx("fniss-6", at("g5", 7.1), 0.5)]);
        for i in 0..5 { let g = at("g6", 0.) + GT * i as f64; l.extend([fx("swoosh-2", g + 0.55, 0.16), fx("tra-knarr-2", g + 1.75, 0.25)]); } l.push(fx("jippi-4", at("g6", 3.3), 0.45)); l
    }
}
