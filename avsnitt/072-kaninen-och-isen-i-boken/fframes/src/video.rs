//! 072 i fframes: boken ur data/bok.glb (exportera.mjs), och allt som rör sig ur Rust (tider, korten, kameran, kaninen).
//! Effekterna (skuggor, spår, ring, glans, snö) i effekter.rs. Ljudet ur data/ljud.json (sidans window.LJUD).
use crate::effekter::Effekter;
use std::f64::consts::PI;
use crate::kamera072;
use crate::korten::{FAST, Korten};
use crate::tider::*;
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bok::{flik_syns, vik};
use kritan::kamera::{Kam, Skarpa, V3};
use kritan::fagel::{self, Anka};
use kritan::kanel::{self, Plats, Tillagg};
use kritan::klistermarke::{Marke, klistermarke};
use kritan::kritan_ritar::{self as kr, Kritan, Ruta, glimt};
use kritan::bild::{self, kritiris, skarm, v};
use kritan::figur::FigurKort;
use kritan::ljud::{self, Ljud};
use kritan::ljus;
use kritan::rigg::Rigg;
use kritan::uppslag::{self, Uppslag};
use std::sync::Arc;

include_media_dir!(pub struct Media072, "media");

pub use kritan::bild::{FPS, HEIGHT, WIDTH};
/// kaninens färg som i three.js: passad på kaninens bildpunkter vid 24, 40 och 100 s (verktyg i commit 2026-12-18; fel 4,5 → 1,6)
const KANIN_TON: &str = "1.1912 -0.2701 0.0960 0.0000 -0.0262  0.0120 0.9077 0.0529 0.0000 0.0083  0.1593 -0.3668 1.1460 0.0000 0.0129  0 0 0 1 0";
/// ett klistermärke (boken.js RAKNA): tider, siffra (i + 1), storlek d i m och punkten q i världen
struct Rakna { t0: f64, t1: f64, i: u8, d: f64, q: Vec3 }
/// skridskoparets ruta och linjefärg, mätta av ruta() och linjeFarg() i JS (prov/kritan/fall.json, samma bilder)
const SKR_R: Ruta = Ruta { ox: 260., oy: 792., w: 523., h: 205., W: 1024., H: 1024. };
const SKR_FARG: &str = "hsl(4 55% 30%)";
fn kamera_av(c: &Kam) -> Camera { Camera::perspective(c.fov as f32).position(v(c.pos)).look_at(v(c.mal)).clip(0.25, 40.) }

/// ljudmappen för main.rs (en länk per fil)
pub fn ljudmapp(l: &[Ljud]) -> std::path::PathBuf { ljud::ljudmapp(l, ROT, "bok072") }
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");

pub struct Video072 {
    pub ljud: Vec<Ljud>,
    scen: Scene,
    renderer: Renderer,
    gradering: &'static str,
    tider: Tider,
    korten: Korten,
    rigg: Rigg,
    /// kameran för varje bildruta (Kamera håller closures och är inte Sync)
    kam: Vec<Kam>,
    /// skärpan per bildruta (kamerans aktiv(): målet, oskärpan, bländaren)
    skarpa: Vec<Skarpa>,
    /// kritirisen: (start, medaljongens mitt)
    iris: Option<(f64, V3)>,
    parmen: NodeId,
    noder: Vec<(String, uppslag::Nod)>,
    moln: Vec<(NodeId, f64, f64)>,
    figur: FigurKort,
    teck: [(NodeId, Option<NodeId>, f64, f64); 2],
    /// de färdiga skridskorna som två kort per par (boken.js halvor), som poppar på fötterna en i taget
    halvor: [[NodeId; 2]; 2],
    anka: NodeId,
    kritan: Kritan<'static>,
    rakna: Vec<Rakna>,
    fx: Effekter,
}

