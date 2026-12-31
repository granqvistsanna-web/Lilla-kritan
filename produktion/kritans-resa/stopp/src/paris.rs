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
/// mjuk, sval kontaktskugga på gatstenen: en bred och en tät innerst, där saken möter marken
pub fn skugga<'a>(x: f64, y: f64, rx: f64, op: f64) -> Svgr<'a> { fframes::svgr!(<g opacity={op}><ellipse cx={x + 0.12 * rx} cy={y} rx={1.15 * rx} ry={(0.13 * rx).max(7.)} fill="url(#gatskugga)" /><ellipse cx={x} cy={y} rx={0.8 * rx} ry={(0.055 * rx).max(4.)} fill="url(#gatskugga)" /></g>) }
/// solen står snett bakom till vänster: skuggan faller åt höger fram på gatan. (åt sidan, framåt) per px höjd
const SOL: [f64; 2] = [0.4, 0.13];
/// sakens egen form som slagskugga på marken. `form` har foten i (0, 0)
pub fn slag<'a>(x: f64, y: f64, sol: [f64; 2], form: Svgr<'a>) -> Svgr<'a> { fframes::svgr!(<g transform={format!("matrix(1 0 {:.3} {:.3} {x:.1} {y:.1})", -sol[0], -sol[1])}><g filter="url(#pslag)">{form}</g></g>) }
/// skuggan som en sak på en vägg kastar på väggen. `form` är saken på sin plats
fn vaggskugga<'a>(d: f64, form: Svgr<'a>) -> Svgr<'a> { fframes::svgr!(<g transform={format!("translate({d:.1} {:.1})", 1.2 * d)}><g filter="url(#pvagg)">{form}</g></g>) }
/// diset som ligger mellan oss och det som är långt bort: 0–1 mot himlens ton vid horisonten
pub fn dis<'a>(id: &str, a: f64) -> Svgr<'a> { let k = 1. - a; fframes::svgr!(<filter id={id.to_string()} x="-0.05" y="-0.05" width="1.1" height="1.1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={format!("{k:.3} 0 0 0 {:.3}  0 {k:.3} 0 0 {:.3}  0 0 {k:.3} 0 {:.3}  0 0 0 1 0", 0.82 * a, 0.89 * a, 0.93 * a)} /></filter>) }
pub fn defs<'a>() -> Svgr<'a> {
    let mork = |id: &str, a: f64, blur: f64| fframes::svgr!(<filter id={id.to_string()} x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={format!("0 0 0 0 0.25  0 0 0 0 0.29  0 0 0 0 0.4  0 0 0 {a} 0")} /><feGaussianBlur stdDeviation={blur.to_string()} /></filter>);
    fframes::svgr!(<g><radialGradient id="gatskugga"><stop offset="0.2" stop-color="#3C465C" stop-opacity="0.42" /><stop offset="1" stop-color="#3C465C" stop-opacity="0" /></radialGradient>
        <radialGradient id="pjord"><stop offset="0.7" stop-color="#B09F80" stop-opacity="0.95" /><stop offset="1" stop-color="#B09F80" stop-opacity="0" /></radialGradient>
        <linearGradient id="pner" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3C465C" stop-opacity="0.34" /><stop offset="1" stop-color="#3C465C" stop-opacity="0" /></linearGradient>
        <linearGradient id="pbort" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3C465C" stop-opacity="0.3" /><stop offset="1" stop-color="#3C465C" stop-opacity="0" /></linearGradient>
        {mork("pslag", 0.22, 4.)}{mork("pvagg", 0.3, 6.)}{dis("pdis", 0.2)}</g>)
}
/// husraden på andra sidan gatan: så fort glider den (1 = som djuren), botten och höjden
const HUS_P: f64 = 0.55;
const HUS_Y: f64 = 716.;
const HUS_H: f64 = 560.;
/// husen längst bort vid trädranden
const LANGT_N: f64 = 14.;
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let v = crate::paris_vag::stoppen().map(|f| f.lag_x); let s = crate::paris_vag::stoppen().map(|f| f.s(f.t.slut) * 0.15 + BG_FAS); if s[3] > 3280. { eprintln!("gatan: bakgrunden hinner runt ett varv {s:?}"); } v }) }
/// träden i parken (mitten räknad från karusellen), botten, höjd, kastanjeträd?
const PARK: [(f64, f64, f64, bool); 9] = [(-1330., 762., 560., true), (-930., 756., 470., false), (-560., 764., 590., true), (560., 760., 600., true), (930., 754., 500., false), (1500., 764., 600., true), (2080., 756., 520., false), (2560., 764., 590., true), (3060., 756., 500., false)];
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit
fn gatan<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { gata(t, bx, HUS_Y, ctx) }
/// husraden med foten på hus_y
pub fn gata<'a>(t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen();
    // husen längst bort: en rad utan avbrott (Sanna 28/12: "sometimes too little city"), 14 bilder per bildpar så att den går ihop i bakgrundens varv
    let w = 3280. / LANGT_N; let h = w / GATA_LANGT.1;
    let langt: Vec<Svgr<'a>> = (0..LANGT_N as i64).filter_map(|i| { let mut x = (i as f64 * w - bx).rem_euclid(3280.); if x > 3280. - w { x -= 3280.; } if x > 1640. { return None; }
        ctx.get_image(GATA_LANGT.0).map(|im| fframes::svgr!(<image href={im.href()} x={x - 0.012 * w} y={HORISONT + 4. - h} width={1.024 * w} height={h} preserveAspectRatio="none" />)) }).collect();
    // husraden: från långt före vägen in till parken. Slutar till vänster om karusellens träd
    let w = HUS_H * GATA.1; let slut = (l[2] - 1500.) * HUS_P + 700.;
    let hus: Vec<Svgr<'a>> = (0..8).filter_map(|i| { let x = slut - w * (i as f64 + 1.) - s * HUS_P; if !(-w - 20. ..1660.).contains(&x) { return None; }
        ctx.get_image(GATA.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={hus_y - HUS_H} width={w + 1.} height={HUS_H} preserveAspectRatio="none" filter="url(#pdis)" />)) }).collect();
    // trottoaren längs husen, med kantsten, och husens skugga på den
    let hoger = (slut - s * HUS_P + 26.).min(3600.); let trottoar = if hoger < -880. { Svgr::empty() } else { fframes::svgr!(<g><rect x="-900" y={hus_y - 3.} width={hoger + 900.} height="27" rx="5" fill="#DDD8CE" /><rect x="-900" y={hus_y + 19.} width={hoger + 900.} height="7" rx="3" fill="#B3B4BA" /><rect x="-900" y={hus_y - 2.} width={hoger + 880.} height="20" fill="url(#pner)" /><rect x="-900" y={hus_y + 26.} width={hoger + 900.} height="14" fill="url(#pner)" opacity="0.7" /></g>) };
    let park: Vec<Svgr<'a>> = PARK.iter().map(|&(dx, y, h, k)| stall(t, if k { KASTANJETRAD } else { PARKTRAD }, l[2] + dx - s, y, h, dx.rem_euclid(200.) < 100., 0., ctx)).collect();
    let hack: Vec<Svgr<'a>> = (0..9).map(|i| stall(t, HACK, l[2] - 1500. + 610. * i as f64 - s, 770., 118., i % 2 == 1, 0., ctx)).collect();
    fframes::svgr!(<g>{defs()}{langt}{hus}{trottoar}{park}{hack}</g>)
}
/// (graderna i vinden, markskuggans halva bredd i delar av bildens bredd)
fn liv(fil: &str) -> (f64, f64) { if har_mark(fil) { (0., 0.) } else if fil.contains("trad") { (0.7, 0.2) } else if fil.contains("hack") { (0.25, 0.47) } else if fil.contains("lykta") { (0., 0.36) } else if fil.contains("vagg") || fil.contains("gata") || (fil.contains("lada") && fil != "paris-blomlada-liten.png") || fil.contains("fonster") || fil.contains("blommor") { (0., 0.) } else { (0., 0.5) } }
/// en sak med mitten nertill på (x, botten): kontaktskugga, vajar kring foten
pub fn liv_sak<'a>(t: f64, bild: (&'static str, f64), [x, botten, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stall(t, bild, x, botten, h, false, 0., ctx) }
/// Sydpolens bilder med "-mark" i namnet har sin egen skugga och mark inbakad, med luft under foten (119: lager/mark.py, NER). Foten och höjden gäller saken själv
pub const MARK_NER: f64 = 0.12;
pub fn har_mark(fil: &str) -> bool { fil.starts_with("sydpolen-") && fil.contains("-mark") }
pub fn mark(fil: &str, botten: f64, h: f64) -> (f64, f64) { if har_mark(fil) { (botten + MARK_NER * h, h * (1. + MARK_NER)) } else { (botten, h) } }
#[allow(clippy::too_many_arguments)]
pub fn stall<'a>(t: f64, (fil, bh): Bild, x: f64, botten: f64, h: f64, vand: bool, extra: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (botten, h) = mark(fil, botten, h); let w = h * bh; if fil.is_empty() || !(-300. - w..1950. + w).contains(&x) { return Svgr::empty(); }
    if h < 2. { return Svgr::empty(); }
    let (v, sk) = liv(fil); let lut = v * vind(t, 0.37 * h) + extra; let sp = if vand { -1 } else { 1 };
    let b = ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {botten:.1}) skewX({lut:.3}) scale({sp} 1)")} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />));
    if sk <= 0. { return b.into(); }
    let form = ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("skewX({lut:.3}) scale({sp} 1)")} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />));
    // träden står i en rund jordplätt i stenläggningen
    let jord = if fil.contains("trad") { fframes::svgr!(<ellipse cx={x} cy={botten - 2.} rx={0.15 * h} ry={0.026 * h} fill="url(#pjord)" />) } else { Svgr::empty() };
    fframes::svgr!(<g>{jord}{slag(x, botten - 3., SOL, form.into())}{skugga(x, botten - 2., sk * w, 1.)}{Svgr::from(b)}</g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Paris(Duva), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
pub const DUVAN: Stopp = Stopp { djur: "duva", rigg: include_str!("../../../../avsnitt/124-bussen-till-paris/dockor/duva/duva-rigg.json"), hojd: 260., fot: DUVA_FOT, nos_x: 60., x: 1040.,
    kliv: 240., kliv_d: 2.6, repliker: [("", R05), ("", R06), ("", R08), ("", 0.), ("", R10), ("", R11)], ..GRUND };
pub const KATTEN: Stopp = Stopp { djur: "katt", rigg: include_str!("../../../../avsnitt/124-bussen-till-paris/dockor/katt/katt-rigg.json"), hojd: 430., fot: KATT_FOT, nos_x: 60., x: 1160.,
    kliv: 0., handling: Handling::Paris(Katt), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// karusellen: x är mitten, bussen rullar `kryp` px i gisspausen
pub const KARUSELLEN: Stopp = Stopp { djur: "karusell", x: 1130., kliv_d: 2.5, kryp: 300., handling: Handling::Paris(Karusell), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 43, 44, 45, 46, 47 (41 och 42 i klippen utifrån, se `ute`)
pub const TORNET: Stopp = Stopp { djur: "torn", x: 1200., kryp: 0., handling: Handling::Paris(Torn), repliker: [("", R40), ("", R43), ("", R44), ("", R45), ("", R46), ("", R47)], ..GRUND };
/// duvans tre små steg i närbilden (fönstrets px)
const SMASTEG: f64 = 59.;
/// 07 *Duvan nickar när den går.* i närbild på duvan
const FAKTA: f64 = R07 + 0.9;

/// tornets klipp: [benen, mitten, hela tornet, tillbaka in till bussen]
pub(crate) fn ute(t: &Tider) -> [f64; 4] { let u1 = t.vem + R40 + 3.; let u2 = u1 + 0.5 + R41 + 0.9; let u3 = u2 + 0.5 + R42 + 0.9; [u1, u2, u3, t.hejda + R46 + 0.9] }
/// 0–3: vilket klipp utifrån (3 = toppen, när Malin säger namnet), None = inne i bussen
pub(crate) fn utifran(tt: &Tider, t: f64) -> Option<usize> { let u = ute(tt); let t = t + 1e-3; if t >= u[0] && t < u[1] { Some(0) } else if t >= u[1] && t < u[2] { Some(1) } else if t >= tt.handl && t < tt.k2 { Some(3) } else if t >= u[2] && t < u[3] { Some(2) } else { None } }
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker;
    let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, if djur == Duva { FAKTA } else { 0. });
    match djur {
        Duva => { let a = t.k2 + 0.9; narbild(&mut t, a, a, a, a + 0.5); }   // tre pick hinner klart, sedan hej då i samma bild
        Katt => { let a = t.k2 + 1.2 + SATT; let rad = a + 0.35; let b = rad + r[3].1 + 0.5; narbild(&mut t, a, rad, b, b + 0.4); let d = 0.9; t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }   // sträcker sig långt och länge, sätter sig, och somnar nästan i närbilden
        Karusell => { let a = t.k2 + 1.6; let rad = a + 0.35; let b = rad + r[3].1 + 0.5; narbild(&mut t, a, rad, b, b + 1.4); }   // snurrar ett varv i bild, närbild på hästarna, och hinner stanna
        Torn => {
            t.kliv = [t.vem + r[0].1 + 0.2, t.vem + r[0].1 + 2.6];
            let u3 = ute(&t)[2]; t.pop = u3 + 0.4; t.namn = t.pop + 0.5; t.handl = t.namn + r[1].1 + 1.3; t.m_handl = t.handl + 0.35; t.k2 = t.m_handl + r[2].1 + 0.7;
            t.harm = t.k2; t.m_harm = t.k2 + 0.35; t.k3 = t.m_harm + r[3].1 + 0.5; t.nick = t.k3 + 0.25; t.hejda = t.k3 + 0.6;
            t.tut = t.hejda + r[4].1 + 0.9 + 0.4; t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + r[5].1 + 4.8;
        }
    }
    t
}
/// Sanna 26/12: *"remove the parts similar to nallen smaskar med"*. k2–k3 är här närbilden på djuret eller saken med en sann sak om den (rad, från m_harm), och ingen närbild alls när a = b. Resten följer nicken
pub(crate) fn narbild(t: &mut Tider, a: f64, rad: f64, b: f64, nick: f64) { t.k2 = a; t.harm = a; t.m_harm = rad; t.k3 = b; let d = nick - t.nick; senare(t, d); }
/// så långt före närbilden slutar kattens sträckning, så att den hinner sätta sig i helbilden
const SATT: f64 = 1.75;
/// allt efter närbilden kommer d senare
pub(crate) fn senare(t: &mut Tider, d: f64) { for v in [&mut t.nick, &mut t.hejda, &mut t.tut, &mut t.aker, &mut t.slut] { *v += d; } t.gas = t.gas.map(|v| v + d); }

/// dockans läge: vridningen per del (grader), en dels glid (riggens px), hela djurets vridning kring `kring`
#[derive(Default, Clone)]
pub struct Pose { pub v: Vec<(&'static str, f64)>, pub glid: Vec<(&'static str, [f64; 2])>, pub hel: f64, pub kring: [f64; 2] }
impl Pose {
    pub(crate) fn g(&self, d: &str) -> f64 { self.v.iter().filter(|x| x.0 == d).map(|x| x.1).sum() }
    pub(crate) fn dx(&self, d: &str) -> [f64; 2] { self.glid.iter().filter(|x| x.0 == d).fold([0., 0.], |a, x| [a[0] + x.1[0], a[1] + x.1[1]]) }
}
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Duva => Pose { v: vec![("huvud", 2. * s(3.4, 0.)), ("vinge", 1. * s(2.8, 0.2))], glid: vec![("huvud", [7. * s(3.4, 0.1), 5. * s(2.8, 0.)])], ..Default::default() },
        Katt => Pose { v: vec![("svans", 5. * s(3., 0.)), ("huvud", 1.3 * s(3.6, 0.1)), ("ora", 2.5 * s(3., 0.))], ..Default::default() },
        _ => Pose::default(),
    }
}
/// ett steg: fas 0–1 per cykel, första halvan i marken (foten bakåt), andra halvan i luften. −1…1
pub(crate) fn steg(fas: f64) -> f64 { let f = fas.rem_euclid(1.); if f < 0.5 { 1. - 4. * f } else { -1. + 2. * mjuk((f - 0.5) * 2.) } }
/// duvan går: benen växelvis, huvudet skjuts fram en gång per steg och står sedan stilla i luften medan kroppen kommer efter
pub fn ga(p: &mut Pose, fas: f64, a: f64) {
    for (d, f) in [("ben", 0.), ("ben-bort", 0.5)] { p.v.push((d, 20. * a * steg(fas + 0.25 + f))); }
    p.glid.push(("huvud", nick(2. * fas, a))); p.v.push(("huvud", nick(2. * fas, a)[0] * 0.06));
}
/// huvudets nick, fas 0–1 per nick: snabbt fram (30 %), sedan står det still i luften medan kroppen går ikapp (NICK är nästan steget i riggens px). Halsen böjs med, se `hals`
pub fn nick(fas: f64, a: f64) -> [f64; 2] { let f = fas.rem_euclid(1.); let u = if f < 0.3 { mjuk(f / 0.3) } else { 1. - (f - 0.3) / 0.7 }; [NICK * a * (0.42 - u), 0.13 * NICK * a * u] }
const NICK: f64 = 112.;
/// duvan plockar smulor: kroppen lutar fram över benen (0–1) och halsen böjs ner tills näbben når marken (0–1)
pub fn plockar(p: &mut Pose, kropp: f64, hals: f64) { p.hel += PICK[0] * kropp; p.kring = DUVA_HOFT; for d in ["ben", "ben-bort"] { p.v.push((d, -PICK[0] * kropp)); } p.v.push(("huvud", PICK[1] * hals)); p.glid.push(("huvud", [PICK[2] * hals, PICK[3] * hals])); }
const PICK: [f64; 4] = [-36., -55., -60., 162.];

