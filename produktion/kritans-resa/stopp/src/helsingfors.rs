//! 137 Bussen till Helsingfors: de fyra stoppen (doppingen, kyrkan, uttern, isbrytaren). Som kapstaden.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/137-bussen-till-helsingfors/dockor/bygg.py, lagren och måtten: ../klipp-helsingfors.py. Alla mått i fönstrets px (1640 × 923, ca 834 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 470. Bakgrunden är bara himmel och hav; marken är en slät klippstrand med vikar vid doppingen och uttern (`marken`).
//! Kyrkan och fartyget följer husen framför tills bussen har bromsat, och glider långsammare än dem när bussen kryper (`bakom`): de kan aldrig synas före sitt stopp.
//! Båda har klipp utifrån, som ritas av helsingfors_vag.rs.
use crate::{bump, fonster, gulkrita, helsingfors_matt::*, helsingfors_rader::*, kopenhamn::{bild, krus}, mjuk, paris::{defs, liv_sak, narbild, skugga, stall, Pose}, paris_matt::Bild, paris_vag::glimt, stockholm::plask, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Dopping, Kyrka, Utter, Bat }
use Djur::*;

pub const HELSINGFORS: Land = Land { bakgrund: "helsingfors.jpg", nara: Some(("", 1.)), saker: &[(TUVA.0, TUVA.1, 0.001, 0.)], liv: Some((stranden, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;
/// klippstrandens bortre kant, där saker på den står, och vattenlinjen i vikarna
pub const MARK_Y: f64 = 744.;
pub const MARKEN: f64 = 806.;
pub const VATTEN: f64 = 784.;
/// horisonten i fönstret (bakgrundsbilden ligger 40 px högre upp än fönstrets px)
const HOR: f64 = HORISONT - 40.;

// ---- landskapet: samma i fönstret, vägen in och fikapausen, räknat ur hur långt bussen kört ----
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::helsingfors_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("bakgrunden hinner runt ett varv {s:.0}"); } f.map(|f| f.lag_x) }) }
/// vikarna, från stoppets mitt: doppingens och utterns
pub const VIK: [[f64; 2]; 2] = [[-640., 1010.], [-610., 950.]];
/// marken i bussens lager: (från, till). Mellan bitarna är det vatten
pub fn marker() -> [(f64, f64); 3] { let l = lagen(); [(-9000., l[0] + VIK[0][0]), (l[0] + VIK[0][1], l[2] + VIK[1][0]), (l[2] + VIK[1][1], l[3] + 9000.)] }
fn stranden<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { strand(t, bx, 0., ctx) }
/// allt bakom djuren. bx: hur långt bakgrunden glidit, ner: så mycket lägre marken ligger (vägen in utifrån)
pub fn strand<'a>(t: f64, bx: f64, ner: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15;
    let mark: Vec<Svgr<'a>> = marker().iter().map(|&(a, b)| marken(a - s, b - s, MARK_Y + ner, 923. - MARK_Y - ner, s, ctx)).collect();
    fframes::svgr!(<g transform="translate(0 40)">{defs()}{oar(bx, HOR, 1., ctx)}{krus(t, s * 0.25, HOR + 14., 910., 1640., 0.9)}{mark}</g>)
}
/// tre grupper låga öar i dis på horisonten per bildpar. k: skalan, o: horisonten
pub fn oar<'a>(bx: f64, o: f64, k: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = [(260., 58.), (1330., 46.), (2420., 64.)].iter().flat_map(|&(start, h)| { let x = (start - bx).rem_euclid(3280.); [x, x - 3280.].map(|x| bild(OARNA, x * k, o + 5. * k, h * k, false, ctx)) }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// så långt ritas marken utanför bilden (vägen in flyttar bilden 1000 px)
const KLIPP_A: f64 = -1200.;
const KLIPP_B: f64 = 3200.;
/// slät klippa från a till b med överkanten på y: rundade ändar mot vattnet, två mjuka band, och en vågig remsa med grästuvor längst bort
pub fn marken<'a>(a: f64, b: f64, y: f64, h: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (a0, b0) = (a.max(KLIPP_A), b.min(KLIPP_B)); if b0 - a0 < 20. { return Svgr::empty(); }
    let (va, vb) = (if a > KLIPP_A { 150. } else { 0. }, if b < KLIPP_B { 150. } else { 0. }); let n = y + h + 20.; let id = format!("hel-m{:.0}{}{}", y * 10., va, vb);
    let form = format!("M{:.1} {n:.1} Q{:.1} {:.1} {:.1} {y:.1} L{:.1} {y:.1} Q{:.1} {:.1} {:.1} {n:.1} Z", a0 - 0.4 * va, a0 + 0.05 * va, y + 4., a0 + va, b0 - vb, b0 - 0.05 * vb, y + 4., b0 + 0.4 * vb);
    // remsan: spegelvända varannan gång, så att skarvarna passar
    let rh = 46.; let w = rh * REMSA.1 * 0.97; let i0 = ((a0 + s) / w).floor() as i64;
    let remsa: Vec<Svgr<'a>> = (i0..i0 + 2 + ((b0 - a0) / w).ceil() as i64).filter_map(|i| { let x = i as f64 * w - s; if x < a0 + 0.6 * va || x + w > b0 - 0.6 * vb { return None; } Some(bild(REMSA, x + w / 2., y + 0.62 * rh, rh, i.rem_euclid(2) == 1, ctx)) }).collect();
    let band: Vec<Svgr<'a>> = (((a0 + s) / 760.).floor() as i64..((b0 + s) / 760.).ceil() as i64).map(|i| { let x = i as f64 * 760. - s + 140. * (i as f64 * 2.3).sin(); let yb = y + h * (0.42 + 0.22 * (i as f64 * 1.7).sin()); fframes::svgr!(<path d={format!("M{x:.1} {yb:.1} q170 -16 330 -2 t250 6")} fill="none" stroke={KLIPPA_N} stroke-width="17" stroke-linecap="round" opacity="0.55" />) }).collect();
    let vat = if va + vb > 0. { fframes::svgr!(<path d={form.clone()} fill="none" stroke="#3F7F9E" stroke-width="16" opacity="0.22" />) } else { Svgr::empty() };
    fframes::svgr!(<g><linearGradient id={format!("{id}g")} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={n}><stop offset="0" stop-color={KLIPPA_O} /><stop offset="1" stop-color={KLIPPA_N} /></linearGradient><clipPath id={id.clone()}><path d={form.clone()} /></clipPath>{vat}{remsa}<path d={form} fill={format!("url(#{id}g)")} /><g clip-path={format!("url(#{id})")}>{band}</g></g>)
}

