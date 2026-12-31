//! ABC väska T – Älgen ska på kalas, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-t/manus.md.
//! Fem slingor (tulpan, tröja, kakan som är fel, tåg, tuta), väskan som åker iväg själv, och kalaset där det är T:et som fyller år.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const TULPAN: SakTal = sak("tulpan.png", 320., 560., (160., 522.), (160., 470.), 0.56, None, &[]);
/// tröjan i handen ritas av trojan_buren(), så att tyget rör sig: bilden här finns inte, men motorn håller armen och ritar klöven ovanpå
const TROJA: SakTal = sak("troja-ritas-av-filmen", 560., 352., (280., 322.), (280., 322.), 0.60, None, &[]);
const KAKA: SakTal = sak("kaka.png", 560., 558., (280., 520.), (280., 520.), 0.504, None, &[]);
const TAG: SakTal = sak("tag.png", 560., 253., (290., 228.), (290., 228.), 0.62, None, &[]);
const TUTA: SakTal = sak("tuta.png", 560., 320., (395., 286.), (398., 262.), 0.504, None, &[]);

const SLAG: &[Slag] = &[
    // öppningen: hatten fortsätter när älgen bromsar. Älgen hälsar tillbaka med en stor vink och sitt hej-ljud, och svarar med hatten (receptets Älgen hälsar)
    slag("a1", Sidan, 9.6, &[(3.6, "Hej, älgen!"), (6.6, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska på kalas!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven T!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på T får följa med.")]),
    // 1 tulpanen: älgen luktar och nyser
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.2, &[(0.5, "Vad letar älgen efter?")]),
    slag("1c", Sidan, 2.5, &[]),
    slag("1d", Sidan, 2.4, &[(0.4, "En tulpan!")]),
    slag("1x", Sidan, 5.8, &[(3.8, "Prosit, älgen!")]),
    slag("1e", Sidan, 5.2, &[(0.5, "Börjar tulpan på T?")]),
    slag("1f", Sidan, 2.6, &[(0.2, "Ja! Tulpan börjar på T.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.5, &[(1.4, "Tulpanen ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 tröjan. Gissning 1: bara en ärm tittar in i kanten och vinkar. Sedan sitter tröjan på hornen, och ärmarna vinkar av sig själva
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.0, &[(0.5, "Vad hämtar älgen nu?")]),
    slag("2y", Sidan, 5.6, &[(1.0, "Vem är det som vinkar?")]),
    slag("2c", Sidan, 2.5, &[(1.1, "En tröja!")]),
    slag("2x", Sidan, 5.6, &[]),
    slag("2d", Sidan, 1.8, &[]),
    slag("2e", Sidan, 2.8, &[]),
    slag("2f", Sidan, 3.0, &[(0.2, "Ja! Tröja börjar också på T.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Tröjan ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 kakan: den rullar in som ett hjul. Kaka börjar på K
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 2.6, &[(0.6, "Vad är det som rullar?")]),
    slag("3x", Sidan, 6.4, &[]),
    slag("3d", Sidan, 2.4, &[(0.4, "En kaka!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar kaka på T?")]),
    slag("3f", Sidan, 3.5, &[(0.3, "Nej. Kaka börjar på K.")]),
    slag("3g", Sidan, 5.4, &[(0.4, "Kakan får stanna hemma.")]),
    // 4 tåget: det följer efter älgen som en valp
    // gissning 2, ljudet: det tuffar utanför bild, älgen lyssnar, och röken tittar in i kanten före tåget
    slag("4q", Sidan, 2.2, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 6.2, &[(1.4, "Vad kommer där?")]),
    slag("4x", Sidan, 8.4, &[(4.4, "Nämen! Tåget följer efter älgen!")]),
    slag("4d", Sidan, 2.4, &[(0.4, "Ett tåg!")]),
    slag("4e", Sidan, 2.6, &[]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.5, &[(1.4, "Tåget ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 tutan: bak och fram. Siluetten, den enda i filmen
    slag("5q", Uppifran, 4.4, &[(0.4, "Vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.2, &[(0.4, "Vad gör älgen nu?")]),
    slag("5c", Sidan, 2.3, &[]),
    slag("5x", Sidan, 9.8, &[(3.0, "Men den är ju bak och fram!"), (7.9, "Så högt det lät!")]),
    slag("5d", Sidan, 2.4, &[(0.4, "En tuta!")]),
    slag("5e", Sidan, 2.6, &[]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.5, &[(1.4, "Tutan ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // gissning 3, gömstället: sakerna duckar i väskan och en ärm sticker upp över kanten. Sedan är väskan full, och tåget kör i väg med den
    slag("f1", Sidan, 8.6, &[(1.3, "Vem är det som vinkar?"), (5.9, "En tröja!")]),
    slag("f2", Sidan, 6.4, &[(1.1, "Väskan är full."), (4.1, "Oj! Väskan åker iväg!")]),
    slag("f3", Sidan, 4.0, &[(0.6, "Nu springer älgen till kalaset!")]),
    // kalaset
    slag("g1", Sidan, 5.4, &[(3.8, "Framme!")]),
    slag("g2", Sidan, 5.3, &[(0.5, "Men bordet är tomt!"), (3.2, "Kakan är ju hemma.")]),
    slag("g3", Sidan, 7.6, &[(0.6, "Kritan ritar något på T."), (3.4, "Hmm."), (4.9, "Vad blir det?")]),
    slag("g4", Sidan, 6.0, &[(0.5, "En tårta!"), (2.2, "Tårta börjar på T."), (4.5, "Tack, kritan!")]),
    slag("g5", Sidan, 11.2, &[(0.5, "Vem är det som fyller år?"), (3.0, "Är det älgen?"), (9.8, "Det är T!")]),
    slag("g5b", Sidan, 2.8, &[(0.4, "Grattis, T!")]),
    slag("g6", Sidan, 6.6, &[(1.0, "Tulpan."), (2.3, "Tröja."), (3.6, "Tåg."), (5.0, "Och en tuta!")]),
    slag("g7", Sidan, 3.4, &[]),
    slag("g7b", Sidan, 1.7, &[]),
    slag("g8", Sidan, 4.2, &[(0.6, "Nu är det kalas!")]),      // här klipps filmen i en mix
    // T:et i helbild och hej då
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven T."), (2.2, "Tulpan."), (3.4, "Tröja."), (4.6, "Tåg."), (5.8, "Tuta."), (7.0, "Tårta."), (8.6, "Alla börjar på T!")]),
    slag("h2", Sidan, 6.6, &[(0.5, "Hej då, älgen!"), (2.95, "Hej då, T!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-t",
    vagg: "#E9DFF5", golv: "#F5F0FB", list: "#D2C2E8", skugga: "#4A2E6E", farg: "#8A5A3C", linje: "#6E452C",
    toner: ["abc-t-recept-3/x-glad.m4a", "abc-t-recept-3/x-ja.m4a", "abc-t-recept-3/x-nej.m4a", "abc-t-recept-3/x-hejda.m4a"],
    huvud: [0., -215., 40., 50.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [435., 70.5, 150.5, 217.], plagg_under: false,      // hatten ligger ovanpå pannan
    ting: [
        Ting { bild: "tulpan", wh: [320., 560.], ord: "tulpan", tal: &TULPAN, v: -8., ut: 1., hand: [942., 427.], slapp: [918., 413.] },
        Ting { bild: "troja", wh: [560., 352.], ord: "tröja", tal: &TROJA, v: -10., ut: -1., hand: [960., 620.], slapp: [926., 454.] },
        Ting { bild: "kaka", wh: [560., 558.], ord: "kaka", tal: &KAKA, v: -8., ut: 1., hand: [943., 437.], slapp: [953., 465.] },
        Ting { bild: "tag", wh: [560., 253.], ord: "tåg", tal: &TAG, v: -8., ut: -1., hand: [946., 488.], slapp: [926., 474.] },
        Ting { bild: "tuta", wh: [560., 320.], ord: "tuta", tal: &TUTA, v: -8., ut: 1., hand: [903., 495.], slapp: [883., 491.] },
    ],
    slag: SLAG,
    ja_s: [4.0, 1.3, 5.0, 1.2, 1.2],
    broms: &[1],
    charm: true, bonk: false, ute_kam: [960., 470., 0.85], vaska_ute: 190., alg_ute: AX,
    ritad: Ritad { bild: "tarta.png", wh: [800., 651.], skala: 0.42, x: TARTA_X, fot: DUK + 34., ord: "tårta", kontur: include_str!("../data/tarta-kontur.json"), vanta: [-60., -330.], farg: "#7A4522" },
    hopp: &[],      // sakerna som hoppar upp ur väskan ritas här: tröjan har egna ärmar, tåget kör och tutan landar i handen
};

// ---- måtten ----
const AX: f64 = 620.;                     // älgen på kalaset
const DUK: f64 = 612.;                    // bordsskivan: raden längst in (den främre är 44 lägre)
const TARTA_X: f64 = 1235.;
const T_X: f64 = 1660.;                   // T:et bakom bordet: mitten
const T_Y: f64 = 452.;
const T_S: f64 = 1.25;
const FOT: f64 = MARK + 46.;              // det som rullar på golvet närmare oss än älgen
const KAKA_R: f64 = 122.;
const KAKA_X: f64 = 1130.;                // där kakan lägger sig
const FLOPP: f64 = 4.6;                   // s in i 3x
const KNUFF: f64 = 2.1;                   // s in i 3g
const TAG_B: f64 = 380.;                  // tåget på golvet
const HEJ: f64 = 5.15;                    // s in i a1 då älgen hälsar tillbaka
const ATJO: f64 = 2.8;                    // s in i 1x
const PFFF: f64 = 1.35;                    // s in i 5x: bak och fram, vänder, tut
const VAND: f64 = 5.1;
const TUT: f64 = 6.6;
const BLAS_X: f64 = 1275.;                // där älgen står när remsan når väskans lock
const AKER: f64 = 3.5;                    // s in i f2 då väskan rullar i väg
const HOPPAR_NER: f64 = 7.2;              // s in i g5 då T:et lämnar hörnet, och tittar upp bakom bordet
const TITTAR_UPP: f64 = 9.0;
const TUT_2: f64 = 0.9;                   // s in i g7

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
/// ett hopp: 0–1–0 som en parabel mellan a och b
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
/// blicken, efter att uttrycket är satt: uttrycket har sin egen blick och skriver annars över den
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }

/// hatten: [lyft i riggpx, lutning i grader]. Den skuttar när älgen bromsar, nyser och tutar, och knycks rätt
fn hatten(m: &M, t: f64) -> [f64; 2] {
    let skutt = |id: &str, a: f64, d: f64, h: f64, v: f64, ratt: f64| { let s = t - m.t0(id);
        [h * bage(s, a, a + d) + 26. * bage(s, ratt, ratt + 0.3), v * e(s, a + 0.1, a + d) * (1. - e(s, ratt, ratt + 0.25)) + 0.35 * v * sv(s - a - d, 2.2) * stund(s, a + d, a + d + 0.9, 0.05) * (1. - e(s, a + d, a + d + 0.9))] };
    [skutt("a1", 2.3, 0.5, 78., -17., 3.35), skutt("1x", ATJO, 0.55, 88., 17., 5.0), skutt("2x", TAG_AV + 0.02 - X2, 0.3, 12., -9., 7.15 - X2), skutt("5x", TUT + 0.05, 0.45, 46., 18., 9.1), skutt("g7", TUT_2 + 0.05, 0.4, 40., 14., 2.7)].iter().fold([0., 0.], |a, b| [a[0] + b[0], a[1] + b[1]])
}
// ---- tröjan (Sanna 2026-12-27: "polish tröja animation and improve"; förr var den en stel bild som bytte från hornen till handen i klippet) ----
const X2: f64 = 2.0;                      // 2x börjar 2 s in i den tidigare, längre rörelsen: tiderna nedan är den rörelsens
const TAG_AV: f64 = 6.42;                 // s in i 2x då älgen kastar upp tröjan från hornen, och när handen fångar den
const FANGAR: f64 = 7.06;
const KRAGE: [f64; 2] = [450., 45.];      // där tröjan sitter fast, på hatten och i handen (bildens px, 900 bred)
const TROJ_S: f64 = 340. / 900. * ES;     // bildens px → världen, samma på hornen, i luften och i handen

type Mat = [f64; 6];
fn mul(a: Mat, b: Mat) -> Mat { [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]] }
fn flytt(x: f64, y: f64) -> Mat { [1., 0., 0., 1., x, y] }
fn skala(x: f64, y: f64) -> Mat { [x, 0., 0., y, 0., 0.] }
fn vrid(g: f64) -> Mat { let (s, c) = g.to_radians().sin_cos(); [c, s, -s, c, 0., 0.] }
fn kring(m: Mat, x: f64, y: f64) -> Mat { mul(mul(flytt(x, y), m), flytt(-x, -y)) }
fn pkt(m: Mat, [x, y]: [f64; 2]) -> [f64; 2] { [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]] }
fn invers(m: Mat) -> Mat { let d = m[0] * m[3] - m[1] * m[2]; [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d, (m[2] * m[5] - m[3] * m[4]) / d, (m[1] * m[4] - m[0] * m[5]) / d] }
fn ms(m: Mat) -> String { format!("matrix({:.5} {:.5} {:.5} {:.5} {:.3} {:.3})", m[0], m[1], m[2], m[3], m[4], m[5]) }

/// riggen → världen för det som sitter på huvudet, och vänster klöv i världen när den håller något (samma räkning som inre() i ella.rs, stående)
fn huvud_hand(x: f64, (f, p): &Fp) -> (Mat, [f64; 2]) {
    let b = &p.bas; let (r, fot) = (b.rikt.clamp(-1., 1.), ella::FOTTER); let a = r.abs();
    let (sx, sy, sank) = (1. + b.bred, f.strack + b.strack, b.sank + (45. * (-b.strack).max(0.)).min(3.5));
    let varld = mul(mul(flytt(x, MARK), skala(ES, ES)), flytt(-512., -fot));
    let figur = mul(varld, mul(flytt(b.x, b.lyft - p.golv.first().copied().unwrap_or(0.)), mul(kring(vrid(f.luta + b.luta + 2. * r), 512., fot), kring([1., 0., (-b.boj).to_radians().tan(), 1., 0., 0.], 512., fot))));
    let kropp = mul(flytt(0., sank), kring(skala(sx, sy), 512., fot));
    let drag = [flytt(24. * b.skak[0], 0.), kring(vrid(3. * b.skak[0]), 512., 430.), flytt(36. * r, 4. * a - 10. * b.upp), kring(vrid(5. * r), 512., 430.), kring(skala(1. - 0.08 * a, 1.), 512., 430.)].into_iter().fold(kropp, mul);
    let v = f.armar[0] + b.armar[0]; let bak = 1. - b.fram[0];
    let gom = bak * mjuk((v - 26.) / 12.) * mjuk((80. - v) / 12.); let ut = bak * mjuk((v - 68.) / 22.);
    let arm = mul(flytt((sx - 1.) * (257. - 512.) + 110. * gom - 36. * ut, -(sy - 1.) * (fot - 560.) + sank + b.arm_y - 20. * ut), kring(vrid(v), 257., 560.));
    (mul(figur, drag), pkt(mul(figur, arm), [178., 619.]))
}
/// var kragen är i världen, tröjans vinkel, och hur fritt den hänger (0 på hornen, 1 i handen): från 2c tills den är i väskan
fn kragen(m: &M, t: f64) -> Option<([f64; 2], f64, f64)> {
    let (sl, s) = m.slag_vid(t);
    if sl.id == "2g" && s >= SLAPP {      // kastet: från handen i en båge ner i väskan
        let ([x0, y0], v0, _) = kragen(m, m.t0("2g") + SLAPP - 1e-3)?; let u = (s - SLAPP) / FLYG;
        return Some(([mix(x0, VX + 30., u), mix(y0, 745., u) - 4. * 170. * u * (1. - u)], v0 - 16. * (PI * u).sin(), 0.6));
    }
    if !matches!(sl.id, "2c" | "2x" | "2d" | "2e" | "2f" | "2g") { return None; }
    let (x, fp, _) = m.algen(t)?;
    let (huvud, hand) = huvud_hand(x, &fp);
    let s = if sl.id == "2c" { 0. } else if sl.id == "2x" { s + X2 } else { 99. };
    let pa = pkt(huvud, [512., 101.]); let luta = huvud[1].atan2(huvud[0]).to_degrees();
    let hanger = 0.8 * (fp.1.sak_v - m.f.ting[1].v);
    if s < TAG_AV { return Some((pa, luta, 0.)); }
    let hand = [hand[0], hand[1] + 24.];      // hänger lite ner, så att klöven sticker upp ur halsen
    if s >= FANGAR { return Some((hand, hanger, 1.)); }
    // upp från hatten och i en båge åt sidan, ner i handen
    let u = (s - TAG_AV) / (FANGAR - TAG_AV);
    Some(([mix(pa[0], hand[0], u.powf(1.3)), mix(pa[1], hand[1], u) - 4. * 225. * u * (1. - u)], mix(luta, hanger, u) - 24. * (PI * u).sin(), e(u, 0.2, 1.)))
}
/// ärmarna: grader uppåt som de vill till, vänster och höger i bild. En liten ansats nedåt först, sedan upp och en lugn vink
fn armarna(m: &M, t: f64) -> [f64; 2] {
    let vink = |s: f64, a: f64, b: f64, fas: f64| stund(s, a, b, 0.45) * (62. + 15. * sv(s - a + fas, 1.15)) - 11. * puls(s, a - 0.25, a + 0.1);
    let x = t - m.t0("2x") + X2; let g = t - m.t0("g6"); let g8 = t - m.t0("g8"); let h = t - m.t0("h2");
    if t < m.t0("f1") { [vink(x, 3.65, 6.1, 0.), vink(x, 4.75, 6.1, 0.35)] }
    else { [vink(h, 1.0, 5.8, 0.), vink(g, 2.9, 4.3, 0.35) + vink(g8, 0.4, 4.2, 0.35) + vink(h, 1.0, 5.8, 0.35)] }
}
/// tyget i en bildruta, i grader medurs: hela tröjans sväng kring kragen, fållens böj, ärmarna och deras yttre halva
#[derive(Clone, Copy, Default)]
struct Tyg { svang: f64, fall: f64, arm: [f64; 2], mudd: [f64; 2] }
/// Tyget släpar efter det som bär det: fyra dämpade pendlar som knuffas av kragens acceleration (plats: läget, vinkeln, hur fritt den hänger).
/// Räknas om från 2 s bakåt i varje bildruta, så att rutan bara beror på t
fn tyget(m: &M, t: f64, plats: impl Fn(f64) -> Option<([f64; 2], f64, f64)>) -> Tyg {
    const DT: f64 = 1. / 90.; const N: i64 = 180;
    let lage = |i: i64| { let t = t + i as f64 * DT; plats(t).map(|p| (p, m.slag_vid(t).0.id)) };
    let mut z = [[0f64; 2]; 4];      // [grader, grader/s]: svängen, fållen, vänster ärm, höger ärm
    let hz = [1.0, 1.7, 2.0, 1.85]; let damp = [0.32, 0.42, 0.5, 0.48]; let langd = [170., 120., 75., 75.];
    let (mut fore, mut nu) = (lage(-N - 1), lage(-N)); let mut borjat = false;
    for i in -N..0 {
        let efter = lage(i + 1);
        if let Some(((p, v, fri), id)) = nu {
            // över ett klipp räknas ingen knuff: kroppen kan flytta sig några px där
            let a = match (fore, efter) { (Some(((q, ..), i0)), Some(((r, ..), i1))) if (i0 == id || id == "2x") && (i1 == id || id == "2x") => [0, 1].map(|k| kl(-3500., 3500., (q[k] - 2. * p[k] + r[k]) / (DT * DT))), _ => [0.; 2] };
            let [vill_v, vill_h] = armarna(m, t + i as f64 * DT); let bris = 2.5 * fri * sv(t + i as f64 * DT, 0.45);
            let mal = [bris, 0.6 * bris, vill_v - 9. * fri, -vill_h + 9. * fri];
            if !borjat { for k in 0..4 { z[k] = [mal[k], 0.]; } borjat = true; }
            for k in 0..4 {
                let g = (v + z[0][0] + [0., 0., 37.8, -37.8][k] + if k > 0 { z[k][0] } else { 0. }).to_radians();      // delens riktning: (−sin, cos)
                let knuff = (g.cos() * a[0] + g.sin() * a[1]) / langd[k] * if k == 0 { fri } else { 1. };
                let w = 2. * PI * hz[k];
                z[k][1] += DT * (w * w * (mal[k] - z[k][0]) - 2. * damp[k] * w * z[k][1] + knuff.to_degrees()); z[k][0] += DT * z[k][1];
            }
        }
        (fore, nu) = (nu, efter);
    }
    let slapp = |v: f64, max: f64| max * (v / max).tanh();      // mjukt tak
    Tyg { svang: slapp(z[0][0], 26.), fall: slapp(z[1][0], 13.), arm: [2, 3].map(|k| slapp(z[k][0], 95.)), mudd: [2, 3].map(|k| slapp(-0.11 * z[k][1], 34.)) }
}
/// en del av tröjan böjd i smala band tvärs över mittlinjen (startpunkt p, lutning v), som led() i ella.rs. leder: (grader, [från, till])
fn bojd<'a>(namn: &str, del: Svgr<'a>, p: [f64; 2], v: f64, leder: &[(f64, [f64; 2])]) -> Svgr<'a> {
    const STEG: f64 = 6.; const UNDER: f64 = 5.;
    if leder.iter().all(|l| l.0.abs() < 0.05) { return del; }
    let (fran, till) = leder.iter().fold((f64::MAX, f64::MIN), |a, l| (a.0.min(l.1[0]), a.1.max(l.1[1])));
    let vid = |s: f64| leder.iter().map(|&(g, [a, b])| g.to_radians() * mjuk((s - a) / (b - a))).sum::<f64>();
    let inne = mul(vrid(-v), flytt(-p[0], -p[1]));
    let n = ((till - fran) / STEG).round() as usize;
    // band 0 är raka delen före böjen, n + 1 raka delen efter. Skarven mellan två band går längs vinkelns mitt, så att de varken överlappar
    // i innerböjen eller glipar i ytterböjen. Varje band går UNDER px in under nästa (ca 2 px i bild), annars lyser ljusa skarvar igenom
    let g = |i: usize| if i == 0 { 0. } else { vid(if i <= n { fran + STEG * (i as f64 - 0.5) } else { till }) };
    let (mut x, mut y) = (0., fran);
    let ut: Vec<_> = (0..=n + 1).map(|i| {
        let (d, c) = g(i).sin_cos(); let s = fran + STEG * i.saturating_sub(1) as f64;
        let (uppat, nedat) = (if i == 0 { 0. } else { g(i) - g(i - 1) }, if i > n { 0. } else { g(i + 1) - g(i) });
        let rakt = i == 0 || i > n; let k = 0.5 * (uppat + nedat) / STEG;
        let bredd = |inat: bool| if rakt { 1500. } else if inat { (0.9 / k.abs()).min(450.) } else { 450. };
        let (l, r) = (-bredd(k > 1e-6), bredd(k < -1e-6));
        let (a, b) = (if i == 0 { -3000. } else { s }, if i == 0 { fran + UNDER } else if i > n { 3000. } else { s + STEG + UNDER });
        let (ta, tb) = (-(0.5 * uppat).tan(), (0.5 * nedat).tan());
        let form = format!("M{l:.2} {:.3} L{r:.2} {:.3} L{r:.2} {:.3} L{l:.2} {:.3}Z", a + l * ta, a + r * ta, b + r * tb, b + l * tb);
        let bm = if i == 0 { flytt(0., 0.) } else { [c, d, -d, c, x + d * s, y - c * s] };
        if !rakt { x -= d * STEG; y += c * STEG; }
        let id = format!("troja-{namn}-{i}"); let url = format!("url(#{id})");
        svgr!(<g transform={ms(bm)}><clipPath id={id}><path d={form} /></clipPath><g clip-path={url}><g transform={ms(inne)}>{del.clone()}</g></g></g>)
    }).collect();
    svgr!(<g transform={ms(mul(flytt(p[0], p[1]), vrid(v)))}>{ut}</g>)
}
/// tröjan i tre lager, i bildens px (900 × 566)
fn trojan<'a>(ctx: &FFramesContext<'a, '_>, g: Tyg) -> Svgr<'a> {
    let im = |n: &str| ctx.get_image(n).map(|im| svgr!(<image href={im.href()} width="900" height="566" />));
    // ärmens insida är avklippt mot kroppen i bilden: när ärmen lyfts syns den, och får linje och vit kant (resten av den gamla kanten klipps bort)
    let arm = |n: &str, spegel: f64| { let tr = format!("translate({} 0) scale({spegel} 1)", if spegel < 0. { 900. } else { 0. }); let (id, url) = (format!("klipp-{n}"), format!("url(#klipp-{n})"));
        svgr!(<g><path transform={tr.clone()} d="M286 180 L267 202 L256 285 L190 338" fill="none" stroke="#FFFFFF" stroke-width="34" stroke-linejoin="round" stroke-linecap="round" />
            <clipPath id={id}><path transform={tr.clone()} d="M0 0 H330 V205 L256 307 L200 352 V566 H0Z" /></clipPath><g clip-path={url}>{im(&format!("{n}.png"))}</g>
            <path transform={tr} d="M286 180 L267 202 L256 288" fill="none" stroke="#2A7C80" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" /></g>) };
    svgr!(<g>{bojd("v", arm("troja-arm-v", 1.), [276., 122.], 37.8, &[(g.arm[0], [0., 190.]), (g.mudd[0], [130., 300.])])}
        {bojd("h", arm("troja-arm-h", -1.), [624., 122.], -37.8, &[(g.arm[1], [0., 190.]), (g.mudd[1], [130., 300.])])}
        {bojd("k", svgr!(<g>{im("troja-kropp.png")}</g>), KRAGE, 0., &[(g.fall, [70., 500.])])}</g>)
}
/// halsöppningen i bildens px: ner till framkragens överkant. I handen ritas den (HALS, med lite marginal) bakom klöven och resten (FRAM) framför,
/// så att tröjan hänger på klöven, som sticker upp ur halsen
const HALS: &str = "M352 14 C362 72 402 108 450 108 C498 108 538 72 548 14 V-400 H352Z";
const FRAM: &str = "M-900 -900 H1800 V1500 H-900Z M367 26 C373 62 408 95 450 95 C492 95 527 62 533 26 L550 -6 V-400 H350 V-6Z";
/// tröjan som bärs, i världen: på hornen, i luften och i handen. del: hela, eller klippt till HALS eller FRAM
fn trojan_buren<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, till: Mat, del: Option<&'static str>) -> Svgr<'a> {
    let Some(([x, y], v, _)) = kragen(m, t) else { return Svgr::empty() };
    let g = tyget(m, t, |t| kragen(m, t));
    let plats = [flytt(x, y), vrid(v + g.svang), skala(TROJ_S, TROJ_S), flytt(-KRAGE[0], -KRAGE[1])].into_iter().fold(till, mul);
    let Some(d) = del else { return svgr!(<g transform={ms(plats)}>{trojan(ctx, g)}</g>) };
    let (id, url) = if d == HALS { ("hals", "url(#hals)") } else { ("halsfram", "url(#halsfram)") };
    svgr!(<g transform={ms(plats)}><clipPath id={id}><path d={d} clip-rule="evenodd" /></clipPath><g clip-path={url}>{trojan(ctx, g)}</g></g>)
}
/// älgen håller tröjan i kragen, från fångsten till kastet
fn i_handen(m: &M, t: f64) -> bool { t >= m.t0("2x") + FANGAR - X2 && t < m.t0("2g") + SLAPP - 1e-6 }

// ---- i älgens rigg (som i s/) ----
fn i_riggen<'a>(x: f64, inre: Svgr<'a>) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)">
        <g transform={format!("translate(960 1000) scale({ES}) translate(-512 {})", -ella::FOTTER)}>{inre}</g></g>)
}
fn figuren((f, p): &Fp) -> String {
    let b = &p.bas;
    format!("translate({:.2} {:.2}) rotate({:.3} 512 {})", b.x, b.lyft - p.golv.first().copied().unwrap_or(0.), f.luta + b.luta + 2. * b.rikt, ella::FOTTER)
}

/// tutan vid munnen, med armen som håller i munstycket. vand: −1 bak och fram (rullen mot mulen), 1 rätt. ut: hur långt remsan är utrullad, 0–1.
/// at: −1 åt vänster i bild, 1 åt höger. v: vinkeln uppåt. ner: 0 vid munnen, 1 framför magen så att ansiktet syns. kind: runda kinder, 0–1
#[allow(clippy::too_many_arguments)]
fn tutan<'a>(ctx: &FFramesContext<'a, '_>, x: f64, fp: &Fp, vand: f64, ut: f64, at: f64, v: f64, ner: f64, kind: f64) -> Svgr<'a> {
    const B: f64 = 250.; const B2: f64 = 460.;      // bredden i riggpx: ihoprullad och utrullad
    let im = |n: &str, w: f64, h: f64| ctx.get_image(n).map(|im| svgr!(<image href={im.href()} width={w} height={h} />));
    let inre = if ut <= 0.02 {
        let k = B / 560.; let bak = (1. - vand) / 2.;
        svgr!(<g transform={format!("translate({:.2} {:.2}) scale({:.4} {k:.4}) translate(-280 -252)", -0.475 * B - 14. * bak, 40. * bak, k * if vand.abs() < 0.06 { 0.06 } else { vand })}>{im("tuta.png", 560., 320.)}</g>)
    } else {
        let k = B2 / 1400.; let spets = mix(860., 0., ut);      // spetsens plats i den utrullade bildens px
        let rull = 1. + 1.1 * (1. - ut);                       // rullen är större ju mindre som är utrullat
        svgr!(<g transform={format!("scale({k:.4}) translate(-1379 -161)")}>
            <clipPath id="remsa"><rect x={spets + 90.} y="-50" width="1400" height="400" /></clipPath>
            <g clip-path="url(#remsa)">{im("tuta-remsa.png", 1400., 255.)}</g>
            <g transform={format!("translate({spets:.1} 0) translate(110 200) scale({rull:.3}) translate(-110 -200)")}>{im("tuta-spets.png", 182., 255.)}</g>
            {im("tuta-mun.png", 1400., 255.)}</g>)
    };
    // var en punkt i ansiktet hamnar när kroppen sträcks och huvudet lyfts (som i ella.rs)
    let b = &fp.1.bas; let ans = |x: f64, y: f64| [512. + (1. + b.bred) * (x + 36. * b.rikt - 512.), ella::FOTTER + (fp.0.strack + b.strack) * (y - 10. * b.upp - ella::FOTTER) + b.sank];
    let mun = ans(511., 498.); let [k0, k1] = [ans(340., 450.), ans(678., 450.)];
    // armen: roten i kroppens kant, klöven under munstycket
    let arm = ctx.get_image("arm-tut.png").map(|im| svgr!(<g transform="translate(268 652) rotate(-168) scale(1.08) translate(-300 -515)"><image href={im.href()} width="1026" height="1024" /></g>));
    let kinder = (kind > 0.01).then(|| svgr!(<g fill="#E8876F" stroke="#8C4326" stroke-opacity={0.45 * kind} stroke-width="4"><ellipse cx={k0[0]} cy={k0[1]} rx={34. + 18. * kind} ry={22. + 20. * kind} /><ellipse cx={k1[0]} cy={k1[1]} rx={34. + 18. * kind} ry={22. + 20. * kind} /></g>));
    i_riggen(x, svgr!(<g transform={figuren(fp)}>{kinder}<g transform={format!("translate({:.2} {:.2}) translate(512 0) scale({} 1) translate(-512 0)", mun[0] - 511. - 40. * at * ner, mun[1] - 502. + 84. * ner, -at)}>
        <g transform={format!("translate({:.2} 508) rotate({v:.2})", 512. - 16.)}>{inre}</g>{arm}</g></g>))
}
/// små vita pustar som far ut från en punkt i älgens rigg: a s efter pusten, åt hållet [dx, dy]
fn pust<'a>(x: f64, fp: &Fp, [px, py]: [f64; 2], [dx, dy]: [f64; 2], a: f64) -> Svgr<'a> {
    if !(0. ..0.9).contains(&a) { return Svgr::empty(); }
    // ett litet moln: olika fart, storlek och riktning
    const MOLN: [[f64; 3]; 5] = [[1., 0.05, 24.], [0.72, -0.42, 17.], [0.78, 0.45, 19.], [0.45, -0.12, 15.], [1.22, 0.3, 12.]];
    let moln: Vec<Svgr<'a>> = MOLN.map(|[fart, sprid, r]| { let u = a / 0.9; let ut = fart * (1. - (1. - u).powi(3));
        svgr!(<circle cx={px + ut * (dx - sprid * dy)} cy={py + ut * (dy + sprid * dx)} r={r * (0.45 + 0.75 * u.sqrt())} fill="#FFFFFF" stroke="#CDBCE4" stroke-width="3" opacity={0.95 * stund(u, 0., 1., 0.3)} />) }).to_vec();
    i_riggen(x, svgr!(<g transform={figuren(fp)}>{moln}</g>))
}
/// topparna av det som redan ligger i väskan sticker upp över kanten. i: 0 tulpanen, 1 tröjan, 2 tåget, 3 tutan. ner: px nedåt
fn topp<'a>(ctx: &FFramesContext<'a, '_>, i: usize, vx: f64, ner: f64) -> Svgr<'a> {
    let y = 712. + ner;
    match i { 0 => bild(ctx, "tulpan.png", [320., 560.], vx - 150., y + 108., 128., -12., [1., 1.], 1.), 1 => bild(ctx, "troja.png", [560., 352.], vx - 40., y + 70., 200., 9., [1., 1.], 1.),
        2 => bild(ctx, "tag.png", [560., 253.], vx + 78., y + 48., 190., -6., [1., 1.], 1.), _ => bild(ctx, "tuta.png", [560., 320.], vx + 184., y + 40., 130., 0., [1., 1.], 1.) }
}
fn i_vaskan<'a>(sak: Vec<Svgr<'a>>) -> Svgr<'a> { svgr!(<g><clipPath id="kanten"><rect x="-1000" y="0" width="4000" height="800" /></clipPath><g clip-path="url(#kanten)">{sak}</g></g>) }
/// tröjans tyg när den far ur väskan till bordet (samma båge som i ute()) och vinkar där. Den står på fållen, så bara ärmarna rör sig
fn pa_bordet(m: &M, t: f64, mal: [f64; 2]) -> Tyg {
    let start = m.t0("g6") + UPP[1];
    let g = tyget(m, t, |t| (t >= start).then(|| { let u = kl(0., 1., (t - start) / 0.9); ([mix(190., mal[0], u), mix(MARK - 20., mal[1], u) - 4. * 700. * u * (1. - u)], 0., 0.) }));
    Tyg { svang: 0., fall: 0., ..g }
}
/// remsan rullar ut och in igen, tl från tutet
fn remsan(tl: f64) -> f64 { e(tl, 0., 0.24) * (1. - e(tl, 0.75, 1.15)) }

const ARM_UPP: f64 = 0.7;                 // s in i f1 då ärmen sticker upp ur väskan, och då hela tröjan kommer
const TROJ_UPP: f64 = 5.35;
const GISS_S: f64 = 1.35 * TROJ_S;        // tröjan lite större än i handen när bara en bit av den syns
/// bara höger ärm: axeln i (x, y), hela tröjan vriden v grader och ärmen lyft så många grader. Resten av tröjan göms av kanten (bilden eller väskan)
fn armen<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], v: f64, lyft: f64, mudd: f64) -> Svgr<'a> {
    let plats = [flytt(x, y), vrid(v), skala(GISS_S, GISS_S), flytt(-624., -122.)].into_iter().fold(flytt(0., 0.), mul);
    svgr!(<g filter="url(#boil-a)"><g transform={ms(plats)}>{trojan(ctx, Tyg { arm: [0., -lyft], mudd: [0., mudd], ..Tyg::default() })}</g></g>)
}
/// röken från tåget i kanten till vänster, före tåget: k är hur mycket det tuffar
fn rok_i_kanten<'a>(t: f64, k: f64) -> Svgr<'a> {
    if k <= 0.01 { return Svgr::empty(); }
    // två varv: först alla kanter, sedan alla fyllningar, så att tussarna blir ett moln och inte ringar
    let varv: Vec<Svgr<'a>> = [(5., "#CDBCE4"), (0., "#FFFFFF")].into_iter().flat_map(|(kant, farg)| (0..5).map(move |i| { let u = (t / 1.44 * 1.3 + i as f64 / 5.).fract();
        svgr!(<circle cx={-40. + 230. * u} cy={700. - 210. * u + 14. * sv(u + 0.2 * i as f64, 1.)} r={((20. + 40. * u) * k * stund(u, 0., 1., 0.25) + kant).max(0.)} fill={farg} />) })).collect();
    svgr!(<g>{varv}</g>)
}
/// ett blad som singlar ner och lägger sig: a när det kommer, landar 1,9 s senare
fn blad<'a>(s: f64, a: f64, x0: f64, x1: f64, y1: f64, i: f64, bort: f64) -> Svgr<'a> {
    if s < a { return Svgr::empty(); }
    let u = kl(0., 1., (s - a) / 1.9); let k = 1. - u * u;
    let (x, y, v) = (mix(x0, x1, 1. - (1. - u) * (1. - u)) + 70. * sv(s - a, 0.55) * k, mix(150., y1, u), 40. * sv(s - a + 0.2, 0.55) * k - 14. + 40. * i * u);
    svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({:.1})", x - bort, y - 0.06 * bort, v - 0.4 * bort)}><path d="M-58 6 C-34 -30 22 -34 60 -4 C26 28 -30 30 -58 6Z" fill="#4CB04A" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round" style="paint-order:stroke" />
        <path d="M-58 6 C-34 -30 22 -34 60 -4 C26 28 -30 30 -58 6Z M-46 5 Q4 -8 48 -3" fill="#4CB04A" stroke="#2E7D3A" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" /></g>)
}

// ---- kakan och tåget ----
/// kakan i 3x: [mitten x, underkanten y, vridning, höjden 0–1, lutning]
fn kakan(s: f64) -> Option<[f64; 5]> {
    let vid = VX + 370. + KAKA_R + 4.;
    let x = if s < 1.5 { mix(2160., vid, s / 1.5) } else { mix(vid, KAKA_X, 1. - (1. - kl(0., 1., (s - 1.5) / 1.1)).powi(2)) };
    let v = ((x - KAKA_X) / KAKA_R).to_degrees();
    // vinglar som ett mynt: lutar mer och mer, runt, runt, fortare och fortare, och ligger
    let u = kl(0., 1., (s - 2.5) / (FLOPP - 2.5)); let fas = 2. * PI * (1.2 * u + 2.6 * u * u * u);
    let hojd = 1. - (1. - 0.30) * (0.55 * u * u + 0.45 * u.powi(6)) - 0.10 * fas.sin().abs() * (PI * u).sin();
    Some([x, FOT, v, hojd, 9. * fas.sin() * (PI * u).sin()])
}
fn kakbild<'a>(m: &M, ctx: &FFramesContext<'a, '_>, [x, fot, v, hojd, luta]: [f64; 5]) -> Svgr<'a> {
    let b = 2. * KAKA_R; let tjock = 26. * e(1. - hojd, 0.25, 0.7);
    let rund = |dy: f64, fram: bool| svgr!(<g transform={format!("translate({x:.2} {:.2}) rotate({luta:.2}) scale(1 {hojd:.4}) translate(0 {})", fot - dy, -KAKA_R)}>
        {if fram { bild(ctx, "kaka.png", [560., 558.], 0., 0., b, v, [1., 1.], 1.) } else { svgr!(<circle r={KAKA_R - 4.} fill="#B5702F" stroke="#FFFFFF" stroke-width="9" />) }}</g>);
    svgr!(<g>{m.skugga(x, fot - 2., KAKA_R * mix(0.5, 1.02, 1. - hojd), 10., 0.15)}{(tjock > 1.).then(|| rund(0., false))}{rund(tjock, true)}</g>)
}
/// tågets mitt i 4x, och älgens
fn taget(s: f64) -> f64 { mix(-420., 800., 1. - (1. - kl(0., 1., s / 2.3)).powf(1.6)) + 130. * e(s, 3.35, 4.1) + 50. * e(s, 6.5, 6.85) }
fn undan(s: f64) -> f64 { HEMMA + 130. * e(s, 2.9, 3.7) + 50. * e(s, 5.9, 6.25) }
/// tåget på hjulen med foten i y: skakar lite när det kör, hjulen snurrar och röken puffar. at: hur fort det går, 0–1
#[allow(clippy::too_many_arguments)]
fn tagbild<'a>(m: &M, ctx: &FFramesContext<'a, '_>, x: f64, fot: f64, b: f64, t: f64, fart: f64, sk: [f64; 2]) -> Svgr<'a> {
    let h = b * 253. / 560.; let y = fot - 4. * sv(t, 5.).abs() * fart;
    let v = (x / (0.06 * b)).to_degrees();
    let hjul: Vec<Svgr<'a>> = [0.111, 0.294, 0.547, 0.70, 0.857].map(|u| svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({v:.1})", (u - 0.5) * b, -0.172 * h)}><path d={format!("M0 {:.2} v{:.2}", -0.026 * b, -0.018 * b)} stroke="#D9A877" stroke-width={0.011 * b} stroke-linecap="round" /></g>)).to_vec();
    let rok: Vec<Svgr<'a>> = (0..4).map(|i| { let u = (t / 1.44 * 2. + i as f64 / 4.).fract(); svgr!(<circle cx={0.337 * b - 130. * u * fart} cy={-h - 8. - 88. * u} r={12. + 17. * u} fill="#FFFFFF" stroke="#CDBCE4" stroke-width="3" opacity={0.95 * fart * stund(u, 0., 1., 0.3)} />) }).collect();
    svgr!(<g>{m.skugga(x, fot - 2., b * 0.48, 10., 0.15)}<g transform={format!("translate({x:.2} {y:.2}) scale({:.3} {:.3})", sk[0], sk[1])}>{rok}{bild(ctx, "tag.png", [560., 253.], 0., -h / 2. + 6., b, 0., [1., 1.], 1.)}{hjul}</g></g>)
}

// ---- T:et på kalaset ----
/// märket med ansikte, som motorns (market.rs), men i världen: motorns eget sitter alltid i hörnet. Mitten i 0, 0 och radien 105
fn t_market<'a>(ctx: &FFramesContext<'a, '_>, t: f64, blick: f64, mun: f64, hatt: bool) -> Svgr<'a> {
    const BU: f64 = 0.78 * 512. / 660. * 160. / 512.;
    let [hx, hy, r, hh] = [0., -215. * BU, 40. * BU, 50. * BU];
    let blundar = (t * 0.3125).fract() > 0.953; let k = 1. - blick.abs();
    let oga = |sida: f64| { let (ex, ey) = (hx + sida * hh + 0.22 * r * blick, hy);
        svgr!(<g><ellipse cx={ex + sida * 0.45 * r} cy={ey + 1.25 * r} rx={0.5 * r} ry={0.3 * r} fill="#FF8FA3" opacity="0.75" /><ellipse cx={ex} cy={ey} rx={r} ry={r * if blundar { 0.12 } else { 1. }} fill="#231A16" />
            <circle cx={ex - 0.32 * r * k + 0.4 * r * blick} cy={ey - 0.35 * r * k} r={0.4 * r} fill="#fff" opacity={if blundar { 0. } else { 1. }} /></g>) };
    let my = hy + 2.1 * r;
    let munnen = if mun <= 0.05 { svgr!(<path d={format!("M{} {y} Q{hx} {} {} {y}", hx - 0.95 * r, my + 0.82 * r, hx + 0.95 * r, y = my - 0.18 * r)} fill="none" stroke="#231A16" stroke-linecap="round" stroke-width={0.36 * r} />) }
        else { let (top, h) = (my - 0.3 * r, (0.35 + 1.25 * mun) * r);
            svgr!(<g><path d={format!("M{} {top} Q{hx} {} {} {top} Q{} {b} {hx} {b} Q{} {b} {} {top}Z", hx - 1.15 * r, top + 0.15 * r, hx + 1.15 * r, hx + r, hx - r, hx - 1.15 * r, b = top + h)} fill="#231A16" /><ellipse cx={hx} cy={top + 0.72 * h} rx={0.55 * r} ry={0.3 * r} fill="#FF7E8E" /></g>) };
    svgr!(<g><circle cy="5" r="108" fill="#5A3714" opacity="0.07" /><circle cy="3" r="106" fill="#5A3714" opacity="0.10" /><circle r="105" fill="#FFFFFF" /><circle r="100" fill="#FAF7F1" />
        <circle r="96" fill="none" stroke="#A06E3C" stroke-opacity="0.14" stroke-width="1.6" />
        {ctx.get_image("bokstav.png").map(|im| svgr!(<image href={im.href()} x="-80" y="-80" width="160" height="160" />))}{oga(-1.)}{oga(1.)}{munnen}{hatt.then(|| t_hatten(ctx))}</g>)
}
/// hatten på märkets överkant, lite på sned
fn t_hatten<'a>(ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { bild(ctx, "hatt.png", [301., 412.], 26., -138., 76., 12., [1., 1.], 1.) }
/// T:ets toner på kalaset, i filmens sekunder
fn t_toner(m: &M) -> [f64; 4] { [m.t0("g5") + TITTAR_UPP + 0.45, m.t0("g5b") + 1.6, m.t0("g8") + 2.0, m.t0("h2") + 3.8] }
/// var T:et är i världen när det har lämnat hörnet: [x, y, skala, grader]
fn t_plats(m: &M, t: f64) -> Option<[f64; 4]> {
    let s = t - m.t0("g5") - HOPPAR_NER;
    if s < 0. { return None; }
    let gung = 3. * sv(t, 0.4);
    if t >= m.t0("h2") - 0.3 { let u = t - m.t0("h2"); return Some([T_X, mix(760., T_Y, e(u, 0.55, 0.95)) - 26. * puls(u, 0.9, 1.2) - 26. * t_hopp(m, t), T_S, gung]); }
    let u = s / 1.0;      // ur hörnet i en båge ner bakom bordet
    if u < 1. { let [hx, hy] = [960. + (195. - 960.) / 0.85, 470. + (180. - 540.) / 0.85]; return Some([mix(hx, T_X, e(u, 0., 1.)), mix(hy, 790., u * u) - 4. * 130. * u * (1. - u), mix(1. / 0.85, T_S, u), 16. * (PI * u).sin()]); }
    let u = t - m.t0("g5") - TITTAR_UPP;
    Some([T_X, mix(790., T_Y, e(u, 0., 0.4)) - 24. * puls(u, 0.35, 0.65) - 26. * t_hopp(m, t), T_S, gung])
}
/// de små skutten: på tonerna, när sakerna landar, och högt när det tutar
fn t_hopp(m: &M, t: f64) -> f64 {
    let g6 = t - m.t0("g6");
    t_toner(m).iter().map(|a| puls(t - a, 0., 0.4) + 0.6 * puls(t - a, 0.45, 0.8)).sum::<f64>() + [LANDAR[0], LANDAR[1], LANDAR[2]].iter().map(|a| 0.6 * puls(g6 - a, 0., 0.35)).sum::<f64>() + 1.9 * puls(t - m.t0("g7") - TUT_2, 0.05, 0.5) + 1.2 * puls(t - m.t0("g7b"), 0.25, 0.65) + 1.2 * puls(t - m.t0("g7b"), 0.75, 1.15) + puls(t - m.t0("g8"), 1.1, 1.5)
}
/// s in i g6 då sakerna hoppar ur väskan, och 0,9 s senare landar
const UPP: [f64; 4] = [0.5, 1.8, 3.1, 4.4];
const LANDAR: [f64; 4] = [1.4, 2.7, 4.0, 5.3];
/// hela kalaset gungar och skuttar till: hopp i px för det som står på bordet, nummer i
fn bordsskutt(m: &M, t: f64, i: f64) -> f64 { 30. * bage(t - m.t0("g7") - TUT_2, 0.08 + 0.03 * i, 0.42 + 0.03 * i) }

pub struct T;
impl T {
    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // bromsar, och hatten fortsätter. Tittar upp på den, knycker den rätt och vinkar
            "a1" => { if s < 2.6 { let (x, (f, mut p)) = springer(s, UTE_H, HEMMA, 2.6, 0.5, None, t); p.bas.luta += 6. * puls(s, 2.1, 2.75); (x, min((f, p), "overraskad", e(s, 2.35, 2.5)), None) }
                else { let upp = stund(s, 2.55, 3.6, 0.15); let hej = stund(s, HEJ - 0.1, HEJ + 1.45, 0.15);
                    let fp = ser(min(min(star_fp(0., [0., 0.], t), "overraskad", 1. - e(s, 3.4, 3.55)), "jatteglad", hej + stund(s, 8.75, 9.8, 0.15)), [-3., -15.], upp);
                    // hälsar: ett litet huk, ett litet skutt och en stor vink
                    let (f, mut p) = vinka(fp, s - HEJ, stund(s, HEJ, HEJ + 1.6, 0.25));
                    p.bas.lyft -= 38. * puls(s, HEJ, HEJ + 0.5); p.bas.luta += 3. * sv(s - HEJ, 0.9) * stund(s, HEJ + 0.4, HEJ + 1.6, 0.3);
                    p.bas.upp += 0.45 * upp; p.bas.strack += -0.05 * puls(s, 3.1, 3.4) + 0.05 * puls(s, 3.35, 3.7) - 0.05 * puls(s, HEJ - 0.25, HEJ + 0.05) - 0.04 * puls(s, HEJ + 0.45, HEJ + 0.85);
                    // efter frågan: en stolt blick upp mot hatten, så att tofsen gungar, och ett fniss
                    let svar = stund(s, 7.95, 8.9, 0.2); let (f, mut p) = ser(min((f, p), "mallig", svar), [0., -14.], svar); p.bas.upp += 0.4 * svar; p.bas.luta += 2.5 * sv(s, 1.6) * stund(s, 7.95, 9.6, 0.2);
                    fniss(&mut p, s, stund(s, 8.8, 9.6, 0.2));
                    (HEMMA, (f, p), None) } }
            // tulpanen: luktar, nosen rycker, och atjo
            "1x" => {
                let lukt = stund(s, 0.2, 1.5, 0.25); let ta_sats = e(s, 1.9, ATJO - 0.1) * (1. - e(s, ATJO, ATJO + 0.1)); let nys = puls(s, ATJO, ATJO + 0.45);
                let fp = star_fp(0., [0., 10. * (1. - e(s, 0.1, 0.3))], t);
                let fp = min(min(min(fp, "sover", stund(s, 0.25, 1.45, 0.15)), "klurig", stund(s, 1.55, 2.0, 0.12)), "forvanad", stund(s, 2.0, ATJO, 0.12));
                let fp = min(min(fp, "overraskad", stund(s, ATJO - 0.1, 4.6, 0.08)), "sover", 0.); let nyser = stund(s, ATJO - 0.05, ATJO + 0.42, 0.04);
                let upp = stund(s, 3.35, 4.9, 0.2);
                let fp = ser(min(fp, "jatteglad", e(s, 4.6, 4.75)), [4., -15.], upp);
                let (f, mut p) = fram_haller(blaser(fp, nyser), [156., 104.], lukt, false);
                p.bas.klapp += 26.; p.sak_v = 4. * sv(s, 0.6) + 16. * nys;
                p.bas.strack += 0.035 * lukt * sv(s, 0.9).abs() + 0.07 * ta_sats - 0.12 * nys + 0.05 * puls(s, 5.0, 5.35) - 0.04 * puls(s, 4.75, 5.05);
                p.bas.upp += 0.5 * ta_sats - 0.6 * nys + 0.4 * upp; p.bas.x += 5. * sv(s, 6.) * stund(s, 1.55, 2.0, 0.1);
                (HEMMA, (f, p), Some(&TULPAN))
            }
            // tröjan på hornen
            "2c" => { let (x, fp) = if s < 2.0 { springer(s, UTE_V, HEMMA, 2.0, 0.45, None, t) } else { (HEMMA, star_fp(0., [0., 0.], t)) }; (x, min(fp, "jatteglad", 1.), None) }
            "2x" => { let s = s + X2;
                let bl = lin(s, &[(4.1, 0.), (4.3, -1.), (4.95, -1.), (5.15, 1.), (5.8, 1.), (6.0, 0.)]); let upp = stund(s, 5.95, 6.75, 0.2);
                let fp = star_fp(0.4 * bl - 0.3 * stund(s, 0., 1.2, 0.2), [-10. * stund(s, 0., 1.2, 0.2), -6. * stund(s, 0., 1.2, 0.2)], t);
                let fp = min(min(min(min(fp, "jatteglad", 1. - e(s, 1.3, 1.5)), "mallig", stund(s, 2.0, 3.7, 0.15)), "overraskad", stund(s, 4.1, 6.3, 0.12)), "jatteglad", e(s, 6.3, 6.45));
                let fp = ser(fp, [15. * bl, -7. * bl.abs() - 15. * upp], e(s, 4.1, 4.25));
                let (f, mut p) = bas(vinka(fp, s - 0.1, stund(s, 0.1, 1.9, 0.3)), |f, p| R.nicka(f, p, s - 2.3, 1.3, 2.));
                p.bas.upp += 0.4 * upp;
                // tar av tröjan: ett litet huk, sträcker på sig med huvudet åt sidan så att den far upp, och fångar den i handen
                p.bas.strack += -0.06 * puls(s, 6.05, 6.45) + 0.05 * puls(s, 6.38, 6.85) - 0.03 * puls(s, FANGAR, FANGAR + 0.4); p.bas.luta -= 5. * puls(s, 6.3, 6.95);
                let lyfter = e(s, 6.3, 6.8); if lyfter <= 0. { return Some(Some((HEMMA, (f, p), None))); }
                let har = s >= FANGAR;
                let (f, mut p) = haller(ser((f, p), [-11., 2.], stund(s, 6.7, 7.5, 0.15)), 50. + 10. * (1. - e(s, FANGAR, FANGAR + 0.35)) - 9. * puls(s, FANGAR, FANGAR + 0.5), lyfter, v);
                if !har { p.bas.hall[0] = 0.; }
                (HEMMA, (f, p), har.then_some(&TROJA))
            }
            // kakan: älgen springer efter, följer den med hela huvudet och pustar ut
            "3x" => {
                if s < 0.9 { return Some(None); }
                let d = 1.9; const VID: f64 = 1560.;
                if s < 0.9 + d { let (x, (f, mut p)) = springer(s - 0.9, UTE_H, VID, d, 0.5, None, t); p.bas.luta += 6. * puls(s, 2.3, 2.9); (x, min((f, p), "overraskad", 1.), None) }
                else { let u = kl(0., 1., (s - 2.5) / (FLOPP - 2.5)); let fas = 2. * PI * (1.2 * u + 2.6 * u * u * u); let runt = stund(s, 2.9, FLOPP, 0.2);
                    let (f, mut p) = star_fp(-0.35 - 0.2 * fas.cos() * runt, [0., 0.], t);
                    let fp = min(min((f, { p.bas.luta += 3.5 * fas.sin() * runt; p.bas.upp -= 0.25 * runt; p }), "overraskad", 1. - e(s, FLOPP + 0.45, FLOPP + 0.6)), "jatteglad", e(s, FLOPP + 0.6, FLOPP + 0.75));
                    let (f, mut p) = ser(fp, [-13. + 4. * fas.cos() * runt, 9. + 4. * fas.sin() * runt], 1.);
                    p.bas.lyft -= 16. * puls(s, FLOPP + 0.02, FLOPP + 0.3); p.bas.strack += 0.045 * puls(s, 5.2, 5.6) - 0.05 * puls(s, 5.55, 6.1); (VID, (f, p), None) }
            }
            // kakan får stanna hemma: ner på golvet, en liten knuff, och älgen vinkar
            "3g" => {
                let har = s < 1.25; let kx = knuffad(s); let titt = kl(-1., 1., (kx - HEMMA) / 420.);
                let fp = star_fp(if har { -0.2 } else { 0.4 * titt }, [0., 0.], t);
                let fp = ser(min(min(fp, "ledsen", stund(s, 0.1, 2.9, 0.2)), "jatteglad", e(s, 3.2, 3.4)), if har { [-10., -4.] } else { [14. * titt, 7.] }, 1. - e(s, 4.4, 4.6));
                let (f, mut p) = haller(fp, 50. - 8. * e(s, 0.9, 1.2) + 12. * puls(s, KNUFF - 0.25, KNUFF + 0.35), 1. - e(s, 2.5, 2.8), v);
                if !har { p.bas.hall[0] = 0.; }
                p.bas.luta -= 4. * puls(s, KNUFF - 0.3, KNUFF + 0.3); p.bas.strack -= 0.04 * puls(s, 1.0, 1.5);
                let (f, p) = vinka((f, p), s - 3.2, stund(s, 3.2, 5.2, 0.3));
                (HEMMA, (f, p), har.then_some(&KAKA))
            }
            // bara ärmen syns, älgen är utanför bild
            "2y" => return Some(None),
            // det tuffar någonstans: älgen lystrar och ser dit
            "4q" => { let k = e(s, 0.55, 0.8); let (f, mut p) = ser(min(min(star_fp(-0.5 * k, [0., 0.], t), "overraskad", stund(s, 0.5, 1.4, 0.12)), "nyfiken", e(s, 1.4, 1.55)), [-14., 2.], k); p.bas.strack += 0.04 * puls(s, 0.5, 0.95); (HEMMA, (f, p), None) }
            // vem vinkar ur väskan? Älgen ser på ärmen, hoppar till när tröjan kommer upp och fnissar
            "f1" => { let k = e(s, ARM_UPP, ARM_UPP + 0.3); let lut = stund(s, 2.9, TROJ_UPP - 0.2, 0.4);
                let fp = min(min(min(star_fp(-0.45, [0., 0.], t), "nyfiken", k * (1. - e(s, TROJ_UPP, TROJ_UPP + 0.1))), "overraskad", stund(s, TROJ_UPP, TROJ_UPP + 0.9, 0.12)), "jatteglad", e(s, TROJ_UPP + 0.9, TROJ_UPP + 1.05));
                let (f, mut p) = ser(fp, [-14., 5.], 1.); p.bas.luta -= 5. * lut; p.bas.lyft -= 26. * puls(s, TROJ_UPP + 0.05, TROJ_UPP + 0.45); fniss(&mut p, s, stund(s, 7.0, 8.5, 0.2)); (HEMMA, (f, p), None) }
            // baklänges in, med blicken åt vänster
            "4b" => { if s < 0.7 { return Some(None); }
                let bl = ([-14., 3.], 1.);
                if s < 2.7 { let g = gang(s - 0.7, HEMMA, UTE_V, 2.0, 0.4, 0.2, 112.5, 1.); let u = gang(2.0 - (s - 0.7), HEMMA, UTE_V, 2.0, 0.4, 0.2, 112.5, 1.); (u.0, ser(min(g.3, "nyfiken", 1.), bl.0, bl.1), None) }
                else { (HEMMA, ser(min(star_fp(-0.5, [0., 0.], t), "nyfiken", 1.), bl.0, bl.1), None) } }
            // tåget: två steg bakåt, ett litet steg till, och tåget gör likadant
            "4x" => {
                let steg = stund(s, 2.9, 3.7, 0.1) + stund(s, 5.9, 6.25, 0.08);
                let fp = min(min(min(star_fp(-0.5 * (1. - e(s, 7.0, 7.3)), [0., 0.], t), "overraskad", stund(s, 0.4, 5.5, 0.15)), "klurig", stund(s, 5.5, 6.9, 0.15)), "jatteglad", e(s, 6.9, 7.05));
                let kam = stund(s, 5.35, 5.8, 0.12);
                let (f, mut p) = ser(fp, [-13. * (1. - kam), 8. * (1. - kam)], 1. - e(s, 7.4, 7.6));
                p.bas.lyft -= 15. * sv(s - 2.9, 1.25).abs() * steg; p.bas.luta += 2.5 * steg; for i in 0..2 { p.bas.ben[i] += [9., -9.][i] * sv(s - 2.9, 1.25) * steg; }
                fniss(&mut p, s, stund(s, 7.0, 8.4, 0.2)); (undan(s), (f, p), None)
            }
            // tutan bak och fram: helt säker på sin sak
            "5c" => { let (x, fp) = if s < 1.9 { let g = gang(s, UTE_H, BLAS_X, 1.9, 0.2, 0.5, 130., 1.); (g.0, g.3) } else { (BLAS_X, star_fp(0., [0., 0.], t)) };
                let (f, mut p) = min(fp, "mallig", 1.); p.bas.gang = 0.; (x, blashand((f, p), 0), None) }
            "5x" => {
                let blas = stund(s, PFFF - 0.05, PFFF + 0.6, 0.05).max(stund(s, TUT - 0.05, TUT + 0.55, 0.05)); let andas = stund(s, 0.6, PFFF, 0.12).max(stund(s, TUT - 0.75, TUT, 0.12)); let ut = puls(s, PFFF, PFFF + 0.7) + puls(s, TUT, TUT + 0.5);
                let ner = stund(s, 2.1, 4.7, 0.2);
                let fp = min(min(star_fp(-0.25, [0., 0.], t), "mallig", 1. - e(s, 0.45, 0.6)), "skeptisk", stund(s, 2.1, 4.6, 0.12));
                let fp = min(min(fp, "overraskad", stund(s, 0.5, 2.05, 0.1) + stund(s, 4.6, VAND + 0.2, 0.12) + stund(s, TUT - 0.75, 7.95, 0.1)), "jatteglad", stund(s, VAND + 0.4, TUT - 0.8, 0.12) + e(s, 7.95, 8.1));
                let (f, mut p) = ser(fp, [-11., 12.], ner.max(stund(s, TUT + 0.05, 7.8, 0.1)));
                p.bas.strack += 0.06 * andas - 0.06 * ut; p.bas.bred += 0.04 * andas; p.bas.upp += 0.4 * andas;
                p.bas.lyft -= 52. * bage(s, TUT + 0.06, TUT + 0.5); p.bas.strack -= 0.05 * puls(s, TUT + 0.48, TUT + 0.8);
                fniss(&mut p, s, stund(s, 8.0, 9.6, 0.2));
                (BLAS_X, blaser(blashand((f, p), 0), blas), None)
            }
            // väskan börjar rulla: älgen ser ner på den och efter den
            "f2" => { let vx = self.vaskan_x(m, t); let bl = kl(-1., 1., (vx - HEMMA) / 500.); let borjar = e(s, 2.7, 2.9);
                let fp = min(min(star_fp(0.5 * bl, [0., 0.], t), "jatteglad", stund(s, 1.8, 2.7, 0.15)), "overraskad", e(s, 2.8, 2.95));
                let (f, mut p) = ser(fp, [13. * bl, 7. - 3. * (1. - borjar)], 1.); p.bas.strack -= 0.04 * puls(s, 2.75, 3.1); p.bas.lyft -= 18. * puls(s, 2.8, 3.1); (HEMMA, (f, p), None) }
            // gapar rakt in i kameran, och springer efter
            "f3" => if s < 1.7 { let (f, mut p) = ser(min(star_fp(0.4 * (1. - e(s, 0.1, 0.3)) + 0.4 * e(s, 1.35, 1.6), [0., 0.], t), "overraskad", 1.), [13. * (1. - e(s, 0.1, 0.3) + e(s, 1.35, 1.55)), 0.], 1.); p.bas.strack += 0.03 * puls(s, 0.2, 0.6) - 0.06 * puls(s, 1.3, 1.75); (HEMMA, (f, p), None) }
                    else { let (x, fp) = springer(s - 1.7, HEMMA, UTE_H + 60., 1.6, 0., None, t); (x, min(fp, "jatteglad", 1.), None) },
            // väskan först, älgen efter, andfådd
            "g1" => if s < 1.2 { return Some(None) } else if s < 3.4 { let (x, fp) = springer(s - 1.2, -330., AX, 2.2, 0.5, None, t); (x, fp, None) }
                    else { let (f, mut p) = min(star_fp(0.35 * e(s, 4.3, 4.6), [12. * e(s, 4.3, 4.6), 0.], t), "jatteglad", 1.); p.bas.strack += 0.022 * sv(s, 1.9) * stund(s, 3.2, 5.0, 0.2); (AX, (f, p), None) },
            "g2" => { let (f, p) = ser(min(min(star_fp(0.45, [0., 0.], t), "overraskad", stund(s, -1., 2.4, 0.15)), "ledsen", e(s, 2.6, 2.8)), [13., 5.], 1.); (AX, (f, p), None) }
            // vem fyller år? Ser åt vänster och höger, skakar på huvudet, och följer T:et med blicken
            "g5" => {
                let bl = lin(s, &[(0.5, 0.), (0.8, -1.), (1.5, -1.), (1.8, 1.), (2.6, 1.), (2.8, 0.), (HOPPAR_NER, 0.), (HOPPAR_NER + 0.1, -0.7), (HOPPAR_NER + 0.95, 1.), (20., 1.)]);
                let upp = stund(s, HOPPAR_NER, HOPPAR_NER + 0.8, 0.15);
                let fp = min(min(star_fp(0.45 * bl, [0., 0.], t), "nyfiken", stund(s, 0.5, HOPPAR_NER, 0.15)), "overraskad", stund(s, HOPPAR_NER, TITTAR_UPP + 0.5, 0.12));
                let fp = ser(min(fp, "jatteglad", e(s, TITTAR_UPP + 0.6, TITTAR_UPP + 0.75)), [14. * bl, 2. - 13. * upp], 1.);
                let (f, mut p) = bas(fp, |f, p| R.skaka_huvud(f, p, s - 4.1, 1.5, 2.)); p.bas.lyft -= 40. * puls(s, TITTAR_UPP + 0.6, TITTAR_UPP + 1.0); (AX, (f, p), None)
            }
            "g5b" | "g7b" => (AX, min(star_fp(0.5, [13., 0.], t), "jatteglad", 1.), None),
            // sakerna: ser efter dem, och tutan landar i handen
            "g6" => { let k = [0, 1, 2].iter().map(|&i| stund(s, UPP[i] + 0.35, UPP[i] + 1.25, 0.2)).sum::<f64>().min(1.); let i_handen = s >= LANDAR[3];
                let (f, mut p) = haller(ser(min(star_fp(mix(-0.35, 0.45, k), [0., 0.], t), "jatteglad", 1.), [mix(-11., 13., k), -4.], 1. - e(s, 5.4, 5.6)), 50. - 7. * puls(s, LANDAR[3], LANDAR[3] + 0.3), e(s, 4.4, 4.8), m.f.ting[4].v);
                if !i_handen { p.bas.hall[0] = 0.; } (AX, (f, p), i_handen.then_some(&TUTA)) }
            // blåser över bordet
            "g7" => { let andas = stund(s, 0.2, TUT_2, 0.12); let ut = puls(s, TUT_2, TUT_2 + 0.5);
                let fp = min(min(star_fp(0.35, [12., 0.], t), "overraskad", stund(s, 0.35, 1.9, 0.1)), "jatteglad", e(s, 1.9, 2.05));
                let (f, mut p) = fp; p.bas.strack += 0.05 * andas - 0.05 * ut; p.bas.upp += 0.3 * andas; fniss(&mut p, s, stund(s, 2.0, 3.4, 0.2)); (AX, blaser(blashand((f, p), 1), stund(s, TUT_2 - 0.05, TUT_2 + 0.5, 0.05)), None) }
            "g8" => { let g = sv(s, 0.77); let k = stund(s, 0.2, 4.2, 0.3); let (f, mut p) = haller(min(star_fp(0.1, [0., 0.], t), "jatteglad", 1.), 54. + 10. * g * k, 1., m.f.ting[4].v);
                let (f, mut p2) = bas((f, { p.bas.luta += 5. * g * k; p.bas.lyft -= 18. * g.abs() * k; p }), |f, p| R.satt(f, p, 1, 60. - 10. * g, k)); p2.bas.strack += 0.02 * g.abs() * k; (AX, (f, p2), Some(&TUTA)) }
            "h2" => (AX, vinka(haller(min(star_fp(0., [0., 0.], t), "jatteglad", stund(s, 0.3, 3.4, 0.3)), 50., 1., m.f.ting[4].v), s - 0.7, stund(s, 0.7, 6.0, 0.4)), Some(&TUTA)),
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 {
        if m.ute(t) { return fard(t - m.t0("g1"), -760., 190., 2.0, 0., 0.7); }
        let s = t - m.t0("f2") - AKER; if s <= 0. { VX } else { VX + 2100. * (s / 2.6).min(1.).powf(1.7) }
    }
}
/// kakans mitt i 3g när den har släppts
fn knuffad(s: f64) -> f64 { mix(905., 985., e(s, 1.25, 1.75)) + 1300. * kl(0., 1., (s - KNUFF) / 2.0).powf(1.25) }
/// armen som håller tutan ritas av tutan(): figurens egen göms bakom kroppen. i: 0 vänster i bild, 1 höger
fn blashand((f, mut p): Fp, i: usize) -> Fp { p.bas.armar[i] = 53. - f.armar[i]; p.bas.fram[i] = 0.; (f, p) }
/// blåser: rund mun och hopknipna ögon
fn blaser((mut f, p): Fp, k: f64) -> Fp { if k > 0.5 { f.sov = 1.; f.glad = [0.; 2]; } (f, p) }

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan).
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-pa-kalas", "04-kritan-ritar-en-bokstav", "05-bokstaven-te", "06-bara-saker-pa-te-far-folja", "07-vad-letar-algen-efter", "08-en-tulpan", "09-prosit-algen", "10-borjar-tulpan-pa-te", "11-ja-tulpan-borjar-pa-te", "12-tulpanen-ligger-i-vaskan", "13-vad-hamtar-algen-nu", "14-vem-ar-det-som-vinkar", "15-en-troja", "17-ja-troja-borjar-ocksa-pa-te", "18-trojan-ligger-i-vaskan", "19-vad-ar-det-som-rullar", "20-en-kaka", "21-borjar-kaka-pa-te", "22-nej-kaka-borjar-pa-ka", "23-kakan-far-stanna-hemma", "25-vad-kommer-dar", "26-namen-taget-foljer-efter-algen", "27-ett-tag", "29-taget-ligger-i-vaskan", "24-vad-fattas-har", "31-vad-gor-algen-nu", "32-men-den-ar-ju-bak-och-fram", "33-sa-hogt-det-lat", "34-en-tuta", "36-tutan-ligger-i-vaskan", "14-vem-ar-det-som-vinkar", "15-en-troja", "44-vaskan-ar-full", "45-oj-vaskan-aker-ivag", "46-nu-springer-algen-till-kalaset", "47-framme", "48-men-bordet-ar-tomt", "49-kakan-ar-ju-hemma", "50-kritan-ritar-nagot-pa-te", "51-hmm", "52-vad-blir-det", "53-en-tarta", "54-tarta-borjar-pa-te", "55-tack-kritan", "56-vem-ar-det-som-fyller-ar", "57-ar-det-algen", "58-det-ar-te", "59-grattis-te", "38-tulpan", "39-troja", "40-tag", "60-och-en-tuta", "61-nu-ar-det-kalas", "62-bokstaven-te", "38-tulpan", "39-troja", "40-tag", "41-tuta", "42-tarta", "43-alla-borjar-pa-te", "63-hej-da-algen", "64-hej-da-te"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("a1", HEJ + 0.05, "alg-hej/alg-hej-1", 0.62), ("a1", 8.3, "alg-hihi/alg-hihi-1", 1.12), ("a4", 3.1, "alg-aha/alg-aha-1", 0.77), ("1a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("2i", 0.5, "alg-hihi/alg-hihi-2", 1.01), ("3a", 0.3, "alg-hmm/alg-hmm-2", 1.00), ("3g", 2.4, "alg-hmpf/alg-hmpf-2", 0.69), ("4q", 0.65, "alg-oj/alg-oj-2", 0.94), ("4i", 0.5, "alg-hihi/alg-hihi-3", 1.76), ("f1", 7.15, "alg-hihi/alg-hihi-1", 1.12), ("h2", 1.72, "alg-hej/alg-hej-1", 0.62)];

impl Bokstav for T {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-t", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { T::vaskan_x(self, m, t) }
    fn lock(&self, m: &M, t: f64) -> f64 { if m.ute(t) { e(t, m.t0("g6"), m.t0("g6") + 0.45) } else { m.lock(t) } }
    /// tåget kör inne i väskan: den darrar, och rullar i väg
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] { let s = t - m.t0("f2"); let k = stund(s, 2.6, 12., 0.4) * if m.ute(t) { 1. - e(t - m.t0("g1"), 1.6, 2.0) } else { 1. }; [0.8 * sv(t, 5.5) * k, 5. * sv(t, 2.8).abs() * k] }
    fn small(&self, m: &M) -> Vec<f64> { [("3x", 1.5), ("5x", TUT + 0.24)].map(|(id, s)| m.t0(id) + s).to_vec() }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { let [a, b, c, _] = t_toner(m); vec![(a, 1, false), (b, 1, false), (c, 1, false)] }      // hej då-tonen är motorns
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id { "1x" => Some([HEMMA, 500., 1.42]), "2x" => Some([HEMMA, 484., 1.34]), "2y" => Some([490., 610., 1.6]), "f1" => Some([850., 590., 1.32]), "2d" => Some([1045., 560., 2.0]), "5x" => Some([1130., 520., 1.25]), "g5b" => Some([T_X, 420., 2.0]), "g7" => Some([1155., 520., 1.14]), "g7b" => Some([T_X, 430., 2.0]), _ => None }
    }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        // på kalaset är märket ute ur hörnet: motorns eget göms ovanför bilden, kommer ner till arket (h1) och åker upp igen
        let g5 = t - m.t0("g5"); let h1 = t - m.t0("h1"); let h2 = t - m.t0("h2");
        if g5 >= HOPPAR_NER { return Min { hopp: 900. * (1. - e(h1, -0.35, 0.3)) + 900. * e(h2, -0.2, 0.45), blick: Some(0.), ..Min::default() }; }
        // otåligt varje gång en sak landar i väskan
        let landat: f64 = [1, 2, 4, 5].iter().map(|&i| stund(t - m.landar(i), 0.1, 1.0, 0.2)).sum();
        let vantar = if id == "g5" { e(s, 1.0, 6.4) } else { 0. };      // det är ju jag!
        let kalas = if id == "f3" { 30. * puls(s, 1.5, 1.9) + 20. * puls(s, 1.95, 2.3) } else { 0. };
        Min { hopp: kalas + 26. * sv(s, 1.1).abs() * vantar + 14. * sv(t, 2.2).abs() * landat, vick: (6. * landat + 15. * vantar) * sv(t, 1.9), blick: match id { "5b" => Some(sv(s, 0.45)), "2y" => Some(-0.5), "4q" | "4b" => Some(-0.9), "3b" => Some(0.9), "f2" => Some(kl(-1., 1., (T::vaskan_x(self, m, t) - 300.) / 900.)), "g5" => Some(0.6), _ => None }, ..Min::default() }
    }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        // i helbilden sitter hatten på sidan, så att tårtan och ordet får plats ovanför
        if t >= m.t0("h1") - 0.6 { bild(ctx, "hatt.png", [301., 412.], 86., -112., 62., 40., [1., 1.], 1.) } else { Svgr::empty() }
    }

    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i { 1 => [34. * (3. * PI * u).sin() * k, -40. * k, 170. * u + 16. * (4. * PI * u).sin() * k],      // singlar ner med blomman uppåt
            2 => [0., -9000., 0.],      // motorns stela bild göms: tröjan i luften ritas i hemma()
            4 => [0., 0., 170. * u - 14. * k], _ => [0., 0., 60. * u] }
    }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        let ut = |hz: f64, tid: f64| if s > 0. { sv(s, hz) * (1. - kl(0., 1., s / tid)) } else { 0. };
        match i { 1 => [0., 0., 9. * ut(0.9, 1.2)], 2 => [0., 0., 8. * ut(1.9, 1.3)], 4 => [26. * ut(0.75, 1.5), 0., 0.], 5 => [0., 0., 6. * ut(2.6, 0.8)], _ => [0.; 3] }
    }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { (i == 4).then_some(("leksakstut-4", 0.35)) }

    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let [lyft, v] = hatten(m, t);
        let hatt = if lyft < 1. && v.abs() < 0.5 { plagg } else { ctx.get_image("hatt.png").map(|im| svgr!(<image href={im.href()} x="435" y="70.5" width="150.5" height="206" />)).unwrap_or_else(Svgr::empty) };
        let hatt = svgr!(<g transform={format!("translate(0 {:.2}) rotate({v:.2} 510 262)", -lyft)}>{hatt}</g>);
        // tröjan sitter över hatten, med tofsen upp ur halsen, och när den är i handen ritas halsen här, bakom klöven (framsidan i hemma())
        let i_luften = m.slag_vid(t).0.id == "2g" && t >= m.t0("2g") + SLAPP;
        let (false, Some(([kx, ky], ..)), Some((x, fp, _))) = (i_luften, kragen(m, t), m.algen(t)) else { return hatt };
        let till = invers(huvud_hand(x, &fp).0); let lyft = pkt(till, [kx, ky])[1] - 101.;
        let tofsen = (t < m.t0("2x") + FANGAR - X2 && lyft > -40.).then(|| svgr!(<g><clipPath id="tofs"><path transform={format!("translate(0 {:.2})", lyft + 4.)} d="M481 92 C483 107 496 119 512 119 C528 119 541 107 543 92 L562 84 V-90 H462 V84Z" /></clipPath><g clip-path="url(#tofs)" transform="translate(0 -4)">{hatt.clone()}</g></g>));
        svgr!(<g>{hatt}{trojan_buren(m, ctx, t, till, i_handen(m, t).then_some(HALS))}{tofsen}</g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        // bladen från rabatten ligger kvar tills tulpanen är i väskan
        let b = t - m.t0("1b");
        let bort = 3400. * kl(0., 1., (t - m.t0("2a") - 0.5) / 1.6).powi(2);      // älgen springer ut åt vänster, och bladen far med
        if b > 0. && t < m.t0("2b") { l.bak.push(blad(b, 0.6, 2050., 1560., GOLVKANT + 40., 0., bort)); l.fram.push(blad(b, 1.1, 2050., 1700., MARK + 80., 1., bort)); }
        // det som redan ligger i väskan syns över kanten, och trycks ner när locket stängs
        // i f1 duckar de, och kommer upp igen när tröjan gör det
        let f1 = t - m.t0("f1"); let ner = 110. * e(t - m.t0("f2"), 0.9, 1.2) + if id == "f1" { 110. * e(f1, 0.1, 0.45) * (1. - e(f1, TROJ_UPP + 0.05, TROJ_UPP + 0.45)) } else { 0. };
        if ner < 109. { l.i_vaskan.push(i_vaskan([1, 0, 2, 3].into_iter().filter(|&i| t >= m.t0(["1i", "2i", "4i", "5i"][i]) && !(id == "f1" && i == 1 && f1 > 0.45)).map(|i| topp(ctx, i, VX, ner)).collect())); }
        if i_handen(m, t) { l.fram.push(svgr!(<g filter="url(#boil-a)">{trojan_buren(m, ctx, t, flytt(0., 0.), Some(FRAM))}</g>)); }
        match id {
            "2g" if s >= SLAPP - 1e-6 => { let tr = svgr!(<g filter="url(#boil-a)">{trojan_buren(m, ctx, t, flytt(0., 0.), None)}</g>); if s < SLAPP + 0.5 * FLYG { l.fram.push(tr); } else { l.i_vaskan.push(tr); } }
            // ärmen in i kanten till vänster, vinkar, drar sig undan en bit, vinkar igen, och försvinner
            "2y" => { let inne = e(s, 0.3, 0.7) * (1. - 0.45 * stund(s, 2.7, 3.3, 0.2)) * (1. - e(s, 5.0, 5.35)); let vink = stund(s, 0.6, 2.8, 0.25) + stund(s, 3.1, 5.1, 0.25);
                l.fram.push(armen(ctx, [mix(-340., -126., inne), 660.], 5., 69. + 17. * sv(s, 1.15) * vink, 12. * sv(s - 0.16, 1.15) * vink)); }
            "4b" => l.fram.push(rok_i_kanten(t, stund(s, 2.4, 3.6, 0.3) + stund(s, 4.2, 6.6, 0.4))),
            "f1" => { const K: f64 = 768.;      // väskans framkant
                let arm = stund(s, ARM_UPP, TROJ_UPP - 0.05, 0.3); let vink = stund(s, ARM_UPP + 0.2, 2.7, 0.25) + stund(s, 3.2, TROJ_UPP - 0.2, 0.25);
                if arm > 0. { l.i_vaskan.push(i_vaskan(vec![armen(ctx, [VX + 10., mix(K + 190., K + 26., arm)], -66., 74. + 17. * sv(s, 1.15) * vink, 12. * sv(s - 0.16, 1.15) * vink)])); }
                let upp = e(s, TROJ_UPP, TROJ_UPP + 0.35) * (1. - 0.75 * e(s, 8.05, 8.45)) ; if s >= TROJ_UPP { let v = stund(s, TROJ_UPP + 0.3, 8.1, 0.3); let g = |fas: f64| 60. * v + 15. * sv(s + fas, 1.15) * v;
                    let plats = [flytt(VX + 10., mix(K + 30., K - 190., upp) - 14. * puls(s, TROJ_UPP + 0.3, TROJ_UPP + 0.6)), vrid(3. * sv(s, 0.6) * v), skala(GISS_S, GISS_S), flytt(-450., -14.)].into_iter().fold(flytt(0., 0.), mul);
                    l.i_vaskan.push(i_vaskan(vec![svgr!(<g filter="url(#boil-a)"><g transform={ms(plats)}>{trojan(ctx, Tyg { arm: [g(0.), -g(0.35)], ..Tyg::default() })}</g></g>)])); } }
            "3x" => if let Some(k) = kakan(s) { l.fram.push(kakbild(m, ctx, k)); },
            "3g" if s >= 1.25 => { let u = kl(0., 1., (s - 1.25) / 0.45); let x = knuffad(s); let y = mix(m.f.ting[2].slapp[1] + KAKA_R, FOT, u * u) - 26. * bage(s, 1.7, 1.95);
                l.fram.push(kakbild(m, ctx, [x, y, ((x - 985.) / KAKA_R).to_degrees() + m.f.ting[2].v * (1. - u), 1., 0.])); }
            "4x" => { let fart = (taget(s + 0.03) - taget(s - 0.03)) / 0.06 / 500.; l.fram.push(tagbild(m, ctx, taget(s), FOT, TAG_B, t, kl(0., 1., fart), [1., 1.])); }
            "1x" => if let Some((x, fp, _)) = m.algen(t) { l.fram.push(pust(x, &fp, [440., 520.], [-120., 40.], 1.5 * (s - ATJO))); l.fram.push(pust(x, &fp, [584., 520.], [120., 40.], 1.5 * (s - ATJO))); },
            "5c" => if let Some((x, fp, _)) = m.algen(t) { l.fram.push(tutan(ctx, x, &fp, -1., 0., -1., 0., 1., 0.)); },
            "5x" => if let Some((x, fp, _)) = m.algen(t) {
                let ner = 1. - stund(s, 0.4, 2.2, 0.25) - stund(s, 5.75, 8.1, 0.25);
                let kind = stund(s, PFFF - 0.45, PFFF + 0.55, 0.15) + stund(s, TUT - 0.45, TUT + 0.5, 0.15);
                l.fram.push(tutan(ctx, x, &fp, mix(-1., 1., e(s, VAND, VAND + 0.35)), remsan(s - TUT), -1., 0., ner, kind));
                l.fram.push(pust(x, &fp, [262., 508.], [-130., -20.], s - PFFF)); },
            _ => {}
        }
        l
    }

    fn ute_bak<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, _t: f64) -> Svgr<'a> {
        let mut d = String::new();      // prickarna som hemma
        for j in 0..11 { for i in 0..19 { d += &format!("M{} {}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", -260 + 132 * i + 66 * (j % 2), 736 - 88 * j); } }
        svgr!(<g><rect x="-2000" y="-2000" width="6000" height={2000. + GOLVKANT} fill={m.f.vagg} /><path d={d} fill="#FFFFFF" opacity="0.42" />
            <rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill={m.f.golv} /><path d={format!("M-2000 {GOLVKANT} H4000")} stroke={m.f.list} stroke-width="7" stroke-linecap="round" /></g>)
    }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        l.bak.push(vimplar(t));
        // T:et bakom bordet
        if let Some([x, y, k, v]) = t_plats(m, t) {
            let mun = t_toner(m).iter().map(|a| puls(t - a, -0.04, 0.3)).fold(stund(t - m.t0("g7"), TUT_2 + 0.1, 5.4, 0.15) * 0.8, f64::max);
            let hatt = t >= m.t0("g5") + HOPPAR_NER + 1.0;
            let blick = if id == "g6" { -0.6 } else if id == "g5b" || id == "g7b" { 0. } else { -0.45 };
            l.bak.push(svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({k:.4})")}>{t_market(ctx, t, blick, mun, hatt)}</g>));
        }
        // bordet, närmare oss än älgen
        l.bak.push(svgr!(<g>{m.skugga(1480., 1026., 520., 16., 0.13)}{ctx.get_image("bord.png").map(|im| svgr!(<image href={im.href()} x="950" y="553" width="1060" height="477" preserveAspectRatio="none" />))}</g>));
        // sakerna ur väskan: i en hög båge över älgen till bordet
        let g6 = t - m.t0("g6");
        let gung = |i: f64| 3.2 * sv(t + 0.13 * i, 0.77) * stund(t - m.t0("g8"), 0.2, 4.2, 0.3);
        for (i, mal, b) in [(0usize, [1482., DUK + 4.], 128.), (1, [1868., DUK + 22.], 250.), (2, [1440., DUK + 58.], 230.)] {
            let a = g6 - UPP[i]; if a < 0. { continue; }
            let u = kl(0., 1., a / 0.9); let duns = puls(a, 0.9, 1.2); let sk = 0.85 + 0.15 * u;
            let (x, y) = (mix(190., mal[0], u), mix(MARK - 20., mal[1], u) - 4. * 700. * u * (1. - u) - bordsskutt(m, t, i as f64));
            let [sx, sy] = [sk * (1. + 0.08 * duns), sk * (1. - 0.1 * duns)]; let v = if u < 1. { [-14., 10., -8.][i] * (PI * u).sin() } else { gung(i as f64) };
            let sak = match i {
                0 => svgr!(<g transform={format!("rotate({v:.2} {x:.1} {y:.1})")}>{(u >= 1.).then(|| m.skugga(x, mal[1] - 2., 40., 7., 0.14))}{bild(ctx, "tulpan.png", [320., 560.], x, y - b * 0.875 * sy, b * 1.0, 0., [sx, sy], 1.)}</g>),
                1 => svgr!(<g transform={format!("rotate({v:.2} {x:.1} {y:.1}) translate({x:.2} {y:.2}) scale({sx:.3} {sy:.3})")}>{(u >= 1.).then(|| m.skugga(0., -2., 74., 8., 0.14))}<g transform={format!("scale({:.4}) translate(-450 -566)", b / 900.)}>{trojan(ctx, pa_bordet(m, t, mal))}</g></g>),
                _ => { let kor = e(a, 1.0, 2.0); tagbild(m, ctx, x + 206. * kor, y, b, t, stund(a, 0.95, 2.0, 0.2), [sx, sy]) }
            };
            if u < 0.14 { l.i_vaskan.push(sak); } else { l.mellan.push(sak); }
        }
        // de som väntar på sin tur sticker upp över kanten
        if g6 > 0.42 && t < m.t0("h1") { let ner = 110. * (1. - e(g6, 0.42, 0.6)); l.i_vaskan.insert(0, i_vaskan([1, 0, 2, 3].into_iter().filter(|&i| g6 < UPP[i]).map(|i| topp(ctx, i, 190., ner)).collect())); }
        // tutan: upp ur väskan och ner i handen
        let a = (g6 - UPP[3]) / 0.9;
        if (0. ..1.).contains(&a) { let tg = &m.f.ting[4]; let h = tg.hand; let mal = [h[0] - HEMMA + AX, h[1]];
            let sak = sakbild(ctx, tg, mix(190., mal[0], a), mix(MARK - 105., mal[1], a) - 4. * 230. * a * (1. - a), TUTA.w * TUTA.skala * ES, tg.v * a - 20. * (PI * a).sin(), [0.85 + 0.15 * a, 0.85 + 0.15 * a]);
            if a < 0.3 { l.i_vaskan.push(sak); } else { l.fram.push(sak); } }
        if id == "g7" { if let Some((x, fp, _)) = m.algen(t) { l.fram.push(tutan(ctx, x, &fp, 1., remsan(s - TUT_2), 1., 0., 1. - stund(s, 0.05, 2.2, 0.25), stund(s, TUT_2 - 0.45, TUT_2 + 0.5, 0.15))); } }
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s;
        let kort = |fil: &str, t: f64, vol: f64, langd: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}"), "t": t, "vol": vol, "langd": langd, "fade": 0.2 });
        let tuff = |a: f64, b: f64, vol: f64| matta("effekter/tuff-leksak/tuff-leksak-1.m4a", a, b, vol, 0.25, 0.3);
        let mut l = vec![];
        // hatten: bromsen, knycken
        l.extend([fx("hopp-mjuk-1", at("a1", 2.3), 0.5), fx("pop-2", at("a1", 2.8), 0.5), fx("pop-1", at("a1", 3.6), 0.5)]);
        l.push(fx("hopp-mjuk-1", at("a1", HEJ + 0.05), 0.35));
        // tulpanen
        l.extend([matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("1a", 1.8), at("1c", 0.4), 0.10, 0.5, 0.5), kort("prassel-buske/prassel-buske-1.m4a", at("1b", 0.2), 0.5, 1.4), fx("sax-klipp-1", at("1b", 1.9), 0.5)]);
        l.extend([fx("nos-1", at("1x", 0.35), 0.5), fx("nos-1", at("1x", 1.6), 0.35), fx("nysning-1", at("1x", ATJO - 0.45), 0.6), fx("pop-2", at("1x", ATJO + 0.55), 0.5), fx("pop-1", at("1x", 5.25), 0.45)]);
        // tröjan
        l.extend([fx("garderob-knarr-1", at("2b", 0.1), 0.45), fx("galgar-1", at("2b", 1.3), 0.4), kort("flagg-fladder/flagg-fladder-1.m4a", at("2b", 2.2), 0.35, 1.0)]);
        l.extend([3.8, 4.9, 5.7].map(|s| kort("flagg-fladder/flagg-fladder-1.m4a", at("2x", s - X2), 0.3, 0.7))); l.push(fx("fniss-4", at("2x", 6.4 - X2), 0.6));
        // ärmen i kanten, och ur väskan
        l.extend([("2y", 0.7), ("2y", 3.2), ("f1", 0.9), ("f1", 3.3), ("f1", 5.7)].map(|(id, s)| kort("flagg-fladder/flagg-fladder-1.m4a", at(id, s), 0.3, 1.1)));
        l.extend([fx("pop-2", at("2y", 0.4), 0.4), fx("pop-2", at("f1", ARM_UPP + 0.05), 0.4), fx("boing-2", at("f1", TROJ_UPP), 0.45)]);
        // kakan
        l.extend([matta("effekter/rull/rull-1.m4a", at("3b", 0.2), at("3x", 1.5), 0.5, 1.6, 0.05), fx("dunk-1", at("3x", 1.5), 0.7), kort("rull/rull-1.m4a", at("3x", 1.55), 0.3, 1.0)]);
        l.extend([(2.95, 0.4), (3.45, 0.36), (3.8, 0.32), (4.05, 0.28), (4.25, 0.24), (4.42, 0.2)].map(|(s, v)| fx("dunk-1", at("3x", s), v))); l.push(fx("duns-3", at("3x", FLOPP), 0.7)); l.push(fx("puff-2", at("3x", 5.55), 0.45));
        l.extend([fx("duns-2", at("3g", 1.7), 0.6), kort("rull/rull-1.m4a", at("3g", KNUFF), 0.45, 2.0)]);
        // tåget
        l.extend([tuff(at("4q", 0.2), at("4q", 1.9), 0.2), tuff(at("4a", 1.9), at("4b", 1.3), 0.25), tuff(at("4b", 2.4), at("4b", 3.8), 0.3), tuff(at("4b", 4.2), at("4x", 2.3), 0.4), fx("leksakstut-4", at("4x", 2.35), 0.5), tuff(at("4x", 3.35), at("4x", 4.15), 0.4), tuff(at("4x", 6.45), at("4x", 6.9), 0.4), fx("leksakstut-4", at("4x", 6.95), 0.5), fx("fniss-6", at("4x", 7.1), 0.6)]);
        // tutan
        l.extend([fx("puff-2", at("5b", 1.1), 0.25), fx("puff-3", at("5b", 2.2), 0.3), fx("gasp-1", at("5x", 0.3), 0.5), fx("puff-3", at("5x", PFFF), 0.9), fx("swoosh-3", at("5x", VAND), 0.35), fx("gasp-2", at("5x", TUT - 0.7), 0.5)]);
        l.extend([fx("kalastuta-1", at("5x", TUT), 0.5), fx("papperstuta-rulle-1", at("5x", TUT), 0.3), fx("pop-3", at("5x", TUT + 0.24), 0.6), fx("fniss-5", at("5x", 8.0), 0.6), fx("pop-1", at("5x", 9.35), 0.4)]);
        l.push(kort("kalastuta/kalastuta-1.m4a", m.landar(5) + 0.15, 0.2, 0.18));
        // väskan åker
        l.extend([tuff(at("f2", 2.6), at("f3", 1.0), 0.32), matta("effekter/vagn-rull/vagn-rull-2.m4a", at("f2", AKER), at("f3", 0.4), 0.35, 0.3, 0.8), fx("gasp-1", at("f2", 2.9), 0.5)]);
        // kalaset
        l.extend([tuff(at("g1", 0.), at("g1", 1.9), 0.3), fx("boing-2", at("g5", HOPPAR_NER), 0.5), fx("swoosh-1", at("g5", HOPPAR_NER + 0.1), 0.35), fx("pling-3", at("g5", TITTAR_UPP + 0.25), 0.4), fx("jippi-4", at("g5", TITTAR_UPP + 1.7), 0.5)]);
        for i in 0..4 { l.push(fx(&format!("boing-{}", i + 1), at("g6", UPP[i]), 0.5)); if i < 3 { l.push(fx(&format!("duns-{}", i + 1), at("g6", LANDAR[i]), 0.5)); } } l.push(fx("lampa-klick-3", at("g6", 0.15), 0.7)); l.push(fx("pop-3", at("g6", LANDAR[3]), 0.6));
        l.extend([tuff(at("g6", UPP[2] + 0.95), at("g6", UPP[2] + 2.0), 0.35), fx("kalastuta-2", at("g7", TUT_2), 0.5), fx("papperstuta-rulle-1", at("g7", TUT_2), 0.3), fx("duns-2", at("g7", TUT_2 + 0.45), 0.4), fx("fniss-7", at("g7", 2.0), 0.6), fx("fniss-5", at("g7b", 0.3), 0.4), fx("jippi-4", at("g8", 1.6), 0.6)]);
        l
    }
}
/// vimplarna: två bågar högt på väggen, ovanför det kritan ritar
fn vimplar<'a>(t: f64) -> Svgr<'a> {
    const FARG: [&str; 4] = ["#EE6B4D", "#F7C52E", "#2FA8A0", "#F5A9B8"];
    let bagar: Vec<Svgr<'a>> = [[-330., 960.], [960., 2250.]].iter().enumerate().map(|(b, [x0, x1])| {
        let p = |u: f64| [mix(*x0, *x1, u), -120. + 4. * 78. * u * (1. - u)];
        let flaggor: Vec<Svgr<'a>> = (0..9).map(|i| { let u = (i as f64 + 0.5) / 9.; let [x, y] = p(u); let v = (4. * 78. * (1. - 2. * u) / (x1 - x0)).atan().to_degrees() + 2.2 * sv(t + 0.21 * i as f64, 0.33);
            svgr!(<path transform={format!("translate({x:.1} {y:.1}) rotate({v:.2})")} d="M-38 0 H38 L4 76 Q0 82 -4 76Z" fill={FARG[(i + b) % 4]} stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round" />) }).collect();
        let [mx, my] = [(x0 + x1) / 2., -120. + 156.];
        svgr!(<g><path d={format!("M{x0} -120 Q{mx} {my} {x1} -120")} fill="none" stroke="#B79BD6" stroke-width="7" stroke-linecap="round" />{flaggor}</g>) }).collect();
    svgr!(<g>{bagar}</g>)
}
