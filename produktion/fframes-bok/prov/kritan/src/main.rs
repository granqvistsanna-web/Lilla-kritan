//! Kritanprovet, Rust-sidan: bildruta n är tiden tider[n] i fall.json (facit.mjs), ritad med kritan::kritan_ritar. jamfor.py jämför med js/.
//!   cargo run --release -- frame 0,1,2,…  -o rust
//!   KOLLA=1 cargo run --release   jämför de mjukade strecken (d, längd, start, slut) med JS:s och slutar
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{Color, Duration, AudioMap, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::kritan_ritar::{Kritan, glimt, mat};
use serde_json::Value;
use std::process::ExitCode;

include_media_dir!(pub struct KritanMedia, "media");

struct Prov { k: Kritan<'static>, tider: Vec<f64>, glimt: Vec<(f64, [f64; 2], f64, usize, f64)> }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.tider.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some(&t) = self.tider.get(frame.index) else { return Svgr::empty() };
        let g: Vec<Svgr<'a>> = self.glimt.iter().map(|&(t0, p, r, n, stor)| glimt(t, t0, p, r, n, stor)).collect();
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">{self.k.rita(ctx, t)}{g}</svg>)
    }
}

fn main() -> ExitCode {
    let j: Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    let v = |k: &str| j[k].clone();
    let drag: Vec<String> = serde_json::from_value(v("drag")).unwrap();
    if std::env::var("KOLLA").is_ok() {
        let (m, ruta) = mat(&drag);
        for (i, (r, js)) in m.iter().zip(j["mjuk"].as_array().unwrap()).enumerate() {
            let tal = |d: &str| d.split(|c: char| c.is_ascii_alphabetic() || c == ' ').filter(|x| !x.is_empty()).map(|x| x.parse::<f64>().unwrap()).collect::<Vec<_>>();
            let (a, b) = (tal(&r.d), tal(js["d"].as_str().unwrap()));
            let fel = if a.len() == b.len() { a.iter().zip(&b).map(|(x, y)| (x - y).abs()).fold(0., f64::max) } else { f64::NAN };
            println!("drag {i}: tal {} / {}, största skillnad {fel:.1} · L rust {:.3} js {:.3}", a.len(), b.len(), r.l, js["L"].as_f64().unwrap());
        }
        println!("ruta rust {ruta:?} js {}", j["ruta"]);
        return ExitCode::SUCCESS;
    }
    let am: [f64; 6] = serde_json::from_value(v("m")).unwrap();
    let mut k = Kritan::new();
    k.teckning("skr", "skridskor.png", &drag, serde_json::from_value(v("r")).unwrap(), move |_| am,
        serde_json::from_value(v("T")).unwrap(), serde_json::from_value(v("fyll")).unwrap(), serde_json::from_value(v("vanta")).unwrap(), j["farg"].as_str().unwrap());
    let glimt = j["glimt"].as_array().unwrap().iter().map(|g| (g[0].as_f64().unwrap(), serde_json::from_value(g[1].clone()).unwrap(),
        g[2].as_f64().unwrap(), g[3].as_u64().unwrap() as usize, g[4].as_f64().unwrap())).collect();
    let video = Prov { k, tider: serde_json::from_value(v("tider")).unwrap(), glimt };
    let media = KritanMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
