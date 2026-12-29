//! 132 Bussen till Kapstaden: de fyra stoppen (pärlhönan, fyren, klippgrävlingen, Taffelberget). Som paris.rs och tokyo.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/132-bussen-till-kapstaden/dockor/bygg.py, lagren och måtten: ../klipp-kapstaden.py. Alla mått i fönstrets px (1640 × 923, ca 834 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 470. Berget finns bara till höger om `GRANS` (mitt i det höga huset som bussen kör förbi när den kommer in i stan), så det syns inte före stopp 4.
//! Fyren och berget har klipp utifrån, som ritas av kapstaden_vag.rs.
use crate::{blink, bump, fonster, gulkrita, kapstaden_matt::*, kapstaden_rader::*, kopenhamn::{bild, krus}, mjuk, paris::{defs, liv_sak, narbild, skugga, stall, vind, Pose}, paris_matt::Bild, paris_vag::glimt, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Parla, Fyr, Klipp, Berg }
use Djur::*;

pub const KAPSTADEN: Land = Land { bakgrund: "kapstaden.jpg", nara: Some(("", 1.)), saker: &[(GRASTUVA.0, GRASTUVA.1, 0.001, 0.)], liv: Some((stranden, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;
pub const MARKEN: f64 = 806.;

// ---- stranden och staden: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
/// husen på stranden: så fort glider de (1 = som djuren), botten
const HUS_P: f64 = 0.85;
const HUS_Y: f64 = 734.;
/// lagrets x per stopp, och var stopp 4 börjar
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::kapstaden_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("stranden: bakgrunden hinner runt ett varv {s:.0}"); } f.map(|f| f.lag_x) }) }
/// staden vid havet (Sanna 28/12: "bigger houses", "too little city"): x i fönstret när bussen står vid pärlhönan, (vänsterkanten, antal `STAD` vägg i vägg). Den har glidit förbi före stopp 2
const RADER: [(f64, usize); 2] = [(-2890., 4), (1700., 2)];
const STAD_H: f64 = 390.;
/// husraden på två djup, på en gata med kantsten: de färgade låga husen, och högre vita hus bakom. x: vänsterkanten, y: husens fot, h: radens höjd, n: antal rader, mark: där gatans kantsten möter sanden, dis: filtret
#[allow(clippy::too_many_arguments)]
pub fn husraden<'a>(x: f64, y: f64, h: f64, n: usize, liten: bool, mark: f64, dis: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (rad, bak) = if liten { (STAD_LITEN, PLATTA_LITEN) } else { (STAD, PLATTA_HUS) }; let w = h * rad.1; let hel = w * n as f64; if x > 2000. || x + hel < -80. { return Svgr::empty(); }
    let hb = 0.95 * h; let wb = hb * bak.1; let m = (hel / wb).floor().max(1.) as usize; let lucka = (hel - 0.06 * w) / m as f64;   // raden bakom står högre upp i backen och är lika lång
    let syns = |x: f64, w: f64| x < 2000. && x + w > -80.;
    let bort: Vec<Svgr<'a>> = (0..m).filter(|&i| syns(x + lucka * i as f64, wb)).map(|i| bild(bak, x + 0.03 * w + lucka * (i as f64 + 0.5), y - 0.5 * h, 1.02 * hb * (lucka / wb).max(1.), i % 2 == 1, ctx)).collect();
    let fram: Vec<Svgr<'a>> = (0..n).filter(|&i| syns(x + w * i as f64, w)).map(|i| bild(rad, x + w * (i as f64 + 0.5), y, h, false, ctx)).collect();
    let (g, gx, gb) = (0.075 * h, x - 0.05 * h, hel + 0.1 * h);
    fframes::svgr!(<g filter={dis.to_string()}><ellipse cx={gx + gb / 2.} cy={mark} rx={0.505 * gb} ry={0.3 * g} fill="#8C7F68" opacity="0.3" />{bort}{fram}<rect x={gx} y={y - 0.012 * h} width={gb} height={mark - y + 0.012 * h} rx={0.02 * h} fill="#E0D8CA" /><rect x={gx} y={mark - 0.42 * g} width={gb} height={0.42 * g} rx={0.012 * h} fill="#B5A994" /></g>)
}
/// kafémannen vinkar när kiosken glider förbi mellan pärlhönan och fyren, på fyrens klocka (den börjar om vid 0 i skarven)
const VINK: f64 = -4.2;
/// kakans fot under diskens bakre kant, i kioskens px
const KIOSK_DISK: f64 = 66.;
/// kiosken på stranden, där kafépersonen säljer den flätade kakan (Sanna 28/12: "food in kiosk with cafe man or woman"). (x, y): foten, h: höjden. Kakan ligger på ett fat på disken.
/// vink: när han vinkar, en enda gång (Sanna 28/12: "just wave once when in view")
pub fn kiosken<'a>(id: &str, t: f64, vink: f64, x: f64, y: f64, h: f64, kaka: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KIOSKEN.1; if !(-w..1980. + w).contains(&x) { return Svgr::empty(); }
    let k = h / KIOSK_WH[1]; let [v, _, ho, disk] = KIOSK_RUTA;
    // kafémannens fönster i bageriets px (1662 × 1341): 240–1024 på bredden, disken på 1106. Det läggs på kioskens
    let q = 0.95 * k * (ho - v) / 784.; let hk = 1341. * q; let kx = x - w / 2. + k * (v + 0.025 * (ho - v)) - 240. * q + 0.5 * hk * crate::kopenhamn_matt::BAGERI.1; let ky = y - h + k * disk - 1106. * q + hk;
    let (dx, dy, kh) = kaka_vid(h);
    fframes::svgr!(<g>{skugga(x, y - 1., 0.5 * w, 0.8)}{bild(KIOSKEN, x, y, h, false, ctx)}{crate::kopenhamn::i_fonstret_av(Some(crate::washington_matt::KAFEMAN), id, if (0. ..6.).contains(&(t - vink)) { t - vink } else { t.rem_euclid(9.) + 1800. }, kx, ky, hk, h < 700., false, ctx)}{bild(KIOSK_MARKIS, x, y, h, false, ctx)}{if kaka { bild(KAKAN_LITEN, x + dx, y - dy, kh, false, ctx) } else { Svgr::empty() }}</g>)
}
/// kakan på disken i en kiosk med höjden h: mitten i sidled från kioskens mitt, foten över marken, höjden
pub fn kaka_vid(h: f64) -> (f64, f64, f64) { let k = h / KIOSK_WH[1]; let [v, _, ho, disk] = KIOSK_RUTA; let b = 0.46 * (ho - v) * k; (k * (v + 0.29 * (ho - v) - KIOSK_WH[0] / 2.), h - k * (disk + KIOSK_DISK), b / KAKAN_LITEN.1) }
/// en sak längs vägen, i fönstret och i vägen in: kiosken har sin kaféperson
pub(crate) fn vag_sak<'a>(t: f64, b: Bild, l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if b.0 == KIOSKEN.0 { kiosken("ka-kiosk", t, VINK, l[0], l[1], l[2], true, ctx) } else { liv_sak(t, b, l, ctx) } }
fn stranden<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { strand(t, bx, HUS_Y, ctx) }
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit. Strandhusen har foten på hus_y
pub fn strand<'a>(t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen(); let vila = l[0] - PARLAN.x;
    let hus: Vec<Svgr<'a>> = RADER.iter().map(|&(e, n)| husraden(e + (vila - s) * HUS_P, hus_y, STAD_H, n, false, 794., "url(#pdis)", ctx)).collect();
    // molnen glider sakta bakom husen, som i london.rs, så att första bilden aldrig står stilla. Borta när berget kommer: där är molnduken det enda molnet
    let syns = mjuk((l[3] - s - 1900.) / 900.);
    let moln = if syns <= 0. { Svgr::empty() } else { crate::kopenhamn::molnen(t, bx, crate::brasilia_matt::MOLN1, &[(300., 96., 58.), (1130., 66., 48.), (1980., 104., 62.), (2760., 72., 52.)], ctx) };
    fframes::svgr!(<g>{defs()}<g opacity={syns}>{moln}</g>{havet(t, bx, HORISONT, STRAND, 1640.)}{hus}{staden(l[3] - s, ctx)}</g>)
}
/// lugna krusningar på havet och skummet längst in, som drar sig upp på sanden och tillbaka. o: horisonten, n: vattenlinjen
pub fn havet<'a>(t: f64, bx: f64, o: f64, n: f64, b: f64) -> Svgr<'a> { let k = (n - o) / 150.; fframes::svgr!(<g>{krus(t, bx, o + 14. * k, n - 10. * k, b, 0.55 * k)}{skum(t, bx, n, b, k, 0.9)}</g>) }
/// en rad skum tvärs över stranden vid y: vit, mjukt vågig, upp på sanden 9 px och tillbaka på 6 s
fn skum<'a>(t: f64, bx: f64, y: f64, b: f64, k: f64, op: f64) -> Svgr<'a> {
    let upp = 9. * k * (0.5 - 0.5 * (TAU * t / 6.).cos()); let kant = |x: f64, d: f64| y + d + upp + k * (4. * ((x + bx) / 97.).sin() + 3. * ((x + bx) / 41. + 0.5 * t).sin());
    let n = 60; let steg = (b + 80.) / n as f64; let over: String = (0..=n).map(|i| { let x = -40. + steg * i as f64; format!("{}{x:.1} {:.1}", if i == 0 { "M" } else { "L" }, kant(x, -9. * k - upp)) }).collect(); let under: String = (0..=n).rev().map(|i| { let x = -40. + steg * i as f64; format!("L{x:.1} {:.1}", kant(x, 0.)) }).collect();
    fframes::svgr!(<path d={format!("{over}{under}Z")} fill="#FDFEFC" opacity={op} />)
}

