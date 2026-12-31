//! Fikapausen i 104 (avsnitt/104-bussen-till-savannen/rost-3-fika.txt): bussen stannar, en rullgardin rullas ner i fönstret bakom nallen, och kritan
//! ritar formlekens tre saker på den. Teckningarna, fyllningen, tiderna och rörelserna är formlekens (../../stopp/src/formlek.rs), flyttade till höger
//! om nallen. Bara plattan: nallen ur Flow läggs på med ../lagg-pa.py fika, och ljudet ur ../ljud/ljudlista.md.
//! TIDER=mapp skriver kamera-fika.txt och fika-tider.txt dit. PLATS=isen är 106 (isen.rs): kamera-fika-is.txt och fika-is-tider.txt.
//! PLATS=australien är 138 (australien.rs), med programmet kresa-fika-d: landskapet byts bakom rullgardinen, från skogen till den röda jorden.
//! PLATS=djungeln är 107 (djungeln.rs): kamera-fika-djungeln.txt och fika-djungeln-tider.txt, renderas med EN_KONTEXT=1. PLATS=floden är 110 (floden.rs), på samma sätt.
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
mod isen;
mod djungeln;
mod floden;
mod havet;
mod hagen;
mod madagaskar;
mod paris;
mod stockholm;
mod tokyo;
mod london;
mod polen;
mod australien;
mod sydpolen;
mod oslo;
mod rom;
mod kapstaden;
mod helsingfors;
mod brasilia;
mod washington;
mod kopenhamn;
mod berlin;
mod farg;
use fframes::{cli, Duration, EncoderOptions, FFramesContext, Frame, RenderOptions, Svgr, Video};
use fframes_skia_renderer::{metal::SkiaMetalCtx, SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig};
use kresa_savann::{Prov, Ute};
use kresa_stopp::{Bilder, HEIGHT, WIDTH};
use kresa_stopp::gulkrita;
use kritan::kritan_ritar::{self as kr, Kritan, Ruta, Tider};
use std::{f64::consts::{PI, TAU}, process::ExitCode};

fn mjuk(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (PI * x).sin() } else { 0. } }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }

#[derive(Clone, Copy, PartialEq)]
enum Liv { Angar, Bastu, Rullad, Fisk, Ros, Telefon, Hjarta, Troja, Skidor, Rinner, Bo, Knapr, Blommar, Solar, Sirap, Skolbuss, Raket, Sylt, Glittrar, Sparvar, Varm, Gungar, Dricker, Dalar, Vaxer, Vilar, Regnar, Lyfter, Sitter, Lera, Vass, Motorbat, Snacka, Sjogras, Fiskar, Maskros, Appeltrad, Traktor, Vanilj, Seglar, Choklad, Anga, Flodbat, Basker, Vickar, Flaktar, Under, Smulor, Krage, Vingar, Bulle, Dalahast, Tag, Ostbrod, Mango, Boll, Simmar, Skoter, Pierogi, Papper, Storkbo, Polhus, Isbat, Polkula, Kaka, Blomma, Hal }
pub struct Sak { bild: &'static str, kontur: &'static str, wh: [f64; 2], s: f64, mitt: [f64; 2], botten: &'static str, platta: &'static str, plr: [f64; 2], linje: &'static str,
    rit: f64, vanta: [f64; 2], liv: Liv, fraga: f64, namn: f64, fakta: f64 }
