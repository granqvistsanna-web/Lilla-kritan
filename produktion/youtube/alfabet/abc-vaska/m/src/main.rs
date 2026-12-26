mod film;
fframes::include_media_dir!(pub struct Bilder, "media");
fn main() -> std::process::ExitCode { abc_vaska::kor(film::M_, &Bilder::new().expect("media")) }
