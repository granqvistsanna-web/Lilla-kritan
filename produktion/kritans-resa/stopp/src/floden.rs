//! 110 Bussen till floden: de fyra stoppen (strutsen, noshörningen, krokodilen, flodhästen). Rörelserna är riggtestens (assets/rekvisita/<djur>/),
//! delarna ritas hela med sin vita kant som där. Vattnet är floden i bakgrundsbilden: den som badar klipps vid en vågig vattenlinje.
//! Alla mått i fönstrets px, från djurets slutplats (`lag_x`). Grader som i SVG: + = medurs, foten framåt (åt vänster), nosen upp.
use crate::{blink, bump, fonster, gulkrita, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider, MARK};
use crate::flod_rader::*;
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Struts, Noshorning, Krokodil, Flodhast }
use Djur::*;

pub const FLODEN: Land = Land { bakgrund: "floden-himmel.jpg", nara: Some(("flod-vassliten.png", 170. / 288.)),
    saker: &[("flod-sten.png", 500. / 150., 0.001, 0.)], liv: Some((liv_bak, liv_sak)) };   // mellanlagrets saker görs osynligt små, stoppen ställer ut sina egna (som djungeln)

// ---- livet i landskapet (Sanna 24/12: "make them look more integrated and stunning, maybe small animation to water trees in wind clouds"), samma i fönstret, vägen in och slutet ----
/// vinden (grader): en lugn våg och en liten by, olika fas på varje sak
pub fn vind(t: f64, fas: f64) -> f64 { (TAU * t / 4.6 + fas).sin() + 0.35 * (TAU * t / 1.7 + 2.3 * fas).sin() }
/// markskuggans halva bredd, delar av djurets höjd: strutsen, noshörningen, krokodilen
pub const SKUGGA: [f64; 3] = [0.3, 0.72, 1.4];
/// mjuk skugga på marken under foten (x, y), kvällssolen står lågt till vänster. Övertoningen ritas av `liv_bak`
pub fn skugga<'a>(x: f64, y: f64, rx: f64) -> Svgr<'a> { fframes::svgr!(<ellipse cx={x + 0.12 * rx} cy={y} rx={rx} ry={(0.17 * rx).max(4.)} fill="url(#markskugga)" />) }
/// över bakgrundsbilden, i bildens px (1640 × 923), bx: hur långt bilden glidit. Himlen i floden-himmel.jpg är tom: molnen ligger i ett eget lager,
/// sex olika moln över två bildbredder (lager/moln.py; Sanna 24/12: "cloud pattern is mirrored on left and right side"), och driver sakta åt höger med vinden. Ljusa vågstreck tänds, glider en bit med strömmen och slocknar: glest, längre nära stranden
pub fn liv_bak<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let mx = (bx - 7. * t).rem_euclid(3280.);
    let moln: Vec<Svgr<'a>> = ctx.get_image("flod-moln.png").map(|im| (0..3).map(|i| fframes::svgr!(<image x={i as f64 * 3280. - mx} y="60" href={im.href()} width="3280" height="320" preserveAspectRatio="none" />)).collect()).unwrap_or_default();
    let vagor: Vec<Svgr<'a>> = (0..16).map(|j| { let j = j as f64; let (u, nara) = ((t / (5. + 2. * sl(j)) + sl(j * 3. + 1.)).fract(), sl(j * 7. + 2.));
        let (x, y, l) = ((j * 205. + 128. * sl(j * 5.) + 34. * u - bx).rem_euclid(3280.) - 170., 580. + 110. * nara + 1.3 * (TAU * t / 3.1 + j).sin(), 60. + 95. * nara);
        fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} {:.1} {:.1} 0 t{:.1} 0", l / 4., -2.5 - 2.5 * nara, l / 2., l / 2.)} fill="none" stroke="#E4EDCC" stroke-width={1.7 + 1.7 * nara} stroke-linecap="round" opacity={0.55 * (PI * u).sin().powi(2)} />) }).collect();
    fframes::svgr!(<g><radialGradient id="markskugga"><stop offset="0.3" stop-color="#8A5A28" stop-opacity="0.34" /><stop offset="1" stop-color="#8A5A28" stop-opacity="0" /></radialGradient>{moln}{vagor}</g>)
}
/// en saks grader i vinden och markskuggans halva bredd (delar av bildens bredd); ön, lerpölen och näckrosorna ligger platt.
/// Flodträdets och flodbuskens bilder har tom marginal (foten mitt i bilden, lager/klipp.py), därav de små talen
pub fn liv(fil: &str) -> (f64, f64) {
    match fil { "flod-trad.png" => (0.7, 0.2), "flod-buske.png" => (0.8, 0.3), "flod-papyrus.png" => (1.2, 0.25), "flod-vass.png" => (1.2, 0.3), "flod-vassliten.png" => (3., 0.4), "flod-sten.png" => (0., 0.5), _ => (0., 0.) }
}
/// en sak med mitten nertill på (x, botten): skugga på marken och vajar i vinden kring foten. Trädet har kvällsljuset målat i bilden (lager/klipp.py) och lutar, och spegelvänds därför inte
pub fn liv_sak<'a>(t: f64, (fil, bh): (&'static str, f64), [x, botten, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * bh; if !(-400. - w..2400. + w).contains(&x) { return Svgr::empty(); }
    let (v, sk) = liv(fil);
    let bild = ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {botten:.1}) skewX({:.3})", v * vind(t, 0.37 * h))} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />));
    fframes::svgr!(<g>{if sk > 0. { skugga(x, botten - 0.015 * h, sk * w) } else { Svgr::empty() }}{Svgr::from(bild)}</g>)
}

/// bakgrundens skarv: vid stoppen ligger den 290 px eller mer från fönstrets mitt (Sanna 24/12: "dont center it in the scene"); testet räknar
pub const BG_FAS: f64 = 522.;

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "", rigg_h: 900., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Floden(Struts), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
// replikernas längder: flod_rader.rs, skriven av avsnitt/110-bussen-till-floden/langder.py
/// står vänd åt höger, bussens håll, så att den kan springa bredvid (Sanna 29/12: "have struts run"): riggen spegelvänds i `fl_landskap` och `fl_px`
pub const STRUTSEN: Stopp = Stopp { djur: "struts", rigg: include_str!("../../../../assets/rekvisita/struts-tva/struts-rigg.json"), fot: [500., 960.], nos_x: 127., hojd: 640., x: 1240., del: [250., 170.],
    kliv: 500., repliker: [("", R05), ("", R06), ("", R07), ("", 0.), ("", R09), ("", R10)], ..GRUND };
pub const NOSHORNINGEN: Stopp = Stopp { djur: "noshorning", rigg: include_str!("../../../../assets/rekvisita/noshorning-fyra/noshorning-rigg.json"), rigg_h: 500., fot: [570., 962.], nos_x: 25., hojd: 390., x: 1130., del: [110., 680.],
    kliv: 640., handling: Handling::Floden(Noshorning), repliker: [("", R11), ("", R12), ("", R13), ("", R14), ("", R15), ("", R16)], ..GRUND };
