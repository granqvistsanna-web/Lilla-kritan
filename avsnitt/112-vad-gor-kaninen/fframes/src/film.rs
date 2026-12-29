//! Filmen: raderna (rader.json) → vad kaninen, grisen, sakerna och kameran gör vid tiden t. Allt hänger på radens början och hålls till radens
//! slut, så Malins riktiga tider kan läggas in utan att något här ändras. Rörelserna är rorelser.rs, bilden ritas i video.rs.
use crate::{rader::{self, T, rad, rad_vid}, rorelser::{self as r, *}};
use kritan::{ella_ror::{fard, lin}, rigg::{mix, mix2, vink}};
use serde_json::{Value, json};
use std::sync::LazyLock;

// ---- remsan ----
/// stationernas plats på remsan (rorelser.rs har x 0 i varje station): handfatet, pallen, badkaret, nallen, golvkudden, sängen
pub const OX: [f64; 6] = [0., 1245., 2145., 4600., 6000., 9000.];
/// klippets station: 0 tvättar, 1 dricker, 2 badar, 3 plaskar, 4 torkar, 5 borstar, 6 kramar, 8 läser, 9 blundar
pub fn station(n: usize) -> usize { match n { 0 | 5 => 0, 1 => 1, 2..=4 => 2, 6 => 3, 8 => 4, _ => 5 } }
/// vinkningen i riggen lyfter armen 100 ± 14 grader: här lägre, så att axeln inte glider ut från kroppen
const VINK: f64 = 0.76;
pub const HEJ: f64 = -1130.;              // där kaninen stannar och vinkar i början
const VID_FAT: f64 = r::VID_HF;
const VID_PALL: f64 = OX[1] + r::DX;
const VID_KAR: f64 = OX[2] + r::BREDVID[0];
const VID_NALLE: f64 = OX[3] + r::KX;
const VID_KUDDE: f64 = OX[4] + r::LX;

// ---- händelserna i filmens tid ----
/// klunkarna ur flaskan: en i sekunden tills Malin säger välling
pub static KLUNK: LazyLock<Vec<f64>> = LazyLock::new(|| { let (a, b) = (T("07") + 2.2, T("10") - 0.4); (0..).map(|i| a + i as f64).take_while(|t| *t < b).collect() });
/// slagen i vattnet: (tid, tass); 2 = båda. Tre åt gången med en paus emellan; det sista stora får ankan att hoppa
pub static SLAG: LazyLock<Vec<(f64, usize)>> = LazyLock::new(|| {
    let mut l: Vec<f64> = (0..).flat_map(|g| (0..3).map(move |i| 0.9 + 2.1 * g as f64 + 0.45 * i as f64)).map(|x| T("17") + x).take_while(|t| *t < T("18") - 0.1).collect();
    l.extend([T("18") + 1.55, T("18") + 2.]); l.extend([0.35, 0.8, 1.25, 2.].map(|x| T("19") + x));
    let mut l: Vec<_> = l.into_iter().enumerate().map(|(i, t)| (t, i % 2)).collect();
    l.push((T("20") + 0.45, 2)); l });
/// grisen vänder blad
pub static BLAD: LazyLock<[f64; 4]> = LazyLock::new(|| [T("36") + 0.7, T("36") + 3.3, T("39") + 1.3, T("42") + 0.9]);

