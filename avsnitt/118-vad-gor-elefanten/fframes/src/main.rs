//! 118 Vad gör elefanten? Stillbildsproven före animatiken: bildruta n är prov n (gömstället, lyftet, pekningen, sträckningen, sprutet,
//! nysningen). Världen är i elefantriggens px, marken på y 0 och y uppåt negativt. Rendera: bash prov.sh
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir, svgr};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{elsa, pip, rigg::{Ansikte, Pose, Rigg}, v2};
use std::process::ExitCode;

include_media_dir!(pub struct Bilder, "media");
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;
/// kycklingens skala mot elefanten: en tredjedel så hög, som i 097 (CH 0,12 mot EH 0,36)
const KS: f64 = 0.12 / (pip::FOTTER - pip::TOPP) / (0.36 / (elsa::FOTTER - elsa::TOPP));
/// stubben: skala, och ovansidans höjd över marken
const STS: f64 = 300. / 1068.;
const STUBBE: f64 = 608. * STS;
const HINK: f64 = 190. / 881.;
/// 0,33: hela stapeln (elefant, kyckling, ballong) ryms i helbilden
const BALLONG: f64 = 0.33;
/// prov 0–11 och 12 (hela remsan, bara väggen). Bildruta n + 13·f är prov n på väggfärg f, 0 = det rena papperet
const ANTAL: usize = 13;
const VAGGAR: [&str; 3] = ["vagg-teal.png", "vagg-plommon.png", "vagg-gron.png"];

/// en figur i ett läge: ansiktet, posen och fötternas plats
struct Fig { f: Ansikte, p: Pose, x: f64, y: f64 }
fn fig(r: &Rigg, min: &str, pose: &str, x: f64, y: f64) -> Fig { Fig { f: r.uttryck(min), p: r.pose(pose), x, y } }

