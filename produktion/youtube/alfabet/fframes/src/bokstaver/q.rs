//! Q: Quichen har picknick (abc-q-recept-3/manus-picknick.md). Quiche, quilt, quinoa, och kudden är den udda.
use crate::film::{G::*, *};
use crate::lek::Lek;
use crate::tid::*;
use abc_frukt::{Frukt, QUICHEN};
use fframes::{Svgr, svgr};

// sakerna i ritordning (bakifrån)
const QUILT: usize = 0; const KUDDE: usize = 1; const KORG: usize = 2; const KOMPIS: usize = 3; const QUINOA: usize = 4;
const TYG: &str = "prassel-tyg/prassel-tyg-1";
const STEG: &str = "landa-mjuk/landa-mjuk-1";
const SKAL_P: [f64; 3] = [880., 975. - 250. * 0.62, 0.62];   // skålen på quilten
const KORG_P: [f64; 3] = [680., 885. - 250. * 0.66, 0.66];   // korgen på quilten, längre in

const Q: Bokstav = Bokstav { id: "q", farg: "#1F5F7A", huvud: [[-60., -220., 46., 62.], [-10., -78., 33., 48.]], fot: [[-190., 220.], [85., 85.]], van_skala: [0.8, 0.64], rost: "abc-q-picknick",
    // mätt 2026-12-23: LUFS till −22
    db: &[("m-quilt", 2.4), ("n-busiga", -2.6), ("n-hart", 3.8), ("n-hej-quichen", -1.4), ("n-ja-vad-kul", -4.0), ("n-kittlar", -1.7), ("n-kritan-kudde", -1.8), ("n-kudde-later", 2.6), ("n-manga-korn", -3.4), ("n-maste-q", 2.7),
        ("n-mjukt-q", 1.5), ("n-paj", 1.2), ("n-rita-mjukt", 1.8), ("n-rita-q", -3.3), ("n-tack", 3.9), ("n-titta-noga-1", 2.1), ("n-tre-pa-q", -3.3), ("n-vad-gor-kritan", 3.8), ("n-vad-ritar-nu", 3.6), ("n-vad-sa-du", 4.0),
        ("n-var-ar-quichen", 4.9), ("n-vill-sitta", 3.2), ("p-alla-q", -1.2), ("p-bokstaven-q", -1.6), ("p-engang", -2.5), ("p-hej-da-kudden", -1.8), ("p-hej-hej-kort", -4.3), ("p-hmm", 6.0), ("p-kritan-ritar", 1.0),
        ("p-kudde-inte", 2.2), ("p-kudde-k", 1.9), ("p-kudde", 6.0), ("p-nu-dansar", -1.7), ("p-nuleker", -1.3), ("p-ocksa-quilt", 1.0), ("p-ocksa-quinoa", -4.3), ("p-quilt", 1.1), ("p-quinoa", -5.0), ("p-vad-blir", 4.8),
        ("p-vem", 2.0), ("x-glad", -3.4), ("x-halsar", -1.9), ("x-hejda", -2.5), ("x-ja", -2.8), ("x-nej", 3.6), ("x-undrar", 3.2)],
    toner: &[] };

