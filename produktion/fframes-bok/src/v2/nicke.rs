//! Nyckelpigan Nicke, rad för rad efter figur() och rita() i assets/karaktarer/nyckelpigan-nicke/premium/uttryck.html, byggd som humle.rs.
//! Antennerna rör sig som öron (`oron`, och `vick`), vingarna (`vinge` [synlighet, vinkel]) är ritade i kod bakom skalet, armarna göms
//! med GOM och lyfts ut med UT. Munnen är ritad i kod (leende och öppen mun), tungan (mums, usch) kommer ur kansloRita.
//! Utelämnat (som i de andra modulerna): skuggan, sakerna, kläderna och ligga/golv. Tårarna kommer ur delar.rs.
use super::delar;
use crate::rigg::{Ansikte, Pose, kl, mix};
use crate::v2::{Vb, bild, del, f1, gnistor, par, ram, tal};
use fframes::{FFramesContext, Svgr};

/// skapaBlinka(13)
pub const BLINK: u32 = 13;
const FOTTER: f64 = 942.;
const MY: f64 = 4.;
const RIGG_ARM: [(f64, f64); 2] = [(260., 563.), (755., 559.)];
const RIGG_BEN: [(f64, f64); 2] = [(457., 785.), (573., 782.)];
const RIGG_ORA: [(f64, f64); 2] = [(433., 215.), (578., 212.)];
const VINGROT: [[f64; 2]; 2] = [[320., 400.], [704., 400.]];
const OGON: [[f64; 2]; 2] = [[418., 401.], [601., 400.]];
const KINDER: [[f64; 2]; 2] = [[378., 460.], [643., 457.]];
// KAWAII.ogon, .skala, .kinder
const KW_OGON: [[f64; 2]; 2] = [[399., 420.], [620., 419.]];
const KW_SKALA: [f64; 2] = [1.4, 1.5];
const KW_KINDER: [[f64; 2]; 2] = [[369., 469.], [651., 467.]];
// GOM och UT
const GOM_FRAN: f64 = 26.;
const GOM_TILL: f64 = 80.;
const GOM_RAMP: f64 = 12.;
const GOM_IN: f64 = 110.;
const UT_FRAN: f64 = 68.;
const UT_TILL: f64 = 90.;
const UT_UT: f64 = 36.;
const UT_UPP: f64 = 20.;
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 35.;
const GNISTA: [f64; 2] = [50., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#2a1d1a";
const MUNFARG: &str = "#4a1418";
const KIND: &str = "#f8acb8";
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
    let bild = |fil: &str, tr: String, op: f64| bild(ctx, &format!("nicke-{fil}.png"), tr, op);
    // huvud(): skak och nick lägger förskjutningen framför ansiktet och antennerna, boj skjuvar hela figuren från fötterna
    let ([sk, sl], [ni, nl]) = (p.skak, p.nick);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if sl != 0. || nl != 0. { format!("translate({} {}) ", f1(10. * sl), f1(8. * nl)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // antennerna (ear-l, ear-r); aa: så mycket armarna följer riktningen
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;
    let vick = tal(&p.ovrigt, "vick");
    let ora_tr: [String; 2] = std::array::from_fn(|i| {
        let y = RIGG_ORA[i].1;
        let rot = if i == 1 { 1. } else { -1. } * (f.oron[i] + p.oron[i]) + sida * a * if nara(i) { 10. } else { 6. } + 0.6 * vick;
        format!("{huvud_ora}{}", del(RIGG_ORA[i], rot, 18. * r, lyft(y) + 4. * a - 6. * u, [1., 1.]))
    });

    // armarna: 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp). arm2: kopiorna för riktningsposen.
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let va = f.armar[i] + p.armar[i];
        let vinkel = sg * va;
        let sm = |x: f64| { let x = kl(0., 1., x); x * x * (3. - 2. * x) };
        let bak = 1. - p.fram[i];
        let gom = bak * sm((va - GOM_FRAN) / GOM_RAMP) * sm((GOM_TILL - va) / GOM_RAMP);
        let ut = bak * sm((va - UT_FRAN) / (UT_TILL - UT_FRAN));
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y - UT_UPP * ut;
        let dx = sg * if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] } + sg * GOM_IN * gom - sg * UT_UT * ut;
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
        let v2 = aa * (1. - ut);
        if nara(i) {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx, y0 - 45. * v2, [1., 1.]);
            arm2_tr[i] = del(RIGG_ARM[i], vinkel - sg * 16. * aa, dx + sg * (10. * v2 + IN * (1. - v2)), y0 + 40. * v2, [1., 1.]);
        } else {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx + sg * IN * aa, y0, [1., 1.]);
        }
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        arm_op[i][vis] = syns;
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }

    // benen: bakom kroppen eller framför (benFram)
    let ben_tr = [del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]),
        del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]])];
    let ben = |fram: bool| -> Vec<Svgr<'a>> {
        if (p.ben_fram > 0.5) != fram { return vec![]; }
        vec![bild("leg-l", ben_tr[0].clone(), 1.), bild("leg-r", ben_tr[1].clone(), 1.)]
    };

    // vingarna (flaxa): två genomskinliga vingar, en blekare kopia 14° längre bak
    let [vv, va] = par(&p.ovrigt, "vinge");
    let vingar: Vec<Svgr<'a>> = if vv > 0.001 {
        (0..2).map(|i| {
            let [x, y] = VINGROT[i];
            let sg = if i == 1 { 1. } else { -1. };
            let tr = |extra: f64| format!("translate({} {}) rotate({}) scale({})", f1(x), f1(y + lyft(y)), f1(-sg * (30. + va + extra)), f1(vv));
            let cx = sg * 118.;
            let d = format!("M{} 0 Q{} -10 {} 0", sg * 30., sg * 120., sg * 222.);
            fframes::svgr!(<g>
                <ellipse cx={cx} rx="128" ry="58" fill="#d4eaf8" fill-opacity="0.4" stroke="#fff" stroke-opacity="0.4" stroke-width="9" transform={tr(14.)} />
                <ellipse cx={cx} rx="128" ry="58" fill="#d4eaf8" fill-opacity="0.95" stroke="#fff" stroke-opacity="0.95" stroke-width="9" transform={tr(0.)} />
                <path d={d} fill="none" stroke="#c4dbe8" stroke-width="4" stroke-linecap="round" transform={tr(0.)} />
            </g>)
        }).collect()
    } else { vec![] };

    // hela ansiktet glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // ögonen
    let kw = kl(0., 1., f.kawaii);
    let dy = f.ogon_y - 4. * u;
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let (x, y) = (mix(OGON[i][0], KW_OGON[i][0], kw), mix(OGON[i][1], KW_OGON[i][1], kw));
        let (os0, os1) = (mix(1., KW_SKALA[0], kw), mix(1., KW_SKALA[1], kw));
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os0), f1(f.ogon_s[1] * os1));
        let ly = -26. + f.lock[i] * 40.;
        let w = 17. * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - 52. - 14. * kw + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("nicke-lock-{i}");
        let url = format!("url(#nicke-lock-{i})");
        let sov_tr = format!("translate({} {}) scale({} {})", f1(x), f1(y + dy), f1(1. + 0.3 * kw), f1(1. + 0.15 * kw));
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), f1(1. + 0.25 * kw));
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={(1. - f.glad[i]) * (1. - f.sov)}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}>
                    <ellipse rx="18" ry="26" fill={LINJE} />
                    <circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g>
                </g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={kl(0., 1., f.lock[i] * 8.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| {
        let (x, y) = (mix(KINDER[i][0], KW_KINDER[i][0], kw), mix(KINDER[i][1], KW_KINDER[i][1], kw));
        fframes::svgr!(<ellipse cx={x} cy={y} rx="33" ry="24" fill={KIND} opacity={f.kind} />)
    }).collect();

    // munnen: leendet och en öppen mun
    let (cx, b, le) = (510. + f.le_x, f.le_bred, f.le);
    let ey = 465. - 22. * le;
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - 31. * b), f1(ey), f1(cx), f1(465. + 22. * le), f1(cx + 31. * b), f1(ey));
    let [rx, ry, d, my0] = f.mun;
    let my = my0 + MY;
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z",
        f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    // tungan (kansloRita) från munnens plats (munPunkt): den öppna munnens ruta, annars leendets
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (mx, my_t, mb) = if 2. * rx.abs() > 1. {
            let (top, bot) = (my - ry * (1. - d), my + ry);
            (cx, top + (bot - top) * 0.62, rx.abs().max(10.))
        } else if (62. * b).abs() > 1. { (cx, (ey + 465.) / 2., (31. * b).abs().max(10.)) } else { (512., 462., 20.) };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my_t), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);

    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);

    ram("nicke", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {vingar}
        {bild("ear-l", ora_tr[0].clone(), 1.)}{bild("ear-r", ora_tr[1].clone(), 1.)}
        {ben(false)}
        {bild("arm-l", arm2_tr[0].clone(), arm2_op[0])}{bild("arm-r", arm2_tr[1].clone(), arm2_op[1])}
        {bild("arm-l", arm_tr[0].clone(), arm_op[0][0])}{bild("arm-r", arm_tr[1].clone(), arm_op[1][0])}
        <g transform={kropp_tr}>
            {bild("body", String::new(), 1.)}
            <g transform={drag_tr}>
                {kinder}
                {ogon}
                <g>
                    <path d={mun_d} fill={MUNFARG} />
                    <path d={crate::rigg::sned(&le_d, f.sned)} fill="none" stroke={MUNLINJE} stroke-width="6" stroke-linecap="round" opacity={f.streck} />
                </g>
                {kanslor}
            </g>
        </g>
        {ben(true)}
        {bild("arm-l-fram", arm_tr[0].clone(), arm_op[0][1])}{bild("arm-r-fram", arm_tr[1].clone(), arm_op[1][1])}
        {bild("arm-l-klapp", arm_tr[0].clone(), arm_op[0][2])}{bild("arm-r-klapp", arm_tr[1].clone(), arm_op[1][2])}
        {gnistor(p.gnista, gx, gy, GNISTA)}
    </g>))
}
