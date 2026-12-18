//! Kaninens skådespel i 072, porterat ur scener/boken/boken.js: FACE_CUES, faceAt, titta, rawPose, pose och vridVantar.
//! Samma räkneordning som i JS; kontrolleras mot facit/facit.json med `cargo run --release --bin kontroll_pose`.
use crate::tider::{e, e5, gate, gatek as gk, k01, Tider};
use kritan::rigg::{mix as lerp, mjuk, Ansikte, Pose, Rigg};
use std::f64::consts::PI;

type FP = (Ansikte, Pose);

/// faceAt: uttrycket vid t, mjukt in över 0,28 s från det förra
fn face_at(t: &Tider, r: &Rigg, tid: f64) -> Ansikte {
    let (s, m, sv) = (|id| t.s(id), |id| t.m(id), |id| t.sv(id));
    let o = |k: &str| t.ord[k];
    let (gl, st) = (&t.gl, &t.stopp);
    let (snoav, teck_skr, teck_ank) = (sv("19") - 0.15 + 0.45, m("13") - 1.05 + 0.65, m("29c") - 1.05 + 0.65);
    let mut cues: Vec<(f64, &str)> = vec![
        (s("04"), "glad"), (m("04b") + o("en04b"), "kawaii"), (m("05"), "nyfiken"), (sv("05"), "kawaii"), (t.res_gl, "forvanad"), (t.res_duns + 0.4, "tanker"), (m("08"), "nyfiken"), (sv("10") - 0.1, "ledsen"),
        (s("11") + 0.3, "nyfiken"), (teck_skr - 0.1, "kawaii"), (s("15"), "nyfiken"), (t.pa_r + 0.3, "glad"), (gl[0].a - 0.8, "ivrig"), (s("17"), "forvanad"),
        (s("18"), "forvanad"), (t.ur[1], "tanker"), (sv("19") - 0.3, "fnissig"), (snoav + 0.4, "glad"), (s("24b"), "nyfiken"), (t.vingel, "forvanad"), (t.vingel + 0.7, "tanker"), (sv("24b") - 0.2, "glad"), (gl[1].a - 0.4, "glad"), (st[0], "kawaii"),
        (m("26"), "nyfiken"), (sv("27"), "fnissig"), (m("28"), "glad"), (s("29"), "nyfiken"), (teck_ank, "kawaii"), (gl[2].a, "ivrig"), (st[1], "glad"),
        (gl[3].a, "ivrig"), (st[2], "kawaii"), (s("33"), "glad"), (s("34"), "glad"), (t.h34, "ivrig"), (t.land34 + 0.05, "forvanad"), (t.duns34 + 0.7, "tanker"), (t.fkom[0] + 0.4, "nyfiken"), (s("34") + 4.3, "fnissig"), (t.upp34[0] + 0.4, "glad"), (s("35"), "glad"), (s("36"), "somnig"), (m("36") + 1.6, "glad"), (m("42"), "kawaii"),
    ];
    cues.sort_by(|a, b| a.0.partial_cmp(&b.0).unwrap());   // stabil, som Array.sort
    let i = cues.iter().rposition(|c| c.0 <= tid).unwrap_or(0);
    let (a, namn, prev) = (cues[i].0, cues[i].1, cues[i.saturating_sub(1)].1);
    let open = |n: &str| {
        let mut f = r.blanda(&r.neutral(), &r.uttryck(n), 1.);
        if n != "somnig" { f.glad = [0., 0.]; }
        if n == "ledsen" { f.oron = [14., 14.]; f.le = -0.2; f.lock = [0.03, 0.03]; }
        f
    };
    let mut f = r.blanda(&open(prev), &open(namn), e(tid, a, a + 0.28));
    if namn == "fnissig" { f.mun = [14., 12., 1., 456.]; f.glad = [0., 0.]; }
    f
}

fn titta(f: &mut Ansikte, x: f64, y: f64, k: f64) { f.titt = [lerp(f.titt[0], x, k), lerp(f.titt[1], y, k)]; }

