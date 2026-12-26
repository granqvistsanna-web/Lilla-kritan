mod film;
fframes::include_media_dir!(pub struct Bilder, "media");
fn main() -> std::process::ExitCode { abc_vaska::kor(film::K, &Bilder::new().expect("media")) }