fn elefant<'a>(c: C<'_, 'a, '_>, e: &Fig, z: f64) -> S<'a> { rigg(e, 1., elsa::FOTTER, elsa::rita_med(c, &e.f, &e.p, z, 0., v2::VB, &Default::default())) }
fn kyckling<'a>(c: C<'_, 'a, '_>, k: &Fig, z: f64) -> S<'a> { rigg(k, KS, pip::FOTTER, pip::rita_med(c, &k.f, &k.p, KS * z, 0., v2::VB, &Default::default())) }
fn rigg<'a>(q: &Fig, s: f64, fot: f64, inne: S<'a>) -> S<'a> {
    svgr!(<g transform={format!("translate({} {}) scale({s}) translate({} {})", q.x, q.y, v2::VB.0 - 512., v2::VB.1 - fot)}>{inne}</g>)
}
/// elefantens armar en gång till, över det den håller i (framkopiorna, med tonad rot)
fn armar<'a>(c: C<'_, 'a, '_>, e: &Fig, z: f64) -> S<'a> {
    let l: Vec<S<'a>> = [(0, "l"), (1, "r")].iter().map(|(i, n)| {
        let m = elsa::arm_fram_matris(&e.f, &e.p, *i);
        let im = c.get_image(&format!("elsa-arm-{n}-fram.png")).expect("armen");
        svgr!(<g transform={format!("matrix({} {} {} {} {} {})", m[0], m[1], m[2], m[3], m[4], m[5])}><image href={im.href()} width="1024" height="1024" /></g>)
    }).collect();
    // bara line boil, ingen vit kant: armen hör ihop med kroppen under
    svgr!(<g transform={format!("translate({} {}) translate(-512 {})", e.x, e.y, -elsa::FOTTER)}><filter id="arm-boil" filterUnits="userSpaceOnUse" x="-700" y="-760" width="2500" height="2200">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="1" /><feDisplacementMap in="SourceGraphic" scale={2.5 / z} /></filter>
        <g filter="url(#arm-boil)">{l}</g></g>)
}
/// en sak: bildens punkt (px, py) på (x, y)
fn sak<'a>(c: C<'_, 'a, '_>, fil: &str, [px, py]: [f64; 2], [x, y]: [f64; 2], s: f64, z: f64, mer: S<'a>) -> S<'a> {
    let im = c.get_image(fil).expect("saken");
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    let inne = svgr!(<g><image href={im.href()} width={w} height={h} />{mer}</g>);
    svgr!(<g transform={format!("translate({x} {y}) scale({s}) translate({} {})", -160. - px, -160. - py)}>{v2::ram(fil.trim_end_matches(".png"), (-160., -160., w + 320., h + 320.), s * z, 0., inne)}</g>)
}
fn stubbe<'a>(c: C<'_, 'a, '_>, x: f64, z: f64) -> S<'a> { sak(c, "stubbe.png", [556., 718.], [x, 0.], STS, z, Svgr::empty()) }
/// snörets ände på (x, y)
fn ballong<'a>(c: C<'_, 'a, '_>, x: f64, y: f64, z: f64) -> S<'a> { sak(c, "ballong-rod-tunn.png", [294., 1172.], [x, y], BALLONG, z, Svgr::empty()) }
/// hinken med vattenytan (096:s ellips)
fn hink<'a>(c: C<'_, 'a, '_>, x: f64, z: f64, vatten: bool) -> S<'a> {
    let yta = if vatten { "#7EC8F0" } else { "#1E4C78" };
    let mer = svgr!(<g><ellipse cx="512" cy="374" rx="292" ry="34" fill={yta} />
        <path d="M330 372 Q400 360 470 372 M550 372 Q600 360 650 372" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity={if vatten { 1. } else { 0. }} /></g>);
    sak(c, "hink-bla.png", [512., 947.], [x, 0.], HINK, z, mer)
}
/// snabelns spets i världen: bildens (648, 568) med ansiktets glidning, kroppens sträckning och lutningen kring fötterna
fn snabel(e: &Fig) -> [f64; 2] {
    let (dx, dy) = (136. + 36. * e.p.rikt, (568. - 10. * e.p.upp - elsa::FOTTER) * (e.f.strack + e.p.strack));
    let (s, c) = (e.f.luta + e.p.luta).to_radians().sin_cos();
    [e.x + c * dx - s * dy - dy * -(e.p.boj.to_radians().tan()), e.y + s * dx + c * dy]
}
/// vattenbågen från snabeln till b, med toppen höjd px över den högsta änden
fn strale<'a>(a: [f64; 2], b: [f64; 2], hojd: f64) -> S<'a> {
    let d = format!("M{} {} Q{} {} {} {}", a[0], a[1], a[0] + (b[0] - a[0]) * 0.5, a[1].min(b[1]) - hojd, b[0], b[1]);
    svgr!(<g fill="none" stroke-linecap="round"><path d={d.clone()} stroke="#fff" stroke-width="27" /><path d={d.clone()} stroke="#7EC8F0" stroke-width="19" /><path d={d} stroke="#EAF6FD" stroke-width="6" /></g>)
}
fn droppar<'a>(l: &[[f64; 2]]) -> Vec<S<'a>> {
    l.iter().enumerate().map(|(i, [x, y])| svgr!(<path transform={format!("translate({x} {y}) scale({})", 1.1 + 0.35 * (i as f64 * 1.7).sin())} d="M0 -15 Q12 1 0 9 Q-12 1 0 -15Z" fill="#6FBCE8" stroke="#fff" stroke-width="3" />)).collect()
}
/// den lilla fjädern: kycklingens gula, mitten på (x, y)
fn fjader<'a>(x: f64, y: f64, v: f64) -> S<'a> {
    let d = "M-34 10 C-24 -14 12 -24 36 -10 C22 -6 26 2 14 6 C10 4 8 12 -2 13 C-12 16 -24 16 -34 10Z";
    svgr!(<g transform={format!("translate({x} {y}) rotate({v})")} stroke-linejoin="round" stroke-linecap="round">
        <path d={d} fill="#fff" stroke="#fff" stroke-width="9" /><path d="M-46 15 L-30 9" stroke="#fff" stroke-width="12" />
        <path d={d} fill="#FBC52E" /><path d="M-46 15 Q-10 4 26 -8" stroke="#E09A1C" stroke-width="3.5" fill="none" /></g>)
}

