//! Flow-nallens bildpunkter: nycklingen, ansiktet i kod och den vita kanten, samma räkning som ../../nalle-flow/lagg-pa.py (facit)
//! men bara i rutan runt nallen. Läget per bildruta kommer ur nalle-tabell.py. Bara std, så att kärnan kan provas för sig.
use std::io::{BufRead, Read};

type P = [f64; 2];
/// en bildruta ur klippet, beskuren till det som inte är grönt
struct Ruta { x: i32, y: i32, w: usize, h: usize, px: Vec<u8> }
struct Klipp { fil: String, w: usize, h: usize, rutor: Vec<Option<Ruta>> }
#[derive(Clone, Default)]
struct Ansikte { bl: f64, glad: bool, ga: f64, fo: f64, bryn: f64, b: [f64; 4], tk: f64, tv: f64, egen: bool, kind: [f64; 3], r: f64, og: [(P, f64); 2], ki: [(P, f64); 2], gr: f64, mun: f64, yaw: f64, n: P, nb: f64, nr: f64, kakao: bool }
#[derive(Clone)]
struct Nalle { klipp: usize, i: usize, vikt: f64, k: f64, m: P, sk: f64, vrid: f64, c: P, pad: i32, lyft: f64, ansikte: Option<Ansikte> }
pub struct Tabell { klipp: Vec<Klipp>, rutor: Vec<(bool, Vec<Nalle>)> }
/// färdig bild: platsen i 1920 × 1080 och förmultiplicerad RGBA
pub struct Bild { pub x: i32, pub y: i32, pub w: usize, pub h: usize, pub rgba: Vec<u8> }

const W: i32 = 1920;
const H: i32 = 1080;
const BRUN: [f32; 3] = [58., 36., 24.];
const MUN: [f32; 3] = [74., 44., 28.];
const KIND: [f32; 3] = [240., 132., 120.];
const BRYNF: [f32; 3] = [142., 90., 52.];
const VIT: f32 = 253.;

fn mjuk(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }

impl Tabell {
    /// läser tabellen och de bildrutor ur klippen som delen använder
    pub fn las(fil: &str) -> Self {
        let text = std::fs::read_to_string(fil).unwrap_or_else(|e| panic!("{fil}: {e}"));
        let (mut klipp, mut rutor): (Vec<Klipp>, Vec<(bool, Vec<Nalle>)>) = (vec![], vec![]);
        for rad in text.lines() {
            let (vad, rest) = rad.split_once(' ').expect("rad");
            match vad {
                "klipp" => { let mut d = rest.splitn(3, ' '); let mut tal = || d.next().unwrap(); let (w, h) = (tal().parse().unwrap(), tal().parse().unwrap()); klipp.push(Klipp { w, h, fil: tal().to_string(), rutor: vec![] }); }
                "ruta" => rutor.push((rest == "1", vec![])),
                "nalle" => {
                    let v: Vec<f64> = rest.split(' ').map(|x| x.parse().expect("tal")).collect(); let mut v = v.into_iter(); let mut t = || v.next().expect("för få tal");
                    let mut n = Nalle { klipp: t() as usize, i: t() as usize, vikt: t(), k: t(), m: [t(), t()], sk: t(), vrid: t(), c: [t(), t()], pad: t() as i32, lyft: t(), ansikte: None };
                    if t() > 0. {
                        n.ansikte = Some(Ansikte { bl: t(), glad: t() > 0., ga: t(), fo: t(), bryn: t(), b: [t(), t(), t(), t()], tk: t(), tv: t(), egen: t() > 0., kind: [t(), t(), t()], r: t(),
                            og: [([t(), t()], t()), ([t(), t()], t())], ki: [([t(), t()], t()), ([t(), t()], t())], gr: t(), mun: t(), yaw: t(), n: [t(), t()], nb: t(), nr: t(), kakao: t() > 0. });
                    }
                    rutor.last_mut().expect("ruta").1.push(n);
                }
                x => panic!("okänd rad {x}"),
            }
        }
        std::thread::scope(|s| for (id, k) in klipp.iter_mut().enumerate() {
            let behovs: std::collections::BTreeSet<usize> = rutor.iter().flat_map(|r| &r.1).filter(|n| n.klipp == id).map(|n| n.i).collect();
            s.spawn(move || k.las(&behovs));
        });
        Tabell { klipp, rutor }
    }
    /// sitter nallen bakom bussens fönster (true) eller framför hela bilden
    pub fn ute(&self, j: usize) -> bool { self.rutor.get(j).is_some_and(|r| r.0) }
    pub fn bild(&self, j: usize) -> Option<Bild> {
        let (ute, nallar) = self.rutor.get(j)?;
        let lager: Vec<(f64, Lager)> = nallar.iter().filter_map(|n| Some((n.vikt, nalle(self.klipp[n.klipp].rutor[n.i].as_ref()?, n, *ute)?))).collect();
        let x0 = lager.iter().map(|l| l.1.x).min()?; let y0 = lager.iter().map(|l| l.1.y).min()?;
        let x1 = lager.iter().map(|l| l.1.x + l.1.w as i32).max()?; let y1 = lager.iter().map(|l| l.1.y + l.1.h as i32).max()?;
        let (w, h) = ((x1 - x0) as usize, (y1 - y0) as usize); let mut ut = vec![[0f32; 4]; w * h];
        for (v, l) in &lager { for y in 0..l.h { let a = (y + (l.y - y0) as usize) * w + (l.x - x0) as usize;
            for (u, p) in ut[a..a + l.w].iter_mut().zip(&l.px[y * l.w..]) { for c in 0..4 { u[c] += p[c] * *v as f32; } } } }
        let rgba = ut.iter().flat_map(|p| { let a = (p[3] * 255. + 0.5) as u8; [((p[0] + 0.5) as u8).min(a), ((p[1] + 0.5) as u8).min(a), ((p[2] + 0.5) as u8).min(a), a] }).collect();
        Some(Bild { x: x0, y: y0, w, h, rgba })
    }
}

