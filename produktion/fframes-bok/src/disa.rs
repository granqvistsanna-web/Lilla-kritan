//! Lila dinon (Disa) ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/dinon-disa/premium/uttryck.html,
//! med huvud() (skak, nick, boj) ur verktyg/rigg-motor.js. Byggd som kanel.rs: hela figuren byggs varje bildruta ur [ansikte, pose].
//! Disa har inga öron, ingen nosfläck och ingen lös mage (magen och ryggtaggarna sitter i kroppen). Lyfta armar sitter kvar i
//! kroppen hela vägen upp (ARM_IN, som i nya stilen), även när hon vinkar (vink). GOM och UT gäller bara riktningsposerna (bada).
//! Det som aldrig syns i bokavsnitten är utelämnat: skuggan (figurKort döljer den), gången (gang), tandmunnen (tand, tunga, glimt:
//! uttrycken gapar och flinar), tandborsten (borste), tungan och tårarna (kansloRita) och sakerna och kläderna i motorn.
//! `rita_med` ritar däremot delarna ur v2/delar.rs (tandmunnen, borsten, tungan och tårarna) och gången, med armarna som på
//! figurens sida (utan nya stilens lyft), så att figurprovet kan jämföra mot JS.
//! Avsnittets egna saker på figuren läggs in genom `tillagg`, som i kanel.rs.
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use crate::v2::{self, delar::{self, Tand}};
use fframes::{FFramesContext, Svgr};

