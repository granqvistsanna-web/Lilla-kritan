//! 105 Blunda, blunda: världen, bildrutan, överlägget och ljudet. Allt i natten.js ordning; platserna och tiderna är desamma.
//! Bilderna läses ur repots assets (ROT); kritytorna, bokstäverna och nallens ansikte ur data/bilder (packa-upp.py).
//! Rendera (härifrån): bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../film/blunda-blunda.mp4
//! Titta: cargo run --release -- frame 12s,40s -o prov · cargo run --release -- preview
use crate::kanin::{ENHET, KBX, KH, Kanin, SITT};
use crate::lamm::{self, Lamm, Satt, form_d, oga};
use crate::ljus::*;
use crate::tider::*;
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::bild::{self, fokus, skarm, v};
use kritan::kamera::{Kam, Kamera, Skarpa, VyVal};
use kritan::kanel::{self, FOTTER, Ritning, Tillagg};
use kritan::klistermarke::{Marke, klistermarke};
use kritan::kritan_ritar::{Kritan, Ruta, Tider, Under, kontur};
use kritan::ljud::{self, Ljud};
use kritan::rigg::mjuk;
use kritan::sak::Sak;
use serde_json::json;
use std::f64::consts::PI;
use std::sync::Arc;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
const DIR: &str = env!("CARGO_MANIFEST_DIR");

// ---- var allt står ----
pub const SIDA: f64 = 0.075;
const LAX: f64 = 0.1; const LAZ: f64 = -0.6; const LADH: f64 = 1.96;
pub const BX: f64 = LAX - 0.27; pub const SZ: f64 = LAZ + 0.13; pub const KX: f64 = -0.72; pub const KZ: f64 = 0.02;
const LX: f64 = LAX + 0.275; const LZ: f64 = LAZ + 0.1; const LYX: f64 = LAX + 0.505; const MX: f64 = 1.3; const MY: f64 = 2.75;
const FX: f64 = 0.106; const FY: f64 = SIDA + 0.5; const FR: f64 = 0.105;
const SH: f64 = 0.3; pub const MADR: f64 = SIDA + 0.57 * SH; const FRAM: f64 = 0.48;
const SOVW: f64 = 0.44; const SOVH: f64 = SOVW * 1354. / 1853.; const SOVX: f64 = BX + 0.004; const SOVY: f64 = MADR - 0.055;
const NH: f64 = 0.15; const TH: f64 = 0.15; const MR: f64 = 0.42;
const NGREPP: [[f64; 2]; 2] = [[0.86, 0.66], [0.14, 0.66]];
const DX: f64 = 40.; const DY: f64 = 1.; const UT: f64 = 3.3;
const VB: (f64, f64, f64, f64) = (-400., -200., 1824., 1500.);
const TRE1: f64 = 128.9;
/// sovbildens px → världen
pub fn sovpunkt(x: f64, y: f64) -> Vec3 { p(SOVX + (x / 1853. - 0.5) * SOVW, SOVY + (1. - y / 1354.) * SOVH, SZ + 0.036) }

fn c(h: &str) -> Vec3 { kritan::ljus::hex(h).0 }
const HIMMEL: [[&str; 3]; 7] = [["#7CC0EC", "#FFDDAE", "#FFB56C"], ["#86A6E4", "#F9BDC0", "#FFA07A"], ["#6888D6", "#DDA5D0", "#F99C90"], ["#4A66BB", "#9F85C4", "#D489A4"], ["#364D9B", "#6A68AC", "#A077A6"], ["#293D83", "#465397", "#70669B"], ["#213472", "#354785", "#525C92"]];
const LJUS: [(&str, f64, &str, f64); 7] = [("#FFF6EA", 2.25, "#FFE2B4", 2.1), ("#FFEFE8", 2.2, "#FFCFAA", 1.75), ("#F8E8F4", 2.1, "#F8C4C0", 1.4), ("#E4DFF6", 1.95, "#DCC2E0", 1.15), ("#CCD0F2", 1.8, "#C0C5EA", 0.95), ("#BCC4EE", 1.65, "#B4C2EE", 0.85), ("#B0BAEC", 1.55, "#B4C2EE", 0.8)];
const STJ_P: [[f64; 3]; 11] = [[-1.6, 3.0, 1.], [-0.65, 3.55, 1.], [0.0, 3.1, 1.], [-2.3, 3.6, 1.], [2.2, 3.6, 1.], [-2.45, 2.85, 1.], [0.5, 3.9, 1.], [2.5, 2.95, 1.], [-1.7, 2.3, 1.6], [-0.9, 2.42, 1.6], [-0.1, 2.3, 1.6]];
const FLUGOR: [[f64; 3]; 5] = [[-0.98, 0.5, 0.12], [1.62, 0.62, 0.1], [-1.95, 0.72, 0.1], [2.35, 0.95, -0.4], [-2.7, 0.5, -0.3]];
const DSTJ: [[f64; 2]; 5] = [[-0.9, -0.02], [-0.66, 0.46], [0.02, 0.6], [0.66, 0.46], [0.9, -0.02]];
const DMANP: [[f64; 2]; 5] = [[-1.05, 0.52], [-0.66, 0.36], [-0.3, 0.66], [1.05, 0.62], [0.98, 0.1]];
const LAMPOR: [[f64; 2]; 3] = [[BX - 0.03, SIDA + 0.69], [FX, SIDA + 0.715], [LX + 0.1, SIDA + 0.69]];
/// sovbildens ögon i kod (samma mått som kod/uttryck.py; bågarna mätta i Flow-bilden): [ögats mitt], [bågens mitt, radier]
const SOVOGA: [([f64; 2], [f64; 4]); 2] = [([172., 862.], [172., 840., 49., 57.]), ([519., 896.], [519., 874., 54., 56.])];

/// ett stående kort med foten i pos (uppslag.js kort) och sin kontaktskugga
struct Kort { t: Arc<Texture>, g: Arc<Geometry>, pos: Vec3, skugga: Option<(Arc<Geometry>, Vec3)> }
fn stak(w: f64, h: f64, nx: usize, ny: usize) -> Geometry { ruta(w, h, nx, ny).translate(0., h as f32 / 2., 0.) }
fn liggande(w: f64, d: f64) -> Geometry { ruta(w, d, 1, 1).rotate_x(-std::f32::consts::FRAC_PI_2) }
impl Kort {
    fn ny(b: &Bild, h: f64, x: f64, z: f64, y: f64, skugga: bool, n: usize) -> Self {
        let w = b.bredd(h); let fb = (b.fot[1] - b.fot[0]) * w;
        Kort { t: b.t.clone(), g: Arc::new(stak(w, h, n, n)), pos: p(x, y, z),
            skugga: skugga.then(|| (Arc::new(liggande(fb * 1.35, (0.035 + fb * 0.22).min(0.09))), p(x + ((b.fot[0] + b.fot[1]) / 2. - 0.5) * w, SIDA + 0.0009, z + 0.004))) }
    }
}
struct Stjarna { x: f64, y: f64, k: f64, t: f64 }
struct Prick { x: f64, y: f64, r: f64, a: f64, f: f64, w: f64, d: f64 }
struct Bokstav { vit: Arc<Texture>, farg: Arc<Texture>, g: Arc<Geometry>, x: f64 }
/// skenens bilder
struct Sken { mane: Arc<Texture>, stjarna: Arc<Texture>, sma: Arc<Texture>, prick: Arc<Texture>, fonster: Arc<Texture>, lykta: Arc<Texture>, lykta2: Arc<Texture>, korn: Arc<Texture>, fluga: Arc<Texture> }

