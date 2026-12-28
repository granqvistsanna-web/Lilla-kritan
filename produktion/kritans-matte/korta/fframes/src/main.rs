//! Kritans matte, de korta filmerna (../manus.md). Än så länge film 1, Älgens äpplen: animatiken (grind 3), utan röst med replikerna som textremsa.
//! Från sidan är världen i älgens riggpx, marken på y 0 och y uppåt negativt. Uppifrån är skärmens px.
//! Hjälparna (sak, matriserna, klövarna, märkena, väggen, bordet) är hämtade ur 125:s main.rs.
//! Stillbilder: bash prov.sh   Filmen: bash animatik.sh
// ponytail: en fil och en film. Dela ut hjälparna i en egen modul när film 2 byggs.
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, CombinedMediaProvider, Duration, EncoderOptions, FFramesContext, Frame, MediaDirectory, MediaProvider, RenderOptions, Svgr, Video, cli, include_media_dir, svgr};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{ella, klistermarke::{self, Marke}, kritan_ritar::{self, Kritan, Ruta, Tider}, ljud::{self, Ljud}, rigg::{Ansikte, Pose, Rigg, liv, mix, mix2, mjuk}, ror::Ror, v2};
use std::{f64::consts::PI, process::ExitCode};

include_media_dir!(pub struct Bilder, "media");
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;

/// Slagen (namn, längd i s) ur manuset, a–h. g2 är dansen
const SLAG: &[(&str, f64)] = &[("a", 7.), ("b", 6.5), ("c", 10.2), ("d", 5.5), ("e", 4.7), ("f", 6.5), ("g", 2.4), ("g2", 5.6), ("h", 6.2)];
/// samma kamera före och efter: figuren glider ur slaget före i stället för att hoppa till den nya posen
const FORE: &[(&str, &str)] = &[("b", "a"), ("g", "f"), ("g2", "g"), ("h", "g2")];
/// Malins repliker som textremsa: (slaget, s in, texten)
const TEXT: &[(&str, f64, &str)] = &[("a", 1.2, "Hej, älgen!"), ("a", 4.2, "Älgen har äpplen!"), ("b", 1., "Ett."), ("b", 2., "Två."), ("b", 3., "Tre."), ("b", 4.4, "Tre äpplen!"),
    ("c", 8., "Älgen åt ett äpple!"), ("d", 0.6, "Hur många är kvar?"), ("e", 0.5, "Ett."), ("e", 1.5, "Två."), ("e", 2.9, "Två kvar!"), ("f", 0.6, "Vad ritar kritan?"),
    ("g", 0.5, "Ett äpple till!"), ("g2", 0.3, "Tack, kritan!"), ("g2", 2.6, "Nu är det tre igen!"), ("h", 0.6, "Hej då, älgen!")];
/// Ljuden ur ljudbanken (assets/ljud/effekter/): (slag, s, fil, volym, längd i s eller 0 för hela). Älgens egna ljud ligger aldrig under Malins replik
const LJUDEN: &[(&str, f64, &str, f32, f64)] = &[
    ("a", 3.3, "ooh/ooh-1", 0.25, 0.8), ("a", 5.6, "hopp-mjuk/hopp-mjuk-1", 0.3, 0.), ("a", 6.1, "landa-mjuk/landa-mjuk-1", 0.4, 0.),
    ("b", 1.35, "landa-mjuk/landa-mjuk-2", 0.35, 0.), ("b", 2.35, "landa-mjuk/landa-mjuk-3", 0.35, 0.), ("b", 3.35, "landa-mjuk/landa-mjuk-4", 0.35, 0.),
    ("c", 1., "fniss/fniss-6", 0.6, 0.), ("c", 3.5, "frukt-kast/frukt-kast-1", 0.5, 0.), ("c", 5.18, "klapp/klapp-1", 0.35, 0.),
    ("c", 5.72, "bett-saftigt/bett-saftigt-1", 0.7, 0.), ("c", 6.92, "bett-saftigt/bett-saftigt-1", 0.7, 0.), ("c", 7.35, "mmm/mmm-3", 0.9, 0.),
    ("e", 0.85, "landa-mjuk/landa-mjuk-5", 0.35, 0.), ("e", 1.85, "landa-mjuk/landa-mjuk-6", 0.35, 0.),
    ("f", 1.6, "krita-ritar/krita-ritar-1", 0.5, 2.6), ("g", 0.8, "landa-mjuk/landa-mjuk-7", 0.4, 0.), ("h", 4.1, "fniss/fniss-8", 0.6, 0.),
];
/// samma musik som 125
const MUSIK: (&str, f32) = ("assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a", 0.2);
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../..");
/// Stillbilderna till grind 2
const STILL: &[(&str, f64)] = &[("a", 2.2), ("a", 5.), ("b", 4.7), ("c", 1.6), ("c", 4.3), ("c", 6.35), ("c", 8.4), ("d", 2.), ("e", 3.2), ("f", 3.2), ("g2", 3.), ("h", 4.2)];

