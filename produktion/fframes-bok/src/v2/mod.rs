//! De övriga v2-figurerna (assets/karaktarer/<mapp>/premium/uttryck.html) ritade som SVG: en modul per figur, rad för rad efter figurens
//! figur() och rita(), som ludde.rs, hugo.rs och pip.rs (äldre riggar: ögat tonas) och elsa.rs och disa.rs (nyare: ögat byts, GOM, UT).
//! Varje figur ligger bakom en cargo-feature med modulens namn (Cargo.toml), så att avsnittet bara bygger figurerna det använder:
//!   kritan = { path = "…/produktion/fframes-bok", features = ["rut"] }
//!   let rigg = kritan::v2::rigg("raven-rut").unwrap();                      // talen ur figurer/raven-rut.json, blinkningen modulens BLINK
//!   kritan::v2::rut::rita(ctx, &f, &p, s, tid, kritan::v2::VB)              // eller v2::rita("raven-rut", …)
//! En figurs modul har: `pub const BLINK: u32` (sidans skapaBlinka-frö) och
//! `pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a>`.
//! Bilderna heter som i JS (rut-body-tom.png …) och läggs i avsnittets media/. Riggprovet för alla: prov/figur/ (prov.sh <mapp> <feature>).
//! Delarna som flera figurer delar (ligga/golv, tandmunnen, tandborsten, tårarna, saker i handen) ligger i delar.rs; en modul säger själv
//! överst vad den utelämnar. Skuggan är utelämnad i alla; kläderna (delar.rs) ritas bara av kaninens rita_med.
pub mod delar;
pub mod sov;
pub use delar::Tillagg;

use crate::rigg::{Ansikte, Pose, Rigg};
use fframes::{FFramesContext, Svgr};
use serde_json::{Map, Value};
use std::f64::consts::PI;

/// viewBox (x, y, bredd, höjd)
pub type Vb = (f64, f64, f64, f64);
/// 102:s utvidgade ruta kring figurens 1024-ruta: plats för lyfta armar, hopp och saker över huvudet
pub const VB: Vb = (-420., -560., 1864., 1860.);
/// vita grundkanten i px i bild (figurKorts kant)
pub const KANT: f64 = 3.;

pub fn f1(x: f64) -> String { format!("{:.3}", x) }
/// en av figurens övriga nycklar (f.ovrigt, p.ovrigt) som tal; 0 när den saknas
pub fn tal(m: &Map<String, Value>, k: &str) -> f64 { m.get(k).and_then(Value::as_f64).unwrap_or(0.) }
/// … som talpar ([vänster, höger])
pub fn par(m: &Map<String, Value>, k: &str) -> [f64; 2] { let v = m.get(k); let g = |i: usize| v.and_then(|v| v.get(i)).and_then(Value::as_f64).unwrap_or(0.); [g(0), g(1)] }

/// del(n, grader, dx, dy, skala) i rita(): delen vrids kring sin vridpunkt (x, y) och följer kroppens bredd (sx = 1 + bred)
pub fn del(sx: f64, (x, y): (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2]) -> String {
    format!("translate({} {}) rotate({} {x} {y}) translate({x} {y}) scale({} {}) translate({} {})",
        f1((sx - 1.) * (x - 512.) + dx), f1(dy), f1(grader), f1(skala[0]), f1(skala[1]), -x, -y)
}

/// en av figurens bilder (1024 × 1024) ur media; tom när filen saknas eller opacity är 0
pub fn bild<'a>(ctx: &FFramesContext<'a, '_>, fil: &str, transform: String, opacity: f64) -> Svgr<'a> {
    if opacity == 0. { return Svgr::empty(); }
    match ctx.get_image(fil) {
        Some(im) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={transform} opacity={opacity} />),
        None => Svgr::empty(),
    }
}

