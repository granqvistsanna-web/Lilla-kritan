//! 138 Bussen till Australien: koalan, den rosa sjön, näbbdjuret och kängurun. Som polen.rs: egen plats bredvid, inget i de andra resorna ändras. Sjön utifrån ritas av australien_vag.rs med samma landskap.
//! Dockorna: avsnitt/138-bussen-till-australien/dockor/bygg.py och prov-poser.py (rörelserna), lagren och måtten: ../klipp-australien.py. Alla mått i fönstrets px (1640 × 923, ca 834 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 385. x0 = djurets plats i bild, u = hur långt bussen är från stoppet. Skogen, sjön och bäcken hör ihop. Kängurun står i ett eget landskap, för rullgardinen är nere emellan.
use crate::{australien_matt::*, australien_rader::*, blink, bump, droppe, fonster, gulkrita, kopenhamn::{bild, i_fonstret_av, ringar}, mjuk, paris::{defs, liv_sak, narbild, skugga, stall, vind, Pose}, paris_matt::Bild, paris_vag::glimt, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Koala, Sjo, Nabbdjur, Kanguru }
use Djur::*;

const SKOGEN: Land = Land { bakgrund: "australien-skog.jpg", nara: Some(("", 1.)), saker: &[(BUSKE.0, BUSKE.1, 0.001, 0.)], liv: Some((skogen, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
const RODA: Land = Land { bakgrund: "australien-rod.jpg", liv: Some((roda, liv_sak)), ..SKOGEN };
/// landskapet och bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub fn landet(djur: Djur) -> (Land, f64) { if djur == Kanguru { (RODA, 330.) } else { (SKOGEN, 450.) } }
pub const MARKEN: f64 = 806.;

/// de ljusa träden längst bort, en rad utan slut. Koordinaterna är bakgrundsbildens, 40 px högre än stoppens (savann-prov: BG_Y)
/// raden längst bort: bilden slutar 16 px under stammarnas fot, där skuggan och tuvorna ligger (klipp-australien.py: pa_marken)
pub(crate) fn skogen<'a>(_t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let steg = 538.; let x0 = (-2. * bx).rem_euclid(steg) - steg; let rad: Vec<Svgr<'a>> = (0..6).map(|i| bild(EUKALYPTUS_FJARRAN, x0 + steg * i as f64, 666., 300., false, ctx)).collect();
    fframes::svgr!(<g>{defs()}{rad}</g>)
}
fn roda<'a>(_t: f64, _bx: f64, _ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { fframes::svgr!(<g>{defs()}</g>) }

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.6, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Australien(Koala), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// koalan: fot är stammens mitt i höjd med rumpan. Den tjocka stammen nära bussen glider undan medan bussen rullar fram
pub const KOALAN: Stopp = Stopp { djur: "koala", rigg: include_str!("../../../../avsnitt/138-bussen-till-australien/dockor/koala/koala-rigg.json"), hojd: 640., fot: [192.5, 978.], x: 770., kryp: 330.,
    repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// den rosa sjön: x är dess mitt när dungen har glidit undan
pub const SJON: Stopp = Stopp { djur: "rosa-sjo", x: 960., kliv_d: 2.7, kryp: 700., handling: Handling::Australien(Sjo), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// näbbdjuret: simmar fram ur vassen
pub const NABBDJURET: Stopp = Stopp { djur: "nabbdjur", rigg: include_str!("../../../../avsnitt/138-bussen-till-australien/dockor/nabbdjur/nabbdjur-rigg.json"), hojd: 690., fot: NABBDJUR_FOT, x: 1000., kliv: 480.,
    handling: Handling::Australien(Nabbdjur), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// kängurun: fyra hopp, tre fram ur gräset och ett till på raden om benen. x är slutplatsen efter det fjärde. repliker: 40, 41, 42, 43, 46, 47 (44 och 45: `Ungen`)
pub const KANGURUN: Stopp = Stopp { djur: "kanguru", rigg: include_str!("../../../../avsnitt/138-bussen-till-australien/dockor/kanguru/kanguru-rigg.json"), hojd: 780., fot: KANGURU_FOT, x: 840., kliv_d: 2.7,
    handling: Handling::Australien(Kanguru), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

/// kängurumammans tider: klippet till benen, hoppet, 42, magen, de två buktningarna, 43, öronen upp, ansiktet upp, 44, mamman böjer sig, 45, helbilden
#[derive(Clone, Copy)]
pub struct Ungen { pub ben: f64, pub hopp: f64, pub m42: f64, pub mage: f64, pub buk: [f64; 2], pub m43: f64, pub oron: f64, pub upp: f64, pub m44: f64, pub nos: f64, pub m45: f64, pub hel: f64 }
pub fn ungen(namn: f64) -> Ungen {
    let ben = namn + R41 + 0.7; let hopp = ben + 0.4; let m42 = hopp + 0.4; let mage = m42 + R42 + 0.8; let m43 = mage + 2.4; let oron = m43 + R43 + 0.4; let upp = oron + 1.1; let m44 = upp + 0.6; let nos = m44 + R44 + 0.6; let m45 = nos + 0.6;
    Ungen { ben, hopp, m42, mage, buk: [mage + 0.45, mage + 1.4], m43, oron, upp, m44, nos, m45, hel: m45 + R45 + 1.2 }
}
/// den rosa sjön: 14, ut, 15, in igen
#[derive(Clone, Copy)]
pub struct Sjon { pub m14: f64, pub ut: f64, pub m15: f64, pub inn: f64 }
pub fn sjon(namn: f64) -> Sjon { let m14 = namn + R13 + 0.8; let ut = m14 + R14 + 0.9; let m15 = ut + 0.6; Sjon { m14, ut, m15, inn: m15 + R15 + 1.8 } }
pub(crate) fn utifran(tt: &Tider, t: f64) -> bool { let m = sjon(tt.namn); let t = t + 1e-3; t >= m.ut && t < m.inn }
/// koalan somnar: när ögonen börjar falla ihop, i pausen före "och somnar" (1,52 s in i 07)
fn somnar(t: &Tider) -> f64 { t.m_handl + 1.3 }
/// näbbdjuret är uppe på strandkanten så här långt efter klippet, och skakar sig sedan
const UPPE: f64 = 0.9; const SKAKAR: [f64; 2] = [0.95, 2.1];
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        Koala => { t.handl = t.namn + R06 + 0.6; t.m_handl = t.handl + 1.2; let a = t.m_handl + R07 + 1.; let b = a + 0.6 + R08 + 1.2; narbild(&mut t, a, a + 0.6, b, b + 0.2); }
        Sjo => {
            let m = sjon(t.namn); t.handl = m.m14; t.m_handl = m.m14; t.k2 = m.ut; t.harm = m.ut; t.m_harm = m.m15; t.k3 = m.inn; t.nick = m.inn + 0.3; t.hejda = m.inn + 0.9; t.tut = t.hejda + R16 + 0.7;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R17 + 6.3;          // 1,5 s längre än de andra, så att det blir skog mellan sjön och bäcken
        }
        Nabbdjur => { let a = t.m_handl + R20 + 0.4; narbild(&mut t, a, a + 1.4, a, a + 1.4 + R21 + 0.8); }          // 21 sägs i helbilden medan det skakar sig
        Kanguru => {
            let m = ungen(t.namn); t.handl = m.ben; t.m_handl = m.m42; t.k2 = m.mage; t.harm = m.mage; t.m_harm = m.m43; t.k3 = m.hel; t.nick = m.hel + 0.4; t.hejda = m.hel + 1.2; t.tut = t.hejda + R46 + 0.7;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// lugn vila, samma i fönstret, i fikan och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur { Koala => Pose { v: vec![("huvud", 0.7 * s(3.4, 0.))], ..Default::default() }, Nabbdjur => Pose { v: vec![("huvud", 1.4 * s(3.8, 0.)), ("svans", 4. * s(2.7, 0.2))], ..Default::default() }, Sjo => Pose::default(), Kanguru => Pose { v: vec![("huvud", 1.2 * s(4.2, 0.)), ("svans", 1.6 * s(3.1, 0.3))], ..Default::default() } }
}

// ---- 1: koalan ----
/// koalans rumpa i bild, och hur långt ner på stammen den är före klättringen
const KOALA_Y: f64 = 738.; const KLATTRAR: f64 = 74.;
/// den tjocka stammen nära bussen: mitten när bussen har stannat, fart, foten (under rutan), höjden på ett varv
const NARA: [f64; 4] = [150., 3.2, 900., 1560.];
/// tuggandet: s sedan det började → (fasen, styrkan). Långsammare och långsammare tills den somnar
fn tugg(u: f64, d: f64) -> (f64, f64) { let w = u.clamp(0., d); (TAU * 1.9 * (w - 0.42 * w * w / d), if u < 0. { 0. } else { 1. - mjuk((u - d + 0.7) / 0.7) }) }
// ---- 2: den rosa sjön ----
/// sjöns ändar från dess mitt, och höjderna: saltkanten längst bort, vattnet, stranden
pub const SJO_X: [f64; 2] = [-1150., 960.]; const SJO_Y: [f64; 3] = [612., 623., 744.];
/// dungen nära bussen: stammarnas mitt när bussen har stannat, farten medan bussen rullar fram, foten (under rutan) och höjden
const DUNGEN: [f64; 3] = [-1970., -1550., -1130.]; const DUNGEN_F: [f64; 3] = [2.5, 910., 1500.];
/// solglimten som glider över vattnet utifrån: från x, till x (från sjöns mitt), s
const SOLEN: [f64; 3] = [-560., 620., 2.6];
// ---- 3: näbbdjuret ----
/// vattenlinjen där det simmar, strandkantens fot och höjd, där det står på stranden, och så djupt det ligger (riggens px: vattenlinjen på kroppen)
const VATTEN_Y: f64 = 738.; const STRAND_Y: [f64; 2] = [684., 160.]; const STAR_Y: f64 = 604.; const DJUP: f64 = 568.;
/// bäcken: början från näbbdjurets plats, där stranden rundar av
const BACKEN: f64 = -1450.;
/// vassen framför: x från platsen när bussen står, fart, fot, höjd
const VASSEN: [f64; 4] = [760., 1.25, 880., 372.];
/// före gissningen ligger det på snedden under vattnet: nosen upp så här många grader kring näbbens rot (riggens px), som då är så här djupt
const NOSEN_UPP: f64 = 52.; const NABBROT: [f64; 2] = [200., 480.]; const ROTEN_DJUP: f64 = 34.;
/// hålet i strandkanten, som åker förbi efter hej då
const HALET: f64 = 1330.;
// ---- 4: kängurun ----
/// gömd: så långt ner i gräset. Hoppen: när det första börjar (efter kliv), från hopp till hopp, i luften, längden, höjden (riggens px)
const GOM: f64 = 240.; const HOPP: [f64; 5] = [0.65, 0.7, 0.58, 180., 95.];
/// så långt ner ungen är i pungen (riggens px), och när bara öronen syns
pub(crate) const NERE: f64 = 170.; pub(crate) const ORON: f64 = 96.;

/// kioskens fönster (vänster, topp, höger, disken), och kakfatets mitt, fot och höjd på disken, i delar av kioskens ruta
const LUCKA: [f64; 4] = [0.178, 0.306, 0.822, 0.650];
pub(crate) const PA_DISKEN: [f64; 3] = [0.66, 0.672, 0.16];
/// kiosken där kafékvinnan från 126 säljer kokoskakor (som polen::kiosken). vink: när hon vinkar, en gång. mat: fatet på disken; i återblicken ritas det för sig (slut_australien.rs)
#[allow(clippy::too_many_arguments)]
pub(crate) fn kiosken<'a>(id: &str, t: f64, vink: f64, x: f64, y: f64, h: f64, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KIOSK.1; if !(-w..1950. + w).contains(&x) { return Svgr::empty(); } let p = |a: f64, b: f64| (x + (a - 0.5) * w, y - (1. - b) * h); let [v, topp, ho, disk] = LUCKA;
    let k = 0.00074 * h; let (mx, dy) = p(0.35, disk); let ((x0, y0), (x1, _)) = (p(v, topp), p(ho, topp)); let [bx, by, bh] = PA_DISKEN; let (px, py) = p(bx, by);
    let hon = i_fonstret_av(None, id, if (0. ..6.).contains(&(t - vink)) { t - vink } else { t.rem_euclid(9.) + 1800. }, mx + 126. * k, dy + 235. * k, 1341. * k, true, false, ctx);
    let fat = if mat { fframes::svgr!(<g><ellipse cx={px} cy={py - 2.} rx={0.42 * bh * h * KAKA_HOG.1} ry={0.012 * h} fill="#7A4A18" opacity="0.35" />{bild(KAKA_HOG, px, py, bh * h, false, ctx)}</g>) } else { Svgr::empty() };
    fframes::svgr!(<g>{stall(t, KIOSK, x, y, h, false, 0., ctx)}<clipPath id={format!("{id}-lucka")}><rect x={x0} y={y0} width={x1 - x0} height={dy - y0} /></clipPath><g clip-path={format!("url(#{id}-lucka)")}>{hon}</g>{fat}</g>)
}
/// kiosken kommer efter koalan, på marken som träden och i samma fart (Sanna 1/1: "improve transition house"; förut dök den upp när kameran gick in i bussen): mitten från koalan, foten, höjden, och när kvinnan vinkar (koalans klocka)
const KIOSKEN: [f64; 4] = [1340., 802., 410., 29.1];

pub(crate) type Vagsak = (Bild, f64, f64, f64);
/// det som står vid vägen: x från djurets slutplats, foten, höjden. Högst två djup av träd
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Koala => &[(EUKALYPTUS_2, -3010., 768., 580.), (EUKALYPTUS_1, -2710., 772., 680.), (BUSKE, -2860., 796., 110.), (BLOMSTERBUSKE, -2090., 800., 135.), (BLOMSTERBUSKE, -1790., 804., 160.), (EUKALYPTUS_1, -1130., 772., 650.), (BUSKE, -760., 796., 120.), (EUKALYPTUS_2, -560., 768., 560.), (GRAS_REMSA, -420., 818., 62.), (GRAS_REMSA, 420., 820., 62.), (EUKALYPTUS_2, 640., 768., 560.), (BUSKE, 930., 796., 125.), (GRAS_REMSA, 1960., 818., 62.)],
        Sjo => &[(EUKALYPTUS_2, -1880., 768., 580.), (BUSKE, -1660., 796., 120.), (EUKALYPTUS_1, -1450., 772., 650.), (GRAS_REMSA, 1180., 820., 62.), (EUKALYPTUS_1, 1330., 772., 660.), (BUSKE, 1570., 796., 125.)],
        Nabbdjur => &[(EUKALYPTUS_2, -1180., 566., 420.), (EUKALYPTUS_1, 560., 566., 440.), (BUSKE, 900., 566., 90.), (EUKALYPTUS_2, 1620., 566., 430.), (BUSKE, 1960., 566., 95.)],
        Kanguru => &[(GRAS_GUL_REMSA, -1500., 690., 74.), (TORR_BUSKE, -1050., 742., 140.), (GRAS_GUL_REMSA, -330., 688., 74.), (GRAS_GUL_REMSA, 760., 688., 74.), (TORR_BUSKE, 700., 742., 150.), (RODA_STENAR, 1130., 812., 96.), (GRAS_GUL_REMSA, 1650., 690., 74.), (TORR_BUSKE, 2000., 744., 145.), (RODA_STENAR, -760., 812., 90.)],
    }
}
/// `b` varv efter varv från x0 och åt höger, höjden h med överkanten på y
fn varv<'a>(b: Bild, x0: f64, y: f64, h: f64, ctx: &FFramesContext<'a, '_>) -> Vec<Svgr<'a>> {
    let w = h * b.1; let n0 = ((-w - 200. - x0) / w).ceil().max(0.) as i64; (n0..n0 + 4).filter_map(|i| { let x = x0 + w * i as f64; if x > 1950. { return None; } ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w + 1.5} height={h} preserveAspectRatio="none" />)) }).collect()
}

