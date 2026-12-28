//! 115 Älgens vecka: ritningen. Remsan med de sju väggarna, sakerna, älgen (kritan::ella), kaninen (kritan::kanel_grav), dagens namn,
//! klistermärkena (kritan::klistermarke) och ljudet. Allt som rör sig räknas i veckan.rs.
use crate::{rader::{self, T}, veckan::{self as v, *}};
use fframes::{AudioMap, AudioTimestamp::Second, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::{ella::{self, Del, Sak}, kanel_grav, klistermarke, ludde, ljud::{self, Ljud}, rigg::{kl, liv}};
use std::f64::consts::PI;

include_media_dir!(pub struct Bilder, "media-matt");   // media/ med ett eget mått per bild: python3 verktyg/egna-matt.py media --forst vaggkorn.png (format/fframes.md, Fallgropar)
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
const PAPPER: &str = "#FAF8F2";
const SAND: &str = "#E8C77E";
const FARG: &str = "#D9402F";     // penselns röda

pub struct Filmen { ljud: Vec<Ljud>, musik: Vec<(Ljud, f32)> }
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'b> = &'c FFramesContext<'a, 'b>;

fn bild<'a>(ctx: C<'_, 'a, '_>, namn: &str, [x, y, w, h]: [f64; 4]) -> S<'a> {
    match ctx.get_image(namn) { Some(im) => svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} />), None => panic!("bilden {namn} saknas") }
}
/// bilden (w × h) i skalan s med punkten (px, py) i världens (x, y)
fn sak<'a>(ctx: C<'_, 'a, '_>, namn: &str, [w, h]: [f64; 2], [px, py]: [f64; 2], [x, y]: [f64; 2], s: f64) -> S<'a> { bild(ctx, namn, [x - px * s, y - py * s, w * s, h * s]) }
/// sakens skugga på golvet, som älgens
fn skugga<'a>(x: f64, y: f64, rx: f64, ry: f64) -> S<'a> { svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#000" opacity="0.1" />) }
fn korn<'a>(l: &[[f64; 4]]) -> Vec<S<'a>> { l.iter().map(|&[x, y, r, o]| svgr!(<circle cx={x} cy={y} r={r} fill={SAND} stroke="#FFFDF6" stroke-width="2" opacity={o} />)).collect() }
/// line boil: 2,5 px i bild (delat med zoomen), ny brusbild 6 gånger/s
fn boil<'a>(id: &'static str, z: f64, t: f64) -> S<'a> {
    svgr!(<filter id={id} filterUnits="userSpaceOnUse" x="-300" y="-700" width="1700" height="2000">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={(t * 6.).floor() % 50. + 1.} />
        <feDisplacementMap in="SourceGraphic" scale={2.5 / z / PLATTA} />
    </filter>)
}
fn ljus(c: &str) -> String { let h = |i: usize| (u8::from_str_radix(&c[i..i + 2], 16).unwrap() as f64 * 0.78 + 255. * 0.22).round() as u8; format!("#{:02x}{:02x}{:02x}", h(1), h(3), h(5)) }
fn linje(p: &[[f64; 2]]) -> String { p.iter().enumerate().map(|(i, q)| format!("{}{:.1} {:.1}", if i > 0 { "L" } else { "M" }, q[0], q[1])).collect() }

// ---- väggarna ----
/// golvets kant mot väggen och väggens överkant: lite ojämnt klippta, fasta i världen
fn kant(x: f64, y: f64) -> f64 { y + 3. * (x * 0.013).sin() + 2. * (x * 0.041).sin() }
fn vagg<'a>(ctx: C<'_, 'a, '_>, i: usize, [vx, hx]: [f64; 2]) -> S<'a> {
    let slut = v::V.vagg.get(i + 1).map_or(1e9, |x| x - 12.); let start = v::V.vagg[i] + if i > 0 { 12. } else { 0. };
    let (a, b) = (start.max(vx), slut.min(hx));
    if a >= b { return Svgr::empty(); }
    let farg = DAGAR[i].1;
    let n = ((b - a) / 40.).ceil() as usize;
    let x = |k: usize| a + (b - a) * k as f64 / n as f64;
    let mut p: Vec<[f64; 2]> = (0..=n).map(|k| [x(k), kant(x(k) + 500., VTOPP)]).collect(); p.extend((0..=n).rev().map(|k| [x(k), kant(x(k), GOLV)]));
    let d = linje(&p) + "Z";
    let mut prickar: Vec<S<'a>> = vec![]; let (mut y, mut rad) = (GOLV - 150., 0);
    while y > VTOPP + 40. { let mut x = (a / 240.).floor() * 240. + if rad % 2 == 1 { 120. } else { 0. }; while x < b { if x > start + 30. && x < slut - 30. { prickar.push(svgr!(<circle cx={x} cy={y} r="13" />)); } x += 240.; } y -= 200.; rad += 1; }
    // det vita kornet: en kakelbar bild, fast i världen
    let mut kornen: Vec<S<'a>> = vec![]; let mut kx = (a / 1024.).floor() * 1024.; while kx < b { for ky in [-1024., 0.] { kornen.push(bild(ctx, "vaggkorn.png", [kx, ky, 1024., 1024.])); } kx += 1024.; }
    let id = format!("vagg{i}");
    svgr!(<g><path d={d.clone()} fill={farg} /><g fill={ljus(farg)} opacity="0.6">{prickar}</g><clipPath id={id.clone()}><path d={d} /></clipPath><g clip-path={format!("url(#{id})")} opacity="0.3">{kornen}</g></g>)
}

