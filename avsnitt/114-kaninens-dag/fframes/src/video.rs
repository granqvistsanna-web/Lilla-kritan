//! Riggprovet ritat: klockbilden, papperet, sakerna, kaninen, tassarna ovanpå sakerna. Talen kommer ur rorelser.rs.
//! LAGE=marke ger de fem bilderna till klistermärkena (ruta 0–4), annars provfilmen.
use crate::rorelser::{self as r, *};
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::{kanel, ljud::{self, Ljud}, rigg::{kl}, v2};
use ord112::rorelser::{BS, GREPP, HF, HX, MUGG, borst_skum, borste, vid_hf};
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

// ---- kopierat ur 112:s video.rs (privat där), utan grisen ----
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
fn figur<'a>(ctx: C<'_, 'a, '_>, q: &Fig, folj: kanel::Ny, k: Tz) -> S<'a> {
    let mut p = q.p.clone();
    // en tass som scenen ritar: riggens egen arm göms (hand 1 och fram 1 utan -klapp-bild i media/)
    p.hand = 1.;
    for i in 0..2 { p.fram[i] = if q.hand[i].k > 0. { 1. } else { 0. }; }
    let vb = v2::VB;
    let ny = kanel::Ny { boj_ora: [folj.boj_ora[0] + q.vat[0], folj.boj_ora[1] + q.vat[1]], ..folj };
    let inne = kanel::rita_ny(ctx, &q.f, &p, K * k.z, k.t, &kanel::Tillagg { lagg: &|_| Svgr::empty(), byt_ben: [false; 2] }, &kanel::Ritning { vb, gang: true, ..Default::default() }, &ny);
    svgr!(<g>{armar(ctx, q, k, false, [1.; 2])}<g transform={svg(mul(q.plats(), fl(vb.0, vb.1)))}>{inne}</g></g>)
}
/// Armarna som scenen styr, en hel arm i taget. Bakom kroppen ligger armen med hel rot, framför samma arm med tonad rot (-fram): det som är
/// utanför kroppen sitter fast i axeln och det som är framför smälter in i pälsen.
fn armar<'a>(ctx: C<'_, 'a, '_>, q: &Fig, k: Tz, fram: bool, syns: P2) -> S<'a> {
    let h = &q.rigg().d["HAND"];
    let delar: Vec<S<'a>> = (0..2).filter(|i| syns[*i] > 0.01 && q.hand[*i].k > 0.).map(|i| {
        let (n, pos) = (if i == 1 { "r" } else { "l" }, q.tass(i));
        let hp = [h[n][0].as_f64().unwrap(), h[n][1].as_f64().unwrap()];
        let fil = if fram { format!("kanel-arm-{n}-fram.png") } else { format!("kanel-arm-{n}.png") };
        // pekar armen inåt skulle rotens ände sticka ut vid sidan: då glider den hela armen in bakom kroppen
        let (c, sg) = (q.hand[i].rikt.to_radians().cos(), if i == 0 { 1. } else { -1. });
        // roten går 188 px bakåt från tassens mitt; så långt utanför kroppens ellips (30 px innanför kanten) når den
        let ([cx, cy, rx, ry], sn) = (q.rigg().kropp, q.hand[i].rikt.to_radians().sin());
        let bredd = rx * (1. - ((pos.0[1] + 188. * sn - cy) / ry).powi(2)).max(0.).sqrt() - 30.;
        let ute = (sg * (cx - pos.0[0]) + 188. * c - bredd).max(0.);
        let in_ = if fram { 0. } else { sg * ute * q.hand[i].k * e(c, 0., 0.6) };
        svgr!(<g transform={svg(vid(hp, [pos.0[0] + in_, pos.0[1]], pos.1, 1.))} opacity={syns[i]}>{bild(ctx, &fil)}</g>)
    }).collect();
    if delar.is_empty() { return Svgr::empty(); }
    let (vb, s) = (v2::VB, K * k.z);
    let id = if fram { "kf" } else { "kb" };
    let inne = svgr!(<g transform={svg(q.grupp())}>{delar}</g>);
    if !fram { return svgr!(<g transform={svg(mul(q.plats(), fl(vb.0, vb.1)))}>{v2::ram(id, vb, s, k.t, inne)}</g>); }
    let (bid, url) = (format!("{id}-boil"), format!("url(#{id}-boil)"));
    svgr!(<g transform={svg(q.plats())}><filter id={bid} filterUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={(k.t * 6.).floor() as i64 % 50 + 1} /><feDisplacementMap in="SourceGraphic" scale={2.5 / s} /></filter>
        <g filter={url}>{inne}</g></g>)
}
fn tassar<'a>(ctx: C<'_, 'a, '_>, q: &Fig, k: Tz) -> S<'a> { armar(ctx, q, k, true, r::fram(q)) }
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
/// handfatets kran i kod (bildens egen togs bort: den var kantig, som i 023), i bildens px men högre
fn kran<'a>(k: Tz, id: &str) -> S<'a> {
    let d = "M698 176 L698 -40 C698 -84 672 -100 648 -100 C622 -100 602 -84 602 -56 L602 -22";
    ram(id, vid_hf(), HF, k, 802., 775., svgr!(<g fill="none" stroke-linecap="butt" stroke-linejoin="round">
        <path d={d} stroke="#8d989e" stroke-width="38" /><path d={d} stroke="#c8d1d6" stroke-width="30" /><path d={d} stroke="#e6ecef" stroke-width="9" transform="translate(-5 0)" />
        <rect x="578" y="-26" width="48" height="16" rx="6" fill="#a9b4ba" stroke="none" />
        <circle cx="654" cy="152" r="25" fill="#e8705a" stroke="none" /><circle cx="742" cy="152" r="25" fill="#8fc4e6" stroke="none" /><rect x="666" y="160" width="64" height="22" rx="9" fill="#a9b4ba" stroke="none" /></g>))
}
fn handfat<'a>(ctx: C<'_, 'a, '_>, k: Tz) -> S<'a> { sak(ctx, "handfatet-utan-kran.png", vid_hf(), HF, k) }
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

