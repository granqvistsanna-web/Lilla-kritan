//! Ritningen: väggen, golvet, sakerna på remsan, figurerna, tassarna ovanpå sakerna, skum och vatten, titeln och klistermärkena.
//! Var allt är kommer ur film.rs och rorelser.rs. LAGE=marke ger de nio bilderna till klistermärkena (ruta 0–8, marken.py), annars filmen.
use crate::{film::{self, Del, KLUNK, OX, SLAG, nar}, rader::{self, T}, rorelser::{self as r, *}};
use fframes::{AudioMap, AudioTimestamp::Second, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::{kanel, klistermarke, ljud::{self, Ljud}, rigg::{kl, mix}, v2};
use std::f64::consts::PI;

include_media_dir!(pub struct Bilder, "media-matt");   // media/ med ett eget mått per bild: python3 verktyg/egna-matt.py media --forst vagg-lila.png streck-lila.png (format/fframes.md, Fallgropar)
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
const PAPPER: &str = "#FAF8F2";

type S<'a> = Svgr<'a>;
type P3 = (f64, f64, f64);   // skuggans x, bredd, styrka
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
        let fil = match (q.gris, fram) { (true, true) => format!("gris-tass-{n}.png"), (true, false) => format!("greta-arm-{n}.png"), (_, true) => format!("kanel-tass-{n}.png"), _ => format!("kanel-arm-{n}.png") };
        // pekar armen inåt skulle rotens ände sticka ut vid sidan: då glider den hela armen in bakom kroppen
        let (c, sg) = (q.hand[i].rikt.to_radians().cos(), if i == 0 { 1. } else { -1. });
        // roten går 188 px bakåt från tassens mitt; så långt utanför kroppens ellips (30 px innanför kanten) når den
        let ([cx, cy, rx, ry], sn) = (q.rigg().kropp, q.hand[i].rikt.to_radians().sin());
        let bredd = rx * (1. - ((pos.0[1] + 188. * sn - cy) / ry).powi(2)).max(0.).sqrt() - 30.;
        let ute = (sg * (cx - pos.0[0]) + 188. * c - bredd).max(0.);
        let in_ = if fram { 0. } else { sg * ute * q.hand[i].k * e(c, 0., 0.6) };
        // armen framför kroppen tonas in medan den ännu ligger vid sin vila: där är den likadan som riggens egen arm, så lagret byts utan blink
        let op = if fram { e(q.hand[i].k, 0., 0.12) } else { 1. };
        // framför kroppen tonas roten bort i pälsen (kanel-tass, tassar.py); pekar den inåt och sticker ut utanför kroppen ritas den hel (-fram). Utåt syns den hela armen bakom
        let hel = if fram && !q.gris { ((ute - 20.) / 40.).clamp(0., 1.) * e(c, 0., 0.6) } else { 0. };
        let m = svg(vid(hp, [pos.0[0] + in_, pos.0[1]], pos.1, 1.));
        // den hela armen klipps vid kroppens kant, så att den växer ut ur kroppen i stället för att sluta med ett hörn
        let clip = format!("kropp-{n}");
        // pekar den utåt ligger hela armen framför det den håller, från kroppens kant och ut
        let ut = if fram && !q.gris && c < 0. {
            let (id, a, b) = (format!("utanfor-{n}"), rx - 6., ry - 6.);
            svgr!(<g><clipPath id={id.clone()}><path clip-rule="evenodd" d={format!("M-1500 -1500 H2500 V2500 H-1500 Z M{} {cy} a{a} {b} 0 1 0 {} 0 a{a} {b} 0 1 0 {} 0 Z", cx - a, 2. * a, -2. * a)} /></clipPath>
                <g clip-path={format!("url(#{id})")}><g transform={m.clone()}>{bild(ctx, &format!("kanel-arm-{n}.png"))}</g></g></g>)
        } else { Svgr::empty() };
        svgr!(<g opacity={format!("{op:.3}")}>{ut}<g transform={m.clone()}>{bild(ctx, &fil)}</g>{if hel > 0. { svgr!(<g><clipPath id={clip.clone()}><ellipse cx={cx} cy={cy} rx={rx - 14.} ry={ry - 14.} /></clipPath><g clip-path={format!("url(#{clip})")} opacity={format!("{hel:.3}")}><g transform={m}>{bild(ctx, &format!("kanel-arm-{n}-fram.png"))}</g></g></g>) } else { Svgr::empty() }}</g>)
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
    let [w, h] = matt(ctx, "badanka.png");
    ram("badanka", mul(mul(mul(fl(q[0], q[1]), vr(v)), sk(s * (1. + b), s * (1. - b))), fl(-370., -650.)), s, k, w, h, svgr!(<g>{bild(ctx, "badanka.png")}
        <ellipse cx="222" cy="128" rx="25" ry="32" fill="#2a1d1a" /><circle cx="213" cy="115" r="9.5" fill="#fff" /></g>))
}

