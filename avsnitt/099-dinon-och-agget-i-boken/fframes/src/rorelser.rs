//! Lila dinons rörelser (riggprov 2026-12-18): gången, uttrycken, nick och skak, och rörelserna i manus v3.
//! Rena funktioner av tiden som läggs ovanpå ett [ansikte, pose] (som ROR i rigg-motor.js), så att lila.rs kan använda dem rad för rad.
//! Reglerna: målade armar i en bit (inga böjda armar, inget släp i armarna), lugna hopp, ingen vändning, ögon som sluts byts helt.
use kritan::rigg::{Ansikte, Pose, Rigg, kl, mjuk};
use std::f64::consts::PI;

/// mjukt in vid a, mjukt ut vid b (r = rampen)
pub fn puls(a: f64, b: f64, t: f64, r: f64) -> f64 { mjuk((t - a) / r) * mjuk((b - t) / r) }
/// en båge 0 → 1 → 0 mellan a och b
fn bage(a: f64, b: f64, t: f64) -> f64 { if t <= a || t >= b { 0. } else { (PI * (t - a) / (b - a)).sin() } }

/// uttrycket blandat in med k. Ögon som sluts (jätteglad, fnissig, sover) byts helt vid halva blandningen, aldrig halvt
/// (annars kläms ögat ihop till en mörk skugga): blanda in dem på 0,15 s.
pub fn uttryck(l: &Rigg, f: &Ansikte, namn: &str, k: f64) -> Ansikte {
    if k <= 0.001 { return f.clone(); }
    let m = l.uttryck(namn);
    let mut ut = l.blanda(f, &m, k);
    for i in 0..2 { if m.glad[i] > 0.5 || f.glad[i] > 0.5 { ut.glad[i] = if ut.glad[i] >= 0.5 { 1. } else { 0. }; } }
    if m.sov > 0.5 || f.sov > 0.5 { ut.sov = if ut.sov >= 0.5 { 1. } else { 0. }; }
    ut
}

/// stå och vänta: lite glad, andas (3,2 s), svansen gungar lugnt och blicken går åt sidan ibland (vila)
pub fn bas(l: &Rigg, t: f64) -> (Ansikte, Pose) {
    let f = l.blanda(&l.uttryck("neutral"), &l.uttryck("glad"), 0.6);
    let (f, mut p) = l.vila(&f, &l.pose0(), t);
    let a = (2. * PI * t / 3.2).sin();
    p.strack += 0.008 * a; p.bred -= 0.004 * a;
    p.svans += 3. * (2. * PI * t / 2.8).sin();
    (f, p)
}

/// Dinogången: fas = stegklockan i varv (ett varv = två steg), k = 0–1 in och ut, rikt = −1 … 1 (åt vilket håll hon går).
/// Tyngden landar när foten sätts ner (kroppen sjunker och blir lite bredare), hon lutar över det ben hon står på,
/// den lyfta foten svänger åt gångriktningen. Huvudet (ansiktet) följer 0,1 varv efter, svansen 0,16 varv efter, armarna pendlar lite.
pub fn gang(f: &mut Ansikte, p: &mut Pose, fas: f64, k: f64, rikt: f64) {
    if k < 0.001 { return; }
    let fi = 2. * PI * fas;
    let s = fi.sin();                       // + höger fot uppe, − vänster fot uppe
    let lyft = |x: f64| x.max(0.).powf(1.3);
    let (uv, uh) = (lyft(-s), lyft(s));
    let kontakt = |x: f64| (1. - x.sin().abs()).powi(3);   // 1 när foten sätts ner
    let (c, c_sen) = (kontakt(fi), kontakt(fi - 0.6));
    // kroppen: upp när hon står på ett ben, ner och lite bred när foten landar
    p.lyft += k * (-9. * s.abs() + 3. * c);
    p.strack -= k * 0.028 * c; p.bred += k * 0.02 * c;
    // lutar över benet hon står på; överkroppen kommer efter
    p.luta += k * -3. * s;
    p.boj += k * -2.2 * (fi - 0.6).sin();
    // fötterna: den lyfta foten upp och fram åt gångriktningen, lite utåt
    p.ben_y[0] -= k * 34. * uv; p.ben_y[1] -= k * 34. * uh;
    p.ben[0] += k * uv * (5. - 12. * rikt); p.ben[1] += k * uh * (5. + 12. * rikt);
    // huvudet följer efter: lite i sidled och en liten dipp efter varje steg
    p.skak[0] += k * 0.14 * (fi - 0.6).sin(); p.skak[1] += k * 0.1 * (fi - 1.0).sin();
    p.nick[0] += k * 0.3 * c_sen;
    // svansen gungar efter kroppen
    p.svans += k * 7. * (fi - 1.0).sin();
    // armarna pendlar lite, i en bit, mot benen
    p.armar[0] += k * 7. * (fi - 0.3).sin(); p.armar[1] -= k * 7. * (fi - 0.3).sin();
    // riktningen: ansiktet glider åt det hållet och ögonen går först
    p.rikt += 0.35 * rikt * k;
    f.titt[0] += 6. * rikt * k;
}