// ---- staden och berget (stopp 4), x0: stoppets mitt i fönstret ----
/// det höga husets högra kant, från stoppets mitt: vid fikapausen står den vid fönstrets högra kant, och när bussen har bromsat vid den vänstra
const HOGT_R: f64 = -1775.;
const HOGT_H: f64 = 1000.;
/// höger om den här linjen (mitt i det höga huset) finns staden och berget, vänster om den stranden
fn grans() -> f64 { HOGT_R - 0.5 * HOGT_H * HOGA_HUS.1 }
/// bergets överkant i fönstret, bergets bredd, och så fort det glider
pub const KANT_Y: f64 = 170.;
const BERG_W: f64 = 3400.;
const BERG_P: f64 = 0.06;
/// de låga husen med platta tak: högra kanten när bussen står still under kanten, höjden (den högsta)
const LAGA_R: f64 = -330.;
const RAD_H: f64 = 345.;
/// där husen börjar igen efter stoppet
const LAGA_IGEN: f64 = 930.;
fn staden<'a>(x0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let g = x0 + grans(); if g > 1700. { return Svgr::empty(); }
    let bx = 900. + (x0 - BERGET.x) * BERG_P;
    fframes::svgr!(<g><linearGradient id="kmark" gradientUnits="userSpaceOnUse" x1="0" y1={STRAND} x2="0" y2="923"><stop offset="0" stop-color={SAND_O} /><stop offset="1" stop-color={SAND_N} /></linearGradient>
        <clipPath id="kstad"><rect x={g} y="-20" width={(2600. - g).max(1.)} height="980" /></clipPath>
        <g clip-path="url(#kstad)">{berg(bx, KANT_Y, BERG_W, false, ctx)}<rect x={g} y="712" width={2600. - g} height="230" fill="url(#kmark)" /><rect x={g} y="700" width={2600. - g} height="26" fill="url(#pner)" opacity="0.6" /></g></g>)
}
/// berget med mitten på x och den raka överkanten på y, w brett
pub fn berg<'a>(x: f64, y: f64, w: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (fil, bh) = if liten { BERG_LITEN } else { BERG }; let h = w / bh; ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={y - BERG_KANT * h} width={w} height={h} preserveAspectRatio="none" />)).into() }

