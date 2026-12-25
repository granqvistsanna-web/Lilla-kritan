//! Kaninen (Kanel) ritad som SVG, rad för rad efter figur() och rita() i assets/karaktarer/kaninen-kanel/premium/uttryck.html,
//! med huvud() (skak, nick, boj) ur verktyg/rigg-motor.js. DOM:en i JS är tillståndsfull (rita() sätter attribut på befintliga
//! element); här byggs hela figuren varje bildruta ur [ansikte, pose]. Det som aldrig syns i bokavsnitten är utelämnat:
//! skuggan (figurKort döljer den), gången (gang, bara i `rita_vb`), tänderna och tungan (tand 0), tårarna, borsten, sakerna och kläderna i motorn.
//! `rita_med` ritar däremot delarna ur v2/delar.rs (ligga/golv, tandmunnen, tungan och tårarna, borsten, saker i handen, kläderna) och gången.
//! Avsnittets egna saker på figuren (pannband, skridskor, vantar, snö) läggs in genom `tillagg` på samma platser som i boken.js.
use crate::rigg::{Ansikte, Pose, kl, mix, mix2, mjuk};
use crate::sak::Sak;
use crate::v2::{self, delar::{self as motor, Tand}};
use fframes::{FFramesContext, Svgr};

/// #kort:s viewBox i uppslag.js (VB)
pub const VB: (f64, f64, f64, f64) = (-150., -200., 1324., 1200.);
pub const FOTTER: f64 = 947.;
pub const TOPP: f64 = 31.;
const RIGG_ARM: [(f64, f64); 2] = [(212., 567.), (799., 566.)];
const HAND: [(f64, f64); 2] = [(135., 643.), (875., 642.)];
const RIGG_ORA: [(f64, f64); 2] = [(350., 300.), (675., 305.)];
const RIGG_BEN: [(f64, f64); 2] = [(435., 839.), (601., 835.)];
const RIGG_SVANS: (f64, f64) = (739., 741.);
const OGON: [[f64; 2]; 2] = [[419., 401.], [600., 400.]];
const KINDER: [[f64; 2]; 2] = [[383., 452.], [636., 451.]];
const KAWAII_OGON: [[f64; 2]; 2] = [[408., 418.], [613., 417.]];
const KAWAII_SKALA: [f64; 2] = [1.4, 1.5];
const KAWAII_KINDER: [[f64; 2]; 2] = [[375., 462.], [644., 461.]];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";
const NEUTRAL_ARMAR: [f64; 2] = [8., 8.];
// RORELSE.lagga.kropp, HAND, MUNFARG och BORSTARM som tal (rita_med)
const KROPP: [f64; 4] = [506., 512., 273., 316.];
const HAND_SAK: motor::Hand = motor::Hand { l: [135., 643.], r: [875., 642.], mun: [512., 466.], kant: 6. };
const MUNRGB: [f64; 3] = [122., 42., 28.];
const BORSTE: motor::Borste = motor::Borste { axel: 135., l: 138., lut: -20., langd: 1., bubb_dx: 0. };

/// Nya stilen (verktyg/rigg-nystil.js, Sanna 2026-12-23) i `rita_ny`: knän och fötter som står platt, mjuka öron och svans, och de nya
/// uttrycken (`ny_uttryck`). Bilderna i avsnittets media/ ska vara premium/cut-krita (kritskugga, längre benrötter, svansens tofs).
/// boj_ora: öronen böjs utåt (+) / inåt (−) i grader, boj_svans: svansen upp (+) / ner (−); `folj` räknar dem ur rörelsen.
/// ponytail: handleden (böjs bara i gången), sitta med fötterna utåt och sova på sidan är inte med. Lägg till dem när en fframes-film behöver dem.
#[derive(Clone, Copy, Default)]
pub struct Ny { pub boj_ora: [f64; 2], pub boj_svans: f64 }
/// kaninen-kanel i assets/karaktarer/nystil.json: (knä, ankel) som y i benets bild; fötterna är långa (fot > 125: mk 0,55, ankeln högst 14°)
const NY_BEN: [([f64; 2], [f64; 2]); 2] = [([814., 846.], [830., 856.]), ([812., 839.], [823., 849.])];
/// öronens spetsar (langst() i rigg-mesh.js på cut-krita) och svansens rot och spets (mjuk.delar.tail)
const NY_ORA_SPETS: [(f64, f64); 2] = [(309., 31.), (715., 31.)];
const NY_SVANS: [(f64, f64); 2] = [(712., 728.), (776., 777.)];

