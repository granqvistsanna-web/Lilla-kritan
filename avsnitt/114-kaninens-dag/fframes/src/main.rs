#[cfg(all(
    not(test),
    feature = "dynamic-linking",
    any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static"),
))]
use fframes_dylib as _;
use fframes::{CombinedMediaProvider, EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, cli::SkiaRenderers, metal::SkiaMetalCtx};
use klocka114::video::{Bilder, Filmen, HEIGHT, WIDTH};
use std::process::ExitCode;

fn main() -> ExitCode {
    let bilder = Bilder::new().expect("media");
    let video = Filmen::new();
    let ljudmapp = MediaDirectory::read_folder(video.ljudmapp()).expect("ljudmappen");
    let ljud = ljudmapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([&bilder as &dyn MediaProvider, &ljud]);
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");

    // OnePipeline: med flera GPU-kontexter (MaxPerformance) blir enstaka rutor fel i en hel rendering (113, 2026-12-25)
    cli::new(&video, RenderOptions {
        media: Some(&media),
        video_encoder_options: EncoderOptions {
            preferred_encoder: Some("libx264"),
            codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]),
            ..Default::default()
        },
        ..Default::default()
    })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia renderer"))
    // --renderer skia-cpu: när datorn är överlastad tappar GPU:n bilder (magen, kroppen) utan fel i loggen (114, 2026-12-30). Långsam: bara för enstaka rutor, se forhand.sh
    .renderers(SkiaRenderers::default())
    .preview(fframes_native_player::cli_preview)
    .run()
}
