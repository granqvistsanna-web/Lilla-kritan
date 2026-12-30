//! Filmen: raderna ur manuset, tiderna, kameran och kaninen i filmens sekund t. Bara tal (video.rs ritar).
//! Rörelserna i rorelser.rs har egna klockor (klippets sekund s). En rad spelar klippet från `a` till `b` i vanlig fart. Räcker det inte
//! för repliken står klippet kvar vid `vila` så länge som behövs, och kaninen andas och blinkar under tiden.
//! Marken (kaninen) och nivån ovanför (klockbilden eller dagsarket): `u` 0–1 är hur långt kameran har glidit upp.
use crate::rorelser::{self as r, *};
use kritan::rigg::{Ansikte, Pose, in_ut, liv, mix, mix2};
use std::{f64::consts::PI, sync::LazyLock};
use Vy::*;

#[derive(Clone, Copy, PartialEq)]
pub enum Vy { Titel, Sover, Klp(Klipp), GarBygg, GarGunga, GarDrick, GarBad, GarHf, Kvall, Tomt, Ritar, Ark }
impl Vy { pub fn uppe(self) -> bool { matches!(self, Klp(Klipp::Klocka(_)) | Tomt | Ritar | Ark) }
    /// klockan tre är kaninen ute: ingen tapet, och grästuvor vid marklinjen
    pub fn ute(self) -> bool { matches!(self, GarGunga | Klp(Klipp::Gungar)) } }

/// id som i rost.txt, Malins text, vy, klippets a och b, m = s från radens början till Malin, vila = (klippets sekund, så långt klippet får
/// vagga fram och tillbaka under vilan), luft = minst så många s efter repliken
pub struct Rad { pub id: &'static str, pub text: &'static str, pub vy: Vy, pub a: f64, pub b: f64, pub m: f64, pub vila: P2, pub luft: f64 }
const fn rad(id: &'static str, text: &'static str, vy: Vy, [a, b]: P2, m: f64, vila: P2, luft: f64) -> Rad { Rad { id, text, vy, a, b, m, vila, luft } }

/// ==== RÖSTEN ====
/// Malins filer ligger i assets/ljud/roster/kaninens-dag/<id>.m4a (id som i rost.txt). Filmen mäter dem själv när den startar: finns radens
/// fil gäller filens längd, annars uppskattningen 0,35 s + 0,075 s per tecken. Allt annat (raderna, ljuden, märkena, texten) räknas ur
/// längderna, så inspelningsdagen kräver ingen ändring i koden. Finns någon fil är textremsan av.
pub const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
pub fn rostfil(id: &str) -> String { format!("assets/ljud/roster/kaninens-dag/{id}.m4a") }
pub static ROST: LazyLock<Vec<(&'static str, f64)>> = LazyLock::new(|| RADER.iter().filter(|q| !q.text.is_empty())
    .filter_map(|q| { let p = format!("{ROT}/{}", rostfil(q.id)); std::path::Path::new(&p).exists().then(|| (q.id, kritan::ljud::probe(&p).0)) }).collect());
pub fn langd(q: &Rad) -> f64 {
    if q.text.is_empty() { return 0.; }
    ROST.iter().find(|x| x.0 == q.id).map_or(0.35 + 0.075 * q.text.chars().count() as f64, |x| x.1)
}

