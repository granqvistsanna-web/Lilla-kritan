//! Filmen ritad: klockbilden, papperet, sakerna, kaninen, tassarna ovanpå sakerna, kritan, märkena och textremsan. Talen kommer ur
//! rorelser.rs (rörelserna) och film.rs (raderna, tiderna, kameran).
//! LAGE=prov ger riggprovet (rorelser/rorelser-prov.mp4), LAGE=marke de sju bilderna till klistermärkena (ruta 0–6, genomskinliga,
//! mitten 1080 × 1080; gungan klipps med en cirkel med radien 520, för repen och bjälken går ut över plattan).
//! TEXT=0 tar bort textremsan med Malins repliker, TEXT=1 visar den också när rösten finns.
use crate::{film::{self, Nu, Vy}, rorelser::{self as r, *}};
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::{kanel, klistermarke::skiva_bild, kritan_ritar::{Kritan, Ruta, Tider, kontur}, ljud::{self, Ljud}, rigg::{kl, mix, mjuk}, v2};
use crate::r112::{BS, FS, GREPP, HF, HX, LAPP, LER, PALL, PIP, SLAG, bad_skum, borst_skum, borste, vid_hf};
use std::f64::consts::PI;

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
use crate::film::ROT;
const PAPPER: &str = "#FAF8F2";
const LINJE: &str = "#D9CDB6";

type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;
/// en kanin så här långt bort ritas inte alls: scenens saker utan kaninen (`resan`)
const BORTA: f64 = -9e4;
/// tiden (brusbilden) och kamerans zoom, som kant och line boil räknas mot
#[derive(Clone, Copy)] struct Tz { t: f64, z: f64 }

// ---- kopierat ur 112:s video.rs (privat där), utan grisen ----
fn f1(x: f64) -> String { format!("{x:.1}") }
/// något i egna px med matrisen m till världen, med vit kant (3 px i bild utöver bildens egen 1 %) och line boil. s: m:s skala
fn ram<'a>(id: &str, m: M, s: f64, k: Tz, w: f64, h: f64, inne: S<'a>) -> S<'a> {
    let vb = (-160., -160., w + 320., h + 320.);
    svgr!(<g transform={svg(mul(m, fl(vb.0, vb.1)))}>{v2::ram(id, vb, s * k.z, k.t, inne)}</g>)
}
fn bild<'a>(ctx: C<'_, 'a, '_>, fil: &str) -> S<'a> {
    match ctx.get_image(fil) { Some(im) => { let [w, h] = matt(ctx, fil); svgr!(<image href={im.href()} width={w} height={h} />) }, None => { eprintln!("bilden saknas: {fil}"); Svgr::empty() } }
}
/// kaninens delar är alltid 1024 rutor breda, även när förhandsvisningen byggs med bilder i halv storlek (forhand.sh)
fn matt(ctx: C<'_, '_, '_>, fil: &str) -> P2 { if fil.starts_with("kanel-") { [1024.; 2] } else { ctx.get_image(fil).map_or([100., 100.], |im| [im.metadata.width as f64, im.metadata.height as f64]) } }
/// en sak ur media/: matrisen m från bildens px till världen
fn sak<'a>(ctx: C<'_, 'a, '_>, fil: &str, m: M, s: f64, k: Tz) -> S<'a> { let [w, h] = matt(ctx, fil); ram(fil.trim_end_matches(".png"), m, s, k, w, h, bild(ctx, fil)) }
/// bildens punkt p i världens q, vriden v grader
fn vid(p: P2, q: P2, v: f64, s: f64) -> M { mul(mul(mul(fl(q[0], q[1]), vr(v)), sk(s, s)), fl(-p[0], -p[1])) }
fn figur<'a>(ctx: C<'_, 'a, '_>, q: &Fig, folj: kanel::Ny, saker: &Saker, k: Tz) -> S<'a> {
    if q.x <= BORTA { return Svgr::empty(); }
    let mut p = q.p.clone();
    // en tass som scenen ritar: riggens egen arm göms (hand 1 och fram 1 utan -klapp-bild i media/)
    p.hand = 1.;
    for i in 0..2 { p.fram[i] = if q.hand[i].k > 0. { 1. } else { 0. }; }
    let vb = v2::VB;
    let ny = kanel::Ny { boj_ora: [folj.boj_ora[0] + q.vat[0], folj.boj_ora[1] + q.vat[1]], ..folj };
    let inne = kanel::rita_ny(ctx, &q.f, &p, K * q.sk * k.z, k.t, &kanel::Tillagg { lagg: &|_| Svgr::empty(), byt_ben: [false; 2] }, &kanel::Ritning { vb, gang: true, ..Default::default() }, &ny);
    svgr!(<g>{armar(ctx, q, k, false, [true; 2], saker)}<g transform={svg(mul(q.plats(), fl(vb.0, vb.1)))}>{inne}</g></g>)
}
/// Armarna som scenen styr, en hel arm i taget. Bakom kroppen ligger armen med hel rot, framför samma arm på samma plats (-fram) med roten
/// tonad i en mask. Var den tonas, eller om den slutar vid kroppens kant, räknas i `r::rot`. syns: vilka armar som ritas.
fn armar<'a>(ctx: C<'_, 'a, '_>, q: &Fig, k: Tz, fram: bool, syns: [bool; 2], saker: &Saker) -> S<'a> {
    if q.x <= BORTA { return Svgr::empty(); }
    let h = &q.rigg().d["HAND"];
    let delar: Vec<S<'a>> = (0..2).filter(|i| syns[*i] && q.hand[*i].k > 0.).map(|i| {
        let (n, pos) = (if i == 1 { "r" } else { "l" }, q.tass(i));
        let hp = [h[n][0].as_f64().unwrap(), h[n][1].as_f64().unwrap()];
        let hel = bild(ctx, &format!("kanel-arm-{n}.png"));
        let (c, sg) = (q.hand[i].rikt.to_radians().cos(), if i == 0 { 1. } else { -1. });
        let z = r::rot(q, i, saker);
        // pekar armen inåt skulle rotens ände sticka ut vid sidan: då glider den hela armen in bakom kroppen.
        // roten går 188 px bakåt från tassens mitt; så långt utanför kroppens ellips (30 px innanför kanten) når den
        let ([cx, cy, rx, ry], sn) = (q.rigg().kropp, q.hand[i].rikt.to_radians().sin());
        let bredd = rx * (1. - ((pos.0[1] + 188. * sn - cy) / ry).powi(2)).max(0.).sqrt() - 30.;
        let ute = (sg * (cx - pos.0[0]) + 188. * c - bredd).max(0.);
        let in_ = z.in_ + if fram || z.ton.is_none() { 0. } else { sg * ute * q.hand[i].k * e(c, 0., 0.6) };
        // sträckt längs armen, kring tassens mitt
        let (x, y, g) = (0.76 * sg, -0.65, z.drag - 1.);
        let m = mul(vid(hp, [pos.0[0] + in_, pos.0[1]], pos.1, 1.), kring([1. + g * x * x, g * x * y, g * x * y, 1. + g * y * y, 0., 0.], hp));
        let arm = svgr!(<g transform={svg(m)}>{match z.ton { Some(t) if fram => rot(n, hp, sg, t.map(|d| d / z.drag), bild(ctx, &format!("kanel-arm-{n}-fram.png")), hel), _ => hel }}</g>);
        let smal = z.ton.is_some_and(|t| t[1] - t[0] < 24.);
        if !fram || z.ton.is_some() && !smal { return arm; }
        // den korta toningen vid kroppens kant (klossen lyfts): armens hörn klipps innanför den vita kanten, men tassen får nå utanför
        let (bak, agg, rand, tass) = if smal { ("#000", "#fff", 24., 100.) } else { ("#fff", "#000", 0., 0.) };
        let mid = format!("utanfor-{n}");
        svgr!(<g mask={format!("url(#{mid})")}><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200"><rect x="-700" y="-760" width="2500" height="2200" fill={bak} /><path d={r::AGG} transform={svg(r::tryck(q))} fill={agg} stroke="#000" stroke-width={rand} /><circle cx={pos.0[0]} cy={pos.0[1]} r={tass} fill="#fff" /></mask>{arm}</g>)
    }).collect();
    if delar.is_empty() { return Svgr::empty(); }
    let (vb, s) = (v2::VB, K * q.sk * k.z);
    let id = if fram { "kf" } else { "kb" };
    let inne = svgr!(<g transform={svg(q.grupp())}>{delar}</g>);
    if !fram { return svgr!(<g transform={svg(mul(q.plats(), fl(vb.0, vb.1)))}>{v2::ram(id, vb, s, k.t, inne)}</g>); }
    let (bid, url) = (format!("{id}-boil"), format!("url(#{id}-boil)"));
    svgr!(<g transform={svg(q.plats())}><filter id={bid} filterUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={(k.t * 6.).floor() as i64 % 50 + 1} /><feDisplacementMap in="SourceGraphic" scale={2.5 / s} /></filter>
        <g filter={url}>{inne}</g></g>)
}
/// Den främre armen: -fram-bilden slutar i ett rakt snitt 104 px bakom tassens mitt, så en remsa av den hela armen fortsätter den (utan vita
/// kanter), och roten tonas: hel till a, borta från b (px från tassens mitt).
fn rot<'a>(n: &str, hp: P2, sg: f64, [a, b]: P2, fram: S<'a>, hel: S<'a>) -> S<'a> {
    let (gid, mid, cid) = (format!("rotton-{n}"), format!("rotmask-{n}"), format!("rotremsa-{n}"));
    let (ton, mask, remsa) = (format!("url(#{gid})"), format!("url(#{mid})"), format!("url(#{cid})"));
    let p = |d: f64, w: f64| [hp[0] + sg * (0.76 * d - 0.65 * w), hp[1] - 0.65 * d - 0.76 * w];   // d px från tassen mot axeln, w px åt sidan
    let ([ax, ay], [bx, by]) = (p(b, 0.), p(a, 0.));
    let bana = [p(100., -40.), p(100., 28.), p(174., 18.), p(174., -41.)].map(|[x, y]| format!("{x:.1} {y:.1}")).join(" L");
    svgr!(<g><linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={ax} y1={ay} x2={bx} y2={by}><stop offset="0" stop-color="#000" /><stop offset="1" stop-color="#fff" /></linearGradient>
        <mask id={mid} maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill={ton} /></mask>
        <clipPath id={cid}><path d={format!("M{bana}Z")} /></clipPath>
        <g mask={mask}><g clip-path={remsa}>{hel}</g>{fram}</g></g>)
}
fn tassar<'a>(ctx: C<'_, 'a, '_>, q: &Fig, k: Tz, saker: &Saker) -> S<'a> { armar(ctx, q, k, true, [true; 2], saker) }
/// en tuss skum (041): fem cirklar, ljusblå kontur
fn tuss<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    if r < 0.8 { return Svgr::empty(); }
    let c = [(0., 0., 1.), (-0.8, 0.25, 0.7), (0.8, 0.2, 0.75), (-0.35, -0.55, 0.65), (0.4, -0.5, 0.6)];
    let ring: Vec<S<'a>> = c.iter().map(|(a, b, q)| svgr!(<circle cx={f1(x + a * r)} cy={f1(y + b * r)} r={f1(q * r + 0.07 * r + 1.)} fill="#c4dfea" />)).collect();
    let vit: Vec<S<'a>> = c.iter().map(|(a, b, q)| svgr!(<circle cx={f1(x + a * r)} cy={f1(y + b * r)} r={f1(q * r)} fill="#fff" />)).collect();
    svgr!(<g>{ring}{vit}</g>)
}
fn glimt<'a>(x: f64, y: f64, r: f64, v: f64) -> S<'a> {
    if r < 0.5 { return Svgr::empty(); }
    svgr!(<path transform={format!("translate({} {}) rotate({}) scale({})", f1(x), f1(y), f1(v), f1(r))} d="M0 -1 L0.2 -0.2 L1 0 L0.2 0.2 L0 1 L-0.2 0.2 L-1 0 L-0.2 -0.2Z" fill="#fff0a8" stroke="#e6b422" stroke-width="0.09" stroke-linejoin="round" />)
}
/// kranens stråle (112)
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
    ram(id, vid_hf(), HF, k, 802., 775., svgr!(<g fill="none" stroke-linecap="butt" stroke-linejoin="round">
        <path d={d} stroke="#8d989e" stroke-width="38" /><path d={d} stroke="#c8d1d6" stroke-width="30" /><path d={d} stroke="#e6ecef" stroke-width="9" transform="translate(-5 0)" />
        <rect x="578" y="-26" width="48" height="16" rx="6" fill="#a9b4ba" stroke="none" />
        <circle cx="654" cy="152" r="25" fill="#e8705a" stroke="none" /><circle cx="742" cy="152" r="25" fill="#8fc4e6" stroke="none" /><rect x="666" y="160" width="64" height="22" rx="9" fill="#a9b4ba" stroke="none" /></g>))
}
fn handfat<'a>(ctx: C<'_, 'a, '_>, k: Tz) -> S<'a> { sak(ctx, "handfatet-utan-kran.png", vid_hf(), HF, k) }
/// tänderna i den öppna munnen, klippta av munnens form (samma bana som i kanel.rs): en kort vit rad uppe och mitt i den kaninens två långa
/// framtänder (30/12 kväll, *"longer front teeth"*)
fn tander<'a>(q: &Fig) -> S<'a> {
    let [rx, ry, d, my] = q.f.mun;
    let (cx, h) = (512. + q.f.le_x, ry * 4. / 3.);
    let topp = h * (1. - d);
    let bana = format!("M{} {my} C{} {} {} {} {} {my} C{} {} {} {} {} {my}Z", f1(cx - rx), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx));
    let streck: String = [-2.6, -1.8, 1.8, 2.6].iter().map(|i| format!("M{} {} V{} ", f1(cx + rx * i / 3.6), f1(my - 4.), f1(my + 0.26 * h))).collect();
    // framtänderna: var sin rundad tand, från läppen och nästan ner till munnens botten
    let (b, l) = (0.27 * rx, 0.66 * h);
    let fram: Vec<S<'a>> = [cx - b - 0.6, cx + 0.6].iter().map(|x| svgr!(<path d={format!("M{} {} h{} v{} q0 {} {} {} h{} q{} 0 {} {}Z", f1(*x), f1(my - 8.), f1(b), f1(l + 8. - 5.), 5., -5., 5., f1(10. - b), -5., -5., -5.)} fill="#fff" stroke="#cfd6da" stroke-width="1.8" />)).collect();
    svgr!(<g><clipPath id="munnen"><path d={bana.clone()} /></clipPath><g clip-path="url(#munnen)"><rect x={cx - rx} y={my - 6.} width={2. * rx} height={0.27 * h + 6.} fill="#fff" /><path d={streck} stroke="#dfe3e6" stroke-width="1.6" />{fram}</g>
        <path d={bana} fill="none" stroke="#5e1f14" stroke-width="3" /></g>)
}
/// Nallen (112:s): bilden saknar ansikte, det ritas här
fn nalle<'a>(ctx: C<'_, 'a, '_>, (q, v, blund): (P2, f64, f64), k: Tz) -> S<'a> {
    let ogon: Vec<S<'a>> = [352., 498.].iter().map(|x| if blund > 0.5 { svgr!(<path d={format!("M{} 246 Q{x} 268 {} 246", x - 24., x + 24.)} fill="none" stroke="#140c08" stroke-width="9" stroke-linecap="round" />) }
        else { svgr!(<g><ellipse cx={*x} cy="246" rx="20" ry={f1(27. * (1. - 1.6 * blund))} fill="#140c08" /><circle cx={x - 6.} cy="236" r={f1(7.5 * (1. - 1.6 * blund))} fill="#fff" /></g>) }).collect();
    ram("nalle", vid([425., 430.], q, v, NS * K), NS * K, k, 848., 856., svgr!(<g>{bild(ctx, "nalle-v2-ljus-tunn.png")}
        <ellipse cx="425" cy="314" rx="70" ry="52" fill="#F1DFC1" /><ellipse cx="425" cy="300" rx="20" ry="14" fill="#3a1d12" />
        <path d="M425 312 V326 M403 332 Q414 344 425 334 Q436 344 447 332" fill="none" stroke="#3a2a22" stroke-width="6" stroke-linecap="round" />
        <ellipse cx="306" cy="304" rx="28" ry="17" fill="#ec8f96" opacity="0.8" /><ellipse cx="544" cy="304" rx="28" ry="17" fill="#ec8f96" opacity="0.8" />
        {ogon}</g>))
}

