//! Riggprovet ritat: papperet, golvlinjen, sakerna, figurerna, tassarna ovanpå sakerna, skum och vatten. Talen kommer ur rorelser.rs.
//! LAGE=val ger valbilden (badkar och handduk), LAGE=marke de nio bilderna till klistermärkena (ruta 0–8), annars provfilmen.
use crate::rorelser::{self as r, *};
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::{kanel, ljud::{self, Ljud}, rigg::{kl, mix}, v2};
use std::f64::consts::PI;

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
const PAPPER: &str = "#FAF8F2";
const LINJE: &str = "#D9CDB6";

type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;
/// tiden (brusbilden) och kamerans zoom, som kant och line boil räknas mot
#[derive(Clone, Copy)] struct Tz { t: f64, z: f64 }

fn f1(x: f64) -> String { format!("{x:.1}") }
/// något i egna px med matrisen m till världen, med vit kant (3 px i bild utöver bildens egen 1 %) och line boil. s: m:s skala
fn ram<'a>(id: &str, m: M, s: f64, k: Tz, w: f64, h: f64, inne: S<'a>) -> S<'a> {
    let vb = (-160., -160., w + 320., h + 320.);
    svgr!(<g transform={svg(mul(m, fl(vb.0, vb.1)))}>{v2::ram(id, vb, s * k.z, k.t, inne)}</g>)
}
fn bild<'a>(ctx: C<'_, 'a, '_>, fil: &str) -> S<'a> {
    match ctx.get_image(fil) { Some(im) => svgr!(<image href={im.href()} width={im.metadata.width as f64} height={im.metadata.height as f64} />), None => { eprintln!("bilden saknas: {fil}"); Svgr::empty() } }
}
fn matt(ctx: C<'_, '_, '_>, fil: &str) -> P2 { ctx.get_image(fil).map_or([100., 100.], |im| [im.metadata.width as f64, im.metadata.height as f64]) }
/// en sak ur media/: matrisen m från bildens px till världen
fn sak<'a>(ctx: C<'_, 'a, '_>, fil: &str, m: M, s: f64, k: Tz) -> S<'a> { let [w, h] = matt(ctx, fil); ram(fil.trim_end_matches(".png"), m, s, k, w, h, bild(ctx, fil)) }
/// bildens punkt p i världens q, vriden v grader
fn vid(p: P2, q: P2, v: f64, s: f64) -> M { mul(mul(mul(fl(q[0], q[1]), vr(v)), sk(s, s)), fl(-p[0], -p[1])) }

