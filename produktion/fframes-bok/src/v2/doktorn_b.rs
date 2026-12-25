//! Doktorn B (ljusblå rock, mörkbrun page) ritad som SVG, rad för rad efter figur(), armRita() och rita() i
//! assets/karaktarer/doktorn-b/premium/uttryck.html, med huvud() (skak, nick, boj) och tungan ur kansloRita() i
//! verktyg/rigg-motor.js. Armarna är ritade i kod (över- och underarm i rockens krita, rund hand), huvudet är en egen bild i
//! ansiktsgruppen, och figuren har sin egen vita kant (#dkant) under ramens. Rockens mönster (#rock) behöver
//! doktorn-b-rock-tile.png i media. Tårarna kommer ur delar.rs. Utelämnat: skuggan och sakerna i motorn (figuren har ingen tandmun eller kläder).
use super::delar;
use super::{Vb, bild, del, f1, par, ram};
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use fframes::{FFramesContext, Svgr};
use std::f64::consts::PI;

/// skapaBlinka(31) i uttryck.html
pub const BLINK: u32 = 31;
const FOTTER: f64 = 970.;
// RIGG (benen; armarna har sina leder i ARM.S)
const RIGG_BEN: [(f64, f64); 2] = [(433., 798.), (591., 797.)];
const HALS: (f64, f64) = (512., 346.);
const ANSIKTE: &str = "translate(512 241) scale(0.66) translate(-512 -399)";
const OGON: [[f64; 2]; 2] = [[436., 399.], [588., 399.]];
const KINDER: [[f64; 2]; 2] = [[410., 446.], [618., 446.]];
const MY: f64 = 16.;
const MUNX: f64 = 1.15;
const NOSY: f64 = 6.;
// LE { y, djup, bred }
const LE: (f64, f64, f64) = (474., 12., 1.09);
const KAWAII_OGON: [[f64; 2]; 2] = [[428., 416.], [596., 416.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[402., 456.], [626., 456.]];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#6b3a2a";
const MUNFARG: &str = "#7a2e2a";
const KIND: &str = "#f3a2a0";
const NASA: &str = "#e39a88";
// ARM
const ARM_S: [(f64, f64); 2] = [(390., 471.), (635., 473.)];
const ARM_L1: f64 = 94.;
const ARM_L2: f64 = 80.;
const ARM_W: f64 = 66.;
const ARM_HAND: f64 = 35.;
const ARM_RING: f64 = 5.;
const ARM_FRAM: [f64; 2] = [14., -64.];
const ARM_KANT: &str = "#cfc8bc";
const ARM_HUD: &str = "#f7ba99";
const ARM_HUDKANT: &str = "#e3a07f";
// KLAPPNY.gnista
const GNISTA: [f64; 2] = [38., 16.];
// KANSLOR0 i rigg-motor.js: tungans bredd och längd
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";

fn sm(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }

/// armRita(s, sx, sy, v1, v2, fram): handens mitt och armens lager
fn arm_rita<'a>(s: f64, sx: f64, sy: f64, v1: f64, v2: f64, fram: bool) -> ([f64; 2], Svgr<'a>) {
    let (r1, r2) = (v1.to_radians(), v2.to_radians());
    let (ex, ey) = (sx + s * ARM_L1 * r1.sin(), sy + ARM_L1 * r1.cos());
    let (hx, hy) = (ex + s * ARM_L2 * r2.sin(), ey + ARM_L2 * r2.cos());
    let (cx, cy) = (hx + s * 20. * r2.sin(), hy + 20. * r2.cos());
    let d = format!("M{} {} L{} {} L{} {}", f1(sx), f1(sy), f1(ex), f1(ey), f1(hx), f1(hy));
    let ring: Svgr<'a> = if fram {
        let k = 55. / ARM_L1;
        let rd = format!("M{} {} L{} {} L{} {}", f1(sx + (ex - sx) * k), f1(sy + (ey - sy) * k), f1(ex), f1(ey), f1(hx), f1(hy));
        fframes::svgr!(<g><path d={rd} stroke="#fff" stroke-width={ARM_W + 2. * ARM_RING + 6.} /><circle cx={f1(cx)} cy={f1(cy)} r={ARM_HAND + ARM_RING} fill="#fff" /></g>)
    } else { Svgr::empty() };
    let (mx, my) = (26. * r2.cos(), s * 26. * r2.sin());
    let slut = format!("M{} {} L{} {}", f1(hx - mx), f1(hy + my), f1(hx + mx), f1(hy - my));
    let svg = fframes::svgr!(<g stroke-linecap="round" stroke-linejoin="round" fill="none">
        {ring}
        <circle cx={f1(cx)} cy={f1(cy)} r={ARM_HAND} fill={ARM_HUD} stroke={ARM_HUDKANT} stroke-width="3" />
        <path d={d.clone()} stroke={ARM_KANT} stroke-width={ARM_W + 6.} />
        <path d={d} stroke="url(#doktorn_b-rock)" stroke-width={ARM_W} />
        <path d={slut} stroke={ARM_KANT} stroke-width="4" />
    </g>);
    ([cx, cy], svg)
}

