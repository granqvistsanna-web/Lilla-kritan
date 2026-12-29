//! 122 Bussen till hagen: de fyra stoppen (hästen, ankan, hunden, geten). Samma recept som floden.rs. Dockorna: avsnitt/122-bussen-till-hagen/dockor/,
//! klippta till media/ av ../klipp-hagen.py (rutorna i hag-rutor.json). Alla mått i fönstrets px (1640 × 830), från djurets slutplats (`lag_x`).
//! Grader som i SVG: + = medurs, foten framåt (åt vänster), nosen upp.
use crate::{bump, droppe, fonster, gulkrita, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider, MARK};
use crate::hagen_rader::*;
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Hast, Anka, Hund, Get }
use Djur::*;

pub type Bild = (&'static str, f64);
include!("hag_bilder.rs");   // fil och bredd/höjd, skriven av ../klipp-hagen.py

pub const HAGEN: Land = Land { bakgrund: "hagen.jpg", nara: Some(TUVA_LAG), saker: &[(TUVA_LAG.0, TUVA_LAG.1, 0.001, 0.)], liv: Some((liv_bak, liv_sak)) };
/// bakgrundens skarv: vid stoppen minst 250 px från fönstrets mitt; testet räknar
pub const BG_FAS: f64 = 522.;

// ---- livet i landskapet, samma i fönstret, vägen in, fikan och slutet ----
pub fn vind(t: f64, fas: f64) -> f64 { (TAU * t / 4.8 + fas).sin() + 0.35 * (TAU * t / 1.8 + 2.3 * fas).sin() }
/// mjuk skugga på gräset under foten. Övertoningen ritas av `liv_bak`
pub fn skugga<'a>(x: f64, y: f64, rx: f64) -> Svgr<'a> { fframes::svgr!(<ellipse cx={x + 0.08 * rx} cy={y} rx={rx} ry={(0.15 * rx).max(4.)} fill="url(#hagskugga)" />) }
/// molnen driver sakta åt höger över den tomma himlen: sex moln på två bildbredder, i bakgrundsbildens px (1640 × 923)
pub fn liv_bak<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let moln: Vec<Svgr<'a>> = [(MOLN[0], 180., 190., 104.), (MOLN[2], 800., 118., 58.), (MOLN[1], 1330., 236., 82.), (MOLN[2], 1800., 170., 66.), (MOLN[0], 2330., 128., 90.), (MOLN[1], 2900., 210., 74.)].iter()
        .filter_map(|&((fil, bh), x, y, h): &(Bild, f64, f64, f64)| { let x = (x - bx + 7. * t).rem_euclid(3280.) - 500.; ctx.get_image(fil).map(|im| fframes::svgr!(<image x={x} y={y - h} href={im.href()} width={h * bh} height={h} />)) }).collect();
    fframes::svgr!(<g><radialGradient id="hagskugga"><stop offset="0.25" stop-color="#2F5A22" stop-opacity="0.36" /><stop offset="1" stop-color="#2F5A22" stop-opacity="0" /></radialGradient>{moln}</g>)
}
/// grader i vinden, skuggans halva bredd (delar av bildens bredd)
pub fn liv((fil, _): Bild) -> (f64, f64) {
    match fil {
        f if f == TRAD.0 || f == TRAD_LITEN.0 => (0.5, 0.3), f if f == BUSKE.0 || f == BUSKE_REN.0 || f == BUSKE_LITEN.0 => (0.6, 0.46),
        f if f == STANGSEL.0 || f == STANGSEL_LITEN.0 => (0., 0.46), f if f == STANGSEL_KORT.0 => (0., 0.), f if f == DAMM.0 || f == NACKROS.0 => (0., 0.), f if f == TRAKTOR.0 => (0., 0.48),
        f if f == VASS.0 => (1.4, 0.), f if f == APPLE.0 => (0., 0.45), _ => (2.2, 0.42) }
}
/// en sak med mitten nertill på (x, botten). extra: grader utöver vinden
pub fn stall<'a>(t: f64, b: Bild, [x, botten, h]: [f64; 3], vand: bool, extra: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * b.1; if !(-400. - w..2400. + w).contains(&x) { return Svgr::empty(); }
    let (v, sk) = liv(b);
    let bild = ctx.get_image(b.0).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {botten:.1}) skewX({:.3}) scale({} 1)", v * vind(t, 0.37 * h) + extra, if vand { -1 } else { 1 })} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />));
    fframes::svgr!(<g>{if sk > 0. { skugga(x, botten - 0.02 * h, sk * w) } else { Svgr::empty() }}{Svgr::from(bild)}</g>)
}
pub fn liv_sak<'a>(t: f64, b: Bild, p: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stall(t, b, p, false, 0., ctx) }

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "", rigg_h: 900., fot: [512., 960.], nos_x: 30., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Hagen(Hast), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
pub const HASTEN: Stopp = Stopp { djur: "hast", rigg: include_str!("../../../../avsnitt/122-bussen-till-hagen/dockor/hast/hast-rigg.json"), rigg_h: 737., nos_x: 32., hojd: 610., x: 1060., del: [1551., 600.],
    kliv: 590., kliv_d: 2.5, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R09), ("", R10)], ..GRUND };
