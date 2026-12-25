//! Jordgubben (Jossan) ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/jordgubben-jossan/premium/uttryck.html,
//! med huvud() (skak, nick, boj) och kansloRita (tungan) ur verktyg/rigg-motor.js. Byggd som cilla.rs. Inga öron, ingen svans och
//! inga armar (armbilderna är tomma i JS). Jackan (posens jacka, jackaOppen, jackaY) är tre bilder: jacka-bak.png och
//! jacka-fram-l/r.png ur rekvisita/jacka-abc/cut. Tårarna kommer ur delar.rs. Utelämnat: skuggan.
use super::delar;
use super::{Vb, bild, del, f1, gnistor, tal};
use crate::rigg::{Ansikte, Pose, kl, mix2};
use fframes::{FFramesContext, Svgr};

pub const BLINK: u32 = 43;
const FOTTER: f64 = 946.;
const RIGG_ARM: [(f64, f64); 2] = [(300., 600.), (724., 600.)];
const RIGG_BEN: [(f64, f64); 2] = [(420., 826.), (604., 826.)];
const OGON: [[f64; 2]; 2] = [[450., 365.], [574., 365.]];
const KINDER: [[f64; 2]; 2] = [[408., 409.], [616., 409.]];
const MY: f64 = -52.;
const MUNX: f64 = 0.85;
// så långt isär jackans framsidor är när den är vidöppen (jackaOppen 1)
const JACKUT: f64 = 110.;
const KAWAII_OGON: [[f64; 2]; 2] = [[444., 371.], [580., 371.]];
const KAWAII_SKALA: [f64; 2] = [1.3, 1.35];
const KAWAII_KINDER: [[f64; 2]; 2] = [[402., 415.], [622., 415.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 35.;
const GNISTA: [f64; 2] = [50., 22.];
// KANSLOR0 i rigg-motor.js: tungans bredd och längd
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#2a1d1a";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";

/// munPunkt(fig): [x, y, halv bredd] ur den öppna munnens bbox, annars leendets
fn mun_punkt(f: &Ansikte) -> [f64; 3] {
    let [rx, ry, d, my0] = f.mun;
    let (rx, cx, my, h) = (rx * MUNX, 512. + f.le_x, my0 + MY, ry * 4. / 3.);
    let topp = h * (1. - d);
    let (y0, y1) = ((my - 0.75 * topp).min(my), my + 0.75 * h);
    let w = 2. * rx;
    if w > 1. { return [cx, y0 + (y1 - y0) * 0.62, (w / 2.).max(10.)]; }
    // leendets bbox: kurvan går halvvägs till styrpunkten
    let (w, ey) = (48. * f.le_bred, 412. - 10. * f.le);
    if w > 1. { [cx, ey + (402. + 28. * f.le - ey) * 0.25, (w / 2.).max(10.)] } else { [512., 462., 20.] }
}

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let a = r.abs();
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let d = |xy: (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2]| del(sx, xy, grader, dx, dy, skala);
    let img = |namn: &str, tr: String, op: f64| bild(ctx, &format!("jossan-{namn}.png"), tr, op);

    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // jackan (rekvisita/jacka-abc): fodret bakom och framsidorna framför, syns helt eller inte alls; framsidorna glider isär
    let (jacka, oppen, jy) = (tal(&p.ovrigt, "jacka") > 0.5, tal(&p.ovrigt, "jackaOppen"), tal(&p.ovrigt, "jackaY"));
    let jackan = |fil: &str, sg: f64| bild(ctx, fil, format!("translate({} {})", f1(sg * JACKUT * oppen), f1(jy)), if jacka { 1. } else { 0. });

    // benen: bakom kroppen, eller framför (benFram)
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        let grader = if i == 0 { p.ben[0] } else { -p.ben[1] };
        img(if i == 1 { "leg-r" } else { "leg-l" }, d(RIGG_BEN[i], grader, 0., sank + p.ben_y[i], [1., 1. + p.ben_s[i]]), 1.)
    };

    // hela ansiktet (med mulen och näsborrarna) glider med riktningen och blicken
    let (fx, fy) = (30. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 385) translate(512 385) scale({} 1) translate(-512 -385)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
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
        let ly = -25. + f.lock[i] * 38.;
        let w = 16. * (1. - (ly / 24.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let sov_tr = format!("translate({} {}) scale({} {})", f1(x), f1(y + dy), f1(1. + 0.3 * kw), f1(1. + 0.15 * kw));
        let sov_op = if byt && f.sov >= f.glad[i] { 1. } else { 0. };
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), f1(1. + 0.25 * kw));
        let glad_op = if byt && f.glad[i] > f.sov { 1. } else { 0. };
        // brynen följer ögat: hela blicken i sidled, halva i höjdled, och lyfts när ögat är större
        let sg = if i == 1 { 1. } else { -1. };
        let oy = f.ogon_s[1] * os[1];
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + f.titt[0]), f1(y + dy + 0.5 * f.titt[1] - 44. - 30. * (oy - 1.) + f.bryn_y[i]), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("jossan-lock-{i}");
        let url = format!("url(#jossan-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={if byt { 0. } else { 1. }}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="17" ry="25" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={glad_op} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={sov_op} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="29" ry="24" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: ett litet leende mellan ögonen och kinderna och den öppna munnen
    let (cx, b, le) = (512. + f.le_x, f.le_bred, f.le);
    let ey = 412. - 10. * le;
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - 24. * b), f1(ey), f1(cx), f1(402. + 28. * le), f1(cx + 24. * b), f1(ey));
    let [rx, ry, md, my0] = f.mun;
    let (rx, my, h) = (rx * MUNX, my0 + MY, ry * 4. / 3.);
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

    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);
    // jossans gnista startar 50 + 16 g ut (gnistor räknar 22 g)
    let gnist = gnistor(p.gnista, gx, gy, [GNISTA[0] - 6. * p.gnista, GNISTA[1]]);

    let inne = fframes::svgr!(<g transform={figuren}>
        <g transform={kropp_tr.clone()}>{jackan("jacka-bak.png", 0.)}</g>
        {ben(0, false)}{ben(1, false)}
        <g transform={kropp_tr.clone()}>
            {img("body", String::new(), 1.)}
            <g transform={drag_tr}>
                {kinder}
                {ogon}
                <g>
                    <path d={mun_d} fill={MUNFARG} />
                    <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round"><path d={crate::rigg::sned(&le_d, f.sned)} opacity={f.streck} /></g>
                </g>
                {kanslor}
            </g>
        </g>
        {ben(0, true)}{ben(1, true)}
        <g transform={kropp_tr.clone()}>{jackan("jacka-fram-l.png", -1.)}{jackan("jacka-fram-r.png", 1.)}</g>
        {gnist}
    </g>);
    super::ram("jossan", vb, s, t, inne)
}
