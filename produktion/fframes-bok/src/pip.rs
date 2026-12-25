//! Kycklingen Pip ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/kycklingen-pip/premium/uttryck.html,
//! med huvud() (skak, nick, boj) ur verktyg/rigg-motor.js. Byggd som disa.rs: hela figuren byggs varje bildruta ur [ansikte, pose].
//! Pip har ingen svans, inga öron (tofsen sitter i huvudet, `oron` lutar och kortar den) och ingen magfläck; armarna är korta vingar
//! utan gömzon. Näbben är ritad i kod (två halvor, den undre glider ner när munnen öppnas). Tungan (mums) kommer ur kansloRita.
//! Det som aldrig syns i bokavsnitten är utelämnat: skuggan (figurKort döljer den), tårarna (tar, gråter), sovbilden och zzz, och
//! sakerna och kläderna i motorn. Gången (gang, steg) är med: bakre vingen ut över kanten, den främre tittar fram.
//! `rita_med` ritar däremot tårarna ur v2/delar.rs (tungan och gången fanns redan).
//! Avsnittets egna saker på figuren läggs in genom `tillagg` (glassen i högra vingen: `Plats::FramArm(1)`).
use crate::rigg::{Ansikte, Pose, Rigg, StegTal, kl, mix};
use crate::v2::{self, delar};
use fframes::{FFramesContext, Svgr};

