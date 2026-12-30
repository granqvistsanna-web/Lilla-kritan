//! 141 Bussen till Polen, skarvarna (som london_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan visenten och draken ligger fikapausen (../../nalle-flow/fika, PLATS=polen).
//! Vägen in: STOPP=vagen-in-polen, GLID=1. Klippen utifrån har stilla kamera: byn och fönstret med luckorna (stopp 2), slottet med draken (stopp 4). Landskapet är fönstrets, flyttat i sidled.
use crate::{kopenhamn::bild, mjuk, paris::{defs, liv_sak}, polen::*, polen_matt::*, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, VagenIn, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [87.66666666666667, 796.5000037037053];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(STORKEN, None);
    let b = StoppFilm::new(HUSET_S, Some(&a));
    let c = StoppFilm::new(VISENTEN, Some(&b));
    let d = StoppFilm::efter(DRAKEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran utifrån (m)
const KAM: [f32; 3] = [0.0, 0.60, 2.9];
/// var bussen står (m) och hur långt landskapet är flyttat (fönstrets px), så att huset och draken är till vänster om bussen
fn utifran_lage(djur: Djur) -> (f32, f64) { if djur == Djur::Hus { (0.72, 330.) } else { (0.88, 700.) } }

pub struct Polen { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Polen {
    pub fn new(i: usize) -> Self {
        let p = Polen { f: stoppen(), i, ute: (i == 1 || i == 3).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (Some(_), Ok(fil)) = (&p.ute, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    fn djur(&self) -> Djur { if self.i == 1 { Djur::Hus } else { Djur::Drake } }
    /// nallens läge i bussfönstret i klippen utifrån (hus/drake-lage.txt), och tiderna till ljudet (-ute.txt)
    fn skriv(&self, fil: &str) {
        let (u, tt, d) = (self.ute.as_ref().unwrap(), &self.f[self.i].t, self.djur()); let f = u.f as f64; let namn = if d == Djur::Hus { "hus" } else { "drake" };
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if !utifran(d, tt, t) || self.nara(t) { return format!("{t:.4} -9000 -9000 10 0"); }
            let k = Vec3::from_array(KAM); let q = u.nalle_px(k, utifran_lage(d).0); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-{namn}-lage.txt"), rader.join("\n") + "\n").expect("läget utifrån");
        let (b, e) = (byn(tt.namn), elden(tt.namn));
        let par = if d == Djur::Hus { vec![("ut", b.ut), ("m14", b.m14), ("nar", b.nar), ("luckor", b.luckor), ("m15", b.m15), ("inn", b.inn)] } else { vec![("nar", e.nar), ("m42", e.m42), ("ut", e.ut), ("m43", e.m43), ("eld1", e.eld[0]), ("m44", e.m44), ("inn", e.inn), ("halv", e.halv), ("eld2", e.eld[1]), ("m45", e.m45), ("hel", e.hel)] };
        std::fs::write(format!("{fil}-{namn}-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("tiderna utifrån");
    }
    /// närbilden på fönstret: bussen syns inte
    fn nara(&self, t: f64) -> bool { self.djur() == Djur::Hus && t + 1e-3 >= byn(self.f[1].t.namn).nar }
    /// fönstret nära: väggen, kransen och luckorna, som sitter på gångjärn utanför kransen och svänger ut från rutan mot väggen
    fn fonstret<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (m, h) = (byn(self.f[1].t.namn), 1010.); let u = t - m.luckor; let (y, lh) = (820., 560.);
        // luckan täcker först halva fönstret; gångjärnet sitter vid kransens ytterkant, så bredden följer cosinus när den svänger 180 grader
        let lucka = |b: Bild_, sida: f64, d: f64| { let v = mjuk((u - d) / 1.5); let c = (std::f64::consts::PI * v).cos(); let w = lh * b.1; let gang = 960. + sida * 548.; let bredd = if c > 0. { 548. } else { w }; let sx = (c.abs()).max(0.012) * bredd / w;
            let riktning = if c > 0. { -sida } else { sida };
            let mork = 0.22 * (1. - c.abs()); fframes::svgr!(<g transform={format!("translate({gang} {y}) scale({:.4} 1)", sx * riktning * if b.0 == LUCKA_V.0 { -1. } else { 1. })}><g transform={format!("translate({:.1} 0)", if b.0 == LUCKA_V.0 { -w / 2. } else { w / 2. })}>{bild(b, 0., 0., lh, false, ctx)}<rect x={-w / 2.} y={-lh} width={w} height={lh} fill="#2F3F66" opacity={mork} /></g></g>) };
        fframes::svgr!(<g><rect x="-20" y="-20" width="1960" height="1120" fill="#F9F5EA" /><g filter="url(#boil-ut)">{bild(KRANS, 960., 1045., h, false, ctx)}{lucka(LUCKA_V, -1., 0.)}{lucka(LUCKA_H, 1., 0.18)}</g></g>)
    }
    fn utsidan<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let u = self.ute.as_ref().unwrap(); let d = self.djur();
        let inne = if self.nara(t) { self.fonstret(t, ctx) } else {
            // precis det som syns i fönstret, utan fönstret och en bit längre fram på vägen. Bara bussen kommer till
            let (buss, fram) = utifran_lage(d); let g = &self.f[self.i]; let s = g.s(t) + fram; let bx = s * 0.15 + BG_FAS; let i0 = (bx / 1640.).floor() as i64;
            let him: Vec<Svgr<'a>> = ctx.get_image("polen.jpg").map(|im| (i0 - 1..i0 + 3).map(|i| { let x0 = i as f64 * 1640. - bx; let (x, sx) = if i.rem_euclid(2) == 1 { (x0 + 1641.5, -1) } else { (x0, 1) }; fframes::svgr!(<image transform={format!("translate({x:.1} -40) scale({sx} 1)")} href={im.href()} width="1645" height="922" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
            let ruta = "translate(36 30) scale(1.1268)";
            fframes::svgr!(<g><g transform={ruta}>{him}</g><g filter="url(#boil-ut)"><g transform={ruta}><g transform="translate(0 -40)">{gata(t + g.start.t0, bx, HUS_Y, ctx)}</g>{g.pl_landskap(d, t, s, ctx)}</g></g>
                {u.rita_buss(Vec3::from_array(KAM), t, Bussen { x: buss, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx)}</g>)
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
type Bild_ = crate::paris_matt::Bild;
impl Video for Polen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i);
        if self.ute.is_some() && utifran(self.djur(), &self.f[i].t, t) { return self.utsidan(t, ctx); }
        let paus = |i: usize| if i == 2 { FIKA[0] } else { 0. };   // efter stopp i
        let fore: Vec<_> = i.checked_sub(1).map(|j| (&self.f[j], self.f[j].slut() + paus(j) + t)).into_iter().collect();
        let efter: Vec<_> = self.f.get(i + 1).map(|f| (f, t - self.f[i].slut() - paus(i))).into_iter().collect();
        self.f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: gatan med husraderna ligger i landskapet (`gata`). Inga djur, ingen kiosk, inget slott
const UTE: Lager = Lager { bakgrund: "polen.jpg", saker: &[], tuvor: &[], tuvfarg: ["#9ABF78", "#9ABF78"] };
/// utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i helsingfors_vag.rs
const BX_UTE: f64 = BG_FAS + 540.;
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.5;
pub struct VagenInPolen(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på gatan; de glider ner på plats medan kameran går in mot fönstret (provets klocka)
fn gatan_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let y = HUS_Y - 18. * (1. - mjuk((t - 11.45) / 1.5)); if bx != 0. { return gata(t, bx, y, ctx); } fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{gata(t, BX_UTE, y, ctx)}</g>) }
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i kapstaden_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder storkens hela landskap (se kapstaden_vag.rs)
const LANDSKAPET: &str = "landskapet";
fn storkens<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return liv_sak(t, sak, l, ctx); } let f = StoppFilm::new(STORKEN, None); f.pl_landskap(Djur::Stork, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInPolen {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = kresa_savann::Land { liv: Some((gatan_ute, storkens)), ..POLEN }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(STORKEN, None).lag_x, 0., 0.)];   // hela landskapet före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInPolen(v)
    }
}
impl Video for VagenInPolen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
