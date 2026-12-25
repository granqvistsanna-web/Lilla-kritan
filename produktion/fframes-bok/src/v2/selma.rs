//! Sälen (Selma) ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/salen-selma/premium/uttryck.html,
//! med huvud() (skak, nick, boj) och kansloRita (tungan) ur verktyg/rigg-motor.js. Byggd som vilma.rs: magen (selma-mage.png) skevas
//! från golvet och följer ansiktet 40 % upptill, nosfläcken (selma-nos.png) med morrhår, mun och nos åker upp när upp > 0 (.nosen).
//! Framfenorna är armarna; inga öron-, ben- eller svansbilder.
//! Tandmunnen, saker i handen, tårarna och ligga/golv kommer ur delar.rs.
//! Utelämnat: skuggan och kläderna.
use super::delar::{self, Tand, Tillagg};
use super::{Vb, bild, del, f1};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use fframes::{FFramesContext, Svgr};
use std::f64::consts::PI;

pub const BLINK: u32 = 53;
const FOTTER: f64 = 932.;
const RIGG_ARM: [(f64, f64); 2] = [(197., 592.), (827., 592.)];
// GOM { fran, till, ramp, in }, UT { fran, till, ut, upp }
const GOM: (f64, f64, f64, f64) = (26., 80., 12., 110.);
const UT: (f64, f64, f64, f64) = (68., 90., 36., 20.);
const OGON: [[f64; 2]; 2] = [[400., 372.], [620., 372.]];
const KINDER: [[f64; 2]; 2] = [[362., 436.], [658., 436.]];
const MY: f64 = 0.;
const NOS: (f64, f64) = (510., 402.);
const KAWAII_OGON: [[f64; 2]; 2] = [[388., 376.], [632., 376.]];
const KAWAII_SKALA: [f64; 2] = [1.35, 1.45];
const KAWAII_KINDER: [[f64; 2]; 2] = [[352., 446.], [668., 446.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 31.;
const GNISTA: [f64; 2] = [50., 22.];
// KANSLOR0 i rigg-motor.js: tungans bredd och längd
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";
const LINJE: &str = "#1f2433";
const MUNLINJE: &str = "#2f3b4a";
// RORELSE.lagga.kropp och HAND
const KROPP: [f64; 4] = [512., 553., 323., 367.];
const HAND: delar::Hand = delar::Hand { l: [116., 670.], r: [908., 670.], mun: [510., 445.], kant: 6. };
const MUNRGB: [f64; 3] = [122., 46., 58.]; // MUNFARG #7a2e3a
const KIND: &str = "#f4a7ad";

fn sm(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }

/// En arms transformer: (grader, dx, dy) för armens bilder, den andra kopian (riktningsposen) och hur synliga de är
struct ArmDel { v: (f64, f64, f64), v2: (f64, f64, f64), op: [f64; 3], op2: f64 }

/// munPunkt(fig): [x, y, halv bredd] ur den öppna munnens bbox, annars leendets
fn mun_punkt(f: &Ansikte) -> [f64; 3] {
    let [rx, ry, d, my0] = f.mun;
    let (cx, my, h) = (NOS.0 + f.le_x, my0 + MY, ry * 4. / 3.);
    let topp = h * (1. - d);
    let (y0, y1) = ((my - 0.75 * topp).min(my), my + 0.75 * h);
    let w = 2. * rx;
    if w > 1. { return [cx, y0 + (y1 - y0) * 0.62, (w / 2.).max(10.)]; }
    // leendets bbox: strecket ner från nosen (x 510, y 414) och w-bågarna (cx ∓ 30b), vars lägsta/högsta punkt är my1 + 9,52 le
    let (b, le) = (30. * f.le_bred, f.le);
    let my1 = 438. - 3. * le;
    let (x0, x1) = ((NOS.0 + f.le_x - b).min(NOS.0), (NOS.0 + f.le_x + b).max(NOS.0));
    let ys = [my1, my1 - 2. * le, my1 + le * (484. / 42. - 2.)];
    let y0 = ys.iter().fold(NOS.1 + 12., |a, &y| a.min(y));
    let y1 = ys.iter().fold(NOS.1 + 12., |a, &y| a.max(y));
    let w = x1 - x0;
    if w > 1. { [(x0 + x1) / 2., y0 + (y1 - y0) * 0.5, (w / 2.).max(10.)] } else { [512., 462., 20.] }
}

/// klappgnistan, som super::gnistor men med sälens blågrå streck
fn gnistor<'a>(gn: f64, gx: f64, gy: f64) -> Vec<Svgr<'a>> {
    if !(gn > 0. && gn < 1.) { return vec![]; }
    [-172f64, -142., -38., -8.].iter().flat_map(|v| {
        let v = v.to_radians();
        let r0 = GNISTA[0] + 22. * gn;
        let r1 = r0 + GNISTA[1] * (0.5 + 0.5 * (PI * (2. * gn).min(1.)).sin());
        let d = format!("M{} {} L{} {}", f1(gx + r0 * v.cos()), f1(gy + r0 * v.sin()), f1(gx + r1 * v.cos()), f1(gy + r1 * v.sin()));
        let op = (3. * (PI * gn).sin()).min(1.);
        [fframes::svgr!(<path d={d.clone()} fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity={op} />),
         fframes::svgr!(<path d={d} fill="none" stroke="#4c6076" stroke-width="9" stroke-linecap="round" opacity={op} />)]
    }).collect()
}

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    rita_med(ctx, f, p, s, t, vb, &Tillagg::default())
}

/// rita() med det figuren får utöver ansikte och pose (en sak i handen)
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb, till: &Tillagg<'_>) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let a = r.abs();
    let sida = if r > 0. { 1. } else if r < 0. { -1. } else { 0. };
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let aa = a * p.bada;
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let d = |xy: (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2]| del(sx, xy, grader, dx, dy, skala);
    let img = |namn: &str, tr: String, op: f64| bild(ctx, &format!("selma-{namn}.png"), tr, op);

    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, ni) = (p.skak[0], p.nick[0]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("{}translate({} {}) rotate({} 512 {FOTTER}){boj}", delar::kropp(f, p, KROPP, FOTTER), f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // armarna: 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp)
    let arm_del = |i: usize| -> ArmDel {
        let sg = if i == 1 { -1. } else { 1. };
        let aa_ = f.armar[i] + p.armar[i];
        let vinkel = sg * aa_;
        let bak = 1. - p.fram[i];
        let gom = bak * sm((aa_ - GOM.0) / GOM.2) * sm((GOM.1 - aa_) / GOM.2);
        let ut = bak * sm((aa_ - UT.0) / (UT.1 - UT.0));
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y - UT.3 * ut;
        let klapp = if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        let dx = sg * klapp + sg * GOM.3 * gom - sg * UT.2 * ut;
        if p.gang > 0. {   // gången: bakre armen framför kroppen ut över kanten, den främre tittar fram, de pendlar i otakt
            let sd = if sida == 0. { 1. } else { sida };
            let (bakre, g) = ((i == 0) == (sd > 0.), p.gang);
            let (tv, tdx, tdy) = if bakre { (sd * (-18. + 14. * p.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 60., 10.) };
            let v = (mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g);
            let fram = bakre && g > 0.5;
            return ArmDel { v, v2: v, op: [(!fram) as u8 as f64, fram as u8 as f64, 0.], op2: 0. };
        }
        const IN: f64 = 200.;
        let v2 = aa * (1. - ut);
        let (v, vv2) = if nara(i) {
            ((vinkel, dx, y0 - 45. * v2), (vinkel - sg * 16. * aa, dx + sg * (10. * v2 + IN * (1. - v2)), y0 + 40. * v2))
        } else {
            ((vinkel, dx + sg * IN * aa, y0), (0., 0., 0.))
        };
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        let mut op = [0.; 3];
        op[vis] = syns;
        ArmDel { v, v2: vv2, op, op2: if nara(i) && aa > 0. { 1. } else { 0. } }
    };
    let ad = [arm_del(0), arm_del(1)];
    let arm = |i: usize, fil: &str, v: (f64, f64, f64), op: f64| img(fil, d(RIGG_ARM[i], v.0, v.1, v.2, [1., 1.]), op);

    // hela ansiktet glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 400) translate(512 400) scale({} 1) translate(-512 -400)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // magen skevas från golvet (y 905): följer ansiktet 40 % upptill och 0 nertill, så att den aldrig lossnar från underkanten
    const S: f64 = 905.;
    const H: f64 = 360.;
    let (md_, mc) = (1. - 0.4 * fy / H, -0.4 * fx / H);
    let mage_tr = format!("matrix(1 0 {:.6} {:.6} {} {})", mc, md_, f1(-mc * S), f1(S * (1. - md_)));

    // ögonen: kawaii blandar mot de stora ögonen; ett öga som stängs (glad eller sov) kläms ihop och byts mot bågen vid 0,5
    let kw = f.kawaii.clamp(0., 1.);
    let os = mix2([1., 1.], KAWAII_SKALA, kw);
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = mix2(OGON[i], KAWAII_OGON[i], kw);
        let dy = f.ogon_y - 4. * u;
        let stang = f.glad[i].max(f.sov);
        let byt = stang >= 0.5;
        let kram = 1. - 0.5 * (stang / 0.5).min(1.);
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os[0]), f1(f.ogon_s[1] * os[1] * kram));
        let ly = -26. + f.lock[i] * 40.;
        let w = 17. * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let sov_tr = format!("translate({} {}) scale({} {})", f1(x), f1(y + dy), f1(1. + 0.3 * kw), f1(1. + 0.15 * kw));
        let sov_op = if byt && f.sov >= f.glad[i] { 1. } else { 0. };
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), f1(1. + 0.25 * kw));
        let glad_op = if byt && f.glad[i] > f.sov { 1. } else { 0. };
        // brynen följer ögat: hela blicken i sidled, halva i höjdled, och lyfts när ögat är större
        let sg = if i == 1 { 1. } else { -1. };
        let oy = f.ogon_s[1] * os[1];
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + f.titt[0]), f1(y + dy + 0.5 * f.titt[1] - 52. - 30. * (oy - 1.) + f.bryn_y[i]), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("selma-lock-{i}");
        let url = format!("url(#selma-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={if byt { 0. } else { 1. }}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="18" ry="26" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={glad_op} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={sov_op} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="27" ry="17" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: ett streck ner från nosen, ett mjukt w vid nosfläckens skåra (le < 0 vänder bågarna) och den öppna munnen
    let (cx, b, le) = (NOS.0 + f.le_x, f.le_bred, f.le);
    let my1 = 438. - 3. * le;
    let le_d = format!("M{} {} L{} {} M{} {} Q{} {} {} {} Q{} {} {} {}", f1(NOS.0), f1(NOS.1 + 12.), f1(cx), f1(my1),
        f1(cx - 30. * b), f1(my1 - 2. * le), f1(cx - 15. * b), f1(my1 + 20. * le), f1(cx), f1(my1),
        f1(cx + 15. * b), f1(my1 + 20. * le), f1(cx + 30. * b), f1(my1 - 2. * le));
    // morrhåren, tre på var sida: [x från nosen, y, längd, lutning]
    let morrhar: String = [-1f64, 1.].iter().flat_map(|sg| [[62f64, 432., 60., -9.], [66., 446., 60., 3.], [60., 460., 56., 15.]].iter()
        .map(move |[x, y, l, h]| format!("M{} {y} q{} {} {} {h}", NOS.0 + sg * x, sg * l / 2., h / 2. - 5., sg * l))).collect();
    let nosen_tr = format!("translate(0 {})", f1(-13. * u.max(0.)));
    let [rx, ry, md, my0] = f.mun;
    let (my, h) = (my0 + MY, ry * 4. / 3.);
    let topp = h * (1. - md);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    // tungan (kansloRita): en rundad tunga från munnens plats, pekar tv grader från rakt ner
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let [mx, my_, mb] = mun_punkt(f);
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        if l < 2. { Svgr::empty() } else {
            let dd = format!("M{} -6 L{} {} A{w} {w} 0 0 0 {} {} L{} -6Z", f1(-w), f1(-w), f1((l - w).max(0.)), f1(w), f1((l - w).max(0.)), f1(w));
            let tt = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my_), f1(-tv));
            fframes::svgr!(<path d={dd} transform={tt} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
        }
    } else { Svgr::empty() };

    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);
    let gnist = gnistor(p.gnista, gx, gy);

    let (a0, a1) = (&ad[0], &ad[1]);
    let tandmun = delar::tandmun("selma", f, cx, [rx, ry, md, my], &mun_d, Some("#a33b45"), [Tand::Rund; 4]);
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));   // tandmunRita: leendet försvinner när munnen öppnas
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);
    // saken i handen: kan flytta armen och byta dess kopia, så den räknas före armarna ritas
    let mut arm_tr: [String; 2] = std::array::from_fn(|i| d(RIGG_ARM[i], ad[i].v.0, ad[i].v.1, ad[i].v.2, [1., 1.]));
    let mut arm_op = [ad[0].op, ad[1].op];
    let mun_hand = delar::Hand { mun: [HAND.mun[0], HAND.mun[1] - 13. * u.max(0.)], ..HAND }; // .munnen ligger i .nosen
    let [sak_bak, sak_fram, sak_over] = delar::sak(ctx, "selma", till.sak, p, &mun_hand, FOTTER, &figuren, &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op);

    let inne = fframes::svgr!(<g transform={figuren}>
        {arm(0, "arm-l", a0.v2, a0.op2)}{arm(1, "arm-r", a1.v2, a1.op2)}
        {sak_bak}
        {img("arm-l", arm_tr[0].clone(), arm_op[0][0])}{img("arm-r", arm_tr[1].clone(), arm_op[1][0])}
        <g transform={kropp_tr}>
            {img("body-tom", String::new(), 1.)}
            {img("mage", mage_tr, 1.)}
            <g transform={drag_tr}>
                {kinder}
                {ogon}
                <g transform={nosen_tr}>
                    {img("nos", String::new(), 1.)}
                    <path d={morrhar} fill="none" stroke={MUNLINJE} stroke-width="4" stroke-linecap="round" opacity="0.75" />
                    <path d={mun_d} fill={delar::mun_farg(f, MUNRGB)} />
                    {tandmun}
                    <g fill="none" stroke={MUNLINJE} stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d={crate::rigg::sned(&le_d, f.sned)} opacity={le_op} /></g>
                    <ellipse cx={NOS.0} cy={NOS.1} rx="23" ry="15" fill={LINJE} />
                    <ellipse cx={NOS.0 - 7.} cy={NOS.1 - 5.} rx="6" ry="3.6" fill="#fff" opacity="0.85" />
                </g>
                {kanslor}
            </g>
        </g>
        {sak_fram}
        {img("arm-l-fram", arm_tr[0].clone(), arm_op[0][1])}{img("arm-r-fram", arm_tr[1].clone(), arm_op[1][1])}
        {img("arm-l-klapp", arm_tr[0].clone(), arm_op[0][2])}{img("arm-r-klapp", arm_tr[1].clone(), arm_op[1][2])}
        {gnist}
        {sak_over}
    </g>);
    super::ram("selma", vb, s, t, inne)
}