/// repliker: 18 + 19 i ett, 20, 21, 23, 24, 25 (22 ligger mellan 21 och närbilden, se EXTRA)
pub const KROKODILEN: Stopp = Stopp { djur: "krokodil", rigg: include_str!("../../../../assets/rekvisita/krokodil-fyra/krokodil-rigg.json"), rigg_h: 379., fot: [540., 962.], nos_x: 25., hojd: 290., x: 1090., del: [330., 640.],
    kliv: 150., kliv_d: 1.2, forst: Some(("", R17)), handling: Handling::Floden(Krokodil), repliker: [("", OJ + 0.45 + R19), ("", R20), ("", R21), ("", R23), ("", R24), ("", R25)], ..GRUND };
/// repliker: 42, 43, 44, 46, 47, 48 (45 på bubblan, se EXTRA)
pub const FLODHASTEN: Stopp = Stopp { djur: "flodhast", rigg: include_str!("../../../../assets/rekvisita/flodhast-fyra/flodhast-rigg.json"), rigg_h: 500., fot: [510., 962.], nos_x: 25., hojd: 420., x: 1190., del: [350., 505.],
    kliv_d: 2.3, handling: Handling::Floden(Flodhast), repliker: [("", R42), ("", R43), ("", R44), ("", R46), ("", R47), ("", R48)], ..GRUND };

/// 18, 19, 22, 45, och fakta 06b och 12b
const OJ: f64 = R18;
const BLUNDAR: f64 = R22;
const FAKTA: [f64; 2] = [R06B, R12B];

/// vattenlinjen, och var fötterna är när krokodilen reser sig vid strandkanten
const VATTEN: f64 = 648.;
/// krokodilens och flodhästens vattenlinje i riggen: flyter/gömd, uppe
const KROK_LINJE: [f64; 2] = [682., 716.];
const FLOD_LINJE: [f64; 2] = [503., 815.];
/// krokodilen efter handl: reser sig, går, lägger sig (från, till)
const RESER: [f64; 2] = [0.1, 1.0];
const GAR: [f64; 2] = [0.9, 3.5];
const LIGGER: [f64; 2] = [3.5, 4.7];
/// benen står så djupt i vattnet när den rest sig, och är ur vattnet (på sanden) så här långt efter handl
const DJUP: f64 = 45.;
const UR: f64 = 1.8;
fn ur_vattnet(u: f64) -> f64 { mjuk((u - RESER[1]) / (UR - RESER[1])) }
fn krok_gar(u: f64) -> f64 { mjuk((u - GAR[0]) / (GAR[1] - GAR[0])) }
/// strutsens vass och noshörningens buske och träd (från slutplatsen)
const VASS: [(f64, f64, bool); 8] = [(-300., 545., true), (-392., 590., false), (-470., 560., true), (-556., 600., false), (-640., 555., true), (-724., 590., false), (-806., 540., true), (-890., 575., false)];
const BUSKE: [f64; 2] = [688., 470.];
const TRAD: [f64; 2] = [285., 720.];          // flodträdets stam lutar åt höger: foten står längre in under djuret, så att rumpan når stammen
/// så långt noshörningen backar till trädet
const BACK: f64 = 34.;

/// tiderna som inte är i `Tider`: krokodilen [ögat öppnas, blinkar, 22, blundar], flodhästen [bubblan börjar växa, 45, släpper, framme vid rutan, plopp]
pub(crate) fn extra(djur: Djur, t: &Tider, r2: f64) -> [f64; 5] {
    match djur {
        Krokodil => { let sov = t.m_handl + r2 + 0.3; [t.k1 + 0.4, t.k1 + 1.2, sov + 0.6, sov, 0.] }
        Flodhast => { let b = t.m_handl + r2 + 0.2; { let sl = (b + 1.8 + R45 - 1.1).max(b + 2.6); [b, b + 1.8, sl, sl + 2.4, sl + 3.9] } }
        _ => [0.; 5],
    }
}
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker;
    let fakta = match djur { Struts => FAKTA[0] + 0.3, Noshorning => FAKTA[1] + 0.3, _ => 0. };
    let mut t = Tider::ny(r, stopp.kliv_d, 0., false, matches!(djur, Struts | Noshorning), fakta);   // ingen närbild på nallen i de två (Sanna 29/12)
    // skjuter allt från och med ett fält
    fn skjut(t: &mut Tider, d: f64, n: usize) {
        let [a, b] = &mut t.kliv; let [g, h] = &mut t.gas;
        for v in [&mut t.vem, a, b, &mut t.pop, &mut t.namn, &mut t.handl, &mut t.m_handl, &mut t.k2, &mut t.harm, &mut t.m_harm, &mut t.k3, &mut t.nick, &mut t.hejda, &mut t.tut, g, h, &mut t.aker, &mut t.slut].into_iter().skip(n) { *v += d; }
    }
    match djur {
        Struts => {}
        // harm = nallens wow i helbilden, m_harm = 14 (Sanna 29/12: "add reaction like wow from nalle or a comment")
        Noshorning => { let d = t.m_handl + r[2].1 + 0.5 - t.harm; skjut(&mut t, d, 7); let d = t.harm + 1.25 - t.m_harm; skjut(&mut t, d, 9); let d = t.m_harm + r[3].1 + 0.6 - t.nick; skjut(&mut t, d, 11); let d = t.nick + 1.0 - t.hejda; skjut(&mut t, d, 12); t.k3 = t.k2; }
        Krokodil => {
            skjut(&mut t, 1.45, 0);   // ögat öppnas och blinkar, 0,6 s, sedan "Oj!"
            let d = t.handl + LIGGER[1] + 0.2 - t.m_handl; skjut(&mut t, d, 6);
            let d = extra(djur, &t, r[2].1)[2] + BLUNDAR + 0.6 - t.k2; skjut(&mut t, d, 7);
            skjut(&mut t, 0.5, 9);    // nallen gäspar klart före 23
            skjut(&mut t, 0.5, 12);   // öppnar ett öga och blinkar före "Hej då"
        }
        Flodhast => {
            let e = extra(djur, &t, r[2].1);
            let d = e[3] - 0.9 - t.k2; skjut(&mut t, d, 7);
            let d = e[4] - t.harm; skjut(&mut t, d, 8);   // harm = plopp, 1 s paus, sedan 46
        }
    }
    t
}

/// strutsen springer efter tutet: hur långt den kommit (px), farten 0–1 och benens fas. Först jämsides med bussen (300 px/s), sedan ifrån den ut till höger.
/// Stegljuden räknar med samma tal (ljud/bygg-flod.py)
fn spring(u: f64) -> (f64, f64) {
    let i = |v: f64, x: f64| { let w = x.clamp(0., 1.); v * (w.powi(3) - 0.5 * w.powi(4) + (x - 1.).max(0.)) };
    let vag = 315. * 1.3 * i(1., (u - 0.5) / 1.3) + 480. * 1.2 * i(1., (u - 3.2) / 1.2); (vag, mjuk((u - 0.5) / 0.5))
}
const SPRINGSTEG: f64 = 330.;