// ---- klockbilden ----
/// klockans mitt i bild, och bildens mått: mitten, tavlans radie, skalan (ramen 320 px)
const KLOCKA: P2 = [960., 620.]; const KM: P2 = [448.5, 446.5]; const TAVLA: f64 = 352.; const KSK: f64 = 320. / 425.5;
/// punkten på radien a·tavlan vid klockslaget h
fn tim(a: f64, h: f64) -> P2 { let v = visare(h).to_radians(); [KM[0] + a * TAVLA * v.sin(), KM[1] - a * TAVLA * v.cos()] }
/// skuggan under klockan, solen och månen
fn skugga<'a>(inne: S<'a>) -> S<'a> { svgr!(<g filter="url(#skugga)">{inne}</g>) }
fn himlen<'a>([v, r]: P2, id: &str, k: Tz, inne: S<'a>) -> S<'a> {
    let v = v.to_radians();
    // kanten 9 px som i facit: 3 px i ramen och resten av skalan
    skugga(svgr!(<g>{ram(id, fl(KLOCKA[0] + r * v.cos() - 120., KLOCKA[1] - r * v.sin() - 120.), 1. / 3., k, 240., 240., inne)}</g>))
}
fn klockan<'a>(ctx: C<'_, 'a, '_>, n: usize, s: f64, k: Tz) -> S<'a> {
    let h = klockslag(n, s);
    let stralar: String = (0..8).map(|i| { let (a, b) = (PI * i as f64 / 4.).sin_cos(); format!("M{} {} L{} {} ", f1(120. + 76.8 * b), f1(120. + 76.8 * a), f1(120. + 97.2 * b), f1(120. + 97.2 * a)) }).collect();
    let sol = himlen(solen(h), "sol", k, svgr!(<g><circle cx="120" cy="120" r="60" fill="#FFC933" /><path d={stralar} stroke="#FFC933" stroke-width="15.6" stroke-linecap="round" fill="none" /></g>));
    let (plats, st) = manen(h);
    let stjarna: String = (0..10).map(|i| { let (a, q) = ((-90. + 36. * i as f64).to_radians(), if i % 2 == 1 { 8.3 } else { 18.4 }); format!("{}{} {} ", if i == 0 { "M" } else { "L" }, f1(q * a.cos()), f1(q * a.sin())) }).collect::<String>() + "Z";
    let mane = himlen(plats, "mane", k, svgr!(<g><circle cx="120" cy="120" r="92" fill="#34497A" />
        <path d="M115.4 69.4 a50.6 50.6 0 1 0 46 71.8 a41.4 41.4 0 1 1 -46 -71.8Z" fill="#FFE9A6" />
        <path transform={format!("translate(158.6 85) scale({:.3})", st.max(0.001))} d={stjarna} fill="#FFE9A6" /></g>));
    let mut l: Vec<S<'a>> = vec![bild(ctx, "klocka-rod-tom.png")];
    for t in 1..=12 { let ([a, _], q) = (platta(n, t, s), tim(0.75, t as f64)); if a > 0.01 { l.push(svgr!(<circle cx={f1(q[0])} cy={f1(q[1])} r={f1(0.19 * TAVLA * a)} fill={farg(n, t)} />)); } }
    for t in 1..=12 { let ([_, hopp], q) = (platta(n, t, s), tim(0.75, t as f64));
        l.push(svgr!(<text x={f1(q[0])} y={f1(q[1] + 0.088 * TAVLA - 0.05 * TAVLA * hopp)} font-family="Fredoka" font-weight="600" font-size={0.25 * TAVLA} text-anchor="middle" fill="#4A3B33">{t.to_string()}</text>)); }
    let visaren = |a: f64, h: f64, farg: &'static str, w: f64| { let q = tim(a, h); svgr!(<path d={format!("M{} {} L{:.2} {:.2}", KM[0], KM[1], q[0], q[1])} stroke={farg} stroke-width={w * TAVLA} stroke-linecap="round" fill="none" />) };
    l.push(visaren(0.6, 0., "#9A8C80", 0.045)); l.push(visaren(0.43, h, "#E0533D", 0.115));
    l.push(svgr!(<circle cx={KM[0]} cy={KM[1]} r={0.075 * TAVLA} fill="#4A3B33" />));
    // solen och månen går upp och ner bakom klockan
    svgr!(<g>{sol}{mane}{skugga(ram("klockan", vid(KM, KLOCKA, 0., KSK), KSK, k, 898., 894., svgr!(<g>{l}</g>)))}</g>)
}

