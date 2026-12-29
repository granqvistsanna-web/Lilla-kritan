//! 110 Bussen till floden, skarvarna (som djungel.rs): de fyra stoppen på samma sträcka och klocka. Mellan krokodilen och flodhästen ligger
//! fikapausen (../../nalle-flow/fika, PLATS=floden). Vägen in: STOPP=vagen-in-floden, GLID=1.
use crate::{floden::{Djur, BG_FAS, FLODEN, FLODHASTEN, KROKODILEN, NOSHORNINGEN, STRUTSEN}, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use crate::{floden::{liv_bak, liv_sak}, mjuk, paris_vag::{ute_saker, ute_tid}};
use kresa_utsidan::{Lager, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [78.6, 794.5];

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
/// utifrån går stranden högre upp (bildens egen sand, uttänjd), så att träden står på land och inte i vattnet (Sanna 29/12: "trees should not grow in the water").
/// Åkningen in tar tillbaka den till fönstrets läge, som husen i Paris (`gatan_ute`). bx = 0: utifrån
fn strand_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = 1. - mjuk((t - 11.45) / 1.5); if bx != 0. || k <= 0. { return liv_bak(t, bx, ctx); }
    let y = 696. - UTE_SAND * k; let h = (923. - y) * 923. / (923. - 696.);   // bildens y 696 (strax ovanför strandkanten) hamnar på y, nederkanten ligger kvar
    let sand = ctx.get_image("floden-himmel.jpg").map(|im| fframes::svgr!(<g mask="url(#sandmask)"><image href={im.href()} x="0" y={923. - h} width="1641" height={h} preserveAspectRatio="none" /><image transform="translate(3280 0) scale(-1 1)" href={im.href()} x="0" y={923. - h} width="1641" height={h} preserveAspectRatio="none" /></g>));
    fframes::svgr!(<g>{liv_bak(t, bx, ctx)}<linearGradient id="sandton" gradientUnits="userSpaceOnUse" x1="0" y1={y - 10.} x2="0" y2={y + 4.}><stop offset="0" stop-color="#000000" /><stop offset="1" stop-color="#FFFFFF" /></linearGradient>
        <mask id="sandmask" maskUnits="userSpaceOnUse" x="0" y="0" width="3280" height="923"><rect x="0" y={y - 10.} width="3280" height="500" fill="url(#sandton)" /></mask>{Svgr::from(sand)}</g>)
}
const UTE_SAND: f64 = 74.;
pub struct VagenInFloden(VagenIn);
impl VagenInFloden {
    pub fn new() -> Self {
        let vag = StoppFilm::new(STRUTSEN, None).fl_vag(Djur::Struts); let mut v = VagenIn::new(Lager { saker: ute_saker(&vag), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((strand_ute, vag_sak)), ..FLODEN }; v.prov.bg_fas = BG_FAS;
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
