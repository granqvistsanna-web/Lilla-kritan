//! 130 Bussen till Washington, skarvarna (som paris_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan gåsen och tornet ligger fikapausen
//! (../../nalle-flow/fika, PLATS=washington). Vägen in: STOPP=vagen-in-washington, GLID=1. Vita huset och tornet får raka klipp utifrån, med bussen ur vägen in.
use crate::{kopenhamn::{bild, krus}, mjuk, paris::{defs, liv_sak, skugga, stall}, tona_in, washington::*, washington_matt::*, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [82.53333333333333, 795.4999925925936];
const DJUR: [Djur; 4] = [Djur::Tvatt, Djur::Hus, Djur::Gas, Djur::Torn];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(TVATTEN, None);
    let b = StoppFilm::new(HUSET, Some(&a));
    let c = StoppFilm::new(GASEN, Some(&b));
    let d = StoppFilm::efter(TORNET, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran per klipp (m): Vita huset med bussen liten på gatan, fönsterraderna (kameran glider sakta längs dem), tornet vid dammen
const KAM: [[f32; 3]; 3] = [[0.0, 0.55, 3.6], [-0.86, 0.62, 0.62], [0.30, 1.25, 5.2]];
/// så mycket högre upp ligger hela bilden i klippet vid tornet (px): kameran står högre, så att dammen är djup nog för hela spegelbilden (27/12)
const LYFT: [f64; 3] = [0., 0., 150.];
/// bussens plats i klippen utifrån (m): till vänster om fontänen vid Vita huset
const BUSS_X: [f32; 3] = [-0.85, 0., 0.];
/// Vita huset utifrån: z, höjd (m). Tornet: x, z, höjd. Den långa dammen: z för bortre och hitre kanten, vänster ände
const HUS_UTE: (f32, f64) = (-1.2, 1.12);
const TORN_UTE: (f64, f32, f64) = (0.62, -3.3, 2.15);
const DAMM_UTE: ([f32; 2], f64) = ([-2.65, -0.40], -6.);          // samma gräskant framför tornet som i fönstret; dammen fortsätter ut ur bild åt båda håll, som där
/// himlen, trädranden och gräset ur stadens bakgrund, med horisonten på y (bildens px)
pub fn himmel<'a>(y: f64, dx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let h = y / (HORISONT / 923.); let b = 2160.; let bx = dx.rem_euclid(2. * b);
    ctx.get_image("washington.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect::<Vec<Svgr<'a>>>()).map(|v| fframes::svgr!(<g>{v}</g>)).into()
}
/// gatan bussen står på, mellan y0 och y1 (bildens px), med ljus kantsten på båda sidor
pub fn vagbana<'a>(y0: f64, y1: f64, k: f64) -> Svgr<'a> {
    fframes::svgr!(<g><rect x="-40" y={y0 - 9. * k} width="2000" height={9. * k + 1.} fill="#E2DED5" /><rect x="-40" y={y0} width="2000" height={y1 - y0} fill="#C3C5C6" /><rect x="-40" y={y0} width="2000" height={5. * k} fill="#A9ABAD" /><rect x="-40" y={y1 - 1.} width="2000" height={8. * k} fill="#E2DED5" /></g>)
}

/// ett av stoppen med sina grannar
pub struct Washington { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Washington {
    pub fn new(i: usize) -> Self {
        let p = Washington { f: stoppen(), i, ute: (i == 1 || i == 3).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (1 | 3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    fn kam(&self, n: usize, t: f64) -> Vec3 { let k = KAM[n]; let x = if n == 1 { k[0] + 0.62 * mjuk((t - klipp(self.f[1].t.namn).ut2) / 5.6) as f32 } else { k[0] }; vec3(x, k[1], k[2]) }
    /// nallens läge i bussfönstret i klippen utifrån (nalle-flow/lagg-pa-washington.py), och tiderna till ljudet
    fn skriv(&self, fil: &str) {
        let (u, tt, i) = (self.ute.as_ref().unwrap(), &self.f[self.i].t, self.i); let f = u.f as f64; let namn = ["", "hus", "", "torn"][i];
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; let Some(n) = utifran(DJUR[i], tt, t).filter(|n| *n != 1) else { return format!("{t:.4} -9000 -9000 10 0") };
            let k = self.kam(n, t); let q = u.nalle_px(k, BUSS_X[n]); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1] - LYFT[n], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-{namn}-lage.txt"), rader.join("\n") + "\n").expect("läget utifrån");
        let (k, b) = (klipp(tt.namn), spegel(tt.namn));
        let par: Vec<(&str, f64)> = if i == 1 { let g = &self.f[2].t; let u = |n: usize| ungtid(g, n); vec![("ut1", k.ut1), ("ut2", k.ut2), ("m15", k.m15), ("in", k.inn), ("fontan", tt.handl), ("unge0", u(0)[0]), ("unge1", u(1)[0]), ("unge2", u(2)[0]), ("plums0", u(0)[1] + HOPP), ("plums1", u(1)[1] + HOPP), ("plums2", u(2)[1] + HOPP)] }
            else { vec![("ut", b.ut), ("in", b.inn), ("m43", b.m43), ("vind", b.vind), ("tyst", b.tyst), ("hel", b.hel), ("bort", b.bort)] };
        std::fs::write(format!("{fil}-{namn}-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("tiderna utifrån");
    }
    fn utsidan<'a>(&'a self, n: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let u = self.ute.as_ref().unwrap(); let k = self.kam(n, t); let f = u.f as f64;
        let px = |x: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - LYFT[n] + k.y as f64 * m, m] };
        let s = |b, x: f64, z: f32, h: f64| { let p = px(x, z); stall(t, b, p[0], p[1], h * p[2], x > 0., 0., ctx) };
        let vag = if n == 1 { Svgr::empty() } else { vagbana(px(0., -0.14)[1], px(0., 0.3)[1], 0.9) };
        let scen = if n < 2 {
            let (z, h) = HUS_UTE; let p = px(0., z); let ho = h * p[2]; let hk = 0.075;
            let hack: Vec<Svgr<'a>> = (-4..5).map(|i| { let q = px(i as f64 * hk * HACK.1 * 0.98, z + 0.16); bild(HACK, q[0], q[1], hk * q[2], i % 2 != 0, ctx) }).collect();
            let rab = |x: f64| { let q = px(x, -0.62); bild(RABATT, q[0], q[1], 0.06 * q[2], x > 0., ctx) }; let q = px(0., -0.6); let fh = 0.075 * q[2];
            fframes::svgr!(<g>{s(PARKTRAD, -1.95, -1.5, 0.86)}{s(PARKTRAD, 1.95, -1.5, 0.9)}{skugga(p[0], p[1], 0.46 * ho * VITAHUSET.1, 0.6)}{bild(VITAHUSET, p[0], p[1], ho, false, ctx)}{hack}
                {s(PARKTRAD, -1.55, -0.75, 0.74)}{s(SKOGTRAD, -1.1, -0.7, 0.8)}{s(PARKTRAD, 1.6, -0.75, 0.78)}{if n == 0 { fframes::svgr!(<g>{rab(-0.62)}{rab(0.62)}{skugga(q[0], q[1], 0.5 * fh * FONTAN.1, 0.7)}{bild(FONTAN, q[0], q[1], fh, false, ctx)}{fontan(t, q[0], q[1] - FONTAN_YTA * fh, 0.13 * q[2], 0.55)}</g>) } else { Svgr::empty() }}</g>)
        } else {
            let (x, z, h) = TORN_UTE; let p = px(x, z); let ho = h * p[2]; let ([z0, z1], vx) = DAMM_UTE; let (a, b) = (px(vx, z0), px(vx, z1)); let d = |ut: f64| format!("M{:.1} {:.1} L2000 {:.1} L2000 {:.1} L{:.1} {:.1} Z", a[0] - ut, a[1] - 0.5 * ut, a[1] - 0.5 * ut, b[1] + 0.7 * ut, b[0] - 1.5 * ut, b[1] + 0.7 * ut);
            // träden och häcken vid tornet: samma rad som i fönstret (`Torn` i washington.rs), i tornets skala
            let e = ho / TORN_HOJD; let rader: Vec<(f64, f64)> = (-3..4).filter(|n| *n != 0).map(|n| (p[0] + e * alm_x(n), e * alm_h(n))).collect();
            let trad: Vec<Svgr<'a>> = rader.iter().map(|r| stall(t, ALMRAD, r.0, p[1] - 2., r.1, false, 0., ctx)).collect();
            let tspeg: Vec<Svgr<'a>> = rader.iter().map(|r| ctx.get_image(ALMRAD.0).map(|im| fframes::svgr!(<image transform={format!("translate({:.1} {:.1}) scale(1 -0.4)", r.0, a[1])} href={im.href()} x={-r.1 * ALMRAD.1 / 2.} y={-r.1} width={r.1 * ALMRAD.1} height={r.1} preserveAspectRatio="none" opacity="0.42" />)).unwrap_or_else(Svgr::empty)).collect();
            let hack = |v: f64| bild(HACK, p[0] + v * 0.5 * e * (34. * HACK.1 + TORN_HOJD * TORN.1), p[1] + 6. * e, 34. * e, v > 0., ctx);
            // träden närmast bussen, som skymmer till vänster i fönstret: samma krona och stam
            let nara = |x: f64, k: (&'static str, f64), h: f64| { let q = px(x, -0.27); fframes::svgr!(<g>{skugga(q[0], q[1], 0.2 * h * q[2], 0.8)}{bild(STAM, q[0], q[1], 0.52 * h * q[2], false, ctx)}{bild(k, q[0], q[1] - 0.4 * h * q[2], 0.6 * h * q[2], false, ctx)}</g>) };
            fframes::svgr!(<g>{trad}{skugga(p[0], p[1], 0.7 * ho * TORN.1, 0.8)}{bild(TORN, p[0], p[1], ho, false, ctx)}{hack(-1.)}{hack(1.)}
                {vatten("wa-damm")}<path d={d(11.)} fill="#D9D4C6" /><path d={d(4.)} fill="#B5B0A3" /><path d={d(0.)} fill="url(#wa-damm)" /><clipPath id="wa-ute"><path d={d(0.)} /></clipPath>
                <g clip-path="url(#wa-ute)">{tspeg}{spegelbild("spu", t, TORN, p[0], a[1], 0.86 * (b[1] - a[1]), ho * TORN.1, 0., 1.2, ctx)}{krus(t, 300., a[1] + 4., b[1], 1920., 0.5)}</g>{nara(-1.75, KRONA2, 0.95)}{nara(-0.55, KRONA, 0.92)}</g>)
        };
        let buss = if n == 1 { Svgr::empty() } else { u.rita_buss(k, t, Bussen { x: BUSS_X[n], hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx) };
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {himmel(px(0., -4.5)[1], 700., ctx)}
            <g filter="url(#boil-ut)">{vag}{scen}</g>
            <g transform={format!("translate(0 {})", -LYFT[n])}>{buss}</g>
        </svg>)
    }
}
impl Video for Washington {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i);
        if let Some(n) = utifran(DJUR[i], &self.f[i].t, t) { return self.utsidan(n, t, ctx); }
        let paus = |i: usize| if i == 2 { FIKA[0] } else { 0. };   // efter stopp i
        let fore: Vec<_> = i.checked_sub(1).map(|j| (&self.f[j], self.f[j].slut() + paus(j) + t)).into_iter().collect();
        let efter: Vec<_> = self.f.get(i + 1).map(|f| (f, t - self.f[i].slut() - paus(i))).into_iter().collect();
        self.f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: hela staden är en enda sak, UTE_STAD, som `staden_ute` ritar. Inga djur, inget vitt hus och inget torn
const UTE_STAD: &str = "staden utifrån";
const UTE: Lager = Lager { bakgrund: "washington.jpg", saker: &[Sak { fil: UTE_STAD, bh: 1., x: 0., y: 0., h: 1. }], tuvor: &[], tuvfarg: ["#8DB765", "#8DB765"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.2;
pub struct VagenInWashington(VagenIn);
/// fönsterbildens klocka = delens + UTE_KLOCKA under glidet (utsidan: PROV_T - GLID_D)
const UTE_KLOCKA: f64 = 6.6;
/// gatan i fönstret. Utifrån är bx 0: där ligger staden i sakernas lager i stället (`staden_ute`)
fn gatan<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if bx == 0. { Svgr::empty() } else { staden(t, bx, ctx) } }
/// staden utifrån: samma gata, hus, lyktor och träd som i fönstret, ritade med samma funktioner och räknade baklänges till den plats de har när glidet genom bussen börjar
/// (utsidan: glider(), lager_tr; som `ute_saker` i helsingfors_vag.rs). Då står allt still i skarven (Sanna 28/12: "polish transition").
fn staden_ute<'a>(t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = kresa_savann::Prov::new().s_px(9.8 + UTE_KLOCKA); let x0 = StoppFilm::new(TVATTEN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan(); let klocka = t + UTE_KLOCKA - KLIPP;
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let (k, x, y) = (r * c / z, 960. + (960. * (1. - r) + r * 36. - 960. - dx) / z, 540. + (-47.7 + r * 30. - 540. - dy) / z);
    let saker: Vec<Svgr<'a>> = vagen(Djur::Tvatt).iter().map(|v| vagsak(klocka, v, x0, ctx)).collect();
    // gatan fortsätter förbi husen nedanför det som syns i fönstret, så att bussen har väg framför sig
    fframes::svgr!(<g transform={format!("translate({x:.3} {y:.3}) scale({k:.5})")}>
        <g transform="translate(0 -40)">{staden(klocka, BG_FAS + 0.15 * s, ctx)}<rect x="1600" y="874" width="1200" height="10" fill="#E2DED5" /><rect x="-900" y="882" width="3700" height="440" fill="#D3D3D0" /></g>
        {saker}{lunden(klocka, x0, ctx)}
    </g>)
}
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i tokyo_vag.rs
const KLIPP: f64 = 21.2;
/// tvättbjörnens hela landskap i vägen in: x är var `lag_x` ligger i fönstret, provets klocka är KLIPP när stoppet börjar
/// Samma funktion ritar staden utifrån och närlagret
fn tvattens<'a>(t: f64, (fil, bh): (&'static str, f64), [x, y, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if fil == UTE_STAD { return staden_ute(t, ctx); }
    if fil != "landskapet" { return liv_sak(t, (fil, bh), [x, y, h], ctx); }
    let f = StoppFilm::new(TVATTEN, None); f.wa_landskap(Djur::Tvatt, t - KLIPP, f.lag_x - x, ctx)
}
impl VagenInWashington {
    pub fn new() -> Self {
        let mut v = VagenIn::new(UTE);
        v.prov.land = kresa_savann::Land { liv: Some((gatan, tvattens)), ..WASHINGTON }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![("landskapet", 1., StoppFilm::new(TVATTEN, None).lag_x, 0., 0.)];   // hela landskapet (bäcken, träden, trädet med hålet, huset med pannkakorna) före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInWashington(v)
    }
}
impl Video for VagenInWashington {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
