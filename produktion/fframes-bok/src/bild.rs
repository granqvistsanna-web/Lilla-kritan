//! Standarden för en bild i Kritans bok: renderaren (1,5 × storleken, linjär tonmappning), ramen runt 3D-bilden
//! (papperet, graderingen, vinjetten, överlägget), skärpedjupet och kritirisen.
use crate::rigg::mjuk;
use fframes::Svgr;
use fframes::three_d::*;
use std::f64::consts::PI;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
/// three.js ritar i 1,5 × storleken (PR 1,5) och skalar ner: figurernas kort och kritkornet blir skarpa (Sanna 2026-12-18)
pub const SKALA: f32 = 1.5;

pub fn renderer() -> Renderer { Renderer::new(WIDTH as u32, HEIGHT as u32).scaled(SKALA).tone_mapping(ToneMapping::Linear).exposure(1.0) }

pub fn v(a: [f64; 3]) -> Vec3 { vec3(a[0] as f32, a[1] as f32, a[2] as f32) }
/// en punkt i världen → bildens px (utanför bild: -9999)
pub fn skarm(cam: &Camera, p: Vec3) -> [f64; 2] { cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]) }

/// hela bilden: papperet (#E9D9C2), 3D-bilden genom ljusets gradering, vinjetten (0,12, högst 0,14) och överlägget (kritan, klistermärken, gnistor)
pub fn ram<'a>(bild: &fframes::media::ImageData<'static>, gradering: &'a str, ov: Svgr<'a>) -> Svgr<'a> {
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
        <defs>
            <radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%">
                <stop offset="55%" stop-color="#3C2314" stop-opacity="0" />
                <stop offset="100%" stop-color="#3C2314" stop-opacity="0.12" />
            </radialGradient>
            <filter id="gradering" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values={gradering} />
            </filter>
        </defs>
        <rect width="1920" height="1080" fill="#E9D9C2" />
        <image href={bild.href()} x="0" y="0" width="1920" height="1080" filter="url(#gradering)" />
        <rect width="1920" height="1080" fill="url(#vinjett)" />
        {ov}
    </svg>)
}

/// skärpedjupet (djupskarpa, NYLJUS): fokus på vyns mål `sk_mal`; figuren (mitten `fig`, om den syns) är skarp när den
/// syns i bild och står närmare än målet, tonat vid bildkanten
pub fn fokus(kamera: &Camera, pos: Vec3, mal: Vec3, sk_mal: Vec3, fig: Option<Vec3>) -> f64 {
    let dm = (pos - sk_mal).length() as f64;
    let Some(p) = fig else { return dm };
    let d = p - pos;
    if d.dot((mal - pos).normalize()) <= 0. { return dm; }
    let dl = d.length() as f64;
    let [px, py] = skarm(kamera, p);
    let q = (px / 960. - 1.).abs().max((1. - py / 540.).abs());
    let k = mjuk((0.98 - q) / 0.2) * mjuk((dm - dl) / 0.12 + 0.25);
    dm + (dl - dm) * k
}

/// kritirisen (uppslag.js kritiris, SLUTET.iris): svart utanför, krämvit vinglig ring med boil 2,5 px, ny brusbild 6 gånger/s.
/// `t0` = när den börjar, `c` = medaljongens mitt i bild
pub fn kritiris<'a>(t: f64, t0: f64, [cx, cy]: [f64; 2]) -> Option<Svgr<'a>> {
    let (e_, [i0, i1, i2, i3], r0, ring0) = (t - t0, [2.0, 2.5, 2.7, 2.95], 1400., 300.);
    let r = if e_ < i0 { r0 } else if e_ < i2 { r0 + (ring0 - r0) * mjuk((e_ - i0) / (i1 - i0)) } else { ring0 * (1. - mjuk((e_ - i2) / (i3 - i2))) };
    if r >= r0 { return None; }
    let ring = (0..=144).map(|j| { let a = j as f64 / 144. * 2. * PI; let rr = r * (1. + 0.07 * (9. * a + t * 0.8).sin()); format!("{:.1} {:.1}", cx + rr * a.cos(), cy + rr * a.sin()) }).collect::<Vec<_>>().join("L");
    let ring = format!("M{ring}Z");
    let svart = if r > 1. { format!("M-50 -50H1970V1130H-50Z {ring}") } else { "M-50 -50H1970V1130H-50Z".to_string() };
    let seed = (t * 6.).floor() as i64 % 50 + 1;
    let bredd = format!("{:.1}", (r / 4.).min(14.));
    Some(fframes::svgr!(<g>
        <defs><filter id="slutBoil" filterUnits="userSpaceOnUse" x="-100" y="-100" width="2120" height="1280">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
            <feDisplacementMap in="SourceGraphic" scale="2.5" />
        </filter></defs>
        <path d={svart} fill="#101010" fill-rule="evenodd" />
        {if r > 1. { fframes::svgr!(<path d={ring} fill="none" stroke="#fff8e0" stroke-width={bredd} stroke-linejoin="round" filter="url(#slutBoil)" />) } else { Svgr::empty() }}
    </g>))
}
