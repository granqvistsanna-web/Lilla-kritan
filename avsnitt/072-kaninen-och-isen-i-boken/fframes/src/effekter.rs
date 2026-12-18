//! 072:s effekter i 3D, ur boken.js: kontaktskuggorna under kaninen och fågeln, spåren i isen och ringen,
//! glansen som glider över isen, snöfallet, snöbitarna (yr) och snömolnet i dyket.
//! Allt byggs en gång i `ny` och ställs varje bildruta i `stall` på en klon av scenen.
use crate::tider::*;
use kritan::kamera::V3;
use fframes::three_d::*;
use std::sync::Arc;

/// DRIVA ur uppslaget.js (bakre halvan av drivan), DRIVAN och FRAMD ur boken.js
const DRIVA: [f64; 2] = [1.00, 0.12];
const DRIVAN: [f64; 2] = [DRIVA[0] - 0.01, DRIVA[1] + 0.03];
const FRAMD: [f64; 2] = [0.88, 0.32];
const PICKNER: [f64; 2] = [0.34, 0.70];
const VARV: f64 = 1.7;
const GW: u32 = 512;   // glansens duk: 512 × round(512 · 0,42 / 0,90)
const GH: u32 = 239;

fn f(x: f64) -> f32 { x as f32 }
fn hex(s: &str) -> Rgb { Rgb::hex(u32::from_str_radix(s.trim_start_matches('#'), 16).unwrap_or(0)) }
fn basic(farg: Rgb, op: f32) -> Material { let mut m = Material::unlit(farg).opacity(op).transparent(); m.depth_write = false; m }

/// ett spår (band1): två rader punkter längs ellipsen; geo[k] är bandet till och med segment k, byggt en gång
/// (en ny geometri per bildruta krockade i fframes cache med andra kort)
struct Rad1 { id: NodeId, geo: Vec<Arc<Geometry>> }
struct Band { me: Rad1, kant: Rad1 }

fn rad1(s: &mut Scene, th0: f64, th1: f64, n: usize, w: f64, m: Material, dy: f64) -> Rad1 {
    let p = (0..n).flat_map(|i| {
        let th = th0 + (th1 - th0) * i as f64 / (n - 1) as f64;
        let (a, [x, z]) = (th.to_radians(), pa(th));
        let (nx, nz) = (a.cos() / RA, a.sin() / RB);
        let l = nx.hypot(nz);
        let d = w / 2. * (1. + 0.07 * (a * 9.).sin() + 0.04 * (a * 23.).sin());
        [vec3(f(x + nx / l * d), 0., f(z + nz / l * d)), vec3(f(x - nx / l * d), 0., f(z - nz / l * d))]
    }).collect::<Vec<Vec3>>();
    let geo = (0..n).map(|k| {
        let idx: Vec<u32> = (1..=k as u32).flat_map(|i| { let j = 2 * i; [j - 2, j - 1, j, j - 1, j + 1, j] }).collect();
        let m = 2 * (k + 1);
        Arc::new(Geometry::new(p[..m].to_vec(), vec![Vec3::Y; m], vec![Vec2::ZERO; m], idx))
    }).collect();
    let mut node = Node::mesh(Geometry::default(), m); node.position.y = f(SIDA + dy); node.visible = false;
    if let Some(me) = node.mesh_mut() { me.cast_shadow = false; }
    Rad1 { id: s.add(node), geo }
}
/// band(): det vita repade strecket och en mjukt blå kant under (0,0025 bredare på varje sida).
/// Båda skriver djup (fframes sorterar blandat efter mitten: isen kunde annars ritas över spåret); vendor-lappen kastar ingen punkt, alfa ≥ 0,5.
fn band(s: &mut Scene, th0: f64, th1: f64, n: usize, w: f64, op: [f32; 2], dy: f64) -> Band {
    let mat = |c: &str, o: f32| { let mut m = basic(hex(c), o); m.depth_write = true; m };
    Band { me: rad1(s, th0, th1, n, w, mat("#FFFFFF", op[0]), 0.0016 + dy), kant: rad1(s, th0, th1, n, w + 0.005, mat("#8DB2D6", op[1]), 0.0013 + dy) }
}
/// visaBand: andelen u av bandet syns
fn visa(s: &mut Scene, b: &Band, u: f64) {
    for r in [&b.me, &b.kant] {
        let k = (u * (r.geo.len() - 1) as f64).round() as usize;
        s[r.id].visible = u > 0.004 && k > 0;
        if s[r.id].visible { if let Some(m) = s[r.id].mesh_mut() { m.geometry = r.geo[k].clone(); } }
    }
}