/// badkaret, skummet längs kanten (vag: hur mycket det guppar), ankan och dropparna (112)
fn kar<'a>(ctx: C<'_, 'a, '_>, k: Tz) -> S<'a> { sak(ctx, "badkar-bla-kran-tunn.png", vid([522., 660.], [TX, MARK], 0., KARS), KARS, k) }
fn skum_x(i: usize) -> f64 { TX + KST * (37. * i as f64 - 292.) }
fn kantskum<'a>(m: f64, s: f64, vag: f64, fram: bool) -> Vec<S<'a>> {
    (0..12).map(|i| { let q = i as f64; let x = skum_x(i);
        let r = KST * (17. + 13. * (2.3 * q + if fram { 0. } else { 1.1 }).sin().abs()) * m;
        tuss(x + if fram { 0. } else { 16. }, KANT - if fram { 2. } else { 14. } - 0.3 * r + 2.5 * sv(0.5, s + 0.23 * q) - 7. * vag * sv(1.6, s + 0.31 * q), r) }).collect()
}
fn anka<'a>(ctx: C<'_, 'a, '_>, q: P2, v: f64, b: f64, k: Tz) -> S<'a> {
    const A: f64 = 0.175;
    // bilden är gjord utan öga: det ritas här (rekvisita/badanka.md)
    ram("badanka", mul(mul(mul(fl(q[0], q[1]), vr(v)), sk(A * (1. + b), A * (1. - b))), fl(-370., -650.)), A, k, 716., 661., svgr!(<g>{bild(ctx, "badanka.png")}
        <ellipse cx="222" cy="132" rx="25" ry="32" fill="#241812" /><circle cx="213" cy="119" r="10" fill="#fff" /></g>))
}
fn droppe<'a>(x: f64, y: f64, s: f64, op: f64) -> S<'a> {
    svgr!(<path d={format!("M{} {} Q{} {} {} {} Q{} {} {} {} Q{} {} {} {}Z", f1(x), f1(y - 14. * s), f1(x + 9. * s), f1(y), f1(x), f1(y + 7. * s), f1(x), f1(y + 7. * s), f1(x), f1(y + 7. * s), f1(x - 9. * s), f1(y), f1(x), f1(y - 14. * s))} fill="#9fd4ee" stroke="#fff" stroke-width="2.5" opacity={op} />)
}
/// droppar som flyger i en båge: (x, y, vx, vy, tid)
fn droppar<'a>(l: &[(f64, f64, f64, f64, f64)], s: f64) -> Vec<S<'a>> {
    l.iter().enumerate().filter_map(|(i, &(x, y, vx, vy, t0))| {
        let u = s - t0;
        let ny = y + vy * u + 550. * u * u;
        (u > 0. && u < 1.2 && ny < MARK).then(|| droppe(x + vx * u, ny, 1. + 0.3 * (i as f64 * 1.7).sin(), kl(0., 1., u / 0.06)))
    }).collect()
}

// ---- klockbilden ----
/// klockans mitt i bild, och bildens mått: mitten, tavlans radie, skalan (ramen 320 px)
const KLOCKA: P2 = [film::STOR[0], film::STOR[1]]; const KM: P2 = [448.5, 446.5]; const TAVLA: f64 = 352.; const KSK: f64 = 320. / 425.5;
/// punkten på radien a·tavlan vid klockslaget h
fn tim(a: f64, h: f64) -> P2 { let v = visare(h).to_radians(); [KM[0] + a * TAVLA * v.sin(), KM[1] - a * TAVLA * v.cos()] }
/// skuggan under klockan, solen och månen
fn skugga<'a>(inne: S<'a>) -> S<'a> { svgr!(<g filter="url(#skugga)">{inne}</g>) }
fn himlen<'a>([v, r]: P2, id: &str, st: f64, k: Tz, inne: S<'a>) -> S<'a> {
    let v = v.to_radians();
    // kanten är 9 px i den stora bilden som i facit: 3 px i ramen och 6 px vitt i bilden själv, så att line boil är 2,5 px i alla storlekar
    skugga(svgr!(<g>{ram(id, vid([120.; 2], [KLOCKA[0] + r * v.cos(), KLOCKA[1] - r * v.sin()], 0., st), st, k, 240., 240., inne)}</g>))
}
/// klockans läge och tillägg i filmen: plats = [x, y, skala] (`film::klockan`), bage = solens och månens avstånd mot klockbildens, visarna =
/// `film::svaret`, fyll = hur långt bilden har vuxit inifrån (kritan har ritat), himmel = solens och månens synlighet,
/// stuns = klockans storlek, vick = grader, puls = månens storlek
/// gnista = (siffran som tänds, s sedan den tändes): fem krit-gnistor far ut från plattan
#[derive(Clone, Copy)] struct Kl { plats: [f64; 3], bage: f64, visarna: [P2; 2], fyll: f64, himmel: f64, stuns: f64, vick: f64, puls: f64, gnista: (usize, f64) }
/// visarna i vila: [tjocklek, grader]
const VILA: [P2; 2] = [[1., 0.]; 2];
const HEL: Kl = Kl { plats: film::STOR, bage: 1., visarna: VILA, fyll: 1., himmel: 1., stuns: 1., vick: 0., puls: 1., gnista: (0, -1.) };
fn solbild<'a>() -> S<'a> {
    let stralar: String = (0..8).map(|i| { let (a, b) = (PI * i as f64 / 4.).sin_cos(); format!("M{} {} L{} {} ", f1(120. + 76.8 * b), f1(120. + 76.8 * a), f1(120. + 97.2 * b), f1(120. + 97.2 * a)) }).collect();
    svgr!(<g><circle cx="120" cy="120" r="66" fill="#fff" /><path d={stralar.clone()} stroke="#fff" stroke-width="27.6" stroke-linecap="round" fill="none" /><circle cx="120" cy="120" r="60" fill="#FFC933" /><path d={stralar} stroke="#FFC933" stroke-width="15.6" stroke-linecap="round" fill="none" /></g>)
}
fn manbild<'a>(st: f64) -> S<'a> {
    let stjarna: String = (0..10).map(|i| { let (a, q) = ((-90. + 36. * i as f64).to_radians(), if i % 2 == 1 { 8.3 } else { 18.4 }); format!("{}{} {} ", if i == 0 { "M" } else { "L" }, f1(q * a.cos()), f1(q * a.sin())) }).collect::<String>() + "Z";
    svgr!(<g><circle cx="120" cy="120" r="98" fill="#fff" /><circle cx="120" cy="120" r="92" fill="#34497A" />
        <path d="M115.4 69.4 a50.6 50.6 0 1 0 46 71.8 a41.4 41.4 0 1 1 -46 -71.8Z" fill="#FFE9A6" />
        <path transform={format!("translate(158.6 85) scale({:.3})", st.max(0.001))} d={stjarna} fill="#FFE9A6" /></g>)
}
/// klockan i bildens px: plattorna (storlek och siffrans hopp), siffrorna, lilla visaren på h och stora på tolv
fn urtavla<'a>(ctx: C<'_, 'a, '_>, h: f64, [liten, stor]: [P2; 2], platta: Platta, farg: Farg, (tand, u): (usize, f64)) -> S<'a> {
    let mut l: Vec<S<'a>> = vec![bild(ctx, "klocka-rod-tom.png")];
    for t in 1..=12 { let ([a, _], q) = (platta(t), tim(0.75, t as f64)); if a > 0.01 { l.push(svgr!(<circle cx={f1(q[0])} cy={f1(q[1])} r={f1(0.19 * TAVLA * a)} fill={farg(t)} />)); } }
    for t in 1..=12 { let ([_, hopp], q) = (platta(t), tim(0.75, t as f64));
        l.push(svgr!(<text x={f1(q[0])} y={f1(q[1] + 0.088 * TAVLA - 0.05 * TAVLA * hopp)} font-family="Fredoka" font-weight="600" font-size={0.25 * TAVLA} text-anchor="middle" fill="#4A3B33">{t.to_string()}</text>)); }
    let visaren = |a: f64, h: f64, farg: &'static str, w: f64| { let q = tim(a, h); svgr!(<path d={format!("M{} {} L{:.2} {:.2}", KM[0], KM[1], q[0], q[1])} stroke={farg} stroke-width={w * TAVLA} stroke-linecap="round" fill="none" />) };
    l.push(visaren(0.61, stor[1] / 30., "#3E6FA8", 0.06 * stor[0])); l.push(visaren(0.43, h + liten[1] / 30., "#E0533D", 0.115 * liten[0]));
    l.push(svgr!(<circle cx={KM[0]} cy={KM[1]} r={0.075 * TAVLA} fill="#4A3B33" />));
    // siffran tänds: fem gnistor far ut från plattan och slocknar (0,8 s). Två går in mot mitten på var sin sida om visaren och tre ut på den
    // röda ramen, ingen i sidled: där står grannsiffrorna
    if (0. ..0.8).contains(&u) { let (q, p) = (tim(0.75, tand as f64), u / 0.8);
        let mot = (KM[1] - q[1]).atan2(KM[0] - q[0]);
        for (j, v) in [-40f64, 40., 130., 180., -130.].into_iter().enumerate() { let (a, d) = (mot + v.to_radians(), TAVLA * (0.2 + 0.14 * (1. - (1. - p).powi(3))));
            l.push(glimt(q[0] + d * a.cos(), q[1] + d * a.sin(), 38. * (PI * p).sin().powf(0.6), 50. * p + 20. * j as f64)); } }
    svgr!(<g>{l}</g>)
}
type Platta<'p> = &'p dyn Fn(usize) -> P2; type Farg<'p> = &'p dyn Fn(usize) -> &'static str;
/// klockbild n vid s: klockslaget, plattorna och deras färg
fn tavla(n: usize, s: f64) -> (f64, impl Fn(usize) -> P2, impl Fn(usize) -> &'static str) { (klockslag(n, s), move |t| platta(n, t, s), move |t| farg(n, t)) }
fn klockan<'a>(ctx: C<'_, 'a, '_>, h: f64, platta: Platta, farg: Farg, x: Kl, k: Tz) -> S<'a> {
    let [px, py, z] = x.plats;
    // kanten och line boil räknas i bild, så skalan går in i ramens zoom
    let k = Tz { z: k.z * z, ..k };
    let bage = |[v, r]: P2| [v, r * x.bage];
    // strålarna snurrar sakta, 7 grader i sekunden
    let sol = himlen(bage(solen(h)), "sol", 1., k, svgr!(<g transform={format!("rotate({:.1} 120 120)", 7. * k.t)}>{solbild()}</g>));
    let (plats, st) = manen(h);
    let mane = himlen(bage(plats), "mane", x.puls, k, manbild(st));
    let inne = urtavla(ctx, h, x.visarna, platta, farg, x.gnista);
    let inne = if x.fyll < 1. { svgr!(<g><clipPath id="klfyll"><circle cx={KM[0]} cy={KM[1]} r={f1(640. * mjuk(x.fyll).powf(1.2))} /></clipPath><g clip-path="url(#klfyll)">{inne}</g></g>) } else { inne };
    // solen och månen går upp och ner bakom klockan
    svgr!(<g transform={svg(mul(mul(fl(px, py), sk(z, z)), fl(-KLOCKA[0], -KLOCKA[1])))}><g opacity={x.himmel}>{sol}{mane}</g>{skugga(ram("klockan", vid(KM, KLOCKA, x.vick, KSK * x.stuns), KSK, k, 898., 894., inne))}</g>)
}