// ---- delar som böjs: bilden ligger i remsor (klipp-paris.py, `remsor`) och varje remsa får sin egen matris [a b c d e f] ----
pub(crate) type Mat = [f64; 6];
pub(crate) fn mul(m: Mat, n: Mat) -> Mat { [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]] }
pub(crate) fn vrid(grader: f64, [x, y]: [f64; 2]) -> Mat { let (s, c) = grader.to_radians().sin_cos(); [c, s, -s, c, x - c * x + s * y, y - s * x - c * y] }
pub(crate) fn pa(m: Mat, x: f64, y: f64) -> [f64; 2] { [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]] }
/// remsans matris: mitten i över- och underkanten hamnar precis där grannremsan har sin, så att det aldrig blir en glipa
pub(crate) fn remsa(r: &[f64], ma: Mat, mb: Mat) -> String {
    let (ya, yb, xa, xb) = (r[4], r[5], r[6], r[7]); let (p, q) = (pa(ma, xa, ya), pa(mb, xb, yb)); let ex = [(ma[0] + mb[0]) / 2., (ma[1] + mb[1]) / 2.];
    let ey = [(q[0] - p[0] - ex[0] * (xb - xa)) / (yb - ya), (q[1] - p[1] - ex[1] * (xb - xa)) / (yb - ya)];
    format!("matrix({:.5} {:.5} {:.5} {:.5} {:.3} {:.3})", ex[0], ex[1], ey[0], ey[1], p[0] - ex[0] * xa - ey[0] * ya, p[1] - ex[1] * xa - ey[1] * ya)
}
fn remsor(djur: &str) -> Vec<Vec<f64>> { RUTOR.with(|r| serde_json::from_value(r["remsor"][djur].clone()).expect("remsor")) }
/// duvans hals: huvudet tar hela rörelsen, halsens fäste i kroppen ingen, och halsen däremellan böjs mjukt
fn hals(p: &Pose, y: f64) -> Mat { let w = 1. - mjuk((y - 255.) / 185.); let (g, v) = (p.dx("huvud"), p.g("huvud")); mul([1., 0., 0., 1., g[0] * w, g[1] * w], vrid(v * w, [310., 415.])) }
/// kattens svans när den hänger: en våg som går från roten ut i spetsen. Matriserna från roten (sista remsan) till spetsen (första)
fn svansvag(r: &[Vec<f64>], t: f64) -> Vec<String> {
    let v = |y: f64| { let w = ((540. - y) / 414.).clamp(0., 1.); -18. * w + 15. * w * (TAU * t / 2.6 - 1.7 * w).sin() };
    let (mut m, mut fore, mut ut): (Mat, f64, Vec<String>) = ([1., 0., 0., 1., 0., 0.], 0., vec![]);
    for q in r.iter().rev() { let nu = v(q[4]); let mb = m; m = mul(m, vrid(nu - fore, [q[7], q[5]])); fore = nu; ut.push(remsa(q, m, mb)); }
    ut
}
/// katten sträcker på sig: rumpan i vädret och framtassarna långt fram, 0–1
pub fn stracker(p: &mut Pose, u: f64) { p.hel += STRACK[0] * u; p.kring = KATT_HOFT; for (d, v) in [("ben-bak", -STRACK[0]), ("ben-bak-bort", -STRACK[0]), ("ben-fram", STRACK[1]), ("ben-fram-bort", STRACK[1] + 6.), ("huvud", STRACK[2]), ("svans", STRACK[3])] { p.v.push((d, v * u)); } }
const STRACK: [f64; 4] = [-20., 78., 24., 16.];
/// katten sitter: kroppen upp, bakbenen fram under den, 0–1. Hur långt höften sjunker (riggens px)
pub fn sitter(p: &mut Pose, u: f64) { p.hel += SITT[0] * u; p.kring = KATT_HOFT; for (d, v) in [("ben-bak", SITT[1]), ("ben-bak-bort", SITT[1] - 6.), ("ben-fram", -SITT[0] + 4.), ("ben-fram-bort", -SITT[0] - 4.), ("huvud", SITT[2]), ("svans", SITT[3])] { p.v.push((d, v * u)); } for (d, g) in [("ben-fram", [35., 42.]), ("ben-fram-bort", [85., 101.]), ("ben-bak-bort", [69., -58.])] { p.glid.push((d, [g[0] * u, g[1] * u])); } }
pub const SITT: [f64; 5] = [40., 24., -34., -40., 118.];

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
        fframes::svgr!(<g opacity={mjuk((a.sin() - 0.1) / 0.05)}><rect x={cx - st / 2.} y={y_tak - 0.1 * takh} width={st} height={y_golv - y_tak + 0.1 * takh + 0.3 * golvh * GOLV_OVAN * a.sin()} rx={st / 2.} fill="#E3B65A" />{b(hastar[j % 3], cx, y_golv - 0.095 * h + dy, hh, k)}</g>) }).collect();
    fframes::svgr!(<g>{b(golv, x, botten, golvh, 1.)}{b(pel, x, y_golv + 0.25 * golvh * GOLV_OVAN, y_golv - y_tak + 0.12 * takh, 1.)}{hast}{b(tak, x, y_tak, takh, 1.)}</g>)
}
/// tornet med foten på (x, botten), h högt
pub fn tornet<'a>(x: f64, botten: f64, h: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (fil, bh) = if liten { TORN_LITEN } else { TORN }; ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - h * bh / 2.} y={botten - h} width={h * bh} height={h} preserveAspectRatio="none" />)).into() }

