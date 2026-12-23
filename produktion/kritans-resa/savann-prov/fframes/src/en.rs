//! Språkversioner av en färdig film (104 engelska, 2026-12-23): samma bild vid omräknade tider. EN_TID=fil med en rad per bildruta, delens
//! svenska tid i s (../../nalle-flow/en-karta.mjs). Utan EN_TID går allt rakt igenom, så den svenska filmen är oförändrad.
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use std::sync::OnceLock;

static TID: OnceLock<Option<Vec<f64>>> = OnceLock::new();
fn tid() -> Option<&'static Vec<f64>> {
    TID.get_or_init(|| std::env::var("EN_TID").ok().map(|f| std::fs::read_to_string(&f).expect("EN_TID").split_whitespace().map(|x| x.parse().expect("tid")).collect())).as_ref()
}

pub struct EnTid<'v, V: Video>(pub &'v V);

impl<V: Video> Video for EnTid<'_, V> {
    const FPS: usize = V::FPS;
    const WIDTH: usize = V::WIDTH;
    const HEIGHT: usize = V::HEIGHT;
    const BACKGROUND_COLOR: fframes::Color = V::BACKGROUND_COLOR;
    fn duration(&self) -> Duration<'_> { tid().map_or_else(|| self.0.duration(), |t| Duration::Frames(t.len())) }
    fn audio(&self) -> AudioMap<'_> { if tid().is_some() { AudioMap(None) } else { self.0.audio() } }
    fn define_scenes(&self) -> fframes::Scenes<'_> { self.0.define_scenes() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let mut frame = frame;
        if let Some(t) = tid() { let i = (t[frame.index.min(t.len() - 1)] * 3000.).round() as usize; frame.index = i; frame.global_index = i; frame.fps = 3000; }   // seconds() = index / fps
        self.0.render_frame(frame, ctx)
    }
}
