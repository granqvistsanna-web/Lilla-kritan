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
    if val == "slut-djungeln" { let f = kresa_stopp::slut_djungeln::SlutDjungeln::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }   // 107, src/slut_djungeln.rs
    // 107, src/djungel.rs: stoppen hänger ihop, och vägen in (med GLID=1)
    if let Some(i) = ["grodan", "apan", "sengangaren", "papegojan"].iter().position(|n| *n == val) { return kor(&kresa_stopp::djungel::Djungel::new(i)); }
    // 110, src/flod.rs
    if let Some(i) = ["strutsen", "noshorningen", "krokodilen", "flodhasten"].iter().position(|n| *n == val) { return kor(&kresa_stopp::flod::Flod::new(i)); }
    if val == "slut-floden" { let f = kresa_stopp::slut_floden::SlutFloden::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    if val == "vagen-in-floden" { return kor(&kresa_stopp::flod::VagenInFloden::new()); }
    // 120, src/hav.rs
    if let Some(i) = ["krabban", "skoldpaddan", "blackfisken", "delfinen"].iter().position(|n| *n == val) { return kor(&kresa_stopp::hav::Hav::new(i)); }
    if val == "vagen-in-havet" { return kor(&kresa_stopp::hav::VagenInHavet::new()); }
    if val == "slut-havet" { let f = kresa_stopp::slut_havet::SlutHavet::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 122, src/hage.rs
    if let Some(i) = ["hasten", "ankan", "hunden", "geten"].iter().position(|n| *n == val) { return kor(&kresa_stopp::hage::Hage::new(i)); }
    if val == "vagen-in-hagen" { return kor(&kresa_stopp::hage::VagenInHagen::new()); }
    if val == "slut-hagen" { let f = kresa_stopp::slut_hagen::SlutHagen::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 127, src/stockholm_vag.rs
    if let Some(i) = ["koltrasten", "globen", "bavern", "farjan"].iter().position(|n| *n == val) { return kor(&kresa_stopp::stockholm_vag::Stockholm::new(i)); }
    if val == "vagen-in-stockholm" { return kor(&kresa_stopp::stockholm_vag::VagenInStockholm::new()); }
    if val == "slut-stockholm" { let f = kresa_stopp::slut_stockholm::SlutStockholm::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 124, src/paris_vag.rs
    if let Some(i) = ["duvan", "katten", "karusellen", "tornet"].iter().position(|n| *n == val) { return kor(&kresa_stopp::paris_vag::Paris::new(i)); }
    if val == "vagen-in-paris" { return kor(&kresa_stopp::paris_vag::VagenInParis::new()); }
    if val == "slut-paris" { let f = kresa_stopp::slut_paris::SlutParis::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 130, src/washington_vag.rs
    if let Some(i) = ["tvattbjornen", "vitahuset", "gasen", "washingtontornet"].iter().position(|n| *n == val) { return kor(&kresa_stopp::washington_vag::Washington::new(i)); }
    if val == "vagen-in-washington" { return kor(&kresa_stopp::washington_vag::VagenInWashington::new()); }
    if val == "slut-washington" { let f = kresa_stopp::slut_washington::SlutWashington::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 131, src/brasilia_vag.rs
    if let Some(i) = ["tukanen", "katedralen", "trebagsbron", "kapybaran"].iter().position(|n| *n == val) { return kor(&kresa_stopp::brasilia_vag::Brasilia::new(i)); }
    if val == "vagen-in-brasilia" { return kor(&kresa_stopp::brasilia_vag::VagenInBrasilia::new()); }
    if val == "slut-brasilia" { let f = kresa_stopp::slut_brasilia::SlutBrasilia::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 132, src/kapstaden_vag.rs
    if let Some(i) = ["parlhonan", "fyren", "klippgravlingen", "taffelberget"].iter().position(|n| *n == val) { return kor(&kresa_stopp::kapstaden_vag::Kapstaden::new(i)); }
    if val == "vagen-in-kapstaden" { return kor(&kresa_stopp::kapstaden_vag::VagenInKapstaden::new()); }
    if val == "slut-kapstaden" { let f = kresa_stopp::slut_kapstaden::SlutKapstaden::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 135, src/rom_vag.rs
    if let Some(i) = ["svalan", "fontanen", "hagern", "colosseum"].iter().position(|n| *n == val) { return kor(&kresa_stopp::rom_vag::Rom::new(i)); }
    if val == "vagen-in-rom" { return kor(&kresa_stopp::rom_vag::VagenInRom::new()); }
    if val == "slut-rom" { let f = kresa_stopp::slut_rom::SlutRom::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 136, src/oslo_vag.rs
    if let Some(i) = ["domherren", "skeppet", "radjuret", "hoppbacken"].iter().position(|n| *n == val) { return kor(&kresa_stopp::oslo_vag::Oslo::new(i)); }
    if val == "vagen-in-oslo" { return kor(&kresa_stopp::oslo_vag::VagenInOslo::new()); }
    if val == "slut-oslo" { let f = kresa_stopp::slut_oslo::SlutOslo::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 134, src/london_vag.rs
    if let Some(i) = ["korpen", "roda-bussen", "pelikanen", "klocktornet"].iter().position(|n| *n == val) { return kor(&kresa_stopp::london_vag::London::new(i)); }
    if val == "vagen-in-london" { return kor(&kresa_stopp::london_vag::VagenInLondon::new()); }
    // 141, src/polen_vag.rs
    if let Some(i) = ["storken", "malade-huset", "visenten", "draken"].iter().position(|n| *n == val) { return kor(&kresa_stopp::polen_vag::Polen::new(i)); }
    if val == "vagen-in-polen" { return kor(&kresa_stopp::polen_vag::VagenInPolen::new()); }
    if val == "slut-polen" { let f = kresa_stopp::slut_polen::SlutPolen::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 138, src/australien_vag.rs
    if let Some(i) = ["koalan", "sjon", "nabbdjuret", "kangurun"].iter().position(|n| *n == val) { return kor(&kresa_stopp::australien_vag::Australien::new(i)); }
    if val == "vagen-in-australien" { return kor(&kresa_stopp::australien_vag::VagenInAustralien::new()); }
    if val == "slut-australien" { let f = kresa_stopp::slut_australien::SlutAustralien::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 119, src/sydpolen_vag.rs
    if let Some(i) = ["albatrossen", "sjoelefanten", "spackhuggaren", "pingvinerna"].iter().position(|n| *n == val) { return kor(&kresa_stopp::sydpolen_vag::Sydpolen::new(i)); }
    if val == "vagen-in-sydpolen" { return kor(&kresa_stopp::sydpolen_vag::VagenInSydpolen::new()); }
    if val == "slut-sydpolen" { let f = kresa_stopp::slut_sydpolen::SlutSydpolen::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    if val == "slut-london" { let f = kresa_stopp::slut_london::SlutLondon::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 137, src/helsingfors_vag.rs
    if let Some(i) = ["doppingen", "domkyrkan", "uttern", "isbrytaren"].iter().position(|n| *n == val) { return kor(&kresa_stopp::helsingfors_vag::Helsingfors::new(i)); }
    if val == "vagen-in-helsingfors" { return kor(&kresa_stopp::helsingfors_vag::VagenInHelsingfors::new()); }
    if val == "slut-helsingfors" { let f = kresa_stopp::slut_helsingfors::SlutHelsingfors::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 129, src/tokyo_vag.rs
    if let Some(i) = ["karpen", "taget", "glasogonfageln", "korsbarstraden"].iter().position(|n| *n == val) { return kor(&kresa_stopp::tokyo_vag::Tokyo::new(i)); }
    if val == "vagen-in-tokyo" { return kor(&kresa_stopp::tokyo_vag::VagenInTokyo::new()); }
    if val == "slut-tokyo" { let f = kresa_stopp::slut_tokyo::SlutTokyo::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 126, src/kopenhamn_vag.rs
    if let Some(i) = ["masen", "cykeln", "svanen", "bron"].iter().position(|n| *n == val) { return kor(&kresa_stopp::kopenhamn_vag::Kopenhamn::new(i)); }
    if val == "vagen-in-kopenhamn" { return kor(&kresa_stopp::kopenhamn_vag::VagenInKopenhamn::new()); }
    if val == "slut-kopenhamn" { let f = kresa_stopp::slut_kopenhamn::SlutKopenhamn::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 128, src/berlin_vag.rs
    if let Some(i) = ["sparven", "sparvagnen", "vildsvinet", "stenbjornen"].iter().position(|n| *n == val) { return kor(&kresa_stopp::berlin_vag::Berlin::new(i)); }
    if val == "vagen-in-berlin" { return kor(&kresa_stopp::berlin_vag::VagenInBerlin::new()); }
    if val == "slut-berlin" { let f = kresa_stopp::slut_berlin::SlutBerlin::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    // 123, src/mada.rs
    if let Some(i) = ["lemuren", "flamingon", "geckon", "kameleonten"].iter().position(|n| *n == val) { return kor(&kresa_stopp::mada::Mada::new(i)); }
    if val == "vagen-in-madagaskar" { return kor(&kresa_stopp::mada::VagenInMadagaskar::new()); }
    if val == "slut-madagaskar" { let f = kresa_stopp::slut_madagaskar::SlutMadagaskar::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
    if val == "vagen-in-djungeln" { return kor(&kresa_stopp::djungel::VagenInDjungeln::new()); }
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
    let video = &kresa_savann::nalle_flow::MedNalle(video);   // NALLE_TABELL: nallen ur Flow i samma rendering
    cli::new(video, RenderOptions { media: Some(&bilder), video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"),
        codec_params: kresa_savann::nalle_flow::kodning(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() }, ..Default::default() })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: if std::env::var("EN_KONTEXT").is_ok() { SkiaPipelineConcurrencyPolicy::OnePipeline } else { SkiaPipelineConcurrencyPolicy::MaxPerformance }, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
