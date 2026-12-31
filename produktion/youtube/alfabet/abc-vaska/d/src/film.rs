//! ABC väska D – Älgen ska ut i blåsten, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-d/manus.md.
//! Fem slingor (duken som mantel och över bokstaven, raden av dominobrickor, vindsnurran som blåser tillbaka, diademet som guppar, dynan som ratt), kullen och draken.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const DUK: SakTal = sak("duk.png", 640., 639., (586., 590.), (586., 590.), 0.46, None, &[]);
const DOMINO: SakTal = sak("domino.png", 640., 561., (320., 530.), (320., 530.), 0.46, None, &[]);
const fn vind(fil: &'static str) -> SakTal { sak(fil, 700., 881., (382., 854.), (350., 800.), 0.44, None, &[]) }
/// vindsnurran i 24 lägen, 15 grader emellan
const VIND: [SakTal; 24] = [vind("vind-00.png"), vind("vind-01.png"), vind("vind-02.png"), vind("vind-03.png"), vind("vind-04.png"), vind("vind-05.png"), vind("vind-06.png"), vind("vind-07.png"),
    vind("vind-08.png"), vind("vind-09.png"), vind("vind-10.png"), vind("vind-11.png"), vind("vind-12.png"), vind("vind-13.png"), vind("vind-14.png"), vind("vind-15.png"),
    vind("vind-16.png"), vind("vind-17.png"), vind("vind-18.png"), vind("vind-19.png"), vind("vind-20.png"), vind("vind-21.png"), vind("vind-22.png"), vind("vind-23.png")];
const DIADEM: SakTal = sak("diadem.png", 660., 650., (549., 586.), (490., 600.), 0.42, None, &[]);
/// dynan i handen, och framför magen som en ratt: klövarna på kanterna, RATT_R från mitten (riggpx)
const DYNA: SakTal = sak("dyna.png", 700., 478., (350., 440.), (24., 239.), 0.42, None, &[]);
const RATT_R: f64 = 326. * 0.42;

const SLAG: &[Slag] = &[
    // öppningen: kämpar sig in mot en blåst som den gör själv
    slag("a1", Sidan, 7.3, &[(3.7, "Hej, älgen!"), (5.7, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska ut i blåsten!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven D!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på D får följa med.")]),
    // 1 duken är en mantel, och så täcker den bokstaven
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 2.6, &[(0.7, "Vad är det som fladdrar?")]),
    slag("1x", Sidan, 8.8, &[(4.4, "Var är D?"), (6.5, "Tittut, D!")]),
    slag("1d", Sidan, 2.4, &[(0.4, "En duk!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar duk på D?")]),
    slag("1f", Sidan, 2.6, &[(0.2, "Ja! Duk börjar på D.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.5, &[(1.4, "Duken ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 dominobrickorna ramlar hela vägen till väskan
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 2.9, &[(0.9, "Vad hämtar älgen nu?")]),
    slag("2x", Sidan, 7.0, &[(3.3, "Titta, alla brickor ramlar!")]),
    slag("2d", Sidan, 2.4, &[(0.4, "Ett domino!")]),
    slag("2e", Sidan, 5.2, &[(0.4, "Börjar domino på D?")]),
    slag("2f", Sidan, 2.9, &[(0.2, "Ja! Domino börjar också på D.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Dominot ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 vindsnurran blåser tillbaka
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 2.7, &[(0.7, "Var blåser det ifrån?")]),
    slag("3c", Sidan, 2.5, &[]),
    slag("3d", Sidan, 2.4, &[(0.4, "En vindsnurra!")]),
    slag("3x", Sidan, 8.2, &[(4.7, "Oj! Nu blåser det på älgen!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar vindsnurra på D?")]),
    slag("3f", Sidan, 3.7, &[(0.3, "Nej. Vindsnurra börjar på V.")]),
    slag("3g", Sidan, 5.8, &[(1.2, "Vindsnurran får stanna hemma.")]),
    // 4 diademet: är de stilla nu?
    slag("4q", Uppifran, 2.4, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.4, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 1.4, &[]),
    slag("4x", Sidan, 9.4, &[(5.0, "Är de stilla nu?")]),
    slag("4d", Sidan, 2.4, &[(0.4, "Ett diadem!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Diadem börjar på D.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.8, &[(1.4, "Diademet ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 dynan är en ratt
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.1, &[(1.4, "Vad är det som piper?")]),
    slag("5x", Sidan, 9.6, &[(4.9, "Kör älgen bil?")]),
    slag("5d", Sidan, 2.6, &[(0.4, "Det är ju en dyna!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Dyna börjar på D.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.6, &[(1.4, "Dynan ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: dukens hörn vill ut
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Duk."), (3.6, "Domino."), (4.8, "Diadem."), (6.0, "Dyna."), (7.5, "Alla börjar på D!")]),
    slag("f2", Sidan, 7.2, &[(1.8, "Väskan är full.")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu går älgen upp på kullen.")]),
    // kullen
    slag("g1", Sidan, 5.2, &[(3.8, "Framme!")]),
    slag("g2", Sidan, 7.3, &[(0.4, "Här blåser det!"), (2.5, "Men vad ska älgen leka med?"), (5.3, "Vindsnurran är ju hemma.")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på D."), (3.4, "Hmm."), (4.9, "Vad blir det?")]),
    slag("g4", Sidan, 5.9, &[(0.5, "En drake!"), (2.3, "Drake börjar på D."), (4.4, "Tack, kritan!")]),
    slag("g5", Sidan, 7.0, &[(1.0, "Duk."), (2.6, "Domino."), (3.9, "Diadem."), (5.6, "Och en dyna!")]),
    slag("g6", Sidan, 5.6, &[(3.0, "Så högt draken flyger!")]),
    slag("g7", Sidan, 7.0, &[(1.5, "Oj! Älgen flög också!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven D."), (2.2, "Duk."), (3.4, "Domino."), (4.6, "Diadem."), (5.8, "Dyna."), (7.0, "Drake."), (8.6, "Alla börjar på D!")]),
    slag("h2", Sidan, 6.6, &[(0.8, "Hej då, älgen!"), (2.9, "Hej då, D!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-d",
    vagg: "#F6D9E8", golv: "#FBEDF4", list: "#E7B9CF", skugga: "#6A1D45", farg: "#E0803A", linje: "#B85E1F",
    toner: ["abc-d-recept-3/x-glad.m4a", "abc-d-recept-3/x-ja.m4a", "abc-d-recept-3/x-nej.m4a", "abc-d-recept-3/x-hejda.m4a"],
    huvud: [-80., -235., 50., 62.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [219., 390., 585., 227.], plagg_under: true,
    ting: [
        Ting { bild: "duk", wh: [640., 639.], ord: "duk", tal: &DUK, v: -5., ut: -1., hand: [844., 444.], slapp: [822., 443.] },
        Ting { bild: "domino", wh: [640., 561.], ord: "domino", tal: &DOMINO, v: -5., ut: 1., hand: [951., 446.], slapp: [927., 434.] },
        Ting { bild: "vindsnurra", wh: [497., 760.], ord: "vindsnurra", tal: &VIND[0], v: -10., ut: -1., hand: [925., 411.], slapp: [895., 372.] },
        Ting { bild: "diadem", wh: [660., 650.], ord: "diadem", tal: &DIADEM, v: -5., ut: 1., hand: [872., 454.], slapp: [853., 446.] },
        Ting { bild: "dyna", wh: [700., 478.], ord: "dyna", tal: &DYNA, v: -5., ut: -1., hand: [952., 468.], slapp: [930., 456.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[3],
    charm: true, bonk: true, ute_kam: [900., 470., 0.8], vaska_ute: 130., alg_ute: AX,
    ritad: Ritad { bild: "drake.png", wh: [489., 985.], skala: 0.78, x: KX, fot: MARK + 8., ord: "drake", kontur: include_str!("../data/drake-kontur.json"), vanta: [-330., -250.], farg: "#5B4A2E" },
    hopp: &[],      // sakerna hoppar ut på duken: de ritas här
};

// ---- måtten ----
const AX: f64 = 740.;                     // älgen på kullen
const KX: f64 = 1500.;                    // draken när kritan har ritat den
const B0: f64 = -4200.;                   // g5–h2: samma kulle på en annan plats i världen, så att motorns stillastående drake inte syns
const DUKX: f64 = 1230.;                  // duken på gräset: mitten, från B0. Dynan ligger mitt på den
const LOSS: f64 = 2.75;                   // s in i 1x: duken far vidare, landar på bokstaven, glider av och är i handen
const PA_D: f64 = 3.65;
const AV_D: f64 = 5.9;
const I_HANDEN: f64 = 7.15;
const N: usize = 12;                      // dominoraden
const BRICKA: [f64; 2] = [62., 170.];
const FALLER: f64 = 0.35;                 // s in i 2x: den första brickan, och sedan en var TICK
const TICK: f64 = 0.2;
const SISTA_TOCK: f64 = FALLER + TICK * N as f64;
const IN_4X: f64 = 3.0;                   // s in i 4x: framme
const NICK: f64 = 6.3;
const TAR_AV: [f64; 2] = [8.2, 8.85];
const PIP_5X: f64 = 4.3;                  // s in i 5x: dynan trycks mot magen
const HORN_UT: [f64; 3] = [2.4, 3.7, 5.15];       // s in i f2: dukens hörn sticker ut till höger, i mitten, till vänster
const HORN_IN: [f64; 2] = [3.25, 4.65];           // och de två första petas in
const HORN_X: [f64; 3] = [290., 105., -235.];     // från väskans mitt
const UPP: [f64; 4] = [0.6, 2.2, 3.5, 4.9];       // s in i g5: duken, dominot, diademet, dynan lämnar väskan
const SVAV: f64 = 0.9;
const PL: [[f64; 3]; 3] = [[930., 1022., 170.], [1545., 1030., 175.], [DUKX, 1024., 330.]];      // dominot, diademet, dynan på duken: x, foten, bredden
const SITTER: f64 = 0.95;                 // s in i g6: älgen landar på dynan
const STIGER: [f64; 2] = [2.0, 4.2];      // och draken stiger
const LYFT: [f64; 2] = [0.7, 2.9];        // s in i g7: älgen i luften
const EN_TILL: [f64; 2] = [4.7, 5.15];    // och en gång till, med flit
const SITT: f64 = -14.;                   // så högt över marken den sitter, i bild

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
/// blicken, efter att uttrycket är satt: uttrycket har sin egen blick och skriver annars över den
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
fn mix2(a: [f64; 2], b: [f64; 2], k: f64) -> [f64; 2] { [mix(a[0], b[0], k), mix(a[1], b[1], k)] }
fn arm(fp: Fp, i: usize, h: f64, k: f64) -> Fp { bas(fp, move |f, p| R.satt(f, p, i, h, k)) }
fn nickar(fp: Fp, s: f64, d: f64, n: f64) -> Fp { bas(fp, move |f, p| R.nicka(f, p, s, d, n)) }
/// munnen som ett litet o när älgen blåser, och kinderna när den tar sats (som i L)
fn blaser((mut f, mut p): Fp, sats: f64, ut: f64) -> Fp {
    let o = sats.max(ut); f.mun = std::array::from_fn(|i| mix(f.mun[i], [15., 14. + 5. * ut, 0., 470.][i], o)); f.streck = mix(f.streck, 0., e(o, 0., 0.3)); f.glad = mix2(f.glad, [0.; 2], o); f.lock = mix2(f.lock, [0.55 * ut; 2], o); f.ogon_s = mix2(f.ogon_s, [1. + 0.12 * sats; 2], o); f.kind = f.kind.max(0.9 * sats);
    p.bas.strack += 0.05 * sats - 0.03 * ut; p.bas.bred += 0.05 * sats; (f, p)
}
/// luftpuffen från a till b: små moln som far i väg och löses upp, u 0–1 (som i L)
fn puffen<'a>(a: [f64; 2], b: [f64; 2], u: f64, k: f64) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = (0..9).filter_map(|i| { let i = i as f64; let q = u * 1.5 - 0.05 * i; if !(0. ..1.).contains(&q) { return None; } let r = 1. - (1. - q) * (1. - q);
        let (nx, ny) = (b[1] - a[1], a[0] - b[0]); let l = (nx * nx + ny * ny).sqrt().max(1.); let d = (12. + 30. * r) * (i * 2.4).sin() * k;
        Some(svgr!(<circle cx={mix(a[0], b[0], r) + nx / l * d} cy={mix(a[1], b[1], r) + ny / l * d} r={(8. + 17. * r + 3. * (i % 3.)) * k} fill="#FFFFFF" stroke="#E3BFD2" stroke-width={3. * k} opacity={0.92 * (1. - e(q, 0.55, 1.))} />)) }).collect();
    svgr!(<g>{v}</g>)
}
/// små steg på tå: x och posen, med saken högt i handen
fn tassar(s: f64, x0: f64, x1: f64, d: f64, px: f64, (f, mut p): Fp) -> (f64, Fp) {
    let x = fard(s, x0, x1, d, 0., 0.4); let n = (x - x0).abs() / px; let k = 1. - e(s, d - 0.25, d);
    for i in 0..2 { p.bas.ben_y[i] -= 30. * (PI * (n + i as f64)).sin().max(0.) * k; } p.bas.lyft -= 10. * (PI * n).sin().abs() * k; p.bas.luta += 1.6 * (PI * n).sin() * k; (x, (f, p))
}

// ---- tyg i remsor längs en kurva: duken och halsduken ----
const DUK_H: [f64; 18] = [32., 36., 37., 36., 37., 37., 36., 37., 37., 36., 37., 36., 37., 37., 36., 37., 36., 32.];
/// duken fäst i överkanten i (x, y): remsa efter remsa. th: graderna från rakt ner (90 = rakt ut åt höger), vag: hur mycket den slår
fn duken<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], k: f64, th: f64, vag: f64, t: f64) -> Svgr<'a> {
    let (mut px, mut py) = (0., 0.);
    let v: Vec<Svgr<'a>> = (0..18).filter_map(|i| { let q = i as f64; let g = th * (0.75 + 0.25 * e(q, 0., 5.)) + vag * (0.3 + 0.7 * q / 17.) * sv(t - 0.022 * q, 2.6);
        let b = ctx.get_image(&format!("duk-{i:02}.png")).map(|im| svgr!(<g transform={format!("matrix({:.4} {:.4} {:.4} {:.4} {px:.2} {py:.2})", th.to_radians().cos(), -th.to_radians().sin(), g.to_radians().sin(), g.to_radians().cos())}><image href={im.href()} x="-240" y={if i > 0 { -5. } else { 0. }} width="480" height={DUK_H[i]} /></g>));      // samma tväraxel i alla remsor: kanterna hänger ihop
        px += 26.4 * g.to_radians().sin(); py += 26.4 * g.to_radians().cos(); b }).collect();
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale({k:.4})")}>{v}</g>)
}
/// halsdukens fria ände i riggens mått. th som ovan, lyft av vinden
fn anden<'a>(ctx: &FFramesContext<'a, '_>, th: f64, vag: f64, t: f64) -> Svgr<'a> {
    const X: f64 = 695.75; const Y: f64 = 505.; const STEG: f64 = 17.; const B: f64 = 595.5;
    let (mut px, mut py) = (0., 0.);
    let mut v: Vec<Svgr<'a>> = (1..25).filter_map(|i| { let q = i as f64; let vinkel = |q: f64| th * kl(0., 1., q / 8.) + vag * e(q, 0., 8.) * sv(t - 0.018 * q, 2.4); let g = vinkel(q);
        let en = |g: f64| ctx.get_image(&format!("ande-{i:02}.png")).map(|im| svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({:.2})", X + px, Y + py, -g)}><image href={im.href()} x={B - X} y="-6" width="188" height={if i == 24 { 17. } else { 29. }} /></g>)).unwrap_or_else(Svgr::empty);
        let b = Some(svgr!(<g>{en((g + vinkel(q + 1.)) / 2.)}{en(g)}</g>));      // remsan en gång till halvvägs mot nästa: ingen kil i böjen
        px += STEG * g.to_radians().sin(); py += STEG * g.to_radians().cos(); b }).collect();
    v.reverse(); let veck = ctx.get_image("ande-00.png").map(|im| svgr!(<image href={im.href()} x={B} y="433.5" width="188" height="77.5" />));
    svgr!(<g>{v}{veck}</g>)
}

// ---- diademet på hjässan, i riggens mått ----
fn guppar(tau: f64, fas: f64) -> f64 { if tau < 0. { 0. } else { (-1.9 * tau).exp() * (2. * PI * 2.1 * tau + fas).sin() } }
fn diademet<'a>(ctx: &FFramesContext<'a, '_>, g: [f64; 2], ner: f64) -> Svgr<'a> {
    let hjarta = |i: usize| { let (x, v) = ([466., 554.][i], [-7., 7.][i] + g[i]); let l = 104. - ner;
        let fj: String = (0..=10).map(|j| { let q = j as f64; format!("{}{:.1} {:.1}", if j == 0 { "M" } else { "L" }, if j == 0 || j == 10 { 0. } else { [9., -9.][j % 2] }, -q * l * 0.055) }).collect();
        let (n, wh, tip) = [("hjarta-l.png", [265., 252.], [177.5, 243.]), ("hjarta-r.png", [265., 253.], [86.4, 243.])][i]; let k = 0.36;
        svgr!(<g transform={format!("translate({x} 236) rotate({v:.2})")}><path d={fj.clone()} fill="none" stroke="#FFFFFF" stroke-width="13" stroke-linejoin="round" stroke-linecap="round" /><path d={fj} fill="none" stroke="#9AA7B5" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" />
            {ctx.get_image(n).map(|im| svgr!(<g transform={format!("translate(0 {:.2}) rotate({}) scale({k}) translate({} {})", -0.55 * l + 4., [18., -18.][i], -tip[0], -tip[1])}><image href={im.href()} width={wh[0]} height={wh[1]} /></g>))}</g>) };
    svgr!(<g>{hjarta(0)}{hjarta(1)}{ctx.get_image("bage.png").map(|im| svgr!(<image href={im.href()} x="405" y="214" width="210" height="84" preserveAspectRatio="none" />))}</g>)
}

// ---- kullen ----
fn moln<'a>(ctx: &FFramesContext<'a, '_>, i: usize, x: f64, y: f64, b: f64) -> Svgr<'a> { let (n, wh) = [("moln-stor.png", [641., 366.]), ("moln-mellan.png", [514., 292.]), ("moln-liten.png", [404., 234.])][i]; bild(ctx, n, wh, x, y, b, 0., [1., 1.], 0.97) }
fn kullen<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Svgr<'a> {
    let glider = |v: f64, x: f64, y: f64, b: f64, i: usize| moln(ctx, i, (x + v * t).rem_euclid(3700.) - 800., y, b);      // molnen har bråttom, åt höger som allt annat
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <linearGradient id="dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A9DAF2" /><stop offset="100%" stop-color="#E4F5F4" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="760" fill="#A9DAF2" /><rect x="-900" y="-241" width="4200" height={GOLVKANT + 241.} fill="url(#dag)" />
        {glider(70., 700., -90., 330., 2)}{glider(70., 2500., 250., 380., 1)}{glider(110., 1500., 60., 520., 0)}{glider(110., 3400., -190., 420., 1)}
        <path d="M-900 800 C-500 640 100 610 700 690 C1200 750 1700 640 2300 660 C2800 670 3100 740 3300 800 V1700 H-900Z" fill="#C2E3BC" />
        <g transform={format!("rotate({:.2} 2010 850)", 5. + 1.2 * sv(t, 0.45))}>{star_bild(ctx, "ek.png", [731., 795.], 2010., GOLVKANT + 56., 470.)}</g>
        <path d={"M-900 1700 V1040 C-100 800 500 770 1000 770 C1500 770 2200 800 3300 1060 V1700Z"} fill="#AAD88F" /><path d={"M-900 1040 C-100 800 500 770 1000 770 C1500 770 2200 800 3300 1060"} fill="none" stroke="#8FC274" stroke-width="7" />
    </g>)
}
fn tuvor<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Vec<Svgr<'a>> {
    [(-60., "tuva-bred.png", [460., 270.], 380.), (1990., "tuva-klover.png", [300., 302.], 210.)].into_iter().map(|(x, n, wh, b)| { let g = 5. + 2.5 * sv(t + 0.001 * x, 0.55) + 1.2 * sv(t, 1.7);
        svgr!(<g transform={format!("translate({} 1165) skewX({:.2}) translate({} -1165)", x0 + x, -g, -(x0 + x))}>{star_bild(ctx, n, wh, x0 + x, 1165., b)}</g>) }).collect()
}
/// löven far förbi i vinden
fn loven<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Vec<Svgr<'a>> {
    (0..5).map(|i| { let i_ = i as f64; let x = (i_ * 730. + (430. + 40. * i_) * t).rem_euclid(3600.) - 700.; let y = [120., 420., 250., 40., 640.][i] + 46. * sv(t + i_, 0.5) + 14. * sv(t, 1.3); let (n, wh) = [("lov-a.png", [120., 133.]), ("lov-b.png", [118., 147.]), ("lov-c.png", [116., 194.])][i % 3];
        bild(ctx, n, wh, x0 + x, y, 46., 200. * t + 70. * i_, [1., 0.55 + 0.45 * sv(t + 0.3 * i_, 0.9).abs()], 1.) }).collect()
}
/// draken i luften med mitten (korset) i (x, y): v lutningen
fn draken<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], k: f64, v: f64) -> Svgr<'a> { ctx.get_image("drake.png").map(|im| svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({k:.4}) translate(-244 -262)")}><image href={im.href()} width="489" height="985" /></g>)).unwrap_or_else(Svgr::empty) }

/// det kritan ritade, större i samlingen (h1): motorn ritar det 165 px högt, här läggs en större bild rakt ovanpå (som i L och R)
fn storre<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, bild: &str, wh: [f64; 2], h: f64, y: f64) -> Svgr<'a> {
    let s = t - m.t0("h1"); let a = s - 7.0; let slut = m.t0("h2") - m.t0("h1"); if a < 0. || s >= slut { return Svgr::empty(); }
    let ton = |c: f64| 34. * (puls(s, c, c + 0.4) + 0.6 * puls(s, c + 0.45, c + 0.8)); let hopp = ton(0.9) + ton(8.9) + (0..5).map(|k| 16. * puls(s - 2.2 - 1.2 * k as f64, 0., 0.35)).sum::<f64>();
    let ut = e(s, slut - 0.7, slut - 0.35); let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let h = mix(h, 165., ut) * sk; let b = h * wh[0] / wh[1]; let y = mix(y, 118., ut) + 3. * (2. * PI * 0.4 * t + 4.).sin();
    ctx.get_image(bild).map(|im| svgr!(<g transform={format!("scale({:.6}) rotate({:.4}) translate(-960 {:.3})", 1. / 2.3, -2. * (1.3 * t).sin(), -(570. - 1.6 * hopp))} opacity={1. - e(s, slut - 0.45, slut - 0.32)}>
        <image href={im.href()} x={960. - b / 2.} y={y - h / 2.} width={b} height={h} preserveAspectRatio="none" /></g>)).unwrap_or_else(Svgr::empty)
}

/// dominoradens lutningar s in i 2x: varje bricka faller fritt tills den vilar mot nästa, och den sista lutar sig mot väskan
fn raden(s: f64) -> [f64; N] {
    let mut v = [0.; N]; let rad = |g: f64| g.to_radians(); let glapp = DX - BRICKA[0];
    for i in (0..N).rev() {
        let tau = (s - FALLER - TICK * i as f64).max(0.); let fri = 20. * (tau / TICK).powi(2);
        let max = if i == N - 1 { 17. } else { let nasta = rad(v[i + 1]); let (mut a, mut b) = (0., 78.); for _ in 0..18 { let c = (a + b) / 2.; if BRICKA[1] * rad(c).sin() - BRICKA[1] * rad(c).cos() * nasta.tan() > glapp { b = c; } else { a = c; } } a };
        v[i] = fri.min(max);
    } v
}
const DX: f64 = 96.;
fn brickans_plats(i: usize) -> [f64; 2] { let u = (N - 1 - i) as f64; [905. + DX * u, 902. - 4.5 * u] }

pub struct D;
impl D {
    /// halsduken: hur den blåser ut (grader från rakt ner, åt höger) och hur mycket den slår
    fn vinden(&self, m: &M, t: f64) -> [f64; 2] {
        let (sl, s) = m.slag_vid(t); let x = |t: f64| m.algen(t).filter(|_| m.slag_vid(t).0.id == sl.id).map(|a| a.0);
        let fart = |t: f64| match (x(t - 0.04), x(t + 0.04)) { (Some(a), Some(b)) => (b - a) / 0.08, _ => 0. };
        let v = kl(-1., 1., fart(t - 0.05) / 1300.); let i_farten = if v < 0. { -78. * v } else { -26. * v };
        let (k, slag) = match sl.id {
            "a1" => { let k = 1. - e(s, 3.15, 3.5); (88. * k + 13. * guppar(s - 3.4, 0.), 9. * k) }
            "3x" => { let k = stund(s, 3.7, 6.5, 0.25); (88. * k + 13. * guppar(s - 6.4, 0.), 10. * k) }
            "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "h2" => (72. + 9. * sv(t, 0.31), 11.),
            "5x" => (34. + 34. * stund(s, 0.2, 3.9, 0.4), 4.),      // änden hänger åt sidan, så att ratten syns
            "1i" | "2i" | "4i" | "5i" => (13. * sv(s - 0.4, 0.77) * stund(s, 0.2, 2.2, 0.3), 2.),
            _ => (0., 0.),
        };
        [k + i_farten * (1. - kl(0., 1., k.abs() / 60.)) + 1.8 * sv(t, 0.4), slag + 9. * v.abs()]
    }
    /// vindsnurrans varv, s räknat från 3x: ett litet, sedan ett riktigt
    fn varv(&self, s: f64) -> f64 {
        let a = (s - 0.95).max(0.).min(1.5); let forst = 0.9 * a - 0.3 * a * a;
        let b = (s - 3.2).max(0.); let upp = b.min(0.8); let ner = (b - 2.2).max(0.).min(1.5); forst + 1.0 * upp * upp + 1.6 * (b - 0.8).max(0.).min(1.4) + 1.6 * ner - 0.533 * ner * ner
    }
    fn snurran(&self, s: f64) -> &'static SakTal { &VIND[((self.varv(s) * 24.).round() as i64).rem_euclid(24) as usize] }
    /// diademets hjärtan guppar: ett tag för varje steg och för varje nick
    fn hjartan(&self, s: f64) -> [f64; 2] {
        let steg = (0..6).map(|i| 0.3 + 0.5 * i as f64).filter(|&a| a < IN_4X); let nick = [NICK + 0.2, NICK + 0.75, TAR_AV[0]].into_iter();
        let (mut a, mut b) = (0., 0.); for c in steg.chain(nick) { let k = if c > NICK { 30. } else { 22. }; a += k * guppar(s - c, 0.); b += k * guppar(s - c, 0.9); } [kl(-30., 14., a), kl(-14., 30., b)]
    }
    /// dukens hörn: hur mycket som syns av de tre, 0–1
    fn hornen(&self, m: &M, t: f64) -> [f64; 3] { let s = t - m.t0("f2"); std::array::from_fn(|i| if s < 0. || t >= m.t0("g5") + 0.3 { 0. } else { let u = s - HORN_UT[i]; e(u, 0., 0.16) * (1. + 0.25 * puls(u, 0.08, 0.4)) * HORN_IN.get(i).map_or(1., |&a| 1. - e(s, a, a + 0.12)) }) }

    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // kämpar sig in med små steg, framåtlutad och blåsande. Slutar blåsa, och halsduken faller ner
            "a1" => { let (x, (f, mut p)) = tassar(s, UTE_H, HEMMA, 3.0, 74., star_fp(-0.45 * (1. - e(s, 2.9, 3.2)), [0., 0.], t)); let bl_ = 1. - e(s, 3.05, 3.2); p.bas.luta -= 11. * (1. - e(s, 2.85, 3.2)); let undrar = stund(s, 5.1, 6.6, 0.2);
                let fp = min(min((f, p), "jatteglad", e(s, 3.4, 3.55) * (1. - e(s, 5.0, 5.15))), "klurig", undrar); let fp = blaser(ser(ser(fp, [-10., 0.], bl_), [9., -12.], undrar), 0.7 * bl_, bl_ * (0.75 + 0.25 * sv(s, 1.1))); (x, vinka(fp, s - 3.7, stund(s, 3.7, 4.9, 0.25)), None) }
            // rusar tvärs över med duken som mantel, kommer tillbaka och bromsar. Duken stannar inte
            "1x" => { if (1.35..1.8).contains(&s) { return Some(None); } let ner = e(s, 3.0, 3.5);
                let (x, fp) = if s < 1.4 { springer(s, UTE_V, UTE_H, 1.35, 0., None, t) } else { springer(s - 1.8, UTE_H, HEMMA, 1.15, 0.55, None, t) };
                let brom = stund(s, 2.45, 3.45, 0.2); let letar = stund(s, 3.55, 5.85, 0.12); let tittut = e(s, AV_D + 0.2, AV_D + 0.35);
                let fp = min(min(min(fp, "jatteglad", 1. - e(s, 3.3, 3.45)), "overraskad", letar), "jatteglad", tittut); let hall = e(s, 6.5, 6.95);
                let (f, mut p) = ser(ser(fp, [0., -13.], brom * (1. - ner)), [-13., -9.], stund(s, 3.4, I_HANDEN, 0.15)); p.bas.luta += 9. * puls(s, 2.6, 3.2); p.bas.upp += 0.5 * brom; if s >= 1.8 { p.bas.gang *= 1. - brom; } let fp = arm(arm((f, p), 0, 56., brom), 1, 56., brom);
                if hall > 0. { let (f, mut p) = haller(fp, 50. - 8. * puls(s, I_HANDEN - 0.05, I_HANDEN + 0.35), hall, v); let har = s >= I_HANDEN; if !har { p.bas.hall[0] = 0.; } fniss(&mut p, s, stund(s, 7.5, 8.6, 0.2)); return Some(Some((x, (f, p), har.then_some(&DUK)))); } (x, fp, None) }
            // in på tå bakom raden, jättestolt
            "2x" => { let u = s - 3.1; if u < 0. { return Some(None); } let fp = min(star_fp(-0.3 * (1. - e(u, 2.0, 2.3)), [0., 0.], t), "mallig", 1.); let (x, fp) = tassar(u, UTE_H, HEMMA, 2.3, 88., fp); let (f, mut p) = haller(ser(fp, [-7., 6.], stund(u, 0.4, 2.2, 0.2)), 50. + 2. * sv(s, 0.8), 1., v); p.bas.strack += 0.035; (x, nickar((f, p), u - 2.6, 1.0, 2.), Some(&DOMINO)) }
            // blåser lite, blåser mycket, och så blåser den tillbaka
            "3x" => { let sats = stund(s, 0.3, 1.0, 0.2) + stund(s, 2.2, 3.35, 0.4); let ut = stund(s, 0.9, 1.4, 0.08) + stund(s, 3.25, 4.0, 0.1); let mot = stund(s, 0.2, 1.5, 0.2) + stund(s, 2.1, 4.2, 0.2); let k = stund(s, 3.8, 6.4, 0.2); let slut = e(s, 6.5, 6.65);
                let fp = min(min(star_fp(-0.55 * mot.min(1.), [0., 0.], t), "overraskad", stund(s, 3.7, 6.5, 0.12)), "jatteglad", slut); let (f, mut p) = haller(blaser(ser(fp, [-13., -5.], (1. - slut) * e(s, 0., 0.2)), sats.min(1.) * (1. - ut), ut), 50. + 1.6 * sv(s, 9.) * k, 1., v + 1.5 * sv(s, 8.) * k);
                let mut f = f; f.lock = mix2(f.lock, [0.62; 2], k); p.bas.oron = [p.bas.oron[0] + 24. * k + 3. * sv(s, 5.) * k, p.bas.oron[1] + 24. * k + 3. * sv(s + 0.1, 5.) * k]; p.bas.luta += 4. * sats.min(1.) - 6. * ut + 9. * k; fniss(&mut p, s, stund(s, 6.9, 8.1, 0.2)); (HEMMA, (f, p), Some(self.snurran(s))) }
            // ser på den, bär ut den, kommer tillbaka
            "3g" => { let led = 1. - e(s, 3.9, 4.05); if s < 0.8 { (HEMMA, haller(ser(min(star_fp(-0.2, [0., 0.], t), "ledsen", 1.), [-11., -4.], 1.), 50., 1., v), Some(&VIND[0])) }
                else if s < 2.5 { let (x, fp) = springer(s - 0.8, HEMMA, UTE_V, 1.7, 0., Some(v), t); (x, min(fp, "ledsen", 1. - e(s, 1.6, 1.75)), Some(&VIND[0])) }
                else if s < 2.8 { return Some(None); } else { let (x, fp) = springer(s - 2.8, UTE_V, HEMMA, 1.5, 0.5, None, t); let (f, mut p) = min(fp, "jatteglad", 1. - led); p.bas.strack += 0.05 * puls(s, 4.5, 4.9); p.bas.lyft -= 22. * bage(s, 4.55, 4.85); (x, (f, p), None) } }
            // skrider in med diademet på hjässan. Väntar tills det är stilla, nickar, och så börjar det om
            "4x" => { let (x, fp) = tassar(s, UTE_H, HEMMA, IN_4X, 112., min(star_fp(-0.35 * (1. - e(s, 2.7, 3.0)), [0., 0.], t), "mallig", 1. - e(s, 3.4, 3.5))); let vantar = stund(s, 3.4, NICK - 0.1, 0.12); let oj = stund(s, NICK + 1.0, NICK + 1.7, 0.1); let glad = e(s, NICK + 1.7, NICK + 1.85);
                let fp = nickar(ser(min(min(fp, "overraskad", oj), "jatteglad", glad), [6. * sv(s, 0.35), -13.], vantar.max(oj)), s - NICK, 1.1, 2.); let upp = stund(s, 7.75, TAR_AV[1] + 0.02, 0.4); let k = e(s, 7.75, 8.15); let har = s >= TAR_AV[1];
                if k > 0. { let (f, mut p) = haller(fp, 50. + 34. * upp, k, v); if !har { p.bas.hall[0] = 0.; } (x, (f, p), har.then_some(&DIADEM)) } else { (x, fp, None) } }
            // kör in med dynan som ratt: svänger, tutar mot magen, nickar. Och var är resten av bilen?
            "5x" => { let g = 32. * (stund(s, 0.4, 1.7, 0.4) - stund(s, 2.7, 3.7, 0.35)) + 3. * sv(s, 7.) * stund(s, 0., 3.9, 0.3); let tryck = stund(s, PIP_5X - 0.12, PIP_5X + 0.4, 0.12); let letar = stund(s, 7.0, 8.7, 0.15); let glad = e(s, 8.7, 8.85);
                let (x, fp) = tassar(s, UTE_V, HEMMA, 2.6, 84., star_fp(0.3 * (1. - e(s, 2.3, 2.6)), [0., 0.], t)); let fp = min(min(min(fp, "jatteglad", 1. - e(s, 5.5, 5.6)), "mallig", stund(s, 5.6, 7.0, 0.1)), "overraskad", letar); let fp = min(fp, "jatteglad", glad); let blick = lin(s, &[(7.0, 0.), (7.2, -1.), (7.7, -1.), (7.9, 1.), (8.4, 1.), (8.7, 0.)]);
                let fp = nickar(ser(ser(fp, [13. * blick, 13.], letar), [0.4 * g.clamp(-32., 32.), 0.], stund(s, 0.4, 3.8, 0.2)), s - 5.8, 1.0, 2.); let sn = g.to_radians().sin(); let (f, mut p) = fram_haller(fp, [PA_MAGEN - RATT_R * sn, 0.], 0., true); p.hand2 = [-2. * RATT_R * (1. - g.to_radians().cos()), 2. * RATT_R * sn]; p.sak_v = g;
                p.bas.luta += 0.3 * g + 6. * blick * letar; p.bas.rikt += 0.5 * blick * letar; p.bas.arm_y += 14. * tryck; p.bas.strack -= 0.035 * tryck; p.bas.bred += 0.03 * tryck; fniss(&mut p, s, stund(s, 8.8, 9.6, 0.15)); (x, (f, p), Some(&DYNA)) }
            // hörnen: petar in det första, petar in det andra, och låter det tredje vara
            "f2" => { let x = lin(s, &[(0., HEMMA), (2.55, HEMMA), (2.95, 1130.), (3.85, 1130.), (4.3, 950.), (7.3, 950.)]); let oj = stund(s, 2.45, 2.95, 0.1) + stund(s, 3.75, 4.3, 0.1) + stund(s, 5.2, 6.0, 0.1); let slut = e(s, 6.0, 6.15); let petar = stund(s, 2.95, 3.6, 0.22) + stund(s, 4.35, 5.0, 0.22);
                let fp = min(min(min(m.pa_vaskan(1., t), "jatteglad", stund(s, 1.7, 2.45, 0.12)), "overraskad", oj), "jatteglad", slut); let (f, mut p) = ser(fp, [-13., mix(13., 10., e(s, 5.1, 5.3))], e(s, 2.4, 2.5) * (1. - stund(s, 6.5, 7.3, 0.15)));
                let i = if s < 3.8 { 0 } else { 1 }; p.rack[0] = petar; p.mal[0] = [(VX + HORN_X[i] + 26. - x) / ES + 512., (SKARV_Y + 14. - MARK) / ES + ella::FOTTER]; p.bas.luta -= 8. * petar; p.bas.strack -= 0.03 * petar + 0.03 * puls(s, HORN_IN[0] - 0.1, HORN_IN[0] + 0.2) + 0.03 * puls(s, HORN_IN[1] - 0.1, HORN_IN[1] + 0.2);
                for i in 0..2 { p.bas.ben[i] += [9., -9.][i] * sv(s - 2.55, 2.4) * (stund(s, 2.55, 2.95, 0.1) + stund(s, 3.85, 4.3, 0.1)); } fniss(&mut p, s, stund(s, 6.2, 7.1, 0.15)); (x, (f, p), None) }
            // motorns steg, fast från platsen vid väskan
            "f3" => { let sl = m.slag_vid(t).0; let (x, fp, sak) = m.steget(t, sl, s)?; (x - 300. * (1. - e(s, 0.1, 1.6)), fp, sak) }
            // ser upp på molnen, letar åt båda håll, och tänker på vindsnurran
            "g2" => { let upp = stund(s, 0.2, 2.2, 0.2); let ledsen = e(s, 4.7, 4.85); let bl_ = lin(s, &[(2.3, 0.), (2.7, -1.), (3.3, -1.), (3.7, 1.), (4.4, 1.), (4.7, 0.)]); let fp = min(min(min(star_fp(0.4 * bl_, [0., 0.], t), "jatteglad", 1. - e(s, 2.2, 2.35)), "klurig", stund(s, 2.35, 4.7, 0.12)), "ledsen", ledsen);
                let (f, mut p) = ser(ser(ser(fp, [8., -13.], upp), [13. * bl_, 1.], bl_.abs()), [0., 11.], ledsen); let vag = 1.; p.bas.luta += 2.2 * sv(s, 0.5) * vag; p.bas.oron = [p.bas.oron[0], p.bas.oron[1] + 8. + 4. * sv(s, 2.2)]; (AX, (f, p), None) }
            "g5" => { let k = UPP.iter().enumerate().map(|(i, &a)| [0.7, 0.35, 1., 0.7][i] * stund(s, a + 0.15, a + SVAV + 0.45, 0.2)).sum::<f64>(); let fp = min(star_fp(0.35 * k, [0., 0.], t), "jatteglad", 1.); (B0 + AX, ser(fp, [13. * k, 7. * k], k.min(1.)), None) }
            // ett skutt upp på dynan, pip! Sedan snöret i handen
            "g6" | "g7" | "h2" => { let u = if id == "g6" { kl(0., 1., (s - 0.35) / (SITTER - 0.35)) } else { 1. }; let (f, p) = satta_sig(&param("glad"), &p0(), if id == "g6" { 1.1 * (s - 0.3) } else { 9. }, 0.75, false); let mut fp = (blinka(f, t), p);
                let duns = if id == "g6" { puls(s, SITTER, SITTER + 0.4) } else if id == "g7" { puls(s, LYFT[1], LYFT[1] + 0.45) + puls(s, EN_TILL[1], EN_TILL[1] + 0.4) } else { 0. }; let luft = self.luften(id, s);
                match id { "g6" => { let stel = stund(s, SITTER, 1.75, 0.08); let ser_ = e(s, STIGER[0] + 0.2, STIGER[0] + 0.5); fp = min(min(fp, "overraskad", stel), "jatteglad", e(s, 1.75, 1.9)); fp = ser(fp, [13., mix(4., -14., e(s, STIGER[0] + 0.2, STIGER[1]))], ser_); fp.1.bas.rikt += 0.2 * ser_; }
                    "g7" => { let oj = stund(s, 0.55, 3.3, 0.1); let titt = stund(s, 3.7, 7.1, 0.12); fp = min(min(fp, "jatteglad", 1. - oj), "overraskad", oj); if titt > 0. { fp = min(fp, "klurig", stund(s, 3.7, EN_TILL[0] + 0.1, 0.12)); } fp = ser(ser(fp, [12., -13.], stund(s, 0., 2.0, 0.1)), [0., 0.], titt); fniss(&mut fp.1, s, stund(s, 5.5, 6.9, 0.2)); }
                    _ => { fp = min(fp, "jatteglad", 1.); fp = bas(fp, |f, p| R.vinka(f, p, s - 0.5, stund(s, 0.5, 5.9, 0.4), 0)); } }
                let haller_ = if id == "g6" { e(s, 1.6, 2.0) } else { 1. }; let (f, mut p) = arm(fp, 1, SNORE_H + 3. * sv(t, 0.6) + 14. * luft.min(1.), haller_); p.golv = vec![(SITT * u + 230. * 4. * u * (1. - u) * if id == "g6" { 1. } else { 0. } + 150. * luft) / ES, (SITT * u) / ES, 0.35];
                for i in 0..2 { p.bas.ben[i] += [1., -1.][i] * 24. * sv(s, 2.8) * luft.min(1.) * if id == "g7" && s < 4. { 1. } else { 0. }; } p.bas.strack -= 0.07 * duns - 0.02 * luft; p.bas.bred += 0.05 * duns; (B0 + mix(AX + 40., DUKX, if id == "g6" { u } else { 1. }), (f, p), None) }
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
    /// hur högt älgen lyfter från dynan, 0–1
    fn luften(&self, id: &str, s: f64) -> f64 { if id != "g7" { return 0.; } let u = kl(0., 1., (s - LYFT[0]) / (LYFT[1] - LYFT[0])); let hang = e(u, 0., 0.35) * (1. - kl(0., 1., (u - 0.72) / 0.28).powi(2)); hang * (1. + 0.12 * sv(s, 1.6)) + 0.5 * bage(s, EN_TILL[0], EN_TILL[1]) }
    /// var draken är (korset), från B0
    fn drakens_plats(&self, t: f64, id: &str, s: f64) -> ([f64; 2], f64) {
        let uppe = [2020. + 26. * sv(t, 0.21), -40. + 20. * sv(t, 0.33)]; let nere = [KX, MARK + 8. - 723. * 0.78];
        match id { "g5" => (nere, 0.), "g6" => { let u = e(s, STIGER[0], STIGER[1]); (kurva(nere, uppe, u, -40.), 0.02 + u) } "g7" => { let k = stund(s, 0.45, LYFT[1], 0.4); ([uppe[0] + 60. * k, uppe[1] - 60. * k], 1.) } _ => (uppe, 1.) }
    }
}
const PA_MAGEN: f64 = 50.;                // rattens höjd framför magen
const SNORE_H: f64 = 60.;                 // handen med snöret
const SKARV_Y: f64 = V_MARK - (V_FOT - SKARV) * VS;

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-ut-i-blasten", "04-kritan-ritar-en-bokstav", "05-bokstaven-de", "06-bara-saker-pa-de-far-folja", "07-vad-ar-det-som-fladdrar", "08-var-ar-de", "09-tittut-de", "10-en-duk", "11-borjar-duk-pa-de", "12-ja-duk-borjar-pa-de", "13-duken-ligger-i-vaskan", "14-vad-hamtar-algen-nu", "15-titta-alla-brickor-ramlar", "16-ett-domino", "17-borjar-domino-pa-de", "18-ja-domino-borjar-ocksa-pa", "19-dominot-ligger-i-vaskan", "20-var-blaser-det-ifran", "21-en-vindsnurra", "22-oj-nu-blaser-det-pa-algen", "23-borjar-vindsnurra-pa-de", "24-nej-vindsnurra-borjar-pa-ve", "25-vindsnurran-far-stanna", "26-vad-fattas-har", "27-ar-de-stilla-nu", "28-ett-diadem", "29-diadem-borjar-pa-de", "30-diademet-ligger-i-vaskan", "31-och-vad-fattas-har", "32-vad-ar-det-som-piper", "33-kor-algen-bil", "34-det-ar-ju-en-dyna", "35-dyna-borjar-pa-de", "36-dynan-ligger-i-vaskan", "37-vad-ligger-i-vaskan", "38-duk", "39-domino", "40-diadem", "41-dyna", "43-alla-borjar-pa-de", "44-vaskan-ar-full", "45-nu-gar-algen-upp-pa-kullen", "46-framme", "47-har-blaser-det", "48-men-vad-ska-algen-leka-med", "49-vindsnurran-ar-ju-hemma", "50-kritan-ritar-nagot-pa-de", "51-hmm", "52-vad-blir-det", "53-en-drake", "54-drake-borjar-pa-de", "55-tack-kritan", "38-duk", "39-domino", "40-diadem", "56-och-en-dyna", "57-sa-hogt-draken-flyger", "58-oj-algen-flog-ocksa", "59-bokstaven-de", "38-duk", "39-domino", "40-diadem", "41-dyna", "42-drake", "43-alla-borjar-pa-de", "60-hej-da-algen", "61-hej-da-de"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("2i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("3a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("3g", 3.4, "alg-hmpf/alg-hmpf-1", 0.62), ("4i", 0.5, "alg-hihi/alg-hihi-2", 1.01), ("f2", 3.6, "alg-suck/alg-suck-2", 1.06)];

impl Bokstav for D {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-d", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id { "1f" => Some([1120., 500., 1.35]), "2f" => Some([1150., 480., 1.5]), "2b" => Some([760., 560., 1.3]), "3f" => Some([1150., 480., 1.5]), "4x" | "5x" => Some([1200., 560., 1.3]), "f2" => Some([800., 590., 1.2]), "g5" => Some([B0 + 960., 545., 0.8]), "g6" | "g7" | "h2" => Some([B0 + 1440., 475., 0.74]), _ => None }
    }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { if t >= m.t0("g5") - 1e-4 { B0 + 130. } else { m.vaskan_x(t) } }
    fn lock(&self, m: &M, t: f64) -> f64 { let g = t - m.t0("g5"); if g > -1e-4 { e(g, 0.1, 0.55) } else if m.ute(t) { 0. } else { m.lock(t) } }
    fn small(&self, m: &M) -> Vec<f64> { vec![m.t0("2x") + SISTA_TOCK] }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        let _ = (m, t);
        match id {
            "1b" => Min { blick: Some(-0.8), ..Min::default() },
            "1x" => { let vick = stund(s, PA_D + 0.7, AV_D, 0.2); Min { blick: Some(if s < 1.4 { -0.9 + 1.8 * s / 1.35 } else if s < PA_D { 0.9 } else { 0.3 }), hopp: -20. * puls(s, PA_D - 0.02, PA_D + 0.35), vick: 11. * sv(s, 1.7) * vick, blundar: (AV_D + 0.15..AV_D + 0.3).contains(&s) || (AV_D + 0.45..AV_D + 0.57).contains(&s), ..Min::default() } }
            "2x" => Min { blick: Some(if s < 3.3 { 0.9 - 0.9 * e(s, FALLER, SISTA_TOCK) } else { 0.6 }), ..Min::default() },
            "3b" => Min { blick: Some(-0.8), vick: 3. * sv(s, 1.2), ..Min::default() },
            "3x" => Min { kisar: 0.5 * stund(s, 4., 6.4, 0.2), ..Min::default() },
            "4b" => Min { blick: Some(1.0), hopp: 24. * e(s, 0.3, 0.8), ..Min::default() },
            "4x" => { let [a, b] = self.hjartan(s); Min { hopp: 24. * (1. - e(s, 0.2, 0.6)) + 0.8 * (a + b).abs() * if s < TAR_AV[0] { 1. } else { 0. }, vick: 0.5 * a, ..Min::default() } }
            "5b" => Min { blick: Some(-0.8), hopp: 26. * (puls(s, 1.5, 1.75) + puls(s, 1.95, 2.2)), ..Min::default() },
            "g6" | "g7" | "h2" => Min { blick: Some(0.8), ..Min::default() },
            _ => Min::default(),
        }
    }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i {
            1 => [70. * (4. * PI * u).sin() * k, -40. * k, 170. * u + 20. * (4. * PI * u).sin() * k],        // singlar från sida till sida
            2 => [0., 0., 150. * u],
            4 => [-20. * k, -30. * k, 170. * u - 24. * k],
            _ => [0., -30. * k, 170. * u + 7. * (6. * PI * u).sin() * k],                                    // svävar som en bricka
        }
    }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        if s <= 0. { return [0.; 3]; } let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid));
        match i { 1 => [0., 0., 4. * ut(1.6, 1.0)], 2 => [0., 0., -7. * puls(s, 0.2, 0.6)], 4 => [0., -8. * ut(2.1, 1.3).abs(), 7. * ut(2.1, 1.3)], _ => [0., 0., 3. * ut(2.4, 0.7)] }
    }
    fn landljud(&self, _m: &M, _i: usize) -> Option<(&'static str, f64)> { None }

    /// halsduken blåser, och diademet sitter på hjässan
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let [th, vag] = self.vinden(m, t); let (sl, s) = m.slag_vid(t);
        svgr!(<g>{plagg}{anden(ctx, th, 4. + vag, t)}{(sl.id == "4x" && s < TAR_AV[0]).then(|| diademet(ctx, self.hjartan(s), 14. * puls(s, NICK, NICK + 0.5)))}</g>)
    }
    /// duken över bokstaven, och draken större i samlingen
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let s = t - m.t0("1x"); if (PA_D..AV_D).contains(&s) { let k = 105. / 236.; let d = puls(s, PA_D, PA_D + 0.4); let ner = e(s, AV_D - 0.3, AV_D); let v = 5. * sv(s, 1.7) * stund(s, PA_D + 0.7, AV_D, 0.2) + 16. * ner;
            return ctx.get_image("duk-klump.png").map(|im| svgr!(<g transform={format!("translate({:.2} {:.2}) rotate({v:.2}) scale({:.4} {:.4}) translate(-301 -243)", 30. * ner, 46. * ner, k * (1. + 0.1 * d), k * (1. - 0.12 * d))}><image href={im.href()} width="604" height="531" /></g>)).unwrap_or_else(Svgr::empty); }
        if (AV_D..AV_D + 0.42).contains(&s) { return svgr!(<g transform="translate(-195 -180)">{self.glider(m, ctx, t, s)}</g>); }      // framför märket så länge den ligger över det
        storre(m, ctx, t, "drake-kort.png", [489., 752.], 198., 101.)
    }
    /// duken i luften: från ryggen till bokstaven, och ner i handen
    fn over<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let s = t - m.t0("1x"); let mitt = |[x, y]: [f64; 2], k: f64, th: f64, vag: f64| { let g = th.to_radians(); duken(ctx, [x - 237. * k * g.sin(), y - 237. * k * g.cos()], k, th, vag, t) };
        if (LOSS + 0.28..PA_D).contains(&s) { let u = (s - LOSS) / (PA_D - LOSS); return mitt(self.flyger(u), mix(0.9, 0.5, u), mix(80., 0., e(u, 0.2, 1.)), 16.); }
        if (AV_D + 0.42..I_HANDEN).contains(&s) { return self.glider(m, ctx, t, s); }
        Svgr::empty()
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); let hand = m.f.ting[2].hand;
        match id {
            "a1" => { for i in 0..5 { let a = 0.35 + 0.55 * i as f64; let u = (s - a) / 0.75; if (0. ..1.).contains(&u) { let x = m.algen(t).map_or(HEMMA, |q| q.0); l.fram.push(puffen([x - 95., 555.], [x - 330., 585.], u, 0.85)); } } }
            "1x" => { if let Some((x, _, _)) = m.algen(t) { if s < 1.4 { l.mellan.push(duken(ctx, [x + 30., 610.], 0.98, -82., 15., t)); } else if s < LOSS { l.mellan.push(duken(ctx, [x - 30., 610.], 0.98, 82., 15., t)); } }
                if (LOSS..LOSS + 0.28).contains(&s) { let u = (s - LOSS) / (PA_D - LOSS); let k = mix(0.98, 0.5, u); let [x, y] = self.flyger(u); l.mellan.push(duken(ctx, [x - 237. * k, y - 40. * k], k, mix(82., 0., e(u, 0.2, 1.)), 16., t)); } }
            "2x" => { let v = raden(s); for i in (0..N).rev() { let [x, y] = brickans_plats(i); let [b, h] = BRICKA; let sin = v[i].to_radians().sin(); l.mellan.push(m.skugga(x + b / 2. - h * sin * 0.5, y - 1., b * 0.6 + h * sin * 0.5, 7., 0.13));
                l.mellan.push(ctx.get_image("bricka-sned.png").map(|im| svgr!(<image href={im.href()} x={x} y={y - h} width={b} height={h} transform={format!("rotate({:.2} {x:.2} {y:.2})", -v[i])} />)).unwrap_or_else(Svgr::empty)); } }
            "3x" => { let mun = [HEMMA - 215., 545.]; for (a, b) in [(0.9, 0.7), (3.25, 1.0), (3.6, 1.0)] { let u = (s - a) / 0.75; if (0. ..1.).contains(&u) { l.mellan.push(puffen(mun, [hand[0] + 5., hand[1] - 100.], u, b)); } }
                for i in 0..6 { let u = (s - 4.0 - 0.38 * i as f64) / 0.85; let y = [-150., 120., -60., 170., -110., 60.][i]; if (0. ..1.).contains(&u) { l.mellan.push(puffen([hand[0] + 60., hand[1] + 0.3 * y], [HEMMA + 420., 470. + y], u, 1.1)); } } }
            // från hjässan till handen: riggens diadem tonas över i sakens bild på vägen, inget byte i ett klipp
            "4x" if s >= TAR_AV[0] && s < TAR_AV[1] => { let u = e(s, TAR_AV[0], TAR_AV[1]); let tg = &m.f.ting[3]; let [x, y] = kurva([HEMMA - 2., MARK + (190. - ella::FOTTER) * ES], tg.hand, u, 60.); let o = e(u, 0.25, 0.6); let v = tg.v * u;
                l.fram.push(svgr!(<g opacity={1. - e(u, 0.45, 0.7)} transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({ES}) translate(-510 -190)")}>{diademet(ctx, self.hjartan(s), 0.)}</g>));
                l.fram.push(svgr!(<g opacity={o}>{sakbild(ctx, tg, x, y, mix(0.37, 0.42, u) * 660. * ES, v, [1., mix(0.8, 1., u)])}</g>)); }
            "f2" | "f3" => l.mellan.push(self.hornen_ut(m, ctx, t)),
            _ => {}
        }
        l
    }

    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { let x0 = if t < m.t0("g5") - 1e-4 { 0. } else { B0 }; svgr!(<g>{kullen(ctx, t, x0)}{loven(ctx, t, x0)}</g>) }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); let ny = t >= m.t0("g5") - 1e-4;
        if !ny { l.mellan.push(self.hornen_ut(m, ctx, t)); l.fram.extend(tuvor(ctx, t, 0.)); return l; }
        if t < m.t0("g5") + 0.3 { l.mellan.push(self.hornen_ut(m, ctx, t)); }
        let g5 = t - m.t0("g5"); let (d, uppe) = self.drakens_plats(t, id, s); let i_luften = uppe > 0.;
        // draken: ståendes i gräset, och sedan i sitt snöre
        if !i_luften { let b = 489. * 0.78; l.bak.push(m.skugga(B0 + KX, MARK + 13., b * 0.46, 11., 0.12)); l.bak.push(star_bild(ctx, "drake.png", [489., 985.], B0 + KX, MARK + 8., b)); }
        else { let [dx, dy] = [B0 + d[0], d[1]]; let k = mix(0.78, 0.6, e(uppe, 0.1, 1.));
            if let Some((x, (_, p), _)) = m.algen(t) { let hand = [x + SNORET[0], MARK + SNORET[1] - p.golv.first().unwrap_or(&0.) * ES]; let k_ = e(uppe, 0.1, 0.3).max(if id == "g6" { 0. } else { 1. }); let sp = if id == "g7" { stund(s, 0.4, LYFT[1], 0.15) } else { 0. };
                l.bak.push(svgr!(<path d={format!("M{:.1} {:.1} Q{:.1} {:.1} {dx:.1} {dy:.1}", hand[0], hand[1], (hand[0] + dx) / 2. + 20., (hand[1] + dy) / 2. + 90. * (1. - sp))} fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity={k_} />)); }
            l.bak.push(draken(ctx, [dx, dy], k, (14. + 6. * sv(t, 0.4) + 3. * sv(t, 1.1)) * e(uppe, 0.02, 0.4))); }
        // duken breder ut sig i luften och lägger sig på gräset
        let a = g5 - UPP[0]; const DB: f64 = 960.; const DY: f64 = 1026.; let dh = DB * 300. / 1240.;
        if a > 0. { let u = kl(0., 1., a / 1.3); let [x, y] = kurva([B0 + 130., MARK - 150.], [B0 + DUKX, DY], u, 520.);
            if u < 0.42 { let r = duken(ctx, [x, y - 110. * mix(0.3, 1., u / 0.42)], mix(0.28, 0.95, u / 0.42), 40. * (1. - u / 0.42) + 20., 20., t); if u < 0.16 { l.i_vaskan.push(r); } else { l.mellan.push(r); } }      // bakom älgen: ansiktet syns hela tiden
            else { let w = (u - 0.42) / 0.58; let sy = mix(3.0, 1., e(w, 0., 1.)) * (1. + 0.12 * puls(a, 1.25, 1.6)); let sk = mix(0.55, 1., e(w, 0., 0.8)); let b = bild(ctx, "duk-mark.png", [1240., 300.], x, y, DB * sk, 5. * sv(a, 1.4) * (1. - w), [1., sy], 1.); if u >= 1. { l.mellan.push(svgr!(<ellipse cx={B0 + DUKX} cy={DY + dh / 2. - 4.} rx={DB * 0.49} ry="12" fill="#3E7A3A" opacity="0.16" />)); } l.mellan.push(b); } }
        for (j, i) in [1usize, 3, 4].into_iter().enumerate() { let a = g5 - UPP[j + 1]; if a <= 0. { continue; } let u = kl(0., 1., a / SVAV); let tg = &m.f.ting[i]; let [px, fot, b] = PL[j]; let h = b * tg.wh[1] / tg.wh[0]; let duns = puls(a, SVAV, SVAV + 0.35); let [x, y] = kurva([B0 + 130., MARK - 110.], [B0 + px, fot - h / 2.], u, [330., 560., 470.][j]); let sk = mix(0.7, 1., u);
            let platt = if j == 2 { self.platt(id, s) } else { 1. }; let snurr = [-360., 20. * (PI * u).sin(), -14. * (PI * u).sin()][j] * if j == 0 { u } else { 1. } + if j == 1 { 7. * guppar(a - SVAV, 0.) } else { 0. };
            let q = bild(ctx, &format!("{}.png", tg.bild), tg.wh, x, y + h * (1. - platt) / 2., b, snurr, [sk * (1. + 0.08 * duns) * (1. + 0.12 * (1. - platt)), sk * (1. - 0.1 * duns) * platt], 1.);
            if u < 0.18 { l.i_vaskan.push(q); } else { if u >= 1. { l.mellan.push(m.skugga(B0 + px, fot - 3., b * 0.45, 9., 0.16)); } l.mellan.push(q); } }
        l.fram.extend(tuvor(ctx, t, B0)); l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let bit = |fil: &str, t: f64, vol: f64, langd: f64, fade: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol, "langd": langd, "fadeIn": 0.1, "fade": fade });
        let mut l = vec![bit("sus/sus-1", at("a1", 0.), 0.4, 3.3, 0.4), fx("klad-sus-2", at("a1", 3.2), 0.3)];
        for i in 0..5 { l.push(fx("triceratops-puff-1", at("a1", 0.3 + 0.55 * i as f64), 0.35)); }
        // duken
        l.extend([bit("flagg-fladder/flagg-fladder-1", at("1b", 0.2), 0.7, 1.0, 0.1), bit("flagg-fladder/flagg-fladder-1", at("1b", 1.3), 0.7, 1.0, 0.1), bit("flagg-fladder/flagg-fladder-1", at("1x", 0.1), 0.8, 1.05, 0.1), bit("flagg-fladder/flagg-fladder-1", at("1x", 1.8), 0.8, 1.05, 0.1), fx("skrrrrt-kort-1", at("1x", 2.45), 0.45),
            fx("klad-sus-1", at("1x", LOSS), 0.6), fx("landa-mjuk-2", at("1x", PA_D), 0.8), fx("klad-sus-3", at("1x", AV_D), 0.5), fx("landa-mjuk-1", at("1x", I_HANDEN), 0.5), fx("fniss-5", at("1x", 7.5), 0.5), bit("prassel-tyg/prassel-tyg-1", at("1h", 0.65), 0.6, 0.8, 0.3)]);
        // dominot: noga och långsamt, och så allihop
        l.extend([0.25, 1.05, 1.85].map(|a| fx("klonk-1", at("2b", a), 0.3))); l.extend((0..N).map(|i| fx("klonk-1", at("2x", FALLER + TICK * (i as f64 + 1.)), 0.22 + if i == N - 1 { 0.25 } else { 0. }))); l.extend([fx("klonk-1", at("2h", 0.72), 0.3), fx("klonk-1", at("2h", 0.98), 0.25)]);
        // vindsnurran
        l.extend([fx("svansvift-1", at("3b", 0.3), 0.6), fx("svansvift-2", at("3b", 0.9), 0.6), fx("svansvift-1", at("3b", 1.5), 0.6), fx("triceratops-puff-1", at("3x", 0.8), 0.6), fx("triceratops-puff-2", at("3x", 3.15), 0.7), fx("triceratops-puff-1", at("3x", 3.5), 0.6), json!({ "fil": "assets/ljud/effekter/propeller/propeller-1.m4a", "t": at("3x", 3.3), "vol": 0.3, "langd": 3.4, "fadeIn": 0.6, "fade": 1.0 }), bit("sus/sus-1", at("3x", 3.9), 0.5, 2.5, 0.5), fx("fniss-7", at("3x", 6.9), 0.5)]);
        // diademet: ett boing för varje steg, och igen när älgen nickar
        l.extend((0..6).map(|i| fx(&format!("boing-{}", 1 + i % 4), at("4x", 0.3 + 0.5 * i as f64), 0.22))); l.extend([fx("boing-1", at("4x", NICK + 0.2), 0.32), fx("boing-2", at("4x", NICK + 0.75), 0.32), fx("boing-3", at("4h", 0.75), 0.25), fx("swoosh-1", at("4x", TAR_AV[0]), 0.25)]);
        // dynan: bilen och pipet
        l.extend([bit("moped-leksak/moped-leksak-1", at("5b", 0.15), 0.45, 1.2, 0.3), fx("badanka-pip-2", at("5b", 1.55), 0.35), fx("badanka-pip-2", at("5b", 2.0), 0.35), bit("moped-leksak/moped-leksak-1", at("5x", 0.), 0.45, 2.3, 0.2), bit("moped-leksak/moped-leksak-2", at("5x", 2.2), 0.45, 1.9, 0.4), fx("badanka-pip-2", at("5x", PIP_5X), 0.4), fx("fniss-6", at("5x", 8.8), 0.5), fx("badanka-pip-2", at("5h", 0.75), 0.3)]);
        // dukens hörn
        for a in HORN_UT { l.push(fx("pop-2", at("f2", a), 0.6)); } for a in HORN_IN { l.push(fx("klad-sus-4", at("f2", a - 0.1), 0.4)); } l.push(fx("fniss-8", at("f2", 6.2), 0.5));
        // kullen
        l.push(matta("effekter/vind-host/vind-host-1.m4a", at("g1", 0.), at("h1", -0.3), 0.22, 1.5, 0.8)); l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("g1", 0.), at("h1", -0.3), 0.08, 1.5, 0.8));
        l.extend([fx("lampa-klick-3", at("g5", 0.15), 0.7), bit("flagg-fladder/flagg-fladder-1", at("g5", UPP[0] + 0.1), 0.8, 1.05, 0.15), bit("prassel-tyg/prassel-tyg-1", at("g5", UPP[0] + 1.25), 0.5, 0.7, 0.3), fx("boing-2", at("g5", UPP[1]), 0.35), fx("klonk-1", at("g5", UPP[1] + SVAV), 0.35), fx("boing-3", at("g5", UPP[2]), 0.35), fx("landa-mjuk-3", at("g5", UPP[2] + SVAV), 0.7), fx("boing-4", at("g5", UPP[3]), 0.35), fx("badanka-pip-2", at("g5", UPP[3] + SVAV), 0.35),
            fx("hopp-mjuk-1", at("g6", 0.35), 0.6), fx("badanka-pip-1", at("g6", SITTER), 0.4), fx("swoosh-1", at("g6", STIGER[0]), 0.35), bit("vind-hatt/vind-hatt-1", at("g7", 0.3), 0.45, 2.2, 0.5), fx("badanka-pip-2", at("g7", LYFT[1] + 0.02), 0.5), fx("badanka-pip-2", at("g7", EN_TILL[1] + 0.02), 0.5), fx("fniss-5", at("g7", 5.5), 0.5), matta("effekter/vind-host/vind-host-1.m4a", at("h2", 0.), m.langd, 0.2, 0.6, 1.5)]);
        l
    }
}
/// handen med snöret, från älgens x och marken
const SNORET: [f64; 2] = [300., -330.];
impl D {
    /// duken glider av bokstaven och ner i handen
    fn glider<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, s: f64) -> Svgr<'a> {
        let u = (s - AV_D) / (I_HANDEN - AV_D); let w = e(u, 0., 1.); let v = m.f.ting[0].v; let sving = (3. * PI * u).sin() * (1. - u); let k = mix(0.5, 0.52 * 0.97, w); let th = mix(8., -v, w) + 26. * sving; let g = th.to_radians();
        let [x, y] = kurva([232., 236.], m.f.ting[0].hand, w, -70.); duken(ctx, [x - 237. * k * g.sin(), y + 26. * sving - 237. * k * g.cos()], k, th, 12. * (1. - u) + 2., t)
    }
    fn flyger(&self, u: f64) -> [f64; 2] { kurva([HEMMA + 170., 590.], [195., 180.], u, 250.) }
    /// dynan plattas till under älgen
    fn platt(&self, id: &str, s: f64) -> f64 { match id { "g5" => 1., "g6" => mix(1., 0.62, e(s, SITTER - 0.05, SITTER + 0.08)) - 0.08 * puls(s, SITTER, SITTER + 0.4), "g7" => mix(0.62, 0.8, self.luften(id, s).min(0.4) / 0.4) - 0.1 * (puls(s, LYFT[1], LYFT[1] + 0.45) + puls(s, EN_TILL[1], EN_TILL[1] + 0.4)), _ => 0.62 } }
    /// hörnen av duken i väskans skarv: de glider ut under locket och fladdrar lite
    fn hornen_ut<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let k = self.hornen(m, t); let x0 = self.vaskan_x(m, t); let ute = m.ute(t) || t > m.t0("f3");
        let v: Vec<Svgr<'a>> = (0..3).filter(|&i| k[i] > 0.).filter_map(|i| { let (b, h) = (150., 76.); let x = x0 + HORN_X[i]; let id = format!("skarv-{i}"); let url = format!("url(#{id})"); let sn = if ute { 9. * sv(t, 1.9) } else { 3. * sv(t, 1.1) };
            ctx.get_image("duk-horn.png").map(|im| svgr!(<g><clipPath id={id}><rect x={x - 120.} y={SKARV_Y + 2.} width="240" height="200" /></clipPath><g clip-path={url}><g transform={format!("translate({x:.2} {:.2}) skewX({sn:.2})", SKARV_Y + 2. - h * (1. - k[i]))}><image href={im.href()} x={-b / 2.} y="0" width={b} height={h} preserveAspectRatio="none" /></g></g></g>)) }).collect();
        svgr!(<g>{v}</g>)
    }
}