// ---- golvet ----
/// Golvlinjen, från x -5700 till 5700: en svag våg som går om var 950:e px. fas flyttar vågen, så att den ligger still mot sakerna i en resa
fn golvlinje(fas: f64) -> String { (0..14).fold(format!("M{:.1} {MARK}", (fas / 950.).fract() * 950. - 6650.), |a, _| a + " c 160 5 315 -5 475 0 s 315 5 475 0") }

// ---- skuggorna på golvet (2026-12-30, *"polish design"*) ----
/// en mjuk skugga på golvlinjen: mitten x, halva bredden, styrkan 0–1
fn golvskugga<'a>(x: f64, rx: f64, k: f64) -> S<'a> {
    if k <= 0.01 || rx < 4. { return Svgr::empty(); }
    svgr!(<ellipse cx={f1(x)} cy={MARK + 5.} rx={f1(rx)} ry={f1((0.1 * rx).clamp(11., 30.))} fill="url(#golvskugga)" opacity={f1(k)} />)
}
/// skuggan under en sak som står på golvet (bildens nederkant högst 70 px från golvlinjen), annars ingen
fn under<'a>(ctx: C<'_, '_, '_>, fil: &str, m: M) -> S<'a> {
    let [w, h] = matt(ctx, fil);
    let [x, y] = pa(m, [w / 2., h]);
    if (y - MARK).abs() > 70. { Svgr::empty() } else { golvskugga(x, 0.47 * w * m[0].hypot(m[1]), 1.) }
}
/// skuggan under kaninen: mindre och svagare ju högre fötterna är över golvet (hoppen), borta på pallen, i sängen och i badet
fn figskugga<'a>(q: &Fig, golv: f64) -> S<'a> {
    let h = (golv - q.y).max(0.);
    svgr!(<g transform={format!("translate(0 {:.1})", golv - MARK)}>{golvskugga(q.x, q.rigg().kropp[2] * K * (1. - 0.3 * kl(0., 1., h / 150.)), (1. - q.ligg) * (1. - e(h, 15., 115.)))}</g>)
}
/// sängens skugga: en mjuk under hela sängen, och en liten där varje ben står (två fram, två bak)
fn sangskugga<'a>() -> S<'a> {
    let l: Vec<S<'a>> = [(0., -26., 500., 46., 1.), (-429., 1., 62., 12., 1.), (432., 1., 62., 12., 1.), (-362., -39., 52., 10., 0.9), (362., -39., 52., 10., 0.9)].iter()
        .map(|(x, y, rx, ry, k)| svgr!(<ellipse cx={f1(*x)} cy={f1(SANGFOT + y)} rx={f1(*rx)} ry={f1(*ry)} fill="url(#golvskugga)" opacity={f1(*k)} />)).collect();
    svgr!(<g>{l}</g>)
}

/// gungställningen i bildens px (109): ramen med bara en gunga, repen och sitsen flyttade av repets vinkel
fn gunga<'a>(ctx: C<'_, 'a, '_>, vn: f64, m: M, k: Tz) -> S<'a> {
    let stl = || bild(ctx, "gungstallning.png");
    let fasten: Vec<S<'a>> = [489., 781., 1035., 1327.].iter().map(|x| svgr!(<rect x={x - 12.} y="169" width="24" height="20" fill="#fffdf5" />)).collect();
    let rorliga: Vec<S<'a>> = ["rep-l", "rep-r", "sits"].iter().zip(g_delar(vn)).map(|(i, m)| svgr!(<g transform={svg(m)}><g clip-path={format!("url(#{i})")}><g filter="url(#smalkant)">{stl()}</g></g></g>)).collect();
    // bilden ligger 20 px åt vänster i ramen: ramens filteryta slutar vid x 1800 och klippte annars högra benets vita kant
    ram("gungan", mul(m, fl(20., 0.)), GQ, k, 1818., 1187., svgr!(<g transform="translate(-20 0)">
        <filter id="smalkant" x="0" y="0" width="1" height="1"><feMorphology in="SourceAlpha" operator="erode" radius="12" result="a" /><feComposite in="SourceGraphic" in2="a" operator="in" /></filter>
        <clipPath id="rep-l"><rect x="459" y="170" width="60" height="631" /></clipPath>
        <clipPath id="rep-r"><rect x="751" y="170" width="60" height="631" /></clipPath>
        <clipPath id="sits"><rect x="419" y="800" width="430" height="210" /></clipPath>
        <clipPath id="ramen"><path clip-rule="evenodd" d="M0 0H1818V1187H0Z M417 188H1400V1010H417Z" /></clipPath>
        <g clip-path="url(#ramen)">{stl()}</g>{fasten}{rorliga}</g>))
}
/// grästuvorna vid marklinjen när kaninen är ute: några få stora, mjuka former utan kontur, bakom allt annat. Golvet täcker rötterna
fn tuvor<'a>(o: f64) -> S<'a> {
    let l: Vec<S<'a>> = [(-930., 1.), (-760., 0.7), (800., 0.8), (1000., 1.05)].iter().map(|(x, k)| { let x = x + o;
        let blad = |l: &[(f64, f64, f64)]| l.iter().map(|(dx, h, lut)| { let (a, h) = (x + dx * k, h * k);
            format!("M{:.1} {} Q{:.1} {:.1} {:.1} {:.1} Q{:.1} {:.1} {:.1} {}Z ", a - 21. * k, MARK + 12., a - 15. * k + 0.2 * lut * k, MARK - 0.6 * h, a + lut * k, MARK - h, a + 19. * k + 0.4 * lut * k, MARK - 0.5 * h, a + 21. * k, MARK + 12.) }).collect::<String>();
        svgr!(<g><path d={blad(&[(-40., 74., -34.), (8., 112., 5.), (52., 80., 40.)])} fill="#9CCB8B" /><path d={blad(&[(-16., 92., -20.), (32., 88., 22.)])} fill="#B5DBA0" /></g>) }).collect();
    svgr!(<g>{l}</g>)
}

