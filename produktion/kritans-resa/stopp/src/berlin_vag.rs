//! 128 Bussen till Berlin, skarvarna (som paris_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan vildsvinet och stenbjörnen ligger fikapausen
//! (../../nalle-flow/fika, PLATS=berlin). Vägen in: STOPP=vagen-in-berlin, GLID=1.
use crate::{berlin::*, berlin_matt::*, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_utsidan::{Lager, Sak, VagenIn};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [79.93333333333334, 795.4999925926003];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(SPARVEN, None);
    let b = StoppFilm::new(SPARVAGNEN, Some(&a));
    let c = StoppFilm::new(VILDSVINET, Some(&b));
    let d = StoppFilm::efter(STENBJORNEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// ett av stoppen med sina grannar
pub struct Berlin { f: [StoppFilm; 4], i: usize }
impl Berlin {
    pub fn new(i: usize) -> Self {
        let p = Berlin { f: stoppen(), i };
        // klippen utan nalle (nalle-flow/lagg-pa-berlin.py), och björnens tider till ljudet och texten
        if let (3, Ok(fil)) = (i, std::env::var("KAMERA")) {
            let rader: Vec<String> = [Djur::Sparv, Djur::Vagn, Djur::Svin, Djur::Bjorn].iter().zip(&p.f).map(|(&d, f)| { let i: Vec<f64> = (0..(f.t.slut * 30.) as usize).map(|j| j as f64 / 30.).filter(|&t| utan_nalle(d, &f.t, t)).collect(); format!("{} {:.4} {:.4}", f.stopp.djur, i[0], i[i.len() - 1] + 1. / 30.) }).collect();
            std::fs::write(format!("{fil}-berlin-utan.txt"), rader.join("\n") + "\n").expect("klippen utan nalle");
            let b = bjornen(&p.f[3].t); std::fs::write(format!("{fil}-berlin-bjorn.txt"), format!("sten {:.3}\nm_sten {:.3}\nslapper {:.3}\nlandar {:.3}\nm_djur {:.3}\n", b[0], b[1], b[2], b[3], b[4])).expect("björnens tider");
        }
        p
    }
}
impl Video for Berlin {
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

/// vägen in utifrån: två gatlyktor och lindar på rad på den grå gatan; husraden ligger redan i landskapet (`gata`). Inga djur, inga skenor och ingen port
const UTE: Lager = Lager { bakgrund: "berlin.jpg",
    saker: &[Sak { fil: LYKTA.0, bh: LYKTA.1, x: 330., y: 842., h: 470. }, Sak { fil: LYKTA.0, bh: LYKTA.1, x: 1660., y: 842., h: 470. }, Sak { fil: LIND.0, bh: LIND.1, x: 1400., y: 840., h: 450. }, Sak { fil: LIND_LAGT.0, bh: LIND_LAGT.1, x: 700., y: 838., h: 400. }],
    tuvor: &[], tuvfarg: ["#9FB58A", "#9FB58A"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInBerlin(VagenIn);
/// som paris_vag.rs: husen står längre bak i helbilden utifrån, och glider ner på plats medan kameran går in mot fönstret
fn gatan_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { gata(t, bx, 716. - 50. * (1. - crate::mjuk((t - 11.45) / 1.5)), ctx) }
impl VagenInBerlin {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = kresa_savann::Land { liv: Some((gatan_ute, crate::paris::liv_sak)), ..BERLIN }; v.prov.bg_fas = BG_FAS;
        let sparven = StoppFilm::new(SPARVEN, None); v.prov.extra = sparven.be_vag(Djur::Sparv);   // samma lyktor och träd före och efter klippet till sparvens stopp
        v.prov.extra.push((HACK.0, HACK.1, sparven.lag_x - 330., 770., 158.));   // sparvens första häck (berlin.rs, scenen): den syns redan i klippets kant
        v.vila = VILA;
        VagenInBerlin(v)
    }
}
impl Video for VagenInBerlin {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
