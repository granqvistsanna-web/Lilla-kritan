//! 128 Bussen till Berlin, skarvarna (som paris_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan vildsvinet och stenbjörnen ligger fikapausen
//! (../../nalle-flow/fika, PLATS=berlin). Vägen in: STOPP=vagen-in-berlin, GLID=1.
use crate::{berlin::*, berlin_matt::*, StoppFilm, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_utsidan::{Lager, Sak, VagenIn, K0, K1};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [80.33333333333333, 795.4999925926003];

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

/// vägen in utifrån: lyktorna och linden är fönstrets egna (`ute_saker`), husraden med sina träd ligger i landskapet (`gata`). Inga djur, inga skenor och ingen port
const UTE: Lager = Lager { bakgrund: "berlin.jpg", saker: &[], tuvor: &[], tuvfarg: ["#9FB58A", "#9FB58A"] };
/// bussen står på samma plats i landskapet som i fönsterbilden när kameran åkt in: utsidans klocka + 6,6 (som helsingfors_vag.rs)
const UTE_KLOCKA: f64 = 6.6;
/// provets klocka när vägen in slutar och sparvens stopp börjar
const KLIPP: f64 = 21.2;
/// samma lyktor och lind som i fönstret (`vagen(Sparv)`), räknade baklänges till den plats de har när glidet genom bussen börjar, som `ute_saker` i helsingfors_vag.rs.
/// Då står landskapet still i skarven (Sanna 28/12: "polish transition so bg dont jump")
fn ute_saker() -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + UTE_KLOCKA); let x0 = StoppFilm::new(SPARVEN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vagen(Djur::Sparv).iter().map(|&((fil, bh), x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x0 + x)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    Box::leak(v.into_boxed_slice())
}
/// vinden på sakernas klocka: utsidans tid är delens egen, fönstrets är provets
fn vag_sak<'a>(t: f64, b: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { crate::paris::liv_sak(if t < 13. { t + UTE_KLOCKA } else { t } - KLIPP, b, l, ctx) }
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInBerlin(VagenIn);
/// som paris_vag.rs: husen står längre bak i helbilden utifrån, och glider ner på plats medan kameran går in mot fönstret
/// Utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i helsingfors_vag.rs
const BX_UTE: f64 = BG_FAS + 540.;
fn gatan_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let y = 716. - 50. * (1. - crate::mjuk((t - 11.45) / 1.5)); if bx != 0. { return gata(t, bx, y, ctx); }
    fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{gata(t, BX_UTE, y, ctx)}</g>)
}
impl VagenInBerlin {
    pub fn new() -> Self {
        let mut v = VagenIn::new(Lager { saker: ute_saker(), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((gatan_ute, vag_sak)), ..BERLIN }; v.prov.bg_fas = BG_FAS;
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
