#[cfg(all(
    not(test),
    feature = "dynamic-linking",
    any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static"),
))]
use fframes_dylib as _;
use fframes::{EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use lander_karta::{HEIGHT, Klipp, WIDTH};
use std::process::ExitCode;

/// Vilket klipp och vilket land: KLIPP=karta|flagga LAND=indien FORE=australien cargo run --release -- render -o ...
fn main() -> ExitCode {
    let land = std::env::var("LAND").unwrap_or_else(|_| "indien".into());
    let karta = std::env::var("KLIPP").as_deref() != Ok("flagga");
    // FORE=australien,indien: länderna före i mixen, vars flaggor sitter kvar på kartan
    let fore: Vec<String> = std::env::var("FORE").unwrap_or_default().split(',').filter(|x| !x.is_empty()).map(String::from).collect();
    let video = Klipp::new(&land, karta, &fore);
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
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, /* se format/fframes.md */ ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
