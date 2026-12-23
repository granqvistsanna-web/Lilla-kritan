//! Ordet markeras med en gul kritkontur runt djuret eller saken i stället för krit-gnistor (Sanna 23/12: "instead of sparkle on highlight word use
//! yellow crayon outline"). Prov: slås på med GULKRITA=1 tills den är godkänd, så att andra resor renderas som förut.
use crate::mjuk;
use fframes::Svgr;
use std::f64::consts::{PI, TAU};

pub fn pa() -> bool { std::env::var("GULKRITA").is_ok() }
const RITA: f64 = 0.75;   // kritan går ett varv
const KVAR: f64 = 2.3;    // sedan tonas den bort på 0,4 s

/// bilder: silhuetten (samma lager som saken själv), läggs bakom den. u: s sedan ordet, r: konturens bredd utanför den vita kanten (samma px som
/// bilderna ritas i), c: mitten och ruta: x, y, bredd, höjd
pub fn kontur<'a>(id: &str, bilder: Vec<Svgr<'a>>, u: f64, r: f64, c: [f64; 2], ruta: [f64; 4]) -> Svgr<'a> {
    if !(0. ..KVAR + 0.4).contains(&u) { return Svgr::empty(); }
    let v = TAU * mjuk(u / RITA);
    // tårtbiten som kritan har hunnit runt, från toppen medurs
    let far = 2. * (ruta[2] + ruta[3]);
    let n = 48;
    let bit = format!("M{:.1} {:.1}{} Z", c[0], c[1], (0..=n).map(|i| { let a = -PI / 2. + v * i as f64 / n as f64; format!(" L{:.1} {:.1}", c[0] + far * a.cos(), c[1] + far * a.sin()) }).collect::<String>());
    let fro = (u * 6.).floor() as i64 + 3;   // vaxet lever som line boil, 6 gånger/s
    let [x, y, w, h] = ruta; let m = 3. * r;
    fframes::svgr!(<g opacity={1. - mjuk((u - KVAR) / 0.4)}>
        <defs>
            <clipPath id={format!("{id}varv")}><path d={bit} /></clipPath>
            <filter id={format!("{id}gul")} filterUnits="userSpaceOnUse" x={x - m} y={y - m} width={w + 2. * m} height={h + 2. * m} color-interpolation-filters="sRGB">
                // rund utvidgning (suddet och en brant tröskel), ojämn kant, och vaxkorn i strecket
                <feGaussianBlur in="SourceAlpha" stdDeviation={r / 1.6} result="s" />
                <feColorMatrix in="s" type="matrix" values="0 0 0 0 1  0 0 0 0 0.78  0 0 0 0 0.1  0 0 0 24 -1.2" result="g" />
                <feTurbulence type="fractalNoise" baseFrequency={0.55 / r} numOctaves="2" seed={fro} result="vag" />
                <feDisplacementMap in="g" in2="vag" scale={0.55 * r} xChannelSelector="R" yChannelSelector="G" result="kant" />
                <feTurbulence type="fractalNoise" baseFrequency={5. / r} numOctaves="2" seed="11" result="korn" />
                <feColorMatrix in="korn" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 9 0 0 -3" result="k" />
                <feComposite in="kant" in2="k" operator="in" />
            </filter>
        </defs>
        <g clip-path={format!("url(#{id}varv)")}><g filter={format!("url(#{id}gul)")}>{bilder}</g></g>
    </g>)
}
