//! ABC väska B – Älgen ska på picknick, på den delade motorn. Manuset: ../../packa-b/manus.md. packa-b/fframes är facit och rörs inte.
//! Fem slingor (banan, bulle, filt som är fel, blåbär, bok), var och en med sitt eget lilla skämt.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const GRAS: &str = "#DDF0D8";     // marken på picknicken
const GRASKANT: &str = "#BCDDB8";
const BANK: [f64; 2] = [1200., 625.];     // bänkens bild
const BS: f64 = 0.75;
const BX: f64 = 1400.;                    // bänkens mitt
const SITS: f64 = 345.;                   // sitsens ovankant i bänkens bild
const PA_SITSEN: f64 = MARK - (BANK[1] - SITS) * BS + 8.;
const ALG_BANK: f64 = 1660.;              // där älgen sitter
const BULL_HAND: [f64; 2] = [1649., 571.];         // bullens mitt i den sittande älgens hand (mätt, mat-hand.py b --till g7+1.6:bulle:0:0.62:1640,615)
// eken är stor (Sanna 2026-12-25: "bigger tree"): kronan går ur bild upptill och älgen kommer fram under den. Stammen står i luckan
// mellan väskan och bänken, så att den syns när älgen har satt sig. Bänken ritas i det öppna till höger, med bara himmel bakom
const EK: [f64; 2] = [1400., 1529.];               // ekens bild
const EK_X: f64 = 550.;
const EK_B: f64 = 1000.;

// Bullen och boken kan också hållas framför magen och lyftas mot munnen (grepp_fram, mun): bullen när älgen luktar på den och äter, boken när älgen läser
const BANAN: SakTal = sak("banan.png", 420., 389., (48., 266.), (48., 266.), 0.7, None, &[]);
const BULLE: SakTal = sak("bulle.png", 420., 415., (210., 385.), (15., 255.), 0.62, None, &[[212., 42., 82.], [140., 28., 72.], [284., 28., 72.]]);      // tuggan: tre bågar bredvid varandra, mitten först
const FILT: SakTal = sak("filt.png", 700., 283., (520., 262.), (520., 262.), 0.6, None, &[]);
const BLABAR: SakTal = sak("blabar.png", 420., 374., (210., 345.), (210., 345.), 0.62, None, &[]);
const BOK: SakTal = sak("bok.png", 420., 381., (150., 350.), (27., 358.), 0.66, None, &[]);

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

