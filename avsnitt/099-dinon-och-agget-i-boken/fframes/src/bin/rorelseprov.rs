//! Rörelseprov för lila dinons nya rigg (2026-12-18): gången förut och nu, uttrycken, nick och skak och rörelserna i manus v3,
//! på ett rent papper. cargo run --release --bin rorelseprov -- render -o prov/rorelseprov.mp4
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
#[path = "../rorelser.rs"]
mod rorelser;
use bok099::video::Bilder;
use fframes::{AudioMap, Color, Duration, EncoderOptions, FFramesContext, Frame, MediaProvider, RenderOptions, Svgr, Video, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::disa::{self, Plats, Tillagg};
use kritan::rigg::{Ansikte, Pose, Rigg, mjuk};
use rorelser::*;
use bok099::mamma::{self, Lage, Min};
use std::f64::consts::PI;
use std::process::ExitCode;

const W: usize = 1920;
const H: usize = 1080;
/// figurens skala i bild (px per riggpixel) och var fötterna står
const S: f64 = 0.82;
const FOT: (f64, f64) = (960., 960.);

#[derive(Clone, Copy, PartialEq)]
enum Del { Vila, GangForut, Gang, Forvanad, Glad, Undrar, Trott, Nickar, Skakar, Sats, Tan, Strack, Sitter, Kramar, Puttar, Vinkar, Mamma(u8) }

/// [längd, vad, x vid start, x vid slut (gång), text]
const DELAR: &[(f64, Del, f64, f64, &str)] = &[
    (1.6, Del::Vila, 0., 0., "står och andas"),
    (4.0, Del::GangForut, -450., 250., "gången förut"),
    (0.8, Del::Vila, 250., 250., ""),
    (4.4, Del::Gang, 250., -450., "gången nu"),
    (0.8, Del::Vila, -450., -450., ""),
    (3.4, Del::Gang, -450., 0., "gången nu"),
    (1.6, Del::Vila, 0., 0., ""),
    (2.4, Del::Forvanad, 0., 0., "hoppar till, förvånad"),
    (2.2, Del::Glad, 0., 0., "jätteglad"),
    (3.2, Del::Undrar, 0., 0., "undrar, funderar"),
    (3.2, Del::Trott, 0., 0., "trött, gäspar"),
    (2.0, Del::Nickar, 0., 0., "nickar: ja"),
    (2.6, Del::Skakar, 0., 0., "skakar på huvudet: nej"),
    (2.6, Del::Sats, -100., -100., "tar sats och hoppar"),
    (2.5, Del::Tan, 130., 130., "doppar tån och ryser"),
    (3.3, Del::Strack, 130., 130., "sträcker sig och skuttar"),
    (2.6, Del::Gang, 130., -80., "går"),
    (3.4, Del::Sitter, -80., -80., "sätter sig"),
    (4.0, Del::Kramar, -80., -80., "kramar ägget"),
    (4.0, Del::Puttar, -80., -80., "puttar ägget"),
    (0.6, Del::Vila, -290., -290., ""),
    (2.6, Del::Gang, -290., 0., "går"),
    (3.6, Del::Vinkar, 0., 0., "vinkar"),
    (1.2, Del::Vila, 0., 0., ""),
    (2.2, Del::Mamma(0), 0., 0., "mamma: glad"),
    (3.0, Del::Mamma(1), 0., 0., "mamma: förvånad, sedan nyfiken"),
    (2.8, Del::Mamma(2), 0., 0., "mamma: varm, ler ner mot de små"),
    (3.4, Del::Mamma(3), 0., 0., "mamma: puffar, tacksam"),
    (2.4, Del::Mamma(4), 0., 0., "mamma: nickar"),
    (2.6, Del::Mamma(5), 0., 0., "mamma: lägger sig"),
    (4.4, Del::Mamma(6), 0., 0., "mamma: sömnig, blinkar, somnar"),
];
const BLAND: f64 = 0.4;

struct Prov { rigg: Rigg, langd: f64 }

/// läget i del i (tl sekunder in): [ansikte, pose, ägget (x, y i riggpixlar, synlighet, i famnen)]
fn lage(r: &Rigg, i: usize, tl: f64, t: f64) -> (Ansikte, Pose, Option<(f64, f64, f64, bool)>) {
    let (d, del, x0, x1, _) = DELAR[i];
    let (mut f, mut p) = bas(r, t);
    p.x = x0;
    let mut agg = None;
    match del {
        Del::Vila | Del::Mamma(_) => {}
        Del::GangForut | Del::Gang => {
            let rikt = (x1 - x0).signum();
            let k = puls(0., d, tl, 0.45);
            // vägen: mjuk start och stopp; stegklockan följer vägen
            let e = |u: f64| { let u = u.clamp(0., 1.); let a = 0.18; if u < a { u * u / (2. * a * (1. - a)) } else if u > 1. - a { 1. - (1. - u) * (1. - u) / (2. * a * (1. - a)) } else { (u - a / 2.) / (1. - a) } };
            let s = e(tl / d);
            p.x = x0 + (x1 - x0) * s;
            let vag = (x1 - x0).abs() * s;
            f = r.blanda(&f, &r.uttryck("glad"), k);
            if del == Del::GangForut { gang_forut(&mut p, vag / 160. / 1.2, k, rikt); f.titt[0] += 5. * rikt * k; }
            else { gang(&mut f, &mut p, vag / 150., k, rikt); }
        }
        Del::Forvanad => { let (a, b) = hoppa_till(r, &f, &p, tl - 0.5); f = a; p = b; f = uttryck(r, &f, "forvanad", mjuk((tl - 0.5) / 0.08) * (1. - mjuk((tl - 1.7) / 0.4))); f.titt[1] += 6. * mjuk((tl - 0.9) / 0.4); f.armar = [8., 8.]; }
        Del::Glad => { f = uttryck(r, &f, "jatteglad", puls(0.2, d - 0.2, tl, 0.15)); p.strack += 0.015 * puls(0.2, d - 0.2, tl, 0.3); }
        Del::Undrar => { let (a, b) = undrar(r, &f, &p, tl); f = a; p = b; }
        Del::Trott => { let (a, b) = trott(r, &f, &p, tl); f = a; p = b; }
        Del::Nickar => { f = uttryck(r, &f, "glad", 1.); f.titt = [0., 4.]; let (a, b) = nicka_ja(r, &f, &p, tl - 0.3); f = a; p = b; }
        Del::Skakar => { f = uttryck(r, &f, "nyfiken", 0.4); f.titt = [0., 2.]; let (a, b) = skaka_nej(r, &f, &p, tl - 0.3); f = a; p = b; }
        Del::Sats => { let (a, b) = sats_hopp(r, &f, &p, tl - 0.1, 230.); f = a; p = b; }
        Del::Tan => { let (a, b) = doppa_ta(r, &f, &p, tl - 0.1); f = a; p = b; }
        Del::Strack => { let (a, b) = stracka_skutta(r, &f, &p, tl - 0.1); f = a; p = b; }
        Del::Sitter => { f = uttryck(r, &f, "glad", 1.); let (a, b) = satta_sig(r, &f, &p, tl - 0.1, d - 0.1); f = a; p = b; }
        Del::Kramar => {
            let (a, b) = krama(r, &f, &p, tl, d); f = a; p = b;
            agg = Some((512., 650., puls(0., d, tl, 0.3), true));
        }
        Del::Puttar => {
            let (a, b, flytt) = putta(r, &f, &p, tl, 70., -1.); f = a; p = b;
            agg = Some((512. + x0 - 330. + flytt, 921. - 150., puls(-1., d, tl, 0.3), false));
        }
        Del::Vinkar => { f = uttryck(r, &f, "jatteglad", puls(0.3, d - 0.1, tl, 0.15)); f.titt = [0., 0.]; let (a, b) = vinka(&f, &p, tl - 0.3, d - 0.4); f = a; p = b; }
    }
    (f, p, agg)
}

/// mammas läge i del n (tl s in): läget och kameran [x, y i kortets px, zoom]. Kortets px: ((x + 1,35)·800, (1,5 − y)·800).
fn mamma_lage(n: u8, tl: f64, t: f64, d: f64) -> (Lage, [f64; 3]) {
    const STA: [f64; 3] = [-0.12, 1.12, 0.]; const VAKT: [f64; 3] = [-0.3, 0.74, 8.]; const PUFF: [f64; 3] = [-0.74, 0.34, 22.]; const LIGG: [f64; 3] = [-0.16, 0.30, 18.];
    let mx = |a: [f64; 3], b: [f64; 3], k: f64| [0, 1, 2].map(|i| a[i] + (b[i] - a[i]) * k.clamp(0., 1.));
    let mut ans = Min::ny("glad");
    let (mut j, mut ligg) = (STA, 0.);
    match n {
        0 => {}
        1 => { ans = ans.mot(&Min::ny("forvanad"), puls(0.2, 1.4, tl, 0.12)); ans = ans.mot(&Min::ny("nyfiken"), mjuk((tl - 1.4) / 0.3));
               j = mx(STA, [-0.18, 1.06, 6.], mjuk((tl - 1.4) / 0.6)); }
        2 => { j = mx(STA, VAKT, mjuk(tl / 1.0)); ans = ans.mot(&Min::ny("varm"), mjuk((tl - 0.6) / 0.3)); }
        3 => { j = mx(mx(VAKT, PUFF, mjuk((tl - 0.3) / 0.6)), VAKT, mjuk((tl - 1.4) / 1.0)); j[0] -= 0.03 * puls(0.85, 1.2, tl, 0.12);
               ans = ans.mot(&Min::ny("tacksam"), mjuk((tl - 1.1) / 0.3)); }
        4 => { j = VAKT; ans = ans.mot(&Min::ny("varm"), 1.); ans.glad = false; ans.le += 0.3;
               let nt = tl - 0.3; if (0. ..1.6).contains(&nt) { let k = (1. - (2. * PI * 2. * nt / 1.6).cos()) / 2.; j[1] -= 0.045 * k; j[2] += 6. * k; } }
        5 => { ligg = mjuk((tl - 0.1) / 1.4); j = mx(VAKT, LIGG, mjuk((tl - 0.1) / 1.4)); ans = ans.mot(&Min::ny("varm"), 1.); }
        _ => { ligg = 1.; j = LIGG; ans = Min::ny("varm").mot(&Min::ny("somnig"), mjuk((tl - 0.2) / 0.5));
               ans.mun = ans.mun.max(0.9 * puls(0.5, 1.4, tl, 0.25));
               if tl > 3.0 { ans = ans.mot(&Min::ny("sover"), 1.); } }
    }
    let _ = d;
    j[0] += 0.01 * (t * 0.8).sin() * (1. - ligg); j[1] += 0.008 * (t * 1.1).sin();
    let blink = (t + 1.3) % 4.2 < 0.13 && !ans.glad;
    let blund = blink || ans.blund || (n == 6 && tl > 1.8 && tl < 2.5);
    ans.blund = blund;
    let (hx, hy) = ((j[0] - 0.1 + 1.35) * 800., (1.5 - j[1] + 0.05) * 800.);
    let kam = if n >= 5 { let k = if n == 5 { mjuk(tl / 1.2) } else { 1. }; [hx + 250. * k, hy - 120. * k, 1.25 - 0.35 * k] } else { [hx, hy, 1.25] };
    (Lage { lyft: 0., fx: 0., j: [j[0], j[1]], rot: j[2], ligg, blund, ans }, kam)
}

impl Prov {
    fn mamma_bild<'a>(&'a self, i: usize, tl: f64, t: f64) -> Svgr<'a> {
        let (dd, del) = (DELAR[i].0, DELAR[i].1);
        let Del::Mamma(n) = del else { return Svgr::empty() };
        let (mut l, mut kam) = mamma_lage(n, tl, t, dd);
        if tl < BLAND { if let Del::Mamma(m) = DELAR[i - 1].1 {
            let (a, ka) = mamma_lage(m, DELAR[i - 1].0, t, DELAR[i - 1].0); let k = mjuk(tl / BLAND); let lr = |x: f64, y: f64| x + (y - x) * k;
            l = Lage { j: [lr(a.j[0], l.j[0]), lr(a.j[1], l.j[1])], rot: lr(a.rot, l.rot), ligg: lr(a.ligg, l.ligg), ans: a.ans.mot(&l.ans, k), ..l };
            kam = [lr(ka[0], kam[0]), lr(ka[1], kam[1]), lr(ka[2], kam[2])]; } }
        let z = kam[2];
        let tr = format!("translate({:.1} {:.1}) scale({z:.3})", 960. - kam[0] * z, 600. - kam[1] * z);
        let mark = 600. + (1200. - kam[1]) * z;
        let fig = mamma::rita(&l);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox={format!("0 0 {W} {H}")}>
            <rect width={W} height={H} fill="#F4ECDC" />
            <rect y={format!("{mark:.1}")} width={W} height="2000" fill="#E8DCC2" />
            <g transform={tr}>{fig}</g>
        </svg>)
    }
    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let r = &self.rigg;
        let (mut i, mut s0) = (0, 0.);
        while i + 1 < DELAR.len() && t >= s0 + DELAR[i].0 { s0 += DELAR[i].0; i += 1; }
        let tl = t - s0;
        if matches!(DELAR[i].1, Del::Mamma(_)) { return self.mamma_bild(i, tl, t); }
        let (mut f, mut p, agg) = lage(r, i, tl, t);
        // de första 0,4 s glider läget från förra delens slut
        if i > 0 && tl < BLAND {
            let (fa, pa, _) = lage(r, i - 1, DELAR[i - 1].0, t);
            let k = mjuk(tl / BLAND);
            let glad = f.glad;
            f = r.blanda(&fa, &f, k);
            if glad != fa.glad { f.glad = if k < 0.5 { fa.glad } else { glad }; }
            p = r.blanda_rak(&pa, &p, k);
        }
        if p.armar[0].max(p.armar[1]) > 25. { p.vink = p.vink.max(1.); }   // som lila.rs: den lyfta armen sitter kvar i kroppen
        let f = r.rena_ogon(&f, t);
        let agg_bild = |w: f64, h: f64, x: f64, y: f64, op: f64| -> Svgr<'a> {
            match ctx.get_image("agg-hel.png") {
                Some(im) => fframes::svgr!(<image href={im.href()} x={format!("{:.1}", x - w / 2.)} y={format!("{:.1}", y - h / 2.)} width={format!("{w:.1}")} height={format!("{h:.1}")} preserveAspectRatio="none" opacity={op} />),
                None => Svgr::empty(),
            }
        };
        let (ah, aw) = (300., 300. * 620. / 834.);
        let i_famnen = agg.filter(|a| a.3);
        let lagg = move |pl: Plats| -> Svgr<'a> {
            match (pl, i_famnen) { (Plats::EfterKropp, Some((x, y, op, _))) => agg_bild(aw, ah, x, y, op), _ => Svgr::empty() }
        };
        let fig = disa::rita(ctx, &f, &p, S, t, &Tillagg { lagg: &lagg, byt_ben: [false, false] });
        // figuren: riggens fot (512, FOTTER) på FOT; disa-svg:n börjar i VB
        let (gx, gy) = (FOT.0 - (512. - disa::VB.0) * S, FOT.1 - (disa::FOTTER - disa::VB.1) * S);
        let fig_tr = format!("translate({gx:.2} {gy:.2}) scale({S})");
        // skuggan krymper när hon lyfter
        let h = (-p.lyft).max(0.) / 200.;
        let (skx, skrx) = (FOT.0 + p.x * S, 210. * S * (1. - 0.4 * h.min(1.)));
        let agget_mark = agg.filter(|a| !a.3).map(|(x, y, op, _)| {
            let (sx, sy) = (gx + (x - disa::VB.0) * S, gy + (y - disa::VB.1) * S);
            let skugga = fframes::svgr!(<ellipse cx={format!("{sx:.1}")} cy={FOT.1 + 4.} rx={aw * S * 0.45} ry="12" fill="#5a4a30" opacity={0.18 * op} />);
            let im = agg_bild(aw * S, ah * S, sx, sy, op);
            fframes::svgr!(<g>{skugga}{im}</g>)
        });
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox={format!("0 0 {W} {H}")}>
            <rect width={W} height={H} fill="#F4ECDC" />
            <rect y={FOT.1} width={W} height={H as f64 - FOT.1} fill="#E8DCC2" />
            <ellipse cx={format!("{skx:.1}")} cy={FOT.1 + 6.} rx={format!("{skrx:.1}")} ry="18" fill="#5a4a30" opacity="0.18" />
            {agget_mark.unwrap_or(Svgr::empty())}
            <g transform={fig_tr}>{fig}</g>
</svg>)
    }
}

impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }
impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = W;
    const HEIGHT: usize = H;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.langd as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.bild(frame.seconds() as f64, ctx) }
}

fn main() -> ExitCode {
    let bilder = Bilder::new().expect("media");
    let video = Prov { rigg: Rigg::disa(), langd: DELAR.iter().map(|d| d.0).sum() };
    let gpu = SkiaMetalCtx::new(W, H).expect("GPU context");
    cli::new(&video, RenderOptions { media: Some(&bilder as &dyn MediaProvider), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::MaxPerformance, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
