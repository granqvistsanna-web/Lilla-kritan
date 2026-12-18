//! Gissa teckningen – äpple, i fframes (prov 2026-12-18).
//! Samma Short som produktion/youtube/shorts/gissa/arstider/apple/ (gissa.js), portad till Rust: kritan ritar äpplet
//! streck för streck, "Hmm…", "Vad blir det?", 4 s paus, "Ett äpple!", "Äpplet rullar.", studs, och äpplet rullar ut.
//! Skillnader mot gissa.js: strecken ritas långsammare (ca 7 s, som skillen säger) och hmm:et kommer när det röda
//! börjar, så att frågan hinner före stjälken. Papper, vaxfilter, boil, krita och vit kant är desamma.
use fframes::{AudioMap, AudioTimestamp::*, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};

include_media_dir!(pub struct AppleMedia, "media", stereo);

pub const WIDTH: usize = 1080;
pub const HEIGHT: usize = 1920;

// ---------- tider (sekunder) ----------
// replikernas längder, mätta med ffprobe i media/ (2026-12-18)
const D_INTRO: f32 = 1.198; // intro-1 "Gissa teckningen!"
const D_HMM: f32 = 0.699; // hmm-1
const D_FRAGA: f32 = 0.951; // vad-blir-det-1 "Vad blir det?"
const D_SVAR: f32 = 1.49; // svar "Ett äpple!"
const D_SAGA: f32 = 1.174; // saga "Äpplet rullar."
const D_HEJDA: f32 = 0.663; // hej-da-1
const D_RULL: f32 = 2.0; // rull-1, rullar i loop under livet

const INTRO: f32 = 2.4; // en takt i musiken (100 BPM)
const T0: f32 = 0.3; // introt börjar
const PAUS_MELLAN: f32 = 0.12;
const PAUS: f32 = 4.0; // gissningspausen, aldrig kortare
// studsa-banan: [sekunder, dx, ljud vid landningen?, höjd]
const BANA: [(f32, f32, bool, f32); 3] = [(0.7, 0., true, 70.), (0.6, 0., true, 36.), (2.6, 1100., false, 0.)];

// ---------- färger (stil/stilguide.md) ----------
const SVART: &str = "#2A2421";
const ROD: &str = "#E5302A";
const ROSA: &str = "#F4B6B0";
const BRUN: &str = "#A8784E";
const GRON: &str = "#3FA34D";
const PAPPER: &str = "#FBF7EE";

// ---------- hjälpare (som i gissa.js) ----------
fn clamp(x: f32) -> f32 { x.clamp(0., 1.) }
fn lerp(a: f32, b: f32, k: f32) -> f32 { a + (b - a) * k }
fn del((a, b): (f32, f32), t: f32) -> f32 { if b <= a { if t >= a { 1. } else { 0. } } else { clamp((t - a) / (b - a)) } }
fn in_ut(k: f32) -> f32 { if k < 0.5 { 2. * k * k } else { 1. - (-2. * k + 2.).powi(2) / 2. } }
fn pop(tau: f32) -> f32 { if tau <= 0. { 0. } else { 1. - (-7. * tau).exp() * (16. * tau).cos() } }

/// Ett streck som polylinje i teckningens ruta: kan ritas fram till en andel och ge kritspetsens punkt.
struct Linje { p: Vec<(f32, f32)>, s: Vec<f32> }

