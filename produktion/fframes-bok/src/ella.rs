//! Älgen Ella ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/algen-ella/premium/uttryck.html, med huvud(),
//! kroppRita(), sakRita() och tandmunRita() ur verktyg/rigg-motor.js. Rörelserna räknas inte här: 109 sparar varje bildrutas ansikte och
//! pose ur JS-scenen (avsnitt/109-vad-gor-algen/fframes/data/lagen.json, `ruta.alg.f` och `ruta.alg.p`, redan efter liv()).
//!
//! rita() ger det som ligger INNE i figurens `<g>`: riggens ruta 1024, fötterna i y 919, med skuggan. Den som anropar lägger på
//! `ruta.alg.plats`, `ruta.alg.tr` och line boilen. Vita kanten är inbakad i bilderna (saken i handen får sin i kod).
//! ```ignore
//! let f: ella::Ansikte = serde_json::from_value(alg["f"].clone())?; let p: ella::Pose = serde_json::from_value(alg["p"].clone())?;
//! svgr!(<g transform={plats} filter="url(#boil)"><g transform={tr}>{ella::rita(ctx, &f, &p, ella::Sak::Apple)}</g></g>)
//! ```
//! Bilderna i media/ (BILDER), med samma filnamn som i källan:
//! - assets/karaktarer/algen-ella/premium/cut-krita/: ella-body-tom, ella-nos, ella-tail, ella-horn-l/r, ella-ear-l/r, ella-leg-l/r,
//!   ella-arm-l/r, ella-arm-l/r-fram, ella-arm-l/r-klapp (.png)
//! - assets/rekvisita/applet-rott/cut/applet-rott-v3-tunn.png (Sak::Apple) och assets/rekvisita/spade/cut/spade.png (Sak::Spade)
//!
//! Utelämnat, för att det aldrig är på i lagen.json: kawaii-ögonen, tänderna, tungan, glimten och tårarna (tand, tunga, glimt, tungan, tar),
//! nicken (nick), benen framför kroppen (benFram), båda armarna åt ett håll (bada, kopiorna arm-l2/r2), klappgnistan (gnista), tandborsten
//! (borst*, skum) och saken på kroppen (sakPa). Jorden på spaden (jord, kast, hog) ritas inte heller i JS: 109 har fig.jord = false, sanden
//! ritas i världen. Klippet som jordIn() lägger på spaden (y 970) är kvar.
//! `rita_med` ritar däremot det uttryck.html har: tandmunnen, tungan och tårarna, borsten, saker i handen (v2/delar.rs), kawaii-ögonen,
//! nicken, benen framför, armarna åt ett håll och klappgnistan, utan skuggan.
use crate::rigg::{self, kl, mix, mix2, mjuk};
use crate::v2::{self, delar::{self, Tand}};
use fframes::{FFramesContext, Svgr};
use serde::{Deserialize, Serialize};

pub use crate::rigg::Ansikte;

/// Posen: motorns pose och det som bara älgen (och sakerna i handen) har
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Pose {
    #[serde(flatten)] pub bas: rigg::Pose,
    #[serde(default)] pub hand2: [f64; 2], #[serde(default)] pub ben_x: [f64; 2], #[serde(default)] pub svans_v: f64,
    #[serde(default)] pub horn: [f64; 2], #[serde(default)] pub ligg: f64,
    /// [figuren upp, skuggan upp, skuggans styrka]: två tal på golvet, tre på stegen, rutschkanan och gungan
    #[serde(default)] pub golv: Vec<f64>,
    #[serde(default)] pub rack: [f64; 2], #[serde(default)] pub sak_v: f64, #[serde(default)] pub sak_grepp: f64,
    #[serde(default = "ett")] pub sak_lager: f64, #[serde(default = "sak_fri")] pub sak_fri: [f64; 3],
    #[serde(default)] pub sak_mun: f64, #[serde(default)] pub sak_bett: f64,
    /// handen i dit utan sak: med Sak::Ingen når hand i punkten mal[i] (riggens ruta, före figurens lutning) med styrkan rack[i] (115: badkarets kant, filten)
    #[serde(default)] pub mal: [[f64; 2]; 2],
    /// spadens jord (gravDel): ritas inte av rita(), men 109 räknar sandkornen ur kast
    #[serde(default)] pub jord: f64, #[serde(default)] pub kast: f64, #[serde(default)] pub hog: f64,
}
fn ett() -> f64 { 1. }
fn sak_fri() -> [f64; 3] { [512., FOTTER, 0.] }