// ---- figurerna ----
/// Figuren med riggens egna armar där scenen inte ritar dem. ny: hur öronen och svansen följer efter
fn figur<'a>(ctx: C<'_, 'a, '_>, q: &Fig, folj: kanel::Ny, k: Tz, pa_ora: &dyn Fn(usize) -> S<'a>) -> S<'a> {
    let mut p = q.p.clone();
    // en tass som scenen ritar: riggens egen arm göms (hand 1 och fram 1 utan -klapp-bild i media/)
    p.hand = 1.;
    for i in 0..2 { p.fram[i] = if q.hand[i].k > 0. { 1. } else { 0. }; }
    let vb = v2::VB;
    let inne = if q.gris { v2::greta::rita(ctx, &q.f, &p, K * k.z, k.t, vb) } else {
        let ny = kanel::Ny { boj_ora: [folj.boj_ora[0] + q.vat[0], folj.boj_ora[1] + q.vat[1]], ..folj };
        kanel::rita_ny(ctx, &q.f, &p, K * k.z, k.t, &kanel::Tillagg { lagg: &|pl| match pl { kanel::Plats::Ora(i) => pa_ora(i), _ => Svgr::empty() }, byt_ben: [false; 2] },
            &kanel::Ritning { vb, gang: true, ..Default::default() }, &ny)
    };
    svgr!(<g>{armar(ctx, q, k, false)}<g transform={svg(mul(q.plats(), fl(vb.0, vb.1)))}>{inne}</g></g>)
}
/// Armarna som scenen styr, en hel arm i taget. Bakom kroppen ligger armen med hel rot, framför samma arm med tonad rot (-fram): det som är
/// utanför kroppen sitter fast i axeln och det som är framför smälter in i pälsen.
fn armar<'a>(ctx: C<'_, 'a, '_>, q: &Fig, k: Tz, fram: bool) -> S<'a> {
    let h = &q.rigg().d["HAND"];
    let delar: Vec<S<'a>> = (0..2).filter(|i| q.hand[*i].k > 0.).map(|i| {
        let (n, pos) = (if i == 1 { "r" } else { "l" }, q.tass(i));
        let hp = if h.is_null() { GRIS_HAND[i] } else { [h[n][0].as_f64().unwrap(), h[n][1].as_f64().unwrap()] };
        let fil = match (q.gris, fram) { (true, true) => format!("gris-tass-{n}.png"), (true, false) => format!("greta-arm-{n}.png"), (_, true) => format!("kanel-arm-{n}-fram.png"), _ => format!("kanel-arm-{n}.png") };
        // pekar armen inåt skulle rotens ände sticka ut vid sidan: då glider den hela armen in bakom kroppen
        let (c, sg) = (q.hand[i].rikt.to_radians().cos(), if i == 0 { 1. } else { -1. });
        // roten går 188 px bakåt från tassens mitt; så långt utanför kroppens ellips (30 px innanför kanten) når den
        let ([cx, cy, rx, ry], sn) = (q.rigg().kropp, q.hand[i].rikt.to_radians().sin());
        let bredd = rx * (1. - ((pos.0[1] + 188. * sn - cy) / ry).powi(2)).max(0.).sqrt() - 30.;
        let ute = (sg * (cx - pos.0[0]) + 188. * c - bredd).max(0.);
        let in_ = if fram { 0. } else { sg * ute * q.hand[i].k * e(c, 0., 0.6) };
        svgr!(<g transform={svg(vid(hp, [pos.0[0] + in_, pos.0[1]], pos.1, 1.))}>{bild(ctx, &fil)}</g>)
    }).collect();
    if delar.is_empty() { return Svgr::empty(); }
    let (vb, s) = (v2::VB, K * k.z);
    let id = match (q.gris, fram) { (true, true) => "gf", (true, false) => "gb", (_, true) => "kf", _ => "kb" };
    let inne = svgr!(<g transform={svg(q.grupp())}>{delar}</g>);
    if !fram { return svgr!(<g transform={svg(mul(q.plats(), fl(vb.0, vb.1)))}>{v2::ram(id, vb, s, k.t, inne)}</g>); }
    let (bid, url) = (format!("{id}-boil"), format!("url(#{id}-boil)"));
    svgr!(<g transform={svg(q.plats())}><filter id={bid} filterUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={(k.t * 6.).floor() as i64 % 50 + 1} /><feDisplacementMap in="SourceGraphic" scale={2.5 / s} /></filter>
        <g filter={url}>{inne}</g></g>)
}
fn tassar<'a>(ctx: C<'_, 'a, '_>, q: &Fig, k: Tz) -> S<'a> { armar(ctx, q, k, true) }
/// nallen: bilden saknar ansikte, det ritas här (som i 105). blund 0–1
fn nalle<'a>(ctx: C<'_, 'a, '_>, m: M, s: f64, blund: f64, k: Tz) -> S<'a> {
    let ogon: Vec<S<'a>> = [352., 498.].iter().map(|x| if blund > 0.5 { svgr!(<path d={format!("M{} 246 Q{x} 268 {} 246", x - 24., x + 24.)} fill="none" stroke="#140c08" stroke-width="9" stroke-linecap="round" />) }
        else { svgr!(<g><ellipse cx={*x} cy="246" rx="20" ry={f1(27. * (1. - 1.6 * blund))} fill="#140c08" /><circle cx={x - 6.} cy="236" r={f1(7.5 * (1. - 1.6 * blund))} fill="#fff" /></g>) }).collect();
    ram("nalle", m, s, k, 848., 856., svgr!(<g>{bild(ctx, "nalle-v2-ljus-tunn.png")}
        <ellipse cx="425" cy="314" rx="70" ry="52" fill="#F1DFC1" /><ellipse cx="425" cy="300" rx="20" ry="14" fill="#3a1d12" />
        <path d="M425 312 V326 M403 332 Q414 344 425 334 Q436 344 447 332" fill="none" stroke="#3a2a22" stroke-width="6" stroke-linecap="round" />
        <ellipse cx="306" cy="304" rx="28" ry="17" fill="#ec8f96" opacity="0.8" /><ellipse cx="544" cy="304" rx="28" ry="17" fill="#ec8f96" opacity="0.8" />
        {ogon}</g>))
}