// ---- veckoremsan (sången) ----
/// sju smala väggar bredvid varandra, måndag till söndag: de rullas ner en i taget, dagen som sjungs lyser och namnet skrivs på sitt ord
fn remsan<'a>(ctx: C<'_, 'a, '_>, t: f64, [vx, hx]: [f64; 2]) -> S<'a> {
    let Some(dagar) = v::remsa(t) else { return Svgr::empty() };
    let delar: Vec<S<'a>> = (0..7).map(|i| { let [rull, lyser, skrivet] = dagar[i]; if rull <= 0. { return Svgr::empty(); }
        let (m, farg) = (v::kol(i as f64), DAGAR[i].1);
        let (a, b) = ((m - KOL / 2. + 12.).max(vx), (m + KOL / 2. - 12.).min(hx));
        if a >= b { return Svgr::empty(); }
        let (topp, ned) = (RTOPP, RTOPP + (RGOLV - RTOPP) * rull);
        let n = ((b - a) / 40.).ceil() as usize; let x = |k: usize| a + (b - a) * k as f64 / n as f64;
        let mut p: Vec<[f64; 2]> = (0..=n).map(|k| [x(k), kant(x(k) + 500., topp)]).collect(); p.extend((0..=n).rev().map(|k| [x(k), kant(x(k), ned)]));
        let d = linje(&p) + "Z";
        let mut prickar: Vec<S<'a>> = vec![]; let (mut y, mut rad) = (RGOLV - 150., 0);
        while y > topp { for k in -1..=1 { let x = m + 240. * k as f64 + if rad % 2 == 1 { 0. } else { 120. }; if x > a + 30. && x < b - 30. && y < ned - 30. { prickar.push(svgr!(<circle cx={x} cy={y} r="13" />)); } } y -= 200.; rad += 1; }
        let mut kornen: Vec<S<'a>> = vec![]; let mut kx = (a / 1024.).floor() * 1024.; while kx < b { let mut ky = (topp / 1024.).floor() * 1024.; while ky < ned { kornen.push(bild(ctx, "vaggkorn.png", [kx, ky, 1024., 1024.])); ky += 1024.; } kx += 1024.; }
        let (id, idn) = (format!("remsa{i}"), format!("remsnamn{i}"));
        svgr!(<g><path d={d.clone()} fill={farg} /><path d={d.clone()} fill="#fff" opacity={0.16 * lyser} /><g fill={ljus(farg)} opacity="0.6">{prickar}</g>
            <clipPath id={id.clone()}><path d={d} /></clipPath><g clip-path={format!("url(#{id})")} opacity="0.3">{kornen}</g>
            <clipPath id={idn.clone()}><rect x={m - KOL / 2.} y={RCY - 760.} width={KOL * skrivet} height="220" /></clipPath>
            <g clip-path={format!("url(#{idn})")}><text x={m} y={RCY - 620.} text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="94" fill={PAPPER} filter="url(#krita)">{DAGAR[i].0}</text></g></g>) }).collect();
    svgr!(<g>{delar}</g>)
}