/// det som står bakom husraden (kyrkan, fartyget): följer husen tills bussen har bromsat, glider med farten `v` medan bussen kryper `kryp` px, och följer dem igen efteråt.
/// Farten byts bara när bussen står still. d: hur långt det är kvar till stoppets mitt
fn bakom(d: f64, kryp: f64, v: f64) -> f64 { if d > kryp { v * kryp + (d - kryp) } else if d > 0. { v * d } else { d } }
const BAKOM_V: f64 = 0.3;

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Helsingfors(Dopping), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// doppingen: simmar fram ur vassen åt vänster, och ungarna simmar efter och stannar bredvid (`ungar`). `fot` är vattenlinjen på kroppen
pub const DOPPINGEN: Stopp = Stopp { djur: "dopping", rigg: include_str!("../../../../avsnitt/137-bussen-till-helsingfors/dockor/dopping/dopping-rigg.json"), hojd: DOPPING_HOJD, fot: DOPPING_FOT, nos_x: 60., x: 930.,
    kliv: 560., kliv_d: 2.5, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// kyrkan: x är mitten när bussen har rullat klart
pub const KYRKAN: Stopp = Stopp { djur: "kyrka", x: 1180., kliv_d: 3.0, kryp: 900., handling: Handling::Helsingfors(Kyrka), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// uttern: x är klippans mitt
pub const UTTERN: Stopp = Stopp { djur: "utter", rigg: include_str!("../../../../avsnitt/137-bussen-till-helsingfors/dockor/utter/utter-rigg.json"), hojd: UTTER_HOJD, fot: UTTER_FOT, nos_x: 60., x: 1040.,
    kliv_d: 2.9, handling: Handling::Helsingfors(Utter), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// x är skorstenens mitt. repliker: 40, 41, 42, 43, 46, 47 (43b, 44 och 45 i klippet utifrån, se `Tutar`)
pub const BATEN: Stopp = Stopp { djur: "bat", x: 1200., kliv_d: 3.0, kryp: 860., handling: Handling::Helsingfors(Bat), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

/// det stora ögonblickets tider: ut till fartyget, 42, 43, 43b, tyst, fartyget tutar, 44, bussen svarar, 45, in till bussen igen
#[derive(Clone, Copy)]
pub struct Tutar { pub ut: f64, pub m42: f64, pub m43: f64, pub m43b: f64, pub tut: f64, pub m44: f64, pub svar: f64, pub m45: f64, pub inn: f64 }
/// fartygets tut (ljud/tut-djup.m4a) och bussens
pub const TUT_D: f64 = 2.3;
const SVAR_D: f64 = 0.8;
pub fn tutar(namn: f64) -> Tutar { let ut = namn + R41 + 1.3; let m42 = ut + 0.8; let m43 = m42 + R42 + 0.8; let m43b = m43 + R43 + 0.6; let tut = m43b + R43B + 1.5; let m44 = tut + TUT_D + 0.3; let svar = m44 + R44 + 0.8; let m45 = svar + SVAR_D + 0.5; Tutar { ut, m42, m43, m43b, tut, m44, svar, m45, inn: m45 + R45 + 1.6 } }
/// kameran utanför åker så här långt i sidled (fönstrets px), så att hela fartyget kommer fram bakom husen, och tillbaka före klippet in
pub(crate) fn ute_glid(m: &Tutar, t: f64) -> f64 { 560. * mjuk((t - m.ut - 0.25) / 2.8) * (1. - mjuk((t - m.inn + 2.5) / 2.3)) }
/// klippen utifrån: kyrkan på sin trappa, och hela fartyget. false = inne i bussen
pub(crate) fn utifran(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; match djur { Kyrka => t >= tt.k2 && t < tt.k3, Bat => { let m = tutar(tt.namn); t >= m.ut && t < m.inn } _ => false } }

/// uttern: skakningen, och så lång tid tar kanan nerför klippan
const SKAK_D: f64 = 1.3;
const KANA_D: f64 = 1.45;
/// kanan börjar så här långt efter klippet till helbilden (uttern lägger sig först på magen)
const KANA_0: f64 = 1.0;

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    let senare_tut = |t: &mut Tider, d: f64| { t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; };
    match djur {
        Dopping => { let a = t.m_handl + R07 + 1.6; let rad = a + 0.6; let b = rad + R08 + 1.3; narbild(&mut t, a, rad, b, b + 0.4); senare_tut(&mut t, 0.7); }
        Kyrka => { let d = t.kliv[1] + 0.35 - t.pop; if d > 0. { t.pop += d; t.namn += d; t.handl += d; t.m_handl += d; } let a = t.m_handl + R14 + 0.9; let rad = a + 1.2; let b = rad + R15 + 1.4; narbild(&mut t, a, rad, b, b + 0.5); senare_tut(&mut t, 0.6); }
        // k2–k3 är kanan i helbild: lägger sig, glider, ner i vattnet, och huvudet upp innan Malin säger hej då
        Utter => { let d = t.kliv[1] + 0.35 - t.pop; if d > 0. { t.pop += d; t.namn += d; t.handl += d; t.m_handl += d; } let a = t.m_handl + R20 + 0.8; let rad = a + KANA_0 + 0.5; let b = rad + R21 + 1.7; narbild(&mut t, a, rad, b, b + 0.3); senare_tut(&mut t, 0.6); }
        Bat => {
            t.kliv = [t.vem + R40 + 0.3, t.vem + R40 + 0.3 + stopp.kliv_d]; t.pop = t.kliv[1] + 0.35; t.namn = t.pop + 0.4; let m = tutar(t.namn);
            t.handl = m.ut; t.m_handl = m.m42; t.k2 = m.m43; t.harm = m.m43; t.m_harm = m.m43; t.k3 = m.inn; t.nick = m.inn + 0.2; t.hejda = m.inn + 0.9; t.tut = t.hejda + R46 + 1.2;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Dopping => Pose { v: vec![("huvud", 1.8 * s(3.4, 0.)), ("tofs", 2.5 * s(2.7, 0.3))], glid: vec![], hel: 0.9 * s(3.8, 0.2), kring: DOPPING_FOT },
        Utter => Pose { v: vec![("huvud", 1.6 * s(3.5, 0.)), ("svans", 2.2 * s(2.8, 0.2))], kring: UTTER_FOT, ..Default::default() },
        _ => Pose::default(),
    }
}
/// doppingen reser tofsen (0–1)
pub fn reser_tofsen(p: &mut Pose, u: f64) { p.v.push(("tofs", TOFS_UPP * u)); p.v.push(("huvud", 3. * u)); }
/// uttern på magen (0–1): kroppen ner på klippan, frambenen bakåt längs sidan och bakbenen rakt bak. Talen mäts på dockan (lager/matt.json)
pub fn pa_magen(p: &mut Pose, u: f64) { for d in ["kropp", "huvud", "svans"] { p.glid.push((d, [0., KANA[0] * u])); } p.v.push(("huvud", KANA[1] * u)); p.v.push(("svans", KANA[2] * u)); for (d, v, dy) in [("ben-fram", KANA[3], KANA[5]), ("ben-fram-bort", KANA[3] - 5., KANA[5]), ("ben-bak", KANA[4], KANA[6]), ("ben-bak-bort", KANA[4] - 5., KANA[6])] { p.v.push((d, v * u)); p.glid.push((d, [0., dy * u])); } }
/// benen paddlar under vattnet (0–1), svansen vajar
pub fn paddlar(p: &mut Pose, t: f64, u: f64) { for (d, f) in [("ben-fram", 0.), ("ben-bak", 0.5), ("ben-fram-bort", 0.5), ("ben-bak-bort", 0.)] { p.v.push((d, 22. * u * (TAU * (t / 0.75 + f)).sin())); } p.v.push(("svans", 5. * u * (TAU * t / 1.5).sin())); }

// ---- 3: klippan ----
/// klippan: höjden, och hur djupt under vattenlinjen dess underkant ligger
const KLIPPA_H: f64 = 160.;
const KLIPPA_D: f64 = 16.;
/// hur djupt fötterna är när uttern simmar: bara ryggen och huvudet syns
const DJUP: f64 = 82.;
/// Ryggen före klivet ligger i öppet vatten mellan klippan och fönsterkanten (Sanna 30/12: "make rygg more visable"). Uttern lutar framåt med huvudet under ytan, så att bara den runda ryggen syns: aldrig halsen utan huvud.
/// (kroppens lutning, så mycket djupare, svansen ner i vattnet, huvudets vinkel och hur långt det sänks i riggens px)
const RYGGEN: [f64; 5] = [-38., 34., 42., -12., 60.];
/// utterns väg från klippans mitt: börjar i vattnet till höger, stannar uppe, slutar i vattnet till vänster
const SIM: [f64; 3] = [402., 75., -385.];          // 75: alla fyra tassarna står på klippans platta del
/// tassarna står så här långt in på klippans ovansida
const TASS_IN: f64 = 9.;
/// klippans ovansida vid x (från mitten), i fönstrets px. Utanför klippan: långt ner
pub fn klippan_y(x: f64, k: f64) -> f64 {
    let (w, h) = (k * KLIPPA_H * KLIPPA.1, k * KLIPPA_H); let u = (x / w + 0.5) * (PROFIL.len() - 1) as f64; let n = PROFIL.len() - 1; let bot = VATTEN + KLIPPA_D * k;
    if u <= 0. { return bot - h * (1. - PROFIL[0]) + 2.6 * -u * w / n as f64; } if u >= n as f64 { return bot - h * (1. - PROFIL[n]) + 1.3 * (u - n as f64) * w / n as f64; }
    let i = u.floor() as usize; bot - h * (1. - (PROFIL[i] + (PROFIL[(i + 1).min(n)] - PROFIL[i]) * (u - i as f64)))
}
/// så högt når fötterna vid x: klippan där den är, annars simdjupet. Medelvärdet över kroppens fotlängd, så att uttern inte hackar
fn fotens_y(x: f64) -> f64 { (0..9).map(|i| klippan_y(x + 15. * (i as f64 - 4.), 1.).min(VATTEN + DJUP)).sum::<f64>() / 9. }

// ---- 4: fartyget ----
/// fartygets höjd i fönstret (med skorstenen), och underkanten bakom kajen
const BAT_H: f64 = 605.;
const BAT_Y: f64 = 792.;
/// husraderna framför kyrkan och fartyget: högra kanten när bussen har krupit klart, höjden, och där husen börjar igen
const HUS_R: f64 = -400.;
const HUS_H: f64 = 480.;
const HUS_IGEN: f64 = 720.;
/// kyrkan: höjden på kyrkan och trappan, trappans fot
const KYRKA_H: f64 = 500.;
const TRAPPA_H: f64 = 118.;
const TRAPPA_Y: f64 = 790.;
/// en rökpuff ur skorstenen: fyra mjuka vita bollar som stiger och blir större. (x, y) är skorstenens mynning, k: skalan
pub fn rokpuff<'a>(u: f64, x: f64, y: f64, k: f64) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = [(0., 0., 1.), (0.35, 14., 1.25), (0.8, -10., 1.1), (1.25, 18., 1.35)].iter().filter_map(|&(a, dx, g)| { let v = (u - a) / 2.8; if !(0. ..1.).contains(&v) { return None; } let r = k * g * (15. + 40. * mjuk(v)); let (bx, by) = (x + k * (dx + 95. * v * v), y - k * (8. + 165. * v) - 0.4 * r);
        Some(fframes::svgr!(<g opacity={0.92 * mjuk(v / 0.12) * (1. - mjuk((v - 0.55) / 0.45))}><circle cx={bx} cy={by} r={r} fill="#FDFDFA" /><circle cx={bx + 0.62 * r} cy={by + 0.28 * r} r={0.66 * r} fill="#FDFDFA" /><circle cx={bx - 0.6 * r} cy={by + 0.32 * r} r={0.6 * r} fill="#F1F2EE" /></g>)) }).collect();
    fframes::svgr!(<g>{v}</g>)
}

/// röken medan fartyget ligger där: en ny lugn puff var fjärde sekund, hela tiden (Sanna 28/12: "animate puffs from boat")
pub fn roken<'a>(t: f64, x: f64, y: f64, k: f64) -> Svgr<'a> { let u = t.rem_euclid(4.2); fframes::svgr!(<g>{rokpuff(u, x, y, k)}{rokpuff(u + 4.2, x, y, k)}</g>) }
/// raden med hus: så långt går takfoten på ett hus in över nästa, så att väggarna möts (Sanna 28/12: "polish skarv between house")
const FOG: f64 = 26.;

/// det som glider förbi före och efter stoppet: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
/// den bortre husraden får ingen egen skugga: den ligger bakom husen
pub(crate) fn vag_sak<'a>(t: f64, b: Bild, l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if b.0 == HUSRAD_LANGT.0 { bild(b, l[0], l[1], l[2], false, ctx) } else { liv_sak(t, b, l, ctx) } }
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        // staden längs kajen, med huset med pirogerna i fönstret: hus på två djup, och björkar framför skarvarna. Samma saker ses utifrån på vägen in (`helsingfors_vag::ute_saker`)
        Dopping => &[(HUSRAD_LANGT, -3520., 772., 440.), (HUSRAD_LANGT, -2540., 772., 440.), (HUSRAD_LANGT, -1560., 772., 440.), (HUSRAD, -3664., 790., 400.), (HUSRAD, -2766., 790., 400.), (LITET_HUS, -2010., 792., 330.), (HUSRAD, -1250., 790., 400.),
            (BJORK, -2330., 798., 500.), (BJORK2, -1690., 798., 470.), (TUVA, -1330., 808., 80.), (BJORKPAR, 1270., 792., 500.)],
        Kyrka => &[],
        Utter => &[(BJORK, -1310., 792., 580.), (KULLE, -1030., 806., 170.), (BJORK2, 1075., 794., 550.)],
        Bat => &[],
    }
}

