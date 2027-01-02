//! Kritans resa: introt (format/kritans-resa.md), samma i varje avsnitt. Det enda ett avsnitt byter är `Plats` (PLATS=savannen|havet|isen|bondgarden|djungeln|floden|sydpolen|hagen|madagaskar|paris).
//! Lilla planeten (Sanna 21/12: "Only C"): ett klot med Flow-kartan rullar under träbussen (Sculta, produktion/sculta/resa-buss),
//! kritan ritar den streckade vägen framför bussen, platsens ikon poppar upp när bussen är framme
//! och kameran går in mot ikonen. De sista 0,9 s täcks av kritövergången (verktyg/kritovergang/skarv.sh) in i avsnittet.
//! Sanna 21/12: ljusblå botten ("light blue bg not white stark"), inget hus ("remove house from scene"), bussen som träleksak,
//! ingen titel ("intro text is not needed"; platsens namnmärke är tillbaka sedan 23/12) och mer rörelse i början ("start is a bit too still"): bussen landar på första slaget.
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Duration, FFramesContext, FontQuery, Frame, Svgr, Video};
use kritan::kritan_ritar as kr;
use std::f32::consts::{PI, TAU};

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;

/// dagens plats: ikonen (png med vit kant, höjd/bredd) och platsen på kartan (u, v i varldskarta.jpg). `namn` är märket ovanför ikonen (borta 21/12, tillbaka 23/12, Sanna: "add back the badge with the place … above the image").
/// Platsen ska ligga minst ca 1,2 rad (70°) från HEMMA, annars får bussen ingen väg att köra (new() säger ifrån).
pub struct Plats { pub namn: &'static str, pub ikon: &'static [u8], pub ikon_hb: f32, pub karta: [f32; 2],
    /// mjuk skugga bakom ikonen, samma bildstorlek som ikonen. Eget kort, för ikonens kort kastar alfa under 0,5 (vendor/README.md)
    pub skugga: Option<&'static [u8]> }
pub const SAVANNEN: Plats = Plats { namn: "Savannen", ikon: include_bytes!("../media/akacia.png"), ikon_hb: 485. / 640., karta: [0.575, 0.70], skugga: None };
pub const HAVET: Plats = Plats { namn: "Havet", ikon: include_bytes!("../media/vag.png"), ikon_hb: 454. / 640., karta: [0.70, 0.70], skugga: None };
/// havsisen i Arktis: på andra sidan Nordpolen, så att bussen kör över polen (rakt norrut är vägen för kort)
pub const ISEN: Plats = Plats { namn: "Nordpolen", ikon: include_bytes!("../media/isberg.png"), ikon_hb: 473. / 640., karta: [0.035, 0.165], skugga: Some(include_bytes!("../media/isberg-skugga.png")) };
/// bondgården (108): den röda ladan i Nordamerika, så att bussen kör över havet
pub const BONDGARDEN: Plats = Plats { namn: "Bondgården", ikon: include_bytes!("../media/lada.png"), ikon_hb: 560. / 640., karta: [0.215, 0.27], skugga: None };
/// djungeln (107): palmen i Sydamerika
pub const DJUNGELN: Plats = Plats { namn: "Djungeln", ikon: include_bytes!("../media/palm.png"), ikon_hb: 640. / 617., karta: [0.315, 0.645], skugga: None };
/// floden (110): vassen i södra Afrika, väster om savannens punkt
pub const FLODEN: Plats = Plats { namn: "Floden", ikon: include_bytes!("../media/vass.png"), ikon_hb: 760. / 457., karta: [0.538, 0.745], skugga: None };
/// Sydpolen (119): stolpen med den blanka kulan (dit bussen kommer i slutet, 30/12; förr isgrottan) på en vit iskant, rakt söderut över Afrika. Egen kopia av kartan (avsnitt/119-bussen-till-sydpolen/intro/bygg.py)
pub const SYDPOLEN: Plats = Plats { namn: "Sydpolen", ikon: include_bytes!("../media/sydpolsstolpe.png"), ikon_hb: 1180. / 767., karta: [0.56, 0.905], skugga: Some(include_bytes!("../media/sydpolsstolpe-skugga.png")) };
/// hagen (122): äpplet i östra Asien, så att bussen kör över ett helt land
pub const HAGEN: Plats = Plats { namn: "Hagen", ikon: include_bytes!("../media/apple.png"), ikon_hb: 640. / 554., karta: [0.78, 0.40], skugga: None };
/// Madagaskar (123): det tjocka baobabträdet på ön. Kartan saknade ön, så den är inlagd i en egen kopia (avsnitt/123-bussen-till-madagaskar/intro/bygg.py)
pub const MADAGASKAR: Plats = Plats { namn: "Madagaskar", ikon: include_bytes!("../media/baobab.png"), ikon_hb: 458. / 640., karta: [0.628, 0.70], skugga: None };
/// Paris (124): det höga tornet. Platsen ligger för nära HEMMA, så här börjar bussen i södra Afrika (HEMMA_SYD) och kör norrut (avsnitt/124-bussen-till-paris/intro/bygg.py)
pub const PARIS: Plats = Plats { namn: "Paris", ikon: include_bytes!("../media/torn.png"), ikon_hb: TORN_HB, karta: [0.478, 0.355], skugga: None };
/// Köpenhamn (126): de färgade husen vid vattnet. Nära HEMMA som Paris, så bussen börjar i söder (avsnitt/126-bussen-till-kopenhamn/intro/bygg.py)
pub const KOPENHAMN: Plats = Plats { namn: "Köpenhamn", ikon: include_bytes!("../media/fargade-hus.png"), ikon_hb: HUS_HB, karta: [0.501, 0.325], skugga: None };
const HUS_HB: f32 = 747. / 1000.;
const TORN_HB: f32 = 900. / 525.;
/// Stockholm (127): Stadshusets torn med de tre kronorna, på Sveriges östkust. Som Paris börjar bussen i söder (avsnitt/127-bussen-till-stockholm/intro/bygg.py)
pub const STOCKHOLM: Plats = Plats { namn: "Stockholm", ikon: include_bytes!("../media/stadshuset.png"), ikon_hb: STADSHUS_HB, karta: [0.5115, 0.285], skugga: None };
const STADSHUS_HB: f32 = 900. / 700.;
/// Berlin (128): porten med de sex pelarna och fyra hästar. Nära HEMMA som Paris, så bussen börjar i söder (avsnitt/128-bussen-till-berlin/intro/bygg.py)
pub const BERLIN: Plats = Plats { namn: "Berlin", ikon: include_bytes!("../media/brandenburg.png"), ikon_hb: 900. / 1270., karta: [0.508, 0.348], skugga: None };
/// Tokyo (129): den röda papperslyktan. Öarna finns i en egen karta (avsnitt/129-bussen-till-tokyo/intro/bygg.py)
pub const TOKYO: Plats = Plats { namn: "Tokyo", ikon: include_bytes!("../media/rod-lykta.png"), ikon_hb: 1050. / 900., karta: [0.895, 0.435], skugga: None };
/// Brasilia (131): katedralen med de vita bågarna, mitt i Brasilien (avsnitt/131-bussen-till-brasilia/intro/bygg.py)
pub const BRASILIA: Plats = Plats { namn: "Brasilia", ikon: include_bytes!("../media/katedral.png"), ikon_hb: KATEDRAL_HB, karta: [0.3375, 0.70], skugga: None };
const KATEDRAL_HB: f32 = 900. / 928.;
const HEMMA_SYD: [f32; 2] = [0.545, 0.77];
/// Rom (135) ligger för nära både HEMMA och HEMMA_SYD, så här börjar bussen i Asien och kör västerut
const HEMMA_OST: [f32; 2] = [0.755, 0.39];
/// Washington (130): Vita huset, på Nordamerikas östkust (avsnitt/130-bussen-till-washington/intro/bygg.py)
pub const WASHINGTON: Plats = Plats { namn: "Washington", ikon: include_bytes!("../media/vita-huset.png"), ikon_hb: 600. / 900., karta: [0.262, 0.42], skugga: None };
/// Kapstaden (132): Taffelberget, längst ner i Afrika (avsnitt/132-bussen-till-kapstaden/intro/bygg.py)
pub const KAPSTADEN: Plats = Plats { namn: "Kapstaden", ikon: include_bytes!("../media/taffelberget.png"), ikon_hb: 770. / 1190., karta: [0.535, 0.775], skugga: None };
/// Rom (135): Colosseum, i Italien (avsnitt/135-bussen-till-rom/intro/bygg.py)
pub const ROM: Plats = Plats { namn: "Rom", ikon: include_bytes!("../media/colosseum.png"), ikon_hb: 810. / 1400., karta: [0.509, 0.398], skugga: None };
/// Oslo (136): hoppbacken, i södra Norge, strax till vänster om Stockholm (avsnitt/136-bussen-till-oslo/intro/bygg.py)
pub const OSLO: Plats = Plats { namn: "Oslo", ikon: include_bytes!("../media/hoppbacken.png"), ikon_hb: 756. / 974., karta: [0.4985, 0.281], skugga: None };
/// London (134): klocktornet, i England (avsnitt/134-bussen-till-london/intro/bygg.py)
pub const LONDON: Plats = Plats { namn: "London", ikon: include_bytes!("../media/klocktornet.png"), ikon_hb: 770. / 188., karta: [0.497, 0.335], skugga: None };
/// Polen (141): slottet på kullen, söder om Östersjön (avsnitt/141-bussen-till-polen/intro/bygg.py)
pub const POLEN: Plats = Plats { namn: "Polen", ikon: include_bytes!("../media/slottet-pa-kullen.png"), ikon_hb: 770. / 1494., karta: [0.52, 0.345], skugga: None };
/// Helsingfors (137): isbrytaren, uppe i Finland (avsnitt/137-bussen-till-helsingfors/intro/bygg.py)
pub const HELSINGFORS: Plats = Plats { namn: "Helsingfors", ikon: include_bytes!("../media/isbrytare.png"), ikon_hb: 893. / 1400., karta: [0.535, 0.275], skugga: None };
/// Australien (138): den rosa sjön, dit bussen kommer i slutet (avsnitt/138-bussen-till-australien/intro/bygg.py)
pub const AUSTRALIEN: Plats = Plats { namn: "Australien", ikon: include_bytes!("../media/rosa-sjon.png"), ikon_hb: 690. / 1488., karta: [0.83, 0.75], skugga: None };
pub fn plats(namn: &str) -> Plats { match namn { "australien" => AUSTRALIEN, "havet" => HAVET, "isen" => ISEN, "bondgarden" => BONDGARDEN, "djungeln" => DJUNGELN, "floden" => FLODEN, "sydpolen" => SYDPOLEN, "hagen" => HAGEN, "madagaskar" => MADAGASKAR, "washington" => WASHINGTON, "kapstaden" => KAPSTADEN, "rom" => ROM, "oslo" => OSLO, "london" => LONDON, "polen" => POLEN, "helsingfors" => HELSINGFORS, "paris" => PARIS, "berlin" => BERLIN, "brasilia" => BRASILIA, "kopenhamn" => KOPENHAMN, "stockholm" => STOCKHOLM, "tokyo" => TOKYO, _ => SAVANNEN } }
/// hemma: norra Europa, där bussen står när introt börjar
const HEMMA: [f32; 2] = [0.535, 0.23];

// tiderna, på jingelns slag (resa-jingel-f: 120 slag/min, första slaget 0,07 s i filen, 0,47 s i filmen)
const T_JINGEL: f64 = 0.40;             // jingeln börjar här, så att slagen hamnar på 0,46 / 0,96 …
const T_LAND: f64 = 0.46;               // bussen landar på klotet på första slaget (förut poppade titeln här)
const KLOT_UPP: f32 = 0.14;             // kameran sänks så att klotet står högre i bild (21/12)
const H0: f32 = 0.30;                   // bussens höjd över vägen i första bildrutan (klotets radie = 1)
// Jingelns slut, mätt med spektralflöde (onsets) i resa-jingel-f.m4a (vald av Sanna 21/12: "f"), i filmens tid (filen + 0,40):
// ta-da:t 7,63–7,66 s (på ett halvslag), sista ackordet 7,90 s (starkast), nästan tyst 8,4 s.
// Ikonen poppar på ta-da:t och bussen hoppar och tutar på sista ackordet; med jingel C låg de på 7,96 och 8,46 s.
const T_RIT: [f64; 2] = [0.96, 6.96];   // kritan ritar vägen (förut 0,96–5,46)
const T_KOR: [f64; 2] = [1.46, 7.46];   // bussen kör, framme ett slag före ta-da:t (förut 1,46–5,96)
const T_IKON: f64 = 7.66;               // ta-da:t (jingel C: 7,96)
const T_TUT: f64 = 7.92;                // sista ackordet (jingel C: 8,46)
const T_NAMN: f64 = T_TUT;            // namnmärket poppar på sista ackordet, strax efter ikonen (inget eget ljud: tutan ligger där)
const T_ZOOM: [f64; 2] = [T_TUT, 9.96]; // in mot ikonen, lugnt, sista delen under kritövergången (jingel C: 8,46–9,96)
const SLUT: f64 = 10.0;                 // 9,1–10,0 täcks av kritövergången; ikonen syns fri 7,66–9,1

const BS: f32 = 1.2;                    // bussens skala (0,32 lång i modellen)
const S0: f32 = 0.19 * BS;              // bussens mitt när den står hemma (rad längs vägen)
const S_RIT0: f32 = S0 + 0.16 * BS + 0.1;   // här börjar kritan rita: strax framför bussens nos
const KORT_H: f32 = 0.44;               // ikonens höjd
const STRECK: f32 = 0.05;               // ett vägstrecks längd

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (std::f64::consts::PI * x).sin() } else { 0. } }
fn popp(t: f64, t0: f64) -> f64 { let u = t - t0; if u < 0. { 0. } else { 1. - (-7. * u).exp() * (11. * u).cos() } }
fn mellan(a: Vec3, b: Vec3, k: f32) -> Vec3 { a + (b - a) * k }

