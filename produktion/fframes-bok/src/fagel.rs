//! Småfåglarna ur avsnitt/043-grisen-matar-faglarna/fagel.js (fagelSvg) och 072:s ritaAnka() runt den (boken.js): kroppen är
//! urklippet, vingen, näbben, benen och ögat i kod. Allt i kroppens ruta 800 × 689, fötterna i (400, 689), näbben åt höger.
//!
//! Bilder som renderarens media-mapp ska ha (ctx.get_image):
//!   fagel-kropp-rod-kod.png   (assets/rekvisita/smafaglar/cut/, likaså -gul-kod och -bla-kod om de färgerna används)
//!   skridsko-r.png            (assets/rekvisita/skridskor/cut/skridsko-r.png, fågelns små skridskor i anka())
use fframes::{FFramesContext, Svgr, svgr};

/// fågelns färg: kroppens bild och vingens fyllning och kant
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Farg { Rod, Gul, Bla }
impl Farg {
    fn vinge(self) -> (&'static str, &'static str) {
        match self { Farg::Rod => ("#a54f38", "#7c3b2a"), Farg::Gul => ("#deb845", "#a88a2e"), Farg::Bla => ("#5272ad", "#3d5582") }
    }
    /// kroppens bild i media-mappen
    pub fn bild(self) -> &'static str {
        match self { Farg::Rod => "fagel-kropp-rod-kod.png", Farg::Gul => "fagel-kropp-gul-kod.png", Farg::Bla => "fagel-kropp-bla-kod.png" }
    }
}

/// fagelSvg:s läge. t: tiden (s, vingslagen 4 Hz), flax: 0 vila … 1 flyger, oppen: näbben 0 … 1, blink: ögat stängt 0 … 1,
/// ben: 0 står … 1 indragna (i JS är standard = flax)
#[derive(Clone, Copy, Debug, Default)]
pub struct Lage { pub t: f64, pub flax: f64, pub oppen: f64, pub blink: f64, pub ben: f64 }

const NABB: &str = "#665e5b";
const GAP: &str = "#8e3b3b";
const VIT: &str = "#fdfdfb";
const AXEL: [f64; 2] = [360., 190.];   // vingens rot på ryggen
const VILA: f64 = 130.;                 // vingens vinkel i vila (bakåt ner mot stjärten)
const HINGE: [f64; 2] = [700., 182.];   // näbbens fäste
/// ögat, i höjd med näbbens överkant (FAGEL_OGA i JS)
pub const OGA: [f64; 2] = [624., 168.];

fn ease(u: f64) -> f64 { if u < 0. { 0. } else if u > 1. { 1. } else { u * u * (3. - 2. * u) } }
fn rot([x, y]: [f64; 2], v: f64) -> [f64; 2] {
    let (a, [cx, cy]) = (v.to_radians(), HINGE);
    let (dx, dy) = (x - cx, y - cy);
    [cx + dx * a.cos() - dy * a.sin(), cy + dx * a.sin() + dy * a.cos()]
}
/// pts() i JS: punkterna med en decimal, "x y L x y …"
fn pts(p: &[[f64; 2]]) -> String { p.iter().map(|q| format!("{:.1} {:.1}", q[0], q[1])).collect::<Vec<_>>().join(" L") }

