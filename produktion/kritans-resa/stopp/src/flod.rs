//! 110 Bussen till floden, skarvarna (som djungel.rs): de fyra stoppen på samma sträcka och klocka. Mellan krokodilen och flodhästen ligger
//! fikapausen (../../nalle-flow/fika, PLATS=floden). Vägen in: STOPP=vagen-in-floden, GLID=1.
use crate::{floden::{Djur, BG_FAS, FLODEN, FLODHASTEN, KROKODILEN, NOSHORNINGEN, STRUTSEN}, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use crate::{floden::liv_sak, paris_vag::{ute_saker, ute_tid}};
use kresa_utsidan::{Lager, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [79.5, 794.5];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(STRUTSEN, None);
    let b = StoppFilm::new(NOSHORNINGEN, Some(&a));
    let c = StoppFilm::new(KROKODILEN, Some(&b));
    let d = StoppFilm::efter(FLODHASTEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// ett av stoppen med sina grannar
pub struct Flod { f: [StoppFilm; 4], i: usize }
impl Flod { pub fn new(i: usize) -> Self { Flod { f: stoppen(), i } } }
impl Video for Flod {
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

/// vägen in utifrån: strandens träd, buske, vass och sten är fönstrets egna (`ute_saker` i paris_vag.rs), så att inget dyker upp när kameran går in i bussen (Sanna 28/12: "polish transition the tree appear suddenly")
const UTE: Lager = Lager { bakgrund: "floden-himmel.jpg", saker: &[], tuvor: &[], tuvfarg: ["#7FA04C", "#7FA04C"] };
fn vag_sak<'a>(t: f64, b: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { liv_sak(if b.0 == "flod-vassliten.png" { t } else { ute_tid(t) }, b, l, ctx) }   // vassen i förgrunden går på landskapets egen klocka
pub struct VagenInFloden(VagenIn);
impl VagenInFloden {
    pub fn new() -> Self {
        let vag = StoppFilm::new(STRUTSEN, None).fl_vag(Djur::Struts); let mut v = VagenIn::new(Lager { saker: ute_saker(&vag), ..UTE });
        v.prov.land = kresa_savann::Land { liv: FLODEN.liv.map(|(bak, _)| (bak, vag_sak as _)), ..FLODEN }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vag;   // samma träd före och efter klippet till strutsens stopp
        VagenInFloden(v)
    }
}
impl Video for VagenInFloden {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