const fn kl(n: usize) -> Vy { Klp(Klipp::Klocka(n)) }
/// visaren är framme (`framme`): 0,55 s senare kommer Malin
const FR: [f64; 7] = [2.05, 2.35, 2.05, 2.35, 2.05, 2.05, 2.05];
/// vandringarna börjar så här långt till vänster om saken (till klossarna: till höger)
const GX: f64 = -600.;
pub static RADER: LazyLock<Vec<Rad>> = LazyLock::new(|| { use Klipp::*; vec![
    rad("00", "", Titel, [0., INTRO], 0., [INTRO, 0.], 0.),
    rad("01-titta-en-kanin", "Titta! En kanin.", Sover, [0., 2.2], 1.9, [0., 0.], 0.7),
    rad("02-kaninen-sover", "Schh … Kaninen sover.", Sover, [0., 1.], 1.2, [0., 0.], 0.8),
    rad("03-var-ar-klockan", "Men var är klockan?", Tomt, [0., 1.], 1.2, [0., 0.], 0.2),
    rad("04-kritan-ritar", "Kritan ritar något. Vad blir det?", Ritar, [0., 7.6], 1.5, [7.6, 0.], 2.5),
    rad("05-en-klocka", "En klocka!", Ritar, [0., 2.6], 1.0, [2.6, 0.], 0.6),
    rad("06-tick-tack", "Klockan säger tick, tack.", Ritar, [0., 1.8], 1.2, [1.8, 0.], 0.5),
    rad("06b-tva-visare", "Klockan har två visare.", Ritar, [0., 1.], 0.5, [1., 0.], 0.8),
    rad("06c-lilla-visaren", "Den lilla visaren.", Ritar, [0., 1.], 0.4, [1., 0.], 0.9),
    rad("06d-stora-visaren", "Och den stora visaren.", Ritar, [0., 1.], 0.4, [1., 0.], 0.7),
    rad("07", "", kl(0), [0.3, FR[0]], 0., [FR[0], 0.], 0.),
    rad("07b-lilla-pa-sju", "Lilla visaren pekar på sju.", kl(0), [FR[0], FR[0] + 0.5], 0.55, [FR[0] + 0.5, 0.], 0.6),
    rad("07c-stora-rakt-upp", "Stora visaren pekar rakt upp.", kl(0), [FR[0] + 0.5; 2], 0.4, [FR[0] + 0.5, 0.], 0.6),
    rad("08-klockan-ar-sju", "Då är klockan sju.", kl(0), [FR[0] + 0.5; 2], 0.3, [FR[0] + 0.5, 0.], 0.5),
    rad("09-dags-att-vakna", "Dags att vakna!", Klp(Vaknar), [0.2, 3.6], 2.9, [3.55, 0.], 0.4),
    rad("10-god-morgon", "God morgon, kaninen!", Klp(Vaknar), [3.6, 9.2], 4.2, [9.2, 0.], 1.3),
    rad("11-sovit-gott", "Har du sovit gott?", Klp(Vaknar), [9.2, 10.65], 0.3, [9.2, 0.], 1.75),
    rad("12-vad-harligt", "Vad härligt!", Klp(Vaknar), [10.65, 13.5], 1.9, [13.4, 0.], 0.5),
    rad("13", "", kl(1), [-0.5, FR[1]], 0., [FR[1], 0.], 0.),
    rad("13b-lilla-pa-tio", "Lilla visaren pekar på tio.", kl(1), [FR[1], FR[1] + 0.5], 0.55, [FR[1] + 0.5, 0.], 0.6),
    rad("14-klockan-ar-tio", "Klockan är tio.", kl(1), [FR[1] + 0.5; 2], 0.3, [FR[1] + 0.5, 0.], 0.5),
    rad("15g", "", GarBygg, [0., VANDRAT], 0., [0., 0.], 0.),
    rad("15-vad-ska-kaninen-gora-1", "Vad ska kaninen göra nu?", Klp(Bygger), [-1., 4.5], 2.6, [4.5, 1.], 2.5),
    rad("16-leka", "Leka! Dags att leka.", Klp(Bygger), [4.5, BYGG[0]], 1.9, [6.78, 0.], 1.1),
    rad("17-bygger-ett-torn", "Kaninen bygger ett torn.", Klp(Bygger), BYGG, 2.1, [11.95, 0.], 0.5),
    rad("18-oj", "Oj!", Klp(Bygger), [BYGG[1], 17.3], 4.15, [17.2, 0.], 0.6),
    rad("19-tornet-star-kvar", "Tornet står kvar. Vilket högt torn!", Klp(Bygger), [17.3, 19.5], 0.3, [19.5, 0.], 1.5),
    rad("20", "", kl(2), [-0.5, FR[2]], 0., [FR[2], 0.], 0.),
    rad("20b-bada-rakt-upp", "Nu pekar båda visarna rakt upp.", kl(2), [FR[2], FR[2] + 0.5], 0.55, [FR[2] + 0.5, 0.], 0.6),
    rad("21-klockan-ar-tolv", "Klockan är tolv.", kl(2), [FR[2] + 0.5; 2], 0.3, [FR[2] + 0.5, 0.], 0.5),
    rad("22", "", Klp(Ater), [-0.4, 2.9], 0., [2.9, 0.], 0.),
    rad("23-kurrar-i-magen", "Oj! Det kurrar i magen.", Klp(Ater), [2.9, 4.6], 0.5, [4.2, 0.35], 0.8),
    rad("24-dags-att-ata", "Dags att äta!", Klp(Ater), [4.6, AT[0]], 4.15, [8.95, 0.], 1.5),
    rad("25-tallriken-ar-tom", "Men tallriken är tom.", Klp(Ater), [AT[0], 11.3], 1.4, [11.3, 0.], 0.5),
    rad("26-titta-kritan", "Titta, kritan! Vad blir det?", Klp(Ater), [11.3, 11.5], 1.0, [11.5, 0.], 2.6),
    rad("27-en-morot", "En morot!", Klp(Ater), [11.5, 12.68], 1.1, [12.68, 0.], 0.8),
    rad("28-varsagod", "Varsågod, kaninen.", Klp(Ater), [12.68, 14.8], 1.1, [14.8, 0.], 0.5),
    rad("29-tack-kritan", "Tack, kritan!", Klp(Ater), [14.8; 2], 1.1, [14.8, 0.], 1.5),
    rad("30-mums", "Mums! Kaninen äter moroten.", Klp(Ater), [14.8, 22.55], 2.5, [22.5, 0.], 0.6),
    rad("31-kaninen-ar-matt", "Nu är kaninen mätt.", Klp(Ater), [22.55, 25.4], 1.4, [24.4, 0.4], 0.5),
    // tre: visaren är framme, Malin frågar, och plattan tänds först i svaret (`lyser`)
    rad("66", "", kl(3), [-0.5, FR[3]], 0., [FR[3], 0.], 0.),
    rad("60-var-pekar-lilla-1", "Var pekar lilla visaren nu?", kl(3), [FR[3]; 2], 0.4, [FR[3], 0.], 2.5),
    rad("61-pa-tre", "På tre!", kl(3), [FR[3], FR[3] + 1.], 0.3, [FR[3] + 1., 0.], 0.8),
    rad("62-klockan-ar-tre", "Klockan är tre.", kl(3), [FR[3] + 1.; 2], 0.3, [FR[3] + 1., 0.], 0.5),
    // ute på gungan. Från rad 83 går gungan hela tiden: raderna måste rymma replikerna utan vila (testet `gungan_star_aldrig_still`)
    rad("62g", "", GarGunga, [0., VANDRAT], 0., [0., 0.], 0.),
    rad("80-kaninen-ar-ute", "Kaninen är ute. Titta, en gunga!", Klp(Gungar), [-1., 0.6], 0.5, [0.55, 0.], 0.5),
    rad("81-vill-du-gunga", "Vill du gunga, kaninen?", Klp(Gungar), [0.6, 2.9], 0.4, [1.0, 0.], 1.9),
    rad("82-dags-att-gunga", "Ja! Dags att gunga!", Klp(Gungar), [2.9, 7.6], 0.2, [7.6, 0.], 0.5),
    rad("83-hall-i-dig", "Håll i dig, kaninen!", Klp(Gungar), [7.6, G_KLIPP[0]], 0.3, [G_KLIPP[0], 0.], 0.5),
    rad("84-kaninen-gungar", "Kaninen gungar.", Klp(Gungar), [G_KLIPP[0], G_KLIPP[1]], 1.2, [G_KLIPP[1], 0.], 0.5),
    // Malin 0,5 s efter att den har varit längst fram för första gången
    rad("85-oj-vad-hogt", "Oj, vad högt!", Klp(Gungar), [G_KLIPP[1], 20.0], g_fram(3) + 0.5 - G_KLIPP[1], [20.0, 0.], 1.3),
    rad("86-kittlar-det", "Kittlar det i magen, kaninen?", Klp(Gungar), [20.0, G_KLIPP[2]], 0.3, [G_KLIPP[2], 0.], 1.5),
    rad("87-ner-i-tassarna", "Hela vägen ner i tassarna!", Klp(Gungar), [G_KLIPP[2], 28.2], 0.3, [28.2, 0.], 0.5),
    rad("69", "", kl(4), [-0.5, FR[4]], 0., [FR[4], 0.], 0.),
    rad("70-lilla-pa-fem", "Lilla visaren pekar på fem.", kl(4), [FR[4], FR[4] + 0.5], 0.55, [FR[4] + 0.5, 0.], 0.6),
    rad("71-klockan-ar-fem", "Klockan är fem.", kl(4), [FR[4] + 0.5; 2], 0.3, [FR[4] + 0.5, 0.], 0.5),
    rad("71g", "", GarBad, [0., VANDRAT], 0., [0., 0.], 0.),
    // helbild tills kaninen sitter i badet: Malin när den har landat (klippets 2,05). Rad 73 klipper till närbilden, rad 74 tillbaka
    rad("72-dags-att-bada", "Dags att bada!", Klp(Badar), [-1., BAD], 3.3, [BAD - 0.05, 0.], 1.2),
    rad("73-plaskar", "Plask! Kaninen plaskar med ankan.", Klp(Plaskar), [0., STANK], 1.2, [STANK, 0.], 0.3),
    // båda tassarna slår (3,35) och det stänker mot oss. Vilan vid 5,0: ankan sitter på huvudet, och kaninen fnissar efter repliken
    rad("75-jag-blev-blot", "Oj! Nu blev jag också blöt.", Klp(Plaskar), [STANK, PLASK], 0.95, [5.0, 0.], 1.4),
    rad("74-kaninen-ar-ren", "Nu är kaninen ren.", Klp(Plaskar), [PLASK, 9.4], 3.0, [9.4, 0.], 0.7),
    rad("32", "", kl(5), [-0.5, FR[5]], 0., [FR[5], 0.], 0.),
    rad("32b-var-pekar-lilla-2", "Var pekar lilla visaren nu?", kl(5), [FR[5]; 2], 0.4, [FR[5], 0.], 2.5),
    rad("32c-pa-sex", "På sex!", kl(5), [FR[5], FR[5] + 1.], 0.3, [FR[5] + 1., 0.], 0.8),
    rad("33-klockan-ar-sex", "Klockan är sex.", kl(5), [FR[5] + 1.; 2], 0.3, [FR[5] + 1., 0.], 0.5),
    // gäspar, svarar på frågan, spetsar öronen och går till pallen. Efter vällingen går den vidare till handfatet utan klipp
    rad("90-ar-du-trott", "Är du trött nu, kaninen?", GarDrick, [-5.2, -0.9], 2.7, [-2.2, 0.], 1.5),
    rad("91-da-blir-det-valling", "Då blir det välling.", GarDrick, [-0.9, VANDRAT], 0.35, [VANDRAT, 0.], 0.5),
    rad("64-dricker-valling", "Kaninen dricker välling.", Klp(Dricker), [-1., 4.35], 3.7, [4.3, 0.], 0.3),
    rad("65-vad-gott", "Mm, vad gott!", Klp(Dricker), [4.35, 8.6], 2.4, [8.6, 0.], 1.5),
    rad("34g", "", GarHf, [0., HFTID], 0., [0., 0.], 0.),
    // vilan vid 0,95: tassen har tagit tandborsten i muggen. Vid 1,35 låg tassen och borsten över ögat hela gissningspausen
    rad("34-vad-ska-kaninen-gora-2", "Vad ska kaninen göra nu?", Klp(Borstar), [-1., 0.95], 2.4, [0.95, 0.], 2.5),
    rad("35-borsta-tanderna", "Borsta tänderna! Dags att borsta tänderna.", Klp(Borstar), [0.95, 2.2], 0.8, [2.2, 0.4], 0.7),
    rad("36-kaninen-borstar", "Kaninen borstar tänderna.", Klp(Borstar), [2.2, 6.25], 1.4, [5.9, 0.9], 1.2),
    // sköljer och ställer tillbaka borsten, Malin frågar, kaninen svarar, och sedan ler den stort
    rad("92-far-jag-se", "Får jag se tänderna, kaninen?", Klp(Borstar), [6.25, 7.55], 1.4, [7.55, 0.], 1.1),
    rad("37-rena-tander", "Så rena tänder!", Klp(Borstar), [7.55, 8.8], 0.75, [8.8, 0.], 0.6),
    rad("38", "", kl(6), [-0.5, FR[6]], 0., [FR[6], 0.], 0.),
    rad("38b-lilla-pa-sju-igen", "Lilla visaren pekar på sju igen.", kl(6), [FR[6], FR[6] + 0.5], 0.55, [FR[6] + 0.5, 0.], 0.6),
    rad("39-klockan-ar-sju-igen", "Klockan är sju igen.", kl(6), [FR[6] + 0.5, VARV - 0.1], 0.3, [2.6, 0.], 0.5),
    rad("40-hela-varvet", "Lilla visaren har gått hela varvet runt.", kl(6), [VARV - 0.1, 8.7], 0.6, [8.7, 0.], 0.5),
    rad("41-vilken-fin-dag", "Åh, vilken fin dag!", Kvall, [0., 4.4], 3.5, [4.35, 0.], 0.7),
    rad("42-ska-du-sova", "Vad sa du, kaninen? Ska du sova nu?", Kvall, [4.4, 7.3], 1.9, [7.2, 0.], 0.5),
    rad("43-ja-vad-skont", "Ja, vad skönt!", Kvall, [7.3, 10.0], 1.0, [10.0, 0.], 0.3),   // klipper medan den går, innan örat når klockan i hörnet
    rad("44-da-sager-vi-god-natt", "Då säger vi god natt.", Klp(Somnar), [0.6, 8.3], 6.3, [8.3, 0.], 1.0),
    rad("45-god-natt-klockan", "God natt, klockan!", kl(6), [9.; 2], 2.1, [9., 0.], 0.7),
    rad("46-god-natt-manen", "God natt, månen!", kl(6), [9.; 2], 0.9, [9., 0.], 0.8),
    rad("47-god-natt-kaninen", "God natt, kaninen.", Klp(Somnar), [7.6, 12.2], 2.2, [12.2, 0.], 0.7),
    // dagsarket: klockan är framme efter 1,4 s. I varje rad går visaren (0,05–0,55), sedan Malin, och efter repliken flyger märket ner (`ark_tider`)
    rad("48-en-gang-till", "En gång till!", Ark, [0., 1.7], 1.7, [0., 0.], 0.5),
    rad("49-sju-vakna", "Klockan sju. Vakna!", Ark, [0.; 2], 0.9, [0., 0.], 1.0),
    rad("50-tio-leka", "Klockan tio. Leka!", Ark, [0.; 2], 0.9, [0., 0.], 1.0),
    rad("51-tolv-ata", "Klockan tolv. Äta!", Ark, [0.; 2], 0.9, [0., 0.], 1.0),
    rad("51b-tre-gunga", "Klockan tre. Gunga!", Ark, [0.; 2], 0.9, [0., 0.], 1.0),
    rad("51c-fem-bada", "Klockan fem. Bada!", Ark, [0.; 2], 0.9, [0., 0.], 1.0),
    rad("52-sex-borsta", "Klockan sex. Borsta tänderna!", Ark, [0.; 2], 0.9, [0., 0.], 1.0),
    rad("53-sju-sova", "Klockan sju. Sova.", Ark, [0.; 2], 0.9, [0., 0.], 1.6),
    rad("54-hej-da", "Hej då, kaninen. Vi ses!", Sover, [0., 1.], 1.8, [0., 0.], 2.0),
] });
impl Rad {
    /// radens nummer ur manusets, hela ordet före första strecket: "06" är inte "06b"
    pub fn nr(&self) -> &'static str { self.id.split('-').next().unwrap_or(self.id) }
    pub fn d(&self) -> f64 { (self.b - self.a).max(self.m + langd(self) + self.luft) }
}
/// när varje rad börjar, och sist filmens längd
pub static START: LazyLock<Vec<f64>> = LazyLock::new(|| RADER.iter().fold(vec![0.], |mut v, q| { v.push(v[v.len() - 1] + q.d()); v }));
pub fn filmlangd() -> f64 { START[RADER.len()] }