// ---- remsan ----
/// Stationen st vid tiden t, i sina egna px (x 0 = OX[st]). q: kaninen när den gör något här (klipp n), annars står sakerna och väntar.
fn stationen<'a>(ctx: C<'_, 'a, '_>, st: usize, t: f64, kan: Option<(usize, &Fig, kanel::Ny)>, k: Tz) -> Vec<S<'a>> {
    let utan = |_: usize| Svgr::empty();
    let mut l: Vec<S<'a>> = vec![];
    match st {
        0 => {
            let s = film::s(0, t);
            if let Some((n, q, folj)) = kan { l.push(figur(ctx, q, folj, k, &utan));
                if n == 5 { l.extend(munnen(q, film::s(5, t))); } }
            let vat = e(s, 0.35, 0.6) * (1. - e(s, 4.75, 4.95));
            if vat > 0. { l.extend((0..4).map(|i| { let u = (t * 1.9 + i as f64 * 0.27).fract(); let sg = if i % 2 == 0 { -1. } else { 1. }; droppe(PIP[0] + sg * 30. * u, LAPP + 4. - 60. * u + 78. * u * u, 0.6, vat * (1. - u)) })); }
            // muggen med borsten står på kanten när kaninen kommer tillbaka; den är framför både borsten och tassen
            let mugg = t > T("11");
            if mugg { let (g, v) = r::borste(film::s(5, t), t); l.push(sak(ctx, "tandborsten.png", mul(mul(mul(fl(g[0], g[1]), vr(v)), sk(-BS, BS)), fl(-GREPP, -150.)), BS, k)); }   // spegelvänd: borsthuvudet mot munnen
            if let Some((_, q, _)) = kan { l.push(tassar(ctx, q, k)); }
            if mugg { l.push(sak(ctx, "tandborstmuggen.png", vid([379., 760.], MUGG, 0., 0.1), 0.1, k)); }
            l.push(handfat(ctx, k));   // kaninen står bakom: tassarna är ovanför handfatet, armarna bakom kanten
            l.push(strale(PIP, mix(LAPP + 8., LAPP - 52., e(s, 3.6, 3.95) * (1. - e(s, 4.9, 5.1))), vat, t));
            l.push(kran(k, "kran"));
            if !mugg { l.push(tuss(HX - 110., LAPP + 2., 20. * e(s, 2.2, 3.4))); l.push(tuss(HX - 60., LAPP + 4., 14. * e(s, 2.6, 3.6))); }
            if let Some((0, q, _)) = kan {
                let m = r::tvatt_skum(s);
                let h = [0, 1].map(|i| q.varld(q.tass(i).0));
                let mitt = [(h[0][0] + h[1][0]) / 2., (h[0][1] + h[1][1]) / 2. + 14.];
                for (i, (dx, dy, r)) in [(-40., 10., 13.), (40., 8., 14.), (0., -30., 14.), (-15., 14., 14.), (16., 14., 15.)].into_iter().enumerate() { l.push(tuss(mitt[0] + dx, mitt[1] + dy + 1.5 * sv(1.7, t + 0.2 * i as f64), r * m)); }
                for (i, h) in h.iter().enumerate() { for j in 0..2 { let u = e(s, 5.6 + 0.12 * (i + 2 * j) as f64, 5.9 + 0.12 * (i + 2 * j) as f64) * (1. - e(s, 6.0, 6.25)); let sg = if i == 0 { -1. } else { 1. };
                    l.push(glimt(h[0] + sg * (46. - 60. * j as f64), h[1] - 34. - 24. * j as f64, (17. - 5. * j as f64) * u * (1. + 0.15 * sv(1.3, t + j as f64)), 12. * sv(0.4, t))); } }
            }
        }
        1 => {
            l.push(sak(ctx, "pall-tunn.png", mul(fl(PALL.1[0], PALL.1[1]), sk(PALL.0, PALL.0)), PALL.0, k));
            let s = film::s(1, t);
            let (b, v, tom) = r::flaska(s, t);
            // Vällingen i kod: ytan är vågrät hur flaskan än lutar. g: flaskans inre halva höjd längs lodlinjen
            let (si, co) = v.to_radians().sin_cos();
            let g = 210. * co.abs() + 190. * si.abs();
            let yta = 612. + g * mix(-0.96, 1.04, tom);
            let vag = 7. * KLUNK.iter().map(|a| stund(t, *a, a + 0.9, 0.3)).sum::<f64>() * sv(1.6, t);
            let bubblor: Vec<S<'a>> = KLUNK.iter().enumerate().flat_map(|(i, a)| (0..2).map(move |j| (t - a - 0.12 * j as f64, i, j))).filter(|(u, ..)| *u > 0. && *u < 0.8).map(|(u, i, j)| {
                let y = yta + 95. * (1. - u / 0.8); svgr!(<circle cx={f1(215. + 62. * j as f64 + 22. * (i % 3) as f64)} cy={f1(y)} r={10. + 4. * j as f64} fill="#FFF8EE" opacity="0.9" />) }).collect();
            let inne = svgr!(<g>{bild(ctx, "vallingflaska-v1.png")}
                <clipPath id="glaset"><path d="M46 400 Q50 318 112 300 H384 Q446 318 450 400 V756 Q450 812 392 812 H104 Q46 812 46 756Z" /></clipPath>
                <g clip-path="url(#glaset)"><rect x="0" y="280" width="496" height="560" fill="#E0EEF1" /><g transform={format!("rotate({:.2} 248 612)", -v)}>
                    <path d={format!("M-250 {} Q100 {} 248 {} T750 {} V1200 H-250Z", f1(yta + vag), f1(yta - 12. - vag), f1(yta), f1(yta - vag))} fill="#F1E0CD" stroke="#DCC5AB" stroke-width="8" />{bubblor}</g></g>
                <path d="M84 380 Q88 340 116 326" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity="0.9" /></g>);
            let flaskan = ram("flaskan", vid([248., 855.], b, v, FS), FS, k, 496., 857., inne);
            // på pallen är flaskan bakom armen, som när kaninen går förbi; i tassarna är den framför kroppen
            let fig = kan.map(|(_, q, folj)| figur(ctx, q, folj, k, &utan));
            if kan.is_some() && r::haller_flaskan(s) { l.extend(fig); l.push(flaskan); } else { l.push(flaskan); l.extend(fig); }
            if let Some((_, q, _)) = kan { l.push(tassar(ctx, q, k)); }
        }
        2 => {
            let (s2, s3, s4) = (film::s(2, t), film::s(3, t), film::s(4, t));
            let (m, huvud) = r::bad_skum(s2);
            let (m, huvud) = (m * mix(1., 0.7, e(s3, 7., 9.)), huvud * (1. - e(t, T("17") + 0.1, T("17") + 0.8)));
            let vag = stund(s2, 1.9, 3.2, 0.3) + 0.6 * stund(s2, 5.1, 6.4, 0.3) + SLAG.iter().map(|(a, _)| stund(t, *a, a + 0.6, 0.2)).sum::<f64>().min(1.) + stund(s3, 6.4, 7.4, 0.3);
            let i_karet = matches!(kan, Some((n, ..)) if r::i_karet(n, if n == 2 { s2 } else { s3 }));
            l.extend(kantskum(m * 0.9, t, vag, false));
            if let (true, Some((_, q, folj))) = (i_karet, kan) {
                let fig = figur(ctx, q, folj, k, &|i| if huvud > 0. && i == 1 { svgr!(<g>{tuss(700., 78., 34. * huvud)}{tuss(664., 120., 22. * huvud)}</g>) } else { Svgr::empty() });
                // över badkaret syns bara det som är ovanför kanten (fötterna är över den när de passerar änden)
                l.push(if q.x > TX - 500. * TS { svgr!(<g><clipPath id="vattnet"><rect x="-1200" y="-900" width="2600" height={KANT + 30. + 900.} /></clipPath><g clip-path="url(#vattnet)">{fig}</g></g>) } else { fig });
                if huvud > 0. { let h = |x: f64, y: f64| q.varld([x, y + q.lyft(y)]); let (a, b, c) = (h(505., 214.), h(430., 236.), h(575., 240.)); l.push(tuss(b[0], b[1], 19. * huvud)); l.push(tuss(c[0], c[1], 17. * huvud)); l.push(tuss(a[0], a[1], 27. * huvud)); }
            }
            l.push(kar(ctx, k));
            l.extend(kantskum(m, t, vag, true));
            // handduken på kanten är bakom armen, i alla klipp; i tassarna är den framför kroppen
            let duken = duk(ctx, r::handduk(s4, t), k);
            let haller = matches!(kan, Some((4, ..))) && r::haller_duken(s4);
            let mut i_tassen = None;
            if haller { i_tassen = Some(duken); } else { l.push(duken); }
            if let (true, Some((_, q, _))) = (i_karet, kan) { l.push(tassar(ctx, q, k)); }
            if t > T("17") { let (p, v, b, pa_huvudet) = r::ankan(s3, t);
                // Ankan guppar framför tassen och armen, nersänkt i skummet: det som är under kanten syns inte. Skummet vid ankans plats ligger framför
                // tassen hela tiden, även när ankan är uppe på huvudet, så att tassen inte byter lager.
                let skum = kantskum(m, t, vag, true).into_iter().enumerate().filter(|(i, _)| (TX - 292. + 37. * *i as f64 - 252.).abs() < 85.).map(|(_, t)| t);
                if pa_huvudet { l.extend(skum); l.push(anka(ctx, p, v, b, k)); } else {
                    l.push(svgr!(<g><clipPath id="ankvatten"><rect x="-1200" y="-900" width="2600" height={KANT + 6. + 900.} /></clipPath><g clip-path="url(#ankvatten)">{anka(ctx, p, v, b, k)}</g></g>));
                    l.extend(skum); } }
            if let (false, Some((_, q, folj))) = (i_karet, kan) {
                let fl = r::fluff(s4);
                l.push(figur(ctx, q, folj, k, &|i| fluffet(i, fl[i])));
                l.extend(i_tassen); l.push(tassar(ctx, q, k)); }
            l.extend(droppar(&DROPPAR, t, MARK));
        }
        3 => if t < T("31") + 4.1 && !matches!(kan, Some(_)) { l.push(nalle(ctx, vid([425., 430.], r::nallen(&r::fig(6, 0., t), 0.).0, 0., NS * K), NS * K, 0., k)); }
             else if let Some((_, q, folj)) = kan { l.extend(gaende(ctx, q, folj, t, k)); },
        4 => {
            let ks = KUDDE / 1763.;
            l.push(sak(ctx, "golvkudde.png", vid([881., 672.], [0., MARK + 6.], 0., ks), ks, k));
            let g = film::grisen(t);
            l.push(figur(ctx, &g.gris, Default::default(), k, &utan));
            // kaninen efter grisen, som när den går: dess arm till boken ligger då hel framför grisen
            if let Some((_, q, folj)) = kan { l.push(figur(ctx, q, folj, k, &utan)); if let Some((p, v)) = q.nalle { l.push(nalle(ctx, vid([425., 430.], p, v, NS * K), NS * K, 0., k)); } }
            let (b, v) = g.bok;
            l.push(boken(ctx, mul(g.gris.plats(), vid([550., 400.], b, v, BOK)), g.blad, k));
            l.push(tassar(ctx, &g.gris, k));
            if let Some((_, q, _)) = kan { l.push(tassar(ctx, q, k)); }
        }
        _ => {
            let s = film::s(9, t);
            sangen(ctx, &mut l, s, kan.map(|(_, q, folj)| (q, folj)), k, &utan);
        }
    }
    l
}
/// Sängen, med kaninen nedbäddad: kudden bär huvudet (dess framkant ligger framför kinden), kroppen sjunker ner bakom madrassens framkant, och
/// täcket är en mjuk form som följer kroppen från axlarna till fotändan och hänger ner över sängkanten.
fn sangen<'a>(ctx: C<'_, 'a, '_>, l: &mut Vec<S<'a>>, s: f64, kan: Option<(&Fig, kanel::Ny)>, k: Tz, utan: &dyn Fn(usize) -> S<'a>) {
    let sang = vid([636., 653.], [0., SANGFOT], 0., SS);
    l.push(sak(ctx, "sangen.png", sang, SS, k));
    let (tryck, ner) = (e(s, 6.3, 7.1), kan.map_or(0., |q| q.0.ligg / LIGG));
    let kudde = mul(mul(mul(fl(-272., MADRASS + 62.), vr(mix(-6., -9., tryck))), sk(0.56 + 0.02 * tryck, 0.44 - 0.03 * tryck)), fl(-414., -629.));
    l.push(svgr!(<g><clipPath id="kuddbak"><rect x="-700" y="0" width="1400" height={MADRASS + 28.} /></clipPath><g clip-path="url(#kuddbak)">{sak(ctx, "kudde-v2-tunn.png", kudde, 0.46, k)}</g></g>));
    if let Some((q, folj)) = kan {
        l.push(figur(ctx, q, folj, k, utan));
        let m = mul(mul(q.plats(), q.grupp()), vid([425., 430.], r::nalle_sang(s), 10. * q.ligg, NS));
        l.push(nalle(ctx, m, NS * K, e(s, 6.2, 6.4), k));
        l.push(tassar(ctx, q, k));
        // gropen: kuddens framkant buktar upp framför kinden, madrassens framkant framför kroppen. Bara när den ligger
        if tryck > 0. {
            let kurva = format!("M-520 {} C-420 {} -330 {} -240 {} S-90 {} -20 {}", f1(MADRASS + 14.), f1(MADRASS - 18.), f1(MADRASS + 4.), f1(MADRASS + 6.), f1(MADRASS - 26.), f1(MADRASS - 66.));
            l.push(svgr!(<g transform={format!("translate(0 {})", f1(60. * (1. - tryck)))}><clipPath id="kuddkant"><path d={format!("{kurva} V{0} H-520 Z", MADRASS + 28.)} /></clipPath><clipPath id="kuddform"><path d="M-450 0 H-70 V1000 H-450 Z" /></clipPath>
                <g clip-path="url(#kuddkant)">{bild_m(ctx, "kudde-v2-tunn.png", kudde)}<g clip-path="url(#kuddform)"><path d={kurva} fill="none" stroke="#6E9FC6" stroke-width="7" /></g></g></g>));
        }
    }
    // madrassens och sängens framsida
    let kant = MADRASS + 26.;
    let fram = format!("M-486 {0} C-300 {1} 300 {1} 478 {0}", f1(kant), f1(kant + 10. * ner));
    l.push(svgr!(<g><clipPath id="sangfram"><path d={format!("{fram} V1000 H-486 Z")} /></clipPath><g clip-path="url(#sangfram)">{bild_m(ctx, "sangen.png", sang)}</g><path d={fram} fill="none" stroke="#E9DCC0" stroke-width="4" stroke-linecap="round" opacity={f1(ner)} /></g>));
    l.push(tacke(kan.map(|q| q.0), r::tacket(s), k));
}
fn bild_m<'a>(ctx: C<'_, 'a, '_>, fil: &str, m: M) -> S<'a> { svgr!(<g transform={svg(m)}>{bild(ctx, fil)}</g>) }
/// Täcket i världens px. u 0 = hopvikt vid fotändan, 1 = uppdraget. Överkanten räknas ur kroppens ellips, så att tyget alltid ligger på det som är under.
fn tacke<'a>(q: Option<&Fig>, u: f64, k: Tz) -> S<'a> {
    let hem = mix(300., 74., u);
    const FOT: f64 = 492.;
    // kroppens överkant vid x: en vriden ellips
    let el = q.map(|q| { let m = mul(q.plats(), q.grupp()); let [cx, cy, rx, ry] = q.rigg().kropp; let c = pa(m, [cx, cy]);
        let (p, r) = ([m[0] * rx, m[1] * rx], [m[2] * ry, m[3] * ry]);
        (c, p[0] * p[0] + r[0] * r[0], p[0] * p[1] + r[0] * r[1], (p[0] * r[1] - p[1] * r[0]).powi(2)) });
    let lag = MADRASS - mix(74., 60., u);
    let kropp = |x: f64| el.map_or(lag, |(c, xx, xy, d)| { let dx = x - c[0]; if dx * dx >= xx { lag } else { c[1] + xy / xx * dx - (d * (xx - dx * dx)).sqrt() / xx } });
    // tyget spänner i en mjuk backe från kroppen ner till fotändan i stället för att följa den rakt ner
    let topp = |x: f64| { let mut y = lag; let mut a = hem - 90. * 4. * u * (1. - u); while a <= FOT { y = y.min(kropp(a) + 0.0016 * (a - x).powi(2) + 0.12 * (a - x).abs()); a += 12.; } y - 12. - u * (40. * (-((x - 112.) / 62.).powi(2)).exp() + 20. * (-((x - 218.) / 45.).powi(2)).exp()) };   // svansen och foten buktar lite
    let n = 14; let xs: Vec<f64> = (0..=n).map(|i| mix(hem, FOT - 26., i as f64 / n as f64)).collect();
    let ys: Vec<f64> = xs.iter().enumerate().map(|(i, x)| topp(*x) + 4. * (i as f64 * 1.9).sin() * u).collect();
    let bot = |x: f64| MADRASS + mix(40., 82., u) + 5. * ((x + 40.) / 46.).sin();
    let mjuk_linje = |p: &[[f64; 2]]| -> String { (1..p.len()).map(|i| { let g = |j: isize| p[j.clamp(0, p.len() as isize - 1) as usize]; let i = i as isize; let (a, b, c, d) = (g(i - 2), g(i - 1), g(i), g(i + 1));
        format!("C{} {} {} {} {} {}", f1(b[0] + (c[0] - a[0]) / 6.), f1(b[1] + (c[1] - a[1]) / 6.), f1(c[0] - (d[0] - b[0]) / 6.), f1(c[1] - (d[1] - b[1]) / 6.), f1(c[0]), f1(c[1])) }).collect() };
    let topplinje: Vec<[f64; 2]> = xs.iter().zip(&ys).map(|(x, y)| [*x, *y]).chain([[FOT - 6., ys[n] + 26.], [FOT, (ys[n] + bot(FOT)) / 2.]]).collect();
    let botten: Vec<[f64; 2]> = (0..=n).map(|i| { let x = mix(FOT - 4., hem - 6., i as f64 / n as f64); [x, bot(x)] }).collect();
    // den vikta kanten: en båge om kroppen
    let (y0, y1) = (ys[0], bot(hem - 6.)); let buk = mix(16., 24., u); let bred = mix(34., 58., u);
    let kantlinje = |dx: f64| format!("C{} {} {} {} {} {}", f1(hem + dx - buk), f1(mix(y1, y0, 0.33)), f1(hem + dx - buk), f1(mix(y1, y0, 0.72)), f1(hem + dx), f1(topp(hem + dx)));
    let form = format!("M{} {}{}L{} {}{}{}Z", f1(hem), f1(y0), mjuk_linje(&topplinje), f1(FOT - 4.), f1(bot(FOT - 4.)), mjuk_linje(&botten), kantlinje(0.));
    let vik = format!("M{} {}{} C{} {} {} {} {} {} L{} {} C{} {} {} {} {} {}Z", f1(hem - 6.), f1(y1 + 5.), kantlinje(0.),
        f1(hem + 8.), f1(y0 - 10.), f1(hem + bred - 16.), f1(topp(hem + bred) - 10.), f1(hem + bred), f1(topp(hem + bred)),
        f1(hem + bred), f1(topp(hem + bred)), f1(hem + bred - buk), f1(mix(y1, y0, 0.72)), f1(hem + bred - buk), f1(mix(y1, y0, 0.33)), f1(hem + bred - 6.), f1(bot(hem + bred) + 5.));
    // prickar och veck i täckets egna mått: andel av bredden och höjden
    let p = |fx: f64, fy: f64| { let x = mix(hem + bred, FOT, fx); let y = mix(topp(x), bot(x), fy); [x - 26. * (4. * fy * (1. - fy)) * (1. - fx) * u, y] };
    let prickar: Vec<S<'a>> = [(0.12, 0.2), (0.34, 0.17), (0.57, 0.2), (0.8, 0.24), (0.22, 0.47), (0.46, 0.46), (0.69, 0.5), (0.9, 0.56), (0.12, 0.74), (0.35, 0.74), (0.58, 0.76), (0.8, 0.8)].iter()
        .map(|(a, b)| { let q = p(*a, *b); svgr!(<circle cx={f1(q[0])} cy={f1(q[1])} r={f1(mix(6., 8.5, u))} fill="#FBDD8A" />) }).collect();
    let veck: Vec<S<'a>> = [(0.23, 0.05, 0.4), (0.45, 0.62, 0.95), (0.68, 0.05, 0.36), (0.86, 0.66, 0.95), (0.05, 0.6, 0.92)].iter()
        .map(|(x, a, b)| { let (q, m, r) = (p(*x, *a), p(*x + 0.012, (a + b) / 2.), p(*x - 0.01, *b)); svgr!(<path d={format!("M{} {}Q{} {} {} {}", f1(q[0]), f1(q[1]), f1(m[0]), f1(m[1]), f1(r[0]), f1(r[1]))} fill="none" stroke="#D95F41" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />) }).collect();
    let noll = [-560., -40.];
    ram("tacket", fl(noll[0], noll[1]), 1., k, 1160., 900., svgr!(<g transform={svg(fl(-noll[0], -noll[1]))}>
        <path d={form.clone()} fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" /><path d={vik.clone()} fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" />
        <path d={form} fill="#F07A59" stroke="#D95F41" stroke-width="3" stroke-linejoin="round" />{veck}{prickar}
        <path d={vik} fill="#FBAE92" stroke="#E07F62" stroke-width="3" stroke-linejoin="round" /></g>))
}
/// kaninen när den går eller står utan någon sak framför sig, med nallen om den har den
fn gaende<'a>(ctx: C<'_, 'a, '_>, q: &Fig, folj: kanel::Ny, t: f64, k: Tz) -> Vec<S<'a>> {
    // öronen är fluffiga när kaninen har torkat sig, och lägger sig medan den går
    let fl = r::fluff(film::s(4, t)).map(|f| f * (1. - e(t, T("24s") + 3.4, T("24s") + 5.4)));
    let mut l = vec![figur(ctx, q, folj, k, &|i| fluffet(i, fl[i]))];
    if let Some((p, v)) = q.nalle { let b = film::s(6, t); l.push(nalle(ctx, vid([425., 430.], p, v, NS * K), NS * K, stund(b, 2.6, 5.35, 0.2), k)); }
    l.push(tassar(ctx, q, k));
    l
}
/// Hela remsan så långt kameran ser. bara: bara stationen där kaninen är (klistermärkenas bilder)
fn remsan<'a>(ctx: C<'_, 'a, '_>, t: f64, [cx, _, z]: [f64; 3], bara: bool) -> Vec<S<'a>> {
    let k = Tz { t, z };
    let (q, i) = film::kanin(t);
    let klippt = film::klippt(i);
    // öronens och svansens mjuka spetsar följer efter figurens egen rörelse, från senaste bildklippet
    let folj = kanel::folj(&|u| { let g = film::kanin(u.max(klippt)).0; (g.f, g.p, [(g.x - q.x) / K, (g.y - q.y) / K]) }, t);
    let folj = kanel::Ny { boj_ora: folj.boj_ora.map(|b| b * (1. - q.ligg)), boj_svans: folj.boj_svans * (1. - q.ligg) };
    let har = match film::DELAR[i].2 { Del::Klipp(n) => Some((film::station(n), n)), _ => None };
    let mut l = vec![];
    let gris = matches!(film::DELAR[i].2, Del::VidKudden);
    // handfatet sist: kaninen går bakom det
    for st in [1, 2, 3, 4, 5, 9, 0] {
        if st == 9 { if har.is_none() && !bara { l.extend(gaende(ctx, &q, folj, t, k)); } continue; }
        if (OX[st] - cx).abs() > 960. / z + 700. || (bara && har.map_or(!(gris && st == 4), |h| h.0 != st)) { continue; }
        let mut lok = q.clone(); lok.x -= OX[st]; if let Some((p, _)) = &mut lok.nalle { p[0] -= OX[st]; }
        let inne = stationen(ctx, st, t, har.filter(|h| h.0 == st).map(|h| (h.1, &lok, folj)), k);
        l.push(svgr!(<g transform={format!("translate({} 0)", OX[st])}>{inne}</g>));
    }
    l
}
/// tänderna, skummet runt munnen och glimten på tänderna när kaninen borstar
fn munnen<'a>(q: &Fig, s: f64) -> Vec<S<'a>> {
    let a = mul(mul(q.plats(), q.grupp()), q.ansikte());
    let mut l = vec![];
    if q.tand > 0.6 { l.push(svgr!(<g transform={svg(a)}>{tander(q)}</g>)); }
    let m = r::borst_skum(s);
    let fm: Vec<S<'a>> = [(-46., 14., 17.), (-24., 34., 20.), (8., 40., 22.), (36., 28., 18.), (50., 8., 13.)].iter().enumerate().map(|(i, (x, y, r))| tuss(512. + x, 462. + y, r * kl(0., 1., m * 1.6 - 0.12 * i as f64))).collect();
    l.push(svgr!(<g transform={svg(a)}>{fm}</g>));
    let u = stund(s, 7.35, 8.2, 0.2); let h = pa(a, [548., 452.]);
    l.push(glimt(h[0], h[1], 20. * u, 14. * sv(0.5, s)));
    l
}
/// dropparna vid badkaret: (x, y, vx, vy, tid i filmen): plasket när kaninen landar, öronen (13), slagen i vattnet och skakningen
static DROPPAR: std::sync::LazyLock<Vec<(f64, f64, f64, f64, f64)>> = std::sync::LazyLock::new(|| {
    let mut d = vec![];
    for i in 0..9 { let w = i as f64; d.push((58. + 34. * (w - 4.), KANT - 14., 46. * (w - 4.), -330. + 22. * (w - 4.).abs(), nar(2, 1.93 + 0.012 * w))); }
    for i in 0..9 { let (w, s) = (i as f64, 3.62 + 0.09 * i as f64); let sg = if i % 2 == 0 { -1. } else { 1. }; let t = nar(2, s); let [x, y] = r::fig(2, s, t).varld([if i % 2 == 0 { 300. } else { 722. }, 80.]);
        d.push((x, y, sg * (130. + 22. * (i % 4) as f64), -190. - 30. * (i % 3) as f64, t + 0. * w)); }
    for &(t0, j) in SLAG.iter() { for i in 0..2 { if j == i || j == 2 { let h = r::plaskar(film::s(3, t0), t0); let h = h.varld(h.tass(i).0); let ut = if i == 0 { -1. } else { 1. };
        for a in 0..6 { let w = a as f64; d.push((h[0] + ut * 8. * w, KANT - 18., ut * (20. + 48. * w), -380. + 34. * w - if j == 2 { 90. } else { 0. }, t0 + 0.01 * w)); } } } }
    for i in 0..12 { let s = 8.0 + 0.065 * i as f64; let t0 = nar(3, s); let sg = if i % 2 == 0 { -1. } else { 1. }; let h = r::plaskar(s, t0).varld([512. + sg * 250., 300. + 45. * (i % 5) as f64]); d.push((h[0], h[1], sg * (150. + 26. * (i % 4) as f64), -170. - 34. * (i % 3) as f64, t0)); }
    d
});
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

