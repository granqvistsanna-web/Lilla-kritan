//! 123 Bussen till Madagaskar, skarvarna (som hav.rs): de fyra stoppen på samma sträcka och klocka. Mellan geckon och kameleonten ligger
//! fikapausen (../../nalle-flow/fika, PLATS=madagaskar). Vägen in: STOPP=vagen-in-madagaskar, GLID=1.
use crate::{mada_matt::*, madagaskar::*, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use crate::paris_vag::{ute_saker, ute_tid};
use kresa_utsidan::{Lager, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [80.46666666666667, 793.4999962963017];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(LEMUREN, None);
    let b = StoppFilm::new(FLAMINGON, Some(&a));
    let c = StoppFilm::new(GECKON, Some(&b));
    let d = StoppFilm::efter(KAMELEONTEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// ett av stoppen med sina grannar
pub struct Mada { f: [StoppFilm; 4], i: usize }
impl Mada { pub fn new(i: usize) -> Self { Mada { f: stoppen(), i } } }
impl Video for Mada {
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

/// vägen in utifrån: höga baobabträd, torrt gräs och röd jord. Träden och gräset är fönstrets egna (`ute_saker` i paris_vag.rs), så att inget dyker upp när kameran går in i bussen (krav 1)
const UTE: Lager = Lager { bakgrund: "madagaskar.jpg",
    saker: &[],
    tuvor: &[], tuvfarg: ["#B9C07A", "#B9C07A"] };
fn vag_sak<'a>(t: f64, b: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { MADAGASKAR.liv.map(|(_, sak)| sak(ute_tid(t), b, l, ctx)).into() }
/// framför bussen: några tuvor och rosa blommor på den röda jorden
fn ute_fram<'a>(t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    fframes::svgr!(<g>{stall(t, TUVA, 330., 985., 96., false, 0., ctx)}{stall(t, BLOMMOR, 1330., 982., 84., true, 0., ctx)}{stall(t, TUVA, 1500., 1000., 116., true, 0., ctx)}{stall(t, GRAS2, 60., 1120., 300., false, 0., ctx)}{stall(t, GRAS1, 1880., 1130., 330., true, 0., ctx)}</g>)
}
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.4;
pub struct VagenInMadagaskar(VagenIn);
impl VagenInMadagaskar {
    pub fn new() -> Self {
        let vag = StoppFilm::new(LEMUREN, None).md_vag(Djur::Lemur); let mut v = VagenIn::new(Lager { saker: ute_saker(&vag), ..UTE });
        v.prov.land = kresa_savann::Land { liv: MADAGASKAR.liv.map(|(bak, _)| (bak, vag_sak as _)), ..MADAGASKAR }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vag;   // samma saker före och efter klippet till lemurens stopp
        v.fram = Some(ute_fram); v.vila = VILA;
        VagenInMadagaskar(v)
    }
}
impl Video for VagenInMadagaskar {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
