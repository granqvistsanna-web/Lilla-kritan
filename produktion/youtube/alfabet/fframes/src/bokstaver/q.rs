//! Q. Provet på motorn: dagens film (abc-q-recept-3, JS) del 1, 4, 5, 7 och 8, med jordgubben och en stillbild på quokkans och quetzalens plats.
use crate::film::{G::*, *};
use crate::lek::Lek;
use crate::tid::*;
use abc_frukt::{Frukt, JORDGUBBEN};
use std::collections::HashMap;

// sakerna i ritordning (bakifrån)
const QUILT: usize = 0; const KUDDE: usize = 1; const KOMPIS: usize = 2; const QUETZAL: usize = 3;
const TYG: &str = "prassel-tyg/prassel-tyg-1";

const Q: Bokstav = Bokstav { id: "q", farg: "#1F5F7A", huvud: [[-60., -220., 46., 62.], [-10., -78., 33., 48.]], fot: [[-190., 220.], [85., 85.]], van_skala: [0.8, 0.64], rost: "abc-q-recept-3",
    db: &[("p-hmm", 4.), ("x-nej", 4.), ("x-undrar", 4.), ("p-vad-blir", 3.8), ("n-tre-pa-q", 3.), ("n-var-ar-quokkan", 2.), ("n-ja-vad-kul", -4.), ("p-engang", -3.2), ("p-hej-hej-kort", -2.8), ("p-nuleker", -2.5),
        ("p-nu-dansar", -2.5), ("p-kudde-inte", 2.6), ("n-kritan-kudde", -1.2), ("n-for-liten", 0.8), ("n-kudde-later", 1.2), ("p-hej-da-kudden", -2.6), ("p-en-kudde", -2.9), ("p-kudde", 6.), ("n-tack", 2.)],
    toner: &[] };

fn saker() -> Vec<Sak> {
    let kudde = passa("assets/rekvisita/kudde/cut/kudde-v2", 829., 643., 10., 633., 300.);
    let quilt = Bild { fil: "assets/rekvisita/quilt/cut/quilt", w: 998., h: 389., hojd: 800. * 389. / 998., botten: 400. * 389. / 998. };
    let prickar = |p: &[P2]| kudde.pa(&p.iter().map(|p| flack(p[0], p[1], 20., 1.)).collect::<Vec<_>>().join(" "));
    const GUL: &str = "#D9A92E";
    vec![
        Sak::ny("quilt", 2, [0., 690., 0.08], Some(quilt.clone())).ord("p-quilt", "p-ocksa-quilt", "p-quilt").lat(TYG, 0.8).matta([1080., 906., 1.25]).streck(0.5, "p-vad-blir", "rutor", vec![
            streck("kontur", quilt.kontur(), "#C2553F", 15., 4.5),
            streck("rader", quilt.pa("M136 94 Q320 84 500 88 Q700 84 868 92 M92 176 Q300 168 500 174 Q720 166 912 176 M52 262 Q290 264 500 268 Q740 262 950 264"), "#3F8FC4", 11., 1.2),
            streck("rutor", quilt.pa("M248 26 Q205 180 134 362 M334 24 Q300 180 264 362 M418 24 Q404 180 382 364 M500 22 L500 366 M586 22 Q604 180 620 362 M668 24 Q712 180 740 362 M752 26 Q822 180 868 360"), "#E0A02E", 11., 1.8)]),
        Sak::ny("kudde", 4, [100., 400., 0.09], Some(kudde.clone())).ord("p-kudde", "", "p-kudde").lat(TYG, 0.8).skugga(190.).streck(0.42, "p-vad-blir", "prick1", vec![
            streck("kontur", kudde.kontur(), "#3F6FA3", 15., 5.5),
            streck("prick1", prickar(&[[181., 187.], [414., 181.], [648., 188.]]), GUL, 12., 1.),
            streck("prick2", prickar(&[[292., 320.], [537., 320.]]), GUL, 12., 0.7),
            streck("prick3", prickar(&[[181., 456.], [414., 461.], [648., 456.]]), GUL, 12., 1.)]),
        Sak::ny("kompis", 1, [35., 470., -0.08], None).ord("p-quokka", "p-quokka-q", "p-quokka").lat("brum-glad/brum-glad-1", 0.6).skugga(185.).van(0.5),
        Sak::ny("quetzal", 3, [80., 410., -0.06], Some(passa("assets/rekvisita/quetzal/cut/quetzal", 810., 822., 15., 680., 340.))).ord("p-quetzal", "p-ocksa-quetzal", "p-quetzal").lat("fagel-pip/fagel-pip-1", 0.5).skugga(140.),
    ]
}

