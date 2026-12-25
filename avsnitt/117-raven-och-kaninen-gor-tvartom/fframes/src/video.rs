//! Rörelseprovet ritat: papperet, marklinjen, sakerna och figurerna. Talen kommer ur rorelser.rs.
use crate::rorelser::{self as r, *};
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::{kanel, ljud::{self, Ljud}, rigg::mix, v2};

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;
/// tiden (brusbilden) och kamerans zoom, som vita kanten och line boil räknas mot
#[derive(Clone, Copy)] struct Tz { t: f64, z: f64 }

fn bild<'a>(ctx: C<'_, 'a, '_>, fil: &str, w: f64, h: f64) -> S<'a> { let im = ctx.get_image(fil).unwrap_or_else(|| panic!("bilden saknas: {fil}")); svgr!(<image href={im.href()} width={w} height={h} preserveAspectRatio="none" />) }
/// något i egna px med transformen tr till världen (skalan s), med line boil och vit kant
fn ram<'a>(id: &str, tr: String, s: f64, k: Tz, w: f64, h: f64, inne: S<'a>) -> S<'a> {
    svgr!(<g transform={tr}><g transform="translate(-160 -160)">{v2::ram(id, (-160., -160., w + 320., h + 320.), s * k.z, k.t, inne)}</g></g>)
}
/// saken med mitten nertill i (x, y), bredden w, vriden v kring mitten nertill och tryckt sy på höjden
#[allow(clippy::too_many_arguments)]
fn sak<'a>(ctx: C<'_, 'a, '_>, id: &str, fil: &str, (bw, bh): (f64, f64), [x, y]: P2, w: f64, v: f64, sy: f64, k: Tz) -> S<'a> {
    let s = w / bw; ram(id, format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({s:.4} {:.4}) translate({} {})", s * sy, -bw / 2., -bh), s, k, bw, bh, bild(ctx, fil, bw, bh))
}
fn skugga<'a>(x: f64, y: f64, rx: f64, o: f64) -> S<'a> { svgr!(<ellipse cx={x} cy={y} rx={rx} ry={(rx * 0.11).clamp(10., 26.)} fill="#000" opacity={o} />) }

/// Figuren. fram: en gång till framför saken den håller i, utan svans, så att tassen ligger på saken och svansen bakom
fn figur<'a>(ctx: C<'_, 'a, '_>, q: &Fig, folj: &kanel::Ny, k: Tz, fram: bool) -> S<'a> {
    let mut p = q.p.clone();
    if fram { p.ovrigt.insert("utanSvans".into(), 1.into()); }
    let vb = v2::VB;
    let inne = if q.rav { v2::rita_med("raven-rut", ctx, &q.f, &p, K * k.z, k.t, vb, &Default::default()).expect("räven") } else {
        let ny = kanel::Ny { boj_ora: folj.boj_ora, boj_svans: folj.boj_svans };
        kanel::rita_ny(ctx, &q.f, &p, K * k.z, k.t, &kanel::Tillagg { lagg: &|_| Svgr::empty(), byt_ben: [false; 2] }, &kanel::Ritning { vb, gang: true, ..Default::default() }, &ny) };
    let hojd = (-p.lyft / 220.).clamp(0., 1.);
    svgr!(<g>{if fram { Svgr::empty() } else { skugga(q.x, q.y - 16., 300. * K * (1. - 0.4 * hojd), 0.1) }}
        <g transform={format!("translate({:.2} {:.2}) scale({K}) translate({} {})", q.x, q.y, vb.0 - 512., vb.1 - q.fot())}>{inne}</g></g>)
}

