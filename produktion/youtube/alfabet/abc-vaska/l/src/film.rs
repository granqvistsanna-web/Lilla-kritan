//! ABC väska L – Älgen ska ut och flyga, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-l/manus.md.
//! Fem slingor (lyktan som tänds igen, löken som är ett äpple, flygplanet som flyger för lågt, lejonet som ryter, den lilla lastbilen), kullen och luftballongen.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const fn lykta(fil: &'static str) -> SakTal { sak(fil, 422., 700., (211., 660.), (211., 660.), 0.50, None, &[]) }
/// lyktan från släckt till tänd: bytet mellan de fem bilderna är toningen
const LYKTA: [SakTal; 5] = [lykta("lykta-0.png"), lykta("lykta-1.png"), lykta("lykta-2.png"), lykta("lykta-3.png"), lykta("lykta.png")];
const LOK: SakTal = sak("lok.png", 553., 700., (276., 640.), (276., 640.), 0.46, None, &[]);
/// löken framför magen, när den gnuggas
const LOK_MAGE: SakTal = sak("lok.png", 553., 700., (276., 640.), (120., 380.), 0.40, None, &[]);
const fn flyg(fil: &'static str) -> SakTal { sak(fil, 800., 503., (600., 440.), (600., 440.), 0.48, None, &[]) }
/// flygplanet med propellern i fyra lägen: hela bladen, kortare, ännu kortare, från kanten
const FLYG: [SakTal; 4] = [flyg("flygplan.png"), flyg("flygplan-0.png"), flyg("flygplan-1.png"), flyg("flygplan-2.png")];
const fn lejon(fil: &'static str) -> SakTal { sak(fil, 565., 700., (282., 640.), (282., 640.), 0.48, None, &[]) }
const LEJON: [SakTal; 4] = [lejon("lejon.png"), lejon("lejon-v.png"), lejon("lejon-h.png"), lejon("lejon-raah.png")];
const fn bil(fil: &'static str) -> SakTal { sak(fil, 600., 434., (300., 420.), (300., 420.), 0.40, None, &[]) }
const BIL: [SakTal; 4] = [bil("lastbil.png"), bil("lastbil-0.png"), bil("lastbil-1.png"), bil("lastbil-2.png")];

const SLAG: &[Slag] = &[
    // öppningen: flyger in med armarna som vingar
    slag("a1", Sidan, 7.3, &[(3.0, "Hej, älgen!"), (5.1, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska ut och flyga!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven L!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på L får följa med.")]),
    // 1 lyktan går inte att blåsa ut
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 2.8, &[(0.7, "Vad letar älgen efter?")]),
    slag("1c", Sidan, 2.5, &[]),
    slag("1d", Sidan, 2.4, &[(0.4, "En lykta!")]),
    slag("1x", Sidan, 9.8, &[(2.0, "Är den släckt nu?"), (4.2, "Nej! Den tänds igen!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar lykta på L?")]),
    slag("1f", Sidan, 2.7, &[(0.2, "Ja! Lykta börjar på L.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.5, &[(1.4, "Lyktan ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 löken är ett äpple
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 2.8, &[(0.8, "Varför är det så tyst?")]),
    slag("2c", Sidan, 2.5, &[]),
    slag("2x", Sidan, 6.8, &[(1.2, "Är det ett äpple?"), (5.0, "Det är ju en lök!")]),
    slag("2d", Sidan, 4.2, &[(1.9, "Nu rinner ögonen!")]),
    slag("2e", Sidan, 5.2, &[(0.4, "Börjar lök på L?")]),
    slag("2f", Sidan, 3.1, &[(0.2, "Ja! Lök börjar också på L.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Löken ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 flygplanet flyger lägre och lägre
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 2.9, &[(0.7, "Vad är det som surrar?")]),
    slag("3x", Sidan, 8.8, &[(4.9, "Hoppsan! Vad lågt det flyger!")]),
    slag("3d", Sidan, 2.4, &[(0.4, "Ett flygplan!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar flygplan på L?")]),
    slag("3f", Sidan, 3.7, &[(0.3, "Nej. Flygplan börjar på F.")]),
    slag("3g", Sidan, 6.4, &[(1.4, "Flygplanet får stanna hemma.")]),
    // 4 lejonet: vem är det som ryter?
    slag("4q", Uppifran, 2.4, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.4, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 2.9, &[(1.2, "Vem är det som ryter?")]),
    slag("4x", Sidan, 6.6, &[(4.6, "Det är ju älgen!")]),
    slag("4d", Sidan, 2.4, &[(0.4, "Ett lejon!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Lejon börjar på L.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.5, &[(1.4, "Lejonet ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 lastbilen låter jättestor
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.8, &[(1.0, "Oj! Den låter jättestor!")]),
    slag("5x", Sidan, 5.2, &[]),
    slag("5y", Sidan, 2.9, &[(0.5, "En liten, liten lastbil!")]),
    slag("5d", Sidan, 2.4, &[(0.4, "En lastbil!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Lastbil börjar på L.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.5, &[(1.4, "Lastbilen ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: det lyser ur springan
    slag("f1", Uppifran, 9.6, &[(0.3, "Vad ligger i väskan?"), (2.4, "Lykta."), (3.6, "Lök."), (4.8, "Lejon."), (6.0, "Lastbil."), (7.7, "Alla börjar på L!")]),
    slag("f2", Sidan, 7.6, &[(1.8, "Väskan är full.")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu går älgen upp på kullen.")]),
    // kullen
    slag("g1", Sidan, 5.2, &[(3.8, "Framme!")]),
    slag("g2", Sidan, 6.2, &[(0.4, "Men hur ska älgen flyga?"), (4.1, "Flygplanet är ju hemma.")]),
    slag("g3", Sidan, 7.6, &[(0.6, "Kritan ritar något på L."), (3.4, "Hmm."), (5.1, "Vad blir det?")]),
    slag("g4", Sidan, 6.5, &[(0.5, "En luftballong!"), (2.4, "Luftballong börjar på L."), (5.0, "Tack, kritan!")]),
    slag("g5", Sidan, 6.4, &[(0.9, "Lykta."), (2.1, "Lejon."), (3.3, "Lastbil."), (5.0, "Och en lök!")]),
    slag("g6", Sidan, 3.6, &[(0.8, "Nu rinner ögonen igen!")]),
    slag("g7", Sidan, 2.8, &[]),
    // över molnen
    slag("g8", Sidan, 7.6, &[(0.6, "Nu flyger älgen!")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven L."), (2.2, "Lykta."), (3.4, "Lök."), (4.6, "Lejon."), (5.8, "Lastbil."), (7.0, "Luftballong."), (8.6, "Alla börjar på L!")]),
    slag("h2", Sidan, 6.6, &[(0.8, "Hej då, älgen!"), (2.9, "Hej då, L!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-l",
    vagg: "#D8DFF1", golv: "#ECF0F9", list: "#B7C3E2", skugga: "#24365F", farg: "#4FB3E6", linje: "#2E83B4",
    toner: ["abc-l-recept-3/x-glad.m4a", "abc-l-recept-3/x-ja.m4a", "abc-l-recept-3/x-nej.m4a", "abc-l-recept-3/x-hejda.m4a"],
    huvud: [-60., -200., 40., 56.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [241., 139., 533., 404.], plagg_under: false,
    ting: [
        Ting { bild: "lykta", wh: [422., 700.], ord: "lykta", tal: &LYKTA[4], v: -4., ut: -1., hand: [948., 408.], slapp: [925., 401.] },
        Ting { bild: "lok", wh: [553., 700.], ord: "lök", tal: &LOK, v: -4., ut: 1., hand: [950., 429.], slapp: [928., 415.] },
        Ting { bild: "flygplan", wh: [800., 503.], ord: "flygplan", tal: &FLYG[0], v: -6., ut: -1., hand: [869.5, 473.], slapp: [845.5, 461.] },
        Ting { bild: "lejon", wh: [565., 700.], ord: "lejon", tal: &LEJON[0], v: -4., ut: 1., hand: [951., 424.], slapp: [925., 414.] },
        Ting { bild: "lastbil", wh: [600., 434.], ord: "lastbil", tal: &BIL[0], v: -4., ut: -1., hand: [953., 470.], slapp: [932., 458.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[1, 2],
    charm: true, bonk: true, ute_kam: [900., 470., 0.8], vaska_ute: 130., alg_ute: AX,
    ritad: Ritad { bild: "ballong.png", wh: [660., 1106.], skala: 0.88, x: 1500., fot: MARK + 8., ord: "luftballong", kontur: include_str!("../data/ballong-kontur.json"), vanta: [-330., -250.], farg: "#5B4A2E" },
    hopp: &[],      // sakerna hoppar till korgen: de ritas här
};

// ---- måtten ----
const AX: f64 = 740.;                     // älgen på kullen
const B0: f64 = -2900.;                   // starten (g5–g7): samma kulle på en annan plats i världen, så att motorns ballong och älg inte syns
const C0: f64 = 3200.;                    // över molnen (g8, h2)
const BX: f64 = 1250.;                    // ballongen vid starten, från B0
const BK: f64 = 1.5;                      // ballongen: bildpx → världen, när älgen sitter i den
const PASS: [[f64; 3]; 3] = [[1.7, 3.0, 20.], [3.3, 4.6, 118.], [5.0, 6.2, 196.]];      // s in i 3x: flygplanet från, till, och höjden
const LANDAR: [f64; 2] = [6.7, 8.1];      // och så landar det i handen
const SKJUTS: f64 = 0.7;                  // s in i 3g: planet lämnar handen
const SISTA: [f64; 2] = [4.3, 5.5];       // och far förbi en sista gång
const RAAH_4X: [f64; 2] = [2.0, 5.1];     // s in i 4x: lejonet ryter, sedan båda
const HOPP_G2: [f64; 2] = [1.7, 2.9];     // s in i g2: älgen flaxar och hoppar
const UPP: [f64; 4] = [0.5, 1.7, 2.9, 4.2];       // s in i g5: lyktan, lejonet, lastbilen, löken lämnar väskan
const SVAV: f64 = 0.9;
/// lyktan är släckt: slaget, från och till (s in i det)
const MORKT: [(&str, f64, f64); 4] = [("1x", 1.55, 3.7), ("1x", 6.75, 8.5), ("f2", 3.1 + VANTA_F2, 4.9 + VANTA_F2), ("g8", 3.6, 5.3)];
/// skämtet i f2 väntar tills Malin har sagt att väskan är full, och det gör hon när locket är stängt (som i R)
const VANTA_F2: f64 = 1.2;
fn efter_locket(s: f64) -> f64 { if s < 1.75 { s } else { (s - VANTA_F2).max(1.75) } }
const TARA: f64 = 1.5;                    // en tår rinner på så många sekunder

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
/// ett hopp: 0–1–0 som en parabel mellan a och b
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
/// blicken, efter att uttrycket är satt: uttrycket har sin egen blick och skriver annars över den
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
/// munnen som ett litet o när älgen blåser, och kinderna när den tar sats (andas in)
fn blaser((mut f, mut p): Fp, sats: f64, ut: f64) -> Fp {
    let o = sats.max(ut); f.mun = std::array::from_fn(|i| mix(f.mun[i], [15., 14. + 5. * ut, 0., 470.][i], o)); f.streck = mix(f.streck, 0., e(o, 0., 0.3)); f.glad = mix2(f.glad, [0.; 2], o); f.lock = mix2(f.lock, [0.55 * ut; 2], o); f.ogon_s = mix2(f.ogon_s, [1. + 0.12 * sats; 2], o); f.kind = f.kind.max(0.9 * sats);
    p.bas.strack += 0.05 * sats - 0.03 * ut; p.bas.bred += 0.05 * sats; (f, p)
}
fn mix2(a: [f64; 2], b: [f64; 2], k: f64) -> [f64; 2] { [mix(a[0], b[0], k), mix(a[1], b[1], k)] }
/// luftpuffen från a till b: små moln som far i väg och löses upp, u 0–1
fn puffen<'a>(a: [f64; 2], b: [f64; 2], u: f64, k: f64) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = (0..9).filter_map(|i| { let i = i as f64; let q = u * 1.5 - 0.05 * i; if !(0. ..1.).contains(&q) { return None; } let r = 1. - (1. - q) * (1. - q);
        let (nx, ny) = (b[1] - a[1], a[0] - b[0]); let l = (nx * nx + ny * ny).sqrt().max(1.); let d = (12. + 30. * r) * (i * 2.4).sin() * k;
        Some(svgr!(<circle cx={mix(a[0], b[0], r) + nx / l * d} cy={mix(a[1], b[1], r) + ny / l * d} r={(8. + 17. * r + 3. * (i % 3.)) * k} fill="#FFFFFF" stroke="#C4D3EA" stroke-width={3. * k} opacity={0.92 * (1. - e(q, 0.55, 1.))} />)) }).collect();
    svgr!(<g>{v}</g>)
}
/// propellerns läge vid vinkeln v (varv)
fn blad(v: f64) -> usize { match (2. * PI * v).cos().abs() { c if c > 0.87 => 0, c if c > 0.57 => 1, c if c > 0.2 => 2, _ => 3 } }
/// flygplanet i luften, med den suddiga skivan där propellern snurrar
fn planet<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], v: f64, b: f64, varv: f64, full: f64) -> Svgr<'a> {
    let k = b / 800.;
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({k:.4}) translate(-400 -251)")}>{ctx.get_image(FLYG[blad(varv)].fil).map(|im| svgr!(<image href={im.href()} width="800" height="503" />))}
        <ellipse cx="758" cy="231" rx="24" ry="150" fill="#FFFFFF" opacity={0.42 * full} /></g>)
}
const PLAN_B: f64 = 800. * 0.48 * ES;

// ---- i älgens rigg ----
/// mössans lappar hänger bakom kanten och fladdrar utåt: grader [vänster, höger]
fn mossan<'a>(ctx: &FFramesContext<'a, '_>, [v, h]: [f64; 2], plagg: Svgr<'a>) -> Svgr<'a> {
    let [x, y, b, ho] = FILM.plagg; let lapp = |namn: &str, g: f64, px: f64| ctx.get_image(namn).map(|im| svgr!(<g transform={format!("rotate({g:.2} {px} 320)")}><image href={im.href()} x={x} y={y} width={b} height={ho} /></g>));
    svgr!(<g>{lapp("lapp-l.png", v, 333.)}{lapp("lapp-r.png", -h, 687.)}{plagg}</g>)
}
/// tårarna: stora, runda och ljusblå, en i taget från varje öga, i riggens mått. s räknas från den första. Älgen ler hela tiden
fn tarar<'a>(s: f64, slut: f64) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = (0..2).flat_map(|i| (0..12).map(move |n| (i, n))).filter_map(|(i, n)| { let a = s - n as f64 * TARA - 0.55 * i as f64; if !(0. ..TARA).contains(&a) || s - a > slut { return None; }
        let (sida, x) = ([-1., 1.][i], [404., 614.][i]); let vaxer = e(a, 0., 0.45); let fall = kl(0., 1., (a - 0.45) / (TARA - 0.45)); let y = 398. + 128. * fall * fall; let r = 19. * vaxer * (1. - e(fall, 0.8, 1.));
        Some(svgr!(<g transform={format!("translate({:.2} {y:.2}) scale({:.3})", x + sida * (10. + 26. * fall), r / 19.)}><path d="M0 -27 C7 -15 19 -5 19 7 A19 19 0 0 1 -19 7 C-19 -5 -7 -15 0 -27Z" fill="#8FD3F4" stroke="#FFFFFF" stroke-width="5" /><circle cx="-6" cy="4" r="5" fill="#FFFFFF" /></g>)) }).collect();
    svgr!(<g>{v}</g>)
}

// ---- kullen och himlen ----
fn moln<'a>(ctx: &FFramesContext<'a, '_>, i: usize, x: f64, y: f64, b: f64) -> Svgr<'a> { let (n, wh) = [("moln-stor.png", [641., 366.]), ("moln-mellan.png", [514., 292.]), ("moln-liten.png", [404., 234.])][i]; bild(ctx, n, wh, x, y, b, 0., [1., 1.], 0.97) }
fn kullen<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Svgr<'a> {
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <linearGradient id="dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A9DAF2" /><stop offset="100%" stop-color="#E4F5F4" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="760" fill="#A9DAF2" /><rect x="-900" y="-241" width="4200" height={GOLVKANT + 241.} fill="url(#dag)" />
        {moln(ctx, 1, 560. + 14. * sv(t, 0.02), 130., 430.)}{moln(ctx, 2, 1120. + 12. * sv(t + 9., 0.02), -40., 300.)}{moln(ctx, 0, 1990. + 16. * sv(t + 20., 0.016), 200., 520.)}
        <path d="M-900 800 C-500 640 100 610 700 690 C1200 750 1700 640 2300 660 C2800 670 3100 740 3300 800 V900 H-900Z" fill="#C2E3BC" />
        <path d={format!("M-900 1700 V840 C-200 {y} 600 {y} 1200 {y} C1900 {y} 2700 {y} 3300 850 V1700Z", y = GOLVKANT)} fill="#AAD88F" /><path d={format!("M-900 840 C-200 {y} 600 {y} 1200 {y} C1900 {y} 2700 {y} 3300 850", y = GOLVKANT)} fill="none" stroke="#8FC274" stroke-width="7" />
    </g>)
}
fn tuvor<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Vec<Svgr<'a>> {
    [(-60., "tuva-bred.png", [460., 270.], 380.), (1960., "tuva-klover.png", [300., 302.], 210.)].into_iter().map(|(x, n, wh, b)| vajar(star_bild(ctx, n, wh, x0 + x, 1165., b), t, x0 + x, 1165., 1., 0.17, x)).collect()
}
/// över molnen: molnen glider åt vänster, de närmaste fortast
fn himlen<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let rad = |v: f64, y: f64, b: f64, n: usize, fas: f64| -> Vec<Svgr<'a>> { let steg = b * 0.72; let p = steg * n as f64; (0..n).map(|i| { let x = (i as f64 * steg + fas - v * t).rem_euclid(p) - b; moln(ctx, i % 2, x, y + 16. * ((i as f64) * 2.1).sin(), b) }).collect() };
    let glider = |v: f64, x: f64, y: f64, b: f64, i: usize| moln(ctx, i, (x - v * t).rem_euclid(3600.) - 700., y, b);
    svgr!(<g transform={format!("translate({C0} 0)")}>
        <linearGradient id="hogt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8CCBEF" /><stop offset="100%" stop-color="#D9F0F7" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="760" fill="#8CCBEF" /><rect x="-900" y="-241" width="4200" height="1300" fill="url(#hogt)" />
        {glider(34., 900., 60., 330., 2)}{glider(34., 2500., 250., 380., 1)}
        {rad(26., 850., 620., 10, 0.)}<rect x="-900" y="900" width="4200" height="900" fill="#F4F9FD" />{rad(48., 960., 760., 9, 300.)}<rect x="-900" y="1060" width="4200" height="800" fill="#FFFFFF" />
    </g>)
}

// ---- luftballongen med älgen i korgen ----
const RIM: f64 = 900.;                    // korgens framkant i ballongens bild
const AK: f64 = 0.5;                      // älgens rigg → ballongens bild
const RIGG_RIM: f64 = 730.;               // så långt ner syns älgen
fn i_korgen([x, y]: [f64; 2]) -> [f64; 2] { [333. + AK * (x - 512.), RIM + AK * (y - RIGG_RIM)] }
/// platserna i korgen, i ballongens bild: [mitten x, y, bredden]. Lyktan och lastbilen hänger på utsidan, lejonet åker med inne i korgen, bredvid älgens mage, och tittar upp över kanten
/// (Sanna 2026-12-26: "polish position lion"; förr svävade det framför magen, ovanför kanten)
const LYKT_PL: [f64; 3] = [68., 990., 104.];
const LEJON_PL: [f64; 3] = [384., 866., 112.];
const LEJON_NER: f64 = 24.;                // så mycket sjunker det ner bakom kanten när det har landat
const BIL_PL: [f64; 3] = [614., 1000., 128.];
struct Resa { x: f64, fot: f64, k: f64, v: f64 }
impl Resa { fn varld(&self, [x, y]: [f64; 2]) -> [f64; 2] { [self.x + (x - 330.) * self.k, self.fot + (y - 1106.) * self.k] } }
/// saker: vilka som är på plats (lyktan, lejonet, lastbilen) och hur mycket de fjädrar. hogra: klöven på högra kanten syns
#[allow(clippy::too_many_arguments)]
fn ballongen<'a>(ctx: &FFramesContext<'a, '_>, r: &Resa, (f, p): Fp, sak: Option<&'static SakTal>, mossa: Svgr<'a>, saker: [Option<f64>; 3], ner: f64, lyser: f64, raah: bool, vanster: f64, t: f64) -> Svgr<'a> {
    let mut p = p; p.golv = vec![0., 0., 0.]; let vinkar = p.bas.armar[1].abs() > 20.;
    // klövarna som håller i kanten ritas framför korgen: figurens egna armar göms så länge
    if vanster > 0.5 { p.bas.armar[0] = 53. - f.armar[0]; p.bas.fram[0] = 0.; } if !vinkar { p.bas.armar[1] = 53. - f.armar[1]; p.bas.fram[1] = 0.; }
    let hel = |namn: &str| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} width="660" height="1106" />));
    let alg = svgr!(<g transform={format!("translate(333 {RIM}) scale({AK}) translate(-512 {})", -RIGG_RIM)}>{ella::rita_plagg(ctx, &f, &p, sak.map_or(ella::Sak::Ingen, ella::Sak::Annan), Svgr::empty(), mossa)}</g>);
    let pa = |tal: &SakTal, [x, y, b]: [f64; 3], d: f64, v: f64| bild(ctx, tal.fil, [tal.w, tal.h], x, y + 5. * d, b, v, [1. + 0.06 * d, 1. - 0.08 * d], 1.);
    let rep = |x0: f64, x1: f64, y1: f64| svgr!(<path d={format!("M{x0} 890 Q{:.1} {:.1} {x1} {y1}", (x0 + x1) / 2., 884.)} fill="none" stroke="#8A5A30" stroke-width="7" stroke-linecap="round" />);
    let klov = |sida: f64| ctx.get_image("ella-arm-l-klapp.png").map(|im| svgr!(<g transform={format!("translate(333 0) scale({sida} 1) translate(-88 {:.1}) scale({AK}) rotate(-53) translate(-196 -606)", RIM + 18.)}><image href={im.href()} width="1024" height="1024" /></g>));
    let gung = 3. * sv(t, 0.45);
    svgr!(<g transform={format!("translate({:.2} {:.2}) scale({}) rotate({:.3} 330 300) translate(-330 -1106)", r.x, r.fot, r.k, r.v)} filter="url(#boil-a)">
        {hel("ballong.png")}{alg}{saker[1].map(|d| pa(&LEJON[if raah { 3 } else { 0 }], [LEJON_PL[0], LEJON_PL[1] - LEJON_NER * (1. - ner), LEJON_PL[2]], d, 0.))}{hel("ballong-fram.png")}
        {(vanster > 0.).then(|| klov(1.)).flatten().map(|k| svgr!(<g opacity={vanster}>{k}</g>))}{(!vinkar).then(|| klov(-1.)).flatten()}
        {saker[0].map(|d| svgr!(<g transform={format!("rotate({gung:.2} 118 890)")}>{rep(118., 70., LYKT_PL[1] - 82.)}{pa(&LYKTA[(4. * lyser).round() as usize], LYKT_PL, d, 0.)}</g>))}
        {saker[2].map(|d| svgr!(<g transform={format!("rotate({:.2} 548 890)", -gung)}>{rep(548., 602., BIL_PL[1] - 42.)}{pa(&BIL[0], BIL_PL, d, 0.)}</g>))}
    </g>)
}

/// det kritan ritade, större i samlingen (h1): motorn ritar det 165 px högt, här läggs en större bild rakt ovanpå. Märkets egen rörelse räknas
/// bort (samma tal som motorns market_ror), och strax före hej då krymper bilden till motorns mått och försvinner
fn storre<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, bild: &str, wh: [f64; 2], h: f64, y: f64) -> Svgr<'a> {
    let s = t - m.t0("h1"); let a = s - 7.0; let slut = m.t0("h2") - m.t0("h1"); if a < 0. || s >= slut { return Svgr::empty(); }
    let ton = |c: f64| 34. * (puls(s, c, c + 0.4) + 0.6 * puls(s, c + 0.45, c + 0.8)); let hopp = ton(0.9) + ton(8.9) + (0..5).map(|k| 16. * puls(s - 2.2 - 1.2 * k as f64, 0., 0.35)).sum::<f64>();
    let ut = e(s, slut - 0.7, slut - 0.35); let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let h = mix(h, 165., ut) * sk; let b = h * wh[0] / wh[1]; let y = mix(y, 118., ut) + 3. * (2. * PI * 0.4 * t + 4.).sin();
    ctx.get_image(bild).map(|im| svgr!(<g transform={format!("scale({:.6}) rotate({:.4}) translate(-960 {:.3})", 1. / 2.3, -2. * (1.3 * t).sin(), -(570. - 1.6 * hopp))} opacity={1. - e(s, slut - 0.45, slut - 0.32)}>
        <image href={im.href()} x={960. - b / 2.} y={y - h / 2.} width={b} height={h} preserveAspectRatio="none" /></g>)).unwrap_or_else(Svgr::empty)
}

pub struct L;
impl L {
    /// lyktan: 1 tänd, 0 släckt. Slocknar på 0,2 s och tänds på 0,3 s
    fn lyser(&self, m: &M, t: f64) -> f64 { MORKT.iter().map(|&(id, a, b)| { let s = t - m.t0(id); 1. - e(s, a, a + 0.2) * (1. - e(s, b, b + 0.3)) }).fold(1., f64::min) }
    fn lyktan(&self, m: &M, t: f64) -> &'static SakTal { &LYKTA[(4. * self.lyser(m, t)).round() as usize] }
    /// hur mycket mösslapparna står ut: farten, blåsten under flygplanet, flaxandet och vinden
    fn lappar(&self, m: &M, t: f64) -> [f64; 2] {
        let (sl, s) = m.slag_vid(t); let x = |t: f64| m.algen(t).filter(|_| m.slag_vid(t).0.id == sl.id).map(|a| a.0);
        let fart = match (x(t - 0.04), x(t + 0.04)) { (Some(a), Some(b)) => kl(0., 1., (b - a).abs() / 0.08 / 1100.), _ => 0. };
        let (k, hz) = match sl.id { "3x" => (PASS.iter().zip([0.25, 0.6, 1.]).map(|(q, k)| k * stund(s, q[0] + 0.35, q[1] - 0.05, 0.2)).sum::<f64>(), 6.), "1x" => (0.8 * puls(s, 1.35, 2.0) + 1.0 * puls(s, 6.5, 7.3), 6.), "f2" => (0.7 * puls(efter_locket(s), 2.85, 3.5), 6.),
            "3g" => (0.7 * stund(s, SISTA[0] + 0.3, SISTA[1], 0.2), 6.), "g2" => (0.6 * stund(s, 0.9, 3.7, 0.2), 4.), "g5" | "g6" => (0.08, 0.8), "g7" => (0.3, 2.), "g8" | "h2" => (0.34, 1.7), _ => (0., 5.) };
        let k = k.max(fart); [k * (58. + 12. * sv(t, hz)), k * (58. + 12. * sv(t + 0.07, hz))]
    }
    /// tårarna: (s sedan den första, när den sista börjar)
    fn tarar(&self, m: &M, t: f64) -> Option<(f64, f64)> { let (a, b) = (m.t0("2d") + 1.3, m.t0("g5") + 5.8); if t >= b { (t < m.t0("g7")).then_some((t - b, 9.)) } else if t >= a && t < m.t0("2h") { Some((t - a, 9.)) } else { None } }
    fn bilen(&self, s: f64) -> f64 { fard(s, -260., 860., 3.6, 0., 0.8) }

    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let arm = |fp: Fp, i: usize, h: f64, k: f64| bas(fp, move |f, p| R.satt(f, p, i, h, k));
        let (x, fp, sak): Alg = match id {
            // flyger in med armarna som vingar, lutar åt ena hållet och åt andra, och landar
            "a1" => { let d = 2.5; let x = fard(s, UTE_H, HEMMA, d, 0., 0.7); let luft = 1. - e(s, d - 0.45, d - 0.05); let sv1 = sv(s, 0.55);
                let vag = stund(s, 3.0, 4.3, 0.25); let undrar = stund(s, 4.6, 6.6, 0.2);
                let fp = min(min(star_fp(-0.35 * luft, [0., 0.], t), "jatteglad", 1. - e(s, 4.45, 4.6)), "klurig", undrar); let (f, p) = ser(fp, [9. * undrar, -12. * undrar], undrar);
                let (f, mut p) = arm(arm((f, p), 0, 58. + 13. * sv1, luft), 1, 58. - 13. * sv1, luft); let (f, p2) = vinka((f, p.clone()), s - 3.1, vag); if vag > 0. { p = p2; }
                p.bas.lyft -= (70. + 36. * sv(s, 0.9)) * luft; p.bas.luta += 11. * sv1 * luft - 6. * luft; p.bas.ben = [22. * luft; 2]; p.bas.strack -= 0.07 * puls(s, d - 0.1, d + 0.4); p.bas.lyft -= 26. * bage(s, d + 0.25, d + 0.55); (x, (f, p), None) }
            // blåser ut lyktan. Den tänds igen. Blåser en gång till, tillsammans med bokstaven
            "1x" => { let sats = stund(s, 0.75, 1.5, 0.2) + stund(s, 5.0, 6.55, 0.35); let ut = stund(s, 1.42, 1.95, 0.08) + stund(s, 6.5, 7.15, 0.08); let mot = stund(s, 0.7, 2.1, 0.2) + stund(s, 4.9, 7.3, 0.2);
                let oj = stund(s, 3.8, 4.9, 0.1) + stund(s, 8.6, 9.2, 0.1); let nojd = stund(s, 2.1, 3.75, 0.12) + stund(s, 7.3, 8.5, 0.12); let titt = stund(s, 3.8, 4.9, 0.1) + stund(s, 7.4, 9.0, 0.1);
                let fp = min(min(min(star_fp(-0.55 * mot, [0., 0.], t), "mallig", nojd), "overraskad", oj), "jatteglad", stund(s, -1., 0.1, 0.1).max(e(s, 9.15, 9.3)));
                let fp = blaser(ser(ser(fp, [-13., -4.], mot.max(titt)), [0., 0.], stund(s, 0.05, 0.7, 0.12)), sats.min(1.) * (1. - ut), ut);
                let (f, mut p) = haller(fp, 50. + 2. * sv(s, 0.7), 1., v); let (f, mut p) = { p.bas.luta += 4. * sats - 8. * ut; bas((f, p), |f, p| R.nicka(f, p, s - 2.4, 1.1, 2.)) }; fniss(&mut p, s, stund(s, 9.1, 9.8, 0.15)); (HEMMA, (f, p), Some(self.lyktan(m, t))) }
            // gnuggar löken blank mot magen, som ett äpple. Nickar stolt
            "2x" => { let gn = stund(s, 0.1, 2.9, 0.2); let g = sv(s, 1.5) * gn; let stolt = stund(s, 3.0, 5.2, 0.12);
                let fp = min(min(star_fp(0., [0., 0.], t), "mallig", stolt), "jatteglad", 1. - e(s, 2.9, 3.0)); let fp = min(fp, "overraskad", stund(s, 5.35, 6.3, 0.1)); let fp = min(fp, "jatteglad", e(s, 6.3, 6.45));
                let (f, mut p) = fram_haller(bas(ser(fp, [-2., 14.], gn.max(stund(s, 5.35, 6.3, 0.1))), |f, p| R.nicka(f, p, s - 3.3, 1.3, 2.)), [60. + 12. * g, 60. + 12. * g], 0., false); p.bas.klapp += 26. * g; p.bas.luta += 2. * g; (HEMMA, (f, p), Some(&LOK_MAGE)) }
            // luktar. Ögonen blir stora, två tårar rullar, och älgen fnissar
            "2d" => { let lukt = stund(s, 0.2, 1.0, 0.15); let stora = stund(s, 1.0, 1.75, 0.1);
                let fp = min(min(min(star_fp(-0.55 * stund(s, 0.1, 1.6, 0.2), [0., 0.], t), "sover", lukt), "overraskad", stora), "glad", e(s, 1.7, 1.85)); let (f, mut p) = haller(ser(fp, [-9., 2.], 0.6 * stora), 50., 1., v);
                p.bas.luta -= 5. * lukt; p.bas.strack += 0.04 * lukt; fniss(&mut p, s, stund(s, 2.3, 4.1, 0.2)); (HEMMA, (f, p), Some(&LOK)) }
            // flygplanet flyger förbi tre gånger, lite lägre varje gång: älgen hukar. Sedan landar det i handen
            "3x" => { let (x, fp) = if s < 1.4 { springer(s, UTE_V, HEMMA, 1.4, 0.45, None, t) } else { (HEMMA, star_fp(0., [0., 0.], t)) };
                let huk = 0.045 * stund(s, PASS[0][0] + 0.35, PASS[0][1] - 0.1, 0.2) + 0.12 * stund(s, PASS[1][0] + 0.2, PASS[1][1] - 0.1, 0.25) + 0.235 * stund(s, PASS[2][0] + 0.05, PASS[2][1] - 0.05, 0.28);
                let blick = PASS.iter().map(|q| stund(s, q[0] - 0.2, q[1] + 0.15, 0.1) * (2. * kl(0., 1., (s - q[0]) / (q[1] - q[0])) - 1.)).sum::<f64>() - stund(s, 6.4, 9., 0.15);
                let rakt = e(s, 6.45, 6.95); let landat = e(s, LANDAR[1] - 0.05, LANDAR[1] + 0.05); let oj = stund(s, PASS[0][0] + 0.2, 6.5, 0.1);
                let fp = min(min(fp, "overraskad", oj), "jatteglad", e(s, LANDAR[1] - 0.1, LANDAR[1] + 0.05)); let tittar = kl(0., 1., stund(s, PASS[0][0] - 0.2, 9., 0.12)); let (f, mut p) = ser(fp, [14. * blick, -9. + 6. * e(s, 6.4, 6.6)], tittar); p.bas.rikt += 0.35 * blick;
                if rakt > 0. { let (f2, p2) = haller((f, p), 50. - 7. * puls(s, LANDAR[1] - 0.05, LANDAR[1] + 0.35), rakt, v); let mut p2 = p2; if s < LANDAR[1] { p2.bas.hall[0] = 0.; } let _ = landat; return Some(Some((x, (f2, p2), (s >= LANDAR[1]).then(|| &FLYG[blad(self.varv(s))])))); }
                p.bas.strack -= huk; p.bas.upp -= 1.2 * huk; (x, (f, p), None) }
            "3d" => (HEMMA, haller(min(star_fp(-0.15, [-9., -9.], t), "jatteglad", 1.), 50. + 2.5 * sv(s, 0.9), 1., v), Some(&FLYG[blad(self.varv(s + 8.8))])),
            // en liten skjuts, vinkar. Och så far det förbi igen
            "3g" => { let kast = puls(s, SKJUTS - 0.3, SKJUTS + 0.5); let vag = stund(s, 1.5, 3.6, 0.3); let foljer = e(s, SKJUTS, SKJUTS + 1.0); let oj = stund(s, SISTA[0] + 0.15, SISTA[1] + 0.2, 0.1); let glad = e(s, SISTA[1] + 0.15, SISTA[1] + 0.3); let v2 = kl(0., 1., (s - SISTA[0]) / (SISTA[1] - SISTA[0])) * 2. - 1.;
                let fp = min(min(min(star_fp(0.35 * foljer * (1. - oj) * (1. - glad) + 0.35 * v2 * oj, [0., 0.], t), "ledsen", stund(s, 0.95, SISTA[0] + 0.1, 0.15)), "overraskad", oj), "jatteglad", glad);
                let fp = ser(fp, [mix(mix(-9., 13., foljer), 14. * v2, oj), mix(-6., -9., oj)], 1. - e(s, SISTA[1] + 0.1, SISTA[1] + 0.3));
                let (f, mut p) = haller(vinka(fp, s - 1.6, vag), 50. + 26. * e(s, SKJUTS - 0.2, SKJUTS + 0.15), 1. - e(s, SKJUTS + 0.3, SKJUTS + 0.7), v); let har = s < SKJUTS; if !har { p.bas.hall[0] = 0.; }
                p.bas.strack += -0.04 * puls(s, SKJUTS - 0.45, SKJUTS - 0.05) + 0.05 * kast - 0.1 * stund(s, SISTA[0] + 0.25, SISTA[1] - 0.1, 0.15); p.bas.lyft -= 40. * bage(s, SISTA[0] + 0.15, SISTA[0] + 0.4); (HEMMA, (f, p), har.then(|| &FLYG[blad(1.4 * s * s)])) }
            // lejonet tittar in, tittar sig om, ryter och nickar. Ett horn, ett till, och hela älgen
            "4x" => { let gar = kl(0., 1., (s - 4.0) / 1.0); let x = if s < 4.0 { lin(s, &[(0., 2520.), (0.45, 2170.), (2.9, 2170.), (3.15, 2070.), (3.4, 2070.), (3.7, 1960.), (4.0, 1960.)]) } else { fard(s - 4.0, 1960., HEMMA, 1.0, 0.1, 0.3) };
                let raah = RAAH_4X.iter().map(|&a| stund(s, a, a + 0.75, 0.08)).sum::<f64>(); let nick = puls(s, 2.85, 3.15) + puls(s, 1.95, 2.1);
                let bada = stund(s, RAAH_4X[1], RAAH_4X[1] + 0.75, 0.08); let fp = min(min(star_fp(-0.3 * (1. - e(s, 4.7, 5.0)), [0., 0.], t), "jatteglad", 1. - bada), "glad", bada); let (mut f, p) = fp;
                f.mun = std::array::from_fn(|i| mix(f.mun[i], [30., 27., 0., 474.][i], bada)); f.streck = mix(f.streck, 0., bada);
                let (f, mut p) = haller((f, p), mix(43., 52., gar) + 7. * raah - 9. * nick, 1., v + 7. * sv(s, 1.1) * stund(s, 0.7, 1.9, 0.2) + 10. * raah); let n = (x - 1960.) / 90.; let steg = stund(s, 4.05, 4.95, 0.1); for i in 0..2 { p.bas.ben_y[i] -= 26. * (PI * (n + i as f64)).sin().max(0.) * steg; } p.bas.strack += 0.03 * bada; fniss(&mut p, s, stund(s, 6.0, 6.6, 0.15));
                let b = if raah > 0.5 { 3 } else if (0.75..1.3).contains(&s) { 1 } else if (1.3..1.9).contains(&s) { 2 } else { 0 }; (x, (f, p), Some(&LEJON[b])) }
            // vinkar in lastbilen som en vakt: hit, hit, stopp
            "5x" => { let (x, fp) = if s < 1.6 { let g = gang(s, UTE_V, HEMMA, 1.6, 0., 0.4, 120., 1.); (g.0, g.3) } else { (HEMMA, star_fp(0., [0., 0.], t)) }; let stopp = e(s, 3.35, 3.5); let ner = e(s, 4.4, 4.7); let k = e(s, 0.2, 0.5) * (1. - ner); let h = mix(62. + 11. * sv(s, 1.25), 82., stopp);
                let fp = min(min(fp, "glad", 1.), "jatteglad", stund(s, 3.4, 4.5, 0.1)); let (f, mut p) = ser(fp, [-13., mix(2., 13., e(s, 2.0, 3.4))], 1.); p.bas.rikt = -0.45 * (1. - 0.3 * ner); p.bas.gang *= 0.6; (x, arm(arm((f, p), 0, h, k), 1, h, k), None) }
            "5y" => { let ner = e(s, 0.0, 0.5); let hopp = puls(s, 0.35, 0.7); let fp = min(min(star_fp(-0.55, [0., 0.], t), "overraskad", 1. - e(s, 1.0, 1.15)), "jatteglad", e(s, 1.0, 1.15)); let (f, mut p) = ser(fp, [-13., 15.], 1.); p.bas.luta -= 8. * ner; p.bas.upp -= 0.5 * ner; p.bas.strack -= 0.05 * ner + 0.02 * hopp; fniss(&mut p, s, stund(s, 1.6, 2.8, 0.2)); (HEMMA, (f, p), None) }
            "5d" => (HEMMA, haller(min(star_fp(-0.15, [-9., -9.], t), "jatteglad", 1.), 50. + 2.5 * sv(s, 0.9), 1., v), Some(&BIL[self.hjul(5. * s.min(1.4) - 1.8 * s.min(1.4).powi(2))])),
            // ljuset lyser ur springan: blåser på den, nickar, och så lyser det igen
            "f2" => { let s = efter_locket(s); let gar = e(s, 1.8, 2.2); let x = mix(HEMMA, 1130., gar); let nara = stund(s, 2.2, 3.5, 0.25); let sats = stund(s, 2.3, 3.0, 0.2); let ut = stund(s, 2.92, 3.45, 0.08); let nojd = stund(s, 3.5, 4.85, 0.12); let oj = stund(s, 4.95, 5.6, 0.1);
                let fp = min(min(min(min(m.pa_vaskan(1., t), "jatteglad", stund(s, 1.0, 1.75, 0.12)), "mallig", nojd), "overraskad", oj), "jatteglad", e(s, 5.6, 5.75)); let fp = blaser(ser(fp, [-13., 13.], nara.max(oj).max(stund(s, 1.7, 2.4, 0.12))), sats * (1. - ut), ut);
                let (f, mut p) = bas(fp, |f, p| R.nicka(f, p, s - 3.7, 1.0, 2.)); p.bas.luta -= 9. * nara; p.bas.upp -= 0.5 * nara; for i in 0..2 { p.bas.ben[i] += [9., -9.][i] * sv(s - 1.8, 1.8) * stund(s, 1.8, 2.2, 0.1); } fniss(&mut p, s, stund(s, 5.7, 6.4, 0.15)); (x, (f, p), None) }
            // flaxar, tar sats, hoppar, och landar på samma ställe
            "g2" => { let h: f64 = HOPP_G2.iter().map(|&a| bage(s, a, a + 0.65)).sum(); let flax = stund(s, 0.8, 3.8, 0.2); let ledsen = e(s, 3.95, 4.1); let vinge = 66. + 17. * sv(s, 2.6);
                let fp = min(min(star_fp(0., [0., 0.], t), "jatteglad", 1. - ledsen), "ledsen", ledsen); let fp = ser(fp, [0., mix(-10., 11., ledsen)], flax.max(ledsen)); let (f, mut p) = arm(arm(fp, 0, vinge, flax), 1, vinge, flax); let u = kl(0., 1., 6. * h);
                p.bas.lyft -= 120. * h; p.bas.ben = [16. * u; 2]; p.bas.strack += -0.07 * HOPP_G2.map(|a| puls(s, a - 0.35, a + 0.05) + puls(s, a + 0.6, a + 0.95)).iter().sum::<f64>(); p.bas.upp += 0.3 * flax; (AX, (f, p), None) }
            "g5" | "g6" | "g7" | "g8" | "h2" => return Some(None),      // i korgen: ritas i ute()
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
    /// propellern i 3x och 3d: snurrar i luften och stannar mjukt i handen (varv, s från 3x)
    fn varv(&self, s: f64) -> f64 { let u = (s - LANDAR[1]).max(0.); 3.3 * s.min(LANDAR[1]) + if u < 1.9 { 3.3 * u - 3.3 * u * u / 3.8 } else { 3.135 } }
    fn hjul(&self, varv: f64) -> usize { ((varv * 16.).floor() as i64).rem_euclid(4) as usize }
    /// älgen i korgen: ansiktet, posen och löken
    fn i_ballongen(&self, t: f64, id: &str, s: f64) -> (Fp, Option<&'static SakTal>) {
        let lok = |fp: Fp, d: f64| haller(fp, 50. - 7. * d, 1., -4.);
        match id {
            "g5" => { let tar = UPP[3] + SVAV; let k = (0..3).map(|i| [-1., 0., 1.][i] * stund(s, UPP[i] + 0.2, UPP[i] + SVAV + 0.25, 0.15)).sum::<f64>() - stund(s, UPP[3], 6.4, 0.15); let i_handen = s >= tar;
                let fp = min(star_fp(0.3 * k, [0., 0.], t), "jatteglad", stund(s, -1., 5.6, 0.12)); let fp = min(fp, "overraskad", stund(s, 5.6, 6.6, 0.1)); let fp = ser(fp, [12. * k, 7. * k.abs() * (1. - e(s, UPP[3], UPP[3] + 0.3)) - 4.], k.abs());
                let (f, mut p) = lok(fp, puls(s, tar, tar + 0.3)); let k = e(s, UPP[3] + 0.3, tar - 0.1); if k < 1. { let (f2, p2) = haller((f.clone(), star_fp(0.3, [0., 0.], t).1), 50., k, -4.); let mut p2 = p2; p2.bas.hall[0] = 0.; return ((f2, p2), None); } if !i_handen { p.bas.hall[0] = 0.; } ((f, p), i_handen.then_some(&LOK)) }
            "g6" => { let (f, mut p) = lok(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), 0.); fniss(&mut p, s, 1.); ((f, p), Some(&LOK)) }
            "g7" => { let (f, p) = lok(ser(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), [0., 9.], 0.), 0.); ((f, p), Some(&LOK)) }
            "g8" => { let sats = stund(s, 2.7, 3.55, 0.2); let ut = stund(s, 3.45, 4.0, 0.08); let mot = stund(s, 2.6, 4.1, 0.2); let nojd = stund(s, 4.1, 5.2, 0.12); let oj = stund(s, 5.35, 6.0, 0.1); let lej = stund(s, 1.5, 2.6, 0.15);
                let fp = min(min(min(star_fp(-0.55 * mot + 0.4 * lej, [0., 0.], t), "mallig", nojd), "overraskad", oj), "jatteglad", stund(s, -1., 2.7, 0.12).max(e(s, 6.0, 6.15)));
                let fp = blaser(ser(ser(fp, [-12., 13.], mot.max(oj)), [12., 7.], lej), sats * (1. - ut), ut); let (f, mut p) = lok(vinka(fp, s - 6.2, stund(s, 6.1, 7.6, 0.25)), 0.); p.bas.luta -= 6. * mot; (( f, p), Some(&LOK)) }
            _ => (lok(vinka(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), s - 0.5, stund(s, 0.5, 5.8, 0.4)), 0.), Some(&LOK)),
        }
    }
}

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-ut-och-flyga", "04-kritan-ritar-en-bokstav", "05-bokstaven-ell", "06-bara-saker-pa-ell-far-folja", "07-vad-letar-algen-efter", "08-en-lykta", "09-ar-den-slackt-nu", "10-nej-den-tands-igen", "11-borjar-lykta-pa-ell", "12-ja-lykta-borjar-pa-ell", "13-lyktan-ligger-i-vaskan", "14-varfor-ar-det-sa-tyst", "15-ar-det-ett-apple", "16-det-ar-ju-en-lok", "17-nu-rinner-ogonen", "18-borjar-lok-pa-ell", "19-ja-lok-borjar-ocksa-pa-ell", "20-loken-ligger-i-vaskan", "21-vad-ar-det-som-surrar", "22-hoppsan-vad-lagt-det-flyger", "23-ett-flygplan", "24-borjar-flygplan-pa-ell", "25-nej-flygplan-borjar-pa-eff", "26-flygplanet-far-stanna-hemma", "27-vad-fattas-har", "28-vem-ar-det-som-ryter", "29-det-ar-ju-algen", "30-ett-lejon", "31-lejon-borjar-pa-ell", "32-lejonet-ligger-i-vaskan", "33-och-vad-fattas-har", "34-oj-den-later-jattestor", "35-en-liten-liten-lastbil", "36-en-lastbil", "37-lastbil-borjar-pa-ell", "38-lastbilen-ligger-i-vaskan", "39-vad-ligger-i-vaskan", "40-lykta", "41-lok", "42-lejon", "43-lastbil", "45-alla-borjar-pa-ell", "46-vaskan-ar-full", "47-nu-gar-algen-upp-pa-kullen", "48-framme", "49-men-hur-ska-algen-flyga", "50-flygplanet-ar-ju-hemma", "51-kritan-ritar-nagot-pa-ell", "52-hmm", "53-vad-blir-det", "54-en-luftballong", "55-luftballong-borjar-pa-ell", "56-tack-kritan", "40-lykta", "42-lejon", "43-lastbil", "57-och-en-lok", "58-nu-rinner-ogonen-igen", "59-nu-flyger-algen", "60-bokstaven-ell", "40-lykta", "41-lok", "42-lejon", "43-lastbil", "44-luftballong", "45-alla-borjar-pa-ell", "61-hej-da-algen", "62-hej-da-ell"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("2i", 0.5, "alg-hihi/alg-hihi-3", 1.76), ("3a", 0.3, "alg-hmm/alg-hmm-3", 1.04), ("3g", 3.5, "alg-hmpf/alg-hmpf-3", 0.75), ("4i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("f2", 3.6, "alg-suck/alg-suck-2", 1.06)];

impl Bokstav for L {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-l", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> { self.skamt(m, t, id, s) }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id { "2x" => Some([HEMMA - 20., 560., 1.35]), "2d" => Some([HEMMA - 110., 470., 1.5]), "3x" | "3g" => Some([960., 455., 0.87]), "5y" => Some([1050., 700., 1.55]),
            "g5" => Some([B0 + 900., 440., 0.85]), "g6" => Some([B0 + BX - 40., 385., 1.8]), "g7" => Some([B0 + BX - 60., 330., 0.72]), "g8" => Some([C0 + 960., 440., 0.9]), "h2" => Some([C0 + 1000., 600., 1.3]), _ => None }
    }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { if t >= m.t0("g8") - 1e-4 { C0 - 4000. } else if t >= m.t0("g5") - 1e-4 { B0 + 330. } else { m.vaskan_x(t) } }
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] { let s = t - m.t0("5b"); let k = stund(s, 0.3, 2.2, 0.15); [1.2 * sv(s, 5.) * k, 4. * (1. + sv(s, 4.)) * k] }
    fn lock(&self, m: &M, t: f64) -> f64 { let g = t - m.t0("g5"); if g > 0. { e(g, 0.1, 0.5) } else if m.ute(t) { 0. } else { m.lock(t) } }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { storre(m, ctx, t, "ballong-kort.png", [660., 924.], 212., 112.) }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        let _ = (m, t);
        match id {
            "1b" => Min { blick: Some(-0.8), ..Min::default() },
            "1x" => { let sats = stund(s, 5.0, 6.55, 0.35); let ut = stund(s, 6.5, 7.15, 0.08); Min { blick: (s > 0.8).then_some(0.9), hopp: 16. * sats - 6. * ut, vick: -11. * sats + 14. * ut, kisar: 0.9 * ut, ..Min::default() } }
            "3x" => Min { blick: Some(PASS.iter().map(|q| stund(s, q[0] - 0.2, q[1] + 0.15, 0.1) * (2. * kl(0., 1., (s - q[0]) / (q[1] - q[0])) - 1.)).sum::<f64>()), hopp: 12. * puls(s, PASS[2][0] + 0.1, PASS[2][0] + 0.5), ..Min::default() },
            "4b" => Min { blick: Some(0.8), hopp: 34. * puls(s, 0.5, 0.85) + 16. * puls(s, 0.9, 1.15), vick: 6. * sv(s, 2.) * stund(s, 0.5, 1.4, 0.2), ..Min::default() },
            "5b" => { let k = stund(s, 0.3, 2.2, 0.15); Min { blick: Some(-0.6), hopp: 11. * sv(s, 5.).abs() * k, vick: 5. * sv(s, 5.) * k, ..Min::default() } }
            "5x" => Min { blick: Some(-0.2 + 0.8 * e(s, 1.2, 3.6)), ..Min::default() },
            "g8" => Min { blick: Some(0.6), ..Min::default() },
            _ => Min::default(),
        }
    }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i {
            1 => [0., 14. * k, 170. * u + 16. * (4. * PI * u).sin() * k],            // försiktigt, svajande som i ett snöre
            2 => [0., 120. * k, -80. * u],                                           // låg och rund som en boll, rullar
            4 => [-30. * k, 30. * k, 170. * u - 16. * k],                            // rakt fram, som om det flög
            _ => [0., 330. * u * (1. - u), 170. * u + 7. * (6. * PI * u).sin() * k], // kör på luften
        }
    }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        if s <= 0. { return [0.; 3]; }
        let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid));
        match i { 1 => [0., 0., 8. * ut(1.5, 1.4)], 2 => [26. * ut(0.8, 1.4), 0., 34. * ut(0.8, 1.4)], 4 => [0., -22. * bage(s, 0.35, 0.7), 5. * ut(1.8, 0.9)], _ => [30. * puls(s, 0.15, 0.9), 0., 2. * ut(6., 0.9)] }
    }

    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        svgr!(<g>{self.tarar(m, t).map(|(s, slut)| tarar(s, slut))}{mossan(ctx, self.lappar(m, t), plagg)}</g>)
    }
    /// skenet från lyktan på väggen: från vänsterkanten innan älgen kommer in, sedan runt den i handen
    fn pa_vaggen<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); let hand = [m.f.ting[0].hand[0] - HEMMA, m.f.ting[0].hand[1]];
        let (x, y, r, k) = match sl.id { "1b" => (-60., 470., 640., e(s, 1.35, 1.7)), "1c" if s < 0.75 => (-60. + 700. * e(s, 0.2, 0.75), 470., mix(640., 430., e(s, 0.2, 0.75)), 1.), "1c" | "1d" | "1x" | "1e" | "1f" => (m.algen(t).map_or(-900., |a| a.0) + hand[0], hand[1] + 30., 430., self.lyser(m, t)), "1g" => (HEMMA + hand[0], hand[1] + 30., 430., 1. - e(s, SLAPP - 0.1, SLAPP + 0.3)), _ => return Svgr::empty() };
        svgr!(<g><radialGradient id="sken"><stop offset="0%" stop-color="#FFE38C" stop-opacity="0.85" /><stop offset="45%" stop-color="#FFEBB0" stop-opacity="0.5" /><stop offset="100%" stop-color="#FFF3CF" stop-opacity="0" /></radialGradient><circle cx={x} cy={y} r={r + 8. * sv(t, 0.4)} fill="url(#sken)" opacity={k} /></g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); let hand = m.f.ting[0].hand;
        match id {
            "1x" => { for a in [1.42, 6.5] { let u = (s - a) / 0.75; if (0. ..1.).contains(&u) { l.fram.push(puffen([1062., 566.], [hand[0] - 40., hand[1] + 10.], u, 1.)); } } }
            "3x" => { for q in PASS { let u = (s - q[0]) / (q[1] - q[0]); if (0. ..1.).contains(&u) { l.fram.push(planet(ctx, [mix(-420., 2340., u), q[2] + 12. * sv(s, 1.1)], -3. + 3. * sv(s, 0.8), PLAN_B, self.varv(s), 1.)); } }
                if s >= LANDAR[0] && s < LANDAR[1] { let d = LANDAR[1] - LANDAR[0]; let x = fard(s - LANDAR[0], -420., m.f.ting[2].hand[0], d, 0., 0.9); let u = (s - LANDAR[0]) / d; l.fram.push(planet(ctx, [x, mix(330., m.f.ting[2].hand[1], e(u, 0.2, 1.)) + 8. * sv(s, 1.1) * (1. - u)], mix(3., m.f.ting[2].v, e(u, 0.5, 1.)), PLAN_B, self.varv(s), 1. - 0.6 * u)); } }
            // upp bakom älgen och ut åt höger, och en sista gång tvärs över
            "3g" => { let h = m.f.ting[2].hand; let u = (s - SKJUTS) / 1.9; if (0. ..1.).contains(&u) { let w = u * u * 0.6 + u * 0.4; let x = mix(h[0] - 20., 2500., w); let y = mix(h[1] - 60., 40., e(w, 0.0, 0.34)); l.mellan.push(planet(ctx, [x, y], -6. - 26. * stund(w, 0.02, 0.34, 0.12), PLAN_B, 3.3 * s, e(u, 0., 0.2))); }
                let u = (s - SISTA[0]) / (SISTA[1] - SISTA[0]); if (0. ..1.).contains(&u) { l.fram.push(planet(ctx, [mix(-420., 2340., u), 84. + 12. * sv(s, 1.1)], 3. * sv(s, 0.8), PLAN_B, 3.3 * s, 1.)); } }
            "5x" | "5y" => { let y = s + if id == "5y" { 5.2 } else { 0. }; let x = self.bilen(y - 1.4); let hopp = bage(s, 0.45, 0.68) * if id == "5y" { 1. } else { 0. } + bage(s, 0.7, 0.86) * if id == "5y" { 0.5 } else { 0. }; let gar = (1. - e(y, 4.6, 5.0)) * e(y, 1.4, 1.5); let fot = MARK + 34.; let b = 600. * 0.40 * ES;
                if y > 1.4 { l.fram.push(m.skugga(x, fot - 2., b * 0.46, 8., 0.16)); l.fram.push(star_bild(ctx, BIL[self.hjul((x + 260.) / 150.)].fil, [600., 434.], x, fot - 22. * hopp - 3. * sv(y, 4.).abs() * gar, b)); } }
            "f2" | "f3" => { l.mellan.push(self.springan(m, t)); let u = (efter_locket(s) - 2.92) / 0.75; if id == "f2" && (0. ..1.).contains(&u) { l.fram.push(puffen([1040., 575.], [800., 700.], u, 1.)); } }
            _ => {}
        }
        l
    }
    fn over<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); let mork = 1. - self.lyser(m, t); let u = (s - 6.5) / 0.75; let hand = m.f.ting[0].hand;
        svgr!(<g>{(mork > 0.).then(|| svgr!(<rect width="1920" height="1080" fill="#26305F" opacity={mork * if sl.id == "g8" { 0.16 } else { 0.30 }} />))}
            {(sl.id == "1x" && (0. ..1.).contains(&u)).then(|| puffen([330., 300.], [hand[0] - 60., hand[1] + 10.], u, 1.25))}</g>)
    }

    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { if t < m.t0("g5") - 1e-4 { kullen(ctx, t, 0.) } else if t < m.t0("g8") - 1e-4 { kullen(ctx, t, B0) } else { himlen(ctx, t) } }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        if t < m.t0("g5") - 1e-4 { l.mellan.push(self.springan(m, t)); l.fram.extend(tuvor(ctx, t, 0.)); return l; }
        let lyfter = if id == "g7" { let a = (s - 0.5).max(0.); 150. * a * a } else { 0. };
        let r = if id == "g8" || id == "h2" { Resa { x: C0 + 1010. + 14. * sv(t, 0.11), fot: 926. + 12. * sv(t, 0.19), k: 1.08, v: 1.6 * sv(t, 0.13) } } else { Resa { x: B0 + BX, fot: MARK + 8. - lyfter, k: BK, v: if id == "g7" { 1.2 * sv(s, 0.4) * e(s, 0.5, 1.2) } else { 0. } } };
        let (fp, sak) = self.i_ballongen(t, id, s); let g5 = t - m.t0("g5"); let pa = |i: usize| (g5 >= UPP[i] + SVAV).then(|| puls(g5, UPP[i] + SVAV, UPP[i] + SVAV + 0.35)); let raah = id == "g8" && (1.6..2.3).contains(&s);
        let plagg = { let [x, y, b, h] = FILM.plagg; ctx.get_image("plagg.png").map(|im| svgr!(<image href={im.href()} x={x} y={y} width={b} height={h} />)).unwrap_or_else(Svgr::empty) };
        if id != "g8" && id != "h2" { l.bak.push(m.skugga(r.x, MARK + 12., 330. * (1. - 0.6 * kl(0., 1., lyfter / 500.)), 12., 0.13 * (1. - kl(0., 1., lyfter / 700.)))); }
        l.mellan.push(ballongen(ctx, &r, fp, sak, self.plagget(m, ctx, t, plagg), [pa(0), pa(1), pa(2)], e(g5, UPP[1] + SVAV, UPP[1] + SVAV + 0.25), self.lyser(m, t), raah, if id == "g5" { 1. - e(s, UPP[3] + 0.2, UPP[3] + 0.35) } else { 0. }, t));
        if id == "g8" { let u = (s - 3.45) / 0.75; if (0. ..1.).contains(&u) { l.fram.push(puffen(r.varld([222., 806.]), r.varld([LYKT_PL[0] + 30., LYKT_PL[1] - 10.]), u, 0.8)); } }
        // ur väskan till korgen, och löken till handen
        if id == "g5" && s < 0.25 { l.mellan.push(svgr!(<g opacity={1. - e(s, 0.1, 0.25)}>{self.springan(m, t)}</g>)); }
        if id == "g5" { for (i, pl, ting) in [(0, LYKT_PL, 0), (1, [LEJON_PL[0], LEJON_PL[1] - LEJON_NER, LEJON_PL[2]], 3), (2, BIL_PL, 4)] { self.skutt(m, ctx, &mut l, s - UPP[i], r.varld([pl[0], pl[1]]), pl[2] * r.k, ting, 0.); }
            let tg = &m.f.ting[1]; let hand = r.varld(i_korgen([512. + (tg.hand[0] - HEMMA) / ES, ella::FOTTER + (tg.hand[1] - MARK) / ES])); self.skutt(m, ctx, &mut l, s - UPP[3], hand, tg.wh[0] * tg.tal.skala * AK * r.k, 1, tg.v); }
        l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let bit = |fil: &str, t: f64, vol: f64, langd: f64, fade: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol, "langd": langd, "fadeIn": 0.1, "fade": fade });
        let raah = |t: f64, vol: f64| json!({ "fil": "assets/ljud/effekter/ryt-gasp/ryt-gasp-1.m4a", "t": t, "vol": vol, "langd": 1.0, "fade": 0.25 });
        let mut l = vec![bit("sus/sus-1", at("a1", 0.), 0.25, 2.5, 0.8), fx("landa-mjuk-4", at("a1", 2.45), 0.8), fx("landa-mjuk-1", at("a1", 3.05), 0.5)];
        // lyktan: gångjärnet, klicken och blåsten
        l.extend([fx("garderob-knarr-1", at("1b", 0.3), 0.4), fx("lampa-klick-2", at("1b", 1.35), 1.0)]);
        for &(id, a, b) in &MORKT { l.extend([fx("triceratops-puff-1", at(id, a - 0.13), 0.6), fx("lampa-klick-2", at(id, b), 1.1)]); }
        l.extend([fx("triceratops-puff-2", at("1x", 6.55), 0.6), fx("fniss-5", at("1x", 9.1), 0.5)]);
        // löken: ett litet snörvel, gnugget, dropparna
        l.extend([fx("snyft-2", at("2b", 2.0), 0.35), bit("handduk-gnugg/handduk-gnugg-1", at("2x", 0.1), 0.7, 2.2, 0.2), fx("snyft-3", at("2d", 0.3), 0.3), fx("droppar-1", at("2d", 1.4), 0.35), fx("droppar-1", at("2d", 1.95), 0.3), fx("fniss-6", at("2d", 2.5), 0.5), fx("duns-2", at("2h", 0.95), 0.25)]);
        // flygplanet: högre för varje varv
        l.push(bit("propeller/propeller-1", at("3b", 0.1), 0.16, 2.3, 0.5)); for (i, q) in PASS.iter().enumerate() { l.push(json!({ "fil": "assets/ljud/effekter/propeller/propeller-2.m4a", "t": at("3x", q[0] - 0.1), "vol": ([0.25, 0.36, 0.5][i]), "langd": q[1] - q[0] + 0.3, "fadeIn": 0.45, "fade": 0.45 })); }
        l.extend([json!({ "fil": "assets/ljud/effekter/propeller/propeller-1.m4a", "t": at("3x", LANDAR[0] - 0.1), "vol": 0.32, "langd": 3.2, "fadeIn": 0.5, "fade": 1.6 }), fx("landa-mjuk-1", at("3x", LANDAR[1]), 0.8), fx("swoosh-1", at("3x", PASS[2][0] + 0.4), 0.3)]);
        l.extend([json!({ "fil": "assets/ljud/effekter/propeller/propeller-1.m4a", "t": at("3g", 0.2), "vol": 0.3, "langd": 2.6, "fadeIn": 0.5, "fade": 1.3 }), json!({ "fil": "assets/ljud/effekter/propeller/propeller-2.m4a", "t": at("3g", SISTA[0] - 0.5), "vol": 0.42, "langd": 2.0, "fadeIn": 0.6, "fade": 0.6 }), fx("fniss-7", at("3g", SISTA[1] + 0.2), 0.5)]);
        // lejonet: ett litet lekfullt raah
        l.extend([raah(at("4b", 0.45), 0.5), raah(at("4x", RAAH_4X[0]), 0.6), raah(at("4x", RAAH_4X[1]), 0.8), fx("fniss-8", at("4x", 6.0), 0.5), raah(at("4h", 1.05), 0.22), raah(at("g8", 1.6), 0.4)]);
        // lastbilen: BRUM, och så är den pytteliten
        l.extend([bit("fordon/lastbil-motor-1", at("5b", 0.25), 1.3, 2.2, 0.4), fx("skrammel-1", at("5b", 0.4), 0.7), fx("skrammel-2", at("5b", 1.3), 0.6), bit("traktor-leksak/traktor-leksak-1", at("5x", 1.4), 0.5, 3.3, 0.3), fx("hopp-mjuk-1", at("5y", 0.45), 0.4), bit("traktor-leksak/traktor-leksak-2", at("5y", 0.4), 0.45, 0.6, 0.2), fx("fniss-5", at("5y", 1.7), 0.5), bit("traktor-leksak/traktor-leksak-1", at("5h", 0.85), 0.35, 0.7, 0.2)]);
        l.push(fx("fniss-6", at("f2", 5.7 + VANTA_F2), 0.5));
        // kullen
        l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("g1", 0.), at("g7", 2.6), 0.12, 1.5, 0.8)); l.push(bit("fladder/fladder-1", at("g2", 0.8), 1.6, 3.0, 0.3));
        for a in HOPP_G2 { l.extend([fx("hopp-mjuk-1", at("g2", a), 0.6), fx("landa-mjuk-5", at("g2", a + 0.65), 0.8)]); }
        l.push(fx("lampa-klick-3", at("g5", 0.1), 0.7)); for (i, a) in UPP.iter().enumerate() { l.extend([fx(&format!("boing-{}", i + 1), at("g5", *a), 0.4), fx("landa-mjuk-2", at("g5", a + SVAV), 0.8)]); }
        l.extend([fx("droppar-1", at("g5", 5.9), 0.35), fx("fniss-5", at("g6", 0.3), 0.5), fx("fniss-8", at("g6", 2.0), 0.5), bit("sus/sus-1", at("g7", 0.3), 0.4, 2.8, 0.6), matta("effekter/sus/sus-1.m4a", at("g8", 0.), at("h1", -0.2), 0.14, 0.6, 0.6), fx("moln-puff-1", at("g8", 0.5), 0.8), fx("fniss-7", at("g8", 6.1), 0.5), matta("effekter/sus/sus-1.m4a", at("h2", 0.), m.langd, 0.12, 0.6, 1.5)]);
        l
    }
}
impl L {
    /// ljuset ur springan mellan locket och lådan, när väskan är stängd
    fn springan<'a>(&self, m: &M, t: f64) -> Svgr<'a> {
        let k = self.lyser(m, t) * e(t, m.t0("f2") + 1.6, m.t0("f2") + 1.9); if k <= 0. { return Svgr::empty(); }
        let (x, y) = (self.vaskan_x(m, t), V_MARK - (V_FOT - SKARV) * VS); let a = 0.9 + 0.1 * sv(t, 0.6);
        let rad = |w: f64, op: f64, f: &'static str| svgr!(<path d={format!("M{:.1} {y:.1} H{:.1}", x - 300., x + 302.)} fill="none" stroke={f} stroke-width={w} stroke-linecap="round" opacity={op * k * a} />);
        svgr!(<g>{rad(66., 0.16, "#FFE38C")}{rad(40., 0.26, "#FFE38C")}{rad(20., 0.55, "#FFE79C")}{rad(8., 1., "#FFF6D2")}</g>)
    }
    /// en sak hoppar ur väskan till sin plats i korgen (a: s sedan den lämnade väskan)
    #[allow(clippy::too_many_arguments)]
    fn skutt<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, l: &mut Lager<'a>, a: f64, mal: [f64; 2], b: f64, i: usize, v: f64) {
        let u = a / SVAV; if !(0. ..1.).contains(&u) { return; }
        let [x, y] = kurva([B0 + 340., MARK - 100.], mal, u, [420., 230., 0., 90., 420.][i]); let sk = 0.8 + 0.2 * u; let sak = sakbild(ctx, &m.f.ting[i], x, y, b, v * u - 14. * (PI * u).sin(), [sk, sk]);
        // lastbilen ska till andra sidan: den flyger bakom älgen, aldrig över ansiktet
        if u < 0.2 { l.i_vaskan.push(sak); } else if i == 4 && u < 0.93 { l.mellan.insert(0, sak); } else { l.fram.push(sak); }
    }
}
