//! Lammet Ludde ritat som SVG, rad för rad efter figur() och rita() i assets/karaktarer/lammet-ludde/premium/uttryck.html,
//! med huvud() (skak, nick, boj) ur verktyg/rigg-motor.js. Byggd som kanel.rs och pip.rs: hela figuren byggs varje bildruta ur [ansikte, pose].
//! Luddes egna drag: nosen ritad i kod (NOS), ingen nosfläck och ingen magfläck, öronen vid sidorna (vrids kring roten, ingen klippning),
//! armarna som Pips (uttryckets och posens vinkel läggs ihop, ingen gömzon) och en sak i högra eller vänstra tassen (sak.rs).
//! Det som aldrig syns i bokavsnitten är utelämnat: skuggan (figurKort döljer den), gången (gang), tandmunnen (tand, tunga, glimt),
//! tungan och tårarna (kansloRita: mums, usch, gråter), borsten, ligga/golv (kroppRita) och kläderna i motorn.
//! `rita_med` ritar däremot delarna ur v2/delar.rs (tandmunnen, borsten, tungan och tårarna, ligga/golv, saker i handen) och gången.
//!
//! Så används den i ett avsnitt (102: lammet på ett kort, scen.js rad 15–30 och rader.mjs):
//! ```ignore
//! // en gång: riggen, bilderna ludde-*.png (body, ear-l/r, tail, leg-l/r, arm-l/r, arm-l/r-fram, arm-l/r-klapp) och paraply-skog.png i media/
//! let rigg = Rigg::ludde();
//! let para = Sak::bild("paraply-skog.png", 702., 670., [350., 650.], 1.6, -13.);   // PARA i scen.js (greppet; foten och kanten behövs inte)
//! // varje bildruta (tid = sekunder; s = px i bild per riggpixel: vita kanten 3 px och boilen 2,5 px räknas mot den, som figurKort.textur):
//! let mut f = rigg.uttryck("glad");                                  // 'glad' | 'nyfiken' | 'jatteglad' | 'fnissig' | 'forvanad' | 'skrattar' | 'ledsen' …
//! let mut p = rigg.pa(&rigg.pose0(), "lyssnar");                     // { ...POSE0, ...POSER[pose] }; egna fält: p.oron = [18., 18.] …
//! if vinkar { (f, p) = rigg::vink(&f, &p, tl, 1.5, false); }         // vink(f, p, 0,6, 1,5, stor) i scen.js: tl = sekunder in i vinket
//! if paraply { p.hall = [0., 1.]; p.armar[1] += 95.; }               // paraplyet i högra tassen, armen upp
//! let f = rigg.rena_ogon(&f, tid);                                   // renaOgon(F.BL, f, t, false): ögonen byter direkt, blinkningen blir u-bågen
//! ludde::rita(ctx, &f, &p, s, tid, &Tillagg { sak: paraply.then_some(&para) })
//! // konturen kritan ritar (s.kontur = k 0–1): Sak::kontur(&kontur_d, langd, k, [350., 650.], 1.6, -13.), samma p.hall och armar
//! ```
use crate::rigg::{Ansikte, Pose, kl, mix, mix2};
use crate::sak::{Lager, Sak};
use crate::v2::{self, delar::{self, Tand}};
use fframes::{FFramesContext, Svgr};