/// klippens tid s vid filmens tid t: (t, s) med rät linje emellan. Där s nästan står stilla fortsätter handlingen (gnuggandet, klunkarna …) i filmens tid.
static VARV: LazyLock<[Vec<(f64, f64)>; 10]> = LazyLock::new(|| { let l = |v: &[(&str, f64, f64)]| v.iter().map(|(id, d, s)| (T(id) + d, *s)).collect::<Vec<_>>(); [
    l(&[("03", 0., 0.), ("03", 2.3, 2.3), ("06", 0., 2.9), ("06", 0.5, 3.4), ("06", 2.6, 5.65), ("06s", 0., 6.3), ("06s", 0.8, 7.2)]),
    l(&[("07", 0., 0.), ("07", 2.2, 2.2), ("10", 0., 4.15), ("10", 1.4, 5.55), ("10s", 0., 6.3), ("10s", 2.2, 8.6)]),
    l(&[("11", 0., 0.), ("11", 2.8, 2.8), ("13", 0., 3.45), ("13", 1.2, 4.65), ("14", 0., 4.7), ("14", 1.4, 6.1), ("16", 0., 6.35), ("16", 0.9, 7.25), ("17", 0., 8.)]),
    l(&[("17", 0., 0.), ("17", 0.9, 0.9), ("20", 0., 2.9), ("20", 1.8, 4.7), ("20s", 0., 4.85), ("20s", 4.4, 9.25)]),
    l(&[("21", 0., 0.), ("21", 2.2, 2.2), ("23", 0., 3.2), ("23", 1.1, 4.3), ("24", 0., 4.65), ("24", 4.7, 9.35), ("24s", 0., 9.42), ("24s", 1.6, 11.)]),
    l(&[("25", 0., 0.), ("25", 2.2, 2.2), ("26", 0., 3.15), ("26", 0.45, 3.6), ("27", 0., 3.68), ("27", 1.1, 4.78), ("28", 0.3, 5.0), ("30s", 0., 6.1), ("30s", 2.4, 8.4)]),
    vec![(T("31") + GA_NALLE, 0.), (T("31") + GA_NALLE + 2.7, 2.7), (T("34s"), 5.3), (T("34s") + 1.6, 6.9)],
    vec![(0., 0.), (1., 0.)],
    l(&[("41", 0., 0.), ("41", 4.1, 4.1), ("43", 1.5, 4.12), ("43", 2.4, 3.0), ("43", 3.3, 2.1), ("43", 4.35, 1.05), ("43", 4.7, 0.7)]),
    l(&[("44", 0., 0.), ("44", 1.1, 1.1), ("44", 3.3, 2.1), ("44", 4.9, 3.6), ("46", 0., 4.1), ("46", 1., 5.05), ("47", 0., 5.2), ("47", 3.8, 9.), ("47", 4., 9.05)]),
] });
pub fn s(n: usize, t: f64) -> f64 { lin(t, &VARV[n]) }
/// när klippet n når s
pub fn nar(n: usize, v: f64) -> f64 { VARV[n].windows(2).find(|w| v >= w[0].1 && v <= w[1].1 && w[1].1 > w[0].1).map_or_else(|| panic!("klipp {n} når aldrig {v}"), |w| w[0].0 + (w[1].0 - w[0].0) * (v - w[0].1) / (w[1].1 - w[0].1)) }

// ---- kaninens väg ----
const GA_NALLE: f64 = 2.9;
#[derive(Clone, Copy)] pub enum Del {
    /// går från, till, tid, med nallen under armen
    Ga(f64, f64, f64, bool),
    /// står i början: vinkar, undrar, ser handfatet
    Hej,
    /// står bredvid golvkudden med nallen
    VidKudden,
    Klipp(usize) }
/// (från, börjar med ett bildklipp, vad)
pub static DELAR: LazyLock<Vec<(f64, bool, Del)>> = LazyLock::new(|| { use Del::*; let slut = |id: &str, a: f64| rad(id).d - a; vec![
    (0., true, Ga(HEJ - 1280., HEJ, 3.2, false)), (T("01") + 3.2, false, Hej), (T("02s"), false, Ga(HEJ, VID_FAT, slut("02s", 0.), false)), (T("03"), false, Klipp(0)),
    (T("06s") + 0.6, false, Ga(VID_FAT, VID_PALL, slut("06s", 0.6), false)), (T("07"), false, Klipp(1)),
    (T("10s") + 2.3, false, Ga(VID_PALL, VID_KAR, slut("10s", 2.3), false)), (T("11"), false, Klipp(2)), (T("17"), false, Klipp(3)), (T("21"), false, Klipp(4)),
    (T("24s") + 2.2, false, Ga(VID_KAR, VID_FAT, slut("24s", 2.2), false)), (T("25"), false, Klipp(5)),
    (T("31"), true, Ga(VID_NALLE - 980., VID_NALLE, GA_NALLE, false)), (T("31") + GA_NALLE, false, Klipp(6)),
    (T("34s") + 1.6, false, Ga(VID_NALLE, VID_KUDDE, slut("34s", 1.6), true)), (T("35"), false, VidKudden), (T("41"), false, Klipp(8)),
    (T("44"), true, Klipp(9)) ] });
