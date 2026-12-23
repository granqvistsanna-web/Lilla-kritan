//! W: Wienerbrödet lagar mat (abc-w-recept-3/manus-wienerbrodet.md). Wienerbröd, wok, walkie-talkie, och vanten är den udda.
use crate::film::{G::*, *};
use crate::lek::Lek;
use crate::tid::*;
use abc_frukt::{Frukt, WIENERBRODET};
use fframes::{Svgr, svgr};

// sakerna i ritordning (bakifrån). Grönsakerna ligger mellan woken och dess framkant
const VANTE: usize = 0; const KOMPIS: usize = 1; const WOK: usize = 2; const MOROT: usize = 3; const BROCCOLI: usize = 4; const PAPRIKA: usize = 5; /* 6: wokens framkant */ const WALKIE: usize = 7;
const STEG: &str = "landa-mjuk/landa-mjuk-1";
const HEMMA: [f64; 3] = [290., 700., 0.95];
const WOKX: f64 = 1185.; const VS: f64 = 0.86;               // wokens plats, grönsakernas skala
const KNASTER: &str = "knaster/knaster-2";

const W: Bokstav = Bokstav { id: "w", farg: "#5F7A8C", huvud: [[0., -203., 30., 40.], [0., -25., 25., 35.]], fot: [[-120., 120.], [-85., 85.]], van_skala: [0.64, 0.6], rost: "abc-w-wienerbrodet",
    // mätt 2026-12-23: LUFS till −22
    db: &[("m-walkie", -1.0), ("m-wienerbrod", -4.2), ("n-broccoli", -1.7), ("n-busiga", -2.2), ("n-dar-ar-den", -2.3), ("n-doftar", 4.8), ("n-halla", -4.1), ("n-hej-w", -1.6), ("n-hej-wienerbrodet", -2.5), ("n-ingen-panna", 3.0),
        ("n-ja-vad-kul", -5.0), ("n-kan-du-kritan", -3.1), ("n-klar", -5.0), ("n-kritan-vanten", -2.3), ("n-mat-w", -2.8), ("n-morot", -3.9), ("n-ocksa-med", -1.6), ("n-paprika", -3.2), ("n-rita-ropa", 1.4), ("n-tack", 2.5),
        ("n-titta-noga-1", 1.3), ("n-tre-pa-w", 1.6), ("n-vad-gor-kritan", 4.4), ("n-vad-ritar-nu", 2.7), ("n-vante-mat", -1.6), ("n-var-ar-wienerbrodet", 4.1), ("n-vem-komma", 3.4), ("n-vill-laga", -3.4),
        ("n-wienerbrodet-dansar", -3.0), ("p-alla-w", -1.6), ("p-bokstaven-w", -2.7), ("p-en-vante", -4.4), ("p-engang", -3.0), ("p-hej-da-slut", -1.9), ("p-hej-da-vanten", -2.1), ("p-hej-hej-kort", -5.0), ("p-hmm", 4.5),
        ("p-inte-w", 1.7), ("p-nu-dansar", -2.5), ("p-nuleker", -1.8), ("p-vad-blir", 2.5), ("p-vante", 2.3), ("p-walkie", -2.9), ("p-wienerbrod-w", -1.4), ("p-wienerbrod", -3.2), ("p-wok", -3.9), ("x-glad", -1.3),
        ("x-halsar", -1.0), ("x-hejda", -1.3), ("x-ja", -1.1), ("x-svar", 1.6), ("x-undrar", -1.0)],
    toner: &[("x-glad", [[0.03, 0.56], [0.7, 1.22]]), ("x-svar", [[0.03, 0.56], [0.7, 1.22]]), ("x-halsar", [[0.03, 0.49], [0.63, 1.09]]), ("x-ja", [[0.03, 0.54], [0.65, 1.17]]), ("x-nej", [[0.03, 0.31], [0.45, 0.77]]),
        ("x-undrar", [[0.03, 0.43], [0.57, 0.97]]), ("x-hejda", [[0.03, 0.52], [0.66, 1.18]])] };