// ---- skum, vatten, glimtar ----
/// en tuss skum (041): fem cirklar, ljusblå kontur
fn tuss<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    if r < 0.8 { return Svgr::empty(); }
    let c = [(0., 0., 1.), (-0.8, 0.25, 0.7), (0.8, 0.2, 0.75), (-0.35, -0.55, 0.65), (0.4, -0.5, 0.6)];
    let ring: Vec<S<'a>> = c.iter().map(|(a, b, q)| svgr!(<circle cx={f1(x + a * r)} cy={f1(y + b * r)} r={f1(q * r + 0.07 * r + 1.)} fill="#c4dfea" />)).collect();
    let vit: Vec<S<'a>> = c.iter().map(|(a, b, q)| svgr!(<circle cx={f1(x + a * r)} cy={f1(y + b * r)} r={f1(q * r)} fill="#fff" />)).collect();
    svgr!(<g>{ring}{vit}</g>)
}
fn droppe<'a>(x: f64, y: f64, s: f64, op: f64) -> S<'a> {
    svgr!(<path d={format!("M{} {} Q{} {} {} {} Q{} {} {} {} Q{} {} {} {}Z", f1(x), f1(y - 14. * s), f1(x + 9. * s), f1(y), f1(x), f1(y + 7. * s), f1(x), f1(y + 7. * s), f1(x), f1(y + 7. * s), f1(x - 9. * s), f1(y), f1(x), f1(y - 14. * s))} fill="#9fd4ee" stroke="#fff" stroke-width="2.5" opacity={op} />)
}
/// droppar som flyger i en båge: (x, y, vx, vy, tid)
fn droppar<'a>(l: &[(f64, f64, f64, f64, f64)], s: f64, golv: f64) -> Vec<S<'a>> {
    l.iter().enumerate().filter_map(|(i, &(x, y, vx, vy, t0))| {
        let u = s - t0;
        let ny = y + vy * u + 550. * u * u;
        (u > 0. && u < 1.2 && ny < golv).then(|| droppe(x + vx * u, ny, 1. + 0.3 * (i as f64 * 1.7).sin(), kl(0., 1., u / 0.06)))
    }).collect()
}
fn glimt<'a>(x: f64, y: f64, r: f64, v: f64) -> S<'a> {
    if r < 0.5 { return Svgr::empty(); }
    svgr!(<path transform={format!("translate({} {}) rotate({}) scale({})", f1(x), f1(y), f1(v), f1(r))} d="M0 -1 L0.2 -0.2 L1 0 L0.2 0.2 L0 1 L-0.2 0.2 L-1 0 L-0.2 -0.2Z" fill="#fff0a8" stroke="#e6b422" stroke-width="0.09" stroke-linejoin="round" />)
}
/// kranens stråle och ringarna där den träffar
fn strale<'a>([x, y]: P2, y1: f64, k: f64, s: f64) -> S<'a> {
    if k <= 0. { return Svgr::empty(); }
    let (a, b) = (y + 4., mix(y + 4., y1, k));
    let w = 7.;
    let streck: Vec<S<'a>> = (0..3).map(|i| { let u = (s * 2.2 + i as f64 / 3.).fract(); let q = mix(a, b, u); svgr!(<path d={format!("M{} {} V{}", f1(x - 3. + 3. * i as f64), f1(q), f1((q + 12.).min(b)))} stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.85" />) }).collect();
    svgr!(<g><path d={format!("M{} {} L{} {} Q{} {} {} {} L{} {}Z", f1(x - w), f1(a), f1(x - w - 1.5), f1(b), f1(x), f1(b + 8.), f1(x + w + 1.5), f1(b), f1(x + w), f1(a))} fill="#a9dcf0" opacity="0.92" />{streck}</g>)
}
/// handfatets kran i kod (bildens egen togs bort: den var kantig, som i 023), i bildens px men högre
fn kran<'a>(k: Tz, id: &str) -> S<'a> {
    let d = "M698 176 L698 -40 C698 -84 672 -100 648 -100 C622 -100 602 -84 602 -56 L602 -22";
    ram(id, r::vid_hf(), HF, k, 802., 775., svgr!(<g fill="none" stroke-linecap="butt" stroke-linejoin="round">
        <path d={d} stroke="#8d989e" stroke-width="38" /><path d={d} stroke="#c8d1d6" stroke-width="30" /><path d={d} stroke="#e6ecef" stroke-width="9" transform="translate(-5 0)" />
        <rect x="578" y="-26" width="48" height="16" rx="6" fill="#a9b4ba" stroke="none" />
        <circle cx="654" cy="152" r="25" fill="#e8705a" stroke="none" /><circle cx="742" cy="152" r="25" fill="#8fc4e6" stroke="none" /><rect x="666" y="160" width="64" height="22" rx="9" fill="#a9b4ba" stroke="none" /></g>))
}
fn handfat<'a>(ctx: C<'_, 'a, '_>, k: Tz) -> S<'a> { sak(ctx, "handfatet-utan-kran.png", r::vid_hf(), HF, k) }
const KAR: &str = "badkar-bla-kran-tunn.png";
fn kar<'a>(ctx: C<'_, 'a, '_>, k: Tz) -> S<'a> { sak(ctx, KAR, vid([522., 660.], [TX, MARK], 0., TS), TS, k) }
/// skummet längs badkarets kant, vag: hur mycket det guppar
fn kantskum<'a>(m: f64, s: f64, vag: f64, fram: bool) -> Vec<S<'a>> {
    (0..12).map(|i| { let q = i as f64; let x = TX - 292. + 37. * q;
        let r = (17. + 13. * (2.3 * q + if fram { 0. } else { 1.1 }).sin().abs()) * m;
        tuss(x + if fram { 0. } else { 16. }, KANT - if fram { 2. } else { 14. } - 0.3 * r + 2.5 * sv(0.5, s + 0.23 * q) - 7. * vag * sv(1.6, s + 0.31 * q), r) }).collect()
}
fn duk<'a>(ctx: C<'_, 'a, '_>, (q, _, h, slap): (P2, f64, f64, f64), k: Tz) -> S<'a> {
    let m = mul(mul(mul(fl(q[0], q[1]), [1., 0., -slap.to_radians().tan(), 1., 0., 0.]), sk(HS * (1. + 0.25 * (1. - h)), HS * h)), fl(-269., -90.));
    sak(ctx, "handduk-rutig-utan-knopp-tunn.png", m, HS, k)
}
fn anka<'a>(ctx: C<'_, 'a, '_>, q: P2, v: f64, b: f64, k: Tz) -> S<'a> {
    let s = 0.175;
    sak(ctx, "badanka.png", mul(mul(mul(fl(q[0], q[1]), vr(v)), sk(s * (1. + b), s * (1. - b))), fl(-370., -650.)), s, k)
}

