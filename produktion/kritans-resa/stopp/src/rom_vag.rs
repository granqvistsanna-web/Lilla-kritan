//! 135 Bussen till Rom, skarvarna (som kapstaden_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan hägern och Colosseum ligger fikapausen
//! (../../nalle-flow/fika, PLATS=rom). Vägen in: STOPP=vagen-in-rom, GLID=1. Fontänen och Colosseum har varsitt rakt klipp utifrån, med stilla kamera.
use crate::{kopenhamn::bild, mjuk, paris::{defs, liv_sak, skugga, stall}, rom::*, rom_matt::*, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [76.43333333333334, 795.4999925925958];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(SVALAN, None);
    let b = StoppFilm::new(FONTANEN, Some(&a));
    let c = StoppFilm::new(HAGERN, Some(&b));
    let d = StoppFilm::efter(COLOSSEUM, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran per klipp (m): torget med fontänen, hela Colosseum. Bussen står på x = BUSS[n]
const KAM: [[f32; 3]; 2] = [[0.0, 0.32, 2.9], [0.0, 0.46, 3.9]];
const BUSS: [f64; 2] = [-0.46, -0.10];
/// fontänen på torget: x (m), z, bredd (m)
const FONT: (f64, f32, f64) = (0.42, -0.75, 0.92);
/// Colosseum i kvällsljus: mitten, foten och bredden i bild, och var fåglarna samlas
const COL_UT: [f64; 3] = [960., 800., 1080.];
/// himlen, träden längst bort och torget ur bakgrunden, med horisonten på y (bildens px)
pub fn torgvy<'a>(y: f64, dx: f64, v: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = y / HORISONT; let (h, b) = (923. * k, 2160.); let bx = dx.rem_euclid(2. * b);
    let plattor: Vec<Svgr<'a>> = ctx.get_image("rom.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
    fframes::svgr!(<g><linearGradient id="rovy" gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2="1080"><stop offset="0" stop-color={TORG_O} /><stop offset="1" stop-color={TORG_N} /></linearGradient><rect y={h - 60.} width="1920" height={(1140. - h).max(1.)} fill="url(#rovy)" />{plattor}{kvallshimmel("rovk", v, 1920., 923. * k)}</g>)
}
pub struct Rom { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Rom {
    pub fn new(i: usize) -> Self {
        let p = Rom { f: stoppen(), i, ute: (i % 2 == 1).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (1 | 3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    fn djur(&self) -> Djur { [Djur::Svala, Djur::Fontan, Djur::Hager, Djur::Colos][self.i] }
    /// nallens läge i bussfönstret i klippet utifrån (nalle-flow/lagg-pa-rom.py), och tiderna till ljudet
    fn skriv(&self, fil: &str) {
        let (u, tt, n) = (self.ute.as_ref().unwrap(), &self.f[self.i].t, self.i / 2); let f = u.f as f64; let namn = ["fontan", "colosseum"][n];
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if !utifran(self.djur(), tt, t) { return format!("{t:.4} -9000 -9000 10 0"); }
            let k = Vec3::from_array(KAM[n]); let q = u.nalle_px(k, BUSS[n] as f32); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-{namn}-lage.txt"), rader.join("\n") + "\n").expect("läget utifrån");
        let par = if n == 0 { let b = regnbage_tid(tt); vec![("ut", tt.k2), ("bage", b[0]), ("bage_d", b[1]), ("inn", tt.k3)] } else { let m = flock(tt.namn); vec![("ut", m.ut), ("m42", m.m42), ("m43", m.m43), ("kommer", m.kommer), ("m44", m.m44), ("m45", m.m45), ("inn", m.inn), ("flock_d", FLOCK_D)] };
        std::fs::write(format!("{fil}-{namn}-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("tiderna utifrån");
    }
    fn utsidan<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let n = self.i / 2; let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[self.i].t); let k = Vec3::from_array(KAM[n]); let f = u.f as f64;
        let px = |x: f64, y: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m, m] };
        let sak = |b, x: f64, z: f32, h: f64, vand: bool| { let p = px(x, 0., z); stall(t, b, p[0], p[1], h * p[2], vand, 0., ctx) };
        let buss = u.rita_buss(k, t, Bussen { x: BUSS[n] as f32, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx);
        let (bak, fram) = if n == 0 {
            // torget med hus runt om, fontänen mitt på och regnbågen i stänket
            let q = px(FONT.0, 0., FONT.1); let w = FONT.2 * q[2]; let hh = w / FONTAN.1; let b = regnbage_tid(tt); let v = mjuk((t - b[0]) / b[1]); let st = 2. + 0.08 * (1.3 * t).sin();
            (torgvy(560., 520., 0., ctx), (fframes::svgr!(<g>{sak(HUS3, -1.62, -1.7, 1.02, false)}{sak(HUS1, -0.98, -1.7, 1.15, false)}{sak(TRAD1, -0.42, -1.6, 1.18, false)}{sak(CYPRESS, 1.42, -1.6, 0.86, false)}{sak(HUS3, 1.78, -1.7, 1.05, false)}
                {regnbage(q[0], q[1] - 0.40 * hh, 0.68 * w, v)}{skugga(q[0], q[1] - 2., 0.5 * w, 1.)}{bild(FONTAN, q[0], q[1], hh, false, ctx)}{vattnet(t, q[0], q[1], w, st)}{sak(APELSIN, 1.32, -0.7, 0.5, false)}</g>),
                fframes::svgr!(<g>{sak(KRUKA, 0.98, 0.5, 0.2, false)}</g>)))
        } else {
            // hela Colosseum i kvällsljus. Fåglarna kommer upp bakom kanten och är alltid bakom huset
            let m = flock(tt.namn); let [x, y, w] = COL_UT; let hh = w / COLOS.1;
            (torgvy(600., 300., 1., ctx), (fframes::svgr!(<g>{faglarna(t - m.kommer, [x - 20., 0.40 * (y - hh)], 400., y - hh)}{skugga(x, y - 3., 0.52 * w, 1.)}{bild(COLOS, x, y, hh, false, ctx)}{sak(TRAD1, -1.72, -1.0, 1.18, false)}{sak(CYPRESS, -1.28, -1.0, 0.72, false)}{sak(CYPRESS, 1.42, -1.0, 0.76, false)}{sak(TRAD2, 1.84, -1.0, 1.02, false)}</g>),
                fframes::svgr!(<g>{sak(KRUKA, 0.95, 0.5, 0.19, false)}</g>)))
        };
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {bak}<g filter="url(#boil-ut)">{fram.0}</g>{buss}<g filter="url(#boil-ut)">{fram.1}</g>
        </svg>)
    }
}
impl Video for Rom {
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

/// vägen in utifrån: apelsinträd och krukor längs gatan; husen ligger i landskapet (`stad`). Inga djur, ingen fontän och inget Colosseum
const UTE: Lager = Lager { bakgrund: "rom.jpg",
    saker: &[Sak { fil: APELSIN.0, bh: APELSIN.1, x: 330., y: 846., h: 330. }, Sak { fil: KRUKA.0, bh: KRUKA.1, x: 620., y: 846., h: 130. }, Sak { fil: APELSIN.0, bh: APELSIN.1, x: 1640., y: 846., h: 320. }],
    tuvor: &[], tuvfarg: ["#C9A777", "#C9A777"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInRom(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på vägen; de glider ner på plats medan kameran går in mot fönstret (provets klocka)
fn staden_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stad(t, bx, HUS_Y - 18. * (1. - mjuk((t - 11.45) / 1.5)), ctx) }
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i kapstaden_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder svalans hela landskap. Utsidan och närlagret kallar samma funktion med sina egna bilder (och med ""), och de ska ritas som vanligt
const LANDSKAPET: &str = "landskapet";
/// svalans hela landskap i vägen in: x är var `lag_x` ligger i fönstret, provets klocka är KLIPP när stoppet börjar
fn svalans<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return liv_sak(t, sak, l, ctx); } let f = StoppFilm::new(SVALAN, None); f.ro_landskap(Djur::Svala, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInRom {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = kresa_savann::Land { liv: Some((staden_ute, svalans)), ..ROM }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(SVALAN, None).lag_x, 0., 0.)];   // hela landskapet (huset med glassen, apelsinträden, taket med boet) före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInRom(v)
    }
}
impl Video for VagenInRom {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