/// Gången som den var i 099 (för jämförelsen i provet)
pub fn gang_forut(p: &mut Pose, fas_099: f64, k: f64, rikt: f64) {
    let f = (fas_099 * 2.4 * PI).sin() * k;
    p.ben = [16. * f, 16. * f]; p.ben_y = [-40. * (-f).max(0.), -40. * f.max(0.)]; p.lyft = -f.abs() * 12.;
    p.luta += 4. * f * 0.5; p.rikt += 0.35 * rikt * k;
}

/// Nickar "ja": två tydliga nickar på 1,4 s, hela huvudet ner och kroppen följer med lite
pub fn nicka_ja(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
    const D: f64 = 1.4;
    if !(0. ..D).contains(&tl) { return (f.clone(), p.clone()); }
    let (mut f, mut p) = l.nicka(f, p, tl, D, 2.);
    let n = p.nick[0];
    p.nick = [1.5 * n, 1.5 * p.nick[1]];
    p.upp -= 0.5 * n; p.lyft += 6. * n; p.strack -= 0.01 * n;
    f.le += 0.25 * puls(0., D, tl, 0.3);
    (f, p)
}

/// Skakar på huvudet "nej": två lugna varv på 1,9 s, ansiktet vänder sig åt sidorna, kroppen följer lite, lite mindre leende
pub fn skaka_nej(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
    const D: f64 = 1.9;
    if !(0. ..D).contains(&tl) { return (f.clone(), p.clone()); }
    let (mut f, mut p) = l.skaka_huvud(f, p, tl, D, 2.);
    let (sk, e) = (p.skak[0], puls(0., D, tl, 0.35));
    p.rikt += 0.32 * sk; p.boj -= 1.6 * sk;
    f.le -= 0.5 * e; f.bryn = f.bryn.max(0.6 * e); f.bryn_v += 14. * e;
    (f, p)
}

/// Hoppar till (förvånad): ett litet ryck uppåt på 0,4 s, stora ögon direkt, armarna ut, landar och sjunker lite. 1,2 s.
pub fn hoppa_till(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
    let mut f = uttryck(l, f, "forvanad", mjuk(tl / 0.08));
    let mut p = p.clone();
    let u = bage(0., 0.42, tl);
    p.lyft -= 32. * u; p.ben_y[0] -= 10. * u; p.ben_y[1] -= 10. * u;
    p.strack += 0.045 * u; p.bred -= 0.02 * u;
    let land = bage(0.4, 0.68, tl);
    p.strack -= 0.04 * land; p.bred += 0.03 * land;
    // armarna far upp (glider ut bakom kroppen) och ner igen; förvånad-uttryckets armvinkel tas bort så att de syns efteråt
    f.armar = [8., 8.];
    let upp = puls(0.02, 0.6, tl, 0.12);
    p.armar[0] += 84. * upp; p.armar[1] += 84. * upp;
    p.svans += 10. * bage(0.08, 0.6, tl);
    f.ogon_s = f.ogon_s.map(|o| o * (1. + 0.08 * bage(0.04, 0.4, tl)));
    (f, p)
}

