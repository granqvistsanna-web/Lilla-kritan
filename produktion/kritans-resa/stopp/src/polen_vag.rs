//! 141 Bussen till Polen, skarvarna (som london_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan visenten och draken ligger fikapausen (../../nalle-flow/fika, PLATS=polen).
//! Vägen in: STOPP=vagen-in-polen, GLID=1. Klippen utifrån har stilla kamera: byn och fönstret med luckorna (stopp 2), slottet med draken (stopp 4). Landskapet är fönstrets, flyttat i sidled.
use crate::{kopenhamn::bild, mjuk, paris::{defs, liv_sak}, polen::*, polen_matt::*, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, VagenIn, SAVANNEN};
use std::f64::consts::{PI, TAU};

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

/// vägen i byn, sedd utifrån: överkant och nederkant i bild
const VAG: [f64; 2] = [940., 1030.];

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
        let (m, h) = (byn(self.f[1].t.namn), 910.); let u = t - m.luckor; let (y, lh, b) = (792., 494., 494. * LUCKA.1);
        // luckan är kvadratisk och täcker halva fönstret och kransen. Den svänger 180 grader på gångjärnet och tar ett litet studs mot väggen; ytterkanten är närmast oss mitt i svängen och därför högst
        let lucka = |sida: f64, d: f64| { let w = u - d; let v = mjuk(w / 1.25) - if w > 1.1 { 0.07 * (-3.6 * (w - 1.1)).exp() * (TAU * 1.5 * (w - 1.1)).sin().max(0.) } else { 0. }; let (c, djup) = ((PI * v).cos(), (PI * v).sin()); let gang = 960. + sida * b; let n = 8;
            let bitar: Vec<Svgr<'a>> = (0..n).map(|j| { let (q0, q1) = (j as f64 / n as f64, (j + 1) as f64 / n as f64); let hojd = 1. + 0.16 * djup * (q0 + q1) / 2.; let id = format!("lucka{}{j}", (sida + 1.) as i32); let sx = -sida * if c.abs() < 0.012 { 0.012 } else { c };
                fframes::svgr!(<g transform={format!("translate({gang:.2} {:.2}) scale({sx:.4} {hojd:.4})", y - lh / 2.)}><clipPath id={id.clone()}><rect x={q0 * b - 1.} y="-600" width={(q1 - q0) * b + 2.} height="1200" /></clipPath><g clip-path={format!("url(#{id})")}>{bild(LUCKA, b / 2., lh / 2., lh, false, ctx)}<rect x="0" y={-lh / 2.} width={b} height={lh} fill="#2F3F66" opacity={0.26 * djup} /></g></g>).into() }).collect();
            // skuggan på väggen: smal när luckan ligger mot den, bred och svag mitt i svängen
            let (a, e) = (gang.min(gang - sida * c * b), gang.max(gang - sida * c * b)); fframes::svgr!(<g><rect x={a + 5. + 16. * djup} y={y - lh + 9. + 14. * djup} width={(e - a).max(2.)} height={lh} rx="6" fill="#6B5B45" opacity={0.24 - 0.1 * djup} />{bitar}</g>) };
        fframes::svgr!(<g><rect x="-20" y="-20" width="1960" height="1120" fill="#F9F5EA" /><g filter="url(#boil-ut)">{bild(KRANS, 960., 1000., h, false, ctx)}{lucka(-1., 0.)}{lucka(1., 0.18)}</g></g>)
    }
    fn utsidan<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let u = self.ute.as_ref().unwrap(); let d = self.djur();
        let inne = if self.nara(t) { self.fonstret(t, ctx) } else {
            // precis det som syns i fönstret, utan fönstret och en bit längre fram på vägen. Bara bussen kommer till
            let (buss, fram) = utifran_lage(d); let g = &self.f[self.i]; let s = g.s(t) + fram; let bx = s * 0.15 + BG_FAS; let i0 = (bx / 1640.).floor() as i64;
            let him: Vec<Svgr<'a>> = ctx.get_image("polen.jpg").map(|im| (i0 - 1..i0 + 3).map(|i| { let x0 = i as f64 * 1640. - bx; let (x, sx) = if i.rem_euclid(2) == 1 { (x0 + 1641.5, -1) } else { (x0, 1) }; fframes::svgr!(<image transform={format!("translate({x:.1} -40) scale({sx} 1)")} href={im.href()} width="1645" height="922" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
            // i byn: en väg av sten med gräs i kanterna, så att bussen inte står på ängen
            let (vagbana, kant) = if d == Djur::Hus { let remsor = |y: f64, h: f64, x0: f64| -> Vec<Svgr<'a>> { (0..(2000. / (0.94 * h * GRASREMSA.1)).ceil() as usize + 1).map(|i| liv_sak(t, GRASREMSA, [x0 + i as f64 * 0.94 * h * GRASREMSA.1, y, h], ctx)).collect() };
                (fframes::svgr!(<g><clipPath id="pl-vag"><rect x="-20" y={VAG[0]} width="1960" height={VAG[1] - VAG[0]} /></clipPath><g clip-path="url(#pl-vag)">{sten(200., VAG[0], VAG[0] + 260., ctx)}</g><g filter="url(#boil-ut)">{remsor(VAG[0] + 10., 40., 60.)}</g></g>), fframes::svgr!(<g filter="url(#boil-ut)"><rect x="-20" y={VAG[1]} width="1960" height="80" fill="#96BB7C" />{remsor(VAG[1] + 16., 62., -40.)}</g>)) } else { (Svgr::empty(), Svgr::empty()) };
            let ruta = "translate(36 30) scale(1.1268)";
            // huset: kameran glider sakta in mot det målade fönstret, som nästa bild visar nära
            let kam = if d == Djur::Hus { let m = byn(g.t.namn); let k = 1. + 0.08 * mjuk(0.85 * (t - m.ut) / (m.nar - m.ut)); format!("translate({:.2} {:.2}) scale({k:.5})", 1041. * (1. - k), 765. * (1. - k)) } else { String::new() };
            fframes::svgr!(<g transform={kam}><g transform={ruta}>{him}</g><g filter="url(#boil-ut)"><g transform={ruta}><g transform="translate(0 -40)">{gata(t + g.start.t0, bx, HUS_Y, ctx)}</g>{g.pl_landskap(d, t, s, ctx)}</g>{vagbana}</g>
                {u.rita_buss(Vec3::from_array(KAM), t, Bussen { x: buss, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx)}{kant}</g>)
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
/// så länge väntar åkningen in. Rad 01b (havet) är borta sedan 30/12, så bussen rullar förbi direkt
pub const VILA: f64 = 0.;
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