impl Klipp {
    fn las(&mut self, behovs: &std::collections::BTreeSet<usize>) {
        let (w, h) = (self.w, self.h); let Some(&sist) = behovs.last() else { return };
        let mut p = std::process::Command::new("ffmpeg").args(["-v", "error", "-i", &self.fil, "-vf", &format!("scale={w}:{h}:flags=lanczos"), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]).stdout(std::process::Stdio::piped()).spawn().expect("ffmpeg");
        let mut inn = std::io::BufReader::new(p.stdout.take().unwrap()); let mut b = vec![0u8; w * h * 3];
        for i in 0..=sist {
            if inn.fill_buf().map_or(true, |x| x.is_empty()) { panic!("{}: bara {i} rutor, {sist} behövs", self.fil); }
            inn.read_exact(&mut b).expect("ruta"); self.rutor.push(behovs.contains(&i).then(|| beskar(&b, w, h)));
        }
        let _ = p.kill(); let _ = p.wait();
    }
}
/// alfa ur grönt, som nyckla() i lagg-pa.py
fn alfa(p: &[u8]) -> f32 { (1. - (p[1] as f32 - p[0].max(p[2]) as f32 - 8.) / 70.).clamp(0., 1.) }
/// rutan runt nallen med luft, på jämna 8 px så att den kan halveras
fn beskar(b: &[u8], w: usize, h: usize) -> Ruta {
    let (mut x0, mut x1, mut y0, mut y1) = (w, 0, h, 0);
    for y in 0..h { let r = &b[y * w * 3..(y + 1) * w * 3]; let mut med = |x: usize| alfa(&r[x * 3..x * 3 + 3]) > 0.;
        if let Some(a) = (0..w).find(|&x| med(x)) { let z = (0..w).rev().find(|&x| med(x)).unwrap(); x0 = x0.min(a); x1 = x1.max(z + 1); y0 = y0.min(y); y1 = y + 1; } }
    if x1 == 0 { (x0, x1, y0, y1) = (0, 8, 0, 8); }
    let ner = |v: usize| v.saturating_sub(24) / 8 * 8; let upp = |v: usize, m: usize| ((v + 24).div_ceil(8) * 8).min(m);
    let (x0, x1, y0, y1) = (ner(x0), upp(x1, w), ner(y0), upp(y1, h));
    Ruta { x: x0 as i32, y: y0 as i32, w: x1 - x0, h: y1 - y0, px: (y0..y1).flat_map(|y| &b[(y * w + x0) * 3..(y * w + x1) * 3]).copied().collect() }
}
/// halva storleken, medel av 2 × 2
fn halv(r: &Ruta) -> Ruta {
    let (w, h) = (r.w / 2, r.h / 2); let mut px = Vec::with_capacity(w * h * 3); let q = |x: usize, y: usize| r.px[y * r.w * 3 + x] as u32;
    for y in 0..h { for x in 0..w { for c in 0..3 { let a = x * 6 + c; px.push(((q(a, 2 * y) + q(a + 3, 2 * y) + q(a, 2 * y + 1) + q(a + 3, 2 * y + 1) + 2) / 4) as u8); } } }
    Ruta { x: r.x / 2, y: r.y / 2, w, h, px }
}

