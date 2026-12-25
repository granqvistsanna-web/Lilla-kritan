//! Sovbilden (den ritade liggande figuren som ersätter riggen när den sover) och zzz-bokstäverna, ur figurernas uttryck.html och
//! filmZzz / filmZzzSov / filmZzzKant i verktyg/rigg-motor.js. Leoparden Lova ritar sin egen (lova.rs) och står inte här.
//! Posens nycklar (i p.ovrigt): sovbild (> 0,5 = bilden syns) · sovS [sx, sy] bildens skala kring botten · zt sekunder sedan
//! zzz började (saknas = inga) · zut 0–1 bokstävernas synlighet (ut i JS; saknas = 1). Koordinaterna är figurens 1024-ruta.
use super::{bild as lager, f1, par, tal};
use crate::rigg::Pose;
use fframes::{FFramesContext, Svgr};

pub struct Rad {
    pub mapp: &'static str,
    /// modulens namn (ramens id-prefix)
    pub namn: &'static str,
    /// bildens filnamn i media ("" = ingen ritad sovbild, bara zzz)
    pub fil: &'static str,
    /// SOV: kroppens mitt x och botten y i bilden, skalan kring (cx, fotter)
    pub cx: f64,
    pub botten: f64,
    pub skala: f64,
    pub fotter: f64,
    /// zzz: start [x, y], flykten [dx, dy] (uppåt = dy), svajet i sidled, skalan s0 + s1·u
    pub z: [f64; 2],
    pub drift: [f64; 2],
    pub svaj: f64,
    pub zskala: [f64; 2],
    pub farg: &'static str,
    /// den vita kantens streckbredd
    pub vit: f64,
    /// true: opaciteten på hela z:t · false: på vit och färg var för sig (filmZzzKant), som ser lite ljusare ut halvvägs
    pub grupp: bool,
}

/// det vanligaste: filmZzz
const STD: Rad = Rad { mapp: "", namn: "", fil: "", cx: 512., botten: 0., skala: 1., fotter: 0., z: [0., 0.], drift: [90., 260.],
    svaj: 25., zskala: [1., 0.9], farg: "#7a4a32", vit: 21., grupp: false };

const RADER: &[Rad] = &[
    // film med somna(d) och filmZzzSov (cut-tunn: bulle, kanel · cut: ludde, alma; alma-sover.png finns inte än)
    Rad { mapp: "bjornen-bulle", namn: "bulle", fil: "bulle-sover.png", cx: 518., botten: 872., skala: 0.86, fotter: 928., z: [780., 560.], grupp: true, ..STD },
    Rad { mapp: "kaninen-kanel", namn: "kanel", fil: "kanel-sover.png", cx: 502., botten: 880., skala: 0.86, fotter: 947., z: [880., 500.], grupp: true, ..STD },
    Rad { mapp: "lammet-ludde", namn: "ludde", fil: "ludde-sover.png", cx: 489., botten: 839., skala: 0.86, fotter: 927., z: [800., 380.], grupp: true, ..STD },
    Rad { mapp: "alpackan-alma", namn: "alma", fil: "alma-sover.png", cx: 489., botten: 839., skala: 0.86, fotter: 919., z: [800., 380.], grupp: true, ..STD },
    // film med egen tidslinje och egna z
    Rad { mapp: "grodan-gurra", namn: "gurra", fil: "gurra-sover.png", cx: 512., botten: 798., skala: 0.86, fotter: 926., z: [300., 420.], drift: [-70., 260.], svaj: 22., zskala: [0.8, 0.8], farg: "#5a3b2e", ..STD },
    Rad { mapp: "kycklingen-pip", namn: "pip", fil: "pip-sover.png", cx: 512., botten: 895., skala: 0.82, fotter: 950., z: [720., 430.], zskala: [0.9, 0.8], vit: 19., grupp: true, ..STD },
    Rad { mapp: "ankan-agda", namn: "agda", fil: "agda-sover.png", cx: 505., botten: 873., skala: 0.9, fotter: 976., z: [700., 430.], zskala: [0.8, 0.8], vit: 27., ..STD },
    // SOV + sovRigg + filmZzz (cut-tunn: pim, tilda, zebbe · övriga cut)
    Rad { mapp: "apan-alfons", namn: "alfons", fil: "alfons-sover.png", cx: 512., botten: 835., skala: 1.0, fotter: 925., z: [770., 370.], drift: [80., 220.], ..STD },
    Rad { mapp: "elefanten-elsa", namn: "elsa", fil: "elsa-sover.png", cx: 511., botten: 797., skala: 1.0, fotter: 930., z: [480., 390.], ..STD },
    Rad { mapp: "grisen-greta", namn: "greta", fil: "greta-sover.png", cx: 512., botten: 794., skala: 0.88, fotter: 937., z: [400., 440.], ..STD },
    Rad { mapp: "kon-kajsa", namn: "kajsa", fil: "kajsa-sover.png", cx: 512., botten: 809., skala: 0.96, fotter: 925., z: [480., 390.], ..STD },
    Rad { mapp: "mamma-mor", namn: "mor", fil: "mor-sover.png", cx: 512., botten: 756., skala: 0.95, fotter: 934., z: [330., 470.], ..STD },
    Rad { mapp: "musen-mille", namn: "mille", fil: "mille-sover.png", cx: 504., botten: 814., skala: 0.86, fotter: 924., z: [610., 420.], ..STD },
    Rad { mapp: "nyckelpigan-nicke", namn: "nicke", fil: "nicke-sover.png", cx: 512., botten: 814., skala: 1.0, fotter: 942., z: [610., 420.], ..STD },
    Rad { mapp: "pandan-pim", namn: "pim", fil: "pim-sover.png", cx: 524., botten: 838., skala: 0.95, fotter: 925., z: [300., 360.], ..STD },
    Rad { mapp: "raven-rut", namn: "rut", fil: "rut-sover.png", cx: 512., botten: 850., skala: 0.86, fotter: 925., z: [300., 360.], ..STD },
    Rad { mapp: "tvattbjornen-tilda", namn: "tilda", fil: "tilda-sover.png", cx: 548., botten: 886., skala: 0.85, fotter: 925., z: [300., 360.], ..STD },
    Rad { mapp: "ugglan-ulla", namn: "ulla", fil: "ulla-sover.png", cx: 512., botten: 848., skala: 1.0, fotter: 940., z: [200., 250.], drift: [70., 240.], ..STD },
    Rad { mapp: "zebran-zebbe", namn: "zebbe", fil: "zebbe-sover.png", cx: 512., botten: 838., skala: 0.86, fotter: 925., z: [480., 390.], ..STD },
    // ingen sovbild: riggen ligger kvar, bara zzz
    Rad { mapp: "algen-ella", namn: "ella", fotter: 919., z: [330., 330.], ..STD },
    Rad { mapp: "alligatorn-allie", namn: "allie", fotter: 919., z: [770., 370.], drift: [80., 220.], farg: "#4a6236", ..STD },
    Rad { mapp: "asnan-ake", namn: "ake", fotter: 918., z: [300., 360.], ..STD },
    Rad { mapp: "odlan-orjan", namn: "orjan", fotter: 921., z: [300., 360.], ..STD },
    Rad { mapp: "quokkan-quinn", namn: "quinn", fotter: 928., z: [300., 360.], ..STD },
    Rad { mapp: "salen-selma", namn: "selma", fotter: 932., z: [480., 330.], farg: "#4c6076", ..STD },
    Rad { mapp: "valen-vilma", namn: "vilma", fotter: 932., z: [480., 330.], farg: "#2a4a78", ..STD },
    Rad { mapp: "wapitin-wille", namn: "wille", fotter: 918., z: [480., 330.], ..STD },
];

