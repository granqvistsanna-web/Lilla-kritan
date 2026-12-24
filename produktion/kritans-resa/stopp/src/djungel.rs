//! 107 Bussen till djungeln, skarvarna (som isen.rs): de fyra stoppen på samma sträcka och klocka, så att träden, floden och buskarna är desamma på båda
//! sidor om varje klipp. Mellan sengångaren och papegojan ligger fikapausen (../../nalle-flow/fika, PLATS=djungeln). Vägen in: STOPP=vagen-in-djungeln, GLID=1.
use crate::{djungeln::{Djur, APAN, DJUNGELN, GRODAN, PAPEGOJAN, SENGANGAREN}, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_utsidan::{Lager, Sak, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [75.96666666666667, 793.4999962963017];

pub fn stoppen() -> [StoppFilm; 4] {
    let groda = StoppFilm::new(GRODAN, None);
    let apa = StoppFilm::new(APAN, Some(&groda));
    let seng = StoppFilm::new(SENGANGAREN, Some(&apa));
    let papegoja = StoppFilm::efter(PAPEGOJAN, Some(&seng), FIKA);
    [groda, apa, seng, papegoja]
}

/// ett av stoppen med sina grannar
pub struct Djungel { f: [StoppFilm; 4], i: usize }
impl Djungel {
    pub fn new(i: usize) -> Self { Djungel { f: stoppen(), i } }
}
impl Video for Djungel {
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

/// vägen in utifrån: samma mark som i fönstret, träd och buskar bakom bussen
const UTE: Lager = Lager { bakgrund: "djungel.jpg",
    saker: &[Sak { fil: "djungel-trad-stort.png", bh: 569. / 665., x: 250., y: 782., h: 610. }, Sak { fil: "djungel-planta.png", bh: 475. / 347., x: 560., y: 792., h: 130. },
        Sak { fil: "djungel-planta.png", bh: 475. / 347., x: 1330., y: 792., h: 160. }, Sak { fil: "djungel-trad-stort.png", bh: 569. / 665., x: 1690., y: 782., h: 670. }],
    tuvor: &[], tuvfarg: ["#5FA66A", "#5FA66A"] };
pub struct VagenInDjungeln(VagenIn);
impl VagenInDjungeln {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = DJUNGELN;
        v.prov.extra = StoppFilm::new(GRODAN, None).dj_vag(Djur::Groda);   // samma träd före och efter klippet till grodans stopp
        VagenInDjungeln(v)
    }
}
impl Video for VagenInDjungeln {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