/// så lång tid tar molnet: banken stiger bakom kanten, duken rinner ner och stannar halvvägs
pub const MOLN_D: f64 = 4.8;
/// molnet bakom berget: banken stiger upp bakom den raka kanten. x: kantens mitt, y: kanten, w: kantens bredd
pub fn molnbank<'a>(t: f64, u: f64, x: f64, y: f64, w: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if u <= 0. { return Svgr::empty(); }
    let bw = 1.03 * w; let bh = bw / BANK.1; let upp = mjuk(u / 2.6); let dx = 0.004 * w * (TAU * t / 11.).sin();
    ctx.get_image(BANK.0).map(|im| fframes::svgr!(<image href={im.href()} x={x - bw / 2. + dx} y={y + 0.12 * bh - 0.94 * bh * upp} width={bw} height={bh} preserveAspectRatio="none" />)).into()
}
/// duken framför bergväggen: tre lager moln som rinner ner över kanten, sakta och olika fort, och stannar. Klippt precis i kanten, så att den alltid kommer uppifrån och aldrig går genom berget.
/// Den ligger bara på väggen: himlen vid sidorna är fri. Den börjar 0,011 av bredden ovanför kanten: annars syns bergets mörka överkant som en linje mellan banken och duken
pub fn molnduk<'a>(id: &str, t: f64, u: f64, x: f64, y: f64, w: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if u <= 0.7 { return Svgr::empty(); }
    // (bild, mitt i delar av bredden, bredd, längd ner, börjar, tar, spegelvänd)
    let delar: [(Bild, f64, f64, f64, f64, f64, bool); 5] = [(DUK2, -0.27, 0.47, 0.105, 0.9, 3.3, false), (DUK2, 0.25, 0.51, 0.115, 1.1, 3.4, true), (DUK, -0.02, 0.56, 0.150, 0.7, 3.9, false), (DUK, -0.335, 0.33, 0.125, 1.3, 3.4, true), (DUK, 0.335, 0.33, 0.135, 1.0, 3.7, false)];
    let form = || delar.iter().map(|&((fil, _), mx, b, l, a, d, vand)| { let v = mjuk((u - a) / d); if v <= 0. { return Svgr::empty(); } let (bw, h) = (b * w, l * w * (1. + 0.02 * (TAU * t / 7. + 9. * mx).sin())); let dx = 0.003 * w * (TAU * t / 9. + 5. * mx).sin();
        ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({:.2} {:.2}) scale({} 1)", x + mx * w + dx, y - 0.012 * w - h * (1. - v), if vand { -1 } else { 1 })} href={im.href()} x={-bw / 2.} y="0" width={bw} height={h} preserveAspectRatio="none" />)).into() }).collect::<Vec<Svgr<'a>>>();
    let r = 0.004 * w;
    fframes::svgr!(<g><clipPath id={format!("{id}-kant")}><rect x={x - 0.502 * w} y={y - 0.011 * w} width={1.004 * w} height={0.5 * w} /></clipPath>
        <filter id={format!("{id}-sk")} x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.29  0 0 0 0 0.4  0 0 0 0.3 0" /><feGaussianBlur stdDeviation={2. * r} /></filter>
        <g clip-path={format!("url(#{id}-kant)")}><g transform={format!("translate({:.1} {:.1})", 0.8 * r, 2.4 * r)} filter={format!("url(#{id}-sk)")}>{form()}</g>{form()}</g></g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Kapstaden(Parla), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// pärlhönan: springer fram ur busken åt vänster
pub const PARLAN: Stopp = Stopp { djur: "parlhona", rigg: include_str!("../../../../avsnitt/132-bussen-till-kapstaden/dockor/parlhona/parlhona-rigg.json"), hojd: 390., fot: PARLHONA_FOT, nos_x: 60., x: 850.,
    kliv: 400., kliv_d: 1.9, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// fyren: x är tornets mitt när bussen rullat klart
pub const FYREN: Stopp = Stopp { djur: "fyr", x: 1130., kliv_d: 2.6, kryp: 700., handling: Handling::Kapstaden(Fyr), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// klippgrävlingen: x är mitten på den platta stenen
pub const KLIPPIS: Stopp = Stopp { djur: "klippgravling", rigg: include_str!("../../../../avsnitt/132-bussen-till-kapstaden/dockor/klippgravling/klippgravling-rigg.json"), hojd: KLIPP_HOJD, fot: KLIPPGRAVLING_FOT, nos_x: 60., x: 950.,
    kliv_d: 2.4, handling: Handling::Kapstaden(Klipp), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 41, 42, 43, 46, 47 (44 och 45 i klippet utifrån, se `Moln`)
pub const BERGET: Stopp = Stopp { djur: "berg", x: 1200., kliv_d: 2.8, kryp: 640., handling: Handling::Kapstaden(Berg), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

/// det stora ögonblickets tider: ut till berget, 42, 43, molnet börjar, 44, 45, in till bussen igen
#[derive(Clone, Copy)]
pub struct Moln { pub ut: f64, pub m42: f64, pub m43: f64, pub kryper: f64, pub m44: f64, pub m45: f64, pub inn: f64 }
pub fn moln(namn: f64) -> Moln { let ut = namn + R41 + 1.3; let m42 = ut + 0.8; let m43 = m42 + R42 + 0.8; let kryper = m43 + R43 + 1.7; let m44 = kryper + 1.; let m45 = (m44 + R44 + 2.2).max(kryper + MOLN_D + 0.3); Moln { ut, m42, m43, kryper, m44, m45, inn: m45 + R45 + 1.6 } }
/// klippen utifrån: fyren vid havet, och hela berget. None = inne i bussen
pub(crate) fn utifran(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; match djur { Fyr => t >= tt.k2 && t < tt.k3, Berg => { let m = moln(tt.namn); t >= m.ut && t < m.inn } _ => false } }

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    let senare_tut = |t: &mut Tider, d: f64| { t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; };
    match djur {
        Parla => { let a = t.m_handl + R07 + 1.5; let rad = a + 0.5; let b = rad + R08 + 1.1; narbild(&mut t, a, rad, b, b + 0.3); senare_tut(&mut t, 1.0); }          // sprätter klart, närbild på prickarna, och två till hinner springa förbi före tutet
        Fyr => { let a = t.m_handl + R14 + 0.8; let rad = a + 1.; let b = rad + R15 + 1.3; narbild(&mut t, a, rad, b, b + 0.5); senare_tut(&mut t, 0.9); }                // lyktan i närbild, fyren utifrån, och en våg som hinner in
        Klipp => { let d = 0.25; t.vem += d; t.kliv = t.kliv.map(|v| v + d); t.pop += d; t.namn += d; t.handl += d; t.m_handl += d; let a = t.m_handl + R20 + 1.6; let rad = a + 0.6; let b = rad + R21 + 1.7; narbild(&mut t, a, rad, b, b + 0.3); }   // stenen öppnar ögat 0,6 s före 18
        Berg => {
            t.kliv = [t.vem + R40 + 0.3, t.vem + R40 + 0.3 + stopp.kliv_d]; t.pop = t.kliv[1] + 0.3; t.namn = t.pop + 0.4; let m = moln(t.namn);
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
        Parla => Pose { v: vec![("huvud", 2.5 * s(3.1, 0.)), ("vinge", 1.2 * s(2.6, 0.2))], ..Default::default() },
        Klipp => Pose { v: vec![("huvud", 1.6 * s(3.6, 0.)), ("ora", 3. * s(2.9, 0.3))], ..Default::default() },
        _ => Pose::default(),
    }
}

// ---- 1: pärlhönan ----
/// små snabba steg: fasen i steg, benen mot varandra, kroppen guppar och huvudet nickar
pub fn springer(p: &mut Pose, fas: f64, a: f64) { let q = (PI * fas).sin(); p.v.push(("ben", 30. * q * a)); p.v.push(("ben-bort", -30. * q * a)); p.v.push(("huvud", 5. * (TAU * fas).sin() * a)); p.v.push(("vinge", -4. * a)); }
/// ett sprätt med ena foten: fram, och ett snabbt drag bakåt genom sanden. u: s sedan det började, ger benets vinkel (+ = foten framåt, åt vänster)
fn sparkar(u: f64) -> f64 { if !(0. ..SPARK).contains(&u) { return 0.; } 26. * mjuk(u / 0.16) - 60. * mjuk((u - 0.18) / 0.12) + 34. * mjuk((u - 0.34) / 0.18) }
pub const SPARK: f64 = 0.52;
/// sprätter med ena foten och med den andra, och pickar två gånger. u: s sedan handlingen började
pub fn sprattar(p: &mut Pose, u: f64) {
    let mut lut = 0.; for &(s0, bort) in &SPRATT { let b = sparkar(u - s0); p.v.push((if bort { "ben-bort" } else { "ben" }, b)); if b != 0. { lut -= 3. * bump(u, s0, SPARK); } }
    let pick = [3.05, 3.55].iter().map(|&d| bump(u, d, 0.42)).fold(0., f64::max); p.hel = lut + PICK[0] * pick;
    for d in ["ben", "ben-bort"] { p.v.push((d, -p.hel)); } p.v.push(("huvud", PICK[1] * pick)); p.glid.push(("huvud", [PICK[2] * pick, PICK[3] * pick]));
}
/// sprätten: när de börjar (s efter handlingen) och om det är foten längst bort
pub const SPRATT: [(f64, bool); 5] = [(0.15, false), (0.72, true), (1.29, false), (1.86, true), (2.43, false)];
/// sanden som stänker bakåt (åt höger) från foten, och landar
fn stank<'a>(u: f64, x: f64, y: f64, k: f64, fro: i64) -> Svgr<'a> {
    if !(0. ..0.75).contains(&u) { return Svgr::empty(); }
    let r: Vec<Svgr<'a>> = (0..13).filter_map(|i| { let q = fro * 31 + i; let (vx, vy) = (k * (120. + 230. * h(q)), -k * (170. + 220. * h(q + 7))); let y1 = k * (vy / k * u + 0.5 * 1500. * u * u); if y1 > 10. * k * h(q + 3) + 2. { return None; }
        Some(fframes::svgr!(<ellipse cx={x + vx * u} cy={y + y1} rx={k * (4. + 5. * h(q + 11))} ry={k * (3.5 + 3.5 * h(q + 13))} fill={if h(q + 17) < 0.5 { "#E3CC9B" } else { "#D3B981" }} />)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
fn h(i: i64) -> f64 { let x = ((i as f64 * 12.9898).sin() * 43758.5453).abs(); x - x.floor() }
/// den krafsade fläcken i sanden: en mörkare grop och en liten hög bakom. v: hur mycket hon har krafsat
fn grop<'a>(x: f64, y: f64, v: f64) -> Svgr<'a> { fframes::svgr!(<g opacity={(1.4 * v).min(1.)}><ellipse cx={x} cy={y} rx={70. + 40. * v} ry={9. + 5. * v} fill="#DFC592" /><ellipse cx={x - 6.} cy={y - 1.} rx={48. + 30. * v} ry={5. + 3. * v} fill="#CFB37B" /><path d={format!("M{:.1} {:.1} q{:.1} {:.1} {:.1} 0 Z", x + 74., y + 6., 34., -30. * v, 78.)} fill="#EBD6A8" /></g>) }

// ---- 2: fyren ----
/// tornets höjd i fönstret, foten, var lyktan sitter (del av höjden ovanifrån: matt.json), och hur nära bussen den står i början
const FYR_H: f64 = 650.; const FYR_Y: f64 = 752.; const FYR_NARA: f64 = 1.72;
/// dynen: x från stoppets mitt, höjden
const DYN_X: f64 = -590.; const DYN_H: f64 = 262.;
/// tornets mitt i fönstret: långt bort före stoppet, närmare efteråt så att den hinner ur bild
fn fyr_x(x0: f64) -> f64 { let d = x0 - FYREN.x; FYREN.x + d * if d > 0. { 0.25 } else { 0.8 } }
/// vägen svänger bort från havet i gisspausen: fyren blir mindre medan kameran backar, och hela syns
fn fyr_k(tt: &Tider, t: f64) -> f64 { 1. + (FYR_NARA - 1.) * (1. - mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4))) }
/// den lilla båten långt ute (samma som i klippet utifrån) glider in från höger bakom tornet medan Malin frågar, så att närbilden på ränderna lever. Efter klippet utifrån har den seglat förbi
fn baten<'a>(tt: &Tider, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (x, y) = (1620. - 34. * (t - tt.vem), HORISONT - 30. + 1.2 * (TAU * t / 3.4).sin()); if t >= tt.k2 || x > 1720. { return Svgr::empty(); }
    fframes::svgr!(<g><ellipse cx={x} cy={y - 1.} rx="28" ry="3" fill="#FFFFFF" opacity="0.6" /><g transform={format!("rotate({:.2} {x:.1} {y:.1})", 1.6 * (TAU * t / 4.1).sin())}>{bild(BAT, x, y + 3., 54., true, ctx)}</g></g>)
}
/// en större våg som rullar in: från en bit ut till vattenbrynet på 2,6 s. Havet ritas 40 px högre upp än fyren. Den börjar bakom nallen (x 330), så att den inte går över huset vid vänsterkanten
fn vagen_in<'a>(t: f64, u: f64, bx: f64) -> Svgr<'a> { if !(0. ..3.4).contains(&u) { return Svgr::empty(); } let v = mjuk(u / 2.6); let y = HORISONT + 10. + (STRAND - 32. - HORISONT - 10.) * v; let k = 0.7 + 0.8 * v; fframes::svgr!(<g clip-path="url(#kvag)" opacity={mjuk(u / 0.5) * (1. - mjuk((u - 2.6) / 0.8))}><clipPath id="kvag"><rect x="330" y="0" width="1400" height="1000" /></clipPath><g transform={format!("translate(0 {:.1})", -9. * k)} opacity="0.55"><path d={format!("M-40 {y:.1} L1700 {y:.1} L1700 {:.1} L-40 {:.1} Z", y + 9. * k, y + 9. * k)} fill="#7CCFCB" /></g>{skum(t, bx + 300., y, 1640., k, 1.)}</g>) }

// ---- 3: klippgrävlingen ----
/// den platta stenen: höjden, foten. Ovansidan: STEN_TOPP (del av höjden)
const STEN_H: f64 = 190.; const STEN_Y: f64 = 812.;
pub const LIGG_Y: f64 = STEN_Y - STEN_H * (1. - STEN_TOPP);
/// stenen öppnar ögat så här långt efter klippet till detaljen; 18 kommer 0,6 s in
const OGA: f64 = 0.12;
/// bollen blir djuret: så långt in i klivet, och så lång tid
const RESER: f64 = 0.55; const BYTE: f64 = 0.26;
/// hopkrupen precis när stenen blivit ett djur (0–1): kroppen nere, benen under
pub fn hukar(p: &mut Pose, u: f64) { for d in ["kropp", "huvud"] { p.glid.push((d, [0., HUK[0] * u])); } p.v.push(("huvud", HUK[1] * u)); for (d, v, dy) in [("ben-fram", HUK[2], HUK[0]), ("ben-fram-bort", HUK[2] + 6., HUK[0]), ("ben-bak", HUK[3], HUK[4]), ("ben-bak-bort", HUK[3] + 6., HUK[4])] { p.v.push((d, v * u)); p.glid.push((d, [0., dy * u])); } }
/// platt på stenen med tassarna rakt ut (0–1): kroppen ner på stenen, frambenen framåt, bakbenen bakåt, hakan på stenen
pub fn platt(p: &mut Pose, u: f64) { p.glid.push(("kropp", [0., PLATT[0] * u])); p.glid.push(("huvud", [PLATT[1] * u, PLATT[2] * u])); p.v.push(("huvud", PLATT[3] * u));
    [("ben-fram", PLATT[4], PLATT[6], PLATT[8]), ("ben-fram-bort", PLATT[4] - 5., PLATT[6], PLATT[8]), ("ben-bak", PLATT[5], PLATT[7], PLATT[9]), ("ben-bak-bort", PLATT[5] + 5., PLATT[7], PLATT[9])].into_iter().for_each(|(d, v, dy, dx)| { p.v.push((d, v * u)); p.glid.push((d, [dx * u, dy * u])); }); }
/// sträcker på sig: framtassarna fram, baktassarna bak och nosen upp
pub fn stracker(p: &mut Pose, u: f64) { for d in ["kropp", "huvud"] { p.glid.push((d, [0., STRACK[0] * u])); } p.v.push(("huvud", STRACK[1] * u)); for (d, v, dy) in [("ben-fram", STRACK[2], STRACK[4]), ("ben-fram-bort", STRACK[2], STRACK[4]), ("ben-bak", STRACK[3], STRACK[5]), ("ben-bak-bort", STRACK[3], STRACK[5])] { p.v.push((d, v * u)); p.glid.push((d, [0., dy * u])); } }
/// stenen som är ett djur: den hopkurade bollen med ett öga (0 = stängt, 1 = öppet), foten på (x, y)
pub fn boll<'a>(t: f64, x: f64, y: f64, h: f64, oppet: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * BOLL.1; let a = 1. + 0.012 * (TAU * t / 2.8).sin(); let [ox, oy, r] = BOLL_OGA; let (ox, oy, r) = ((ox - 0.5) * w, (oy - 1.) * h, r * h);
    let oga = if oppet > 0.1 { fframes::svgr!(<g><ellipse cx={ox} cy={oy} rx={r} ry={1.1 * r * oppet} fill="#2B2523" /><circle cx={ox - 0.33 * r} cy={oy - 0.38 * r} r={0.31 * r * oppet} fill="#FFFFFF" opacity="0.9" /></g>) } else { Svgr::empty() };
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale(1 {a:.4})")}>{bild(BOLL, 0., 0., h, false, ctx)}{oga}</g>)
}

/// det som glider förbi före och efter stoppet: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        // de stora rosa blommorna syns första gången vid vägen in
        Parla => &[(BUSKE, -1330., 804., 190.), (GRASTUVA, -930., 808., 96.), (BUSKE_LITEN, -2560., 802., 170.), (GRASTUVA2, 900., 806., 84.)],
        // kiosken glider förbi framför staden innan fyren kommer, aldrig bakom bussen i första bilden (Sanna 28/12: "a bit distracting in this intro")
        Fyr => &[(KIOSKEN, -2400., 808., 600.), (GRASTUVA, 640., 808., 90.), (GRASTUVA2, 1190., 804., 84.)],
        Klipp => &[(GRASTUVA2, -1080., 806., 88.), (BUSKE_LITEN, 1240., 802., 160.)],
        Berg => &[],
    }
}

impl StoppFilm {
    /// var riggens fot är (lagret), skalan och posen
    fn ka_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t);
        match djur {
            Parla => {
                let u = ((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])).clamp(0., 1.); let v = mjuk(u); let gom = 1. - mjuk((t - tt.kliv[0]) / 0.5); let a = fonster(t, tt.kliv[0], tt.kliv[1] - 0.05, 0.18); let strack = v * self.stopp.kliv;
                springer(&mut p, strack / 44., a); p.v.push(("huvud", GOM_HUVUD * gom));          // huvudet nere bakom busken: bara ryggen syns
                p.kring = self.stopp.fot; sprattar(&mut p, t - tt.handl); p.v.push(("huvud", -9. * bump(t, tt.nick, 0.9)));
                ([self.lag_x + self.stopp.kliv * (1. - v), MARKEN - GOM_LYFT * gom - 5. * (PI * strack / 44.).sin().abs() * a], rs, p)
            }
            Klipp => {
                let u = t - tt.kliv[0] - RESER; let huk = 1. - mjuk((u - 0.3) / 0.9); hukar(&mut p, huk);
                // sträcker på sig med nosen upp, sedan ner platt
                let str = fonster(t, tt.handl + 0.05, tt.handl + 0.75, 0.35); stracker(&mut p, str);
                platt(&mut p, mjuk((t - tt.handl - 0.95) / 1.1));
                p.v.push(("ora", 13. * (TAU * 2.1 * (t - tt.nick)).sin() * fonster(t, tt.nick, tt.nick + 1.3, 0.2) + 9. * (TAU * 2.1 * (t - tt.pop)).sin() * fonster(t, tt.pop + 0.3, tt.pop + 1.1, 0.2)));
                ([self.lag_x, LIGG_Y], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn ka_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.ka_lage(djur, t); if matches!(djur, Fyr | Berg) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn ka_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        // raka klipp: halvbilden på det Malin berättar om, från strax före handlingen till k2
        if djur != Berg && t >= tt.handl - 0.25 && t < tt.k2 { return match djur { Parla => (Prov::i_bild([x + 30., 700.]), 2.3), Fyr => (Prov::i_bild([x, FYR_Y - FYR_H * (1. - LYKTA_Y)]), 2.7), _ => (Prov::i_bild([x - 10., LIGG_Y - 70.]), 2.5) }; }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Parla => [x + self.stopp.kliv + 10., 640.], Fyr => [x + 0.25 * self.stopp.kryp, 330.], Klipp => [x, LIGG_Y - 70.], Berg => [900., KANT_Y + 60.] });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], match djur { Klipp => 2.8_f64, Berg => 2.2 + 0.09 * ((t - tt.k1) / 3.5).clamp(0., 1.), _ => 2.2 }.powf(1. - u));   // berget står still: kameran kryper in 4 % under frågan, som på tåget i 129
        }
        match djur { Parla => (Prov::i_bild([x + 45., 640.]), 3.4), Klipp => (Prov::i_bild([x - 95., LIGG_Y - 62.]), 3.6), _ => hel }
    }
    /// dockan i riggens px, som to_docka (129): ytterkanten längst bak, delarna utan vit kant, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod
    fn ka_docka<'a>(&self, l: &Lage, p: &Pose, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        // örat följer huvudet
        let tr = |d: &str| if d == "ora" { format!("{} {}", vr("huvud"), vr("ora")) } else { vr(d) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("kapstaden-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i fikan och slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn ka_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.ka_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &format!("fri-{}{id}", self.stopp.djur), ctx) }

    pub(crate) fn ka_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| vag_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.ka_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x);
        let mut l = self.lage(t); l.gul[1] = 13. / rs; l.gl = 1.;
        let docka = |id: &str, l: &Lage| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.4 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.ka_docka(l, &p, id, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx); let iv = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, true, 0., ctx);
        let scen = match djur {
            Parla => {
                // två till springer förbi längre bort, bakom hönan och busken, när vi säger hej då
                let g = t - tt.k3 - 0.15; let till: Vec<Svgr<'a>> = if (0. ..4.6).contains(&g) && syns { [(0., 0.), (215., 0.45)].iter().enumerate().map(|(n, &(d, f))| { let hx = 1790. + d - 440. * g; let sk = 0.6 * rs; let mut p = Pose::default(); let fas = 440. * g / 38. + f; springer(&mut p, fas, 1.); let fot = self.stopp.fot;
                    if !(-260. ..1900.).contains(&hx) { return Svgr::empty(); } fframes::svgr!(<g>{skugga(hx, 750., 52., 0.8)}<g transform={format!("translate({hx:.1} {:.1}) scale({sk:.4}) translate({} {})", 750. - 3. * (PI * fas).sin().abs(), -fot[0], -fot[1])}>{self.ka_docka(&Lage { bl: 1., gl: 1., gul: [-1., 1.], ..Default::default() }, &p, &format!("till{n}"), ctx)}</g></g>) }).collect() } else { vec![] };
                let kraf = SPRATT.iter().map(|q| mjuk((t - tt.handl - q.0 - 0.2) / 0.3)).sum::<f64>() / SPRATT.len() as f64; let gx = x0 + 34.;
                let sand: Vec<Svgr<'a>> = SPRATT.iter().enumerate().map(|(n, q)| stank(t - tt.handl - q.0 - 0.2, gx, MARKEN + 1., 1., n as i64 + 3)).collect();
                let host = if syns { fframes::svgr!(<g>{skugga(x, MARKEN - 1., 92., 1. - 0.6 * mjuk((MARKEN - q[1]) / 60.))}<clipPath id="kgom"><rect x="-600" y="-200" width="3000" height={if t < tt.kliv[0] + 0.5 { 1012. } else { 1200. }} /></clipPath><g clip-path="url(#kgom)">{docka("parla", &l)}</g></g>) } else { Svgr::empty() };
                fframes::svgr!(<g>{i(GRASTUVA2, 640., 770., 74.)}{till}{if kraf > 0. { grop(gx + 20., MARKEN + 5., kraf) } else { Svgr::empty() }}{host}{sand}{i(BUSKE, self.stopp.kliv + 40., 814., BUSK_H)}{iv(BUSKE_LITEN, -640., 812., 150.)}{i(GRASTUVA, 740., 820., 100.)}</g>)
            }
            Fyr => {
                let (fx, k) = (fyr_x(x0), fyr_k(tt, t)); let pop = 1. + 0.03 * bump(t, tt.pop, 0.45); let g = t - tt.pop; let (hh, y) = (FYR_H * k * pop, FYR_Y + 14. * (k - 1.) / (FYR_NARA - 1.)); let form = || bild(FYREN_B, fx, y, hh, false, ctx);
                let gul = if (0. ..2.6).contains(&g) { let w = hh * FYREN_B.1; gulkrita::kontur("fyr", vec![form()], g, 14., [fx, y - hh / 2.], [fx - w / 2. - 50., y - hh - 50., w + 100., hh + 100.]) } else { Svgr::empty() };
                let torn = if (-260. ..1900.).contains(&fx) { fframes::svgr!(<g>{skugga(fx, y - 2., 0.46 * hh * FYREN_B.1, 0.9)}{gul}{form()}{glimt(fx - 0.018 * hh, y - hh * (1. - LYKTA_Y) - 0.012 * hh, 0.085 * hh, t - tt.handl - 0.2)}{glimt(fx - 0.018 * hh, y - hh * (1. - LYKTA_Y) - 0.012 * hh, 0.07 * hh, t - tt.handl - 2.2)}</g>) } else { Svgr::empty() };
                let bx = s * 0.15 + BG_FAS; let dyn_ = |b: Bild, dx: f64, y: f64, h: f64| bild(b, x0 + dx, y, h, false, ctx);   // dynerna går mjukt över i sanden: ingen skugga under
                fframes::svgr!(<g>{baten(tt, t, ctx)}{vagen_in(t, t - tt.k3 - 0.1, bx)}{torn}{dyn_(DYN_LAG, 760., 800., 92.)}{dyn_(DYN, DYN_X, 818., DYN_H)}{dyn_(DYN_LAG, -1500., 806., 110.)}</g>)
            }
            Klipp => {
                if !(-1900. ..3400.).contains(&x0) { return fframes::svgr!(<g>{vag}</g>); }
                // stenen tittar: ögat öppnas långsamt, blinkar en gång. Sedan ett litet gupp, och bollen blir djuret på samma plats
                let o0 = tt.k1 + OGA; let oppet = mjuk((t - o0) / 0.5) * (1. - bump(t, o0 + 2.1, 0.34)); let u = t - tt.kliv[0] - RESER; let v = mjuk(u / BYTE); let gupp = bump(t, tt.kliv[0] + RESER - 0.12, BYTE + 0.24);
                let bol = if v < 1. { fframes::svgr!(<g opacity={1. - mjuk((v - 0.5) * 2.)} transform={format!("translate({x:.1} {:.1}) scale({:.3} {:.3})", q[1], 1. + 0.07 * gupp, 1. - 0.09 * gupp)}>{boll(t, BOLL_X - self.stopp.x, 7., BOLL_H, oppet, ctx)}</g>) } else { Svgr::empty() };
                if t >= tt.k2 && t < tt.k3 { let b = blink_sakta(t - tt.k2 - 0.5).max(blink_sakta(t - tt.k2 - 2.5)); l.bl = 1. - b; l.lock = b; }
                let djuret = if v > 0. { fframes::svgr!(<g opacity={mjuk(v * 2.)} transform={format!("translate({x:.1} {:.1}) scale({:.3} {:.3}) translate({:.1} {:.1})", q[1], 1. + 0.05 * gupp, 1. - 0.07 * gupp, -x, -q[1])}>{docka("klippis", &l)}</g>) } else { Svgr::empty() };
                // solens varma ljus över stenen, starkare när den solar sig
                let sol = 0.5 + 0.5 * mjuk((t - tt.handl) / 1.5);
                fframes::svgr!(<g><radialGradient id="ksol"><stop offset="0" stop-color="#FFE9A6" stop-opacity="0.55" /><stop offset="1" stop-color="#FFE9A6" stop-opacity="0" /></radialGradient>
                    {i(STENHOG, 330., 776., 350.)}{i(RUND_STEN, -420., 786., 170.)}{i(SITTSTEN, 0., STEN_Y, STEN_H)}<ellipse cx={x} cy={LIGG_Y + 8.} rx="150" ry="13" fill="url(#gatskugga)" />
                    <ellipse cx={x0} cy={LIGG_Y - 40.} rx="420" ry="190" fill="url(#ksol)" opacity={sol} />{if syns { fframes::svgr!(<g>{bol}{djuret}</g>) } else { Svgr::empty() }}
                    {i(RUND_STEN, 440., 826., 150.)}{i(SMASTENAR, -300., 828., 62.)}{i(SMASTENAR, 700., 824., 70.)}</g>)
            }
            Berg => {
                let m = moln(tt.namn); let g = t - tt.pop; let bx = 900. + (x0 - BERGET.x) * BERG_P; let efter = t >= m.inn - 0.1;
                // landskapet (staden) ritas 40 px högre upp än djuren (BG_Y i kresa-savann): kopian av berget ligger på samma ställe
                const KY: f64 = KANT_Y - 40.; const FOT: f64 = 712. - 40.;
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("berg", vec![berg(bx, KY, BERG_W, false, ctx)], g, 17., [900., 460.], [-60., KY - 60., 1760., 900.]) } else { Svgr::empty() };
                // molnduken ligger kvar när vi är inne i bussen igen
                let (kx, kw) = (bx + 0.5 * (BERG_KANTB[0] + BERG_KANTB[1] - 1.) * BERG_W, (BERG_KANTB[1] - BERG_KANTB[0]) * BERG_W);
                let duk = if efter { fframes::svgr!(<g>{molnbank(t, 9., kx, KY, kw, ctx)}{molnduk("bduk", t, 9., kx, KY, kw, ctx)}</g>) } else { Svgr::empty() };
                let rw = RAD_H * STAD.1; let rad = |r: f64, n: usize| husraden(x0 + r, 782., RAD_H, n, false, 800., "url(#pdis)", ctx);   // två hela rader längs en gata, som i resten av staden
                let hw = HOGT_H * HOGA_HUS.1; let hogt = bild(HOGA_HUS, x0 + HOGT_R - hw / 2., 806., HOGT_H, false, ctx);
                // konturen runt berget syns ovanför kanten: den ritas under en kopia av berget, klippt i fönstret så att den aldrig når det höga huset
                let ovan = if (0. ..2.6).contains(&g) || efter { fframes::svgr!(<g><clipPath id="kvagg"><rect x="-60" y="-60" width="1760" height={FOT + 60.} /></clipPath><g clip-path="url(#kvagg)">{gul}{if efter { molnbank(t, 9., kx, KY, kw, ctx) } else { Svgr::empty() }}{berg(bx, KY, BERG_W, false, ctx)}{duk}</g></g>) } else { Svgr::empty() };
                fframes::svgr!(<g>{ovan}{rad(LAGA_R - 2. * rw, 2)}{rad(LAGA_IGEN, 3)}{i(BUSKE_LITEN, 120., 770., 110.)}{i(BUSKE_LITEN, 420., 764., 96.)}{i(GRASTUVA, -60., 812., 80.)}<rect x={x0 + HOGT_R - hw - 26.} y="800" width={hw + 52.} height="20" rx="7" fill="#E0D8CA" /><rect x={x0 + HOGT_R - hw - 26.} y="811" width={hw + 52.} height="9" rx="4" fill="#B5A994" />{hogt}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// en långsam blinkning (0–1), 0,9 s
fn blink_sakta(u: f64) -> f64 { mjuk(u / 0.3) * (1. - mjuk((u - 0.5) / 0.35)) }
/// blinkningarna i slutet
pub fn blinkar(t: f64) -> f64 { 1. - blink(t, &[2.2, 6.1, 10.4, 15.3, 19.6, 24.2, 28.8, 33.1, 37.]) }
/// vinden för gräset i klippen utifrån
pub fn vajar(t: f64, x: f64) -> f64 { 0.6 * vind(t, x) }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("kapstaden-rutor.json")).expect("kapstaden-rutor.json"));