/// punkten på enhetsklotet för (u, v) i kartbilden, samma som Geometry::sphere lägger bilden
fn punkt([u, v]: [f32; 2]) -> Vec3 { let (phi, th) = (u * TAU, v * PI); vec3(-phi.cos() * th.sin(), th.cos(), phi.sin() * th.sin()) }

/// länderna står upp ur havet (Sanna 22/12: "the country stick up a little bit, like it has a slight 3d effect, raised"):
/// höjden i klotradier, ur data/hojd.bin (hojd.py). Bussen, strecken, kritan och ikonen följer den
const LAND_H: f32 = 0.022;
const HB: [usize; 2] = [1536, 768];
static HOJD: &[u8] = include_bytes!("../data/hojd.bin");
fn hojd_uv(u: f32, v: f32) -> f32 {
    let (x, y) = (u.rem_euclid(1.) * HB[0] as f32 - 0.5, (v * HB[1] as f32 - 0.5).clamp(0., HB[1] as f32 - 1.001));
    let (x0, y0) = (x.floor(), y.floor());
    let h = |i: f32, j: f32| HOJD[j as usize * HB[0] + (i as i64).rem_euclid(HB[0] as i64) as usize] as f32;
    let (fx, fy) = (x - x0, y - y0);
    LAND_H / 255. * ((h(x0, y0) * (1. - fx) + h(x0 + 1., y0) * fx) * (1. - fy) + (h(x0, y0 + 1.) * (1. - fx) + h(x0 + 1., y0 + 1.) * fx) * fy)
}
fn hojd(p: Vec3) -> f32 { let p = p.normalize(); hojd_uv(p.z.atan2(-p.x) / TAU, p.y.clamp(-1., 1.).acos() / PI) }
/// klotet med länderna upphöjda, och normalerna ur ytan så att kanterna får ljus och skugga
fn klotet() -> Geometry {
    let mut g = Geometry::sphere(1., HB[0] as u32, HB[1] as u32);
    let yta = |u: f32, v: f32| punkt([u, v]) * (1. + hojd_uv(u, v));
    let (du, dv) = (1. / HB[0] as f32, 1. / HB[1] as f32);
    for i in 0..g.positions.len() {
        let (u, v) = (g.uvs[i].x, g.uvs[i].y);
        let p = g.positions[i];
        g.positions[i] = p * (1. + hojd_uv(u, v));
        if v > 0.02 && v < 0.98 {
            let n = (yta(u, v + dv) - yta(u, v - dv)).cross(yta(u + du, v) - yta(u - du, v)).normalize();
            g.normals[i] = if n.dot(p) < 0. { -n } else { n };
        }
    }
    g
}

