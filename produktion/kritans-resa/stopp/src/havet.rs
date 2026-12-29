//! 120 Bussen till havet: de fyra stoppen (krabban, sköldpaddan, bläckfisken, delfinen) på havets botten. Som floden.rs: egen plats bredvid,
//! inget i de andra resorna ändras. Rörelserna är riggtestens (avsnitt/120-bussen-till-havet/riggtest.py, godkända 25/12), sakernas platser är
//! bussprovets (buss-prov.py, godkänt 25/12). Alla mått i fönstrets px. Grader som i SVG: + = medurs.
use crate::{bump, fonster, gulkrita, hav_rader::*, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Krabba, Skoldpadda, Blackfisk, Delfin }
use Djur::*;

pub const HAVET: Land = Land { bakgrund: "havet.jpg", nara: Some(("", 1.)),   // det nära gräset ställs av stoppen (hv_landskap), så att det aldrig står framför djurets fötter
    saker: &[("havet-sten-rund.png", 333. / 254., 0.001, 0.)], liv: Some((liv_bak, liv_sak)) };   // mellanlagrets saker görs osynligt små, stoppen ställer ut sina egna (som floden)
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 522.;

/// en sak: fil och bredd/höjd
pub type Bild = (&'static str, f64);
pub const REV: Bild = ("havet-revvagg.png", 2369. / 1154.);
pub const REV_DIS: Bild = ("havet-revvagg-dis.png", 2369. / 1154.);
pub const REV_LITEN: Bild = ("havet-revvagg-liten.png", 2369. / 1154.);
pub const ROSA: Bild = ("havet-korall-rosa.png", 644. / 861.);
pub const ORANGE: Bild = ("havet-korall-orange.png", 749. / 548.);
pub const SVAMP: Bild = ("havet-svamp-gul.png", 500. / 464.);
pub const KUPOL: Bild = ("havet-korall-kupol.png", 398. / 265.);
pub const HOGT: Bild = ("havet-gras-hogt.png", 583. / 970.);
pub const GRAS1: Bild = ("havet-gras-1.png", 196. / 795.);
pub const GRAS2: Bild = ("havet-gras-2.png", 201. / 650.);
pub const KNIPPE: Bild = ("havet-gras-knippe.png", 361. / 448.);
pub const STEN: Bild = ("havet-sten-rund.png", 333. / 254.);
pub const STEN_LITEN: Bild = ("havet-sten-rund-liten.png", 333. / 254.);
pub const LAG: Bild = ("havet-sten-lag.png", 506. / 209.);
pub const STOR: Bild = ("havet-grupp-stor.png", 795. / 799.);
pub const MELLAN: Bild = ("havet-grupp-mellan.png", 744. / 614.);
pub const MELLAN_LITEN: Bild = ("havet-grupp-mellan-liten.png", 744. / 614.);
pub const LITEN: Bild = ("havet-grupp-liten.png", 449. / 409.);
pub const LITEN_LITEN: Bild = ("havet-grupp-liten-liten.png", 449. / 409.);
pub const FRAM_TEAL: Bild = ("havet-fram-gras-teal.png", 581. / 968.);
pub const FRAM_GRON: Bild = ("havet-fram-gras-gron.png", 621. / 847.);
pub const FRAM_KUPOL: Bild = ("havet-fram-kupol.png", 772. / 387.);
pub const SNACKA: Bild = ("havet-snacka-liten.png", 860. / 676.);

// ---- livet i vattnet: samma i fönstret, vägen in och slutet ----
/// en lugn dyning (grader), olika fas på varje sak
pub fn dyning(t: f64, fas: f64) -> f64 { (TAU * t / 5.2 + fas).sin() + 0.3 * (TAU * t / 2.3 + 2.1 * fas).sin() }
/// mjuk, varm kontaktskugga på sanden (aldrig grå). Övertoningen ritas av `liv_bak`
pub fn skugga<'a>(x: f64, y: f64, rx: f64, op: f64) -> Svgr<'a> { fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={(0.12 * rx).max(5.)} fill="url(#havsskugga)" opacity={op} />) }
/// en liten bubbla med svag kant (Sanna 25/12: vita linjer ska synas lite). Aldrig större än nallens nos
pub fn bubbla<'a>(x: f64, y: f64, r: f64, op: f64) -> Svgr<'a> {
    fframes::svgr!(<g opacity={op}><circle cx={x} cy={y} r={r} fill="#FFFFFF" fill-opacity="0.2" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width={(r / 6.).max(1.3)} />
        <ellipse cx={x - 0.36 * r} cy={y - 0.38 * r} rx={0.2 * r} ry={0.15 * r} fill="#FFFFFF" opacity="0.7" /></g>)
}
/// bubblor som stiger från (x, y): `starter` = (när, dx, radie), 2,6 s och 330 px upp, lite slingrande
pub fn bubblor<'a>(t: f64, x: f64, y: f64, starter: &[(f64, f64, f64)]) -> Svgr<'a> {
    let b: Vec<Svgr<'a>> = starter.iter().filter_map(|&(t0, dx, r)| { let u = (t - t0) / 2.6; if !(0. ..1.).contains(&u) { return None; }
        Some(bubbla(x + dx + 9. * (TAU * 1.3 * u + dx).sin(), y - 330. * u.powf(1.15), r * mjuk(u / 0.12) * (1. + 0.2 * u), 1. - mjuk((u - 0.75) / 0.25))) }).collect();
    fframes::svgr!(<g>{b}</g>)
}
/// ett litet moln av sand som lägger sig direkt: u 0–1
pub fn sandmoln<'a>(x: f64, y: f64, r: f64, u: f64) -> Svgr<'a> {
    if !(0. ..1.).contains(&u) { return Svgr::empty(); }
    let op = 0.62 * mjuk(u / 0.15) * (1. - mjuk((u - 0.35) / 0.65)); let v = mjuk(u);
    let p: Vec<Svgr<'a>> = [(-0.9, 0.62, 0.), (0.05, 1., 0.35), (0.95, 0.7, 0.1)].iter().map(|&(dx, k, upp)| fframes::svgr!(<ellipse cx={x + dx * r * (0.7 + 0.6 * v)} cy={y - r * (0.12 + 0.3 * v * upp)} rx={k * r * (0.7 + 0.5 * v)} ry={0.46 * k * r * (0.7 + 0.4 * v)} fill="url(#sandmoln)" />)).collect();
    fframes::svgr!(<g opacity={op}>{p}</g>)
}
/// över vattnet, i bildens px (1640 × 923), bx: hur långt bilden glidit. De bleka reven, sedan sanden framför dem, och ljuset som rör sig sakta över sanden:
/// breda, mycket svaga fläckar, inga streck och inga solstrimmor (Sanna 25/12: "make white lines less noticeable")
pub fn liv_bak<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    // där de speglade plattorna möts blir det en liten dal i sanden: en blek grupp står där
    let grupp: Vec<Svgr<'a>> = (0..4).map(|k| stall(t, if k % 2 == 0 { MELLAN_LITEN } else { LITEN_LITEN }, k as f64 * 1640. - bx, 694., if k % 2 == 0 { 100. } else { 82. }, k == 2, 0., ctx)).collect();
    fframes::svgr!(<g>{botten(t, bx, ctx)}{grupp}</g>)
}
/// samma utan grupperna: slutet, där djuren går längre bak
pub fn botten<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let rev: Vec<Svgr<'a>> = [("havet-fjarran-1.png", 2373. / 388., 172., 668., 300.), ("havet-fjarran-2.png", 2369. / 311., 178., 684., 1150.)].iter().filter_map(|&(fil, bh, h, bas, start)| { let w = h * bh; let im = ctx.get_image(fil)?;
        let b: Vec<Svgr<'a>> = (0..2).flat_map(|k| { let x = (start + 1640. * k as f64 - bx).rem_euclid(3280.); [x, x - 3280.].map(|x| if (-w..2600. + w).contains(&x) { fframes::svgr!(<image transform={format!("translate({x:.1} {bas}) scale({} 1)", if k == 0 { 1 } else { -1 })} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />) } else { Svgr::empty() }) }).collect();
        Some(fframes::svgr!(<g>{b}</g>)) }).collect();
    let sand: Vec<Svgr<'a>> = ctx.get_image("havet-sand.png").map(|im| (0..3).map(|k| { let x0 = k as f64 * 1640. - bx;   // samma plattor som bakgrunden
        let (tr, w) = if k % 2 == 1 { (format!("translate({:.1} 0) scale(-1 1)", x0 + 1641.5), 1645.5) } else { (format!("translate({x0:.1} 0)"), 1644.) };
        fframes::svgr!(<image transform={tr} href={im.href()} width={w} height="922" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
    let ljus: Vec<Svgr<'a>> = (0..9).map(|j| { let j = j as f64; let x = (j * 365. + 120. * sl(j) + 26. * (TAU * t / 9. + j).sin() - bx).rem_euclid(3280.) - 400.; let y = 730. + 100. * sl(j * 3. + 1.);
        fframes::svgr!(<ellipse cx={x} cy={y} rx={150. + 90. * sl(j * 5. + 2.) + 14. * (TAU * t / 7. + 2. * j).sin()} ry={17. + 12. * sl(j * 7.)} fill="url(#havsljus)" opacity={0.55 + 0.45 * (TAU * t / 6.5 + 1.7 * j).sin()} />) }).collect();
    fframes::svgr!(<g><radialGradient id="havsskugga"><stop offset="0.25" stop-color="#96692F" stop-opacity="0.36" /><stop offset="1" stop-color="#96692F" stop-opacity="0" /></radialGradient>
        <radialGradient id="havsljus"><stop offset="0" stop-color="#FFF9E2" stop-opacity="0.3" /><stop offset="1" stop-color="#FFF9E2" stop-opacity="0" /></radialGradient>
        <radialGradient id="sandmoln"><stop offset="0.35" stop-color="#F4DCA6" /><stop offset="1" stop-color="#F4DCA6" stop-opacity="0" /></radialGradient>{rev}{sand}{ljus}</g>)
}
/// (graderna i dyningen, markskuggans halva bredd i delar av bildens bredd)
fn liv(fil: &str) -> (f64, f64) {
    if fil.contains("sjogras") || fil.contains("gras-hogt") || fil.contains("gras-1") || fil.contains("gras-2") { (1.6, 0.42) } else if fil.contains("fram-gras") { (1.1, 0.) } else if fil.contains("gras-knippe") { (2.6, 0.4) }
    else if fil.contains("fram-") { (0., 0.) } else if fil.contains("revvagg") { (0., 0.46) } else { (0., 0.5) }
}
/// Negativ bredd/höjd = spegelvänd (revet i vägen in).
/// en sak med mitten nertill på (x, botten): kontaktskugga, lite nedsänkt i sanden, gräset vajar kring foten
pub fn liv_sak<'a>(t: f64, bild: (&'static str, f64), [x, botten, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stall(t, (bild.0, bild.1.abs()), x, botten, h, bild.1 < 0., 0., ctx) }
pub fn stall<'a>(t: f64, (fil, bh): Bild, x: f64, botten: f64, h: f64, vand: bool, extra: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * bh; if !(-300. - w..1950. + w).contains(&x) { return Svgr::empty(); }
    if fil.is_empty() { return Svgr::empty(); }
    let (v, sk) = liv(fil);
    let b = ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {:.1}) skewX({:.3}) scale({} 1)", botten + 0.02 * h, v * dyning(t, 0.37 * h) + extra, if vand { -1 } else { 1 })} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />));
    fframes::svgr!(<g>{if sk > 0. { skugga(x, botten - 2., sk * w, 1.) } else { Svgr::empty() }}{Svgr::from(b)}</g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.3, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Havet(Krabba), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
// skalan är hojd / rigg_h; fot är mitten nertill i riggens px, y i fönstret är GOLV
pub const KRABBAN: Stopp = Stopp { djur: "krabba", rigg: include_str!("../../../../avsnitt/120-bussen-till-havet/dockor/krabba/krabba-rigg.json"), hojd: 370., fot: [512., 880.], nos_x: 60., x: 1030.,
    kliv: 370., kliv_d: 2.2, repliker: [("", R05), ("", R06), ("", R08), ("", R09), ("", R10), ("", R11)], ..GRUND };
pub const SKOLDPADDAN: Stopp = Stopp { djur: "skoldpadda", rigg: include_str!("../../../../avsnitt/120-bussen-till-havet/dockor/skoldpadda/skoldpadda-rigg.json"), hojd: 536., fot: [523., 803.], nos_x: 40., x: 1045.,
    kliv: 335., kliv_d: 2.4, handling: Handling::Havet(Skoldpadda), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
pub const BLACKFISKEN: Stopp = Stopp { djur: "blackfisk", rigg: include_str!("../../../../avsnitt/120-bussen-till-havet/dockor/blackfisk/blackfisk-rigg.json"), hojd: 573., fot: [512., 797.], nos_x: 90., x: 985.,
    kliv: 415., kliv_d: 2.4, handling: Handling::Havet(Blackfisk), repliker: [("", R18), ("", R19), ("", R21), ("", R22), ("", R23), ("", R24)], ..GRUND };
/// repliker: 41, 42, 43, 44, 47, 48 (45 och 46 när den är tillbaka, se `extra`)
pub const DELFINEN: Stopp = Stopp { djur: "delfin", rigg: include_str!("../../../../avsnitt/120-bussen-till-havet/dockor/delfin/delfin-rigg.json"), hojd: 646., fot: [501., 725.], nos_x: 15., x: 1065.,
    kliv: 380., kliv_d: 2.4, handling: Handling::Havet(Delfin), repliker: [("", R41), ("", R42), ("", R43), ("", R44), ("", R47), ("", R48)], ..GRUND };
/// faktaraderna i närbild på djuret: 07 benen, 20 armarna, 13b fenorna
const FAKTA: [f64; 3] = [R07 + 0.5, R20 + 0.5, R13B + 0.7];
/// där djuren står på sanden, och där simmarna svävar (y i fönstret för `fot`)
const GOLV: f64 = 806.;
const SVAVAR: [f64; 2] = [512., 470.];

/// delfinens varv: [simmar ut, borta, kommer in, framme, 45, 46]. 2 s tomt vatten efter Malins fråga, sedan 1,7 s in
pub(crate) fn extra(t: &Tider, r: &[(&'static str, f64); 6]) -> [f64; 6] { let inn = t.m_harm + r[3].1 + 2.; let m45 = inn + 1.9; [t.handl + 0.55, t.handl + 2.35, inn, inn + 1.7, m45, m45 + R45 + 1.] }
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker;
    let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, match djur { Krabba => FAKTA[0], Blackfisk => FAKTA[1], Skoldpadda => FAKTA[2], _ => 0. });
    // skjuter allt från och med ett fält (som floden.rs)
    fn skjut(t: &mut Tider, d: f64, n: usize) {
        let [a, b] = &mut t.kliv; let [g, h] = &mut t.gas;
        for v in [&mut t.vem, a, b, &mut t.pop, &mut t.namn, &mut t.handl, &mut t.m_handl, &mut t.k2, &mut t.harm, &mut t.m_harm, &mut t.k3, &mut t.nick, &mut t.hejda, &mut t.tut, g, h, &mut t.aker, &mut t.slut].into_iter().skip(n) { *v += d; }
        if n < 5 { t.fakta = [t.fakta[0] + d, t.fakta[1] + d]; }
    }
    match djur {
        Krabba => {}
        Skoldpadda => { let d = t.k2 + 0.6 - t.m_harm; skjut(&mut t, d, 9); skjut(&mut t, R15B + 1.3, 11); }   // närbild på skalet: 15 (nallen härmar inte, Sanna 29/12), sedan helbild: 15b, den simmar upp och ner
        Blackfisk => skjut(&mut t, 1.3, 0),   // den andra armen kommer upp, sedan "En arm! Och en till!"
        Delfin => {
            let d = (t.handl + 2.6 - t.k2).max(0.); skjut(&mut t, d, 7);   // delfinen är ute ur bild i närbilden
            let d = t.k2 + 0.7 - t.m_harm; skjut(&mut t, d, 9);            // nallen tittar åt vänster, sedan 44
            let d = extra(&t, r)[5] + R46 + 0.7 - t.nick; skjut(&mut t, d, 11);
        }
    }
    t
}

/// dockans läge: vridningen per del (grader), huvudets glid och hela djurets vridning kring mitten (riggens px)
#[derive(Default, Clone)]
pub struct Pose { pub v: Vec<(&'static str, f64)>, pub huvud: [f64; 2], pub hel: f64 }
impl Pose { fn g(&self, d: &str) -> f64 { self.v.iter().filter(|x| x.0 == d).map(|x| x.1).sum() } }
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Krabba => Pose { v: vec![("arm-v", 1.5 * s(2.6, 0.)), ("arm-h", -1.5 * s(2.6, 0.))], ..Default::default() },
        Skoldpadda => Pose { v: vec![("fena", -4. + 15. * s(3., 0.)), ("fena-bort", -2. + 12. * s(3., -0.12)), ("bakfena", 7. * s(3., -0.25)), ("bakfena-bort", 6. * s(3., -0.35)), ("svans", 5. * s(1.6, 0.)), ("huvud", 2. * s(3., 0.3))], hel: 1.5 * s(3., 0.1), ..Default::default() },
        Blackfisk => Pose { v: ARMAR.iter().enumerate().map(|(i, d)| (*d, 2. * s(3., 0.13 * i as f64))).collect(), hel: 0.8 * s(4., 0.2), ..Default::default() },
        Delfin => Pose { v: vec![("stjart", -1. + 6. * s(2., 0.)), ("fena", 8. * s(2., -0.2)), ("fena-bort", 7. * s(2., -0.3))], hel: 1.2 * s(3., 0.1), ..Default::default() },
    }
}
/// bläckfiskens armar från vänster till höger: vågen går den vägen
const ARMAR: [&str; 8] = ["arm-v1", "arm-v2", "arm-v3", "arm-v4", "arm-h4", "arm-h3", "arm-h2", "arm-h1"];

/// det som står runt varje stopp (fönstrets x när bussen står, botten, höjd, spegelvänd): bakom djuret, framför det, nära kameran. Bussprovets platser
type Plats = (Bild, f64, f64, f64, bool);
fn platser(djur: Djur) -> [&'static [Plats]; 3] {
    match djur {
        Krabba => [&[(LITEN_LITEN, 800., 660., 79., false), (STOR, 1560., 716., 305., false), (GRAS1, 1530., 780., 324., false)], &[(STEN, 1345., 812., 262., false), (KUPOL, 1545., 832., 74., false)], &[(FRAM_TEAL, 1610., 938., 325., true)]],
        Skoldpadda => [&[(MELLAN_LITEN, 780., 666., 108., false), (GRAS1, 1610., 770., 462., true), (HOGT, 1480., 790., 470., true)], &[(HOGT, 1330., 812., 390., false), (GRAS2, 1235., 806., 285., false), (HOGT, 1500., 816., 415., true), (LITEN, 1180., 838., 112., false), (SVAMP, 895., 806., 104., false)], &[(FRAM_KUPOL, 1570., 930., 167., false)]],
        Blackfisk => [&[(REV_DIS, 1900., 712., 550., true)], &[(LAG, 1410., 814., 196., false), (KNIPPE, 1590., 848., 118., false)], &[(FRAM_GRON, 1610., 915., 325., false)]],
        Delfin => [&[(REV_LITEN, 860., 660., 165., true), (GRAS2, 1625., 798., 300., false)], &[(ROSA, 1500., 800., 470., false), (ORANGE, 1260., 814., 330., false), (KUPOL, 1545., 832., 78., false), (STEN_LITEN, 925., 822., 58., false)], &[(FRAM_TEAL, 1612., 915., 325., true)]],
    }
}
/// det som glider förbi före och efter stoppen: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Krabba => &[(HOGT, -1560., 800., 430.), (ROSA, -1420., 808., 330.), (KUPOL, -1300., 830., 74.), (LITEN_LITEN, -1050., 660., 82.), (MELLAN, -830., 812., 210.), (GRAS2, -690., 806., 290.), (KNIPPE, 850., 838., 118.)],
        Skoldpadda => &[(ORANGE, -1290., 806., 230.), (GRAS1, -1130., 802., 400.), (STEN_LITEN, -1010., 826., 62.), (LITEN_LITEN, -800., 660., 80.), (KUPOL, -640., 826., 74.), (KNIPPE, 830., 836., 118.)],
        // snäckan på sanden och den stora rosa korallen, utan replik
        Blackfisk => &[(ROSA, -1330., 806., 520.), (KUPOL, -1130., 832., 76.), (SNACKA, -930., 830., 92.), (LITEN_LITEN, -760., 660., 80.), (GRAS2, -600., 802., 280.), (LITEN, 760., 836., 120.), (HOGT, 1500., 800., 470.), ],
        Delfin => &[(SVAMP, -1240., 812., 120.), (HOGT, -1060., 800., 440.), (LITEN_LITEN, -700., 660., 80.), (STEN_LITEN, -760., 826., 58.), (MELLAN, 900., 812., 220.), (LITEN_LITEN, 1250., 660., 82.), (ORANGE, 1600., 806., 250.), (GRAS1, 1780., 802., 420.), (REV_DIS, 2500., 712., 520.)],
    }
}

/// långt bort, bakom allt på sanden: ett litet stim efter krabban och ett efter sköldpaddan, och en ubåt när bussen tar paus (Sanna 29/12). Malin nämner dem inte.
/// Allt är ute ur bild (eller bakom rullgardinen) innan nästa del syns. t = stoppets tid, också i nästa del
fn langt_bort<'a>(djur: Djur, tt: &Tider, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let im = |fil: &str, x: f64, y: f64, w: f64, bh: f64, v: f64, op: f64| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) rotate({v:.2})")} x={-w / 2.} y={-w / bh / 2.} width={w} height={w / bh} opacity={op} preserveAspectRatio="none" />));
    match djur {
        Krabba | Skoldpadda => {
            let u = t - tt.tut - 2.; if !(0. ..10.).contains(&u) { return Svgr::empty(); }
            let (y0, bla) = if djur == Krabba { (300., 1) } else { (215., 0) };
            let f: Vec<Svgr<'a>> = [(0., 0., 62.), (92., -46., 54.), (108., 40., 58.), (190., -8., 50.), (214., 62., 46.), (286., -52., 48.), (318., 22., 44.)].iter().enumerate().filter_map(|(i, &(dx, dy, w))| { let i = i as f64;
                let x = 1700. + dx - 215. * u + 9. * (TAU * t / 3.1 + 1.9 * i).sin(); let y = y0 + dy + 9. * (TAU * t / 2.7 + 1.3 * i).sin();
                let (fil, bh) = if i as i32 % 3 == bla { ("havet-fisk-gul-langt.png", 125. / 70.) } else { ("havet-fisk-bla-langt.png", 141. / 70.) };
                im(fil, x, y, w, bh, 5. * (TAU * t / 0.8 + i).sin(), 0.8) }).collect();
            fframes::svgr!(<g>{f}</g>)
        }
        Blackfisk => {
            let u = t - tt.slut - 0.6; if !(0. ..20.).contains(&u) { return Svgr::empty(); }
            let (x, y) = (1760. - 52. * u, 300. + 9. * (TAU * u / 5.).sin());
            let b: Vec<Svgr<'a>> = (0..14).map(|i| { let t0 = 0.7 + 1.3 * i as f64; let v = (u - t0) / 2.2; if !(0. ..1.).contains(&v) { return Svgr::empty(); }
                bubbla(1760. - 52. * t0 + 112. + 5. * (TAU * v + t0).sin(), 312. - 110. * v, (4. + 2. * sl(i as f64)) * mjuk(v / 0.15), 0.8 * (1. - mjuk((v - 0.6) / 0.4))) }).collect();
            fframes::svgr!(<g>{b}{im("havet-ubat-langt.png", x, y, 205., UBAT, 1.2 * (TAU * u / 5. + 1.).sin(), 0.92)}</g>)
        }
        Delfin => Svgr::empty(),
    }
}
const UBAT: f64 = 271. / 210.;

