#[cfg(all(
    not(test),
    feature = "dynamic-linking",
    any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static"),
))]
use fframes_dylib as _;
use fframes::{EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use gissaljud_v2::{GissaLjud, HEIGHT, WIDTH};
use std::process::ExitCode;

/// Vilken sak och vilket språk: SAK=ko [SPRAK=en|pl] [SIST=1] cargo run --release -- render -o ...
/// (miljövariabler, så att fframes egna flaggor gäller som vanligt). Se README.md.
fn main() -> ExitCode {
    let sak = std::env::var("SAK").unwrap_or_else(|_| "ko".into());
    let en = std::env::var("SPRAK").as_deref() == Ok("en");
    let pl = std::env::var("SPRAK").as_deref() == Ok("pl");
    let sist = std::env::var("SIST").is_ok_and(|v| !v.is_empty() && v != "0");
    let video = GissaLjud::new(&sak, en, pl, sist);
    if let Ok(ut) = std::env::var("SRT") { video.skriv_srt(&ut); return ExitCode::SUCCESS; }
    // bilderna och ljudet läses vid start ur en mapp med länkar (MediaDirectory läser en platt mapp)
    let mapp = MediaDirectory::read_folder(video.mediamapp()).expect("mediamappen");
    let media = mapp.process_media_source().expect("media");
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    cli::new(
        &video,
        RenderOptions {
            media: Some(&media as &dyn MediaProvider),
            video_encoder_options: EncoderOptions {
                preferred_encoder: Some("libx264"),
                codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]),
                ..Default::default()
            },
            ..Default::default()
        },
    )
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, /* MaxPerformance ger enstaka fel bildrutor, se format/fframes.md */ ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