/// vilken del av vägen kaninen är på
pub fn del_vid(t: f64) -> usize { DELAR.iter().rposition(|d| d.0 <= t + 1e-9).unwrap_or(0) }
fn med(mut f: Fig, uttryck: &str, k: f64) -> Fig { let titt = f.f.titt; f.f = bl(&f.f, &utt(uttryck), k); f.f.titt = titt; f }
fn del(i: usize, t: f64) -> Fig {
    let (t0, _, d) = DELAR[i]; let tl = t - t0;
    match d {
        Del::Ga(a, b, d, nalle) => { let start = if i == 0 { T("01") } else { t0 }; let mut f = gar(t - start, a, b, d, t);
            if i == 0 { f.f.titt = mix2(f.f.titt, [5., -9.], stund(t - start, 0.9, 2.9, 0.3)); }   // ser upp på titeln
            if nalle { bar(f, 0.) } else { f } }
        Del::Hej => {
            let (s2, slut) = (t - T("02"), rad("02").d);
            let mut f = bl(&utt("glad"), &utt("jatteglad"), stund(tl, 0.1, 2.05, 0.15));   // ögonen är öppna igen när titeln flyger
            f = bl(&f, &utt("nyfiken"), e(s2, 0., 0.15));
            let mut p = kritan::rigg::liv(&f, &KANIN.pose0(), t);
            let a0 = p.armar[0]; (f, p) = vink(&f, &p, tl - 0.25, 2.2, false); p.armar[0] = a0 + VINK * (p.armar[0] - a0);
            let ser = e(s2, slut - 0.9, slut - 0.5);
            f.titt = mix2(f.titt, [11., 2.], ser); p.rikt = 0.35 * ser; p.oron[1] += 7. * e(s2, 0.5, 0.8) * (1. - ser);
            f.titt = mix2(f.titt, [2., -10.], stund(t, *TITEL_UT - 0.1, T("02") + 0.05, 0.2));   // följer titeln när den flyger upp
            Fig::ny(f, p, HEJ, MARK) }
        Del::VidKudden => {
            let fniss = stund(t, T("38") + 0.4, T("39") + 0.2, 0.15);
            let f0 = bl(&bl(&utt("glad"), &utt("jatteglad"), stund(tl, 0.3, 2.6, 0.15)), &utt("fnissig"), fniss);
            let mut p = kritan::rigg::liv(&f0, &KANIN.pose0(), t); let mut f = f0;
            f.titt = [10., 2.]; p.rikt = 0.35 * e(tl, 0., 0.5); p.boj = 1.4 * fniss * sv(1.6, t);
            bar(Fig::ny(f, p, VID_KUDDE, MARK), e(tl, 1.3, 2.1)) }
        Del::Klipp(n) => {
            let mut f = r::fig(n, s(n, t), t);
            f = match n {
                1 => med(f, "forvanad", stund(t, T("10s") + 1.9, T("10s") + 2.6, 0.15)),
                2 => med(f, "nyfiken", stund(t, T("12") + 0.1, T("13") + 0.05, 0.15)),
                8 => { let g = t - T("43"); let gasp = stund(g, 0.15, 1.45, 0.25);   // gäspar innan den kliver ner, vinkar sedan
                    let mut f = med(f, "gapar", gasp); if gasp > 0. { f.f.lock = mix2(f.f.lock, [1., 1.], gasp); }
                    if g > 4.4 { let (_, q) = vink(&f.f, &kritan::rigg::Pose { armar: [0.; 2], luta: 0., ..f.p.clone() }, g - 4.7, 2.1, false);
                        let k = e(g, 4.4, 4.75) * (1. - e(g, 6.75, 7.1)); f.hand[0].k *= 1. - k; f.p.armar[0] = VINK * q.armar[0]; f.p.luta += q.luta; }
                    f }
                _ => f };
            let ox = OX[station(n)]; f.x += ox; if let Some((q, _)) = &mut f.nalle { q[0] += ox; }
            f }
    }
}
/// kaninen i världen, och delen den är på
pub fn kanin(t: f64) -> (Fig, usize) {
    let i = del_vid(t); let (t0, klipp, _) = DELAR[i]; let f = del(i, t);
    let k = e(t, t0, t0 + 0.4);
    (if klipp || k >= 1. { f } else { bland(&del(i - 1, t), &f, k) }, i)
}
/// där bilden senast klipptes till en ny plats (öronens släp räknas därifrån)
pub fn klippt(i: usize) -> f64 { DELAR[..=i].iter().rev().find(|d| d.1).map_or(0., |d| d.0) }