const MOSSINNE: &str = "#1d5230";
/// Mössan i egna px (934 × 704): hålens mörka insida, mössan, och öronen som kommer upp ur hålen (klippta mot hålets nedre kant)
fn mossa<'a>(ctx: C<'_, 'a, '_>, m: &Mossa, k: Tz) -> S<'a> {
    let s = m.w / 934.;
    let hal = [(231., 315., 1., 362., 275., "rut-ear-l.png"), (705., 315., -1., 654., 275., "rut-ear-r.png")];
    let inne: Vec<S<'a>> = hal.iter().map(|(x, y, sg, ..)| svgr!(<ellipse cx={*x} cy={*y} rx="92" ry="40" transform={format!("rotate({} {x} {y})", -28. * sg)} fill={MOSSINNE} />)).collect();
    let oron: Vec<S<'a>> = hal.iter().enumerate().filter(|(i, _)| m.ora[*i] > 0.01).map(|(i, (x, y, sg, rx, ry, fil))| {
        let (id, url) = (format!("hal{i}"), format!("url(#hal{i})"));
        // ner i hålet längs örat: vinkelrätt mot hålets långa axel
        let v = (-28f64 * sg).to_radians(); let ner = 330. * (1. - m.ora[i]);
        svgr!(<g><clipPath id={id}><path transform={format!("translate({x} {y}) rotate({})", -28. * sg)} d="M-600 -900 H600 L122 -34 V0 A122 42 0 0 1 -122 0 V-34Z" /></clipPath>
            <g clip-path={url}><g transform={format!("translate({:.1} {:.1}) rotate({:.1}) scale(1.62) translate({} {})", x - v.sin() * ner, y + v.cos() * ner, 6. * sg, -rx, -ry)}>{bild(ctx, fil, 1024., 1024.)}</g></g></g>) }).collect();
    ram("mossan", format!("translate({:.2} {:.2}) rotate({:.2}) scale({s:.4}) translate(-467 -704)", m.m[0], m.m[1], m.v), s, k, 934., 704., svgr!(<g>{inne}{bild(ctx, "mossa-oronhal-rund.png", 934., 704.)}{oron}</g>))
}

// kistan: 460 px bred, bildens 732 × 600; kroppens överkant på y 257 i bilden
const KS: f64 = 460. / 732.; const KX: f64 = 960.; const KANT: f64 = MARK - (600. - 259.) * KS;
/// Locket (o 0 stängt, 1 öppet) vrids kring gångjärnet där bak: framsidan blir lägre och åker upp, och insidan växer fram bakom kistan
fn kista<'a>(ctx: C<'_, 'a, '_>, o: f64, m: &Mossa, k: Tz) -> Vec<S<'a>> {
    let v = o * std::f64::consts::FRAC_PI_2; let (sn, cs) = (v.sin().max(0.), v.cos().max(0.));
    let hojd = 150. * sn;   // lockets framkant över kistans kant
    let mut l = vec![skugga(KX, MARK - 4., 225., 0.09)];
    if sn > 0.01 { l.push(svgr!(<g><g transform={format!("translate({KX} {KANT}) scale({:.4} {:.4}) translate(-366 -260)", KS * 0.96, 150. / 247. * sn)}><g filter="url(#mork)">{bild(ctx, "kista-lock.png", 732., 600.)}</g></g>
        <rect x={KX - 211.} y={KANT - 26. * sn} width="422" height={26. * sn + 20.} rx="10" fill="#2f5674" /></g>)); l.push(mossa(ctx, m, k)); }
    l.push(sak(ctx, "kropp", "kista-kropp.png", (732., 600.), [KX, MARK], 460., 0., 1., k));
    if cs > 0.03 { let sy = KS * cs; l.push(ram("lock", format!("translate({KX} {:.2}) scale({KS:.4} {sy:.4}) translate(-366 -260)", KANT - hojd), KS, k, 732., 600., bild(ctx, "kista-lock.png", 732., 600.))); }
    l
}