impl StoppFilm {
    /// var riggens fot är (lagret), skalan och posen
    fn he_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t);
        match djur {
            Dopping => {
                let v = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let ga = fonster(t, tt.kliv[0], tt.kliv[1], 0.4);
                p.v.push(("huvud", 4. * ga * (TAU * t / 1.1).sin()));
                // tofsen vickar till i detaljbilden och reser sig på hej då
                p.v.push(("tofs", 9. * bump(t, tt.k1 + 0.7, 0.5) - 6. * bump(t, tt.k1 + 1.2, 0.4))); reser_tofsen(&mut p, fonster(t, tt.nick, tt.nick + 1.7, 0.3)); p.v.push(("huvud", 5. * (TAU * 1.7 * (t - tt.nick)).sin() * fonster(t, tt.nick + 0.3, tt.nick + 1.5, 0.25)));
                ([self.lag_x + self.stopp.kliv * (1. - v), VATTEN + 3.5 * (TAU * t / 3.1).sin()], rs, p)
            }
            Utter => {
                let kana0 = tt.k2 + KANA_0; let upp = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let u = ((t - kana0) / KANA_D).clamp(0., 1.); let ner = u * u * (1.6 - 0.6 * u);   // tar fart nerför klippan
                let ut = mjuk((t - kana0 - KANA_D) / 1.6); let x = SIM[0] + (SIM[1] - SIM[0]) * upp + (SIM[2] - SIM[1]) * (0.86 * ner + 0.14 * ut);
                let y = fotens_y(x); let vat = ((y - VATTEN) / DJUP).clamp(0., 1.);
                let mage = mjuk((t - tt.k2 - 0.15) / 0.75) * (1. - mjuk((t - kana0 - KANA_D) / 0.5)); pa_magen(&mut p, mage); paddlar(&mut p, t, vat * (1. - mage));
                let ga = (1. - vat) * fonster(t, tt.kliv[0], tt.kliv[1], 0.2); for (d, f) in [("ben-fram", 0.), ("ben-bak", 0.5), ("ben-fram-bort", 0.5), ("ben-bak-bort", 0.)] { p.v.push((d, 18. * ga * (TAU * (x / 118. + f)).sin())); }
                // skakar pälsen: huvudet först, sedan kroppen och svansen
                let skak = |a: f64| { let v = t - tt.handl - a; (TAU * 5.5 * v).sin() * fonster(v, 0.05, SKAK_D, 0.2) }; p.v.push(("huvud", 7. * skak(0.))); p.v.push(("kropp", 1.6 * skak(0.08))); p.v.push(("svans", 9. * skak(0.22)));
                let lut = ((fotens_y(x + 70.) - fotens_y(x - 70.)) / 140.).atan().to_degrees(); p.hel += lut * (0.75 + 0.25 * mage) * (1. - 0.8 * vat);
                // dyker under ett ögonblick efter kanan, och kommer upp igen. I vattnet före stoppet är bara ryggen uppe tills klivet
                let dyk = 62. * bump(t, kana0 + KANA_D - 0.12, 1.5); let rygg = 1. - mjuk((t - tt.kliv[0] + 0.1) / 1.1); p.hel += RYGGEN[0] * rygg; p.v.push(("svans", RYGGEN[2] * rygg)); p.v.push(("huvud", RYGGEN[3] * rygg)); p.glid.push(("huvud", [0., RYGGEN[4] * rygg])); p.v.push(("huvud", -7. * bump(t, tt.nick + 0.1, 1.1)));
                ([self.lag_x + x, y + TASS_IN * (1. - vat) + RYGGEN[1] * rygg + dyk + 4. * vat * (TAU * t / 1.8).sin()], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn he_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.he_lage(djur, t); if matches!(djur, Kyrka | Bat) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn he_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        // raka klipp: halvbilden på det Malin berättar om, från strax före handlingen till k2
        if djur != Bat && t >= tt.handl - 0.25 && t < tt.k2 { return match djur { Dopping => (Prov::i_bild([x + 65., VATTEN - 105.]), 2.15), Kyrka => (Prov::i_bild([x + STJARNKUPOL[0] * KYRKA_H * KYRKA.1, TRAPPA_Y - TRAPPA_H - (1. - STJARNKUPOL[1]) * KYRKA_H]), 4.2), _ => (Prov::i_bild([x + SIM[1] + 40., klippan_y(SIM[1], 1.) - 85.]), 2.2) }; }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Dopping => [x + self.stopp.kliv - 70., 540.], Kyrka => [x + BAKOM_V * self.stopp.kryp, TRAPPA_Y - TRAPPA_H - 0.86 * KYRKA_H], Utter => [x + SIM[0] - 40., VATTEN - 60.], Bat => [x + BAKOM_V * self.stopp.kryp, BAT_Y - 0.88 * BAT_H] });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], if djur == Utter { 2.6_f64 } else { 2.2 }.powf(1. - u));
        }
        if djur == Dopping { (Prov::i_bild([x + 172., VATTEN - 42.]), 3.9) } else { hel }
    }
    /// dockan i riggens px, som sth_docka (127): ytterkanten längst bak, delarna utan vit kant, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod. Ungarna är egna: `ungar`
    fn he_docka<'a>(&self, l: &Lage, p: &Pose, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let tr = |d: &str| format!("{} {}", self.rigg["kopplad"][d].as_str().map(|k| vr(k)).unwrap_or_default(), vr(d));
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| !d.starts_with("unge")).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("helsingfors-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
            if let Some(o) = self.rigg["ungars_oga"][*d].as_array() { let v = |i: usize| o[i].as_f64().unwrap(); let (x, y, r) = (v(0), v(1), v(2)); let bl = l.bl.max(0.08); ut.push(fframes::svgr!(<g transform={tr.clone()}><ellipse cx={x} cy={y} rx={r} ry={1.1 * r * bl} fill="#2B2523" /><circle cx={x - 0.33 * r} cy={y - 0.38 * r} r={0.31 * r * bl} fill="#FFFFFF" opacity="0.9" /></g>)); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// doppingens två ungar, som simmar bredvid mamman (Sanna 28/12: "have kids swim next to mama"). (x, y) är mammans vattenlinje, rs hennes skala.
    /// sen: hur långt efter varje unge är (px), nara: hur mycket närmare oss de simmar, str: den ena sträcker på halsen (0–1).
    /// kontur: bara de gula konturerna, som ritas före mamman så att de aldrig ligger på henne
    #[allow(clippy::too_many_arguments)]
    pub fn ungar<'a>(&self, t: f64, x: f64, y: f64, rs: f64, sen: [f64; 2], nara: f64, str: f64, bl: f64, gul: [f64; 2], kontur: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten"); let r = |d: &str, i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
        // (namn, åt sidan, närmare oss, storlek) i riggens px: en vid stjärten och en närmare, framför
        let v: Vec<Svgr<'a>> = [("unge-2", 560., 20., 1.2), ("unge-1", 225., 66., 1.35)].iter().enumerate().map(|(i, &(d, dx, dy, k))| {
            let s = rs * k; let f = i as f64; let dy = nara * dy; let (ux, uy) = (x + sen[i] + dx * rs, y + dy * rs + 2.4 * rs * 2.2 * (TAU * (t / (2.6 + 0.5 * f) + 0.3 * f)).sin()); let vl = r(d, 1) + 0.80 * r(d, 3); let cx = r(d, 0) + 0.5 * r(d, 2); let st = if i == 1 { str } else { 0. };
            let tr = format!("translate({ux:.2} {:.2}) scale({s:.4}) rotate({:.2}) translate({:.1} {:.1})", uy - 0.5 * UNGE_UPP * s * st, 1.8 * (TAU * (t / (2.9 + 0.4 * f) + 0.2)).sin() - 5. * st, -cx, -vl);
            let en = |d: &str| -> Svgr<'a> { ctx.get_image(&format!("helsingfors-{namn}-{d}.png")).map(|im| fframes::svgr!(<image href={im.href()} x={r(d, 0)} y={r(d, 1)} width={r(d, 2)} height={r(d, 3)} preserveAspectRatio="none" />)).into() };
            let o = &self.rigg["ungars_oga"][d]; let o = |i: usize| o[i].as_f64().unwrap(); let (ox, oy, or) = (o(0), o(1), o(2)); let b = bl.max(0.08); let id = format!("hel-{namn}-{d}"); let kant = format!("kant-{d}");
            if kontur { return if gul[0] > 0. { gulkrita::kontur(&id, vec![fframes::svgr!(<g transform={tr.clone()}>{en(&kant)}</g>)], gul[0], gul[1], [ux, uy - 90. * s], [ux - 300. * s, uy - 330. * s, 600. * s, 420. * s]) } else { Svgr::empty() }; }
            fframes::svgr!(<g>{ringar(t + 0.7 * f, ux, uy + 2., 0.44 * r(d, 2) * s, 0.9)}<clipPath id={format!("{id}-yta")}><path d={format!("M-1200 -1200H3200V{:.1}H-1200Z", y + dy * rs + 1.5)} /></clipPath><g clip-path={format!("url(#{id}-yta)")}><g transform={tr}>{en(&kant)}{en(d)}<ellipse cx={ox} cy={oy} rx={or} ry={1.1 * or * b} fill="#2B2523" /><circle cx={ox - 0.33 * or} cy={oy - 0.38 * or} r={0.31 * or * b} fill="#FFFFFF" opacity="0.9" /></g></g></g>) }).collect();
        fframes::svgr!(<g>{v}</g>)
    }
    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn he_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.he_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &format!("fri-{}", self.stopp.djur), ctx) }

    pub(crate) fn he_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| vag_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.he_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x);
        let mut l = self.lage(t); l.gul[1] = 13. / rs; l.gl = 1.;
        let docka = |id: &str, l: &Lage| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.4 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.he_docka(l, &p, id, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx); let iv = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, true, 0., ctx);
        // en rad hus med högra eller vänstra kanten på r (från stoppets mitt)
        let radw = HUS_H * HUSRAD.1; let hus = |mitt: f64| fframes::svgr!(<g>{skugga(x0 + mitt, 796., 0.5 * radw, 0.5)}{bild(HUSRAD, x0 + mitt, 798., HUS_H, false, ctx)}</g>);
        let vanster = |n: f64| hus(HUS_R - (n + 0.5) * radw + n * FOG); let hoger = |n: f64| hus(HUS_IGEN + (n + 0.5) * radw - n * FOG);
        let husen = || fframes::svgr!(<g>{vanster(2.)}{vanster(1.)}{vanster(0.)}{hoger(0.)}{hoger(1.)}</g>);
        let scen = match djur {
            Dopping => {
                // vassen på två djup: doppingen simmar mellan dem, och bara tofsen syns över de främre
                let k = self.stopp.kliv; let gom = fframes::svgr!(<g>{iv(VASS, k - 60., 808., 1.02 * VASS_H)}{i(VASS2, k - 100., 810., 0.84 * VASS_H)}{i(VASS, k - 150., 812., VASS_H)}{iv(VASS2, k + 30., 818., 0.86 * VASS_H)}{iv(VASS, k + 200., 814., 0.98 * VASS_H)}</g>);
                // ungarna simmar ur vassen strax efter mamman. Den ena sträcker på halsen när Malin berättar om dem
                let v = |a: f64| 1. - mjuk((t - tt.kliv[0] - a) / (tt.kliv[1] - tt.kliv[0] + 0.3)); let sen = [0.3, 0.55].map(|a| k * v(a) - k * (1. - mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]))));
                let str = fonster(t, tt.handl + 0.9, tt.handl + 2.1, 0.35).max(fonster(t, tt.k2 + 1.1, tt.k2 + 2.4, 0.35));
                let fagel = if syns { fframes::svgr!(<g><clipPath id="hel-yta1"><path d={format!("M-900 -900H2700V{:.1}H-900Z", VATTEN + 2.)} /></clipPath>{ringar(t, x, VATTEN + 3., 0.40 * self.stopp.hojd, 1.)}<g clip-path="url(#hel-yta1)">{self.ungar(t, x, VATTEN, rs, sen, 1., str, l.bl, [l.gul[0], l.gul[1] * rs], true, ctx)}{docka("dopping", &l)}</g>{self.ungar(t, x, VATTEN, rs, sen, 1., str, l.bl, l.gul, false, ctx)}</g>) } else { Svgr::empty() };
                fframes::svgr!(<g>{i(KULLE, VIK[0][0] + 20., 786., 150.)}{i(VASS2, k + 330., 772., 0.8 * VASS_H)}{i(VASS, k - 10., 768., 0.72 * VASS_H)}{i(KLIPPLAG, VIK[0][1] - 60., 790., 120.)}{fagel}{gom}{i(STENAR, -330., 838., 64.)}{i(KLIPPLAG, 940., 836., 120.)}</g>)
            }
            Kyrka => {
                let kx = KYRKAN.x + bakom(x0 - KYRKAN.x, KYRKAN.kryp, BAKOM_V); let g = t - tt.pop; let pop = 1. + 0.025 * bump(t, tt.pop, 0.45);
                if !(-2600. ..4600.).contains(&kx) { return fframes::svgr!(<g>{vag}</g>); }
                let form = || kyrkan(kx, TRAPPA_Y, 1., false, ctx); let ky = TRAPPA_Y - TRAPPA_H; let hh = KYRKA_H + TRAPPA_H;
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("kyrka", vec![form()], g, 14., [kx, TRAPPA_Y - hh / 2.], [kx - 420., TRAPPA_Y - hh - 50., 840., hh + 100.]) } else { Svgr::empty() };
                // staden bakom, i dis: kyrkan står bland hus och aldrig framför vattnet
                let bh = 215.; let bw = bh * HUSRAD_LANGT.1; let stad: Vec<Svgr<'a>> = (-3..3).map(|n| bild(HUSRAD_LANGT, kx + (n as f64 + 0.5) * (bw - 16.), MARK_Y + 14., bh, n % 2 == 0, ctx)).collect();
                let stjarnor: Vec<Svgr<'a>> = STJARNOR.iter().enumerate().map(|(n, q)| glimt(kx + q[0] * KYRKA_H * KYRKA.1, ky - (1. - q[1]) * KYRKA_H, 21., t - tt.handl - 0.25 - 0.75 * n as f64)).chain([glimt(kx, ky - 0.98 * KYRKA_H, 26., t - tt.vem - 1.2)]).collect();   // kulan glimmar medan bara kupolen syns
                fframes::svgr!(<g><g filter="url(#pdis)">{stad}</g>{marken(kx - 3. * bw, kx + 3. * bw, MARK_Y + 12., 923. - MARK_Y - 12., 0., ctx)}{skugga(kx, TRAPPA_Y - 1., 0.5 * TRAPPA_H * TRAPPA.1, 0.5)}<g transform={format!("translate({kx:.1} {TRAPPA_Y}) scale({pop:.4}) translate({:.1} {})", -kx, -TRAPPA_Y)}>{gul}{form()}</g>{stjarnor}{vanster(1.)}{vanster(0.)}{hoger(0.)}{i(TUVA, 470., 812., 66.)}</g>)
            }
            Utter => {
                // vattnet döljer det som är under ytan; på klippan syns hela uttern
                let kana0 = tt.k2 + KANA_0; let vat = ((q[1] - VATTEN) / DJUP).clamp(0., 1.); let ring = if vat > 0.05 && syns { ringar(t, x, VATTEN + 5., 150., vat) } else { Svgr::empty() };
                let djuret = if syns && t > tt.broms[0] - 3. { fframes::svgr!(<g><clipPath id="hel-yta3"><path d={format!("M-900 -900H2700V{:.1}H-900Z", VATTEN + 5.)} /></clipPath><g clip-path="url(#hel-yta3)">{docka("uttern", &l)}</g></g>) } else { Svgr::empty() };
                let sk = (1. - vat) * mjuk((t - tt.kliv[0]) / 0.5); let vinkel = ((fotens_y(x - x0 + 70.) - fotens_y(x - x0 - 70.)) / 140.).atan().to_degrees();
                let skug = fframes::svgr!(<g transform={format!("rotate({vinkel:.1} {x:.1} {:.1})", q[1])}><ellipse cx={x + 45.} cy={q[1] + 4.} rx="110" ry="9" fill="url(#gatskugga)" opacity={sk * (1. - vinkel.abs() / 16.).clamp(0., 1.)} /></g>);
                let kw = KLIPPA_H * KLIPPA.1; let klippa = fframes::svgr!(<g><ellipse cx={x0} cy={VATTEN + 8.} rx={0.53 * kw} ry="20" fill="#2F6E8C" opacity="0.25" />{bild(KLIPPA, x0, VATTEN + KLIPPA_D, KLIPPA_H, false, ctx)}<ellipse cx={x0} cy={VATTEN + 18.} rx={0.5 * kw} ry="8" fill="none" stroke="#E8F7FB" stroke-width="5" opacity="0.5" /></g>);
                fframes::svgr!(<g>{i(KLIPPLAG, 750., 764., 104.)}{i(BJORKPAR, 780., 700., 430.)}{i(BJORK2, -830., 792., 540.)}{klippa}{skug}{djuret}{ring}{stank(t - tt.handl, x + 40., q[1] - 0.33 * self.stopp.hojd)}{plask(t - kana0 - 0.86 * KANA_D, x - 110., VATTEN)}{i(STENAR, 190., 850., 60.)}</g>)
            }
            Bat => {
                let g = t - tt.pop; let ute = utifran(Bat, tt, t); let by = BAT_Y + 2. * (TAU * t / 5.).sin(); let m = tutar(tt.namn);
                // utifrån åker kameran i sidled (`ute_glid`): fartyget är längre bort än husen och flyttar sig mindre
                let kx = BATEN.x + if ute { BAKOM_V * (x0 - BATEN.x) } else { bakom(x0 - BATEN.x, BATEN.kryp, BAKOM_V) }; if !(-3200. ..5200.).contains(&kx) { return fframes::svgr!(<g>{vag}</g>); }
                let form = || fartyget(kx, by, BAT_H, false, ctx); let w = BAT_H * BATBILD.1; let pop = 1. + 0.012 * bump(t, tt.pop, 0.45);
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("fartyg", vec![form()], g, 16., [kx, BAT_Y - BAT_H / 2.], [kx - SKORSTEN[0] * w - 60., BAT_Y - BAT_H - 60., w + 120., BAT_H + 120.]) } else { Svgr::empty() };
                // kajen framför skrovet, så att fartyget ligger i vattnet på andra sidan
                let (topp, mynt) = (by - (1. - SKORSTEN[1]) * BAT_H, 1.05);
                // marken är samma bit som i `strand`, så den glider in med resten av stranden
                let (a, b) = marker()[2]; fframes::svgr!(<g>{roken(t, kx, topp, mynt)}{if ute { rokpuff(t - m.tut - 0.1, kx, topp, 1.5 * mynt) } else { Svgr::empty() }}<g transform={format!("translate({kx:.1} {BAT_Y}) scale({pop:.4}) translate({:.1} {})", -kx, -BAT_Y)}>{gul}{form()}</g>{marken(a - s, b - s, MARK_Y, 923. - MARK_Y, s, ctx)}{husen()}{i(TUVA, 380., 812., 70.)}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// kyrkan på sin trappa, med trappans fot på y. k: skalan (1 = i fönstret)
pub fn kyrkan<'a>(x: f64, y: f64, k: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let b = if liten { KYRKA_LITEN } else { KYRKA }; fframes::svgr!(<g>{bild(TRAPPA, x, y, TRAPPA_H * k, false, ctx)}{bild(b, x, y - TRAPPA_H * k + 3. * k, KYRKA_H * k, false, ctx)}</g>) }
/// fartyget med skorstenens mitt på x, skrovets underkant på y, h högt
pub fn fartyget<'a>(x: f64, y: f64, h: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (fil, bh) = if liten { BAT_LITEN } else { BATBILD }; let w = h * bh; if !(-w..1920. + w).contains(&x) { return Svgr::empty(); } ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - SKORSTEN[0] * w} y={y - h} width={w} height={h} preserveAspectRatio="none" />)).into() }
/// två lugna ringar runt det som flyter. r: halva bredden, a: styrkan
pub fn ringar<'a>(t: f64, x: f64, y: f64, r: f64, a: f64) -> Svgr<'a> { let v = TAU * t / 1.8; let k = r / 150.; let ko = |rx: f64, a: f64| fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={0.06 * rx} fill="none" stroke="#E8F7FB" stroke-width={5. * k.min(1.)} opacity={a} />); fframes::svgr!(<g><ellipse cx={x} cy={y + 6. * k} rx={0.94 * r} ry={0.07 * r} fill="#2F6E8C" opacity={0.24 * a} />{ko(r + 7. * k * v.sin(), 0.7 * a)}{ko(1.3 * r + 9. * k * (v - 0.8).sin(), 0.34 * a)}</g>) }
/// dropparna när uttern skakar pälsen: tre små skurar åt båda hållen. (x, y) = ryggens mitt
fn stank<'a>(u: f64, x: f64, y: f64) -> Svgr<'a> {
    if !(0. ..SKAK_D + 0.8).contains(&u) { return Svgr::empty(); }
    let d: Vec<Svgr<'a>> = (0..30).filter_map(|i| { let a = 0.1 + 0.36 * (i % 3) as f64 + 0.05 * h(i + 40); let v = u - a; if !(0. ..0.62).contains(&v) { return None; }
        let sida = if i % 2 == 0 { -1. } else { 1. }; let (vx, vy) = (sida * (70. + 250. * h(i)), -(170. + 190. * h(i + 9))); Some(crate::droppe(x + sida * 40. + 130. * (h(i + 3) - 0.5) + vx * v, y + vy * v + 480. * v * v, 5. + 5. * h(i + 21), 1.1, 0.95 * (1. - mjuk((v - 0.4) / 0.22)))) }).collect();
    fframes::svgr!(<g>{d}</g>)
}
fn h(i: i64) -> f64 { let x = ((i as f64 * 12.9898).sin() * 43758.5453).abs(); x - x.floor() }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("helsingfors-rutor.json")).expect("helsingfors-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn he_skarven_inte_i_mitten() { let mut ok = true; for f in crate::helsingfors_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn he_tiderna_gar_framat() {
        for (d, s) in [(Dopping, DOPPINGEN), (Kyrka, KYRKAN), (Utter, UTTERN), (Bat, BATEN)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
        // tyst före tutet, och Malin talar aldrig över något av tuten
        let m = tutar(tider(Bat, &BATEN).namn); assert!(m.tut - m.m43b - R43B >= 1.5 && m.m44 >= m.tut + TUT_D && m.svar >= m.m44 + R44 && m.m45 >= m.svar + SVAR_D);
    }
    /// fartyget och kyrkan syns inte förrän vid sitt eget stopp: hela bilden ligger till höger om fönstret när stoppet före slutar (fartyget: i hela fikapausen)
    #[test]
    fn he_inget_syns_i_fortid() {
        let f = crate::helsingfors_vag::stoppen();
        for (n, vanster) in [(1, 0.75 * TRAPPA_H * TRAPPA.1), (3, SKORSTEN[0] * BAT_H * BATBILD.1)] { let s = f[n].start.s0; let x0 = f[n].lag_x - s; let x = f[n].stopp.x + bakom(x0 - f[n].stopp.x, f[n].stopp.kryp, BAKOM_V) - vanster; eprintln!("{} vänsterkant {x:.0} när stoppet börjar", f[n].stopp.djur); assert!(x > 1650.); }
    }
    /// utterns fötter är aldrig inne i klippan
    #[test]
    fn he_uttern_pa_klippan() {
        let f = crate::helsingfors_vag::stoppen(); let u = &f[2];
        for i in 0..(u.t.slut * 30.) as usize { let t = i as f64 / 30.; let (q, _, _) = u.he_lage(Utter, t); let x = q[0] - u.lag_x; let yta = klippan_y(x, 1.); if yta < VATTEN - 20. { assert!(q[1] <= yta + 16., "{t:.2} x {x:.0} fot {:.0} yta {yta:.0}", q[1]); } }
    }
}