/// väggen (vaggen.py) efter sig själv i hela bilden, golvlisten och de mjuka skuggorna på golvet (117:s). Nederkanten 70 px över marken.
fn vaggen<'a>(c: C<'_, 'a, '_>, fil: &str, [cx, cy, z]: [f64; 3], n: usize) -> S<'a> {
    const W: f64 = 2664.;
    const H: f64 = 1888.;
    let im = c.get_image(fil).expect("väggen");
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    let (i0, i1) = (((cx - 960. / z) / W).floor() as i32, ((cx + 960. / z) / W).floor() as i32);
    let j1 = ((-70. - (cy - 540. / z)) / H).ceil().max(1.) as i32;
    let mut l: Vec<S<'a>> = vec![];
    for i in i0..=i1 { for j in (1..=j1).rev() { l.push(svgr!(<image href={im.href()} x={i as f64 * W} y={-70. - j as f64 * H} width={w} height={h} />)); } }
    for i in i0..=i1 { l.push(svgr!(<g transform={format!("translate({} 0)", i as f64 * W)}>
        <path d="M0 -76 C400 -79 900 -73 1332 -76 S2264 -73 2666 -76 V-49 C2264 -46 1764 -52 1332 -49 S400 -52 0 -49Z" fill="#F1E8D8" />
        <path d="M0 -49 C400 -52 900 -46 1332 -49 S2264 -46 2664 -49" fill="none" stroke="#D9CDB6" stroke-width="4" /></g>)); }
    let sk: &[(f64, f64)] = match n { 0 | 1 => &[(0., 165.)], 2 => &[(0., 165.), (95., 190.)], 3 | 4 => &[(0., 165.), (45., 190.)], 5 => &[(60., 190.)], 6 | 7 => &[(0., 190.)], 8 | 9 => &[(-200., 190.), (240., 80.), (480., 70.)], 10 | 11 => &[(-60., 190.)], _ => &[] };
    l.extend(sk.iter().map(|(x, rx)| svgr!(<ellipse cx={*x} cy="-3" rx={*rx} ry={(rx * 0.11).clamp(10., 26.)} fill="#000" opacity="0.09" />)));
    svgr!(<g>{l}</g>)
}

