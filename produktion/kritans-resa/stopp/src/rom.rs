//! 135 Bussen till Rom: de fyra stoppen (svalan, fontänen, hägern, Colosseum). Som paris.rs och kapstaden.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/135-bussen-till-rom/dockor/bygg.py, lagren och måtten: ../klipp-rom.py. Alla mått i fönstrets px (1640 × 923, ca 834 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 470. Colosseum finns bara till höger om `grans()` (mitt i det höga huset som bussen kör förbi efter fikapausen), så det syns inte före stopp 4.
//! Fontänen och Colosseum har klipp utifrån, som ritas av rom_vag.rs.
use crate::{bump, fonster, gulkrita, kopenhamn::{bild, krus}, mjuk, paris::{defs, liv_sak, narbild, skugga, stall, Pose}, paris_matt::Bild, paris_vag::glimt, rom_matt::*, rom_rader::*, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Svala, Fontan, Hager, Colos }
use Djur::*;

pub const ROM: Land = Land { bakgrund: "rom.jpg", nara: Some(("", 1.)), saker: &[(KRUKA.0, KRUKA.1, 0.001, 0.)], liv: Some((staden, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;
pub const MARKEN: f64 = 806.;
fn h(i: i64) -> f64 { let x = ((i as f64 * 12.9898).sin() * 43758.5453).abs(); x - x.floor() }

// ---- staden: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
const HUS_P: f64 = 0.55;
pub const HUS_Y: f64 = 738.;
/// lagrets x per stopp
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::rom_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("staden: bakgrunden hinner runt ett varv {s:.0}"); } f.map(|f| f.lag_x) }) }
/// pinjer och cypresser på gatan framför husraden, i husens fart: vid vilket stopp, x i fönstret när bussen står där, bilden, höjd
const LANGRE: [(usize, f64, Bild, f64); 6] = [(0, -2350., TRAD1, 540.), (0, -900., CYPRESS, 440.), (1, 660., TRAD1, 560.), (1, 1530., TRAD2, 520.), (2, -640., CYPRESS, 430.), (2, 1960., TRAD1, 560.)];
fn staden<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stad(t, bx, HUS_Y, ctx) }
/// husraden: två rader på åtta hus efter varandra, vägg i vägg utan glipa, från `fran` till `till` i bild (Sanna 28/12: "look more like Rome city"). x: var en av dem börjar, h: höjden
pub(crate) fn raden<'a>(x: f64, y: f64, h: f64, [fran, till]: [f64; 2], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (hb, o) = (1.045 * h, 0.05 * h); let (a, b) = (h * HUSRAD.1, hb * HUSRAD_B.1); let p = a + b - 2. * o; let n: Vec<f64> = (((fran - x) / p).floor() as i64..=((till - x) / p).floor() as i64).map(|n| x + n as f64 * p).collect();
    let en = |b: Bild, x: f64, h: f64| ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - h} width={h * b.1} height={h} preserveAspectRatio="none" />));
    fframes::svgr!(<g>{n.iter().filter_map(|x| en(HUSRAD_B, x + a - o, hb)).collect::<Vec<Svgr<'a>>>()}{n.iter().filter_map(|x| en(HUSRAD, *x, h)).collect::<Vec<Svgr<'a>>>()}</g>)
}
/// stadens siluett med kupolen, längst bort i dis. x: var en av dem börjar
pub(crate) fn siluetten<'a>(x: f64, y: f64, h: f64, [fran, till]: [f64; 2], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * SILUETT.1; let p = 0.93 * w; let v: Vec<Svgr<'a>> = (((fran - x) / p).floor() as i64..=((till - x) / p).floor() as i64).filter_map(|n| ctx.get_image(SILUETT.0).map(|im| fframes::svgr!(<image href={im.href()} x={x + n as f64 * p} y={y - h} width={w} height={h} preserveAspectRatio="none" />))).collect();
    fframes::svgr!(<g filter="url(#pdis)">{v}</g>)
}
/// trottoaren framför husen: en ljus kant och skuggan under den. k: 1 = i fönstret
pub(crate) fn trottoaren<'a>(y: f64, k: f64, [fran, till]: [f64; 2]) -> Svgr<'a> {
    let r = |dy: f64, h: f64, f: &'static str, o: f64| fframes::svgr!(<rect x={fran} y={y + dy * k} width={till - fran} height={h * k} fill={f} opacity={o} />);
    fframes::svgr!(<g>{r(-3., 17., "#F3DFBE", 1.)}{r(-3., 6., "#8A5B3C", 0.35)}{r(14., 6., "#B98A5C", 1.)}{r(20., 9., "#7A5638", 0.22)}{r(29., 9., "#7A5638", 0.10)}</g>)
}
/// en rad gatstenar i stenläggningen: ljusare platta stenar, h höga. x: var raden börjar
pub(crate) fn gatstenar<'a>(x: f64, y: f64, h: f64, [fran, till]: [f64; 2]) -> Svgr<'a> {
    let (l, p) = (3.1 * h, 4.25 * h); let d: String = (((fran - x) / p).floor() as i64..=((till - x) / p).ceil() as i64).map(|n| format!("M{:.1} {y:.1}h{l:.1}", x + n as f64 * p)).collect();
    fframes::svgr!(<path d={d} fill="none" stroke="#F3DDB8" stroke-width={h} stroke-linecap="round" opacity="0.5" />)
}
/// så brett ritas staden (bildens px): fönstret, och klippet utifrån vid Colosseum som visar mer
const VIDD: [f64; 2] = [-520., 2420.];
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit. Husen har foten på hus_y
pub fn stad<'a>(t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let k = kvall((bx - BG_FAS) / 0.15); fframes::svgr!(<g>{kvallshimmel("kvh", k, 1640., 923.)}{stad_utan_himmel(t, bx, hus_y, ctx)}</g>) }
/// samma sak för klippet utifrån, som är bredare än fönstret och har sin egen kvällshimmel
pub fn stad_utan_himmel<'a>(t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen(); let xs = [SVALAN.x, FONTANEN.x, HAGERN.x, COLOSSEUM.x]; let g = l[3] - s + grans();
    let trad: Vec<Svgr<'a>> = LANGRE.iter().map(|&(i, x, b, h)| stall(t, b, x + (l[i] - xs[i] - s) * HUS_P, hus_y + 12., h, false, 0., ctx)).collect();
    // stenläggningen: raderna närmare oss är större och glider fortare
    let sten: Vec<Svgr<'a>> = (0..9).map(|i| { let u = i as f64; let dy = 42. + 17. * u + 4.2 * u * u; let p = HUS_P + (1. - HUS_P) * dy / 108.; gatstenar(-s * p + 37. * u, hus_y + dy, 7. + 4. * u, VIDD) }).collect();
    let rad = if g < VIDD[0] { Svgr::empty() } else { let v = [VIDD[0], VIDD[1].min(g)]; fframes::svgr!(<g><clipPath id="rovanster"><rect x={v[0]} y="-20" width={(v[1] - v[0]).max(1.)} height="980" /></clipPath><g clip-path="url(#rovanster)">{siluetten(-s * 0.25 + 300., hus_y - 42., 480., v, ctx)}{raden(-s * HUS_P, hus_y, HUS_H, v, ctx)}</g></g>) };
    fframes::svgr!(<g>{defs()}{rad}{trottoaren(hus_y, 1., [VIDD[0], VIDD[1].min(g.max(VIDD[0] + 1.))])}{sten}{trad}{floden(t, l[2] - s, s, ctx)}{colosseum(l[3] - s, ctx)}{kvallsmark(kvall(s), 1640., 923.)}</g>)
}
const HUS_H: f64 = 330.;
/// ljuset blir kväll medan bussen kör från floden till Colosseum: 0 = morgon, 1 = kväll
pub fn kvall(s: f64) -> f64 { let l = lagen(); let (a, b) = (l[2] + 250., l[3] - COLOSSEUM.x - COLOSSEUM.kryp - 500.); mjuk((s - a) / (b - a)) }
/// varm, ljusgul kvällshimmel över bakgrundens blå, ner till horisonten. b × hojd: bildens storlek
pub fn kvallshimmel<'a>(id: &str, v: f64, b: f64, hojd: f64) -> Svgr<'a> {
    if v <= 0. { return Svgr::empty(); } let y = HORISONT / 923. * hojd;
    fframes::svgr!(<g opacity={v}><linearGradient id={id.to_string()} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={y}><stop offset="0" stop-color="#F6C877" stop-opacity="0.96" /><stop offset="0.6" stop-color="#FBDF9F" stop-opacity="0.96" /><stop offset="0.9" stop-color="#FDEDC2" stop-opacity="0.92" /><stop offset="1" stop-color="#FDEDC2" stop-opacity="0.35" /></linearGradient><rect x="-20" y="-20" width={b + 40.} height={y + 20.} fill={format!("url(#{id})")} /></g>)
}
fn kvallsmark<'a>(v: f64, b: f64, hojd: f64) -> Svgr<'a> { if v <= 0. { return Svgr::empty(); } let y = HORISONT / 923. * hojd; fframes::svgr!(<rect x="-800" y={y} width={b + 1800.} height={hojd - y + 400.} fill="#F2A65A" opacity={0.10 * v} />) }

