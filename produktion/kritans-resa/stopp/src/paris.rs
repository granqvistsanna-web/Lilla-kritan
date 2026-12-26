//! 124 Bussen till Paris: de fyra stoppen (duvan, katten, karusellen, tornet). Som madagaskar.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/124-bussen-till-paris/dockor/bygg.py, lagren och måtten: ../klipp-paris.py. Alla mått i fönstrets px (1640 × 923). Grader som i SVG: + = medurs.
//! Tornets tre klipp utifrån ritas av paris_vag.rs, i samma stopp.
use crate::{bump, fonster, gulkrita, mjuk, paris_matt::*, paris_rader::*, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::TAU;

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Duva, Katt, Karusell, Torn }
use Djur::*;

pub const PARIS: Land = Land { bakgrund: "paris.jpg", nara: Some(("", 1.)), saker: &[(LYKTA.0, LYKTA.1, 0.001, 0.)], liv: Some((gatan, liv_sak)) };   // mellanlagrets saker osynligt små, som madagaskar.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;
/// gatan där djuren går
pub const MARKEN: f64 = 806.;

// ---- staden: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
/// den svaga vinden (grader), olika fas på varje sak
pub fn vind(t: f64, fas: f64) -> f64 { (TAU * t / 5.2 + fas).sin() + 0.3 * (TAU * t / 1.9 + 2.3 * fas).sin() }
/// mjuk, sval kontaktskugga på gatstenen
pub fn skugga<'a>(x: f64, y: f64, rx: f64, op: f64) -> Svgr<'a> { fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={(0.1 * rx).max(5.)} fill="url(#gatskugga)" opacity={op} />) }
pub fn defs<'a>() -> Svgr<'a> { fframes::svgr!(<radialGradient id="gatskugga"><stop offset="0.25" stop-color="#465066" stop-opacity="0.34" /><stop offset="1" stop-color="#465066" stop-opacity="0" /></radialGradient>) }
/// husraden på andra sidan gatan: så fort glider den (1 = som djuren), botten och höjden
const HUS_P: f64 = 0.55;
const HUS_Y: f64 = 716.;
const HUS_H: f64 = 560.;
/// husen längst bort vid trädranden
const LANGT_H: f64 = 92.;
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let v = crate::paris_vag::stoppen().map(|f| f.lag_x); let s = crate::paris_vag::stoppen().map(|f| f.s(f.t.slut) * 0.15 + BG_FAS); if s[3] > 3280. { eprintln!("gatan: bakgrunden hinner runt ett varv {s:?}"); } v }) }
/// träden i parken (mitten räknad från karusellen), botten, höjd, kastanjeträd?
const PARK: [(f64, f64, f64, bool); 9] = [(-1330., 762., 560., true), (-930., 756., 470., false), (-560., 764., 590., true), (560., 760., 600., true), (930., 754., 500., false), (1500., 764., 600., true), (2080., 756., 520., false), (2560., 764., 590., true), (3060., 756., 500., false)];
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit
fn gatan<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen();
    // husen längst bort: tre gånger per bildpar
    let langt: Vec<Svgr<'a>> = [(180., 1.), (1290., 0.9), (2380., 1.05)].iter().flat_map(|&(start, k)| { let (h, w) = (LANGT_H * k, LANGT_H * k * GATA_LANGT.1); let x = (start - bx).rem_euclid(3280.); [x, x - 3280.].into_iter().filter(move |x| (-w..1640. + w).contains(x)).map(move |x| (x, w, h)) })
        .filter_map(|(x, w, h)| ctx.get_image(GATA_LANGT.0).map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={HORISONT + 4. - h} width={w} height={h} preserveAspectRatio="none" />))).collect();
    // husraden: från långt före vägen in till parken. Slutar till vänster om karusellens träd
    let w = HUS_H * GATA.1; let slut = (l[2] - 1500.) * HUS_P + 700.;
    let hus: Vec<Svgr<'a>> = (0..8).filter_map(|i| { let x = slut - w * (i as f64 + 1.) - s * HUS_P; if !(-w - 20. ..1660.).contains(&x) { return None; }
        ctx.get_image(GATA.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={HUS_Y - HUS_H} width={w + 1.} height={HUS_H} preserveAspectRatio="none" />)) }).collect();
    let park: Vec<Svgr<'a>> = PARK.iter().map(|&(dx, y, h, k)| stall(t, if k { KASTANJETRAD } else { PARKTRAD }, l[2] + dx - s, y, h, dx.rem_euclid(200.) < 100., 0., ctx)).collect();
    let hack: Vec<Svgr<'a>> = (0..9).map(|i| stall(t, HACK, l[2] - 1500. + 610. * i as f64 - s, 770., 118., i % 2 == 1, 0., ctx)).collect();
    fframes::svgr!(<g>{defs()}{langt}{hus}{park}{hack}</g>)
}
/// (graderna i vinden, markskuggans halva bredd i delar av bildens bredd)
fn liv(fil: &str) -> (f64, f64) { if fil.contains("trad") { (0.7, 0.3) } else if fil.contains("hack") { (0.25, 0.47) } else if fil.contains("lykta") { (0., 0.36) } else if fil.contains("vagg") || fil.contains("gata") || fil.contains("lada") || fil.contains("fonster") { (0., 0.) } else { (0., 0.5) } }
/// en sak med mitten nertill på (x, botten): kontaktskugga, vajar kring foten
pub fn liv_sak<'a>(t: f64, bild: (&'static str, f64), [x, botten, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stall(t, bild, x, botten, h, false, 0., ctx) }
#[allow(clippy::too_many_arguments)]
pub fn stall<'a>(t: f64, (fil, bh): Bild, x: f64, botten: f64, h: f64, vand: bool, extra: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * bh; if fil.is_empty() || !(-300. - w..1950. + w).contains(&x) { return Svgr::empty(); }
    let (v, sk) = liv(fil);
    let b = ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {botten:.1}) skewX({:.3}) scale({} 1)", v * vind(t, 0.37 * h) + extra, if vand { -1 } else { 1 })} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />));
    fframes::svgr!(<g>{if sk > 0. { skugga(x, botten - 2., sk * w, 1.) } else { Svgr::empty() }}{Svgr::from(b)}</g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Paris(Duva), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
pub const DUVAN: Stopp = Stopp { djur: "duva", rigg: include_str!("../../../../avsnitt/124-bussen-till-paris/dockor/duva/duva-rigg.json"), hojd: 420., fot: DUVA_FOT, nos_x: 60., x: 1050.,
    kliv: 390., kliv_d: 2.6, repliker: [("", R05), ("", R06), ("", R08), ("", R09), ("", R10), ("", R11)], ..GRUND };
pub const KATTEN: Stopp = Stopp { djur: "katt", rigg: include_str!("../../../../avsnitt/124-bussen-till-paris/dockor/katt/katt-rigg.json"), hojd: 430., fot: KATT_FOT, nos_x: 60., x: 1160.,
    kliv: 90., handling: Handling::Paris(Katt), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// karusellen: x är mitten, bussen rullar `kryp` px i gisspausen
pub const KARUSELLEN: Stopp = Stopp { djur: "karusell", x: 1130., kliv_d: 2.5, kryp: 300., handling: Handling::Paris(Karusell), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 43, 44, 45, 46, 47 (41 och 42 i klippen utifrån, se `ute`)
pub const TORNET: Stopp = Stopp { djur: "torn", x: 1200., kryp: 0., handling: Handling::Paris(Torn), repliker: [("", R40), ("", R43), ("", R44), ("", R45), ("", R46), ("", R47)], ..GRUND };
/// 07 *Duvan nickar när den går.* i närbild på duvan
const FAKTA: f64 = R07 + 0.9;

/// tornets klipp: [benen, mitten, hela tornet, tillbaka in till bussen, dunsen i sätet]
pub(crate) fn ute(t: &Tider) -> [f64; 5] { let u1 = t.vem + R40 + 3.; let u2 = u1 + 0.5 + R41 + 0.9; let u3 = u2 + 0.5 + R42 + 0.9; [u1, u2, u3, t.hejda + R46 + 0.9, t.m_harm + R45 + 0.3] }
/// 0–2: vilket klipp utifrån, None = inne i bussen
pub(crate) fn utifran(tt: &Tider, t: f64) -> Option<usize> { let u = ute(tt); let t = t + 1e-3; if t >= u[0] && t < u[1] { Some(0) } else if t >= u[1] && t < u[2] { Some(1) } else if (t >= u[2] && t < tt.k2) || (t >= tt.k3 && t < u[3]) { Some(2) } else { None } }
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker;
    let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, if djur == Duva { FAKTA } else { 0. });
    match djur {
        Duva => { let d = 0.9; t.k2 += d; t.harm += d; t.m_harm += d; t.k3 += d; senare(&mut t, d); }   // tre pick hinner klart före närbilden
        Katt => { let d = 1.2; t.k2 += d; t.harm += d; t.m_harm += d; t.k3 += d; senare(&mut t, d); t.nick += 0.9; t.hejda += 0.9; let d = 0.9; t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }   // sträcker sig långt och länge, och hinner sätta sig före hej då
        Karusell => { let d = 1.6; t.k2 += d; t.harm += d; t.m_harm += d; t.k3 += d; senare(&mut t, d + 0.9); }   // snurrar ett varv i bild, och hinner stanna
        Torn => {
            t.kliv = [t.vem + r[0].1 + 0.2, t.vem + r[0].1 + 2.6];
            let u3 = ute(&t)[2]; t.pop = u3 + 0.4; t.namn = t.pop + 0.5; t.handl = t.namn + r[1].1 + 0.4; t.m_handl = t.handl + 0.5; t.k2 = t.m_handl + r[2].1 + 0.8;
            t.harm = t.k2 + 0.25; t.m_harm = t.k2 + 0.7; t.k3 = t.m_harm + r[3].1 + 0.3 + 2.6; t.nick = t.k3 + 0.25; t.hejda = t.k3 + 0.6;
            t.tut = t.hejda + r[4].1 + 0.9 + 0.4; t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + r[5].1 + 4.8;
        }
    }
    t
}
/// allt efter närbilden på nallen kommer d senare
fn senare(t: &mut Tider, d: f64) { for v in [&mut t.nick, &mut t.hejda, &mut t.tut, &mut t.aker, &mut t.slut] { *v += d; } t.gas = t.gas.map(|v| v + d); }

/// dockans läge: vridningen per del (grader), en dels glid (riggens px), hela djurets vridning kring `kring`
#[derive(Default, Clone)]
pub struct Pose { pub v: Vec<(&'static str, f64)>, pub glid: Vec<(&'static str, [f64; 2])>, pub hel: f64, pub kring: [f64; 2] }
impl Pose {
    fn g(&self, d: &str) -> f64 { self.v.iter().filter(|x| x.0 == d).map(|x| x.1).sum() }
    fn dx(&self, d: &str) -> [f64; 2] { self.glid.iter().filter(|x| x.0 == d).fold([0., 0.], |a, x| [a[0] + x.1[0], a[1] + x.1[1]]) }
}
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Duva => Pose { v: vec![("huvud", 1.6 * s(3.4, 0.)), ("vinge", 1. * s(2.8, 0.2))], ..Default::default() },
        Katt => Pose { v: vec![("svans", 5. * s(3., 0.)), ("huvud", 1.3 * s(3.6, 0.1)), ("ora", 2.5 * s(3., 0.))], ..Default::default() },
        _ => Pose::default(),
    }
}
/// ett steg: fas 0–1 per cykel, första halvan i marken (foten bakåt), andra halvan i luften. −1…1
fn steg(fas: f64) -> f64 { let f = fas.rem_euclid(1.); if f < 0.5 { 1. - 4. * f } else { -1. + 2. * mjuk((f - 0.5) * 2.) } }
/// duvan går: benen växelvis, huvudet skjuts fram en gång per steg och står sedan stilla i luften medan kroppen kommer efter
pub fn ga(p: &mut Pose, fas: f64, a: f64) {
    for (d, f) in [("ben", 0.), ("ben-bort", 0.5)] { p.v.push((d, 20. * a * steg(fas + 0.25 + f))); }
    p.glid.push(("huvud", nick(2. * fas, a))); p.v.push(("huvud", -4. * a * (TAU * 2. * fas).sin()));
}
/// huvudets nick, fas 0–1 per nick: snabbt fram (30 %), långsamt bakåt mot kroppen (riggens px)
pub fn nick(fas: f64, a: f64) -> [f64; 2] { let f = fas.rem_euclid(1.); let u = if f < 0.3 { mjuk(f / 0.3) } else { 1. - (f - 0.3) / 0.7 }; [NICK * a * (0.5 - u), 0.12 * NICK * a * u] }
const NICK: f64 = 58.;
/// duvan plockar smulor: 0–1, kroppen fram över benen och huvudet ner till marken
pub fn plockar(p: &mut Pose, u: f64) { p.hel += PICK[0] * u; p.kring = DUVA_HOFT; for (d, v) in [("huvud", PICK[1]), ("ben", -PICK[0]), ("ben-bort", -PICK[0])] { p.v.push((d, v * u)); } p.glid.push(("huvud", [PICK[2] * u, PICK[3] * u])); }
const PICK: [f64; 4] = [-46., -50., -50., 60.];
/// katten sträcker på sig: rumpan i vädret och framtassarna långt fram, 0–1
pub fn stracker(p: &mut Pose, u: f64) { p.hel += STRACK[0] * u; p.kring = KATT_HOFT; for (d, v) in [("ben-bak", -STRACK[0]), ("ben-bak-bort", -STRACK[0]), ("ben-fram", STRACK[1]), ("ben-fram-bort", STRACK[1] + 6.), ("huvud", STRACK[2]), ("svans", STRACK[3])] { p.v.push((d, v * u)); } }
const STRACK: [f64; 4] = [-20., 78., 24., 16.];
/// katten sitter: kroppen upp, bakbenen fram under den, 0–1. Hur långt höften sjunker (riggens px)
pub fn sitter(p: &mut Pose, u: f64) { p.hel += SITT[0] * u; p.kring = KATT_HOFT; for (d, v) in [("ben-bak", SITT[1]), ("ben-bak-bort", SITT[1] - 6.), ("ben-fram", -SITT[0] + 4.), ("ben-fram-bort", -SITT[0] - 4.), ("huvud", SITT[2]), ("svans", SITT[3])] { p.v.push((d, v * u)); } for (d, g) in [("ben-fram", [35., 42.]), ("ben-fram-bort", [85., 101.]), ("ben-bak-bort", [69., -58.])] { p.glid.push((d, [g[0] * u, g[1] * u])); } }
pub const SITT: [f64; 5] = [40., 24., -34., 40., 118.];