fn saker() -> Vec<Sak> {
    let vante = passa("produktion/youtube/alfabet/abc-w-recept-3/vante-ligger", 716., 526., 10., 516., 300.);
    let bulle = Bild { fil: "assets/karaktarer/wienerbrodet/premium/cut/wienerbrodet-faceless", w: 1024., h: 1024., hojd: 1024. * 0.56, botten: 252. + (1024. - 918.) * 0.56 };
    let wok = passa("assets/rekvisita/wok/cut/wok-ren", 988., 507., 8., 499., 300.);
    let walkie = passa("assets/rekvisita/walkie-talkie/cut/walkie-talkie", 1024., 1024., 121., 904., 460.);
    let gront = |namn, fil, h: f64, y0, y1, hojd| Sak::ny(namn, 0, [0., 1., 0.], Some(passa(fil, 1024., h, y0, y1, hojd))).skugga(85.);
    const ROSA: &str = "#C24A78"; const BRUN: &str = "#9F6A31"; const SVART: &str = "#3E4852";
    vec![
        Sak::ny("vante", 4, [100., 470., 0.09], Some(vante.clone())).ord("p-vante", "", "p-vante").lat("puff/puff-1", 0.9).skugga(215.).streck(0.42, "p-vad-blir", "tumme", vec![
            streck("kontur", vante.kontur(), ROSA, 15., 6.),
            streck("mudd", vante.pa("M552 160 Q520 190 540 220 Q505 250 528 285 Q495 315 515 350 Q490 385 512 415 Q490 445 505 480"), ROSA, 12., 0.9),
            streck("tumme", vante.pa("M535 150 L385 45 Q330 10 295 30 Q262 60 300 112 L322 132"), ROSA, 12., 0.9)]),
        Sak::ny("kompis", 1, [24., 470., -0.08], None).ord("p-wienerbrod", "p-wienerbrod-w", "m-wienerbrod").lat("fniss/fniss-8", 0.6).skugga(150.).van(0.6).streck(0.4, "p-vem", "kram", vec![
            streck("kontur", bulle.kontur(), BRUN, 15., 6.5),
            streck("veck", bulle.pa("M302 188 Q222 270 236 398 M684 172 Q700 205 712 246 M838 320 Q836 360 802 385 M706 700 Q712 760 672 802 M306 716 Q312 768 344 806"), BRUN, 11., 2.2),
            streck("kram", bulle.pa(&oval(511., 490., 245., 243.)), "#D9A92E", 13., 2.2),
            streck("glasyr", bulle.pa("M330 280 Q420 186 510 134 M462 238 Q570 162 636 172 Q664 200 594 244 M700 288 Q770 254 792 276 Q788 306 742 340 M800 462 Q848 424 870 444 Q864 486 808 530 M770 612 Q822 566 838 584 Q800 640 640 730 Q528 806 508 794 Q506 762 560 740 M262 412 Q178 486 196 528 Q220 540 262 512"), "#E3B878", 13., 3.),
            streck("fotter", bulle.pa("M366 822 Q412 850 470 858 M562 858 Q622 850 668 822"), BRUN, 12., 0.7)]),
        // woken: skålen, kanten och handtagen sist (frågan)
        Sak { inre: Some(doft), ..Sak::ny("wok", 2, [100., 560., 0.08], Some(wok.clone())).ord("p-wok", "p-ocksa-wok", "m-wok").lat("ding/ding-1", 0.35).skugga(175.).streck(0.5, "p-vad-blir", "handtag", vec![
            streck("kontur", Bild { fil: "assets/rekvisita/wok/cut/wok", ..wok.clone() }.kontur(), SVART, 15., 4.5),
            streck("kant", wok.pa("M104 156 C104 70 280 24 494 24 C708 24 884 70 884 156 C884 236 708 288 494 288 C280 288 104 236 104 156"), SVART, 12., 1.6),
            streck("handtag", wok.pa("M104 168 C78 158 60 172 60 193 C60 216 80 226 106 222 M884 168 C910 158 928 172 928 193 C928 216 908 226 882 222"), "#8A5A2B", 12., 0.8)]) },
        gront("morot", "assets/rekvisita/morot/cut/morot", 572., 131., 442., 68.),
        gront("broccoli", "assets/rekvisita/broccoli/cut/broccoli", 1024., 176., 849., 170.),
        gront("paprika", "assets/rekvisita/paprika/cut/paprika", 1024., 118., 907., 155.),
        Sak { folj: Some(WOK), ..Sak::ny("wokfram", 0, [0., 1., 0.], Some(Bild { fil: "assets/rekvisita/wok/cut/wok-fram", ..wok })) },
        Sak { inre: Some(rop), ..Sak::ny("walkie", 3, [20., 530., -0.06], Some(walkie.clone())).ord("p-walkie", "p-ocksa-walkie", "m-walkie").lat(KNASTER, 0.8).skugga(110.).streck(0.5, "p-vad-blir", "antenn", vec![
            streck("kontur", walkie.pa("M450 277 C600 268 660 280 690 325 C716 365 714 400 714 480 L716 800 C716 870 690 896 620 900 L400 900 C335 898 306 868 306 800 L308 420 C308 340 330 292 384 282 L450 277"), "#D96A1C", 15., 3.4),
            streck("hogtalare", walkie.pa("M450 438 L572 436 M435 484 L590 481 M450 529 L575 527"), SVART, 14., 1.2),
            streck("knapp", walkie.pa(&oval(510., 738., 78., 78.)), "#D9A92E", 13., 1.2),
            streck("lampa", walkie.pa(&flack(633., 352., 17., 1.)), "#6FA653", 11., 0.5),
            streck("antenn", walkie.pa("M368 284 L368 175 C368 100 446 100 446 175 L448 270"), SVART, 15., 1.2)]) },
    ]
}