// ---- floden (stopp 3), x0: hägerns plats i fönstret ----
/// stranden på andra sidan ligger precis nedanför husen, med en kaj av sten
const FLOD_O: f64 = 758.;
/// flodens kanter: [övre vänster, övre höger, nedre vänster, nedre höger]. Den bortre stranden glider som husen
fn flodkant(x0: f64) -> [f64; 4] { let m = HAGERN.x + (x0 - HAGERN.x) * HUS_P; [m - 600., m + 680., x0 - 1500., x0 + 1500.] }
fn flodform([a, b, c, d]: [f64; 4], ut: f64) -> String { let (o, n) = (FLOD_O - 0.5 * ut, 960.); format!("M{:.1} {o} L{:.1} {o} C{:.1} {:.1} {:.1} {:.1} {:.1} {n} L{:.1} {n} C{:.1} {:.1} {:.1} {:.1} {:.1} {o} Z", a - ut, b + ut, b + 90. + ut, o + 60., d - 420. + ut, o + 90., d + ut, c - ut, c + 420. - ut, o + 90., a - 90. - ut, o + 60., a - ut) }
fn floden<'a>(t: f64, x0: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = flodkant(x0); let (m, bw) = ((k[0] + k[1]) / 2., k[1] - k[0] + 140.);
    if k[1].max(k[3]) + 700. < VIDD[0] || k[0].min(k[2]) - 700. > VIDD[1] { return Svgr::empty(); }   // långt utanför bild med bron och träden: de glider alltid in från kanten (Sanna 28/12: "assets show suddently")
    let bh = bw / BRON.1; let by = FLOD_O + 18.;
    let bro = |v: bool| if v { fframes::svgr!(<g transform={format!("translate(0 {:.1}) scale(1 -0.4)", 1.4 * by)}>{bild(BRON, m, by, bh, false, ctx)}</g>) } else { bild(BRON, m, by, bh, false, ctx) };
    let trad = |b: Bild, x: f64, dy: f64, h: f64| stall(t, b, x, FLOD_O + dy, h, false, 0., ctx);
    fframes::svgr!(<g><linearGradient id="roflod" gradientUnits="userSpaceOnUse" x1="0" y1={FLOD_O} x2="0" y2="923"><stop offset="0" stop-color="#7FC0B4" /><stop offset="0.45" stop-color="#5FAE9F" /><stop offset="1" stop-color="#489486" /></linearGradient>
        <clipPath id="roflodk"><path d={flodform(k, 0.)} /></clipPath>
        <path d={flodform(k, 30.)} fill="#F3DFBE" /><path d={flodform(k, 12.)} fill="#A87C52" /><path d={flodform(k, 0.)} fill="url(#roflod)" />
        <g clip-path="url(#roflodk)"><rect x={VIDD[0]} y={FLOD_O} width={VIDD[1] - VIDD[0]} height="9" fill="#2F6B60" opacity="0.35" /><g opacity="0.22">{bro(true)}</g>{krus(t, s * 0.8, FLOD_O + 20., 923., 1640., 0.9)}</g>
        {trad(CYPRESS, k[0] - 230., 4., 400.)}{trad(TRAD2, k[0] - 420., 8., 520.)}{trad(CYPRESS, k[1] + 200., 4., 420.)}{bro(false)}</g>)
}

