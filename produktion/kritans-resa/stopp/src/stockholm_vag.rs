//! 127 Bussen till Stockholm, skarvarna (som paris_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan bävern och färjan ligger fikapausen
//! (../../nalle-flow/fika, PLATS=stockholm). Vägen in: STOPP=vagen-in-stockholm, GLID=1. Färjans två klipp utifrån ritas här, med bussen ur vägen in.
use crate::{bump, gulkrita, mjuk, paris::{defs, skugga}, stockholm::*, stockholm_matt::*, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use crate::paris_vag::{ute_saker, ute_tid};
use kresa_utsidan::{Lage as Bussen, Lager, VagenIn, SAVANNEN};
use std::f64::consts::TAU;

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [85.16666666666667, 799.5000074074028];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(KOLTRASTEN, None);
    let b = StoppFilm::new(GLOBENS, Some(&a));
    let c = StoppFilm::new(BAVERN, Some(&b));
    let d = StoppFilm::efter(FARJAN, Some(&c), FIKA);
    [a, b, c, d]
}

// ---- färjan utifrån (m): kajens yta är y 0, kajkanten strax till vänster om färjans vänstra ände i x 0. Bussen är 0,38 lång och står i z 0 ----
/// färjans längd, däcket över kajen, och rampen: gångjärnet i färjans ände, längden
pub const FARJA_B: f64 = 2.1;
pub const DACK: f64 = 0.03;
const GANGJARN: f64 = 0.03;
const RAMP_L: f64 = 0.30;
const RAMP_T: f64 = 0.018;
const KAJKANT: f64 = -0.035;
/// bussen väntar på kajen, och står sedan mitt på däcket
const BUSS_X: [f64; 2] = [-0.56, 1.02];
const AXEL: f64 = 0.092;
/// kameran: ombordkörningen och bilden mellan öarna
const KAM: [[f32; 3]; 2] = [[0.50, 0.40, 3.2], [1.0, 0.62, 7.4]];
/// horisonten i de två bilderna (px)
const HOR: [f64; 2] = [505., 452.];

/// rampens ände på kajen när den är nere
fn ramp_ned() -> f64 { GANGJARN - (RAMP_L * RAMP_L - DACK * DACK).sqrt() }
/// marken under hjulen: kajen, rampen, däcket. En mjuk övergång på 2 cm, så att hjulen rullar över kanterna
fn mark(x: f64) -> f64 { let a = ramp_ned(); if x < a { 0. } else if x < GANGJARN { DACK * (x - a) / (GANGJARN - a) } else { DACK } }
/// bussens mitt, höjd och lutning (rad): båda axlarna står på marken
fn ombord(t: f64, r: &Resa) -> (f64, f64, f64) {
    let u = ((t - r.ombord[0]) / (r.ombord[1] - r.ombord[0])).clamp(0., 1.); let e = if u < 0.2 { u * u / 0.32 } else if u > 0.75 { 1. - (1. - u) * (1. - u) * 2.1053 } else { 0.125 + (u - 0.2) * 1.3476 };
    let x = BUSS_X[0] + (BUSS_X[1] - BUSS_X[0]) * e.clamp(0., 1.); let (b, f) = (mark(x - AXEL), mark(x + AXEL)); (x, (b + f) / 2., ((f - b) / (2. * AXEL)).atan())
}
/// när hjulen når rampen och däcket: dunken till ljudet (framhjulen på rampen, bakhjulen över gångjärnet)
fn dunkar(r: &Resa) -> [f64; 2] { let nar = |m: f64, d: f64| (0..400).map(|i| r.ombord[0] + i as f64 * 0.01).find(|&t| ombord(t, r).0 + d >= m).unwrap_or(r.ombord[0]); [nar(ramp_ned(), AXEL), nar(GANGJARN, -AXEL)] }
/// färjans gungning mellan öarna: (px upp och ner, grader) och x (m) i bild
fn segling(t: f64, r: &Resa) -> (f64, f64, f64) { let u = t - r.u3; (3.2 * (TAU * u / 4.).sin(), 0.55 * (TAU * u / 4. + 0.8).sin(), -0.42 + 0.125 * u) }