/// radens nummer ur manusets ("26", eller "15g" för vandringen före rad 15)
pub fn nr(id: &str) -> usize { RADER.iter().position(|q| q.id == id || q.nr() == id).unwrap_or_else(|| panic!("rad {id}")) }
pub fn start(id: &str) -> f64 { START[nr(id)] }
/// när Malin börjar och slutar i raden
pub fn malin(id: &str) -> P2 { let i = nr(id); let m = START[i] + RADER[i].m; [m, m + langd(&RADER[i])] }
/// filmens sekund när klippet i raden är vid s
pub fn vid(id: &str, s: f64) -> f64 { let i = nr(id); let q = &RADER[i]; START[i] + s - q.a + if s > q.vila[0] { q.d() - (q.b - q.a) } else { 0. } }

/// raden i i filmens sekund t: sekunden i raden, klippets sekund, och vilan (hur länge den pågått, hur lång den är)
#[derive(Clone, Copy)]
pub struct Nu { pub i: usize, pub r: f64, pub s: f64, pub vila: P2 }
pub fn nu(i: usize, t: f64) -> Nu {
    let q = &RADER[i];
    let (x, d) = ((t - START[i]).max(0.), q.d());
    let (hh, v) = (d - (q.b - q.a), q.vila[0] - q.a);
    if x > d { return Nu { i, r: x, s: q.b, vila: [x - d, 1e3] }; }   // raden är slut men syns medan kameran glider därifrån
    if x < v || hh <= 0. { return Nu { i, r: x, s: (q.a + x).min(q.b), vila: [0.; 2] }; }
    if x >= v + hh { return Nu { i, r: x, s: q.a + x - hh, vila: [0.; 2] }; }
    // vaggar i högst vanlig fart
    let h = x - v;
    let n = (hh / (PI * q.vila[1].max(1e-3))).floor().max(1.);
    let a = q.vila[1].min(hh / (PI * n));
    Nu { i, r: x, s: q.vila[0] - a * (PI * n * h / hh).sin().powi(2), vila: [h, hh] }
}
pub fn rad_vid(t: f64) -> usize { START[..RADER.len()].iter().rposition(|s| *s <= t + 1e-9).unwrap_or(0) }