impl StoppFilm {
    pub fn hv_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> {
        let [a, b, c] = platser(djur); let dx = self.lag_x - self.stopp.x;
        vagen(djur).iter().map(|v| (v.0.0, v.0.1, self.lag_x + v.1, v.2, v.3)).chain(a.iter().chain(b).chain(c).map(|p| (p.0.0, p.0.1, p.1 + dx, p.2, p.3))).collect()
    }
    /// var riggens fot är (lagret), skalan och posen
    fn hv_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
        let u = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let gar = fonster(t, tt.kliv[0], tt.kliv[1], 0.3); let nick = bump(t, tt.nick, 0.9);
        let x = self.lag_x + self.stopp.kliv * (1. - u);
        let mut p = vila(djur, t); let mut satt = |d: &'static str, v: f64| p.v.push((d, v));
        match djur {
            Krabba => {
                // små snabba steg åt sidan, och två till i närbilden på benen; klorna uppe och klapprar, ett nyp var 0,6 s
                let f0 = tt.fakta[0]; let sida = fonster(t, f0 + 0.5, f0 + 1.4, 0.45) * 60.;
                let steg = gar + fonster(t, f0 + 0.45, f0 + 1.95, 0.15);
                let g = |f: f64| 9. * steg * (TAU * (t / 0.55 + f)).sin();
                for (d, f) in [("ben-v1", 0.5), ("ben-v2", 0.), ("ben-v3", 0.5), ("ben-v4", 0.), ("ben-h1", 0.75), ("ben-h2", 0.25), ("ben-h3", 0.75), ("ben-h4", 0.25)] { satt(d, g(f)); }
                let lyft = fonster(t, tt.handl, tt.k3 - 0.2, 0.35); let nyp = lyft * (PI * ((t - tt.handl - 0.3) / 0.6)).sin().powi(2) * fonster(t, tt.handl + 0.3, tt.k3 - 0.4, 0.1);
                for (d, v) in [("arm-v", -7. * lyft), ("arm-h", 7. * lyft), ("finger-v", -20. * nyp), ("finger-h", 20. * nyp)] { satt(d, v); }
                p.hel = 1.2 * steg * s(1.1, 0.);
                // längre bort (mindre) bakom stenen, närmare när den har gått ut
                ([x - sida, GOLV - 14. * (1. - u) - 5. * steg * s(0.55, 0.).abs() + 12. * nick], rs * (0.76 + 0.24 * mjuk(1.4 * u)), p)
            }
            Skoldpadda => {
                let strack = fonster(t, tt.handl, tt.k2, 0.8); let upp = fonster(t, tt.k3 + 0.3, tt.nick + 0.2, 1.3); let tag = gar + 0.4 * bump(t, tt.nick, 1.2) + 0.8 * upp + 0.9 * fonster(t, tt.fakta[0], tt.fakta[1], 0.3);
                for (d, v) in [("fena", 12. * tag * s(1.2, 0.)), ("fena-bort", 10. * tag * s(1.2, -0.12)), ("huvud", 5. * nick)] { satt(d, v); }
                p.huvud = [-26. * strack, -8. * strack]; p.hel += 9. * upp;
                // guppar till i detaljbilden
                let gupp = -20. * bump(t, tt.k1 + 0.25, 0.9);
                ([x, SVAVAR[0] + 150. * (1. - u) + gupp - 120. * upp - 7. * s(3., 0.2)], rs, p)
            }
            Blackfisk => {
                // vinken: en våg från vänster till höger, två varv, nästa arm 0,1 s senare; de yttersta svänger mest, de innersta minst. Utåt mest, så att ingen byter plats med grannen
                let l = tt.handl + 0.45;
                for (i, d) in ARMAR.iter().enumerate() {
                    let a = [12., 12., 9., 6.][if i < 4 { i } else { 7 - i }]; let t0 = l + 0.1 * i as f64; let k = fonster(t, t0, t0 + 2.4, 0.25); let v = a * (TAU * (t - t0) / 1.2).sin() * k;
                    satt(d, if i == 7 { -0.55 * a * k + 0.6 * v } else { v });          // arm-h1 får bara vridas uppåt (roten syns annars)
                }
                let upp = fonster(t, tt.handl, tt.nick - 0.9, 0.7); let landar = bump(t, tt.kliv[1] - 0.15, 0.5) + bump(t, tt.nick - 0.35, 0.5);
                // svävar upp bakom stenen, över den och ner på sanden framför
                let bage = 210. * (PI * u).sin();
                ([x, GOLV - 6. - 20. * (1. - u) - bage - 46. * upp - 5. * s(3.4, 0.) * (upp + gar).min(1.) + 5. * landar], rs * (0.6 + 0.4 * mjuk(1.5 * u)), p)
            }
            Delfin => {
                let e = extra(tt, &self.stopp.repliker); let ut = ((t - e[0]) / (e[1] - e[0])).clamp(0., 1.); let ut = ut * ut * (1.6 - 0.6 * ut); let inn = { let v = ((t - e[2]) / (e[3] - e[2])).clamp(0., 1.); 1. - (1. - v).powi(2) * (1. + 0.4 * v) };
                let fart = (gar + fonster(t, e[0], e[1], 0.3) + fonster(t, e[2], e[3], 0.3)).min(1.);
                for (d, v) in [("stjart", 3.5 * fart * s(1., 0.)), ("fena", 4. * fart * s(1., -0.2))] { satt(d, v); }
                let nickar = nick + bump(t, tt.handl, 0.6);
                let x = if t < e[2] { x - 1750. * ut } else { self.lag_x + 1150. * (1. - inn) };
                let y = SVAVAR[1] + 270. * (1. - u) * (t < e[1]) as i32 as f64 - 60. * (PI * ut).sin() - 40. * (PI * inn).sin();
                p.hel += -5. * nickar - 5. * (PI * u).sin() * (t < e[0]) as i32 as f64;
                ([x, y - 8. * s(3.2, 0.) * (1. - 0.6 * fart)], rs * (0.8 + 0.2 * mjuk(1.5 * u)), p)
            }
        }
    }
    /// riggens punkt i bildens px (helbild)
    pub(crate) fn hv_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] { let (q, rs, _) = self.hv_lage(djur, t); Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs]) }
    /// delen som sticker upp före gissningen: var i fönstret (x, y) dess mitt är när den är uppe
    fn hv_kik(djur: Djur) -> [f64; 2] { match djur { Krabba => [1355., 520.], Skoldpadda => [1385., 430.], Blackfisk => [1400., 596.], Delfin => [1272., 428.] } }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn hv_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let tt = &self.t;
        // sköldpaddan: fenorna, sedan skalet
        if djur == Skoldpadda { if (tt.fakta[0] - 0.2..tt.fakta[1] + 0.2).contains(&t) { return (self.hv_px(djur, tt.fakta[0], [430., 610.]), 1.9); } if (tt.k2..tt.k3).contains(&t) { return (self.hv_px(djur, tt.k2, [600., 470.]), 2.0); } }
        if (tt.fakta[0] - 0.2..tt.fakta[1] + 0.2).contains(&t) { return if djur == Krabba { (self.hv_px(djur, tt.fakta[0] + 1.0, [512., 481.]), 2.75) } else { (self.hv_px(djur, tt.fakta[0], [512., 390.]), 1.75) }; }
        if t < tt.k1 || t >= tt.k3 { return ([960., 540.], 1.); }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(Self::hv_kik(djur)); let z: f64 = if djur == Krabba { 2.6 } else { 2.1 };
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], z.powf(1. - u));
        }
        // närbild på nallen: utsnittet slutar före djuret (delfinen är borta)
        let v = if djur == Delfin { 960. } else { self.hv_px(djur, tt.k2, [self.stopp.nos_x, 700.])[0] - 40. }; ([v / 2., 560.], 1920. / v)
    }
    /// dockan i riggens px: delarna med sin tunna vita kant och en mjuk skugga på delarna under (inte på delfinen), gul kritkontur på ordet
    fn hv_docka<'a>(&self, djur: Djur, l: &Lage, p: &Pose, bara: &[&str], id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vr = |d: &str| format!("rotate({:.2} {} {})", p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"]));
        let tr = |d: &str| -> String {
            let k = self.rigg["kopplad"][d].as_str().map(|k| vr(k)).unwrap_or_default();
            let g = if d == "huvud" { format!("translate({:.1} {:.1})", p.huvud[0], p.huvud[1]) } else { String::new() };
            format!("{g} {k} {}", vr(d))
        };
        let namn = self.stopp.djur.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| bara.is_empty() || bara.contains(d)).map(|d| (d, tr(d))).collect();
        let bild = |d: &str, tr: &str, filter: &str| ctx.get_image(&format!("havet-{}-{d}.png", self.stopp.djur)).map(|im| { let r = |i: usize| RUTOR.with(|r| r[namn][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) });
        let alla = |n: usize| lager[..n].iter().filter_map(|(d, tr)| bild(d, tr, "")).collect::<Vec<_>>();
        let mut ut: Vec<Svgr<'a>> = if bara.is_empty() { vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-40., 100., 1104., 860.])] } else { vec![] };
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 && djur != Delfin { let mid = format!("{id}{i}");
                ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-80" y="-80" width="1184" height="1184"><g filter="url(#vitt)">{alla(i)}</g></mask>
                    <g mask={format!("url(#{mid})")}>{bild(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.extend(bild(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} 512 520)", p.hel)}>{ut}</g>)
    }
    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn hv_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Handling::Havet(djur) = self.stopp.handling else { return Svgr::empty() };
        self.hv_docka(djur, &Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &[], &format!("fri-{}", self.stopp.djur), ctx)
    }

    pub(crate) fn hv_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0, dx) = (&self.t, self.lag_x - s, self.lag_x - self.stopp.x - s);
        if !(-4600. ..5000.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        // gräset rör sig till när djuret simmar ut ur det
        let ut = 2.2 * bump(t, tt.kliv[0] + 0.2, 1.8);
        let [bak, fram, nara] = platser(djur).map(|l| l.iter().map(|&(b, x, y, h, v)| stall(t, b, x + dx, y, h, v, if b.0.contains("gras") && djur == Skoldpadda { ut } else { 0. }, ctx)).collect::<Vec<_>>());
        let (q, rs, p) = self.hv_lage(djur, t); let x = q[0] - s;
        let mut l = self.lage(t); l.gul[1] = 17. / rs; if t > tt.fakta[0] - 0.2 { l.gul[0] = -1.; }
        let gomd = t < tt.kliv[0];
        // gömd: bara delen som kikar fram ritas (klon, skalet, armarna, stjärten); den dyker ner när djuret kommer ut
        let kik = Self::hv_kik(djur); let ner = mjuk((t - tt.kliv[0] + 0.05) / 0.4);
        let del = |delar: &[&'static str], mitt: [f64; 2], at: [f64; 2], v: f64, extra: Vec<(&'static str, f64)>, id: &str| fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({:.4}) rotate({v:.2}) translate({} {})", at[0] + dx, at[1], rs * if djur == Blackfisk { 1.3 } else { 1. }, -mitt[0], -mitt[1])}>
            {self.hv_docka(djur, &l, &Pose { v: extra, ..Default::default() }, delar, id, ctx)}</g>);   // roten göms alltid bakom stenens kant (Sanna 29/12: den vänstra svävade ovanför)
        let sticker = if ner >= 1. { Svgr::empty() } else { match djur {
            // klon öppnas och stängs en gång i detaljbilden
            Krabba => { let nyp = bump(t, tt.k1 + 0.3, 0.8); del(&["finger-h", "arm-h", "klo-h"], [850., 340.], [kik[0], kik[1] + 12. + 200. * ner], 4. * (TAU * t / 2.6).sin(), vec![("finger-h", 20. * nyp)], "kik") }
            Skoldpadda => Svgr::empty(),
            // en arm, 0,5 s in i detaljbilden en till
            Blackfisk => { let tva = mjuk((t - tt.k1 - 0.55) / 0.45); fframes::svgr!(<g>
                {del(&["arm-h1"], [700., 420.], [kik[0] + 58., kik[1] + 12. + 240. * ner], 7. * (TAU * t / 1.8).sin(), vec![], "kik")}
                {if tva > 0. { del(&["arm-v1"], [320., 420.], [kik[0] - 38., kik[1] + 18. + 240. * (ner + 1. - tva).min(1.)], 7. * (TAU * t / 1.8 + 1.4).sin(), vec![], "kik2") } else { Svgr::empty() }}</g>) }
            Delfin => { let vift = (TAU * t / 1.3).sin() * (0.45 + 0.55 * fonster(t, tt.k1 + 0.2, tt.kliv[0], 0.3)); del(&["stjart"], [860., 540.], [kik[0], kik[1] + 16. + 190. * ner], -76. + 13. * vift, vec![], "kik") }
        } };
        let docka = |bara: &[&str], id: &str| if !(-900. ..2600.).contains(&x) { Svgr::empty() } else { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.6 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.hv_docka(djur, &l, &p, bara, id, ctx)}</g>) };
        let kropp = if gomd { if djur == Skoldpadda { docka(&["skal"], "hv") } else { Svgr::empty() } } else { docka(&[], "hv") };
        let mark = match djur { Krabba if !gomd => skugga(x, GOLV + 2., 185. * rs / self.rs(), 1.), Blackfisk if !gomd => { let h = ((GOLV - q[1]) / 200.).clamp(0., 1.); skugga(x, GOLV + 6., 225. * rs / self.rs() * (1. - 0.3 * h), 1. - 0.75 * h) }, _ => Svgr::empty() };
        // djuret går ut framför stenen på vägen, men saken det gömde sig bakom ligger kvar framför det
        let e = extra(tt, &self.stopp.repliker);
        let sma = match djur {
            Krabba => fframes::svgr!(<g>{bubblor(t, 1180. + dx, 700., &[(tt.nick + 0.3, 0., 8.), (tt.nick + 0.6, 14., 6.)])}</g>),
            Skoldpadda => bubblor(t, x0 - 250., 330., &[(tt.kliv[1] - 0.4, 0., 8.), (tt.kliv[1] - 0.1, 16., 6.), (tt.k3 + 0.9, 4., 8.), (tt.k3 + 1.3, 18., 6.), (tt.nick + 0.2, 4., 8.)]),
            Blackfisk => fframes::svgr!(<g>{sandmoln(x0, GOLV + 8., 150., (t - tt.kliv[1] + 0.1) / 1.2)}{sandmoln(x0, GOLV + 8., 130., (t - tt.nick + 0.3) / 1.2)}{bubblor(t, x0 + 190., 560., &[(tt.kliv[0] + 0.9, 0., 9.), (tt.kliv[0] + 1.2, 16., 7.), (tt.handl + 0.5, 40., 8.)])}</g>),
            // en rad små bubblor blir kvar när den simmar ut, de sista stiger i det tomma vattnet
            Delfin => { let b: Vec<Svgr<'a>> = (0..8).map(|i| { let i = i as f64; bubblor(t, x0 + 170. - 95. * i, 400. - 40. * (0.4 * i).sin(), &[(e[0] + 0.55 + 0.13 * i, 0., 7. + 3. * sl(i)), (e[0] + 1.6 + 0.42 * i, 26., 6. + 3. * sl(i + 4.))]) }).collect(); fframes::svgr!(<g>{b}</g>) }
        };
        // få, små bubblor som stiger utanför rutan och går upp bakom träramen
        let luft: Vec<Svgr<'a>> = (0..3).map(|i| { let i = i as f64; let u = ((t + 3.1 * i) / 9.).fract(); let (bx, r) = ([1480., 1130., 640.][i as usize] + dx, 6. + 3. * sl(i + 2.)); bubbla(bx + 10. * (TAU * 2. * u + i).sin(), 640. - 760. * u, r * mjuk(u / 0.08), 0.9 * if djur == Krabba { mjuk(t - 0.5) } else { 1. }) }).collect();
        // delfinen simmar in framför korallerna och reven, alltid bakom träramen och nallen
        // gräset längst fram far förbi fortare; vid stoppet står det bakom nallen och till höger, aldrig framför djuret
        let forst = (self.lag_x - self.stopp.x - self.s(0.)) * 2.2;   // krabban: det som vägen in inte visade kommer in från höger
        let gras: Vec<Svgr<'a>> = (-3..=3).filter(|&k| djur != Krabba || 520. + 940. * k as f64 + forst > 1720.).map(|k| stall(t, KNIPPE, 520. + 940. * k as f64 + 2.2 * dx, 866., 74. + 30. * sl(k as f64 + 7. * djur as i32 as f64), false, 0., ctx)).collect();
        // bläckfisken svävar över stenen och landar framför den
        let framfor = djur == Blackfisk && t > 0.5 * (tt.kliv[0] + tt.kliv[1]);
        let (kropp, kropp2) = if framfor { (Svgr::empty(), kropp) } else { (kropp, Svgr::empty()) };
        // tången på vägen står på sanden framför bläckfiskens rev (Sanna 29/12)
        let (bakre, framre) = if djur == Blackfisk { (bak, vag) } else { (vag, bak) };
        fframes::svgr!(<g>{langt_bort(djur, tt, t, ctx)}{bakre}{framre}{luft}{mark}{sticker}{kropp}{fram}{kropp2}{sma}{nara}{gras}</g>)
    }
}
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("hav-rutor.json")).expect("hav-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn skarven_inte_i_mitten() {
        for f in crate::hav::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0}", f.stopp.djur); assert!((x - 820.).abs() > 250.); }
    }
    #[test]
    fn tiderna_gar_framat() {
        for (d, s) in [(Krabba, KRABBAN), (Skoldpadda, SKOLDPADDAN), (Blackfisk, BLACKFISKEN), (Delfin, DELFINEN)] {
            let t = tider(d, &s);
            let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1]), "{} {rad:?}", s.djur);
            assert!(t.pop - t.kliv[1] >= 0.09, "{}", s.djur);
            if d == Delfin { let e = extra(&t, &s.repliker); eprintln!("{e:?} k2 {} k3 {} nick {}", t.k2, t.k3, t.nick); assert!(e.windows(2).all(|w| w[0] < w[1]) && e[1] < t.k2 && t.k3 < e[2] && e[5] + R46 < t.nick); }
        }
    }
}