pub struct Natten {
    tk: Takt, kanin: Kanin, lamm: Lamm, pub ljud: Vec<Ljud>, renderer: Renderer, kr: Kritan<'static>,
    kam: Arc<Vec<(Kam, Skarpa)>>, plan: Vec<(f64, &'static str)>,
    himmel: Geometry, korn: Arc<Texture>, mark: (Arc<Texture>, Arc<Geometry>), kullar: Vec<(Arc<Texture>, Arc<Geometry>, Vec3, f64)>,
    solen: Arc<Texture>, moln: Vec<(Arc<Texture>, Arc<Geometry>, f64, f64, f64)>,
    stb: [Bild; 3], stjarnor: Vec<Stjarna>, sma: Vec<Prick>, sken: Sken, strimma: Arc<Texture>, strale: Arc<Texture>,
    saker: Vec<(Kort, f64, f64)>, lada: Kort, inne: (Arc<Geometry>, Vec3), golv: (Arc<Texture>, Arc<Geometry>), ho: Vec<Kort>, lykta: Kort, lyg: Vec3,
    fonster: Arc<Texture>, fonster_pos: Vec3, fonster_r: f64, ring: Arc<Texture>, skivor: [Arc<Geometry>; 2],
    sangen: Kort, sangfram: Arc<Geometry>, nalle_g: Arc<Geometry>, nalle_w: f64, sak: [Sak; 2],
    tacke: Kort, sov: Arc<Texture>, sov_g: Geometry, kskugga: Arc<Texture>, titel: Vec<Bokstav>, xg: f64,
    enhet: Arc<Geometry>, kanin_g: Arc<Geometry>, kanin_sk: Arc<Geometry>, lamm_g: Arc<Geometry>, lamm_sk: Arc<Geometry>,
    d: Drom, rit0: f64, klar: f64, iris0: f64, lnick: f64, somnar: f64, nickar: Vec<f64>,
}
/// drömmens tider: 16 slag, in nerifrån, ansiktet, förbi månen, det stora lugna hoppet, sjunker ner
struct Drom { d0: f64, d1: f64, nara: f64, mane: f64, fall: f64, hopp: f64, ner: f64 }

/// bilden är h hög i världen på djupet z, mitt i (x, y); kaninen är KH hög, så h 0,6 ger henne 65 %
fn rakt(x: f64, y: f64, z: f64, h: f64, upp: f64) -> kritan::kamera::Vy { ([x, SIDA + y + upp, z + h / 2. / (15f64).to_radians().tan()], [x, SIDA + y, z], 30.) }
fn djup(x: f64, y: f64, z0: f64, z: f64, fov: f64) -> kritan::kamera::Vy { ([x, y, z0], [x, y, z], fov) }
fn blur(n: &str) -> f64 {
    let ar = |l: &[&str]| l.iter().any(|s| n.contains(s));
    if ar(&["mane", "drom", "himlen", "tre", "solen", "titel"]) { 0. }
    else if ar(&["ogon", "ansikte", "face", "nalle", "arm", "lammnara", "lammsov"]) { 0.006 }
    else if ar(&["kanin", "lamm", "sang"]) || n == "ga" || n == "gaupp" { 0.004 } else { 0.0025 }
}
fn foljer(vy: &str) -> bool { vy == "ga" || vy == "gaupp" }

impl Natten {
    pub fn new() -> Self {
        let tk = Takt::las(); let o = &tk.ord;
        let (rit0, langd) = (tk.narmast(tk.refr[0].igen[1] + 0.35), tk.langd()); let klar = rit0 + 2.95;
        let kn = Kanin::ny(&tk, klar);
        let lamm = Lamm::ny(&format!("{DIR}/media"));
        let lnick = tk.narmast(45.4);
        let rq = |f: &str| format!("{ROT}/assets/rekvisita/{f}"); let pb = |f: &str| format!("{ROT}/produktion/three-rum/popupbok/bilder/{f}"); let db = |f: &str| format!("{DIR}/data/bilder/{f}.png");
        let hel = |f: &str| Bild::hel(&db(f)).t;

        // himlen: rutnätet får färg varje bildruta; kornet runt 1 (HMAT: 1 + (korn − 0,216) · 0,35), lagt linjärt i 0–1/1,05
        let korn = { let i = oppna(&db("korn")); let lin = |c: u8| { let c = c as f64 / 255.; if c <= 0.04045 { c / 12.92 } else { ((c + 0.055) / 1.055).powf(2.4) } };
            let q: Vec<u8> = i.pixels().flat_map(|x| { let v = ((1. + (lin(x[0]) - 0.216) * 0.35) / 1.05 * 255.).round() as u8; [v, v, v, 255] }).collect();
            Arc::new(Texture::from_rgba8(i.width(), i.height(), &q, false)) };
        let himmel = nat(26., 11., &delat(80), &delat(66), |x, y| [(2. * x).min(1.), y]);
        // marken: 18 × 8 m, bilden 3,2 × 2,5 m speglad; tätare rutor kring lyktan
        let (ru, rv) = (16. / 3.2, 8. / 2.5); let tat = |fran: f64, till: f64, n: usize| (0..=n).map(move |i| fran + (till - fran) * i as f64 / n as f64);
        let mut xs = vandlinjer(ru, 0.); xs.extend(tat((LYX - 1.5 + 9.) / 18., (LYX + 1.2 + 9.) / 18., 36));
        let mut ys: Vec<f64> = vandlinjer(rv, 0.).iter().map(|q| 1. - q).collect(); ys.extend(tat((LAZ - 0.6 - 1.1 + 4.) / 8., (LAZ + 1.7 - 1.1 + 4.) / 8., 30));
        for l in [&mut xs, &mut ys] { l.sort_by(f64::total_cmp); l.dedup_by(|a, b| (*a - *b).abs() < 1e-6); }
        let mark = nat(18., 8., &xs, &ys, |x, y| [spegel(ru * x), 1. - spegel(rv * (1. - y))]).rotate_x(-std::f32::consts::FRAC_PI_2).translate(0., SIDA as f32, 1.1);
        let kullar = [("kulle0", -3.1, 1.25, 5.2, 0.35, 0.34), ("kulle1", -2.4, 0.78, 4.2, 0.1, 0.18)].map(|(n, z, h, b, dx, dis)| { let r = 22. / b;
            (hel(n), Arc::new(nat(22., h, &vandlinjer(r, dx), &[0., 1.], |x, y| [spegel(r * x + dx), y])), p(0., SIDA + h / 2. - 0.02, z), dis) }).into();
        let m = [("moln-stor", 0.42, -5.3, 1.95), ("moln-mellan", 0.34, -1.15, 3.95), ("moln-liten", 0.24, 1.6, 3.4), ("moln-liten", 0.22, -4.6, 3.95)];
        let moln = m.iter().enumerate().map(|(i, &(n, h, x, y))| { let b = Bild::lad(&pb(&format!("{n}.png"))); (b.t.clone(), Arc::new(ruta(b.bredd(h), h, 1, 1)), x, y, if i % 2 == 1 { 1. } else { -1. }) }).collect();

        // stjärnorna: fem på "fler och fler", tre i refräng 2, tre på en, två, tre
        let (fler, igen) = (tk.slag_nr(o.fler[1]), tk.slag_nr(tk.refr[1].igen[0]));
        let stj_t = [o.stjarnorna, o.fler[0], o.fler[1], tk.sl(fler + 1), tk.sl(fler + 2), tk.sl(igen + 1), tk.sl(igen + 3), tk.sl(igen + 5), o.en, o.tva, o.tre];
        let stjarnor: Vec<Stjarna> = STJ_P.iter().zip(stj_t).map(|(&[x, y, k], t)| Stjarna { x, y, k, t }).collect();
        let mut sma: Vec<Prick> = vec![]; let br = |i: usize, a: f64, b: f64| (i as f64 * a + b) % 1.;
        for i in 0..2000 { if sma.len() >= 90 { break; }
            let (x, y) = (-6.2 + 12.4 * br(i, 0.6180339, 0.), 1.75 + 3.4 * br(i, 0.7548777, 0.31)); let nara = |a: f64, b: f64, r: f64| (x - a).hypot(y - b) < r;
            if nara(MX, MY, 0.6) || stjarnor.iter().any(|s| nara(s.x, s.y, 0.32)) || sma.iter().any(|s| nara(s.x, s.y, 0.34)) { continue; }
            sma.push(Prick { x, y, r: 0.022 + 0.022 * br(i, 0.37, 0.), a: 0.35 + 0.45 * br(i, 0.53, 0.), f: i as f64 * 2.3, w: 0.6 + 0.9 * br(i, 0.29, 0.), d: br(i, 0.41, 0.) }); }
        let sken = Sken { mane: sken_bild([255, 236, 180], 0.55, MJUKT), stjarna: sken_bild([255, 232, 160], 0.55, MJUKT), sma: sken_bild([238, 242, 255], 1., PRICK), prick: sken_bild([238, 242, 255], 0.9, PRICK),
            fonster: sken_bild([255, 205, 120], 0.6, MJUKT), lykta: sken_bild([255, 196, 110], 0.8, MJUKT), lykta2: sken_bild([255, 190, 110], 0.35, MJUKT), korn: sken_bild([235, 240, 255], 1., &[[0., 1.], [0.3, 0.7], [0.6, 0.12], [1., 0.]]),
            fluga: sken_bild([255, 238, 150], 1., &[[0., 1.], [0.1, 0.95], [0.2, 0.32], [0.5, 0.1], [1., 0.]]) };

        // sakerna på gården, ladan, höet, lyktan
        let b = |f: String| Bild::lad(&f);
        let (t1, t3, buske, vit, tuva) = (b(pb("trad-var-1.png")), b(pb("trad-var-3.png")), b(rq("blabarsbuske/cut/blabarsbuske.png")), b(rq("blomgrupper/cut/lag-gul.png")), b(rq("grastuvor/cut/tuva-bred.png")));
        let saker = [(&t1, 1.45, -2.75, -0.95, 0.008), (&t3, 1.1, 3.1, -1.25, 0.008), (&buske, 0.3, -3.6, -0.6, 0.008), (&vit, 0.14, -1.25, -0.25, 0.03), (&tuva, 0.07, -2.0, -0.15, 0.03), (&tuva, 0.06, 0.9, 0.42, 0.03), (&tuva, 0.06, 2.4, 0.2, 0.03), (&vit, 0.13, -2.35, -0.3, 0.03)]
            .iter().enumerate().map(|(i, &(b, h, x, z, vaj))| (Kort::ny(b, h, x, z, SIDA - 0.012 * h, true, 4), vaj, i as f64 * 1.7)).collect();
        let lb = b(rq("ladan-oppen/cut/ladan-oppen-v2.png")); let (ladw, lady) = (lb.bredd(LADH), SIDA - 0.075 * LADH);
        let mut lada = Kort::ny(&lb, LADH, LAX, LAZ, lady, true, 40);
        if let Some(s) = &mut lada.skugga { s.0 = Arc::new(ordna((*s.0).clone(), 0.012)); }   // ovanpå golvet
        let [ia, ib, ic, id] = [436. / 1745., 1311. / 1745., 766. / 1510., 1396. / 1510.];
        let inne = (Arc::new(nat((ib - ia) * ladw, (id - ic) * LADH, &delat(32), &delat(28), |x, y| [lerp(ia, ib, x), lerp(ic, id, y)])), p(LAX + ((ia + ib) / 2. - 0.5) * ladw, lady + (1. - (ic + id) / 2.) * LADH, LAZ + 0.002));
        let golv = ruta(1.22, 0.46, 30, 12).rotate_x(-std::f32::consts::FRAC_PI_2).translate((LAX + 0.006) as f32, (SIDA + 0.0006) as f32, (LAZ + 0.003 + 0.23) as f32);
        let hb = b(rq("hotuss/cut/hotuss.png"));
        let ho = (0..=7).flat_map(|i| { let u = i as f64 / 7. - 0.5; let kant = 1. - 0.5 * (2. * u).powi(4); [(-0.06, 0.14), (0.07, 0.11)].map(|(dz, h)| Kort::ny(&hb, h + 0.012 * ((i * 7) % 3) as f64, LX + u * 0.46, LZ + dz + 0.0025 * ((i * 5) % 4) as f64, SIDA - 0.05 - 0.04 * (1. - kant), false, 5)) }).collect();
        let lyb = b(format!("{ROT}/avsnitt/093-god-natt-bondgarden-i-boken/grind2/kort/lampan.png")); let lyh = 0.3; let lyw = lyb.bredd(lyh);
        let lyg = p(LYX + (655. / 854. - 0.5) * lyw, SIDA + (1. - 760. / 1455.) * lyh, LZ + 0.03);
        let fonster = { let (a, bb, cc) = ([255., 240., 184.], [255., 212., 122.], [242., 185., 92.]);
            let i = image::RgbaImage::from_fn(128, 128, |x, y| { let r = ((x as f64 + 0.5 - 64.).hypot(y as f64 + 0.5 - 64.) / 62.).min(1.); let (p, q, k) = if r < 0.8 { (a, bb, r / 0.8) } else { (bb, cc, (r - 0.8) / 0.2) };
                let v = |j: usize| lerp(p[j], q[j], k).round() as u8; image::Rgba([v(0), v(1), v(2), 255]) });
            Arc::new(Texture::from_rgba8(128, 128, i.as_raw(), true)) };

        // sängen, nallen, täcket, sovbilden
        let sb = b(rq("sangen/cut/sangen.png")); let sw = sb.bredd(SH);
        let sangen = Kort::ny(&sb, SH, BX, SZ, SIDA - 0.004, true, 12);
        let sangfram = nat(sw, SH * FRAM, &delat(12), &delat(6), |x, y| [x, 1. - FRAM * (1. - y)]).translate(0., (SH * FRAM / 2.) as f32, 0.);
        let nalle_w = NH * 773. / 777.;
        let (nw, nh) = image::image_dimensions(format!("{DIR}/media/nalle-i-handen.png")).map(|(a, b)| (a as f64, b as f64)).expect("nalle-i-handen.png");
        let sak = NGREPP.map(|g| { let mut s = Sak::bild("nalle-i-handen.png", nw, nh, [g[0] * nw, g[1] * nh], NH / ENHET / nh, 0.); s.folj = 0.25; s });
        let tb = b(rq("tacket/cut/tacket.png")); let tacke = Kort::ny(&tb, TH, 0., 0., 0., false, 10);
        let sov = Bild::hel(&format!("{ROT}/assets/karaktarer/kaninen-kanel/tacke/kanin-tacke-nalle-sov.png")).t;
        let kskugga = { let i = image::RgbaImage::from_fn(256, 128, |u, y| { let e = ((u as f64 - 127.5) / 127.).hypot((y as f64 - 63.5) / 63.);
            image::Rgba([34, 40, 52, (1.2 * 255. * (0.2 * mjuk(1. - e) + 0.16 * mjuk(1. - 1.7 * e))).round() as u8]) }); Arc::new(Texture::from_rgba8(256, 128, i.as_raw(), true)) };
        let scen: serde_json::Value = serde_json::from_str(include_str!("../data/scen.json")).expect("data/scen.json");
        let titel = scen["titel"].as_array().unwrap().iter().enumerate().map(|(i, b)| { let f = |n: &str| b[n].as_f64().unwrap();
            Bokstav { vit: hel(&format!("titel-{i}-vit")), farg: hel(&format!("titel-{i}-farg")), g: Arc::new(ruta(f("w"), f("h"), 1, 1).translate(0., f("y") as f32, 0.)), x: f("x") } }).collect();

        // drömmen
        let d0 = tk.narmast(tk.mellan[0]); let n0 = tk.slag_nr(d0); let dn = |n: usize| tk.sl(n0 + n);
        let d = Drom { d0, d1: dn(16), nara: dn(5), mane: dn(8), fall: dn(9), hopp: dn(12), ner: dn(14) };

        // kameran: raka klipp på slaget, alla vyer rakt framifrån
        let xg = kn.gick(5.8) + 0.1; let f3 = |q: Vec3| [q.x as f64, q.y as f64 - SIDA];
        let ls = |t: f64| lammet(&tk, lnick, t);
        let ([lsx, lsy], [lox, loy]) = (f3(lamm.punkt(&ls(40.), [300., 330.], SIDA)), f3(lamm.punkt(&ls(80.), [300., 330.], SIDA)));
        let ([a3x, a3y], [sax, say], [snx, sny]) = (f3(sovpunkt(560., 850.)), f3(sovpunkt(400., 800.)), f3(sovpunkt(890., 960.)));
        let nv = nvila();
        let mut k = Kamera::ny(blur, |_, _| 0., true);
        let vyer: Vec<(&'static str, kritan::kamera::Vy)> = vec![
            ("titel", djup(xg, 2.72, 2.4, -3.9, 30.)), ("ga", rakt(xg, 0.235, KZ, 0.63, 0.05)), ("gahel", rakt(kn.gick(10.6) + 1.12, 0.7, KZ, 1.95, 0.02)), ("gaupp", rakt(xg + 0.02, 0.23, KZ, 0.54, 0.02)),
            ("solen", rakt(SOLX, 0.98, -3.95, 2.3, 0.02)), ("himlen", djup(-0.3, 2.95, 2.4, -3.9, 30.)), ("tre", djup(-0.6, 2.42, 2.5, -3.85, 26.)), ("hus", rakt(0.62, 1.5, -0.8, 2.6, 0.02)), ("husnara", rakt(LAX - 0.05, 0.7, LAZ, 1.78, 0.02)),
            ("kanin", rakt(KX + 0.02, 0.215, KZ, 0.62, 0.02)), ("ogon", rakt(KX, 0.222, KZ, 0.165, 0.005)), ("kanin2", rakt(KX + 0.05, 0.25, KZ, 0.53, 0.02)), ("mane", djup(MX, MY, 0.8, -3.9, 15.)),
            ("par", rakt(-0.195, 0.3, KZ, 0.96, 0.02)), ("rita", rakt(-0.49, 0.255, KZ, 0.7, 0.02)), ("lamm", rakt(LX + 0.04, 0.2, LZ, 0.62, 0.02)), ("lammnara", rakt(lsx + 0.03, lsy + 0.02, LZ, 0.3, 0.02)), ("lammsov", rakt(lox + 0.05, loy + 0.05, LZ, 0.34, 0.02)),
            ("sang", rakt(-0.27, 0.28, SZ, 0.56, 0.02)), ("sangnara", rakt(-0.2, 0.31, SZ, 0.44, 0.02)), ("nallesov", rakt(nv.x as f64, nv.y as f64 - SIDA + 0.09, SZ, 0.2, 0.02)), ("sangface", rakt(sax + 0.03, say + 0.01, SZ, 0.29, 0.02)), ("sangarm", rakt(a3x, a3y, SZ, 0.33, 0.02)),
            ("sangnalle", rakt(snx + 0.026, sny - 0.003, SZ, 0.14, 0.02)), ("sanghalv", rakt(-0.27, 0.265, SZ, 0.52, 0.02)), ("sangstill", rakt(sax + 0.06, say + 0.03, SZ, 0.36, 0.02)), ("lykta", rakt(0.11, 0.285, SZ, 0.72, 0.02)),
            ("inne", rakt(LAX, 0.4, SZ, 0.9, 0.02)), ("natt", rakt(0.25, 1.12, LAZ, 2.95, 0.02)), ("natthimmel", rakt(0., 3.25, -3.85, 3.05, 0.)), ("ansikte", rakt(a3x, a3y, SZ, 0.34, 0.02)),
            ("drom", djup(DX, DY + 0.13, 2.42, 0., 30.)), ("dromnara", djup(DX + sax - BX + 0.05, DY - 0.2 + say + 0.02, 0.72, 0., 30.)), ("drommane", djup(DX, DY + 0.1, 2.8, 0., 30.))];
        for (n, vy) in vyer { k.lagg(n, move |_| vy); }
        let rader: [(f64, f64, &'static str); 51] = [(0., 0., "titel"), (UT, 2.5, "ga"), (9.33, 0., "gahel"), (11.68, 0., "ga"), (14.85, 0., "solen"), (17.18, 0., "ga"), (19.52, 0., "himlen"), (22.6, 0., "gaupp"), (24.9, 0., "hus"), (28.0, 0., "kanin"), (31.08, 0., "husnara"), (34.99, 0., "par"),
            // refräng 1, ute i skymningen
            (37.29, 0., "ogon"), (40.4, 0., "mane"), (43.46, 0., "par"), (47.32, 0., "lammnara"), (49.59, 0., "mane"), (54.2, 0., "kanin2"), (58.08, 0., "hus"), (59.66, 0., "rita"),
            // vers 2: lammet, sängen, nallen
            (63.52, 0., "lamm"), (66.59, 0., "lammsov"), (68.12, 0., "rita"), (71.98, 0., "sang"), (73.5, 0., "sangnara"), (78.87, 0., "nallesov"), (80.39, 0., "sang"), (83.46, 0., "sangarm"),
            // refräng 2, inne i ladan
            (86.61, 0., "sangface"), (89.72, 0., "sangnalle"), (92.76, 0., "mane"), (95.85, 0., "lykta"), (98.91, 0., "lammsov"), (103.51, 0., "sanghalv"), (106.61, 0., "inne"),
            // drömmen, de tre stjärnorna
            (d.d0, 0., "drom"), (d.nara, 0., "dromnara"), (d.mane, 0., "drommane"), (d.d1, 0., "sanghalv"), (123.7, 0., "tre"), (129.13, 0., "inne"), (132.23, 0., "sangstill"),
            // refräng 3, hela gården, och utklangen
            (136.25, 0., "mane"), (141.03, 0., "inne"), (141.8, 4.2, "natt"), (146.43, 0., "mane"), (149.49, 0., "natthimmel"), (153.48, 0., "natt"), (156.6, 0., "mane"), (160.42, 0., "inne"), (163.53, 4.0, "ansikte")];
        let plan: Vec<(f64, &'static str)> = rader.iter().map(|&(t, g, n)| (if t > 0. && g == 0. { tk.narmast(t) } else { t }, n)).collect();
        for (&(t, n), r) in plan.iter().zip(&rader) { if r.1 > 0. { k.glid(t, r.1, n, None); } else { k.vy(t, n, None, VyVal::default()); rakt_fram(&mut k); } }
        rakt_fram(&mut k);
        k.plan(langd);
        // kameran per bildruta (Kamera håller closures och är inte Sync); i "ga" och "gaupp" går den med henne
        let kam: Arc<Vec<(Kam, Skarpa)>> = Arc::new((0..=(langd * FPS as f64).ceil() as usize).map(|i| { let t = i as f64 / FPS as f64; let (mut a, mut s) = (k.vid(t), k.aktiv(t));
            let (t0, vy) = plan[plan.iter().rposition(|q| q.0 <= t).unwrap_or(0)];
            if foljer(vy) { let dx = (kn.gick(t) - kn.gick(5.8)) * if t0 < 5. { mjuk((t - t0) / 2.5) } else { 1. }; a.pos[0] += dx; a.mal[0] += dx; s.mal[0] += dx; }
            (a, s) }).collect());

        // kritan ritar sängen mellan refräng 1 och vers 2; ljust underlag, så att linjen syns mot höet
        let mut kr: Kritan<'static> = Kritan::new(); let r: Ruta = serde_json::from_value(scen["ruta"].clone()).expect("ruta"); let kam2 = kam.clone();
        let affin = move |t: f64| -> [f64; 6] { let cam = kamera_vid(&kam2, t); let varld = |ix: f64, iy: f64| skarm(&cam, p(BX + sw * ((ix - r.ox) / r.w - 0.5), SIDA - 0.004 + SH * (1. - (iy - r.oy) / r.h), SZ));
            let (cx, cy, d) = (r.W / 2., r.H / 2., r.W / 4.); let ([x0, y0], [x1, y1], [x2, y2]) = (varld(cx, cy), varld(cx + d, cy), varld(cx, cy + d));
            let (a, b, c, e) = ((x1 - x0) / d, (y1 - y0) / d, (x2 - x0) / d, (y2 - y0) / d); [a, b, c, e, x0 - a * cx - c * cy, y0 - b * cx - e * cy] };
        kr.teckning("sangen", "sangen.png", &kontur(&std::fs::read_to_string(rq("sangen/cut/sangen-kontur.json")).expect("sangen-kontur.json")), r, affin,
            Tider { inn: [rit0, rit0 + 0.35], rit: [rit0 + 0.35, rit0 + 2.55], vanta: [rit0 + 2.6, rit0 + 3.], ut: [rit0 + 3., rit0 + 3.7] }, [rit0 + 2.6, klar], [150., -230.], scen["linje"].as_str().unwrap());
        if let Some(d) = kr.rit.last_mut() { d.under = Some(Under { farg: "#FFF3D2".into(), k: 2.4, op: 0.75, blur: 0.3 }); d.bred = 1.15; }

        // ljudet: sången oförändrad (vol 2,375 · 0,4 / 0,95 = 1) och få, svaga effekter på handlingen
        let e = |f: &str, t: f64, vol: f64| json!({ "t": t, "fil": format!("assets/ljud/effekter/{f}.m4a"), "vol": vol });
        let mut lj = vec![json!({ "t": 0, "fil": "avsnitt/105-blunda-blunda/sang.m4a", "vol": 2.375 }), json!({ "t": 0, "fil": "assets/ljud/effekter/syrsor-slinga/syrsor-slinga-1.m4a", "vol": 0.06, "langd": langd, "loop": true, "fadeIn": 1., "fade": 2. }), e("swoosh/swoosh-1", UT, 0.35)];
        lj.extend(stjarnor.iter().enumerate().map(|(i, s)| e("glimt/glimt-1", s.t - 0.03, if i >= 8 { 0.35 } else { 0.2 })));
        lj.push(e("lampa-klick/lampa-klick-1", o.ljus - 0.05, 0.4)); lj.extend(kn.skutt.iter().map(|s| e("landa-mjuk/landa-mjuk-1", s[1] - 0.13, 0.3))); lj.push(e("glimt/glimt-1", klar, 0.3));
        lj.push(json!({ "t": rit0 + 0.35, "fil": "assets/ljud/effekter/krita-ritar/krita-ritar-1.m4a", "vol": 1.2, "langd": 2.5, "loop": true, "fade": 0.4 }));

        let refr = |i: usize, j: usize| tk.refr[i].godnatt[j];
        let nickar = [refr(0, 0), 58.15, refr(1, 0), refr(1, 1), refr(2, 0), refr(2, 1), refr(2, 1) + 1.9].map(|a| a - 0.15).into();
        let enhet = Arc::new(ruta(2., 2., 1, 1)); let [lw, lh] = Lamm::matt(); let [lmx, lmy] = lamm.mitt();
        Natten { ljud: ljud::las(&serde_json::Value::Array(lj).to_string(), ROT), renderer: bild::renderer(), kr, kam, plan, himmel, korn, mark: (hel("mark"), Arc::new(mark)), kullar,
            solen: b(pb("sol-bok-skiva.png")).t, moln, stb: ["a", "b", "c"].map(|n| b(rq(&format!("stjarna-gul/cut/stjarna-v2-{n}.png")))), stjarnor, sma, sken, strimma: hel("strimma"), strale: hel("strale"),
            saker, lada, inne, golv: (hel("golv"), Arc::new(ordna(golv, -0.22))), ho, lykta: Kort::ny(&lyb, lyh, LYX, LZ + 0.02, SIDA - 0.004, true, 6), lyg,
            fonster, fonster_pos: p(LAX + 0.005 * ladw, lady + (1. - 0.304) * LADH, LAZ + 0.004), fonster_r: 0.053 * ladw, ring: hel("ring"), skivor: [FR + 0.017, FR].map(|r| Arc::new(Geometry::circle(r as f32, 64))),
            sangen, sangfram: Arc::new(sangfram), nalle_g: Arc::new(stak(nalle_w, NH, 4, 4)), nalle_w, sak, tacke, sov, sov_g: ruta(SOVW, SOVH, 28, 20), kskugga, titel, xg, enhet,
            kanin_g: Arc::new(ruta(VB.2 * ENHET, VB.3 * ENHET, 16, 12).translate(((VB.0 + VB.2 / 2. - 512.) * ENHET) as f32, ((FOTTER - (VB.1 + VB.3 / 2.)) * ENHET) as f32, 0.)), kanin_sk: Arc::new(liggande(0.22, 0.065)),
            lamm_g: Arc::new(ruta(lw, lh, 10, 10).translate(lmx as f32, lmy as f32, 0.)), lamm_sk: Arc::new(liggande(lamm::HOJD * 1.25, lamm::HOJD * 0.36)),
            d, rit0, klar, iris0: langd - 2.35, lnick, somnar: o.still - 0.2, nickar, kanin: kn, lamm, tk }
    }

    fn nalle_lage(&self, t: f64) -> Lage {
        let (tk, o) = (&self.tk, &self.tk.ord); let nw = self.nalle_w;
        let r = &self.kanin.rigg; let [hx, hy] = r.tass(1, r.hojd(1, r.neutral().armar[1] + 10.));   // där den satt i handen
        let nv = nvila(); let fran = p(KBX + (hx - 512.) * ENHET + (0.5 - NGREPP[1][0]) * nw, MADR - SITT + (FOTTER - hy) * ENHET - (1. - NGREPP[1][1]) * NH, nv.z as f64);
        let (e, b, mal) = (mjuk((t - o.nallen + 0.35) / 0.95), self.kanin.baddad(t), sovpunkt(920., 1300.));
        let tryck: f64 = self.kanin.klapp.iter().map(|a| bage(t, a - 0.18, 0.6)).sum();
        let mut q = blanda(fran, nv, e); q.y += (0.016 * (PI * e).sin()) as f32;
        q.x = lerp(q.x as f64, mal.x as f64, b) as f32; q.y = lerp(q.y as f64, mal.y as f64, b) as f32; if b > 0.08 { q.z = (SZ + 0.034) as f32; }   // framför täcket när det dras upp
        let s = lerp(1., 0.9, b);
        Lage { pos: q, rot: (0.04 * (PI * tk.takt(t)).sin() * (1. - e) - 0.05 * e * (1. - b) + 0.12 * b) as f32, skala: [(s * (1. + 0.02 * tryck)) as f32, (s * (1. - 0.035 * tryck + 0.008 * tk.v4(t, 0.))) as f32] }
    }
    /// sovbilden lever genom att bilden böjs mjukt i ett rutnät: täcket andas, huvudet lutar, ett öra rycker till, och hon kramar nallen
    fn sovform(&self, t: f64) -> Geometry {
        let tk = &self.tk; let o = &tk.ord;
        let luta = if t < self.somnar { 3.4 * tk.lutar(t) } else { 0. }; let kram: f64 = [o.arm - 0.2, tk.narmast(168.4)].iter().map(|a| bump(*a, a + 1.5, t, 0.5)).sum(); let ora = ryck(t, &[96.9, 108.9, 114.9, 144.6, 162.0]);
        let (a, andas) = ((luta + 0.5 * tk.v4(t, -0.1)).to_radians(), tk.v4(t, 0.));
        let gauss = |x: f64, y: f64, cx: f64, cy: f64, r: f64| (-((x - cx).powi(2) + (y - cy).powi(2)) / (2. * r * r)).exp();
        let mut g = self.sov_g.clone();
        for q in &mut g.positions { let (x, y) = ((q.x as f64 / SOVW + 0.5) * 1853., (0.5 - q.y as f64 / SOVH) * 1354.);
            let (w, dx, dy) = ((1. - mjuk((x - 650. - (1354. - y) * 0.45) / 300.)) * a, x - 420., y - 1230.); let (oo, k, h) = (ora * gauss(x, y, 1010., 170., 190.), kram * gauss(x, y, 900., 950., 200.), kram * gauss(x, y, 420., 900., 300.));
            let (nx, ny) = (x - dy * w + 34. * oo - 30. * k + 14. * h, y + dx * w + 20. * oo - 12. * k - 20. * andas * gauss(x, y, 1300., 420., 420.) * k01((1300. - y) / 500.));
            *q = p((nx / 1853. - 0.5) * SOVW, (1. - ny / 1354.) * SOVH, 0.); }
        g.update_bounds(); g
    }
    /// sovbilden med ögonen: vaken 83,5–108,2 och 122,3–132,4 (glada bågar 83,5–86, på god natt och 131–132,4, tittar upp från 122,6), annars Flow-bilden som blundar
    fn sovbild(&self, ctx: &FFramesContext<'_, '_>, t: f64) -> Arc<Texture> {
        let vaken = lucka(t, 83.55, 0.4, 108.2, 0.6).max(lucka(t, 122.25, 0.5, 132.4, 0.6));
        let glad = (1. - mjuk((t - 86.) / 0.4)).max(self.tk.godnatt(t)).max(mjuk((t - 131.) / 0.4));
        let slutna = (1. - vaken).max(self.tk.blundar(t)).max(blink(t, 1.7) * (1. - glad));
        let Some(im) = ctx.get_image("kanin-sov-utan-ogon.png").filter(|_| slutna < 0.999) else { return self.sov.clone() };
        let upp = mjuk((t - 122.6) / 0.5); let f = "#2A1D1A";
        let ogon: Vec<Svgr<'_>> = SOVOGA.iter().map(|&([x, y], b)| { let k = slutna; let (x1, y1) = (x + 9. * upp, y + 4. - 20. * upp);
            // de öppna ögonen blir glada bågar, och det blir den blundande bågen: tre former, två blandningar
            if glad > 0.001 && k < 0.001 { oga([x1, y1, 31., 44.], [x, y + 14., 38., 32.], [195., 345.], glad, 16., f, [lerp(-11., 8., upp), lerp(-23., -26., upp), lerp(11., 12., upp)]) }
            else if glad > 0.5 { svgr!(<path d={glad_till_sov(x, y, b, k)} fill="none" stroke={f} stroke-width="16" stroke-linecap="round" stroke-linejoin="round" />) }
            else { oga([x1, y1, 31., 44.], b, [180., 0.], k, 15.5, f, [lerp(-11., 8., upp), lerp(-23., -26., upp), lerp(11., 12., upp)]) } }).collect();
        ctx.render_svgr(svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1853 1354" width="1853" height="1354"><image href={im.href()} width="1853" height="1354" />{ogon}</svg>), 1853, 1354).map_or_else(|| self.sov.clone(), |i| Arc::new(Texture::from_image(&i)))
    }
    /// nallen i sängen, ansiktet i kod (026): blundar k 0–1
    fn nallebild(&self, ctx: &FFramesContext<'_, '_>, k: f64) -> Option<Arc<Texture>> {
        let im = ctx.get_image("nalle-utan-ansikte.png")?;
        let ogon: Vec<Svgr<'_>> = [352., 498.].iter().map(|&x| oga([x, 246., 20., 27.], [x, 246., 20., 9.], [180., 0.], k, 9., "#140c08", [-6., -10., 7.5])).collect();
        ctx.render_svgr(svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="38 41 773 777" width="773" height="777"><image href={im.href()} width="848" height="856" />
            <ellipse cx="425" cy="314" rx="70" ry="52" fill="#F1DFC1" /><ellipse cx="425" cy="300" rx="20" ry="14" fill="#3a1d12" />
            <path d="M425 312 V326 M403 332 Q414 344 425 334 Q436 344 447 332" fill="none" stroke="#3a2a22" stroke-width="6" stroke-linecap="round" />
            <ellipse cx="306" cy="304" rx="28" ry="17" fill="#ec8f96" opacity="0.8" /><ellipse cx="544" cy="304" rx="28" ry="17" fill="#ec8f96" opacity="0.8" />{ogon}</svg>), 773, 777).map(|i| Arc::new(Texture::from_image(&i)))
    }
    /// månen med ansiktet: ögonen glider mellan öppna (blund 0) och blundande bågar (1), munnen mellan leendet och gäspningen
    fn manen<'a>(&self, ctx: &FFramesContext<'a, '_>, blund: f64, le: f64, gap: f64) -> Option<Arc<Texture>> {
        let im = ctx.get_image("manen.png")?; let f = "#5A3A22";
        let ogon: Vec<Svgr<'a>> = [196., 300.].iter().map(|&x| oga([x, 222., 17., 21.], [x, 214., 24., 24.], [153., 27.], blund, 13., f, [-6., -9., 6.5])).collect();
        let (r, g) = (30. + 12. * le, mjuk(gap / 0.4));
        let mun = svgr!(<path d={form_d([250., 284. + 12. * gap, 14. + 14. * gap, 4. + 34. * gap], [250., 262., r, r], [144. + 10.8 * le, 36. - 10.8 * le], 1. - g)} fill="#7A3A2A" fill-opacity={g} stroke={if g > 0.5 { "#7A3A2A" } else { f }} stroke-width={12. - 4. * g} stroke-linecap="round" stroke-linejoin="round" />);
        ctx.render_svgr(svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1024" height="1024"><image href={im.href()} width="512" height="512" preserveAspectRatio="none" />
            {ogon}<ellipse cx="166" cy="272" rx="26" ry="17" fill="#F08C82" opacity="0.45" /><ellipse cx="334" cy="272" rx="26" ry="17" fill="#F08C82" opacity="0.45" />{mun}</svg>), 1024, 1024).map(|i| Arc::new(Texture::from_image(&i)))
    }

    fn rendera<'a>(&'a self, ctx: &FFramesContext<'a, '_>, t: f64) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let (tk, o) = (&self.tk, &self.tk.ord);
        let vy = self.plan[self.plan.iter().rposition(|q| q.0 <= t).unwrap_or(0)].1;
        let (kam, sk) = self.kam[((t * FPS as f64).round() as usize).min(self.kam.len() - 1)]; let cam = kamera_vid(&self.kam, t);
        let (pos, vit, x) = (v(kam.pos), Vec3::ONE, tk.takt(t)); let mut s = Scene::new();
        let olyst = |m: &Arc<Texture>, f: Vec3| { let mut a = urklipp(m); a.color = Rgb(f); a };
        let sken = |s: &mut Scene, m: &Arc<Texture>, q: Vec3, r: f64, op: f64| if op > 0.003 { s.add(nod(&self.enhet, Material::unlit(Rgb::WHITE).map(m.clone()).additive().opacity(op as f32), &Lage { pos: q, rot: 0., skala: [r as f32; 2] })); };
        let skugga = |s: &mut Scene, g: &Arc<Geometry>, q: Vec3, k: f64| { s.add(nod(g, Material::unlit(Rgb::WHITE).map(self.kskugga.clone()).transparent(), &Lage { pos: q, rot: 0., skala: [k as f32; 2] })); };
        let faller = |s: &mut Scene, t0: f64, d: f64, a: [f64; 2], b: [f64; 2], z: f64| { let u = (t - t0) / d; if u > 0. && u < 1. { let e = mjuk(u);
            s.add(nod(&self.enhet, Material::unlit(Rgb::WHITE).map(self.strimma.clone()).additive().opacity((PI * u).sin() as f32), &Lage { pos: p(lerp(a[0], b[0], e), lerp(a[1], b[1], e), z), rot: (b[1] - a[1]).atan2(b[0] - a[0]) as f32, skala: [0.5, 0.0625] })); } };

        // ---- nattens steg: himlen, ljuset, nattljuset över gården ----
        let st = steg(t); let i = (st.floor() as usize).min(5); let q = st - i as f64;
        let [ha, hb, hc] = std::array::from_fn(|j| blanda(c(HIMMEL[i][j]), c(HIMMEL[i + 1][j]), q));
        let (l0, l1) = (LJUS[i], LJUS[i + 1]); let hemi = blanda(c(l0.0), c(l1.0), q) * lerp(l0.1, l1.1, q) as f32;
        let nk = k01((st - 0.8) / 5.).powf(0.8); let natt = |f: &str| blanda(vit, c(f), nk);
        let tand = (0.55 * k01(t / 2.)).max(k01(st - 0.8)); let ner = 1. - 0.42 * mjuk((t - o.ljus) / 0.9) - 0.36 * mjuk((t - o.still) / 2.5); let fl = 1. + 0.07 * tk.v4(t, 0.1);
        let lj = Ljus { himmel: hemi, mark: hemi * 0.72, sol: blanda(c(l0.2), c(l1.2), q) * lerp(l0.3, l1.3, q) as f32, lykta: c("#FFB872") * (1.15 * tand * tand * ner * fl) as f32, lykta_pos: self.lyg + vec3(-0.2, 0.15, 0.3) };
        let tvatt = Yta::ny(natt("#6474B8"));

        // drömmen är sin egen värld, långt bort
        let drom = t >= self.d.d0 && t < self.d.d1;
        // månens dans: en mjuk våg över fyra slag; nicken är en långsam dipp över två slag och vridningen följer efter
        let (gn, sista) = (tk.godnatt(t), tk.refr[2].igen[1] - 0.6); let nick = |sen: f64| self.nickar.iter().map(|a| bage(t, a + sen, 1.75).powi(2)).sum::<f64>();
        let lugn = 1. - 0.6 * mjuk((t - sista) / 3.); let mgasp = tk.refr[2].igen[0] - 0.45; let gap = bump(mgasp, mgasp + 2., t, 0.6);
        let (vag, vrid, dipp) = (tk.v4(t, 0.) * lugn, 0.075 * tk.v4(t, -0.09) * lugn + 0.13 * tk.lutar(t) - 0.09 * nick(0.18), nick(0.));
        let (upp, lys) = (mjuk((t - o.manen + 1.) / 2.), mjuk((t - o.lyser) / 1.2));
        let mane = if upp > 0.01 { self.manen(ctx, tk.blundar(t).max(mjuk((t - sista) / 0.9)).max(mjuk(gap / 0.7)).max(blink(t, 0.6)), gn, gap) } else { None };
        let manbild = |op: f64| mane.as_ref().map(|m| { let mut a = Material::unlit(Rgb(blanda(c("#C9C0D6"), vit, 0.4 + 0.6 * lys))).map(m.clone()).transparent(); a.opacity = op as f32; a });

        let mut fig = None; let kl = (t < self.kanin.sov0).then(|| self.kanin.laget(tk, t));
        if drom {
            self.drommen(ctx, &mut s, &lj, t, x, manbild(1.)); faller(&mut s, self.d.fall, 2.2, [DX - 1.15, DY + 0.92], [DX + 0.15, DY + 0.35], -0.6);
        } else {
            // himlen
            let ned = mjuk((t - o.ner + 0.75) / 2.3); let folj = foljer(vy) || vy == "titel";
            let solen = p(if folj { kam.pos[0] + 0.62 } else if vy == "gahel" { -1.05 } else { SOLX }, if folj { 1.12 } else { 1.3 } - 1.75 * ned, -3.95); let solk = 1. - 0.6 * ned - 0.4 * k01(st - 1.);
            let mut h = self.himmel.clone(); let ss = |a: f64, b: f64, x: f64| mjuk((x - a) / (b - a)); let skenf = c("#FFE08A");
            h.colors = h.positions.iter().map(|q| { let (wx, wy) = (q.x as f64, q.y as f64 + 3.5); let hh = (wy - 0.75) / 3.6; let f = blanda(blanda(hc, hb, ss(0., 0.34, hh)), ha, ss(0.26, 1., hh));
                let d = ((wx - solen.x as f64) * 0.62).hypot(wy - solen.y as f64); blanda(f, skenf, solk * (0.75 * (-d * d * 0.9).exp() + 0.25 * (-d * 0.9).exp())).extend(1.) }).collect();
            s.add(Node::mesh(h, Material::unlit(Rgb(Vec3::splat(1.05))).map(self.korn.clone())).at(0., 3.5, -4.2));
            if solen.y > -0.6 { s.add(nod(&self.enhet, olyst(&self.solen, blanda(c("#FFE2A8"), c("#FF9A5C"), 0.25 + 0.75 * ned)), &Lage { pos: solen, rot: 0., skala: [0.575; 2] })); }
            let mo = 1. - k01((st - 1.4) / 1.4);
            if mo > 0.01 { for (i, (m, g, x0, y, f)) in self.moln.iter().enumerate() { let mut a = Material::unlit(Rgb(blanda(vit, hc, 0.35 + 0.1 * st) * (1. - 0.055 * st) as f32)).map(m.clone()).transparent(); a.opacity = mo as f32;
                s.add(nod(g, a, &p(x0 + f * 0.003 * t, *y, -4.08 - 0.004 * i as f64).into())); } }
            for q in &self.sma { let e = k01((st - 2.4 - 2. * q.d) / 1.2); sken(&mut s, &self.sken.sma, p(q.x, q.y, -4.), q.r, e * q.a * (0.65 + 0.35 * (t * q.w + q.f).sin())); }
            if let Some(m) = manbild(upp) { let mp = p(MX + 0.055 * vag, MY - 1.1 * (1. - upp) + 0.022 * (PI * x - 0.5).sin() * lugn - 0.075 * dipp, -3.9);
                sken(&mut s, &self.sken.mane, mp - vec3(0., 0., 0.01), 1.15, upp * (0.15 + 0.6 * lys) * (1. + 0.08 * tk.v4(t, 0.2)) * (1. - 0.3 * mjuk((t - sista) / 3.)));
                s.add(nod(&self.enhet, m, &Lage { pos: mp, rot: vrid as f32, skala: [(MR * (1. + 0.04 * gn)) as f32; 2] })); }
            self.stjarnorna(&mut s, t, &olyst, &sken); faller(&mut s, tk.narmast(151.9), 2., [-1.9, 4.25], [0.35, 3.05], -3.84);
            if t < UT + 1. { self.titeln(&mut s, t); }

            // marken, kullarna, sakerna, ladan
            s.add(belyst(&lj, &self.mark.1, Material::unlit(Rgb::WHITE).map(self.mark.0.clone()), &Vec3::ZERO.into(), tvatt));
            for (m, g, q, dis) in &self.kullar { s.add(belyst(&lj, g, urklipp(m), &(*q).into(), Yta { dis: hc * (dis * (1. - 0.55 * nk)) as f32, ..tvatt })); }
            let kort = |s: &mut Scene, k: &Kort, rot: f64, y: Yta| { s.add(belyst(&lj, &k.g, urklipp(&k.t), &Lage { pos: k.pos, rot: rot as f32, skala: [1.; 2] }, y)); if let Some((g, q)) = &k.skugga { skugga(s, g, *q, 1.); } };
            for (k, vaj, f) in &self.saker { kort(&mut s, k, vaj * (2. * PI * t / 4.6 + f).sin(), tvatt); }
            kort(&mut s, &self.lada, 0., tvatt);
            s.add(belyst(&lj, &self.inne.0, urklipp(&self.lada.t), &self.inne.1.into(), Yta::ny(natt("#7F75AB"))));
            s.add(belyst(&lj, &self.golv.1, Material::unlit(Rgb::WHITE).map(self.golv.0.clone()).transparent(), &Vec3::ZERO.into(), Yta::ny(natt("#877CAE"))));
            let fo = tand * (1. - mjuk((t - o.ljus) / 0.5));
            if fo > 0.01 { let mut a = Material::unlit(Rgb::WHITE).map(self.fonster.clone()).transparent(); a.opacity = fo as f32; let k = (self.fonster_r / FR) as f32;
                s.add(nod(&self.skivor[1], a, &Lage { pos: self.fonster_pos, rot: 0., skala: [k, 1.04 * k] })); sken(&mut s, &self.sken.fonster, self.fonster_pos + vec3(0., 0., 0.006), 0.5, fo); }
            // det runda fönstret: samma himmel som ute, men ingen måne (Sanna 2026-12-22: den syns på himlen, två blir fel)
            // när månstrålen lyser (från 86,6 s, ett klipp) står fönstret framför den, skalat mot kameran, så att strålen börjar vid ramen
            let k = if t > 86.5 { (pos.z as f64 - SZ - 0.055) / (pos.z as f64 - LAZ - 0.005) } else { 1. } as f32;
            let i_fonster = |a: f64, b: f64, z: f64| (p(FX + a, FY + b, LAZ + 0.005) - pos) * k + pos + p(0., 0., z); let lage = |q: Vec3| Lage { pos: q, rot: 0., skala: [k; 2] };
            s.add(belyst(&lj, &self.skivor[0], urklipp(&self.ring), &lage(i_fonster(0., 0., 0.)), Yta::ny(natt("#B9BCE6"))));
            let mut glas = Material::unlit(Rgb(blanda(ha, hb, 0.35))).transparent(); glas.depth_write = true; s.add(nod(&self.skivor[1], glas, &lage(i_fonster(0., 0., 0.001))));
            for (i, [a, b]) in [[-0.045, 0.05], [0.05, 0.03], [0.012, -0.012], [-0.052, -0.035], [0.035, -0.06]].into_iter().enumerate() { sken(&mut s, &self.sken.prick, i_fonster(a, b, 0.0015), 0.007 * k as f64, k01(st - 2.6 - 0.2 * i as f64) * (0.7 + 0.3 * tk.v4(t, i as f64 * 0.2))); }
            for k in &self.ho { kort(&mut s, k, 0., Yta::ny(vit)); }
            kort(&mut s, &self.lykta, 0., Yta::ny(vit));
            for (m, r) in [(&self.sken.lykta, 0.32), (&self.sken.lykta2, 0.75)] { sken(&mut s, m, self.lyg, r, 0.9 * tand * ner * fl); }
            // månstrålen med några få krit-gnistor, och eldflugorna
            let sr = 0.24 * mjuk((t - 87.) / 4.) + 0.27 * mjuk((t - 136.) / 3.);
            if sr > 0.01 { s.add(nod(&self.enhet, Material::unlit(Rgb::WHITE).map(self.strale.clone()).additive().opacity((sr * (0.62 + 0.06 * tk.v4(t, 0.3))) as f32), &Lage { pos: p(FX - 0.225, FY - 0.16, SZ + 0.05), rot: 0., skala: [0.31, 0.25] })); }
            if sr > 0.2 { for i in 0..5 { let i = i as f64; let u = (t / (9. + i) + i * 0.37) % 1.; sken(&mut s, &self.sken.korn, p(lerp(FX - 0.06, FX - 0.36, u) + 0.05 * (i * 2.4 + u * 3.).sin(), lerp(FY - 0.03, FY - 0.29, u) + 0.03 * (i * 1.7).cos(), SZ + 0.06), 0.0065, (PI * u).sin() * (0.35 + sr)); } }
            for (i, &[x, y, z]) in FLUGOR.iter().enumerate() { let (en, i) = (i == 0, i as f64); let v = 0.11 * t + i * 1.9; let (inn, forbi) = if en { (mjuk((t - 95.4) / 4.6), bump(163.2, 170.2, t, 2.2)) } else { (0., 0.) }; let e = k01((t - 25.6 - 0.8 * i) / 1.5);
                sken(&mut s, &self.sken.fluga, p(lerp(x, FX + 0.13, inn) - 0.24 * forbi + (0.13 - 0.08 * inn) * (2. * v).sin(), lerp(y, FY - 0.05, inn) - 0.1 * forbi + (0.07 - 0.04 * inn) * (3. * v + 1.).sin() + 0.04 * (PI * inn).sin(), lerp(z, SZ + 0.12, inn)), 0.05 * if en { lerp(0.8, 0.6, inn) } else { 1. }, e * (0.5 + 0.45 * tk.v4(t, i * 0.23))); }

            // sängen, täcket, nallen, sovbilden; framkanten är ett eget kort närmare kameran, skalat mot den så att skarven inte syns
            if t > self.klar { kort(&mut s, &self.sangen, 0., Yta::ny(vit)); let k = ((pos.z as f64 - SZ - 0.02) / (pos.z as f64 - SZ)) as f32;
                s.add(belyst(&lj, &self.sangfram, urklipp(&self.sangen.t), &Lage { pos: (self.sangen.pos - pos) * k + pos, rot: 0., skala: [k; 2] }, Yta::ny(vit))); }
            let e = reser((t - self.klar) / 0.45);
            if t > self.klar && e > 0.01 && t < self.kanin.sov0 { let (b, a) = (self.kanin.baddad(t), sovpunkt(1235., 1290.)); let (kx, ky) = (e * lerp(0.76, 0.75, b), e * lerp(0.66, 1.32, b) * (1. + 0.012 * tk.v4(t, 0.)));
                s.add(belyst(&lj, &self.tacke.g, urklipp(&self.tacke.t), &Lage { pos: p(lerp(KBX, a.x as f64, b), lerp(MADR - 0.05, a.y as f64, b) + 0.02 * (PI * b).sin(), SZ + 0.03), rot: 0., skala: [kx as f32, ky as f32] }, Yta::figur())); }
            if t >= self.kanin.nara && t < self.kanin.sov0 { if let Some(m) = self.nallebild(ctx, mjuk((t - o.varm) / 0.5).max(blink(t, 2.2))) { s.add(belyst(&lj, &self.nalle_g, urklipp(&m), &self.nalle_lage(t), Yta::figur())); } }
            if t >= self.kanin.sov0 { let u = t - self.kanin.sov0; let fj = (-9. * u).exp() * (15. * u).cos();   // fjädrar till när täcket landar
                s.add(belyst(&lj, &Arc::new(self.sovform(t)), urklipp(&self.sovbild(ctx, t)), &Lage { pos: p(SOVX, SOVY, SZ + 0.036), rot: 0., skala: [(1. + 0.04 * fj) as f32, (1. - 0.16 * fj) as f32] }, Yta::figur())); }

            // lammet
            if !matches!(vy, "titel" | "himlen" | "mane" | "tre" | "natthimmel") { let a = lammet(tk, self.lnick, t);
                if let Some(i) = ctx.render_svgr(self.lamm.rita(ctx, &a), lamm::W as u32, lamm::H as u32) { s.add(belyst(&lj, &self.lamm_g, urklipp(&Arc::new(Texture::from_image(&i))), &p(a.x, SIDA, a.z).into(), Yta::ny(vit))); skugga(&mut s, &self.lamm_sk, p(a.x, SIDA + 0.0012, a.z + 0.01), 1.); } }
            // kaninen (inte i vyerna där hon inte syns)
            if let Some(l) = &kl { fig = Some(p(l.x, l.y + KH / 2., l.z));
                if !["mane", "himlen", "solen", "titel", "lammnara", "lammsov"].contains(&vy) {
                    let d = (p(l.x, l.y + KH / 2., l.z) - pos).dot((v(kam.mal) - pos).normalize()) as f64; let px = 540. / (d * (kam.fov / 2.).to_radians().tan()) * ENHET;   // px i bild per px i riggen
                    let r = Ritning { vb: VB, kant: 1., gang: true, sak: (t < self.kanin.nara).then_some(&self.sak[l.hand]) };
                    let svg = kanel::rita_ny(ctx, &l.f, &l.p, px, t, &Tillagg { lagg: &|_| Svgr::empty(), byt_ben: [t > self.kanin.uppe - 0.12; 2] }, &r, &self.kanin.mjuka(tk, t));   // benen är under täcket
                    if let Some(i) = ctx.render_svgr(svg, VB.2 as u32, VB.3 as u32) { s.add(belyst(&lj, &self.kanin_g, urklipp(&Arc::new(Texture::from_image(&i))), &Lage { pos: p(l.x, l.y, l.z), rot: 0., skala: [l.skala as f32; 2] }, Yta::figur())); }
                    if l.skugga { skugga(&mut s, &self.kanin_sk, p(l.x, SIDA + 0.0014, l.z + 0.004), 1. - 0.35 * l.luft); }
                } }
        }

        // ---- överlägget: kritan, siffrorna, zzz, kritirisen ----
        let mut ov: Vec<Svgr<'a>> = vec![]; if t > self.rit0 - 0.1 && t < self.klar + 2. { ov.push(self.kr.rita(ctx, t)); }
        if t > o.en - 0.5 && t <= TRE1 { for i in 0..3 { let (q, k) = self.stjarnan(t, 8 + i); let [x, y] = skarm(&cam, q); let h = 540. * 0.15 * STJ_P[8][2] * k / ((pos - q).length() as f64 * (kam.fov / 2.).to_radians().tan());
            ov.push(klistermarke(t, &Marke { x, y: y + h + 62., d: 104., t0: self.stjarnor[8 + i].t + 0.05, t1: TRE1, siffra: i as u8 + 1, tilt: [-5., 4., -3.][i], rit_fran: 0. })); } }
        if !["mane", "himlen", "drom", "tre"].iter().any(|n| vy.contains(n)) { zzz(&mut ov, ctx, &cam, t, o.angen + 0.4, self.lamm.punkt(&lammet(tk, self.lnick, t), [330., 250.], SIDA)); zzz(&mut ov, ctx, &cam, t, self.somnar + 0.8, sovpunkt(-110., 600.)); }
        ov.extend(self.iris(&cam, t));
        let cam = cam.bokeh(fokus(&cam, pos, v(kam.mal), v(sk.mal), fig) as f32, (sk.ap * 1.8) as f32, (sk.blur * 1.5) as f32);
        (self.renderer.render(&s, &cam), svgr!(<g>{ov}</g>))
    }

    fn drommen(&self, ctx: &FFramesContext<'_, '_>, s: &mut Scene, lj: &Ljus, t: f64, x: f64, man: Option<Material>) {
        let (tk, d) = (&self.tk, &self.d); let g0 = p(DX, DY, 0.);
        let (sv, luft, hopp, nara, mane) = (tyngd(x), (1. - (2. * PI * (x - 0.08)).cos()) / 2., bage(t, d.hopp, d.ner - d.hopp).powi(2), t >= d.nara && t < d.mane, t >= d.mane);   // tyngden på slaget, stjärnorna lättar mellan slagen
        let mut b = Material::unlit(Rgb(c("#2B3D8A"))); b.map = None; s.add(nod(&self.enhet, b, &Lage { pos: g0 - vec3(0., 0., 1.5), rot: 0., skala: [6., 3.5] }));
        // sängen med kaninen och nallen svävar: samma bild, samma rutnät som i ladan
        let (rot, k) = (0.055 * sv, if nara { 1. } else { 1.5 });
        let q = g0 + p(if mane { lerp(-0.66, 0.1, k01((t - d.mane) / (d.d1 - d.mane))) } else { 0.02 * sv }, if mane { -0.58 } else if nara { -0.2 } else { -0.42 } + 0.03 * tk.v4(t, 0.) + 0.014 * luft - 1.05 * (1. - mjuk((t - d.d0 + 0.1) / 2.3)) - 0.95 * mjuk((t - d.ner) / (d.d1 - d.ner)).powf(1.5), 0.);
        let barn = |a: f64, b: f64, z: f64| { let (si, co) = rot.sin_cos(); Lage { pos: q + p(k * (a * co - b * si), k * (a * si + b * co), k * z), rot: rot as f32, skala: [k as f32; 2] } };
        s.add(belyst(lj, &self.sangen.g, urklipp(&self.sangen.t), &barn(0., 0., 0.), Yta::ny(Vec3::ONE)));
        s.add(belyst(lj, &Arc::new(self.sovform(t)), urklipp(&self.sovbild(ctx, t)), &barn(SOVX - BX, SOVY - SIDA + 0.004, 0.036), Yta::figur()));
        if let (true, Some(m)) = (mane, man) { s.add(nod(&self.enhet, m, &Lage { pos: g0 + p(0.34, 0.5 + 0.02 * tk.v4(t, 0.), -0.3), rot: (0.06 * tk.v4(t, -0.1)) as f32, skala: [0.33; 2] })); }
        for (i, &[x0, y0]) in DSTJ.iter().enumerate() { let n = i as f64; let (mut a, mut b, mut z, mut k) = (x0, y0, 0.05, 1.);
            if nara { a = -0.62 + (n * 0.26 + 0.1 - 0.075 * (t - d.nara) + 5.2) % 1.3; b = 0.12 + 0.19 * (i % 2) as f64; z = -0.35; k = 0.55; }   // glider förbi bakom hennes ansikte
            if mane { [a, b] = DMANP[i]; }
            let (st, k2) = (&self.stb[i % 3], k * (1. + 0.05 * luft)); let h = 0.105 * k2;
            s.add(nod(&self.enhet, urklipp(&st.t), &Lage { pos: g0 + p(a + 0.015 * sv, b + 0.05 * k * luft + 0.16 * hopp, z), rot: (-0.17 * sv) as f32, skala: [st.bredd(h) as f32, h as f32] })); }
    }
    /// var stjärna i är (de tre räknade glider ner ur himlen och in under taket på snören) och hur stor
    fn stjarnan(&self, t: f64, i: usize) -> (Vec3, f64) {
        let (tk, q) = (&self.tk, &self.stjarnor[i]); let tre = i >= 8; let e = reser((t - q.t) / 0.45); let ph = if tre { 0. } else { i as f64 * 0.09 };
        let mut k = e.max(0.01) * (1. + if tre { 0.2 * bump(q.t, q.t + 1.2, t, 0.2) } else { 0.22 * bump(q.t + 0.35, q.t + 0.9, t, 0.2) } + 0.035 * tk.v4(t, ph)) * (1. - if tre { 0. } else { 0.16 * self.somnad(t, i) });
        let (mut x, mut y, mut z) = (q.x, q.y, -3.85);
        if tre { let n = (i - 8) as f64; let [lx, ly] = LAMPOR[i - 8]; let (g, g2) = (mjuk((t - tk.ord.stjarnor_b + 0.1 - 0.1 * n) / 1.75), mjuk((t - 128.75 - 0.1 * n) / 1.35));
            x = lerp(lerp(x, lx, g), lx, g2) + 0.012 * tk.v4(t, 0.1 * i as f64) * g2; y = lerp(lerp(y, 1.5, g), ly, g2); z = lerp(lerp(-3.85, -0.3, g), LAZ + 0.09, g2); k *= lerp(lerp(1., 0.4, g), 0.2, g2); }
        (p(x, y, z), k)
    }
    /// i refräng 3 blundar stjärnorna, en grupp på varje "blunda"
    fn somnad(&self, t: f64, i: usize) -> f64 { if i >= 8 { 0.35 * mjuk((t - self.somnar) / 2.) } else { mjuk((t - self.tk.refr[2].blunda[2 + i % 2]) / 0.7) } }
    fn stjarnorna(&self, s: &mut Scene, t: f64, olyst: &dyn Fn(&Arc<Texture>, Vec3) -> Material, sken: &dyn Fn(&mut Scene, &Arc<Texture>, Vec3, f64, f64)) {
        let tk = &self.tk;
        for (i, st) in self.stjarnor.iter().enumerate() { let e = reser((t - st.t) / 0.45); if e <= 0.01 { continue; }
            let (q, k) = self.stjarnan(t, i); let bl = self.somnad(t, i); let tre = i >= 8; let ph = if tre { 0. } else { i as f64 * 0.09 }; let mut v = 0.07 * tk.v4(t, ph - 0.1);
            if tre { let n = (i - 8) as f64; let g2 = mjuk((t - 128.75 - 0.1 * n) / 1.35); v = lerp(v, 0.06 * tk.v4(t, 0.1 * i as f64), g2);
                if g2 > 0.98 { let (lx, tak) = (LAMPOR[i - 8][0], SIDA + 0.815); let (dx, dy) = (q.x as f64 - lx, tak - q.y as f64);   // snöret
                    s.add(nod(&self.enhet, { let mut m = Material::unlit(Rgb(c("#D9CDB6"))).transparent(); m.depth_write = true; m }, &Lage { pos: p(lx + dx / 2., tak - dy / 2., LAZ + 0.088), rot: dx.atan2(dy) as f32, skala: [0.002, (dx.hypot(dy - 0.03) / 2.) as f32] })); } }
            let i3 = if tre { bump(st.t, st.t + 1.2, t, 0.2) } else { 0. };
            sken(s, &self.sken.stjarna, q - vec3(0., 0., 0.004), 0.4 * st.k * k * (1. - 0.3 * bl), e * (0.5 + 0.25 * i3 + 0.12 * tk.v4(t, ph)) * (1. - 0.67 * bl));
            let b = &self.stb[i % 3]; let h = 0.15 * st.k * k;
            s.add(nod(&self.enhet, olyst(&b.t, blanda(Vec3::ONE, c("#6E74A8"), 0.62 * bl)), &Lage { pos: q, rot: v as f32, skala: [b.bredd(h) as f32, h as f32] })); }
    }
    /// titeln: en färg, mitt i bild, bokstav för bokstav i himlen
    fn titeln(&self, s: &mut Scene, t: f64) {
        let studs = |k: f64| if k <= 0. { 0. } else if k >= 1. { 1. } else { 1. + 2.2 * (k - 1.).powi(3) + 1.2 * (k - 1.).powi(2) };
        for (i, b) in self.titel.iter().enumerate() { let n = i as f64; let e = studs((t - 0.1 - 0.075 * n) / 0.4) * (1. - mjuk((t - UT + 0.1 - 0.02 * n) / 0.22)); if e <= 0.01 { continue; }
            for (j, m) in [&b.vit, &b.farg].into_iter().enumerate() { s.add(nod(&b.g, urklipp(m), &Lage { pos: p(self.xg + b.x, 2.95 + 0.025 * (PI * (0.6 * t - 0.18 * n)).sin(), -3. + 0.004 * j as f64), rot: (0.035 * (PI * (0.3 * t - 0.2 * n)).sin()) as f32, skala: [e as f32; 2] })); } }
    }
    /// kritirisen (uppslag.js kritiris med egna tider): en lugn, mjuk ring som sluter sig om henne
    fn iris<'a>(&self, cam: &Camera, t: f64) -> Option<Svgr<'a>> {
        let e = t - self.iris0; if e < 0. { return None; } let (r0, ring) = (1400., 300.);
        let r = if e < 1.45 { lerp(r0, ring, mjuk(e / 1.1)) } else { lerp(ring, 0., mjuk((e - 1.45) / 0.75)) }; if r >= r0 { return None; }
        let [cx, cy] = skarm(cam, { let mut q = sovpunkt(560., 850.); q.z = (SZ + 0.02) as f32; q });
        let v = (0..=360).map(|j| { let a = j as f64 / 180. * PI; let rr = r * (1. + 0.007 * (3. * a + 0.5 * t).sin() + 0.008 * (5. * a - 0.4 * t).sin()); format!("{:.1} {:.1}", cx + rr * a.cos(), cy + rr * a.sin()) }).collect::<Vec<_>>().join("L");
        let ut = "M-50 -50H1970V1130H-50Z"; if r <= 1. { return Some(svgr!(<path d={ut} fill="#101010" />)); }
        Some(svgr!(<g><path d={format!("{ut} M{v}Z")} fill="#101010" fill-rule="evenodd" /><path d={format!("M{v}Z")} fill="none" stroke="#fff8e0" stroke-width={(r / 4.).min(14.)} stroke-linejoin="round" /></g>))
    }
}

