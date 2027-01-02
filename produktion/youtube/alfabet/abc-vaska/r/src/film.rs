//! ABC väska R – Älgen ska till månen, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-r/manus.md.
//! Fem slingor (radion som stannar alla, roboten som häst, stegen som aldrig tar slut, rosen och glaset, ryggsäcken på ryggen), raketen och månen.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const RADIO: SakTal = sak("radio.png", 620., 518., (310., 494.), (310., 494.), 0.50, None, &[]);
const ROBOT: SakTal = sak("robot.png", 636., 700., (315., 680.), (318., 640.), 0.50, None, &[]);
const STEGE: SakTal = sak("stege.png", 640., 322., (320., 290.), (320., 290.), 0.50, None, &[]);
const ROS: SakTal = sak("ros.png", 553., 760., (324., 690.), (278., 640.), 0.46, None, &[]);
const RYGG: SakTal = sak("ryggsack.png", 543., 640., (277., 620.), (272., 600.), 0.60, None, &[]);

const SLAG: &[Slag] = &[
    // öppningen: svävar in i rymdhjälm och pekar rakt upp
    slag("a1", Sidan, 7.5, &[(3.4, "Hej, älgen!"), (5.4, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska till månen!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven R!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på R får följa med.")]),
    // 1 radion: när musiken stannar stannar alla
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.3, &[(1.3, "Var kommer musiken ifrån?")]),
    slag("1c", Sidan, 2.6, &[]),
    slag("1x", Sidan, 7.0, &[(2.0, "Nu står alla stilla!")]),
    slag("1d", Sidan, 2.4, &[(0.4, "En radio!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar radio på R?")]),
    slag("1f", Sidan, 2.8, &[(0.2, "Ja! Radio börjar på R.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.5, &[(1.4, "Radion ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 roboten är älgens häst
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.5, &[(0.9, "Vem är det som säger bip?")]),
    slag("2x", Sidan, 10.2, &[(3.9, "Är det älgens häst?"), (8.0, "Det är ju en robot!")]),
    slag("2d", Sidan, 2.0, &[]),
    slag("2e", Sidan, 5.2, &[(0.4, "Börjar robot på R?")]),
    slag("2f", Sidan, 3.0, &[(0.2, "Ja! Robot börjar också på R.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Roboten ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 stegen tar aldrig slut
    slag("3a", Sidan, 2.3, &[]),
    slag("3x", Sidan, 6.6, &[(2.4, "Tar den aldrig slut?")]),
    slag("3d", Sidan, 2.4, &[(0.4, "En stege!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar stege på R?")]),
    slag("3f", Sidan, 3.6, &[(0.3, "Nej. Stege börjar på S.")]),
    slag("3g", Sidan, 5.2, &[(0.4, "Stegen får stanna hemma.")]),
    // 4 rosen: glaset är i vägen
    slag("4q", Uppifran, 2.4, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.4, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 2.4, &[]),
    slag("4c", Sidan, 2.8, &[]),
    slag("4d", Sidan, 2.4, &[(0.4, "En ros!")]),
    slag("4x", Sidan, 8.6, &[(3.0, "Aj då. Hjälmen är i vägen."), (6.0, "Nu luktar älgen på rosen.")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Ros börjar på R.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.5, &[(1.4, "Rosen ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 ryggsäcken sitter på ryggen
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 2.0, &[]),
    slag("5c", Sidan, 4.4, &[(1.9, "Hittar älgen ryggsäcken?")]),
    slag("5x", Sidan, 8.6, &[(5.3, "Titta på älgens rygg!")]),
    slag("5d", Sidan, 2.4, &[(0.4, "En ryggsäck!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Ryggsäck börjar på R.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.6, &[(1.4, "Ryggsäcken ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: roboten svarar inifrån
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Radio."), (3.6, "Robot."), (4.8, "Ros."), (6.0, "Ryggsäck."), (7.6, "Alla börjar på R!")]),
    slag("f2", Sidan, 8.0, &[(1.8, "Väskan är full."), (6.2, "Roboten svarar!")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu går älgen ut i kvällen.")]),
    // kullen
    slag("g1", Sidan, 5.9, &[(3.8, "Titta, månen!")]),
    slag("g2", Sidan, 5.8, &[(0.4, "Men hur ska älgen komma dit upp?"), (3.9, "Stegen är ju hemma.")]),
    slag("g3", Sidan, 7.6, &[(0.6, "Kritan ritar något på R."), (3.4, "Hmm."), (5.0, "Vad blir det?")]),
    slag("g4", Sidan, 6.1, &[(0.5, "En raket!"), (2.3, "Raket börjar på R."), (4.6, "Tack, kritan!")]),
    slag("g5", Sidan, 5.5, &[(1.7, "Tre, två, ett!")]),
    // månen
    slag("g6", Sidan, 5.0, &[(0.8, "Nu är älgen på månen!")]),
    slag("g7", Sidan, 8.2, &[(1.0, "Radio."), (2.2, "Robot."), (3.4, "Ryggsäck."), (5.0, "Och en ros!")]),
    slag("g8", Sidan, 7.4, &[(3.0, "Oj! Älgen stannade i luften!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven R."), (2.2, "Radio."), (3.4, "Robot."), (4.6, "Ros."), (5.8, "Ryggsäck."), (7.0, "Raket."), (8.7, "Alla börjar på R!")]),
    slag("h2", Sidan, 6.6, &[(0.8, "Hej då, älgen!"), (2.9, "Hej då, R!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-r",
    vagg: "#F6CBDD", golv: "#FCE9F1", list: "#E3A9C0", skugga: "#7A2F52", farg: "#B5532E", linje: "#8E3F22",
    toner: ["abc-r-recept-3/x-glad.m4a", "abc-r-recept-3/x-ja.m4a", "abc-r-recept-3/x-nej.m4a", "abc-r-recept-3/x-hejda.m4a"],
    huvud: [-80., -264., 40., 50.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [188., 154.5, 648., 512.5], plagg_under: false,
    ting: [
        Ting { bild: "radio", wh: [620., 518.], ord: "radio", tal: &RADIO, v: -6., ut: 1., hand: [949., 443.], slapp: [926., 429.] },
        Ting { bild: "robot", wh: [636., 700.], ord: "robot", tal: &ROBOT, v: -4., ut: -1., hand: [950., 403.], slapp: [926., 389.] },
        Ting { bild: "stege", wh: [640., 322.], ord: "stege", tal: &STEGE, v: 0., ut: 1., hand: [HEMMA - 330., 740.], slapp: [950., 465.] },
        Ting { bild: "ros", wh: [553., 760.], ord: "ros", tal: &ROS, v: -8., ut: -1., hand: [922., 423.], slapp: [896., 411.] },
        Ting { bild: "ryggsack", wh: [543., 640.], ord: "ryggsäck", tal: &RYGG, v: -4., ut: 1., hand: [945., 390.], slapp: [921., 379.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[],
    charm: true, bonk: true, ute_kam: [900., 470., 0.8], vaska_ute: 130., alg_ute: AX,
    ritad: Ritad { bild: "raket.png", wh: [608., 825.], skala: RK, x: RAKET_X, fot: MARK + 8., ord: "raket", kontur: include_str!("../data/raket-kontur.json"), vanta: [-330., -250.], farg: "#FFF4DA" },
    hopp: &[],      // sakerna på månen ritas här: de svävar
};

// ---- måtten ----
const AX: f64 = 740.;                     // älgen på kullen och på månen
const RK: f64 = 1.12;                     // raketen: bildpx → världen
const RAKET_X: f64 = 1500.;
const B0: f64 = -2900.;                   // starten (g5): samma kulle på en annan plats i världen, så att motorns stillastående raket inte syns
const C0: f64 = 3200.;                    // månen (g6–h2). Motorns klippruta för sakerna i väskan slutar vid x 6000
const TAKT: f64 = 0.5714;                 // ett slag i radions musik (stada-radion, 105 i minuten), det första 0,16 s in
const BORJAR: f64 = 1.0;                  // s in i 1b: radion börjar
const STILLA: [[f64; 2]; 2] = [[1.56, 3.9], [5.614, 7.0]];      // s in i 1x: musiken har stannat, från och till
const RIDER: f64 = 3.5;                   // s in i 2x: roboten stannar
const HOPPAR_NER: f64 = 7.0;              // älgen hoppar ner från roboten
const ROB_X: f64 = 1060.;                 // där roboten stannar
const ROB_B: f64 = 330.;                  // dess bredd
const STEG_H: f64 = 180.;                 // stegens bredd i bild (den ligger på tvären)
const STEG_L: f64 = 2050.;                // halva dess längd
const STEG_Y: f64 = 712.;                 // dess mitt i höjd
const DONG: [f64; 2] = [0.95, 2.45];      // s in i 4x: rosen slår i glaset
const GLAS_UPP: f64 = 4.6;
const SNIFF: [f64; 2] = [5.7, 7.6];
const DUNS: f64 = 7.1;                    // s in i 5x: ryggsäcken slår i väskan
const BIP_F2: [f64; 2] = [2.3, 4.5];      // s in i f2: roboten svarar inifrån
/// skämtet i f2 väntar tills Malin har sagt att väskan är full, och det gör hon när locket är stängt
const VANTA_F2: f64 = 1.2;
fn efter_locket(s: f64) -> f64 { if s < 1.75 { s } else { (s - VANTA_F2).max(1.75) } }
const KNACK: [f64; 2] = [3.5, 3.85];
const LYFTER: f64 = 3.3;                  // s in i g5
const HOPP_G2: [f64; 2] = [1.5, 2.6];     // s in i g2: älgen hoppar mot månen
const MANHOPP: [[f64; 4]; 2] = [[0.2, 2.0, 1520., 1130.], [2.3, 4.1, 1130., AM]];      // g6: [från s, till s, från x, till x]
const AM: f64 = 830.;                     // älgen på månen
const UPP: [f64; 4] = [0.6, 1.8, 3.0, 4.4];       // s in i g7: hoppar ur väskan, framme 1,3 s senare
const SVAV: f64 = 1.3;
const PLATS: [[f64; 3]; 3] = [[1440., 985., 250.], [1190., 1000., 240.], [1790., 1000., 215.]];      // radion, roboten, ryggsäcken på månen: [x, foten, bredden]
const KRATER: [f64; 2] = [590., 1000.];   // där rosen planteras
const SJUNKER: f64 = 6.3;                 // s in i g7
const KLICK: [f64; 2] = [2.386, 5.0];     // s in i g8: roboten trycker, musiken stannar och börjar igen

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
/// ett hopp: 0–1–0 som en parabel mellan a och b
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
/// blicken, efter att uttrycket är satt: uttrycket har sin egen blick och skriver annars över den
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }

// ---- i älgens rigg (som i m/ och t/) ----
fn i_riggen<'a>(x: f64, inre: Svgr<'a>) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)">
        <g transform={format!("translate(960 1000) scale({ES}) translate(-512 {})", -ella::FOTTER)}>{inre}</g></g>)
}
fn figuren((f, p): &Fp) -> String {
    let b = &p.bas;
    format!("translate({:.2} {:.2}) rotate({:.3} 512 {})", b.x, b.lyft - p.golv.first().copied().unwrap_or(0.), f.luta + b.luta + 2. * b.rikt, ella::FOTTER)
}
fn armbild<'a>(ctx: &FFramesContext<'a, '_>) -> Option<Svgr<'a>> { ctx.get_image("arm-mun.png").map(|im| svgr!(<g transform="translate(268 652) rotate(-168) scale(1.08) translate(-300 -515)"><image href={im.href()} width="1026" height="1024" /></g>)) }
/// en sak i klöven vid nosen. inre ritas med klöven i 0, 0; v vrider armen neråt kring axeln, och saken följer klöven utan att vridas
fn vid_nosen<'a>(ctx: &FFramesContext<'a, '_>, x: f64, fp: &Fp, inre: Svgr<'a>, [dx, dy]: [f64; 2], v: f64) -> Svgr<'a> {
    let (sn, cs) = v.to_radians().sin_cos(); let (gx, gy) = (153., -87.);
    let hov = [268. + gx * cs - gy * sn, 652. + gx * sn + gy * cs];
    i_riggen(x, svgr!(<g transform={figuren(fp)}><g transform={format!("translate({dx:.2} {dy:.2})")}><g transform={format!("translate({:.2} {:.2})", hov[0], hov[1])}>{inre}</g><g transform={format!("rotate({v:.2} 268 652)")}>{armbild(ctx)}</g></g></g>))
}
/// båda klövarna på det som ligger tvärs över magen (stegen), i riggens höjd y
fn klovar_pa<'a>(ctx: &FFramesContext<'a, '_>, x: f64, fp: &Fp, y: f64) -> Svgr<'a> {
    let en = |tr: &str| svgr!(<g transform={tr.to_string()}><g transform={format!("translate(24 {:.2}) rotate(12 268 652)", y - 600.)}>{armbild(ctx)}</g></g>);
    i_riggen(x, svgr!(<g transform={figuren(fp)}>{en("")}{en("translate(1023 0) scale(-1 1)")}</g>))
}
/// figurens egen arm göms bakom kroppen när en annan ritas
fn gom_arm((f, mut p): Fp, i: usize) -> Fp { p.bas.armar[i] = 53. - f.armar[i]; p.bas.fram[i] = 0.; (f, p) }

// ---- roboten ----
#[derive(Default)]
struct Rob { arm: [f64; 2], ben: [f64; 2], huvud: f64, titt: [f64; 2], luta: f64, lyft: f64, tryck: f64 }
fn roboten<'a>(m: &M, ctx: &FFramesContext<'a, '_>, x: f64, fot: f64, b: f64, r: Rob) -> Svgr<'a> {
    let k = b / 765.; let del = |namn: &str, tr: String| ctx.get_image(namn).map(|im| svgr!(<g transform={tr}><image href={im.href()} width="765" height="842" /></g>));
    let oga = |x: f64| { let (x, y) = (x + 14. * r.titt[0], 163. + 14. * r.titt[1]); svgr!(<g><circle cx={x} cy={y} r="25" fill="#2B1D1A" /><circle cx={x + 9.} cy={y - 11.} r="7" fill="#FFFDF5" /></g>) };
    svgr!(<g>{m.skugga(x, fot - 2., 0.34 * b, 9., 0.15 * (1. - 0.5 * kl(0., 1., r.lyft / 200.)))}<g transform={format!("translate({x:.2} {:.2}) rotate({:.2}) scale({k:.4} {:.4}) translate(-382 -834)", fot - r.lyft, r.luta, k * (1. - 0.06 * r.tryck))}>
        {del("rob-ben-l.png", format!("translate(0 {:.2})", -r.ben[0]))}{del("rob-ben-r.png", format!("translate(0 {:.2})", -r.ben[1]))}
        {del("rob-arm-l.png", format!("rotate({:.2} 158 400)", r.arm[0]))}{del("rob-arm-r.png", format!("rotate({:.2} 607 400)", -r.arm[1]))}{del("rob-kropp.png", String::new())}
        <g transform={format!("rotate({:.2} 383 300)", r.huvud)}>{del("rob-huvud.png", String::new())}{oga(289.)}{oga(474.)}</g></g></g>)
}
/// robotens steg i 2x: stela ryck. Ger x, vilket ben som är uppe och hur mycket
fn rob_gang(s: f64) -> (f64, usize, f64) {
    const N: f64 = 8.; let u = kl(0., N, s / (RIDER / N)); let n = u.floor().min(N - 1.); let fr = u - n;
    (mix(-700., ROB_X, (n + e(fr, 0.1, 0.65)) / N), n as usize % 2, if s < RIDER { puls(fr, 0.05, 0.75) } else { 0. })
}

// ---- stegen ----
/// den långa stegen på tvären med mitten i x: början, sju gånger tre pinnar, slutet
fn stegen<'a>(m: &M, ctx: &FFramesContext<'a, '_>, x: f64, dy: f64) -> Svgr<'a> {
    let k = STEG_H / 326.; let (a, b) = (95. * k, 439. * k); let n = 16; let x0 = x - (n as f64 * b) / 2.; let y = STEG_Y - STEG_H / 2. + dy;
    let en = |namn: &str, x: f64, w: f64| (x + w > -1200. && x < 3200.).then(|| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} x={x} y={y} width={w + 0.6} height={STEG_H} preserveAspectRatio="none" />))).flatten();
    let bitar: Vec<Svgr<'a>> = (0..n).filter_map(|i| en("stege-b.png", x0 + i as f64 * b, b)).collect();
    svgr!(<g>{m.skugga(x, MARK + 16., n as f64 * b / 2., 9., 0.08)}{en("stege-a.png", x0 - a, a)}{bitar}{en("stege-c.png", x0 + n as f64 * b, 115. * k)}</g>)
}
fn stege_in(s: f64) -> f64 { fard(s, HEMMA + STEG_L + 750., HEMMA, 5.6, 0., 0.7) }
fn stege_ut(s: f64) -> f64 { let u = (s - 0.7).max(0.); HEMMA + 700. * u * u.min(0.6) + 700. * (u - 0.6).max(0.) }

// ---- radions takt ----
/// hur många slag som har gått i musiken, s in i 1x (står still när musiken har stannat)
fn slag_1x(s: f64) -> f64 { let vila: f64 = STILLA.iter().map(|w| kl(0., w[1] - w[0], s - w[0])).sum(); (s + 3.0 - BORJAR + 2.6 - 0.16 - vila) / TAKT }
/// dansen på slaget b: ett litet skutt per slag och en gungning på två. armen med radion följer med
fn dans((f, mut p): Fp, b: f64, k: f64) -> Fp {
    let g = (PI * b).sin(); p.bas.luta += 8. * g * k; p.bas.x += 14. * g * k; p.bas.lyft -= 26. * g.abs() * k; p.bas.strack -= 0.035 * (1. - g.abs()) * k;
    p.bas.ben_y[if g > 0. { 0 } else { 1 }] -= 46. * g.abs() * k; (f, p)
}
/// ett drag som bara går när musiken går: 1 när den spelar, 0 när den står still (växlar på 0,06 s)
fn spelar(s: f64) -> f64 { 1. - STILLA.iter().map(|w| stund(s, w[0], w[1], 0.06)).sum::<f64>() }

// ---- ryggsäcken på ryggen ----
/// sida: åt vilket håll den sticker ut bakom kroppen (−1 vänster, 1 höger). Liten och högt upp på ryggen, över benen
/// (Sanna 2026-12-26: "carry it another way"; förr var den större än kroppen och hängde ner till golvet)
fn pa_ryggen<'a>(ctx: &FFramesContext<'a, '_>, x: f64, fp: &Fp, sida: f64, gung: f64) -> (Svgr<'a>, Svgr<'a>) {
    let tr = figuren(fp); let ut = 178. * sida;
    let bak = i_riggen(x, svgr!(<g transform={tr.clone()}>{bild(ctx, "ryggsack.png", [543., 640.], 512. + ut + 1.2 * gung, 588., 430., 9. * sida + gung, [1., 1.], 1.)}</g>));
    let rem = |sida: f64| { let q = |x: f64| 512. + sida * x; format!("M{:.1} 570 C{:.1} 616 {:.1} 690 {:.1} 728", q(152.), q(184.), q(206.), q(290.)) };
    let fram = i_riggen(x, svgr!(<g transform={tr}><clipPath id="kroppen"><ellipse cx="511" cy="540" rx="256" ry="322" /></clipPath><g clip-path="url(#kroppen)">{[-1., 1.].map(|i| svgr!(<g><path d={rem(i)} fill="none" stroke="#2F6B3C" stroke-width="42" /><path d={rem(i)} fill="none" stroke="#4F9A57" stroke-width="30" /></g>)).to_vec()}</g></g>));
    (bak, fram)
}

// ---- kullen i kvällningen och månen ----
fn stjarnor<'a>(t: f64, x0: f64, y0: f64, h: f64) -> Vec<Svgr<'a>> {
    (0..34).map(|i| { let i = i as f64; let x = x0 - 700. + (i * 397.) % 3500.; let y = y0 + (i * 211. + 60. * (i * 1.9).sin()) % h; let r = 4. + 3. * ((i * 2.7).sin() + 1.);
        let k = 1. + 0.14 * sv(t + i, 0.22 + 0.02 * (i % 5.)); let (r, q) = (r * 1.7 * k, r * 0.5 * k);
        svgr!(<path d={format!("M{x:.1} {:.1} L{:.1} {:.1} L{:.1} {y:.1} L{:.1} {:.1} L{x:.1} {:.1} L{:.1} {:.1} L{:.1} {y:.1} L{:.1} {:.1}Z", y - r, x + q, y - q, x + r, x + q, y + q, y + r, x - q, y + q, x - r, x - q, y - q)} fill="#FFF3CF" stroke="#FFF3CF" stroke-width="3" stroke-linejoin="round" opacity="0.85" />) }).collect()
}
fn kullen<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Svgr<'a> {
    let and = 1. + 0.012 * sv(t, 0.12);
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <linearGradient id="kvall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8078BC" /><stop offset="100%" stop-color="#BDB0DF" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="760" fill="#8078BC" /><rect x="-900" y="-241" width="4200" height={GOLVKANT + 241.} fill="url(#kvall)" />
        {stjarnor(t, 0., -240., 640.)}
        <circle cx={MANE[0]} cy={MANE[1]} r={176. * and} fill="#FFF0BE" opacity="0.16" /><circle cx={MANE[0]} cy={MANE[1]} r={146. * and} fill="#FFF0BE" opacity="0.2" />
        {bild(ctx, "manen.png", [420., 420.], MANE[0], MANE[1], 236., 0., [1., 1.], 1.)}
        <path d="M-900 800 C-500 640 100 610 700 690 C1200 750 1700 640 2300 660 C2800 670 3100 740 3300 800 V900 H-900Z" fill="#8FA5B8" />
        <path d={format!("M-900 1700 V840 C-200 {y} 600 {y} 1200 {y} C1900 {y} 2700 {y} 3300 850 V1700Z", y = GOLVKANT)} fill="#8DB59A" /><path d={format!("M-900 840 C-200 {y} 600 {y} 1200 {y} C1900 {y} 2700 {y} 3300 850", y = GOLVKANT)} fill="none" stroke="#74A085" stroke-width="7" />
    </g>)
}
const MANE: [f64; 2] = [1040., -30.];
fn tuvor<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Vec<Svgr<'a>> {
    [(-60., "tuva-bred.png", [460., 270.], 380.), (1960., "tuva-klover.png", [300., 302.], 210.)].into_iter().map(|(x, n, wh, b)| vajar(star_bild(ctx, n, wh, x0 + x, 1165., b), t, x0 + x, 1165., 1., 0.17, x)).collect()
}
fn krater<'a>(x: f64, y: f64, r: f64) -> Svgr<'a> { svgr!(<g><ellipse cx={x} cy={y} rx={r} ry={0.27 * r} fill="#E6C069" /><ellipse cx={x} cy={y + 0.07 * r} rx={0.84 * r} ry={0.19 * r} fill="#D3A94F" /></g>) }
fn manen<'a>(t: f64) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({C0} 0)")}>
        <linearGradient id="rymden" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#655DA6" /><stop offset="100%" stop-color="#9A90CE" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="760" fill="#655DA6" /><rect x="-900" y="-241" width="4200" height="1100" fill="url(#rymden)" />
        {stjarnor(t, 0., -240., 900.)}
        <g transform="translate(1960 0)"><circle r="92" fill="#FFFFFF" /><circle r="84" fill="#6FB6DD" /><path d="M-62 -34 C-40 -70 6 -66 8 -40 C10 -20 -22 -22 -26 2 C-30 24 -62 14 -62 -34Z M14 18 C34 -4 70 4 66 30 C60 58 24 64 14 48 C6 38 6 28 14 18Z M-30 44 C-14 36 0 50 -8 66 C-18 72 -34 60 -30 44Z" fill="#86BF7C" /></g>
        <path d="M-900 1700 V880 C-100 772 700 752 1200 760 C1900 770 2700 810 3300 890 V1700Z" fill="#F6DD92" /><path d="M-900 880 C-100 772 700 752 1200 760 C1900 770 2700 810 3300 890" fill="none" stroke="#E0BC62" stroke-width="7" />
        {krater(1180., 822., 96.)}{krater(-60., 862., 80.)}{krater(1990., 1080., 150.)}{krater(KRATER[0], KRATER[1], 104.)}
    </g>)
}
/// raketen med foten i (x, fot). inre: det som syns i fönstret, i raketens bildmått
fn raketen<'a>(ctx: &FFramesContext<'a, '_>, x: f64, fot: f64, k: f64, v: f64, inre: Svgr<'a>) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x:.2} {fot:.2}) rotate({v:.2}) scale({k}) translate(-304 -825)")}>
        <circle cx={FONSTER[0]} cy={FONSTER[1]} r="126" fill="#5E568F" /><clipPath id="fonstret"><circle cx={FONSTER[0]} cy={FONSTER[1]} r="126" /></clipPath><g clip-path="url(#fonstret)">{inre}</g>
        {ctx.get_image("raket-hal.png").map(|im| svgr!(<image href={im.href()} width="608" height="825" />))}</g>)
}
const FONSTER: [f64; 2] = [303., 400.];

/// det kritan ritade, större i samlingen (h1): motorn ritar det 165 px högt, här läggs en större bild rakt ovanpå. Märkets egen rörelse räknas
/// bort (samma tal som motorns market_ror), och strax före hej då krymper bilden till motorns mått och försvinner
fn storre<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, bild: &str, wh: [f64; 2], h: f64, y: f64) -> Svgr<'a> {
    let s = t - m.t0("h1"); let a = s - 7.0; let slut = m.t0("h2") - m.t0("h1"); if a < 0. || s >= slut { return Svgr::empty(); }
    let ton = |c: f64| 34. * (puls(s, c, c + 0.4) + 0.6 * puls(s, c + 0.45, c + 0.8)); let hopp = ton(0.9) + ton(8.9) + (0..5).map(|k| 16. * puls(s - 2.2 - 1.2 * k as f64, 0., 0.35)).sum::<f64>();
    let ut = e(s, slut - 0.7, slut - 0.35); let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let h = mix(h, 165., ut) * sk; let b = h * wh[0] / wh[1]; let y = mix(y, 118., ut) + 3. * (2. * PI * 0.4 * t + 4.).sin();
    ctx.get_image(bild).map(|im| svgr!(<g transform={format!("scale({:.6}) rotate({:.4}) translate(-960 {:.3})", 1. / 2.3, -2. * (1.3 * t).sin(), -(570. - 1.6 * hopp))} opacity={1. - e(s, slut - 0.45, slut - 0.32)}>
        <image href={im.href()} x={960. - b / 2.} y={y - h / 2.} width={b} height={h} preserveAspectRatio="none" /></g>)).unwrap_or_else(Svgr::empty)
}