const VS: f64 = 900. / 3109.;
/// vagnen med vänsterkanten i x; vag: hur långt den rullat (hjulen snurrar)
fn vagn<'a>(ctx: C<'_, 'a, '_>, [x, vag]: P2, k: Tz) -> Vec<S<'a>> {
    let topp = MARK + 12. - 935. * VS;
    let hjul: Vec<S<'a>> = [(1369.5, 686.5, "hjul-fram.png"), (430.5, 688.5, "hjul-bak.png")].iter().map(|(hx, hy, fil)|
        svgr!(<g transform={format!("translate({hx} {hy}) rotate({:.2}) translate(-204.5 -204.5)", (vag / (202. * VS)).to_degrees())}>{bild(ctx, fil, 409., 409.)}</g>)).collect();
    vec![skugga(x + 250., MARK + 6., 250., 0.09), klossbild(ctx, "k1", false, Kloss { m: [x + 170., 695.], v: 0. }, 150., k), klossbild(ctx, "k2", true, Kloss { m: [x + 335., 702.], v: 0. }, 150., k),
        ram("vagnen", format!("translate({x:.2} {topp:.2}) scale({VS:.4})"), VS, k, 1865., 935., svgr!(<g>{bild(ctx, "vagn.png", 1865., 935.)}{hjul}</g>))]
}
/// klossen kring sin mitt
fn klossbild<'a>(ctx: C<'_, 'a, '_>, id: &str, tre: bool, b: Kloss, w: f64, k: Tz) -> S<'a> {
    let (bw, bh, fil) = if tre { (411., 380., "kloss-trekant.png") } else { (391., 393., "kloss-fyrkant.png") };
    let s = w / bw; ram(id, format!("translate({:.2} {:.2}) rotate({:.2}) scale({s:.4}) translate({} {})", b.m[0], b.m[1], b.v, -bw / 2., -bh / 2.), s, k, bw, bh, bild(ctx, fil, bw, bh))
}

fn klippet<'a>(ctx: C<'_, 'a, '_>, n: usize, s: f64, k: Tz) -> Vec<S<'a>> {
    let c = r::scen(n, s);
    let folj = kanel::folj(&|u| { let g = r::scen(n, u).kan; (g.f.clone(), g.p.clone(), [(g.x - c.kan.x) / K, (g.y - c.kan.y) / K]) }, s);
    let fig = |q: &Fig, fram: bool| figur(ctx, q, &folj, k, fram);
    let mut l = vec![];
    match n {
        0 => { l.push(fig(&c.rav, false)); l.push(fig(&c.kan, false)); }
        1 => { l.push(fig(&c.rav, false)); l.push(fig(&c.kan, false)); l.extend(kista(ctx, c.s.lock, &c.s.mossa.unwrap(), k)); if c.rav.p.bada > 0.02 { l.push(fig(&c.rav, true)); } if c.kan.p.bada > 0.02 { l.push(fig(&c.kan, true)); } }
        2 => { l.push(fig(&c.rav, false)); l.push(fig(&c.kan, false)); let m = c.s.mossa.unwrap();
            let sk = r::e(s, 1.95, 2.15) * (1. - r::e(s, 7.28, 7.34));   // mjuk skugga i pannan under kanten
            if sk > 0. { l.push(svgr!(<path transform={format!("translate({:.2} {:.2}) rotate({:.2}) scale({:.4}) translate(-467 -704)", m.m[0], m.m[1], m.v, m.w / 934.)} d="M70 640 Q467 800 864 640 V600 H70Z" fill="#7a2f0a" opacity={0.22 * sk} />)); }
            l.push(mossa(ctx, &m, k)); if s < 0.95 { l.push(fig(&c.rav, true)); } if s > 7.2 { l.push(fig(&c.kan, true)); } }
        3 => {
            let v = c.s.vagn.unwrap(); l.push(fig(&c.kan, false)); l.extend(vagn(ctx, v, k));
            let (a, b) = ([v[0] + 536., 846.], [c.rav.x - 295. + 4. * c.rav.p.luta, 690. + K * c.rav.p.lyft]);
            let d = format!("M{:.1} {} Q{:.1} {:.1} {:.1} {:.1}", a[0], a[1], (a[0] + b[0]) / 2., mix((a[1] + b[1]) / 2. + 95., (a[1] + b[1]) / 2. + 4., c.s.snore), b[0], b[1]);
            l.push(svgr!(<g fill="none" stroke-linecap="round"><path d={d.clone()} stroke="#fff" stroke-width="17" /><path d={d} stroke="#E9A93A" stroke-width="10" /></g>));
            l.push(fig(&c.rav, false)); if c.kan.p.bada > 0.02 { l.push(fig(&c.kan, true)); }
        }
        4..=6 => {
            l.push(fig(&c.rav, false)); l.push(fig(&c.kan, false));
            for (i, b) in c.s.klossar.iter().enumerate() { let tre = n == 6 || i == 2;
                if n != 6 { let h = (MARK - 105. - b.m[1]).max(0.); l.push(skugga(b.m[0], MARK - 4., 100., 0.09 * (1. - h / 90.).max(0.))); }
                l.push(klossbild(ctx, &format!("kloss{i}"), tre, *b, if tre { 205. } else { 210. }, k)); }
            if n != 5 { l.push(fig(&c.rav, true)); } if n != 4 && c.kan.p.bada > 0.02 { l.push(fig(&c.kan, true)); }
        }
        _ => {
            l.push(skugga(680., MARK + 20., 470., 0.09)); l.push(sak(ctx, "kudde", "golvkudde.png", (1763., 681.), [680., MARK + 25.], 980., 0., 1. - c.s.kudde, k));
            let mut q = c.rav.clone();
            if c.s.sov > 0.5 { q.p = kritan::rigg::Pose::default(); q.p.ovrigt.insert("sovbild".into(), 1.into()); q.p.ovrigt.insert("sovS".into(), serde_json::json!(c.s.sov_s)); if c.s.zt > 0. { q.p.ovrigt.insert("zt".into(), c.s.zt.into()); q.p.ovrigt.insert("zut".into(), (1. - e(s, 6.6, 7.)).into()); } }
            l.push(fig(&q, false)); l.push(fig(&c.kan, false));
        }
    }
    l
}