/// #kort:s viewBox i 097 (index.html, boken.js: VB.h = 1500). Andra avsnitt med 1200 hög duk kan ge egen viewBox genom `rita_vb`.
pub const VB: (f64, f64, f64, f64) = (-150., -200., 1324., 1500.);
pub const FOTTER: f64 = 950.;
/// figurKort i 097: topp 72, hojd 0,12, blink 29 (ENHET = hojd / (FOTTER - TOPP))
pub const TOPP: f64 = 72.;
pub const BLINK: u32 = 29;
/// vita grundkanten i px i bild (figurKorts kant, standard 3)
pub const KANT: f64 = 3.;
/// RORELSE i uttryck.html: stegLuta (standard 4) och boj true
pub const STEG: StegTal = StegTal { luta: 4., boj: true };
const RIGG_ARM: [(f64, f64); 2] = [(212., 540.), (812., 533.)];
const RIGG_BEN: [(f64, f64); 2] = [(437., 857.), (603., 853.)];
const RIGG_TOFS: (f64, f64) = (515., 205.);
const OGON: [[f64; 2]; 2] = [[405., 401.], [624., 401.]];
const KINDER: [[f64; 2]; 2] = [[353., 458.], [675., 458.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 32.;
const GNISTA: [f64; 2] = [50., 22.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#b35a24";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";
const NABB: &str = "#f98d46";
const NABB_UPP: &str = "M461 427 Q468 404 512 402 Q558 404 568 427 Q541 447 514 447 Q487 447 461 427Z";
const NABB_NER: &str = "M462 429 Q490 446 514 446 Q538 446 567 429 Q548 458 516 477 Q485 458 462 429Z";
// KANSLOR0 i rigg-motor.js (Pip har ingen egen KANSLOR)
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";

/// Platsen där avsnittet kan lägga sina egna saker. FramArm(i): precis FÖRE vingens framkopia (`arm-l-fram` / `arm-r-fram`), i figurens
/// egen koordinat (ingen vingtransform), så att vingen ligger över saken. 097:s glass i högra vingen är `FramArm(1)`. i: 0 vänster, 1 höger.
#[derive(Clone, Copy)]
pub enum Plats { FramArm(usize) }

/// Avsnittets saker på figuren: `lagg` ger det som läggs på en plats
pub struct Tillagg<'t, 'a> { pub lagg: &'t dyn Fn(Plats) -> Svgr<'a> }

fn f1(x: f64) -> String { format!("{:.3}", x) }

/// L.steg(t, amp, rikt) med öronfladdret sin(t·5) (standard) och Pips RORELSE
pub fn steg(r: &Rigg, t: f64, amp: f64, rikt: f64) -> (Ansikte, Pose) { r.steg(t, amp, rikt, (t * 5.).sin(), &STEG) }

/// Figurens SVG i 097:s #kort-viewBox (VB). s: px i bild per riggpixel (vita kanten KANT px och boilen 2,5 px i bild räknas mot den,
/// som figurKort.textur), t: sekunder (brusbilden byts 6 gånger/s).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>) -> Svgr<'a> { rita_vb(ctx, f, p, s, t, tl, VB) }

pub fn rita_vb<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>, vb: (f64, f64, f64, f64)) -> Svgr<'a> {
    inre(ctx, f, p, s, t, tl, vb, false)
}

/// Figuren med tårarna, utan avsnittets egna tillägg (Pip tar ingen sak: `till` används inte)
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: v2::Vb, _till: &v2::Tillagg<'_>) -> Svgr<'a> {
    let lagg = |_: Plats| -> Svgr<'a> { Svgr::empty() };
    inre(ctx, f, p, s, t, &Tillagg { lagg: &lagg }, vb, true)
}

/// pa: tårarna (rita_med, med v2:s filterruta); av ritar som förut
#[allow(clippy::too_many_arguments)]
fn inre<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>, vb: (f64, f64, f64, f64), pa: bool) -> Svgr<'a> {
    let tillagg = tl.lagg;
    let bild = |namn: &str, transform: String, opacity: f64| -> Svgr<'a> {
        match ctx.get_image(&format!("pip-{namn}.png")) {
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
    // huvud(): skak och nick lägger förskjutningen framför ansiktet, boj skjuvar hela figuren från fötterna
    let (sk, ni) = (p.skak[0], p.nick[0]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // tofsen: följer huvudet åt sidan och lutar dit; "öronens" medel gör den kortare (hänger) eller längre (reser sig)
    let or = [f.oron[0] + p.oron[0], f.oron[1] + p.oron[1]];
    let hang = (or[0] + or[1]) / 2.;
    let tofs_tr = del(RIGG_TOFS, 8. * r + 0.4 * (or[1] - or[0]), 22. * r, lyft(RIGG_TOFS.1) + 4. * a - 10. * u, [1., kl(0.85, 1.12, 1. - 0.006 * hang)]);

    // vingarna: uttryckets och posens vinkel läggs ihop. 0 bakom kroppen, 1 framför (-fram), 2 bara handen (-klapp). Gången (gang):
    // bakre vingen framför kroppen ut över kanten, den främre tittar fram på andra sidan, de pendlar i otakt.
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;   // armSida: riktning() används inte i böckerna
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let vinkel = sg * (f.armar[i] + p.armar[i]);
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y;
        let dx = sg * if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        if p.gang > 0. {
            let sd = if sida != 0. { sida } else { 1. };
            let bak = (i == 0) == (sd > 0.);
            let g = p.gang;
            let (tv, tdx, tdy) = if bak { (sd * (-18. + 14. * p.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 60., 10.) };
            arm_tr[i] = del(RIGG_ARM[i], mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g, [1., 1.]);
            let j = if bak && g > 0.5 { 1 } else { 0 };
            arm_op[i] = [0.; 3]; arm_op[i][j] = 1.;
            arm2_op[i] = 0.;
            continue;
        }
        const IN: f64 = 200.;
        if nara(i) {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx, y0 - 45. * aa, [1., 1.]);
            arm2_tr[i] = del(RIGG_ARM[i], vinkel - sg * 16. * aa, dx + sg * (10. * aa + IN * (1. - aa)), y0 + 40. * aa, [1., 1.]);
        } else {
            arm_tr[i] = del(RIGG_ARM[i], vinkel, dx + sg * IN * aa, y0, [1., 1.]);
        }
        let syns = if nara(i) || aa < 0.98 { 1. } else { 0. };
        let vis = if p.fram[i] > 0.85 { if p.hand > 0.5 { 2 } else { 1 } } else { 0 };
        for j in 0..3 { arm_op[i][j] = if vis == j { syns } else { 0. }; }
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    let arm = |fil: &str, tr: &String, op: f64| -> Svgr<'a> {
        if op == 0. { return Svgr::empty(); }
        bild(fil, tr.clone(), op)
    };
    let al = |i: usize| if i == 1 { "arm-r" } else { "arm-l" };
    let alf = |i: usize| if i == 1 { "arm-r-fram" } else { "arm-l-fram" };
    let alk = |i: usize| if i == 1 { "arm-r-klapp" } else { "arm-l-klapp" };

    // benen: bakom kroppen (j 0) eller framför (benFram, j 1)
    let ben_tr = |i: usize| if i == 0 { del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]) }
        else { del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]]) };
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        bild(if i == 1 { "leg-r" } else { "leg-l" }, ben_tr(i), 1.)
    };

    // hela ansiktet (näbben följer med) glider med riktningen och blicken
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    // ögonen
    let dy = f.ogon_y - 4. * u;
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = OGON[i];
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0]), f1(f.ogon_s[1]));
        let ly = -30. + f.lock[i] * 46.;
        let w = 21. * (1. - (ly / 29.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let (gr, gcx) = (7. + 2.5 * f.glans, -7. - 1.5 * f.glans);
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - 58. + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("pip-lock-{i}");
        let url = format!("url(#pip-lock-{i})");
        let tr = format!("translate({} {})", f1(x), f1(y + dy));
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={(1. - f.glad[i]) * (1. - f.sov)}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="21" ry="30" fill={LINJE} /><circle cx={gcx} cy="-12" r={gr} fill="#fff" /><circle cx="7" cy="11" r="4" fill="#fff" opacity={f.glans} /></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-24 7 Q0 -21 24 7" transform={tr.clone()} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-22 -2 Q0 16 22 -2" transform={tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-18 3 Q0 -7 18 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = KINDER[i];
        fframes::svgr!(<ellipse cx={x} cy={y} rx="34" ry="21" fill={KIND} opacity={f.kind} />) }).collect();

    // näbben: leendet är ett streck på näbben, öppen mun = undre halvan glider ner över en mörk mun
    let (cx, b, le) = (514. + f.le_x, f.le_bred, f.le);
    let le_d = format!("M{} 436 Q{} {} {} 436", f1(cx - 40. * b), f1(cx), f1(436. + 31. * le), f1(cx + 40. * b));
    let [mrx, oppen, _, _] = f.mun;
    let (mcy, mrx_, mry) = (444. + 0.55 * oppen, 40f64.min(24. + mrx), 0.7 * oppen);
    let mun_op = if oppen > 0.5 { 1. } else { 0. };
    let ner_tr = format!("translate(0 {})", f1(1.15 * oppen));

    // tungan (kansloRita): från munnens plats, som munPunkt: den öppna munnens ruta, annars leendets ruta
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (mx, my, mb) = if mun_op > 0.5 && 2. * mrx_ > 1. { (514., (mcy - mry) + 2. * mry * 0.62, mrx_.max(10.)) }
            else if 80. * b > 1. { (cx, 436. + 7.75 * le, (40. * b).max(10.)) } else { (512., 462., 20.) };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(my), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };

    let tunga = if pa { delar::kanslor(f, OGON, KINDER, 25., tunga) } else { tunga };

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

    let innehall = fframes::svgr!(<g transform={figuren}>
            {bild("tofs", tofs_tr, 1.)}
            {ben(0, false)}{ben(1, false)}
            {arm("arm-l", &arm2_tr[0], arm2_op[0])}{arm("arm-r", &arm2_tr[1], arm2_op[1])}
            {arm(al(0), &arm_tr[0], arm_op[0][0])}{arm(al(1), &arm_tr[1], arm_op[1][0])}
            <g transform={kropp_tr}>
                {bild("body", String::new(), 1.)}
                <g transform={drag_tr}>
                    {kinder}
                    {ogon}
                    <g>
                        <ellipse cx="514" cy={mcy} rx={mrx_} ry={mry} fill={MUNFARG} opacity={mun_op} />
                        <path d={NABB_NER} transform={ner_tr} fill={NABB} />
                        <path d={NABB_UPP} fill={NABB} />
                        <path d={crate::rigg::sned(&le_d, f.sned)} fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round" opacity={f.streck} />
                    </g>
                    {tunga}
                </g>
            </g>
            {ben(0, true)}{ben(1, true)}
            {tillagg(Plats::FramArm(0))}{arm(alf(0), &arm_tr[0], arm_op[0][1])}
            {tillagg(Plats::FramArm(1))}{arm(alf(1), &arm_tr[1], arm_op[1][1])}
            {arm(alk(0), &arm_tr[0], arm_op[0][2])}{arm(alk(1), &arm_tr[1], arm_op[1][2])}
            {gnistor}
        </g>);
    if pa { return v2::ram("pip", vb, s, t, innehall); }

    // vita kanten (verktyg/kant.js, grundkanten KANT px i bild) och line boil (2,5 px i bild, ny brusbild 6 gånger/s), som figurKort.textur
    let ru = KANT / s;
    let seed = (t * 6.).floor() as i64 % 50 + 1;
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {} {}", vb.0, vb.1, vb.2, vb.3)} width={vb.2} height={vb.3}>
        <defs>
            <filter id="pip-boil" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800">
                <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                <feDisplacementMap in="SourceGraphic" scale={f1(2.5 / s)} />
            </filter>
            <filter id="pip-kant" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius={f1(ru)} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s)} numOctaves="2" seed="8" result="b" />
                <feDisplacementMap in="d" in2="b" scale={f1(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s)} numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                <feComposite in="kk" in2="dd" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
        </defs>
        <g filter="url(#pip-boil)"><g filter="url(#pip-kant)">{innehall}</g></g>
    </svg>)
}