/// när sats_hopp lämnar marken (s in)
pub const SATS_T0: f64 = 1.25;
/// Tar sats och hoppar: hukar och gungar bakåt (0–0,5 s), gungar två gånger i knäna, samlar sig och siktar (0,5–1,2 s),
/// hoppar 170 px högt och `langd` px åt höger (0,75 s), landar mjukt. Ger [ansikte, pose] med p.x flyttad. 2,85 s.
/// v5 (Sanna 1:22, "more anticipation to jump"): förr gick hon iväg efter 0,62 s med en kort huk.
pub fn sats_hopp(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64, langd: f64) -> (Ansikte, Pose) {
    const T0: f64 = SATS_T0; const LUFT: f64 = 0.75;
    let mut f = f.clone();
    let huka = mjuk(tl / 0.5) * (1. - mjuk((tl - T0 + 0.06) / 0.1));
    let mut p = l.blanda_rak(p, &l.pa(p, "huka"), huka);
    p.boj -= 2.5 * huka * (1. - mjuk((tl - 0.3) / 0.3) * 0.5); p.x -= 10. * huka;
    // två gungningar i knäna, den andra djupare, och sist en stilla stund där hon samlar sig: svansen upp, blicken mot målet
    let gung = 0.7 * bage(0.5, 0.78, tl) + bage(0.78, 1.1, tl);
    p.lyft += 9. * gung; p.strack -= 0.03 * gung; p.bred += 0.022 * gung; p.x -= 5. * gung;
    let samla = mjuk((tl - 0.45) / 0.3) * (1. - mjuk((tl - T0 + 0.04) / 0.08));
    p.svans += 9. * samla; p.lyft += 3. * samla;
    f.lock = f.lock.map(|x| x.max(0.22 * samla)); f.le = f.le.min(1. - 0.5 * samla);
    p.rikt += 0.25 * mjuk(tl / 0.4) * (1. - mjuk((tl - 1.6) / 0.4));
    f.titt[0] += 8. * mjuk(tl / 0.3) * (1. - mjuk((tl - 1.6) / 0.4));
    let u = kl(0., 1., (tl - T0) / LUFT);
    let luft = tl > T0 && tl < T0 + LUFT;
    let kant = if luft { mjuk(u / 0.12) * mjuk((1. - u) / 0.12) } else { 0. };
    let fart = (1. - 2. * u).abs() * kant;
    p.lyft -= if luft { 170. * 4. * u * (1. - u) } else { 0. };
    p.x += langd * mjuk(u);
    p.strack += 0.07 * fart; p.bred -= 0.045 * fart;
    p.ben_y[0] -= 28. * kant; p.ben_y[1] -= 28. * kant;
    p.armar[0] += 10. * kant; p.armar[1] += 10. * kant;
    p.svans += 12. * (PI * u).sin() * (if luft { 1. } else { 0. }) - 6. * bage(T0 + LUFT, T0 + LUFT + 0.5, tl);
    let land = bage(T0 + LUFT - 0.02, T0 + LUFT + 0.32, tl);
    p.strack -= 0.07 * land; p.bred += 0.05 * land; p.lyft += 4. * land;
    f = uttryck(l, &f, "glad", kant);
    f.mun = [f.mun[0].max(10. * kant), f.mun[1].max(10. * kant), f.mun[2], f.mun[3]];
    (f, p)
}