/// kameran från sidan: mitten och zoomen; närbilden på ansiktet
const HEL: [f64; 3] = [0., -252., 0.82];
const NARA: [f64; 3] = [0., -455., 1.35];
/// kastet: vidare, så att hela äpplet syns ovanför hornen
const KAST: [f64; 3] = [0., -575., 0.98];
/// bordets kanter (x0, x1, bakkant, framkant), framsidans höjd och benen, som i 125
const BORD: [f64; 4] = [-800., 800., 26., 300.];
const BORD_FRAM: f64 = 32.;
const BORD_BEN: f64 = 40.;
const TRA: &str = "#F0CB95";
/// äpplenas platser på fatet från sidan (botten) och uppifrån (mitten), och deras bredd. Det högra äts upp
const AX: [f64; 3] = [-195., 0., 195.];
const AY: f64 = 214.;
const AB: f64 = 172.;
const OX: [f64; 3] = [690., 1060., 1430.];
const OY: f64 = 565.;
const OB: f64 = 300.;
/// äpplets bredd i klövarna
const HAND: f64 = 215.;
/// äpplets bild: måtten, och var det står
const BILD: &str = "applet-rott-v3-tunn.png";
const KONTUR: &str = include_str!("applet-kontur.json");
const IW: f64 = 729.;
const IH: f64 = 836.;
const FOT: f64 = 768.;
/// äppelskrutten: bilden, dess mitt och bredden i klövarna
const SKRUTT: (&str, [f64; 2], f64) = ("appelskrutt.png", [253., 420.], 172.);