impl Linje {
    /// Läser M/L/C/Z (absoluta) ur en path och flyttar varje punkt med `f` (bildens px -> teckningens ruta).
    fn las(d: &str, f: impl Fn(f32, f32) -> (f32, f32)) -> Self {
        let mut tok: Vec<String> = vec![];
        let mut cur = String::new();
        for c in d.chars() {
            if c.is_ascii_alphabetic() || c == ' ' || c == ',' || (c == '-' && !cur.is_empty()) {
                if !cur.is_empty() { tok.push(std::mem::take(&mut cur)); }
                if c.is_ascii_alphabetic() { tok.push(c.to_string()); } else if c == '-' { cur.push(c); }
            } else { cur.push(c); }
        }
        if !cur.is_empty() { tok.push(cur); }
        let (mut p, mut i, mut cmd, mut start) = (vec![], 0, 'M', (0., 0.));
        let num = |i: &mut usize| -> f32 { *i += 1; tok[*i - 1].parse().unwrap_or(0.) };
        while i < tok.len() {
            if tok[i].chars().next().is_some_and(|c| c.is_ascii_alphabetic()) { cmd = tok[i].chars().next().unwrap(); i += 1; }
            match cmd {
                'M' | 'L' => { let q = f(num(&mut i), num(&mut i)); if cmd == 'M' { start = q; cmd = 'L'; } p.push(q); }
                'C' => {
                    let a = *p.last().unwrap_or(&(0., 0.));
                    let (b, c, e) = (f(num(&mut i), num(&mut i)), f(num(&mut i), num(&mut i)), f(num(&mut i), num(&mut i)));
                    for n in 1..=24 {
                        let u = n as f32 / 24.; let v = 1. - u;
                        let w = [v * v * v, 3. * v * v * u, 3. * v * u * u, u * u * u];
                        p.push((w[0] * a.0 + w[1] * b.0 + w[2] * c.0 + w[3] * e.0, w[0] * a.1 + w[1] * b.1 + w[2] * c.1 + w[3] * e.1));
                    }
                }
                'Z' | 'z' => { p.push(start); if i < tok.len() && !tok[i].chars().next().unwrap().is_ascii_alphabetic() { i += 1; } }
                _ => i += 1,
            }
        }
        let mut s = vec![0.];
        for w in p.windows(2) { s.push(s.last().unwrap() + (w[1].0 - w[0].0).hypot(w[1].1 - w[0].1)); }
        Self { p, s }
    }
    fn langd(&self) -> f32 { *self.s.last().unwrap_or(&0.) }
    fn punkt(&self, k: f32) -> (f32, f32) {
        let l = clamp(k) * self.langd();
        let i = self.s.partition_point(|&x| x < l).clamp(1, self.p.len() - 1);
        let u = if self.s[i] > self.s[i - 1] { (l - self.s[i - 1]) / (self.s[i] - self.s[i - 1]) } else { 1. };
        (lerp(self.p[i - 1].0, self.p[i].0, u), lerp(self.p[i - 1].1, self.p[i].1, u))
    }
    /// Pathen fram till andelen k (som stroke-dashoffset i gissa.js).
    fn fram_till(&self, k: f32) -> String {
        let l = clamp(k) * self.langd();
        let mut d = format!("M{:.1} {:.1}", self.p[0].0, self.p[0].1);
        for i in 1..self.p.len() {
            if self.s[i] >= l { let q = self.punkt(k); d += &format!("L{:.1} {:.1}", q.0, q.1); break; }
            d += &format!("L{:.1} {:.1}", self.p[i].0, self.p[i].1);
        }
        d
    }
}

// fyllningarna, som spiral() och sick() i gissa.js (i bildens px)
fn spiral(cx: f32, cy: f32, r: f32) -> String {
    (0..=120).map(|i| {
        let u = i as f32 / 120.; let th = 2.4 * std::f32::consts::TAU * u; let rr = r * (0.08 + 0.92 * u) * (1. + 0.06 * (3. * th).sin());
        format!("{}{:.1} {:.1}", if i == 0 { 'M' } else { 'L' }, cx + rr * th.cos(), cy + rr * th.sin())
    }).collect()
}
fn sick(x0: f32, x1: f32, y0: f32, y1: f32, steg: f32) -> String {
    let (mut d, mut x, mut upp) = (format!("M{x0} {y0}"), x0, false);
    while x < x1 { d += &format!(" L{:.1} {}", x + steg / 2., if upp { y0 } else { y1 }); x += steg; upp = !upp; }
    d
}

struct Streck { linje: Linje, farg: &'static str, bredd: f32, tid: (f32, f32) }

pub struct AppleVideo<'a> {
    pub media: &'a AppleMedia,
    streck: Vec<Streck>,
    klipp: [String; 2], // konturerna som fyllningarna klipps i (kropp, blad)
    bild: (f32, f32, f32, f32), // äppelbilden i teckningens ruta: x, y, bredd, höjd
    mitt: (f32, f32), radie: f32, // äpplet rullar kring sin mitt
    t: Tider,
}

