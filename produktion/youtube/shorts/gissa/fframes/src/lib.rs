//! Gissa teckningen i mixläget (16:9), i fframes. Allt som är sakens eget (strecken, tiderna, ljuden, kantens mått) kommer ur
//! data/<ord>.json, som exportera.mjs läser ur gissa.js. Här ligger bara ritandet: samma papper, vaxfilter, krita, line boil,
//! vita kant och "gunga" som gissa.js. Fler sorters liv: lägg till dem här och i kollen i exportera.mjs.
use fframes::{AudioMap, AudioTimestamp::*, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video};
use serde::Deserialize;
use std::f32::consts::PI;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..");
const PAUS_LYFT: f32 = 50.; // kritans båge mellan två streck

type P = [f32; 2];
fn clamp(x: f32) -> f32 { x.clamp(0., 1.) }
fn lerp(a: f32, b: f32, k: f32) -> f32 { a + (b - a) * k }
fn mellan(a: P, b: P, k: f32) -> P { [lerp(a[0], b[0], k), lerp(a[1], b[1], k)] }
fn del([a, b]: P, t: f32) -> f32 { if b <= a { if t >= a { 1. } else { 0. } } else { clamp((t - a) / (b - a)) } }
fn in_ut(k: f32) -> f32 { if k < 0.5 { 2. * k * k } else { 1. - (-2. * k + 2.).powi(2) / 2. } }
fn pop(tau: f32) -> f32 { if tau <= 0. { 0. } else { 1. - (-7. * tau).exp() * (16. * tau).cos() } }
fn kritfarg(f: &str) -> &str { if f == "#2A2421" { "#3B3431" } else { f } }