/// vägen hemifrån till platsen längs klotet, s i rad från hemma (går att förlänga åt båda håll), med en mjuk S-sväng
struct Vag { a: Vec3, b: Vec3, l: f32 }
impl Vag {
    fn p(&self, s: f32) -> Vec3 {
        let k = s / self.l;
        let rak = (self.a * ((1. - k) * self.l).sin() + self.b * (k * self.l).sin()) / self.l.sin();
        (rak + self.a.cross(self.b).normalize() * (0.07 * (TAU * k).sin() * (PI * k.clamp(0., 1.)).sin())).normalize()
    }
    /// (punkt, framåt, uppåt)
    fn ram(&self, s: f32) -> (Vec3, Vec3, Vec3) { let p = self.p(s); let d = self.p(s + 0.01) - self.p(s - 0.01); (p, (d - p * d.dot(p)).normalize(), p) }
    /// markens höjd vid s: den högsta punkten inom ± halv längd och ± halv bredd, så att inget på vägen sjunker in i landet
    fn mark(&self, s: f32, halv: f32, bredd: f32) -> f32 {
        let mut h = 0f32;
        for i in -2..=2 { let (p, t, n) = self.ram(s + halv * i as f32 / 2.); let b = t.cross(n) * bredd; for q in [p - b, p, p + b] { h = h.max(hojd(q)); } }
        h
    }
    /// höjden under en av bussens axlar, mjukad längs vägen
    fn axel(&self, s: f32) -> f32 { (-3..=3).map(|i| self.mark(s + 0.01 * i as f32, 0.03, 0.077 * BS)).sum::<f32>() / 7. }
    /// vridningen som ställer något med +X framåt och +Y uppåt (bussen, strecken, ikonen) på vägen
    fn rot(&self, s: f32) -> Quat { let (_, t, n) = self.ram(s); Quat::from_mat3(&Mat3::from_cols(t, n, t.cross(n))) }
}