/// karusellens fart: noll, upp på 1,6 s från a, ner på 2,2 s före b. Ger varven (hela sjättedelar när den stannat, så att hästarna står fint)
pub fn varv(t: f64, a: f64, b: f64) -> f64 {
    let i = |x: f64| if x <= 0. { 0. } else if x < 1. { x.powi(3) - x.powi(4) / 2. } else { x - 0.5 };
    let raw = |t: f64| (1.6 * i((t - a) / 1.6) - 2.2 * i((t - b + 2.2) / 2.2)) / VARV; let hel = raw(b + 1.); raw(t) * (hel * 6.).round().max(1.) / 6. / hel
}
/// ett varv (s)
const VARV: f64 = 6.;
/// karusellen snurrar från handlingen tills den stannat före hej då
pub(crate) fn snurr(tt: &Tider, t: f64) -> f64 { varv(t, tt.handl, tt.hejda - 0.3) }
/// karusellen med golvets mitt nertill på (x, botten), h hög, vriden v varv. Bara den främre hästraden: hästarna glider åt vänster, smalnar av mot kanten och kommer tillbaka från höger. Ingen vänds
pub fn karusell<'a>(x: f64, botten: f64, h: f64, v: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let val = |a: Bild, b: Bild| if liten { b } else { a };
    let b = |(fil, bh): Bild, cx: f64, y: f64, hh: f64, k: f64| ctx.get_image(fil).map(|im| { let w = hh * bh * k; fframes::svgr!(<image href={im.href()} x={cx - w / 2.} y={y - hh} width={w} height={hh} preserveAspectRatio="none" />) });
    let (tak, golv, pel) = (val(K_TAK, K_TAK_LITEN), val(K_GOLV, K_GOLV_LITEN), val(K_PELARE, K_PELARE_LITEN));
    let takb = h * TAK_B; let takh = takb / tak.1; let golvb = takb * GOLV_B; let golvh = golvb / golv.1; let y_tak = botten - h + takh; let y_golv = botten - golvh * GOLV_OVAN;
    let r = 0.325 * takb; let hh = h * HAST_H; let hastar = [val(HAST1, HAST1_LITEN), val(HAST2, HAST2_LITEN), val(HAST3, HAST3_LITEN)];
    // ordning: de vid kanterna först, den mitt fram sist
    let mut rad: Vec<(f64, usize)> = (0..6).map(|j| (TAU * (v + (j as f64 + 0.5) / 6.), j)).filter(|a| a.0.sin() > 0.1).collect(); rad.sort_by(|a, b| a.0.sin().total_cmp(&b.0.sin()));
    let hast: Vec<Svgr<'a>> = rad.into_iter().map(|(a, j)| { let (cx, k) = (x + r * a.cos(), mjuk(a.sin() / 0.48)); let dy = 0.03 * h * (TAU * 2. * v + 2.1 * j as f64).sin(); let st = 0.013 * h;
        fframes::svgr!(<g opacity={mjuk((a.sin() - 0.1) / 0.2)}><rect x={cx - st / 2.} y={y_tak - 0.1 * takh} width={st} height={y_golv - y_tak + 0.1 * takh + 0.3 * golvh * GOLV_OVAN * a.sin()} rx={st / 2.} fill="#E3B65A" />{b(hastar[j % 3], cx, y_golv - 0.095 * h + dy, hh, k)}</g>) }).collect();
    fframes::svgr!(<g>{b(golv, x, botten, golvh, 1.)}{b(pel, x, y_golv + 0.25 * golvh * GOLV_OVAN, y_golv - y_tak + 0.12 * takh, 1.)}{hast}{b(tak, x, y_tak, takh, 1.)}</g>)
}
/// tornet med foten på (x, botten), h högt
pub fn tornet<'a>(x: f64, botten: f64, h: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (fil, bh) = if liten { TORN_LITEN } else { TORN }; ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - h * bh / 2.} y={botten - h} width={h * bh} height={h} preserveAspectRatio="none" />)).into() }