/// så länge glider kameran mellan marken och nivån ovanför, och så långt (px i bild). Klockan åker inte med: den byter läge (`klockan`)
pub const GLIDER: f64 = 1.4; pub const UPP: f64 = 2400.;
/// (raden på marken, raden däruppe, u): under en glidning syns båda nivåerna
pub fn lager(t: f64) -> (Option<Nu>, Option<Nu>, f64) {
    let i = rad_vid(t);
    let upp = RADER[i].vy.uppe();
    let k = (0..i).rev().take_while(|j| RADER[*j].vy.uppe() == upp).last().unwrap_or(i);
    let q = if k == 0 { 1. } else { e(t, START[k], START[k] + GLIDER) };
    let (denna, forra) = (Some(nu(i, t)), if q < 1. { Some(nu(k - 1, t)) } else { None });
    if upp { (forra, denna, q) } else { (denna, forra, 1. - q) }
}

// ---- introt: dagen i en blick ----
/// Introt (Sanna 2026-12-30, *"more engaging intro"*): titeln slås upp, solen går sin båge över den, väggen byter till varje klockslags färg
/// och dagens sju märken slås upp ett i taget under titeln. Sist kommer månen, och allt lämnar bilden innan sängen glider in.
pub const INTRO: f64 = 7.0;
/// när allt börjar lämna bilden
pub const INTRO_UT: f64 = 6.2;
/// märke i slås upp, 0,52 s mellan
pub fn intro_marke(i: usize) -> f64 { 1.5 + 0.52 * i as f64 }
/// solens väg över titeln: 0 nere till vänster, 1 nere till höger
pub fn intro_sol(t: f64) -> f64 { ((t - 0.9) / 4.0).clamp(0., 1.) }
/// väggen: natten, sedan varje klockslags färg just när dess märke slås upp, och natten igen med det sista
pub fn intro_vagg(t: f64) -> [f64; 3] {
    let c = ((t - intro_marke(0)) / 0.52 + 1.).clamp(0., 7.);
    let i = (c as usize).min(6);
    // färgen står still och byter först strax före nästa märke: två ljusa färger blandade blir grå
    std::array::from_fn(|j| mix(VAGG[i][j], VAGG[i + 1][j], e(c, i as f64 + 0.55, i as f64 + 1.)))
}

// ---- klockan, alltid i bild ----
/// klockans [mitten x, y, skala]: stor mitt i bild däruppe, liten i hörnet på marken. Däremellan följer den kamerans u.
/// Den stora står mitt i bilden (Sanna 2026-12-25, *"can clock be more centered"*): 0,9 av klockbildens storlek, så att solen ryms rakt över den
pub const STOR: [f64; 3] = [960., 545., 0.9]; pub const HORN: [f64; 3] = [200., 206., 0.36];
/// på väg till hörnet går solen och månen närmare klockan och tonas bort: i hörnet har klockan ingen sol och ingen måne (Sanna 2026-12-25)
pub const BAGE_HORN: f64 = 400. / BAGE;
/// Klockan vid t: (klockbilden och dess sekund, u 0 hörnet – 1 stor, [x, y, skala]). None innan kritan har ritat den.
/// På marken visar den det senaste klockslaget. På dagsarket står den till vänster (`ARK_KLOCKA`) och visar arkets klockslag, med u 0.
pub fn klockan(t: f64) -> Option<(usize, f64, f64, [f64; 3])> {
    if t < start("05") + 0.1 { return None; }
    let (_, upp, u) = lager(t);
    let ark = upp.is_some_and(|n| RADER[n.i].vy == Ark);
    let (n, s) = klockslaget(t);
    let mal = if ark { ARK_KLOCKA } else { STOR };
    Some((n, s, if ark { 0. } else { u }, std::array::from_fn(|j| mix(HORN[j], mal[j], u))))
}
/// (klockbilden, dess sekund) i den senaste raden med klockan. Före rad 07 pekar visaren på fem
pub fn klockslaget(t: f64) -> (usize, f64) {
    (0..=rad_vid(t)).rev().find_map(|i| if let Klp(Klipp::Klocka(n)) = RADER[i].vy { Some((n, nu(i, t).s)) } else { None }).unwrap_or((0, 0.))
}
/// visarna som svarar när Malin nämner dem: (raden, visaren 0 lilla 1 stora, s efter att hon börjar)
const SVARAR: [(&str, usize, f64); 12] = [("06b", 0, 0.1), ("06b", 1, 0.55), ("06c", 0, 0.1), ("06d", 1, 0.1), ("07b", 0, 0.1), ("07c", 1, 0.1), ("13b", 0, 0.1), ("20b", 0, 0.1), ("20b", 1, 0.1), ("70", 0, 0.1), ("38b", 0, 0.1), ("40", 0, 0.1)];
/// lilla och stora visarens [tjocklek, grader]: 25 % tjockare och ±5° två gånger på 0,9 s. I gissningspauserna sväller lilla visaren lugnt två gånger
pub fn svaret(t: f64) -> [P2; 2] {
    let mut v = [[1., 0.]; 2];
    let rad = RADER[rad_vid(t)].nr();
    for (_, i, d) in SVARAR.iter().filter(|x| x.0 == rad) { let x = (t - malin(rad)[0] - d) / 0.9;
        if (0. ..1.).contains(&x) { let k = stund(x, 0., 1., 0.25); v[*i] = [1. + 0.25 * k, 5. * k * (4. * PI * x).sin()]; } }
    if rad == "60" || rad == "32b" { let x = (t - malin(rad)[1]) / 2.5; if x > 0. { v[0][0] += 0.25 * (2. * PI * x.min(1.)).sin().powi(2); } }
    v
}