// ---- grisen ----
pub fn grisen(t: f64) -> Las {
    if t >= T("41") {
        let mut l = de_laser(s(8, t), t, t - T("43") - 5.1).1;
        if t < T("41") + 0.4 { let f = ensam(t); l.gris = bland(&f.gris, &l.gris, e(t, T("41"), T("41") + 0.4)); l.bok = (mix2(f.bok.0, l.bok.0, e(t, T("41"), T("41") + 0.4)), l.bok.1); }
        return l; }
    ensam(t)
}
fn ensam(t: f64) -> Las {
    let upp = stund(t, T("35") + 0.1, T("36") - 0.1, 0.25) + stund(t, T("37") + 0.05, T("39") + 0.15, 0.25);
    grisen_laser(upp, t - T("38"), t - T("35") - 1.2, t)
}

// ---- kameran ----
/// [mitten x, y, zoom]. Raka klipp mellan utsnitten; kameran glider bara när kaninen går
pub fn kam(t: f64) -> [f64; 3] {
    let vid = |st: usize, x: f64, y: f64, z: f64| [OX[st] + x, y, z];
    let glid = |a: [f64; 3], b: [f64; 3], k: f64| std::array::from_fn(|i| mix(a[i], b[i], k));
    let (fat, pall, hopp, nara, duk) = (vid(0, HX, 560., 1.3), vid(1, -60., 560., 1.3), vid(2, -60., 402., 0.98), vid(2, 100., 470., 1.6), vid(2, -130., 545., 1.2));
    let (kudde, gris, sang) = (vid(4, -170., 520., 1.05), vid(4, 262., 520., 1.35), vid(5, 0., 440., 1.1));
    let rd = rad_vid(t); let q = t - rd.t;
    // kameran följer med i samma fart som kaninen går: från a till b under radens sista del
    let ga = |a, b, fran: f64| { let (d, m) = (rd.d - fran, (0.4 * (rd.d - fran)).min(0.9)); glid(a, b, fard(q - fran, 0., 1., d, m, m)) };
    // i början går kameran mjukt in mot titeln och kaninen (handfatet är strax utanför bild vid zoom 1)
    match rd.id.as_str() {
        "00" | "01" => glid([HEJ, 450., 1.], [HEJ, 470., 1.06], e(t, 0., 4.4)), "02" => [HEJ, 520., 1.7], "02s" => ga([HEJ, 520., 1.15], fat, 0.),
        "03" => fat, "04" => vid(0, 20., 545., 1.5), "05" => vid(0, 10., 560., 2.1), "06" => vid(0, 20., 545., 1.5), "06s" => ga(fat, pall, 0.6),
        "07" => pall, "08" => vid(1, 35., 545., 1.5), "09" => vid(1, 60., 565., 2.1), "10" => pall, "10s" => ga(pall, hopp, 2.3),
        "11" => if s(2, t) < NARA[0] { hopp } else { nara }, "12" | "13" | "14" => nara, "15" => vid(2, 95., 440., 2.1), "16" => vid(2, 90., 490., 1.25),
        "17" | "18" => vid(2, 110., 480., 1.55), "19" => vid(2, 110., 560., 2.2), "20" => vid(2, 110., 440., 1.5), "20s" => if s(3, t) < NARA[1] { vid(2, 110., 440., 1.5) } else { hopp },
        "21" => duk, "22" | "23" => vid(2, -340., 545., 1.5), "24" => vid(2, -400., 480., 1.9), "24s" => ga(duk, fat, 2.2),
        "25" => fat, "26" | "27" => vid(0, 0., 510., 1.8), "28" => fat, "29" => vid(0, 5., 530., 1.7), "30" => vid(0, 0., 545., 2.3), "30s" => vid(0, 10., 530., 1.6),
        "31" => vid(3, 30., 545., 1.2), "32" => vid(3, -90., 545., 1.5), "33" => vid(3, -150., 560., 2.1), "34" => vid(3, -110., 545., 1.35), "34s" => ga(vid(3, 30., 545., 1.2), kudde, 1.6),
        "35" => kudde, "36" => gris, "37" => vid(4, 235., 470., 1.8), "38" => kudde, "39" => gris, "40" => vid(4, 235., 540., 2.1), "41" => kudde, "42" => vid(4, 5., 520., 1.35), "43" => kudde,
        "44" => sang, "45" => vid(5, 40., 380., 1.6), "46" => vid(5, 30., 320., 2.2), "47" => sang,
        "48" => glid(sang, [sang[0], sang[1] - ARK, 1.], fard(q, 0., 1., 1.9, 0.9, 0.9)), "58" => glid([sang[0], sang[1] - ARK, 1.], sang, fard(q, 0., 1., 2.1, 0.9, 0.9)),
        _ => [sang[0], sang[1] - ARK, 1.] }
}
/// så långt upp från sängen klistermärkesarket sitter på väggen
pub const ARK: f64 = 1500.;

