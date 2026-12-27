//! Formleken (format/kritans-resa.md): en paus från fönstret. Ren färg, kritan ritar tre saker från platsen, barnet gissar, bilden fylls i
//! och Malin säger en enkel sak om den. Raka klipp mellan sakerna; kritövergångarna in och ut läggs på när filmerna fogas (skarv.sh).
//! Kritan, linjen, fyllningen och gnistorna är de delade (kritan::kritan_ritar, samma tal som verktyg/kritan-ritar.js).
//! Tiderna räknas ur replikernas längd, så ett nytt land byter bara `SAKER`.
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Duration, FFramesContext, Frame, Svgr, Video};
use kritan::kritan_ritar::{self as kr, Kritan, Ruta, Tider};
use std::f64::consts::{PI, TAU};
use crate::{bump, fonster, mjuk, HEIGHT, WIDTH};

/// vad som händer när Malin säger sitt om saken
#[derive(Clone, Copy, PartialEq)]
enum Liv { Varm, Gungar, Dricker }
struct Sak {
    bild: &'static str, kontur: &'static str,
    /// bildens mått i px, skalan i bild och mitten i bild
    wh: [f64; 2], s: f64, mitt: [f64; 2],
    botten: &'static str, platta: &'static str, linje: &'static str,
    /// hur länge kritan ritar, och väntplatsen från bildens mitt
    rit: f64, vanta: [f64; 2],
    liv: Liv,
    /// Malin: medan kritan ritar (bara första), frågan, namnet, en enkel sak
    forst: Option<(&'static str, f64)>, fraga: (&'static str, f64), namn: (&'static str, f64), fakta: (&'static str, f64),
    ljud: (&'static str, f64),
}
/// 104 Bussen till savannen: hur det känns, vad som växer, var djuren är
const SAKER: [Sak; 3] = [
    Sak { bild: "form-sol.png", kontur: include_str!("../../../../assets/rekvisita/sol-gul/cut/sol-gul-kontur.json"), wh: [866., 869.], s: 0.94, mitt: [960., 540.],
        botten: "#F28D3C", platta: "#F7A654", linje: "hsl(24 85% 27%)", rit: 4.0, vanta: [560., -60.], liv: Liv::Varm,
        forst: Some(("malin-17.m4a", 1.6)), fraga: ("malin-18.m4a", 1.5), namn: ("malin-19.m4a", 0.99), fakta: ("malin-20.m4a", 2.26), ljud: ("glimt-1.m4a", 0.45) },
    Sak { bild: "form-trad.png", kontur: include_str!("../data/form-trad-kontur.json"), wh: [1844., 1396.], s: 0.64, mitt: [960., 560.],
        botten: "#BFE07E", platta: "#D3EC9E", linje: "hsl(95 50% 20%)", rit: 4.0, vanta: [470., 170.], liv: Liv::Gungar,
        forst: None, fraga: ("malin-21.m4a", 1.02), namn: ("malin-22.m4a", 1.0), fakta: ("malin-23.m4a", 1.9), ljud: ("prassel-lov-1.m4a", 0.4) },
    Sak { bild: "form-vatten.png", kontur: include_str!("../../../../assets/rekvisita/vattenhal/cut/vattenhal-kontur.json"), wh: [1771., 921.], s: 0.66, mitt: [930., 570.],
        botten: "#6CB8EE", platta: "#8CCBF5", linje: "hsl(205 75% 24%)", rit: 4.0, vanta: [640., -250.], liv: Liv::Dricker,
        forst: None, fraga: ("malin-24.m4a", 1.27), namn: ("malin-25.m4a", 0.96), fakta: ("malin-26.m4a", 1.56), ljud: ("blubb-1.m4a", 0.8) },
];
const AKER: (&str, f64) = ("malin-27.m4a", 1.0);
/// kritövergången in öppnar bilden på 1,2 s, och den ut täcker de sista 0,9 s
const IN: f64 = 1.2;
const UT: f64 = 0.9;

struct Tid { t0: f64, inn: f64, rit: [f64; 2], fraga: f64, fyll: [f64; 2], pop: f64, namn: f64, liv: f64, fakta: f64, slut: f64 }

pub struct Formlek { tid: Vec<Tid>, kritan: Kritan<'static>, aker: f64, slut: f64 }

impl Formlek {
    pub fn new() -> Self {
        let (mut t0, mut tid, mut kritan) = (0., vec![], Kritan::new());
        for (i, k) in SAKER.iter().enumerate() {
            let inn = t0 + if i == 0 { IN + 0.05 } else { 0.15 };
            let rit = [inn + 0.5, inn + 0.5 + k.rit];
            let fraga = rit[1] + 0.4;
            let f0 = fraga + k.fraga.1 + 3.0;          // gisspausen 3 s
            let fyll = [f0, f0 + 0.8];
            let pop = fyll[1] + 0.4;                   // står still 0,4 s
            let namn = pop + 0.25;
            let liv = namn + k.namn.1 + 0.3;           // rörelsen först, Malin efter
            let fakta = liv + if k.liv == Liv::Dricker { 2.3 } else { 0.6 };
            let slut = fakta + k.fakta.1 + 0.9;
            let (s, [w, h], m) = (k.s, k.wh, k.mitt);
            let a = [s, 0., 0., s, m[0] - s * w / 2., m[1] - s * h / 2.];
            kritan.teckning(&format!("form{i}"), k.bild, &kr::kontur(k.kontur), Ruta { ox: 0., oy: 0., w, h, W: w, H: h }, move |_| a,
                Tider { inn: [inn, inn + 0.4], rit, vanta: [rit[1] + 0.1, rit[1] + 0.9], ut: [f0, f0 + 0.8] }, fyll, k.vanta, k.linje);
            tid.push(Tid { t0, inn, rit, fraga, fyll, pop, namn, liv, fakta, slut });
            t0 = slut;
        }
        let aker = tid[2].slut - 0.2;
        Formlek { tid, kritan, aker, slut: aker + AKER.1 + 0.25 + UT }
    }