#[derive(Deserialize)]
struct Tider { klar: f32, svar: f32, saga: f32, lat: f32, liv: P, ut: P }
#[derive(Deserialize)]
struct Streck { drag: Vec<Vec<P>>, farg: String, bredd: f32, tid: P, klipp: Option<String> }
#[derive(Deserialize)]
struct Bild { fil: String, x: f32, y: f32, skala: f32, vrid: Option<P> }
#[derive(Deserialize)]
struct Gunga { grad: f32, period: f32 }
#[derive(Deserialize)]
struct Vatten { fran: P, till: P, bredd: f32 }
#[derive(Deserialize)]
struct Kant { radie: f32, forskj: f32, vag: f32, fro: f32, korn: f32 }
#[derive(Deserialize)]
struct Ljud { t: f32, fil: String, vol: f32, #[serde(rename = "loop")] slinga: bool, langd: Option<f32>, fade: Option<f32>, ss: f32 }
#[derive(Deserialize)]
struct Data { mitt: P, skala: f32, vanta: P, ut: P, krita_in: f32, slut: f32, t: Tider, streck: Vec<Streck>, bild: Bild, gunga: Gunga, vatten: Option<Vatten>, kant: Kant, ljud: Vec<Ljud> }

impl Streck {
    /// strecket fram till andelen k. Flera drag (M … M …) ritas samtidigt, som streckningen i webbläsaren
    fn fram_till(&self, k: f32) -> String {
        let hela: f32 = self.drag.iter().map(|d| langd(d)).sum();
        self.drag.iter().map(|d| {
            let mut kvar = k * hela;
            let mut s = format!("M{:.1} {:.1}", d[0][0], d[0][1]);
            for w in d.windows(2) {
                let l = avst(w[0], w[1]);
                let q = if l > kvar { mellan(w[0], w[1], kvar / l) } else { w[1] };
                s += &format!("L{:.1} {:.1}", q[0], q[1]);
                if l > kvar { break; }
                kvar -= l;
            }
            s
        }).collect()
    }
    fn spets(&self, k: f32) -> P {
        let mut kvar = clamp(k) * self.drag.iter().map(|d| langd(d)).sum::<f32>();
        for d in &self.drag { for w in d.windows(2) {
            let l = avst(w[0], w[1]);
            if l >= kvar && l > 0. { return mellan(w[0], w[1], kvar / l); }
            kvar -= l;
        } }
        *self.drag.last().unwrap().last().unwrap()
    }
}
fn avst(a: P, b: P) -> f32 { (b[0] - a[0]).hypot(b[1] - a[1]) }
fn langd(d: &[P]) -> f32 { d.windows(2).map(|w| avst(w[0], w[1])).sum() }
fn lank(fil: &str) -> String { fil.replace('/', "_") }
/// ljudfilens längd i s eller antal kanaler (ffprobe; bara i konstruktorn)
fn probe(fil: &str, falt: &str) -> f32 {
    let o = std::process::Command::new("ffprobe").args(["-v", "error", "-show_entries", falt, "-of", "csv=p=0", &format!("{ROT}/{fil}")]).output().expect("ffprobe");
    String::from_utf8_lossy(&o.stdout).trim().parse().expect("ffprobe-värdet")
}

/// lankar: ljudens namn i mediamappen, i samma ordning som d.ljud
pub struct Gissa { ord: String, d: Data, lankar: Vec<String> }
impl std::fmt::Debug for Gissa { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Gissa") } }

impl Gissa {
    pub fn new(ord: &str) -> Self {
        let json = std::fs::read_to_string(format!("{}/data/{ord}.json", env!("CARGO_MANIFEST_DIR"))).expect("data/<ord>.json: kör exportera.mjs");
        let mut d: Data = serde_json::from_str(&json).expect("data/<ord>.json");
        // slingor (kritljudet, musiken): filen om och om igen, en bit i taget; bara den sista biten tonas ut
        d.ljud = d.ljud.into_iter().flat_map(|l| {
            let (Some(tot), true) = (l.langd, l.slinga) else { return vec![l] };
            let fil = (probe(&l.fil, "format=duration") - l.ss).max(0.2);
            (0..(tot / fil).ceil() as usize).map(|i| {
                let a = i as f32 * fil; let e = (a + fil).min(tot);
                Ljud { t: l.t + a, fil: l.fil.clone(), langd: Some(e - a), fade: if e >= tot { l.fade } else { None }, ..l }
            }).collect()
        }).collect();
        // render.mjs (ffmpeg) sänker en monofil 3 dB när den läggs i stereo, det gör inte fframes: samma balans mot musiken här
        for l in &mut d.ljud { if probe(&l.fil, "stream=channels") == 1. { l.vol *= std::f32::consts::FRAC_1_SQRT_2; } }
        let lankar = d.ljud.iter().map(|l| lank(&l.fil)).collect();
        Self { ord: ord.into(), d, lankar }
    }

    /// mappen med länkar till bilden och ljuden (MediaDirectory läser en platt mapp)
    pub fn mediamapp(&self) -> std::path::PathBuf {
        let mapp = std::env::temp_dir().join(format!("gissarita-{}", self.ord));
        let _ = std::fs::remove_dir_all(&mapp);
        std::fs::create_dir_all(&mapp).expect("mediamappen");
        for f in self.d.ljud.iter().map(|l| &l.fil).chain([&self.d.bild.fil]) { let _ = std::os::unix::fs::symlink(format!("{ROT}/{f}"), mapp.join(lank(f))); }
        mapp
    }

