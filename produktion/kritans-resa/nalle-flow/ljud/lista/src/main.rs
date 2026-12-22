//! Skriver ut alla ljudspår i 104 på filmens klocka (tab-separerat): del, början i filmen, slut, fil, offset, dB, in- och uttoning. Se ../gor-lista.py
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::Video;
use kresa_stopp::{ELEFANTEN, GIRAFFEN, LEJONET, StoppFilm, ZEBRAN, formlek::Formlek, slut::SlutFilm};
fn skriv(del: &str, v: &dyn Fn() -> String) { println!("#{del}\n{}", v()); }
fn main() {
    let g = StoppFilm::new(GIRAFFEN, None); let l = StoppFilm::new(LEJONET, Some(&g)); let z = StoppFilm::new(ZEBRAN, Some(&l)); let e = StoppFilm::new(ELEFANTEN, Some(&z));
    let f = |m: fframes::AudioMap| m.0.unwrap_or_default().iter().map(|t| format!("{t:?}")).collect::<Vec<_>>().join("\n");
    skriv("intro", &|| f(kresa_intro::Intro::new(kresa_intro::plats("")).audio()));
    skriv("vagen-in", &|| f(kresa_utsidan::VagenIn::new(kresa_utsidan::SAVANNEN).audio()));
    skriv("giraffen", &|| f(g.audio())); skriv("lejonet", &|| f(l.audio())); skriv("formleken", &|| f(Formlek::new().audio()));
    skriv("zebran", &|| f(z.audio())); skriv("elefanten", &|| f(e.audio()));
    let s = SlutFilm::new([g, l, z, e]); skriv("slut", &|| f(s.audio()));
}