// ---- kameran på marken ----
/// mitten och zoomen
pub fn kam(n: &Nu) -> [f64; 3] {
    let q = &RADER[n.i];
    match q.vy {
        Titel => [-1800., 440., 1.],
        // rad 01: sängen glider in från höger. Rad 02: halvnära
        Sover if q.nr() == "01" => [mix(-1800., 0., e(n.r, 0., 2.0)), 440., 1.],
        Sover if q.nr() == "02" => [-60., 575., 1.45],
        Klp(Klipp::Ater) if n.s < AT[0] => [mix(-440., -20., e(n.s, 4.9, 7.2)), 462., 1.1],
        Klp(Klipp::Borstar) if q.nr() == "36" => [HX, 545., 2.1],
        GarBygg => [mix(-GX - 130., -110., e(n.s, G0, VANDRAT)), 545., 1.15],
        GarGunga => { let [x, y, z] = crate::video::kam(Klipp::Gungar, -1.); [mix(VID_GUNGA + GX + 300., x, e(n.s, G0, VANDRAT)), y, z] }
        GarDrick => [PALL_X + mix(VID_PALL + GX + 60., 60., e(n.s, G0, VANDRAT)), 560., 1.3],
        Klp(Klipp::Dricker) => [PALL_X + 60., 560., 1.3],
        GarBad => [mix(VID_KAR + GX + 60., BAD_VY[0], e(n.s, G0, VANDRAT)), BAD_VY[1], BAD_VY[2]],
        GarHf => [mix(PALL_X + 60., HX, e(n.s, HFGAR, HFTID)), 560., 1.3],
        Kvall => [-60., 520., 1.1],
        Klp(v) => crate::video::kam(v, n.s),
        _ => [0., 440., 1.],
    }
}
/// så långt från sin plats är sakerna medan kaninen går dit: sakerna och kaninen
/// möts, från höger, och klossarna från vänster. Pallen klockan sex står `PALL_X` från sin plats, och handfatet står redan där det står
pub fn glid(n: &Nu) -> f64 {
    match RADER[n.i].vy {
        GarBygg => -1100. * (1. - e(n.s, G0, VANDRAT)),
        GarGunga => 1700. * (1. - e(n.s, G0, VANDRAT - 0.1)),
        GarDrick => PALL_X + 1300. * (1. - e(n.s, G0, VANDRAT - 0.1)),
        Klp(Klipp::Dricker) => PALL_X,
        GarBad => 1500. * (1. - e(n.s, G0, VANDRAT - 0.1)),
        Klp(Klipp::Ater) => 1000. * (1. - e(n.s, 4.7, 6.9)),
        _ => 0.,
    }
}

// ---- kaninen ----
use crate::r112::{HX, NARA};
/// hoppet i badet och plasket slutar där 112 klipper mellan helbilden och närbilden
const BAD: f64 = NARA[0]; const PLASK: f64 = NARA[1];
/// före det stora stänket i badet: tassarna är på väg upp
const STANK: f64 = 2.95;
/// när kaninen börjar gå i vandringen
const G0: f64 = 1.9;
const fn gangtid(x: f64) -> f64 { 0.45 + x / 290. }
/// vandringens längd, med 0,2 s stilla på slutet
const VANDRAT: f64 = G0 + gangtid(-GX) + 0.2;
/// från pallen till handfatet: [börjar gå, framme]
const HFGAR: f64 = 1.0; const HFX: P2 = [VID_PALL + PALL_X, HX - 38.]; const HFTID: f64 = HFGAR + gangtid(HFX[1] - HFX[0]) + 0.2;
/// gäspningen ur vaknar, med ansiktet "gasp" från t0 till t0 + 1,7. Den lilla (stor < 1) har armarna nere
fn gaspa(f: &mut Ansikte, p: &mut Pose, s: f64, t0: f64, stor: f64) {
    let (gasp, str_) = (stund(s, t0 + 0.15, t0 + 1.75, 0.5), stund(s, t0 - 0.05, t0 + 1.95, 0.55));
    if s > t0 - 0.1 && s < t0 + 1.95 { f.mun = [mix(f.mun[0], 27. * stor, gasp), mix(f.mun[1], 30. * stor, gasp), mix(f.mun[2], 0.2, gasp), mix(f.mun[3], 470., gasp)]; }
    p.strack += 0.055 * str_ * stor; p.bred -= 0.02 * str_; if stor >= 1. { p.armar = p.armar.map(|a| a + 78. * str_); } p.upp += 0.35 * gasp; p.oron = p.oron.map(|o| o + 12. * gasp);
}
/// Ensam på papperet: ser något till höger (hall 1) eller vänster (−1) och går 600 px dit, till x1. Slutar i samma läge som klippen (bygger,
/// gungar, dricker, badar) börjar i vid −1
fn vandra(s: f64, x1: f64, hall: f64) -> Fig {
    let ser = G0 - 0.8;
    let (amp, gf, gp, x) = gar(s, G0, gangtid(-GX), x1 + hall * GX, x1);
    let mut f = bl(&ansikten(s, &[(0., "glad"), (ser, "nyfiken"), (G0 - 0.05, "glad")]), &gf, amp);
    let mut p = liv(&f, &p0(), s - VANDRAT - 1.);
    let k = stund(s, ser, G0 + 0.4, 0.3);
    f.titt = mix2(f.titt, [11. * hall, 1.], k); p.rikt = 0.35 * hall * k; p.oron = p.oron.map(|o| o - 7. * k);
    Fig::ny(f, KANIN.blanda_rak(&p, &gp, 4. * amp), x, MARK)
}
/// Klockan sex, före vandringen till pallen (s < 0): gäspar litet med hängande öron, nickar efter frågan och spetsar öronen på "välling"
fn trott(s: f64) -> Fig {
    let mut q = vandra(s, HFX[0], 1.);
    if s < 1. { q.f = ansikten(s, &[(-9., "glad"), (-4.3, "gasp"), (-2.7, "glad"), (0.15, "jatteglad"), (0.8, "glad")]); }
    gaspa(&mut q.f, &mut q.p, s, -4.3, 0.7);
    if s > -2.1 && s < -0.9 { (q.f, q.p) = KANIN.nicka(&q.f, &q.p, s + 2.1, 1.15, 2.); }
    let (hang, spets) = (1. - e(s, 0.05, 0.4), stund(s, 0.05, 1.3, 0.25));
    q.p.oron = q.p.oron.map(|o| o + 9. * hang - 8. * spets); q.p.strack += 0.02 * spets;
    q
}
/// Från pallen till handfatet: står som när vällingen är slut (`dricker` efter 8,6), släpper magen, ser något till höger och går dit
fn vidare(s: f64) -> Fig {
    let d = r::dricker(8.6 + s);
    let (amp, gf, gp, x) = gar(s, HFGAR, gangtid(HFX[1] - HFX[0]), HFX[0], HFX[1]);
    let mut f = bl(&ansikten(s, &[(-9., "jatteglad"), (0.3, "nyfiken"), (HFGAR - 0.05, "glad")]), &gf, amp);
    let mut p = if s < 2. { d.p.clone() } else { liv(&f, &p0(), s - HFTID - 1.) };
    let k = stund(s, 0.35, HFGAR + 0.4, 0.3);
    f.titt = mix2(f.titt, [11., 1.], k); p.rikt = 0.35 * k; p.oron = p.oron.map(|o| o - 7. * k);
    let mut fig = Fig::ny(f, KANIN.blanda_rak(&p, &gp, 4. * amp), x, MARK);
    // armen vrids mjukt från vällingklippets riktning till den som fran_vila räknar
    fig.hand = std::array::from_fn(|i| { let h = fran_vila(&fig, i, d.hand[i], 1. - e(s, 0.15, 0.7)); Hand { rikt: mix(d.hand[i].rikt, h.rikt, e(s, 0., 0.3)), ..h } });
    fig
}
/// Kvällen: sträcker på sig och gäspar, säger något och tittar åt vänster, nickar och går åt vänster ur bild
fn kvall(s: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (1.4, "gasp"), (3.1, "jatteglad"), (5.5, "glad"), (7.5, "jatteglad"), (8.8, "glad")]);
    let mut p = liv(&f, &p0(), s);
    gaspa(&mut f, &mut p, s, 1.4, 1.);
    let (prat, v) = (stund(s, 4.6, 5.5, 0.2), stund(s, 5.5, 9.4, 0.35));
    p.strack += 0.012 * prat * sv(2.4, s); p.upp += 0.25 * prat;
    if s > 7.4 { (f, p) = KANIN.nicka(&f, &p, s - 7.4, 1.15, 2.); }
    f.titt = mix2(f.titt, [-11., 0.], v); p.rikt -= 0.35 * v;
    let (amp, gf, gp, x) = gar(s, 8.95, gangtid(1170.), 0., -1170.);
    Fig::ny(bl(&f, &gf, amp), KANIN.blanda_rak(&p, &gp, 4. * amp), x, MARK)
}
/// Sover på sidan i sängen som vaknar(0). ryck: övre örat rycker till
fn sover(t: f64, ryck: f64) -> Fig {
    let mut fig = i_sangen(u("sover"), t, 1., [1., 1. - 0.45 * ryck], 0.);
    let kant = pa_kanten(&fig, 1.);
    fig.hand = std::array::from_fn(|i| fran_vila(&fig, i, kant[i], 1.));
    fig
}
/// sängens lugna andetag 0–1, i takt med kaninen som sover (i_sangen)
pub fn andas(t: f64) -> f64 { (1. - (2. * PI * t / 3.8).cos()) / 2. }