pub struct Intro {
    scen: Scene,
    renderer: Renderer,
    vag: Vag,
    klot: NodeId,
    buss: NodeId,
    /// hjul och nav: noden, dess plats i modellen och hjulets mitt (vrids runt mitten)
    hjul: Vec<(NodeId, Vec3, Vec3)>,
    /// vägstrecken: noden och var på vägen strecket har sin mitt
    streck: Vec<(NodeId, f32)>,
    ikon: NodeId,
    namn: &'static str,
    /// vägens slut (rad från hemma): strax före ikonen, som står på platsens punkt
    slut: f32,
    /// botten till prenumerera-kortet (KORT=1): bara planeten och bussen, som rullar lugnt; kameran högre, så att himlen får plats för knappen
    kort: bool,
}
const KORT_LANGD: f64 = 6.7;
const KORT_HOPP: f64 = 4.46;            // bussen skuttar när klockan ringer (T_RESA i sang-intro-v2/kort.rs)

impl Intro {
    pub fn new(plats: Plats) -> Self {
        let mut sc = Scene::new();
        sc.add(Node::light(Light::hemisphere(Rgb::WHITE, Rgb::hex(0xF4EDE4), 2.3)));
        sc.add(Node::light(Light::sun(Rgb::hex(0xFFF6E6), 1.3, vec3(-2.5, 4.5, 3.5))));
        let (a, b) = (punkt(if plats.namn == "Rom" { HEMMA_OST } else if ["Paris", "Berlin", "Köpenhamn", "Stockholm", "London", "Oslo", "Helsingfors", "Polen"].contains(&plats.namn) { HEMMA_SYD } else { HEMMA }), punkt(plats.karta));
        let vag = Vag { a, b, l: a.dot(b).clamp(-1., 1.).acos() };
        let klot = sc.add(Node::group());
        let karta = Texture::decode(if plats.karta[1] > 0.85 { &include_bytes!("../media/varldskarta-syd.jpg")[..] } else if plats.namn == "Madagaskar" { &include_bytes!("../media/varldskarta-madagaskar.jpg")[..] } else if plats.namn == "Tokyo" { &include_bytes!("../media/varldskarta-tokyo.jpg")[..] } else { &include_bytes!("../media/varldskarta.jpg")[..] }).expect("varldskarta");
        sc.add_to(klot, Node::mesh(klotet(), Material::standard(Rgb::WHITE).map(karta).roughness(1.).metalness(0.)).shadows(false, true));
        // den streckade kritvägen: ljusa streck som kritan ritar; biten under bussen finns från början
        let vitt = Material::standard(Rgb::hex(0xFFFBF0)).roughness(1.).metalness(0.);
        let slut = vag.l - 0.06 - KORT_H / plats.ikon_hb / 2.;
        assert!(slut > S_RIT0 + 0.3, "platsen ligger för nära hemma: {:.2} rad", vag.l);
        let n = (slut / 0.085).round() as usize;
        let streck = (0..n).map(|i| {
            let s = slut * (i as f32 + 0.5) / n as f32;
            (sc.add_to(klot, Node::mesh(Geometry::rounded_box(STRECK, 0.008, 0.022, 0.004, 2), vitt.clone()).shadows(false, false)), s)
        }).collect();
        // platsens ikon står som ett kort på sin punkt på kartan, med foten på klotet
        let mut m = Material::unlit(Rgb::WHITE).map(Texture::decode(plats.ikon).expect("ikon")).transparent();
        m.depth_write = true;
        let ikon = sc.add_to(klot, Node::mesh(Geometry::plane(KORT_H / plats.ikon_hb, KORT_H).translate(0., KORT_H * 0.48, 0.), m).shadows(false, false));
        sc[ikon].position = vag.p(vag.l) * (1. + hojd(vag.p(vag.l))); sc[ikon].rotation = vag.rot(vag.l);
        if let Some(bild) = plats.skugga {
            let m = Material::unlit(Rgb::WHITE).map(Texture::decode(bild).expect("skugga")).transparent();
            sc.add_to(ikon, Node::mesh(Geometry::plane(KORT_H / plats.ikon_hb, KORT_H).translate(0., KORT_H * 0.48, -0.012), m).shadows(false, false));
        }
        // träbussen: målat trä med svag ådring (längs bussen), hjulen i ljust trä
        let adring = Texture::from_fn(256, 256, |u, v| { let g = 0.965 + 0.035 * (v * TAU * 17. + 2.5 * (u * 9. + v * 5.).sin()).sin() * (0.6 + 0.4 * (v * TAU * 3.3 + u * 4.).sin()); Rgb::linear(g, g, g) });
        let buss = Model::from_gltf(include_bytes!("../data/buss.glb")).expect("buss.glb").add_to(&mut sc, Some(klot));
        let rigg: Vec<Vec3> = [[0.092, 0.077], [0.092, -0.077], [-0.092, 0.077], [-0.092, -0.077]].iter().map(|[x, y]| vec3(*x, 0.05, -*y)).collect();   // rigg.json (x, y, z) → glTF (x, z, −y)
        let mut hjul = vec![];
        for i in 0..buss.len {
            let id = NodeId(buss.offset + i);
            let namn = sc[id].name.clone().map(|n| n.to_string()).unwrap_or_default();
            let Some(farg) = [("kropp", 0xF7C64F), ("rand", 0xEE6A55), ("nav", 0xEE6A55), ("lampor", 0xEBCB9C), ("hjul", 0xEBCB9C), ("inne", 0xE8684D), ("listen", 0xEBCB9C)].iter().find(|(n, _)| namn.starts_with(n)).map(|x| x.1) else { continue };
            if let Some(nr) = namn.rsplit('_').next().and_then(|s| s.parse::<usize>().ok()) { hjul.push((id, sc[id].position, rigg[nr])); }
            let m = sc[id].mesh_mut().expect("bussdel");
            let mut g = (*m.geometry).clone();
            g.uvs = g.positions.iter().map(|p| vec2(p.x * 2. + 0.5, p.y * 2. + p.z * 0.15 + 0.3)).collect();
            m.geometry = std::sync::Arc::new(g);
            m.material = Material::standard(Rgb::hex(farg)).map(adring.clone()).roughness(1.).metalness(0.);
            m.cast_shadow = true;
        }
        // nallen och ryggsäcken sitter i bussen, som i Vägen in (Sanna 21/12: "can bear sit inside the bus in intro and backpack too"):
        // platta kort innanför väggen mot kameran (+Z), nallen till vänster i det bakre fönstret, ryggsäcken i det främre.
        // Måtten och lägena är utsidans (../utsidan: FONSTER, Z_INNE). Bilden av nallen: utsidan med NALLE_ENSAM (huvudet 260 px = 2,1 cm)
        let kort = |sc: &mut Scene, bild: &[u8], w: f32, h: f32, mitt: Vec3| {
            let mut m = Material::unlit(Rgb::WHITE).map(Texture::decode(bild).expect("kort")).transparent();
            m.depth_write = true;
            let id = sc.add_to(buss.root, Node::mesh(Geometry::plane(w, h), m).shadows(false, false));
            sc[id].position = mitt;
        };
        let z_kort = 0.13 / 2. - 0.012 - 0.008;
        let m_px = 0.021 / 260.;
        kort(&mut sc, include_bytes!("../media/nalle-sitter.png"), 711. * m_px, 815. * m_px, vec3(-0.073 - 0.059 + 0.032 - 15.5 * m_px, 0.163 - 0.015 + 27.5 * m_px, z_kort));
        kort(&mut sc, include_bytes!("../media/ryggsack-brun.png"), 0.046 * 645. / 721., 0.046, vec3(0.057 - 0.055 + 0.03, 0.163 - 0.029 - 0.006 + 0.023, z_kort));
        sc[buss.root].scale = Vec3::splat(BS);
        Intro { scen: sc, renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).exposure(1.0), vag, klot, buss: buss.root, hjul, streck, ikon, namn: plats.namn, slut, kort: std::env::var("KORT").is_ok() }
    }

    /// var bussens mitt är på vägen
    fn s_buss(&self, t: f64) -> f32 { if self.kort { return S0 - 0.12 + (0.085 * t - 0.03 * (t - 3.).max(0.).min(2.).powi(2) * 0.7) as f32; }
        S0 + (self.slut - 2. * S0) * mjuk((t - T_KOR[0]) / (T_KOR[1] - T_KOR[0])) as f32 }
    /// var kritans spets är på vägen
    fn s_krita(&self, t: f64) -> f32 { if self.kort { return self.slut + 1.; }
        S_RIT0 + (self.slut - S_RIT0) * mjuk((t - T_RIT[0]) / (T_RIT[1] - T_RIT[0])) as f32 }

    /// scenen och kameran vid tiden t
    fn stall(&self, t: f64) -> (Scene, Camera) {
        let (mut sc, v) = (self.scen.clone(), &self.vag);
        let (sb, sk, z) = (self.s_buss(t), self.s_krita(t), if self.kort { 0. } else { mjuk((t - T_ZOOM[0]) / (T_ZOOM[1] - T_ZOOM[0])).powf(1.3) as f32 });
        // klockan som bussens hopp, ikonen och starten går på: i kortet kör bussen redan, och skuttar på KORT_HOPP
        let (kt, t) = (t, if self.kort { if t > KORT_HOPP - 0.5 { T_TUT + t - KORT_HOPP } else { 4. } } else { t });
        // klotet rullas så att vägen går från vänster till höger över toppen, lutad 8° mot kameran. Mitt på toppen: lite framför bussen
        // medan den kör (mer ju närmare målet, så att ikonen får plats), och ikonen själv när kameran går in
        let framfor = if self.kort { 0.02 } else { 0.1 + 0.2 * mjuk((t - T_KOR[0]) / (T_KOR[1] - T_KOR[0])) as f32 };
        let (_, ft, fnn) = v.ram(sb + framfor + (v.l - sb - framfor) * z);
        let f = vec3(0., deg(8.).cos(), deg(8.).sin());
        sc[self.klot].rotation = Quat::from_mat3(&(Mat3::from_cols(Vec3::X, f, Vec3::X.cross(f)) * Mat3::from_cols(ft, fnn, ft.cross(fnn)).transpose()));
        // vägstrecken växer fram ur kritans spets
        for &(id, s) in &self.streck {
            let k = if s < S_RIT0 { 1. } else { ((sk - (s - STRECK / 2.)) / STRECK).clamp(0., 1.) };
            let (p, tt, n) = v.ram(s);
            sc[id].visible = k > 0.02;
            sc[id].position = p + n * (0.003 + v.mark(s, STRECK / 2., 0.011)) - tt * (STRECK / 2. * (1. - k)); sc[id].rotation = v.rot(s); sc[id].scale = vec3(k.max(0.02), 1., 1.);
        }
        // bussen: små gupp när den kör, nosen upp när den startar och ner när den bromsar, ett glatt hopp när ikonen står där
        let fart = (self.s_buss(kt + 0.02) - self.s_buss(kt - 0.02)) / 0.04 / ((self.slut - 2. * S0) * 1.5 / (T_KOR[1] - T_KOR[0]) as f32);
        let hopp = 0.006 * fart * (TAU * 2. * kt as f32).sin().abs() + 0.05 * bump(t, T_TUT, 0.42) as f32;
        let nos = 0.05 * bump(t, T_KOR[0], 0.7) as f32 - 0.045 * bump(t, T_KOR[1] - 0.55, 0.8) as f32 + 0.06 * bump(t, T_TUT, 0.42) as f32;
        // början: bussen faller ner på vägen (redan i rörelse i första bildrutan), hjulen snurrar i luften och stannar, nosen lite upp;
        // den landar på T_LAND, trycks ihop mjukt och dallrar ut (inget studsande)
        let q = kl(t / T_LAND) as f32;
        let fall = H0 * (1. - q) * (1. + 0.6 * q);
        let u = (t - T_LAND).max(0.);
        let tryck = if t >= T_LAND { ((-7. * u).exp() * (22. * u).cos()) as f32 } else { 0. };
        let (p, _, n) = v.ram(sb);
        // hjulen står på marken: fram- och bakaxeln på var sin höjd, så att bussen lutar mjukt när den kör ner från landet
        let hjulbas = 0.092 * BS;
        let (hf, hb) = (v.axel(sb + hjulbas), v.axel(sb - hjulbas));
        sc[self.buss].position = p + n * (hopp + fall + (hf + hb) / 2.); sc[self.buss].rotation = v.rot(sb) * Quat::from_rotation_z(((hf - hb) / (2. * hjulbas)).atan() + nos + 0.08 * (1. - q));
        sc[self.buss].scale = vec3(BS * (1. + 0.08 * tryck), BS * (1. - 0.14 * tryck), BS * (1. + 0.08 * tryck));
        let varv = Quat::from_rotation_z(-(sb - S0) / (0.05 * BS) - 4. * (1. - (1. - q) * (1. - q)));
        for &(id, p0, mitt) in &self.hjul { sc[id].position = mitt + varv * (p0 - mitt); sc[id].rotation = varv; }
        // ikonen poppar upp ur marken
        let ip = if self.kort { 0. } else { popp(t, T_IKON) as f32 };
        sc[self.ikon].visible = ip > 0.; sc[self.ikon].scale = Vec3::splat(ip.max(0.001));
        // kameran: nära horisonten, och in mot ikonen på slutet. I början står den lite närmare och högre och glider mjukt
        // tillbaka till sin plats (klar 1,6 s), så att bilden rör sig från första bildrutan
        let borja = 1. - mjuk(t / 1.6) as f32;
        // klotet högre i bild, mindre tom himmel ovanför (Sanna 21/12: "raise glob a bit in intro and make less blue white space top"):
        // kameran sänks KLOT_UPP m, och mindre ju närmare ikonen den går, så att slutet är som förut
        let ned = vec3(0., if self.kort { 0.17 } else { -KLOT_UPP * (1. - z) }, 0.);
        let kam = Camera::perspective(28.).position(mellan(vec3(0.02, 1.34, 2.3), vec3(0.14, 1.33, 1.3), z) + vec3(0.04, 0.08, -0.32) * borja + ned).look_at(mellan(vec3(0.12, 1.17, 0.), vec3(0.14, 1.23, 0.), z) + vec3(0., 0.04, 0.) * borja + ned);
        (sc, kam)
    }

    /// namnmärket: gul klistermärksbricka med vit kant och brun Fredoka, lite på sned, mitt ovanför ikonen (x, y = ikonens topp i px)
    fn marke<'a>(&self, frame: &mut Frame, ctx: &FFramesContext<'a, '_>, t: f64, [x, y]: [f64; 2]) -> Svgr<'a> {
        let k = popp(t, T_NAMN);
        if k < 0.01 { return Svgr::empty(); }
        let (ts, h) = (76., 116.);
        let (typ, vikt) = if self.namn.contains('ł') { ("Fredoka PL", 600) } else { ("Fredoka", 700) };      // Fredoka-Bold saknar ł (Biegun północny)
        let b = frame.text_width(ctx, FontQuery { family: typ, size: ts as _, weight: vikt, ..Default::default() }, self.namn).unwrap_or(0) as f64 + 92.;
        let tr = format!("translate({x:.1} {:.1}) rotate(-4) scale({k:.3})", (y - h / 2. - 14.).max(h / 2. + 34.));
        fframes::svgr!(<g transform={tr}>
            <rect x={-b / 2. - 9.} y={-h / 2. - 3.} width={b + 18.} height={h + 18.} rx={h / 2. + 9.} fill="#2B4A5E" opacity="0.14" />
            <rect x={-b / 2. - 9.} y={-h / 2. - 9.} width={b + 18.} height={h + 18.} rx={h / 2. + 9.} fill="#FFFDF6" />
            <rect x={-b / 2.} y={-h / 2.} width={b} height={h} rx={h / 2.} fill="#F6DB8C" />
            <text x={-b / 2. + 46.} y={0.35 * ts} font-family={typ} font-size={ts} font-weight={vikt} fill="#6B3A1E">{self.namn}</text>
        </g>)
    }

}

