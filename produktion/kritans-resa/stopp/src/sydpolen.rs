//! 119 Bussen till Sydpolen: de fyra stoppen (albatrossen, sjöelefanten, späckhuggaren, pingvinerna). Som polen.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/119-bussen-till-sydpolen/rigg.py och riggtest.py (rörelserna), lagren och måtten: ../klipp-sydpolen.py. Alla mått i fönstrets px (1640 × 923, ca 834 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 385. Sakerna står där de syns när bussen har stannat; u = hur långt bussen är från stoppet, och pp(y) hur fort en punkt på höjden y glider (1 vid djuren).
use crate::{blink, bump, droppe, fonster, gulkrita, kopenhamn::{bild, krus}, mjuk, paris::{defs, dis, liv_sak, narbild, senare, skugga, stall, Pose}, paris_matt::Bild, sl, sydpolen_matt::*, sydpolen_rader::*, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Albatross, Sjoelefant, Spackhuggare, Pingvin }
use Djur::*;

pub const SYDPOLEN: Land = Land { bakgrund: "sydpolen.jpg", nara: Some(("", 1.)), saker: &[(BLOCK_1_LITEN.0, BLOCK_1_LITEN.1, 0.001, 0.)], liv: Some((gata, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 450.;
const HORISONT: f64 = 577.;
fn pp(y: f64) -> f64 { 0.15 + 0.85 * ((y - HORISONT) / 180.).clamp(0., 1.2).powf(0.5) }

// ---- landskapet långt bort: samma i fönstret, vägen in och fikapausen, räknat ur hur långt bussen kört. `gata` ligger 40 px högre än stoppens landskap (savann-prov: BG_Y) ----
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::sydpolen_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("sydpolen: bakgrunden hinner runt ett varv {s:.0}"); } f.map(|f| f.lag_x) }) }
/// remsan hav längst bort före stopp 1 (mitten när bussen står vid stoppet, halva bredden), och isen som ligger utspridd: stopp, x där, fot, höjd
const REMSA: [f64; 2] = [1010., 430.];
const LANGT: [(usize, Bild, f64, f64, f64); 8] = [(0, HOG_LITEN, 330., 604., 50.), (0, BLOCK_1_LITEN, 640., 612., 62.), (0, HOG_LITEN, 1560., 606., 64.), (1, HOG_LITEN, 560., 602., 56.), (1, BLOCK_2_LITEN, 850., 616., 78.), (2, BLOCK_2_LITEN, 640., 588., 88.), (3, HOG_LITEN, 480., 602., 52.), (3, BLOCK_2_LITEN, 705., 596., 84.)];
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit
pub fn gata<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen(); let u = |i: usize| l[i] - s - XS[i];
    let [m, b] = REMSA; let x = m + u(0) * 0.17; let remsa = if !(-600. ..2400.).contains(&x) { Svgr::empty() } else {
        fframes::svgr!(<g><path d={format!("M{:.1} 588 C{:.1} 578 {:.1} 576 {x:.1} 576 S{:.1} 578 {:.1} 588 C{:.1} 598 {:.1} 600 {x:.1} 600 S{:.1} 598 {:.1} 588 Z", x - b, x - 0.85 * b, x - 0.5 * b, x + 0.85 * b, x + b, x + 0.85 * b, x + 0.5 * b, x - 0.85 * b, x - b)} fill="#2E5C96" stroke="#BFE0F2" stroke-width="3" />
            <path d={format!("M{:.1} 584 q90 -4 180 0 t180 0 M{:.1} 591 q80 -3 160 0 t160 0", x - 240., x - 60.)} fill="none" stroke="#8DB9E2" stroke-width="3" stroke-linecap="round" /></g>) };
    let is: Vec<Svgr<'a>> = LANGT.iter().map(|&(i, b, x, y, h)| stall(t, b, x + u(i) * pp(y), y, h, false, 0., ctx)).collect();
    fframes::svgr!(<g>{defs()}{dis("sy-dis", 0.2)}<rect x="-1300" y="920" width="5300" height="200" fill="#DCEBF2" />{remsa}<g filter="url(#sy-dis)">{is}</g></g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.6, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Sydpolen(Albatross), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// djurens x när bussen står
const XS: [f64; 4] = [820., 1060., 1086., 1040.];
/// albatrossen: kliver fram bakom isblocket (repliker 05, 06, 07, 08, 10, 11)
pub const ALBATROSSEN: Stopp = Stopp { djur: "albatross", rigg: include_str!("../../../../assets/rekvisita/albatross/albatross-rigg.json"), hojd: 440., fot: [540., 1385.], nos_x: 133., x: XS[0], kliv: 470.,
    repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// sjöelefanten: hasar fram ur snön (12, 13, 14, 15, 17, 18)
pub const SJOELEFANTEN: Stopp = Stopp { djur: "sjoelefant", rigg: include_str!("../../../../assets/rekvisita/sjoelefant/sjoelefant-rigg.json"), hojd: 690., fot: [512., 940.], nos_x: 78., x: XS[1], kliv: 140.,
    handling: Handling::Sydpolen(Sjoelefant), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R17), ("", R18)], ..GRUND };
/// späckhuggaren i havet (19, 20, 21, 22, 24, 25; 23: `ser`)
pub const SPACKHUGGAREN: Stopp = Stopp { djur: "spackhuggare", rigg: include_str!("../../../../assets/rekvisita/spackhuggare/spackhuggare-rigg.json"), hojd: 560., fot: [768., 768.], nos_x: 108., x: XS[2],
    handling: Handling::Sydpolen(Spackhuggare), repliker: [("", R19), ("", R20), ("", R21), ("", R22), ("", R24), ("", R25)], ..GRUND };
