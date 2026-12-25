//! Farfar (grå katt), rad för rad efter figur() och rita() i assets/karaktarer/farfar-katt/premium/uttryck.html: Kajs rigg (kaj.rs)
//! omfärgad grå, med huvud() (skak, nick, boj), tandmunRita (leendet) och kansloRita (tungan) ur verktyg/rigg-motor.js.
//! Egna drag: mörka ögon direkt på pälsen, halsduken (klippt till kroppen) och kepsen i kod, svansen utan tak på vinkeln.
//! Tandmunnen, tårarna och tandborsten kommer ur delar.rs. Utelämnat: skuggan.
use super::delar::{self, Tand};
use crate::rigg::{Ansikte, Pose, kl, mix};
use crate::v2::{Vb, bild, del, f1, gnistor, ram, tal};
use fframes::{FFramesContext, Svgr};

/// skapaBlinka(47)
pub const BLINK: u32 = 47;
const FOTTER: f64 = 923.;
const RIGG_ARM: [(f64, f64); 2] = [(206., 572.), (813., 575.)];
const RIGG_BEN: [(f64, f64); 2] = [(433., 838.), (602., 834.)];
const RIGG_ORA: [(f64, f64); 2] = [(335., 260.), (679., 260.)];
const RIGG_SVANS: (f64, f64) = (758., 730.);
const OGON: [[f64; 2]; 2] = [[411., 399.], [610., 399.]];
const KINDER: [[f64; 2]; 2] = [[383., 455.], [639., 454.]];
// KLAPPNY.spets och KLAPPNY.gnista
const SPETS: f64 = 23.;
const GNISTA: [f64; 2] = [42., 18.];
/// linjerna, mörka på grå päls
const GRADDE: &str = "#3a2a24";
/// ögonen rx ry
const OGA: [f64; 2] = [18., 25.];
const MORRF: &str = "#ffffff";
const PUPILLF: &str = "#2a1d1a";
const MUNRGB: [f64; 3] = [124., 34., 38.]; // MUNFARG #7c2226
// BORSTARM och TANDMUN.bubbDx
const BORSTE: delar::Borste = delar::Borste { axel: 130., l: 88., lut: -20., langd: 1., bubb_dx: 0. };
const KIND: &str = "#ec8f96";
/// halsduken och kepsen
const HALSF: [&str; 3] = ["#d9a52b", "#a8781a", "#f0c75e"];
const KEPSF: [&str; 3] = ["#3d6b4a", "#2a4c34", "#5f8f68"];
/// kroppen 14 px innanför kanten: kläderna klipps här
const KROPP_D: &str = "M503 226 L434 238 L404 250 L382 262 L363 274 L348 286 L335 298 L324 310 L314 322 L305 334 L297 346 L290 358 L283 370 L276 382 L271 394 L265 406 L261 418 L257 430 L253 442 L250 454 L247 466 L245 478 L243 490 L241 502 L240 514 L239 526 L238 538 L238 550 L239 562 L240 574 L241 586 L243 598 L245 610 L248 622 L251 634 L255 646 L259 658 L264 670 L269 682 L276 694 L283 706 L292 718 L301 730 L312 742 L325 754 L341 766 L361 778 L386 790 L421 802 L486 814 L502 815 L521 815 L537 814 L599 802 L632 790 L656 778 L676 766 L693 754 L707 742 L719 730 L729 718 L738 706 L746 694 L752 682 L758 670 L764 658 L768 646 L771 634 L774 622 L776 610 L778 598 L779 586 L780 574 L781 562 L780 550 L780 538 L779 526 L777 514 L775 502 L773 490 L771 478 L768 466 L765 454 L761 442 L758 430 L753 418 L749 406 L744 394 L738 382 L732 370 L725 358 L717 346 L709 334 L700 322 L690 310 L679 298 L666 286 L651 274 L633 262 L611 250 L580 238 L514 226Z";
const BAND_D: &str = "M200 488 Q512 612 824 488 L824 560 Q512 684 200 560Z";
const ANDE_D: &str = "M594 586 L652 580 L672 748 L612 756Z";
const KULLE_D: &str = "M370 300 C366 236 430 194 512 192 C598 192 660 232 656 300 Q512 318 370 300Z";
const SKARM_D: &str = "M360 296 Q512 322 666 296 Q670 316 652 324 Q512 350 374 324 Q356 316 360 296Z";
const ORA_D: &str = "M294 320 L287 268 L287 228 L300 202 L316 197 L348 214 L384 245 L398 289 L406 329 L378 357 L334 343Z";
// KANSLOR0 i rigg-motor.js
const TUNGA_B: f64 = 22.;
const TUNGA_L: f64 = 42.;
const TUNGA: &str = "#f6a6b0";
const TUNGA_KANT: &str = "#d9707f";