pub struct Filmen { ljud: Vec<Ljud>, musik: Vec<(Ljud, f32)>, marke: bool }
impl Filmen {
    #[allow(clippy::new_without_default)]
    pub fn new() -> Self {
        // musikens bitar börjar inne i filen (ss), resten spelas från början
        let (m, l): (Vec<_>, Vec<_>) = film::ljud().into_iter().partition(|x| x.get("ss").is_some());
        let musik: Vec<(Ljud, f32)> = ljud::las(&serde_json::to_string(&m).unwrap(), ROT).into_iter().zip(&m).map(|(l, x)| (l, x["ss"].as_f64().unwrap() as f32)).collect();
        assert_eq!(musik.len(), m.len(), "musiken saknas");
        Filmen { ljud: ljud::las(&serde_json::to_string(&l).unwrap(), ROT), musik, marke: std::env::var("LAGE").as_deref() == Ok("marke") }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf {
        let alla: Vec<Ljud> = self.ljud.iter().chain(self.musik.iter().map(|(l, _)| l)).map(|l| Ljud { namn: l.namn.clone(), fil: l.fil.clone(), ..*l }).collect();
        ljud::ljudmapp(&alla, ROT, "ord112")
    }
}

/// märkenas bilder: ordets tydligaste ögonblick (rad, s in, mitten x och y i stationens px, zoom), i samma ordning som film::ORD
const MARKEN: [(&str, f64, f64, f64, f64); 9] = [("04", 1., 20., 565., 1.45), ("08", 1.3, 60., 565., 1.5), ("15", 0.6, 100., 560., 1.4), ("19", 0.9, 110., 540., 1.4), ("22", 0.6, -400., 565., 1.5), ("29", 0.7, 20., 565., 1.45), ("33", 0.8, -150., 565., 1.5), ("40", 0.6, 235., 540., 1.5), ("45", 1., 20., 475., 1.35)];

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(*rader::LANGD as f32) }
    fn audio(&self) -> AudioMap<'_> {
        fn spar(l: &Ljud, ss: f32) -> AudioTrack<'_> { let (t0, t1) = (l.t0 + ljud::LJUD_SENT, l.t1.map(|e| e + ljud::LJUD_SENT));
            let r = match t1 { Some(e) => Second(t0)..Second(e), None => Second(t0)..fframes::AudioTimestamp::Eof };
            AudioTrack::new(&l.namn, r).volume(l.vol).fade_in(l.fin).fade_out(l.fut).offset(ss) }
        AudioMap::from(self.ljud.iter().map(|l| spar(l, 0.)).chain(self.musik.iter().map(|(l, ss)| spar(l, *ss))).collect::<Vec<_>>())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let i = (frame.seconds() as f64 * FPS as f64).round();
        let kamera = |[cx, cy, z]: [f64; 3]| format!("scale({z}) translate({:.2} {:.2})", 960. / z - cx, 540. / z - cy);
        if self.marke {
            let nr = (i as usize).min(8); let (id, s, x, y, z) = MARKEN[nr]; let t = T(id) + s;
            let st = match film::DELAR[film::del_vid(t)].2 { Del::Klipp(n) => film::station(n), _ => 4 };
            let c = [OX[st] + x, y, z];
            return svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill={film::ORD[nr].3} /><g transform={kamera(c)}>{remsan(ctx, t, c, true)}</g></svg>);
        }
        let t = (i + 0.01) / FPS as f64;
        let c = film::kam(t);
        let (vagg, kant) = vaggen(ctx, c);
        let marken: Vec<S<'a>> = film::marken(t).into_iter().map(|m| { let (fil, _, _, farg, tilt, _) = film::ORD[m.nr]; let [x, y, d] = m.plats;
            svgr!(<g transform={format!("translate(0 {:.1})", m.dy)}>{klistermarke::skiva_bild(m.tid, x, y, d, m.t0, m.t1, farg, tilt, m.gnistor, ctx.get_image(&format!("marke-{fil}.png")).map(|im| (im, 0.98)))}</g>) }).collect();
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs><filter id="krita" x="-5%" y="-50%" width="110%" height="200%">
                <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="4" result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.1" result="m" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d" /><feComposite in="d" in2="m" operator="in" /></filter></defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            {ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}
            <g transform={kamera(c)}>{vagg}</g>
            {ljuset(c)}
            <g transform={kamera(c)}>{kant}{skuggorna(t, c)}{titeln(t)}{remsan(ctx, t, c, false)}</g>
            {natten(t, c)}
            {marken}
        </svg>)
    }
}
/// Väggen och kritstrecket (vaggen.py), lagda efter varandra så långt kameran ser. Väggen slutar 70 px ovanför MARK, golvet är papperet.
/// Två lager: väggen, och kanten mot golvet (ljuset läggs emellan, så att golvet förblir benvitt)
fn vaggen<'a>(c: C<'_, 'a, '_>, [cx, cy, z]: [f64; 3]) -> (S<'a>, S<'a>) {
    const W: f64 = 2664.;
    const H: f64 = 1888.;
    let (im, st) = (c.get_image("vagg-lila.png").expect("väggen"), c.get_image("streck-lila.png").expect("strecket"));
    let i = ((cx - 960. / z) / W).floor() as i32..=((cx + 960. / z) / W).floor() as i32;
    let j = (((MARK - 70. - (cy - 540. / z)) / H).ceil() as i32).max(1);
    let mut l: Vec<S<'a>> = vec![];
    for i in i.clone() { for j in (1..=j).rev() { l.push(svgr!(<image href={im.href()} x={i as f64 * W} y={MARK - 70. - j as f64 * H} width={im.metadata.width as f64} height={im.metadata.height as f64} />)); } }
    let vagg = svgr!(<g>{l}</g>);
    // väggens ton faller mjukt ut på golvet under kritstrecket, så att väggen står på golvet
    let mut l = vec![svgr!(<g><linearGradient id="golvton" gradientUnits="userSpaceOnUse" x1="0" y1={MARK - 70.} x2="0" y2={MARK - 14.}><stop offset="0" stop-color="#6E5A9A" stop-opacity="0.22" /><stop offset="1" stop-color="#6E5A9A" stop-opacity="0" /></linearGradient>
        <rect x={f1(cx - 960. / z - 10.)} y={MARK - 70.} width={f1(1920. / z + 20.)} height="56" fill="url(#golvton)" /></g>)];
    for i in i { l.push(svgr!(<image href={st.href()} x={i as f64 * W} y={MARK - 128.} width={st.metadata.width as f64} height={st.metadata.height as f64} />)); }
    (vagg, svgr!(<g>{l}</g>))
}
/// Skuggorna på golvet, samma som i 117 och 118. En figur eller nalle som lyfter tappar sin skugga, och i badet ligger bara badkarets
fn skuggorna<'a>(t: f64, [cx, _, z]: [f64; 3]) -> S<'a> {
    let (q, i) = film::kanin(t);
    let nara = |fot: f64| (1. - (MARK - fot).max(0.) / 140.).clamp(0., 1.);
    let mut l: Vec<P3> = vec![(OX[0] + HX, 185., 1.), (OX[1] - 314., 150., 1.), (OX[2] + TX, 275., 1.), (OX[4], 480., 1.)];
    if !matches!(film::DELAR[i].2, Del::Klipp(9)) { let a = nara(q.y) * (1. - e(q.x, OX[2] + TX - 420., OX[2] + TX - 330.) * (1. - e(q.x, OX[2] + 900., OX[2] + 901.))); l.push((q.x, 165. * (0.6 + 0.4 * a), a)); }
    let p = q.nalle.map_or_else(|| { let (p, _) = r::nallen(&r::fig(6, 0., t), 0.); [OX[3] + p[0], p[1]] }, |n| n.0);
    let a = nara(p[1] + 0.5 * 777. * NS * K); l.push((p[0], 95. * (0.6 + 0.4 * a), a));
    // sängens: en mjuk under hela sängen, och en liten där varje ben står (två fram, två bak)
    let sang: Vec<S<'a>> = if (OX[5] - cx).abs() > 960. / z + 620. { vec![] } else { [(0., -26., 560., 50.), (-522., 1., 76., 14.), (525., 1., 76., 14.), (-440., -47., 64., 12.), (440., -47., 64., 12.)].iter()
        .map(|(x, y, rx, ry)| svgr!(<ellipse cx={f1(OX[5] + x)} cy={f1(SANGFOT + y)} rx={f1(*rx)} ry={f1(*ry)} fill="url(#sangskugga)" />)).collect() };
    svgr!(<g><radialGradient id="sangskugga"><stop offset="0" stop-color="#2E2150" stop-opacity="0.3" /><stop offset="0.55" stop-color="#2E2150" stop-opacity="0.14" /><stop offset="1" stop-color="#2E2150" stop-opacity="0" /></radialGradient>{sang}<g opacity="0.15">{l.into_iter().filter(|p| p.2 > 0. && (p.0 - cx).abs() < 960. / z + p.1).map(|(x, rx, a)| svgr!(<ellipse cx={f1(x)} cy={if x > OX[4] - 700. && x < OX[4] + 700. { MARK + 3. } else { MARK - 3. }} rx={f1(rx)} ry={f1((rx * 0.11).clamp(10., 26.))} fill="#2E2150" opacity={format!("{a:.3}")} />)).collect::<Vec<_>>()}</g></g>)
}

