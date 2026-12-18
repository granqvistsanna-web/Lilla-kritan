//! Riggprovet, Rust-sidan: bildruta n är fall n i fall.json (facit.mjs), ritat med kritan::kanel. jamfor.py jämför med js/.
//!   cargo run --release -- frame 0,1,2,…  -o rust
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{Color, Duration, AudioMap, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{kanel, rigg::{Ansikte, Pose}};
use std::process::ExitCode;

include_media_dir!(pub struct RiggMedia, "media");

struct Prov { fall: Vec<(Ansikte, Pose)>, s: f64 }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1324;
    const HEIGHT: usize = 1200;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.fall.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some((f, p)) = self.fall.get(frame.index) else { return Svgr::empty() };
        kanel::rita(ctx, f, p, self.s, 0., &kanel::Tillagg { lagg: &|_| Svgr::empty(), byt_ben: [false; 2] })
    }
}

fn main() -> ExitCode {
    let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    let fall = j["fall"].as_array().expect("fall").iter()
        .map(|c| (serde_json::from_value(c["f"].clone()).expect("f"), serde_json::from_value(c["p"].clone()).expect("p"))).collect();
    let video = Prov { fall, s: j["s"].as_f64().unwrap_or(0.5) };
    let media = RiggMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
