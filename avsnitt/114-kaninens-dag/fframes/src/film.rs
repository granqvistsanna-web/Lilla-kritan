//! Filmen: raderna ur manuset, tiderna, kameran och kaninen i filmens sekund t. Bara tal (video.rs ritar).
//! Rörelserna i rorelser.rs har egna klockor (klippets sekund s). En rad spelar klippet från `a` till `b` i vanlig fart. Räcker det inte
//! för repliken står klippet kvar vid `vila` så länge som behövs, och kaninen andas och blinkar under tiden.
//! Marken (kaninen) och nivån ovanför (klockbilden): `u` 0–1 är hur långt kameran har glidit upp.
use crate::rorelser::{self as r, *};
use kritan::rigg::{Ansikte, Pose, in_ut, liv, mix, mix2};
use std::{f64::consts::PI, sync::LazyLock};
use Vy::*;

#[derive(Clone, Copy, PartialEq)]
pub enum Vy { Titel, Sover, Klp(Klipp), Resa(usize), GarDrick, GarHf, Kvall, Tomt, Ritar }
impl Vy { pub fn uppe(self) -> bool { matches!(self, Klp(Klipp::Klocka(_)) | Tomt | Ritar) }
    /// vid gungan är kaninen ute: ingen tapet, och grästuvor vid marklinjen
    pub fn ute(self) -> bool { self == Klp(Klipp::Gungar) }
    /// väggens färg (`VAGG`): 0 natten, 1 morgonen … 7 kvällen
    fn farg(self) -> usize { match self { Klp(Klipp::Vaknar) => 1, Klp(Klipp::Bygger) => 2, Klp(Klipp::Ater) => 3, Klp(Klipp::Gungar) => 4, Klp(Klipp::Badar | Klipp::Plaskar) => 5,
        GarDrick | GarHf | Kvall | Klp(Klipp::Dricker | Klipp::Borstar) => 6, Klp(Klipp::Somnar | Klipp::Klocka(SIST)) => 7, _ => 0 } } }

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
/// kaninens gång till pallen börjar så här långt till vänster om den
const GX: f64 = -600.;
pub static RADER: LazyLock<Vec<Rad>> = LazyLock::new(|| { use Klipp::*; vec![
    rad("00", "", Titel, [0., INTRO], 0., [INTRO, 0.], 0.),
    rad("01-titta-en-kanin", "Titta! En kanin.", Sover, [0., 2.2], 1.9, [0., 0.], 0.7),
    rad("02-kaninen-sover", "Schh … Kaninen sover.", Sover, [0., 1.], 1.2, [0., 0.], 0.8),
    rad("03-var-ar-klockan", "Men var är klockan?", Tomt, [0., 1.], 1.2, [0., 0.], 0.2),
    rad("04-kritan-ritar", "Kritan ritar något. Vad blir det?", Ritar, [0., 7.6], 1.5, [7.6, 0.], 2.5),
    rad("05-en-klocka", "En klocka!", Ritar, [0., 2.6], 1.0, [2.6, 0.], 0.6),
    rad("06-tick-tack", "Klockan säger tick, tack.", Ritar, [0., 1.8], 1.2, [1.8, 0.], 0.5),
    rad("07", "", kl(0), [0.3, 2.05], 0., [2.05, 0.], 0.),
    rad("08-klockan-ar-sju", "Då är klockan sju.", kl(0), [2.05, 2.6], 0.5, [2.6, 0.], 0.7),
    rad("09-dags-att-vakna", "Dags att vakna!", Klp(Vaknar), [0.2, 3.6], 2.9, [3.55, 0.], 0.4),
    rad("10-god-morgon", "God morgon, kaninen!", Klp(Vaknar), [3.6, 9.2], 4.2, [9.2, 0.], 1.3),
    rad("11-sovit-gott", "Har du sovit gott?", Klp(Vaknar), [9.2, 10.65], 0.3, [9.2, 0.], 1.75),
    rad("12-vad-harligt", "Vad härligt!", Klp(Vaknar), [10.65, 13.5], 1.9, [13.4, 0.], 0.5),
    rad("r0", "", Resa(0), [0., resa_tid(0)], 0., [0., 0.], 0.),
    rad("15-vad-ska-kaninen-gora-1", "Vad ska kaninen göra nu?", Klp(Bygger), [-1., 4.5], 2.6, [4.5, 1.], 2.5),
    rad("16-leka", "Leka! Dags att leka.", Klp(Bygger), [4.5, BYGG[0]], 1.9, [6.78, 0.], 1.1),
    rad("17-bygger-ett-torn", "Kaninen bygger ett torn.", Klp(Bygger), BYGG, 2.1, [11.95, 0.], 0.5),
    rad("18-oj", "Oj!", Klp(Bygger), [BYGG[1], 17.3], 4.15, [17.2, 0.], 0.6),
    rad("19-tornet-star-kvar", "Tornet står kvar. Vilket högt torn!", Klp(Bygger), [17.3, 19.5], 0.3, [19.5, 0.], 0.9),
    // glädjehoppet får trekanten att landa på huvudet (`HATT`)
    rad("19h", "", Klp(Bygger), [19.5, HATT_SLUT], 0., [HATT_SLUT, 0.], 0.),
    rad("r1", "", Resa(1), [0., resa_tid(1)], 0., [0., 0.], 0.),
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
    // ute på gungan. Från rad 83 går gungan hela tiden: raderna måste rymma replikerna utan vila (testet `gungan_star_aldrig_still`)
    rad("r2", "", Resa(2), [0., resa_tid(2)], 0., [0., 0.], 0.),
    rad("80-kaninen-ar-ute", "Kaninen är ute. Titta, en gunga!", Klp(Gungar), [-1., 0.6], 0.5, [0.55, 0.], 0.5),
    rad("81-vill-du-gunga", "Vill du gunga, kaninen?", Klp(Gungar), [0.6, 2.9], 0.4, [1.0, 0.], 1.9),
    rad("82-dags-att-gunga", "Ja! Dags att gunga!", Klp(Gungar), [2.9, 7.6], 0.2, [7.6, 0.], 0.5),
    rad("83-hall-i-dig", "Håll i dig, kaninen!", Klp(Gungar), [7.6, G_KLIPP[0]], 0.3, [G_KLIPP[0], 0.], 0.5),
    rad("84-kaninen-gungar", "Kaninen gungar.", Klp(Gungar), [G_KLIPP[0], G_KLIPP[1]], 1.2, [G_KLIPP[1], 0.], 0.5),
    // Malin 0,5 s efter att den har varit längst fram för första gången
    rad("85-oj-vad-hogt", "Oj, vad högt!", Klp(Gungar), [G_KLIPP[1], 20.0], g_fram(3) + 0.5 - G_KLIPP[1], [20.0, 0.], 1.3),
    rad("86-kittlar-det", "Kittlar det i magen, kaninen?", Klp(Gungar), [20.0, G_KLIPP[2]], 0.3, [G_KLIPP[2], 0.], 1.5),
    rad("87-ner-i-tassarna", "Hela vägen ner i tassarna!", Klp(Gungar), [G_KLIPP[2], 28.2], 0.3, [28.2, 0.], 0.5),
    rad("r3", "", Resa(3), [0., resa_tid(3)], 0., [0., 0.], 0.),
    // helbild tills kaninen sitter i badet: Malin när den har landat (klippets 2,05). Rad 73 klipper till närbilden, rad 74 tillbaka
    rad("72-dags-att-bada", "Dags att bada!", Klp(Badar), [-1., BAD], 3.3, [BAD - 0.05, 0.], 1.2),
    rad("73-plaskar", "Plask! Kaninen plaskar med ankan.", Klp(Plaskar), [0., STANK], 1.2, [STANK, 0.], 0.3),
    // båda tassarna slår (3,35) och det stänker mot oss. Vilan vid 5,0: ankan sitter på huvudet, och kaninen fnissar efter repliken
    rad("75-jag-blev-blot", "Oj! Nu blev jag också blöt.", Klp(Plaskar), [STANK, TITT], 0.95, [5.0, 0.], 1.4),
    // tittut i skummet (`dyk`): klippet står, kaninen dyker, kikar över kanten och kommer upp med skägg
    rad("75t", "", Klp(Plaskar), [TITT; 2], 0., [TITT, 0.], TITTUT),
    rad("74-kaninen-ar-ren", "Nu är kaninen ren.", Klp(Plaskar), [PLASK, 9.4], 3.0, [9.4, 0.], 0.5),
    rad("r4", "", Resa(4), [0., resa_tid(4)], 0., [0., 0.], 0.),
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
    rad("41-vilken-fin-dag", "Åh, vilken fin dag!", Kvall, [0., 4.4], 3.5, [4.35, 0.], 0.7),
    rad("42-ska-du-sova", "Vad sa du, kaninen? Ska du sova nu?", Kvall, [4.4, 7.3], 1.9, [7.2, 0.], 0.5),
    rad("43-ja-vad-skont", "Ja, vad skönt!", Kvall, [7.3, 8.9], 1.0, [8.9, 0.], 0.3),
    rad("r5", "", Resa(5), [0., resa_tid(5)], 0., [0., 0.], 0.),
    rad("44-da-sager-vi-god-natt", "Då säger vi god natt.", Klp(Somnar), [2.15, 8.3], 4.75, [8.3, 0.], 1.0),
    rad("39-klockan-ar-sju-igen", "Klockan är sju igen.", kl(SIST), [-0.5, 2.6], 3.0, [2.6, 0.], 0.6),
    rad("45-god-natt-klockan", "God natt, klockan!", kl(SIST), [2.6; 2], 0.4, [2.6, 0.], 1.5),
    rad("46-god-natt-manen", "God natt, månen!", kl(SIST), [2.6; 2], 1.0, [2.6, 0.], 0.8),
    rad("47-god-natt-kaninen", "God natt, kaninen.", Klp(Somnar), [7.6, 13.5], 2.2, [13.5, 0.], 0.5),
    rad("54-hej-da", "Hej då, kaninen. Vi ses!", Klp(Somnar), [13.5, 14.0], 1.0, [14.0, 0.], 2.0),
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

// ---- klockan ----
/// Klockans [mitten x, y, skala]: stor mitt i bild däruppe (Sanna 2026-12-25, *"can clock be more centered"*), 0,9 av klockbildens storlek, så att
/// solen ryms rakt över den. Den hör till nivån ovanför och syns bara där sedan 30/12 kväll (*"clock is too often"*)
pub const STOR: [f64; 3] = [960., 545., 0.9];
/// (klockbilden, dess sekund) vid t. None innan kritan har ritat klockan, och när kameran är nere hos kaninen. Före rad 07 pekar visaren på fem
pub fn klockan(t: f64) -> Option<(usize, f64)> {
    let n = lager(t).1.filter(|_| t >= start("05") + 0.1)?;
    Some(if let Klp(Klipp::Klocka(k)) = RADER[n.i].vy { (k, n.s) } else { (0, 0.) })
}
/// väggens färg: scenens, och i en resa tonar den från den ena till den andra
pub fn vaggen(t: f64) -> [f64; 3] {
    if t < INTRO { return intro_vagg(t); }
    let i = rad_vid(t);
    match RADER[i].vy {
        Klp(Klipp::Klocka(0)) => vaggfarg(0, nu(i, t).s),
        Resa(k) => { let (a, b, d) = (VAGG[RADER[i - 1].vy.farg()], VAGG[RADER[i + 1].vy.farg()], resa_tid(k)); let u = e(t - START[i], 0.2 * d, 0.8 * d); std::array::from_fn(|j| mix(a[j], b[j], u)) }
        v => VAGG[v.farg()],
    }
}

// ---- resorna ----
/// Mellan scenerna skuttar kaninen själv dit den ska, åt sidan genom samma rum, och kameran följer med (30/12, *"need better flow"*). Förra scenens
/// saker står kvar `o` px bort i den nya scenens värld. hopp: (landar på x, höjd, tid). bakom: kaninen kommer ut bakom förra scenens saker
/// (handfatet), annars skuttar den framför dem, `FRAM` px närmare oss
pub struct Resa { pub o: f64, hopp: &'static [(f64, f64, f64)], vila: f64, pub bakom: bool }
pub const RESOR: [Resa; 6] = [
    // sängen → klossarna: tar sats och hoppar över hela raden med klossar
    Resa { o: -1900., hopp: &[(-1640., 80., 0.52), (-1270., 80., 0.52), (-900., 80., 0.52), (0., 265., 1.1)], vila: 0.18, bakom: false },
    Resa { o: -1900., hopp: &[(-1640., 80., 0.52), (-1290., 80., 0.52), (-940., 80., 0.52), (-590., 80., 0.52)], vila: 0.18, bakom: false },
    // ner från pallen, ut till gungan
    Resa { o: -1900., hopp: &[(-1590., 70., 0.6), (-1240., 85., 0.52), (-900., 85., 0.52), (VID_GUNGA, 85., 0.52)], vila: 0.18, bakom: false },
    // av gungan i farten, in till badet
    Resa { o: -2280., hopp: &[(-1900., 70., 0.6), (-1540., 85., 0.52), (-1180., 85., 0.52), (-820., 85., 0.52), (VID_KAR, 85., 0.52)], vila: 0.18, bakom: false },
    Resa { o: -3230., hopp: &[(-3300., 80., 0.54), (-2900., 80., 0.54), (-2500., 80., 0.54), (-2100., 80., 0.54), (HFX[0] + GX, 80., 0.54)], vila: 0.18, bakom: false },
    // handfatet → sängen: trötta små skutt åt vänster
    Resa { o: 1520., hopp: &[(760., 42., 0.62), (320., 42., 0.62), (FRAMFOR[0], 42., 0.62)], vila: 0.34, bakom: true },
];
const FRAM: f64 = 30.;
/// när hopp n börjar. Före det stora hoppet över klossarna tar den sats lite längre
fn resa_t0(k: usize, n: usize) -> f64 { let q = &RESOR[k]; 0.55 + (0..n).map(|j| q.hopp[j].2 + q.vila + if q.hopp[j + 1].2 > 1. { 0.25 } else { 0. }).sum::<f64>() }
fn resa_landar(k: usize, n: usize) -> f64 { resa_t0(k, n) + RESOR[k].hopp[n].2 }
fn resa_tid(k: usize) -> f64 { resa_landar(k, RESOR[k].hopp.len() - 1) + 0.55 }
/// raden som resa k är
fn resa_rad(k: usize) -> usize { RADER.iter().position(|q| q.vy == Resa(k)).unwrap() }
/// kaninen när förra scenen slutar (i den nya scenens värld) och när den nya börjar
static ANDARNA: LazyLock<Vec<(Fig, Fig)>> = LazyLock::new(|| (0..RESOR.len()).map(|k| { let i = resa_rad(k);
    let mut a = kanin_i(&fore(i), START[i]).unwrap(); a.x += RESOR[k].o;
    (a, kanin_i(&efter(i), START[i + 1]).unwrap()) }).collect());
/// raden före i i sin sista bildruta, och raden efter i i sin första
pub fn fore(i: usize) -> Nu { nu(i - 1, START[i] - 1e-6) }
pub fn efter(i: usize) -> Nu { nu(i + 1, START[i + 1]) }
/// kaninen i resa k vid s, och golvets höjd under den
pub fn resan(k: usize, s: f64) -> (Fig, f64) {
    let (q, (a, b), d) = (&RESOR[k], &ANDARNA[k], resa_tid(k));
    let (sist, hall) = (q.hopp.len() - 1, (b.x - a.x).signum());
    let slut = resa_landar(k, sist);
    let mut f = u("glad");
    let mut p = liv(&f, &p0(), s);
    let ser = stund(s, 0.05, slut + 0.2, 0.35);
    f.titt = mix2(f.titt, [9. * hall, 0.], ser); p.rikt = 0.35 * hall * ser;
    // Från scenens sista läge: sitter den (pallen, gungan) reser den sig i första hoppet, annars medan den laddar
    let res = if a.y < MARK - 40. { e(s, 0.5, 0.95) } else { e(s, 0., 0.5) };
    let (f1, p1) = (e(s, 0.1, 0.25), e(s, d - 0.5, d));
    let titt = f.titt;
    f = bl(&bl(&a.f, &f, f1), &b.f, e(s, d - 0.2, d - 0.05)); f.titt = mix2(mix2(a.f.titt, titt, e(s, 0., 0.4)), b.f.titt, p1);
    p = KANIN.blanda_rak(&KANIN.blanda_rak(&a.p, &p, res), &b.p, p1);
    // hoppen: huk vid varje mark, sträckt i luften, öronen släpar
    let (mut x, mut y, mut golv, mut fran) = (a.x, a.y, a.y.max(MARK), [a.x, a.y]);
    for (n, (till, h, tid)) in q.hopp.iter().enumerate() {
        let (t0, t1) = (resa_t0(k, n), resa_landar(k, n));
        // vid sängen är marken närmare oss: ut från den i två skutt (resa 0), och fram till den i två (den sista)
        let mal = [*till, if n == sist { b.y } else if q.bakom { mix(MARK, b.y, (n + 1) as f64 / sist as f64) } else if k == 0 { mix(a.y, MARK + FRAM, n as f64 / 2.) } else { MARK + FRAM }];
        let u = ((s - t0) / tid).clamp(0., 1.);
        let huk = 0.9 * if n == sist { stund(s, t1 - 0.04, t1 + 0.36, 0.17) } else { stund(s, t1 - 0.06, resa_t0(k, n + 1) + 0.08, 0.14) } + if n == 0 { stund(s, t0 - 0.45, t0 + 0.08, 0.22) } else { 0. };
        p.strack -= 0.08 * huk; p.bred += 0.05 * huk;
        let (luft, fall) = ((PI * u).sin(), (1. - 2. * u) * stund(s, t0, t1, 0.12));
        p.strack += 0.03 * luft; p.ben_y = p.ben_y.map(|v| v - 24. * luft); p.oron = p.oron.map(|o| o - 8. * fall); p.armar = p.armar.map(|v| v + 26. * luft);
        if u > 0. { let g = |q: f64| q.max(MARK); (x, y) = (mix(fran[0], mal[0], mix(u, kritan::rigg::mjuk(u), 0.4)), mix(fran[1], mal[1], u) - 4. * h * u * (1. - u)); golv = mix(g(fran[1]), g(mal[1]), u); }
        fran = mal;
    }
    let mut fig = Fig::ny(f, p, x, y);
    fig.vat = mix2(a.vat, [0.; 2], e(s, 0.8, 2.4));
    fig.hand = std::array::from_fn(|i| { let h = fran_vila(&fig, i, a.hand[i], a.hand[i].k * (1. - e(s, 0.05, 0.5))); Hand { rikt: mix(a.hand[i].rikt, h.rikt, e(s, 0., 0.25)), ..h } });
    (fig, golv)
}
/// kameran i resan: från förra scenens utsnitt till den nyas, lite längre ifrån på vägen så att golvet och hoppen syns
fn resa_kam(k: usize, s: f64) -> [f64; 3] {
    let (i, d) = (resa_rad(k), resa_tid(k));
    let (a, b, u) = (kam(&fore(i)), kam(&efter(i)), e(s, 0.25, d - 0.15));
    let bort = (PI * u).sin().powf(0.8);
    [mix(a[0] + RESOR[k].o, b[0], u), mix(mix(a[1], b[1], u), 470., bort), mix(mix(a[2], b[2], u), 0.92, bort)]
}

// ---- kameran på marken ----
/// sängen, med golvet i bild (30/12 kväll, *"missing floor in the bed scene"*: förr var det 80 px)
const SANG: [f64; 3] = [0., 508., 0.92];
/// mitten och zoomen
pub fn kam(n: &Nu) -> [f64; 3] {
    let q = &RADER[n.i];
    match q.vy {
        Titel => [-1800., SANG[1], SANG[2]],
        // rad 01: sängen glider in från höger. Rad 02: halvnära
        Sover if q.nr() == "01" => [mix(-1800., 0., e(n.r, 0., 2.0)), SANG[1], SANG[2]],
        Sover if q.nr() == "02" => [-60., 685., 1.4],
        Klp(Klipp::Vaknar | Klipp::Somnar) => SANG,
        Resa(k) => resa_kam(k, n.s),
        Klp(Klipp::Ater) if n.s < AT[0] => [mix(-440., -20., e(n.s, 4.9, 7.2)), 462., 1.1],
        Klp(Klipp::Borstar) if q.nr() == "36" => [HX, 545., 2.1],
        GarDrick => [PALL_X + mix(VID_PALL + GX + 60., 60., e(n.s, G0, VANDRAT)), 560., 1.3],
        Klp(Klipp::Dricker) => [PALL_X + 60., 560., 1.3],
        GarHf => [mix(PALL_X + 60., HX, e(n.s, HFGAR, HFTID)), 560., 1.3],
        Kvall => [mix(HX, HX - 190., e(n.s, 0.35, 1.4)), 545., 1.2],
        Klp(v) => crate::video::kam(v, n.s),
        _ => [0., 440., 1.],
    }
}
/// så långt från sin plats är sakerna medan kaninen går dit: sakerna och kaninen möts, från höger. Pallen med vällingen står `PALL_X` från sin plats,
/// och handfatet står redan där det står
pub fn glid(n: &Nu) -> f64 {
    match RADER[n.i].vy {
        GarDrick => PALL_X + 1300. * (1. - e(n.s, G0, VANDRAT - 0.1)),
        Klp(Klipp::Dricker) => PALL_X,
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
/// tittut i badet: klippets sekund, och hur länge det varar
const TITT: f64 = PLASK - 0.02; pub const TITTUT: f64 = 4.7;
/// när kaninen är nere under skummet, kikar upp och hoppar upp (s i raden)
pub const DYK: [f64; 3] = [0.45, 1.95, 3.15];
/// så långt under sin plats är kaninen: hela vägen ner, upp till ögonen, och upp igen
pub fn dyk(r: f64) -> f64 { 420. * e(r, DYK[0], DYK[0] + 0.65) - 372. * e(r, DYK[1], DYK[1] + 0.5) - 48. * e(r, DYK[2], DYK[2] + 0.4) }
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
/// Ser något till höger (hall 1) och går 600 px dit, till x1. Slutar i samma läge som klippet börjar i vid −1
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
/// Kvällen: ett skutt åt vänster, fram från handfatet, så att borsten inte döljer ögat. Sträcker på sig och gäspar, säger något och tittar åt vänster, och nickar
fn kvall(s: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (1.4, "gasp"), (3.1, "jatteglad"), (5.5, "glad"), (7.5, "jatteglad"), (8.8, "glad")]);
    let mut p = liv(&f, &p0(), s);
    gaspa(&mut f, &mut p, s, 1.4, 1.);
    let (prat, v) = (stund(s, 4.6, 5.5, 0.2), e(s, 5.5, 5.85));
    p.strack += 0.012 * prat * sv(2.4, s); p.upp += 0.25 * prat;
    if s > 7.4 { (f, p) = KANIN.nicka(&f, &p, s - 7.4, 1.15, 2.); }
    f.titt = mix2(f.titt, [-11., 0.], v); p.rikt -= 0.35 * v;
    let [x, y] = r::hopp(s, 0.55, 0.7, [HX - 38., MARK], [HX - 428., MARK], 55., &mut p);
    // ur det stora leendet i rad 37
    let k = e(s, 0., 0.45);
    if k < 1. { let d = r::fig(Klipp::Borstar, 8.8); f = bl(&d.f, &f, e(s, 0.1, 0.3)); p = KANIN.blanda_rak(&d.p, &p, k); }
    Fig::ny(f, p, x, y)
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
        Resa(k) => return Some(resan(k, s).0),
        GarDrick => trott(s),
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
    // rad 81: svaret på "Vill du gunga, kaninen?" är två glädjeskutt
    if rad == "81" { for t0 in glada_skutt() { let y = r::hopp(n.r, t0, 0.42, [fig.x, fig.y], [fig.x, fig.y], 70., &mut fig.p)[1]; if n.r > t0 && n.r < t0 + 0.42 { fig.y = y; } } }
    // rad 54: örat som ligger överst vinkar hej då i sömnen, två gånger, när Malin har pratat klart
    if rad == "54" { let q = n.r - (malin("54")[1] - start("54")) - 0.2; fig.p.oron[1] += 11. * e(q, 0., 0.25) * (1. - e(q, 1.15, 1.4)) * (2. * PI * q / 0.7).sin(); }
    if rad == "75t" { fig.y += dyk(n.r); fig.f = bl(&fig.f, &u(if n.r < DYK[2] { "nyfiken" } else { "jatteglad" }), e(n.r, 0.1, 0.25)); }
    if n.vila[1] > 0. { fig.p = KANIN.blanda_rak(&fig.p, &liv(&fig.f, &fig.p, n.vila[0]), in_ut(n.vila[0], n.vila[1], 0.4)); }
    Some(fig)
}
/// scenens första rad: raderna på marken i följd hör ihop. En resa börjar en ny scen, för där byts världen
pub fn scen(i: usize) -> usize {
    let mut k = i;
    while k > 0 && !matches!(RADER[k].vy, Resa(_)) && !RADER[k - 1].vy.uppe() && RADER[k - 1].vy != Titel { k -= 1; }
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

/// de två glädjeskutten i rad 81, efter Malins fråga
pub fn glada_skutt() -> P2 { let d = RADER.iter().find(|q| q.nr() == "81").unwrap().d(); [d - 1.4, d - 0.75] }
/// när kaninen går (stegen hörs): [börjar, slutar]
pub fn gangar() -> [P2; 4] {
    let g = |id: &str, a: f64, b: f64| [vid(id, a) + 0.25, vid(id, b)];
    [g("24", 5.2, 7.1), g("82", G_GAR[0], G_GAR[0] + G_GAR[1]), g("91", G0, G0 + gangtid(-GX)), g("34g", HFGAR, HFTID - 0.2)]
}
/// när kaninen skuttar i resorna: [lyfter, landar], och om det är det stora hoppet
pub fn skutten() -> Vec<([f64; 2], bool)> { (0..RESOR.len()).flat_map(|k| { let t = START[resa_rad(k)]; (0..RESOR[k].hopp.len()).map(move |n| ([t + resa_t0(k, n), t + resa_landar(k, n)], RESOR[k].hopp[n].2 > 1.)) }).collect() }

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
        for (i, q) in RADER.iter().enumerate() {
            println!("{:6.2} {:5.2} {} {}", START[i], q.d(), q.id, q.text);
            assert!(q.m + langd(q) <= q.d() + 1e-9, "{}", q.id);
            let slut = nu(i, START[i] + q.d() - 1e-6).s;
            assert!((slut - q.b).abs() < 1e-3 || matches!(q.vy, Sover | Tomt), "{} slutar vid {slut}", q.id);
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
        for (id, namn) in [("00", "Titta! En kanin"), ("04", "Kritan ritar en klocka"), ("09", "Kaninen vaknar"), ("r0", "Kaninen bygger ett torn"), ("r1", "Kaninen äter en morot"), ("r2", "Kaninen gungar"), ("r3", "Kaninen badar"), ("90", "Välling"), ("34g", "Kaninen borstar tänderna"), ("r5", "God natt, kaninen")] {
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
            if let (Some(a), Some(b)) = (tal(i, t0), tal(i, t)) { for (a, b) in a.iter().zip(b) {
                // i resorna flyger den ett helt skutt framåt
                let gr = if b.0 == "x" && matches!(RADER[i].vy, Resa(_)) { 36. } else { b.2 };
                if (a.1 - b.1).abs() > gr { fel.push(format!("{t:.2} {} (s {s:.2}) {}: {:.2} -> {:.2}", RADER[i].id, b.0, a.1, b.1)); } } }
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
    /// Resorna: börjar där förra scenen slutade och slutar där nästa börjar, kaninen är hela tiden i bild, och fötterna går över klossarna
    #[test]
    fn resorna() {
        let mut fel = vec![];
        for (k, q) in RESOR.iter().enumerate() {
            let (i, d, (a, b)) = (resa_rad(k), resa_tid(k), &ANDARNA[k]);
            assert_eq!(q.o % 190., 0., "tapeten passar inte ihop i resa {k}");
            for (s, x, y) in [(0., a.x, a.y), (d, b.x, b.y)] { let f = resan(k, s).0; if (f.x - x).hypot(f.y - y) > 1. { fel.push(format!("resa {k} vid {s:.1}: {:.0} {:.0}, inte {x:.0} {y:.0}", f.x, f.y)); } }
            for n in 0..(d * 30.) as usize { let s = n as f64 / 30.; let (f, [cx, cy, z]) = (resan(k, s).0, resa_kam(k, s));
                let topp = f.y - 640.;
                if (f.x - cx).abs() + 210. > 960. / z || topp < cy - 540. / z { fel.push(format!("resa {k} ({}) ur bild vid {s:.2}: x {:.0}, kameran {cx:.0} ± {:.0}, topp {topp:.0} mot {:.0}", RADER[i].id, f.x, 960. / z, cy - 540. / z)); }
                if k == 0 && f.x + 95. > kloss(3, -1.).0[0] - 58. && f.x - 95. < kloss(0, -1.).0[0] + 55. && f.y > MARK - 109. { fel.push(format!("fötterna i klossarna vid {s:.2}: {:.0} {:.0}", f.x, f.y)); } } }
        assert!(fel.is_empty(), "{}", fel.join("\n"));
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
}