struct Lager { x: i32, y: i32, w: usize, h: usize, px: Vec<[f32; 4]> }
/// kubiska vikter (a = −0,75, som OpenCV) per målpixel: första källpixeln och fyra vikter
fn kubisk(m0: i32, n: usize, skift: f64, s: f64, kalla0: i32, kn: usize) -> Vec<([usize; 4], [f32; 4])> {
    (0..n).map(|i| { let u = ((m0 + i as i32) as f64 - skift) / s; let f = u.floor(); let t = (u - f) as f32; let a = -0.75f32;
        let v0 = ((a * (t + 1.) - 5. * a) * (t + 1.) + 8. * a) * (t + 1.) - 4. * a; let v1 = ((a + 2.) * t - (a + 3.)) * t * t + 1.; let r = 1. - t; let v2 = ((a + 2.) * r - (a + 3.)) * r * r + 1.;
        let b = f as i64 - kalla0 as i64; (std::array::from_fn(|k| (b + k as i64 - 1).clamp(0, kn as i64 - 1) as usize), [v0, v1, v2, 1. - v0 - v1 - v2]) }).collect()
}
/// Gaussoskärpa med OpenCV:s kärna; speglad i bildens kant, noll utanför rutan annars
fn gauss(v: &mut Vec<f32>, w: usize, h: usize, sigma: f64) {
    let r = (((sigma * 8. + 1.).round() as usize) | 1) / 2; let k: Vec<f32> = (0..=r).map(|i| (-0.5 * (i as f64 / sigma).powi(2)).exp() as f32).collect(); let s = k[0] + 2. * k[1..].iter().sum::<f32>();
    let sp = |i: i64, n: usize| { let n = n as i64; if n == 1 { 0 } else { let i = i.rem_euclid(2 * n - 2); (if i < n { i } else { 2 * n - 2 - i }) as usize } };
    let mut t = vec![0f32; w * h]; let mut rad = vec![0f32; w + 2 * r];
    for y in 0..h { let q = &v[y * w..(y + 1) * w]; for (i, z) in rad.iter_mut().enumerate() { *z = q[sp(i as i64 - r as i64, w)]; }
        for (x, z) in t[y * w..(y + 1) * w].iter_mut().enumerate() { let mut a = k[0] * rad[x + r]; for i in 1..=r { a += k[i] * (rad[x + r - i] + rad[x + r + i]); } *z = a / s; } }
    v.fill(0.);
    for y in 0..h { let ut = &mut v[y * w..(y + 1) * w]; for i in -(r as i64)..=r as i64 { let q = sp(y as i64 + i, h) * w; let f = k[i.unsigned_abs() as usize] / s; for (z, a) in ut.iter_mut().zip(&t[q..q + w]) { *z += f * a; } } }
}
/// avståndet till närmaste pixel där `noll` är sann, med OpenCV:s 5 × 5-steg (1; 1,4; 2,1969)
fn avstand(noll: impl Fn(usize) -> bool, w: usize, h: usize) -> Vec<f32> {
    const G: [(i64, i64, f32); 8] = [(-1, 0, 1.), (0, -1, 1.), (-1, -1, 1.4), (1, -1, 1.4), (-2, -1, 2.1969), (2, -1, 2.1969), (-1, -2, 2.1969), (1, -2, 2.1969)];
    let (b, bw) = (2usize, w + 4); let mut d = vec![1e6f32; bw * (h + 4)];
    for y in 0..h { for x in 0..w { let p = (y + b) * bw + x + b; d[p] = if noll(y * w + x) { 0. } else { G.iter().fold(1e6, |m, g| m.min(d[(p as i64 + g.1 * bw as i64 + g.0) as usize] + g.2)) }; } }
    for y in (0..h).rev() { for x in (0..w).rev() { let p = (y + b) * bw + x + b; if d[p] > 0. { d[p] = G.iter().fold(d[p], |m, g| m.min(d[(p as i64 - g.1 * bw as i64 - g.0) as usize] + g.2)); } } }
    (0..h).flat_map(|y| d[(y + b) * bw + b..(y + b) * bw + b + w].to_vec()).collect()
}

