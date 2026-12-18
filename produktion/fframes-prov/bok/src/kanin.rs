//! Kaninen (Kanel) i v2-riggen, bara det provet behöver: stående, glatt ansikte, blinkning och vinkning.
//! Förlagan är assets/karaktarer/kaninen-kanel/premium/uttryck.html (figur() och rita() med POSE0 och riktning 0),
//! verktyg/blinka.js (skapaBlinka), uppslag.js (vink, figurKort) och verktyg/kant.js. Allt annat i riggen (riktningsposen,
//! gången, klappen, munnen öppen, tänderna, sakerna i handen …) finns inte här.
use fframes::{FFramesContext, Svgr};

pub const FOTTER: f32 = 947.;
pub const TOPP: f32 = 31.;
/// #kort:s viewBox i uppslag.js (VB)
pub const VB: (f32, f32, f32, f32) = (-150., -200., 1324., 1200.);

const RIGG_ARM: [(f32, f32); 2] = [(212., 567.), (799., 566.)];
const RIGG_ORA: [(f32, f32); 2] = [(350., 300.), (675., 305.)];
const OGON: [(f32, f32); 2] = [(419., 401.), (600., 400.)];
const KINDER: [(f32, f32); 2] = [(383., 452.), (636., 451.)];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#3a2a22";
const KIND: &str = "#ec8f96";

/// Uttrycket 'glad' blandat helt (L.blanda('neutral', 'glad', 1)): bara det som skiljer från neutral och som rita() använder här.
struct Ansikte { ogon_s: [f32; 2], ogon_y: f32, lock: [f32; 2], kind: f32, le: f32, le_bred: f32, oron: [f32; 2], armar: [f32; 2] }
const GLAD: Ansikte = Ansikte { ogon_s: [1., 1.], ogon_y: -2., lock: [0., 0.], kind: 1., le: 1.3, le_bred: 1.15, oron: [-4., -4.], armar: [16., 16.] };
const NEUTRAL_ARMAR: [f32; 2] = [8., 8.];

fn mjuk(k: f32) -> f32 { let k = k.clamp(0., 1.); k * k * (3. - 2. * k) }

/// verktyg/blinka.js skapaBlinka(fro): samma frö ger samma blinkningar som i three.js
pub struct Blinka(Vec<f32>);
impl Blinka {
    pub fn new(fro: u32) -> Self {
        let mut s = (fro as f64 * 7919.) % 233280.;
        let mut slump = || { s = (s * 9301. + 49297.) % 233280.; s / 233280. };
        let mut tider = vec![];
        let mut t = 0.6 + 1.8 * slump();
        while t < 900. {
            tider.push(t as f32);
            if slump() < 0.15 { t += 0.3; tider.push(t as f32); }
            t += 2.4 + 2.6 * slump();
        }
        Self(tider)
    }
    /// locket (0–1) och ögats tillplattning vid t
    fn vid(&self, t: f32) -> f32 {
        let d = self.0.iter().take_while(|&&b| b <= t).last().map_or(-1., |b| t - b);
        if !(0. ..=0.25).contains(&d) { 0. } else if d < 0.067 { (d / 0.067).powi(2) } else if d < 0.1 { 1. } else { (1. - (d - 0.1) / 0.15).powi(2) }
    }
}

/// uppslag.js vink(): vänster arm (bildens vänster) upp bakom kroppen och vinkar, figuren lutar lite i takt
fn vink(tl: f32, d: f32) -> (f32, f32) {
    if !(0. ..=d).contains(&tl) { return (0., 0.); }
    let upp = mjuk((tl / 0.4).min((d - tl) / 0.4));
    let s = (2. * std::f32::consts::PI * 1.3 * tl).sin();
    (upp * (100. + 14. * s), upp * (1.5 + 1.2 * s))
}