/// Saken i handen (sakIn): 109:s äpple (tre tuggor) och spaden, 115:s ryggsäck, pensel och rullade pannkaka (tre tuggor)
#[derive(Clone, Copy, PartialEq, Debug, Default)]
pub enum Sak { #[default] Ingen, Apple, Spade, Ryggsack, Pensel, Pannkaka,
    /// en sak med egna tal, så att ett avsnitt kan ge älgen sina saker utan en ny variant här (Packa väskan)
    Annan(&'static SakTal) }
impl Sak {
    fn tal(self) -> Option<&'static SakTal> { match self { Sak::Ingen => None, Sak::Apple => Some(&APPLE), Sak::Spade => Some(&SPADE), Sak::Ryggsack => Some(&RYGGSACK), Sak::Pensel => Some(&PENSEL), Sak::Pannkaka => Some(&PANNKAKA), Sak::Annan(t) => Some(t) } }
}
/// Vad rita_del ritar: allt, figuren utan det som är framför kroppen, eller bara armarna och saken framför kroppen. Så kan scenen lägga
/// något emellan (115: badkarets kant och filten).
#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Del { Allt, UtanFram, BaraFram }

/// Bilderna som rita() hämtar med ctx.get_image
pub const BILDER: [&str; 17] = ["ella-body-tom.png", "ella-nos.png", "ella-tail.png", "ella-horn-l.png", "ella-horn-r.png", "ella-ear-l.png",
    "ella-ear-r.png", "ella-leg-l.png", "ella-leg-r.png", "ella-arm-l.png", "ella-arm-r.png", "ella-arm-l-fram.png", "ella-arm-r-fram.png",
    "ella-arm-l-klapp.png", "ella-arm-r-klapp.png", "applet-rott-v3-tunn.png", "spade.png"];

pub const FOTTER: f64 = 919.;
const RIGG_ORA: [P2; 2] = [(330., 312.), (690., 312.)];
const RIGG_HORN: [P2; 2] = [(392., 262.), (628., 262.)];
const RIGG_BEN: [P2; 2] = [(434., 806.), (604., 806.)];
const RIGG_ARM: [P2; 2] = [(257., 560.), (758., 560.)];
const RIGG_SVANS: P2 = (676., 684.);
const HAND: [P2; 2] = [(196., 606.), (820., 606.)];
const HAND_MUN: P2 = (511., 492.);
const HAND_KANT: f64 = 10.;
const OGON: [P2; 2] = [(404., 360.), (614., 360.)];
const KINDER: [P2; 2] = [(340., 450.), (678., 450.)];
const MUNDY: f64 = 20.;
const MY: f64 = -4. + MUNDY;
const MUNB: f64 = 0.7;
const LINJE: &str = "#1f1513";
const MUNLINJE: &str = "#2a1d1a";
// GOM och UT: armen göms bakom kroppen mellan vila och uppe, och glider ut uppe
const GOM: (f64, f64, f64, f64) = (26., 80., 12., 110.);   // fran, till, ramp, in
const UT: (f64, f64, f64, f64) = (68., 90., 36., 20.);     // fran, till, ut, upp
// lederna: knät och ankeln (y i benets bild) och handleden (px från axeln längs armen, som lutar ±54°)
const LAR: f64 = 848. - 806.;
const VAD: f64 = 880. - 848.;
const KNA: [f64; 2] = [816., 870.];
const ANKEL: [f64; 2] = [856., 884.];
const HANDLED: [f64; 2] = [38., 82.];
// SOVLIGG: liggställningen på sidan
const SOV_LAR: [f64; 2] = [4., 8.];
const SOV_KNA: [f64; 2] = [24., 34.];
const SOV_ANKEL: f64 = 12.;
const SOV_BEN_Y: [f64; 2] = [-24., -14.];
const SOV_ANSIKTE: f64 = 34.;
const SOV_TYNGD: [f64; 2] = [0.04, 0.1];
const SOV_GOLV: f64 = 909.;
const SOV_ARM: [f64; 3] = [112., 34., -80.];
/// kroppens kant med den vita kanten, mätt i ella-body-tom.png: utanför den ritas hela armen ovanpå saken (sak_lager 3)
const KROPPSKANT: &str = "M510 224 L480 227 L445 236 L384 264 L359 279 L341 293 L327 307 L312 326 L277 386 L264 413 L252 445 L244 481 L240 509 L237 611 L239 629 L244 648 L254 676 L265 698 L279 720 L307 752 L332 773 L381 800 L422 815 L475 825 L525 827 L577 820 L597 815 L633 802 L657 790 L681 775 L716 745 L739 716 L751 696 L766 663 L776 625 L777 590 L773 516 L764 468 L739 376 L729 355 L718 338 L702 318 L677 293 L654 275 L634 263 L589 241 L559 229Z";
/// RORELSE.lagga.kropp: kroppens ellips [cx, cy, rx, ry]
const LAGGA: [f64; 4] = [511., 525., 268., 300.];

// HAND, KAWAII, MUNFARG och BORSTARM som tal (rita_med)
const HAND_SAK: delar::Hand = delar::Hand { l: [196., 606.], r: [820., 606.], mun: [511., 492.], kant: 10. };
const KAWAII_OGON: [[f64; 2]; 2] = [[396., 364.], [622., 364.]];
const KAWAII_KINDER: [[f64; 2]; 2] = [[334., 460.], [684., 460.]];
const MUNRGB: [f64; 3] = [122., 42., 28.];
const BORSTE: delar::Borste = delar::Borste { axel: 130., l: 125., lut: -20., langd: 1., bubb_dx: 0. };

/// PROVSAKER i uttryck.html (folj 0 och v 0 för båda)
/// fil: bilden i media/ · grepp: där handen håller (grepp_fram: framför magen) · fot: punkten sak_fri pekar ut · skala: bildpx → riggpx
/// kant: den inbakade vita kanten i bildpx · mun: punkten som går till munnen · bett: tuggorna [x, y, r]
#[derive(Debug, PartialEq)]
pub struct SakTal { pub fil: &'static str, pub w: f64, pub h: f64, pub grepp: P2, pub grepp_fram: P2, pub fot: P2, pub skala: f64, pub kant: f64, pub mun: Option<P2>, pub bett: &'static [[f64; 3]],
    /// så långt munnens punkt flyttas per tugga · handen ritas en gång till ovanpå saken när armen är bakom kroppen
    pub mun_steg: P2, pub hand_over: bool }
const APPLE: SakTal = SakTal { fil: "applet-rott-v3-tunn.png", w: 729., h: 836., grepp: (430., 330.), grepp_fram: (110., 600.), fot: (360., 805.), skala: 0.19,
    kant: 13., mun: Some((560., 330.)), bett: &[[690., 330., 165.], [660., 580., 165.], [364., 418., 700.]], mun_steg: (0., 0.), hand_over: false };   // tredje tuggan tar resten (alg.js)
const SPADE: SakTal = SakTal { fil: "spade.png", w: 1024., h: 1371., grepp: (505., 200.), grepp_fram: (505., 200.), fot: (511., 1257.), skala: 0.36,
    kant: 12., mun: None, bett: &[], mun_steg: (0., 0.), hand_over: false };
// fot = greppet på ryggsäcken (handtaget) och spetsen på penseln: sak_fri säger var den punkten är
const RYGGSACK: SakTal = SakTal { fil: "ryggsack.png", w: 513., h: 604., grepp: (256., 34.), grepp_fram: (256., 34.), fot: (256., 34.), skala: 0.42,
    kant: 13., mun: None, bett: &[], mun_steg: (0., 0.), hand_over: true };
const PENSEL: SakTal = SakTal { fil: "pensel.png", w: 1244., h: 309., grepp: (600., 155.), grepp_fram: (600., 155.), fot: (1212., 112.), skala: 0.34,
    kant: 15., mun: None, bett: &[], mun_steg: (0., 0.), hand_over: true };
const PANNKAKA: SakTal = SakTal { fil: "pannkaka-rullad.png", w: 708., h: 246., grepp: (130., 140.), grepp_fram: (130., 140.), fot: (354., 235.), skala: 0.3,
    kant: 34., mun: Some((640., 120.)), bett: &[[740., 110., 150.], [590., 120., 165.], [300., 120., 460.]], mun_steg: (-130., 0.), hand_over: true };

pub type P2 = (f64, f64);
/// SVG:s matrix(a b c d e f). Sakens plats räknas genom armens, ansiktets och hela figurens transform, så allt är matriser.
type M = [f64; 6];
const EN: M = [1., 0., 0., 1., 0., 0.];
fn mul(a: M, b: M) -> M {
    [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
     a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]]
}
fn kedja(m: &[M]) -> M { m.iter().fold(EN, |a, &b| mul(a, b)) }
fn flytt(x: f64, y: f64) -> M { [1., 0., 0., 1., x, y] }
fn skala(x: f64, y: f64) -> M { [x, 0., 0., y, 0., 0.] }
fn vrid(g: f64) -> M { let (s, c) = g.to_radians().sin_cos(); [c, s, -s, c, 0., 0.] }
/// m kring punkten (x, y)
fn kring(m: M, x: f64, y: f64) -> M { kedja(&[flytt(x, y), m, flytt(-x, -y)]) }
fn pkt(m: M, (x, y): P2) -> P2 { (m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]) }
fn invers(m: M) -> M {
    let d = m[0] * m[3] - m[1] * m[2];
    [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d, (m[2] * m[5] - m[3] * m[4]) / d, (m[1] * m[4] - m[0] * m[5]) / d]
}
fn grader(m: M) -> f64 { m[1].atan2(m[0]).to_degrees() }
fn ms(m: M) -> String { format!("matrix({:.6} {:.6} {:.6} {:.6} {:.4} {:.4})", m[0], m[1], m[2], m[3], m[4], m[5]) }

