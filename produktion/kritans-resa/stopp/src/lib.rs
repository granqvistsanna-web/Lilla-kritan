//! Kritans resa: ett stopp i fönsterbilden (format/kritans-resa.md, "Ett stopp, ca 30 s"). Byggs en gång: stopp 2–4 byter bara
//! `Stopp` (djuret, sakerna det gömmer sig bakom, delen som syns först, handlingen och härmningen, ljuden och Malins repliker).
//! Fyra bilder: helbild (landskapet glider, delen syns, bussen bromsar) → detalj på delen (frågan, gisspausen, djuret kliver fram
//! medan kameran går ut, poppar, gör sin sak) → närbild på nallen (härmar) → helbild (klistermärket till ramen, hej då, bussen kör).
//! Fönsterbilden är savannprovets (`kresa_savann::Prov::fonsterbild`): stoppet börjar där vägen in slutar (provets klocka 21,2 s,
//! samma sträcka och nallens pose blandas över från provets under första sekunden), så att filmerna kan fogas ihop med ett rakt klipp.
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::{Prov, Ute};
use serde_json::Value;
use std::f64::consts::{PI, TAU};
pub mod gulkrita;
pub mod djungel;
pub mod slut_djungeln;
pub mod djungeln;
pub mod flod;
pub mod floden;
pub mod slut_floden;
pub mod slut_havet;
pub mod slut_hagen;
pub mod flod_rader;
pub mod hav;
pub mod havet;
pub mod hagen_rader;
pub mod mada;
pub mod mada_matt;
pub mod mada_rader;
pub mod madagaskar;
pub mod paris;
pub mod paris_matt;
pub mod paris_rader;
pub mod paris_vag;
pub mod stockholm;
pub mod stockholm_matt;
pub mod stockholm_rader;
pub mod stockholm_vag;
pub mod kopenhamn;
pub mod kopenhamn_matt;
pub mod kopenhamn_rader;
pub mod kopenhamn_vag;
pub mod slut_kopenhamn;
pub mod berlin;
pub mod berlin_matt;
pub mod berlin_rader;
pub mod berlin_vag;
pub mod slut_berlin;
pub mod tokyo;
pub mod tokyo_matt;
pub mod tokyo_rader;
pub mod tokyo_vag;
pub mod slut_tokyo;
pub mod london;
pub mod australien;
pub mod australien_matt;
pub mod australien_rader;
pub mod australien_vag;
pub mod slut_australien;
pub mod polen;
pub mod sydpolen;
pub mod polen_matt;
pub mod sydpolen_matt;
pub mod polen_rader;
pub mod sydpolen_rader;
pub mod polen_vag;
pub mod sydpolen_vag;
pub mod slut_polen;
pub mod slut_sydpolen;
pub mod london_matt;
pub mod london_rader;
pub mod london_vag;
pub mod slut_london;
pub mod oslo;
pub mod oslo_matt;
pub mod oslo_rader;
pub mod oslo_vag;
pub mod slut_oslo;
pub mod rom;
pub mod rom_matt;
pub mod rom_rader;
pub mod rom_vag;
pub mod slut_rom;
pub mod kapstaden;
pub mod kapstaden_matt;
pub mod kapstaden_rader;
pub mod kapstaden_vag;
pub mod slut_kapstaden;
pub mod helsingfors;
pub mod helsingfors_matt;
pub mod helsingfors_rader;
pub mod helsingfors_vag;
pub mod slut_helsingfors;
pub mod brasilia;
pub mod brasilia_matt;
pub mod brasilia_rader;
pub mod brasilia_vag;
pub mod slut_brasilia;
pub mod washington;
pub mod washington_matt;
pub mod washington_rader;
pub mod washington_vag;
pub mod slut_washington;
pub mod slut_madagaskar;
pub mod slut_paris;
pub mod slut_stockholm;
pub mod hagen;
pub mod hage;
pub mod hav_rader;
pub mod formlek;
pub mod is;
pub mod isbjornen;
pub mod isen;
pub mod miniatyr;
pub mod raven;
pub mod salen;
pub mod valen;
pub mod slut;
pub mod slut_isen;
// Tre bildmappar, tre program: bilderna bakas in avkodade, och över ca 2,0 GB startar programmet inte (27/12).
// media = allt till och med 129. media-b (130–132) och media-c (134–137) = länkar till media utom naturresornas dockor,
// plus de städernas egna bilder som riktiga filer (../media-b.sh). Bygg med ../bygg-resor.sh.
#[cfg(not(any(feature = "b", feature = "c", feature = "d")))]
fframes::include_media_dir!(pub struct Bilder, "media");
#[cfg(feature = "b")]
fframes::include_media_dir!(pub struct Bilder, "media-b");
#[cfg(feature = "c")]
fframes::include_media_dir!(pub struct Bilder, "media-c");
#[cfg(feature = "d")]
fframes::include_media_dir!(pub struct Bilder, "media-d");

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;