impl Video072 {
    pub fn new() -> Self {
        let dir = env!("CARGO_MANIFEST_DIR");
        let las = |f: &str| std::fs::read_to_string(format!("{dir}/data/{f}")).unwrap_or_else(|_| panic!("data/{f}"));
        let tider = Tider::las(&las("rader.json"));
        let upp = Uppslag::las(&format!("{dir}/data"));
        let u = &upp.json;
        let korten = Korten::ny(&tider, u);
        let ljud = ljud::las(&las("ljud.json"), ROT);
        let sl = &u["slutet"];
        let c = [0, 1, 2].map(|i| sl["C"][i].as_f64().unwrap());
        let (kam, skarpa, iris): (Vec<Kam>, Vec<Skarpa>, _) = {
            let k = kamera072::kamera(&tider, c, sl["DJ"].as_f64().unwrap());
            let n = (tider.duration * FPS as f64) as usize;
            ((0..=n).map(|i| k.vid(i as f64 / FPS as f64)).collect(), (0..=n).map(|i| k.aktiv(i as f64 / FPS as f64)).collect(), k.iris)
        };

        let Uppslag { mut scen, bok, noder, moln, parmen, .. } = upp;
        let hitta = |scen: &Scene, n: &str| bok.find(scen, n).unwrap_or_else(|| panic!("saknas i bok.glb: {n}"));
        let ljuset = ljus::vinter(&mut scen);
        // kaninens kort (figurKort): origo i fötterna, ny textur ur riggen varje bildruta
        let figur = FigurKort::ny(&mut scen, "figur", kanel::VB, kanel::FOTTER, E, Rgb::linear(0.908, 0.967, 1.0));
        // kritans skridskopar (skrkort, ankskrkort): syns bara kring fyllningen
        let teck = [("skrkort", "13"), ("ankskrkort", "29c")].map(|(n, b)| { let k = hitta(&scen, n); let f0 = tider.m(b) - 1.05; (k, bok.find(&scen, &format!("{n}-flik")), f0, f0 + 0.65) });
        // flikarna ligger 0,1 mm under isen (SIDA + 0,0009); three.js ritar dem ändå (renderOrder, inget djup), fframes djuptestar: lyft över isen
        for f in teck.iter().filter_map(|t| t.1) { scen[f].position.y = (SIDA + 0.0022) as f32; }
        // halvorna (boken.js halvor): hela 1024-rutan per skridsko, så att de ligger exakt på parets kort (SKR_R är parets ruta i rutan)
        let skrtex = ["l", "r"].map(|n| Arc::new(Texture::decode(&std::fs::read(format!("{dir}/media/skridsko-{n}.png")).expect("skridsko.png")).expect("png")));
        let halvor = [(teck[0].0, 0.075, [-1.08, 0.28]), (teck[1].0, 0.034, [0.49, 0.25])].map(|(k, h, [x, z]): (NodeId, f64, [f64; 2])| {
            let hh = h * 1024. / SKR_R.h;
            let dx = (512. - (SKR_R.ox + SKR_R.w / 2.)) * hh / 1024.;
            let dy = (1024. - (SKR_R.oy + SKR_R.h)) * hh / 1024.;
            let mall = scen[k].as_mesh().map(|m| m.material.clone()).unwrap_or_else(|| Material::standard(Rgb::linear(1., 1., 1.)));
            [0, 1].map(|i| {
                let mut m = mall.clone(); m.map = Some(skrtex[i].clone()); m.depth_write = true;
                let mut n = Node::mesh(Geometry::plane(hh as f32, hh as f32).translate(dx as f32, hh as f32 / 2., 0.), m);
                n.position = vec3(x as f32, (SIDA - dy) as f32, (z + 0.002) as f32); n.visible = false;
                scen.add(n)
            })
        });
        // fågeln (ankungen): ett kort med origo i fötterna, ny textur ur fagel::anka när läget ändras
        let (fb, be) = (fagel::FB, BE as f32);
        let fgeo = Geometry::plane(fb.2 as f32 * be, fb.3 as f32 * be).translate((fb.0 + fb.2 / 2. - 400.) as f32 * be, (689. - (fb.1 + fb.3 / 2.)) as f32 * be, 0.);
        let mut fmat = Material::standard(Rgb::linear(1., 1., 1.)).roughness(1.).emissive(Rgb::linear(1., 1., 1.), 0.2).transparent().double_sided();
        fmat.metalness = 0.; fmat.depth_write = true;   // alphaTest 0,5 (vendor-lappen)
        let anka = scen.add(Node::mesh(fgeo, fmat).named("anka"));

        // kritans två teckningar (boken.js TECK): skridskoparet på skrkort och samma par litet på ankskrkort
        let kontur = |n: &str| kr::kontur(&std::fs::read_to_string(format!("{dir}/../../../assets/rekvisita/skridskor/cut/skridsko-{n}-kontur.json")).expect("kontur.json"));
        let (kl, krr) = (kontur("l"), kontur("r"));
        let drag: Vec<String> = [kl[0].clone(), krr[0].clone()].into_iter().chain(kl[1..].iter().cloned()).chain(krr[1..].iter().cloned()).collect();
        let kams: Vec<Camera> = kam.iter().map(kamera_av).collect();
        let mut kritan = Kritan::new();
        for (namn, a, b, i, vanta) in [("skr", "11", "13", 0, [-200., -60.]), ("ankskr", "29b", "29c", 1, [190., -70.])] {
            let (td, k) = (&tider, teck[i].0);
            let f0 = td.m(b) - 1.05;
            let (rit0, rit1) = (td.s(a) + 0.55, if a == "11" { td.m("12") + td.ln("12") - 0.2 } else { td.m(a) + td.ln(a) - 0.2 });
            let tt = kr::Tider { inn: [td.s(a), td.s(a) + 0.4], rit: [rit0, rit1], vanta: [rit1 + 0.1, f0], ut: [f0 + 0.7, f0 + 1.4] };
            // affin(mesh, r) för varje bildruta: kortet står still, bara kameran rör sig
            let (vm, bb) = (scen.world_matrix(k), scen[k].as_mesh().unwrap().geometry.bounds());
            let r = SKR_R;
            let varld = |ix: f64, iy: f64| vm.transform_point3(vec3(bb.min.x + (bb.max.x - bb.min.x) * ((ix - r.ox) / r.w) as f32, bb.max.y + (bb.min.y - bb.max.y) * ((iy - r.oy) / r.h) as f32, 0.));
            let (cx, cy, d) = (r.W / 2., r.H / 2., r.W / 4.);
            let aff: Vec<[f64; 6]> = kams.iter().map(|c| {
                let ([x0, y0], [x1, y1], [x2, y2]) = (skarm(c, varld(cx, cy)), skarm(c, varld(cx + d, cy)), skarm(c, varld(cx, cy + d)));
                let (a, b2, c_, e) = ((x1 - x0) / d, (y1 - y0) / d, (x2 - x0) / d, (y2 - y0) / d);
                [a, b2, c_, e, x0 - a * cx - c_ * cy, y0 - b2 * cx - e * cy]
            }).collect();
            kritan.teckning(namn, "skridskor.png", &drag, r, move |t| aff[((t * FPS as f64).round() as usize).min(aff.len() - 1)], tt, [f0, f0 + 0.65], vanta, SKR_FARG);
        }

        // klistermärkena 1 och 2 (boken.js RAKNA): två vantar (04b), två skridskor (15b), två små skridskor (29e), två som åker (31b)
        let td = &tider;
        let slut_rad = |id: &str| td.s(id) + td.rr(id).d - 0.2;
        let o = |k: &str| td.ord.get(k).copied().unwrap_or_else(|| panic!("ORD.{k}"));
        let kp = |t: f64| v(td.kanin_pos(t));
        let al = |t: f64| td.ank_lage(t);
        let (fh, sida, bh) = (FH as f32, SIDA as f32, BH as f32);
        let mut rakna = vec![];
        for (i, (t0, sid)) in [(td.m("04b") + o("en04b"), -1.), (td.m("04b") + o("tva04b"), 1.)].into_iter().enumerate() {
            rakna.push(Rakna { t0, t1: slut_rad("04b"), i: i as u8, d: 0.065, q: kp(t0) + vec3(0.19 * sid, fh * 0.44, 0.03) });   // bredvid vanten
        }
        for (i, (p, sid)) in [(td.pa_l, -1.), (td.pa_r, 1.)].into_iter().enumerate() {
            rakna.push(Rakna { t0: p + 0.05, t1: slut_rad("15b"), i: i as u8, d: 0.055, q: kp(p) + vec3(0.10 * sid, 0.05, 0.03) });
        }
        for (i, &p) in td.apa.iter().enumerate() {
            let a = al(p + 0.05 + 0.4);
            rakna.push(Rakna { t0: p + 0.05, t1: slut_rad("29e"), i: i as u8, d: 0.035, q: vec3(a.x as f32 + 0.07 * if i == 1 { 1. } else { -1. }, sida + 0.012, a.z as f32 + 0.02) });   // vid fötterna
        }
        let m31 = td.m("31b");
        rakna.push(Rakna { t0: m31 + o("kan31b"), t1: slut_rad("31b"), i: 0, d: 0.09, q: kp(m31) + vec3(-0.20, fh * 0.62, 0.02) });   // bredvid huvudet
        { let a = al(m31); rakna.push(Rakna { t0: m31 + o("fag31b"), t1: slut_rad("31b"), i: 1, d: 0.09, q: vec3(a.x as f32, sida + bh + 0.09, a.z as f32) }); }

        let fx = Effekter::ny(&mut scen, &tider);
        Self { ljud, scen, renderer: bild::renderer(), gradering: ljuset.gradering, tider, korten, rigg: Rigg::kanel(), kam, skarpa, iris, parmen, noder, moln, figur, teck, halvor, anka, kritan, rakna, fx }
    }