/// Pingvinen som badar (Sanna 28/12, 3:12), i fikapausen och i återblicken. Origo är vattenlinjen under kroppens mitt, enheten är kroppens px i arket.
/// u: sekunder sedan den började komma upp ur vattnet. Delar: kropp, huvud och vinge, med den vita kanten bara runt hela djuret. Ögat ritas här
pub fn pingvin<'a>(u: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if u <= 0. { return Svgr::empty(); }
    const VATTEN: [f64; 2] = [655., 760.];   // kroppens mitt och vattenlinjen i arket
    let slag = |i: usize| 1.25 + 0.55 * (i % 3) as f64 + 2.9 * (i / 3) as f64;   // tre slag med vingen, en liten paus, tre till
    let upp = 1. - (1. - mjuk(u / 0.8)) * 1.0 + 0.05 * bump(u, 0.62, 0.6); let gung = (TAU * u / 2.1).sin();
    let vinge: f64 = -34. * (0..9).map(|i| bump(u, slag(i), 0.5)).sum::<f64>(); let huvud = 3.5 * (TAU * u / 2.6 + 0.6).sin() + 0.1 * vinge;
    let bl = [1.05, 3.4, 5.9].iter().map(|&b| bump(u, b, 0.2)).fold(0., f64::max);
    let tr = [String::new(), format!("rotate({huvud:.2} 380 380)"), format!("rotate({vinge:.2} 570 350)")];
    let delar = [("kropp", PING_KROPP), ("huvud", PING_HUVUD), ("vinge", PING_VINGE)];
    let lager = |kant: &str| -> Vec<Svgr<'a>> { delar.iter().zip(&tr).map(|((n, r), tr)| ctx.get_image(&format!("kapstaden-pingvin-{kant}{n}.png")).map(|im| fframes::svgr!(<image href={im.href()} transform={tr.clone()} x={r[0]} y={r[1]} width={r[2]} height={r[3]} preserveAspectRatio="none" />)).into()).collect() };
    let oga = if bl > 0.5 { fframes::svgr!(<path d="M168 -66 Q216 -28 264 -66" fill="none" stroke="#17161C" stroke-width="17" stroke-linecap="round" />) } else { fframes::svgr!(<g><circle cx="216" cy="-64" r="48" fill="#17161C" /><circle cx="200" cy="-82" r="16" fill="#FFFFFF" /></g>) };
    // vattenlinjen: allt under den är borta, med en liten våg
    let v = 10. * (TAU * u / 1.6).sin(); let linje = format!("M-3000 -3000 L3000 -3000 L3000 0 L700 0 Q350 {:.1} 0 0 Q-350 {:.1} -700 0 L-3000 0 Z", 34. + v, 34. - v);
    let ring = |r: f64, o: f64| fframes::svgr!(<path d={format!("M{:.1} -8 C{:.1} {:.1} {:.1} {:.1} {:.1} -8", -r, -0.62 * r, 0.115 * r, 0.62 * r, 0.115 * r, r)} fill="none" stroke="#FBFFFD" stroke-width="24" stroke-linecap="round" opacity={o} />);
    let ringar: Vec<Svgr<'a>> = (0..6).filter_map(|i| { let w = (u - 0.25 - 1.05 * i as f64) / 1.7; (0. ..1.).contains(&w).then(|| ring(640. + 250. * w, 0.75 * (1. - w))) }).collect();
    // stänket: när den kommer upp, och när vingen slår ner i vattnet. (börjar, från x, sprider sig)
    let stank: Vec<(f64, f64, f64)> = [(0.3, -430., -1.), (0.3, 430., 1.)].into_iter().chain((0..9).map(|i| (slag(i) + 0.36, 640., 1.))).collect();
    let droppar: Vec<Svgr<'a>> = stank.iter().flat_map(|&(b, x, h)| (0..5).filter_map(move |j| { let w = u - b - 0.02 * j as f64; let (vx, vy) = (h * [60., 230., -120., 380., 150.][j], [1500., 1150., 1050., 820., 820.][j]);
        let y = 3800. * 0.5 * w * w - vy * w; (w > 0. && y < 0.).then(|| fframes::svgr!(<circle cx={x + vx * w} cy={y} r={[34., 28., 24., 30., 20.][j]} fill="#FBFFFD" stroke="#79CFC8" stroke-width="7" />)) })).collect();
    fframes::svgr!(<g><clipPath id="pingvinvatten"><path d={linje} /></clipPath>
        <g clip-path="url(#pingvinvatten)"><g transform={format!("translate(0 {:.1}) rotate({:.2}) translate({} {})", 1180. * (1. - upp) + 12. * gung, 1.8 * (TAU * u / 2.1 + 0.8).sin(), -VATTEN[0], -VATTEN[1])}>{lager("kant-")}{lager("")}<g transform={tr[1].clone()}>{oga}</g></g></g>
        {ring(640., 0.9 * mjuk(u / 0.5))}{ringar}{droppar}</g>)
}
/// pingvinens plats och skala i strandbilden: vattenlinjen, och bildens px per px i arket
pub const BADAR: ([f64; 2], f64) = ([1400., 590.], 0.467);
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn ka_skarven_inte_i_mitten() { let mut ok = true; for f in crate::kapstaden_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn ka_tiderna_gar_framat() {
        for (d, s) in [(Parla, PARLAN), (Fyr, FYREN), (Klipp, KLIPPIS), (Berg, BERGET)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
        // de två tysta sekunderna finns, och molnet har stannat när Malin säger duken
        let t = tider(Berg, &BERGET); let m = moln(t.namn); assert!(m.m45 - m.m44 - R44 >= 2.0 && m.m45 >= m.kryper + MOLN_D);
        // berget är aldrig till vänster om det höga huset: bussen är framme vid huset i hela fikapausen
        let f = crate::kapstaden_vag::stoppen(); let g = f[3].lag_x + HOGT_R - f[2].s(f[2].t.slut); assert!(g > 1640., "det höga husets högra kant {g:.0}");
    }
}
