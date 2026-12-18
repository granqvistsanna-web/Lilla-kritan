//! Elsaprovet, Rust-sidan: bildruta n är fall n i fall.json (facit.mjs), ritat med kritan::elsa. jamfor.py jämför med js/.
//!   cargo run --release -- frame 0,1,2,…  -o rust
//! KONTROLL=1 cargo run --release  jämför i stället talen: tassens matris och punkt (arm_fram_*) och renaOgon (seed 41) mot JS.
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{Color, Duration, AudioMap, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{elsa::{self, Plats}, rigg::{Ansikte, Pose, Rigg}};
use std::process::ExitCode;

include_media_dir!(pub struct ElsaMedia, "media");

struct Fall { f: Ansikte, p: Pose, glass: bool }
struct Prov { fall: Vec<Fall>, s: f64 }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1324;
    const HEIGHT: usize = 1500;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.fall.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some(c) = self.fall.get(frame.index) else { return Svgr::empty() };
        // 097:s glass i tassen: före högra armens framkopia, i armens koordinater (här en cirkel och en rektangel som i elsa.html)
        let lagg = |pl: Plats| -> Svgr<'a> {
            match pl {
                Plats::FramFore(1) if c.glass => fframes::svgr!(<g><circle cx="831" cy="646" r="60" fill="#d33" /><rect x="800" y="640" width="60" height="120" fill="#e90" /></g>),
                _ => Svgr::empty(),
            }
        };
        elsa::rita(ctx, &c.f, &c.p, self.s, 0., &elsa::Tillagg { lagg: &lagg, byt_ben: [false; 2] })
    }
}

fn tal(v: &serde_json::Value) -> Vec<f64> { v.as_array().expect("lista").iter().map(|x| x.as_f64().expect("tal")).collect() }

fn kontroll(j: &serde_json::Value, fall: &[Fall]) {
    let mut varst: f64 = 0.;
    for (c, jc) in fall.iter().zip(j["fall"].as_array().expect("fall")) {
        let m = elsa::arm_fram_matris(&c.f, &c.p, 1);
        let fm = tal(&jc["matris"]);
        let (h, fh) = (elsa::arm_fram_punkt(&c.f, &c.p, 1, (831., 646.)), tal(&jc["hand"]));
        let fel = m.iter().zip(&fm).map(|(a, b)| (a - b).abs()).fold(0., f64::max).max((h.0 - fh[0]).abs()).max((h.1 - fh[1]).abs());
        println!("{:14} matris/hand största fel {:.2e}", jc["n"].as_str().unwrap_or("?"), fel);
        varst = varst.max(fel);
    }
    let r = Rigg::elsa();
    let mut bv: f64 = 0.;
    for b in j["blink"]["rena"].as_array().expect("blink") {
        let (t, f): (f64, Ansikte) = (b["t"].as_f64().unwrap(), serde_json::from_value(b["f"].clone()).unwrap());
        let (rs, js): (Ansikte, Ansikte) = (r.rena_ogon(&f, t), serde_json::from_value(b["ut"].clone()).unwrap());
        let fel = (rs.sov - js.sov).abs().max(rs.lock.iter().zip(js.lock).map(|(a, b)| (a - b).abs()).fold(0., f64::max))
            .max(rs.ogon_s.iter().zip(js.ogon_s).map(|(a, b)| (a - b).abs()).fold(0., f64::max));
        println!("renaOgon t={t:5.1} sov {} lock {:?} fel {fel:.2e}", rs.sov, rs.lock);
        bv = bv.max(fel);
    }
    println!("största fel: matris/hand {varst:.2e}, renaOgon {bv:.2e}");
}

fn main() -> ExitCode {
    let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    let fall: Vec<Fall> = j["fall"].as_array().expect("fall").iter()
        .map(|c| Fall { f: serde_json::from_value(c["f"].clone()).expect("f"), p: serde_json::from_value(c["p"].clone()).expect("p"), glass: c["glass"].as_bool().unwrap_or(false) }).collect();
    if std::env::var_os("KONTROLL").is_some() { kontroll(&j, &fall); return ExitCode::SUCCESS; }
    let video = Prov { fall, s: j["s"].as_f64().unwrap_or(0.5) };
    let media = ElsaMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