/// formlekens saker, till höger om nallen (huvudet slutar vid x ca 560). fraga, namn, fakta: replikernas längd
/// solen har halva vita kanten (Sanna 22/12: "reduce white outline of sun"): ../../stopp/media/form-sol-tunn.png
const SAKER: [Sak; 3] = [
    Sak { bild: "form-sol-tunn.png", kontur: include_str!("../../../../../assets/rekvisita/sol-gul/cut/sol-gul-kontur.json"), wh: [866., 869.], s: 0.84, mitt: [1220., 495.],
        botten: "#F28D3C", platta: "#F7A654", plr: [430., 430.], linje: "hsl(24 85% 27%)", rit: 4.0, vanta: [410., 160.], liv: Liv::Varm, fraga: 1.76, namn: 1.03, fakta: 2.27 },
    Sak { bild: "form-trad.png", kontur: include_str!("../data/form-trad-kontur.json"), wh: [1844., 1396.], s: 0.53, mitt: [1215., 500.],
        botten: "#BFE07E", platta: "#D3EC9E", plr: [580., 430.], linje: "hsl(95 50% 20%)", rit: 4.0, vanta: [380., 200.], liv: Liv::Gungar, fraga: 0.97, namn: 1.03, fakta: 1.86 },
    Sak { bild: "form-vatten.png", kontur: include_str!("../../../../../assets/rekvisita/vattenhal/cut/vattenhal-kontur.json"), wh: [1771., 921.], s: 0.57, mitt: [1205., 520.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [600., 430.], linje: "hsl(205 75% 24%)", rit: 4.0, vanta: [425., -255.], liv: Liv::Dricker, fraga: 1.19, namn: 0.89, fakta: 1.43 },
];
/// fågelns fötter, skalan och näbben när vattnet: som i formleken i förhållande till vattnet
const FS: f64 = 0.57 / 0.66;
const FAGEL: [f64; 2] = [1205. + 490. * FS, 520. + 120. * FS];
const FAGEL_S: f64 = 0.42 * FS;
const NABB: [f64; 2] = [1205. + 348. * FS, 520. - 12. * FS];

// landskapet: zebrastoppets slut = elefantens början (S0, T0 på provets klocka), och grannarnas saker: fil, bredd/höjd, x i lagret, höjd
include!("lager.rs");
const PX_PER: f64 = 300.;
const MARK: f64 = 790.;
/// bussen: bromsar, och kör i väg igen efter tutet
const BROMS: [f64; 2] = [0.4, 2.4];

struct Tid { t0: f64, inn: f64, rit: [f64; 2], fraga: f64, fyll: [f64; 2], pop: f64, namn: f64, liv: f64, fakta: f64, slut: f64 }
/// grannar (106): valens och isbjörnens stopp, så att landskapet fortsätter genom pausen
/// is: grannar och tidig mjölk (106 och 107); groda: 107, den lilla grodan som hoppar upp på bladet
/// byte: 138, landskapet efter rullgardinen (den röda jorden). Bakom gardinen byts bakgrunden, och bara grannen efter pausen ritas
struct Fika { saker: &'static [Sak; 3], is: bool, byte: Option<Prov>, groda: Option<kresa_stopp::StoppFilm>, grannar: Option<[kresa_stopp::StoppFilm; 2]>, tid: Vec<Tid>, kritan: Kritan<'static>, prov: Prov, paus: f64, vill: f64, brum: f64, kul: f64, ner: [f64; 2], klunk: f64, dricker: f64, tack: f64, upp: [f64; 2], aker: f64, tut: f64, slut: f64, vag: Vec<f64> }

impl Fika {
    fn new(plats: &str) -> Self {
        let djungel = plats == "djungeln"; let flod = plats == "floden"; let hav = plats == "havet"; let hag = plats == "hagen"; let mada = plats == "madagaskar"; let paris = plats == "paris"; let tokyo = plats == "tokyo"; let lon = plats == "london"; let pol = plats == "polen"; let au = plats == "australien"; let syd = plats == "sydpolen"; let oslo = plats == "oslo"; let rom = plats == "rom"; let kap = plats == "kapstaden"; let helf = plats == "helsingfors"; let kph = plats == "kopenhamn"; let sth = plats == "stockholm"; let be = plats == "berlin"; let wash = plats == "washington"; let bra = plats == "brasilia"; let is = au || helf || lon || pol || syd || oslo || rom || kap || bra || wash || be || sth || tokyo || kph || paris || plats == "isen" || djungel || flod || hav || hag || mada;
        let saker: &'static [Sak; 3] = if au { &australien::SAKER } else if helf { &helsingfors::SAKER } else if lon { &london::SAKER } else if pol { &polen::SAKER } else if syd { &sydpolen::SAKER } else if oslo { &oslo::SAKER } else if rom { &rom::SAKER } else if kap { &kapstaden::SAKER } else if bra { &brasilia::SAKER } else if wash { &washington::SAKER } else if be { &berlin::SAKER } else if sth { &stockholm::SAKER } else if tokyo { &tokyo::SAKER } else if kph { &kopenhamn::SAKER } else if paris { &paris::SAKER } else if mada { &madagaskar::SAKER } else if hag { &hagen::SAKER } else if hav { &havet::SAKER } else if flod { &floden::SAKER } else if djungel { &djungeln::SAKER } else if is { &isen::SAKER } else { &SAKER };
        let l = if au { australien::LANGD } else if helf { helsingfors::LANGD } else if lon { london::LANGD } else if pol { polen::LANGD } else if syd { sydpolen::LANGD } else if oslo { oslo::LANGD } else if rom { rom::LANGD } else if kap { kapstaden::LANGD } else if bra { brasilia::LANGD } else if wash { washington::LANGD } else if be { berlin::LANGD } else if sth { stockholm::LANGD } else if tokyo { tokyo::LANGD } else if kph { kopenhamn::LANGD } else if paris { paris::LANGD } else if mada { madagaskar::LANGD } else if hag { hagen::LANGD } else if hav { havet::LANGD } else if flod { floden::LANGD } else if djungel { djungeln::LANGD } else { [1.95, 2.75, 0.83] };   // paus, vill, nu åker vi
        let paus = 2.9; let vill = paus + l[0] + 0.35; let brum = vill + l[1] + 0.15; let kul = brum + 1.83 + 0.2;
        // 106: mjölken kommer direkt efter fikafrågan (Sanna 23/12: "nalle should take a zip earlier"), muggen är nere igen innan rullgardinen går ner
        let (mut klunk, mut dricker, mut tack) = (kul + 3.1, kul + 3.7, 0.);
        // 119: Malin säger inget om mjölken längre (ingen mjölkkommentar, 30/12), så rullgardinen går ner när nallen har druckit
        // 132 och 137: Malin säger inget om mjölken (Sanna 30/12)
        let ner = if syd { [klunk + 3.3, klunk + 4.8] } else if helf || kap { [klunk + 3.6, klunk + 5.1] } else if is { [klunk + 5.1, klunk + 6.6] } else { [kul + 1.45 + 0.2, kul + 1.45 + 1.7] };
        let (mut t0, mut tid, mut kritan) = (ner[1] - 0.35, vec![], Kritan::new());
        for (i, k) in saker.iter().enumerate() {
            let inn = t0 + if i == 0 { 0.55 } else { 0.15 };
            let rit = [inn + 0.5, inn + 0.5 + k.rit];
            let fraga = rit[1] + 0.4;
            let f0 = fraga + k.fraga + 3.0;
            let fyll = [f0, f0 + 0.8];
            let pop = fyll[1] + 0.4;
            let namn = pop + 0.25;
            let liv = namn + k.namn + 0.3;
            let fakta = liv + match k.liv { Liv::Angar => 0.7, Liv::Bastu => 0.8, Liv::Rullad => 0.9, Liv::Fisk => 0.8, Liv::Ros => 0.8, Liv::Telefon => london::FRAMME, Liv::Kaka => australien::TIPPAR, Liv::Blomma => 0.7, Liv::Hal => australien::FRAMME, Liv::Pierogi => 0.8, Liv::Papper => polen::LIGGER, Liv::Storkbo => polen::FRAMME, Liv::Polhus => 0.7, Liv::Isbat => sydpolen::KNAK - 0.45, Liv::Polkula => 0.6, Liv::Hjarta => 0.8, Liv::Troja => oslo::STRACKT, Liv::Skidor => oslo::FRAMME, Liv::Rinner => rom::LANDAT + 0.2, Liv::Bo => rom::FRAMME + 0.3, Liv::Knapr => 1.0, Liv::Blommar => 0.7, Liv::Solar => kapstaden::FRAMME, Liv::Skolbuss => washington::INNE, Liv::Raket => washington::TANDS, Liv::Glittrar => berlin::SOLEN, Liv::Sparvar => berlin::INNE, Liv::Dricker => 2.3, Liv::Vilar => isen::VILAR + 0.2, Liv::Sitter => djungeln::SITTER + 0.35, Liv::Lyfter => 1.0, Liv::Vass => 0.8, Liv::Motorbat => floden::KOR, Liv::Fiskar => havet::FRAMME, Liv::Maskros => 0.9, Liv::Traktor => 0.8, Liv::Vanilj => 0.8, Liv::Seglar => 0.9, Liv::Choklad => 0.5, Liv::Flodbat => paris::FRAMME, Liv::Basker => paris::MJUK, Liv::Tag => stockholm::FRAMME, Liv::Flaktar => 0.4, Liv::Under => tokyo::FRAMME, Liv::Smulor => 1.4, Liv::Krage => kopenhamn::UPPE, Liv::Vingar => kopenhamn::SNURRAR, Liv::Simmar => brasilia::FRAMME, _ => 0.6 };
            let mut slut = fakta + k.fakta + 0.9;
            let ut = [f0, f0 + 0.8];                                    // kritan är borta när saken är ifylld
            if i == 0 { slut += if au /* 138 */ || helf /* 137 */ || lon /* 134 */ || pol /* 141 */ || syd /* 119 */ || oslo /* 136 */ || rom || kap /* 132 */ || wash || tokyo || hav || mada || paris || kph || sth || be || bra { 1.7 } else { 0.6 }; }                                   // nallen njuter av värmen en stund till
            if i == 2 && is { tack = fakta + k.fakta + 1.6; slut = 1e9; }
            else if i == 2 {                                                 // nallen dricker efter djuren; klunk = muggen vid munnen, dricker = Malins 26b
                klunk = fakta + k.fakta + 1.4; dricker = klunk + 0.6; tack = dricker + 2.67 + 0.9; slut = 1e9;
            }
            let (s, [w, h], m) = (k.s, k.wh, k.mitt);
            let a = [s, 0., 0., s, m[0] - s * w / 2., m[1] - s * h / 2.];
            kritan.teckning(&format!("form{i}"), k.bild, &kr::kontur(k.kontur), Ruta { ox: 0., oy: 0., w, h, W: w, H: h }, move |_| a,
                Tider { inn: [inn, inn + 0.4], rit, vanta: [rit[1] + 0.1, rit[1] + 0.9], ut }, fyll, k.vanta, k.linje); kritan.rit[i].hornradie(k.kontur);
            tid.push(Tid { t0, inn, rit, fraga, fyll, pop, namn, liv, fakta, slut });
            t0 = slut;
        }
        let upp = [tack + 1.4, tack + 2.7];
        let aker = upp[1] + 0.4; let tut = aker + l[2] + 0.15; let slut = ((tut + 2.1) * 30.).round() / 30.;
        let grannar = is.then(|| { let [_, _, val, bjorn] = if au { kresa_stopp::australien_vag::stoppen() } else if helf { kresa_stopp::helsingfors_vag::stoppen() } else if lon { kresa_stopp::london_vag::stoppen() } else if pol { kresa_stopp::polen_vag::stoppen() } else if syd { kresa_stopp::sydpolen_vag::stoppen() } else if oslo { kresa_stopp::oslo_vag::stoppen() } else if rom { kresa_stopp::rom_vag::stoppen() } else if kap { kresa_stopp::kapstaden_vag::stoppen() } else if bra { kresa_stopp::brasilia_vag::stoppen() } else if wash { kresa_stopp::washington_vag::stoppen() } else if be { kresa_stopp::berlin_vag::stoppen() } else if sth { kresa_stopp::stockholm_vag::stoppen() } else if tokyo { kresa_stopp::tokyo_vag::stoppen() } else if kph { kresa_stopp::kopenhamn_vag::stoppen() } else if paris { kresa_stopp::paris_vag::stoppen() } else if mada { kresa_stopp::mada::stoppen() } else if hag { kresa_stopp::hage::stoppen() } else if hav { kresa_stopp::hav::stoppen() } else if flod { kresa_stopp::flod::stoppen() } else if djungel { kresa_stopp::djungel::stoppen() } else { kresa_stopp::isen::stoppen() }; [val, bjorn] });
        let groda = if au { Some(australien::nabbdjuret()) } else if bra { Some(brasilia::kapybaran()) } else if lon { Some(london::pelikanen()) } else if pol { Some(polen::storken()) } else if syd { None } else if oslo { None } else if rom { Some(rom::svalan()) } else if kap { None } else if wash { None } else if tokyo { Some(tokyo::karpen()) } else if hag { None } else if flod { None } else { djungel.then(djungeln::grodan) };
        let mut f = Fika { saker, is, byte: None, groda, grannar, tid, kritan, prov: Prov::new(), paus, vill, brum, kul, ner, klunk, dricker, tack, upp, aker, tut, slut, vag: vec![0.] };
        f.prov.djur = false;
        if au { use kresa_stopp::australien::{landet, Djur}; (f.prov.land, f.prov.bg_fas) = landet(Djur::Nabbdjur); let mut p = Prov::new(); p.djur = false; (p.land, p.bg_fas) = landet(Djur::Kanguru); f.byte = Some(p); }
        if is && !au { if helf { f.prov.bg_fas = kresa_stopp::helsingfors::BG_FAS; } if lon { f.prov.bg_fas = kresa_stopp::london::BG_FAS; } if pol { f.prov.bg_fas = kresa_stopp::polen::BG_FAS; } if syd { f.prov.bg_fas = kresa_stopp::sydpolen::BG_FAS; } if oslo { f.prov.bg_fas = kresa_stopp::oslo::BG_FAS; } if rom { f.prov.bg_fas = kresa_stopp::rom::BG_FAS; } if kap { f.prov.bg_fas = kresa_stopp::kapstaden::BG_FAS; } if bra { f.prov.bg_fas = kresa_stopp::brasilia::BG_FAS; } if wash { f.prov.bg_fas = kresa_stopp::washington::BG_FAS; } if be { f.prov.bg_fas = kresa_stopp::berlin::BG_FAS; } if sth { f.prov.bg_fas = kresa_stopp::stockholm::BG_FAS; } if tokyo { f.prov.bg_fas = kresa_stopp::tokyo::BG_FAS; } if kph { f.prov.bg_fas = kresa_stopp::kopenhamn::BG_FAS; } if paris { f.prov.bg_fas = kresa_stopp::paris::BG_FAS; } if mada { f.prov.bg_fas = kresa_stopp::madagaskar::BG_FAS; } if hag { f.prov.bg_fas = kresa_stopp::hagen::BG_FAS; } if flod { f.prov.bg_fas = kresa_stopp::floden::BG_FAS; } if hav { f.prov.bg_fas = kresa_stopp::havet::BG_FAS; } f.prov.land = if helf { kresa_stopp::helsingfors::HELSINGFORS } else if lon { kresa_stopp::london::LONDON } else if pol { kresa_stopp::polen::POLEN } else if syd { kresa_stopp::sydpolen::SYDPOLEN } else if oslo { kresa_stopp::oslo::OSLO } else if rom { kresa_stopp::rom::ROM } else if kap { kresa_stopp::kapstaden::KAPSTADEN } else if bra { kresa_stopp::brasilia::BRASILIA } else if wash { kresa_stopp::washington::WASHINGTON } else if be { kresa_stopp::berlin::BERLIN } else if sth { kresa_stopp::stockholm::STOCKHOLM } else if tokyo { kresa_stopp::tokyo::TOKYO } else if kph { kresa_stopp::kopenhamn::KOPENHAMN } else if paris { kresa_stopp::paris::PARIS } else if mada { kresa_stopp::madagaskar::MADAGASKAR } else if hag { kresa_stopp::hagen::HAGEN } else if hav { kresa_stopp::havet::HAVET } else if flod { kresa_stopp::floden::FLODEN } else if djungel { kresa_stopp::djungeln::DJUNGELN } else { kresa_stopp::salen::ISEN }; }
        for i in 1..(slut * 120.) as usize + 2 { let v = f.vag[i - 1] + PX_PER * f.fart(i as f64 / 120.) / 120.; f.vag.push(v); }
        if is { let (k, n) = (if au { kresa_stopp::australien_vag::FIKA } else if helf { kresa_stopp::helsingfors_vag::FIKA } else if lon { kresa_stopp::london_vag::FIKA } else if pol { kresa_stopp::polen_vag::FIKA } else if syd { kresa_stopp::sydpolen_vag::FIKA } else if oslo { kresa_stopp::oslo_vag::FIKA } else if rom { kresa_stopp::rom_vag::FIKA } else if kap { kresa_stopp::kapstaden_vag::FIKA } else if bra { kresa_stopp::brasilia_vag::FIKA } else if wash { kresa_stopp::washington_vag::FIKA } else if be { kresa_stopp::berlin_vag::FIKA } else if sth { kresa_stopp::stockholm_vag::FIKA } else if tokyo { kresa_stopp::tokyo_vag::FIKA } else if kph { kresa_stopp::kopenhamn_vag::FIKA } else if paris { kresa_stopp::paris_vag::FIKA } else if mada { kresa_stopp::mada::FIKA } else if hag { kresa_stopp::hage::FIKA } else if hav { kresa_stopp::hav::FIKA } else if flod { kresa_stopp::flod::FIKA } else if djungel { kresa_stopp::djungel::FIKA } else { kresa_stopp::isen::FIKA }, [f.slut, *f.vag.last().unwrap()]); assert!((k[0] - n[0]).abs() < 0.002 && (k[1] - n[1]).abs() < 1., "FIKA i ../../stopp/src/{plats}.rs (107: djungel.rs) ska vara {n:?}"); }
        f
    }
    fn fart(&self, t: f64) -> f64 { if t < BROMS[1] { 1. - mjuk((t - BROMS[0]) / (BROMS[1] - BROMS[0])) } else { mjuk((t - self.tut - 0.1) / 1.5) } }
    /// efter rullgardinen räknas sträckan bakifrån, så att sista rutan är elefantstoppets första
    fn s(&self, t: f64) -> f64 { let v = |t: f64| self.vag[((t * 120.).round() as usize).min(self.vag.len() - 1)]; if let Some([val, _]) = &self.grannar { return val.klocka(val.slut())[1] + v(t); } S0 + v(t) - if t > self.ner[1] { v(self.slut) } else { 0. } }
    fn klocka(&self, t: f64) -> f64 { if let Some([val, _]) = &self.grannar { return val.klocka(val.slut())[0] + t; } T0 + t - if t > self.ner[1] { self.slut } else { 0. } }
    /// rullgardinen: 0 uppe, 1 nere
    fn gardin(&self, t: f64) -> f64 { mjuk((t - self.ner[0]) / (self.ner[1] - self.ner[0])) - mjuk((t - self.upp[0]) / (self.upp[1] - self.upp[0])) }

    /// saken när den är ifylld: poppar, andas lite, och rör sig när Malin berättar om den
    fn sak<'a>(&self, i: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (k, d) = (&self.saker[i], &self.tid[i]);
        if t < d.fyll[1] { return Svgr::empty(); }
        let u = t - d.liv;
        let pa = mjuk(u / 0.5);
        let mut s = k.s * (1. + 0.07 * bump(t, d.pop, 0.45));
        let (mut skev, mut vrid, mut dy) = (0., 0., 0.);
        match k.liv {
            Liv::Varm => s *= 1. + 0.035 * pa * (0.5 - 0.5 * (TAU * u / 1.5).cos()),   // solen strålar: växer lugnt
            Liv::Gungar => skev = 1.6 * pa * (TAU * u / 2.2).sin(),                    // kronan gungar, stammen står still
            Liv::Dalar => vrid = 5. * pa * (TAU * u / 4.4).sin(),                     // flingan vajar lugnt
            Liv::Vaxer => s *= 1. + 0.12 * mjuk((u - 0.3) / 1.6),                      // isberget växer uppåt från foten
            Liv::Vilar => dy = isen::gupp(t, d.liv),
            Liv::Lyfter => dy = djungeln::lyft(u),
            Liv::Sitter => { skev = djungeln::vaj(u); dy = djungeln::dopp(u); }
            Liv::Lera => skev = floden::dallr(u),
            Liv::Vass => skev = floden::vaj(u),
            Liv::Motorbat => { let (v, y) = floden::bat_gung(u); vrid = v; dy = y; }
            Liv::Sjogras => skev = havet::vaj(u),
            Liv::Maskros | Liv::Traktor => if u >= 0. { return Svgr::empty(); },   // därefter ritar hagen::fron och hagen::traktor
            Liv::Flodbat => if u > 0. { return Svgr::empty(); },                        // därefter ritar paris::flodbat båten, bron och vattnet
            Liv::Basker => if u >= 0. { return Svgr::empty(); },                       // paris::basker
            Liv::Vickar => vrid = tokyo::vick(u),
            Liv::Flaktar => vrid = tokyo::flaktar(u),
            Liv::Under => {}
            Liv::Angar | Liv::Bastu | Liv::Rullad => {}   // helsingfors::anga, bastu och rullad ritar ovanpå
            Liv::Kaka => if u >= australien::GULT { return Svgr::empty(); },   // därefter ritar australien::kakan fatet och kakan för sig
            Liv::Blomma => skev = australien::vajar(u),
            Liv::Hal => {}   // australien::i_halet ritar ovanpå
            Liv::Fisk | Liv::Pierogi | Liv::Papper | Liv::Storkbo | Liv::Polhus | Liv::Polkula => {}   // london::anga, polen::anga, bitar och reser_sig, sydpolen::snon och blanker ritar under och ovanpå
            Liv::Isbat => { let (v, y) = sydpolen::stavar(u); vrid = v; dy = y; }   // stäven kliver upp på isen
            Liv::Ros | Liv::Telefon => if u >= 0. { return Svgr::empty(); },   // därefter ritar london::slar_ut och i_kiosken sakens egna lager
            Liv::Hjarta => if u >= 0. { return Svgr::empty(); },   // därefter ritar oslo::hjarta våfflan i två bitar
            Liv::Troja | Liv::Skidor => if u >= 0. { return Svgr::empty(); },   // därefter ritar oslo::troja och oslo::skidor
            Liv::Rinner => vrid = rom::vickar(u),
            Liv::Bo => {}   // rom::landar
            Liv::Knapr => {}   // kapstaden::knapr ritar sirapen ovanpå
            Liv::Blommar => s *= kapstaden::oppnar(u),
            Liv::Solar => {}
            Liv::Sirap => {}
            Liv::Skolbuss => dy = washington::skump(u),
            Liv::Raket => dy = washington::lyfter(u),
            Liv::Dalahast => { let (v, upp) = stockholm::vagga(u); vrid = v; dy = -upp; }
            Liv::Bulle => {}
            Liv::Tag => if u > 0. { return Svgr::empty(); },                            // stockholm::tag ritar det när det rullar
            Liv::Krage => skev = kopenhamn::vaj(u),
            Liv::Sylt | Liv::Glittrar | Liv::Sparvar => {}
            Liv::Mango => vrid = brasilia::gunga(u),
            Liv::Skoter => dy = rom::skakar(u),
            Liv::Boll => { let (h, v) = brasilia::studsar(u); dy = -h; vrid = v; }
            Liv::Ostbrod | Liv::Simmar => {}
            Liv::Anga | Liv::Smulor => {}
            Liv::Vingar => if u >= 0. { return Svgr::empty(); },   // därefter ritar kopenhamn::vingar kvarnen i två lager
            Liv::Dricker | Liv::Regnar | Liv::Snacka | Liv::Fiskar | Liv::Appeltrad => {}
            Liv::Vanilj => skev = madagaskar::vajar(u),
            Liv::Choklad => vrid = madagaskar::vickar(u),
            Liv::Seglar => { vrid = madagaskar::gungar(u); dy = madagaskar::guppar(u); }
        }
        let (w, h, m) = (k.wh[0], k.wh[1], k.mitt);
        let fot = match k.liv { Liv::Gungar => 0.955 * h, Liv::Dalahast => h - 6., Liv::Sitter | Liv::Lera | Liv::Vass | Liv::Sjogras | Liv::Krage | Liv::Blomma => h - 10., Liv::Vickar | Liv::Flaktar | Liv::Rinner => h - 14., Liv::Vaxer => h - 14., _ => h / 2. };
        let tr = format!("translate({:.1} {:.1}) skewX({:.3}) rotate({vrid:.2}) scale({s:.4}) translate({} {})", m[0], m[1] + dy + k.s * (fot - h / 2.), skev, -w / 2., -fot);
        let bild = || ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} width={w} height={h} />));
        let gul = if t > d.pop { gulkrita::kontur("sak", bild().into_iter().collect(), t - d.pop, 17. / k.s, [w / 2., h / 2.], [0., 0., w, h]) } else { Svgr::empty() };
        fframes::svgr!(<g transform={tr}>{gul}{bild()}</g>)
    }

    /// värmen: ljusa ringar som växer lugnt ut från solen
    fn varme<'a>(&self, t: f64) -> Svgr<'a> {
        let (k, d) = (&SAKER[0], &self.tid[0]);
        let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| {
            let u = (t - d.liv - 0.75 * i as f64) / 2.4; if !(0. ..1.).contains(&u) { return None; }
            Some(fframes::svgr!(<circle cx={k.mitt[0]} cy={k.mitt[1]} r={0.86 * k.s / 0.94 * (330. + 480. * u)} fill="none" stroke="#FFD37A" stroke-width={70. * (1. - 0.5 * u)} opacity={0.55 * (PI * u).sin()} />))
        }).collect();
        fframes::svgr!(<g>{r}</g>)
    }

    /// krusningar i vattnet där näbben doppas
    fn ringar<'a>(&self, t: f64, p: [f64; 2]) -> Svgr<'a> {
        let d = &self.tid[2];
        let r: Vec<Svgr<'a>> = [0.5, 0.95, 1.9, 2.35].iter().filter_map(|&a| {
            let u = (t - d.fakta + 0.6 - a) / 1.2; if !(0. ..1.).contains(&u) { return None; }
            Some(fframes::svgr!(<ellipse cx={p[0]} cy={p[1]} rx={0.9 * (16. + 74. * u)} ry={0.9 * (6. + 27. * u)} fill="none" stroke="#D8F3FF" stroke-width="6" opacity={0.9 * (1. - u)} />))
        }).collect();
        fframes::svgr!(<g>{r}</g>)
    }

    /// den lilla fågeln (fagel-liten, 1024-riggen): hoppar in från höger och doppar näbben två gånger, som dricktestet
    fn fagel<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let d = &self.tid[2];
        let u = (t - d.liv) / 1.6; if u <= 0. { return Svgr::empty(); }
        // fyra små hopp: varje hopp framåt i luften, stilla på marken
        let n = 4.; let v = (u * n).min(n); let hel = v.floor(); let b = v - hel;
        let luft = ((b - 0.15) / 0.7).clamp(0., 1.);
        let fram = ((hel + mjuk(luft)) / n).min(1.);
        let (x, y) = (FAGEL[0] + 560. * (1. - fram), FAGEL[1] - 46. * (PI * luft).sin());
        let dopp = |a: f64| fonster(t, a, a + 0.95, 0.35);
        let ner = dopp(d.fakta - 0.6).max(dopp(d.fakta + 0.8));
        let hals = -66. * ner + 3. * (TAU * 2.6 * t).sin() * (ner - 0.8).max(0.) * 5.;
        let svans = -10. * ner + 3. * (TAU * t / 1.7).sin();
        let bl = (0.16 - (t - d.fakta - 2.2).abs()).max(0.) / 0.16;
        let del = |n: &str, tr: String| -> Svgr<'a> { ctx.get_image(&format!("fagel-{n}.png")).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} width="1024" height="1024" />)).into() };
        let kr = format!("rotate({:.2} 505 800)", -5. * ner);   // kroppen lutar lite fram över benen
        let hv = format!("{kr} rotate({hals:.2} 354 482)");
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({FAGEL_S}) translate(-500 -985)")}>
            {del("svans", format!("{kr} rotate({svans:.2} 730 584)"))}
            {del("ben-1", String::new())}{del("fot-1", String::new())}{del("ben-2", String::new())}{del("fot-2", String::new())}
            {del("body", kr.clone())}{del("hals", hv.clone())}
            <g transform={hv}>
                <ellipse cx="353" cy="384" rx="21" ry="16" fill="#F7B2A6" opacity="0.85" />
                <ellipse cx="302" cy="324" rx="16" ry={(18. * (1. - bl)).max(2.)} fill="#2B2523" />
                <circle cx="297" cy="317" r={5. * (1. - bl)} fill="#FFFFFF" opacity="0.9" />
            </g>
        </g>)
    }
    fn skriv(&self, m: &str) {
        let n = (self.slut * 30.).round() as usize; let namn = if std::ptr::eq(self.saker, &australien::SAKER) { "fika-australien" } else if std::ptr::eq(self.saker, &helsingfors::SAKER) { "fika-helsingfors" } else if std::ptr::eq(self.saker, &london::SAKER) { "fika-london" } else if std::ptr::eq(self.saker, &polen::SAKER) { "fika-polen" } else if std::ptr::eq(self.saker, &sydpolen::SAKER) { "fika-sydpolen" } else if std::ptr::eq(self.saker, &oslo::SAKER) { "fika-oslo" } else if std::ptr::eq(self.saker, &rom::SAKER) { "fika-rom" } else if std::ptr::eq(self.saker, &kapstaden::SAKER) { "fika-kapstaden" } else if std::ptr::eq(self.saker, &brasilia::SAKER) { "fika-brasilia" } else if std::ptr::eq(self.saker, &washington::SAKER) { "fika-washington" } else if std::ptr::eq(self.saker, &berlin::SAKER) { "fika-berlin" } else if std::ptr::eq(self.saker, &stockholm::SAKER) { "fika-stockholm" } else if std::ptr::eq(self.saker, &tokyo::SAKER) { "fika-tokyo" } else if std::ptr::eq(self.saker, &kopenhamn::SAKER) { "fika-kopenhamn" } else if std::ptr::eq(self.saker, &paris::SAKER) { "fika-paris" } else if std::ptr::eq(self.saker, &madagaskar::SAKER) { "fika-madagaskar" } else if std::ptr::eq(self.saker, &hagen::SAKER) { "fika-hagen" } else if std::ptr::eq(self.saker, &havet::SAKER) { "fika-havet" } else if std::ptr::eq(self.saker, &floden::SAKER) { "fika-floden" } else if self.groda.is_some() { "fika-djungeln" } else if self.is { "fika-is" } else { "fika" };
        let r: Vec<String> = (0..n).map(|i| { let t = i as f64 / 30.; format!("{t:.4} 960 540 1 {:.3}", 2.5 * (TAU * 1.7 * self.klocka(t)).sin() * self.fart(t)) }).collect();
        std::fs::write(format!("{m}/kamera-{namn}.txt"), r.join("\n")).expect("kamera");
        let mut ut = vec![("paus", self.paus), ("vill", self.vill), ("brum", self.brum), ("kul", self.kul), ("ner0", self.ner[0]), ("ner1", self.ner[1]), ("klunk", self.klunk), ("dricker", self.dricker), ("tack", self.tack), ("upp0", self.upp[0]), ("upp1", self.upp[1]), ("aker", self.aker), ("tut", self.tut), ("slut", self.slut)]
            .into_iter().map(|(a, b)| format!("{a} {b:.3}")).collect::<Vec<_>>();
        for (i, d) in self.tid.iter().enumerate() { for (a, b) in [("t0", d.t0), ("inn", d.inn), ("rit0", d.rit[0]), ("rit1", d.rit[1]), ("fraga", d.fraga), ("fyll", d.fyll[0]), ("pop", d.pop), ("namn", d.namn), ("liv", d.liv), ("fakta", d.fakta), ("sakslut", d.slut)] { ut.push(format!("{a}_{i} {b:.3}")); } }
        std::fs::write(format!("{m}/{namn}-tider.txt"), ut.join("\n")).expect("tider");
    }
}

