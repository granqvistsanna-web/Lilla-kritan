//! ABC väska: motorn. Allt som är lika i alla filmer i serien (format/abc-recept-4-packa-vaskan.md): öppningen, kritan ritar bokstaven,
//! slingans steg a–i, frågan och gisspausen, kastet, väskan uppifrån, bokstavskortet, vägen dit, framme, helbilden, hörnmärket, textremsan
//! och ljudet till allt det. Lyft ur packa-b/fframes 2026-12-26, som är facit: b/ ger samma film.
//!
//! En bokstav är en crate bredvid (../b, ../k …) med en Film (sakerna, slagen, färgerna, orden) och en impl av Bokstav: skämten, platsen
//! och slutet som fri kod i krokarna. Varje krok har ett standardvärde, så att en film bara skriver det som är dess eget.
//! Så lägger du till en bokstav: ../../MOTORN-KLAR.md
use fframes::{FFramesContext, Svgr, svgr};
pub use kritan::ella::{self, Pose, SakTal};
pub use kritan::ella_ror::*;
use kritan::rigg::liv;
pub use kritan::rigg::{kl, mix, mjuk, puls};
pub use serde_json::{Value, json};
pub use std::f64::consts::PI;

mod algen;
mod film;
mod ljud;
mod market;
mod scen;
pub use algen::*;
pub use film::kor;
pub use ljud::{fx, matta};
pub use market::HORN;
pub use scen::*;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
pub(crate) const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..");
pub const BRUN: &str = "#6B4A3A";
pub const MARK: f64 = 912.;               // där älgen står
pub const GOLVKANT: f64 = 800.;

// ---- måtten: samma i alla filmer (väskan är samma bild i olika färg) ----
pub const ES: f64 = 0.85;                 // älgen: riggpx → bild
pub const VS: f64 = 0.74;                 // väskan från sidan
pub const V_FOT: f64 = 712.;              // hjulens underkant i väskans bild
pub const SKARV: f64 = 473.;              // skarven mellan lock och låda (den stängda väskan)
// den öppna väskan, sedd lite uppifrån (assets/rekvisita/resvaska/cut/resvaska-oppen.json): [x, y, b, h] i väskans bild
pub(crate) const O_LOCK: [f64; 4] = [62.85, 44.31, 875.32, 397.22];
pub(crate) const O_LADA: [f64; 4] = [0., 427.61, 1000., 294.18];
pub(crate) const O_FRAM: [f64; 4] = [0., 536.32, 1000., 185.47];
pub(crate) const GANGJARN: f64 = 429.;    // där locket sitter fast i lådans bakkant
pub const LAPP: f64 = 541.;               // öppningens framkant: det som ligger i väskan ritas bakom framväggen nedanför den
pub const VX: f64 = 520.;                 // väskans mitt, hemma
pub const V_MARK: f64 = MARK - 14.;       // väskan står lite längre in än älgen, som springer framför den
pub const US: f64 = 0.95;                 // väskan uppifrån
pub const U0: [f64; 2] = [470., 62.];     // dess övre vänstra hörn i bild
pub const FACK: [[f64; 2]; 4] = [[330., 350.], [870., 350.], [330., 722.], [870., 722.]];   // fackens mitt i väskans bild
pub const HEMMA: f64 = 1250.;             // där älgen står
pub const UTE_H: f64 = 2330.;             // utanför bild till höger och vänster
pub const UTE_V: f64 = -400.;
// arket: bokstavskortet är ett ark papper som dras ner över bilden och upp igen (Sanna 2026-12-25: "improve transition")
pub const ARK_NER: f64 = 0.55;            // s före kortets slag då arket börjar komma
pub const ARK_UPP: f64 = 0.75;            // s in i nästa slag då det är borta
pub(crate) const ARK_NERE: f64 = 1140.;   // arkets underkant när det täcker bilden (utanför bild, så att kanten bara syns i rörelsen)
// tiderna i slingan
pub const SLAPP: f64 = 0.6;               // s in i kastet då handen släpper saken
pub const BONK: f64 = 3.3;                // s in i g1 då väskan rullar in i älgen
pub const FLYG: f64 = 0.9;                // så länge är den i luften
/// slinga 3 är alltid den som får stanna hemma, de andra hamnar i väskan i fackens ordning
pub const FEL: usize = 3;
pub const PACKAS: [usize; 4] = [1, 2, 4, 5];