/// vink(f, p, tl, d, stor) i uppslag.js: armen bakom kroppen men högt
pub fn vink(f: &Ansikte, p: &Pose, tl: f64, d: f64, stor: bool) -> FP {
    if tl < 0. || tl > d { return (f.clone(), p.clone()); }
    let upp = mjuk((tl / 0.4).min((d - tl) / 0.4));
    let s = (2. * PI * (if stor { 1.5 } else { 1.3 }) * tl).sin();
    let (a, b) = if stor { (115., 18.) } else { (100., 14.) };
    let mut p = p.clone();
    p.armar = [p.armar[0] + upp * (a + b * s), p.armar[1]];
    p.fram = [0., p.fram[1]];
    p.luta += upp * (1.5 + 1.2 * s);
    (f.clone(), p)
}

/// rawPose(t)
pub fn raw_pose(t: &Tider, r: &Rigg, tid: f64) -> FP {
    let (s, m, ln, sv) = (|id| t.s(id), |id| t.m(id), |id| t.ln(id), |id| t.sv(id));
    let id = t.rad_vid(tid).id.as_str();
    let mut f = face_at(t, r, tid);
    let mut p = r.pose0(); p.armar = [-25., -25.]; p.fram = [0., 0.];
    let satt = |f: &mut Ansikte, p: &mut Pose, a: usize, h: f64, k: f64| { let (nf, np) = r.satt(f, p, a, h, k); *f = nf; *p = np; };
    let tva = |f: &mut Ansikte, p: &mut Pose, h: &dyn Fn(usize) -> f64, k: f64| for a in 0..2 { satt(f, p, a, h(a), k); };
    let nick = |f: &mut Ansikte, p: &mut Pose, tl: f64| { let (nf, np) = r.nick(f, p, tl); *f = nf; *p = np; };
    let oron = |p: &mut Pose, a: f64, b: f64, k: f64| p.oron = [p.oron[0] + a * k, p.oron[1] + b * k];
    // skutten in (rad 4)
    for h in t.hopp4 {
        let u = (tid - h) / 0.4;
        let luft = if u > 0. && u < 1. { (PI * u).sin() } else { 0. };
        let ned = gk(tid, h + 0.36, h + 0.5, 0.06);
        if luft + ned > 0. {
            p.strack += 0.05 * luft - 0.05 * ned; p.bred += 0.03 * ned; oron(&mut p, 12. * luft - 8. * ned, 12. * luft - 8. * ned, 1.);
            tva(&mut f, &mut p, &|_| 10. + 24. * luft, luft);
        }
    }
    if id == "04" { (f, p) = vink(&f, &p, tid - m("04"), ln("04") + 0.7, false); }
    // rad 04b: vantarna upp på "En vante" och "två vantar"
    if id == "04b" {
        let (t1, t2, slut) = (m("04b") + t.ord["en04b"] - 0.25, m("04b") + t.ord["tva04b"] - 0.25, s("05") - 0.1);
        let (a0, a1) = (gk(tid, t1, slut, 0.3), gk(tid, t2, slut, 0.3));
        p.armar = [p.armar[0] + 125. * a0 + 6. * a0 * ((tid - t1) * 5.).sin(), p.armar[1] + 125. * a1 + 6. * a1 * ((tid - t2) * 5.).sin()];
        titta(&mut f, 0., 6., a0.max(a1));
    }
    if id == "05" { titta(&mut f, 16., 12., gate(tid, m("05"), m("05") + 1.4)); nick(&mut f, &mut p, tid - sv("05") - 0.2); }
    // halkar (rad 6) och sitter på isen till rad 9
    let sitt = e(tid, t.res_duns - 0.15, t.res_duns) * (1. - e(tid, t.upp, t.upp + 0.7));
    if sitt > 0. { p = r.blanda_pose(&p, &r.pa(&p, "sitter"), sitt); }
    {
        let g = gk(tid, t.res_gl, t.res_duns, 0.15);
        if g > 0. {
            tva(&mut f, &mut p, &|_| 40. + 12. * ((tid - t.res_gl) * 18.).sin(), g);
            p.luta += -4. * ((tid - t.res_gl) * 9.).sin() * g; oron(&mut p, 10., 10., g);
            p.ben = [p.ben[0] - 18. * g, p.ben[1]];
        }
    }
    { let u = tid - t.res_duns; if u > 0. && u < 0.5 { let k = (-6. * u).exp(); p.strack += -0.08 * k; p.bred += 0.05 * k; oron(&mut p, 18., 18., k); } }
    if id == "07" { titta(&mut f, 0., 14., gate(tid, s("07"), s("08"))); }
    // knackar på isen (rad 8)
    if id == "08" {
        let k = gk(tid, s("08") + 0.05, s("08") + 1.2, 0.2); titta(&mut f, 6., 16., k); p.luta += 4. * k;
        let kn = gk(tid, s("08") + 0.18, s("08") + 0.36, 0.08).max(gk(tid, s("08") + 0.53, s("08") + 0.71, 0.08));
        satt(&mut f, &mut p, 1, -40. - 22. * kn, k);
    }
    // reser sig (rad 9), en fot glider
    {
        let g = gk(tid, t.upp, t.upp + 0.9, 0.2);
        if g > 0. { tva(&mut f, &mut p, &|_| 30., g); p.ben = [p.ben[0] + 16. * g * ((tid - t.upp) * 7.).sin(), p.ben[1]]; p.luta += 3. * ((tid - t.upp) * 7.).sin() * g; }
    }
    if id == "10" { titta(&mut f, 4., 14., gate(tid, s("10"), m("10") + 1.2)); let k = gate(tid, sv("10"), s("11") + 0.2); p.sank += 10. * k; p.luta += -2. * k; }
    // tittar på kritan när den ritar och på teckningen
    for (a, b, x, y) in [("11", "13", -18., 4.), ("29b", "29c", 16., 4.)] {
        let k = gate(tid, s(a) + 0.3, m(b) - 0.1);
        if k > 0. {
            titta(&mut f, x + 3. * (tid * 2.1).sin(), y + 3. * (tid * 1.7).sin(), k);
            p.rikt = lerp(p.rikt, 0.25 * x.signum(), k);
            p.oron = [-5. * k, -5. * k + 2. * k * (tid * 2.6).sin()];
        }
    }
    { let k = gate(tid, m("12") + ln("12"), m("13") - 1.05); if k > 0. { p.luta += 6. * k; } }   // TECK.skr.fyll[0]
    if id == "14" { nick(&mut f, &mut p, tid - sv("14")); }
    // tar på skridskorna
    if id == "15" || id == "15b" {
        titta(&mut f, 0., 16., gate(tid, s("15"), s("16")));
        for (n, a) in [(0, t.pa_l), (1, t.pa_r)] { let g = gk(tid, a - 0.25, a + 0.12, 0.08); p.ben_y[n] -= 34. * g; }
    }
    if tid >= t.pa_l && tid < t.pa_r { p.ben_y = [p.ben_y[0], p.ben_y[1] + 37.]; }
    // rad 24b: två steg ut på isen, vinglar en gång
    if id == "24b" {
        let vi = t.vingel;
        titta(&mut f, 4., 14., gate(tid, t.steg24[0], vi + 0.2));
        let v = gk(tid, vi - 0.05, vi + 0.95, 0.15);
        let w = ((tid - vi) * 9.).sin() * (-1.6 * (tid - vi).max(0.)).exp();
        if v > 0. {
            tva(&mut f, &mut p, &|a| 40. + 22. * w * (if a == 1 { -1. } else { 1. }), v);
            p.luta += 6. * w * v; oron(&mut p, 10., 10., v);
            p.ben = [p.ben[0] - 12. * v * w.max(0.), p.ben[1] + 12. * v * (-w).max(0.)];
        }
        nick(&mut f, &mut p, tid - sv("24b"));
    }
    // ansatsen: hukar och gungar
    for g in &t.gl {
        let (huk, gung) = (gk(tid, g.a - 0.9, g.a + 0.1, 0.2), g.a - 0.6);
        if huk > 0. {
            p.sank += 14. * huk; p.strack += -0.04 * huk; p.bred += 0.025 * huk; oron(&mut p, 6., 6., huk);
            let u = (tid - gung) / 0.5; if u > 0. && u < 1. { p.luta += 4. * (2. * PI * u).sin(); }
        }
    }
    // glider
    let gi = t.glid_info(tid);
    if let Some((dir, fart, gi_)) = gi {
        let g = &t.gl[gi_];
        let k = (fart * 3.).min(1.);
        let d = if dir == 0. || dir.is_nan() { 1. } else { dir };   // gi.dir || 1
        let lugn = gi_ == 1;
        tva(&mut f, &mut p, &|a| (if lugn { 16. } else { 28. }) + 4. * (tid * 3. + a as f64).sin(), (k * 1.5).min(1.));
        p.rikt += 0.35 * d * (k * 2.).min(1.); p.luta += 3. * d * k; oron(&mut p, -10. * k, -10. * k, 1.);
        titta(&mut f, 14. * d, 2., (k * 2.).min(1.));
        if g.drivan { let fort = e(tid, s("17") - 0.3, s("17") + 0.6); oron(&mut p, -18., -18., fort); p.strack += 0.02 * fort; f.titt = [f.titt[0], f.titt[1] - 4. * fort]; }
        // skären
        for (j, &tp) in g.push.iter().enumerate() {
            let (i, u, w) = (j % 2, (tid - tp) / 0.32, (tid - tp - 0.32) / 0.3);
            let pu = if u > 0. && u < 1. { (PI * u).sin() } else { 0. };
            let re = if w > 0. && w < 1. { (PI * w).sin() } else { 0. };
            if pu + re <= 0. { continue; }
            for n in 0..2 { p.ben[n] = if n == i { p.ben[n] + 34. * pu + 14. * re } else { p.ben[n] - 5. * pu }; }
            p.ben_y[i] -= 28. * re;
            p.luta += (if i == 1 { -1. } else { 1. }) * 7. * pu; p.sank += 12. * pu; p.strack += -0.025 * pu; oron(&mut p, -4. * pu, -4. * pu, 1.);
            satt(&mut f, &mut p, 1 - i, 30. + 26. * pu, 1.);
        }
        // efter sista skäret: på en fot till stoppet
        if !g.drivan {
            let sista = g.push.last().unwrap() + 0.62;
            let i = (g.push.len() - 1) % 2;
            let h = gk(tid, sista - 0.1, g.b - 0.3, 0.15);
            p.ben_y[i] -= 12. * h; p.ben[i] += 8. * h;
        }
    }
    { let k = gate(tid, s("17"), t.drivtid[1]); if k > 0. { p.luta += 4. * k * (tid * 19.).sin(); tva(&mut f, &mut p, &|a| 34. + 14. * (tid * 13. + a as f64 * 2.).sin(), k); } }
    // rad 18: bromsar, sedan dyket
    {
        let k = gk(tid, s("18") - 0.1, t.drivtid[1] - 0.15, 0.15);
        if k > 0. {
            p.ben = [p.ben[0] + 14. * k, p.ben[1] + 14. * k]; p.luta += -6. * k; oron(&mut p, -16., -16., k); p.sank += 6. * k;
            tva(&mut f, &mut p, &|a| 70. + 45. * (tid * 15. + a as f64 * PI).sin(), k); f.titt = [10., 4.];
        }
        let dk = gk(tid, t.drivtid[1] - 0.25, t.drivtid[1] + 0.25, 0.12);
        if dk > 0. { oron(&mut p, -26., -26., dk); p.strack += 0.05 * dk; tva(&mut f, &mut p, &|_| 62., dk); }
        // öronen i drivan
        let puff = s("18") + 0.42;
        let ov = gk(tid, puff + 0.2, t.ur[1], 0.2);
        if ov > 0. {
            let (w, duck) = (t.oraupp, t.duck);
            let sv_ = 13. * (2. * PI * 0.55 * (tid - w - 0.75)).sin() * gk(tid, w + 0.75, duck + 0.1, 0.3);
            let ryck = |a: f64| 16. * gk(tid, a, a + 0.3, 0.1) * ((tid - a) * 34.).sin();
            let mal = [2. + sv_ + ryck(w + 0.35) + ryck(duck - 0.25), 2. - sv_ + ryck(w + 0.6) + ryck(duck + 0.75)];
            p.oron = [0, 1].map(|i| lerp(p.oron[i], mal[i] - f.oron[i], ov));
            p.luta *= 1. - ov;
        }
    }
    // stannar på "stopp"
    for &b in &t.stopp {
        let g = gk(tid, b - 0.15, b + 0.5, 0.12);
        if g > 0. { let k = g * (PI * k01((tid - b + 0.15) / 0.65)).sin(); p.luta += -4. * k; p.strack += -0.03 * k; p.ben = [p.ben[0] + 10. * k, p.ben[1] + 10. * k]; p.sank += 8. * k; }
    }
    // snön skakas av
    let snoskak = sv("19") - 0.15;
    {
        let g = gk(tid, snoskak, snoskak + 0.45 + 0.5, 0.12);
        if g > 0. {
            let v = ((tid - snoskak) * 17.).sin();
            p.luta += 5.5 * v * g;
            p.skak = [p.skak[0] + 0.7 * g * v, p.skak[1] + 0.5 * g * v];
            let o = ((tid - snoskak) * 17. - 0.9).sin();
            p.oron = [14. * g * o, -14. * g * o];
            f.sov = if g > 0.5 { 1. } else { 0. }; f.lock = [0., 0.]; f.titt = [0., 0.];
        }
    }
    if tid > t.ur[1] && tid < snoskak { titta(&mut f, 0., -16., gate(tid, t.ur[1], snoskak)); }
    // fågeln i trädet och på isen
    if id == "26" {
        let k = gate(tid, m("26") - 0.4, s("27")) * (1. - e(tid, t.utflyg[0] + 0.6, t.utflyg[0] + 1.8));
        titta(&mut f, 16., -14., k); p.rikt = lerp(p.rikt, 0.3, k);
        let o = gk(tid, s("26") + 0.1, t.utflyg[0] + 0.4, 0.25);
        p.oron = [p.oron[0] - 12. * o, p.oron[1] - 4. * o];
    }
    if ["26", "27", "28", "29"].contains(&id) {
        let k = e(tid, t.utflyg[0] + 0.6, t.utflyg[1]) * (1. - e(tid, s("29b") - 0.28, s("29b")));
        titta(&mut f, 16., 2., k); p.rikt = lerp(p.rikt, 0.3, k);
    }
    if id == "28" { (f, p) = vink(&f, &p, tid - m("28") - 0.1, ln("28") + 0.4, false); }
    if id == "29d" { nick(&mut f, &mut p, tid - sv("29d")); }
    if id == "33" { titta(&mut f, 0., 14., gate(tid, s("33"), s("34"))); }
    // rad 34: hopp, landar, armarna snurrar, dimper ner, reser sig
    if id == "34" {
        {
            let u = (tid - t.h34) / 0.45;
            let luft = if u > 0. && u < 1. { (PI * u).sin() } else { 0. };
            let huk = gk(tid, t.h34 - 0.3, t.h34 + 0.05, 0.1);
            p.strack += 0.06 * luft - 0.05 * huk; p.sank += 10. * huk; oron(&mut p, -10. * luft, -10. * luft, 1.);
            tva(&mut f, &mut p, &|_| 30. + 50. * luft, luft.max(huk));
        }
        {
            let g = gk(tid, t.land34, t.duns34, 0.1);
            if g > 0. {
                tva(&mut f, &mut p, &|a| 45. + 30. * ((tid - t.land34) * 16. + a as f64 * PI).sin(), g);
                p.luta += -6. * ((tid - t.land34) * 10.).sin() * g; oron(&mut p, 12., 12., g);
                p.ben = [p.ben[0] - 20. * g, p.ben[1] + 6. * g];
            }
        }
        { let u = tid - t.duns34; if u > 0. && u < 0.5 { let k = (-6. * u).exp(); p.strack += -0.08 * k; p.bred += 0.05 * k; oron(&mut p, 18., 18., k); } }
        {
            let g = gk(tid, t.upp34[0], t.upp34[1], 0.2);
            if g > 0. { tva(&mut f, &mut p, &|_| 30., g); p.ben = [p.ben[0] + 14. * g * ((tid - t.upp34[0]) * 7.).sin(), p.ben[1]]; p.luta += 3. * ((tid - t.upp34[0]) * 7.).sin() * g; }
        }
    }
    let s34 = t.sitt34(tid);
    if s34 > 0. { p = r.blanda_pose(&p, &r.pa(&p, "sitter"), s34); }
    if id == "34" { let k = gk(tid, t.fkom[0] + 0.3, t.upp34[0] + 0.2, 0.3); if k > 0. { titta(&mut f, 16., 4., k); p.rikt = lerp(p.rikt, 0.25, k); } }
    // gäspar (rad 36)
    if id == "36" {
        let g = gk(tid, s("36") + 0.1, s("36") + 1.4, 0.35);
        if g > 0. { f.mun = [18. * g, 22. * g, 1., 462.]; f.lock = [0.6 * g, 0.6 * g]; f.glad = [0., 0.]; }
        nick(&mut f, &mut p, tid - sv("36") - 0.2);
    }
    // värmer tassarna: huttrar, gnuggar vantarna
    {
        let hu = gk(tid, m("36") + 1.2, m("36") + 2.4, 0.25);
        if hu > 0. { p.luta += 1.3 * hu * (2. * PI * 7. * tid).sin(); p.strack -= 0.02 * hu; oron(&mut p, 6. * hu, 6. * hu, 1.); }
        let gn = gk(tid, m("36") + 1.4, sv("37") + 0.2, 0.35);
        if gn > 0. {
            let kp = r.klappa(1.0);
            let rr = ((tid - m("36")) * 13.).sin();
            let mut b = p.clone(); b.fram = kp.fram; b.hand = kp.hand; b.armar = kp.armar; b.klapp = kp.klapp; b.arm_y = kp.arm_y + 7. * rr;
            p = r.blanda_pose(&p, &b, gn);
            titta(&mut f, 0., 12., gn);
        }
    }
    if id == "37" { nick(&mut f, &mut p, tid - m("37") - 0.1); }
    if id == "42" { (f, p) = vink(&f, &p, tid - m("42"), ln("42") + 0.9, true); }
    for id2 in ["13", "32"] {
        let k = gate(tid, sv(id2) - 0.05, sv(id2) + 1.25);
        if k > 0. { tva(&mut f, &mut p, &|_| 30., k); let h = t.jippi(tid, id2); p.strack += 0.05 * h - 0.03 * k * (1. - h); p.oron = [-8. * h, -8. * h]; }
    }
    // liv: andas, ett öra rycker; vilan när kaninen står still
    let stilla = gi.is_none() && !(sitt > 0.) && !(s34 > 0.) && !["34", "36", "37"].contains(&id);
    if stilla { (f, p) = r.vila(&f, &p, tid); }
    p.strack += 0.006 * (tid * 2.4).sin();
    { let ora = gate(tid % 3.7, 0.4, 1.0); let i = ((tid / 3.7).floor() as usize) % 2; p.oron[i] += 7. * ora * ((tid % 3.7 - 0.4) * 10.).sin(); }
    (f, p)
}

