//! Prov 27/12: resornas program med bilderna lästa från stopp/media när det kör, inte inbakade. STOPP som i kresa-stopp (bara Stockholm och giraffen).
//! LAGE=lat (standard): en bild läses första gången den ritas. LAGE=alla: fframes MediaDirectory läser hela mappen vid starten.
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{cli, EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, Video};
use fframes_skia_renderer::{metal::SkiaMetalCtx, SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig};
use kresa_mediaprov::{stockholm_vag as sth, StoppFilm, GIRAFFEN, HEIGHT, LEJONET, WIDTH};
use std::{process::ExitCode, time::Instant};
mod lat;

const MEDIA: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../stopp/media");

fn main() -> ExitCode {
    let val = std::env::var("STOPP").unwrap_or_default();
    if let Some(i) = ["koltrasten", "globen", "bavern", "farjan"].iter().position(|n| *n == val) { return kor(&sth::Stockholm::new(i)); }
    if val == "vagen-in-stockholm" { return kor(&sth::VagenInStockholm::new()); }
    let mut giraffen = StoppFilm::new(GIRAFFEN, None);
    let lejonet = StoppFilm::new(LEJONET, Some(&giraffen));
    giraffen.satt_nasta(&lejonet);
    kor(&giraffen)
}

fn kor<V: Video + Send + Sync>(video: &V) -> ExitCode {
    let t = Instant::now();
    if std::env::var("LAGE").is_ok_and(|l| l == "alla") {
        let mapp = MediaDirectory::read_folder(MEDIA).expect("mappen");
        let bilder = mapp.process_media_source().expect("bilderna");
        eprintln!("MEDIA alla: {} bilder, {} ljud på {:.2} s", bilder.images.len(), bilder.audio.len(), t.elapsed().as_secs_f64());
        return rita(video, &bilder);
    }
    let bilder = lat::Mapp::new(&[MEDIA]);
    eprintln!("MEDIA lat: filnamnen på {:.4} s", t.elapsed().as_secs_f64());
    let ut = rita(video, &bilder);
    let (n, b) = bilder.lasta();
    eprintln!("MEDIA lat: {n} bilder lästa, {} MB avkodat", b / 1_000_000);
    ut
}

fn rita<'a, V: Video + Send + Sync, M: MediaProvider<'a>>(video: &'a V, bilder: &'a M) -> ExitCode {
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    let video = kresa_savann::en::EnTid(video);
    let video = &kresa_savann::nalle_flow::MedNalle(&video);
    cli::new(video, RenderOptions { media: Some(bilder), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: kresa_savann::nalle_flow::kodning(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() }, ..Default::default())
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: if std::env::var("EN_KONTEXT").is_ok() { SkiaPipelineConcurrencyPolicy::OnePipeline } else { SkiaPipelineConcurrencyPolicy::MaxPerformance }, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