// ---- badet (skummet, dropparna som i 112) ----
fn tuss<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    const C5: [(f64, f64, f64); 5] = [(0., 0., 1.), (-0.8, 0.25, 0.7), (0.8, 0.2, 0.75), (-0.35, -0.55, 0.65), (0.4, -0.5, 0.6)];
    let ring: Vec<S<'a>> = C5.iter().map(|(a, b, q)| svgr!(<circle cx={x + a * r} cy={y + b * r} r={q * r + 0.07 * r + 1.} fill="#c4dfea" />)).collect();
    let vit: Vec<S<'a>> = C5.iter().map(|(a, b, q)| svgr!(<circle cx={x + a * r} cy={y + b * r} r={q * r} fill="#fff" />)).collect();
    svgr!(<g>{ring}{vit}</g>)
}
fn kantskum<'a>(t: f64, fram: bool) -> Vec<S<'a>> {
    (0..18).map(|i| { let q = i as f64; let (x, r) = (v::V.bad - 330. + 38.8 * q, 18. + 13. * (2.3 * q + if fram { 0. } else { 1.1 }).sin().abs());
        tuss(x + if fram { 0. } else { 17. }, KANT - if fram { 2. } else { 15. } - 0.3 * r + 2.5 * (2. * PI * 0.5 * (t + 0.23 * q)).sin(), r) }).collect()
}
/// droppar: (x, y, vx, vy, t0), faller med 1 100 px/s²
fn droppar<'a>(t: f64) -> Vec<S<'a>> {
    let b = v::V.bad; let mut l: Vec<[f64; 5]> = vec![];
    let r33 = T("33"); for i in -4..5 { let w = i as f64; l.push([b + 60. * w, KANT - 16., 60. * w, -350. + 22. * w.abs(), r33 + HOPPIN[0] + HOPPIN[1] - 0.12 + 0.012 * (w + 4.)]); }
    for (r, a, j) in PLASK { for i in 0..2 { if j == i || j == 2 { let ut = if i == 0 { 1. } else { -1. }; for k in 0..6 { let w = k as f64; l.push([b + ut * (200. + 8. * w), KANT - 18., ut * (20. + 48. * w), -360. + 34. * w - if j == 2 { 80. } else { 0. }, T(r) + a + 0.01 * w]); } } } }
    let ur = T("37s"); for i in 0..14 { let w = i as f64; let ut = if i % 2 == 0 { -1. } else { 1. }; l.push([b + 640. + ut * 190., 560. + 48. * (i % 5) as f64, ut * (150. + 26. * (i % 4) as f64), -170. - 34. * (i % 3) as f64, ur + 2.3 + 0.07 * w]); }
    l.iter().enumerate().filter_map(|(i, &[x, y, vx, vy, t0])| { let u = t - t0; let ny = y + vy * u + 550. * u * u; let nx = x + vx * u; let s = 1. + 0.3 * (i as f64 * 1.7).sin();
        (u > 0. && u < 1.2 && ny < MARK).then(|| svgr!(<path d="M0 -14 Q9 0 0 7 Q-9 0 0 -14Z" transform={format!("translate({nx:.1} {ny:.1}) scale({s:.2})")} fill="#9fd4ee" stroke="#fff" stroke-width="2.5" opacity={kl(0., 1., u / 0.06)} />)) }).collect()
}

// ---- filten ----
/// filten över älgen: från händerna ner till golvet, mjuka sidor, frans; klövarna sticker fram under den
fn filten<'a>(ctx: C<'_, 'a, '_>, x: f64, k: f64, z: f64) -> S<'a> {
    let (ty, by) = (filt_topp(k), 844.);
    let (b0, b1, by1) = (178., 268., by + 40.);
    let d = format!("M{} {} C{} {} {} {} {x} {} C{} {} {} {} {} {} C{} {} {} {} {} {by} Q{x} {} {} {by} C{} {} {} {} {} {}Z", x - b0, ty + 10., x - 110., ty - 14., x - 60., ty + 16., ty + 12., x + 60., ty + 16., x + 110., ty - 14., x + b0, ty + 10.,
        x + b0 + 40., ty + 50., x + b1, by - 90., x + b1, by + 22., x - b1, x - b1, by - 90., x - b0 - 40., ty + 50., x - b0, ty + 10.);
    let frans: String = (0..=26).map(|i| { let q = i as f64 / 13. - 1.; let (fx, fy) = (x + (b1 - 10.) * q, by + 11. * (1. - q * q) - 6.); format!("M{fx:.1} {fy:.1}l{:.1} 26", 2. * (i as f64 * 1.9).sin()) }).collect();
    let ran: Vec<S<'a>> = [-1., 1.].iter().map(|s| svgr!(<path d={format!("M{} {} L{} {} L{} {by1} L{} {by1}Z", x + s * 78., ty - 30., x + s * 122., ty - 30., x + s * 200., x + s * 128.)} fill="#A9CDEF" />)).collect();   // två ljusa ränder
    let kr = 3. / z + 4.5;
    svgr!(<g>
        <path d={frans.clone()} stroke="#fff" stroke-width={13. + 2. * kr} stroke-linecap="round" fill="none" /><path d={d.clone()} fill="#fff" stroke="#fff" stroke-width={2. * kr} stroke-linejoin="round" />
        <path d={frans} stroke="#7FB0E3" stroke-width="13" stroke-linecap="round" fill="none" />
        <clipPath id="filtform"><path d={d.clone()} /></clipPath>
        <g clip-path="url(#filtform)"><rect x={x - 300.} y={ty - 60.} width="600" height="400" fill="#74A9DF" />{ran}
            <g opacity="0.35">{bild(ctx, "vaggkorn.png", [x - 512., ty - 100., 1024., 1024.])}</g>
            <path d={format!("M{} {} q-30 60 -20 130 M{} {} q24 60 12 120 M{} {} q10 40 0 80", x - 110., ty + 40., x + 96., ty + 50., x + 6., ty + 80.)} stroke="#4E82BE" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.55" filter="url(#krita)" /></g>
        <path d={format!("M{} {} C{} {} {} {} {x} {} C{} {} {} {} {} {}", x - b0 + 4., ty + 24., x - 110., ty, x - 60., ty + 30., ty + 26., x + 60., ty + 30., x + 110., ty, x + b0 - 4., ty + 24.)} stroke="#A9CBEF" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.8" />
    </g>)
}