/// ett av stoppen med sina grannar
pub struct Stockholm { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Stockholm {
    pub fn new(i: usize) -> Self {
        let p = Stockholm { f: stoppen(), i, ute: (i == 3).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    /// nallens läge i bussfönstret i klippen utifrån (nalle-flow/lagg-pa-stockholm.py), gungningen inne på färjan i kamerafilen, och tiderna till ljudet
    fn skriv(&self, fil: &str) {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let f = u.f as f64; let r = resa(tt);
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; let Some(n) = utifran(tt, t) else { return format!("{t:.4} -9000 -9000 10 0") };
            let k0 = Vec3::from_array(KAM[n]); let d = k0.z as f64 - 0.02;
            let (x, h, nos) = if n == 0 { ombord(t, &r) } else { (BUSS_X[1], DACK, 0.) }; let k = k0 - vec3(0., h as f32, 0.); let q = u.nalle_px(k, x as f32); let m = f / d;
            let (lx, ly) = ((q[0] - 960.) / m + k.x as f64 - x, (540. - q[1]) / m + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (mut px, mut py) = (960. + m * (x + lx * nos.cos() - ly * nos.sin() - k.x as f64), 540. - m * (lx * nos.sin() + ly * nos.cos() - k.y as f64)); let mut v = -nos.to_degrees();
            if n == 1 { let [ax, ay, w, dx, dy] = self.seglar(t); let (s, c) = w.to_radians().sin_cos(); let (a, b) = (px - ax, py - ay); (px, py) = (ax + a * c - b * s + dx, ay + a * s + b * c + dy); v += w; }
            format!("{t:.4} {px:.2} {py:.2} {:.3} {v:.3}", m * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-farja-lage.txt"), rader.join("\n") + "\n").expect("färjans läge");
        let d = dunkar(&r); let tid = [("u1", r.u1), ("ramp0", r.ramp[0]), ("ramp1", r.ramp[1]), ("ombord0", r.ombord[0]), ("ombord1", r.ombord[1]), ("dunk0", d[0]), ("dunk1", d[1]), ("u2", r.u2), ("m43", r.m43), ("u3", r.u3), ("m44", r.m44), ("m45", r.m45), ("u4", r.u4), ("framme", r.framme), ("av0", r.av[0]), ("av1", r.av[1])];
        std::fs::write(format!("{fil}-farja-ute.txt"), tid.map(|(a, b)| format!("{a} {b:.3}\n")).concat()).expect("färjans tider");
        let kam = format!("{fil}-farja.txt"); let ny: Vec<String> = std::fs::read_to_string(&kam).expect("kamerafilen").lines().map(|l| { let v: Vec<f64> = l.split(' ').map(|x| x.parse().unwrap()).collect(); let (g, z) = inne(tt, v[0]); format!("{:.4} {:.2} {:.2} {:.4} {:.3}", v[0], v[1], v[2], v[3] * z, v[4] + g / (v[3] * z)) }).collect();
        std::fs::write(&kam, ny.join("\n")).expect("kamerafilen");
    }
    /// vridpunkten (px) och gungningen (grader, px) för hela färjan i bilden mellan öarna
    fn seglar(&self, t: f64) -> [f64; 5] { let r = resa(&self.f[3].t); let (dy, v, x) = segling(t, &r); let k = KAM[1]; let m = self.ute.as_ref().unwrap().f as f64 / k[2] as f64; [960. + (FARJA_B / 2. - k[0] as f64) * m, 540. + k[1] as f64 * m, v, x * m, dy] }
    fn utsidan<'a>(&'a self, n: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[3].t); let r = resa(tt); let k = Vec3::from_array(KAM[n]); let m = u.f as f64 / k.z as f64;
        let px = |x: f64, y: f64| [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m];
        // färjan: däcket i bilden (FARJA_DACK räknat från bildens underkant) hamnar på däckets höjd
        let farja = |liten: bool| -> Svgr<'a> { let b = if liten { FARJA_LITEN } else { FARJA }; let (w, h) = (FARJA_B * m, FARJA_B * m / b.1); let q = px(0., DACK); ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={q[0]} y={q[1] - (1. - FARJA_DACK) * h} width={w} height={h} preserveAspectRatio="none" />)).into() };
        let (fw, fh) = (FARJA_B * m, FARJA_B * m / FARJA.1); let q0 = px(0., DACK); let vl = q0[1] + (FARJA_DACK - FARJA_VATTEN) * fh;   // vattenlinjen på skrovet
        let mitt = q0[0] + fw / 2.; let fro = (t * 6.).floor() as i64 % 97 + 1;
        let vatten = |x: f64, w: f64, y: f64| fframes::svgr!(<g><ellipse cx={x} cy={y + 5.} rx={0.52 * w} ry={0.018 * w + 5.} fill="#2F6E8C" opacity="0.3" /></g>);
        let krus = |x: f64, w: f64, y: f64| { let d = 0.012 * w * (TAU * t / 3.).sin(); let v: Vec<Svgr<'a>> = [(-0.36, 0.2), (-0.06, 0.26), (0.27, 0.22)].iter().map(|&(a, b)| fframes::svgr!(<path d={format!("M{:.1} {y:.1} q{:.1} {:.1} {:.1} 0 q{:.1} {:.1} {:.1} 0", x + a * w + d, 0.25 * b * w, -0.008 * w - 2., 0.5 * b * w, 0.25 * b * w, 0.008 * w + 2., 0.5 * b * w)} stroke="#E8F7FB" stroke-width={2.5 + 0.004 * w} stroke-linecap="round" fill="none" opacity="0.7" />)).collect(); fframes::svgr!(<g>{v}</g>) };
        let o = |b: crate::paris_matt::Bild, x: f64, y: f64, h: f64, dis: bool| -> Svgr<'a> { let w = h * b.1; ctx.get_image(b.0).map(|im| fframes::svgr!(<g>{vatten(x, w, y - 3.)}<image href={im.href()} x={x - w / 2.} y={y - h} width={w} height={h} preserveAspectRatio="none" filter={if dis { "url(#pdis)" } else { "none" }} /></g>)).into() };
        let (buss, varlden) = if n == 0 {
            let (x, h, nos) = ombord(t, &r); let pop = 1. + 0.025 * bump(t, tt.pop, 0.45);
            let g = t - tt.pop; let gul = if (0. ..2.7).contains(&g) { fframes::svgr!(<g filter="url(#farjekontur)">{gulkrita::kontur("farja-ut", vec![farja(false)], g, 13., [mitt, q0[1] - 0.2 * fh], [q0[0] - 60., q0[1] - fh, fw + 120., 1.6 * fh])}</g>) } else { Svgr::empty() };
            // rampen: gångjärnet i däckets höjd, från nästan rakt upp till kajen
            let ned = 180. - (DACK / RAMP_L).asin().to_degrees(); let v = 96. + (ned - 96.) * landar((t - r.ramp[0]) / (r.ramp[1] - r.ramp[0])); let gj = px(GANGJARN, DACK);
            let ramp = ctx.get_image(RAMP.0).map(|im| fframes::svgr!(<image transform={format!("translate({:.1} {:.1}) rotate({:.2})", gj[0], gj[1], 180. - v)} href={im.href()} x={-RAMP_L * m} y="0" width={RAMP_L * m + 6.} height={RAMP_T * m} preserveAspectRatio="none" />));
            let ky = px(0., 0.)[1]; let kx = px(KAJKANT, 0.)[0];
            let kaj = fframes::svgr!(<g><rect x="-60" y={ky + 26.} width={kx + 60.} height="400" rx="6" fill="#BDB6A8" /><rect x="-60" y={ky + 26.} width={kx + 60.} height="26" fill="url(#pner)" opacity="0.7" />{[(-20., 74., 250.), (270., 80., 190.), (90., 122., 260.), (-60., 168., 210.), (300., 166., 170.)].into_iter().map(|(x, y, w)| fframes::svgr!(<rect x={x} y={ky + y} width={w} height="26" rx="8" fill="#CBC5B8" opacity="0.7" />)).collect::<Vec<_>>()}{kaj_bit(-400., kx, ky - 24., 56., 300., ctx)}</g>);
            let lykta = px(-0.86, 0.)[0];
            (u.rita_buss(k - vec3(0., h as f32, 0.), t, Bussen { x: x as f32, hopp: 0., nos: nos as f32, rull: (x - BUSS_X[0]) as f32 }, Ute::default(), ctx),
             fframes::svgr!(<g>{stadsraden(HOR[0] + 40., 0.8, ctx)}{vatten(mitt, fw, vl)}<g transform={format!("translate({mitt:.1} {vl:.1}) scale({pop:.4}) translate({:.1} {:.1})", -mitt, -vl)}>{gul}{farja(false)}</g>{Svgr::from(ramp)}{krus(mitt, fw, vl + 8.)}{stall(t, LYKTA, lykta, ky - 6., 0.52 * m, false, ctx)}{kaj}{skugga(-900., 0., 1., 0.)}</g>))
        } else {
            let [ax, ay, w, dx, dy] = self.seglar(t); let gung = format!("translate({dx:.2} {dy:.2}) rotate({w:.3} {ax:.1} {ay:.1})");
            let b = u.rita_buss(k - vec3(0., DACK as f32, 0.), t, Bussen { x: BUSS_X[1] as f32, hopp: 0., nos: 0., rull: (BUSS_X[1] - BUSS_X[0]) as f32 }, Ute::default(), ctx);
            (Svgr::empty(), fframes::svgr!(<g>{o(O_STOR, 430., HOR[1] + 62., 215., true)}{o(O_LITEN, 1010., HOR[1] + 34., 74., true)}{o(TALLO, 1520., HOR[1] + 74., 250., false)}<g transform={format!("translate({dx:.2} 0)")}>{vatten(mitt, fw, vl)}</g><g transform={gung}>{farja(true)}{b}</g><g transform={format!("translate({dx:.2} 0)")}>{krus(mitt, fw, vl + 5.)}{(0..3).map(|i| { let f = i as f64; let v = (t / 2.4 + f / 3.).fract(); fframes::svgr!(<path d={format!("M{:.1} {:.1} q-40 -9 -84 0", mitt - 0.5 * fw - 90. * v, vl + 4. + 10. * v)} stroke="#E8F7FB" stroke-width="5" stroke-linecap="round" fill="none" opacity={0.7 * (1. - v) * mjuk(v / 0.2)} />) }).collect::<Vec<_>>()}</g>{o(O_LITEN, 240., 1010., 230., false)}{o(HALLEN2, 1700., 1046., 170., false)}</g>))
        };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                {farjekontur()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {himmel_vatten(HOR[n], 700. + if n == 1 { 14. * (t - r.u3) } else { 0. }, t, ctx)}
            <g filter="url(#boil-ut)">{varlden}</g>
            {buss}
        </svg>)
    }
}
/// staden på andra sidan vattnet bakom färjan vid kajen (Sanna 28/12: en riktig stad, inte öar): kajen, husen på två djup. y: husens fot
fn stadsraden<'a>(y: f64, q: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { fframes::svgr!(<g>{remsa(STADSGRONT_LITEN, -1..4, -200., y + (4. - 820. / STADSGRONT_LITEN.1) * q, q, ctx)}{husen(-330., 2230., y, q, true, ctx)}<rect x="-60" y={y + 32. * q} width="2040" height={18. * q} fill="#2F6E8C" opacity="0.26" />{remsa(STADSKAJ_LITEN, -1..4, -200., y - 8. * q, q, ctx)}</g>) }
/// färjan är gul, så hennes kritkontur är vit (den gula syns inte mot gult)
pub fn farjekontur<'a>() -> Svgr<'a> { fframes::svgr!(<filter id="farjekontur" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.96  0 0 0 1 0" /></filter>) }
/// rampen faller lugnt och studsar pyttelite när den når kajen
fn landar(u: f64) -> f64 { let u = u.clamp(0., 1.); if u < 0.8 { let v = u / 0.8; v * v * (1.6 - 0.6 * v) } else { 1. - 0.03 * ((u - 0.8) / 0.2 * std::f64::consts::PI).sin() } }
/// bilden inne i bussen på färjan: (gungningen i px, zoomen som gör att kanten aldrig syns)
pub(crate) fn inne(tt: &crate::Tider, t: f64) -> (f64, f64) { let r = resa(tt); if t < r.u2 - 1e-3 { return (0., 1.); } (gungning(tt, t), 1. + 0.013 * (1. - mjuk((t - r.framme) / 1.2))) }
/// himlen och vattnet ur bakgrunden, med horisonten på y (bildens px), och några lugna kritstreck på vattnet
pub fn himmel_vatten<'a>(y: f64, dx: f64, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let andel = HORISONT / 923.; let h = (y / andel).max((1086. - y) / (1. - andel)); let b = h * 2052. / 1154.; let y0 = y - h * andel; let bx = dx.rem_euclid(2. * b);
    let plattor: Vec<Svgr<'a>> = ctx.get_image("stockholm.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} {:.1}) scale({sx} 1)", y0)} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
    let v: Vec<Svgr<'a>> = (0..24).map(|i| { let f = i as f64; let u = (f * 0.618).fract(); let yy = y + 34. + (1060. - y) * u * u; let k = 0.4 + 1.1 * u; let x = (f * 733. - dx * (0.4 + u) + 12. * (TAU * t / 5. + f).sin()).rem_euclid(2300.) - 200.; let w = 80. * k;
        fframes::svgr!(<path d={format!("M{x:.1} {yy:.1} q{:.1} {:.1} {:.1} 0 q{:.1} {:.1} {:.1} 0", 0.25 * w, -7. * k, 0.5 * w, 0.25 * w, 6. * k, 0.5 * w)} stroke="#E8F7FB" stroke-width={5. * k} stroke-linecap="round" fill="none" opacity={(0.26 + 0.2 * (TAU * t / 3.6 + 1.7 * f).sin()).max(0.05)} />) }).collect();
    fframes::svgr!(<g>{plattor}{v}</g>)
}
impl Video for Stockholm {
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
        let bild = self.f[i].rita(t, &fore, &efter, ctx); if i < 3 { return bild; }
        let (g, z) = inne(&self.f[3].t, t); if z == 1. { return bild; }
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><g transform={format!("translate(960 {:.3}) scale({z:.5}) translate(-960 -540)", 540. + g)}>{bild}</g></svg>)
    }
}

/// vägen in utifrån: lyktorna och björken är fönstrets egna (`ute_saker` i paris_vag.rs); vattnet, öarna och husen ligger redan i landskapet (`staden`). Inga djur, ingen färja och inget Stadshus
const UTE: Lager = Lager { bakgrund: "stockholm.jpg",
    saker: &[], tuvor: &[], tuvfarg: ["#9FB58A", "#9FB58A"] };
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.5;
pub struct VagenInStockholm(VagenIn);
/// i helbilden utifrån ligger kajen högre, så att bussen kör på den; den glider ner på plats medan kameran går in mot fönstret (provets klocka)
/// Utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet (3600 px × 0,15): husen ritas därför på samma ställe som inifrån, annars hoppar de när kameran går in (Sanna 27/12)
const BX_UTE: f64 = BG_FAS + 540.;
fn staden_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let ner = -128. * (1. - mjuk((t - 11.45) / 1.5)); if bx != 0. { return stad(t, bx, ner, ctx); }
    fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{stad(t, BX_UTE, ner, ctx)}</g>)
}
fn vag_sak<'a>(t: f64, b: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { liv_sak(ute_tid(t), b, l, ctx) }
impl VagenInStockholm {
    pub fn new() -> Self {
        let vag = StoppFilm::new(KOLTRASTEN, None).sth_vag(Djur::Koltrast); let mut v = VagenIn::new(Lager { saker: ute_saker(&vag), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((staden_ute, vag_sak)), ..STOCKHOLM }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vag;   // samma lyktor och träd före och efter klippet till koltrastens stopp
        v.vila = VILA;
        VagenInStockholm(v)
    }
}
impl Video for VagenInStockholm {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}

#[cfg(test)]
mod tests {
    use super::*;
    /// bussens axlar står på kajen, rampen eller däcket i varje bildruta, och bussen rör sig inte förrän rampen är nere
    #[test]
    fn hjulen_pa_marken() {
        let f = StoppFilm::new(FARJAN, None); let r = resa(&f.t); assert!(ombord(r.ramp[1], &r).0 == BUSS_X[0] && ombord(r.u2, &r).0 == BUSS_X[1]);
        for i in 0..200 { let t = r.ombord[0] + i as f64 * 0.02; let (x, h, nos) = ombord(t, &r); for a in [-AXEL, AXEL] { let y = h + a * nos.tan(); assert!((y - mark(x + a)).abs() < 1e-3, "{t} {y}"); } }
    }
}