pub struct Filmen { ljud: Vec<Ljud> }
impl Filmen {
    pub fn new() -> Self { Filmen { ljud: vec![] } }   // provet är tyst: ljuden väljs vid grind 4
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "ord117") }
}
impl Default for Filmen { fn default() -> Self { Self::new() } }

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(KLIPP.iter().map(|k| k.1).sum::<f64>() as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = ((frame.seconds() as f64 * FPS as f64).round() + 0.01) / FPS as f64;
        let (n, s) = r::klipp(t); let [cx, cy, z] = KLIPP[n].2;
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs><filter id="mork" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.8 0 0 0 0 0 0.8 0 0 0 0 0 0.8 0 0 0 0 0 1 0" /></filter></defs>
            <rect width="1920" height="1080" fill="#FAF8F2" />{bild_papper(ctx)}
            <g transform={format!("scale({z}) translate({:.2} {:.2})", 960. / z - cx, 540. / z - cy)}>
{vaggen(ctx)}{klippet(ctx, n, s, Tz { t, z })}</g>
            <text x="60" y="96" font-family="Fredoka" font-weight="600" font-size="44" fill="#fff">{KLIPP[n].0}</text>
        </svg>)
    }
}
/// Väggen (vaggen.py) och golvlisten: väggen slutar bakom figurernas fötter, golvet är det benvita papperet
fn vaggen<'a>(ctx: C<'_, 'a, '_>) -> S<'a> {
    svgr!(<g><g transform="translate(-340 -436)">{bild(ctx, "vagg-teal.png", 2600., 1300.)}</g>
        <path d="M-340 856 C200 853 700 858 1200 855 S1900 857 2260 855 V880 C1700 882 1100 878 600 881 S0 879 -340 881Z" fill="#F1E8D8" />
        <path d="M-340 881 C0 879 100 884 600 881 S1700 882 2260 880" fill="none" stroke="#D9CDB6" stroke-width="4" /></g>)
}
fn bild_papper<'a>(ctx: C<'_, 'a, '_>) -> S<'a> { match ctx.get_image("papper-textur.png") { Some(im) => svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />), None => Svgr::empty() } }
