//! Hunden Hugo ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/hunden-hugo/premium/uttryck.html,
//! med huvud() (skak, nick, boj) ur verktyg/rigg-motor.js. Byggd som kanel.rs och disa.rs: hela figuren byggs varje bildruta ur [ansikte, pose].
//! Hugos egna drag: hängöronen ligger inne i kroppsgruppen efter kroppsbilden (vinklarna skalas med ORONS och klipps vid ±ORONMAX),
//! svansen först i kroppsgruppen, nosfläcken (hugo-nos.png) och nosen följer ansiktet, ingen lös mage, korta armar (-fram när
//! armen ligger framför kroppen) och gången (gang, sving) med bakre armen framför kroppen.
//! Det som aldrig syns i bokavsnitten är utelämnat: skuggan (figurKort döljer den), tandmunnen (tand, tunga, glimt, munkant:
//! uttrycken gapar och flinar), tungan och tårarna (kansloRita), ligga/golv (kroppRita), sakerna (sakRita) och kläderna i motorn.
//! `rita_med` ritar däremot delarna ur v2/delar.rs (tandmunnen, tandborsten, tungan och tårarna, ligga/golv, saker i handen).
//! Avsnittets egna saker läggs in genom `Tillagg`: Plats::SistIKropp är JS:s G.querySelector('.kropp').insertAdjacentHTML('beforeend', …)
//! (091:s bygghjälm), Ben och Arm som i disa.rs.
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use crate::v2::{self, delar::{self, Tand}};
use fframes::{FFramesContext, Svgr};

