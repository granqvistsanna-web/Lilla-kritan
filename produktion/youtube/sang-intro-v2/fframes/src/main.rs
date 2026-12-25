#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{EncoderOptions, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use sang_intro_v2::{Bilder, HEIGHT, Intro, Kort, WIDTH};
use std::process::ExitCode;

fn main() -> ExitCode {
    let las = |n: &str| std::env::var(n).ok().filter(|v| !v.is_empty());
    // KORT=sv|en|de|pl: prenumerera-kortet (src/kort.rs) i stället för introt
    let svar = match las("KORT") {
        Some(sprak) => Kort::new(&sprak).map(|v| kor(&v)),
        None => Intro::new(las("FARG").as_deref().unwrap_or("turkos"), las("TITEL").as_deref(), las("SPRAK").as_deref().unwrap_or("sv"), las("JINGEL").as_deref()).map(|v| kor(&v)),
    };
    svar.unwrap_or_else(|fel| { eprintln!("{fel}"); ExitCode::FAILURE })
}

fn kor<V: fframes::Video + Send + Sync>(video: &V) -> ExitCode {
    let bilder = Bilder::new().expect("media");
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    cli::new(video, RenderOptions { media: Some(&bilder), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: Some(&[("crf", "18"), ("preset", "medium")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, /* MaxPerformance ger enstaka fel bildrutor, se format/fframes.md */ ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