/// pingvinerna (42, 43, 44, 47, 48, 49; 45 och 46: `skutt`)
pub const PINGVINERNA: Stopp = Stopp { djur: "pingvin", rigg: include_str!("../../../../assets/rekvisita/pingvin-docka/pingvin-rigg.json"), hojd: 403., fot: [540., 940.], nos_x: 280., x: XS[3], kliv_d: 1.2,
    handling: Handling::Sydpolen(Pingvin), repliker: [("", R42), ("", R43), ("", R44), ("", R47), ("", R48), ("", R49)], ..GRUND };

/// när Malin säger 23, efter närbilden på nallen
pub fn ser(k3: f64) -> f64 { k3 + 0.5 }
/// pingvinernas tider: första bubblan, hoppen, 45, den sista bubblan, 46
#[derive(Clone, Copy)]
pub struct Skutt { pub bub: f64, pub tyst: f64, pub hopp: [f64; 3], pub m45: f64, pub sist: f64, pub m46: f64 }
/// i luften, och hur länge var och en vaggar när den landat
pub const LUFT: f64 = 0.9; const VAGGAR: [f64; 3] = [1., 0.9, 1.5];
pub fn skutt() -> Skutt {
    let bub = 6.3; let giss = bub + 0.6 + R42; let h1 = giss + 3.; let h2 = h1 + LUFT + VAGGAR[0] + 0.3 + R43 + 0.7; let m45 = h2 + LUFT + VAGGAR[1] + R44 + 1.; let sist = m45 + R45 + 1.5; let h3 = sist + 1.7;
    Skutt { bub, tyst: giss + 1.9, hopp: [h1, h2, h3], m45, sist, m46: h3 + LUFT + VAGGAR[2] }
}
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        // närbilden (handl–k2) med den sanna saken först, sedan det stora i helbild
        Albatross => { let a = t.k2; narbild(&mut t, a, a + 0.8, a, a + FALLER[1] + 0.2); }
        Sjoelefant => { let a = t.k2; narbild(&mut t, a, a + BROL[1] + 0.15, a, a + BROL[1] + 0.15 + R15 + 0.6); }
        Spackhuggare => { let a = t.k2; let b = a + 0.5 + R22 + 0.6; let n = ser(b) + R23 + 1.; narbild(&mut t, a, a + 0.5, b, n); senare(&mut t, -0.5); t.nick = n; }
        Pingvin => {
            let m = skutt(); t.k1 = m.bub; t.vem = m.bub + 0.6; let g = t.vem + R42; t.kliv = [g + 0.3, g + 1.5]; t.pop = m.hopp[0] + LUFT + VAGGAR[0]; t.namn = t.pop + 0.3; t.handl = m.hopp[1]; t.m_handl = m.hopp[1] + LUFT + VAGGAR[1];
            t.k2 = m.m46 + R46 + 0.7; t.harm = t.k2; t.m_harm = t.k2 + 0.5; t.k3 = t.m_harm + R47 + 0.9; t.nick = t.k3 + 0.3; t.hejda = t.nick + 0.5;
            t.tut = t.hejda + R48 + 0.9; t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R49 + 4.8;
        }
    }
    t
}

/// det som bara dessa djur har: vingarna utfällda (den nära, den bortre), sjöelefantens nos (px åt sidan) och runda mun
#[derive(Default, Clone, Copy)]
pub struct Eget { pub ut: [f64; 2], pub nos: f64, pub gap: f64 }
/// lugn vila, samma i fönstret, i fikan och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    let v = match djur {
        Albatross => vec![("huvud", 1.4 * s(3.6, 0.)), ("vinge", 0.8 * s(2.9, 0.2))],
        Sjoelefant => vec![("huvud", 1.2 * s(4.2, 0.)), ("bakfena", 3. * s(3.1, 0.3))],
        Spackhuggare => vec![("fena", 4. * s(3.4, 0.)), ("fena-bort", 4. * s(3.4, 0.3))],
        Pingvin => vec![("huvud", 1.4 * s(3.2, 0.)), ("vinge", -1.5 * s(2.7, 0.2)), ("vinge-bort", 1.5 * s(2.7, 0.4)), ("svans", 6. * s(1.7, 0.))],
    };
    Pose { v, ..Default::default() }
}
/// vingarna fälls upp och bakåt: vinkeln och längden för (nära, bortre)
fn vingarna(p: &mut Pose, t: f64, ut: [f64; 2]) { p.v.push(("vinge-ut", 14. - 62. * ut[0] - 1.5 * ut[0] * (t / 0.5).sin())); p.v.push(("vinge-ut-bort", 14. - 77. * ut[1] - 1.5 * ut[1] * (t / 0.5 + 0.4).sin())); }
/// albatrossen flyger åt vänster med vingarna ut, i fikan
pub fn flyger(t: f64) -> (Pose, Eget) { let mut p = vila(Albatross, t); let v = (TAU * t / 1.5).sin(); vingarna(&mut p, t, [1., 1.]); p.v.push(("vinge-ut", 9. * v)); p.v.push(("vinge-ut-bort", 9. * v)); for b in ["ben-1", "ben-2"] { p.v.push((b, -62.)); } (p, Eget { ut: [1., 1.], ..Default::default() }) }