fn nalle(kalla: &Ruta, n: &Nalle, ute: bool) -> Option<Lager> {
    let (bw, bh) = (W + 2 * n.pad, H + 2 * n.pad); let sk = n.sk; let mut k = n.k; let halvor; let mut r = kalla;
    { let mut egen: Option<Ruta> = None; while sk / k < 0.55 { egen = Some(halv(egen.as_ref().unwrap_or(kalla))); k /= 2.; } halvor = egen; }
    if let Some(h) = &halvor { r = h; }
    let s = sk / k; let (ax, ay) = (n.m[0] + (s - 1.) / 2., n.m[1] + (s - 1.) / 2.);
    let sigma = (1.25 * s).max(1.05 * sk).max(0.4); let rim = (3. + 3.6 * sk).min(10.8 * sk); let luft = 4. * sigma + rim + 4.;
    // rutan i bilden: klippets utsnitt med luft. Nallen kapas av klippets underkant, och där upprepas sista raden ner till bildens kant
    let x0 = ((r.x as f64 * s + ax - luft).floor() as i32).max(0); let x1 = (((r.x + r.w as i32) as f64 * s + ax + luft).ceil() as i32).min(bw);
    let y0 = ((r.y as f64 * s + ay - luft).floor() as i32).max(0); let rand = |y: usize| (0..r.w).any(|x| alfa(&r.px[(y * r.w + x) * 3..]) > 0.); let y1 = if rand(r.h - 1) { bh } else { (((r.y + r.h as i32) as f64 * s + ay + luft).ceil() as i32).min(bh) };
    if x1 <= x0 || y1 <= y0 { return None; }
    let (w, h) = ((x1 - x0) as usize, (y1 - y0) as usize);
    // nycklingen och den kubiska skalningen, först i sidled och sedan på höjden
    let (kx, ky) = (kubisk(x0, w, ax, s, r.x, r.w), kubisk(y0, h, ay, s, r.y, r.h)); let (r0, r1) = (ky.iter().map(|k| k.0[0]).min()?, ky.iter().map(|k| k.0[3]).max()?);
    let mut rader = vec![[0f32; 4]; w * (r1 - r0 + 1)]; let mut rad = vec![[0f32; 4]; r.w];
    for (y, ut) in (r0..=r1).zip(rader.chunks_mut(w)) {
        for (q, p) in rad.iter_mut().zip(r.px[y * r.w * 3..].chunks(3)) { let m = p[0].max(p[2]); *q = [p[0] as f32, p[1].min(m) as f32, p[2] as f32, alfa(p)]; }
        for (u, (i, v)) in ut.iter_mut().zip(&kx) { for c in 0..4 { u[c] = rad[i[0]][c] * v[0] + rad[i[1]][c] * v[1] + rad[i[2]][c] * v[2] + rad[i[3]][c] * v[3]; } }
    }
    let mut rgb = vec![[0f32; 3]; w * h]; let mut al = vec![0f32; w * h];
    for (y, (i, v)) in ky.iter().enumerate() { let q: [&[[f32; 4]]; 4] = std::array::from_fn(|k| &rader[(i[k] - r0) * w..(i[k] - r0 + 1) * w]);
        for x in 0..w { let p = y * w + x; let s = |c: usize| q[0][x][c] * v[0] + q[1][x][c] * v[1] + q[2][x][c] * v[2] + q[3][x][c] * v[3]; rgb[p] = [s(0).clamp(0., 255.), s(1).clamp(0., 255.), s(2).clamp(0., 255.)]; al[p] = s(3); } }
    gauss(&mut al, w, h, sigma); let sk_ = (2.2 * sk).max(1.8) as f32; for a in &mut al { *a = ((*a - 0.56) * sk_ + 0.5).clamp(0., 1.); }
    let ner = avstand(|p| al[p] <= 0.5, w, h);
    if let Some(a) = &n.ansikte { Duk { rgb: &mut rgb, djup: &ner, w, h, o: [x0 as f64, y0 as f64], m: n.m, sk }.ansikte(a); }
    let kant: Vec<f32> = avstand(|p| al[p] > 0.5, w, h).iter().map(|d| (rim as f32 - d + 0.5).clamp(0., 1.)).collect();
    // sätter ihop: vit kant bakom nallen
    let ihop = |c: [f32; 3], al: f32, ka: f32| { let ka = ka * 0.985; let a = 1. - (1. - ka) * (1. - al); let v = if ute { a * VIT * (1. - al) } else { VIT * ka * (1. - al) }; let f = if ute { a * al } else { al }; [v + c[0] * f, v + c[1] * f, v + c[2] * f, a] };
    let p = n.pad;
    if n.vrid == 0. && n.lyft == 0. {
        let (u0, v0, u1, v1) = (x0.max(p), y0.max(p), x1.min(W + p), y1.min(H + p)); if u1 <= u0 || v1 <= v0 { return None; }
        let mut px = Vec::with_capacity(((u1 - u0) * (v1 - v0)) as usize);
        for y in v0..v1 { for x in u0..u1 { let i = (y - y0) as usize * w + (x - x0) as usize; px.push(ihop(rgb[i], al[i], kant[i])); } }
        return Some(Lager { x: u0 - p, y: v0 - p, w: (u1 - u0) as usize, h: (v1 - v0) as usize, px });
    }
    // vridningen, som cv2.getRotationMatrix2D(c, -vrid, 1) och en linjär sampling
    let (si, co) = (-n.vrid).to_radians().sin_cos(); let fram = |x: f64, y: f64| { let (dx, dy) = (x - n.c[0], y - n.c[1]); [n.c[0] + co * dx + si * dy, n.c[1] - si * dx + co * dy + n.lyft] };
    let horn = [fram(x0 as f64, y0 as f64), fram(x1 as f64, y0 as f64), fram(x0 as f64, y1 as f64), fram(x1 as f64, y1 as f64)]; let gr = |i: usize, f: fn(f64, f64) -> f64| horn.iter().map(|h| h[i]).reduce(f).unwrap();
    let (u0, v0) = ((gr(0, f64::min).floor() as i32 - 1).max(p), (gr(1, f64::min).floor() as i32 - 1).max(p)); let (u1, v1) = ((gr(0, f64::max).ceil() as i32 + 1).min(W + p), (gr(1, f64::max).ceil() as i32 + 1).min(H + p)); if u1 <= u0 || v1 <= v0 { return None; }
    let mut px = Vec::with_capacity(((u1 - u0) * (v1 - v0)) as usize);
    for y in v0..v1 { for x in u0..u1 {
        let (dx, dy) = (x as f64 - n.c[0], y as f64 - n.lyft - n.c[1]); let (sx, sy) = (n.c[0] + co * dx - si * dy - x0 as f64, n.c[1] + si * dx + co * dy - y0 as f64);
        let (fx, fy) = (sx.floor(), sy.floor()); let (tx, ty) = ((sx - fx) as f32, (sy - fy) as f32); let (mut c, mut a, mut ka) = ([0f32; 3], 0f32, 0f32);
        for (ix, iy, v) in [(0, 0, (1. - tx) * (1. - ty)), (1, 0, tx * (1. - ty)), (0, 1, (1. - tx) * ty), (1, 1, tx * ty)] { let (qx, qy) = (fx as i64 + ix, fy as i64 + iy); if qx < 0 || qy < 0 || qx >= w as i64 || qy >= h as i64 { continue; }
            let i = qy as usize * w + qx as usize; for z in 0..3 { c[z] += v * rgb[i][z]; } a += v * al[i]; ka += v * kant[i]; }
        px.push(ihop(c, a, ka));
    } }
    Some(Lager { x: u0 - p, y: v0 - p, w: (u1 - u0) as usize, h: (v1 - v0) as usize, px })
}