/// kaninen i raden n (None: ingen kanin på papperet)
fn kanin_i(n: &Nu, t: f64) -> Option<Fig> {
    let (q, s) = (&RADER[n.i], n.s);
    let rad = q.nr();
    let mut fig = match q.vy {
        Titel => return None,
        Sover => return Some(sover(t, if rad == "01" { 0. } else { stund(n.r, 1.0, 1.45, 0.18) + 0.6 * stund(n.r, 1.5, 1.9, 0.18) })),
        GarBygg => vandra(s, 0., -1.),
        GarGunga => vandra(s, VID_GUNGA, 1.),
        GarDrick => trott(s),
        GarBad => vandra(s, VID_KAR, 1.),
        GarHf => vidare(s),
        Klp(Klipp::Dricker) => { let mut q = r::dricker(s); q.x += PALL_X; q }
        Kvall => kvall(s),
        // rad 29: vänster tass släpper moroten, vinkar bakom kroppen och tar tag igen
        Klp(Klipp::Ater) if rad == "29" => {
            let d = q.d();
            let mut g = ater_med(s, stund(n.r, 0., d, 0.5));
            let luta = g.p.luta;
            (g.f, g.p) = KANIN.vinka(&g.f, &g.p, n.r - 0.5, in_ut(n.r - 0.5, d - 1., 0.4), 0);
            g.p.luta = luta;   // moroten ligger på höger tass och ska inte gunga
            g }
        Klp(v) => r::fig(v, s),
        _ => return None,
    };
    // rad 25–27: höger tass ligger på magen, så att kritan ritar på tallriken och inte på tassen. Den är tillbaka när den tar moroten (12,9)
    if q.vy == Klp(Klipp::Ater) && s > 10. && s < 12.9 { fig.hand[1] = fran_vila(&fig, 1, magen(0.)[1], e(s, 10.0, 10.7) * (1. - e(s, 12.3, 12.9))); }
    // rad 23: den förvånade minen sitter kvar 1 s in i "Oj!"
    if rad == "23" { let titt = fig.f.titt; fig.f = bl(&fig.f, &u("forvanad"), 1. - e(n.r, q.m + 1., q.m + 1.15)); fig.f.titt = titt; }
    // rad 26: kaninen tittar på kritan som ritar, öronen halvt upp, tills moroten poppar upp (klippets 12,0)
    if rad == "26" || (rad == "27" && s < 12.2) {
        let k = if rad == "26" { e(n.r, 0.3, 0.7) } else { 1. } * (1. - e(s, 12.0, 12.15));
        let titt = mix2(fig.f.titt, [11., 3.], k);
        fig.f = bl(&fig.f, &u("nyfiken"), k); fig.f.titt = titt; fig.p.oron = fig.p.oron.map(|o| o - 13. * k);
    }
    if n.vila[1] > 0. { fig.p = KANIN.blanda_rak(&fig.p, &liv(&fig.f, &fig.p, n.vila[0]), in_ut(n.vila[0], n.vila[1], 0.4)); }
    Some(fig)
}
/// scenens första rad: raderna på marken i följd hör ihop, utom rad 44 som börjar med filmens enda klipp till en annan plats
pub fn scen(i: usize) -> usize {
    let mut k = i;
    while k > 0 && !RADER[k - 1].vy.uppe() && RADER[k - 1].vy != Titel && RADER[k].nr() != "44" { k -= 1; }
    k
}
/// kaninen vid tiden t, sedd från raden i: före scenens början står den som i början
pub fn kanin(i: usize, t: f64) -> Option<Fig> {
    let t = t.max(START[scen(i)]);
    let mut fig = kanin_i(&nu(rad_vid(t).min(i), t), t)?;
    // minen i scenen, också i nästa rad
    let min = |t: f64| { let j = rad_vid(t); let j = if scen(j) == scen(i) { j } else { i }; kanin_i(&nu(j, t), t).map(|q| q.f) };
    if blinkar(t) && far_blinka(t, &min) { fig.f = KANIN.blinka(&fig.f, t); }
    Some(fig)
}
/// håller ögonen på att blinka vid t (0,25 s per blinkning, ur riggens egen tabell)?
fn blinkar(t: f64) -> bool { static F: LazyLock<Ansikte> = LazyLock::new(|| KANIN.neutral()); KANIN.blinka(&F, t).lock[0] > F.lock[0] }
/// Hela blinkningen stryks om den kommer närmare än 0,55 s från ett byte av min, eller 0,6 s efter en annan blinkning: annars stängs ögonen två
/// gånger i rad
fn far_blinka(t: f64, min: &dyn Fn(f64) -> Option<Ansikte>) -> bool {
    let b = (0..=8).map(|n| t - n as f64 / 30.).take_while(|t| blinkar(*t)).last().unwrap_or(t);
    if (2..=20).any(|n| blinkar(b - n as f64 / 30.)) { return false; }
    let tal: Vec<_> = (-17..=25).filter_map(|n| min((b + n as f64 / 30.).max(0.))).map(|f| [f.glad[0], f.sov, f.kind, f.bryn]).collect();
    tal.windows(2).all(|w| (0..4).all(|i| (w[0][i] - w[1][i]).abs() < 0.02))
}