    /// kritan: spetsen, syns, poppens skala, färgen (gissa.js kritan)
    fn kritan(&self, t: f32) -> (P, bool, f32, &str) {
        let (d, s) = (&self.d, &self.d.streck);
        if t < s[0].tid[0] {
            let [x, y] = s[0].spets(0.);
            return ([x, y - 10. * (t * 4.).sin()], t > d.krita_in + 0.05, pop((t - d.krita_in) / 0.5), &s[0].farg);
        }
        if let Some(i) = s.iter().position(|x| t < x.tid[1]) {
            let st = &s[i];
            if t >= st.tid[0] { let [x, y] = st.spets(in_ut(del(st.tid, t))); return ([x, y + (t * 107.).sin() * 1.2], true, 1., &st.farg); }
            let k = in_ut(del([s[i - 1].tid[1], st.tid[0]], t));
            let [x, y] = mellan(s[i - 1].spets(1.), st.spets(0.), k);
            return ([x, y - PAUS_LYFT * (PI * k).sin()], true, 1., &st.farg);
        }
        let sist = s.last().unwrap();
        let k = in_ut(del([d.t.klar, d.t.klar + 0.8], t));
        let u = in_ut(del([d.t.saga + 0.3, d.t.lat], t)).powf(1.6);
        let [x, y] = mellan(sist.spets(1.), d.vanta, k);
        (mellan([x, y + (t * 3.7).sin() * 7. * k], d.ut, u), u < 1., 1., &sist.farg)
    }
}

impl Video for Gissa {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;

    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.d.slut) }

    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from(self.d.ljud.iter().zip(&self.lankar).map(|(l, namn)| {
            let r = match l.langd { Some(s) => Second(l.t)..Second(l.t + s), None => Second(l.t)..Eof };
            let mut a = AudioTrack::new(namn, r).volume(l.vol * 0.4); // × 0,4 som render.mjs
            if l.ss > 0. { a = a.offset(l.ss); }
            if let Some(f) = l.fade { a = a.fade_out(f); }
            a
        }).collect::<Vec<_>>())
    }

    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds();
        let (d, tt) = (&self.d, &self.d.t);

        // strecken; fyllningar som klipps ligger först, konturerna överst
        let drag = |(i, st): (usize, &Streck)| -> Svgr<'a> {
            let k = in_ut(del(st.tid, t));
            if k <= 0. { return Svgr::empty(); }
            let p = fframes::svgr!(<path d={st.fram_till(k)} fill="none" stroke={st.farg.clone()} stroke-width={st.bredd} stroke-linecap="round" stroke-linejoin="round" />);
            if st.klipp.is_some() { fframes::svgr!(<g clip-path={format!("url(#k{i})")}>{p}</g>) } else { p }
        };
        let fyll: Vec<Svgr<'a>> = d.streck.iter().enumerate().filter(|(_, s)| s.klipp.is_some()).map(drag).collect();
        let linjer: Vec<Svgr<'a>> = d.streck.iter().enumerate().filter(|(_, s)| s.klipp.is_none()).map(drag).collect();
        let klipp: Vec<Svgr<'a>> = d.streck.iter().enumerate().filter_map(|(i, s)| s.klipp.as_ref().map(|k| fframes::svgr!(<clipPath id={format!("k{i}")}><path d={k.as_str()} /></clipPath>))).collect();

        // svaret: poppar, tonar över i bilden och får den vita kanten; på lätet ett litet hopp; sedan gungar den och tonar bort
        let b = del([tt.svar, tt.svar + 0.35], t);
        let p = if t > tt.svar { 1. + 0.08 * (PI * clamp((t - tt.svar) / 0.5)).sin() } else { 1. };
        let hopp = -28. * (PI * del([tt.lat, tt.lat + 0.45], t)).sin();
        let [mx, my] = [d.mitt[0], d.mitt[1] + 290.];
        let ritning = format!("translate({mx:.2} {:.2}) scale({p:.4}) translate({:.2} {:.2})", my + hopp, -mx, -my);
        let u = t - tt.liv[0];
        let vinkel = if u > 0. { d.gunga.grad * (u * 2. * PI / d.gunga.period).sin() * (1. - del(tt.liv, t)) * clamp(u / 0.5) } else { 0. };
        let bild = if b > 0. { ctx.get_image(&lank(&d.bild.fil)).map(|im| {
            let [vx, vy] = d.bild.vrid.unwrap_or([0., 0.]);
            let tr = format!("translate({:.3} {:.3}) scale({:.5}) rotate({:.3} {vx} {vy})", d.bild.x, d.bild.y, d.bild.skala, if d.bild.vrid.is_some() { vinkel } else { 0. });
            fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={tr} opacity={b} />)
        }).unwrap_or(Svgr::empty()) } else { Svgr::empty() };
        let vatten = d.vatten.as_ref().map_or(Svgr::empty(), |v| {
            let a = clamp(u / 0.45) * clamp((tt.liv[1] - t) / 0.55);
            if a <= 0. { return Svgr::empty(); }
            let ([x0, y0], [x1, y1]) = (v.fran, v.till);
            let bana = format!("M{x0} {y0} Q{:.2} {} {x1} {y1}", (x0 + x1) / 2. + (u * 11.).sin() * 2., (y0 + y1) / 2.);
            fframes::svgr!(<g opacity={a} fill="none" stroke-linecap="round">
                <path d={bana.clone()} stroke="#77BFDF" stroke-width={v.bredd} />
                <path d={bana} stroke="#E3F4FB" stroke-width={v.bredd * 0.4} stroke-dasharray="14 22" stroke-dashoffset={-(u * 110.) % 36.} />
            </g>)
        });
        let teckning = fframes::svgr!(<g>{if b < 1. { fframes::svgr!(<g filter="url(#vax)" opacity={1. - b}>{fyll}{linjer}</g>) } else { Svgr::empty() }}{bild}{vatten}</g>);
        let teckning = if t >= tt.svar { fframes::svgr!(<g filter="url(#kant)">{teckning}</g>) } else { teckning };

        let ([kx, ky], syns, sk, farg) = self.kritan(t);
        let krita = if syns && sk > 0. { fframes::svgr!(
            <g transform={format!("translate({kx:.1} {ky:.1}) rotate(38) scale({:.4})", 0.8 * sk)}>
                <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" />
                <g filter="url(#vax)">
                    <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill={kritfarg(farg).to_string()} />
                    <path d="M-19 -78 Q0 -84 19 -78 L19 -232 Q0 -238 -19 -232 Z" fill="#fff" opacity="0.35" />
                </g>
            </g>
        ) } else { Svgr::empty() };

        // line boil: 2,5 px i teckningens ruta som gissa.js, ny brusbild 6 gånger/s
        let seed = (1 + (t * 6.) as i32 % 4).to_string();
        let k = &d.kant;
        fframes::svgr!(
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width={WIDTH} height={HEIGHT}>
                <defs>
                    <filter id="vax" x="-15%" y="-15%" width="130%" height="130%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="3" result="korn" />
                        <feTurbulence type="fractalNoise" baseFrequency="0.035 0.55" numOctaves="2" seed="8" result="strak" />
                        <feComposite in="korn" in2="strak" operator="arithmetic" k2="0.55" k3="0.45" result="mix" />
                        <feColorMatrix in="mix" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -7 0 0 0 4.5" result="tand" />
                        <feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll" />
                        <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="5" result="kant" />
                        <feDisplacementMap in="fyll" in2="kant" scale="5" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <filter id="korn" x="0" y="0" width="1" height="1">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  1.1 0 0 0 -0.47" />
                    </filter>
                    <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={seed} />
                        <feDisplacementMap in="SourceGraphic" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <filter id="kant" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
                        <feMorphology in="SourceAlpha" operator="dilate" radius={k.radie} result="d" />
                        <feTurbulence type="fractalNoise" baseFrequency={k.vag} numOctaves="2" seed={k.fro} result="b" />
                        <feDisplacementMap in="d" in2="b" scale={k.forskj} xChannelSelector="R" yChannelSelector="G" result="dd" />
                        <feTurbulence type="fractalNoise" baseFrequency={k.korn} numOctaves="1" seed="2" result="k" />
                        <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                        <feComposite in="kk" in2="dd" operator="in" result="vit" />
                        <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    {klipp}
                </defs>
                <rect width="1920" height="1080" fill="#FBF7EE" />
                <rect width="1920" height="1080" filter="url(#korn)" />
                <g transform={format!("translate(960 560) scale({}) translate({} {})", d.skala, -d.mitt[0], -d.mitt[1])}>
                    <g filter="url(#boil)"><g transform={ritning} opacity={1. - del(tt.ut, t)}>{teckning}</g></g>
                    <g filter="url(#boil)">{krita}</g>
                </g>
            </svg>
        )
    }
}