// ---- klippen ----
/// kameran: mitten och zoomen (raka klipp, ingen åkning)
fn kam(v: Klipp, s: f64) -> [f64; 3] {
    match v {
        Klipp::Klocka(_) => [960., 540., 1.],
        Klipp::Vaknar | Klipp::Somnar => [0., 440., 1.],
        Klipp::Bygger => if s < BYGG[0] { [-110., 545., 1.15] } else if s < BYGG[1] { [335., 640., 1.9] } else { [110., 520., 1.1] },
        Klipp::Ater => match AT.iter().filter(|t| s >= **t).count() { 0 => [-20., 462., 1.1], 1 => [150., 490., 1.42], 2 => [0., 475., 2.2], _ => [60., 510., 1.35] },
        Klipp::Borstar => [HX, 560., 1.3],
    }
}
fn klippet<'a>(ctx: C<'_, 'a, '_>, v: Klipp, s: f64, k: Tz) -> Vec<S<'a>> {
    if let Klipp::Klocka(n) = v { return vec![klockan(ctx, n, s, k)]; }
    let q = r::fig(v, s);
    // öronens och svansens mjuka spetsar följer efter figurens egen rörelse
    let folj = kanel::folj(&|u| { let g = r::fig(v, u); (g.f.clone(), g.p.clone(), [(g.x - q.x) / K, (g.y - q.y) / K]) }, s);
    let folj = kanel::Ny { boj_ora: folj.boj_ora.map(|b| b * (1. - q.ligg)), boj_svans: folj.boj_svans * (1. - q.ligg) };
    let ansikte = mul(mul(q.plats(), q.grupp()), q.ansikte());
    let mut l: Vec<S<'a>> = vec![];
    match v {
        Klipp::Vaknar | Klipp::Somnar => {
            l.push(sak(ctx, "sangen.png", vid([636., 653.], [0., MARK], 0., SS), SS, k));
            l.push(sak(ctx, "kudde-v2-tunn.png", vid([414., 620.], [-292., MADRASS + 22.], -8., 0.29), 0.29, k));
            let (m, st) = tacke(if v == Klipp::Vaknar { vaknar_tacke(s) } else { somnar_tacke(s) });
            let (tacket, kan) = (sak(ctx, "tacket.png", m, st, k), figur(ctx, &q, folj, k));
            // framför sängen är kaninen framför täcket, i sängen bakom det
            if if v == Klipp::Vaknar { s > VAKNA_HOPP[0] } else { s < SOMNA_HOPP[0] + SOMNA_HOPP[1] } { l.push(tacket); l.push(kan); } else { l.push(kan); l.push(tacket); }
            l.push(tassar(ctx, &q, k));
        }
        Klipp::Bygger => {
            l.push(figur(ctx, &q, folj, k));
            l.push(armar(ctx, &q, k, true, [0., r::fram(&q)[1]]));   // klossen ligger på höger tass
            for i in 0..4 { let (p, lut) = kloss(i, s); let (fil, mitt, _) = KLOSS[i];
                let m = vid(mitt, p, lut, KS);
                let m = if s >= STALL[i] { mul(torn_m(s), m) } else { m };
                l.push(svgr!(<g>{ram(["kl0", "kl1", "kl2", "kl3"][i], m, KS, k, matt(ctx, fil)[0], matt(ctx, fil)[1], bild(ctx, fil))}</g>)); }
            l.push(armar(ctx, &q, k, true, [r::fram(&q)[0], 0.]));
        }
        Klipp::Ater => {
            l.push(sak(ctx, "bordet.png", mul(fl(BORD.1[0], BORD.1[1]), sk(BORD.0, BORD.0)), BORD.0, k));
            l.push(sak(ctx, "tallrik.png", mul(mul(fl(TALLRIK[0], TALLRIK[1]), sk(TS[0], TS[1])), fl(-496., -278.)), (TS[0] * TS[1]).sqrt(), k));
            l.push(sak(ctx, "pall-tunn.png", vid([PALL_STEG[0], PALL_FOT], [0., MARK], 0., PS), PS, k));
            l.push(figur(ctx, &q, folj, k));
            // kinderna buktar när den tuggar
            let [t, fas] = tuggar(s);
            if t > 0.01 { l.push(svgr!(<g transform={svg(ansikte)}><ellipse cx={f1(383. + q.f.le_x)} cy="452" rx={f1(30. + 7. * t * (0.5 + 0.5 * fas))} ry={f1(18. + 8. * t * (0.5 + 0.5 * fas))} fill="#ec8f96" opacity={f1(t)} /><ellipse cx={f1(636. + q.f.le_x)} cy="451" rx={f1(30. + 7. * t * (0.5 - 0.5 * fas))} ry={f1(18. + 8. * t * (0.5 - 0.5 * fas))} fill="#ec8f96" opacity={f1(t)} /></g>)); }
            // moroten ligger på höger tass, och hålls av båda i närbilden
            let (f, nara) = (r::fram(&q), s >= AT[1]);
            if !nara { l.push(armar(ctx, &q, k, true, [0., f[1]])); }
            let (p, lut, at, st) = morot(s);
            if st > 0.01 && at < 880. {
                // bettkanten: två bågar in i moroten där spetsen är borta
                let x = 942. - at;
                let klipp = if at < 1. { "M-200 -200 H1300 V800 H-200Z".to_string() } else { format!("M-200 -200 H{x} V190 q-52 48 0 96 q-52 48 0 96 V800 H-200Z") };
                l.push(ram("morot", vid([512., 286.], p, lut, MS * st), MS * st, k, 1024., 572., svgr!(<g><clipPath id="bett"><path d={klipp} /></clipPath><g clip-path="url(#bett)">{bild(ctx, "morot.png")}</g></g>)));
            }
            l.push(armar(ctx, &q, k, true, [f[0], if nara { f[1] } else { 0. }]));
        }
        _ => { // borstar: 112:s rörelse och bild
            l.push(figur(ctx, &q, folj, k));
            if q.tand > 0.6 { l.push(svgr!(<g transform={svg(ansikte)}>{tander(&q)}</g>)); }
            let m = borst_skum(s);
            let fm: Vec<S<'a>> = [(-46., 14., 17.), (-24., 34., 20.), (8., 40., 22.), (36., 28., 18.), (50., 8., 13.)].iter().enumerate().map(|(i, (x, y, r))| tuss(512. + x, 462. + y, r * kl(0., 1., m * 1.6 - 0.12 * i as f64))).collect();
            l.push(svgr!(<g transform={svg(ansikte)}>{fm}</g>));
            let (g, v) = borste(s);
            l.push(sak(ctx, "tandborsten.png", mul(mul(mul(fl(g[0], g[1]), vr(v)), sk(-BS, BS)), fl(-GREPP, -150.)), BS, k));
            l.push(armar(ctx, &q, k, true, [1.; 2]));
            l.push(sak(ctx, "tandborstmuggen.png", vid([379., 760.], MUGG, 0., 0.1), 0.1, k));
            l.push(svgr!(<g>{handfat(ctx, k)}{kran(k, "kran")}</g>));
            let u = stund(s, 7.35, 8.2, 0.2); let h = pa(ansikte, [548., 452.]);
            l.push(glimt(h[0], h[1], 20. * u, 14. * sv(0.5, s)));
        }
    }
    l
}