/// det älgen hämtar: bilden, dess mått (data/matt.json), ordet, i handen (sak()), vinkeln i handen, sidan älgen springer ut åt (1 höger,
/// −1 vänster), och sakens mitt i bild när den hålls upp och när handen släpper den i kastet: de två sista mäts med motor/mat-hand.py
pub struct Ting { pub bild: &'static str, pub wh: [f64; 2], pub ord: &'static str, pub tal: &'static SakTal, pub v: f64, pub ut: f64, pub hand: [f64; 2], pub slapp: [f64; 2] }
/// saken i handen: greppet nere på saken, så att den reser sig ur handen och inte täcker ansiktet. grepp_fram: när den hålls framför magen
#[allow(clippy::too_many_arguments)]
pub const fn sak(fil: &'static str, w: f64, h: f64, grepp: (f64, f64), grepp_fram: (f64, f64), skala: f64, mun: Option<(f64, f64)>, bett: &'static [[f64; 3]]) -> SakTal {
    SakTal { fil, w, h, grepp, grepp_fram, fot: (w / 2., h / 2.), skala, kant: 12., mun, bett, mun_steg: (0., 0.), hand_over: true }
}

#[derive(Clone, Copy, PartialEq)]
pub enum Vy { Sidan, Uppifran, Kort }
pub use Vy::*;
/// ett slag: id, bild, längd i s, textremsan [(s in i slaget, repliken)]
pub struct Slag { pub id: &'static str, pub vy: Vy, pub d: f64, pub text: &'static [(f64, &'static str)] }
pub const fn slag(id: &'static str, vy: Vy, d: f64, text: &'static [(f64, &'static str)]) -> Slag { Slag { id, vy, d, text } }
/// slagen motorn själv räknar med. De ska finnas i varje film, i den här ordningen; egna slag (1x, 4r, g5 …) läggs emellan
const SLAGEN: [&str; 40] = ["a1", "a2", "a3", "a4", "1a", "1e", "1f", "1g", "1h", "1i", "2a", "2e", "2f", "2g", "2h", "2i", "3a", "3e", "3f", "3g", "4q", "4a", "4e", "4g", "4h", "4i",
    "5q", "5a", "5e", "5g", "5h", "5i", "f1", "f2", "f3", "g1", "g3", "g4", "h1", "h2"];

/// de här av dem får strykas (P, 29/12): utan e svarar bokstaven ja när saken landar i väskan
const FAR_STRYKAS: [&str; 7] = ["2e", "2i", "4q", "4e", "4i", "5q", "5e"];

/// det kritan ritar framme (sak 5): bilden, måtten, skalan i världen, mitten och foten där, ordet, konturen (data/…-kontur.json), var kritan
/// väntar (i skärmen, från teckningens mitt) och linjens färg
pub struct Ritad { pub bild: &'static str, pub wh: [f64; 2], pub skala: f64, pub x: f64, pub fot: f64, pub ord: &'static str, pub kontur: &'static str, pub vanta: [f64; 2], pub farg: &'static str }
/// en sak som hoppar upp ur väskan framme: slingans nummer, slaget och s in i det, var den ställer sig (mitten x, foten y), bredden där och
/// bågens höjd (330; 800 för att gå över älgens horn). 0,9 s i luften
pub struct Hopp { pub i: usize, pub slag: &'static str, pub s: f64, pub mal: [f64; 2], pub b: f64, pub hojd: f64 }

/// allt som bara är tal och ord i en film
pub struct Film {
    /// crate-namnet (ljudmappen) och bokstaven som den skrivs
    pub namn: &'static str,
    /// väggen (en ljus ton av väskans färg), golvet (ännu ljusare), listen emellan, skuggorna (väskans färg, mörk), bokstavens färg och kritans linje när den ritar bokstaven
    pub vagg: &'static str, pub golv: &'static str, pub list: &'static str, pub skugga: &'static str, pub farg: &'static str, pub linje: &'static str,
    /// tonerna: glad, ja, nej, hejda (under assets/ljud/roster/alfabet/)
    pub toner: [&'static str; 4],
    /// bokstavens ansikte i bokstavens mått: [x, y, ögonradie, halvt ögonavstånd] = HUVUD_M i abc-<b>-recept-3/index.html
    pub huvud: [f64; 4],
    /// bokstavens kontur (data/bokstav-kontur.json) och bildernas mått (data/matt.json), med include_str!
    pub kontur: &'static str, pub matt: &'static str,
    /// plaggets ruta i älgens rigg [x, y, b, h] (media/plagg.png), och om ansiktet ritas ovanpå det (ett band i pannan) eller under (en hatt)
    pub plagg: [f64; 4], pub plagg_under: bool,
    pub ting: [Ting; 5],
    pub slag: &'static [Slag],
    /// s in i slingans e-slag då bokstaven svarar: efter frågan och gisspausen, eller direkt efter Malins mening (4 och 5)
    pub ja_s: [f64; 5],
    /// slingorna där älgen bromsar in med motorns c-steg (ljudet)
    pub broms: &'static [usize],
    /// framme: kameran [mitten x, y, zoom], väskans och älgens plats, det kritan ritar och sakerna som hoppar upp ur väskan
    /// charm: receptets Humor och charm. Älgens lilla dans efter varje landning, och bokstaven darrar till före varje svar (av i B tills B renderas om)
    pub charm: bool,
    /// bonk: väskan rullar in i älgen när den stannar framme (alla filmer utom B, receptets Humor och charm)
    pub bonk: bool, pub ute_kam: [f64; 3], pub vaska_ute: f64, pub alg_ute: f64, pub ritad: Ritad, pub hopp: &'static [Hopp],
}

/// älgen i en bildruta: var den står (x), ansikte och pose, och saken i handen
pub type Alg = (f64, Fp, Option<&'static SakTal>);
/// det som ritas kring väskan och älgen i en scen, bakifrån och fram: bak · väskans baksida · i_vaskan (syns i öppningen, klipps av framväggen) ·
/// väskans framsida · mellan · älgen · fram
#[derive(Default)]
pub struct Lager<'a> { pub bak: Vec<Svgr<'a>>, pub i_vaskan: Vec<Svgr<'a>>, pub mellan: Vec<Svgr<'a>>, pub fram: Vec<Svgr<'a>> }
/// hörnmärkets egna rörelser: blicken åt sidan (−1–1, None: följer älgen), hopp i px, vick i grader, kisar 0–1 och blundar.
/// dx: märket åt sidan i px (ner: negativt hopp), mun: gapar 0–1 utan ton (Ä: bokstaven tar en tugga av kakan)
#[derive(Default)]
pub struct Min { pub blick: Option<f64>, pub hopp: f64, pub vick: f64, pub kisar: f64, pub blundar: bool, pub dx: f64, pub mun: f64 }

/// En film i serien. Bara film() måste skrivas. id och s är slaget i sekund t och hur långt in i det vi är.
pub trait Bokstav: Send + Sync {
    fn film(&self) -> Film;
    /// älgen i slagets eget skämt. None: motorn gör steget (a–i, öppningen, g1–g4). Some(None): älgen är utanför bild
    fn algen(&self, _m: &M, _t: f64, _id: &str, _s: f64) -> Option<Option<Alg>> { None }
    /// plagget på huvudet, i riggens mått: rör det (en grupp med transform) eller lägg något på det (K: lampans ljus)
    fn plagget<'a>(&self, _m: &M, _ctx: &FFramesContext<'a, '_>, _t: f64, plagg: Svgr<'a>) -> Svgr<'a> { plagg }
    /// hela armen framför saken i handen i stället för bara hoven, så att armen inte går igenom den (alla bokstäver, Sanna 30/12). false: som B-facit, klöven tonar ut i saken
    fn hel_arm(&self) -> bool { true }
    /// kamerans mitt och zoom, i raka klipp. None: motorns
    fn kamera(&self, _m: &M, _id: &str) -> Option<[f64; 3]> { None }
    /// hemma: det som hör till skämten (något flyger förbi, står på golvet, fångas)
    fn hemma<'a>(&self, _m: &M, _ctx: &FFramesContext<'a, '_>, _t: f64, _id: &str, _s: f64) -> Lager<'a> { Lager::default() }
    /// något på väggen hemma, bakom allt (K: ljuskäglan)
    fn pa_vaggen<'a>(&self, _m: &M, _ctx: &FFramesContext<'a, '_>, _t: f64) -> Svgr<'a> { Svgr::empty() }
    /// framme: bakgrunden, fast i världen (himlen, marken)
    fn ute_bak<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a>;
    /// framme: det som står på platsen och slutets egna saker. bak ritas bakom det kritan ritar, fram närmast oss
    fn ute<'a>(&self, _m: &M, _ctx: &FFramesContext<'a, '_>, _t: f64, _id: &str, _s: f64) -> Lager<'a> { Lager::default() }
    /// syns bilden av det kritan ritade (från g4 + 0,8)? Nej när filmen ritar den själv, som en levande figur (Ä: den lilla älgen)
    fn ritad_syns(&self, _m: &M, _t: f64) -> bool { true }
    /// över hela världen men under bokstaven, i skärmens mått (K: natten)
    fn over<'a>(&self, _m: &M, _ctx: &FFramesContext<'a, '_>, _t: f64) -> Svgr<'a> { Svgr::empty() }
    /// en sak som har hoppat upp ur väskan rör sig: [x, y, grader]
    fn sakens_ror(&self, _m: &M, _t: f64, _i: usize) -> [f64; 3] { [0.; 3] }
    /// locket: 0 stängt, 1 uppfällt. Hemma öppnas det i a2 och stängs i f2; ute öppnas det strax före den första saken i hopp
    fn lock(&self, m: &M, t: f64) -> f64 { m.lock(t) }
    /// locket glipar i framkanten med sak 1 i glipan, 0–1
    fn glip(&self, _m: &M, _t: f64) -> f64 { 0. }
    /// väskan utöver motorns skak och rull: [grader, lyft i px]
    fn vaskan(&self, _m: &M, _t: f64) -> [f64; 2] { [0.; 2] }
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { m.vaskan_x(t) }
    /// smällarna: väskan skakar till och bokstaven hoppar
    fn small(&self, _m: &M) -> Vec<f64> { vec![] }
    /// slingans sak i luften, utöver motorns båge (u 0–1): [x, y, grader]. Tröjan fladdrar, tulpanen singlar
    fn kast(&self, _m: &M, _i: usize, _u: f64) -> [f64; 3] { [0.; 3] }
    /// saken uppifrån, utöver motorns (s från landningen, negativt i fallet, som börjar vid −0,7): [x, y, grader]. En liten rörelse efteråt
    fn i_facket(&self, _m: &M, _i: usize, _s: f64) -> [f64; 3] { [0.; 3] }
    /// bakgrundsmusiken tystnar [från, till] (s i filmen), t.ex. när något i bilden spelar egen musik (R: radion). Tonas på 0,25 s och börjar om från början efteråt
    fn tyst(&self, _m: &M) -> Vec<[f64; 2]> { vec![] }
    /// siluetten i sakens fack, 0–1. Alla syns som standard. Dold tills Malin frågar avslöjar väskan inte gissningarna (P)
    fn siluett(&self, _m: &M, _i: usize, _t: f64) -> f64 { 1. }
    /// sakens eget ljud när den har landat, i stället för motorns pling: (namn, styrka)
    fn landljud(&self, _m: &M, _i: usize) -> Option<(&'static str, f64)> { None }
    /// bokstavens egna toner utöver motorns: (tid, 1 glad / 2 ja / 3 nej / 4 hejda, växer den)
    fn toner(&self, _m: &M) -> Vec<(f64, u8, bool)> { vec![] }
    fn market(&self, _m: &M, _t: f64, _id: &str, _s: f64) -> Min { Min::default() }
    /// något som har landat på märket, i dess egna mått (mitten 0, 0, radien 105): ett popcorn, stänk
    fn pa_market<'a>(&self, _m: &M, _ctx: &FFramesContext<'a, '_>, _t: f64) -> Svgr<'a> { Svgr::empty() }
    /// Malins röst: mappen under assets/ljud/roster/ och en fil (utan .m4a) per replik i slagens text, i filmens ordning (motor/rost-tider.py
    /// skriver listan). Tom lista som standard: textremsa i stället för röst, och ljudet som förut. "" för en replik som inte är inspelad än:
    /// den får textremsa, resten röst
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("", &[]) }
    /// älgens stämningsljud (verktyg/algljud.json) när rösten är i: (slag, s in i slaget, fil under assets/ljud/effekter/ utan .m4a, styrka).
    /// motor/rost-tider.py föreslår listan: aldrig över Malins röst. Tom som standard
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { &[] }
    /// ljuden till letandet, skämten och platsen (fx, matta)
    fn ljud(&self, _m: &M) -> Vec<Value> { vec![] }
}

/// Motorn med en bokstav i: filmens tal, slagens tider och krokarna
pub struct M { pub f: Film, pub(crate) b: Box<dyn Bokstav>, start: Vec<f64>, pub langd: f64, pub(crate) small: Vec<f64>, pub(crate) toner: Vec<(f64, u8, bool)> }
impl M {
    pub fn ny(b: impl Bokstav + 'static) -> M {
        let f = b.film();
        let start: Vec<f64> = f.slag.iter().scan(0., |t, s| { let a = *t; *t += s.d; Some(a) }).collect();
        let langd = f.slag.iter().map(|s| s.d).sum();
        let mut m = M { f, b: Box::new(b), start, langd, small: vec![], toner: vec![] };
        m.kontrollera();
        m.small = m.b.small(&m);
        let at = |id: &str, s: f64| m.t0(id) + s;
        let mut v = vec![(at("a3", 5.7), 1, false), (at("a4", 2.3), 1, false), (at("g4", 0.3), 2, true), (at("h1", 0.9), 1, false), (at("h1", 8.9), 1, false), (at("h2", 3.8), 4, false)];
        if m.raknar() { v.insert(2, (at("f1", 7.5), 1, false)); }
        v.extend((1..=5).map(|i| (m.ja(i), if i == FEL { 3 } else { 2 }, true)));
        v.extend(m.b.toner(&m));
        m.toner = v;
        m
    }
    /// stannar direkt, med vad som är fel, i stället för en konstig film: slagen finns i ordning och bildernas mått är bildernas
    fn kontrollera(&self) {
        let pos: Vec<usize> = SLAGEN.iter().filter(|id| self.har(id) || !FAR_STRYKAS.contains(id)).map(|id| self.f.slag.iter().position(|s| s.id == *id).unwrap_or_else(|| panic!("slaget {id} saknas i filmen"))).collect();
        assert!(pos.windows(2).all(|w| w[0] < w[1]), "slagen ligger i fel ordning, ska vara {SLAGEN:?}");
        let matt: Value = serde_json::from_str(self.f.matt).expect("data/matt.json");
        let koll = |namn: String, wh: [f64; 2]| { let m = &matt[&namn]; assert!(m[0].as_f64() == Some(wh[0]) && m[1].as_f64() == Some(wh[1]), "{namn}: måtten i filmen är {wh:?}, i data/matt.json {m}"); };
        for t in &self.f.ting { koll(format!("{}.png", t.bild), t.wh); if t.tal.fil == format!("{}.png", t.bild) { koll(t.tal.fil.into(), [t.tal.w, t.tal.h]); } }
        koll(self.f.ritad.bild.into(), self.f.ritad.wh);
    }
    pub fn har(&self, id: &str) -> bool { self.f.slag.iter().any(|s| s.id == id) }
    /// slagets start i s
    pub fn t0(&self, id: &str) -> f64 { self.start[self.f.slag.iter().position(|s| s.id == id).unwrap_or_else(|| panic!("slaget {id} saknas"))] }
    pub fn slag_vid(&self, t: f64) -> (&'static Slag, f64) { let i = self.start.iter().rposition(|&a| a <= t + 1e-9).unwrap_or(0); (&self.f.slag[i], t - self.start[i]) }
    /// framme: från g1 till slutet
    pub fn ute(&self, t: f64) -> bool { t >= self.t0("g1") }
    pub fn ja(&self, i: usize) -> f64 { let e = format!("{i}e"); if self.har(&e) { self.t0(&e) + self.f.ja_s[i - 1] } else { self.landar(i) + 0.25 } }
    /// slingans sak landar i sitt fack (bilden uppifrån)
    pub fn landar(&self, i: usize) -> f64 { self.t0(&format!("{i}h")) + 0.7 }
    /// sak k (0–3) poppar i uppräkningen (f1)
    pub fn pop(&self, k: usize) -> f64 { self.t0("f1") + 2.4 + 1.2 * k as f64 }
    /// räknas orden upp i f1 (uppifrån, minst 9 s)? Är f1 kortare eller från sidan är uppräkningen struken (receptets Det som stryks): då inga plopp och ingen ton
    pub fn raknar(&self) -> bool { self.f.slag.iter().any(|s| s.id == "f1" && s.vy == Uppifran && s.d >= 9.) }
    pub fn hoppar(&self, h: &Hopp) -> f64 { self.t0(h.slag) + h.s }
    /// motorns lock (se Bokstav::lock)
    pub fn lock(&self, t: f64) -> f64 {
        let ute = self.f.hopp.iter().map(|h| self.hoppar(h)).fold(f64::MAX, f64::min) - 0.5;
        if self.ute(t) && t >= ute { e(t, ute, ute + 0.5) }
        else if t < self.t0("f2") { e(t, self.t0("a2") + 1.9, self.t0("a2") + 2.7) }
        else { 1. - e(t, self.t0("f2") + 1.0, self.t0("f2") + 1.7) }
    }
    /// väskan rullar efter älgen när de går (f3, g1)
    pub fn vaskan_x(&self, t: f64) -> f64 {
        if self.ute(t) {
            let s = t - self.t0("g1");
            let efter = if self.f.bonk { 150. * (1. - e(s, 2.5, BONK)) - 34. * puls(s, BONK - 0.12, BONK + 0.3) } else { 0. };      // lite efter, in i älgen och tillbaka
            self.alg_g1(s) - (self.f.alg_ute - self.f.vaska_ute) - efter
        } else { VX + (alg_f3(t - self.t0("f3")) - HEMMA).max(0.) }
    }
    pub(crate) fn alg_g1(&self, s: f64) -> f64 { fard(s, -330., self.f.alg_ute, 3.0, 0., 0.5) }
    /// kameran: mitten i bild och zoomen. Närbilderna är raka klipp
    pub fn kamera(&self, t: f64) -> [f64; 3] {
        let (sl, _) = self.slag_vid(t);
        if let Some(k) = self.b.kamera(self, sl.id) { return k; }
        if let Some((i, steg)) = slinga(sl.id) {
            let h = self.f.ting[i - 1].hand;
            return match (i, steg) {
                (4, b'r') => [750., 770., 2.3], (5, b'q') => [1330., 770., 2.3],      // bara det tomma facket, inga halva ord
                (_, b'd') => [h[0] + 55., h[1] + 25., 2.2],                           // saken stor, ansiktet i kanten
                (_, b'f') => [HEMMA, 480., 1.8],
                _ => [960., 540., 1.],
            };
        }
        if sl.vy == Sidan && self.ute(t) { self.f.ute_kam } else { [960., 540., 1.] }
    }
    pub(crate) fn kam_m(&self, t: f64) -> [f64; 6] { let [x, y, z] = self.kamera(t); [z, 0., 0., z, 960. - z * x, 540. - z * y] }
    /// världens punkt i skärmen
    pub fn skarm(&self, t: f64, [x, y]: [f64; 2]) -> [f64; 2] { let [kx, ky, z] = self.kamera(t); [960. + z * (x - kx), 540. + z * (y - ky)] }
    /// älgen i sekund t, färdig att rita. None när den är utanför bild eller inte syns i bilden
    pub fn algen(&self, t: f64) -> Option<Alg> {
        let (sl, s) = self.slag_vid(t);
        if sl.vy != Sidan { return None; }
        let (x, (f, p), sak) = self.b.algen(self, t, sl.id, s).unwrap_or_else(|| self.steget(t, sl, s))?;
        let p = Pose { bas: liv(&f, &p.bas, t), ..p };
        Some((x, (f, p), sak))
    }
    /// älgen som SVG i världen, med plagget på huvudet
    pub fn rita_algen<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64) -> Option<Svgr<'a>> {
        self.algen(t).map(|(x, (f, p), sak)| {
            let sak = sak.map_or(ella::Sak::Ingen, ella::Sak::Annan);
            let p = if p.sak_lager > 1.5 && self.b.hel_arm() { Pose { sak_lager: 3., ..p } } else { p };
            let [px, py, pb, ph] = self.f.plagg;
            let plagg = ctx.get_image("plagg.png").map(|im| svgr!(<image href={im.href()} x={px} y={py} width={pb} height={ph} />)).unwrap_or_else(Svgr::empty);
            let plagg = self.b.plagget(self, ctx, t, plagg);
            let (under, over) = if self.f.plagg_under { (plagg, Svgr::empty()) } else { (Svgr::empty(), plagg) };
            svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)">
                <g transform={format!("translate(960 1000) scale({ES}) translate(-512 {})", -ella::FOTTER)}>{ella::rita_plagg(ctx, &f, &p, sak, under, over)}</g></g>)
        })
    }
}
/// slingans nummer (1–5) och steg (b'a' …) för ett slag i en slinga
pub fn slinga(id: &str) -> Option<(usize, u8)> { let b = id.as_bytes(); b[0].is_ascii_digit().then(|| ((b[0] - b'0') as usize, b[1])) }