// ---- klippen ----
/// kameran: mitten och zoomen (raka klipp, ingen åkning)
pub fn kam(v: Klipp, s: f64) -> [f64; 3] {
    match v {
        Klipp::Klocka(_) => [960., 540., 1.],
        Klipp::Vaknar | Klipp::Somnar => [0., 440., 1.],
        Klipp::Bygger => if s < BYGG[0] { [-110., 545., 1.15] } else if s < BYGG[1] { [118., 640., 1.9] } else { [110., 520., 1.1] },
        Klipp::Ater => match AT.iter().filter(|t| s >= **t).count() { 0 => [-20., 462., 1.1], 1 => [150., 490., 1.42], 2 => [0., 475., 2.2], _ => [60., 505., 1.25] },
        // gungan: helbild, halvnära när den gungar lågt, helbild när det går högt, halvnära när den stannar
        Klipp::Gungar => match G_KLIPP.iter().filter(|t| s >= **t).count() { 1 => [200., 460., 1.3], 3 => [-120., 400., 1.15], _ => [0., 420., 0.92] },
        Klipp::Dricker => [60., 560., 1.3],
        // badet har två bilder: hela hoppet, och halvnära när kaninen plaskar, med hela badkaret i bild
        Klipp::Badar => BAD_VY,
        Klipp::Plaskar => if s < crate::r112::NARA[1] { [TX, 520., 1.35] } else { BAD_VY },
        Klipp::Borstar => [HX, 560., 1.3],
    }
}
fn klippet<'a>(ctx: C<'_, 'a, '_>, v: Klipp, s: f64, x: &Till, k: Tz) -> Vec<S<'a>> {
    if let Klipp::Klocka(n) = v { let (h, p, f) = tavla(n, s); return vec![klockan(ctx, h, &p, &f, HEL, k)]; }
    let q = r::fig(v, s);
    // öronens och svansens mjuka spetsar följer efter figurens egen rörelse
    let folj = kanel::folj(&|u| { let g = r::fig(v, u); (g.f.clone(), g.p.clone(), [(g.x - q.x) / K, (g.y - q.y) / K]) }, s);
    saker(ctx, v, s, &q, folj, x, k)
}
/// det filmen lägger till i klippet: glid = så långt från sin plats sakerna är (+ höger), andas =
/// täcket 0–1, efter = så länge klippet har stått stilla (dropparna faller ändå), morot = s sedan kritans morot började fyllas, vatten = kranens stråle 0–1, utan_bord = märket "äter" har bara pallen
/// skuggor = mjuka skuggor på golvet under kaninen och sakerna (filmen, inte riggprovet och märkena), fran = radens första sekund i klippet: droppar
/// från slag före den har redan fallit, pallen = på väg till handfatet syns pallen och flaskan där de står
/// gung = så mycket svänger gungan kvar när kaninen har hoppat av, dyk = sekunden i tittut-raden, skagg = skäggets storlek 0–1 (av skum, tills
/// kaninen skakar av sig)
#[derive(Default)] struct Till { gung: f64, dyk: Option<f64>, skagg: f64, glid: f64, efter: f64, fran: f64, pallen: bool, andas: f64, morot: Option<f64>, vatten: f64, utan_bord: bool, skuggor: bool }
fn saker<'a>(ctx: C<'_, 'a, '_>, v: Klipp, s: f64, q: &Fig, folj: kanel::Ny, x: &Till, k: Tz) -> Vec<S<'a>> {
    let till = |m: M| if x.glid == 0. { m } else { mul(fl(x.glid, 0.), m) };
    let folj = kanel::Ny { boj_ora: folj.boj_ora.map(|b| b * (1. - q.ligg)), boj_svans: folj.boj_svans * (1. - q.ligg) };
    let ansikte = mul(mul(q.plats(), q.grupp()), q.ansikte());
    let vid_armen = r::vid_armen(v, s);
    let mut l: Vec<S<'a>> = vec![];
    // skuggorna på golvet ligger under allt annat
    let mut skg: Vec<S<'a>> = vec![figskugga(q, if matches!(v, Klipp::Vaknar | Klipp::Somnar) { FRAMFOR[1] } else { MARK })];
    match v {
        Klipp::Vaknar | Klipp::Somnar => {
            skg.push(sangskugga());
            l.push(sak(ctx, "sangen.png", vid([636., 653.], [0., SANGFOT], 0., SS), SS, k));
            l.push(sak(ctx, "kudde-v2-tunn.png", vid([414., 620.], [-292., MADRASS + 22.], -8., 0.29), 0.29, k));
            let (m, st) = tacke(if v == Klipp::Vaknar { vaknar_tacke(s) } else { somnar_tacke(s) });
            let m = if x.andas > 0. { let y = MADRASS + 60.; mul(mul(fl(0., y), sk(1., 1. + 0.018 * x.andas)), mul(fl(0., -y), m)) } else { m };
            let (tacket, kan) = (sak(ctx, "tacket.png", m, st, k), figur(ctx, q, folj, &vid_armen, k));
            // framför sängen är kaninen framför täcket, i sängen bakom det
            // nallen ligger under täcket, och sitter framför det när det är vikt
            let nallen = nalle(ctx, r::nallen(v, s, q), k);
            l.extend(if if v == Klipp::Vaknar { s > VAKNA_HOPP[0] } else { s < SOMNA_HOPP[0] + SOMNA_HOPP[1] } { [tacket, nallen, kan] } else if (if v == Klipp::Vaknar { vaknar_tacke(s) } else { somnar_tacke(s) }) < 0.02 { [kan, tacket, nallen] } else { [kan, nallen, tacket] });
            l.push(tassar(ctx, q, k, &vid_armen));
        }
        Klipp::Bygger => {
            l.push(figur(ctx, q, folj, &vid_armen, k));
            l.push(armar(ctx, q, k, true, [false, true], &vid_armen));   // klossen ligger på höger tass
            for i in 0..4 { let (p, lut) = kloss(i, s); let (fil, mitt, _) = KLOSS[i];
                let m = vid(mitt, p, lut, KS);
                let m = till(if s >= STALL[i] && !(i == 3 && s > DUNS) { mul(torn_m(s), m) } else { m });
                skg.push(under(ctx, fil, m));
                l.push(svgr!(<g>{ram(["kl0", "kl1", "kl2", "kl3"][i], m, KS, k, matt(ctx, fil)[0], matt(ctx, fil)[1], bild(ctx, fil))}</g>)); }
            l.push(armar(ctx, q, k, true, [true, false], &vid_armen));
        }
        Klipp::Ater => {
            if !x.utan_bord { skg.push(under(ctx, "bordet.png", till(mul(fl(BORD.1[0], BORD.1[1]), sk(BORD.0, BORD.0)))));
            l.push(sak(ctx, "bordet.png", till(mul(fl(BORD.1[0], BORD.1[1]), sk(BORD.0, BORD.0))), BORD.0, k));
            l.push(sak(ctx, "tallrik.png", till(mul(mul(fl(TALLRIK[0], TALLRIK[1]), sk(TS[0], TS[1])), fl(-496., -278.))), (TS[0] * TS[1]).sqrt(), k)); }
            skg.push(under(ctx, "pall-tunn.png", till(vid([PALL_STEG[0], PALL_FOT], [0., MARK], 0., PS))));
            l.push(sak(ctx, "pall-tunn.png", till(vid([PALL_STEG[0], PALL_FOT], [0., MARK], 0., PS)), PS, k));
            l.push(figur(ctx, q, folj, &vid_armen, k));
            // kinderna buktar när den tuggar
            let [t, fas] = tuggar(s);
            if t > 0.01 { l.push(svgr!(<g transform={svg(ansikte)}><ellipse cx={f1(383. + q.f.le_x)} cy="452" rx={f1(30. + 7. * t * (0.5 + 0.5 * fas))} ry={f1(18. + 8. * t * (0.5 + 0.5 * fas))} fill="#ec8f96" opacity={f1(t)} /><ellipse cx={f1(636. + q.f.le_x)} cy="451" rx={f1(30. + 7. * t * (0.5 - 0.5 * fas))} ry={f1(18. + 8. * t * (0.5 - 0.5 * fas))} fill="#ec8f96" opacity={f1(t)} /></g>)); }
            // moroten ligger på höger tass, och vänster håller om den
            l.push(armar(ctx, q, k, true, [false, true], &vid_armen));
            let (p, lut, at, st) = morot(s);
            // i filmen växer bilden fram inuti kritans linje i stället för att poppa upp från noll
            let (st, fyll) = match x.morot { Some(u) if u < 1. => (if u > 0. { 1. + 0.07 * (PI * kl(0., 1., (u - 0.4) / 0.45)).sin() } else { 0. }, mjuk(kl(0., 1., u / 0.5)).powf(1.2)), _ => (st, 1.) };
            if st > 0.01 && at < 880. {
                // bettkanten: två bågar in i moroten där spetsen är borta
                let x = 942. - at;
                let klipp = if at < 1. { "M-200 -200 H1300 V800 H-200Z".to_string() } else { format!("M-200 -200 H{x} V190 q-52 48 0 96 q-52 48 0 96 V800 H-200Z") };
                l.push(ram("morot", vid([512., 286.], p, lut, MS * st), MS * st, k, 1024., 572., svgr!(<g><clipPath id="bett"><path d={klipp} /></clipPath><clipPath id="mofyll"><circle cx="512" cy="286" r={f1(if fyll < 1. { 587. * fyll } else { 2000. })} /></clipPath><g clip-path="url(#bett)"><g clip-path="url(#mofyll)">{bild(ctx, "morot.png")}</g></g></g>)));
            }
            l.push(armar(ctx, q, k, true, [true, false], &vid_armen));
        }
        Klipp::Dricker => {
            let m = till(mul(fl(PALL_D[0], PALL_D[1]), sk(PALL.0, PALL.0)));
            skg.push(under(ctx, "pall-tunn.png", m));
            l.push(sak(ctx, "pall-tunn.png", m, PALL.0, k));
            l.push(figur(ctx, q, folj, &vid_armen, k));
            l.push(flaskan(ctx, s, x.glid, k));
            l.push(tassar(ctx, q, k, &vid_armen));
        }
        Klipp::Gungar => {
            // en skugga under var sida av ramen och en svag under sitsen. Kaninen står framför ramen och repen, och hoppar rakt upp på sitsen
            for (a, rx, st) in [(200., 190., 1.), (1610., 190., 1.), (909., 300., 0.5)] { skg.push(golvskugga(pa(gunga_m(), [a, 0.])[0] + x.glid, rx, st)); }
            l.push(gunga(ctx, g_vn(s) + x.gung, till(gunga_m()), k));
            l.push(figur(ctx, q, folj, &vid_armen, k));
        }
        Klipp::Badar | Klipp::Plaskar => {
            let plaskar = v == Klipp::Plaskar;
            let (m, vag) = if plaskar { (1., SLAG.iter().map(|(t, _)| stund(s, *t, t + 0.6, 0.2)).sum::<f64>().min(1.) + stund(s, 6.4, 7.4, 0.3)) } else { (bad_skum(s).0, stund(s, 1.9, 3.2, 0.3)) };
            let flytt = svg(till(fl(0., 0.)));
            // tittut: kaninen står stilla i klippet medan skummet och ankan guppar vidare
            let gupp = if x.dyk.is_some() { s + x.efter } else { s };
            skg.push(under(ctx, "badkar-bla-kran-tunn.png", till(vid([522., 660.], [TX, MARK], 0., KARS))));
            l.push(svgr!(<g transform={flytt.clone()}>{kantskum(m * 0.9, gupp, vag, false)}</g>));
            // över badkaret syns bara det som är ovanför kanten (fötterna är över den när de passerar änden)
            // skägget och mössan av skum, och i tittut går också tassarna ner bakom kanten
            let g = x.skagg;
            let skum: Vec<S<'a>> = if g <= 0. { vec![] } else { [(-74., 474., 25.), (-44., 506., 32.), (0., 524., 38.), (44., 506., 32.), (74., 474., 25.), (-46., 226., 28.), (46., 226., 28.), (0., 202., 40.)].iter().map(|(x, y, r)| tuss(512. + x, *y, r * g)).collect() };
            let kan = svgr!(<g>{figur(ctx, q, folj, &vid_armen, k)}<g transform={svg(ansikte)}>{skum}</g>{if x.dyk.is_some() { tassar(ctx, q, k, &vid_armen) } else { Svgr::empty() }}</g>);
            l.push(if q.x > TX - 500. * KARS { svgr!(<g><clipPath id="vattnet"><rect x="-1200" y="-900" width="2600" height={KANT + 30. + 900.} /></clipPath><g clip-path="url(#vattnet)">{kan}</g></g>) } else { kan });
            l.push(svgr!(<g transform={flytt}>{kar(ctx, k)}{kantskum(m, gupp, vag, true)}</g>));
            if x.dyk.is_none() { l.push(tassar(ctx, q, k, &vid_armen)); }
            let (mut d, mut stank) = (vec![], vec![]);
            if plaskar {
                // stänket mot oss (rad 75): några droppar från båda tassarna växer, flyger ut åt sidorna och uppåt och är utanför bilden innan de faller
                let u = s + x.efter - 3.35;
                if x.fran > 0. && (0. ..0.9).contains(&u) { stank = [(-105., -560., -760.), (-85., -330., -900.), (-120., -780., -560.), (90., 560., -800.), (75., 300., -930.), (110., 800., -520.)].iter().enumerate()
                    .map(|(i, (dx, vx, vy))| { let u = (u - 0.025 * i as f64).max(0.); droppe(90. + I_BADET[0] + dx + vx * u * (1. + 0.6 * u), KANT - 22. + vy * u * (1. + 0.3 * u), 1.6 + 9. * u, kl(0., 1., u / 0.06)) }).collect(); }
                // Ankan guppar framför tassen, nersänkt i skummet: det som är under kanten syns inte, och skummet närmast ligger framför den
                let (mut p, v, b, pa_huvudet) = ankan(gupp);
                // tittut: ankan guppar åt höger medan kaninen är under skummet, annars täcker näbben ögat när den tittar upp, och sedan tillbaka
                if let Some(r) = x.dyk { p[0] += 50. * (e(r, film::DYK[0] + 0.65, film::DYK[1]) - e(r, film::DYK[2] + 0.5, film::TITTUT)); }
                if pa_huvudet { l.push(anka(ctx, p, v, b, k)); } else {
                    l.push(svgr!(<g><clipPath id="ankvatten"><rect x="-1200" y="-900" width="2600" height={KANT + 6. + 900.} /></clipPath><g clip-path="url(#ankvatten)">{anka(ctx, p, v, b, k)}</g></g>));
                    l.extend(kantskum(m, gupp, vag, true).into_iter().enumerate().filter(|(i, _)| (skum_x(*i) - p[0]).abs() < 85.).map(|(_, t)| t));
                }
                for (t0, j) in SLAG { for i in 0..2 { if j == i || j == 2 { let h = r::fig(Klipp::Plaskar, t0); let h = h.varld(h.tass(i).0); let ut = if i == 0 { -1. } else { 1. }; for a in 0..6 { let w = a as f64; d.push((h[0] + ut * 8. * w, KANT - 18., ut * (20. + 48. * w), -380. + 34. * w - if j == 2 { 90. } else { 0. }, t0 + 0.01 * w)); } } } }
                for i in 0..12 { let t0 = 8.0 + 0.065 * i as f64; let sg = if i % 2 == 0 { -1. } else { 1. }; let h = r::fig(Klipp::Plaskar, t0).varld([512. + sg * 250., 300. + 45. * (i % 5) as f64]); d.push((h[0], h[1], sg * (150. + 26. * (i % 4) as f64), -170. - 34. * (i % 3) as f64, t0)); }
            } else { for i in 0..9 { let w = i as f64 - 4.; d.push((58. + I_BADET[0] + 34. * w, KANT - 14., 46. * w, -330. + 22. * w.abs(), 1.93 + 0.012 * i as f64)); } }
            d.retain(|q| q.4 >= x.fran);
            // i tittut stänker det när kaninen kommer upp
            if let Some(r) = x.dyk { d = (0..10).map(|i| { let w = i as f64 - 4.5; (I_BADET[0] + 90. + 30. * w, KANT - 14., 60. * w, -400. + 26. * w.abs(), film::DYK[2] + 0.05 + 0.012 * i as f64) }).collect(); l.extend(droppar(&d, r)); }
            else { l.extend(droppar(&d, s + x.efter)); }
            l.extend(stank);
        }
        _ => { // borstar: 112:s rörelse och bild
            skg.push(under(ctx, "handfatet-utan-kran.png", till(vid_hf())));
            if x.pallen { let m = mul(fl(PALL_D[0] + PALL_X, PALL_D[1]), sk(PALL.0, PALL.0));
                skg.push(under(ctx, "pall-tunn.png", m)); l.push(sak(ctx, "pall-tunn.png", m, PALL.0, k)); l.push(flaskan(ctx, 8.6, PALL_X, k)); }
            l.push(figur(ctx, q, folj, &vid_armen, k));
            if q.tand > 0.6 { l.push(svgr!(<g transform={svg(ansikte)}>{tander(q)}</g>)); }
            let m = borst_skum(s);
            let fm: Vec<S<'a>> = [(-46., 14., 17.), (-24., 34., 20.), (8., 40., 22.), (36., 28., 18.), (50., 8., 13.)].iter().enumerate().map(|(i, (x, y, r))| tuss(512. + x, 462. + y, r * kl(0., 1., m * 1.6 - 0.12 * i as f64))).collect();
            l.push(svgr!(<g transform={svg(ansikte)}>{fm}</g>));
            let (g, v) = borste(s);
            let borsten = sak(ctx, "tandborsten.png", till(mul(mul(mul(fl(g[0], g[1]), vr(v)), sk(-BS, BS)), fl(-GREPP, -150.))), BS, k);
            let muggen = sak(ctx, "tandborstmuggen.png", till(vid([379., 760.], MUGG, 0., 0.078)), 0.078, k);
            // Muggen står framför armen (30/12 kväll, *"arm behund cup"*). Borsten är bakom muggen tills skaftets ände är ovanför kanten, sedan i tassen
            l.extend([borsten, tassar(ctx, q, k, &vid_armen), muggen]);
            l.push(strale(PIP, LAPP + 8., x.vatten, s));
            l.push(svgr!(<g transform={svg(till(fl(0., 0.)))}>{handfat(ctx, k)}{kran(k, "kran")}</g>));
            let u = stund(s, LER + 0.2, LER + 1.05, 0.2); let h = pa(ansikte, [548., 452.]);
            l.push(glimt(h[0], h[1], 20. * u, 14. * sv(0.5, s)));
        }
    }
    if x.skuggor { l.insert(0, svgr!(<g>{skg}</g>)); }
    l
}