// ---- ljuset och titeln (2026-12-30) ----
/// Varmt ljus mitt i bilden och en mörklila vinjett i hörnen, bara på väggen (mellan väggen och kritstrecket): väggen får djup, den som bilden
/// handlar om står i ljuset, och golvet förblir benvitt
fn ljuset<'a>([_, cy, z]: [f64; 3]) -> S<'a> {
    let golv = ((MARK - 70. - cy) * z + 540.).clamp(0., 1080.);
    svgr!(<g><clipPath id="ovan-golvet"><rect width="1920" height={f1(golv)} /></clipPath><radialGradient id="lampa" cx="50%" cy="42%" r="62%"><stop offset="0" stop-color="#FFEFD2" stop-opacity="0.24" /><stop offset="0.55" stop-color="#FFEFD2" stop-opacity="0.07" /><stop offset="1" stop-color="#FFEFD2" stop-opacity="0" /></radialGradient>
        <radialGradient id="vinjett" cx="50%" cy="46%" r="75%"><stop offset="0.58" stop-color="#2A1F4A" stop-opacity="0" /><stop offset="1" stop-color="#2A1F4A" stop-opacity="0.2" /></radialGradient>
        <g clip-path="url(#ovan-golvet)"><rect width="1920" height="1080" fill="url(#lampa)" /><rect width="1920" height="1080" fill="url(#vinjett)" /></g></g>)
}
/// Natten: rummet mörknar till skymningsblått när kaninen blundar, med ljuset kvar som en nattlampa över kudden (film::natt)
fn natten<'a>(t: f64, [cx, cy, z]: [f64; 3]) -> S<'a> {
    let n = film::natt(t);
    if n <= 0. { return Svgr::empty(); }
    let (x, y) = ((OX[5] - 90. - cx) * z + 960., (SANGFOT - 330. - cy) * z + 540.);
    svgr!(<g><radialGradient id="natt" gradientUnits="userSpaceOnUse" cx={f1(x)} cy={f1(y)} r={f1(1050. * z)}><stop offset="0" stop-color="#F6EEF4" /><stop offset="0.4" stop-color="#C3BCE4" /><stop offset="1" stop-color="#7A74B6" /></radialGradient>
        <rect width="1920" height="1080" fill="url(#natt)" opacity={format!("{n:.3}")} style="mix-blend-mode:multiply" /></g>)
}
/// Titeln på väggen ovanför kaninen (världens px): en färg på hela texten (Sanna 2027-01-01), orden poppar in ett i taget, svävar svagt, glimtar, och flyger upp som klistermärkena före närbilden
fn titeln<'a>(t: f64) -> S<'a> {
    let ut = *film::TITEL_UT;
    if t > ut + 0.8 { return Svgr::empty(); }
    const X: f64 = film::HEJ;   // där kaninen stannar
    let lyft = |i: usize| { let k = e(t, ut + 0.07 * i as f64, ut + 0.07 * i as f64 + 0.5); 700. * k * k };
    let ord: Vec<S<'a>> = [("Vad", -507., -2.), ("gör", -181., 1.5), ("kaninen?", 328., -1.)].into_iter().enumerate().map(|(i, (o, x, v))| {
        let a = film::TITEL_IN[0] + film::TITEL_IN[1] * i as f64; let k = e(t, a, a + 0.16);
        if k <= 0. { return Svgr::empty(); }
        let s = k * (1. + 0.07 * stund(t, a + 0.06, a + 0.44, 0.15));
        let tr = format!("translate({} {}) rotate({}) scale({s:.3})", f1(X + x), f1(150. + 3. * sv(0.3, t + 0.9 * i as f64) - lyft(i)), f1(v - 7. * (1. - k)));
        svgr!(<g transform={tr} font-family="Fredoka" font-weight="600" font-size="165" text-anchor="middle">
            <text x="0" y="9" fill="#4F3D7E" opacity="0.55">{o}</text><text x="0" y="0" fill={PAPPER}>{o}</text></g>) }).collect();
    let a = film::TITEL_IN[0] + 2. * film::TITEL_IN[1] + 0.1;
    let glimtar: Vec<S<'a>> = [(-680., 62., 30., 0.), (718., 38., 34., 0.12), (595., 205., 18., 0.24), (-572., 200., 16., 0.3)].into_iter().enumerate().map(|(i, (x, y, r, d))| {
        let q = i as f64; glimt(X + x, y - lyft(i % 3), r * e(t, a + d, a + d + 0.18) * (0.78 + 0.22 * sv(0.55, t + 0.4 * q)) * (1. - e(t, ut, ut + 0.3)), 10. * sv(0.35, t + q)) }).collect();
    svgr!(<g>{ord}{glimtar}</g>)
}

