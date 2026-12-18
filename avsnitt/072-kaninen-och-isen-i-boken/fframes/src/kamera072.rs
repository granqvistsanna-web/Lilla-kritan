//! 072:s kamera: vyerna i storyboard/uppslaget.js och boken.js och planen i boken.js (rad 533–583), med kritan::kamera.
use crate::tider::*;
use kritan::kamera::{Kamera, Rorelse, V3, Vy, VyVal, add, lage, pa_z};
use kritan::rigg::mix;

const ANKSKRPOS: [f64; 2] = [0.49, 0.25];
const SKRPOS: [f64; 2] = [-1.08, 0.28];
const PLATS_IS: [f64; 2] = [-0.75, 0.12];
const ANKPLATS_IS: [f64; 2] = [0.62, 0.17];
const ANKPLATS_VID3: [f64; 2] = [-0.36, 0.06];

fn p3([x, z]: [f64; 2]) -> V3 { [x, SIDA, z] }
fn vy(pos: V3, mal: V3, fov: f64) -> Vy { (pos, mal, fov) }
fn halv(g: V3, dy: f64) -> Vy { vy(add(g, [0.06, dy + 0.15, 0.95]), add(g, [0., dy, 0.]), 30.) }
fn tvabild(a: V3, b: V3, d: f64, ty: f64, k: f64) -> Vy { let g = Tider::mitt(a, b, k); vy(add(g, [0., ty + 0.17 * d / 1.0, d]), add(g, [0., ty, 0.]), 30.) }
fn blur(n: &str) -> f64 {
    if n.contains("nara") || n.ends_with("fagel") || n.contains("fglid") { 0.005 }
    else if ["halv", "hejda", "tva", "skr", "fhej", "hel"].iter().any(|k| n.contains(k)) { 0.004 } else { 0.002 }
}

