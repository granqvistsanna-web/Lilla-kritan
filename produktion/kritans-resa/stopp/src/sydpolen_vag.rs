//! 119 Bussen till Sydpolen, skarvarna (som polen_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan späckhuggaren och pingvinerna ligger fikapausen (../../nalle-flow/fika, PLATS=sydpolen).
//! Vägen in: STOPP=vagen-in-sydpolen, GLID=1. Inga klipp utifrån vid stoppen.
use crate::{mjuk, paris::liv_sak, sydpolen::*, sydpolen_matt::*, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_utsidan::{Lager, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [85.33333333333333, 801.5000037037036];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(ALBATROSSEN, None);
    let b = StoppFilm::new(SJOELEFANTEN, Some(&a));
    let c = StoppFilm::new(SPACKHUGGAREN, Some(&b));
    let d = StoppFilm::efter(PINGVINERNA, Some(&c), FIKA);
    [a, b, c, d]
}

pub struct Sydpolen { f: [StoppFilm; 4], i: usize }
impl Sydpolen { pub fn new(i: usize) -> Self { Sydpolen { f: stoppen(), i } } }
impl Video for Sydpolen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i);
        let paus = |i: usize| if i == 2 { FIKA[0] } else { 0. };   // efter stopp i
        let fore: Vec<_> = i.checked_sub(1).map(|j| (&self.f[j], self.f[j].slut() + paus(j) + t)).into_iter().collect();
        let efter: Vec<_> = self.f.get(i + 1).map(|f| (f, t - self.f[i].slut() - paus(i))).into_iter().collect();
        self.f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: remsan hav och isen långt bort ligger i landskapet (`gata`), och två isblock närmare. Inga djur
const UTE: Lager = Lager { bakgrund: "sydpolen.jpg", saker: &[], tuvor: &[], tuvfarg: ["#C4DDEA", "#C4DDEA"] };
/// utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i helsingfors_vag.rs
const BX_UTE: f64 = BG_FAS + 540.;
/// så länge väntar åkningen in på rad 01
pub const VILA: f64 = 0.;
pub struct VagenInSydpolen(VagenIn);
/// isen närmast i helbilden utifrån: x, fot, höjd. Den glider undan när kameran går in mot fönstret
fn gatan_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let v = mjuk((t - 11.45) / 1.5); let g = if bx != 0. { gata(t, bx, ctx) } else { fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{gata(t, BX_UTE, ctx)}</g>) };
    let nara: Vec<Svgr<'a>> = if v >= 1. { vec![] } else { [(BLOCK_2, 300., 640., 150.), (GROTTA, 1330., 634., 170.)].iter().map(|&(b, x, y, h)| liv_sak(t, b, [x + if x < 800. { -1500. } else { 1500. } * v, y, h], ctx)).collect() };
    fframes::svgr!(<g>{g}{nara}</g>)
}
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i kapstaden_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder albatrossens hela landskap (se kapstaden_vag.rs)
const LANDSKAPET: &str = "landskapet";
fn albatrossens<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return liv_sak(t, sak, l, ctx); } let f = StoppFilm::new(ALBATROSSEN, None); f.sy_landskap(Djur::Albatross, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInSydpolen {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = kresa_savann::Land { liv: Some((gatan_ute, albatrossens)), ..SYDPOLEN }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(ALBATROSSEN, None).lag_x, 0., 0.)];   // hela landskapet före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInSydpolen(v)
    }
}
impl Video for VagenInSydpolen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
