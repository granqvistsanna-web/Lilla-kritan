//! Leoparden Lova ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/leoparden-lova/premium/uttryck.html,
//! med huvud() (skak, nick, boj) ur verktyg/rigg-motor.js. Byggd som alma.rs. Lovas egna drag: magen (lova-mage.png) följer ansiktet till
//! 40 %, nosfläcken är en bild (lova-nos.png), leendet en enda U-båge, och den ritade sovbilden (p.sovbild) med zzz (p.zt).
//! Bilderna ur cut-tunn/.
//! Tandmunnen, saker i handen, tårarna och ligga/golv kommer ur delar.rs.
//! Utelämnat: skuggan, kläderna och fig.riktArm (riktning() används inte i böckerna).
use super::delar::{self, Tand, Tillagg};
use super::{Vb, bild, del, f1, gnistor, ram, tal, par};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use fframes::{FFramesContext, Svgr};

pub const BLINK: u32 = 11;
const FOTTER: f64 = 922.;
const RIGG_ARM: [(f64, f64); 2] = [(245., 575.), (776., 572.)];
const RIGG_ORA: [(f64, f64); 2] = [(381., 296.), (655., 284.)];
const RIGG_BEN: [(f64, f64); 2] = [(430., 840.), (608., 833.)];
const RIGG_SVANS: (f64, f64) = (707., 781.);
const OGON: [[f64; 2]; 2] = [[420., 402.], [601., 401.]];
const KINDER: [[f64; 2]; 2] = [[383., 452.], [637., 452.]];
const KAWAII_OGON: [[f64; 2]; 2] = [[400., 420.], [621., 419.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[375., 462.], [645., 462.]];
const MY: f64 = 41.;
// SOV: den ritade sovbilden, skalad kring (cx, FOTTER)
const SOV_CX: f64 = 531.;
const SOV_BOTTEN: f64 = 902.;
const SOV_SKALA: f64 = 0.86;
const NASA: &str = "M512 439 C530 439 543 441 543 449 C543 458 524 471 512 471 C500 471 481 458 481 449 C481 441 494 439 512 439 Z";
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 36.;
const GNISTA: [f64; 2] = [52., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
// RORELSE.lagga.kropp och HAND
const KROPP: [f64; 4] = [510., 506., 286., 323.];
// HAND saknar mun i uttryck.html (Lova äter inget)
const HAND: delar::Hand = delar::Hand { l: [167., 635.], r: [854., 632.], mun: [0., 0.], kant: 6. };
const MUNRGB: [f64; 3] = [122., 42., 28.]; // MUNFARG #7a2a1c
const KIND: &str = "#ec8f96";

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

    // öronen: lutar med riktningen; ett öra som hänger utåt skjuts in mot huvudet
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;   // armSida: riktning() används inte i böckerna
    let ora = |i: usize| -> Svgr<'a> {
        let rot = (if i == 1 { 1. } else { -1. }) * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 10. } else { 3. });
        let ut = (if i == 1 { rot } else { -rot }).max(0.);
        let tr = format!("{huvud_ora}{}", del(sx, RIGG_ORA[i], rot, (if i == 1 { -0.9 } else { 0.9 }) * ut, lyft(RIGG_ORA[i].1) + a * (if nara(i) { -14. } else { 2. }) + 0.7 * ut, [1., 1.]));
        bild(ctx, if i == 1 { "lova-ear-r.png" } else { "lova-ear-l.png" }, tr, 1.)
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
    let arm = |fil: &str, tr: &String, op: f64| bild(ctx, fil, tr.clone(), op);

    // benen: bakom kroppen eller framför (benFram)
    let ben_tr = |i: usize| if i == 0 { del(sx, RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]) }
        else { del(sx, RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]]) };
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        bild(ctx, if i == 1 { "lova-leg-r.png" } else { "lova-leg-l.png" }, ben_tr(i), 1.)
    };

    // hela ansiktet (nosfläcken följer med) glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let mage_tr = format!("translate({} {})", f1(0.4 * fx), f1(0.4 * fy));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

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
        let id = format!("lova-lock-{i}");
        let url = format!("url(#lova-lock-{i})");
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
        fframes::svgr!(<ellipse cx={x} cy={y} rx="29" ry="18" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: leendet (en U-båge), den öppna munnen och strecket från nosen ner till leendet eller munnens överkant
    let (cx, b, le) = (513. + f.le_x, f.le_bred, f.le);
    let ey = 506. - 21. * le;
    let [rx, ry, d, my0] = f.mun;
    let my = my0 + MY;
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let over = my - 0.75 * topp;
    let nos_d = format!("M512 471 L{} {}", f1(cx), f1(over + (506. - over) * f.streck));
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - 38. * b), f1(ey), f1(cx), f1(506. + 21. * le), f1(cx + 38. * b), f1(ey));
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));
    let mun_d = format!("M{} {my} C{} {} {} {} {} {my} C{} {} {} {} {} {my}Z", f1(cx - rx), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx));
    // tungan (kansloRita): från munnens plats, som munPunkt: den öppna munnens ruta, annars leendets ruta
    let tg = f.tungan;
    let tunga: Svgr<'a> = if tg[0] > 0.001 {
        let (mx, my_, mb) = if 2. * rx > 1. { (cx, my - 0.75 * topp + 0.75 * (topp + h) * 0.62, rx.max(10.)) }
            else if 76. * b > 1. { (cx, 506. - 10.5 * le, (38. * b).max(10.)) } else { (512., 462., 20.) };
        let (l, w) = (42. * kl(0., 1., tg[0]), 11.);
        let d = if l < 2. { String::new() } else { let y = (l - w).max(0.); format!("M-11 -6 L-11 {} A11 11 0 0 0 11 {} L11 -6Z", f1(y), f1(y)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tg[1] * mb * 0.8), f1(my_), f1(-tg[2]));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tg[0] * 5.)} fill="#f6a6b0" stroke="#d9707f" stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };

    let gy = lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS;

    // sovbilden: riggen göms och den ritade bilden visas, med samma lyft och sin egen skala (p.sovS)
    let sb = tal(&p.ovrigt, "sovbild") > 0.5;
    let sov_s = if p.ovrigt.contains_key("sovS") { par(&p.ovrigt, "sovS") } else { [1., 1.] };
    let sovbild: Svgr<'a> = match ctx.get_image("lova-sover.png") {
        Some(im) if sb => {
            let tr = format!("translate({} {}) translate({SOV_CX} {FOTTER}) scale({} {}) translate({} {})", f1(p.x), f1(p.lyft), f1(SOV_SKALA * sov_s[0]), f1(SOV_SKALA * sov_s[1]), -SOV_CX, -FOTTER);
            fframes::svgr!(<g transform={tr}><image href={im.href()} width="1024" height="1024" y={FOTTER - SOV_BOTTEN} /></g>)
        }
        _ => Svgr::empty(),
    };
    // zzz: tre z (vit kant under) flyter upp och tonar, 0,7 s isär, medan hon sover (p.zt sekunder sedan hon somnade)
    let zt = if p.ovrigt.contains_key("zt") { tal(&p.ovrigt, "zt") } else { -1. };
    let zzz: Vec<Svgr<'a>> = (0..3).filter_map(|j| {
        let tz = zt - j as f64 * 0.7;
        if !(zt >= 0. && tz > 0.) { return None; }
        let u = ((tz % 2.1) + 2.1) % 2.1 / 2.1;
        let tr = format!("translate({} {}) scale({})", f1(p.x + 800. + 90. * u + 25. * (u * 5.).sin()), f1(p.lyft + 560. - 260. * u), f1(1. + 0.9 * u));
        Some(fframes::svgr!(<g transform={tr} opacity={(std::f64::consts::PI * u).sin()} fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M-22 -22 H22 L-22 22 H22" stroke="#fff" stroke-width="21" /><path d="M-22 -22 H22 L-22 22 H22" stroke="#7a4a32" stroke-width="9" /></g>))
    }).collect();

    let tandmun = delar::tandmun("lova", f, cx, [rx, ry, d, my], &mun_d, Some("#a33b45"), [Tand::Rund; 4]);
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);
    // saken i handen: kan flytta armen och byta dess kopia, så den räknas före armarna ritas
    let [sak_bak, sak_fram, sak_over] = delar::sak(ctx, "lova", till.sak, p, &HAND, FOTTER, &figuren, &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op);

    ram("lova", vb, s, t, fframes::svgr!(<g><g transform={figuren} opacity={if sb { 0 } else { 1 }}>
        {ora(0)}{ora(1)}
        {bild(ctx, "lova-tail.png", del(sx, RIGG_SVANS, p.svans, 0., lyft(RIGG_SVANS.1), [1., 1.]), 1.)}
        {ben(0, false)}{ben(1, false)}
        {arm("lova-arm-l.png", &arm2_tr[0], arm2_op[0])}{arm("lova-arm-r.png", &arm2_tr[1], arm2_op[1])}
        {sak_bak}
        {arm("lova-arm-l.png", &arm_tr[0], arm_op[0][0])}{arm("lova-arm-r.png", &arm_tr[1], arm_op[1][0])}
        <g transform={kropp_tr}>
            {bild(ctx, "lova-body-tom.png", String::new(), 1.)}
            {bild(ctx, "lova-mage.png", mage_tr, 1.)}
            <g transform={drag_tr}>
                {bild(ctx, "lova-nos.png", String::new(), 1.)}
                <path d={NASA} fill="#5d3e34" />
                {kinder}
                {ogon}
                <path d={mun_d} fill={delar::mun_farg(f, MUNRGB)} />
                {tandmun}
                <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round">
                    <path d={nos_d} />
                    <path d={crate::rigg::sned(&le_d, f.sned)} opacity={le_op} />
                </g>
                {kanslor}
            </g>
        </g>
        {ben(0, true)}{ben(1, true)}
        {sak_fram}
        {arm("lova-arm-l-fram.png", &arm_tr[0], arm_op[0][1])}{arm("lova-arm-r-fram.png", &arm_tr[1], arm_op[1][1])}
        {arm("lova-arm-l-klapp.png", &arm_tr[0], arm_op[0][2])}{arm("lova-arm-r-klapp.png", &arm_tr[1], arm_op[1][2])}
        {gnistor(p.gnista, (RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., gy, GNISTA)}
        {sak_over}
    </g>{sovbild}{zzz}</g>))
}