// ---- Colosseum (stopp 4), x0: stoppets plats i fönstret ----
/// det höga husets högra kant, från stoppets mitt: utanför fönstret under hela stopp 3, och utanför åt vänster när bussen har bromsat
const HOGT_R: f64 = -2290.;
const HOGT_H: f64 = 1010.;
/// höger om den här linjen (mitt i det höga huset) finns Colosseum
fn grans() -> f64 { HOGT_R - 0.5 * HOGT_H * HOGA_HUS.1 }
/// Colosseums mitt, fot och bredd i fönstret, och så fort det glider
pub const COL: [f64; 3] = [1010., 742., 1180.];
/// det som syns bakom och bredvid Colosseum står på samma plats i fönstret och i klippet utifrån
const COL_P: f64 = 0.06;
fn col_x(x0: f64) -> f64 { COL[0] + (x0 - COLOSSEUM.x) * COL_P }
fn colosseum<'a>(x0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let g = x0 + grans(); if g > VIDD[1] { return Svgr::empty(); } let x = col_x(x0); let hh = COL[2] / COLOS.1;
    fframes::svgr!(<g><clipPath id="rostad"><rect x={g} y="-20" width={(2600. - g).max(1.)} height="980" /></clipPath><g clip-path="url(#rostad)">{siluetten(x - 2050., COL[1] - 40., 470., VIDD, ctx)}{raden(x - 1720., COL[1] - 22., 270., VIDD, ctx)}{trottoaren(COL[1] - 22., 0.8, VIDD)}{skugga(x, COL[1] - 4., 0.54 * COL[2], 1.)}{bild(COLOS, x, COL[1], hh, false, ctx)}</g></g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Rom(Svala), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// svalan: x är boets mitt. fot = tassarna
pub const SVALAN: Stopp = Stopp { djur: "svala", rigg: include_str!("../../../../avsnitt/135-bussen-till-rom/dockor/svala/svala-rigg.json"), hojd: SVALA_H, fot: SVALA_FOT, nos_x: 60., x: 1010.,
    kliv_d: 1.9, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// fontänen: x är mitten när bussen rullat klart
pub const FONTANEN: Stopp = Stopp { djur: "fontan", x: 1080., kliv_d: 2.6, kryp: 560., handling: Handling::Rom(Fontan), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// hägern: kliver fram under grenen åt vänster. fot = mitt emellan fötterna
pub const HAGERN: Stopp = Stopp { djur: "hager", rigg: include_str!("../../../../avsnitt/135-bussen-till-rom/dockor/hager/hager-rigg.json"), hojd: HAGER_H, fot: HAGER_FOT, nos_x: 60., x: 1010.,
    kliv: 430., kliv_d: 2.3, handling: Handling::Rom(Hager), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 41, 42, 43, 46, 47 (44 och 45 i klippet utifrån, se `Flock`)
pub const COLOSSEUM: Stopp = Stopp { djur: "colosseum", x: 1200., kliv_d: 3.2, kryp: 1000., handling: Handling::Rom(Colos), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

/// det stora ögonblickets tider: ut till Colosseum, 42, 43, fåglarna kommer, 44, 45, in till bussen igen
#[derive(Clone, Copy)]
pub struct Flock { pub ut: f64, pub m42: f64, pub m43: f64, pub kommer: f64, pub m44: f64, pub m45: f64, pub inn: f64 }
/// så lång tid tar flockens dans tills den är rund
pub const FLOCK_D: f64 = 6.4;
pub fn flock(namn: f64) -> Flock { let ut = namn + R41 + 1.2; let m42 = ut + 0.8; let m43 = m42 + R42 + 0.8; let kommer = m43 + R43 + 0.6; let m44 = kommer + 1.; let m45 = (m44 + R44 + 1.6).max(kommer + FLOCK_D + 0.2); Flock { ut, m42, m43, kommer, m44, m45, inn: m45 + R45 + 1.6 } }
/// regnbågen: från, och hur länge den växer. rad: när rad 15 börjar
pub fn regnbage_tid(tt: &Tider) -> [f64; 2] { [tt.m_harm + 0.62 * R15, 1.3] }
/// klippen utifrån: torget med fontänen, och hela Colosseum
pub(crate) fn utifran(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; match djur { Fontan => t >= tt.k2 && t < tt.k3, Colos => { let m = flock(tt.namn); t >= m.ut && t < m.inn } _ => false } }

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let mut t = Tider::ny(&stopp.repliker, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        Svala => { let a = t.handl + FLYKT.max(0.6 + R07 + 0.6) + 0.45; let rad = a + TRYCK[0] + 0.55; let b = (rad + R08).max(a + TRYCK[1] + 0.6) + 0.8; narbild(&mut t, a, rad, b, b + 0.4); }
        Fontan => { let a = t.m_handl + R14 + 1.1; let rad = a + 0.9; let b = rad + R15 + 1.7; narbild(&mut t, a, rad, b, b + 0.5); }
        Hager => { let a = t.m_handl + R20 + 1.5; let rad = a + HUGG_D[0] + HUGG_D[1] + HUGG_D[2] + 0.35; let b = rad + R21 + 1.4; narbild(&mut t, a, rad, b, b + 0.4); }          // k2 = hugget
        Colos => {
            t.kliv = [t.vem + R40 + 0.2, t.vem + R40 + 0.2 + stopp.kliv_d]; t.pop = t.kliv[1] + 0.3; t.namn = t.pop + 0.4; let m = flock(t.namn);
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
        Svala => Pose { v: vec![("huvud", 2.5 * s(3.1, 0.)), ("stjart", 3. * s(2.4, 0.3)), ("vinge", 1. * s(2.7, 0.2))], ..Default::default() },
        Hager => Pose { v: vec![("hals", 1.2 * s(4.4, 0.)), ("huvud", 1.6 * s(4.4, 0.25)), ("vinge", 0.8 * s(3.6, 0.2))], ..Default::default() },
        _ => Pose::default(),
    }
}

// ---- dockan ----
/// delarna som en del sitter fast i, utifrån och in: hägerns hals följer kroppen, huvudet följer halsen (den raka när den hugger)
fn kedja(rigg: &str, d: &str, ut: bool) -> &'static [&'static str] {
    match (rigg, d) { ("hager", "vinge" | "stjart" | "hals" | "hals-ut") => &["kropp"], ("hager", "huvud") => if ut { &["kropp", "hals-ut", "="] } else { &["kropp", "hals"] }, _ => &[] }
}
/// delar som inte ritas: svalans hopfällda eller utfällda vingar, hägerns böjda eller raka hals
fn dold(rigg: &str, d: &str, ut: bool) -> bool { match (rigg, d) { ("svala", "vinge") | ("hager", "hals") => ut, ("svala", "vinge-ut" | "vinge-ut-bort") | ("hager", "hals-ut") => !ut, _ => false } }
/// matris [a b c d e f] som i SVG
type M = [f64; 6];
fn mul(p: M, q: M) -> M { [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]] }
fn kring(g: f64, c: [f64; 2], dx: [f64; 2], sy: f64) -> M { let (s, k) = g.to_radians().sin_cos(); let m = [k, s, -s * sy, k * sy, 0., 0.]; [m[0], m[1], m[2], m[3], c[0] + dx[0] - m[0] * c[0] - m[2] * c[1], c[1] + dx[1] - m[1] * c[0] - m[3] * c[1]] }
/// utfälld eller sträckt (0/1), och vingarnas slag: 1 = helt upplyfta, mot 0 = vågrätt
#[derive(Clone, Copy, Default)]
pub struct Form { pub ut: bool, pub slag: f64 }

impl StoppFilm {
    fn ro_m(&self, p: &Pose, f: Form, d: &str) -> M {
        let rigg = self.stopp.djur.trim_end_matches("liten");
        let vr = |d: &str| kring(p.g(d), [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])], p.dx(d), if d.starts_with("vinge-ut") { f.slag } else { 1. });
        let hel = kring(p.hel, p.kring, [0., 0.], 1.);
        let m = kedja(rigg, d, f.ut).iter().fold(hel, |m, k| mul(m, if *k == "=" { [1., 0., 0., 1., HAGER_SPETS[0] - self.rv(&["delar", "huvud", "vridpunkt", "0"]), HAGER_SPETS[1] - self.rv(&["delar", "huvud", "vridpunkt", "1"])] } else { vr(k) }));
        mul(m, vr(d))
    }
    /// en punkt på en del (riggens px i vila) där den hamnar i posen
    pub fn ro_pkt(&self, p: &Pose, f: Form, d: &str, q: [f64; 2]) -> [f64; 2] { let m = self.ro_m(p, f, d); [m[0] * q[0] + m[2] * q[1] + m[4], m[1] * q[0] + m[3] * q[1] + m[5]] }
    /// dockan i riggens px, som ka_docka (132): ytterkanten längst bak, delarna utan vit kant, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod
    fn ro_docka<'a>(&self, l: &Lage, p: &Pose, f: Form, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten"); let m = |d: &str| { let m = self.ro_m(p, f, d); format!("matrix({:.5} {:.5} {:.5} {:.5} {:.3} {:.3})", m[0], m[1], m[2], m[3], m[4], m[5]) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| !dold(rigg, d, f.ut)).map(|d| (d, m(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("rom-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g>{ut}</g>)
    }
    /// djuret för sig, i fikan och slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn ro_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, f: Form, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.ro_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, f, &format!("fri-{}{id}", self.stopp.djur), ctx) }
}

