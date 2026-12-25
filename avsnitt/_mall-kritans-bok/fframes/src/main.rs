#[cfg(all(
    not(test),
    feature = "dynamic-linking",
    any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static"),
))]
use fframes_dylib as _;
use fframes::{CombinedMediaProvider, EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, cli};
use fframes::cli::clap;
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use mall::video::{Bilder, Boken, HEIGHT, WIDTH};
use std::process::ExitCode;

/// Avsnittets egna flaggor bredvid fframes vanliga (render, frame, strip, preview, audio …). `cargo run --release -- --help`.
#[derive(Debug, Clone, Default, clap::Args)]
struct Flaggor {
    /// språket: en, de eller pl (utan flaggan svenska). Läser data/rader-<sprak>.json och rösterna i <ROSTMAPP>-<sprak>/
    #[arg(long, global = true)]
    sprak: Option<String>,
}

fn main() -> ExitCode {
    let flaggor = cli::parse::<Flaggor>();
    let bilder = Bilder::new().expect("media");
    let video = Boken::new(flaggor.app.sprak.as_deref());
    let ljudmapp = MediaDirectory::read_folder(video.ljudmapp()).expect("ljudmappen");
    let ljud = ljudmapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([&bilder as &dyn MediaProvider, &ljud]);
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");

    cli::new(&video, RenderOptions {
        media: Some(&media),
        video_encoder_options: EncoderOptions {
            preferred_encoder: Some("libx264"),
            codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]),
            ..Default::default()
        },
        ..Default::default()
    })
    .args(flaggor)
    // en GPU-rörledning: MaxPerformance (flera) gav enstaka bildrutor med fel eller saknad del (113, 2026-12-25)
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