#[derive(Clone)]
struct Fig { f: Ansikte, p: Pose, x: f64, y: f64 }
/// 0 → 1 mellan a och b, mjukt; och 0 → 1 → 0 mellan a och b med d s in och ut
fn ut(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }
fn stund(x: f64, a: f64, b: f64, d: f64) -> f64 { ut(x, a, a + d) * (1. - ut(x, b - d, b)) }
fn lin(x: f64, a: f64, b: f64) -> f64 { ((x - a) / (b - a)).clamp(0., 1.) }
/// ett litet hopp som börjar på s0 (0,5 s, h riggpx)
fn hopp(q: &mut Fig, s: f64, s0: f64, h: f64) { let l = (s - s0) / 0.5; if (0. ..1.).contains(&l) { q.p.lyft -= 4. * h * l * (1. - l); q.p.strack += 0.03 * (PI * l).sin(); } }
/// saken som hoppar på sitt ord uppifrån: (flytt i y, skala). h: hur stort hoppet är (1 = 22 px och 12 %)
fn skutt(t: f64, t0: f64, h: f64) -> (f64, f64) { let l = (t - t0) / 0.4; if (0. ..1.).contains(&l) { let k = 4. * l * (1. - l) * h; (-22. * k, 1. + 0.12 * k) } else { (0., 1.) } }
/// en bild: bildens punkt (px, py) på (x, y), vriden v grader, med vit kant
#[allow(clippy::too_many_arguments)]
fn sak<'a>(c: C<'_, 'a, '_>, id: &str, fil: &str, [px, py]: [f64; 2], [x, y]: [f64; 2], s: f64, v: f64, z: f64) -> S<'a> {
    let im = c.get_image(fil).unwrap_or_else(|| panic!("bilden saknas: {fil}"));
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    svgr!(<g transform={format!("translate({x} {y}) rotate({v}) scale({s}) translate({} {})", -160. - px, -160. - py)}>{v2::ram(id, (-160., -160., w + 320., h + 320.), s * z, 0., svgr!(<image href={im.href()} width={w} height={h} />))}</g>)
}
/// matriser: figurens och hornens plats i världen, så att det djuret bär sitter fast i samma rörelse som djuret
type M = [f64; 6];
fn mul(a: M, b: M) -> M { [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]] }
fn flytt(x: f64, y: f64) -> M { [1., 0., 0., 1., x, y] }
fn vrid(g: f64, x: f64, y: f64) -> M { let (s, c) = g.to_radians().sin_cos(); mul(mul(flytt(x, y), [c, s, -s, c, 0., 0.]), flytt(-x, -y)) }
fn pkt(m: M, [x, y]: [f64; 2]) -> [f64; 2] { [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]] }
fn ms(m: M) -> String { format!("matrix({:.5} {:.5} {:.5} {:.5} {:.3} {:.3})", m[0], m[1], m[2], m[3], m[4], m[5]) }
/// gapar g (0–1) runt om en bulle: samma runda mun som i tuggandet, utan tänder
fn gapa(f: &mut Ansikte, g: f64) { if g > 0.05 { f.streck = 0.; f.glad = [0., 0.]; f.mun = [15. + 9. * g, 4. + 17. * g, 0., 462. + 4. * g]; } }
/// några smulor som ramlar från (x, y) när någon tar en tugga (l: s efter bettet)
fn smulor<'a>([x, y]: [f64; 2], l: f64, k: f64) -> S<'a> {
    if !(0. ..0.75).contains(&l) { return Svgr::empty(); }
    let p: Vec<S<'a>> = [(-62., -40., 7.), (-24., -90., 5.), (14., -60., 8.), (46., -100., 5.), (70., -30., 6.)].iter().map(|(vx, vy, r)|
        svgr!(<circle cx={x + k * vx * (0.4 + l)} cy={y + k * (vy * l + 420. * l * l)} r={k * r} fill="#F6E3A8" />)).collect();
    svgr!(<g opacity={1. - ut(l, 0.5, 0.75)}>{p}</g>)
}
/// siffermärket: landar på t0 och är borta på t1
fn marke<'a>(t: f64, n: u8, x: f64, y: f64, d: f64, tilt: f64, t0: f64, t1: f64) -> S<'a> { klistermarke::klistermarke(t, &Marke { x, y, d, t0, t1, siffra: n, tilt, rit_fran: 0. }) }
/// det vända märket i gisspausen
fn fraga<'a>(t: f64, x: f64, y: f64, d: f64, t0: f64, t1: f64) -> S<'a> {
    if t < t0 + 0.25 || t > t1 - 0.15 { return klistermarke::skiva(t, x, y, d, t0, t1, "#F6DC94", 4., false); }
    svgr!(<g>{klistermarke::skiva(t, x, y, d, t0, t1, "#F6DC94", 4., false)}
        <text x={x} y={y + d * 0.2} text-anchor="middle" font-family="Fredoka" font-weight="600" font-size={d * 0.58} fill="#6B3F1D" transform={format!("rotate(4 {x} {y})")}>{"?"}</text></g>)
}
/// så mycket större än skutt() hoppar sakerna på sitt räkneord
const ORD: f64 = 1.8;
/// klövarna framför magen, som i 125 (älgens tal)
const GREPP: f64 = -135.;
const KLOV: f64 = 75.;
const AXEL: [[f64; 2]; 2] = [[257., 560.], [758., 560.]];
const MAGE: f64 = 100.;
fn i_varlden(q: &Fig) -> M { mul(flytt(q.x + q.p.x - 512., q.y + q.p.lyft - ella::FOTTER), vrid(q.f.luta + q.p.luta + 2. * q.p.rikt, 512., ella::FOTTER)) }
fn strackt(q: &Fig, y: f64) -> f64 { -(q.f.strack + q.p.strack - 1.) * (ella::FOTTER - y) + q.p.sank + (45. * (-q.p.strack).max(0.)).min(3.5) }
fn algen<'a>(c: C<'_, 'a, '_>, q: &Fig, z: f64, t: f64) -> S<'a> {
    svgr!(<g transform={format!("translate({} {}) translate({} {})", q.x, q.y, v2::VB.0 - 512., v2::VB.1 - ella::FOTTER)}>{ella::rita_med(c, &q.f, &q.p, z, t, v2::VB, &Default::default())}</g>)
}
/// klövarna en gång till, ovanpå det älgen håller
fn klovar<'a>(c: C<'_, 'a, '_>, q: &Fig) -> S<'a> {
    let l: Vec<S<'a>> = (0..2).filter_map(|n| {
        let s = if n == 1 { -1. } else { 1. };
        let (v, dx, dy) = (s * (q.f.armar[n] + q.p.armar[n]), q.p.bred * (AXEL[n][0] - 512.) + s * q.p.klapp, strackt(q, AXEL[n][1]) + 20. + q.p.arm_y);
        let im = c.get_image(&format!("ella-arm-{}-klapp.png", ["l", "r"][n]))?;
        Some(svgr!(<image href={im.href()} width="1024" height="1024" transform={ms(mul(flytt(dx, dy), vrid(v, AXEL[n][0], AXEL[n][1])))} />)) }).collect();
    svgr!(<g transform={ms(i_varlden(q))}>{l}</g>)
}
/// klövarna om en sak som är 2 × halv bred, lyft arm_y. Ger också punkten mitt emellan dem
fn haller(mut q: Fig, ta: f64, arm_y: f64, halv: f64) -> (Fig, [f64; 2]) {
    if ta > 0. {
        q.p.gang = 0.; q.p.fram = [1., 1.]; q.p.hand = if ta < 0.6 { 0. } else { 1. };
        for n in 0..2 { q.p.armar[n] = mix(q.p.armar[n], GREPP - q.f.armar[n], ta); }
        q.p.klapp = (512. - halv - AXEL[0][0] - KLOV) * ta + 0.01; q.p.arm_y = mix(-20., arm_y, ta);
    }
    let p = pkt(i_varlden(&q), [512., AXEL[0][1] + 29. + arm_y + strackt(&q, AXEL[0][1])]);
    (q, p)
}
/// äpplet med mitten i p, w brett
fn applet<'a>(c: C<'_, 'a, '_>, id: &str, p: [f64; 2], w: f64, z: f64) -> S<'a> { sak(c, id, BILD, [IW / 2., IH / 2.], p, w / IW, 0., z) }
/// äpplet på fatet från sidan, med en skugga under
fn pa_fatet<'a>(c: C<'_, 'a, '_>, n: usize, lyft: f64, z: f64) -> S<'a> {
    let s = AB / IW;
    svgr!(<g><ellipse cx={AX[n]} cy={AY - 4.} rx={AB * 0.36} ry="11" fill="#6B3F1D" opacity="0.2" />{applet(c, &format!("f{n}"), [AX[n], AY - (FOT - IH / 2.) * s - lyft], AB, z)}</g>)
}
/// äpplet med en stor tugga (bett 0–1) ur ovankanten: det ljusa fruktköttet syns runt bettet
fn applet_bett<'a>(c: C<'_, 'a, '_>, [x, y]: [f64; 2], w: f64, bett: f64, z: f64) -> S<'a> {
    if bett <= 0. { return applet(c, "hand", [x, y], w, z); }
    const TUGGA: [[f64; 3]; 3] = [[225., 200., 118.], [365., 240., 140.], [505., 200., 118.]];
    let im = c.get_image(BILD).expect("äpplet"); let s = w / IW;
    let hal = |extra: f64, farg: &'static str| -> Vec<S<'a>> { TUGGA.iter().map(|b| svgr!(<circle cx={b[0]} cy={b[1]} r={b[2] * bett + extra} fill={farg} />)).collect() };
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale({s}) translate({} {})", -160. - IW / 2., -160. - IH / 2.)}>{v2::ram("bett", (-160., -160., IW + 320., IH + 320.), s * z, 0., svgr!(<g>
        <mask id="tugga" maskUnits="userSpaceOnUse" x="-160" y="-160" width="1049" height="1156"><rect x="-160" y="-160" width="1049" height="1156" fill="#fff" />{hal(0., "#000")}<rect x="-160" y="-160" width="1049" height={160. + 200. * bett} fill="#000" /></mask>
        <clipPath id="skalet"><path d={kritan_ritar::kontur(KONTUR)[0].clone()} /></clipPath>
        <g mask="url(#tugga)"><image href={im.href()} width={im.metadata.width as f64} height={im.metadata.height as f64} /><g clip-path="url(#skalet)">{hal(46., "#FBF0C2")}</g></g></g>))}</g>)
}
/// platsen efter äpplet: en svag siluett i äpplets egen färg, med mitten i (x, y)
fn siluett<'a>([x, y]: [f64; 2], w: f64, o: f64) -> S<'a> {
    let d = kritan_ritar::kontur(KONTUR)[0].clone();
    svgr!(<g opacity={o} transform={format!("translate({x} {y}) scale({}) translate({} {})", w / IW, -IW / 2., -IH / 2.)}><path d={d.clone()} fill="#D8402F" opacity="0.2" />
        <path d={d} fill="none" stroke="#D8402F" stroke-width="11" stroke-dasharray="30 32" stroke-linecap="round" opacity="0.55" /></g>)
}
fn vaggen<'a>(c: C<'_, 'a, '_>) -> S<'a> {
    let (im, st) = (c.get_image("vagg-teal.png").expect("väggen"), c.get_image("streck-teal.png").expect("strecket"));
    svgr!(<g><image href={im.href()} x="-1332" y="-1958" width={im.metadata.width as f64} height={im.metadata.height as f64} />
        <image href={st.href()} x="-1332" y="-128" width={st.metadata.width as f64} height={st.metadata.height as f64} /></g>)
}
/// ett ovalt fat, sett uppifrån eller från sidan
fn fatet<'a>(x: f64, y: f64, rx: f64, ry: f64, k: f64) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><ellipse cx={x} cy={y + k} rx={rx + k} ry={ry + k} fill="#000" opacity="0.1" /><ellipse cx={x} cy={y} rx={rx + k} ry={ry + k} fill="#fff" /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#8EC3E6" />
        <ellipse cx={x} cy={y} rx={rx - 2.2 * k} ry={ry - 1.7 * k} fill="#FFF4E2" /></g>)
}
/// det låga bordet (125) med fatet på
fn bordet<'a>() -> S<'a> {
    let [x0, x1, y0, y1] = BORD; let (w, h) = (x1 - x0, y1 - y0);
    let ben: Vec<S<'a>> = [x0 + 90., x1 - 190.].iter().map(|x| svgr!(<rect x={*x} y={y1} width="100" height={BORD_FRAM + BORD_BEN} rx="24" fill="#C98F55" />)).collect();
    svgr!(<g><ellipse cx="0" cy={y1 + BORD_FRAM + BORD_BEN - 14.} rx={w * 0.485} ry="26" fill="#000" opacity="0.09" />
        <g filter="url(#rugg)">{ben}<rect x={x0} y={y0} width={w} height={h + BORD_FRAM} rx="70" fill="#D9A163" /><rect x={x0} y={y0} width={w} height={h} rx="70" fill={TRA} />
            <path d={format!("M{} {} H{} M{} {} H{} M{} {} H{}", x0 + 130., y0 + 40., x0 + 560., x0 + 1000., y0 + 58., x1 - 140., x0 + 320., y1 - 22., x0 + 940.)} fill="none" stroke="#DDAF74" stroke-width="5" stroke-linecap="round" opacity="0.55" /></g>
        {fatet(0., 190., 345., 84., 8.)}</g>)
}