/// munPunkt(fig): [x, y, halv bredd] ur den öppna munnens bbox, annars leendets
fn mun_punkt(f: &Ansikte) -> [f64; 3] {
    let [rx0, ry, d, my0] = f.mun;
    let (cx, my, h) = (511. + f.le_x, my0 + MY, ry * 4. / 3.);
    let topp = h * (1. - d);
    let w = 2. * rx0 * MUNX;
    if w > 1. {
        let (y0, y1) = ((my - 0.75 * topp).min(my + 0.75 * h).min(my), (my + 0.75 * h).max(my - 0.75 * topp).max(my));
        return [cx, y0 + (y1 - y0) * 0.62, (w / 2.).max(10.)];
    }
    let (w, ey) = (68. * f.le_bred * LE.2, LE.0 - 10. * f.le);
    let halv = 0.5 * (LE.0 + LE.1 * f.le - ey);
    if w > 1. { [cx, ey.min(ey + halv) + halv.abs() * 0.5, (w / 2.).max(10.)] } else { [512., 462., 20.] }
}

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let a = r.abs();
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let img = |namn: &str, tr: String| bild(ctx, &format!("doktorn-b-{namn}-nk.png"), tr, 1.);

    // huvud(): skak och nick lägger förskjutningen framför ansiktsgruppen, boj skjuvar hela figuren från fötterna
    let (sk, ni) = (p.skak[0], p.nick[0]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // armarna
    let armbage = par(&p.ovrigt, "armbage");
    let mut hander = [[0.; 2]; 2];
    let (mut bak, mut fram): (Vec<Svgr<'a>>, Vec<Svgr<'a>>) = (vec![], vec![]);
    for i in 0..2 {
        let sg = if i == 0 { -1. } else { 1. };
        let aa = f.armar[i] + p.armar[i];
        let k = kl(0., 1., p.fram[i]);
        let b1 = 18. + 0.9 * aa;
        let b2 = (b1 + 6. + 84. * sm((aa - 20.) / 40.)).min(178.);
        let (mut v1, mut v2) = (mix(b1, ARM_FRAM[0], k), mix(b2, ARM_FRAM[1], k) + armbage[i]);
        if p.gang > 0. {
            let (g, sv) = (p.gang.min(1.), (if i == 1 { -1. } else { 1. }) * 16. * p.sving);
            v1 = mix(v1, 20. + sv, g);
            v2 = mix(v2, 30. + sv, g);
        }
        let (x0, y0) = ARM_S[i];
        let (x, y) = (x0 + (sx - 1.) * (x0 - 512.), y0 + lyft(y0) + p.arm_y);
        let (hand, svg) = arm_rita(sg, x, y, v1, v2, k > 0.5);
        hander[i] = hand;
        if k > 0.5 { fram.push(svg) } else { bak.push(svg) }
    }

    // klappgnistan
    let g = p.gnista;
    let (gx, gy) = ((hander[0][0] + hander[1][0]) / 2., (hander[0][1] + hander[1][1]) / 2. - 10.);
    let gnist: Vec<Svgr<'a>> = if g > 0. && g < 1. {
        [-172f64, -142., -38., -8.].iter().flat_map(|v| {
            let v = v.to_radians();
            let r0 = GNISTA[0] + 16. * g;
            let r1 = r0 + GNISTA[1] * (0.5 + 0.5 * (PI * (2. * g).min(1.)).sin());
            let d = format!("M{} {} L{} {}", f1(gx + r0 * v.cos()), f1(gy + r0 * v.sin()), f1(gx + r1 * v.cos()), f1(gy + r1 * v.sin()));
            let op = (3. * (PI * g).sin()).min(1.);
            [fframes::svgr!(<path d={d.clone()} fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" opacity={op} />),
             fframes::svgr!(<path d={d} fill="none" stroke="#7a4a32" stroke-width="7" stroke-linecap="round" opacity={op} />)]
        }).collect()
    } else { vec![] };

    // benen: bakom kroppen, eller framför (benFram)
    let ben = |i: usize, framfor: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != framfor { return Svgr::empty(); }
        let grader = if i == 0 { p.ben[0] } else { -p.ben[1] };
        img(if i == 1 { "leg-r" } else { "leg-l" }, del(sx, RIGG_BEN[i], grader, 0., sank + p.ben_y[i], [1., 1. + p.ben_s[i]]))
    };

    // huvudet vrids kring halsen, ansiktet glider lite till inuti håret
    let (fx, fy) = (24. * r, 4. * a - 10. * u);
    let ansikt_tr = format!("translate({} {}) {ANSIKTE}", f1(12. * r), f1(-3. * u));
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} {} {}) translate({} {}) scale({} 1) translate({} {})",
        f1(fx), f1(fy), f1(5. * r), HALS.0, HALS.1, HALS.0, HALS.1, f1(1. - 0.08 * a), -HALS.0, -HALS.1);

    // ögonen
    let kw = kl(0., 1., f.kawaii);
    let os = mix2([1., 1.], KAWAII_SKALA, kw);
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = mix2(OGON[i], KAWAII_OGON[i], kw);
        let dy = f.ogon_y - 4. * u;
        let stang = f.glad[i].max(f.sov);
        let byt = stang >= 0.5;
        let kram = 1. - 0.5 * (stang / 0.5).min(1.);
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os[0]), f1(f.ogon_s[1] * os[1] * kram));
        let ly = -26. + f.lock[i] * 40.;
        let w = 18. * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let o = if i == 1 { 1. } else { -1. };
        let fy0 = ly.max(-19.);
        let fx0 = o * 19. * (1. - (fy0 / 26.).powi(2)).max(0.).sqrt();
        let frans = format!("M{} {} Q{} {} {} {}", f1(fx0), f1(fy0), f1(fx0 + o * 6.), f1(fy0 - 1.), f1(fx0 + o * 9.), f1(fy0 - 8.));
        let sov_d = format!("M-19 -2 Q0 14 19 -2 M{} 2 Q{} 5 {} 3", o * 17., o * 21., o * 25.);
        let sov_tr = format!("translate({} {}) scale({} {})", f1(x), f1(y + dy), f1(1. + 0.3 * kw), f1(1. + 0.15 * kw));
        let sov_op = if byt && f.sov >= f.glad[i] { 1. } else { 0. };
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), f1(1. + 0.25 * kw));
        let glad_op = if byt && f.glad[i] > f.sov { 1. } else { 0. };
        let oy = f.ogon_s[1] * os[1];
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + f.titt[0]), f1(y + dy + 0.5 * f.titt[1] - 52. - 30. * (oy - 1.) + f.bryn_y[i]), f1(o * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("doktorn_b-lock-{i}");
        let url = format!("url(#doktorn_b-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={if byt { 0. } else { 1. }}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="19" ry="26" fill={LINJE} /><circle cx="5" cy="-9" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="-5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
                <path d={frans} fill="none" stroke={LINJE} stroke-width="4.5" stroke-linecap="round" />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={glad_op} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d={sov_d} transform={sov_tr} opacity={sov_op} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="34" ry="20" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen
    let (cx, b, le) = (511. + f.le_x, f.le_bred * LE.2, f.le);
    let ey = LE.0 - 10. * le;
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - 34. * b), f1(ey), f1(cx), f1(LE.0 + LE.1 * le), f1(cx + 34. * b), f1(ey));
    let [rx0, ry, md, my0] = f.mun;
    let (rx, my, h) = (rx0 * MUNX, my0 + MY, ry * 4. / 3.);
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
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);

    // rockens mönster (#rock)
    let rock: Svgr<'a> = match ctx.get_image("doktorn-b-rock-tile.png") {
        Some(im) => fframes::svgr!(<pattern id="doktorn_b-rock" patternUnits="userSpaceOnUse" width="128" height="128"><image href={im.href()} width="128" height="128" /></pattern>),
        None => Svgr::empty(),
    };

    let inne = fframes::svgr!(<g>
        <defs>
            {rock}
            <filter id="doktorn_b-dkant" x="-0.15" y="-0.1" width="1.3" height="1.2" color-interpolation-filters="sRGB">
                <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" />
                <feComponentTransfer in="b" result="d"><feFuncA type="linear" slope="30" intercept="-1.5" /></feComponentTransfer>
                <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.25 1.2" result="kk" />
                <feComposite in="kk" in2="d" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
        </defs>
        <g transform={figuren} filter="url(#doktorn_b-dkant)">
            {ben(0, false)}{ben(1, false)}
            <g>{bak}</g>
            <g transform={kropp_tr}>
                {img("body", String::new())}
                <g transform={drag_tr}>
                    {img("head", String::new())}
                    <g transform={ansikt_tr}>
                        <path transform={format!("translate(0 {NOSY})")} d="M498 420 Q510.5 404 523 420" fill="none" stroke={NASA} stroke-width="6" stroke-linecap="round" />
                        {kinder}
                        {ogon}
                        <g>
                            <path d={mun_d} fill={MUNFARG} />
                            <g fill="none" stroke={MUNLINJE} stroke-width="5.5" stroke-linecap="round"><path d={crate::rigg::sned(&le_d, f.sned)} opacity={f.streck} /></g>
                        </g>
                        {kanslor}
                    </g>
                </g>
            </g>
            {ben(0, true)}{ben(1, true)}
            <g>{fram}</g>
            {gnist}
        </g>
    </g>);
    ram("doktorn_b", vb, s, t, inne)
}
