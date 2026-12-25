//! Elefanten (Elsa) ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/elefanten-elsa/premium/uttryck.html,
//! med huvud() (skak, nick, boj) och kansloRita (tungan) ur verktyg/rigg-motor.js. Byggd som disa.rs och kanel.rs: hela figuren byggs
//! varje bildruta ur [ansikte, pose]. Elsa har öron (långa rötter, ORA 0,4 av ansiktets öronvinkel), snabeln sitter i elsa-nos.png
//! (följer ansiktet), munnen är ett litet snett leende bredvid snabeln. Armarna göms bakom kroppen mellan vila och uppe (GOM) och glider
//! ut när de är uppe (UT), som Disas. Det som aldrig syns i bokavsnitten är utelämnat: skuggan (figurKort döljer den), tårarna
//! (kansloRita ritar bara tungan här), tandborsten och sakerna och kläderna i motorn, sovbilden (filmläget i uttryck.html).
//! `rita_med` ritar däremot tårarna ur v2/delar.rs (tungan och gången fanns redan).
//! Gången (p.gang, bara Elsas egen gång i uttryck.html) är med; 097 använder bara benen, lyftet och riktningen ur Rigg::steg.
//! Avsnittets egna saker på figuren läggs in genom `tillagg`, som i disa.rs; glassen i tassen ligger på `Plats::FramFore(1)`
//! (före högra armens framkopia, i armens koordinater) och tassens plats ges av `arm_fram_punkt`.
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use crate::v2::{self, delar};
use fframes::{FFramesContext, Svgr};

