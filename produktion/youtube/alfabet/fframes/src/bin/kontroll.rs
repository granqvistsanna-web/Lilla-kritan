//! cargo run --release --bin kontroll      Bygger alla bokstäver och prövar att inga klossar går in i varandra och att alla ljud finns
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use abc::bokstaver;
use abc_klossar::Kloss;
use std::collections::BTreeMap;

/// hur djupt två klossar går in i varandra (px, 0 = isär): lådorna prövas mot sina 15 skiljeaxlar. ponytail: raka lådor, de rundade hörnen räknas som fulla
fn krock(a: &Kloss, b: &Kloss) -> f64 {
    let axlar = |o: &Kloss| [[1., 0., 0.], [0., 1., 0.], [0., 0., 1.]].map(|[x, y, z]: [f64; 3]| { let ((s, c), (d, e), (g, h)) = (o.rz.sin_cos(), o.ry.sin_cos(), o.rx.sin_cos());
        let (x, y) = (x * c - y * s, x * s + y * c); let (x, z) = (x * e + z * d, -x * d + z * e); [x, y * h - z * g, y * g + z * h] });
    let prick = |p: [f64; 3], q: [f64; 3]| p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; let (u, v) = (axlar(a), axlar(b)); let mitt = [b.x - a.x, a.y - b.y, b.z - a.z];
    let kors = u.iter().flat_map(|p| v.iter().map(move |q| [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]));
    let halv = |o: &Kloss, ax: &[[f64; 3]; 3], n| (0..3).map(|i| o.s / 2. * [o.sx, o.sy, 1.][i] * prick(ax[i], n).abs()).sum::<f64>();
    u.into_iter().chain(v).chain(kors).filter_map(|n| { let l = prick(n, n).sqrt(); (l > 1e-6).then(|| n.map(|x| x / l)) }).map(|n| halv(a, &u, n) + halv(b, &v, n) - prick(mitt, n).abs()).fold(f64::MAX, f64::min).max(0.)
}

fn main() {
    let mut fel = false;
    for id in ["q", "w"] {
        let f = bokstaver::film(id); println!("{id}: {:.1} s, delarna {:?}", f.slut, f.delar.iter().map(|d| format!("{} {:.1}", d.0, d.1)).collect::<Vec<_>>());
        for l in &f.ljud { if !std::path::Path::new(&format!("{}/{}", abc::ROT, l.fil)).exists() { println!("  ljudet saknas: {}", l.fil); fel = true; } }
        let mut par: BTreeMap<(usize, usize), (f64, f64)> = BTreeMap::new();   // de två klossarna → djupast (px) och när
        for n in 0..(f.slut * 30.) as usize { let t = n as f64 / 30.; let k: Vec<_> = f.ruta(t).kloss.iter().map(|k| k.o).collect();
            for i in 1..k.len() { for j in i + 1..k.len() { if k[i].syns && k[j].syns { let d = krock(&k[i], &k[j]); let e = par.entry((i, j)).or_insert((0., 0.)); if d > e.0 { *e = (d, t); } } } } }
        for (p, (d, t)) in par { println!("  klossarna {p:?}: som mest {d:.1} px in i varandra, vid {t:.1} s"); fel |= d > 4.; }
    }
    if fel { std::process::exit(1); }
}
