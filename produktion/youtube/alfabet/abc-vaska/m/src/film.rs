//! ABC väska M – Älgen ska på tur med mellis, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-m/manus.md.
//! Fem slingor (mackan som byggs i luften, moroten som tandborste, cykeln som är fel, den tunga melonen, tornet av muggar), mopeden och mjölkmustaschen.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const MACKA: SakTal = sak("macka.png", 560., 393., (280., 372.), (280., 372.), 0.50, None, &[]);
const MOROT: SakTal = sak("morot.png", 620., 223., (330., 200.), (330., 200.), 0.56, None, &[]);
const CYKEL: SakTal = sak("cykel.png", 760., 709., (433., 653.), (380., 600.), 0.45, None, &[]);
const MELON: SakTal = sak("melon.png", 700., 415., (350., 380.), (89., 150.), 0.57, None, &[]);
const MUGG: SakTal = sak("mugg.png", 520., 426., (190., 404.), (190., 404.), 0.46, None, &[]);
const MJOLK: SakTal = sak("mugg-mjolk.png", 520., 426., (190., 404.), (190., 404.), 0.46, None, &[]);

const SLAG: &[Slag] = &[
    // öppningen: knackar på hjälmen, klappar sig på magen
    slag("a1", Sidan, 8.1, &[(4.0, "Hej, älgen!"), (6.1, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska på tur med mellis!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven M!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på M får följa med.")]),
    // 1 mackan: den byggs av det som kommer flygande, och osten landar på M:et
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 2.6, &[(0.5, "Vad letar älgen efter?")]),
    slag("1x", Sidan, 8.6, &[(2.0, "Nämen! Det flyger bröd!"), (4.7, "Osten landade på M!")]),
    slag("1d", Sidan, 2.4, &[(0.4, "En macka!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar macka på M?")]),
    slag("1f", Sidan, 2.6, &[(0.2, "Ja! Macka börjar på M.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.5, &[(1.4, "Mackan ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 moroten: blasten smyger i nederkanten, och moroten är älgens tandborste
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.8, &[(1.5, "Vad är det gröna?")]),
    slag("2x", Sidan, 7.8, &[(1.7, "Borstar älgen tänderna?"), (5.0, "Det är ju en morot!")]),
    slag("2d", Sidan, 2.0, &[]),
    slag("2e", Sidan, 5.2, &[(0.4, "Börjar morot på M?")]),
    slag("2f", Sidan, 3.0, &[(0.2, "Ja! Morot börjar också på M.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Moroten ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 cykeln: för stor för väskan. Cykel börjar på C
    slag("3a", Sidan, 2.3, &[]),
    slag("3c", Sidan, 3.4, &[(0.5, "Vad är det som plingar?")]),
    slag("3d", Sidan, 2.2, &[(0.4, "En cykel!")]),
    slag("3x", Sidan, 6.1, &[(2.9, "Hoppsan! Den är för stor för väskan.")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar cykel på M?")]),
    slag("3f", Sidan, 3.2, &[(0.3, "Nej. Cykel börjar på C.")]),
    slag("3g", Sidan, 4.8, &[(0.5, "Cykeln får stanna hemma.")]),
    // 4 melonen: tung, och allt hoppar
    slag("4q", Uppifran, 2.5, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.6, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 2.0, &[]),
    slag("4c", Sidan, 5.4, &[(3.3, "Är den tung, älgen?")]),
    slag("4d", Sidan, 2.4, &[(0.4, "En melon!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Melon börjar på M.")]),
    slag("4x", Sidan, 1.9, &[]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.6, &[(1.5, "Melonen ligger i väskan.")]),
    slag("4i", Sidan, 3.9, &[(1.2, "Oj! Allt hoppade!")]),
    // 5 muggen: tornet
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 1.6, &[]),
    slag("5x", Sidan, 8.8, &[(1.9, "Oj! Så många muggar!")]),
    slag("5d", Sidan, 2.4, &[(0.4, "En mugg!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Mugg börjar på M.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.6, &[(1.4, "Muggen ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: den går inte att dra
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Macka."), (3.6, "Morot."), (4.8, "Melon."), (6.0, "Mugg."), (7.4, "Alla börjar på M!")]),
    slag("f2", Sidan, 6.2, &[(0.4, "Väskan är full.")]),
    slag("f3", Sidan, 5.2, &[(1.3, "Nu går älgen ut på vägen.")]),
    // vägen
    slag("g1", Sidan, 5.4, &[(3.8, "Här är vägen!")]),
    slag("g2", Sidan, 5.6, &[(0.5, "Men hur ska älgen åka?"), (3.4, "Cykeln är ju hemma.")]),
    slag("g3", Sidan, 7.6, &[(0.6, "Kritan ritar något på M."), (3.4, "Hmm."), (4.9, "Vad blir det?")]),
    slag("g4", Sidan, 6.0, &[(0.5, "En moped!"), (2.2, "Moped börjar på M."), (4.5, "Tack, kritan!")]),
    slag("g5", Sidan, 3.8, &[]),
    slag("g6", Sidan, 6.8, &[(0.7, "Nu åker älgen moped!")]),
    // under trädet
    slag("g7", Sidan, 7.4, &[(1.5, "Macka."), (2.8, "Morot."), (4.1, "Melon."), (6.0, "Och en mugg!")]),
    slag("g8", Sidan, 1.8, &[]),
    slag("g8b", Sidan, 6.4, &[(0.5, "Älgen dricker mjölk."), (3.4, "Titta! En mjölkmustasch!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven M."), (2.2, "Macka."), (3.4, "Morot."), (4.6, "Melon."), (5.8, "Mugg."), (7.0, "Moped."), (8.6, "Alla börjar på M!")]),
    slag("h2", Sidan, 6.2, &[(0.8, "Hej då, älgen!"), (2.9, "Hej då, M!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-m",
    vagg: "#E1F0D2", golv: "#F1F8EA", list: "#C6DEB2", skugga: "#2F5A1E", farg: "#D06A35", linje: "#A9502A",
    toner: ["abc-m-recept-3/x-glad.m4a", "abc-m-recept-3/x-ja.m4a", "abc-m-recept-3/x-nej.m4a", "abc-m-recept-3/x-hejda.m4a"],
    huvud: [-175., -150., 38., 40.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [324., 165., 368.5, 399.5], plagg_under: false,      // hakremmen ligger över kinderna
    ting: [
        Ting { bild: "macka", wh: [560., 393.], ord: "macka", tal: &MACKA, v: -6., ut: 1., hand: [950., 465.], slapp: [931., 455.] },
        Ting { bild: "morot", wh: [620., 223.], ord: "morot", tal: &MOROT, v: -14., ut: -1., hand: [938., 501.], slapp: [920., 491.] },
        Ting { bild: "cykel", wh: [760., 709.], ord: "cykel", tal: &CYKEL, v: 0., ut: 1., hand: [HEMMA + CYK_DX, 720.], slapp: [930., 445.] },
        Ting { bild: "melon", wh: [700., 415.], ord: "melon", tal: &MELON, v: 0., ut: -1., hand: [HEMMA, 686.], slapp: [1193., 659.] },
        Ting { bild: "mugg", wh: [520., 426.], ord: "mugg", tal: &MUGG, v: -4., ut: 1., hand: [981., 464.], slapp: [959., 450.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[],
    charm: true, bonk: true, ute_kam: [900., 470., 0.8], vaska_ute: 130., alg_ute: AX,
    ritad: Ritad { bild: "moped.png", wh: [833., 585.], skala: MK, x: MOPED_X, fot: MARK + 8., ord: "moped", kontur: include_str!("../data/moped-kontur.json"), vanta: [-60., -330.], farg: "#2A3F78" },
    hopp: &[],      // sakerna under trädet ritas här: melonen får de andra att hoppa
};

// ---- måtten ----
const AX: f64 = 740.;                     // älgen på vägen
const MK: f64 = 0.95;                     // mopeden: bildpx → världen
const MOPED_X: f64 = 1545.;               // dess mitt på vägen
const PLATTA: [f64; 2] = [-128., -161.];  // älgens fötter på mopeden, från dess mitt och mark
const STYRE: [f64; 2] = [(507. - 416.5) * MK, (58. - 585.) * MK];
const CK: f64 = 0.58;                     // cykeln: bildpx (1024-rutan) → världen
const CYK_DX: f64 = 45.;                  // cykelns mitt till höger om älgens
const CYK_VID: f64 = 890. + 258.;         // cykelns mitt när bakhjulet rör väskans sida
const DUNK: [f64; 2] = [1.3, 2.5];        // s in i 3x
const KLAPP: [f64; 2] = [0.5, 1.0];       // s in i 3g, och då cykeln rullar
const RULLAR: f64 = 1.5;
const LYFT_M: f64 = 0.8;                  // s in i 4i: melonen har skuttat upp ur väskan och landar igen, DUNS
const FANGAR: [f64; 4] = [1.65, 6.35, 7.0, 7.65];   // s in i 1x: brödet, osten (efter M:et), salladen, brödtoppen landar i handen
const OST_M: [f64; 2] = [3.6, 5.6];       // osten landar på M:et och glider av
const FALLER: [f64; 4] = [3.3, 4.2, 5.0, 5.7];      // s in i 5x: muggarna far av, uppifrån
const HOPPAR: f64 = 1.7;                  // s in i g5: upp på mopeden
const B0: f64 = -2400.;                   // åkturen (g6), en bit från mopeden som kritan ritade. Motorns klippruta för sakerna i väskan slutar vid x 6000, så trädet får inte ligga längre bort
const C0: f64 = 3200.;                    // trädet (g7, g8, h2)
const AKER_X: f64 = B0 + 1290.;           // mopedens mitt i g6
const FART: f64 = 620.;                   // px/s
const GUPP: [f64; 2] = [2.1, 4.3];        // s in i g6 då framhjulet är på guppet
const UPP: [f64; 4] = [0.7, 2.0, 3.3, 5.1];         // s in i g7: hoppar ur väskan, framme 0,9 s senare
const PLATS: [[f64; 3]; 3] = [[1130., 985., 190.], [950., 1024., 230.], [1355., 1018., 250.]];     // mackan, moroten, melonen i gräset: [x, foten, bredden]
const GLUGG: [f64; 2] = [1.3, 2.2];       // s in i g8b: muggen vid munnen

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
/// ett hopp: 0–1–0 som en parabel mellan a och b
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
/// blicken, efter att uttrycket är satt: uttrycket har sin egen blick och skriver annars över den
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
/// från a till b i en båge, u 0–1, h px hög
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }

/// som kurva, men först i sidled och sedan ner: inget flyger över ansiktet
fn over(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], 1. - (1. - u).powf(1.8)), kurva(a, b, u, h)[1]] }

// ---- i älgens rigg (som i t/) ----
fn i_riggen<'a>(x: f64, inre: Svgr<'a>) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)">
        <g transform={format!("translate(960 1000) scale({ES}) translate(-512 {})", -ella::FOTTER)}>{inre}</g></g>)
}
fn figuren((f, p): &Fp) -> String {
    let b = &p.bas;
    format!("translate({:.2} {:.2}) rotate({:.3} 512 {})", b.x, b.lyft - p.golv.first().copied().unwrap_or(0.), f.luta + b.luta + 2. * b.rikt, ella::FOTTER)
}
/// en sak vid munnen, med armen som håller den (T:s grepp). inre ritas med munnen i (511, 498); dx, dy flyttar allt från munnen. v: armen
/// vrids så många grader neråt kring axeln, och saken följer klöven utan att vridas, så att armens rot alltid ligger på kroppen
fn vid_munnen<'a>(ctx: &FFramesContext<'a, '_>, x: f64, fp: &Fp, inre: Svgr<'a>, [dx, dy]: [f64; 2], v: f64) -> Svgr<'a> {
    let b = &fp.1.bas; let mun = [512. + (1. + b.bred) * (511. + 36. * b.rikt - 512.), ella::FOTTER + (fp.0.strack + b.strack) * (498. - 10. * b.upp - ella::FOTTER) + b.sank];
    let (sn, cs) = v.to_radians().sin_cos(); let (gx, gy) = (162., -72.); let (fx, fy) = (gx * cs - gy * sn - gx, gx * sn + gy * cs - gy);
    let arm = ctx.get_image("arm-mun.png").map(|im| svgr!(<g transform={format!("rotate({v:.2} 268 652) translate(268 652) rotate(-168) scale(1.08) translate(-300 -515)")}><image href={im.href()} width="1026" height="1024" /></g>));
    i_riggen(x, svgr!(<g transform={figuren(fp)}><g transform={format!("translate({:.2} {:.2})", mun[0] - 511. + dx, mun[1] - 498. + dy)}><g transform={format!("translate({fx:.2} {fy:.2})")}>{inre}</g>{arm}</g></g>))
}
/// samma arm med klöven på en punkt i riggen, framför det den håller i (sadeln)
fn hand_pa<'a>(ctx: &FFramesContext<'a, '_>, x: f64, fp: &Fp, [hx, hy]: [f64; 2]) -> Svgr<'a> {
    i_riggen(x, svgr!(<g transform={figuren(fp)}>{ctx.get_image("arm-mun.png").map(|im| svgr!(<g transform={format!("translate({:.2} {:.2}) translate(268 652) rotate(-168) scale(1.08) translate(-300 -515)", hx - 421., hy - 565.)}><image href={im.href()} width="1026" height="1024" /></g>))}</g>))
}
/// figurens egen vänstra arm göms bakom kroppen när vid_munnen ritar en
fn munhand((f, mut p): Fp) -> Fp { p.bas.armar[0] = 53. - f.armar[0]; p.bas.fram[0] = 0.; (f, p) }
/// höger hand (i bild) till en punkt i riggen, bakom kroppen
fn nar((f, mut p): Fp, i: usize, mal: [f64; 2], k: f64) -> Fp { p.rack[i] = k; p.mal[i] = mal; (f, p) }
/// höger hand (i bild) från vilan upp till hjälmens kant, k 0–1, i en båge utanför kroppen: älgens egen arm hela vägen. tryck 0–1: klicket
fn till_hjalmen(fp: Fp, k: f64, tryck: f64) -> Fp {
    if k <= 0. { return fp; }
    let (f, p) = bas(fp, |f, p| R.satt(f, p, 1, 74., k));
    let h0 = R.hojd(1, 0.); let vila = R.tass(1, h0); let hjalm = [728. - 30. * tryck, 258. + 6. * tryck];
    let ut = [960., 360.]; let mal = std::array::from_fn(|i| (1. - k).powi(2) * vila[i] + 2. * k * (1. - k) * ut[i] + k * k * hjalm[i]);
    nar((f, p), 1, mal, e(k, 0., 0.3))      // tonas in, så att klöven inte hoppar när armen lämnar vilan
}
/// melonen framför magen med en klöv på var sida
fn bar(fp: Fp, y: f64) -> Fp { let (f, mut p) = fram_haller(fp, [y, y], 1., true); p.bas.klapp = 30.; p.bas.gang = 0.; (f, p) }

/// cykeln med hjulens mark i (x, fot): v grader runt framhjulets kontakt med golvet (bakhjulet lyfts), rull är sträckan i px som hjulen har snurrat
fn cykeln<'a>(m: &M, ctx: &FFramesContext<'a, '_>, x: f64, v: f64, rull: f64) -> Svgr<'a> {
    let fot = MARK + 14.; const R: f64 = 176.; let hv = (rull / (R * CK)).to_degrees();
    let hjul = |nx: f64| ctx.get_image("cykel-hjul.png").map(|im| svgr!(<g transform={format!("translate({nx} 673) rotate({hv:.2}) translate({:.2} {:.2})", -HJUL[0], -HJUL[1])}><image href={im.href()} width="1024" height="1024" /></g>));
    svgr!(<g>{m.skugga(x, fot - 3., 270., 11., 0.13)}
        <g transform={format!("translate({x:.2} {fot}) rotate({v:.2} {:.2} 0) scale({CK}) translate(-511 -845)", 273. * CK)}>{hjul(238.)}{hjul(784.)}{ctx.get_image("cykel-ram.png").map(|im| svgr!(<image href={im.href()} width="1024" height="1024" />))}</g></g>)
}
/// cykelns mitt och bakhjulets lyft (grader) i 3x: två försök mot väskan
fn cykel_x(s: f64) -> (f64, f64) {
    let mut x = HEMMA + CYK_DX; let mut v = 0.;
    for d in DUNK { let k = e(s, d - 0.55, d) * (1. - e(s, d + 0.12, d + 0.75)); x += (CYK_VID - HEMMA - CYK_DX) * k; v += 13. * puls(s, d - 0.12, d + 0.5); }
    (x, v)
}
/// topparna av det som redan ligger i väskan sticker upp över kanten. i: 0 mackan, 1 moroten, 2 melonen, 3 muggen. ner: px nedåt
fn topp<'a>(ctx: &FFramesContext<'a, '_>, i: usize, vx: f64, ner: f64) -> Svgr<'a> {
    let y = 712. + ner;
    match i { 0 => bild(ctx, "macka.png", [560., 393.], vx - 190., y + 74., 190., -5., [1., 1.], 1.), 1 => bild(ctx, "morot.png", [620., 223.], vx - 60., y + 48., 210., 158., [1., 1.], 1.),
        2 => bild(ctx, "melon.png", [700., 415.], vx + 70., y + 74., 235., 3., [1., 1.], 1.), _ => bild(ctx, "mugg.png", [520., 426.], vx + 225., y + 56., 122., 5., [1., 1.], 1.) }
}
fn i_vaskan<'a>(sak: Vec<Svgr<'a>>) -> Svgr<'a> { svgr!(<g><clipPath id="kanten"><rect x="-1000" y="0" width="40000" height="800" /></clipPath><g clip-path="url(#kanten)">{sak}</g></g>) }

// ---- mackan i luften ----
const HORNET: [f64; 2] = [195., 180.];    // märkets hörn i bild (motorns HORN)
const HANDEN: [f64; 2] = [952., 520.];    // handflatan när armen är rakt ut
/// det som kommer flygande: (bilden, måtten, bredden, hur platt den ligger i handen, höjden i högen)
const LAGREN: [(&str, [f64; 2], f64, f64, f64); 4] = [("brod.png", [269., 266.], 176., 0.44, 0.), ("ost-hal.png", [253., 254.], 172., 0.40, 17.), ("sallad.png", [255., 279.], 176., 0.38, 32.), ("brod-topp.png", [281., 273.], 178., 0.52, 56.)];
fn lager<'a>(ctx: &FFramesContext<'a, '_>, i: usize, [x, y]: [f64; 2], v: f64, platt: f64) -> Svgr<'a> {
    let (namn, wh, b, sy, _) = LAGREN[i]; let v = if i == 2 { v + 38. * platt } else { v };
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale(1 {:.3})", mix(1., sy, platt))}>{bild(ctx, namn, wh, 0., 0., b, v, [1., 1.], 1.)}</g>)
}
/// M:ets hål i osten: ostens mitt i märkets mått, så att ögonen tittar ut genom det stora hålet
const OST_MITT: [f64; 2] = [-45., -25.];
fn ost_glid(s: f64) -> f64 { 150. * e(s, OST_M[1] - 0.55, OST_M[1]).powi(2) }

// ---- tornet ----
const FARGER: [&str; 5] = ["mugg.png", "mugg-bla.png", "mugg-gul.png", "mugg-lila.png", "mugg-teal.png"];
const MB: f64 = 520. * 0.46 * ES;         // muggens bredd i bild
const STEG: f64 = 96.;                    // från mugg till mugg i tornet
fn torn_luta(s: f64) -> f64 { let k = stund(s, 0.2, 6.0, 0.5); let kvar = 5. - FALLER.iter().filter(|&&a| s >= a).count() as f64; k * (6. + 2.5 * e(s, 2.2, 3.2)) * sv(s, 0.62) * (0.4 + 0.15 * kvar) }

// ---- vägen ----
/// guppet: vägens höjd under ett hjul i x (B0-bilden), s in i g6
fn gupp_x(s: f64, g: f64) -> f64 { AKER_X + 273. + FART * (g - s) }
fn gupp_h(s: f64, x: f64) -> f64 { GUPP.iter().map(|&g| { let d = (x - gupp_x(s, g)) / 58.; 34. * (-d * d).exp() }).sum() }
/// mopeden i g6: [lyft, lutning i grader], ur hjulens höjd, med ett litet skumpande
fn mopedgupp(s: f64) -> [f64; 2] { let (b, f) = (gupp_h(s, AKER_X - 232.), gupp_h(s, AKER_X + 273.)); [(b + f) / 2. + 3.5 * sv(s, 3.3).abs(), -((f - b) / 505.).atan().to_degrees() + 0.5 * sv(s, 1.7)] }
fn mopeden<'a>(m: &M, ctx: &FFramesContext<'a, '_>, x: f64, [lyft, v]: [f64; 2], sy: f64) -> Svgr<'a> {
    svgr!(<g>{m.skugga(x, MARK + 13., 380., 12., 0.13)}<g transform={format!("rotate({v:.2} {x} {MARK})")}>{ctx.get_image("moped.png").map(|im| svgr!(<g transform={format!("translate({x:.2} {:.2}) scale({MK} {:.4}) translate(-416.5 -585)", MARK + 8. - lyft, MK * sy)}><image href={im.href()} width="833" height="585" /></g>))}</g></g>)
}
/// älgen på mopeden: fötterna på plattan, höger hand på styret. x0: mopedens mitt
fn pa_mopeden(fp: Fp, x0: f64, [lyft, v]: [f64; 2]) -> (f64, Fp) {
    let (f, mut p) = fp; let h = (-PLATTA[1] + lyft) / ES;
    p.golv = vec![h, h, 0.]; p.bas.luta += v; p.bas.ben = [10., -2.]; p.ben_x = [26., 40.]; p.bas.sank += 10.;
    let x = x0 + PLATTA[0]; let hand = [512. + (x0 + STYRE[0] - x) / ES, ella::FOTTER + (8. - lyft + STYRE[1]) / ES];
    (x, nar((f, p), 1, hand, 1.))
}
/// landskapet kring en plats i världen (x0), rullat off px
fn landskap<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64, off: f64, trad: bool) -> Svgr<'a> {
    let rull = |x: f64, k: f64, p: f64| (x - off * k + 700.).rem_euclid(p) - 700.;
    let kulle = |x: f64, w: f64, h: f64, farg: &'static str| svgr!(<path d={format!("M{:.1} {g} C{:.1} {y:.1} {:.1} {y:.1} {:.1} {g}Z", x - w, x - 0.45 * w, x + 0.45 * w, x + w, g = GOLVKANT, y = GOLVKANT - 1.33 * h)} fill={farg} />);
    let kullar: Vec<Svgr<'a>> = [(300., 900., 150., "#CDE8C4"), (1500., 1050., 190., "#CDE8C4"), (2700., 950., 160., "#CDE8C4"), (900., 700., 90., "#BFE0B0"), (2150., 760., 105., "#BFE0B0"), (3300., 700., 95., "#BFE0B0")].into_iter().map(|(x, w, h, f)| kulle(rull(x, 0.12, 3600.) , w, h, f)).collect();
    let vaxt = |namn: &str, wh: [f64; 2], x: f64, fot: f64, b: f64, fas: f64| vajar(star_bild(ctx, namn, wh, x, fot, b), t, x, fot, 0.9, 0.16, fas);
    // små träd långt bort, bara när vi åker: under trädet finns det stora
    let sma: Vec<Svgr<'a>> = if trad { vec![] } else { [(-250., 190.), (1150., 150.), (2350., 200.)].into_iter().map(|(x, b)| { let x = rull(x, 0.3, 3600.); star_bild(ctx, "ek.png", [1400., 1529.], x, GOLVKANT + 14., b) }).collect() };
    let sten: Vec<Svgr<'a>> = (0..18).map(|i| { let i = i as f64; let x = rull(i * 200. + 60. * (i * 1.7).sin(), 1., 3600.); svgr!(<ellipse cx={x} cy={905. + 46. * (i * 2.3).sin()} rx={9. + 4. * (i * 1.3).cos()} ry="5.5" fill="#D8C49A" />) }).collect();
    let blom: Vec<Svgr<'a>> = [(-140., "blom-bla.png", [290., 325.], 120.), (2070., "blom-rosa.png", [420., 229.], 190.), (2500., "blom-gul.png", [330., 295.], 140.)].into_iter().map(|(x, n, wh, b)| { let x = rull(x, 1., 3600.); vaxt(n, wh, x, 846., b, x0) }).collect();
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BEE3EE" /><stop offset="100%" stop-color="#E9F6EC" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="830" fill="#BEE3EE" /><rect x="-900" y="-171" width="4200" height={GOLVKANT + 171.} fill="url(#himmel)" />
        {bild(ctx, "moln-mellan.png", [420., 239.], rull(620. + 2. * (t - 200.), 0.04, 3600.), 40. + 5. * sv(t, 0.06), 400., 0., [1., 1.], 0.95)}{bild(ctx, "moln-liten.png", [300., 174.], rull(1980. + 2.5 * (t - 200.), 0.04, 3600.), -20. + 4. * sv(t + 2., 0.05), 290., 0., [1., 1.], 0.95)}
        {kullar}{sma}
        <rect x="-900" y={GOLVKANT} width="4200" height="2000" fill="#CFE8AE" /><path d={format!("M-900 {GOLVKANT} H3300")} stroke="#B4D690" stroke-width="7" stroke-linecap="round" />
        <rect x="-900" y="846" width="4200" height="128" fill="#EEDDB6" /><path d="M-900 846 H3300 M-900 974 H3300" stroke="#DCC794" stroke-width="6" />{sten}{blom}
    </g>)
}
/// tuvorna närmast oss
fn fram_tuvor<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64, off: f64) -> Vec<Svgr<'a>> {
    // under trädet står klövertuvan i vägen för sakerna i gräset
    [(-120., "tuva-bred.png", [460., 270.], 420.), (1960., "tuva-klover.png", [300., 302.], 230.), (2900., "tuva-bred.png", [460., 270.], 380.)].into_iter().filter(|w| x0 != C0 || w.1 != "tuva-klover.png").map(|(x, n, wh, b)| { let x = x0 + (x - 1.35 * off + 700.).rem_euclid(3600.) - 700.; vajar(star_bild(ctx, n, wh, x, 1170., b), t, x, 1170., 1., 0.17, x0) }).collect()
}
/// mjölkmustaschen på mulen, mellan näsborrarna och munnen, i riggens mått. k: hur stor den är
fn mustasch<'a>(k: f64) -> Svgr<'a> {
    if k <= 0. { return Svgr::empty(); }
    const D: &str = "M511 461 C496 448 470 450 456 462 C446 471 432 473 424 466 C427 484 446 494 466 490 C486 487 500 480 511 475 C522 480 536 487 556 490 C576 494 595 484 598 466 C590 473 576 471 566 462 C552 450 526 448 511 461Z";
    svgr!(<g transform={format!("translate(511 473) scale({:.3}) translate(-511 -470)", 0.93 * k)}><path d={D} fill="#FFFEFA" stroke="#CDB79B" stroke-width="5" stroke-linejoin="round" /></g>)
}

pub struct M_;
impl M_ {
    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let ja = slinga(id).map_or(0., |(i, _)| m.f.ja_s[i - 1]);
        let (x, fp, sak): Alg = match id {
            // marscherar in, knackar två gånger på hjälmen, vinkar, och svarar med en klapp på magen
            "a1" => { if s < 2.6 { let (x, fp) = springer(s, UTE_H, HEMMA, 2.6, 0.5, None, t); (x, fp, None) }
                else { let knack = puls(s, 3.0, 3.3) + puls(s, 3.35, 3.65); let upp = stund(s, 2.65, 3.85, 0.2);
                    let fp = min(min(star_fp(0., [0., 0.], t), "mallig", upp), "jatteglad", stund(s, 3.95, 5.5, 0.15));
                    let fp = ser(fp, [5., -13.], upp);
                    let (f, mut p) = vinka(fp, s - 4.1, stund(s, 4.0, 5.4, 0.3)); p.bas.strack -= 0.025 * knack;
                    let (mut f, mut p) = if upp > 0. { nar(bas((f, p), |f, p| R.satt(f, p, 1, 74., upp)), 1, [744. - 46. * knack, 258. + 8. * knack], upp) } else { (f, p) };
                    let klapp = stund(s, 6.0, 7.4, 0.2);
                    if klapp > 0. { let slag = sv(s - 6.2, 1.6).max(0.); let (f2, p2) = fram_haller(min((f, p), "jatteglad", klapp), [40., 40.], 1., false); (f, p) = (f2, p2); p.bas.hall[0] = 0.; p.bas.klapp += 40. + 14. * slag; p.bas.fram[0] = klapp; p.bas.armar[0] *= klapp; p.bas.bred += 0.012 * slag; }
                    (HEMMA, (f, p), None) } }
            // springer in under det flygande brödet med handen rakt ut
            "1x" => {
                let bl = lin(s, &[(1.8, 0.), (2.0, 0.6), (2.9, 1.), (3.5, -1.), (5.6, -1.), (5.75, -0.4), (6.5, 0.7), (7.6, 0.)]);
                let (x, fp) = if s < 1.6 { springer(s, UTE_H, HEMMA, 1.6, 0.4, Some(0.), t) } else { (HEMMA, haller(star_fp(-0.25 * e(s, 1.6, 1.9), [0., 0.], t), 48. - FANGAR.iter().map(|a| 5. * puls(s, a - 0.03, a + 0.3)).sum::<f64>(), 1., 0.)) };
                let fp = min(min(min(fp, "overraskad", stund(s, 0.3, 3.0, 0.12)), "overraskad", stund(s, OST_M[0], OST_M[1] + 0.3, 0.1)), "jatteglad", e(s, 7.7, 7.85));
                let (f, mut p) = ser(fp, [13. * bl, -13. + 7. * e(s, 5.6, 6.2)], e(s, 0.1, 0.3) * (1. - e(s, 7.7, 7.9)));
                p.bas.hall[0] = 1.; for a in FANGAR { p.bas.strack -= 0.035 * puls(s, a, a + 0.3); } fniss(&mut p, s, stund(s, 4.3, 5.4, 0.2)); (x, (f, p), None)
            }
            // moroten är tandborsten: upp ur nederkanten, borstar, nickar stolt, tittar på den och fnissar
            "2x" => {
                let borst = stund(s, 0.9, 2.9, 0.15); let stolt = stund(s, 2.95, 5.0, 0.15); let titt = stund(s, 5.1, 6.4, 0.15);
                let fp = min(min(min(min(star_fp(0., [0., 0.], t), "jatteglad", borst), "mallig", stolt), "overraskad", titt), "jatteglad", e(s, 6.4, 6.55));
                let (f, mut p) = bas(ser(fp, [-10. * titt, 12. * titt], borst.max(titt)), |f, p| R.nicka(f, p, s - 3.6, 1.2, 2.));
                p.bas.lyft += 820. * (1. - e(s, 0.35, 1.15)); p.golv = vec![0., 0., e(s, 0.9, 1.3)]; p.bas.x += 4. * sv(s, 2.4) * borst; fniss(&mut p, s, stund(s, 6.5, 7.8, 0.2));
                (HEMMA, munhand((f, p)), None)
            }
            // cykeln: baklänges in, bakom den
            "3c" => { let fp = if s < 3.0 { gang(s, UTE_H, HEMMA, 3.0, 0., 0.4, 112.5, 1.) } else { (HEMMA, 0., 0., star_fp(0., [0., 0.], t)) };
                (fp.0, pa_styret(ser(min(fp.3, "jatteglad", 1.), [-8., 2.], 1. - e(s, 3.0, 3.2)), 1.), None) }
            "3d" => (HEMMA, pa_styret(min(star_fp(0., [0., 4.], t), "jatteglad", 1. - e(s, 1.7, 1.9)), 1.), None),
            "3x" => {
                let (cx, _) = cykel_x(s); let tar = DUNK.map(|d| puls(s, d - 0.75, d - 0.35)).iter().sum::<f64>(); let small = DUNK.map(|d| puls(s, d, d + 0.35)).iter().sum::<f64>();
                let bl = lin(s, &[(3.3, -1.), (3.5, -1.), (3.7, 0.4), (4.2, 0.4), (4.4, -1.), (4.8, -1.), (5.0, 0.3)]);
                let fp = min(min(star_fp(-0.35 * (1. - e(s, 3.3, 3.5)) + 0.35 * bl * e(s, 3.3, 3.5), [0., 0.], t), "klurig", stund(s, 0.2, DUNK[1], 0.15)), "overraskad", e(s, DUNK[1] + 0.02, DUNK[1] + 0.15));
                let (f, mut p) = ser(fp, [13. * bl, 7.], e(s, 0.2, 0.4)); p.bas.luta += 5. * tar - 5. * small; p.bas.strack -= 0.04 * tar + 0.03 * small; p.bas.lyft -= 12. * small;
                (cx - CYK_DX, pa_styret((f, p), 1.), None)
            }
            "3e" => { let fp = bl(star_fp(0., [2., 9.], t), m.pa_market(t), e(s, 0.9, 1.4)); (HEMMA, pa_styret(min(fp, "skeptisk", e(s, ja + 0.5, ja + 0.8)), 1.), None) }
            "3f" => (HEMMA, bas(pa_styret(min(star_fp(0., [0., 0.], t), "skeptisk", 1.), 1.), |f, p| R.skaka_huvud(f, p, s - 0.9, 1.7, 2.)), None),
            // en klapp på sadeln, och cykeln rullar hem
            "3g" => { let k = KLAPP.map(|a| puls(s, a, a + 0.35)).iter().sum::<f64>(); let ut = e(s, RULLAR, 3.6);
                let fp = ser(min(min(star_fp(0.45 * ut, [0., 0.], t), "ledsen", stund(s, 0., 3.4, 0.15)), "glad", e(s, 3.4, 3.6)), [mix(3., 14., ut), mix(10., 4., ut)], 1. - e(s, 3.9, 4.1));
                let (f, mut p) = fp; p.bas.strack -= 0.015 * k; p.bas.strack += 0.05 * puls(s, 3.7, 4.2); p.bas.oron = [p.bas.oron[0] - 8. * puls(s, 3.7, 4.2); 2];
                let (f, p) = vinka((f, p), s - 2.0, stund(s, 1.9, 3.5, 0.3));
                (HEMMA, if s < RULLAR { munhand((f, p)) } else { (f, p) }, None) }
            // melonen: små tunga steg, pustar, och nickar när Malin frågar
            "4c" => { let d = 2.7; let g = if s < d { let g = gang(s, UTE_V, HEMMA, d, 0.1, 0.4, 105., 1.); (g.0, g.3) } else { (HEMMA, star_fp(0., [0., 0.], t)) };
                let fp = min(g.1, "skeptisk", stund(s, -1., 3.2, 0.12)); let (f, mut p) = bar(fp, 34. + 5. * sv(s, 1.6) * (1. - e(s, 2.5, 2.8)));
                let pust = stund(s, 2.8, 5.4, 0.3); p.bas.strack += 0.022 * sv(s, 1.3) * pust - 0.02; p.bas.luta *= 0.4;
                let (f, p) = bas(min((f, p), "glad", e(s, 3.9, 4.05)), |f, p| R.nicka(f, p, s - 4.1, 1.2, 2.)); (g.0, (f, p), Some(&MELON)) }
            "4d" => (HEMMA, bar(min(star_fp(0., [0., 6.], t), "jatteglad", 1.), 34.), Some(&MELON)),
            "4e" => { let fp = bl(star_fp(0., [0., 9.], t), m.pa_market(t), e(s, 0.5, 0.9)); (HEMMA, bar(min(fp, "jatteglad", e(s, ja + 0.5, ja + 0.8)), 34.), Some(&MELON)) }
            // gungar en gång, två gånger, och kastar
            "4x" | "4g" => { let u = if id == "4x" { s } else { s + 1.9 }; let gung = stund(u, 0.1, 2.05, 0.2) * -sv(u - 0.1, 1.05); let kast = e(u, 2.05, 2.5); let slappt = id == "4g" && s >= SLAPP - 1e-6;
                let (f, mut p) = bar(ser(min(min(star_fp(-0.35, [0., 0.], t), "klurig", 1. - e(u, 1.9, 2.05)), "overraskad", e(u, 2.45, 2.6)), [-12., 6.], 1.), 34. - 22. * kast + 10. * gung.abs());
                p.bas.luta += 6. * gung - 7. * kast * (1. - e(u, 2.7, 3.1)); p.bas.x += 26. * gung - 30. * kast; p.bas.strack += -0.04 * puls(u, 1.8, 2.3) + 0.05 * puls(u, 2.2, 2.8);
                if slappt { let k = e(s, 0.62, 0.95); p.bas.hall = [0.; 2]; p.bas.fram = [if k < 0.5 { 1. } else { 0. }; 2]; if k >= 0.5 { p.bas.armar = [0.; 2]; p.bas.klapp = 0.; p.bas.arm_y = 0.; } }
                (HEMMA, (f, p), (!slappt).then_some(&MELON)) }
            // melonen studsar till: väskan, älgen och M:et hoppar
            "4i" => { let h = 70. * bage(s, LYFT_M + 0.03, LYFT_M + 0.48) + 26. * bage(s, LYFT_M + 0.5, LYFT_M + 0.78);
                let fp = min(min(star_fp(-0.4 * (1. - e(s, 2.4, 2.6)), [0., 0.], t), "nyfiken", stund(s, 0.05, LYFT_M, 0.1)), "overraskad", stund(s, LYFT_M, 2.5, 0.06));
                let (f, mut p) = ser(min(fp, "jatteglad", e(s, 2.5, 2.65)), [-13., 5. - 12. * bage(s, 0.1, LYFT_M)], 1. - e(s, 2.4, 2.55)); p.bas.lyft -= h; p.bas.strack -= 0.05 * puls(s, LYFT_M + 0.46, LYFT_M + 0.7); p.bas.luta -= 3. * stund(s, 0.05, LYFT_M, 0.2);
                let u = kl(0., 1., h / 30.); p.bas.ben = [14. * u; 2]; fniss(&mut p, s, stund(s, 2.7, 3.9, 0.2)); (HEMMA, (f, p), None) }
            // tornet: älgen lutar åt andra hållet, muggarna far av en i taget
            "5x" => { let lu = torn_luta(s); let fall = FALLER.iter().map(|a| puls(s, *a, a + 0.35)).sum::<f64>();
                let (x, fp) = if s < 2.0 { let g = gang(s, UTE_H, HEMMA, 2.0, 0., 0.5, 112.5, 1.); (g.0, { let (f, mut p) = g.3; p.bas.gang = 0.; (f, p) }) } else { (HEMMA, star_fp(0., [0., 0.], t)) };
                let fp = min(min(min(fp, "skeptisk", stund(s, 0.2, FALLER[0], 0.12)), "overraskad", stund(s, FALLER[0], 6.9, 0.1)), "jatteglad", e(s, 6.9, 7.05));
                let (f, mut p) = haller(ser(fp, [-10., -14. + 8. * e(s, 5.6, 6.0)], 1. - e(s, 7.2, 7.4)), 50. + 3. * sv(s, 1.3) * (1. - e(s, 6., 6.4)), 1., v);
                p.bas.klapp = TORN_UT; p.bas.luta -= 0.3 * lu; p.bas.x -= 1.6 * lu; p.bas.strack -= 0.02 * fall; p.bas.hall[0] = 1.; fniss(&mut p, s, stund(s, 7.1, 8.8, 0.2)); (x, (f, p), None) }
            // väskan är full: drar en gång, två gånger, och pustar
            "f2" => { let gar = e(s, 1.75, 2.3); let x = mix(HEMMA, DRAR_X, gar); let drag = stund(s, 2.6, 3.5, 0.15) + stund(s, 3.9, 4.9, 0.15); let pust = stund(s, 5.0, 6.2, 0.2);
                let fp = min(min(min(m.pa_vaskan(1., t), "jatteglad", stund(s, 1.0, 2.3, 0.12)), "klurig", stund(s, 2.55, 5.0, 0.12)), "skeptisk", e(s, 5.0, 5.15));
                let (f, mut p) = ser(fp, [-12. * (1. - 0.6 * pust), 5.], 1.); p.bas.luta += 8. * drag + 0.8 * sv(s, 6.) * drag; p.bas.strack += -0.03 * drag + 0.03 * sv(s, 1.1) * pust; p.bas.x += 14. * drag;
                for i in 0..2 { p.bas.ben[i] += [9., -9.][i] * sv(s - 1.75, 1.8) * stund(s, 1.75, 2.3, 0.1); }
                (x, nar((f, p), 0, [512. + (HANDTAG[0] - x) / ES, ella::FOTTER + (HANDTAG[1] - MARK) / ES], stund(s, 2.3, 5.0, 0.2)), None) }
            // knuffar den i stället, bakifrån
            "f3" => { let vx = self.vaskan_x(m, t); let fram = 460. * (1. - e(s, -0.2, 0.8)); let x = vx - KNUFF_DX - fram; let kn = e(s, 0.75, 1.1); let n = (vx - VX - fram) / 95.; let amp = e(vx - VX, 5., 60.).max(1. - e(s, 0.55, 0.8));
                let fp = min(min(star_fp(0.5, [12., 2.], t), "klurig", 1. - e(s, 2.6, 2.75)), "jatteglad", e(s, 2.6, 2.75)); let (f, mut p) = fp;
                p.bas.luta += 9. * kn; for i in 0..2 { let g = (PI * (n + i as f64)).sin().max(0.) * amp; p.bas.ben_y[i] -= 26. * g; p.ben_x[i] += 26. * (PI * (n + i as f64)).cos() * amp; } p.bas.strack -= 0.02 * (2. * PI * n).cos() * amp;
                (x, nar((f, p), 1, [512. + (vx - 366. - x) / ES, ella::FOTTER - (912. - 660.) / ES], kn), None) }
            // hur ska älgen åka? Längs vägen, på klövarna och längs den igen
            "g2" => { let bl = lin(s, &[(0., 0.6), (0.4, 1.), (1.5, 1.), (1.8, 0.), (2.9, 0.), (3.2, 1.), (5.6, 1.)]); let ner = lin(s, &[(1.5, 0.), (1.8, 1.), (2.9, 1.), (3.2, 0.)]);
                let (f, p) = ser(min(min(star_fp(0.5 * bl, [0., 0.], t), "nyfiken", stund(s, -1., 3.6, 0.15)), "ledsen", e(s, 3.7, 3.85)), [14. * bl, 13. * ner], 1.); (AX, (f, { let mut p = p; p.bas.upp -= 0.4 * ner; p }), None) }
            // klick, och upp på mopeden
            "g5" => { let u = kl(0., 1., (s - HOPPAR) / 0.85); let klick = stund(s, 0.15, 1.35, 0.45);
                if u <= 0. { let (f, mut p) = min(min(star_fp(0., [0., 0.], t), "jatteglad", stund(s, -1., 0.5, 0.12)), "mallig", stund(s, 0.4, 1.4, 0.12)); p.bas.strack -= 0.06 * puls(s, HOPPAR - 0.4, HOPPAR + 0.1) + 0.02 * puls(s, 0.65, 0.95); p.bas.upp += 0.4 * klick;
                    (AX, till_hjalmen((f, p), klick, puls(s, 0.6, 0.9)), None) }
                else { let duns = 1. - 0.10 * puls(s, HOPPAR + 0.85, HOPPAR + 1.25); let (x, (f, mut p)) = pa_mopeden(min(star_fp(0.25, [8., 0.], t), "jatteglad", 1.), MOPED_X, [0., 0.]);
                    let k = e(u, 0., 1.); p.golv[0] = p.golv[0] * u * duns + 260. * 4. * u * (1. - u); p.golv[1] = 0.; p.golv[2] = 1. - k; p.rack[1] = e(u, 0.7, 1.); for i in 0..2 { p.ben_x[i] *= k; }
                    p.bas.strack -= 0.05 * puls(s, HOPPAR + 0.85, HOPPAR + 1.2); (mix(AX, x, u), (f, p), None) } }
            "g6" => { let g = mopedgupp(s); let skutt: f64 = GUPP.iter().map(|&a| puls(s, a, a + 0.45) + puls(s, a + 0.8, a + 1.25)).sum();
                let (f, mut p) = min(min(star_fp(0.3, [9., 0.], t), "jatteglad", 1. - stund(s, GUPP[0] - 0.05, GUPP[0] + 0.9, 0.1)), "overraskad", stund(s, GUPP[0] - 0.05, GUPP[0] + 0.9, 0.1)); p.bas.strack += 0.045 * skutt; p.bas.oron = [p.bas.oron[0] - 9. * skutt - 5.; 2];
                let (x, fp) = pa_mopeden((f, p), AKER_X, g); (x, fp, None) }
            // sakerna hoppar ur väskan, melonen får allt att hoppa, och muggen landar i handen
            "g7" => { let k = [0, 1, 2].iter().map(|&i| stund(s, UPP[i] + 0.35, UPP[i] + 1.2, 0.2)).sum::<f64>().min(1.); let i_handen = s >= UPP[3] + 0.9; let h = 60. * bage(s, UPP[2] + 0.93, UPP[2] + 1.33);
                let fp = min(min(star_fp(mix(-0.35, 0.4, k), [0., 0.], t), "jatteglad", 1. - stund(s, UPP[2] + 0.9, UPP[2] + 1.6, 0.06)), "overraskad", stund(s, UPP[2] + 0.9, UPP[2] + 1.6, 0.06));
                let (f, mut p) = haller(ser(fp, [mix(-11., 12., k), 5. * k], 1. - e(s, 6.2, 6.4)), 50. - 7. * puls(s, UPP[3] + 0.9, UPP[3] + 1.2), e(s, 4.9, 5.3), m.f.ting[4].v);
                p.bas.lyft -= h; if !i_handen { p.bas.hall[0] = 0.; } (C0 + AX, (f, p), i_handen.then_some(&MJOLK)) }
            // skål, rakt in i kameran
            "g8" => (C0 + AX, haller(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), 50. + 12. * stund(s, 0.4, 1.4, 0.3), 1., m.f.ting[4].v + 6. * puls(s, 0.7, 1.2)), Some(&MJOLK)),
            // dricker, sänker muggen, och är stolt utan att märka mustaschen
            "g8b" => { let dr = stund(s, GLUGG[0] - 0.1, GLUGG[1] + 0.1, 0.08); let gl = sv(s, 1.8).abs() * dr;
                let fp = min(min(min(star_fp(0., [0., 0.], t), "jatteglad", 1. - e(s, 0.5, 0.65)), "sover", dr), "jatteglad", e(s, GLUGG[1] + 0.05, GLUGG[1] + 0.2)); let (f, mut p) = ser(fp, [0., 0.], e(s, 2.6, 2.8));
                p.bas.strack += -0.015 * gl + 0.03 * stund(s, 2.8, 4.6, 0.3); p.bas.upp += 0.35 * dr; (C0 + AX, munhand((f, p)), None) }
            "h2" => { let (x, fp) = pa_mopeden(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), C0 + MOPED_X, [0., 0.]); let k = stund(s, 0.7, 5.9, 0.4); (x, bas(fp, |f, p| R.vinka(f, p, s - 0.7, k, 0)), None) }
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
}
const TORN_UT: f64 = -46.;                // så långt ut åt sidan armen med tornet hålls
const DRAR_X: f64 = 1195.;                // där älgen står när den drar i väskan
const HANDTAG: [f64; 2] = [902., 700.];   // väskans högra kant
const KNUFF_DX: f64 = 640.;               // från väskans mitt till älgens när den knuffar
/// höger hand på cykelns styre, bakom det
fn pa_styret(fp: Fp, k: f64) -> Fp { nar(munhand(fp), 1, [512. + (CYK_DX + 225. * CK) / ES, 660.], k) }
const SADEL: [f64; 2] = [446., 578.];      // klöven på sadeln, i riggen

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-pa-tur-med-mellis", "04-kritan-ritar-en-bokstav", "05-bokstaven-em", "06-bara-saker-pa-em-far-folja", "07-vad-letar-algen-efter", "08-namen-det-flyger-brod", "09-osten-landade-pa-em", "10-en-macka", "11-borjar-macka-pa-em", "12-ja-macka-borjar-pa-em", "13-mackan-ligger-i-vaskan", "14-vad-ar-det-grona", "15-borstar-algen-tanderna", "16-det-ar-ju-en-morot", "17-borjar-morot-pa-em", "18-ja-morot-borjar-ocksa-pa-em", "19-moroten-ligger-i-vaskan", "20-vad-ar-det-som-plingar", "21-en-cykel", "22-hoppsan-den-ar-for-stor-for", "23-borjar-cykel-pa-em", "24-nej-cykel-borjar-pa-se", "25-cykeln-far-stanna-hemma", "26-vad-fattas-har", "27-ar-den-tung-algen", "28-en-melon", "29-melon-borjar-pa-em", "31-melonen-ligger-i-vaskan", "30-oj-allt-hoppade", "32-och-vad-fattas-har", "33-oj-sa-manga-muggar", "34-en-mugg", "35-mugg-borjar-pa-em", "36-muggen-ligger-i-vaskan", "37-vad-ligger-i-vaskan", "38-macka", "39-morot", "40-melon", "41-mugg", "43-alla-borjar-pa-em", "44-vaskan-ar-full", "45-nu-gar-algen-ut-pa-vagen", "46-har-ar-vagen", "47-men-hur-ska-algen-aka", "48-cykeln-ar-ju-hemma", "49-kritan-ritar-nagot-pa-em", "50-hmm", "51-vad-blir-det", "52-en-moped", "53-moped-borjar-pa-em", "54-tack-kritan", "55-nu-aker-algen-moped", "38-macka", "39-morot", "40-melon", "56-och-en-mugg", "57-algen-dricker-mjolk", "58-titta-en-mjolkmustasch", "59-bokstaven-em", "38-macka", "39-morot", "40-melon", "41-mugg", "42-moped", "43-alla-borjar-pa-em", "60-hej-da-algen", "61-hej-da-em"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-1", 0.77), ("2i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("3a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("3g", 2.4, "alg-hmpf/alg-hmpf-1", 0.62), ("f2", 2.2, "alg-suck/alg-suck-1", 0.87)];

