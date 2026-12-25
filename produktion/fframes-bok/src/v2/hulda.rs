//! Hästen Hulda, rad för rad efter figur() och rita() i assets/karaktarer/hasten-hulda/premium/uttryck.html, byggd som hugo.rs.
//! Skillnader mot Hugo: ståöronen ligger bakom kroppsbilden (före hulda-body.png), nosfläcken är bakad i kroppen (ingen nos i kod),
//! munnen är en båge under näsborrarna och ansiktet glider bara lite i riktningen. Tungan (mums) kommer ur kansloRita.
//! Tandmunnen, tandborsten, saker i handen, tårarna och ligga/golv kommer ur delar.rs.
//! Utelämnat: skuggan och kläderna.
use super::delar::{self, Tand, Tillagg};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use crate::v2::{Vb, bild, f1, gnistor, ram};
use fframes::{FFramesContext, Svgr};

/// skapaBlinka(10)
pub const BLINK: u32 = 10;
const FOTTER: f64 = 920.;
const RIGG_ARM: [(f64, f64); 2] = [(205., 557.), (807., 557.)];
const RIGG_BEN: [(f64, f64); 2] = [(432., 837.), (607., 832.)];
const RIGG_ORA: [(f64, f64); 2] = [(397., 213.), (636., 195.)];
const RIGG_SVANS: (f64, f64) = (740., 746.);
const OGON: [[f64; 2]; 2] = [[417., 403.], [602., 401.]];
const KINDER: [[f64; 2]; 2] = [[383., 455.], [641., 454.]];
const KAWAII_OGON: [[f64; 2]; 2] = [[402., 419.], [617., 418.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[375., 466.], [649., 464.]];
const MUNY: f64 = 86.;
const MUNS: f64 = 1.;
const MUNX: f64 = 514.;
const MUNTOPP: f64 = 538.;
const ORONS: f64 = 0.6;
const ORONMAX: f64 = 16.;
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 23.;
const GNISTA: [f64; 2] = [44., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
// RORELSE.lagga.kropp och HAND
const KROPP: [f64; 4] = [510., 520., 288., 314.];
// BORSTARM (116): kort arm som kattens
const BORSTE: delar::Borste = delar::Borste { axel: 135., l: 88., lut: -20., langd: 1., bubb_dx: 0. };
const HAND: delar::Hand = delar::Hand { l: [159., 601.], r: [851., 601.], mun: [514., 548.], kant: 10. };
const MUNRGB: [f64; 3] = [122., 42., 28.]; // MUNFARG #7a2a1c
const KIND: &str = "#ec8f96";
// KANSLOR0 i rigg-motor.js
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    rita_med(ctx, f, p, s, t, vb, &Tillagg::default())
}

/// rita() med det figuren får utöver ansikte och pose (en sak i handen)
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb, till: &Tillagg<'_>) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let (a, sida) = (r.abs(), if r > 0. { 1. } else if r < 0. { -1. } else { 0. });
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    // del(n, grader, dx, dy, skala, inne): öron och svans ligger inne i kroppsgruppen och följer den av sig själva
    let del = |(x, y): (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2], inne: bool| format!(
        "translate({} {}) rotate({} {x} {y}) translate({x} {y}) scale({} {}) translate({} {})",
        f1(if inne { dx } else { (sx - 1.) * (x - 512.) + dx }), f1(dy), f1(grader), f1(skala[0]), f1(skala[1]), -x, -y);
    let bild = |fil: &str, tr: String, op: f64| bild(ctx, &format!("hulda-{fil}.png"), tr, op);
    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("{}translate({} {}) rotate({} 512 {FOTTER}){boj}", delar::kropp(f, p, KROPP, FOTTER), f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // ståöronen bakom huvudet: vrids kring basen (ORONS), högst ±ORONMAX, och lutar lite med riktningen
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let ora_tr: [String; 2] = std::array::from_fn(|i| {
        let rot = ((if i == 1 { 1. } else { -1. }) * ORONS * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 5. } else { 2. })).clamp(-ORONMAX, ORONMAX);
        format!("{huvud_ora}{}", del(RIGG_ORA[i], rot, 0., a * (if nara(i) { -6. } else { 1. }), [1., 1.], true))
    });

    // armarna: 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp). arm2: kopiorna för riktningsposen.
    let aa = a * p.bada;
    // borsten leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let bm = delar::borst_mal(p, MUNX + f.le_x * MUNS, [f.mun[0] * MUNS, f.mun[1] * MUNS, f.mun[2], f.mun[3] + MUNY]);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let vinkel = sg * (f.armar[i] + p.armar[i]);
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y;
        let dx = sg * (if p.klapp != 0. { p.klapp } else { 40. * p.fram[i] });
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if i == 0 { delar::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
        if p.gang > 0. {
            let sd = if sida != 0. { sida } else { 1. };
            let bak = (i == 0) == (sd > 0.);
            let g = p.gang;
            let (tv, tdx, tdy) = if bak { (sd * (-18. + 14. * p.sving), sd * 32., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 36., 10.) };
            arm_tr[i] = del(RIGG_ARM[i], mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g, [1., 1.], false);
            arm_op[i][if bak && g > 0.5 { 1 } else { 0 }] = 1.;
            continue;
        }
        const IN: f64 = 200.;
        if nara(i) {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx, y0 - 45. * aa, [1., 1.], false);
            arm2_tr[i] = del(RIGG_ARM[i], vinkel - sg * 16. * aa, dx + sg * (10. * aa + IN * (1. - aa)), y0 + 40. * aa, [1., 1.], false);
        } else {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx + sg * IN * aa, y0, [1., 1.], false);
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
    let ben_tr = [del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]], false),
        del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]], false)];
    let ben = |fram: bool| -> Vec<Svgr<'a>> {
        if (p.ben_fram > 0.5) != fram { return vec![]; }
        vec![bild("leg-l", ben_tr[0].clone(), 1.), bild("leg-r", ben_tr[1].clone(), 1.)]
    };

    // ansiktet glider bara lite (nosfläcken sitter i kroppen)
    let (fx, fy) = (12. * r, 4. * a - 4. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 450) translate(512 450) scale({} 1) translate(-512 -450)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));

    // ögonen: kawaii blandar mot de stora ögonen, glansen tonar över till två glanspunkter
    let kw = f.kawaii;
    let stora = kw > 0.5;
    let os = mix2([1., 1.], KAWAII_SKALA, kw);
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = mix2(OGON[i], KAWAII_OGON[i], kw);
        let dy = f.ogon_y - 4. * u;
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os[0]), f1(f.ogon_s[1] * os[1]));
        let oga_op = (1. - f.glad[i]) * (1. - f.sov);
        let sov_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), if stora { "1.3 1.15" } else { "1" });
        let ly = -28. + f.lock[i] * 44.;
        let w = 19. * (1. - (ly / 27.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), if stora { 1.25 } else { 1. });
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - (52. + 14. * kw) + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("hulda-lock-{i}");
        let url = format!("url(#hulda-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={oga_op}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="19" ry="27" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="27" ry="16" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: en båge under näsborrarna och den öppna munnen
    let (cx, b, le) = (MUNX + f.le_x * MUNS, f.le_bred, f.le);
    let (ey, cy) = (MUNTOPP - 4. * (le - 1.), MUNTOPP + 15. * le);
    let q = cy + 4. * le;
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - 28. * b), f1(ey), f1(cx), f1(q), f1(cx + 28. * b), f1(ey));
    let (rx, ry, d, my) = (f.mun[0] * MUNS, f.mun[1] * MUNS, f.mun[2], f.mun[3] + MUNY);
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));   // tandmunRita: leendet försvinner när munnen öppnas
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    // tungan (kansloRita) från munnens plats (munPunkt): den öppna munnens ruta (getBBox), annars leendets
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (mx, my, mb) = if 2. * rx > 1. {
            let y0 = my - 0.75 * topp;
            (cx, y0 + 0.62 * (my + 0.75 * h - y0), rx.max(10.))
        } else if (56. * b).abs() > 1. {
            let mitt = 0.5 * (ey + q);   // bågens vändpunkt
            (cx, 0.5 * (ey + mitt), (28. * b).abs().max(10.))
        } else { (512., 462., 20.) };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };

    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);

    // fyra tänder per rad; åtta när filmen ger 16 värden i f.tander (116: hästens långa tandrad, som alligatorns)
    let tandmun = if f.ovrigt.get("tander").and_then(|v| v.as_array()).is_some_and(|v| v.len() == 16) { delar::tandmun("hulda", f, cx, [rx, ry, d, my], &mun_d, Some("#a33b45"), [Tand::Rund; 8]) }
        else { delar::tandmun("hulda", f, cx, [rx, ry, d, my], &mun_d, Some("#a33b45"), [Tand::Rund; 4]) };
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);
    // saken i handen: kan flytta armen och byta dess kopia, så den räknas före armarna ritas
    let [sak_bak, sak_fram, sak_over] = delar::sak(ctx, "hulda", till.sak, p, &HAND, FOTTER, &figuren, &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op);

    ram("hulda", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {ben(false)}
        {bild(ARM[0], arm2_tr[0].clone(), arm2_op[0])}{bild(ARM[1], arm2_tr[1].clone(), arm2_op[1])}
        {sak_bak}
        {bild(ARM[0], arm_tr[0].clone(), arm_op[0][0])}{bild(ARM[1], arm_tr[1].clone(), arm_op[1][0])}
        <g transform={kropp_tr}>
            {bild("tail", del(RIGG_SVANS, p.svans, 0., 0., [1., 1.], true), 1.)}
            {bild("ear-l", ora_tr[0].clone(), 1.)}{bild("ear-r", ora_tr[1].clone(), 1.)}
            {bild("body", String::new(), 1.)}
            <g transform={drag_tr}>
                {kinder}
                {ogon}
                <path d={mun_d} fill={delar::mun_farg(f, MUNRGB)} />
                {tandmun}
                <path d={crate::rigg::sned(&le_d, f.sned)} fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round" opacity={le_op} />
                {kanslor}
            </g>
        </g>
        {delar::borste(ctx, &BORSTE, p, grepp, mal)}
        {ben(true)}
        {sak_fram}
        {bild(ARM_FRAM[0], arm_tr[0].clone(), arm_op[0][1])}{bild(ARM_FRAM[1], arm_tr[1].clone(), arm_op[1][1])}
        {bild(ARM_KLAPP[0], arm_tr[0].clone(), arm_op[0][2])}{bild(ARM_KLAPP[1], arm_tr[1].clone(), arm_op[1][2])}
        {gnistor(p.gnista, gx, gy, GNISTA)}
        {sak_over}
    </g>))
}