impl StoppFilm {
    fn au_koala_y(&self, t: f64) -> f64 { let u = (t - self.t.kliv[0] - 0.2) / 2.1; KOALA_Y + KLATTRAR * (1. - 0.5 * mjuk(2. * u) - 0.5 * mjuk(2. * u - 1.)) }          // ett tag i taget
    /// så långt näbbdjuret har kommit upp på stranden, 0–1
    fn au_upp(&self, t: f64) -> f64 { mjuk((t - self.t.k2 + 0.25) / (UPPE + 0.25)) }
    /// hur mycket det ligger på snedden, 1–0: kroppen kommer upp när det börjar simma
    fn au_snett(&self, t: f64) -> f64 { 1. - mjuk((t - self.t.kliv[0] + 0.1) / 1.1) }
    fn au_vatten(&self, t: f64) -> f64 { if t + 1e-3 < self.t.k2 { VATTEN_Y } else { STRAND_Y[0] + 4. } }
    /// kängurun: hoppens läge: hur många hopp den kommit (0–4) och hur högt i det pågående (0–1)
    fn au_hopp(&self, t: f64) -> (f64, f64) { let k = self.t.kliv[0] + HOPP[0]; let mut fram = 0.; let mut h = 0.; for a in [k, k + HOPP[1], k + 2. * HOPP[1], ungen(self.t.namn).hopp] { let v = ((t - a) / HOPP[2]).clamp(0., 1.); fram += v; h += (PI * v).sin(); } (fram, h) }
    /// hur långt ner ungen är (riggens px)
    fn au_ner(&self, t: f64) -> f64 { let m = ungen(self.t.namn); NERE - (NERE - ORON) * mjuk((t - m.oron) / 0.5) - ORON * mjuk((t - m.upp) / 0.6) }
    /// var riggens fot är (lagret), skalan och posen
    fn au_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t); p.kring = self.stopp.fot; let u = t - tt.kliv[0];
        match djur {
            Koala => {
                p.v.push(("huvud", 5. * (TAU * 1.1 * (t - tt.vem)).sin() * fonster(t, tt.vem + 0.2, tt.vem + 2.4, 0.3)));          // örat vickar
                let k = (u - 0.2) / 2.1; let tag = (TAU * k.clamp(0., 1.)).sin(); let a = fonster(u, 0.2, 2.3, 0.2); for (d, v) in [("arm", 9.), ("ben", -8.), ("arm-bort", -9.), ("ben-bort", 8.)] { p.v.push((d, v * tag * a)); }          // ett steg upp: arm och ben turas om
                let s = mjuk((t - somnar(tt)) / 0.9); let (f, m) = tugg(t - tt.handl, somnar(tt) + 0.5 - tt.handl); p.v.push(("huvud", 1.6 * f.sin() * m - 7. * s)); p.v.push(("arm", -2. * s));
                ([self.lag_x, self.au_koala_y(t)], rs, p)
            }
            Nabbdjur => {
                let v = mjuk(u / self.stopp.kliv_d); let simmar = fonster(t, tt.kliv[0], tt.kliv[1], 0.4); let ut = self.au_upp(t);
                p.v.push(("huvud", 3. * (TAU * 1.2 * (t - tt.vem)).sin() * fonster(t, tt.vem + 0.2, tt.vem + 2.4, 0.3) + 1.6 * (TAU * 0.9 * u).sin() * simmar)); p.v.push(("svans", 6. * (TAU * 1.1 * u).sin() * simmar));
                let w = t - tt.handl; p.v.push(("huvud", -(9. + 5. * (TAU * 1.3 * w).sin()) * fonster(w, 0.05, tt.k2 - tt.handl + 0.5, 0.35)));          // vickar näbben i vattnet
                let g = t - tt.k2; let kl = fonster(g, -0.4, UPPE, 0.2); let st = (TAU * 1.6 * g).sin(); for (d, k) in [("ben-fram", 1.), ("ben-fram-bort", -1.), ("ben-bak", -1.), ("ben-bak-bort", 1.)] { p.v.push((d, 11. * k * st * kl)); }
                let sk = fonster(g, SKAKAR[0], SKAKAR[1], 0.25); p.hel += 1.9 * (TAU * 4. * g).sin() * sk; p.v.push(("huvud", 5. * (TAU * 4. * g - 0.9).sin() * sk)); p.v.push(("svans", 13. * (TAU * 4. * g - 1.6).sin() * sk)); p.v.push(("huvud", -8. * bump(t, tt.nick, 0.9)));
                self.pl_ben_kvar(&mut p); let i_vatten = self.au_vatten(t) + (self.stopp.fot[1] - DJUP) * rs + 2.5 * (TAU * t / 2.3).sin() * (1. - ut);
                let sn = self.au_snett(t); if sn > 0. { p.kring = NABBROT; p.hel += sn * (NOSEN_UPP + 2.5 * (TAU * t / 1.9).sin()); }
                ([self.lag_x + self.stopp.kliv * (1. - v), i_vatten + (STAR_Y - i_vatten) * ut + sn * (DJUP - NABBROT[1] + ROTEN_DJUP) * rs], rs, p)
            }
            Sjo => ([self.lag_x, MARKEN], 1., p),
            Kanguru => {
                let m = ungen(tt.namn); let (fram, h) = self.au_hopp(t); let upp = mjuk(u / 0.6); let landar: f64 = (1..=3).map(|i| bump(t, tt.kliv[0] + HOPP[0] + HOPP[1] * i as f64 - 0.12, 0.3)).sum::<f64>() + bump(t, m.hopp + HOPP[2], 0.35);
                for (d, v) in [("ben", -26.), ("ben-bort", -26.), ("svans", 9.), ("arm", 8.), ("huvud", -4.)] { p.v.push((d, v * h)); } p.hel = -8. * h; p.kring = [420., 700.]; p.v.push(("svans", 5. * landar)); p.v.push(("arm", 6. * landar));
                p.v.push(("huvud", 5. * (TAU * 0.8 * (t - tt.vem)).sin() * fonster(t, tt.vem + 0.2, tt.vem + 2.6, 0.35)));          // öronen vrider sig
                for b in m.buk { let q = bump(t, b, 0.65); p.glid.push(("pung", [-13. * q, -3. * q])); p.v.push(("pung", 5. * q)); }
                let q = 0.35 * bump(t, m.oron - 0.1, 0.7); p.glid.push(("pung", [-13. * q, 0.])); p.glid.push(("unge", [0., self.au_ner(t)]));
                let n = fonster(t, m.nos, m.m45 + R45 + 0.3, 0.7); p.v.push(("huvud", -(30. + 2. * (TAU * 0.9 * t).sin()) * n)); p.glid.push(("huvud", [-8. * n, 16. * n])); p.v.push(("huvud", -8. * bump(t, tt.nick, 0.9)));          // böjer sig ner till ungen, och nickar
                ([self.lag_x + HOPP[3] * (4. - fram), MARKEN + GOM * (1. - upp) - HOPP[4] * rs * h], rs, p)
            }
        }
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn au_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] { let (q, rs, _) = self.au_lage(djur, t); if djur == Sjo { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); } Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs]) }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn au_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3; let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x; let b = |x: f64, y: f64, z: f64| (Prov::i_bild([x, y]), z);
        match djur {
            Koala => { if t >= tt.handl - 0.25 && t < tt.k2 { return b(x + 160., 420., 1.75); } if t >= tt.k2 && t < tt.k3 { return b(x + 170., 330., 2.7); } }
            Sjo => {}
            Nabbdjur => if t >= tt.handl - 0.25 && t < tt.k2 { return b(x - 190., 640., 2.1); },
            Kanguru => { let m = ungen(tt.namn); if t >= m.ben && t < m.mage { return b(x + 200., 640., 1.75); } if t >= m.mage && t < m.hel { return b(x - 60., 520., 2.35); } }
        }
        if t < tt.k1 || t >= tt.kliv[1] + 0.2 { return hel; }
        let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let (del, z) = match djur { Koala => ([x + 330. + 300., 350.], 2.1), Sjo => ([x - 10., 660.], 2.3), Nabbdjur => ([x + 480. - 250., 650.], 2.4), Kanguru => ([x + 4. * HOPP[3] - 40., 420.], 2.3) }; let del = Prov::i_bild(del);
        ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], f64::powf(z, 1. - u))
    }
    /// dockan i riggens px, som pl_docka. `grupp`: lagren som ritas nu (koalans bortre arm och ben ligger bakom stammen). `till`: koalans blad (0–1 uppätet) eller ungens blinkning
    #[allow(clippy::too_many_arguments)]
    fn au_docka<'a>(&self, l: &Lage, p: &Pose, id: &str, grupp: std::ops::Range<usize>, till: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let tr = |d: &str| match self.rigg["kopplad"][d].as_str() { Some(f) => format!("{} {}", vr(f), vr(d)), None => vr(d) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, tr(d))).collect();
        // ungen syns bara ovanför pungens kant
        let klippt = |d: &str, b: Svgr<'a>| -> Svgr<'a> { if d.trim_start_matches("kant-") == "unge" { fframes::svgr!(<g clip-path={format!("url(#{id}-pung)")}>{b}</g>) } else { b } };
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { klippt(d, ctx.get_image(&format!("australien-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into()) };
        let alla = |i: std::ops::Range<usize>| lager[i].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let kg = p.dx("pung"); let mut ut: Vec<Svgr<'a>> = vec![fframes::svgr!(<clipPath id={format!("{id}-pung")}><rect x="-200" y="-200" width="1424" height={200. + KANGURU_PUNGKANT[1] + kg[1]} /></clipPath>).into()];
        if grupp.start == 0 { ut.push(gulkrita::kontur(id, alla(0..lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])); }
        for (d, tr) in &lager[grupp.clone()] { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for i in grupp.clone() { let (d, tr) = &lager[i];
            if i > grupp.start { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(grupp.start..i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            if namn == "koala" && *d == "huvud" { ut.push(blad(tr, till, ctx)); }          // de små kopiorna äter inte
            ut.push(en(d, tr, "")); if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
            // ungens öga, i kod som de andra
            if *d == "unge" { let [x, y] = KANGURU_UNGOGA; ut.push(klippt("unge", fframes::svgr!(<g transform={tr.clone()}><ellipse cx={x} cy={y} rx="8" ry={(9. * till).max(1.2)} fill="#2B2523" />{if till > 0.5 { fframes::svgr!(<circle cx={x - 2.6} cy={y - 3.4} r="2.6" fill="#FFFFFF" opacity="0.88" />) } else { Svgr::empty() }}</g>))); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }

    /// dockan för sig, i fikan och i slutet (-liten). bl: ögonen öppna 0–1. `grupp` och `till` som au_docka
    #[allow(clippy::too_many_arguments)]
    pub fn au_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, id: &str, grupp: std::ops::Range<usize>, till: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.au_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &format!("fri-{}{id}", self.stopp.djur), grupp, till, ctx) }

    pub(crate) fn au_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s); if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); } let u = x0 - self.stopp.x;
        let vag = || vagen(djur).iter().map(|v| if v.0.0 == GRAS_GUL_REMSA.0 { bild(v.0, x0 + v.1 - v.3 * v.0.1 / 2., v.2, v.3, false, ctx) } else { stall(t, v.0, x0 + v.1, v.2, v.3, false, 0., ctx) }).collect::<Vec<Svgr<'a>>>();
        let (q, rs, p) = self.au_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x); let fot = self.stopp.fot; let mut l = self.lage(t); l.gul[1] = 13. / rs; l.gl = 1.;
        if djur == Koala { let sov = mjuk((t - somnar(tt)) / 0.55); l.bl *= 1. - sov; l.lock = sov; }
        let andas = if djur == Koala { 0. } else { 0.4 * l.andas };          // koalan sitter fast i stammen
        let docka = |id: &str, grupp: std::ops::Range<usize>, till: f64| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + andas), -fot[0], -fot[1])}>{self.au_docka(&l, &p, id, grupp, till, ctx)}</g>) };
        match djur {
            Koala => {
                let stam = |mitt: f64, fot: f64, b: Bild, w: f64, h: f64| ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={mitt - w / 2.} y={fot - h} width={w} height={h} preserveAspectRatio="none" />));
                let atit = mjuk((t - tt.handl) / (somnar(tt) + 0.4 - tt.handl)); let w = (KOALA_STAM_H[0] - KOALA_STAM_V[0]) * rs; let sv = 0.8 * vind(t, 1.3);
                let gren = |dx: f64, y: f64, h: f64, sp: f64| ctx.get_image(GREN.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({:.1} {y}) rotate({:.2}) scale({sp} 1)", x0 + dx, sp * sv)} x={-h * GREN.1} y="0" width={h * GREN.1} height={h} preserveAspectRatio="none" />));
                let (bak, fram) = if syns { (docka("koala", 0..2, 0.), docka("koalaf", 2..7, atit)) } else { (Svgr::empty(), Svgr::empty()) };
                let [a, fart, y, h] = NARA; let kr = self.stopp.kryp; let nx = a + fart * u.min(kr) + (u - kr).max(0.);          // medan bussen rullar in följer den koalan, så att bara örat syns från början
                let nara = if !(-900. ..2600.).contains(&nx) { Svgr::empty() } else { fframes::svgr!(<g>{stam(nx, y, STAM, h * STAM.1, h)}</g>) };
                let [kx, ky, kh, vink] = KIOSKEN;
                fframes::svgr!(<g>{vag()}{gren(-22., 34., 300., 1.)}{skugga(x0, 786., 0.9 * w, 1.)}{bak}{stam(x0, 790., STAM_LANG, w, 860.)}{gren(26., 8., 190., -1.)}{stall(t, GRAS_REMSA, x0 - 20., 812., 58., false, 0., ctx)}{fram}{kiosken("au-kiosk", t, vink, x0 + kx, ky, kh, true, ctx)}{nara}</g>)
            }
            Sjo => {
                // en hel sjö med rund strand i båda ändar. Saltet når ner under rutans kant på den här sidan
                let [v, h] = [x0 + SJO_X[0], x0 + SJO_X[1]]; if h < -200. || v > 2100. { return fframes::svgr!(<g>{vag()}</g>); } let [y0, y1, y2] = SJO_Y;
                let strand = format!("M{:.1} 960 C{:.1} 780 {:.1} {y0} {:.1} {y0} L{:.1} {y0} C{:.1} {y0} {:.1} 780 {:.1} 960 Z", v - 150., v - 70., v + 20., v + 170., h - 170., h - 20., h + 70., h + 150.);
                let vatten = format!("M{:.1} {y1} L{:.1} {y1} C{:.1} {y1} {:.1} {} {:.1} 960 L{:.1} 960 C{:.1} {} {:.1} {y1} {:.1} {y1} Z", v + 210., h - 210., h - 80., h - 20., y2 - 10., h - 60., v + 60., v + 20., y2 - 10., v + 80., v + 210.);
                let form = || fframes::svgr!(<path d={vatten.clone()} fill="#F08E96" />); let g = t - tt.pop; let gung = 16. * (TAU * t / 5.2).sin();          // vattnet driver sakta fram och tillbaka
                // solen glittrar mellan stammarna medan barnet gissar, så att bilden inte står still
                let gnist = if t >= tt.k1 && t < tt.kliv[0] { glimt(x0 - 710., y1 + 30., 20., (t - tt.k1 - 0.5).rem_euclid(1.9)) } else { Svgr::empty() };
                // gulkritan går runt det som syns av sjön, så att hela linjen hinner ritas i bild
                let gul = if (0. ..2.8).contains(&g) { gulkrita::kontur("rosasjo", vec![fframes::svgr!(<rect x={x0 - 520.} y={y1 + 2.} width="1140" height={y2 - y1 - 18.} rx="50" fill="#F08E96" />).into()], g, 12., [x0 + 50., (y1 + y2) / 2.], [x0 - 620., y1 - 80., 1340., y2 - y1 + 180.]) } else { Svgr::empty() };
                let sol = if utifran(tt, t) { let w = t - sjon(tt.namn).ut - 0.5; let k = w / SOLEN[2]; let sx = x0 + SOLEN[0] + (SOLEN[1] - SOLEN[0]) * mjuk(k); let a = fonster(w, 0., SOLEN[2] - 0.3, 0.4);
                    let gl: Vec<Svgr<'a>> = (0..5).map(|j| { let q = (j as f64 + 0.5) / 5.; glimt(x0 + SOLEN[0] + (SOLEN[1] - SOLEN[0]) * mjuk(q), y1 + 30. + 26. * ((j * 2) % 3) as f64, 30., w - q * SOLEN[2] + 0.5) }).collect();
                    fframes::svgr!(<g><ellipse cx={sx} cy={(y1 + y2) / 2.} rx="230" ry="46" fill="#FFE3DC" opacity={0.5 * a} filter="url(#au-sol)" />{gl}</g>) } else { Svgr::empty() };
                let [f, y, ho] = DUNGEN_F; let kr = self.stopp.kryp; let du = f * u.min(kr) + (u - kr).max(0.);          // som koalans stam: följer sjön medan bussen rullar in
                let dunge: Vec<Svgr<'a>> = DUNGEN.iter().enumerate().map(|(j, a)| { let nx = self.stopp.x + a + du; let w = ho * STAM.1; if !(-w..1640. + w).contains(&nx) { return Svgr::empty(); }
                    fframes::svgr!(<g>{ctx.get_image(STAM.0).filter(|_| !utifran(tt, t)).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({nx:.1} {}) scale({} 1)", y - ho, if j == 1 { -1 } else { 1 })} x={-w / 2.} y={-60. * j as f64} width={w} height={ho + 120.} preserveAspectRatio="none" />))}{stall(t, BUSKE, nx + 190., 850., 150., j == 1, 1.6 * (TAU * t / 3.4 + j as f64).sin(), ctx)}</g>).into() }).collect();
                fframes::svgr!(<g><defs><clipPath id="au-strand"><path d={strand.clone()} /></clipPath><clipPath id="au-sjo"><path d={vatten.clone()} /></clipPath><clipPath id="au-sjo-in"><rect x={x0 - 520.} y={y1 + 2.} width="1140" height={y2 - y1 - 18.} rx="50" /></clipPath><filter id="au-sol" x="-0.3" y="-0.6" width="1.6" height="2.2"><feGaussianBlur stdDeviation="22" /></filter></defs>
                    <path d={strand} fill="#FBF3E1" />{form()}<g clip-path="url(#au-sjo)">{varv(SJO_REMSA, v + gung, y1 + 4., 142., ctx)}{sol}</g>{gul}{if (0. ..2.8).contains(&g) { fframes::svgr!(<g clip-path="url(#au-sjo-in)">{form()}{varv(SJO_REMSA, v + gung, y1 + 4., 142., ctx)}</g>) } else { Svgr::empty() }}<g clip-path="url(#au-strand)">{varv(SALTSTRAND, v - 160., y2 - 6., 230., ctx)}</g>{gnist}{vag()}{dunge}</g>)
            }
            Nabbdjur => {
                // vattnet börjar i en rund vik och når ner under rutans kant. Strandkanten på andra sidan står i vattnet
                let b0 = x0 + BACKEN; let [sy, sh] = STRAND_Y; let vl = self.au_vatten(t); let ut = self.au_upp(t); let kant = format!("M{:.1} {:.1} C{:.1} {:.1} {:.1} 760 {:.1} 960", b0 + 60., sy - 14., b0 - 60., sy, b0 - 150., b0 - 210.);
                let vatten = fframes::svgr!(<g><clipPath id="au-back"><path d={format!("{kant} L4200 960 L4200 {:.1} Z", sy - 14.)} /></clipPath><path d={kant.clone()} fill="none" stroke="#8C6040" stroke-width="16" stroke-linecap="round" /><g clip-path="url(#au-back)"><rect x="-1400" y={sy - 20.} width="5600" height="300" fill="#93C5C2" />{varv(BACK, b0 - 260., sy - 16., 262., ctx)}</g></g>);
                let w0 = sh * STRAND_START.1; let strand = fframes::svgr!(<g>{ctx.get_image(STRAND_START.0).map(|im| fframes::svgr!(<image href={im.href()} x={b0} y={sy - sh} width={w0 + 1.} height={sh} preserveAspectRatio="none" />))}{varv(STRAND, b0 + w0, sy - sh, sh, ctx)}<rect x={b0 + 70.} y={sy - 3.} width="6000" height="7" fill="#5F8F96" opacity="0.4" /></g>);
                let hx = x0 + HALET; let hal = fframes::svgr!(<g><ellipse cx={hx} cy={sy - 38.} rx="39" ry="31" fill="#B98A62" /><ellipse cx={hx} cy={sy - 36.} rx="32" ry="26" fill="#3B231A" /></g>);
                let djuret = if !syns { Svgr::empty() } else { let d = docka("nabbdjur", 0..7, 0.); let spegel = d.clone();
                    let under = if ut < 1. { fframes::svgr!(<g><clipPath id="au-ned"><rect x="-1400" y={vl} width="5600" height="64" /></clipPath><g clip-path="url(#au-ned)" opacity={0.18 * (1. - ut)}><g transform={format!("translate(0 {:.1}) scale(1 -1)", 2. * vl)}>{spegel}</g></g>{let sn = self.au_snett(t); ringar(t, x + 40. * (1. - sn) + sn * (NABBROT[0] - 60. - fot[0]) * rs, vl, (330. - 250. * sn) * rs / 0.69, 1. - mjuk(2. * ut))}</g>) } else { skugga(x + 20., STAR_Y - 2., 250., 1.) };
                    let nabb = x + (NABBDJUR_NABB[0] + 50. - fot[0]) * rs; let nabbringar = ringar(1.6 * t, nabb, vl, 84., fonster(t, tt.handl + 0.1, tt.k2, 0.3));
                    fframes::svgr!(<g>{under}<clipPath id="au-upp"><rect x="-1400" y="-900" width="5600" height={900. + if ut >= 1. { 1200. } else { vl }} /></clipPath><g clip-path="url(#au-upp)">{d}</g>{nabbringar}</g>) };
                // några droppar ur pälsen när det skakar sig, uppåt och åt sidorna, aldrig mot rutan
                let g = t - tt.k2 - SKAKAR[0]; let droppar: Vec<Svgr<'a>> = (0..14).map(|j| { let h = |n: i32| ((j * 41 + n * 73) as f64 * 0.618).fract(); let a = (g - 0.07 * j as f64) / 0.55; if !(0. ..1.).contains(&a) { return Svgr::empty(); } let (rx, sidan) = (-250. + 480. * h(1), if h(1) < 0.5 { -1. } else { 1. });
                    droppe(x + rx + sidan * 90. * a, STAR_Y - 235. - 40. * h(2) - 130. * a + 230. * a * a, 5. + 4. * h(3), 1.3, 0.9 * (PI * a).sin().sqrt()) }).collect();
                let [a, fart, y, h] = VASSEN; let vx = self.stopp.x + a + fart * u;
                fframes::svgr!(<g>{vatten}{strand}{hal}{vag()}{djuret}{droppar}{stall(t, STENAR, x0 - 860., 800., 150., false, 0., ctx)}{stall(t, VASS, vx, y, h, false, 0.8 * vind(t, 0.4) + 1.6 * bump(t, tt.kliv[0] + 0.1, 1.2), ctx)}</g>)
            }
            Kanguru => {
                let m = ungen(tt.namn); let (_, h) = self.au_hopp(t); let nere = GOM * (1. - mjuk((t - tt.kliv[0]) / 0.6)); let bl = 1. - blink(t, &[m.m44 + R44 + 0.15, m.m45 + 1.5, m.hel + 1.1, m.hel + 4.2]);
                let d = if !syns { Svgr::empty() } else if nere > 6. { fframes::svgr!(<g><clipPath id="au-gras"><rect x={x - 900.} y="-300" width="2000" height={300. + MARKEN + 8.} /></clipPath><g clip-path="url(#au-gras)">{docka("kanguru", 0..8, bl)}</g></g>) } else { fframes::svgr!(<g>{skugga(x + 10., MARKEN - 2., 150. * (1. - 0.35 * h), 1. - 0.45 * h)}{docka("kanguru", 0..8, bl)}</g>) };
                // lite rött damm där den landar
                let damm: Vec<Svgr<'a>> = [0., 1., 2.].map(|i| tt.kliv[0] + HOPP[0] + HOPP[1] * i).into_iter().chain([m.hopp]).enumerate().flat_map(|(i, a)| { let lx = x0 + HOPP[3] * (3. - i as f64); (0..5).map(move |j| (i, a + HOPP[2], lx, j)) }).map(|(i, a, lx, j)| { let h = |n: usize| (((i * 5 + j) * 41 + n * 73) as f64 * 0.618).fract(); let v = (t - a - 0.03 * j as f64) / 0.6; if !(0. ..1.).contains(&v) { return Svgr::empty(); }
                    fframes::svgr!(<circle cx={lx - 90. + 190. * h(1) + (h(1) - 0.5) * 90. * v} cy={MARKEN - 4. - 26. * v * h(2)} r={(7. + 8. * h(3)) * (0.5 + 0.7 * v)} fill="#D98A5E" opacity={0.6 * (PI * v).sin()} />).into() }).collect();
                let gras = stall(t, GRAS_HOGT, x0 + 4. * HOPP[3] + 90., 868., 525., false, 0.7 * vind(t, 0.9) + 2. * bump(t, tt.kliv[0] + 0.3, 0.9) + 0.8 * bump(t, tt.vem + 0.4, 0.8), ctx);
                fframes::svgr!(<g>{vag()}{damm}{d}{gras}</g>)
            }
        }
    }
}
/// bladet koalan äter: skaftet i munnen, bakom nosen. `atit`: 0–1, det glider in medan den tuggar, men en bit är kvar när den somnar
fn blad<'a>(tr: &str, atit: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let [x, y] = KOALA_MUN; let h = 96.; let w = h * BLAD.1; ctx.get_image(BLAD.0).map(|im| fframes::svgr!(<g transform={tr.to_string()}><image href={im.href()} transform={format!("translate({:.1} {:.1}) rotate(-26) scale(-1 1)", x + 26. + 84. * atit, y - 8. - 38. * atit)} x="0" y={-0.75 * h} width={w} height={h} preserveAspectRatio="none" /></g>)).into() }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("australien-rutor.json")).expect("australien-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn au_skarven_inte_i_mitten() { let mut ok = true; for f in crate::australien_vag::stoppen() { let d = match f.stopp.handling { Handling::Australien(d) => d, _ => unreachable!() }; let x = (-(f.s(f.t.pop) * 0.15 + landet(d).1)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "landet"); }
    #[test]
    fn au_tiderna_gar_framat() {
        for (d, s) in [(Koala, KOALAN), (Sjo, SJON), (Nabbdjur, NABBDJURET), (Kanguru, KANGURUN)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
    }
    /// skog mellan koalan och sjön, och mellan sjön och bäcken
    #[test]
    fn au_sjon_och_backen_mots_inte() { let f = crate::australien_vag::stoppen(); let (v, h) = (f[1].lag_x + SJO_X[0] - 150., f[1].lag_x + SJO_X[1] + 150.); let b = f[2].lag_x + BACKEN - 210.; eprintln!("koalan {:.0} sjön {v:.0}-{h:.0} bäcken {b:.0}, koalans ruta slutar {:.0}", f[0].lag_x, f[0].s(f[0].t.tut) + 1640.); assert!(b - h > 500. && v - f[0].s(f[0].t.tut) > 1640.); }
}
