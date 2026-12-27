//! Hjältebilden till miniatyren (skillen miniatyrer): savannens djur stora i förgrunden, nallen liten i bussens fönster bakom dem
//! (Sanna 2026-12-22: "more focus on savanna animals and small teddy"). STOPP=mini, en stillbild. Vänstra tredjedelen täcks av strimman.
use crate::{tona_in, Lage, StoppFilm, HEIGHT, WIDTH};
use fframes::{three_d::vec3, AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, SAVANNEN};

/// djuren bakifrån och fram: vilket stopp, x och fötternas y i bild, höjd (px), spegelvänd
const DJUR: [(usize, f64, f64, f64, bool); 3] = [(0, 860., 960., 740., true), (3, 1690., 960., 390., false), (1, 1190., 1015., 385., false)];
/// bussen: mitten i x, hjulens y i bild och kamerans avstånd (m)
const BUSS: (f32, f32, f32) = (1560., 800., 0.86);

pub struct Miniatyr { djur: [StoppFilm; 4], ute: VagenIn }
impl Miniatyr {
    pub fn new(djur: [StoppFilm; 4]) -> Self { let mut ute = VagenIn::new(SAVANNEN); ute.nalle_h = 0.036; Miniatyr { djur, ute } }
}
impl Video for Miniatyr {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(1.) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::from(vec![]) }
    fn render_frame<'a>(&'a self, _: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let djur: Vec<Svgr<'a>> = DJUR.iter().map(|&(i, x, y, h, vand)| {
            let (d, st) = (&self.djur[i], &self.djur[i].stopp);
            let s = h / st.rigg_h;
            let l = Lage { bl: 1., gl: 1., skala: 1., snabel: if i == 3 { 24. } else { 0. }, huvud: if i == 3 { 5. } else { 0. }, ..Default::default() };
            let tr = format!("translate({x} {y}) scale({:.4} {s:.4}) translate({} {})", if vand { -s } else { s }, -st.fot[0], -st.fot[1]);
            fframes::svgr!(<g><ellipse cx={x} cy={y} rx={0.42 * h.min(480.)} ry="16" fill="#8A5A28" opacity="0.22" /><g transform={tr}>{d.docka(&l, ["m0", "m1", "m2", "m3"][i], ctx)}</g></g>)
        }).collect();
        let (bx, by, d) = BUSS;
        let k = vec3((960. - bx) * d / self.ute.f, (by - 540.) * d / self.ute.f, d);
        let buss = self.ute.rita_buss(k, 0., Bussen { x: 0., hopp: 0., nos: 0., rull: 0. }, Ute { glad: 1., vrid: -16., ..Default::default() }, ctx);
        let bg = ctx.get_image(SAVANNEN.bakgrund).map(|im| fframes::svgr!(<image href={im.href()} y="-20" width="1920" height="1100" preserveAspectRatio="none" />));
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(0.)}<defs>{tona_in()}</defs>
            {Svgr::from(bg)}{buss}{djur}
        </svg>)
    }
}
