//! 135 Bussen till Rom, skarvarna (som kapstaden_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan hägern och Colosseum ligger fikapausen
//! (../../nalle-flow/fika, PLATS=rom). Vägen in: STOPP=vagen-in-rom, GLID=1. Fontänen och Colosseum har varsitt rakt klipp utifrån, med stilla kamera.
use crate::{mjuk, paris::{defs, liv_sak, stall}, rom::*, rom_matt::*, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [82.23333333333333, 795.4999925925927];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(SVALAN, None);
    let b = StoppFilm::new(FONTANEN, Some(&a));
    let c = StoppFilm::new(HAGERN, Some(&b));
    let d = StoppFilm::efter(COLOSSEUM, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran per klipp (m): torget med fontänen, hela Colosseum. Bussen står på x = BUSS[n]
const KAM: [[f32; 3]; 2] = [[0.0, 0.385, 2.2], [0.0, 0.64, 3.9]];
const BUSS: [f64; 2] = [-0.55, -0.10];
/// torget utifrån är precis det som syns i fönstret, på samma plats (Sanna 28/12: "bg dont change so much when bus is inside vs outside view")
const RUTA_S: f64 = 1848. / 1640.;
/// Colosseum i kvällsljus: samma landskap som i fönstret, från längre håll. Mitten, foten och bredden i bild
const COL_UT: [f64; 3] = [960., 800., 900.];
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
        let g = &self.f[self.i]; let s = g.s(t); let bx = s * 0.15 + BG_FAS;
        let (bak, fram) = if n == 0 {
            // precis det som syns i fönstret, utan fönstret: himlen, staden, torget med fontänen och regnbågen
            let i0 = (bx / 1640.).floor() as i64; let ruta = format!("translate(36 30) scale({RUTA_S:.4})");
            let him: Vec<Svgr<'a>> = ctx.get_image("rom.jpg").map(|im| (i0 - 1..i0 + 3).map(|i| { let x0 = i as f64 * 1640. - bx; let (x, sx) = if i.rem_euclid(2) == 1 { (x0 + 1641.5, -1) } else { (x0, 1) }; fframes::svgr!(<image transform={format!("translate({x:.1} -40) scale({sx} 1)")} href={im.href()} width="1645" height="1010" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
            (fframes::svgr!(<g transform={ruta.clone()}>{him}<g transform="translate(0 -40)">{stad(t, bx, HUS_Y, ctx)}</g></g>), (fframes::svgr!(<g transform={ruta}>{g.ro_landskap(Djur::Fontan, t, s, ctx)}</g>), Svgr::empty()))
        } else {
            // samma landskap som i fönstret, sett från längre håll. Fåglarna kommer upp bakom kanten och är alltid bakom huset
            let m = flock(tt.namn); let [x, y, w] = COL_UT; let hh = w / COLOS.1; let q = w / COL[2]; let ruta = format!("translate({:.2} {:.2}) scale({q:.4})", x - q * COL[0], y - q * (COL[1] - 40.));
            (fframes::svgr!(<g>{torgvy(y - q * (COL[1] - HORISONT), 300., 1., ctx)}<g transform={ruta.clone()}><g transform="translate(0 -40)">{stad_utan_himmel(t, bx, HUS_Y, ctx)}</g></g></g>), (fframes::svgr!(<g>{faglarna(t - m.kommer, [x - 20., 160.], 280., y - hh + 60.)}<g transform={ruta}>{crate::kopenhamn::bild(COLOS, COL[0], COL[1] - 40., COL[2] / COLOS.1, false, ctx)}{g.ro_landskap(Djur::Colos, t, s, ctx)}</g></g>),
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

/// vägen in utifrån: apelsinträden och krukorna (`ute_saker`); husraden och kupolen ligger i landskapet (`stad`). Inga djur, ingen fontän och inget Colosseum
const UTE: Lager = Lager { bakgrund: "rom.jpg", saker: &[], tuvor: &[], tuvfarg: ["#C9A777", "#C9A777"] };
/// bussen står på samma plats i landskapet som i fönsterbilden när kameran åkt in, som i helsingfors_vag.rs: utsidans klocka + 6,6
const UTE_KLOCKA: f64 = 6.6;
/// träden utifrån är samma saker som i fönstret (`vagen(Svala)`), räknade baklänges till den plats de har när glidet genom bussen börjar. Då står landskapet still i skarven (Sanna 28/12: "polish transition")
fn ute_saker() -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + UTE_KLOCKA); let x0 = StoppFilm::new(SVALAN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vagen(Djur::Svala).iter().map(|&((fil, bh), x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x0 + x)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    if std::env::var("LAGE_UT").is_ok() { eprintln!("UTE x0 {x0:.0} {:?}", v.iter().map(|k| (k.fil, k.x.round(), k.y.round(), k.h.round())).collect::<Vec<_>>()); }
    Box::leak(v.into_boxed_slice())
}
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInRom(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på vägen; de glider ner på plats medan kameran går in mot fönstret (provets klocka).
/// Utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i helsingfors_vag.rs: annars hoppar husen när kameran går in
const BX_UTE: f64 = BG_FAS + 540.;
fn staden_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let y = HUS_Y - 46. * (1. - mjuk((t - 11.45) / 1.5)); if bx != 0. { return stad(t, bx, y, ctx); }
    fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{stad(t, BX_UTE, y, ctx)}</g>)
}
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i kapstaden_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder svalans hela landskap. Utsidan och närlagret kallar samma funktion med sina egna bilder (och med ""), och de ska ritas som vanligt
const LANDSKAPET: &str = "landskapet";
/// svalans hela landskap i vägen in: x är var `lag_x` ligger i fönstret, provets klocka är KLIPP när stoppet börjar
fn svalans<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return liv_sak(if t < 13. { t + UTE_KLOCKA } else { t } - KLIPP, sak, l, ctx); } let f = StoppFilm::new(SVALAN, None); f.ro_landskap(Djur::Svala, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInRom {
    pub fn new() -> Self {
        let mut v = VagenIn::new(Lager { saker: ute_saker(), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((staden_ute, svalans)), ..ROM }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(SVALAN, None).lag_x, 0., 0.)];   // hela landskapet (apelsinträden, taket med boet) före klippet, så att inget dyker upp i skarven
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