/// en sak i stoppets lager: fil, bredd/höjd, mitten i x från djurets slutplats (fönstrets px), höjd; fram = framför djuret.
pub struct Sak { pub fil: &'static str, pub bh: f64, pub dx: f64, pub h: f64, pub fram: bool }
/// vad djuret gör efter namnet. Nya djur får nya varianter här (lejonet gäspar, zebran springer, elefanten sprutar)
pub enum Handling {
    /// halsen böjs fram mot trädet till vänster och munnen tuggar (giraffen)
    Ater { boj: f64 },
    /// huvudet lyfts (grader, nosen upp), munnen gapar stort, ögonen ihop (lejonet)
    Gaspar { lyft: f64 },
    /// bussen rullar sakta igen (fart 0–1) och djuret travar bredvid i samma fart, står kvar i rutan (zebran)
    Springer { fart: f64 },
    /// snabeln ner i vattnet, suger upp, och sprutar vatten på bussens ruta (elefanten, det stora ögonblicket). Malin väntar:
    /// repliken om handlingen kommer i närbilden, och härmningens replik i helbilden med den blöta rutan
    Sprutar,
    /// sälen: syns i hålet i isen, hoppar upp på isen och glider på magen (src/salen.rs har läget, hålet och spåren; ljudet i ../nalle-flow/ljud/bygg-is.py)
    Glider,
    /// valen: kommer upp ur havet, blåser en hög stråle och dyker (src/valen.rs)
    Blaser,
    /// räven: svansen bakom drivan, hoppar och dyker ner i snön (src/raven.rs)
    Dyker,
    /// isbjörnen: i en snödriva, snön rasar av, går fram och sätter nosen på rutan (src/isbjornen.rs)
    NosMotNos,
    /// 107: grodan, apan, sengångaren eller papegojan (src/djungeln.rs)
    Djungel(djungeln::Djur),
    /// 110: strutsen, noshörningen, krokodilen eller flodhästen (src/floden.rs)
    Floden(floden::Djur),
    /// 120: krabban, sköldpaddan, bläckfisken eller delfinen (src/havet.rs)
    Havet(havet::Djur),
    /// 122: hästen, ankan, hunden eller geten (src/hagen.rs)
    Hagen(hagen::Djur),
    /// 123: lemuren, flamingon, geckon eller kameleonten (src/madagaskar.rs)
    Madagaskar(madagaskar::Djur),
    /// 124: duvan, katten, karusellen eller tornet (src/paris.rs)
    Paris(paris::Djur),
    /// 127: koltrasten, Globen, bävern eller färjan (src/stockholm.rs)
    Stockholm(stockholm::Djur),
    /// 126: måsen, cykeln, svanen eller bron (src/kopenhamn.rs)
    Kopenhamn(kopenhamn::Djur),
    /// 128: sparven, spårvagnen, vildsvinet eller stenbjörnen (src/berlin.rs)
    Berlin(berlin::Djur),
    /// 129: karpen, tåget, glasögonfågeln eller träden (src/tokyo.rs)
    Tokyo(tokyo::Djur),
    /// 134: korpen, den röda bussen, pelikanen eller klocktornet (src/london.rs)
    London(london::Djur),
    /// 141: storken, det målade huset, visenten eller draken (src/polen.rs)
    Polen(polen::Djur),
    /// 119: albatrossen, sjöelefanten, späckhuggaren eller pingvinerna (src/sydpolen.rs)
    Sydpolen(sydpolen::Djur),
    /// 138: koalan, näbbdjuret eller kängurun (src/australien.rs)
    Australien(australien::Djur),
    /// 136: domherren, skeppet, rådjuret eller hoppbacken (src/oslo.rs)
    Oslo(oslo::Djur),
    /// 135: svalan, fontänen, hägern eller Colosseum (src/rom.rs)
    Rom(rom::Djur),
    /// 132: pärlhönan, fyren, klippgrävlingen eller Taffelberget (src/kapstaden.rs)
    Kapstaden(kapstaden::Djur),
    /// 137: doppingen, kyrkan, uttern eller isbrytaren (src/helsingfors.rs)
    Helsingfors(helsingfors::Djur),
    /// 131: tukanen, katedralen, bron eller kapybaran (src/brasilia.rs)
    Brasilia(brasilia::Djur),
    /// 130: tvättbjörnen, Vita huset, gåsen eller tornet (src/washington.rs)
    Washington(washington::Djur),
}
/// vad nallen gör i närbilden. Nya: Klappar, Ryggar
pub enum Harmning { StrackerHals, Gaspar, Klappar, Fnissar, Gungar, Imma, Nos }
/// hur djuret säger hej då: ett nick (giraffen), eller nick och lägger sig ner (lejonet, i gräset)
pub enum Avsked { Nick, LaggerSig, Skakar, LyfterSnabel }
pub struct Stopp {
    /// dockan: filnamnens början i media/ och riggen (assets/rekvisita/<djur>-fyra/<djur>-rigg.json)
    pub djur: &'static str,
    pub rigg: &'static str,
    /// vänd åt höger: dockan speglas hela stoppet (vänds aldrig i bild), kliver fram åt höger (kliv < 0) och kan springa med bussen
    pub spegel: bool,
    /// dockans höjd i riggens px, fötternas mitt (x, y) och den kant som är vänsterkant i bild (nosen, speglad: svansen) i riggen
    pub rigg_h: f64,
    pub fot: [f64; 2],
    pub nos_x: f64,
    /// djurets höjd i fönstrets px (giraffen 640, lejonet 340) och var det står när det klivit fram (fönstrets x)
    pub hojd: f64,
    pub x: f64,
    /// delen som syns först (riggens px): detaljbilden siktar dit
    pub del: [f64; 2],
    /// så långt djuret kliver fram (åt vänster, fönstrets px) i gisspausen, och bussens sista krypning
    pub kliv: f64,
    /// hur länge klivet tar (s); djuret står sedan still till poppet (minst 0,4 s)
    pub kliv_d: f64,
    pub kryp: f64,
    pub saker: &'static [Sak],
    /// delar som ritas hela med sin vita kant ovanpå de tidigare, i stället för att tonas in (lejonets huvud med manen,
    /// Sanna 22/12: "fix leos head, looks like its behind body")
    pub hela: &'static [&'static str],
    /// raden för alfa i filtren som tar bort den vita kanten (vitt har hög blå kanal): giraffen och lejonet "0 0 -6 1 4.6";
    /// zebrans gräddvita kräm har blått ca 220, så skarpare mellan 240 och 250: "0 0 -25 1 23.5"
    pub nyckel: &'static str,
    /// huvudet sänkt (grader, riggen) medan djuret står gömt, så att bara delen syns (zebran betar bakom busken); 0 = inte
    pub gom_huvud: f64,
    /// en replik före frågan (stopp 3: "Titta! Där är trädet med platt topp!"), fil och längd
    pub forst: Option<(&'static str, f64)>,
    pub handling: Handling,
    pub harmning: Harmning,
    pub avsked: Avsked,
    /// ljuden och volymen: djurets eget (när det poppar), gömstället (när det kliver fram), handlingen, nallens härmning, nallens
    /// glada brum. Volymen så att ljudet hamnar som giraffens (djurets ca -26 LUFS i mixen)
    pub ljud: [(&'static str, f64); 5],
    /// Malins repliker: filerna i media/ och längden (s): vem, namnet, handlingen, härmningen, hej då, nu åker vi
    pub repliker: [(&'static str, f64); 6],
}

/// Stopp 1 i 104 Bussen till savannen: halsen syns över akacian, giraffen kliver fram bakom busken, äter blad, nallen sträcker på halsen
pub const GIRAFFEN: Stopp = Stopp {
    djur: "giraff", spegel: false, rigg: include_str!("../../../../assets/rekvisita/giraff-fyra/giraff-rigg.json"), rigg_h: 875., fot: [498., 960.], nos_x: 161.,
    hojd: 640., x: 1180., del: [330., 330.], kliv: 440., kliv_d: 1.8, kryp: 40.,
    saker: &[
        Sak { fil: "akacia-1.png", bh: 1844. / 1396., dx: -583., h: 540., fram: false },   // trädet giraffen äter ur
        Sak { fil: "akacia-2.png", bh: 2068. / 1376., dx: 480., h: 360., fram: true },     // halsen syns över kronan
        Sak { fil: "buske.png", bh: 1286. / 507., dx: 510., h: 230., fram: true },         // döljer benen
    ],
    hela: &[],
    nyckel: "0 0 -6 1 4.6", gom_huvud: 0., forst: None,
    handling: Handling::Ater { boj: -30. },
    harmning: Harmning::StrackerHals,
    avsked: Avsked::Nick,
    ljud: [("giraff-hum-1.m4a", 0.22), ("prassel-lov-1.m4a", 0.45), ("prassel-lov-1.m4a", 0.3), ("brum-gullig-3.m4a", 0.26), ("brum-gullig-8.m4a", 0.24)],
    repliker: [("malin-05.m4a", 1.82), ("malin-06.m4a", 1.13), ("malin-07.m4a", 1.64), ("malin-08.m4a", 2.13), ("malin-09.m4a", 1.25), ("malin-10.m4a", 0.89)],
};

/// Stopp 2: manen syns i det höga gräset, lejonet kliver fram ur gräset, gäspar, nallen gäspar också, lejonet lägger sig.
/// Lejonet ryter aldrig: ett mjukt läte när det poppar (lejon-muller-3) och en gäspning (lejon-gasp-1)
pub const LEJONET: Stopp = Stopp {
    djur: "lejon", spegel: false,
    rigg: include_str!("../../../../assets/rekvisita/lejon-fyra/lejon-rigg.json"), rigg_h: 589., fot: [460., 961.], nos_x: 25.,
    hojd: 340., x: 1000., del: [225., 470.], kliv: 540., kliv_d: 2.2, kryp: 40.,
    saker: &[
        Sak { fil: "akacia-1.png", bh: 1844. / 1396., dx: -470., h: 430., fram: false },   // trädet lejonet lägger sig vid
        Sak { fil: "gras-hogt-1.png", bh: 1193. / 538., dx: 540., h: 290., fram: true },   // det höga gräset (Flow), bara manen syns över
    ],
    hela: &["huvud", "ora-1", "ora-2"],
    nyckel: "0 0 -6 1 4.6", gom_huvud: 0., forst: None,
    handling: Handling::Gaspar { lyft: 16. },
    harmning: Harmning::Gaspar,
    avsked: Avsked::LaggerSig,
    ljud: [("lejon-muller-3.m4a", 0.16), ("prassel-gras-1.m4a", 0.5), ("lejon-gasp-1.m4a", 0.15), ("nalle-gasp-3.m4a", 0.18), ("brum-gullig-8.m4a", 0.24)],
    repliker: [("malin-11.m4a", 1.99), ("malin-12.m4a", 1.24), ("malin-13.m4a", 2.13), ("malin-14.m4a", 2.11), ("malin-15.m4a", 1.24), ("malin-16.m4a", 0.89)],
};

/// Stopp 3: trädet med platt topp glider förbi, zebrans randiga rygg syns bakom busken (den betar), zebran kliver fram åt höger,
/// bussen rullar sakta och zebran travar med, nallen klappar i takt med hovarna, bussen stannar och zebran skakar på huvudet.
/// Zebran är vänd åt höger (Sanna 22/12: "Vänd zebran höger"), så att den springer framåt med bussen
pub const ZEBRAN: Stopp = Stopp {
    djur: "zebra", spegel: true,
    rigg: include_str!("../../../../assets/rekvisita/zebra-fyra/zebra-rigg.json"), rigg_h: 707., fot: [575., 962.], nos_x: 981.,
    hojd: 360., x: 1330., del: [600., 520.], kliv: -560., kliv_d: 2.0, kryp: 40.,
    saker: &[
        Sak { fil: "akacia-1.png", bh: 1844. / 1396., dx: -980., h: 470., fram: false },   // trädet med platt topp
        Sak { fil: "buske.png", bh: 1286. / 507., dx: -400., h: 235., fram: true },        // ränderna syns över busken
    ],
    hela: &["huvud", "ora-1", "ora-2"],
    nyckel: "0 0 -25 1 23.5", gom_huvud: -58., forst: Some(("malin-28.m4a", 2.65)),
    handling: Handling::Springer { fart: 0.4 },
    harmning: Harmning::Klappar,
    avsked: Avsked::Skakar,
    ljud: [("gnagg-gullig-2.m4a", 0.3), ("prassel-buske-1.m4a", 0.5), ("trav-3.m4a", 0.35), ("klapp-1.m4a", 0.5), ("brum-gullig-8.m4a", 0.24)],
    repliker: [("malin-29.m4a", 2.55), ("malin-30.m4a", 1.24), ("malin-31.m4a", 1.75), ("malin-32.m4a", 1.76), ("malin-33.m4a", 1.17), ("malin-34.m4a", 1.09)],
};

/// Stopp 4, det stora ögonblicket: ett trumpetande hörs, snabeln sticker fram bakom stenen, elefanten kliver fram till vattenhålet,
/// suger upp vatten och sprutar på rutan. Nallen rycker bakåt med stora ögon, fnissar, och dropparna rinner nerför glaset
pub const ELEFANTEN: Stopp = Stopp {
    djur: "elefant", spegel: false,
    rigg: include_str!("../../../../assets/rekvisita/elefant-fyra/elefant-rigg.json"), rigg_h: 503., fot: [560., 967.], nos_x: 25.,
    hojd: 380., x: 1210., del: [130., 800.], kliv: 500., kliv_d: 2.2, kryp: 40.,
    saker: &[
        Sak { fil: "vattenhal.png", bh: 3.3, dx: -400., h: 118., fram: false },            // vattenhålet, platt på marken
        Sak { fil: "sten.png", bh: 1259. / 661., dx: 590., h: 430., fram: true },          // snabeln sticker fram bakom stenen
    ],
    hela: &["ben-1", "ben-2", "ben-3", "ben-4", "body", "huvud"],   // som riggtestet Sanna godkände: örat och benen syns tydligt
    nyckel: "0 0 -6 1 4.9", gom_huvud: 0., forst: Some(("malin-35.m4a", 0.66)),
    handling: Handling::Sprutar,
    harmning: Harmning::Fnissar,
    avsked: Avsked::LyfterSnabel,
    ljud: [("elefant-trut-2.m4a", 0.35), ("steg-stor-1.m4a", 0.8), ("slurp-5.m4a", 0.4), ("nalle-fniss-3.m4a", 0.35), ("brum-gullig-8.m4a", 0.24)],
    repliker: [("malin-36.m4a", 0.95), ("malin-37.m4a", 1.30), ("malin-38.m4a", 2.94), ("malin-39.m4a", 2.41), ("malin-40.m4a", 1.27), ("malin-41.m4a", 1.05)],
};

/// snabelns böjbilder (verktyg/snabel_bojar.py, VINKLAR): grader → bildens nummer
fn snabel_nr(v: f64) -> usize {
    if v < -10. { (((v + 110.) / 2.).round().max(0.) as usize).min(50) } else if v <= 10. { 50 + ((v + 10.) * 2.).round() as usize } else { 91 + (((v - 12.) / 2.).round().max(0.) as usize).min(24) }
}
/// snabelspetsen i riggens px när den sprutar (+20 grader), och hur långt efter handlingens början vattnet lämnar snabeln och når rutan
const SPETS: [f64; 2] = [64., 730.];
const SPRUT: f64 = 2.3;
const FLYG: f64 = 0.4;

/// djurets fötter i fönstrets px (savannprovets GIRAFF_Y)
const MARK: f64 = 790.;
/// provets klocka när stoppet börjar (vägen in slutar 13,6 s = provets 21,2)
const T_PROV: f64 = 21.2;
const PX_PER: f64 = 300.;

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (PI * x).sin() } else { 0. } }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn blink(t: f64, tider: &[f64]) -> f64 {
    tider.iter().map(|&b| { let u = t - b; if !(0. ..=0.2).contains(&u) { 0. } else if u < 0.06 { mjuk(u / 0.06) } else if u < 0.1 { 1. } else { 1. - mjuk((u - 0.1) / 0.1) } }).fold(0., f64::max)
}

/// stoppets tider (s från stoppets början), räknade ur replikernas längd
struct Tider { broms: [f64; 2], k1: f64, vem: f64, kliv: [f64; 2], pop: f64, namn: f64, handl: f64, m_handl: f64, k2: f64, harm: f64, m_harm: f64,
    k3: f64, nick: f64, hejda: f64, tut: f64, gas: [f64; 2], aker: f64, slut: f64,
    /// bussen rullar sakta under travet: upp på 0,8 s från rull[0], ner på 0,8 s från rull[1]; rull_v = 0 om inte
    rull: [f64; 2], rull_v: f64,
    /// vattnet träffar rutan (oändligt långt bort om djuret inte sprutar)
    plask: f64,
    /// Malins fakta om djuret mellan namnet och handlingen, i närbild på djuret: från, till (räven i 106)
    fakta: [f64; 2] }
impl Tider {
    fn ny(r: &[(&str, f64); 6], kliv_d: f64, rull_v: f64, sprutar: bool, glider: bool, fakta: f64) -> Self {
        let (broms, k1) = ([3.0, 5.0], 5.0);
        let vem = k1 + 0.35;                     // frågan när delen står still i detaljbilden
        let giss = vem + r[0].1;                 // gisspausen 3 s efter frågan
        let kliv = [giss + 0.3, giss + 0.3 + kliv_d];   // djuret kliver fram, står sedan still till poppet
        let pop = giss + 3.0;
        let namn = pop + 0.7;                    // efter poppet och djurets ljud
        let fakta = if fakta > 0. { let f = namn + r[1].1 + 0.4; [f, f + fakta] } else { [f64::INFINITY; 2] };
        let handl = if fakta[1].is_finite() { fakta[1] } else { namn + r[1].1 } + 0.5;
        let plask = if sprutar { handl + SPRUT + FLYG } else { f64::INFINITY };
        let (m_handl, k2, harm, m_harm, k3) = if sprutar {
            // vattnet på rutan, chock 1,2 s i helbilden, närbild: Malin, nallen fnissar, helbild med den blöta rutan: Malin
            let k2 = plask + 1.2;
            let m_handl = k2 + 0.3;
            let harm = m_handl + r[2].1 + 0.1;
            let k3 = harm + 1.5;
            (m_handl, k2, harm, k3 + 0.4, k3)
        } else {
            let m_handl = handl + 0.6;               // Malin efter handlingen (0,6 s in)
            let k2 = m_handl + r[2].1 + 0.7;         // närbild på nallen
            let harm = k2 + 0.3;
            let m_harm = harm + 0.6 + 1.0;           // härmningen, paus ca 1 s, sedan Malin
            if glider {     // sälen: ingen närbild på nallen (Sanna 23/12: "scip this nalle scene"), Malin pratar om sälen när den har glidit klart
                let k3 = handl + 2.8;
                (m_handl, k3, k3, k3 + 0.2, k3)
            } else { (m_handl, k2, harm, m_harm, m_harm + r[3].1 + 0.5) }   // k3: helbild
        };
        // inga klistermärken på ramen (Sanna 21/12: "i dont want to log stickers of animals bottom of screen"):
        // djuret nickar och nallen blir glad, sedan hej då
        // springer: bussen stannar i helbilden (0,8 s), zebran stannar med den och skakar sedan på huvudet
        let rull = [handl - 0.1, k3 + 0.2];
        let nick = if rull_v > 0. { rull[1] + 1.0 } else if sprutar || glider { m_harm + r[3].1 + 0.5 } else { k3 + 0.5 };
        let hejda = nick + if sprutar { 1.1 } else { 0.6 };   // elefantens trut först
        let tut = hejda + r[4].1 + 0.5;
        let gas = [tut + 0.1, tut + 1.6];
        let aker = tut + 0.7;
        Tider { broms, k1, vem, kliv, pop, namn, handl, m_handl, k2, harm, m_harm, k3, nick, hejda, tut, gas, aker, slut: aker + r[5].1 + 4.8, rull, rull_v, plask, fakta }
    }
}

/// dockans läge (riggens px och grader)
#[derive(Default)]
struct Lage { bara: &'static str,   // "" = hela djuret, annars bara delarna som hör till huvudet eller svansen
    andas: f64, svans: f64, ora: f64, huvud: f64, ned: f64, ben: [f64; 4], gung: f64,
    /// benens lutning i grader kring höften (+ = hoven framåt); travet
    ben_v: [f64; 4], mun: f64, bl: f64, gl: f64, skala: f64,
    /// gapet 0–1 (gäspningen) och hur långt ner kroppen gått när djuret lägger sig (riggens px; benen trycks ihop mot fötterna)
    gap: f64, ligg: f64,
    /// 0–1: blundar långsamt; när ögat är nästan stängt ritas ett mjukt ögonlock i stället för strecket (isbjörnen)
    lock: f64,
    /// snabelns böj i grader (+ upp, − ner)
    snabel: f64,
    /// gul kritkontur på ordet: s sedan den började (0 = av), och bredden i riggens px (src/gulkrita.rs)
    gul: [f64; 2] }

/// var stoppet börjar: provets klocka, bussens sträcka, och var ljudfilerna är (så att stopp 2 fortsätter där stopp 1 slutar)
#[derive(Clone, Copy)]
struct Start { t0: f64, s0: f64, matta: f64, brum: f64, skrammel: f64, forst: bool }


pub struct StoppFilm {
    stopp: Stopp,
    start: Start,
    /// grannstoppen (före och efter): deras saker och var de står, så att landskapet och träden är desamma i skarven
    grannar: Vec<(&'static [Sak], f64)>,
    t: Tider,
    prov: Prov,
    rigg: Value,
    /// bussens sträcka i fönstrets px, var 1/120 s
    vag: Vec<f64>,
    /// djurets x i lagret när det klivit fram
    lag_x: f64,
    /// nallens huvud i bild i vila: mitt och höjd (närbilden siktar dit)
    nalle: ([f64; 2], f64),
}

impl StoppFilm {
    /// stoppet; `fore` är stoppet före (None för stopp 1, som börjar där vägen in slutar)
    pub fn new(stopp: Stopp, fore: Option<&StoppFilm>) -> Self { Self::efter(stopp, fore, [0.; 2]) }
    /// som `new`, med en paus mellan stoppen (106: fikan): så lång tid och sträcka (fönstrets px)
    pub fn efter(stopp: Stopp, fore: Option<&StoppFilm>, paus: [f64; 2]) -> Self {
        let rull_v = if let Handling::Springer { fart } = stopp.handling { fart } else { 0. };
        let t = if let Handling::Stockholm(d) = stopp.handling { stockholm::tider(d, &stopp) } else if let Handling::Kopenhamn(d) = stopp.handling { kopenhamn::tider(d, &stopp) } else if let Handling::Paris(d) = stopp.handling { paris::tider(d, &stopp) } else if let Handling::NosMotNos = stopp.handling { isbjornen::tider(&stopp.repliker, stopp.kliv_d) } else if let Handling::Djungel(d) = stopp.handling { djungeln::tider(d, &stopp) } else if let Handling::Floden(d) = stopp.handling { floden::tider(d, &stopp) } else if let Handling::Havet(d) = stopp.handling { havet::tider(d, &stopp) } else if let Handling::Hagen(d) = stopp.handling { hagen::tider(d, &stopp) } else if let Handling::Madagaskar(d) = stopp.handling { madagaskar::tider(d, &stopp) } else { Tider::ny(&stopp.repliker, stopp.kliv_d, rull_v, matches!(stopp.handling, Handling::Sprutar), matches!(stopp.handling, Handling::Glider), if let Handling::Dyker = stopp.handling { raven::FAKTA } else { 0. }) };
        let t = if let Handling::Berlin(d) = stopp.handling { berlin::tider(d, &stopp) } else { t };
        let t = if let Handling::Tokyo(d) = stopp.handling { tokyo::tider(d, &stopp) } else { t };
        let t = if let Handling::London(d) = stopp.handling { london::tider(d, &stopp) } else { t };
        let t = if let Handling::Polen(d) = stopp.handling { polen::tider(d, &stopp) } else { t };
        let t = if let Handling::Sydpolen(d) = stopp.handling { sydpolen::tider(d, &stopp) } else { t };
        let t = if let Handling::Australien(d) = stopp.handling { australien::tider(d, &stopp) } else { t };
        let t = if let Handling::Oslo(d) = stopp.handling { oslo::tider(d, &stopp) } else { t };
        let t = if let Handling::Rom(d) = stopp.handling { rom::tider(d, &stopp) } else { t };
        let t = if let Handling::Kapstaden(d) = stopp.handling { kapstaden::tider(d, &stopp) } else { t };
        let t = if let Handling::Helsingfors(d) = stopp.handling { helsingfors::tider(d, &stopp) } else { t };
        let t = if let Handling::Brasilia(d) = stopp.handling { brasilia::tider(d, &stopp) } else { t };
        let t = if let Handling::Washington(d) = stopp.handling { washington::tider(d, &stopp) } else { t };
        let mut prov = Prov::new();
        prov.djur = false;
        if let Handling::Glider | Handling::Blaser | Handling::Dyker | Handling::NosMotNos = stopp.handling { prov.land = salen::ISEN; }
        if let Handling::Djungel(_) = stopp.handling { prov.land = djungeln::DJUNGELN; }
        if let Handling::Floden(_) = stopp.handling { prov.land = floden::FLODEN; prov.bg_fas = floden::BG_FAS; }
        if let Handling::Havet(_) = stopp.handling { prov.land = havet::HAVET; prov.bg_fas = havet::BG_FAS; }
        if let Handling::Hagen(_) = stopp.handling { prov.land = hagen::HAGEN; prov.bg_fas = hagen::BG_FAS; }
        if let Handling::Madagaskar(_) = stopp.handling { prov.land = madagaskar::MADAGASKAR; prov.bg_fas = madagaskar::BG_FAS; }
        if let Handling::Stockholm(_) = stopp.handling { prov.land = stockholm::STOCKHOLM; prov.bg_fas = stockholm::BG_FAS; }
        if let Handling::Paris(_) = stopp.handling { prov.land = paris::PARIS; prov.bg_fas = paris::BG_FAS; }
        if let Handling::Kopenhamn(_) = stopp.handling { prov.land = kopenhamn::KOPENHAMN; prov.bg_fas = kopenhamn::BG_FAS; }
        if let Handling::Berlin(_) = stopp.handling { prov.land = berlin::BERLIN; prov.bg_fas = berlin::BG_FAS; }
        if let Handling::Tokyo(_) = stopp.handling { prov.land = tokyo::TOKYO; prov.bg_fas = tokyo::BG_FAS; }
        if let Handling::London(_) = stopp.handling { prov.land = london::LONDON; prov.bg_fas = london::BG_FAS; }
        if let Handling::Polen(_) = stopp.handling { prov.land = polen::POLEN; prov.bg_fas = polen::BG_FAS; }
        if let Handling::Sydpolen(_) = stopp.handling { prov.land = sydpolen::SYDPOLEN; prov.bg_fas = sydpolen::BG_FAS; }
        if let Handling::Australien(d) = stopp.handling { (prov.land, prov.bg_fas) = australien::landet(d); }
        if let Handling::Oslo(_) = stopp.handling { prov.land = oslo::OSLO; prov.bg_fas = oslo::BG_FAS; }
        if let Handling::Rom(_) = stopp.handling { prov.land = rom::ROM; prov.bg_fas = rom::BG_FAS; }
        if let Handling::Kapstaden(_) = stopp.handling { prov.land = kapstaden::KAPSTADEN; prov.bg_fas = kapstaden::BG_FAS; }
        if let Handling::Helsingfors(_) = stopp.handling { prov.land = helsingfors::HELSINGFORS; prov.bg_fas = helsingfors::BG_FAS; }
        if let Handling::Brasilia(_) = stopp.handling { prov.land = brasilia::BRASILIA; prov.bg_fas = brasilia::BG_FAS; }
        if let Handling::Washington(_) = stopp.handling { prov.land = washington::WASHINGTON; prov.bg_fas = washington::BG_FAS; }
        let start = match fore {
            None => Start { t0: T_PROV, s0: prov.s_px(T_PROV), matta: 13.6, brum: 13.6, skrammel: 1.7, forst: true },
            Some(f) => { let (sl, g0) = (f.t.slut, f.t.gas[0]);
                Start { t0: f.start.t0 + sl + paus[0], s0: f.s(sl) + paus[1], matta: f.start.matta + sl, brum: 4. + sl - g0, skrammel: 10. + sl - g0, forst: false } }
        };
        let n = (t.slut * 120.) as usize + 2;
        let mut vag = vec![start.s0; n];
        let kryp = |u: f64| if (t.kliv[0] - 0.1..t.kliv[1] + 0.1).contains(&u) { (PI * (u - t.kliv[0] + 0.1) / (t.kliv[1] - t.kliv[0] + 0.2)).sin() } else { 0. };
        let kryp_a = stopp.kryp * PI / 2. / (t.kliv[1] - t.kliv[0] + 0.2);   // toppfarten så att krypningen blir stopp.kryp px
        for i in 1..n { let u = i as f64 / 120.; vag[i] = vag[i - 1] + (PX_PER * fart(&t, u) + kryp_a * kryp(u)) / 120.; }
        let lag_x = stopp.x + vag[(t.kliv[1] * 120.) as usize + 30];
        let (_, c, h) = prov.nalle_ute(start.t0, Ute { vrid: 20., ..Default::default() });
        let rigg = serde_json::from_str(stopp.rigg).expect("riggen");
        if let Some(f) = fore { eprintln!("stoppet före: djurets högerkant i fönstret vid start {:.0} (ska vara < 0)", f.djur_x(f.t.slut) - start.s0 + if f.stopp.spegel { f.stopp.fot[0] } else { 1024. - f.stopp.fot[0] } * f.rs()); }
        if std::env::var("TIDER").is_ok() { eprintln!("{} vem {:.2} kliv {:.2}-{:.2} pop {:.2} handl {:.2} k2 {:.2} harm {:.2} k3 {:.2} nick {:.2} hejda {:.2} tut {:.2} slut {:.2} rull {:.2}-{:.2}",
            stopp.djur, t.vem, t.kliv[0], t.kliv[1], t.pop, t.handl, t.k2, t.harm, t.k3, t.nick, t.hejda, t.tut, t.slut, t.rull[0], t.rull[1]); }
        let grannar = fore.map(|f| (f.stopp.saker, f.lag_x)).into_iter().collect();
        if std::env::var("LAGE_UT").is_ok() { eprintln!("LAGE {} t0 {:.4} s0 {:.3} lag_x {:.3}", stopp.djur, start.t0, start.s0, lag_x); }   // till ../nalle-flow/fika/src/lager.rs
        let film = StoppFilm { stopp, start, grannar, t, prov, rigg, vag, lag_x, nalle: (c, h) };
        if std::env::var("LAGE_UT").is_ok() { eprintln!("LAGE vid slutet: t0 {:.4} s0 {:.3}; grannar {:?}", film.start.t0 + film.t.slut, film.s(film.t.slut), film.grannar.iter().map(|g| g.1).collect::<Vec<_>>()); }
        // KAMERA=fil: kameran och bussens gung per bildruta (t cx cy zoom gung), för nallen ur Flow (../nalle-flow)
        if let Ok(fil) = std::env::var("KAMERA") {
            let rader: Vec<String> = (0..(film.t.slut * 30.) as usize + 1).map(|i| { let t = i as f64 / 30.; let (k, z) = film.kamera(t);
                format!("{t:.4} {:.2} {:.2} {z:.4} {:.3}", k[0], k[1], 2.5 * (TAU * 1.7 * (film.start.t0 + t)).sin() * fart(&film.t, t)) }).collect();
            std::fs::write(format!("{fil}-{}.txt", film.stopp.djur), rader.join("\n")).expect("kamerafilen");
        }
        film
    }
    /// nästa stopp: dess saker syns redan när det här slutar (main bygger alla stopp i ordning och sätter detta)
    pub fn satt_nasta(&mut self, n: &StoppFilm) { self.grannar.push((n.stopp.saker, n.lag_x)); }
    fn s(&self, t: f64) -> f64 { let i = (t * 120.).clamp(0., (self.vag.len() - 2) as f64); let a = i.floor() as usize; self.vag[a] + (self.vag[a + 1] - self.vag[a]) * (i - a as f64) }
    fn rv(&self, p: &[&str]) -> f64 { let mut v = &self.rigg; for k in p { v = if let Ok(i) = k.parse::<usize>() { &v[i] } else { &v[*k] }; } v.as_f64().unwrap_or(0.) }
    /// riggens px → fönstrets px: skala och fötternas mitt (Stopp::fot)
    fn rs(&self) -> f64 { self.stopp.hojd / self.stopp.rigg_h }

    /// djurets x i lagret: står bakom gömstället, kliver fram till lag_x
    fn djur_x(&self, t: f64) -> f64 {
        let tt = &self.t;
        let folj = if tt.rull_v > 0. && t > tt.rull[0] { self.s(t.min(tt.rull[1] + 0.8)) - self.s(tt.rull[0]) } else { 0. };
        self.lag_x + self.stopp.kliv * (1. - mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]))) + folj
    }
    /// riggens x → fönstrets x (från fötternas mitt): −1 när dockan är speglad
    fn sx(&self) -> f64 { if self.stopp.spegel { -1. } else { 1. } }

    fn lage(&self, t: f64) -> Lage {
        let tt = &self.t;
        let mut l = Lage { andas: 0.012 * (TAU * t / 2.6).sin(), svans: 6. * (TAU * t / 2.4).sin(), ora: 4. * (2.1 * t).sin(), bl: 1. - blink(t, &[2.0, 6.4, 11.3, 16.0, 22.6, 27.0]), skala: 1., gul: [t - self.t.pop, 17. / self.rs()], ..Default::default() };
        // gisspausen: delen vickar lite innan djuret kliver fram
        l.huvud = 3.5 * (TAU * 0.9 * (t - tt.vem)).sin() * fonster(t, tt.vem + 0.8, tt.kliv[0] + 0.3, 0.3);
        // gömd: huvudet nere (betar), lyfts när djuret kliver fram
        l.huvud += self.stopp.gom_huvud * (1. - mjuk((t - tt.kliv[0] + 0.2) / 0.7));
        // kliver fram: diagonala par lyfts, kroppen gungar (djurdocka-profil.md)
        let ga = fonster(t, tt.kliv[0], tt.kliv[1], 0.25);
        let f = (t - tt.kliv[0]) * 2.0;
        let lyft = |p: f64| { let u = (f + p).rem_euclid(2.); if u < 1. { 22. * (PI * u).sin() * ga } else { 0. } };
        l.ben = [lyft(0.), lyft(1.), lyft(1.), lyft(0.)];   // ben-1 och ben-4, ben-2 och ben-3
        l.gung = -5. * (PI * f).sin().abs() * ga;
        l.huvud += -2. * (PI * f).sin() * ga;
        // poppar: 8 % större i 0,45 s, ett litet nick, örat spetsas, munnen ler
        l.skala += 0.08 * bump(t, tt.pop, 0.45);
        l.huvud -= 5. * bump(t, tt.pop + 0.1, 0.6);
        l.ora -= 10. * bump(t, tt.pop, 0.5);
        l.gl = mjuk((t - tt.pop - 0.1) / 0.3);
        match self.stopp.handling {
            Handling::Ater { boj } => {
                let ata = fonster(t, tt.handl, tt.k2 - 0.7, 0.6);   // halsen uppe igen före närbilden
                let tugg = fonster(t, tt.handl + 0.5, tt.k2 - 0.9, 0.2);
                l.huvud += boj * ata + 2.5 * (TAU * 1.6 * t).sin() * tugg;
                l.mun = 6. * (TAU * 1.6 * t).sin().max(0.) * tugg;
                l.ora -= 6. * ata;
            }
            Handling::Springer { .. } => {
                // trav (Sanna 24/12: "improve zebra running animation"): benen tar steg i diagonala par, vridna kring höften (±12°), i stället
                // för att bara lyftas rakt upp. Fasen följer sträckan, så att hoven står still på marken medan den bär (ett steg = 46 px i
                // fönstret vid fart 0,4, 2,6 steg/s som förut, så att hovljudet och nallens klapp stämmer). Kroppen är högst i bytet mellan
                // paren, huvudet sträcks fram och nickar strax efter, öronen läggs bakåt och svansen lyfts och fladdrar efter
                let trav = fonster(t, tt.rull[0], tt.rull[1] + 0.55, 0.3);
                let f = 2.6 * (self.s(t.min(tt.rull[1] + 0.8)) - self.s(tt.rull[0])) / (PX_PER * tt.rull_v) + 1.04;
                let langd = self.stopp.fot[1] - self.rv(&["delar", "ben-1", "vridpunkt", "1"]);   // höften till hoven
                for (i, p) in [0., 1., 1., 0.].iter().enumerate() {
                    let u = ((f + p) / 2.).rem_euclid(1.);   // 0–0,5 bär (hoven bakåt i markens fart), 0,5–1 svingar fram och lyfts
                    let (v, lyft) = if u < 0.5 { (1. - 4. * u, 0.) } else { let w = (u - 0.5) * 2.; (-1. + 2. * mjuk(w), (PI * w).sin()) };
                    l.ben_v[i] = 12. * v * trav;
                    l.ben[i] = l.ben[i].max(22. * lyft * trav) - langd * (1. - l.ben_v[i].to_radians().cos());   // hoven kvar på marken när benet lutar
                }
                l.gung += -14. * (0.5 + 0.5 * (TAU * f).cos()) * trav;
                l.huvud += (-4. - 3. * (TAU * f - 0.9).sin()) * trav;
                l.ora += (6. + 3. * (TAU * f - 1.8).sin()) * trav;
                l.svans += (20. + 8. * (TAU * f - 1.4).sin()) * trav;
            }
            Handling::Glider => { let gul = l.gul; return Lage { gul, ..self.sal_docka(t, l) } }
            Handling::Blaser => { let gul = l.gul; return Lage { gul, ..self.val_docka(t, l) } }
            Handling::Dyker => { let gul = l.gul; return Lage { gul, ..self.rav_docka(t, l) } }
            Handling::NosMotNos => { let gul = l.gul; return Lage { gul, ..self.bjorn_docka(t, l) } }
            Handling::Djungel(_) => {}   // delarna rör sig i src/djungeln.rs
            Handling::Floden(_) => {}   // src/floden.rs
            Handling::Havet(_) => {}   // src/havet.rs
            Handling::Hagen(_) => {}   // src/hagen.rs
            Handling::Madagaskar(_) => {}   // src/madagaskar.rs
            Handling::Stockholm(_) => {}   // src/stockholm.rs
            Handling::Paris(_) => {}   // src/paris.rs
            Handling::Kopenhamn(_) => {}   // src/kopenhamn.rs
            Handling::Berlin(_) => {}   // src/berlin.rs
            Handling::Tokyo(_) => {}   // src/tokyo.rs
            Handling::London(_) => {}   // src/london.rs
            Handling::Polen(_) => {}   // src/polen.rs
            Handling::Sydpolen(_) => {}   // src/sydpolen.rs
            Handling::Australien(_) => {}   // src/australien.rs
            Handling::Oslo(_) => {}   // src/oslo.rs
            Handling::Rom(_) => {}   // src/rom.rs
            Handling::Kapstaden(_) => {}   // src/kapstaden.rs
            Handling::Helsingfors(_) => {}   // src/helsingfors.rs
            Handling::Brasilia(_) => {}   // src/brasilia.rs
            Handling::Washington(_) => {}   // src/washington.rs
            Handling::Sprutar => {
                let h = tt.handl;
                // vila: svänger lugnt; gömd och i gisspausen: spetsen uppe och vinkar
                let gom = 1. - mjuk((t - tt.kliv[0]) / 0.8);
                l.snabel = 4. * (TAU * t / 4.2).sin() + gom * (14. + 16. * (TAU * 0.55 * t).sin()) + 18. * bump(t, tt.pop, 1.0);
                // hukar bakom stenen, så att bara snabeln syns
                l.ligg = 80. * (1. - mjuk((t - tt.kliv[0]) / 0.7)); l.ned += l.ligg;
                // ner i vattnet och suger (små ryck), upp och sprutar, sedan stilla en stund
                let ner = fonster(t, h, h + 1.6, 0.6);
                let upp = fonster(t, h + 1.75, h + SPRUT + 1.0, 0.45);
                let sug = fonster(t, h + 0.6, h + 1.55, 0.15);
                l.snabel += (-106. - l.snabel) * ner + (20. - l.snabel) * upp;
                l.huvud += -7. * ner + 3. * upp + 0.7 * (TAU * 2.2 * t).sin() * sug;
                // ögonen ihop medan den sprutar, sedan glad
                l.bl = l.bl.min(1. - fonster(t, h + SPRUT - 0.05, h + SPRUT + 0.6, 0.12));
                l.gl = l.gl.max(fonster(t, tt.plask, tt.k2, 0.3));
            }
            Handling::Gaspar { lyft } => {
                // huvudet upp, munnen gapar långsamt och stängs, ögonen ihop medan munnen är öppen, öronen bakåt
                let upp = fonster(t, tt.handl, tt.k2 - 0.7, 0.6);
                l.gap = fonster(t, tt.handl + 0.25, tt.k2 - 1.0, 0.55);
                l.huvud += lyft * upp;
                l.bl = l.bl.min(1. - mjuk((l.gap - 0.15) / 0.3));
                l.ora += 8. * l.gap;
            }
        }
        // hej då: ett nick mot bussen, eller skakar på huvudet (tre små vickningar kring nacken, öronen slänger efter, som riggtestet)
        if let Avsked::Skakar = self.stopp.avsked {
            let skak = fonster(t, tt.nick, tt.nick + 0.9, 0.15);
            let v = (TAU * 3.4 * (t - tt.nick)).sin() * skak;
            l.huvud += 7. * v; l.ora -= 10. * v;
        } else if let Avsked::LyfterSnabel = self.stopp.avsked {
            let upp = fonster(t, tt.nick, tt.nick + 1.3, 0.35);
            l.snabel += (34. - l.snabel) * upp; l.huvud += 7. * upp;
        } else { l.huvud -= 6. * bump(t, tt.nick, 0.7); }
        if let Avsked::LaggerSig = self.stopp.avsked {
            // lägger sig: kroppen sjunker, benen trycks ihop mot fötterna (de står bakom kroppen), lugnt på 1,2 s
            l.ligg = 105. * mjuk((t - tt.nick - 0.3) / 1.2);
            l.ned += l.ligg;
        }
        l
    }

    /// dockan som riggtestet (verktyg/djur_rund_riggtest.py): lagren ur riggen, varje del skuggar det som ligger bakom (bara inom
    /// djurets kontur), ansiktet i kod i huvudets transform. Ritas i riggens px (1024-rutan)
    fn docka<'a>(&self, l: &Lage, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let id = &format!("{id}-{}", self.stopp.djur);   // två stopps djur kan ritas i samma bild (isens skarvar)
        let vp = |d: &str| [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])];
        let hv = vp("huvud");
        let huvud = format!("translate(0 {:.2}) rotate({:.2} {} {})", l.ned + 0.5 * l.gung, l.huvud, hv[0], hv[1]);
        let lager: Vec<(String, String)> = self.rigg["lager"].as_array().unwrap().iter().filter(|d| { let d = d.as_str().unwrap(); l.bara.is_empty() || d == l.bara || (l.bara == "huvud" && d.starts_with("ora")) }).map(|d| {
            let d = d.as_str().unwrap().to_string();
            let tr = match d.as_str() {
                "stjart" => { let p = vp("stjart"); format!("rotate({:.2} {} {})", l.svans, p[0], p[1]) }
                "svans" => { let p = vp("svans"); format!("translate(0 {:.2}) rotate({:.2} {} {})", l.ned + 0.5 * l.gung, -l.svans, p[0], p[1]) }
                "body" => format!("translate(0 {:.2})", l.ned + 0.5 * l.gung),
                "huvud" => huvud.clone(),
                b if b.starts_with("ben-") => { let i: usize = b[4..].parse().unwrap();
                    if l.ligg > 0. { let p = vp(b); let k = (1. - l.ligg / 200.).max(0.2);
                        format!("translate(0 {:.2}) translate({} {}) scale(1 {k:.3}) translate({} {})", -l.ben[i - 1], p[0], p[1], -p[0], -p[1]) }
                    else if l.ben_v[i - 1] != 0. { let p = vp(b); format!("translate(0 {:.2}) rotate({:.2} {} {})", -l.ben[i - 1], l.ben_v[i - 1], p[0], p[1]) }
                    else { format!("translate(0 {:.2})", -l.ben[i - 1]) } }
                f if f.contains("fena") => { let p = vp(f); let v = match f { "fena-1" => l.ben[0], "fena-2" | "fena" => l.ben[1], _ => l.svans }; format!("rotate({v:.2} {} {})", p[0], p[1]) }
                o if o.starts_with("ora") => { let p = vp(o); format!("{huvud} rotate({:.2} {} {})", -l.ora, p[0], p[1]) }
                _ => String::new(),
            };
            (d, tr)
        }).collect();
        let namn = self.stopp.djur;
        // elefantens huvud är två bilder: huvudet och snabeln i sin böj (utsnittet 0, 440, 420 × 584)
        let snabel = if self.rigg["snabel_huvud"].is_object() { ctx.get_image(&format!("{namn}-snabel-{}.png", snabel_nr(l.snabel))).map(|im| im.href()) } else { None };
        let bild = |d: &str, tr: &str, filter: &str| ctx.get_image(&format!("{namn}-{d}.png")).map(|im| match (&snabel, d) {
            (Some(sn), "huvud") => fframes::svgr!(<g transform={tr.to_string()} filter={filter.to_string()}>
                <image href={im.href()} width="1024" height="1024" /><image href={sn.clone()} x="0" y="440" width="420" height="584" /></g>),
            _ => fframes::svgr!(<image href={im.href()} transform={tr.to_string()} width="1024" height="1024" filter={filter.to_string()} />),
        });
        let mask: Vec<Svgr<'a>> = lager.iter().filter_map(|(d, tr)| bild(d, tr, "")).collect();
        let mut delar: Vec<Svgr<'a>> = vec![];
        if l.gul[0] > 0. && l.bara.is_empty() && !id.contains("skum") { delar.push(gulkrita::kontur(id, lager.iter().filter_map(|(d, tr)| bild(d, tr, "")).collect(), l.gul[0], l.gul[1], [512., 560.], [0., 0., 1024., 1024.])); }
        let mid = format!("{id}mask");
        // sömlöst (Sanna 21/12: "polish giraff neck and legs so they are bit more seamless with body"): där en del ligger över en
        // tidigare dels färg (halsen och de närmre benen över kroppen, kroppen över de bortre benen) ritas bara delens färg, utan
        // vit kant; utanför den behåller delen sin kant. Som receptets ingen_kant_mot_kropp, men för alla delar
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i == 0 { if let Some(b) = bild(d, tr, "") { delar.push(b); } }
            else if self.stopp.hela.contains(&d.as_str()) {
                delar.push(fframes::svgr!(<g><g mask={format!("url(#{mid})")}>{bild(d, tr, "url(#lskugga)")}</g>{bild(d, tr, "")}</g>));
            }
            else {
                // inne: delen tonas ut mjukt inåt de tidigare delarnas färg, så att halsen och benen växer ur kroppen;
                // skuggan faller bara utanför kroppen (på de bortre benen)
                let fore = |f: &str| lager[..i].iter().filter_map(|(d, tr)| bild(d, tr, f)).collect::<Vec<_>>();
                let (inne, ute) = (format!("{id}i{i}"), format!("{id}u{i}"));
                delar.push(fframes::svgr!(<g>
                    <mask id={inne.clone()} maskUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><g filter="url(#tona-in)">{fore(&format!("url(#{id}karnavit)"))}</g></mask>
                    <mask id={ute.clone()} maskUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><rect x="-50" y="-50" width="1124" height="1124" fill="#FFFFFF" />{fore(&format!("url(#{id}karnasvart)"))}</mask>
                    <g mask={format!("url(#{ute})")}><g mask={format!("url(#{mid})")}>{bild(d, tr, "url(#lskugga)")}</g>{bild(d, tr, "")}</g>
                    <g mask={format!("url(#{inne})")}>{bild(d, tr, &format!("url(#{id}karna)"))}</g>
                </g>));
            }
            if namn == "val" && d == "body" { delar.push(is::blashal()); }
            if d == "huvud" || self.rigg["ansikte_pa"].as_str() == Some(d) { delar.push(self.ansikte(l, huvud.clone())); }
        }
        fframes::svgr!(<g>
            <defs>
                // delens färg utan den vita kanten (vitt har hög blå kanal, giraffens gula och bruna låg), och samma som mask
                <filter id={format!("{id}karna")} color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={format!("1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  {}", self.stopp.nyckel)} /><feComposite in2="SourceAlpha" operator="in" /></filter>
                <filter id={format!("{id}karnavit")} color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={format!("0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  {}", self.stopp.nyckel)} /><feComposite in2="SourceAlpha" operator="in" /></filter>
                <filter id={format!("{id}karnasvart")} color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={format!("0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  {}", self.stopp.nyckel)} /><feComposite in2="SourceAlpha" operator="in" /></filter>
            </defs>
            <mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><g filter="url(#vitt)">{mask}</g></mask>
            {delar}
        </g>)
    }

    /// ansiktet som riggtestets ansikte(): kind, öga med glans, munnen med riggens mun_stil
    fn ansikte<'a>(&self, l: &Lage, tr: String) -> Svgr<'a> {
        let r = &self.rigg;
        let kf = r["kind_farg"].as_str().unwrap_or("#F0909E").to_string();
        let kinder: Vec<Svgr<'a>> = r["kinder"].as_array().unwrap().iter().map(|k| { let (x, y, rr) = (k[0].as_f64().unwrap(), k[1].as_f64().unwrap(), k[2].as_f64().unwrap());
            fframes::svgr!(<ellipse cx={x} cy={y} rx={rr * 0.8} ry={rr * 0.62} fill={kf.clone()} opacity="0.67" filter="url(#lkind)" />) }).collect();
        let oh = r["oga_hojd"].as_f64().unwrap_or(1.12);
        let ogon: Vec<Svgr<'a>> = r["oga"].as_array().unwrap().iter().map(|o| { let (x, y, rr) = (o[0].as_f64().unwrap(), o[1].as_f64().unwrap(), o[2].as_f64().unwrap());
            let ry = (rr * oh * l.bl).max(1.5);
            if l.lock > 0.75 { return fframes::svgr!(<path d={format!("M{:.1} {:.1} Q{x:.1} {:.1} {:.1} {:.1}", x - 1.25 * rr, y + 1., y + 15., x + 1.25 * rr, y + 1.)} stroke="#2B2523" stroke-width="5.5" stroke-linecap="round" fill="none" />); }
            let glans = if l.bl > 0.5 { fframes::svgr!(<ellipse cx={x - 0.35 * rr} cy={y - 0.4 * rr} rx={0.32 * rr} ry={0.32 * rr} fill="#FFFFFF" opacity="0.84" />) } else { Svgr::empty() };
            fframes::svgr!(<g><ellipse cx={x} cy={y} rx={rr} ry={ry} fill="#2B2523" />{glans}</g>) }).collect();
        let ms = &r["mun_stil"];
        let mf = ms["farg"].as_str().unwrap_or("#5A2E14").to_string();
        let (mx, my, w) = (self.rv(&["mun", "0"]), self.rv(&["mun", "1"]), self.rv(&["mun", "2"]));
        let (ly, tj, hak) = (ms["lyft"].as_f64().unwrap_or(0.), ms["tjock"].as_f64().unwrap_or(5.), ms["hak"].as_f64().unwrap_or(0.));
        let le = ms["djup"].as_f64().unwrap_or(6.) + l.gl * 8.;
        let (a, c) = ([mx - w / 2., my - 3. + ly / 2.], [mx + w / 2., my - 3. - ly / 2.]);
        if r["mun"].is_null() { return fframes::svgr!(<g transform={tr}>{kinder}{ogon}</g>); }   // papegojan har näbb
        let mun = format!("M{:.1} {:.1} Q{mx:.1} {:.1} {:.1} {:.1}", a[0], a[1], my + le + l.mun * 1.6, c[0], c[1]);
        let fyll = if l.mun > 1. { mf.clone() } else { "none".to_string() };
        // gäspningen: ett stort runt gap under nosen, leendet försvinner medan det är öppet
        let gap = if l.gap > 0.05 { let g = mjuk(l.gap);
            fframes::svgr!(<g><ellipse cx={mx} cy={my + 0.18 * w * g} rx={0.2 * w + 0.22 * w * g} ry={0.62 * w * g + 2.} fill={mf.clone()} />
                <ellipse cx={mx} cy={my + 0.42 * w * g} rx={0.22 * w * g} ry={0.22 * w * g} fill="#E8828C" opacity={0.9 * g} /></g>) } else { Svgr::empty() };
        let mun = if l.gap > 0.3 { String::new() } else { mun };
        let hakd = if hak > 0. { (0..12).map(|i| { let u = -1. + 2. * i as f64 / 11.; format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, c[0] + u * hak / 2., c[1] + hak * (0.05 * u - 0.24 * u * u)) }).collect::<String>() } else { String::new() };
        fframes::svgr!(<g transform={tr}>{kinder}{ogon}{gap}
            <path d={mun} stroke={mf.clone()} stroke-width={tj} stroke-linecap="round" fill={fyll} />
            <path d={hakd} stroke={mf} stroke-width={tj} stroke-linecap="round" fill="none" />
        </g>)
    }

    /// stoppets lager i landskapet (fönstrets px, i lagret): trädet bakom, djuret, gömstället framför
    fn landskap<'a>(&self, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if let Handling::Glider = self.stopp.handling { return self.sal_landskap(t, s, ctx); }
        if let Handling::Blaser = self.stopp.handling { return self.val_landskap(t, s, ctx); }
        if let Handling::Dyker = self.stopp.handling { return self.rav_landskap(t, s, ctx); }
        if let Handling::NosMotNos = self.stopp.handling { return self.bjorn_landskap(t, s, ctx); }
        if let Handling::Djungel(d) = self.stopp.handling { return self.dj_landskap(d, t, s, ctx); }
        if let Handling::Floden(d) = self.stopp.handling { return self.fl_landskap(d, t, s, ctx); }
        if let Handling::Havet(d) = self.stopp.handling { return self.hv_landskap(d, t, s, ctx); }
        if let Handling::Hagen(d) = self.stopp.handling { return self.hg_landskap(d, t, s, ctx); }
        if let Handling::Madagaskar(d) = self.stopp.handling { return self.md_landskap(d, t, s, ctx); }
        if let Handling::Stockholm(d) = self.stopp.handling { return self.sth_landskap(d, t, s, ctx); }
        if let Handling::Paris(d) = self.stopp.handling { return self.pa_landskap(d, t, s, ctx); }
        if let Handling::Kopenhamn(d) = self.stopp.handling { return self.ko_landskap(d, t, s, ctx); }
        if let Handling::Berlin(d) = self.stopp.handling { return self.be_landskap(d, t, s, ctx); }
        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_landskap(d, t, s, ctx); }
        if let Handling::London(d) = self.stopp.handling { return self.lo_landskap(d, t, s, ctx); }
        if let Handling::Polen(d) = self.stopp.handling { return self.pl_landskap(d, t, s, ctx); }
        if let Handling::Sydpolen(d) = self.stopp.handling { return self.sy_landskap(d, t, s, ctx); }
        if let Handling::Australien(d) = self.stopp.handling { return self.au_landskap(d, t, s, ctx); }
        if let Handling::Oslo(d) = self.stopp.handling { return self.os_landskap(d, t, s, ctx); }
        if let Handling::Rom(d) = self.stopp.handling { return self.ro_landskap(d, t, s, ctx); }
        if let Handling::Kapstaden(d) = self.stopp.handling { return self.ka_landskap(d, t, s, ctx); }
        if let Handling::Helsingfors(d) = self.stopp.handling { return self.he_landskap(d, t, s, ctx); }
        if let Handling::Brasilia(d) = self.stopp.handling { return self.br_landskap(d, t, s, ctx); }
        if let Handling::Washington(d) = self.stopp.handling { return self.wa_landskap(d, t, s, ctx); }
        let sak = |k: &Sak| { let x = self.lag_x + k.dx - s; self.rita_sak(k, x, ctx) };
        let bak: Vec<Svgr<'a>> = self.stopp.saker.iter().filter(|k| !k.fram).filter_map(sak).collect();
        let mut fram: Vec<Svgr<'a>> = self.stopp.saker.iter().filter(|k| k.fram).filter_map(sak).collect();
        for &(saker, lx) in &self.grannar { for k in saker { if let Some(b) = self.rita_sak(k, lx + k.dx - s, ctx) { fram.push(b); } } }
        let l = self.lage(t);
        let (x, rs) = (self.djur_x(t) - s, self.rs());
        let tr = format!("translate({x:.1} {MARK}) scale({:.4} {:.4}) translate({} {})", self.sx() * rs * l.skala, rs * l.skala * (1. + l.andas), -self.stopp.fot[0], -self.stopp.fot[1]);
        let djur = if x > -500. && x < 2200. { fframes::svgr!(<g transform={tr}>{self.docka(&l, "djur", ctx)}</g>) } else { Svgr::empty() };
        fframes::svgr!(<g>{bak}{djur}{fram}</g>)
    }

    fn rita_sak<'a>(&self, k: &Sak, x: f64, ctx: &FFramesContext<'a, '_>) -> Option<Svgr<'a>> {
        if x < -1400. || x > 3300. { return None; }
        ctx.get_image(k.fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - k.h * k.bh / 2.} y={MARK + 6. - k.h} width={k.h * k.bh} height={k.h} preserveAspectRatio="none" />))
    }

    /// djurets punkt p (riggens px) i bildens px vid t (helbild)
    fn djur_px(&self, t: f64, p: [f64; 2]) -> [f64; 2] {
        if let Handling::Glider = self.stopp.handling { return self.sal_px(t, p); }
        if let Handling::Blaser = self.stopp.handling { return self.val_px(t, p); }
        if let Handling::Dyker = self.stopp.handling { return self.rav_px(t, p); }
        if let Handling::NosMotNos = self.stopp.handling { return self.bjorn_px(t, p); }
        if let Handling::Djungel(d) = self.stopp.handling { return self.dj_px(d, t, p); }
        if let Handling::Floden(d) = self.stopp.handling { return self.fl_px(d, t, p); }
        if let Handling::Havet(d) = self.stopp.handling { return self.hv_px(d, t, p); }
        if let Handling::Hagen(d) = self.stopp.handling { return self.hg_px(d, t, p); }
        if let Handling::Madagaskar(d) = self.stopp.handling { return self.md_px(d, t, p); }
        if let Handling::Stockholm(d) = self.stopp.handling { return self.sth_px(d, t, p); }
        if let Handling::Paris(d) = self.stopp.handling { return self.pa_px(d, t, p); }
        if let Handling::Kopenhamn(d) = self.stopp.handling { return self.ko_px(d, t, p); }
        if let Handling::Berlin(d) = self.stopp.handling { return self.be_px(d, t, p); }
        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_px(d, t, p); }
        if let Handling::London(d) = self.stopp.handling { return self.lo_px(d, t, p); }
        if let Handling::Polen(d) = self.stopp.handling { return self.pl_px(d, t, p); }
        if let Handling::Sydpolen(d) = self.stopp.handling { return self.sy_px(d, t, p); }
        if let Handling::Australien(d) = self.stopp.handling { return self.au_px(d, t, p); }
        if let Handling::Oslo(d) = self.stopp.handling { return self.os_px(d, t, p); }
        if let Handling::Rom(d) = self.stopp.handling { return self.ro_px(d, t, p); }
        if let Handling::Kapstaden(d) = self.stopp.handling { return self.ka_px(d, t, p); }
        if let Handling::Helsingfors(d) = self.stopp.handling { return self.he_px(d, t, p); }
        if let Handling::Brasilia(d) = self.stopp.handling { return self.br_px(d, t, p); }
        if let Handling::Washington(d) = self.stopp.handling { return self.wa_px(d, t, p); }
        let rs = self.rs();
        Prov::i_bild([self.djur_x(t) - self.s(t) + self.sx() * (p[0] - self.stopp.fot[0]) * rs, MARK + (p[1] - self.stopp.fot[1]) * rs])
    }

    /// kameran: (punkt, zoom) per bild; hålls inom plattan
    fn kamera(&self, t: f64) -> ([f64; 2], f64) {
        let tt = &self.t;
        let (c, z) = if let Handling::NosMotNos = self.stopp.handling { self.bjorn_kamera(t) }
            else if let Handling::Floden(d) = self.stopp.handling { self.fl_kamera(d, t) }
            else if let Handling::Havet(d) = self.stopp.handling { self.hv_kamera(d, t) }
            else if let Handling::Hagen(d) = self.stopp.handling { self.hg_kamera(d, t) }
            else if let Handling::Madagaskar(d) = self.stopp.handling { self.md_kamera(d, t) }
            else if let Handling::Stockholm(d) = self.stopp.handling { self.sth_kamera(d, t) }
            else if let Handling::Paris(d) = self.stopp.handling { self.pa_kamera(d, t) }
            else if let Handling::Kopenhamn(d) = self.stopp.handling { self.ko_kamera(d, t) }
            else if (tt.fakta[0] - 0.2..tt.fakta[1] + 0.2).contains(&t) { (self.djur_px(t, [470., 700.]), 1.9) }
            else if t < tt.k1 || t >= tt.k3 { ([960., 540.], 1.) }
        else if t < tt.k2 {
            // detalj på delen, går ut till helbild medan djuret kliver fram och bussen kryper (ett mellanting kapade nallen vid kanten)
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4));
            let del = self.djur_px(tt.k1, self.stopp.del);
            let z = 2.0 * (1.0_f64 / 2.0).powf(u);
            ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], z)
        } else {
            // närbild på nallen: huvudet i övre halvan med plats att sträcka på halsen, inget djur halvt vid kanten
            // sälen är bred: utsnittet slutar strax före nosen (Flow-nallen läggs på i egen storlek)
            if let Handling::Glider | Handling::Blaser | Handling::Dyker | Handling::Djungel(_) = self.stopp.handling { let v = self.djur_px(tt.k2, [self.stopp.nos_x, 700.])[0] - 30.; return ([v / 2., 560.], 1920. / v); }
            let (c, h) = self.nalle;
            // djuret får inte synas halvt i högerkanten (lejonet står närmare än giraffen): minsta zoom 1,85–2,6 där bilden,
            // flyttad åt vänster så långt det går, slutar före djurets nos och nallens huvud ändå får plats
            let vanster = self.djur_px(tt.k2, [self.stopp.nos_x, 700.])[0] - 30.;
            let mut val = ([c[0], c[1] - 0.45 * h], 2.6);
            for i in 0..=15 {
                let z = 1.85 + 0.05 * i as f64;
                let hx = 960. / z;
                let x = c[0].min(vanster - hx).max(hx);
                if x + hx <= vanster && c[0] + 0.6 * h <= x + hx - 20. { val = ([x, c[1] - h * (0.45 + 0.6 * (z - 1.85)).min(0.75)], z); break; }
            }
            val
        };
        let (c, z) = if let Handling::Tokyo(d) = self.stopp.handling { self.to_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::London(d) = self.stopp.handling { self.lo_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Polen(d) = self.stopp.handling { self.pl_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Sydpolen(d) = self.stopp.handling { self.sy_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Australien(d) = self.stopp.handling { self.au_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Oslo(d) = self.stopp.handling { self.os_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Rom(d) = self.stopp.handling { self.ro_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Kapstaden(d) = self.stopp.handling { self.ka_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Helsingfors(d) = self.stopp.handling { self.he_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Brasilia(d) = self.stopp.handling { self.br_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Washington(d) = self.stopp.handling { self.wa_kamera(d, t) } else { (c, z) };
        let (c, z) = if let Handling::Berlin(d) = self.stopp.handling { self.be_kamera(d, t) } else { (c, z) };
        let (hx, hy) = (960. / z, 540. / z);
        ([c[0].clamp(hx, 1920. - hx), c[1].clamp(hy, 1080. - hy)], z)
    }

    fn nalle(&self, t: f64) -> Ute {
        let tt = &self.t;
        let ryck = bump(t, 3.55, 0.45);
        let titta = fonster(t, 3.85, tt.k2 - 0.1, 0.6);
        let (upp, gasp) = match self.stopp.harmning {
            Harmning::StrackerHals => (fonster(t, tt.harm, tt.k3 - 0.2, 0.6), 0.),
            // gäspar en gång: munnen upp långsamt, håller, stängs (1,9 s)
            Harmning::Gaspar => (0., fonster(t, tt.harm, tt.harm + 1.9, 0.45)),
            Harmning::Klappar | Harmning::Fnissar | Harmning::Gungar | Harmning::Imma | Harmning::Nos => (0., 0.),
        };
        let (klapp, kbild) = if let Harmning::Klappar = self.stopp.harmning { (fonster(t, tt.harm, tt.k3 - 0.25, 0.3), klapp_bild(t - tt.harm)) } else { (0., 0.) };
        // nallen tittar ut (fåglarna på himlen togs bort, Sanna 22/12) och är tillbaka i vila 1 s före slutet, så att nästa stopp börjar likadant
        let fagel = fonster(t, tt.gas[1] + 0.3, tt.slut - 1.0, 1.0);
        let glad = fonster(t, tt.pop + 0.15, tt.pop + 1.6, 0.2).max(fonster(t, tt.nick - 0.1, tt.nick + 1.8, 0.15)).max(fonster(t, tt.m_harm + 0.3, tt.m_harm + 1.6, 0.15))
            .max(if let Harmning::Klappar = self.stopp.harmning { fonster(t, tt.harm + 0.2, tt.k3 - 0.2, 0.2) } else { 0. });
        // vattnet på rutan: rycker bakåt, stora ögon och runt O tills Malin sagt "Oj!", sedan glad och fnissar med små studsar
        let (plask, fniss) = if tt.plask.is_finite() { (fonster(t, tt.plask, tt.m_handl + 0.7, 0.14), fonster(t, tt.harm, tt.harm + 1.3, 0.2)) } else { (0., 0.) };
        let glad = if tt.plask.is_finite() { (glad * (1. - plask)).max(fonster(t, tt.m_handl + 0.9, tt.k3 + 2.2, 0.2)) } else { glad };
        let ryck = ryck + 1.7 * plask + 0.5 * bump(t, tt.plask, 0.5);
        // fnisset: mjuka studsar, 2,3 i sekunden (6 i sekunden såg ut som skakningar)
        Ute { forv: plask, hopp: 0.007 * (PI * 2.3 * (t - tt.harm)).sin().powi(2) * fniss, glad, blink: blink(t, &[1.6, 7.9, 13.4, 19.0, 24.2, 27.9]), vrid: 20. + 8. * titta + 6. * fagel, lut: -6. * ryck + 7. * titta,
            upp: upp + 0.25 * fagel, gasp, klapp, kbild, fran: if self.start.forst { 1. - mjuk(t / 1.0) } else { 0. }, fran_t: self.start.t0 + t, ..Default::default() }
    }

    /// vattnet: strålen från snabeln mot rutan (dropparna växer mot oss), plasket på glaset och dropparna som rinner. Bildens px,
    /// innanför rutans öppning; ligger på glasets utsida, alltså bakom nallen
    fn vatten<'a>(&self, t: f64) -> Svgr<'a> {
        let tt = &self.t;
        let u0 = t - tt.plask;
        if !u0.is_finite() || u0 < -FLYG { return Svgr::empty(); }
        let (bla, mork) = (VATTEN, VATTEN_KANT);
        let mut ut: Vec<Svgr<'a>> = vec![];
        // strålen: ca 60 droppar som lämnar spetsen under 0,75 s, flyger FLYG s i en båge och växer
        let fran = self.djur_px(tt.handl + SPRUT, SPETS);
        let mal = |i: f64| [330. + 1420. * sl(i + 0.3), 150. + 620. * sl(i * 1.7 + 4.)];
        for i in 0..90 { let i = i as f64;
            let u = (u0 + FLYG - 0.75 * i / 90.) / FLYG; if !(0. ..1.).contains(&u) { continue; }
            let m = mal(i); if m[0] > fran[0] - 60. && m[1] > fran[1] - 420. { continue; }   // inget sprut över elefantens ansikte
            let e = u * u * (1.6 - 0.6 * u);
            let (x, y) = (fran[0] + (m[0] - fran[0]) * e, fran[1] + (m[1] - fran[1]) * e - 150. * (PI * u).sin());
            ut.push(droppe(x, y, 9. + 26. * e, 1.2, 0.95));
        }
        // plasket: stora mjuka fläckar som slår ut på glaset, sjunker lite och tonas bort
        for i in 0..9 { let i = i as f64;
            let u = u0 - 0.08 * i; if !(0. ..1.3).contains(&u) { continue; }
            let (cx, cy) = (420. + 1300. * ((i * 0.382 + 0.55) % 1.), 230. + 430. * sl(i + 21.) + 70. * u * u);
            let r = (70. + 60. * sl(i + 9.)) * (1. - (-u * 14.).exp());
            // rund, lite ojämn kant (två vågor), inga spetsar
            let n = 12; let p: Vec<[f64; 2]> = (0..n * 2).map(|k| { let a = PI * k as f64 / n as f64; let q = 1. + 0.15 * (3. * a + 6. * sl(i + 3.)).sin() + 0.09 * (5. * a + 6. * sl(i + 5.)).sin(); [cx + r * q * a.cos(), cy + r * q * a.sin()] }).collect();
            let mitt = |a: [f64; 2], b: [f64; 2]| [(a[0] + b[0]) / 2., (a[1] + b[1]) / 2.];
            let m0 = mitt(p[2 * n - 1], p[0]); let mut d = format!("M{:.1} {:.1}", m0[0], m0[1]);
            for k in 0..2 * n { let q = mitt(p[k], p[(k + 1) % (2 * n)]); d += &format!(" Q{:.1} {:.1} {:.1} {:.1}", p[k][0], p[k][1], q[0], q[1]); }
            ut.push(fframes::svgr!(<path d={d} fill={bla} stroke={mork} stroke-width="5" opacity={0.8 * (1. - mjuk((u - 0.35) / 0.9))} />));
        }
        // dropparna på glaset: sitter stilla, rinner i små ryck med en smal rand efter sig, torkar när bussen kört en stund
        let torr = 1. - mjuk((t - tt.gas[1]) / 2.5);
        let ansikte = self.djur_px(tt.plask, [250., 700.]);   // inga droppar på elefantens öga och kind (de ser ut som tårar)
        for i in 0..38 { let i = i as f64;
            let u = u0 - 0.7 * sl(i + 50.); if u < 0. || torr <= 0. { continue; }
            let (x, y0) = (130. + 1660. * ((i * 0.618 + 0.2) % 1.), 130. + 560. * sl(i + 80.));
            let r = 14. + 17. * sl(i + 33.);
            if (x - ansikte[0]).abs() < 150. && y0 > ansikte[1] - 420. { continue; }
            let v = if i % 3. == 0. { 0. } else { 8. + 30. * sl(i + 61.) };   // var tredje sitter kvar
            let w = u * 0.5 + sl(i); let ryckigt = w.floor() + mjuk(((w - w.floor()) - 0.35) / 0.65) - sl(i).floor() - mjuk((sl(i) - 0.35) / 0.65);
            let y = (y0 + 2. * v * ryckigt).min(890.);
            let op = 0.9 * torr * (1. - mjuk((y - 820.) / 60.)); if op <= 0.01 { continue; }
            if y - y0 > r { ut.push(fframes::svgr!(<path d={format!("M{x:.1} {:.1} L{x:.1} {:.1}", (y0).max(y - 170.), y - 0.6 * r)} stroke={bla} stroke-width={0.55 * r} stroke-linecap="round" opacity={0.45 * op} />)); }
            ut.push(droppe(x, y, r * mjuk(u / 0.12), 1.0 + 0.35 * mjuk((y - y0) / 30.), op));
        }
        fframes::svgr!(<g>{ut}</g>)
    }
}

const VATTEN: &str = "#6CC4EA";
const VATTEN_KANT: &str = "#3A9BC9";
/// fast slump per droppe
fn sl(i: f64) -> f64 { let x = (i * 12.9898).sin() * 43758.5453; x - x.floor() }
/// en vattendroppe i krita (elefantens vatten, valens stråle): mitten, radien, hur avlång och opaciteten
pub fn droppe<'a>(x: f64, y: f64, r: f64, lang: f64, op: f64) -> Svgr<'a> {
    let h = r * lang;
    let d = format!("M{x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1} Z", y - h, x + 0.75 * r, y - 0.45 * h, x + 1.25 * r, y + r, y + r, x - 1.25 * r, y + r, x - 0.75 * r, y - 0.45 * h, y - h);
    fframes::svgr!(<g opacity={op}><path d={d} fill={VATTEN} stroke={VATTEN_KANT} stroke-width={(0.12 * r).max(2.)} stroke-linejoin="round" />
        <ellipse cx={x - 0.32 * r} cy={y + 0.1 * r} rx={0.16 * r} ry={0.28 * r} fill="#FFFFFF" opacity="0.9" /></g>)
}
/// mjuk övergång inåt: 1 vid kanten, 0 ca 30 px in (oskärpan 16 px), bara inom kärnan
fn tona_in<'a>() -> Svgr<'a> {
    fframes::svgr!(<filter id="tona-in" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="16" result="b" />
                    <feComponentTransfer in="b" result="t"><feFuncA type="linear" slope="-2.2" intercept="2.2" /></feComponentTransfer>
                    <feFlood flood-color="#FFFFFF" /><feComposite in2="t" operator="in" /><feComposite in2="SourceAlpha" operator="in" />
                </filter>)
}

/// platsmattan som i vägen in: 0,22, sänkt till 0,12 under Malin; filen fortsätter från `fran` s
fn matta(malin: &[(f64, (&str, f64))], fran: f64, slut: f64, inn: f32) -> Vec<AudioTrack<'static>> {
    let s = |t: f64| Second(t as f32);
    let mut grans = vec![(0., 0.22)];
    for &(t0, (_, l)) in malin { grans.push((t0 - 0.1, 0.12)); grans.push((t0 + l + 0.1, 0.22)); }
    let mut spar = vec![];
    for (i, &(a, v)) in grans.iter().enumerate() {
        let b = grans.get(i + 1).map(|g| g.0).unwrap_or(slut);
        if b <= a { continue; }
        let (a0, b0) = ((a - 0.15).max(0.), (b + 0.15).min(slut));
        spar.push(AudioTrack::new("savannmatta-1.m4a", s(a0)..s(b0)).offset((fran + a0) as f32).volume(v).fade_in(if a0 > 0. { 0.3 } else { inn }).fade_out(if b0 < slut { 0.3 } else { 0.6 }));
    }
    spar
}

/// nallens klapp: sittklippets klappbilder (KLAPP_BILD[0] till [1], en klapp per varv) i takt med vartannat hovslag (1,3/s)
const KLAPP_BILD: [f64; 2] = [10., 20.];
const KLAPP_TAKT: f64 = 1.3;
/// var i varvet tassarna möts (0–1)
const KLAPP_MOT: f64 = 0.5;
fn klapp_bild(u: f64) -> f64 { KLAPP_BILD[0] + (u * KLAPP_TAKT).rem_euclid(1.) * (KLAPP_BILD[1] - KLAPP_BILD[0]) }

/// bussens fart 0–1: kör, bromsar till stoppet, står (krypningen läggs på för sig), kör igen
fn fart(t: &Tider, u: f64) -> f64 {
    if u < t.broms[0] { 1. } else if u < t.broms[1] { 1. - mjuk((u - t.broms[0]) / (t.broms[1] - t.broms[0])) }
    else if u < t.gas[0] { t.rull_v * fonster(u, t.rull[0], t.rull[1], 0.8) } else { mjuk((u - t.gas[0]) / (t.gas[1] - t.gas[0])) }
}

impl Video for StoppFilm {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.t.slut as f32) }
    fn audio(&self) -> AudioMap<'_> {
        if let Handling::Berlin(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Tokyo(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::London(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Polen(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Sydpolen(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Australien(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Oslo(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Rom(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Kapstaden(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Helsingfors(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Brasilia(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Washington(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        if let Handling::Glider | Handling::Blaser | Handling::Dyker | Handling::NosMotNos | Handling::Djungel(_) | Handling::Floden(_) | Handling::Havet(_) | Handling::Hagen(_) | Handling::Madagaskar(_) | Handling::Paris(_) | Handling::Stockholm(_) | Handling::Kopenhamn(_) = self.stopp.handling { return AudioMap::from(vec![]); }
        let tt = &self.t;
        let s = |t: f64| Second(t as f32);
        let r = &self.stopp.repliker;
        let mut malin = vec![(tt.vem, r[0]), (tt.namn, r[1]), (tt.m_handl, r[2]), (tt.m_harm, r[3]), (tt.hejda, r[4]), (tt.aker, r[5])];
        if let Some(f) = self.stopp.forst { malin.insert(0, (1.9, f)); }
        let slut = tt.slut;
        let spar = matta(&malin, self.start.matta, slut, 0.01);
        let [djur, gomme, handl, fniss, glad] = self.stopp.ljud;
        let st = &self.start;
        // nallens härmning: fnisset efter att halsen sträckts, gäspningen när munnen öppnas
        let harm_t = match self.stopp.harmning { Harmning::StrackerHals => tt.harm + 0.65, Harmning::Gaspar | Harmning::Klappar | Harmning::Fnissar | Harmning::Gungar | Harmning::Imma | Harmning::Nos => tt.harm + 0.05 + if let Harmning::Fnissar = self.stopp.harmning { 0. } else { 0.1 } };
        let b = (tt.broms[1] - tt.broms[0]) as f32;
        let g = (tt.gas[1] - tt.gas[0]) as f32;
        let mut ut = vec![
            // brummet och skramlet fortsätter från vägen in (samma ställe i filerna), dippar när bussen står
            AudioTrack::new("buss-brum.m4a", s(0.)..s(tt.broms[1])).offset(st.brum as f32).volume(0.4).fade_out(b),
            AudioTrack::new("buss-brum.m4a", s(tt.broms[0])..s(tt.gas[1])).offset((st.brum + tt.broms[0]) as f32).volume(0.15).fade_in(b).fade_out(g),
            AudioTrack::new("buss-brum.m4a", s(tt.gas[0])..s(slut)).offset(4.).volume(0.4).fade_in(g).fade_out(0.6),
            AudioTrack::new("buss-skrammel.m4a", s(0.)..s(tt.broms[1])).offset(st.skrammel as f32).volume(0.5).fade_out(b),
            AudioTrack::new("buss-skrammel.m4a", s(tt.gas[0])..s(slut)).offset(10.).volume(0.5).fade_in(g).fade_out(0.6),
            // mjuk leksaksbroms (Sanna 21/12 vid 0:27: "better bus sound"; den inspelade tryckluftsbromsen skar): leksaksbuss/broms-2, slutar när bussen står still
            AudioTrack::new("leksak-broms.m4a", s(tt.broms[1] - 2.1)..Eof),
            AudioTrack::new(gomme.0, s(tt.kliv[0])..Eof).volume(gomme.1 as f32),
            AudioTrack::new("pop-2.m4a", s(tt.pop)..Eof).volume(0.7),
            AudioTrack::new("glimt-1.m4a", s(tt.pop + 0.05)..Eof).volume(0.45),
            AudioTrack::new(djur.0, s(tt.pop + 0.1)..Eof).volume(djur.1 as f32),
            match self.stopp.handling {
                Handling::Springer { .. } => AudioTrack::new(handl.0, s(tt.rull[0] + 0.1)..s(tt.rull[1] + 1.0)).volume(handl.1 as f32).fade_in(0.4).fade_out(0.6),
                Handling::Sprutar => AudioTrack::new(handl.0, s(tt.handl + 0.65)..Eof).volume(handl.1 as f32),
                _ => AudioTrack::new(handl.0, s(tt.handl + 0.4)..Eof).volume(handl.1 as f32),
            },

            AudioTrack::new(glad.0, s(tt.hejda + r[4].1 + 0.05)..Eof).volume(glad.1 as f32),
            AudioTrack::new("leksakstut-2.m4a", s(tt.tut)..Eof).volume(0.5),
            AudioTrack::new("fagel-pip-1.m4a", s(tt.gas[1] + 2.4)..Eof).volume(0.22),
        ];
        // nallens härmning: ett ljud, eller en klapp per klappvarv (när tassarna möts, KLAPP_MOT av varvet)
        if let Harmning::Klappar = self.stopp.harmning {
            let mut k = 0.;
            while tt.harm + (k + KLAPP_MOT) / KLAPP_TAKT < tt.k3 - 0.4 {
                let t0 = tt.harm + (k + KLAPP_MOT) / KLAPP_TAKT;
                if t0 > tt.harm + 0.3 { ut.push(AudioTrack::new(fniss.0, s(t0)..Eof).volume(fniss.1 as f32)); }
                k += 1.;
            }
        } else { ut.push(AudioTrack::new(fniss.0, s(harm_t)..Eof).volume(fniss.1 as f32)); }
        // travet hörs så länge zebran travar, och zebran gnäggar lite när den skakar på huvudet
        if let Handling::Springer { .. } = self.stopp.handling {
            ut.push(AudioTrack::new("gnagg-gullig-8.m4a", s(tt.nick + 0.1)..Eof).volume(0.26));
        }
        // elefanten: trumpetar två gånger innan den syns, vattnet, plasket på rutan, nallens "oj", och ett kort trut till hej då
        if let Handling::Sprutar = self.stopp.handling {
            for (t0, fil, v) in [(0.6, "elefant-trut-1.m4a", 0.22), (3.1, "elefant-trut-1.m4a", 0.32), (tt.plask + 0.15, "nalle-oj-1.m4a", 0.2), (tt.plask - 0.05, "plask-stor-4.m4a", 0.4), (tt.nick + 0.05, "elefant-trut-2.m4a", 0.3)] {
                ut.push(AudioTrack::new(fil, s(t0)..Eof).volume(v));
            }
            ut.push(AudioTrack::new("slang-spruta-2.m4a", s(tt.plask - FLYG)..s(tt.plask + 0.6)).volume(0.4).fade_in(0.08).fade_out(0.35));
        }
        // lägger sig: gräset prasslar lite
        if let Avsked::LaggerSig = self.stopp.avsked { ut.push(AudioTrack::new(gomme.0, s(tt.nick + 0.4)..Eof).volume((0.7 * gomme.1) as f32)); }
        for (t0, (fil, _)) in malin { ut.push(AudioTrack::new(fil, s(t0)..Eof)); }
        AudioMap::from([spar, ut].concat())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        self.rita(frame.seconds() as f64, &[], &[], ctx)
    }
}
impl StoppFilm {
    pub fn slut(&self) -> f64 { self.t.slut }
    /// provets klocka och bussens sträcka vid t
    pub fn klocka(&self, t: f64) -> [f64; 2] { [self.start.t0 + t, self.s(t)] }
    /// var i lagret inga lösa saker får stå
    pub fn fri(&self) -> (f64, f64) { if let Handling::Blaser = self.stopp.handling { self.hav_fri() } else { (self.lag_x, 1150.) } }
    /// stoppets landskap vid t på dess egen klocka och sträckan s (även före och efter stoppet, för grannarna och fikan)
    pub fn landskapet<'a>(&self, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.landskap(t, s, ctx) }
    /// bilden vid t. fore, efter: grannstoppen och deras egen klocka just nu, så att landskapet är detsamma på båda sidor om en skarv
    fn rita<'a>(&'a self, t: f64, fore: &[(&StoppFilm, f64)], efter: &[(&StoppFilm, f64)], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let s = self.s(t);
        let tt = &self.t;
        let fri: Vec<(f64, f64)> = std::iter::once(self.fri()).chain(self.grannar.iter().map(|g| (g.1, 1150.))).chain(fore.iter().chain(efter).map(|g| g.0.fri())).collect();
        let zoom = self.kamera(t);
        let runt = |g: &[(&StoppFilm, f64)]| g.iter().map(|(f, u)| f.landskap(*u, s, ctx)).collect::<Vec<_>>();
        // strutsen springer förbi nästa stopps papyrus och stenar, och är närmare oss än de: de ritas bakom den
        let landskap = if let Handling::Floden(floden::Djur::Struts) = self.stopp.handling { fframes::svgr!(<g>{runt(fore)}{runt(efter)}{self.landskap(t, s, ctx)}</g>) } else { fframes::svgr!(<g>{runt(fore)}{self.landskap(t, s, ctx)}{runt(efter)}</g>) };
        // krit-gnistor runt djuret när det poppar (kameran är i helbild då)
        let over = fframes::svgr!(<g>{self.vatten(t)}{match self.stopp.handling { Handling::Blaser => self.val_imma(t), Handling::NosMotNos => self.bjorn_imma(t), Handling::Floden(floden::Djur::Flodhast) => self.fl_bubbla(t), _ => Svgr::empty() }}</g>);
        let fart = fart(tt, t);
        let bild = self.prov.fonsterbild(self.start.t0 + t, s, fart, &fri, landskap, self.nalle(t), over, zoom, ctx);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.prov.defs_z(self.start.t0 + t, zoom.1)}
            <defs>{tona_in()}</defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {bild}
        </svg>)
    }
}