// ---- klippen ----
/// kameran: mitten och zoomen (raka klipp, ingen åkning). Badet har två bilder: hela hoppet, och nära när kaninen är i.
fn kam(n: usize, s: f64) -> [f64; 3] {
    let (hopp, nara) = ([-60., 402., 0.98], [100., 470., 1.6]);
    match n { 0 | 5 => [HX, 560., 1.3], 1 => [-60., 560., 1.3], 2 => if s < NARA[0] { hopp } else { nara }, 3 => if s < NARA[1] { nara } else { hopp }, 4 => [-130., 545., 1.2], 6 => [60., 545., 1.2], 7 => [190., 520., 1.25], 8 => [0., 520., 1.05], _ => [0., 455., 1.] }
}
fn klippet<'a>(ctx: C<'_, 'a, '_>, n: usize, s: f64, k: Tz) -> Vec<S<'a>> {
    let q = r::fig(n, s);
    // öronens och svansens mjuka spetsar följer efter figurens egen rörelse
    let folj = if n == 7 { Default::default() } else { kanel::folj(&|u| { let g = r::fig(n, u); (g.f.clone(), g.p.clone(), [(g.x - q.x) / K, (g.y - q.y) / K]) }, s) };
    let folj = kanel::Ny { boj_ora: folj.boj_ora.map(|b| b * (1. - q.ligg)), boj_svans: folj.boj_svans * (1. - q.ligg) };
    let utan = |_: usize| Svgr::empty();
    let mut l: Vec<S<'a>> = vec![];
    match n {
        0 => {
            l.push(figur(ctx, &q, folj, k, &utan));
            let vat = e(s, 0.35, 0.6) * (1. - e(s, 4.75, 4.95));
            if vat > 0. { l.extend((0..4).map(|i| { let u = (s * 1.9 + i as f64 * 0.27).fract(); let sg = if i % 2 == 0 { -1. } else { 1. }; droppe(PIP[0] + sg * 30. * u, LAPP + 4. - 60. * u + 78. * u * u, 0.6, vat * (1. - u)) })); }
            l.push(tassar(ctx, &q, k));
            l.push(handfat(ctx, k));   // kaninen står bakom: tassarna är ovanför handfatet, armarna bakom kanten
            l.push(strale(PIP, mix(LAPP + 8., LAPP - 52., e(s, 3.6, 3.95) * (1. - e(s, 4.9, 5.1))), vat, s));
            l.push(kran(k, "kran"));
            let m = r::tvatt_skum(s);
            let h = [0, 1].map(|i| q.varld(q.tass(i).0));
            let mitt = [(h[0][0] + h[1][0]) / 2., (h[0][1] + h[1][1]) / 2. + 14.];
            for (i, (dx, dy, r)) in [(-34., -6., 17.), (34., -8., 18.), (0., -20., 20.), (-14., 12., 15.), (18., 12., 16.)].into_iter().enumerate() { l.push(tuss(mitt[0] + dx, mitt[1] + dy + 1.5 * sv(1.7, s + 0.2 * i as f64), r * m)); }
            l.push(tuss(HX - 110., LAPP + 2., 20. * e(s, 2.2, 3.4))); l.push(tuss(HX - 60., LAPP + 4., 14. * e(s, 2.6, 3.6)));
            for (i, h) in h.iter().enumerate() { for j in 0..2 { let u = e(s, 5.6 + 0.12 * (i + 2 * j) as f64, 5.9 + 0.12 * (i + 2 * j) as f64) * (1. - e(s, 6.8, 7.1)); let sg = if i == 0 { -1. } else { 1. };
                l.push(glimt(h[0] + sg * (46. - 60. * j as f64), h[1] - 34. - 24. * j as f64, (17. - 5. * j as f64) * u * (1. + 0.15 * sv(1.3, s + j as f64)), 12. * sv(0.4, s))); } }
        }
        1 => {
            l.push(sak(ctx, "pall-tunn.png", mul(fl(PALL.1[0], PALL.1[1]), sk(PALL.0, PALL.0)), PALL.0, k));
            l.push(figur(ctx, &q, folj, k, &utan));
            let (b, v, _, tom) = r::flaska(s);
            let yta = 405. + 405. * tom;
            let inne = svgr!(<g>{bild(ctx, "vallingflaska-v1.png")}
                <clipPath id="glaset"><path d="M44 388 H452 V760 Q452 818 392 818 H104 Q44 818 44 760Z" /></clipPath>
                {if tom > 0. { svgr!(<g clip-path="url(#glaset)"><path d={format!("M30 380 H470 V{} Q360 {} 248 {} Q130 {} 30 {}Z", f1(yta + 8.), f1(yta - 14.), f1(yta + 6.), f1(yta + 22.), f1(yta + 4.))} fill="#E0EEF1" /></g>) } else { Svgr::empty() }}</g>);
            l.push(ram("flaskan", vid([248., 855.], b, v, FS), FS, k, 496., 857., inne));
            l.push(tassar(ctx, &q, k));
        }
        2 | 3 => {
            let (m, huvud) = if n == 2 { r::bad_skum(s) } else { (1., 0.) };
            let vag = if n == 2 { stund(s, 1.9, 3.2, 0.3) + 0.6 * stund(s, 5.1, 6.4, 0.3) } else { SLAG.iter().map(|(t, _)| stund(s, *t, t + 0.6, 0.2)).sum::<f64>().min(1.) + stund(s, 6.4, 7.4, 0.3) };
            l.extend(kantskum(m * 0.9, s, vag, false));
            let kan = figur(ctx, &q, folj, k, &|i| if huvud > 0. && i == 1 { svgr!(<g>{tuss(700., 78., 34. * huvud)}{tuss(664., 120., 22. * huvud)}</g>) } else { Svgr::empty() });
            // över badkaret syns bara det som är ovanför kanten (fötterna är över den när de passerar änden)
            l.push(if q.x > TX - 500. * TS { svgr!(<g><clipPath id="vattnet"><rect x="-1200" y="-900" width="2600" height={KANT + 30. + 900.} /></clipPath><g clip-path="url(#vattnet)">{kan}</g></g>) } else { kan });
            let ank = if n == 3 { Some(r::ankan(s)) } else { None };
            if huvud > 0. { let h = |x: f64, y: f64| q.varld([x, y + q.lyft(y)]); let (a, b, c) = (h(505., 214.), h(430., 236.), h(575., 240.)); l.push(tuss(b[0], b[1], 19. * huvud)); l.push(tuss(c[0], c[1], 17. * huvud)); l.push(tuss(a[0], a[1], 27. * huvud)); }
            l.push(kar(ctx, k));
            l.extend(kantskum(m, s, vag, true));
            l.push(tassar(ctx, &q, k));
            match ank {
                // Ankan guppar framför tassen och armen (armen går bakom ankan), nersänkt i skummet: det som är under kanten syns inte,
                // och skummet närmast ankan ligger framför den.
                Some((p, v, b, false)) => {
                    l.push(svgr!(<g><clipPath id="ankvatten"><rect x="-1200" y="-900" width="2600" height={KANT + 6. + 900.} /></clipPath><g clip-path="url(#ankvatten)">{anka(ctx, p, v, b, k)}</g></g>));
                    l.extend(kantskum(m, s, vag, true).into_iter().enumerate().filter(|(i, _)| (TX - 292. + 37. * *i as f64 - p[0]).abs() < 85.).map(|(_, t)| t));
                }
                Some((p, v, b, true)) => l.push(anka(ctx, p, v, b, k)),
                None => {}
            }
            // dropparna: öronen (3), slagen i vattnet och skakningen (4), och plasket när kaninen landar i badet
            let mut d = vec![];
            if n == 2 {
                for i in 0..9 { let sg = if i % 2 == 0 { -1. } else { 1. }; d.push((q_ora(3.62 + 0.09 * i as f64, i % 2, 2)[0], q_ora(3.62 + 0.09 * i as f64, i % 2, 2)[1], sg * (130. + 22. * (i % 4) as f64), -190. - 30. * (i % 3) as f64, 3.62 + 0.09 * i as f64)); }
                for i in 0..9 { d.push((58. + 34. * (i as f64 - 4.), KANT - 14., 46. * (i as f64 - 4.), -330. + 22. * (i as f64 - 4.).abs(), 1.93 + 0.012 * i as f64)); }
            } else {
                for (t0, j) in SLAG { for i in 0..2 { if j == i || j == 2 { let h = r::plaskar(t0); let h = h.varld(h.tass(i).0); let ut = if i == 0 { -1. } else { 1. }; for a in 0..6 { let w = a as f64; d.push((h[0] + ut * 8. * w, KANT - 18., ut * (20. + 48. * w), -380. + 34. * w - if j == 2 { 90. } else { 0. }, t0 + 0.01 * w)); } } } }
                for i in 0..12 { let t0 = 8.0 + 0.065 * i as f64; let sg = if i % 2 == 0 { -1. } else { 1. }; let h = r::plaskar(t0).varld([512. + sg * 250., 300. + 45. * (i % 5) as f64]); d.push((h[0], h[1], sg * (150. + 26. * (i % 4) as f64), -170. - 34. * (i % 3) as f64, t0)); }
            }
            l.extend(droppar(&d, s, MARK));
        }
        4 => {
            l.push(anka(ctx, [252., KANT + 8. + 3. * sv(0.4, s)], 3. * sv(0.4, s + 0.4), 0., k));
            l.push(kar(ctx, k)); l.extend(kantskum(0.7, s, 0., true));
            let fl = r::fluff(s);
            l.push(figur(ctx, &q, folj, k, &|i| fluffet(i, fl[i])));
            l.push(duk(ctx, r::handduk(s), k));
            l.push(tassar(ctx, &q, k));
        }
        5 => {
            l.push(figur(ctx, &q, folj, k, &utan));
            let a = mul(mul(q.plats(), q.grupp()), q.ansikte());
            if q.tand > 0.6 { l.push(svgr!(<g transform={svg(a)}>{tander(&q)}</g>)); }
            let m = r::borst_skum(s);
            let fm: Vec<S<'a>> = [(-46., 14., 17.), (-24., 34., 20.), (8., 40., 22.), (36., 28., 18.), (50., 8., 13.)].iter().enumerate().map(|(i, (x, y, r))| tuss(512. + x, 462. + y, r * kl(0., 1., m * 1.6 - 0.12 * i as f64))).collect();
            l.push(svgr!(<g transform={svg(a)}>{fm}</g>));
            let (g, v) = r::borste(s);
            let b = sak(ctx, "tandborsten.png", mul(mul(mul(fl(g[0], g[1]), vr(v)), sk(-BS, BS)), fl(-GREPP, -150.)), BS, k);   // spegelvänd: borsthuvudet mot munnen
            let mugg = sak(ctx, "tandborstmuggen.png", vid([379., 760.], MUGG, 0., 0.1), 0.1, k);
            let fat = svgr!(<g>{handfat(ctx, k)}{kran(k, "kran")}</g>);
            // kaninen står bakom handfatet och muggen står på kanten: muggen är framför både borsten och tassen
            l.push(b); l.push(tassar(ctx, &q, k)); l.push(mugg); l.push(fat);
            let u = stund(s, 7.35, 8.2, 0.2); let h = pa(a, [548., 452.]);
            l.push(glimt(h[0], h[1], 20. * u, 14. * sv(0.5, s)));
        }
        6 => {
            let (p, v) = r::nallen(&q, s);
            l.push(figur(ctx, &q, folj, k, &utan));
            l.push(nalle(ctx, vid([425., 430.], p, v, NS * K), NS * K, stund(s, 2.6, 5.2, 0.2), k));
            l.push(tassar(ctx, &q, k));
        }
        7 | 8 => {
            let ks = KUDDE / 1763.;
            l.push(sak(ctx, "golvkudde.png", vid([881., 672.], [0., MARK + 6.], 0., ks), ks, k));
            let mut kanin = None;
            let gris = if n == 7 { r::grisen_laser(s) } else {
                let (kan, g) = r::de_laser(s);
                l.push(figur(ctx, &kan, folj, k, &utan));
                l.push(nalle(ctx, vid([425., 430.], kan.varld(r::famnen(s)), 0., NS * K), NS * K, 0., k));
                kanin = Some(kan); g };
            l.push(figur(ctx, &gris.gris, Default::default(), k, &utan));
            let (b, v) = gris.bok;
            let m = mul(gris.gris.plats(), vid([318., 367.], b, v, BOK));
            if let Some(u) = gris.blad { // bladet vänds bakom pärmen: det som syns ovanför är sidans överkant på väg över
                let (c, sn) = (PI * u).sin_cos(); let (x, y) = (318. + 285. * sn, 14. - 120. * c);
                l.push(ram("bladet", m, BOK * K, k, 636., 735., svgr!(<path d={format!("M318 14 Q{} {} {} {} L{} {} L318 160Z", f1(318. + 120. * sn), f1(14. - 105. * c), f1(x), f1(y), f1(x), f1(y + 146.))} fill="#fdf6e3" stroke="#d8c9a4" stroke-width="6" stroke-linejoin="round" />)));
            }
            l.push(sak(ctx, "bilderbok.png", m, BOK * K, k));
            l.push(tassar(ctx, &gris.gris, k));
            if let Some(kan) = kanin { l.push(tassar(ctx, &kan, k)); }
        }
        _ => {
            l.push(sak(ctx, "sangen.png", vid([636., 653.], [0., MARK], 0., SS), SS, k));
            l.push(sak(ctx, "kudde-v2-tunn.png", vid([414., 620.], [-292., MADRASS + 22.], -8., 0.29), 0.29, k));
            l.push(figur(ctx, &q, folj, k, &utan));
            let p = r::nalle_sang(s);
            let m = mul(mul(q.plats(), q.grupp()), vid([425., 430.], p, 10. * q.ligg, NS));
            l.push(nalle(ctx, m, NS * K, e(s, 6.2, 6.4), k));
            l.push(tassar(ctx, &q, k));
            let u = r::tacket(s);
            // vikt vid fotändan, sedan uppdraget till hakan
            // uppdraget följer det kroppen: lite över ryggen vid nallens haka, sluttande ner mot fötterna
            // (vänstra nederkanten ligger kvar på madrassen, fotändan hänger lite längre ner över kanten)
            // övre vänstra hörnet dras upp och in över ryggen (lut), så att svansen hamnar under täcket
            let (sx, sy, ner, lut) = (mix(0.2, 0.285, u), mix(0.3, 0.94, e(u, 0., 0.7)), (3.5 * u).to_radians().tan(), 0.08 * u);
            l.push(sak(ctx, "tacket.png", mul(mul(mul(fl(436., MADRASS + 46. + 1310. * sx * ner), [1., ner, lut, 1., 0., 0.]), sk(sx, sy)), fl(-1310., -470.)), (sx * sy).sqrt(), k));
        }
    }
    l
}
/// örats spets i världen vid tiden s i klipp n
fn q_ora(s: f64, i: usize, n: usize) -> P2 { let g = r::fig(n, s); g.varld([if i == 0 { 300. } else { 722. }, 80.]) }
/// fluff på ett nytorkat öra: spetsen blir en mjuk, lockig tofs i örats färg
fn fluffet<'a>(i: usize, k: f64) -> S<'a> {
    if k <= 0. { return Svgr::empty(); }
    let (x, sp) = if i == 0 { (311., 1.) } else { (713., -1.) };
    let l = [(-38., 62., 13.), (-34., 36., 15.), (-17., 14., 16.), (6., 6., 16.), (28., 20., 15.), (40., 44., 13.)];
    let ring = |d: f64, farg: &'static str| -> Vec<S<'a>> { l.iter().map(|(dx, dy, r)| svgr!(<circle cx={f1(x + sp * dx * k)} cy={f1(70. + (dy - 26.) * k)} r={f1(r * k + d)} fill={farg} />)).collect() };
    svgr!(<g>{ring(3., "#8a4c2e")}{ring(0., "#a5613d")}</g>)
}
/// tänderna i den öppna munnen: en vit rad uppe och en nere, klippta av munnens form (samma bana som i kanel.rs)
fn tander<'a>(q: &Fig) -> S<'a> {
    let [rx, ry, d, my] = q.f.mun;
    let (cx, h) = (512. + q.f.le_x, ry * 4. / 3.);
    let topp = h * (1. - d);
    let bana = format!("M{} {my} C{} {} {} {} {} {my} C{} {} {} {} {} {my}Z", f1(cx - rx), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx));
    let streck: String = (-3..=3).map(|i| format!("M{} {} V{} ", f1(cx + rx * i as f64 / 3.6), f1(my - 4.), f1(my + 0.44 * h))).collect();
    svgr!(<g><clipPath id="munnen"><path d={bana.clone()} /></clipPath><g clip-path="url(#munnen)"><rect x={cx - rx} y={my - 6.} width={2. * rx} height={0.46 * h + 6.} fill="#fff" /><path d={streck} stroke="#dfe3e6" stroke-width="1.6" /></g>
        <path d={bana} fill="none" stroke="#5e1f14" stroke-width="3" /></g>)
}