// ---- 1: svalan ----
/// väggen med taket: bildens höjd, var överkanten ligger, och boet: rand (y där tassarna står), bredd. Takkanten: TAK_KANT (del av höjden)
const VAGG_H: f64 = 930.; const VAGG_Y: f64 = -70.; const VAGG_DX: f64 = 40.;
pub const BO_Y: f64 = 402.; const BO_W: f64 = 250.;
/// tassarnas plats nere i boet, från boets mitt och BO_Y: benen och magen göms av boets främre kant, och näbben når den vänstra kanten (Sanna 28/12: "place bird INSIDE nest not behind")
const KANT: [f64; 2] = [48., 28.];
/// flykten: ut ur bild, tomt bo, in från höger, landar (s efter handlingen)
const UT: [f64; 2] = [0.38, 2.5]; const IN: [f64; 2] = [3.5, 5.6]; pub const FLYKT: f64 = 5.6;
/// de två trycken med lerklumpen (s efter klippet till närbilden)
pub const TRYCK: [f64; 2] = [0.45, 1.15];
fn bez(u: f64, p: [[f64; 2]; 4]) -> ([f64; 2], [f64; 2]) { let v = 1. - u; let f = |i: usize| (v * v * v * p[0][i] + 3. * v * v * u * p[1][i] + 3. * v * u * u * p[2][i] + u * u * u * p[3][i], 3. * (v * v * (p[1][i] - p[0][i]) + 2. * v * u * (p[2][i] - p[1][i]) + u * u * (p[3][i] - p[2][i]))); let (x, y) = (f(0), f(1)); ([x.0, y.0], [x.1, y.1]) }
/// svalans läge i flykten, från boets kant: (plats, lutning, vingarna). None = utanför bild. u: s efter handlingen
fn flykt(u: f64) -> Option<([f64; 2], f64, Form)> {
    // lutningen följer banan, men dämpad: nosen pekar alltid åt vänster
    let lut = |d: [f64; 2]| (-d[1]).atan2(-d[0]).to_degrees().clamp(-24., 24.);
    if u < UT[0] { return Some(([0., 7. * bump(u, 0., UT[0])], 0., Form { ut: false, slag: 1. })); }
    if u < UT[1] {
        let v = (u - UT[0]) / (UT[1] - UT[0]); let (p, d) = bez(0.25 * v + 0.75 * v * v, [[0., 0.], [20., -170.], [-420., -130.], [-1420., -230.]]); let e = mjuk((u - UT[0]) / 0.35);
        let flax = fonster(u, UT[0], UT[0] + 1.0, 0.25); return Some((p, 0.7 * lut(d) * e, Form { ut: true, slag: 0.9 - 0.42 * flax * (0.5 - 0.5 * (TAU * 2.9 * (u - UT[0])).cos()) }));
    }
    if u < IN[0] { return None; }
    if u < IN[1] {
        let v = (u - IN[0]) / (IN[1] - IN[0]); let (p, d) = bez(1.75 * v - 0.75 * v * v, [[1060., -90.], [520., -130.], [70., -150.], [0., 0.]]); let e = 1. - mjuk((v - 0.8) / 0.2);
        let flax = fonster(u, IN[1] - 0.95, IN[1] - 0.05, 0.2); return Some((p, 0.7 * lut(d) * e, Form { ut: v < 0.985, slag: 0.92 - 0.42 * flax * (0.5 - 0.5 * (TAU * 2.9 * (u - IN[1])).cos()) }));
    }
    Some(([0., 6. * bump(u, IN[1], 0.3)], 0., Form { ut: false, slag: 1. }))
}
/// lerklumpen: en liten knölig boll med mitten på (x, y), r stor
pub fn lera<'a>(x: f64, y: f64, r: f64) -> Svgr<'a> { fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({r:.3})")}><path d="M-1 0.1 Q-1.05 -0.7 -0.35 -0.85 Q0.3 -1.1 0.8 -0.6 Q1.2 0 0.8 0.6 Q0.2 1.05 -0.45 0.85 Q-0.95 0.7 -1 0.1 Z" fill="#8F6B4C" /><path d="M-0.7 -0.1 Q-0.6 -0.6 0 -0.65" fill="none" stroke="#B08C69" stroke-width="0.28" stroke-linecap="round" /></g>) }

// ---- 2: fontänen ----
/// fontänen står på torget framför husen och glider precis som de
const FONT_W: f64 = 560.; const FONT_Y: f64 = 760.; const FONT_P: f64 = HUS_P;
/// muren står närmast bussen och glider därför fortare: högra änden när fontänen är gömd, så fort den glider, foten, höjden. Den är borta åt vänster när bussen har rullat klart
const MUR_R: f64 = 1670.; const MUR_P: f64 = 3.05; const MUR_Y: f64 = 850.; const MUR_H: f64 = 400.;
fn font_x(x0: f64) -> f64 { let d = x0 - FONTANEN.x; FONTANEN.x + d * FONT_P }
/// mittstrålen: 1 = som vanligt, 2 = dubbelt så hög
pub(crate) fn stiger(tt: &Tider, t: f64) -> f64 { 1. + mjuk((t - tt.handl - 0.1) / 1.2) * (1. - 0.6 * mjuk((t - tt.k3 - 0.3) / 1.2)) }
/// fontänens vatten. (x, y): fontänens fot, w: dess bredd, st: mittstrålens höjd (1 = vanlig). Vattnet faller alltid ner i nästa skål
pub fn vattnet<'a>(t: f64, x: f64, y: f64, w: f64, st: f64) -> Svgr<'a> {
    let hh = w / FONTAN.1; let k = w / 520.; let sk = |i: usize| (y - hh * (1. - SKAL[i][0]), w * SKAL[i][1]); let topp = y - hh; let mitt = 0.34 * hh * st * (1. + 0.03 * (TAU * t / 0.9).sin());
    // strålarna: (från, topp, till). Mittstrålen delar sig och faller i den översta skålen, och varje skål rinner över i nästa
    let mut linjer: Vec<([f64; 2], f64, [f64; 2], f64)> = vec![]; let (y0, r0) = sk(0); let (y1, r1) = sk(1); let (y2, r2) = sk(2);
    for s in [-1., 1.] { for f in [0.35, 0.72] { linjer.push(([x, topp - 0.2 * mitt], mitt * (1.05 - 0.22 * f), [x + s * r0 * f, y0], 0.85)); }
        for (f, g) in [(0.97, 0.55), (0.90, 0.40)] { linjer.push(([x + s * r0 * f, y0], 5. * k, [x + s * (r0 + (r1 - r0) * g), y1], 1.)); }
        for (f, g) in [(0.98, 0.52), (0.93, 0.38), (0.84, 0.22)] { linjer.push(([x + s * r1 * f, y1], 6. * k, [x + s * (r1 + (r2 - r1) * g), y2], 1.)); } }
    let pkt = |&(a, upp, b, _): &([f64; 2], f64, [f64; 2], f64), u: f64| { let g = 2. * (2. * upp + (b[1] - a[1]) + 2. * (upp * (upp + b[1] - a[1])).max(0.).sqrt()); let v = (2. * g * upp).sqrt(); [a[0] + (b[0] - a[0]) * u, a[1] - v * u + 0.5 * g * u * u] };
    let d = |q: &([f64; 2], f64, [f64; 2], f64)| (0..=14).map(|i| { let p = pkt(q, i as f64 / 14.); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, p[0], p[1]) }).collect::<String>();
    let alla: String = linjer.iter().map(&d).collect(); let ror = format!("M{x:.1} {topp:.1} L{x:.1} {:.1}", topp - mitt);
    let dropp: Vec<Svgr<'a>> = (0..linjer.len() * 3).map(|i| { let q = &linjer[i % linjer.len()]; let u = (t / (0.75 + 0.35 * q.3) + 0.618 * i as f64).fract(); let p = pkt(q, u); fframes::svgr!(<circle cx={p[0] + 5. * k * (h(i as i64) - 0.5)} cy={p[1]} r={k * (3. + 2.2 * h(i as i64 + 40))} fill="#FFFFFF" opacity="0.95" />) }).collect();
    // vattenytan: en tunn hinna i mellersta skålen, och bassängen runt om pelaren (pelarens halva bredd 0.062 w)
    let (c, ry) = (0.062 * w, 0.028 * w); let a0 = (c / r2).asin(); let bas: String = (0..=48).map(|i| { let a = a0 + (TAU - 2. * a0) * i as f64 / 48.; format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, x + r2 * a.sin(), y2 - ry * a.cos()) }).collect::<String>() + &format!("L{:.1} {:.1} L{:.1} {:.1} Z", x - c, y2 + 0.85 * ry, x + c, y2 + 0.85 * ry);
    let yta = fframes::svgr!(<g><ellipse cx={x} cy={y1} rx={0.93 * r1} ry={3.5 * k} fill="#D8F0F8" opacity="0.9" /><path d={bas} fill="#9FD3E8" /></g>);
    fframes::svgr!(<g>{yta}<path d={alla.clone()} fill="none" stroke="#86C1DB" stroke-width={9.5 * k} stroke-linecap="round" stroke-linejoin="round" opacity="0.8" /><path d={ror.clone()} fill="none" stroke="#86C1DB" stroke-width={15. * k} stroke-linecap="round" /><path d={alla} fill="none" stroke="#EEF9FD" stroke-width={5.5 * k} stroke-linecap="round" stroke-linejoin="round" /><path d={ror} fill="none" stroke="#F6FCFE" stroke-width={9. * k} stroke-linecap="round" />
        <ellipse cx={x} cy={topp - mitt} rx={11. * k} ry={9. * k} fill="#F6FCFE" />{dropp}</g>)
}
/// solglittret över strålarna
fn glitter<'a>(t: f64, x: f64, y: f64, w: f64, hh: f64) -> Svgr<'a> { let g: Vec<Svgr<'a>> = (0..5).map(|i| { let p = 2.3; let q = t / p + 0.2 * i as f64; let n = q.floor() as i64 * 7 + i; glimt(x + w * (h(n) - 0.5), y - hh * h(n + 3), 20. + 12. * h(n + 9), q.fract() * p) }).collect(); fframes::svgr!(<g>{g}</g>) }
/// regnbågen i stänket: fem mjuka band som växer från vänster till höger. v: 0–1
pub fn regnbage<'a>(x: f64, y: f64, r: f64, v: f64) -> Svgr<'a> {
    if v <= 0. { return Svgr::empty(); }
    let band: Vec<Svgr<'a>> = ["#EF7F74", "#F6B25F", "#F7E07A", "#8CCB8A", "#7DB7E8", "#A99AE0"].iter().enumerate().map(|(i, f)| { let rr = r * (1. - 0.052 * i as f64); let n = 40; let d: String = (0..=n).map(|j| { let a = PI - PI * v * j as f64 / n as f64; format!("{}{:.1} {:.1}", if j == 0 { "M" } else { "L" }, x + rr * a.cos(), y - rr * a.sin()) }).collect(); fframes::svgr!(<path d={d} fill="none" stroke={*f} stroke-width={0.056 * r} />) }).collect();
    fframes::svgr!(<g opacity={0.82 * mjuk(v * 3.)}><mask id="robage" maskUnits="userSpaceOnUse" x={x - 1.2 * r} y={y - 1.2 * r} width={2.4 * r} height={1.3 * r}><linearGradient id="robagt" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stop-color="#FFFFFF" /><stop offset="0.92" stop-color="#000000" /></linearGradient><rect x={x - 1.2 * r} y={y - 1.2 * r} width={2.4 * r} height={1.3 * r} fill="url(#robagt)" /></mask><g mask="url(#robage)">{band}</g></g>)
}

// ---- 3: hägern ----
/// vattenytan där hägern står: fötterna är under den
pub const VATTEN_Y: f64 = 786.; const HAGER_Y: f64 = 846.;
/// hugget: ner, kvar i vattnet, upp (s)
pub const HUGG_D: [f64; 3] = [0.15, 0.12, 0.5];
/// 0 = står och väntar, 1 = näbben i vattnet. u: s efter hugget börjar
fn hugg(u: f64) -> f64 { if u < 0. { 0. } else if u < HUGG_D[0] { (u / HUGG_D[0]).powi(2) } else { 1. - mjuk((u - HUGG_D[0] - HUGG_D[1]) / HUGG_D[2]) } }
/// kroppen, halsen och huvudet i hugget (matt.json: HUGG). Den raka halsen byts in medan det går fort
pub fn hugger(p: &mut Pose, v: f64) -> Form { let ut = v > 0.45; p.v.push(("kropp", HUGG[0] * v)); if ut { p.v.push(("hals-ut", HUGG[1] * (1. - v))); p.v.push(("huvud", HUGG[2] * v)); } else { p.v.push(("hals", HUGG[3] * v)); p.v.push(("huvud", HUGG[4] * v)); } Form { ut, slag: 1. } }
/// två långa, sakta steg. strack: hur långt den gått, benet som är i luften böjs fram
fn gar(p: &mut Pose, strack: f64, a: f64) -> [f64; 2] { let f = strack / STEG; let q = (PI * f).sin(); let v = 19.; p.v.push(("ben", v * q * a)); p.v.push(("ben-bort", -v * q * a)); let c = (PI * f).cos(); let lyft = [26. * c.max(0.) * a, 26. * (-c).max(0.) * a]; p.glid.push(("ben", [0., -lyft[0]])); p.glid.push(("ben-bort", [0., -lyft[1]])); p.v.push(("hals", 3.5 * (TAU * f).sin() * a)); lyft }
const STEG: f64 = 215.;
/// ringar i vattnet runt ett ben
pub fn benring<'a>(t: f64, x: f64, y: f64, k: f64) -> Svgr<'a> { let r: Vec<Svgr<'a>> = (0..2).map(|i| { let u = (t / 2.6 + 0.5 * i as f64).fract(); fframes::svgr!(<ellipse cx={x} cy={y} rx={k * (15. + 30. * u)} ry={k * (3.5 + 6.5 * u)} fill="none" stroke="#F2FAF5" stroke-width={2.6 * k} opacity={0.8 * (PI * u).sin()} />) }).collect(); fframes::svgr!(<g><ellipse cx={x} cy={y} rx={13. * k} ry={3.4 * k} fill="#4F8871" opacity="0.4" />{r}</g>) }
/// plums: ringar och små droppar där näbben eller foten går i. u: s sedan det nådde ytan
pub fn plums<'a>(u: f64, x: f64, y: f64, k: f64) -> Svgr<'a> {
    if !(0. ..1.2).contains(&u) { return Svgr::empty(); }
    let r: Vec<Svgr<'a>> = (0..2).map(|i| { let v = (u - 0.16 * i as f64) / 1.; if !(0. ..1.).contains(&v) { return Svgr::empty(); } fframes::svgr!(<ellipse cx={x} cy={y} rx={k * (20. + 60. * v)} ry={k * (5. + 13. * v)} fill="none" stroke="#F2FAF5" stroke-width={3.6 * k} opacity={0.85 * (1. - v)} />) }).collect();
    let d: Vec<Svgr<'a>> = (0..6).map(|i| { let f = i as f64; let v = u / (0.42 + 0.1 * h(i)); if v >= 1. { return Svgr::empty(); } let a = (f - 2.5) / 2.5; fframes::svgr!(<circle cx={x + k * 46. * a * v} cy={y - k * (150. - 70. * a * a) * v * (1. - v)} r={k * (5. - 1.8 * v)} fill="#EEF9F3" stroke="#8CC0A8" stroke-width={1.3 * k} />) }).collect();
    fframes::svgr!(<g>{r}{d}</g>)
}

// ---- 4: fåglarna ----
/// fåglarnas moln: ett fyrtiotal små fåglar som rör sig sakta som en enda form. u: s sedan de kom, c: mitten där de samlas, rx: formens halva bredd. De kommer upp bakom kanten (y0)
pub fn faglarna<'a>(u: f64, c: [f64; 2], rx: f64, y0: f64) -> Svgr<'a> {
    if u <= 0. { return Svgr::empty(); }
    // formen: lång och låg, smal i mitten, och sist rund
    let (midja, rund) = (fonster(u, 2.4, 4.4, 0.9), mjuk((u - 4.5) / 1.7)); let bred = 1. - 0.46 * rund + 0.12 * midja; let hog = 0.30 + 0.20 * rund + 0.05 * midja;
    let mitt = [c[0] + 0.34 * rx * (TAU * u / 9. - 0.9).sin(), c[1] + 0.10 * rx * (TAU * u / 6.5).sin()]; let vrid = (-11. * (TAU * u / 8.).sin() * (1. - rund)).to_radians();
    let n = 42;
    let ut: Vec<Svgr<'a>> = (0..n).map(|i| {
        // jämnt utspridda i en rund skiva (solrosens spiral) som vrider sig mycket sakta
        let f = i as f64; let r = ((f + 0.5) / n as f64).sqrt(); let a = 2.39996 * f + 0.32 * u; let (x, y) = (r * a.cos(), r * a.sin());
        let y = y * (1. - 0.72 * midja * (1. - (x.abs() * 1.5).min(1.).powi(2))); let vag = 0.10 * (1. - rund) * (3.2 * x - 1.7 * u).sin();
        let (x, y) = (x * bred * rx, (y * hog + vag) * rx); let (x, y) = (x * vrid.cos() - y * vrid.sin(), x * vrid.sin() + y * vrid.cos());
        // de kommer en efter en upp bakom kanten, från höger, på 1,9 s
        let e = mjuk((u - 1.1 * h(i as i64 * 3 + 1)) / 1.9); let fran = [c[0] + rx * (0.9 + 0.5 * h(i as i64 + 9)), y0 + 70. + 60. * h(i as i64 + 17)];
        let (px, py) = (fran[0] + (mitt[0] + x - fran[0]) * e, fran[1] + (mitt[1] + y - fran[1]) * mjuk(e * 1.15) - 26. * (PI * e).sin());
        let s = 0.0225 * rx * (0.88 + 0.3 * h(i as i64 + 5)); let v = (TAU * (u * 2.3 + h(i as i64 + 2))).sin() * 0.6 + 0.25;
        fframes::svgr!(<path transform={format!("translate({px:.1} {py:.1}) scale({s:.3})")} d={format!("M-1.5 {:.2} Q-0.7 {:.2} -0.12 -0.12 Q0 -0.3 0.12 -0.12 Q0.7 {:.2} 1.5 {:.2} Q0.8 {:.2} 0.22 0.28 Q0 0.62 -0.22 0.28 Q-0.8 {:.2} -1.5 {:.2} Z", -0.9 * v, -0.75 * v - 0.2, -0.75 * v - 0.2, -0.9 * v, -0.2 * v + 0.1, -0.2 * v + 0.1, -0.9 * v)} fill="#4A4B5E" />)
    }).collect();
    fframes::svgr!(<g>{ut}</g>)
}

