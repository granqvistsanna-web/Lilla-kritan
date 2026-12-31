//! ABC väska Ä – Älgen ska ut på äventyr, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-ae/manus.md.
//! Seriens sista bokstav. Fem slingor (ärtan som blir en tredje prick på Ä:et, Ä:et som tar en tugga av kakan, dockan med samma hatt,
//! ärtpåsen på hatten, ägget älgen sätter sig på), gläntan, och den lilla älgen som kritan ritar: älgens eget ord börjar också på Ä.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};
use kritan::rigg::liv;

const ARTOR: SakTal = sak("artor.png", 620., 240., (505., 190.), (505., 190.), 0.5, None, &[]);
const ARTOR2: SakTal = sak("artor-2.png", 620., 240., (505., 190.), (505., 190.), 0.5, None, &[]);      // en ärta är ute och flyger
const KAKA: SakTal = sak("appelkaka.png", 560., 448., (463., 396.), (463., 396.), 0.5, None, &[]);
const KAKA_HEL: SakTal = sak("kaka-hel.png", 560., 448., (463., 396.), (463., 396.), 0.5, None, &[]);   // innan Ä:et har tagit sin tugga
const DOCKA: SakTal = sak("docka.png", 441., 620., (314., 553.), (314., 553.), 0.5, None, &[]);
const PASE: SakTal = sak("artpase.png", 480., 388., (408., 344.), (408., 344.), 0.5, None, &[]);
const AGG: SakTal = sak("agg.png", 312., 420., (214., 385.), (214., 385.), 0.5, None, &[]);