/// effektljuden ur manus: (klipp, sekund i klippet, fil, volym, längd om filen klipps)
const LJUD: &[(usize, f64, &str, f64, Option<f64>)] = &[
    (0, 0.35, "kran/kran-1", 0.5, Some(4.5)), (0, 1.0, "skrubb/skrubb-1", 0.6, Some(2.4)), (0, 5.6, "glimt/glimt-1", 0.6, None), (0, 5.5, "kanin-gullig/kanin-gullig-2", 0.7, None),
    (1, 2.2, "slurp/slurp-3", 0.6, None), (1, 3.0, "slurp/slurp-4", 0.6, None), (1, 3.8, "slurp/slurp-5", 0.6, None), (1, 7.5, "kanin-ny/kanin-ny-mmm-1", 0.8, None),
    (2, 0.9, "hopp-mjuk/hopp-mjuk-1", 0.7, None), (2, 1.93, "plask-stor/plask-stor-1", 0.6, None), (2, 3.55, "skaka-vatten/skaka-vatten-1", 0.4, Some(1.1)), (2, 5.75, "pop/pop-1", 0.6, None), (2, 6.6, "kanin-ny/kanin-ny-mmm-2", 0.7, None),
    (3, 0.4, "badanka-pip/badanka-pip-1", 0.5, None), (3, 0.75, "plask/plask-1", 0.6, None), (3, 1.2, "plask/plask-2", 0.6, None), (3, 1.65, "plask/plask-3", 0.6, None), (3, 2.1, "plask/plask-4", 0.6, None), (3, 2.55, "plask/plask-1", 0.6, None), (3, 3.35, "plask-stor/plask-stor-2", 0.6, None), (3, 4.17, "badanka-pip/badanka-pip-2", 0.6, None), (3, 4.55, "kanin-ny/kanin-ny-fniss-1", 0.8, None), (3, 6.5, "hopp-mjuk/hopp-mjuk-2", 0.7, None), (3, 7.65, "landa-mjuk/landa-mjuk-1", 0.6, None), (3, 7.95, "skaka-vatten/skaka-vatten-1", 0.5, Some(1.1)),
    (4, 1.8, "handduk-gnugg/handduk-gnugg-1", 0.6, None), (4, 4.0, "handduk-gnugg/handduk-gnugg-2", 0.5, None), (4, 5.3, "handduk-gnugg/handduk-gnugg-3", 0.5, None), (4, 6.4, "pop/pop-2", 0.6, None), (4, 7.2, "handduk-gnugg/handduk-gnugg-4", 0.5, None), (4, 8.4, "handduk-gnugg/handduk-gnugg-1", 0.5, None), (4, 9.25, "pop/pop-3", 0.6, None), (4, 9.5, "kanin-ny/kanin-ny-fortjust-1", 0.8, None),
    (5, 1.8, "borsta/borsta-1", 0.6, Some(1.5)), (5, 4.8, "borsta/borsta-2", 0.6, Some(1.4)), (5, 7.35, "glimt/glimt-2", 0.6, None),
    (6, 0.35, "kanin-ny/kanin-ny-fortjust-2", 0.8, None), (6, 2.6, "kanin-ny/kanin-ny-mmm-1", 0.7, None), (6, 7.0, "smasteg/smasteg-1", 0.5, Some(2.3)),
    (7, 1.55, "bokblad/bokblad-1", 0.7, None), (7, 4.2, "noff-gullig/noff-gullig-2", 0.7, None), (7, 6.7, "noff-gullig/noff-gullig-4", 0.7, None),
    (8, 1.15, "hopp-mjuk/hopp-mjuk-3", 0.6, None), (8, 2.05, "landa-mjuk/landa-mjuk-2", 0.6, None), (8, 5.25, "bokblad/bokblad-1", 0.7, None), (8, 6.3, "kanin-ny/kanin-ny-fniss-2", 0.7, None),
    (9, 2.2, "pop/pop-4", 0.4, None), (9, 5.6, "lagga-sig/lagga-sig-1", 0.6, None), (9, 9.4, "snark-pip/snark-pip-1", 0.5, None)];

