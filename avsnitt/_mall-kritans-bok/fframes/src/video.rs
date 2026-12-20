//! Mallen för Kritans bok i fframes: boken ur data/bok.glb (exportera.mjs), raderna ur data/rader.json, ljudet ur raderna.
//! Det delade ligger i crate `kritan` (produktion/fframes-bok). Här står bara det som är avsnittets: korten som fälls upp,
//! vyerna och kamerans plan per rad, figurens plats och rörelser, och det som händer i bilden.
//! BYT: allt som har BYT i en kommentar. Se format/fframes.md.
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, kritiris, skarm, v};
use kritan::bok::{Fallning, Kort, flik_syns, vik};
use kritan::figur::FigurKort;
use kritan::kamera::{Kam, Kamera, Skarpa, V3, VyVal, add};
use kritan::kanel::{self, Plats, Tillagg};
use kritan::ljud::{self, Ljud};
use kritan::ljus;
use kritan::rader::Rader;
use kritan::rigg::Rigg;
use kritan::uppslag::{self, Uppslag};

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
/// figuren: höjd i världen (topp till fot), fötterna och toppen i riggens 1024-ruta
const FH: f64 = 0.34;
const E: f64 = FH / (kanel::FOTTER - kanel::TOPP);
/// BYT: figurens plats på sidan [x, z] (storyboard/uppslaget.js PLATS)
const PLATS: [f64; 2] = [0.05, 0.22];
/// BYT: figurens färgton efter graderingen, passad med passa.py på figurens bildpunkter (072: kaninen i vinterljuset)
const FIGUR_TON: &str = "1.1912 -0.2701 0.0960 0.0000 -0.0262  0.0120 0.9077 0.0529 0.0000 0.0083  0.1593 -0.3668 1.1460 0.0000 0.0129  0 0 0 1 0";
/// BYT: korten som inte fälls upp i öppningen (hjälpsaken: kritan ritar den, se 072 teck/halvor)
const INTE_UPP: [&str; 1] = ["sakkort"];

pub struct Boken {
    rader: Rader,
    ljud: Vec<Ljud>,
    namn: String,
    scen: Scene,
    renderer: Renderer,
    gradering: &'static str,
    sida: f64,
    fall: Fallning,
    kort: Vec<(uppslag::Nod, Kort)>,
    fig: Kort,
    rigg: Rigg,
    kam: Vec<Kam>,
    skarpa: Vec<Skarpa>,
    iris: Option<(f64, V3)>,
    parmen: NodeId,
    moln: Vec<(NodeId, f64, f64)>,
    figur: FigurKort,
    dolda: Vec<NodeId>,
}

impl Boken {
    /// `sprak`: None = svenska, annars en/de/pl (rader-<sprak>.json, röster i <ROSTMAPP>-<sprak>/)
    pub fn new(sprak: Option<&str>) -> Self {
        let dir = env!("CARGO_MANIFEST_DIR");
        let fil = sprak.map_or("rader.json".to_string(), |s| format!("rader-{s}.json"));
        let rjson = std::fs::read_to_string(format!("{dir}/data/{fil}")).unwrap_or_else(|_| panic!("data/{fil} (node produktion/fframes-bok/exportera.mjs avsnitt/NNN-… {})", sprak.map_or(String::new(), |s| format!("--sprak {s}"))));
        let rader = Rader::las(&rjson);
        let (forst, sist) = (rader.rad[0].id.clone(), rader.rad.last().unwrap().id.clone());
        let (s, dur) = (|id: &str| rader.s(id), rader.duration);
        let stang = s(&sist);   // BYT: boken stängs när sista raden börjar (072: raden "slut")
        // BYT: volymen per effekt (0,7 = som raden säger), kritans teckningar [start, slut] för ritljudet, egna ljud
        let ljud = ljud::las(&ljud::ur_rader(&rjson, sprak, &|_| 0.7, &[], vec![]), ROT);

        let Uppslag { mut scen, json: u, noder, moln, parmen, .. } = Uppslag::las(&format!("{dir}/data"));
        let sida = u["sida"].as_f64().unwrap();
        let ljuset = ljus::vinter(&mut scen);   // BYT: ljuset; ett nytt ljus behöver sin egen gradering (kritan::ljus). DAGSLJUS: BONDGARD som 097 (fframes/src/video.rs: GRADERING, FOTK 0,65, grå vinjett), aldrig vinterljuset eller det varma

        // korten: upp bakifrån och fram efter öppningen, ner framifrån vid stängningen (fallning i uppslag.js)
        let fall = Fallning::ny(s("02"), stang, [0.35, 0.35], [0.85, 1.3], true);
        let mut kort: Vec<(uppslag::Nod, Kort, bool)> = u["kort"].as_array().unwrap().iter().zip(noder).map(|(k, (namn, nod))| {
            (nod, Kort { z: k["z"].as_f64().unwrap(), y: k["y"].as_f64().unwrap(), hog: k["hog"].as_f64().unwrap(), upp: None, ner: None }, !INTE_UPP.contains(&namn.as_str()))
        }).collect();
        {
            let mut upp: Vec<&mut Kort> = kort.iter_mut().filter(|k| k.2).map(|k| &mut k.1).collect();
            fall.upp(&mut upp);
            fall.ner(&mut upp);
        }
        let dolda = kort.iter().filter(|k| !k.2).map(|k| k.0.id).collect();
        let kort = kort.into_iter().filter(|k| k.2).map(|k| (k.0, k.1)).collect();
        let fig = Kort { z: f64::NAN, y: sida + 0.004, hog: 0.001, upp: Some(s("02") + 1.4), ner: Some(stang + 0.35 + 0.35) };
        let figur = FigurKort::ny(&mut scen, "figur", kanel::VB, kanel::FOTTER, E, Rgb::linear(0.908, 0.967, 1.0));

        // kameran: BYT vyerna och planen per rad (072: kamera072.rs)
        let (c, dj) = ([0, 1, 2].map(|i| u["slutet"]["C"][i].as_f64().unwrap()), u["slutet"]["DJ"].as_f64().unwrap());
        let (kam, skarpa, iris) = {
            let mut k = Kamera::ny(|n| if n == "halv" { 0.004 } else { 0.002 }, |_, _| 0., true);
            k.lagg("in", |_| (([0.0, 0.7, 1.8]), [0., 0.34, -0.25], 32.));
            k.lagg("uppslag", |_| ([0.12, 0.84, 1.62], [0.12, 0.18, -0.02], 32.));
            k.lagg("halv", |g| { let g = g.expect("vyn behöver en punkt"); (add(g, [0.06, 0.32, 0.9]), add(g, [0., 0.17, 0.]), 30.) });
            let g = Some([PLATS[0], sida, PLATS[1]]);
            k.oppning(s(&forst), s("02") + 0.9, "in");
            for r in rader.rad.iter().skip(2) { if r.id != sist { k.vy(r.s, if r.malin.is_empty() { "uppslag" } else { "halv" }, g, VyVal::default()); } }
            k.slutet(stang, c, dj);
            k.plan(dur);
            let n = (dur * FPS as f64) as usize;
            ((0..=n).map(|i| k.vid(i as f64 / FPS as f64)).collect::<Vec<_>>(), (0..=n).map(|i| k.aktiv(i as f64 / FPS as f64)).collect::<Vec<_>>(), k.iris)
        };
        let namn = env!("CARGO_PKG_NAME").to_string();
        Self { rader, ljud, namn, scen, renderer: bild::renderer(), gradering: ljuset.gradering, sida, fall, kort, fig, rigg: Rigg::kanel(), kam, skarpa, iris, parmen, moln, figur, dolda }
    }

