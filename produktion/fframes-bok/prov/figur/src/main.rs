//! Figurprovet, Rust-sidan: bildruta n är fall n i fall/<mapp>.json (facit.mjs), ritat med figurens modul i kritan::v2.
//!   FIGUR=<mapp> cargo run --release --features kritan/<feature> -- frame 0,1,2,… -o rust/<mapp>     (prov.sh gör allt)
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, MediaDirectory, RenderOptions, Svgr, Video, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{rigg::{Ansikte, Pose}, v2};
use std::process::ExitCode;

struct Prov { mapp: String, fall: Vec<(Ansikte, Pose)>, s: f64 }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1864;
    const HEIGHT: usize = 1860;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.fall.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some((f, p)) = self.fall.get(frame.index) else { return Svgr::empty() };
        v2::rita(&self.mapp, ctx, f, p, self.s, 0., v2::VB).unwrap_or_else(Svgr::empty)
    }
}

fn main() -> ExitCode {
    let mapp = std::env::var("FIGUR").expect("FIGUR=<mapp>");
    if v2::rigg(&mapp).is_none() { eprintln!("{mapp}: figurens feature är inte påslagen (--features kritan/<feature>) eller mappen är okänd"); return ExitCode::FAILURE; }
    let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("fall/{mapp}.json")).expect("fall/<mapp>.json: kör facit.mjs")).expect("json");
    let fall = j["fall"].as_array().expect("fall").iter()
        .map(|c| (serde_json::from_value(c["f"].clone()).expect("f"), serde_json::from_value(c["p"].clone()).expect("p"))).collect();
    let video = Prov { mapp: mapp.clone(), fall, s: j["s"].as_f64().unwrap_or(0.5) };
    let mapp_media = MediaDirectory::read_folder(format!("media/{mapp}")).expect("media/<mapp>: kör facit.mjs");
    let media = mapp_media.process_media_source().expect("bilderna");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
