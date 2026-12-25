//! Tre shorts i helskärm (1080×1920) ur filmen: 11 gungar, 12 gräver, 13 god natt (produktion/youtube/shorts-natt-2026-12-25.md).
//! Rörelserna är filmens, bara kameran är egen. Inga klistermärken och ingen titel. Skuggorna är som i shorts/algen-rutschkana.
//! Kör: LK_SHORT=11 cargo run --release --bin staende -- render -o ut.mp4   (frame 1s,2s -o mapp för stillbilder)
use crate::rader::S;
use crate::video::{FPS, Filmen, Kam, PAPPER, ROT, boil, krita};
use fframes::{AudioMap, AudioTimestamp::Second, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video, svgr};
use kritan::ljud::{self, Ljud};
use serde_json::json;

pub const WIDTH: usize = 1080;
pub const HEIGHT: usize = 1920;
const MORK: &str = "#6B4A30";
/// kameran: [x mitt i bild, marklinjens höjd i bilden (0 uppe, 1 nere), bildens bredd], allt i världens px
type Vy = [f64; 3];
/// ett klipp: filmtid från–till, kameran i början och i slutet (mjukt glid emellan)
type Klipp = (f64, f64, Vy, Vy);

fn klippen(nr: u32) -> (Vec<Klipp>, Vec<(&'static str, f64)>) {
    let (g, s, u) = (S.gunga + 5., S.sand, S.slut);
    let still = |a, b, v| (a, b, v, v);
    match nr {
        11 => { let (hel, nara, hog) = ([g, 0.69, 1240.], [g, 0.74, 820.], [g, 0.7, 1100.]);
            // en gång till: gungan tar fart igen, och slutet leder tillbaka till början
            (vec![still(98., 105.113, hel), still(105.113, 107.768, nara), still(107.768, 111.2, hog), (111.2, 114., hog, nara), still(107.6, 112., hel)], vec![("49-en-gang-till", 15.)]) }
        12 => { let (hel, nara, bada) = ([s + 190., 0.68, 1000.], [s + 232., 0.7, 800.], [s + 63., 0.66, 1420.]);
            (vec![still(118.314, 122.801, hel), still(122.801, 131.58, nara), still(131.58, 132.785, [s - 1060., 0.7, 800.]), still(132.785, 135.274, hel),
                still(135.274, 138.17, [s + 285., 0.72, 720.]), still(138.17, 147., bada)], vec![]) }
        13 => (vec![still(167.7, 171.961, [u, 0.68, 1000.]), still(171.961, 174.851, [u, 0.68, 860.]), still(174.851, 177.571, [u, 0.8, 640.]), still(177.571, 186.502, [u, 0.68, 1000.]),
                still(186.502, 194.89, [u - 20., 0.68, 860.]), still(194.89, 197.868, [u - 40., 0.68, 740.]), still(197.868, 200.9, [u - 20., 0.68, 1000.])], vec![]),
        _ => panic!("LK_SHORT ska vara 11, 12 eller 13"),
    }
}

pub struct Short { film: Filmen, klipp: Vec<Klipp>, ljud: Vec<Ljud>, langd: f64 }

impl Short {
    pub fn new(nr: u32) -> Self {
        let (klipp, extra) = klippen(nr);
        let (mut t0, mut poster) = (0., vec![]);
        let alla = crate::alg::ljud();
        for &(a, b, ..) in &klipp {
            for x in alla.iter().filter(|x| x.get("ss").is_none()) {
                let t = x["t"].as_f64().unwrap();
                if (a..b).contains(&t) { let mut x = x.clone(); x["t"] = json!(t0 + t - a); poster.push(x); }
            }
            t0 += b - a;
        }
        poster.extend(extra.iter().map(|(f, t)| json!({ "fil": format!("assets/ljud/roster/vad-gor-algen/{f}.m4a"), "t": t, "vol": 2.5 })));
        // filmens musik i ett stycke, godnattshorten svagare
        poster.push(json!({ "fil": "assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a", "t": 0, "langd": t0, "vol": if nr == 13 { 0.3 } else { 0.5 }, "fadeIn": 0.4, "fade": 0.6 }));
        let ljud = ljud::las(&serde_json::to_string(&poster).unwrap(), ROT);
        assert_eq!(ljud.len(), poster.len(), "ljud saknas");
        Short { film: Filmen::new(), klipp, ljud, langd: t0 }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "ord109-staende") }
    /// shortens tid → (filmtiden, kameran)
    fn vid(&self, t: f64) -> (f64, Vy) {
        let (mut t0, sista) = (0., self.klipp.len() - 1);
        for (i, &(a, b, v, w)) in self.klipp.iter().enumerate() {
            if t < t0 + b - a - 1e-6 || i == sista { let k = ((t - t0) / (b - a)).clamp(0., 1.); let k = k * k * (3. - 2. * k);
                return (a + t - t0, std::array::from_fn(|j| v[j] + (w[j] - v[j]) * k)); }
            t0 += b - a;
        }
        unreachable!()
    }
}

/// de mjuka ovalerna på marken under sakerna
fn under<'a>() -> Svgr<'a> {
    let g = S.gunga + 5.;
    let o: Vec<Svgr<'a>> = [(g - 720., 95.), (g - 500., 80.), (g + 500., 80.), (g + 720., 95.), (g, 330.), (S.sand - 4., 830.), (S.slut - 14., 440.)].iter()
        .map(|&(x, rx)| svgr!(<ellipse cx={x} cy="906" rx={rx} ry="16" fill={MORK} opacity="0.3" />)).collect();
    svgr!(<g filter="url(#mjuk)">{o}</g>)
}

impl Video for Short {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.langd as f32) }
    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from(self.ljud.iter().map(|l| AudioTrack::new(&l.namn, match l.t1 { Some(e) => Second(l.t0)..Second(e), None => Second(l.t0)..fframes::AudioTimestamp::Eof })
            .volume(l.vol).fade_in(l.fin).fade_out(l.fut)).collect::<Vec<_>>())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, [x, fot, b]) = self.vid(frame.seconds() as f64);
        let r = &self.film.d.rutor[(t * FPS as f64).round() as usize];
        let z = WIDTH as f64 / b;
        let kam = Kam { x, y: 900. - (fot - 0.5) * HEIGHT as f64 / z, z, ark: None };
        // line boil: filmens skala är delad med filmens zoom, här med shortens
        let bo = |[s, fro]: [f64; 2]| [s * r.alg.kam.z / z, fro];
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1080 1920">
            <defs>
                {krita()}{boil("boil-a", bo(r.alg.boil))}{boil("boil-k", bo(r.kanin.boil))}
                <filter id="mjuk" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation="11 6" /></filter>
                <filter id="kast" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="16" dy="18" stdDeviation="11" flood-color={MORK} flood-opacity="0.2" /></filter>
                <filter id="kastfig" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="9" dy="11" stdDeviation="7" flood-color={MORK} flood-opacity="0.26" /></filter>
            </defs>
            <rect width="1080" height="1920" fill={PAPPER} />
            {ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}
            {self.film.varlden(ctx, r, &kam, [540., 960.], Some(under()))}
        </svg>)
    }
}
