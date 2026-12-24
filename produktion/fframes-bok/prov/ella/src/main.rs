//! Ellaprovet, Rust-sidan: bildruta n är fall n i fall.json (facit.mjs), ritat med kritan::ella.
//!   cargo run --release -- frame 0,1,2,…  -o rust
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{Color, Duration, AudioMap, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::ella::{self, Ansikte, Pose, Sak};
use std::process::ExitCode;

include_media_dir!(pub struct EllaMedia, "media");

struct Prov { fall: Vec<(Ansikte, Pose, Sak, String)>, vb: String }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1128;
    const HEIGHT: usize = 1020;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.fall.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some((f, p, sak, tr)) = self.fall.get(frame.index) else { return Svgr::empty() };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={self.vb.as_str()} width="1128" height="1020"><g transform={tr.as_str()}>{ella::rita(ctx, f, p, *sak)}</g></svg>)
    }
}

fn main() -> ExitCode {
    let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    let vb: Vec<String> = j["vb"].as_array().expect("vb").iter().map(|v| v.to_string()).collect();
    let fall = j["fall"].as_array().expect("fall").iter().map(|c| {
        let sak = match c["fig"].as_str() { Some("apple") => Sak::Apple, Some("spade") => Sak::Spade, _ => Sak::Ingen };
        (serde_json::from_value(c["f"].clone()).expect("f"), serde_json::from_value(c["p"].clone()).expect("p"), sak, format!("translate(0 {})", c["dy"]))
    }).collect();
    let video = Prov { fall, vb: vb.join(" ") };
    let media = EllaMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
