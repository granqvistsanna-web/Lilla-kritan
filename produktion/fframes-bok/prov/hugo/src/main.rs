//! Hugoprovet, Rust-sidan: bildruta n är fall n i fall.json (facit.mjs), ritat med kritan::hugo. jamfor.py jämför med js/.
//! Fallen med steg räknas om med Rigg::steg och jämförs med JS-talen (största felet skrivs ut); hjälmen läggs i Plats::SistIKropp.
//!   cargo run --release -- frame 0,1,2,…  -o rust
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{Color, Duration, AudioMap, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{hugo, rigg::{Ansikte, Pose, Rigg, StegTal}};
use serde_json::Value;
use std::process::ExitCode;

include_media_dir!(pub struct HugoMedia, "media");

struct Prov { fall: Vec<(Ansikte, Pose, bool)>, s: f64 }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

const KUPA: &str = "M336 292 C336 196 414 150 512 150 C610 150 688 196 688 292 Z";
const BRATT: &str = "M298 280 H726 A16 16 0 0 1 726 312 H298 A16 16 0 0 1 298 280 Z";
/// 091:s bygghjälm (boken.js), sist i kroppens grupp
fn hjalm_svg<'a>() -> Svgr<'a> {
    fframes::svgr!(<g><path d={format!("{KUPA} {BRATT}")} fill="#FFFDF6" stroke="#FFFDF6" stroke-width="22" stroke-linejoin="round" />
        <path d={KUPA} fill="#F5C33B" /><path d="M490 156 Q512 151 534 156 L536 284 L488 284 Z" fill="#E3A42A" /><path d={BRATT} fill="#E8A92C" />
        <path d="M376 262 Q386 208 438 180" fill="none" stroke="#FFF0B0" stroke-width="13" stroke-linecap="round" opacity="0.75" /></g>)
}

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1324;
    const HEIGHT: usize = 1200;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.fall.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some((f, p, hjalm)) = self.fall.get(frame.index) else { return Svgr::empty() };
        let lagg = |pl: hugo::Plats| match pl { hugo::Plats::SistIKropp if *hjalm => hjalm_svg(), _ => Svgr::empty() };
        hugo::rita(ctx, f, p, self.s, 0., &hugo::Tillagg { lagg: &lagg, byt_ben: [false; 2] })
    }
}

/// största skillnaden mellan två JSON-värden, fält för fält (bara fält som finns i båda)
fn fel(a: &Value, b: &Value) -> f64 {
    match (a, b) {
        (Value::Number(x), Value::Number(y)) => (x.as_f64().unwrap() - y.as_f64().unwrap()).abs(),
        (Value::Array(x), Value::Array(y)) => x.iter().zip(y).map(|(p, q)| fel(p, q)).fold(0., f64::max),
        (Value::Object(x), Value::Object(y)) => x.iter().filter_map(|(n, p)| y.get(n).map(|q| fel(p, q))).fold(0., f64::max),
        _ => 0.,
    }
}

fn main() -> ExitCode {
    let j: Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    let rigg = Rigg::hugo();
    let fall = j["fall"].as_array().expect("fall").iter().map(|c| {
        let (mut f, mut p): (Ansikte, Pose) = (serde_json::from_value(c["f"].clone()).expect("f"), serde_json::from_value(c["p"].clone()).expect("p"));
        if let Some(s) = c["steg"].as_array() {
            let [t, amp, rikt] = [0, 1, 2].map(|i| s[i].as_f64().unwrap());
            (f, p) = rigg.steg(t, amp, rikt, (t * 5.).sin(), &StegTal { luta: 4., boj: true });
            let e = fel(&serde_json::to_value(&f).unwrap(), &c["f"]).max(fel(&serde_json::to_value(&p).unwrap(), &c["p"]));
            eprintln!("steg {}: största fel mot JS {e:e}", c["n"]);
        }
        (f, p, c["hjalm"].as_bool().unwrap_or(false))
    }).collect();
    let video = Prov { fall, s: j["s"].as_f64().unwrap_or(0.5) };
    let media = HugoMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