// ---- radions noter ----
/// tre noter som stiger ur radion, vickar och tonar bort, en ny var 0,9 s (som i 103)
fn noter<'a>(t: f64, [x, y]: [f64; 2], k: f64) -> Vec<S<'a>> {
    if k <= 0. { return vec![]; }
    (0..3).map(|j| { let i = (t / 0.9).floor() - j as f64; let u = (t - i * 0.9) / 2.7;
        let (nx, ny) = (x + 70. * (i * 1.7).sin() + 14. * (2. * PI * u).sin(), y - 170. * u); let op = k * kl(0., 1., u / 0.15) * (1. - kl(0., 1., (u - 0.6) / 0.4));
        let farg = ["#F2B53A", "#F07A5F", "#6CCBC3"][i.rem_euclid(3.) as usize];
        svgr!(<g transform={format!("translate({nx:.1} {ny:.1}) scale(1.15) rotate({:.1})", 12. * (3. * PI * u).sin())} opacity={op}>
            <path d="M-14 10 a12 9 -20 1 0 24 -6 a12 9 -20 1 0 -24 6 M8 4 L8 -44 Q20 -36 26 -22" fill="#fff" stroke="#fff" stroke-width="15" stroke-linejoin="round" stroke-linecap="round" />
            <path d="M-14 10 a12 9 -20 1 0 24 -6 a12 9 -20 1 0 -24 6" fill={farg} /><path d="M8 4 L8 -44 Q20 -36 26 -22" fill="none" stroke={farg} stroke-width="6" stroke-linecap="round" /></g>) }).collect()
}

// ---- färgburken ----
/// tisdagens färgburk med röd färg (Sanna 2026-12-26: "add paintbucket", sedan "more like colouring tub for preschool paint"): en låg, bred
/// plastburk med tjock kant, som förskolans färgburkar, ritad i kod som papperet och filten. (x, y) = bottnens mitt på golvet.
/// del 0 = hela burken med skugga; 1 och 2 = bara det som är framför penseln (allt nedanför mynningens mitt), ritat efter penseln och,
/// när älgen håller i penseln, efter älgen: borsten står nere i färgen och syns aldrig utanpå burken.
fn burken<'a>(ctx: C<'_, 'a, '_>, x: f64, y: f64, z: f64, del: usize) -> S<'a> {
    const KROPP: &str = "M-75 -100 L-62 -12 Q-60 0 -47 0 L47 0 Q60 0 62 -12 L75 -100 Z";
    const KANT: &str = "M-80 -104 L-80 -90 A80 20 0 0 0 80 -90 L80 -104 Z";   // den tjocka kanten runt mynningen
    const DROPPE: &str = "M-47 -97 C-48 -72 -44 -46 -34 -46 C-24 -46 -21 -72 -20 -97 Z";
    let kr = 3. / z + 2.;   // den vita kanten: 3 px i bild + 1 % av höjden
    let (form, fram) = (format!("burkform{del}"), format!("burkfram{del}"));
    let burk = svgr!(<g filter="url(#boil-v)">
        <g fill="#fff" stroke="#fff" stroke-width={2. * kr} stroke-linejoin="round"><path d={KROPP} /><path d={KANT} /><ellipse cx="0" cy="-104" rx="80" ry="20" /></g>
        <path d={KROPP} fill="#45B3AC" />
        <clipPath id={form.clone()}><path d={KROPP} /></clipPath>
        <g clip-path={format!("url(#{form})")}>
            <path d="M-54 -104 L-45 0 L-24 0 L-30 -104 Z" fill="#8FDCD4" opacity="0.7" />
            <path d="M38 -104 L33 0 L66 0 L80 -104 Z" fill="#2F938D" opacity="0.6" />
            <path d="M-80 -82 A80 20 0 0 0 80 -82" fill="none" stroke="#2F938D" stroke-width="7" opacity="0.55" />
            <g opacity="0.3">{bild(ctx, "vaggkorn.png", [-512., -600., 1024., 1024.])}</g>
        </g>
        <path d={KANT} fill="#6CCBC3" />
        <ellipse cx="0" cy="-104" rx="80" ry="20" fill="#9DE3DC" />
        <ellipse cx="0" cy="-103.5" rx="68" ry="14.5" fill="#2A827D" />
        <ellipse cx="0" cy="-102" rx="64" ry="12.5" fill="#E04A37" />
        <path d="M-44 -107 Q-10 -114 28 -110" fill="none" stroke="#F0735F" stroke-width="4.5" stroke-linecap="round" opacity="0.9" />
        <path d={DROPPE} fill="#E04A37" />
        <path d="M-41 -88 Q-42 -70 -38 -58" fill="none" stroke="#F0735F" stroke-width="3.5" stroke-linecap="round" opacity="0.8" />
    </g>);
    if del == 0 { return svgr!(<g>{skugga(x, y + 2., 98., 11.)}<g transform={format!("translate({x} {y})")}>{burk}</g></g>); }
    svgr!(<g transform={format!("translate({x} {y})")}><clipPath id={fram.clone()}><rect x="-130" y={-BURK_H + 2.} width="260" height="160" /></clipPath>
        <g clip-path={format!("url(#{fram})")}>{burk}</g></g>)
}

