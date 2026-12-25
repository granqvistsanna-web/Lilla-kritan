//! Igelkotten Igge, rad för rad efter figur() och rita() i assets/karaktarer/igelkotten-igge/premium/uttryck.html, byggd som gurra.rs.
//! Igge har inga öron (`oron` gör ingenting) och ingen svans. Armarna saknar vit kant: en kopia med kant (-kant) ligger bakom
//! kroppen och följer armen bakom (i JS med en MutationObserver: samma transform och opacity), så att kanten bara syns utanför taggarna.
//! Tungan (mums, usch) kommer ur kansloRita, med munPunkt räknad som bågarnas omskrivande ruta.
//! Utelämnat (som i de andra modulerna): skuggan och ligga/golv. Tårarna kommer ur delar.rs.
use super::delar;
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use crate::v2::{Vb, bild, del, f1, gnistor, ram};
use fframes::{FFramesContext, Svgr};

/// skapaBlinka(6)
pub const BLINK: u32 = 6;
const FOTTER: f64 = 928.;
const RIGG_ARM: [(f64, f64); 2] = [(252., 540.), (772., 540.)];
const RIGG_BEN: [(f64, f64); 2] = [(430., 818.), (610., 812.)];
const OGON: [[f64; 2]; 2] = [[420., 402.], [601., 401.]];
const KINDER: [[f64; 2]; 2] = [[383., 452.], [636., 451.]];
const MY: f64 = 8.;
// KAWAII
const KAWAII_OGON: [[f64; 2]; 2] = [[414., 418.], [607., 417.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[375., 462.], [644., 461.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 33.;
const GNISTA: [f64; 2] = [51., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";
const NASA: &str = "#3a1f19";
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
    let bild = |fil: &str, tr: String, op: f64| bild(ctx, &format!("igge-{fil}.png"), tr, op);
    // huvud(): skak och nick lägger förskjutningen framför ansiktet, boj skjuvar hela figuren från fötterna
    let (sk, ni) = (p.skak[0], p.nick[0]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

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
    const ARM_KANT: [&str; 2] = ["arm-l-kant", "arm-r-kant"];

    // benen: bakom kroppen eller framför (benFram)
    let ben_tr = [del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]),
        del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]])];
    let ben = |fram: bool| -> Vec<Svgr<'a>> {
        if (p.ben_fram > 0.5) != fram { return vec![]; }
        vec![bild("leg-l", ben_tr[0].clone(), 1.), bild("leg-r", ben_tr[1].clone(), 1.)]
    };

    // hela ansiktet (med nosfläcken) glider med riktningen och blicken, magen följer 40 %
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let mage_tr = format!("translate({} {})", f1(0.4 * fx), f1(0.4 * fy));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // ögonen
    let kk = f.kawaii;
    let os = mix2([1., 1.], KAWAII_SKALA, kk);
    let dy = f.ogon_y - 4. * u;
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = mix2(OGON[i], KAWAII_OGON[i], kk);
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os[0]), f1(f.ogon_s[1] * os[1]));
        let ly = -26. + f.lock[i] * 40.;
        let w = 17. * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let sov_tr = format!("translate({} {}) scale({} 1)", f1(x), f1(y + dy), f1(1. + 0.3 * kk));
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), f1(1. + 0.25 * kk));
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - 52. - 14. * kk + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("igge-lock-{i}");
        let url = format!("url(#igge-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={(1. - f.glad[i]) * (1. - f.sov)}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="18" ry="25" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kk} />
                    <g opacity={kk}><circle cx="-5.4" cy="-9.5" r="7.2" fill="#fff" /><circle cx="5.8" cy="9" r="2.5" fill="#fff" /><circle cx="7" cy="-13" r="1.9" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kk);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="32" ry="20" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: strecket från nosen, två bågar och den öppna munnen
    let (cx, b, le) = (511. + f.le_x, f.le_bred, f.le);
    let ey = 478. - 15. * le;
    let nos_d = format!("M511 446 L{} {}", f1(cx), f1(466. + 12. * f.streck));
    let le_d = format!("M{} {} Q{} {} {} 478 Q{} {} {} {}", f1(cx - 29. * b), f1(ey), f1(cx - 15. * b), f1(478. + 4. * le), f1(cx), f1(cx + 15. * b), f1(478. + 4. * le), f1(cx + 29. * b), f1(ey));
    let [rx, ry, d, my0] = f.mun;
    let (my, h) = (my0 + MY, ry * 4. / 3.);
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    // tungan (kansloRita) från munnens plats (munPunkt): den öppna munnens ruta, annars leendets
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (mx, my_p, mb) = if 2. * rx > 1. { (cx, my - 0.75 * topp + 0.75 * (topp + h) * 0.62, rx.max(10.)) }
            else if 58. * b > 1. { (cx, 478. + (-15. + 16. / 23.) / 2. * le, (29. * b).max(10.)) } else { (512., 462., 20.) };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my_p), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);

    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);

    ram("igge", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {ben(false)}
        {bild(ARM_KANT[0], arm2_tr[0].clone(), arm2_op[0])}{bild(ARM_KANT[1], arm2_tr[1].clone(), arm2_op[1])}
        {bild(ARM_KANT[0], arm_tr[0].clone(), arm_op[0][0])}{bild(ARM_KANT[1], arm_tr[1].clone(), arm_op[1][0])}
        <g transform={kropp_tr.clone()}>{bild("body-tom", String::new(), 1.)}</g>
        {bild(ARM[0], arm2_tr[0].clone(), arm2_op[0])}{bild(ARM[1], arm2_tr[1].clone(), arm2_op[1])}
        {bild(ARM[0], arm_tr[0].clone(), arm_op[0][0])}{bild(ARM[1], arm_tr[1].clone(), arm_op[1][0])}
        <g transform={kropp_tr}>
            {bild("skiva", String::new(), 1.)}
            {bild("mage", mage_tr, 1.)}
            <g transform={drag_tr}>
                {bild("nos", String::new(), 1.)}
                <ellipse cx="510" cy="432" rx="18" ry="13.5" fill={NASA} />
                <path d="M511 442 V451" stroke={NASA} stroke-width="6" stroke-linecap="round" fill="none" />
                <circle cx="503" cy="426" r="4.5" fill="#fff" opacity="0.85" />
                {kinder}
                {ogon}
                <g>
                    <path d={mun_d} fill={MUNFARG} />
                    <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round">
                        <path d={nos_d} />
                        <path d={crate::rigg::sned(&le_d, f.sned)} opacity={f.streck} />
                    </g>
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
