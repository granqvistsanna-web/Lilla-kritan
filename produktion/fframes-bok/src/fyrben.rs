//! Små djur på fyra ben (verktyg/djur_rund.py-riggarna, assets/rekvisita/<n>-fyra/), rad för rad efter 099:s
//! scener/boken/smadjur.js: färgen byts med nyansen (farga), duken 1200 × 1100 ritas om ur ställningen (satt) med vit kant
//! runt (vitKant 16), och sovbilden (cut/<n>-sover.png, egen basfärg, kinderna ritas om, vitKant 14) visas i stället (sov).
//! Duken ritas som SVG och renderas till en bild; den vita kanten är samma bild 16 gånger runt, färgad #FFFDF6, under bilden.
//! Färgerna räknas här (farga porterad), inga omfärgade bilder behövs i media/: riggen och bilderna läses ur assets/ som i JS.
//! Provet: prov/fyrben/ (facit.mjs ritar duken i JS, `cargo run --release -- frame …` i Rust, jamfor.py jämför).
//!
//! Så används den i ett avsnitt (099: fem små dinor på kort, boken.js rad 111 och 428–440):
//! ```ignore
//! // en gång, när scenen byggs (FARG = ['#2FB5A8', …], blek = 30 % mot vitt, den rosa får kinderna #E0607A)
//! let sma: Vec<Fyrben> = FARG.iter().map(|f| Fyrben::ny("../../../assets/rekvisita", "dino", 0.135, Some(&blek(f)),
//!     (*f == "#F28DB2").then_some("#E0607A"))).collect();
//! // kortet: Geometry::plane(w, h).translate(dx, dy, 0) med [w, h, dx, dy] = d.kort(), urklippsmaterial (alfa 0,5, Lambert),
//! // kontaktskuggan (D.sk) Geometry::plane(d.bredd * 1.05, h * 0.32) liggande som barn till kortet, y 0,0012.
//! // sovkortet: [w, h, dx, dy] = d.sov_kort() med textur d.sov_bild(ctx) (samma bild varje gång, räknas en gång).
//! // varje bildruta (D.satt / D.sov / D.m.scale / D.sk):
//! let st = Stall { hoger, oga, mun, hg, ned, ben, svans, ligg, ..Default::default() };
//! scen[kort].position = vec3(x, SIDA + y - d.sjunk(ligg), z);
//! scen[kort].scale = vec3(if hoger { -1. } else { 1. } * vaxt * (1. - 0.05 * str), vaxt * (andas + 0.1 * str), 1.);
//! if let Some(im) = d.bild(ctx, &st) { let t = Arc::new(Texture::from_image(&im)); /* map (+ djupmaterialets map) = t */ }
//! scen[skugga].visible = !inne && z > 0.1 && y < 0.03; scen[skugga].position.y = 0.0012 - y;
//! // sover: kortet döljs, sovkortet på (x, SIDA + y, z) med skala (1 + (a - 1) * 0.4, a, 1), a = andningen
//! ```
use fframes::media::{ImageData, rendered_image};
use fframes::{FFramesContext, Svgr};
use std::sync::OnceLock;

/// dukens storlek och riggens origo på duken (fötterna på y = 960 i riggen, luft för öronen och svansen)
pub const W: f64 = 1200.;
pub const H: f64 = 1100.;
pub const OX: f64 = 88.;
pub const OY: f64 = 110.;
/// smadjur.js bas: färgen bilderna är målade i, om riggen inte säger något annat
pub const BAS: &str = "#5CD3D0";
/// sovbildens basfärg (cut/<n>-sover.png)
pub const SOV_BAS: &str = "#6AD6D2";
const M: &str = "#2B2523";
const MUN: &str = "#2B1D1D";
const KANT: &str = "#FFFDF6";
/// sovbildens kinder [x, y, rx, ry] (smadjur.js)
const SOV_KINDER: [[f64; 4]; 2] = [[158., 843., 40., 32.], [452., 737., 41., 34.]];