/// 13 på faktan (närbild)
pub const ANKAN: Stopp = Stopp { djur: "anka", rigg: include_str!("../../../../avsnitt/122-bussen-till-hagen/dockor/anka/anka-rigg.json"), rigg_h: 888., nos_x: 50., hojd: 420., x: 1130., del: [780., 540.],
    kliv_d: 1.5, handling: Handling::Hagen(Anka), repliker: [("", R11), ("", R12), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// 20 på faktan (helbild, lägger sig)
pub const HUNDEN: Stopp = Stopp { djur: "hund", rigg: include_str!("../../../../avsnitt/122-bussen-till-hagen/dockor/hund/hund-rigg.json"), rigg_h: 723., nos_x: -190., hojd: 370., x: 990., del: [1502., 640.],
    kliv: 320., handling: Handling::Hagen(Hund), repliker: [("", R18), ("", R19), ("", R21), ("", R22), ("", R23), ("", R24)], ..GRUND };
/// 45 och 46 på äpplet (`extra`)
pub const GETEN: Stopp = Stopp { djur: "get", rigg: include_str!("../../../../avsnitt/122-bussen-till-hagen/dockor/get/get-rigg.json"), rigg_h: 782., nos_x: 32., hojd: 430., x: 1020., del: [1502., 620.],
    kliv: 430., handling: Handling::Hagen(Get), repliker: [("", R41), ("", R42), ("", R43), ("", R44), ("", R47), ("", R48)], ..GRUND };

/// dammens vattenlinje i fönstret, och i ankans rigg när den ligger på vattnet
const VATTEN: f64 = 756.;
pub const ANK_LINJE: f64 = 715.;
/// stänkets droppar: sida, hur långt utanför kroppen, hur långt bort, höjd, radie, väntan
const STANK: [[f64; 6]; 7] = [[-1., 0., 95., 70., 10., 0.], [-1., -25., 45., 125., 13., 0.02], [-1., 12., 65., 38., 7., 0.05], [-1., -8., 22., 92., 6., 0.07], [1., 0., 80., 98., 11., 0.01], [1., 8., 40., 58., 7., 0.05], [1., -6., 115., 44., 8., 0.03]];
/// ankans mitt när den tippar (riggen), och hur långt
const TIPP: ([f64; 2], f64) = ([530., 690.], -84.);
/// geten: så lång tid till bussen; där mulen möter ramens utsida (bildens px; fönstret slutar vid y 965); höjden vid rutan
const TILL_BUSSEN: f64 = 2.1;
const KONTAKT: [f64; 2] = [1180., 955.];
/// så länge visas getens huvud i närbild vid ramen
const BETT: f64 = 2.4;
/// detaljbildens zoom, och närbilden på munnen
const ZOOM: f64 = 2.3;
const H_RUTA: f64 = 640.;
/// äpplet: där det hänger och landar (från getens slutplats, fönstret), höjden
const APPLET: [f64; 3] = [-262., 442., 66.];
const LANDAR: f64 = 0.55;
/// manens fäste i riggen: uppe vid öronen, nere vid manken, och lockarnas toppar
const MAN: [[f64; 2]; 3] = [[300., 300.], [520., 470.], [465., 545.]];
/// manen sitter fast i halsen (Sanna 29/12: "mane looks disconnected"): uppe följer den huvudet en bit, nere vid manken står den still, och bara lockarna svänger (grader)
fn manen(uppe: [f64; 2], v: f64) -> String {
    let [a, b, c] = MAN; let ([ax, ay], [cx, cy]) = ([a[0] - b[0], a[1] - b[1]], [c[0] - b[0], c[1] - b[1]]);
    let ([px, py], [qx, qy]) = ([uppe[0] - b[0], uppe[1] - b[1]], [cx - 2.2 * v, cy - 0.6 * v.abs()]); let d = ax * cy - cx * ay;
    let (m, n, o, r) = ((px * cy - qx * ay) / d, (py * cy - qy * ay) / d, (qx * ax - px * cx) / d, (qy * ax - py * cx) / d);
    format!("matrix({m:.5} {n:.5} {o:.5} {r:.5} {:.3} {:.3})", b[0] - m * b[0] - o * b[1], b[1] - n * b[0] - r * b[1])
}
/// äpplets mitt i munnen, från greppet (riggens px); sticker ut framför mulen
const HALL: [f64; 2] = [-12., 16.];
/// de tre krasen: första så långt efter att geten tagit äpplet, och tiden emellan (../nalle-flow/ljud/bygg-hagen.py)
const KRAS: [f64; 2] = [1.25, 0.6];
/// geten när mulen når äpplet på marken
const NER_TILL_APPLET: Pose = Pose { kropp: [0., 60., -16.], huvud: -50., ora: 0., svans: 0., man: 0., vinge: 0., ben: [(0., 0.); 4], ligg: 0., dyk: 0., vatten: false, pinne: false, kak: 0., applet: None };
/// riggens längd från höft till fot (px) och benens största vinkel i steget
fn ben(djur: Djur) -> (f64, f64) { match djur { Hast => (290., 14.), Anka => (210., 18.), Hund => (255., 18.), Get => (280., 15.) } }

/// geten efter närbilden: [börjar backa, äpplet lossnar, landar, 45, går, tar äpplet, 46, uppätet]
pub(crate) fn extra(djur: Djur, t: &Tider) -> [f64; 8] {
    if djur != Get { return [f64::INFINITY; 8]; }
    let a = t.k3 + 0.25; let f = a + 1.5; let l = f + LANDAR; let r45 = l + 0.5; let g = r45 + R45 - 0.2; let b = g + 1.5; let r46 = b + 2.1;
    [a, f, l, r45, g, b, r46, r46 + R46 + 0.3]
}
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let fakta = match djur { Anka => 0.6 + R13 + 0.9, Hund => 0.6 + R20 + 0.4, _ => 0. };
    let mut t = Tider::ny(&stopp.repliker, stopp.kliv_d, 0., false, false, fakta);
    fn skjut(t: &mut Tider, d: f64, n: usize) {   // allt från och med ett fält
        let [a, b] = &mut t.kliv; let [g, h] = &mut t.gas;
        for v in [&mut t.vem, a, b, &mut t.pop, &mut t.namn, &mut t.handl, &mut t.m_handl, &mut t.k2, &mut t.harm, &mut t.m_harm, &mut t.k3, &mut t.nick, &mut t.hejda, &mut t.tut, g, h, &mut t.aker, &mut t.slut].into_iter().skip(n) { *v += d; }
    }
    match djur {
        Get => {
            skjut(&mut t, TILL_BUSSEN, 6);          // 43 0,6 s efter att den börjat smaka
            skjut(&mut t, 0.4, 7);                  // paus 1 s
            skjut(&mut t, -0.9, 9);                 // nallen är förvånad 0,7 s, sedan 44
            let d = extra(djur, &t)[7] + 0.5 - t.nick; skjut(&mut t, d, 11);
        }
        _ => {}
    }
    t
}
/// ett steg: fas 0–1, första halvan i marken, andra i luften (floden.rs)
fn steg(fas: f64) -> (f64, f64) { let f = fas.rem_euclid(1.); if f < 0.5 { (1. - 4. * f, 0.) } else { let u = (f - 0.5) * 2.; (-1. + 2. * mjuk(u), (PI * u).sin()) } }

/// dockans läge i riggens px och grader. dyk: ankan 0–1, ligg: hunden 0–1, vatten: benen under ytan ritas inte
#[derive(Default, Clone)]
pub struct Pose { pub kropp: [f64; 3], pub huvud: f64, pub ora: f64, pub svans: f64, pub man: f64, pub vinge: f64, pub ben: [(f64, f64); 4], pub ligg: f64, pub dyk: f64, pub vatten: bool, pub pinne: bool, /* underkäken öppen, grader */ pub kak: f64, /* äpplet i munnen: hur långt in (px), storlek, vinkel */ pub applet: Option<[f64; 3]> }

/// gärdsgården ställs två eller tre i rad (Sanna 26/12), 0,901 × bredden isär, så att stolparna ligger på varandra
type Vagsak = (Bild, f64, f64, f64);
/// längs vägen före och efter stoppen: bild, x från djurets slutplats, botten, höjd. Bakom nallens huvud är det fritt när delen börjar
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Hast => &[(STANGSEL, -1290., 792., 190.), (GRAS_BLOM, -900., 800., 200.), (KLOVER, -640., 806., 70.), (TUVA_BLOM, -330., 806., 84.), (KLOVER, 60., 812., 62.)],
        Anka => &[(TUVA_BLOM, -1560., 806., 92.), (TRAD, -1230., 796., 600.), (KLOVER, -880., 808., 70.), (GRAS_BLOM, 720., 800., 210.), (KLOVER, 930., 810., 66.)],
        Hund => &[(BUSKE, -1480., 798., 270.), (TUVA_BLOM, -1120., 806., 90.), (STANGSEL_KORT, -1146., 792., 180.), (STANGSEL_KORT, -800., 792., 180.), (STANGSEL_KORT, -454., 792., 180.), (KLOVER, -420., 810., 68.), (KLOVER, 1330., 808., 70.)],
        Get => &[(TUVA_BLOM, -1350., 806., 90.), (GRAS_BLOM, -1050., 800., 190.), (KLOVER, -640., 810., 66.), (KLOVER, 1330., 808., 70.), (BUSKE, 1720., 798., 270.), (TUVA_BLOM, 2150., 806., 90.)],
    }
}
/// det som hör till stoppet, bakom och framför djuret: bild, x, botten, höjd, spegelvänd
type Plats = (Bild, f64, f64, f64, bool);
fn platser(djur: Djur) -> [&'static [Plats]; 2] {
    match djur {
        Hast => [&[(GRAS, 330., 790., 180., false)], &[(BUSKE, 496., 540., 330., false), (BUSKE, 758., 804., 690., false), (TUVA_BLOM, 300., 812., 88., false)]],
        Anka => [&[(GRAS_BLOM, -560., 742., 170., true), (VASS, 330., 700., 270., false), (DAMM, 0., 834., 240., false), (NACKROS, -240., 790., 74., true)], &[]],
        Hund => [&[], &[(BUSKE_REN, 110., 802., 250., true), (BUSKE_REN, 335., 804., 312., false), (BUSKE_REN, 580., 805., 236., true), (GRAS, 40., 807., 170., true), (GRAS_BLOM, 240., 808., 180., false), (GRAS, 470., 808., 200., false)]],
        Get => [&[(TRAD, -140., 792., 690., false), (STANGSEL_KORT, 780., 790., 236., false), (STANGSEL_KORT, 1233., 790., 236., false), (STANGSEL_KORT, 1686., 790., 236., false)], &[(BUSKE_REN, 210., 802., 236., true), (BUSKE_REN, 475., 804., 318., false), (BUSKE, 730., 805., 250., true), (GRAS, 150., 807., 170., true), (GRAS_BLOM, 350., 808., 190., false), (GRAS, 580., 808., 210., false)]],
    }
}

