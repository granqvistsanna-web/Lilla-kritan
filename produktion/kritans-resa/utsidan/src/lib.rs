//! Kritans resa: utsidan och vägen in (format/kritans-resa.md, film 10–22 s). Byggs en gång; per avsnitt byts bara `Lager`
//! (platsens bakgrund, saker och gräs) och Malins repliker i media/.
//! Träbussen ur introt (data/buss.glb, ../intro) står i 3D på platsens 2D-lager. Kameran är en ren åkning (tittar alltid rakt
//! fram, −Z), så att varje 2D-lager bara skalas och flyttas: lagren står på ett eget djup och får rätt parallax när kameran går in.
//! Nallen i det bakre fönstret är samma klistermärke som i fönsterbilden (`kresa_savann::Prov::nalle_ute`), lagd i fönstrets plan
//! (innanför väggen) och klippt till hålet, så att den syns genom rutan och aldrig utanför bussen. Ryggsäcken i det främre fönstret
//! (Sanna 21/12: "a brown backpack with rainbow sticker patch") är en Flow-sak (assets/rekvisita/ryggsack-brun).
//! Efter klippet tar fönsterbilden över (`Prov::bild` utan djur, på provets klocka där bussen står och kör igen).
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::{Prov, Ute};
use std::f32::consts::TAU;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;

/// en sak i ett 2D-lager: fil, bredd/höjd, mitten i x och foten i y (px i helbilden), höjden i px i helbilden
pub struct Sak { pub fil: &'static str, pub bh: f64, pub x: f64, pub y: f64, pub h: f64 }
/// platsens lager, det enda som byts per avsnitt. Bakgrunden täcker hela helbilden; sakerna står bakom bussen, tuvorna framför
pub struct Lager { pub bakgrund: &'static str, pub saker: &'static [Sak], pub tuvor: &'static [(f64, f64)], pub tuvfarg: [&'static str; 2] }
pub const SAVANNEN: Lager = Lager {
    bakgrund: "savann.jpg",
    saker: &[
        Sak { fil: "akacia-1.png", bh: 1844. / 1396., x: 290., y: 700., h: 330. },
        Sak { fil: "sten.png", bh: 1259. / 661., x: 640., y: 702., h: 50. },
        Sak { fil: "buske.png", bh: 1286. / 507., x: 1290., y: 700., h: 76. },
        Sak { fil: "akacia-smal.png", bh: 458. / 665., x: 1500., y: 698., h: 300. },
        Sak { fil: "baobab.png", bh: 916. / 650., x: 1760., y: 700., h: 200. },
    ],
    // (x, skala) i helbilden, foten på marken framför bussen
    tuvor: &[(70., 1.1), (330., 0.8), (560., 1.2), (1380., 0.9), (1610., 1.3), (1860., 0.9)],
    tuvfarg: ["#D9A03C", "#E8B84E"],
};

// ---- tiderna, delens egen klocka (filmen = klockan + 10 s) ----
const T_STOPP: f64 = 1.8;               // bussen rullar in från vänster och står still här
const T_BROMS: f64 = 1.1;               // bromsljudet (som provet: 0,7 s före stoppet)
const T_TUT: f64 = 1.9;
const T_M1: f64 = 2.2;                  // "Titta! Bussen har kommit till savannen." (2,5 s)
const T_ZOOM: [f64; 2] = [4.85, 6.35];  // kameran går in mot fönstret, 1,5 s, efter att Malin sagt platsens namn
const T_M2: f64 = 5.9;                  // "Och där är nallen! Hej, nallen!" (2,9 s)
const T_VINK: f64 = 7.95;               // "Hej" i Malin 02 börjar 1,79 s in (7,69 s); nallen vinkar strax efter
const T_HEJ: f64 = 8.45;                // nallens brummade "hej" (brum-hej-1, 1,75 s, tonas ut före Malin 03), efter Malins "Hej, nallen!"
const T_GLAD: f64 = 9.0;                // nallen blir glad och hoppar lite, brum
const T_KLIPP: f64 = 9.8;               // rakt klipp till fönsterbilden
const T_M3: f64 = 10.1;                 // "Vem bor på savannen?" (1,5 s)
const T_GAS: f64 = 11.9;                // bussen kör igen, tut (provets GAS[0] = 19,5)
const T_M4: f64 = 12.2;                 // "Nu åker vi!" (1,1 s)
const SLUT: f64 = 13.6;
/// ryggsäckens mått (se `sack_matt`)
const SACK_MATT: [f32; 3] = [0.046, 0.03, 0.006];
/// fönsterbilden: provets klocka = delens + PROV_T (bussen står still i provet 13–19,5 och kör igen 19,5)
const PROV_T: f64 = 19.5 - T_GAS;

// ---- glidet genom fönstret (GLID=1, för nallen ur Flow: ../nalle-flow; Sanna 22/12: "Glide through window") ----
// i stället för det raka klippet åker kameran rakt fram genom bussen, tills bortre väggens fönster är fönsterbildens ruta. Allt efter kommer GLID_D senare
const GLID: [f64; 2] = [9.8, 11.0];
pub const GLID_D: f64 = 1.0;
/// kamerans slut: bortre fönstrets öppning är 1848 px bred och mitt på y 500, som rutan i fönsterbilden
const K2: [f32; 3] = [-0.073, 0.1605, 0.0683];
/// landskapet utanför ligger så här mycket längre åt vänster (helbildens px), så att det är samma kullar som i fönsterbilden
const GLID_BG: f64 = -657.;
fn glid() -> bool { std::env::var("GLID").is_ok() }

