//! Madagaskars saker (123, PLATS=madagaskar): stenen som solen värmer, det tjocka trädet, och grenen där den lilla lemuren sover.
//! Repliker: avsnitt/123-bussen-till-madagaskar/rost-3-fika.txt. Längderna: ../../stopp/src/mada_rader.rs. Bilderna: ../../stopp/klipp-mada.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{mada_matt::*, mada_rader::*};
use std::f64::consts::{PI, TAU};

/// 25 paus, 26 vill du fika, 40 nu åker vi
pub const LANGD: [f64; 3] = [R25, R26, R40];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "mada-sten-fika.png", kontur: include_str!("../data/form-mada-sten-kontur.json"), wh: STEN_WH, s: 620. / STEN_WH[0], mitt: [1235., 510.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [560., 400.], linje: "hsl(18 40% 24%)", rit: 4.2, vanta: [420., -250.], liv: Liv::Sten, fraga: R30, namn: R31, fakta: R32 },
    Sak { bild: "mada-trad-fika.png", kontur: include_str!("../data/form-mada-trad-kontur.json"), wh: TRAD_WH, s: 580. / TRAD_WH[1], mitt: [1235., 590.],   // så lågt att hela kritan ryms i fönstret när den ritar kronan
        botten: "#A78BD9", platta: "#BCA5E6", plr: [560., 345.], linje: "hsl(20 45% 22%)", rit: 5.2, vanta: [420., -200.], liv: Liv::Vaxer, fraga: R33, namn: R34, fakta: R35 },
    Sak { bild: "mada-gren-fika.png", kontur: include_str!("../data/form-mada-gren-kontur.json"), wh: GREN_WH, s: 960. / GREN_WH[0], mitt: [1225., 590.],
        botten: "#EE6C5F", platta: "#F48B7E", plr: [580., 400.], linje: "hsl(20 45% 22%)", rit: 5.0, vanta: [430., -300.], liv: Liv::Sover, fraga: R36, namn: R37, fakta: R38 },
];
/// solen värmer stenen: ett mjukt, varmt sken glider över den och stannar kvar
pub fn solsken<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[0]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let (x, y) = (k.mitt[0] - w / 2., k.mitt[1] - h / 2.);
    let bild = ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} />));
    let gx = x - 0.1 * w + 0.45 * w * mjuk(u / 2.2); let op = mjuk(u / 0.6) * (0.92 + 0.08 * (TAU * u / 2.6).sin());
    fframes::svgr!(<g><mask id="stenen" maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}><g filter="url(#vitt)">{bild}</g></mask>
        <radialGradient id="solsken"><stop offset="0" stop-color="#FFE9A6" stop-opacity="0.75" /><stop offset="0.55" stop-color="#FFD98A" stop-opacity="0.36" /><stop offset="1" stop-color="#FFD98A" stop-opacity="0" /></radialGradient>
        <g mask="url(#stenen)"><ellipse cx={gx} cy={y + 0.22 * h} rx={0.62 * w} ry={0.85 * h} fill="url(#solsken)" opacity={op} /></g></g>)
}
/// lemuren ligger på grenen så här långt efter `liv`, sedan säger Malin 38
pub const FRAMME: f64 = 1.1;
/// bredden i bild, och magens punkt i lemurbilden (delar av den) som ligger på grenens ovansida
const SOVER_W: f64 = 440.;
/// poppar mjukt fram på grenen, andas lugnt och svansen följer med
pub fn sover<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let (x, y) = (k.mitt[0] + k.s * k.wh[0] * (GREN_LIGG[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (GREN_LIGG[1] - 0.5));
    let pop = mjuk(u / 0.35) + 0.06 * (PI * ((u - 0.25) / 0.4).clamp(0., 1.)).sin(); let s = SOVER_W / SOVER_WH[0] * pop.max(0.01); let andas = 1. + 0.018 * (TAU * u / 3.4).sin();
    ctx.get_image("mada-lemur-sover.png").map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) scale({s:.4} {:.4}) translate({:.1} {:.1})", s * andas, -SOVER_WH[0] / 2., -SOVER_MAGE * SOVER_WH[1])} width={SOVER_WH[0]} height={SOVER_WH[1]} />)).into()
}