    /// saken när den är ifylld: poppar, andas lite, och rör sig när Malin berättar om den
    fn sak<'a>(&self, i: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (k, d) = (&SAKER[i], &self.tid[i]);
        if t < d.fyll[1] { return Svgr::empty(); }
        let u = t - d.liv;
        let pa = mjuk(u / 0.5);
        let mut s = k.s * (1. + 0.07 * bump(t, d.pop, 0.45));
        let mut skev = 0.;
        match k.liv {
            Liv::Varm => s *= 1. + 0.035 * pa * (0.5 - 0.5 * (TAU * u / 1.5).cos()),   // solen strålar: växer lugnt
            Liv::Gungar => skev = 1.6 * pa * (TAU * u / 2.2).sin(),                    // kronan gungar, stammen står still
            Liv::Dricker => {}
        }
        let (w, h, m) = (k.wh[0], k.wh[1], k.mitt);
        let fot = if k.liv == Liv::Gungar { 0.955 * h } else { h / 2. };
        let tr = format!("translate({:.1} {:.1}) skewX({:.3}) scale({s:.4}) translate({} {})", m[0], m[1] + k.s * (fot - h / 2.), skev, -w / 2., -fot);
        ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} width={w} height={h} />)).into()
    }

    /// värmen: ljusa ringar som växer lugnt ut från solen
    fn varme<'a>(&self, t: f64) -> Svgr<'a> {
        let d = &self.tid[0];
        let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| {
            let u = (t - d.liv - 0.75 * i as f64) / 2.4; if !(0. ..1.).contains(&u) { return None; }
            Some(fframes::svgr!(<circle cx="960" cy="540" r={330. + 480. * u} fill="none" stroke="#FFD37A" stroke-width={70. * (1. - 0.5 * u)} opacity={0.55 * (PI * u).sin()} />))
        }).collect();
        fframes::svgr!(<g>{r}</g>)
    }

    /// krusningar i vattnet där näbben doppas
    fn ringar<'a>(&self, t: f64, p: [f64; 2]) -> Svgr<'a> {
        let d = &self.tid[2];
        let r: Vec<Svgr<'a>> = [0.5, 0.95, 1.9, 2.35].iter().filter_map(|&a| {
            let u = (t - d.fakta + 0.6 - a) / 1.2; if !(0. ..1.).contains(&u) { return None; }
            Some(fframes::svgr!(<ellipse cx={p[0]} cy={p[1]} rx={16. + 74. * u} ry={6. + 27. * u} fill="none" stroke="#D8F3FF" stroke-width="6" opacity={0.9 * (1. - u)} />))
        }).collect();
        fframes::svgr!(<g>{r}</g>)
    }

    /// den lilla fågeln (fagel-liten, 1024-riggen): hoppar in från höger och doppar näbben två gånger, som dricktestet
    fn fagel<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let d = &self.tid[2];
        let u = (t - d.liv) / 1.6; if u <= 0. { return Svgr::empty(); }
        // fyra små hopp: varje hopp framåt i luften, stilla på marken
        let n = 4.; let v = (u * n).min(n); let hel = v.floor(); let b = v - hel;
        let luft = ((b - 0.15) / 0.7).clamp(0., 1.);
        let fram = ((hel + mjuk(luft)) / n).min(1.);
        let (x, y) = (FAGEL[0] + 560. * (1. - fram), FAGEL[1] - 46. * (PI * luft).sin());
        let dopp = |a: f64| fonster(t, a, a + 0.95, 0.35);
        let ner = dopp(d.fakta - 0.6).max(dopp(d.fakta + 0.8));
        let hals = -66. * ner + 3. * (TAU * 2.6 * t).sin() * (ner - 0.8).max(0.) * 5.;
        let svans = -10. * ner + 3. * (TAU * t / 1.7).sin();
        let bl = (0.16 - (t - d.fakta - 2.2).abs()).max(0.) / 0.16;
        let del = |n: &str, tr: String| -> Svgr<'a> { ctx.get_image(&format!("fagel-{n}.png")).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} width="1024" height="1024" />)).into() };
        let kr = format!("rotate({:.2} 505 800)", -5. * ner);   // kroppen lutar lite fram över benen
        let hv = format!("{kr} rotate({hals:.2} 354 482)");
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({FAGEL_S}) translate(-500 -985)")}>
            {del("svans", format!("{kr} rotate({svans:.2} 730 584)"))}
            {del("ben-1", String::new())}{del("fot-1", String::new())}{del("ben-2", String::new())}{del("fot-2", String::new())}
            {del("body", kr.clone())}{del("hals", hv.clone())}
            <g transform={hv}>
                <ellipse cx="353" cy="384" rx="21" ry="16" fill="#F7B2A6" opacity="0.85" />
                <ellipse cx="302" cy="324" rx="16" ry={(18. * (1. - bl)).max(2.)} fill="#2B2523" />
                <circle cx="297" cy="317" r={5. * (1. - bl)} fill="#FFFFFF" opacity="0.9" />
            </g>
        </g>)
    }
}
/// fågelns fötter i bild och skalan, och var näbben når vattnet
const FAGEL: [f64; 2] = [1420., 690.];
const FAGEL_S: f64 = 0.42;
const NABB: [f64; 2] = [1278., 558.];