fn bild<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, m: M) -> Svgr<'a> {
    match ctx.get_image(&format!("ella-{namn}.png")) {
        Some(im) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={ms(m)} />),
        None => Svgr::empty(),
    }
}

/// En del med leder (ledBild och ledVrid): rak ritas den som hela bilden, böjd i 1 px smala band tvärs över mittlinjen (startpunkt p,
/// lutning v). leder: (grader, [från, till]) längs mittlinjen.
fn led<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, m: M, p: P2, v: f64, leder: &[(f64, [f64; 2])]) -> Svgr<'a> {
    if leder.iter().all(|l| l.0.abs() < 0.05) { return bild(ctx, namn, m); }
    let (fran, till) = leder.iter().fold((f64::MAX, f64::MIN), |a, l| (a.0.min(l.1[0]), a.1.max(l.1[1])));
    let vid = |s: f64| leder.iter().map(|&(g, [a, b])| { let u = kl(0., 1., (s - a) / (b - a)); g.to_radians() * (0.7 * u + 0.3 * mjuk(u)) }).sum::<f64>();
    let inne = mul(vrid(-v), flytt(-p.0, -p.1));
    let band = |i: usize, a: f64, b: f64, bm: M| -> Svgr<'a> {
        let id = format!("ella-led-{namn}-{i}");
        let url = format!("url(#{id})");
        fframes::svgr!(<g transform={ms(bm)}><clipPath id={id}><rect x="-1500" y={a} width="3000" height={b - a} /></clipPath>
            <g clip-path={url}>{bild(ctx, namn, inne)}</g></g>)
    };
    let n = (till - fran) as usize;
    let mut ut = vec![band(0, -3000., fran + 1.5, EN)];
    let (mut x, mut y) = (0., fran);
    for i in 0..=n {
        let s = fran + i as f64;
        let (d, c) = vid(if i < n { s + 0.5 } else { s }).sin_cos();
        ut.push(band(i + 1, s, if i < n { s + 2.5 } else { 3000. }, [c, d, -d, c, x + d * s, y - c * s]));
        x -= d; y += c;
    }
    fframes::svgr!(<g transform={ms(kedja(&[m, flytt(p.0, p.1), vrid(v)]))}>{ut}</g>)
}

/// Saken i ett lager: tuggorna klipps ur bilden, den vita kanten (HAND.kant minus den inbakade) läggs runt det som är kvar.
fn sak_svg<'a>(ctx: &FFramesContext<'a, '_>, lager: &str, t: &SakTal, m: M, bett: f64, op: f64) -> Svgr<'a> {
    let Some(im) = ctx.get_image(t.fil).filter(|_| op > 0.) else { return Svgr::empty() };
    let (kant, mask, klipp) = (format!("ella-sak-{lager}"), format!("ella-bett-{lager}"), format!("ella-jord-{lager}"));
    let (kant_u, mask_u, klipp_u) = (format!("url(#{kant})"), format!("url(#{mask})"), format!("url(#{klipp})"));
    let cirklar: Vec<Svgr<'a>> = t.bett.iter().enumerate().map(|(j, b)| {
        fframes::svgr!(<circle cx={b[0]} cy={b[1]} r={b[2] * mjuk(bett - j as f64)} fill="#000" />) }).collect();
    let ting = if bett > 0. && !t.bett.is_empty() {
        fframes::svgr!(<g><mask id={mask} maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="10000" height="10000">
            <rect x="-5000" y="-5000" width="10000" height="10000" fill="#fff" />{cirklar}</mask>
            <g mask={mask_u}><image href={im.href()} width={t.w} height={t.h} /></g></g>)
    } else { fframes::svgr!(<image href={im.href()} width={t.w} height={t.h} />) };
    let ting = fframes::svgr!(<g><filter id={kant} x="-0.5" y="-0.5" width="2" height="2">
            <feMorphology in="SourceAlpha" operator="dilate" radius={format!("{:.1}", (HAND_KANT - t.kant * t.skala).max(0.))} result="d" />
            <feFlood flood-color="#fff" result="v" /><feComposite in="v" in2="d" operator="in" result="k" />
            <feMerge><feMergeNode in="k" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <g filter={kant_u}><g transform={ms(m)}>{ting}</g></g></g>);
    if t.mun.is_some() { return fframes::svgr!(<g opacity={op}>{ting}</g>); }
    // spaden: jordIn() klipper bort det av bladet som är nere i marken
    fframes::svgr!(<g opacity={op}><clipPath id={klipp}><rect x="-1000" y="-1000" width="3000" height="1970" /></clipPath><g clip-path={klipp_u}>{ting}</g></g>)
}