/// ett steg: fas 0–1 per cykel, första halvan i marken (foten glider bakåt lika fort som kroppen går), andra halvan i luften. Ger vinkeln −1…1 och lyftet 0–1
fn steg(fas: f64) -> (f64, f64) { let f = fas.rem_euclid(1.); if f < 0.5 { (1. - 4. * f, 0.) } else { let u = (f - 0.5) * 2.; (-1. + 2. * mjuk(u), (PI * u).sin()) } }

/// dockans läge i riggens px och grader
#[derive(Default, Clone)]
pub struct Pose { pub kropp: [f64; 3], pub huvud: f64, pub ora: [f64; 2], pub svans: f64, pub ben: [(f64, f64); 4], pub kna: [f64; 2], pub ligg: f64,
    /// flodhästen gömd (0–1): kroppen under ytan och öronen uppe, så att bara två små öron syns
    pub gomd: f64 }

type Vagsak = (&'static str, f64, f64, f64, f64);
// flodträdet och flodbusken (Sanna 24/12: "Flodträdet (A)"), papyrus och näckrosor som dekor
const T: (&str, f64) = ("flod-trad.png", 1606. / 1232.);
const B: (&str, f64) = ("flod-buske.png", 1050. / 747.);
const P: (&str, f64) = ("flod-papyrus.png", 440. / 616.);
const N: (&str, f64) = ("flod-nackros.png", 200. / 119.);
const S: (&str, f64) = ("flod-sten.png", 500. / 150.);
const V: (&str, f64) = ("flod-vass.png", 704. / 1193.);
const L: (&str, f64) = ("flod-lerpol.png", 760. / 270.);
const O: (&str, f64) = ("flod-o.png", 460. / 294.);
/// det som står längs vägen före och efter stoppen: fil, bredd/höjd, x från djurets slutplats, botten, höjd. Ön och lerpölen glider förbi före krokodilen, utan replik
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        // fritt bakom nallens huvud tills bussen startar (24/12)
        // papyrusen och näckrosorna är bara dekor: aldrig där ett djur gömmer sig eller badar. Flodträdets krona är bred: det står fritt till höger om nallens huvud när delen börjar
        // trädet och vassen längst till vänster syns bara utifrån (`ute_saker`): de står utanför fönstrets vänsterkant när kameran åkt in
        Struts => &[(T.0, T.1, -3185., 796., 660.), (V.0, V.1, -2840., 690., 330.), (T.0, T.1, -1510., 796., 660.), (B.0, B.1, -1270., 800., 280.), (N.0, N.1, -970., 624., 60.), (S.0, S.1, -930., 804., 80.), (P.0, P.1, -740., 694., 330.), (N.0, N.1, -470., 606., 52.)],
        Noshorning => &[(N.0, N.1, -1560., 604., 52.), (N.0, N.1, -1040., 630., 64.), (P.0, P.1, -1480., 694., 340.), (S.0, S.1, -1250., 806., 85.), (V.0, V.1, -800., 690., 230.), (V.0, V.1, -690., 694., 200.)],
        Krokodil => &[(P.0, P.1, -1300., 694., 330.), (N.0, N.1, -800., 620., 58.), (N.0, N.1, 1300., 612., 56.), (O.0, O.1, -1560., 640., 100.), (L.0, L.1, -1060., 812., 100.), (V.0, V.1, 700., 690., 240.), (V.0, V.1, 815., 694., 210.), (B.0, B.1, 1750., 800., 290.), (T.0, T.1, 2350., 796., 680.)],
        Flodhast => &[(N.0, N.1, -700., 626., 62.), (N.0, N.1, 1240., 608., 54.), (S.0, S.1, -1330., 806., 85.), (P.0, P.1, -930., 694., 330.), (V.0, V.1, 640., 690., 250.), (V.0, V.1, 750., 694., 220.), (T.0, T.1, 1700., 796., 680.), (S.0, S.1, 2350., 806., 85.)],
    }
}

impl StoppFilm {
    pub fn fl_vag(&self, djur: Djur) -> Vec<Vagsak> { vagen(djur).iter().map(|v| (v.0, v.1, self.lag_x + v.2, v.3, v.4)).collect() }
    fn fl_extra(&self, djur: Djur) -> [f64; 5] { extra(djur, &self.t, self.stopp.repliker[2].1) }