fn saker() -> Vec<Sak> {
    let kudde = passa("assets/rekvisita/kudde/cut/kudde-v2", 829., 643., 10., 633., 300.);
    let quilt = Bild { fil: "assets/rekvisita/quilt/cut/quilt", w: 998., h: 389., hojd: 800. * 389. / 998., botten: 400. * 389. / 998. };
    let quiche = Bild { fil: "assets/karaktarer/quichen/premium/cut/quichen-faceless", w: 1024., h: 1024., hojd: 1024. * 0.56, botten: 252. + (1024. - 937.) * 0.56 };
    let quinoa = passa("assets/rekvisita/quinoa/cut/quinoa", 1024., 1024., 253., 795., 300.);
    let flackar = |b: &Bild, r: f64, p: &[P2]| b.pa(&p.iter().map(|p| flack(p[0], p[1], r, 1.)).collect::<Vec<_>>().join(" "));
    const GUL: &str = "#D9A92E"; const KORN: &str = "#D3A94F";
    vec![
        Sak::ny("quilt", 2, [0., 690., 0.08], Some(quilt.clone())).ord("p-quilt", "p-ocksa-quilt", "m-quilt").lat(TYG, 0.8).matta([1080., 906., 1.25]).streck(0.5, "p-vad-blir", "rutor", vec![
            streck("kontur", quilt.kontur(), "#C2553F", 15., 4.5),
            streck("rader", quilt.pa("M136 94 Q320 84 500 88 Q700 84 868 92 M92 176 Q300 168 500 174 Q720 166 912 176 M52 262 Q290 264 500 268 Q740 262 950 264"), "#3F8FC4", 11., 1.2),
            streck("rutor", quilt.pa("M248 26 Q205 180 134 362 M334 24 Q300 180 264 362 M418 24 Q404 180 382 364 M500 22 L500 366 M586 22 Q604 180 620 362 M668 24 Q712 180 740 362 M752 26 Q822 180 868 360"), "#E0A02E", 11., 1.8)]),
        Sak::ny("kudde", 4, [100., 400., 0.09], Some(kudde.clone())).ord("p-kudde", "", "p-kudde").lat(TYG, 0.8).skugga(190.).streck(0.42, "p-vad-blir", "prick1", vec![
            streck("kontur", kudde.kontur(), "#3F6FA3", 15., 5.5),
            streck("prick1", flackar(&kudde, 20., &[[181., 187.], [414., 181.], [648., 188.]]), GUL, 12., 1.),
            streck("prick2", flackar(&kudde, 20., &[[292., 320.], [537., 320.]]), GUL, 12., 0.7),
            streck("prick3", flackar(&kudde, 20., &[[181., 456.], [414., 461.], [648., 456.]]), GUL, 12., 1.)]),
        Sak::ny("korg", 0, [0., 1., 0.], Some(passa("assets/rekvisita/korg/cut/korg-v3-hal", 1024., 1024., 94., 926., 300.))).skugga(150.),
        Sak::ny("kompis", 1, [24., 470., -0.08], None).ord("p-quiche", "p-quiche-q", "m-quiche").lat("fniss/fniss-6", 0.6).skugga(150.).van(0.6).streck(0.4, "p-vem", "kant", vec![
            streck("kontur", quiche.kontur(), "#A8743A", 15., 6.5),
            streck("kant", quiche.pa(&oval(512., 497., 306., 306.)), "#C98F4A", 12., 2.6),
            streck("gront", flackar(&quiche, 30., &[[393., 262.], [758., 475.], [570., 735.], [258., 540.]]), "#6FA653", 13., 1.8),
            streck("rott", flackar(&quiche, 28., &[[640., 275.], [735., 600.], [395., 715.], [258., 432.]]), "#E0664F", 13., 1.6),
            streck("fotter", quiche.pa("M362 838 Q410 826 462 858 M562 858 Q612 826 662 838"), "#A8743A", 12., 0.8)]),
        Sak { inre: Some(korn), framkant: Some(Bild { fil: "assets/rekvisita/quinoa/cut/quinoa-fram", ..quinoa.clone() }),
            ..Sak::ny("quinoa", 3, [100., 370., -0.06], Some(quinoa.clone())).ord("p-quinoa", "p-ocksa-quinoa", "p-quinoa").lat("plopp/plopp-1", 0.5).skugga(150.).streck(0.5, "p-vad-blir", "manga", vec![
                streck("kontur", quinoa.kontur(), "#D9705F", 15., 5.),
                streck("rand", quinoa.pa("M170 470 Q190 505 330 522 Q512 542 696 522 Q836 505 854 470"), "#D9705F", 12., 1.2),
                streck("korn1", flackar(&quinoa, 15., &[[400., 430.]]), KORN, 12., 0.8),
                streck("korn2", flackar(&quinoa, 15., &[[515., 455.]]), KORN, 12., 0.8),
                streck("korn3", flackar(&quinoa, 15., &[[630., 430.]]), KORN, 12., 0.8),
                streck("manga", flackar(&quinoa, 15., &[[700., 470.], [570., 395.], [455., 385.], [335., 470.], [450., 490.], [585., 490.], [515., 335.]]), KORN, 12., 3.6)]) },
    ]
}