/// #kort:s viewBox i 102 (scen.js: VB.x −420, y −560, w 1864, h 1860: plats över huvudet för paraplyet i tassen)
pub const VB: (f64, f64, f64, f64) = (-420., -560., 1864., 1860.);
pub const FOTTER: f64 = 927.;
/// figurKort i 102: topp 104, blink 37
pub const TOPP: f64 = 104.;
pub const BLINK: u32 = 37;
/// vita grundkanten i px i bild (figurKorts kant, standard 3)
pub const KANT: f64 = 3.;
const RIGG_ARM: [(f64, f64); 2] = [(201., 578.), (814., 573.)];
const RIGG_ORA: [(f64, f64); 2] = [(310., 305.), (708., 303.)];
const RIGG_BEN: [(f64, f64); 2] = [(430., 840.), (607., 833.)];
const RIGG_SVANS: (f64, f64) = (741., 746.);
/// HAND.l och HAND.r: handens mitt i armbildens 1024-ruta (armens yttersta klump)
const HAND: [(f64, f64); 2] = [(121., 657.), (893., 652.)];
const OGON: [[f64; 2]; 2] = [[420., 402.], [601., 401.]];
const KINDER: [[f64; 2]; 2] = [[384., 453.], [637., 452.]];
const KAWAII_OGON: [[f64; 2]; 2] = [[400., 420.], [621., 419.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[376., 463.], [645., 462.]];
/// munnen sitter 7 px lägre än Kanels
const MY: f64 = 7.;
const NOS: &str = "M490 425 Q490 419 510 419 Q530 419 530 425 Q529 434 510 441 Q491 434 490 425Z";
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 35.;
const GNISTA: [f64; 2] = [53., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";

// RORELSE.lagga.kropp, HAND (för sakRita), BORSTARM och MUNFARG som tal (rita_med)
const KROPP: [f64; 4] = [508., 506., 289., 325.];
const HANDEN: delar::Hand = delar::Hand { l: [121., 657.], r: [893., 652.], mun: [511., 465.], kant: 10. };
const BORSTE: delar::Borste = delar::Borste { axel: 135., l: 137., lut: -20., langd: 1., bubb_dx: 0. };
const MUNRGB: [f64; 3] = [122., 42., 28.];

/// Avsnittets saker på figuren: saken i tassen (se sak.rs), None = ingen. Tassen väljs av p.hall.
#[derive(Default)]
pub struct Tillagg<'t> { pub sak: Option<&'t Sak> }

fn f1(x: f64) -> String { format!("{:.3}", x) }

/// Figurens SVG i 102:s #kort-viewBox (VB). s: px i bild per riggpixel (vita kanten KANT px och boilen 2,5 px i bild räknas mot den,
/// som figurKort.textur), t: sekunder (brusbilden byts 6 gånger/s).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_>) -> Svgr<'a> { rita_vb(ctx, f, p, s, t, tl, VB) }

pub fn rita_vb<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_>, vb: (f64, f64, f64, f64)) -> Svgr<'a> {
    inre(ctx, f, p, s, t, tl, vb, None)
}

/// Figuren med de delade delarna och gången, utan avsnittets egna tillägg
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: v2::Vb, till: &v2::Tillagg<'_>) -> Svgr<'a> {
    inre(ctx, f, p, s, t, &Tillagg::default(), vb, Some(till))
}