// ---- märkena ----
/// (raden, [x, y, storlek] i bild): slås upp när Malin säger ordet, sitter 1,5 s och flyger upp
pub const MARKE1: [(&str, [f64; 3]); 7] = [("10", [1490., 270., 340.]), ("16", [1610., 250., 320.]), ("24", [1560., 260., 320.]), ("82", [1748., 250., 280.]), ("72", [1560., 260., 330.]), ("35", [1560., 270., 340.]), ("44", [1500., 270., 320.])];
/// I rad 82 kommer ordet *gunga* 1,15 s in i repliken (mätt i röstfilen 30/12)
pub fn marke_t0(i: usize) -> f64 { malin(MARKE1[i].0)[0] + if MARKE1[i].0 == "82" { 1.15 } else { 0.1 } }
/// när kaninen går (stegen hörs): [börjar, slutar]
pub fn gangar() -> [P2; 9] {
    let g = |id: &str, a: f64, b: f64| [vid(id, a) + 0.25, vid(id, b)];
    let v = |id: &str| g(id, G0, G0 + gangtid(-GX));
    [v("15g"), g("24", 5.2, 7.1), v("62g"), g("82", G_GAR[0], G_GAR[0] + G_GAR[1]), v("71g"), v("91"), g("34g", HFGAR, HFTID - 0.2), g("43", 8.95, 11.6), g("44", 0.6, 2.1)]
}

// ---- dagsarket ----
// En sak i taget (Sanna 2026-12-25, *"make this more clear and improve learning"*): klockan står stor till vänster och lilla visaren går dagen
// en gång till. Vid varje klockslag tänds siffran och väggen får klockslagets färg, märket slås upp stort bredvid klockan på ordet och flyger
// sedan ner till sin plats i raden, med klockslaget som siffra över sig.
pub const ARK_TIM: [f64; 7] = [7., 10., 12., 15., 17., 18., 19.];
/// klockans [mitten x, y, skala] på arket, och märkets [x, y, storlek]: stort bredvid klockan, litet i raden
pub const ARK_KLOCKA: [f64; 3] = [610., 425., 0.8]; pub const ARK_STORT: [f64; 3] = [1290., 425., 460.];
pub fn ark_plats(i: usize) -> [f64; 3] { [960. + 215. * (i as f64 - 3.), 905., 150.] }
/// rad 49–53 (sju rader): [visaren börjar gå, siffran tänds, ordet sägs (sista meningen i repliken), märket flyger ner, är framme i raden]
/// ordet efter klockslaget i Malins filer (s in), mätt 30/12 med silencedetect -35 dB
const ARK_ORD: [f64; 7] = [1.13, 1.28, 1.21, 1.20, 1.15, 1.09, 1.11];
pub fn ark_tider(i: usize) -> [f64; 5] {
    let q = &RADER[nr("49") + i];
    let (a, [m0, m1]) = (start(q.id), malin(q.id));
    [a + 0.05, a + 0.55, m0 + ARK_ORD[i], m1 + 0.5, m1 + 1.0]
}
/// (klockslaget som är på tur, hur långt visaren har gått dit 0–1). Före rad 49 och efter rad 53 står den på sju
pub fn ark_nu(t: f64) -> (usize, f64) { let i = (0..7).rev().find(|i| t >= ark_tider(*i)[0]).unwrap_or(0); let [a, b, ..] = ark_tider(i); (i, e(t, a, b)) }
pub fn ark_klockslag(t: f64) -> f64 { let (i, k) = ark_nu(t); if i == 0 { 7. } else { mix(ARK_TIM[i - 1], ARK_TIM[i], k) } }
/// väggens färg på arket: klockslagets, som i scenen
pub fn ark_vagg(t: f64) -> String { let (i, k) = ark_nu(t); let [r, g, b]: [f64; 3] = std::array::from_fn(|j| mix(VAGG[i][j], VAGG[i + 1][j], k)); format!("rgb({r:.0},{g:.0},{b:.0})") }