/// Kornen som hoppar i skålen: sex små prickar. De går upp bakom framkanten och ner igen, två omgångar, och det sista hoppar i en båge till
/// quichens kind, sitter där och trillar ner på quilten.
fn korn(f: &Film, t: f64) -> Svgr<'static> {
    const VILA: [P2; 6] = [[-88., 80.], [-52., 58.], [-12., 74.], [34., 60.], [78., 78.], [-30., 40.]];
    let t0 = f.nar("korn"); let (land, fall, bort) = (f.nar("kind"), f.nar("fall"), f.nar("bort"));
    let [qx, qy, qs] = f.s[QUINOA].plats(t); let mot = |p: P2| [(p[0] - qx) / qs, (p[1] - qy) / qs];   // scenens px → skålens mått
    let prick = |[x, y]: P2, op: f64| svgr!(<circle cx={x} cy={y} r="12" fill="#F6E7BE" stroke="#D3A94F" stroke-width="4" opacity={op} />);
    let v: Vec<Svgr<'static>> = VILA.iter().enumerate().filter_map(|(i, p)| {
        let hopp = |n: usize| { let i = i as f64; bage((t - t0 - n as f64 * 1.35 - 0.11 * i) / 0.62) * (95. + 38. * (i * 2.3).sin()) };
        if i < 5 { let h = hopp(0) + hopp(1); return (h > 0.).then(|| prick([p[0] + 5. * (t * 3. + i as f64).sin() * kl(h / 40.), p[1] - h], 1.)); }
        if t < land - 0.95 || t > bort + 0.4 { let h = hopp(0); return (h > 0. && t < land).then(|| prick([p[0], p[1] - h], 1.)); }
        let k = &f.kompis; let kind = |t: f64| { let (a, q) = f.kompis_vid(t); let [x, y] = k.rigg.punkt(&a, &q, [372., 498.]); let [px, py, s] = f.s[KOMPIS].plats(t); mot([px + s * k.skala * (x - 512.), py + s * (252. + k.skala * (y - k.rigg.fotter))]) };
        let d = del([land - 0.95, land], t);
        if d < 1. { let c = kind(t); return Some(prick([lerp(p[0], c[0], d), lerp(p[1], c[1], d) - 190. * bage(d)], 1.)); }
        if t < fall { return Some(prick(kind(t), 1.)); }
        let (c, g) = (kind(fall), mot([1035., 985.])); let d = del([fall, fall + 0.55], t); let studs = 26. * bage((t - fall - 0.55) / 0.28);
        Some(prick([lerp(c[0], g[0], d), lerp(c[1], g[1], d * d) - 30. * bage(d) - studs], 1. - del([bort, bort + 0.4], t)))
    }).collect();
    svgr!(<g>{v}</g>)
}