/// Klappgnistan: fyra kritstreck ut från (gx, gy) i 0,25 s efter varje klapp (gn = p.gnista 0–1; KLAPPNY.gnista = [r0, langd])
pub fn gnistor<'a>(gn: f64, gx: f64, gy: f64, gnista: [f64; 2]) -> Vec<Svgr<'a>> { gnistor_farg(gn, gx, gy, gnista, "#7a4a32") }
/// … med figurens egen streckfärg (det inre strecket i figur())
pub fn gnistor_farg<'a>(gn: f64, gx: f64, gy: f64, gnista: [f64; 2], farg: &'static str) -> Vec<Svgr<'a>> {
    if !(gn > 0. && gn < 1.) { return vec![]; }
    [-172f64, -142., -38., -8.].iter().flat_map(|v| {
        let v = v.to_radians();
        let r0 = gnista[0] + 22. * gn;
        let r1 = r0 + gnista[1] * (0.5 + 0.5 * (PI * (2. * gn).min(1.)).sin());
        let d = format!("M{} {} L{} {}", f1(gx + r0 * v.cos()), f1(gy + r0 * v.sin()), f1(gx + r1 * v.cos()), f1(gy + r1 * v.sin()));
        let op = (3. * (PI * gn).sin()).min(1.);
        [fframes::svgr!(<path d={d.clone()} fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity={op} />),
         fframes::svgr!(<path d={d} fill="none" stroke={farg} stroke-width="9" stroke-linecap="round" opacity={op} />)]
    }).collect()
}

/// Ramen kring figuren: eget SVG-dokument i vb, vita kanten (verktyg/kant.js, KANT px i bild) och line boil (2,5 px i bild, ny brusbild
/// 6 gånger/s), som figurKort.textur. namn: unikt per figur (filtrens id), s: px i bild per riggpixel, innehall: figurens lager
/// (det som ligger i .figuren i JS, med sin transform).
pub fn ram<'a>(namn: &str, vb: Vb, s: f64, t: f64, innehall: Svgr<'a>) -> Svgr<'a> {
    let ru = KANT / s;
    let seed = (t * 6.).floor() as i64 % 50 + 1;
    let (boil, kant) = (format!("{namn}-boil"), format!("{namn}-kant"));
    let (boil_url, kant_url) = (format!("url(#{boil})"), format!("url(#{kant})"));
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {} {}", vb.0, vb.1, vb.2, vb.3)} width={vb.2} height={vb.3}>
        <defs>
            <filter id={boil} filterUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200">
                <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                <feDisplacementMap in="SourceGraphic" scale={f1(2.5 / s)} />
            </filter>
            <filter id={kant} filterUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius={f1(ru)} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s)} numOctaves="2" seed="8" result="b" />
                <feDisplacementMap in="d" in2="b" scale={f1(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s)} numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                <feComposite in="kk" in2="dd" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
        </defs>
        <g filter={boil_url}><g filter={kant_url}>{innehall}</g></g>
    </svg>)
}

/// rita() med Tillagg (en sak i handen): de figurer som har rita_med, övriga ritas utan.
#[allow(unused_variables, clippy::too_many_arguments)]
pub fn rita_med<'a>(mapp: &str, ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb, till: &Tillagg<'_>) -> Option<Svgr<'a>> {
    // sovbilden ersätter riggen; saknas bilden i media ligger riggen kvar (leoparden ritar sin egen i lova.rs)
    if tal(&p.ovrigt, "sovbild") > 0.5 {
        if let Some(r) = sov::rad(mapp).filter(|r| ctx.get_image(r.fil).is_some()) { return Some(ram(r.namn, vb, s, t, sov::bild(ctx, r, p))); }
    }
    match mapp {
        "lammet-ludde" => Some(crate::ludde::rita_med(ctx, f, p, s, t, vb, till)),
        "hunden-hugo" => Some(crate::hugo::rita_med(ctx, f, p, s, t, vb, till)),
        "dinon-disa" => Some(crate::disa::rita_med(ctx, f, p, s, t, vb, till)),
        "kaninen-kanel" => Some(crate::kanel::rita_med(ctx, f, p, s, t, vb, till)),
        "algen-ella" => Some(crate::ella::rita_med(ctx, f, p, s, t, vb, till)),
        "elefanten-elsa" => Some(crate::elsa::rita_med(ctx, f, p, s, t, vb, till)),
        "kycklingen-pip" => Some(crate::pip::rita_med(ctx, f, p, s, t, vb, till)),
        #[cfg(feature = "alma")]
        "alpackan-alma" => Some(alma::rita_med(ctx, f, p, s, t, vb, till)),
        #[cfg(feature = "bulle")]
        "bjornen-bulle" => Some(bulle::rita_med(ctx, f, p, s, t, vb, till)),
        #[cfg(feature = "hulda")]
        "hasten-hulda" => Some(hulda::rita_med(ctx, f, p, s, t, vb, till)),
        #[cfg(feature = "lova")]
        "leoparden-lova" => Some(lova::rita_med(ctx, f, p, s, t, vb, till)),
        #[cfg(feature = "selma")]
        "salen-selma" => Some(selma::rita_med(ctx, f, p, s, t, vb, till)),
        #[cfg(feature = "vilma")]
        "valen-vilma" => Some(vilma::rita_med(ctx, f, p, s, t, vb, till)),
        #[cfg(feature = "wille")]
        "wapitin-wille" => Some(wille::rita_med(ctx, f, p, s, t, vb, till)),
        #[cfg(feature = "zebbe")]
        "zebran-zebbe" => Some(zebbe::rita_med(ctx, f, p, s, t, vb, till)),
        _ => rita(mapp, ctx, f, p, s, t, vb),
    }
}