// ---- titeln och märkena ----
/// titelns ord poppar in från 0,12 s med 0,2 s emellan; hela titeln flyger upp ur bild före närbilden (rad 02)
pub const TITEL_IN: [f64; 2] = [0.12, 0.2];
pub static TITEL_UT: LazyLock<f64> = LazyLock::new(|| T("02") - 0.95);
/// Natten: ljuset dämpas medan kaninen lägger sig (i helbilden, före "God natt, kaninen"), och är uppe igen vid klistermärkesarket (kameran högt på väggen). 0–1
pub fn natt(t: f64) -> f64 { let upp = ((kam(T("47"))[1] - kam(t)[1] - 150.) / (ARK - 150.)).clamp(0., 1.); e(t, T("47") + 0.4, T("47") + 3.2) * (1. - upp) }
/// orden: (bildfil, raden där märket landar på ordet, [x, y, bredd], plattans färg, lutning, raden på arket)
pub const ORD: [(&str, &str, [f64; 3], &str, f64, &str); 9] = [
    ("tvattar", "04", [1480., 235., 340.], "#F7C9B8", -4., "49"), ("dricker", "08", [1560., 235., 340.], "#BFD9EE", 4., "50"), ("badar", "14", [1530., 235., 340.], "#F6DC94", -3., "51"),
    ("plaskar", "18", [1530., 235., 340.], "#BFE0D2", 5., "52"), ("torkar", "22", [1480., 235., 340.], "#F7C9B8", -4., "53"), ("borstar", "28", [1480., 235., 340.], "#F6DC94", 4., "54"),
    ("kramar", "32", [1530., 235., 340.], "#BFE0D2", -5., "55"), ("laser", "39", [1530., 235., 340.], "#F7C9B8", 4., "56"), ("blundar", "45", [1530., 235., 340.], "#BFD9EE", -3., "57")];
pub struct Marke { pub nr: usize, pub tid: f64, pub dy: f64, pub plats: [f64; 3], pub t0: f64, pub t1: f64, pub gnistor: bool }
pub fn marken(t: f64) -> Vec<Marke> {
    let rd = rad_vid(t);
    if let Some(nr) = ORD.iter().position(|o| o.1 == rd.id) { return vec![Marke { nr, tid: t - rd.t, dy: 0., plats: ORD[nr].2, t0: rd.ord, t1: rd.d, gnistor: nr != 8 }]; }
    if t < T("48") { return vec![]; }
    // arket sitter på väggen: det följer med kameran ner i bild och upp igen. Märkena faller in fem över fyra, och studsar till på sitt ord
    let dy = -ARK - (kam(t)[1] - 455.);
    let mut l: Vec<(bool, Marke)> = (0..9).map(|nr| { let k = nr as f64; let nu = ORD[nr].5 == rd.id; let q = t - rd.t - rd.ord;
        let stor = if nu { e(q, -0.05, 0.12) * (1. - e(q, 0.75, 1.)) } else { 0. };
        (nu, Marke { nr, tid: t - T("48"), dy, plats: [960. + if nr < 5 { k - 2. } else { k - 6.5 } * 350., if nr < 5 { 300. } else { 760. }, 300. + 72. * stor], t0: 1.7 + 0.2 * k, t1: 1e9, gnistor: true }) }).collect();
    l.sort_by_key(|m| m.0);
    l.into_iter().map(|m| m.1).collect()
}