/// med: Some slår på delarna i v2/delar.rs och gången (rita_med); None ritar som förut
#[allow(clippy::too_many_arguments)]
fn inre<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_>, vb: v2::Vb, med: Option<&v2::Tillagg<'_>>) -> Svgr<'a> {
    let pa = med.is_some();
    let bild = |namn: &str, transform: String, opacity: f64| -> Svgr<'a> {
        match ctx.get_image(&format!("ludde-{namn}.png")) {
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
    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let golv = if pa { delar::kropp(f, p, KROPP, FOTTER) } else { String::new() };
    let figuren = format!("{golv}translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // munnens mått, och borsten som leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let cx = 511. + f.le_x;
    let [rx, ry, d, my0] = f.mun;
    let my = my0 + MY;
    let mun = [rx, ry, d, my];
    let bm = delar::borst_mal(p, cx, mun);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);

    // öronen: lutar med riktningen; ett öra som hänger utåt skjuts in mot huvudet
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;   // armSida: riktning() används inte i böckerna
    let ora = |i: usize| -> Svgr<'a> {
        let rot = (if i == 1 { 1. } else { -1. }) * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 10. } else { 3. });
        let ut = (if i == 1 { rot } else { -rot }).max(0.);
        let tr = format!("{huvud_ora}{}", del(RIGG_ORA[i], rot, (if i == 1 { -0.9 } else { 0.9 }) * ut, lyft(RIGG_ORA[i].1) + a * (if nara(i) { -14. } else { 2. }) + 0.7 * ut, [1., 1.]));
        bild(if i == 1 { "ear-r" } else { "ear-l" }, tr, 1.)
    };

    // armarna: uttryckets och posens vinkel läggs ihop. 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp). arm_p: vinkel, dx, dy
    // som del() fick för armen, så att handens plats (sakens plats) kan räknas ur dem.
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    let mut arm_p = [(0., 0., 0.); 2];
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let vinkel = sg * (f.armar[i] + p.armar[i]);
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y;
        let dx = sg * if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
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
        if nara(i) {
            arm_p[i] = (vinkel, dx, y0 - 45. * aa);
            arm2_tr[i] = del(RIGG_ARM[i], vinkel - sg * 16. * aa, dx + sg * (10. * aa + IN * (1. - aa)), y0 + 40. * aa, [1., 1.]);
        } else {
            arm_p[i] = (vinkel, dx + sg * IN * aa, y0);
        }
        arm_tr[i] = del(RIGG_ARM[i], arm_p[i].0, arm_p[i].1, arm_p[i].2, [1., 1.]);
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        for j in 0..3 { arm_op[i][j] = if vis == j { syns } else { 0. }; }
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    let al = |i: usize| if i == 1 { "arm-r" } else { "arm-l" };
    let alf = |i: usize| if i == 1 { "arm-r-fram" } else { "arm-l-fram" };
    let alk = |i: usize| if i == 1 { "arm-r-klapp" } else { "arm-l-klapp" };

    // saken i tassen (sakRita med hall 1): på handens plats (HAND läggs genom armens transform), upprätt (folj 0), i armens lager
    let hi = if p.hall[1] > p.hall[0] { 1 } else { 0 };
    let (sak_bak, sak_fram) = match tl.sak {
        Some(sak) if p.hall[hi] > 0. => {
            let (g, dx, dy) = arm_p[hi];
            let hand = hand_plats(hi, g, dx, dy, sx);
            let lager = if arm_op[hi].iter().position(|&o| o != 0.).is_some_and(|j| j > 0) { Lager::Fram } else { Lager::Bak };
            let svg = sak.svg(ctx, sak.transform(hand, g, 0.));
            if lager == Lager::Fram { (Svgr::empty(), svg) } else { (svg, Svgr::empty()) }
        }
        _ => (Svgr::empty(), Svgr::empty()),
    };

    // benen: bakom kroppen (j 0) eller framför (benFram, j 1)
    let ben_tr = |i: usize| if i == 0 { del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]) }
        else { del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]]) };
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        bild(if i == 1 { "leg-r" } else { "leg-l" }, ben_tr(i), 1.)
    };

    // hela ansiktet (nosen följer med) glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // saken i handen (rita_med): kan flytta armen och byta dess kopia, så den räknas före armarna ritas
    let [hand_bak, hand_fram, hand_over] = match med {
        Some(m) => delar::sak(ctx, "ludde", m.sak, p, &HANDEN, FOTTER, &figuren, &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op),
        None => [Svgr::empty(), Svgr::empty(), Svgr::empty()],
    };
    let arm = |fil: &str, tr: &String, op: f64| -> Svgr<'a> {
        if op == 0. { return Svgr::empty(); }
        bild(fil, tr.clone(), op)
    };

    // ögonen: kawaii blandar mot de stora ögonen, glansen tonar över till två glanspunkter; glada ögon är en ^-båge som tonar in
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
        let id = format!("ludde-lock-{i}");
        let url = format!("url(#ludde-lock-{i})");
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
        fframes::svgr!(<ellipse cx={x} cy={y} rx="28" ry="17" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: strecket från nosen, leendet (två bågar) och den öppna munnen; leendet försvinner när munnen öppnas
    let (b, le) = (f.le_bred, f.le);
    let ey = 461. - 10. * le;
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    // i tandmunnen slutar strecket 5 px ovanför gapets överkant
    let (tand, nos_ner) = (if pa { v2::tal(&f.ovrigt, "tand") } else { 0. }, 451. + 10. * f.streck);
    let nos_d = format!("M511 441 L{} {}", f1(cx), f1(nos_ner - tand * (nos_ner - (my - 0.75 * topp - 5.)).max(0.)));
    let le_d = format!("M{} {} Q{} {} {} 461 Q{} {} {} {}", f1(cx - 32. * b), f1(ey), f1(cx - 16. * b), f1(461. + 9. * le), f1(cx), f1(cx + 16. * b), f1(461. + 9. * le), f1(cx + 32. * b), f1(ey));
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));
    let mun_d = format!("M{} {my} C{} {} {} {} {} {my} C{} {} {} {} {} {my}Z", f1(cx - rx), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx));

    let munfarg = if pa { delar::mun_farg(f, MUNRGB) } else { MUNFARG.to_string() };
    let tandmun = if pa { delar::tandmun("ludde", f, cx, mun, &mun_d, Some("#8e3440"), [Tand::Rund; 4]) } else { Svgr::empty() };
    let kanslor = if pa {
        delar::kanslor(f, OGON, KINDER, 25., delar::tunga(f, delar::mun_punkt(cx, mun, 461. - 3.554 * le, 32. * b)))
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
             fframes::svgr!(<path d={dd} fill="none" stroke="#7a4a32" stroke-width="9" stroke-linecap="round" opacity={op} />)]
        }).collect()
    } else { vec![] };

    // vita kanten (verktyg/kant.js, grundkanten KANT px i bild) och line boil (2,5 px i bild, ny brusbild 6 gånger/s), som figurKort.textur
    let ru = KANT / s;
    let seed = (t * 6.).floor() as i64 % 50 + 1;
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {} {}", vb.0, vb.1, vb.2, vb.3)} width={vb.2} height={vb.3}>
        <defs>
            <filter id="ludde-boil" filterUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200">
                <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                <feDisplacementMap in="SourceGraphic" scale={f1(2.5 / s)} />
            </filter>
            <filter id="ludde-kant" filterUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius={f1(ru)} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s)} numOctaves="2" seed="8" result="b" />
                <feDisplacementMap in="d" in2="b" scale={f1(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s)} numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                <feComposite in="kk" in2="dd" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
        </defs>
        <g filter="url(#ludde-boil)"><g filter="url(#ludde-kant)"><g transform={figuren}>
            {ora(0)}{ora(1)}
            {bild("tail", del(RIGG_SVANS, p.svans, 0., lyft(746.), [1., 1.]), 1.)}
            {ben(0, false)}{ben(1, false)}
            {arm("arm-l", &arm2_tr[0], arm2_op[0])}{arm("arm-r", &arm2_tr[1], arm2_op[1])}
            {sak_bak}{hand_bak}
            {arm(al(0), &arm_tr[0], arm_op[0][0])}{arm(al(1), &arm_tr[1], arm_op[1][0])}
            <g transform={kropp_tr}>
                {bild("body", String::new(), 1.)}
                <g transform={drag_tr}>
                    {kinder}
                    {ogon}
                    <path d={mun_d.clone()} fill={munfarg} />
                    {tandmun}
                    <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round">
                        <path d={nos_d} />
                        <path d={crate::rigg::sned(&le_d, f.sned)} opacity={le_op} />
                    </g>
                    <path d={NOS} fill="#f99bb8" stroke="#e07b9c" stroke-width="2" />
                    {kanslor}
                </g>
            </g>
            {borsten}
            {ben(0, true)}{ben(1, true)}
            {sak_fram}{hand_fram}
            {arm(alf(0), &arm_tr[0], arm_op[0][1])}{arm(alf(1), &arm_tr[1], arm_op[1][1])}
            {arm(alk(0), &arm_tr[0], arm_op[0][2])}{arm(alk(1), &arm_tr[1], arm_op[1][2])}
            {gnistor}
            {hand_over}
        </g></g></g>
    </svg>)
}