const SOLX: f64 = -1.55;
/// sovbildens glada båge (k 0) som vänds till den blundande bågen b (k 1), punkt för punkt
fn glad_till_sov(x: f64, y: f64, b: [f64; 4], k: f64) -> String {
    let q = |i: usize| { let u = i as f64 / 24.; let (v, w) = (lerp(195., 345., u).to_radians(), lerp(180., 0., u).to_radians());
        format!("{:.2} {:.2}", lerp(x + 38. * v.cos(), b[0] + b[2] * w.cos(), k), lerp(y + 14. + 32. * v.sin(), b[1] + b[3] * w.sin(), k)) };
    format!("M{}", (0..=24).map(q).collect::<Vec<_>>().join("L"))
}
/// den svaga inkörningen går rakt fram, utan att vrida bilden (före varje glidning, som börjar där förra vyn slutar)
fn rakt_fram(k: &mut Kamera) { for r in &mut k.rader { if r.rorelse.is_none() { r.till[0] = r.fran[0]; } } }
fn nvila() -> Vec3 { p(KBX + 0.2, MADR - 0.032, SZ + 0.008) }
fn kamera_vid(kam: &[(Kam, Skarpa)], t: f64) -> Camera { let k = kam[((t * FPS as f64).round() as usize).min(kam.len() - 1)].0; Camera::perspective(k.fov as f32).position(v(k.pos)).look_at(v(k.mal)).clip(0.05, 40.) }