    fn nod(&self, n: &str) -> &uppslag::Nod { &self.noder.iter().find(|(m, _)| m == n).unwrap().1 }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let (td, kt) = (&self.tider, &self.korten);
        let mut s = self.scen.clone();
        s[self.parmen].rotation = euler(kt.fall.parm(t) as f32, 0., 0.);
        for n in FAST {
            let (k, nod) = (kt.get(n), self.nod(n));
            let e = kt.fall.e(k, t, None);
            let (rx, y) = vik(k, e);
            s[nod.id].rotation = euler(rx as f32, 0., 0.);
            s[nod.id].position.y = y as f32;
            if let Some(f) = nod.flik { s[f].visible = flik_syns(e); }
            let skriv = e > 0.3;   // nedfällda kort skär inte hål i varandra
            for id in std::iter::once(nod.id).chain(s.descendants(nod.id)) { if let Some(m) = s[id].material_mut() { m.depth_write = skriv; } }
        }
        uppslag::moln(&mut s, &self.moln, t);
        // drivan gungar till när kaninen åker in, skälver när öronen poppar upp, duckar och när kaninen reser sig
        {
            let puff = td.s("18") + 0.42;
            let (mut b, mut h) = (0., 0.);
            for (a, k) in [(puff, 1.), (td.oraupp, 0.3), (td.duck + 0.4, 0.3), (td.ur[0] - 0.2, 0.35), (td.ur[0] + 0.1, 0.5), (td.ut[0] + 0.35, 0.3)] {
                let u = t - a; if !(0. ..=1.2).contains(&u) { continue; }
                let q = k * (-3.2 * u).exp() * kritan::rigg::mjuk(u / 0.06); b += 0.08 * q * (u * 18.).cos(); h -= 0.15 * q * (u * 18.).cos();
            }
            s[self.nod("driva-fram").id].scale = vec3((1. + b) as f32, (1. + h) as f32, 1.);
            s[self.nod("driva-bak").id].scale = vec3((1. + b / 2.) as f32, (1. + h / 2.) as f32, 1.);
        }
        // kritans saker: paret står kvar efter fyllningen tills halvorna poppar på fötterna, en i taget
        for (i, &(k, f, _, f1)) in self.teck.iter().enumerate() {
            let pop = if i == 0 { [td.pa_l, td.pa_r] } else { td.apa };
            s[k].visible = t >= f1 - 0.05 && t < f1 + 0.25;
            if let Some(f) = f { s[f].visible = t >= f1 && t < pop[1]; }
            for (j, &h) in self.halvor[i].iter().enumerate() {
                let p = pop[j];
                let sk = if t < p - 0.12 { 1. } else { 1. - e(t, p - 0.12, p) };
                s[h].visible = t >= f1 + 0.2 && sk > 0.01;
                s[h].scale = Vec3::splat((sk * (1. + 0.15 * gatek(t, p - 0.3, p - 0.1, 0.08))).max(0.01) as f32);
            }
        }

