#[cfg(all(
    not(test),
    feature = "dynamic-linking",
    any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static"),
))]
use fframes_dylib as _;
use fframes::{CombinedMediaProvider, EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, cli};
use fframes_skia_renderer::{
    SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig,
    metal::SkiaMetalCtx,
};
use bok072::video::{Media072, Video072, HEIGHT, WIDTH, ljudmapp};
use std::process::ExitCode;

/// Flags of this video next to the standard ones of `fframes::cli` (render, frame, strip,
/// inspect, audio, ...). Run `cargo run --release -- --help`.

fn main() -> ExitCode {
    let bilder = Media072::new().expect("media");
    let video = Video072::new();
    // ljudet (window.LJUD): stereo, läst vid start ur en mapp med länkar till assets/ljud
    let ljudmapp = MediaDirectory::read_folder(ljudmapp(&video.ljud)).expect("ljudmappen");
    let ljud = ljudmapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([&bilder as &dyn MediaProvider, &ljud]);
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");

    cli::new(
        &video,
        RenderOptions {
            media: Some(&media),
            video_encoder_options: EncoderOptions {
                preferred_encoder: Some("libx264"),
                codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]),
                ..Default::default()
            },
            ..Default::default()
        },
    )
    // Frame previews (frame, strip, onion) render with the same Skia backend.
    .backend(
        SkiaFFramesRenderer::new_metal(
            &gpu,
            SkiaPipelineConfig {
                concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, /* MaxPerformance ger enstaka fel bildrutor, se format/fframes.md */
                ..Default::default()
            },
        )
        .expect("skia renderer"),
    )
    // `preview` opens the real-time GPU player.
    .preview(fframes_native_player::cli_preview)
    .run()
}