/// Figuren i riggens ruta (det som ligger i figurens `<g>`), med skuggan.
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, sak: Sak) -> Svgr<'a> {
    rita_del(ctx, f, p, sak, Del::Allt, Svgr::empty())
}
/// Som rita, men bara en del av figuren. pa_huvudet: något som följer huvudet (115: färgpricken på mulen, skummet), i riggens ruta.
pub fn rita_del<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, sak: Sak, del: Del, pa_huvudet: Svgr<'a>) -> Svgr<'a> {
    let (skugga, figur) = inre(ctx, f, p, sak, None, del, Svgr::empty(), pa_huvudet);
    let skugga = if del == Del::BaraFram { Svgr::empty() } else { skugga };
    fframes::svgr!(<g>
        {skugga}
        {figur}
    </g>)
}
/// Som rita, med ett plagg på huvudet i riggens ruta: under ansiktet (ett band i pannan, som höjda ögonbryn ska synas ovanpå) eller över (en hatt). ABC väska
pub fn rita_plagg<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, sak: Sak, under: Svgr<'a>, over: Svgr<'a>) -> Svgr<'a> {
    let (skugga, figur) = inre(ctx, f, p, sak, None, Del::Allt, under, over);
    fframes::svgr!(<g>
        {skugga}
        {figur}
    </g>)
}
/// Saken utan älgen (på golvet, på kroken), med samma storlek och kant som i handen. fri: var sakens fot är, i älgens ruta, och vinkeln.
pub fn sak_ensam<'a>(ctx: &FFramesContext<'a, '_>, id: &str, sak: Sak, [x, y, v]: [f64; 3]) -> Svgr<'a> {
    let Some(t) = sak.tal() else { return Svgr::empty() };
    sak_svg(ctx, id, t, kedja(&[flytt(x, y), vrid(v), skala(t.skala, t.skala), flytt(-t.fot.0, -t.fot.1)]), 0., 1.)
}
/// (riggpx från spetsen till greppet, greppets riktning sett från spetsen i grader) för penseln: scenen räknar var handen hamnar
pub fn pensel_skaft() -> (f64, f64) { let (x, y) = (PENSEL.grepp.0 - PENSEL.fot.0, PENSEL.grepp.1 - PENSEL.fot.1); (x.hypot(y) * PENSEL.skala, y.atan2(x).to_degrees()) }

/// Figuren med de delade delarna, i vb med v2:s vita kant, utan skugga. p: motorns pose (älgens egna nycklar ligger i ovrigt).
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &rigg::Pose, s: f64, t: f64, vb: v2::Vb, till: &v2::Tillagg<'_>) -> Svgr<'a> {
    let Some(egen) = serde_json::to_value(p).ok().and_then(|v| serde_json::from_value::<Pose>(v).ok()) else { return Svgr::empty() };
    let (_, figur) = inre(ctx, f, &egen, Sak::Ingen, Some((p, till)), Del::Allt, Svgr::empty(), Svgr::empty());
    v2::ram("ella", vb, s, t, figur)
}