/// Vällingflaskan (112), glid = så långt från sin plats den är. Tydligare sedan Sanna 2026-12-30 (*"better contrast of bottle"*): glaset är mellanblått
/// med en mörkare kant i samma ton och ljusa blänk, vällingen varm havre. Bildens krita syns igenom (multiplicerat). Den töms uppifrån.
fn flaskan<'a>(ctx: C<'_, 'a, '_>, s: f64, glid: f64, k: Tz) -> S<'a> {
    const GLAS: &str = "M98 300 Q58 340 38 410 Q22 480 20 600 Q18 720 40 775 Q70 830 130 840 Q250 852 380 836 Q450 822 466 775 Q484 700 482 590 Q480 440 456 372 Q440 325 398 288Z";
    const VALLING: &str = "M50 488 Q90 448 150 462 Q200 480 260 452 Q320 420 372 434 Q425 424 438 440 Q446 560 444 700 Q430 770 370 790 Q250 818 150 800 Q95 780 74 730 Q48 660 50 488Z";
    let (b, v, tom) = flaska(s);
    let yta = 405. + 425. * tom;
    let ytan = format!("Q360 {} 248 {} Q130 {} 20 {}", f1(yta - 14.), f1(yta + 6.), f1(yta + 22.), f1(yta + 4.));
    ram("flaskan", mul(fl(glid, 0.), vid([248., 855.], b, v, FS)), FS, k, 496., 857., svgr!(<g>{bild(ctx, "vallingflaska-v1.png")}
        <clipPath id="glaset"><path d={VALLING} /></clipPath>
        <path d={format!("{GLAS} {VALLING}")} fill="#B5D8E8" fill-rule="evenodd" style="mix-blend-mode:multiply" />
        <path d={VALLING} fill="#E9B872" opacity="0.5" style="mix-blend-mode:multiply" />
        {if tom > 0. { svgr!(<g><clipPath id="tomt"><path d={format!("M0 380 H496 V{} {ytan}Z", f1(yta + 8.))} /></clipPath>
            <g clip-path="url(#tomt)"><path d={VALLING} fill="#9CC7DA" stroke="#9CC7DA" stroke-width="24" stroke-linejoin="round" /></g>
            {if tom < 0.97 { svgr!(<g clip-path="url(#glaset)"><path d={format!("M476 {} {ytan}", f1(yta + 8.))} fill="none" stroke="#C99A62" stroke-width="10" /></g>) } else { Svgr::empty() }}</g>) } else { Svgr::empty() }}
        <path d={GLAS} fill="none" stroke="#5E9DB8" stroke-width="13" stroke-linejoin="round" opacity="0.8" />
        <path d="M84 440 Q92 384 122 344" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity="0.85" />
        <path d="M455 480 Q462 600 456 690" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="0.6" /></g>))
}