fn vinge<'a>(f: Farg, t: f64, flax: f64) -> Svgr<'a> {
    let fas = (t * 4.).rem_euclid(1.);
    let slag = if fas < 0.58 { ease(fas / 0.58) } else { 1. - ease((fas - 0.58) / 0.42) };   // 0 nere … 1 uppe
    let ned = fas >= 0.58;   // på väg ner
    let rel = flax * (-28. + 128. * slag);
    let sy = 1. - flax * if ned { 0.3 * (std::f64::consts::PI * (fas - 0.58) / 0.42).sin() } else { 0. };
    let sprid = 3. + flax * if ned { 0. } else { 6. * slag };   // spetsarna glider isär lite i uppslaget
    let (v, m) = f.vinge();
    let spetsar: Vec<(f64, f64, f64)> = [(-1., 150., -30.), (0., 172., 0.), (1., 150., 30.)].iter().map(|&(i, l, y)| (i * sprid, l, y)).collect();
    let spets = |&(pv, l, y): &(f64, f64, f64), kant: bool| -> Svgr<'a> {
        let tr = format!("rotate({pv} 110 {y})");
        if kant { svgr!(<rect x="110" y={y - 34.} width={l} height="68" rx="34" transform={tr} fill={VIT} stroke={VIT} stroke-width="20" />) }
        else { svgr!(<rect x="110" y={y - 34.} width={l} height="68" rx="34" transform={tr} fill={v} stroke={m} stroke-width="5" />) }
    };
    let vita: Vec<Svgr<'a>> = spetsar.iter().map(|p| spets(p, true)).collect();
    let fargade: Vec<Svgr<'a>> = spetsar.iter().map(|p| spets(p, false)).collect();
    let linjer: Vec<Svgr<'a>> = spetsar.iter().map(|&(pv, l, y)| {
        let (d, tr) = (format!("M200 {y} H{}", 100. + l), format!("rotate({pv} 110 {y})"));
        svgr!(<path d={d} transform={tr} stroke={m} stroke-width="5" stroke-linecap="round" opacity=".4" />)
    }).collect();
    let tr = format!("translate({} {}) rotate({}) scale(1 {:.3})", AXEL[0], AXEL[1], VILA + rel, sy);
    svgr!(<g transform={tr}>
        {vita}<ellipse cx="110" cy="0" rx="150" ry="92" fill={VIT} stroke={VIT} stroke-width="20" />
        {fargade}<ellipse cx="110" cy="0" rx="150" ry="92" fill={v} />
        <path d="M-30 -40 Q110 -96 248 -36" fill="none" stroke={m} stroke-width="5" opacity=".5" stroke-linecap="round" />
        {linjer}
    </g>)
}

fn nabb<'a>(oppen: f64) -> Svgr<'a> {
    let upp = [[694., 148.], [784., 178.], [698., 188.]];
    let ner = [[698., 178.], [772., 183.], [710., 216.]];
    let u: Vec<[f64; 2]> = upp.iter().map(|&q| rot(q, -10. * oppen)).collect();
    let n: Vec<[f64; 2]> = ner.iter().map(|&q| rot(q, 24. * oppen)).collect();
    let gap = if oppen > 0.02 {
        let d = format!("M{}Z", pts(&[HINGE, u[1], n[1], n[2]]));
        svgr!(<path d={d} fill={GAP} stroke={GAP} stroke-width="6" stroke-linejoin="round" />)
    } else { Svgr::empty() };
    let form = |p: &[[f64; 2]], kant: bool| -> Svgr<'a> {
        let d = format!("M{}Z", pts(p));
        if kant { svgr!(<path d={d} stroke-linejoin="round" fill={VIT} stroke={VIT} stroke-width="20" />) }
        else { svgr!(<path d={d} stroke-linejoin="round" fill={NABB} stroke={NABB} stroke-width="8" />) }
    };
    svgr!(<g>{form(&u, true)}{form(&n, true)}{gap}{form(&n, false)}{form(&u, false)}</g>)
}

/// Benen: två tunna grå ben från magen (x 412 och 506) med tre tår. ben 0 står (tårna på marken, y 678) … 1 indragna bakåt.
fn benen<'a>(ben: f64) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = [[412., 548.], [506., 546.]].iter().map(|&[x, y]| {
        let (fx, fy, tv) = (x - 70. * ben, 678. - 70. * ben, -40. * ben);   // foten och tårnas vinkel
        let a = tv.to_radians();
        let tar = [[-30., 2.], [30., 0.], [10., 10.]].iter().map(|&[dx, dy]| format!("M{fx} {fy} L{:.1} {:.1}",
            fx + dx * a.cos() - dy * a.sin(), fy + dx * a.sin() + dy * a.cos())).collect::<Vec<_>>().join(" ");
        let d = format!("M{x} {y} Q{} {} {:.1} {:.1} {tar}", (x + fx) / 2. - 10. * ben, (y + fy) / 2. + 6., fx, fy);
        svgr!(<g>
            <path d={d.clone()} fill="none" stroke={VIT} stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
            <path d={d} fill="none" stroke={NABB} stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
        </g>)
    }).collect();
    v.into()
}

