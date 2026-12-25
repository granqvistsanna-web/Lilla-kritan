//! 109 Vad gör älgen? i fframes (grind 6, Kritans ord på papperet): benvitt papper, tunn marklinje, älgen gör nio saker och ett
//! klistermärke slås upp per ord. Bilden ritas här, i Rust: papperet, marklinjen och tuvorna, sakerna, älgen (kritan::ella),
//! kaninen (kanin.rs), kameran, titeln, märkena (kritan::klistermarke) och ljudet.
//! Rörelserna räknas också här: alg.rs (älgen, kameran, världen, ljudlistan), kaninen.rs och marken.rs, med tiderna ur
//! scener/papperet/rader.json. De är flyttade ur JS-scenen (scener/papperet/), som finns kvar som facit: `node exportera.mjs` sparar
//! dess tal i data/ och `cargo test --release` jämför varje bildruta med dem.
use crate::{alg, kanin, kaninen, marken, rader};
use fframes::{AudioMap, AudioTimestamp::Second, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::ljud::{self, Ljud};
use kritan::{ella, klistermarke};
use serde::{Deserialize, Serialize};

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
pub(crate) const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
pub(crate) const PAPPER: &str = "#FAF8F2";
const LINJE: &str = "#D9CDB6";   // marklinjen och tuvorna: ljus krita
const SAND: &str = "#E8C77E";

#[derive(Clone, Default, Deserialize, Serialize)] pub struct Kam { pub x: f64, pub y: f64, pub z: f64,
    /// arket: 0–1, hur långt kameran har glidit upp till det tomma papperet (rad 49–59)
    #[serde(default)] pub ark: Option<f64> }
#[derive(Clone, Default, Deserialize, Serialize)] pub struct Bit { pub x: f64, pub d: Vec<String> }
/// världens fasta delar (alg.js och kanin.js VARLD): marklinjens bitar, sakernas platser [x, y, bredd, höjd] och transformer
#[derive(Clone, Default, Deserialize, Serialize)] pub struct Varld { pub mark: Vec<Bit>, pub kana: String, pub gunga: String, pub gpl: String, pub halva: String, pub w: f64, pub apple: [f64; 4], pub lada: [f64; 4], pub kudde: [f64; 4], pub hog1: [f64; 4], pub hog2: [f64; 4] }
#[derive(Clone, Default, Deserialize, Serialize)] pub struct Alg { pub kam: Kam, pub fig: Option<String>, pub f: Option<ella::Ansikte>, pub p: Option<ella::Pose>, pub plats: Option<String>, pub tr: Option<String>, pub gunga: [String; 3],
    #[serde(rename = "rannaBak")] pub ranna_bak: bool, pub apple: bool, pub korn: Vec<[f64; 4]>, pub boil: [f64; 2],
    /// så långt (px i bild) klistermärkesarket är från sin plats (alg.js arkDy)
    #[serde(default)] pub ark: f64 }
#[derive(Clone, Default, Deserialize, Serialize)] pub struct Kanin { pub syns: bool, pub f: Option<kanin::Ansikte>, pub p: Option<kanin::Pose>, pub plats: Option<String>, pub tr: Option<String>, pub spade: Option<String>, pub korn: Vec<[f64; 4]>, pub hog2: Option<String>, pub boil: [f64; 2] }
/// ett klistermärke i bildrutan (index.html marken()): klistermarke(tid, { x, y, d, t0, t1, skiva, tilt, gnistor }) flyttat dy (arket sitter på papperet)
#[derive(Clone, Default, Deserialize, Serialize)] pub struct Marke { pub tid: f64, pub dy: f64, pub x: f64, pub y: f64, pub d: f64, pub t0: f64, pub t1: f64, pub ord: String, pub skiva: String, pub tilt: f64, pub gnistor: bool }
#[derive(Deserialize)] pub(crate) struct Ruta { pub(crate) alg: Alg, pub(crate) kanin: Kanin, titel: f64, marken: Vec<Marke> }
#[derive(Deserialize)] pub(crate) struct Lagen { varld: Varld, pub(crate) rutor: Vec<Ruta> }

pub struct Filmen { pub(crate) d: Lagen, ljud: Vec<Ljud>, musik: Vec<(Ljud, f32)> }

fn bild<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, [x, y, w, h]: [f64; 4]) -> Svgr<'a> {
    match ctx.get_image(namn) { Some(im) => svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} />), None => Svgr::empty() }
}
fn korn<'a>(l: &[[f64; 4]]) -> Vec<Svgr<'a>> {
    l.iter().map(|&[x, y, r, o]| svgr!(<circle cx={x} cy={y} r={r} fill={SAND} stroke="#FFFDF6" stroke-width="2" opacity={o} />)).collect()
}
pub(crate) fn krita<'a>() -> Svgr<'a> {
    svgr!(<filter id="krita" x="-5%" y="-50%" width="110%" height="200%">
        <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="4" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.1" result="m" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d" />
        <feComposite in="d" in2="m" operator="in" />
    </filter>)
}
/// line boil: 2,5 px i bild (skalan är redan delad med zoomen), ny brusbild 6 gånger/s
pub(crate) fn boil<'a>(id: &'static str, [skala, fro]: [f64; 2]) -> Svgr<'a> {
    svgr!(<filter id={id} filterUnits="userSpaceOnUse" x="-100" y="-100" width="2120" height="1280">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={fro} />
        <feDisplacementMap in="SourceGraphic" scale={skala} />
    </filter>)
}
/// märkets bildfil ur ordet: går → marke-gar.png
fn markesbild(ord: &str) -> String {
    format!("marke-{}.png", ord.chars().map(|c| match c { 'å' | 'ä' => 'a', 'ö' => 'o', c => c }).collect::<String>())
}

