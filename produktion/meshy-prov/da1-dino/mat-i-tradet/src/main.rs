#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use mat_i_tradet::{Bilder, Dino, HEIGHT, ROT, WIDTH};
use fframes::{CombinedMediaProvider, EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use std::process::ExitCode;

fn main() -> ExitCode {
    let video = Dino::new();
    let bilder = Bilder::new().expect("media");
    // ljudet: en mapp med länkar till assets/ljud, läst vid start (som 102)
    let mapp = MediaDirectory::read_folder(kritan::ljud::ljudmapp(&video.ljud, ROT, "mat-i-tradet")).expect("ljudmappen");
    let ljud = mapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([&bilder as &dyn MediaProvider, &ljud]);
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    cli::new(&video, RenderOptions { media: Some(&media), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::MaxPerformance, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
