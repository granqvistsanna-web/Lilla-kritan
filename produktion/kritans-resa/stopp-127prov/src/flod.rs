//! 110 Bussen till floden, skarvarna (som djungel.rs): de fyra stoppen på samma sträcka och klocka. Mellan krokodilen och flodhästen ligger
//! fikapausen (../../nalle-flow/fika, PLATS=floden). Vägen in: STOPP=vagen-in-floden, GLID=1.
use crate::{floden::{Djur, BG_FAS, FLODEN, FLODHASTEN, KROKODILEN, NOSHORNINGEN, STRUTSEN}, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_utsidan::{Lager, Sak, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [79.4333, 795.5];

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

/// vägen in utifrån: samma strand som i fönstret, träd, buske och vass bakom bussen
const UTE: Lager = Lager { bakgrund: "floden-himmel.jpg",
    saker: &[Sak { fil: "flod-trad.png", bh: 1606. / 1232., x: 215., y: 842., h: 600. }, Sak { fil: "flod-sten.png", bh: 500. / 150., x: 520., y: 850., h: 62. },
        Sak { fil: "flod-buske.png", bh: 1050. / 747., x: 1300., y: 846., h: 210. }, Sak { fil: "flod-nackros.png", bh: 200. / 119., x: 420., y: 772., h: 70. },
        Sak { fil: "flod-papyrus.png", bh: 440. / 616., x: 1510., y: 836., h: 370. }, Sak { fil: "flod-vass.png", bh: 704. / 1193., x: 1660., y: 838., h: 420. }, Sak { fil: "flod-vass.png", bh: 704. / 1193., x: 1780., y: 844., h: 470. }],
    tuvor: &[], tuvfarg: ["#7FA04C", "#7FA04C"] };
pub struct VagenInFloden(VagenIn);
impl VagenInFloden {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = FLODEN; v.prov.bg_fas = BG_FAS;
        v.prov.extra = StoppFilm::new(STRUTSEN, None).fl_vag(Djur::Struts);   // samma träd före och efter klippet till strutsens stopp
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
