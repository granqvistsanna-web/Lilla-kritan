#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use kresa_stopp::{Bilder, StoppFilm, GIRAFFEN, LEJONET, ZEBRAN, ELEFANTEN, HEIGHT, WIDTH};
use fframes::{EncoderOptions, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use fframes::Video;
use std::process::ExitCode;

fn main() -> ExitCode {
    // STOPP=form ger formleken, STOPP=2 lejonet, STOPP=3 zebran, STOPP=4 elefanten; varje stopp börjar där stoppet före slutar (src/lib.rs)
    let val = std::env::var("STOPP").unwrap_or_default();
    if val == "form" { let f = kresa_stopp::formlek::Formlek::new(); if std::env::var("TIDER").is_ok() { f.skriv(); } return kor(&f); }
    if val == "is" { return kor(&kresa_stopp::is::IsProv); }   // isens effekter (106), src/is.rs
    // 106: stoppen hänger ihop (src/isen.rs), och vägen in (med GLID=1)
    if let Some(i) = ["salen", "raven", "valen", "isbjornen"].iter().position(|n| *n == val) { return kor(&kresa_stopp::isen::Isen::new(i)); }
    if val == "vagen-in-isen" { return kor(&kresa_stopp::isen::VagenInIsen::new()); }
    if val == "slut-isen" { let f = kresa_stopp::slut_isen::SlutIsen::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }   // 106 återblick och hej då, src/slut_isen.rs
    // 107, src/djungeln.rs
    if let Some(s) = match val.as_str() { "grodan" => Some(kresa_stopp::djungeln::GRODAN), "apan" => Some(kresa_stopp::djungeln::APAN), "sengangaren" => Some(kresa_stopp::djungeln::SENGANGAREN), "papegojan" => Some(kresa_stopp::djungeln::PAPEGOJAN), _ => None } { return kor(&StoppFilm::new(s, None)); }
    let mut giraffen = StoppFilm::new(GIRAFFEN, None);
    let mut lejonet = StoppFilm::new(LEJONET, Some(&giraffen));
    let mut zebran = StoppFilm::new(ZEBRAN, Some(&lejonet));
    giraffen.satt_nasta(&lejonet);
    let elefanten = StoppFilm::new(ELEFANTEN, Some(&zebran));
    lejonet.satt_nasta(&zebran);
    zebran.satt_nasta(&elefanten);
    if val == "mini" { return kor(&kresa_stopp::miniatyr::Miniatyr::new([giraffen, lejonet, zebran, elefanten])); }   // miniatyrens hjältebild
    // STOPP=slut: återblicken, framme och hej då (src/slut.rs)
    if val == "slut" { let f = kresa_stopp::slut::SlutFilm::new([giraffen, lejonet, zebran, elefanten]); if std::env::var("TIDER").is_ok() { f.skriv(); } return kor(&f); }
    let video = match val.as_str() { "2" => lejonet, "3" => zebran, "4" => elefanten, _ => giraffen };
    kor(&video)
}

fn kor<V: Video + Send + Sync>(video: &V) -> ExitCode {
    let bilder = Bilder::new().expect("media");
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    let video = &kresa_savann::en::EnTid(video);   // EN_TID: språkversioner
    cli::new(video, RenderOptions { media: Some(&bilder), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::MaxPerformance, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
