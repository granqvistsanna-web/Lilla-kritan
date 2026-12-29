//! 136 Bussen till Oslo, skarvarna (som kapstaden_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan rådjuret och hoppbacken ligger fikapausen
//! (../../nalle-flow/fika, PLATS=oslo). Vägen in: STOPP=vagen-in-oslo, GLID=1. Skeppet och backen har varsitt rakt klipp utifrån, med stilla kamera.
use crate::{kopenhamn::bild, mjuk, oslo::*, oslo_matt::*, paris::{defs, liv_sak, skugga, stall}, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [84.16666666666667, 799.5000074074065];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(DOMHERREN, None);
    let b = StoppFilm::new(SKEPPET, Some(&a));
    let c = StoppFilm::new(RADJURET, Some(&b));
    let d = StoppFilm::efter(BACKEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran per klipp (m): skeppet på fjorden, hela backen. Bussen står på x = BUSS[n]
const KAM: [[f32; 3]; 2] = [[0.0, 0.49, 2.87], [0.0, 0.58, 3.19]];
const BUSS: [f64; 2] = [-0.42, -0.62];
/// himlen, fjorden och snön ur bakgrunden, med horisonten på y (bildens px). Ger också vattenlinjens y
pub fn strandvy<'a>(t: f64, y: f64, dx: f64, sjo: bool, ctx: &FFramesContext<'a, '_>) -> (Svgr<'a>, f64) {
    let k = y / HORISONT; let (h, b) = (923. * k, 2160.); let bx = dx.rem_euclid(2. * b); let n = STRAND * k;
    let plattor: Vec<Svgr<'a>> = ctx.get_image("oslo.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
    (fframes::svgr!(<g><linearGradient id="ovy" gradientUnits="userSpaceOnUse" x1="0" y1={n} x2="0" y2="1080"><stop offset="0" stop-color={SNO_O} /><stop offset="1" stop-color={SNO_N} /></linearGradient><rect y={h - 60.} width="1920" height={1140. - h} fill="url(#ovy)" />{plattor}<linearGradient id="ovt" gradientUnits="userSpaceOnUse" x1="0" y1={h - 170.} x2="0" y2={h - 6.}><stop offset="0" stop-color="#FFF" stop-opacity="0" /><stop offset="1" stop-color="#FFF" /></linearGradient><mask id="ovm" maskUnits="userSpaceOnUse" x="0" y={h - 170.} width="1920" height="180"><rect y={h - 170.} width="1920" height="180" fill="url(#ovt)" /></mask><g mask="url(#ovm)"><rect y={h - 170.} width="1920" height="180" fill="url(#ovy)" /></g>{if sjo { fjorden(t, dx, y, n, 1920.) } else { Svgr::empty() }}</g>), n)
}
pub struct Oslo { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Oslo {
    pub fn new(i: usize) -> Self {
        let p = Oslo { f: stoppen(), i, ute: (i % 2 == 1).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (1 | 3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    fn djur(&self) -> Djur { [Djur::Domherre, Djur::Skepp, Djur::Radjur, Djur::Backe][self.i] }
    /// nallens läge i bussfönstret i klippet utifrån (nalle-flow/lagg-pa-oslo.py), och tiderna till ljudet
    fn skriv(&self, fil: &str) {
        let (u, tt, n) = (self.ute.as_ref().unwrap(), &self.f[self.i].t, self.i / 2); let f = u.f as f64; let namn = ["skepp", "backe"][n];
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if !utifran(self.djur(), tt, t) { return format!("{t:.4} -9000 -9000 10 0"); }
            let k = Vec3::from_array(KAM[n]); let q = u.nalle_px(k, BUSS[n] as f32); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-{namn}-lage.txt"), rader.join("\n") + "\n").expect("läget utifrån");
        let par = if n == 0 { vec![("ut", tt.k2), ("inn", tt.k3)] } else { let l = ljus(tt.namn); vec![("ut", l.ut), ("m42", l.m42), ("m43", l.m43), ("skymmer", l.skymmer), ("tand", l.tand), ("m44", l.m44), ("m45", l.m45), ("inn", l.inn), ("om", OM), ("tand_d", TAND_D), ("lampor", LAMPOR as f64)] };
        std::fs::write(format!("{fil}-{namn}-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("tiderna utifrån");
    }
    fn utsidan<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let n = self.i / 2; let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[self.i].t); let k = Vec3::from_array(KAM[n]); let f = u.f as f64;
        let px = |x: f64, y: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m, m] };
        let sak = |b, x: f64, z: f32, h: f64, vand: bool| { let p = px(x, 0., z); stall(t, b, p[0], p[1], h * p[2], vand, 0., ctx) };
        let buss = u.rita_buss(k, t, Bussen { x: BUSS[n] as f32, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx);
        // `over`: skymningen över allt utom bussen, och lamporna
        let (bak, fram, over) = if n == 0 {
            // skeppet på fjorden, bussen liten på vägen nedanför
            let (vy, vatten) = strandvy(t, 470., 420., true, ctx); let stad = andra_sidan(370., 470., 1.25, ctx); let v = t - tt.k2; let q = px(0., 0., -0.9);
            (fframes::svgr!(<g>{vy}{stad}</g>), (fframes::svgr!(<g>{skeppet("uskepp", t, 1130. + 16. * v, vatten - 62., 900., 1., false, ctx)}{bild(DRIVA_LAG, 330., q[1], 92., false, ctx)}{sak(GRAN2, -1.55, -0.85, 0.50, false)}{sak(GRAN3, -1.22, -0.8, 0.26, false)}{sak(GRAN2, 1.45, -0.75, 0.46, true)}{sak(GRAN3, 1.13, -0.7, 0.24, false)}</g>),
                fframes::svgr!(<g>{sak(BUSKE, 0.66, 0.35, 0.07, false)}{sak(GRAN3, 0.98, 0.45, 0.24, false)}{sak(GRAN3, -0.95, 0.5, 0.2, true)}</g>)), Svgr::empty())
        } else {
            // hela backen, med granarna och bussen små nedanför
            let l = ljus(tt.namn); let (x, y, w) = (1120., 800., 1500.); let (vy, _) = strandvy(t, 580., 300., false, ctx); let k = 580. / HORISONT; let skog = skogsranden("uskog", 300., -900., 2160., 923. * k, 1920., ctx); let sh = 210.; let sw = sh * SKOG_LITEN.1;
            let rad: Vec<Svgr<'a>> = [(-0.1, false), (0.75, true), (11.9, false)].iter().map(|&(k, vand)| fframes::svgr!(<g>{skugga(k * sw, y + 12., 0.46 * sw, 0.8)}{bild(SKOG_LITEN, k * sw, y + 16., sh, vand, ctx)}</g>)).collect();
            let hu = t - l.m43 + 0.7; let bakom = bakom_tornet(hu);
            // haren åker iväg först, och hoppar när Malin säger "Här hoppar man jättelångt på skidor!", och jublar nedanför backen när lamporna tänds
            (fframes::svgr!(<g>{vy}{skog}</g>), (fframes::svgr!(<g>{if bakom { fframes::svgr!(<g><clipPath id="tornet"><rect x="0" y="-20" width="1920" height={y - 0.965 * w / BACKE.1 + 20.} /></clipPath><g clip-path="url(#tornet)">{haren(hu, x, y, w, ctx)}</g></g>) } else { Svgr::empty() }}{backe(x, y, w, false, ctx)}{if bakom { Svgr::empty() } else { haren(hu, x, y, w, ctx) }}{bild(DRIVA_LAG, x - 0.22 * w, y + 34., 70., false, ctx)}{bild(DRIVA_LAG, x + 0.24 * w, y + 32., 66., true, ctx)}{rad}{sak(GRAN3, 0.92, 0.45, 0.17, false)}{sak(BUSKE, 0.5, 0.5, 0.07, false)}</g>), Svgr::empty()), fframes::svgr!(<g>{skymning("usk", skym(&l, t), -20., 1960., 1080., 580.)}{lampor("ul", t - l.tand, x, y, w)}</g>))
        };
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {bak}<g filter="url(#boil-ut)">{fram.0}</g>{over}{buss}<g filter="url(#boil-ut)">{fram.1}</g>
        </svg>)
    }
}
impl Video for Oslo {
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

/// vägen in utifrån: granar och en liten buske med snö; trähusen och fjorden ligger i landskapet (`strand`). Inga djur, inget skepp och ingen backe
const UTE: Lager = Lager { bakgrund: "oslo.jpg",
    saker: &[Sak { fil: GRAN2.0, bh: GRAN2.1, x: 300., y: 846., h: 330. }, Sak { fil: GRAN3.0, bh: GRAN3.1, x: 1640., y: 846., h: 200. }, Sak { fil: BUSKE.0, bh: BUSKE.1, x: 1390., y: 842., h: 84. }, Sak { fil: STAKET.0, bh: STAKET.1, x: 600., y: 842., h: 96. }, Sak { fil: STAKET.0, bh: STAKET.1, x: 600. + 0.93 * 96. * STAKET.1, y: 842., h: 96. }, Sak { fil: LYKTA.0, bh: LYKTA.1, x: 480., y: 842., h: 300. }, Sak { fil: LYKTA.0, bh: LYKTA.1, x: 1500., y: 842., h: 300. }],
    tuvor: &[], tuvfarg: ["#E8F1F8", "#E8F1F8"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInOslo(VagenIn);
/// i helbilden utifrån står husen längre bak, så att bussen kör på vägen; de glider ner på plats medan kameran går in mot fönstret (provets klocka)
/// Utsidan frågar med bx = 0 (himlens nollpunkt). Där ritas husen som de ligger i fönstret när bussen står, så att det är samma hus genom rutan före och efter glidet (Sanna 28/12: "polish the transition of beginning where the bg change")
fn stranden_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let y = HUS_Y - 14. * (1. - mjuk((t - 11.45) / 1.5));
    if bx != 0. { return strand(t, bx, y, None, ctx); } let [bx, s] = *STAR.get().expect("STAR");
    // spårvagnen glider in bakom nallen när kameran står vid fönstret. Lyktan och granen närmast tonas in medan bussens vägg täcker bilden: de syns bara genom rutan, som efter glidet
    let nara = mjuk((t - 12.35) / 0.45); let land = if nara > 0. { fframes::svgr!(<g transform="translate(0 40)" opacity={nara}>{domherrens(t, (LANDSKAPET, 1.), [StoppFilm::new(DOMHERREN, None).lag_x - s, 0., 0.], ctx)}</g>) } else { Svgr::empty() };
    fframes::svgr!(<g transform={format!("translate({bx:.2} 0)")}>{strand(t, bx, y, Some(-1700. * (1. - mjuk((t - 12.9) / 3.2))), ctx)}{land}</g>) }
/// när bussen står i vägen in (fönstrets px): bakgrundens förskjutning och bussens sträcka
static STAR: std::sync::OnceLock<[f64; 2]> = std::sync::OnceLock::new();
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i tokyo_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder domherrens hela landskap. Utsidan och närlagret kallar samma funktion med sina egna bilder (och med ""), och de ska ritas som vanligt
const LANDSKAPET: &str = "landskapet";
/// domherrens hela landskap i vägen in: x är var `lag_x` ligger i fönstret, provets klocka är KLIPP när stoppet börjar
fn domherrens<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return liv_sak(t, sak, l, ctx); } let f = StoppFilm::new(DOMHERREN, None); f.os_landskap(Djur::Domherre, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInOslo {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = kresa_savann::Land { liv: Some((stranden_ute, domherrens)), ..OSLO }; v.prov.bg_fas = BG_FAS; STAR.get_or_init(|| { let s = v.prov.s_px(19.); [s * 0.15 + BG_FAS, s] });
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(DOMHERREN, None).lag_x, 0., 0.)];   // hela landskapet (huset med våfflorna, granarna, domherren under granriset) före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInOslo(v)
    }
}
impl Video for VagenInOslo {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