/// Figurens SVG i #kort:s viewBox. s: px i bild per riggpixel (kanten och boilen räknas mot den, som i figurKort.textur).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, blink: &Blinka, t: f32, vink_t: f32, vink_d: f32, s: f32) -> Svgr<'a> {
    let f = &GLAD;
    let k = blink.vid(t);
    let lock = f.lock.map(|l| l + (1. - l) * k);
    let ogon_s = [f.ogon_s[0] * (1. + 0.03 * k), f.ogon_s[1] * (1. - 0.06 * k)];
    let (vink_arm, vink_luta) = vink(t - vink_t, vink_d);
    let parm = [vink_arm, 0.];

    let bild = |namn: &str, transform: String| -> Svgr<'a> {
        match ctx.get_image(&format!("kanel-{namn}.png")) {
            Some(im) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={transform} />),
            None => Svgr::empty(),
        }
    };
    // del(n, grader, dx, dy) i rita(): translate(dx dy) rotate(grader x y)
    let del = |(x, y): (f32, f32), grader: f32, dx: f32, dy: f32| format!("translate({dx} {dy}) rotate({grader} {x} {y})");

    // öronen: rot = ±(oron), ingen riktning; ut skjuter in ett öra som hänger utåt (inte här: oron −4)
    let orat = |i: usize| { let rot = if i == 1 { 1. } else { -1. } * f.oron[i]; let ut = (if i == 1 { rot } else { -rot }).max(0.);
        del(RIGG_ORA[i], rot, if i == 1 { -0.9 } else { 0.9 } * ut, 0.7 * ut) };
    // armarna: vila 8, uttryckets armar avtar när posens arm lyfts (vinkningen), bakom kroppen
    let arm = |i: usize| { let sg = if i == 1 { -1. } else { 1. };
        let fa = NEUTRAL_ARMAR[i] + (f.armar[i] - NEUTRAL_ARMAR[i]) * (1. - parm[i].abs() / 30.).max(0.);
        del(RIGG_ARM[i], sg * (fa + parm[i]), 0., 0.) };

    // ögonen: locket är en böjd kant som både klipper ögat och ritas som linje
    let oga = |i: usize| -> Svgr<'a> {
        let (x, y) = OGON[i];
        let ly = -26. + lock[i] * 40.;
        let w = 17. * (1. - (ly / 25.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-40 {ly} H{} Q0 {} {w} {ly} H40 V60 H-40Z", -w, ly + 8.);
        let kant = format!("M{} {ly} Q0 {} {w} {ly}", -w, ly + 8.);
        let id = format!("lock-{i}");
        let url = format!("url(#lock-{i})");
        fframes::svgr!(<g transform={format!("translate({x} {}) scale({} {})", y + f.ogon_y, ogon_s[0], ogon_s[1])}>
            <clipPath id={id}><path d={klipp} /></clipPath>
            <g clip-path={url}><ellipse rx="17" ry="25" fill={LINJE} /><circle cx="-6" cy="-10" r="6" fill="#fff" /></g>
            <path d={kant} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(lock[i] * 8.).min(1.)} />
        </g>)
    };
    let (cx, b, le) = (512., f.le_bred, f.le);
    let ey = 456. - 4. * le;
    let le_d = format!("M{} {ey} Q{} {} {cx} 454 Q{} {} {} {ey}", cx - 28. * b, cx - 14. * b, 454. + 14. * le, cx + 14. * b, 454. + 14. * le, cx + 28. * b);

    // vita kanten (verktyg/kant.js, grundkanten 3 px i bild) och line boil (2,5 px i bild, ny brusbild 6 gånger/s), som figurKort.textur
    let ru = 3. / s;
    let seed = (t * 6.).floor() as i32 % 50 + 1;
    let ogon: Vec<Svgr<'a>> = (0..2).map(oga).collect();
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {} {}", VB.0, VB.1, VB.2, VB.3)} width={VB.2} height={VB.3}>
        <defs>
            <filter id="boil" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2000" height="1800">
                <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                <feDisplacementMap in="SourceGraphic" scale={2.5 / s} />
            </filter>
            <filter id="kant" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius={ru} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={0.05 * s} numOctaves="2" seed="8" result="b" />
                <feDisplacementMap in="d" in2="b" scale={0.35 * ru} xChannelSelector="R" yChannelSelector="G" result="dd" />
                <feTurbulence type="fractalNoise" baseFrequency={0.35 * s} numOctaves="1" seed="2" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                <feComposite in="kk" in2="dd" operator="in" result="vit" />
                <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <clipPath id="nosinre"><rect x="470" y="412" width="84" height="68" /></clipPath>
            <clipPath id="nosyttre"><path d="M0 0H1024V1024H0Z M480 412h58v40h-58Z" clip-rule="evenodd" /></clipPath>
        </defs>
        <g filter="url(#boil)"><g filter="url(#kant)">
            <g transform={format!("rotate({vink_luta} 512 {FOTTER})")}>
                {bild("ear-l", orat(0))}{bild("ear-r", orat(1))}{bild("tail", String::new())}
                {bild("leg-l", String::new())}{bild("leg-r", String::new())}
                {bild("arm-l", arm(0))}{bild("arm-r", arm(1))}
                {bild("body-tom", String::new())}{bild("mage", String::new())}
                <g clip-path="url(#nosinre)">{bild("nos", String::new())}</g>
                <g clip-path="url(#nosyttre)">{bild("nos", String::new())}</g>
                <path d="M492.8 425.3 Q486.0 416.0 499.5 416.0 L517.5 416.0 Q531.0 416.0 524.2 425.3 L515.2 437.7 Q508.5 447.0 501.8 437.7 Z"
                    fill="#f98ca7" stroke="#b47377" stroke-width="2.5" stroke-linejoin="round" />
                <ellipse cx={KINDER[0].0} cy={KINDER[0].1} rx="30" ry="18" fill={KIND} opacity={f.kind} />
                <ellipse cx={KINDER[1].0} cy={KINDER[1].1} rx="30" ry="18" fill={KIND} opacity={f.kind} />
                {ogon}
                <g fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round">
                    <path d="M512 440 L512 454" />
                    <path d={le_d} />
                </g>
            </g>
        </g></g>
    </svg>)
}