/// En del böjd längs en axel (lederna och näten i rigg-nystil.js): delen delas i band tvärs över axeln från p i riktningen d, och varje
/// band vrids vinkel(avståndet från p) radianer kring axeln, så att konturen löper utan skarv (banden överlappar 1,5 px). fran..till: där
/// böjen sker, steg: bandens höjd. bild(transform) ger delens bild. id: unikt i figuren (klippens namn).
#[allow(clippy::too_many_arguments)]
fn bojd<'a>(id: &str, bild: &dyn Fn(String) -> Svgr<'a>, p: (f64, f64), d: (f64, f64), fran: f64, till: f64, steg: f64, vinkel: &dyn Fn(f64) -> f64) -> Svgr<'a> {
    let v = (-d.0).atan2(d.1).to_degrees();   // ramen: axeln längs +y
    let inne = format!("rotate({}) translate({} {})", f1(-v), -p.0, -p.1);
    let band = |i: usize, a: f64, b: f64, m: String| -> Svgr<'a> {
        let kid = format!("{id}-{i}");
        fframes::svgr!(<g transform={m}><clipPath id={kid.clone()}><rect x="-1500" y={f1(a)} width="3000" height={f1(b - a)} /></clipPath>
            <g clip-path={format!("url(#{kid})")}>{bild(inne.clone())}</g></g>)
    };
    let mut ut = vec![band(0, -3000., fran + 1.5, String::new())];
    let (mut x, mut y, mut s) = (0., fran, fran);
    loop {
        let (nasta, sista) = ((s + steg).min(till), s >= till);
        let (si, co) = vinkel(if sista { s } else { (s + nasta) / 2. }).sin_cos();
        ut.push(band(ut.len(), s, if sista { 3000. } else { nasta + 1.5 }, format!("matrix({co:.5} {si:.5} {:.5} {co:.5} {:.3} {:.3})", -si, x + si * s, y - co * s)));
        if sista { break; }
        x -= si * (nasta - s); y += co * (nasta - s); s = nasta;
    }
    fframes::svgr!(<g transform={format!("translate({} {}) rotate({})", p.0, p.1, f1(v))}>{ut}</g>)
}

/// Spetsen efter roten (mjukt i rigg-nystil.js): en dämpad fjäder (1,6 Hz) följer huvudet genom de senaste 1,6 s av lage(t), och delens
/// egen vridning når spetsen 0,12 s senare. lage(t) → (ansikte, pose, [x, y]): det sista är figurens förflyttning i riggpx utöver posen
/// (ett hopp som scenen gör med figurens plats; y uppåt är minus, som lyft). Inget sparas mellan bilderna.
pub fn folj(lage: &dyn Fn(f64) -> (Ansikte, Pose, [f64; 2]), t: f64) -> Ny {
    const DT: f64 = 1. / 50.;
    const N: usize = 80;
    const M: usize = 16;
    const D: usize = 6;
    let w = 2. * std::f64::consts::PI * 1.6;
    let tak = |max: f64, x: f64| max * (x / max).tanh();
    let h: Vec<([f64; 2], [f64; 2], f64)> = (0..N + 2).map(|k| {
        let (f, p, q) = lage((t + (k as f64 - N as f64) * DT).max(0.));
        ([p.x + 10. * (p.luta + p.boj) + q[0], p.lyft + p.sank - 600. * (f.strack - 1. + p.strack) + q[1]], [f.oron[0] + p.oron[0], f.oron[1] + p.oron[1]], p.svans)
    }).collect();
    let (mut u, mut v, mut vikt, mut o, mut s) = ([0.; 2], [0.; 2], 0., [0.; 2], 0.);
    for k in 1..=N {
        for j in 0..2 {
            let a = ((h[k + 1].0[j] - 2. * h[k].0[j] + h[k - 1].0[j]) / (DT * DT)).clamp(-20000., 20000.);
            v[j] += (-w * w * u[j] - 1.4 * w * v[j] - a) * DT; u[j] += v[j] * DT;
        }
        if k > N - M {
            let g = (std::f64::consts::PI * ((N - k) as f64 + 0.5) / M as f64).sin();
            vikt += g;
            for i in 0..2 { o[i] += g * (tak(30., 0.6 * u[1] + (if i == 1 { 0.55 } else { -0.55 }) * u[0]) - 1.8 * (h[k].1[i] - h[k - D].1[i]).clamp(-14., 14.)); }
            s += g * (tak(28., -0.6 * u[1]) + 1.8 * (h[k].2 - h[k - D].2).clamp(-12., 12.));
        }
    }
    Ny { boj_ora: [o[0] / vikt, o[1] / vikt], boj_svans: s / vikt + 8. * (2.1 * t - 0.8).sin() }
}

/// Nya stilens uttryck (NYA i rigg-nystil.js): klurig, skeptisk, overraskad och mallig; andra namn är riggens egna.
/// ponytail: uttrakad och busig (tungan) är inte med.
pub fn ny_uttryck(r: &crate::rigg::Rigg, namn: &str) -> Ansikte {
    let mut f = r.neutral();
    match namn {
        "klurig" => { f.titt = [12., 1.]; f.lock = [0.34; 2]; f.bryn = 0.9; f.bryn_y = [3., -9.]; f.bryn_v2 = [-8., 6.]; f.kind = 1.; f.le = 0.85; f.le_bred = 0.78; f.le_x = 6.; f.sned = 8.; f.oron = [4., -6.]; }
        "skeptisk" => { f.titt = [-7., 1.]; f.lock = [0.42, 0.06]; f.bryn = 1.; f.bryn_y = [12., -17.]; f.bryn_v2 = [-18., 6.]; f.le = -0.1; f.le_bred = 0.55; f.le_x = 5.; f.sned = -7.; f.oron = [12., -3.]; }
        "overraskad" => { let oj = r.uttryck("forvanad").mun; f.ogon_s = [1.3, 1.26]; f.bryn = 1.; f.bryn_y = [-15.; 2]; f.kind = 0.7; f.streck = 0.; f.mun = [oj[0] * 1.5, oj[1] * 1.5, oj[2], oj[3]]; f.oron = [-13.; 2]; f.armar = [22.; 2]; f.strack = 1.02; }
        "mallig" => { f.glad = [1.; 2]; f.bryn = 0.9; f.bryn_y = [-6.; 2]; f.bryn_v = 8.; f.kind = 1.; f.le = 1.05; f.le_bred = 1.12; f.sned = 4.; f.oron = [-7.; 2]; }
        _ => return r.uttryck(namn),
    }
    f
}