// ---- filmen ----
/// scenen i raden n: klippet, dess sekund och tilläggen
fn scenen(n: &Nu, t: f64) -> (Klipp, f64, Till) {
    let rad = &film::RADER[n.i];
    let mut x = Till { glid: film::glid(n), skuggor: true, ..Default::default() };
    let (v, s) = match rad.vy {
        Vy::Sover => { x.andas = film::andas(t); (Klipp::Vaknar, 0.) }
        Vy::GarDrick => (Klipp::Dricker, -1.),
        Vy::GarHf => { x.pallen = true; (Klipp::Borstar, -1.) }
        Vy::Kvall => (Klipp::Borstar, 8.8),
        Vy::Klp(v) => { x.efter = n.r - (n.s - rad.a); x.fran = rad.a; (v, n.s) }
        _ => unreachable!("raden {} har ingen scen på marken", rad.id),
    };
    if v == Klipp::Ater { x.morot = Some(t - film::vid("27", POPP)); }
    if rad.id == "75t" { x.dyk = Some(n.r); x.skagg = e(n.r, film::DYK[0] + 0.65, film::DYK[0] + 0.8); }
    if rad.nr() == "74" { x.skagg = 1. - e(s, 8.0, 8.7); }
    // vattnet rinner innan skummet försvinner (klippets 6,5–7,0) och tills munnen är ren
    if v == Klipp::Borstar { x.vatten = stund(t, film::vid("92", 6.25) - 0.35, film::vid("92", 7.4), 0.15); }
    (v, s, x)
}
/// marken: kaninen och dess saker i raden n
fn marken<'a>(ctx: C<'_, 'a, '_>, n: &Nu, k: Tz) -> Vec<S<'a>> {
    let t = k.t;
    let Some(q) = film::kanin(n.i, t) else { return vec![] };
    let folj = kanel::folj(&|u| { let g = film::kanin(n.i, u).unwrap_or(q.clone()); (g.f.clone(), g.p.clone(), [(g.x - q.x) / K, (g.y - q.y) / K]) }, t);
    let Vy::Resa(j) = film::RADER[n.i].vy else { let (v, s, x) = scenen(n, t); return saker(ctx, v, s, &q, folj, &x, k) };
    // resan: båda scenernas saker utan kanin, och kaninen framför dem (eller bakom handfatet)
    let utan = |m: Nu, r: f64| { let (v, s, mut x) = scenen(&m, t); x.efter += r;
        if v == Klipp::Gungar && r > 0. { x.gung = 0.16 * (-0.9 * r).exp() * (2. * PI * r / G_T).sin() * e(r, 0.5, 0.9); }
        let mut g = q.clone(); g.x = BORTA; g.tand = 0.; saker(ctx, v, s, &g, Default::default(), &x, k) };
    let forra = svgr!(<g transform={format!("translate({} 0)", film::RESOR[j].o)}>{utan(film::fore(n.i), n.r)}</g>);
    let (_, golv) = film::resan(j, n.s);
    let skugga = figskugga(&q, golv);
    let kan = figur(ctx, &q, folj, &vec![], k);
    let tass = tassar(ctx, &q, k, &vec![]);
    let mut l = utan(film::efter(n.i), 0.);
    l.extend(if film::RESOR[j].bakom { [skugga, kan, tass, forra] } else { [forra, skugga, kan, tass] });
    l
}
/// klockan mitt i bild på nivån ovanför
fn klocka<'a>(ctx: C<'_, 'a, '_>, t: f64) -> S<'a> {
    let Some((n, s)) = film::klockan(t) else { return Svgr::empty() };
    let (i, f0) = (film::rad_vid(t), film::start("05") + 0.1);
    let (rad, r, v) = (film::RADER[i].nr(), t - film::START[i], t - f0);
    // klockan vickar till två gånger, en gång per tick: när den tickar (rad 06), efter "Klockan är sju igen." och som svar på "God natt, klockan!"
    let vick = |a: f64| 2.6 * stund(r, a, a + 1.2, 0.15) * (2. * PI * (r - a) / 0.8).sin();
    let x = Kl { fyll: kl(0., 1., v / 0.7), himmel: e(v, 1.0, 1.9), stuns: 1. + 0.05 * (PI * kl(0., 1., (v - 0.6) / 0.5)).sin(),
        vick: match rad { "06" => vick(0.2), "39" => vick(film::malin("39")[1] - film::start("39") + 0.1), "45" => vick(film::malin("45")[1] - film::start("45") + 0.1), _ => 0. },
        puls: if rad == "46" { 1. + 0.12 * (PI * kl(0., 1., (r - 0.1) / 0.8)).sin() } else { 1. },
        gnista: ((GLID[n][1] as usize + 11) % 12 + 1, t - tands(n)), ..HEL };
    let (h, p, f) = tavla(n, s);
    klockan(ctx, h, &p, &f, x, Tz { t, z: 1. })
}
/// märkena: (bilden, plattans färg, lutning). Klockans färger, ljusare
const MARKEN_FARG: [(&str, &str, f64); 7] = [("marke-vaknar.png", "#FFE48A", -4.), ("marke-leker.png", "#BFE5AB", 3.), ("marke-ater.png", "#FFCB94", -3.), ("marke-gungar.png", "#A6E0D6", 3.), ("marke-badar.png", "#F9C3CF", -4.), ("marke-borstar.png", "#B5DDF3", 4.), ("marke-sover.png", "#D9CCF6", -3.)];
fn market<'a>(ctx: C<'_, 'a, '_>, i: usize, t: f64, [x, y, d]: [f64; 3], [t0, t1]: P2, gnistor: bool) -> S<'a> {
    let (fil, farg, tilt) = MARKEN_FARG[i];
    let im = ctx.get_image(fil);
    if im.is_none() { eprintln!("bilden saknas: {fil}"); }
    skiva_bild(t, x, y, d, t0, t1, farg, tilt, gnistor, im.map(|b| (b, 0.98)))
}
/// Malins replik längst ner medan den skulle sägas. Bara för förhandsvisningen utan röst: av när någon röstfil finns (film::ROST), eller med TEXT=0.
fn remsan<'a>(t: f64) -> S<'a> {
    let q = &film::RADER[film::rad_vid(t)];
    if q.text.is_empty() { return Svgr::empty(); }
    let [a, b] = film::malin(q.id);
    svgr!(<text x="960" y="1046" font-family="Fredoka" font-weight="600" font-size="38" text-anchor="middle" fill="#5B4636" stroke={PAPPER} stroke-width="9" stroke-linejoin="round" paint-order="stroke" opacity={stund(t, a - 0.1, b + 0.1, 0.12)}>{q.text}</text>)
}
/// Väggens svaga mönster (Sanna 2026-12-25, *"add slight pattern to wall"*): små blad i förskjutna rader, i väggens egen färg en ton mörkare.
/// Det sitter fast i världen som golvet, [cx, cy, z] är kameran och u hur långt marken har glidit ner. Tonar bort på vägen upp: klockbilden är slät.
/// inne: 1 i rummet, 0 ute vid gungan
fn tapet<'a>(ton: String, [cx, cy, z]: [f64; 3], u: f64, inne: f64) -> S<'a> {
    const DX: f64 = 190.; const DY: f64 = 120.;
    let syns = inne * (1. - e(u, 0., 0.5));
    if syns <= 0. { return Svgr::empty(); }
    let (hx, hy, dy) = (960. / z + DX, 540. / z + DY, film::UPP * u / z);
    let mut d = String::new();
    for rad in ((MARK - cy - hy + dy) / DY).floor().max(0.) as i64..=((MARK - cy + hy + dy) / DY).ceil() as i64 {
        let (y, x0) = (MARK - 70. - DY * rad as f64, if rad % 2 == 0 { 0. } else { DX / 2. });
        for i in ((cx - hx - x0) / DX).floor() as i64..=((cx + hx - x0) / DX).ceil() as i64 {
            let x = x0 + DX * i as f64;
            // två blad från samma punkt, det högra lite större
            d += &format!("M{x:.1} {:.1}c-15 -1 -21 -10 -20 -23c13 1 21 9 20 23Zc-1 -17 7 -28 23 -30c2 17 -6 28 -23 30Z", y + 14.);
        }
    }
    svgr!(<path d={d} fill={ton} opacity={0.5 * syns} />)
}
/// Introt (Sanna 2026-12-30, *"more engaging intro"*), i stället för titeln som stod stilla i 3 s: dagen i en blick. Titelns två ord slås upp
/// som klistermärken (vit kant under kritan), solen går sin båge över titeln medan väggen byter till varje klockslags färg (`film::intro_vagg`),
/// och dagens sju märken slås upp ett i taget under titeln, på samma platser som i raden på dagsarket. Sist kommer månen. Tiderna står i film.rs.
fn introt<'a>(ctx: C<'_, 'a, '_>, t: f64) -> S<'a> {
    if t > film::INTRO { return Svgr::empty(); }
    let (k, ut) = (Tz { t, z: 1. }, e(t, film::INTRO_UT, film::INTRO_UT + 0.65));
    let pop = |t0: f64| { let u = kl(0., 1., (t - t0) / 0.4); mjuk(u) + 0.14 * (PI * u).sin() };
    // orden är mätta i bilden: mitten 796 och 1322 vid 170 px
    let ord = |txt: &'static str, x: f64, t0: f64| { let st = pop(t0);
        if st < 0.01 { return Svgr::empty(); }
        let m = format!("translate({x} {:.1}) scale({st:.3}) translate({} -440)", 440. + 5. * sv(0.35, t + x / 2000.), -x);
        svgr!(<g transform={m}><text x={x} y="500" font-family="Fredoka" font-weight="600" font-size="170" text-anchor="middle" fill="#fff" stroke="#fff" stroke-width="28" stroke-linejoin="round">{txt}</text>
            <text x={x} y="500" font-family="Fredoka" font-weight="600" font-size="170" text-anchor="middle" fill="#8A5E3F" filter="url(#krita)">{txt}</text></g>) };
    let himmel = |id: &str, [x, y]: P2, st: f64, inne: S<'a>| if st < 0.02 { Svgr::empty() } else { skugga(svgr!(<g>{ram(id, vid([120.; 2], [x, y], 0., st), st, k, 240., 240., inne)}</g>)) };
    let (sin, cos) = (PI * film::intro_sol(t)).sin_cos();
    let sol = himmel("isol", [960. - 800. * cos, 620. - 470. * sin], 0.85 * pop(0.9) * (1. - e(t, 4.6, 4.9)), svgr!(<g transform={format!("rotate({:.1} 120 120)", 40. * t)}>{solbild()}</g>));
    let mane = himmel("imane", [1565., 245.], 0.9 * pop(4.75) * (1. - ut), manbild(pop(5.15)));
    let marken: Vec<S<'a>> = (0..7).map(|i| { let (t0, v) = (film::intro_marke(i), film::INTRO_UT + 0.04 * i as f64);
        market(ctx, i, t, [960. + 236. * (i as f64 - 3.), 805., 210.], [t0, v + 0.35], true) }).collect();
    // ut: märkena tonar bort ett i taget och titeln krymper som en helhet
    let titel = if ut > 0.99 { Svgr::empty() } else { skugga(svgr!(<g transform={format!("translate(960 440) scale({:.3}) translate(-960 -440)", 1. - ut)}>{ord("Kaninens", 796., 0.25)}{ord("dag", 1322., 0.6)}</g>)) };
    svgr!(<g>{sol}{mane}{titel}{marken}</g>)
}
/// Kritans två teckningar: klockan (rad 04–05) och moroten på tallriken (rad 26–27). Linjerna är konturen ur kontur.json och detaljstreck
/// mätta i bilden (klockans är grind2/klocka-ritning.js: tavlans kant, långa visaren på tolv, korta på fem). Bilden ritar scenen själv.
fn kritorna() -> [Kritan<'static>; 2] {
    let las = |f: &str, detaljer: &[&str]| { let p = format!("{ROT}/assets/rekvisita/{f}-kontur.json"); let mut v = kontur(&std::fs::read_to_string(&p).unwrap_or_else(|_| panic!("{p}"))); v.extend(detaljer.iter().map(|d| d.to_string())); v };
    let (mut klocka, mut moroten) = (Kritan::new(), Kritan::new());
    let (a, f0) = (film::start("04"), film::start("05") + 0.1);
    klocka.teckning("klockan", "", &las("klocka-rod/cut/klocka-rod-tom", &["M448 94 C643 94 800 252 800 446 C800 641 643 798 448 798 C254 798 96 641 96 446 C96 252 254 94 448 94", "M448 446 L448 231", "M448 446 L524 578"]),
        Ruta { ox: 13., oy: 14., w: 872., h: 866., W: 898., H: 894. }, |_| { let z = KSK * film::STOR[2]; [z, 0., 0., z, KLOCKA[0] - KM[0] * z, KLOCKA[1] - KM[1] * z] },
        Tider { inn: [a + 0.1, a + 0.7], rit: [a + 0.7, a + 5.1], vanta: [a + 5.1, f0 + 0.2], ut: [f0 + 0.2, f0 + 0.9] }, [f0, f0 + 0.7], [480., 160.], "#A8382A");
    let (a, f0) = (film::start("26"), film::vid("27", POPP));
    let ([px, py], _, _, _) = morot(12.5);
    let ([cx, cy, z], ut) = (kam(Klipp::Ater, 12.), film::malin("29")[1] + 0.5);   // kritan stannar tills kaninen har tackat
    moroten.teckning("moroten", "", &las("morot/cut/morot", &["M364 148 Q343 200 342 262", "M486 156 Q471 195 473 230", "M417 318 Q418 380 438 424", "M773 320 Q771 350 762 372"]),
        Ruta { ox: 69., oy: 132., w: 886., h: 309., W: 1024., H: 572. }, move |_| [MS * z, 0., 0., MS * z, (px - 512. * MS - cx) * z + 960., (py - 286. * MS - cy) * z + 540.],
        Tider { inn: [a + 0.1, a + 0.8], rit: [a + 0.8, a + 3.5], vanta: [a + 3.5, ut], ut: [ut, ut + 0.7] }, [f0, f0 + 0.5], [240., -230.], "#B4551B");
    [klocka, moroten]
}

// ---- ljudet ----
const TICK: &str = "tick/tick-1"; const DING: &str = "ding/ding-4";
/// effektljuden ur manus: (klipp, sekund i klippet, fil, volym, längd om filen klipps). Klockans tick och ding räknas ur klockslaget.
const LJUD: &[(Klipp, f64, &str, f64, Option<f64>)] = &[
    (Klipp::Vaknar, 0.3, "snark-pip/snark-pip-1", 0.4, Some(1.6)), (Klipp::Vaknar, 5.75, "gaspning/gaspning-2", 0.6, None), (Klipp::Vaknar, 7.9, "kanin-gullig/kanin-gullig-2", 0.6, None), (Klipp::Vaknar, 9.4, "kanin-gullig/kanin-gullig-3b", 0.6, None), (Klipp::Vaknar, 11.2, "hopp-mjuk/hopp-mjuk-1", 0.6, None), (Klipp::Vaknar, 12.05, "landa-mjuk/landa-mjuk-1", 0.6, None),
    (Klipp::Bygger, STALL[0], "plopp/plopp-1", 0.6, None), (Klipp::Bygger, STALL[1], "plopp/plopp-1", 0.6, None), (Klipp::Bygger, STALL[2], "plopp/plopp-1", 0.6, None), (Klipp::Bygger, STALL[3], "plopp/plopp-1", 0.6, None), (Klipp::Bygger, STALL[3] + 0.2, "tra-knarr/tra-knarr-2", 0.35, None), (Klipp::Bygger, 17.5, "kanin-ny/kanin-ny-fortjust-1", 0.8, None),
    (Klipp::Ater, 1.1, "kurr/kurr-1", 0.4, Some(1.7)), (Klipp::Ater, AT_HOPP[0], "hopp-mjuk/hopp-mjuk-2", 0.6, None), (Klipp::Ater, AT_HOPP[0] + AT_HOPP[1], "landa-mjuk/landa-mjuk-2", 0.5, None), (Klipp::Ater, POPP, "pop/pop-1", 0.5, None), (Klipp::Ater, 12.6, "kanin-ny/kanin-ny-fortjust-2", 0.7, None),
    (Klipp::Ater, BETT[0], "knaper-morot/knaper-morot-1", 0.6, Some(1.0)), (Klipp::Ater, BETT[1], "knaper-morot/knaper-morot-2", 0.6, Some(1.0)), (Klipp::Ater, BETT[2], "knaper-morot/knaper-morot-3", 0.6, Some(1.0)), (Klipp::Ater, BETT[3], "knaper-morot/knaper-morot-1", 0.6, Some(1.0)), (Klipp::Ater, BETT[4], "knaper-morot/knaper-morot-2", 0.6, Some(1.0)), (Klipp::Ater, 23.0, "kanin-ny/kanin-ny-mmm-1", 0.8, None),
    (Klipp::Borstar, 1.8, "borsta/borsta-1", 0.6, Some(1.5)), (Klipp::Borstar, 4.8, "borsta/borsta-2", 0.6, Some(1.4)), (Klipp::Borstar, LER + 0.2, "glimt/glimt-2", 0.6, None),
    (Klipp::Somnar, SOMNA_HOPP[0], "hopp-mjuk/hopp-mjuk-3", 0.6, None), (Klipp::Somnar, SOMNA_HOPP[0] + SOMNA_HOPP[1], "landa-mjuk/landa-mjuk-2", 0.6, None), (Klipp::Somnar, 10.2, "snark-pip/snark-pip-1", 0.45, None)];