/// lammet: står i höet, nickar god natt till kaninen, betar, gäspar, lägger sig på "lägger sig" och sover
fn lammet(tk: &Takt, lnick: f64, t: f64) -> Satt {
    let l0 = tk.ord.lagger - 0.25; let k = mjuk((t - l0) / 1.5); let sov = t > l0 + 1.2; let (vaken, x) = (1. - k, tk.takt(t));
    let (g, nick, ora, bet) = (bump(47.75, 49.3, t, 0.5), bage(t, lnick - 0.2, 1.5), ryck(t, &[67.2, 96.6, 100.4, 130.2, 142.2, 164.6]), vaken * bump(29.5, 33.6, t, 0.8));
    Satt { x: LX, z: LZ, k, andas: if sov { 0.02 } else { 0.01 } * tk.v4(t, 0.), blund: mjuk((t - l0 - 0.9) / 0.6).max(mjuk(g / 0.6)).max(mjuk((nick - 0.3) / 0.5)).max(blink(t, 4.1)), gap: 1.7 * g,
        huvud: -14. * bet - 9. * nick + 7. * g + vaken * 1.8 * tyngd(x - 0.22) + if sov { 1.2 * tk.v4(t, -0.1) } else { 0. }, oron: [0., 1.].map(|i: f64| vaken * 3. * (2. * PI * x / 4. + i).sin() + if i > 0. { 0. } else { 16. * ora } - 5. * g),
        svans: 8. * (PI * (x - 0.4)).sin() * if sov { 0.25 } else { 0.7 }, luta: vaken * 0.9 * tyngd(x) }
}
/// zzz: tre z som stiger och växer över den som sover (media/z.png: Fredoka 200 px, grundlinjen i (40, 180))
fn zzz<'a>(ov: &mut Vec<Svgr<'a>>, ctx: &FFramesContext<'a, '_>, cam: &Camera, t: f64, t0: f64, q: Vec3) {
    if t < t0 { return; } let [x, y] = skarm(cam, q); let sk = 1.6 / (cam.position - q).length() as f64;
    if sk < 0.45 || !(-100. ..2020.).contains(&x) || !(-100. ..1300.).contains(&y) { return; } let Some(im) = ctx.get_image("z.png") else { return };
    for j in 0..3 { let jj = j as f64 / 3.; let u = ((t - t0) / 4.8 + jj).rem_euclid(1.); if j > 0 && t - t0 < (1. - jj) * 4.8 && u > (t - t0) / 4.8 { continue; }
        let (op, k) = ((PI * u).sin().powf(0.7) * mjuk((sk - 0.45) / 0.2), (34. + 40. * u) * sk / 200.);
        ov.push(svgr!(<image href={im.href()} x={x + (30. + 70. * u + 10. * (u * 8.).sin()) * sk - 40. * k} y={y - (10. + 190. * u) * sk - 180. * k} width={256. * k} height={256. * k} opacity={op} />)); }
}
impl std::fmt::Debug for Natten { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Natten") } }
impl Default for Natten { fn default() -> Self { Self::new() } }
pub fn ljudmapp(l: &[Ljud]) -> std::path::PathBuf { ljud::ljudmapp(l, ROT, "blunda105") }

impl Video for Natten {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::BLACK;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.tk.langd() as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (bild, ov) = self.rendera(ctx, frame.index as f64 / FPS as f64);
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs><radialGradient id="vinjett" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(960 486) scale(1357.6 840)"><stop offset="55%" stop-color="#1E2028" stop-opacity="0" /><stop offset="100%" stop-color="#1E2028" stop-opacity="0.1" /></radialGradient></defs>
            <image href={bild.href()} width="1920" height="1080" />
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {ov}
        </svg>)
    }
}