pub fn rad(mapp: &str) -> Option<&'static Rad> { RADER.iter().find(|r| r.mapp == mapp) }

/// Sovbilden (när sovbild > 0,5) och zzz (när zt finns)
pub fn bild<'a>(ctx: &FFramesContext<'a, '_>, rad: &Rad, p: &Pose) -> Svgr<'a> {
    let sovbild: Svgr<'a> = if tal(&p.ovrigt, "sovbild") > 0.5 {
        let [sx, sy] = if p.ovrigt.contains_key("sovS") { par(&p.ovrigt, "sovS") } else { [1., 1.] };
        let tr = format!("translate({} {}) translate({} {}) scale({} {}) translate({} {}) translate(0 {})",
            f1(p.x), f1(p.lyft), rad.cx, rad.fotter, f1(rad.skala * sx), f1(rad.skala * sy), -rad.cx, -rad.fotter, rad.fotter - rad.botten);
        lager(ctx, rad.fil, tr, 1.)
    } else { Svgr::empty() };
    let tz = if p.ovrigt.contains_key("zt") { tal(&p.ovrigt, "zt") } else { -1. };
    let ut = if p.ovrigt.contains_key("zut") { tal(&p.ovrigt, "zut") } else { 1. };
    let bokstaver: Svgr<'a> = zzz(rad, tz, ut, p.x, p.lyft);
    fframes::svgr!(<g>{sovbild}{bokstaver}</g>)
}

/// Bara zzz: tre z (vit kant under) flyter upp och tonar, 0,7 s isär, var 2,1 s. tz sekunder sedan de började, ut synligheten.
pub fn zzz<'a>(rad: &Rad, tz: f64, ut: f64, x: f64, lyft: f64) -> Svgr<'a> {
    if !(tz > 0. && ut > 0.) { return Svgr::empty(); }
    let z: Vec<Svgr<'a>> = (0..3).filter_map(|j| {
        let t = tz - j as f64 * 0.7;
        if t <= 0. { return None; }
        let u = (t % 2.1) / 2.1;
        let tr = format!("translate({} {}) scale({})", f1(x + rad.z[0] + rad.drift[0] * u + rad.svaj * (u * 5.).sin()),
            f1(lyft + rad.z[1] - rad.drift[1] * u), f1(rad.zskala[0] + rad.zskala[1] * u));
        let op = (std::f64::consts::PI * u).sin() * ut.min(1.);
        let (hel, del) = if rad.grupp { (op, 1.) } else { (1., op) };
        let (farg, vit) = (rad.farg, rad.vit);
        Some(fframes::svgr!(<g transform={tr} opacity={hel} fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M-22 -22 H22 L-22 22 H22" stroke="#fff" stroke-width={vit} opacity={del} />
            <path d="M-22 -22 H22 L-22 22 H22" stroke={farg} stroke-width="9" opacity={del} /></g>))
    }).collect();
    fframes::svgr!(<g>{z}</g>)
}
