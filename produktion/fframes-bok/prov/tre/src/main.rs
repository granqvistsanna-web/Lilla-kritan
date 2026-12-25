//! Tre figurer i samma bildruta (lejonet, zebran och alligatorn, som i 113), för att leta enstaka bildrutor där en del
//! ritas fel eller saknas när filmen renderas på flera trådar. Fallen är de täta rörelserna ur ../figur/fall/<mapp>-tat.json.
//!   RORLED=en ger en GPU-rörledning (OnePipeline), annars MaxPerformance som i filmerna. BILDER=<antal> (3000).
//!   cargo run --release -- render -o ut/max.mp4      (kor.sh gör allt och jämför)
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, CombinedMediaProvider, Duration, EncoderOptions, FFramesContext, Frame, MediaDirectory, MediaProvider, RenderOptions, Svgr, Video, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{rigg::{Ansikte, Pose}, v2};
use std::process::ExitCode;

/// mapp, fotlinjen i figurens ruta, x i bilden
const DJUR: [(&str, f64, f64); 3] = [("lejonet-lage", 947., 400.), ("zebran-zebbe", 925., 960.), ("alligatorn-allie", 919., 1520.)];
const S: f64 = 0.5;

struct Tre { fall: [Vec<(Ansikte, Pose)>; 3], bilder: usize }
impl std::fmt::Debug for Tre { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Tre") } }

impl Video for Tre {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.bilder) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.index as f64 / 30.;
        // varje figur går igenom sin egen lista, förskjuten så att de inte gör samma sak samtidigt
        let djur: Vec<Svgr<'a>> = DJUR.iter().enumerate().map(|(k, &(mapp, fot, x))| {
            let (f, p) = &self.fall[k][(frame.index + k * 97) % self.fall[k].len()];
            let Some(inne) = v2::rita(mapp, ctx, f, p, S, t, v2::VB) else { return Svgr::empty() };
            fframes::svgr!(<g transform={format!("translate({x} 1000) scale({S}) translate({} {})", v2::VB.0 - 512., v2::VB.1 - fot)}>{inne}</g>)
        }).collect();
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <rect width="1920" height="1080" fill="#7ec8c0" />
            {djur}
        </svg>)
    }
}

fn main() -> ExitCode {
    let fall = DJUR.map(|(mapp, ..)| {
        let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("../figur/fall/{mapp}-tat.json")).expect("../figur/fall/<mapp>-tat.json: kör figurprovet med --tat")).expect("json");
        j["fall"].as_array().expect("fall").iter().map(|c| (serde_json::from_value(c["f"].clone()).expect("f"), serde_json::from_value(c["p"].clone()).expect("p"))).collect::<Vec<_>>()
    });
    let video = Tre { fall, bilder: std::env::var("BILDER").ok().and_then(|n| n.parse().ok()).unwrap_or(3000) };
    let mappar = DJUR.map(|(mapp, ..)| MediaDirectory::read_folder(format!("../figur/media/{mapp}")).expect("../figur/media/<mapp>"));
    let [a, b, c] = mappar.each_ref().map(|m| m.process_media_source().expect("bilderna"));
    let media = CombinedMediaProvider::from([&a as &dyn MediaProvider, &b, &c]);
    let gpu = SkiaMetalCtx::new(Tre::WIDTH, Tre::HEIGHT).expect("GPU");
    let policy = if std::env::var("RORLED").as_deref() == Ok("en") { SkiaPipelineConcurrencyPolicy::OnePipeline } else { SkiaPipelineConcurrencyPolicy::MaxPerformance };
    cli::new(&video, RenderOptions {
        media: Some(&media),
        video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"), codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() },
        ..Default::default()
    })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: policy, ..Default::default() }).expect("skia"))
    .run()
}