    /// var riggens fot är (lagret), skalan, och pose:n
    fn fl_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs();
        let u = ((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])).clamp(0., 1.);
        let lugn = (TAU * t / 2.8).sin(); let nick = bump(t, tt.nick, 0.8); let pop = bump(t, tt.pop + 0.1, 0.6);
        let ora = 4. * (2.1 * t).sin() + 9. * bump(t, tt.pop, 0.5);
        let mut p = Pose { ora: [ora, -ora], svans: 6. * (TAU * t / 2.4).sin(), huvud: 1.2 * lugn + 4. * pop - 8. * nick, ..Default::default() };
        // cykelns längd i px, vinkeln och lyftet
        let ga = |p: &mut Pose, vag: f64, k: f64, cykel: f64, a: f64, h: f64| for (i, f) in [0., 0.5, 0.5, 0.].iter().enumerate() { let (v, l) = steg(vag / cykel + 0.25 + f); p.ben[i] = (a * v * k, h * l * k); };
        match djur {
            Struts => {
                let gar = fonster(t, tt.kliv[0], tt.kliv[1], 0.3); let vag = self.stopp.kliv * mjuk(u); let (ut, sp) = spring(t - tt.tut);
                for i in 0..2 { let (v, l) = steg(vag / 300. + 0.25 + 0.5 * i as f64); p.ben[i] = (17. * v * gar + 26. * l * gar, 0.); p.kna[i] = -52. * l * gar; }
                // trampar på stället medan Malin pratar om benen
                let tramp = fonster(t, tt.fakta[0] + 0.1, tt.fakta[1] - 0.3, 0.3);
                for i in 0..2 { let l = (TAU * 0.95 * (t - tt.fakta[0]) + PI * i as f64).sin().max(0.) * tramp; p.ben[i].0 += 25. * l; p.kna[i] -= 50. * l; }
                p.kropp[1] = -7. * (TAU * vag / 300.).cos().abs() * gar;
                p.huvud += 2.5 * (TAU * vag / 300. * 2.).sin() * gar + 3. * (TAU * 0.5 * (t - tt.vem)).sin() * fonster(t, tt.k1, tt.kliv[0], 0.4);
                // springer: långa steg, knäet högt, kroppen framåtlutad och högst i bytet mellan benen, halsen och stjärten efter
                for i in 0..2 { let (v, l) = steg(ut / SPRINGSTEG + 0.25 + 0.5 * i as f64); p.ben[i].0 += (28. * v + 26. * l) * sp; p.kna[i] -= (64. * l + 8. * (1. - v.abs())) * sp; }
                let f = TAU * 2. * ut / SPRINGSTEG; p.kropp[1] -= 13. * (0.5 - 0.5 * f.cos()) * sp;
                // skakar på fjädrarna: kroppen snabbt i sidled, halsen och stjärten efter
                let sk = fonster(t, tt.handl, tt.handl + 1.9, 0.25); let f = TAU * 2.6 * (t - tt.handl);
                p.kropp[2] = 4.2 * f.sin() * sk; p.kropp[0] = 7. * f.sin() * sk; p.huvud += -6.5 * (f - 0.7).sin() * sk; p.svans += 13. * (f - 1.1).sin() * sk;
                let f = TAU * 2. * ut / SPRINGSTEG; p.kropp[2] -= 6. * sp; p.huvud += (-3. + 2.5 * (f - 0.9).sin()) * sp; p.svans += (7. + 6. * (f - 1.4).sin()) * sp;
                ([self.lag_x - self.stopp.kliv * (1. - mjuk(u)) + ut, MARK], rs, p)
            }
            Noshorning => {
                let gar = fonster(t, tt.kliv[0], tt.kliv[1], 0.3); let vag = self.stopp.kliv * mjuk(u);
                let b = fonster(t, tt.handl, tt.nick - 0.6, 0.7); let br = bump(t, tt.handl, 0.7) + bump(t, tt.nick - 0.6, 0.7);
                ga(&mut p, vag - 60. * b, gar.max(br), 230., 17., 22.);
                p.kropp[1] = -4. * (TAU * vag / 115.).cos().abs() * gar;
                p.huvud += 2. * (TAU * vag / 230.).sin() * gar + 4. * (TAU * 0.8 * (t - tt.k1)).sin() * fonster(t, tt.k1 + 0.2, tt.kliv[0], 0.4)
                    + 5. * (TAU * 0.75 * (t - tt.fakta[0])).sin() * fonster(t, tt.fakta[0] + 0.1, tt.fakta[1] - 0.2, 0.4);
                // kliar rumpan: kroppen fram och tillbaka mot stammen, fötterna står kvar (benen lutar med)
                let (k, f) = self.fl_kliar(t); let dx = 13. * f * k;
                p.kropp[0] = dx; p.kropp[2] = 1.1 * f * k; p.svans += 14. * k * f; p.huvud += 2.5 * k * f;
                for b in &mut p.ben { b.0 += (dx / 215.).atan().to_degrees(); }
                ([self.lag_x + self.stopp.kliv * (1. - mjuk(u)) + BACK * b, MARK], rs, p)
            }
            Krokodil => {
                let e = self.fl_extra(djur); let h = tt.handl;
                let upp = mjuk((t - h - RESER[0]) / (RESER[1] - RESER[0])); let g = mjuk((t - h - GAR[0]) / (GAR[1] - GAR[0]));
                let ligg = mjuk((t - h - LIGGER[0]) / (LIGGER[1] - LIGGER[0])); let k = 0.9 + 0.1 * g; let s = rs * k;
                let gar = fonster(t, h + GAR[0], h + GAR[1], 0.35);
                ga(&mut p, self.stopp.kliv * 1.25 * g, gar, 75., 11., 15.);
                p.ora = [0.; 2]; p.ligg = ligg; p.svans = 0.;
                // gisspausen: huvudet lyfts lite ur vattnet
                p.huvud = 0.8 * lugn * upp * (1. - ligg) + 7. * mjuk(u) * (1. - upp) + 3. * pop - 1.5 * ligg + 3. * nick;
                p.kropp[1] = -3. * (TAU * self.stopp.kliv * 1.25 * g / 75.).cos().abs() * gar;
                let _ = e;
                let gupp = 2.5 * (TAU * t / 3.4).sin() * (1. - upp);
                let y0 = VATTEN + (self.stopp.fot[1] - KROK_LINJE[0] - (KROK_LINJE[1] - KROK_LINJE[0]) * mjuk(u)) * s;   // flyter
                ([self.lag_x + self.stopp.kliv * (1. - g), (y0 + gupp) * (1. - upp) + (VATTEN + 6. + (MARK - VATTEN) * g + DJUP * (1. - ur_vattnet(t - h))) * upp], s, p)
            }
            Flodhast => {
                let linje = FLOD_LINJE[0] + (FLOD_LINJE[1] - FLOD_LINJE[0]) * mjuk(u) - 5. * (TAU * t / 3.4).sin();
                let gomd = 1. - mjuk(u); p.gomd = 1. - mjuk(1.6 * u); let e = self.fl_extra(djur);
                // öronen vickar var för sig
                let v = |f: f64| 13. * (TAU * 1.1 * t + f).sin() * fonster((t + 0.3 * f).rem_euclid(1.7), 0.1, 1.0, 0.2);
                p.ora = [p.ora[0] * (1. - gomd) + v(0.) * gomd, p.ora[1] * (1. - gomd) + v(1.6) * gomd];
                // sänker nosen och blåser; sedan upp, stilla medan den stora bubblan växer
                p.huvud = 1.0 * lugn * (1. - gomd) + 3. * pop * (1. - gomd) - 13. * fonster(t, tt.handl, e[0], 0.6) - 9. * nick + 2.5 * fonster(t, e[0], e[2], 0.5);
                ([self.lag_x, VATTEN + (self.stopp.fot[1] - linje) * rs], rs, p)
            }
        }
    }
    /// hur mycket noshörningen kliar sig (0–1) och var i svängen den är (−1…1)
    fn fl_kliar(&self, t: f64) -> (f64, f64) { let a = self.t.handl + 0.8; (fonster(t, a, self.t.nick - 0.9, 0.35), (TAU * 1.15 * (t - a)).sin()) }

    /// riggens punkt i bildens px (helbild); huvudets vridning räknas in för nosen (`huvud`)
    pub(crate) fn fl_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.fl_lage(djur, t);
        let sida = if djur == Struts { -1. } else { 1. };
        Prov::i_bild([q[0] - self.s(t) + sida * (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    fn fl_nos(&self, t: f64) -> [f64; 2] {
        let v = self.fl_lage(Flodhast, t).2.huvud.to_radians(); let h = [self.rv(&["delar", "huvud", "vridpunkt", "0"]), self.rv(&["delar", "huvud", "vridpunkt", "1"])];
        let d = [48. - h[0], 705. - h[1]]; self.fl_px(Flodhast, t, [h[0] + d[0] * v.cos() - d[1] * v.sin(), h[1] + d[0] * v.sin() + d[1] * v.cos()])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn fl_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let tt = &self.t;
        if (tt.fakta[0] - 0.2..tt.fakta[1] + 0.2).contains(&t) { return if djur == Struts { (self.fl_px(djur, tt.fakta[0], [500., 745.]), 2.1) } else { (self.fl_px(djur, tt.fakta[0], [335., 690.]), 2.4) }; }
        if t < tt.k1 || t >= tt.k3 { return ([960., 540.], 1.); }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = self.fl_px(djur, tt.k1, self.stopp.del);
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], 2.0 * 0.5_f64.powf(u));
        }
        let v = self.fl_px(djur, tt.k2, [self.stopp.nos_x, 700.])[0] - 30.; ([v / 2., 560.], 1920. / v)
    }

    /// dockan: delarna i ordning med sin vita kant och en mjuk skugga på delarna under, gul kritkontur på ordet
    fn fl_docka<'a>(&self, djur: Djur, l: &Lage, p: &Pose, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vr = |d: &str, v: f64| format!("rotate({v:.2} {} {})", self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"]));
        let ner = 58. * p.ligg; let [dx, dy, kr] = p.kropp;
        let (kx, ky) = if djur == Struts { (540., 600.) } else { (450., 860.) };
        let kropp = format!("translate({dx:.2} {:.2}) rotate({kr:.2} {kx} {ky})", dy + ner);
        // krokodilens ben viks framåt när den ligger (riggtestets VIK)
        let vik = [55., 58., 72., 72.];
        let tr = |d: &str| -> String {
            let i = d.bytes().last().map_or(0, |b| b.wrapping_sub(b'1') as usize);
            if d.starts_with("ben-") { let (v, l) = p.ben[i]; format!("translate({dx:.2} {:.2}) {}", ner - l, vr(d, v + vik[i] * p.ligg)) }
            else if d.starts_with("fot-") { let b = format!("ben-{}", i + 1); format!("translate({dx:.2} 0) {} {}", vr(&b, p.ben[i].0), vr(d, p.kna[i])) }
            else { match d { "body" => format!("translate(0 {:.1}) {kropp}", 75. * p.gomd), "svans" => format!("translate(0 {:.1}) {kropp} {}", 75. * p.gomd, vr(d, -p.svans)), "hals" => format!("{kropp} {}", vr(d, p.huvud)),
                _ => { let h = format!("translate(0 {:.2}) {kropp} {}", 42. * p.ligg, vr("huvud", p.huvud)); if d == "huvud" { h } else { format!("translate(0 {:.1}) {h} {}", if i == 0 { -34. } else { -46. } * p.gomd, vr(d, p.ora[i])) } } } }
        };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, tr(d))).collect();
        let bild = |d: &str, tr: &str, filter: &str| ctx.get_image(&format!("{}-{d}.png", self.stopp.djur)).map(|im|
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} width="1024" height="1024" filter={filter.to_string()} />));
        let alla = |n: usize| lager[..n].iter().filter_map(|(d, tr)| bild(d, tr, "")).collect::<Vec<_>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 600.], [-60., -20., 1144., 1064.])];
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 && !d.starts_with("fot") { let mid = format!("{id}{i}");
                ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-80" y="-80" width="1184" height="1184"><g filter="url(#vitt)">{alla(i)}</g></mask>
                    <g mask={format!("url(#{mid})")}>{bild(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.extend(bild(d, tr, ""));
            // knät: låret och underbenet en gång till utan vit kant, så att benet är en enda form (Sanna 29/12: "polish struts knees"; lager/klipp-2912.py)
            if djur == Struts && d.starts_with("fot") { for (d, tr) in &lager[i - 1..=i] { ut.extend(ctx.get_image(&format!("{}-ren-{d}.png", self.stopp.djur)).map(|im|
                fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x="380" y="530" width="240" height="450" preserveAspectRatio="none" />))); } }
            if self.rigg["ansikte_pa"].as_str().unwrap_or("huvud") == *d { ut.push(if djur == Struts { self.struts_ansikte(l, tr.clone()) } else { self.ansikte(l, tr.clone()) }); }
        }
        fframes::svgr!(<g>{ut}</g>)
    }
    /// strutsens öga med vit skära och tre fransar, kinden; näbben är leendet (verktyg/djur_tva.py)
    fn struts_ansikte<'a>(&self, l: &Lage, tr: String) -> Svgr<'a> {
        let (o, k) = ([256., 143., 16.], [294., 175., 23.]); let ry = (o[2] * 1.25 * l.bl).max(1.5);
        let fr: Vec<Svgr<'a>> = [-75_f64, -45., -15.].iter().map(|v| { let a = v.to_radians(); let (x, y) = (o[0] + o[2] * a.cos(), o[1] + ry * a.sin());
            fframes::svgr!(<path d={format!("M{x:.1} {y:.1} L{:.1} {:.1}", x + 9. * (a - 0.15).cos(), y + 9. * (a - 0.15).sin())} stroke="#2B2523" stroke-width="3.5" stroke-linecap="round" />) }).collect();
        let glans = if l.bl > 0.5 { fframes::svgr!(<ellipse cx={o[0] - 5.} cy={o[1] - 7. * l.bl} rx="5" ry={5.5 * l.bl} fill="#FFFFFF" opacity="0.88" />) } else { Svgr::empty() };
        fframes::svgr!(<g transform={tr}><ellipse cx={k[0]} cy={k[1]} rx={k[2] * 0.9} ry={k[2] * 0.75} fill="#F09AA2" opacity="0.85" filter="url(#lkind)" />
            <ellipse cx={o[0]} cy={o[1]} rx={o[2]} ry={ry} fill="#2B2523" />{glans}{fr}</g>)
    }

    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten"). Riggens px, fotpunkten i `Stopp::fot`
    pub fn fl_fri<'a>(&self, l: Lage2, p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Handling::Floden(djur) = self.stopp.handling else { return Svgr::empty() };
        self.fl_docka(djur, &Lage { bl: l.bl, lock: 1. - l.bl, gl: 1., gul: l.gul, ..Default::default() }, p, &format!("fri-{}", self.stopp.djur), ctx)
    }

    pub(crate) fn fl_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-4200. ..4600.).contains(&x0) { return Svgr::empty(); }
        // en sak med mitten nertill på (x, botten); vrid: lutar kring foten
        let sak = |(fil, bh): (&str, f64), x: f64, botten: f64, h: f64, vand: bool, vrid: f64| { let w = h * bh; if !(-400. - w..2040. + w).contains(&x) { return None; }
            let sk = if fil == V.0 { Svgr::empty() } else { skugga(x, botten - 0.015 * h, liv(fil).1 * w) };   // vassen står tätt och får en gemensam skugga
            ctx.get_image(fil).map(|im| fframes::svgr!(<g>{sk}<image transform={format!("translate({x:.1} {botten:.1}) skewX({:.3}) scale({} 1)", -vrid, if vand { -1 } else { 1 })} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" /></g>)) };
        let vaj = |i: f64| 1.2 * vind(t, 1.7 * i);
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, (v.0, v.1), [x0 + v.2, v.3, v.4], ctx)).collect();
        let (q, rs, p) = self.fl_lage(djur, t); let x = q[0] - s;
        let e = self.fl_extra(djur); let mut l = self.lage(t); l.gul[1] = 17. / rs; if t > tt.fakta[0] - 0.2 { l.gul[0] = -1.; }   // borta i närbilden
        let id = format!("fl-{}", self.stopp.djur);
        let syns = (-700. ..2400.).contains(&x);
        // djurets skugga på sanden (inte i vattnet); k: 0–1
        let mark = |i: usize, k: f64| skugga(x, q[1], SKUGGA[i] * rs * self.stopp.rigg_h * k);
        let docka = |id: &str, l: &Lage| if syns { fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({:.4} {:.4}) translate({} {})", q[1], if djur == Struts { -rs } else { rs } * l.skala, rs * l.skala * (1. + l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.fl_docka(djur, l, &p, id, ctx)}</g>) } else { Svgr::empty() };
        // vattenytan där djuret står: krokodilens följer med den mot stranden och når under fötterna när den är uppe
        let yta = if djur == Krokodil { let u = t - tt.handl; VATTEN + (MARK - VATTEN) * krok_gar(u) + 10. * ur_vattnet(u) } else { VATTEN };
        // i vattnet: klippt vid en vågig linje, ett ljust band där vattnet möter djuret, och ringar
        let linje = |dy: f64| (0..=44).map(|i| { let xx = x - 880. + 40. * i as f64; format!("{}{xx:.1} {:.1}", if i == 0 { "M" } else { " L" }, yta + dy + 2.6 * (xx / 58. + 1.6 * t).sin() + 1.5 * (xx / 25. - 1.1 * t).sin()) }).collect::<String>();
        let i_vatten = |l: &Lage, ringar: f64, rx: f64, cx: f64| {
            let (a, b) = (x - 880., x + 880.);
            let r: Vec<Svgr<'a>> = (0..3).map(|k| { let u = (t / 3.4 + k as f64 / 3.).fract(); fframes::svgr!(<ellipse cx={x + cx} cy={yta + 5.} rx={rx * (0.9 + 0.5 * u)} ry={rx * (0.9 + 0.5 * u) * 0.055} fill="none" stroke="#DDE8C6" stroke-width="3.5" opacity={0.6 * ringar * (PI * u).sin()} />) }).collect();
            let l2 = Lage { gul: [-1., 12.], bl: l.bl, lock: l.lock, gl: l.gl, skala: l.skala, andas: l.andas, ..Default::default() };
            fframes::svgr!(<g>
                <clipPath id={format!("{id}ytan")}><path d={format!("{} L{b:.1} -900 L{a:.1} -900 Z", linje(0.))} /></clipPath>
                <clipPath id={format!("{id}band")}><path d={format!("{} L{b:.1} {:.1} L{a:.1} {:.1} Z", linje(-6.), yta + 40., yta + 40.)} /></clipPath>
                {r}<g clip-path={format!("url(#{id}ytan)")}>{docka(&id, l)}<g clip-path={format!("url(#{id}band)")} opacity="0.5"><g filter="url(#vitt)">{docka(&format!("{id}b"), &l2)}</g></g></g>
            </g>)
        };
        let scen = match djur {
            Struts => {
                let vass = |fram: bool| -> Vec<Svgr<'a>> { VASS.iter().enumerate().filter_map(|(i, &(dx, h, v))| if fram { sak(V, x0 + dx, 806. + 5. * (i % 2) as f64, h, v, vaj(i as f64) + 1.8 * bump(t, tt.kliv[0] + 0.2 + 0.05 * i as f64, 1.6)) } else { sak(V, x0 + dx - 45., 782., 0.95 * h, !v, vaj(i as f64 + 0.5)) }).collect() };
                // två fjädrar dalar från kroppen och blir liggande på sanden
                let fj: Vec<Svgr<'a>> = (0..2).filter_map(|i| { let f = i as f64; let u = t - tt.handl - 0.55 - 0.6 * f; if u < 0. { return None; } let v = (u / 2.7).min(1.); let still = 1. - mjuk((v - 0.75) / 0.25);
                    Some(fjader(x0 - 95. - 110. * f + 46. * (TAU * v * 1.4 + 2.6 * f).sin() * still, 400. + 20. * f + (378. - 20. * f) * v, 104. - 10. * f, 60. + 40. * f + 34. * (TAU * v * 1.4 + 2.6 * f).cos() * still, mjuk(u / 0.15))) }).collect();
                fframes::svgr!(<g>{skugga(x0 - 595., 800., 360.)}{vass(false)}{mark(0, 1.)}{docka(&id, &l)}{fj}{vass(true)}</g>)
            }
            Noshorning => {
                let (k, _) = self.fl_kliar(t); let (_, f) = self.fl_kliar(t - 0.12); let (tx, th) = (x0 + TRAD[0], TRAD[1]);
                let trad = sak(T, tx, 792., th, false, 1.5 * f * k + 0.7 * vind(t, 0.));
                // tre löv dalar ur kronan; det första landar på nosen, ligger kvar tills djuret nickar och trillar av
                let a = tt.handl + 1.3; let nos = { let h = [327., 803.]; let v = p.huvud.to_radians(); let d = [118. - h[0], 700. - h[1]];
                    [x + (h[0] + p.kropp[0] + d[0] * v.cos() - d[1] * v.sin() - self.stopp.fot[0]) * rs, q[1] + (h[1] + d[0] * v.sin() + d[1] * v.cos() - self.stopp.fot[1]) * rs - 8.] };
                let landar = tt.nick - 1.1; let av = tt.nick + 0.3;
                let lov: Vec<Svgr<'a>> = (0..3).filter_map(|i| { let g = i as f64;
                    if i == 0 {
                        let u = t - (landar - 2.6); if u < 0. { return None; } let fr = [tx - 175., 330.];
                        if t < landar { let v = u / 2.6; let e = mjuk(v); return Some(lovet(fr[0] + (nos[0] - fr[0]) * e + 40. * (TAU * 1.5 * v).sin() * (1. - v), fr[1] + (nos[1] - fr[1]) * v, 36., 30. * (TAU * 1.5 * v).cos() * (1. - v), mjuk(u / 0.2))); }
                        if t < av { return Some(lovet(nos[0], nos[1], 36., 0.6 * p.huvud, 1.)); }
                        let v = ((t - av) / 1.0).min(1.); let y1 = 806.; return Some(lovet(nos[0] - 70. * v - 18. * (TAU * v).sin(), nos[1] + (y1 - nos[1]) * v * (0.4 + 0.6 * v), 36., -40. * (1. - v) * (TAU * v).sin() - 8. * v, 1.));
                    }
                    let u = t - a - 0.8 * g; if u < 0. { return None; } let v = (u / 2.9).min(1.); let still = 1. - mjuk((v - 0.8) / 0.2);
                    Some(lovet(tx - 40. + 150. * (g - 1.) + 44. * (TAU * 1.5 * v + g).sin() * still, 420. + (384. + 8. * g) * v, 36., 34. * (TAU * 1.5 * v + g).cos() * still + 10. * g, mjuk(u / 0.2))) }).collect();
                let prassel = 1.6 * bump(t, tt.kliv[0] + 0.1, 1.2);
                let prassel = prassel + 0.8 * vind(t, 2.);          // flodbusken står som en liten dunge: långa blad som gömmer djuret
                fframes::svgr!(<g>{trad}{mark(1, 1.)}{docka(&id, &l)}{sak(B, x0 + BUSKE[0] - 188., 796., 0.85 * BUSKE[1], false, 0.8 * prassel)}{sak(B, x0 + BUSKE[0], 800., BUSKE[1], false, prassel)}{sak(S, x0 + BUSKE[0] + 300., 812., 90., false, 0.)}{lov}</g>)
            }
            Krokodil => {
                // stocken: ögat är stängt, öppnas och blinkar; sedan vaken tills den blundar i solen, och öppnar ögat till hej då
                let sov = 1. - fonster(t, e[0], e[3], 0.3) - fonster(t, tt.nick - 0.1, 1e6, 0.35);
                l.bl = (1. - sov.max(0.)) * (1. - fonster(t, e[1], e[1] + 0.24, 0.1)) * (1. - fonster(t, tt.nick + 0.55, tt.nick + 0.79, 0.1)); if t > e[0] + 0.4 && t < e[3] { l.bl = l.bl.min(1. - blink(t, &[tt.kliv[1], tt.handl + 2.2])); }
                l.lock = 1. - l.bl;
                let h = tt.handl; let i_v = t < h + UR;
                // dropparna som rinner av när den reser sig
                let dr: Vec<Svgr<'a>> = (0..16).filter_map(|i| { let i = i as f64; let u = (t - h - 0.45 - 0.9 * sl(i + 2.)) / 0.5; if !(0. ..1.).contains(&u) { return None; }
                    Some(vdroppe(x - 230. + 460. * sl(i + 9.), 596. + (VATTEN - 596.) * u * u, 6. + 4. * sl(i + 5.), 0.9)) }).collect();
                let d = if i_v { i_vatten(&l, (1. - 0.7 * mjuk((t - h) / 1.)) * (1. - ur_vattnet(t - h)), 250., 0.) } else { docka(&id, &l) };
                let ring = if !i_v && t < h + UR + 2. { let u = (t - h - UR) / 2.; let o = 0.6 * (1. - mjuk(u)); fframes::svgr!(<ellipse cx={x0 + self.stopp.kliv} cy={VATTEN - 2.} rx={260. + 90. * u} ry={12. + 4. * u} fill="none" stroke="#DDE8C6" stroke-width="3.5" opacity={o.max(0.)} />) } else { Svgr::empty() };
                fframes::svgr!(<g>{ring}{if i_v { Svgr::empty() } else { mark(2, mjuk((t - h - UR) / 0.8)) }}{d}{dr}</g>)
            }
            Flodhast => {
                l.bl = l.bl.min(1. - blink(t, &[tt.kliv[1] - 0.3, e[2] + 0.5]));
                let upp = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]));
                // små bubblor där nosen är i vattnet, och en till hej då
                let nx = x - (self.stopp.fot[0] - 5.) * rs; let bub: Vec<Svgr<'a>> = [(tt.handl + 0.75, -6., 24.), (tt.handl + 1.35, 14., 18.), (tt.handl + 1.95, -30., 28.), (tt.nick + 0.35, 0., 26.)].iter().filter_map(|&(t0, dx, r)| { let u = (t - t0) / 1.5; if !(0. ..1.).contains(&u) { return None; }
                    let r = r * mjuk(u / 0.2) * (1. + 0.25 * bump(u, 0.9, 0.2)); Some(bubbla(nx + dx + 9. * (TAU * u + dx).sin(), VATTEN - 6. - 165. * u, r, 1. - mjuk((u - 0.93) / 0.07))) }).collect();
                fframes::svgr!(<g>{i_vatten(&l, 0.4 + 0.6 * upp, 130. + 290. * upp, -20. - 40. * (1. - upp))}{bub}</g>)
            }
        };
        // det som står i vattenbrynet och det flodhästen har framför sig ritas efter djuret bara om det ligger längre fram: vägens saker står fritt
        fframes::svgr!(<g>{vag}{scen}</g>)
    }

    /// den stora bubblan (bildens px): växer på nosen, svävar till rutans utsida, vilar 1,5 s och blir krit-gnistor. Aldrig in genom glaset, inget blött
    pub(crate) fn fl_bubbla<'a>(&self, t: f64) -> Svgr<'a> {
        let e = self.fl_extra(Flodhast); let u = t - e[0]; if u < 0. || t > e[4] + 0.7 { return Svgr::empty(); }
        let m = self.fl_vila();
        if t >= e[4] {
            let u = (t - e[4]) / 0.6; let farg = ["#FFD94A", "#F48B9E", "#8CCBF5", "#FFFFFF"];
            let g: Vec<Svgr<'a>> = (0..14).map(|i| { let a = TAU * i as f64 / 14. + 0.12; let (r0, r1) = (R1 * (0.95 + 0.55 * mjuk(u) ), R1 * (1.12 + 0.75 * mjuk(u * 1.15) + 0.12 * (i % 2) as f64));
                fframes::svgr!(<path d={format!("M{:.1} {:.1} L{:.1} {:.1}", m[0] + r0 * a.cos(), m[1] + r0 * a.sin(), m[0] + r1 * a.cos(), m[1] + r1 * a.sin())} stroke={farg[i % 4]} stroke-width="8" stroke-linecap="round" opacity={1. - mjuk((u - 0.45) / 0.55)} />) }).collect();
            return fframes::svgr!(<g>{g}</g>);
        }
        let vaxt = mjuk(u / (e[2] - e[0] - 0.25)); let r = 6. + 60. * vaxt;
        let fast = |t: f64, r: f64| { let n = self.fl_nos(t); [n[0] - 0.72 * r, n[1] - 0.62 * r] };
        let v = ((t - e[2]) / (e[3] - e[2])).clamp(0., 1.); let k = mjuk(v);
        let a = fast(t.min(e[2]), r); let r = r + (R1 - 66.) * k;
        let (x, y) = (a[0] + (m[0] - a[0]) * k, a[1] + (m[1] - a[1]) * k - 70. * (PI * v).sin() + 9. * (TAU * 1.5 * v).sin() * (1. - v));
        // dallrar när den släpper och när den lägger sig mot rutan
        let d = |t0: f64, a: f64| if t > t0 { a * (-3.2 * (t - t0)).exp() * (11. * (t - t0)).sin() } else { 0. }; let q = 0.03 * (TAU * 1.3 * t).sin() + d(e[2], 0.12) - d(e[3], 0.09);
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({:.4} {:.4})", 1. + q, 1. - q)}>{bubbla(0., 0., r, 1.)}</g>)
    }
    /// där bubblan vilar mot rutan: framför nallens nos i närbilden
    fn fl_vila(&self) -> [f64; 2] { let (c, z) = self.fl_kamera(Flodhast, self.t.k2); [c[0] + (1390. - 960.) / z, c[1] + (500. - 540.) / z] }
}
/// bubblans radie vid rutan (bildens px)
const R1: f64 = 92.;
/// ögat och den gula konturen till `fl_fri`
pub struct Lage2 { pub bl: f64, pub gul: [f64; 2] }