impl Video for Fika {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.slut as f32) }
    fn audio(&self) -> fframes::AudioMap<'_> { fframes::AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let s = self.s(t);
        let saker: Vec<Svgr<'a>> = LAGER.iter().filter_map(|&(fil, bh, x, h)| { let x = x - s; if !(-1400. ..3300.).contains(&x) { return None; }
            ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - h * bh / 2.} y={MARK + 6. - h} width={h * bh} height={h} preserveAspectRatio="none" />)) }).collect();
        let fri: Vec<(f64, f64)> = if let Some(g) = &self.grannar { g.iter().map(|f| f.fri()).collect() } else { FRI.iter().map(|&x| (x, 1150.)).collect() };
        let hav = if let Some([val, bjorn]) = &self.grannar { let bat = if std::ptr::eq(self.saker, &floden::SAKER) { floden::bat_forbi(t, self.ner[0], ctx) } else { Svgr::empty() };
            // 138: bäcken tar aldrig slut åt höger, så bakom gardinen byts hela landskapet
            let efter = t >= self.ner[1] + 0.1; let (fore, sedan) = (self.byte.is_none() || !efter, self.byte.is_none() || efter);
            fframes::svgr!(<g>{bat}{if fore { val.landskapet(val.slut() + t, s, ctx) } else { Svgr::empty() }}{if sedan { bjorn.landskapet(t - self.slut, s, ctx) } else { Svgr::empty() }}</g>) } else { Svgr::empty() };
        let g = self.gardin(t);
        let over = if g <= 0. { Svgr::empty() } else {
            let i = self.tid.iter().rposition(|d| t >= d.t0).unwrap_or(0);
            let k = &self.saker[i];
            let nere = t >= self.tid[0].t0;
            // färgbytet: före t0 är förra saken kvar och tonas bort, efter t0 är den nya framme (farg.rs)
            let (fran, till, u, kvar) = if i + 1 < self.tid.len() && t > self.tid[i + 1].t0 - farg::FORE { let t0 = self.tid[i + 1].t0; (i, i + 1, farg::byte(t, t0), farg::kvar(t, t0)) }
                else if i > 0 && t < self.tid[i].t0 + farg::EFTER { (i - 1, i, farg::byte(t, self.tid[i].t0), 1.) } else { (i, i, 0., 1.) };
            let (a, b) = (&self.saker[fran], &self.saker[till]);
            let (botten, platta) = (farg::blanda(a.botten, b.botten, u), farg::blanda(a.platta, b.platta, u));
            let [cx, cy, rx, ry] = [[a.mitt[0], b.mitt[0]], [a.mitt[1], b.mitt[1]], [a.plr[0], b.plr[0]], [a.plr[1], b.plr[1]]].map(|[x, y]| x + (y - x) * u);
            // teckningen sitter på duken: den följer med upp när gardinen rullas upp. Listen i ljust trä är fönsterlistens färg
            let dy = -922. * (1. - g);
            let lagd = if !nere { Svgr::empty() } else {
                let extra = match k.liv { Liv::Skolbuss => washington::bussens_skugga(t, self.tid[i].liv), Liv::Raket => washington::elden(t, self.tid[i].liv), Liv::Blommar => kapstaden::krans(t, self.tid[i].liv, ctx), Liv::Sparvar => berlin::smulan(t, self.tid[i].liv, ctx), Liv::Varm => self.varme(t), Liv::Boll => brasilia::bollskugga(t, self.tid[i].fyll[0], self.tid[i].liv), Liv::Under => tokyo::under(self.groda.as_ref(), t, self.tid[i].liv, ctx), Liv::Regnar => djungeln::regn(t, self.tid[i].liv, self.tid[i].slut), Liv::Vass => floden::vatten(t, self.tid[i].liv, false), Liv::Motorbat => floden::bat_vatten(t, self.tid[i].liv, false), Liv::Fiskar => havet::fiskar(t, self.tid[i].liv, ctx), Liv::Traktor => hagen::marken(t, self.tid[i].fyll[0], self.tid[i].liv), Liv::Krage => kopenhamn::kompis(t, self.tid[i].liv, ctx), Liv::Polhus => sydpolen::snon(t, self.tid[i].liv), Liv::Isbat => sydpolen::isen(t, self.tid[i].liv, false), _ => Svgr::empty() };
                let ovan = match k.liv { Liv::Kaka => australien::kakan(t, self.tid[i].liv, ctx), Liv::Hal => australien::i_halet(self.groda.as_ref(), t, self.tid[i].liv, ctx), Liv::Angar => helsingfors::anga(t, self.tid[i].liv), Liv::Bastu => helsingfors::bastu(t, self.tid[i].liv), Liv::Rullad => helsingfors::rullad(t, self.tid[i].liv, ctx), Liv::Fisk => london::anga(t, self.tid[i].liv, ctx), Liv::Pierogi => polen::anga(t, self.tid[i].liv), Liv::Papper => polen::bitar(t, self.tid[i].liv, ctx), Liv::Storkbo => polen::reser_sig(self.groda.as_ref(), t, self.tid[i].liv, ctx), Liv::Isbat => sydpolen::isen(t, self.tid[i].liv, true), Liv::Polkula => sydpolen::blanker(t, self.tid[i].liv), Liv::Ros => london::slar_ut(t, self.tid[i].liv, ctx), Liv::Telefon => london::i_kiosken(self.groda.as_ref(), t, self.tid[i].liv, ctx), Liv::Hjarta => oslo::hjarta(t, self.tid[i].liv, ctx), Liv::Troja => oslo::troja(t, self.tid[i].liv, ctx), Liv::Skidor => oslo::skidor(t, self.tid[i].liv, ctx), Liv::Rinner => rom::rinner(t, self.tid[i].liv), Liv::Skoter => rom::puffar(t, self.tid[i].liv), Liv::Bo => rom::landar(self.groda.as_ref(), t, self.tid[i].liv, ctx), Liv::Knapr => kapstaden::knapr(t, self.tid[i].liv, ctx), Liv::Solar => kapstaden::badar(t, self.tid[i].liv, ctx), Liv::Ostbrod => brasilia::anga(t, self.tid[i].liv),  Liv::Sirap => fframes::svgr!(<g>{washington::sirap(t, self.tid[i].liv)}{washington::smor(t, self.tid[i].liv, ctx)}</g>), Liv::Skolbuss => washington::barnen(t, self.tid[i].liv, ctx), Liv::Sylt => berlin::sylt(t, self.tid[i].liv), Liv::Glittrar => berlin::glittrar(t, self.tid[i].liv), Liv::Dricker => fframes::svgr!(<g>{self.ringar(t, NABB)}{self.fagel(t, ctx)}</g>), Liv::Flaktar => tokyo::brisen(t, self.tid[i].liv), Liv::Dalar => isen::flingor(t, self.tid[i].liv - 0.3, ctx), Liv::Vilar => isen::salen(t, self.tid[i].liv, ctx), Liv::Sitter => djungeln::hoppar(self.groda.as_ref(), t, self.tid[i].liv, k, ctx), Liv::Lera => floden::fotspar(t, self.tid[i].liv), Liv::Snacka => havet::glans(t, self.tid[i].liv, ctx), Liv::Vanilj => madagaskar::doft(t, self.tid[i].liv), Liv::Seglar => madagaskar::vagor(t, self.tid[i].liv), Liv::Choklad => madagaskar::choklad(t, self.tid[i].fakta, ctx), Liv::Anga => paris::anga(t, self.tid[i].liv), Liv::Flodbat => paris::flodbat(t, self.tid[i].liv, ctx), Liv::Basker => paris::basker(t, self.tid[i].liv, ctx), Liv::Tag => stockholm::tag(t, self.tid[i].liv, ctx), Liv::Smulor => kopenhamn::smulor(t, self.tid[i].liv, ctx), Liv::Krage => kopenhamn::gras(t, self.tid[i].liv, ctx), Liv::Vingar => kopenhamn::vingar(t, self.tid[i].liv, ctx), Liv::Maskros => hagen::fron(t, self.tid[i].liv, ctx), Liv::Traktor => hagen::traktor(t, self.tid[i].liv, ctx), Liv::Appeltrad => hagen::applen(t, self.tid[i].liv, ctx), Liv::Vass => floden::vatten(t, self.tid[i].liv, true), Liv::Motorbat => floden::bat_vatten(t, self.tid[i].liv, true), _ => Svgr::empty() };
                fframes::svgr!(<g opacity={kvar}>{extra}{self.sak(i, t, ctx)}{ovan}</g>)
            };
            let fonster = ctx.get_image("buss-fonster-ny.png").map(|im| { let (fx, fy) = (1848. / 1661., 940. / 827.); fframes::svgr!(<image href={im.href()} x={36. - 129. * fx} y={30. - 125. * fy} width={1920. * fx} height={1080. * fy} preserveAspectRatio="none" />) });
            let krita = if nere { fframes::svgr!(<g>{self.kritan.rita(ctx, t)}</g>) } else { Svgr::empty() };
            // 131: kapybaran i sjön ligger ovanpå kritans fyllning, tonas in med den och poppar med sjön; följer med gardinen upp
            let ovanpa = if nere && matches!(k.liv, Liv::Simmar) { let d = &self.tid[i]; let s = 1. + 0.07 * bump(t, d.pop, 0.45); let [mx, my] = k.mitt;
                fframes::svgr!(<g clip-path="url(#gardinen)"><g transform={format!("translate({mx} {:.1}) scale({s:.4}) translate({} {})", my + dy, -mx, -my)}>{brasilia::simmar(self.groda.as_ref(), t, d.liv, mjuk((t - d.fyll[0]) / (d.fyll[1] - d.fyll[0])), ctx)}</g></g>) } else { Svgr::empty() };
            // `duken` klipper den ljusa ovalen mot duken och följer med gardinen: utan den stack ovalen ut under listen när gardinen rullades upp (27/12)
            // masken slutar i listens underkant, y 966 (27/12: med höjden 940 syntes teckningens ljusa oval som en strimma under listen)
            fframes::svgr!(<g>
                <clipPath id="gardinen"><rect x="36" y="30" width="1848" height="936" rx="60" /></clipPath>
                <g clip-path="url(#gardinen)"><g transform={format!("translate(0 {dy:.1})")}>
                    <rect x="36" y="966" width="1848" height="12" fill="#5A3A22" opacity="0.16" />
                    <rect x="36" y="-900" width="1848" height="1840" fill={botten} />
                    <clipPath id="duken"><rect x="36" y="-900" width="1848" height="1840" /></clipPath>
                    <g clip-path="url(#duken)"><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={platta} /></g>
                    {lagd}
                    <rect x="36" y="936" width="1848" height="30" fill="#E8CFA4" /><rect x="36" y="958" width="1848" height="8" fill="#CFAE7C" />
                </g></g>
                {fonster}{krita}{ovanpa}
            </g>)
        };
        let prov = match &self.byte { Some(p) if t >= self.ner[1] + 0.1 => p, _ => &self.prov };
        let bild = prov.fonsterbild(self.klocka(t), s, self.fart(t), &fri, fframes::svgr!(<g>{hav}{saker}</g>), Ute::default(), over, ([960., 540.], 1.), ctx);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {prov.defs_z(self.klocka(t), 1.)}
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {bild}
        </svg>)
    }
}

fn main() -> ExitCode {
    let f = Fika::new(&std::env::var("PLATS").unwrap_or_default()); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); }
    let bilder = Bilder::new().expect("media");
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    let f = kresa_savann::en::EnTid(&f);
    cli::new(&kresa_savann::nalle_flow::MedNalle(&f), RenderOptions { media: Some(&bilder), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: kresa_savann::nalle_flow::kodning(&[("crf", "16"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: if std::env::var("EN_KONTEXT").is_ok() { SkiaPipelineConcurrencyPolicy::OnePipeline } else { SkiaPipelineConcurrencyPolicy::MaxPerformance }, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