// ---- 1: albatrossen ----
/// när vingarna fälls ut (från k2), och när de är infällda igen
const FALLER: [f64; 2] = [0.2, 5.2];
/// isblocket den står bakom, från dess plats: x, fot, höjd. Fötterna: bakom blocket, framme
const BLOCKET: [f64; 3] = [500., 745., 332.]; const A_FOT: [f64; 2] = [736., 752.];
// ---- 2: sjöelefanten ----
/// bröllet från k2: huvudet lyfts strax före
const BROL: [f64; 2] = [0.8, 2.2];
const S_FOT: f64 = 754.;
/// nosen dinglar två gånger i närbilden, från handl
fn dinglar(u: f64) -> f64 { if u < 0. { 0. } else { 17. * (-0.55 * u).exp() * (TAU * u / 1.5).sin() } }
// ---- 3: späckhuggaren ----
const YTAN: f64 = 683.;
/// kroppens lutning och hur djupt mitten ligger under ytan: bara fenan, huvudet lite uppe, högt uppe, borta
const LAGEN: [[f64; 2]; 4] = [[0., 104.], [36., 62.], [62., 4.], [40., 470.]];
/// havet: vänstra och högra stranden där bussen står
const HAVET: [f64; 2] = [-420., 1790.];
/// iskanten närmast oss i havsbilden (fönstret visar ner till ca 834)
const NARA: f64 = 803.;
// ---- 4: pingvinerna ----
/// x, fot, skala av den största
pub const TRE: [[f64; 3]; 3] = [[820., 757., 1.], [1069., 755., 0.91], [1273., 752., 0.62]];
/// bubblornas plats, och iskantens överkant och fot
const BUBBLOR: [f64; 2] = [1086., 676.]; const KANTEN: [f64; 2] = [701., 879.];
fn uppe(i: usize) -> f64 { 266. * TRE[i][2] }

/// ringar på vattnet runt (x, y), ritade som kritstreck: en ljus kam med en mörk dal utanför, i brutna bågar som vidgas och tonar bort.
/// Halvan bakom djuret (fram = false) ritas före djuret, med det ljusa, rörda vattnet innanför, och halvan framför ritas efter (Sanna 30/12: "polish water circles").
/// b: ringens halva bredd, fas: s sedan ringarna började
pub fn ringar<'a>(id: &str, fas: f64, x: f64, y: f64, b: f64, op: f64, fram: bool) -> Svgr<'a> {
    if op <= 0.01 || b < 4. { return Svgr::empty(); }
    let r: Vec<Svgr<'a>> = (0..3).map(|k| { let w = (fas / 2.8 + k as f64 / 3.).rem_euclid(1.); let (rx, ry) = (b * (0.66 + 0.5 * w), 0.15 * b * (0.66 + 0.5 * w)); let o = op * (PI * w).sin().powf(0.8);
        let c = PI * (3. * (rx + ry) - ((3. * rx + ry) * (rx + 3. * ry)).sqrt()); let tj = (b / 150.).clamp(0.45, 1.2);
        let streck = format!("{:.1} {:.1} {:.1} {:.1} {:.1} {:.1}", 0.34 * c, 0.05 * c, 0.2 * c, 0.07 * c, 0.24 * c, 0.1 * c);
        fframes::svgr!(<g fill="none" stroke-linecap="round" stroke-dasharray={streck} stroke-dashoffset={c * (0.13 + 0.31 * k as f64)}>
            <ellipse cx={x} cy={y + 3. * tj} rx={rx + 3. * tj} ry={ry + 2.5 * tj} stroke="#16376A" stroke-width={tj * 6. * (1. - 0.5 * w)} opacity={0.4 * o} />
            <ellipse cx={x} cy={y} rx={rx} ry={ry} stroke="#CFE9FA" stroke-width={tj * (6.5 * (1. - 0.55 * w) + 1.5)} opacity={0.85 * o} /></g>).into() }).collect();
    let rort = if fram { Svgr::empty() } else { fframes::svgr!(<g><radialGradient id={format!("{id}-g")}><stop offset="0.25" stop-color="#5C96D4" stop-opacity="0.55" /><stop offset="1" stop-color="#5C96D4" stop-opacity="0" /></radialGradient>
        <ellipse cx={x} cy={y + 2.} rx={0.95 * b} ry={0.17 * b} fill={format!("url(#{id}-g)")} opacity={op.min(1.)} /></g>) };
    let y0 = if fram { y } else { y - 600. };
    fframes::svgr!(<g>{rort}<clipPath id={id.to_string()}><rect x={x - 3. * b} y={y0} width={6. * b} height="600" /></clipPath><g clip-path={format!("url(#{id})")}>{r}</g></g>)
}

/// det som glider förbi före och efter stoppet: x från djurets plats, fot, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Albatross => &[(HOG, -1250., 800., 120.), (HOG_LITEN, 1010., 640., 80.), (DRIVA_LAG, 1500., 830., 150.)],
        Sjoelefant => &[(HOG, 900., 806., 120.), (BLOCK_2, 1290., 770., 230.)],
        Spackhuggare => &[(HOG, -1950., 800., 130.)],
        Pingvin => &[(HOG, -1080., 806., 130.), (BLOCK_1, 1250., 770., 220.), (HOG, 1750., 806., 120.)],
    }
}