/// stoppens saker: x från djurets slutplats
/// 1: häcken som duvan står bakom, och kafébordet och stolen framför den
const HACK_X: f64 = 480.;
/// 2: fönstrets öppning. Brädans ovansida är där katten står, lådan sitter under den
const BRADA: f64 = 590.;
const FONSTER_H: f64 = 560.;
const FONSTER_X: f64 = 10.;
const LADA_H: f64 = 172.;
/// 3: karusellens höjd och botten, och träden framför den som glider undan
const KAR_H: f64 = 640.;
const KAR_Y: f64 = 812.;
const UNDAN: f64 = 1060.;
/// 4: tornet i rutan: så högt att bara benen får plats
const TORN_H: f64 = 1980.;
const TORN_Y: f64 = 800.;
/// det som glider förbi före och efter stoppet, framför husraden: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Duva => &[(LYKTA, -1500., 796., 560.), (PARKTRAD, -1020., 792., 600.), (LYKTA, -480., 796., 560.)],
        Katt => &[(LYKTA, -1010., 796., 560.)],
        Karusell => &[(LYKTA, -1900., 796., 560.)],
        Torn => &[(LYKTA, -1080., 796., 560.), (LYKTA, 980., 796., 560.), (PARKTRAD, 1420., 792., 600.), (LYKTA, 1900., 796., 560.), (KASTANJETRAD, 2350., 792., 640.)],
    }
}