const FILM: Film = Film {
    namn: "abc-vaska-b",
    vagg: "#D3ECE5", golv: "#EAF6F2", list: "#B5DBD1", skugga: "#1F5F54", farg: "#2E78D2", linje: "#1F5AA8",      // ljus teal, en ljus ton av väskans färg (Sanna 2026-12-25)
    toner: ["abc-b-recept-3/b-ljud-1.m4a", "abc-b-recept-3/b-ljud-2.m4a", "abc-b-recept-3/b-ljud-3.m4a", "abc-b-recept-3/b-ljud-1.m4a"],
    huvud: [-15., -150., 54., 68.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [191.5, 116.5, 640., 291.], plagg_under: false,      // halmhatten
    ting: [
        Ting { bild: "banan", wh: [420., 389.], ord: "banan", tal: &BANAN, v: -50., ut: 1., hand: [987., 438.], slapp: [965., 432.] },
        Ting { bild: "bulle", wh: [420., 415.], ord: "bulle", tal: &BULLE, v: -12., ut: -1., hand: [938., 448.], slapp: [916., 440.] },
        Ting { bild: "filt", wh: [700., 283.], ord: "filt", tal: &FILT, v: -6., ut: 1., hand: [865., 490.], slapp: [899., 448.] },
        Ting { bild: "blabar", wh: [420., 374.], ord: "blåbär", tal: &BLABAR, v: -12., ut: -1., hand: [942., 461.], slapp: [919., 451.] },
        Ting { bild: "bok", wh: [420., 381.], ord: "bok", tal: &BOK, v: -14., ut: 1., hand: [969., 445.], slapp: [945., 432.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[1, 2, 4],
    charm: false, bonk: false, ute_kam: [900., 480., 0.9], vaska_ute: 240., alg_ute: 780.,      // lite vidare och åt vänster: älgen får plats sittande på bänken och hela den öppna väskan ryms
    ritad: Ritad { bild: "bank.png", wh: BANK, skala: BS, x: BX, fot: MARK, ord: "bänk", kontur: include_str!("../data/bank-kontur.json"), vanta: [-40., -330.], farg: "#8A5A1E" },
    hopp: &[Hopp { i: 1, slag: "g6", s: 0.6, mal: [1050., PA_SITSEN], b: 165., hojd: 330. }, Hopp { i: 4, slag: "g6", s: 1.9, mal: [1195., PA_SITSEN], b: 165., hojd: 330. }, Hopp { i: 5, slag: "g6", s: 3.2, mal: [1340., PA_SITSEN], b: 165., hojd: 330. }],
};

const SLAPP3: f64 = 1.9;                  // filten: s in i 3g då älgen kastar den över axeln
const REV: f64 = 2.4;                     // s in i 3x då filten far av
const FANG: f64 = 0.6;                    // och så länge är den i luften innan älgen har den i handen
/// armarnas höjd (arm_y) med saken framför magen, och med den lyft till munnen (bullen) eller ansiktet (boken)
const BULLE_Y: [f64; 2] = [80., 35.];
const BOK_Y: [f64; 2] = [140., -30.];

/// sitter på bänken, tl s efter att den börjar sätta sig (ett litet hopp upp på sitsen först)
fn sitter(tl: f64, t: f64) -> Fp {
    let hojd = (BANK[1] - SITS - 40.) * BS / ES;
    let p = Pose { golv: vec![hojd * e(tl, -0.45, 0.0), 0., 1.], ..p0() };
    let (f, mut q) = satta_sig(&param("glad"), &p, tl, 0.9, false);
    q.bas.lyft -= 70. * puls(tl, -0.5, 0.05);
    (blinka(f, t), q)
}
/// blåbäret som rullar iväg i slinga 4: [x, y, vinkel]. Det ploppar loss när älgen bromsar, far i en hög båge över hornen,
/// studsar och rullar åt höger, och hoppar sedan tillbaka över hornen till de andra
fn baret(m: &M, t: f64) -> Option<[f64; 3]> {
    const VILA: [f64; 2] = [1800., MARK - 50.];
    let h = m.f.ting[3].hand;
    let (c, x) = (t - m.t0("4c") - 1.5, t - m.t0("4x"));
    if c < 0. || x >= 3.2 { return None; }
    Some(if c < 0.9 { let u = c / 0.9; [mix(h[0] + 30., 1700., u), mix(h[1] - 40., VILA[1], u) - 4. * 600. * u * (1. - u), 300. * u] }
        else if x < 2.45 { let u = e(c, 0.9, 2.1); [mix(1700., VILA[0], u), VILA[1] - 60. * puls(c, 0.9, 1.3) - 12. * puls(x, 1.75, 2.0) - 12. * puls(x, 2.05, 2.3), 300. + 420. * u] }
        else { let u = (x - 2.45) / 0.75; [mix(VILA[0], h[0] + 20., u), mix(VILA[1], h[1] - 30., u) - 4. * 560. * u * (1. - u), 720. - 360. * u] })
}

pub struct B;
impl Bokstav for B {
    fn film(&self) -> Film { FILM }
    fn small(&self, m: &M) -> Vec<f64> { [("1b", 0.95), ("1b", 3.2), ("2b", 1.3), ("3b", 1.0), ("4b", 1.2), ("5c", 3.9)].map(|(id, s)| m.t0(id) + s).to_vec() }
    fn kamera(&self, m: &M, id: &str) -> Option<[f64; 3]> {
        let h = m.f.ting[2].hand;
        match id { "3d" => Some([h[0] + 70., h[1] + 40., 1.7]),        // filten är bredare
            "2x" => Some([HEMMA - 10., 520., 1.5]),
            "g8" => Some([ALG_BANK + 5., 330., 1.6]),                  // ekens krona slutar strax utanför bildens vänsterkant
            _ => None }
    }
    /// locket glipar upp i framkanten (f2): väskan är för full, och bananen tittar ut
    fn glip(&self, m: &M, t: f64) -> f64 { let s = t - m.t0("f2"); e(s, 2.2, 2.35) * (1. + 0.3 * puls(s, 2.25, 2.65)) * (1. - e(s, 3.72, 3.82)) }
    /// när älgen är borta och det är tyst (5b) ser B:et sig om
    fn market(&self, _m: &M, _t: f64, id: &str, s: f64) -> Min { if id == "5b" { Min { blick: Some(0.95 * (2. * PI * 0.42 * s).sin()), hopp: 12. * puls(s, 1.8, 2.1), ..Min::default() } } else { Min::default() } }

    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // bananen: älgen hittar inget till höger och springer tvärs över bilden
            "1b" if (1.5..3.1).contains(&s) => { let (x, fp) = springer(s - 1.5, UTE_H, UTE_V, 1.6, 0., None, t); (x, fp, None) }
            // bullen: framför magen, upp mot nosen, älgen luktar och blundar, gapar … "Vänta, älgen!" … och fnissar
            "2x" => {
                let (upp, gap) = (0.42 * e(s, 0.4, 1.0) * (1. - e(s, 2.45, 3.0)) + 0.1 * stund(s, 1.55, 2.6, 0.25), stund(s, 1.6, 2.5, 0.2));      // bullen stannar under munnen, så att gapet syns
                let fp = min(star_fp(0., [-3., 7. * e(s, 0.2, 0.6) * (1. - e(s, 2.4, 2.7))], t), "jatteglad", stund(s, 0.9, 1.6, 0.15) + e(s, 3.3, 3.6));
                let (f, mut p) = min(gasp_fp(fp, [0.85 * gap, 0.]), "overraskad", stund(s, 2.45, 3.3, 0.12));
                p.bas.strack += 0.03 * stund(s, 0.9, 1.5, 0.2) - 0.04 * puls(s, 2.4, 2.75); fniss(&mut p, s, stund(s, 3.4, 4.6, 0.2));
                (HEMMA, fram_haller((f, p), BULLE_Y, upp, true), Some(&BULLE))
            }
            // filten: först bara klumpen (hemma), sedan far filten av: armen upp, jätteglad, och filten landar i handen
            "3c" => return Some(None),
            "3x" => { if s < REV { return Some(None); }
                let k = s - REV;
                let (f, mut p) = haller(min(star_fp(0., [0., -6. * (1. - e(k, 0.5, 0.9))], t), "jatteglad", 1.), 58. - 6. * e(k, FANG, FANG + 0.3), 1., v);
                p.bas.strack += 0.06 * puls(k, 0., 0.5) - 0.03 * puls(k, FANG, FANG + 0.3); p.bas.lyft -= 30. * puls(k, 0., 0.45);
                if k < FANG { p.bas.hall[0] = 0.; }
                (HEMMA, (f, p), (k >= FANG).then_some(&FILT)) }
            // filten får stanna hemma: älgen ser på den, lite ledsen, kastar den över axeln, ser efter den och rycker på sig
            "3g" => { let h = 50. - 10. * e(s, 1.3, 1.7) + 44. * e(s, 1.72, 2.02);
                let efter = stund(s, SLAPP3, 3.0, 0.25);
                let (f, mut p) = haller(min(min(star_fp(mix(-0.2, 0.45, efter), [mix(-9., 13., efter), mix(-6., -10., efter)], t), "skeptisk", 1. - e(s, 0.25, 0.45)), "ledsen", stund(s, 0.3, 1.5, 0.2)), h, 1. - e(s, 2.3, 2.8), v);
                p.bas.strack += -0.05 * puls(s, 1.3, 1.72) + 0.05 * puls(s, 1.72, 2.2) + 0.03 * puls(s, 3.1, 3.6); p.bas.luta += 5. * puls(s, 1.72, 2.4);
                let har = s < SLAPP3 - 1e-6;
                if !har { p.bas.hall[0] = 0.; }
                (HEMMA, min((f, p), "jatteglad", e(s, 3.2, 3.5)), har.then_some(&FILT)) }
            // ett bär rullar iväg: älgen ser efter det, följer det med blicken när det hoppar tillbaka över hornen, och fnissar
            "4x" => { let u = e(s, 2.45, 3.2);
                let (f, mut p) = haller(min(min(star_fp(mix(0.45, -0.2, u) * e(s, 0.1, 0.5), [mix(13., -9., u) * e(s, 0.1, 0.4), mix(7., -9., u) - 10. * puls(s, 2.45, 3.2)], t), "overraskad", stund(s, 0.15, 3.3, 0.15)), "jatteglad", e(s, 3.3, 3.6)), 50. - 8. * puls(s, 3.2, 3.55), 1., v);      // handen sviktar när bäret landar
                fniss(&mut p, s, stund(s, 3.5, 4.5, 0.2));
                (HEMMA, (f, p), Some(&BLABAR)) }
            // boken: älgen läser, med boken framför ansiktet, och går rakt in i väskan. Då tittar den upp och backar ett steg
            "5c" => {
                const STOT: f64 = 1150.;
                if s < 3.9 { let g = gang(s, UTE_H, STOT, 3.9, 0., 0.25, 112.5, 1.); let (f, mut p) = g.3; p.bas.gang = 0.; (g.0, fram_haller((blinka(f, t), p), BOK_Y, 1., true), Some(&BOK)) }
                else { let (f, mut p) = min(min(star_fp(-0.25 * (1. - e(s, 4.9, 5.4)), [-9. * (1. - e(s, 4.9, 5.4)), 2.], t), "overraskad", stund(s, 3.9, 5.0, 0.12)), "jatteglad", e(s, 5.0, 5.3));
                       p.bas.strack -= 0.05 * puls(s, 3.9, 4.25); p.bas.luta += 5. * puls(s, 3.9, 4.4);
                       (mix(STOT, HEMMA, e(s, 4.2, 5.0)), fram_haller((f, p), BOK_Y, 1. - e(s, 3.95, 4.35), true), Some(&BOK)) }
            }
            // locket poppar upp igen: älgen blir förvånad, tar ett skutt, och när den landar slår locket igen
            "f2" => { let luft = kl(0., 1., (s - 3.05) / 0.7);
                let (f, mut p) = min(min(m.pa_vaskan(1., t), "overraskad", stund(s, 2.25, 3.0, 0.12)), "jatteglad", e(s, 3.85, 4.1));
                p.bas.lyft -= 4. * 150. * luft * (1. - luft); p.bas.strack += -0.07 * puls(s, 2.75, 3.1) + 0.04 * puls(s, 3.05, 3.5) - 0.06 * puls(s, 3.72, 4.1);
                (HEMMA, (f, p), None) }
            "g5" => if s < 2.6 { let g = gang(s, m.f.alg_ute, ALG_BANK, 2.6, 0.4, 0.5, 112.5, 1.); (g.0, g.3, None) } else { (ALG_BANK, min(sitter(s - 3.1, t), "jatteglad", stund(s, 4.2, 5.7, 0.3)), None) },
            "g6" => { let (mut f, p) = sitter(9., t); f.titt = [-13., 3.]; (ALG_BANK, (f, p), None) }
            // bullen hoppar ur väskan och landar i handen framför magen
            "g7" => { let (mut f, mut p) = sitter(9., t); f.titt = [-12., mix(3., -3., puls(s, 0.3, 1.2))];
                let k = e(s, 0.4, 1.0);      // armarna fram framför magen innan bullen landar mellan klövarna. Hel rot medan de är utanför kroppen, sedan den tonade
                if k > 0. && s < 1.2 { let b = &mut p.bas; b.hand = if k < 0.6 { 0. } else { 1. }; b.klapp = GREPP[1] * k; b.arm_y = mix(-20., BULLE_Y[0], k);
                    for i in 0..2 { b.fram[i] = 1.; b.armar[i] = mix(b.armar[i], GREPP[0] - f.armar[i], k); } }
                let fp = min((f, p), "jatteglad", e(s, 1.2, 1.5));
                if t >= m.t0("g7") + 1.2 { (ALG_BANK, fram_haller(fp, BULLE_Y, 0., true), Some(&BULLE)) } else { (ALG_BANK, fp, None) } }
            // en tugga: ansiktet och handen ur ata_del, på den sittande älgen
            "g8" => { let ((f, a), (_, p)) = (ata_del(s, 0.), sitter(9., t));
                let (f, mut p) = fram_haller((f, p), BULLE_Y, a.sak_mun, true); p.sak_bett = 3. * a.sak_bett; p.bas.strack += a.bas.strack; (ALG_BANK, (f, p), Some(&BULLE)) }
            "h2" => { let (f, mut p) = fram_haller(vinka(sitter(9., t), s - 0.5, stund(s, 0.5, 5.9, 0.4)), BULLE_Y, 0., false); p.sak_bett = 3.; (ALG_BANK, (f, p), Some(&BULLE)) }
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        let tg = &m.f.ting[2];
        let b = FILT.w * FILT.skala * ES;
        match id {
            "3g" => { let u = (s - SLAPP3 + 1e-6) / 1.1;
                if (0. ..1.).contains(&u) { l.fram.push(sakbild(ctx, tg, mix(tg.slapp[0], 2500., u), mix(tg.slapp[1], 600., u) - 4. * 820. * u * (1. - u), b, tg.v + 220. * u, [1., 1.])); } }      // högt över hornen
            // det som flyger förbi på smällarna: en blå strumpa från höger (1), en rosa som hoppar upp till vänster (1), en rosa från höger (3)
            "1b" | "3b" => {
                let ett = id == "1b";
                let fs = (s - if ett { 0.95 } else { 1.0 }) / 1.5;
                if (0. ..1.).contains(&fs) { l.fram.push(bild(ctx, if ett { "strumpa.png" } else { "strumpa-rosa.png" }, if ett { [291., 398.] } else { [290., 397.] }, mix(2060., -160., fs), 560. - 4. * 330. * fs * (1. - fs), 150., -300. * fs, [1., 1.], 1.)); }
                let fs = (s - 3.75) / 0.9;
                if ett && (0. ..1.).contains(&fs) { l.fram.push(bild(ctx, "strumpa-rosa.png", [290., 397.], -90. + 4. * 190. * fs * (1. - fs), 760. - 4. * 300. * fs * (1. - fs), 140., 40. - 220. * fs, [1., 1.], 1.)); }
            }
            // den rutiga klumpen med horn hasar in från höger, står och vickar, och trycker ihop sig innan filten far av
            "3c" | "3x" => {
                const KL: [f64; 2] = [712., 847.];
                let (bb, hh) = (KL[0] * ES, KL[1] * ES);
                let klumpskugga = |x: f64| m.skugga(x, MARK + 4., 190., 13., 0.12);
                if id == "3c" { let (x, gar) = (fard(s, UTE_H + 100., HEMMA, 3.6, 0., 0.5), 1. - e(s, 3.4, 3.7));
                    l.mellan.push(svgr!(<g>{klumpskugga(x)}{bild(ctx, "filt-alg.png", KL, x, MARK - hh / 2. + 4. - 12. * gar * (2. * PI * 1.1 * s).sin().abs(), bb, 3.5 * gar * (2. * PI * 1.1 * s).sin(), [1., 1.], 1.)}</g>)); }
                else if s < REV { let (ihop, v) = (0.12 * e(s, 2.0, REV - 0.03), 3. * (2. * PI * 1.8 * s).sin() * stund(s, 0.7, 1.9, 0.3));
                    l.mellan.push(svgr!(<g transform={format!("translate({HEMMA} {MARK}) rotate({v:.2}) scale({:.4} {:.4}) translate({} {})", 1. + 0.5 * ihop, 1. - ihop, -HEMMA, -MARK)}>{klumpskugga(HEMMA)}{bild(ctx, "filt-alg.png", KL, HEMMA, MARK - hh / 2. + 4., bb, 0., [1., 1.], 1.)}</g>)); }
                else if s < REV + FANG { let (u, q) = ((s - REV) / FANG, e(s, REV, REV + 0.3));      // filten far av: först stor som klumpen, sedan upp över hornen och ner i handen
                    l.fram.push(sakbild(ctx, tg, mix(HEMMA, tg.hand[0], u * u), mix(MARK - 400., tg.hand[1], u) - 4. * 250. * u * (1. - u), b, tg.v * u + 35. * (PI * u).sin(), [mix(1.7, 1., q), mix(3.3, 1., q)])); }
            }
            _ => {}
        }
        if let Some([x, y, v]) = baret(m, t) { l.fram.push(m.skugga(x, MARK + 2., 40., 8., 0.12 * kl(0., 1., 1. - (MARK - 50. - y) / 300.))); l.fram.push(bild(ctx, "bar.png", [222., 222.], x, y, 104., v, [1., 1.], 1.)); }
        l
    }

    /// picknickens bakgrund: himlen (lite blåare uppåt), kullar långt bort till vänster och höger (inte bakom bänken,
    /// där kritan ritar) och två moln som glider sakta åt höger, utanför hornen
    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let dt = t - m.t0("g1");
        let moln = |namn: &str, wh: [f64; 2], x: f64, y: f64| bild(ctx, namn, wh, x, y, wh[0], 0., [1., 1.], 0.95);
        svgr!(<g>
            <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BEE3EE" /><stop offset="100%" stop-color="#E4F5EE" /></linearGradient>
            <rect x="-2000" y="-2000" width="6000" height="1800" fill="#BEE3EE" />
            <rect x="-2000" y="-201" width="6000" height={GOLVKANT + 201.} fill="url(#himmel)" />
            {(m.slag_vid(t).0.id != "g8").then(|| svgr!(<g>
                {moln("moln-liten.png", [300., 174.], 1240. + dt, 110. + 5. * (0.4 * t).sin())}
                {moln("moln-mellan.png", [420., 239.], 1960. + 1.5 * dt, -45. + 4. * (0.33 * t + 2.).sin())}</g>))}      // i luckan mellan kronan och hornen, och uppe i hörnet. Inte i närbilden: där hamnar de bakom B:et och i bildkanten
            <path d={format!("M-400 {g} V742 C-150 688 150 664 420 678 C700 692 860 760 1050 {g}Z M1830 {g} C1940 752 2090 716 2400 704 V{g}Z", g = GOLVKANT)} fill="#C6E6D3" />
            <rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill={GRAS} />
            <path d={format!("M-2000 {GOLVKANT} H4000")} stroke={GRASKANT} stroke-width="7" stroke-linecap="round" />
        </g>)
    }
    /// picknicken: eken och blommorna bakom, bullen i luften, och tuvor närmast oss i bildens nederkant
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, _id: &str, _s: f64) -> Lager<'a> {
        let vaxt = |namn: &str, wh: [f64; 2], x: f64, fot: f64, b: f64, v: f64, f: f64, fas: f64| vajar(star_bild(ctx, namn, wh, x, fot, b), t, x, fot, v, f, fas);
        let mut l = Lager { bak: vec![
            m.skugga(EK_X + 20., GOLVKANT + 36., EK_B * 0.43, 30., 0.10),
            vaxt("ek.png", EK, EK_X, GOLVKANT + 30., EK_B, 0.45, 0.11, 0.),
            vaxt("blom-bla.png", [290., 325.], 900., GOLVKANT + 22., 150., 1.3, 0.21, 1.),
            vaxt("blom-rosa.png", [420., 229.], 1965., GOLVKANT + 26., 250., 1.1, 0.19, 2.)], ..Lager::default() };
        // bullen: ur väskan i en båge till älgens hand
        let a = (t - m.t0("g7") - 0.3) / 0.9;
        if (0. ..1.).contains(&a) {
            let sak = sakbild(ctx, &m.f.ting[1], mix(m.vaskan_x(t), BULL_HAND[0], a), mix(MARK - 105., BULL_HAND[1], a) - 4. * 330. * a * (1. - a), BULLE.w * BULLE.skala * ES, 0., [0.9 + 0.1 * a; 2]);
            if a < 0.2 { l.i_vaskan.push(sak); } else { l.fram.push(sak); }
        }
        l.fram.extend([
            vaxt("tuva-bred.png", [460., 270.], 130., 1112., 460., 1.0, 0.17, 3.),
            vaxt("blom-gul.png", [330., 295.], 2010., 1104., 230., 1.2, 0.2, 4.),
            vaxt("tuva-klover.png", [300., 302.], 1900., 1110., 250., 0.9, 0.15, 5.)]);
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s;
        // ute: fågelkvitter från att älgen kommer fram
        let mut l = vec![matta("effekter/fagelkvitter/fagelkvitter-2.m4a", at("g1", 0.), m.langd, 0.16, 1.5, 2.0)];
        // letandet utanför bild
        l.extend([fx("skrammel-1", at("1b", 0.25), 0.7), fx("klonk-1", at("1b", 0.95), 0.8), fx("swoosh-1", at("1b", 1.7), 0.45), fx("skrammel-2", at("1b", 3.2), 0.7), fx("badanka-pip-1", at("1b", 3.75), 0.7), fx("ooh-1", at("1b", 4.4), 0.6)]);
        l.extend([fx("skrammel-2", at("2b", 0.5), 0.7), fx("glas-klirr-1", at("2b", 1.3), 0.6), fx("nos-1", at("2b", 2.3), 0.7), fx("mmm-1", at("2b", 2.9), 0.6)]);
        l.extend([fx("skrammel-1", at("3b", 0.2), 0.7), fx("klonk-1", at("3b", 1.0), 0.9), fx("duns-2", at("3b", 1.15), 0.8), fx("skrammel-2", at("3b", 1.3), 0.7), fx("boing-1", at("3b", 1.5), 0.4)]);
        l.extend([fx("skrammel-1", at("4b", 0.3), 0.7), fx("plopp-1", at("4b", 1.2), 0.7), fx("rull-1", at("4b", 1.6), 0.6)]);
        l.extend([fx("bokblad-1", at("5b", 0.4), 0.8), fx("fniss-3", at("5b", 1.8), 0.6), fx("bokblad-1", at("5b", 2.4), 0.8)]);
        // bullen: älgen luktar, gapar och fnissar
        l.extend([fx("nos-2", at("2x", 0.95), 0.8), fx("mmm-2", at("2x", 1.35), 0.6), fx("gasp-1", at("2x", 2.5), 0.5), fx("fniss-2", at("2x", 3.5), 0.7)]);
        // filten: klumpen hasar in, filten far av, och kastas bort
        l.extend((0..8).map(|k| fx(&format!("steg-{}", 1 + k % 4), at("3c", 0.2 + 0.45 * k as f64), 0.3)));
        l.push(json!({ "fil": "assets/ljud/effekter/prassel/prassel-tyg.mp3", "t": at("3c", 0.2), "vol": 0.5, "langd": 3.5, "fade": 0.4 }));
        l.extend([fx("swoosh-3", at("3x", REV), 0.5), fx("pop-2", at("3x", REV + FANG), 0.6), fx("fniss-1", at("3x", REV + 0.9), 0.7), fx("swoosh-2", at("3g", SLAPP3), 0.5), fx("duns-3", at("3g", SLAPP3 + 1.0), 0.45)]);
        // blåbäret: ploppar loss, rullar, och hoppar tillbaka
        l.extend([fx("plopp-1", at("4c", 1.5), 0.7), fx("duns-4", at("4c", 2.4), 0.4), fx("rull-2", at("4c", 2.5), 0.6), fx("boing-2", at("4x", 2.45), 0.6), fx("pop-3", at("4x", 3.2), 0.6), fx("fniss-4", at("4x", 3.6), 0.6)]);
        // boken: älgen bläddrar, går in i väskan
        l.extend([fx("bokblad-1", at("5c", 1.6), 0.7), fx("duns-1", at("5c", 3.9), 0.9), fx("ooh-2", at("5c", 4.15), 0.6)]);
        // locket som poppar upp, bänken, bullen
        l.extend([fx("boing-3", at("f2", 2.2), 0.6), fx("duns-1", at("f2", 3.75), 0.8), fx("lampa-klick-1", at("f2", 3.82), 0.9), fx("duns-2", at("g5", 3.25), 0.5)]);
        l.extend([fx("boing-4", at("g7", 0.3), 0.5), fx("pop-1", at("g7", 1.2), 0.5), fx("bett-saftigt-1", at("g8", 1.45), 0.8), fx("mmm-3", at("g8", 2.3), 0.6)]);
        l
    }
}
