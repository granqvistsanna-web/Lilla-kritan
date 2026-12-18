//! Fågel- och klistermärkesprovet, Rust-sidan: bildruta n är fall n i fall.json (facit.mjs), ritat med kritan::fagel::anka
//! (660 × 660) eller kritan::klistermarke (1920 × 1080, PROV=klister). jamfor.py jämför med js/.
//!   cargo run --release -- frame 0,1,2,… -o rust/fagel
//!   PROV=klister cargo run --release -- frame 0,1,2,… -o rust/klister
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{Color, Duration, AudioMap, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::fagel::{Anka, anka};
use serde_json::Value;
use std::process::ExitCode;

include_media_dir!(pub struct ProvMedia, "media");

fn tal(v: &Value, k: &str) -> f64 { v[k].as_f64().unwrap_or(0.) }

#[derive(Debug)]
struct Faglar(Vec<Anka>);
impl Video for Faglar {
    const FPS: usize = 30;
    const WIDTH: usize = 660;
    const HEIGHT: usize = 660;
    const BACKGROUND_COLOR: Color = Color::TRANSPARENT;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.0.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        self.0.get(frame.index).map(|q| anka(ctx, q)).unwrap_or_default()
    }
}

#[derive(Debug)]
struct Marken(Vec<Value>);
impl Video for Marken {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::TRANSPARENT;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.0.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, _ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some(v) = self.0.get(frame.index) else { return Svgr::empty() };
        let m = kritan::klistermarke::Marke {
            x: tal(v, "x"), y: tal(v, "y"), d: tal(v, "d"), t0: tal(v, "t0"), t1: tal(v, "t1"),
            siffra: v["siffra"].as_str().unwrap_or("1").parse().unwrap_or(1), tilt: tal(v, "tilt"), rit_fran: tal(v, "ritFran"),
        };
        let h = kritan::klistermarke::klistermarke(tal(v, "t"), &m);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">{h}</svg>)
    }
}

fn kor<V: Video + Send + Sync>(video: &V) -> ExitCode {
    let media = ProvMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(V::WIDTH, V::HEIGHT).expect("GPU");
    cli::new(video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}

fn main() -> ExitCode {
    let j: Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    if std::env::var("PROV").as_deref() == Ok("klister") {
        return kor(&Marken(j["klister"].as_array().expect("klister").clone()));
    }
    let faglar = j["fagel"].as_array().expect("fagel").iter().map(|v| Anka {
        t: tal(v, "t"), flax: tal(v, "flax"), oppen: tal(v, "oppen"), blink: tal(v, "blink"), ben: tal(v, "ben"),
        skr: v["skr"].as_u64().unwrap_or(0) as usize, pick: tal(v, "pick"),
    }).collect();
    kor(&Faglar(faglar))
}