fn at(namn: &str, s: f64) -> f64 { let i = SLAG.iter().position(|x| x.0 == namn).unwrap_or_else(|| panic!("slaget {namn} finns inte")); SLAG[..i].iter().map(|x| x.1).sum::<f64>() + s }
fn langd() -> f64 { SLAG.iter().map(|s| s.1).sum() }
fn slag(t: f64) -> (&'static str, f64) { let s = SLAG.iter().rev().find(|x| t >= at(x.0, 0.)).unwrap_or(&SLAG[0]); (s.0, t - at(s.0, 0.)) }

struct Film { r: Rigg, kr: Kritan<'static>, ljud: Vec<Ljud> }
impl Film {
    fn new() -> Self {
        let mut kr = Kritan::new(); let f = at("f", 0.);
        // äpplets bild → skärmen, på den tomma platsen på fatet i helbilden
        let s = AB / IW; let (x, y) = (AX[2] - s * IW / 2., AY - FOT * s);
        let a = [s * HEL[2], 0., 0., s * HEL[2], 960. + (x - HEL[0]) * HEL[2], 540. + (y - HEL[1]) * HEL[2]];
        kr.teckning("apple", BILD, &kritan_ritar::kontur(KONTUR), Ruta { ox: 0., oy: 0., w: IW, h: IH, W: IW, H: IH }, move |_| a,
            Tider { inn: [f + 0.9, f + 1.6], rit: [f + 1.6, f + 4.2], vanta: [f + 4.2, f + 4.8], ut: [f + 5.6, f + 6.4] }, [f + 4.9, f + 5.6], [230., -120.], "#8E2A1E");
        let mut ljud: Vec<Ljud> = LJUDEN.iter().map(|(n, s, fil, vol, l)| { let t0 = at(n, *s) as f32;
            Ljud { namn: format!("{}.m4a", fil.rsplit('/').next().unwrap()), fil: format!("assets/ljud/effekter/{fil}.m4a"), t0, t1: (*l > 0.).then(|| t0 + *l as f32), vol: *vol, fin: 0.02, fut: if *l > 0. { 0.2 } else { 0. } } }).collect();
        ljud.push(Ljud { namn: "musik.m4a".into(), fil: MUSIK.0.into(), t0: 0., t1: Some(langd() as f32), vol: MUSIK.1, fin: 0.5, fut: 2. });
        Film { r: Rigg::ella(), kr, ljud }
    }
    fn sta(&self, min: &str, titt: [f64; 2], t: f64) -> Fig { let r = &self.r; let mut f = r.blinka(&r.uttryck(min), t); f.titt = titt; let p = liv(&f, &r.pose0(), t); Fig { f, p, x: 0., y: 0. } }
    fn bl(&self, f: &Ansikte, min: &str, k: f64) -> Ansikte { let titt = f.titt; Ansikte { titt, ..self.r.blanda(f, &self.r.uttryck(min), k) } }

    /// älgen bakom bordet i slaget namn (inte närbilden c)
    fn bakom(&self, namn: &str, s: f64, t: f64) -> Fig {
        match namn {
            "a" => {   // vinkar, ser ner på fatet och blir jätteglad
                let ned = stund(s, 3.4, 5.6, 0.3); let mut e = self.sta("glad", [0., 11. * ned], t);
                e.f = self.bl(&e.f, "jatteglad", stund(s, 0.5, 3.2, 0.15).max(ut(s, 5.45, 5.6)));
                (e.f, e.p) = self.r.vinka(&e.f, &e.p, s - 0.6, stund(s, 0.6, 3.2, 0.3), 1); hopp(&mut e, s, 5.6, 50.); e
            }
            "b" => {   // följer äpplena med blicken
                let ser = stund(s, 0.4, 4.3, 0.3);
                let mut e = self.sta("glad", [mix(-9., 9., lin(s, 1., 3.2)) * ser, 11. * ser], t); e.f = self.bl(&e.f, "jatteglad", ut(s, 4.3, 4.45)); e
            }
            "f" => { let mut e = self.sta("nyfiken", [10., 10.], t); e.f = self.bl(&e.f, "jatteglad", ut(s, 5.2, 5.35)); e }   // följer kritan med blicken
            "g" => { let mut e = self.sta("jatteglad", [0., 0.], t); hopp(&mut e, s, 0.9, 60.); e }
            "g2" => { let (f, p) = Ror::ny(&self.r, "algen-ella").motor("dansa", s).expect("dansen"); Fig { f, p, x: 0., y: 0. } }
            _ => {   // h: vinkar, ser på äpplena, ser in i kameran och fnissar
                let ned = stund(s, 2.7, 3.8, 0.25); let mut e = self.sta("glad", [0., 11. * ned], t);
                e.f = self.bl(&e.f, "busig", ut(s, 3.85, 4.)); (e.f, e.p) = self.r.vinka(&e.f, &e.p, s - 0.3, stund(s, 0.3, 2.6, 0.3), 1); e
            }
        }
    }

    /// från sidan
    fn sida<'a>(&self, c: C<'_, 'a, '_>, namn: &str, s: f64, t: f64) -> S<'a> {
        let (mut kam, mut lyft, mut kvar, mut tom) = (HEL, [0.; 3], [true; 3], 0.);
        let (mut fram, mut skarm): (Vec<S<'a>>, Vec<S<'a>>) = (vec![], vec![]);
        let mm = |n: u8, a: f64, b: f64| marke(t, n, 190., 175., 230., -5., a, b);
        match namn {
            // äpplena hoppar på sitt ord och siffran slås upp
            "b" => for n in 0..3 { lyft[n] = -skutt(s, 1. + n as f64, ORD).0; skarm.push(mm(n as u8 + 1, at("b", 1. + n as f64), if n < 2 { at("b", 2.3 + n as f64) } else { 1e6 })); }
            // den tomma platsen, och kritan ritar
            "f" => { kvar[2] = s >= 5.6; tom = 1. - ut(s, 4.9, 5.4); skarm.push(mm(2, -10., 1e6)); skarm.push(self.kr.rita(c, t)); }
            "g" => { lyft[2] = -skutt(s, 0.45, ORD).0; skarm.push(mm(2, -10., at("g", 0.6))); skarm.push(mm(3, at("g", 0.8), 1e6)); }
            "g2" | "h" => skarm.push(mm(3, -10., 1e6)),
            _ => {}
        }
        let e = if namn == "c" {
            kam = if (3.2..5.4).contains(&s) { KAST } else { NARA };
            let (e, l) = self.ater(c, s, t, kam[2]); fram = l; e
        } else {
            let mut e = self.bakom(namn, s, t);
            if let Some((_, f)) = FORE.iter().find(|x| x.0 == namn).filter(|_| s < 0.35) {
                let q = self.bakom(f, SLAG.iter().find(|x| x.0 == *f).expect("slaget").1 + s, t);
                let (k, titt) = (ut(s, 0., 0.35), [q.f.titt, e.f.titt]);
                e.f = Ansikte { titt: mix2(titt[0], titt[1], k), ..self.r.blanda(&q.f, &e.f, ut(s, 0., 0.15)) }; e.p = self.r.blanda_rak(&q.p, &e.p, k);
            }
            e
        };
        let z = kam[2];
        // i närbilden är bordet utanför bilden
        let frukt: Vec<S<'a>> = (0..3).filter(|n| kvar[*n] && namn != "c").map(|n| pa_fatet(c, n, lyft[n], z)).collect();
        let sil = if tom > 0. { siluett([AX[2], AY - (FOT - IH / 2.) * AB / IW], AB, tom) } else { Svgr::empty() };
        svgr!(<g><g transform={format!("translate(960 540) scale({z}) translate({} {})", -kam[0], -kam[1])}>{vaggen(c)}{bordet()}{algen(c, &e, z, t)}{sil}{frukt}{fram}</g>{skarm}</g>)
    }

    /// närbilden (c): blicken in i kameran, äpplet kastas upp, fångas framför munnen, två tuggor och bara skrutten är kvar. Ger älgen och det framför
    fn ater<'a>(&self, c: C<'_, 'a, '_>, s: f64, t: f64, z: f64) -> (Fig, Vec<S<'a>>) {
        const BETT: [f64; 2] = [5.75, 6.95];
        let (upp, ner) = (ut(s, 3.3, 3.6), ut(s, 5., 5.3));
        let mut e = self.sta("glad", mix2([0., 0.], [0., -7.], upp * (1. - ner)), t);
        e.f = self.bl(&e.f, "busig", stund(s, 0.6, 3.2, 0.15)); e.f = self.bl(&e.f, "forvanad", upp * (1. - ner));
        if s < BETT[0] { gapa(&mut e.f, upp); }
        else if s < 7.9 {   // tuggar, gapar mot det andra bettet och tuggar igen
            let v = (PI * (s - BETT[0]) / 0.38).sin().abs(); let (titt, armar) = (e.f.titt, e.f.armar);
            e.f = Ansikte { titt, armar, streck: 0., kind: 1., mun: [15. - 4. * v, 4. + 8. * v, 0., 462. + 4. * v], ..self.r.uttryck("jatteglad") };
            if (6.6..BETT[1]).contains(&s) { gapa(&mut e.f, ut(s, 6.6, 6.8)); }
        } else { e.f = self.bl(&e.f, "jatteglad", 1.); e.f = self.bl(&e.f, "busig", ut(s, 9.3, 9.45)); }
        let skrutt = s >= BETT[1];
        let vid = 486. - 14. + 0.5 * HAND - AXEL[0][1] - 29. + 6.;   // vid_munnen i 125
        // efter varje tugga sänks äpplet 78 px, så att bettet syns
        let sank = 78. * (stund(s, 5.9, 6.85, 0.3) + ut(s, 7.1, 7.4)) - 46. * stund(s, 6.55, 7.4, 0.3);   // och lite högre upp till det andra bettet
        let (e, h) = haller(e, 1., mix(MAGE, vid, ner) + sank, mix(HAND / 2. - 6., 84., ut(s, BETT[1], BETT[1] + 0.12)));
        // kastet: rakt upp ovanför hornen och ner igen
        let l = lin(s, 3.5, 5.2); let y = h[1] - 4. * 740. * l * (1. - l);
        let mat = if skrutt { sak(c, "skrutt", SKRUTT.0, SKRUTT.1, h, SKRUTT.2 / 506., 0., z) } else { applet_bett(c, [h[0], y], HAND, if s >= BETT[0] { 1. } else { 0. }, z) };
        let mun = h[1] - sank - 70.;
        let fram = vec![mat, smulor([h[0], mun], s - BETT[0], 1.), smulor([h[0], mun], s - BETT[1], 1.), klovar(c, &e)];
        (e, fram)
    }

    /// fatet uppifrån: frågan (d) och svaret (e)
    fn ovan<'a>(&self, c: C<'_, 'a, '_>, t: f64) -> S<'a> {
        let e = |s: f64| at("e", s);
        // den tomma platsen andas i gisspausen, så att bilden aldrig står still
        let puls = (PI * (t - at("d", 0.)) / 1.4).sin().powi(2) * (1. - ut(t, e(0.2), e(0.5)));
        let frukt: Vec<S<'a>> = (0..2).map(|n| { let (dy, k) = skutt(t, e(0.5 + n as f64), ORD); svgr!(<g><ellipse cx={OX[n]} cy={OY + 142.} rx="108" ry="22" fill="#6B3F1D" opacity="0.16" />{applet(c, &format!("o{n}"), [OX[n], OY + dy], OB * k, 1.)}</g>) }).collect();
        svgr!(<g><rect width="1920" height="1080" fill={TRA} />
            <path d="M-20 62 Q500 48 1040 60 M1500 112 Q1700 122 1940 110 M-20 742 Q100 750 320 744 M1200 1036 Q1500 1022 1940 1038 M60 1010 H420" fill="none" stroke="#DDAF74" stroke-width="6" stroke-linecap="round" opacity="0.5" />
            {fatet(1060., OY, 640., 345., 11.)}{siluett([OX[2], OY], OB * (1. + 0.035 * puls), 1. - 0.3 * puls)}{frukt}
            {fraga(t, 190., 175., 230., at("d", 0.3), e(0.5))}{marke(t, 1, 190., 175., 230., -5., e(0.5), e(1.8))}{marke(t, 2, 190., 175., 230., -5., e(1.5), 1e6)}</g>)
    }
}
impl std::fmt::Debug for Film { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Film") } }
impl Video for Film {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(langd() as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = ((frame.seconds() as f64 * Self::FPS as f64).round() + 0.01) / Self::FPS as f64;
        let (namn, s) = slag(t);
        let bild = if matches!(namn, "d" | "e") { self.ovan(ctx, t) } else { self.sida(ctx, namn, s, t) };
        let textur = ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />));
        let remsa = TEXT.iter().rev().find(|x| t >= at(x.0, x.1)).filter(|x| t < at(x.0, x.1) + 0.8 + 0.07 * x.2.chars().count() as f64).map(|x| { let w = x.2.chars().count() as f64 * 23. + 90.;
            svgr!(<g><rect x={960. - w / 2.} y="988" width={w} height="72" rx="36" fill="#fff" opacity="0.94" /><text x="960" y="1038" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill="#4A2F1D">{x.2}</text></g>) });
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs><filter id="rugg" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5" /><feDisplacementMap in="SourceGraphic" scale="4" /></filter></defs>
            <rect width="1920" height="1080" fill="#FAF8F2" />{bild}{textur}{remsa}
            <rect x="1716" y="24" width="180" height="50" rx="25" fill="#4A2F1D" opacity="0.5" /><text x="1806" y="60" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="30" fill="#fff">{format!("{namn}  {}:{:02}", t as usize / 60, t as usize % 60)}</text>
        </svg>)
    }
}

fn main() -> ExitCode {
    // `still`: tiderna till prov.sh
    if std::env::args().nth(1).as_deref() == Some("still") { for (n, s) in STILL { print!("{:.2}s ", at(n, *s)); } println!(); return ExitCode::SUCCESS; }
    let (bilder, video) = (Bilder::new().expect("media"), Film::new());
    let ljudmapp = MediaDirectory::read_folder(ljud::ljudmapp(&video.ljud, ROT, "matte-korta")).expect("ljudmappen");
    let ljudet = ljudmapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([&bilder as &dyn MediaProvider, &ljudet]);
    let gpu = SkiaMetalCtx::new(Film::WIDTH, Film::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media),
        video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"), codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() },
        ..Default::default() })
        // OnePipeline: MaxPerformance ger enstaka fel bildrutor, se format/fframes.md
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia"))
        .run()
}