/// Den öppna boken sedd utifrån, som när grisen läser (Sanna 2026-12-25: "you should see outside of book"): pärmarna mot oss (parmarna.png, boken.py)
/// och sidorna mot grisen, så att bara deras överkant syns. 1100 × 760 px med ryggen på x 550, bokens mitt på y 400.
/// vand 0–1: bladet vänds bakom pärmarna, från grisens högra sida till den vänstra (vänster till höger för oss)
fn boken<'a>(ctx: C<'_, 'a, '_>, m: M, vand: f64, k: Tz) -> S<'a> {
    const X: f64 = 550.; const Y0: f64 = 80.;
    let im = ctx.get_image("parmarna.png").expect("pärmarna");
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    // en sida: ytterkanten b från ryggen, u hur högt den står över pärmen vid ytterkanten
    let sida = |b: f64, u: f64| { let y = Y0 + 40. * (b.abs() / 480.).min(1.); format!("M{X} {} Q{} {} {} {} V{} H{X}Z", Y0 - 16., f1(X + 0.5 * b), f1(Y0 - 34. - 0.6 * u), f1(X + b), f1(y - 24. - u), Y0 + 300.) };
    let mut l: Vec<S<'a>> = vec![];
    for (b, f) in [(484., "#EADFC8"), (474., "#FBF5E6")] { for sg in [-1., 1.] { l.push(svgr!(<path d={sida(sg * b, if b > 480. { 0. } else { -8. })} fill={f} stroke="#DCCDAA" stroke-width="3" stroke-linejoin="round" />)); } }
    if vand > 0. && vand < 1. { let (c, sn) = ((PI * vand).cos(), (PI * vand).sin());
        l.push(svgr!(<path d={sida(-474. * c, 78. * sn)} fill="#FFFAEE" stroke="#D8C9A4" stroke-width="5" stroke-linejoin="round" />)); }
    l.push(svgr!(<image href={im.href()} x={X - w / 2.} y={Y0} width={w} height={h} />));
    ram("boken", m, BOK * K, k, 1100., 760., svgr!(<g>{l}</g>))
}