// ---- bussen och kameran (m, glTF: Y upp, bussen kör mot +X, kameran tittar mot −Z) ----
const X0: f32 = -1.0;                   // bussens mitt i första bildrutan (utanför bild till vänster)
const R_HJUL: f32 = 0.05;
const B: f32 = 0.13;                    // bussens bredd (bygg.py)
/// de två breda fönstren (rigg.json, Sanna 21/12: "2 wide windows"): mitt i x och halva bredden; höjd, halva höjden, hörnradien
const FONSTER: [(f32, f32); 2] = [(-0.073, 0.059), (0.057, 0.055)];
const FONSTER_Y: f32 = 0.163;
const FONSTER_HH: f32 = 0.029;
const FONSTER_R: f32 = 0.016;
const LIST_UT: f32 = 0.0015;            // gummilisten sticker ut så mycket utanför väggen
const VAGG: f32 = 0.012;                // bussen är ihålig med tunna väggar och korallröd insida
const Z_INNE: f32 = 0.02;               // nallen och ryggsäcken sitter här, innanför väggen
const NALLE_F: usize = 0;               // nallen till vänster i det bakre fönstret, som i fönsterbilden
const SACK_F: usize = 1;                // ryggsäcken i det främre
/// kameran: helbild (bussen ca 520 px lång, hela landskapet) och nära fönstret: rutan lika stor som i fönsterbilden (ca 1850 px bred), så att klippet in känns som samma fönster
pub const K0: [f32; 3] = [0.0, 0.17, 1.33];
pub const K1: [f32; 3] = [-0.073, 0.163, 0.205];
const FOV: f32 = 28.;
/// 2D-lagrens djup (z)
const Z_BG: f32 = -14.;
const Z_SAKER: f32 = -1.0;
const Z_TUVOR: f32 = 0.16;

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (std::f64::consts::PI * x).sin() } else { 0. } }

/// bussens mitt i x: rullar in med jämn inbromsning och står still från T_STOPP
fn buss_x(t: f64) -> f32 { let u = kl(t / T_STOPP) as f32; X0 * (1. - u) * (1. - u) }

/// kamerans plats: åkningen in, avståndet geometriskt (jämn zoom), mjuk i början och slutet
fn kamera_pos(t: f64) -> Vec3 {
    let z = mjuk((t - T_ZOOM[0]) / (T_ZOOM[1] - T_ZOOM[0])) as f32;
    let d = K0[2] * (K1[2] / K0[2]).powf(z);
    let k = (K0[2] - d) / (K0[2] - K1[2]);   // x och y följer avståndet, så att fönstret glider rakt mot mitten
    vec3(K0[0] + (K1[0] - K0[0]) * k, K0[1] + (K1[1] - K0[1]) * k, d)
}

pub struct VagenIn {
    lager: Lager,
    scen: Scene,
    renderer: Renderer,
    buss: NodeId,
    hjul: Vec<(NodeId, Vec3, Vec3)>,
    pub prov: Prov,
    /// brännvidden i px (bildens halva höjd / tan(FOV/2)), samma som kameran projicerar med
    pub f: f32,
    /// nallens huvud i det bakre fönstret (m): ca 2,1 cm i det 5,8 cm höga fönstret, himmel ovanför (miniatyren har den större)
    pub nalle_h: f32,
    /// nallens huvud i nallebilden i vila (mitt och höjd i px): nallen läggs i fönstret efter vilan, så att hoppet syns
    nalle_vila: ([f64; 2], f64),
    /// det som står i det främre fönstret (108: lammet på hemvägen), samma mått som ryggsäcken
    pub sack: &'static str,
    /// dess höjd, mitt räknat från fönstrets vänsterkant och hur långt foten går ner under listen (m). Standard: ryggsäcken
    pub sack_matt: [f32; 3],
    /// ritas bakom det som sitter i det främre fönstret (bilden, tiden, rutan x y b h): lammets gula kontur i 108
    pub sack_bak: Option<for<'a> fn(Svgr<'a>, f64, [f64; 4]) -> Svgr<'a>>,
    /// 120: hur mycket glas som syns i fönstren (0–1) vid t. None: öppna fönster som förut
    pub glas: Option<fn(f64) -> f64>,
    /// 120: ritas framför bussen i vägen in, i tuvornas lager (helbildens px, delens tid)
    pub fram: Option<for<'a> fn(f64, &FFramesContext<'a, '_>) -> Svgr<'a>>,
    /// 120: så många sekunder längre stannar utsidan före åkningen in (en replik till). 0 = som förut
    pub vila: f64,
}

/// bussens läge: mitten i x, hoppet, nosens lutning (rad) och hur långt den rullat (hjulen)
pub struct Lage { pub x: f32, pub hopp: f32, pub nos: f32, pub rull: f32 }