// ---- ljudet ----
const TICK: &str = "tick/tick-1"; const DING: &str = "ding/ding-4";
/// effektljuden ur manus: (klipp, sekund i klippet, fil, volym, längd om filen klipps). Klockans tick och ding räknas ur klockslaget.
const LJUD: &[(Klipp, f64, &str, f64, Option<f64>)] = &[
    (Klipp::Vaknar, 0.3, "snark-pip/snark-pip-1", 0.4, Some(1.6)), (Klipp::Vaknar, 5.75, "gaspning/gaspning-2", 0.6, None), (Klipp::Vaknar, 7.9, "kanin-gullig/kanin-gullig-2", 0.6, None), (Klipp::Vaknar, 9.4, "kanin-gullig/kanin-gullig-3b", 0.6, None), (Klipp::Vaknar, 11.2, "hopp-mjuk/hopp-mjuk-1", 0.6, None), (Klipp::Vaknar, 12.05, "landa-mjuk/landa-mjuk-1", 0.6, None),
    (Klipp::Bygger, STALL[0], "plopp/plopp-1", 0.6, None), (Klipp::Bygger, STALL[1], "plopp/plopp-1", 0.6, None), (Klipp::Bygger, STALL[2], "plopp/plopp-1", 0.6, None), (Klipp::Bygger, STALL[3], "plopp/plopp-1", 0.6, None), (Klipp::Bygger, STALL[3] + 0.2, "tra-knarr/tra-knarr-2", 0.35, None), (Klipp::Bygger, 17.5, "kanin-ny/kanin-ny-fortjust-1", 0.8, None),
    (Klipp::Ater, 1.1, "kurr/kurr-1", 0.4, Some(1.7)), (Klipp::Ater, AT_HOPP[0], "hopp-mjuk/hopp-mjuk-2", 0.6, None), (Klipp::Ater, AT_HOPP[0] + AT_HOPP[1], "landa-mjuk/landa-mjuk-2", 0.5, None), (Klipp::Ater, POPP, "pop/pop-1", 0.5, None), (Klipp::Ater, 12.6, "kanin-ny/kanin-ny-fortjust-2", 0.7, None),
    (Klipp::Ater, BETT[0], "knaper-morot/knaper-morot-1", 0.6, Some(1.0)), (Klipp::Ater, BETT[1], "knaper-morot/knaper-morot-2", 0.6, Some(1.0)), (Klipp::Ater, BETT[2], "knaper-morot/knaper-morot-3", 0.6, Some(1.0)), (Klipp::Ater, BETT[3], "knaper-morot/knaper-morot-1", 0.6, Some(1.0)), (Klipp::Ater, BETT[4], "knaper-morot/knaper-morot-2", 0.6, Some(1.0)), (Klipp::Ater, 23.0, "kanin-ny/kanin-ny-mmm-1", 0.8, None),
    (Klipp::Borstar, 1.8, "borsta/borsta-1", 0.6, Some(1.5)), (Klipp::Borstar, 4.8, "borsta/borsta-2", 0.6, Some(1.4)), (Klipp::Borstar, 7.35, "glimt/glimt-2", 0.6, None),
    (Klipp::Somnar, SOMNA_HOPP[0], "hopp-mjuk/hopp-mjuk-3", 0.6, None), (Klipp::Somnar, SOMNA_HOPP[0] + SOMNA_HOPP[1], "landa-mjuk/landa-mjuk-2", 0.6, None), (Klipp::Somnar, 10.2, "snark-pip/snark-pip-1", 0.45, None)];