pub struct R_;
impl R_ {
    /// glaset i hjälmen: 0 stängt, 1 uppe
    fn glas(&self, m: &M, t: f64) -> f64 { let (x, i) = (t - m.t0("4x"), t - m.t0("4i")); if i > 0. { 1. - e(i, 1.7, 2.1) } else { e(x, GLAS_UPP, GLAS_UPP + 0.45) } }
    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let ja = slinga(id).map_or(0., |(i, _)| m.f.ja_s[i - 1]);
        let (x, fp, sak): Alg = match id {
            // svävar in i höga, långsamma hopp, pekar rakt upp och tittar dit
            "a1" => { let x = mix(UTE_H, HEMMA, kl(0., 1., s / 3.0)); let h: f64 = (0..3).map(|i| bage(s, i as f64, i as f64 + 1.)).sum::<f64>() * 150.; let ner: f64 = (1..=3).map(|i| puls(s, i as f64 - 0.08, i as f64 + 0.3)).sum();
                let peka = stund(s, 3.2, 6.7, 0.25); let fp = min(star_fp(-0.4 * (1. - e(s, 2.9, 3.1)), [0., 0.], t), "jatteglad", 1. - e(s, 4.7, 4.85));
                let (f, mut p) = bas(ser(fp, [4., -14.], stund(s, 4.75, 6.7, 0.2)), |f, p| R.satt(f, p, 1, 84. + 4. * sv(s, 1.2), peka));
                p.bas.lyft -= h; p.bas.strack -= 0.05 * ner; p.bas.upp += 0.5 * stund(s, 4.75, 6.7, 0.25); let u = kl(0., 1., h / 60.); p.bas.ben = [14. * u, 14. * u]; p.bas.luta -= 5. * (1. - e(s, 2.7, 3.0));
                for i in 0..2 { p.bas.armar[i] += 60. * u * if i == 1 { 1. - peka } else { 1. }; } (x, (f, p), None) }
            // radion: dansar in, och alla står stilla när musiken stannar
            "1c" | "1x" => { let x = if id == "1c" { fard(s, UTE_H, HEMMA, 2.4, 0., 0.4) } else { HEMMA }; let b = if id == "1c" { slag_1x(s - 2.6) } else { slag_1x(s) }; let sp = if id == "1c" { 1. } else { spelar(s) };
                let fp = min(min(star_fp(if id == "1c" { -0.4 * (1. - e(s, 2.0, 2.4)) } else { 0. }, [0., 0.], t), "jatteglad", sp), "overraskad", 1. - sp);
                let u = if id == "1x" { s } else { 0. }; let ogon = lin(u, &[(1.6, 0.), (2.0, 0.), (2.2, -1.), (2.8, -1.), (3.0, 1.), (3.5, 1.), (3.7, 0.), (7.0, 0.)]);
                let (f, mut p) = dans(haller(ser(fp, [14. * ogon, 0.], 1. - sp), 52. + 5. * (PI * b).sin(), 1., v + 7. * (PI * b).sin()), b, 1.);
                if s > 5.7 && id == "1x" { fniss(&mut p, s, stund(s, 6.1, 7.0, 0.2)); } (x, (f, p), Some(&RADIO)) }
            // roboten är älgens häst
            "2x" => { let (rx, ben, lyft) = rob_gang(s); let u = kl(0., 1., (s - HOPPAR_NER) / 0.6); let h = RID_H;
                let bip = stund(s, 6.2, HOPPAR_NER + 0.8, 0.1);
                let fp = min(min(min(star_fp(0.25 * (1. - e(s, RIDER, RIDER + 0.3)), [0., 0.], t), "mallig", stund(s, -1., 6.2, 0.12)), "overraskad", bip), "jatteglad", e(s, HOPPAR_NER + 0.8, HOPPAR_NER + 0.95));
                let fp = ser(fp, [mix(-2., -13., u), mix(14., 8., u)], bip.max(stund(s, 7.6, 8.4, 0.15))); let (f, mut p) = bas(fp, |f, p| R.nicka(f, p, s - 4.9, 1.1, 2.));
                p.bas.ben_y = [0.; 2]; p.golv = vec![h * (1. - u) + 4. * 200. * u * (1. - u), 0., e(u, 0.7, 1.)]; for i in 0..2 { p.ben_x[i] = [-46., 40.][i] * (1. - e(u, 0., 0.5)); p.bas.ben[i] = 6. * (1. - u); }
                p.bas.lyft -= 16. * lyft * (1. - u); p.bas.luta += [3., -3.][ben] * lyft * (1. - u); p.bas.strack -= 0.03 * puls(s, 0.0, RIDER) * lyft + 0.06 * puls(s, HOPPAR_NER + 0.58, HOPPAR_NER + 0.95) + 0.05 * puls(s, HOPPAR_NER - 0.35, HOPPAR_NER + 0.05);
                (rx + mix(0., 400., u), (f, p), None) }
            // stegen: älgen kommer sist, mitt på den
            "3x" => { let x = stege_in(s); if x > 2700. { return Some(None); }
                let g = gang(s, stege_in(0.), HEMMA, 5.6, 0., 0.7, 112.5, 1.); let fp = min(min(g.3, "klurig", 1. - e(s, 5.4, 5.55)), "jatteglad", e(s, 5.5, 5.65)); (x, gom_arm(gom_arm(fp, 0), 1), None) }
            "3d" => (HEMMA, gom_arm(gom_arm(min(star_fp(-0.2, [-10., 6.], t), "jatteglad", 1.), 0), 1), None),
            "3e" => { let fp = bl(star_fp(0., [-4., 9.], t), m.pa_market(t), e(s, 0.9, 1.4)); (HEMMA, gom_arm(gom_arm(min(fp, "skeptisk", e(s, ja + 0.5, ja + 0.8)), 0), 1), None) }
            "3f" => (HEMMA, bas(gom_arm(gom_arm(min(star_fp(0., [0., 0.], t), "skeptisk", 1.), 0), 1), |f, p| R.skaka_huvud(f, p, s - 0.9, 1.7, 2.)), None),
            // ut med hela stegen, pinne efter pinne, och tillbaka utan
            "3g" => { let x = stege_ut(s); if s < 2.6 { if x > 2700. { return Some(None); } let n = (x - HEMMA) / 112.5; let (f, mut p) = min(star_fp(0.3 * e(s, 0.6, 0.9), [6., 4.], t), "ledsen", 1.);
                        for i in 0..2 { p.bas.ben_y[i] -= 26. * (PI * (n + i as f64)).sin().max(0.); } p.bas.luta += 4. * e(s, 0.6, 1.0); (x, gom_arm(gom_arm((f, p), 0), 1), None) }
                else if s < 3.5 { return Some(None); }
                else { let (x, fp) = springer(s - 3.5, UTE_H, HEMMA, 1.0, 0.35, None, t); let k = e(s, 4.4, 4.55); let (mut f, mut p) = min(fp, "glad", 1. - k); let (f2, mut p2) = min((f.clone(), p.clone()), "jatteglad", k); p2.bas.strack += 0.05 * puls(s, 4.5, 4.9); if k > 0. { (f, p) = (f2, p2); } (x, (f, p), None) } }
            // på tå med rosen
            "4c" => { let d = 2.4; let g = if s < d { let g = gang(s, UTE_V, HEMMA, d, 0., 0.4, 82., 0.6); (g.0, { let (f, mut p) = g.3; p.bas.gang = 0.; (f, p) }) } else { (HEMMA, star_fp(0., [0., 0.], t)) };
                let (f, mut p) = haller(min(g.1, "glad", 1.), 50. + 2. * sv(s, 1.2), 1., v); p.bas.strack += 0.035 * (1. - e(s, 2.1, 2.5)); (g.0, (f, p), Some(&ROS)) }
            // dong! dong! glaset är i vägen, och sedan luktar älgen länge
            "4x" => { let d = DONG.map(|a| puls(s, a, a + 0.4)).iter().sum::<f64>(); let forst = stund(s, DONG[0], 1.5, 0.08) + stund(s, DONG[1], 3.0, 0.08); let titt = stund(s, 3.0, GLAS_UPP + 0.3, 0.15); let sniff = stund(s, SNIFF[0], SNIFF[1], 0.12);
                let fp = min(min(min(min(star_fp(0., [0., 0.], t), "glad", 1.), "overraskad", forst), "klurig", titt), "sover", sniff);
                let fp = min(fp, "jatteglad", stund(s, 0.0, 0.8, 0.12).max(e(s, SNIFF[1] + 0.05, SNIFF[1] + 0.2)));
                let (f, mut p) = ser(fp, [mix(-7., 2., e(s, 4.4, 4.7)), mix(11., -13., stund(s, GLAS_UPP - 0.05, GLAS_UPP + 0.7, 0.15))], titt.max(stund(s, GLAS_UPP - 0.05, GLAS_UPP + 0.7, 0.15)));
                p.bas.luta += -4. * puls(s, 0.5, DONG[0]) + 5. * d - 5. * puls(s, 2.0, DONG[1]); p.bas.strack += 0.045 * sniff * (0.6 + 0.4 * sv(s - SNIFF[0], 0.55)) - 0.02 * d; p.bas.upp += 0.3 * sniff;
                (HEMMA, gom_arm((f, p), 0), None) }
            // tomma händer: hittar inte ryggsäcken
            "5c" => { let (x, fp) = if s < 1.8 { springer(s, UTE_H, HEMMA, 1.8, 0.45, None, t) } else { (HEMMA, star_fp(0., [0., 0.], t)) };
                (x, bas(min(fp, "skeptisk", e(s, 1.6, 1.75)), |f, p| R.skaka_huvud(f, p, s - 2.6, 1.7, 2.)), None) }
            // tittar bakom väskan, åt höger, under en klöv. Backar rakt in i väskan
            "5x" => { let g1 = e(s, 0.1, 0.8); let tillb = e(s, 2.0, 2.6); let back = kl(0., 1., (s - 6.3) / (DUNS - 6.3)); let x = HEMMA - 110. * g1 * (1. - tillb) + 80. * tillb - 130. * back * back + 40. * e(s, DUNS, DUNS + 0.35);
                let blick = lin(s, &[(0., 0.), (0.3, -1.), (1.9, -1.), (2.3, 1.), (3.3, 1.), (3.6, 0.), (8.6, 0.)]); let klov = stund(s, 3.6, 4.8, 0.25); let d = puls(s, DUNS, DUNS + 0.45);
                let fp = min(min(min(star_fp(0.95 * blick + 0.6 * stund(s, 6.0, DUNS + 0.1, 0.2), [0., 0.], t), "skeptisk", stund(s, -1., 6.2, 0.12)), "overraskad", stund(s, DUNS, DUNS + 0.65, 0.06)), "jatteglad", e(s, DUNS + 0.65, DUNS + 0.8));
                let (f, mut p) = ser(fp, [mix(14. * blick, 9., klov), mix(5., 14., klov)], stund(s, 0.1, 4.9, 0.12)); p.bas.luta += -9. * stund(s, 0.3, 2.0, 0.3) + 7. * stund(s, 2.2, 3.4, 0.3) - 4. * klov + 5. * d;
                p.bas.ben_y[1] -= 62. * klov; p.bas.ben[1] += 12. * klov; p.bas.lyft -= 40. * bage(s, DUNS + 0.02, DUNS + 0.36); p.bas.upp -= 0.35 * klov;
                let n = (x - HEMMA).abs() / 70.; let gar = stund(s, 0.1, 0.8, 0.1) + stund(s, 2.0, 2.6, 0.1) + stund(s, 6.3, DUNS, 0.1); for i in 0..2 { p.bas.ben_y[i] -= 24. * (PI * (n + i as f64)).sin().max(0.) * gar; }
                fniss(&mut p, s, stund(s, 7.8, 8.6, 0.2)); (x, (f, p), None) }
            // bip inifrån: spetsar öronen, knackar på locket, bip bip
            "f2" => { let s = efter_locket(s); let gar = e(s, 1.75, 2.2); let x = mix(HEMMA, 1135., gar); let lyss = stund(s, BIP_F2[0], 3.3, 0.15); let kn = KNACK.map(|a| puls(s, a - 0.12, a + 0.12)).iter().sum::<f64>(); let nara = stund(s, 3.0, 4.3, 0.25);
                let fp = min(min(min(m.pa_vaskan(1., t), "jatteglad", stund(s, 1.0, 2.3, 0.12)), "overraskad", stund(s, BIP_F2[0], 3.1, 0.1)), "klurig", stund(s, 3.1, BIP_F2[1], 0.12));
                let (f, mut p) = ser(min(fp, "jatteglad", e(s, BIP_F2[1] + 0.1, BIP_F2[1] + 0.25)), [-12., 9.], 1. - e(s, 5.2, 5.4)); p.bas.luta -= 7. * lyss + 7. * nara; p.bas.oron = [p.bas.oron[0] - 12. * lyss, p.bas.oron[1] - 12. * lyss];
                for i in 0..2 { p.bas.ben[i] += [9., -9.][i] * sv(s - 1.75, 1.8) * stund(s, 1.75, 2.2, 0.1); } fniss(&mut p, s, stund(s, 5.3, 6.8, 0.2));
                (x, bas((f, p), |f, p| R.satt(f, p, 0, mix(76., 50., kn), nara)), None) }
            // sträcker sig mot månen och hoppar: når inte
            "g2" => { let h: f64 = HOPP_G2.iter().map(|&a| bage(s, a, a + 0.75)).sum(); let upp = stund(s, 1.0, 3.7, 0.25); let ledsen = e(s, 3.8, 3.95);
                let fp = min(min(star_fp(0.35, [0., 0.], t), "jatteglad", 1. - ledsen), "ledsen", ledsen); let (f, p) = ser(fp, [mix(11., -4., ledsen), mix(-14., 12., e(s, 3.9, 4.2))], 1.);
                let (f, mut p) = bas(bas((f, p), |f, p| R.satt(f, p, 0, 78., upp)), |f, p| R.satt(f, p, 1, 78., upp)); p.bas.lyft -= 118. * h; p.bas.upp += 0.45 * (1. - ledsen); let u = kl(0., 1., 6. * h); p.bas.ben = [16. * u; 2];
                p.bas.strack += -0.06 * HOPP_G2.map(|a| puls(s, a - 0.35, a + 0.05) + puls(s, a + 0.7, a + 1.0)).iter().sum::<f64>() + 0.04 * upp; (AX, (f, p), None) }
            "g5" => return Some(None),
            // månen: jättehöga, långsamma hopp
            "g6" => { let mut x = MANHOPP[0][2]; let mut h = 0.; let mut ner = 0.; for [a, b, x0, x1] in MANHOPP { if s >= a { x = mix(x0, x1, kl(0., 1., (s - a) / (b - a))); } h += bage(s, a, b); ner += puls(s, b - 0.05, b + 0.4) + puls(s, a - 0.3, a + 0.05); }
                let fp = min(star_fp(-0.3 * (1. - e(s, 4.0, 4.2)), [0., 0.], t), "jatteglad", 1.); let u = kl(0., 1., 5. * h); let (f, p) = bas(bas(fp, |f, p| R.satt(f, p, 0, 60. + 8. * sv(s, 0.7), u)), |f, p| R.satt(f, p, 1, 60. - 8. * sv(s, 0.7), u)); let mut p = p;
                p.bas.lyft -= 330. * h; p.bas.ben = [18. * u; 2]; p.bas.strack -= 0.05 * ner; p.bas.luta += 5. * sv(s, 0.4) * u; (C0 + x, (f, p), None) }
            // sakerna svävar upp, rosen landar i handen och sjunker ner i kratern
            "g7" => { let landar = UPP[3] + SVAV; let i_handen = (landar..SJUNKER).contains(&s); let k = (0..3).map(|i| stund(s, UPP[i] + 0.4, UPP[i] + SVAV + 0.2, 0.2)).sum::<f64>().min(1.); let sista = stund(s, UPP[3], landar + 0.2, 0.2); let plant = stund(s, SJUNKER, 7.7, 0.2);
                let fp = min(star_fp(mix(-0.3, 0.4, k) * (1. - plant), [0., 0.], t), "jatteglad", 1.); let fp = ser(fp, [mix(12. * k, -11., sista.max(plant)), mix(-6. * k, 12., plant) - 8. * sista], k.max(sista).max(plant));
                let (f, mut p) = haller(fp, 50. - 7. * puls(s, landar, landar + 0.3), e(s, 4.6, 5.1) * (1. - e(s, 6.9, 7.3)), v_ros()); if !i_handen { p.bas.hall[0] = 0.; } (C0 + AM, (f, p), i_handen.then_some(&ROS)) }
            // dansar till radion. Klick: älgen stannar mitt i luften
            "g8" => { let h = alg_luft(s); let stilla = stund(s, KLICK[0], KLICK[1], 0.06); let tramp = stund(s, 4.0, 4.8, 0.15); let u = kl(0., 1., 4. * h);
                let fp = min(min(star_fp(0., [0., 0.], t), "jatteglad", 1. - stilla), "overraskad", stilla); let ogon = lin(s, &[(2.4, 0.), (2.9, 0.), (3.1, 1.), (3.9, 1.), (4.1, 0.), (7.4, 0.)]);
                let (f, p) = bas(bas(ser(fp, [0., 14. * ogon], stilla), |f, p| R.satt(f, p, 0, 60., u.max(stilla))), |f, p| R.satt(f, p, 1, 60., u.max(stilla))); let mut p = p; p.bas.lyft -= 250. * h; p.bas.ben = [18. * u; 2]; p.bas.luta += 6. * sv(tid_g8(s), 0.4375);
                for i in 0..2 { p.bas.ben_y[i] -= 26. * tramp * (0.5 + 0.5 * sv(s + 0.125 * i as f64, 4.)); } p.bas.strack -= 0.05 * (puls(s, 1.15, 1.45) + puls(s, LAND_G8 - 0.05, LAND_G8 + 0.35)); (C0 + AM, (f, p), None) }
            "h2" => (C0 + AM, vinka(min(star_fp(0., [0., 0.], t), "jatteglad", 1. - e(s, 2.6, 2.8)), s - 0.5, stund(s, 0.5, 5.8, 0.4)), None),
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
}
const RID_H: f64 = 345.;                  // så högt älgens fötter är i riggpx när den sitter på robotens huvud
const LAND_G8: f64 = 5.0 + 1.143;
fn v_ros() -> f64 { FILM.ting[3].v }
/// g8: tiden som står still medan musiken har stannat
fn tid_g8(s: f64) -> f64 { s - kl(0., KLICK[1] - KLICK[0], s - KLICK[0]) }
/// älgens höjd i g8 (0–1): ett litet hopp, sedan det höga som stannar på toppen
fn alg_luft(s: f64) -> f64 { let u = tid_g8(s); 0.45 * bage(u, 0.1, 1.243) + bage(u, 1.243, 1.243 + 2.286) }

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-till-manen", "04-kritan-ritar-en-bokstav", "05-bokstaven-arr", "06-bara-saker-pa-arr-far-folja", "07-var-kommer-musiken-ifran", "08-nu-star-alla-stilla", "09-en-radio", "10-borjar-radio-pa-arr", "11-ja-radio-borjar-pa-arr", "12-radion-ligger-i-vaskan", "13-vem-ar-det-som-sager-bip", "14-ar-det-algens-hast", "15-det-ar-ju-en-robot", "16-borjar-robot-pa-arr", "17-ja-robot-borjar-ocksa-pa", "18-roboten-ligger-i-vaskan", "19-tar-den-aldrig-slut", "20-en-stege", "21-borjar-stege-pa-arr", "22-nej-stege-borjar-pa-ess", "23-stegen-far-stanna-hemma", "24-vad-fattas-har", "25-en-ros", "26-aj-da-hjalmen-ar-i-vagen", "27-nu-luktar-algen-pa-rosen", "28-ros-borjar-pa-arr", "29-rosen-ligger-i-vaskan", "30-och-vad-fattas-har", "31-hittar-algen-ryggsacken", "32-titta-pa-algens-rygg", "33-en-ryggsack", "34-ryggsack-borjar-pa-arr", "35-ryggsacken-ligger-i-vaskan", "36-vad-ligger-i-vaskan", "37-radio", "38-robot", "39-ros", "40-ryggsack", "42-alla-borjar-pa-arr", "43-vaskan-ar-full", "44-roboten-svarar", "45-nu-gar-algen-ut-i-kvallen", "46-titta-manen", "47-men-hur-ska-algen-komma-dit", "48-stegen-ar-ju-hemma", "49-kritan-ritar-nagot-pa-arr", "50-hmm", "51-vad-blir-det", "52-en-raket", "53-raket-borjar-pa-arr", "54-tack-kritan", "55-tre-tva-ett", "56-nu-ar-algen-pa-manen", "37-radio", "38-robot", "40-ryggsack", "57-och-en-ros", "58-oj-algen-stannade-i-luften", "59-bokstaven-arr", "37-radio", "38-robot", "39-ros", "40-ryggsack", "41-raket", "42-alla-borjar-pa-arr", "60-hej-da-algen", "61-hej-da-arr"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("2i", 0.5, "alg-hihi/alg-hihi-3", 1.76), ("3a", 0.3, "alg-hmm/alg-hmm-3", 1.04), ("3g", 2.4, "alg-hmpf/alg-hmpf-3", 0.75), ("4i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("f2", 3.5, "alg-suck/alg-suck-2", 1.06)];

