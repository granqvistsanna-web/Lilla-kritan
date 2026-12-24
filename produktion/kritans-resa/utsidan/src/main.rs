#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use kresa_utsidan::{Bilder, VagenIn, HEIGHT, SAVANNEN, WIDTH};
use fframes::{EncoderOptions, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use std::process::ExitCode;

fn main() -> ExitCode {
    // PLATS väljer lagren när fler platser finns (som introt); i dag bara savannen
    let video = VagenIn::new(SAVANNEN);
    let bilder = Bilder::new().expect("media");
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    let video = kresa_savann::en::EnTid(&video);
    cli::new(&kresa_savann::nalle_flow::MedNalle(&video), RenderOptions { media: Some(&bilder), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: kresa_savann::nalle_flow::kodning(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: if std::env::var("EN_KONTEXT").is_ok() { SkiaPipelineConcurrencyPolicy::OnePipeline } else { SkiaPipelineConcurrencyPolicy::MaxPerformance }, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