struct Tider { hmm: f32, fraga: f32, klar: f32, svar: f32, saga: f32, lat: f32, liv: (f32, f32), hejda: f32, slut: f32 }

impl<'a> AppleVideo<'a> {
    pub fn new(media: &'a AppleMedia) -> Self {
        // ruta(729, 836, [20, 13, 708, 808]) i gissa.js: bildens px -> teckningens ruta (mitt x 605, botten y 1240, 620 hög)
        let f = (760. / 688_f32).min(620. / 795.);
        let (x0, y0) = (605. - f * 364., 1240. - f * 808.);
        let p = move |u: f32, v: f32| (x0 + f * u, y0 + f * v);
        let steg = 16. / f;
        // [path i bildens px, färg, bredd, sekunder, klipp]
        let delar: [(String, &str, f32, f32, Option<usize>); 6] = [
            ("M335 232 C260 190 130 180 75 280 C20 380 40 560 100 680 C150 790 270 800 330 785 C370 775 420 775 460 785 C540 800 640 780 680 640 C720 520 710 360 660 280 C600 190 450 185 335 232 Z".into(), SVART, 16., 2.3, None),
            (sick(30., 715., 175., 805., steg), ROD, 30., 1.9, Some(0)),
            (spiral(170., 320., 38.), ROSA, 12., 0.45, None),
            ("M352 232 C345 180 335 140 325 105".into(), BRUN, 18., 0.6, None), // stjälken: frågan kommer före den
            ("M368 222 C390 140 450 60 548 32 C545 120 480 200 368 222 Z".into(), SVART, 12., 0.9, None),
            (sick(360., 555., 25., 230., steg / 2.), GRON, 24., 0.6, Some(1)),
        ];
        let mut t = (T0 + D_INTRO + 0.4).max(INTRO);
        let streck: Vec<Streck> = delar.into_iter().map(|(d, farg, bredd, sek, _klipp)| {
            let s = Streck { linje: Linje::las(&d, p), farg, bredd, tid: (t, t + sek) };
            t += sek + PAUS_MELLAN;
            s
        }).collect();
        let klipp = [streck[0].linje.fram_till(1.), streck[4].linje.fram_till(1.)];

        // tiderna som i gissa.js, men hmm:et på det röda (andra strecket) så att frågan kommer före stjälken
        let hmm = streck[1].tid.0;
        let fraga = (streck[3].tid.0 - 0.2).max(hmm + D_HMM + 0.4);
        let klar = streck[5].tid.1;
        let svar = klar.max(fraga + D_FRAGA) + 0.3 + PAUS;
        let saga = svar + (D_SVAR + 0.5).max(1.);
        let lat = saga + D_SAGA + 0.5;
        let liv = (lat + 0.5, lat + 0.5 + BANA.iter().map(|b| b.0).sum::<f32>());
        let hejda = liv.1 - 0.8;
        let slut = (liv.1 + 0.5).max(hejda + D_HEJDA + 0.4);
        Self {
            media, streck, klipp,
            bild: (x0, y0, 729. * f, 836. * f),
            mitt: p(370., 500.), radie: 330. * f,
            t: Tider { hmm, fraga, klar, svar, saga, lat, liv, hejda, slut },
        }
    }

    /// studsa: dx, dy och hur mycket äpplet har rullat (grader)
    fn liv(&self, t: f32) -> (f32, f32, f32) {
        let tt = t - self.t.liv.0;
        if tt <= 0. { return (0., 0., 0.); }
        let (mut t0, mut dx0) = (0., 0.);
        for (i, (sek, dx, _, hojd)) in BANA.into_iter().enumerate() {
            if tt < t0 + sek || i == BANA.len() - 1 {
                let k = clamp((tt - t0) / sek);
                let x = lerp(dx0, dx, k);
                return (x, -hojd * 4. * k * (1. - k), x / self.radie * 180. / std::f32::consts::PI);
            }
            t0 += sek; dx0 = dx;
        }
        (0., 0., 0.)
    }

