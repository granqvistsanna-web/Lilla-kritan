//! 124 Bussen till Paris, skarvarna (som mada.rs): de fyra stoppen på samma sträcka och klocka. Mellan karusellen och tornet ligger fikapausen
//! (../../nalle-flow/fika, PLATS=paris). Vägen in: STOPP=vagen-in-paris, GLID=1. Tornets tre raka klipp utifrån ritas här, med bussen ur vägen in.
use crate::{bump, gulkrita, paris::*, paris_matt::*, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [80.63333333333334, 798.4999962962959];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(DUVAN, None);
    let b = StoppFilm::new(KATTEN, Some(&a));
    let c = StoppFilm::new(KARUSELLEN, Some(&b));
    let d = StoppFilm::efter(TORNET, Some(&c), FIKA);
    [a, b, c, d]
}

// ---- tornets klipp utifrån (m): bussen står i x 0 på gatan, tornet en bit bakom ----
const TORN_Z: f32 = -0.5;
const TORN_M: f64 = 3.3;
const TORN_X: f64 = 0.12;
/// kameran per klipp: benen med bågen och bussen, mitten som smalnar av, hela tornet med bussen pytteliten, toppen med molnet
const KAM: [[f32; 3]; 4] = [[0.12, 0.44, 1.9], [0.12, 1.75, 1.9], [0.12, 1.62, 7.6], [0.2, 2.72, 2.9]];
/// himlen, trädranden och gatan ur stadens bakgrund, med horisonten på y (bildens px)
pub fn himmel_gata<'a>(y: f64, dx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let h = y / (HORISONT / 923.); let b = 2160.; let bx = dx.rem_euclid(2. * b);
    ctx.get_image("paris.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect::<Vec<Svgr<'a>>>()).map(|v| fframes::svgr!(<g>{v}</g>)).into()
}
/// solen blänker till i tornets spets: en mjuk stjärna som växer och tonar bort på 1,4 s
pub fn glimt<'a>(x: f64, y: f64, r: f64, u: f64) -> Svgr<'a> {
    let a = bump(u, 0., 1.4); if a <= 0. { return Svgr::empty(); }
    let k = r * (0.5 + 0.5 * a); let d = format!("M0 {0:.1} Q{1:.1} {2:.1} {3:.1} 0 Q{1:.1} {1:.1} 0 {3:.1} Q{2:.1} {1:.1} {0:.1} 0 Q{2:.1} {2:.1} 0 {0:.1}Z", -k, 0.09 * k, -0.09 * k, k);
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({:.1})", 14. * u)} opacity={a}><radialGradient id="glimtsken"><stop offset="0" stop-color="#FFF4C4" stop-opacity="0.95" /><stop offset="1" stop-color="#FFF4C4" stop-opacity="0" /></radialGradient><circle r={0.85 * k} fill="url(#glimtsken)" /><path d={d} fill="#FFFDF2" /></g>)
}