/// Doften ur woken: tre ljusa kritkrumelurer som stiger och tonar bort
fn doft(f: &Film, t: f64) -> Svgr<'static> {
    let [a, b] = [f.nar("doft"), f.nar("doft") + 5.5]; const T: f64 = 2.8;
    let v: Vec<Svgr<'static>> = (0..3).filter_map(|j| { let u = t - a - j as f64 * 0.75; let n = (u / T).floor(); let k = u / T - n; if u < 0. || t > b + T || a + j as f64 * 0.75 + n * T > b { return None; }
        let (x, y, s) = ([-105., 105., 0.][j], -30. - 250. * k, 7. * (t * 2. + j as f64).sin());
        Some(svgr!(<path d={format!("M{x:.1} {y:.1}q{:.1} -21 0 -42t0 -42t0 -42", -27. + s)} opacity={0.85 * bage(k)} />)) }).collect();
    svgr!(<g fill="none" stroke="#EDB27C" stroke-width="11" stroke-linecap="round" filter="url(#boil)">{v}</g>)
}
/// Walkie-talkien: lampan lyser från "Hallå, hallå!", och när bokstaven svarar kommer tre bågar på var sida ur den
fn rop(f: &Film, t: f64) -> Svgr<'static> {
    let lampa = fonster(t, f.nar("lampa"), f.nar("slackt"), 0.2, 0.3); let u = t - f.nar("svar");
    let bagar: Vec<Svgr<'static>> = if !(0. ..1.6).contains(&u) { vec![] } else { [-1., 1.].into_iter().flat_map(|s: f64| (0..3).map(move |i| { let i = i as f64;
        let op = fonster(u, 0.12 * i, 1.35 + 0.08 * i, 0.15, 0.2) * (0.72 + 0.28 * (u * 11. - i * 1.4).sin()); let (x, h) = (s * (152. + 34. * i), 34. + 20. * i);
        svgr!(<path d={format!("M{x} {} Q{} 0 {x} {h}", -h, x + s * (18. + 8. * i))} opacity={op} />) })).collect() };
    svgr!(<g><circle cx="71" cy="-74" r="26" fill="#C9F7A8" opacity={0.6 * lampa * (0.8 + 0.2 * (t * 5.).sin())} /><circle cx="71" cy="-74" r="13" fill="#8FE36B" opacity={lampa} />
        <g fill="none" stroke="#F0954A" stroke-width="13" stroke-linecap="round" filter="url(#boil)">{bagar}</g></g>)
}