/// pose(t): radens första 0,25 s blandas från förra radens sista pose, sist renaOgon
pub fn pose(t: &Tider, r: &Rigg, tid: f64) -> FP {
    let rad = t.rad_vid(tid);
    let u = e(tid, rad.s, rad.s + 0.25);
    let (nf, np) = raw_pose(t, r, tid);
    if rad.s > 0. && u < 1. {
        let (of, op) = raw_pose(t, r, rad.s - 0.001);
        return (r.rena_ogon(&r.blanda(&of, &nf, u), tid), r.blanda_pose(&op, &np, u));
    }
    (r.rena_ogon(&nf, tid), np)
}

/// vridVantar: vantens skala i x per arm (vänster, höger) är 0,26·k; k < 0 = spegelvänd, |k| ≥ 0,4
pub fn vantar(r: &Rigg, f: &Ansikte, p: &Pose) -> [f64; 2] {
    const VRID: [f64; 2] = [38., 54.];
    let nn = r.neutral().armar;
    [0, 1].map(|i| {
        let fa = nn[i] + (f.armar[i] - nn[i]) * (1. - p.armar[i].abs() / 30.).max(0.);
        let v = if p.fram[i] > 0.5 { 0. } else { fa + p.armar[i] };
        let c = (PI * e5((v - VRID[0]) / (VRID[1] - VRID[0]))).cos();
        (if c < 0. { -1. } else { 1. }) * c.abs().max(0.4)
    })
}