/// Allt utom benen: kroppen, vingen, näbben och ögat (det 072:s pick vippar)
fn kroppen<'a>(ctx: &FFramesContext<'a, '_>, f: Farg, q: &Lage) -> Svgr<'a> {
    let bild = match ctx.get_image(f.bild()) { Some(im) => svgr!(<image href={im.href()} width="800" height="689" />), None => Svgr::empty() };
    let ry = format!("{:.1}", 24. * (1. - 0.88 * q.blink));
    let glans = if q.blink < 0.5 { svgr!(<circle cx={OGA[0] - 7.} cy={OGA[1] - 8.} r="7" fill="#fff" />) } else { Svgr::empty() };
    svgr!(<g>{bild}{vinge(f, q.t, q.flax)}{nabb(q.oppen)}<ellipse cx={OGA[0]} cy={OGA[1]} rx="24" ry={ry} fill="#2B2321" />{glans}</g>)
}

/// fagelSvg(f, q): fågeln som en <g> i kroppens ruta 800 × 689
pub fn fagel<'a>(ctx: &FFramesContext<'a, '_>, f: Farg, q: &Lage) -> Svgr<'a> {
    svgr!(<g>{benen(q.ben)}{kroppen(ctx, f, q)}</g>)
}

// ---- 072:s fågel (boken.js ritaAnka): den röda fågeln med pick och små skridskor, som ett eget SVG-dokument (fågelns kort) ----

/// kortets ruta i kroppens koordinater och kortets storlek i px (FB och FPX i boken.js)
pub const FB: (f64, f64, f64, f64) = (-150., -330., 1100., 1100.);
pub const FPX: f64 = 660.;
const SKS: f64 = 0.62;   // de små skridskornas skala

/// ritaAnka:s q. skr: hur många skridskor som sitter på (0, 1 vänster, 2 båda), pick: grader kroppen vippar fram kring höften
#[derive(Clone, Copy, Debug, Default)]
pub struct Anka { pub t: f64, pub flax: f64, pub oppen: f64, pub blink: f64, pub ben: f64, pub skr: usize, pub pick: f64 }

fn avrunda(x: f64, d: i32) -> f64 { let k = 10f64.powi(d); (x * k).round() / k }

/// En liten skridsko på en fot (foten i (x, 678)): kaninens högra skridsko i liten skala; skenans underkant på 739,
/// skaftets mitt (x 95 i urklippet 481–785 × 790–990) över foten. Den vänstra (i 0) lite mörkare.
fn liten<'a>(ctx: &FFramesContext<'a, '_>, x: f64, i: usize) -> Svgr<'a> {
    let Some(im) = ctx.get_image("skridsko-r.png") else { return Svgr::empty() };
    let tr = format!("translate({:.1} {:.1}) scale({SKS})", x - (481. + 95.) * SKS, 739. - (790. + 197.) * SKS);
    if i == 0 { svgr!(<image href={im.href()} width="1024" height="1024" transform={tr} filter="brightness(0.9)" />) }
    else { svgr!(<image href={im.href()} width="1024" height="1024" transform={tr} />) }
}

/// ritaAnka(p): fågelns kort som ett helt SVG-dokument, viewBox FB, FPX × FPX px. Rundar av q som boken.js (läget i texturnyckeln).
pub fn anka<'a>(ctx: &FFramesContext<'a, '_>, p: &Anka) -> Svgr<'a> {
    let q = Lage { t: if p.flax > 0.01 { avrunda(p.t, 3) } else { 0. }, flax: avrunda(p.flax, 2), oppen: avrunda(p.oppen, 2), blink: p.blink, ben: avrunda(p.ben, 2) };
    let pick = avrunda(p.pick, 1);
    let sk: Vec<Svgr<'a>> = [412., 506.].iter().take(p.skr).enumerate().map(|(i, &x)| liten(ctx, x, i)).collect();
    // pickar: kroppen vippar fram kring höften, benen och skridskorna står kvar på isen
    let pick_tr = format!("translate({:.1} 0) rotate({pick} 459 548)", -0.9 * pick.max(0.));
    let vb = format!("{} {} {} {}", FB.0, FB.1, FB.2, FB.3);
    svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={vb} width={FPX} height={FPX}>
        <defs><filter id="fagel-k" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="10" result="d" />
            <feFlood flood-color="#fff" />
            <feComposite in2="d" operator="in" result="v" />
            <feMerge><feMergeNode in="v" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter></defs>
        <g>{benen(q.ben)}<g transform={pick_tr}>{kroppen(ctx, Farg::Rod, &q)}</g></g>
        <g filter="url(#fagel-k)">{sk}</g>
    </svg>)
}
