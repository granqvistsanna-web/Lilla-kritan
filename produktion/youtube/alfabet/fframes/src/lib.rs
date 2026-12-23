//! Kritans ABC (recept 3) i fframes. En bokstav är en fil i bokstaver/, resten är samma i alla:
//! film.rs = orden den skrivs med, lek.rs = leken, muren, discot och slutet, lage.rs = var allt är vid t, bild.rs och disco.rs = bilden.
//! Facit är JS-scenerna (abc-q-recept-3): `node facit.mjs`, sedan `cargo run --release --bin kontroll`.
pub mod bild;
pub mod bokstaver;
pub mod disco;
pub mod film;
pub mod lage;
pub mod lek;
pub mod tid;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use kritan::ljud::{self, Ljud};
use std::{collections::HashMap, path::PathBuf};

/// repots rot
pub const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../..");
const KRITA: &str = "assets/rekvisita/krita-rod/cut/krita-rod-tunn.png";
const KULA: &str = "assets/bakgrunder/danspaus/cut/discokula.png";

pub struct Abc { pub film: film::Film, pub ritare: bild::Ritare, ljud: Vec<Ljud> }

impl Abc {
    pub fn ny(id: &str, starter: HashMap<String, f64>) -> Abc {
        let film = bokstaver::film(id, starter);
        let json: Vec<serde_json::Value> = film.ljud.iter().map(|r| serde_json::json!({ "t": r.t, "fil": r.fil, "vol": r.vol, "langd": r.langd, "fade": r.fade, "fadeIn": r.fade_in, "loop": r.slinga })).collect();
        // ljud::las mäter varje fil med ffprobe: åtta i taget
        let ljud = std::thread::scope(|s| json.chunks(json.len().div_ceil(8)).map(|c| s.spawn(move || ljud::las(&serde_json::to_string(c).unwrap(), ROT))).collect::<Vec<_>>().into_iter().flat_map(|h| h.join().unwrap()).collect());
        Abc { ritare: bild::Ritare::ny(id), film, ljud }
    }
    /// en mapp med länkar till allt som filmen läser: ljuden, sakernas bilder, kompisens delar, bokstäverna, kritan och kulan
    pub fn mediamapp(&self) -> PathBuf {
        let mapp = ljud::ljudmapp(&self.ljud, ROT, &format!("abc-{}-{}", self.film.b.id, std::process::id()));
        let har = env!("CARGO_MANIFEST_DIR");
        let mut filer = vec![format!("{ROT}/{KRITA}"), format!("{ROT}/{KULA}")];
        filer.extend(["stor", "liten"].map(|n| format!("{har}/data/{}-{n}.png", self.film.b.id)));
        filer.extend(self.film.s.iter().flat_map(|s| [&s.bild, &s.framkant]).flatten().map(|b| format!("{ROT}/{}.png", b.fil)));
        filer.extend(std::fs::read_dir(format!("{har}/frukt/media")).expect("frukt/media").map(|f| f.unwrap().path().display().to_string()));
        for f in filer {
            assert!(std::path::Path::new(&f).exists(), "bilden saknas: {f}");
            let _ = std::os::unix::fs::symlink(&f, mapp.join(f.rsplit('/').next().unwrap()));
        }
        mapp
    }
}

impl Video for Abc {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::BLACK;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.film.slut as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.ritare.rita(ctx, &self.film, frame.seconds() as f64) }
}