impl StoppFilm {
    pub fn hg_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> { vagen(djur).iter().map(|v| (v.0 .0, v.0 .1, self.lag_x + v.1, v.2, v.3)).collect() }
    /// riggens punkt med huvudets vridning v (grader), i riggens px
    fn hg_med_huvud(&self, p: [f64; 2], v: f64) -> [f64; 2] { let v = v.to_radians(); let h = [self.rv(&["delar", "huvud", "vridpunkt", "0"]), self.rv(&["delar", "huvud", "vridpunkt", "1"])];
        let d = [p[0] - h[0], p[1] - h[1]]; [h[0] + d[0] * v.cos() - d[1] * v.sin(), h[1] + d[0] * v.sin() + d[1] * v.cos()] }
    /// äpplets mitt i munnen, i riggens px med huvudets och kroppens läge
    fn hg_hall(&self, p: &Pose) -> [f64; 2] { let m = self.hg_mun(); let n = self.hg_med_huvud([m[0] + HALL[0], m[1] + HALL[1]], p.huvud); let ([dx, dy, v], d) = (p.kropp, [n[0] - 540., n[1] - 860.]); let v = v.to_radians();
        [540. + dx + d[0] * v.cos() - d[1] * v.sin(), 860. + dy + d[0] * v.sin() + d[1] * v.cos()] }
    /// munnen i riggen: där pinnen och äpplet sitter
    fn hg_mun(&self) -> [f64; 2] { [self.rv(&["grepp", "0"]), self.rv(&["grepp", "1"])] }