/// #kort:s viewBox i 097:s index.html (VB.h = 1500 på grund av öronen; uppslag.js har annars 1200)
pub const VB: (f64, f64, f64, f64) = (-150., -200., 1324., 1500.);
pub const FOTTER: f64 = 930.;
/// figurKort i 097: topp 125
pub const TOPP: f64 = 125.;
/// vita grundkanten i px i bild (figurKort standard kant 3)
pub const KANT: f64 = 3.;
const RIGG_ARM: [(f64, f64); 2] = [(248., 575.), (772., 575.)];
const RIGG_ORA: [(f64, f64); 2] = [(323., 375.), (697., 376.)];
const RIGG_BEN: [(f64, f64); 2] = [(420., 800.), (615., 800.)];
const RIGG_SVANS: (f64, f64) = (735., 741.);
// GOM { fran, till, ramp, in }, UT { fran, till, ut, upp }
const GOM: (f64, f64, f64, f64) = (26., 80., 12., 110.);
const UT: (f64, f64, f64, f64) = (68., 90., 36., 20.);
const OGON: [[f64; 2]; 2] = [[420., 402.], [601., 401.]];
const KINDER: [[f64; 2]; 2] = [[380., 454.], [639., 451.]];
const MY: f64 = 31.;
/// munnen: leendets mitt, lutning och den öppna munnens mitt
const MUN_X: f64 = 582.;
const MUN_Y: f64 = 498.;
const MUN_V: f64 = -30.;
const MUN_OPPEN_X: f64 = 584.;
/// öronen rör sig 40 % av ansiktets och posens öronvinkel
const ORA: f64 = 0.4;
const KAWAII_OGON: [[f64; 2]; 2] = [[405., 419.], [615., 418.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[372., 464.], [647., 461.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 33.;
const GNISTA: [f64; 2] = [50., 22.];
// KANSLOR: tungans bredd och längd (rigg-motor.js standard 22 och 42; Elsa 15 och 30)
const TUNGA_B: f64 = 15.;
const TUNGA_L: f64 = 30.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#4f342e";
const MUNFARG: &str = "#7a2e2a";
const KIND: &str = "#f4a7ad";

/// Platserna där avsnittet kan lägga sina egna saker: efter kroppen (före ansiktet), i örats, benets och armens grupp (efter bilden)
/// och FramFore(i): i armens koordinater strax FÖRE armens framkopia (elsa-arm-*-fram.png), så att tassen ligger över saken (glassen i 097).
/// i: 0 vänster, 1 höger. Arm: alla armkopiorna får samma sak. FramFore anropas också när framkopian inte syns (saken styr sig själv).
#[derive(Clone, Copy)]
pub enum Plats { EfterKropp, Ora(usize), Ben(usize), Arm(usize), FramFore(usize) }

/// Avsnittets saker på figuren: `lagg` ger det som läggs på en plats, `byt_ben[i]` döljer benets bild
pub struct Tillagg<'t, 'a> { pub lagg: &'t dyn Fn(Plats) -> Svgr<'a>, pub byt_ben: [bool; 2] }

fn f1(x: f64) -> String { format!("{:.3}", x) }
fn sm(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }

/// SVG-matris [a b c d e f]
pub type Mat = [f64; 6];
fn mm(m: Mat, n: Mat) -> Mat {
    [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
     m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]
}
fn tr_m(x: f64, y: f64) -> Mat { [1., 0., 0., 1., x, y] }
fn rot_m(g: f64, x: f64, y: f64) -> Mat { let (s, c) = g.to_radians().sin_cos(); mm(mm(tr_m(x, y), [c, s, -s, c, 0., 0.]), tr_m(-x, -y)) }

/// Det som rita() räknar ur posen och som både ritningen och tassens matris behöver
struct Kr { r: f64, a: f64, sida: f64, sx: f64, sy: f64, sank: f64, u: f64, aa: f64 }
fn kr(f: &Ansikte, p: &Pose) -> Kr {
    let r = p.rikt.clamp(-1., 1.);
    let a = r.abs();
    Kr { r, a, sida: if r > 0. { 1. } else if r < 0. { -1. } else { 0. }, sx: 1. + p.bred, sy: f.strack + p.strack, sank: p.sank, u: p.upp, aa: a * p.bada }
}
impl Kr {
    fn lyft(&self, y: f64) -> f64 { -(self.sy - 1.) * (FOTTER - y) + self.sank }
    fn nara(&self, i: usize) -> bool { (i == 0) == (self.sida < 0.) }
    /// del(n, grader, dx, dy, skala) i rita(): SVG-transformen
    fn del(&self, (x, y): (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2]) -> String { format!(
        "translate({} {}) rotate({} {x} {y}) translate({x} {y}) scale({} {}) translate({} {})",
        f1((self.sx - 1.) * (x - 512.) + dx), f1(dy), f1(grader), f1(skala[0]), f1(skala[1]), -x, -y) }
    fn del_m(&self, (x, y): (f64, f64), grader: f64, dx: f64, dy: f64) -> Mat {
        mm(mm(tr_m((self.sx - 1.) * (x - 512.) + dx, dy), rot_m(grader, x, y)), mm(tr_m(x, y), tr_m(-x, -y)))
    }
}

/// En arms transformer: (grader, dx, dy) för armens bilder, den andra kopian (riktningsposen) och hur synliga de är
struct ArmDel { v: (f64, f64, f64), v2: (f64, f64, f64), op: [f64; 3], op2: f64 }
fn arm_del(k: &Kr, f: &Ansikte, p: &Pose, i: usize) -> ArmDel {
    let sg = if i == 1 { -1. } else { 1. };
    let aa_ = f.armar[i] + p.armar[i];
    let vinkel = sg * aa_;
    let bak = 1. - p.fram[i];
    let gom = bak * sm((aa_ - GOM.0) / GOM.2) * sm((GOM.1 - aa_) / GOM.2);
    let ut = bak * sm((aa_ - UT.0) / (UT.1 - UT.0));
    let y0 = k.lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y - UT.3 * ut;
    let klapp = if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
    let dx = sg * klapp + sg * GOM.3 * gom - sg * UT.2 * ut;
    if p.gang > 0. {   // gången: bakre armen framför kroppen ut över kanten, den främre tittar fram, de pendlar i otakt
        let sd = if k.sida == 0. { 1. } else { k.sida };
        let (bak, g) = ((i == 0) == (sd > 0.), p.gang);
        let (tv, tdx, tdy) = if bak { (sd * (-18. + 14. * p.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 60., 10.) };
        let v = (mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g);
        let j = if bak && g > 0.5 { 1 } else { 0 };
        return ArmDel { v, v2: v, op: [(j == 0) as u8 as f64, (j == 1) as u8 as f64, 0.], op2: 0. };
    }
    const IN: f64 = 200.;
    let v2 = k.aa * (1. - ut);
    let (v, vv2) = if k.nara(i) {
        ((vinkel, dx, y0 - 45. * v2), (vinkel - sg * 16. * k.aa, dx + sg * (10. * v2 + IN * (1. - v2)), y0 + 40. * v2))
    } else {
        ((vinkel, dx + sg * IN * k.aa, y0), (0., 0., 0.))
    };
    let syns = if k.nara(i) || k.aa < 0.98 { 1. } else { 0. };
    let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
    let mut op = [0.; 3];
    for j in 0..3 { op[j] = if vis == j { syns } else { 0. }; }
    ArmDel { v, v2: vv2, op, op2: if k.nara(i) && k.aa > 0. { 1. } else { 0. } }
}

/// .figuren-gruppens matris (huvud() lägger boj efter rita()s transform)
fn figuren_m(f: &Ansikte, p: &Pose, k: &Kr) -> Mat {
    let mut m = mm(tr_m(p.x, p.lyft), rot_m(f.luta + p.luta + 2. * k.r, 512., FOTTER));
    if p.boj != 0. { m = mm(m, mm(mm(tr_m(512., FOTTER), [1., 0., (-p.boj).to_radians().tan(), 1., 0., 0.]), tr_m(-512., -FOTTER))); }
    m
}

/// Armens framkopias matris (.figuren × armens transform, som `mat(.figuren) × mat(arm-r-fram)` i 097:s boken.js) i #kort:s
/// koordinater (viewBox). i: 0 vänster, 1 höger.
pub fn arm_fram_matris(f: &Ansikte, p: &Pose, i: usize) -> Mat {
    let k = kr(f, p);
    let a = arm_del(&k, f, p, i);
    mm(figuren_m(f, p, &k), k.del_m(RIGG_ARM[i], a.v.0, a.v.1, a.v.2))
}
/// En punkt i armbilden (riggens px, t.ex. tassens mitt (831, 646) i högra armen) i #kort:s koordinater
pub fn arm_fram_punkt(f: &Ansikte, p: &Pose, i: usize, (x, y): (f64, f64)) -> (f64, f64) {
    let m = arm_fram_matris(f, p, i);
    (m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5])
}

/// munPunkt(fig) i rigg-motor.js: [x, y, halv bredd] där tungan sitter. Den öppna munnens bbox (getBBox, tight), annars leendets
/// bbox i dess egna koordinater (som i JS, även om det inte ligger i ansiktets koordinater).
fn mun_punkt(f: &Ansikte) -> [f64; 3] {
    let (rx0, ry0, d, my0) = (f.mun[0], f.mun[1], f.mun[2], f.mun[3]);
    let (rx, ry) = (0.75 * rx0, 0.75 * ry0);
    let (cx, my, h) = (MUN_OPPEN_X + f.le_x, my0 + MY, ry * 4. / 3.);
    let topp = h * (1. - d);
    let (y0, y1) = ((my - 0.75 * topp).min(my), my + 0.75 * h);
    let (w, hh) = (2. * rx, y1 - y0);
    if w > 1. { return [cx, y0 + hh * 0.62, (w / 2.).max(10.)]; }
    let (b, le) = (f.le_bred, f.le);
    let ey = -9. * le;
    let (w, y0, hh) = (46. * b, ey.min(0.), 9. * le.abs());
    if w > 1. { [0., y0 + hh * 0.5, (w / 2.).max(10.)] } else { [512., 462., 20.] }
}

/// Figurens SVG i #kort:s viewBox. s: px i bild per riggpixel (vita kanten KANT px och boilen 2,5 px i bild räknas mot den, som
/// figurKort.textur), t: sekunder (brusbilden byts 6 gånger/s).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>) -> Svgr<'a> {
    inre(ctx, f, p, s, t, tl, VB, false)
}

/// Figuren med tårarna, utan avsnittets egna tillägg (hon tar ingen sak: `till` används inte)
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: v2::Vb, _till: &v2::Tillagg<'_>) -> Svgr<'a> {
    let lagg = |_: Plats| -> Svgr<'a> { Svgr::empty() };
    inre(ctx, f, p, s, t, &Tillagg { lagg: &lagg, byt_ben: [false; 2] }, vb, true)
}

/// pa: tårarna (rita_med, med v2:s vita kant och filterruta); av ritar som förut
#[allow(clippy::too_many_arguments)]
fn inre<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>, vb: v2::Vb, pa: bool) -> Svgr<'a> {
    let tillagg = tl.lagg;
    let bild = |namn: &str, transform: String, opacity: f64| -> Svgr<'a> {
        match ctx.get_image(&format!("elsa-{namn}.png")) {
            Some(im) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={transform} opacity={opacity} />),
            None => Svgr::empty(),
        }
    };
    let k = kr(f, p);
    let (r, a, sida, u, sx, sy, sank) = (k.r, k.a, k.sida, k.u, k.sx, k.sy, k.sank);
    let del = |xy: (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2]| k.del(xy, grader, dx, dy, skala);
    // huvud(): skak och nick lägger förskjutningen framför ansiktet, skl och nil framför öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // öronen: vrids kring leden i huvudet, följer ansiktet 18 px åt sidan och lutar lite åt riktningen
    let ora = |i: usize| -> Svgr<'a> {
        let rot = (if i == 1 { 1. } else { -1. }) * ORA * (f.oron[i] + p.oron[i]) + sida * a * (if k.nara(i) { 6. } else { 4. });
        let tr = format!("{huvud_ora}{}", del(RIGG_ORA[i], rot, 18. * r, k.lyft(RIGG_ORA[i].1) + 4. * a - 6. * u, [1., 1.]));
        let im = bild(if i == 1 { "ear-r" } else { "ear-l" }, String::new(), 1.);
        fframes::svgr!(<g transform={tr}>{im}{tillagg(Plats::Ora(i))}</g>)
    };

    // armarna: 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp)
    let ad = [arm_del(&k, f, p, 0), arm_del(&k, f, p, 1)];
    let tr3 = |v: (f64, f64, f64), i: usize| del(RIGG_ARM[i], v.0, v.1, v.2, [1., 1.]);
    let arm = |i: usize, fil: &str, tr: String, op: f64, fore: bool| -> Svgr<'a> {
        if op == 0. && !fore { return Svgr::empty(); }
        let im = if op == 0. { Svgr::empty() } else { bild(fil, String::new(), 1.) };
        if fore { fframes::svgr!(<g transform={tr}>{tillagg(Plats::FramFore(i))}{im}{tillagg(Plats::Arm(i))}</g>) }
        else { fframes::svgr!(<g transform={tr}>{im}{tillagg(Plats::Arm(i))}</g>) }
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

    // hela ansiktet (med snabeln) glider med riktningen och blicken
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
        let id = format!("elsa-lock-{i}");
        let url = format!("url(#elsa-lock-{i})");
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
        fframes::svgr!(<ellipse cx={x} cy={y} rx="26" ry="17" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: leendet (ritat rakt och vridet MUN_V grader kring MUN) med en liten grop, och den öppna munnen bredvid snabeln
    let (b, le) = (f.le_bred, f.le);
    let ey = -9. * le;
    let lemun_tr = format!("translate({} {}) rotate({})", f1(MUN_X + f.le_x), f1(MUN_Y), f1(MUN_V));
    let le_d = format!("M{} {} Q0 {} {} {}", f1(-23. * b), f1(ey), f1(9. * le), f1(23. * b), f1(ey));
    let grop_d = format!("M{} {} q-2 {} -7 {}", f1(23. * b), f1(ey), f1(-9. * le), f1(-14. * le));
    let [rx0, ry0, d, my0] = f.mun;
    let (rx, ry, cx, my) = (0.75 * rx0, 0.75 * ry0, MUN_OPPEN_X + f.le_x, my0 + MY);
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    // tungan (kansloRita): en rundad tunga från munnens plats, pekar tv grader från rakt ner; syns bara när tungan är ute (mums, usch)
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

    let tunga = if pa { delar::kanslor(f, OGON, KINDER, 25., tunga) } else { tunga };

    // klappgnistan: fyra kritstreck ut från händerna i 0,25 s efter varje klapp
    let gn = p.gnista;
    let gnistor: Vec<Svgr<'a>> = if gn > 0. && gn < 1. {
        let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., k.lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);
        [-172f64, -142., -38., -8.].iter().flat_map(|v| {
            let v = v.to_radians();
            let r0 = GNISTA[0] + 22. * gn;
            let r1 = r0 + GNISTA[1] * (0.5 + 0.5 * (std::f64::consts::PI * (2. * gn).min(1.)).sin());
            let dd = format!("M{} {} L{} {}", f1(gx + r0 * v.cos()), f1(gy + r0 * v.sin()), f1(gx + r1 * v.cos()), f1(gy + r1 * v.sin()));
            let op = (3. * (std::f64::consts::PI * gn).sin()).min(1.);
            [fframes::svgr!(<path d={dd.clone()} fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity={op} />),
             fframes::svgr!(<path d={dd} fill="none" stroke="#7a4a32" stroke-width="9" stroke-linecap="round" opacity={op} />)]
        }).collect()
    } else { vec![] };

    let (a0, a1) = (&ad[0], &ad[1]);
    let innehall = fframes::svgr!(<g transform={figuren}>
            {ora(0)}{ora(1)}
            {bild("tail", del(RIGG_SVANS, p.svans, 0., k.lyft(RIGG_SVANS.1), [1., 1.]), 1.)}
            {ben(0, false)}{ben(1, false)}
            {arm(0, "arm-l", tr3(a0.v2, 0), a0.op2, false)}{arm(1, "arm-r", tr3(a1.v2, 1), a1.op2, false)}
            {arm(0, al(0), tr3(a0.v, 0), a0.op[0], false)}{arm(1, al(1), tr3(a1.v, 1), a1.op[0], false)}
            <g transform={kropp_tr}>
                {bild("body-tom", String::new(), 1.)}
                {tillagg(Plats::EfterKropp)}
                <g transform={drag_tr}>
                    {bild("nos", String::new(), 1.)}
                    {kinder}
                    {ogon}
                    <g>
                        <path d={mun_d} fill={MUNFARG} />
                        <g transform={lemun_tr} opacity={f.streck} fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round">
                            <path d={crate::rigg::sned(&le_d, f.sned)} />
                            <path d={grop_d} opacity={le.clamp(0., 1.)} />
                        </g>
                    </g>
                    {tunga}
                </g>
            </g>
            {ben(0, true)}{ben(1, true)}
            {arm(0, "arm-l-fram", tr3(a0.v, 0), a0.op[1], true)}{arm(1, "arm-r-fram", tr3(a1.v, 1), a1.op[1], true)}
            {arm(0, "arm-l-klapp", tr3(a0.v, 0), a0.op[2], false)}{arm(1, "arm-r-klapp", tr3(a1.v, 1), a1.op[2], false)}
            {gnistor}
        </g>);
    if pa { return v2::ram("elsa", vb, s, t, innehall); }

    // vita kanten (verktyg/kant.js, grundkanten KANT px i bild) och line boil (2,5 px i bild, ny brusbild 6 gånger/s), som figurKort.textur
    let ru = KANT / s;
    let seed = (t * 6.).floor() as i64 % 50 + 1;
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {} {}", VB.0, VB.1, VB.2, VB.3)} width={VB.2} height={VB.3}>
        <defs>
            <filter id="elsa-boil" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800">
                <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                <feDisplacementMap in="SourceGraphic" scale={f1(2.5 / s)} />
            </filter>
            <filter id="elsa-kant" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius={f1(ru)} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s)} numOctaves="2" seed="8" result="b" />
                <feDisplacementMap in="d" in2="b" scale={f1(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s)} numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                <feComposite in="kk" in2="dd" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
        </defs>
        <g filter="url(#elsa-boil)"><g filter="url(#elsa-kant)">{innehall}</g></g>
    </svg>)
}