/// Doppar tån och ryser: tittar ner åt höger, lyfter högra foten ut och ner i vattnet (0,8 s), ryser (kroppen darrar,
/// foten skakar), drar tillbaka foten (1,0–1,3 s), slutar ryssa vid 1,7 s. 2,2 s.
pub fn doppa_ta(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
    let mut p = p.clone();
    let titta = mjuk(tl / 0.5);
    p.rikt += 0.45 * titta; p.upp -= 0.7 * titta;
    let mut f = f.clone(); f.titt = [f.titt[0] + 10. * titta, f.titt[1] + 10. * titta];
    let ut = mjuk(tl / 0.55) * (1. - mjuk((tl - 1.0) / 0.3));
    let dopp = bage(0.55, 0.95, tl);
    p.ben[1] += 24. * ut; p.ben_y[1] -= 34. * ut - 20. * dopp;
    p.luta -= 2. * ut; p.boj += 2. * ut;
    let ry = puls(0.82, 1.75, tl, 0.1);
    p.luta += 1.4 * ry * (2. * PI * 8.5 * tl).sin(); p.x += 3. * ry * (2. * PI * 11. * tl).sin();
    p.ben[1] += 7. * ry * (2. * PI * 7. * tl).sin() * ut;
    p.strack -= 0.03 * ry; p.bred -= 0.015 * ry;
    p.armar[0] -= 10. * ry; p.armar[1] -= 10. * ry;
    f = uttryck(l, &f, "forvanad", mjuk((tl - 0.78) / 0.08) * (1. - mjuk((tl - 1.2) / 0.3) * 0.5));
    f.lock = f.lock.map(|x| x.max(0.35 * puls(0.95, 1.75, tl, 0.15)));
    f.bryn_v -= 12. * ry;
    (f, p)
}

/// Sträcker sig mot något högt och skuttar två gånger: tittar upp, armarna upp, två små skutt (1,0 och 1,7 s), når inte,
/// sänker armarna (2,5 s). 3,0 s.
pub fn stracka_skutta(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
    let upp = mjuk(tl / 0.45) * (1. - mjuk((tl - 2.5) / 0.4));
    let strack = mjuk((tl - 0.25) / 0.45) * (1. - mjuk((tl - 2.35) / 0.4));
    let mut p = l.blanda_rak(p, &l.pa(p, "upp"), upp);
    let q = l.pa(&p, "strack");
    p = l.blanda_rak(&p, &q, strack);
    let mut f = uttryck(l, f, "nyfiken", upp);
    f.titt = [f.titt[0] * (1. - upp) + 4. * upp, f.titt[1] - 12. * upp];
    for s0 in [1.0, 1.7] {
        let u = bage(s0, s0 + 0.42, tl);
        p.lyft -= 48. * u; p.ben_y[0] -= 14. * u; p.ben_y[1] -= 14. * u; p.armar[0] += 6. * u; p.armar[1] += 6. * u;
        p.strack += 0.03 * u;
        let land = bage(s0 + 0.4, s0 + 0.62, tl);
        p.strack -= 0.035 * land; p.bred += 0.025 * land;
        p.svans += 8. * bage(s0 + 0.05, s0 + 0.55, tl);
    }
    (f, p)
}

/// Kramar ägget: armarna runt ägget som när hon bär det, gungar lugnt fram och tillbaka med glada slutna ögon. d sekunder.
pub fn krama(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64, d: f64) -> (Ansikte, Pose) {
    let k = puls(0., d, tl, 0.4);
    let mut p = p.clone();
    p.fram = [k, k]; p.klapp = 165. * k; p.arm_y += 40. * k; p.armar = [p.armar[0] * (1. - k), p.armar[1] * (1. - k)];
    let g = (2. * PI * 0.7 * (tl - 0.5)).sin() * puls(0.5, d - 0.3, tl, 0.4);
    p.boj += 3. * g; p.luta += 1.2 * g; p.skak[0] += 0.12 * g;
    p.strack -= 0.012 * g.abs(); p.bred += 0.012 * g.abs();
    let f = uttryck(l, f, "jatteglad", puls(0.45, d - 0.35, tl, 0.15));
    (f, p)
}

/// Puttar ägget: vänd åt sidan (sida −1 vänster, 1 höger) med båda armarna mot ägget, tre puttar (en per s). Varje putt lutar hon
/// sig in, ägget och hon flyttas `steg` px. Ger också hur långt ägget har flyttats (med tecken). Svansen hamnar bakom henne.
pub fn putta(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64, steg: f64, sida: f64) -> (Ansikte, Pose, f64) {
    let k = puls(0., 3.6, tl, 0.35);
    let (pose, arm) = if sida < 0. { ("vanster", 0) } else { ("hoger", 1) };
    let mut p = l.blanda_rak(p, &l.pa(p, pose), k);
    p.armar[arm] += 8. * k; p.upp -= 0.3 * k;
    let mut f = uttryck(l, f, "nyfiken", k);
    f.titt = [f.titt[0] + 6. * sida * k, f.titt[1] + 6. * k];
    let (mut flytt, mut in_) = (0., 0.);
    for i in 0..3 {
        let a = 0.45 + i as f64;
        in_ += bage(a, a + 0.8, tl);
        flytt += sida * steg * mjuk((tl - a - 0.15) / 0.5);
        // små steg medan hon flyttar sig
        let mut ff = f.clone();
        gang(&mut ff, &mut p, (tl - a - 0.15) + 0.25 * i as f64, 0.55 * bage(a + 0.1, a + 0.7, tl), sida);
    }
    p.boj += 4. * sida * in_; p.luta += 1.5 * sida * in_; p.strack -= 0.015 * in_; p.armar[arm] += 4. * in_;
    p.x += flytt;
    (f, p, flytt)
}