    /// var riggens fot är (x i lagret, y i fönstret), skalan och posen
    fn hg_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let kliv = self.stopp.kliv;
        let u = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]));
        let nick = bump(t, tt.nick, 0.8); let pop = bump(t, tt.pop + 0.1, 0.6);
        let mut p = Pose { ora: 3.5 * (2.1 * t).sin() + 9. * bump(t, tt.pop, 0.5), svans: 6. * (TAU * t / 2.4).sin(), huvud: 1.2 * (TAU * t / 2.8).sin() + 3.5 * pop - 8. * nick, ..Default::default() };
        let (bl, bv) = ben(djur);
        // benen följer sträckan (fönstrets px vid skalan s), så att foten i marken inte glider
        let ga = |p: &mut Pose, vag: f64, s: f64, k: f64| for (i, f) in [0., 0.5, 0.5, 0.].iter().enumerate() { let (v, l) = steg(vag / (4. * bl * s * bv.to_radians().sin()) + 0.25 + f); p.ben[i] = (p.ben[i].0 + bv * v * k, p.ben[i].1.max(0.07 * bl * l * k)); };
        let gar = fonster(t, tt.kliv[0], tt.kliv[1], 0.3); let mut x = self.lag_x + kliv * (1. - u);
        if kliv > 0. { ga(&mut p, kliv * u, rs, gar); p.kropp[1] = -4. * (TAU * kliv * u / (2. * bl * rs * bv.to_radians().sin())).cos().abs() * gar; }
        match djur {
            Hast => {
                // tuggar bakom busken, lyfter huvudet när den går
                let tugg = 1. - mjuk((t - tt.kliv[0]) / 0.9); p.huvud += tugg * (26. + 2.4 * (TAU * 1.3 * t).sin()); p.kropp[1] += 215. * tugg; p.kak = 3.5 * tugg * (TAU * 1.3 * t).sin().max(0.);
                // frustar: huvudet ner, skakar snabbt i sidled, manen och öronen efter
                let h = tt.handl; let ner = fonster(t, h, h + 2.1, 0.45); let sk = fonster(t, h + 0.4, h + 1.95, 0.25); let f = TAU * 2.6 * (t - h);
                p.huvud += -17. * ner + 8. * f.sin() * sk; p.man = 7. * (f - 1.1).sin() * sk + 0.9 * vind(t, 1.); p.kropp[2] = -1.2 * f.sin() * sk; p.kak = p.kak.max(5. * sk); p.svans += 10. * bump(t, h + 1.2, 1.2);
                ([x, MARK], rs, p)
            }
            Anka => {
                p.vatten = true; let f = tt.fakta;
                let d = (1. - mjuk((t - tt.kliv[0]) / 1.05)).max(fonster(t, f[0] + 0.15, f[1] - 0.95, 0.85)); p.dyk = d;
                // skakar av sig vattnet, sedan vickar stjärten
                let h = tt.handl; let g = TAU * 3.0 * (t - h); let sk = fonster(t, h, h + 0.75, 0.2);
                let v = fonster(t, h + 0.6, tt.m_handl + self.stopp.repliker[2].1 + 0.4, 0.25) + fonster(t, tt.k3 + 0.1, tt.nick + 1.3, 0.25);
                p.svans = 3. * (TAU * t / 2.4).sin() + 17. * (TAU * 2.1 * t).sin() * v + 11. * d * (TAU * 1.4 * t).sin() * fonster((t + 0.4).rem_euclid(2.1), 0.2, 1.3, 0.25);
                p.kropp[2] = 3. * g.sin() * sk + 2.6 * (TAU * 2.1 * t + 0.6).sin() * v; p.huvud += -5. * (g - 0.8).sin() * sk; p.vinge = 6. * (g - 0.5).sin() * sk; p.huvud = p.huvud * (1. - d) - 58. * d;
                ([x, VATTEN + (self.stopp.fot[1] - ANK_LINJE) * rs + 3. * (TAU * t / 3.2).sin()], rs, p)
            }
            Hund => {
                p.pinne = true; let f = tt.fakta;
                let gomd = 1. - mjuk((t - tt.kliv[0]) / 0.8); p.huvud += -50. * gomd; p.ben[0].0 -= 20. * gomd; p.ben[1].0 -= 20. * gomd; p.svans += 6. * gomd; p.kropp = [0., p.kropp[1] + 78. * gomd, -45. * gomd];          // rumpan i vädret och nosen i gräset: bara svansen sticker upp
                p.ligg = mjuk((t - f[0] - 0.05) / 1.1); p.kropp[2] += -5. * bump(t, f[0], 0.9); p.huvud += 2. * p.ligg;
                // viftar: gömd, lite när den går och står, mest i handlingen, och till hej då
                let v = 0.8 * gomd + 0.45 * (1. - gomd) + 0.55 * mjuk((t - tt.handl) / 0.4) * (1. - gomd) - 0.45 * fonster(t, tt.k3 + 0.6, tt.nick - 0.1, 0.2);
                p.svans += 17. * v * (TAU * 2.3 * t).sin(); p.kropp[0] = 1.6 * v * (TAU * 2.3 * t + 0.5).sin() * (1. - gar) * (1. - p.ligg);
                ([x, MARK], rs, p)
            }
            Get => {
                let e = extra(djur, tt); let r1 = H_RUTA / self.stopp.rigg_h; let mel = |a: f64, b: f64, u: f64| a + (b - a) * u;
                let gomd = 1. - mjuk((t - tt.kliv[0]) / 0.9); p.kropp[1] += (254. + 12. * (TAU * 0.8 * t).sin()) * gomd;       // hukar bakom gräset, hornen guppar
                let fram = mjuk((t - tt.handl) / TILL_BUSSEN); let back = mjuk((t - e[0] - 0.35) / 1.25); let r = mel(mel(rs, r1, fram), rs, back);
                // vid bussen: huvudet ner mot ramen, små bett
                let tugg = fonster(t, tt.handl + TILL_BUSSEN, e[0], 0.15); let vid = mjuk((t - tt.handl - 1.1) / (TILL_BUSSEN - 1.1)) * (1. - mjuk((t - e[0]) / 0.55));
                // små bett: gapar, lyfter lite, och biter ihop om ramens utkant
                let b = 0.5 - 0.5 * (TAU * 1.45 * (t - tt.handl - TILL_BUSSEN)).cos(); let v0 = -42.; p.huvud = p.huvud * (1. - vid) + vid * v0 + 7. * tugg * b; p.kak = 8.5 * tugg * b + kaken(t, &e);
                let n = self.hg_med_huvud(self.hg_mun(), v0); let noll = Prov::i_bild([0., 0.]); let ett = Prov::i_bild([1., 0.])[0] - noll[0];
                let k = [(KONTAKT[0] - noll[0]) / ett + self.s(tt.k3) + (self.stopp.fot[0] - n[0]) * r1, (KONTAKT[1] - noll[1]) / ett + (self.stopp.fot[1] - n[1]) * r1];
                let y = mel(mel(MARK, k[1], fram), MARK, back); x = mel(mel(x, k[0], fram), self.lag_x + 60., back);
                // tittar upp när äpplet lossnar, följer det ner, går dit och tar det
                p.huvud += 9. * fonster(t, e[1] - 0.35, e[1] + 0.25, 0.3) - 6. * fonster(t, e[2] - 0.1, e[4] + 0.3, 0.3);
                let g = mjuk((t - e[4]) / 1.0);
                let m = self.hg_hall(&NER_TILL_APPLET); let vid_applet = self.lag_x + APPLET[0] + (self.stopp.fot[0] - m[0]) * rs; x = mel(x, vid_applet, g);
                // så djupt att äpplet ligger precis där munnen tar det
                let mut mal = NER_TILL_APPLET; mal.kropp[1] += self.stopp.fot[1] - (20. + 0.5 * APPLET[2]) / rs - m[1];
                if t >= e[5] { let c = kras(t, &e); p.applet = Some([30. * (c[0] + c[1] + c[2]), 1. - 0.2 * c[0] - 0.2 * c[1] - 0.6 * c[2], 16. - mal.huvud - mal.kropp[2]]).filter(|a| a[1] > 0.02); }
                let n = fonster(t, e[4] + 0.7, e[5] + 0.3, 0.6);          // frambenen isär, hela framkroppen ner till äpplet
                p.huvud += (mal.huvud - p.huvud) * n + 7. * fonster(t, e[5] + 0.45, e[7] - 0.3, 0.5) - 3. * tuggar(t, &e); for i in 0..3 { p.kropp[i] += (mal.kropp[i] - p.kropp[i]) * n; }
                p.ben[0].0 += 11. * n; p.ben[1].0 += 13. * n;
                ga(&mut p, 560. * fram, 0.5 * (rs + r1), bump4(fram)); ga(&mut p, -330. * back, rs, bump4(back)); ga(&mut p, (self.lag_x + 60. - vid_applet) * g, rs, bump4(g));
                p.svans += 9. * (TAU * 2.2 * t).sin() * fonster(t, e[5], e[7], 0.3);
                ([x, y], r, p)
            }
        }
    }
    /// riggens punkt i bildens px (helbild)
    pub(crate) fn hg_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] { let (q, r, _) = self.hg_lage(djur, t); Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * r, q[1] + (p[1] - self.stopp.fot[1]) * r]) }
    pub(crate) fn hg_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let tt = &self.t;
        if djur == Anka && (tt.fakta[0] - 0.2..tt.fakta[1] + 0.2).contains(&t) { let c = self.hg_px(djur, tt.fakta[0], [500., 640.]); return (c, 1.9); }
        if djur == Hund && (tt.m_handl + 0.9..tt.k2).contains(&t) { return (self.hg_px(djur, tt.handl, [460., 650.]), 1.9); }      // hela hunden, svansen fri
        if djur == Hast && (tt.handl - 0.1..tt.k2).contains(&t) { let c = self.hg_px(djur, tt.handl, [330., 520.]); return ([c[0], c[1]], 1.75); }          // frustar
        if djur == Get && (tt.handl + TILL_BUSSEN - 0.1..tt.handl + TILL_BUSSEN + BETT).contains(&t) { return ([1275., 796.], 1.9); }          // smakar på ramen
        if djur == Get { let e = extra(djur, tt); if (e[5] - 0.45..e[7] - 0.1).contains(&t) { let c = self.hg_px(djur, e[5] + 1.6, [215., 600.]); return ([c[0], c[1].min(790.)], 1.9); } }          // tar äpplet och äter det
        if t < tt.k1 || t >= tt.k3 { return ([960., 540.], 1.); }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let (del, z) = if djur == Anka { let c = self.hg_px(djur, tt.k1, TIPP.0); ([c[0], c[1] - 60.], 2.) } else { (self.stopp.del, ZOOM) };          // delen som sticker fram ligger nära bildens mitt
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], z.powf(1. - u));
        }
        // närbilden på nallen slutar före djurets nos
        let v = if djur == Get { let (q, r, p) = self.hg_lage(djur, tt.k2); let n = self.hg_med_huvud([self.stopp.nos_x, self.hg_mun()[1]], p.huvud); Prov::i_bild([q[0] - self.s(tt.k2) + (n[0] - self.stopp.fot[0]) * r, 0.])[0] } else { self.hg_px(djur, tt.k2, [self.stopp.nos_x, 700.])[0] } - 30.;
        ([v / 2., 560.], 1920. / v)
    }

    /// dockan: underst hela djurets vita kant (delarna med kant, i vitt), ovanpå delarna utan kant (-utan) i ordning, så att den vita kanten bara går runt djuret
    /// och kritlinjen ensam skiljer benen från kroppen (Sanna 26/12). En mjuk skugga på delarna under, gul kritkontur på ordet
    fn hg_docka<'a>(&self, l: &Lage, p: &Pose, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vr = |d: &str, v: f64| format!("rotate({v:.2} {} {})", self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"]));
        let ner = self.rv(&["ligger", "0"]) * p.ligg; let [dx, dy, kr] = p.kropp;
        let kropp = format!("translate({dx:.2} {:.2}) rotate({kr:.2} 540 860)", dy + ner);
        let tr = |d: &str| -> String {
            if d.starts_with("ben-") { let i = d.bytes().last().map_or(0, |b| b.wrapping_sub(b'1') as usize); let (v, l) = p.ben[i]; return format!("translate({dx:.2} {:.2}) {}", ner - l, vr(d, v + self.rv(&["ligger", &(i + 1).to_string()]) * p.ligg)); }
            let h = format!("{kropp} {}", vr("huvud", p.huvud));
            match d { "body" => kropp.clone(), "svans" => format!("{kropp} {}", vr(d, -p.svans)), "man" => format!("{kropp} {}", manen(self.hg_med_huvud(MAN[0], 0.45 * p.huvud), p.man)), "vinge" => format!("{kropp} {}", vr(d, p.vinge)),
                "huvud" => h, _ => format!("{h} {}", vr(d, p.ora)) }
        };
        let namn = self.stopp.djur.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| !(p.vatten && (d.starts_with("ben") || p.dyk > 0.765 && *d == "huvud")))          // huvudet under ytan ritas inte: annars ligger dess vita kant kvar som ett streck på vattnet
            .map(|d| (d, tr(d))).collect();
        let rita = |d: &str, tr: &str, filter: &str, q: &str| ctx.get_image(&format!("hagen-{}-{d}{q}.png", self.stopp.djur)).map(|im| { let r = |i: usize| RUTOR.with(|r| r[namn][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) });
        let bild = |d: &str, tr: &str, filter: &str| rita(d, tr, filter, "-utan");
        let alla = |n: usize, q: &str| lager[..n].iter().filter_map(|(d, tr)| rita(d, tr, "", q)).collect::<Vec<_>>();
        // munnen öppen: allt under munlinjen och framför mungipan sjunker mjukt framåt (skevning, noll vid mungipan), så att hakan och skägget hänger ihop.
        // Mellan läpparna är det mörkt, och det som sitter i munnen (`mat`) syns där och framför mulen. k: hur mycket käken sjunker per px framåt
        let kak = Some([126., 543.]).filter(|_| self.stopp.djur == "get" && p.kak > 0.3).map(|c: [f64; 2]| (c, (1.6 * p.kak).to_radians().tan()));
        let gap = |tr: &str, q: &str, mat: Svgr<'a>| -> Svgr<'a> { let Some(([cx, cy], k)) = kak else { return Svgr::empty() }; let x0 = cx; let kid = format!("{id}kak{}", q.len());
            let fram = self.stopp.nos_x + 13.; let ned = k * (x0 - fram);
            let inne = if q.is_empty() { Svgr::empty() } else { fframes::svgr!(<path d={format!("M{cx:.1} {:.1} L{fram:.1} {:.1} L{:.1} {:.1} L{cx:.1} {:.1} Z", cy - 6., cy - 12., fram + 5., cy + ned + 16., cy + 6.)} fill="#7A3B33" />) };
            // läpparna: nästan stängd mun är leendets linje, och ju mer den öppnas desto längre fram når de
            let o = mjuk(p.kak / 6.); let a = cx - 55. + (fram + 55. - cx) * o; let (m, le) = (0.5 * (cx + a), 16. * (1. - o)); let sj = |x: f64| k * (x0 - x) + 3. * o;
            let lappar = if q.is_empty() { Svgr::empty() } else { fframes::svgr!(<path d={format!("M{a:.1} {:.1} Q{m:.1} {:.1} {cx:.1} {cy:.1} Q{m:.1} {:.1} {:.1} {:.1}", cy + 3., cy + 3. + le, cy + 3. + le + sj(m), a + 3. * o, cy + 3. + sj(a))} fill="none" stroke="#4A2A22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />) };
            fframes::svgr!(<g transform={tr.to_string()}><clipPath id={format!("{kid}ovan")}><path d={format!("M-300 -300 H1400 V1400 H-300 Z M-300 {:.1} L{cx} {cy} V1400 H-300 Z", cy + 4.)} clip-rule="evenodd" /></clipPath><clipPath id={format!("{kid}under")}><path d={format!("M-300 {:.1} L{cx} {cy} L{} {:.1} V1400 H-300 Z", cy + 4., x0 + 4., cy - 1.)} /></clipPath>
                {inne}{mat}<g transform={format!("matrix(1 {:.4} 0 1 0 {:.3})", -k, k * x0)}><g clip-path={format!("url(#{kid}under)")}>{rita("huvud", "", "", q)}</g></g><g clip-path={format!("url(#{kid}ovan)")}>{rita("huvud", "", "", q)}</g>{lappar}</g>) };
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len(), ""), l.gul[0], l.gul[1], [512., 600.], [-60., -20., 1144., 1064.]), fframes::svgr!(<g filter="url(#vitt)">{lager.iter().filter_map(|(d, tr)| if *d == "huvud" && kak.is_some() { Some(gap(tr, "", Svgr::empty())) } else { rita(d, tr, "", "") }).collect::<Vec<_>>()}</g>)];
        for (i, (d, tr)) in lager.iter().enumerate() {
            // äpplet sitter mellan läpparna: bakom hela huvudet, så att bara det som sticker ut och det i gapet syns
            let mat: Svgr<'a> = if let (Some([inne, k, v]), "huvud") = (p.applet, *d) { let m = self.hg_mun(); let h = APPLET[2] / self.rs(); let w = h * APPLE.1;
                ctx.get_image(APPLE.0).map(|im| fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({v:.1}) scale({k:.3})", m[0] + HALL[0] + inne, m[1] + HALL[1] - 0.25 * inne)}><clipPath id={format!("{id}apple")}><ellipse cx="0" cy={0.165 * h} rx={0.52 * w} ry={0.345 * h} /></clipPath><image clip-path={format!("url(#{id}apple)")} href={im.href()} x={-w / 2.} y={-h / 2.} width={w} height={h} /></g>)).into() } else { Svgr::empty() };
            if i > 0 { let mid = format!("{id}{i}");
                ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-80" y="-80" width="1184" height="1184"><g filter="url(#vitt)">{alla(i, "-utan")}</g></mask>
                    <g mask={format!("url(#{mid})")}>{bild(d, tr, "url(#lskugga)")}</g></g>)); }
            if *d == "huvud" && kak.is_some() { ut.push(gap(tr, "-utan", mat));
            } else { if *d == "huvud" { ut.push(fframes::svgr!(<g transform={tr.clone()}>{mat}</g>)); } ut.extend(bild(d, tr, "")); }
            if *d == "huvud" { ut.push(match kak { None => self.ansikte(l, tr.clone()),
                    // leendet göms när munnen är öppen
                    Some(([cx, cy], _)) => fframes::svgr!(<g transform={tr.clone()}><clipPath id={format!("{id}utanmun")}><path d={format!("M-300 -300 H1400 V1400 H-300 Z M-300 {:.1} H{:.1} V1400 H-300 Z", cy - 18., cx + 14.)} clip-rule="evenodd" /></clipPath><g clip-path={format!("url(#{id}utanmun)")}>{self.ansikte(l, String::new())}</g></g>) });
                // pinnen ligger i munnen: överkäken ritas en gång till ovanpå
                if p.pinne { let g = self.hg_mun(); let (w, h) = (330., 330. / PINNE.1); let kid = format!("{id}kak");
                    ut.push(fframes::svgr!(<g><g transform={tr.clone()}><clipPath id={kid.clone()}><path d={format!("M-200 -200 L1300 -200 L1300 {:.1} L{:.1} {:.1} L-200 {:.1} Z", g[1] + 4., g[0], g[1] + 4., g[1] - 14.)} /></clipPath>
                        {ctx.get_image(PINNE.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("rotate(-7 {} {})", g[0], g[1])} x={g[0] - 0.74 * w} y={g[1] - 0.8 * h + 8.} width={w} height={h} />))}</g>
                        <g clip-path={format!("url(#{kid})")} transform={tr.clone()}>{bild("huvud", "", "")}</g></g>)); ut.push(self.ansikte(l, tr.clone())); } }
        }
        if p.dyk > 0. { fframes::svgr!(<g transform={format!("translate(0 {:.1}) rotate({:.2} {} {})", 45. * p.dyk, TIPP.1 * p.dyk, TIPP.0[0], TIPP.0[1])}>{ut}</g>) } else { fframes::svgr!(<g>{ut}</g>) }
    }
    /// djuret för sig, i slutet och i fikan (`Stopp::djur` = "<djur>liten"). Riggens px, fotpunkten i `Stopp::fot`
    pub fn hg_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        self.hg_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &format!("fri-{}", self.stopp.djur), ctx)
    }

    pub(crate) fn hg_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-4600. ..5000.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let ut = 2. * bump(t, tt.kliv[0] + 0.15, 1.8) * f64::from(djur != Anka);                 // gräset och busken rör sig när djuret går ut
        let rita = |l: &[Plats]| l.iter().map(|&(b, x, y, h, v)| stall(t, b, [x0 + x, y, h], v, if liv(b).0 > 0. && b.0 != TRAD.0 { ut } else { 0. }, ctx)).collect::<Vec<_>>();
        let [bak, fram] = platser(djur).map(rita);
        // gömstället står framför djuret, och viks ner när djuret går igenom det; samma buskar står kvar bakom
        let ute = mjuk((t - tt.kliv[0] - 0.62 * (tt.kliv[1] - tt.kliv[0])) / 0.6); let over = if djur != Anka && ute < 1. { fframes::svgr!(<g transform={format!("translate(0 804) scale(1 {:.4}) translate(0 -804)", 1. - ute)} opacity={(4. * (1. - ute)).min(1.)}>{rita(platser(djur)[1])}</g>) } else { Svgr::empty() };
        let (q, r, p) = self.hg_lage(djur, t); let x = q[0] - s;
        let mut l = self.lage(t); l.gul[1] = 17. / r; if t > tt.fakta[0] - 0.2 || t > tt.handl { l.gul[0] = -1.; }
        let e = extra(djur, tt); if djur == Hast { l.mun = l.mun.max(p.kak); } else if p.kak > 1. { l.mun = 0.; }          // hästen öppnar leendet lite när den tuggar och frustar
        let id = format!("hg-{}", self.stopp.djur);
        let docka = if (-900. ..2500.).contains(&x) { fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({:.4} {:.4}) translate({} {})", q[1], r * l.skala, r * l.skala * (1. + 0.7 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.hg_docka(&l, &p, &id, ctx)}</g>) } else { Svgr::empty() };
        // medan djuret är gömt är det sänkt bakom busken: inget sticker ut under marken
        let docka = if djur != Anka && t < tt.kliv[0] + 0.9 { fframes::svgr!(<g><clipPath id={format!("{id}mark")}><rect x="-2000" y="-2000" width="6000" height={2000. + MARK + 2.} /></clipPath><g clip-path={format!("url(#{id}mark)")}>{docka}</g></g>) } else { docka };
        let mark = skugga(x + 10., q[1], r * self.rv(&["skugga"]));
        let scen = match djur {
            Hast => {
                // frustar: två mjuka andetag ur näsborren, tre runda halvgenomskinliga puffar i varje som växer och tonar bort
                let m = self.hg_mun(); let n = self.hg_med_huvud([m[0] - 22., m[1] - 30.], p.huvud); let (nx, ny) = (x + (n[0] - self.stopp.fot[0]) * r, q[1] + (n[1] - self.stopp.fot[1]) * r); let gid = format!("{id}andas");
                let puff: Vec<Svgr<'a>> = [0.5, 0.58, 0.66, 1.2, 1.28, 1.36].iter().enumerate().filter_map(|(i, &a)| { let u = (t - tt.handl - a) / 0.6; if !(0. ..1.).contains(&u) { return None; } let i = (i % 3) as f64; let q = 1. - (1. - u) * (1. - u);
                    Some(fframes::svgr!(<circle cx={nx - (76. + 26. * i) * q} cy={ny + (40. - 27. * i) * q} r={12. + (46. - 7. * i) * q} fill={format!("url(#{gid})")} opacity={mjuk(u / 0.12) * (1. - u * u)} />)) }).collect();
                let puff = fframes::svgr!(<g><defs><radialGradient id={gid.clone()}><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9" /><stop offset="0.55" stop-color="#FFFFFF" stop-opacity="0.72" /><stop offset="1" stop-color="#FFFFFF" stop-opacity="0" /></radialGradient></defs>{puff}</g>);
                fframes::svgr!(<g>{bak}{fram}{mark}{docka}{puff}{over}</g>)
            }
            Anka => {
                let ett = 300. * r / 0.4; let linje: String = (0..=44).map(|i| { let xx = x - 440. + 20. * i as f64; format!("{}{xx:.1} {:.1}", if i == 0 { "M" } else { " L" }, VATTEN + 1.8 * (xx / 46. + 1.6 * t).sin() + (xx / 21. - 1.1 * t).sin()) }).collect();
                let ringar: Vec<Svgr<'a>> = (0..3).map(|k| { let u = (t / 3.4 + k as f64 / 3.).fract(); let rx = (0.62 - 0.22 * p.dyk) * ett * (0.8 + 0.45 * u); fframes::svgr!(<ellipse cx={x} cy={VATTEN + 5.} rx={rx} ry={0.075 * rx} fill="none" stroke="#E6F7FB" stroke-width="3.5" opacity={0.75 * (PI * u).sin()} />) }).collect();
                // stänk när huvudet bryter ytan, och droppar när den skakar på sig: alltid bakom ankan, aldrig på kroppen
                let stank: Vec<Svgr<'a>> = [(tt.kliv[0] + 0.3, 280., 120.), (tt.fakta[0] + 0.68, 215., 80.), (tt.fakta[1] - 0.72, 280., 120.)].iter().flat_map(|&b| STANK.iter().map(move |&d| (b, d))).filter_map(|((a, v, h), [sida, ut, bort, hojd, rad, vanta])| { let u = (t - a - vanta) / 0.42; if !(0. ..1.).contains(&u) { return None; }
                    Some(droppe(x + sida * (if sida < 0. { v } else { h } + ut + bort * u), VATTEN - hojd * 4. * u * (1. - u), rad, 1.2, 0.95)) }).collect();
                let skak: Vec<Svgr<'a>> = (0..14).filter_map(|i| { let i = i as f64; let u = (t - tt.handl - 0.08 - 0.045 * i) / 0.55; if !(0. ..1.).contains(&u) { return None; } let sida = if i % 2. == 0. { -1. } else { 1. };
                    Some(droppe(x + sida * (120. + 40. * sl(i + 3.) + (90. + 60. * sl(i + 5.)) * u), VATTEN - 50. - 110. * sl(i) - 60. * u + 190. * u * u, 5. + 3. * sl(i + 8.), 1.2, 0.9)) }).collect();
                fframes::svgr!(<g>{bak}{ringar}<clipPath id={format!("{id}yta")}><path d={format!("{linje} L{:.1} -900 L{:.1} -900 Z", x + 440., x - 440.)} /></clipPath><g clip-path={format!("url(#{id}yta)")}>{stank}{skak}{docka}</g>{fram}</g>)
            }
            Hund => fframes::svgr!(<g>{bak}{fram}{mark}{docka}{over}</g>),
            Get => {
                let applet = self.hg_applet(t, &e, x0, ctx);
                // smulor vid varje kras: ut ur munnen, ner i gräset
                let smulor: Vec<Svgr<'a>> = (0..15).filter_map(|i| { let (j, f) = ((i / 5) as f64, i as f64); let a = e[5] + KRAS[0] + KRAS[1] * j; let u = t - a - 0.02 * sl(f); if !(0. ..0.6).contains(&u) { return None; }
                    let m = self.hg_mun(); let [mx, my] = { let (q, r, pa) = self.hg_lage(djur, a); let n = self.hg_med_huvud([m[0] - 14., m[1] + 22.], pa.huvud); [q[0] - s + (n[0] - self.stopp.fot[0]) * r, q[1] + (n[1] - self.stopp.fot[1]) * r] };
                    Some(fframes::svgr!(<circle cx={mx + (110. * sl(f + 3.) - 85.) * u} cy={(my - 70. * (0.4 + sl(f + 7.)) * u + 620. * u * u).min(MARK)} r={2. + 2.2 * sl(f + 11.)} fill={if i % 3 == 0 { "#D8433A" } else { "#FBEFC4" }} opacity={1. - mjuk((u - 0.4) / 0.2)} />)) }).collect();
                fframes::svgr!(<g>{bak}{fram}{mark}{applet}{docka}{smulor}{over}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
    /// äpplet: hänger i kronan, faller, studsar en gång och ligger. När geten tagit det ritas det i munnen (`hg_docka`)
    fn hg_applet<'a>(&self, t: f64, e: &[f64; 8], x0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if t >= e[5] { return Svgr::empty(); }
        let [dx, uppe, h] = APPLET; let nere = MARK - 20.;          // strax bakom grästuvan närmast bussen
        let (ax, mut ay, mut v) = (x0 + dx, uppe, 2. * vind(t, 1.));
        if t >= e[1] { let u = t - e[1]; v = 0.;
            if u < LANDAR { ay = uppe + (nere - uppe) * (u / LANDAR).powi(2); } else { let w = (u - LANDAR) / 0.34; let w2 = (w - 1.) / 0.55; let b = if w < 1. { 44. * 4. * w * (1. - w) } else if w2 < 1. { 10. * 4. * w2 * (1. - w2) } else { 0. }; ay = nere - b; v = 16. * mjuk((u - LANDAR) / 0.8); } }
        let sk = if t >= e[1] { skugga(ax, nere - 3., 0.55 * h * (1. - ((nere - ay) / 440.).min(0.8))) } else { Svgr::empty() };
        let (w, hh) = (h * APPLE.1, h);
        fframes::svgr!(<g>{sk}{ctx.get_image(if t < e[1] { APPLE_UTAN.0 } else { APPLE.0 }).map(|im| fframes::svgr!(<image transform={format!("translate({ax:.1} {ay:.1}) rotate({v:.2} 0 {:.1})", -hh / 2.)} href={im.href()} x={-w / 2.} y={-hh} width={w} height={hh} />))}</g>)
    }
}
/// de tre krasen, 0–1 var
fn kras(t: f64, e: &[f64; 8]) -> [f64; 3] { [0., 1., 2.].map(|i| mjuk((t - e[5] - KRAS[0] - KRAS[1] * i + 0.05) / 0.14)) }
/// tuggar äpplet (−1…1), mjukt in och ut
fn tuggar(t: f64, e: &[f64; 8]) -> f64 { if !e[5].is_finite() { return 0.; } fonster(t, e[5] + KRAS[0] - 0.3, e[7] - 0.6, 0.2) * (TAU * (t - e[5] - KRAS[0]) / KRAS[1]).cos() }
/// underkäken: gapar över äpplet, håller det, öppnar och krasar tre gånger, tuggar med nästan stängd mun
fn kaken(t: f64, e: &[f64; 8]) -> f64 {
    if !e[5].is_finite() { return 0.; } let (a, sist) = (e[5] + KRAS[0], e[5] + KRAS[0] + 2. * KRAS[1]);
    let oppen = 0.5 - 0.5 * (TAU * (t - a) / KRAS[1]).cos(); let bit = mjuk((t - a + 0.4) / 0.2); let tugg = mjuk((t - sist) / 0.1);
    14. * fonster(t, e[5] - 0.4, e[5] - 0.05, 0.25) + fonster(t, e[5] - 0.05, e[7] - 0.6, 0.2) * (8. * (1. - bit) + bit * ((3. + 8. * oppen) * (1. - tugg) + (0.8 + 4.5 * oppen) * tugg))
}
/// 0 i ändarna, 1 mitt i en rörelse 0–1
fn bump4(u: f64) -> f64 { (5. * u * (1. - u)).min(1.) }

thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("hag-rutor.json")).expect("hag-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn skarven_inte_i_mitten() {
        for f in crate::hage::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0}", f.stopp.djur); assert!((x - 820.).abs() > 250.); }
    }
    #[test]
    fn tiderna_gar_framat() {
        for (d, s) in [(Hast, HASTEN), (Anka, ANKAN), (Hund, HUNDEN), (Get, GETEN)] {
            let t = tider(d, &s);
            let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1]), "{} {rad:?}", s.djur);
            assert!(t.pop - t.kliv[1] >= 0.09 && t.namn - t.kliv[1] >= 0.4, "{}", s.djur);
        }
    }
}