/// c, dj: medaljongens mitt och pärmens djup (uppslag.json slutet)
pub fn kamera<'v>(t: &'v Tider, c: V3, dj: f64) -> Kamera<'v> {
    let mut k = Kamera::ny(blur, |_, _| 0., true);
    let g = |g: Option<V3>| g.expect("vyn behöver en punkt");
    k.lagg("in", |_| vy([0.03, 0.95, 2.36], [0., 0.36, -0.1], 34.));
    k.lagg("damm", |_| vy([-0.05, 0.78, 1.85], [-0.05, 0.08, 0.10], 32.));
    k.lagg("uppslag", |_| vy([0.0, 0.92, 2.30], [0.0, 0.30, -0.10], 34.));
    k.lagg("halv", move |x| halv(g(x), 0.15));
    k.lagg("hejda", move |x| halv(g(x), 0.16));
    k.lagg("hel", move |x| { let g = g(x); vy(add(g, [0.04, 0.34, 1.10]), add(g, [0., 0.21, 0.]), 30.) });
    k.lagg("nara", move |x| { let g = g(x); vy(add(g, [0.04, 0.257, 0.62]), add(g, [0., 0.157, 0.]), 30.) });
    k.lagg("skr", |_| { let g = p3([(SKRPOS[0] + PLATS_IS[0]) / 2., (SKRPOS[1] + PLATS_IS[1]) / 2.]); vy(add(g, [0.02, 0.30, 0.95]), add(g, [0., 0.12, 0.]), 30.) });
    k.lagg("drivan", |_| vy([0.80, 0.50, 1.40], [0.80, 0.16, 0.20], 30.));
    k.lagg("is", |_| vy([-0.10, 0.82, 2.10], [-0.10, 0.10, 0.08], 32.));
    k.lagg("anka", |_| { let g = p3([(ANKPLATS_IS[0] + ANKSKRPOS[0]) / 2., (ANKPLATS_IS[1] + ANKSKRPOS[1]) / 2.]); vy(add(g, [0.0, 0.24, 0.80]), add(g, [0., 0.09, 0.]), 30.) });
    k.lagg("ring", |_| vy([-0.05, 1.45, 1.30], [-0.05, 0.05, 0.06], 34.));
    k.lagg("ankhej", |_| { let g = p3(ANKPLATS_VID3); vy(add(g, [0.0, 0.22, 0.75]), add(g, [0., 0.08, 0.]), 30.) });
    // boken.js: närbilder, tvåbilder, grenen
    k.lagg("fagel", |_| { let g = [(AIS[0] + ANKSKRPOS[0]) / 2. + 0.01, SIDA, (AIS[1] + ANKSKRPOS[1]) / 2.]; vy(add(g, [0.0, 0.13, 0.40]), add(g, [0., 0.065, 0.]), 30.) });
    k.lagg("fglid", move |x| { let g = g(x); vy(add(g, [0.01, 0.15, 0.48]), add(g, [0.03, 0.07, 0.]), 30.) });
    k.lagg("naraLag", move |x| { let g = g(x); vy(add(g, [0.04, 0.22, 0.66]), add(g, [0., 0.12, 0.]), 30.) });
    k.lagg("naraUpp", move |x| { let g = g(x); vy(add(g, [-0.09, 0.35, 0.86]), add(g, [-0.135, 0.22, 0.]), 30.) });
    k.lagg("tva", move |_| tvabild(t.fot(t.s("28")), t.fpos(t.s("28")), 1.02, 0.14, 0.5));
    k.lagg("tva2", move |_| tvabild(t.fot(t.s("31b")), t.fpos(t.s("31b")), 1.12, 0.14, 0.5));
    k.lagg("tva3", move |_| tvabild(t.fot(t.s("36")), t.fpos(t.s("36")), 0.92, 0.14, 0.5));
    k.lagg("tva3ut", move |_| tvabild(t.fot(t.s("36")), t.fpos(t.s("36")), 1.25, 0.14, 0.5));
    k.lagg("fhej", move |_| tvabild(t.fot(t.s("39")), t.fpos(t.s("39")), 0.78, 0.12, 0.62));
    k.lagg("gren", |_| vy(add(PERCH, [0.10, 0.04, 0.55]), add(PERCH, [-0.05, 0.0, 0.]), 30.));
    k.lagg("drivnara", |_| vy([0.90, 0.36, 0.95], [0.95, 0.14, 0.17], 30.));

    let (s, m, ln) = (|id| t.s(id), |id| t.m(id), |id| t.ln(id));
    let fot = |x| Some(t.fot(x));
    let steg = |k: &mut Kamera<'v>, rader: &[(f64, &str, Option<V3>, f64)]| for &(tt, namn, g, d) in rader {
        if d > 0. { k.glid(tt, d, namn, g) } else { k.vy(tt, namn, g, VyVal::default()) }
    };
    // följer en figur (pos: t → fotpunkt) i n jämna bitar, push i varje bit
    let folj = |k: &mut Kamera<'v>, t0: f64, t1: f64, namn: &str, pos: &dyn Fn(f64) -> V3, n: usize| {
        const PF: V3 = [0., 0., 0.1];
        let lg = |k: &Kamera<'v>, tt: f64| { let (p, mal, _) = (k.vyer[namn])(Some(pos(tt))); lage(p, pa_z(p, mal, PF[2]), PF) };
        for i in 0..n {
            let ta = mix(t0, t1, i as f64 / n as f64);
            let (fran, till) = (lg(k, ta), lg(k, mix(t0, t1, (i + 1) as f64 / n as f64)));
            k.vy(ta, namn, Some(pos(ta)), VyVal { p: Some(PF), fran: Some(fran), till: Some(till), ..Default::default() });
            k.rader.last_mut().unwrap().rorelse = Some(Rorelse::Push);
        }
    };
    let fotf = |x| t.fot(x);
    let fposf = |x| t.fpos(x);
    let kant = [-1.02, 0.38];
    let isv = pa(180.);
    let (gl, stopp24) = (&t.gl, t.steg24);
    k.oppning(s("01"), s("02") + 0.9, "in");
    steg(&mut k, &[
        (s("03"), "damm", None, 1.3), (s("04"), "halv", Some(add(t.fot(s("05")), [0.30, 0.03, 0.])), 0.), (s("04b"), "halv", Some(add(t.fot(s("04b")), [0.04, 0.02, 0.])), 0.8),
        (s("06"), "halv", Some([(kant[0] + isv[0]) / 2., SIDA, (kant[1] + isv[1]) / 2.]), 0.),
        (t.res_duns - 0.05, "nara", fot(t.res_duns), 0.7),
        (s("07"), "nara", fot(s("07")), 0.), (s("08"), "halv", fot(s("08")), 0.), (s("10"), "nara", fot(s("10")), 0.), (s("11"), "skr", None, 0.), (s("14"), "nara", fot(s("14")), 0.),
        (s("15"), "halv", fot(s("15") + 0.1), 0.), (s("16"), "halv", fot(s("16")), 0.), (gl[0].a + 0.2, "hel", fot(gl[0].a + 1.0), 0.8),
    ]);
    folj(&mut k, gl[0].a + 1.0 + 0.001, s("18"), "hel", &fotf, 9);
    steg(&mut k, &[(s("18"), "drivan", None, 0.), (PUFF_T(t) - 0.3, "drivnara", None, 0.7), (s("19") - 0.15, "naraUpp", fot(t.ut[1]), 0.95),
        (s("24b"), "halv", fot(stopp24[1]), 0.), (s("25"), "hel", fot(gl[1].a), 0.)]);
    folj(&mut k, gl[1].a, gl[1].b + 0.4, "hel", &fotf, 3);
    steg(&mut k, &[(s("26"), "halv", fot(s("26")), 0.), (m("26") + ln("26") - 0.5, "gren", None, 0.9), (t.utflyg[0] - 0.1, "tva", None, 1.4), (t.land + 0.5, "fagel", None, 1.0),
        (s("28"), "tva", None, 0.), (s("29"), "fagel", None, 0.), (s("29d"), "tva", None, 0.), (s("30"), "hel", fot(gl[2].a), 0.)]);
    folj(&mut k, gl[2].a, gl[2].b + 0.4, "hel", &fotf, 4);
    k.vy(s("31"), "fglid", Some(t.fpos(t.agl[0].a)), VyVal::default());
    folj(&mut k, t.agl[0].a + 0.3, t.agl[0].b + 0.3, "fglid", &fposf, 4);
    steg(&mut k, &[(s("31b"), "tva2", None, 0.), (s("32"), "hel", fot(gl[3].a), 0.)]);
    folj(&mut k, gl[3].a, gl[3].b + 0.4, "hel", &fotf, 3);
    steg(&mut k, &[(s("33"), "ring", None, 1.2),
        (s("34"), "halv", fot(s("34") + 1.5), 0.), (t.duns34 - 0.25, "naraLag", fot(t.duns34 + 0.3), 0.7), (t.fkom[0] - 0.1, "tva3", None, 1.4),
        (s("35"), "uppslag", None, 0.), (s("36"), "tva3", None, 0.), (s("38"), "tva3ut", None, 1.2), (s("39"), "fhej", None, 0.), (s("41"), "damm", None, 0.),
        (s("42"), "tva3", None, 0.)]);
    k.slutet(s("slut"), c, dj);
    k.plan(t.duration);
    k
}

#[allow(non_snake_case)]
fn PUFF_T(t: &Tider) -> f64 { t.s("18") + 0.42 }
