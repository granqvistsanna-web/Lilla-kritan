//! 123 Bussen till Madagaskar: de fyra stoppen (lemuren, flamingon, geckon, kameleonten). Som havet.rs: egen plats bredvid, inget i de andra resorna
//! ändras. Dockorna: avsnitt/123-bussen-till-madagaskar/dockor/bygg.py, lagren och måtten: ../klipp-mada.py. Alla mått i fönstrets px. Grader som i SVG: + = medurs.
use crate::{bump, fonster, gulkrita, mada_matt::*, mada_rader::*, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Lemur, Flamingo, Gecko, Kameleont }
use Djur::*;

pub const MADAGASKAR: Land = Land { bakgrund: "madagaskar.jpg", nara: Some(("", 1.)),   // de små tuvorna längst fram ställs av stoppen, så att de aldrig står framför djurets fötter
    saker: &[(TUVA.0, TUVA.1, 0.001, 0.)], liv: Some((liv_bak, liv_sak)) };   // mellanlagrets saker görs osynligt små, stoppen ställer ut sina egna (som floden)
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 522.;

// ---- livet i landskapet: samma i fönstret, vägen in och slutet ----
/// den varma vinden (grader), olika fas på varje sak
pub fn vind(t: f64, fas: f64) -> f64 { (TAU * t / 4.6 + fas).sin() + 0.35 * (TAU * t / 1.7 + 2.3 * fas).sin() }
/// mjuk, varm kontaktskugga på den röda jorden (aldrig grå). Övertoningen ritas av `liv_bak`
pub fn skugga<'a>(x: f64, y: f64, rx: f64, op: f64) -> Svgr<'a> { fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={(0.11 * rx).max(5.)} fill="url(#jordskugga)" opacity={op} />) }
/// himlens färg och styrka vid stoppen (prov i 360 px, 26/12): rosa hos lemuren, gräddvit bakom flamingon, ljuslila bakom kameleonten, så att grönt, gult och rött syns lika tydligt
const HIMLAR: [([f64; 3], f64); 4] = [([250., 240., 218.], 0.), ([250., 240., 218.], 0.8), ([232., 220., 230.], 0.8), LILA];
pub const LILA: ([f64; 3], f64) = ([208., 200., 236.], 0.82);
/// himlen skiftar sakta med vägen: bx är bakgrundens läge, färgen är framme när bussen står
fn himlens_farg(bx: f64) -> ([f64; 3], f64) {
    static VID: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new();
    let vid = VID.get_or_init(|| { let v = crate::mada::stoppen().map(|f| f.s(f.t.pop) * 0.15 + BG_FAS); if v[3] > 3000. { eprintln!("himlen: bakgrunden hinner runt ett varv {v:?}"); } v });
    if bx <= vid[0] { return HIMLAR[0]; }
    let Some(i) = (1..4).find(|&i| bx < vid[i]) else { return HIMLAR[3] };
    let u = mjuk((bx - vid[i - 1]) / (vid[i] - vid[i - 1])); let ((a, p), (b, q)) = (HIMLAR[i - 1], HIMLAR[i]);
    (std::array::from_fn(|k| a[k] + (b[k] - a[k]) * u), p + (q - p) * u)
}
/// en ton över himlen, ut i intet vid kullarna (bildens px, 1640 × 923)
pub fn himmel<'a>((f, op): ([f64; 3], f64)) -> Svgr<'a> {
    if op < 0.005 { return Svgr::empty(); }
    let c = format!("rgb({:.0},{:.0},{:.0})", f[0], f[1], f[2]);
    fframes::svgr!(<g><linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0.74" stop-color={c.clone()} stop-opacity={op} /><stop offset="0.87" stop-color={c.clone()} stop-opacity={0.5 * op} /><stop offset="1" stop-color={c} stop-opacity="0" /></linearGradient><rect x="-20" y="0" width="1680" height="655" fill="url(#himmel)" /></g>)
}
/// himlens ton och, över himlen, i bildens px (1640 × 923), bx: hur långt bilden glidit. De bleka baobabträden långt bort, två gånger per bildpar, den andra spegelvänd
pub fn liv_bak<'a>(_t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { fframes::svgr!(<g>{himmel(himlens_farg(bx))}{fjarran(bx, ctx)}</g>) }
pub fn fjarran<'a>(bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let bas = HORISONT;
    let rad: Vec<Svgr<'a>> = [(FJARRAN1, 560., 150.), (FJARRAN2, 1500., 132.), (FJARRAN1, 2600., 122.)].into_iter().filter_map(|(b, start, h)| ctx.get_image(b.0).map(|im| { let (w, x) = (h * b.1, (start - bx).rem_euclid(3280.));
        [x, x - 3280.].map(|x| if (-w..1640. + w).contains(&x) { fframes::svgr!(<image transform={format!("translate({x:.1} {bas})")} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />) } else { Svgr::empty() }) })).flatten().collect();
    fframes::svgr!(<g><radialGradient id="jordskugga"><stop offset="0.25" stop-color="#7A2F1C" stop-opacity="0.36" /><stop offset="1" stop-color="#7A2F1C" stop-opacity="0" /></radialGradient>{rad}</g>)
}
/// (graderna i vinden, markskuggans halva bredd i delar av bildens bredd)
fn liv(fil: &str) -> (f64, f64) {
    if fil.contains("gras") || fil.contains("tuva") { (2.2, 0.4) } else if fil.contains("vass") { (1.3, 0.36) } else if fil.contains("buske") { (0.8, 0.46) }
    else if fil.contains("lagun") { (0., 0.) } else if fil.contains("palm") { (0.5, 0.2) } else if fil.contains("blommor") { (1.0, 0.45) } else if fil.contains("baobab") { (0., 0.24) } else if fil.contains("gren") { (0., 0.) } else { (0., 0.5) }
}
/// en sak med mitten nertill på (x, botten): kontaktskugga, vajar kring foten. Negativ bredd/höjd = spegelvänd
pub fn liv_sak<'a>(t: f64, bild: (&'static str, f64), [x, botten, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stall(t, (bild.0, bild.1.abs()), x, botten, h, bild.1 < 0., 0., ctx) }
#[allow(clippy::too_many_arguments)]
pub fn stall<'a>(t: f64, (fil, bh): Bild, x: f64, botten: f64, h: f64, vand: bool, extra: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * bh; if fil.is_empty() || !(-300. - w..1950. + w).contains(&x) { return Svgr::empty(); }
    let (v, sk) = liv(fil);
    let b = ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {:.1}) skewX({:.3}) scale({} 1)", botten + 0.012 * h, v * vind(t, 0.37 * h) + extra, if vand { -1 } else { 1 })} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />));
    fframes::svgr!(<g>{if sk > 0. { skugga(x, botten - 2., sk * w, 1.) } else { Svgr::empty() }}{Svgr::from(b)}</g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.3, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Madagaskar(Lemur), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
// skalan är hojd / rigg_h; fot är mitten under fötterna i riggens px, i fönstret på MARKEN (geckon: på stammens kant, kameleonten: på grenen)
pub const LEMUREN: Stopp = Stopp { djur: "lemur", rigg: include_str!("../../../../avsnitt/123-bussen-till-madagaskar/dockor/lemur/lemur-rigg.json"), hojd: 600., fot: LEMUR_FOT, nos_x: 60., x: 1020.,
    kliv: 282., kliv_d: 3., repliker: [("", R05), ("", R06), ("", R08), ("", R09), ("", R10), ("", R11)], ..GRUND };
pub const FLAMINGON: Stopp = Stopp { djur: "flamingo", rigg: include_str!("../../../../avsnitt/123-bussen-till-madagaskar/dockor/flamingo/flamingo-rigg.json"), hojd: 640., fot: FLAMINGO_FOT, nos_x: 60., x: 1130.,
    kliv: 330., kliv_d: 2.4, handling: Handling::Madagaskar(Flamingo), repliker: [("", R12), ("", R13), ("", R15), ("", 0.), ("", R16), ("", R17)], ..GRUND };   // 13b och 14 är fakta i närbild på fågeln, ingen närbild på nallen (Sanna 29/12)
pub const GECKON: Stopp = Stopp { djur: "gecko", rigg: include_str!("../../../../avsnitt/123-bussen-till-madagaskar/dockor/gecko/gecko-rigg.json"), hojd: 470., fot: GECKO_FOT, nos_x: 60., x: 1120.,
    kliv: 0., kliv_d: 1.9, handling: Handling::Madagaskar(Gecko), repliker: [("", R18), ("", R19), ("", R21), ("", R22), ("", R23), ("", R24)], ..GRUND };
/// repliker: 41, 42, 43, 46, 47, 48 (44 och 45 när färgen är framme, se `extra`)
pub const KAMELEONTEN: Stopp = Stopp { djur: "kameleont", rigg: include_str!("../../../../avsnitt/123-bussen-till-madagaskar/dockor/kameleont/kameleont-rigg.json"), hojd: 640., fot: KAMELEONT_FOT, nos_x: 60., x: 1080.,
    kliv: 600., kliv_d: 2.6, handling: Handling::Madagaskar(Kameleont), repliker: [("", R41), ("", R42), ("", R43), ("", R46), ("", R47), ("", R48)], ..GRUND };
/// faktaraderna i närbild på djuret: 07 svansen, 20 tårna, och flamingons två (13b rosa fågel, 14 långa ben och lång hals, Sanna 29/12)
const FAKTA: [f64; 3] = [R07 + 0.5, R20 + 0.5, R13B + FAKTA_PAUS + R14 + 0.5];
/// mellan flamingons två faktarader
pub const FAKTA_PAUS: f64 = 0.55;
/// marken där djuren går, lagunens vattenyta där flamingon står, och grenens ovansida
pub const MARKEN: f64 = 806.;
const YTAN: f64 = 792.;
/// en färgväxling (s)
pub const BYTE: f64 = 1.5;

/// kameleonten: [börjar bli gul, "Gul!", börjar bli röd, "Och röd!"]. Ordet kommer när färgen är helt framme
pub(crate) fn extra(t: &Tider, r: &[(&'static str, f64); 6]) -> [f64; 4] { let g = t.handl; let gul = (g + BYTE + 0.1).max(t.m_handl + r[2].1 + 0.3); let rod = gul + R44 + 1.5; [g, gul, rod, rod + BYTE + 0.1] }
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker;
    let mut t = Tider::ny(r, stopp.kliv_d, 0., false, djur == Gecko || djur == Flamingo, match djur { Lemur => FAKTA[0], Gecko => FAKTA[1], Flamingo => FAKTA[2], _ => 0. });
    // skjuter allt från och med ett fält (som floden.rs)
    fn skjut(t: &mut Tider, d: f64, n: usize) {
        let [a, b] = &mut t.kliv; let [g, h] = &mut t.gas;
        for v in [&mut t.vem, a, b, &mut t.pop, &mut t.namn, &mut t.handl, &mut t.m_handl, &mut t.k2, &mut t.harm, &mut t.m_harm, &mut t.k3, &mut t.nick, &mut t.hejda, &mut t.tut, g, h, &mut t.aker, &mut t.slut].into_iter().skip(n) { *v += d; }
        if n < 5 { t.fakta = [t.fakta[0] + d, t.fakta[1] + d]; }
    }
    match djur {
        Lemur => skjut(&mut t, 0.6, 3),   // går en längre väg in från fönsterkanten, namnet kommer när den står
        Flamingo => skjut(&mut t, 0.7, 11),   // lyfter först huvudet ur vattnet, sedan nicket
        Gecko => {}
        Kameleont => {
            skjut(&mut t, 0.9, 5);   // tittar på nallen en stund innan färgen kommer
            t.m_handl = t.handl + 0.5;
            let d = extra(&t, r)[3] + R45 + 2.1 - t.k2;   // den röda kameleonten och den röda tröjan i samma bild en stund
            skjut(&mut t, d, 7);
            let d = t.k2 + 0.6 - t.m_harm; skjut(&mut t, d, 9);
        }
    }
    t
}

/// dockans läge: vridningen per del (grader), en dels glid (riggens px), hela djurets vridning kring `kring`, och färgen (kameleonten: 0 grön, 1 gul, 2 röd)
#[derive(Default, Clone)]
pub struct Pose { pub v: Vec<(&'static str, f64)>, pub hel: f64, pub kring: [f64; 2], pub farg: f64 }
impl Pose { fn g(&self, d: &str) -> f64 { self.v.iter().filter(|x| x.0 == d).map(|x| x.1).sum() } }
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Lemur => Pose { v: vec![("svans", 3. * s(2.8, 0.)), ("huvud", 1.4 * s(3.4, 0.1)), ("ora", 3. * s(3., 0.))], ..Default::default() },
        Flamingo => Pose { v: vec![("hals", 1.6 * s(3.4, 0.)), ("vinge", 1.2 * s(2.8, 0.2))], ..Default::default() },
        Gecko => Pose { v: vec![("svans", 5. * s(2.6, 0.)), ("huvud", 1.4 * s(3.2, 0.2))], ..Default::default() },
        Kameleont => Pose { v: vec![("svans", 2.5 * s(3.2, 0.)), ("huvud", 1.2 * s(3.6, 0.2))], ..Default::default() },
    }
}
const BEN: [&str; 4] = ["ben-fram", "ben-bak", "ben-fram-bort", "ben-bak-bort"];
/// ett steg: fas 0–1 per cykel, första halvan i marken (foten bakåt), andra halvan i luften. −1…1
fn steg(fas: f64) -> f64 { let f = fas.rem_euclid(1.); if f < 0.5 { 1. - 4. * f } else { -1. + 2. * mjuk((f - 0.5) * 2.) } }
/// diagonala par går tillsammans; `a` grader, foten framåt (åt vänster) = medurs
fn ga(p: &mut Pose, fas: f64, a: f64) { for (d, f) in BEN.iter().zip([0., 0.5, 0.5, 0.]) { p.v.push((d, a * steg(fas + 0.25 + f))); } }
/// lemuren sitter och solar magen: 0–1 sitter, 0–1 armarna ut
pub fn solar(p: &mut Pose, sitt: f64, ut: f64) {
    p.hel += SITT.0 * sitt; p.kring = LEMUR_HOFT;   // tillbakalutad, ena tassen på låret och den andra öppen åt sidan: den ljusa magen syns
    for (d, v) in [("ben-bak", SITT.1 * sitt), ("ben-bak-bort", (SITT.1 - 7.) * sitt), ("svans", SITT.2 * sitt), ("huvud", SITT.3 * sitt - 5. * ut), ("ben-fram", -62. * sitt - 43. * ut), ("ben-fram-bort", -62. * sitt + 38. * ut)] { p.v.push((d, v)); }
}
/// kroppen upp, bakbenen fram, svansen, huvudet (grader), och hur långt höften sjunker (riggens px)
pub const SITT: (f64, f64, f64, f64, f64) = (62., 16., -44., -39., 155.);
/// flamingon äter upp och ner: 0–1. Kroppen lutar fram kring höften, benen står kvar, halsen viks ner tills hjässan och näbben når vattnet
pub fn ater(p: &mut Pose, u: f64) { p.hel -= 25. * u; p.kring = FLAMINGO_HOFT; for (d, v) in [("hals", -103.), ("ben", 25.), ("ben-bort", 25.)] { p.v.push((d, v * u)); } }
/// allt under vattenytan (y) är gömt
pub fn over_ytan<'a>(id: &'static str, y: f64, inne: Svgr<'a>) -> Svgr<'a> { fframes::svgr!(<g><clipPath id={id}><rect x="-3000" y="-3000" width="9000" height={y + 3000.} /></clipPath><g clip-path={format!("url(#{id})")}>{inne}</g></g>) }

/// det som står runt varje stopp (fönstrets x när bussen står, botten, höjd, spegelvänd): bakom djuret, framför det
type Plats = (Bild, f64, f64, f64, bool);
fn platser(djur: Djur) -> [&'static [Plats]; 2] {
    match djur {
        Lemur => [&[(GRAS2, 1690., 780., 330., true)], &[(GRAS2, 1385., 818., 250., true), (GRAS1, 1530., 822., 330., false), (GRAS2, 1690., 834., 300., false)]],
        Flamingo => [&[(LAGUN, 1240., 846., 128., false), (VASS, 1660., 792., 470., true)], &[(VASS, 1500., 812., 520., false), (VASS, 1640., 824., 450., false)]],
        Gecko => [&[(BUSKE, 1560., 792., 150., false)], &[(TUVA, 870., 822., 70., false)]],
        Kameleont => [&[(GRAS2, 820., 786., 190., true)], &[(BLOMMOR, 965., 840., 96., false)]],
    }
}
/// det som glider förbi före och efter stoppen: x från djurets slutplats, botten, höjd. 29/12: solfjäderspalmen, de rosa blommorna, flaskväxten och blombusken i stället för stenen
/// (Sanna: "polish assets and make video more stunning"). De står mellan stoppen eller lågt vid marken, aldrig bakom djuret
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        // samma saker utifrån (`ute_saker`): det höga trädet och gräset till vänster står utanför fönstrets vänsterkant eller bakom nallen när kameran åkt in
        Lemur => &[(BAOBAB1, -2771., 794., 980.), (GRAS1, -2381., 806., 230.), (BAOBAB2, -1050., 794., 800.), (BUSKE, -860., 800., 130.), (PALM, -1800., 796., 600.), (BLOMMOR, -640., 810., 100.), (GRAS2, 900., 800., 190.), (BLOMBUSKE, 1500., 800., 180.)],
        Flamingo => &[(BAOBAB2, -1230., 794., 560.), (TUVA, -1010., 812., 84.), (GRAS1, -760., 800., 200.), (BUSKE, 900., 800., 140.), (PALM, 1350., 796., 560.)],
        Gecko => &[(BLOMBUSKE, -1240., 802., 190.), (GRAS2, -1010., 800., 210.), (BUSKE, -700., 798., 120.), (BLOMMOR, -430., 812., 96.), (GRAS1, 700., 800., 230.), (BAOBAB1, 1060., 794., 700.)],
        Kameleont => &[(BAOBAB1, -1330., 794., 700.), (PALM, -1750., 796., 580.), (GRAS1, -1060., 800., 210.), (BLOMBUSKE, -520., 802., 170.), (GRAS1, 1100., 800., 220.), (BAOBAB2, 1480., 794., 560.), (BUSKE, 1900., 800., 140.), (BAOBAB1, 2350., 794., 700.)],
    }
}
/// geckons stam: mitten från djurets slutplats (kanten är där `fot` är), höjden, botten
const STAM: [f64; 2] = [1240., 802.];
/// stammens högra kant, i delar av trädets höjd från bildens mitt. upp: hur högt över marken (delar av höjden)
pub fn stam_kant(trad: usize, upp: f64) -> f64 { let k = &STAM_KANTER[trad]; let u = ((1. - upp - 0.3) / 0.67 * 23.).clamp(0., 22.999); let i = u as usize; k[i] + (k[i + 1] - k[i]) * (u - i as f64) }
fn stam_x(y: f64) -> f64 { STAM[0] * (stam_kant(0, (STAM[1] - y) / STAM[0]) - stam_kant(0, (STAM[1] - GECKO_Y) / STAM[0])) }
/// så högt geckon klättrar (fönstrets px), och var den börjar
/// näbbens plats framför fötterna när flamingon äter (riggens px)
const NABB: f64 = 309.;
const KLATTER: f64 = 200.;
const GECKO_Y: f64 = 560.;
/// kameleontens träd: grenens ovansida i fönstret, trädets höjd; platsen räknas ur GREN_MATT (var grenens ovansida och lövruskan är i bilden)
const GREN_Y: f64 = 564.;
const GREN_H: f64 = 640.;
/// så djupt fötterna sjunker in över grenens kant: tårna griper om den (Sanna 29/12: "place kameloint better on gren")
const GREPP: f64 = 6.;

impl StoppFilm {
    pub fn md_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> {
        let [a, b] = platser(djur); let dx = self.lag_x - self.stopp.x;
        vagen(djur).iter().map(|v| (v.0.0, v.0.1, self.lag_x + v.1, v.2, v.3)).chain(a.iter().chain(b).map(|p| (p.0.0, p.0.1, p.1 + dx, p.2, p.3))).collect()
    }
    /// lemuren reser sig bakom gräset, 0–1
    fn md_upp(&self, t: f64) -> f64 { mjuk((t - self.t.kliv[0]) / 0.9) }
    /// var riggens fot är (lagret), skalan och posen
    fn md_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
        let u = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let gar = fonster(t, tt.kliv[0], tt.kliv[1], 0.3); let nick = bump(t, tt.nick, 0.9);
        let vag = self.stopp.kliv * u; let x = self.lag_x + self.stopp.kliv - vag;
        let mut p = vila(djur, t);
        match djur {
            Lemur => {
                // reser sig bakom gräset (svansen är uppe hela tiden), sedan går den ut åt vänster
                let upp = self.md_upp(t); let a = tt.kliv[0] + 0.55; let vag = self.stopp.kliv * mjuk((t - a) / (tt.kliv[1] - a)); let gar = fonster(t, a, tt.kliv[1], 0.3); let x = self.lag_x + self.stopp.kliv - vag;
                ga(&mut p, vag / 234., 23. * gar); p.v.push(("huvud", -8. * nick));
                let (sitt, ut) = (mjuk((t - tt.handl) / 0.9), mjuk((t - tt.handl - 0.7) / 0.8)); solar(&mut p, sitt, ut + 0.05 * ut * s(2.6, 0.)); p.hel -= 38. * (1. - upp); p.v.push(("huvud", 20. * (1. - upp)));
                ([x, MARKEN + 300. * (1. - upp) + SITT.4 * rs * sitt - 5. * (TAU * vag / 234.).cos().abs() * gar], rs, p)
            }
            Flamingo => {
                for (d, f) in [("ben", 0.), ("ben-bort", 0.5)] { p.v.push((d, 15. * gar * steg(vag / 230. + 0.25 + f))); }
                let a = fonster(t, tt.handl, tt.k3 + 0.2, 1.0); ater(&mut p, a);
                let f2 = tt.fakta[0] + R13B + FAKTA_PAUS;   // 14 börjar
                p.v.push(("vinge", 7. * bump(t, tt.fakta[0] + 0.9, 1.5) * s(0.5, 0.))); p.v.push(("ben", 20. * bump(t, f2 + 0.15, 1.3))); p.v.push(("hals", 9. * bump(t, f2 + 1.3, 1.9)));
                p.v.push(("hals", -7. * nick + 3. * a * s(1.3, 0.) + 3. * gar * (TAU * vag / 115.).sin()));
                ([x, MARKEN - 6. * (TAU * vag / 230.).cos().abs() * gar], rs, p)
            }
            Gecko => {
                // huvudet uppåt hela tiden: kommer runt stammen, fötterna stannar mot kanten, sedan rakt upp ett ben i taget
                let k = ((t - tt.handl - 0.1) / (tt.nick - 0.5 - tt.handl)).clamp(0., 1.); let upp = KLATTER * (0.35 * k + 0.65 * mjuk(k)); let ga_ = fonster(t, tt.handl + 0.1, tt.nick - 0.5, 0.25);
                ga(&mut p, upp / 74., 15. * ga_ + 9. * gar * s(0.6, 0.).abs()); let grepp = mjuk((t - tt.kliv[1] + 0.15) / 0.4); p.hel = 90. - 3. * grepp; p.kring = self.stopp.fot;   // trycker sig mot stammen, som smalnar av uppåt: alla tårna på barken
                p.v.push(("svans", 5. * ga_ * s(0.9, 0.) + 12. * bump(t, tt.nick, 1.1) * s(0.55, 0.) + 40. * (1. - u))); p.v.push(("huvud", -7. * nick));
                ([self.lag_x + stam_x(GECKO_Y - upp) - 196. * (1. - u) - 10. * grepp, GECKO_Y - upp], rs, p)
            }
            Kameleont => {
                // gungar fram och tillbaka i varje steg, som kameleonter gör
                let gung = 9. * gar * (TAU * vag / 120.).sin(); ga(&mut p, vag / 120., 13. * gar); p.hel = 0.; p.kring = self.stopp.fot;
                let e = extra(tt, &self.stopp.repliker); p.farg = mjuk((t - e[0]) / BYTE) + mjuk((t - e[2]) / BYTE);
                if t > tt.fakta[0].min(e[0]) - 0.1 && t < e[3] { p.v.iter_mut().for_each(|v| v.1 *= 0.35); }   // står still medan färgen kommer
                p.v.push(("huvud", -8. * nick + 4. * fonster(t, tt.handl - 0.9, tt.nick, 0.4)));
                ([x + gung, GREN_Y + GREPP], rs, p)
            }
        }
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn md_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, po) = self.md_lage(djur, t); let v = po.hel.to_radians(); let d = [p[0] - po.kring[0], p[1] - po.kring[1]];
        let r = [po.kring[0] + d[0] * v.cos() - d[1] * v.sin(), po.kring[1] + d[0] * v.sin() + d[1] * v.cos()];
        Prov::i_bild([q[0] - self.s(t) + (r[0] - self.stopp.fot[0]) * rs, q[1] + (r[1] - self.stopp.fot[1]) * rs])
    }
    /// delen som sticker fram före gissningen: var i fönstret (x, y) dess mitt är
    fn md_kik(djur: Djur) -> [f64; 2] { match djur { Lemur => [1600., 440.], Flamingo => [1215., 720.], Gecko => [1200., 640.], Kameleont => [1480., 260.] } }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn md_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let tt = &self.t;
        // hela lemuren från nos till svans; geckons hela huvud och framtårna mot barken
        if (tt.fakta[0] - 0.2..tt.fakta[1] + 0.2).contains(&t) { return match djur { Lemur => (self.md_px(djur, tt.fakta[0], [585., 450.]), 2.05), Flamingo => (self.md_px(djur, tt.fakta[0], [455., 470.]), 1.5), _ => (self.md_px(djur, tt.fakta[0], [340., 571.]), 2.7) }; }
        // färgen byts från gult till rött i närmare bild, sedan helbild igen med nallens tröja
        if djur == Kameleont { let e = extra(tt, &self.stopp.repliker); if (e[2] - 0.7..e[3] + R45 + 0.3).contains(&t) { return (self.md_px(djur, e[2], [self.stopp.fot[0] + 45., self.stopp.fot[1] - 215.]), 1.75); } }
        if t < tt.k1 || t >= tt.k3 { return ([960., 540.], 1.); }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(Self::md_kik(djur));
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], if djur == Flamingo { 2.5_f64 } else { 2.1 }.powf(1. - u));
        }
        // närbild på nallen: utsnittet slutar före djuret
        let v = self.md_px(djur, tt.k2, [self.stopp.nos_x, self.stopp.fot[1] - 300.])[0].min(self.md_px(djur, tt.k2 + 1., [self.stopp.nos_x, self.stopp.fot[1]])[0]) - 40.; ([v / 2., 560.], 1920. / v)
    }
    /// dockan i riggens px: delarna med sin tunna vita kant och en mjuk skugga på delarna under, gul kritkontur på ordet
    fn md_docka<'a>(&self, l: &Lage, p: &Pose, bara: &[&str], id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vr = |d: &str| format!("rotate({:.2} {} {})", p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"]));
        let tr = |d: &str| format!("{} {}", self.rigg["kopplad"][d].as_str().map(|k| vr(k)).unwrap_or_default(), vr(d));
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| bara.is_empty() || bara.contains(d)).map(|d| (d, tr(d))).collect();
        let en = |farg: &str, d: &str, tr: &str, filter: &str, op: f64| ctx.get_image(&format!("mada-{namn}{farg}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} opacity={op} />) });
        // färgerna ligger i tre uppsättningar av samma delar: den nya tonas in över den gamla, så att kritkornet och kanten är desamma
        let farger = ["", "gul", "rod"]; let (f0, fu) = (p.farg.floor().min(2.) as usize, p.farg.fract());
        let bild = |d: &str, tr: &str, filter: &str| { let a = en(farger[f0], d, tr, filter, 1.); let b = if fu > 0.001 && filter.is_empty() { en(farger[f0 + 1], d, tr, "", fu) } else { None }; fframes::svgr!(<g>{a}{b}</g>) };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en("", d, tr, "", 1.).into()).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = if bara.is_empty() { vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])] } else { vec![] };
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}");
                ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask>
                    <g mask={format!("url(#{mid})")}>{bild(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(bild(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i slutet och i fikapausen (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn md_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Handling::Madagaskar(djur) = self.stopp.handling else { return Svgr::empty() };
        self.md_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &[], &format!("fri-{}", self.stopp.djur), ctx)
    }

    pub(crate) fn md_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0, dx) = (&self.t, self.lag_x - s, self.lag_x - self.stopp.x - s);
        if !(-4600. ..5000.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let ut = 2.4 * bump(t, tt.kliv[0], 1.6);   // gräset och vassen rör sig när djuret går ut
        let [bak, fram] = platser(djur).map(|l| l.iter().map(|&(b, x, y, h, v)| stall(t, b, x + dx, y, h, v, if b.0.contains("gras") || b.0.contains("vass") { ut } else { 0. }, ctx)).collect::<Vec<_>>());
        let (q, rs, p) = self.md_lage(djur, t); let x = q[0] - s;
        let mut l = self.lage(t); l.gul[1] = 17. / rs; if t > tt.fakta[0] - 0.2 { l.gul[0] = -1.; }
        if djur == Lemur { let sol = fonster(t, tt.handl + 1.0, tt.k3 + 0.4, 0.4); l.bl = l.bl.min(1. - sol); l.lock = 1. - l.bl; }   // blundar i solen
        let gomd = t < tt.kliv[0]; let syns = (-900. ..2600.).contains(&x);
        let docka = |bara: &[&str], id: &str, p: &Pose, l: &Lage, ox: f64, oy: f64| if !syns { Svgr::empty() } else { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", x + ox, q[1] + oy, k * (1. + 0.5 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.md_docka(l, p, bara, id, ctx)}</g>) };
        let id = format!("md-{}", self.stopp.djur);
        let scen = match djur {
            Lemur => {
                // svansen sticker upp ur gräset och vajar. Den är uppe också när lemuren reser sig, och glider till sitt fäste på kroppen
                let upp = self.md_upp(t);
                let kropp = if upp < 1. {
                    let v = self.rv(&["delar", "svans", "vridpunkt", "0"]); let y = self.rv(&["delar", "svans", "vridpunkt", "1"]);
                    let h = p.hel.to_radians(); let d = [v - p.kring[0], y - p.kring[1]]; let i = |a: f64, b: f64| a + (b - a) * upp;
                    let fast = [x + (p.kring[0] + d[0] * h.cos() - d[1] * h.sin() - self.stopp.fot[0]) * rs, q[1] + (p.kring[1] + d[0] * h.sin() + d[1] * h.cos() - self.stopp.fot[1]) * rs * (1. + 0.5 * l.andas)];
                    let (sx, sy, sv) = (i(1462. + dx, fast[0]), i(706., fast[1]), i(9. * (TAU * 0.6 * t).sin() - 4., p.hel + p.g("svans")));
                    let resten = if gomd { Svgr::empty() } else { docka(&["ben-fram-bort", "ben-bak-bort", "kropp", "ben-bak", "ben-fram", "ora-bort", "huvud", "ora"], "md-lemur-kropp", &p, &l, 0., 0.) };
                    over_ytan("mada-gras", MARKEN + 6. * upp, fframes::svgr!(<g><g transform={format!("translate({sx:.1} {sy:.1}) scale({rs:.4}) rotate({sv:.2}) translate({} {})", -v, -y)}>{self.md_docka(&l, &Pose::default(), &["svans"], &id, ctx)}</g>{resten}</g>))
                } else { docka(&[], &id, &p, &l, 0., 0.) };
                fframes::svgr!(<g>{bak}{if gomd { Svgr::empty() } else { skugga(x, MARKEN + 2., 0.3 * rs * 1000., upp) }}{kropp}{fram}</g>)
            }
            Flamingo => {
                let (ringar, spegel) = (ringar(t, x, YTAN + 14., 80., 1. - 0.4 * mjuk((t - tt.kliv[1]) / 1.)), { let a = fonster(t, tt.handl + 0.9, tt.k3 + 0.3, 0.3); ringar(t * 1.5, x - NABB * rs, YTAN + 12., 62., a) });
                let kropp = if gomd {
                    // hela benet från knät till foten: foten lyfts lite i detaljbilden, benet dras in bakom vassen när flamingon kliver ut
                    let lyft = 7. * bump(t, tt.k1 + 0.3, 1.1); let kvar = 1. - mjuk((t - tt.kliv[0] + 0.4) / 0.38); let mut b = Pose::default(); b.v.push(("ben", 32. * kvar + lyft)); docka(&["ben"], &id, &b, &l, KIK_BEN[0] * kvar, KIK_BEN[1])
                } else { over_ytan("mada-yta", MARKEN + 2., docka(&[], &id, &p, &l, 0., 0.)) };
                fframes::svgr!(<g>{bak}{ringar}{spegel}{kropp}{fram}</g>)
            }
            Gecko => {
                let stam = stall(t, BAOBAB1, x0 - STAM[0] * stam_kant(0, (STAM[1] - GECKO_Y) / STAM[0]), STAM[1], STAM[0], false, 0., ctx);
                // svansen sticker ut åt höger bakom stammen, dras in just innan geckon kommer fram
                let d = if gomd { let ner = mjuk((t - tt.kliv[0] + 0.45) / 0.4); let mut b = p.clone(); b.v.push(("svans", -100. + 7. * (TAU * 0.6 * (t - tt.k1)).sin())); docka(&["svans"], &id, &b, &l, 50. - 90. * ner, 0.) } else { docka(&[], &id, &p, &l, 0., 0.) };
                // bakom stammen tills fötterna är framme vid kanten: då går tårna ovanpå barken
                if t < tt.kliv[1] - 0.15 { fframes::svgr!(<g>{bak}{d}{stam}{fram}</g>) } else { fframes::svgr!(<g>{bak}{stam}{d}{fram}</g>) }
            }
            Kameleont => {
                let w = GREN_H * GREN.1; let gx = x0 + self.stopp.kliv - (GREN_MATT[1] - 0.5) * w; let gb = GREN_Y + (1. - GREN_MATT[0]) * GREN_H;
                let tradet = |b: Bild| ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={gx - w / 2.} y={gb - GREN_H} width={w} height={GREN_H} preserveAspectRatio="none" />));
                let kropp = if gomd {
                    let k = Self::md_kik(djur); let v = self.rv(&["delar", "svans", "vridpunkt", "0"]); let y = self.rv(&["delar", "svans", "vridpunkt", "1"]); let ner = mjuk((t - tt.kliv[0] + 0.45) / 0.4); let r = 7. * (TAU * t / 1.9).sin();
                    // svansen sticker upp ur kronan mot himlen, och dras ner i löven just innan kameleonten kommer fram på grenen
                    fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({rs:.4}) rotate({:.2}) translate({} {})", k[0] + dx - 20., k[1] + 5. + 175. * ner, -128. + r, -v, -y)}>{self.md_docka(&l, &Pose::default(), &["svans"], &id, ctx)}</g>)
                } else {
                    // bakom stammens mitt ritas ingenting: där är kameleonten gömd bakom stammen och kronan. Under den en mjuk skugga på grenen
                    let sx = gx + (GREN_MATT[2] - 0.5) * w;
                    fframes::svgr!(<g><clipPath id="mada-bakom-stammen"><rect x="-3000" y="-3000" width={sx + 3000.} height="9000" /></clipPath><g clip-path="url(#mada-bakom-stammen)"><ellipse cx={x - 20.} cy={GREN_Y + 13.} rx="185" ry="9" fill="#4A2E1C" opacity="0.2" />{docka(&[], &id, &p, &l, 0., 0.)}</g></g>)
                };
                fframes::svgr!(<g>{bak}{skugga(gx + (GREN_MATT[2] - 0.5) * w, gb - 4., 150., 1.)}{tradet(GREN)}{kropp}{tradet(GREN_FRAM)}{fram}</g>)
            }
        };
        // de små tuvorna längst fram glider fortare; vid stoppet står de bakom nallen och till höger
        let forst = (self.lag_x - self.stopp.x - self.s(0.)) * 1.5;
        let gras: Vec<Svgr<'a>> = (-3..=3).filter(|&k| djur != Lemur || 470. + 1010. * k as f64 + forst > 1720.).map(|k| stall(t, TUVA, 470. + 1010. * k as f64 + 1.5 * dx, 880., 62. + 26. * sl(k as f64 + 7. * djur as i32 as f64), false, 0., ctx)).collect();
        fframes::svgr!(<g>{vag}{scen}{gras}</g>)
    }
}
/// benet som sticker ut ur vassen: förskjutningen från flamingons plats (fönstrets px)
const KIK_BEN: [f64; 2] = [-206., 0.];
/// lugna ringar i lagunen kring (x, y)
pub fn ringar<'a>(t: f64, x: f64, y: f64, rx: f64, op: f64) -> Svgr<'a> {
    let r: Vec<Svgr<'a>> = (0..3).map(|k| { let u = (t / 3.2 + k as f64 / 3.).fract(); fframes::svgr!(<ellipse cx={x} cy={y} rx={rx * (0.7 + 0.7 * u)} ry={rx * (0.7 + 0.7 * u) * 0.11} fill="none" stroke="#EAF8F2" stroke-width="3.2" opacity={0.7 * op * (PI * u).sin()} />) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("mada-rutor.json")).expect("mada-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn skarven_inte_i_mitten() {
        for f in crate::mada::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0}", f.stopp.djur); assert!((x - 820.).abs() > 250.); }
    }
    #[test]
    fn tiderna_gar_framat() {
        for (d, s) in [(Lemur, LEMUREN), (Flamingo, FLAMINGON), (Gecko, GECKON), (Kameleont, KAMELEONTEN)] {
            let t = tider(d, &s);
            let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, if d == Gecko { t.k3 } else { t.m_harm }, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1]), "{} {rad:?}", s.djur);
            assert!(t.pop - t.kliv[1] >= 0.09, "{}", s.djur);
            if d == Kameleont { let e = extra(&t, &s.repliker); eprintln!("{e:?} k2 {} k3 {}", t.k2, t.k3); assert!(e.windows(2).all(|w| w[0] < w[1]) && t.m_handl + R43 < e[1] && e[1] + R44 < e[2] && e[3] + R45 < t.k2); }
        }
    }
}