    /// ljudmappen för main.rs (en länk per fil)
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, &self.namn) }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let mut s = self.scen.clone();
        s[self.parmen].rotation = euler(self.fall.parm(t) as f32, 0., 0.);
        for (nod, k) in &self.kort {
            let e = self.fall.e(k, t, None);
            let (rx, y) = vik(k, e);
            s[nod.id].rotation = euler(rx as f32, 0., 0.);
            s[nod.id].position.y = y as f32;
            if let Some(f) = nod.flik { s[f].visible = flik_syns(e); }
            let skriv = e > 0.3;   // nedfällda kort skär inte hål i varandra
            for id in std::iter::once(nod.id).chain(s.descendants(nod.id)) { if let Some(m) = s[id].material_mut() { m.depth_write = skriv; } }
        }
        for &id in &self.dolda { s[id].visible = false; }
        uppslag::moln(&mut s, &self.moln, t);

        let c = self.kam[((t * FPS as f64).round() as usize).min(self.kam.len() - 1)];
        let (pos, mal) = (v(c.pos), v(c.mal));
        let kamera = Camera::perspective(c.fov as f32).position(pos).look_at(mal).clip(0.25, 40.);

        // figuren: BYT plats, rörelser och uttryck per rad (072: kanin.rs pose())
        let e = self.fall.e(&self.fig, t, None);
        let (rx, y) = vik(&self.fig, e);
        let fid = self.figur.fram;
        s[fid].visible = t >= self.fig.upp.unwrap();
        s[fid].position = vec3(PLATS[0] as f32, y as f32, PLATS[1] as f32);
        s[fid].rotation = euler(rx as f32, 0., 0.);
        self.figur.skugga(&mut s, e);
        if s[fid].visible {
            let p3 = vec3(PLATS[0] as f32, (self.sida + FH / 2.) as f32, PLATS[1] as f32);
            let d = (p3 - pos).dot((mal - pos).normalize()).max(0.1);
            let px = HEIGHT as f32 / 2. / (d * ((c.fov as f32).to_radians() / 2.).tan()) * E as f32;
            let r = &self.rigg;
            let (f, p) = r.vila(&r.neutral(), &r.pose0(), t);
            let f = r.rena_ogon(&f, t);
            let lagg = |_: Plats| -> Svgr<'a> { Svgr::empty() };
            let svg = kanel::rita(ctx, &f, &p, px as f64, t, &Tillagg { lagg: &lagg, byt_ben: [false, false] });
            self.figur.satt(&mut s, ctx, svg, FIGUR_TON, e);
        }

        // #ov: kritan, klistermärkena, gnistorna (BYT), och kritirisen sist
        let mut ov: Vec<Svgr<'a>> = vec![];
        if let Some((t0, cc)) = self.iris { ov.extend(kritiris(t, t0, skarm(&kamera, v(cc)))); }

        let sk = self.skarpa[((t * FPS as f64).round() as usize).min(self.skarpa.len() - 1)];
        let fig = s[fid].visible.then(|| s[fid].position + vec3(0., (FH / 2.) as f32, 0.));
        let fokus = bild::fokus(&kamera, pos, mal, v(sk.mal), fig);
        let kamera = kamera.bokeh(fokus as f32, (sk.ap * 1.8) as f32, (sk.blur * 1.5) as f32);
        (self.renderer.render(&s, &kamera), fframes::svgr!(<g>{ov}</g>))
    }
}

impl std::fmt::Debug for Boken { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Boken") } }

impl Video for Boken {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.rader.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (bild, ov) = self.bild(frame.seconds() as f64, ctx);
        bild::ram(&bild, self.gradering, ov)
    }
}
