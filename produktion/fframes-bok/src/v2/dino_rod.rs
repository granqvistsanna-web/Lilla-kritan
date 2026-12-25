//! Röda dinon ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/dinon-rod/premium/uttryck.html,
//! med huvud() (skak, nick, boj) och tungan ur kansloRita() i verktyg/rigg-motor.js. Byggd som dino_rod.rs.
//! Skölden (ear-l) ligger bakom kroppen, pannhornen (ear-r) framför, noshornet ligger i ansiktet efter munnen.
//! Tandmunnen, tårarna och tandborsten kommer ur delar.rs. Utelämnat: skuggan.
use super::delar::{self, Tand};
use super::{Vb, bild, del, f1, ram};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use fframes::{FFramesContext, Svgr};
use std::f64::consts::PI;

/// skapaBlinka(35) i uttryck.html
pub const BLINK: u32 = 35;
const FOTTER: f64 = 922.;
// RIGG
const RIGG_ARM: [(f64, f64); 2] = [(249., 590.), (779., 590.)];
const RIGG_BEN: [(f64, f64); 2] = [(416., 799.), (618., 799.)];
const RIGG_SKOLD: (f64, f64) = (505., 426.);
const RIGG_HORN: (f64, f64) = (504., 314.);
const RIGG_SVANS: (f64, f64) = (688., 794.);
// GOM { fran, till, ramp, in }, UT { fran, till, ut, upp }, VINK
const GOM: (f64, f64, f64, f64) = (26., 80., 12., 110.);
const UT: (f64, f64, f64, f64) = (68., 90., 36., 20.);
const VINK: f64 = 24.;
const OGON: [[f64; 2]; 2] = [[417., 402.], [602., 401.]];
const OGONR: [f64; 2] = [20., 29.];
const KINDER: [[f64; 2]; 2] = [[385., 456.], [641., 455.]];
const KINDR: [f64; 2] = [29., 17.];
const MY: f64 = 21.;
const CX: f64 = 510.;
/// leendet: mitt x, ändarnas y, halv bredd, djup
const LE: [f64; 4] = [512., 480., 74., 70.];
const KAWAII_OGON: [[f64; 2]; 2] = [[400., 419.], [619., 418.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[377., 474.], [649., 473.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 31.;
const GNISTA: [f64; 2] = [50., 22.];
const GNISTFARG: &str = "#b23a33";
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2420";
const MUNRGB: [f64; 3] = [122., 42., 28.]; // MUNFARG #7a2a1c
// BORSTARM och TANDMUN.bubbDx
const BORSTE: delar::Borste = delar::Borste { axel: 130., l: 121., lut: -20., langd: 1., bubb_dx: 170. };
const KIND: &str = "#f6a7b7";
// KANSLOR0 (rigg-motor.js): tungan
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;

fn sm(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let (a, sida) = (r.abs(), if r > 0. { 1. } else if r < 0. { -1. } else { 0. });
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let en = [1., 1.];
    let im = |namn: &str, tr: String, op: f64| -> Svgr<'a> { bild(ctx, &format!("dinon-rod-{namn}.png"), tr, op) };
    // borsten leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let bm = delar::borst_mal(p, LE[0] + f.le_x, [f.mun[0], f.mun[1], f.mun[2], f.mun[3] + MY]);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);

    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let ([sk, sl], [ni, nl]) = ((p.skak[0], p.skak[1]).into(), (p.nick[0], p.nick[1]).into());
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if sl != 0. || nl != 0. { format!("translate({} {}) ", f1(10. * sl), f1(8. * nl)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // armarna: 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp); arm2 är riktningsposens kopia
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let v = f.armar[i] + p.armar[i];
        let vinkel = sg * v;
        let bak = 1. - p.fram[i];
        let vk = p.vink * bak;
        let gom = (1. - vk) * bak * sm((v - GOM.0) / GOM.2) * sm((GOM.1 - v) / GOM.2);
        let ut = (1. - vk) * bak * sm((v - UT.0) / (UT.1 - UT.0));
        let ra = v.to_radians();
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y - UT.3 * ut - VINK * vk * ra.sin();
        let klapp = if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        let dx = sg * klapp + sg * GOM.3 * gom - sg * UT.2 * ut - sg * VINK * vk * ra.cos() - sg * p.vink_ut * vk * sm((v - 60.) / 30.);
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if i == 0 { delar::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
        if p.gang > 0. {
            // gången: bakre armen framför kroppen ut över kanten, främre armen tittar fram, de pendlar i otakt
            let sd = if sida != 0. { sida } else { 1. };
            let (bakre, g) = ((i == 0) == (sd > 0.), p.gang);
            let [tv, tdx, tdy] = if bakre { [sd * (-18. + 14. * p.sving), sd * 55., 20.] } else { [sd * (-10. - 14. * p.sving), -sd * 60., 10.] };
            arm_tr[i] = del(sx, RIGG_ARM[i], mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g, en);
            arm_op[i][if bakre && g > 0.5 { 1 } else { 0 }] = 1.;
            continue;
        }
        const IN: f64 = 200.;
        let v2 = aa * (1. - ut);
        if nara(i) {
            arm_tr[i] = del(sx, RIGG_ARM[i], vinkel, dx, y0 - 45. * v2, en);
            arm2_tr[i] = del(sx, RIGG_ARM[i], vinkel - sg * 16. * aa, dx + sg * (10. * v2 + IN * (1. - v2)), y0 + 40. * v2, en);
        } else {
            arm_tr[i] = del(sx, RIGG_ARM[i], vinkel, dx + sg * IN * aa, y0, en);
        }
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        arm_op[i][vis] = syns;
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    let al = |i: usize| if i == 1 { "arm-r" } else { "arm-l" };
    let arm = |i: usize, svans: &str, j: usize| im(&format!("{}{svans}", al(i)), arm_tr[i].clone(), arm_op[i][j]);
    let arm2 = |i: usize| im(al(i), arm2_tr[i].clone(), arm2_op[i]);

    // benen: bakom kroppen, eller framför (benFram)
    let ben_tr = [
        del(sx, RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]),
        del(sx, RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]]),
    ];
    let ben = |i: usize, fram: bool| if (p.ben_fram > 0.5) == fram { im(if i == 1 { "leg-r" } else { "leg-l" }, ben_tr[i].clone(), 1.) } else { Svgr::empty() };

    // hela ansiktet glider med riktningen och blicken, magfläcken följer till 40 %
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} {CX} 430) translate({CX} 430) scale({} 1) translate(-{CX} -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);
    let mage_tr = format!("translate({} {})", f1(0.4 * fx), f1(0.4 * fy));
    // skölden vickar lite bakom kroppen, pannhornen följer ansiktet som öron
    let skold_tr = huvud_ora.clone() + &del(sx, RIGG_SKOLD, 0.25 * (f.oron[0] + p.oron[0]) + 2. * r, 10. * r, lyft(RIGG_SKOLD.1) + 2. * a - 4. * u, en);
    let horn_tr = huvud_ora + &del(sx, RIGG_HORN, 3. * r, 18. * r, lyft(RIGG_HORN.1) + 4. * a - 6. * u, en);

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
        let ly = -OGONR[1] + f.lock[i] * 40.;
        let w = (OGONR[0] - 1.) * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let sov_tr = format!("translate({} {}) scale({} {})", f1(x), f1(y + dy), f1(1. + 0.3 * kw), f1(1. + 0.15 * kw));
        let sov_op = if byt && f.sov >= f.glad[i] { 1. } else { 0. };
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), f1(1. + 0.25 * kw));
        let glad_op = if byt && f.glad[i] > f.sov { 1. } else { 0. };
        let sg = if i == 1 { 1. } else { -1. };
        let oy = f.ogon_s[1] * os[1];
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + f.titt[0]), f1(y + dy + 0.5 * f.titt[1] - 52. - 30. * (oy - 1.) + f.bryn_y[i]), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("dino_rod-lock-{i}");
        let url = format!("url(#dino_rod-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={if byt { 0. } else { 1. }}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx={OGONR[0]} ry={OGONR[1]} fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={glad_op} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={sov_op} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx={KINDR[0]} ry={KINDR[1]} fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: leendet (LE) och den öppna munnen, som sitter MY px under uttryckens tal
    let (cx, b, le) = (LE[0] + f.le_x, f.le_bred, f.le);
    let (ey, ly) = (LE[1] - 0.25 * LE[3] * le, LE[1] + LE[3] * le);
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - LE[2] * b), f1(ey), f1(cx), f1(ly), f1(cx + LE[2] * b), f1(ey));
    let [rx, ry, d, my0] = f.mun;
    let my = my0 + MY;
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));   // tandmunRita: leendet försvinner när munnen öppnas
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    // tungan (kansloRita): från munnens plats, som munPunkt: den öppna munnens ruta, annars leendets ruta
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (topp_y, botten) = (my - 0.75 * topp, my + 0.75 * h);
        let (mx, m_y, mb) = if 2. * rx > 1. { (cx, topp_y + 0.62 * (botten - topp_y), rx.max(10.)) }
            else if 2. * LE[2] * b > 1. { (cx, (ey + 0.5 * (ey + ly)) / 2., (LE[2] * b).max(10.)) } else { (512., 462., 20.) };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(m_y), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill="#f6a6b0" stroke="#d9707f" stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };

    let tandmun = delar::tandmun("dino_rod", f, cx, [rx, ry, d, my], &mun_d, Some("#a8434d"), [Tand::Mjuk; 4]);
    let kanslor = delar::kanslor(f, OGON, KINDER, OGONR[1], tunga);

    // klappgnistan: fyra kritstreck ut från händerna i 0,25 s efter varje klapp (v2::gnistor har en annan färg)
    let gn = p.gnista;
    let gnistor: Vec<Svgr<'a>> = if gn > 0. && gn < 1. {
        let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);
        [-172f64, -142., -38., -8.].iter().flat_map(|v| {
            let v = v.to_radians();
            let r0 = GNISTA[0] + 22. * gn;
            let r1 = r0 + GNISTA[1] * (0.5 + 0.5 * (PI * (2. * gn).min(1.)).sin());
            let dd = format!("M{} {} L{} {}", f1(gx + r0 * v.cos()), f1(gy + r0 * v.sin()), f1(gx + r1 * v.cos()), f1(gy + r1 * v.sin()));
            let op = (3. * (PI * gn).sin()).min(1.);
            [fframes::svgr!(<path d={dd.clone()} fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity={op} />),
             fframes::svgr!(<path d={dd} fill="none" stroke={GNISTFARG} stroke-width="9" stroke-linecap="round" opacity={op} />)]
        }).collect()
    } else { vec![] };

    ram("dino_rod", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {im("ear-l", skold_tr, 1.)}
        {im("tail", del(sx, RIGG_SVANS, p.svans, 0., lyft(RIGG_SVANS.1), en), 1.)}
        {ben(0, false)}{ben(1, false)}
        {arm2(0)}{arm2(1)}
        {arm(0, "", 0)}{arm(1, "", 0)}
        <g transform={kropp_tr}>
            {im("body-tom", String::new(), 1.)}
            {im("mage", mage_tr, 1.)}
            <g transform={drag_tr}>
                {kinder}
                {ogon}
                <path d={mun_d.clone()} fill={delar::mun_farg(f, MUNRGB)} />
                {tandmun}
                <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
                    <path d={crate::rigg::sned(&le_d, f.sned)} opacity={le_op} />
                </g>
                {im("nos", String::new(), 1.)}
                {kanslor}
            </g>
        </g>
        {im("ear-r", horn_tr, 1.)}
        {delar::borste(ctx, &BORSTE, p, grepp, mal)}
        {ben(0, true)}{ben(1, true)}
        {arm(0, "-fram", 1)}{arm(1, "-fram", 1)}
        {arm(0, "-klapp", 2)}{arm(1, "-klapp", 2)}
        {gnistor}
    </g>))
}