/// Sätter sig: sjunker ner på 0,45 s, landar lite djupt (studsar inte) och andas; reser sig de sista 0,6 s om d > 0.
pub fn satta_sig(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64, d: f64) -> (Ansikte, Pose) {
    let ner = mjuk(tl / 0.45) * (1. - mjuk((tl - d + 0.6) / 0.5));
    let mut p = l.blanda_rak(p, &l.pa(p, "sitter"), ner);
    let duns = bage(0.38, 0.75, tl);
    p.sank += 7. * duns; p.strack -= 0.03 * duns; p.bred += 0.02 * duns;
    p.svans -= 6. * bage(0.35, 0.9, tl);
    let upp = bage(d - 0.6, d - 0.1, tl);
    p.strack += 0.02 * upp;
    (f.clone(), p)
}

/// Vinkar som lila dinon i 033 (VINKA lila: 95° ± 10°, inget ut): armen bakom kroppen men högt, 1 sväng/s, lutar lite åt armen.
/// d sekunder, högra armen.
pub fn vinka(f: &Ansikte, p: &Pose, tl: f64, d: f64) -> (Ansikte, Pose) {
    let mut p = p.clone();
    if !(0. ..d).contains(&tl) { return (f.clone(), p); }
    let v = mjuk(tl / 0.5) - mjuk((tl - d + 0.5) / 0.5);
    let s = (2. * PI * (tl - 0.35).max(0.)).sin();
    p.armar[1] += v * (95. + 10. * s);
    p.boj += 2. * v;
    p.vink = kl(0., 1., 4. * v);
    (f.clone(), p)
}

/// Trött: sömnig, gäspar stort en gång (0,5–2,2 s) med ögonen nästan stängda och sträcker lite på sig, sedan sömnig igen. d sekunder.
pub fn trott(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
    let mut f = uttryck(l, f, "somnig", mjuk(tl / 0.5));
    let mut p = p.clone();
    let g = bage(0.5, 2.2, tl).powf(0.7);
    f.mun = [f.mun[0] + 16. * g, f.mun[1] + 22. * g, f.mun[2], f.mun[3] + 4. * g];
    f.streck *= 1. - g; f.lock = f.lock.map(|x| x + (0.9 - x) * g);
    p.strack += 0.03 * g; p.upp += 0.4 * g; p.armar[0] += 10. * g; p.armar[1] += 10. * g;
    p.luta += 2. * mjuk((tl - 2.0) / 0.6);
    p.lyft += 4. * mjuk((tl - 2.0) / 0.6);
    (f, p)
}

/// Undrar: nyfiken, lägger huvudet på sned (0–1,4 s), sedan tittar hon upp och funderar "hmm" (1,4–2,8 s)
pub fn undrar(l: &Rigg, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
    let (a, b) = (mjuk(tl / 0.4), mjuk((tl - 1.4) / 0.4));
    let mut f = uttryck(l, f, "nyfiken", a * (1. - b));
    f = uttryck(l, &f, "tanker", b);
    let mut p = p.clone();
    p.boj += 4.5 * a * (1. - b) - 2.5 * b; p.luta += 1.5 * a * (1. - b) - 1. * b;
    p.skak[0] += 0.18 * a * (1. - b) - 0.12 * b;
    f.le_x += 6. * (2. * PI * 0.8 * tl).sin() * b;
    (f, p)
}
