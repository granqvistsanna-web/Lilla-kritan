//! 134 Bussen till London, skarvarna (som kapstaden_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan pelikanen och klocktornet ligger fikapausen
//! (../../nalle-flow/fika, PLATS=london). Vägen in: STOPP=vagen-in-london, GLID=1. Klocktornet har tre raka klipp utifrån, med stilla kamera: hela tornet vid floden, urtavlan, hela tornet.
use crate::{bump, kopenhamn::bild, london::*, london_matt::*, mjuk, paris::{defs, liv_sak}, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [88.1667, 800.4999925926003];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(KORPEN, None);
    let b = StoppFilm::new(RODA, Some(&a));
    let c = StoppFilm::new(PELIKANEN, Some(&b));
    let d = StoppFilm::efter(KLOCKTORNET, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran utifrån (m) och var bussen står
const KAM: [f32; 3] = [0.0, 0.60, 2.9];
const BUSS: f64 = -0.42;
/// urtavlans radie i närbilden (px i bild), mitt i bild
const NAR_R: f64 = 415.;

pub struct London { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl London {
    pub fn new(i: usize) -> Self {
        let p = London { f: stoppen(), i, ute: (i == 3).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    /// nallens läge i bussfönstret i klippet utifrån, och tiderna till ljudet. I närbilden på urtavlan syns bussen inte
    fn skriv(&self, fil: &str) {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let f = u.f as f64; let m = slagen(tt.namn);
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if !utifran(Djur::Torn, tt, t) || nara(&m, t) { return format!("{t:.4} -9000 -9000 10 0"); }
            let k = Vec3::from_array(KAM); let q = u.nalle_px(k, BUSS as f32); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-torn-lage.txt"), rader.join("\n") + "\n").expect("läget utifrån");
        let par = [("ut", m.ut), ("m42", m.m42), ("nar", m.nar), ("hopp", m.hopp), ("m43", m.m43), ("slag1", m.slag[0]), ("vid", m.vid), ("slag2", m.slag[1]), ("slag3", m.slag[2]), ("m44", m.m44), ("inn", m.inn)];
        std::fs::write(format!("{fil}-torn-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("tiderna utifrån");
    }
    fn utsidan<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let m = slagen(tt.namn); let min = visarvinkel(t - m.hopp);
        let inne = if nara(&m, t) {
            // urtavlan nära, mitt i bild: tornets vägg bakom, tavlan med tolv streck, visarna och ringen från första slaget
            let h = NAR_R / NARVAGG_TAVLA[2]; let w = h * NARVAGG.1; let (x, y) = (960. - NARVAGG_TAVLA[0] * w, 540. - NARVAGG_TAVLA[1] * h); let skak = 1.2 * bump(t, m.hopp + 0.12, 0.12);
            fframes::svgr!(<g filter="url(#boil-ut)">{ctx.get_image(NARVAGG.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />))}<g transform={format!("translate(0 {skak:.2})")}>{bild(URTAVLA, 960., 540. + NAR_R, 2. * NAR_R, false, ctx)}{visare(960., 540., NAR_R, min)}</g>{ring(960., 540., NAR_R, t - m.slag[0])}</g>)
        } else {
            // precis det som syns i fönstret i klippet, utan fönstret: himlen, husen, floden, bron och tornet. Bara bussen kommer till (Sanna 28/12: "integrate big ben more in city view")
            let g = &self.f[3]; let s = g.s(t); let bx = s * 0.15 + BG_FAS; let i0 = (bx / 1640.).floor() as i64; let x0 = g.lag_x - s;
            let him: Vec<Svgr<'a>> = ctx.get_image("london.jpg").map(|im| (i0 - 1..i0 + 3).map(|i| { let x0 = i as f64 * 1640. - bx; let (x, sx) = if i.rem_euclid(2) == 1 { (x0 + 1641.5, -1) } else { (x0, 1) }; fframes::svgr!(<image transform={format!("translate({x:.1} -40) scale({sx} 1)")} href={im.href()} width="1645" height="922" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
            let ruta = "translate(36 30) scale(1.1268)"; let [cx, cy, r] = tavlan(x0); let ringar: Vec<Svgr<'a>> = m.slag.iter().map(|s| ring(cx, cy, r, t - s)).collect();
            fframes::svgr!(<g><g transform={ruta}>{him}</g><g filter="url(#boil-ut)"><g transform={ruta}><g transform="translate(0 -40)">{gata(t + klockan0(), bx, HUS_Y, ctx)}{ringar}</g>{g.lo_landskap(Djur::Torn, t, s, ctx)}</g></g>
                {u.rita_buss(Vec3::from_array(KAM), t, Bussen { x: BUSS as f32, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx)}</g>)
        };
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {inne}
        </svg>)
    }
}
/// närbilden på urtavlan
fn nara(m: &Slagen, t: f64) -> bool { let t = t + 1e-3; t >= m.nar && t < m.vid }
impl Video for London {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i);
        if i == 3 && utifran(Djur::Torn, &self.f[i].t, t) { return self.utsidan(t, ctx); }
        let paus = |i: usize| if i == 2 { FIKA[0] } else { 0. };   // efter stopp i
        let fore: Vec<_> = i.checked_sub(1).map(|j| (&self.f[j], self.f[j].slut() + paus(j) + t)).into_iter().collect();
        let efter: Vec<_> = self.f.get(i + 1).map(|f| (f, t - self.f[i].slut() - paus(i))).into_iter().collect();
        self.f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: gatan med tegelhusen och kiosken ligger i landskapet (`gata`). Inga djur, ingen röd buss och inget torn
const UTE: Lager = Lager { bakgrund: "london.jpg", saker: &[], tuvor: &[], tuvfarg: ["#8FB56C", "#8FB56C"] };
/// grästuvan och grinden utifrån är samma saker som i fönstret (`vagen(Korp)`), räknade baklänges till sin plats när glidet genom bussen börjar: som `ute_saker` i helsingfors_vag.rs, så att inget byts i skarven (Sanna 28/12)
fn ute_saker() -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + 6.6); let x0 = StoppFilm::new(KORPEN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vagen(Djur::Korp).iter().map(|&((fil, bh), x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x0 + x)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    Box::leak(v.into_boxed_slice())
}
/// utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i helsingfors_vag.rs
const BX_UTE: f64 = BG_FAS + 540.;
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.5;
pub struct VagenInLondon(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på gatan; de glider ner på plats medan kameran går in mot fönstret (provets klocka)
fn gatan_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let y = HUS_Y - 18. * (1. - mjuk((t - 11.45) / 1.5)); if bx != 0. { return gata(t, bx, y, ctx); } fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{gata(t, BX_UTE, y, ctx)}</g>) }
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i kapstaden_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder korpens hela landskap (se kapstaden_vag.rs)
const LANDSKAPET: &str = "landskapet";
/// korpens hela landskap i vägen in: x är var `lag_x` ligger i fönstret, provets klocka är KLIPP när stoppet börjar
fn korpens<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return liv_sak(t, sak, l, ctx); } let f = StoppFilm::new(KORPEN, None); f.lo_landskap(Djur::Korp, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInLondon {
    pub fn new() -> Self {
        let mut v = VagenIn::new(Lager { saker: ute_saker(), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((gatan_ute, korpens)), ..LONDON }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(KORPEN, None).lag_x, 0., 0.)];   // hela landskapet före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInLondon(v)
    }
}
impl Video for VagenInLondon {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
