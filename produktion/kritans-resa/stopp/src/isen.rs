//! 106 Bussen till isen, skarvarna: de fyra stoppen på samma sträcka och klocka, från vägen in till sista stoppet, så att landskapet
//! fortsätter i stället för att börja om. Varje stopp ritar också grannstoppens landskap (hålet, drivorna, havet). Mellan valen och
//! isbjörnen ligger fikapausen (../../nalle-flow/fika, PLATS=isen). Vägen in är ../../utsidan med isens lager (STOPP=vagen-in-isen, GLID=1).
use crate::{isbjornen::ISBJORNEN, raven::RAVEN, salen::{ISEN, SALEN}, valen::VALEN, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_utsidan::{Lager, Sak, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [73.93333333333334, 798.4999962962969];

pub fn stoppen() -> [StoppFilm; 4] {
    let sal = StoppFilm::new(SALEN, None);
    let rav = StoppFilm::new(RAVEN, Some(&sal));
    let val = StoppFilm::new(VALEN, Some(&rav));
    let bjorn = StoppFilm::efter(ISBJORNEN, Some(&val), FIKA);
    [sal, rav, val, bjorn]
}

/// ett av stoppen med sina grannar
pub struct Isen { f: [StoppFilm; 4], i: usize }
impl Isen {
    pub fn new(i: usize) -> Self { Isen { f: stoppen(), i } }
}
impl Video for Isen {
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

/// vägen in utifrån: samma kullar som i fönstret, isblock och drivor bakom bussen. En hög ligger över bakgrundens spegelskarv
const UTE: Lager = Lager { bakgrund: "isen.jpg",
    saker: &[Sak { fil: "isen-pelare.png", bh: 137. / 383., x: 215., y: 690., h: 190. }, Sak { fil: "isen-block-1.png", bh: 278. / 185., x: 420., y: 700., h: 105. },
        Sak { fil: "isen-driva-lag.png", bh: 601. / 212., x: 1370., y: 706., h: 92. }, Sak { fil: "isen-block-2.png", bh: 377. / 274., x: 1650., y: 700., h: 150. },
        Sak { fil: "isen-hog.png", bh: 2.9, x: 1285., y: 1030., h: 150. }],
    tuvor: &[], tuvfarg: ["#FFFFFF", "#FFFFFF"] };
pub struct VagenInIsen(VagenIn);
impl VagenInIsen {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = ISEN;
        v.prov.fri = vec![StoppFilm::new(SALEN, None).fri()];   // som i sälens stopp
        VagenInIsen(v)
    }
}
impl Video for VagenInIsen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