// ---- ljuden ----
/// effekterna: (klipp, s i klippet, fil, nivå, längd om filen klipps). Nivåerna är riggprovets och 114:s (../114-kaninens-dag/ljud.md)
const LJUD: &[(usize, f64, &str, f64, Option<f64>)] = &[
    (0, 5.6, "glimt/glimt-1", 0.6, None), (0, 5.5, "kanin-gullig/kanin-gullig-2", 0.7, None), (0, 3.8, "droppar/droppar-1", 0.4, Some(1.4)),
    (1, 7.5, "kanin-ny/kanin-ny-mmm-1", 0.8, None),
    (2, 0.9, "hopp-mjuk/hopp-mjuk-1", 0.7, None), (2, 1.93, "plask-stor/plask-stor-1", 0.6, None), (2, 3.55, "skaka-vatten/skaka-vatten-1", 0.4, Some(1.1)), (2, 5.75, "pop/pop-1", 0.4, None), (2, 6.6, "kanin-gullig/kanin-gullig-3b", 0.6, None),
    (3, 0.4, "badanka-pip/badanka-pip-1", 0.5, None), (3, 3.35, "plask-stor/plask-stor-2", 0.6, None), (3, 4.17, "badanka-pip/badanka-pip-2", 0.6, None), (3, 5.0, "kanin-ny/kanin-ny-fniss-1", 0.8, None), (3, 6.5, "hopp-mjuk/hopp-mjuk-2", 0.7, None), (3, 7.65, "landa-mjuk/landa-mjuk-1", 0.6, None), (3, 7.95, "skaka-vatten/skaka-vatten-1", 0.5, Some(1.1)),
    (4, 4.0, "handduk-gnugg/handduk-gnugg-2", 0.5, None), (4, 5.3, "handduk-gnugg/handduk-gnugg-3", 0.5, None), (4, 6.4, "pop/pop-2", 0.6, None), (4, 7.2, "handduk-gnugg/handduk-gnugg-4", 0.5, None), (4, 8.4, "handduk-gnugg/handduk-gnugg-1", 0.5, Some(0.9)), (4, 9.25, "pop/pop-1", 0.6, None), (4, 9.5, "kanin-ny/kanin-ny-fortjust-1", 0.8, None),
    (5, 3.9, "kanin-ny/kanin-ny-fniss-2", 0.7, None), (5, 7.35, "glimt/glimt-2", 0.6, None),
    (6, 0.35, "kanin-ny/kanin-ny-fortjust-2", 0.8, None), (6, 2.6, "kanin-gullig/kanin-gullig-3b", 0.6, None),
    (8, 1.15, "hopp-mjuk/hopp-mjuk-3", 0.6, None), (8, 2.05, "landa-mjuk/landa-mjuk-2", 0.6, None),
    (9, 2.2, "pop/pop-2", 0.25, None), (9, 5.6, "prassel-tyg/prassel-tyg-1", 0.7, None), (9, 7.5, "prassel-tyg/prassel-tyg-1", 0.5, None)];