/// #kort:s viewBox i uppslag.js (VB)
pub const VB: (f64, f64, f64, f64) = (-150., -200., 1324., 1200.);
pub const FOTTER: f64 = 921.;
/// figurKort i 099: topp 161
pub const TOPP: f64 = 161.;
/// vita grundkanten i px i bild (099: figurKort kant 1,5)
pub const KANT: f64 = 1.5;
const RIGG_ARM: [(f64, f64); 2] = [(210., 576.), (807., 570.)];
const RIGG_BEN: [(f64, f64); 2] = [(432., 836.), (606., 831.)];
const RIGG_SVANS: (f64, f64) = (748., 730.);
// GOM { fran, till, ramp, in }, UT { fran, till }, VINK
const GOM: (f64, f64, f64, f64) = (26., 80., 12., 110.);
const UT: (f64, f64) = (68., 90.);
const VINK: f64 = 24.;
// Lyft arm som i nya stilen (egna.arm i assets/karaktarer/nystil.json, verktyg/rigg-nystil.js): armen göms inte halvvägs och skjuts
// inte ut bredvid kroppen, den vrids kring axeln hela vägen, bromsas mjukt mot ARM_MAX grader över vågrätt och glider in ARM_IN px
// så att den runda roten göms bakom kroppen (Sanna 2026-12-23). En riktig vinkning (p.vink) är redan rätt och lämnas i fred.
const ARM_V: [f64; 2] = [45.8, 45.];
const ARM_MAX: f64 = 42.;
const ARM_IN: [[f64; 2]; 8] = [[-32., 0.], [-22., 14.], [-10., 6.], [0., 2.], [18., 2.], [34., 8.], [50., 13.], [60., 17.]];
const OGON: [[f64; 2]; 2] = [[418., 403.], [603., 402.]];
const OGONR: [f64; 2] = [19., 27.];
const KINDER: [[f64; 2]; 2] = [[383., 455.], [639., 454.]];
const KINDR: [f64; 2] = [28., 17.];
const MY: f64 = 6.;
const CX: f64 = 512.;
/// leendet: mitt x, ändarnas y, halv bredd, djup
const LE: [f64; 4] = [514., 464., 37., 20.];
const KAWAII_OGON: [[f64; 2]; 2] = [[400., 419.], [621., 418.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[375., 473.], [647., 472.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 23.;
const GNISTA: [f64; 2] = [50., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";

// BORSTARM och MUNFARG som tal (rita_med)
const BORSTE: delar::Borste = delar::Borste { axel: 130., l: 88., lut: -20., langd: 1., bubb_dx: 0. };
const MUNRGB: [f64; 3] = [122., 42., 28.];

/// Platserna där avsnittet kan lägga sina egna saker: efter kroppen (före ansiktet), i benets grupp och i armens grupp.
/// i: 0 vänster, 1 höger. Arm: alla armkopiorna får samma sak.
#[derive(Clone, Copy)]
pub enum Plats { EfterKropp, Ben(usize), Arm(usize) }

/// Avsnittets saker på figuren: `lagg` ger det som läggs på en plats, `byt_ben[i]` döljer benets bild
pub struct Tillagg<'t, 'a> { pub lagg: &'t dyn Fn(Plats) -> Svgr<'a>, pub byt_ben: [bool; 2] }

fn f1(x: f64) -> String { format!("{:.3}", x) }
fn sm(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }

/// px in bakom kroppen vid höjden h grader över vågrätt
fn arm_in(h: f64) -> f64 {
    let i = (1..ARM_IN.len() - 1).find(|&i| h <= ARM_IN[i][0]).unwrap_or(ARM_IN.len() - 1);
    let ([a, x], [b, y]) = (ARM_IN[i - 1], ARM_IN[i]);
    x + (y - x) * ((h - a) / (b - a)).clamp(0., 1.)
}

/// Figurens SVG i #kort:s viewBox. s: px i bild per riggpixel (vita kanten KANT px och boilen 2,5 px i bild räknas mot den, som
/// figurKort.textur), t: sekunder (brusbilden byts 6 gånger/s).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>) -> Svgr<'a> {
    inre(ctx, f, p, s, t, tl, VB, false)
}

/// Figuren med de delade delarna och gången, utan avsnittets egna tillägg (hon tar ingen sak: `till` används inte)
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: v2::Vb, _till: &v2::Tillagg<'_>) -> Svgr<'a> {
    let lagg = |_: Plats| -> Svgr<'a> { Svgr::empty() };
    inre(ctx, f, p, s, t, &Tillagg { lagg: &lagg, byt_ben: [false; 2] }, vb, true)
}

/// pa: delarna i v2/delar.rs och gången (rita_med, med v2:s vita kant och filterruta); av ritar som förut
#[allow(clippy::too_many_arguments)]
fn inre<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>, vb: v2::Vb, pa: bool) -> Svgr<'a> {
    let tillagg = tl.lagg;
    let bild = |namn: &str, transform: String, opacity: f64| -> Svgr<'a> {
        match ctx.get_image(&format!("disa-{namn}.png")) {
            Some(im) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={transform} opacity={opacity} />),
            None => Svgr::empty(),
        }
    };
    let r = p.rikt.clamp(-1., 1.);
    let (a, sida) = (r.abs(), if r > 0. { 1. } else if r < 0. { -1. } else { 0. });
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    // del(n, grader, dx, dy, skala) i rita()
    let del = |(x, y): (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2]| format!(
        "translate({} {}) rotate({} {x} {y}) translate({x} {y}) scale({} {}) translate({} {})",
        f1((sx - 1.) * (x - 512.) + dx), f1(dy), f1(grader), f1(skala[0]), f1(skala[1]), -x, -y);
    // huvud(): skak och nick lägger förskjutningen framför ansiktet, boj skjuvar hela figuren från fötterna (inga öron)
    let (sk, ni) = (p.skak[0], p.nick[0]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // munnens mått, och borsten som leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let cx = LE[0] + f.le_x;
    let [rx, ry, d, my0] = f.mun;
    let my = my0 + MY;
    let mun = [rx, ry, d, my];
    let bm = delar::borst_mal(p, cx, mun);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);

    // armarna: uttryckets och posens vinkel läggs ihop. Bakom kroppen göms armen mellan vila och uppe (GOM) och glider ut uppe (UT);
    // vinkar den (vink) vrids den bakom kroppen och glider VINK px ut längs sig själv. 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp)
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;   // armSida: riktning() används inte i böckerna
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    let hogst = (f.armar[0] + p.armar[0]).max(f.armar[1] + p.armar[1]);
    // pa (rita_med) följer figurens sida: ingen broms, ingen ARM_IN, vink bara ur posen
    let vink = if pa { p.vink } else { p.vink.max(sm((hogst - 14.) / 10.) * (1. - p.bada)) };
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let mut aa_ = f.armar[i] + p.armar[i];
        let (h, b0) = (aa_ + ARM_V[i] - 90., ARM_MAX - 18.);
        if !pa && h > b0 && p.fram[i] == 0. { aa_ += (1. - p.vink) * (b0 + 18. * ((h - b0) / 18.).tanh() - h); }
        let vinkel = sg * aa_;
        let bak = 1. - p.fram[i];
        let vk = vink * bak;
        let gom = (1. - vk) * bak * sm((aa_ - GOM.0) / GOM.2) * sm((GOM.1 - aa_) / GOM.2);
        let ut = (1. - vk) * bak * sm((aa_ - UT.0) / (UT.1 - UT.0));
        let inn = if pa { 0. } else { arm_in(aa_ + ARM_V[i] - 90.) } * bak * (1. - p.bada * (1. - ut)) * (1. - p.vink);
        // px ut längs armen, när hon vinkar och när hon sträcker sig (ut). Sidan (pa): bara vinkningen glider längs armen, en sträckt
        // arm går 36 px ut och 20 px upp (UT.ut, UT.upp)
        let (glid, ut_ut, ut_upp) = if pa { (VINK * vk, 36. * ut, 20. * ut) } else { (VINK * (vk + ut), 0., 0.) };
        let ra = aa_.to_radians();
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y - glid * ra.sin() - ut_upp;
        let klapp = if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        let dx = sg * klapp + sg * GOM.3 * gom - sg * glid * ra.cos() - sg * p.vink_ut * vk * sm((aa_ - 60.) / 30.) + sg * inn - sg * ut_ut;
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if pa && i == 0 { delar::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
        if pa && p.gang > 0. {   // gången: bakre armen framför kroppen ut över kanten, den främre tittar fram, de pendlar i otakt
            let (sd, g) = (if sida != 0. { sida } else { 1. }, p.gang);
            let bak = (i == 0) == (sd > 0.);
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
        for j in 0..3 { arm_op[i][j] = if vis == j { syns } else { 0. }; }
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    let arm = |i: usize, fil: &str, tr: &String, op: f64| -> Svgr<'a> {
        if op == 0. { return Svgr::empty(); }
        let im = bild(fil, String::new(), 1.);
        fframes::svgr!(<g transform={tr.clone()}>{im}{tillagg(Plats::Arm(i))}</g>)
    };
    let al = |i: usize| if i == 1 { "arm-r" } else { "arm-l" };

    // benen: bakom kroppen, eller framför (benFram)
    let ben_tr = |i: usize| if i == 0 { del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]) }
        else { del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]]) };
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        let im = if tl.byt_ben[i] { Svgr::empty() } else { bild(if i == 1 { "leg-r" } else { "leg-l" }, String::new(), 1.) };
        fframes::svgr!(<g transform={ben_tr(i)}>{im}{tillagg(Plats::Ben(i))}</g>)
    };

    // hela ansiktet glider med riktningen och blicken (magen sitter i kroppen och står still)
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} {CX} 430) translate({CX} 430) scale({} 1) translate(-{CX} -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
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
        let ly = -OGONR[1] + f.lock[i] * 40.;
        let w = (OGONR[0] - 1.) * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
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
        let id = format!("disa-lock-{i}");
        let url = format!("url(#disa-lock-{i})");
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
    let (b, le) = (f.le_bred, f.le);
    let (ey, ly) = (LE[1] - 0.25 * LE[3] * le, LE[1] + LE[3] * le);
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - LE[2] * b), f1(ey), f1(cx), f1(ly), f1(cx + LE[2] * b), f1(ey));
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));   // tandmunRita: leendet försvinner när munnen öppnas
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    let munfarg = if pa { delar::mun_farg(f, MUNRGB) } else { MUNFARG.to_string() };
    let tandmun = if pa { delar::tandmun("disa", f, cx, mun, &mun_d, Some("#b8545e"), [Tand::Rund; 4]) } else { Svgr::empty() };
    let kanslor = if pa {
        delar::kanslor(f, OGON, KINDER, OGONR[1], delar::tunga(f, delar::mun_punkt(cx, mun, 0.75 * ey + 0.25 * ly, LE[2] * b)))
    } else { Svgr::empty() };
    let borsten = if pa { delar::borste(ctx, &BORSTE, p, grepp, mal) } else { Svgr::empty() };

    // klappgnistan: fyra kritstreck ut från händerna i 0,25 s efter varje klapp
    let gn = p.gnista;
    let gnistor: Vec<Svgr<'a>> = if gn > 0. && gn < 1. {
        let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);
        [-172f64, -142., -38., -8.].iter().flat_map(|v| {
            let v = v.to_radians();
            let r0 = GNISTA[0] + 22. * gn;
            let r1 = r0 + GNISTA[1] * (0.5 + 0.5 * (std::f64::consts::PI * (2. * gn).min(1.)).sin());
            let dd = format!("M{} {} L{} {}", f1(gx + r0 * v.cos()), f1(gy + r0 * v.sin()), f1(gx + r1 * v.cos()), f1(gy + r1 * v.sin()));
            let op = (3. * (std::f64::consts::PI * gn).sin()).min(1.);
            [fframes::svgr!(<path d={dd.clone()} fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity={op} />),
             fframes::svgr!(<path d={dd} fill="none" stroke="#6f55ad" stroke-width="9" stroke-linecap="round" opacity={op} />)]
        }).collect()
    } else { vec![] };

    let innehall = fframes::svgr!(<g transform={figuren}>
            {bild("tail", del(RIGG_SVANS, p.svans, 0., lyft(RIGG_SVANS.1), [1., 1.]), 1.)}
            {ben(0, false)}{ben(1, false)}
            {arm(0, "arm-l", &arm2_tr[0], arm2_op[0])}{arm(1, "arm-r", &arm2_tr[1], arm2_op[1])}
            {arm(0, al(0), &arm_tr[0], arm_op[0][0])}{arm(1, al(1), &arm_tr[1], arm_op[1][0])}
            <g transform={kropp_tr}>
                {bild("body", String::new(), 1.)}
                {tillagg(Plats::EfterKropp)}
                <g transform={drag_tr}>
                    {kinder}
                    {ogon}
                    <path d={mun_d.clone()} fill={munfarg} />
                    {tandmun}
                    <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
                        <path d={crate::rigg::sned(&le_d, f.sned)} opacity={le_op} />
                    </g>
                    {kanslor}
                </g>
            </g>
            {borsten}
            {ben(0, true)}{ben(1, true)}
            {arm(0, "arm-l-fram", &arm_tr[0], arm_op[0][1])}{arm(1, "arm-r-fram", &arm_tr[1], arm_op[1][1])}
            {arm(0, "arm-l-klapp", &arm_tr[0], arm_op[0][2])}{arm(1, "arm-r-klapp", &arm_tr[1], arm_op[1][2])}
            {gnistor}
        </g>);
    if pa { return v2::ram("disa", vb, s, t, innehall); }

    // vita kanten (verktyg/kant.js, grundkanten KANT px i bild) och line boil (2,5 px i bild, ny brusbild 6 gånger/s), som figurKort.textur
    let ru = KANT / s;
    let seed = (t * 6.).floor() as i64 % 50 + 1;
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {} {}", VB.0, VB.1, VB.2, VB.3)} width={VB.2} height={VB.3}>
        <defs>
            <filter id="disa-boil" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800">
                <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                <feDisplacementMap in="SourceGraphic" scale={f1(2.5 / s)} />
            </filter>
            <filter id="disa-kant" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius={f1(ru)} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s)} numOctaves="2" seed="8" result="b" />
                <feDisplacementMap in="d" in2="b" scale={f1(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s)} numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                <feComposite in="kk" in2="dd" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
        </defs>
        <g filter="url(#disa-boil)"><g filter="url(#disa-kant)">{innehall}</g></g>
    </svg>)
}