impl StoppFilm {
    /// var riggens fot är (lagret), posen och det egna
    fn sy_lage(&self, djur: Djur, t: f64) -> ([f64; 2], Pose, Eget) {
        let tt = &self.t; let mut p = vila(djur, t); p.kring = self.stopp.fot; let mut e = Eget::default(); let u = t - tt.kliv[0];
        match djur {
            Albatross => {
                // vingspetsen sticker upp bakom blocket, vickar och fälls ner; sedan kliver den fram
                let ner = mjuk((u + 0.1) / 0.6); let v = mjuk((u - 0.45) / (self.stopp.kliv_d - 0.45)); let a = fonster(u, 0.45, self.stopp.kliv_d - 0.1, 0.25); let fas = v * self.stopp.kliv / 62.;
                if u < 0.6 { e.ut = [(1. - ner).max(0.03), 0.]; }
                let h = t - tt.k2; if h > 0. { let f = mjuk((h - FALLER[0]) / 1.4) * (1. - mjuk((h - FALLER[1] + 1.2) / 1.2)); e.ut = [f, f]; p.v.push(("huvud", 5. * f)); }
                vingarna(&mut p, t, e.ut); if u < 0.6 { p.v.push(("vinge-ut", -34. * (1. - ner) + 7. * (TAU * 1.5 * (t - tt.vem)).sin() * fonster(t, tt.vem + 0.2, tt.vem + 1.6, 0.25))); }
                let q = (PI * fas).sin(); p.v.push(("ben-1", 17. * q * a)); p.v.push(("ben-2", -17. * q * a)); p.hel = 2.2 * (PI * fas).cos() * a;
                p.v.push(("vinge", -4. * fonster(t, tt.handl + 0.5, tt.handl + 2., 0.5))); p.v.push(("huvud", -9. * bump(t, tt.nick, 1.)));
                ([self.lag_x + self.stopp.kliv * (1. - v), A_FOT[0] + (A_FOT[1] - A_FOT[0]) * v - 4. * q.abs() * a], p, e)
            }
            Sjoelefant => {
                // två hasningar, med ett litet lyft i varje
                let drag = |a: f64| mjuk((u - a) / 0.8); let v = 0.56 * drag(0.75) + 0.44 * drag(1.75); let lyft = (PI * drag(0.75)).sin() + (PI * drag(1.75)).sin();
                p.v.push(("fena", -8. * lyft)); p.v.push(("fena-bort", 8. * lyft)); p.v.push(("huvud", 3. * lyft));
                e.nos = 9. * (TAU * 1.7 * (t - tt.vem)).sin() * fonster(t, tt.vem - 0.2, tt.vem + 2.4, 0.3) + dinglar(t - tt.handl - 0.5);
                let h = t - tt.k2; e.gap = mjuk((h - BROL[0]) / 0.2) * (1. - mjuk((h - BROL[1] + 0.25) / 0.25)); if e.gap > 0.01 { e.nos += 6. * e.gap * (h / 0.16).sin(); }
                p.v.push(("huvud", 8. * fonster(h, 0.25, BROL[1] + 0.5, 0.5) - 6. * bump(t, tt.nick, 1.)));
                ([self.lag_x + self.stopp.kliv * (1. - v), S_FOT], p, e)
            }
            Spackhuggare => {
                let sjunk = |a: f64, d: f64| mjuk((t - a) / d); let [f, l, h, b] = LAGEN; let mut g = f[0] + 2.5 * bump(t, tt.vem + 0.3, 0.5) - 2.5 * bump(t, tt.vem + 0.9, 0.5); let mut dj = f[1];
                let ner = sjunk(tt.kliv[0], 0.95); dj += (b[1] - f[1]) * ner;
                if u > 0.95 { let v = sjunk(tt.kliv[0] + 1., 1.35); g = l[0]; dj = b[1] + (l[1] - b[1]) * v; }
                let v = sjunk(tt.handl, 1.5); g += (h[0] - l[0]) * v; dj += (h[1] - l[1]) * v;
                g -= 9. * bump(t, tt.nick, 1.1); let v = sjunk(tt.nick + 1.2, 1.9); g += (b[0] - h[0]) * v; dj += (b[1] - h[1]) * v;
                p.hel = g + 1.2 * (TAU * t / 4.1).sin(); p.v.push(("fena", 10. * v.max(sjunk(tt.handl, 1.5)))); p.v.push(("fena-bort", 14. * sjunk(tt.handl, 1.5)));
                ([self.lag_x, YTAN + dj + 5. * (TAU * t / 3.2).sin()], p, e)
            }
            Pingvin => ([self.lag_x, TRE[0][1]], p, e),
        }
    }
    /// pingvin i: (x, fot, lutning, ihopsjunken, pose, framför iskanten?), i fönstrets px vid stoppet
    fn sy_pingvin(&self, i: usize, t: f64) -> Option<([f64; 2], f64, f64, Pose, bool)> {
        let m = skutt(); let [x, y, k] = TRE[i]; let e = t - m.hopp[i]; let b = 293. * k; let gomd = KANTEN[0] + 34. + b - y;          // så långt under foten att hela huvudet är bakom iskanten
        let mut p = vila(Pingvin, t + 0.9 * i as f64); p.kring = self.stopp.fot; let nick = bump(t, self.t.nick + 0.28 * i as f64, 0.9); p.v.push(("huvud", -11. * nick));
        if e < 0. {
            // den minsta tittar upp en gång först
            if i != 2 || e < -1.25 { return None; } let u = fonster(e, -1.2, -0.25, 0.3); return Some(([x + uppe(i), y + gomd - 0.42 * b * u], 0., 0., p, false));
        }
        let u = (e / LUFT).min(1.); let l = e - LUFT; let luft = (PI * u).sin(); let hojd = 1.16 * b + 60.;
        p.v.push(("vinge", -30. * luft)); p.v.push(("vinge-bort", 24. * luft));
        let (mut lut, mut ihop) = (-10. * (1. - u), 0.);
        if l > 0. { let (a, d) = if i == 2 { (9., 1.3) } else { (7., 2.2) }; lut = -a * (-d * l).exp() * (TAU * l / 0.62).sin(); ihop = 0.07 * bump(l, 0., 0.28); let v = 16. * (-1.6 * l).exp(); p.v.push(("vinge", -v)); p.v.push(("vinge-bort", v)); }
        // de som står tittar ner i vattnet före nästa hopp
        let titta = if i == 0 { fonster(t, m.hopp[1] - 1.1, m.hopp[1] + 0.8, 0.4) } else { 0. } + if i < 2 { fonster(t, m.m45 - 0.5, m.hopp[2] + 0.7, 0.4) } else { 0. }; p.v.push(("huvud", -13. * titta));
        Some(([x + uppe(i) * (1. - u), y + gomd * (1. - u) - 4. * hojd * u * (1. - u)], lut, ihop, p, u > 0.5))
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn sy_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] { let (q, _, _) = self.sy_lage(djur, t); let rs = self.rs(); Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs]) }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn sy_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3; let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x; let nalle = || { let (c, h) = self.nalle; ([c[0], c[1] - 0.12 * h], 2.4) };
        match djur { Albatross if t >= tt.handl && t < tt.k2 => return (Prov::i_bild([x + 40., 590.]), 2.3), Sjoelefant if t >= tt.handl && t < tt.k2 => return (Prov::i_bild([x - 120., 545.]), 2.1), Spackhuggare | Pingvin if t >= tt.k2 && t < tt.k3 => return nalle(), _ => {} }
        if t < tt.k1 || t >= tt.kliv[1] + 0.2 { return hel; }
        let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let (del, z) = match djur { Albatross => ([x + 560., 330.], 2.1), Sjoelefant => ([x - 110., 520.], 2.3), Spackhuggare => ([x + 45., 610.], 2.5), Pingvin => ([BUBBLOR[0] + 30., 660.], 2.3) }; let del = Prov::i_bild(del);
        ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], f64::powf(z, 1. - u))
    }
    /// dockan i riggens px, som pl_docka men med kanten inbakad i delarna: gul kontur längst bak, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod
    fn sy_docka<'a>(&self, l: &Lage, p: &Pose, e: Eget, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten"); let liten = namn != rigg;
        let tr = |d: &str| { let g = p.dx(d); let (x, y) = (self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])); let lang = match d { "vinge-ut" => 0.5 + 0.5 * e.ut[0], "vinge-ut-bort" => 0.45 + 0.55 * e.ut[1], _ => 1. };
            format!("translate({:.2} {:.2}) rotate({:.2} {x} {y}) translate({x} {y}) scale({lang:.4} 1) translate({} {})", g[0], g[1], p.g(d), -x, -y) };
        let syns = |d: &str| match d { "vinge" => e.ut[0] <= 0.02, "vinge-ut" => e.ut[0] > 0.02, "vinge-ut-bort" => e.ut[1] > 0.02, _ => true };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| syns(d)).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { let fil = if d == "huvud" && e.nos.abs() > 0.5 && !liten { format!("sydpolen-{namn}-nos-{:02}.png", (e.nos + 20.).round().clamp(0., 40.) as usize) } else { format!("sydpolen-{namn}-{d}.png") };
            ctx.get_image(&fil).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap()); fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>(); let n = self.rv(&["storlek"]);
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [n / 2., n / 2.], [-300., -300., n + 600., n + 600.])];
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-300" y="-300" width={n + 600.} height={n + 600.}><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, "")); if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.sy_ansikte(l, e, id, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// ögat och kinden som de andra, och ringen runt späckhuggarens öga (svart på svart) och sjöelefantens runda mun
    fn sy_ansikte<'a>(&self, l: &Lage, e: Eget, id: &str, tr: String) -> Svgr<'a> {
        let o = |i: &str| self.rv(&["oga", "0", i]); let (x, y, r) = (o("0"), o("1"), o("2"));
        if let Some(ring) = self.rigg["ring"].as_str() { let ring = ring.to_string();
            if l.lock > 0.75 { return fframes::svgr!(<path transform={tr} d={format!("M{:.1} {y} q{:.1} {:.1} {:.1} 0", x - 1.2 * r, 1.2 * r, r, 2.4 * r)} fill="none" stroke={ring} stroke-width="6" stroke-linecap="round" />); }
            return fframes::svgr!(<g><ellipse transform={tr.clone()} cx={x} cy={y} rx={r + 4.} ry={r * 1.2 * l.bl + 4.} fill={ring} />{self.ansikte(l, tr)}</g>); }
        let g = e.gap; let mun = if g < 0.02 || !self.rigg["gap"].is_object() { Svgr::empty() } else { let v = |i: &str| self.rv(&["gap", "plats", i]); let (x, y, r) = (v("0"), v("1"), v("2")); let hud = self.rigg["gap"]["hud"].as_str().unwrap().to_string();
            fframes::svgr!(<g transform={tr.clone()}><filter id={format!("{id}-hud")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter><ellipse cx={x + 0.5 * r} cy={y - 0.1 * r} rx={2.4 * r} ry={1.2 * r} fill={hud} filter={format!("url(#{id}-hud)")} opacity={(4. * g).min(1.)} />
                <ellipse cx={x} cy={y} rx={0.8 * r * (0.5 + 0.5 * g)} ry={r * g} fill="#6B3F3A" stroke="#4A302A" stroke-width="4" /></g>) };
        fframes::svgr!(<g>{mun}{self.ansikte(l, tr)}</g>)
    }
    /// djuret för sig, i fikan och slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn sy_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, e: Eget, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.sy_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, e, &format!("fri-{}{id}", self.stopp.djur), ctx) }

    pub(crate) fn sy_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s); if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); } let u = x0 - self.stopp.x;
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| stall(t, v.0, x0 + v.1, v.2, v.3, false, 0., ctx)).collect();
        let (q, p, e) = self.sy_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x); let fot = self.stopp.fot; let rs = self.rs(); let mut l = self.lage(t); l.gul[1] = 13. / rs; l.gl = 1.;
        // sömnig: sjöelefanten blinkar långsamt efter bröllet
        if djur == Sjoelefant { let b = fonster(t, tt.k2 + BROL[1] + 0.9, tt.k2 + BROL[1] + 1.7, 0.25); if b > 0. { l.bl = l.bl.min(1. - b); l.lock = l.lock.max(b); } }
        let docka = |id: &str| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.4 * l.andas), -fot[0], -fot[1])}>{self.sy_docka(&l, &p, e, id, ctx)}</g>) };
        let bort = |b: Bild, x: f64, y: f64, h: f64| stall(t, b, x + u * pp(y), y, h, false, 0., ctx);
        let scen = match djur {
            Albatross => {
                let [bx, by, bh] = BLOCKET; let block = fframes::svgr!(<g>{stall(t, BLOCK_1, x0 + bx, by, bh, false, 0., ctx)}{bild(ISTAPPAR, x0 + bx, by - 26., 318., false, ctx)}</g>);
                let djuret = if syns { fframes::svgr!(<g>{skugga(x - 12., q[1] - 1., 70., 1.)}{docka("albatross")}</g>) } else { Svgr::empty() };
                // bakom blocket tills den gått klart, sedan framför, så att vingarna fälls ut fritt
                let (bak, fram) = if t < tt.kliv[1] + 0.05 { (djuret, Svgr::empty()) } else { (Svgr::empty(), djuret) };
                fframes::svgr!(<g>{bak}{block}{fram}</g>)
            }
            Sjoelefant => {
                // den höga drivan sjunker ihop åt höger och blir den låga framför stjärten
                let v = mjuk((t - tt.kliv[0]) / 1.5); let kvar = 1. - mjuk((v - 0.72) / 0.28); let driva = if kvar <= 0. { Svgr::empty() } else { fframes::svgr!(<g transform={format!("translate({:.1} 806) scale({:.4} {:.4})", x0 + 215. + 130. * v, 1. + 0.12 * v, 1. - 0.7 * v)} opacity={kvar}>{bild(DRIVA_HOG, 0., 0., 570., false, ctx)}</g>) };
                let sno: Vec<Svgr<'a>> = (0..14).map(|j| { let q = |n: f64| sl(j as f64 + 31. * n); let w = (t - tt.kliv[0] - 0.15 - 0.9 * q(1.)) / 0.9; if !(0. ..1.).contains(&w) { return Svgr::empty(); }
                    fframes::svgr!(<circle cx={x0 - 60. + 520. * q(2.) + 40. * w} cy={800. - (110. + 190. * q(3.)) * (1. - w) - 90. * w * (1. - w)} r={8. + 10. * q(4.)} fill="#FFFFFF" stroke="#CFE4F1" stroke-width="2.5" opacity={0.95 * (1. - mjuk((w - 0.7) / 0.3))} />).into() }).collect();
                fframes::svgr!(<g>{bort(HUS, 1430., 612., 150.)}{if syns { fframes::svgr!(<g>{skugga(x + 20., S_FOT - 4., 300., 1.)}{docka("sjoelefant")}</g>) } else { Svgr::empty() }}{driva}<g opacity={1. - 0.999 * kvar}>{stall(t, DRIVA_LAG, x0 + 330., 822., 158., false, 0., ctx)}</g>{sno}</g>)
            }
            Spackhuggare => { let hav = self.sy_havet(t, u, ctx); if !syns { hav } else {
                let vag = |dy: f64| (0..=50).map(|i| { let a = x - 750. + 30. * i as f64; format!("{}{a:.1} {:.1}", if i == 0 { "" } else { " L" }, YTAN + dy + 4.5 * (a / 62. + 1.7 * t).sin() + 2. * (a / 27. - 1.1 * t).sin()) }).collect::<String>(); let (h, v) = (x + 750., x - 750.); let d = self.sy_djup(&q);
                let (yt, op) = ([x - 60., YTAN + 3.], (1. - mjuk((d - 170.) / 90.)).clamp(0., 1.)); let b = if tt.handl < t { 170. } else if t < tt.kliv[0] + 0.9 { 90. } else { 190. }; let bx = if t < tt.kliv[0] + 0.95 { x + 30. } else { yt[0] };
                let ring = |fram: bool| ringar(if fram { "sy-rf" } else { "sy-rb" }, t, bx, yt[1], 1.12 * b, op, fram);
                // stänk när huvudet bryter ytan, när det reser sig, och när det sjunker
                let stank: Vec<Svgr<'a>> = [(tt.kliv[0] + 1.55, 260., 16), (tt.handl + 0.35, 230., 12), (tt.nick + 1.7, 240., 12)].iter().enumerate().flat_map(|(n, &(a, b, m))| (0..m).filter_map(move |i| { let i = i as f64 + 50. * n as f64; let w = (t - a - 0.6 * sl(i + 2.)) / (0.55 + 0.3 * sl(i + 5.)); if !(0. ..1.).contains(&w) { return None; }
                    let k = 2. * sl(i + 9.) - 1.; Some(droppe(x - 70. + 0.5 * b * k + 30. * k * w, YTAN - (40. + 70. * sl(i + 7.)) * 4. * w * (1. - w), 6. + 6. * sl(i + 11.), 1.2, mjuk(w / 0.1) * (1. - mjuk((w - 0.8) / 0.2)))) })).collect();
                fframes::svgr!(<g>{hav}<clipPath id="sy-ytan"><path d={format!("M{} L{h:.1} -900 L{v:.1} -900 Z", vag(0.))} /></clipPath><clipPath id="sy-skum"><path d={format!("M{} L{h:.1} {:.1} L{v:.1} {:.1} Z", vag(-4.), YTAN + 60., YTAN + 60.)} /></clipPath>
                    {ring(false)}<g clip-path="url(#sy-ytan)">{docka("orca")}<g clip-path="url(#sy-skum)" opacity="0.45"><g filter="url(#vitt)">{docka("orcaskum")}</g></g></g>{ring(true)}{stank}</g>) } }
            Pingvin => self.sy_viken(t, u, &l, ctx),
        };
        if djur == Spackhuggare { fframes::svgr!(<g>{scen}{vag}</g>) } else { fframes::svgr!(<g>{vag}{scen}</g>) }
    }
    /// hur djupt mitten ligger under ytan
    fn sy_djup(&self, q: &[f64; 2]) -> f64 { q[1] - YTAN }
    /// havet mellan två isstränder
    fn sy_havet<'a>(&self, t: f64, u: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (v, h) = (HAVET[0] + u, HAVET[1] + u); if h < -250. || v > 1950. { return Svgr::empty(); } let (w, y0) = (1740., 548. + 2.5 * (TAU * t / 4.4).sin());
        let vatten: Vec<Svgr<'a>> = ctx.get_image(HAV.0).map(|im| (0..2).map(|i| { let a = v - 160. + w * i as f64; fframes::svgr!(<image href={im.href()} transform={if i == 1 { format!("translate({:.1} 0) scale(-1 1)", a + w) } else { format!("translate({a:.1} 0)") }} y={y0} width={w + 2.} height="440" preserveAspectRatio="none" />).into() }).collect()).unwrap_or_default();
        // stränderna svänger utåt mot oss
        let (vk, hk) = (format!("{v:.1} 566 C{:.1} 640 {:.1} 700 {:.1} 1000", v - 10., v - 150., v - 150.), format!("{h:.1} 566 C{:.1} 640 {:.1} 700 {:.1} 1000", h + 10., h + 150., h + 150.));
        let strand = |d: &str, dx: f64| fframes::svgr!(<g fill="none" stroke-linecap="round"><path d={format!("M{d}")} stroke="#8FC4E8" stroke-width="30" /><path d={format!("M{d}")} stroke="#F4FAFD" stroke-width="22" transform={format!("translate({dx} -5)")} /></g>);
        // isen närmast oss, som bussen står på: en vågig kant tvärs över, fast i landskapet (Sanna 30/12: "make water look more integrated")
        let kant = (0..=48).map(|i| { let a = v - 150. + (h - v + 300.) * i as f64 / 48.; let w = a - u; format!("{}{a:.1} {:.1}", if i == 0 { "M" } else { " L" }, NARA + 5. * (w / 210.).sin() + 3. * (w / 83. + 1.).sin()) }).collect::<String>();
        let grunt = |d: &str, b: f64, o: f64| fframes::svgr!(<path d={d.to_string()} fill="none" stroke="#63B4DD" stroke-width={b} stroke-linecap="round" opacity={o} />);
        fframes::svgr!(<g><clipPath id="sy-hav"><path d={format!("M{vk} L{:.1} 1000 C{:.1} 700 {:.1} 640 {h:.1} 566 L{h:.1} 300 L{v:.1} 300 Z", h + 150., h + 150., h + 10.)} /></clipPath>
            <g clip-path="url(#sy-hav)">{vatten}{grunt(&format!("M{vk}"), 120., 0.16)}{grunt(&format!("M{vk}"), 64., 0.22)}{grunt(&format!("M{hk}"), 120., 0.16)}{grunt(&format!("M{hk}"), 64., 0.22)}{krus(t, 4000. - u, 640., 900., 1920., 0.8)}
                {grunt(&kant, 84., 0.2)}{grunt(&kant, 44., 0.3)}<path d={format!("{kant} L{:.1} 1000 L{:.1} 1000 Z", h + 150., v - 150.)} fill="#E6F0F5" /><path d={kant.clone()} fill="none" stroke="#F8FCFE" stroke-width="9" stroke-linecap="round" /></g>
            {strand(&vk, -13.)}{strand(&hk, 13.)}</g>)
    }
    /// bubblor som buktar upp ur ytan och spricker. fodda: när, hur stora och hur långt åt sidan
    fn sy_bubblor<'a>(t: f64, x: f64, y: f64, k: f64, fodda: &[(f64, f64, f64)]) -> Svgr<'a> {
        let v: Vec<Svgr<'a>> = fodda.iter().map(|&(a, r, dx)| { let w = (t - a) / 0.85; if !(0. ..1.).contains(&w) { return Svgr::empty(); } let r = r * k * mjuk(w / 0.35) * (1. + 0.25 * mjuk((w - 0.85) / 0.15)); let (cx, cy) = (x + dx * k, y - 0.55 * r - 16. * k * w); let op = 1. - mjuk((w - 0.88) / 0.12);
            fframes::svgr!(<g opacity={op}><circle cx={cx} cy={cy} r={r} fill="#CBE8F8" fill-opacity="0.55" stroke="#F2FAFE" stroke-width={3. * k.max(0.7)} /><ellipse cx={cx - 0.35 * r} cy={cy - 0.38 * r} rx={0.24 * r} ry={0.16 * r} fill="#FFFFFF" /></g>).into() }).collect();
        fframes::svgr!(<g>{v}</g>)
    }
    /// viken med iskanten, och de tre pingvinerna som skuttar upp en i taget
    fn sy_viken<'a>(&self, t: f64, u: f64, l: &Lage, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let m = skutt(); let rs = self.rs(); if !(-2200. ..2600.).contains(&u) { return Svgr::empty(); } let [bx, by] = BUBBLOR; let ute = |i: usize| (TRE[i][0] + uppe(i) + u, by + 6.);
        // bubblorna: först några, sedan fler, sedan tyst. En enda före den minsta
        let mut fodda: Vec<(f64, f64, f64)> = (0..16).map(|i| { let i = i as f64; (m.bub + 0.34 * i * (1. - 0.012 * i), 9. + 11. * sl(i + 3.), 74. * (sl(i + 9.) - 0.5)) }).filter(|b| b.0 < m.tyst - 0.85).collect(); fodda.push((m.tyst - 0.95, 17., 4.));
        let ring = |fram: bool| -> Vec<Svgr<'a>> { [(bx + u, m.bub, m.tyst, 1.), (ute(2).0, m.sist, m.sist + 0.9, 0.5), (ute(0).0, m.hopp[0], m.hopp[0] + 1.6, 1.3), (ute(1).0, m.hopp[1], m.hopp[1] + 1.6, 1.2), (ute(2).0, m.hopp[2] - 1.2, m.hopp[2] + 1.6, 0.8)].iter().enumerate()
            .map(|(i, &(x, a, b, k))| ringar(&format!("sy-vr{i}{fram}"), 1.6 * (t - a), x, by + 5., 92. * k, 0.9 * fonster(t, a, b + 0.3, 0.3), fram)).collect() };
        let stank: Vec<Svgr<'a>> = (0..3).flat_map(|n| { let k = TRE[n][2]; let (x, y) = ute(n); let a = m.hopp[n] + 0.1; (0..12).filter_map(move |i| { let i = i as f64 + 40. * n as f64; let w = (t - a - 0.12 * sl(i)) / (0.55 + 0.25 * sl(i + 5.)); if !(0. ..1.).contains(&w) { return None; } let q = 2. * sl(i + 9.) - 1.;
            Some(droppe(x + (26. + 60. * w) * q * k, y - (50. + 90. * sl(i + 7.)) * k * 4. * w * (1. - w), (6. + 6. * sl(i + 11.)) * k.max(0.7), 1.2, 1. - mjuk((w - 0.8) / 0.2))) }) }).collect();
        let gul = |i: usize| if i == 0 { [l.gul[0], 13. / rs] } else { [-1., 13.] };
        let en = |i: usize, fram: bool| -> Svgr<'a> { let Some((q, lut, ihop, p, f)) = self.sy_pingvin(i, t) else { return Svgr::empty() }; if f != fram { return Svgr::empty(); } let k = rs * TRE[i][2] * if i == 0 { l.skala } else { 1. }; let fot = self.stopp.fot; let b = 1. - blink(t, &[7.1, 11.4, 15.9 + 0.6 * i as f64, 20.3 + 0.4 * i as f64, 24.9, 29.2 + 0.5 * i as f64, 34.1, 39.3]);
            let landat = t - m.hopp[i] > LUFT - 0.12; let la = Lage { bl: b, lock: 1. - b, gl: 1., gul: gul(i), ..Default::default() };
            fframes::svgr!(<g>{if landat { skugga(q[0] + u + 4., TRE[i][1] - 1., 66. * TRE[i][2], 1.) } else { Svgr::empty() }}<g transform={format!("translate({:.1} {:.1}) rotate({lut:.2}) scale({:.4} {:.4}) translate({} {})", q[0] + u, q[1], k * (1. + 0.6 * ihop), k * (1. - ihop) * (1. + 0.4 * l.andas), -fot[0], -fot[1])}>{self.sy_docka(&la, &p, Eget::default(), &format!("ping{i}{fram}"), ctx)}</g></g>) };
        let mitt = 1113. + u;
        fframes::svgr!(<g>{stall(t, HUS, 1430. + u * pp(604.), 604., 140., false, 0., ctx)}{bild(VIK, mitt, 763., 190., false, ctx)}{ring(false)}{Self::sy_bubblor(t, bx + u, by, 1., &fodda)}{Self::sy_bubblor(t, ute(2).0, by, 0.9, &[(m.sist, 15., 0.)])}{en(1, false)}{en(0, false)}{en(2, false)}{ring(true)}{stank}
            {bild(ISKANT, mitt, KANTEN[1], KANTEN[1] - KANTEN[0], false, ctx)}{en(2, true)}{en(1, true)}{en(0, true)}</g>)
    }
}
/// blinkningarna i slutet
pub fn blinkar(t: f64) -> f64 { 1. - blink(t, &[2.2, 6.1, 10.4, 15.3, 19.6, 24.2, 28.8, 33.1, 37.]) }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("sydpolen-rutor.json")).expect("sydpolen-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn sy_skarven_inte_i_mitten() { let mut ok = true; for f in crate::sydpolen_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0} vid pop {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut), f.s(f.t.pop)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn sy_tiderna_gar_framat() {
        for (d, s) in [(Albatross, ALBATROSSEN), (Sjoelefant, SJOELEFANTEN), (Spackhuggare, SPACKHUGGAREN), (Pingvin, PINGVINERNA)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
    }
    /// havet har glidit förbi innan fikapausen, så att viken är ett eget vatten
    #[test]
    fn sy_havet_borta() { let f = &crate::sydpolen_vag::stoppen()[2]; let u = f.lag_x - f.s(f.t.slut) - f.stopp.x; eprintln!("havets kant när stoppet är slut: {:.0}", HAVET[1] + 150. + u); assert!(HAVET[1] + 150. + u < 0.); }
}