/// ORA: örats tre banor
fn ora<'a>() -> Svgr<'a> {
    fframes::svgr!(<g>
        <path d={ORA_D} fill="#fff" stroke="#fff" stroke-width="34" stroke-linejoin="round" />
        <path d={ORA_D} fill="#9a948d" stroke="#9a948d" stroke-width="14" stroke-linejoin="round" />
        <path d="M320 304 L311 256 L314 228 L328 222 L356 240 L384 272 L396 316 L390 345 L350 338Z" fill="#cf8f95" stroke="#cf8f95" stroke-width="6" stroke-linejoin="round" />
    </g>)
}

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let (a, sida) = (r.abs(), if r > 0. { 1. } else if r < 0. { -1. } else { 0. });
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let lyft = |y: f64| -(sy - 1.) * (FOTTER - y) + sank;
    let del = |punkt, grader, dx, dy, skala| del(sx, punkt, grader, dx, dy, skala);
    let bild = |fil: &str, tr: String, op: f64| bild(ctx, &format!("farfar-{fil}.png"), tr, op);
    // borsten leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let bm = delar::borst_mal(p, 509. + f.le_x, f.mun);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = delar::borst_grepp(&BORSTE, mal);

    // huvud(): skak och nick lägger förskjutningen framför ansiktet och öronen, boj skjuvar hela figuren från fötterna
    let (sk, skl, ni, nil) = (p.skak[0], p.skak[1], p.nick[0], p.nick[1]);
    let huvud_drag = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(24. * sk), f1(20. * ni), f1(3. * sk)) } else { String::new() };
    let huvud_ora = if skl != 0. || nil != 0. { format!("translate({} {}) ", f1(10. * skl), f1(8. * nil)) } else { String::new() };
    let boj = if p.boj != 0. { format!(" translate(512 {FOTTER}) skewX({}) translate(-512 {})", f1(-p.boj), -FOTTER) } else { String::new() };
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));

    // öronen
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let ora_tr: [String; 2] = std::array::from_fn(|i| {
        let rot = (if i == 1 { 1. } else { -1. }) * (f.oron[i] + p.oron[i]) + sida * a * if nara(i) { 6. } else { 2. };
        format!("{huvud_ora}{}", del(RIGG_ORA[i], rot, 0., lyft(RIGG_ORA[i].1) + a * if nara(i) { -10. } else { 2. }, [1., 1.]))
    });

    // armarna: 0 bakom kroppen, 1 framför (-fram), 2 bara tassen (-klapp). arm2: kopiorna för riktningsposen.
    let aa = a * p.bada.max(0.);
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let vinkel = sg * (f.armar[i] + p.armar[i]);
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y;
        let dx = sg * if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if i == 0 { delar::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
        if p.gang > 0. {
            let sd = if sida != 0. { sida } else { 1. };
            let bak = (i == 0) == (sd > 0.);
            let g = p.gang;
            let (tv, tdx, tdy) = if bak { (sd * (-18. + 14. * p.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 60., 10.) };
            arm_tr[i] = del(RIGG_ARM[i], mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g, [1., 1.]);
            arm_op[i][if bak && g > 0.5 { 1 } else { 0 }] = 1.;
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
        let vis = if p.hand > 0.5 { if p.fram[i] > 0.85 { 2 } else { 0 } } else if p.fram[i] > 0.5 { 1 } else { 0 };
        arm_op[i][vis] = syns;
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }

    // benen: bakom kroppen eller framför (benFram)
    let ben_tr = [del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]),
        del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]])];
    let ben = |fram: bool| -> Vec<Svgr<'a>> {
        if (p.ben_fram > 0.5) != fram { return vec![]; }
        vec![bild("leg-l", ben_tr[0].clone(), 1.), bild("leg-r", ben_tr[1].clone(), 1.)]
    };
    let svans_tr = del(RIGG_SVANS, p.svans, 0., lyft(RIGG_SVANS.1), [1., 1.]);

    // ansiktet glider med riktningen och blicken, gurglet (puff) gör det en aning bredare
    let (fx, fy, pf) = (36. * r, 4. * a - 10. * u, tal(&f.ovrigt, "puff"));
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 450) translate(512 450) scale({} 1) translate(-512 -450)", f1(fx), f1(fy), f1(5. * r), f1((1. - 0.08 * a) * (1. + 0.04 * pf)));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);

    let kinder: Vec<Svgr<'a>> = KINDER.iter().map(|&[x, y]| {
        let tr = format!("translate({x} {y}) scale({}) translate({} {})", f1(1. + 0.45 * pf), -x, -y);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="28" ry="16" fill={KIND} opacity={f.kind} transform={tr} />)
    }).collect();

    // morrhåren: tre per sida, flyttar ut med gapet
    let morr = tal(&f.ovrigt, "morr");
    let morrhar: Vec<Svgr<'a>> = [-1f64, 1.].iter().map(|&sd| {
        let tr = format!("translate({} 0) rotate({} {} 452)", f1(sd * (f.mun[0] - 30.).max(0.)), f1(-sd * morr), 509. + sd * 34.);
        let banor: Vec<Svgr<'a>> = [-1f64, 0., 1.].iter().map(|&k| {
            let d = format!("M{} {} Q{} {} {} {}", 509. + sd * 34., 452. + 7. * k, 509. + sd * 92., 446. + 12. * k, 509. + sd * 146., 444. + 22. * k);
            fframes::svgr!(<path d={d} />)
        }).collect();
        fframes::svgr!(<g transform={tr} opacity={1. - 0.6 * pf}>{banor}</g>)
    }).collect();

    // ögonen
    let dy = f.ogon_y - 4. * u;
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = OGON[i];
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + 0.3 * f.titt[0]), f1(y + dy + 0.3 * f.titt[1]), f1(f.ogon_s[0]), f1(f.ogon_s[1]));
        let pup_tr = format!("translate({} {})", f1(0.6 * f.titt[0]), f1(0.6 * f.titt[1]));
        let ly = -OGA[1] - 1. + f.lock[i] * (2. * OGA[1] - 4.);
        let w = OGA[0] * (1. - (ly / OGA[1]).powi(2)).max(0.).sqrt();
        let klipp = format!("M-60 {} H{} Q0 {} {} {} H60 V60 H-60Z", f1(ly), f1(-w), f1(ly + 7.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w - 3.), f1(ly), f1(ly + 7.), f1(w + 3.), f1(ly));
        let sg = if i == 1 { 1. } else { -1. };
        let glad_tr = format!("translate({} {})", f1(x), f1(y + dy));
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.5 * f.titt[0]), f1(y - 60. + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("farfar-lock-{i}");
        let url = format!("url(#farfar-lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={1. - f.glad[i]}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><g transform={pup_tr}><ellipse rx={OGA[0]} ry={OGA[1]} fill={PUPILLF} /><circle cx="-6" cy="-10" r="6" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={GRADDE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-21 7 Q0 -17 21 7" transform={glad_tr} opacity={f.glad[i]} fill="none" stroke={GRADDE} stroke-width="7" stroke-linecap="round" />
            <path d="M-20 3 Q0 -7 20 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={GRADDE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();

    // munnen: strecket från nosen (442) till leendets mitt (452), leendet 27 px åt var sida, och den öppna munnen
    let (cx, b, le) = (509. + f.le_x, f.le_bred, f.le);
    let (ey, kc) = (456. - 6. * le, 452. + 14. * le);
    let le_d = format!("M{} {} Q{} {} {} 452 Q{} {} {} {}", f1(cx - 27. * b), f1(ey), f1(cx - 14. * b), f1(kc), f1(cx), f1(cx + 14. * b), f1(kc), f1(cx + 27. * b), f1(ey));
    let [rx, ry, d, my] = f.mun;
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));
    let nos_d = format!("M509 442 L{} {}", f1(cx), f1(my - 0.75 * topp + (452. - (my - 0.75 * topp)) * f.streck));
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));

    // tungan (kansloRita) från munnens plats (munPunkt): den öppna munnens ruta, annars leendets
    let [tk, tx, tv] = f.tungan;
    let tunga: Svgr<'a> = if tk > 0.001 {
        let (mx, mpy, mb) = if 2. * rx > 1. {
            (cx, my - 0.75 * topp + 0.62 * 0.75 * (topp + h), rx.max(10.))
        } else if (54. * b).abs() > 1. {
            // leendets bbox i y: ändarna och kurvans vändpunkt
            let mut ys = vec![ey, 452.];
            let n = ey - 2. * kc + 452.;
            if n != 0. { let q = (ey - kc) / n; if q > 0. && q < 1. { ys.push((1. - q).powi(2) * ey + 2. * q * (1. - q) * kc + q * q * 452.); } }
            let (lo, hi) = ys.iter().fold((f64::MAX, f64::MIN), |(lo, hi), &y| (lo.min(y), hi.max(y)));
            (cx, (lo + hi) / 2., (27. * b).abs().max(10.))
        } else { (512., 462., 20.) };
        let (l, w) = (TUNGA_L * kl(0., 1., tk), TUNGA_B / 2.);
        let d = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f1(h), f1(h)) };
        let tr = format!("translate({} {}) rotate({})", f1(mx + tx * mb * 0.8), f1(mpy), f1(-tv));
        fframes::svgr!(<path d={d} transform={tr} opacity={kl(0., 1., tk * 5.)} fill={TUNGA} stroke={TUNGA_KANT} stroke-width="3" stroke-linejoin="round" />)
    } else { Svgr::empty() };

    // halsduken (.klader): följer ansiktet lite
    let klader_tr = format!("translate({} {})", f1(0.4 * fx), f1(0.4 * fy));
    let rander: Vec<Svgr<'a>> = (0..28).map(|j| { let x = 222 + 21 * j;
        fframes::svgr!(<path d={format!("M{x} 470 L{} 700", x + 6)} />) }).collect();
    let tvars: Vec<Svgr<'a>> = [612, 642, 672, 702, 732].iter().map(|&y|
        fframes::svgr!(<path d={format!("M590 {y} Q632 {} 676 {}", y - 6, y - 4)} />)).collect();
    let fransar: Vec<Svgr<'a>> = (0..5).map(|j| { let k = j as f64;
        fframes::svgr!(<path d={format!("M{} {} l{} 20", 616 + 13 * j, f1(755. - 1.6 * k), 1 + j)} />) }).collect();
    let halsduk = fframes::svgr!(<g>
        <clipPath id="farfar-kropp"><path d={KROPP_D} /></clipPath>
        <g clip-path="url(#farfar-kropp)"><g transform={klader_tr}>
            <path d={BAND_D} fill="#000" opacity="0.12" transform="translate(0 9)" />
            <path d={ANDE_D} fill="#000" opacity="0.12" transform="translate(5 8)" />
            <clipPath id="farfar-band"><path d={BAND_D} /><path d={ANDE_D} /></clipPath>
            <path d={ANDE_D} fill={HALSF[0]} />
            <path d={BAND_D} fill={HALSF[0]} />
            <g clip-path="url(#farfar-band)" fill="none" stroke={HALSF[1]} stroke-width="6" opacity="0.5">{rander}{tvars}</g>
            <path d="M200 488 Q512 612 824 488" fill="none" stroke={HALSF[2]} stroke-width="10" opacity="0.7" />
            <ellipse cx="616" cy="592" rx="34" ry="26" fill={HALSF[0]} />
            <path d="M590 590 Q616 578 642 590" fill="none" stroke={HALSF[1]} stroke-width="6" opacity="0.6" />
            <g stroke={HALSF[1]} stroke-width="7" stroke-linecap="round">{fransar}</g>
        </g></g>
    </g>);
    let keps = fframes::svgr!(<g transform="translate(0 -20)">
        <path d={KULLE_D} fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round" />
        <path d={SKARM_D} fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round" />
        <path d={KULLE_D} fill={KEPSF[0]} />
        <path d="M392 262 C410 222 458 202 512 200" fill="none" stroke={KEPSF[2]} stroke-width="12" stroke-linecap="round" opacity="0.6" />
        <path d="M512 196 C506 236 486 274 452 306" fill="none" stroke={KEPSF[1]} stroke-width="5" stroke-dasharray="9 7" opacity="0.8" />
        <path d={SKARM_D} fill={KEPSF[1]} />
        <path d="M378 318 Q512 340 648 318" fill="none" stroke={KEPSF[0]} stroke-width="5" opacity="0.6" />
        <circle cx="512" cy="195" r="10" fill={KEPSF[1]} />
    </g>);

    let tandmun = delar::tandmun("farfar", f, cx, [rx, ry, d, my], &mun_d, None, [Tand::Spets, Tand::Rund, Tand::Rund, Tand::Spets]);
    let kanslor = delar::kanslor(f, OGON, KINDER, 25., tunga);

    // klappgnistan
    let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - SPETS);

    ram("farfar", vb, s, t, fframes::svgr!(<g transform={figuren}>
        <g transform={ora_tr[0].clone()}>{ora()}</g>
        <g transform={ora_tr[1].clone()}><g transform="translate(1014 0) scale(-1 1)">{ora()}</g></g>
        {bild("tail", svans_tr, 1.)}
        {ben(false)}
        {bild("arm-l", arm2_tr[0].clone(), arm2_op[0])}{bild("arm-r", arm2_tr[1].clone(), arm2_op[1])}
        {bild("arm-l", arm_tr[0].clone(), arm_op[0][0])}{bild("arm-r", arm_tr[1].clone(), arm_op[1][0])}
        <g transform={kropp_tr}>
            {bild("body", String::new(), 1.)}
            {halsduk}
            <g transform={drag_tr}>
                {keps}
                {kinder}
                <g fill="none" stroke={MORRF} stroke-width="4" stroke-linecap="round" opacity="0.75">{morrhar}</g>
                {ogon}
                <g>
                    <path d={mun_d.clone()} fill={delar::mun_farg(f, MUNRGB)} />
                    {tandmun}
                    <g fill="none" stroke={GRADDE} stroke-width="5" stroke-linecap="round">
                        <path d={nos_d} />
                        <path d={crate::rigg::sned(&le_d, f.sned)} opacity={le_op} />
                    </g>
                </g>
                <path d="M493 424 Q509 420 525 424 Q520 438 509 442 Q498 438 493 424 Z" fill={KIND} />
                {kanslor}
            </g>
        </g>
        {delar::borste(ctx, &BORSTE, p, grepp, mal)}
        {ben(true)}
        {bild("arm-l-fram", arm_tr[0].clone(), arm_op[0][1])}{bild("arm-r-fram", arm_tr[1].clone(), arm_op[1][1])}
        {bild("arm-l-klapp", arm_tr[0].clone(), arm_op[0][2])}{bild("arm-r-klapp", arm_tr[1].clone(), arm_op[1][2])}
        {gnistor(p.gnista, gx, gy, GNISTA)}
    </g>))
}