struct Prov { e: Rigg, k: Rigg }
impl Prov {
    /// prov n: kameran [mitten x, mitten y, zoom] och lagren bakifrån och fram
    fn prov<'a>(&self, c: C<'_, 'a, '_>, n: usize) -> ([f64; 3], Vec<S<'a>>) {
        let (re, rk) = (&self.e, &self.k);
        // på elefantens huvud: hjässan är riggens y 176
        let topp = |e: &Fig| -(elsa::FOTTER - 176.) * (e.f.strack + e.p.strack) + e.y + e.p.sank;
        match n {
            0 | 1 => { let z = if n == 0 { 2. } else { 1.6 };   // bara kycklingen: gömd, och tittar fram
                let mut k = fig(rk, "nyfiken", "neutral", 38., 0.); k.f.luta = 0.;
                if n == 1 { k.y = -78.; k.f = rk.uttryck("jatteglad"); }
                ([0., -190., z], vec![kyckling(c, &k, z), stubbe(c, 0., z)]) }
            2 => { let z = 0.95;   // elefanten gömmer sig också
                let mut e = fig(re, "sover", "huka", 95., 0.); e.f.le = 1.2; e.f.armar = [0., 0.]; e.f.oron = [0., 0.]; e.p.oron = [0., 0.];
                let mut k = fig(rk, "nyfiken", "upp", -30., -62.); k.f.titt = [10., -14.];
                ([40., -400., z], vec![elefant(c, &e, z), kyckling(c, &k, z), stubbe(c, 0., z)]) }
            3 | 4 => { let (z, u) = (0.95, (n == 4) as u8 as f64);   // lyftet: håller om, och uppe
                let mut e = fig(re, if n == 3 { "glad" } else { "jatteglad" }, "magen", 45., 0.);
                e.f.titt = [0., 12. * (1. - u)]; e.f.armar = [10., 10.]; e.p.klapp = 152.; e.p.strack = -0.07 + 0.11 * u; e.p.bred = 0.03 * (1. - u); e.p.arm_y = -28. - 78. * u;
                let k = fig(rk, if n == 3 { "glad" } else { "jatteglad" }, "neutral", 45., -STUBBE - 125. * u);
                ([40., -400., z], vec![elefant(c, &e, z), stubbe(c, 0., z), kyckling(c, &k, z), armar(c, &e, z)]) }
            5 => { let z = 0.85;   // på huvudet, pekar på ballongen
                let mut e = fig(re, "glad", "neutral", 60., 0.); e.f.titt = [-11., -9.]; e.p.armar = [92. - 16., 0.]; e.p.luta = -1.; e.p.upp = 0.4;
                let mut k = fig(rk, "glad", "sitter", 52., 0.); k.y = topp(&e) + 32.; k.f.titt = [-10., -4.];
                ([-120., -520., z], vec![elefant(c, &e, z), kyckling(c, &k, z), ballong(c, -480., -640., z)]) }
            6 | 7 => { let (z, u) = (0.7, (n == 7) as u8 as f64);   // sträcker sig: för högt, och når snöret
                let mut e = fig(re, "forvanad", "strack", 0., 0.); e.f.armar = [0., 0.]; e.f.titt = [0., -12.]; e.f.strack = 1. + 0.05 * u; e.p.upp = 0.8;
                if n == 7 { e.f = Ansikte { strack: 1.05, armar: [0., 0.], ..re.uttryck("jatteglad") }; }
                let mut k = fig(rk, if n == 7 { "jatteglad" } else { "nyfiken" }, if n == 7 { "strack" } else { "sitter" }, 0., 0.);
                k.y = topp(&e) + if n == 7 { 22. } else { 32. }; k.p.armar = if n == 7 { [10., 96.] } else { [10., 60.] }; k.f.titt = [6., -12.];
                ([0., -700., z], vec![elefant(c, &e, z), ballong(c, if n == 7 { 91. } else { 104. }, if n == 7 { -934. } else { -1055. }, z), kyckling(c, &k, z)]) }
            8 | 9 => { let z = 0.9;   // sprutet: ner i hinken, och en båge med droppar över kycklingen
                let mut e = fig(re, if n == 8 { "glad" } else { "jatteglad" }, "upp", -200., 0.); e.p.luta = -4.; e.f.titt = [12., 4.];
                let mut k = fig(rk, if n == 8 { "glad" } else { "forvanad" }, "neutral", 480., 0.); k.p.armar = [0., 60.]; if n == 8 { k.f.titt = [-10., 0.]; }
                let a = snabel(&e);
                let mut l = vec![elefant(c, &e, z), ballong(c, 588., -205., z), kyckling(c, &k, z)];
                if n == 8 { l.push(hink(c, 240., z, true)); l.push(strale(a, [238., -124.], 60.)); l.extend(droppar(&[[205., -160.], [270., -165.], [292., -140.]])); }
                else { l.push(hink(c, 240., z, true)); l.push(strale(a, [420., -440.], 230.)); l.extend(droppar(&[[425., -390.], [470., -420.], [400., -340.], [520., -370.], [455., -330.], [560., -310.], [385., -270.], [590., -240.], [370., -190.]])); }
                ([130., -480., z], l) }
            12 => ([0., -900., 0.2], vec![]),   // remsan: nästan fyra väggbilder i bredd
            _ => { let z = 1.05;   // nysningen: det kittlar, och atjo
                let mut e = if n == 10 { fig(re, "forvanad", "upp", -60., 0.) } else { fig(re, "skrattar", "ner", -60., 0.) };
                if n == 10 { e.f.titt = [7., 12.]; e.p.luta = -4.; e.p.strack = 0.03; } else { e.f.armar = [-6., -6.]; e.f.luta = 5.; e.f.oron = [8., 8.]; e.p.oron = [0., 0.]; e.f.mun = [14., 14., 0., 464.]; e.p.strack = -0.05; }
                let a = snabel(&e);
                let fj = if n == 10 { fjader(a[0] + 22., a[1] - 6., -12.) } else { fjader(a[0] + 400., a[1] - 60., -38.) };
                ([20., -420., z], vec![elefant(c, &e, z), fj]) }
        }
    }
}
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }
impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(ANTAL * (1 + VAGGAR.len())) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (n, farg) = (frame.index % ANTAL, frame.index / ANTAL);
        let ([cx, cy, z], l) = self.prov(ctx, n);
        let mark = if farg == 0 { svgr!(<g filter="url(#krita)"><path d="M-2000 0 C-1200 -5 -600 5 0 0 S1200 -4 2000 3" fill="none" stroke="#D9CDB6" stroke-width="7" stroke-linecap="round" /></g>) }
            else { vaggen(ctx, VAGGAR[farg - 1], [cx, cy, z], n) };
        let textur = ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />));
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs><filter id="krita" x="-5%" y="-300%" width="110%" height="700%">
                <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="4" result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.1" result="m" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d" /><feComposite in="d" in2="m" operator="in" /></filter></defs>
            <rect width="1920" height="1080" fill="#FAF8F2" />{textur}
            <g transform={format!("translate(960 540) scale({z}) translate({} {})", -cx, -cy)}>
                {mark}{l}</g>
        </svg>)
    }
}

fn main() -> ExitCode {
    let bilder = Bilder::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&Prov { e: Rigg::elsa(), k: Rigg::pip() }, RenderOptions { media: Some(&bilder), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