impl Video for Formlek {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.slut as f32) }
    fn audio(&self) -> AudioMap<'_> {
        let s = |t: f64| Second(t as f32);
        // platsmattan lågt under hela, så att vi är kvar på savannen
        let mut ut = vec![AudioTrack::new("savannmatta-1.m4a", s(0.)..s(self.slut)).offset(20.).volume(0.13).fade_in(0.5).fade_out(0.6)];
        for (i, (k, d)) in SAKER.iter().zip(&self.tid).enumerate() {
            // kritan hörs medan den ritar (filen är 4 s: två i rad med korstoning)
            let mitt = d.rit[0] + (d.rit[1] - d.rit[0]) / 2.;
            for (a, b, n) in [(d.rit[0], mitt + 0.2, i), (mitt - 0.2, d.rit[1], i + 1)] {
                ut.push(AudioTrack::new(["krita-ritar-1.m4a", "krita-ritar-2.m4a", "krita-ritar-3.m4a"][n % 3], s(a)..s(b)).volume(1.2).fade_in(0.3).fade_out(0.4));
            }
            if let Some(f) = k.forst { ut.push(AudioTrack::new(f.0, s(d.inn + 0.1)..Eof)); }
            for (t0, f) in [(d.fraga, k.fraga), (d.namn, k.namn), (d.fakta, k.fakta)] { ut.push(AudioTrack::new(f.0, s(t0)..Eof)); }
            ut.push(AudioTrack::new("pling-1.m4a", s(d.fyll[0])..Eof).volume(0.9));
            ut.push(AudioTrack::new("pop-2.m4a", s(d.pop)..Eof).volume(0.7));
            ut.push(AudioTrack::new(k.ljud.0, s(if k.liv == Liv::Gungar { d.liv } else { d.pop + 0.05 })..Eof).volume(k.ljud.1 as f32));
        }
        let v = &self.tid[2];
        ut.push(AudioTrack::new("fagel-pip-1.m4a", s(v.liv + 0.1)..Eof).volume(0.22));
        ut.push(AudioTrack::new("slurp-3.m4a", s(v.fakta - 0.2)..Eof).volume(0.22));
        ut.push(AudioTrack::new("blubb-2.m4a", s(v.fakta + 1.1)..Eof).volume(0.5));
        ut.push(AudioTrack::new("leksakstut-2.m4a", s(self.aker - 0.6)..Eof).volume(0.4));
        ut.push(AudioTrack::new(AKER.0, s(self.aker)..Eof));
        AudioMap::from(ut)
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let i = self.tid.iter().rposition(|d| t >= d.t0).unwrap_or(0);
        let k = &SAKER[i];
        // plattan bakom saken: en stor lugn cirkel i en ljusare ton
        let platta = fframes::svgr!(<ellipse cx={k.mitt[0]} cy={k.mitt[1]} rx={if i == 0 { 500. } else { 760. }} ry={if i == 0 { 500. } else { 470. }} fill={k.platta} />);
        let extra = if i == 0 { self.varme(t) } else { Svgr::empty() };
        let ovan = if i == 2 { fframes::svgr!(<g>{self.ringar(t, NABB)}{self.fagel(t, ctx)}</g>) } else { Svgr::empty() };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <rect width="1920" height="1080" fill={k.botten} />
            {platta}{extra}{self.sak(i, t, ctx)}{ovan}{self.kritan.rita(ctx, t)}
            {kr::glimt(t, self.tid[i].pop, k.mitt, 0.5 * k.s * k.wh[0], 6, 48.)}
        </svg>)
    }
}
impl Formlek {
    /// tiderna i loggen (TIDER=1)
    pub fn skriv(&self) { for d in &self.tid { eprintln!("t0 {:.2} rit {:.2}-{:.2} fråga {:.2} fyll {:.2} pop {:.2} namn {:.2} liv {:.2} fakta {:.2} slut {:.2}", d.t0, d.rit[0], d.rit[1], d.fraga, d.fyll[0], d.pop, d.namn, d.liv, d.fakta, d.slut); } eprintln!("åker {:.2} slut {:.2}", self.aker, self.slut); }
}
