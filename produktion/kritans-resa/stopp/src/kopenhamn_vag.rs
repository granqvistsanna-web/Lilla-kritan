//! 126 Bussen till Köpenhamn, skarvarna (som paris_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan svanen och bron ligger fikapausen
//! (../../nalle-flow/fika, PLATS=kopenhamn). Vägen in: STOPP=vagen-in-kopenhamn, GLID=1. Brons två raka klipp utifrån ritas här, med bussen ur vägen in.
use crate::{bump, gulkrita, kopenhamn::*, kopenhamn_matt::*, mjuk, paris::{defs, skugga}, tona_in, StoppFilm, Tider, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};
use std::f64::consts::TAU;

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [88.2, 800.4999925925873];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(MASEN, None);
    let b = StoppFilm::new(CYKELN, Some(&a));
    let c = StoppFilm::new(SVANEN, Some(&b));
    let d = StoppFilm::efter(BRON, Some(&c), FIKA);
    [a, b, c, d]
}

// ---- brons klipp utifrån (m): körbanan är y 0 och bussens plan z 0. Vattnet ligger `YTA` under ----
/// kameran per klipp: springan i vägen, och helbilden med bussen vid bommen
const KAM: [[f32; 3]; 2] = [[0.10, 0.10, 0.95], [0.0, 0.24, 2.1]];
const YTA: f64 = -0.16;
/// där halvorna sitter fast, deras längd, och kajernas fram- och bakkant
const FAST: [f64; 2] = [-0.24, 0.44];
const KLAFF: f64 = 0.337;
/// så mycket längre blir varje halva medan den fälls ner, så att de möts helt när bron är hel igen (springan före är med mening)
const MOTS: f64 = 0.010;
const KAJ_Z: [f32; 2] = [0.15, -0.2];
const BUSS_X: f32 = -0.645;
const BOM_X: f64 = -0.262;
const BAT_H: f64 = 0.47;
/// husen på andra sidan bron (m, 7 m bort)
const STAD_H: f64 = 1.15;
/// så långt upp går halvorna, och så långt upp ligger den vänstra när bussen kommer (grader)
const OPPEN: f64 = 62.;
const GLIPA: f64 = 4.5;
/// (vänstra, högra) halvans vinkel
fn vinkel(tt: &Tider, t: f64) -> [f64; 2] { let b = bron(tt.vem); let k = |a: [f64; 2]| mjuk((t - a[0]) / (a[1] - a[0])); let (u, n) = (k(b.res), k(b.ner)); [(GLIPA + (OPPEN - GLIPA) * u) * (1. - n), OPPEN * u * (1. - n)] }
/// segelbåtens väg: in från höger framför kajen, genom öppningen, och rakt bort i mitten, så att halvorna fälls på var sin sida om den. (x, z) i m
fn baten(tt: &Tider, t: f64) -> Option<[f64; 2]> {
    let b = bron(tt.vem); let u = (t - b.bat[0]) / (b.bat[1] - b.bat[0]); if !(0. ..=1.6).contains(&u) { return None; }
    // punkterna längs vägen, mjukt emellan (Catmull-Rom)
    const P: [[f64; 3]; 7] = [[0., 1.35, 0.42], [0.24, 0.42, 0.38], [0.42, 0.15, 0.12], [0.56, 0.135, -0.35], [0.74, 0.19, -2.], [1., 0.28, -3.8], [1.6, 0.4, -6.]];
    let i = P.windows(2).position(|w| u <= w[1][0]).unwrap_or(5); let v = (u - P[i][0]) / (P[i + 1][0] - P[i][0]);
    let k = |a: usize| { let p = |j: usize| P[j][a]; let d = |j: usize| if j == 0 { (p(1) - p(0)) / (P[1][0] - P[0][0]) } else if j == 6 { (p(6) - p(5)) / (P[6][0] - P[5][0]) } else { (p(j + 1) - p(j - 1)) / (P[j + 1][0] - P[j - 1][0]) };
        let l = P[i + 1][0] - P[i][0]; let (v2, v3) = (v * v, v * v * v); (2. * v3 - 3. * v2 + 1.) * p(i) + (v3 - 2. * v2 + v) * l * d(i) + (-2. * v3 + 3. * v2) * p(i + 1) + (v3 - v2) * l * d(i + 1) };
    Some([k(1), k(2)])
}
/// himlen och trädranden ur bakgrunden med horisonten på y (bildens px), och vattnet därunder ner till bildens kant
pub fn himmel_vatten<'a>(y: f64, dx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let h = y / (HORISONT / 923.); let b = 2160.; let bx = dx.rem_euclid(2. * b);
    let plattor: Vec<Svgr<'a>> = ctx.get_image("kopenhamn.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
    fframes::svgr!(<g>{plattor}{vattnet(y)}</g>)
}
/// vattnets toner ur bakgrundsbilden, från horisonten y ner till bildens kant
pub fn vattnet<'a>(y: f64) -> Svgr<'a> {
    fframes::svgr!(<g><linearGradient id="ko-vatten" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ADC7CE" stop-opacity="0" /><stop offset="0.06" stop-color="#C6D9DE" /><stop offset="0.25" stop-color="#C9DCE2" /><stop offset="0.45" stop-color="#B7CFD8" /><stop offset="0.7" stop-color="#8FB2C5" /><stop offset="1" stop-color="#6E9AB3" /></linearGradient><rect x="-10" y={y} width="1940" height={1090. - y} fill="url(#ko-vatten)" /></g>)
}

/// ett av stoppen med sina grannar
pub struct Kopenhamn { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Kopenhamn {
    pub fn new(i: usize) -> Self {
        let p = Kopenhamn { f: stoppen(), i, ute: (i == 3).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    /// nallens läge i bussfönstret i klippen utifrån (nalle-flow/lagg-pa-kopenhamn.py), och brons tider till ljudet
    fn skriv(&self, fil: &str) {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let f = u.f as f64;
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; let Some(1) = utifran(tt, t) else { return format!("{t:.4} -9000 -9000 10 0") };
            let k = Vec3::from_array(KAM[1]); let q = u.nalle_px(k, BUSS_X); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-bro-lage.txt"), rader.join("\n") + "\n").expect("brons läge");
        let e = bron(tt.vem); let par = [("ut", e.ut), ("hel", e.hel), ("res0", e.res[0]), ("res1", e.res[1]), ("bat0", e.bat[0]), ("bat1", e.bat[1]), ("ner0", e.ner[0]), ("ner1", e.ner[1]), ("inn", e.inn)];
        std::fs::write(format!("{fil}-bro-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("brons tider");
    }
    fn utsidan<'a>(&'a self, n: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let k = Vec3::from_array(KAM[n]); let f = u.f as f64; let b = bron(tt.vem);
        let px = |x: f64, y: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m, m] };
        let hor = 540. + 0.02 * f; let [mitt, vag, m] = px(0., 0., 0.); let _ = mitt; let p2 = |a: [f64; 3]| format!("{:.1} {:.1}", a[0], a[1]);
        // kajerna: körbanan uppifrån, muren mot oss och muren inåt kanalen
        let kaj = |x: f64, ut: f64| { let (a, c, d, e) = (px(x, 0., KAJ_Z[0]), px(x, 0., KAJ_Z[1]), px(x, YTA, KAJ_Z[0]), px(x, YTA, KAJ_Z[1])); let (av, cv) = (px(x + ut, 0., KAJ_Z[0]), px(x + ut, 0., KAJ_Z[1])); let kant = 0.022 * m; let (x0, x1) = (a[0].min(av[0]), a[0].max(av[0]));
            let fog: Vec<Svgr<'a>> = (0..28).filter_map(|i| { let q = x + ut.signum() * (0.06 + 0.115 * (i / 2) as f64 + 0.05 * (i % 2) as f64); let p = px(q, YTA * (0.36 + 0.36 * (i % 2) as f64), KAJ_Z[0]); (p[0] > -100. && p[0] < 2020.).then(|| fframes::svgr!(<rect x={p[0] - 0.022 * m} y={p[1] - 0.008 * m} width={0.044 * m} height={0.016 * m} rx={0.005 * m} fill={if i % 3 == 0 { "#D98C73" } else { "#A84F3B" }} opacity="0.55" />)) }).collect();
            fframes::svgr!(<g><path d={format!("M{} L{} L{} L{} Z", p2(a), p2(c), p2(e), p2(d))} fill="#9C4A38" /><path d={format!("M{} L{} L{} L{} Z", p2(a), p2(av), p2(cv), p2(c))} fill="#B4B7B8" />
                <rect x={x0} y={a[1]} width={x1 - x0} height={d[1] - a[1]} fill="#C1624B" />{fog}<rect x={x0} y={d[1] - 0.012 * m} width={x1 - x0} height={0.016 * m} fill="#4F7F9B" opacity="0.35" /><rect x={x0} y={a[1] - 2.} width={x1 - x0} height={kant} rx="4" fill="#DEDCD4" /></g>) };
        let v = vinkel(tt, t); let (kh, kw) = (KLAFF * m / BROKLAFF.1, (KLAFF + MOTS * mjuk((t - b.ner[0]) / (b.ner[1] - b.ner[0]))) * m);
        // halvan: körbanans ovansida (BRO_YTA av höjden) ligger i nivå med vägen och vrids kring fästet
        let klaff = |i: usize| ctx.get_image(BROKLAFF.0).map(|im| { let p = px(FAST[i], 0., 0.); let sx = if i == 0 { 1 } else { -1 }; fframes::svgr!(<image href={im.href()} transform={format!("translate({:.1} {:.1}) scale({sx} 1) rotate({:.3})", p[0], p[1], -v[i])} x={-0.004 * m} y={-BRO_YTA * kh} width={kw} height={kh} preserveAspectRatio="none" />) });
        let halvor = || fframes::svgr!(<g>{klaff(0)}{klaff(1)}</g>); let mx = px(0.10, 0., 0.)[0]; let pop = 1. + 0.03 * bump(t, tt.pop, 0.45);
        let gul = if n == 1 && t >= tt.pop && t < b.bat[0] + 1. { gulkrita::kontur("bro-ut", vec![halvor()], t - tt.pop, 15., [mx, vag - 0.15 * m], [mx - 0.6 * m, vag - 0.6 * m, 1.2 * m, 0.8 * m]) } else { Svgr::empty() };
        // maskinhusen i tegel på kajerna, bakom vägen
        let torn = |x: f64, h: f64| { let p = px(x, 0., -0.17); fframes::svgr!(<g>{skugga(p[0], p[1], 0.42 * h * p[2] * BROTORN.1, 0.9)}{bild(BROTORN, p[0], p[1] + 3., h * p[2], x > 0., ctx)}</g>) };
        let bat = baten(tt, t).filter(|_| n == 1); let bat_z = bat.map_or(9., |q| q[1]);
        let baten = bat.map(|[x, z]| { let p = px(x, YTA, z as f32); let h = BAT_H * p[2]; let g = 0.006 * p[2] * (TAU * t / 3.1).sin(); let r = 0.8 * (TAU * t / 4.3).sin();
            let form = fframes::svgr!(<g transform={format!("rotate({r:.2} {:.1} {:.1})", p[0], p[1])}>{bild(SEGELBAT, p[0], p[1] + 0.07 * h + g, h, false, ctx)}</g>); let k = (1. - mjuk((t - b.bat[1] - 3.) / 1.)).max(0.); fframes::svgr!(<g opacity={k}>{flyter("bro-bat", t, p[0], p[1], 0.33 * h * SEGELBAT.1, 0.1 * p[2], form)}</g>) });
        let bom = |lyft: f64| { let p = px(BOM_X, 0., 0.05); let h = 0.14 * p[2]; let w = h * BOM_ARM.1; let (vx, vy) = ((BOM_VRID[0] - 0.5) * w, -(1. - BOM_VRID[1]) * h);
            // armen ligger tvärs över vägen, så från sidan ses den förkortad; när den lyfts blir den hela sin längd
            let (c, s) = (lyft.to_radians().cos(), lyft.to_radians().sin()); let (ax, ay) = (0.40 * c, s + 0.13 * c); let (grader, langd) = (ay.atan2(ax).to_degrees(), 0.31 * p[2] * ax.hypot(ay) / (BOM_VRID[0] * w));
            fframes::svgr!(<g transform={format!("translate({:.1} {:.1})", p[0] - (BOM_VRID[0] - 0.5) * w, p[1])}>{skugga(vx, 0., 0.03 * p[2], 0.9)}<g transform={format!("translate({vx:.1} {vy:.1}) rotate({grader:.2}) scale({langd:.4} 1) translate({:.1} {:.1})", -vx, -vy)}>{bild(BOM_ARM, 0., 0., h, false, ctx)}</g>{bild(BOM_STOLPE, 0., 0., h, false, ctx)}</g>) };
        let lyft = 74. * mjuk((t - b.inn + 0.75) / 0.7);
        let buss = if n == 0 { Svgr::empty() } else { u.rita_buss(k, t, Bussen { x: BUSS_X, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx) };
        // staden på andra sidan, i en obruten rad på sin kaj (28/12): båten seglar dit in
        let langt = { let p = px(0.1, YTA, -7.); let q = STAD_H * p[2] / 400.; let y = p[1] - KAJ_H * q; let vilka = |i: i64| (if i.rem_euclid(2) == 0 { HUS2_LANGT } else { HUS_LANGT }, false); fframes::svgr!(<g>{husen(p[0] - 0.4 * STAD_H * p[2], y, q, 1920., vilka, false, ctx)}</g>) };
        let fro = (t * 6.).floor() as i64 % 97 + 1; let bak = bat_z <= 0.;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {himmel_vatten(hor, 900., ctx)}
            <g filter="url(#boil-ut)">{langt}{krus(t, 700., px(0., YTA, -7.)[1] + 16., 1100., 1920., if n == 0 { 1.7 } else { 1.15 })}{Svgr::from(baten.clone().filter(|_| bak))}
                {torn(-0.36, 0.42)}{torn(0.6, 0.42)}{kaj(FAST[0], -3.)}{kaj(FAST[1], 3.)}
                <g transform={format!("translate({mx:.1} {vag:.1}) scale({pop:.4}) translate({:.1} {:.1})", -mx, -vag)}>{gul}{halvor()}</g></g>
            {buss}
            <g filter="url(#boil-ut)">{bom(lyft)}{Svgr::from(baten.filter(|_| !bak))}</g>
        </svg>)
    }
}
impl Video for Kopenhamn {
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

/// vägen in utifrån: lyktorna och pollaren är fönstrets egna (`ute_saker`); husen, vattnet och den förtöjda båten ligger i landskapet (`stad`). Inga djur, ingen bro och inga färgade hus
const UTE: Lager = Lager { bakgrund: "kopenhamn.jpg",
    saker: &[], tuvor: &[], tuvfarg: ["#9FB58A", "#9FB58A"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.8;
pub struct VagenInKopenhamn(VagenIn);
/// i helbilden utifrån ligger kajkanten högre, så att bussen kör på kajen; den glider ner på plats medan kameran går in mot fönstret (provets klocka)
/// Utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i berlin_vag.rs: samma hus på samma plats före, under och efter glidet (Sanna 28/12: "the bg change suddently")
fn kajen_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let dy = 84. * (1. - mjuk((t - 11.45) / 1.5)); if bx != 0. { return stad(t, bx, dy, 1640., ctx); }
    fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{stad(t, BX_UTE, dy, 1720., ctx)}</g>)
}
const BX_UTE: f64 = BG_FAS + 540.;
/// bussen står på samma plats i landskapet som i fönsterbilden när kameran åkt in: utsidans klocka + 6,6
const UTE_KLOCKA: f64 = 6.6;
/// provets klocka när vägen in slutar och måsens stopp börjar
const KLIPP: f64 = 21.2;
/// fönstrets lyktor och pollare (`vagen(Mas)`), räknade baklänges till den plats de har när glidet genom bussen börjar, som `ute_saker` i berlin_vag.rs
fn ute_saker() -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + UTE_KLOCKA); let x0 = StoppFilm::new(MASEN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vagen(Djur::Mas).iter().map(|&((fil, bh), x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x0 + x)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    Box::leak(v.into_boxed_slice())
}
/// vinden på sakernas klocka: utsidans tid är delens egen, fönstrets är provets
fn vag_sak<'a>(t: f64, b: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { crate::paris::liv_sak(if t < 13. { t + UTE_KLOCKA } else { t } - KLIPP, b, l, ctx) }
impl VagenInKopenhamn {
    pub fn new() -> Self {
        let mut v = VagenIn::new(Lager { saker: ute_saker(), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((kajen_ute, vag_sak)), ..KOPENHAMN }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = StoppFilm::new(MASEN, None).ko_vag(Djur::Mas);   // samma lyktor och pollare före och efter klippet till måsens stopp
        v.vila = VILA;
        VagenInKopenhamn(v)
    }
}
impl Video for VagenInKopenhamn {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
