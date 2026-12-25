//! Pusslet i fframes: lägger ihop rutorna som ../exportera.py har spelat in ur pussel-prov.py (film.json, bilderna och ljuden i export/<film>/).
//! Ingen rörelse, tid eller snitt räknas här; ändringar görs i Python. Körs av `python3 ../pussel-prov.py <film> --rust`, eller för hand:
//! PUSSEL=export/pussel-svarare-prov cargo run --release -- frame 12s
#[cfg(all(feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Color, Duration, EncoderOptions, FFramesContext, FadeCurve, Frame, MediaDirectory, RenderOptions, Svgr, Video, cli, svgr};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use serde::Deserialize;
use std::{path::PathBuf, process::ExitCode};

#[derive(Deserialize)]
struct Film { w: usize, h: usize, papper: String, mitt: [f64; 2], rutor: Vec<Ruta>, ljud: Vec<Spar> }
#[derive(Deserialize)]
struct Ruta { d: Vec<Drag>, #[serde(default)] vrid: f64, #[serde(default = "ett")] zoom: f64, glid: Option<(usize, f64)> }
fn ett() -> f64 { 1. }
/// ett ritkommando, se exportera.py: bild (mitt, storlek, grader moturs), prick eller stjärna
#[derive(Deserialize)]
#[serde(untagged)]
enum Drag { Bild(String, f64, f64, f64, f64, f64), Prick(f64, f64, f64, String), Stjarna(String, String) }
#[derive(Deserialize)]
struct Spar { fil: String, t: f32, slut: Option<f32>, vol: f32, ut: f32 }

struct Pusslet<const W: usize, const H: usize>(Film);

impl<const W: usize, const H: usize> Pusslet<W, H> {
    fn ruta<'a>(&'a self, n: usize, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (r, [mx, my]) = (&self.0.rutor[n], self.0.mitt);
        let d: Vec<Svgr<'a>> = r.d.iter().map(|d| match d {
            Drag::Bild(namn, x, y, w, h, v) => {
                let im = ctx.get_image(format!("{namn}.png")).unwrap_or_else(|| panic!("bilden {namn} saknas"));
                svgr!(<image href={im.href()} x={x - w / 2.} y={y - h / 2.} width={*w} height={*h} preserveAspectRatio="none" transform={format!("rotate({} {x} {y})", -v)} />)
            }
            Drag::Prick(x, y, r, f) => svgr!(<circle cx={*x} cy={*y} r={*r} fill={f.as_str()} />),
            Drag::Stjarna(p, f) => svgr!(<polygon points={p.as_str()} fill={f.as_str()} />),
        }).collect();
        let (cx, cy) = (W as f64 / 2., H as f64 / 2.);
        svgr!(<g transform={format!("translate({cx} {cy}) scale({}) translate({} {}) rotate({} {mx} {my})", r.zoom, -cx, -cy, -r.vrid)}>{d}</g>)
    }
}

impl<const W: usize, const H: usize> Video for Pusslet<W, H> {
    const FPS: usize = 30;
    const WIDTH: usize = W;
    const HEIGHT: usize = H;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.0.rutor.len()) }
    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from(self.0.ljud.iter().map(|l| AudioTrack::new(&l.fil, Second(l.t)..l.slut.map_or(Eof, Second)).volume(l.vol).fade_out(l.ut).fade_curve(FadeCurve::Linear)).collect::<Vec<_>>())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let n = ((frame.seconds() * 30.).round() as usize).min(self.0.rutor.len() - 1);
        let bild = match self.0.rutor[n].glid {      // skarven mellan två pussel: det färdiga glider ut åt vänster, nästa in från höger
            Some((forra, x)) => svgr!(<g><g transform={format!("translate({} 0)", -x)}>{self.ruta(forra, ctx)}</g><g transform={format!("translate({} 0)", W as f64 - x)}>{self.ruta(n, ctx)}</g></g>),
            None => self.ruta(n, ctx),
        };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={W} height={H}><rect width={W} height={H} fill={self.0.papper.as_str()} />{bild}</svg>)
    }
}

fn kor<const W: usize, const H: usize>(film: Film, mapp: &PathBuf) -> ExitCode {
    let filer = MediaDirectory::read_folder(mapp).expect("exportmappen");
    let media = filer.process_media_source().expect("bilder och ljud");
    let gpu = SkiaMetalCtx::new(W, H).expect("GPU context");
    cli::new(&Pusslet::<W, H>(film), RenderOptions {
        media: Some(&media),
        video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"), codec_params: Some(&[("crf", "18"), ("preset", "medium")]), ..Default::default() },
        ..Default::default()
    })
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}

fn main() -> ExitCode {
    let mapp = PathBuf::from(std::env::var("PUSSEL").expect("PUSSEL=export/<film> (se pussel-prov.py --rust)"));
    let film: Film = serde_json::from_slice(&std::fs::read(mapp.join("film.json")).expect("film.json")).expect("film.json");
    match (film.w, film.h) { (1280, 720) => kor::<1280, 720>(film, &mapp), (1920, 1080) => kor::<1920, 1080>(film, &mapp), s => panic!("storleken {s:?}") }
}
