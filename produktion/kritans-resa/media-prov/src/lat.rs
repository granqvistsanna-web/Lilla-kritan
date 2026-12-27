//! Bilder och ljud lästa från en mapp när programmet kör, var och en första gången den behövs. Ersätter fframes::include_media_dir!.
use fframes::{media, media::PreloadedAudioData, AudioData, FontSource, MediaProvider};
use std::{collections::HashMap, path::PathBuf, sync::{Arc, OnceLock}};

#[derive(Debug)]
struct Fil { vag: PathBuf, bild: OnceLock<media::ImageData<'static>>, ljud: OnceLock<AudioData<'static>> }
#[derive(Debug)]
pub struct Mapp(HashMap<String, Fil>);

impl Mapp {
    /// Bara filnamnen läses här. Finns ett namn i flera mappar gäller den första.
    pub fn new(mappar: &[&str]) -> Self {
        let mut m = HashMap::new();
        for mapp in mappar {
            for f in std::fs::read_dir(mapp).unwrap_or_else(|e| panic!("{mapp}: {e}")) {
                let vag = f.expect("filen").path();
                let namn = vag.file_name().unwrap().to_string_lossy().into_owned();
                m.entry(namn).or_insert(Fil { vag, bild: OnceLock::new(), ljud: OnceLock::new() });
            }
        }
        Self(m)
    }
    pub fn lasta(&self) -> (usize, usize) {
        let b: Vec<_> = self.0.values().filter_map(|f| f.bild.get()).collect();
        (b.len(), b.iter().map(|i| (i.metadata.width * i.metadata.height * 4) as usize).sum())
    }
}

impl<'a> MediaProvider<'a> for Mapp {
    fn resolve_image(&'a self, namn: &str) -> Option<&'a media::ImageData<'a>> {
        let f = self.0.get(namn)?;
        Some(f.bild.get_or_init(|| {
            let b = std::fs::read(&f.vag).unwrap_or_else(|e| panic!("{}: {e}", f.vag.display()));
            media::ImageData::new_from_bytes(namn, Box::leak(b.into_boxed_slice())).unwrap_or_else(|e| panic!("{}: {e:?}", f.vag.display()))
        }))
    }
    // mono, som include_media_dir! (MediaDirectory::read_folder ger stereo, och då låter filmen annorlunda)
    fn resolve_audio(&'a self, namn: &str) -> Option<&'a AudioData<'a>> {
        let f = self.0.get(namn)?;
        Some(f.ljud.get_or_init(|| AudioData::Preloaded(PreloadedAudioData::decode_raw_file(None, &f.vag).unwrap_or_else(|e| panic!("{}: {e:?}", f.vag.display())))))
    }
    fn resolve_subtitles(&'a self, _: &str) -> Option<&'a media::Subtitles> { None }
    fn resolve_video(&'a self, _: &str) -> Option<&'a media::VideoMedia> { None }
    fn populate_font_source(&'a self, _: &mut dyn FontSource) {}
    // används bara av href="fil.png" som text; resornas kod hämtar alla bilder med ctx.get_image
    fn populate_image_source(&'a self, _: &mut HashMap<String, Arc<media::PreloadedImageData>>) {}
}