#[derive(PartialEq)] enum Lage { Film, Val, Marke }
pub struct Filmen { ljud: Vec<Ljud>, lage: Lage }
impl Filmen {
    pub fn new() -> Self {
        let l: Vec<_> = LJUD.iter().map(|(n, s, f, v, d)| { let mut x = serde_json::json!({ "fil": format!("assets/ljud/effekter/{f}.m4a"), "t": r::start(*n) + s, "vol": v }); if let Some(d) = d { x["langd"] = (*d).into(); } x }).collect();
        Filmen { ljud: ljud::las(&serde_json::Value::from(l).to_string(), ROT), lage: match std::env::var("LAGE").as_deref() { Ok("val") => Lage::Val, Ok("marke") => Lage::Marke, _ => Lage::Film } }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "ord112") }
}
impl Default for Filmen { fn default() -> Self { Self::new() } }

/// klippets tydligaste läge, till klistermärkena: (klipp, sekund, mitten x, y, zoom)
pub const MARKEN: [(&str, usize, f64, f64, f64, f64); 9] = [("tvattar", 0, 2.5, 20., 565., 1.45), ("dricker", 1, 3.2, 60., 565., 1.5), ("badar", 2, 6.4, 100., 560., 1.4), ("plaskar", 3, 4.7, 100., 540., 1.4), ("torkar", 4, 2.6, -400., 565., 1.5), ("borstar", 5, 5.6, 20., 565., 1.45), ("kramar", 6, 4., -150., 565., 1.5), ("laser", 7, 0.8, 110., 540., 1.2), ("blundar", 9, 1.8, 0., 470., 1.1)];