impl Filmen {
    pub fn new() -> Self {
        // varje bildruta räknas en gång här (ca 1 s), så att render_frame bara ritar
        let (hog1, hog2) = kaninen::hogar();
        let rutor = (0..(*rader::LANGD * FPS as f64).round() as usize).map(|i| {
            let t = i as f64 / FPS as f64; let (a, r) = (alg::alg(t), rader::rad_vid(t)); let s = t - r.t;
            Ruta { kanin: kaninen::kanin(t, &a.kam), titel: marken::titel(r, s), marken: marken::marken(r, s, t, a.ark), alg: a }
        }).collect();
        let d = Lagen { varld: Varld { hog1, hog2, ..alg::varld() }, rutor };
        // musikens bitar börjar inne i filen (ss), resten spelas från början
        let alla = alg::ljud();
        let (m, e): (Vec<_>, Vec<_>) = alla.into_iter().partition(|x| x.get("ss").is_some());
        let musik: Vec<(Ljud, f32)> = ljud::las(&serde_json::to_string(&m).unwrap(), ROT).into_iter().zip(&m).map(|(l, x)| (l, x["ss"].as_f64().unwrap() as f32)).collect();
        assert_eq!(musik.len(), m.len(), "musiken saknas");
        Filmen { d, ljud: ljud::las(&serde_json::to_string(&e).unwrap(), ROT), musik }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf {
        let alla: Vec<Ljud> = self.ljud.iter().chain(self.musik.iter().map(|(l, _)| l)).map(|l| Ljud { namn: l.namn.clone(), fil: l.fil.clone(), ..*l }).collect();
        ljud::ljudmapp(&alla, ROT, "ord109")
    }
    /// rutschkanans ena halva (stegen eller rännan): bilden klippt mellan x0 och x1
    fn halva<'a>(&'a self, ctx: &FFramesContext<'a, '_>, id: &'static str, x0: f64, x1: f64) -> Svgr<'a> {
        let Some(im) = ctx.get_image("rutschkana-gul-v2.png") else { return Svgr::empty() };
        svgr!(<g transform={self.d.varld.kana.clone()}>
            <clipPath id={id}><rect x={x0} y="0" width={x1 - x0} height="1158" /></clipPath>
            <g transform={self.d.varld.halva.clone()} clip-path={format!("url(#{id})")}><image href={im.href()} width="1863" height="1158" /></g>
        </g>)
    }
    /// gungställningen: ramen fast, repen och sitsen flyttas av gungans vinkel (transformerna ur riggsidan)
    fn gunga<'a>(&'a self, ctx: &FFramesContext<'a, '_>, delar: &[String; 3]) -> Svgr<'a> {
        let Some(im) = ctx.get_image("gungstallning.png") else { return Svgr::empty() };
        let stl = || svgr!(<image href={im.href()} width="1818" height="1187" />);
        let fasten: Vec<Svgr<'a>> = [489., 781., 1035., 1327.].iter().map(|x| svgr!(<rect x={x - 12.} y="169" width="24" height="20" fill="#fffdf5" />)).collect();
        let rorliga: Vec<Svgr<'a>> = ["rep-l", "rep-r", "sits"].iter().zip(delar).map(|(i, tr)| svgr!(<g transform={tr.clone()}><g clip-path={format!("url(#{i})")}><g filter="url(#smalkant)">{stl()}</g></g></g>)).collect();
        svgr!(<g transform={self.d.varld.gunga.clone()}>
            <filter id="smalkant" x="0" y="0" width="1" height="1"><feMorphology in="SourceAlpha" operator="erode" radius="12" result="a" /><feComposite in="SourceGraphic" in2="a" operator="in" /></filter>
            <clipPath id="rep-l"><rect x="459" y="170" width="60" height="631" /></clipPath>
            <clipPath id="rep-r"><rect x="751" y="170" width="60" height="631" /></clipPath>
            <clipPath id="sits"><rect x="419" y="800" width="430" height="210" /></clipPath>
            <clipPath id="ram"><path clip-rule="evenodd" d="M0 0H1818V1187H0Z M417 188H1400V1010H417Z" /></clipPath>
            <g transform={self.d.varld.gpl.clone()}><g clip-path="url(#ram)">{stl()}</g>{fasten}{rorliga}</g>
        </g>)
    }
    /// världen genom en kamera (mitt: bildens mitt i px). skuggor (bara de stående shortsen, staende.rs): skuggorna under sakerna, och pappersskuggan på saker och figurer
    pub(crate) fn varlden<'a>(&'a self, ctx: &FFramesContext<'a, '_>, r: &'a Ruta, kam: &Kam, mitt: [f64; 2], skuggor: Option<Svgr<'a>>) -> Svgr<'a> {
        let v = &self.d.varld;
        let (a, k) = (&r.alg, &r.kanin);
        let kast = |id: &str, s: Svgr<'a>| if skuggor.is_some() { svgr!(<g filter={format!("url(#{id})")}>{s}</g>) } else { s };
        // kameran: världens px, kam.x/y mitt i bild, z zoom
        let (z, b) = (kam.z, mitt[0] / kam.z);
        let kamera = format!("scale({z}) translate({:.2} {:.2})", b - kam.x, mitt[1] / z - kam.y);
        // marklinjen och tuvorna: bara bitarna nära kameran
        let mark: Vec<Svgr<'a>> = v.mark.iter().filter(|m| m.x + 1920. > kam.x - b - 60. && m.x < kam.x + b + 60.).map(|m| {
            let streck: Vec<Svgr<'a>> = m.d.iter().map(|d| svgr!(<path d={d.clone()} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />)).collect();
            svgr!(<g filter="url(#krita)">{streck}</g>) }).collect();
        let ranna = || self.halva(ctx, "rannan", 0., v.w);
        let algen = match (&a.fig, &a.f, &a.p, &a.plats, &a.tr) {
            (Some(fig), Some(f), Some(p), Some(plats), Some(tr)) => {
                let sak = match fig.as_str() { "apple" => ella::Sak::Apple, "spade" => ella::Sak::Spade, _ => ella::Sak::Ingen };
                svgr!(<g transform={plats.clone()} filter="url(#boil-a)"><g transform={tr.clone()}>{ella::rita(ctx, f, p, sak)}</g></g>) }
            _ => Svgr::empty() };
        let kaninen = match (k.syns, &k.f, &k.p, &k.plats, &k.tr) {
            (true, Some(f), Some(p), Some(plats), Some(tr)) => svgr!(<g transform={plats.clone()} filter="url(#boil-k)"><g transform={tr.clone()}>{kanin::rita(ctx, f, p, k.spade.as_deref())}</g></g>),
            _ => Svgr::empty() };
        let hog2 = k.hog2.as_ref().map(|tr| svgr!(<g transform={tr.clone()}>{bild(ctx, "sandhog.png", v.hog2)}</g>));
        let under = skuggor.clone();
        svgr!(<g transform={kamera}>
            {mark}
            {under}
            {a.apple.then(|| bild(ctx, "applet-rott-v3-tunn.png", v.apple))}
            {self.halva(ctx, "stegen", v.w - 1., 1863.)}
            {a.ranna_bak.then(ranna)}
            {kast("kast", self.gunga(ctx, &a.gunga))}
            {kast("kast", bild(ctx, "sandlada-lag.png", v.lada))}
            {kast("kast", bild(ctx, "golvkudde.png", v.kudde))}
            {kast("kastfig", algen)}
            {(!a.ranna_bak).then(ranna)}
            {korn(&a.korn)}
            {kast("kastfig", kaninen)}
            {bild(ctx, "sandhog.png", v.hog1)}
            {hog2}
            {korn(&k.korn)}
        </g>)
    }
}

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds((self.d.rutor.len() as f32 + 0.5) / FPS as f32) }
    fn audio(&self) -> AudioMap<'_> {
        fn spar(l: &Ljud, ss: f32) -> AudioTrack<'_> { let (t0, t1) = (l.t0 + ljud::LJUD_SENT, l.t1.map(|e| e + ljud::LJUD_SENT));
            let r = match t1 { Some(e) => Second(t0)..Second(e), None => Second(t0)..fframes::AudioTimestamp::Eof };
            AudioTrack::new(&l.namn, r).volume(l.vol).fade_in(l.fin).fade_out(l.fut).offset(ss) }
        AudioMap::from(self.ljud.iter().map(|l| spar(l, 0.)).chain(self.musik.iter().map(|(l, ss)| spar(l, *ss))).collect::<Vec<_>>())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let r = &self.d.rutor[((frame.seconds() as f64 * FPS as f64).round() as usize).min(self.d.rutor.len() - 1)];
        let (a, k) = (&r.alg, &r.kanin);
        let marken: Vec<Svgr<'a>> = r.marken.iter().map(|m| svgr!(<g transform={format!("translate(0 {:.1})", m.dy)}>
            {klistermarke::skiva_bild(m.tid, m.x, m.y, m.d, m.t0, m.t1, &m.skiva, m.tilt, m.gnistor, ctx.get_image(markesbild(&m.ord)).map(|im| (im, 0.98)))}</g>)).collect();
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                {krita()}
                {boil("boil-a", a.boil)}{boil("boil-k", k.boil)}
            </defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            {ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}
            {self.varlden(ctx, r, &a.kam, [960., 540.], None)}
            <text x="960" y="580" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="170" fill="#8A5E3F" filter="url(#krita)" opacity={r.titel}>"Vad gör älgen?"</text>
            {marken}
        </svg>)
    }
}