/// (rad, s in i raden, fil, nivå, längd)
const LJUD_RAD: &[(&str, f64, &str, f64, Option<f64>)] = &[
    ("00", 0.12, "pop/pop-1", 0.35, None), ("00", 0.32, "pop/pop-2", 0.35, None), ("00", 0.52, "pop/pop-1", 0.4, None), ("00", 0.62, "glimt/glimt-1", 0.5, None), ("01", 3.2, "kanin-gullig/kanin-gullig-2", 0.6, None),
    ("35", 1.0, "noff-gullig/noff-gullig-2", 0.7, None), ("38", 1.0, "noff-fniss/noff-fniss-1", 0.5, None), ("43", 0.2, "gaspning/gaspning-2", 0.6, None), ("43", 5.0, "noff-gullig/noff-gullig-4", 0.7, None),
    ("43", 2.5, "hopp-mjuk/hopp-mjuk-4", 0.6, None), ("43", 4.2, "landa-mjuk/landa-mjuk-3", 0.6, None), ("44", 0.0, "prassel-tyg/prassel-tyg-1", 0.5, None),
    ("48", 1.7, "glimt/glimt-2", 0.5, None), ("58", 0.7, "snark-pip/snark-pip-1", 0.45, None),
    // arket: handlingens ljud, lågt
    ("49", 1.1, "droppar/droppar-1", 0.3, Some(1.2)), ("50", 1.1, "slurp/slurp-4", 0.35, None), ("51", 1.1, "plask/plask-3", 0.3, None), ("52", 1.1, "badanka-pip/badanka-pip-2", 0.35, None), ("53", 1.1, "handduk-gnugg/handduk-gnugg-3", 0.3, Some(1.1)),
    ("54", 1.1, "borsta/borsta-1", 0.3, Some(1.1)), ("55", 1.1, "kanin-gullig/kanin-gullig-3b", 0.35, None), ("56", 1.1, "bokblad/bokblad-1", 0.4, None)];
pub fn ljud() -> Vec<Value> {
    let mut l: Vec<Value> = rader::LJUD.to_vec();
    let mut lagg = |t: f64, fil: &str, vol: f64, langd: Option<f64>| { let mut x = json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol }); if let Some(d) = langd { x["langd"] = d.into(); x["fade"] = d.min(0.35).into(); } l.push(x) };
    for (n, s, f, v, d) in LJUD { lagg(nar(*n, *s), f, *v, *d); }
    for (id, s, f, v, d) in LJUD_RAD { lagg(T(id) + s, f, *v, *d); }
    // handlingar som går om tills raden är slut: samma ljud, en tagning i taget
    let mut om = |a: f64, b: f64, steg: f64, filer: &[&str], vol: f64, langd: f64| { let mut i = 0; let mut t = a; while t < b - 0.4 { lagg(t, filer[i % filer.len()], vol, Some(langd.min(b - t))); t += steg; i += 1; } };
    let kran = nar(0, 0.35); lagg_kran(&mut om, kran, nar(0, 4.9));
    om(nar(0, 1.0), nar(0, 3.5), 3.3, &["skrubb/skrubb-1"], 0.5, 2.6);
    om(nar(4, 1.8), nar(4, 3.4), 2.4, &["handduk-gnugg/handduk-gnugg-1", "handduk-gnugg/handduk-gnugg-3", "handduk-gnugg/handduk-gnugg-4"], 0.55, 2.2);
    om(nar(5, 1.8), nar(5, 3.3), 2., &["borsta/borsta-1", "borsta/borsta-2"], 0.55, 1.6); om(nar(5, 4.8), nar(5, 6.2), 2., &["borsta/borsta-3", "borsta/borsta-4"], 0.55, 1.6);
    for (i, t) in KLUNK.iter().enumerate() { lagg(*t, ["slurp/slurp-3", "slurp/slurp-4", "slurp/slurp-5", "slurp/slurp-6"][i % 4], 0.55, None); }
    for (i, (t, j)) in SLAG.iter().enumerate() { if *j < 2 { lagg(*t, ["plask/plask-1", "plask/plask-3", "plask/plask-2", "plask/plask-4"][i % 4], if i % 4 == 3 { 0.9 } else { 0.45 }, None); } }
    for t in BLAD.iter() { lagg(t + 0.1, "bokblad/bokblad-1", 0.6, None); }
    for (nr, o) in ORD.iter().enumerate() { let rd = rad(o.1); lagg(rd.t + rd.ord, if nr % 2 == 0 { "pop/pop-1" } else { "pop/pop-2" }, if nr == 8 { 0.25 } else { 0.5 }, None);
        lagg(T("48") + 1.7 + 0.2 * nr as f64, if nr % 2 == 0 { "pop/pop-1" } else { "pop/pop-2" }, 0.2, None); }
    // ett tass per steg, när foten sätts ner
    let mut k = 0; for (i, d) in DELAR.iter().enumerate() { if let Del::Ga(a, b, d, _) = d.2 { let t0 = if i == 0 { T("01") } else { DELAR[i].0 };
        let n = |s: f64| (fard(s, a, b, d, 0.4, 0.4) - a).abs() / STEG; let mut j = 1.; for q in 1..(d * 100.) as usize { let s = q as f64 / 100.; if n(s) >= j { lagg(t0 + s, &format!("tass/tass-{}", k % 6 + 1), 0.25, None); j += 1.; k += 1; } } } }
    l
}
/// kranen är en enda fil på 13 s
fn lagg_kran(om: &mut impl FnMut(f64, f64, f64, &[&str], f64, f64), a: f64, b: f64) { om(a, b, 12.5, &["kran/kran-1"], 0.35, 13.); }

