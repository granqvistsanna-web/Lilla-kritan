#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use kresa_stopp::{Bilder, StoppFilm, GIRAFFEN, LEJONET, ZEBRAN, ELEFANTEN, HEIGHT, WIDTH};
use fframes::{EncoderOptions, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use std::process::ExitCode;

fn main() -> ExitCode {
    // STOPP=2 ger lejonet, STOPP=3 zebran, STOPP=4 elefanten; varje stopp börjar där stoppet före slutar (src/lib.rs)
    let mut giraffen = StoppFilm::new(GIRAFFEN, None);
    let mut lejonet = StoppFilm::new(LEJONET, Some(&giraffen));
    let mut zebran = StoppFilm::new(ZEBRAN, Some(&lejonet));
    giraffen.satt_nasta(&lejonet);
    let elefanten = StoppFilm::new(ELEFANTEN, Some(&zebran));
    lejonet.satt_nasta(&zebran);
    zebran.satt_nasta(&elefanten);
    let video = match std::env::var("STOPP").as_deref() { Ok("2") => lejonet, Ok("3") => zebran, Ok("4") => elefanten, _ => giraffen };
    let bilder = Bilder::new().expect("media");
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    cli::new(&video, RenderOptions { media: Some(&bilder), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::MaxPerformance, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
