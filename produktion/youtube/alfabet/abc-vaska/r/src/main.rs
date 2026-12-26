mod film;
fframes::include_media_dir!(pub struct Bilder, "media");
fn main() -> std::process::ExitCode { abc_vaska::kor(film::R_, &Bilder::new().expect("media")) }