pub fn film(starter: HashMap<String, f64>) -> Film {
    let kompis = Kompis { sak: KOMPIS, rigg: Frukt::ny(JORDGUBBEN, 3), skala: 0.56, lat: ("brum-glad/brum-glad-", 6), sitt: vec![] };
    let mut f = Film::ny(Q, saker(), kompis, starter);
    let lek = Lek { ord2: QUILT, ord3: QUETZAL, udda: KUDDE, inn: [0.2, 3.0, 1.0], klart: 4.5, var_ar: "n-var-ar-quokkan", tre: "n-tre-pa-q", tre_ord: [0.06, 0.9, 1.66], udda_lat: "prassel-tyg",
        kritan: "n-kritan-kudde", fraga: "p-inte-q", inte: "p-kudde-inte", hej_da: "p-hej-da-kudden", alla: "p-alla-q", dansar: "n-quokkan-dansar" };

    // 1. Introt: Q ritas (O:et, sedan svansen), snurrar ett varv på "Bokstaven Ku!", och svansen glittrar
    f.del("1"); f.intro(&[[0., 0.81], [0.84, 1.]]);
    let t = f.sag(f.t, "p-bokstaven-q"); f.a.k.spinn.push([t - 0.7, t + 0.3]); f.fx(t - 0.7, "swoosh", 0.4);
    let a = t + 0.4; f.kam_till(a - 0.1, [1040., 600., 1.2], 0.9); f.t = f.sag(a, "n-svans") + 0.5;
    f.a.k.vick.push(a + 1.6); f.fx(a + 1.6, "pling", 0.35); f.gn.push(Gnista { t: a + 1.6, p: [AV[0] + 170., AV[1] + 185.], r: [110., 95.], fram: true }); f.hela(f.t - 0.4, 0.8);
    f.intro_samtal("n-hej-q");

    // 4. Kritan ritar fel: en kudde. Den är mjuk men för liten, och hoppar ut åt höger i tre skutt. (Del 2 och 3 är inte med: kompisen står redan där.)
    f.del("4"); f.s[KOMPIS].kf.push((0., [400., 700., 0.95])); f.s[KOMPIS].syns = f.t; f.s[KOMPIS].svar = Some(f.t - 2.); f.besok(f.t - 1., None, KFRAM);
    f.kam_till(f.t + 0.2, [860., 720., 1.28], 1.2);
    let rit = pa_golv(1040., 0.6); let u = f.rita_och_gissa(KUDDE, rit); let svar = f.s[KUDDE].svar.unwrap();
    f.liv(KUDDE, svar + 0.4, Vicka, None); f.fx(svar + 0.8, TYG, 0.7);
    let mut u = f.sag((u + 0.3).max(svar + 1.7), "p-en-kudde"); f.hela(u, 0.8);
    u = f.e_ton(u + 0.2, &["x-undrar", "x-nej"]);
    u = f.narbild(u + 0.2, "forvanad", "neutral", 2, 1.9);
    let d = f.d("n-busiga"); f.kanner(u, u + d + 0.3, "skrattar", "neutral"); f.besok(u - 0.6, u + d + 1.4, [1560., 330.]); f.k_svar(u + d - 0.3, Svar::Busig);
    u = f.sag(u, "n-busiga") + 0.4; f.kam_till(u, [800., 720., 1.28], 0.7);
    let d = f.d("n-for-liten"); f.liv(KOMPIS, u + 0.2, Titta("nyfiken", 0.7, -1.), u + 1.4 + d); f.liv(KUDDE, u + 0.6, Vicka, None); f.fx(u + 0.7, TYG, 0.5);
    u = f.sag(u + 1.2, "n-for-liten") + 0.5; f.hela(u - 0.3, 0.8);
    let d = f.d("n-kudde-later"); f.kanner(u, u + d + 0.2, "tanker", "lyssnar");
    u = f.sag(u + 0.4, "n-kudde-later") + 0.2; f.liv(KOMPIS, u, Skaka, None); f.brum(u + 0.1, 5, 0.5, 0.9);
    u = f.sag(u + 0.5, "p-kudde-inte") + 0.6;
    let mut k = u; for x in [1430., 1850., 2300.] { let k1 = f.flytta(KUDDE, k, [x, rit[1], rit[2]], 0.8); f.s[KUDDE].bagar.push([k, k1, 70.]); f.fx(k, "hopp-mjuk", 0.4); f.fxl(k1 - 0.05, TYG, 0.4, 0.4, 0.2); k = k1 + 0.12; }
    f.liv(KOMPIS, u, Vinka, k + 0.4); f.sag(u + 0.5, "p-hej-da-kudden"); f.t = k + 0.5;

    // 5. Quilten ritas i luften, fladdrar ner och lägger sig platt på golvet. Kompisen kliver upp på den och sätter sig: mjukt!
    f.del("5"); f.t = f.sag(f.t + 0.2, "p-engang"); f.t = f.sag(f.t + 0.3, "n-mjukt-q") - 0.2; f.kanner(f.t + 0.8, f.t + 5., "nyfiken", "lyssnar");
    f.gissning(QUILT, Svava, Gunga, 1.6, [1290., 600., 0.95], [1290., 600., 0.95 * 1.05]);
    let svar = f.s[QUILT].svar.unwrap(); f.kanner(svar + 0.3, svar + 2.4, "jatteglad", "hurra"); f.brum(svar + 1.15, 3, 0.8, 1.4);
    let (a, b) = (f.t + 0.3, f.t + 2.3); f.lagg_ner(QUILT, a, b); f.fx(a, "swoosh", 0.35); f.fx(a + 0.5, TYG, 0.7); f.fx(b - 0.15, TYG, 1.);
    let d = f.d("n-lapptacke"); f.liv(KOMPIS, a, Titta("nyfiken", 1., -0.4), b + d + 0.6); f.kam_till(b - 0.3, [1000., 700., 1.2], 1.4);
    let fr = f.sag(b + 0.5, "n-lapptacke") + 0.4; let inne = f.flytta(KOMPIS, fr, [1262., 700., 0.95], 2.2);
    for i in 0..4 { let (n, v) = if i < 1 { ("tass/tass-1", 0.35) } else { (TYG, 0.3) }; f.fxl(fr + 0.25 + i as f64 * 0.5, n, v, 0.35, 0.15); }
    f.kam_till(fr + 0.4, [1180., 680., 1.35], 1.8); f.kompis.sitt.push([inne + 0.3, f64::INFINITY]); f.puff(QUILT, inne + 0.45); f.fx(inne + 0.4, TYG, 1.);
    let t = inne + 0.9; let d = f.d("n-mjukt"); f.kanner(t - 0.2, t + 1. + d, "jatteglad", "magen"); f.brum(t, 6, 0.7, 1.3); f.liv(KOMPIS, t, Gnugga, t + 1.5);
    let t = f.sag(t + 0.5, "n-mjukt") + 0.5; f.hela(t - 0.2, 0.9);
    let d = f.d("n-tack"); f.besok(t, t + 2.3 + d, [1610., 420.]); f.liv(KOMPIS, t + 0.3, Nicka, None);
    f.t = f.sag(t + 0.7, "n-tack") + 0.2; f.k_svar(f.t, Svar::Ja); f.t += 1.3;

    // 7. Leken och muren. (Del 6 är inte med: quetzalen sitter redan på quilten.) Quilten svävar upp bakom klossarna innan den hoppar in på sin
    f.del("7"); let s = &mut f.s[QUETZAL]; s.kf.push((0., [985., GOLVF - 250., 1.])); s.syns = f.t; s.svar = Some(f.t - 2.);
    let u = f.nu_leker(); let q = u + lek.inn[1]; f.kompis.sitt.last_mut().unwrap()[1] = u + lek.inn[2] + 0.2;
    f.lyft_upp(QUILT, q - 1.1, q - 0.05, [960., 395., 0.7]); f.fx(q - 1.1, TYG, 0.7);
    f.lek(u, &lek);

    // 8. Discot och slutet
    f.del("8"); f.disco(&lek);
    f.klar()
}