/// det som glider förbi före och efter stoppet: x från stoppets plats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        // apelsinträden och krukorna vid vägen in
        Svala => &[(APELSIN, -2700., 802., 380.), (KRUKA, -2330., 808., 150.), (APELSIN, -1560., 802., 390.), (KRUKA, -1190., 808., 150.), (APELSIN, 1230., 802., 390.)],
        Fontan => &[(KRUKA, 440., 816., 160.), (APELSIN, 900., 804., 390.)],
        Hager => &[],
        Colos => &[],
    }
}

/// glasskiosken står framför det höga huset, där bussen stannar till fikapausen, från Colosseums plats. Kafémannen vinkar en enda gång, när hela kiosken syns, 1,4 s in i pausen (på Colosseums klocka)
const KIOSK_X: f64 = -2431.;
const VINK: f64 = 1.4 - crate::rom_vag::FIKA[0];
/// kioskens fönster (vänster, topp, höger, disken), och glassens mitt, fot och höjd på disken, i delar av kioskens ruta
const LUCKA: [f64; 4] = [0.188, 0.352, 0.821, 0.722];
pub(crate) const PA_DISKEN: [f64; 3] = [0.70, 0.752, 0.24];
/// kiosken där kafémannen säljer glass (som washington::kiosken). vink: när han vinkar, en gång. mat: glassen på disken; i återblicken ritas den för sig (slut_rom.rs)
#[allow(clippy::too_many_arguments)]
pub(crate) fn kiosken<'a>(id: &str, t: f64, vink: f64, x: f64, y: f64, h: f64, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KIOSK.1; if !(-300. - w..2300. + w).contains(&x) { return Svgr::empty(); } let p = |a: f64, b: f64| (x + (a - 0.5) * w, y - (1. - b) * h); let [v, topp, ho, disk] = LUCKA;
    let k = 0.00078 * h; let (mx, dy) = p(0.36, disk); let ((x0, y0), (x1, _)) = (p(v, topp), p(ho, topp)); let [bx, by, bh] = PA_DISKEN; let (px, py) = p(bx, by);
    let han = crate::kopenhamn::i_fonstret_av(Some(KAFEMAN), id, if (0. ..6.).contains(&(t - vink)) { t - vink } else { t.rem_euclid(9.) + 1800. }, mx + 126. * k, dy + 235. * k, 1341. * k, false, false, ctx);
    let fat = if mat { fframes::svgr!(<g><ellipse cx={px} cy={py - 2.} rx={0.42 * bh * h * GLASSEN_LITEN.1} ry={0.012 * h} fill="#7A4A18" opacity="0.35" />{bild(GLASSEN_LITEN, px, py, bh * h, false, ctx)}</g>) } else { Svgr::empty() };
    fframes::svgr!(<g>{skugga(x, y - 2., 0.5 * w, 1.)}{stall(t, KIOSK, x, y, h, false, 0., ctx)}<clipPath id={format!("{id}-lucka")}><rect x={x0} y={y0} width={x1 - x0} height={dy - y0} /></clipPath><g clip-path={format!("url(#{id}-lucka)")}>{han}</g>{fat}</g>)
}

