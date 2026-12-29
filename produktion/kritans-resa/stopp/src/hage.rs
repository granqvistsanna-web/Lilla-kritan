//! 122 Bussen till hagen, skarvarna (som hav.rs): de fyra stoppen på samma sträcka och klocka. Mellan hunden och geten ligger
//! fikapausen (../../nalle-flow/fika, PLATS=hagen). Vägen in: STOPP=vagen-in-hagen, GLID=1.
use crate::{hagen::*, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_utsidan::{Lager, Sak, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [85.53333333333333, 799.4999925925936];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(HASTEN, None);
    let b = StoppFilm::new(ANKAN, Some(&a));
    let c = StoppFilm::new(HUNDEN, Some(&b));
    let d = StoppFilm::efter(GETEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// ett av stoppen med sina grannar
pub struct Hage { f: [StoppFilm; 4], i: usize }
impl Hage { pub fn new(i: usize) -> Self { Hage { f: stoppen(), i } } }
impl Video for Hage {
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

const fn sak(b: Bild, x: f64, y: f64, h: f64) -> Sak { Sak { fil: b.0, bh: b.1, x, y, h } }
/// vägen in utifrån: samma äng, en gärdsgård till höger, högt gräs och en buske. Inga djur
const UTE: Lager = Lager { bakgrund: "hagen.jpg",
    saker: &[sak(BUSKE, 130., 842., 330.), sak(GRAS_BLOM, 400., 846., 210.), sak(STANGSEL, 1500., 840., 250.), sak(GRAS_BLOM, 1330., 848., 190.), sak(TUVA_BLOM, 1820., 852., 105.)],
    tuvor: &[], tuvfarg: ["#7FB04C", "#7FB04C"] };
/// närmast oss: låga tuvor med blommor
fn ute_fram<'a>(t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    fframes::svgr!(<g>{stall(t, TUVA_BLOM, [250., 958., 120.], false, 0., ctx)}{stall(t, KLOVER, [1330., 950., 84.], false, 0., ctx)}{stall(t, TUVA_BLOM, [1690., 966., 130.], true, 0., ctx)}</g>)
}
pub struct VagenInHagen(VagenIn);
impl VagenInHagen {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = HAGEN; v.prov.bg_fas = BG_FAS;
        v.prov.extra = StoppFilm::new(HASTEN, None).hg_vag(Djur::Hast);   // samma saker före och efter klippet till hästens stopp
        v.fram = Some(ute_fram);
        VagenInHagen(v)
    }
}
impl Video for VagenInHagen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