#[derive(PartialEq)] enum Lage { Film, Marke }
pub struct Filmen { ljud: Vec<Ljud>, lage: Lage }
impl Filmen {
    pub fn new() -> Self {
        let mut alla: Vec<(Klipp, f64, &str, f64, Option<f64>)> = LJUD.to_vec();
        for n in 0..GLID.len() {
            alla.extend(tickar(n).into_iter().map(|t| (Klipp::Klocka(n), t, TICK, 0.3, None)));
            alla.push((Klipp::Klocka(n), framme(n), DING, 0.4, None));
            if n == 4 { alla.extend((0..4).map(|i| (Klipp::Klocka(n), VARV + 0.5 * i as f64, "pop/pop-1", 0.25, None))); }
        }
        let l: Vec<_> = alla.iter().map(|(n, s, f, v, d)| { let mut x = serde_json::json!({ "fil": format!("assets/ljud/effekter/{f}.m4a"), "t": r::start(*n) + s, "vol": v }); if let Some(d) = d { x["langd"] = (*d).into(); } x }).collect();
        Filmen { ljud: ljud::las(&serde_json::Value::from(l).to_string(), ROT), lage: if std::env::var("LAGE").as_deref() == Ok("marke") { Lage::Marke } else { Lage::Film } }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "klocka114") }
}
impl Default for Filmen { fn default() -> Self { Self::new() } }

