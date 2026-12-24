//! Kaninprovet, Rust-sidan: bildruta n är fall n i fall.json (facit.mjs), ritat med ../../src/kanin.rs. jamfor.py jämför med js/.
//!   cargo run --release -- frame 0,1,2,…  -o rust
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use std::process::ExitCode;

#[path = "../../src/kanin.rs"]
mod kanin;

include_media_dir!(pub struct KaninMedia, "media");

#[derive(serde::Deserialize)]
struct Fall { f: kanin::Ansikte, p: kanin::Pose, spade: Option<String> }
struct Prov(Vec<Fall>);
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1050;
    const HEIGHT: usize = 975;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.0.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some(c) = self.0.get(frame.index) else { return Svgr::empty() };
        // samma ruta som facit.mjs (VB), 0,75 px per riggpixel
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="-150 -250 1400 1300" width="1050" height="975">{kanin::rita(ctx, &c.f, &c.p, c.spade.as_deref())}</svg>)
    }
}

fn main() -> ExitCode {
    let video = Prov(serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json"));
    let media = KaninMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