impl Filmen {
    #[allow(clippy::new_without_default)]
    pub fn new() -> Self {
        let (m, l): (Vec<_>, Vec<_>) = v::ljud().into_iter().partition(|x| x.get("ss").is_some());
        let musik: Vec<(Ljud, f32)> = ljud::las(&serde_json::to_string(&m).unwrap(), ROT).into_iter().zip(&m).map(|(l, x)| (l, x["ss"].as_f64().unwrap() as f32)).collect();
        assert_eq!(musik.len(), m.len(), "musiken saknas");
        Filmen { ljud: ljud::las(&serde_json::to_string(&l).unwrap(), ROT), musik }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf {
        let alla: Vec<Ljud> = self.ljud.iter().chain(self.musik.iter().map(|(l, _)| l)).map(|l| Ljud { namn: l.namn.clone(), fil: l.fil.clone(), ..*l }).collect();
        ljud::ljudmapp(&alla, ROT, "veckan115")
    }
}

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(*rader::LANGD as f32) }
    fn audio(&self) -> AudioMap<'_> {
        fn spar(l: &Ljud, ss: f32) -> AudioTrack<'_> { let (t0, t1) = (l.t0 + ljud::LJUD_SENT, l.t1.map(|e| e + ljud::LJUD_SENT));
            let r = match t1 { Some(e) => Second(t0)..Second(e), None => Second(t0)..fframes::AudioTimestamp::Eof };
            AudioTrack::new(&l.namn, r).volume(l.vol).fade_in(l.fin).fade_out(l.fut).offset(ss) }
        AudioMap::from(self.ljud.iter().map(|l| spar(l, 0.)).chain(self.musik.iter().map(|(l, ss)| spar(l, *ss))).collect::<Vec<_>>())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = (frame.seconds() as f64 * FPS as f64).round() / FPS as f64;
        let w = &*v::V; let k = v::kamera(t);
        let (z, b) = (k.z, 960. / k.z);
        let syn = |x: f64, br: f64| (x - k.x).abs() < b + br;   // syns saken (mitt x, halva bredden br)?
        let nar = |x: f64, br: f64, s: &dyn Fn() -> S<'a>| if syn(x, br) { s() } else { Svgr::empty() };
        let vaggar: Vec<S<'a>> = (0..7).map(|i| vagg(ctx, i, [k.x - b - 60., k.x + b + 60.])).collect();
        let remsa = remsan(ctx, t, [k.x - b - 60., k.x + b + 60.]);
        // golvet under väggarna (papperet före första väggen har inget golv)
        let namn = v::namnet(t).map(|(i, skrivet, op)| { let x = w.vagg[i] + 100.; svgr!(<g opacity={op}><clipPath id="skrivs"><rect x={x - 40.} y="-20" width={60. + 720. * skrivet} height="340" /></clipPath>
            <g clip-path="url(#skrivs)"><text x={x} y="235" font-family="Fredoka" font-weight="600" font-size="150" fill={PAPPER} filter="url(#krita)">{DAGAR[i].0}</text></g></g>) });

        let l = v::algen(t);
        let speglad = |x: f64, s: S<'a>| svgr!(<g transform={v::plats(x, MARK, true)}>{s}</g>);
        let ens = |id: &str, x: f64, sk: Sak, fri: [f64; 3]| speglad(x, ella::sak_ensam(ctx, id, sk, fri));
        let haller = |s: Sak| l.as_ref().is_some_and(|l| l.sak == s);

        // sakerna bakom älgen, dag för dag
        let mandag = nar(w.sack + 280., 400., &|| if t < T("04") + 3.9 && !haller(Sak::Ryggsack) { svgr!(<g>{skugga(w.sack + 295., 898., 92., 13.)}{ens("sack-golv", w.sack, Sak::Ryggsack, SACK_GOLV)}</g>) } else { Svgr::empty() });
        let kroken = nar(w.krok + 460., 600., &|| { let (x, y) = (w.krok + KNOPP[0], KNOPP[1]);
            svgr!(<g>{sak(ctx, "kladhangare.png", [986., 282.], [160., 123.], [x, y], 0.56)}{if v::hanger(t) { let r = [512. - KNOPP[0] / PLATTA, ella::FOTTER + (KNOPP[1] - MARK) / PLATTA, 0.]; ens("sack-krok", w.krok, Sak::Ryggsack, r) } else { Svgr::empty() }}</g>) });
        // måndagens kompisar vid krokarna: kaninen (som i sandlådan) och lammet (ludde::rita har sin egen vita kant och line boil)
        let kompis = |i: usize, q: Option<v::Kompis>, y: f64| match q { Some(q) if syn(q.x, 300.) => { let s = KOMPIS_S[i];
            if i == 0 { svgr!(<g transform={format!("translate({} {y}) scale({s}) translate(-512 -947)", q.x)} filter="url(#boil-k)">{kanel_grav::rita(ctx, &q.f, &q.p, None)}</g>) }
            else { let hojd = (-q.p.lyft / 220.).min(1.); svgr!(<g>{skugga(q.x, y - 16., 186. * (1. - 0.4 * hojd), 22.)}
                <g transform={format!("translate({} {y}) scale({s}) translate({} {})", q.x, ludde::VB.0 - 512., ludde::VB.1 - ludde::FOTTER)}>{ludde::rita(ctx, &q.f, &q.p, s * z, t, &ludde::Tillagg { sak: None })}</g></g>) } }, _ => Svgr::empty() };
        let kompisar = svgr!(<g>{kompis(0, v::kompis(0, t), KOMPIS[0][1])}{kompis(1, v::kompis(1, t), KOMPIS[1][1])}{kompis(0, v::sangkompis(0, t), SANG_Y)}{kompis(1, v::sangkompis(1, t), SANG_Y)}</g>);
        let tisdag = nar(w.mala + 400., 400., &|| { let (x, y) = (w.mala + HJARTA[0], HJARTA[1]); let [a, c, f] = v::malat(t);
            // papperet: ett vitt ark med tejp, ett förslag ritat i kod
            let ark = format!("M{} {} L{} {} L{} {} L{} {}Z", x - 152., y - 178., x + 156., y - 173., x + 150., y + 172., x - 157., y + 176.);
            let halv = |p: &[[f64; 2]]| if p.is_empty() { Svgr::empty() } else { svgr!(<path d={linje(p)} fill="none" stroke={FARG} stroke-width="19" stroke-linecap="round" stroke-linejoin="round" />) };
            let konturen: Vec<[f64; 2]> = (0..=80).map(|i| { let u = 2. * PI * i as f64 / 80.; let k = 5.4; [k * 16. * u.sin().powi(3), -k * (13. * u.cos() - 5. * (2. * u).cos() - 2. * (3. * u).cos() - (4. * u).cos()) - 8.] }).collect();
            svgr!(<g><path d={ark.clone()} transform="translate(5 8)" fill="#7a2f1e" opacity="0.22" /><path d={ark} fill="#FFFEFA" />
                <rect x={x - 40.} y={y - 200.} width="84" height="34" rx="4" transform={format!("rotate(-4 {x} {})", y - 180.)} fill="#F6DC94" opacity="0.92" />
                <g transform={format!("translate({x} {y})")}><g filter="url(#penselstreck)">
                    <clipPath id="hjartform"><path d={linje(&konturen) + "Z"} /></clipPath>
                    <g clip-path="url(#hjartform)">{if f.is_empty() { Svgr::empty() } else { svgr!(<path d={linje(&f)} fill="none" stroke="#E04A37" stroke-width="36" stroke-linecap="round" stroke-linejoin="round" />) }}</g>{halv(&a)}{halv(&c)}</g></g></g>) });
        let burk = |del: usize| nar(w.mala + BURK[0], 300., &|| burken(ctx, w.mala + BURK[0], BURK[1], z, del));
        let (hink, burk_fram, burk_over) = (burk(0), burk(1), if v::burk_over(t) { burk(2) } else { Svgr::empty() });
        let pensel = nar(w.mala + 300., 400., &|| if haller(Sak::Pensel) { Svgr::empty() } else { ens("pensel-burk", w.mala, Sak::Pensel, PENSEL_BURK) });
        let torsdag = nar(w.pall + 400., 500., &|| { const P: f64 = 0.44; let (x, y) = (w.pall + (512. - PANNKAKA[0]) * PLATTA + 50. - 195. * P, 862.);   // pallen speglad: det höga steget mot älgen
            let topp = |hx: f64, hy: f64| [x + (760. - hx) * P, y - (529. - hy) * P];
            let (hog, lag_) = (topp(565., 48.), topp(190., 262.));
            let at = t > T("25") + 4.0;   // efter närbilden ligger det en pannkaka mindre i traven
            let trave = sak(ctx, "pannkakor-trave.png", [727., 342.], [363., 330.], [lag_[0], lag_[1] - 4. + if at { 13. } else { 0. }], 0.2);
            svgr!(<g>{skugga(x + 185., y + 6., 215., 17.)}<g transform={format!("translate({} {y}) scale(-{P} {P}) translate(-20 -529)", x + 740. * P)}>{bild(ctx, "pall-tunn.png", [0., 0., 781., 551.])}</g>
                {sak(ctx, "tallrik.png", [992., 557.], [496., 270.], hog, 0.18)}{sak(ctx, "tallrik.png", [992., 557.], [496., 270.], lag_, 0.18)}
                <clipPath id="traven"><rect x={lag_[0] - 120.} y={lag_[1] - 120.} width="240" height="122" /></clipPath><g clip-path="url(#traven)">{trave}</g>
                {if t < T("23") + TAGEN { ens("pannkaka-tallrik", w.pall, Sak::Annan(&RULLE), *PANNKAKA) } else { Svgr::empty() }}</g>) });
        // fredagen: radion på pallen (spegelvänd, så att rattarna är mot älgen) och filten hopvikt på golvet bredvid
        let fredag = nar(w.filt + 500., 700., &|| { const P: f64 = 0.44; const R: f64 = 0.25; let [rx, _] = *RATT;
            let (x, y) = (w.filt + rx + 75. - 195. * P, 862.); let (hx, hy) = (x + 195. * P, y - 481. * P);   // pallens höga steg, mitten
            let (k, n) = (v::radion(t), v::radioslag(t)); let gung = 1. + 0.018 * k * (2. * PI * n).cos();
            svgr!(<g>{skugga(x + 162., y + 6., 190., 16.)}<g transform={format!("translate({} {y}) scale(-{P} {P}) translate(-20 -529)", x + 740. * P)}>{bild(ctx, "pall-tunn.png", [0., 0., 781., 551.])}</g>
                <g transform={format!("translate({hx} {}) scale({} {}) translate(-402 -652)", hy + 12., -R, R * gung)}>{bild(ctx, "radio.png", [0., 0., 804., 678.])}</g>{noter(t, [hx, hy - 165.], k * if crate::rader::rad_vid(t).id == "29" { 1. - kl(0., 1., (t - T("29") - 0.5) / 0.4) } else { 1. })}
                {if (T("30m")..T("31")).contains(&t) { Svgr::empty() } else { svgr!(<g>{skugga(w.filt + 760., 866., 190., 15.)}{sak(ctx, "yllefilt.png", [1024., 1024.], [512., 800.], [w.filt + 760., 862.], 0.36)}</g>) }}</g>) });
        let sandladan = nar(w.sand, 900., &|| svgr!(<g>{skugga(w.sand + LADX, LADTOPP + 646. * LADHOJD, 835., 15.)}<image href={ctx.get_image("sandlada-lag.png").expect("sandlådan").href()} x={w.sand + LADX - 820.} y={LADTOPP} width="1640" height={658. * LADHOJD} preserveAspectRatio="none" /></g>));
        let hog = |x: f64, br: f64| bild(ctx, "sandhog.png", [x - br / 2., SANDY + 43. - br * 0.24, br, br * 0.24]);
        let spade = nar(w.sand, 900., &|| if haller(Sak::Spade) { Svgr::empty() } else { svgr!(<g transform={v::plats(w.sand - 425., SANDY - 24., false)}>{ella::sak_ensam(ctx, "spade-hog", Sak::Spade, [600., 985., 7.])}</g>) });
        let kudden = nar(w.kudde, 500., &|| svgr!(<g>{skugga(w.kudde - 20., MARK + 2., 440., 20.)}{bild(ctx, "golvkudde.png", [w.kudde - 470., MARK + 6. - 900. * 681. / 1763., 900., 900. * 681. / 1763.])}</g>));
        let bada = syn(w.bad, 1200.);
        let karet = || sak(ctx, "badkar-bla-kran-tunn.png", [1044., 687.], [522., 660.], [w.bad, MARK - 6.], TS);
        let anka = || { let [x, y, vr] = v::ankan(t); svgr!(<g><clipPath id="ankvatten"><rect x={x - 200.} y="0" width="400" height={KANT + 8.} /></clipPath><g clip-path="url(#ankvatten)"><g transform={format!("translate({x} {y}) rotate({vr})")}>{sak(ctx, "badanka.png", [716., 661.], [370., 640.], [0., 0.], 0.2)}</g></g></g>) };

        // älgen, i en eller två omgångar
        let rita = |l: &Lage, del: Del| { let p = liv(&l.fp.0, &l.fp.1.bas, t); let p = ella::Pose { bas: p, ..l.fp.1.clone() };
            let ph = if l.prick { svgr!(<circle cx="566" cy="452" r="15" fill={FARG} />) } else if l.skum > 0. { let q = l.skum; svgr!(<g>{tuss(352., 176., 24. * q)}{tuss(452., 226., 20. * q)}{tuss(404., 196., 34. * q)}</g>) } else { Svgr::empty() };
            let g = svgr!(<g transform={v::plats(l.x, l.y, l.speg)} filter="url(#boil-a)">{ella::rita_del(ctx, &l.fp.0, &p, l.sak, del, ph)}</g>);
            match (l.klipp, del) { (Some(y), Del::UtanFram | Del::Allt) => svgr!(<g><clipPath id="vattnet"><rect x={l.x - 900.} y="-900" width="1800" height={y + 900.} /></clipPath><g clip-path="url(#vattnet)">{g}</g></g>), _ => g } };
        let (alg1, alg2) = match &l { Some(l) => { let [a, c] = v::delar(l); (rita(l, a.unwrap()), c.map_or(Svgr::empty(), |c| rita(l, c))) } None => (Svgr::empty(), Svgr::empty()) };
        let emellan = match &l {
            Some(l) if l.filt.is_some() => svgr!(<g filter="url(#boil-v)">{filten(ctx, l.x, l.filt.unwrap(), z)}</g>),
            _ if bada => svgr!(<g>{if t > T("33") + HOPPIN[0] + 1. && t < T("38") + 9. { anka() } else { Svgr::empty() }}{karet()}{kantskum(t, true)}</g>),
            _ => Svgr::empty() };
        let kaninen = nar(w.sand, 900., &|| match v::kaninen(t) { Some(q) => svgr!(<g><g transform={format!("translate({} {SANDY}) scale(0.7) translate(-512 -947)", w.sand + 180.)} filter="url(#boil-k)">{kanel_grav::rita(ctx, &q.f, &q.p, Some(&q.spade))}</g>{hog(w.sand + 210., 520.)}{korn(&q.korn)}</g>), None => Svgr::empty() });
        let hog2 = nar(w.sand, 900., &|| svgr!(<g>{hog(w.sand - 318., 330.)}{hog(w.sand - 463., 230.)}</g>));
        let kornen = l.as_ref().map(|l| korn(&v::korn(l))).unwrap_or_default();
        let marken: Vec<S<'a>> = v::marken(t).iter().map(|m| klistermarke::skiva_bild(t, m.x, m.y, m.d, m.t0, m.t1, DAGAR[m.i].1, m.tilt, m.gnistor, ctx.get_image(format!("marke-{}.png", m.i)).map(|im| (im, 1.)))).collect();
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                <filter id="krita" x="-5%" y="-50%" width="110%" height="200%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="4" result="n" />
                    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.1" result="m" />
                    <feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d" />
                    <feComposite in="d" in2="m" operator="in" />
                </filter>
                <filter id="penselstreck" filterUnits="userSpaceOnUse" x="-200" y="-200" width="400" height="400">
                    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="9" /><feDisplacementMap in="SourceGraphic" scale="7" />
                </filter>
                {boil("boil-a", z, t)}{boil("boil-k", z, t)}
                <filter id="boil-v" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={(t * 6.).floor() % 50. + 1.} /><feDisplacementMap in="SourceGraphic" scale={2.5 / z} /></filter>
            </defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            {ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}
            <g transform={format!("scale({z}) translate({:.2} {:.2})", b - k.x, 540. / z - k.y)}>
                {vaggar}{namn}{remsa}
                {kroken}{kompisar}{tisdag}{torsdag}{fredag}{mandag}{hink}{pensel}{burk_fram}
                {sandladan}{kudden}{spade}
                {if bada { svgr!(<g>{skugga(w.bad, MARK + 4., 330., 20.)}{kantskum(t, false)}</g>) } else { Svgr::empty() }}
                {alg1}{emellan}{alg2}{burk_over}
                {kornen}{kaninen}{hog2}
                {if bada { svgr!(<g>{droppar(t)}</g>) } else { Svgr::empty() }}
            </g>
            <text x="960" y="580" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="170" fill="#8A5E3F" filter="url(#krita)" opacity={v::titel(t)}>"Älgens vecka"</text>
            {marken}
            <rect width="1920" height="1080" fill="#22338C" opacity={0.26 * v::natt(t)} />
        </svg>)
    }
}
