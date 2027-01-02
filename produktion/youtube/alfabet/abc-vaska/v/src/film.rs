//! ABC väska V – Älgen ska plocka äpplen, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-v/manus.md.
//! Fem slingor (vantarna som blir bokstavens händer, västen som är för liten, klöven i korgen, våfflan som spegel, vindruvorna som luras ner),
//! dragvagnen och äppelträdet. Mössans boll gungar efter i hela filmen.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

const VANTAR: SakTal = sak("vantar.png", 700., 508., (325., 451.), (350., 470.), 0.46, None, &[]);
const VAST: SakTal = sak("vast.png", 616., 640., (324., 619.), (308., 600.), 0.46, None, &[]);
const KORG: SakTal = sak("korg.png", 599., 640., (300., 600.), (300., 600.), 0.42, None, &[]);
const VAFFLA: SakTal = sak("vaffla.png", 640., 625., (320., 590.), (320., 590.), 0.44, None, &[]);
const DRUVOR: SakTal = sak("druvor.png", 585., 700., (292., 660.), (292., 660.), 0.44, None, &[]);
const APPLET: SakTal = SakTal { fil: "apple.png", w: 300., h: 344., grepp: (150., 310.), grepp_fram: (150., 310.), fot: (150., 332.), skala: 0.46, kant: 6., mun: None, bett: &[], mun_steg: (0., 0.), hand_over: true };

