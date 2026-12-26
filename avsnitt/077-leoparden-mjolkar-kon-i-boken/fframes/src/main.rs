#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use bok077::video::{Boken, ljudmapp};
use fframes::{EncoderOptions, MediaDirectory, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::bild::{HEIGHT, WIDTH};
use std::process::ExitCode;

fn main() -> ExitCode {
    let video = Boken::new();
    let mapp = MediaDirectory::read_folder(ljudmapp(&video.ljud)).expect("ljudmappen");
    let ljud = mapp.process_media_source().expect("ljudet");
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    cli::new(&video, RenderOptions { media: Some(&ljud), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