impl Video for Intro {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(if self.kort { KORT_LANGD } else { SLUT } as f32) }
    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from([
            // jingeln: resa-jingel-f (ElevenLabs Music, bara instrument, vald av Sanna 21/12: "f"); 1,3 dB starkare än C, så lite lägre
            AudioTrack::new("resa-jingel-f.m4a", Second(T_JINGEL as f32)..Second(SLUT as f32)).volume(0.48).fade_out(1.2),
            AudioTrack::new("krita-ritar-1.m4a", Second(T_RIT[0] as f32)..Second(T_RIT[0] as f32 + 2.5)).volume(0.45).fade_in(0.2).fade_out(0.4),
            AudioTrack::new("krita-ritar-1.m4a", Second(T_RIT[0] as f32 + 2.2)..Second(T_RIT[1] as f32)).volume(0.45).fade_in(0.3).fade_out(0.4),
            AudioTrack::new("buss-brum.m4a", Second(T_KOR[0] as f32 - 0.3)..Second(T_KOR[1] as f32 + 0.4)).volume(0.3).fade_in(0.4).fade_out(0.6),
            AudioTrack::new("leksakstut-2.m4a", Second(T_LAND as f32)..Eof).volume(0.4),
            AudioTrack::new("pop-2.m4a", Second(T_LAND as f32)..Eof).volume(0.3),
            AudioTrack::new("pop-2.m4a", Second(T_IKON as f32)..Eof).volume(0.7),
            AudioTrack::new("leksakstut-2.m4a", Second(T_TUT as f32)..Eof).volume(0.5),
            // bakgrundsljud (Sanna 21/12: "need more bg sounds for video"), under jingeln
            AudioTrack::new("savannljud-1.m4a", Second(0.)..Second(SLUT as f32)).offset(20.).volume(0.4).fade_in(0.3).fade_out(1.0),
            AudioTrack::new("hjul-rull.m4a", Second(T_KOR[0] as f32 - 0.1)..Second(T_KOR[1] as f32 + 0.2)).volume(0.22).fade_in(0.4).fade_out(0.5),
            AudioTrack::new("swoosh-1.m4a", Second(T_ZOOM[0] as f32 + 0.35)..Eof).volume(0.22).fade_in(0.2),
        ])
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let mut frame = frame;
        let t = frame.seconds() as f64;
        let (sc, kam) = self.stall(t);
        let bild = self.renderer.render(&sc, &kam);
        // en punkt på klotet (eller på ikonen) i bildens px
        let skarm = |nod: NodeId, p: Vec3| kam.project(sc.local_to_world(nod, p), WIDTH as f32, HEIGHT as f32).map_or([2100., 60.], |q| [q.x as f64, q.y as f64]);
        let pa_vag = |s: f32| skarm(self.klot, self.vag.p(s) * (1.004 + self.vag.mark(s, 0.02, 0.)));
        // kritan: in uppifrån höger, spetsen i vägens ände medan den ritar, sedan väntar den på fri yta till höger och flyger ut
        let tider = kr::Tider { inn: [T_RIT[0] - 0.45, T_RIT[0]], rit: T_RIT, vanta: [T_RIT[1], T_RIT[1] + 0.8], ut: [T_TUT + 0.1, T_TUT + 0.9] };
        let kritan = kr::krita_fas_fran(t, &tider, pa_vag(S_RIT0), pa_vag(self.s_krita(t)), pa_vag(self.slut), [1700., 330.], [2100., 60.])
            .map(|f| kr::krita_bild(ctx, f.x, f.y, f.v, 0.36));
        let (kritan, namn_pa) = if self.kort { (None, false) } else { (kritan, true) };
        if self.kort { let p = skarm(self.buss, vec3(-0.1, 0.2, 0.06)); println!("NALLEN {} {:.1} {:.1}", frame.index, p[0], p[1]); }   // irisens mitt
        let marke = if !namn_pa { Svgr::empty() } else { self.marke(&mut frame, ctx, t, skarm(self.ikon, vec3(0., KORT_H * 0.98, 0.))) };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74BDEE" /><stop offset="0.55" stop-color="#CDEAF8" /><stop offset="1" stop-color="#F2F8F4" /></linearGradient>
                <filter id="korn" x="0" y="0" width="1" height="1">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="5" />
                    <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 0.9" />
                </filter>
            </defs>
            // himlen: svag övertoning, djupare blå upptill och ljus, lite varm vid horisonten (Sanna 21/12: "add a bit of gradient subtle to intro sky")
            <rect width="1920" height="1080" fill="url(#himmel)" />
            <rect width="1920" height="1080" filter="url(#korn)" opacity="0.16" />
            <image href={bild.href()} x="0" y="0" width="1920" height="1080" />
            {marke}
            {Svgr::from(kritan)}
        </svg>)
    }
}