impl StoppFilm {
    /// var riggens fot är (lagret), skalan, posen och formen. None = utanför bild (svalan i flykten)
    fn ro_lage(&self, djur: Djur, t: f64) -> Option<([f64; 2], f64, Pose, Form)> {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t); p.kring = self.stopp.fot; let hel = Form { ut: false, slag: 1. };
        match djur {
            Svala => {
                // i boet: huvudet nere, stjärten rakt upp. Vickar, och kliver upp på kanten med ett litet hopp
                let u = ((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])).clamp(0., 1.); let v = mjuk((u - 0.10) / 0.62);
                p.hel += BOET[2] * (1. - v); p.v.push(("stjart", 13. * (TAU * 1.5 * (t - tt.vem)).sin() * fonster(t, tt.k1 + 0.5, tt.kliv[0] + 0.3, 0.3)));
                // djupt i boet vrider den upp nosen, sedan reser den sig: huvudet och stjärten kommer upp innanför randen
                let mut q = [self.lag_x + BOET[0] + 78. * mjuk(u / 0.30) - (BOET[0] + 78. - KANT[0]) * mjuk((u - 0.42) / 0.3), BO_Y + BOET[1] + 24. * mjuk(u / 0.24) - (BOET[1] + 24. - KANT[1]) * mjuk((u - 0.26) / 0.50) - 28. * bump(u, 0.70, 0.30)];
                p.v.push(("stjart", 12. * (TAU * 2.2 * (t - tt.nick)).sin() * fonster(t, tt.nick, tt.nick + 1.3, 0.2)));
                let mut f = hel; let w = t - tt.handl;
                if w >= 0. { let (d, lut, g) = flykt(w)?; q = [q[0] + d[0], q[1] + d[1]]; p.hel += lut; f = g; }
                // lutar sig fram över boet och trycker två gånger. Tassarna står kvar på randen
                let b = 0.72 * fonster(t, tt.k2, tt.k2 + TRYCK[1] + 0.6, 0.4) + 0.28 * TRYCK.iter().map(|d| bump(t, tt.k2 + d - 0.3, 0.6)).sum::<f64>();
                if b > 0. { p.hel += PRESS[0] * b; for (d, g) in [("huvud", PRESS[1]), ("ben", PRESS[2]), ("ben-bort", PRESS[2])] { p.v.push((d, g * b)); } let n = self.ro_pkt(&p, f, "ben", self.stopp.fot); q = [q[0] + (self.stopp.fot[0] - n[0]) * rs, q[1] + (self.stopp.fot[1] - n[1]) * rs]; }
                Some((q, rs, p, f))
            }
            Hager => {
                let u = ((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])).clamp(0., 1.); let v = mjuk(u) * 0.6 + 0.4 * u; let a = fonster(t, tt.kliv[0], tt.kliv[1] - 0.05, 0.2); let strack = v * self.stopp.kliv; gar(&mut p, strack, a);
                // alldeles stilla från handlingen till hugget, inte ens vilans gung
                let still = fonster(t, tt.handl, tt.k2 + 1.6, 0.5); for q in p.v.iter_mut() { q.1 *= 1. - still; }
                let f = hugger(&mut p, hugg(t - tt.k2)); let n = bump(t, tt.nick, 1.0); p.v.push(("huvud", -11. * n)); p.v.push(("hals", -3. * n));
                Some(([self.lag_x + self.stopp.kliv * (1. - v), HAGER_Y - 4. * (PI * strack / STEG).sin().abs() * a], rs, p, f))
            }
            _ => Some(([self.lag_x, MARKEN], 1., p, hel)),
        }
    }
    /// var näbbens spets är i fönstrets px (lagrets x − s), i djurets pose just nu
    fn nabb(&self, djur: Djur, t: f64) -> Option<[f64; 2]> { let (q, rs, p, f) = self.ro_lage(djur, t)?; let n = self.ro_pkt(&p, f, "huvud", if djur == Svala { SVALA_NABB } else { HAGER_NABB }); Some([q[0] - self.s(t) + (n[0] - self.stopp.fot[0]) * rs, q[1] + (n[1] - self.stopp.fot[1]) * rs]) }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn ro_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _, _) = self.ro_lage(djur, t).unwrap_or(([self.lag_x, BO_Y], self.rs(), Pose::default(), Form::default())); if matches!(djur, Fontan | Colos) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn ro_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        if t < tt.k1 || t >= tt.k3 || (djur == Colos && t >= tt.pop) { return hel; }
        // raka klipp: från strax före handlingen
        if t >= tt.handl - 0.25 { return match djur { Svala if t < tt.k2 => (Prov::i_bild([x - 110., 420.]), 1.3), Svala => (Prov::i_bild([x + 60., BO_Y - 62.]), 2.6), Fontan if t < tt.k2 => (Prov::i_bild([x, 385.]), 1.4), Hager => (Prov::i_bild([x - 70., 560.]), 1.6), _ => hel }; }
        let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let (del, z) = match djur { Svala => ([x + 30., BO_Y - 40.], 2.7_f64), Fontan => ([x + FONT_P * self.stopp.kryp, 330.], 2.2), Hager => ([x + self.stopp.kliv, 690.], 2.3), Colos => ([COL[0] + COL_P * self.stopp.kryp - 40., COL[1] - 0.86 * COL[2] / COLOS.1], 2.2) };
        let del = Prov::i_bild(del); ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], z.powf(1. - u))
    }

    pub(crate) fn ro_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); }
        let mut vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let lage = self.ro_lage(djur, t); let mut l = self.lage(t); l.gul[1] = 13. / self.rs(); l.gl = 1.;
        let docka = |id: &str| { let Some((q, rs, p, f)) = &lage else { return Svgr::empty() }; let x = q[0] - s; if !(-700. ..2400.).contains(&x) { return Svgr::empty(); } let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.4 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.ro_docka(&l, p, *f, id, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx);
        let scen = match djur {
            Svala => {
                let vw = VAGG_H * TAKVAGG.1; if !(-vw..1640. + vw).contains(&x0) { return fframes::svgr!(<g>{vag}</g>); }
                let bh = BO_W / BO.1; let bo = |b: Bild, f: &str| ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={x0 - BO_W / 2.} y={BO_Y - BO_RAND * bh} width={BO_W} height={bh} preserveAspectRatio="none" filter={f.to_string()} />));
                // svalan är alltid nere i skålen: framför boets bakre kant och bakom den främre (BO_FRAM). Tills den har rest sig klipps huvudet, som annars sticker ut under boet
                let framme = t >= tt.kliv[0] + 0.84 * (tt.kliv[1] - tt.kliv[0]);
                let svala = if framme { docka("svala") } else { fframes::svgr!(<g><clipPath id="robo"><path d={format!("M{:.1} -60 L{:.1} -60 L{:.1} {h:.1} L{:.1} {h:.1} L{:.1} {n:.1} L{:.1} {n:.1} L{:.1} {y:.1} L{:.1} {y:.1} Z", x0 - 600., x0 + 600., x0 + 600., x0 + 0.46 * BO_W, x0 + 0.33 * BO_W, x0 - 0.33 * BO_W, x0 - 0.46 * BO_W, x0 - 600., y = BO_Y - 24., h = BO_Y + 26., n = BO_Y + 0.3 * bh)} /></clipPath><g clip-path="url(#robo)">{docka("svala")}</g></g>) };
                // leran: i näbben på vägen tillbaka, sedan fast på boets kant
                let fast = t >= tt.k2 + TRYCK[1] - 0.02; let klump = if fast { let mut a = None; if let Some(n) = self.nabb(Svala, tt.k2 + TRYCK[1]) { a = Some([n[0] + self.s(tt.k2 + TRYCK[1]) - s, n[1]]); } a } else if t >= tt.handl + IN[0] { self.nabb(Svala, t) } else { None };
                let platt = 1. - 0.12 * fonster(t, tt.k2 + TRYCK[0] - 0.05, 1e9, 0.1) - 0.12 * fonster(t, tt.k2 + TRYCK[1] - 0.05, 1e9, 0.1); let kl = |c: [f64; 2]| fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({:.3} {platt:.3})", c[0] - 6., c[1] + 3., 2. - platt)}>{lera(0., 0., 15.)}</g>);
                let (klb, klf) = match klump { Some(c) if fast => (kl(c), Svgr::empty()), Some(c) => (Svgr::empty(), kl(c)), None => (Svgr::empty(), Svgr::empty()) };
                fframes::svgr!(<g>{bild(TAKVAGG, x0 + VAGG_DX, VAGG_Y + VAGG_H, VAGG_H, false, ctx)}<g transform="translate(9 11)" opacity="0.8">{bo(BO, "url(#pvagg)")}</g>{bo(BO, "")}{svala}{bo(BO_FRAM, "")}{klb}{klf}{i(KRUKA, -430., 812., 150.)}{i(KRUKA, 520., 814., 160.)}</g>)
            }
            Fontan => {
                let fx = font_x(x0); let g = t - tt.pop; let pop = 1. + 0.03 * bump(t, tt.pop, 0.45); let (w, st) = (FONT_W * pop, stiger(tt, t)); let hh = w / FONTAN.1; let form = || bild(FONTAN, fx, FONT_Y, hh, false, ctx);
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("fontan", vec![form()], g, 13., [fx, FONT_Y - hh / 2.], [fx - w / 2. - 50., FONT_Y - hh - 50., w + 100., hh + 100.]) } else { Svgr::empty() };
                let b = regnbage_tid(tt); // samma regnbåge ute och inne: den står kvar bakom fontänen när bussen åker (Sanna 28/12)
                let font = if (-900. ..2700.).contains(&fx) { fframes::svgr!(<g>{regnbage(fx, FONT_Y - 0.40 * hh, 0.70 * FONT_W, mjuk((t - b[0]) / b[1]))}{skugga(fx, FONT_Y - 3., 0.54 * w, 1.)}{gul}{form()}{vattnet(t, fx, FONT_Y, w, st)}{glitter(t, fx, FONT_Y - hh - 20., 0.42 * w, 110. * st)}</g>) } else { Svgr::empty() };
                let mw = MUR_H * MUR.1; let mx = MUR_R + (x0 - FONTANEN.x - FONTANEN.kryp) * MUR_P - mw / 2.; let nara = std::mem::take(&mut vag); fframes::svgr!(<g>{font}{nara}{skugga(mx, MUR_Y - 2., 0.5 * mw, 0.6)}{bild(MUR, mx, MUR_Y, MUR_H, false, ctx)}</g>)
            }
            Hager => {
                if !(-2600. ..3800.).contains(&x0) { return fframes::svgr!(<g>{vag}</g>); }
                let Some((q, rs, p, f)) = &lage else { return Svgr::empty() }; let x = q[0] - s;
                // benen går ner i vattnet: allt under ytan är spegelbild
                let ben: Vec<Svgr<'a>> = ["ben-bort", "ben"].iter().map(|d| { let c = [self.rv(&["delar", d, "vridpunkt", "0"]), self.stopp.fot[1] - (HAGER_Y - VATTEN_Y) / rs]; let m = self.ro_pkt(p, *f, d, c); benring(t + if *d == "ben" { 0.9 } else { 0. }, x + (m[0] - self.stopp.fot[0]) * rs, VATTEN_Y, 1.) }).collect();
                let steg: Vec<Svgr<'a>> = [0.5, 1.].iter().map(|v| { let ts = tt.kliv[0] + (tt.kliv[1] - tt.kliv[0]) * v - 0.1; plums(t - ts, x0 + self.stopp.kliv * (1. - v) - 20., VATTEN_Y, 0.8) }).collect();
                // fisken: en skugga som glider fram i vattnet, sedan i näbben, uppäten när vi är tillbaka i helbilden
                let u = t - tt.k2; let traff = self.nabb(Hager, tt.k2 + HUGG_D[0]).map(|n| n[0] + self.s(tt.k2 + HUGG_D[0]) - s).unwrap_or(x0 - 200.); let sim = mjuk((u + 1.35) / 1.3);
                let skuggan = if (-1.4..HUGG_D[0]).contains(&u) { let sx = traff - 330. * (1. - sim); fframes::svgr!(<g opacity={0.5 * mjuk((u + 1.4) / 0.4)}><path transform={format!("translate({sx:.1} {:.1})", VATTEN_Y + 20.)} d="M34 0 Q14 -11 -14 -4 L-34 -10 L-29 0 L-34 10 L-14 4 Q14 11 34 0 Z" fill="#3E7560" /></g>) } else { Svgr::empty() };
                let fisk = if u >= HUGG_D[0] && t < tt.k3 { self.nabb(Hager, t).map(|n| { let v = 20. * (TAU * 2.6 * u).sin() * (1. - mjuk((u - 1.2) / 1.2)); fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({:.1})", n[0] + 8., n[1] + 4., v)}>{bild(FISK, 0., 19., 38., false, ctx)}</g>) }).unwrap_or_else(Svgr::empty) } else { Svgr::empty() };
                let hela = || fframes::svgr!(<g>{docka("hager")}{fisk.clone()}</g>);
                let sv = 0.35 * (TAU * t / 5.6).sin(); let gren: Vec<Svgr<'a>> = GRENAR.iter().filter_map(|&(dx, y, sp)| ctx.get_image(GREN.0).map(|im| fframes::svgr!(<image transform={format!("translate({:.1} {y}) skewX({sv:.3}) scale({sp} 1)", x0 + self.stopp.kliv + dx)} href={im.href()} x={-GREN_W / 2.} y="0" width={GREN_W} height={GREN_W / GREN.1} preserveAspectRatio="none" />))).collect();
                let vass = |dx: f64, y: f64, hh: f64| { let v = 1.2 * (TAU * t / 4.3 + dx).sin(); ctx.get_image(VASS.0).map(|im| fframes::svgr!(<g><ellipse cx={x0 + dx} cy={y - 2.} rx={0.42 * hh * VASS.1} ry="6" fill="#4F8871" opacity="0.35" /><image transform={format!("translate({:.1} {y:.1}) skewX({v:.3})", x0 + dx)} href={im.href()} x={-hh * VASS.1 / 2.} y={-hh} width={hh * VASS.1} height={hh} preserveAspectRatio="none" /></g>)) };
                fframes::svgr!(<g><clipPath id="roupp"><rect x="-900" y="-400" width="3600" height={400. + VATTEN_Y} /></clipPath><clipPath id="roner"><rect x="-900" y={VATTEN_Y} width="3600" height="300" /></clipPath>
                    {vass(690., 752., 170.)}{skuggan}<g clip-path="url(#roner)" opacity="0.17"><g transform={format!("translate(0 {:.1}) scale(1 -1)", 2. * VATTEN_Y)}>{docka("hagersp")}</g></g>{ben}<g clip-path="url(#roupp)">{hela()}</g>{steg}{plums(u - HUGG_D[0], traff, VATTEN_Y + 4., 1.1)}{gren}{vass(-660., 838., 200.)}{vass(1010., 846., 215.)}</g>)
            }
            Colos => {
                let g = t - tt.pop; let x = col_x(x0); let hh = COL[2] / COLOS.1; let cy = COL[1] - 40.;   // staden ritas 40 px högre upp än djuren (BG_Y i kresa-savann)
                let form = || bild(COLOS, x, cy, hh, false, ctx);
                let gul = if (0. ..2.6).contains(&g) { let v = COL[2]; let ruta = |a: [f64; 4]| format!("M{:.1} {:.1} H{:.1} V{:.1} H{:.1} Z", x + (a[0] - 0.5) * v, cy - (1. - a[1]) * hh, x + (a[2] - 0.5) * v, cy - (1. - a[3]) * hh, x + (a[0] - 0.5) * v);
                    fframes::svgr!(<g><clipPath id="rokont"><path clip-rule="evenodd" d={ruta([-0.2, -0.3, 1.2, 1.3]) + &ruta([0.165, 0.12, 0.62, 0.32]) + &ruta([0.10, 0.33, 0.70, 0.55])} /></clipPath><g clip-path="url(#rokont)">{gulkrita::kontur("colosseum", vec![form()], g, 15., [x, cy - hh / 2.], [x - COL[2] / 2. - 60., cy - hh - 60., COL[2] + 120., hh + 120.])}</g>{form()}</g>) } else { Svgr::empty() };
                // de höga träden, tätt: cypresser framför höga träd med platt krona. De täcker Colosseum upp till bågarna tills bussen rullar
                let rad: Vec<Svgr<'a>> = (0..11).flat_map(|n| { let n = n as f64; [(TRAD1, RAD_R - 90. - 205. * n, 790., 560. - 34. * (n * 1.7).sin()), (CYPRESS, RAD_R - 40. - 118. * n, 806., 470. - 40. * (n * 2.3).cos()), (CYPRESS, RAD_R - 40. - 118. * (n + 11.), 806., 465. - 40. * (n * 1.9).cos())] }).map(|(b, dx, y, h)| i(b, dx, y, h)).collect();
                let igen: Vec<Svgr<'a>> = [(TRAD2, 760., 480.), (CYPRESS, 960., 400.), (TRAD1, 1180., 540.), (CYPRESS, 1390., 430.), (TRAD2, 1600., 500.)].iter().map(|&(b, dx, h)| i(b, dx, 804., h)).collect();
                let hw = HOGT_H * HOGA_HUS.1; fframes::svgr!(<g>{gul}{rad}{igen}{i(KRUKA, 40., 818., 120.)}{bild(HOGA_HUS, x0 + HOGT_R - hw / 2., 806., HOGT_H, false, ctx)}{kiosken("ro-kiosk", t, VINK, x0 + KIOSK_X, 816., 600., true, ctx)}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// trädradens högra ände från stoppets mitt
const RAD_R: f64 = -760.;
/// den hängande grenen: fyra exemplar av samma bild, tätt så att kroppen göms. De slutar strax under magen, så att benen syns i gluggen ända ner i vattnet.
/// Mitten från hägerns gömställe, toppen, och 1 eller -1 (speglad)
const GREN_W: f64 = 560.; const GRENAR: [(f64, f64, f64); 4] = [(-70., -145., -1.), (200., -145., 1.), (-125., -170., 1.), (95., -175., -1.)];
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("rom-rutor.json")).expect("rom-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn ro_skarven_inte_i_mitten() { let mut ok = true; for f in crate::rom_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn ro_tiderna_gar_framat() {
        for (d, s) in [(Svala, SVALAN), (Fontan, FONTANEN), (Hager, HAGERN), (Colos, COLOSSEUM)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
        let t = tider(Colos, &COLOSSEUM); let m = flock(t.namn); assert!(m.m45 >= m.kommer + FLOCK_D);          // flocken är rund när Malin säger moln
        let f = crate::rom_vag::stoppen(); let g = f[3].lag_x + HOGT_R - f[2].s(f[2].t.slut); assert!(g > 1640., "det höga husets högra kant {g:.0}");
        let bromsat = COLOSSEUM.x + COLOSSEUM.kryp + HOGT_R; assert!(bromsat < 0., "det höga huset kvar i fönstret {bromsat:.0}");
    }
}