impl Bokstav for R_ {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-r", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id { "2x" => Some([960., 340., 0.74]), "3d" => Some([HEMMA - 40., 650., 1.45]), "4x" => Some([HEMMA - 20., 545., 1.4]), "2f" => Some([1160., 480., 1.8]),
            "g5" => Some([B0 + 1330., 450., 0.9]), "g6" | "g7" | "g8" | "h2" => Some([C0 + 900., 470., 0.8]), _ => None }
    }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { if t >= m.t0("g6") - 1e-4 { C0 + m.f.vaska_ute } else if t >= m.t0("g5") - 1e-4 { B0 - 2500. } else { m.vaskan_x(t) } }
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] {
        let s = efter_locket(t - m.t0("f2")); let bip = [BIP_F2[0], BIP_F2[0] + 0.3, BIP_F2[1], BIP_F2[1] + 0.3].iter().map(|&a| puls(s, a, a + 0.25)).sum::<f64>();
        [1.2 * bip * sv(s, 7.), 9. * bip]
    }
    fn lock(&self, m: &M, t: f64) -> f64 { let g = t - m.t0("g7"); if g > 0. { e(g, 0.15, 0.6) } else if m.ute(t) { 0. } else { m.lock(t) } }
    fn small(&self, m: &M) -> Vec<f64> { vec![m.t0("5x") + DUNS] }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { storre(m, ctx, t, "raket.png", [608., 825.], 203., 117.) }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        // gungar med i radions musik, och fastnar på sned när den stannar
        let gung = match id { "1b" => Some((s - BORJAR - 0.16) / TAKT).filter(|b| *b > 0.), "1c" => Some(slag_1x(s - 2.6)), "1x" => Some(slag_1x(s)), "g8" => Some((tid_g8(s) - 0.1) / TAKT), _ => None };
        let _ = (m, t);
        Min { hopp: gung.map_or(0., |b| 12. * (PI * b).sin().abs()), vick: gung.map_or(0., |b| 13. * (PI * b).sin()),
            blick: match id { "2b" => Some(-0.9), "3x" => Some(if s < 4.4 { -sv(s, 0.36) } else { 0.7 }), "4b" => Some(0.3 + 0.3 * sv(s, 0.4)), "1x" if spelar(s) < 0.5 => Some(lin(s, &[(1.6, 0.), (2.4, 0.), (2.6, 1.), (3.3, 1.), (3.5, 0.), (7.0, 0.)])), "g8" => Some(0.5), _ => None }, ..Min::default() }
    }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i {
            1 => [0., -46. * (3. * PI * u).sin().abs() * k + 30. * k, 170. * u + 12. * (3. * PI * u).sin()],      // två skutt i bågen
            2 => { let [x, y] = [e(u, 0.3, 0.75) - u, 0.]; [380. * -x + y, 4. * 60. * u * (1. - u), 170. * u] }   // stelt: upp, åt sidan, ner
            4 => [34. * (3. * PI * u).sin() * k, 20. * k, 170. * u + 24. * (2.5 * PI * u).sin() * k],             // singlar
            _ => [0., 40. * k, 170. * u - 24. * k + 10. * (6. * PI * u).sin() * k],                               // remmarna fladdrar
        }
    }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        if s <= 0. { return [0.; 3]; }
        let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid));
        match i { 1 => [0., -10. * ut(1.9, 1.0).abs(), 6. * ut(1.9, 1.2)], 2 => [0., -16. * puls(s, 0.45, 0.75), 0.], 4 => [0., 0., 7. * ut(0.8, 1.6)], _ => [0., 6. * e(s, 0.1, 0.5), 3. * ut(1.4, 0.8)] }
    }
    /// radion spelar själv: filmens musik är tyst från bruset till närbilden, och under hela dansen på månen
    fn tyst(&self, m: &M) -> Vec<[f64; 2]> { vec![[m.t0("1b") + 0.45, m.t0("1d")], [m.t0("g8") + 0.05, m.t0("h1") - 0.2]] }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { match i { 1 => Some(("lampa-klick-2", 0.6)), _ => None } }

    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let s = t - m.t0("4x"); let v = DONG.map(|a| (2. * PI * 5.5 * (s - a)).sin() * puls(s, a, a + 0.5) * if a > 2. { 5. } else { 3. }).iter().sum::<f64>(); let upp = self.glas(m, t);
        let [x, y, b, h] = FILM.plagg;
        svgr!(<g transform={format!("rotate({v:.2} 510 410)")}>
            <clipPath id="glasruta"><rect x="302" y="260" width="417" height="296" rx="120" ry="110" /></clipPath>
            <g clip-path="url(#glasruta)">{(upp < 1.).then(|| ctx.get_image("glas.png").map(|im| svgr!(<g transform={format!("translate(0 {:.2})", -310. * upp)}><image href={im.href()} x={x} y={y} width={b} height={h} /></g>))).flatten()}</g>{plagg}</g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        match id {
            "2x" => { let (x, ben, lyft) = rob_gang(s); let bip = puls(s, 6.2, 6.5) + puls(s, 6.55, 6.85); let av = puls(s, HOPPAR_NER, HOPPAR_NER + 0.35); let upp = stund(s, 6.1, HOPPAR_NER + 0.2, 0.12); let efter = e(s, HOPPAR_NER + 0.3, HOPPAR_NER + 0.5);
                let mut r = Rob { luta: [3., -3.][ben] * lyft, lyft: 10. * lyft, titt: [0.9 * (1. - e(s, RIDER, RIDER + 0.1)) + 0.9 * efter, -1. * upp], arm: [22. * lyft + 40. * efter * sv(s, 1.6).max(0.), 22. * lyft], tryck: bip - 0.8 * av, ..Rob::default() }; r.ben[ben] = 46. * lyft; r.ben[ben] -= 0.;
                l.mellan.push(roboten(m, ctx, x, MARK + 6., ROB_B, r)); }
            "3x" | "3d" | "3e" | "3f" | "3g" => { let x = match id { "3x" => stege_in(s), "3g" => stege_ut(s), _ => HEMMA }; let mut dy = 0.; if let Some((ax, fp, _)) = m.algen(t) { if ax < 2700. { dy = 0.3 * fp.1.bas.lyft; }
                    if x - STEG_L < 2100. { l.fram.push(stegen(m, ctx, x, dy)); } if id != "3g" || s < 2.6 { l.fram.push(klovar_pa(ctx, ax, &fp, KLOV_Y)); } } else if x - STEG_L < 2100. && s < 6.6 && !(id == "3g" && s > 3.6) { l.fram.push(stegen(m, ctx, x, dy)); } }
            // rosenbladet singlar in i tystnaden och blir liggande
            "4b" | "4c" | "4d" | "4x" => { let u = kl(0., 1., if id == "4b" { s / 2.3 } else { 1. }); let x = mix(560., 1010., u) + 74. * sv(u, 1.5) * (1. - u); let y = mix(-60., MARK + 34., u); let v = 40. * (2. * PI * 1.5 * u).cos() * (1. - u) - 12.;
                if id != "4x" { l.fram.push(svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({v:.1}) scale(1 {:.3})", mix(1., 0.55, e(u, 0.85, 1.)))}><path d="M0 -34 C30 -26 40 8 22 30 C8 42 -12 40 -24 28 C-40 6 -28 -26 0 -34Z" fill="#D9453F" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round" paint-order="stroke" /><path d="M-2 -20 C6 -4 6 12 0 26" fill="none" stroke="#A92F2E" stroke-width="4" stroke-linecap="round" /></g>)); } }
            _ => {}
        }
        if id == "4x" { if let Some((x, fp, _)) = m.algen(t) {
            // armens vinkel: 74 vilar på magen, 20 framme vid nosen
            let v = lin(s, &[(0., 74.), (0.45, 80.), (DONG[0], 25.), (1.35, 66.), (1.9, 82.), (DONG[1], 23.), (2.95, 74.), (5.0, 74.), (5.7, 18.), (SNIFF[1], 18.), (8.2, 60.), (8.6, 60.)]);
            let mj = |a: f64, b: f64| e(s, a, b); let _ = mj; let k = 0.36; let [w, h] = [553. * k, 760. * k];
            let inre = svgr!(<g transform={format!("rotate({:.2})", 14. + 3. * sv(s, 1.1) * stund(s, SNIFF[0], SNIFF[1], 0.2))}>{ctx.get_image("ros.png").map(|im| svgr!(<image href={im.href()} x={-0.505 * w} y={-0.70 * h} width={w} height={h} />))}</g>);
            l.fram.push(vid_nosen(ctx, x, &fp, inre, [46., 66.], v));
            // små streck där det slår i
            for a in DONG { let u = (s - a) / 0.35; if (0. ..1.).contains(&u) { l.fram.push(i_riggen(x, svgr!(<g transform={figuren(&fp)}>{(0..5).map(|i| { let w = (200. + 35. * i as f64).to_radians(); let (r0, r1) = (120. + 40. * u, 120. + 40. * u + 46. * (1. - u)); svgr!(<path d={format!("M{:.1} {:.1} L{:.1} {:.1}", 430. + r0 * w.cos(), 520. - r0 * w.sin() * 0.8, 430. + r1 * w.cos(), 520. - r1 * w.sin() * 0.8)} stroke="#FFFFFF" stroke-width="13" stroke-linecap="round" />) }).collect::<Vec<_>>()}</g>))); } }
        } }
        if id == "5c" || id == "5x" { if let Some((x, fp, _)) = m.algen(t) {
            let gung = if id == "5c" { 5. * sv(s, 2.4) * (1. - e(s, 1.7, 2.4)) } else { 7. * (puls(s, 0.7, 1.3) - puls(s, 1.0, 1.7) + puls(s, 2.5, 3.1) - puls(s, 2.8, 3.5)) + 5. * sv(s - 4.8, 1.3) * stund(s, 4.8, 6.3, 0.2) + 9. * puls(s, DUNS, DUNS + 0.4) };
            let sida = if id == "5c" { 1. } else { 1. - 2. * e(s, 1.95, 2.45) };      // på höger sida tills älgen vänder sig åt höger
            let (bak, fram) = pa_ryggen(ctx, x, &fp, sida, gung); l.mellan.push(bak); l.fram.push(fram); } }
        l
    }

    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { if t < m.t0("g5") - 1e-4 { kullen(ctx, t, 0.) } else if t < m.t0("g6") - 1e-4 { kullen(ctx, t, B0) } else { manen(t) } }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        if t < m.t0("g5") - 1e-4 { l.fram.extend(tuvor(ctx, t, 0.)); return l; }
        if id == "g5" {
            // hornen dyker upp i fönstret, sedan ansiktet. Raketen skakar och lyfter i ett moln
            let upp = e(s, 0.35, 0.65) * 0.56 + e(s, 1.15, 1.45) * 0.44; let a = (s - LYFTER).max(0.); let y = 240. * a * a; let skak = 1.0 * sv(s, 4.5) * stund(s, 2.2, LYFTER + 1.0, 0.4);
            let (f, mut p) = min(min(star_fp(0., [0., 0.], t), "jatteglad", 1. - stund(s, LYFTER - 0.1, LYFTER + 0.6, 0.1)), "overraskad", stund(s, LYFTER - 0.1, LYFTER + 0.6, 0.1)); p.golv = vec![0., 0., 0.]; p.bas.luta += 2. * sv(s, 0.6);
            let [px, py, pb, ph] = FILM.plagg; let glas = |namn: &str| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} x={px} y={py} width={pb} height={ph} />)); const K: f64 = 0.50;
            let alg = svgr!(<g transform={format!("translate({} {:.2}) scale({K}) translate(-510 -392)", FONSTER[0], FONSTER[1] + 6. + 330. * (1. - upp))}>{ella::rita_plagg(ctx, &f, &p, ella::Sak::Ingen, Svgr::empty(), svgr!(<g>{glas("glas.png")}{glas("plagg.png")}</g>))}</g>);
            let rok = |n: usize, start: f64, bak: bool| -> Vec<Svgr<'a>> { (0..n).filter_map(|i| { let i = i as f64; let u = (s - start - 0.13 * i) / 1.9; if !(0. ..1.).contains(&u) { return None; } let sida = if (i as i32) % 2 == 0 { 1. } else { -1. }; let q = 1. - (1. - u) * (1. - u);
                Some(svgr!(<circle cx={B0 + RAKET_X + sida * (40. + (150. + 34. * (i % 5.)) * q)} cy={MARK - if bak { 10. } else { -34. } - 70. * q * (0.4 + 0.3 * (i % 3.))} r={26. + (52. + 9. * (i % 4.)) * q} fill={if bak { "#EFE6F4" } else { "#FFFBF2" }} stroke="#D9CBE3" stroke-width="4" opacity={1. - e(u, 0.55, 1.)} />)) }).collect() };
            l.bak.push(m.skugga(B0 + RAKET_X, MARK + 12., 300. * (1. - e(a, 0., 1.)), 11., 0.12)); l.bak.push(svgr!(<g>{rok(10, 2.3, true)}</g>));
            l.mellan.push(raketen(ctx, B0 + RAKET_X + 3. * skak, MARK + 8. - y, RK, skak, alg));
            l.fram.push(svgr!(<g>{rok(16, 2.5, false)}</g>)); return l;
        }
        // ---- månen ----
        l.bak.push(m.skugga(C0 + 1690., 862., 212., 11., 0.12)); l.bak.push(raketen(ctx, C0 + 1690., 866., 0.88, 0., Svgr::empty()));
        let g7 = t - m.t0("g7"); let g8 = t - m.t0("g8"); let h2 = t - m.t0("h2");
        for i in 0..3 { let a = g7 - UPP[i]; if a < 0. { continue; }
            let tg = &m.f.ting[[0, 1, 4][i]]; let [px, fot, b] = PLATS[i]; let h = b * tg.wh[1] / tg.wh[0]; let u = kl(0., 1., a / SVAV); let d = puls(a, SVAV, SVAV + 0.35); let sk = 0.75 + 0.25 * u;
            if u >= 1. && i == 1 {
                // roboten dansar, trycker på knappen och tittar in i kameran. I hejdåbilden vinkar den
                let dansar = stund(g8, 0.1, 1.9, 0.2) + stund(g8, KLICK[1] + 0.5, 7.4, 0.2); let tr = stund(g8, 1.9, KLICK[0] + 0.5, 0.15) + stund(g8, KLICK[1] - 0.45, KLICK[1] + 0.4, 0.15); let g = (PI * (tid_g8(g8) - 0.1) / TAKT / 2.).sin();
                let ner = puls(g8, KLICK[0] - 0.12, KLICK[0] + 0.12) + puls(g8, KLICK[1] - 0.12, KLICK[1] + 0.12); let tittar = stund(g8, KLICK[0] + 0.4, KLICK[1] - 0.5, 0.12); let vink = stund(h2, 0.9, 5.8, 0.3);
                l.mellan.push(roboten(m, ctx, C0 + px, fot, b, Rob { lyft: 46. * g.abs() * dansar, luta: 7. * g * dansar, arm: [70. * dansar * g.abs() + vink * (118. + 18. * sv(h2, 1.5)), 60. * dansar * g.abs() + tr * (104. - 14. * ner)], titt: [0.9 * tr - 0.7 * tittar, -0.6 * tittar], huvud: 6. * g * dansar - 5. * tittar, tryck: d + 0.6 * ner, ..Rob::default() }));
                continue;
            }
            let [x, y] = kurva([C0 + 130., MARK - 60.], [C0 + px, fot - h / 2.], u, [900., 900., 900.][i]);
            let spel = if i == 0 { let k = stund(g8, 0.1, KLICK[0], 0.05) + stund(g8, KLICK[1], 7.4, 0.05); 0.04 * k * (2. * PI * (tid_g8(g8) - 0.1) / TAKT).sin() } else { 0. }; let tryck = if i == 0 { puls(g8, KLICK[0] - 0.05, KLICK[0] + 0.25) + puls(g8, KLICK[1] - 0.05, KLICK[1] + 0.25) } else { 0. };
            let sak = sakbild(ctx, tg, x, y + 0.5 * h * (0.1 * d + 0.06 * tryck - spel), b, [14., -12., 10.][i] * (PI * u).sin(), [sk * (1. + 0.06 * d), sk * (1. - 0.1 * d - 0.06 * tryck + spel)]);
            if u < 0.1 { l.i_vaskan.push(sak); } else if u < 1. { l.fram.push(sak); } else { l.mellan.push(m.skugga(C0 + px, fot - 2., b * 0.42, 9., 0.15)); l.mellan.push(sak); }
        }
        // rosen: upp ur väskan till handen, och sakta ner i kratern
        let tg = &m.f.ting[3]; let hand = [tg.hand[0] - HEMMA + C0 + AM, tg.hand[1]]; let b_hand = tg.wh[0] * tg.tal.skala * ES; let a = (g7 - UPP[3]) / SVAV; let ner = (g7 - SJUNKER) / 1.0;
        if (0. ..1.).contains(&a) { let [x, y] = kurva([C0 + 130., MARK - 105.], hand, a, 170.); let sak = sakbild(ctx, tg, x, y, b_hand, tg.v * a - 14. * (PI * a).sin(), [0.8 + 0.2 * a; 2]); if a < 0.18 { l.i_vaskan.push(sak); } else { l.fram.push(sak); } }
        if ner >= 0. { let u = e(ner, 0., 1.); let h = b_hand * tg.wh[1] / tg.wh[0]; let x = mix(hand[0], C0 + KRATER[0], u) + 16. * sv(u, 1.) * (1. - u); let y = mix(hand[1], KRATER[1] + 26. - h / 2., u); let v = mix(tg.v, 0., u) + 1.6 * sv(t, 0.2) * u;
            let vajar = svgr!(<g><clipPath id="kratern"><rect x={C0 - 900.} y="-1000" width="4200" height={1000. + KRATER[1] + 8.} /></clipPath><g clip-path="url(#kratern)">{sakbild(ctx, tg, x, y, b_hand, v, [1., 1.])}</g></g>);
            l.fram.push(vajar); }
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s;
        let egen = |fil: &str, t: f64, vol: f64| json!({ "fil": format!("produktion/youtube/alfabet/abc-vaska/r/ljud/{fil}"), "t": t, "vol": vol });
        let bip = |t: f64, k: f64| vec![fx("xylofon-c", t, 0.3 * k), fx("xylofon-g", t + 0.3, 0.3 * k)];
        let mut l = vec![];
        for i in 0..3 { l.extend([fx("hopp-mjuk-1", at("a1", i as f64 + 0.05), 0.5), fx("landa-mjuk-1", at("a1", i as f64 + 1.0), 0.6)]); }
        // radion: klick, brus, musiken som stannar och börjar igen (ljud/radion-1.m4a, klippt efter STILLA)
        l.extend([fx("lampa-klick-3", at("1b", 0.3), 0.7), egen("brus.m4a", at("1b", 0.4), 0.25), egen("radion-1.m4a", at("1b", BORJAR), 0.2)]);
        for w in STILLA { l.push(fx("lampa-klick-2", at("1x", w[0]), 0.9)); } l.extend([fx("lampa-klick-3", at("1x", STILLA[0][1] - 0.03), 0.7), fx("fniss-5", at("1x", 6.0), 0.5)]);
        // roboten: tunga små steg och bip
        l.extend(bip(at("2b", 0.3), 0.6)); l.extend(bip(at("2b", 1.9), 0.9));
        for i in 0..8 { let t = at("2x", (i as f64 + 0.7) * RIDER / 8.); l.extend([fx(&format!("steg-{}", 1 + i % 4), t, 0.7), fx("klonk-1", t, 0.1)]); if i % 2 == 0 { l.push(fx(if i % 4 == 0 { "xylofon-c" } else { "xylofon-e" }, t, 0.2)); } }
        l.extend(bip(at("2x", 6.2), 1.)); l.extend([fx("boing-1", at("2x", HOPPAR_NER), 0.5), fx("landa-mjuk-2", at("2x", HOPPAR_NER + 0.6), 0.8), fx("fniss-6", at("2x", 8.4), 0.5), fx("xylofon-c", at("2h", 1.2), 0.2)]);
        // stegen: klonk, och ett litet slag var tredje pinne
        l.push(fx("klonk-1", at("3a", 2.0), 0.5)); for i in 0..8 { l.push(fx("sten-mark-1", at("3x", 0.3 + 0.6 * i as f64), 0.2)); } for i in 0..5 { l.push(fx("sten-mark-1", at("3g", 1.0 + 0.45 * i as f64), 0.2)); } l.push(fx("landa-mjuk-2", at("3g", 4.45), 0.4));
        // rosen: tyst, dong, dong, svisch
        l.extend([fx("mugg-klink-1", at("4x", DONG[0]), 0.9), fx("mugg-klink-1", at("4x", DONG[1]), 1.2), fx("dunk-1", at("4x", DONG[0]), 0.4), fx("dunk-1", at("4x", DONG[1]), 0.6), fx("glid-1", at("4x", GLAS_UPP), 0.6), fx("mmm-3", at("4x", SNIFF[1] + 0.05), 0.6), fx("glid-1", at("4i", 1.7), 0.5)]);
        // ryggsäcken
        l.extend([fx("kista-lock-1", at("5b", 0.1), 0.5), fx("garderob-knarr-1", at("5b", 0.7), 0.4), fx("zipp-1", at("5b", 1.4), 0.5), fx("landa-mjuk-2", at("5x", DUNS), 0.9), fx("dunk-1", at("5x", DUNS), 0.6), fx("boing-2", at("5x", DUNS + 0.03), 0.3), fx("fniss-7", at("5x", 7.8), 0.6)]);
        // inifrån väskan
        l.extend(bip(at("f2", BIP_F2[0] + VANTA_F2), 0.7)); l.extend(bip(at("f2", BIP_F2[1] + VANTA_F2), 0.7)); for (i, k) in KNACK.iter().enumerate() { l.push(fx(&format!("knack-{}", i + 1), at("f2", *k + VANTA_F2), 0.8)); } l.push(fx("fniss-8", at("f2", 5.4 + VANTA_F2), 0.5));
        // kullen och starten
        l.push(matta("effekter/syrsor/syrsor-1.m4a", at("g1", 0.), at("g5", 5.5), 0.07, 1.5, 0.8));
        for a in HOPP_G2 { l.extend([fx("hopp-mjuk-1", at("g2", a), 0.6), fx("landa-mjuk-1", at("g2", a + 0.75), 0.7)]); }
        l.extend([fx("pop-2", at("g5", 0.6), 0.6), fx("pop-3", at("g5", 1.2), 0.5), json!({ "fil": "assets/ljud/effekter/raket-start/raket-start-2.m4a", "t": at("g5", 2.5), "vol": 0.35, "langd": 3.3, "fade": 0.5 })]);
        // månen
        for h in MANHOPP { l.extend([fx("hopp-mjuk-1", at("g6", h[0]), 0.7), fx("landa-mjuk-1", at("g6", h[1]), 0.8)]); }
        l.push(fx("lampa-klick-3", at("g7", 0.2), 0.7)); for i in 0..4 { l.extend([fx(&format!("boing-{}", i + 1), at("g7", UPP[i]), 0.35), fx("landa-mjuk-1", at("g7", UPP[i] + SVAV), 0.7)]); } l.push(fx("xylofon-c", at("g7", UPP[1] + SVAV + 0.2), 0.2)); l.push(fx("puff-2", at("g7", SJUNKER + 0.95), 0.5));
        l.extend([egen("radion-2.m4a", at("g8", 0.1), 0.2), fx("lampa-klick-2", at("g8", KLICK[0]), 0.9), fx("lampa-klick-3", at("g8", KLICK[1] - 0.03), 0.8), fx("landa-mjuk-1", at("g8", LAND_G8), 0.8), fx("fniss-4", at("g8", 6.3), 0.5)]);
        l.extend(bip(at("h2", 1.9), 0.6));
        l
    }
}
const KLOV_Y: f64 = 632.;                 // klövarna på stegens övre list, i riggen
