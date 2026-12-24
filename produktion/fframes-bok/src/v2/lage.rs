//! Lejonet Lage, rad för rad efter figur() och rita() i assets/karaktarer/lejonet-lage/premium/uttryck.html.
//! Svansen ligger först bakom allt, öronen ligger framför kroppen (utanför kroppsgruppen), nosfläcken (lage-nos.png) och nosen följer
//! ansiktet, ingen mage. Framför kroppen används samma armbild som bakom (arm-l.png), klappen -klapp-kopian. Tungan kommer ur kansloRita.
//! Utelämnat (som i de andra modulerna): skuggan, sakerna, kläderna och ligga/golv.
//! Tandmunnen och tårarna kommer ur delar.rs.
use super::delar::{self, Tand};
use crate::rigg::{Ansikte, Pose, kl, mix};
use crate::v2::{Vb, bild, del, f1, gnistor, ram};
use fframes::{FFramesContext, Svgr};

/// skapaBlinka(10)
pub const BLINK: u32 = 10;
const FOTTER: f64 = 947.;
const RIGG_ARM: [(f64, f64); 2] = [(236., 574.), (786., 572.)];
const RIGG_BEN: [(f64, f64); 2] = [(434., 838.), (601., 832.)];
const RIGG_ORA: [(f64, f64); 2] = [(360., 282.), (664., 280.)];
const RIGG_SVANS: (f64, f64) = (713., 772.);
const OGON: [[f64; 2]; 2] = [[420., 401.], [601., 401.]];
const KINDER: [[f64; 2]; 2] = [[383., 453.], [638., 452.]];
const MUNY: f64 = 47.;
const MUNS: f64 = 1.2;
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 36.;
const GNISTA: [f64; 2] = [52., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
const MUNRGB: [f64; 3] = [122., 42., 28.]; // MUNFARG #7a2a1c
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
    let bild = |fil: &str, tr: String, op: f64| bild(ctx, &format!("lage-{fil}.png"), tr, op);
    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // öronen framför manen: vrids bara kring basen och lutar med riktningen
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let ora_tr: [String; 2] = std::array::from_fn(|i| {
        let rot = (if i == 1 { 1. } else { -1. }) * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 10. } else { 3. });
        format!("{huvud_ora}{}", del(RIGG_ORA[i], rot, 0., lyft(RIGG_ORA[i].1) + a * (if nara(i) { -14. } else { 2. }), [1., 1.]))
    });

    // armarna: 0 bakom kroppen, 1 framför, 2 bara handen (-klapp). arm2: kopiorna för riktningsposen.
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
        let vis = if p.hand > 0.5 { if p.fram[i] > 0.85 { 2 } else { 0 } } else if p.fram[i] > 0.5 { 1 } else { 0 };
        arm_op[i][vis] = syns;
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    const ARM: [&str; 2] = ["arm-l", "arm-r"];
    const ARM_KLAPP: [&str; 2] = ["arm-l-klapp", "arm-r-klapp"];

    // benen: bakom kroppen eller framför (benFram)
    let ben_tr = [del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]),
        del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]])];
    let ben = |fram: bool| -> Vec<Svgr<'a>> {
        if (p.ben_fram > 0.5) != fram { return vec![]; }
        vec![bild("leg-l", ben_tr[0].clone(), 1.), bild("leg-r", ben_tr[1].clone(), 1.)]
    };

    // hela ansiktet (med nosfläcken) glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 450) translate(512 450) scale({} 1) translate(-512 -450)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));

    // ögonen
    let dy = f.ogon_y - 4. * u;
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = OGON[i];
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0]), f1(f.ogon_s[1]));
        let ly = -27. + f.lock[i] * 42.;
        let w = 18. * (1. - (ly / 26.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - 52. + f.bryn_y[i] + dy), f1(sg * f.bryn_v));
        let id = format!("lage-lock-{i}");
        let url = format!("url(#lage-lock-{i})");
        let tr = format!("translate({} {})", f1(x), f1(y + dy));
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={1. - f.glad[i]}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="18" ry="26" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" /></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={tr} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = KINDER.iter().map(|&[x, y]|
        fframes::svgr!(<ellipse cx={x} cy={y} rx="26" ry="16" fill={KIND} opacity={f.kind} />)).collect();

    // munnen: strecket från nosens underkant (485) till leendets mitt (506), leendet och den öppna munnen
    let (cx, b, le) = (512. + f.le_x * MUNS, f.le_bred, f.le);
    let (ey, qy) = (509. - 6. * le, 506. + 22. * le);
    let le_d = format!("M{} {} Q{} {} {} 506 Q{} {} {} {}", f1(cx - 34. * b), f1(ey), f1(cx - 17. * b), f1(qy), f1(cx), f1(cx + 17. * b), f1(qy), f1(cx + 34. * b), f1(ey));
    let (rx, ry, d, my) = (f.mun[0] * MUNS, f.mun[1] * MUNS, f.mun[2], f.mun[3] + MUNY);
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));   // tandmunRita: leendet försvinner när munnen öppnas
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));
    let nos_d = format!("M512 485 L{} {}", f1(cx), f1(my - 0.75 * topp + (506. - (my - 0.75 * topp)) * f.streck));

    // tungan (kansloRita) från munnens plats (munPunkt): den öppna munnens ruta (getBBox), annars leendets
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (mx, my, mb) = if 2. * rx > 1. {
            let y0 = my - 0.75 * topp;
            (cx, y0 + 0.62 * (my + 0.75 * h - y0), rx.max(10.))
        } else if (68. * b).abs() > 1. {
            // bågens (ey → 506, styrpunkt qy) lägsta och högsta punkt
            let tv = if (ey - 2. * qy + 506.).abs() > 1e-9 { kl(0., 1., (ey - qy) / (ey - 2. * qy + 506.)) } else { 0. };
            let v = (1. - tv) * (1. - tv) * ey + 2. * tv * (1. - tv) * qy + tv * tv * 506.;
            let (lo, hi) = (ey.min(506.).min(v), ey.max(506.).max(v));
            (cx, 0.5 * (lo + hi), (34. * b).abs().max(10.))
        } else { (512., 462., 20.) };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };

    let tandmun = delar::tandmun("lage", f, cx, [rx, ry, d, my], &mun_d, Some("#a33b45"), [Tand::Rund; 4]);
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);
    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);

    ram("lage", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {bild("tail", del(RIGG_SVANS, p.svans, 0., lyft(RIGG_SVANS.1), [1., 1.]), 1.)}
        {ben(false)}
        {bild(ARM[0], arm2_tr[0].clone(), arm2_op[0])}{bild(ARM[1], arm2_tr[1].clone(), arm2_op[1])}
        {bild(ARM[0], arm_tr[0].clone(), arm_op[0][0])}{bild(ARM[1], arm_tr[1].clone(), arm_op[1][0])}
        <g transform={kropp_tr}>
            {bild("body-tom", String::new(), 1.)}
            <g transform={drag_tr}>
                {bild("nos", String::new(), 1.)}
                <path d="M510 443 C530 443 547 445 547 455 C547 466 525 483 510 483 C495 483 473 466 473 455 C473 445 490 443 510 443 Z" fill="#562e29" />
                {kinder}
                {ogon}
                <path d={mun_d} fill={delar::mun_farg(f, MUNRGB)} />
                {tandmun}
                <g fill="none" stroke={MUNLINJE} stroke-width="6" stroke-linecap="round">
                    <path d={nos_d} />
                    <path d={le_d} opacity={le_op} />
                </g>
                {kanslor}
            </g>
        </g>
        {bild("ear-l", ora_tr[0].clone(), 1.)}{bild("ear-r", ora_tr[1].clone(), 1.)}
        {ben(true)}
        {bild(ARM[0], arm_tr[0].clone(), arm_op[0][1])}{bild(ARM[1], arm_tr[1].clone(), arm_op[1][1])}
        {bild(ARM_KLAPP[0], arm_tr[0].clone(), arm_op[0][2])}{bild(ARM_KLAPP[1], arm_tr[1].clone(), arm_op[1][2])}
        {gnistor(p.gnista, gx, gy, GNISTA)}
    </g>))
}