/// raden där klockbild n (0 morgonen, SIST kvällen) börjar, och filmens sekund när dess siffra tänds (dinget och gnistorna)
fn klrad(n: usize) -> &'static str { if n == SIST { "39" } else { "07" } }
fn tands(n: usize) -> f64 { film::vid(klrad(n), lyser(n)) }
/// filmens effektljud: (filmens sekund, fil, volym, längd om filen klipps). Filerna och nivåerna är ljud.md:s. Kaninens läten ligger aldrig
/// under Malin: före repliken eller just efter den.
fn filmljud() -> Vec<(f64, String, f64, Option<f64>)> {
    use film::{malin, start, vid};
    let mut l: Vec<(f64, String, f64, Option<f64>)> = vec![];
    let mut in_ = |t: f64, f: &str, v: f64, d: Option<f64>| l.push((t, f.to_string(), v, d));
    // introt: glimt när titeln slås upp, ett pop per märke och en glimt när månen kommer
    in_(0.35, "glimt/glimt-1", 0.6, None);
    for i in 0..7 { in_(film::intro_marke(i), "pop/pop-1", 0.3, None); }
    in_(4.8, "glimt/glimt-2", 0.35, None);
    in_(start("02") - 0.1, "snark-pip/snark-pip-1", 0.4, Some(1.2));
    // kritan
    in_(start("04") + 0.7, "krita-ritar/krita-ritar-1", 0.5, Some(2.7)); in_(start("04") + 3.2, "krita-ritar/krita-ritar-3", 0.5, Some(2.0));
    in_(start("26") + 0.8, "krita-ritar/krita-ritar-2", 0.5, Some(2.8));
    for t in [start("05") + 0.65, vid("27", POPP) + 0.4] { in_(t, "pop/pop-1", 0.5, None); }
    for t in [0.4, 0.8] { in_(start("06") + t, TICK, 0.3, None); in_(malin("45")[1] + t - 0.1, TICK, 0.25, None); }
    // klockan: ett tick per siffra som visaren passerar, och ding när plattan tänds
    for n in [0, SIST] { for t in tickar(n) { in_(vid(klrad(n), t), TICK, 0.3, None); } in_(tands(n), DING, if n == SIST { 0.3 } else { 0.4 }, None); }
    // resorna: skutten
    for (i, ([a, b], stort)) in film::skutten().into_iter().enumerate() { in_(a, &format!("hopp-mjuk/hopp-mjuk-{}", i % 3 + 1), if stort { 0.6 } else { 0.35 }, None); in_(b - 0.03, &format!("landa-mjuk/landa-mjuk-{}", i % 2 + 1), if stort { 0.6 } else { 0.35 }, None); }
    in_(film::skutten()[3].0[1] + 0.35, "kanin-ny/kanin-ny-fortjust-2", 0.6, None);
    // hatten: glädjehoppet, trekanten upp ur tornet, på huvudet, fniss, ner på golvet
    for (s, f, v) in [(DUNS - 0.55, "hopp-mjuk/hopp-mjuk-1", 0.6), (DUNS - 0.03, "landa-mjuk/landa-mjuk-1", 0.6), (DUNS + 0.05, "boing/boing-1", 0.4), (HATT[0], "plopp/plopp-1", 0.6), (HATT[0] + 0.75, "kanin-ny/kanin-ny-fniss-4", 0.7), (HATT[2], "plopp/plopp-1", 0.4)] { in_(vid("19h", s), f, v, None); }
    // glädjeskutten före gungan
    for (i, t) in film::glada_skutt().into_iter().enumerate() { in_(start("81") + t, &format!("hopp-mjuk/hopp-mjuk-{}", i + 1), 0.4, None); in_(start("81") + t + 0.4, "landa-mjuk/landa-mjuk-2", 0.35, None); }
    // tittut i skummet
    for (r, f, v, d) in [(film::DYK[0] + 0.2, "plopp/plopp-1", 0.5, None), (film::DYK[1] + 0.55, "kanin-ny/kanin-ny-fniss-2", 0.5, None), (film::DYK[2] + 0.05, "plask/plask-2", 0.5, None), (film::DYK[2] + 0.45, "kanin-ny/kanin-ny-fortjust-1", 0.8, None)] { in_(start("75t") + r, f, v, d); }
    // kvällen: gäspningen före vällingen (30/12 kväll, *"sound effect yawn"*), och kikandet i sängen
    in_(start("90") + 0.95, "gaspning/gaspning-2", 0.6, None);
    in_(vid("47", KIK[0]), "kanin-gullig/kanin-gullig-2", 0.35, None);
    // rörelserna: samma ljud på samma ställe i klippet som i riggprovet
    for (rad, s, f, v, d) in [("10", 3.7, "prassel-tyg/prassel-tyg-1", 0.5, Some(1.0)), ("10", 5.75, "gaspning/gaspning-2", 0.6, None), ("12", 11.2, "hopp-mjuk/hopp-mjuk-1", 0.6, None), ("12", 12.05, "landa-mjuk/landa-mjuk-1", 0.6, None),
        ("16", STALL[0], "plopp/plopp-1", 0.6, None), ("17", STALL[1], "plopp/plopp-1", 0.6, None), ("17", STALL[2], "plopp/plopp-1", 0.6, None), ("18", STALL[3], "plopp/plopp-1", 0.6, None), ("18", STALL[3] + 0.2, "tra-knarr/tra-knarr-2", 0.35, None),
        ("22", 1.1, "kurr/kurr-1", 0.4, Some(1.7)), ("24", AT_HOPP[0], "hopp-mjuk/hopp-mjuk-2", 0.6, None), ("24", AT_HOPP[0] + AT_HOPP[1], "landa-mjuk/landa-mjuk-2", 0.5, None),
        ("30", BETT[0], "knaper-morot/knaper-morot-1", 0.6, None), ("30", BETT[1], "knaper-morot/knaper-morot-2", 0.6, None), ("30", BETT[2], "knaper-morot/knaper-morot-3", 0.6, None), ("30", BETT[3], "knaper-morot/knaper-morot-1", 0.6, None), ("30", BETT[4], "knaper-morot/knaper-morot-2", 0.6, None), ("30", 21.75, "kanin-ny/kanin-ny-mmm-1", 0.8, None),
        ("82", G_HOPP[0], "hopp-mjuk/hopp-mjuk-1", 0.6, None), ("82", G_LAND, "landa-mjuk/landa-mjuk-2", 0.5, None), ("82", G_LAND, "gung-knarr/gung-knarr-1", 0.25, None),
        ("64", 2.2, "slurp/slurp-3", 0.5, None), ("64", 3.0, "slurp/slurp-4", 0.5, None), ("64", 3.8, "slurp/slurp-5", 0.5, None),
        ("72", 0.9, "hopp-mjuk/hopp-mjuk-1", 0.6, None), ("72", 1.93, "plask-stor/plask-stor-1", 0.5, Some(1.4)),
        ("73", 0.4, "badanka-pip/badanka-pip-1", 0.4, None), ("73", 0.75, "plask/plask-1", 0.5, None), ("73", 1.2, "plask/plask-2", 0.4, None), ("73", 1.65, "plask/plask-3", 0.4, None), ("73", 2.1, "plask/plask-2", 0.4, None), ("73", 2.55, "plask/plask-1", 0.4, None), ("75", 3.35, "plask-stor/plask-stor-2", 0.6, Some(1.6)), ("75", 4.17, "badanka-pip/badanka-pip-2", 0.4, None),
        ("74", 6.5, "hopp-mjuk/hopp-mjuk-2", 0.6, None), ("74", 7.65, "landa-mjuk/landa-mjuk-1", 0.6, None), ("74", 7.95, "skaka-vatten/skaka-vatten-1", 0.5, Some(1.1)),
        ("36", 2.2, "borsta/borsta-1", 0.6, Some(1.1)), ("36", 4.8, "borsta/borsta-2", 0.6, Some(1.4)), ("37", LER + 0.2, "glimt/glimt-2", 0.6, None),
        ("44", SOMNA_HOPP[0], "hopp-mjuk/hopp-mjuk-3", 0.6, None), ("44", SOMNA_HOPP[0] + SOMNA_HOPP[1], "landa-mjuk/landa-mjuk-2", 0.6, None), ("44", 6.5, "prassel-tyg/prassel-tyg-1", 0.7, None)] { in_(vid(rad, s), f, v, d); }
    // gungan knarrar varje gång den är längst fram, starkare när det går högt
    for s in (1..8).map(g_fram) { if g_styrka(s) > 0.1 { let rad = ["83", "84", "85", "86", "87"].into_iter().find(|q| film::RADER[film::nr(q)].b > s).unwrap(); in_(vid(rad, s) - 0.15, "gung-knarr/gung-knarr-1", 0.15 + 0.25 * g_styrka(s), None); } }
    in_(start("92") - 0.4, "kran/kran-1", 0.5, Some(1.6));
    in_(start("41") + 1.5, "gaspning/gaspning-2", 0.6, None); in_(start("42") + 0.3, "kanin-gullig/kanin-gullig-3b", 0.6, None);
    // svaren: just efter repliken
    for (rad, f, v) in [("10", "kanin-gullig/kanin-gullig-2", 0.6), ("11", "kanin-gullig/kanin-gullig-3b", 0.6), ("19", "kanin-ny/kanin-ny-fortjust-1", 0.8), ("27", "kanin-ny/kanin-ny-fortjust-2", 0.7), ("29", "kanin-gullig/kanin-gullig-2", 0.6),
        ("81", "kanin-ny/kanin-ny-ja-1", 0.6), ("85", "kanin-ny/kanin-ny-fniss-2", 0.6), ("86", "kanin-ny/kanin-ny-fniss-3", 0.6), ("75", "kanin-ny/kanin-ny-fniss-1", 0.6),
        ("90", "kanin-ny/kanin-ny-ja-3", 0.5), ("65", "kanin-ny/kanin-ny-mmm-2", 0.6), ("92", "kanin-ny/kanin-ny-ja-2", 0.6)] { in_(malin(rad)[1] + 0.1, f, v, None); }
    // stegen: ett tass var 0,35 s medan kaninen går
    for [a, b] in film::gangar() { for i in 0..((b - a) / 0.35) as usize { in_(a + 0.35 * i as f64, &format!("tass/tass-{}", i % 6 + 1), 0.25, None); } }
    // slutet
    in_(start("54") + 0.9, "snark-pip/snark-pip-1", 0.45, Some(0.9)); in_(malin("54")[1] + 0.1, "snark-pip/snark-pip-1", 0.45, Some(0.9));
    l
}
/// Musiken hörs bara i titelintrot (Sanna 2026-12-30: *"remove bg music"*) och är borta innan Malin börjar. Landet: akustisk gitarr, cello, filtpiano.
const MUSIK: &str = "assets/ljud/musik/kritans-resa/landet/landet-badd-a-lang-360.m4a";
pub(crate) fn musik_slut() -> f64 { film::malin("01")[0] - 0.4 }
/// fåglarna medan kaninen är ute, lågt
const FAGLAR: &str = "assets/ljud/effekter/fagelkvitter/fagelkvitter-1-stark.m4a"; const FAGELVOL: f64 = 0.3;