        let c = self.kam[((t * FPS as f64).round() as usize).min(self.kam.len() - 1)];
        let (pos, mal) = (v(c.pos), v(c.mal));
        let kamera = kamera_av(&c);

        // fågeln
        let al = td.ank_lage(t);
        s[self.anka].visible = al.syns;
        if al.syns {
            let mut ank = kt.ank.clone(); ank.y = al.y;
            let (rx, y) = vik(&ank, kt.fall.e(&ank, t, Some(1.)));
            s[self.anka].position = vec3(al.x as f32, y as f32, al.z as f32);
            s[self.anka].rotation = euler(rx as f32, 0., (al.rot * std::f64::consts::PI / 180.) as f32);
            s[self.anka].scale = vec3(al.sx as f32, al.sy as f32, 1.);
            let p = al.p;
            let svg = fagel::anka(ctx, &Anka { t: p.t, flax: p.flax, oppen: p.oppen, blink: p.blink, ben: p.ben, skr: p.skr, pick: p.pick });
            if let Some(im) = ctx.render_svgr(svg, fagel::FPX as u32, fagel::FPX as u32) {
                let tex = Arc::new(Texture::from_image(&im));
                if let Some(m) = s[self.anka].material_mut() { m.map = Some(tex.clone()); m.emissive_map = Some(tex); }
            }
        }