/// Platserna där avsnittet lägger sina egna saker (boken.js: pannbandet och snötussen efter magen, skridskon i benets grupp,
/// snötussen i örats grupp, vanten i armens grupp). i: 0 vänster, 1 höger. Arm: alla fyra armkopiorna får samma sak.
#[derive(Clone, Copy)]
pub enum Plats { EfterMage, Ora(usize), Ben(usize), Arm(usize) }

/// Avsnittets saker på figuren: `lagg` ger det som läggs på en plats, `byt_ben[i]` döljer benets bild (skridskon ersätter den, som .del-bild i 072)
pub struct Tillagg<'t, 'a> { pub lagg: &'t dyn Fn(Plats) -> Svgr<'a>, pub byt_ben: [bool; 2] }

fn f1(x: f64) -> String { format!("{:.3}", x) }

/// Tillvalen i `rita_vb` (105). Standard = `rita`: VB, vita kanten 3 px i bild, ingen gång, ingen sak.
/// gang: p.gang och p.sving ritas som i uttryck.html (bakre armen framför kroppen, den främre tittar fram). Av i `rita`, så att de äldre filmerna inte ändras.
/// sak: i handen där posens hall är störst, i armens lager. ponytail: utan den vita kanten runt saken (sakIn), som är ca 1 px när sakens egen kant räcker.
pub struct Ritning<'s> { pub vb: (f64, f64, f64, f64), pub kant: f64, pub gang: bool, pub sak: Option<&'s Sak> }
impl Default for Ritning<'_> { fn default() -> Self { Self { vb: VB, kant: 3., gang: false, sak: None } } }