#[derive(PartialEq)] enum Lage { Film, Prov, Marke }
pub struct Filmen { ljud: Vec<Ljud>, kritor: [Kritan<'static>; 2], lage: Lage, text: bool }
impl Filmen {
    pub fn new() -> Self {
        let env = |n: &str| std::env::var(n).unwrap_or_default();
        let lage = match env("LAGE").as_str() { "marke" => Lage::Marke, "prov" => Lage::Prov, _ => Lage::Film };
        let text = match env("TEXT").as_str() { "0" => false, "1" => true, _ => film::ROST.is_empty() };
        let kritor = kritorna();
        if lage == Lage::Film {
            let post = |t: f64, fil: String, v: f64, d: Option<f64>| { let mut x = serde_json::json!({ "fil": fil, "t": t, "vol": v }); if let Some(d) = d { x["langd"] = d.into(); } x };
            let mut l: Vec<_> = filmljud().into_iter().map(|(t, f, v, d)| post(t, format!("assets/ljud/effekter/{f}.m4a"), v, d)).collect();
            // Malin: de röstfiler som finns, på sin plats i raden. 2,5 är 109:s nivå för röstfiler med toppen på −3 dBFS
            l.extend(film::ROST.iter().map(|(id, _)| post(film::malin(id)[0], film::rostfil(id), 2.5, None)));
            let badd = |t0: f64, t1: f64, fil: &str, v: f64, inn: f64, ut: f64| { let mut x = post(t0, fil.into(), v, Some(t1 - t0)); x["fadeIn"] = inn.into(); x["fade"] = ut.into(); x };
            l.push(badd(0., musik_slut(), MUSIK, 0.65, 0.4, 2.));
            // fåglarna från att kaninen skuttar ut till att den är inne igen, i bitar på 24 s med 1,5 s övertoning (filen är 25 s)
            let (a, b) = (film::start("r2") + 1.5, film::start("r3") + 2.5);
            l.extend((0..((b - a) / 22.5).ceil() as usize).map(|i| a + 22.5 * i as f64).map(|t| badd(t, (t + 24.).min(b), FAGLAR, FAGELVOL, 1.5, 1.5)));
            // rumston inne, knappt hörbar: utan musik blir pauserna mellan replikerna annars helt döda. Ute är det fåglarna
            l.extend([[musik_slut() - 1., a + 1.], [b - 1., film::filmlangd()]].map(|[p, q]| badd(p, q, "assets/ljud/effekter/rumston/rumston-1.m4a", 0.15, 1., 1.)));
            return Filmen { ljud: ljud::las(&serde_json::Value::from(l).to_string(), ROT), kritor, lage, text };
        }
        let mut alla: Vec<(Klipp, f64, &str, f64, Option<f64>)> = LJUD.to_vec();
        for n in 0..GLID.len() {
            alla.extend(tickar(n).into_iter().map(|t| (Klipp::Klocka(n), t, TICK, 0.3, None)));
            alla.push((Klipp::Klocka(n), lyser(n), DING, 0.4, None));
            if n == SIST { alla.extend((0..VARVET.len()).map(|i| (Klipp::Klocka(n), VARV + 0.5 * i as f64, "pop/pop-1", 0.25, None))); }
        }
        let l: Vec<_> = alla.iter().map(|(n, s, f, v, d)| { let mut x = serde_json::json!({ "fil": format!("assets/ljud/effekter/{f}.m4a"), "t": r::start(*n) + s, "vol": v }); if let Some(d) = d { x["langd"] = (*d).into(); } x }).collect();
        Filmen { ljud: ljud::las(&serde_json::Value::from(l).to_string(), ROT), kritor, lage, text }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf {
        ljud::ljudmapp(&self.ljud, ROT, "klocka114")
    }
}
impl Default for Filmen { fn default() -> Self { Self::new() } }

/// klippets tydligaste läge, till klistermärkena: (namn, klipp, sekund, mitten x, y, zoom)
pub const MARKEN: [(&str, Klipp, f64, f64, f64, f64); 7] = [("vaknar", Klipp::Vaknar, 6.7, 0., 540., 0.86), ("leker", Klipp::Bygger, 15.0, 128., 570., 1.2), ("ater", Klipp::Ater, 16.5, 15., 531., 1.22), ("gungar", Klipp::Gungar, g_fram(3) - 0.2, 0., 417., 0.92), ("badar", Klipp::Plaskar, 0.64, TX, 545., 0.98), ("borstar", Klipp::Borstar, 5.6, 46., 570., 1.32), ("sover", Klipp::Somnar, 12., 0., 673., 0.94)];

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::TRANSPARENT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds((if self.lage == Lage::Film { film::filmlangd() } else { KLIPP.iter().map(|k| k.1).sum::<f64>() } * FPS as f64).round() as f32 / FPS as f32) }
    fn audio(&self) -> AudioMap<'_> {
        ljud::audio_map(&self.ljud)
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let i = (frame.seconds() as f64 * FPS as f64).round();
        let kamera = |[cx, cy, z]: [f64; 3]| format!("scale({z}) translate({:.2} {:.2})", 960. / z - cx, 540. / z - cy);
        if self.lage == Lage::Film {
            let t = (i + 0.01) / FPS as f64;
            let (ner, upp, u) = film::lager(t);
            // väggen är hela bilden, i scenens ljusa färg. Golvet är vitt och följer marken: kanten är den vågiga kritlinjen
            let nere = |inne: S<'a>, n: &Nu| { let c = film::kam(n); svgr!(<g transform={format!("translate(0 {:.2})", film::UPP * u)}><g transform={kamera(c)}>{inne}</g></g>) };
            let rgb = |[r, g, b]: [f64; 3]| format!("rgb({r:.0},{g:.0},{b:.0})");
            let v = film::vaggen(t);
            let (farg, ton) = (rgb(v), rgb(v.map(|c| c * c / 255.)));   // mönstret: samma färg, en ton mörkare
            // i en resa ligger golvets våg still mot förra scenen först och mot den nya sist, och tapeten tonar ut och in vid gungan
            let ute = |i: usize| film::RADER[i].vy.ute();
            let (fas, tuv, inomhus) = |n: &Nu| -> (f64, Option<f64>, f64) { if let Vy::Resa(j) = film::RADER[n.i].vy { let (o, w) = (film::RESOR[j].o, e(n.r, 0.6, 2.8));
                (o % 950. * (1. - e(n.r, 0., 3.)), if ute(n.i - 1) { Some(o) } else if ute(n.i + 1) { Some(0.) } else { None }, if ute(n.i - 1) { w } else if ute(n.i + 1) { 1. - w } else { 1. }) } else { (0., ute(n.i).then_some(0.), if ute(n.i) { 0. } else { 1. }) } }
                (&ner.unwrap_or(Nu { i: 0, r: 0., s: 0., vila: [0.; 2] }));
            let linje = golvlinje(fas);
            let golv = ner.map_or(Svgr::empty(), |nu| nere(svgr!(<g>{tapet(ton, film::kam(&nu), u, inomhus)}{tuv.map_or(Svgr::empty(), tuvor)}<path d={format!("{linje} V4000 H-7000Z")} fill="url(#golvet)" /></g>), &nu));
            let mark = ner.map_or(Svgr::empty(), |n| nere(svgr!(<g><g filter="url(#krita)"><path d={linje.clone()} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" /></g>{marken(ctx, &n, Tz { t, z: film::kam(&n)[2] })}</g>), &n));
            // nivån ovanför: klockan, och kritan som ritar den
            let ovan = upp.map_or(Svgr::empty(), |_| svgr!(<g transform={format!("translate(0 {:.2})", film::UPP * (u - 1.))}>{klocka(ctx, t)}{self.kritor[0].rita(ctx, t)}</g>));
            // ljuset: väggen är ljusast mitt i bilden och djupare ut mot kanterna (golvet ligger ovanpå)
            return arkbild(ctx, svgr!(<g>{mark}{introt(ctx, t)}{ovan}{self.kritor[1].rita(ctx, t)}{if self.text { remsan(t) } else { Svgr::empty() }}</g>),
                Some(svgr!(<g><rect width="1920" height="1080" fill={farg} /><rect width="1920" height="1080" fill="url(#ljus)" />{golv}</g>)));
        }
        let (v, s, [cx, cy, z], t, (skylt, skyltfarg)) = match self.lage {
            Lage::Marke => { let (_, v, s, x, y, z) = MARKEN[(i as usize).min(6)]; (v, s, [x, y, z], s, ("", PAPPER)) }
            _ => { let t = (i + 0.01) / FPS as f64; let (n, s) = r::klipp(t); let v = KLIPP[n].2; (v, s, kam(v, s), t, (KLIPP[n].0, FARG[KLIPP[..=n].iter().filter(|k| matches!(k.2, Klipp::Klocka(_))).count() - 1])) }   // klockbilden och scenerna efter den har samma färg
        };
        // klockbilden är ensam på papperet, utan golvlinje
        let marke = self.lage == Lage::Marke;
        let golv = if marke || matches!(v, Klipp::Klocka(_)) { Svgr::empty() } else {
            let d = format!("M-1400 {MARK} C-900 {} -500 {} 0 {MARK} S900 {} 1400 {}", MARK - 5., MARK + 5., MARK - 4., MARK + 3.);
            svgr!(<g filter="url(#krita)"><path d={d} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" /></g>) };
        let bricka = if skylt.is_empty() { Svgr::empty() } else { svgr!(<g><rect x="44" y="44" width={22. * skylt.chars().count() as f64 + 56.} height="72" rx="36" fill={skyltfarg} /><text x="72" y="95" font-family="Fredoka" font-weight="600" font-size="42" fill="#4A3B33">{skylt}</text></g>) };
        arkbild(ctx, svgr!(<g><g transform={kamera([cx, cy, z])}>{golv}{klippet(ctx, v, s, &Till { utan_bord: marke, ..Default::default() }, Tz { t, z })}</g>{bricka}</g>), (!marke).then(|| svgr!(<rect width="1920" height="1080" fill={PAPPER} />)))
    }
}
/// filtren och papperets textur på botten, sedan bilden (utan botten: genomskinligt, till klistermärkena)
fn arkbild<'a>(ctx: C<'_, 'a, '_>, inne: S<'a>, botten: Option<S<'a>>) -> S<'a> {
    let papper = match botten { None => Svgr::empty(), Some(b) => svgr!(<g>{b}
        {ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}</g>) };
    svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
        <defs><filter id="krita" x="-5%" y="-300%" width="110%" height="700%">
            <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="4" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.1" result="m" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d" /><feComposite in="d" in2="m" operator="in" /></filter>
        <filter id="skugga" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2320" height="1480" color-interpolation-filters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="sk" /><feOffset in="sk" dy="7" result="sk2" />
            <feFlood flood-color="#6b5a45" flood-opacity="0.16" /><feComposite in2="sk2" operator="in" result="skugga" />
            <feMerge><feMergeNode in="skugga" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <radialGradient id="ljus" gradientUnits="userSpaceOnUse" cx="960" cy="470" r="1150"><stop offset="0" stop-color="#fff" stop-opacity="0.5" /><stop offset="0.5" stop-color="#fff" stop-opacity="0.16" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></radialGradient>
        <linearGradient id="golvet" gradientUnits="userSpaceOnUse" x1="0" y1={MARK} x2="0" y2={MARK + 230.}><stop offset="0" stop-color="#FBF6EA" /><stop offset="1" stop-color="#F3E9D4" /></linearGradient>
        <radialGradient id="golvskugga"><stop offset="0" stop-color="#6b5a45" stop-opacity="0.3" /><stop offset="0.55" stop-color="#6b5a45" stop-opacity="0.15" /><stop offset="1" stop-color="#6b5a45" stop-opacity="0" /></radialGradient></defs>
        {papper}
        {inne}
    </svg>)
}