/// Figurlistan: feature och modul, mappen i assets/karaktarer. Ger modulerna, rita(mapp, …) och rigg(mapp).
macro_rules! figurer {
    ($($feat:literal $modul:ident $mapp:literal;)*) => {
        $(#[cfg(feature = $feat)] pub mod $modul;)*
        /// Figuren ritad i vb; None när mappen är okänd eller figurens feature inte är påslagen. Lammet (ludde.rs) går också hit.
        #[allow(unused_variables)]
        pub fn rita<'a>(mapp: &str, ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Option<Svgr<'a>> {
            match mapp {
                "lammet-ludde" => Some(crate::ludde::rita_vb(ctx, f, p, s, t, &Default::default(), vb)),
                $(#[cfg(feature = $feat)] $mapp => Some($modul::rita(ctx, f, p, s, t, vb)),)*
                _ => None,
            }
        }
        /// Figurens rigg (talen ur figurer/<mapp>.json, blinkningen med figurens eget frö)
        pub fn rigg(mapp: &str) -> Option<Rigg> {
            match mapp {
                "lammet-ludde" => Some(Rigg::ludde()),
                "hunden-hugo" => Some(Rigg::hugo()),
                "dinon-disa" => Some(Rigg::disa()),
                "kaninen-kanel" => Some(Rigg::kanel()),
                "algen-ella" => Some(Rigg::ella()),
                "elefanten-elsa" => Some(Rigg::elsa()),
                "kycklingen-pip" => Some(Rigg::pip()),
                $(#[cfg(feature = $feat)] $mapp => Some(Rigg::ny(include_str!(concat!("../../figurer/", $mapp, ".json")), $modul::BLINK)),)*
                _ => None,
            }
        }
    };
}
figurer! {
    "allie" allie "alligatorn-allie"; "alma" alma "alpackan-alma"; "agda" agda "ankan-agda"; "alfons" alfons "apan-alfons"; "ake" ake "asnan-ake";
    "bulle" bulle "bjornen-bulle"; "cilla" cilla "citronen-cilla"; "kalle" kalle "clownen-kalle"; "dino_bla" dino_bla "dinon-bla"; "dino_rod" dino_rod "dinon-rod";
    "tuta" tuta "dinon-tuta"; "doktorn_a" doktorn_a "doktorn-a"; "doktorn_b" doktorn_b "doktorn-b"; "farfar" farfar "farfar-katt"; "farmor" farmor "farmor-katt";
    "fia" fia "fjarilen-fia"; "greta" greta "grisen-greta"; "gurra" gurra "grodan-gurra"; "hulda" hulda "hasten-hulda"; "humle" humle "humlan-humle";
    "igge" igge "igelkotten-igge"; "jossan" jossan "jordgubben-jossan"; "kaj" kaj "katten-kaj"; "kajsa" kajsa "kon-kajsa"; "lage" lage "lejonet-lage";
    "lova" lova "leoparden-lova"; "mor" mor "mamma-mor"; "mille" mille "musen-mille"; "nicke" nicke "nyckelpigan-nicke"; "orjan" orjan "odlan-orjan";
    "odlan" odlan "odlan"; "orm" orm "ormen-olle"; "pim" pim "pandan-pim"; "olle" olle "pojken-olle"; "quinn" quinn "quokkan-quinn"; "rut" rut "raven-rut";
    "selma" selma "salen-selma"; "taxen" taxen "taxen"; "tilda" tilda "tvattbjornen-tilda"; "ulla" ulla "ugglan-ulla"; "vilma" vilma "valen-vilma";
    "wille" wille "wapitin-wille"; "yllenystanet" yllenystanet "yllenystanet"; "zebbe" zebbe "zebran-zebbe";
}
