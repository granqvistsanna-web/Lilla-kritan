//! 134 Bussen till London, skarvarna (som kapstaden_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan pelikanen och klocktornet ligger fikapausen
//! (../../nalle-flow/fika, PLATS=london). Vägen in: STOPP=vagen-in-london, GLID=1. Klocktornet har tre raka klipp utifrån, med stilla kamera: hela tornet vid floden, urtavlan, hela tornet.
use crate::{bump, kopenhamn::{bild, krus}, london::*, london_matt::*, mjuk, paris::{defs, liv_sak, skugga, stall}, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [78.3, 800.4999925925974];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(KORPEN, None);
    let b = StoppFilm::new(RODA, Some(&a));
    let c = StoppFilm::new(PELIKANEN, Some(&b));
    let d = StoppFilm::efter(KLOCKTORNET, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran utifrån (m) och var bussen står
const KAM: [f32; 3] = [0.0, 0.30, 2.9];
const BUSS: f64 = -0.42;
/// tornet i helbilden utifrån: x, z (m), höjden (m)
const TORNET: (f64, f32, f64) = (0.40, -0.70, 1.40);
/// allt står på kajen framför floden: så långt ner i bild (px) flyttas bussen, och tornet, trädet och rosorna
const KAJ: [f64; 2] = [212., 222.];
/// bussen i samma bild är så här mycket större, kring hjulens linje mitt under bussen: skalan, x och y i bild
const STOR: [f64; 3] = [1.42, 644., 768.];
/// urtavlans radie i närbilden (px i bild), mitt i bild
const NAR_R: f64 = 415.;

pub struct London { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl London {
    pub fn new(i: usize) -> Self {
        let p = London { f: stoppen(), i, ute: (i == 3).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    /// nallens läge i bussfönstret i klippet utifrån, före KAJ och STOR (nallen ritas i bussens grupp och följer med), och tiderna till ljudet. I närbilden på urtavlan syns bussen inte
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
            let k = Vec3::from_array(KAM); let f = u.f as f64; let px = |x: f64, y: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m + KAJ[1], m] };
            let sak = |b, x: f64, z: f32, h: f64, vand: bool| { let p = px(x, 0., z); stall(t, b, p[0], p[1], h * p[2], vand, 0., ctx) };
            let vy = Svgr::from(ctx.get_image("london-flod.jpg").map(|im| fframes::svgr!(<image href={im.href()} x="-8" y="-4" width="1936" height="1089" preserveAspectRatio="none" />)));
            let q = px(TORNET.0, 0., TORNET.1); let h = TORNET.2 * q[2]; let (cx, cy, r) = (q[0] + TAVLA[0] * h, q[1] - h + TAVLA[1] * h, TAVLA[2] * h); let bw = 1240.;
            let ringar: Vec<Svgr<'a>> = m.slag.iter().map(|s| ring(cx, cy, r, t - s)).collect();
            fframes::svgr!(<g>{vy}{krus(t, 200., 1080. * FLOD_Y[0] + 8., 1080. * FLOD_Y[1] - 8., 1920., 0.6)}
                <g filter="url(#boil-ut)">{bild(MOLN, 330. + 3. * t, 210., 92., false, ctx)}{bild(MOLN, 1560. + 3. * t, 150., 70., false, ctx)}{bild(BRO, 1080. * FLOD_Y[2], 1080. * (FLOD_Y[1] - 0.006), bw / BRO.1, false, ctx)}
                    {skugga(q[0], q[1] - 2., 0.55 * h * TORN.1, 1.)}{torn(q[0], q[1], h, false, min, ctx)}{ringar}{sak(TRAD, 0.98, -0.72, 0.55, false)}{sak(ROSBUSKE, 0.72, -0.55, 0.10, false)}</g>
                <g transform={format!("translate({} {}) scale({}) translate({} {})", STOR[1], STOR[2] + KAJ[0], STOR[0], -STOR[1], -STOR[2])}>{u.rita_buss(k, t, Bussen { x: BUSS as f32, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx)}</g></g>)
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

/// vägen in utifrån: gatan med tegelhusen ligger i landskapet (`gata`), framför står ett par rosenbuskar. Inga djur, ingen röd buss och inget torn
const UTE: Lager = Lager { bakgrund: "london.jpg",
    saker: &[Sak { fil: ROSBUSKE.0, bh: ROSBUSKE.1, x: 300., y: 846., h: 150. }, Sak { fil: ROSBUSKE.0, bh: ROSBUSKE.1, x: 1660., y: 846., h: 165. }],
    tuvor: &[], tuvfarg: ["#8FB56C", "#8FB56C"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInLondon(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på gatan; de glider ner på plats medan kameran går in mot fönstret (provets klocka)
fn gatan_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { gata(t, bx, HUS_Y - 18. * (1. - mjuk((t - 11.45) / 1.5)), ctx) }
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i kapstaden_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder korpens hela landskap (se kapstaden_vag.rs)
const LANDSKAPET: &str = "landskapet";
/// korpens hela landskap i vägen in: x är var `lag_x` ligger i fönstret, provets klocka är KLIPP när stoppet börjar
fn korpens<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return liv_sak(t, sak, l, ctx); } let f = StoppFilm::new(KORPEN, None); f.lo_landskap(Djur::Korp, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInLondon {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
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