/// klippets tydligaste läge, till klistermärkena: (namn, klipp, sekund, mitten x, y, zoom)
pub const MARKEN: [(&str, Klipp, f64, f64, f64, f64); 5] = [("vaknar", Klipp::Vaknar, 6.7, 0., 470., 1.1), ("leker", Klipp::Bygger, 14.5, 110., 520., 1.2), ("ater", Klipp::Ater, 16.5, 80., 500., 1.35), ("borstar", Klipp::Borstar, 5.6, 20., 565., 1.45), ("sover", Klipp::Somnar, 12., 0., 470., 1.1)];

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds((KLIPP.iter().map(|k| k.1).sum::<f64>() * FPS as f64).round() as f32 / FPS as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let i = (frame.seconds() as f64 * FPS as f64).round();
        let (v, s, [cx, cy, z], t, (skylt, skyltfarg)) = match self.lage {
            Lage::Marke => { let (_, v, s, x, y, z) = MARKEN[(i as usize).min(4)]; (v, s, [x, y, z], s, ("", PAPPER)) }
            Lage::Film => { let t = (i + 0.01) / FPS as f64; let (n, s) = r::klipp(t); let v = KLIPP[n].2; (v, s, kam(v, s), t, (KLIPP[n].0, FARG[n / 2])) }   // klockbilden och scenen efter den har samma färg
        };
        let kamera = format!("scale({z}) translate({:.2} {:.2})", 960. / z - cx, 540. / z - cy);
        // klockbilden är ensam på papperet, utan golvlinje
        let golv = if matches!(v, Klipp::Klocka(_)) { Svgr::empty() } else {
            let d = format!("M-1400 {MARK} C-900 {} -500 {} 0 {MARK} S900 {} 1400 {}", MARK - 5., MARK + 5., MARK - 4., MARK + 3.);
            svgr!(<g filter="url(#krita)"><path d={d} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" /></g>) };
        let bricka = if skylt.is_empty() { Svgr::empty() } else { svgr!(<g><rect x="44" y="44" width={22. * skylt.chars().count() as f64 + 56.} height="72" rx="36" fill={skyltfarg} /><text x="72" y="95" font-family="Fredoka" font-weight="600" font-size="42" fill="#4A3B33">{skylt}</text></g>) };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs><filter id="krita" x="-5%" y="-300%" width="110%" height="700%">
                <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="4" result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.1" result="m" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d" /><feComposite in="d" in2="m" operator="in" /></filter>
            <filter id="skugga" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080" color-interpolation-filters="sRGB">
                <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="sk" /><feOffset in="sk" dy="7" result="sk2" />
                <feFlood flood-color="#6b5a45" flood-opacity="0.16" /><feComposite in2="sk2" operator="in" result="skugga" />
                <feMerge><feMergeNode in="skugga" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            {ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}
            <g transform={kamera}>{golv}{klippet(ctx, v, s, Tz { t, z })}</g>
            {bricka}
        </svg>)
    }
}