/// en såpbubbla i krita: genomskinlig, ljus rand, två blänk
pub fn bubbla<'a>(x: f64, y: f64, r: f64, op: f64) -> Svgr<'a> {
    let b = |a0: f64, a1: f64, k: f64| { let p = |a: f64| format!("{:.1} {:.1}", x + k * r * a.cos(), y + k * r * a.sin()); format!("M{} A{:.1} {:.1} 0 0 1 {}", p(a0), k * r, k * r, p(a1)) };
    fframes::svgr!(<g opacity={op}><circle cx={x} cy={y} r={r} fill="#D8F1F6" opacity="0.42" /><circle cx={x} cy={y} r={r} fill="none" stroke="#7FBFD4" stroke-width={(0.055 * r).max(2.6)} />
        <circle cx={x} cy={y} r={0.93 * r} fill="none" stroke="#FFFFFF" stroke-width={(0.05 * r).max(1.6)} opacity="0.85" />
        <path d={b(3.4, 4.5, 0.72)} fill="none" stroke="#FFFFFF" stroke-width={(0.13 * r).max(2.)} stroke-linecap="round" opacity="0.95" />
        <path d={b(0.5, 1.1, 0.74)} fill="none" stroke="#FBC4D2" stroke-width={(0.08 * r).max(1.5)} stroke-linecap="round" opacity="0.9" /></g>)
}
/// motorbåten på floden (flod-bat.png, utan vit kant): w bred, mitten på x, vattenlinjen y. Guppar, klippt vid en vågig yta, svallet bakom motorn och en våg vid fören. fart 0–1
pub fn motorbat<'a>(t: f64, x: f64, y: f64, w: f64, fart: f64, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let h = w * 205. / 600.; let gupp = 0.012 * w * (TAU * t / 1.9).sin();
    let linje: String = (0..=30).map(|i| { let xx = x - 0.6 * w + 1.2 * w * i as f64 / 30.; format!("{}{xx:.1} {:.1}", if i == 0 { "M" } else { " L" }, y + 0.006 * w * (xx / (0.09 * w) + 3.2 * t).sin()) }).collect();
    let svall: Vec<Svgr<'a>> = (0..5).map(|i| { let u = (0.9 * t + i as f64 / 5.).fract(); let b = w * (0.1 + 0.16 * u);
        fframes::svgr!(<path d={format!("M{:.1} {:.1} q{:.1} {:.1} {b:.1} 0", x - w * (0.5 + 0.75 * u) - b / 2., y + w * (0.012 + 0.022 * (i % 2) as f64), b / 2., -0.035 * w)} fill="none" stroke="#EEF5DC" stroke-width={0.014 * w} stroke-linecap="round" opacity={0.85 * fart * (PI * u).sin()} />) }).collect();
    let bild = ctx.get_image("flod-bat.png").map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {:.1}) rotate({:.2})", y + gupp, -1.6 * fart + 1.1 * (TAU * t / 1.9 - 0.8).sin())} href={im.href()} x={-w / 2.} y={-0.74 * h} width={w} height={h} preserveAspectRatio="none" />));
    fframes::svgr!(<g><clipPath id={id.to_string()}><path d={format!("{linje} L{:.1} {:.1} L{:.1} {:.1} Z", x + 0.6 * w, y - 2. * h, x - 0.6 * w, y - 2. * h)} /></clipPath><ellipse cx={x} cy={y + 0.01 * w} rx={0.47 * w} ry={0.028 * w} fill="#4E7F63" opacity="0.45" />
        <g clip-path={format!("url(#{id})")}>{Svgr::from(bild)}</g>{svall}<path d={format!("M{:.1} {y:.1} q{:.1} {:.1} {:.1} 0", x + 0.3 * w, 0.07 * w, -0.03 * w, 0.14 * w)} fill="none" stroke="#EEF5DC" stroke-width={0.012 * w} stroke-linecap="round" opacity={0.8 * fart} /></g>)
}
/// en vattendroppe i flodens gröna
fn vdroppe<'a>(x: f64, y: f64, r: f64, op: f64) -> Svgr<'a> { fframes::svgr!(<path d={format!("M{x:.1} {:.1} Q{:.1} {:.1} {x:.1} {:.1} Q{:.1} {:.1} {x:.1} {:.1} Z", y - 1.6 * r, x + 1.5 * r, y + 0.9 * r, y + r, x - 1.5 * r, y + 0.9 * r, y - 1.6 * r)} fill="#C9DDB4" stroke="#8FAE7C" stroke-width="1.6" opacity={op} />) }
/// ett löv: trädets gröna, spetsigt fram, en mittnerv
fn lovet<'a>(x: f64, y: f64, r: f64, vrid: f64, op: f64) -> Svgr<'a> {
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({vrid:.1}) scale({:.3})", r / 36.)} opacity={op}><path d="M-34 2 C-26 -20 6 -26 36 -4 C12 22 -20 22 -34 2 Z" fill="#7CA84E" stroke="#4F7A33" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M-46 7 Q-10 -4 20 -3 M-14 0 L-6 -11 M2 -3 L10 8" fill="none" stroke="#4F7A33" stroke-width="3" stroke-linecap="round" /></g>)
}
/// en dunig vit fjäder som i strutsens stjärt: böjd, med hack i kanten, skaftet sticker ut
fn fjader<'a>(x: f64, y: f64, l: f64, vrid: f64, op: f64) -> Svgr<'a> {
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({vrid:.1}) scale({:.3})", l / 100.)} opacity={op}>
        <path d="M2 40 C-16 34 -26 22 -24 10 L-17 8 C-28 -2 -28 -14 -23 -24 L-15 -22 C-20 -38 -10 -54 10 -60 C24 -48 28 -34 24 -20 L16 -20 C26 -8 26 4 20 14 L12 12 C16 26 12 36 2 40 Z" fill="#FFFDF8" stroke="#A89A8C" stroke-width="3" stroke-linejoin="round" />
        <path d="M4 60 Q-2 10 8 -44 M1 22 L-12 14 M2 4 L-13 -6 M4 -16 L-8 -28 M1 24 L11 18 M2 2 L15 -4" fill="none" stroke="#B5A899" stroke-width="3" stroke-linecap="round" /></g>)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn skarven_inte_i_mitten() {
        for f in crate::flod::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0}", f.stopp.djur); assert!((x - 820.).abs() > 250.); }
    }
    #[test]
    fn tiderna_gar_framat() {
        for (d, s) in [(Struts, STRUTSEN), (Noshorning, NOSHORNINGEN), (Krokodil, KROKODILEN), (Flodhast, FLODHASTEN)] {
            let t = tider(d, &s);
            let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] || matches!(d, Struts | Noshorning)), "{} {rad:?}", s.djur);
            assert!(t.pop - t.kliv[1] >= 0.09 && t.namn - t.kliv[1] >= 0.4, "{}", s.djur);
        }
    }
}
