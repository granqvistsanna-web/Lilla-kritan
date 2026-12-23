//! Fruktprovet, Rust-sidan: bildruta n är fall n i fall.json, byggt ur `gen` med abc_frukt (inte ur JS-talen) och ritat.
//! Talen jämförs mot JS på stderr. Efter facitfallen kommer sitter-bilderna (inget facit).
//!   cargo run --release -- frame 0,1,2,…  -o rust
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use abc_frukt::{Ansikte, Frukt, JORDGUBBEN, Pose};
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use serde_json::{Value, json};
use std::process::ExitCode;

include_media_dir!(pub struct FruktMedia, "media");

struct Prov { frukt: Frukt, fall: Vec<(Ansikte, Pose)> }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1324;
    const HEIGHT: usize = 1300;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.fall.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some((f, p)) = self.fall.get(frame.index) else { return Svgr::empty() };
        let figur = self.frukt.rita(ctx, f, p);
        // golvlinjen (fötternas y) bara i sitter-bilderna, för ögonkontroll
        let golv = if p.sitter > 0. || frame.index >= self.fall.len() - SITTER { 1. } else { 0. };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="-150 -250 1324 1300" width="1324" height="1300">
            {figur}
            <path d="M-150 946 H1174" stroke="#888" stroke-width="2" opacity={golv} />
        </svg>)
    }
}

const SITTER: usize = 8;

fn bygg(r: &Frukt, g: &Value) -> (Ansikte, Pose) {
    let (typ, a) = (g[0].as_str().unwrap(), g[1].as_f64().unwrap_or(0.));
    let (glad, p0) = (r.uttryck("glad"), r.pose0());
    match typ {
        "u" => (r.uttryck(g[1].as_str().unwrap()), r.pose(g[2].as_str().unwrap())),
        "hoppa" => r.hoppa(a),
        "dansa" => r.dansa(a),
        "vinka" => (r.uttryck("jatteglad"), r.vinka(a)),
        "nicka" => r.nicka(&glad, &p0, a),
        "skaka" => r.skaka_huvud(&r.uttryck("ledsen"), &p0, a),
        "vila" => r.vila(&glad, &p0, a),
        "blink" => (r.blinka(&glad, a), p0),
        "blanda" => (r.blanda(&r.uttryck("jatteglad"), &r.uttryck("ledsen"), a), r.blanda_pose(&r.pose("hurra"), &r.pose("blyg"), a)),
        "titta" => { let mut p = p0; p.rikt = a; p.bada = 1.; p.upp = -1.; (r.uttryck("nyfiken"), p) }
        _ => panic!("okänt fall {typ}"),
    }
}

/// största skillnaden i de tal båda har. oron räknas inte (jordgubben har inga öron; RORELSE.oron false i JS)
fn skill(a: &Value, b: &Value) -> f64 {
    use Value::*;
    match (a, b) {
        (Number(x), Number(y)) => (x.as_f64().unwrap() - y.as_f64().unwrap()).abs(),
        (Array(x), Array(y)) => x.iter().zip(y).map(|(p, q)| skill(p, q)).fold(0., f64::max),
        (Object(x), Object(y)) => x.iter().filter(|(k, _)| *k != "oron").filter_map(|(k, v)| y.get(k).map(|w| skill(v, w))).fold(0., f64::max),
        _ => 0.,
    }
}

fn main() -> ExitCode {
    let j: Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    let frukt = Frukt::ny(JORDGUBBEN, 43);
    let (mut fall, mut varst) = (vec![], 0f64);
    for c in j["fall"].as_array().expect("fall") {
        let (f, p) = bygg(&frukt, &c["gen"]);
        let d = skill(&json!(f.bas), &c["f"]).max(skill(&json!({ "tar": f.tar }), &c["f"])).max(skill(&json!(p.bas), &c["p"]));
        if d > 1e-9 { eprintln!("TAL SKILJER {}: {d}", c["n"]); }
        varst = varst.max(d);
        fall.push((f, p));
    }
    eprintln!("tal: {} fall, största skillnad {varst:.1e}", fall.len());
    for u in ["glad", "forvanad"] {
        for k in [0., 0.2, 0.5, 1.] { fall.push((frukt.uttryck(u), frukt.blanda_pose(&frukt.pose0(), &frukt.pose("sitter"), k))); }
    }
    let video = Prov { frukt, fall };
    let media = FruktMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