        // kaninen
        let kp = td.kanin(t);
        let mut fig = kt.fig.clone(); fig.y = kp[1];
        let e = kt.fall.e(&fig, t, None);
        let (rx, y) = vik(&fig, e);
        let dyk = {   // dyker in i drivan, lutar i snön så att ena örat kommer först
            let (dt, ou, du) = (td.drivtid, td.oraupp, td.duck);
            0.4 * bump(dt[1] - 0.3, dt[1] + 0.12, t, 0.14) + 0.16 * (e_(t, dt[1], dt[1] + 0.2) - e_(t, ou + 0.22, ou + 0.5))
                + 0.05 * (2. * std::f64::consts::PI * 0.55 * (t - ou - 0.75)).sin() * gatek(t, ou + 0.75, du + 0.1, 0.3)
        };
        let fid = self.figur.fram;
        s[fid].visible = t >= kt.fig.upp.unwrap();
        s[fid].position = vec3(kp[0] as f32, y as f32, kp[2] as f32);
        s[fid].rotation = euler(rx as f32, 0., -dyk as f32);
        self.figur.skugga(&mut s, e);
        if s[fid].visible {
            let dir = (mal - pos).normalize();
            let d = (vec3(kp[0] as f32, kp[1] as f32 + FH as f32 / 2., kp[2] as f32) - pos).dot(dir).max(0.1);
            let px = HEIGHT as f32 / 2. / (d * ((c.fov as f32).to_radians() / 2.).tan()) * en();
            let r = &self.rigg;
            let (f, p) = crate::kanin::pose(td, r, t);
            let vk = crate::kanin::vantar(r, &f, &p);   // vridVantar: vantens bredd följer armens vridning
            let (skl, skr) = td.skr(t);
            let sno = t >= td.ur[0] && t < td.sv("19") - 0.15 + 0.45;
            let bild = |namn: &'static str, tr: String| match ctx.get_image(namn) { Some(i) => fframes::svgr!(<image href={i.href()} width="1024" height="1024" transform={tr} />), None => Svgr::empty() };
            let lagg = |pl: Plats| -> Svgr<'a> { match pl {
                Plats::EfterMage => { let tuss = if sno { bild("snotuss.png", "translate(438 132) scale(0.15)".into()) } else { Svgr::empty() };
                    fframes::svgr!(<g>{tuss}{bild("pannband.png", String::new())}</g>) }
                Plats::Ora(i) if sno => bild("snotuss.png", format!("translate({} 14) scale(0.11)", if i == 0 { 296 } else { 628 })),
                Plats::Ben(i) if [skl, skr][i] => bild(if i == 0 { "skridsko-l.png" } else { "skridsko-r.png" }, String::new()),
                Plats::Arm(i) => { let (h, rot, n) = if i == 0 { ([135., 643.], -135., "vante-l.png") } else { ([875., 642.], 135., "vante-r.png") };
                    match ctx.get_image(n) { Some(im) => fframes::svgr!(<image href={im.href()} width="448" height="685" transform={format!("translate({} {}) rotate({rot}) scale({:.4} .26) translate(-224 -500)", h[0], h[1], 0.26 * vk[i])} />), None => Svgr::empty() } }
                _ => Svgr::empty(),
            } };
            let svg = kanel::rita(ctx, &f, &p, px as f64, t, &Tillagg { lagg: &lagg, byt_ben: [skl, skr] });
            self.figur.satt(&mut s, ctx, svg, KANIN_TON, e);
        }
        // kaninens kort i världen (fig2varld): bildens px → världen
        let fig_m = Mat4::from_rotation_translation(s[fid].rotation, s[fid].position);
        let fig2varld = |x: f64, y: f64| fig_m.transform_point3(vec3(((x - 512.) * E) as f32, ((FOT - y) * E) as f32, 0.01));
        if let Ok(d) = std::env::var("DOLJ") {   // DOLJ når också figuren och fågeln, som läggs till efter glTF-noderna
            for (namn, id) in [("figur", fid), ("anka", self.anka)] { if d.split(',').any(|x| x == namn) { s[id].visible = false; } }
        }
        let kam_rot = Quat::from_mat4(&kamera.view_matrix().inverse());
        let kanin_syns = s[fid].visible;
        self.fx.stall(&mut s, td, t, kp, &al, kanin_syns, &fig2varld, kam_rot);

        // #ov: kritan, klistermärkena och gnistorna
        let mut ov: Vec<Svgr<'a>> = vec![self.kritan.rita(ctx, t)];
        for r in &self.rakna {
            if t < r.t0 - 0.4 || t > r.t1 + 0.4 { continue; }
            let ([x, y], [_, y2]) = (skarm(&kamera, r.q), skarm(&kamera, r.q + vec3(0., r.d as f32, 0.)));
            ov.push(klistermarke(t, &Marke { x, y, d: (y - y2).abs(), t0: r.t0, t1: r.t1, siffra: r.i + 1, tilt: if r.i > 0 { 4. } else { -5. }, rit_fran: -0.12 }));
        }
        // rad 17: fartstreck bakom kaninen (det går fort), korta vita krit-streck som tonar in och ut
        {
            let k = gatek(t, td.s("17") + 0.1, td.drivtid[1] - 0.1, 0.3);
            if k > 0. {
                let (a, b) = (td.kanin_pos(t - 0.12), td.kanin_pos(t));
                for (j, hy) in [(0., 0.06), (1., 0.14), (2., 0.22)] {
                    let ph = (t * 3. + j * 0.37) % 1.;
                    let op = k * (0.35 + 0.65 * (PI * ph).sin());
                    let [x1, y1] = skarm(&kamera, vec3(b[0] as f32, (b[1] + hy) as f32, (b[2] + 0.05) as f32));
                    let [x0, y0] = skarm(&kamera, vec3(a[0] as f32, (a[1] + hy) as f32, (a[2] + 0.05) as f32));
                    let (dx, dy) = (x1 - x0, y1 - y0);
                    let l = dx.hypot(dy); let l = if l == 0. { 1. } else { l };
                    let (ux, uy) = (dx / l, dy / l);
                    let (bak, l2) = (120. + 30. * j + 80. * ph, 110. + 40. * (1. - ph));
                    let (ax, ay, bx, by, o) = (x1 - ux * bak, y1 - uy * bak, x1 - ux * (bak + l2), y1 - uy * (bak + l2), (op * 1.2).min(1.));
                    ov.push(fframes::svgr!(<line x1={ax} y1={ay} x2={bx} y2={by} stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity={o} />));
                }
            }
        }
        for (a, x) in [(td.pa_l, 390.), (td.pa_r, 630.)] { ov.push(glimt(t, a, skarm(&kamera, fig2varld(x, 930.)), 55., 3, 44.)); }
        for &a in &td.apa { ov.push(glimt(t, a, skarm(&kamera, vec3(al.x as f32, (SIDA + 0.02) as f32, (al.z + 0.01) as f32)), 40., 3, 44.)); }
        let (ringin, varv) = (td.m("33") + td.ord["ring"] - 0.1, 1.7);
        for i in 0..=12 {   // glittret springer runt ringen
            let [x, z] = pa(90. + i as f64 * 30.);
            let sist = i == 12;
            ov.push(glimt(t, ringin + i as f64 * varv / 12., skarm(&kamera, vec3(x as f32, (SIDA + 0.01) as f32, z as f32)), if sist { 80. } else { 50. }, if sist { 5 } else { 3 }, 44.));
        }
        // kritirisen (uppslag.js kritiris, SLUTET.iris)
        if let Some((t0, cc)) = self.iris { ov.extend(kritiris(t, t0, skarm(&kamera, v(cc)))); }
        // skärpedjupet (djupskarpa, NYLJUS): fokus på vyns mål; kaninen är skarp när den syns i bild och står närmare än målet, tonat vid bildkanten
        let sk = self.skarpa[((t * FPS as f64).round() as usize).min(self.skarpa.len() - 1)];
        let fig = s[fid].visible.then(|| s[fid].position + vec3(0., (FH / 2.) as f32, 0.));
        let fokus = bild::fokus(&kamera, pos, mal, v(sk.mal), fig);
        let kamera = kamera.bokeh(fokus as f32, (sk.ap * 1.8) as f32, (sk.blur * 1.5) as f32);
        (self.renderer.render(&s, &kamera), fframes::svgr!(<g>{ov}</g>))
    }
}
fn en() -> f32 { E as f32 }
fn e_(t: f64, a: f64, b: f64) -> f64 { e(t, a, b) }

impl Default for Video072 { fn default() -> Self { Self::new() } }
impl std::fmt::Debug for Video072 { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Video072") } }

impl Video for Video072 {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.tider.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (bild, ov) = self.bild(frame.seconds() as f64, ctx);
        bild::ram(&bild, self.gradering, ov)
    }
}
