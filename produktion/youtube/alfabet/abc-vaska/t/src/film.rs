//! ABC väska T – Älgen ska på kalas, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-t/manus.md.
//! Fem slingor (tulpan, tröja, kakan som är fel, tåg, tuta), väskan som åker iväg själv, och kalaset där det är T:et som fyller år.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const TULPAN: SakTal = sak("tulpan.png", 320., 560., (160., 452.), (-30., 440.), 0.56, None, &[]);
const TROJA: SakTal = sak("troja.png", 560., 352., (280., 322.), (280., 322.), 0.60, None, &[]);
const KAKA: SakTal = sak("kaka.png", 560., 558., (280., 520.), (280., 520.), 0.504, None, &[]);
const TAG: SakTal = sak("tag.png", 560., 253., (290., 228.), (290., 228.), 0.62, None, &[]);
const TUTA: SakTal = sak("tuta.png", 560., 320., (398., 262.), (398., 262.), 0.504, None, &[]);

const SLAG: &[Slag] = &[
    // öppningen: hatten fortsätter när älgen bromsar
    slag("a1", Sidan, 7.6, &[(3.7, "Hej, älgen!"), (5.4, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska på kalas!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven T!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på T får följa med.")]),
    // 1 tulpanen: älgen luktar och nyser
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.2, &[(0.5, "Vad letar älgen efter?")]),
    slag("1c", Sidan, 2.5, &[]),
    slag("1d", Sidan, 2.4, &[(0.4, "En tulpan!")]),
    slag("1x", Sidan, 5.8, &[(3.8, "Prosit, älgen!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar tulpan på T?")]),
    slag("1f", Sidan, 2.6, &[(0.2, "Ja! Tulpan börjar på T.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.5, &[(1.4, "Tulpanen ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 tröjan: den sitter på hornen, och ärmarna vinkar
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.2, &[(0.8, "Vad hämtar älgen nu?")]),
    slag("2c", Sidan, 2.5, &[]),
    slag("2x", Sidan, 7.6, &[(1.0, "Vem är det som vinkar?")]),
    slag("2d", Sidan, 2.4, &[(0.4, "En tröja!")]),
    slag("2e", Sidan, 5.2, &[(0.5, "Börjar tröja på T?")]),
    slag("2f", Sidan, 2.8, &[(0.2, "Ja! Tröja börjar också på T.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Tröjan ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 kakan: den rullar in som ett hjul. Kaka börjar på K
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 2.6, &[(0.6, "Vad är det som rullar?")]),
    slag("3x", Sidan, 6.4, &[]),
    slag("3d", Sidan, 2.4, &[(0.4, "En kaka!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar kaka på T?")]),
    slag("3f", Sidan, 3.2, &[(0.3, "Nej. Kaka börjar på K.")]),
    slag("3g", Sidan, 5.4, &[(0.4, "Kakan får stanna hemma.")]),
    // 4 tåget: det följer efter älgen som en valp
    slag("4q", Uppifran, 2.4, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.6, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 3.4, &[(1.4, "Vad kommer där?")]),
    slag("4x", Sidan, 8.4, &[(4.4, "Nämen! Tåget följer efter älgen!")]),
    slag("4d", Sidan, 2.4, &[(0.4, "Ett tåg!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Tåg börjar på T.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.5, &[(1.4, "Tåget ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 tutan: bakfram
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.2, &[(0.4, "Vad gör älgen nu?")]),
    slag("5c", Sidan, 2.3, &[]),
    slag("5x", Sidan, 9.8, &[(3.0, "Men den är ju bakfram!"), (7.9, "Så högt det lät!")]),
    slag("5d", Sidan, 2.4, &[(0.4, "En tuta!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Tuta börjar på T.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.5, &[(1.4, "Tutan ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // väskan är full, och tåget kör i väg med den
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Tulpan."), (3.6, "Tröja."), (4.8, "Tåg."), (6.0, "Tuta."), (7.3, "Alla börjar på T!")]),
    slag("f2", Sidan, 6.4, &[(1.1, "Väskan är full."), (4.3, "Oj! Väskan åker iväg!")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu springer älgen till kalaset!")]),
    // kalaset
    slag("g1", Sidan, 5.2, &[(3.8, "Framme!")]),
    slag("g2", Sidan, 5.0, &[(0.5, "Men bordet är tomt!"), (2.9, "Kakan är ju hemma.")]),
    slag("g3", Sidan, 7.6, &[(0.6, "Kritan ritar något på T."), (3.4, "Hmm."), (4.8, "Vad blir det?")]),
    slag("g4", Sidan, 5.4, &[(0.5, "En tårta!"), (2.1, "Tårta börjar på T."), (3.9, "Tack, kritan!")]),
    slag("g5", Sidan, 11.2, &[(0.5, "Vem är det som fyller år?"), (3.0, "Är det älgen?"), (9.8, "Det är T!")]),
    slag("g5b", Sidan, 2.8, &[(0.4, "Grattis, T!")]),
    slag("g6", Sidan, 6.6, &[(1.0, "Tulpan."), (2.3, "Tröja."), (3.6, "Tåg."), (5.0, "Och en tuta!")]),
    slag("g7", Sidan, 3.4, &[]),
    slag("g7b", Sidan, 1.7, &[]),
    slag("g8", Sidan, 4.2, &[(0.6, "Nu är det kalas!")]),      // här klipps filmen i en mix
    // T:et i helbild och hej då
    slag("h1", Kort, 10.8, &[(0.5, "Bokstaven T."), (2.2, "Tulpan."), (3.4, "Tröja."), (4.6, "Tåg."), (5.8, "Tuta."), (7.0, "Tårta."), (8.6, "Alla börjar på T!")]),
    slag("h2", Sidan, 6.2, &[(0.8, "Hej då, älgen!"), (2.9, "Hej då, T!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-t",
    vagg: "#E9DFF5", golv: "#F5F0FB", list: "#D2C2E8", skugga: "#4A2E6E", farg: "#8A5A3C", linje: "#6E452C",
    toner: ["abc-t-recept-3/x-glad.m4a", "abc-t-recept-3/x-ja.m4a", "abc-t-recept-3/x-nej.m4a", "abc-t-recept-3/x-hejda.m4a"],
    huvud: [0., -215., 40., 50.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [435., 70.5, 150.5, 217.], plagg_under: false,      // hatten ligger ovanpå pannan
    ting: [
        Ting { bild: "tulpan", wh: [320., 560.], ord: "tulpan", tal: &TULPAN, v: -8., ut: 1., hand: [946., 459.], slapp: [920., 449.] },
        Ting { bild: "troja", wh: [560., 352.], ord: "tröja", tal: &TROJA, v: -10., ut: -1., hand: [946., 467.], slapp: [926., 454.] },
        Ting { bild: "kaka", wh: [560., 558.], ord: "kaka", tal: &KAKA, v: -8., ut: 1., hand: [943., 437.], slapp: [953., 465.] },
        Ting { bild: "tag", wh: [560., 253.], ord: "tåg", tal: &TAG, v: -8., ut: -1., hand: [946., 488.], slapp: [926., 474.] },
        Ting { bild: "tuta", wh: [560., 320.], ord: "tuta", tal: &TUTA, v: -8., ut: 1., hand: [903., 505.], slapp: [883., 501.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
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
const ATJO: f64 = 2.8;                    // s in i 1x
const PFFF: f64 = 1.35;                    // s in i 5x: bakfram, vänder, tut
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
    [skutt("a1", 2.3, 0.5, 78., -17., 3.35), skutt("1x", ATJO, 0.55, 88., 17., 5.0), skutt("5x", TUT + 0.05, 0.45, 46., 18., 9.1), skutt("g7", TUT_2 + 0.05, 0.4, 40., 14., 2.7)].iter().fold([0., 0.], |a, b| [a[0] + b[0], a[1] + b[1]])
}
/// tröjan sitter på hornen från 2c tills älgen tar ner den
fn pa_hornen(m: &M, t: f64) -> bool { t >= m.t0("2c") - 0.2 && t < m.t0("2d") }
/// ärmarna: grader uppåt, vänster och höger i bild
fn armarna(m: &M, t: f64) -> [f64; 2] {
    let s = t - m.t0("2x"); let g = t - m.t0("g6"); let h = t - m.t0("h2");
    let vink = |k: f64, fas: f64| k * (74. + 17. * sv(t + fas, 1.5));
    if t < m.t0("f1") { let hang = 7. * sv(t, 2.4) * (1. - e(s, 0., 0.6)); [hang + vink(stund(s, 3.7, 6.7, 0.3), 0.), hang + vink(stund(s, 4.8, 6.7, 0.3), 0.3)] }
    else { [vink(stund(h, 1.0, 5.8, 0.3), 0.), vink(stund(g, 2.75, 3.9, 0.25) + stund(t - m.t0("g8"), 0.4, 4.2, 0.3) + stund(h, 1.0, 5.8, 0.3), 0.3)] }
}
/// tröjan i tre lager (900 px bred bild) i en ruta med bredden b och övre vänstra hörnet i (x, y)
fn trojan<'a>(ctx: &FFramesContext<'a, '_>, x: f64, y: f64, b: f64, [v, h]: [f64; 2]) -> Svgr<'a> {
    let del = |n: &str, r: f64, px: f64| ctx.get_image(n).map(|im| svgr!(<g transform={format!("rotate({r:.2} {px} 122)")}><image href={im.href()} width="900" height="566" /></g>));
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale({:.4})", b / 900.)}>{del("troja-arm-v.png", v, 276.)}{del("troja-arm-h.png", -h, 624.)}{del("troja-kropp.png", 0., 450.)}</g>)
}

// ---- i älgens rigg (som i s/) ----
fn i_riggen<'a>(x: f64, inre: Svgr<'a>) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)">
        <g transform={format!("translate(960 1000) scale({ES}) translate(-512 {})", -ella::FOTTER)}>{inre}</g></g>)
}
fn figuren((f, p): &Fp) -> String {
    let b = &p.bas;
    format!("translate({:.2} {:.2}) rotate({:.3} 512 {})", b.x, b.lyft - p.golv.first().copied().unwrap_or(0.), f.luta + b.luta + 2. * b.rikt, ella::FOTTER)
}

/// tutan vid munnen, med armen som håller i munstycket. vand: −1 bakfram (rullen mot mulen), 1 rätt. ut: hur långt remsan är utrullad, 0–1.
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
/// remsan rullar ut och in igen, tl från tutet
fn remsan(tl: f64) -> f64 { e(tl, 0., 0.24) * (1. - e(tl, 0.75, 1.15)) }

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
                else { let upp = stund(s, 2.55, 3.6, 0.15);
                    let fp = ser(min(min(star_fp(0., [0., 0.], t), "overraskad", 1. - e(s, 3.4, 3.55)), "jatteglad", stund(s, 3.5, 5.2, 0.15)), [-3., -15.], upp);
                    let (f, mut p) = vinka(fp, s - 3.9, stund(s, 3.9, 5.5, 0.3));
                    p.bas.upp += 0.45 * upp; p.bas.strack += -0.05 * puls(s, 3.1, 3.4) + 0.05 * puls(s, 3.35, 3.7);
                    // efter frågan: en stolt blick upp mot hatten, så att tofsen gungar
                    let svar = stund(s, 6.5, 7.6, 0.2); let (f, mut p) = ser(min((f, p), "mallig", svar), [0., -14.], svar); p.bas.upp += 0.4 * svar; p.bas.luta += 2.5 * sv(s, 1.6) * svar;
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
            "2x" => {
                let bl = lin(s, &[(4.1, 0.), (4.3, -1.), (4.95, -1.), (5.15, 1.), (5.8, 1.), (6.0, 0.)]); let upp = stund(s, 5.95, 6.9, 0.2);
                let fp = star_fp(0.4 * bl - 0.3 * stund(s, 0., 1.2, 0.2), [-10. * stund(s, 0., 1.2, 0.2), -6. * stund(s, 0., 1.2, 0.2)], t);
                let fp = min(min(min(min(fp, "jatteglad", 1. - e(s, 1.3, 1.5)), "mallig", stund(s, 2.0, 3.7, 0.15)), "overraskad", stund(s, 4.1, 6.3, 0.12)), "jatteglad", e(s, 6.3, 6.45));
                let fp = ser(fp, [15. * bl, -7. * bl.abs() - 15. * upp], e(s, 4.1, 4.25));
                let (f, mut p) = bas(vinka(fp, s - 0.1, stund(s, 0.1, 1.9, 0.3)), |f, p| R.nicka(f, p, s - 2.3, 1.3, 2.));
                p.bas.upp += 0.4 * upp; fniss(&mut p, s, stund(s, 6.4, 7.6, 0.2));
                (HEMMA, (f, p), None)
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
            // tutan bakfram: helt säker på sin sak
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

impl Bokstav for T {
    fn film(&self) -> Film { FILM }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { T::vaskan_x(self, m, t) }
    fn lock(&self, m: &M, t: f64) -> f64 { if m.ute(t) { e(t, m.t0("g6"), m.t0("g6") + 0.45) } else { m.lock(t) } }
    /// tåget kör inne i väskan: den darrar, och rullar i väg
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] { let s = t - m.t0("f2"); let k = stund(s, 2.6, 12., 0.4) * if m.ute(t) { 1. - e(t - m.t0("g1"), 1.6, 2.0) } else { 1. }; [0.8 * sv(t, 5.5) * k, 5. * sv(t, 2.8).abs() * k] }
    fn small(&self, m: &M) -> Vec<f64> { [("3x", 1.5), ("5x", TUT + 0.24)].map(|(id, s)| m.t0(id) + s).to_vec() }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { let [a, b, c, _] = t_toner(m); vec![(a, 1, false), (b, 1, false), (c, 1, false)] }      // hej då-tonen är motorns
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id { "1x" => Some([HEMMA, 500., 1.42]), "2x" => Some([HEMMA, 500., 1.4]), "5x" => Some([1130., 520., 1.25]), "g5b" => Some([T_X, 420., 2.0]), "g7" => Some([1155., 520., 1.14]), "g7b" => Some([T_X, 430., 2.0]), _ => None }
    }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        // på kalaset är märket ute ur hörnet: motorns eget göms ovanför bilden, kommer ner till arket (h1) och åker upp igen
        let g5 = t - m.t0("g5"); let h1 = t - m.t0("h1"); let h2 = t - m.t0("h2");
        if g5 >= HOPPAR_NER { return Min { hopp: 900. * (1. - e(h1, -0.35, 0.3)) + 900. * e(h2, -0.2, 0.45), blick: Some(0.), ..Min::default() }; }
        // otåligt varje gång en sak landar i väskan
        let landat: f64 = [1, 2, 4, 5].iter().map(|&i| stund(t - m.landar(i), 0.1, 1.0, 0.2)).sum();
        let vantar = if id == "g5" { e(s, 1.0, 6.4) } else { 0. };      // det är ju jag!
        let kalas = if id == "f3" { 30. * puls(s, 1.5, 1.9) + 20. * puls(s, 1.95, 2.3) } else { 0. };
        Min { hopp: kalas + 26. * sv(s, 1.1).abs() * vantar + 14. * sv(t, 2.2).abs() * landat, vick: (6. * landat + 15. * vantar) * sv(t, 1.9), blick: match id { "5b" => Some(sv(s, 0.45)), "3b" => Some(0.9), "f2" => Some(kl(-1., 1., (T::vaskan_x(self, m, t) - 300.) / 900.)), "g5" => Some(0.6), _ => None }, ..Min::default() }
    }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        // i helbilden sitter hatten på sidan, så att tårtan och ordet får plats ovanför
        if t >= m.t0("h1") - 0.6 { bild(ctx, "hatt.png", [301., 412.], 86., -112., 62., 40., [1., 1.], 1.) } else { Svgr::empty() }
    }

    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i { 1 => [34. * (3. * PI * u).sin() * k, -40. * k, 170. * u + 16. * (4. * PI * u).sin() * k],      // singlar ner med blomman uppåt
            2 => [0., -26. * k, 170. * u + 24. * (4. * PI * u).sin() * k], 4 => [0., 0., 170. * u - 14. * k], _ => [0., 0., 60. * u] }
    }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        let ut = |hz: f64, tid: f64| if s > 0. { sv(s, hz) * (1. - kl(0., 1., s / tid)) } else { 0. };
        match i { 1 => [0., 0., 9. * ut(0.9, 1.2)], 2 => [0., 0., 8. * ut(1.9, 1.3)], 4 => [26. * ut(0.75, 1.5), 0., 0.], 5 => [0., 0., 6. * ut(2.6, 0.8)], _ => [0.; 3] }
    }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { (i == 4).then_some(("leksakstut-4", 0.35)) }

    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        if pa_hornen(m, t) {
            // tröjan sitter över hatten, och tofsen sticker upp ur halsen
            return svgr!(<g>{trojan(ctx, 342., 84., 340., armarna(m, t))}<clipPath id="tofs"><rect x="430" y="0" width="160" height="112" /></clipPath><g clip-path="url(#tofs)" transform="translate(0 -4)">{plagg}</g></g>);
        }
        let [lyft, v] = hatten(m, t);
        let hatt = if lyft < 1. && v.abs() < 0.5 { plagg } else { ctx.get_image("hatt.png").map(|im| svgr!(<image href={im.href()} x="435" y="70.5" width="150.5" height="206" />)).unwrap_or_else(Svgr::empty) };
        svgr!(<g transform={format!("translate(0 {:.2}) rotate({v:.2} 510 262)", -lyft)}>{hatt}</g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        // bladen från rabatten ligger kvar tills tulpanen är i väskan
        let b = t - m.t0("1b");
        let bort = 3400. * kl(0., 1., (t - m.t0("2a") - 0.5) / 1.6).powi(2);      // älgen springer ut åt vänster, och bladen far med
        if b > 0. && t < m.t0("2b") { l.bak.push(blad(b, 0.6, 2050., 1560., GOLVKANT + 40., 0., bort)); l.fram.push(blad(b, 1.1, 2050., 1700., MARK + 80., 1., bort)); }
        // det som redan ligger i väskan syns över kanten, och trycks ner när locket stängs
        let ner = 110. * e(t - m.t0("f2"), 0.9, 1.2);
        if ner < 109. { l.i_vaskan.push(i_vaskan([1, 0, 2, 3].into_iter().filter(|&i| t >= m.t0(["1i", "2i", "4i", "5i"][i])).map(|i| topp(ctx, i, VX, ner)).collect())); }
        match id {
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
                1 => svgr!(<g transform={format!("rotate({v:.2} {x:.1} {y:.1}) translate({x:.2} {y:.2}) scale({sx:.3} {sy:.3})")}>{(u >= 1.).then(|| m.skugga(0., -2., 74., 8., 0.14))}{trojan(ctx, -b / 2., -b * 566. / 900., b, armarna(m, t))}</g>),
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
        // tulpanen
        l.extend([matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("1a", 1.8), at("1c", 0.4), 0.10, 0.5, 0.5), kort("prassel-buske/prassel-buske-1.m4a", at("1b", 0.2), 0.5, 1.4), fx("sax-klipp-1", at("1b", 1.9), 0.5)]);
        l.extend([fx("nos-1", at("1x", 0.35), 0.5), fx("nos-1", at("1x", 1.6), 0.35), fx("nysning-1", at("1x", ATJO - 0.45), 0.6), fx("pop-2", at("1x", ATJO + 0.55), 0.5), fx("pop-1", at("1x", 5.25), 0.45)]);
        // tröjan
        l.extend([fx("garderob-knarr-1", at("2b", 0.1), 0.45), fx("galgar-1", at("2b", 1.3), 0.4), kort("flagg-fladder/flagg-fladder-1.m4a", at("2b", 2.2), 0.35, 1.0)]);
        l.extend([3.8, 4.9, 5.7].map(|s| kort("flagg-fladder/flagg-fladder-1.m4a", at("2x", s), 0.3, 0.7))); l.push(fx("fniss-4", at("2x", 6.4), 0.6));
        // kakan
        l.extend([matta("effekter/rull/rull-1.m4a", at("3b", 0.2), at("3x", 1.5), 0.5, 1.6, 0.05), fx("dunk-1", at("3x", 1.5), 0.7), kort("rull/rull-1.m4a", at("3x", 1.55), 0.3, 1.0)]);
        l.extend([(2.95, 0.4), (3.45, 0.36), (3.8, 0.32), (4.05, 0.28), (4.25, 0.24), (4.42, 0.2)].map(|(s, v)| fx("dunk-1", at("3x", s), v))); l.push(fx("duns-3", at("3x", FLOPP), 0.7)); l.push(fx("puff-2", at("3x", 5.55), 0.45));
        l.extend([fx("duns-2", at("3g", 1.7), 0.6), kort("rull/rull-1.m4a", at("3g", KNUFF), 0.45, 2.0)]);
        // tåget
        l.extend([tuff(at("4a", 1.9), at("4x", 2.3), 0.4), fx("leksakstut-4", at("4x", 2.35), 0.5), tuff(at("4x", 3.35), at("4x", 4.15), 0.4), tuff(at("4x", 6.45), at("4x", 6.9), 0.4), fx("leksakstut-4", at("4x", 6.95), 0.5), fx("fniss-6", at("4x", 7.1), 0.6)]);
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
