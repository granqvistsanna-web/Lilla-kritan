//! Fyrbensprovet, Rust-sidan: bildruta n är fall n i fall.json (facit.mjs), dukens bild (kortets textur) ur kritan::fyrben
//! på mörkgrön botten (så att den vita kanten syns i jämförelsen). jamfor.py jämför med js/.
//!   cargo run --release -- frame 0,1,2,…  -o rust
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{Color, Duration, AudioMap, FFramesContext, Frame, RenderOptions, Svgr, Video, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::fyrben::{Fyrben, Mun, Oga, Stall};
use std::process::ExitCode;

/// jamfor.py lägger JS-bilderna på samma botten
const BOTTEN: &str = "#1E4632";

struct Prov { djur: Vec<Fyrben>, fall: Vec<(usize, Option<Stall>)> }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1200;
    const HEIGHT: usize = 1100;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.fall.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some((d, st)) = self.fall.get(frame.index) else { return Svgr::empty() };
        let im = match st { Some(st) => self.djur[*d].bild(ctx, st), None => self.djur[*d].sov_bild(ctx) };
        let Some(im) = im else { return Svgr::empty() };
        let (w, h) = (im.metadata.width, im.metadata.height);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1100" width="1200" height="1100">
            <rect width="1200" height="1100" fill={BOTTEN} />
            <image href={im.href()} width={w} height={h} />
        </svg>)
    }
}

fn stall(v: &serde_json::Value) -> Stall {
    let f = |k: &str| v[k].as_f64().unwrap_or(0.);
    let par = |k: &str| [v[k][0].as_f64().unwrap_or(0.), v[k][1].as_f64().unwrap_or(0.)];
    Stall {
        hoger: v["hoger"].as_bool().unwrap_or(false),
        oga: match v["oga"].as_str() { Some("stor") => Oga::Stor, Some("glad") => Oga::Glad, Some("blund") => Oga::Blund, _ => Oga::Oppen },
        mun: match v["mun"].as_str() { Some("o") => Mun::O, Some("gap") => Mun::Gap, _ => Mun::Le },
        hg: f("hg"), ned: f("ned"), ben: par("ben"), svans: f("svans"), oron: par("oron"), ligg: f("ligg"),
    }
}

fn main() -> ExitCode {
    let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    let (mut djur, mut nycklar, mut fall) = (vec![], vec![], vec![]);
    for c in j["fall"].as_array().expect("fall") {
        let nyckel = (c["farg"].as_str().unwrap().to_string(), c["kind"].as_str().map(str::to_string));
        let d = nycklar.iter().position(|n| *n == nyckel).unwrap_or_else(|| {
            djur.push(Fyrben::ny("../../../../assets/rekvisita", "dino", 0.135, Some(&nyckel.0), nyckel.1.as_deref()));
            nycklar.push(nyckel.clone()); nycklar.len() - 1 });
        fall.push((d, if c["sov"] == true { None } else { Some(stall(&c["st"])) }));
    }
    let video = Prov { djur, fall };
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions::default())
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