#[derive(Clone, Copy, Default, PartialEq, Debug)]
pub enum Oga { #[default] Oppen, Stor, Glad, Blund }
#[derive(Clone, Copy, Default, PartialEq, Debug)]
pub enum Mun { #[default] Le, O, Gap }

/// satt(p, st): ställningen. hoger: vänd åt höger (kortet speglas av avsnittet, här flyttas bara ögats glans),
/// hg: huvudets vinkel i grader, ned: huvudet ner i px, ben: [ben-1 och ben-4, ben-2 och ben-3] lyfts 26 px per 1,
/// svans: grader, oron: grader, ligg 0–1: benen in under kroppen och huvudet 18 px ner
#[derive(Clone, Copy, Default, Debug)]
pub struct Stall { pub hoger: bool, pub oga: Oga, pub mun: Mun, pub hg: f64, pub ned: f64, pub ben: [f64; 2], pub svans: f64, pub oron: [f64; 2], pub ligg: f64 }

struct Del { namn: String, bild: ImageData<'static>, w: f64, h: f64, vrid: [f64; 2] }

pub struct Fyrben {
    lager: Vec<Del>,
    oga: Vec<[f64; 3]>,
    mun: [f64; 3],
    kinder: Vec<[f64; 3]>,
    kind: String,
    nos: Option<([f64; 3], String)>,
    sov: Option<(ImageData<'static>, f64, f64)>,
    sov_kind: Option<String>,
    sov_klar: OnceLock<Option<ImageData<'static>>>,
    /// meter per riggpixel
    pub s: f64,
    /// figurens bredd i meter (kontaktskuggan är 1,05 × den)
    pub bredd: f64,
    /// figurens höjd i meter (h i smadjur, kontaktskuggan är 0,32 × den djup)
    pub h: f64,
    /// alla lagers mitt i x (riggpixlar)
    pub mitt: f64,
    /// huvudets topp i meter från fotens mitt, vänd åt vänster
    pub hatt: [f64; 2],
    /// benens längd i meter: så mycket sjunker den när den ligger
    pub ben_h: f64,
    /// hur långt kortet sjunker när den ligger helt (ligg 1): magen vilar på marken
    pub sjunk_max: f64,
    /// sovkortets bredd i meter (sovBredd)
    pub sov_bredd: f64,
}

// ---- färgen (smadjur.js hsl, rgb, farga) ----
fn hsl(r: f64, g: f64, b: f64) -> [f64; 3] {
    let (r, g, b) = (r / 255., g / 255., b / 255.);
    let (mx, mn) = (r.max(g).max(b), r.min(g).min(b));
    let (l, d) = ((mx + mn) / 2., mx - mn);
    let (mut h, mut s) = (0., 0.);
    if d != 0. {
        s = d / (1. - (2. * l - 1.).abs());
        h = if mx == r { ((g - b) / d) % 6. } else if mx == g { (b - r) / d + 2. } else { (r - g) / d + 4. };
        h *= 60.;
        if h < 0. { h += 360.; }
    }
    [h, s, l]
}
fn rgb(h: f64, s: f64, l: f64) -> [f64; 3] {
    let c = (1. - (2. * l - 1.).abs()) * s;
    let x = c * (1. - ((h / 60.) % 2. - 1.).abs());
    let m = l - c / 2.;
    let [r, g, b] = if h < 60. { [c, x, 0.] } else if h < 120. { [x, c, 0.] } else if h < 180. { [0., c, x] } else if h < 240. { [0., x, c] } else if h < 300. { [x, 0., c] } else { [c, 0., x] };
    [(r + m) * 255., (g + m) * 255., (b + m) * 255.]
}
fn hex(h: &str) -> [f64; 3] { [1, 3, 5].map(|i| u8::from_str_radix(&h[i..i + 2], 16).unwrap_or(0) as f64) }
/// Uint8ClampedArray: kläms till 0–255 och avrundas till jämnt vid ,5
fn u8c(x: f64) -> u8 { x.clamp(0., 255.).round_ties_even() as u8 }

/// Bilden som duken har den: förmultiplicerad (som Chromes duk och fframes bilder), färgen bytt som farga().
/// getImageData ger tillbaka färgen ur den förmultiplicerade (avrundad), och putImageData multiplicerar igen.
fn farga(rgba: &[u8], farg: Option<&str>, bas: &str) -> Vec<u8> {
    let pre = |c: u8, a: u8| ((c as u32 * a as u32 + 127) / 255) as u8;
    let mut ut: Vec<u8> = rgba.chunks(4).flat_map(|p| [pre(p[0], p[3]), pre(p[1], p[3]), pre(p[2], p[3]), p[3]]).collect();
    let Some(farg) = farg.filter(|f| !f.eq_ignore_ascii_case(bas)) else { return ut };
    let (b, m) = (hsl(hex(bas)[0], hex(bas)[1], hex(bas)[2]), { let c = hex(farg); hsl(c[0], c[1], c[2]) });
    for p in ut.chunks_mut(4) {
        let a = p[3];
        if a < 10 { continue; }
        let un = |c: u8| if a == 255 { c } else { ((c as u32 * 255 + a as u32 / 2) / a as u32).min(255) as u8 };
        let [h, s, l] = hsl(un(p[0]) as f64, un(p[1]) as f64, un(p[2]) as f64);
        if s < 0.18 || l < 0.3 || (((h - b[0] + 540.) % 360.) - 180.).abs() > 48. { continue; }
        let n = rgb(m[0], (s * m[1] / b[1]).min(1.), (l + (m[2] - b[2])).clamp(0., 0.97));
        for k in 0..3 { p[k] = pre(u8c(n[k]), a); }
    }
    ut
}

/// ruta(): det som syns (alfa > 128), [x0, x1, y0, y1]
fn ruta(rgba: &[u8], w: usize) -> [f64; 4] {
    let (mut x0, mut x1, mut y0, mut y1) = (usize::MAX, 0, usize::MAX, 0);
    for (i, p) in rgba.chunks(4).enumerate() {
        if p[3] > 128 { let (u, y) = (i % w, i / w); x0 = x0.min(u); x1 = x1.max(u); y0 = y0.min(y); y1 = y1.max(y); }
    }
    [x0 as f64, x1 as f64, y0 as f64, y1 as f64]
}

fn las(fil: &str) -> image::RgbaImage { image::open(fil).unwrap_or_else(|e| panic!("{fil}: {e}")).to_rgba8() }
fn f1(x: f64) -> String { format!("{:.4}", x) }
fn tal(v: &serde_json::Value) -> Vec<f64> { v.as_array().map(|a| a.iter().filter_map(|x| x.as_f64()).collect()).unwrap_or_default() }

/// kinderna: radiell toning AA → 66 (vid 0,6) → 00 i kindens färg, i en ellips r × 0,78 r (eller rx × ry)
fn kind<'a>(id: String, x: f64, y: f64, r: f64, rx: f64, ry: f64, farg: &str) -> Svgr<'a> {
    let url = format!("url(#{id})");
    fframes::svgr!(<g>
        <defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={x} cy={y} fx={x} fy={y} r={r}>
            <stop offset="0" stop-color={farg.to_string()} stop-opacity={0xAA as f64 / 255.} />
            <stop offset="0.6" stop-color={farg.to_string()} stop-opacity={0x66 as f64 / 255.} />
            <stop offset="1" stop-color={farg.to_string()} stop-opacity="0" />
        </radialGradient></defs>
        <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={url} />
    </g>)
}

/// vitKant(c, r): bilden 16 gånger runt i r px, färgad KANT, under bilden. `bild` är duken utan kant (w × h).
fn vit_kant(ctx: &FFramesContext<'_, '_>, bild: &ImageData<'static>, w: f64, h: f64, r: f64) -> Option<ImageData<'static>> {
    let kopior: Vec<Svgr> = (0..16).map(|i| {
        let v = i as f64 * std::f64::consts::PI / 8.;
        fframes::svgr!(<image href={bild.href()} width={w} height={h} transform={format!("translate({} {})", f1(r * v.cos()), f1(r * v.sin()))} />)
    }).collect();
    ctx.render_svgr(fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("0 0 {w} {h}")} width={w} height={h}>
        <defs><filter id="fyrben-kant" filterUnits="userSpaceOnUse" x="0" y="0" width={w} height={h} color-interpolation-filters="sRGB">
            <feFlood flood-color={KANT} /><feComposite in2="SourceGraphic" operator="in" />
        </filter></defs>
        <g filter="url(#fyrben-kant)">{kopior}</g>
        <image href={bild.href()} width={w} height={h} />
    </svg>), w as u32, h as u32)
}

impl Fyrben {
    /// smadjur(scen, n, h, KSKUGGA, { farg, kind }): riggen ur `<rekvisita>/<n>-fyra/<n>-rigg.json`, h = höjden i meter
    /// (fötterna till det översta lagrets topp), farg = den nya färgen (None: bildernas egen), kind = kindernas färg
    pub fn ny(rekvisita: &str, n: &str, h: f64, farg: Option<&str>, kind: Option<&str>) -> Self {
        let map = format!("{rekvisita}/{n}-fyra");
        let rig: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{map}/{n}-rigg.json")).expect("riggen")).expect("rigg.json");
        let bas = rig["bas"].as_str().unwrap_or(BAS);
        let mut rutor = vec![];
        let lager: Vec<Del> = rig["lager"].as_array().expect("lager").iter().map(|d| {
            let namn = d.as_str().unwrap().to_string();
            let fil = if namn == "body" { rig["kropp"].as_str().unwrap() } else { rig["delar"][&namn]["fil"].as_str().unwrap() };
            let im = las(&format!("{map}/{fil}"));
            let (w, hh) = im.dimensions();
            rutor.push((namn.clone(), ruta(im.as_raw(), w as usize)));
            let v = tal(&rig["delar"][&namn]["vridpunkt"]);
            let bild = rendered_image(w, hh, farga(im.as_raw(), farg, bas));
            Del { namn, bild, w: w as f64, h: hh as f64, vrid: [v.first().copied().unwrap_or(0.), v.get(1).copied().unwrap_or(0.)] }
        }).collect();
        let topp = rutor.iter().map(|r| r.1[2]).fold(f64::MAX, f64::min);
        let x0 = rutor.iter().map(|r| r.1[0]).fold(f64::MAX, f64::min);
        let x1 = rutor.iter().map(|r| r.1[1]).fold(f64::MIN, f64::max);
        let mitt = (x0 + x1) / 2.;
        let s = h / (960. - topp);
        let hv = rutor.iter().find(|r| r.0 == "huvud").map(|r| r.1).expect("huvud");
        let ben_h = rutor.iter().filter(|r| r.0.starts_with("ben")).map(|r| r.1[3] - r.1[2]).fold(0., f64::max) * s;
        // inget genom marken (smadjur.js, 2026-12-18): kortet sjunker bara tills det lägsta som inte är ben, med den vita kanten 16 px, vilar på marken
        let lagst = rutor.iter().filter(|r| !r.0.starts_with("ben")).map(|r| r.1[3]).fold(0., f64::max);
        let sjunk_max = (ben_h * 0.9).min((960. - (lagst + 16.)).max(0.) * s);
        let tre = |v: &serde_json::Value| { let t = tal(v); [t[0], t[1], t[2]] };
        let sov_fil = format!("{map}/cut/{n}-sover.png");
        let sov = std::path::Path::new(&sov_fil).exists().then(|| {
            let im = las(&sov_fil);
            let (w, hh) = im.dimensions();
            (rendered_image(w, hh, farga(im.as_raw(), farg, SOV_BAS)), w as f64, hh as f64)
        });
        Fyrben {
            oga: rig["oga"].as_array().expect("oga").iter().map(tre).collect(),
            mun: tre(&rig["mun"]),
            kinder: rig["kinder"].as_array().map(|a| a.iter().map(tre).collect()).unwrap_or_default(),
            kind: kind.or(rig["kind_farg"].as_str()).unwrap_or("#F296A0").to_string(),
            nos: rig["nos"].as_array().map(|_| (tre(&rig["nos"]), rig["nos_farg"].as_str().unwrap_or(M).to_string())),
            sov, sov_kind: kind.map(str::to_string), sov_klar: OnceLock::new(),
            s, bredd: (x1 - x0) * s, h, mitt,
            hatt: [((hv[0] + hv[1]) / 2. - mitt) * s, (960. - hv[2]) * s],
            ben_h, sjunk_max, sov_bredd: 0.175, lager,
        }
    }