/// handens plats i figurens px: armens vridpunkt, vinkeln g och förskjutningen (dx, dy) som del() fick, sx = 1 + bred
fn hand_plats(hi: usize, g: f64, dx: f64, dy: f64, sx: f64) -> (f64, f64) {
    let (x, y) = RIGG_ARM[hi];
    let (sn, cs) = g.to_radians().sin_cos();
    let (qx, qy) = (HAND[hi].0 - x, HAND[hi].1 - y);   // handen mot vridpunkten (skala 1)
    (x + cs * qx - sn * qy + (sx - 1.) * (x - 512.) + dx, y + sn * qx + cs * qy + dy)
}

/// En punkt i sakens egna px → figurens px (sakPunkt i 102:s scen.js): genom handen, sakens transform och hela figurens
/// (p.x, p.lyft, lutningen och boj). För kritans spets i konturens ände och paraplyets duk (regnet). Bara armen bakom kroppen
/// (ingen nära-arm vid rikt), som paraplyet i 102. None om saken inte hålls.
pub fn sak_punkt(f: &Ansikte, p: &Pose, sak: &Sak, pt: [f64; 2]) -> Option<[f64; 2]> {
    let hi = if p.hall[1] > p.hall[0] { 1 } else { 0 };
    if p.hall[hi] <= 0. { return None; }
    let r = p.rikt.clamp(-1., 1.);
    let (sx, sy) = (1. + p.bred, f.strack + p.strack);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + p.sank;
    let sg = if hi == 1 { -1. } else { 1. };
    let g = sg * (f.armar[hi] + p.armar[hi]);
    let dx = sg * if p.klapp != 0. { p.klapp } else { 70. * p.fram[hi] };
    let dy = lyft(RIGG_ARM[hi].1) + 20. * p.fram[hi] + p.arm_y;
    let (hx, hy) = hand_plats(hi, g, dx, dy, sx);
    // sakens transform: translate(hand) rotate(v) scale(s) translate(-grepp)
    let (sn, cs) = sak.v.to_radians().sin_cos();
    let (qx, qy) = ((pt[0] - sak.grepp[0]) * sak.skala, (pt[1] - sak.grepp[1]) * sak.skala);
    let (mut x, y) = (hx + cs * qx - sn * qy, hy + sn * qx + cs * qy);
    // figuren: translate(p.x, p.lyft) rotate(luta, 512, FOTTER) skewX(−boj) kring (512, FOTTER)
    x += -(p.boj.to_radians().tan()) * (y - FOTTER);
    let (sn, cs) = (f.luta + p.luta + 2. * r).to_radians().sin_cos();
    let (qx, qy) = (x - 512., y - FOTTER);
    Some([512. + cs * qx - sn * qy + p.x, FOTTER + sn * qx + cs * qy + p.lyft])
}
