//! Kon (Kajsa) ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/kon-kajsa/premium/uttryck.html,
//! med huvud() (skak, nick, boj) och kansloRita (tungan) ur verktyg/rigg-motor.js och kosTunga (den långa kotungan, tungL/tungB).
//! Byggd som zebbe.rs: mulen (kajsa-nos.png) med näsborrarna följer ansiktet, leendet ritas på mulen. Tandmunnen, tårarna och
//! tandborsten kommer ur delar.rs. Utelämnat: skuggan.
use super::delar::{self, Tand};
use super::{Vb, bild, del, f1, gnistor};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use fframes::{FFramesContext, Svgr};

pub const BLINK: u32 = 14;
const FOTTER: f64 = 925.;
const RIGG_ARM: [(f64, f64); 2] = [(222., 569.), (793., 569.)];
const RIGG_ORA: [(f64, f64); 2] = [(295., 286.), (722., 284.)];
const RIGG_BEN: [(f64, f64); 2] = [(431., 839.), (608., 832.)];
const RIGG_SVANS: (f64, f64) = (724., 766.);
// GOM { fran, till, ramp, in }, UT { fran, till, ut, upp }
const GOM: (f64, f64, f64, f64) = (26., 80., 12., 110.);
const UT: (f64, f64, f64, f64) = (68., 90., 36., 20.);
const OGON: [[f64; 2]; 2] = [[419., 402.], [601., 401.]];
const KINDER: [[f64; 2]; 2] = [[380., 453.], [639., 450.]];
const MY: f64 = 82.;
const KAWAII_OGON: [[f64; 2]; 2] = [[400., 420.], [621., 419.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[372., 463.], [647., 460.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 32.;
const GNISTA: [f64; 2] = [50., 22.];
// KANSLOR: tungans bredd och längd (gånger tungB och tungL)
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#53323a";
const MUNRGB: [f64; 3] = [122., 42., 52.]; // MUNFARG #7a2a34
// BORSTARM
const BORSTE: delar::Borste = delar::Borste { axel: 130., l: 124., lut: -20., langd: 1., bubb_dx: 0. };
const KIND: &str = "#f2a3a8";
const NASA: &str = "#a86c74";

fn sm(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }

/// En arms transformer: (grader, dx, dy) för armens bilder, den andra kopian (riktningsposen) och hur synliga de är
struct ArmDel { v: (f64, f64, f64), v2: (f64, f64, f64), op: [f64; 3], op2: f64 }

/// munPunkt(fig): [x, y, halv bredd] ur den öppna munnens bbox, annars leendets
fn mun_punkt(f: &Ansikte) -> [f64; 3] {
    let [rx, ry, d, my0] = f.mun;
    let (cx, my, h) = (510. + f.le_x, my0 + MY, ry * 4. / 3.);
    let topp = h * (1. - d);
    let (y0, y1) = ((my - 0.75 * topp).min(my), my + 0.75 * h);
    let w = 2. * rx;
    if w > 1. { return [cx, y0 + (y1 - y0) * 0.62, (w / 2.).max(10.)]; }
    let (w, ey) = (38. * f.le_bred, 541. - 10. * f.le);
    if w > 1. { [cx, ey.min(541.) + 10. * f.le.abs() * 0.5, (w / 2.).max(10.)] } else { [512., 462., 20.] }
}

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let a = r.abs();
    let sida = if r > 0. { 1. } else if r < 0. { -1. } else { 0. };
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let aa = a * p.bada;
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let d = |xy: (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2]| del(sx, xy, grader, dx, dy, skala);
    let img = |namn: &str, tr: String, op: f64| bild(ctx, &format!("kajsa-{namn}.png"), tr, op);

    // borsten leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let bm = delar::borst_mal(p, 510. + f.le_x, [f.mun[0], f.mun[1], f.mun[2], f.mun[3] + MY]);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);

    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // öronen: vrids kring leden, följer ansiktet 18 px åt sidan och lutar lite åt riktningen
    let ora = |i: usize| -> Svgr<'a> {
        let rot = (if i == 1 { 1. } else { -1. }) * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 10. } else { 6. });
        let tr = format!("{huvud_ora}{}", d(RIGG_ORA[i], rot, 18. * r, lyft(RIGG_ORA[i].1) + 4. * a - 6. * u, [1., 1.]));
        img(if i == 1 { "ear-r" } else { "ear-l" }, tr, 1.)
    };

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
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if i == 0 { delar::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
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

    // benen: bakom kroppen, eller framför (benFram)
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        let grader = if i == 0 { p.ben[0] } else { -p.ben[1] };
        img(if i == 1 { "leg-r" } else { "leg-l" }, d(RIGG_BEN[i], grader, 0., sank + p.ben_y[i], [1., 1. + p.ben_s[i]]), 1.)
    };

    // hela ansiktet (med mulen och näsborrarna) glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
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
        let id = format!("kajsa-lock-{i}");
        let url = format!("url(#kajsa-lock-{i})");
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
        fframes::svgr!(<ellipse cx={x} cy={y} rx="27" ry="18" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: ett litet leende på mulens nederdel och den öppna munnen
    let (cx, b, le) = (510. + f.le_x, f.le_bred, f.le);
    let ey = 541. - 10. * le;
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - 19. * b), f1(ey), f1(cx), f1(541. + 10. * le), f1(cx + 19. * b), f1(ey));
    let [rx, ry, md, my0] = f.mun;
    let (my, h) = (my0 + MY, ry * 4. / 3.);
    let topp = h * (1. - md);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    // tungan (kansloRita): en rundad tunga från munnens plats, pekar tv grader från rakt ner
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let [mx, my_, mb] = mun_punkt(f);
        // kons långa tunga (031): tungL och tungB ganger motorns mått (NEUTRAL 1)
        let tung = |k: &str| f.ovrigt.get(k).and_then(serde_json::Value::as_f64).unwrap_or(1.);
        let (tl, tb) = (tung("tungL"), tung("tungB"));
        let (l, w) = (TUNGA_L * tl * kl(0., 1., tk), TUNGA_B * tb / 2.);
        if l < 2. { Svgr::empty() } else {
            let tt = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my_), f1(-tv));
            let op = kl(0., 1., tk * 5.);
            // kosTunga: när tungL eller tungB är över 1 formas tungan om (smalare rot, bredare spets, fåra); tonas in mellan 1 och 1,4
            let c = kl(0., 1., (tl.max(tb) - 1.) / 0.4);
            let e = (l - w).max(0.);
            let rw = mix(1., 0.72, c) * w;
            let dd = if c == 0. { format!("M{} -6 L{} {} A{w} {w} 0 0 0 {} {} L{} -6Z", f1(-w), f1(-w), f1(e), f1(w), f1(e), f1(w)) }
                else { format!("M{} -6 C{} {} {} {} {} {} A{w} {w} 0 0 0 {} {} C{} {} {} {} {} -6Z", f1(-rw), f1(-rw), f1(0.4 * e), f1(-w), f1(0.45 * e), f1(-w), f1(e),
                    f1(w), f1(e), f1(w), f1(0.45 * e), f1(rw), f1(0.4 * e), f1(rw)) };
            let ko: Svgr<'a> = if c == 0. { Svgr::empty() } else {
                let fara = format!("M0 {} L0 {}", f1(0.3 * e), f1((0.3 * e).max(e - 0.5 * w)));
                fframes::svgr!(<g transform={tt.clone()} opacity={op}>
                    <ellipse cy="-6" rx={f1(rw + 2.5)} ry={f1(c * (rw + 2.))} fill={TUNGA} />
                    <path d={fara} fill="none" stroke={TUNGA_KANT} stroke-width="3" stroke-linecap="round" opacity={0.55 * c} />
                </g>)
            };
            fframes::svgr!(<g><path d={dd} transform={tt} opacity={op} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />{ko}</g>)
        }
    } else { Svgr::empty() };

    let tandmun = delar::tandmun("kajsa", f, cx, [rx, ry, md, my], &mun_d, Some("#a33b45"), [Tand::Rund; 4]);
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);

    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);
    let gnist = gnistor(p.gnista, gx, gy, GNISTA);

    let (a0, a1) = (&ad[0], &ad[1]);
    let inne = fframes::svgr!(<g transform={figuren}>
        {ora(0)}{ora(1)}
        {img("tail", d(RIGG_SVANS, p.svans, 0., lyft(RIGG_SVANS.1), [1., 1.]), 1.)}
        {ben(0, false)}{ben(1, false)}
        {arm(0, "arm-l", a0.v2, a0.op2)}{arm(1, "arm-r", a1.v2, a1.op2)}
        {arm(0, "arm-l", a0.v, a0.op[0])}{arm(1, "arm-r", a1.v, a1.op[0])}
        <g transform={kropp_tr}>
            {img("body-tom", String::new(), 1.)}
            <g transform={drag_tr}>
                {img("nos", String::new(), 1.)}
                <ellipse cx="462" cy="489" rx="10" ry="12.5" fill={NASA} />
                <ellipse cx="552" cy="488" rx="10" ry="12.5" fill={NASA} />
                {kinder}
                {ogon}
                <g>
                    <path d={mun_d.clone()} fill={delar::mun_farg(f, MUNRGB)} />
                    {tandmun}
                    <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round"><path d={crate::rigg::sned(&le_d, f.sned)} opacity={f.streck * (1. - kl(0., 1., (rx - 4.) / 10.))} /></g>
                </g>
                {kanslor}
            </g>
        </g>
        {delar::borste(ctx, &BORSTE, p, grepp, mal)}
        {ben(0, true)}{ben(1, true)}
        {arm(0, "arm-l-fram", a0.v, a0.op[1])}{arm(1, "arm-r-fram", a1.v, a1.op[1])}
        {arm(0, "arm-l-klapp", a0.v, a0.op[2])}{arm(1, "arm-r-klapp", a1.v, a1.op[2])}
        {gnist}
    </g>);
    super::ram("kajsa", vb, s, t, inne)
}
