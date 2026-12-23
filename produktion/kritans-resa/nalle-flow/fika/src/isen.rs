//! Isens saker (106, PLATS=isen): snöflingan, isberget och isflaket med den lilla sälen. Repliker: avsnitt/106-bussen-till-isen/rost-3-fika.txt
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use std::f64::consts::{PI, TAU};

pub const SAKER: [Sak; 3] = [
    Sak { bild: "form-snoflinga.png", kontur: include_str!("../../../../../assets/rekvisita/snoflinga/cut/snoflinga-kontur-skarp.json"), wh: [1024., 1024.], s: 0.84, mitt: [1220., 495.],
        botten: "#3F86D4", platta: "#5F9FE0", plr: [430., 430.], linje: "hsl(214 75% 22%)", rit: 4.4, vanta: [410., 160.], liv: Liv::Dalar, fraga: 1.62, namn: 1.26, fakta: 1.69 },
    Sak { bild: "form-isberg.png", kontur: include_str!("../data/form-isberg-kontur.json"), wh: [1047., 688.], s: 0.84, mitt: [1310., 535.],
        botten: "#F28D3C", platta: "#F7A654", plr: [550., 430.], linje: "hsl(200 60% 24%)", rit: 4.0, vanta: [300., -215.], liv: Liv::Vaxer, fraga: 0.97, namn: 1.22, fakta: 2.23 },
    Sak { bild: "form-isflak.png", kontur: include_str!("../data/form-isflak-kontur.json"), wh: [1062., 369.], s: 0.87, mitt: [1325., 590.],
        botten: "#EE6C5F", platta: "#F48B7E", plr: [550., 430.], linje: "hsl(200 60% 24%)", rit: 3.6, vanta: [270., -260.], liv: Liv::Vilar, fraga: 1.05, namn: 1.35, fakta: 1.56 },
];

/// små flingor som dalar över rullgardinen, även bakom nallen: samma flinga som den stora
pub fn flingor<'a>(t: f64, fran: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    // egen liten bild: en bild som ritas i under halva sin storlek går via renderarens krympta kopior, och där blandades den ihop med sälens delar (23/12)
    let r: Vec<Svgr<'a>> = (0..14).filter_map(|i| {
        let i = i as f64; let u = t - fran - 0.16 * i; if u < 0. { return None; }
        let b = 74. + 14. * ((i * 5.).rem_euclid(4.));
        let x = 110. + (i * 773.).rem_euclid(1700.) + 26. * (TAU * u / 3.4 + i).sin();
        let y = -70. + (150. + 0.9 * b) * u;
        ctx.get_image("form-snoflinga-liten.png").map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) rotate({:.1})", 14. * (TAU * u / 4.6 + i).sin())} x={-b / 2.} y={-b / 2.} width={b} height={b} />))
    }).collect();
    fframes::svgr!(<g>{r}</g>)
}

/// flaket guppar, och sjunker lite när sälen landar
pub fn gupp(t: f64, liv: f64) -> f64 { let u = t - liv - HOPP; mjuk((t - liv) / 0.5) * 5. * (TAU * (t - liv) / 3.).sin() + if u > 0. { 16. * (PI * (u / 0.55).min(1.)).sin() * (-1.2 * u).exp() } else { 0. } }
const HOPP: f64 = 1.1;
/// tiden från det att sälen hoppar tills den ligger och blundar
pub const VILAR: f64 = HOPP + 1.6;

/// sälen (assets/rekvisita/sal-gra, läget "lägger sig och blundar" ur bygg.py): hoppar upp från höger i en båge, lägger sig och blundar
pub fn salen<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - liv) / HOPP; if u <= 0. { return Svgr::empty(); }
    let k = u.min(1.); let s = 0.52;   // aldrig under 0,5: se flingor()
    let x = 1360. + 700. * (1. - k); let y = 592. + 330. * (1. - k) - 330. * 4. * k * (1. - k) * 0.8 + gupp(t, liv);
    let lut = 26. * (1. - k) * (1. - 1.7 * k) ;
    let sov = mjuk((t - liv - HOPP - 0.35) / 1.2);
    let bl = 1. - mjuk((t - liv - HOPP - 1.15) / 0.4);
    let andas = 0.012 * (TAU * t / 3.).sin();
    let sy = 1. + andas - 0.06 * sov - 0.05 * bump(t, liv + HOPP, 0.35);
    let del = |n: &str, tr: String| -> Svgr<'a> { ctx.get_image(&format!("sal-{n}.png")).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} width="1024" height="1024" />)).into() };
    let hv = format!("translate({:.1} {:.1}) rotate({:.2} 299 654)", 6. * sov, 168. * sov, -6. * sov);
    let ry = 19.2 * bl;
    let oga = if bl < 0.2 { fframes::svgr!(<path d="M125.6 553 Q144 567.4 162.4 553" fill="none" stroke="#2B2523" stroke-width="6" stroke-linecap="round" />) }
        else { fframes::svgr!(<g><ellipse cx="144" cy="553" rx="16" ry={ry} fill="#2B2523" /><circle cx="139.5" cy={553. - 0.45 * ry} r={5.5 * bl} fill="#FFFFFF" opacity="0.88" /></g>) };
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({lut:.2}) scale({s} {:.4}) translate(-512 -960)", s * sy)}>
        {del("bakfena", format!("rotate({:.2} 851 813)", -4. * (TAU * t / 2.6).sin() * (1. - 0.7 * sov)))}
        {del("fena-1", format!("translate({:.1} {:.1})", 60. * sov, -40. * sov))}{del("body", String::new())}{del("fena-2", format!("rotate({:.2} 442 806)", -10. * sov))}
        <g transform={hv}>
            {del("huvud", String::new())}
            <ellipse cx="166" cy="615" rx="27" ry="20" fill="#E9A0A4" opacity="0.6" />
            {oga}
            <path d="M89 633 Q113 654 137 619" fill="none" stroke="#454D52" stroke-width="5" stroke-linecap="round" />
        </g>
    </g>)
}