impl VagenIn {
    pub fn new(lager: Lager) -> Self {
        let mut sc = Scene::new();
        sc.add(Node::light(Light::hemisphere(Rgb::WHITE, Rgb::hex(0xF4EDE4), 2.3)));
        sc.add(Node::light(Light::sun(Rgb::hex(0xFFF6E6), 1.3, vec3(-2.5, 4.5, 3.5))));
        // träbussen exakt som i introt: målat trä med svag ådring, hjulen i ljust trä
        let adring = Texture::from_fn(256, 256, |u, v| { let g = 0.965 + 0.035 * (v * TAU * 17. + 2.5 * (u * 9. + v * 5.).sin()).sin() * (0.6 + 0.4 * (v * TAU * 3.3 + u * 4.).sin()); Rgb::linear(g, g, g) });
        let buss = Model::from_gltf(include_bytes!("../data/buss.glb")).expect("buss.glb").add_to(&mut sc, None);
        let rigg: Vec<Vec3> = [[0.092, 0.077], [0.092, -0.077], [-0.092, 0.077], [-0.092, -0.077]].iter().map(|[x, y]| vec3(*x, 0.05, -*y)).collect();
        let mut hjul = vec![];
        for i in 0..buss.len {
            let id = NodeId(buss.offset + i);
            let namn = sc[id].name.clone().map(|n| n.to_string()).unwrap_or_default();
            let Some(farg) = [("kropp", 0xF7C64F), ("rand", 0xEE6A55), ("nav", 0xEE6A55), ("lampor", 0xEBCB9C), ("hjul", 0xEBCB9C), ("inne", 0xE8684D), ("listen", 0xEBCB9C)].iter().find(|(n, _)| namn.starts_with(n)).map(|x| x.1) else { continue };
            if let Some(nr) = namn.rsplit('_').next().and_then(|s| s.parse::<usize>().ok()) { hjul.push((id, sc[id].position, rigg[nr])); }
            let m = sc[id].mesh_mut().expect("bussdel");
            let mut g = (*m.geometry).clone();
            g.uvs = g.positions.iter().map(|p| vec2(p.x * 2. + 0.5, p.y * 2. + p.z * 0.15 + 0.3)).collect();
            m.geometry = std::sync::Arc::new(g);
            m.material = Material::standard(Rgb::hex(farg)).map(adring.clone()).roughness(1.).metalness(0.);
            m.cast_shadow = false;
        }
        let mut prov = Prov::new();
        prov.djur = false;
        let (_, c, h) = prov.nalle_ute(0., Ute { glad: 0., blink: 0., vrid: 0., hopp: 0., vink: 0., vfas: 0., ..Default::default() });
        let kam = Camera::perspective(FOV).position(Vec3::ZERO).look_at(-Vec3::Z);
        let f = kam.project(vec3(0., 1., -10.), WIDTH as f32, HEIGHT as f32).map_or(2166., |q| (540. - q.y) * 10.);
        VagenIn { lager, scen: sc, renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).exposure(1.0),
            buss: buss.root, hjul, prov, f, nalle_h: 0.021, nalle_vila: (c, h), sack: "ryggsack-brun.png", sack_matt: SACK_MATT, sack_bak: None, glas: None, fram: None, vila: 0. }
    }

    fn kamera(&self, p: Vec3) -> Camera { Camera::perspective(FOV).position(p).look_at(p - Vec3::Z).clip(0.02, 60.) }
    /// en punkt i världen i bildens px (kameran tittar rakt fram, så samma som kamerans projektion)
    pub fn px(&self, k: Vec3, p: Vec3) -> [f64; 2] { let d = k.z - p.z; [960. + (self.f * (p.x - k.x) / d) as f64, 540. - (self.f * (p.y - k.y) / d) as f64] }
    /// ett 2D-lager på djupet z, ritat i helbildens px: skala och flytt för kameran k; ger också skalan
    fn lager_tr(&self, k: Vec3, z: f32) -> (String, f64) {
        let (d0, d) = (K0[2] - z, k.z - z);
        let s = (d0 / d) as f64;
        let (dx, dy) = (-self.f * (k.x - K0[0]) / d, self.f * (k.y - K0[1]) / d);
        (format!("translate({:.2} {:.2}) scale({s:.5}) translate(-960 -540)", 960. + dx, 540. + dy), s)
    }
    /// fönster i:s öppning i planet z (rundad fyrkant) som en väg i bildens px
    fn hal(&self, k: Vec3, b: (Vec3, Quat), i: usize, z: f32) -> String {
        let (cx, cy, aw, ah, r) = (FONSTER[i].0, FONSTER_Y, FONSTER[i].1 - 0.0015, FONSTER_HH - 0.0015, FONSTER_R);
        let mut s = String::new();
        for (j, (hx, hy, a0)) in [(1., 1., 0.), (-1., 1., 90.), (-1., -1., 180.), (1., -1., 270.)].iter().enumerate() {
            for q in 0..=6 {
                let v = (*a0 as f32 + 15. * q as f32).to_radians();
                let p = self.px(k, b.0 + b.1 * vec3(cx + hx * (aw - r) + r * v.cos(), cy + hy * (ah - r) + r * v.sin(), z));
                s += &format!("{}{:.1} {:.1}", if j == 0 && q == 0 { "M" } else { "L" }, p[0], p[1]);
            }
        }
        s + "Z"
    }

    /// filtren nallen behöver (savannprovets)
    pub fn defs<'a>(&self, t: f64) -> Svgr<'a> { self.prov.defs(t) }

    /// träbussen i bild för kameran k: skuggan på marken, 3D-bussen, nallen och ryggsäcken klippta till rutorna.
    /// Används av vägen in och av slutet (../../stopp/src/slut.rs)
    pub fn rita_buss<'a>(&self, k: Vec3, t: f64, l: Lage, ute: Ute, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Lage { x: xb, hopp, nos, rull } = l;
        let mut sc = self.scen.clone();
        sc[self.buss].position = vec3(xb, hopp, 0.);
        sc[self.buss].rotation = Quat::from_rotation_z(nos);
        let varv = Quat::from_rotation_z(-rull / R_HJUL);
        for &(id, p0, mitt) in &self.hjul { sc[id].position = mitt + varv * (p0 - mitt); sc[id].rotation = varv; }
        let bild = self.renderer.render(&sc, &self.kamera(k));
        // bussens läge: hålen, nallen och ryggsäcken följer guppen och gungningen exakt
        let bt = (vec3(xb, hopp, 0.), Quat::from_rotation_z(nos));
        let lok = |p: Vec3| self.px(k, bt.0 + bt.1 * p);
        let vrid_tr = |c: [f64; 2]| format!("rotate({:.3} {:.1} {:.1})", -(nos as f64).to_degrees(), c[0], c[1]);
        // skuggan under bussen på marken
        let (sv, sh, sm) = (self.px(k, vec3(xb - 0.19, 0., 0.)), self.px(k, vec3(xb + 0.19, 0., 0.)), self.px(k, vec3(xb, 0., 0.)));
        let ry = (self.px(k, vec3(xb, 0., 0.09))[1] - sm[1]).abs().max((sh[0] - sv[0]) * 0.05);
        // för nallen ur Flow (../nalle-flow): UTAN_NALLE=1 ingen nalle, =svart/=vitt en enfärgad yta i stället (skillnaden är masken:
        // fönstret, irisen och allt som ligger framför). NALLE_LAGE=fil lägger till nallens läge per bildruta
        let nalle = match std::env::var("UTAN_NALLE").as_deref() {
            Err(_) => self.prov.nalle_ute(t, ute).0,
            Ok(v @ ("svart" | "vitt")) => fframes::svgr!(<rect x="-9000" y="-9000" width="20000" height="20000" fill={if v == "svart" { "#000" } else { "#FFF" }} />),
            Ok(_) => Svgr::empty(),
        };
        // masken går ända ner till fönstrets kant, annars syns en röd remsa under Flow-nallen (Sanna 22/12: större och längre ner)
        let mask_n = matches!(std::env::var("UTAN_NALLE").as_deref(), Ok("svart" | "vitt"));
        let (fx, fw) = FONSTER[NALLE_F];
        let mal = lok(vec3(fx - fw + 0.032, FONSTER_Y - 0.015, Z_INNE));
        let huvud = (self.f / (k.z - Z_INNE) * self.nalle_h) as f64;   // huvudet ca 2,1 cm i det 5,8 cm höga fönstret, himmel ovanför
        let ns = huvud / self.nalle_vila.1;
        let nalle_tr = format!("{} translate({:.2} {:.2}) scale({ns:.5}) translate({:.2} {:.2})", vrid_tr(mal), mal[0], mal[1], -self.nalle_vila.0[0], -self.nalle_vila.0[1]);
        if let Ok(fil) = std::env::var("NALLE_LAGE") {   // t, huvudets mitt i vila (x, y), huvudets höjd (px), lutningen (grader)
            use std::io::Write;
            if let Ok(mut f) = std::fs::OpenOptions::new().create(true).append(true).open(fil) { let _ = f.write_all(format!("{t:.4} {:.2} {:.2} {huvud:.3} {:.3}\n", mal[0], mal[1], -(nos as f64).to_degrees()).as_bytes()); }
        }
        // NALLE_TABELL: Flow-nallen direkt på fönstrets plats. Under glidet ligger den framför ramen i stället (glider())
        let flow = if glid() && std::env::var("GLID").as_deref() != Ok("skugga") && t >= GLID[0] - 1e-3 {   // GLID=skugga: bara glidets skugga (108 lamm-ute och slut, som inte glider in)
             Svgr::empty() } else { kresa_savann::nalle_flow::i_rutan() };
        // ryggsäcken i det främre fönstret, botten under listen (den står på sätet)
        let [sh_, sack_x, sack_y] = self.sack_matt; let sw = sh_ * 645. / 721.;
        let sm_ = lok(vec3(FONSTER[SACK_F].0 - FONSTER[SACK_F].1 + sack_x, FONSTER_Y - FONSTER_HH - sack_y, Z_INNE));   // ryggsäckens fot, mitt
        let (sbw, sbh) = ((self.f / (k.z - Z_INNE) * sw) as f64, (self.f / (k.z - Z_INNE) * sh_) as f64);
        let sack_tr = vrid_tr(sm_);
        let sack = || Svgr::from(ctx.get_image(self.sack).map(|im| fframes::svgr!(<image transform={sack_tr.clone()} href={im.href()} x={sm_[0] - sbw / 2.} y={sm_[1] - sbh} width={sbw} height={sbh} />)));
        let bak = self.sack_bak.map(|f| f(sack(), t, [sm_[0] - sbw / 2., sm_[1] - sbh, sbw, sbh]));
        // NALLE_ENSAM=1: bara nallen, stor och utan bakgrund (bilden till introbussens fönster, ../intro/media/nalle-sitter.png)
        if std::env::var("NALLE_ENSAM").is_ok() {
            let tr = format!("translate(960 700) scale({:.5}) translate({:.2} {:.2})", 260. / self.nalle_vila.1, -self.nalle_vila.0[0], -self.nalle_vila.0[1]);
            let bg = std::env::var("NALLE_ENSAM").unwrap_or_default();   // "svart" eller "vitt": två bilder, alfa ur skillnaden
            return fframes::svgr!(<g><rect width="1920" height="1080" fill={if bg == "svart" { "#000" } else { "#FFF" }} /><g transform={tr}>{nalle}</g></g>);
        }
        // glaset: en svag ton och en sned reflex över det som sitter i fönstret
        let glas = |i: usize| { let g = self.glas.map_or(0., |f| f(t)); if g <= 0. { return Svgr::empty(); }
            let (cx, hw) = FONSTER[i]; let z = B / 2.; let p = |x: f32, y: f32| { let q = lok(vec3(cx + x * hw, FONSTER_Y + y * FONSTER_HH, z)); format!("{:.1} {:.1}", q[0], q[1]) };
            let sned = |a: f32, b: f32| format!("M{} L{} L{} L{} Z", p(a, 1.1), p(b, 1.1), p(b - 0.5, -1.1), p(a - 0.5, -1.1));
            fframes::svgr!(<g opacity={g}><path d={format!("M{} L{} L{} L{} Z", p(-1.1, 1.1), p(1.1, 1.1), p(1.1, -1.1), p(-1.1, -1.1))} fill="#E1FAFF" opacity="0.07" /><path d={sned(0.52, 0.74)} fill="#FFFFFF" opacity="0.08" /><path d={sned(0.82, 0.88)} fill="#FFFFFF" opacity="0.06" /></g>) };
        // skuggan under bussen lade sig som en brun slöja över hela närbilden: med GLID tonas den ut under åkningen in
        let (ry, skugga) = if !glid() { (ry, 0.32) } else if k.z <= 0.21 { (1., 0.) } else { (ry, 0.32 * mjuk((k.z as f64 - 0.3) / 0.5)) };
        fframes::svgr!(<g>
            <filter id="bussskugga" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation={(ry * 0.35).to_string()} /></filter>
            <clipPath id="hal-nara-n"><path d={self.hal(k, bt, NALLE_F, B / 2. + LIST_UT)} /></clipPath>
            <clipPath id="hal-mitt-n"><path d={self.hal(k, bt, NALLE_F, B / 2. - VAGG)} /></clipPath>
            <clipPath id="hal-nara-s"><path d={self.hal(k, bt, SACK_F, B / 2. + LIST_UT)} /></clipPath>
            <clipPath id="hal-mitt-s"><path d={self.hal(k, bt, SACK_F, B / 2. - VAGG)} /></clipPath>
            <ellipse cx={sm[0]} cy={sm[1] - ry * 0.2} rx={(sh[0] - sv[0]) / 2.} ry={ry} fill="#8A5A28" opacity={skugga} filter="url(#bussskugga)" />
            <image href={bild.href()} x="0" y="0" width="1920" height="1080" />
            // nallen och ryggsäcken syns bara genom hålet: klippta till öppningen i bussens mitt och i den närmaste sidan
            <g clip-path="url(#hal-nara-n)"><g clip-path={if mask_n { "none" } else { "url(#hal-mitt-n)" }}><g transform={nalle_tr}>{nalle}</g></g>{flow}{glas(NALLE_F)}</g>
            <g clip-path="url(#hal-nara-s)"><g clip-path={if self.sack_matt == SACK_MATT { "url(#hal-mitt-s)" } else { "none" /* ett djur går ner till fönstrets kant, som nallen */ }}>{Svgr::from(bak)}{sack()}</g>{glas(SACK_F)}</g>
        </g>)
    }
    /// nallens huvud i bild (mitten) för kameran k: kritirisen siktar dit
    pub fn nalle_px(&self, k: Vec3, xb: f32) -> [f64; 2] { let (fx, fw) = FONSTER[NALLE_F]; self.px(k, vec3(xb + fx - fw + 0.032, FONSTER_Y - 0.015, Z_INNE)) }

    /// platsens bakgrund i helbildens px. Med GLID flyttad åt vänster, med samma bild spegelvänd efter (som i fönsterbilden)
    fn bakgrund<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some(im) = ctx.get_image(self.lager.bakgrund) else { return Svgr::empty() };
        let b = 1100. * 1640. / 923.;
        // landskapets liv (110: moln och vågor) på bilden, på fönsterbildens klocka så att det ligger på samma ställe genom glidet
        let liv = |x: f64| Svgr::from(self.prov.land.liv.map(|(bak, _)| fframes::svgr!(<g transform={format!("translate({x:.2} -20) scale({:.5})", b / 1640.)}>{bak(t - GLID_D + PROV_T, 0., ctx)}</g>)));
        if !glid() { return fframes::svgr!(<g><image href={im.href()} x="0" y="-20" width="1920" height="1100" preserveAspectRatio="xMidYMid slice" />{liv(-(b - 1920.) / 2.)}</g>); }
        let x = GLID_BG - (b - 1920.) / 2. - self.prov.bg_fas * b / 1640.;
        fframes::svgr!(<g><image transform={format!("translate({:.2} -20) scale(-1 1)", x + 2. * b)} href={im.href()} width={b + 1.5} height="1100" preserveAspectRatio="none" /><image href={im.href()} x={x} y="-20" width={b} height="1100" preserveAspectRatio="none" />{liv(x)}</g>)
    }
    /// platsens saker i helbildens px; med liv i landskapet får de skugga och vind
    fn saker<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Vec<Svgr<'a>> {
        self.lager.saker.iter().filter_map(|s| match self.prov.land.liv { Some((_, sak)) => Some(sak(t, (s.fil, s.bh), [s.x, s.y, s.h], ctx)),
            None => ctx.get_image(s.fil).map(|im| fframes::svgr!(<image href={im.href()} x={s.x - s.h * s.bh / 2.} y={s.y - s.h} width={s.h * s.bh} height={s.h} />)) }).collect()
    }
    /// glidet: kameran går fram genom bussen (jämn zoom mot bortre väggen, mjuk start och stopp). Landskapet i bortre fönstret är hela tiden
    /// fönsterbildens, på den plats där utsidans kullar låg. Fönstrets list byts mot träramen när rörelsen är som snabbast
    fn glider<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let u = kl((t - GLID[0]) / (GLID[1] - GLID[0]));
        let e = u * u * u * (u * (6. * u - 15.) + 10.);
        let bort = -(B / 2. + LIST_UT);
        let (d0, d1) = (K1[2] - bort, K2[2] - bort);
        let d = d0 * (d1 / d0).powf(e as f32);
        let g = (d0 - d) / (d0 - d1);
        let k = vec3(K1[0] + (K2[0] - K1[0]) * g, K1[1] + (K2[1] - K1[1]) * g, d + bort);
        // landskapet: i början utsidans skala (1,14 kring bildens mitt), i slutet fönsterbildens
        let r = 1.1415 + (1. - 1.1415) * e;
        let land_tr = format!("translate({:.3} {:.3}) scale({r:.5})", 960. * (1. - r), -47.7 * (1. - e));
        let klocka = t - GLID_D + PROV_T;
        // öppningen i bortre väggen → rutan i fönsterbilden (36, 30, 1848 × 940)
        let (a, b) = (self.px(k, vec3(FONSTER[0].0 - 0.0575, FONSTER_Y + 0.0275, bort)), self.px(k, vec3(FONSTER[0].0 + 0.0575, FONSTER_Y - 0.0275, bort)));
        let sx = (b[0] - a[0]) / 1848.; let sy0 = (b[1] - a[1]) / 940.; let sy = sy0 + (sx - sy0) * e;
        let sl = mjuk((e - 0.9) / 0.1);                                 // de sista bråkdelarna landar exakt på rutan
        let (sx, sy) = (sx + (1. - sx) * sl, sy + (1. - sy) * sl);
        let (cx, cy) = ((a[0] + b[0]) / 2., (a[1] + b[1]) / 2.); let (cx, cy) = (cx + (960. - cx) * sl, cy + (500. - cy) * sl);
        let ram_tr = format!("translate({cx:.3} {cy:.3}) scale({sx:.5} {sy:.5}) translate(-960 -500)");
        let w = mjuk((e - 0.32) / 0.36);
        let delning = self.px(k, vec3(-0.008, 0., bort))[0];            // väggen mellan de två bortre fönstren: till höger syns utsidans egna lager
        let nos_l = Lage { x: 0., hopp: 0., nos: 0., rull: -X0 };
        let (bg_tr, _) = self.lager_tr(k, Z_BG); let (sak_tr, _) = self.lager_tr(k, Z_SAKER);
        let saker = self.saker(t, ctx);
        // nallens mask (svart/vitt) ligger framför ramen: han är närmare än bortre väggen
        let mask = match std::env::var("UTAN_NALLE").as_deref() {
            Ok(v @ ("svart" | "vitt")) => { let f = if v == "svart" { "#000" } else { "#FFF" };
                if k.z < 0.1 { fframes::svgr!(<rect width="1920" height="1080" fill={f} />) }
                else { fframes::svgr!(<g><clipPath id="hal-glid"><path d={self.hal(k, (Vec3::ZERO, Quat::IDENTITY), NALLE_F, B / 2. + LIST_UT)} /></clipPath><g clip-path="url(#hal-glid)"><rect width="1920" height="1080" fill={f} /></g></g>) } }
            // Flow-nallen på samma plats (NALLE_TABELL)
            _ => { let n = kresa_savann::nalle_flow::i_rutan(); if k.z < 0.1 { n } else { fframes::svgr!(<g><clipPath id="hal-glid"><path d={self.hal(k, (Vec3::ZERO, Quat::IDENTITY), NALLE_F, B / 2. + LIST_UT)} /></clipPath><g clip-path="url(#hal-glid)">{n}</g></g>) } }
        };
        fframes::svgr!(<g>
            <g transform={bg_tr}>{self.bakgrund(t, ctx)}</g>
            <g transform={sak_tr}>{saker}</g>
            <clipPath id="till-vanster"><rect x="-200" y="-200" width={delning + 200.} height="1500" /></clipPath>
            <g clip-path="url(#till-vanster)"><g transform={land_tr.clone()}>{self.prov.landskap(klocka, ctx)}</g></g>
            {self.rita_buss(k, t, nos_l, Ute::default(), ctx)}
            <g opacity={w}>
                <filter id="vaggkant" x="-0.1" y="-0.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="8" /></filter>
                <g transform={ram_tr.clone()}><rect x="-125" y="-90" width="2170" height="1180" rx="190" fill="#DC6448" filter="url(#vaggkant)" /><rect x="26" y="20" width="1868" height="960" rx="66" fill="#E9B444" /></g>   // döljer den gamla listen runt träramen
                <clipPath id="ruta-glid"><rect transform={ram_tr.clone()} x="36" y="30" width="1848" height="940" rx="60" /></clipPath>
                <g clip-path="url(#ruta-glid)"><g transform={land_tr}>{self.prov.landskap(klocka, ctx)}</g></g>
                <g transform={ram_tr}>{self.prov.ram(ctx)}</g>
            </g>
            {mask}
        </g>)
    }

    /// verklig: tiden i delen (skiljer sig från t bara när `vila` är satt)
    fn utsidan<'a>(&self, t: f64, verklig: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let k = kamera_pos(t);
        // bussen: små gupp när den rullar, nosen ner när den bromsar och en liten gungning tillbaka, ett litet hopp på tutet
        let xb = buss_x(t);
        let fart = ((buss_x(t + 0.02) - buss_x(t - 0.02)) / 0.04 / (2. * -X0 / T_STOPP as f32)).max(0.);
        let hopp = 0.004 * fart * (TAU * 3. * t as f32).sin().abs() + 0.008 * bump(t, T_TUT, 0.36) as f32;
        let nos = -0.05 * bump(t, T_STOPP - 0.35, 0.55) as f32 + 0.022 * bump(t, T_STOPP + 0.2, 0.5) as f32 + 0.03 * bump(t, T_TUT, 0.36) as f32;
        let (bg_tr, _) = self.lager_tr(k, Z_BG);
        let (sak_tr, sak_s) = self.lager_tr(k, Z_SAKER);
        let (tuv_tr, tuv_s) = self.lager_tr(k, Z_TUVOR);
        let liv_t = if self.vila > 0. { verklig - self.vila } else { t };   // landskapet rör sig också under vilan, och är i fas med glidet efter den
        let bg = self.bakgrund(liv_t, ctx);
        let saker = self.saker(liv_t, ctx);
        let fram = self.fram.map(|f| f(verklig, ctx));
        let tuvor: Vec<Svgr<'a>> = self.lager.tuvor.iter().enumerate().map(|(i, &(x, s))| {
            let y = 540. + (self.f * K0[1] / (K0[2] - Z_TUVOR)) as f64 + 6.;
            let tr = format!("translate({x:.1} {y:.1}) scale({s:.3})");
            fframes::svgr!(<path transform={tr} d="M-40 0 C-36 -30 -30 -46 -22 -60 C-20 -40 -14 -26 -8 -18 C-6 -44 2 -70 10 -84 C12 -56 16 -34 20 -20 C26 -40 34 -52 44 -58 C38 -36 40 -18 42 0 Z" fill={self.lager.tuvfarg[i % 2]} />)
        }).collect();
        // nallen i mittenfönstret: huvudet i fönstrets nedre halva, lite till vänster så att nosen får plats (vänd framåt, åt höger)
        let glad = 0.2 + 0.25 * mjuk((t - T_ZOOM[0] - 0.6) / 0.6) + 0.8 * (mjuk((t - T_GLAD) / 0.12) - mjuk((t - T_GLAD - 0.75) / 0.2));
        let blink = [3.3, 7.6].iter().map(|&b| { let u = t - b; if !(0. ..=0.2).contains(&u) { 0. } else if u < 0.06 { mjuk(u / 0.06) } else if u < 0.1 { 1. } else { 1. - mjuk((u - 0.1) / 0.1) } }).fold(0., f64::max);
        let vrid = -16. * mjuk((t - T_ZOOM[0] - 0.3) / 0.9);   // vänder sig mot oss när kameran kommer
        let nhopp = 0.;   // hoppet togs bort när vinken kom (Sanna 21/12): de krockade, vinken är svaret på hejet
        // vinkar tillbaka på "Hej, nallen!" (Sanna 21/12: "can bear wave on hej"): lugnt upp, några svängar, ner
        let vink = mjuk((t - T_VINK) / 0.4) * (1. - mjuk((t - T_VINK - 1.3) / 0.4));   // upp 0,4 s, två svängar (1,3 Hz), nere 9,65 s före klippet
        let buss = self.rita_buss(k, t, Lage { x: xb, hopp, nos, rull: xb - X0 }, Ute { glad, blink, vrid, hopp: nhopp, vink, vfas: t - T_VINK, ..Default::default() }, ctx);
        // line boil 2,5 px i bild: skalan delad med lagrets zoom (CLAUDE.md), ny brusbild 6 gånger/s
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<g>
            <filter id="boil-sak" x="-0.02" y="-0.02" width="1.04" height="1.04">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                <feDisplacementMap in="SourceGraphic" in2="brus" scale={(2.5 / sak_s).to_string()} xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <filter id="boil-tuva" x="-0.02" y="-0.02" width="1.04" height="1.04">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro + 3} result="brus" />
                <feDisplacementMap in="SourceGraphic" in2="brus" scale={(2.5 / tuv_s).to_string()} xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <g transform={bg_tr}>{bg}</g>
            <g transform={sak_tr}><g filter="url(#boil-sak)">{saker}</g></g>
            {buss}
            <g transform={tuv_tr}><g filter="url(#boil-tuva)">{tuvor}{Svgr::from(fram)}</g></g>
        </g>)
    }
}