impl Bokstav for M_ {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-m", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id { "2x" => Some([HEMMA, 500., 1.42]), "3d" => Some([HEMMA + 40., 660., 1.55]), "3e" => Some([1120., 600., 1.2]), "5b" => Some([1010., 436., 0.84]), "4c" => None, "4d" => Some([HEMMA, 560., 1.7]), "5x" => Some([1010., 436., 0.84]), "f3" => Some([800., 540., 0.84]),
            "g6" => Some([B0 + 960., 440., 0.8]), "g7" | "h2" => Some([C0 + 900., 470., 0.8]), "g8" => Some([C0 + AX - 30., 520., 1.25]), "g8b" => Some([C0 + AX, 480., 1.95]), _ => None }
    }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 {
        if t >= m.t0("g7") - 1e-4 { return C0 + m.f.vaska_ute; }
        if t >= m.t0("g6") - 1e-4 { return AKER_X - 396. - 46. - 372.; }
        if m.ute(t) { return m.vaskan_x(t); }
        let s = t - m.t0("f3"); VX + if s > 1.2 { fard(s - 1.2, 0., 2500., 3.7, 1.6, 0.) } else { 0. }
    }
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] {
        let s4 = t - m.t0("4i") - LYFT_M; let s = t - m.t0("f2"); let drag = stund(s, 2.6, 3.5, 0.15) + stund(s, 3.9, 4.9, 0.15);
        let s7 = t - m.t0("g7") - UPP[2] - 0.9; let s6 = t - m.t0("g6");
        let mut u = [2.5 * sv(s4, 2.6) * stund(s4, 0., 0.5, 0.05) + (0.7 + 0.35 * sv(s, 6.)) * drag, 54. * bage(s4, 0., 0.42) + 16. * bage(s4, 0.44, 0.7) + 40. * bage(s7, 0.02, 0.4)];
        if (0. ..6.8).contains(&s6) { let x = self.vaskan_x(m, t); let (b, f) = (gupp_h(s6, x - 215.), gupp_h(s6, x + 215.)); u = [-((f - b) / 430.).atan().to_degrees() + 0.4 * sv(s6, 1.9), (b + f) / 2. + 3. * sv(s6 + 0.1, 3.3).abs()]; }
        u
    }
    fn lock(&self, m: &M, t: f64) -> f64 { let g = t - m.t0("g7"); if g > 0. { e(g, 0.2, 0.65) } else if m.ute(t) { 0. } else { m.lock(t) } }
    fn small(&self, m: &M) -> Vec<f64> { [("3x", DUNK[0]), ("3x", DUNK[1]), ("4i", LYFT_M), ("1x", OST_M[0]), ("g6", GUPP[0]), ("g6", GUPP[1]), ("g7", UPP[2] + 0.9)].map(|(id, s)| m.t0(id) + s).to_vec() }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { vec![(m.t0("g8b") + 4.7, 1, false)] }
    fn market(&self, _m: &M, t: f64, id: &str, s: f64) -> Min {
        let ost = id == "1x" && (OST_M[0]..OST_M[1]).contains(&s);
        Min { hopp: match id { "4i" => 40. * bage(s, LYFT_M + 0.05, LYFT_M + 0.45), "g8b" => 12. * sv(s, 2.4).abs() * stund(s, 4.6, 6.2, 0.2), _ => 0. }, vick: if ost { 5. * sv(s, 1.4) } else if id == "g8b" { 6. * sv(t, 2.4) * stund(s, 4.6, 6.2, 0.2) } else { 0. },
            blick: match id { "2b" => Some(blast(s).map_or(0., |x| kl(-1., 1., (x[0] - 700.) / 700.))), "1x" if ost => Some(sv(s, 0.7)), "1x" => Some(kl(-1., 1., 1. - 1.4 * e(s, 3.0, 3.6) + 0.8 * e(s, 5.7, 6.4))), "g8b" => Some(0.6), "f3" | "g6" => Some(0.6), _ => None }, ..Min::default() }
    }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let s = t - m.t0("1x"); let pa = [OST_MITT[0], OST_MITT[1]]; const UT: f64 = 2.75;
        // hela flykten ritas i märkets lager, så att osten är framför det hela tiden
        if (UT..OST_M[0]).contains(&s) { let u = (s - UT) / (OST_M[0] - UT); return lager(ctx, 1, kurva([2080. - HORNET[0], 230. - HORNET[1]], pa, u, 190.), 320. * (1. - u) - 4., 0.); }
        if (OST_M[1]..FANGAR[1]).contains(&s) { let u = (s - OST_M[1]) / (FANGAR[1] - OST_M[1]); let mal = [HANDEN[0] - HORNET[0], HANDEN[1] - LAGREN[1].4 - HORNET[1]]; return lager(ctx, 1, kurva([pa[0] + 37., pa[1] + 150.], mal, u, 130.), 14. * (1. - u), e(u, 0.55, 1.)); }
        if !(OST_M[0]..OST_M[1]).contains(&s) { return Svgr::empty(); }
        let d = puls(s, OST_M[0], OST_M[0] + 0.3); let g = ost_glid(s);
        bild(ctx, "ost-hal.png", [253., 254.], pa[0] + 0.25 * g, pa[1] + g, 172., -4. + 0.12 * g, [1. + 0.08 * d, 1. - 0.08 * d], 1.)
    }

    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i { 1 => [0., 26. * k, 170. * u + 10. * (4. * PI * u).sin() * k], 2 => [0., 30. * k, 170. * u - 172. * e(u, 0., 0.3) - 16. * k], 4 => [-90. * k, 4. * 85. * u * (1. - u), 170. * u - 6. * (1. - u)], _ => [0., 40. * k, 170. * u - 22. * k] }
    }
    fn i_facket(&self, m: &M, i: usize, s: f64) -> [f64; 3] {
        let ut = |hz: f64, tid: f64| if s > 0. { sv(s, hz) * (1. - kl(0., 1., s / tid)) } else { 0. };
        // melonen landar: de andra skuttar i sina fack
        let d = m.landar(i) + s - m.landar(4); let h = if i < 3 { -70. * bage(d, 0.02, 0.42) - 20. * bage(d, 0.44, 0.66) } else { 0. };
        match i { 1 => [0., h, 7. * ut(1.6, 1.0) + 10. * bage(d, 0.02, 0.42)], 2 => [10. * ut(2.2, 0.8), h, 5. * ut(2.4, 0.9) - 9. * bage(d, 0.02, 0.42)], 5 => [0., 0., 9. * ut(2.4, 0.9)], _ => [0., 0., 0.] }
    }

    fn plagget<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (a1, g5, g6, g8b) = (t - m.t0("a1"), t - m.t0("g5"), t - m.t0("g6"), t - m.t0("g8b"));
        let mut lyft = 0.; for a in GUPP { lyft += 20. * bage(g6, a + 0.03, a + 0.3) + 14. * bage(g6, a + 0.85, a + 1.1); }
        let v = -4.5 * (puls(a1, 3.05, 3.3) + puls(a1, 3.4, 3.65)) + 1.2 * puls(g5, 0.65, 0.95);
        let must = if t >= m.t0("h2") - 0.6 { 1. } else { e(g8b, GLUGG[1] - 0.2, GLUGG[1] - 0.1) };
        svgr!(<g><g transform={format!("translate(0 {:.2}) rotate({v:.2} 511 300)", -lyft)}>{plagg}</g>{mustasch(must)}</g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        // det som redan ligger i väskan syns över kanten, och trycks ner när locket stängs
        let ner = 110. * e(t - m.t0("f2"), 1.4, 1.65);
        if ner < 109. { l.i_vaskan.push(i_vaskan([1usize, 0, 2, 3].into_iter().filter(|&i| t >= m.t0(["1i", "2i", "4i", "5i"][i])).map(|i| { let u = t - m.t0("4i"); topp(ctx, i, VX, ner - 40. * bage(u - LYFT_M, 0.05, 0.5) - if i == 2 { 235. * bage(u, 0.1, LYFT_M) } else { 0. }) }).collect())); }
        match id {
            "1x" => {
                let hand = |k: f64| { let x = if s < 1.6 { springer(s, UTE_H, HEMMA, 1.6, 0.4, None, t).0 } else { HEMMA }; [HANDEN[0] + x - HEMMA, HANDEN[1] - k + FANGAR.iter().map(|a| 6. * puls(s, a - 0.03, a + 0.3)).sum::<f64>()] };
                for i in 0..4 { let h = LAGREN[i].4; let f = FANGAR[i];
                    if s >= f { let d = puls(s, f, f + 0.3); l.fram.push(svgr!(<g transform={format!("rotate({:.2} {} {})", 3. * sv(s - f, 2.6) * (1. - kl(0., 1., (s - f) / 0.8)), HANDEN[0], HANDEN[1])}>{lager(ctx, i, { let mut p = hand(h); p[1] += 5. * d; p }, 0., 1.)}</g>)); continue; }
                    let mal = hand(h);
                    if i != 1 { let d = if i == 0 { 1.45 } else { 0.95 }; let u = (s - f + d) / d; if u > 0. { l.fram.push(lager(ctx, i, over([2080., [150., 0., 200., 180.][i]], mal, u, 330.), [-200., 0., -300., 240.][i] * (1. - u), e(u, 0.75, 1.))); } }
                }
            }
            "2b" | "2x" => if let Some(x) = blast(if id == "2b" { s } else { s + 3.8 }) { if id == "2b" { l.fram.push(bild(ctx, "morot.png", [620., 223.], x[0], x[1], 640., 90. + x[2], [1., 1.], 1.)); } },
            _ => {}
        }
        if id == "2x" { if let Some((x, fp, _)) = m.algen(t) {
            let borst = stund(s, 0.9, 2.9, 0.15); let ner = e(s, 2.8, 3.1); let titt = stund(s, 5.1, 6.4, 0.2);
            // moroten ligger nästan vågrätt ovanför armen, med klöven i dess nederkant: lutad längs armen låg armen mitt i moroten (Sanna 30/12)
            let inre = bild(ctx, "morot.png", [620., 223.], 369., 512., 350., -3., [1., 1.], 1.);
            let (_, b) = (0, &fp.1.bas); let my = ella::FOTTER + (fp.0.strack + b.strack) * (493. - ella::FOTTER);
            if borst > 0.3 { l.fram.push(i_riggen(x, svgr!(<g transform={figuren(&fp)}><g transform={format!("translate(511 {my:.2})")}><rect x="-62" y="-24" width="124" height="50" rx="24" fill="#FFFDF5" stroke="#5A2B1C" stroke-width="7" /><path d="M-56 1 H56 M-28 -20 V22 M0 -20 V22 M28 -20 V22" stroke="#D9CDB8" stroke-width="4" /></g></g>))); }
            l.fram.push(vid_munnen(ctx, x, &fp, inre, [38. * sv(s, 2.2) * borst - 8. * ner, 5. * sv(s, 4.4) * borst - 14. * titt], 26. * ner));
        } }
        let sadel = |y: f64| m.algen(t).map(|(x, fp, _)| hand_pa(ctx, x, &fp, [SADEL[0], SADEL[1] - y]));
        match id {
            "3c" => { let x = if s < 3.0 { fard(s, UTE_H, HEMMA, 3.0, 0., 0.4) } else { HEMMA } + CYK_DX; l.fram.push(cykeln(m, ctx, x, 0., x)); l.fram.extend(sadel(0.)); }
            "3d" | "3e" | "3f" => { l.fram.push(cykeln(m, ctx, HEMMA + CYK_DX, 0., HEMMA + CYK_DX)); l.fram.extend(sadel(0.)); }
            "3x" => { let (x, v) = cykel_x(s); l.fram.push(cykeln(m, ctx, x, v, x)); l.fram.extend(sadel(1.6 * v)); }
            "3g" => { let u = (s - RULLAR).max(0.); let x = HEMMA + CYK_DX + 330. * u * u + 60. * u; if x < 2500. { l.fram.push(cykeln(m, ctx, x, 0., x)); } if s < RULLAR { l.fram.extend(sadel(34. * KLAPP.map(|a| puls(s, a - 0.18, a + 0.12)).iter().sum::<f64>())); } }
            "5x" => {
                let (x, luta) = (if s < 2.0 { fard(s, UTE_H, HEMMA, 2.0, 0., 0.5) } else { HEMMA }, torn_luta(s)); let bas = [x + TORN[0], TORN[1]];
                // muggarna i tornet: var och en lite mer på sned än den under
                let plats = |k: usize, lu: f64| { let (mut px, mut py) = (bas[0], bas[1]); for j in 0..k { let a = (lu * (0.6 + 0.5 * j as f64)).to_radians(); px += STEG * a.sin(); py -= STEG * a.cos(); } [px, py, lu * (0.6 + 0.5 * k as f64)] };
                for k in 0..5 {
                    let foll = if k > 0 { Some(FALLER[4 - k]) } else { None };
                    if let Some(a) = foll.filter(|&a| s >= a) {
                        // far av i en båge, studsar en gång på golvet och ut ur bild
                        let u = s - a; let [x0, y0, v0] = plats(k, torn_luta(a - 1e-3)); let hall = if k == 4 { 1. } else { -1. }; let (vx, vy, g) = (hall * if k == 4 { 760. } else { 1000. }, -[0., 420., 380., 420., 560.][k], 2300.);
                        let golv = MARK + 20.; let t1 = (-vy + f64::sqrt(vy * vy + 2. * g * (golv - y0))) / g;
                        let (px, py) = if u < t1 { (x0 + vx * u, y0 + vy * u + 0.5 * g * u * u) } else { let w = u - t1; (x0 + vx * u, golv - 760. * w + 0.5 * g * w * w) };
                        if (-500. ..2500.).contains(&px) && py < 1500. { l.fram.push(bild(ctx, FARGER[k], [520., 426.], px, py - 20., MB, v0 + hall * 330. * u, [1., 1.], 1.)); }
                    } else { let [px, py, v] = plats(k, luta); l.fram.push(bild(ctx, FARGER[k], [520., 426.], px, py, MB, v + m.f.ting[4].v * if k == 0 { 1. } else { 0. }, [1., 1.], 1.)); }
                }
            }
            _ => {}
        }
        l
    }

    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let g6 = t - m.t0("g6");
        if g6 < -1e-4 { landskap(ctx, t, 0., 0., false) } else if t < m.t0("g7") - 1e-4 { landskap(ctx, t, B0, FART * g6, false) } else { landskap(ctx, t, C0, 900., true) }
    }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        let (bas, off) = if t < m.t0("g6") - 1e-4 { (0., 0.) } else if t < m.t0("g7") - 1e-4 { (B0, FART * s) } else { (C0, 900.) };
        if id == "g6" {
            // guppen, dammet bakom bakhjulet, dragstången och mopeden
            for g in GUPP { let x = gupp_x(s, g); l.bak.push(svgr!(<path d={format!("M{:.1} {y} C{:.1} {y} {:.1} {h} {x:.1} {h} C{:.1} {h} {:.1} {y} {:.1} {y}Z", x - 125., x - 65., x - 50., x + 50., x + 65., x + 125., y = MARK + 14., h = MARK - 26.)} fill="#DFC994" stroke="#CBB27C" stroke-width="5" stroke-linejoin="round" />)); }
            let g = mopedgupp(s); let vx = self.vaskan_x(m, t); let [_, vl] = self.vaskan(m, t);
            l.bak.push(svgr!(<path d={format!("M{:.1} {:.1} L{:.1} {:.1}", vx + 340., 815. - vl, AKER_X - 370., 800. - g[0])} stroke="#8A6A45" stroke-width="13" stroke-linecap="round" />));
            l.mellan.push(mopeden(m, ctx, AKER_X, g, 1.));
            let damm: Vec<Svgr<'a>> = (0..7).map(|i| { let u = (s * 1.5 + i as f64 / 7.).fract(); let k = ((s * 1.5 + i as f64 / 7.).floor() * 2.1 + i as f64).sin(); svgr!(<circle cx={AKER_X - 262. - 300. * u} cy={MARK + 2. - (46. + 26. * k) * u} r={8. + 24. * u} fill="#FBF3DC" stroke="#DCC794" stroke-width="3" opacity={0.85 * stund(u, 0., 1., 0.35)} />) }).collect();
            l.mellan.insert(0, svgr!(<g>{damm}</g>));
        }
        // släpet: repet åker ut från mopeden till väskan, klick
        if id == "g5" { let k = e(s, HOPPAR + 1.0, HOPPAR + 1.4); if k > 0. { let (a, b) = (MOPED_X - 370., self.vaskan_x(m, t) + 340.); let x = mix(a, b, k); l.bak.push(svgr!(<path d={format!("M{a:.1} 800 Q{:.1} {:.1} {x:.1} 815", (a + x) / 2., 815. + 40. * k)} fill="none" stroke="#8A6A45" stroke-width="13" stroke-linecap="round" />)); } }
        if bas == C0 {
            let g7 = t - m.t0("g7"); let duns = UPP[2] + 0.9; let hopp = |i: f64| 1. * bage(g7, duns + 0.03 + 0.03 * i, duns + 0.4 + 0.03 * i);
            // det stora trädet bakom, och mopeden parkerad
            l.bak.push(m.skugga(C0 + 1130., 838., 420., 22., 0.12)); l.bak.push(vajar(star_bild(ctx, "ek.png", [1400., 1529.], C0 + 1130., 838., 1180.), t, C0 + 1130., 838., 0.4, 0.11, 0.));
            l.mellan.push(mopeden(m, ctx, C0 + MOPED_X, [34. * hopp(1.), 0.], 1.));
            for i in 0..3 { let a = g7 - UPP[i]; if a < 0. { continue; }
                let u = kl(0., 1., a / 0.9); let [px, fot, b] = PLATS[i]; let tg = &m.f.ting[[0, 1, 3][i]]; let h = b * tg.wh[1] / tg.wh[0]; let d = puls(a, 0.9, 1.2); let sk = 0.8 + 0.2 * u;
                let [x, y] = kurva([C0 + 130., MARK - 60.], [C0 + px, fot - h / 2.], u, [790., 1250., 760.][i]); let y = y - if i < 2 { 62. * hopp(i as f64) } else { 0. };
                let sak = sakbild(ctx, tg, x, y + 0.06 * h * d, b, [10., -10., 6.][i] * (PI * u).sin() + if i < 2 { 7. * hopp(i as f64) } else { 0. }, [sk * (1. + 0.08 * d), sk * (1. - 0.12 * d)]);
                if u < 0.12 { l.i_vaskan.push(sak); } else if u < 1. { l.fram.push(sak); } else { l.mellan.push(m.skugga(C0 + px, fot - 3., b * 0.42, 9., 0.15)); l.mellan.push(sak); } }
            // de som väntar på sin tur sticker upp över kanten
            if g7 > 0.25 { let ner = 110. * (1. - e(g7, 0.25, 0.45)); l.i_vaskan.insert(0, i_vaskan([2usize, 1, 0, 3].into_iter().filter(|&i| g7 < UPP[i]).map(|i| topp(ctx, i, C0 + 130., ner)).collect())); }
            let a = (g7 - UPP[3]) / 0.9;
            if (0. ..1.).contains(&a) { let tg = &m.f.ting[4]; let mal = [tg.hand[0] - HEMMA + C0 + AX, tg.hand[1]]; let [x, y] = kurva([C0 + 130., MARK - 105.], mal, a, 230.);
                let sak = bild(ctx, "mugg-mjolk.png", [520., 426.], x, y, MB, tg.v * a - 16. * (PI * a).sin(), [0.85 + 0.15 * a; 2], 1.); if a < 0.3 { l.i_vaskan.push(sak); } else { l.fram.push(sak); } }
            // i hejdåbilden står muggen i gräset
            if id == "h2" { l.mellan.push(m.skugga(C0 + 745., 1018., 60., 8., 0.15)); l.mellan.push(star_bild(ctx, "mugg.png", [520., 426.], C0 + 760., 1022., 160.)); }
        }
        if id == "g8b" { if let Some((x, fp, _)) = m.algen(t) {
            let ner = 1. - stund(s, GLUGG[0] - 0.4, GLUGG[1] + 0.4, 0.4); let v = -9. * stund(s, GLUGG[0], GLUGG[1], 0.2);
            let kvar = 1. - e(s, GLUGG[0] + 0.3, GLUGG[1]);
            let inre = svgr!(<g>{bild(ctx, "mugg.png", [520., 426.], 468., 590., 240., v, [-1., 1.], 1.)}{if kvar > 0. { bild(ctx, "mugg-mjolk.png", [520., 426.], 468., 590., 240., v, [-1., 1.], kvar) } else { Svgr::empty() }}</g>);
            l.fram.push(vid_munnen(ctx, x, &fp, inre, [0., -22. * (1. - ner)], 42. * ner));
        } }
        if id != "g8" && id != "g8b" { l.fram.extend(fram_tuvor(ctx, t, bas, off)); }
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s;
        let kort = |fil: &str, t: f64, vol: f64, langd: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}"), "t": t, "vol": vol, "langd": langd, "fade": 0.2 });
        let mut l = vec![];
        // hjälmen, magen
        l.extend([fx("knack-1", at("a1", 3.12), 0.5), fx("knack-1", at("a1", 3.48), 0.5), fx("landa-mjuk-2", at("a1", 6.35), 0.35), fx("landa-mjuk-2", at("a1", 6.98), 0.35)]);
        // mackan
        l.extend([fx("kista-lock-1", at("1b", 0.2), 0.5), fx("dunk-1", at("1b", 1.5), 0.4), fx("dunk-1", at("1b", 1.85), 0.4), fx("dunk-1", at("1b", 2.2), 0.4)]);
        for (i, f) in FANGAR.iter().enumerate() { l.extend([fx("swoosh-2", at("1x", f - 0.7), 0.3), fx(["landa-mjuk-2", "landa-mjuk-4", "landa-mjuk-6", "landa-mjuk-3"][i], at("1x", *f), 0.7)]); }
        l.extend([fx("swoosh-3", at("1x", 2.8), 0.4), fx("puff-2", at("1x", OST_M[0]), 0.9), fx("glid-1", at("1x", OST_M[1] - 0.5), 0.35), fx("fniss-5", at("1x", 4.35), 0.45)]);
        // moroten
        l.extend([fx("smyg-1", at("2b", 0.4), 0.5), fx("smyg-3", at("2b", 2.2), 0.5), fx("pop-2", at("2x", 0.6), 0.5), kort("borsta/borsta-1.m4a", at("2x", 0.95), 0.6, 1.9), fx("fniss-6", at("2x", 6.5), 0.6)]);
        // cykeln
        l.extend([fx("cykelklocka-1", at("3a", 1.9), 0.4), kort("vagn-rull/vagn-rull-2.m4a", at("3c", 0.6), 0.25, 2.4)]);
        for d in DUNK { l.extend([fx("dunk-2", at("3x", d), 0.8), fx("skrammel-1", at("3x", d + 0.05), 0.3)]); }
        l.extend([fx("landa-mjuk-2", at("3g", KLAPP[0] + 0.12), 0.4), fx("landa-mjuk-2", at("3g", KLAPP[1] + 0.12), 0.4), kort("vagn-rull/vagn-rull-2.m4a", at("3g", RULLAR), 0.3, 1.8), fx("cykelklocka-1", at("3g", RULLAR + 0.5), 0.25)]);
        // melonen
        l.extend([fx("steg-stor-1", at("4b", 0.5), 0.45), fx("steg-stor-1", at("4b", 1.4), 0.6), fx("noshorning-puff-1", at("4b", 0.9), 0.3)]);
        l.extend((0..5).map(|i| fx("steg-stor-1", at("4c", 0.4 + 0.5 * i as f64), 0.35))); l.push(fx("noshorning-puff-1", at("4c", 2.85), 0.35));
        l.extend([fx("steg-stor-1", m.landar(4), 0.9), fx("landa-mjuk-1", m.landar(4) + 0.42, 0.5), fx("landa-mjuk-5", m.landar(4) + 0.48, 0.5)]);
        l.extend([fx("duns-2", at("4i", LYFT_M), 0.9), fx("steg-stor-1", at("4i", LYFT_M), 0.9), fx("skrammel-1", at("4i", LYFT_M + 0.1), 0.25), fx("landa-mjuk-1", at("4i", LYFT_M + 0.45), 0.6), fx("boing-1", at("4i", 0.1), 0.5), fx("fniss-7", at("4i", 2.6), 0.6)]);
        // tornet
        l.extend([(at("5b", 0.3), 1), (at("5b", 0.8), 3), (at("5b", 1.2), 2), (at("5x", 0.2), 4), (at("5x", 0.6), 1), (at("5x", 1.1), 3), (at("5x", 1.6), 2), (at("5x", 2.7), 4)].map(|(t, i)| fx(&format!("mugg-klink-{i}"), t, 0.35)));
        for (i, f) in FALLER.iter().enumerate() { l.extend([fx("swoosh-1", at("5x", *f), 0.2), fx(&format!("mugg-klink-{}", 2 + i % 3), at("5x", f + 0.62 + 0.13 * (3 - i) as f64 * 0.6), 0.7)]); }
        l.push(fx("fniss-4", at("5x", 7.1), 0.6));
        // väskan som inte går att dra, och knuffen
        l.extend([fx("tra-knarr-1", at("f2", 2.65), 0.4), fx("tra-knarr-1", at("f2", 3.95), 0.4), fx("noshorning-puff-1", at("f2", 5.0), 0.35), fx("hjul-gnissel-1", at("f3", 1.2), 0.35), matta("effekter/vagn-rull/vagn-rull-1.m4a", at("f3", 1.3), at("f3", 5.2), 0.35, 0.3, 0.6)]);
        // vägen: fåglarna, spännet, mopeden, guppen
        l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("g1", 0.), m.langd, 0.08, 1.5, 2.0));
        l.extend([fx("lampa-klick-4", at("g5", 0.75), 0.8), fx("boing-2", at("g5", HOPPAR), 0.5), fx("duns-3", at("g5", HOPPAR + 0.85), 0.6), fx("lampa-klick-3", at("g5", HOPPAR + 1.4), 0.6)]);
        l.push(matta("effekter/moped-leksak/moped-leksak-1.m4a", at("g5", 3.0), at("g6", 6.8), 0.5, 0.2, 0.15)); l.push(fx("moped-leksak-2", at("g7", 0.0), 0.35));
        for g in GUPP { l.extend([fx("boing-1", at("g6", g), 0.4), fx("landa-mjuk-1", at("g6", g + 0.35), 0.5), fx("boing-3", at("g6", g + 0.8), 0.25)]); } l.push(fx("fniss-8", at("g6", GUPP[0] + 1.0), 0.5));
        // under trädet
        l.push(fx("lampa-klick-3", at("g7", 0.3), 0.7)); for i in 0..4 { l.push(fx(&format!("boing-{}", i + 1), at("g7", UPP[i]), 0.5)); if i < 3 { l.push(fx(&format!("duns-{}", i + 1), at("g7", UPP[i] + 0.9), 0.6)); } }
        l.extend([fx("steg-stor-1", at("g7", UPP[2] + 0.9), 0.9), fx("landa-mjuk-5", at("g7", UPP[2] + 1.32), 0.5), fx("pop-3", at("g7", UPP[3] + 0.9), 0.6)]);
        l.extend([fx("glugg-1", at("g8b", GLUGG[0] + 0.05), 0.8), fx("glugg-2", at("g8b", GLUGG[0] + 0.5), 0.8), fx("mmm-3", at("g8b", 2.7), 0.5), fx("fniss-4", at("g8b", 5.0), 0.5)]);
        l
    }
}
/// blasten som smyger i bildens nederkant (2b): [x, y, grader], None innan den tittar upp
fn blast(s: f64) -> Option<[f64; 3]> {
    if s < 0.3 { return None; }
    let x = lin(s, &[(0.3, 620.), (0.8, 620.), (1.6, 1500.), (2.5, 1500.), (3.2, 1260.), (3.5, 1260.)]); let gar = stund(s, 0.8, 1.6, 0.1) + stund(s, 2.5, 3.2, 0.1);
    Some([x, 1300. + 150. * (1. - e(s, 0.3, 0.6)) + 190. * e(s, 3.4, 3.7) - 16. * sv(s, 2.2).abs() * gar, 5. * sv(s, 1.1) * gar])
}
const TORN: [f64; 2] = [-338., 470.];     // den nedersta muggens mitt i 5x, från älgens
const HJUL: [f64; 2] = [238., 675.5];      // hjulets mitt i cykel-hjul.png
