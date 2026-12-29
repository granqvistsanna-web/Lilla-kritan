//! 120 Bussen till havet, skarvarna (som flod.rs): de fyra stoppen på samma sträcka och klocka. Mellan bläckfisken och delfinen ligger
//! fikapausen (../../nalle-flow/fika, PLATS=havet). Vägen in: STOPP=vagen-in-havet, GLID=1.
use crate::{havet::*, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_utsidan::{Lager, Sak, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [80.5, 800.4999925926049];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(KRABBAN, None);
    let b = StoppFilm::new(SKOLDPADDAN, Some(&a));
    let c = StoppFilm::new(BLACKFISKEN, Some(&b));
    let d = StoppFilm::efter(DELFINEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// ett av stoppen med sina grannar
pub struct Hav { f: [StoppFilm; 4], i: usize }
impl Hav { pub fn new(i: usize) -> Self { Hav { f: stoppen(), i } } }
impl Video for Hav {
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

/// vägen in utifrån (bussprovets bild, godkänd 25/12): revväggen till höger, korallerna och sjögräset till vänster. Bussen stannar mitt i bild som i de andra
/// resorna, så revet står längre åt höger än i provet. Vänsterkanten (x 1546) är utanför bakre fönstrets sikt i hela glidet: det kommer aldrig förbi i fönstret
const UTE: Lager = Lager { bakgrund: "havet.jpg",
    saker: &[Sak { fil: REV.0, bh: -REV.1, x: 2285., y: 800., h: 720. }, Sak { fil: HOGT.0, bh: HOGT.1, x: 120., y: 800., h: 420. }, Sak { fil: ROSA.0, bh: ROSA.1, x: 300., y: 814., h: 335. },
        Sak { fil: SVAMP.0, bh: SVAMP.1, x: 180., y: 832., h: 150. }, Sak { fil: KUPOL.0, bh: KUPOL.1, x: 420., y: 838., h: 72. },
        // gömda bakom bussen: gräset och korallen som syns genom rutan i glidet (samma som i krabbans väg, omräknade till det här lagret)
        Sak { fil: HOGT.0, bh: HOGT.1, x: 992., y: 792., h: 286. }, Sak { fil: ROSA.0, bh: ROSA.1, x: 1085., y: 797., h: 220. }],
    tuvor: &[], tuvfarg: ["#7FA04C", "#7FA04C"] };
/// bussens mitt i bild när den rullar in (som buss_x i ../../utsidan), och bakhjulen
fn buss_px(t: f64) -> f64 { let u = (t / 1.8).clamp(0., 1.); 960. - 1629. * (1. - u) * (1. - u) }
/// framför bussen: småbubblor efter den, sand som lägger sig runt hjulen när den stannar, och grupperna närmast oss
fn ute_fram<'a>(t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let efter: Vec<Svgr<'a>> = [(0.75, 640., 9.), (0.95, 700., 7.), (1.2, 610., 11.), (1.5, 660., 8.), (1.95, 620., 9.), (2.15, 600., 7.)].iter().map(|&(t0, y, r)| bubblor(t, buss_px(t0) - 310., y, &[(t0, 0., r)])).collect();
    let revet: Vec<Svgr<'a>> = (0..3).map(|i| bubblor(t, 1580. + 8. * i as f64, 560., &[(2.6 + 0.5 * i as f64, 0., 6. + i as f64), (6.2 + 0.4 * i as f64, 4., 7.)])).collect();
    let sand: Vec<Svgr<'a>> = [(810., 0.), (1112., 0.08)].iter().map(|&(x, d)| sandmoln(x, 846., 95., (t - 1.55 - d) / 2.6)).collect();
    fframes::svgr!(<g>{efter}{revet}{sand}
        {stall(t, KNIPPE, 520., 950., 120., false, 0., ctx)}{stall(t, STEN_LITEN, 1235., 950., 62., false, 0., ctx)}{stall(t, MELLAN, 1430., 936., 195., true, 0., ctx)}
        {stall(t, FRAM_TEAL, 30., 1170., 400., false, 0., ctx)}{stall(t, FRAM_KUPOL, 215., 1150., 165., false, 0., ctx)}{stall(t, FRAM_GRON, 1880., 1160., 390., false, 0., ctx)}</g>)
}
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInHavet(VagenIn);
impl VagenInHavet {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = HAVET; v.prov.bg_fas = BG_FAS;
        v.prov.extra = StoppFilm::new(KRABBAN, None).hv_vag(Djur::Krabba);   // samma saker före och efter klippet till krabbans stopp
        v.glas = Some(|t| 1. - (t - 8.7).clamp(0., 1.));                     // borta precis innan kameran glider in (9,8)
        v.fram = Some(ute_fram); v.vila = VILA;
        VagenInHavet(v)
    }
}
impl Video for VagenInHavet {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