pub fn film() -> Film {
    let kompis = Kompis { sak: KOMPIS, rigg: Frukt::ny(QUICHEN, 3), skala: 0.56, lat: ("fniss/fniss-", 4, 5), sitt: vec![] };
    let mut f = Film::ny(Q, saker(), kompis);
    let lek = Lek { ord2: QUILT, ord3: QUINOA, udda: KUDDE, inn: [0.2, 3.0, 1.0], klart: 4.5, var_ar: "n-var-ar-quichen", tre: "n-tre-pa-q", tre_ord: [0.05, 0.82, 1.59], udda_lat: "prassel-tyg",
        kritan: "n-kritan-kudde", fraga: "p-inte-q", inte: "p-kudde-k", hej_da: "p-hej-da-kudden", alla: "p-alla-q", dansar: "n-quichen-dansar" };

    // 1. Introt: Q ritas (O:et, sedan svansen), snurrar ett varv på "Bokstaven Ku!", och svansen glittrar
    f.del("1"); f.intro(&[[0., 0.81], [0.84, 1.]]);
    let t = f.sag(f.t, "p-bokstaven-q"); f.a.k.spinn.push([t - 0.7, t + 0.3]); f.fx(t - 0.7, "swoosh", 0.4);
    let a = t + 0.4; f.kam_till(a - 0.1, [1040., 600., 1.2], 0.9); f.t = f.sag(a, "n-svans") + 0.5;
    f.a.k.vick.push(a + 1.6); f.fx(a + 1.6, "pling", 0.35); f.gn.push(Gnista { t: a + 1.6, p: [AV[0] + 170., AV[1] + 185.], r: [110., 95.], fram: true }); f.hela(f.t - 0.4, 0.8);
    f.intro_samtal("n-hej-q");

    // 2. Quichen ritas mitt i bild, skuttar åt vänster och vaggar hej
    f.del("2"); f.kompis_ritas(); f.t = f.sag(f.t + 0.25, "n-paj");
    let t = f.skutta(KOMPIS, f.t + 0.3, [400., 700., 0.95], 2, 0.55, 40., STEG);
    let d = f.d("n-hej-quichen"); f.liv(KOMPIS, t + 0.1, Vinka, t + 0.9 + d); f.brum(t + 0.15, 1, 0.6, 1.); f.t = f.sag(t + 0.5, "n-hej-quichen");

    // 3. Viljan: korgen kommer, quichen sätter sig på golvet, duns, det är hårt
    f.del("3"); let t = f.t + 0.4; f.stall(KORG, t, [-160., 935. - 250. * 0.66, 0.66]); let u = f.skutta(KORG, t, [108., 935. - 250. * 0.66, 0.66], 2, 0.5, 30., "korg/korg-1"); f.fx(u, STEG, 0.35);
    f.liv(KOMPIS, t + 0.2, Titta("nyfiken", -1., -0.6), u + 0.2); f.liv(KOMPIS, u + 0.3, Hoppa, None); f.hopp_ljud(u + 0.3); f.brum(u + 0.5, 3, 0.7, 1.2);
    let a = f.sag(u + 0.8, "n-picknick").max(u + 2.) + 0.8; let b = a + 1.25;
    f.kompis.sitt.push([a, b]); f.fx(a + 0.3, "duns", 0.7); f.kam_till(a - 0.5, [600., 700., 1.4], 0.8);
    f.kanner(a + 0.4, b + 0.3, "forvanad", "neutral"); f.s[KOMPIS].bagar.push([b, b + 0.55, 80.]); f.fx(b, "hopp-mjuk", 0.6); f.fx(b + 0.52, "dunk", 0.35);
    let t = b + 0.8; let d = f.d("n-hart"); f.liv(KOMPIS, t + 0.2, Titta("forvanad", 0., -1.), t + 1. + d); f.sag(t + 0.6, "n-hart");
    let t = f.narbild(t, "forvanad", "ner", 0, 1. + d);
    let d = f.d("n-vill-sitta"); f.kanner(t, t + d + 1., "ledsen", "blyg"); f.liv(KOMPIS, t, Gnugga, t + d + 0.8);
    let t = f.sag(t + 0.6, "n-vill-sitta") + 0.5; f.besok(t - 0.4, None, KFRAM);
    let t = f.sag(t + 0.6, "n-rita-mjukt") + 0.5; f.k_svar(t - 0.4, Svar::Hopp); f.t = f.viskar(t, "n-maste-q");

    // 4. Kritan ritar fel: en kudde. Den är mjuk men för liten, och hoppar ut åt höger i tre skutt
    f.del("4"); f.kam_till(f.t + 0.2, [860., 720., 1.28], 1.2);
    let rit = pa_golv(1040., 0.6); let u = f.rita_och_gissa(KUDDE, rit); let svar = f.s[KUDDE].svar.unwrap();
    f.liv(KUDDE, svar + 0.4, Vicka, None); f.fx(svar + 0.8, TYG, 0.7);
    let mut u = f.sag((u + 0.3).max(svar + 1.7), "p-en-kudde"); f.hela(u, 0.8);
    u = f.e_ton(u + 0.2, &["x-undrar", "x-nej"]);
    let d = f.d("n-for-liten"); f.kam_till(u, [800., 720., 1.28], 0.7); f.liv(KOMPIS, u + 0.2, Titta("nyfiken", 0.7, -1.), u + 1.4 + d); f.liv(KUDDE, u + 0.6, Vicka, None); f.fx(u + 0.7, TYG, 0.5);
    u = f.sag(u + 1.2, "n-for-liten") + 0.5; f.hela(u - 0.3, 0.8); u = f.busig(u);
    let d = f.d("n-kudde-later"); f.kanner(u, u + d + 0.2, "tanker", "lyssnar");
    u = f.sag(u + 0.4, "n-kudde-later") + 0.2; f.liv(KOMPIS, u, Skaka, None); f.brum(u + 0.1, 5, 0.5, 0.9);
    u = f.sag(u + 0.5, "p-kudde-inte") + 0.6;
    let k = f.skutta(KUDDE, u, [2300., rit[1], rit[2]], 3, 0.8, 70., TYG); for i in 0..3 { f.fx(u + i as f64 * 0.88, "hopp-mjuk", 0.4); }
    f.liv(KOMPIS, u, Vinka, k + 0.4); f.sag(u + 0.5, "p-hej-da-kudden"); f.t = k + 0.5;

    // 5. Quilten ritas i luften, fladdrar ner och lägger sig platt på golvet. Quichen skuttar upp på den och sätter sig: mjukt!
    f.del("5"); f.t = f.sag(f.t + 0.2, "p-engang"); f.t = f.sag(f.t + 0.3, "n-mjukt-q") - 0.2; f.kanner(f.t + 0.8, f.t + 5., "nyfiken", "lyssnar");
    f.gissning(QUILT, Svava, Gunga, 1.6, [1290., 600., 0.95], [1290., 600., 0.95 * 1.05]);
    let svar = f.s[QUILT].svar.unwrap(); f.kanner(svar + 0.3, svar + 2.4, "jatteglad", "hurra"); f.brum(svar + 1.15, 3, 0.8, 1.4);
    let (a, b) = (f.t + 0.3, f.t + 2.3); f.lagg_ner(QUILT, a, b); f.fx(a, "swoosh", 0.35); f.fx(a + 0.5, TYG, 0.7); f.fx(b - 0.15, TYG, 1.);
    let d = f.d("n-tacke"); f.liv(KOMPIS, a, Titta("nyfiken", 1., -0.4), b + d + 0.6); f.kam_till(b - 0.3, [1000., 700., 1.2], 1.4);
    let fr = f.sag(b + 0.5, "n-tacke") + 0.4; let inne = f.skutta(KOMPIS, fr, [1200., 700., 0.95], 4, 0.5, 45., STEG);
    for i in 1..4 { f.puff(QUILT, fr + 0.58 * i as f64 + 0.5); f.fx(fr + 0.58 * i as f64 + 0.48, TYG, 0.3); }
    f.kam_till(fr + 0.4, [1130., 680., 1.35], 1.8); f.kompis.sitt.push([inne + 0.3, f64::INFINITY]); f.puff(QUILT, inne + 0.45); f.fx(inne + 0.4, TYG, 1.);
    let t = inne + 0.9; let d = f.d("n-mjukt"); f.kanner(t - 0.2, t + 1. + d, "jatteglad", "neutral"); f.brum(t, 4, 0.7, 1.3); f.liv(KOMPIS, t, Gnugga, t + 1.5);
    let t = f.sag(t + 0.5, "n-mjukt") + 0.5; f.hela(t - 0.2, 0.9); f.t = f.tack(t);

    // 6. Quinoan: korgen flyttar in på quilten, men en plats är tom. Kritan ritar en skål full av prickar, och kornen hoppar
    f.del("6"); let k = f.skutta(KORG, f.t, KORG_P, 4, 0.45, 60., STEG); f.puff(QUILT, k); f.liv(KOMPIS, f.t + 0.2, Titta("glad", -1., -0.3), k + 0.2);
    let d = f.d("n-vad-mer"); f.liv(KOMPIS, k + 0.4, Titta("nyfiken", -0.8, -1.), k + 0.9 + d); let u = f.sag(k + 0.9, "n-vad-mer") + 0.3;
    f.besok(u - 0.5, None, KFRAM); let d = f.d("n-rita-q"); f.liv(KOMPIS, u + 0.1, Titta("glad", 0.6, 1.), u + 0.6 + d); f.t = f.sag(u + 0.4, "n-rita-q") + 0.3; f.k_svar(f.t - 0.2, Svar::Hopp);
    f.liv(KOMPIS, f.t + 0.6, Titta("nyfiken", -1., 0.), f.t + 5.);
    f.gissning(QUINOA, Hoppa, Gunga, 1.6, pa_golv(330., 1.), pa_golv(330., 1.05)); let svar = f.s[QUINOA].svar.unwrap(); f.kanner(svar + 0.3, svar + 2.4, "jatteglad", "neutral");
    let t = f.sag(f.t + 0.3, "n-manga-korn") + 0.3;
    let u = f.flytta(QUINOA, t, [470., 975. - 250. * 0.85, 0.85], 0.9); f.fx(t, "swoosh", 0.35); let u = f.skutta(QUINOA, u + 0.1, SKAL_P, 1, 0.75, 170., STEG); f.puff(QUILT, u); f.fx(u, TYG, 0.5);
    f.liv(KOMPIS, t, Titta("nyfiken", -1., -0.4), u + 4.6); f.kam_till(u - 0.2, [1040., 760., 1.5], 1.);
    let t0 = u + 0.9; let land = t0 + 2.9; f.tider.extend([("korn", t0), ("kind", land)]);
    for i in 0..10 { f.fxl(t0 + (i / 5) as f64 * 1.35 + 0.11 * (i % 5) as f64, &format!("pop/pop-{}", i % 4 + 1), 0.16, 0.2, 0.1); }
    f.sag(t0 + 0.6, "n-kornen-hoppar"); f.fx(land - 0.95, "hopp-mjuk", 0.5); f.fx(land, "plopp", 0.5);
    f.kam_till(land - 0.3, [1190., 720., 1.9], 0.6); f.liv(KOMPIS, land, Titta("forvanad", -0.7, -0.5), land + 1.1);   // skelar mot kornet
    let a = land + 1.2; let d = f.d("n-kittlar"); f.kanner(a, a + d + 0.6, "skrattar", "neutral"); f.liv(KOMPIS, a, Gnugga, a + 1.6); f.brum(a, 2, 0.8, 1.6);
    let v = f.sag(a + 0.4, "n-kittlar"); f.tider.insert("fall", a + 1.3); f.fxl(a + 1.85, "pop/pop-2", 0.25, 0.2, 0.1); f.hela(v + 0.2, 0.9);
    let d = f.d("n-pa-quilten"); f.liv(KOMPIS, v + 0.7, Vinka, v + 1.6 + d); f.t = f.sag(v + 1.2, "n-pa-quilten") + 0.3;

    // 7. Leken och muren. Korgen skuttar ut åt vänster, och quilten svävar upp bakom klossarna innan den hoppar in på sin
    f.del("7"); f.tider.insert("bort", f.t); f.skutta(KORG, f.t, [-200., 935. - 250. * 0.66, 0.66], 4, 0.42, 45., STEG);
    let u = f.nu_leker(); let q = u + lek.inn[1]; f.kompis.sitt.last_mut().unwrap()[1] = u + lek.inn[2] + 0.2;
    f.lyft_upp(QUILT, q - 1.1, q - 0.05, [960., 395., 0.7]); f.fx(q - 1.1, TYG, 0.7);
    f.lek(u, &lek);

    // 8. Discot och slutet
    f.del("8"); f.disco(&lek);
    f.klar()
}
