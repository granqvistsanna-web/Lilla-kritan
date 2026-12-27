//! 129 Bussen till Tokyo, skarvarna (som paris_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan glasögonfågeln och träden ligger fikapausen
//! (../../nalle-flow/fika, PLATS=tokyo). Vägen in: STOPP=vagen-in-tokyo, GLID=1. Träden får två raka klipp utifrån: allén med bussen liten, och den rosa marken.
use crate::{bump, kopenhamn::bild, mjuk, paris::{defs, liv_sak, stall}, tokyo::*, tokyo_matt::*, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [76.43333333333334, 795.4999925925958];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(KARPEN, None);
    let b = StoppFilm::new(TAGET, Some(&a));
    let c = StoppFilm::new(FAGELN, Some(&b));
    let d = StoppFilm::efter(TRADEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran per klipp (m): hela allén med bussen liten, och närmare den rosa marken
const KAM: [[f32; 3]; 2] = [[0.0, 0.33, 3.3], [0.05, 0.20, 2.2]];
/// träden i allén: x, z, höjd i m, stort träd?
const TRAD: [(f64, f32, f64, bool); 11] = [(-1.25, -1.5, 0.62, false), (-0.45, -1.5, 0.66, false), (0.4, -1.5, 0.62, false), (1.2, -1.5, 0.66, false), (-1.05, -0.28, 0.74, true), (-0.36, -0.28, 0.78, true), (0.36, -0.28, 0.74, true), (1.06, -0.28, 0.78, true), (1.8, -0.28, 0.74, true), (-0.98, 0.62, 0.8, true), (1.0, 0.62, 0.8, true)];
/// himlen, trädranden och gatan ur stadens bakgrund, med horisonten på y (bildens px)
pub fn himmel<'a>(y: f64, dx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let h = y / (HORISONT / 923.); let b = 2160.; let bx = dx.rem_euclid(2. * b);
    ctx.get_image("tokyo.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect::<Vec<Svgr<'a>>>()).map(|v| fframes::svgr!(<g>{v}</g>)).into()
}

/// ett av stoppen med sina grannar
pub struct Tokyo { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Tokyo {
    pub fn new(i: usize) -> Self {
        let p = Tokyo { f: stoppen(), i, ute: (i == 3).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    /// nallens läge i bussfönstret i klippen utifrån (nalle-flow/lagg-pa-tokyo.py), och tidernas till ljudet: trädens klipp, tågets avgång
    fn skriv(&self, fil: &str) {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let f = u.f as f64;
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; let Some(n) = utifran(tt, t) else { return format!("{t:.4} -9000 -9000 10 0") };
            let k = Vec3::from_array(KAM[n]); let q = u.nalle_px(k, 0.); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-trad-lage.txt"), rader.join("\n") + "\n").expect("trädens läge");
        let b = blom(tt.namn); let g = avgang(&self.f[1].t);
        let par = [("ut1", b.ut1), ("in1", b.in1), ("regn", b.regn), ("landar", b.landar), ("ut2", b.ut2), ("m45", b.m45), ("in2", b.in2), ("tag0", g[0]), ("tag1", g[1])];
        std::fs::write(format!("{fil}-trad-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("trädens tider");
    }
    fn utsidan<'a>(&'a self, n: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let k = Vec3::from_array(KAM[n]); let f = u.f as f64; let b = blom(tt.namn);
        let px = |x: f64, y: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m, m] };
        // hur mycket som fallit: några kronblad på marken från början, sedan rosa
        let rosa = if n == 0 { 0.3 } else { 0.8 + 0.2 * mjuk((t - b.ut2) / 6.) }; let hor = px(0., 0., -4.5)[1];
        let matta = |x: f64, z: f32, m: f64| { let p = px(x, 0., z); let h = 0.052 * m * p[2]; fframes::svgr!(<g opacity={rosa}>{bild(MATTA, p[0], p[1] + 0.45 * h, h, false, ctx)}</g>) };
        let trad = |fram: bool| TRAD.iter().filter(|q| (q.1 > 0.) == fram).map(|&(x, z, h, stor)| { let p = px(x, 0., z); fframes::svgr!(<g>{stall(t, if stor { TRAD_STOR } else { TRAD_LITEN }, p[0], p[1], h * p[2], x > 0.5, 0.5 * bump(t, b.ut2 - 1., 4.), ctx)}{matta(x + 0.03, z + 0.02, if stor { 1. } else { 0.8 })}</g>) }).collect::<Vec<_>>();
        let mer: Vec<Svgr<'a>> = if n == 1 { [(-0.7, -0.12, 0.9), (0.02, -0.16, 1.), (0.72, -0.12, 0.9), (-0.42, 0.2, 1.), (0.5, 0.24, 1.1), (-0.05, 0.42, 1.2), (-0.75, 0.45, 1.), (0.38, 0.66, 1.1), (-0.36, 0.72, 1.2), (0.02, 0.98, 1.1), (-0.52, 1.06, 1.), (0.55, 1.02, 1.1)].iter().map(|&(x, z, m)| matta(x, z, m)).collect() } else { [(0.7, 0.3, 0.8), (-0.55, 0.35, 0.7)].iter().map(|&(x, z, m)| matta(x, z, m)).collect() };
        let buss = u.rita_buss(k, t, Bussen { x: 0., hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx);
        let r = if n == 1 { t - b.regn } else { -1. }; let regnet = |antal: usize, k: f64, dx: f64| regn(r, 99., dx, antal, 1920., 1000., k, ctx);
        let fro = (t * 6.).floor() as i64 % 97 + 1; let bp = px(LANDAT[0], LANDAT[1], 0.08);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {himmel(hor, 700., ctx)}{grasremsa(-900., 2700., hor - 3., px(0., 0., -0.17)[1])}
            <g filter="url(#boil-ut)">{trad(false)}{if n == 1 { mer[..3].to_vec() } else { vec![] }}{regnet(8, 0.6, 300.)}</g>
            {buss}
            <g filter="url(#boil-ut)">{grasremsa(-900., 2700., px(0., 0., 0.34)[1], 1200.)}{if n == 1 { mer[3..].to_vec() } else { mer }}{landat(bp, n, ctx)}{trad(true)}{regnet(9, 0.95, 0.)}</g>
        </svg>)
    }
}
/// kronbladet på bussens fönsterbräda syns utifrån också, efter blomregnet
fn landat<'a>([x, y, m]: [f64; 3], n: usize, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if n == 0 { return Svgr::empty(); } kronblad(0, x, y, 0.0125 * m, -6., 0.45, 1., ctx) }
/// var på bussen (m från mitten, m över gatan) kronbladet ligger: nallens fönster, ytterkanten nertill
pub const LANDAT: [f64; 2] = [-0.052, 0.129];

impl Video for Tokyo {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i);
        if i == 3 { if let Some(n) = utifran(&self.f[3].t, t) { return self.utsidan(n, t, ctx); } }
        let paus = |i: usize| if i == 2 { FIKA[0] } else { 0. };   // efter stopp i
        let fore: Vec<_> = i.checked_sub(1).map(|j| (&self.f[j], self.f[j].slut() + paus(j) + t)).into_iter().collect();
        let efter: Vec<_> = self.f.get(i + 1).map(|f| (f, t - self.f[i].slut() - paus(i))).into_iter().collect();
        self.f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: två gatlyktor och runda buskar på gatan; husraden ligger i landskapet (`stad`). Inga djur, rosa träd eller lyktor i rött
const UTE: Lager = Lager { bakgrund: "tokyo.jpg",
    saker: &[Sak { fil: LYKTA.0, bh: LYKTA.1, x: 330., y: 842., h: 470. }, Sak { fil: LYKTA.0, bh: LYKTA.1, x: 1660., y: 842., h: 470. }, Sak { fil: BUSKAR.0, bh: BUSKAR.1, x: 1390., y: 838., h: 130. }, Sak { fil: BUSKE.0, bh: BUSKE.1, x: 560., y: 838., h: 110. }],
    tuvor: &[], tuvfarg: ["#9FB58A", "#9FB58A"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInTokyo(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på gatan; de glider ner på plats medan kameran går in mot fönstret (provets klocka)
fn gatan_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stad(t, bx, 716. - 50. * (1. - mjuk((t - 11.45) / 1.5)), ctx) }
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T)
const KLIPP: f64 = 21.2;
/// karpens landskap i vägen in: x är var `lag_x` ligger i fönstret, provets klocka är KLIPP när stoppet börjar
fn karpens<'a>(t: f64, bild: (&'static str, f64), [x, y, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if bild.0 != "landskapet" { return liv_sak(t, bild, [x, y, h], ctx); }   // också sakerna utanför bussen och närlagret ritas härifrån
    let f = StoppFilm::new(KARPEN, None); f.to_landskap(Djur::Karp, t - KLIPP, f.lag_x - x, ctx)
}
impl VagenInTokyo {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = kresa_savann::Land { liv: Some((gatan_ute, karpens)), ..TOKYO }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![("landskapet", 1., StoppFilm::new(KARPEN, None).lag_x, 0., 0.)];   // hela karpens landskap (dammen, bron, lyktorna) före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInTokyo(v)
    }
}
impl Video for VagenInTokyo {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
