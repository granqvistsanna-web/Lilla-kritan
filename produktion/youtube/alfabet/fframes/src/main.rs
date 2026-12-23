//! cargo run --release -- --bokstav q frame 12s -o prov/bilder     (också strip, preview, render, audio …, se --help)
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use abc::Abc;
use fframes::cli::clap;
use fframes::{AudioMixOptions, EncoderOptions, LimiterOptions, MediaDirectory, RenderOptions, Video, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use std::process::ExitCode;

#[derive(Debug, Clone, Default, clap::Args)]
struct Flaggor {
    /// vilken bokstav: filens namn i src/bokstaver/
    #[arg(long, global = true, default_value = "q")]
    bokstav: String,
}

fn main() -> ExitCode {
    let flaggor = cli::parse::<Flaggor>();
    let video = Abc::ny(if flaggor.app.bokstav.is_empty() { "q" } else { &flaggor.app.bokstav });
    let mapp = video.mediamapp();
    let mediamapp = MediaDirectory::read_folder(&mapp).expect("mediamappen");
    let media = mediamapp.process_media_source().expect("media");
    let gpu = SkiaMetalCtx::new(Abc::WIDTH, Abc::HEIGHT).expect("GPU context");
    let kod = cli::new(&video, RenderOptions {
        media: Some(&media),
        video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"), codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() },
        audio_mix: AudioMixOptions { master_gain_db: abc::LYFT, limiter: Some(LimiterOptions { ceiling_db: -2., ..Default::default() }), ..Default::default() },
        ..Default::default()
    })
    .args(flaggor)
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::MaxPerformance, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run();
    let _ = std::fs::remove_dir_all(mapp);
    kod
}
