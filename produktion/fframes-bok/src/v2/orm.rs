//! Ormen Olle, rad för rad efter figur() och rita() i assets/karaktarer/ormen-olle/premium/uttryck.html, byggd som humle.rs.
//! Ansiktet (ögon, näsborrar, kluven tunga, flinet) sitter på huvudet i ormen-body.png. Armar och ben finns bara för samma API
//! (alla deras bilder är den helt genomskinliga ormen-tom.png), så de ritas inte; kinderna har opacity 0 i JS och ritas inte.
//! Utelämnat (som i de andra modulerna): skuggan, sakerna, kläderna och ligga/golv. Tårarna kommer ur delar.rs.
use super::delar;
use crate::rigg::{Ansikte, Pose, kl, mix};
use crate::v2::{Vb, bild, f1, ram};
use fframes::{FFramesContext, Svgr};
use std::f64::consts::PI;

/// skapaBlinka(41)
pub const BLINK: u32 = 41;
const FOTTER: f64 = 973.;
// RIGG arm-l/arm-r (för gnistans mitt)
const RIGG_ARM: [(f64, f64); 2] = [(420., 700.), (620., 700.)];
const OGON: [[f64; 2]; 2] = [[452., 252.], [568., 246.]];
const KINDER: [[f64; 2]; 2] = [[414., 326.], [608., 342.]]; // bara för tårarna (kinderna ritas inte)
// KAWAII.ogon och .skala
const KW_OGON: [[f64; 2]; 2] = [[448., 258.], [574., 252.]];
const KW_SKALA: [f64; 2] = [1.35, 1.45];
const MUNX: f64 = 0.9;
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 35.;
const GNISTA: [f64; 2] = [50., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#2a1d1a";
const MUNFARG: &str = "#7a2a1c";
// KANSLOR0 i rigg-motor.js
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";

type Punkt = [f64; 2];
/// rutan (x0, y0, x1, y1) kring bezierbitar (kubiska; kvadratiska höjda till kubiska), som getBBox() för munPunkt
fn ruta(bitar: &[[Punkt; 4]]) -> [f64; 4] {
    let mut b = [f64::MAX, f64::MAX, f64::MIN, f64::MIN];
    for p in bitar {
        for n in 0..=200 {
            let t = n as f64 / 200.;
            let u = 1. - t;
            let k = [u * u * u, 3. * u * u * t, 3. * u * t * t, t * t * t];
            let x: f64 = (0..4).map(|i| k[i] * p[i][0]).sum();
            let y: f64 = (0..4).map(|i| k[i] * p[i][1]).sum();
            b = [b[0].min(x), b[1].min(y), b[2].max(x), b[3].max(y)];
        }
    }
    b
}
fn kvadr(a: Punkt, c: Punkt, b: Punkt) -> [Punkt; 4] {
    let m = |p: Punkt| [p[0] + 2. / 3. * (c[0] - p[0]), p[1] + 2. / 3. * (c[1] - p[1])];
    [a, m(a), m(b), b]
}

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let a = r.abs();
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    // huvud(): skak och nick lägger förskjutningen framför ansiktet, boj skjuvar hela figuren från fötterna
    let (sk, ni) = (p.skak[0], p.nick[0]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // ansiktet glider med riktningen (mest åt nosen till) och blicken
    let (fx, fy) = ((if r < 0. { 24. } else { 10. }) * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 515 300) translate(515 300) scale({} 1) translate(-515 -300)", f1(fx), f1(fy), f1(3. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // ögonen
    let kw = kl(0., 1., f.kawaii);
    let dy = f.ogon_y - 4. * u;
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let (x, y) = (mix(OGON[i][0], KW_OGON[i][0], kw), mix(OGON[i][1], KW_OGON[i][1], kw));
        let (os0, os1) = (mix(1., KW_SKALA[0], kw), mix(1., KW_SKALA[1], kw));
        // ögat kläms ihop och byts mot bågen vid 0,5
        let stang = f.glad[i].max(f.sov);
        let byt = stang >= 0.5;
        let kram = 1. - 0.5 * (stang / 0.5).min(1.);
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os0), f1(f.ogon_s[1] * os1 * kram));
        let ly = -25. + f.lock[i] * 38.;
        let w = 16. * (1. - (ly / 24.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let sg = if i == 1 { 1. } else { -1. };
        let oy = f.ogon_s[1] * os1;
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + f.titt[0]), f1(y + dy + 0.5 * f.titt[1] - 52. - 30. * (oy - 1.) + f.bryn_y[i]), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("orm-lock-{i}");
        let url = format!("url(#orm-lock-{i})");
        let sov_tr = format!("translate({} {}) scale({} {})", f1(x), f1(y + dy), f1(1. + 0.3 * kw), f1(1. + 0.15 * kw));
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), f1(1. + 0.25 * kw));
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={if byt { 0. } else { 1. }}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}>
                    <ellipse rx="20" ry="28" fill={LINJE} />
                    <circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g>
                </g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={kl(0., 1., f.lock[i] * 8.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={if byt && f.glad[i] > f.sov { 1. } else { 0. }} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={if byt && f.sov >= f.glad[i] { 1. } else { 0. }} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();

    // ormens mun: flinet från nosens framkant; den öppna munnen på flinet, ett öppet flin när d >= 0,5
    let cx = 438. + f.le_x;
    let (k, bb) = (f.le, f.le_bred);
    let (ax, ay, bx, by) = (350. + f.le_x, 350. + f.sned, 512. + f.le_x + 40. * (bb - 1.), 364. - f.sned);
    let sg = if k < 0. { -1. } else { 1. };
    let le_d = format!("M{} {} C{} {} {} {} {} {} q6 {} {} {}", f1(ax), f1(ay), f1(ax + 50.), f1(ay + 34. * k), f1(bx - 36.), f1(by + 18. * k),
        f1(bx), f1(by), f1(-4. * k), f1(8. * sg), f1(-12. * k));
    let [rx0, ry, d, my0] = f.mun;
    let (rx, my) = (rx0 * MUNX * 1.5, my0 - 462. + 372.);
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let flin = rx0 > 0. && d >= 0.5;
    let (w, ty, dj) = (28. + rx0 * 1.5, 362., (ry * 1.15).min(28.));
    let mun_d = if flin {
        format!("M{} {} Q{} {} {} {} Q{} {} {} {} Q{} {} {} {}Z", f1(cx - w), f1(ty - 8.), f1(cx), f1(ty + 16.), f1(cx + w), f1(ty - 6.),
            f1(cx + w * 0.4), f1(ty + 16. + dj), f1(cx), f1(ty + 14. + dj), f1(cx - w * 0.5), f1(ty + 14. + dj), f1(cx - w), f1(ty - 8.))
    } else {
        format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
            f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my))
    };

    // tungan (kansloRita) från munnens plats (munPunkt): den öppna munnens ruta, annars flinets
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let oppen = if flin {
            ruta(&[kvadr([cx - w, ty - 8.], [cx, ty + 16.], [cx + w, ty - 6.]),
                kvadr([cx + w, ty - 6.], [cx + w * 0.4, ty + 16. + dj], [cx, ty + 14. + dj]),
                kvadr([cx, ty + 14. + dj], [cx - w * 0.5, ty + 14. + dj], [cx - w, ty - 8.])])
        } else {
            ruta(&[[[cx - rx, my], [cx - rx, my - topp], [cx + rx, my - topp], [cx + rx, my]],
                [[cx + rx, my], [cx + rx, my + h], [cx - rx, my + h], [cx - rx, my]]])
        };
        let b = if oppen[2] - oppen[0] > 1. { Some((oppen, 0.62)) } else {
            let le = ruta(&[[[ax, ay], [ax + 50., ay + 34. * k], [bx - 36., by + 18. * k], [bx, by]],
                kvadr([bx, by], [bx + 6., by - 4. * k], [bx + 8. * sg, by - 12. * k])]);
            if le[2] - le[0] > 1. { Some((le, 0.5)) } else { None }
        };
        let (mx, my_t, mb) = match b {
            Some((b, del)) => ((b[0] + b[2]) / 2., b[1] + (b[3] - b[1]) * del, ((b[2] - b[0]) / 2.).max(10.)),
            None => (512., 462., 20.),
        };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my_t), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);

    // klappgnistan (ormens strecken börjar 16 px ut, inte 22 som v2::gnistor)
    let gn = p.gnista;
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);
    let gnistor: Vec<Svgr<'a>> = if gn > 0. && gn < 1. {
        [-172f64, -142., -38., -8.].iter().flat_map(|v| {
            let v = v.to_radians();
            let r0 = GNISTA[0] + 16. * gn;
            let r1 = r0 + GNISTA[1] * (0.5 + 0.5 * (PI * (2. * gn).min(1.)).sin());
            let d = format!("M{} {} L{} {}", f1(gx + r0 * v.cos()), f1(gy + r0 * v.sin()), f1(gx + r1 * v.cos()), f1(gy + r1 * v.sin()));
            let op = (3. * (PI * gn).sin()).min(1.);
            [fframes::svgr!(<path d={d.clone()} fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity={op} />),
             fframes::svgr!(<path d={d} fill="none" stroke="#7a4a32" stroke-width="9" stroke-linecap="round" opacity={op} />)]
        }).collect()
    } else { vec![] };

    let ormtunga = if f.streck > 0.5 && f.mun[0] == 0. && f.le > 0.5 { 1. } else { 0. };

    ram("orm", vb, s, t, fframes::svgr!(<g transform={figuren}>
        <g transform={kropp_tr}>
            {bild(ctx, "ormen-body.png", String::new(), 1.)}
            <g transform={drag_tr}>
                {ogon}
                <g fill="#2a1d1a" opacity="0.8">
                    <ellipse cx="358" cy="314" rx="4.5" ry="7" transform="rotate(-18 358 314)" />
                    <ellipse cx="380" cy="308" rx="4.5" ry="7" transform="rotate(-12 380 308)" />
                </g>
                <path d="M354 352 Q338 356 322 354 L308 344 M322 354 L308 364" fill="none" stroke="#e0607a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity={ormtunga} />
                <g>
                    <path d={mun_d} fill={MUNFARG} />
                    <path d={le_d} fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round" opacity={f.streck} />
                </g>
                {kanslor}
            </g>
        </g>
        {gnistor}
    </g>))
}