/// ett av stoppen med sina grannar
pub struct Paris { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Paris {
    pub fn new(i: usize) -> Self {
        let p = Paris { f: stoppen(), i, ute: (i == 3).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    /// nallens läge i bussfönstret i klippen utifrån (nalle-flow/lagg-pa-paris.py), och tornets tider till ljudet
    fn skriv(&self, fil: &str) {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let f = u.f as f64;
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; let Some(n) = utifran(tt, t) else { return format!("{t:.4} -9000 -9000 10 0") };
            let k = Vec3::from_array(KAM[n]); let q = u.nalle_px(k, 0.); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-torn-lage.txt"), rader.join("\n") + "\n").expect("tornets läge");
        let e = ute(tt); std::fs::write(format!("{fil}-torn-ute.txt"), format!("u1 {:.3}\nu2 {:.3}\nu3 {:.3}\nu4 {:.3}\n", e[0], e[1], e[2], e[3])).expect("tornets tider");
    }
    fn utsidan<'a>(&'a self, n: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let k = Vec3::from_array(KAM[n]); let f = u.f as f64;
        let px = |x: f64, y: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m, m] };
        let q = px(TORN_X, 0., TORN_Z); let h = TORN_M * q[2]; let topp = q[1] - h;
        let hus = px(0., 0., -1.6); let gata = |dx: f64, hm: f64, z: f32| { let p = px(dx, 0., z); let (hp, w) = (hm * p[2], hm * p[2] * GATA_LANGT.1); ctx.get_image(GATA_LANGT.0).map(|im| fframes::svgr!(<image href={im.href()} x={p[0] - w / 2.} y={p[1] - hp} width={w} height={hp} preserveAspectRatio="none" />)) };
        // i helbilden: husens tak långt där nere, och träd vid foten
        let runt = if n == 2 { fframes::svgr!(<g>{gata(-1.55, 0.62, -1.6)}{gata(1.8, 0.62, -1.6)}{stall(t, PARKTRAD, px(-1.35, 0., -0.7)[0], q[1] + 2., 0.42 * q[2], false, 0., ctx)}{stall(t, KASTANJETRAD, px(1.55, 0., -0.7)[0], q[1] + 2., 0.46 * q[2], false, 0., ctx)}</g>) } else { Svgr::empty() };
        let pop = 1. + if n == 2 { 0.03 * bump(t, tt.pop, 0.45) } else { 0. };
        let gul = if n == 2 && t >= tt.pop && t < tt.handl { gulkrita::kontur("torn-ut", vec![tornet(q[0], q[1], h, false, ctx)], t - tt.pop, 15., [q[0], q[1] - h / 2.], [q[0] - 0.4 * h, topp - 40., 0.8 * h, h + 80.]) } else { Svgr::empty() };
        let moln = if n >= 2 { let k = q[2] / (f / (KAM[2][2] - TORN_Z) as f64); let (mh, w) = (74. * k, 74. * k * MOLN.1); ctx.get_image(MOLN.0).map(|im| fframes::svgr!(<image href={im.href()} x={q[0] + 36. * k} y={topp + 34. * k} width={w} height={mh} />)) } else { None };
        let sken = if n == 2 && t >= tt.k3 { glimt(q[0], topp + 10., 120., t - tt.k3 - 0.35) } else { Svgr::empty() };
        let buss = if n == 1 || n == 3 { Svgr::empty() } else { u.rita_buss(k, t, Bussen { x: 0., hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx) };
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {himmel_gata(if n == 1 || n == 3 { 2300. } else { hus[1].min(q[1] - 12.) }, 700., ctx)}
            <g filter="url(#boil-ut)">{runt}{if n == 1 || n == 3 { Svgr::empty() } else { slag(q[0], q[1] - 3., [0.16, 0.05], tornet(0., 0., h, false, ctx)) }}{skugga(q[0], q[1], 0.36 * h, 0.9)}<g transform={format!("translate({:.1} {:.1}) scale({pop:.4}) translate({:.1} {:.1})", q[0], q[1], -q[0], -q[1])}>{gul}{tornet(q[0], q[1], h, false, ctx)}</g>{moln}</g>
            {buss}{sken}
        </svg>)
    }
}
impl Video for Paris {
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

/// vägen in utifrån: lyktorna och trädet är fönstrets egna (`ute_saker`); husraden ligger redan i landskapet (`gata`). Inga djur och inget torn
const UTE: Lager = Lager { bakgrund: "paris.jpg",
    saker: &[], tuvor: &[], tuvfarg: ["#9FB58A", "#9FB58A"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.4;
pub struct VagenInParis(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på gatan och inte intill väggarna; de glider ner på plats medan kameran går in mot fönstret (provets klocka)
/// Utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i berlin_vag.rs: samma hus på samma plats före, under och efter glidet (Sanna 28/12: "the bg change suddently")
const BX_UTE: f64 = BG_FAS + 540.;
fn gatan_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let y = 716. - 50. * (1. - crate::mjuk((t - 11.45) / 1.5)); if bx != 0. { return gata(t, bx, y, ctx); }
    fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{gata(t, BX_UTE, y, ctx)}</g>)
}
/// bussen står på samma plats i landskapet som i fönsterbilden när kameran åkt in: utsidans klocka + 6,6 (utsidan: PROV_T − GLID_D)
const UTE_KLOCKA: f64 = 6.6;
/// det som står längs vägen i fönstret (`…_vag` i första stoppet: fil, bredd/höjd, x i lagret, botten, höjd), räknat baklänges till den plats i helbilden där det ligger
/// när glidet genom bussen börjar (utsidan: glider(), lager_tr). Då står landskapet still i skarven. Används också av flod.rs och stockholm_vag.rs
pub fn ute_saker(vag: &[(&'static str, f64, f64, f64, f64)]) -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + UTE_KLOCKA); let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vag.iter().map(|&(fil, bh, x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x - s)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    Box::leak(v.into_boxed_slice())
}
/// vinden på första stoppets klocka, som börjar när vägen in slutar (provets 21,2 s): utsidans tid är delens egen, fönstrets är provets
pub fn ute_tid(t: f64) -> f64 { if t < 13. { t + UTE_KLOCKA - 21.2 } else { t - 21.2 } }
fn vag_sak<'a>(t: f64, b: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { liv_sak(ute_tid(t), b, l, ctx) }
impl VagenInParis {
    pub fn new() -> Self {
        let vag = StoppFilm::new(DUVAN, None).pa_vag(Djur::Duva); let mut v = VagenIn::new(Lager { saker: ute_saker(&vag), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((gatan_ute, vag_sak)), ..PARIS }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vag;   // samma lyktor och träd före och efter klippet till duvans stopp
        v.vila = VILA;
        VagenInParis(v)
    }
}
impl Video for VagenInParis {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
