//! Alpackan Alma ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/alpackan-alma/premium/uttryck.html,
//! med huvud() (skak, nick, boj) ur verktyg/rigg-motor.js. Byggd som ludde.rs (sidan är byggd på lammets), med nosfläcken,
//! framtänderna, tungan och tårarna (kansloRita) och gången (som hugo.rs). Tandmunnen, borsten, saker i handen, tårarna och
//! ligga/golv kommer ur delar.rs.
//! Utelämnat: skuggan och kläderna.
use super::delar::{self, Tand, Tillagg};
use super::{Vb, bild, del, f1, gnistor, ram, tal};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use fframes::{FFramesContext, Svgr};

pub const BLINK: u32 = 9;
const FOTTER: f64 = 919.;
const RIGG_ARM: [(f64, f64); 2] = [(251., 584.), (770., 586.)];
const RIGG_ORA: [(f64, f64); 2] = [(349., 257.), (672., 256.)];
const RIGG_BEN: [(f64, f64); 2] = [(419., 825.), (615., 821.)];
const RIGG_SVANS: (f64, f64) = (727., 740.);
const OGON: [[f64; 2]; 2] = [[418., 402.], [601., 401.]];
const KINDER: [[f64; 2]; 2] = [[379., 453.], [639., 452.]];
const KAWAII_OGON: [[f64; 2]; 2] = [[400., 420.], [621., 419.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[376., 463.], [645., 462.]];
const MY: f64 = 24.;
const NOS: &str = "M488 431 Q488 423 511 423 Q534 423 534 431 Q532 442 511 452 Q490 442 488 431Z";
// TANDPAR
const TAND_X: f64 = 497.;
const TAND_Y: f64 = 477.;
const TAND_B: f64 = 13.;
const TAND_H: f64 = 15.;
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 35.;
const GNISTA: [f64; 2] = [53., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
const MUNRGB: [f64; 3] = [122., 42., 28.]; // MUNFARG #7a2a1c
const KIND: &str = "#ec8f96";
// RORELSE.lagga.kropp, HAND och BORSTARM
const KROPP: [f64; 4] = [508., 506., 289., 325.];
const HAND: delar::Hand = delar::Hand { l: [121., 657.], r: [893., 652.], mun: [511., 465.], kant: 10. };
const BORSTE: delar::Borste = delar::Borste { axel: 135., l: 137., lut: -20., langd: 1., bubb_dx: 0. };

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    rita_med(ctx, f, p, s, t, vb, &Tillagg::default())
}

/// rita() med det figuren får utöver ansikte och pose (en sak i handen)
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb, till: &Tillagg<'_>) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let (a, sida) = (r.abs(), if r > 0. { 1. } else if r < 0. { -1. } else { 0. });
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("{}translate({} {}) rotate({} 512 {FOTTER}){boj}", delar::kropp(f, p, KROPP, FOTTER), f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // munnens mått, och borsten som leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let cx = 511. + f.le_x;
    let [rx, ry, d, my0] = f.mun;
    let my = my0 + MY;
    let mun = [rx, ry, d, my];
    let bm = delar::borst_mal(p, cx, mun);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);

    // öronen: lutar med riktningen; ett öra som hänger utåt skjuts in mot huvudet
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;   // armSida: riktning() används inte i böckerna
    let ora = |i: usize| -> Svgr<'a> {
        let rot = (if i == 1 { 1. } else { -1. }) * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 10. } else { 3. });
        let ut = (if i == 1 { rot } else { -rot }).max(0.);
        let tr = format!("{huvud_ora}{}", del(sx, RIGG_ORA[i], rot, (if i == 1 { -0.9 } else { 0.9 }) * ut, lyft(RIGG_ORA[i].1) + a * (if nara(i) { -14. } else { 2. }) + 0.7 * ut, [1., 1.]));
        bild(ctx, if i == 1 { "alma-ear-r.png" } else { "alma-ear-l.png" }, tr, 1.)
    };

    // armarna: uttryckets och posens vinkel läggs ihop. 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp).
    // I gången ligger bakre armen framför kroppen och den främre tittar fram, de pendlar i otakt (sving).
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let vinkel = sg * (f.armar[i] + p.armar[i]);
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y;
        let dx = sg * if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if i == 0 { delar::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
        if p.gang > 0. {
            let sd = if sida != 0. { sida } else { 1. };
            let bak = (i == 0) == (sd > 0.);
            let g = p.gang;
            let (tv, tdx, tdy) = if bak { (sd * (-18. + 14. * p.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 60., 10.) };
            arm_tr[i] = del(sx, RIGG_ARM[i], mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g, [1., 1.]);
            arm_op[i][if bak && g > 0.5 { 1 } else { 0 }] = 1.;
            continue;
        }
        const IN: f64 = 200.;
        if nara(i) {
            arm_tr[i] = del(sx, RIGG_ARM[i], vinkel, dx, y0 - 45. * aa, [1., 1.]);
            arm2_tr[i] = del(sx, RIGG_ARM[i], vinkel - sg * 16. * aa, dx + sg * (10. * aa + IN * (1. - aa)), y0 + 40. * aa, [1., 1.]);
        } else {
            arm_tr[i] = del(sx, RIGG_ARM[i], vinkel, dx + sg * IN * aa, y0, [1., 1.]);
        }
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        arm_op[i][vis] = syns;
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }

    // benen: bakom kroppen eller framför (benFram)
    let ben_tr = |i: usize| if i == 0 { del(sx, RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]) }
        else { del(sx, RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]]) };
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        bild(ctx, if i == 1 { "alma-leg-r.png" } else { "alma-leg-l.png" }, ben_tr(i), 1.)
    };

    // hela ansiktet (nosen följer med) glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);
    // saken i handen: kan flytta armen och byta dess kopia, så den räknas före armarna ritas
    let [sak_bak, sak_fram, sak_over] = delar::sak(ctx, "alma", till.sak, p, &HAND, FOTTER, &figuren, &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op);
    let arm = |fil: &str, tr: &String, op: f64| bild(ctx, fil, tr.clone(), op);

    // ögonen: kawaii blandar mot de stora ögonen, glansen tonar över till två glanspunkter
    let kw = f.kawaii;
    let stora = kw > 0.5;
    let os = mix2([1., 1.], KAWAII_SKALA, kw);
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = mix2(OGON[i], KAWAII_OGON[i], kw);
        let dy = f.ogon_y - 4. * u;
        let ly = -26. + f.lock[i] * 40.;
        let w = 17. * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os[0]), f1(f.ogon_s[1] * os[1]));
        let sov_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), if stora { "1.3 1.15" } else { "1" });
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), if stora { 1.25 } else { 1. });
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - (52. + 14. * kw) + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("alma-lock-{i}");
        let url = format!("url(#alma-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={(1. - f.glad[i]) * (1. - f.sov)}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="17.5" ry="26" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="31" ry="19" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: strecket från nosen, leendet (två bågar), framtänderna och den öppna munnen
    let (b, le) = (f.le_bred, f.le);
    let ey = 478. - 10. * le;
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    // i tandmunnen slutar strecket 5 px ovanför gapets överkant
    let (tand, nos_ner) = (tal(&f.ovrigt, "tand"), 468. + 10. * f.streck);
    let nos_d = format!("M511 452 L{} {}", f1(cx), f1(nos_ner - tand * (nos_ner - (my - 0.75 * topp - 5.)).max(0.)));
    let le_d = format!("M{} {} Q{} {} {} 478 Q{} {} {} {}", f1(cx - 35. * b), f1(ey), f1(cx - 18. * b), f1(478. + 9. * le), f1(cx), f1(cx + 18. * b), f1(478. + 9. * le), f1(cx + 35. * b), f1(ey));
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));
    let mun_d = format!("M{} {my} C{} {} {} {} {} {my} C{} {} {} {} {} {my}Z", f1(cx - rx), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx));
    let tandpar_tr = format!("translate({} 0) translate(511 {TAND_Y}) scale({} {}) translate(-511 {})", f1(cx - 511.), f1((0.8 + 0.2 * b).min(1.)), if le < 0. { 0.7 } else { 1. }, -TAND_Y);
    let tandpar: Vec<Svgr<'a>> = (0..2).map(|i| {
        let d = format!("M{} {TAND_Y} h{TAND_B} v{} a{} {} 0 0 1 {} 0 Z", TAND_X + i as f64 * (TAND_B + 1.), TAND_H - TAND_B / 2., TAND_B / 2., TAND_B / 2., -TAND_B);
        fframes::svgr!(<path d={d} fill="#fff" stroke="#c4ae95" stroke-width="2.5" stroke-linejoin="round" />)
    }).collect();

    // tungan (kansloRita): från munnens plats, som munPunkt: den öppna munnens ruta, annars leendets ruta
    let tg = f.tungan;
    let tunga: Svgr<'a> = if tg[0] > 0.001 {
        let (mx, my_, mb) = if 2. * rx > 1. { (cx, my - 0.75 * topp + 0.75 * (topp + h) * 0.62, rx.max(10.)) }
            else if 70. * b > 1. { (cx, 478. - 3.554 * le, (35. * b).max(10.)) } else { (512., 462., 20.) };
        let (l, w) = (42. * kl(0., 1., tg[0]), 11.);
        let d = if l < 2. { String::new() } else { let y = (l - w).max(0.); format!("M-11 -6 L-11 {} A11 11 0 0 0 11 {} L11 -6Z", f1(y), f1(y)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tg[1] * mb * 0.8), f1(my_), f1(-tg[2]));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tg[0] * 5.)} fill="#f6a6b0" stroke="#d9707f" stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };

    let gy = lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS;

    let tandmun = delar::tandmun("alma", f, cx, mun, &mun_d, Some("#8e3440"), [Tand::Rund; 4]);
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);

    ram("alma", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {ora(0)}{ora(1)}
        {bild(ctx, "alma-tail.png", del(sx, RIGG_SVANS, p.svans, 0., lyft(740.), [1., 1.]), 1.)}
        {ben(0, false)}{ben(1, false)}
        {arm("alma-arm-l.png", &arm2_tr[0], arm2_op[0])}{arm("alma-arm-r.png", &arm2_tr[1], arm2_op[1])}
        {sak_bak}
        {arm("alma-arm-l.png", &arm_tr[0], arm_op[0][0])}{arm("alma-arm-r.png", &arm_tr[1], arm_op[1][0])}
        <g transform={kropp_tr}>
            {bild(ctx, "alma-body.png", String::new(), 1.)}
            <g transform={drag_tr}>
                <ellipse cx="511" cy="463" rx="71" ry="68" fill="#f6eddb" />
                {kinder}
                {ogon}
                <path d={mun_d.clone()} fill={delar::mun_farg(f, MUNRGB)} />
                <g transform={tandpar_tr} opacity={f.streck * (1. - tand)}>{tandpar}</g>
                {tandmun}
                <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round">
                    <path d={nos_d} />
                    <path d={crate::rigg::sned(&le_d, f.sned)} opacity={le_op} />
                </g>
                <path d={NOS} fill="#6b4640" stroke="#4e2f2a" stroke-width="2" />
                {kanslor}
            </g>
        </g>
        {delar::borste(ctx, &BORSTE, p, grepp, mal)}
        {ben(0, true)}{ben(1, true)}
        {sak_fram}
        {arm("alma-arm-l-fram.png", &arm_tr[0], arm_op[0][1])}{arm("alma-arm-r-fram.png", &arm_tr[1], arm_op[1][1])}
        {arm("alma-arm-l-klapp.png", &arm_tr[0], arm_op[0][2])}{arm("alma-arm-r-klapp.png", &arm_tr[1], arm_op[1][2])}
        {gnistor(p.gnista, (RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., gy, GNISTA)}
        {sak_over}
    </g>))
}