/// #kort:s viewBox i uppslag.js (VB)
pub const VB: (f64, f64, f64, f64) = (-150., -200., 1324., 1200.);
pub const FOTTER: f64 = 923.;
/// figurKort i 091: topp 140
pub const TOPP: f64 = 140.;
/// vita grundkanten i px i bild (091: figurKort utan kant, alltså 3)
pub const KANT: f64 = 3.;
const RIGG_ARM: [(f64, f64); 2] = [(211., 578.), (809., 574.)];
const RIGG_BEN: [(f64, f64); 2] = [(433., 838.), (605., 833.)];
const RIGG_ORA: [(f64, f64); 2] = [(350., 269.), (665., 269.)];
const RIGG_SVANS: (f64, f64) = (766., 713.);
const OGON: [[f64; 2]; 2] = [[417., 402.], [602., 401.]];
const KINDER: [[f64; 2]; 2] = [[387., 456.], [639., 454.]];
const KAWAII_OGON: [[f64; 2]; 2] = [[402., 419.], [617., 418.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[379., 466.], [647., 464.]];
const MUNY: f64 = 0.;
const MUNS: f64 = 1.;
const ORONS: f64 = 0.4;
const ORONMAX: f64 = 12.;
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 23.;
const GNISTA: [f64; 2] = [44., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";

// RORELSE.lagga.kropp, HAND och MUNFARG som tal (rita_med)
const KROPP: [f64; 4] = [510., 520., 288., 314.];
// BORSTARM (116): kort arm som kattens
const BORSTE: delar::Borste = delar::Borste { axel: 135., l: 88., lut: -20., langd: 1., bubb_dx: 0. };
const HAND: delar::Hand = delar::Hand { l: [165., 622.], r: [853., 618.], mun: [512., 458.], kant: 10. };
const MUNRGB: [f64; 3] = [122., 42., 28.];

/// Platserna där avsnittet kan lägga sina egna saker: sist i kroppens grupp (efter ansiktet, inom kroppens transform),
/// i benets grupp och i armens grupp. i: 0 vänster, 1 höger. Arm: alla armkopiorna får samma sak.
#[derive(Clone, Copy)]
pub enum Plats { SistIKropp, Ben(usize), Arm(usize) }

/// Avsnittets saker på figuren: `lagg` ger det som läggs på en plats, `byt_ben[i]` döljer benets bild
pub struct Tillagg<'t, 'a> { pub lagg: &'t dyn Fn(Plats) -> Svgr<'a>, pub byt_ben: [bool; 2] }

fn f1(x: f64) -> String { format!("{:.3}", x) }

/// Figurens SVG i #kort:s viewBox. s: px i bild per riggpixel (vita kanten KANT px och boilen 2,5 px i bild räknas mot den, som
/// figurKort.textur), t: sekunder (brusbilden byts 6 gånger/s).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>) -> Svgr<'a> {
    inre(ctx, f, p, s, t, tl, VB, None)
}

/// Figuren med de delade delarna, utan avsnittets egna tillägg
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: v2::Vb, till: &v2::Tillagg<'_>) -> Svgr<'a> {
    let lagg = |_: Plats| -> Svgr<'a> { Svgr::empty() };
    inre(ctx, f, p, s, t, &Tillagg { lagg: &lagg, byt_ben: [false; 2] }, vb, Some(till))
}

/// med: Some slår på delarna i v2/delar.rs (rita_med, med v2:s vita kant och filterruta); None ritar som förut
#[allow(clippy::too_many_arguments)]
fn inre<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>, vb: v2::Vb, med: Option<&v2::Tillagg<'_>>) -> Svgr<'a> {
    let pa = med.is_some();
    let tillagg = tl.lagg;
    let bild = |namn: &str, transform: String| -> Svgr<'a> {
        match ctx.get_image(&format!("hugo-{namn}.png")) {
            Some(im) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={transform} />),
            None => Svgr::empty(),
        }
    };
    let r = p.rikt.clamp(-1., 1.);
    let (a, sida) = (r.abs(), if r > 0. { 1. } else if r < 0. { -1. } else { 0. });
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    // del(n, grader, dx, dy, skala, inne) i rita(): öron och svans ligger inne i kroppsgruppen och följer den av sig själva
    let del = |(x, y): (f64, f64), grader: f64, dx: f64, dy: f64, skala: [f64; 2], inne: bool| format!(
        "translate({} {}) rotate({} {x} {y}) translate({x} {y}) scale({} {}) translate({} {})",
        f1(if inne { dx } else { (sx - 1.) * (x - 512.) + dx }), f1(dy), f1(grader), f1(skala[0]), f1(skala[1]), -x, -y);
    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let golv = if pa { delar::kropp(f, p, KROPP, FOTTER) } else { String::new() };
    let figuren = format!("{golv}translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // hängöronen: vrids bara kring basen, små utslag (ORONS), högst ±ORONMAX, och lutar lite med riktningen
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let ora = |i: usize| -> Svgr<'a> {
        let rot = ((if i == 1 { 1. } else { -1. }) * ORONS * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 5. } else { 2. })).clamp(-ORONMAX, ORONMAX);
        let tr = format!("{huvud_ora}{}", del(RIGG_ORA[i], rot, 0., a * (if nara(i) { -6. } else { 1. }), [1., 1.], true));
        bild(if i == 1 { "ear-r" } else { "ear-l" }, tr)
    };

    // armarna: uttryckets och posens vinkel läggs ihop. 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp).
    // I gången ligger bakre armen framför kroppen och den främre tittar fram, de pendlar i otakt (sving).
    let aa = a * p.bada;   // armSida: riktning() används inte i böckerna
    // borsten leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let bm = delar::borst_mal(p, 512. + f.le_x * MUNS, [f.mun[0] * MUNS, f.mun[1] * MUNS, f.mun[2], f.mun[3] + MUNY]);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let vinkel = sg * (f.armar[i] + p.armar[i]);
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y;
        let dx = sg * (if p.klapp != 0. { p.klapp } else { 40. * p.fram[i] });
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if pa && i == 0 { delar::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
        if p.gang > 0. {
            let sd = if sida != 0. { sida } else { 1. };
            let bak = (i == 0) == (sd > 0.);
            let g = p.gang;
            let (tv, tdx, tdy) = if bak { (sd * (-18. + 14. * p.sving), sd * 32., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 36., 10.) };
            arm_tr[i] = del(RIGG_ARM[i], mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g, [1., 1.], false);
            let vis = if bak && g > 0.5 { 1 } else { 0 };
            for j in 0..3 { arm_op[i][j] = if vis == j { 1. } else { 0. }; }
            continue;
        }
        const IN: f64 = 200.;   // så långt in bakom kroppen en arm göms
        if nara(i) {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx, y0 - 45. * aa, [1., 1.], false);
            arm2_tr[i] = del(RIGG_ARM[i], vinkel - sg * 16. * aa, dx + sg * (10. * aa + IN * (1. - aa)), y0 + 40. * aa, [1., 1.], false);
        } else {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx + sg * IN * aa, y0, [1., 1.], false);
        }
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        for j in 0..3 { arm_op[i][j] = if vis == j { syns } else { 0. }; }
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    let al = |i: usize| if i == 1 { "arm-r" } else { "arm-l" };

    // benen: bakom kroppen, eller framför (benFram)
    let ben_tr = |i: usize| if i == 0 { del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]], false) }
        else { del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]], false) };
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        let im = if tl.byt_ben[i] { Svgr::empty() } else { bild(if i == 1 { "leg-r" } else { "leg-l" }, String::new()) };
        fframes::svgr!(<g transform={ben_tr(i)}>{im}{tillagg(Plats::Ben(i))}</g>)
    };

    // hela ansiktet (nosfläcken, nosen, kinderna, ögonen, munnen) glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 450) translate(512 450) scale({} 1) translate(-512 -450)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));

    // saken i handen (rita_med): kan flytta armen och byta dess kopia, så den räknas före armarna ritas
    let [hand_bak, hand_fram, hand_over] = match med {
        Some(m) => delar::sak(ctx, "hugo", m.sak, p, &HAND, FOTTER, &figuren, &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op),
        None => [Svgr::empty(), Svgr::empty(), Svgr::empty()],
    };
    let arm = |i: usize, fil: &str, tr: &String, op: f64| -> Svgr<'a> {
        if op == 0. { return Svgr::empty(); }
        let im = bild(fil, String::new());
        fframes::svgr!(<g transform={tr.clone()} opacity={op}>{im}{tillagg(Plats::Arm(i))}</g>)
    };

    // ögonen: kawaii blandar mot de stora ögonen, glansen tonar över till två glanspunkter
    let kw = f.kawaii;
    let stora = kw > 0.5;
    let os = mix2([1., 1.], KAWAII_SKALA, kw);
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = mix2(OGON[i], KAWAII_OGON[i], kw);
        let dy = f.ogon_y - 4. * u;   // ögonen följer blicken lite mer än resten av ansiktet
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os[0]), f1(f.ogon_s[1] * os[1]));
        let oga_op = (1. - f.glad[i]) * (1. - f.sov);
        let sov_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), if stora { "1.3 1.15" } else { "1" });
        // locket: en böjd kant som både klipper ögat och ritas som linje
        let ly = -28. + f.lock[i] * 44.;
        let w = 19. * (1. - (ly / 27.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let glad_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), if stora { 1.25 } else { 1. });
        let sg = if i == 1 { 1. } else { -1. };   // inre änden upp: vänster bryn moturs, höger medurs
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - (52. + 14. * kw) + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("hugo-lock-{i}");
        let url = format!("url(#hugo-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={oga_op}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="19" ry="27" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="27" ry="16" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: strecket från nosens underkant (438) ner till 452, där leendets två bågar möts, och den öppna munnen
    let (cx, b, le) = (512. + f.le_x * MUNS, f.le_bred, f.le);
    let (ey, cy) = (452. - 4. * (le - 1.), 452. + 16. * le);
    let le_d = format!("M{} {} Q{} {} {} 452 Q{} {} {} {}", f1(cx - 30. * b), f1(ey), f1(cx - 15. * b), f1(cy), f1(cx), f1(cx + 15. * b), f1(cy), f1(cx + 30. * b), f1(ey));
    let (rx, ry, d, my) = (f.mun[0] * MUNS, f.mun[1] * MUNS, f.mun[2], f.mun[3] + MUNY);
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));   // tandmunRita: leendet försvinner när munnen öppnas
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));
    let nos_d = format!("M512 438 L{} {}", f1(cx), f1(my - 0.75 * topp + (452. - (my - 0.75 * topp)) * f.streck));

    let mun = [rx, ry, d, my];
    let munfarg = if pa { delar::mun_farg(f, MUNRGB) } else { MUNFARG.to_string() };
    let tandmun = if pa { delar::tandmun("hugo", f, cx, mun, &mun_d, Some("#a33b45"), [Tand::Rund; 4]) } else { Svgr::empty() };
    let kanslor = if pa {
        // leendets ruta (för tungan när munnen är stängd): bågens y går från ey till 452, kontrollen i cy
        let (a0, c) = (ey - 452., cy - 452.);
        let y = |t: f64| a0 * (1. - t) * (1. - t) + 2. * c * t * (1. - t);
        let ys = [a0, 0., y(if a0 != 2. * c { kl(0., 1., (a0 - c) / (a0 - 2. * c)) } else { 0. })];
        let le_y = 452. + (ys.iter().cloned().fold(f64::MAX, f64::min) + ys.iter().cloned().fold(f64::MIN, f64::max)) / 2.;
        delar::kanslor(f, OGON, KINDER, 25., delar::tunga(f, delar::mun_punkt(cx, mun, le_y, 30. * b)))
    } else { Svgr::empty() };

    // klappgnistan: fyra korta kritstreck ut från händerna där de möts, i 0,25 s efter varje klapp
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
             fframes::svgr!(<path d={dd} fill="none" stroke="#7a4a32" stroke-width="9" stroke-linecap="round" opacity={op} />)]
        }).collect()
    } else { vec![] };

    let innehall = fframes::svgr!(<g transform={figuren}>
            {ben(0, false)}{ben(1, false)}
            {arm(0, "arm-l", &arm2_tr[0], arm2_op[0])}{arm(1, "arm-r", &arm2_tr[1], arm2_op[1])}
            {hand_bak}
            {arm(0, al(0), &arm_tr[0], arm_op[0][0])}{arm(1, al(1), &arm_tr[1], arm_op[1][0])}
            <g transform={kropp_tr}>
                {bild("tail", del(RIGG_SVANS, p.svans, 0., 0., [1., 1.], true))}
                {bild("body-tom", String::new())}
                {ora(0)}{ora(1)}
                <g transform={drag_tr}>
                    {bild("nos", String::new())}
                    <ellipse cx="512" cy="424" rx="22" ry="14" fill={LINJE} />
                    <ellipse cx="505" cy="419" rx="6" ry="3.5" fill="#fff" opacity="0.8" />
                    {kinder}
                    {ogon}
                    <path d={mun_d.clone()} fill={munfarg} />
                    {tandmun}
                    <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round">
                        <path d={nos_d} />
                        <path d={crate::rigg::sned(&le_d, f.sned)} opacity={le_op} />
                    </g>
                    {kanslor}
                </g>
                {tillagg(Plats::SistIKropp)}
            </g>
            {if pa { delar::borste(ctx, &BORSTE, p, grepp, mal) } else { Svgr::empty() }}
            {ben(0, true)}{ben(1, true)}
            {hand_fram}
            {arm(0, "arm-l-fram", &arm_tr[0], arm_op[0][1])}{arm(1, "arm-r-fram", &arm_tr[1], arm_op[1][1])}
            {arm(0, "arm-l-klapp", &arm_tr[0], arm_op[0][2])}{arm(1, "arm-r-klapp", &arm_tr[1], arm_op[1][2])}
            {gnistor}
            {hand_over}
        </g>);
    if pa { return v2::ram("hugo", vb, s, t, innehall); }

    // vita kanten (verktyg/kant.js, grundkanten KANT px i bild) och line boil (2,5 px i bild, ny brusbild 6 gånger/s), som figurKort.textur
    let ru = KANT / s;
    let seed = (t * 6.).floor() as i64 % 50 + 1;
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {} {}", VB.0, VB.1, VB.2, VB.3)} width={VB.2} height={VB.3}>
        <defs>
            <filter id="hugo-boil" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800">
                <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                <feDisplacementMap in="SourceGraphic" scale={f1(2.5 / s)} />
            </filter>
            <filter id="hugo-kant" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius={f1(ru)} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s)} numOctaves="2" seed="8" result="b" />
                <feDisplacementMap in="d" in2="b" scale={f1(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s)} numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                <feComposite in="kk" in2="dd" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
        </defs>
        <g filter="url(#hugo-boil)"><g filter="url(#hugo-kant)">{innehall}</g></g>
    </svg>)
}