    /// kritan: spetsens punkt i teckningens ruta, om den syns, poppens skala och färgen
    fn kritan(&self, t: f32) -> ((f32, f32), bool, f32, &'static str) {
        let s = &self.streck;
        if t < s[0].tid.0 {
            let (x, y) = s[0].linje.punkt(0.);
            return ((x, y - 10. * (t * 4.).sin()), t > 0.05, pop(t / 0.5), s[0].farg);
        }
        if let Some(i) = s.iter().position(|x| t < x.tid.1) {
            let st = &s[i];
            if t >= st.tid.0 {
                let (x, y) = st.linje.punkt(in_ut(del(st.tid, t)));
                return ((x, y + (t * 107.).sin() * 1.2), true, 1., st.farg);
            }
            let (q, r) = (s[i - 1].linje.punkt(1.), st.linje.punkt(0.));
            let k = in_ut(del((s[i - 1].tid.1, st.tid.0), t));
            return ((lerp(q.0, r.0, k), lerp(q.1, r.1, k) - 50. * (std::f32::consts::PI * k).sin()), true, 1., st.farg);
        }
        // väntar uppe till höger och gungar lugnt under pausen, lyfter ut efter sagoraden
        let slut = s[5].linje.punkt(1.);
        let k = in_ut(del((self.t.klar, self.t.klar + 0.8), t));
        let u = in_ut(del((self.t.saga + 0.3, self.t.lat), t)).powf(1.6);
        let vila = (lerp(slut.0, 930., k), lerp(slut.1, 560., k) + (t * 3.7).sin() * 7. * k);
        ((lerp(vila.0, 1250., u), lerp(vila.1, 300., u)), u < 1., 1., s[5].farg)
    }
}

impl std::fmt::Debug for AppleVideo<'_> {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("AppleVideo") }
}

/// render.mjs-volym (vol × 0,4 × ljudniva.json) i dB
fn db(vol: f32) -> f32 { 20. * (vol * 0.4).log10() }

