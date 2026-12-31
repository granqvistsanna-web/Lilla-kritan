//! 132 Bussen till Kapstaden, skarvarna (som tokyo_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan klippgrävlingen och berget ligger fikapausen
//! (../../nalle-flow/fika, PLATS=kapstaden). Vägen in: STOPP=vagen-in-kapstaden, GLID=1. Fyren och berget har varsitt rakt klipp utifrån, med stilla kamera.
use crate::{bump, kapstaden::*, kapstaden_matt::*, kopenhamn::bild, mjuk, paris::{defs, skugga, stall}, paris_vag::glimt, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};
use std::f64::consts::TAU;

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [79.9, 800.499992592591];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(PARLAN, None);
    let b = StoppFilm::new(FYREN, Some(&a));
    let c = StoppFilm::new(KLIPPIS, Some(&b));
    let d = StoppFilm::efter(BERGET, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran per klipp (m): fyren vid havet, hela berget. Bussen står på x = BUSS[n]
const KAM: [[f32; 3]; 2] = [[0.0, 0.30, 2.9], [0.0, 0.46, 2.9]];
const BUSS: [f64; 2] = [-0.30, -0.10];
/// himlen, havet och sanden ur strandens bakgrund, med horisonten på y (bildens px). Ger också vattenlinjens y
pub fn strandvy<'a>(t: f64, y: f64, dx: f64, sjo: bool, ctx: &FFramesContext<'a, '_>) -> (Svgr<'a>, f64) {
    let k = y / HORISONT; let (h, b) = (923. * k, 2160.); let bx = dx.rem_euclid(2. * b); let n = STRAND * k;
    let plattor: Vec<Svgr<'a>> = ctx.get_image("kapstaden.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
    (fframes::svgr!(<g><linearGradient id="kvy" gradientUnits="userSpaceOnUse" x1="0" y1={n} x2="0" y2="1080"><stop offset="0" stop-color={SAND_O} /><stop offset="1" stop-color={SAND_N} /></linearGradient><rect y={h - 60.} width="1920" height={1140. - h} fill="url(#kvy)" />{plattor}{if sjo { havet(t, dx, y, n, 1920.) } else { Svgr::empty() }}</g>), n)
}
pub struct Kapstaden { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Kapstaden {
    pub fn new(i: usize) -> Self {
        let p = Kapstaden { f: stoppen(), i, ute: (i % 2 == 1).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (1 | 3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    fn djur(&self) -> Djur { [Djur::Parla, Djur::Fyr, Djur::Klipp, Djur::Berg][self.i] }
    /// nallens läge i bussfönstret i klippet utifrån (nalle-flow/lagg-pa-kapstaden.py), och tiderna till ljudet
    fn skriv(&self, fil: &str) {
        let (u, tt, n) = (self.ute.as_ref().unwrap(), &self.f[self.i].t, self.i / 2); let f = u.f as f64; let namn = ["fyr", "berg"][n];
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if !utifran(self.djur(), tt, t) { return format!("{t:.4} -9000 -9000 10 0"); }
            let k = Vec3::from_array(KAM[n]); let q = u.nalle_px(k, BUSS[n] as f32); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-{namn}-lage.txt"), rader.join("\n") + "\n").expect("läget utifrån");
        let par = if n == 0 { vec![("ut", tt.k2), ("inn", tt.k3)] } else { let m = moln(tt.namn); vec![("ut", m.ut), ("m42", m.m42), ("m43", m.m43), ("kryper", m.kryper), ("m44", m.m44), ("m45", m.m45), ("inn", m.inn), ("duk_d", MOLN_D)] };
        std::fs::write(format!("{fil}-{namn}-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("tiderna utifrån");
    }
    fn utsidan<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let n = self.i / 2; let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[self.i].t); let k = Vec3::from_array(KAM[n]); let f = u.f as f64;
        let px = |x: f64, y: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m, m] };
        let dynen = |x: f64, z: f32, h: f64, vand: bool| { let p = px(x, 0., z); bild(DYN_LAG, p[0], p[1], h * p[2], vand, ctx) };   // utan skugga: dynen går över i sanden
        let sak = |b, x: f64, z: f32, h: f64, vand: bool| { let p = px(x, 0., z); stall(t, b, p[0], p[1], h * p[2], vand, if n == 1 { 2.6 * crate::kapstaden::vajar(t, 2. * x) } else { 0. }, ctx) };   // vid berget blåser det lite, annars står hela bilden still tills molnet kommer (qa-film 31/12)
        let buss = u.rita_buss(k, t, Bussen { x: BUSS[n] as f32, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx);
        let (bak, fram) = if n == 0 {
            // fyren på stranden med havet bakom, och en liten båt långt ute
            let (vy, _) = strandvy(t, 520., 420., true, ctx); let q = px(0.42, 0., -1.15); let h = 1.13 * q[2]; let v = t - tt.k2; let (bx, by) = (700. + 15. * v, 562. + 1.6 * (TAU * t / 3.4).sin()); let ly = q[1] - h * (1. - LYKTA_Y);
            (fframes::svgr!(<g>{vy}{husraden(-150., 652., 170., 2, true, 676., "url(#pdis)", ctx)}</g>), (fframes::svgr!(<g><ellipse cx={bx} cy={by - 1.} rx="34" ry="3.5" fill="#FFFFFF" opacity="0.6" /><g transform={format!("rotate({:.2} {bx:.1} {by:.1})", 1.6 * (TAU * t / 4.1).sin())}>{bild(BAT, bx, by + 3., 64., false, ctx)}</g>
                {dynen(-1.35, -0.95, 0.10, false)}{skugga(q[0], q[1] - 2., 0.5 * h * FYREN_B.1, 0.9)}{bild(FYREN_B, q[0], q[1], h, false, ctx)}{glimt(q[0] - 0.02 * h, ly - 0.01 * h, 0.09 * h, v - 1.7)}{dynen(1.35, -0.75, 0.12, true)}{sak(GRASTUVA2, 0.78, -0.85, 0.09, false)}{sak(BUSKE_LITEN, -0.98, -0.4, 0.17, false)}</g>),
                fframes::svgr!(<g>{sak(GRASTUVA, 0.62, 0.35, 0.10, false)}{sak(GRASTUVA2, -0.86, 0.45, 0.08, true)}</g>)))
        } else {
            // hela berget, med staden liten nedanför. Berget står still, molnet kryper över kanten
            let m = moln(tt.namn); let v = t - m.kryper; let (x, y, w) = (960., 210., 1530.); let (kx, kw) = (x + 0.5 * (BERG_KANTB[0] + BERG_KANTB[1] - 1.) * w, (BERG_KANTB[1] - BERG_KANTB[0]) * w);
            let (vy, _) = strandvy(t, 620., 300., false, ctx); let fot = y + (1. - BERG_KANT) * w / BERG.1; 
            // staden ligger som en hel rad hus vid bergets fot, på en gata: långt bort är de små, så att berget är jättestort
            (fframes::svgr!(<g>{vy}<rect y={fot - 14.} width="1920" height={1094. - fot} fill="url(#kmark2)" /></g>), (fframes::svgr!(<g>{molnbank(t, v, kx, y, kw, ctx)}{berg(x, y, w, false, ctx)}{molnduk("uduk", t, v, kx, y, kw, ctx)}<rect y={fot - 14.} width="1920" height={1094. - fot} fill="url(#kmark2)" />{husraden(-90., fot + 2., 112., 9, true, fot + 20., "url(#pdis)", ctx)}{sak(BUSKE_LITEN, 0.62, -0.4, 0.14, false)}{sak(BUSKE_LITEN, -1.0, -0.5, 0.13, true)}</g>),
                fframes::svgr!(<g>{sak(BUSKE, 0.88, 0.4, 0.15, false)}{sak(GRASTUVA, -0.72, 0.5, 0.09, false)}</g>)))
        };
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <linearGradient id="kmark2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color={SAND_O} /><stop offset="1" stop-color={SAND_N} /></linearGradient>
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {bak}<g filter="url(#boil-ut)">{fram.0}</g>{buss}<g filter="url(#boil-ut)">{fram.1}</g>
        </svg>)
    }
}
impl Video for Kapstaden {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i);
        if utifran(self.djur(), &self.f[i].t, t) { return self.utsidan(t, ctx); }
        let paus = |i: usize| if i == 2 { FIKA[0] } else { 0. };   // efter stopp i
        let fore: Vec<_> = i.checked_sub(1).map(|j| (&self.f[j], self.f[j].slut() + paus(j) + t)).into_iter().collect();
        let efter: Vec<_> = self.f.get(i + 1).map(|f| (f, t - self.f[i].slut() - paus(i))).into_iter().collect();
        self.f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: staden och havet ligger i landskapet (`strand`), buskarna är `ute_saker`. Inga djur, ingen fyr och inget berg
const UTE: Lager = Lager { bakgrund: "kapstaden.jpg", saker: &[], tuvor: &[], tuvfarg: ["#B9C29A", "#B9C29A"] };
/// bussen står på samma plats i landskapet som i fönsterbilden när kameran åkt in: utsidans klocka + 6,6 (som helsingfors_vag.rs)
const UTE_KLOCKA: f64 = 6.6;
/// buskarna utifrån är samma saker som i fönstret (`vagen(Parla)`), räknade baklänges till den plats de har när glidet genom bussen börjar: då hoppar inget (Sanna 28/12)
fn ute_saker() -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + UTE_KLOCKA); let x0 = StoppFilm::new(PARLAN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vagen(Djur::Parla).iter().map(|&((fil, bh), x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x0 + x)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    Box::leak(v.into_boxed_slice())
}
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 3.0;
pub struct VagenInKapstaden(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på vägen; de glider ner på plats medan kameran går in mot fönstret (provets klocka).
/// Utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i helsingfors_vag.rs: annars hoppar staden när kameran går in
const BX_UTE: f64 = BG_FAS + 540.;
fn stranden_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let y = 734. - 18. * (1. - mjuk((t - 11.45) / 1.5)); if bx != 0. { return strand(t, bx, y, ctx); }
    fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{strand(t, BX_UTE, y, ctx)}</g>)
}
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i tokyo_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder pärlhönans hela landskap. Utsidan och närlagret kallar samma funktion med sina egna bilder (och med ""), och de ska ritas som vanligt
const LANDSKAPET: &str = "landskapet";
/// pärlhönans hela landskap i vägen in: x är var `lag_x` ligger i fönstret, provets klocka är KLIPP när stoppet börjar
fn parlans<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return vag_sak(t + UTE_KLOCKA - KLIPP, sak, l, ctx); } let f = StoppFilm::new(PARLAN, None); f.ka_landskap(Djur::Parla, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInKapstaden {
    pub fn new() -> Self {
        let mut v = VagenIn::new(Lager { saker: ute_saker(), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((stranden_ute, parlans)), ..KAPSTADEN }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(PARLAN, None).lag_x, 0., 0.)];   // hela landskapet (buskarna, pärlhönan bakom busken) före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInKapstaden(v)
    }
}
impl Video for VagenInKapstaden {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
