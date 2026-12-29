//! ABC väska A – Älgen ska till simhallen, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-a/manus.md.
//! Fem slingor (armpuffarna som trycker upp armarna, avokadon som mikrofon, luftmadrassen som växer, armbanden som rullar iväg, alligatorn som sprutar), simhallen och ankan.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const PUFFAR: SakTal = sak("armpuffar.png", 640., 422., (560., 300.), (560., 300.), 0.46, None, &[]);
const AVOKADO: SakTal = sak("avokado.png", 426., 560., (330., 470.), (230., 490.), 0.42, None, &[]);
const MADRASS: SakTal = sak("luftmadrass.png", 1200., 530., (420., 500.), (420., 500.), 0.4, None, &[]);
const BAND: SakTal = sak("armband.png", 452., 460., (395., 300.), (395., 300.), 0.48, None, &[]);
const GATOR: SakTal = sak("alligator.png", 640., 281., (470., 232.), (470., 232.), 0.48, None, &[]);

const SLAG: &[Slag] = &[
    // älgen hälsar tillbaka (Sanna 2026-12-29: "the älg need to respond more at start and say hello"), och svarar på frågan med ett simhopp
    slag("a1", Sidan, 11.0, &[(2.6, "Hej, älgen!"), (5.7, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska till simhallen!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven A!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på A får följa med.")]),
    // 1 armpuffarna trycker upp armarna
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.0, &[(0.9, "Vad letar älgen efter?")]),
    slag("1x", Sidan, 10.4, &[(4.2, "Nämen! Armarna åker upp!")]),
    slag("1d", Sidan, 2.4, &[(0.4, "Armpuffar!")]),
    slag("1e", Sidan, 6.0, &[(0.5, "Börjar armpuffar på A?")]),
    slag("1f", Sidan, 3.0, &[(0.2, "Ja! Armpuffar börjar på A.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.4, "Armpuffarna ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 avokadon är en mikrofon
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.3, &[(0.9, "Vad hämtar älgen nu?")]),
    slag("2x", Sidan, 12.0, &[(6.3, "Är det en mikrofon?")]),
    slag("2d", Sidan, 2.6, &[(0.4, "Det är ju en avokado!")]),
    slag("2e", Sidan, 5.2, &[(0.4, "Börjar avokado på A?")]),
    slag("2f", Sidan, 3.1, &[(0.2, "Ja! Avokado börjar också på A.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.7, &[(1.4, "Avokadon ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 luftmadrassen växer
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 3.2, &[(1.0, "Vad är det som pyser?")]),
    slag("3x", Sidan, 10.2, &[(4.7, "Oj! Älgen åker upp!"), (8.0, "Var är älgen?")]),
    slag("3y", Sidan, 5.6, &[]),
    slag("3d", Sidan, 2.4, &[(0.4, "En luftmadrass!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar luftmadrass på A?")]),
    slag("3f", Sidan, 3.4, &[(0.3, "Nej. Luftmadrass börjar på L.")]),
    slag("3g", Sidan, 5.6, &[(1.2, "Luftmadrassen får stanna hemma.")]),
    // 4 armbanden rullar iväg
    slag("4q", Uppifran, 2.5, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.4, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 3.2, &[(1.0, "Vad är det som klirrar?")]),
    slag("4x", Sidan, 9.4, &[(6.0, "Hoppsan! De rullar iväg!")]),
    slag("4d", Sidan, 2.4, &[(0.4, "Ett armband!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Armband börjar på A.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.8, &[(1.4, "Armbandet ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 alligatorn sprutar, och A:et leker tittut
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.2, &[(1.1, "Vem är det som piper?")]),
    slag("5c", Sidan, 2.5, &[]),
    slag("5d", Sidan, 2.4, &[(0.4, "En alligator!")]),
    slag("5x", Sidan, 10.0, &[(1.7, "Oj! Den sprutar!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Alligator börjar på A.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.8, &[(1.4, "Alligatorn ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: den sprutar ur springan
    slag("f1", Uppifran, 9.5, &[(0.3, "Vad ligger i väskan?"), (2.4, "Armpuffar."), (3.6, "Avokado."), (4.8, "Armband."), (6.0, "Alligator."), (7.8, "Alla börjar på A!")]),
    slag("f2", Sidan, 5.0, &[]),
    slag("f3", Sidan, 6.4, &[(0.6, "Nu går älgen till simhallen."), (3.4, "Titta! Väskan sprutar!")]),
    // simhallen
    slag("g1", Sidan, 5.6, &[(4.0, "Framme!")]),
    slag("g2", Sidan, 7.0, &[(1.7, "Vad ska älgen åka på i vattnet?"), (4.6, "Luftmadrassen är ju hemma.")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på A."), (3.4, "Hmm."), (5.1, "Vad blir det?")]),
    slag("g4", Sidan, 6.2, &[(0.5, "En anka!"), (2.2, "Anka börjar på A."), (4.6, "Tack, kritan!")]),
    slag("g5", Sidan, 8.0, &[(0.8, "Alligator."), (2.2, "Avokado."), (3.6, "Armband."), (5.3, "Och armpuffar!")]),
    slag("g6", Sidan, 5.4, &[(1.9, "Ankan ligger alldeles stilla.")]),
    slag("g7", Sidan, 8.4, &[(2.6, "Titta! Alligatorn hjälper till!"), (5.8, "Nu åker älgen!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven A."), (2.2, "Armpuffar."), (3.4, "Avokado."), (4.6, "Armband."), (5.8, "Alligator."), (7.0, "Anka."), (8.6, "Alla börjar på A!")]),
    slag("h2", Sidan, 6.4, &[(0.3, "Hej då, älgen!"), (2.9, "Hej då, A!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-a",
    vagg: "#D3EEF0", golv: "#EDF8F8", list: "#B2DCDF", skugga: "#12505A", farg: "#E5302A", linje: "#B3201C",
    toner: ["abc-a-recept-3/a-glad.m4a", "abc-a-recept-3/a-ja.m4a", "abc-a-recept-3/a-nej.m4a", "abc-a-recept-3/a-hejda.m4a"],
    huvud: [0., -95., 42., 52.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [306.5, 214., 406., 366.5], plagg_under: true,
    ting: [
        Ting { bild: "armpuffar", wh: [640., 422.], ord: "armpuffar", tal: &PUFFAR, v: 6., ut: 1., hand: [869., 497.], slapp: [849., 495.] },
        Ting { bild: "avokado", wh: [426., 560.], ord: "avokado", tal: &AVOKADO, v: -6., ut: -1., hand: [910., 477.], slapp: [891., 471.] },
        Ting { bild: "luftmadrass", wh: [1200., 530.], ord: "luftmadrass", tal: &MADRASS, v: 0., ut: 1., hand: [1646., 813.], slapp: [840., 430.] },
        Ting { bild: "armband", wh: [452., 460.], ord: "armband", tal: &BAND, v: 0., ut: -1., hand: [890., 513.], slapp: [868., 506.] },
        Ting { bild: "alligator", wh: [640., 281.], ord: "alligator", tal: &GATOR, v: 8., ut: 1., hand: [903., 495.], slapp: [882., 487.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[5],
    charm: true, bonk: true, ute_kam: [900., 480., 0.8], vaska_ute: 130., alg_ute: AX,
    ritad: Ritad { bild: "anka.png", wh: [851., 630.], skala: ANKB / 1000., x: KX, fot: KF, ord: "anka", kontur: include_str!("../data/anka-kontur.json"), vanta: [-330., -250.], farg: "#C07A12" },
    hopp: &[],
};

// ---- måtten ----
const AX: f64 = 740.;
const KX: f64 = 1580.;                    // ankan i bassängen: mitten, foten (under ytan), bredden
const KF: f64 = 1085.;
const ANKB: f64 = 760.;
const YTA: f64 = 985.;                    // vattenytan mot ankan
const HALS: [f64; 4] = [0.722, 0.41, 0.27, 3.];      // armbandet runt ankans hals: mitten i bildens andelar, bredden i andelar av ankans bredd, lutningen
const STJART: [f64; 2] = [0.03, 0.62];    // ankans stjärt, i bildens andelar
const SITS: [f64; 2] = [0.335, 0.50];      // där älgen sitter, i bildens andelar
const GX: [f64; 3] = [1180., 1072., 200.];      // alligatorn i vattnet vid kanten: mitten x, dess vattenyta, bredden
const B0: f64 = -6000.;                   // g6–h2: ute i bassängen, på en annan plats i världen
const A2: [f64; 4] = [1010., 1130., 1120., 985.];      // ankan där ute, från B0: mitten, foten, bredden, vattenytan
const G2: [f64; 3] = [275., 1010., 250.]; // alligatorn där ute, från B0
const MX: f64 = 1600.;                    // madrassen: mitten, bredden, foten, och älgen bredvid
const MB: f64 = 600.;
const MF: f64 = 974.;                    // framkanten ligger närmare oss än älgen, som står mitt på
const MH: f64 = 53.;                      // höjden fram när den är lagom
const VID: f64 = 1140.;
const STAMP: [f64; 7] = [3.0, 3.65, 4.3, 4.95, 5.6, 6.2, 6.8];      // s in i 3x
const HOJD: [f64; 8] = [12., 53., 110., 200., 330., 490., 670., 836.];
const SVIKT: f64 = 3.9;                   // s in i a1: skämtet med svikten börjar så mycket senare, efter hälsningen och frågan
const KRAM: f64 = 7.2;                    // s in i 1x: armarna far upp
const TRYCK: [[f64; 2]; 3] = [[2.9, 3.8], [4.9, 5.6], [6.2, KRAM]];
const AV: [f64; 2] = [9.2, 9.9];
const SANG: [f64; 3] = [2.9, 8.5, 9.8];   // s in i 2x: sången, den långa tonen, slut
const RASSLAR: [f64; 3] = [2.8, 3.4, 4.0];      // s in i 4x: armbanden glider ner längs armen
const RULLAR: [f64; 2] = [5.35, 5.75];
const TILL_HAND: [f64; 2] = [8.0, 8.7];
const PSST: [[f64; 2]; 2] = [[0.75, 1.75], [4.75, 5.6]];      // s in i 5x: strålarna mot A:et
const DROPPE: f64 = 7.0;
const UPP: [f64; 5] = [0.5, 1.9, 3.3, 4.9, 5.35];      // s in i g5: alligatorn, avokadon, armbandet, puffarna lämnar väskan
const SVAV: f64 = 0.9;
const FART: f64 = 430.;                   // så fort glider ankan, px/s
const SKJUTS: f64 = 1.75;                 // s in i g7
const LANGD_G7: f64 = 8.4;
const SKARV_Y: f64 = V_MARK - (V_FOT - SKARV) * VS;
const PUFFT: f64 = 124.;                  // armpuffen på armen, i riggens mått: tjockleken och längden längs armen
const PUFFL: f64 = 92.;

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
fn arm(fp: Fp, i: usize, h: f64, k: f64) -> Fp { bas(fp, move |f, p| R.satt(f, p, i, h, k)) }
/// armen med en puff på: rakt ut åt sidan, framför kroppen, så att den inte göms bakom den som en vanlig arm vid 0–45 grader
fn puffarm(fp: Fp, i: usize, h: f64) -> Fp { framarm(fp, i, h, 1., -34.) }
/// k: från en vanlig arm (0) till en framför kroppen (1), så att bytet inte syns. inn: hur långt in mot magen den flyttas
fn framarm(fp: Fp, i: usize, h: f64, k: f64, inn: f64) -> Fp { let (f, mut p) = arm(fp, i, h, 1.); if k > 0. { p.bas.fram[i] = k; p.bas.klapp = inn * k - 0.01; } (f, p) }
/// saken som en mikrofon under hakan (k 1), eller upphållen åt sidan som vanligt (k 0)
fn mikrofon(fp: Fp, k: f64, v: f64) -> Fp {
    let (mut a, b) = (fram_haller(fp.clone(), [MIK[1]; 2], 1., false), haller(fp, 50., 1., v)); if k >= 1. { a.1.sak_v = MIK[0]; a.1.sak_lager = 2.; return a; }
    let (f, mut p) = b; let (vinkel, q) = (|x: &Fp| x.0.armar[0] + x.1.bas.armar[0], &a); p.bas.armar[0] = mix(f.armar[0] + p.bas.armar[0], vinkel(q), k) - f.armar[0];
    if k > 0. { p.bas.fram[0] = f64::from(k > 0.35); p.bas.hand = 1.; p.bas.klapp = GREPP[1] * k + 0.01; p.bas.arm_y = MIK[1] * k; p.sak_grepp = k; p.sak_v = mix(v, MIK[0], k); } (f, p)
}
const MIK: [f64; 2] = [14., 104.];         // avokadons lutning under hakan, och hur långt ner armen flyttas
fn nickar(fp: Fp, s: f64, d: f64, n: f64) -> Fp { bas(fp, move |f, p| R.nicka(f, p, s, d, n)) }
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
/// en punkt i en bild som står med mitten i x och foten i fot
fn i_bilden([ax, ay]: [f64; 2], wh: [f64; 2], x: f64, fot: f64, b: f64) -> [f64; 2] { [x + (ax - 0.5) * b, fot - (1. - ay) * b * wh[1] / wh[0]] }

/// punkten d riggpx ut längs älgens arm i (0 vänster, 1 höger) i världen, och armens riktning i grader. Räknad ur posen som i ella.rs
fn armen(m: &M, t: f64, i: usize, d: f64) -> Option<([f64; 2], f64)> {
    let (x, (f, p), _) = m.algen(t)?; let b = &p.bas; let sg = [1., -1.][i]; let v = f.armar[i] + b.armar[i]; let bak = 1. - b.fram[i];
    let (ut, gom) = (bak * mjuk((v - 68.) / 22.), bak * mjuk((v - 26.) / 12.) * mjuk((80. - v) / 12.));
    let y = 560. - (f.strack + b.strack - 1.) * (ella::FOTTER - 560.) + b.sank + 20. * b.fram[i] + b.arm_y - 20. * ut;
    let inn = if b.klapp != 0. { b.klapp } else { 70. * b.fram[i] };
    let ax = [257., 758.][i]; let rx = ax + b.bred * (ax - 512.) + sg * (inn + 110. * gom - 36. * ut);
    let g = [180. - 37., 37.][i] + sg * v; let (si, co) = g.to_radians().sin_cos(); let q = [rx + d * co - 512., y + d * si - ella::FOTTER];
    let lut = f.luta + b.luta + 2. * b.rikt; let (si, co) = lut.to_radians().sin_cos();
    Some(([x + ES * (q[0] * co - q[1] * si + b.x), MARK + ES * (q[0] * si + q[1] * co + b.lyft - p.golv.first().unwrap_or(&0.))], g + lut))
}
/// armpuffen på armen. tr: hur hoptryckt den är
fn puffen<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, i: usize, tr: f64) -> Svgr<'a> { let Some(([x, y], g)) = armen(m, t, i, 30.) else { return Svgr::empty() }; puffbild(ctx, [x, y], g - 90., 1., tr) }
fn puffbild<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], v: f64, k: f64, tr: f64) -> Svgr<'a> { let b = PUFFT * ES * k; bild(ctx, "puff.png", PUFF, x, y, b, v, [1. + 0.8 * tr, PUFFL / PUFFT * PUFF[0] / PUFF[1] * (1. - tr)], 1.) }
const PUFF: [f64; 2] = [300., 348.];

/// armbandet runt något: halva ringen i taget, den bortre bakom och den närmaste framför. v: ringens lutning, sy hur platt den ses
fn ring<'a>(ctx: &FFramesContext<'a, '_>, id: &'static str, uppe: bool, [x, y]: [f64; 2], b: f64, v: f64, sy: f64) -> Svgr<'a> {
    let [w, h] = BANDWH; let k = b / w; let url = format!("url(#{id})");
    ctx.get_image("armband.png").map(|im| svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({k:.4} {:.4}) translate({} {})", k * sy, -w / 2., -h / 2.)}><clipPath id={id}><rect x="-10" y={if uppe { -10. } else { h / 2. }} width={w + 20.} height={h / 2. + 10.} /></clipPath><g clip-path={url}><image href={im.href()} width={w} height={h} /></g></g>)).unwrap_or_else(Svgr::empty)
}
const BANDWH: [f64; 2] = [452., 460.];

/// en vattenstråle i en båge från a till b, h hög, från andelen u0 till u1 av vägen
fn strale<'a>(a: [f64; 2], b: [f64; 2], h: f64, u0: f64, u1: f64, tjock: f64) -> Svgr<'a> {
    let (u0, u1) = (kl(0., 1., u0), kl(0., 1., u1)); if u1 - u0 < 0.01 { return Svgr::empty(); }
    let d: String = (0..=18).map(|i| { let [x, y] = kurva(a, b, mix(u0, u1, i as f64 / 18.), h); format!("{}{x:.1} {y:.1}", if i == 0 { "M" } else { " L" }) }).collect();
    let topp = kurva(a, b, u1, h); let dr: Vec<Svgr<'a>> = (0..4).map(|i| { let q = i as f64; svgr!(<circle cx={topp[0] + 15. * (2.4 * q).cos() * (1. + 0.5 * q)} cy={topp[1] + 13. * (2.4 * q).sin() * (1. + 0.4 * q)} r={0.42 * tjock - q} fill="#4FB4DE" stroke="#FFFFFF" stroke-width="3" />) }).collect();
    svgr!(<g><path d={d.clone()} fill="none" stroke="#FFFFFF" stroke-width={tjock + 9.} stroke-linecap="round" stroke-linejoin="round" />{dr}<path d={d.clone()} fill="none" stroke="#4FB4DE" stroke-width={tjock} stroke-linecap="round" stroke-linejoin="round" /><path d={d} fill="none" stroke="#BDE8F6" stroke-width={0.3 * tjock} stroke-linecap="round" stroke-linejoin="round" /></g>)
}
/// strålen s in i ett sprut som börjar i a och slutar i b; den är framme efter 0,4 s
fn sprut<'a>(s: f64, [a, b]: [f64; 2], fran: [f64; 2], till: [f64; 2], h: f64, tjock: f64) -> Svgr<'a> { strale(fran, till, h, (s - b) / 0.4, (s - a) / 0.4, tjock) }
fn droppe<'a>(x: f64, y: f64, r: f64, op: f64) -> Svgr<'a> { svgr!(<ellipse cx={x} cy={y} rx={r} ry={1.3 * r} fill="#4FB4DE" stroke="#FFFFFF" stroke-width="3.5" opacity={op} />) }
/// ringar i vattnet kring (x, y)
fn ringar<'a>([x, y]: [f64; 2], b: f64, t: f64, op: f64) -> Svgr<'a> { let v: Vec<Svgr<'a>> = (0..2).map(|i| { let u = (0.45 * t + 0.5 * i as f64).fract(); svgr!(<ellipse cx={x} cy={y} rx={b * (0.5 + 0.8 * u)} ry={b * (0.5 + 0.8 * u) * 0.2} fill="none" stroke="#FFFFFF" stroke-width="6" opacity={op * (1. - u) * e(u, 0., 0.15)} />) }).collect(); svgr!(<g>{v}</g>) }
/// droppar som stänker upp från (x, y), u 0–1
fn stank<'a>([x, y]: [f64; 2], u: f64, r: f64) -> Svgr<'a> { if !(0. ..1.).contains(&u) { return Svgr::empty(); } let v: Vec<Svgr<'a>> = (0..7).map(|i| { let q = i as f64 - 3.; droppe(x + q * r * 0.42 * u, y - (1.6 - 0.12 * q * q) * r * 4. * u * (1. - u), 0.11 * r, 1. - e(u, 0.75, 1.)) }).collect(); svgr!(<g>{v}</g>) }
/// en not som stiger och tonar bort
fn not<'a>([x, y]: [f64; 2], u: f64, i: usize) -> Svgr<'a> { if !(0. ..1.).contains(&u) { return Svgr::empty(); } let c = ["#E5302A", "#1C9C9A", "#F2A21C"][i % 3];
    svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({:.1}) scale({:.3})", x - 60. * u + 16. * sv(u, 1.3), y - 190. * u, 10. * sv(u, 1.1), 1.15 * e(u, 0., 0.15))} opacity={1. - e(u, 0.7, 1.)}><g fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><ellipse rx="15" ry="11" /><path d="M14 -2 V-62 Q20 -44 40 -40" /></g><ellipse rx="17" ry="13" fill={c} transform="rotate(-18)" /><path d="M14 -2 V-62 Q20 -44 40 -40" fill="none" stroke={c} stroke-width="9" stroke-linecap="round" stroke-linejoin="round" /></g>) }

// ---- simhallen ----
const YTAN: [&str; 2] = ["#9FE0EC", "#3FB2D2"];
/// bassängkantens linje mot vattnet: x vid höjden y
fn kanten(y: f64) -> f64 { 925. + 0.4 * (y - 800.) }
fn vagor<'a>(x0: f64, x1: f64, y: f64, t: f64, fas: f64, op: f64) -> Svgr<'a> { let n = ((x1 - x0) / 60.) as usize; let d: String = (0..=n).map(|i| { let x = x0 + (x1 - x0) * i as f64 / n as f64; format!("{}{x:.0} {:.1}", if i == 0 { "M" } else { " L" }, y + 5. * (x / 120. + fas + 1.1 * t).sin()) }).collect(); svgr!(<path d={d} fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity={op} />) }
fn toning<'a>(id: &'static str) -> Svgr<'a> { svgr!(<linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="1150"><stop offset="0%" stop-color={YTAN[0]} /><stop offset="100%" stop-color={YTAN[1]} /></linearGradient>) }
/// simhallen från x0. rull: hur långt ankan har åkt (väggen, banlinan och stegen drar förbi). kant: bassängkanten älgen står på
fn simhall<'a>(t: f64, x0: f64, rull: f64, kant: bool) -> Svgr<'a> {
    let var = |steg: f64, fas: f64, k: f64| { let o = (fas - k * rull).rem_euclid(steg); (0..(4400. / steg) as i32 + 2).map(move |i| -1000. - steg + o + steg * i as f64) };
    let kakel: String = var(110., 0., 1.).map(|x| format!("M{x:.1} -1000 V560")).chain((0..15).map(|j| format!("M-1000 {} H3500", 450. - 110. * j as f64))).collect();
    let rad: Vec<Svgr<'a>> = var(220., 0., 1.).map(|x| svgr!(<rect x={x + 5.} y="455" width="100" height="100" rx="8" fill="#37A9C4" opacity="0.75" />)).collect();
    let fonster: Vec<Svgr<'a>> = var(1320., 220., 1.).map(|x| svgr!(<g><rect x={x + 10.} y="-95" width="530" height="420" rx="26" fill="#FFFFFF" /><rect x={x + 34.} y="-71" width="482" height="372" rx="12" fill="#C9EBF8" /><path d={format!("M{} 301 q70 -90 150 -40 q90 -80 170 -10 q60 -40 110 50Z", x + 50.)} fill="#A9D9A4" /><path d={format!("M{} -71 V301 M{} 115 H{}", x + 275., x + 34., x + 516.)} stroke="#FFFFFF" stroke-width="20" /></g>)).collect();
    // livbojen på väggen
    let boj: Vec<Svgr<'a>> = var(2640., 2310., 1.).map(|x| svgr!(<g><circle cx={x} cy="190" r="86" fill="none" stroke="#FFFFFF" stroke-width="62" /><circle cx={x} cy="190" r="86" fill="none" stroke="#E5463E" stroke-width="46" stroke-dasharray="67.5 67.5" stroke-dashoffset="34" /></g>)).collect();
    // stegen ner i vattnet, vid den bortre kanten
    let stege: Vec<Svgr<'a>> = var(2640., 2060., 1.).map(|x| svgr!(<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d={format!("M{x} 690 h110 M{x} 745 h110")} stroke="#FFFFFF" stroke-width="16" opacity="0.7" /><path d={format!("M{x} 780 V470 q0 -52 -46 -44 V560 M{0} 780 V470 q0 -52 46 -44 V560", x + 110.)} stroke="#FFFFFF" stroke-width="27" /><path d={format!("M{x} 780 V470 q0 -52 -46 -44 V560 M{0} 780 V470 q0 -52 46 -44 V560", x + 110.)} stroke="#8FA9B6" stroke-width="16" /></g>)).collect();
    let lina: Vec<Svgr<'a>> = var(104., 0., 1.).flat_map(|x| [(x, "#E5463E"), (x + 52., "#FFFFFF")]).map(|(x, c)| svgr!(<ellipse cx={x} cy={706. + 4. * ((x + rull) / 130. + 1.2 * t).sin()} rx="25" ry="15" fill={c} stroke="#2C8FAD" stroke-width="3" />)).collect();
    let nara = if kant { let k = |y: f64| kanten(y); let linje = format!("M{:.0} 800 L{:.0} 1900", k(800.), k(1900.)); let fog: String = (0..9).map(|j| 800. + 62. * j as f64 + 7. * (j * j) as f64).map(|y| format!("M-1000 {y:.0} H{:.0}", k(y) - 30.)).chain((0..14).map(|i| { let x = k(800.) - 150. - 150. * i as f64; format!("M{x:.0} 800 L{:.0} 1900", x + 0.4 * 1100. - 60. * i as f64) })).collect();
        svgr!(<g><path d={format!("M-1000 800 L{:.0} 800 L{:.0} 1900 H-1000Z", k(800.), k(1900.))} fill="#F6F1E4" /><path d={fog} fill="none" stroke="#E3DAC4" stroke-width="5" />
            <path d={linje.clone()} fill="none" stroke="#2389A6" stroke-width="58" opacity="0.55" transform="translate(16 6)" /><path d="M-1000 800 H925" stroke="#FFFFFF" stroke-width="26" fill="none" /><path d={linje.clone()} fill="none" stroke="#FFFFFF" stroke-width="52" stroke-linejoin="round" /><path d={linje} fill="none" stroke="#37A9C4" stroke-width="26" stroke-dasharray="58 14" /></g>) } else { Svgr::empty() };
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <rect x="-1000" y="-1000" width="4400" height="1562" fill="#DDF3F5" /><path d={kakel} fill="none" stroke="#FFFFFF" stroke-width="7" />{rad}{fonster}{boj}
        <rect x="-1000" y="556" width="4400" height="48" fill="#FBFDFC" /><rect x="-1000" y="596" width="4400" height="12" fill="#2C8FAD" opacity="0.5" />
        {toning("vatten")}<rect x="-1000" y="604" width="4400" height="1400" fill="url(#vatten)" />
        {stege}{vagor(-1000., 3400., 650., t, 0., 0.45)}<path d="M-1000 706 H3400" stroke="#2C8FAD" stroke-width="6" />{lina}{vagor(-1000., 3400., 800., t, 2.1, 0.5)}{vagor(-1000., 3400., 900., t, 3.4, 0.45)}
        {nara}
    </g>)
}
/// vattnet närmast oss, framför det som flyter: från ytan y och ner, samma ton som bassängen
fn framvatten<'a>(id: &'static str, x0: f64, x1: f64, y: f64, t: f64, sned: bool, op: f64) -> Svgr<'a> {
    let n = ((x1 - x0) / 50.) as usize; let va = |x: f64| y + 6. * (x / 110. + 1.3 * t).sin(); let d: String = (0..=n).map(|i| { let x = x0 + (x1 - x0) * i as f64 / n as f64; format!("{}{x:.0} {:.1}", if i == 0 { "M" } else { " L" }, va(x)) }).collect();
    let ner = format!("{d} V1900 H{:.0}Z", if sned { x0 + 0.4 * (1900. - y) } else { x0 }); let fyll = format!("url(#{id})");
    svgr!(<g opacity={op}>{toning(id)}<path d={ner} fill={fyll} opacity="0.93" /><path d={d} fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.75" /></g>)
}
/// alligatorn flyter, nosen åt höger: under ytan y skymtar den bara
fn flyter<'a>(ctx: &FFramesContext<'a, '_>, id: &'static str, [x, y]: [f64; 2], b: f64, v: f64, tr: f64, t: f64) -> Svgr<'a> {
    let wh = FILM.ting[4].wh; let h = b * wh[1] / wh[0]; let url = format!("url(#{id})"); let q = bild(ctx, "alligator.png", wh, x, y - 0.2 * h, b, v, [-1. + 0.1 * tr, 1. - 0.14 * tr], 1.);
    svgr!(<g><clipPath id={id}><rect x={x - b} y={y - 800.} width={2. * b} height="800" /></clipPath><g clip-path={url}>{q}</g>{ringar([x, y], b * 0.62, t, 0.9)}<path d={format!("M{:.1} {y:.1} q{:.1} 12 {:.1} 0", x - 0.5 * b, 0.5 * b, b)} fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.85" /></g>)
}
/// nosen på alligatorn som flyter
fn nosen([x, y]: [f64; 2], b: f64) -> [f64; 2] { let wh = FILM.ting[4].wh; [x + 0.5 * b, y - 0.2 * b * wh[1] / wh[0]] }

/// det kritan ritade, större i samlingen (h1), som i D, L, R och F
fn storre<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, bild: &str, wh: [f64; 2], h: f64, y: f64) -> Svgr<'a> {
    let s = t - m.t0("h1"); let a = s - 7.0; let slut = m.t0("h2") - m.t0("h1"); if a < 0. || s >= slut { return Svgr::empty(); }
    let ton = |c: f64| 34. * (puls(s, c, c + 0.4) + 0.6 * puls(s, c + 0.45, c + 0.8)); let hopp = ton(0.9) + ton(8.9) + (0..5).map(|k| 16. * puls(s - 2.2 - 1.2 * k as f64, 0., 0.35)).sum::<f64>();
    let ut = e(s, slut - 0.7, slut - 0.35); let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let h = mix(h, 165., ut) * sk; let b = h * wh[0] / wh[1]; let y = mix(y, 118., ut) + 3. * (2. * PI * 0.4 * t + 4.).sin();
    ctx.get_image(bild).map(|im| svgr!(<g transform={format!("scale({:.6}) rotate({:.4}) translate(-960 {:.3})", 1. / 2.3, -2. * (1.3 * t).sin(), -(570. - 1.6 * hopp))} opacity={1. - e(s, slut - 0.45, slut - 0.32)}>
        <image href={im.href()} x={960. - b / 2.} y={y - h / 2.} width={b} height={h} preserveAspectRatio="none" /></g>)).unwrap_or_else(Svgr::empty)
}

/// madrassens höjd fram: växer för varje stamp (och fjädrar till), och sjunker i 3y. Ovansidan är 19 px högre, och där står älgen
fn hojden(id: &str, s: f64) -> f64 { match id { "3x" => { let mut h = HOJD[0]; for (i, a) in STAMP.iter().enumerate() { h = mix(h, HOJD[i + 1], e(s, a + 0.02, a + 0.34)); } h } "3y" => mix(HOJD[7], MH, e(s, 0.4, 3.9)) - 10. * puls(s, 4.2, 4.5), _ => MH } }
/// madrassens mitt i 3x: älgen skjuter in den från höger
fn madrassen_x(s: f64) -> (f64, f64) { vagen(s, &[(-0.3, 2760.), (1.6, MX)]) }
/// madrassen: ovansidan ligger alltid lika djup, bara framkanten växer (mittskivan dras ut)
fn madrass<'a>(m: &M, ctx: &FFramesContext<'a, '_>, l: &mut Lager<'a>, x: f64, h: f64, buk: f64) {
    let b = MB * (1. + buk); let k = MB / FILM.ting[2].wh[0]; let (ovan, bo) = (0.7 * SKIVOR[0] * k, (SKIVOR[2] * k).min(h)); let mitt = (h - bo).max(0.);
    l.bak.push(m.skugga(x + 10., MF - 4., b * 0.5, 15., 0.15)); let mut del = |n: &str, y: f64, hh: f64| if let Some(im) = ctx.get_image(n) { l.bak.push(svgr!(<image href={im.href()} x={x - b / 2.} y={y} width={b} height={hh} preserveAspectRatio="none" />)); };
    del("madrass-mitt.png", MF - bo - mitt - 1., mitt + 2.); del("madrass-topp.png", MF - h - ovan, ovan); del("madrass-botten.png", MF - bo, bo);
}
const SKIVOR: [f64; 3] = [424., 32., 74.];

/// armbanden på armen i 4x: hur långt ut var och ett sitter
fn band_ut(s: f64, j: usize) -> f64 { mix([128., 92., 56.][j], [100., 62., 24.][j], e(s, RASSLAR[2 - j], RASSLAR[2 - j] + 0.3)) }
const BANDB: f64 = 140.;
const HANG: f64 = 26.;                    // så långt ner armbandet hänger på armen                  // armbandet på armen, bredden i världen

/// älgens vanliga ben när den sitter på ankan: raka, bakom kroppen och framför ankans sida, så att bara nedre delen och klövarna sticker fram. De dinglar i otakt
fn benen<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let Some((x, (f, p), _)) = m.algen(t) else { return Svgr::empty() }; let b = &p.bas; let [v, isar, ner] = prov();
    let ben: Vec<Svgr<'a>> = [("ella-leg-l.png", 434., 1.), ("ella-leg-r.png", 604., -1.)].into_iter().enumerate().filter_map(|(i, (n, px, sg))| ctx.get_image(n).map(|im| svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({:.3} {px} 730)", -sg * isar, b.sank + ner, sg * v + 4. * sv(t + 0.8 * i as f64, 0.45))}><image href={im.href()} width="1024" height="1024" /></g>))).collect();
    svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)"><g transform={format!("translate(960 1000) scale({ES}) translate({:.3} {:.3}) rotate({:.3} 512 {})", b.x - 512., b.lyft - p.golv.first().unwrap_or(&0.) - ella::FOTTER, f.luta + b.luta + 2. * b.rikt, ella::FOTTER)}>{ben}</g></g>)
}
fn prov() -> [f64; 3] { let v: Vec<f64> = std::env::var("BEN").unwrap_or("12,6,-10".into()).split(',').map(|a| a.parse().unwrap()).collect(); [v[0], v[1], v[2]] }
fn sits() -> [f64; 2] { [SITS[0], std::env::var("SITS").map_or(SITS[1], |a| a.parse().unwrap())] }
/// älgens hej, svar och hej då: (slag, s, fil, styrka) med styrkan mot Malins röst, som i K
const ALG: &[(&str, f64, &str, f64)] = &[("a1", 4.25, "alg-hej/alg-hej-1", 0.62), ("a1", 7.2, "alg-hihi/alg-hihi-2", 1.01), ("1a", 0.3, "alg-aha/alg-aha-1", 0.77), ("2i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("3a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("3g", 0.2, "alg-hmpf/alg-hmpf-1", 0.62), ("4i", 0.5, "alg-hihi/alg-hihi-2", 1.01), ("h2", 1.7, "alg-hej/alg-hej-2", 0.66)];

pub struct A;
impl A {
    /// har älgen puffarna på armarna, och hur hoptryckta de är
    fn puffar(&self, id: &str, s: f64) -> [Option<f64>; 2] { match id {
        "1x" if s < AV[0] => { let tr = 0.22 * TRYCK.iter().map(|q| stund(s, q[0], q[1], 0.25)).sum::<f64>() - 0.12 * TRYCK.iter().map(|q| guppar(s - q[1])).sum::<f64>(); [Some(tr); 2] }
        "g5" => [0, 1].map(|i| { let a = UPP[3 + i] + SVAV; (s >= a).then(|| 0.24 * puls(s, a - 0.05, a + 0.2) - 0.12 * guppar(s - a - 0.1)) }),
        "g6" | "g7" | "h2" => [Some(0.); 2], _ => [None; 2] } }
    /// ute i bassängen: hur ankan gungar [y, grader] och hur långt den har åkt
    fn gung(&self, t: f64) -> [f64; 2] { [6. * sv(t, 0.33), 0.9 * sv(t - 0.4, 0.27)] }
    fn rull(&self, m: &M, t: f64) -> f64 { let (sl, s) = m.slag_vid(t); let full = |s: f64| { let u = (s - SKJUTS).max(0.); FART * if u < 1.2 { u * u / 2.4 } else { u - 0.6 } }; match sl.id { "g7" => full(s), "h2" => full(LANGD_G7) + 0.5 * FART * s, _ => 0. } }
    /// ankans extra skjuts åt höger när strålen träffar
    fn skjuts(&self, id: &str, s: f64) -> f64 { match id { "g7" => 110. * e(s, SKJUTS, SKJUTS + 0.7), "h2" => 110., _ => 0. } }

    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // hälsar först: ett skutt, en stor vink och ett eget hej. Och svarar sedan på Malins fråga med simhoppet
            "a1" => { let (x, fp) = springer(s, UTE_H, HEMMA, 2.4, 0.5, None, t); if s < 2.4 { return Some(Some((x, fp, None))); } let hej = s; let s = s - SVIKT;
                let blundar = stund(s, 4.0, 6.6, 0.12); let hopp = 34. * bage(s, 3.15, 3.5) + 62. * bage(s, 3.6, 4.0) + 150. * bage(s, 4.45, 5.05) + 38. * bage(hej, 4.2, 4.65); let huk = 0.05 * puls(s, 2.95, 3.2) + 0.05 * puls(s, 3.45, 3.66) + 0.11 * stund(s, 3.98, 4.5, 0.14) + 0.10 * puls(s, 5.0, 5.4) + 0.05 * puls(hej, 3.95, 4.25) + 0.05 * puls(hej, 4.6, 5.0);
                let fp = min(star_fp(0., [0., 0.], t), "jatteglad", stund(hej, 4.05, 5.7, 0.15) + stund(s, 3.1, 3.9, 0.1) + e(s, 6.6, 6.75)); let fp = vinka(fp, hej - 4.15, stund(hej, 4.15, 5.8, 0.25)); let upp = stund(s, 4.1, 5.15, 0.15); let (mut f, mut p) = arm(arm(fp, 0, 74., upp), 1, 74., upp);
                if blundar > 0.5 { let kikar = s > 5.7; f.glad = [1., f64::from(!kikar)]; if kikar { f.titt = [lin(s, &[(5.8, 0.), (6.0, 10.), (6.4, -10.)]), 6.]; f.bryn = 1.; f.bryn_y = [0., -12.]; } }
                p.bas.strack += 0.03 * stund(hej, 2.8, 3.9, 0.25); p.bas.luta += 3. * sv(hej - 4.65, 0.9) * stund(hej, 4.65, 5.7, 0.25);
                p.bas.lyft -= hopp / ES; p.bas.strack += 0.06 * bage(s, 4.45, 5.05) - huk; p.bas.bred += 0.4 * huk; (HEMMA, (f, p), None) }
            // puffarna håller armarna rakt ut. Ner med dem, och upp åker de. En gång till. Hårt, hårt, och upp!
            "1x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_H), (2.4, HEMMA)]); let tr = TRYCK.iter().map(|q| stund(s, q[0], q[1] + 0.06, 0.3)).fold(0., f64::max); let slapp = TRYCK.iter().map(|q| guppar(s - q[1])).sum::<f64>(); let uppe = e(s, KRAM, KRAM + 0.12) * (1. - e(s, 8.7, 9.1)); let kniper = stund(s, TRYCK[2][0] + 0.1, KRAM, 0.12); let oj = stund(s, 3.8, 4.8, 0.1) + stund(s, 5.6, 6.1, 0.1) + stund(s, KRAM, 7.9, 0.06);
                let fp = min(min(min(star_fp(0.3 * (1. - e(s, 1.9, 2.4)), [0., 0.], t), "bestamd", stund(s, TRYCK[0][0], TRYCK[0][1], 0.1) + stund(s, TRYCK[1][0], KRAM, 0.1)), "overraskad", oj), "jatteglad", 1. - e(s, 2.6, 2.75) + e(s, 7.9, 8.05)); let fp = ser(fp, [13. * sv(s, 0.8).signum(), 4.], stund(s, 3.0, 3.9, 0.1));
                let h = 4. + 3. * sv(s, 2.1) * f64::from(s < 2.4) - 36. * tr + 34. * slapp + 62. * uppe; let (mut f, mut p) = stegar(fp, x, fart, 100., 5.); if kniper > 0.5 { f.glad = [1.; 2]; }
                p.bas.strack -= 0.05 * tr + 0.03 * kniper; p.bas.lyft -= 70. * bage(s, KRAM + 0.02, KRAM + 0.42) / ES; fniss(&mut p, s, stund(s, 7.9, 9.1, 0.15) + 0.5 * kniper);
                if s < AV[0] { (f, p) = puffarm(puffarm((f, p), 0, h), 1, h); (x, (f, p), None) } else { let har = s >= AV[1]; let k = 1. - e(s, AV[0], AV[0] + 0.35); let (f, mut p) = haller(framarm(framarm((f, p), 0, h, k, -34.), 1, h * k, k, -34.), 50. + 6. * puls(s, AV[1] - 0.05, AV[1] + 0.35), e(s, AV[0], AV[1]), v); if !har { p.bas.hall[0] = 0.; } (x, (f, p), har.then_some(&PUFFAR)) } }
            // sångaren: blundar och nynnar i avokadon, nickar, en lång ton. Och ser vad den håller i
            "2x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_V), (2.4, HEMMA)]); let sj = stund(s, SANG[0], 6.1, 0.2) + stund(s, SANG[1], SANG[2], 0.15); let ner = e(s, 10.3, 10.8); let g = sv(s - SANG[0], 0.625);
                let fp = min(min(min(star_fp(0.25 * (1. - e(s, 2.0, 2.4)), [0., 0.], t), "mallig", stund(s, -1., 10.4, 0.1) * (1. - sj)), "jatteglad", sj), "overraskad", e(s, 10.7, 10.85)); let fp = ser(fp, [-13., -2.], e(s, 10.3, 10.6)); let (mut f, mut p) = stegar(nickar(fp, s - 7.4, 1.0, 2.), x, fart, 104., 3.);
                if sj > 0.5 { f.mun = [13. + 3. * sv(s, 1.25), 13. + 5. * sv(s, 1.25), f.mun[2], f.mun[3]]; }
                p.bas.luta += 5. * g * sj * f64::from(s < 7.) - 5. * stund(s, SANG[1], SANG[2], 0.3); p.bas.strack += 0.03 * stund(s, SANG[1], SANG[2], 0.3); (x, mikrofon((f, p), 1. - ner, v), Some(&AVOKADO)) }
            "2d" => (HEMMA, haller(ser(min(star_fp(-0.2, [0., 0.], t), "jatteglad", e(s, 0.5, 0.65)), [-12., 0.], 1. - e(s, 1.9, 2.1)), 50. + 1.5 * sv(s, 0.9), 1., v), Some(&AVOKADO)),
            // skjuter in madrassen, kliver upp och stampar. Den växer, och älgen åker upp ur bild
            "3x" => { if s < 1.75 { let (mx, fart) = madrassen_x(s); let (f, mut p) = stegar(min(ser(star_fp(-0.5, [-10., 6.], t), [-10., 8.], 1.), "jatteglad", 1.), mx, fart, 100., 0.); p.bas.luta -= 6. * (1. - e(s, 1.5, 1.7)); (mx + 470., (f, p), None) }
                else { let u = kl(0., 1., (s - 1.8) / 0.6); let h = hojden(id, s); let oj = stund(s, STAMP[2], 9., 0.1); let fp = min(min(star_fp(0., [0., 9.], t), "jatteglad", e(s, 2.5, 2.6) * (1. - e(s, STAMP[2] - 0.2, STAMP[2]))), "overraskad", oj); let (f, mut p) = arm(arm(fp, 0, 52., oj), 1, 52., oj);
                    for (i, a) in STAMP.iter().enumerate() { p.bas.ben_y[i % 2] -= 46. * stund(s, a - 0.3, *a, 0.13); p.bas.strack -= 0.05 * puls(s, a - 0.02, a + 0.25); }
                    let lyft = h + 19.; p.golv = vec![(lyft * e(u, 0., 0.6) + 120. * 4. * u * (1. - u)) / ES, lyft / ES, 0.6]; (mix(MX + 470., MX, u), (f, p), None) } }
            // ner igen, med blicken in i kameran, och ett kliv ner på golvet
            "3y" => { let h = hojden(id, s) + 19.; let u = kl(0., 1., (s - 4.35) / 0.55); let (f, mut p) = min(min(star_fp(0., [0., 0.], t), "skeptisk", 1. - e(s, 3.9, 4.0)), "jatteglad", e(s, 4.0, 4.15)); p.golv = vec![(h * (1. - u) + 110. * 4. * u * (1. - u)) / ES, h * (1. - u) / ES, 0.6 + 0.4 * u]; p.bas.strack -= 0.05 * puls(s, 4.2, 4.42) + 0.05 * puls(s, 4.86, 5.2); (mix(MX, VID, u), (f, p), None) }
            "3d" => (VID, ser(min(star_fp(0.45, [12., 6.], t), "jatteglad", 1. - e(s, 1.9, 2.2)), [12., 7.], 1.), None),
            "3e" => { let j = m.f.ja_s[2]; let upp = e(s, 0.9, 1.4); let (f, p) = bl(ser(star_fp(0.45, [12., 7.], t), [12., 7.], 1.), m.pa_market(t), upp); (VID, min((f, p), "skeptisk", e(s, j + 0.5, j + 0.8)), None) }
            "3f" => (VID, bas(min(star_fp(0., [0., 0.], t), "skeptisk", 1.), |f, p| R.skaka_huvud(f, p, s - 0.9, 1.7, 2.)), None),
            // skjuter ut den, och kommer tillbaka utan
            "3g" => { if s < 3.0 { let (x, fart) = vagen(s, &[(0., VID), (0.7, MX - 450.), (0.95, MX - 450.), (3.0, MX + 820.)]); let (f, mut p) = stegar(min(ser(star_fp(0.5, [10., 6.], t), [10., 8.], 1.), "ledsen", 1.), x, fart, 100., 0.); let k = e(s, 0.2, 0.6); p.rack[1] = k; p.mal[1] = [850., 725.]; p.bas.luta += 7. * k; (x, (f, p), None) }
                else if s < 3.3 { return Some(None); } else { let (x, fp) = springer(s - 3.3, UTE_H, HEMMA, 1.5, 0.5, None, t); let (f, mut p) = min(fp, "jatteglad", e(s, 3.9, 4.05)); p.bas.strack += 0.05 * puls(s, 4.7, 5.1); p.bas.lyft -= 22. * bage(s, 4.75, 5.05); (x, (f, p), None) } }
            // tre armband på armen. De glider ner ett i taget, armen sjunker, och två rullar iväg
            "4x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_V), (2.2, HEMMA)]); let h = nyckel(s, &[(4.7, 52.), (5.25, -12.), (TILL_HAND[0], -12.), (TILL_HAND[1], 50.)]); let ser_efter = stund(s, 5.5, 7.8, 0.15); let oj = stund(s, 5.45, 7.6, 0.1);
                let fp = min(min(min(star_fp(0.25 * (1. - e(s, 1.8, 2.2)) - 0.5 * ser_efter, [0., 0.], t), "mallig", stund(s, 2.4, 5.4, 0.1)), "overraskad", oj), "jatteglad", 1. - e(s, 2.4, 2.5) + e(s, 7.9, 8.05)); let fp = ser(ser(fp, [-12., -8.], stund(s, 2.6, 4.8, 0.15)), [-14., lin(s, &[(5.5, 5.), (6.1, 9.), (7.5, 6.)])], ser_efter);
                let (f, mut p) = if s < TILL_HAND[0] { framarm(stegar(fp, x, fart, 104., 4.), 0, h, 1., 6.) } else { framarm(stegar(fp, x, fart, 104., 4.), 0, h, 1. - e(s, TILL_HAND[0], TILL_HAND[0] + 0.4), 6.) }; p.bas.strack += 0.02 * RASSLAR.iter().map(|a| puls(s, a + 0.2, a + 0.45)).sum::<f64>(); if s < TILL_HAND[1] { (x, (f, p), None) } else { (x, haller((f, p), 50. + 6. * puls(s, TILL_HAND[1] - 0.05, TILL_HAND[1] + 0.35), 1., v), Some(&BAND)) } }
            // klämmer: strålen far mot A:et. En gång till. Sista gången är den slut
            "5x" => { let klam = puls(s, 0.45, 0.95) + puls(s, 4.45, 4.95) + puls(s, 6.5, 7.0); let oj = stund(s, PSST[0][0], 2.3, 0.08); let glad = stund(s, 2.3, 4.2, 0.1) + stund(s, 4.9, 6.3, 0.1) + e(s, 7.9, 8.05); let slut = stund(s, 6.9, 7.9, 0.1);
                let fp = min(min(min(min(star_fp(-0.3, [0., 0.], t), "overraskad", oj), "klurig", stund(s, 4.2, 4.9, 0.1) + stund(s, 6.3, 6.9, 0.1)), "overraskad", slut), "jatteglad", glad); let fp = ser(ser(fp, [-13., -9.], 1. - slut), [-13., 1.], slut + stund(s, -1., 0.6, 0.1)); let (f, mut p) = haller(fp, 50. - 6. * klam + 1.5 * sv(s, 0.8), 1., v + 6. * klam); p.bas.strack -= 0.03 * klam; fniss(&mut p, s, stund(s, 2.4, 4.1, 0.15) + stund(s, 5.0, 6.2, 0.15) + stund(s, 8.6, 9.8, 0.2)); (HEMMA, (f, p), Some(&GATOR)) }
            // väskan sprutar bakom ryggen på älgen, som vänder sig om. Ingenting händer
            "f2" => { let bort = stund(s, 1.7, 3.2, 0.15); let mot = e(s, 3.25, 3.45); (HEMMA, min(min(ser(bl(m.pa_vaskan(1., t), star_fp(0.4, [11., -4.], t), bort), [-13., 5.], mot), "overraskad", stund(s, 3.3, 4.1, 0.08)), "klurig", e(s, 4.1, 4.25)), None) }
            // doppar en klöv, och ser ut över vattnet
            "g2" => { let (x, fart) = vagen(s, &[(0., AX), (0.55, AX + 100.), (1.25, AX + 100.), (2.1, AX)]); let dopp = stund(s, 0.5, 1.3, 0.25); let kallt = stund(s, 1.0, 1.7, 0.08); let ledsen = e(s, 4.2, 4.35); let fp = min(min(min(star_fp(0.45, [12., 6.], t), "overraskad", kallt), "klurig", stund(s, 1.7, 4.2, 0.12)), "ledsen", ledsen); let (f, mut p) = stegar(ser(ser(fp, [11., 11.], dopp.max(kallt)), [0., 9.], ledsen), x - AX, fart, 58., 0.); p.bas.ben[1] += 34. * dopp; p.bas.luta -= 5. * dopp; p.bas.strack += 0.05 * puls(s, 1.1, 1.6); p.bas.lyft -= 26. * bage(s, 1.12, 1.45); (x, (f, p), None) }
            "g5" => { let har = s >= UPP[1] + SVAV; let ryck = puls(s, UPP[3] + SVAV - 0.03, UPP[3] + SVAV + 0.35) + puls(s, UPP[4] + SVAV - 0.03, UPP[4] + SVAV + 0.35); let fp = ser(min(star_fp(0.3 * stund(s, 0.4, 1.7, 0.25) + 0.3 * stund(s, 3.6, 4.9, 0.25), [0., 0.], t), "jatteglad", 1.), [lin(s, &[(0.4, -12.), (1.2, 12.), (1.8, -12.), (2.6, -12.), (3.2, -12.), (4.0, 12.), (4.8, -12.), (5.6, -10.), (6.2, 12.), (6.6, 0.)]), lin(s, &[(0.4, -5.), (1.3, 9.), (1.9, -5.), (6.6, 0.)])], 1.);
                let fp = arm(fp, 0, 50., e(s, UPP[1] + 0.3, UPP[1] + SVAV)); let (f, mut p) = if har { haller(fp, 50. + 9. * guppar(s - UPP[3] - SVAV), 1., m.f.ting[1].v) } else { fp }; p.bas.strack -= 0.04 * ryck; let a = s - UPP[4] - SVAV; let (f, p) = if a >= 0. { puffarm((f, p), 1, -30. * (1. - e(a, 0., 0.15)) + 12. * e(a, 0., 0.15) + 34. * guppar(a)) } else { (f, p) }; (AX, (f, p), har.then_some(&AVOKADO)) }
            // på ankan, med klövarna över kanten
            "g6" | "g7" | "h2" => { let [gy, gv] = self.gung(t); let (f, mut p) = satta_sig(&param("glad"), &p0(), 9., 1., false); for i in 0..2 { p.bas.ben[i] = 0.; p.bas.ben_y[i] = -90.; p.bas.ben_s[i] = -0.95; } let mut fp = (blinka(f, t), p); let mut h1 = -24. + 2. * sv(t, 0.5); let mut vink = 0.; let sx = B0 + A2[0] + self.skjuts(id, s); let [x, y] = i_bilden(sits(), FILM.ritad.wh, sx, A2[1], A2[2]);
                match id { "g6" => { let vick = stund(s, 3.5, 5.0, 0.15); fp = min(min(fp, "jatteglad", 1. - e(s, 1.4, 1.55)), "bestamd", vick); fp = ser(ser(fp, [13., 0.], stund(s, 0.6, 3.4, 0.2)), [0., 9.], vick); fp.1.bas.luta += 6. * sv(s - 3.5, 1.4) * vick; }
                    "g7" => { let oj = stund(s, SKJUTS, 2.9, 0.06); fp = min(min(fp, "overraskad", oj), "jatteglad", e(s, 2.9, 3.05)); fp = ser(ser(fp, [-13., 5.], stund(s, 0.5, SKJUTS, 0.12)), [-13., 6.], stund(s, 3.2, 4.8, 0.15)); fp.1.bas.luta -= 7. * puls(s, SKJUTS, SKJUTS + 0.9); h1 += 14. * guppar(s - SKJUTS); vink = (18. + 14. * sv(s, 1.3)) * stund(s, 5.4, 8.3, 0.25); fniss(&mut fp.1, s, stund(s, 5.8, 8., 0.2)); }
                    _ => { fp = min(fp, "jatteglad", 1.); vink = (22. + 21. * sv(s, 1.3)) * stund(s, 1.4, 5.9, 0.25); fniss(&mut fp.1, s, stund(s, 4.4, 6.2, 0.2)); if (4.0..4.9).contains(&s) { fp.0.glad = [1.; 2]; } } }
                let (f, mut p) = puffarm(haller(fp, 50. + vink, 1., m.f.ting[1].v + 0.8 * vink), 1, h1); p.golv = vec![(MARK - y - gy) / ES, (MARK - y - gy) / ES, 0.]; p.bas.luta += gv; (x, (f, p), Some(&AVOKADO)) }
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
    /// alligatorns nos när älgen håller den i 5x
    fn munstycket(&self, m: &M) -> [f64; 2] { let tg = &m.f.ting[4]; let (si, co) = (tg.v + 4.).to_radians().sin_cos(); let q = 0.49 * tg.wh[0] * tg.tal.skala * ES; [tg.hand[0] - q * co, tg.hand[1] - q * si + 6.] }
}

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-till-simhallen", "04-kritan-ritar-en-bokstav", "05-bokstaven-a", "06-bara-saker-pa-a-far-folja", "07-vad-letar-algen-efter", "08-namen-armarna-aker-upp", "09-armpuffar-glad", "10-borjar-armpuffar-pa-a", "11-ja-armpuffar-borjar-pa-a", "12-armpuffarna-ligger-i-vaskan", "13-vad-hamtar-algen-nu", "14-ar-det-en-mikrofon", "15-det-ar-ju-en-avokado", "16-borjar-avokado-pa-a", "17-ja-avokado-borjar-ocksa-pa", "18-avokadon-ligger-i-vaskan", "19-vad-ar-det-som-pyser", "20-oj-algen-aker-upp", "21-var-ar-algen", "22-en-luftmadrass", "23-borjar-luftmadrass-pa-a", "24-nej-luftmadrass-borjar-pa-ell", "25-luftmadrassen-far-stanna-hemma", "26-vad-fattas-har", "27-vad-ar-det-som-klirrar", "28-hoppsan-de-rullar-ivag", "29-ett-armband", "30-armband-borjar-pa-a", "31-armbandet-ligger-i-vaskan", "32-och-vad-fattas-har", "33-vem-ar-det-som-piper", "34-en-alligator", "35-oj-den-sprutar", "36-alligator-borjar-pa-a", "37-alligatorn-ligger-i-vaskan", "38-vad-ligger-i-vaskan", "39-armpuffar", "40-avokado", "41-armband", "42-alligator", "44-alla-borjar-pa-a", "45-nu-gar-algen-till-simhallen", "46-titta-vaskan-sprutar", "47-framme", "48-vad-ska-algen-aka-pa-i", "49-luftmadrassen-ar-ju-hemma", "50-kritan-ritar-nagot-pa-a", "51-hmm", "52-vad-blir-det", "53-en-anka", "54-anka-borjar-pa-a", "55-tack-kritan", "42-alligator", "40-avokado", "41-armband", "56-och-armpuffar", "57-ankan-ligger-stilla", "58-titta-alligatorn-hjalper-till", "59-nu-aker-algen", "60-bokstaven-a-lugn", "39-armpuffar", "40-avokado", "41-armband", "42-alligator", "43-anka", "44-alla-borjar-pa-a", "61-hej-da-algen", "62-hej-da-a"];

impl Bokstav for A {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-a", ROST) }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> { match id { "3d" => Some([1380., 605., 1.3]), "1f" | "2f" => Some([1130., 490., 1.4]), "3f" => Some([VID, 480., 1.8]), "g6" | "g7" | "h2" => Some([B0 + 960., 560., 0.9]), _ => None } }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { let (sl, s) = m.slag_vid(t); match sl.id { "f3" => if s < 0.8 { VX } else { fard(s - 0.8, VX, 2700., 6.0, 0.4, 0.) }, "g6" | "g7" | "h2" => B0 - 3000., _ => m.vaskan_x(t) } }
    fn lock(&self, m: &M, t: f64) -> f64 { let g = t - m.t0("g5"); if g > -1e-4 { e(g, 0.05, 0.45) } else if m.ute(t) { 0. } else { m.lock(t) } }
    fn small(&self, m: &M) -> Vec<f64> { vec![m.t0("a1") + SVIKT + 5.05, m.t0("f2") + 2.35, m.t0("f3") + 2.95] }
    fn tyst(&self, m: &M) -> Vec<[f64; 2]> { vec![[m.t0("2x") + SANG[0] - 0.4, m.t0("2d")]] }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { vec![(m.t0("5x") + 8.3, 1, false)] }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { match i { 1 => Some(("ballong-gnek-2", 0.5)), 5 => Some(("badanka-pip-2", 0.5)), _ => None } }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min { let _ = (m, t); match id {
        "2x" => { let k = stund(s, SANG[0], 6.1, 0.3) + stund(s, SANG[1], SANG[2], 0.3); Min { blick: Some(0.7), vick: 9. * sv(s - SANG[0], 0.625) * k, hopp: 9. * k * sv(s, 1.25).abs(), ..Min::default() } }
        "3b" | "5b" | "1b" => Min { blick: Some(0.9), ..Min::default() }, "2b" | "4b" => Min { blick: Some(-0.8), ..Min::default() },
        "3x" => Min { blick: Some(0.9), hopp: 10. * STAMP.iter().map(|a| puls(s, *a, a + 0.3)).sum::<f64>(), vick: -10. * stund(s, 5.6, 10.6, 0.4), ..Min::default() }, "3y" => Min { blick: Some(0.9), vick: -10. * (1. - e(s, 0.5, 3.)), ..Min::default() },
        "4x" => Min { blick: Some(if s < 5.4 { 0.7 } else { lin(s, &[(5.4, 0.7), (6.2, 0.4), (7.4, -0.8), (8.0, 0.6)]) }), ..Min::default() },
        // tittut: upp ur bild, kikar fram över kanten, bort igen, och ner när det bara kom en droppe
        "5x" => { let ute = 330.; let h = nyckel(s, &[(0.95, 0.), (1.12, ute), (2.9, ute), (3.4, 128.), (4.85, 128.), (5.0, ute), (6.0, ute), (6.5, 128.), (7.7, 128.), (8.2, 0.)]); Min { blick: Some(lin(s, &[(3.4, 0.9), (3.8, 0.9), (4.1, 0.2), (4.4, 0.9)])), hopp: h, vick: 6. * sv(s, 2.) * stund(s, 1.0, 1.4, 0.1), ..Min::default() } }
        "f2" => Min { blick: Some(0.5), hopp: 26. * puls(s, 2.35, 2.75), ..Min::default() }, "f3" => Min { blick: Some(lin(s, &[(0.8, 0.5), (3.6, 0.7), (6., 0.95)])), hopp: 26. * puls(s, 3.0, 3.4), ..Min::default() },
        "g6" | "g7" => Min { blick: Some(if id == "g7" && s < 3. { 0.2 } else { 0.7 }), ..Min::default() }, _ => Min::default() } }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] { let k = (PI * u).sin(); match i { 1 => [18. * (3. * PI * u).sin() * k, -110. * k, 150. * u + 14. * (5. * PI * u).sin() * k], 2 => [0., 30. * k, 120. * u], 4 => [0., -30. * k, -380. * u], _ => [0., -50. * k, 165. * u + 14. * (6. * PI * u).sin() * k] } }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] { if s <= 0. { return [0.; 3]; } let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid)); match i { 1 => [0., -12. * ut(2.4, 1.0).abs(), 0.], 2 => [0., 0., 13. * ut(1.1, 1.8)], 4 => [5. * ut(2.6, 1.3), 0., 11. * ut(2.1, 1.4)], _ => [0., 0., 4. * ut(3., 0.6)] } }

    // med Malins röst lägger motorn älgljuden själv, utan röst läggs de i ljud()
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { storre(m, ctx, t, "anka.png", FILM.ritad.wh, 206., 108.) }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); for (i, tr) in self.puffar(id, s).into_iter().enumerate() { if let Some(tr) = tr { l.fram.push(puffen(m, ctx, t, i, tr)); } }
        match id {
            // puffarna av armarna och ihop till paret i handen
            "1x" if (AV[0]..AV[1]).contains(&s) => { let u = e(s, AV[0], AV[1]); let tg = &m.f.ting[0]; let b = tg.wh[0] * tg.tal.skala * ES;
                for i in 0..2 { let fran = [HEMMA + [-290., 290.][i], 590.]; let q = kurva(fran, [tg.hand[0] + [-0.23, 0.23][i] * b, tg.hand[1]], u, [60., 330.][i]); l.fram.push(puffbild(ctx, q, [90., -90.][i] * (1. - u), mix(1., 0.5 * b / (PUFFT * ES), u), 0.)); } }
            "2x" => { for i in 0..9 { let a = SANG[0] + 0.25 + 0.4 * i as f64; let a = if i > 7 { SANG[1] + 0.3 } else { a }; l.fram.push(not([HEMMA - 330. - 40. * (i % 2) as f64, 330.], (s - a) / 1.5, i)); } }
            "3x" => { let x = if s < 1.75 { madrassen_x(s).0 } else { MX }; let p = STAMP.iter().map(|a| puls(s, a - 0.02, a + 0.3)).sum::<f64>(); madrass(m, ctx, &mut l, x, hojden(id, s), 0.03 * p); }
            "3y" => madrass(m, ctx, &mut l, MX, hojden(id, s), 0.), "3d" | "3e" | "3f" => madrass(m, ctx, &mut l, MX, MH, 0.),
            "3g" if s < 3.2 => { let x = m.algen(t).map_or(MX + 900., |q| (q.0 + 450.).max(MX)); madrass(m, ctx, &mut l, x, MH, 0.); }
            "4x" => { let r = 0.5 * BANDB;
                for j in 0..3 { let kvar = j == 2; let a = if kvar { TILL_HAND[0] } else { RULLAR[1 - j] };
                    if s < a { let ut = band_ut(s, 2 - j) + if kvar { 0. } else { 90. * e(s, a - 0.25, a) }; if let Some(([x, y], g)) = armen(m, t, 0, ut) { let q = [x, y + HANG]; let ids = [["b0", "f0"], ["b1", "f1"], ["b2", "f2"]][j]; l.mellan.push(ring(ctx, ids[0], false, q, BANDB, g - 90., 0.56)); l.fram.push(ring(ctx, ids[1], true, q, BANDB, g - 90., 0.56)); } }
                    else if !kvar { let u = s - a; let ner = MARK + [30., 6.][j]; let y0 = 700.; let ti = 0.32; let y = if u < ti { mix(y0, ner - r, (u / ti).powi(2)) } else { ner - r - 34. * bage(u, ti, ti + 0.3) - 12. * bage(u, ti + 0.3, ti + 0.5) }; let x = HEMMA - 262. - 640. * (u - 0.1).max(0.) - 60. * u; let v = (x - HEMMA) / r * 57.3; l.fram.push(m.skugga(x, ner, r * 0.7, 8., 0.14 * e(u, 0., ti))); l.fram.push(bild(ctx, "armband.png", BANDWH, x, y, 2. * r, v, [mix(0.5, 1., e(u, 0., 0.25)), 1.], 1.)); } }
                if (TILL_HAND[0]..TILL_HAND[1]).contains(&s) { let u = e(s, TILL_HAND[0], TILL_HAND[1]); let tg = &m.f.ting[3]; if let Some((q, _)) = armen(m, t, 0, 40.) { l.fram.push(sakbild(ctx, tg, mix(q[0], tg.hand[0], u), mix(q[1] + HANG, tg.hand[1], u), mix(BANDB, tg.wh[0] * tg.tal.skala * ES, u), tg.v, [1., mix(0.56, 1., e(u, 0., 0.6))])); } } }
            "5x" => { let n = self.munstycket(m); for q in PSST { l.fram.push(sprut(s, q, n, [-60., 120.], 90., 20.)); }
                // några droppar faller där A:et var, och till sist en enda ur nosen
                for i in 0..5 { let u = (s - 1.35 - 0.16 * i as f64) / 0.8; if (0. ..1.).contains(&u) { l.fram.push(droppe(150. + 34. * i as f64, 60. + 830. * u * u, 9., 1. - e(u, 0.9, 1.))); } } let u = (s - DROPPE) / 0.75; if u > -0.5 && u < 1. { let v = e(u, -0.5, 0.); l.fram.push(droppe(n[0] - 6., n[1] + 12. * v + (MARK - n[1]) * u.max(0.).powi(2), 12. * v, 1.)); } l.fram.push(stank([n[0] - 6., MARK + 4.], (s - DROPPE - 0.75) / 0.4, 34.)); }
            "f2" => { l.mellan.push(sprut(s, [2.4, 3.1], [VX - 330., SKARV_Y - 6.], [30., MARK + 20.], 250., 19.)); l.mellan.push(stank([34., MARK + 14.], ((s - 2.8) / 0.4).clamp(-1., 1.), 60.)); l.mellan.push(stank([34., MARK + 14.], ((s - 3.1) / 0.4).clamp(-1., 1.), 50.)); }
            "f3" => { let x = self.vaskan_x(m, t); l.mellan.push(sprut(s, [3.0, 4.7], [x - 330., SKARV_Y - 6.], [x - 830., MARK + 20.], 330., 19.)); l.mellan.push(stank([x - 830., MARK + 14.], ((s - 3.45) / 0.45).clamp(-1., 1.), 60.)); l.mellan.push(stank([x - 830., MARK + 14.], ((s - 3.95) / 0.45).clamp(-1., 1.), 60.)); l.mellan.push(stank([x - 830., MARK + 14.], ((s - 4.45) / 0.45).clamp(-1., 1.), 60.)); }
            _ => {}
        }
        l
    }

    fn ute_bak<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { let borta = t >= m.t0("g6") - 1e-4; simhall(t, if borta { B0 } else { 0. }, self.rull(m, t), !borta) }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); let wh = FILM.ritad.wh; for (i, tr) in self.puffar(id, s).into_iter().enumerate() { if let Some(tr) = tr { l.fram.push(puffen(m, ctx, t, i, tr)); } }
        let halsen = |x: f64, fot: f64, b: f64| i_bilden([HALS[0], HALS[1]], wh, x, fot, b);
        if t < m.t0("g6") - 1e-4 {
            let g4 = t - m.t0("g4"); let g5 = t - m.t0("g5"); let fran = [130., MARK - 110.];
            // armbandet: högt över ankans huvud och ner runt halsen
            let a = g5 - UPP[2]; if a > 0. { let u = kl(0., 1., a / SVAV); let ned = e(a, SVAV, SVAV + 0.45); let h = halsen(KX, KF, ANKB); let topp = [h[0], h[1] - 0.52 * ANKB]; let q = if a < SVAV { kurva(fran, topp, u, 650.) } else { [h[0], mix(topp[1], h[1], ned) - 10. * puls(a, SVAV + 0.42, SVAV + 0.7)] }; let b = HALS[2] * ANKB; let (sy, v) = (mix(1., 0.36, e(u, 0.5, 1.)), HALS[3] * e(u, 0.6, 1.) - 300. * (1. - u));
                if u < 1. { let r = bild(ctx, "armband.png", BANDWH, q[0], q[1], b * mix(0.7, 1., u), v, [1., sy], 1.); if u < 0.16 { l.i_vaskan.push(r); } else { l.fram.push(r); } } else { l.bak.push(ring(ctx, "hb", true, q, b, v, sy)); l.mellan.push(ring(ctx, "hf", false, q, b, v, sy)); } }
            if g4 >= 0.75 { l.mellan.push(framvatten("fram", kanten(YTA) + 40., 3300., YTA, t, true, e(g4, 0.75, 1.1))); l.mellan.push(ringar([KX, YTA + 8.], 0.62 * ANKB, 0.6 * t, 0.7 * e(g4, 0.8, 1.2))); l.mellan.push(stank([KX - 0.3 * ANKB, YTA + 6.], (g4 - 0.95) / 0.5, 90.)); l.mellan.push(stank([KX + 0.3 * ANKB, YTA + 6.], (g4 - 0.95) / 0.5, 90.)); }
            if id == "g2" { let p = [AX + 225., MARK + 40.]; l.fram.push(stank(p, (s - 0.8) / 0.5, 60.)); l.fram.push(ringar([p[0] + 60., p[1] + 6.], 56., s, stund(s, 0.75, 3., 0.3))); }
            // alligatorn: i en hög båge ner i vattnet
            let a = g5 - UPP[0]; if a > 0. { let u = a / SVAV; let [gx, gy, gb] = GX; if u < 1. { let [x, y] = kurva(fran, [gx, gy - 14.], u, 1000.); let q = bild(ctx, "alligator.png", FILM.ting[4].wh, x, y, gb * mix(0.8, 1., u), 26. * (3. * PI * u).sin() * (1. - u) + 40. * e(u, 0.6, 1.) * (1. - e(u, 0.9, 1.)), [-1., 1.], 1.); if u < 0.16 { l.i_vaskan.push(q); } else { l.fram.push(q); } }
                else { let g = guppar(a - SVAV); l.mellan.push(flyter(ctx, "kant", [gx, gy + 16. * g], gb, 5. * sv(t, 0.4), 0., t)); l.fram.push(stank([gx, gy], (a - SVAV) / 0.55, 130.)); } }
            // avokadon till handen, och en puff på varje arm
            let a = g5 - UPP[1]; if a > 0. && a < SVAV { let u = a / SVAV; let tg = &m.f.ting[1]; let [x, y] = kurva(fran, [tg.hand[0] - HEMMA + AX, tg.hand[1]], u, 170.); let q = sakbild(ctx, tg, x, y, tg.wh[0] * tg.tal.skala * ES * mix(0.85, 1., u), tg.v - 200. * (1. - u), [1., 1.]); if u < 0.16 { l.i_vaskan.push(q); } else { l.fram.push(q); } }
            for i in 0..2 { let a = g5 - UPP[3 + i]; if a > 0. && a < SVAV { let u = a / SVAV; if let Some((q, g)) = armen(m, t, i, 30.) { let [x, y] = kurva(fran, q, u, [150., 640.][i]); let x = x + [0., 300.][i] * (PI * u).sin(); let b = puffbild(ctx, [x, y], g - 90. + [-200., 300.][i] * (1. - u), 1.0, 0.); if u < 0.16 { l.i_vaskan.push(b); } else { l.fram.push(b); } } } }
            return l;
        }
        // ute i bassängen: ankan gungar med älgen och armbandet, alligatorn bakom
        let [gy, gv] = self.gung(t); let [ax, af, ab, ay] = A2; let ax = ax + self.skjuts(id, s); let grupp = |v: Vec<Svgr<'a>>| svgr!(<g transform={format!("translate({B0} {gy:.2}) rotate({gv:.3} {ax} {ay})")}>{v}</g>); let h = halsen(ax, af, ab); let b = HALS[2] * ab;
        l.bak.push(grupp(vec![ring(ctx, "hb2", true, h, b, HALS[3], 0.36), star_bild(ctx, "anka.png", wh, ax, af, ab), ring(ctx, "hf2", false, h, b, HALS[3], 0.36)]));
        l.bak.push(svgr!(<g transform={format!("translate({B0} 0)")}>{framvatten("fram2", -1000., 3400., ay, t, false, 1.)}{ringar([ax, ay + 8.], 0.6 * ab, 0.6 * t, 0.7)}</g>)); l.mellan.push(benen(m, ctx, t));
        // vågorna efter ankan när den åker
        let fart = if id == "g7" { e(s, SKJUTS, SKJUTS + 1.) } else if id == "h2" { 0.6 } else { 0. }; if fart > 0. { let v: Vec<Svgr<'a>> = (0..5).map(|i| { let u = (0.9 * t + 0.2 * i as f64).fract(); let x = ax - 0.42 * ab - 560. * u; svgr!(<path d={format!("M{:.0} {:.0} q-46 -22 -92 0", x, ay + 30. + 46. * u)} fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity={0.8 * fart * (1. - u) * e(u, 0., 0.12)} />) }).collect(); l.bak.push(svgr!(<g transform={format!("translate({B0} 0)")}>{v}</g>)); }
        let gx = G2[0] - if id == "g7" { 240. * (1. - e(s, 0., 1.0)) } else if id == "g6" { 240. } else { 0. } + 0.5 * self.skjuts(id, s); let g = [B0 + gx, G2[1] + 5. * sv(t, 0.45)]; let n = nosen(g, G2[2]);
        let klam = if id == "g7" { puls(s, 1.25, 1.65) } else if id == "h2" { puls(s, 2.9, 3.3) } else { 0. };
        if id == "g7" { let m_ = i_bilden(STJART, wh, B0 + ax, af + gy, ab); let u0 = (s - 7.9) / 0.4; let u1 = (s - 1.45) / 0.3; l.fram.push(strale(n, m_, 26., u0, u1, 22.)); if s > SKJUTS && s < 7.9 { for i in 0..3 { l.fram.push(stank(m_, ((s - SKJUTS) / 0.4 + 0.33 * i as f64).fract(), 60.)); } } }
        l.fram.push(flyter(ctx, "ute", g, G2[2], 4. * sv(t, 0.4) - if id == "h2" { 14. * stund(s, 2.8, 5.4, 0.25) } else { 0. }, klam, t));
        if id == "h2" { let [x, y] = i_bilden(sits(), wh, B0 + ax, af, ab); let mossa = [x, y + (175. - ella::FOTTER) * ES + 88.]; l.fram.insert(0, sprut(s, [3.2, 5.0], n, [mossa[0] - 6., mossa[1]], 380., 20.)); l.fram.push(stank([mossa[0], mossa[1] + 4.], ((s - 3.6) / 0.4).rem_euclid(1.) * f64::from((3.6..5.4).contains(&s)) - f64::from(!(3.6..5.4).contains(&s)), 70.)); for i in 0..9 { let a = 3.62 + 0.17 * i as f64; let u = (s - a) / 0.45; let px = mossa[0] + 58. * sv(i as f64, 0.37); if (0. ..1.).contains(&u) { l.fram.push(droppe(px + [-1., 1.][i % 2] * 190. * u, mossa[1] - 120. * u * (1. - u) * 2. + 190. * u * u, 13., 1. - e(u, 0.7, 1.))); } } }
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let bit = |fil: &str, t: f64, vol: f64, langd: f64, fade: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol, "langd": langd, "fadeIn": 0.03, "fade": fade });
        let gnek = |n: usize, t: f64, vol: f64| fx(&format!("ballong-gnek-{n}"), t, vol); let pip = |n: usize, t: f64| fx(&format!("badanka-pip-{n}"), t, 0.6); let psst = |t: f64, d: f64, vol: f64| bit("slang-spruta/slang-spruta-1", t, vol, d, 0.2); let pff = |n: usize, t: f64, d: f64, vol: f64| bit(&format!("pschhh/pschhh-{n}"), t, vol, d, 0.12); let klirr = |t: f64, vol: f64| fx("parlor-klirr-1", t, vol);
        // svikten och hoppet
        let mut l = vec![fx("landa-mjuk-1", at("a1", 4.65), 0.35), fx("boing-1", at("a1", SVIKT + 3.15), 0.3), fx("boing-2", at("a1", SVIKT + 3.6), 0.35), fx("landa-mjuk-1", at("a1", SVIKT + 3.5), 0.4), fx("swoosh-1", at("a1", SVIKT + 4.45), 0.4), fx("landa-mjuk-2", at("a1", SVIKT + 5.05), 0.9)];
        // armpuffarna
        l.extend([gnek(1, at("1b", 0.15), 0.8), gnek(1, at("1b", 0.55), 0.7), gnek(2, at("1b", 1.9), 0.8)]); for q in &TRYCK[..2] { l.extend([gnek(1, at("1x", q[0] + 0.1), 0.8), fx("boing-1", at("1x", q[1]), 0.35)]); }
        l.extend([gnek(3, at("1x", TRYCK[2][0] + 0.05), 0.9), fx("boing-3", at("1x", KRAM), 0.5), fx("landa-mjuk-1", at("1x", KRAM + 0.42), 0.5), fx("fniss-5", at("1x", 8.0), 0.5), fx("swoosh-2", at("1x", AV[0]), 0.35), gnek(1, at("1x", AV[1] - 0.05), 0.5)]);
        // avokadon
        l.extend([fx("dunk-1", at("2b", 0.25), 0.6), fx("dunk-1", at("2b", 0.7), 0.6), fx("dunk-1", at("2b", 2.0), 0.4), fx("alg-nynn-1", at("2x", SANG[0]), 0.8), fx("alg-nynn-2", at("2x", SANG[1]), 0.85), fx("landa-mjuk-1", at("2h", 0.75), 0.5)]);
        // luftmadrassen
        l.extend([pff(1, at("3b", 0.2), 0.7, 0.45), pff(2, at("3b", 1.9), 0.9, 0.45), bit("is-glid/is-glid-1", at("3x", 0.1), 0.3, 1.4, 0.4), fx("hopp-mjuk-1", at("3x", 1.8), 0.5), fx("landa-mjuk-1", at("3x", 2.4), 0.5)]); for (i, a) in STAMP.iter().enumerate() { l.extend([fx("landa-mjuk-2", at("3x", *a), 0.4), pff(1 + i % 3, at("3x", *a), 0.4, 0.5)]); }
        l.extend([pff(1, at("3y", 0.4), 1.7, 0.4), pff(2, at("3y", 1.9), 1.7, 0.4), fx("hopp-mjuk-1", at("3y", 4.35), 0.5), fx("landa-mjuk-4", at("3y", 4.9), 0.6), bit("is-glid/is-glid-1", at("3g", 1.0), 0.35, 1.9, 0.5)]);
        // armbanden
        l.extend([klirr(at("4b", 0.2), 0.7), klirr(at("4b", 1.9), 0.6), klirr(at("4b", 2.25), 0.6), klirr(at("4h", 0.72), 0.7), klirr(at("4h", 1.0), 0.35), klirr(at("4x", TILL_HAND[1]), 0.5), klirr(at("g5", UPP[2] + SVAV + 0.42), 0.6)]); l.extend(RASSLAR.iter().map(|a| klirr(at("4x", a + 0.25), 0.65))); l.extend(RULLAR.iter().flat_map(|a| [klirr(at("4x", a + 0.32), 0.5), bit("rull/rull-1", at("4x", a + 0.35), 0.35, 1.2, 0.5)]));
        // alligatorn
        l.extend([pip(1, at("5b", 0.3)), pip(1, at("5b", 2.1)), pip(2, at("5b", 2.55)), pip(1, at("5x", 0.55)), psst(at("5x", PSST[0][0]), 1.2, 0.5), pip(1, at("5x", 4.55)), psst(at("5x", PSST[1][0]), 1.05, 0.5), pip(2, at("5x", 6.6)), fx("plupp-1", at("5x", DROPPE + 0.75), 0.7), fx("swoosh-1", at("5x", 0.95), 0.35), fx("swoosh-1", at("5x", 4.85), 0.35), fx("fniss-7", at("5x", 3.6), 0.4), fx("fniss-6", at("5x", 5.1), 0.45), fx("fniss-8", at("5x", 8.7), 0.45)]);
        l.extend([pip(1, at("f2", 2.25)), psst(at("f2", 2.4), 1.0, 0.45), pip(2, at("f3", 2.85)), psst(at("f3", 3.0), 1.9, 0.45)]);
        if self.rost().1.is_empty() { l.extend(ALG.iter().map(|&(id, a, fil, vol)| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": at(id, a), "vol": 0.5 * vol }))); }      // motorn dubblar allt utan röst
        // simhallen
        l.push(matta("effekter/simhall/simhall-1.m4a", at("g1", 0.), at("h1", -0.3), 0.5, 1.2, 0.8)); l.push(matta("effekter/simhall/simhall-1.m4a", at("h2", 0.), m.langd, 0.5, 0.5, 1.5));
        l.extend([fx("plupp-1", at("g2", 0.8), 0.7), fx("plask-1", at("g4", 0.95), 0.5), fx("lampa-klick-3", at("g5", 0.1), 0.6), fx("boing-1", at("g5", UPP[0]), 0.3), fx("plask-3", at("g5", UPP[0] + SVAV), 0.6), pip(2, at("g5", UPP[0] + SVAV + 0.15)), fx("boing-2", at("g5", UPP[1]), 0.3), fx("landa-mjuk-1", at("g5", UPP[1] + SVAV), 0.5), fx("swoosh-1", at("g5", UPP[2]), 0.4), fx("swoosh-2", at("g5", UPP[3]), 0.35), gnek(1, at("g5", UPP[3] + SVAV), 0.8), gnek(2, at("g5", UPP[4] + SVAV), 0.8)]);
        l.extend([gnek(1, at("g6", 3.6), 0.4), gnek(1, at("g6", 4.3), 0.4), pip(1, at("g7", 1.3)), bit("slang-spruta/slang-spruta-1", at("g7", 1.45), 0.45, 2.9, 0.3), bit("slang-spruta/slang-spruta-2", at("g7", 4.2), 0.35, 2.9, 0.4), fx("plask-1", at("g7", SKJUTS), 0.5), bit("porl/porl-1", at("g7", 2.2), 0.7, 5.5, 0.8), fx("fniss-6", at("g7", 7.25), 0.5), pip(2, at("h2", 3.0)), psst(at("h2", 3.2), 2.0, 0.45), fx("droppar-1", at("h2", 3.7), 0.5), fx("fniss-7", at("h2", 4.6), 0.5)]);
        l
    }
}
