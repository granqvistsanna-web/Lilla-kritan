//! 138 Bussen till Australien, skarvarna (som polen_vag.rs): stoppen på samma sträcka och klocka. Mellan näbbdjuret och kängurun ligger fikapausen.
//! Operahuset (stopp 2), vägen in, fikapausen och slutet är inte byggda. När Operahuset byggs hamnar det mellan koalan och näbbdjuret i `stoppen`.
use crate::{australien::*, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px). Skattad ur 141, sätts till det fikan skriver ut när den är byggd
const FIKA: [f64; 2] = [87., 800.];

pub fn stoppen() -> [StoppFilm; 3] {
    let a = StoppFilm::new(KOALAN, None);
    let b = StoppFilm::new(NABBDJURET, Some(&a));
    let c = StoppFilm::efter(KANGURUN, Some(&b), FIKA);
    [a, b, c]
}

pub struct Australien { f: [StoppFilm; 3], i: usize }
impl Australien { pub fn new(i: usize) -> Self { Australien { f: stoppen(), i } } }
impl Video for Australien {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64; let f = &self.f;
        // koalans skog och näbbdjurets bäck är samma landskap. Kängurun kommer efter fikapausen, i ett eget
        match self.i { 0 => f[0].rita(t, &[], &[(&f[1], t - f[0].slut())], ctx), 1 => f[1].rita(t, &[(&f[0], f[0].slut() + t)], &[], ctx), _ => f[2].rita(t, &[], &[], ctx) }
    }
}