#[cfg(test)]
mod test {
    use super::*;
    static NIX: r::Saker = vec![];
    /// raderna är manusets, Malin hinner tala till punkt i sin rad, och varje rad spelar sitt klipp till slut
    #[test]
    fn raderna() {
        let rost: Vec<(String, String)> = std::fs::read_to_string(concat!(env!("CARGO_MANIFEST_DIR"), "/../rost.txt")).unwrap().lines().filter(|l| !l.trim().is_empty())
            .map(|l| { let (id, t) = l.split_once(char::is_whitespace).unwrap(); (id.into(), t.split_once(']').unwrap().1.trim().into()) }).collect();
        let vara: Vec<(String, String)> = RADER.iter().filter(|q| !q.text.is_empty()).map(|q| (q.id.into(), q.text.into())).collect();
        assert_eq!(vara, rost);
        for n in 0..GLID.len() { assert!((FR[n] - framme(n)).abs() < 1e-9); }
        for (i, q) in RADER.iter().enumerate() {
            println!("{:6.2} {:5.2} {} {}", START[i], q.d(), q.id, q.text);
            assert!(q.m + langd(q) <= q.d() + 1e-9, "{}", q.id);
            let slut = nu(i, START[i] + q.d() - 1e-6).s;
            assert!((slut - q.b).abs() < 1e-3 || matches!(q.vy, Sover | Ark | Tomt), "{} slutar vid {slut}", q.id);
        }
        println!("filmen {:.1} s", filmlangd());
    }
    /// tabellen till inspelning.md: när Malin börjar och slutar i varje rad, och hur lång repliken får vara innan bilden väntar på den
    #[test]
    fn tider() {
        let ms = |t: f64| format!("{}:{:04.1}", (t / 60.) as usize, t % 60.);
        println!("| Rad | Malin börjar | slutar | längd | ryms utan väntan | Replik |\n|---|---|---|---|---|---|");
        for q in RADER.iter().filter(|q| !q.text.is_empty()) { let [a, b] = malin(q.id);
            println!("| `{}` | {} | {} | {:.1} s{} | {:.1} s | {} |", q.id, ms(a), ms(b), b - a, if ROST.iter().any(|x| x.0 == q.id) { "" } else { " (uppskattad)" }, (q.b - q.a - q.m - q.luft).max(0.), q.text); }
        println!("filmen {} ({:.1} s), {} av {} röstfiler finns", ms(filmlangd()), filmlangd(), ROST.len(), RADER.iter().filter(|q| !q.text.is_empty()).count());
        println!("musiken hörs bara i introt, borta vid {}", ms(crate::video::musik_slut()));
        assert!(crate::video::musik_slut() < malin("01")[0]);
        // kapitlen till youtube.md: hela sekunder, det första på 0:00
        println!("\nKAPITEL");
        for (id, namn) in [("00", "Titta! En kanin"), ("04", "Kritan ritar en klocka"), ("07", "Klockan är sju: vakna"), ("13", "Klockan är tio: leka"), ("20", "Klockan är tolv: äta"), ("66", "Klockan är tre: gunga"), ("69", "Klockan är fem: bada"), ("32", "Klockan är sex: borsta tänderna"), ("38", "Klockan är sju igen: sova"), ("48", "En gång till! Hela dagen i sju bilder")] {
            let t = start(id).round() as usize; println!("{}:{:02} {namn}", t / 60, t % 60); }
    }
    /// inget hoppar från en bildruta till nästa i en scen, inte heller mellan raderna
    #[test]
    fn mjukt() {
        let mut fel = vec![];
        let tal = |i: usize, t: f64| kanin(i, t).map(|q| { let ([a, b], _) = q.tass(0); let ([c, d], _) = q.tass(1);
            [("x", q.x, 26.), ("y", q.y + K * q.p.lyft, 46.), ("tass v x", a, 60.), ("tass v y", b, 60.), ("tass h x", c, 60.), ("tass h y", d, 60.), ("luta", q.f.luta + q.p.luta, 3.), ("boj", q.p.boj, 4.6),
                ("strack", q.f.strack + q.p.strack, 0.04), ("rikt", q.p.rikt, 0.16), ("ligg", q.ligg, 0.05), ("öra v", q.vat[0] + q.p.oron[0], 26.), ("öra h", q.vat[1] + q.p.oron[1], 26.), ("sank", q.p.sank, 14.)] });
        for n in 1..(filmlangd() * 30.) as usize { let (t0, t) = ((n - 1) as f64 / 30., n as f64 / 30.);
            let i = rad_vid(t); if RADER[i].vy.uppe() || scen(i) > rad_vid(t0) { continue; }
            // klippen i rörelserna själva, där tassarna får byta läge
            let s = nu(i, t).s; let klipp: &[f64] = match RADER[i].vy { Klp(Klipp::Bygger) => &BYGG, Klp(Klipp::Ater) => &AT, Klp(Klipp::Plaskar) => &[0., PLASK], _ => &[] };
            if klipp.iter().any(|k| (s - k).abs() < 0.05) { continue; }
            if let (Some(a), Some(b)) = (tal(i, t0), tal(i, t)) { for (a, b) in a.iter().zip(b) { if (a.1 - b.1).abs() > b.2 { fel.push(format!("{t:.2} {} (s {s:.2}) {}: {:.2} -> {:.2}", RADER[i].id, b.0, a.1, b.1)); } } }
        }
        assert!(fel.is_empty(), "{}", fel.join("\n"));
    }
    /// roten på en främre arm syns aldrig: hela toningen ligger i slät päls, eller så är armen bakom kroppen och rotens ände gömd av den
    #[test]
    fn rotterna() {
        let mut fel = vec![];
        for n in 0..(filmlangd() * 30.) as usize { let t = n as f64 / 30.; let i = rad_vid(t); if RADER[i].vy.uppe() { continue; }
            let Some(q) = kanin(i, t) else { continue };
            let saker = if let Klp(v) = RADER[i].vy { r::vid_armen(v, nu(i, t).s) } else { vec![] };
            for a in (0..2).filter(|a| q.hand[*a].k > 0.) { let z = r::rot(&q, a, &saker);
                let p = |d: f64, w: f64| { let [x, y] = r::pa_armen(&q, a, d, w); [x + z.in_, y] };
                let ok = match z.ton {
                    Some([d0, d1]) => d1 <= 174. * z.drag && (0..=12).all(|k| { let d = mix(d0, d1, k as f64 / 12.);
                        (if d1 - d0 < 24. { vec![-8., 0., 8.] } else { vec![-20., -10., 0., 10., 20.] }).iter().all(|w| r::slat_pals(&q, p(d, *w), if d1 - d0 < 24. { 8. } else { 12. }, if a == 0 { &saker } else { &NIX })) }),
                    // och tassen syns alltid: bakom kroppen får den inte försvinna, inte ens i en ruta
                    None => r::i_kroppen(&q, p(188. * z.drag, 0.), 0.) && !r::gomd_tass(&q, a),
                };
                if !ok { fel.push(format!("{n} {} arm {a} {:?}", RADER[i].id, z.ton)); } } }
        assert!(fel.is_empty(), "{} fel\n{}", fel.len(), fel.join("\n"));
    }
    /// kaninen går åt vänster mot klossarna som glider in därifrån, men foten når dem aldrig
    #[test]
    fn klossarna() {
        let i = nr("15g");
        for n in 0..(RADER[i].d() * 30.) as usize { let t = START[i] + n as f64 / 30.; let u = nu(i, t);
            let (kant, fot) = (kloss(0, -1.).0[0] + 50. + glid(&u), kanin(i, t).unwrap().x - 150.);
            assert!(kant < fot, "{t:.2}: kanten {kant:.0}, foten {fot:.0}"); }
    }
    /// gungan går i ett svep: från att den tar fart (rad 83) till att den står still väntar klippet aldrig på en replik
    #[test]
    fn gungan_star_aldrig_still() { for id in ["83", "84", "85", "86", "87"] { let q = &RADER[nr(id)]; assert!(q.d() - (q.b - q.a) < 1e-9, "rad {id} väntar {:.2} s", q.d() - (q.b - q.a)); } }
    /// solen och månen ryms vid den stora klockan, med minst 30 px luft: strålarna (111 px), kanten och darret.
    /// Skuggfiltret (`#skugga` i video.rs) räknar i klockans px och måste nå utanför bilden: förr klippte det solen 54 px från överkanten
    #[test]
    fn solen_ryms() { let [x, y, z] = STOR;
        for n in 0..=110 { let h = 7. + n as f64 / 10.; let [v, a] = solen(h); let (cx, cy, k) = (x + a * z * v.to_radians().cos(), y - a * z * v.to_radians().sin(), 111. * z + 3. + 2.5);
            assert!(cy - k >= 30. && cx - k >= 30. && cx + k <= 1890., "solen klockan {h:.1}: {cx:.0} {cy:.0}"); } }
    /// inget märke ligger på klockan i hörnet, solen eller månen
    #[test]
    fn marken_och_klockan() {
        let [kx, ky, z] = HORN;
        for (i, (id, [x, y, d])) in MARKE1.iter().enumerate() { let (n, s) = klockslaget(marke_t0(i));
            let h = klockslag(n, s); let r = d / 2. + 20.;
            let himmel = [solen(h), manen(h).0].map(|[v, a]| (kx + a * BAGE_HORN * z * v.to_radians().cos(), ky - a * BAGE_HORN * z * v.to_radians().sin(), 110. * z));
            for (cx, cy, k) in [(kx, ky, 320. * z), himmel[0], himmel[1]] {
                assert!(cx - k >= 0. && cy - k >= 0., "utanför bilden i rad {id}");
                assert!((x - cx).abs() > r + k || (y - cy).abs() > r + k, "märket i rad {id} ligger på klockan"); } }
    }
}