    /// kortets PlaneGeometry [bredd, höjd] och translate [x, y] i meter, origo i fotens mitt: [w, h, dx, dy]
    pub fn kort(&self) -> [f64; 4] { [W * self.s, H * self.s, (600. - OX - self.mitt) * self.s, (960. + OY - 550.) * self.s] }
    /// så mycket kortet sjunker när den ligger (m.position.y = SIDA + y - sjunk)
    pub fn sjunk(&self, ligg: f64) -> f64 { ligg * self.sjunk_max }
    /// sovkortets PlaneGeometry: [w, h, dx, dy] (lägsta punkten y 959 och mitten x 511,5 i origo)
    pub fn sov_kort(&self) -> [f64; 4] { let k = self.sov_bredd / 1024.; [self.sov_bredd, self.sov_bredd, 0.5 * k, (959. - 512.) * k] }
    pub fn har_sov(&self) -> bool { self.sov.is_some() }

    fn bild_av<'a>(d: &Del, transform: String) -> Svgr<'a> {
        fframes::svgr!(<image href={d.bild.href()} width={d.w} height={d.h} transform={transform} />)
    }
    fn vrid(p: [f64; 2], v: f64) -> String { format!("rotate({} {} {})", f1(v), p[0], p[1]) }

    /// huvudet: öronen, huvudbilden, kinderna, ögonen, nosen och munnen, vridet hg och nedflyttat ned
    fn huvud<'a>(&'a self, st: &Stall, ned: f64) -> Svgr<'a> {
        let hd = self.lager.iter().find(|d| d.namn == "huvud").unwrap();
        let oron: Vec<Svgr> = ["ora-1", "ora-2"].iter().enumerate().filter_map(|(i, n)| self.lager.iter().find(|d| d.namn == *n).map(|d| Self::bild_av(d, Self::vrid(d.vrid, st.oron[i])))).collect();
        let kinder: Vec<Svgr> = self.kinder.iter().enumerate().map(|(i, &[x, y, r])| kind(format!("fyrben-kind-{i}"), x, y, r, r, r * 0.78, &self.kind)).collect();
        let glans = if st.hoger { 1. } else { -1. };
        let ogon: Vec<Svgr> = self.oga.iter().map(|&[x, y, r]| match st.oga {
            Oga::Glad | Oga::Blund => {
                // arc(x, y + r/2, r, 1,12π, 1,88π) uppåt eller arc(x, y − 0,4 r, r, 0,12π, 0,88π) nedåt, medurs i bild
                let (cy, a0, a1) = if st.oga == Oga::Glad { (y + r * 0.5, 1.12, 1.88) } else { (y - r * 0.4, 0.12, 0.88) };
                let p = |a: f64| { let v = a * std::f64::consts::PI; (x + r * v.cos(), cy + r * v.sin()) };
                let ((ax, ay), (bx, by)) = (p(a0), p(a1));
                let d = format!("M{} {} A{r} {r} 0 0 1 {} {}", f1(ax), f1(ay), f1(bx), f1(by));
                fframes::svgr!(<path d={d} fill="none" stroke={M} stroke-width={r * 0.5} stroke-linecap="round" stroke-linejoin="round" />)
            }
            _ => {
                let k = if st.oga == Oga::Stor { 1.2 } else { 1. };
                fframes::svgr!(<g>
                    <ellipse cx={x} cy={y} rx={r * k} ry={r * 1.12 * k} fill={M} />
                    <ellipse cx={x + glans * r * 0.35} cy={y - r * 0.4} rx={r * 0.32 * k} ry={r * 0.32 * k} fill="#FFFFFF" fill-opacity="0.9" />
                </g>)
            }
        }).collect();
        let nos = match &self.nos {
            Some(([nx, ny, nr], farg)) => fframes::svgr!(<g>
                <ellipse cx={*nx} cy={*ny} rx={*nr} ry={nr * 0.8} fill={farg.clone()} stroke="#461414" stroke-opacity="0.28" stroke-width="4" />
                <ellipse cx={nx - nr * 0.2} cy={ny - nr * 0.32} rx={nr * 0.25} ry={nr * 0.17} fill="#FFFFFF" fill-opacity="0.45" />
            </g>),
            None => Svgr::empty(),
        };
        let [mx, my, w] = self.mun;
        let mun = if st.mun == Mun::Le {
            let d = format!("M{} {} Q{mx} {} {} {}", f1(mx - w / 2.), f1(my - 4.), f1(my + 18.), f1(mx + w / 2.), f1(my - 4.));
            fframes::svgr!(<path d={d} fill="none" stroke={MUN} stroke-width={w * 0.085} stroke-linecap="round" stroke-linejoin="round" />)
        } else {
            fframes::svgr!(<ellipse cx={mx} cy={my + 6.} rx={w * 0.22} ry={w * 0.27} fill={MUN} />)
        };
        let tr = format!("translate(0 {}) {}", f1(ned), Self::vrid(hd.vrid, st.hg));
        fframes::svgr!(<g transform={tr}>{oron}{Self::bild_av(hd, String::new())}{kinder}{ogon}{nos}{mun}</g>)
    }

