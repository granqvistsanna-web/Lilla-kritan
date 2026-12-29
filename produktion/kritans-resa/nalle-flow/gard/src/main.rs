//! 108 Bussen till bondgården (avsnitt/108-bussen-till-bondgarden): alla delar efter introt. DEL=kon|grisen|honan|fika|lamm-a|lamm-b|vagen-in|lamm-ute|slut
//! TIDER=mapp skriver delens tider, ljud och kamera dit (gard-<del>.json, kamera-gard-<del>.txt). UTAN_NALLE=1 som i ../../stopp.
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
#[path = "../../fika/src/farg.rs"]
mod farg;
#[path = "../../../stopp/src/gulkrita.rs"]
mod gulkrita;
mod docka; mod fonster; mod rost; mod ute;
use fframes::{cli, EncoderOptions, RenderOptions, Video};
use fframes_skia_renderer::{metal::SkiaMetalCtx, SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig};
use kresa_utsidan::{HEIGHT, WIDTH};
use std::{f64::consts::PI, process::ExitCode};

fframes::include_media_dir!(pub struct Bilder, "media");

pub fn mjuk(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
pub fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (PI * x).sin() } else { 0. } }
pub fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
fn rad(nr: &str) -> (&'static str, f64) { *rost::ROST.iter().find(|r| r.0.starts_with(nr)).expect("replik") }
/// replikens längd
pub fn l(nr: &str) -> f64 { rad(nr).1 }
/// tiderna, Malin och effekterna till nallen och ljudet
#[allow(clippy::too_many_arguments)]
pub fn skriv_json(mapp: &str, namn: &str, slut: f64, broms: [f64; 2], tut: f64, m: &[(f64, &str)], e: &[(f64, &str, f64)], tid: &[(String, f64)]) {
    let j = serde_json::json!({ "slut": slut, "broms": broms, "tut": tut, "malin": m.iter().map(|x| (x.0, rad(x.1).0)).collect::<Vec<_>>(), "eff": e, "tid": tid.iter().cloned().collect::<std::collections::BTreeMap<_, _>>() });
    std::fs::write(format!("{mapp}/gard-{namn}.json"), serde_json::to_string_pretty(&j).unwrap()).expect("json");
}
fn kor<V: Video + Send + Sync>(v: &V) -> ExitCode {
    let bilder = Bilder::new().expect("media");
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    let v = &kresa_savann::en::EnTid(v);   // EN_TID: språkversioner
    let v = &kresa_savann::nalle_flow::MedNalle(v);   // NALLE_TABELL: nallen ur Flow i samma rendering
    cli::new(v, RenderOptions { media: Some(&bilder), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: kresa_savann::nalle_flow::kodning(&[("crf", "16"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, /* MaxPerformance ger enstaka fel bildrutor, se format/fframes.md */ ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
fn main() -> ExitCode {
    let del = std::env::var("DEL").unwrap_or("kon".into());
    let m = std::env::var("TIDER").ok();
    match del.as_str() {
        "vagen-in" => { let mut v = kresa_utsidan::VagenIn::new(ute::UTE); v.prov.land = fonster::GARDEN; return kor(&ute::VagenInStum(v)); }     // med GLID=1
        "lamm-ute" => { let v = ute::LammUte::new(); if let Some(m) = &m { v.skriv(m); } return kor(&v); }
        "slut" => { let v = ute::Slut::new(); if let Some(m) = &m { v.skriv(m); } return kor(&v); }
        _ => {}
    }
    let d = *fonster::DELAR.iter().find(|d| d.namn() == del).expect("DEL");
    let f = fonster::FonsterFilm::new(d); if let Some(m) = &m { f.skriv(m); }
    kor(&f)
}