/// stoppens saker: x från djurets slutplats
/// 1: häcken som duvan står bakom, och kafébordet och stolen framför den
const HACK_X: f64 = 480.;
/// 2: fönstrets öppning och brädans ovansida. Blomlådan hänger framför brädan, och katten är i lådan, bakom blommorna (Sanna 28/12: *"should come out of flowers"*)
const BRADA: f64 = 590.;
const FONSTER_H: f64 = 560.;
const FONSTER_X: f64 = 10.;
const LADA_H: f64 = 225.;
/// lådans mitt från katten: lite åt vänster, så att nosen är bakom blommorna hela vägen upp
const LADA_X: f64 = -18.;
/// lådans botten, och jorden där kattens tassar står, gömda bakom blommorna
const LADA_Y: f64 = 762.;
const JORD: f64 = 640.;
/// 3: karusellens höjd och botten, och träden framför den som glider undan
const KAR_H: f64 = 640.;
const KAR_Y: f64 = 812.;
const UNDAN: f64 = 1060.;
/// 4: tornet i rutan: så högt att bara benen får plats
const TORN_H: f64 = 1980.;
const TORN_Y: f64 = 800.;
/// kaféet efter duvan (Sannas krav 2, 28/12): kafékvinnan säljer croissanten på sitt fat över disken. x från duvans slutplats, höjd
const KAFE_X: f64 = 1500.;
const KAFE_H: f64 = 560.;
/// kvinnans mitt i luckan (del av bildens bredd) och storlek
const KVINNA_X: f64 = 0.62;
const KVINNA_K: f64 = 0.00074;
/// som tokyo::kiosken: hon är ritad i bageriets fönster (kopenhamn.rs) och klippt mot luckan. vink: när hon vinkar, en enda gång. mat: croissanten på disken; i återblicken ritas den för sig (slut_paris.rs)
pub(crate) fn kafeet<'a>(id: &str, t: f64, vink: f64, x: f64, y: f64, h: f64, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KAFE.1; if !(-300. - w..1950. + w).contains(&x) { return Svgr::empty(); } let p = |a: f64, b: f64| (x + (a - 0.5) * w, y - (1. - b) * h); let [v, topp, ho, disk] = LUCKA;
    let k = KVINNA_K * h; let (mx, dy) = p(KVINNA_X, disk); let ((x0, y0), (x1, _)) = (p(v, topp), p(ho, topp)); let [bx, by, bh] = PA_DISKEN; let (px, py) = p(bx, by); let fh = bh * h; let fw = fh * CROISSANT_LITEN.1;
    let hon = crate::kopenhamn::i_fonstret_med(id, if (0. ..6.).contains(&(t - vink)) { t - vink } else { t.rem_euclid(9.) + 1800. }, mx + 126. * k, dy + 235. * k, 1341. * k, false, false, ctx);
    let fat = if mat { fframes::svgr!(<g><ellipse cx={px} cy={py - 2.} rx={0.42 * fw} ry={0.012 * h} fill="#7A4A18" opacity="0.35" />{ctx.get_image(CROISSANT_LITEN.0).map(|im| fframes::svgr!(<image href={im.href()} x={px - fw / 2.} y={py - fh} width={fw} height={fh} preserveAspectRatio="none" />))}</g>) } else { Svgr::empty() };
    fframes::svgr!(<g>{stall(t, KAFE, x, y, h, false, 0., ctx)}<clipPath id={format!("{id}-lucka")}><rect x={x0} y={y0} width={x1 - x0} height={dy - y0} /></clipPath><g clip-path={format!("url(#{id}-lucka)")}>{hon}</g>{fat}</g>)
}
/// det som glider förbi före och efter stoppet, framför husraden: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        // samma lyktor och träd som utifrån (`ute_saker`): den första lyktan står precis till vänster om fönstret när kameran åkt in
        Duva => &[(LYKTA, -2624., 796., 560.), (PARKTRAD, -971., 792., 600.), (LYKTA, -580., 796., 560.), (KAFE, KAFE_X, 806., KAFE_H)],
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
                // gömd: huvudet nickar fram bredvid stolen. Går ut, går tre små steg till i närbilden, plockar tre smulor
                let gomd = 1. - mjuk((t - tt.kliv[0]) / 0.3);
                let nara = fonster(t, tt.fakta[0], tt.fakta[1], 0.25); let vag = self.stopp.kliv * u + SMASTEG * mjuk((t - tt.fakta[0]) / (tt.fakta[1] - tt.fakta[0])) - SMASTEG;
                ga(&mut p, vag / 93., gar.max(nara)); p.glid.push(("huvud", nick((t - 0.3) / 0.85, gomd)));
                let pick = (0..3).map(|i| bump(t, tt.handl + 0.15 + 0.95 * i as f64, 0.8).powf(0.7)).fold(0., f64::max); let ner = fonster(t, tt.handl, tt.k2 - 0.35, 0.45);
                plockar(&mut p, ner * (0.85 + 0.15 * pick), ner * (0.45 + 0.55 * pick)); p.v.push(("huvud", -14. * nicka)); p.glid.push(("huvud", [-30. * nicka, 26. * nicka]));
                // det ben som står rakast bär: kroppen sjunker så att den foten är på marken
                let ner = 240. * (1. - p.g("ben").to_radians().cos().max(p.g("ben-bort").to_radians().cos())); let y = if p.hel == 0. { ner * rs } else { 0. };
                ([self.lag_x + self.stopp.kliv - vag - SMASTEG, MARKEN + y], rs, p)
            }
            Katt => {
                // reser sig rakt upp ur blommorna, där svansen hängde, sträcker sig, och sätter sig före hej då
                let upp = mjuk((t - tt.kliv[0]) / 1.4); let str_ = fonster(t, tt.handl, tt.k2 - SATT - 0.5, 1.1);
                stracker(&mut p, str_); let sitt = mjuk((t - tt.k2 + SATT - 0.65) / 0.9); sitter(&mut p, sitt); p.v.push(("huvud", -7. * nicka));
                ([self.lag_x, JORD + 330. * (1. - upp) - 42. * str_ + SITT[4] * rs * sitt], rs, p)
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
        let t = t + 1e-3;   // rutans tid avrundas nedåt: utan marginalen blir första rutan efter ett klipp den gamla kameran
        let tt = &self.t; let hel = ([960., 540.], 1.);
        // duvan går tre steg och plockar smulorna i samma närbild
        if (tt.fakta[0] - 0.2..tt.k2 + 0.15).contains(&t) { return (self.pa_px(djur, (tt.fakta[0] + tt.fakta[1]) / 2., [self.stopp.fot[0] - 60., self.stopp.fot[1] - 400.]), 2.6); }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            if djur == Torn { return if t < tt.kliv[0] - 0.2 { (Prov::i_bild([890., 420.]), 2.) } else { hel }; }   // raka klipp
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Duva => [1290., 620.], Katt => [1330., 610.], _ => [1130. + 0.8 * self.stopp.kryp, 290.] });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], 2.1_f64.powf(1. - u));
        }
        // närbild på katten och på trähästarna
        if djur == Katt { (self.pa_px(djur, tt.k2, [self.stopp.fot[0] - 130., self.stopp.fot[1] - 500.]), 2.) } else { (self.pa_px(djur, tt.k2, [-30., KAR_Y - 0.4 * KAR_H]), 2.1) }
    }
    /// dockan i riggens px: som md_docka, utan färger och med huvudets glid
    fn pa_docka<'a>(&self, l: &Lage, p: &Pose, bara: &[&str], id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let remsad = self.rigg["ansikte_pa"].as_str() == Some("huvud") && self.stopp.djur.starts_with("duva"); let halsen = if remsad { remsor("duva") } else { vec![] };
        let vr = |d: &str| { if remsad && d == "huvud" { return remsa(&halsen[0], hals(p, halsen[0][4]), hals(p, halsen[0][5])); } let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let tr = |d: &str| format!("{} {}", self.rigg["kopplad"][d].as_str().map(|k| vr(k)).unwrap_or_default(), vr(d));
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| bara.is_empty() || bara.contains(d)).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| if remsad && d == "huvud" {
            // nerifrån och upp, så att huvudet ligger överst
            let r: Vec<Svgr<'a>> = halsen.iter().enumerate().rev().map(|(i, q)| ctx.get_image(&format!("paris-{namn}-huvud-{i}.png")).map(|im| fframes::svgr!(<image href={im.href()} transform={remsa(q, hals(p, q[4]), hals(p, q[5]))} x={q[0]} y={q[1]} width={q[2]} height={q[3]} preserveAspectRatio="none" />)).into()).collect();
            Some(fframes::svgr!(<g filter={filter.to_string()}>{r}</g>)) } else { ctx.get_image(&format!("paris-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }) };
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
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| if v.0.0 == KAFE.0 { kafeet("pa-kafe", t, tt.aker + 1.6, x0 + v.1, v.2, v.3, true, ctx) } else { liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx) }).collect();
        let (q, rs, p) = self.pa_lage(djur, t); let x = q[0] - s;
        let mut l = self.lage(t); l.gul[1] = if djur == Duva { 13. } else { 17. } / rs; if t > tt.fakta[0] - 0.2 { l.gul[0] = -1.; }
        let gomd = t < tt.kliv[0]; let syns = (-900. ..2600.).contains(&x); let id = format!("pa-{}", self.stopp.djur);
        let docka = |bara: &[&str], id: &str, l: &Lage| if !syns { Svgr::empty() } else { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.5 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.pa_docka(l, &p, bara, id, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx);
        let scen = match djur {
            Duva => fframes::svgr!(<g>{skugga(x + 16., MARKEN + 2., 0.32 * rs * 1000., 1.)}{docka(&[], &id, &l)}{i(HACK, HACK_X, 812., 280.)}{i(BORD_TOMT, 440., 830., 245.)}{i(STOL2, 298., 840., 318.)}</g>),
            Katt => {
                // blundar långsamt till hej då
                let lang = fonster(t, tt.hejda + 0.1, tt.hejda + 1.3, 0.45); l.bl = l.bl.min(1. - lang).min(1. - fonster(t, tt.handl + 0.5, tt.k2 - SATT - 0.6, 0.4)).min(1. - fonster(t, tt.m_harm + 0.2, tt.k3 - 0.1, 1.1)); l.lock = 1. - l.bl;
                let ly = LADA_Y; let fx = FONSTER_X; let fy = BRADA + (1. - FONSTER_BRADA) * FONSTER_H;
                // svansen hänger fram mellan blommorna och ner över lådans kant, bakom blommorna och bladen, tills katten reser sig ur lådan på samma ställe
                let svans = if syns && t < tt.kliv[0] + 0.4 {
                    let ner = mjuk((t - tt.kliv[0]) / 0.45); let r = remsor("katt"); let n = r.len(); let v = [808.4, 521.1]; let q = [x0 + (808.4 - self.stopp.fot[0]) * rs, LADA_Y - 0.62 * LADA_H - 175. * ner];
                    let bit: Vec<Svgr<'a>> = svansvag(&r, t).into_iter().enumerate().map(|(k, tr)| { let i = n - 1 - k; let q = &r[i]; ctx.get_image(&format!("paris-katt-svans-{i}.png")).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} x={q[0]} y={q[1]} width={q[2]} height={q[3]} preserveAspectRatio="none" />)).into() }).collect();
                    let hela = fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({rs:.4}) rotate({KATT_HANG}) translate({} {})", q[0], q[1], -v[0], -v[1])}>{bit}</g>);
                    // dras rakt upp: det som är ovanför lådans kant är gömt bakom blommorna
                    fframes::svgr!(<g><clipPath id="paris-svans"><rect x="-3000" y={ly - 0.58 * LADA_H} width="9000" height="2000" /></clipPath><g clip-path="url(#paris-svans)">{vaggskugga(6., hela.clone())}{hela}</g></g>) } else { Svgr::empty() };
                let kropp = if gomd { Svgr::empty() } else { fframes::svgr!(<g><clipPath id="paris-brada"><rect x="-3000" y="-3000" width="9000" height={3000. + LADA_Y - 0.3 * LADA_H} /></clipPath><g clip-path="url(#paris-brada)">{docka(&[], &id, &l)}</g></g>) };
                let (v0, v1) = (x0 + 130. - 505. * VAGG.1, x0 + 130. + 505. * VAGG.1); let fw = FONSTER_H * FONSTER.1; let f0 = x0 + fx - fw / 2.;
                // väggen: stuprör vid hörnet, skugga på gatan åt höger och på marken. Luckorna, brädan och lådan kastar skugga på putsen, och rummet är mörkast upptill
                let ror = fframes::svgr!(<g><rect x={v0 + 26.} y="-260" width="12" height="1054" fill="#3C465C" opacity="0.2" /><rect x={v0 + 6.} y="-260" width="22" height="1058" rx="7" fill="#8494A3" /><rect x={v0 + 10.} y="-260" width="5" height="1050" rx="2" fill="#A9B7C3" />{[90., 420., 700.].into_iter().map(|y| fframes::svgr!(<rect x={v0 + 1.} y={y} width="32" height="13" rx="4" fill="#64758A" />)).collect::<Vec<Svgr<'a>>>()}</g>);
                fframes::svgr!(<g><rect x={v1 - 2.} y="-260" width="80" height="1066" fill="url(#pbort)" /><rect x={v0 - 8.} y="797" width={v1 - v0 + 10.} height="30" fill="url(#pner)" />{i(VAGG, 130., 800., 1010.)}{ror}{vaggskugga(11., i(FONSTER, fx, fy, FONSTER_H))}{i(FONSTER, fx, fy, FONSTER_H)}<rect x={f0 + 0.207 * fw} y={fy - 0.876 * FONSTER_H} width={0.586 * fw} height={0.32 * FONSTER_H} fill="url(#pner)" />{vaggskugga(9., i(LADA, LADA_X, ly, LADA_H))}{kropp}{i(LADA, LADA_X, ly, LADA_H)}{svans}{i(BLOMMOR, LADA_X, ly, LADA_H)}</g>)
            }
            Karusell => {
                let und = UNDAN * mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let bild = |liten| karusell(x0, KAR_Y, KAR_H, snurr(tt, t), liten, ctx); let k = 1. + 0.05 * bump(t, tt.pop, 0.45);
                let kast = slag(x0, KAR_Y - 8., SOL, karusell(0., 0., KAR_H, snurr(tt, t), false, ctx));
                let g = t - tt.pop; let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur(&id, vec![bild(false)], g, 17., [x0, KAR_Y - KAR_H / 2.], [x0 - 420., KAR_Y - KAR_H - 40., 840., KAR_H + 80.]) } else { Svgr::empty() };
                fframes::svgr!(<g>{kast}{skugga(x0, KAR_Y - 6., 0.46 * KAR_H, 1.)}<g transform={format!("translate({x0:.1} {KAR_Y}) scale({k:.4}) translate({:.1} {})", -x0, -KAR_Y)}>{gul}{bild(false)}</g>
                    {i(KASTANJETRAD, -140. - und, 836., 640.)}{i(PARKTRAD, 150. - und, 842., 600.)}{i(KASTANJETRAD, 440. - und, 838., 650.)}{i(HACK, 60. - und, 856., 190.)}</g>)
            }
            Torn => fframes::svgr!(<g>{slag(x0, TORN_Y - 4., [0.16, 0.045], tornet(0., 0., TORN_H, false, ctx))}{skugga(x0 - 0.42 * TORN_H * TORN.1, TORN_Y - 3., 190., 1.)}{skugga(x0 + 0.42 * TORN_H * TORN.1, TORN_Y - 3., 190., 1.)}{tornet(x0, TORN_Y, TORN_H, false, ctx)}</g>),
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// svansens vridning när den hänger över brädan
const KATT_HANG: f64 = 172.;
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
            if d == Torn { let u = ute(&t); eprintln!("{u:?}"); assert!(t.vem + R40 + 2.6 < u[0] && u[2] < t.pop && t.pop < t.handl && t.hejda + R46 < u[3] && u[3] < t.tut); }
        }
        let k = tider(Karusell, &KARUSELLEN); let v = snurr(&k, k.slut) * 6.; assert!((v - v.round()).abs() < 1e-6, "hästarna stannar snett: {v}");
    }
}