const SLAG: &[Slag] = &[
    slag("a1", Sidan, 10.4, &[(2.6, "Hej, älgen!"), (5.7, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska ut på äventyr!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven Ä!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på Ä får följa med.")]),
    // 1 ärtorna: plopp, plopp, och den tredje blir en prick på Ä:et
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.0, &[(0.9, "Vad letar älgen efter?")]),
    slag("1x", Sidan, 11.0, &[(6.3, "Nämen! Tre prickar!")]),
    slag("1d", Sidan, 2.4, &[(0.4, "Ärtor!")]),
    slag("1e", Sidan, 6.0, &[(0.5, "Börjar ärtor på Ä?")]),
    slag("1f", Sidan, 3.0, &[(0.2, "Ja! Ärtor börjar på Ä.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.4, "Ärtorna ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 äppelkakan: Ä:et tar en tugga när älgen tittar bort
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.2, &[(0.9, "Vad hämtar älgen nu?")]),
    slag("2x", Sidan, 11.0, &[(9.1, "Vem tog en bit?")]),
    slag("2d", Sidan, 2.6, &[(0.4, "En äppelkaka!")]),
    slag("2e", Sidan, 2.8, &[]),
    slag("2f", Sidan, 3.5, &[(0.2, "Ja! Äppelkaka börjar också på Ä.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.8, &[(1.4, "Äppelkakan ligger i väskan.")]),
    // 3 dockan har samma hatt, och får stanna hemma
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 3.2, &[(0.9, "Vad hittar älgen nu?")]),
    slag("3x", Sidan, 8.6, &[(4.4, "Nämen! Samma hatt!")]),
    slag("3d", Sidan, 2.4, &[(0.4, "En docka!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar docka på Ä?")]),
    slag("3f", Sidan, 3.4, &[(0.3, "Nej. Docka börjar på D.")]),
    slag("3g", Sidan, 7.8, &[(1.9, "Dockan får stanna hemma.")]),
    // 4 ärtpåsen på hatten
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 4.4, &[(1.0, "Vad är det som rasslar?")]),
    slag("4x", Sidan, 9.6, &[(3.5, "Älgen har en påse på hatten!")]),
    slag("4d", Sidan, 2.4, &[(0.4, "En ärtpåse!")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.8, &[(1.7, "Ärtpåsen ligger i väskan.")]),
    // 5 ägget: det vaggar in för sig självt, och älgen sätter sig på det
    slag("5q", Uppifran, 4.6, &[(0.4, "Vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 4.2, &[]),
    slag("5x", Sidan, 13.6, &[(5.2, "Vad sitter älgen på?"), (9.8, "Ett ägg!")]),
    slag("5d", Sidan, 3.6, &[(0.4, "Älgen är ingen höna!")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.6, &[(1.4, "Ägget ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: en ärta smiter ut och blir en prick igen
    slag("f1", Uppifran, 2.8, &[(0.4, "Väskan är full.")]),
    slag("f2", Sidan, 7.5, &[(3.6, "Tre prickar igen!")]),
    slag("f3", Sidan, 6.4, &[(0.4, "Hej då, dockan!"), (2.6, "Nu går älgen ut på äventyr.")]),
    // gläntan
    slag("g1", Sidan, 5.6, &[(4.0, "Framme!")]),
    slag("g2", Sidan, 10.5, &[(2.6, "Nu blir det äppelkaka!"), (5.1, "Vem ska älgen dela med?"), (7.7, "Dockan är ju hemma.")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar någon."), (3.4, "Hmm."), (5.1, "Vem blir det?")]),
    slag("g4", Sidan, 6.4, &[(0.9, "En liten älg!"), (3.2, "Tack, kritan!")]),
    slag("g5", Sidan, 11.1, &[(1.9, "Älgarna delar på kakan."), (7.0, "Mums!")]),      // här klipps filmen i en mix
    slag("g6", Sidan, 8.5, &[(2.5, "Älgen kastar ärtpåsen."), (5.4, "Den landar på huvudet!")]),
    slag("g7", Sidan, 9.0, &[(4.3, "Titta! Den lilla älgen sitter på ägget!")]),
    slag("h1", Kort, 14.6, &[(0.3, "Bokstaven Ä."), (2.2, "Ärtor."), (3.4, "Äppelkaka."), (4.6, "Ärtpåse."), (5.8, "Ägg."), (7.2, "Och älgen?"), (9.6, "Ja! Älg börjar också på Ä!"), (12.8, "Alla börjar på Ä!")]),
    slag("h2", Sidan, 7.0, &[(0.3, "Hej då, älgarna!"), (2.9, "Hej då, Ä!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-ae",
    vagg: "#EEDDEF", golv: "#F8EFF8", list: "#D9BEDB", skugga: "#5A2450", farg: "#6BBF3A", linje: "#4C9A24",
    toner: ["abc-ae-recept-3/x-glad.m4a", "abc-ae-recept-3/x-ja.m4a", "abc-ae-recept-3/x-nej.m4a", "abc-ae-recept-3/x-hejda.m4a"],
    huvud: [0., 24., 34., 44.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [323.5, 23.5, 379.5, 287.], plagg_under: true,
    ting: [
        Ting { bild: "artor", wh: [620., 240.], ord: "ärtor", tal: &ARTOR, v: 4., ut: 1., hand: [878., 506.], slapp: [858., 502.] },
        Ting { bild: "appelkaka", wh: [560., 448.], ord: "äppelkaka", tal: &KAKA, v: 0., ut: -1., hand: [881., 469.], slapp: [860., 466.] },
        Ting { bild: "docka", wh: [441., 620.], ord: "docka", tal: &DOCKA, v: -4., ut: 1., hand: [910., 440.], slapp: [890., 436.] },
        Ting { bild: "artpase", wh: [480., 388.], ord: "ärtpåse", tal: &PASE, v: 0., ut: -1., hand: [889., 477.], slapp: [866., 470.] },
        Ting { bild: "agg", wh: [312., 420.], ord: "ägg", tal: &AGG, v: -6., ut: 1., hand: [929., 468.], slapp: [905., 458.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 1.6, 5.0, 2.2, 2.2],
    broms: &[],
    charm: true, bonk: true, ute_kam: [900., 480., 0.8], vaska_ute: 130., alg_ute: AX,
    ritad: Ritad { bild: "alg-liten.png", wh: [605., 677.], skala: LITEN_B / 605., x: LX + LITEN_DX, fot: LF + LITEN_DF, ord: "älg", kontur: include_str!("../data/alg-liten-kontur.json"), vanta: [-300., -250.], farg: "#7A4A2A" },
    hopp: &[],
};
// ---- måtten ----
const AX: f64 = 740.;                     // älgen i gläntan
const BX: f64 = 958.;                     // … och vid stubben, där den sätter sig och tar en tugga
const STX: f64 = 1215.;                   // stubben: mitten, foten, bredden. Den står närmare oss än älgen
const STF: f64 = MARK + 46.;
const STB: f64 = 400.;
const STH: f64 = STB * 347. / 520.;
const KAKB: f64 = 238.;                   // kakan på stubben: bredden (som i handen), och underkanten
const KAKF: f64 = STF - 0.74 * STH;
const LS: f64 = 0.6;                      // den lilla älgen mot den stora
const LX: f64 = 1720.;                    // där kritan ritar den. Den står närmast oss
const LF: f64 = MARK + 56.;
const LBX: f64 = 1500.;                   // vid kakan: där står den lite längre in, bakom stubbens kant
const LBF: f64 = LF - 26.;
const EGX: f64 = 1535.;                   // ägget i gräset, som den lilla älgen sätter sig på
// bilden av den lilla älgen (../../abc-vaska-ae/skript/liten-alg.py skriver talen): bredden i världen, och mitten och foten mot LX och LF
const LITEN_B: f64 = 378.1;
const LITEN_DX: f64 = -2.2;
const LITEN_DF: f64 = 2.3;
const ARTA: [f64; 2] = [454.6, 108.];     // den högra ärtans mitt i skidans bild, och ärtans bredd där
const ARTB: f64 = 123.;
const PRICK: [f64; 2] = [50., -46.7];     // den tredje pricken på märket (Ä:ets prickar sitter i ±16,6, −46,7 och är 31 breda)
const PRICKB: f64 = 31.;
const TUGGA: [f64; 2] = [138., 58.];      // Ä:ets tugga i kakans bild
const PLOPP: [f64; 3] = [3.0, 4.0, 5.1];  // s in i 1x: ärtan hoppar, hoppar, och flyger
const NEJ1: f64 = 8.2;                    // Ä:et skakar av sig den
const BIT: [f64; 4] = [3.7, 4.6, 5.5, 6.4];      // s in i 2x: Ä:et åker till kakan, är framme (tuggan 0,15 s senare), åker hem, är hemma
const DX: f64 = 2128.;                    // 3g: älgen ställer dockan vid väggen, till höger om allt den gör hemma
const DFRI: [f64; 2] = [150., 666.];      // dockans mitt i älgens ruta när den står där, på golvet intill väggen (längre in än älgen går)
const STALLD: f64 = 4.35;                 // s in i 3g: därefter står dockan där för sig själv
const HATT: [f64; 2] = [498., 18.];       // påsen på hatten, i riggens ruta, och dess bredd där
const HATTB: f64 = 205.;
const GLID: [f64; 2] = [5.9, 6.5];        // s in i 4x: påsen glider av hatten och ner i klöven
const AGGB: f64 = 312. * 0.5 * ES;       // ägget på golvet: som i handen
const AGGY: f64 = 798.;                   // dess mitt i älgens ruta (står på golvet, lite längre in än älgen)
const SX: f64 = 1130.;                    // där ägget stannar, och älgen sätter sig
const SITT: [f64; 2] = [4.0, 8.2];        // s in i 5x: sätter sig, reser sig
const SITS: f64 = 134.;                   // så högt sitter älgen på ägget
const PLOCK: f64 = 10.3;                  // plockar upp ägget (2,2 s)
const BREDVID: f64 = 250.;                // så långt åt höger kliver den först
const GLIPA: [f64; 4] = [2.4, 3.3, 6.0, 6.8];     // s in i f2: ärtan ut ur väskan, på märket, av igen, tillbaka
const NEJ2: f64 = 5.6;                   // efter Malins "Tre prickar igen!"
const GAR: f64 = 2.6;                     // s in i f3: då går älgen
const KAKHOPP: f64 = 0.9;                 // s in i g2: kakan hoppar upp på stubben, och så länge är den i luften
const KAKLUFT: f64 = 1.3;
const LBIT: f64 = 3.9;                    // s in i g5: den lilla älgens tugga, och den storas
const SBIT: f64 = 5.6; 
const PKAST: [f64; 4] = [0.4, 1.3, 3.4, 4.55];    // s in i g6: påsen ur väskan, i klöven, kastad, på den lilla älgens huvud
const LUT: f64 = 23.;                     // så mycket lutar sig älgen mot kakan (åt höger)
const AGGHOPP: f64 = 0.3;                 // s in i g7: ägget hoppar, är i luften så länge, och den lilla älgen sätter sig
const AGGLUFT: f64 = 1.2;
const LSITT: f64 = 3.1;

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
fn arm(fp: Fp, i: usize, h: f64, k: f64) -> Fp { bas(fp, move |f, p| R.satt(f, p, i, h, k)) }
/// k: från en vanlig arm (0) till en framför kroppen (1), rakt ut åt sidan. inn: hur långt in mot magen den flyttas
fn framarm(fp: Fp, i: usize, h: f64, k: f64, inn: f64) -> Fp { let (f, mut p) = arm(fp, i, h, 1.); if k > 0. { p.bas.fram[i] = k; p.bas.klapp = inn * k - 0.01; } (f, p) }
fn nickar(fp: Fp, s: f64, d: f64, n: f64) -> Fp { bas(fp, move |f, p| R.nicka(f, p, s, d, n)) }
fn skakar(fp: Fp, s: f64, d: f64, n: f64) -> Fp { bas(fp, move |f, p| R.skaka_huvud(f, p, s, d, n)) }
fn guppar(tau: f64) -> f64 { if tau < 0. { 0. } else { (-2.6 * tau).exp() * (2. * PI * 2.2 * tau).sin() } }
/// mellan nycklarna med mjuk start och mjukt stopp
fn nyckel(s: f64, n: &[(f64, f64)]) -> f64 { let i = n.iter().rposition(|q| s >= q.0).unwrap_or(0); if i + 1 >= n.len() { return n[i].1; } mix(n[i].1, n[i + 1].1, e(s, n[i].0, n[i + 1].0)) }
/// små steg ur hur långt och hur fort älgen har gått. vagga: gungar från sida till sida
fn stegar((f, mut p): Fp, x: f64, fart: f64, px: f64, vagga: f64) -> Fp {
    let (n, k) = (x / px, kl(0., 1., fart.abs() / 220.)); for i in 0..2 { p.bas.ben_y[i] -= 30. * (PI * (n + i as f64)).sin().max(0.) * k; }
    p.bas.lyft -= 10. * (PI * n).sin().abs() * k; p.bas.luta += vagga * (PI * n).sin() * k; (f, p)
}
/// en väg genom nycklarna: x och farten
fn vagen(s: f64, n: &[(f64, f64)]) -> (f64, f64) { let x = nyckel(s, n); (x, (nyckel(s + 0.05, n) - nyckel(s - 0.05, n)) / 0.1) }
/// tuggar: munnen gapar (gap 0–1) eller tuggar (tugg 0–1), som i riggens ata_del
fn tuggar((mut f, p): Fp, gap: f64, tugg: f64) -> Fp { if gap > 0.05 || tugg > 0.02 { f.mun = [mix(12., 15., gap), mix(4. + 9. * tugg, 16., gap), 0., 468.]; f.streck = 0.; f.kind = 1.; } (f, p) }
fn tugg(s: f64, a: f64, b: f64) -> f64 { if s > a && s < b { sv(s - a, 1.5).abs() } else { 0. } }
/// en punkt i bilden av saken som älgen håller upp vid HEMMA, i världen
fn i_handen(tg: &Ting, [px, py]: [f64; 2]) -> [f64; 2] { let k = tg.tal.skala * ES; let (si, co) = tg.v.to_radians().sin_cos(); let (x, y) = ((px - tg.wh[0] / 2.) * k, (py - tg.wh[1] / 2.) * k); [tg.hand[0] + x * co - y * si, tg.hand[1] + x * si + y * co] }
/// världens punkt i älgens ruta, när älgen står i x
fn i_rutan(x: f64, [vx, vy]: [f64; 2]) -> [f64; 2] { [512. + (vx - x) / ES, ella::FOTTER + (vy - MARK) / ES] }
/// en sak för sig själv (på golvet, i gräset), lika stor och med samma kant som i handen: mitten i världen, vinkeln
fn ensam<'a>(ctx: &FFramesContext<'a, '_>, id: &str, tal: &'static SakTal, [x, y]: [f64; 2], v: f64) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale({ES})")}>{ella::sak_ensam(ctx, id, ella::Sak::Annan(tal), [0., 0., v])}</g>)
}
/// en sak hoppar upp ur väskan (a s efter starten, d s i luften) till mitten mal, som motorns hopp. Ger bilden och om den är kvar i väskans öppning.
/// over: banan är platt upptill, så att saken stiger brant, går högt över älgens horn och kommer rakt ner
fn hoppar<'a>(ctx: &FFramesContext<'a, '_>, tg: &Ting, namn: &str, a: f64, d: f64, vx: f64, mal: [f64; 2], b: f64, hojd: f64, over: bool, v: f64) -> (Svgr<'a>, bool) {
    let u = kl(0., 1., a / d); let fran = [vx, MARK - 105.]; let duns = puls(a, d, d + 0.3);
    let [x, y] = if over { [mix(fran[0], mal[0], u), mix(fran[1], mal[1], u) - hojd * (1. - (2. * u - 1.).powi(4))] } else { kurva(fran, mal, u, hojd) };
    (bild(ctx, namn, tg.wh, x, y, b, v, [(0.85 + 0.15 * u) * (1. + 0.08 * duns), (0.85 + 0.15 * u) * (1. - 0.1 * duns)], 1.), u < 0.3 * 0.9 / d)
}
/// det kritan ritade, större i samlingen (h1), som i D, L, R, F och A
fn storre<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, bild: &str, wh: [f64; 2], h: f64, y: f64) -> Svgr<'a> {
    let s = t - m.t0("h1"); let a = s - 7.0; let slut = m.t0("h2") - m.t0("h1"); if a < 0. || s >= slut { return Svgr::empty(); }
    let ton = |c: f64| 34. * (puls(s, c, c + 0.4) + 0.6 * puls(s, c + 0.45, c + 0.8)); let hopp = ton(0.9) + ton(8.9) + (0..5).map(|k| 16. * puls(s - 2.2 - 1.2 * k as f64, 0., 0.35)).sum::<f64>();
    let ut = e(s, slut - 0.7, slut - 0.35); let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let h = mix(h, 165., ut) * sk; let b = h * wh[0] / wh[1]; let y = mix(y, 118., ut) + 3. * (2. * PI * 0.4 * t + 4.).sin();
    ctx.get_image(bild).map(|im| svgr!(<g transform={format!("scale({:.6}) rotate({:.4}) translate(-960 {:.3})", 1. / 2.3, -2. * (1.3 * t).sin(), -(570. - 1.6 * hopp))} opacity={1. - e(s, slut - 0.45, slut - 0.32)}>
        <image href={im.href()} x={960. - b / 2.} y={y - h / 2.} width={b} height={h} preserveAspectRatio="none" /></g>)).unwrap_or_else(Svgr::empty)
}

/// älgens hej, svar och hej då: (slag, s, fil, styrka) med styrkan mot Malins röst (verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("a1", 4.2, "alg-hej/alg-hej-1", 0.62), ("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("2x", 7.2, "alg-gasp/alg-gasp-1", 0.8), ("3x", 6.5, "alg-hihi/alg-hihi-1", 1.12), ("3g", 0.2, "alg-suck/alg-suck-2", 1.06),
    ("4a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("g2", 1.1, "alg-ooo/alg-ooo-2", 1.0), ("g5", 8.2, "alg-mums/alg-mums-1", 0.9), ("h2", 1.65, "alg-hej/alg-hej-2", 0.66)];

pub struct AE;
impl AE {
    /// märkets vickning, som motorn räknar den (utan märkets egna): den lilla gungningen och skakningen när det säger nej
    fn vick(&self, m: &M, t: f64) -> f64 { 2. * (1.3 * t).sin() + [m.t0("1x") + NEJ1, m.t0("f2") + NEJ2].iter().map(|c| 13. * sv(t - c, 2.6) * stund(t - c, 0., 1.3, 0.25)).sum::<f64>() }
    /// ärtan som en prick på märket: (a, b, c, d) = lämnar, landar, lämnar märket, är tillbaka, och var den kommer ifrån (i skärmen)
    fn prickar(&self, m: &M) -> [([f64; 4], [f64; 2]); 2] {
        let (x1, f2) = (m.t0("1x"), m.t0("f2"));
        [([x1 + PLOPP[2], x1 + PLOPP[2] + 0.9, x1 + NEJ1 + 0.4, x1 + NEJ1 + 1.2], i_handen(&m.f.ting[0], ARTA)), ([f2 + GLIPA[0], f2 + GLIPA[1], f2 + GLIPA[2], f2 + GLIPA[3]], [VX + 300., V_MARK - (V_FOT - 415.) * VS])]
    }
    /// är den högra ärtan ute ur skidan i 1x?
    fn arta_ute(&self, s: f64) -> bool { (PLOPP[0]..PLOPP[0] + 0.5).contains(&s) || (PLOPP[1]..PLOPP[1] + 0.6).contains(&s) || (PLOPP[2]..NEJ1 + 1.2).contains(&s) }
    /// Ä:ets väg till kakan i 2x: [åt sidan, ner] i px, 0–1 av vägen
    fn till_kakan(&self, m: &M, s: f64) -> ([f64; 2], f64) { let [x, y] = i_handen(&m.f.ting[1], TUGGA); let k = nyckel(s, &[(BIT[0], 0.), (BIT[1], 1.), (BIT[2], 1.), (BIT[3], 0.)]); ([(x - 42. - HORN[0]) * k, (y - 64. - HORN[1]) * k], k) }
    /// dockan där den står hemma, från det att älgen har ställt den där
    fn dockan(&self) -> [f64; 2] { [DX + ES * (DFRI[0] - 512.), MARK + ES * (DFRI[1] - ella::FOTTER)] }
    /// kakan på stubben framme: vilken bild (tuggorna)
    fn kakbild(&self, m: &M, t: f64) -> &'static str { let s = t - m.t0("g5"); if s < LBIT { "appelkaka.png" } else if s < SBIT { "kaka-2.png" } else { "kaka-3.png" } }

    /// den lilla älgen: var den står, ansiktet och posen, och hur högt den är över marken
    fn liten(&self, _m: &M, t: f64, id: &str, s: f64) -> (f64, Fp) {
        let glad = |k: f64| min(star_fp(0., [0., 0.], t + 1.7), "jatteglad", k);
        let pa_agg = |fp: Fp, tl: f64| { let (f, mut p) = satta_sig(&fp.0, &fp.1, tl, 0.9, false); let h = 0.72 * AGGB * 420. / 312. * e(tl, 0.25, 0.8); p.golv = vec![h / (LS * ES), 0., 1. - 0.5 * e(tl, 0.25, 0.8)]; (f, p) };
        match id {
            // nyritad: står som i bilden, blinkar till, blir glad och vinkar
            "g4" => { let fp = glad(e(s, 1.5, 1.7)); let (f, mut p) = bas(fp, |f, p| R.vinka(f, p, s - 2.0, stund(s, 2.0, 5.6, 0.3), 1)); p.bas.lyft -= 46. * bage(s, 1.45, 1.85); p.bas.strack -= 0.05 * puls(s, 1.25, 1.5) + 0.05 * puls(s, 1.82, 2.1); (LX, (f, p)) }
            // går fram till kakan, hoppar upp och tar en tugga, tuggar, och går tillbaka
            "g5" => { let (x, fart) = vagen(s, &[(0.6, LX), (1.7, LBX), (8.3, LBX), (9.5, LX)]); let hopp = bage(s, LBIT - 0.35, LBIT + 0.3); let fp = ser(glad(stund(s, 0., 3.3, 0.2) + e(s, 6.8, 7.0)), [-11., -3.], stund(s, 0.4, 6.8, 0.2));
                let fp = tuggar(fp, stund(s, LBIT - 0.4, LBIT, 0.1), tugg(s, LBIT + 0.1, 6.8)); let (f, mut p) = stegar(fp, x - LX, fart, 60., 3.); let k = LS * ES;
                p.bas.lyft -= (60. * hopp + 20. * bage(s, 7.4, 7.8)) / k; p.bas.x -= 97. * hopp / k; p.bas.luta -= 20. * hopp; p.bas.strack -= 0.06 * puls(s, LBIT - 0.6, LBIT - 0.35) + 0.05 * puls(s, LBIT + 0.3, LBIT + 0.6); (x, (f, p)) }
            // ser påsen komma, får den på huvudet och balanserar med armarna rakt ut
            "g6" => { let pa = e(s, PKAST[3], PKAST[3] + 0.15); let fp = ser(min(glad(1. - pa + e(s, 5.8, 6.0)), "overraskad", stund(s, PKAST[3], 5.8, 0.08)), [nyckel(s, &[(PKAST[2], -12.), (PKAST[3], 0.)]), nyckel(s, &[(PKAST[2], -4.), (PKAST[2] + 0.5, -11.), (PKAST[3], -11.)])], stund(s, 0.3, 8.5, 0.2));
                let (f, mut p) = bl(fp.clone(), framarm(framarm(fp, 0, 4. + 4. * sv(s, 0.8), 1., -34.), 1, 4. - 4. * sv(s, 0.8), 1., -34.), pa); p.bas.strack -= 0.07 * puls(s, PKAST[3], PKAST[3] + 0.35); p.bas.luta += 3. * sv(s, 0.8) * pa; (LX, (f, p)) }
            // ägget landar bredvid. Den går dit och sätter sig på det
            "g7" => { let (x, fart) = vagen(s, &[(2.0, LX), (2.9, EGX)]); let fp = ser(min(glad(e(s, 3.9, 4.1)), "overraskad", stund(s, AGGHOPP + AGGLUFT - 0.05, 2.1, 0.08)), [-12., 7.], stund(s, 1.0, 3.0, 0.15)); let fp = stegar(fp, x - LX, fart, 60., 3.);
                let (f, mut p) = if s > LSITT { pa_agg(fp, s - LSITT) } else { fp }; p.bas.luta += 2.5 * sv(s, 0.7) * e(s, LSITT + 0.9, LSITT + 1.3); (x, (f, p)) }
            // sitter på ägget och vinkar
            "h2" => { let (f, mut p) = bas(pa_agg(glad(1.), 9.), |f, p| R.vinka(f, p, s - 0.6, stund(s, 0.6, 6.4, 0.3), 1)); p.bas.luta += 2.5 * sv(s, 0.7); (EGX, (f, p)) }
            _ => (LX, glad(0.)),
        }
    }
    /// påsen på den lilla älgens huvud (från det att den landar i g6), i riggens ruta
    fn pa_huvudet<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { let a = t - m.t0("g6") - PKAST[3]; if a < 0. { return Svgr::empty(); }
        bild(ctx, "artpase.png", PASE_WH, 512., 158. + 14. * guppar(a), 250., 3. * sv(t, 0.7), [1. + 0.1 * puls(a, 0., 0.3), 1. - 0.14 * puls(a, 0., 0.3)], 1.) }
    fn rita_liten<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Svgr<'a> {
        let still = std::env::var("AE_STILL").is_ok(); let (t, id, s) = if still { (m.t0("g4") + 0.8, "g4", 0.8) } else { (t, id, s) };
        let (x, (mut f, p)) = self.liten(m, t, id, s);
        // ögonlocken klipps med samma id i båda älgarna: de får samma lock, så att klippen blir lika
        if let Some((_, (stor, _), _)) = m.algen(t) { f.lock = stor.lock; }
        let mut p = Pose { bas: liv(&f, &p.bas, t + 1.7), ..p }; let syns = e(t - m.t0("g4"), 0.8, 1.2); if p.golv.len() < 3 { p.golv = vec![0., 0., syns]; } else { p.golv[2] *= syns; }      // skuggan kommer när den blir levande
        let fot = if id == "g5" { mix(LF, LBF, kl(0., 1., (LX - x) / (LX - LBX))) } else { LF };
        svgr!(<g transform={format!("translate({x:.2} {fot:.2}) translate(-960 -1000)")} filter="url(#boil-a)">
            <g transform={format!("translate(960 1000) scale({}) translate(-512 {})", LS * ES, -ella::FOTTER)}>{ella::rita_plagg(ctx, &f, &p, ella::Sak::Ingen, Svgr::empty(), self.pa_huvudet(m, ctx, t))}</g></g>)
    }

    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        if std::env::var("AE_STILL").is_ok() { return Some(None); }
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // hälsar: ett skutt, en stor vink och ett eget hej. Svarar på frågan: spanar åt båda hållen, och pekar ut mot äventyret
            "a1" => { let (x, fp) = springer(s, UTE_H, HEMMA, 2.4, 0.5, None, t); if s < 2.4 { return Some(Some((x, fp, None))); }
                let spanar = stund(s, 6.4, 8.6, 0.2); let pekar = stund(s, 8.6, 10.6, 0.25); let g = lin(s, &[(6.4, 0.), (6.8, -1.), (7.4, -1.), (7.9, 1.), (8.5, 1.), (8.9, 0.)]);
                let fp = min(min(star_fp(0.5 * g * spanar + 0.3 * pekar, [0., 0.], t), "jatteglad", stund(s, 4.0, 5.7, 0.15) + pekar), "klurig", spanar); let fp = ser(ser(fp, [13. * g, -3.], spanar), [12., -6.], pekar);
                let fp = vinka(fp, s - 4.1, stund(s, 4.1, 5.8, 0.25)); let (f, mut p) = arm(fp, 1, 62., pekar);
                let huk = 0.05 * puls(s, 3.9, 4.2) + 0.05 * puls(s, 4.6, 5.0) + 0.05 * puls(s, 8.5, 8.75) + 0.05 * puls(s, 9.1, 9.4);
                p.bas.lyft -= (38. * bage(s, 4.2, 4.65) + 44. * bage(s, 8.75, 9.2)) / ES; p.bas.strack += 0.03 * stund(s, 2.8, 3.9, 0.25) + 0.04 * pekar - huk; p.bas.bred += 0.4 * huk; p.bas.luta += 3. * sv(s - 4.65, 0.9) * stund(s, 4.65, 5.7, 0.25); (HEMMA, (f, p), None) }
            // ärtorna: plopp, plopp, och den tredje far iväg till Ä:et
            "1x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_H), (2.4, HEMMA)]); let oj = stund(s, PLOPP[0], PLOPP[0] + 0.7, 0.08) + stund(s, PLOPP[1], PLOPP[1] + 0.8, 0.08) + stund(s, PLOPP[2], NEJ1, 0.1); let upp = stund(s, PLOPP[2] + 0.2, NEJ1 + 1.1, 0.3);
                let fp = min(min(star_fp(0.25 * (1. - e(s, 1.9, 2.4)) - 0.4 * upp, [0., 0.], t), "overraskad", oj), "jatteglad", 1. - e(s, 2.6, 2.75) + e(s, NEJ1 + 1.2, NEJ1 + 1.35)); let fp = ser(ser(fp, [-11., -3.], stund(s, 2.5, PLOPP[2] + 0.3, 0.15)), [-12., -8.], upp);
                let ryck = PLOPP.iter().map(|a| puls(s, *a - 0.05, a + 0.3)).sum::<f64>() + puls(s, NEJ1 + 1.15, NEJ1 + 1.5);
                let (f, mut p) = haller(stegar(fp, x, fart, 100., 4.), 50. + 1.5 * sv(s, 0.9) - 5. * ryck, 1., v); fniss(&mut p, s, stund(s, NEJ1 + 1.3, 10.8, 0.2)); (x, (f, p), Some(if self.arta_ute(s) { &ARTOR2 } else { &ARTOR })) }
            // kakan: älgen hör en fågel och tittar bort, och när den tittar tillbaka fattas en bit
            "2x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_V), (2.4, HEMMA)]); let bort = stund(s, 3.2, 7.0, 0.2); let oj = stund(s, 7.2, 8.5, 0.1); let letar = stund(s, 8.5, 10.2, 0.15);
                let fp = min(min(min(min(star_fp(0.25 * (1. - e(s, 2.0, 2.4)) + 0.5 * bort, [0., 0.], t), "mallig", stund(s, 2.5, 3.2, 0.1)), "overraskad", oj), "klurig", letar), "jatteglad", 1. - e(s, 2.4, 2.55) + e(s, 10.3, 10.45));
                let fp = ser(ser(ser(fp, [13., -5.], bort), [-12., -3.], stund(s, 7.0, 8.5, 0.12)), [lin(s, &[(8.5, -12.), (8.9, 12.), (9.5, -12.), (10.2, 0.)]), -2.], letar);
                (x, haller(stegar(fp, x, fart, 104., 3.), 50. + 1.5 * sv(s, 0.9), 1., v), Some(if s < BIT[1] + 0.15 { &KAKA_HEL } else { &KAKA })) }
            // dockan har samma hatt: älgen lutar huvudet, och dockan gör likadant. Sedan lyfter älgen på hatten
            "3x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_H), (2.4, HEMMA)]); let g = |s: f64| lin(s, &[(3.0, 0.), (3.4, -1.), (4.2, -1.), (4.9, 1.), (5.7, 1.), (6.1, 0.)]);
                let fp = min(min(star_fp(0.25 * (1. - e(s, 1.9, 2.4)) - 0.2 * e(s, 2.4, 2.8), [0., 0.], t), "overraskad", stund(s, 2.6, 3.1, 0.08)), "jatteglad", 1. - e(s, 2.4, 2.5) + e(s, 6.1, 6.3)); let fp = ser(fp, [-12., -4.], stund(s, 2.5, 7.6, 0.15));
                let (f, mut p) = haller(stegar(fp, x, fart, 100., 4.), 50. + 1.5 * sv(s, 0.9), 1., v + 13. * g(s - 0.25)); p.bas.luta += 6. * g(s); fniss(&mut p, s, stund(s, 6.5, 8.2, 0.2)); (x, (f, p), Some(&DOCKA)) }
            // bär dockan till väggen, ställer ner den där och går tillbaka
            "3g" => { let star = haller(ser(star_fp(0.4, [10., 2.], t), [10., 3.], 1.), 50., 1., v);
                if s < 2.8 { let (x, fart) = vagen(s, &[(0.3, HEMMA), (2.7, DX)]); (x, stegar(star, x - HEMMA, fart, 100., 3.), Some(&DOCKA)) }
                else if s < STALLD { (DX, bl(star, plocka(2.2 - (s - 3.1).max(0.), DFRI), e(s, 2.8, 3.1)), Some(&DOCKA)) }
                else { let (x, fart) = vagen(s, &[(STALLD + 0.2, DX), (7.0, HEMMA)]); let mut gar = stegar(ser(min(star_fp(-0.3 * (1. - e(s, 6.7, 7.1)), [0., 0.], t), "jatteglad", e(s, 6.9, 7.1)), [-10., 0.], 1. - e(s, 6.7, 7.1)), x - DX, fart, 100., 3.); let mut stalld = plocka(2.2 - (STALLD - 3.1), DFRI); stalld.1.mal[0] = DFRI; gar.1.mal[0] = DFRI; (x, bl(stalld, gar, e(s, STALLD, STALLD + 0.45)), None) } }
            // påsen på hatten: små steg med armarna rakt ut. En nick, och den glider ner i klöven
            "4x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_V), (3.4, HEMMA)]); let bal = 1. - e(s, 5.5, 5.9); let har = s >= GLID[1];
                let fp = min(min(star_fp(0.2 * (1. - e(s, 2.9, 3.4)), [0., 0.], t), "bestamd", stund(s, -1., 5.5, 0.1)), "jatteglad", e(s, 6.6, 6.8)); let fp = ser(ser(fp, [0., -10.], bal), [-12., -2.], stund(s, 5.9, 7.4, 0.12));
                let (f, mut p) = nickar(stegar(fp, x, fart, 78., 2.), s - 5.55, 0.7, 1.); p.bas.luta += 2.5 * sv(s, 0.7) * bal * e(s, 3.4, 3.8);
                let fp = framarm((f, p), 0, 4. + 5. * sv(s, 0.7), bal, -34.); let fp = bl(fp.clone(), framarm(fp, 1, 4. - 5. * sv(s, 0.7), 1., -34.), bal); let upp = e(s, 5.7, 6.3);
                let (f, mut p) = if upp > 0. { let (f, mut p) = haller(fp, mix(4., 50., upp) - 8. * puls(s, GLID[1], GLID[1] + 0.4), 1., v); if !har { p.bas.hall[0] = 0.; } (f, p) } else { fp }; fniss(&mut p, s, stund(s, 7.0, 9.2, 0.2)); (x, (f, p), har.then_some(&PASE)) }
            // letar, sätter sig för att vila, på ägget. Reser sig, kliver åt sidan, och där ligger det
            "5x" => { let vid = SX + BREDVID; let fore = vid;
                if s < SITT[0] + 0.05 { let (x, fart) = vagen(s, &[(-0.3, UTE_H), (2.0, fore), (SITT[0] - 1.2, fore), (SITT[0] - 0.1, SX)]); let letar = stund(s, 0.3, SITT[0] - 0.2, 0.15);
                    // letar: uppåt, åt vänster, åt höger, och tittar bakåt medan den kliver åt sidan. Aldrig neråt
                    let fp = ser(min(star_fp(0., [0., 0.], t), "klurig", letar), [lin(s, &[(0., -10.), (1.9, -10.), (2.2, 12.), (3.9, 12.), (4.0, 0.)]), lin(s, &[(0., -8.), (2.2, -8.), (2.6, -3.), (4.0, 0.)])], 1.); (x, stegar(fp, x, fart, 100., 4.), None) }
                else if s < SITT[1] + 1.2 { let upp = s >= SITT[1]; let tl = if upp { s - SITT[1] } else { s - SITT[0] }; let sitter = if upp { 1. - e(tl, 0.45, 1.0) } else { e(tl, 0.3, 0.9) }; let oj = stund(s, SITT[0] + 0.85, SITT[0] + 1.6, 0.08); let undrar = stund(s, SITT[0] + 1.6, SITT[1], 0.15);
                    let fp = ser(min(min(star_fp(0., [0., 0.], t), "overraskad", oj), "klurig", undrar), [lin(s, &[(5.6, 0.), (6.0, -11.), (6.7, -11.), (7.1, 11.), (7.7, 11.), (8.1, 0.)]), 9.], undrar);
                    // reser sig och kliver av åt höger i samma rörelse, så att den landar bredvid ägget
                    let (f, mut p) = satta_sig(&fp.0, &fp.1, tl.min(0.9), if upp { 0.9 } else { 1.0 }, upp); let x = if upp { mix(SX, vid, e(tl, 0.2, 1.1)) } else { SX };
                    p.golv = vec![SITS * sitter / ES, 0., 1. - 0.4 * sitter]; p.bas.luta += 3. * sv(s, 0.8) * stund(s, SITT[0] + 1.2, SITT[1], 0.3); (x, (f, p), None) }
                else if s < PLOCK { let ser_det = e(s, SITT[1] + 1.3, SITT[1] + 1.5); (vid, ser(min(star_fp(-0.45 * ser_det, [0., 0.], t), "overraskad", ser_det), [-13., 9.], ser_det), None) }
                else if s < PLOCK + 2.2 { let lyft = plocka(s - PLOCK, [512. - BREDVID / ES, AGGY]); let mut hall = haller(min(star_fp(0., [-9., -6.], t), "jatteglad", 1.), 50., 1., v); hall.1.sak_fri = lyft.1.sak_fri; (vid, bl(lyft, hall, e(s, PLOCK + 1.3, PLOCK + 2.1)), Some(&AGG)) }
                else { let (x, fart) = vagen(s, &[(PLOCK + 2.4, vid), (PLOCK + 3.2, HEMMA)]); let star = haller(min(star_fp(-0.2 * e(s, PLOCK + 2.4, PLOCK + 2.8), [-9., -6.], t), "jatteglad", 1.), 50., 1., v); (x, stegar(star, x - vid, fart, 100., 3.), Some(&AGG)) } }
            // ingen höna: skakar på huvudet och fnissar
            "5d" => { let (f, mut p) = skakar(haller(min(star_fp(-0.15, [-9., -6.], t), "jatteglad", 1.), 50. + 2.5 * sv(s, 0.9), 1., v), s - 0.7, 1.4, 2.); fniss(&mut p, s, stund(s, 2.6, 3.5, 0.2)); (HEMMA, (f, p), Some(&AGG)) }
            // ärtan smiter ut ur väskan
            "f2" => { let upp = stund(s, GLIPA[0] + 0.3, GLIPA[3] - 0.3, 0.3); (HEMMA, min(min(bl(m.pa_vaskan(1., t), m.pa_market(t), upp), "overraskad", stund(s, GLIPA[0], GLIPA[0] + 1.3, 0.08)), "jatteglad", e(s, GLIPA[0] + 1.3, GLIPA[0] + 1.5)), None) }
            // vinkar åt dockan, och går
            "f3" => { if s < GAR { (HEMMA, bas(min(star_fp(0.45, [12., 3.], t), "jatteglad", 1.), |f, p| R.vinka(f, p, s - 0.5, stund(s, 0.5, 2.4, 0.3), 1)), None) } else { let g = gang(s - GAR, HEMMA, 2700., 3.6, 0.4, 0., 112.5, 1.); (g.0, g.3, None) } }
            // kakan hoppar upp på stubben. Vem ska älgen dela med? Dockan är ju hemma
            "g2" => { let kaka = stund(s, KAKHOPP, 4.5, 0.2); let letar = stund(s, 4.9, 7.4, 0.2); let ledsen = e(s, 7.6, 7.9);
                let fp = min(min(min(star_fp(-0.4 * stund(s, -1., KAKHOPP, 0.2) + 0.45 * kaka, [0., 0.], t), "jatteglad", stund(s, KAKHOPP + KAKLUFT - 0.1, 4.7, 0.15)), "klurig", letar), "ledsen", ledsen);
                let fp = ser(ser(ser(ser(fp, [-12., 5.], stund(s, -1., KAKHOPP, 0.2)), [nyckel(s, &[(KAKHOPP, -12.), (KAKHOPP + 0.65, 0.), (KAKHOPP + KAKLUFT, 12.)]), nyckel(s, &[(KAKHOPP, 4.), (KAKHOPP + 0.5, -11.), (KAKHOPP + 0.9, -11.), (KAKHOPP + KAKLUFT, 6.)])], kaka), [lin(s, &[(4.9, -12.), (5.8, -12.), (6.2, 12.), (7.0, 12.), (7.4, 0.)]), 0.], letar), [6., 9.], ledsen);
                let (f, mut p) = fp; p.bas.lyft -= 30. * bage(s, 2.4, 2.8) / ES; p.bas.strack -= 0.04 * ledsen; (AX, (f, p), None) }
            "g4" => (AX, nickar(min(star_fp(0.5, [13., 2.], t), "jatteglad", stund(s, 0.5, 6.6, 0.3)), s - 3.4, 1.2, 2.), None),
            // går fram bakom stubben, lutar sig fram och tar en tugga, tuggar, och går tillbaka
            "g5" => { let (x, fart) = vagen(s, &[(0.5, AX), (1.6, BX), (8.6, BX), (9.8, AX)]); let fram = stund(s, SBIT - 0.5, SBIT + 0.3, 0.2);
                let fp = ser(min(star_fp(0.4 * (1. - e(s, 6.8, 7.1)) * e(s, 0.2, 0.6), [0., 0.], t), "jatteglad", stund(s, 0., 4.5, 0.2) + e(s, 6.8, 7.0)), [11., 6.], stund(s, 0.3, 6.8, 0.2));
                let fp = stegar(tuggar(fp, stund(s, SBIT - 0.4, SBIT, 0.1), tugg(s, SBIT + 0.1, 6.8)), x - AX, fart, 100., 3.);
                let (f, mut p) = if s > 1.7 && s < 7.6 { satta_sig(&fp.0, &fp.1, s - 1.7, 0.9, false) } else if s >= 7.6 && s < 8.5 { satta_sig(&fp.0, &fp.1, s - 7.6, 0.9, true) } else { fp };
                p.bas.luta += LUT * fram; (x, (f, p), None) }
            // fångar påsen ur väskan, och kastar den högt över huvudet till den lilla älgen
            "g6" => { let har = (PKAST[1]..PKAST[2]).contains(&s); let k = s - (PKAST[2] - SLAPP); let h = 50. - 8. * puls(s, PKAST[1], PKAST[1] + 0.4) - 14. * e(k, 0., 0.4) + 46. * e(k, 0.45, 0.7);
                let fp = min(star_fp(-0.35 * stund(s, 0.2, PKAST[2] - 0.2, 0.2) + 0.45 * e(s, PKAST[2], PKAST[2] + 0.4), [0., 0.], t), "jatteglad", stund(s, 0.4, 2.0, 0.2) + e(s, PKAST[3], PKAST[3] + 0.2));
                let fp = ser(ser(fp, [-12., lin(s, &[(0.4, 6.), (1.0, -6.), (1.3, -4.)])], stund(s, 0.3, PKAST[2], 0.15)), [nyckel(s, &[(PKAST[2], -6.), (PKAST[2] + 0.5, 6.), (PKAST[3], 13.)]), nyckel(s, &[(PKAST[2], -11.), (PKAST[2] + 0.6, -11.), (PKAST[3], 2.)])], e(s, PKAST[2], PKAST[2] + 0.15));
                let (f, mut p) = haller(fp, h, e(s, 0.5, 1.1) * (1. - e(k, 0.95, 1.4)), m.f.ting[3].v); if !har { p.bas.hall[0] = 0.; }
                p.bas.luta += 4. * puls(k, 0.05, 0.5) - 6. * puls(k, 0.45, 1.1); p.bas.strack += -0.05 * puls(k, 0.1, 0.5) + 0.05 * puls(k, 0.45, 0.9); p.bas.lyft -= 26. * puls(k, 0.5, 0.85) + 34. * bage(s, 4.9, 5.35) / ES; fniss(&mut p, s, stund(s, 7.2, 8.4, 0.2)); (AX, (f, p), har.then_some(&PASE)) }
            // ägget flyger över huvudet. Den lilla älgen sätter sig på det: älgen skrattar och skakar på huvudet
            "g7" => { let fp = min(star_fp(0.5 * e(s, 0.9, 1.3), [0., 0.], t), "jatteglad", e(s, 3.8, 4.0)); let fp = ser(ser(fp, [nyckel(s, &[(AGGHOPP, -12.), (AGGHOPP + 0.6, 0.), (AGGHOPP + AGGLUFT, 13.)]), nyckel(s, &[(AGGHOPP, 0.), (AGGHOPP + 0.45, -11.), (AGGHOPP + 0.8, -11.), (AGGHOPP + AGGLUFT, 6.)])], stund(s, AGGHOPP, 1.9, 0.1)), [13., 6.], e(s, 1.9, 2.1));
                let (f, mut p) = skakar(fp, s - 7.6, 1.4, 2.); fniss(&mut p, s, stund(s, 3.7, 4.3, 0.15) + stund(s, 7.7, 8.9, 0.2)); (AX, (f, p), None) }
            "h2" => (AX, vinka(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), s - 0.5, stund(s, 0.5, 6.4, 0.4)), None),
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
}
const PASE_WH: [f64; 2] = [480., 388.];

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-ut-pa-aventyr", "04-kritan-ritar-en-bokstav", "05-bokstaven-ae", "06-bara-saker-pa-ae-far-folja", "07-vad-letar-algen-efter", "08-namen-tre-prickar", "09-artor-glad", "10-borjar-artor-pa-ae", "11-ja-artor-borjar-pa-ae", "12-artorna-ligger-i-vaskan", "13-vad-hamtar-algen-nu", "14-vem-tog-en-bit", "15-en-appelkaka", "16-ja-appelkaka-borjar-ocksa-pa", "17-appelkakan-ligger-i-vaskan", "18-vad-hittar-algen-nu", "19-namen-samma-hatt", "20-en-docka", "21-borjar-docka-pa-ae", "22-nej-docka-borjar-pa-de", "23-dockan-far-stanna-hemma", "24-vad-ar-det-som-rasslar", "25-algen-har-en-pase-pa-hatten", "26-en-artpase", "27-artpasen-ligger-i-vaskan", "28-vad-fattas-har", "29-vad-sitter-algen-pa", "30-ett-agg", "31-algen-ar-ingen-hona", "32-agget-ligger-i-vaskan", "33-vaskan-ar-full", "34-tre-prickar-igen", "35-hej-da-dockan", "36-nu-gar-algen-ut-pa-aventyr", "37-framme", "38-nu-blir-det-appelkaka", "39-vem-ska-algen-dela-med", "40-dockan-ar-ju-hemma", "41-kritan-ritar-nagon", "42-hmm", "43-vem-blir-det", "44-en-liten-alg", "45-tack-kritan", "46-algarna-delar-pa-kakan", "47-mums", "48-algen-kastar-artpasen", "49-den-landar-pa-huvudet", "50-titta-den-lilla-algen-sitter", "51-bokstaven-ae-lugn", "52-artor", "53-appelkaka", "54-artpase", "55-agg", "56-och-algen", "57-ja-alg-borjar-ocksa-pa-ae", "58-alla-borjar-pa-ae", "59-hej-da-algarna", "60-hej-da-ae"];

impl Bokstav for AE {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-ae", ROST) }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn siluett(&self, m: &M, i: usize, t: f64) -> f64 { if i == 5 { e(t, m.t0("5q"), m.t0("5q") + 0.4) } else { 0. } }
    fn ritad_syns(&self, _m: &M, _t: f64) -> bool { false }      // den lilla älgen lever: filmen ritar den själv
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        if std::env::var("AE_STILL").is_ok() { return Some([LX, LF - 0.5 * 834. * LS * ES + 54. / 1.6, 1.6]); }      // skript/liten-alg.py: älgens mitt i 960, 486
        match id { "3g" => Some([1265., 540., 0.85]), "1f" | "2f" => Some([1130., 490., 1.4]), _ => None }
    }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { if std::env::var("AE_STILL").is_ok() { return -9000.; } let (sl, s) = m.slag_vid(t); match sl.id { "f3" => if s < GAR { VX } else { VX + (fard(s - GAR, HEMMA, 2700., 3.6, 0.4, 0.) - HEMMA).max(0.) }, _ => m.vaskan_x(t) } }
    fn lock(&self, m: &M, t: f64) -> f64 { let g = t - m.t0("g2") - KAKHOPP + 0.5; if g > -1e-4 { e(g, 0., 0.45) } else if m.ute(t) { 0. } else { m.lock(t) } }
    fn glip(&self, m: &M, t: f64) -> f64 { stund(t - m.t0("f2"), GLIPA[0] - 0.35, GLIPA[3] + 0.4, 0.3) }
    fn small(&self, m: &M) -> Vec<f64> { vec![m.t0("f2") + GLIPA[0], m.t0("f2") + GLIPA[3]] }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { vec![(m.t0("1x") + NEJ1, 3, false), (m.t0("2x") + BIT[3] + 0.35, 1, false), (m.t0("f2") + NEJ2, 3, false)] }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { match i { 1 => Some(("plopp-1", 0.5)), _ => None } }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min { let _ = t; match id {
        "1b" | "3b" | "5b" => Min { blick: Some(0.9), ..Min::default() }, "2b" | "4b" => Min { blick: Some(-0.8), ..Min::default() },
        "1x" => Min { blick: Some(nyckel(s, &[(2.4, 0.8), (PLOPP[2], 0.8), (PLOPP[2] + 0.9, 0.5), (NEJ1 + 1.2, 0.8)])), ..Min::default() },
        // tar en tugga när älgen tittar bort: åker dit, gapar, och åker hem och tuggar. Sedan ser den oskyldig ut
        "2x" => { let ([dx, ner], k) = self.till_kakan(m, s); let oskyldig = stund(s, 7.0, 10.4, 0.3);
            Min { blick: Some(mix(0.8, -0.7, oskyldig)), dx, hopp: -ner, vick: 12. * (PI * k).sin() * f64::from(s < BIT[1]) - 10. * stund(s, BIT[1] - 0.1, BIT[2], 0.15) + 4. * sv(s, 0.8) * oskyldig, kisar: 0.55 * oskyldig, mun: stund(s, BIT[1] - 0.45, BIT[1] + 0.15, 0.12).max(0.45 * tugg(s, BIT[1] + 0.3, BIT[3] + 0.2)), ..Min::default() } }
        // lutar på huvudet, den också
        "3x" => Min { blick: Some(0.8), vick: 9. * lin(s - 0.5, &[(3.0, 0.), (3.4, -1.), (4.2, -1.), (4.9, 1.), (5.7, 1.), (6.1, 0.)]), ..Min::default() },
        "3g" => Min { blick: Some(0.9), ..Min::default() },
        "f2" => Min { blick: Some(0.5), ..Min::default() }, "f3" => Min { blick: Some(nyckel(s, &[(GAR, 0.6), (GAR + 3., 0.95)])), ..Min::default() },
        _ => Min::default() } }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] { let k = (PI * u).sin(); match i { 1 => [0., -40. * k, 150. * u], 2 => [0., 20. * k, 170. * u], 4 => [10. * (4. * PI * u).sin() * k, -60. * k, 150. * u + 18. * (5. * PI * u).sin() * k], _ => [0., -50. * k, -190. * u] } }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] { if s <= 0. { return [0.; 3]; } let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid)); match i { 1 => [0., -10. * ut(2.4, 0.9).abs(), 0.], 4 => [0., 0., 6. * ut(2.6, 1.0)], 5 => [0., 0., 12. * ut(1.3, 1.8)], _ => [0., 0., 4. * ut(3., 0.6)] } }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }

    /// hatten lyfts som en hälsning åt dockan (3x), och i 4x ligger ärtpåsen på den
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t);
        match sl.id {
            "3x" => { let k = stund(s, 6.5, 7.5, 0.25); svgr!(<g transform={format!("translate(0 {:.2}) rotate({:.2} 512 300)", -66. * k, -10. * k)}>{plagg}</g>) }
            "4x" if s < GLID[1] => { let u = e(s, GLID[0], GLID[1]); let tg = &m.f.ting[3]; let [x, y] = kurva(HATT, i_rutan(HEMMA, tg.hand), u * u, 40. * (1. - u)); let b = mix(HATTB, tg.wh[0] * tg.tal.skala, u);
                svgr!(<g>{plagg}{bild(ctx, "artpase.png", PASE_WH, x, y, b, 4. * sv(s, 1.4) * (1. - u) - 16. * (PI * u).sin(), [1., 1.], 1.)}</g>) }
            _ => plagg,
        }
    }
    /// ärtan som en tredje prick på märket, och den lilla älgen större i samlingen
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        for ([a, b, c, d], fran) in self.prickar(m) { if t < a || t >= d { continue; }
            let [sx, sy] = m.skarm(t, fran); let (si, co) = (-self.vick(m, t)).to_radians().sin_cos(); let (lx, ly) = (sx - HORN[0], sy - HORN[1]); let lokal = [lx * co - ly * si, lx * si + ly * co];
            let u = if t < b { (t - a) / (b - a) } else if t < c { 1. } else { 1. - (t - c) / (d - c) }; let [x, y] = kurva(lokal, PRICK, u, if t < b { 260. } else { 330. } * f64::from(u < 1.));
            let stor = ARTB * 0.5 * ES * m.kamera(t)[2]; return bild(ctx, "arta.png", [96., 94.], x, y, mix(stor, PRICKB, e(u, 0.3, 1.)), 300. * u, [1., 1.], 1.); }
        storre(m, ctx, t, "alg-liten.png", FILM.ritad.wh, 186., 116.)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        // dockan vid väggen, från det att älgen har ställt den där. Den skuttar när Malin säger hej då
        let d = t - m.t0("3g") - STALLD; if d >= 0. { let [x, y] = self.dockan(); let hopp = if id == "f3" { 34. * bage(s, 1.2, 1.6) + 20. * bage(s, 1.65, 1.95) } else { 0. }; let h = DOCKA.h * DOCKA.skala * ES;
            l.bak.push(m.skugga(x + 6., y + h / 2. - 2., 70., 9., 0.13)); l.bak.push(ensam(ctx, "docka", &DOCKA, [x, y - hopp], if id == "f3" { 5. * sv(s - 1.2, 1.2) * stund(s, 1.2, 2.2, 0.2) } else { 0. })); }
        match id {
            // ärtan hoppar upp ur skidan och ner igen
            "1x" => { let tg = &m.f.ting[0]; let p = i_handen(tg, ARTA); let b = ARTB * tg.tal.skala * ES;
                for (a, d, h) in [(PLOPP[0], 0.5, 90.), (PLOPP[1], 0.6, 170.)] { if (a..a + d).contains(&s) { l.fram.push(bild(ctx, "arta.png", [96., 94.], p[0], p[1] - h * bage(s, a, a + d), b, 200. * (s - a), [1., 1.], 1.)); } } }
            // ägget vaggar in för sig självt
            "5b" => { let x = nyckel(s, &[(0.3, 2080.), (1.5, SX + 420.), (1.9, SX + 420.), (3.2, SX)]); let v = 0.55 * (x - SX) + 11. * guppar(s - 3.2) + 6. * guppar(s - 1.5) * f64::from(s < 1.9); let y = MARK + ES * (AGGY - ella::FOTTER);
                l.mellan.push(m.skugga(x + 5., y + AGGB * 420. / 312. / 2. - 2., 50., 8., 0.14)); l.mellan.push(ensam(ctx, "agg", &AGG, [x, y], v)); }
            // … ligger där när älgen kommer, under älgen när den sitter, och tills älgen plockar upp det
            "5x" if s < PLOCK => { let y = MARK + ES * (AGGY - ella::FOTTER); let tryck = stund(s, SITT[0] + 0.85, SITT[1] + 0.3, 0.12); l.mellan.push(m.skugga(SX + 5., y + AGGB * 420. / 312. / 2. - 2., 50., 8., 0.14));
                l.mellan.push(svgr!(<g transform={format!("translate(0 {:.2}) scale(1 {:.4}) translate(0 {:.2})", y + 88., 1. - 0.05 * tryck, -y - 88.)}>{ensam(ctx, "agg", &AGG, [SX, y], 4. * sv(s, 0.8) * stund(s, SITT[0] + 1.2, SITT[1], 0.3))}</g>)); }
            _ => {}
        }
        l
    }

    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        // skript/liten-alg.py: svart botten i g6 + 3,4 och vit i bildrutan efter
        if std::env::var("AE_STILL").is_ok() { return svgr!(<rect x="-9000" y="-9000" width="20000" height="20000" fill={if t - m.t0("g6") > 3.42 { "#FFFFFF" } else { "#000000" }} />); }
        let moln = |n: &str, wh: [f64; 2], x: f64, y: f64, b: f64, fart: f64| bild(ctx, n, wh, x + fart * t, y, b, 0., [1., 1.], 0.95);
        svgr!(<g>
            <rect x="-2000" y="-2000" width="6000" height={2000. + GOLVKANT} fill="#BFE6F4" />
            {moln("moln-1.png", [560., 215.], 420., 40., 430., 2.2)}{moln("moln-2.png", [440., 250.], 1560., 150., 300., 1.6)}
            // kullarna långt bort, och gläntans gräs
            <path d={format!("M-2000 {g} L-2000 640 Q-700 520 300 660 Q900 560 1500 640 Q2300 520 4000 650 L4000 {g}Z", g = GOLVKANT + 10.)} fill="#A8DCA0" />
            <rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill="#D3EDB4" />
            <path d={format!("M-2000 {GOLVKANT} H4000")} stroke="#B9DE9A" stroke-width="8" stroke-linecap="round" />
            {vajar(star_bild(ctx, "ek-stor.png", [700., 764.], -70., GOLVKANT + 40., 640.), t, -70., GOLVKANT + 40., 0.5, 0.21, 0.)}
            {vajar(star_bild(ctx, "ek.png", [600., 653.], 2160., GOLVKANT + 30., 430.), t, 2160., GOLVKANT + 30., 0.6, 0.25, 2.)}
            {vajar(star_bild(ctx, "tuva.png", [420., 247.], 560., GOLVKANT + 34., 170.), t, 560., GOLVKANT + 34., 1.2, 0.3, 1.)}
            {vajar(star_bild(ctx, "blommor-2.png", [500., 276.], 1400., GOLVKANT + 40., 230.), t, 1400., GOLVKANT + 40., 1.0, 0.27, 3.)}
        </g>)
    }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        if std::env::var("AE_STILL").is_ok() { l.fram.push(self.rita_liten(m, ctx, t, id, s)); return l; }
        let vx = self.vaskan_x(m, t); let lagg = |l: &mut Lager<'a>, (b, i): (Svgr<'a>, bool)| if i { l.i_vaskan.push(b) } else { l.fram.push(b) };
        // stubben står närmare oss än älgen, och kakan på den
        let liten = t >= m.t0("g4") + 0.8; if liten && id == "g5" { l.fram.push(self.rita_liten(m, ctx, t, id, s)); }      // i g5 står den lilla älgen bakom stubbens kant
        l.fram.push(m.skugga(STX + 8., STF - 6., 0.5 * STB, 14., 0.14)); l.fram.push(star_bild(ctx, "stubbe.png", [520., 347.], STX, STF, STB));
        let k = t - m.t0("g2") - KAKHOPP; let kh = KAKB * 448. / 560.;
        if k >= 0. { let tg = &m.f.ting[1]; let (b, i) = hoppar(ctx, tg, self.kakbild(m, t), k, KAKLUFT, vx, [STX, KAKF - kh / 2.], KAKB, 760., true, 0.); if i { l.i_vaskan.push(b); } else { l.fram.push(b); } }
        // påsen: ur väskan till klöven, och i en hög båge till den lilla älgens huvud
        let g6 = t - m.t0("g6"); let tg = &m.f.ting[3]; let hand = [tg.hand[0] - HEMMA + AX, tg.hand[1]]; let b = tg.wh[0] * tg.tal.skala * ES;
        if (PKAST[0]..PKAST[1]).contains(&g6) { lagg(&mut l, hoppar(ctx, tg, "artpase.png", g6 - PKAST[0], 0.9, vx, hand, b, 240., false, 0.)); }
        if (PKAST[2]..PKAST[3]).contains(&g6) { let u = (g6 - PKAST[2]) / (PKAST[3] - PKAST[2]); let slapp = [tg.slapp[0] - HEMMA + AX, tg.slapp[1]]; let mal = [LX, LF - (ella::FOTTER - 158.) * LS * ES]; let [x, y] = [mix(slapp[0], mal[0], u), mix(slapp[1], mal[1], u) - 560. * (1. - (2. * u - 1.).powi(4))]; l.fram.push(bild(ctx, "artpase.png", PASE_WH, x, y, mix(b, 250. * LS * ES, u), 330. * u, [1., 1.], 1.)); }
        // ägget: högt över älgen och ner i gräset. Det står kvar där, under den lilla älgen
        let g7 = t - m.t0("g7") - AGGHOPP; let ay = LF - 16. - AGGB * 420. / 312. / 2.;
        if g7 >= 0. { let tg = &m.f.ting[4]; let (b, i) = hoppar(ctx, tg, "agg.png", g7, AGGLUFT, vx, [EGX, ay], AGGB, 800., true, -200. * (1. - kl(0., 1., g7 / AGGLUFT)) + 9. * guppar(g7 - AGGLUFT)); if g7 > AGGLUFT { l.fram.push(m.skugga(EGX + 5., ay + AGGB * 420. / 312. / 2. - 2., 48., 8., 0.14)); } lagg(&mut l, (b, i)); }
        // den lilla älgen, närmast oss: från det att kritan har fyllt i den
        if liten && id != "g5" { l.fram.push(self.rita_liten(m, ctx, t, id, s)); }
        l.fram.push(vajar(star_bild(ctx, "blommor-1.png", [520., 286.], 330., MARK + 150., 300.), t, 330., MARK + 150., 1.0, 0.3, 0.5));
        l.fram.push(vajar(star_bild(ctx, "tuva.png", [420., 247.], 2030., MARK + 120., 240.), t, 2030., MARK + 120., 1.3, 0.33, 2.));
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let bit = |fil: &str, t: f64, vol: f64, langd: f64, fade: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol, "langd": langd, "fadeIn": 0.03, "fade": fade });
        let plopp = |t: f64, vol: f64| fx("plopp-1", t, vol); let rassel = |n: usize, t: f64, vol: f64| bit(&format!("fro-prassel/fro-prassel-{n}"), t, vol, 0.7, 0.2);
        // hälsningen och svaret
        let mut l = vec![fx("landa-mjuk-1", at("a1", 4.65), 0.35), fx("swoosh-3", at("a1", 8.55), 0.3), fx("landa-mjuk-2", at("a1", 9.2), 0.5)];
        // ärtorna
        l.extend([plopp(at("1b", 0.2), 0.6), plopp(at("1b", 0.6), 0.5), plopp(at("1b", 2.7), 0.6), plopp(at("1x", PLOPP[0]), 0.6), plopp(at("1x", PLOPP[0] + 0.5), 0.35), plopp(at("1x", PLOPP[1]), 0.7), plopp(at("1x", PLOPP[1] + 0.6), 0.35), plopp(at("1x", PLOPP[2]), 0.8), fx("swoosh-2", at("1x", PLOPP[2] + 0.05), 0.35),
            fx("pop-2", at("1x", PLOPP[2] + 0.9), 0.5), fx("swoosh-2", at("1x", NEJ1 + 0.4), 0.3), plopp(at("1x", NEJ1 + 1.2), 0.6), fx("fniss-5", at("1x", NEJ1 + 1.5), 0.5)]);
        // kakan: fågeln, tuggan och tuggandet
        l.extend([fx("fagel-pip-1", at("2x", 3.1), 0.6), fx("fagel-pip-2", at("2x", 3.5), 0.6), fx("fagel-pip-1", at("2x", 5.0), 0.5), fx("swoosh-1", at("2x", BIT[0]), 0.3), fx("bett-saftigt-1", at("2x", BIT[1] + 0.1), 0.8), bit("nom/nom-2", at("2x", BIT[1] + 0.4), 0.6, 1.6, 0.3), fx("swoosh-1", at("2x", BIT[2]), 0.25), fx("landa-mjuk-1", at("2h", 0.75), 0.5)]);
        // dockan
        l.extend([fx("boing-1", at("3x", 3.1), 0.25), fx("fniss-6", at("3x", 7.1), 0.45), fx("landa-mjuk-3", at("3g", 4.3), 0.5), fx("hopp-mjuk-1", at("f3", 1.2), 0.4), fx("landa-mjuk-1", at("f3", 1.6), 0.4)]);
        // ärtpåsen rasslar
        l.extend([rassel(1, at("4b", 0.2), 0.7), rassel(2, at("4b", 2.8), 0.7), rassel(1, at("4b", 3.6), 0.6), rassel(2, at("4h", 0.72), 0.5), rassel(2, at("4x", 0.9), 0.5), rassel(1, at("4x", 1.8), 0.5), rassel(2, at("4x", 2.7), 0.5), fx("swoosh-2", at("4x", GLID[0]), 0.3), rassel(4, at("4x", GLID[1] - 0.05), 0.8), fx("fniss-7", at("4x", 7.3), 0.45), rassel(3, at("g6", PKAST[1]), 0.6), fx("swoosh-3", at("g6", PKAST[2]), 0.45), rassel(4, at("g6", PKAST[3]), 0.8), fx("boing-3", at("g6", PKAST[0]), 0.4)]);
        // ägget
        l.extend([bit("rull/rull-2", at("5b", 0.3), 0.4, 1.3, 0.3), bit("rull/rull-2", at("5b", 1.9), 0.4, 1.2, 0.3), fx("landa-mjuk-4", at("5x", SITT[0] + 0.85), 0.7), fx("vick-1", at("5x", SITT[0] + 2.5), 0.25), fx("hopp-mjuk-2", at("5x", SITT[1] + 0.2), 0.4), fx("pop-3", at("5x", PLOCK + 1.0), 0.4), fx("fniss-8", at("5d", 2.6), 0.45), fx("landa-mjuk-2", at("5h", 0.75), 0.5)]);
        // ärtan ur väskan
        l.extend([plopp(at("f2", GLIPA[0]), 0.8), fx("pop-2", at("f2", GLIPA[1]), 0.5), fx("swoosh-2", at("f2", GLIPA[2]), 0.3), plopp(at("f2", GLIPA[3]), 0.6)]);
        if self.rost().1.is_empty() { l.extend(ALG.iter().map(|&(id, a, fil, vol)| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": at(id, a), "vol": 0.5 * vol }))); }      // motorn dubblar allt utan röst
        // gläntan
        l.push(matta("effekter/skog-lugn/skog-lugn-1.m4a", at("g1", 0.), at("h1", -0.3), 0.3, 1.2, 0.8)); l.push(matta("effekter/skog-lugn/skog-lugn-1.m4a", at("h2", 0.), m.langd, 0.3, 0.5, 1.5));
        l.extend([fx("lampa-klick-3", at("g2", KAKHOPP - 0.4), 0.6), fx("boing-1", at("g2", KAKHOPP), 0.4), fx("duns-2", at("g2", KAKHOPP + KAKLUFT), 0.5), fx("pop-1", at("g4", 0.85), 0.5), fx("hopp-mjuk-3", at("g4", 1.45), 0.4), fx("landa-mjuk-5", at("g4", 1.85), 0.4),
            fx("hopp-mjuk-4", at("g5", LBIT - 0.35), 0.4), fx("bett-saftigt-2", at("g5", LBIT), 0.8), bit("nom/nom-2", at("g5", LBIT + 0.3), 0.5, 1.4, 0.3), fx("bett-saftigt-1", at("g5", SBIT), 0.8), bit("nom/nom-2", at("g5", SBIT + 0.3), 0.6, 1.2, 0.3), fx("fniss-8", at("g6", 7.3), 0.5),
            fx("boing-2", at("g7", AGGHOPP), 0.4), fx("landa-mjuk-6", at("g7", AGGHOPP + AGGLUFT), 0.6), fx("landa-mjuk-4", at("g7", LSITT + 0.75), 0.6), fx("vick-1", at("g7", LSITT + 1.1), 0.2), fx("fniss-6", at("g7", 7.9), 0.5), fx("fniss-7", at("h2", 4.4), 0.45)]);
        l
    }
}