impl StoppFilm {
    pub fn pa_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> { vagen(djur).iter().map(|v| (v.0.0, v.0.1, self.lag_x + v.1, v.2, v.3)).collect() }
    /// var riggens fot är (lagret), skalan och posen
    fn pa_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs();
        let u = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let gar = fonster(t, tt.kliv[0], tt.kliv[1], 0.3); let nicka = bump(t, tt.nick, 0.9);
        let mut p = vila(djur, t);
        match djur {
            Duva => {
                // gömd: huvudet nickar fram bakom häcken. Går ut, går tre små steg till i närbilden, plockar tre smulor
                let gomd = 1. - mjuk((t - tt.kliv[0]) / 0.3);
                let nara = fonster(t, tt.fakta[0], tt.fakta[1], 0.25); let vag = self.stopp.kliv * u + 95. * mjuk((t - tt.fakta[0]) / (tt.fakta[1] - tt.fakta[0])) - 95.;
                ga(&mut p, vag / 150., gar.max(nara)); p.glid.push(("huvud", nick((t - 0.3) / 0.85, gomd)));
                let pick = (0..3).map(|i| bump(t, tt.handl + 0.15 + 0.95 * i as f64, 0.8).powf(0.7)).fold(0., f64::max); let ner = fonster(t, tt.handl, tt.k2 - 0.35, 0.45);
                plockar(&mut p, 0.62 * ner + 0.38 * pick * ner); p.v.push(("huvud", -12. * nicka));
                // det ben som står rakast bär: kroppen sjunker så att den foten är på marken
                let ner = 240. * (1. - p.g("ben").to_radians().cos().max(p.g("ben-bort").to_radians().cos())); let y = if p.hel == 0. { ner * rs } else { 0. };
                ([self.lag_x + self.stopp.kliv - vag - 95., MARKEN + y], rs, p)
            }
            Katt => {
                // reser sig bakom brädan, sträcker sig, och sätter sig före hej då
                let upp = mjuk((t - tt.kliv[0]) / 1.1); let vag = self.stopp.kliv * mjuk((t - tt.kliv[0] - 0.7) / (tt.kliv[1] - tt.kliv[0] - 0.7)); let steg_ = fonster(t, tt.kliv[0] + 0.7, tt.kliv[1], 0.25);
                for (d, f) in [("ben-fram", 0.), ("ben-bak", 0.5), ("ben-fram-bort", 0.5), ("ben-bak-bort", 0.)] { p.v.push((d, 12. * steg_ * steg(vag / 90. + 0.25 + f))); }
                stracker(&mut p, fonster(t, tt.handl, tt.k2 - 0.5, 1.1)); let sitt = mjuk((t - tt.k3 - 0.15) / 0.9); sitter(&mut p, sitt); p.v.push(("huvud", -7. * nicka));
                ([self.lag_x + self.stopp.kliv - vag, BRADA + 330. * (1. - upp) + SITT[4] * rs * sitt], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn pa_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.pa_lage(djur, t); if matches!(djur, Karusell | Torn) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn pa_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let tt = &self.t; let hel = ([960., 540.], 1.);
        if (tt.fakta[0] - 0.2..tt.fakta[1] + 0.2).contains(&t) { return (self.pa_px(djur, (tt.fakta[0] + tt.fakta[1]) / 2., [self.stopp.fot[0] - 60., self.stopp.fot[1] - 360.]), 1.9); }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            if djur == Torn { return if t < tt.kliv[0] - 0.2 { (Prov::i_bild([890., 420.]), 2.) } else { hel }; }   // raka klipp
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Duva => [1290., 620.], Katt => [1330., 640.], _ => [1130. + 0.8 * self.stopp.kryp, 290.] });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], 2.1_f64.powf(1. - u));
        }
        // närbild på nallen: utsnittet slutar före djuret
        let v = match djur { Duva | Katt => self.pa_px(djur, tt.k2, [self.stopp.nos_x - if djur == Duva { 60. } else { 130. }, 0.])[0] - 20., _ => 1010. }; ([v / 2., 560.], 1920. / v.clamp(860., 1060.))
    }
    /// dockan i riggens px: som md_docka, utan färger och med huvudets glid
    fn pa_docka<'a>(&self, l: &Lage, p: &Pose, bara: &[&str], id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let tr = |d: &str| format!("{} {}", self.rigg["kopplad"][d].as_str().map(|k| vr(k)).unwrap_or_default(), vr(d));
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| bara.is_empty() || bara.contains(d)).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| ctx.get_image(&format!("paris-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) });
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "").into()).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = if bara.is_empty() { vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])] } else { vec![] };
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}");
                ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask>
                    <g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, "").into());
            if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn pa_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.pa_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &[], &format!("fri-{}", self.stopp.djur), ctx) }

    pub(crate) fn pa_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-4600. ..5000.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.pa_lage(djur, t); let x = q[0] - s;
        let mut l = self.lage(t); l.gul[1] = 17. / rs; if t > tt.fakta[0] - 0.2 { l.gul[0] = -1.; }
        let gomd = t < tt.kliv[0]; let syns = (-900. ..2600.).contains(&x); let id = format!("pa-{}", self.stopp.djur);
        let docka = |bara: &[&str], id: &str, l: &Lage| if !syns { Svgr::empty() } else { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.5 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.pa_docka(l, &p, bara, id, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx);
        let scen = match djur {
            Duva => fframes::svgr!(<g>{skugga(x, MARKEN + 2., 0.3 * rs * 1000., 1.)}{docka(&[], &id, &l)}{i(HACK, HACK_X, 812., 280.)}{i(BORD, 440., 830., 320.)}{i(STOL2, 298., 840., 318.)}</g>),
            Katt => {
                // blundar långsamt till hej då
                let lang = fonster(t, tt.hejda + 0.1, tt.hejda + 1.3, 0.45); l.bl = l.bl.min(1. - lang).min(1. - fonster(t, tt.handl + 0.5, tt.k2 - 0.6, 0.4)); l.lock = 1. - l.bl;
                let ly = BRADA + 24. + LADA_H; let fx = FONSTER_X; let fy = BRADA + (1. - FONSTER_BRADA) * FONSTER_H;
                // svansen hänger ur blommorna ner över lådan tills katten reser sig inne i rummet och kliver fram på brädan
                let svans = if t < tt.kliv[0] + 0.5 { let ner = mjuk((t - tt.kliv[0]) / 0.45); let v = [self.rv(&["delar", "svans", "vridpunkt", "0"]), self.rv(&["delar", "svans", "vridpunkt", "1"])];
                    let q = [x0 + 105., BRADA + 54.]; let y0 = q[1];
                    fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({rs:.4} {:.4}) rotate({:.2}) translate({} {})", q[0], y0, rs * (1. - 0.9 * ner), KATT_HANG + 11. * (TAU * t / 2.3).sin(), -v[0], -v[1])}>{self.pa_docka(&l, &Pose::default(), &["svans"], &format!("{id}-svans"), ctx)}</g>) } else { Svgr::empty() };
                let kropp = if gomd { Svgr::empty() } else { fframes::svgr!(<g><clipPath id="paris-brada"><rect x="-3000" y="-3000" width="9000" height={3000. + BRADA - 47. + 90. * mjuk((t - tt.kliv[0] - 0.8) / 1.1)} /></clipPath><g clip-path="url(#paris-brada)">{docka(&[], &id, &l)}</g></g>) };
                fframes::svgr!(<g>{i(VAGG, 130., 800., 1010.)}{i(FONSTER, fx, fy, FONSTER_H)}{i(LADA, fx, ly, LADA_H)}{svans}<clipPath id="paris-blommor"><rect x="-3000" y="-3000" width="9000" height={3000. + ly - 0.53 * LADA_H} /></clipPath><g clip-path="url(#paris-blommor)">{i(LADA, fx, ly, LADA_H)}</g>{kropp}</g>)
            }
            Karusell => {
                let und = UNDAN * mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let bild = |liten| karusell(x0, KAR_Y, KAR_H, snurr(tt, t), liten, ctx); let k = 1. + 0.05 * bump(t, tt.pop, 0.45);
                let g = t - tt.pop; let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur(&id, vec![bild(false)], g, 17., [x0, KAR_Y - KAR_H / 2.], [x0 - 420., KAR_Y - KAR_H - 40., 840., KAR_H + 80.]) } else { Svgr::empty() };
                fframes::svgr!(<g>{skugga(x0, KAR_Y - 8., 0.42 * KAR_H, 1.)}<g transform={format!("translate({x0:.1} {KAR_Y}) scale({k:.4}) translate({:.1} {})", -x0, -KAR_Y)}>{gul}{bild(false)}</g>
                    {i(KASTANJETRAD, -140. - und, 836., 640.)}{i(PARKTRAD, 150. - und, 842., 600.)}{i(KASTANJETRAD, 440. - und, 838., 650.)}{i(HACK, 60. - und, 856., 190.)}</g>)
            }
            Torn => fframes::svgr!(<g>{skugga(x0 - 0.42 * TORN_H * TORN.1, TORN_Y - 3., 190., 1.)}{skugga(x0 + 0.42 * TORN_H * TORN.1, TORN_Y - 3., 190., 1.)}{tornet(x0, TORN_Y, TORN_H, false, ctx)}</g>),
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// svansens vridning när den hänger över brädan
const KATT_HANG: f64 = 150.;
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("paris-rutor.json")).expect("paris-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn skarven_inte_i_mitten() { let mut ok = true; for f in crate::paris_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn tiderna_gar_framat() {
        for (d, s) in [(Duva, DUVAN), (Katt, KATTEN), (Karusell, KARUSELLEN), (Torn, TORNET)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1]), "{} {rad:?}", s.djur);
            if d == Torn { let u = ute(&t); eprintln!("{u:?}"); assert!(t.vem + R40 + 2.6 < u[0] && u[2] < t.pop && u[4] < t.k3 && t.hejda + R46 < u[3] && u[3] < t.tut); }
        }
        let k = tider(Karusell, &KARUSELLEN); let v = snurr(&k, k.slut) * 6.; assert!((v - v.round()).abs() < 1e-6, "hästarna stannar snett: {v}");
    }
}