/// (skuggan, figuren). med: Some slår på delarna (rita_med), med motorns pose som delarna i v2/delar.rs läser; None ritar som förut.
fn inre<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, sak: Sak, med: Option<(&rigg::Pose, &v2::Tillagg<'_>)>, del_: Del, under_ansiktet: Svgr<'a>, pa_huvudet: Svgr<'a>) -> (Svgr<'a>, Svgr<'a>) {
    let pa = med.is_some();
    let b = &p.bas;
    let r = b.rikt.clamp(-1., 1.);
    let (a, sida) = (r.abs(), if r > 0. { 1. } else if r < 0. { -1. } else { 0. });
    let sg = |i: usize| if i == 1 { -1. } else { 1. };
    // knäna: när kroppen trycks ihop sjunker höften kna_px och knäna går utåt, fötterna står kvar
    let lagt = kl(0., 1., (p.ligg.abs() / 20.).max(-b.ben_y[0] / 40.).max(-b.ben_y[1] / 40.));
    let kna_px = (45. * (-b.strack).max(0.)).min(3.5) * (1. - lagt);
    let (u, sx, sy, sank) = (b.upp, 1. + b.bred, f.strack + b.strack, b.sank + kna_px);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let del = |(x, y): P2, g: f64, dx: f64, dy: f64, s: f64| kedja(&[flytt((sx - 1.) * (x - 512.) + dx, dy), kring(mul(vrid(g), skala(1., s)), x, y)]);
    // liggandet: L 0–1 när kroppen har tippat
    let l = mjuk((p.ligg.abs() / 90. - 0.45) / 0.55);

    // hela figuren: lutningen, golvet och vridningen (kroppRita), tyngden och böjningen från fötterna (huvud)
    let lutning = f.luta + b.luta + 2. * r;
    let g3 = |i: usize| p.golv.get(i).copied().unwrap_or(0.);
    let mut figuren = mul(flytt(b.x, b.lyft), kring(vrid(lutning), 512., FOTTER));
    let hojd = (-b.lyft / 220.).min(1.);
    let mut skugga_rx = 300. * (1. - 0.4 * hojd);
    let mut skugga_op = 0.1 * (1. - 0.3 * hojd);
    if p.ligg != 0. {
        let ([cx, cy, rx, ry], v) = (LAGGA, p.ligg.to_radians());
        let my = cy - (sy - 1.) * (FOTTER - cy) + b.sank;
        let dy = ry * sy - (rx * sx * v.sin()).hypot(ry * sy * v.cos());
        figuren = kedja(&[flytt(0., dy), kring(vrid(p.ligg), cx + b.x, my + b.lyft), figuren]);
        skugga_rx *= 1. + 0.15 * v.sin().abs();
    }
    figuren = mul(flytt(0., -g3(0)), figuren);
    let skugga_y = if p.golv.len() > 2 { skugga_rx *= 0.55; skugga_op *= g3(2); -g3(1) } else { 0. };
    if l > 0. { figuren = mul(kring(skala(1. + SOV_TYNGD[0] * l, 1. - SOV_TYNGD[1] * l), 512. + b.x, SOV_GOLV), figuren); }
    figuren = mul(figuren, kring([1., 0., (-b.boj).to_radians().tan(), 1., 0., 0.], 512., FOTTER));

    // öronen och hornen följer huvudet; skaket flyttar bara öronen
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let (nick, nick_ora) = if pa { (b.nick[0], b.nick[1]) } else { (0., 0.) };   // huvud(): nicken
    let ora = |i: usize| bild(ctx, ["ear-l", "ear-r"][i], mul(flytt(10. * b.skak[1], 8. * nick_ora), del(RIGG_ORA[i],
        -sg(i) * (f.oron[i] + b.oron[i]) + sida * a * (if nara(i) { 10. } else { 6. }), 18. * r, lyft(RIGG_ORA[i].1) + 4. * a - 6. * u, 1.)));
    let horn = |i: usize| bild(ctx, ["horn-l", "horn-r"][i], del(RIGG_HORN[i], sida * a * 4. - sg(i) * p.horn[i], 18. * r, lyft(RIGG_HORN[i].1) + 4. * a - 6. * u, 1.));

    // svansen byter sida gömd bakom kroppen, lyfts när foten kliver ut på dess sida och vilar bakåt när figuren ligger
    let ls = mjuk(p.ligg.abs() / 90.);
    let byt = p.svans_v.max(if r > 0. { mjuk((b.gang - 0.2) / 0.6) } else { 0. });
    let vik = kl(0., 1., (if byt > 0.5 { -p.ben_x[0] } else { p.ben_x[1] }) / 110.) * (1. - ls) * (1. - p.svans_v);
    let inne = 130. * (1. - (2. * byt - 1.).abs());
    let mut svans = del(RIGG_SVANS, b.svans + 48. * ls - 40. * vik, -0.86 * inne, lyft(RIGG_SVANS.1) - 0.51 * inne, 1.);
    if byt > 0.5 { svans = mul([-1., 0., 0., 1., 1017., 0.], svans); }

    // borsten leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let [mal, grepp] = match med {
        Some((mp, _)) => {
            let bm = delar::borst_mal(mp, 511. + f.le_x, [f.mun[0], f.mun[1], f.mun[2], f.mun[3] + MY]);
            let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
            [mal, delar::borst_grepp(&BORSTE, mal)]
        }
        None => [[0.; 2]; 2],
    };
    // riktningsposen (rita_med): aa = så mycket armarna följer riktningen, kopiorna arm-l2/r2 bakom kroppen
    let aa = if pa { a * b.bada } else { 0. };
    let mut arm2_m = [EN; 2];
    let mut arm2_op = [0.; 2];

    // armarna. lager: 0 bakom kroppen, 1 framför (-fram), 2 framför med bara handen (-klapp)
    let mut arm_m = [EN; 2];
    let mut arm_op = [[0.; 3]; 2];
    let mut handled = [0.; 2];
    for i in 0..2 {
        let (s, v) = (sg(i), f.armar[i] + b.armar[i]);
        let bak = 1. - b.fram[i];
        let gom = bak * mjuk((v - GOM.0) / GOM.2) * mjuk((GOM.1 - v) / GOM.2);
        let ut = bak * mjuk((v - UT.0) / (UT.1 - UT.0));
        let ledig = b.hall[1 - i] > 0. && b.hall[i] == 0. && b.fram[i] == 0.;
        let mut y0 = lyft(RIGG_ARM[i].1) + 20. * b.fram[i] + (if ledig { 0. } else { b.arm_y }) - UT.3 * ut;
        let in_ = if ledig { 0. } else if b.klapp != 0. { b.klapp } else { 70. * b.fram[i] };
        let mut dx = s * (in_ + GOM.3 * gom - UT.2 * ut);
        if i == 1 { dx += p.hand2[0]; y0 += p.hand2[1]; }
        if let (0, Some((mp, _))) = (i, med) {   // borstarmen följer borsten
            (dx, y0) = delar::borst_arm(&BORSTE, mp, grepp, s * v, RIGG_ARM[0], sx, dx, y0);
        }
        let mut syns = 1.;
        let lager;
        if b.gang > 0. {   // gången: bakre armen framför kroppen, främre armen tittar fram, de pendlar i otakt
            let (sd, g) = (if sida == 0. { 1. } else { sida }, b.gang);
            let bakre = (i == 0) == (sd > 0.);
            let (tv, tdx, tdy) = if bakre { (sd * (-18. + 14. * b.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * b.sving), -sd * 60., 10.) };
            arm_m[i] = del(RIGG_ARM[i], mix(s * v, tv, g), mix(dx, tdx, g), y0 + tdy * g, 1.);
            lager = if bakre && g > 0.5 { 1 } else { 0 };
        } else {
            arm_m[i] = del(RIGG_ARM[i], s * v, dx, y0, 1.);
            if aa > 0. {
                // den närmre armen lite högre med kopian under, den bortre glider in bakom kroppen
                const IN: f64 = 200.;
                let lyftet = aa * (1. - ut);
                if (i == 0) == (sida < 0.) {
                    arm_m[i] = del(RIGG_ARM[i], s * v, dx, y0 - 45. * lyftet, 1.);
                    arm2_m[i] = del(RIGG_ARM[i], s * v - s * 16. * aa, dx + s * (10. * lyftet + IN * (1. - lyftet)), y0 + 40. * lyftet, 1.);
                    arm2_op[i] = 1.;
                } else {
                    arm_m[i] = del(RIGG_ARM[i], s * v, dx + s * IN * aa, y0, 1.);
                    if aa >= 0.98 { syns = 0.; }
                }
            }
            lager = if b.fram[i] <= 0.85 { 0 } else if b.hand > 0.5 && b.hall[i] == 0. { 2 } else { 1 };
        }
        arm_op[i][lager] = syns;
        if l > 0. && i == 0 { arm_m[0] = del(RIGG_ARM[0], SOV_ARM[0] * l, SOV_ARM[1] + 60. * (1. - l), lyft(RIGG_ARM[0].1) + SOV_ARM[2] * l, 1.); }
        let upp = kl(0., 1., (v - UT.0) / (UT.1 - UT.0));
        handled[i] = if p.ligg != 0. || b.hall[i] != 0. || p.rack[i] != 0. { 0. } else if b.gang > 0. { 9. * b.sving }
            else { s * bak * (upp * kl(-18., 18., (v - 90.) * 1.4) + (1. - upp) * kl(-10., 14., (v - 6.) * 0.7)) };
    }

    // benen: knät och ankeln böjs, foten i golvet står platt
    let d = LAR + VAD - kna_px;
    let vinkel = |x: f64, y: f64| if kna_px != 0. { ((x * x + d * d - y * y) / (2. * x * d)).acos().to_degrees() } else { 0. };
    let (t1, t2) = (vinkel(LAR, VAD), vinkel(VAD, LAR));
    let sitter = kl(0., 1., (b.ben[0].max(b.ben[1]) - 16.) / 8.);
    let sitter = if sitter == 0. && b.ben_y[0] < -50. { 1. } else { sitter };
    let ben = |i: usize| -> Svgr<'a> {
        let s = sg(i);
        let lyfts = if p.ligg == 0. { kl(0., 1., -b.ben_y[i] / 40.) * (1. - sitter) } else { 0. };
        let g = if b.gang > 0. { if r < 0. { 1. } else { -1. } } else { s };
        let (lar, kna) = (s * b.ben[i] + s * t1 + g * 12. * lyfts, -s * (t1 + t2) - g * 32. * lyfts);
        let m = del(RIGG_BEN[i], mix(lar, SOV_LAR[i], l), p.ben_x[i] * (1. - l), sank + mix(b.ben_y[i], SOV_BEN_Y[i], l), 1. + b.ben_s[i]);
        let ankel = if p.ligg != 0. || sitter > 0. { SOV_ANKEL * l } else { kl(-32., 32., -(lar + kna + lutning) * (1. - lyfts) + g * 14. * lyfts) };
        led(ctx, ["leg-l", "leg-r"][i], m, (RIGG_BEN[i].0, 0.), 0., &[(mix(kna, SOV_KNA[i], l), KNA), (ankel, ANKEL)])
    };
    // benen framför kroppen (benFram, rita_med)
    let ben_fram = pa && b.ben_fram > 0.5;
    let ben_vid = |i: usize, fram: bool| -> Svgr<'a> { if ben_fram == fram { ben(i) } else { Svgr::empty() } };

    // kroppen och ansiktet
    let kropp = mul(flytt(0., sank), kring(skala(sx, sy), 512., FOTTER));
    let sk = b.skak[0];
    let drag = kedja(&[flytt(24. * sk, 20. * nick), kring(vrid(3. * sk), 512., 430.), flytt(36. * r, 4. * a - 10. * u), kring(vrid(5. * r), 512., 430.),
        kring(skala(1. - 0.08 * a, 1.), 512., 430.), kring(vrid(SOV_ANSIKTE * l), 512., 430.)]);

    // saken i handen (sakRita): handen når den (rack), den följer handen (hall) och når munnen (sakMun)
    let tal = sak.tal();
    if tal.is_none() { for i in 0..2 { if p.rack[i] > 0. {   // handen till en punkt utan sak
        let (m, hand, k) = (pkt(invers(figuren), (p.mal[i][0], p.mal[i][1])), pkt(arm_m[i], HAND[i]), p.rack[i].min(1.));
        arm_m[i] = mul(flytt((m.0 - hand.0) * k, (m.1 - hand.1) * k), arm_m[i]);
    } } }
    let (mut sak_bak, mut sak_fram) = (Svgr::empty(), Svgr::empty());
    let mut hel_arm = [0.; 2];   // sak_lager 3: hela armen ovanpå saken, ut ur kroppens kant, så att den aldrig går igenom den (ABC väska F, G, H)
    if let Some(t) = tal {
        let i = if b.hall[1] + p.rack[1] > b.hall[0] + p.rack[0] { 1 } else { 0 };
        let (k, gr, [fx, fy, fv]) = (kl(0., 1., b.hall[i]), kl(0., 1., p.sak_grepp), p.sak_fri);
        let grepp = (mix(t.grepp.0, t.grepp_fram.0, gr), mix(t.grepp.1, t.grepp_fram.1, gr));
        let fri = pkt(invers(figuren), pkt(kedja(&[flytt(fx, fy), vrid(fv), skala(t.skala, t.skala), flytt(-t.fot.0, -t.fot.1)]), grepp));
        let hand = pkt(arm_m[i], HAND[i]);
        let rk = kl(0., 1., p.rack[i]);
        arm_m[i] = mul(flytt((fri.0 - hand.0) * rk, (fri.1 - hand.1) * rk), arm_m[i]);
        let v = mix(fv - grader(figuren), p.sak_v, k);
        if let Some(mun) = t.mun {
            let (hand, mal, mu) = (pkt(arm_m[i], HAND[i]), pkt(mul(kropp, drag), HAND_MUN), kl(0., 1., p.sak_mun));
            let ur = pkt(mul(vrid(v), skala(t.skala, t.skala)), (mun.0 + t.mun_steg.0 * p.sak_bett - grepp.0, mun.1 + t.mun_steg.1 * p.sak_bett - grepp.1));
            arm_m[i] = mul(flytt((mal.0 - hand.0 - ur.0) * mu, (mal.1 - hand.1 - ur.1) * mu), arm_m[i]);
        }
        let hand = pkt(arm_m[i], HAND[i]);
        let m = kedja(&[flytt(mix(fri.0, hand.0, k), mix(fri.1, hand.1, k)), vrid(v), skala(t.skala, t.skala), flytt(-grepp.0, -grepp.1)]);
        let fram = if k > 0.5 { arm_op[i][0] == 0. || p.sak_lager > 1.5 } else { p.sak_lager > 0.5 };   // sak_lager 2: framför också när armen är bakom kroppen (115:s pannkaka)
        let mut op = if fram { (0., 1.) } else { (1., 0.) };
        // bytet bakom → framför: handkopian och saken i den tonar in ovanpå
        if b.hand > 0.5 && b.fram[i] > 0. && b.fram[i] < 1. {
            let tona = mjuk(b.fram[i]);
            arm_op[i][0] = 1.; arm_op[i][2] = tona;
            if k > 0.5 { op = (1., tona); }
        }
        if t.hand_over && op.1 > 0. && arm_op[i][0] > 0. { if p.sak_lager > 2.5 { hel_arm[i] = (k + rk).min(1.); } else { arm_op[i][2] = (k + rk).min(1.); } }
        sak_bak = sak_svg(ctx, "bak", t, m, p.sak_bett, op.0);
        sak_fram = sak_svg(ctx, "fram", t, m, p.sak_bett, op.1);
    }
    let (kropp_tr, drag_tr) = (ms(kropp), ms(drag));
    let mut arm_tr = [ms(arm_m[0]), ms(arm_m[1])];
    let [hand_bak, hand_fram, hand_over] = match med {
        Some((mp, till)) => delar::sak(ctx, "ella", till.sak, mp, &HAND_SAK, FOTTER, &ms(figuren), &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op),
        None => [Svgr::empty(), Svgr::empty(), Svgr::empty()],
    };
    let arm2 = |i: usize| -> Svgr<'a> {
        if arm2_op[i] == 0. { return Svgr::empty(); }
        led(ctx, ["arm-l", "arm-r"][i], arm2_m[i], RIGG_ARM[i], 54. * sg(i), &[(handled[i], HANDLED)])
    };
    let arm = |i: usize, j: usize| -> Svgr<'a> {
        if arm_op[i][j] == 0. { return Svgr::empty(); }
        let namn = [["arm-l", "arm-l-fram", "arm-l-klapp"], ["arm-r", "arm-r-fram", "arm-r-klapp"]][i][j];
        if !pa { return fframes::svgr!(<g opacity={arm_op[i][j]}>{led(ctx, namn, arm_m[i], RIGG_ARM[i], 54. * sg(i), &[(handled[i], HANDLED)])}</g>); }
        // rita_med: saken kan ha skjutit armen (arm_tr)
        fframes::svgr!(<g opacity={arm_op[i][j]} transform={arm_tr[i].clone()}>{led(ctx, namn, EN, RIGG_ARM[i], 54. * sg(i), &[(handled[i], HANDLED)])}</g>)
    };

    let over_saken = |i: usize| -> Svgr<'a> {
        if hel_arm[i] == 0. { return Svgr::empty(); }
        fframes::svgr!(<g><mask id="ella-utanfor" maskUnits="userSpaceOnUse" x="-1000" y="-1000" width="3000" height="3000">
            <rect x="-1000" y="-1000" width="3000" height="3000" fill="#fff" /><path d={KROPPSKANT} transform={ms(kropp)} fill="#000" /></mask>
            <g mask="url(#ella-utanfor)" opacity={hel_arm[i]}>{led(ctx, ["arm-l", "arm-r"][i], arm_m[i], RIGG_ARM[i], 54. * sg(i), &[(handled[i], HANDLED)])}</g></g>)
    };

    // ögonen: öppet öga (kläms ihop) eller båge, bytet är hårt vid 0,5
    let kw = if pa { kl(0., 1., f.kawaii) } else { 0. };
    let os = mix2([1., 1.], [1.4, 1.5], kw);
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [ox, oy] = mix2([OGON[i].0, OGON[i].1], KAWAII_OGON[i], kw);
        let (x, y) = (ox, oy + f.ogon_y - 4. * u);
        let stang = f.glad[i].max(f.sov);
        let oga = if stang < 0.5 {
            let ly = -26. + f.lock[i] * 40.;
            let w = 17. * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
            let id = format!("ella-lock-{i}");
            let url = format!("url(#{id})");
            let glans: Svgr<'a> = if !pa { fframes::svgr!(<circle cx="-6" cy="-10" r="6" fill="#fff" />) } else {
                // kawaii: glansen tonar över till två glanspunkter
                fframes::svgr!(<g><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>)
            };
            fframes::svgr!(<g transform={format!("translate({} {}) scale({} {})", x + f.titt[0], y + f.titt[1], f.ogon_s[0] * os[0], f.ogon_s[1] * os[1] * (1. - stang))}>
                <clipPath id={id}><path d={format!("M-40 {ly} H{} Q0 {} {w} {ly} H40 V60 H-40Z", -w, ly + 8.)} /></clipPath>
                <g clip-path={url}><ellipse rx="18" ry="26" fill={LINJE} />{glans}</g>
                <path d={format!("M{} {ly} Q0 {} {w} {ly}", -w, ly + 8.)} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} /></g>)
        } else {
            let (d, w) = if f.sov >= f.glad[i] { ("M-19 -2 Q0 14 19 -2", 6.) } else { ("M-20 6 Q0 -18 20 6", 7.) };
            let tr = if !pa { format!("translate({x} {y})") } else {
                let sk = if f.sov >= f.glad[i] { [1. + 0.3 * kw, 1. + 0.15 * kw] } else { [1. + 0.25 * kw; 2] };
                format!("translate({x} {y}) scale({} {})", sk[0], sk[1])
            };
            fframes::svgr!(<path d={d} transform={tr} fill="none" stroke={LINJE} stroke-width={w} stroke-linecap="round" />)
        };
        let bryn = format!("translate({} {}) rotate({})", x + f.titt[0], y + 0.5 * f.titt[1] - 52. - 30. * (f.ogon_s[1] * os[1] - 1.) + f.bryn_y[i], -sg(i) * (f.bryn_v + f.bryn_v2[i]));
        fframes::svgr!(<g>{oga}<path d="M-16 3 Q0 -6 16 3" transform={bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={f.bryn} /></g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2([KINDER[i].0, KINDER[i].1], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="34" ry="22" fill="#e8876f" opacity={f.kind} />) }).collect();

    // munnen: leendet (försvinner när munnen öppnas) och den öppna munnen
    let (cx, le) = (510. + f.le_x, f.le);
    let (ey, ly, w, gi) = (456. + MUNDY - 10. * le, 456. + MUNDY + 38. * le, 50. * f.le_bred, 7. * le.max(0.));
    let (ev, eh) = (ey + f.sned, ey - f.sned);
    let le_d = format!("M{} {} Q{} {} {} {} Q{cx} {ly} {} {} Q{} {} {} {}", cx - w - gi, ev - 1.2 * gi, cx - w, ev + 0.3 * gi, cx - w + gi, ev + gi,
        cx + w - gi, eh + gi, cx + w, eh + 0.3 * gi, cx + w + gi, eh - 1.2 * gi);
    let [rx, ry, platt, my] = f.mun;
    let (rx, ry, my) = (rx * (1. + MUNB * platt), ry * (1. + 0.25 * platt), my + MY);
    let h = ry * 4. / 3.;
    let (vx, hx, topp) = (cx - rx, cx + rx, my - h * (1. - platt));
    let mun_d = format!("M{vx} {my} C{vx} {topp} {hx} {topp} {hx} {my} C{hx} {} {vx} {} {vx} {my}Z", my + h, my + h);

    // delarna (rita_med): tandmunnen, borsten, tårarna, tungan och klappgnistan
    let mun = [rx, ry, platt, my];
    let munfarg = if pa { delar::mun_farg(f, MUNRGB) } else { "#7a2a1c".to_string() };
    let tandmun = if pa { delar::tandmun("ella", f, cx, mun, &mun_d, Some("#b8545e"), [Tand::Rund; 4]) } else { Svgr::empty() };
    let borsten = match med { Some((mp, _)) => delar::borste(ctx, &BORSTE, mp, grepp, mal), None => Svgr::empty() };
    let kanslor = if pa {
        // leendets ruta (för tungan när munnen är stängd): mittbågen går från ev + gi till eh + gi, kontrollen i ly
        let (y0, y2) = (ev + gi, eh + gi);
        let bage = |t: f64| y0 * (1. - t) * (1. - t) + 2. * ly * t * (1. - t) + y2 * t * t;
        let n = y0 - 2. * ly + y2;
        let ys = [ev - 1.2 * gi, eh - 1.2 * gi, y0, y2, bage(if n != 0. { kl(0., 1., (y0 - ly) / n) } else { 0. })];
        let le_y = (ys.iter().cloned().fold(f64::MAX, f64::min) + ys.iter().cloned().fold(f64::MIN, f64::max)) / 2.;
        let par2 = |p: [P2; 2]| p.map(|(x, y)| [x, y]);
        delar::kanslor(f, par2(OGON), par2(KINDER), 25., delar::tunga(f, delar::mun_punkt(cx, mun, le_y, w + gi)))
    } else { Svgr::empty() };
    let gnistor = if pa { v2::gnistor(b.gnista, (RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + b.arm_y - 32., [50., 22.]) } else { vec![] };

    let skugga = fframes::svgr!(<ellipse cx={512. + b.x} cy={FOTTER - 18.} rx={skugga_rx} ry="34" fill="#000" opacity={skugga_op} transform={format!("translate(0 {skugga_y})")} />);
    let fram = if del_ == Del::UtanFram { Svgr::empty() } else { fframes::svgr!(<g>{sak_fram}{over_saken(0)}{over_saken(1)}{hand_fram}{arm(0, 1)}{arm(1, 1)}{arm(0, 2)}{arm(1, 2)}</g>) };
    if del_ == Del::BaraFram { return (skugga, fframes::svgr!(<g transform={ms(figuren)}>{fram}</g>)); }
    let figur = fframes::svgr!(<g transform={ms(figuren)}>
            {bild(ctx, "tail", svans)}{horn(0)}{horn(1)}{ora(0)}{ora(1)}{ben_vid(0, false)}{ben_vid(1, false)}
            {arm2(0)}{arm2(1)}
            {sak_bak}{hand_bak}{arm(0, 0)}{arm(1, 0)}
            <g transform={ms(kropp)}>
                {bild(ctx, "body-tom", EN)}
                <g transform={ms(drag)}>
                    {under_ansiktet}{bild(ctx, "nos", EN)}{kinder}{ogon}
                    <path d={mun_d.clone()} fill={munfarg} />
                    {tandmun}
                    <path d={le_d} fill="none" stroke={MUNLINJE} stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity={f.streck * (1. - kl(0., 1., (rx - 4.) / 10.))} />
                    <ellipse cx="476" cy="436" rx="11" ry="13" fill="#4a2c20" /><ellipse cx="542" cy="436" rx="11" ry="13" fill="#4a2c20" />
                    {kanslor}{pa_huvudet}
                </g>
            </g>
            {borsten}{ben_vid(0, true)}{ben_vid(1, true)}
            {fram}
            {gnistor}
            {hand_over}
        </g>);
    (skugga, figur)
}