const SLAG: &[Slag] = &[
    // öppningen: nyper ett osynligt äpple ur luften, två gånger
    slag("a1", Sidan, 7.0, &[(3.0, "Hej, älgen!"), (5.0, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska plocka äpplen!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven V!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på V får följa med.")]),
    // 1 vantarna blir bokstavens händer
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 2.8, &[(0.8, "Vad letar älgen efter?")]),
    slag("1c", Sidan, 2.6, &[]),
    slag("1d", Sidan, 2.4, &[(0.4, "Vantar!")]),
    slag("1x", Sidan, 7.4, &[(5.0, "Nu har V händer!")]),
    slag("1e", Sidan, 6.6, &[(0.5, "Börjar vantar på V?")]),
    slag("1f", Sidan, 2.9, &[(0.2, "Ja! Vantar börjar på V.")]),
    slag("1y", Sidan, 1.8, &[]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.5, &[(1.4, "Vantarna ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 västen är för liten
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.1, &[(0.8, "Vad hämtar älgen nu?")]),
    slag("2x", Sidan, 11.1, &[(3.3, "Är västen för liten?"), (8.4, "Hoppsan! Där flög knappen!")]),
    slag("2d", Sidan, 2.4, &[(0.4, "En väst!")]),
    slag("2e", Sidan, 5.2, &[(0.5, "Börjar väst på V?")]),
    slag("2f", Sidan, 2.8, &[(0.2, "Ja! Väst börjar också på V.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.5, &[(1.4, "Västen ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 klöven i korgen
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 2.9, &[(0.8, "Vad är det som knarrar?")]),
    slag("3x", Sidan, 8.4, &[(3.7, "Älgen har klivit i korgen!")]),
    slag("3d", Sidan, 2.4, &[(0.4, "En korg!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar korg på V?")]),
    slag("3f", Sidan, 3.1, &[(0.2, "Nej. Korg börjar på K.")]),
    slag("3g", Sidan, 4.8, &[(0.4, "Korgen får stanna hemma.")]),
    // 4 våfflan är en spegel
    slag("4q", Uppifran, 2.6, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.6, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 3.0, &[(1.0, "Vad är det som fräser?")]),
    slag("4x", Sidan, 9.4, &[(3.5, "Speglar sig älgen?"), (7.5, "Det är ju en våffla!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Våffla börjar på V.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.5, &[(1.4, "Våfflan ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 vindruvorna luras ner
    slag("5q", Uppifran, 4.6, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 5.0, &[(1.6, "Vindruvorna hänger så högt!")]),
    slag("5x", Sidan, 7.4, &[(5.5, "Nu fick älgen dem!")]),
    slag("5d", Sidan, 2.4, &[(0.4, "Vindruvor!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Vindruvor börjar på V.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.6, &[(1.4, "Vindruvorna ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska. En vante pekar på väskan
    slag("f1", Uppifran, 9.5, &[(0.3, "Vad ligger i väskan?"), (2.4, "Vantar."), (3.6, "Väst."), (4.8, "Våffla."), (6.0, "Vindruvor."), (7.7, "Alla börjar på V!")]),
    slag("f2", Sidan, 10.2, &[(5.2, "Vad pekar vanten på?"), (7.5, "Väska börjar också på V!")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu går älgen till äppelträdet.")]),
    // äppelträdet
    slag("g1", Sidan, 5.2, &[(3.7, "Framme!")]),
    slag("g2", Sidan, 7.0, &[(2.5, "Men var ska äpplena ligga?"), (5.2, "Korgen är ju hemma.")]),
    slag("g3", Sidan, 7.0, &[(0.4, "Kritan ritar något på V."), (3.2, "Hmm."), (4.8, "Vad blir det?")]),
    slag("g4", Sidan, 6.0, &[(0.4, "En vagn!"), (2.0, "Vagn börjar på V."), (4.1, "Tack, kritan!")]),
    slag("g5", Sidan, 5.9, &[(0.4, "Vantar."), (1.6, "Väst."), (2.8, "Våffla."), (4.4, "Och vindruvor!")]),
    slag("g6", Sidan, 8.4, &[(1.2, "Så många äpplen!"), (6.3, "Och ett äpple till V!")]),
    slag("g7", Sidan, 4.0, &[]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven V."), (2.2, "Vantar."), (3.4, "Väst."), (4.6, "Våffla."), (5.8, "Vindruvor."), (7.0, "Vagn."), (8.6, "Alla börjar på V!")]),
    slag("h2", Sidan, 6.6, &[(0.8, "Hej då, älgen!"), (2.9, "Hej då, V!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-v",
    vagg: "#FDE6D0", golv: "#FEF3E8", list: "#EFC9A6", skugga: "#7A4218", farg: "#9E2F4F", linje: "#7E2440",
    toner: ["abc-v-recept-3/x-glad.m4a", "abc-v-recept-3/x-ja.m4a", "abc-v-recept-3/x-nej.m4a", "abc-v-recept-3/x-hejda.m4a"],
    huvud: [0., 130., 36., 46.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [297.8, 51.4, 416.0, 279.6], plagg_under: false,
    ting: [
        Ting { bild: "vantar", wh: [700., 508.], ord: "vantar", tal: &VANTAR, v: -4., ut: 1., hand: [964., 466.], slapp: [941., 456.] },
        Ting { bild: "vast", wh: [616., 640.], ord: "väst", tal: &VAST, v: -4., ut: -1., hand: [944., 427.], slapp: [914., 413.] },
        Ting { bild: "korg", wh: [599., 640.], ord: "korg", tal: &KORG, v: -4., ut: 1., hand: [952., 442.], slapp: [928., 415.] },
        Ting { bild: "vaffla", wh: [640., 625.], ord: "våffla", tal: &VAFFLA, v: -4., ut: -1., hand: [950., 436.], slapp: [926., 426.] },
        Ting { bild: "druvor", wh: [585., 700.], ord: "vindruvor", tal: &DRUVOR, v: -4., ut: 1., hand: [950., 427.], slapp: [924., 415.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[1],
    charm: true, bonk: true, ute_kam: [900., 470., 0.8], vaska_ute: 130., alg_ute: AX,
    ritad: Ritad { bild: "vagn.png", wh: [1000., 413.], skala: VAGN_B / 1000., x: VAGN_X, fot: VAGN_FOT, ord: "vagn", kontur: include_str!("../data/vagn-kontur.json"), vanta: [-430., -150.], farg: "#7A2A1C" },
    hopp: &[Hopp { i: 2, slag: "g5", s: 1.5, mal: [380., 1125.], b: 205., hojd: 330. }, Hopp { i: 4, slag: "g5", s: 2.7, mal: [1010., 1125.], b: 195., hojd: 820. }],
};

// ---- måtten ----
const FALLFRUKT: f64 = 588.;              // äpplet som ligger framför klöven (g1, g2)
const AX: f64 = 740.;                     // älgen vid trädet
const VAGN_X: f64 = 1500.;
const VAGN_B: f64 = 800.;
const VAGN_FOT: f64 = MARK + 8.;
const B0: f64 = 4200.;                    // vägen hem (g7, h2): samma äng på en annan plats i världen, så att motorns vagn och saker inte syns
const PAFF: [f64; 3] = [3.8, 4.25, 4.7];  // s in i 1x: vantarna klappar
const DIT: [[f64; 2]; 2] = [[1.4, 2.3], [1.55, 2.6]];      // s in i 1x: var vante lämnar handen och landar på märket
const HEM: [[f64; 2]; 2] = [[0.15, 1.1], [0.3, 1.3]];      // s in i 1y: tillbaka till handen
const UPP_G5: [[f64; 2]; 2] = [[0.45, 1.35], [0.65, 1.6]]; // s in i g5: ur väskan till märket
const PLOPP: f64 = 7.6;                   // s in i 2x: knappen flyger
const KORGLYFT: f64 = 46.;                // så mycket högre står älgen med klöven i korgen: benet syns ner i öppningen
const FLYGER: [f64; 2] = [6.2, 7.1];      // s in i 3x: korgen från klöven till handen
const TRILLAR: f64 = 6.6;                 // s in i 4x: bollen trillar åt fel håll igen
const NYP: [f64; 2] = [3.9, 5.2];         // s in i a1: hoppen efter de osynliga äpplena
const HOPP_5A: [f64; 2] = [2.4, 3.6];
const KNIPS: f64 = 4.9;                   // s in i 5x
const PEKAR: f64 = 5.0;                   // s in i f2: vanten viker sig ner över väskan
const SPARK: [f64; 2] = [1.0, 1.65];      // s in i g2: äpplet från gräset till klöven
const KAST_G4: f64 = 4.6;                 // det första äpplet i vagnen
const FANGAR: f64 = 6.0;                  // s in i g6: bokstaven fångar äpplet
/// äpplena i gräset [mitten x, foten y], och deras plats i vagnen (mitten, i världen). Det sista är bokstavens
const GRAS: [[f64; 2]; 8] = [[1150., 1060.], [1250., 1122.], [1360., 1060.], [1470., 1120.], [1590., 1062.], [1720., 1116.], [1950., 1000.], [2010., 1112.]];
const I_VAGN: [[f64; 2]; 8] = [[1290., 588.], [1190., 592.], [1400., 590.], [1510., 588.], [1612., 592.], [1240., 508.], [1348., 504.], [1455., 506.]];
const APPLE_B: f64 = 117.;

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
/// ett hopp: 0–1–0 som en parabel mellan a och b
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
/// blicken, efter att uttrycket är satt: uttrycket har sin egen blick och skriver annars över den
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
fn arm(fp: Fp, i: usize, h: f64, k: f64) -> Fp { bas(fp, move |f, p| R.satt(f, p, i, h, k)) }
fn vante<'a>(ctx: &FFramesContext<'a, '_>, i: usize, [x, y]: [f64; 2], b: f64, v: f64) -> Svgr<'a> { bild(ctx, ["vante-1.png", "vante-2.png"][i], [333., 508.], x, y, b, v, [1., 1.], 1.) }

// ---- i älgens rigg ----
/// västen på älgen, ur Flow-bilden av älgen med västen på: rutan i riggens mått (klader/reflexvast/cut/vast-pa.json)
const PA: [f64; 4] = [233., 330.5, 547.5, 455.5];
/// drag: hur framstyckena är sträckta från kroppens kant, 1 som i bilden (öppen), KNAPPT när de möts mitt på magen. knapp: skakar när den är på väg att lossna, None när den är borta
const KNAPPT: f64 = 1.155;
fn vasten<'a>(ctx: &FFramesContext<'a, '_>, drag: f64, knapp: Option<f64>) -> Svgr<'a> {
    let halva = |id: &'static str, x0: f64, kant: f64| ctx.get_image("vast-pa.png").map(|im| svgr!(<g transform={format!("translate({kant} 0) scale({drag:.4} 1) translate({} 0)", -kant)}>
        <clipPath id={id}><rect x={x0} y="300" width="300" height="600" /></clipPath><g clip-path={format!("url(#{id})")}><image href={im.href()} x={PA[0]} y={PA[1]} width={PA[2]} height={PA[3]} /></g></g>));
    svgr!(<g>{halva("vast-v", 209., 246.)}{halva("vast-h", 509., 771.)}{knapp.map(|k| bild(ctx, "knapp.png", [160., 160.], 508.5 + 5. * k * sv(k * 3., 4.), 664., 104. + 10. * k, 0., [1., 1.], 1.))}</g>)
}

// ---- den glipande väskan (f2) ----
const GLIPAR: std::ops::Range<f64> = 3.0..9.95;      // så länge ritas väskan här i stället för av motorn: i motorns glipa ligger hela paret, och då syns tre vantar
/// den stängda väskan med locket vridet uppåt i framkanten: bara en vante syns i glipan, den andra (vanten) är den som vinkar
fn glipan<'a>(m: &M, ctx: &FFramesContext<'a, '_>, glip: f64, skak: f64, vanten: Option<Svgr<'a>>) -> Svgr<'a> {
    let v = 5.5 * glip; let tan = v.to_radians().tan(); let tr = format!("translate({:.2} {:.2}) rotate({skak:.2} 500 {V_FOT}) scale({VS})", VX - 500. * VS, V_MARK - V_FOT * VS); let del = |n: &str| ctx.get_image(n).map(|im| svgr!(<image href={im.href()} width="1000" height="722" />));
    svgr!(<g>{m.skugga(VX + 10., V_MARK + 4., 500. * VS * 0.9, 12., 0.13)}<g transform={tr.clone()}>
            <path d={format!("M70 {SKARV} L935 {} L935 {:.1}Z", SKARV + 6., SKARV - 865. * tan)} fill="#E2CDA2" /><clipPath id="glipa-v"><path d={format!("M70 {SKARV} L862 {} L862 {:.1}Z", SKARV + 6., SKARV - 792. * tan)} /></clipPath>
            <g clip-path="url(#glipa-v)">{sakbild(ctx, &m.f.ting[0], 850., SKARV - 20. - 40. * glip, 300., -24., [1., 1.])}</g></g>
        {vanten}<g transform={tr}>{del("vaska-bas.png")}<g transform={format!("rotate({:.2} 70 {SKARV})", -v)}>{del("vaska-lock-ut.png")}</g></g></g>)
}

// ---- ängen ----
fn angen<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Svgr<'a> {
    let moln = |n: &str, wh: [f64; 2], x: f64, y: f64, b: f64| bild(ctx, n, wh, x, y, b, 0., [1., 1.], 0.97);
    svgr!(<g transform={format!("translate({x0} 0)")}>
        <linearGradient id="dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A9DAF2" /><stop offset="100%" stop-color="#E9F6EE" /></linearGradient>
        <rect x="-900" y="-1000" width="4200" height="760" fill="#A9DAF2" /><rect x="-900" y="-241" width="4200" height={GOLVKANT + 241.} fill="url(#dag)" />
        {moln("moln-mellan.png", [514., 292.], 1080. + 14. * sv(t, 0.02), 40., 420.)}{moln("moln-liten.png", [404., 234.], 1860. + 12. * sv(t + 9., 0.02), 190., 300.)}
        <path d="M-900 800 C-500 660 0 640 600 710 C1100 760 1700 650 2300 670 C2800 680 3100 740 3300 800 V900 H-900Z" fill="#C2E3BC" />
        <path d={format!("M-900 1700 V840 C-200 {y} 600 {y} 1200 {y} C1900 {y} 2700 {y} 3300 850 V1700Z", y = GOLVKANT)} fill="#AAD88F" /><path d={format!("M-900 840 C-200 {y} 600 {y} 1200 {y} C1900 {y} 2700 {y} 3300 850", y = GOLVKANT)} fill="none" stroke="#8FC274" stroke-width="7" />
    </g>)
}
fn tradet<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, x: f64) -> Svgr<'a> { svgr!(<g>{m.skugga(x, 846., 230., 16., 0.12)}{vajar(star_bild(ctx, "trad.png", [784., 1020.], x, 850., 800.), t, x, 850., 0.4, 0.13, 0.)}</g>) }
fn tuvor<'a>(ctx: &FFramesContext<'a, '_>, t: f64, x0: f64) -> Vec<Svgr<'a>> {
    [(-130., "tuva-bred.png", [460., 270.], 360.), (2060., "tuva-klover.png", [300., 302.], 200.)].into_iter().map(|(x, n, wh, b)| vajar(star_bild(ctx, n, wh, x0 + x, 1168., b), t, x0 + x, 1168., 1., 0.17, x)).collect()
}
fn applet<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], v: f64, d: f64) -> Svgr<'a> { bild(ctx, "apple.png", [300., 344.], x, y, APPLE_B, v, [1. + 0.08 * d, 1. - 0.1 * d], 1.) }

pub struct V;
impl V {
    /// hur mycket locket glipar i f2, 0–1
    fn gap(&self, s: f64) -> f64 { 0.8 * e(s, 3.05, 3.4) * (1. - e(s, 9.5, 9.9)) }
    /// hur mycket mössans boll lutar: en fjäder som följer efter huvudets fart och lutning, och skämtens egna knuffar
    fn bollen(&self, m: &M, t: f64) -> f64 {
        let id = m.slag_vid(t).0.id; let x = |t: f64| m.algen(t).filter(|_| m.slag_vid(t).0.id == id).map(|(x, (f, p), _)| x + 11. * (f.luta + p.bas.luta) + 30. * p.bas.rikt);
        const D: f64 = 1. / 30.; let mut lut = 0.; let mut forra = [x(t + D), x(t)];
        for j in 0..36 { let nu = x(t - D * (j + 1) as f64); if let (Some(a), Some(b), Some(c)) = (forra[0], forra[1], nu) { let acc = (a - 2. * b + c) / (D * D); let tau = D * j as f64; lut -= acc * (-3.6 * tau).exp() * sv(tau, 1.7) * D; } forra = [forra[1], nu]; }
        let s = t - m.t0(id);
        let egen = match id {
            "4x" => { let knuff = 24. * puls(s, 2.3, 2.7) - 20. * puls(s, 2.8, 3.2); let ner = e(s, TRILLAR, TRILLAR + 0.22) * (1. - e(s, 8.4, 8.8)); knuff - 40. * ner * (1. + 0.3 * (-5. * (s - TRILLAR - 0.2).max(0.)).exp() * sv(s - TRILLAR - 0.2, 2.)) }
            "5x" => 17. * sv(s, 0.8) * stund(s, 0.4, KNIPS - 0.1, 0.4),
            _ => 0.,
        };
        kl(-46., 46., kl(-34., 34., 0.055 * lut) + egen)
    }
    /// bokstavens händer: [x, y, grader, hur stora] i märkets mått, och äpplet mellan dem
    fn hander(&self, m: &M, t: f64) -> [[f64; 4]; 2] {
        let at = |id: &str, s: f64| m.t0(id) + s; let pa = |i: usize| { let (a, b) = (at("1x", DIT[i][1]), at("1y", HEM[i][0])); let (c, d) = (at("g5", UPP_G5[i][1]), at("h1", 0.));
            if (a..b).contains(&t) || (c..d - 0.3).contains(&t) { 1. } else if (d - 0.3..d + 0.3).contains(&t) { 1. - e(t, d - 0.3, d - 0.05) } else { e(t, at("h2", 0.6), at("h2", 0.85)) } };
        let paff = PAFF.iter().map(|&a| at("1x", a)).chain([at("1e", 5.45), at("1e", 5.9), at("g5", 2.3)]).map(|a| puls(t, a - 0.16, a + 0.16)).fold(0., f64::max);
        let f = t - at("g6", FANGAR); let redo = e(f, -0.7, -0.35) * (t < at("h1", 0.)) as u8 as f64; let grep = e(f, -0.08, 0.04) * redo; let hejda = t - m.t0("h2");
        std::array::from_fn(|i| { let sg = [-1., 1.][i]; let duns = puls(t, if t < m.t0("g1") { at("1x", DIT[i][1]) } else { at("g5", UPP_G5[i][1]) }, if t < m.t0("g1") { at("1x", DIT[i][1] + 0.3) } else { at("g5", UPP_G5[i][1] + 0.3) });
            let (x, y, v) = (112. + 3. * sv(t, 0.4), 18. + 4. * sv(t + 0.3 * i as f64, 0.5), 14.); let (x, y, v) = (mix(x, 34., paff), mix(y, -84., paff), mix(v, -8., paff)); let (x, y, v) = (mix(x, mix(74., 45., grep), redo), mix(y, -92., redo), mix(v, -12., redo));
            let (y, v) = if i == 1 && hejda > 0. { let w = stund(hejda, 0.9, 5.8, 0.3); (y - 46. * w, v + 22. * w * sv(hejda, 1.5)) } else { (y, v) };
            [sg * x, y, sg * v, pa(i) * (1. + 0.2 * duns)] })
    }
    /// var vanten i är när den flyger: i handen (paret) → märket, i skärmen
    fn vant_i_handen(&self, m: &M, i: usize) -> [f64; 3] { let tg = &m.f.ting[0]; let k = tg.tal.skala * ES; let d = [-183.5, 183.5][i] * k; let v = tg.v.to_radians(); [tg.hand[0] + d * v.cos(), tg.hand[1] + d * v.sin(), 333. * k] }
    fn flyg_vante<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, i: usize, u: f64, fran: [f64; 3], s: f64) -> Svgr<'a> {
        let sg = [-1., 1.][i]; let mal = [HORN_XY[0] + sg * 112., HORN_XY[1] + 18.]; let _ = m; let w = mjuk(u) * 0.5 + u * 0.5; let [x, y] = kurva([fran[0], fran[1]], mal, w, [90., 150.][i]);
        vante(ctx, i, [x, y + 16. * sv(s, 2.6) * (PI * u).sin()], mix(fran[2], VANT_B, w), -4. * (1. - u) + sg * 14. * u + 26. * sv(s, 2.6) * (PI * u).sin())
    }
    /// klasen i rankan (5a, 5x): mitten i höjdled, och hur mycket den gungar
    fn klasen(&self, m: &M, id: &str, s: f64) -> [f64; 2] {
        let ner = m.f.ting[4].hand[1]; const UPPE: f64 = 170.;
        if id == "5a" { let y = mix(-330., UPPE, e(s, 0.1, 1.2)) + 22. * (-3. * (s - 1.1).max(0.)).exp() * sv((s - 1.1).max(0.), 1.6) - 190. * HOPP_5A.iter().map(|&a| stund(s, a + 0.12, a + 1.0, 0.22)).sum::<f64>(); [y, 4. * sv(s, 0.7)] }
        else { [UPPE + (ner - UPPE) * (0.45 * e(s, 0.9, 1.9) + 0.55 * e(s, 2.3, 3.4)), 4. * sv(s + 5.0, 0.7) * (1. - e(s, 3.2, 4.2)) + m.f.ting[4].v * e(s, 3.4, 4.4)] }
    }
    /// vagnen med äpplena, västen, våfflan och vindruvorna i (g7, h2). x: vagnens mitt. Handtaget lyfts mot älgens klöv
    fn tag<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, x: f64, rull: f64, skump: f64) -> Svgr<'a> {
        let k = VAGN_B / 1000.; let (vx, vy) = (x - VAGN_B / 2., VAGN_FOT - 413. * k); let i = |p: [f64; 2], j: usize| [p[0] - VAGN_X + x, p[1] - 9. * skump * sv(rull + 0.13 * j as f64, 3.).abs()];
        let hel = |id: &'static str, x0: f64, b: f64, tr: String| ctx.get_image("vagn.png").map(|im| svgr!(<g transform={tr}><clipPath id={id}><rect x={x0} y="-50" width={b} height="600" /></clipPath><g clip-path={format!("url(#{id})")}><image href={im.href()} width="1000" height="413" /></g></g>));
        let nav = [(190., 304.), (605., 304.)].map(|(cx, cy)| (0..4).map(|j| { let w = (rull * 260. + 90. * j as f64).to_radians(); svgr!(<circle cx={cx + 62. * w.cos()} cy={cy + 62. * w.sin()} r="8" fill="#8C8C92" />) }).collect::<Vec<_>>());
        let [a, b] = nav; let v = [1640., 470.]; let [vafx, vafy] = i(v, 3); let [vsx, vsy] = i([1215., 470.], 5); let [dx, dy] = i([1440., 440.], 7);
        svgr!(<g>{m.skugga(x - 90., VAGN_FOT + 4., VAGN_B * 0.42, 11., 0.13)}
            {sakbild(ctx, &m.f.ting[1], vsx, vsy, 215., -12., [1., 1.])}{sakbild(ctx, &m.f.ting[3], vafx - 20., vafy + 12., 200., 10., [1., 1.])}{sakbild(ctx, &m.f.ting[4], dx, dy, 170., 4., [1., 1.])}
            {(0..7).rev().map(|j| applet(ctx, i(I_VAGN[j], j), [-8., 10., 4., -12., 8., 6., -6.][j], 0.)).collect::<Vec<_>>()}
            <g transform={format!("translate({vx:.2} {vy:.2}) scale({k})")}>{hel("vagn-stang", 757., 300., format!("rotate({STANG} 757 284)"))}{hel("vagn-lada", -20., 779., String::new())}{a}{b}</g></g>)
    }

    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // hoppar och nyper ett osynligt äpple högt uppe, två gånger
            "a1" => { if s < 2.6 { let (x, fp) = springer(s, UTE_H, HEMMA, 2.6, 0.5, None, t); return Some(Some((x, fp, None))); }
                let h: f64 = NYP.iter().map(|&a| bage(s, a, a + 0.62)).sum(); let sats: f64 = NYP.iter().map(|&a| puls(s, a - 0.35, a + 0.03) + puls(s, a + 0.58, a + 0.9)).sum(); let upp = NYP.iter().map(|&a| stund(s, a - 0.4, a + 0.95, 0.22)).sum::<f64>().min(1.); let nojd = e(s, 6.1, 6.25);
                let fp = min(min(star_fp(0.2 * upp, [0., 0.], t), "overraskad", stund(s, NYP[0] - 0.35, 6.1, 0.1)), "jatteglad", nojd); let (f, mut p) = arm(ser(fp, [10., -13.], (1. - nojd) * upp), 1, 80., upp);
                p.bas.upp += 0.5 * upp * (1. - nojd); p.bas.lyft -= 95. * h; p.bas.ben = [14. * kl(0., 1., 5. * h); 2]; p.bas.strack -= 0.06 * sats; fniss(&mut p, s, stund(s, 6.1, 6.9, 0.15)); (HEMMA, (f, p), None) }
            // skakar vantarna, de far iväg. Älgen gapar
            "1x" => { let skak = stund(s, 0.3, 1.45, 0.15); let foljer = stund(s, 1.5, 6.6, 0.2); let gap = stund(s, 1.7, 4.95, 0.1); let glad = e(s, 5.0, 5.15); let kvar = s < DIT[0][0];
                let fp = min(min(min(star_fp(-0.3 * foljer, [-9., -6.], t), "jatteglad", 1. - e(s, 1.4, 1.55)), "overraskad", gap), "jatteglad", glad); let fp = ser(fp, [-14., -10.], foljer * (1. - glad));
                let (f, mut p) = haller(fp, 50. + 9. * sv(s, 2.4) * skak + 14. * puls(s, 1.3, 1.8), 1. - e(s, 2.0, 2.5), v + 10. * sv(s, 2.4) * skak); if !kvar { p.bas.hall[0] = 0.; } fniss(&mut p, s, stund(s, 5.3, 6.6, 0.2)); (HEMMA, (f, p), kvar.then_some(&VANTAR)) }
            "1e" => { let j = m.f.ja_s[0]; let (f, p) = bl(star_fp(-0.2, [-9., -6.], t), m.pa_market(t), e(s, 0.3, 0.8)); (HEMMA, bas(min((f, p), "jatteglad", e(s, j + 0.5, j + 0.65)), |f, p| R.nicka(f, p, s - j - 0.5, 1.0, 2.)), None) }
            "1f" => (HEMMA, gladdans(s - 0.5, t), None),
            "1y" => { let hem = s >= HEM[1][1]; let (f, mut p) = haller(min(star_fp(-0.3 * (1. - e(s, 1.2, 1.5)), [-12., -8.], t), "jatteglad", e(s, 1.25, 1.4)), 50. - 6. * puls(s, 1.1, 1.5), e(s, 0.1, 0.5), v); if !hem { p.bas.hall[0] = 0.; } (HEMMA, (f, p), hem.then_some(&VANTAR)) }
            // stela små steg i den trånga västen. Skakar på huvudet, håller andan, och plopp
            "2x" => { let x = fard(s, UTE_V, HEMMA, 3.0, 0., 0.3); let gar = 1. - e(s, 2.75, 3.0); let n = 2.6 * s; let luft = e(s, 6.2, 6.7) * (1. - e(s, PLOPP - 0.05, PLOPP + 0.1)); let nej = stund(s, 4.5, 6.1, 0.12); let oj = stund(s, PLOPP, 9.0, 0.08); let ut = e(s, PLOPP + 0.3, PLOPP + 0.48);
                let fp = min(min(min(star_fp(0., [0., 0.], t), "mallig", nej), "overraskad", oj), "jatteglad", e(s, 9.0, 9.15)); let fp = ser(fp, [13. * e(s, PLOPP + 0.15, PLOPP + 0.5), -9.], oj); let fp = ser(fp, [0., 11.], stund(s, 3.1, 4.4, 0.15));
                let (mut f, mut p) = bas(fp, |f, p| R.skaka_huvud(f, p, s - 4.6, 1.4, 2.)); f.kind = f.kind.max(luft); f.ogon_s = [f.ogon_s[0] + 0.16 * luft, f.ogon_s[1] + 0.16 * luft]; f.le_bred *= 1. - 0.45 * luft; f.le *= 1. - 0.8 * luft;
                p.bas.bred += 0.075 * luft - 0.02 * puls(s, PLOPP, PLOPP + 0.5); p.bas.strack += 0.045 * luft - 0.05 * puls(s, PLOPP, PLOPP + 0.45); p.bas.lyft -= 26. * bage(s, PLOPP, PLOPP + 0.3); p.bas.luta += 6. * (PI * n).cos() * gar; for i in 0..2 { p.bas.ben_y[i] -= 22. * (PI * (n + i as f64)).sin().max(0.) * gar; }
                let h = 56. + 5. * luft; let (f, p) = arm(arm((f, p), 0, h, 1. - ut), 1, h, 1. - ut); let (f, mut p) = (f, p); fniss(&mut p, s, stund(s, 9.3, 10.4, 0.15)); (x, (f, p), None) }
            // klöven i korgen: knarr, tass, knarr, tass. Skakar på foten, och korgen flyger upp i handen
            "3x" => { let d = 3.4; let n = 8. * kl(0., 1., s / d); let bit = n.fract(); let x = mix(UTE_H, HEMMA, (n.floor() + e(bit, 0.1, 0.8)) / 8.); let gar = s < d; let korgben = (n as usize) % 2 == 0; let skak = stund(s, 4.7, FLYGER[0], 0.15); let spark = puls(s, FLYGER[0] - 0.12, FLYGER[0] + 0.3); let hem = s >= FLYGER[1];
                let oj = stund(s, FLYGER[0] + 0.05, 7.7, 0.1); let fp = min(min(star_fp(if gar { -0.25 } else { 0. }, [0., 0.], t), "overraskad", stund(s, 3.45, 4.5, 0.1).max(oj)), "jatteglad", e(s, 7.7, 7.85)); let fp = ser(fp, [-8., 14.], stund(s, 3.45, FLYGER[0] + 0.1, 0.15)); let fp = ser(fp, [-12., -9.], stund(s, FLYGER[0] + 0.1, 7.1, 0.12));
                let (f, mut p) = fp; if gar { let l = bage(bit, 0.08, 0.85); p.bas.ben_y[if korgben { 0 } else { 1 }] -= if korgben { 46. } else { 26. } * l; p.bas.luta += if korgben { 5. } else { -4. } * l; }
                p.bas.ben_y[0] -= 40. * skak.max(spark); let i_korg = KORGLYFT * (1. - e(s, FLYGER[0], FLYGER[0] + 0.25)); p.bas.lyft -= i_korg; for i in 0..2 { p.bas.ben_y[i] += i_korg; } p.bas.luta += 5. * skak + 4. * sv(s, 3.6) * skak * 0.5; let (f, mut p) = haller((f, p), 50. - 7. * puls(s, FLYGER[1] - 0.05, FLYGER[1] + 0.35), e(s, FLYGER[0] + 0.25, FLYGER[1] - 0.1), v); if !hem { p.bas.hall[0] = 0.; } fniss(&mut p, s, stund(s, 7.8, 8.4, 0.12)); (x, (f, p), hem.then_some(&KORG)) }
            // ledsen, bär ut korgen. Kommer tillbaka på två fria klövar och ruskar på dem
            "3g" => if s < 1.4 { (HEMMA, haller(ser(min(star_fp(-0.2, [0., 0.], t), "ledsen", 1.), [-12., 4.], 1.), 50., 1., v), Some(&KORG)) } else if s < 2.8 { let (x, fp) = springer(s - 1.4, HEMMA, UTE_H, 1.4, 0., Some(v), t); (x, fp, Some(&KORG)) }
                else { let (x, fp) = if s < 4.0 { springer(s - 2.8, UTE_H, HEMMA, 1.2, 0.35, None, t) } else { (HEMMA, star_fp(0., [0., 0.], t)) }; let (f, mut p) = min(fp, "jatteglad", e(s, 3.8, 3.95)); for i in 0..2 { p.bas.ben_y[i] -= 30. * bage(s, 4.05 + 0.32 * i as f64, 4.35 + 0.32 * i as f64); } (x, (f, p), None) },
            // våfflan är en spegel: rättar till bollen, lutar huvudet, ler. Och så trillar bollen åt fel håll igen
            "4x" => { let (x, fp) = if s < 1.7 { springer(s, UTE_V, HEMMA, 1.7, 0.45, Some(v), t) } else { (HEMMA, star_fp(0., [0., 0.], t)) }; let speglar = stund(s, 1.5, 5.0, 0.2) + stund(s, 6.0, 7.3, 0.2); let rattar = stund(s, 2.0, 3.4, 0.25); let lutar = stund(s, 3.4, 4.3, 0.25) - stund(s, 4.2, 5.1, 0.25); let nojd = stund(s, 5.05, 6.15, 0.1); let oj = stund(s, TRILLAR + 0.1, 7.35, 0.08);
                let fp = min(min(min(fp, "mallig", nojd), "overraskad", oj), "jatteglad", e(s, 7.35, 7.5)); let (f, mut p) = ser(fp, [-17., -4. - 6. * oj], speglar.min(1.)); p.bas.rikt = mix(p.bas.rikt, -0.8, speglar.min(1.)); if s < 1.7 { return Some(Some((x, (f, p), Some(&VAFFLA)))); }
                let (f, p) = bas((f, p), |f, p| R.nicka(f, p, s - 5.1, 1.0, 2.)); let (f, mut p) = haller(arm((f, p), 1, 58. + 6. * sv(s, 1.6), rattar), 48., 1., v); p.bas.luta += 7. * lutar - 5. * speglar.min(1.) + 5. * sv(s - 2.2, 1.6) * stund(s, 2.2, 3.3, 0.15); fniss(&mut p, s, stund(s, 7.6, 9.2, 0.2)); (x, (f, p), Some(&VAFFLA)) }
            // klasen hänger för högt: sträcker sig och hoppar, och den guppar upp varje gång
            "5a" => { let h: f64 = HOPP_5A.iter().map(|&a| bage(s, a, a + 0.62)).sum(); let sats: f64 = HOPP_5A.iter().map(|&a| puls(s, a - 0.35, a + 0.03) + puls(s, a + 0.58, a + 0.9)).sum(); let ser_den = e(s, 0.5, 0.9);
                let fp = min(min(star_fp(-0.35 * ser_den, [0., 0.], t), "overraskad", stund(s, 0.5, 1.7, 0.1)), "ledsen", e(s, 4.55, 4.7)); let (f, mut p) = arm(ser(fp, [-13., -12.], ser_den), 0, 80., stund(s, 1.7, 4.7, 0.25)); p.bas.upp += 0.5 * ser_den; p.bas.lyft -= 95. * h; p.bas.ben = [14. * kl(0., 1., 5. * h); 2]; p.bas.strack -= 0.06 * sats; (HEMMA, (f, p), None) }
            // stilla och tyst, tittar bort. Klasen sjunker. Ögonen glider dit, in i kameran, och knips
            "5x" => { let bort = stund(s, 0.35, 3.6, 0.15); let dit = stund(s, 3.5, 4.25, 0.12); let slug = stund(s, 0.35, KNIPS - 0.15, 0.12); let har = s >= KNIPS; let fp = min(min(star_fp(0.25 * bort, [0., 0.], t), "klurig", slug), "jatteglad", e(s, KNIPS - 0.12, KNIPS + 0.03)); let fp = ser(ser(ser(fp, [14., -5.], bort), [-15., 2.], dit), [0., 0.], stund(s, 4.2, KNIPS - 0.1, 0.1));
                let (f, mut p) = haller(fp, 50. + 7. * puls(s, KNIPS - 0.05, KNIPS + 0.35), e(s, KNIPS - 0.22, KNIPS), v); if !har { p.bas.hall[0] = 0.; } p.bas.lyft -= 30. * bage(s, KNIPS + 0.05, KNIPS + 0.4); fniss(&mut p, s, stund(s, 5.9, 7.2, 0.15)); (HEMMA, (f, p), har.then_some(&DRUVOR)) }
            // på väg ut: bokstaven säger till, och en vante vinkar till sig älgen och pekar på väskan
            "f2" => { let vander = stund(s, 1.9, 3.4, 0.2); let hor = e(s, 3.2, 3.5); let gar = e(s, 4.0, 4.7); let x = mix(HEMMA + 90. * e(s, 2.0, 2.7), 1210., gar); let steg = stund(s, 2.0, 2.7, 0.1) + stund(s, 4.0, 4.7, 0.1); let pa_vanten = stund(s, 3.4, 6.5, 0.15); let ner = stund(s, 6.4, 7.1, 0.15); let stora = stund(s, 6.7, 7.75, 0.1); let glad = e(s, 7.75, 7.9);
                let fp = min(min(min(min(star_fp(0.4 * vander * (1. - hor) - 0.4 * hor * (1. - glad), [0., 0.], t), "jatteglad", stund(s, 0.9, 3.2, 0.12)), "overraskad", stund(s, 3.3, 4.0, 0.1).max(stora)), "klurig", stund(s, 5.0, 6.6, 0.12)), "jatteglad", glad);
                let (f, mut p) = ser(ser(fp, [-13., 1.], pa_vanten), [-13., 13.], ner.max(stund(s, 7.0, 7.75, 0.1))); for i in 0..2 { p.bas.ben[i] += [9., -9.][i] * sv(s - 2., 1.8) * steg; } p.bas.lyft -= 34. * bage(s, 7.8, 8.15); if s < 0.95 { return Some(Some((HEMMA, m.pa_vaskan(1., t), None))); } (x, (f, p), None) }
            // sparkar upp ett äpple i klöven. Var ska det ligga?
            "g2" => if s < 2.3 { let har = s >= SPARK[1]; let ned = stund(s, 0.2, SPARK[0], 0.12); let fp = min(min(star_fp(-0.3, [0., 0.], t), "klurig", ned), "jatteglad", stund(s, SPARK[1], 2.25, 0.08)); let fp = ser(ser(fp, [-10., 13.], ned), [-12., -4.], stund(s, SPARK[0], SPARK[1], 0.08));
                    let (f, mut p) = haller(fp, 50. - 7. * puls(s, SPARK[1] - 0.05, SPARK[1] + 0.35), e(s, SPARK[0] + 0.1, SPARK[1] - 0.05), -4.); if !har { p.bas.hall[0] = 0.; } let sp = puls(s, SPARK[0] - 0.2, SPARK[0] + 0.25); p.bas.ben_y[0] -= 34. * sp; p.bas.ben[0] += 16. * sp; p.bas.luta += 4. * sp; (AX, (f, p), har.then_some(&APPLET)) }
                else { let rakt = e(s, 2.3, 2.7); let r = lin(s, &[(2.7, 0.), (3.1, 1.), (3.7, 1.), (4.1, -1.), (4.7, -1.), (5.0, 0.), (6.6, 0.)]); let fp = min(min(star_fp(0.45 * r, [0., 0.], t), "skeptisk", stund(s, 2.8, 4.9, 0.12)), "ledsen", e(s, 5.1, 5.25)); let (f, p) = haller(ser(ser(fp, [13. * r, -1.], r.abs()), [-11., 0.], e(s, 5.0, 5.3)), 50., rakt, -4.); (AX, (f, p), Some(&APPLET)) },
            "g3" => (AX, haller(min(star_fp(0.5, [13., 1.], t), "overraskad", stund(s, 0.9, 2.2, 0.12)), 50., 1., -4.), Some(&APPLET)),
            // och det första äpplet åker i vagnen
            "g4" => { let kast = e(s, KAST_G4 - 0.12, KAST_G4 + 0.1); let har = s < KAST_G4; let fp = min(star_fp(0.5, [13., 2.], t), "jatteglad", stund(s, 0.5, 4.2, 0.15).max(e(s, 5.3, 5.45))); let (f, mut p) = haller(fp, 50. - 8. * puls(s, KAST_G4 - 0.5, KAST_G4 - 0.05) + 30. * kast, 1. - e(s, KAST_G4 + 0.3, KAST_G4 + 0.7), -4.); if !har { p.bas.hall[0] = 0.; }
                p.bas.lyft -= 22. * bage(s, KAST_G4 - 0.1, KAST_G4 + 0.25); (AX, (f, p), har.then_some(&APPLET)) }
            "g5" => { let upp = stund(s, 0.4, 1.6, 0.15); let k = stund(s, 1.5, 2.6, 0.15); let vag = stund(s, 2.7, 3.7, 0.15); let hem = s >= DRUV_G5[1]; let ner = stund(s, 3.7, 4.65, 0.12);
                let fp = min(star_fp(-0.3 * (upp + k + ner) + 0.35 * vag, [0., 0.], t), "jatteglad", stund(s, -1., 0.5, 0.1).max(e(s, 4.65, 4.8))); let fp = ser(fp, [-13. * (upp + k + ner) + 12. * vag, -11. * upp + 9. * k + 8. * vag - 2. * ner], (upp + k + vag + ner).min(1.)); let (f, mut p) = haller(fp, 50. - 7. * puls(s, DRUV_G5[1] - 0.05, DRUV_G5[1] + 0.35), e(s, 4.0, 4.5), -4.); if !hem { p.bas.hall[0] = 0.; } (AX, (f, p), hem.then_some(&DRUVOR)) }
            "g6" => { let mot_v = stund(s, 5.1, 6.6, 0.15); let fp = min(min(star_fp(0.4 - 0.8 * mot_v, [0., 0.], t), "jatteglad", stund(s, -1., 5.1, 0.12)), "overraskad", stund(s, 5.15, FANGAR + 0.1, 0.1)); let fp = min(fp, "jatteglad", e(s, FANGAR + 0.1, FANGAR + 0.25)); let (f, mut p) = haller(ser(fp, [-13., -12.], mot_v), 50., 1., -4.); fniss(&mut p, s, stund(s, 1.0, 4.6, 0.3)); p.bas.lyft -= 36. * (bage(s, FANGAR + 0.2, FANGAR + 0.55) + bage(s, FANGAR + 0.6, FANGAR + 0.95)); (AX, (f, p), Some(&DRUVOR)) }
            "g7" => { let x = tag_x(s); let (f, mut p) = min(gang(s, B0 + 1330., B0 + 2700., 4.2, 0.5, 0., 112.5, 1.).3, "jatteglad", 1.); p.bas.gang = 0.; p.bas.rikt = 0.; p.bas.armar[0] = 0.; p.bas.luta *= 0.25; p.bas.lyft *= 0.25; p.bas.boj *= 0.25; (x, (f, p), None) }
            "h2" => (B0 + 1330., vinka(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), s - 0.4, stund(s, 0.4, 5.8, 0.3)), None),
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
}
const HORN_XY: [f64; 2] = [195., 180.];
const VANT_B: f64 = 64.;
const STANG: f64 = -58.;                  // vagnens handtag lyft mot klöven
const DRUV_G5: [f64; 2] = [3.75, 4.6];
fn tag_x(s: f64) -> f64 { fard(s, B0 + 1330., B0 + 2700., 4.2, 0.5, 0.) }

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-plocka-applen", "04-kritan-ritar-en-bokstav", "05-bokstaven-ve", "06-bara-saker-pa-ve-far-folja", "07-vad-letar-algen-efter", "08-vantar", "09-nu-har-ve-hander", "10-borjar-vantar-pa-ve", "11-ja-vantar-borjar-pa-ve", "12-vantarna-ligger-i-vaskan", "13-vad-hamtar-algen-nu", "14-ar-vasten-for-liten", "15-hoppsan-dar-flog-knappen", "16-en-vast", "17-borjar-vast-pa-ve", "18-ja-vast-borjar-ocksa-pa-ve", "19-vasten-ligger-i-vaskan", "20-vad-ar-det-som-knarrar", "21-algen-har-klivit-i-korgen", "22-en-korg", "23-borjar-korg-pa-ve", "24-nej-korg-borjar-pa-ka", "25-korgen-far-stanna-hemma", "26-vad-fattas-har", "27-vad-ar-det-som-fraser", "28-speglar-sig-algen", "29-det-ar-ju-en-vaffla", "30-vaffla-borjar-pa-ve", "31-vafflan-ligger-i-vaskan", "32-och-vad-fattas-har", "33-vindruvorna-hanger-sa-hogt", "34-nu-fick-algen-dem", "35-vindruvor", "36-vindruvor-borjar-pa-ve", "37-vindruvorna-ligger-i-vaskan", "38-vad-ligger-i-vaskan", "39-vantar", "40-vast", "41-vaffla", "42-vindruvor", "44-alla-borjar-pa-ve", "45-vad-pekar-vanten-pa", "46-vaska-borjar-ocksa-pa-ve", "47-nu-gar-algen-till", "48-framme", "49-men-var-ska-applena-ligga", "50-korgen-ar-ju-hemma", "51-kritan-ritar-nagot-pa-ve", "52-hmm", "53-vad-blir-det", "54-en-vagn", "55-vagn-borjar-pa-ve", "56-tack-kritan", "08-vantar", "40-vast", "41-vaffla", "57-och-vindruvor", "58-sa-manga-applen", "59-och-ett-apple-till-ve", "60-bokstaven-ve", "08-vantar", "40-vast", "41-vaffla", "35-vindruvor", "43-vagn", "44-alla-borjar-pa-ve", "61-hej-da-algen", "62-hej-da-ve"];

/// älgens stämningsljud (motor/rost-tider.py föreslår listan, verktyg/algljud.json)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("2i", 0.5, "alg-hihi/alg-hihi-1", 1.12), ("3a", 0.3, "alg-hmm/alg-hmm-1", 0.92), ("3g", 2.4, "alg-hmpf/alg-hmpf-1", 0.62), ("4i", 0.5, "alg-hihi/alg-hihi-2", 1.01), ("f2", 2.2, "alg-suck/alg-suck-2", 1.06)];

impl Bokstav for V {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-v", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let mut a = self.skamt(m, t, id, s); if let (Some(Some((_, (f, _), _))), "2x") = (&mut a, id) { f.kind = 0.; } a }      // kinderna ligger under västens axlar
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> {
        match id { "3x" => Some([1100., 560., 1.1]), "4x" => Some([1130., 520., 1.35]), "5a" | "5x" => Some([1080., 480., 1.12]), "f2" => Some([900., 560., 1.12]), "g7" => Some([B0 + 1100., 540., 1.]), "h2" => Some([B0 + 1000., 520., 0.92]), _ => None }
    }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { if GLIPAR.contains(&(t - m.t0("f2"))) { return -3000.; } if t >= m.t0("g7") - 1e-4 { let s = t - m.t0("g7"); if t < m.t0("h1") { tag_x(s) - 1390. } else { B0 - 60. } } else { m.vaskan_x(t) } }
    fn vaskan(&self, m: &M, t: f64) -> [f64; 2] { let s = t - m.t0("g7"); let f = t - m.t0("f2"); let k = stund(f, 3.1, 3.6, 0.1); [1.2 * sv(f, 5.) * k, 3. * sv(s, 2.4).abs() * stund(s, 0.2, 4.0, 0.2)] }
    fn lock(&self, m: &M, t: f64) -> f64 { let g = t - m.t0("g5"); if t >= m.t0("g7") - 1e-4 { 0. } else if g > -0.1 { e(g, 0., 0.4) } else if m.ute(t) { 0. } else { m.lock(t) } }
    fn small(&self, m: &M) -> Vec<f64> { vec![m.t0("2x") + PLOPP] }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { vec![(m.t0("1x") + 3.0, 1, false), (m.t0("f2") + 2.9, 1, false), (m.t0("f2") + 7.3, 2, false), (m.t0("g6") + FANGAR + 0.15, 1, false)] }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        let _ = (m, t);
        match id {
            // tittar på den ena handen, på den andra, och klappar
            "1x" => { let k = lin(s, &[(1.4, 0.8), (2.2, 0.6), (2.35, -1.), (2.75, -1.), (2.9, 1.), (3.4, 1.), (3.55, 0.), (9., 0.)]); Min { blick: Some(k), hopp: 10. * PAFF.iter().map(|a| puls(s, a - 0.1, a + 0.2)).sum::<f64>(), ..Min::default() } }
            "2x" => Min { blick: (s > PLOPP - 0.1).then(|| 0.3 + 0.7 * e(s, PLOPP, PLOPP + 0.5)), ..Min::default() },
            "3b" => Min { blick: Some(0.8), ..Min::default() },
            "4b" => Min { blick: Some(-0.8), ..Min::default() },
            "f2" => Min { blick: Some(0.35), hopp: 12. * puls(s, 6.9, 7.2), ..Min::default() },
            "g6" => Min { blick: Some(mix(0.7, 0., e(s, FANGAR - 0.6, FANGAR - 0.2))), hopp: 14. * puls(s, FANGAR, FANGAR + 0.3), ..Min::default() },
            _ => Min::default(),
        }
    }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let h = self.hander(m, t); let hand = |i: usize| (h[i][3] > 0.01).then(|| vante(ctx, i, [h[i][0], h[i][1]], VANT_B * h[i][3], h[i][2]));
        let f = t - m.t0("g6") - FANGAR; let hejda = t - m.t0("h2"); let app = if hejda > 0. { Some([h[0][0] - 2., h[0][1] - 62., 56. * h[0][3]]) } else if f >= 0. && t < m.t0("h1") + 0.3 { Some([0., -96. - 5. * bage(f, 0., 0.3), 62. * h[0][3]]) } else { None };
        svgr!(<g>{app.filter(|a| a[2] > 1.).map(|[x, y, b]| bild(ctx, "apple.png", [300., 344.], x, y, b, 0., [1., 1.], 1.))}{hand(0)}{hand(1)}</g>)
    }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] {
        let k = (PI * u).sin();
        match i {
            1 => [0., 26. * (6. * PI * u).sin() * k, 170. * u + 24. * (6. * PI * u).sin() * k],          // fladdrar som två fåglar
            2 => [60. * (3. * PI * u).sin() * k, -40. * k, 170. * u + 20. * (3. * PI * u).sin() * k],     // singlar
            4 => [0., 330. * u * (1. - u), 170. * u],                                                    // rakt och platt
            _ => [0., 0., 130. * u - 16. * (4. * PI * u).sin() * k],                                     // i en båge, klasen släpar efter
        }
    }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] {
        if s <= 0. { return [0.; 3]; }
        let ut = |hz: f64, tid: f64| sv(s, hz) * (1. - kl(0., 1., s / tid));
        match i { 1 => [0., -14. * bage(s, 0.3, 0.6), 7. * ut(2., 1.0)], 2 => [0., 0., 5. * ut(1.4, 1.2)], 4 => [0., 0., 12. * ut(1.1, 1.3)], _ => [0., -18. * bage(s, 0.35, 0.65), 5. * ut(2.2, 1.0)] }
    }
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); let [x, y, b, h] = FILM.plagg;
        let vast = (sl.id == "2x").then(|| vasten(ctx, { let u = (s - PLOPP).max(0.); mix(KNAPPT, 0.95, e(s, PLOPP, PLOPP + 0.18)) - 0.05 * (-4. * u).exp() * sv(u, 2.2) * e(u, 0.1, 0.2) }, (s < PLOPP).then(|| e(s, 6.3, PLOPP))));
        // västen sitter på kroppen: tillbaka genom ansiktets vridning (samma räkning som drag i ella.rs), så att den inte glider med när älgen skakar på huvudet
        let still = m.algen(t).map_or(String::new(), |(_, (_, p), _)| { let b = &p.bas; let (r, a, sk) = (b.rikt, b.rikt.abs(), b.skak[0]);
            format!("translate(512 430) scale({:.5} 1) translate(-512 -430) rotate({:.4} 512 430) translate({:.3} {:.3}) rotate({:.4} 512 430) translate({:.3} 0)", 1. / (1. - 0.08 * a), -5. * r, -36. * r, 10. * b.upp - 4. * a, -3. * sk, -24. * sk) });
        svgr!(<g><g transform={still}>{vast}</g>{ctx.get_image("boll.png").map(|im| svgr!(<g transform={format!("rotate({:.2} 509 156)", self.bollen(m, t))}><image href={im.href()} x={x} y={y} width={b} height={h} /></g>))}{plagg}</g>)
    }

    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        match id {
            // knappen flyger ut till höger
            "2x" => { let u = (s - PLOPP) / 0.95; if (0. ..1.).contains(&u) { let [x, y] = kurva([HEMMA, 740.], [2080., 260.], u, 90.); l.fram.push(bild(ctx, "knapp.png", [160., 160.], x, y, 100., 420. * u, [1., 1.], 1.)); } }
            "3x" => if s < FLYGER[1] { let tg = &m.f.ting[2]; let b = tg.tal.w * tg.tal.skala * ES; let h = b * tg.wh[1] / tg.wh[0];
                if s >= FLYGER[0] { let u = (s - FLYGER[0]) / (FLYGER[1] - FLYGER[0]); let [x, y] = kurva([HEMMA - 80., MARK - h / 2. - 34.], tg.hand, u, 190.); l.fram.push(sakbild(ctx, tg, x - 150. * (PI * u).sin(), y, b, -356. * u - 8. * (1. - u), [1., 1.])); return l; }
                let Some((x, (f, p), _)) = m.algen(t) else { return l }; let skak = 9. * sv(s, 3.6) * stund(s, 4.7, FLYGER[0], 0.15); let lyft = (p.bas.ben_y[0] - KORGLYFT) * ES; let fot = x - 64.;
                let ben = ctx.get_image("ella-leg-l.png").map(|im| svgr!(<g transform={format!("translate({x:.2} {:.2}) scale({ES}) translate(-512 -919)", MARK + lyft)}><clipPath id="korgben"><rect x="300" y="796" width="260" height="216" /></clipPath><g clip-path="url(#korgben)"><image href={im.href()} width="1024" height="1024" /></g></g>));
                let korg = |namn: &str| bild(ctx, namn, tg.wh, fot, MARK + 12. - h / 2. + lyft, b, 0., [1., 1.], 1.);
                l.fram.push(svgr!(<g transform={format!("rotate({:.2} {x:.2} {MARK})", f.luta + p.bas.luta + 2. * p.bas.rikt)}><g transform={format!("rotate({skak:.2} {fot:.2} {:.2})", MARK - 80. + lyft)}>{korg("korg.png")}{ben}{korg("korg-fram.png")}</g></g>)); }
            // klasen på sin ranka
            "5a" | "5x" => { let tg = &m.f.ting[4]; let [y, v] = self.klasen(m, id, s); let (b, x) = (tg.tal.w * tg.tal.skala * ES, tg.hand[0]); let h = b * tg.wh[1] / tg.wh[0]; let knips = if id == "5x" { e(s, KNIPS, KNIPS + 0.45) } else { 0. };
                let topp = y - h / 2. + 14. - 700. * knips; let ranka = svgr!(<g transform={format!("rotate({v:.2} {x:.1} {:.1})", topp - 500.)}><path d={format!("M{:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {topp:.1}", x + 30., topp - 900., x - 26., topp - 420., x + 26., topp - 180.)} fill="none" stroke="#FFFFFF" stroke-width="22" stroke-linecap="round" /><path d={format!("M{:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {topp:.1}", x + 30., topp - 900., x - 26., topp - 420., x + 26., topp - 180.)} fill="none" stroke="#6E9A4B" stroke-width="12" stroke-linecap="round" />
                    {(!(id == "5x" && s >= KNIPS)).then(|| sakbild(ctx, tg, x, y, b, 0., [1., 1.]))}</g>); l.fram.push(ranka); }
            // vanten i glipan: vinkar, och viker sig ner och pekar på väskan. Ordet väska
            "f2" => { let glip = self.gap(s); let mut vanten = [None, None];
                let ute = e(s, 3.2, 3.55) * (1. - e(s, 9.3, 9.7)); if ute > 0. { let pek = e(s, PEKAR, PEKAR + 0.4) * (1. - e(s, 8.9, 9.3)); let knack = [5.7, 6.1, 6.5].iter().map(|a| puls(s, a - 0.12, a + 0.14)).sum::<f64>(); let v = mix(24. + 20. * sv(s, 1.5) * stund(s, 3.5, PEKAR, 0.2), 240., pek) + 20. * knack;
                    let g = svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({v:.2}) scale({ute:.3}) translate(-48 -146)", 848., 648.)}>{ctx.get_image("vante-1.png").map(|im| svgr!(<image href={im.href()} width="100" height="152.5" />))}</g>);
                    vanten[(v >= 80.) as usize] = Some(g); }
                if GLIPAR.contains(&s) { let [bak, fram] = vanten; l.mellan.push(glipan(m, ctx, glip, self.vaskan(m, t)[0], bak)); l.mellan.extend(fram); }
                let k = e(s, 7.5, 7.75) * (1. - e(s, 9.9, 10.15)); if k > 0. { let sk = k * (1. + 0.14 * puls(s, 7.6, 8.0)); l.mellan.push(svgr!(<g transform={format!("translate({VX} 470) scale({sk:.3})")}><text text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="92" fill={BRUN}><tspan fill={FILM.farg}>{"v"}</tspan><tspan>{"äska"}</tspan></text></g>)); } }
            _ => {}
        }
        l
    }
    /// vantarna på väg till och från märket, och äpplet som bokstaven fångar: i skärmen, under märket
    fn over<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); let mut v: Vec<Svgr<'a>> = vec![];
        for i in 0..2 { match sl.id {
            "1x" if s >= DIT[0][0] && s < DIT[i][1] => v.push(self.flyg_vante(m, ctx, i, kl(0., 1., (s - DIT[i][0]) / (DIT[i][1] - DIT[i][0])), self.vant_i_handen(m, i), s)),
            "1y" if s >= HEM[i][0] && s < HEM[1][1] => v.push(self.flyg_vante(m, ctx, i, 1. - kl(0., 1., (s - HEM[i][0]) / (HEM[i][1] - HEM[i][0])), self.vant_i_handen(m, i), s)),
            "g5" if s >= UPP_G5[i][0] && s < UPP_G5[i][1] => { let [x, y] = m.skarm(t, [130. + 40. * (i as f64 - 0.5), 740.]); let u = (s - UPP_G5[i][0]) / (UPP_G5[i][1] - UPP_G5[i][0]); v.push(svgr!(<g opacity={e(u, 0., 0.12)}>{self.flyg_vante(m, ctx, i, u, [x, y, 90.], s)}</g>)) }
            _ => {}
        } }
        if sl.id == "g6" { let u = (s - 5.05) / (FANGAR - 5.05); if (0. ..1.).contains(&u) { let g = GRAS[7]; let a = m.skarm(t, [g[0], g[1] - 67.]); let [x, y] = kurva(a, [HORN_XY[0], HORN_XY[1] - 96.], u, 330.); v.push(bild(ctx, "apple.png", [300., 344.], x, y, mix(APPLE_B * 0.8, 62., u), -340. * u, [1., 1.], 1.)); } }
        svgr!(<g>{v}</g>)
    }

    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { angen(ctx, t, if t < m.t0("g7") - 1e-4 { 0. } else { B0 }) }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default();
        if t >= m.t0("g7") - 1e-4 { l.bak.push(tradet(m, ctx, t, B0 + 420.)); let gar = id == "g7"; let x = if gar { tag_x(s) } else { B0 + 1330. }; l.mellan.push(self.tag(m, ctx, x - 588., (x - B0) / 600., if gar { stund(s, 0.2, 4.2, 0.3) } else { 0. })); l.fram.extend(tuvor(ctx, t, B0)); return l; }
        l.bak.push(tradet(m, ctx, t, 330.));
        // äpplena: i gräset, i luften och i vagnen
        let g6 = t - m.t0("g6"); let mark = |x: f64, y: f64| m.skugga(x, y - 3., 46., 8., 0.14); let mut i_vagn = vec![];
        for (j, g) in GRAS.iter().enumerate() {
            let (mal, a) = (I_VAGN[(j + 1).min(7)], if j == 7 { 5.05 } else { 0.4 + 0.58 * j as f64 }); let u = (g6 - a) / 0.8; let sista = j == 7; if j == 6 && u >= 1. { continue; }
            if u < 0. { let d = puls(g6, a - 0.22, a + 0.05); l.fram.push(mark(g[0], g[1])); l.fram.push(applet(ctx, [g[0], g[1] - 67. + 7. * d], [-8., 6., 10., -5., 4., -10., 7., 0.][j], d)); }
            else if sista || j == 6 { continue; }
            else if u < 1. { let [x, y] = kurva([g[0], g[1] - 67.], mal, u, 330.); let b = applet(ctx, [x, y], 300. * u * if g[0] < mal[0] { 1. } else { -1. }, 0.); if u < 0.55 { l.fram.push(b); } else { i_vagn.push(b); } }
            else { i_vagn.push(applet(ctx, mal, [10., 4., -12., 8., 6., -6., 0., 0.][j], puls(u, 1., 1.35))); }
        }
        let g4 = t - m.t0("g4"); let u = (g4 - KAST_G4) / 0.85; if u >= 1. { i_vagn.push(applet(ctx, I_VAGN[0], -8., puls(u, 1., 1.35))); } else if u >= 0. { let [x, y] = kurva([AX - 275., 470.], I_VAGN[0], u, 420.); let b = applet(ctx, [x, y], 300. * u, 0.); if u < 0.6 { l.mellan.push(b); } else { i_vagn.push(b); } }
        i_vagn.reverse(); l.bak.extend(i_vagn);
        if id == "g1" || (id == "g2" && s < SPARK[0]) { l.mellan.push(mark(FALLFRUKT, MARK)); l.mellan.push(applet(ctx, [FALLFRUKT, MARK - 66.], 0., 0.)); }
        if id == "g2" && (SPARK[0]..SPARK[1]).contains(&s) { let u = (s - SPARK[0]) / (SPARK[1] - SPARK[0]); let [x, y] = kurva([FALLFRUKT, MARK - 66.], [AX - 275., 470.], u, 130.); l.fram.push(applet(ctx, [x - 60. * (PI * u).sin(), y], -360. * u, 0.)); }
        // vindruvorna ur väskan till handen
        if id == "g5" { let tg = &m.f.ting[4]; let u = (s - DRUV_G5[0]) / (DRUV_G5[1] - DRUV_G5[0]); if (0. ..1.).contains(&u) { let hand = [AX + tg.hand[0] - HEMMA, tg.hand[1]]; let [x, y] = kurva([130., MARK - 105.], hand, u, 230.); let b = sakbild(ctx, tg, x, y, tg.tal.w * tg.tal.skala * ES, tg.v * u - 14. * (PI * u).sin(), [0.85 + 0.15 * u; 2]); if u < 0.25 { l.i_vaskan.push(b); } else { l.fram.push(b); } } }
        l.fram.extend(tuvor(ctx, t, 0.)); l
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let bit = |fil: &str, t: f64, vol: f64, langd: f64, fade: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol, "langd": langd, "fadeIn": 0.05, "fade": fade });
        let knarr = |t: f64, vol: f64| fx(&format!("tra-knarr-{}", 1 + (t * 10.) as i64 % 2), t, vol);
        let mut l = vec![fx("pop-2", at("a1", NYP[0] + 0.3), 0.5), fx("pop-3", at("a1", NYP[1] + 0.3), 0.5), fx("hopp-mjuk-1", at("a1", NYP[0]), 0.5), fx("hopp-mjuk-2", at("a1", NYP[1]), 0.5), fx("fniss-5", at("a1", 6.1), 0.4)];
        // vantarna: mjuka saker, fladdret, paff paff paff
        l.extend([fx("klad-sus-1", at("1b", 0.2), 0.7), fx("landa-mjuk-1", at("1b", 0.9), 0.6), fx("klad-sus-3", at("1b", 1.4), 0.7), fx("landa-mjuk-4", at("1b", 2.1), 0.6), fx("klad-sus-2", at("1x", 0.4), 0.5), bit("fladder/fladder-1", at("1x", 1.4), 1.3, 1.2, 0.2), bit("fladder/fladder-2", at("1y", 0.15), 1.2, 1.15, 0.2), fx("landa-mjuk-2", at("1y", 1.3), 0.7)]);
        for d in DIT { l.push(fx("landa-mjuk-5", at("1x", d[1]), 0.8)); }
        for (i, t) in PAFF.iter().map(|&a| at("1x", a)).chain([at("1e", 5.45), at("1e", 5.9), at("g5", 2.3), at("g6", FANGAR)]).enumerate() { l.extend([fx(&format!("klapp-{}", 1 + i % 2), t, 0.9), fx("puff-1", t, 0.4)]); }
        l.push(fx("fniss-6", at("1x", 5.5), 0.5));
        // västen: tyget, plopp, och långt borta pling
        l.extend([bit("prassel-tyg/prassel-tyg-1", at("2b", 0.2), 0.8, 1.6, 0.3), fx("olle-oj-2", at("2b", 1.9), 0.3), bit("prassel-tyg/prassel-tyg-1", at("2x", 0.2), 0.4, 1.6, 0.4), fx("klad-sus-4", at("2x", 6.3), 0.5), fx("plopp-1", at("2x", PLOPP), 1.2), fx("frukt-kast-1", at("2x", PLOPP + 0.05), 0.4), fx("pling-1", at("2x", PLOPP + 1.25), 0.2), fx("fniss-7", at("2x", 9.3), 0.5), fx("klad-sus-1", at("2h", 0.5), 0.5)]);
        // korgen: knarr, tass
        for (i, s) in [0.2, 0.9, 1.55, 2.15].into_iter().enumerate() { l.extend([knarr(at("3b", s), 0.35 + 0.15 * i as f64), fx("tass-2", at("3b", s + 0.33), 0.3 + 0.1 * i as f64)]); }
        for n in 0..4 { l.extend([knarr(at("3x", 0.85 * n as f64 + 0.34), 0.8), fx("tass-3", at("3x", 0.85 * n as f64 + 0.77), 0.6)]); } for n in 0..3 { l.push(knarr(at("3x", 4.8 + 0.45 * n as f64), 0.6)); }
        l.extend([fx("swoosh-1", at("3x", FLYGER[0]), 0.5), fx("landa-mjuk-1", at("3x", FLYGER[1]), 0.8), fx("fniss-8", at("3x", 7.8), 0.5), bit("korg/korg-1", at("3g", 2.75), 0.5, 1.2, 0.4), fx("tass-1", at("3g", 4.3), 0.5), fx("tass-2", at("3g", 4.62), 0.5)]);
        // våfflan: fräset, järnet som slår igen, det tystnar
        l.extend([json!({ "fil": "assets/ljud/effekter/regn/regn-1.m4a", "t": at("4b", 0.1), "vol": 0.5, "langd": 2.0, "fadeIn": 0.2, "fade": 0.12 }), fx("ugnslucka-1", at("4b", 1.95), 0.7), fx("puff-2", at("4x", TRILLAR + 0.05), 0.6), fx("fniss-5", at("4x", 7.7), 0.5), bit("knaster/knaster-2", at("4h", 0.7), 0.5, 0.6, 0.2)]);
        // vindruvorna: rankan, hoppen, knips, plopp plopp plopp
        l.extend([bit("prassel-lov/prassel-lov-1", at("5a", 0.1), 0.7, 1.2, 0.4), fx("lampa-klick-3", at("5x", KNIPS), 1.0), fx("prassel-krona-1", at("5x", KNIPS + 0.05), 0.4), fx("fniss-6", at("5x", 5.9), 0.5)]);
        for a in HOPP_5A { l.extend([fx("hopp-mjuk-1", at("5a", a), 0.6), fx("landa-mjuk-5", at("5a", a + 0.62), 0.8), fx("prassel-krona-2", at("5a", a + 0.15), 0.3)]); }
        for (i, a) in [0.7, 0.9, 1.1].into_iter().enumerate() { l.push(fx("plopp-1", at("5h", a), 0.5 - 0.1 * i as f64)); }
        // vanten ur väskan
        l.extend([fx("lampa-klick-3", at("f2", 3.1), 0.6), fx("pop-2", at("f2", 3.3), 0.6)]); for a in [5.7, 6.1, 6.5] { l.push(fx("landa-mjuk-2", at("f2", a), 0.6)); } l.extend([fx("pling-2", at("f2", 7.5), 0.4), fx("lampa-klick-2", at("f2", 9.85), 0.7)]);
        // äppelträdet
        l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("g1", 0.), at("h1", -0.2), 0.12, 1.5, 0.6)); l.push(matta("effekter/fagelkvitter/fagelkvitter-1-stark.m4a", at("h2", 0.), m.langd, 0.12, 0.6, 1.2));
        l.extend([fx("prassel-gras-1", at("g2", 0.8), 0.5), fx("boing-2", at("g2", SPARK[0]), 0.4), fx("landa-mjuk-2", at("g2", SPARK[1]), 0.7), fx("swoosh-2", at("g4", KAST_G4), 0.5), fx("dunk-1", at("g4", KAST_G4 + 0.85), 0.8), fx("lampa-klick-3", at("g5", 0.05), 0.7), bit("fladder/fladder-1", at("g5", 0.45), 1.2, 1.15, 0.2), fx("boing-2", at("g5", DRUV_G5[0]), 0.5), fx("landa-mjuk-2", at("g5", DRUV_G5[1]), 0.8)]);
        for j in 0..7 { l.extend([fx(&format!("hopp-mjuk-{}", 1 + j % 6), at("g6", 0.4 + 0.58 * j as f64), 0.4), fx(&format!("dunk-{}", 1 + j % 4), at("g6", 1.2 + 0.58 * j as f64), 0.7)]); }
        l.extend([fx("swoosh-1", at("g6", 5.05), 0.5), fx("jippi-4", at("g6", FANGAR + 0.3), 0.5), bit("vagn-rull/vagn-rull-1", at("g7", 0.1), 0.7, 3.9, 0.6)]);
        l
    }
}