fn text<'a>(x: f64, y: f64, st: f64, ankare: &'static str, ord: String) -> S<'a> { svgr!(<text x={x} y={y} font-family="Fredoka" font-weight="600" font-size={st} text-anchor={ankare} fill="#8a7c66">{ord}</text>) }

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds((KLIPP.iter().map(|k| k.1).sum::<f64>() * FPS as f64).round() as f32 / FPS as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let i = (frame.seconds() as f64 * FPS as f64).round();
        let papper = svgr!(<g><rect width="1920" height="1080" fill={PAPPER} />
            {ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}</g>);
        let (cx, cy, z, inne, over) = match self.lage {
            Lage::Val => (0., 540., 1., valbilden(ctx, Tz { t: 1., z: 1. }), Svgr::empty()),
            Lage::Marke => { let (_, n, s, x, y, z) = MARKEN[(i as usize).min(8)]; (x, y, z, klippet(ctx, n, s, Tz { t: s, z }), Svgr::empty()) }
            Lage::Film => { let t = (i + 0.01) / FPS as f64; let (n, s) = r::klipp(t); let [x, y, z] = kam(n, s); (x, y, z, klippet(ctx, n, s, Tz { t, z }), text(60., 96., 44., "start", KLIPP[n].0.to_string())) }
        };
        let kamera = format!("scale({z}) translate({:.2} {:.2})", 960. / z - cx, 540. / z - cy);
        let golv = format!("M-1400 {MARK} C-900 {} -500 {} 0 {MARK} S900 {} 1400 {}", MARK - 5., MARK + 5., MARK - 4., MARK + 3.);
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs><filter id="krita" x="-5%" y="-300%" width="110%" height="700%">
                <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="4" result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.1" result="m" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d" /><feComposite in="d" in2="m" operator="in" /></filter></defs>
            {papper}
            <g transform={kamera}><g filter="url(#krita)"><path d={golv} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" /></g>{inne}</g>
            {over}
        </svg>)
    }
}
/// valbilden: de tre badkaren och de två handdukarna bredvid varandra, med kaninen som storlek
fn valbilden<'a>(ctx: C<'_, 'a, '_>, k: Tz) -> Vec<S<'a>> {
    let mut l = vec![];
    for (x, fil, w, fot, s, ord) in [(-690., "badkar.png", 454., 440., 0.56, "A rosa"), (-120., "badkar-bla-tunn.png", 530., 530., 0.5, "B blått"), (450., KAR, 522., 660., 0.54, "C blått med kran")] {
        l.push(sak(ctx, fil, vid([w, fot], [x, 500.], 0., s), s, k)); l.push(text(x, 570., 40., "middle", ord.to_string())); }
    for (x, fil, ord) in [(-300., "handduk-krok-tunn.png", "1 randig på krok"), (200., "handduk-rutig-tunn.png", "2 rutig")] {
        l.push(sak(ctx, fil, vid([269., 1021.], [x, 950.], 0., 0.31), 0.31, k)); l.push(text(x, 1010., 40., "middle", ord.to_string())); }
    l
}