#[cfg(test)]
mod test {
    use super::*;
    /// inget hoppar mellan två bildrutor i hela filmen (utom vid bildklippen), och fötterna är över badkarets kant när kaninen hoppar i och ur
    #[test]
    fn inga_hopp() {
        let mut fel = vec![];
        let tal = |t: f64| { let (q, i) = kanin(t); let ([a, b], v0) = q.tass(0); let ([c, d], v1) = q.tass(1); let p = &q.p;
            let n = q.nalle.map_or([0.; 2], |n| n.0);
            (vec![("x", q.x, 26.), ("y", q.y + K * p.lyft, 46.), ("tass v x", a, 62.), ("tass v y", b, 62.), ("tass h x", c, 62.), ("tass h y", d, 62.), ("arm v", v0, 26.), ("arm h", v1, 26.),
                ("luta", q.f.luta + p.luta, 3.), ("boj", p.boj, 4.6), ("strack", q.f.strack + p.strack, 0.04), ("rikt", p.rikt, 0.14), ("ligg", q.ligg, 0.05), ("ora", q.vat[0] + p.oron[0], 46.), ("nalle x", n[0], 30.), ("nalle y", n[1], 30.)], i, q.nalle.is_some()) };
        let gtal = |t: f64| { let l = grisen(t); let ([a, b], _) = l.gris.tass(0); let ([c, d], _) = l.gris.tass(1); vec![("g tass v x", a, 62.), ("g tass v y", b, 62.), ("g tass h x", c, 62.), ("g tass h y", d, 62.), ("g rikt", l.gris.p.rikt, 0.14), ("bok x", l.bok.0[0], 26.), ("bok y", l.bok.0[1], 26.), ("nick", l.gris.p.nick[0], 0.12)] };
        let n = (*rader::LANGD * 30.) as usize;
        let mut f = tal(0.); let mut g = gtal(0.);
        for i in 1..n { let t = (i as f64 + 0.01) / 30.; let ny = tal(t); let gny = gtal(t);
            let klipp = DELAR.iter().any(|d| d.1 && (t - d.0).abs() < 0.04) || (t - nar(2, NARA[0])).abs() < 0.04 || (t - nar(3, NARA[1])).abs() < 0.04;
            if !klipp { for (a, b) in f.0.iter().zip(&ny.0) { if a.0.starts_with("nalle") && !(f.2 && ny.2) { continue; }
                let d = if a.0.starts_with("arm") { ((a.1 - b.1 + 540.).rem_euclid(360.) - 180.).abs() } else { (a.1 - b.1).abs() };
                if d > a.2 { let rd = rad_vid(t); fel.push(format!("{}+{:.2} {}: {:.2} -> {:.2}", rd.id, t - rd.t, a.0, a.1, b.1)); } }
                for (a, b) in g.iter().zip(&gny) { if (a.1 - b.1).abs() > a.2 { let rd = rad_vid(t); fel.push(format!("{}+{:.2} {}: {:.2} -> {:.2}", rd.id, t - rd.t, a.0, a.1, b.1)); } } }
            f = ny; g = gny; }
        for (n, (t0, d)) in [(2, HOPP_IN), (3, HOPP_UR)] { for i in 0..=60 { let q = r::fig(n, t0 + d * i as f64 / 60., 0.);
            let ande = TX - 500. * TS;
            if q.x - 95. < ande && q.x + 95. > ande && q.y > KANT { fel.push(format!("fötterna genom badkarets ände, klipp {n}: x {:.0} y {:.0}", q.x, q.y)); } } }
        assert!(fel.is_empty(), "{} fel\n{}", fel.len(), fel[..fel.len().min(60)].join("\n"));
    }
}