/// Figurens SVG i #kort:s viewBox. s: px i bild per riggpixel (vita kanten 3 px och boilen 2,5 px i bild räknas mot den, som
/// figurKort.textur), t: sekunder (brusbilden byts 6 gånger/s).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>) -> Svgr<'a> {
    rita_vb(ctx, f, p, s, t, tl, &Ritning::default())
}
/// `rita` med egen viewBox, kant, gång och en sak i handen
pub fn rita_vb<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>, o: &Ritning) -> Svgr<'a> {
    rita_alla(ctx, f, p, s, t, tl, o, None)
}
/// `rita_vb` i nya stilen (se `Ny`)
#[allow(clippy::too_many_arguments)]
pub fn rita_ny<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>, o: &Ritning, ny: &Ny) -> Svgr<'a> {
    rita_alla(ctx, f, p, s, t, tl, o, Some(ny))
}
/// Det som ligger inne i figurens <g> i uttryck.html (109): skuggan och kaninen i riggens ruta, utan <svg>, vit kant och line boil (dem lägger
/// den som anropar på). sist: något överst i figurens grupp (109:s spade). pre: framför namnen på klippen, så att de inte krockar med en annan figurs i samma bild.
pub fn rita_naken<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, pre: &str, sist: Svgr<'a>) -> Svgr<'a> {
    let (klipp, kanel) = delar(ctx, f, p, &Tillagg { lagg: &|_| Svgr::empty(), byt_ben: [false; 2] }, &Ritning::default(), None, pre, sist, None);
    let hojd = (-p.lyft / 220.).min(1.);
    fframes::svgr!(<g><defs>{klipp}</defs>
        <ellipse cx={f1(512. + p.x)} cy={FOTTER - 30.} rx={f1(300. * (1. - 0.4 * hojd))} ry="34" fill="#000" opacity={0.1 * (1. - 0.3 * hojd)} />
        {kanel}</g>)
}
/// klippen (till <defs>) och figurens grupp (.kanel), som rita_alla och rita_naken sätter ihop
#[allow(clippy::too_many_arguments)]
/// med: Some slår på delarna i v2/delar.rs (rita_med); None ritar som förut
#[allow(clippy::too_many_arguments)]
fn delar<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, tl: &Tillagg<'_, 'a>, o: &Ritning, ny: Option<&Ny>, pre: &str, sist: Svgr<'a>, med: Option<&v2::Tillagg<'_>>) -> (Svgr<'a>, Svgr<'a>) {
    let pa = med.is_some();
    let klader = med.and_then(|m| m.klad);
    let namn = "kanel";
    let tillagg = tl.lagg;
    let bild = |namn: &str, transform: String, opacity: f64| -> Svgr<'a> {
        match ctx.get_image(&format!("kanel-{namn}.png")) {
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
    let golv = if pa { motor::kropp(f, p, KROPP, FOTTER) } else { String::new() };
    let kanel = format!("{golv}translate({} {}) rotate({} 512 {FOTTER}){boj}", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 2. * r));
    // munnens mått, och borsten som leds av munnen: huvudets plats (mal) och handens (grepp) i figurens ruta
    let mcx = 512. + f.le_x;
    let bm = motor::borst_mal(p, mcx, f.mun);
    let mal = [512. + sx * (bm[0] + 36. * r - 512.), FOTTER + sy * (bm[1] + 4. * a - 10. * u - FOTTER) + sank];
    let grepp = motor::borst_grepp(&BORSTE, mal);

    // öronen: lutar med riktningen; ett öra som hänger utåt skjuts in mot huvudet
    let nara = |i: usize| (i == 0) == (sida < 0.);
    let aa = a * p.bada;   // armSida: riktning() används inte i böckerna
    let ora = |i: usize| -> Svgr<'a> {
        let rot = (if i == 1 { 1. } else { -1. }) * (f.oron[i] + p.oron[i]) + sida * a * (if nara(i) { 10. } else { 3. });
        let ut = (if i == 1 { rot } else { -rot }).max(0.);
        let tr = format!("{huvud_ora}{}", del(RIGG_ORA[i], rot, (if i == 1 { -0.9 } else { 0.9 }) * ut, lyft(RIGG_ORA[i].1) + a * (if nara(i) { -14. } else { 2. }) + 0.7 * ut, [1., 1.]));
        let fil = if i == 1 { "ear-r" } else { "ear-l" };
        let im = match ny.map(|n| n.boj_ora[i]).filter(|g| g.abs() > 0.05) {
            // mjukt öra: böjs i en jämn båge från en fjärdedel upp till spetsen (bojFn i rigg-mesh.js, start 0,25); vänstra örat utåt = moturs
            Some(g) => {
                let (pp, ss) = (RIGG_ORA[i], NY_ORA_SPETS[i]);
                let l = (ss.0 - pp.0).hypot(ss.1 - pp.1);
                let th = (if i == 1 { g } else { -g }).to_radians();
                let b = bojd(&format!("{pre}ora{i}"), &|tr| bild(fil, tr, 1.), pp, ((ss.0 - pp.0) / l, (ss.1 - pp.1) / l), 0.25 * l, l, 3., &|s| th * kl(0., 1., (s - 0.25 * l) / (0.75 * l)));
                fframes::svgr!(<g clip-path={format!("url(#{pre}orrot)")}>{b}</g>)
            }
            None => match ctx.get_image(&format!("kanel-{fil}.png")) { Some(im) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" clip-path={format!("url(#{pre}orrot)")} />), None => Svgr::empty() },
        };
        fframes::svgr!(<g transform={tr}>{im}{tillagg(Plats::Ora(i))}</g>)
    };

    // armarna: vila 8, uttryckets arm tonar bort när posens arm lyfts; bakom kroppen (0), framför (1) eller bara handen (2, klappen)
    let mut arm_tr = [String::new(), String::new()];
    let mut arm2_tr = [String::new(), String::new()];
    let (mut arm_op, mut arm2_op) = ([[0.; 3]; 2], [0.; 2]);
    let mut arm_lage = [(0., 0., 0.); 2];   // (grader, dx, dy) som del() fick: handens plats för saken
    for i in 0..2 {
        let sg = if i == 1 { -1. } else { 1. };
        let fa = NEUTRAL_ARMAR[i] + (f.armar[i] - NEUTRAL_ARMAR[i]) * (1. - p.armar[i].abs() / 30.).max(0.);
        let vinkel = sg * (fa + p.armar[i]);
        let y0 = lyft(RIGG_ARM[i].1) + 20. * p.fram[i] + p.arm_y;
        let klapp = if p.klapp != 0. { p.klapp } else { 70. * p.fram[i] };
        let dx = sg * (klapp + 200. * p.gom[i]);
        // borstarmen (vänster) följer borsten
        let (dx, y0) = if pa && i == 0 { motor::borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0) } else { (dx, y0) };
        arm_lage[i] = (vinkel, dx, y0);
        if o.gang && p.gang > 0. {   // gången: bakre armen framför kroppen ut över kanten, den främre tittar fram, de pendlar i otakt
            let (sd, g) = (if sida != 0. { sida } else { 1. }, p.gang);
            let bak = (i == 0) == (sd > 0.);
            let (tv, tdx, tdy) = if bak { (sd * (-18. + 14. * p.sving), sd * 55., 20.) } else { (sd * (-10. - 14. * p.sving), -sd * 60., 10.) };
            arm_lage[i] = (mix(vinkel, tv, g), mix(dx, tdx, g), y0 + tdy * g);
            arm_tr[i] = del(RIGG_ARM[i], arm_lage[i].0, arm_lage[i].1, arm_lage[i].2, [1., 1.]);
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
        for j in 0..3 { arm_op[i][j] = if vis == j { syns } else { 0. }; }
        arm2_op[i] = if nara(i) && aa > 0. { 1. } else { 0. };
    }
    // ansiktet glider med riktningen och blicken, magen följer 40 %
    let (fx, fy) = (36. * r, 4. * a - 10. * u);
    let drag_tr = format!("{huvud_drag}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));
    let kropp_tr = format!("translate(0 {}) translate(512 {FOTTER}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -FOTTER);
    // saken i handen (rita_med): kan flytta armen och byta dess kopia, så den räknas före armarna ritas
    let [hand_bak, hand_fram, hand_over] = match med {
        Some(m) => motor::sak(ctx, namn, m.sak, p, &HAND_SAK, FOTTER, &kanel, &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op),
        None => [Svgr::empty(), Svgr::empty(), Svgr::empty()],
    };
    // j: kopian som får en tröjärm (0 bak, 1 fram, 2 klapp; None för riktningsposens arm-l2/r2)
    let arm = |i: usize, fil: &str, tr: &String, op: f64, j: Option<usize>| -> Svgr<'a> {
        if op == 0. { return Svgr::empty(); }
        let im = bild(fil, String::new(), 1.);
        // op under 1 bara när en sak byter lager (rita_med)
        let armen: Svgr<'a> = if op == 1. { fframes::svgr!(<g transform={tr.clone()}>{im}{tillagg(Plats::Arm(i))}</g>) }
            else { fframes::svgr!(<g transform={tr.clone()} opacity={op}>{im}{tillagg(Plats::Arm(i))}</g>) };
        match j {
            Some(j) if klader.is_some() => { let arm_klad = motor::klad_arm(ctx, namn, klader, p, &HAND_SAK, i, j, &format!("kanel-{}.png", fil.trim_end_matches("-fram")), tr, op);
                fframes::svgr!(<g>{armen}{arm_klad}</g>) }
            _ => armen,
        }
    };
    let al = |i: usize| if i == 1 { "arm-r" } else { "arm-l" };
    // gångens bakre arm framför kroppen är den mjuka (-fram, roten tonad), så att den växer ur kroppen i stället för att hoppa fram med
    // vit kant (variant D, Sanna 2026-12-25; JS-sidan har kvar den hela armen). Saknar filmens media bilden ritas den hela armen som förut.
    let al_fram = |i: usize| -> &'static str {
        if !(o.gang && p.gang > 0.) { return al(i); }
        let (fil, bild) = if i == 1 { ("arm-r-fram", "kanel-arm-r-fram.png") } else { ("arm-l-fram", "kanel-arm-l-fram.png") };
        if ctx.get_image(bild).is_some() { fil } else { al(i) }
    };
    // saken i handen (sakRita, hall 1): handen ur armens läge, samma lager som armen
    let sak_i = if p.hall[1] > p.hall[0] { 1 } else { 0 };
    let sak = |fram: bool| -> Svgr<'a> {
        let Some(sak) = o.sak.filter(|_| p.hall[sak_i] > 0. && (arm_op[sak_i][0] < 0.5) == fram) else { return Svgr::empty() };
        let ((v, dx, dy), (ax, ay), (hx, hy)) = (arm_lage[sak_i], RIGG_ARM[sak_i], HAND[sak_i]);
        let (si, co) = v.to_radians().sin_cos();
        let (qx, qy) = (hx - ax, hy - ay);
        sak.svg(ctx, sak.transform((ax + (sx - 1.) * (ax - 512.) + dx + qx * co - qy * si, ay + dy + qx * si + qy * co), v, 0.))
    };

    // benen: bakom kroppen, eller framför (benFram)
    let ben_tr = |i: usize| if i == 0 { del(RIGG_BEN[0], p.ben[0], 0., sank + p.ben_y[0], [1., 1. + p.ben_s[0]]) }
        else { del(RIGG_BEN[1], -p.ben[1], 0., sank + p.ben_y[1], [1., 1. + p.ben_s[1]]) };
    let stovel = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        motor::klad_ben(ctx, namn, klader, p, HAND_SAK.kant, i, &ben_tr(i))
    };
    let ben = |i: usize, fram: bool| -> Svgr<'a> {
        if (p.ben_fram > 0.5) != fram { return Svgr::empty(); }
        let fil = if i == 1 { "leg-r" } else { "leg-l" };
        if ny.is_none() || tl.byt_ben[i] {
            let im = if tl.byt_ben[i] { Svgr::empty() } else { bild(fil, String::new(), 1.) };
            return fframes::svgr!(<g transform={ben_tr(i)}>{im}{tillagg(Plats::Ben(i))}</g>);
        }
        // nya stilen (rita i rigg-nystil.js): höften sjunker i en huk och knät viker sig, ett lyft ben böjs, och foten står platt mot golvet
        let (sg, (kna, ankel), (bx, by)) = (if i == 1 { -1. } else { 1. }, NY_BEN[i], RIGG_BEN[i]);
        const MK: f64 = 0.55;
        let sitter = mjuk((p.sank - 8.) / 30.);
        let lagt = kl(0., 1., (-p.ben_y[0] / 40.).max(-p.ben_y[1] / 40.));
        let lyfts = kl(0., 1., -p.ben_y[i] / 40.) * (1. - sitter) * (1. - 0.5 * kl(0., 1., -p.lyft / 40.));
        let kn = (kna[0] + kna[1]) / 2.;
        let (lar, vad) = ((kn - by).max(12.), (ankel[1] - kn).max(12.));
        let kp = (0.11 * vad).min(3.5) * (kl(0., 1., -p.strack / 0.11) * (1. - lagt)).powi(2);
        let dd = lar + vad - kp;
        let (t1, t2) = if kp > 0.01 { (((lar * lar + dd * dd - vad * vad) / (2. * lar * dd)).acos().to_degrees(), ((vad * vad + dd * dd - lar * lar) / (2. * vad * dd)).acos().to_degrees()) } else { (0., 0.) };
        let g = if p.gang > 0. { if r < 0. { 1. } else { -1. } } else { sg };
        let (extra, v_kna) = (sg * t1 + g * 12. * MK * lyfts, -sg * (t1 + t2) - g * 32. * MK * lyfts);
        let bas = if i == 1 { -p.ben[1] } else { p.ben[0] };
        let platt = -(bas + extra + v_kna + f.luta + p.luta + 2. * r);
        let v_ankel = if sitter > 0. { 0. } else { (platt * (1. - lyfts) + g * 14. * MK * lyfts).clamp(-14., 14.) };
        let tr = format!("translate(0 {}) {} rotate({} {bx} {by})", f1(kp), ben_tr(i), f1(extra));
        let im = if v_kna.abs() < 0.05 && v_ankel.abs() < 0.05 { bild(fil, String::new(), 1.) } else {
            let zon = |s: f64, [a, b]: [f64; 2]| { let u = kl(0., 1., (s - a) / (b - a)); 0.7 * u + 0.3 * mjuk(u) };
            bojd(&format!("{pre}ben{i}"), &|tr| bild(fil, tr, 1.), (bx, 0.), (0., 1.), kna[0].min(ankel[0]), kna[1].max(ankel[1]), 1., &|s| (v_kna * zon(s, kna) + v_ankel * zon(s, ankel)).to_radians())
        };
        fframes::svgr!(<g transform={tr}>{im}{tillagg(Plats::Ben(i))}</g>)
    };
    // svansen: mjuk i nya stilen, böjs från roten strax innanför kroppens kant (bojFn, start 0)
    let svans = || -> Svgr<'a> {
        if v2::tal(&p.ovrigt, "utanSvans") > 0.5 { return Svgr::empty(); }
        let tr = del(RIGG_SVANS, p.svans, 0., lyft(741.), [1., 1.]);
        let Some(b) = ny.map(|n| n.boj_svans).filter(|b| b.abs() > 0.05) else { return bild("tail", tr, 1.) };
        let (pp, ss) = (NY_SVANS[0], NY_SVANS[1]);
        let l = (ss.0 - pp.0).hypot(ss.1 - pp.1);
        fframes::svgr!(<g transform={tr}>{bojd(&format!("{pre}svans"), &|tr| bild("tail", tr, 1.), pp, ((ss.0 - pp.0) / l, (ss.1 - pp.1) / l), 0., l, 3., &|s| -b.to_radians() * kl(0., 1., s / l))}</g>)
    };

    // ögonen: kawaii blandar mot de stora ögonen; glada ögon plattas till ett streck och bågen växer ur det
    let kw = f.kawaii;
    let stora = kw > 0.5;
    let os = mix2([1., 1.], KAWAII_SKALA, kw);
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = mix2(OGON[i], KAWAII_OGON[i], kw);
        let dy = f.ogon_y - 4. * u;
        let gl = f.glad[i];
        let pl = if gl < 0.5 { 1. - 0.88 * mjuk(gl / 0.5) } else { 0.12 };
        let bage = if gl < 0.5 { 0. } else { 0.15 + 0.85 * mjuk((gl - 0.5) / 0.5) };
        let ly = -26. + f.lock[i] * 40.;
        let w = 17. * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0] * os[0]), f1(f.ogon_s[1] * pl * os[1]));
        let oga_op = (if gl < 0.5 { 1. } else { 0. }) * (1. - f.sov);
        let sov_tr = format!("translate({} {}) scale({})", f1(x), f1(y + dy), if stora { "1.3 1.15" } else { "1" });
        let glad_tr = format!("translate({} {}) scale({} {})", f1(x), f1(y + dy), if stora { 1.25 } else { 1. }, f1(bage));
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - (52. + 14. * kw) + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("{pre}lock-{i}");
        let url = format!("url(#{pre}lock-{i})");
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={oga_op}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="17" ry="25" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - kw} />
                    <g opacity={kw}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
            </g>
            <path d="M-20 6 Q0 -18 20 6" transform={glad_tr} opacity={if gl < 0.5 { 0. } else { 1. }} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-19 -2 Q0 14 19 -2" transform={sov_tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 3 Q0 -6 16 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = (0..2).map(|i| { let [x, y] = mix2(KINDER[i], KAWAII_KINDER[i], kw);
        fframes::svgr!(<ellipse cx={x} cy={y} rx="30" ry="18" fill={KIND} opacity={f.kind} />) }).collect();

    // munnen: strecket mellan nosen och munnen, leendet och den öppna munnen; nosfläcken växer med gapet
    let (cx, b, le) = (512. + f.le_x, f.le_bred, f.le);
    let ey = 456. - 4. * le;
    let [rx, ry, d, my] = f.mun;
    let oppen = kl(0., 1., rx / 30.);
    let mun_topp = my - ry * (1. - d);
    let nos_d = format!("M512 {} L{} {}", f1(mix(440., 447., oppen)), f1(cx), f1(mix(446. + 8. * f.streck, (mun_topp - 3.).max(448.), oppen)));
    // sned (nya stilen): munnen dras på sned, + = höger mungipa upp
    let sn = f.sned;
    let le_d = format!("M{} {} Q{} {} {} 454 Q{} {} {} {}", f1(cx - 28. * b), f1(ey + sn), f1(cx - 14. * b), f1(454. + 14. * le + 0.5 * sn), f1(cx), f1(cx + 14. * b), f1(454. + 14. * le - 0.5 * sn), f1(cx + 28. * b), f1(ey - sn));
    let le_op = f.streck * (1. - kl(0., 1., (rx - 4.) / 10.));   // tandmunRita: leendet försvinner när munnen öppnas
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {my} C{} {} {} {} {} {my} C{} {} {} {} {} {my}Z", f1(cx - rx), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx));
    let vaxt = kl(0., 1., (my + ry - 495.) / 30.);
    let nosvaxt = format!("translate(512 393) scale({} {}) translate(-512 -393)", f1(1. + 0.2 * vaxt), f1(1. + 0.34 * vaxt));

    // delarna (rita_med): tandmunnen, borsten, tårarna och tungan
    let munfarg = if pa { motor::mun_farg(f, MUNRGB) } else { MUNFARG.to_string() };
    let tandmun = if pa { motor::tandmun(namn, f, mcx, f.mun, &mun_d, Some("#b8545e"), [Tand::Rund, Tand::Lang, Tand::Lang, Tand::Rund]) } else { Svgr::empty() };
    let borsten = if pa { motor::borste(ctx, &BORSTE, p, grepp, mal) } else { Svgr::empty() };
    let kanslor = if pa {
        // leendets ruta (för tungan när munnen är stängd): bågens y går från ey till 454, kontrollen i cy
        let (a0, c) = (ey - 454., 14. * le);
        let y = |t: f64| a0 * (1. - t) * (1. - t) + 2. * c * t * (1. - t);
        let ys = [a0, 0., y(if a0 != 2. * c { kl(0., 1., (a0 - c) / (a0 - 2. * c)) } else { 0. })];
        let le_y = 454. + (ys.iter().cloned().fold(f64::MAX, f64::min) + ys.iter().cloned().fold(f64::MIN, f64::max)) / 2.;
        motor::kanslor(f, OGON, KINDER, 25., motor::tunga(f, motor::mun_punkt(mcx, f.mun, le_y, 28. * b)))
    } else { Svgr::empty() };
    let troja = motor::klad_troja(ctx, namn, klader, p, HAND_SAK.kant, "kanel-body-tom.png");

    // klappgnistan: fyra kritstreck ut från händerna i 0,25 s efter varje klapp
    let gn = p.gnista;
    let gnistor: Vec<Svgr<'a>> = if gn > 0. && gn < 1. {
        let (gx, gy) = ((RIGG_ARM[0].0 + RIGG_ARM[1].0) / 2., lyft(RIGG_ARM[0].1) + RIGG_ARM[0].1 + 20. + p.arm_y - 36.);
        [-172f64, -142., -38., -8.].iter().flat_map(|v| {
            let v = v.to_radians();
            let r0 = 52. + 22. * gn;
            let r1 = r0 + 22. * (0.5 + 0.5 * (std::f64::consts::PI * (2. * gn).min(1.)).sin());
            let dd = format!("M{} {} L{} {}", f1(gx + r0 * v.cos()), f1(gy + r0 * v.sin()), f1(gx + r1 * v.cos()), f1(gy + r1 * v.sin()));
            let op = (3. * (std::f64::consts::PI * gn).sin()).min(1.);
            [fframes::svgr!(<path d={dd.clone()} fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity={op} />),
             fframes::svgr!(<path d={dd} fill="none" stroke="#7a4a32" stroke-width="9" stroke-linecap="round" opacity={op} />)]
        }).collect()
    } else { vec![] };

    let mage_tr = format!("translate({} {})", f1(0.4 * fx), f1(0.4 * fy));
    let no = if ny.is_some() { 1. } else { 0. };   // nya stilen: nosfläckens två halvor överlappar 1 px, annars syns en hårfin skarv
    (fframes::svgr!(<g>
            <clipPath id={format!("{pre}orrot")}><rect width="1024" height="308" /></clipPath>
            <clipPath id={format!("{pre}nosinre")}><rect x={470. - no} y={412. - no} width={84. + 2. * no} height={68. + 2. * no} /></clipPath>
            <clipPath id={format!("{pre}nosyttre")}><path d="M0 0H1024V1024H0Z M480 412h58v40h-58Z" clip-rule="evenodd" /></clipPath>
        </g>),
        fframes::svgr!(<g transform={kanel}>
            {ora(0)}{ora(1)}
            {svans()}
            {ben(0, false)}{stovel(0, false)}{ben(1, false)}{stovel(1, false)}
            {arm(0, "arm-l", &arm2_tr[0], arm2_op[0], None)}{arm(1, "arm-r", &arm2_tr[1], arm2_op[1], None)}
            {sak(false)}{hand_bak}
            {arm(0, al(0), &arm_tr[0], arm_op[0][0], Some(0))}{arm(1, al(1), &arm_tr[1], arm_op[1][0], Some(0))}
            <g transform={kropp_tr}>
                {bild("body-tom", String::new(), 1.)}
                {bild("mage", mage_tr, 1.)}
                {tillagg(Plats::EfterMage)}
                <g transform={drag_tr}>
                    <g clip-path={format!("url(#{pre}nosinre)")}>{bild("nos", String::new(), 1.)}</g>
                    <g clip-path={format!("url(#{pre}nosyttre)")}>{bild("nos", nosvaxt, 1.)}</g>
                    <path d="M492.8 425.3 Q486.0 416.0 499.5 416.0 L517.5 416.0 Q531.0 416.0 524.2 425.3 L515.2 437.7 Q508.5 447.0 501.8 437.7 Z"
                        fill="#f98ca7" stroke="#b47377" stroke-width="2.5" stroke-linejoin="round" />
                    {kinder}
                    {ogon}
                    <path d={mun_d.clone()} fill={munfarg} />
                    {tandmun}
                    <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round">
                        <path d={nos_d} stroke-width={mix(5., 4., oppen)} opacity={mix(1., 0.55, oppen)} />
                        <path d={le_d} opacity={le_op} />
                    </g>
                    {kanslor}
                </g>
                {troja}
            </g>
            {borsten}
            {ben(0, true)}{stovel(0, true)}{ben(1, true)}{stovel(1, true)}
            {sak(true)}{hand_fram}
            {arm(0, al_fram(0), &arm_tr[0], arm_op[0][1], Some(1))}{arm(1, al_fram(1), &arm_tr[1], arm_op[1][1], Some(1))}
            {arm(0, "arm-l-klapp", &arm_tr[0], arm_op[0][2], Some(2))}{arm(1, "arm-r-klapp", &arm_tr[1], arm_op[1][2], Some(2))}
            {gnistor}
            {sist}
            {hand_over}
        </g>))
}
/// Figuren med de delade delarna och gången, utan avsnittets egna tillägg (v2:s vita kant och filterruta)
pub fn rita_med<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: v2::Vb, till: &v2::Tillagg<'_>) -> Svgr<'a> {
    let lagg = |_: Plats| -> Svgr<'a> { Svgr::empty() };
    let o = Ritning { vb, gang: true, ..Default::default() };
    let (klipp, kanel) = delar(ctx, f, p, &Tillagg { lagg: &lagg, byt_ben: [false; 2] }, &o, None, "kanel-", Svgr::empty(), Some(till));
    v2::ram("kanel", vb, s, t, fframes::svgr!(<g><defs>{klipp}</defs>{kanel}</g>))
}
#[allow(clippy::too_many_arguments)]
fn rita_alla<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, tl: &Tillagg<'_, 'a>, o: &Ritning, ny: Option<&Ny>) -> Svgr<'a> {
    let (klipp, kanel) = delar(ctx, f, p, tl, o, ny, "", Svgr::empty(), None);
    // vita kanten (verktyg/kant.js, grundkanten 3 px i bild) och line boil (2,5 px i bild, ny brusbild 6 gånger/s), som figurKort.textur
    let ru = o.kant / s;
    let seed = (t * 6.).floor() as i64 % 50 + 1;
    let vb = o.vb;
    let (rx0, rw) = if vb == VB { (-400., 2000.) } else { (vb.0 - 100., vb.2 + 276.) };   // filtrens ruta
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {} {}", vb.0, vb.1, vb.2, vb.3)} width={vb.2} height={vb.3}>
        <defs>
            <filter id="boil" filterUnits="userSpaceOnUse" x={rx0} y="-400" width={rw} height="1800">
                <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                <feDisplacementMap in="SourceGraphic" scale={f1(2.5 / s)} />
            </filter>
            <filter id="kant" filterUnits="userSpaceOnUse" x={rx0} y="-400" width={rw} height="1800" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius={f1(ru)} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s)} numOctaves="2" seed="8" result="b" />
                <feDisplacementMap in="d" in2="b" scale={f1(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s)} numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                <feComposite in="kk" in2="dd" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            {klipp}
        </defs>
        <g filter="url(#boil)"><g filter="url(#kant)">{kanel}</g></g>
    </svg>)
}