/// var ansiktet får ritas: innanför konturen, dessutom inte på nosplattan, eller inte på muggen och tassarna
#[derive(Clone, Copy, PartialEq)]
enum Var { Inne, Pals, Munnen }
struct Duk<'a> { rgb: &'a mut [[f32; 3]], djup: &'a [f32], w: usize, h: usize, o: P, m: P, sk: f64 }
/// ett streck (punkterna och bredden) eller en ellips (mitten, axlarna, lutningen). Kanterna är lika mjuka som OpenCV:s LINE_AA (mätta 24/12)
enum Form { Streck(Vec<P>, f64), Ellips(P, P, f64) }
impl Form {
    fn gransen(&self) -> [f64; 4] { let (p, r): (&[P], f64) = match self { Form::Streck(p, b) => (p, b / 2. + 3.), Form::Ellips(c, a, _) => (std::slice::from_ref(c), a[0].max(a[1]) + 3.) };
        p.iter().fold([1e9, 1e9, -1e9, -1e9], |g, q| [g[0].min(q[0] - r), g[1].min(q[1] - r), g[2].max(q[0] + r), g[3].max(q[1] + r)]) }
    fn tack(&self, x: f64, y: f64) -> f64 {
        let d = match self {
            Form::Ellips(c, a, gr) => { let (s, k) = gr.to_radians().sin_cos(); let (dx, dy) = (x - c[0], y - c[1]); let (u, v) = (dx * k + dy * s, dy * k - dx * s); let k0 = (u / a[0]).hypot(v / a[1]); let k1 = (u / (a[0] * a[0])).hypot(v / (a[1] * a[1])); if k1 < 1e-9 { -9. } else { k0 * (k0 - 1.) / k1 - 0.6 } }
            Form::Streck(p, b) => { let b = b.round_ties_even().max(1.); let halv = if b > 1. { (b / 2.).ceil() } else { 0. } + 0.63;
                p.windows(2).fold(1e9f64, |m, s| { let (dx, dy) = (s[1][0] - s[0][0], s[1][1] - s[0][1]); let t = (((x - s[0][0]) * dx + (y - s[0][1]) * dy) / (dx * dx + dy * dy).max(1e-9)).clamp(0., 1.); m.min((x - s[0][0] - t * dx).hypot(y - s[0][1] - t * dy)) }) - halv }
        };
        mjuk((0.8 - d) / 1.6)
    }
}
impl Duk<'_> {
    fn t(&self, p: P) -> P { [self.m[0] + self.sk * p[0], self.m[1] + self.sk * p[1]] }
    fn mask(&self, form: &Form) -> Vec<(usize, f32)> {
        let g = form.gransen(); let x = |v: f64, n: usize| (v.max(0.) as usize).min(n); let mut ut = vec![];
        for y in x(g[1] - self.o[1], self.h)..x(g[3] - self.o[1] + 1., self.h) { for x in x(g[0] - self.o[0], self.w)..x(g[2] - self.o[0] + 1., self.w) {
            let i = y * self.w + x; if self.djup[i] <= 0. { continue; } let t = form.tack(x as f64 + self.o[0], y as f64 + self.o[1]); if t > 0. { ut.push((i, t as f32)); } } }
        ut
    }
    fn pa(&mut self, mask: &[(usize, f32)], ur: &Option<Vec<[f32; 2]>>, var: Var, f: [f32; 3], k: f64) {
        for &(i, m) in mask { let inne = (self.djup[i] - 3.2 * self.sk as f32).clamp(0., 1.);
            let v = match (var, ur) { (Var::Pals, Some(u)) => u[i][0], (Var::Munnen, Some(u)) => u[i][1], _ => 1. };
            let v = m * inne * v * k as f32; for c in 0..3 { self.rgb[i][c] += (f[c] - self.rgb[i][c]) * v; } }
    }
    fn ansikte(&mut self, a: &Ansikte) {
        let sk = self.sk; let puta: [f64; 2] = std::array::from_fn(|s| 1. + if a.tv as i64 % 2 == s as i64 { 0.34 * a.tk * (std::f64::consts::PI * a.tv).sin().powi(2) } else { 0. });
        // pälsen utan nosplattan (och utan muggen) ur nallens egna färger, innan ansiktet ritas
        let ur = Some(self.rgb.iter().map(|c| { let p = ((135. - c[2]) / 20.).clamp(0., 1.); if a.kakao { [p * ((178. - c[1]) / 12.).clamp(0., 1.), ((c[2] - 112.) / 16.).clamp(0., 1.)] } else { [p, 1.] } }).collect::<Vec<_>>());
        macro_rules! pa { ($form:expr, $f:expr, $k:expr, $var:expr) => {{ let m = self.mask(&$form); self.pa(&m, &ur, $var, $f, $k); }}; }
        let ell = |c: P, rx: f64, ry: f64, gr: f64| Form::Ellips(c, [((rx * 16.).floor() / 16.).max(1. / 16.), ((ry * 16.).floor() / 16.).max(1. / 16.)], gr);
        let pi = std::f64::consts::PI; let lin = |a: f64, b: f64, n: usize| (0..n).map(move |i| a + (b - a) * i as f64 / (n - 1) as f64);
        if a.egen {
            if a.kind[2] > 0. { pa!(ell(self.t([a.kind[0], a.kind[1]]), 11.3 * sk * a.kind[2], 10.4 * sk, 0.), KIND, 0.84, Var::Pals); }
        } else {
            let (s_, c_) = a.gr.to_radians().sin_cos(); let (u, v) = ([c_, s_], [-s_, c_]);
            for (&(p, b), pu) in a.ki.iter().zip(puta) { if b > 0.05 { pa!(ell(self.t(p), 11.3 * sk * b * pu, 10.4 * sk * (0.5 + b).min(1.) * pu, a.gr), KIND, 0.84 * (3. * b).min(1.), Var::Pals); } }
            for (s, &(p, b)) in a.og.iter().enumerate() {
                let (br, ho) = (6.4 * sk * b * (1. + 0.22 * a.fo), 8.1 * sk * (1. + 0.26 * a.fo)); let mut c = self.t(p);
                // hela det bortre ögat innanför konturen: flyttas in mot nosen tills det får plats
                if s == 1 { for _ in 0..60 { let (x, y) = (c[0].trunc() - self.o[0], c[1].trunc() - self.o[1]); if x < 0. || y < 0. || x >= self.w as f64 || y >= self.h as f64 || self.djup[y as usize * self.w + x as usize] as f64 >= br + 6.5 * sk { break; } c = [c[0] - 0.01 * a.r * sk * u[0], c[1] - 0.01 * a.r * sk * u[1]]; } }
                let pt = |x: f64, y: f64| [c[0] + x * u[0] + y * v[0], c[1] + x * u[1] + y * v[1]];
                if a.glad { pa!(Form::Streck(lin(pi * 0.94, pi * 0.06, 15).map(|w| pt(br * 1.25 * w.cos(), 3.8 * sk - 8.1 * sk * w.sin())).collect(), 2.9 * sk), BRUN, 1., Var::Inne); }
                else if a.bl > 0.6 { pa!(Form::Streck(lin(pi, 0., 11).map(|w| pt(br * 1.15 * w.cos(), sk + 2.9 * sk * w.sin())).collect(), 2.4 * sk), BRUN, 1., Var::Inne); }
                else { let h1 = ho * (1. - a.bl); pa!(ell(c, br, h1, a.gr), BRUN, 1., Var::Inne); if a.bl < 0.3 { pa!(ell([c[0] + br * 0.25, c[1] - h1 * 0.4], br * 0.3, ho * 0.24, a.gr), [255.; 3], 1., Var::Inne); } }
            }
            if a.bryn > 0.01 { for (s, &(p, b)) in a.og.iter().enumerate() {
                let (ny, inat, c, hb) = (a.b[s] - 1.6 * a.bl, if s == 0 { 1. } else { -1. }, self.t(p), 8.2 * b * if s == 1 { 0.86 } else { 1. });
                let pts = lin(-1., 1., 17).map(|x| { let (q, r) = (hb * x + 1.2 * inat, -ny + a.b[2] * x * x - a.b[3] * x * inat); [c[0] + sk * (q * u[0] + r * v[0]), c[1] + sk * (q * u[1] + r * v[1])] }).collect();
                let m = self.suddig(&Form::Streck(pts, 3.3 * sk), (0.55 * sk).max(0.3)); self.pa(&m, &ur, Var::Pals, BRYNF, 0.8 * a.bryn);
            } }
        }
        if a.mun <= 0.05 { return; }
        // munnen hänger i nosen: strecket från nosens underkant, leendets lägsta punkt i streckets ände
        let (tx, ty) = (0.15 * a.tk * (2. * pi * a.tv).sin(), 0.09 * a.tk * (1. - (2. * pi * a.tv).cos()));
        let f = a.yaw.min(40.).to_radians().sin(); let nb = 1.13 * a.nb; let lut = -0.05 * f; let (s_, c_) = a.nr.to_radians().sin_cos(); let (m0, n0) = (self.m, a.n);
        let q = |x: f64, y: f64| [m0[0] + sk * (n0[0] + nb * (x * c_ - y * s_)), m0[1] + sk * (n0[1] + nb * (x * s_ + y * c_))];
        let g = a.ga.max(0.5 * a.fo); let br = 0.45 * if a.glad { 1.04 } else { 1. } * (1. - 0.3 * a.tk); let tj = 2.1 * sk;
        let le = |x: f64| { let k = br * if x > 0. { 1. - 0.32 * f.max(0.) } else { 1. } * if a.mun == 1. { 1. } else { a.mun.powf(if x > 0. { 2. } else { 0.7 }) }; q(lut + tx + x * k, 0.38 + ty - (0.22 - 0.1 * a.tk) * x.abs().powf(2.6)) };
        pa!(Form::Streck(vec![q(0., -0.05), q(lut * 0.6, 0.12), q(lut + tx, if g < 0.05 { 0.38 + ty } else { 0.2 })], tj), MUN, 1., Var::Munnen);
        if g < 0.05 { pa!(Form::Streck(lin(-1., 1., 21).map(le).collect(), tj), MUN, 1., Var::Munnen); }
        else {
            // runt O (gäspningen, häpen): en öppen mun strax under nosen
            let (ho, bb) = (nb * (0.06 + 0.36 * g) * sk, nb * (0.13 + 0.17 * g) * sk * (1. - 0.15 * f.max(0.))); let c = q(lut * 1.6, 0.19 + 0.06 + 0.36 * g); let yttre = ell(c, bb, ho, a.nr);
            pa!(yttre, MUN, 1., Var::Inne);
            if g > 0.4 { let inre = ell([c[0] - s_ * ho * 0.75, c[1] + c_ * ho * 0.75], bb * 0.72, ho * 0.55, a.nr); let m: Vec<_> = self.mask(&inre).into_iter().map(|(i, m)| (i, m.min(yttre.tack((i % self.w) as f64 + self.o[0], (i / self.w) as f64 + self.o[1]) as f32))).collect(); self.pa(&m, &ur, Var::Inne, [226., 112., 112.], mjuk((g - 0.4) / 0.3)); }
        }
    }
    /// formen med mjuk kant (ögonbrynen)
    fn suddig(&self, form: &Form, sigma: f64) -> Vec<(usize, f32)> {
        let g = form.gransen(); let l = 4. * sigma + 2.; let (x0, y0) = ((g[0] - l).floor(), (g[1] - l).floor()); let (w, h) = ((g[2] + l - x0).ceil() as usize, (g[3] + l - y0).ceil() as usize);
        let mut v: Vec<f32> = (0..w * h).map(|i| form.tack(x0 + (i % w) as f64, y0 + (i / w) as f64) as f32).collect(); gauss(&mut v, w, h, sigma);
        v.into_iter().enumerate().filter_map(|(i, m)| { let (x, y) = (x0 + (i % w) as f64 - self.o[0], y0 + (i / w) as f64 - self.o[1]); if m <= 0. || x < 0. || y < 0. || x >= self.w as f64 || y >= self.h as f64 { return None; } Some((y as usize * self.w + x as usize, m)) }).collect()
    }
}
