//! cargo run --release -- --bokstav q frame --at 12 -o prov/12.png     (också strip, preview, render, audio …, se --help)
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use abc::Abc;
use fframes::cli::clap;
use fframes::{EncoderOptions, MediaDirectory, RenderOptions, Video, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use std::process::ExitCode;

#[derive(Debug, Clone, Default, clap::Args)]
struct Flaggor {
    /// vilken bokstav: filens namn i src/bokstaver/
    #[arg(long, global = true, default_value = "q")]
    bokstav: String,
    /// delarnas starttider, för jämförelsen med JS: 4=65.7,7=166.9
    #[arg(long, global = true)]
    starter: Option<String>,
}

fn main() -> ExitCode {
    let flaggor = cli::parse::<Flaggor>();
    let starter = flaggor.app.starter.iter().flat_map(|s| s.split(',')).map(|x| { let (n, t) = x.split_once('=').expect("del=sekund"); (n.to_string(), t.parse().expect("sekund")) }).collect();
    let video = Abc::ny(if flaggor.app.bokstav.is_empty() { "q" } else { &flaggor.app.bokstav }, starter);
    let mapp = video.mediamapp();
    let mediamapp = MediaDirectory::read_folder(&mapp).expect("mediamappen");
    let media = mediamapp.process_media_source().expect("media");
    let gpu = SkiaMetalCtx::new(Abc::WIDTH, Abc::HEIGHT).expect("GPU context");
    let kod = cli::new(&video, RenderOptions {
        media: Some(&media),
        video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"), codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() },
        ..Default::default()
    })
    .args(flaggor)
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::MaxPerformance, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run();
    let _ = std::fs::remove_dir_all(mapp);
    kod
}
