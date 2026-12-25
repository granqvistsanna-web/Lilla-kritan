//! Humlan Humle, rad för rad efter figur() och rita() i assets/karaktarer/humlan-humle/premium/uttryck.html, byggd som pip.rs.
//! Antennerna rör sig som öron (`oron`), vingarna surrar med posens `vinge`, armarna är korta stumpar. Munnen är ritad i kod
//! (leende och öppen ellips), tungan (mums) kommer ur kansloRita.
//! Utelämnat (som i de andra modulerna): skuggan, sovbilden och zzz, sakerna, kläderna och ligga/golv.
//! Tårarna kommer ur delar.rs.
use super::delar;
use crate::rigg::{Ansikte, Pose, kl, mix};
use crate::v2::{Vb, bild, del, f1, gnistor, ram, tal};
use fframes::{FFramesContext, Svgr};

/// skapaBlinka(5)
pub const BLINK: u32 = 5;
const FOTTER: f64 = 925.;
const RIGG_ARM: [(f64, f64); 2] = [(240., 566.), (784., 566.)];
const RIGG_BEN: [(f64, f64); 2] = [(434., 847.), (602., 843.)];
const RIGG_ANTENN: [(f64, f64); 2] = [(410., 215.), (608., 215.)];
const RIGG_VINGE: [(f64, f64); 2] = [(272., 430.), (752., 430.)];
const OGON: [[f64; 2]; 2] = [[411., 403.], [612., 403.]];
const KINDER: [[f64; 2]; 2] = [[361., 459.], [662., 459.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 28.;
const GNISTA: [f64; 2] = [46., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#7a3a1c";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";
// KANSLOR0 i rigg-motor.js
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let (a, sida) = (r.abs(), if r > 0. { 1. } else if r < 0. { -1. } else { 0. });
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let del = |punkt, grader, dx, dy, skala| del(sx, punkt, grader, dx, dy, skala);
    let bild = |fil: &str, tr: String, op: f64| bild(ctx, &format!("humle-{fil}.png"), tr, op);
    // huvud(): skak och nick lägger förskjutningen framför ansiktet, boj skjuvar hela figuren från fötterna
    let (sk, ni) = (p.skak[0], p.nick[0]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // antennerna och vingarna
    let or = [f.oron[0] + p.oron[0], f.oron[1] + p.oron[1]];
    let antenn_tr: [String; 2] = std::array::from_fn(|i| {
        let y = RIGG_ANTENN[i].1;
        let g = 11. * r + if i == 0 { -0.5 * or[0] } else { 0.5 * or[1] };
        del(RIGG_ANTENN[i], g, 22. * r, lyft(y) + 4. * a - 10. * u, [1., 1.])
    });
    let vinge = tal(&p.ovrigt, "vinge");
    let vinge_tr: [String; 2] = std::array::from_fn(|i| del(RIGG_VINGE[i], if i == 0 { vinge } else { -vinge }, 0., lyft(RIGG_VINGE[i].1), [1., 1.]));

    // armarna: 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp). arm2: kopiorna för riktningsposen.
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let vinkel = sg * (f.armar[i] + p.armar[i]);
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y;
        let dx = sg * if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        if p.gang > 0. {
            let sd = if sida != 0. { sida } else { 1. };
            let bak = (i == 0) == (sd > 0.);
            let g = p.gang;
            let (tv, tdx, tdy) = if bak { (sd * (-18. + 14. * p.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 60., 10.) };
            arm_tr[i] = del(RIGG_ARM[i], mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g, [1., 1.]);
            arm_op[i][if bak && g > 0.5 { 1 } else { 0 }] = 1.;
            continue;
        }
        const IN: f64 = 200.;
        if nara(i) {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx, y0 - 45. * aa, [1., 1.]);
            arm2_tr[i] = del(RIGG_ARM[i], vinkel - sg * 16. * aa, dx + sg * (10. * aa + IN * (1. - aa)), y0 + 40. * aa, [1., 1.]);
        } else {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx + sg * IN * aa, y0, [1., 1.]);
        }
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        arm_op[i][vis] = syns;
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    const ARM: [&str; 2] = ["arm-l", "arm-r"];
    const ARM_FRAM: [&str; 2] = ["arm-l-fram", "arm-r-fram"];
    const ARM_KLAPP: [&str; 2] = ["arm-l-klapp", "arm-r-klapp"];

    // benen: bakom kroppen eller framför (benFram)
    let ben_tr = [del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]),
        del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]])];
    let ben = |fram: bool| -> Vec<Svgr<'a>> {
        if (p.ben_fram > 0.5) != fram { return vec![]; }
        vec![bild("leg-l", ben_tr[0].clone(), 1.), bild("leg-r", ben_tr[1].clone(), 1.)]
    };

    // hela ansiktet glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // ögonen
    let dy = f.ogon_y - 4. * u;
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = OGON[i];
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0]), f1(f.ogon_s[1]));
        let ly = -30. + f.lock[i] * 46.;
        let w = 21. * (1. - (ly / 29.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let (gr, gcx) = (7. + 2.5 * f.glans, -7. - 1.5 * f.glans);
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - 58. + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("humle-lock-{i}");
        let url = format!("url(#humle-lock-{i})");
        let tr = format!("translate({} {})", f1(x), f1(y + dy));
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={(1. - f.glad[i]) * (1. - f.sov)}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="20" ry="28" fill={LINJE} /><circle cx={gcx} cy="-12" r={gr} fill="#fff" /><circle cx="7" cy="11" r="4" fill="#fff" opacity={f.glans} /></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-24 7 Q0 -21 24 7" transform={tr.clone()} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-22 -2 Q0 16 22 -2" transform={tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-18 3 Q0 -7 18 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = KINDER.iter().map(|&[x, y]|
        fframes::svgr!(<ellipse cx={x} cy={y} rx="34" ry="21" fill={KIND} opacity={f.kind} />)).collect();

    // munnen: leendet och en öppen mun (ellips) som tar över när mun öppnas
    let (cx, b, le) = (513. + f.le_x, f.le_bred, f.le);
    let le_d = format!("M{} 438 Q{} {} {} 438", f1(cx - 26. * b), f1(cx), f1(438. + 22. * le), f1(cx + 26. * b));
    let [mrx, mry, _, _] = f.mun;
    let (rx, ry) = (mrx.max(0.01), (0.8 * mry).max(0.01));
    let mun_op = if mry > 1. { 1. } else { 0. };

    // tungan (kansloRita) från munnens plats (munPunkt): den öppna munnens ruta, annars leendets
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (mx, my, mb) = if mun_op > 0.5 && 2. * rx > 1. { (cx, (448. - ry) + 2. * ry * 0.62, rx.max(10.)) }
            else if (52. * b).abs() > 1. { (cx, 438. + 5.5 * le, (26. * b).abs().max(10.)) } else { (512., 462., 20.) };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };

    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);
    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);

    ram("humle", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {bild("wing-l", vinge_tr[0].clone(), 1.)}{bild("wing-r", vinge_tr[1].clone(), 1.)}
        {bild("antenn-l", antenn_tr[0].clone(), 1.)}{bild("antenn-r", antenn_tr[1].clone(), 1.)}
        {ben(false)}
        {bild(ARM[0], arm2_tr[0].clone(), arm2_op[0])}{bild(ARM[1], arm2_tr[1].clone(), arm2_op[1])}
        {bild(ARM[0], arm_tr[0].clone(), arm_op[0][0])}{bild(ARM[1], arm_tr[1].clone(), arm_op[1][0])}
        <g transform={kropp_tr}>
            {bild("body", String::new(), 1.)}
            <g transform={drag_tr}>
                {kinder}
                {ogon}
                <g>
                    <ellipse cx={cx} cy="448" rx={rx} ry={ry} fill={MUNFARG} opacity={mun_op} />
                    <path d={crate::rigg::sned(&le_d, f.sned)} fill="none" stroke={MUNLINJE} stroke-width="6" stroke-linecap="round" opacity={f.streck} />
                </g>
                {kanslor}
            </g>
        </g>
        {ben(true)}
        {bild(ARM_FRAM[0], arm_tr[0].clone(), arm_op[0][1])}{bild(ARM_FRAM[1], arm_tr[1].clone(), arm_op[1][1])}
        {bild(ARM_KLAPP[0], arm_tr[0].clone(), arm_op[0][2])}{bild(ARM_KLAPP[1], arm_tr[1].clone(), arm_op[1][2])}
        {gnistor(p.gnista, gx, gy, GNISTA)}
    </g>))
}