/// ISSKUGGA: canvasens radiella toning (256 × 96, setTransform skalar y med 96/256, så mitten hamnar på rad 18)
fn isskugga() -> Arc<Texture> {
    let stopp = [(0., [70., 105., 150., 0.42]), (0.5, [80., 115., 160., 0.22]), (1., [90., 125., 170., 0.])];
    Arc::new(Texture::from_fn_data(256, 96, true, move |u, v| {
        let (px, py) = (u as f64 * 256., v as f64 * 96. / (96. / 256.));
        let r = ((px - 128.).hypot(py - 48.) / 128.).min(1.);
        let i = if r < 0.5 { 0 } else { 1 };
        let k = (r - stopp[i].0) / 0.5;
        let c: Vec<f64> = (0..4).map(|j| stopp[i].1[j] + (stopp[i + 1].1[j] - stopp[i].1[j]) * k).collect();
        [c[0] as u8, c[1] as u8, c[2] as u8, (c[3] * 255.).round() as u8]
    }))
}
/// MOLNPUFF: vit i mitten, 0,95 vid 0,62, genomskinlig i kanten
fn puff_tex() -> Arc<Texture> {
    Arc::new(Texture::from_fn_data(128, 128, true, |u, v| {
        let r = ((u as f64 - 0.5).hypot(v as f64 - 0.5) * 2.).min(1.);
        let a = if r < 0.62 { 1. - 0.05 * r / 0.62 } else { 0.95 * (1. - (r - 0.62) / 0.38) };
        [255, 255, 255, (a * 255.).round() as u8]
    }))
}
/// glans(t): ett ljust snett band (linjär toning) i en ellips, u = 0–1 genom svepet
fn glans_tex(u: f64) -> Arc<Texture> {
    let (w, h) = (GW as f64, GH as f64);
    let c = (-0.3 + 1.6 * e5(u)) * w;
    let (p0, d) = ([c - 70., 0.], [140., h * 0.3]);
    let a = 0.55 * (std::f64::consts::PI * u).sin();
    Arc::new(Texture::from_fn_data(GW, GH, true, move |uu, vv| {
        let (x, y) = (uu as f64 * w, vv as f64 * h);
        if ((x - w / 2.) / (w / 2.)).powi(2) + ((y - h / 2.) / (h / 2.)).powi(2) > 1. { return [255, 255, 255, 0]; }
        let s = (((x - p0[0]) * d[0] + (y - p0[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1])).clamp(0., 1.);
        [255, 255, 255, (a * (1. - (2. * s - 1.).abs()) * 255.).round() as u8]
    }))
}

pub struct Effekter {
    spar: Vec<Band>,
    aspar: Vec<Band>,
    ring: Band,
    kskugga: NodeId,
    askugga: NodeId,
    glans: NodeId,
    glanstid: [(f64, f64); 3],
    flingor: Vec<(NodeId, f64, f64, f64, f64)>,
    bitar: Vec<NodeId>,
    puffar: Vec<NodeId>,
    ringin: f64,
    puff: f64,
    snoskak: f64,
    oppna: f64,
    stang: f64,
    flisor: Vec<f64>,
}

impl Effekter {
    pub fn ny(s: &mut Scene, td: &Tider) -> Self {
        let spar = td.gl.iter().map(|g| band(s, g.t0, g.t1, 96, 0.014, [0.8, 0.5], 0.)).collect();
        let aspar = td.agl.iter().map(|g| band(s, g.t0, g.t1, 64, 0.011, [0.8, 0.5], 0.)).collect();
        let ring = band(s, 90., 450., 256, 0.019, [1.0, 0.6], 0.0002);
        // kontaktskuggorna: samma material i JS, så fågelns skugga får kaninens opacitet
        let skugga = |s: &mut Scene, w: f32, h: f32, tex: &Arc<Texture>| {
            let mut n = Node::mesh(Geometry::plane(w, h).rotate_x(-std::f32::consts::FRAC_PI_2), basic(Rgb::linear(1., 1., 1.), 1.).map(tex.clone()));
            n.visible = false; s.add(n)
        };
        let st = isskugga();
        let (kskugga, askugga) = (skugga(s, 0.24, 0.07, &st), skugga(s, 0.10, 0.032, &st));
        let mut gn = Node::mesh(Geometry::plane(1.80 * 0.955, 0.84 * 0.9).rotate_x(-std::f32::consts::FRAC_PI_2), basic(Rgb::linear(1., 1., 1.), 1.));
        gn.position = vec3(-0.05, f(SIDA + 0.0019), 0.10); gn.visible = false;
        let glans = s.add(gn);
        let flingor = (0..90).map(|i| {
            let i_ = i as f64;
            let mut n = Node::mesh(Geometry::sphere(0.005, 8, 6), basic(Rgb::linear(1., 1., 1.), 0.85));
            n.scale = Vec3::splat(f(0.6 + 0.8 * ((i_ * 0.618) % 1.))); n.visible = false;
            (s.add(n), -1.6 + (i_ * 0.7317) % 3.2, -0.55 + (i_ * 0.4179) % 1.45, (i_ * 0.931) % 20., 16. + 7. * ((i_ * 0.377) % 1.))   // mjukare än boken.js (11–16 s): långsammare fall (Sanna 2026-12-18 "snow can fall a bit softer")
        }).collect();
        let bitar = (0..48).map(|_| { let mut n = Node::mesh(Geometry::sphere(0.0048, 8, 6), basic(Rgb::linear(1., 1., 1.), 1.)); n.visible = false; s.add(n) }).collect();
        let pt = puff_tex();
        let puffar = (0..9).map(|_| { let mut n = Node::mesh(Geometry::plane(1., 1.), basic(Rgb::linear(1., 1., 1.), 1.).map(pt.clone())); n.visible = false; s.add(n) }).collect();
        let mut flisor = vec![td.s("18") + 0.05];
        flisor.extend(td.stopp.iter().map(|b| b - 0.12));
        flisor.extend([td.duns34 - 0.5, td.vingel, td.s("17") + 0.5, td.s("17") + 1.4, td.s("17") + 2.3]);
        Effekter {
            spar, aspar, ring, kskugga, askugga, glans, flingor, bitar, puffar, flisor,
            glanstid: [(td.s("03") + 0.3, 1.4), (td.s("35") + 0.3, 1.8), (td.m("41") + 0.3, 1.2)],
            ringin: td.m("33") + td.ord["ring"] - 0.1,
            puff: td.s("18") + 0.42,
            snoskak: td.sv("19") - 0.15,
            oppna: td.s("02"),
            stang: td.s("slut"),
        }
    }

    /// stall(t): kp = kaninens läge med jippi, al = fågeln, fig2varld = kaninens bild-px → världen, kam = kamerans vridning (puffarna vänds mot den)
    pub fn stall(&self, s: &mut Scene, td: &Tider, t: f64, kp: V3, al: &AnkLage, kanin_syns: bool, fig2varld: &dyn Fn(f64, f64) -> Vec3, kam: Quat) {
        // spåren och ringen
        for (b, g) in self.spar.iter().zip(&td.gl) { visa(s, b, if t < g.a { 0. } else { Tider::glid_u(g, t) }); }
        for (b, g) in self.aspar.iter().zip(&td.agl) { visa(s, b, if t < g.a + 0.6 { 0. } else { Tider::ag_u(g, t) }); }
        visa(s, &self.ring, if t < self.stang + 0.8 { k01((t - self.ringin) / VARV) } else { 0. });

        // kaninens kontaktskugga, och fågelns med samma opacitet (delat material i JS)
        let (l, r) = td.skr(t);
        let h: f64 = (kp[1] - IS_Y - LYFT * if l || r { 1. - td.sitt34(t) } else { 0. }).max(0.);
        let dold = kp[1] < IS_Y - 0.05;
        let op = f((1. - 5. * h).max(0.3));
        s[self.kskugga].visible = kanin_syns && !dold && t < self.stang - 0.3;
        s[self.kskugga].position = vec3(f(kp[0]), f(SIDA + 0.0024), f(kp[2] + 0.012));
        s[self.kskugga].scale = Vec3::splat(f((1. - 4. * h).max(0.5)));
        s[self.askugga].visible = al.syns && al.mark && t < self.stang + 0.3;
        s[self.askugga].position = vec3(f(al.x + 0.004 * al.sx.signum()), f(SIDA + 0.0021), f(al.z + 0.004));
        for id in [self.kskugga, self.askugga] { if let Some(m) = s[id].material_mut() { m.opacity = op; } }

        // glansen
        let g = self.glanstid.iter().find(|&&(a, d)| t > a && t < a + d);
        s[self.glans].visible = g.is_some();
        if let Some(&(a, d)) = g { if let Some(m) = s[self.glans].material_mut() { m.map = Some(glans_tex((t - a) / d)); } }

        // snöbitarna (yr): samma 48 bitar, senare anrop skriver över tidigare
        for &b in &self.bitar { s[b].visible = false; }
        let mut yr = |t0: f64, o: Vec3, n: usize, r: f64, upp: f64, fall: f64, off: usize| {
            if t < t0 || t > t0 + 0.9 { return; }
            let u = t - t0;
            for i in 0..n {
                let (b, a, q) = (self.bitar[off + i], i as f64 * 2.4 + 0.6, 1. - (-3.2 * u).exp());
                let d = r * (0.25 + 0.75 * ((i as f64 * 0.618) % 1.));
                s[b].visible = true;
                s[b].position = vec3(o.x + f(a.cos() * d * q), o.y + f(upp * (0.5 + 0.5 * a.sin()) * q - fall * 0.5 * u * u), o.z + 0.012);
                s[b].scale = Vec3::splat(f(0.6 + 0.5 * ((i as f64 * 0.61) % 1.)));
                if let Some(m) = s[b].material_mut() { m.opacity = f(1. - u / 0.9); }
            }
        };
        let v = |x: f64, y: f64, z: f64| vec3(f(x), f(y), f(z));
        yr(self.puff, v(DRIVA[0] - 0.02, SIDA + 0.12, DRIVA[1] + 0.1), 22, 0.2, 0.17, 0.9, 0);   // puffen
        yr(self.puff + 0.35, v(DRIVA[0] - 0.03, SIDA + 0.30, DRIVA[1] + 0.11), 8, 0.07, 0.02, 1.4, 22);   // klumpar som faller tillbaka
        for (a, dx) in [(td.oraupp + 0.06, -0.06), (td.oraupp + 0.3, 0.08), (td.duck + 0.42, 0.), (td.ur[0] + 0.12, 0.)] {
            yr(a, v(DRIVAN[0] + dx, SIDA + 0.13, DRIVAN[1] + 0.07), 8, 0.06, 0.05, 0.9, 40);   // smulor när öronen och huvudet kommer upp
        }
        yr(td.ut[1] - 0.04, v(FRAMD[0], SIDA + 0.01, FRAMD[1] + 0.02), 10, 0.10, 0.03, 0.5, 0);   // landar i snön
        for &a in &td.pick { for n in PICKNER { yr(a + n, v(al.x - 0.078, SIDA + 0.004, al.z + 0.01), 4, 0.018, 0.016, 0.5, 40); } }   // isflisor från näbben
        yr(self.snoskak + 0.1, fig2varld(512., 120.), 12, 0.10, 0.05, 0.9, 0);   // snön skakas av huvudet
        for &a in &self.flisor { yr(a, fig2varld(512., 945.), 9, 0.06, 0.035, 0.6, 30); }   // isflisor vid skenorna

        // snömolnet i dyket
        let np = self.puffar.len() as f64;
        for (i, &q) in self.puffar.iter().enumerate() {
            let i_ = i as f64;
            let u = (t - self.puff - 0.02 * i_) / (0.7 + 0.05 * (i % 3) as f64);
            let a = (i_ + 0.5) / np * std::f64::consts::PI;
            s[q].visible = u > 0. && u < 1.;
            if !s[q].visible { continue; }
            let r = 1. - (1. - u).powi(3);
            s[q].position = v(DRIVA[0] - 0.02 + a.cos() * (0.08 + 0.14 * r), SIDA + 0.10 + a.sin() * (0.02 + 0.10 * r), DRIVA[1] + 0.1 + 0.003 * i_);
            s[q].rotation = kam;
            s[q].scale = Vec3::splat(f((0.07 + 0.10 * r) * (0.8 + 0.4 * ((i_ * 0.618) % 1.))));
            if let Some(m) = s[q].material_mut() { m.opacity = f(0.9 * (1. - u).powf(1.3) * (u * 12.).min(1.)); }
        }

        // snöfallet; flingor framför en figur tonas bort
        let in_ = e(t, self.oppna + 1.0, self.oppna + 3.0) * (1. - e(t, self.stang - 0.6, self.stang));
        let mut figs = vec![(kp[0], kp[2], 0.17, 0.40)];
        if al.syns { figs.push((al.x, al.z, 0.10, 0.20)); }
        for &(fl, x, z, fas, fart) in &self.flingor {
            let u = ((t + fas) % fart) / fart;
            let p = v(x + 0.055 * (t * 0.32 + fas * 2.1).sin(), SIDA + (1. - u) * 1.15, z + 0.02 * (t * 0.27 + fas).cos());   // vidare, lugnare sväng
            let mut fri: f64 = 1.;
            for &(fx, fz, w, hh) in &figs { if p.z as f64 > fz - 0.06 && (p.y as f64) < SIDA + hh + 0.12 { fri = fri.min(k01(((p.x as f64 - fx).abs() - w) / 0.08)); } }
            let o = 0.75 * in_ * fri * (u * 8.).min(1.).min((1. - u) * 6.);   // tonas mjukt in och ut mot marken
            s[fl].visible = in_ > 0.01 && o > 0.01;
            s[fl].position = p;
            if let Some(m) = s[fl].material_mut() { m.opacity = f(o); }
        }
    }
}
