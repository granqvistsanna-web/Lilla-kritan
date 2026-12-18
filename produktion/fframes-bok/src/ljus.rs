//! Ljuset i boken som förinställningar, var och en med sin GRADERING-matris (PBR-glansen bort, passad med passa.py mot three.js).
//! En matris per ljus: provets matris (varmt ljus) gav fel 5 av 255 i vinterljuset. Ett nytt ljus får en ny matris, passad en gång.
use fframes::three_d::*;

pub fn hex(s: &str) -> Rgb { Rgb::hex(u32::from_str_radix(s.trim_start_matches('#'), 16).unwrap_or(0)) }

pub struct Ljus { pub gradering: &'static str }

/// vinterljuset (072, boken.js: ljuset(scen, { himmel: ['#F4F8FF', '#C8D2DC', 2.3], sol: ['#FFF6EA', 2.0], hojd: 4.4 })), ingen molnskugga.
/// Matrisen passad mot 072 i three.js: 9 715 jämna rutor vid elva tider, medelfel 1–2,7 av 255 (18/12)
pub fn vinter(scen: &mut Scene) -> Ljus {
    scen.add(Node::light(Light::hemisphere(hex("#F4F8FF"), hex("#C8D2DC"), 2.3)));
    scen.add(Node::light(Light::directional(hex("#FFF6EA"), 2.0, vec3(-2.2, 4.4, 3.0)).with_shadow(Shadow {
        map_size: 4096, softness: 8.0, bias: 1.5,
        bounds: Some(Aabb::from_points([vec3(-2.6, -0.1, -2.6), vec3(2.6, 2.0, 2.6)])), ..Default::default() })));
    Ljus { gradering: "0.904 0.345 -0.184 0 -0.0190  -0.006 1.148 -0.041 0 -0.0454  -0.125 0.322 0.904 0 -0.0441  0 0 0 1 0" }
}
