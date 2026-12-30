//! ABC väska F – Älgen ska till sjön, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-f/manus.md.
//! Fem slingor (spöet som fångar en stövel, flytvästen som studsar, båten som går på golvet, ljusfläcken som flyttar sig, flaskan som kikare med ett brev till F), sjön och flotten.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const SPO: SakTal = sak("fiskespo.png", 619., 700., (548., 610.), (548., 610.), 0.44, None, &[]);
const VAST: SakTal = sak("flytvast.png", 749., 840., (690., 640.), (690., 640.), 0.36, None, &[]);
const BAT: SakTal = sak("bat.png", 844., 372., (420., 330.), (420., 330.), 0.4, None, &[]);
const LAMPA: SakTal = sak("ficklampa.png", 640., 415., (500., 270.), (500., 270.), 0.48, None, &[]);
const fn flaska(fil: &'static str) -> SakTal { sak(fil, 510., 700., (468., 470.), (468., 470.), 0.42, None, &[]) }
const FLASKA: SakTal = flaska("flaska.png");
const FLASKA_BREV: SakTal = flaska("flaska-brev.png");
const FLASKA_UK: SakTal = flaska("flaska-utan-kork.png");

const SLAG: &[Slag] = &[
    slag("a1", Sidan, 7.2, &[(3.6, "Hej, älgen!"), (5.6, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska till sjön!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven F!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på F får följa med.")]),
    // 1 fiskespöet: det nappar
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 2.6, &[(0.7, "Vad letar älgen efter?")]),
    slag("1x", Sidan, 10.6, &[(2.3, "Oj! Det nappar!"), (4.5, "Är det en fisk?"), (7.4, "Nej, en stövel!")]),
    slag("1d", Sidan, 2.4, &[(0.4, "Ett fiskespö!")]),
    slag("1e", Sidan, 6.0, &[(0.5, "Börjar fiskespö på F?")]),
    slag("1f", Sidan, 3.0, &[(0.2, "Ja! Fiskespö börjar på F.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.4, "Fiskespöet ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 flytvästen studsar mot väskan
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 2.9, &[(0.9, "Vad hämtar älgen nu?")]),
    slag("2x", Sidan, 9.4, &[(4.0, "Hoppsan! Älgen studsar!")]),
    slag("2d", Sidan, 2.4, &[(0.4, "En flytväst!")]),
    slag("2e", Sidan, 5.2, &[(0.4, "Börjar flytväst på F?")]),
    slag("2f", Sidan, 3.1, &[(0.2, "Ja! Flytväst börjar också på F.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Flytvästen ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 båten går på golvet
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 3.4, &[(1.0, "Vad är det som dunkar?")]),
    slag("3x", Sidan, 9.6, &[(4.3, "Går det fort, älgen?")]),
    slag("3d", Sidan, 2.4, &[(0.4, "En båt!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar båt på F?")]),
    slag("3f", Sidan, 3.2, &[(0.3, "Nej. Båt börjar på B.")]),
    slag("3g", Sidan, 5.6, &[(1.2, "Båten får stanna hemma.")]),
    // 4 ficklampan: ljuset flyttar på sig
    slag("4q", Uppifran, 2.4, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.4, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 3.3, &[(1.3, "Var kommer ljuset ifrån?")]),
    slag("4x", Sidan, 9.4, &[(3.2, "Nämen! Ljuset flyttar på sig!")]),
    slag("4d", Sidan, 2.4, &[(0.4, "En ficklampa!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Ficklampa börjar på F.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.5, &[(1.4, "Ficklampan ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 flaskan är en kikare, och i den ligger ett brev
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5x", Sidan, 7.8, &[(3.4, "Är det en kikare?")]),
    slag("5d", Sidan, 2.4, &[(0.4, "Det är ju en flaska!")]),
    slag("5y", Sidan, 9.6, &[(4.2, "Ett brev till F!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Flaska börjar på F.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.5, &[(1.4, "Flaskan ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: linan hänger utanför, och stöveln följer med
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Fiskespö."), (3.6, "Flytväst."), (4.8, "Ficklampa."), (6.0, "Flaska."), (7.6, "Alla börjar på F!")]),
    slag("f2", Sidan, 4.0, &[]),
    slag("f3", Sidan, 7.8, &[(0.6, "Nu går älgen till sjön."), (4.45, "Titta! Stöveln följer med!")]),
    // sjön
    slag("g1", Sidan, 5.6, &[(4.0, "Framme!")]),
    slag("g2", Sidan, 6.4, &[(1.7, "Hur ska älgen komma ut på vattnet?"), (4.6, "Båten är ju hemma.")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på F."), (3.4, "Hmm."), (5.1, "Vad blir det?")]),
    slag("g4", Sidan, 6.2, &[(0.5, "En flotte!"), (2.2, "Flotte börjar på F."), (4.6, "Tack, kritan!")]),
    slag("g5", Sidan, 7.6, &[(0.8, "Ficklampa."), (2.2, "Flaska."), (3.6, "Fiskespö."), (5.4, "Och en flytväst!")]),
    slag("g6", Sidan, 5.8, &[(3.2, "Oj! Det nappar!")]),
    slag("g7", Sidan, 7.6, &[(2.7, "Där är den andra stöveln!"), (5.0, "Nu har älgen två!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven F."), (2.2, "Fiskespö."), (3.4, "Flytväst."), (4.6, "Ficklampa."), (5.8, "Flaska."), (7.0, "Flotte."), (8.6, "Alla börjar på F!")]),
    slag("h2", Sidan, 6.6, &[(0.8, "Hej då, älgen!"), (2.9, "Hej då, F!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-f",
    vagg: "#DBE8D8", golv: "#EEF4EC", list: "#BFD3BC", skugga: "#1F4A30", farg: "#1C9C9A", linje: "#137170",
    toner: ["abc-f-recept-3/x-glad.m4a", "abc-f-recept-3/x-ja.m4a", "abc-f-recept-3/x-nej.m4a", "abc-f-recept-3/x-hejda.m4a"],
    huvud: [-95., -255., 42., 55.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [322., 88., 376., 205.], plagg_under: true,
    ting: [
        Ting { bild: "fiskespo", wh: [619., 700.], ord: "fiskespö", tal: &SPO, v: 4., ut: 1., hand: [860., 440.], slapp: [840., 430.] },
        Ting { bild: "flytvast", wh: [749., 840.], ord: "flytväst", tal: &VAST, v: -4., ut: -1., hand: [860., 440.], slapp: [840., 430.] },
        Ting { bild: "bat", wh: [844., 372.], ord: "båt", tal: &BAT, v: 0., ut: 1., hand: [1646., 813.], slapp: [840., 430.] },
        Ting { bild: "ficklampa", wh: [640., 415.], ord: "ficklampa", tal: &LAMPA, v: 12., ut: 1., hand: [860., 440.], slapp: [840., 430.] },
        Ting { bild: "flaska", wh: [510., 700.], ord: "flaska", tal: &FLASKA, v: -4., ut: 1., hand: [860., 440.], slapp: [840., 430.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[],
    charm: true, bonk: true, ute_kam: [900., 480., 0.8], vaska_ute: 130., alg_ute: AX,
    ritad: Ritad { bild: "flotte.png", wh: [898., 426.], skala: 0.8, x: KX, fot: KF, ord: "flotte", kontur: include_str!("../data/flotte-kontur.json"), vanta: [-330., -250.], farg: "#5B4A2E" },
    hopp: &[],
};

// ---- måtten ----
const AX: f64 = 740.;
const KX: f64 = 1560.;                    // flotten vid stranden: mitten och framkanten
const KF: f64 = 1018.;
const B0: f64 = -6000.;                   // g6–h2: ute på sjön, på en annan plats i världen, så att motorns flotte vid stranden inte syns
const FL: [f64; 3] = [820., 1046., 1080.]; // flotten där ute, från B0: mitten x, framkanten y, bredden
const SITT_Y: f64 = 858.;                 // älgens sits på däcket
const FLOT: [f64; 2] = [1590., 900.];     // flottören i vattnet, från B0
const STOVEL: [f64; 3] = [1735., 866., 128.];       // stöveln vid väggen: mitten x, foten y, bredden
const STOVEL_UTE: [f64; 2] = [-195., 1006.];
const PA_FLOTTEN: [[f64; 3]; 4] = [[405., 846., 165.], [492., 752., 96.], [1160., 850., 118.], [1275., 850., 118.]];      // från B0: lampan, flaskan, stövlarna
const NAPP: [f64; 3] = [1.75, 2.35, 2.95];
const KOMMER: [f64; 2] = [5.3, 6.6];      // s in i 1x: stöveln glider in, lyfts, töms, ställs ner, och spöet byter hand
const LYFTS: [f64; 2] = [6.7, 7.2];
const NER_IGEN: [f64; 2] = [8.5, 9.0];
const BYTER: [f64; 2] = [9.35, 9.95];
const STUDS: [f64; 2] = [3.45, 5.75];     // s in i 2x: västen mot väskan
const NARA: f64 = 1158.;                  // och där älgen är då
const AV: [f64; 2] = [8.2, 8.8];
const BATX: f64 = 1600.;                  // båten på golvet, bredden, foten, och älgen bredvid
const BATB: f64 = 600.;
const BATF: f64 = 922.;
const VID: f64 = 1140.;
const FOLJER: [f64; 2] = [4.05, 3.7];      // s in i f3: linan sträcks och stöveln skuttar efter, sex små skutt. Den syns till ca 7,4 s, hela repliken
const HOPPEN: [(f64, f64, f64); 7] = [(-0.6, 2440., 2170.), (0.5, 2170., 1990.), (1.6, 1990., 1820.), (2.7, 1820., 1705.), (3.6, 1705., 1640.), (7.0, 1640., 1600.), (99., 0., 0.)];      // s, från, till. 0,5 s i luften
const UR: [f64; 2] = [8.5, 9.1];          // älgen kliver ur
const KLICK: f64 = 9.0;                   // s in i 4x: lampan släcks
const POFF: f64 = 2.6;                    // s in i 5y: korken
const TILL_F: [f64; 2] = [6.6, 7.5];
const KORKEN_NER: f64 = 8.5;
const FLASKAN: [f64; 4] = [2.95, 3.4, 7.75, 8.15];      // s in i 5y: flaskan ställs ner på golvet och tas upp igen, så att båda klövarna kan hålla brevet
const FLASKAN_UPPE: [f64; 2] = [882., 503.];              // flaskans mitt i handen, räknat ur posen
const FLASKAN_NERE: [f64; 2] = [975., 832.];
const GREPPET: [[f64; 2]; 2] = [[3.8, 4.1], [3.5, 3.8]];      // vänster och höger klöv tar brevet, och släpper det
const SLAPPER: [f64; 2] = [6.55, 6.85];
const UPP: [f64; 5] = [0.5, 1.9, 3.3, 4.7, 6.1];      // s in i g5: lampan, flaskan, spöet, västen lämnar väskan, och stöveln hoppar efter
const SVAV: f64 = 0.9;
const FANGST: [f64; 3] = [1.1, 1.9, 2.6]; // s in i g7: den andra stöveln ur vattnet, uppe, nere på flotten
const SPO_H: f64 = 60.;                   // höger arm med spöet
const HAND_H: [f64; 2] = [290., -392.];   // handen då, från älgens x och marken
const SKARV_Y: f64 = V_MARK - (V_FOT - SKARV) * VS;

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
fn arm(fp: Fp, i: usize, h: f64, k: f64) -> Fp { bas(fp, move |f, p| R.satt(f, p, i, h, k)) }
fn nickar(fp: Fp, s: f64, d: f64, n: f64) -> Fp { bas(fp, move |f, p| R.nicka(f, p, s, d, n)) }
fn guppar(tau: f64) -> f64 { if tau < 0. { 0. } else { (-2.6 * tau).exp() * (2. * PI * 2.2 * tau).sin() } }
/// mellan nycklarna med mjuk start och mjukt stopp
fn nyckel(s: f64, n: &[(f64, f64)]) -> f64 { let i = n.iter().rposition(|q| s >= q.0).unwrap_or(0); if i + 1 >= n.len() { return n[i].1; } mix(n[i].1, n[i + 1].1, e(s, n[i].0, n[i + 1].0)) }
/// små steg ur hur långt och hur fort älgen har gått. vagga: gungar från sida till sida som på en båt
fn stegar((f, mut p): Fp, x: f64, fart: f64, px: f64, vagga: f64) -> Fp {
    let (n, k) = (x / px, kl(0., 1., fart.abs() / 220.)); for i in 0..2 { p.bas.ben_y[i] -= 30. * (PI * (n + i as f64)).sin().max(0.) * k; }
    p.bas.lyft -= 10. * (PI * n).sin().abs() * k; p.bas.luta += vagga * (PI * n).sin() * k; (f, p)
}
/// en väg genom nycklarna: x och farten
fn vagen(s: f64, n: &[(f64, f64)]) -> (f64, f64) { let x = nyckel(s, n); (x, (nyckel(s + 0.05, n) - nyckel(s - 0.05, n)) / 0.1) }

// ---- spöet i skivor, linan och flottören ----
/// spöet med handtaget i (x, y): k skalan, v lutningen åt höger, boj hur mycket spetsen böjs ner. Ger bilden och ringen i spetsen
fn spoet<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], k: f64, v: f64, boj: f64) -> (Svgr<'a>, [f64; 2]) {
    let (mut p, mut g) = ([94., 440.], 0.); let mut l: Vec<Svgr<'a>> = vec![];
    if let Some(im) = ctx.get_image("spo-00.png") { l.push(svgr!(<image href={im.href()} x="0" y="435" width="228" height="415" />)); }
    for i in 1..18 { g = boj * (i as f64 / 17.).powf(1.4); let h = if i == 17 { 24. } else { 31. };
        if let Some(im) = ctx.get_image(&format!("spo-{i:02}.png")) { l.push(svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({g:.2})", p[0], p[1])}><image href={im.href()} x="-94" y={-h} width="228" height={h} /></g>)); }
        if i < 17 { p = [p[0] + 26. * g.to_radians().sin(), p[1] - 26. * g.to_radians().cos()]; } }
    let vrid = |[a, b]: [f64; 2], g: f64| { let (s, c) = g.to_radians().sin_cos(); [a * c - b * s, a * s + b * c] };
    let q = vrid([36., -12.], g); let q = vrid([p[0] + q[0] - 114., p[1] + q[1] - 715.], v);
    (svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({k:.4}) translate(-114 -715)")}>{l}</g>), [x + k * q[0], y + k * q[1]])
}
/// linan, ljus med en blå kärna så att den syns mot allt. slak: hur mycket den hänger
fn linan<'a>(a: [f64; 2], b: [f64; 2], slak: f64) -> Svgr<'a> { let d = format!("M{:.1} {:.1} Q{:.1} {:.1} {:.1} {:.1}", a[0], a[1], (a[0] + b[0]) / 2., (a[1] + b[1]) / 2. + slak, b[0], b[1]);
    svgr!(<g><path d={d.clone()} fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" /><path d={d} fill="none" stroke="#466080" stroke-width="3.6" stroke-linecap="round" /></g>) }
/// flottören hänger i linan: (x, y) är pinnens topp
fn flottor<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], b: f64, v: f64) -> Svgr<'a> { ctx.get_image("flottor.png").map(|im| svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({:.4}) translate(-144 -6)", b / 240.)}><image href={im.href()} width="240" height="278" /></g>)).unwrap_or_else(Svgr::empty) }
/// stöveln med mitten av sulan i (x, y), vriden v kring skaftets topp
fn stovel<'a>(ctx: &FFramesContext<'a, '_>, n: usize, [x, y]: [f64; 2], b: f64, v: f64, sy: f64) -> Svgr<'a> { let w = [420., 422.][n - 1]; let k = b / w; ctx.get_image(&format!("stovel-{n}.png")).map(|im| svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale({k:.4} {:.4}) translate({} -495) rotate({v:.2} 170 30)", k * sy, -w / 2.)}><image href={im.href()} width={w} height="503" /></g>)).unwrap_or_else(Svgr::empty) }
fn skaft([x, y]: [f64; 2], b: f64) -> [f64; 2] { [x - 0.095 * b, y - 1.13 * b] }

/// flytvästen på älgen, i riggens mått: tr hur hoptryckt den är
fn vasten<'a>(ctx: &FFramesContext<'a, '_>, tr: f64) -> Svgr<'a> { ctx.get_image("flytvast.png").map(|im| svgr!(<g transform={format!("translate(512 870) scale({:.4} {:.4}) translate(-512 -870)", 1. + tr, 1. - 0.7 * tr)}><image href={im.href()} x="214" y="432" width="596" height="446" preserveAspectRatio="none" /></g>)).unwrap_or_else(Svgr::empty) }

// ---- sjön ----
fn sjon<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64, strand: bool) -> Svgr<'a> {
    let moln = |v: f64, x: f64, y: f64, b: f64, i: usize| { let (n, wh) = [("moln-mellan.png", [514., 292.]), ("moln-liten.png", [404., 234.])][i]; bild(ctx, n, wh, (x + v * t).rem_euclid(3700.) - 800., y, b, 0., [1., 1.], 0.97) };
    let vag = |y: f64, fas: f64, op: f64| { let d: String = (0..46).map(|i| { let x = -900. + 90. * i as f64; format!("{}{x:.0} {:.1}", if i == 0 { "M" } else { " L" }, y + 5. * (x / 130. + fas + 0.9 * t).sin()) }).collect(); svgr!(<path d={d} fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity={op} />) };
    let kant = "M-900 812 C-300 796 240 800 620 856 C850 890 960 962 1130 1010 C1400 1078 1900 1096 3300 1120";
    let stranden = if strand { svgr!(<g><path d={kant} fill="none" stroke="#FFFFFF" stroke-width={34. + 8. * sv(t, 0.2)} opacity="0.75" /><path d={format!("{kant} V1900 H-900Z")} fill="#F4E4BD" /><path d={kant} fill="none" stroke="#E3CD98" stroke-width="12" /></g>) } else { Svgr::empty() };
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <linearGradient id="dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A5DBF2" /><stop offset="100%" stop-color="#E9F7F3" /></linearGradient>
        <linearGradient id="vatten" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9BD7E8" /><stop offset="100%" stop-color="#5FB7D6" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="760" fill="#A5DBF2" /><rect x="-900" y="-241" width="4200" height="810" fill="url(#dag)" />
        {moln(9., 1000., 20., 430., 0)}{moln(6., 2300., 180., 300., 1)}{moln(9., 3300., -60., 380., 0)}
        <path d="M-900 566 V500 C-760 452 -640 470 -520 486 C-380 430 -240 446 -120 484 C40 440 200 452 330 490 C480 446 620 460 760 492 C920 436 1100 452 1240 488 C1400 446 1560 458 1700 490 C1860 440 2020 452 2180 488 C2340 446 2540 456 2700 490 C2900 450 3100 462 3300 494 V566Z" fill="#8CC58C" />
        <rect x="-900" y="560" width="4200" height="560" fill="url(#vatten)" /><rect x="-900" y="1119" width="4200" height="900" fill="#5FB7D6" />
        {vag(640., 0., 0.4)}{vag(772., 2.1, 0.5)}{(!strand).then(|| vag(1010., 4., 0.45))}
        {stranden}
    </g>)
}
fn tuvor<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Vec<Svgr<'a>> {
    [(70., 1214., "tuva-bred.png", [460., 270.], 270.), (2010., 1200., "tuva-klover.png", [300., 302.], 200.)].into_iter().map(|(x, y, n, wh, b)| vajar(star_bild(ctx, n, wh, x, y, b), t, x, y, 1.4, 0.35, 0.003 * x)).collect()
}
/// ringar i vattnet kring (x, y)
fn ringar<'a>([x, y]: [f64; 2], b: f64, t: f64, op: f64) -> Svgr<'a> { let v: Vec<Svgr<'a>> = (0..2).map(|i| { let u = (0.45 * t + 0.5 * i as f64).fract(); svgr!(<ellipse cx={x} cy={y} rx={b * (0.5 + 0.8 * u)} ry={b * (0.5 + 0.8 * u) * 0.24} fill="none" stroke="#FFFFFF" stroke-width="6" opacity={op * (1. - u) * e(u, 0., 0.15)} />) }).collect(); svgr!(<g>{v}</g>) }
/// droppar som stänker upp från (x, y), u 0–1
fn stank<'a>([x, y]: [f64; 2], u: f64, r: f64) -> Svgr<'a> { if !(0. ..1.).contains(&u) { return Svgr::empty(); } let v: Vec<Svgr<'a>> = (0..7).map(|i| { let q = i as f64 - 3.; svgr!(<ellipse cx={x + q * r * 0.42 * u} cy={y - (1.6 - 0.12 * q * q) * r * 4. * u * (1. - u)} rx={0.11 * r} ry={0.15 * r} fill="#7CC9E4" stroke="#FFFFFF" stroke-width="3.5" opacity={1. - e(u, 0.75, 1.)} />) }).collect(); svgr!(<g>{v}</g>) }

/// det kritan ritade, större i samlingen (h1), som i D, L och R
fn storre<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, bild: &str, wh: [f64; 2], h: f64, y: f64) -> Svgr<'a> {
    let s = t - m.t0("h1"); let a = s - 7.0; let slut = m.t0("h2") - m.t0("h1"); if a < 0. || s >= slut { return Svgr::empty(); }
    let ton = |c: f64| 34. * (puls(s, c, c + 0.4) + 0.6 * puls(s, c + 0.45, c + 0.8)); let hopp = ton(0.9) + ton(8.9) + (0..5).map(|k| 16. * puls(s - 2.2 - 1.2 * k as f64, 0., 0.35)).sum::<f64>();
    let ut = e(s, slut - 0.7, slut - 0.35); let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let h = mix(h, 165., ut) * sk; let b = h * wh[0] / wh[1]; let y = mix(y, 118., ut) + 3. * (2. * PI * 0.4 * t + 4.).sin();
    ctx.get_image(bild).map(|im| svgr!(<g transform={format!("scale({:.6}) rotate({:.4}) translate(-960 {:.3})", 1. / 2.3, -2. * (1.3 * t).sin(), -(570. - 1.6 * hopp))} opacity={1. - e(s, slut - 0.45, slut - 0.32)}>
        <image href={im.href()} x={960. - b / 2.} y={y - h / 2.} width={b} height={h} preserveAspectRatio="none" /></g>)).unwrap_or_else(Svgr::empty)
}

/// båten s in i 3x: platsen och hur högt den är
fn baten(s: f64) -> [f64; 2] { let i = HOPPEN.iter().rposition(|h| s >= h.0).unwrap_or(0); let (a, x0, x1) = HOPPEN[i]; let u = kl(0., 1., (s - a) / 0.5); [mix(x0, x1, u), 58. * 4. * u * (1. - u) * if i == 5 { 0.55 } else { 1. }] }
/// ljusfläcken på väggen: mitten
fn flacken(m: &M, t: f64) -> Option<[f64; 2]> { let (sl, s) = m.slag_vid(t); let svaj = 14. * sv(t, 0.4); match sl.id {
    "4b" if s > 0.5 => Some([nyckel(s, &[(0.5, 1720.), (1.7, 1180.), (3.2, 1560.)]), 330. + svaj]),
    "4x" if s < KLICK => { let x = lampans_x(s).0; let k = e(s, 6.3, 7.1); let y = 330. + svaj * (1. - k); Some([mix(mix(1560., x - 640., e(s, 0., 0.7)), 195., k), mix(y, 180., k)]) } _ => None } }
fn lampans_x(s: f64) -> (f64, f64) { vagen(s, &[(0., 2330.), (1.7, 1610.), (2.5, 1610.), (3.1, 1430.), (4.0, 1430.), (4.6, 1570.), (5.1, 1570.), (5.8, HEMMA)]) }
/// klöven på brevets kant (i 0 vänster, 1 höger): från armen rakt upp till greppet och tillbaka. Roten ligger på kroppen och glider lite med när brevet sänks
fn brevhand<'a>(ctx: &FFramesContext<'a, '_>, i: usize, s: f64, [x, y]: [f64; 2], v: f64, k: f64) -> Svgr<'a> {
    if !(GREPPET[i][0]..SLAPPER[1]).contains(&s) { return Svgr::empty(); }
    let sida = [1., -1.][i]; let (si, co) = v.to_radians().sin_cos(); let (gx, gy) = (-sida * 156. * k, 57. * k); let [hx, hy] = [x + gx * co - gy * si, y + gx * si + gy * co];
    let ry = mix(535., 650., kl(0., 1., (hy - 480.) / 225.)); let dy = hy - ry; let dx = (82f64 * 82. - dy * dy).max(400.).sqrt().min(68.); let u = e(s, GREPPET[i][0], GREPPET[i][1]) * (1. - e(s, SLAPPER[0], SLAPPER[1]));
    let rot = [mix(HEMMA - 3. - sida * 212., hx - sida * dx, u) + sida * 32. * (PI * u).sin(), mix(590., ry, u)]; let g = mix(236., 360. + dy.atan2(dx).to_degrees(), u) - 137.;      // 236: rakt upp och ut, 56 grader. 137: armens riktning i bilden
    ctx.get_image(["ella-arm-l-fram.png", "ella-arm-r-fram.png"][i]).map(|im| svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({:.2}) scale({ES}) translate({} -560)", rot[0], rot[1], sida * g, [-257., -758.][i])}><image href={im.href()} width="1024" height="1024" /></g>)).unwrap_or_else(Svgr::empty)
}
/// brevets plats i 5y: mitten, bredden och hur utrullat det är
fn brevet(m: &M, s: f64) -> Option<([f64; 2], f64, f64, f64)> { if !(POFF..TILL_F[1]).contains(&s) { return None; } let h = m.f.ting[4].hand; let a = kurva([h[0], h[1] - 120.], [HEMMA, 430.], e(s, POFF, 3.5), 130.); let ner = e(s, 5.0, 5.4); let y = a[1] + 225. * ner; let u = e(s, TILL_F[0], TILL_F[1]); let q = kurva([a[0], y], [195., 180.], u, 90.);
    Some((q, mix(290., 90., u), e(s, 3.0, 3.6), 20. * (1. - e(s, POFF, 3.5)) - 14. * u + 2. * sv(s, 0.6))) }

pub struct F;
impl F {
    fn iklad(&self, id: &str, s: f64) -> bool { match id { "2x" => s < AV[0], "g5" => s >= UPP[3] + SVAV, "g6" | "g7" | "h2" => true, _ => false } }
    /// hur västen trycks ihop: vid varje studs, när älgen petar på den och när den landar
    fn tryck(&self, id: &str, s: f64) -> f64 { match id { "2x" => -0.2 * puls(s, STUDS[0] - 0.05, STUDS[0] + 0.14) + 0.10 * guppar(s - STUDS[0] - 0.05) - 0.26 * puls(s, STUDS[1] - 0.05, STUDS[1] + 0.14) + 0.14 * guppar(s - STUDS[1] - 0.05), "g5" => 0.16 * guppar(s - UPP[3] - SVAV), _ => 0. } }
    /// banden på mössan släpar: grader åt höger utöver vilan
    fn banden(&self, m: &M, t: f64) -> f64 { let id = m.slag_vid(t).0.id; let q = |t: f64| m.algen(t).filter(|_| m.slag_vid(t).0.id == id).map(|(x, (f, p), _)| (x, p.bas.luta + f.luta, p.bas.lyft)); let (a, b) = (q(t - 0.12), q(t - 0.04)); let (vx, vy) = match (a, b) { (Some(a), Some(b)) => ((b.0 - a.0) / 0.08, (b.2 - a.2) / 0.08), _ => (0., 0.) };
        let s = m.slag_vid(t).1; let studs = if id == "2x" { 26. * guppar(s - STUDS[0]) + 34. * guppar(s - STUDS[1]) } else { 0. }; kl(-14., 62., -vx * 0.055 + b.map_or(0., |b| 1.1 * b.1) + 0.05 * vy.abs().min(400.) + studs + 2.5 * sv(t, 0.45)) }
    /// spöet i 1x: handtagets plats, lutningen, böjen
    fn fisket(&self, s: f64, x: f64) -> ([f64; 2], f64, f64) { let napp = NAPP.iter().map(|&a| puls(s, a, a + 0.45)).sum::<f64>(); let drar = e(s, NAPP[0], NAPP[0] + 0.3) * (1. - e(s, NER_IGEN[0], NER_IGEN[1])); let upp = e(s, LYFTS[0], LYFTS[1]) * (1. - e(s, NER_IGEN[0], NER_IGEN[1]));
        ([x + HAND_H[0], MARK + HAND_H[1]], 38. + 9. * napp - 16. * upp, 26. * drar + 34. * napp + 16. * upp + 4. * sv(s, 1.6) * drar) }
    /// stöveln i 1x: sulans mitt och lutningen
    fn fangad(&self, s: f64) -> Option<([f64; 2], f64)> { if s < KOMMER[0] { return None; } let u = (s - KOMMER[0]) / (KOMMER[1] - KOMMER[0]); let [x, y, _] = STOVEL; let upp = e(s, LYFTS[0], LYFTS[1]) * (1. - e(s, NER_IGEN[0], NER_IGEN[1]));
        Some(([mix(2140., x, kl(0., 1., u)) + 8. * sv(s, 0.7) * upp, y - 26. * (3. * PI * u).sin().abs() * f64::from(u < 1.) - 190. * upp], 62. * stund(s, 7.25, 8.4, 0.25) + 5. * sv(s, 1.2) * upp)) }
    /// snöret, handen och kroppen ute på flotten
    fn gung(&self, t: f64) -> [f64; 2] { [7. * sv(t, 0.33), 1.1 * sv(t - 0.4, 0.27)] }
    fn ute_spo(&self, t: f64, id: &str, s: f64) -> (f64, f64) { let napp = if id == "g6" { [2.6, 3.2, 3.8, 4.5].iter().map(|&a| puls(s, a, a + 0.5)).sum::<f64>() } else { 0. }; let drar = if id == "g7" { 1. - e(s, FANGST[2], FANGST[2] + 0.3) } else if id == "g6" { e(s, 4.6, 5.4) } else { 0. }; let _ = t; (40. + 8. * napp - 12. * stund(if id == "g7" { s } else { 0. }, 0.9, FANGST[2] + 0.4, 0.4), 10. + 30. * napp + 34. * drar) }

    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // vaggar in som på en gungande båt, och spanar med klöven i höjd
            "a1" => { let (x, fart) = vagen(s, &[(-0.8, UTE_H + 200.), (3.0, HEMMA)]); let sp = stund(s, 4.7, 6.6, 0.25); let bl_ = lin(s, &[(4.7, 0.), (5.0, -1.), (5.5, -1.), (5.9, 1.), (6.6, 1.)]); let fp = stegar(min(min(star_fp(-0.35 * (1. - e(s, 2.6, 3.0)) + 0.45 * bl_ * sp, [0., 0.], t), "jatteglad", 1. - e(s, 4.7, 4.85)), "klurig", sp), x, fart, 120., 7.); (x, vinka(ser(fp, [13. * bl_, -5.], sp), s - 3.4, stund(s, 3.4, 4.7, 0.25)), None) }
            // backar in med spöet, det rycker, älgen vevar och vevar, och upp kommer en stövel
            "1x" => { let (x, fart) = vagen(s, &[(-0.3, UTE_H), (1.6, HEMMA + 40.), (NAPP[0], HEMMA + 40.), (NAPP[2] + 0.4, HEMMA + 95.), (3.7, HEMMA + 95.), (5.2, HEMMA)]); let napp = NAPP.iter().map(|&a| puls(s, a, a + 0.45)).sum::<f64>(); let vev = stund(s, 3.4, 6.6, 0.3); let oj = stund(s, NAPP[0], 3.5, 0.1) + stund(s, 6.7, 8.5, 0.1); let glad = e(s, 9.0, 9.15);
                let fp = min(min(min(star_fp(0.45 * (1. - e(s, 8.9, 9.2)), [0., 0.], t), "jatteglad", stund(s, 0., NAPP[0], 0.05)), "overraskad", oj), "jatteglad", glad); let u = e(s, BYTER[0], BYTER[1]);
                let fp = nickar(ser(ser(fp, [13., mix(6., 9., e(s, 5.4, 6.2))], 1. - e(s, BYTER[0], BYTER[0] + 0.1)), [mix(10., -13., u), -11. + 8. * u], stund(s, BYTER[0], 11., 0.1)), s - 4.7, 0.9, 2.); let (f, mut p) = arm(stegar(fp, x, fart, 78., 0.), 1, SPO_H, 1. - e(s, BYTER[0], BYTER[0] + 0.3));
                p.bas.luta += 6. * napp - 5. * vev * e(s, 5.2, 5.5) - 4. * stund(s, NAPP[0] + 0.3, 3.4, 0.3); p.bas.strack -= 0.03 * napp; p.bas.lyft -= 4. * vev * sv(s, 2.4).abs();
                if s > BYTER[0] - 0.05 { let har = s >= BYTER[1]; let (f, mut p) = haller((f, p), 50. + 6. * puls(s, BYTER[1] - 0.05, BYTER[1] + 0.35), e(s, BYTER[0], BYTER[1]), v); if !har { p.bas.hall[0] = 0.; } return Some(Some((x, (f, p), har.then_some(&SPO)))); } (x, (f, p), None) }
            // i den pösiga västen: magen tar emot, boing. Tar sats, boing igen, och petar på den
            "2x" => { let (a, b) = (STUDS[0], STUDS[1]); let v_ = |q: f64| q * q; let x = if s < 2.6 { nyckel(s, &[(-0.5, UTE_V), (2.4, HEMMA)]) } else if s < a { mix(HEMMA, NARA, v_(kl(0., 1., (s - 2.95) / (a - 2.95)))) } else if s < 4.7 { NARA + 170. * (1. - v_(1. - kl(0., 1., (s - a) / 0.6))) } else if s < 5.15 { mix(NARA + 170., NARA + 230., e(s, 4.7, 5.1)) } else if s < b { mix(NARA + 230., NARA, v_((s - 5.15) / (b - 5.15))) } else if s < 7.2 { NARA + 330. * (1. - v_(1. - kl(0., 1., (s - b) / 1.05))) } else { nyckel(s, &[(7.2, NARA + 330.), (8.0, HEMMA)]) };
                let luft = 58. * bage(s, a + 0.02, a + 0.34) + 24. * bage(s, a + 0.36, a + 0.6) + 92. * bage(s, b + 0.02, b + 0.42) + 50. * bage(s, b + 0.44, b + 0.74) + 24. * bage(s, b + 0.76, b + 1.0); let gar = s < 2.5 || s > 7.2;
                let fp = min(min(min(star_fp(if s < 2.4 { 0.4 * (1. - e(s, 2.0, 2.3)) } else { -0.4 * stund(s, 2.5, b, 0.2) }, [0., 0.], t), "overraskad", stund(s, a, 4.6, 0.08) + stund(s, b, 6.5, 0.08)), "bestamd", 0.), "jatteglad", stund(s, 0., 2.4, 0.1) + e(s, 6.5, 6.65)); let fp = ser(fp, [-12., 6.], stund(s, 2.5, a, 0.15) + stund(s, 4.6, b, 0.1)); let fp = stegar(fp, x, if gar { 300. * f64::from(s < 2.4 || (7.25..7.95).contains(&s)) } else { 0. }, 105., if s < 2.6 { 6. } else { 2. });
                let (f, mut p) = arm(arm(fp, 0, 56., stund(s, a, 4.2, 0.1) + stund(s, b, 6.9, 0.1)), 1, 56., stund(s, a, 4.2, 0.1) + stund(s, b, 6.9, 0.1)); p.bas.lyft -= luft / ES; p.bas.luta += -7. * stund(s, 2.9, a + 0.06, 0.2) + 9. * puls(s, a, a + 0.6) - 9. * stund(s, 5.1, b + 0.06, 0.15) + 12. * puls(s, b, b + 1.); fniss(&mut p, s, stund(s, 6.6, 7.4, 0.15));
                if s > 7.95 { let har = s >= AV[1]; let (f, mut p) = haller((f, p), 50. + 6. * puls(s, AV[1] - 0.05, AV[1] + 0.35), e(s, 8.0, AV[1]), v); if !har { p.bas.hall[0] = 0.; } return Some(Some((x, (f, p), har.then_some(&VAST)))); } (x, (f, p), None) }
            // i båten: skutt, skutt. Fort går det inte
            "3x" => { let [bx, h] = baten(s); let u = kl(0., 1., (s - UR[0]) / (UR[1] - UR[0])); let i_baten = 1. - u; let nej = stund(s, 5.1, 6.4, 0.1); let ser_ = stund(s, 6.3, 7.1, 0.12); let mot_oss = stund(s, 7.5, 8.45, 0.1);
                let fp = min(min(star_fp(-0.3 * (1. - mot_oss) * (1. - nej) * i_baten, [-9., 0.], t), "jatteglad", 1. - e(s, 5.0, 5.1) + e(s, UR[1], UR[1] + 0.12)), "skeptisk", stund(s, 5.0, 8.5, 0.1)); let fp = ser(ser(ser(fp, [0., 0.], nej), [-14., 9.], ser_), [0., 0.], mot_oss); let (f, mut p) = bas(fp, |f, p| R.skaka_huvud(f, p, s - 5.15, 1.1, 2.));
                let (f, mut p2) = arm(arm((f, p.clone()), 0, 54., i_baten), 1, 54., i_baten); p2.bas.lyft = p.bas.lyft - 12. * puls(s, HOPPEN[5].0, HOPPEN[5].0 + 0.3); p = p2; p.golv = vec![(mix(h + 24., 0., u) + 170. * 4. * u * (1. - u)) / ES, 0., u]; p.bas.strack -= HOPPEN.iter().map(|q| 0.05 * puls(s, q.0 - 0.22, q.0 + 0.04) + 0.05 * puls(s, q.0 + 0.47, q.0 + 0.75)).sum::<f64>(); (mix(bx, VID, u), (f, p), None) }
            "3d" => (VID, ser(min(star_fp(0.45, [12., 6.], t), "jatteglad", 1. - e(s, 1.9, 2.2)), [12., 7.], 1.), None),
            "3e" => { let j = m.f.ja_s[2]; let upp = e(s, 0.9, 1.4); let (f, p) = bl(ser(star_fp(0.45, [12., 7.], t), [12., 7.], 1.), m.pa_market(t), upp); (VID, min((f, p), "skeptisk", e(s, j + 0.5, j + 0.8)), None) }
            "3f" => (VID, bas(min(star_fp(0., [0., 0.], t), "skeptisk", 1.), |f, p| R.skaka_huvud(f, p, s - 0.9, 1.7, 2.)), None),
            // skjuter ut den baklänges
            "3g" => { if s < 3.0 { let (x, fart) = vagen(s, &[(0., VID), (0.7, BATX - 395.), (0.95, BATX - 395.), (3.0, BATX + 860.)]); let (f, mut p) = stegar(min(ser(star_fp(0.5, [10., 6.], t), [10., 8.], 1.), "ledsen", 1.), x, fart, 100., 0.); let k = e(s, 0.2, 0.6); p.rack[1] = k; p.mal[1] = [850., 706.]; p.bas.luta += 7. * k; (x, (f, p), None) }
                else if s < 3.3 { return Some(None); } else { let (x, fp) = springer(s - 3.3, UTE_H, HEMMA, 1.5, 0.5, None, t); let (f, mut p) = min(fp, "jatteglad", e(s, 3.9, 4.05)); p.bas.strack += 0.05 * puls(s, 4.7, 5.1); p.bas.lyft -= 22. * bage(s, 4.75, 5.05); (x, (f, p), None) } }
            // ser fläcken, går mot den, backar, springer. Och så hamnar den på F:et
            "4x" => { let (x, fart) = lampans_x(s); let oj = stund(s, 2.9, 4.1, 0.1); let klur = stund(s, 4.1, 5.8, 0.12); let hitta = stund(s, 7.5, 8.4, 0.12); let glad = e(s, 8.4, 8.55); let vr = v + 16. * e(s, 6.3, 7.1);
                let fp = min(min(min(min(star_fp(-0.4 * (1. - hitta), [0., 0.], t), "klurig", klur), "overraskad", oj + hitta), "jatteglad", stund(s, 6.4, 7.5, 0.1)), "jatteglad", glad); let fp = ser(ser(fp, [-13., -9.], 1. - e(s, 7.5, 7.6)), [-13., 1.], hitta); let (f, mut p) = haller(stegar(fp, x, fart, 84., 1.5), 50. + 3. * sv(s, 0.7), 1., vr); fniss(&mut p, s, stund(s, 8.5, 9.4, 0.15)); (x, (f, p), Some(&LAMPA)) }
            // kaptenen spanar, åt vänster och åt höger, nickar stolt, och ser vad den håller i
            "5x" => { let (x, fart) = vagen(s, &[(-0.4, UTE_H), (2.5, HEMMA)]); let ner = e(s, 6.4, 6.95); let sp = lin(s, &[(2.5, 0.), (2.9, -1.), (3.6, -1.), (4.1, 0.8), (4.5, 0.8), (4.8, 0.)]); let fp = min(min(star_fp(0.25 * sp, [0., 0.], t), "mallig", 1. - ner), "overraskad", e(s, 6.7, 6.85)); let (mut f, mut p) = nickar(stegar(ser(ser(fp, [13. * sp, -2.], 1. - ner), [-13., -3.], ner), x, fart, 104., 3.5), s - 4.9, 1.0, 2.); f.glad = [0.; 2]; f.sov = 0.; f.lock = [0.; 2];      // ögat som inte är bakom flaskan är öppet och spanar
                p.bas.luta += 3.5 * sp; p.bas.strack += 0.035 * (1. - ner); let (f, mut p) = haller((f, p), 62. - 12. * ner, 1., mix(90. + 7. * sp, v, ner));
                // korken ligger över vänster öga: armen flyttas dit (rack), och ögat räknas ur posen som i ella.rs
                let b = &p.bas; let lut = f.luta + b.luta + 2. * b.rikt; let (ex, ey) = (404. + 36. * b.rikt - 512., (360. + f.ogon_y - ella::FOTTER) * (f.strack + b.strack) + b.sank); let (si, co) = lut.to_radians().sin_cos(); let vs = p.sak_v + lut; let (vsi, vco) = vs.to_radians().sin_cos();
                p.sak_fri = [512. + b.x + ex * co - ey * si - 118. * vsi, ella::FOTTER + b.lyft + ex * si + ey * co + 118. * vco, vs]; p.rack[0] = 1. - ner; (x, (f, p), Some(&FLASKA_BREV)) }
            "5d" => (HEMMA, haller(ser(min(star_fp(-0.2, [0., 0.], t), "jatteglad", e(s, 0.5, 0.65)), [-12., 0.], 1. - e(s, 1.8, 2.)), 50. + 1.5 * sv(s, 0.9), 1., v), Some(&FLASKA_BREV)),
            // skakar, ser på oss, plopp! Gömmer sig bakom brevet, och ger det till F:et
            "5y" => { let skak = stund(s, 0.3, 1.4, 0.15); let mot = stund(s, 1.5, 2.55, 0.1); let oj = stund(s, POFF, 3.5, 0.06); let glad = e(s, 3.5, 3.6); let fp = min(min(min(star_fp(-0.2 * (1. - mot), [0., 0.], t), "klurig", stund(s, 1.4, POFF, 0.1)), "overraskad", oj), "jatteglad", glad); let fp = ser(ser(ser(fp, [-12., -1.], stund(s, 0., 1.5, 0.05)), [0., 0.], mot), [-9., -13.], oj + stund(s, 6.7, 8.2, 0.12)); let fp = ser(fp, [0., 6.], stund(s, 5.3, 6.6, 0.12));
                let i_handen = !(FLASKAN[0]..FLASKAN[3]).contains(&s); let v5 = v + 10. * sv(s, 3.4) * skak;
                let fp = if i_handen { haller(fp, 50. + 7. * sv(s, 3.4) * skak - 8. * puls(s, POFF, POFF + 0.3) - 5. * puls(s, KORKEN_NER, KORKEN_NER + 0.3), 1., v5) } else if s < 3.42 { arm(fp, 0, 50., 1. - e(s, FLASKAN[0], FLASKAN[1])) } else if s < GREPPET[0][0] { arm(fp, 0, 56., e(s, 3.42, GREPPET[0][0])) } else if s < SLAPPER[1] { arm(fp, 0, 16., 1.) } else if s < 7.7 { arm(fp, 0, 56., 1. - e(s, 7.2, 7.6)) } else { arm(fp, 0, 50., e(s, FLASKAN[2], FLASKAN[3])) };      // 16 grader: gömd bakom kroppen medan klövarna i over() håller brevet
                let (f, mut p) = if s < GREPPET[1][0] { arm(fp, 1, 56., e(s, 3.2, GREPPET[1][0])) } else if s < SLAPPER[1] { arm(fp, 1, 16., 1.) } else { arm(fp, 1, 56., 1. - e(s, 7.2, 7.6)) };
                let bojer = puls(s, FLASKAN[0], 3.7) + puls(s, 7.5, FLASKAN[3]); p.bas.strack -= 0.05 * puls(s, POFF, POFF + 0.35) - 0.03 * puls(s, 5.0, 5.5) + 0.06 * bojer; p.bas.luta += 1.5 * sv(s, 3.4) * skak + 1.2 * sv(s, 0.55) * stund(s, 3.7, 6.5, 0.3) - 5. * bojer; fniss(&mut p, s, stund(s, 5.6, 6.5, 0.15) + stund(s, 8.7, 9.6, 0.15));
                (HEMMA, (f, p), i_handen.then_some(if s < POFF { &FLASKA_BREV } else if s < KORKEN_NER { &FLASKA_UK } else { &FLASKA })) }
            // doppar en klöv: kallt! Och ser ut över vattnet
            "g2" => { let (x, fart) = vagen(s, &[(0., AX), (0.55, AX + 115.), (1.25, AX + 115.), (2.1, AX)]); let dopp = stund(s, 0.5, 1.3, 0.25); let kallt = stund(s, 1.0, 1.7, 0.08); let ledsen = e(s, 4.2, 4.35); let fp = min(min(min(star_fp(0.45, [12., 6.], t), "overraskad", kallt), "klurig", stund(s, 1.7, 4.2, 0.12)), "ledsen", ledsen); let (f, mut p) = stegar(ser(ser(fp, [11., 11.], dopp.max(kallt)), [0., 9.], ledsen), x - AX, fart, 58., 0.); p.bas.ben[1] += 34. * dopp; p.bas.luta -= 5. * dopp; p.bas.strack += 0.05 * puls(s, 1.1, 1.6); p.bas.lyft -= 26. * bage(s, 1.12, 1.45); (x, (f, p), None) }
            "g5" => { let k = stund(s, 0.1, UPP[3], 0.25); let ryck = puls(s, UPP[3] + SVAV - 0.03, UPP[3] + SVAV + 0.4); let bak = stund(s, UPP[4] - 0.1, 7.6, 0.2); let fp = min(star_fp(0.3 * k, [0., 0.], t), "jatteglad", 1.); let fp = ser(ser(fp, [lin(s, &[(0.4, -12.), (1.1, 12.), (1.8, -12.), (2.6, 12.), (3.2, -12.), (4.0, 10.)]), -5.], k), [lin(s, &[(6.1, -12.), (6.9, 13.)]), -9.], bak);
                let (f, mut p) = arm(fp, 1, SPO_H, e(s, UPP[2] + 0.3, UPP[2] + SVAV)); p.bas.strack -= 0.05 * ryck; p.bas.lyft -= 40. * bage(s, UPP[3] + SVAV + 0.05, UPP[3] + SVAV + 0.4); (AX, (f, p), None) }
            // ute på sjön, med klövarna över kanten
            "g6" | "g7" | "h2" => { let [gy, gv] = self.gung(t); let (f, p) = satta_sig(&param("glad"), &p0(), 9., 1., false); let mut fp = (blinka(f, t), p); let mut vinkar = 0.;
                match id { "g6" => { let oj = stund(s, 2.7, 4.7, 0.1); fp = min(min(fp, "overraskad", oj), "jatteglad", e(s, 4.7, 4.85)); fp = ser(fp, [13., 5.], e(s, 0.1, 0.3)); fp.1.bas.luta += 4. * [2.6, 3.2, 3.8, 4.5].iter().map(|&a| puls(s, a, a + 0.5)).sum::<f64>(); fp.1.bas.rikt += 0.3; }
                    "g7" => { let oj = stund(s, FANGST[0] + 0.1, 3.2, 0.1); let par = stund(s, 3.4, 4.9, 0.12); let mot_f = stund(s, 4.9, 5.7, 0.12); fp = min(min(fp, "overraskad", oj), "jatteglad", 1. - oj); fp = ser(ser(ser(fp, [13., 2.], 1. - e(s, 3.2, 3.3)), [13., 10.], par), [-13., -10.], mot_f); fp.1.bas.rikt += 0.3 * (1. - e(s, 4.8, 5.)) - 0.3 * mot_f; fp.1.bas.luta -= 5. * stund(s, 0., FANGST[2], 0.3); fniss(&mut fp.1, s, stund(s, 6., 7.4, 0.2)); }
                    _ => { fp = min(fp, "jatteglad", 1.); vinkar = stund(s, 0.5, 5.9, 0.4); } }
                if vinkar > 0. { fp = bas(fp, |f, p| R.vinka(f, p, s - 0.5, vinkar, 0)); } let (f, mut p) = arm(fp, 1, SPO_H, 1.); p.golv = vec![(MARK - SITT_Y - gy) / ES, (MARK - SITT_Y - gy) / ES, 0.5]; p.bas.luta += gv; (B0 + FL[0], (f, p), None) }
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
    /// stöveln med flottören i, från det att väskan drar i väg med den: (sulans mitt, är den fast i linan)
    fn foljer(&self, m: &M, t: f64) -> ([f64; 2], bool) { let (sl, s) = m.slag_vid(t); let hopp = |a: f64, d: f64, n: f64, x0: f64, x1: f64, y0: f64, y1: f64| { let u = kl(0., 1., (s - a) / d); [mix(x0, x1, u), mix(y0, y1, u) - 46. * (n * PI * u).sin().abs()] };
        match sl.id { "f3" => { let u = kl(0., 1., (s - FOLJER[0]) / FOLJER[1]); ([mix(STOVEL[0], 1990., u.powf(1.5)), STOVEL[1] + 20. * u - 46. * (6. * PI * u).sin().abs()], s >= FOLJER[0] - 0.05) }, "g1" => (hopp(3.5, 1.3, 3., -520., STOVEL_UTE[0], 960., STOVEL_UTE[1]), true), _ => (STOVEL_UTE, true) } }
    /// linan ur skarven: hänger fritt, eller sitter i stöveln
    fn slapet<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { let (sl, s) = m.slag_vid(t); let k = match sl.id { "f2" => e(s, 1.45, 1.75), "f3" | "g1" | "g2" | "g3" | "g4" => 1., "g5" => f64::from(s < UPP[2]), _ => 0. }; if k <= 0. { return Svgr::empty(); }
        let a = [self.vaskan_x(m, t) - LINA, SKARV_Y + 3.]; let ([bx, by], fast) = if m.ute(t) || sl.id == "f3" { self.foljer(m, t) } else { ([0.; 2], false) };
        if fast { let q = skaft([bx, by], STOVEL[2]); let slak = if sl.id == "f3" { 90. * (1. - e(s, FOLJER[0] - 0.05, FOLJER[0] + 0.15)) } else { 60. }; svgr!(<g>{linan(a, [q[0], q[1] - 8.], slak)}{flottor(ctx, [q[0], q[1] - 30.], 58., 8.)}</g>) }
        else { let v = 7. * sv(t, 0.8) + 13. * guppar(s - 1.6) * f64::from(sl.id == "f2") + 18. * stund(s, 0.9, 9., 0.5) * f64::from(sl.id == "f3"); let l = 74. * k; let b = [a[0] - l * v.to_radians().sin(), a[1] + l * v.to_radians().cos()]; svgr!(<g>{linan(a, b, 0.)}{flottor(ctx, b, 58. * k.max(0.05), v)}</g>) } }
}
const LINA: f64 = 262.;                   // från väskans mitt till linan

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-till-sjon", "04-kritan-ritar-en-bokstav", "05-bokstaven-eff", "06-bara-saker-pa-eff-far-folja", "07-vad-letar-algen-efter", "08-oj-det-nappar", "09-ar-det-en-fisk", "10-nej-en-stovel", "11-ett-fiskespo", "12-borjar-fiskespo-pa-eff", "13-ja-fiskespo-borjar-pa-eff", "14-fiskespoet-ligger-i-vaskan", "15-vad-hamtar-algen-nu", "16-hoppsan-algen-studsar", "17-en-flytvast", "18-borjar-flytvast-pa-eff", "19-ja-flytvast-borjar-ocksa-pa", "20-flytvasten-ligger-i-vaskan", "21-vad-ar-det-som-dunkar", "22-gar-det-fort-algen", "23-en-bat", "24-borjar-bat-pa-eff", "25-nej-bat-borjar-pa-be", "26-baten-far-stanna-hemma", "27-vad-fattas-har", "28-var-kommer-ljuset-ifran", "29-namen-ljuset-flyttar-pa-sig", "30-en-ficklampa", "31-ficklampa-borjar-pa-eff", "32-ficklampan-ligger-i-vaskan", "33-och-vad-fattas-har", "34-ar-det-en-kikare", "35-det-ar-ju-en-flaska", "36-ett-brev-till-eff", "37-flaska-borjar-pa-eff", "38-flaskan-ligger-i-vaskan", "39-vad-ligger-i-vaskan", "40-fiskespo", "41-flytvast", "42-ficklampa", "43-flaska", "45-alla-borjar-pa-eff", "46-nu-gar-algen-till-sjon", "47-titta-stoveln-foljer-med", "48-framme", "49-hur-ska-algen-komma-ut-pa", "50-baten-ar-ju-hemma", "51-kritan-ritar-nagot-pa-eff", "52-hmm", "53-vad-blir-det", "54-en-flotte", "55-flotte-borjar-pa-eff", "56-tack-kritan", "42-ficklampa", "43-flaska", "40-fiskespo", "57-och-en-flytvast", "08-oj-det-nappar", "58-dar-ar-den-andra-stoveln", "59-nu-har-algen-tva", "60-bokstaven-eff", "40-fiskespo", "41-flytvast", "42-ficklampa", "43-flaska", "44-flotte", "45-alla-borjar-pa-eff", "61-hej-da-algen", "62-hej-da-eff"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("2i", 0.5, "alg-hihi/alg-hihi-3", 1.76), ("3a", 0.3, "alg-hmm/alg-hmm-3", 1.04), ("3g", 3.1, "alg-hmpf/alg-hmpf-3", 0.75), ("4i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("f2", 2.2, "alg-suck/alg-suck-2", 1.06)];

impl Bokstav for F {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-f", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> { match id { "3d" => Some([1380., 605., 1.3]), "5q" => Some([1350., 770., 2.3]), "1f" | "2f" => Some([1130., 490., 1.4]), "3f" => Some([VID, 480., 1.8]), "g6" | "g7" | "h2" => Some([B0 + 960., 560., 0.9]), _ => None } }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { let (sl, s) = m.slag_vid(t); match sl.id { "f3" => if s < 0.8 { VX } else { fard(s - 0.8, VX, 2700., 4.8, 0.4, 0.) }, "g6" | "g7" | "h2" => B0 - 3000., _ => m.vaskan_x(t) } }
    fn lock(&self, m: &M, t: f64) -> f64 { let g = t - m.t0("g5"); if g > -1e-4 { e(g, 0.05, 0.45) } else if m.ute(t) { 0. } else { m.lock(t) } }
    fn small(&self, m: &M) -> Vec<f64> { STUDS.iter().map(|a| m.t0("2x") + a).collect() }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { vec![(m.t0("4x") + 7.2, 1, false), (m.t0("5y") + TILL_F[1] + 0.05, 1, false)] }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        match id {
            "1b" => Min { blick: Some(0.8), ..Min::default() },
            "1x" => Min { blick: Some(0.8), hopp: 18. * NAPP.iter().map(|&a| puls(s, a, a + 0.35)).sum::<f64>(), ..Min::default() },
            "2b" => Min { blick: Some(-0.8), ..Min::default() },
            "3b" => Min { blick: Some(0.9), hopp: 14. * [0.3, 1.1, 1.9].iter().map(|&a| puls(s, a, a + 0.3)).sum::<f64>(), ..Min::default() },
            "4b" | "4x" => { let blick = flacken(m, t).map(|q| ((q[0] - 195.) / 1200.).min(1.)); let pa = if id == "4x" { stund(s, 7.0, KLICK, 0.2) } else { 0. }; Min { blick: blick.map(|b| b * (1. - pa)), hopp: 26. * pa, vick: 5. * sv(s, 1.4) * pa, kisar: 0.5 * pa, ..Min::default() } }
            "5y" => { let k = stund(s, TILL_F[1], 9.5, 0.12); Min { blick: Some(if s < 3.4 { 0.8 } else { 0.7 * (1. - k) }), hopp: 24. * k * sv(s, 1.8).abs(), vick: 8. * sv(s, 1.8) * k, ..Min::default() } }
            "f3" => Min { blick: Some(if s < FOLJER[0] { 0.4 } else { 0.9 }), ..Min::default() },
            "g6" | "g7" => Min { blick: Some(0.8 * (1. - stund(if id == "g7" { s } else { 0. }, 4.9, 5.7, 0.1))), ..Min::default() },
            _ => Min::default(),
        }
    }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] { let k = (PI * u).sin(); match i { 1 => [0., -20. * k, -150. * u], 2 => [0., -90. * k, 16. * (5. * PI * u).sin() * k], 4 => [0., -20. * k, 200. * u], _ => [24. * (3. * PI * u).sin() * k, -30. * k, 20. * (4. * PI * u).sin() * k] } }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] { if s <= 0. { return [0.; 3]; } let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid)); match i { 1 => [0., 6. * ut(1.6, 1.2), 5. * ut(1.6, 1.2)], 2 => [0., -14. * ut(2.2, 1.3).abs(), 4. * ut(2.2, 1.3)], 4 => [0., 0., 3. * ut(2.4, 0.6)], _ => [0., 0., 9. * ut(1.5, 1.6)] } }

    /// mössans band släpar efter, och flytvästen på kroppen
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); let g = self.banden(m, t); let g2 = self.banden(m, t - 0.05); let vast = if self.iklad(sl.id, s) { vasten(ctx, self.tryck(sl.id, s)) } else { Svgr::empty() };
        let band = |x: f64, y: f64, v: f64| ctx.get_image("band.png").map(|im| svgr!(<g transform={format!("translate({x} {y}) rotate({:.2}) translate(-28 -9)", -v)}><image href={im.href()} width="58.5" height="190" /></g>)).unwrap_or_else(Svgr::empty);
        let klovar: Vec<Svgr<'a>> = if matches!(sl.id, "g6" | "g7" | "h2") { [("ella-leg-l.png", 434., -52., 6.), ("ella-leg-r.png", 604., 52., -6.)].into_iter().filter_map(|(n, px, dx, v)| ctx.get_image(n).map(|im| svgr!(<g transform={format!("translate({} 852) rotate({:.2}) translate({} -806)", px + dx, v + 5. * sv(t, 0.45), -px)}><image href={im.href()} width="1024" height="1024" /></g>))).collect() } else { vec![] };      // klövarna hänger över flottens kant, under västen
        svgr!(<g>{klovar}{vast}{band(662., 276., 24. + g2)}{band(654., 278., 10. + 0.8 * g.max(-6.))}{plagg}</g>)
    }
    fn pa_vaggen<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let Some([x, y]) = flacken(m, t) else { return Svgr::empty() }; let (sl, s) = m.slag_vid(t); let op = if sl.id == "4b" { e(s, 0.5, 0.56) } else { 1. };
        svgr!(<g opacity={0.88 * op}><radialGradient id="flack"><stop offset="0%" stop-color="#FFFBE0" /><stop offset="80%" stop-color="#FFF3AE" /><stop offset="100%" stop-color="#FFEE96" stop-opacity="0" /></radialGradient><circle cx={x} cy={y} r="176" fill="url(#flack)" /></g>)
    }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { storre(m, ctx, t, "flotte.png", [898., 426.], 190., 112.) }
    /// brevet: ur flaskan, framför älgen och upp till F:et, som det glider in bakom
    fn over<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); if sl.id != "5y" { return Svgr::empty(); } let Some(([x, y], b, ut, v)) = brevet(m, s) else { return Svgr::empty() };
        let w = mix(62., 330., ut); let h = 400.; let k = b / 330. * mix(0.45, 1., e(s, POFF, 3.4)); let rulle = |x: f64| svgr!(<g><rect x={x - 17.} y={-h / 2. - 9.} width="34" height={h + 18.} rx="16" fill="#EBD3A0" stroke="#C39A5B" stroke-width="5" /><path d={format!("M{x} {} V{}", -h / 2. + 14., h / 2. - 14.)} stroke="#D8BB82" stroke-width="5" stroke-linecap="round" /></g>);
        let bok = ctx.get_image("bokstav.png").map(|im| svgr!(<image href={im.href()} x="-128" y="-128" width="256" height="256" opacity={e(ut, 0.6, 1.)} />));
        svgr!(<g><g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({k:.4})")}><rect x={-w / 2. - 9.} y={-h / 2. - 18.} width={w + 18.} height={h + 36.} rx="22" fill="#FFFFFF" /><rect x={-w / 2.} y={-h / 2.} width={w} height={h} fill="#FBEFCF" stroke="#C39A5B" stroke-width="5" />{bok}{rulle(-w / 2. + 9.)}{rulle(w / 2. - 9.)}</g>{(0..2).map(|i| brevhand(ctx, i, s, [x, y], v, k)).collect::<Vec<_>>()}</g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); let [sx, sy, sb] = STOVEL;
        if t >= m.t0("1d") - 1e-4 && id != "f3" { l.bak.push(m.skugga(sx, sy - 2., sb * 0.5, 9., 0.14)); l.bak.push(stovel(ctx, 1, [sx, sy], sb, 0., 1.)); }
        match id {
            "1x" => { let x = m.algen(t).map_or(HEMMA, |q| q.0);
                if s < BYTER[0] { let (h, v, boj) = self.fisket(s, x); let (sp, tip) = spoet(ctx, h, 0.4, v, boj); let mal = self.fangad(s); let fast = 1. - e(s, NER_IGEN[1], NER_IGEN[1] + 0.15);
                    let ut = mal.map_or([2200., 700.], |([a, b], g)| { let q = skaft([a, b], sb); [q[0] + 0.3 * g, q[1] + 4.] }); let b = if fast > 0. { ut } else { [tip[0] + 4. * sv(s, 1.), tip[1] + 70.] }; let slak = 70. * (1. - e(s, NAPP[0], NAPP[0] + 0.2)) + 60. * (1. - e(s, LYFTS[0], LYFTS[0] + 0.2)) * e(s, 5.3, 5.8) * 0.3;
                    l.mellan.push(linan(tip, b, slak)); if fast <= 0. { l.mellan.push(flottor(ctx, b, 58., 0.)); } l.mellan.push(sp);
                } else if s < BYTER[1] { let u = e(s, BYTER[0], BYTER[1]); let tg = &m.f.ting[0]; let k = 0.44 * ES; let [px, py] = kurva([x + HAND_H[0] + 60., MARK + HAND_H[1] - 90.], tg.hand, u, 250.); l.fram.push(sakbild(ctx, tg, px, py, k * tg.wh[0], mix(70., tg.v, u), [1., 1.])); }
                if let Some(([a, b], g)) = self.fangad(s) { l.bak.push(m.skugga(a, sy - 2., sb * 0.5, 9., 0.14)); l.bak.push(stovel(ctx, 1, [a, b], sb, g, 1. - 0.1 * puls(s, NER_IGEN[1] - 0.02, NER_IGEN[1] + 0.3)));
                    if (KOMMER[0]..KOMMER[1] + 0.2).contains(&s) { for i in 0..4 { let u = ((s - KOMMER[0]) / 0.42 + 0.25 * i as f64).fract(); l.bak.push(stank([a + 30., sy], u, 34.)); } }
                    // vattnet rinner ur, ner på golvet
                    let q = skaft([a, b], sb); let mun = [q[0] + 38., q[1] + 24.]; let r = stund(s, 7.4, 8.4, 0.12); let pol = e(s, 7.6, 8.2) * (1. - e(s, 9.4, 10.2)); if pol > 0. { l.bak.push(svgr!(<ellipse cx={mun[0] + 34.} cy={sy + 8.} rx={92. * pol} ry={17. * pol} fill="#7CC9E4" stroke="#FFFFFF" stroke-width="5" opacity="0.9" />)); }
                    if r > 0. { let ner = mix(mun[1], sy + 4., e(s, 7.4, 7.65)); let ut_ = mix(mun[1], sy + 4., e(s, 8.25, 8.45)); l.fram.push(svgr!(<g><path d={format!("M{:.1} {ut_:.1} Q{:.1} {:.1} {:.1} {ner:.1}", mun[0], mun[0] + 34., mun[1] + 10., mun[0] + 34.)} fill="none" stroke="#FFFFFF" stroke-width={26. * r} stroke-linecap="round" /><path d={format!("M{:.1} {ut_:.1} Q{:.1} {:.1} {:.1} {ner:.1}", mun[0], mun[0] + 34., mun[1] + 10., mun[0] + 34.)} fill="none" stroke="#7CC9E4" stroke-width={17. * r} stroke-linecap="round" /></g>)); l.fram.push(stank([mun[0] + 34., sy], ((s - 7.6) / 0.35).fract(), 40.)); } } }
            "2x" if (AV[0]..AV[1]).contains(&s) => { let u = e(s, AV[0], AV[1]); let tg = &m.f.ting[1]; let [x, y] = kurva([HEMMA, MARK + (655. - ella::FOTTER) * ES], tg.hand, u, -110.); l.fram.push(sakbild(ctx, tg, x, y, mix(596. * ES, 0.36 * ES * 749., u), tg.v * u, [1. + 0.1 * puls(u, 0., 0.5), mix(0.667, 1., u)])); }
            "3x" => { let [bx, h] = baten(s); let ute = s >= (UR[0] + UR[1]) / 2.; self.rita_bat(m, ctx, &mut l, bx, h, !ute, s < UR[0] + 0.06); }
            "3d" | "3e" | "3f" => self.rita_bat(m, ctx, &mut l, BATX, 0., false, false),
            "3g" if s < 3.2 => { let bx = m.algen(t).map_or(BATX + 900., |q| (q.0 + 395.).max(BATX)); self.rita_bat(m, ctx, &mut l, bx, 0., false, false); }
            "4x" if s < KLICK => { if let (Some([fx_, fy]), Some((x, _, _))) = (flacken(m, t), m.algen(t)) { let h = m.f.ting[3].hand; let a = [h[0] + x - HEMMA - 80., h[1] - 14. - 26. * e(s, 6.3, 7.1)]; let (dx, dy) = (fx_ - a[0], fy - a[1]); let d = dx.hypot(dy).max(1.); let (nx, ny) = (-dy / d, dx / d);
                l.mellan.push(svgr!(<g><linearGradient id="kagla" gradientUnits="userSpaceOnUse" x1={a[0]} y1={a[1]} x2={fx_} y2={fy}><stop offset="0%" stop-color="#FFE97A" stop-opacity="0.75" /><stop offset="100%" stop-color="#FFF2A8" stop-opacity="0.25" /></linearGradient><path d={format!("M{:.1} {:.1} L{:.1} {:.1} L{:.1} {:.1} L{:.1} {:.1} Z", a[0] + nx * 42., a[1] + ny * 42., fx_ + nx * 140., fy + ny * 140., fx_ - nx * 140., fy - ny * 140., a[0] - nx * 42., a[1] - ny * 42.)} fill="url(#kagla)" /></g>)); } }
            "5y" => { let h = FLASKAN_UPPE;
                if (FLASKAN[0]..FLASKAN[3]).contains(&s) { let ner = e(s, FLASKAN[0], FLASKAN[1]) * (1. - e(s, FLASKAN[2], FLASKAN[3])); let [x, y] = [mix(h[0], FLASKAN_NERE[0], ner), mix(h[1], FLASKAN_NERE[1], ner)]; let b = 0.42 * ES * 510.; l.fram.push(m.skugga(x, FLASKAN_NERE[1] + 122., b * 0.42, 9., 0.14 * ner)); l.fram.push(bild(ctx, "flaska-utan-kork.png", [510., 700.], x, y, b, m.f.ting[4].v * (1. - ner), [1., 1.], 1.)); }
                let topp = [h[0] - 7., h[1] - 104.]; let upp = (s - POFF) / 0.5; let y = if (0. ..1.).contains(&upp) { Some(topp[1] - 700. * upp) } else if (KORKEN_NER - 0.45..KORKEN_NER).contains(&s) { let u = (s - KORKEN_NER + 0.45) / 0.45; Some(topp[1] - 700. * (1. - u * u)) } else { None };
                if let Some(y) = y { l.fram.push(ctx.get_image("kork.png").map(|im| svgr!(<g transform={format!("translate({:.2} {y:.2}) rotate({:.1}) scale({}) translate(-99 -105)", topp[0], 500. * (topp[1] - y) / 700., 0.42 * ES)}><image href={im.href()} width="199" height="210" /></g>)).unwrap_or_else(Svgr::empty)); } }
            "f2" => l.mellan.push(self.slapet(m, ctx, t)),
            "f3" => { let (b, _) = self.foljer(m, t); l.bak.push(m.skugga(b[0], sy - 2., sb * 0.5, 9., 0.14)); l.bak.push(stovel(ctx, 1, b, sb, 0., 1.)); l.mellan.push(self.slapet(m, ctx, t)); }
            _ => {}
        }
        l
    }

    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { let borta = t >= m.t0("g6") - 1e-4; sjon(ctx, t, if borta { B0 } else { 0. }, !borta) }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        if t < m.t0("g6") - 1e-4 {
            let g5 = t - m.t0("g5"); if id == "g2" { l.fram.push(stank([AX + 230., MARK + 6.], (s - 0.8) / 0.5, 60.)); l.fram.push(ringar([AX + 230., MARK + 4.], 56., s, stund(s, 0.75, 3., 0.3))); }
            l.mellan.push(self.slapet(m, ctx, t)); let hopp = (g5 - UPP[4]) / 0.95; let (b, _) = self.foljer(m, t);
            if id == "g1" || g5 < UPP[4] { l.fram.push(m.skugga(b[0], b[1].max(960.) - 2., 60., 9., 0.14)); l.fram.push(stovel(ctx, 1, b, STOVEL[2], 0., 1.)); }
            else { let q = kurva(STOVEL_UTE, [KX + 235., 852.], kl(0., 1., hopp), 760.); l.mellan.push(stovel(ctx, 1, q, STOVEL[2], 360. * kl(0., 1., hopp), 1. - 0.12 * puls(hopp, 0.98, 1.3))); }
            for (j, (i, [px, fot, b], hojd)) in [(3usize, [KX - 215., 838., 165.], 520.), (4, [KX - 20., 800., 100.], 560.)].into_iter().enumerate() { let a = g5 - UPP[j]; if a <= 0. { continue; } let u = kl(0., 1., a / SVAV); let tg = &m.f.ting[i]; let h = b * tg.wh[1] / tg.wh[0]; let d = puls(a, SVAV, SVAV + 0.35); let [x, y] = kurva([130., MARK - 110.], [px, fot - h / 2.], u, hojd); let sk = mix(0.7, 1., u);
                let q = sakbild(ctx, tg, x, y + 0.05 * h * d, b, [-360. * u, 24. * (3. * PI * u).sin() * (1. - u)][j], [sk * (1. + 0.08 * d), sk * (1. - 0.1 * d)]); if u < 0.18 { l.i_vaskan.push(q); } else { l.mellan.push(q); } }      // bakom älgen: ansiktet syns
            // spöet till handen
            let a = g5 - UPP[2]; let hand = [AX + HAND_H[0], MARK + HAND_H[1]]; if a > 0. { let u = kl(0., 1., a / SVAV); let q = kurva([130., MARK - 60.], hand, u, 420.); let lyft = m.algen(t).map_or(0., |k| k.1.1.bas.lyft * ES); let (sp, tip) = spoet(ctx, [q[0], q[1] + if u >= 1. { lyft } else { 0. }], 0.42, 40. - 360. * (1. - u), 4.); let f = [tip[0] + 6. * sv(t, 0.8), tip[1] + 84.]; let k: Vec<Svgr<'a>> = vec![linan(tip, f, 0.), flottor(ctx, f, 62., 4. * sv(t, 0.8)), sp]; if u < 0.12 { l.i_vaskan.extend(k); } else if u < 1. { l.fram.extend(k); } else { l.mellan.extend(k); } }
            // och västen på
            let a = g5 - UPP[3]; if a > 0. && a < SVAV { let u = a / SVAV; let tg = &m.f.ting[1]; let [x, y] = kurva([130., MARK - 110.], [AX, MARK + (655. - ella::FOTTER) * ES], u, 150.); let b = mix(230., 596. * ES, e(u, 0.2, 1.)); let q = sakbild(ctx, tg, x, y, b, -12. * (PI * u).sin(), [1., mix(1., 0.667, e(u, 0.5, 1.))]); if u < 0.18 { l.i_vaskan.push(q); } else { l.fram.push(q); } }
            l.fram.extend(tuvor(ctx, t)); return l;
        }
        // ute på sjön: flotten och allt på den gungar tillsammans
        let [gy, gv] = self.gung(t); let [fx0, ff, fb] = FL; let fh = fb * 426. / 898.; let mut d: Vec<Svgr<'a>> = vec![star_bild(ctx, "flotte.png", [898., 426.], fx0, ff, fb)];
        for (i, [x, y, b]) in [(4usize, PA_FLOTTEN[1]), (3, PA_FLOTTEN[0])] { let tg = &m.f.ting[i]; d.push(m.skugga(x, y - 3., b * 0.45, 7., 0.2)); d.push(sakbild(ctx, tg, x, y - b * tg.wh[1] / tg.wh[0] / 2., b, 0., [1., 1.])); }
        let [x, y, b] = PA_FLOTTEN[2]; d.push(m.skugga(x, y - 2., b * 0.5, 8., 0.2)); d.push(stovel(ctx, 1, [x, y], b, 0., 1.));
        let hemma = id == "h2" || (id == "g7" && s >= FANGST[2]); let [x, y, b] = PA_FLOTTEN[3]; if hemma { let k = if id == "g7" { puls(s, FANGST[2], FANGST[2] + 0.35) } else { 0. }; d.push(m.skugga(x, y - 2., b * 0.5, 8., 0.2)); d.push(stovel(ctx, 2, [x, y], b, 0., 1. - 0.12 * k)); }
        l.bak.push(svgr!(<g><ellipse cx={B0 + fx0} cy={ff - 18.} rx={fb * 0.53} ry="46" fill="#3F96B8" opacity="0.35" />{ringar([B0 + fx0, ff - 14.], fb * 0.62, 0.5 * t, 0.6)}</g>));
        l.bak.push(svgr!(<g transform={format!("translate({B0} {gy:.2}) rotate({gv:.3} {fx0} {})", ff - fh / 2.)}>{d}</g>));
        // spöet i handen, linan och flottören, och det som nappar
        let hand = handen(m, t); let (v, boj) = self.ute_spo(t, id, s); let (sp, tip) = spoet(ctx, hand, 0.42, v, boj); let ryck = if id == "g6" { [2.6, 3.2, 3.8, 4.5].iter().map(|&a| puls(s, a, a + 0.5)).sum::<f64>() } else { 0. };
        let vatten = [B0 + FLOT[0], FLOT[1]]; let under = if id == "g6" { 40. * ryck } else { 0. };
        if id == "g7" && s < FANGST[2] { let a = e(s, FANGST[0], FANGST[1]); let n = e(s, FANGST[1], FANGST[2]); let mal = [B0 + PA_FLOTTEN[3][0], PA_FLOTTEN[3][1]]; let uppe = [tip[0] + 20., tip[1] + 250.]; let q = if s < FANGST[1] { [mix(vatten[0], uppe[0], a), mix(FLOT[1] + 150., uppe[1], a)] } else { kurva(uppe, mal, n, 20.) }; let b = PA_FLOTTEN[3][2]; let k = skaft(q, b);
            l.mellan.push(linan(tip, [k[0], k[1] + 4.], 0.)); let id_ = "ytan"; let url = "url(#ytan)"; l.mellan.push(svgr!(<g><clipPath id={id_}><rect x={B0 - 200.} y="-400" width="3000" height={if a < 0.55 { FLOT[1] + 410. } else { 2000. }} /></clipPath><g clip-path={url}>{stovel(ctx, 2, q, b, 10. * sv(s, 1.1) * (1. - n), 1.)}</g></g>));
            l.mellan.push(stank([vatten[0], FLOT[1] + 6.], (s - FANGST[0]) / 0.6, 110.)); l.mellan.push(ringar([vatten[0], FLOT[1] + 8.], 130., s, 1. - e(s, 2.0, 2.6))); if a > 0.6 { for i in 0..3 { let u = ((s - 1.5) / 0.5 + 0.33 * i as f64).fract(); l.mellan.push(svgr!(<ellipse cx={q[0] - 20. + 20. * i as f64} cy={q[1] + 260. * u * u} rx="7" ry="10" fill="#7CC9E4" stroke="#FFFFFF" stroke-width="3" opacity={1. - e(u, 0.8, 1.)} />)); } } l.mellan.push(sp); }
        else { let i_vattnet = id == "g6"; let f = if i_vattnet { [vatten[0], vatten[1] - 40. + 5. * sv(t, 0.5) + under] } else { [tip[0] + 6. * sv(t, 0.7), tip[1] + 90.] }; let b = 74.; l.mellan.push(linan(tip, f, if i_vattnet { 60. * (1. - ryck.min(1.)) } else { 0. }));
            let kl_ = "vattenytan"; let url = "url(#vattenytan)"; if i_vattnet { l.mellan.push(svgr!(<g><clipPath id={kl_}><rect x={f[0] - 200.} y="0" width="400" height={FLOT[1] + 18.} /></clipPath><g clip-path={url}>{flottor(ctx, f, b, 5. * sv(t, 0.4))}</g></g>)); l.mellan.push(ringar([f[0], FLOT[1] + 18.], 80. + 40. * ryck, t, 0.9)); l.mellan.push(stank([f[0], FLOT[1] + 10.], if ryck > 0. { ([2.6, 3.2, 3.8, 4.5].iter().map(|a| s - a).filter(|u| *u > 0.).fold(9., f64::min)) / 0.5 } else { 2. }, 50.)); } else { l.mellan.push(flottor(ctx, f, b, 4. * sv(t, 0.7))); } l.mellan.push(sp); }
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let bit = |fil: &str, t: f64, vol: f64, langd: f64, fade: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol, "langd": langd, "fadeIn": 0.08, "fade": fade });
        let mut l: Vec<Value> = (0..5).map(|i| fx(&format!("tass-{}", 1 + i % 2), at("a1", 0.5 + 0.5 * i as f64), 0.4)).collect();
        // spöet och stöveln
        l.extend([fx("plask-2", at("1b", 0.15), 0.6), fx("plask-3", at("1b", 1.6), 0.4)]); for a in NAPP { l.push(fx("svansvift-1", at("1x", a), 0.45)); }
        l.extend((0..11).map(|i| fx("tick-1", at("1x", 3.5 + 0.28 * i as f64), 0.3))); l.extend([fx("plask-2", at("1x", KOMMER[0] + 0.1), 0.5), fx("plask-3", at("1x", KOMMER[0] + 0.7), 0.4), fx("svansvift-2", at("1x", LYFTS[0]), 0.4), bit("porl/porl-1", at("1x", 7.35), 1.0, 1.3, 0.3), fx("plask-1", at("1x", 7.65), 0.6), fx("landa-mjuk-2", at("1x", NER_IGEN[1]), 0.7), fx("swoosh-1", at("1x", BYTER[0]), 0.4), fx("plupp-1", at("1h", 0.72), 0.6)]);
        // västen: tre spännen, boing, boing
        l.extend([0.25, 0.8, 1.35].map(|a| fx("lampa-klick-1", at("2b", a), 0.6))); l.extend([fx("boing-1", at("2x", STUDS[0]), 0.4), fx("boing-3", at("2x", STUDS[1]), 0.5), fx("landa-mjuk-1", at("2x", STUDS[0] + 0.34), 0.5), fx("landa-mjuk-2", at("2x", STUDS[1] + 0.42), 0.6), fx("landa-mjuk-3", at("2x", STUDS[1] + 0.74), 0.4), fx("fniss-5", at("2x", 6.6), 0.5), fx("swoosh-2", at("2x", AV[0]), 0.35), fx("boing-2", at("2h", 0.72), 0.3)]);
        // båten: dunk … dunk … dunk
        l.extend([0.3, 1.1, 1.9].map(|a| fx("dunk-1", at("3b", a), 0.5))); l.extend(HOPPEN[..6].iter().map(|h| fx(if h.0 > 6. { "landa-mjuk-1" } else { "dunk-2" }, at("3x", h.0 + 0.5).max(at("3x", 0.)), 0.5))); l.extend([fx("hopp-mjuk-1", at("3x", UR[0]), 0.6), fx("landa-mjuk-4", at("3x", UR[1]), 0.6), bit("is-glid/is-glid-1", at("3g", 1.0), 0.35, 1.9, 0.5)]);
        // ficklampan och flaskan
        l.extend([fx("lampa-klick-1", at("4b", 0.48), 0.8), fx("fniss-7", at("4x", 8.5), 0.5), fx("lampa-klick-2", at("4x", KLICK - 0.02), 0.8), fx("lampa-klick-3", at("4h", 0.75), 0.6)]);
        l.extend((0..4).map(|i| fx("fro-prassel-1", at("5y", 0.3 + 0.28 * i as f64), 0.35))); l.extend([fx("plopp-1", at("5y", POFF - 0.02), 0.9), bit("papperstuta-rulle/papperstuta-rulle-1", at("5y", 2.95), 0.5, 0.8, 0.2), fx("landa-mjuk-1", at("5y", FLASKAN[1]), 0.4), fx("fniss-6", at("5y", 5.6), 0.5), fx("swoosh-1", at("5y", TILL_F[0]), 0.35), fx("plopp-1", at("5y", KORKEN_NER - 0.03), 0.7), fx("fniss-8", at("5y", 8.7), 0.45), fx("klunk-1", at("5h", 0.75), 0.35)]);
        // stöveln följer med
        l.extend([fx("plupp-1", at("f2", 1.6), 0.4), fx("svansvift-2", at("f3", FOLJER[0]), 0.4)]); l.extend((1..6).map(|i| fx("landa-mjuk-2", at("f3", FOLJER[0] + FOLJER[1] / 6. * i as f64), 0.6))); l.extend((1..4).map(|i| fx("landa-mjuk-1", at("g1", 3.5 + 0.433 * i as f64), 0.5)));
        // sjön
        l.push(matta("effekter/vagor/vagor-1.m4a", at("g1", 0.), at("h1", -0.3), 0.2, 1.5, 0.8)); l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("g1", 0.), at("h1", -0.3), 0.1, 1.5, 0.8)); l.push(matta("effekter/vagor/vagor-1.m4a", at("h2", 0.), m.langd, 0.2, 0.6, 1.5));
        l.extend([fx("plupp-1", at("g2", 0.8), 0.7), fx("lampa-klick-3", at("g5", 0.1), 0.6), fx("boing-1", at("g5", UPP[0]), 0.3), fx("landa-mjuk-1", at("g5", UPP[0] + SVAV), 0.7), fx("boing-2", at("g5", UPP[1]), 0.3), fx("landa-mjuk-2", at("g5", UPP[1] + SVAV), 0.6), fx("swoosh-1", at("g5", UPP[2]), 0.4), fx("swoosh-2", at("g5", UPP[3]), 0.35), fx("boing-3", at("g5", UPP[3] + SVAV), 0.45), fx("hopp-mjuk-1", at("g5", UPP[4]), 0.5), fx("landa-mjuk-4", at("g5", UPP[4] + 0.95), 0.7)]);
        l.extend([2.6, 3.2, 3.8, 4.5].map(|a| fx("plupp-1", at("g6", a), 0.5))); l.extend((0..5).map(|i| fx("tick-1", at("g7", 0.05 + 0.22 * i as f64), 0.3))); l.extend([fx("plask-4", at("g7", FANGST[0]), 0.7), fx("plask-1", at("g7", 1.7), 0.3), fx("landa-mjuk-2", at("g7", FANGST[2]), 0.7), fx("fniss-5", at("g7", 6.1), 0.5)]);
        l
    }
}
/// höger klöv i världen när armen är uppe, ur älgens pose (som ella.rs räknar den): den sitter lägre på flotten och lutar sig när det nappar
fn handen(m: &M, t: f64) -> [f64; 2] {
    let Some((x, (f, p), _)) = m.algen(t) else { return [0.; 2] }; let b = &p.bas;
    let vrid = |[a, b]: [f64; 2], g: f64| { let (s, c) = g.to_radians().sin_cos(); [a * c - b * s, a * s + b * c] };
    let h = vrid([62., 46.], -(f.armar[1] + b.armar[1])); let y = 560. - (f.strack + b.strack - 1.) * (ella::FOTTER - 560.) + b.sank + b.arm_y - 20.;
    let q = vrid([758. + 36. + 246. * b.bred + h[0] - 512., y + h[1] - ella::FOTTER], f.luta + b.luta + 2. * b.rikt);
    [x + ES * (q[0] + b.x), MARK + ES * (q[1] + b.lyft - p.golv.first().unwrap_or(&0.))]
}
impl F {
    /// båten på golvet. med: älgen sitter i den (framsidan framför älgen, klövarna över relingen)
    fn rita_bat<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, l: &mut Lager<'a>, x: f64, h: f64, med: bool, klovar: bool) {
        let fot = BATF - h; l.bak.push(m.skugga(x + 20., BATF - 4., BATB * 0.42, 12., 0.15 * (1. - h / 160.))); l.bak.push(star_bild(ctx, "bat.png", [844., 372.], x, fot, BATB)); if !med { return; }
        l.fram.push(star_bild(ctx, "bat-fram.png", [844., 372.], x, fot, BATB)); if !klovar { return; }
        for (n, dx, v) in [("ella-leg-l.png", -88., 7.), ("ella-leg-r.png", 88., -7.)] { let px = if dx < 0. { 434. } else { 604. }; if let Some(im) = ctx.get_image(n) { l.fram.push(svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({v}) scale({ES}) translate({} -806)", x + dx, fot - 206., -px)}><image href={im.href()} width="1024" height="1024" /></g>)); } }
    }
}