    /// duken utan den vita kanten (satt före vitKant), W × H
    fn duk<'a>(&'a self, st: &Stall) -> Svgr<'a> {
        let ben_h_px = self.ben_h / self.s;
        let mut klar = false;
        let delar: Vec<Svgr> = self.lager.iter().filter_map(|d| {
            let n = d.namn.as_str();
            if n.starts_with("ora") || n == "huvud" {
                if klar { return None; }
                klar = true;
                return Some(self.huvud(st, st.ned + st.ligg * 18.));
            }
            let tr = if n.starts_with("ben") {
                let b = if n == "ben-1" || n == "ben-4" { st.ben[0] } else { st.ben[1] };
                format!("translate(0 {})", f1(-26. * b - st.ligg * ben_h_px * 0.9))
            } else if n == "svans" { Self::vrid(d.vrid, st.svans) } else { String::new() };
            Some(Self::bild_av(d, tr))
        }).collect();
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("0 0 {W} {H}")} width={W} height={H}>
            <g transform={format!("translate({OX} {OY})")}>{delar}</g>
        </svg>)
    }

    /// satt(p, st): dukens bild (W × H, förmultiplicerad) för ställningen, med den vita kanten. Kortets textur.
    pub fn bild(&self, ctx: &FFramesContext<'_, '_>, st: &Stall) -> Option<ImageData<'static>> {
        let utan = ctx.render_svgr(self.duk(st), W as u32, H as u32)?;
        vit_kant(ctx, &utan, W, H, 16.)
    }

    /// sovbilden (1024 × 1024): omfärgad, kinderna i `kind` om den gavs, vit kant 14 px. Räknas första gången.
    pub fn sov_bild(&self, ctx: &FFramesContext<'_, '_>) -> Option<ImageData<'static>> {
        self.sov_klar.get_or_init(|| {
            let (im, w, h) = self.sov.as_ref()?;
            let kinder: Vec<Svgr> = match &self.sov_kind {
                Some(k) => SOV_KINDER.iter().enumerate().map(|(i, &[u, v, a, b])| kind(format!("fyrben-sovkind-{i}"), u, v, a, a, b, k)).collect(),
                None => vec![],
            };
            let utan = ctx.render_svgr(fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("0 0 {w} {h}")} width={*w} height={*h}>
                <image href={im.href()} width={*w} height={*h} />{kinder}
            </svg>), *w as u32, *h as u32)?;
            vit_kant(ctx, &utan, *w, *h, 14.)
        }).clone()
    }
}