pub fn film() -> Film {
    let kompis = Kompis { sak: KOMPIS, rigg: Frukt::ny(WIENERBRODET, 11), skala: 0.56, lat: ("fniss/fniss-", 4, 5), sitt: vec![] };
    let mut f = Film::ny(W, saker(), kompis);
    let lek = Lek { ord2: WOK, ord3: WALKIE, udda: VANTE, inn: [0.2, 1.0, 2.2], klart: 3.9, var_ar: "n-var-ar-wienerbrodet", tre: "n-tre-pa-w", tre_ord: [0.05, 0.99, 1.6], udda_lat: "puff",
        kritan: "n-kritan-vanten", fraga: "p-inte-w", inte: "p-vante-ve", hej_da: "p-hej-da-vanten", alla: "p-alla-w", dansar: "n-wienerbrodet-dansar" };
    let gron = [MOROT, BROCCOLI, PAPRIKA];

    // 1. Introt: kritan ritar ett V och ett V till, W snurrar ett varv på sitt namn och hoppar till två gånger, ett hopp för varje V
    f.del("1"); f.intro(&[[0., 0.49], [0.51, 1.]]);
    let t = f.sag(f.t, "p-bokstaven-w") + 0.6; f.a.k.spinn.push([t - 1.3, t - 0.3]); f.fx(t - 1.3, "swoosh", 0.4);
    f.a.k.hopp.extend([t + 1., t + 1.5]); f.t = f.sag(t, "n-tva-v") + 0.5;
    f.intro_samtal("n-hej-w");

    // 2. Wienerbrödet ritas mitt i bild, skuttar åt vänster och vaggar hej
    f.del("2"); f.kompis_ritas();
    let t = f.skutta(KOMPIS, f.t + 0.3, HEMMA, 2, 0.55, 40., STEG);
    let d = f.d("n-hej-wienerbrodet"); f.liv(KOMPIS, t + 0.1, Vinka, t + 0.9 + d); f.brum(t + 0.15, 1, 0.6, 1.); f.t = f.sag(t + 0.5, "n-hej-wienerbrodet");

    // 3. Viljan: moroten, broccolin och paprikan skuttar in från vänster och ställer sig i rad
    f.del("3"); let golv = |x: f64| [x, 972. - 250. * VS, VS]; let mut u = f.t;
    for (i, (s, x)) in gron.into_iter().zip([852., 692., 556.]).enumerate() { let t = f.t + 0.4 + i as f64 * 0.55; f.stall(s, t, golv(-120.)); u = f.skutta(s, t, golv(x), 4, 0.42, 55., STEG); }
    f.liv(KOMPIS, f.t + 0.3, Titta("nyfiken", -1., -0.6), f.t + 1.6); f.liv(KOMPIS, f.t + 1.7, Titta("glad", 1., -0.7), u + 0.2);
    f.liv(KOMPIS, u + 0.3, Hoppa, None); f.hopp_ljud(u + 0.3); f.brum(u + 0.5, 3, 0.7, 1.2); let t = f.sag(u + 0.8, "n-vill-laga").max(u + 2.) + 0.5;
    let [x, y, _] = HEMMA; f.kam_till(t, [x + 200., y - 20., 1.6], 0.7);   // ser sig om: ingen panna
    f.liv(KOMPIS, t + 0.4, Titta("nyfiken", -1., -0.3), t + 1.3); f.liv(KOMPIS, t + 1.6, Titta("nyfiken", 1., -0.3), t + 2.5);
    let d = f.d("n-ingen-panna"); f.kanner(t + 2.6, t + 3. + d + 0.6, "ledsen", "blyg"); let t = f.sag(t + 3., "n-ingen-panna") + 0.5; f.hela(t, 0.8); f.besok(t - 0.2, None, KFRAM);
    let t = f.sag(t + 0.7, "n-rita-mat") + 0.5; f.k_svar(t - 0.4, Svar::Hopp); f.t = f.viskar(t, "n-maste-w");

    // 4. Kritan ritar fel: en vante. Moroten hoppar upp på den, duff, och ner igen. Man kan inte laga mat i en vante!
    f.del("4"); f.kam_till(f.t + 0.2, [925., 680., 1.1], 1.2);
    let rit = pa_golv(1210., 0.85); let u = f.rita_och_gissa(VANTE, rit); let svar = f.s[VANTE].svar.unwrap();
    f.liv(VANTE, svar + 0.4, Vicka, None); f.fx(svar + 0.8, "puff", 0.6);
    let u = f.sag((u + 0.3).max(svar + 1.7), "p-en-vante"); let u = f.e_ton(u + 0.2, &["x-undrar", "x-nej"]);
    f.liv(KOMPIS, u, Titta("nyfiken", 1., -0.5), u + 2.6); f.kam_till(u - 0.2, [900., 680., 1.14], 0.7);
    let nu = f.s[MOROT].plats(u); let a = f.skutta(MOROT, u + 0.2, [1215., 735. - 250. * VS, VS], 1, 0.7, 170., "dunk"); f.liv(VANTE, a - 0.02, Vicka, None); f.fx(a, "puff", 0.7);
    f.fx(a + 0.9, "swoosh", 0.3); let u = f.skutta(MOROT, a + 0.9, nu, 1, 0.7, 120., STEG) + 0.2; f.hela(u, 0.8); let u = f.busig(u);
    let d = f.d("n-vante-mat"); f.kanner(u, u + d + 0.4, "skrattar", "neutral"); let u = f.sag(u + 0.3, "n-vante-mat") + 0.4;
    let d = f.d("n-vante-v"); f.kanner(u, u + d + 0.3, "tanker", "lyssnar"); let u = f.sag(u + 0.4, "n-vante-v") + 0.3;
    let k = f.flytta(VANTE, u + 0.5, [2350., rit[1], rit[2]], 2.2); f.liv(VANTE, u, Vicka, None); f.fx(u + 0.5, "swoosh", 0.35); f.liv(KOMPIS, u + 0.3, Vinka, k + 0.3); f.sag(u + 0.9, "p-hej-da-vanten"); f.t = k + 0.2;

    // 5. Woken. Grönsakerna hoppar i, en i taget, och woken skakar om dem
    f.del("5"); f.t = f.sag(f.t + 0.2, "p-engang"); f.t = f.sag(f.t + 0.3, "n-mat-w") - 0.2; f.kanner(f.t + 0.8, f.t + 5., "nyfiken", "lyssnar");
    f.gissning(WOK, Vicka, Gunga, 1.6, pa_golv(WOKX, 0.85), pa_golv(WOKX, 0.9)); let svar = f.s[WOK].svar.unwrap(); f.kanner(svar + 0.3, svar + 2.4, "jatteglad", "hurra"); f.brum(svar + 0.6, 3, 0.8, 1.4);
    let mut u = f.flytta(WOK, f.t + 0.2, pa_golv(WOKX, 0.8), 0.4); f.kam_till(u, [900., 670., 1.13], 1.);
    f.liv(KOMPIS, u, Titta("nyfiken", 1., -0.3), u + 7.); u += 0.7;
    for ((s, n), [x, y]) in gron.into_iter().zip(["n-morot", "n-broccoli", "n-paprika"]).zip([[88., 842.], [-88., 872.], [0., 872.]]) {
        f.fx(u, "hopp-mjuk", 0.5); let v = f.skutta(s, u, [WOKX + x, y - 250. * VS, VS], 1, 0.85, 330., "plopp"); f.s[s].i_kar = Some((WOK, v)); f.liv(WOK, v, Still, None);
        f.fx(v, "ding", 0.18); u = f.sag(v + 0.25, n) + 0.45; }
    let sk = u; f.liv(WOK, sk, Skumpa, sk + 3.);
    for i in 0..3 { let t = sk + 0.2 + i as f64; f.fx(t, "swoosh", 0.25); f.fx(t + 0.72, STEG, 0.5); f.fx(t + 0.72, "ding", 0.12); f.hopp(KOMPIS, t + 0.25);
        for (j, s) in gron.into_iter().enumerate() { let a = t + 0.05 * j as f64; f.s[s].bagar.push([a, a + 0.65, [120., 105., 130.][j]]); } }
    let t = sk + 3.2; f.tider.insert("doft", t); let d = f.d("n-doftar"); f.kanner(t + 0.8, t + 1.8 + d, "jatteglad", "stolt"); f.brum(t + 1., 4, 0.5, 1.2); let t = f.sag(t + 1.3, "n-doftar") + 0.6; f.hela(t - 0.2, 0.9); f.t = f.tack(t);

    // 6. Walkie-talkien. Maten är klar, men vem vill komma?
    f.del("6"); let t = f.t; f.liv(KOMPIS, t, Hoppa, None); f.hopp_ljud(t); f.brum(t + 0.2, 1, 0.6, 1.2); let t = f.sag(t + 0.5, "n-klar").max(t + 1.7) + 0.2;
    f.liv(KOMPIS, t, Titta("nyfiken", 1., 0.), t + 0.9); f.liv(KOMPIS, t + 1.2, Titta("nyfiken", -1., 0.), t + 2.1); let t = f.sag(t + 0.8, "n-vem-komma").max(t + 2.3) + 0.3;
    f.besok(t - 0.4, None, KFRAM); let d = f.d("n-rita-ropa"); f.liv(KOMPIS, t + 0.1, Titta("glad", 0.8, 1.), t + 0.6 + d); f.t = f.sag(t + 0.5, "n-rita-ropa") + 0.3; f.k_svar(f.t - 0.2, Svar::Hopp);
    f.liv(KOMPIS, f.t + 0.6, Titta("nyfiken", 1., 0.2), f.t + 6.);
    f.gissning(WALKIE, Hoppa, Vicka, 1.6, pa_golv(1610., 0.8), pa_golv(1610., 0.86)); let svar = f.s[WALKIE].svar.unwrap(); f.fxl(svar + 0.5, KNASTER, 0.9, 0.5, 0.2); f.kanner(svar + 0.3, svar + 2.4, "jatteglad", "neutral");
    let t = f.t + 0.3; f.liv(KOMPIS, t, Titta("glad", 1., 0.), t + 2.4); let u = f.skutta(WALKIE, t, [650., 972. - 250. * 0.74, 0.74], 4, 0.55, 90., STEG); f.kam_till(u - 0.6, [715., 620., 1.35], 1.);
    let a = u + 0.4; f.tider.insert("lampa", a + 0.4); f.fx(a + 0.4, "pling", 0.25); let d = f.d("n-halla"); f.kanner(a, a + 1.1 + d, "glad", "lutaH"); let u = f.sag(a + 0.9, "n-halla") + 0.2;
    // det knastrar, tyst en stund, och så svarar W ur walkie-talkien samtidigt som märket hoppar och pratar
    f.fxl(u, KNASTER, 1., 0.6, 0.2); let v = u + 2.1; f.liv(KOMPIS, u + 0.1, Titta("nyfiken", 1., -0.4), v + 1.5); f.stort_marke(v - 0.9, 0.5); f.fxl(v - 0.35, KNASTER, 0.8, 0.35, 0.15);
    f.a.k.hopp.push(v - 0.05); f.a.k.hopp.push(v + 0.6); f.tider.insert("svar", v); let w = f.sag_e(v, "x-svar", 0.3); f.fxl(w - 0.25, KNASTER, 0.7, 0.35, 0.15);
    let d = f.d("n-det-var-w"); f.kanner(w + 0.2, w + 0.9 + d, "jatteglad", "hurra"); f.hopp(KOMPIS, w + 0.3); f.brum(w + 0.3, 3, 0.8, 1.4); let w = f.sag(w + 0.6, "n-det-var-w") + 0.3; f.hela(w, 0.9);
    f.a.k.vick.push(w + 0.5); for x in [0.03, 0.65] { f.a.k.hopp.push(w + 0.6 + x); } let u = f.sag_e(w + 0.6, "x-ja", 0.2); f.liv(KOMPIS, u, Hoppa, None); f.hopp_ljud(u);
    f.t = f.sag(u + 0.2, "n-ocksa-med") + 0.2; f.a.ansikten.push([v - 0.6, f.t]); f.flytta_a(f.t, AHORN, AHS, 0.5); f.tider.insert("slackt", f.t + 0.3); f.t += 0.6;

    // 7. Leken och muren. Grönsakerna tonar bort i gnistor
    f.del("7"); let g = f.t + 0.2; for s in gron { f.s[s].bort = [g + 0.1, g + 0.5]; } f.gnista(g, WOKX, 760., 230., 110.); f.fx(g, "pling", 0.3);
    let u = f.nu_leker(); f.lek(u, &lek);

    // 8. Discot och slutet
    f.del("8"); f.disco(&lek);
    f.klar()
}