impl Video for VagenIn {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds((SLUT + self.vila + if glid() { GLID_D } else { 0. }) as f32) }
    fn audio(&self) -> AudioMap<'_> {
        let s = |t: f64| Second(t as f32);
        // savannens platsmatta (assets/ljud/effekter/savannmatta, ElevenLabs 21/12, Sanna: "savanna sound to use as low backdrop"):
        // 0,22 (Sanna 21/12: "turn up savanna sound a bit", förut 0,15), sänkt till 0,12 under Malins repliker. Bitar med samma läge i filen och 0,3 s övertoning, så dippen blir jämn
        let malin = [(T_M1, 2.52), (T_M2, 2.92), (T_M3, 1.47), (T_M4, 1.09)];
        let mut grans = vec![(0., 0.22)];
        for (t0, l) in malin { grans.push((t0 - 0.1, 0.12)); grans.push((t0 + l + 0.1, 0.22)); }
        let mut spar: Vec<AudioTrack> = vec![];
        for (i, &(a, v)) in grans.iter().enumerate() {
            let b = grans.get(i + 1).map(|g| g.0).unwrap_or(SLUT);
            if b <= a { continue; }
            let (a0, b0) = ((a - 0.15).max(0.), (b + 0.15).min(SLUT));
            spar.push(AudioTrack::new("savannmatta-1.m4a", s(a0)..s(b0)).offset(a0 as f32).volume(v).fade_in(if a0 > 0. { 0.3 } else { 0.4 }).fade_out(if b0 < SLUT { 0.3 } else { 0.6 }));
        }
        AudioMap::from([spar, vec![
            // brummet som i provet: 0,4 när bussen kör, 0,15 när den står still, samma ställe i filen så att dippen blir jämn
            AudioTrack::new("buss-brum.m4a", s(0.)..s(T_STOPP)).volume(0.4).fade_in(0.2).fade_out((T_STOPP - 1.0) as f32),
            AudioTrack::new("buss-brum.m4a", s(1.0)..s(T_GAS + 1.5)).offset(1.0).volume(0.15).fade_in((T_STOPP - 1.0) as f32).fade_out(1.5),
            AudioTrack::new("buss-brum.m4a", s(T_GAS)..s(SLUT)).offset(T_GAS as f32).volume(0.4).fade_in(1.5).fade_out(0.3),
            AudioTrack::new("hjul-rull.m4a", s(0.)..s(T_STOPP + 0.1)).volume(0.22).fade_in(0.1).fade_out(0.7),
            // mjuk leksaksbroms (Sanna 21/12: "better bus sound"), 0,3 s in i filen så att den slutar när bussen står still
            AudioTrack::new("leksak-broms.m4a", s(0.)..Eof).offset(0.3).fade_in(0.15),
            AudioTrack::new("leksakstut-2.m4a", s(T_TUT)..Eof).volume(0.5),
            AudioTrack::new("swoosh-1.m4a", s(T_ZOOM[0] + 0.1)..Eof).volume(0.2).fade_in(0.2),
            // nallens hej på vinken (Sanna 21/12: "need hej sound effect for bear"): brum-gullig-1d, ett brummat "hej" som går upp och ner,
            // när Malin sagt klart "Hej, nallen!" (8,35 s), på vinkens första sväng; 1–2 dB under Malin. Brummet vid T_GLAD (brum-gullig-1)
            // togs bort: det låter som engelska "Hello!" och kom direkt efter hejet
            // lägre hej (Sanna 21/12: "create a lower bear hej"): brum-gullig-1d sänkt 3 halvtoner, samma längd
            // nytt hej (Sanna 21/12: "use for bear hej intro"): brum-hej-1 från Sanna, samma styrka som förut (-23 LUFS i mixen)
            AudioTrack::new("brum-hej-1.m4a", s(T_HEJ)..Eof).fade_out(0.4),
            AudioTrack::new("leksakstut-2.m4a", s(T_GAS)..Eof).volume(0.5),
            AudioTrack::new("buss-skrammel.m4a", s(T_GAS)..s(SLUT)).volume(0.5).fade_in(1.5).fade_out(0.3),
            AudioTrack::new("malin-01.m4a", s(T_M1)..Eof),
            AudioTrack::new("malin-02.m4a", s(T_M2)..Eof),
            AudioTrack::new("malin-03.m4a", s(T_M3)..Eof),
            AudioTrack::new("malin-04.m4a", s(T_M4)..Eof),
        ]].concat())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let verklig = frame.seconds() as f64;
        let t = if self.vila > 0. && verklig > T_ZOOM[0] { (verklig - self.vila).max(T_ZOOM[0]) } else { verklig };
        let (klocka, inne) = if glid() && t >= GLID[0] - 1e-3 { let p = t - GLID_D + PROV_T; (p, if t < GLID[1] - 1e-3 { self.glider(t, ctx) } else { self.prov.bild(p, false, ctx) }) }
            else { (t + PROV_T, if glid() || t < T_KLIPP { self.utsidan(t, verklig, ctx) } else { self.prov.bild(t + PROV_T, false, ctx) }) };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.prov.defs(klocka)}
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {inne}
        </svg>)
    }
}
