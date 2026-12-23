#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::cli::clap;
use fframes::{CombinedMediaProvider, EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use bok091::video::{Bilder, Boken, HEIGHT, WIDTH, ljudmapp};
use std::process::ExitCode;

/// Avsnittets egna flaggor bredvid fframes vanliga (som 103)
#[derive(Debug, Clone, Default, clap::Args)]
struct Flaggor {
    /// språket: en (utan flaggan svenska). Läser data/*-<sprak>.json, data/titel-<sprak>/ och rösterna i <ROSTMAPP>-<sprak>/
    #[arg(long, global = true)]
    sprak: Option<String>,
}

fn main() -> ExitCode {
    let flaggor = cli::parse::<Flaggor>();
    let bilder = Bilder::new().expect("media");
    let video = Boken::new(flaggor.app.sprak.as_deref());
    // ljudet: stereo, läst vid start ur en mapp med länkar till assets/ljud
    let mapp = MediaDirectory::read_folder(ljudmapp(&video.ljud)).expect("ljudmappen");
    let ljud = mapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([&bilder as &dyn MediaProvider, &ljud]);
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    cli::new(&video, RenderOptions { media: Some(&media), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .args(flaggor)
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::MaxPerformance, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
