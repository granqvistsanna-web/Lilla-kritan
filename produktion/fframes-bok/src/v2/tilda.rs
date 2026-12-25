//! Tvättbjörnen (Tilda) ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/tvattbjornen-tilda/premium/uttryck.html,
//! med huvud() (skak, nick, boj) och kansloRita (tungan) ur verktyg/rigg-motor.js. Byggd som rut.rs: masken och nosen (tilda-nos.png)
//! följer ansiktet, magen (tilda-mage.png) 40 %, armarna göms bakom kroppen (GOM) och glider ut uppe (UT). Vita ögon med svart pupill,
//! krämvita bågar och bryn på den svarta masken.
//! Ansiktsmasken (mask#ansiktsmask, bilden cut/tilda-kropp-mask.png) ligger i sidans <defs> utanför figur(): den används bara när
//! tilda-kropp-mask.png finns i media/ (på provsidan och i figurKort finns den inte, och då maskas inget).
//! Tandmunnen, tårarna och
//! tandborsten kommer ur delar.rs. Utelämnat: skuggan och sovbilden.
use super::delar::{self, Tand};
use super::{Vb, bild, del, f1, gnistor, ram};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use fframes::{FFramesContext, Svgr};

pub const BLINK: u32 = 31;

const FOTTER: f64 = 925.;
const RIGG_ARM: [(f64, f64); 2] = [(241., 575.), (775., 575.)];
const RIGG_ORA: [(f64, f64); 2] = [(350., 256.), (663., 253.)];
const RIGG_BEN: [(f64, f64); 2] = [(433., 838.), (604., 836.)];
const RIGG_SVANS: (f64, f64) = (718., 740.);
// GOM { fran, till, ramp, in }, UT { fran, till, ut, upp }
const GOM: (f64, f64, f64, f64) = (26., 80., 12., 110.);
const UT: (f64, f64, f64, f64) = (68., 90., 36., 20.);
const OGON: [[f64; 2]; 2] = [[410., 399.], [608., 399.]];
const KINDER: [[f64; 2]; 2] = [[380., 453.], [639., 452.]];
const MY: f64 = 24.;
const KAWAII_OGON: [[f64; 2]; 2] = [[408., 404.], [610., 404.]];
const KAWAII_SKALA: [f64; 2] = [1.2, 1.25];
const KAWAII_KINDER: [[f64; 2]; 2] = [[376., 462.], [643., 461.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 32.;
const GNISTA: [f64; 2] = [50., 22.];
// KANSLOR0 (rigg-motor.js): tungans bredd och längd
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const LINJE: &str = "#211819";
const LJUS: &str = "#f6f0e6";
const VITA: &str = "#fbf8f2";
const RING: &str = "#2a2426";
const MUNLINJE: &str = "#2a1d1a";
const MUNRGB: [f64; 3] = [122., 42., 28.]; // MUNFARG #7a2a1c
// BORSTARM
const BORSTE: delar::Borste = delar::Borste { axel: 130., l: 125., lut: -20., langd: 1., bubb_dx: 0. };
const KIND: &str = "#f3a4ab";

fn sm(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
/// minsta och största y på en kvadratisk båge
fn qext(a: f64, c: f64, b: f64) -> (f64, f64) {
    let n = a - 2. * c + b;
    let t = if n != 0. { ((a - c) / n).clamp(0., 1.) } else { 0. };
    let m = (1. - t) * (1. - t) * a + 2. * t * (1. - t) * c + t * t * b;
    (a.min(b).min(m), a.max(b).max(m))
}

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let a = r.abs();
    let sida = if r > 0. { 1. } else if r < 0. { -1. } else { 0. };
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let im = |namn: &str, tr: String, op: f64| bild(ctx, &format!("tilda-{namn}.png"), tr, op);

    // borsten leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let bm = delar::borst_mal(p, 511. + f.le_x, [f.mun[0], f.mun[1], f.mun[2], f.mun[3] + MY]);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);

    // huvud(): skak och nick lägger förskjutningen framför ansiktet, skl och nil framför öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // öronen: vrids kring leden, följer ansiktet 18 px åt sidan och lutar lite åt riktningen
    let ora = |i: usize| -> Svgr<'a> {
        let rot = (if i == 1 { 1. } else { -1. }) * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 10. } else { 6. });
        let tr = format!("{huvud_ora}{}", del(sx, RIGG_ORA[i], rot, 18. * r, lyft(RIGG_ORA[i].1) + 4. * a - 6. * u, [1., 1.]));
        im(if i == 1 { "ear-r" } else { "ear-l" }, tr, 1.)
    };

    // armarna: bakom kroppen (arm), kopian för riktningsposen (arm2), framför (-fram) och bara handen (-klapp)
    let (mut tr, mut tr2) = ([String::new(), String::new()], [String::new(), String::new()]);
    let (mut op, mut op2) = ([[0f64; 3]; 2], [0f64; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let aa_ = f.armar[i] + p.armar[i];
        let vinkel = sg * aa_;
        let bak = 1. - p.fram[i];
        let gom = bak * sm((aa_ - GOM.0) / GOM.2) * sm((GOM.1 - aa_) / GOM.2);
        let ut = bak * sm((aa_ - UT.0) / (UT.1 - UT.0));
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y - UT.3 * ut;
        let klapp = if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        let dx = sg * klapp + sg * GOM.3 * gom - sg * UT.2 * ut;
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if i == 0 { delar::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
        let d = |v: f64, x: f64, y: f64| del(sx, RIGG_ARM[i], v, x, y, [1., 1.]);
        if p.gang > 0. {   // gången: bakre armen framför kroppen ut över kanten, den främre tittar fram, de pendlar i otakt
            let sd = if sida == 0. { 1. } else { sida };
            let (bakre, g) = ((i == 0) == (sd > 0.), p.gang);
            let (tv, tdx, tdy) = if bakre { (sd * (-18. + 14. * p.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 60., 10.) };
            tr[i] = d(mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g);
            // kopian arm2 får ingen ny transform i JS, men den är osynlig
            op[i][if bakre && g > 0.5 { 1 } else { 0 }] = 1.;
            continue;
        }
        const IN: f64 = 200.;
        let aa = a * p.bada;
        let v2 = aa * (1. - ut);
        if nara(i) {
            tr[i] = d(vinkel, dx, y0 - 45. * v2);
            tr2[i] = d(vinkel - sg * 16. * aa, dx + sg * (10. * v2 + IN * (1. - v2)), y0 + 40. * v2);
        } else {
            tr[i] = d(vinkel, dx + sg * IN * aa, y0);
        }
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        op[i][vis] = syns;
        op2[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    let al = ["arm-l", "arm-r"];
    let arm = |i: usize, fil: &str, tr: &[String; 2], o: f64| im(fil, tr[i].clone(), o);

    // benen: bakom kroppen, eller framför (benFram)
    let ben_tr = |i: usize| if i == 0 { del(sx, RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]) }
        else { del(sx, RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]]) };
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        im(if i == 1 { "leg-r" } else { "leg-l" }, ben_tr(i), 1.)
    };

    // hela ansiktet (kindbandet och nosen) glider med riktningen och blicken, magen följer 40 %
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let mage_tr = format!("translate({} {})", f1(0.4 * fx), f1(0.4 * fy));
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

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
        let ly = -31. + f.lock[i] * 46.;
        let w = 27. * (1. - (ly / 30.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let sov_tr = format!("translate({} {}) scale({} {})", f1(x), f1(y + dy), f1(1. + 0.3 * kw), f1(1. + 0.15 * kw));
        let sov_op = if byt && f.sov >= f.glad[i] { 1. } else { 0. };
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), f1(1. + 0.25 * kw));
        let glad_op = if byt && f.glad[i] > f.sov { 1. } else { 0. };
        // brynen följer ögat: hela blicken i sidled, halva i höjdled, och lyfts när ögat är större
        let sg = if i == 1 { 1. } else { -1. };
        let oy = f.ogon_s[1] * os[1];
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + f.titt[0]), f1(y + dy + 0.5 * f.titt[1] - 44. - 30. * (oy - 1.) + 0.6 * f.bryn_y[i]), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("tilda-lock-{i}");
        let url = format!("url(#tilda-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={if byt { 0. } else { 1. }}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="27" ry="30" fill={VITA} /><ellipse rx="19" ry="22" fill={LINJE} /><circle cx="5" cy="-9" r="7" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="5" cy="-9" r="8" fill="#fff" /><circle cx="-7" cy="9" r="3" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={RING} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-22 7 Q0 -19 22 7" transform={glad_tr} opacity={glad_op} fill="none" stroke={LJUS} stroke-width="8" stroke-linecap="round" />
            <path d="M-21 -2 Q0 15 21 -2" transform={sov_tr} opacity={sov_op} fill="none" stroke={LJUS} stroke-width="7" stroke-linecap="round" />
            <path d="M-17 3 Q0 -7 17 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LJUS} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="32" ry="20" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: ω:et med mitten i (511, 480), strecket från nosen och den öppna munnen
    let (cx, b, le) = (511. + f.le_x, f.le_bred, f.le);
    let (ey, ly) = (480. - 3. * le, 480. + 18. * le);
    let le_d = format!("M{} {} Q{} {} {} 480 Q{} {} {} {}", f1(cx - 37. * b), f1(ey), f1(cx - 18. * b), f1(ly), f1(cx), f1(cx + 18. * b), f1(ly), f1(cx + 37. * b), f1(ey));
    let [rx, ry, d, my0] = f.mun;
    let my = my0 + MY;
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));
    let nos_d = format!("M511 467 L{} {}", f1(cx), f1(my - 0.75 * topp + (480. - (my - 0.75 * topp)) * f.streck));

    // tungan (kansloRita) på munPunkt: den öppna munnens bbox, annars ω:ets
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (y0, y1) = ((my - 0.75 * topp).min(my), my + 0.75 * h);
        let (l0, l1) = qext(ey, ly, 480.);
        let [mx, my_, mb] = if 2. * rx > 1. { [cx, y0 + (y1 - y0) * 0.62, rx.max(10.)] }
            else if 74. * b > 1. { [cx, l0 + (l1 - l0) * 0.5, (37. * b).max(10.)] }
            else { [512., 462., 20.] };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        if l < 2. { Svgr::empty() } else {
            let dd = format!("M{} -6 L{} {} A{w} {w} 0 0 0 {} {} L{} -6Z", f1(-w), f1(-w), f1((l - w).max(0.)), f1(w), f1((l - w).max(0.)), f1(w));
            let tt = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my_), f1(-tv));
            fframes::svgr!(<path d={dd} transform={tt} opacity={kl(0., 1., tk * 5.)} fill="#f6a6b0" stroke="#d9707f" stroke-width="3" stroke-linejoin="round" />)
        }
    } else { Svgr::empty() };

    let tandmun = delar::tandmun("tilda", f, cx, [rx, ry, d, my], &mun_d, Some("#b8545e"), [Tand::Rund; 4]);
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);

    let ansikte: Svgr<'a> = fframes::svgr!(<g transform={drag_tr}>
        {im("nos", String::new(), 1.)}
        {kinder}
        {ogon}
        <g>
            <path d={mun_d.clone()} fill={delar::mun_farg(f, MUNRGB)} />
            {tandmun}
            <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
                <path d={nos_d} />
                <path d={crate::rigg::sned(&le_d, f.sned)} opacity={f.streck * (1. - kl(0., 1., (rx - 4.) / 10.))} />
            </g>
        </g>
        <path d="M511 442 C529 442 536 446 536 453 C536 461 521 468 511 468 C501 468 486 461 486 453 C486 446 493 442 511 442 Z" fill="#231816" />
        {kanslor}
    </g>);
    // ansiktsmasken: kroppens fyllning, så att masken aldrig sticker ut över kanten
    let ansikte = match ctx.get_image("tilda-kropp-mask.png") {
        Some(m) => fframes::svgr!(<g>
            <mask id="tilda-ansiktsmask" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024" mask-type="alpha">
                <image href={m.href()} width="1024" height="1024" /></mask>
            <g mask="url(#tilda-ansiktsmask)">{ansikte}</g>
        </g>),
        None => ansikte,
    };

    let gy = lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS;
    let gnistor = gnistor(p.gnista, (RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., gy, GNISTA);

    ram("tilda", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {ora(0)}{ora(1)}
        {im("tail", del(sx, RIGG_SVANS, p.svans, 0., lyft(RIGG_SVANS.1), [1., 1.]), 1.)}
        {ben(0, false)}{ben(1, false)}
        {arm(0, "arm-l", &tr2, op2[0])}{arm(1, "arm-r", &tr2, op2[1])}
        {arm(0, al[0], &tr, op[0][0])}{arm(1, al[1], &tr, op[1][0])}
        <g transform={kropp_tr}>
            {im("body-tom", String::new(), 1.)}
            {im("mage", mage_tr, 1.)}
            {ansikte}
        </g>
        {delar::borste(ctx, &BORSTE, p, grepp, mal)}
        {ben(0, true)}{ben(1, true)}
        {arm(0, "arm-l-fram", &tr, op[0][1])}{arm(1, "arm-r-fram", &tr, op[1][1])}
        {arm(0, "arm-l-klapp", &tr, op[0][2])}{arm(1, "arm-r-klapp", &tr, op[1][2])}
        {gnistor}
    </g>))
}
