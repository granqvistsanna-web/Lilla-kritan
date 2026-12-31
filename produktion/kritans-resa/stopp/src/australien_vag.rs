//! 138 Bussen till Australien, skarvarna (som polen_vag.rs): stoppen på samma sträcka och klocka. Mellan näbbdjuret och kängurun ligger fikapausen.
//! Sjön utifrån (stopp 2) har stilla kamera, och landskapet är fönstrets. Vägen in, fikapausen och slutet är inte byggda.
use crate::{australien::*, paris::defs, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px). Skattad ur 141, sätts till det fikan skriver ut när den är byggd
const FIKA: [f64; 2] = [87., 800.];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(KOALAN, None);
    let b = StoppFilm::new(SJON, Some(&a));
    let c = StoppFilm::new(NABBDJURET, Some(&b));
    let d = StoppFilm::efter(KANGURUN, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran utifrån (m), och var bussen står (m)
const KAM: [f32; 3] = [0.0, 0.46, 2.2]; const BUSSEN_X: f32 = 0.22;

pub struct Australien { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Australien {
    pub fn new(i: usize) -> Self {
        let p = Australien { f: stoppen(), i, ute: (i == 1).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (Some(u), Ok(fil)) = (&p.ute, std::env::var("KAMERA")) {
            // nallens läge i bussfönstret utifrån, och tiderna till ljudet
            let tt = &p.f[1].t; let k = Vec3::from_array(KAM); let q = u.nalle_px(k, BUSSEN_X); let h = u.f as f64 / (k.z as f64 - 0.02) * u.nalle_h as f64;
            let rader: String = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if utifran(tt, t) { format!("{t:.4} {:.2} {:.2} {h:.3} 0\n", q[0], q[1]) } else { format!("{t:.4} -9000 -9000 10 0\n") } }).collect();
            std::fs::write(format!("{fil}-sjo-lage.txt"), rader).expect("läget utifrån");
            let m = sjon(tt.namn); std::fs::write(format!("{fil}-sjo-ute.txt"), format!("m14 {:.3}\nut {:.3}\nm15 {:.3}\ninn {:.3}\n", m.m14, m.ut, m.m15, m.inn)).expect("tiderna utifrån");
        }
        p
    }
    /// precis det som syns i fönstret, utan fönstret, som polen_vag::utsidan. Bara bussen kommer till
    fn utsidan<'a>(&'a self, u: &'a VagenIn, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let g = &self.f[1]; let s = g.s(t); let (land, fas) = landet(Djur::Sjo); let bx = s * 0.15 + fas; let i0 = (bx / 1640.).floor() as i64;
        let him: Vec<Svgr<'a>> = ctx.get_image(land.bakgrund).map(|im| (i0 - 1..i0 + 3).map(|i| { let x0 = i as f64 * 1640. - bx; let (x, sx) = if i.rem_euclid(2) == 1 { (x0 + 1641.5, -1) } else { (x0, 1) }; fframes::svgr!(<image transform={format!("translate({x:.1} -40) scale({sx} 1)")} href={im.href()} width="1645" height="922" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        let ruta = "translate(36 30) scale(1.1268)"; let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            <g transform={ruta}>{him}</g><g filter="url(#boil-ut)"><g transform={ruta}><g transform="translate(0 -40)">{skogen(t, bx, ctx)}</g>{g.au_landskap(Djur::Sjo, t, s, ctx)}</g></g>
            {u.rita_buss(Vec3::from_array(KAM), t, Bussen { x: BUSSEN_X, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx)}
        </svg>)
    }
}
impl Video for Australien {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i); let f = &self.f;
        if let Some(u) = &self.ute { if utifran(&f[1].t, t) { return self.utsidan(u, t, ctx); } }
        // skogen, sjön och bäcken är samma landskap. Kängurun kommer efter fikapausen, i ett eget
        let fore: Vec<_> = if i == 1 || i == 2 { vec![(&f[i - 1], f[i - 1].slut() + t)] } else { vec![] };
        let efter: Vec<_> = if i < 2 { vec![(&f[i + 1], t - f[i].slut())] } else { vec![] };
        f[i].rita(t, &fore, &efter, ctx)
    }
}