impl Video for AppleVideo<'_> {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;

    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.t.slut) }

    fn audio(&self) -> AudioMap<'_> {
        let t = &self.t;
        let ljud = |fil, at: f32, vol: f32| AudioTrack::new(fil, Second(at)..Eof).gain_db(db(vol));
        let mut spar = vec![
            AudioTrack::new("abc-bad-lang.m4a", Second(0.)..Second(t.slut)).gain_db(db(0.55)).fade_out(0.8), // musiken lågt och jämnt
            ljud("pop-1.m4a", 0.05, 0.6),
            ljud("intro-1.m4a", T0, 2.5 * 1.21),
            ljud("hmm-1.m4a", t.hmm, 2.2 * 0.81),
            ljud("vad-blir-det-1.m4a", t.fraga, 2.5),
            ljud("pop-1.m4a", t.svar, 0.7),
            ljud("pling-1.m4a", t.svar + 0.1, 0.5),
            ljud("svar.m4a", t.svar, 2.5 * 0.75),
            ljud("saga.m4a", t.saga, 2.5 * 1.15),
            ljud("apple-studs-1.m4a", t.lat, 1.5 * 4.),
            ljud("hej-da-1.m4a", t.hejda, 2.5),
        ];
        // kritljudet under varje streck
        for s in &self.streck {
            spar.push(AudioTrack::new("skrrrrt-lang-1.m4a", Second(s.tid.0)..Second(s.tid.1)).gain_db(db(4.)).fade_out(0.1));
        }
        // studsarna landar, och äpplet rullar (rull-1 är 2 s: två gånger i följd)
        let mut t0 = t.liv.0;
        for (sek, _, studs, _) in BANA { t0 += sek; if studs { spar.push(ljud("apple-studs-1.m4a", t0, 1.5 * 4.)); } }
        let (a, b) = (t.liv.0, t.liv.1);
        let mut r = a;
        while r < b {
            let e = (r + D_RULL).min(b);
            let mut s = AudioTrack::new("rull-1.m4a", Second(r)..Second(e)).gain_db(db(1.5));
            if e >= b { s = s.fade_out(0.6); }
            spar.push(s);
            r = e;
        }
        AudioMap::from(spar)
    }

    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds();
        let tt = &self.t;

        // strecken; fyllningar som klipps i en kontur ligger först, konturerna överst (som gissa.js)
        let drag = |i: usize| -> Svgr<'a> {
            let s = &self.streck[i];
            let k = in_ut(del(s.tid, t));
            if k <= 0. { return Svgr::empty(); }
            fframes::svgr!(<path d={s.linje.fram_till(k)} fill="none" stroke={s.farg} stroke-width={s.bredd}
                stroke-linecap="round" stroke-linejoin="round" />)
        };
        let (fyll0, fyll1) = (drag(1), drag(5));
        let ovriga: Vec<Svgr<'a>> = [2, 3, 0, 4].into_iter().map(drag).collect();

        // svaret: poppar, tonar över i kritbilden och får den vita kanten; på lätet ett litet hopp; sedan livet
        let p = if t > tt.svar { 1. + 0.08 * (std::f32::consts::PI * clamp((t - tt.svar) / 0.5)).sin() } else { 1. };
        let hopp = -28. * (std::f32::consts::PI * del((tt.lat, tt.lat + 0.45), t)).sin();
        let (dx, dy, snurr) = self.liv(t);
        let (mx, my) = (603., 950. + 290.);
        let b = del((tt.svar, tt.svar + 0.35), t);
        let synlig = 1. - del((tt.liv.1, tt.liv.1), t);
        let ritning_tf = format!("translate({:.1} {:.1}) scale({p:.4}) translate({} {})", mx + dx, my + hopp + dy, -mx, -my);
        let rull = format!("rotate({snurr:.2} {:.1} {:.1})", self.mitt.0, self.mitt.1);
        let (bx, by, bw, bh) = self.bild;
        let bild = ctx.get_image("applet.png").map(|im| fframes::svgr!(
            <image href={im.href()} x={bx} y={by} width={bw} height={bh} opacity={b} />));

        let teckning = fframes::svgr!(
            <g transform={rull}>
                <g filter="url(#vax)" opacity={1. - b}>
                    <g clip-path="url(#k-kropp)">{fyll0}</g>
                    <g clip-path="url(#k-blad)">{fyll1}</g>
                    {ovriga}
                </g>
                {bild}
            </g>
        );
        let teckning = if t >= tt.svar { fframes::svgr!(<g filter="url(#kant)">{teckning}</g>) } else { teckning };

        // kritan
        let ((kx, ky), syns, sk, farg) = self.kritan(t);
        let kfarg = if farg == SVART { "#3B3431" } else { farg };
        let krita = if syns && sk > 0. { fframes::svgr!(
            <g transform={format!("translate({kx:.1} {ky:.1}) rotate(38) scale({:.4})", 0.8 * sk)}>
                <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z"
                    fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" />
                <g filter="url(#vax)">
                    <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill={kfarg} />
                    <path d="M-19 -78 Q0 -84 19 -78 L19 -232 Q0 -238 -19 -232 Z" fill="#fff" opacity="0.35" />
                </g>
            </g>
        ) } else { Svgr::empty() };

        // line boil: 2,5 px, ny brusbild 6 gånger/s
        let seed = (1 + (t * 6.) as i32 % 4).to_string();

        fframes::svgr!(
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width={WIDTH} height={HEIGHT}>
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
                    // vit kant (verktyg/kant.js, andel 0,025): 3 px + 2,5 % av höjden i bild, i teckningens enheter
                    <filter id="kant" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
                        <feMorphology in="SourceAlpha" operator="dilate" radius="18" result="d" />
                        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="8" result="b" />
                        <feDisplacementMap in="d" in2="b" scale="6.3" xChannelSelector="R" yChannelSelector="G" result="dd" />
                        <feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="1" seed="2" result="k" />
                        <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                        <feComposite in="kk" in2="dd" operator="in" result="vit" />
                        <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <clipPath id="k-kropp"><path d={self.klipp[0].as_str()} /></clipPath>
                    <clipPath id="k-blad"><path d={self.klipp[1].as_str()} /></clipPath>
                </defs>
                <rect width="1080" height="1920" fill={PAPPER} />
                <rect width="1080" height="1920" filter="url(#korn)" />
                <g transform="translate(540 860) scale(1.2) translate(-603 -950)">
                    <g filter="url(#boil)"><g transform={ritning_tf} opacity={synlig}>{teckning}</g></g>
                    <g filter="url(#boil)">{krita}</g>
                </g>
            </svg>
        )
    }
}
