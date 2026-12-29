//! 115: allt som räknas. Världen (väggarna och sakernas platser), älgens läge per bildruta, kaninen, kameran, klistermärkena och
//! ljudlistan. Tiderna kommer ur rader.json, och väggarnas platser räknas ur hur långt älgen hinner gå, så att nästa färg alltid tittar
//! fram i ordningsfrågans paus och älgen alltid står framför namnet när raden kräver det: byts rösten räknas allt om.
//!
//! Älgen är speglad (SPEG) utom i sandlådan, så att hennes sakhand (hand 0) är på högersidan, dit hon går.
//! Bytet sker i ett klipp inne i dagen. Rörelserna räknas i riggens ruta, där åt höger i världen då är minus x.
use crate::rader::{self, RADER, T, rad, rad_vid};
use kritan::ella::{self, Del, Pose, Sak};
use kritan::ella_ror::*;
use kritan::kanel_grav;
use kritan::rigg::{self, Rigg, StegTal, in_ut, kl, liv, mix, mix2, mjuk, puls};
use std::{f64::consts::PI, sync::LazyLock};

pub const MARK: f64 = 900.;            // klövarna
pub const GOLV: f64 = 750.;            // väggens nederkant
pub const VTOPP: f64 = -330.;          // väggens överkant (syns först när kameran glider upp till arket)
pub const PLATTA: f64 = 0.75;          // älgens skala i världen
const FART: f64 = 400.;                // px/s, ett steg är 160 px
const STEG: f64 = 160.;
const LAGG: f64 = 4.3;                 // s in i rad 40: klippet, hon kliver upp på kudden
/// s in i dagens namnrad: älgen stannar framför namnet. Så kort som går utan att nästa vägg syns vid saken före (provet nasta_vagg_gomd);
/// bygg-rader.mjs (NAMN) har samma tal
const ANK: [f64; 7] = [4.5, 2.7, 3.4, 2.0, 2.2, 2.0, 2.3];
/// dagens (namn, väggfärg, namnrad)
pub const DAGAR: [(&str, &str, &str); 7] = [("Måndag", "#F2B53A", "03"), ("Tisdag", "#F07A5F", "08"), ("Onsdag", "#5DB85C", "13"), ("Torsdag", "#2A8C7A", "22"), ("Fredag", "#3F6EA6", "27"), ("Lördag", "#8A6BBE", "32"), ("Söndag", "#D9534A", "39")];

// ---- världen ----
/// en gång: från t0 till t1, från x0 till x1 (fard med 0,5 s mjuk start och stopp)
#[derive(Clone, Copy, Debug)]
pub struct Ben { pub t0: f64, pub t1: f64, pub x0: f64, pub x1: f64 }
pub struct Varld { pub vagg: [f64; 7], pub ben: Vec<Ben>,
    /// ryggsäcken på golvet · klädhängarens första knopp · tisdagens, torsdagens och fredagens plats · sandlådans mitt · badkarets mitt · kudden
    pub sack: f64, pub krok: f64, pub mala: f64, pub pall: f64, pub filt: f64, pub sand: f64, pub bad: f64, pub kudde: f64 }
pub static V: LazyLock<Varld> = LazyLock::new(|| {
    let mut ben = vec![]; let mut vagg = [0.; 7]; let mut x = 760.;
    ben.push(Ben { t0: T("01") + 0.1, t1: T("01") + 3.0, x0: -320., x1: x });
    let mut ga = |x: &mut f64, t0: f64, t1: f64, fart: f64| { let x1 = *x + fart * (t1 - t0 - 0.5); ben.push(Ben { t0, t1, x0: *x, x1 }); *x = x1; };
    // till dagens vägg: namnet står i väggens vänstra del och älgen stannar 860 px in
    let mut till = |x: &mut f64, i: usize, t0: f64, fart: f64| { ga(x, t0, T(DAGAR[i].2) + ANK[i], fart); vagg[i] = *x - 860.; };
    till(&mut x, 0, T("02s") + 0.1, FART);
    let mut ga2 = vec![];   // gångerna inne i dagen läggs till efteråt (ga är lånad av till)
    let mut inne = |x: &mut f64, t0: f64, t1: f64, dx: f64| { ga2.push(Ben { t0, t1, x0: *x, x1: *x + dx }); *x += dx; };
    inne(&mut x, T("04") + 0.2, T("04") + 1.6, 330.); let sack = x;
    let (a, b) = (T("04") + 3.9, T("06") + 1.5); inne(&mut x, a, b, 330. * (b - a - 0.5)); let krok = x;
    till(&mut x, 1, T("07") + 0.3, FART);
    inne(&mut x, T("09") + 0.3, T("09") + 2.5, 840.); let mala = x;
    till(&mut x, 2, T("12") + 2.2, FART);
    inne(&mut x, T("14") + 0.4, T("14") + 3.2, 920.); let sand = x + 1040.;
    x = sand + 1040.;                                   // klipp i rad 20: älgen står på andra sidan lådan
    till(&mut x, 3, T("21") + 0.2, FART);
    inne(&mut x, T("23") + 0.3, T("23") + 2.5, 740.); let pall = x;
    till(&mut x, 4, T("26") + 0.2, FART);
    inne(&mut x, T("28") + 0.3, T("28") + 2.5, 740.); let filt = x;
    till(&mut x, 5, T("31") + 1.9, FART);
    inne(&mut x, T("33") + 0.3, T("33") + 2.3, 670.); let bad = x + 640.;
    x = bad + 640.;
    till(&mut x, 6, T("38") + 0.2, 350.);
    inne(&mut x, T("40") + 0.3, T("40") + LAGG - 0.1, 1370.); let kudde = x;
    ben.extend(ga2); ben.sort_by(|a, b| a.t0.total_cmp(&b.t0));
    Varld { vagg, ben, sack, krok, mala, pall, filt, sand, bad, kudde }
});

// ---- riggens ruta och världen ----
/// världens punkt i älgens ruta (före figurens lutning)
fn rig([wx, wy]: [f64; 2], x: f64, y: f64, speg: bool) -> [f64; 2] { let s = if speg { -1. } else { 1. }; [512. + s * (wx - x) / PLATTA, ella::FOTTER + (wy - y) / PLATTA] }
pub fn plats(x: f64, y: f64, speg: bool) -> String { format!("translate({x:.2} {y:.2}) scale({} 1) translate({} {}) scale({PLATTA})", if speg { -1 } else { 1 }, -512. * PLATTA, -ella::FOTTER * PLATTA) }

// sakernas platser i älgens ruta när hon står vid dem (speglad)
pub const SACK_GOLV: [f64; 3] = [118., 683., 0.];        // ryggsäckens handtag när den står på golvet, lite bakom älgen
pub const KNOPP: [f64; 2] = [300., 575.];                // knoppen, världens px från älgen (x) och i höjd (y)
/// Den rullade pannkakan, tagen i änden närmast älgen (Sanna 2026-12-28: "polish arm holding pannkaka"). Riggens egen (Sak::Pannkaka) når saken
/// genom att flytta hela armen, så att den lossnar från axeln. Här sitter armen fast och bara vrids (ARM), och pannkakan räcker själv till munnen.
pub static RULLE: ella::SakTal = ella::SakTal { fil: "pannkaka-rullad.png", w: 708., h: 246., grepp: (130., 140.), grepp_fram: (130., 140.), fot: (130., 140.), skala: 0.3,
    kant: 34., mun: Some((640., 120.)), bett: &[[740., 110., 150.], [590., 120., 165.], [300., 120., 460.]], mun_steg: (0., 0.), hand_over: true };
/// En ställning för hand 0 med armen fast i axeln: [armens vinkel, axeln in, axelns höjd, sakens vinkel, kroppens lutning]
type Arm = [f64; 5];
const VILA: Arm = [8., 0., 560., 180., 0.];
const GREPP: Arm = [50., 0., 560., 180., -5.];           // klöven vid tallriken
const HALL: Arm = [225., 28., 585., 352., 0.];           // pannkakan framför magen
const MUN: Arm = [202., 28., 560., 340., 0.];            // änden i munnen
const RATTEN: Arm = [62., 0., 560., 180., -5.];          // klöven på radions ratt
fn mixarm(a: Arm, b: Arm, k: f64) -> Arm { std::array::from_fn(|i| mix(a[i], b[i], k)) }
/// klövens plats i älgens ruta
fn klov([v, dx, y, _, luta]: Arm) -> [f64; 2] {
    let vrid = |[x, y]: [f64; 2], g: f64| { let (s, c) = g.to_radians().sin_cos(); [c * x - s * y, s * x + c * y] };
    let h = vrid([-61., 46.], v); let p = vrid([257. + dx + h[0] - 512., y + h[1] - ella::FOTTER], luta); [512. + p[0], ella::FOTTER + p[1]]
}
/// lägger armen i ställningen. Riggens egna förskjutningar (GOM, UT i ella.rs) räknas bort, så att axeln stannar där den är
fn arm_i((f, p): &mut Fp, a: Arm) {
    let fram = if a[0] > 72. { 1. } else { 0. };         // framför kroppen när den vrids in över den
    let (gom, ut) = ((1. - fram) * mjuk((a[0] - 26.) / 12.) * mjuk((80. - a[0]) / 12.), (1. - fram) * mjuk((a[0] - 68.) / 22.));
    p.rack = [0.; 2]; p.sak_mun = 0.; p.sak_grepp = 0.; p.sak_lager = 2.; p.sak_v = a[3] - a[4];
    let b = &mut p.bas; b.armar[0] = a[0] - f.armar[0]; b.fram[0] = fram; b.hand = 0.; b.hall = [1., 0.]; b.luta = a[4];
    b.klapp = a[1] - 110. * gom + 36. * ut + 0.01; b.arm_y = a[2] - 560. - 20. * fram + 20. * ut;
}
/// pannkakan på tallriken: precis där klöven tar den
pub static PANNKAKA: LazyLock<[f64; 3]> = LazyLock::new(|| { let [x, y] = klov(GREPP); [x, y, 180.] });
/// radions vänstra (röda) ratt, från älgen i världen
pub static RATT: LazyLock<[f64; 2]> = LazyLock::new(|| { let [x, y] = klov(RATTEN); [(512. - x) * PLATTA, MARK + (y - ella::FOTTER) * PLATTA] });
pub const HJARTA: [f64; 2] = [360., 470.];               // hjärtats mitt, från älgen
/// Färgburkens botten, från älgen: på golvet under papperet, inom räckhåll (Sanna 2026-12-26: "put the brush in the bucket")
pub const BURK: [f64; 2] = [330., 884.];
pub const BURK_H: f64 = 104.;                            // mynningens mitt över bottnen
/// Penseln står i burken: spetsen nere i färgen (46 px under mynningens mitt), skaftet lutar 24° mot älgen. I älgens ruta (speglad).
pub const PENSEL_BURK: [f64; 3] = [512. - (BURK[0] + 10.) / PLATTA, ella::FOTTER + (BURK[1] - BURK_H + 46. - MARK) / PLATTA, -246.];
const PENSEL_GREPP: [f64; 2] = [PENSEL_BURK[0] + 71., PENSEL_BURK[1] - 196.];   // där handen tar i skaftet
pub const LADX: f64 = -10.;
/// Sandlådan ligger på golvet (Sanna 2026-12-26: "place sandbox better on floor, now it looks up on wall"): bilden är tecknad snett uppifrån och
/// låg förut med hela sanden över golvets kant mot väggen. Nu är den hoptryckt på höjden (LADHOJD, bildens höjd i världen per bildpunkt; bredden
/// är 1640/1858) med sandens bakre kant vid golvets kant, och de som gräver står i samma djup som golvet utanför. LADTOPP = bildens överkant
pub const SANDY: f64 = 885.; pub const LADTOPP: f64 = 692.; pub const LADHOJD: f64 = 0.5;
pub const TS: f64 = 0.74; pub const KANT: f64 = MARK - (660. - 240.) * TS;   // badkaret: skalan och kantens höjd
const IKAR: f64 = MARK - 62.;                            // älgens klövar i karet

// ---- tisdagens hjärta ----
fn hjartat(u: f64) -> [f64; 2] { let k = 5.4; [k * 16. * u.sin().powi(3), -k * (13. * u.cos() - 5. * (2. * u).cos() - 2. * (3. * u).cos() - (4. * u).cos()) - 8.] }
/// en halva: 0 → 1 från skåran uppe till spetsen nere, sida −1 vänster, 1 höger
fn halva(sida: f64, k: f64) -> [f64; 2] { hjartat(sida * PI * k) }
/// fyllningen: penseln fram och tillbaka nedåt, inne i hjärtat
static FYLL: LazyLock<Vec<[f64; 2]>> = LazyLock::new(|| {
    let kont: Vec<[f64; 2]> = (0..=200).map(|i| hjartat(PI * i as f64 / 200.)).collect();
    let bredd = |y: f64| kont.iter().filter(|p| (p[1] - y).abs() < 4.).map(|p| p[0]).fold(0f64, f64::max);
    (0..=9).map(|i| { let y = -62. + 15.2 * i as f64; [(if i % 2 == 0 { -1. } else { 1. }) * (bredd(y) - 16.).max(2.), y] }).collect()
});
/// punkten så långt k (0–1) längs en bruten linje, och punkterna fram till den
fn langs(p: &[[f64; 2]], k: f64) -> ([f64; 2], Vec<[f64; 2]>) {
    let n = (p.len() - 1) as f64 * k; let i = (n.floor() as usize).min(p.len() - 2);
    let q = mix2(p[i], p[i + 1], mjuk(n - i as f64)); let mut v = p[..=i].to_vec(); v.push(q); (q, v)
}
/// drag: [vänster halva, höger halva, fyllningen] 0–1, i filmens sekund t
pub fn drag(t: f64) -> [f64; 3] { let (a, b) = (T("09"), T("10")); [e(t, a + 5.0, a + 6.5), e(t, a + 6.9, a + 8.4), kl(0., 1., (t - b - 0.5) / (T("11") + 2.9 - b - 0.5))] }
/// det målade: konturens halvor och fyllningen som punkter kring hjärtats mitt
pub fn malat(t: f64) -> [Vec<[f64; 2]>; 3] {
    let [a, b, c] = drag(t);
    let h = |s: f64, k: f64| if k <= 0. { vec![] } else { (0..=40).map(|i| halva(s, k * i as f64 / 40.)).collect() };
    [h(-1., a), h(1., b), if c <= 0. { vec![] } else { langs(&FYLL, c).1 }]
}
/// penselspetsen kring hjärtats mitt: strecken och glidningarna mellan dem
fn spets(t: f64) -> [f64; 2] {
    let ([a, b, c], r9) = (drag(t), T("09"));
    if c > 0. { return langs(&FYLL, c).0; }
    if t < r9 + 6.5 { return halva(-1., a); }
    if t < r9 + 6.9 { return mix2(halva(-1., 1.), halva(1., 0.), e(t, r9 + 6.5, r9 + 6.9)); }
    if t < r9 + 8.4 { return halva(1., b); }
    mix2(halva(1., 1.), FYLL[0], e(t, r9 + 8.4, r9 + 9.0))
}

// ---- älgen ----
#[derive(Clone)]
pub struct Lage { pub x: f64, pub y: f64, pub speg: bool, pub fp: Fp, pub sak: Sak,
    /// steg: antal hela steg hittills i gången (ljudet) · klipp: allt under den här höjden (världens y) göms (badkaret)
    pub steg: Option<f64>, pub klipp: Option<f64>,
    /// handen framför filten eller badkarets kant · filten 0–1 (upp till hakan) · skum på hornet · färgprick på mulen
    pub fram: bool, pub filt: Option<f64>, pub skum: f64, pub prick: bool }
fn lag(x: f64, fp: Fp) -> Lage { Lage { x, y: MARK, speg: true, fp, sak: Sak::Ingen, steg: None, klipp: None, fram: false, filt: None, skum: 0., prick: false } }
/// star åt världens håll: rikt och blick åt höger är plus
fn st(u: &str, po: &str, r: f64, titt: [f64; 2]) -> Fp { star(u, po, -r, Some([-titt[0], titt[1]])) }
fn lugn(t: f64) -> Fp { glad(t) }
/// en gång, speglad. styrka 1; sakta = lite tröttare ansikte
fn gar(b: &Ben, t: f64) -> Lage {
    let (x, n, _, fp) = gang(t - b.t0, -b.x0, -b.x1, b.t1 - b.t0, 0.5, 0.5, STEG, 1.);
    Lage { steg: Some(n), ..lag(-x, fp) }
}
/// plocka med en annan plats för saken (sak_fri är sakens fot)
fn plocka_sak(tl: f64, hand: [f64; 2], fri: [f64; 3], sak_v: f64) -> Fp { let (f, mut p) = plocka(tl, hand); p.sak_fri = fri; p.sak_v = sak_v; (f, p) }
/// händerna mot två punkter i världen (utan sak), med styrkan k: [handen till höger i bild, handen till vänster]
fn hander(l: &mut Lage, mal: [[f64; 2]; 2], k: [f64; 2]) {
    let i = if l.speg { [0, 1] } else { [1, 0] };
    for j in 0..2 { l.fp.1.mal[i[j]] = rig(mal[j], l.x, l.y, l.speg); l.fp.1.rack[i[j]] = k[j]; }
}
/// i badkaret i två små skutt: upp på kanten, stannar där, ner i vattnet. u 0 = på golvet, 1 = i karet; sida −1 från vänster, 1 till höger
/// (upp ur karet är samma väg baklänges). Ger platsen och hur mycket hon är i luften (0–1)
const SKUTT: [f64; 2] = [0.42, 0.6];   // på kanten mellan de här
fn kliv(u: f64, sida: f64, vatten: f64) -> ([f64; 2], f64) {
    let (b, kant) = (V.bad, KANT - 8.);
    if u < SKUTT[0] { let q = u / SKUTT[0]; return ([b + sida * mix(640., 290., q.powf(1.6)), mix(MARK, kant, q) - 600. * q * (1. - q)], (PI * q).sin()); }
    let q = kl(0., 1., (u - SKUTT[1]) / (1. - SKUTT[1]));
    ([b + sida * mix(290., 0., q), mix(kant, vatten, q * q) - 130. * q * (1. - q)], (PI * q).sin() * 0.7)
}
/// klivet som pose: hukar före, på kanten och när hon landar; armarna ut från sidorna. s från början, d = hela klivet, ut = baklänges
fn kliver(s: f64, d: f64, ut: bool, vatten: f64, p: &mut Pose) -> [f64; 2] {
    let u = kl(0., 1., s / d); let (xy, luft) = kliv(if ut { 1. - u } else { u }, if ut { 1. } else { -1. }, vatten);
    let [a, b] = if ut { [1. - SKUTT[1], 1. - SKUTT[0]] } else { SKUTT };
    let huk = stund(s, -0.35, 0.08, 0.2) + 0.8 * stund(s, a * d - 0.03, b * d + 0.05, 0.13) + 0.9 * stund(s, d - 0.04, d + 0.36, 0.17);
    let r = &mut p.bas;
    r.strack += 0.03 * luft - 0.085 * huk; r.bred += 0.05 * huk; r.boj += 4. * luft * -1.; r.ben_y = r.ben_y.map(|v| v - 22. * luft); r.oron = r.oron.map(|o| o + 6. * luft);
    r.armar = r.armar.map(|v| v - 6. * luft);   // under 26 grader: längre ut göms armen bakom kroppen (GOM)
    xy
}
pub const PLASK: [(&str, f64, usize); 7] = [("33", 4.7, 0), ("33", 5.3, 1), ("33", 7.4, 0), ("33", 8.0, 1), ("36", 0.5, 0), ("36", 1.0, 1), ("36", 1.5, 2)];   // slagen i vattnet: (rad, s, hand; 2 = båda)
pub const HOPPIN: [f64; 2] = [2.65, 1.5]; pub const HOPPUR: [f64; 2] = [0.5, 1.5];
/// älgen i badet: händerna på kanten, plaskandet, ankan
fn badar(t: f64) -> Lage {
    let (b, s33) = (V.bad, t - T("33"));
    let mut fp = blinka_fp(st("glad", "neutral", 0., [0., 0.]), t);
    let slag: f64 = PLASK.iter().map(|(r, a, _)| { let s = t - T(r); stund(s, a - 0.08, a + 0.24, 0.14) }).sum();
    fp.0 = byt(fp.0, "jatteglad", kl(0., 1., PLASK.iter().map(|(r, a, _)| stund(t - T(r), a - 0.4, a + 0.9, 0.2)).fold(0., f64::max)));
    fp.1.bas.strack -= 0.02 * slag; fp.1.bas.bred += 0.014 * slag;
    let r = rad_vid(t); let s = t - r.t;
    match r.id.as_str() {
        "34" => { fp = bl(fp, blinka_fp(st("nyfiken", "neutral", 0., [0., -2.]), t), e(s, 0., 0.3)); fp.1.bas.boj += 3. * e(s, 0.2, 0.7); }
        "35" => { let mut n = st("fnissig", "neutral", 0., [0., 0.]); n = bas(n, |f, p| R.skaka_huvud(f, p, s - 0.1, 1.3, 2.)); fniss(&mut n.1, s, stund(s, 1.2, 2.6, 0.2)); fp = bl(fp, n, e(s, 0., 0.25)); fp.1.bas.boj += 3. * (1. - e(s, 0., 0.3)); }
        "37" => { let k = stund(s, 0.2, 4.2, 0.4); let x = st("jatteglad", "neutral", -0.45, [-12., 7.]); fp = bl(fp, (blinka(x.0, t), x.1), k); }
        _ => {}
    }
    let vatten = IKAR + 4. * (2. * PI * 0.4 * t).sin(); let mut p = [b, vatten];
    let land = HOPPIN[0] + HOPPIN[1];
    if s33 < land + 0.4 { p = kliver(s33 - HOPPIN[0], HOPPIN[1], false, vatten, &mut fp.1); }
    let ur = t - T("37s");
    if ur > 0. { fp.0 = byt(fp.0, "glad", e(ur, 0., 0.3)); p = kliver(ur - HOPPUR[0], HOPPUR[1], true, vatten, &mut fp.1);
        let k = stund(ur, 2.2, 3.4, 0.22);   // ruskar av sig vattnet: kroppen vickar från klövarna, öronen släpar efter
        let sv = |s: f64| (2. * PI * 3.2 * s).sin();
        let q = &mut fp.1.bas;
        q.boj += 4.5 * k * sv(ur); q.skak = [0.5 * k * sv(ur - 0.03), 0.6 * k * sv(ur - 0.07)]; let v = 13. * k * sv(ur - 0.07); q.oron = [q.oron[0] + v, q.oron[1] - v]; }
    // på väg i och ur ligger skuggan kvar på golvet; i vattnet klipps allt under kanten bort
    let blot = s33 >= land && ur < HOPPUR[0];
    if !blot { fp.1.bas.lyft += (p[1] - MARK) / PLATTA; }
    let mut l = Lage { y: if blot { p[1] } else { MARK }, ..lag(p[0], fp) };
    if blot { l.klipp = Some(KANT + 26.); }
    // händerna: lyfts bakom kanten, byter lager där uppe, och läggs på den; samma väg tillbaka
    let i_karet = e(s33, land - 0.1, land + 0.15) * (1. - e(ur, 0.25, 0.5)); let over = (1. - e(s33, land + 0.25, land + 0.45)).max(e(ur, 0., 0.2));
    let framme = s33 > land + 0.2 && ur < 0.22;
    if i_karet > 0. {
        let hand = |j: usize| { let sg = if j == 0 { 1. } else { -1. };   // 0 = höger i bild
            let (mut h, mut n) = (0., 0.);
            for (r, a, i) in PLASK { if i == j || i == 2 { let s = t - T(r); h += e(s, a - 0.36, a - 0.14) * (1. - e(s, a - 0.13, a)); n += stund(s, a - 0.05, a + 0.3, 0.12); } }
            let mut m = [b + sg * 196., KANT - 6. - 66. * (h + over).min(1.) + 10. * n];
            if j == 1 && r.id == "37" { let k = stund(s, 0.5, 2.3, 0.35); m = mix2(m, [ankan(t)[0] + 66., KANT - 40.], k); }   // petar på ankan
            m };
        hander(&mut l, [hand(0), hand(1)], [i_karet; 2]); if framme { l.fram = true; l.fp.1.bas.fram = [1.; 2]; } }
    l.skum = e(t, T("33") + 8.05, T("33") + 8.3) * (1. - e(ur, 2.3, 2.9));
    l
}
/// ankans plats i karet: guppar, skjuts i väg av klöven i rad 37 och guppar tillbaka
pub fn ankan(t: f64) -> [f64; 3] {
    let vag: f64 = PLASK.iter().map(|(r, a, _)| stund(t - T(r), *a, a + 0.5, 0.2)).sum();
    let (s, inne) = (t - T("37"), e(t, T("33") + 3.9, T("33") + 4.5));
    let knuff = e(s, 1.0, 1.5) * (1. - e(s, 2.2, 3.4));
    [V.bad - 292. - 22. * knuff, KANT + 10. - 10. * vag + 5. * (2. * PI * 0.5 * t).sin() + 90. * (1. - inne), 5. * (2. * PI * 0.5 * t + 1.).sin() + 9. * (stund(s, 1.0, 3.0, 0.4) * (2. * PI * 1.1 * s).sin())]
}
fn blinka_fp((f, p): Fp, t: f64) -> Fp { (blinka(f, t), p) }

/// älgen i filmens sekund t (None = i titeln, innan hon går in). Står hon still när en ny rad börjar utan klipp glider hon in i den nya posen
pub fn algen(t: f64) -> Option<Lage> {
    let (mut l, r) = (algen_rad(t)?, rad_vid(t)); let s = t - r.t;
    if s < 0.35 && r.t > 0. && !KAMERA.iter().any(|k| k.d == 0. && (k.t - r.t).abs() < 0.02) {
        if let Some(f) = algen_rad(r.t - 0.001).filter(|f| f.steg.is_none() && f.sak == l.sak && f.speg == l.speg && f.filt == l.filt) { let kast = l.fp.1.kast; l.fp = bl(f.fp, l.fp, e(s, 0., 0.35)); l.fp.1.kast = kast; } }
    l.prick = (T("11") + 3.5..T("11s") + TORKA + 0.95).contains(&t);   // hon fick färg på mulen utanför bild, och torkar bort den i närbilden
    Some(l)
}
fn algen_rad(t: f64) -> Option<Lage> {
    let v = &*V; let r = rad_vid(t); let (id, s) = (r.id.as_str(), t - r.t);
    if t < v.ben[0].t0 { return None; }
    if t >= T("56s") { return remsan(t); }
    let n = RADER.iter().position(|q| q.id == r.id).unwrap(); let fore = |a: &str| n < RADER.iter().position(|q| q.id == a).unwrap();
    // går hon?
    if let Some(b) = v.ben.iter().find(|b| t >= b.t0 && t < b.t1) {
        let mut l = gar(b, t);
        if (T("04") + 1.6..T("06") + 1.5).contains(&t) { bar(&mut l, t); }
        if id == "40" { l.fp.0 = byt(l.fp.0, "somnig", 0.8); }
        return Some(l);
    }
    let x = v.ben.iter().rev().find(|b| t >= b.t1).map_or(v.ben[0].x0, |b| b.x1);
    let dag_nr = DAGAR.iter().position(|d| d.2 == id);
    Some(match id {
        "01" => { let k = in_ut(s - 3.1, 2.4, 0.4); let fp = lugn(t); lag(x, if k > 0. { vinka(fp, s - 3.1, k) } else { fp }) }
        "02" => lag(x, { let (f, p) = klurig(kl(0., 3.4, s * 1.1 + 0.25)); (f, p) }),
        // namnraderna: hon har stannat, ser sig om mot namnet och sedan framåt
        _ if dag_nr.is_some() => { let i = dag_nr.unwrap(); let a = s - ANK[i];
            let mut fp = bl(lugn(t), blinka_fp(st(if i == 1 { "overraskad" } else { "glad" }, "neutral", -0.4, [-11., -7.]), t), e(a, 0., 0.2));
            if i == 3 { fp.0.titt[1] -= 3. * (2. * PI * 1.6 * a).sin().abs(); fp.1.bas.upp += 0.35 * e(a, 0.1, 0.4); }   // nosar i luften
            if i == 6 { fp = gasp_fp((blinka(somn(0.8 * e(a, 0., 0.4)), t), p0()), gasp(a, 0.15, 1.75)); }
            lag(x, fp) }
        // måndag: ryggsäcken, kroken
        "04" if s < 3.9 => { let mut l = lag(x, lugn(t)); if s > 1.6 { bar(&mut l, t); } l }
        "06" | "06s" | "06k" | "06h" => krok(x, t),
        "07" => lag(x, mallig_ut(t)),
        // tisdag: penseln
        "09" | "10" | "11" | "11s" | "12" => malar(x, t),
        // onsdag
        "14" => { let k = in_ut(s - 4.2, 2.2, 0.4); let fp = blinka_fp(bl(lugn(t), st("glad", "neutral", 0.3, [10., 0.]), e(s, 3.0, 3.3)), t); lag(x, if k > 0. { vinka(fp, s - 4.2, k) } else { fp }) }
        "15" | "16" | "17" | "18" | "19" | "19s" => graver(id, s, t),
        "20" => { let k = in_ut(s - 0.5, 2.2, 0.4); let fp = blinka_fp(st("glad", "neutral", -0.3, [-10., 0.]), t); lag(v.sand + 1040., if k > 0. { vinka(fp, s - 0.5, k) } else { fp }) }
        "21" => lag(v.sand + 1040., lugn(t)),
        // torsdag: pannkakan, tre tuggor och magen
        "23" | "24" | "25" | "25s" | "26" if t >= v.ben.iter().find(|b| b.t0 > T("23") && b.t0 < T("24")).unwrap().t1 || !fore("24") => ater(x, t),
        // fredag
        "28" | "29" | "30" | "30m" | "30s" | "31" => fredag(x, t),
        // lördag
        "33" | "34" | "35" | "36" | "37" | "37s" | "38" => { if s < HOPPIN[0] - 0.35 && id == "33" { lag(x, lugn(t)) } else if id == "38" { lag(v.bad + 640., lugn(t)) } else { badar(t) } }
        _ if !fore("40") => sondag(x, t),
        _ => lag(x, lugn(t)),
    })
}
/// ryggsäcken: plockar upp den från golvet och bär den bredvid sig, lite gung i stegen
fn bar(l: &mut Lage, t: f64) {
    let tl = t - T("04") - 1.5; l.sak = Sak::Ryggsack;
    if tl < 2.4 { l.fp = plocka_sak(tl, [150., 760.], SACK_GOLV, 0.); return; }
    let gung = l.steg.map_or(0., |n| 5. * (PI * n).sin());
    let b = &mut l.fp.1; b.bas.hall = [1., 0.]; b.bas.armar[0] = 14.; b.sak_v = gung;
}
/// hänger upp ryggsäcken på knoppen, släpper, är nöjd
fn krok(x: f64, t: f64) -> Lage {
    let s = t - T("06") - 1.5; let mut l = lag(x, blinka_fp(bl(lugn(t), st("glad", "neutral", 0.35, [11., -5.]), stund(s, 0., 2.6, 0.3)), t));
    let k = rig([x + KNOPP[0], KNOPP[1]], x, MARK, true); let p = &mut l.fp.1;
    p.bas.armar[0] = mix(14., 40., e(s, 0.2, 0.9)) * (1. - e(s, 1.4, 1.9)); p.sak_fri = [k[0], k[1], 0.]; p.sak_lager = 0.;
    let upp = e(s, 0.2, 1.0) * (1. - e(s, 1.35, 1.8)); p.rack[0] = upp;
    if s < 1.2 { p.bas.hall = [1., 0.]; l.sak = Sak::Ryggsack; } else { p.mal[0] = k; }
    let a = t - T("06s"); if a > 0. { l.fp = halsar(bl(l.fp, mallig(0.3 + a), e(a, 0., 0.2)), t); }
    l
}
fn mallig_ut(t: f64) -> Fp { bl(halsar(mallig(0.3 + t - T("06s")), t), lugn(t), e(t - T("07"), 0., 0.3)) }
/// måndagen efter kroken: älgen ser kompisarna (rad 06k) och vinkar till dem (06h)
fn halsar(fp: Fp, t: f64) -> Fp {
    let (a, h) = (t - T("06k") + 0.45, t - T("06h") - 0.5);   // hon hör dem och ser åt höger redan i närbilden
     if a <= 0. { return fp; }
    let ser = blinka_fp(st(if t > T("06k") + KOMPIS_IN[0][1] { "jatteglad" } else { "glad" }, "neutral", 0.35, [12., -2.]), t);
    let fp = bl(fp, ser, e(a, 0., 0.25)); let k = in_ut(h, 2.3, 0.4);
    if k > 0. { vinka(fp, h, k) } else { fp }
}

// ---- måndagens kompisar ----
/// Kaninen och lammet på måndagen (Sanna 2026-12-26: "add the rabbit on monday", "and add lamm", sedan "have friends run in and jump after
/// hanging bag playful"): när ryggsäcken hänger på kroken springer de in från höger, bromsar och tar två lugna glädjehopp var.
/// Platserna från älgen vid kroken (x) och på golvet (y): strax bakom älgens väg, så att hon går framför dem men står på samma golvlinje.
pub const KOMPIS: [[f64; 2]; 2] = [[720., 882.], [1330., 884.]];
/// Skalan [kaninen, lammet]: samma kroppshöjd som älgen, 521 px från klövarna till hjässan utan öron och horn (Sanna 2026-12-26: "animals same
/// size"). I riggens ruta är älgen 695, kaninen 751 och lammet 746 hög. (Kaninen i sandlådan har 0.7 och mäter lika mycket som älgen där.)
pub const KOMPIS_S: [f64; 2] = [0.694, 0.698];
static LAMM: LazyLock<Rigg> = LazyLock::new(Rigg::ludde);
pub struct Kompis { pub x: f64, pub f: rigg::Ansikte, pub p: rigg::Pose }
/// insprånget: [börjar, framme] s in i 06k, från INFRAN px till höger om platsen, ett steg är SPRANG px
const KOMPIS_IN: [[f64; 2]; 2] = [[0., 2.1], [0.15, 2.3]];
const INFRAN: f64 = 1220.; const SPRANG: f64 = 190.;
/// glädjehoppen: [lyfter s efter framme, s i luften, höjd i världens px]; samma tyngdkraft i båda. Hukar före och tar emot efter
const KHOPP: [[f64; 3]; 2] = [[0.3, 0.8, 98.], [1.4, 0.62, 59.]];
/// kompis i (0 kaninen, 1 lammet) i filmens sekund t: springer in (06k), hoppar, ser på älgen, vinkar när Malin hälsar (06h: kaninen först)
/// och vinkar hej då när älgen går förbi (07)
pub fn kompis(i: usize, t: f64) -> Option<Kompis> {
    let s = t - T("06k") - KOMPIS_IN[i][0]; if s < 0. || t >= T("09") { return None; }
    let r: &Rigg = if i == 0 { &K } else { &LAMM };
    let d = KOMPIS_IN[i][1] - KOMPIS_IN[i][0]; let x = V.krok + KOMPIS[i][0] + INFRAN - fard(s, 0., INFRAN, d, 0., 0.5);
    let dx = algen(t).map_or(V.krok, |l| l.x) - x;   // älgen till vänster: minus
    let h = s - d;                                   // s efter att den är framme
    // språnget: båda fötterna i golvet på varje helt steg, däremellan i luften (så att de inte glider), kroppen lutar dit den springer
    let amp = 1. - e(h, -0.35, 0.); let n = (V.krok + KOMPIS[i][0] + INFRAN - x) / SPRANG;
    let (_, mut p) = r.steg(n * 0.4167, amp, -amp, 0., &StegTal { luta: 4., boj: false });
    p.gang = 0.; p.lyft *= 3.2; p.boj = -5. * amp + 3. * puls(h, -0.3, 0.2); p.rikt = mix(0.32 * kl(-1., 1., dx / 350.), -0.8, amp);
    p.armar = [16. * amp + 14. * p.sving, 16. * amp - 14. * p.sving]; p.svans += 8. * p.sving;
    let mut huk = 0f64;   // det största av landningen och nästa ansats, inte summan
    for [a, l, hojd] in KHOPP { let q = kl(0., 1., (h - a) / l); let luft = 4. * q * (1. - q); let i_luften = mjuk(q / 0.15) * mjuk((1. - q) / 0.15);
        huk = huk.max(puls(h, a - 0.3, a + 0.04)).max(0.9 * puls(h, a + l - 0.03, a + l + 0.27));
        let fart = (1. - 2. * q) * i_luften;           // 1 på väg upp, −1 på väg ner
        p.lyft -= hojd / KOMPIS_S[i] * luft; p.strack += 0.05 * fart.abs(); p.bred -= 0.03 * fart.abs();
        p.ben_y = p.ben_y.map(|v| v - 22. * i_luften); p.oron = p.oron.map(|o| o - 14. * fart); p.armar = p.armar.map(|v| v + 32. * i_luften); }
    p.strack -= 0.075 * huk; p.bred += 0.055 * huk; p.armar = p.armar.map(|v| v - 8. * huk);
    let glad = if h > 0. && t < T("08") { 1. } else { 0. };   // ögonen byter direkt, aldrig halvt om halvt
    let f = rigg::Ansikte { titt: [kl(-9., 9., dx / 45.), 0.], ..r.blanda(&r.uttryck("glad"), &r.uttryck("jatteglad"), glad) };
    let mut f = r.blinka(&f, t + 1.3 * i as f64);
    let hej = [[t - T("06h") - 0.4, 2.2], [t - T("07") - 1.0, 2.4]]; let hej = if i == 0 { hej } else { [[t - T("06h") - 1.3, 2.0], [t - T("07") - 1.5, 2.4]] };
    // kaninens vinkning som i 112: riggens (armen 100° ± 14°) men lägre, så att axeln inte glider ut från kroppen
    for [tl, d] in hej { let a0 = p.armar[0]; (f, p) = rigg::vink(&f, &p, tl, d, false); if i == 0 { p.armar[0] = a0 + 0.76 * (p.armar[0] - a0); } }
    Some(Kompis { x, p: liv(&f, &p, t + 1.1 * i as f64), f })
}
/// ryggsäcken hänger på kroken från och med nu
pub fn hanger(t: f64) -> bool { t >= T("06") + 2.7 }

/// penseln lyfts ur burken eller ställs tillbaka: burkens framsida ritas då också över älgen, så att borsten aldrig syns utanpå burken
pub fn burk_over(t: f64) -> bool { let (a, c) = (t - T("09") - 2.4, t - T("12")); (0.0..2.2).contains(&a) || (c > 0. && 2.2 - 1.1 * c >= 0.6) }
/// tisdagen: tar penseln ur färgburken, målar hjärtat, tittar, ställer tillbaka penseln i burken
fn malar(x: f64, t: f64) -> Lage {
    let (a, b, c) = (t - T("09") - 2.4, t - T("11") - 2.9, t - T("12"));
    if a < 0. { return lag(x, lugn(t)); }
    const V0: f64 = -132.;   // penseln i handen: spetsen snett uppåt
    const LYFT: [f64; 2] = [1.45, 2.05];   // penseln vrids först när spetsen är uppe ur burken
    let mut l = lag(x, lugn(t)); l.sak = Sak::Pensel; 
    if a < 2.2 { l.fp = plocka_sak(a, PENSEL_GREPP, PENSEL_BURK, mix(PENSEL_BURK[2], V0, e(a, LYFT[0], LYFT[1]))); return l; }
    if c > 0. { let tl = 2.2 - 1.1 * c; l.fp = plocka_sak(tl, PENSEL_GREPP, PENSEL_BURK, mix(PENSEL_BURK[2], V0, e(tl, LYFT[0], LYFT[1]))); if tl < 0.6 { l.sak = Sak::Ingen; l.fp.1.rack = [0.; 2]; } return l; }
    // målar: spetsen följer strecket, handen håller penseln riktad från en punkt vid axeln, och hon flyttar tyngden med
    let k = e(a, 2.25, 2.6) * (1. - e(b, 0., 0.5)); let q = spets(t);
    l.x += 0.95 * q[0] * k;
    let (tip, ank) = (rig([x + HJARTA[0] + q[0], HJARTA[1] + q[1]], l.x, MARK, true), rig([l.x + 262., 585.], l.x, MARK, true));
    let v = (ank[1] - tip[1]).atan2(ank[0] - tip[0]).to_degrees() - ella::pensel_skaft().1;
    // hon står så att handen alltid är 62 px (riggens) utanför kroppens kant på den höjden: armens fäste syns aldrig
    let (sk, sv) = ella::pensel_skaft(); let g = (v + sv).to_radians(); let hand = [tip[0] + sk * g.cos(), tip[1] + sk * g.sin()];
    let dx = 512. - 268. * (1. - ((hand[1] - 525.) / 300.).powi(2)).max(0.).sqrt() - 62. - hand[0];
    l.x += dx * PLATTA * k; let tip = [tip[0] + dx * k, tip[1]];
    let titt = [kl(-13., 13., (tip[0] - 512.) / 40.), kl(-9., 9., (tip[1] - 430.) / 30.)];
    let (f, p) = &mut l.fp;
    *f = blanda(f, "nyfiken", 0.6 * k); f.titt = mix2(f.titt, titt, k); p.bas.rikt = -0.35 * k;
    p.bas.hall = [if k > 0.99 { 0. } else { 1. }, 0.]; p.rack[0] = k; p.sak_fri = [tip[0], tip[1], v]; p.sak_v = mix(V0, v, k); p.sak_lager = 0.; p.bas.armar[0] = 34. * k;
    if b > 0.4 { let d = t - T("11s"); let nojd = blinka_fp(st("jatteglad", "neutral", 0.3, [11., -3.]), t); l.fp = bl(l.fp.clone(), { let (f, mut q) = nojd; q.bas.hall = [1., 0.]; q.sak_v = V0; (f, q) }, e(b, 0.5, 0.9));
        if d > 0. { let mut g = st("fnissig", "neutral", 0., [0., 0.]); fniss(&mut g.1, d, 1. - e(d, TORKA - 0.3, TORKA)); g.1.bas.hall = [1., 0.]; g.1.sak_v = V0; l.fp = bl(l.fp, g, e(d, 0.2, 0.5));
            // torkar bort färgen med den fria klöven: upp till mulen, två tag över pricken, ner igen. Bara klöven är framför ansiktet (hand 2)
            let (w, a) = (stund(d, TORKA, TORKA + 1.7, 0.4), d - TORKA); if w > 0. {
                let (f, p) = &mut l.fp; let gnid = stund(a, 0.35, 1.3, 0.15) * (2. * PI * 2.1 * (a - 0.35)).sin();
                *f = blinka(rigg::Ansikte { titt: mix2(f.titt, [7., 6.], w), ..byt(f.clone(), "nyfiken", w) }, t);
                p.bas.fram[1] = (4. * w).min(1.); p.bas.hand = 1.; p.bas.armar[1] = mix(p.bas.armar[1], TORK[0], w); p.hand2 = [(TORK[1] + 20. * gnid) * w, (TORK[2] + 7. * gnid) * w]; p.bas.upp -= 0.15 * w; }
            l.fp.0 = byt(l.fp.0.clone(), "jatteglad", e(d, TORKA + 1.5, TORKA + 1.9)); } }
    l
}
/// 11s: så många sekunder in torkar hon mulen · [armens vinkel, klöven in, klöven upp]
const TORKA: f64 = 1.9; const TORK: [f64; 3] = [-146., -48., -120.];
/// onsdagen: spaden i sanden, som i 109
fn graver(id: &str, s: f64, t: f64) -> Lage {
    let g = |t: f64| (ror(grava, t), Sak::Spade);
    let (fp, sak) = match id {
        "16" => { let (a, _) = g(2.72); (bl(a, { let (f, mut p) = ror(grava, 2.72); p.bas.boj -= 2.; (Ansikte2(&f, "nyfiken"), p) }, e(s, 0., 0.3)), Sak::Spade) }
        "17" => { let (f, p) = ror(grava, 2.72); let mut n = bas((Ansikte2(&f, "fnissig"), p), |f, p| R.skaka_huvud(f, p, s - 0.1, 1.3, 2.)); fniss(&mut n.1, s, stund(s, 1.2, 2.6, 0.2)); (n, Sak::Spade) }
        "18" => g(2.72 + s),
        "19" => g(2.72 + rad("18").d + s),
        "19s" => { let (mut a, _) = g(8.79); let k = e(s, 0.15, 0.4); a.0 = blinka(rigg::Ansikte { titt: [9. * e(s, 0., 0.25), 0.], ..byt(a.0, "jatteglad", k) }, t); a.1.bas.boj += 2. * k; (a, Sak::Spade) }
        _ => g(s + 0.05),
    };
    Lage { y: SANDY - 24., speg: false, sak, ..lag(V.sand - 425., fp) }
}
#[allow(non_snake_case)] fn Ansikte2(f: &rigg::Ansikte, u: &str) -> rigg::Ansikte { rigg::Ansikte { titt: [0., 0.], ..byt(f.clone(), u, 1.) } }
/// torsdagen: tar den rullade pannkakan från tallriken, för den till munnen med armen fast i axeln, tre tuggor
pub const TAGEN: f64 = 2.4 + 1.05;   // s in i rad 23: klöven tar pannkakan
fn ater(x: f64, t: f64) -> Lage {
    let (r23, sista) = (T("23") + 2.4, T("25") + 1.3); let a = t - r23;
    let mut l = lag(x, lugn(t)); if a < 0. { return l; }
    if t >= T("23") + TAGEN { l.sak = Sak::Annan(&RULLE); }
    let m = t - T("25s");
    // tuggan i filmens sekund t (ansiktet, kroppen och tuggorna ur riggens slinga, armen ur ställningarna); mellan två tuggor blandas ansiktet på 0,2 s
    let bit = |t: f64| { let a = t - r23;
        let mut fp = if t < sista { let s = if a < 7.8 { a } else { 7.8 + (a - 7.8).min(4.6) }; ror(|u| sak_slinga(u, [PANNKAKA[0], 606.]), s) } else { ror(|u| ata_del(u, 2.), (t - sista).min(4.6)) };
        let upp = if a < 3.2 { 0. } else { fp.1.sak_mun };
        let mun = if fp.1.sak_bett >= 2. { [MUN[0], 64., MUN[2], MUN[3], MUN[4]] } else { MUN };   // sista biten är kort: axeln följer med in
        let arm = if a < TAGEN - 2.4 + 0.2 { mixarm(VILA, GREPP, e(a, 0.4, 1.0)) } else if a < 3.2 { mixarm(GREPP, HALL, e(a, TAGEN - 2.4 + 0.2, 2.85)) } else { mixarm(HALL, mun, upp) };
        arm_i(&mut fp, arm); fp.1.bas.rikt = -0.45 * upp; fp };
    l.fp = bit(t);
    for b in [r23 + 7.8, sista] { if (b..b + 0.2).contains(&t) { l.fp = bl(bit(b - 0.001), l.fp, e(t, b, b + 0.2)); } }
    // klipp: händerna på magen, och ut till sidorna igen innan hon går
    if m >= 0. { let mut mage = st("jatteglad", "magen", 0., [0., 0.]); let q = &mut mage.1.bas; q.klapp += 34. + 16. * (2. * PI * 1.6 * m).sin() * e(m, 0.1, 0.4);
        let ut = e(m, rad("25s").d - 0.5, rad("25s").d - 0.05); q.armar = q.armar.map(|v| v * (1. - ut)); q.klapp = mix(q.klapp, 0.01, ut); q.arm_y -= 20. * ut;
        l.fp = blinka_fp(mage, t); l.fp.0 = byt(l.fp.0, "glad", ut); l.sak = Sak::Ingen; fniss(&mut l.fp.1, m, 0.4 * (1. - ut)); }
    if !matches!(rad_vid(t).id.as_str(), "23" | "24" | "25" | "25s") { l.fp = lugn(t); l.sak = Sak::Ingen; }
    l
}
/// fredagen (Sanna 2026-12-28: "sätta på en radio och dansa", sedan filten): vrider på ratten, dansar till radion; klipp: under filten; klipp: reser sig
pub const RADIO_PA: f64 = 3.75;      // s in i rad 28: klicket (bygg-rader.mjs har samma tal)
pub const FILTX: f64 = -150.;        // hon dansar och myser så här långt till vänster om platsen vid radion
const RSLAG: [f64; 2] = [0.505, 0.5722];   // stada-radion.m4a: första slaget, mellan slagen
/// radions slag nr i filmens sekund t
pub fn radioslag(t: f64) -> f64 { (t - T("28") - RADIO_PA - RSLAG[0]) / RSLAG[1] }
/// hur mycket radion spelar, 0–1
pub fn radion(t: f64) -> f64 { e(t, T("28") + RADIO_PA, T("28") + RADIO_PA + 0.4) * (1. - e(t, T("31") - 0.8, T("31"))) }
fn fredag(x: f64, t: f64) -> Lage {
    let s = t - T("28");
    if t >= T("31") { let (f, p) = satta_sig(&param("glad"), &P0, t - T("31"), 1.6, true); return lag(x, (blinka(f, t), p)); }
    if t >= T("30m") { return myser(x + FILTX, t); }
    let mut l = lag(x, lugn(t));
    // klöven fram till ratten, vrider, tillbaka
    let k = e(s, 2.6, 3.4) * (1. - e(s, RADIO_PA + 0.2, RADIO_PA + 0.8));
    if k > 0. { let vrid = stund(s, RADIO_PA - 0.12, RADIO_PA + 0.2, 0.1); let mut a = mixarm(VILA, RATTEN, k); a[0] += 7. * vrid; arm_i(&mut l.fp, a); l.fp.0 = byt(l.fp.0, "nyfiken", k * (1. - e(s, RADIO_PA, RADIO_PA + 0.2))); l.fp.0.titt = [-11. * k, 3. * k]; }
    if s < RADIO_PA + 0.8 { return l; }
    // dansar: tre steg åt sidan på slagen, sedan på stället; armarna är nere fyra slag och uppe fyra slag
    let b = |d: f64| radioslag(t - d); let n = b(0.);
    let n0 = radioslag(T("28") + RADIO_PA + 0.8).ceil();
    l.x += FILTX / 3. * (0..3).map(|i| e(n, n0 + i as f64 + 0.15, n0 + i as f64 + 0.85)).sum::<f64>();
    let styrka = e(n, n0 - 0.8, n0 + 0.6);
    let uppe = if n < n0 { 0. } else { e((n - n0).rem_euclid(8.), 3.6, 4.4) * (1. - e((n - n0).rem_euclid(8.), 7.6, 8.)) };   // före första slaget är armarna nere
    l.fp.0 = byt(l.fp.0, "jatteglad", e(n, n0 - 0.4, n0)); l.fp.0.titt = [0., 0.];
    gunga(&mut l.fp.1, &b, 1.1 * styrka, 30. * styrka, [uppe * styrka; 2]);
    l.fp.1.bas.rikt += -0.12 * styrka * (PI * b(0.12)).cos();
    l
}
/// Flytande dans i takt ([[flytande-dans-i-takt]]): tyngden åt sidan och ner på slaget, foten som inte bär lyfts, öronen, hornen, armarna och
/// svansen kommer efter. b(d) = slaget för d sekunder sedan · lyft = fotens höjd · uppe = armarna upp 0–1 [höger i bild, vänster]
fn gunga(p: &mut Pose, b: &dyn Fn(f64) -> f64, styrka: f64, lyft: f64, uppe: [f64; 2]) {
    let sida = |d: f64| (PI * b(d)).cos();                   // 1 på jämna slag, −1 på udda
    let ner = |d: f64| (1. + (2. * PI * b(d)).cos()) / 2.;   // 1 på slaget
    let q = &mut p.bas;
    q.boj += 4.5 * styrka * sida(0.); q.luta += 2.2 * styrka * sida(0.02);
    q.strack += styrka * (0.015 - 0.05 * ner(0.)); q.bred += 0.026 * styrka * ner(0.);
    q.oron = [q.oron[0] + styrka * (6. * sida(0.1) + 5. * ner(0.08)), q.oron[1] + styrka * (5. * ner(0.08) - 6. * sida(0.1))];
    q.svans += 9. * styrka * sida(0.14);
    q.ben_y = [q.ben_y[0] - lyft * (PI * b(0.)).sin().max(0.), q.ben_y[1] - lyft * (-(PI * b(0.)).sin()).max(0.)];
    // armarna: nere gungar de lite (under 26 grader, annars göms de bakom kroppen), uppe gungar de åt samma håll
    let g = sida(0.08) * styrka;
    q.armar = [mix(q.armar[0] + 4. * styrka + 6. * g, 98. + 13. * g, uppe[0]), mix(q.armar[1] + 4. * styrka - 6. * g, 98. - 13. * g, uppe[1])];
    p.horn = [2.2 * styrka * sida(0.1); 2];
}
/// under filten: drar upp den till hakan, blundar i närbilden, kryper ihop
fn myser(x: f64, t: f64) -> Lage {
    let s = t - T("30m"); let (mut f, mut p) = satta_sig(&param("glad"), &P0, 9., 1.6, false);
    let k = e(s, 0.15, 1.35);
    if s >= FILT_NARA { f = rigg::Ansikte { glad: [1.; 2], kind: 1., ..param("glad") }; }   // blundar från närbilden
    let mys = (2. * PI * 0.33 * t).sin() * k; p.bas.boj += 1.6 * mys; p.bas.strack += 0.008 * (2. * PI * 0.25 * t).sin();
    let kryp = stund(t, T("30s") + 0.2, T("31") + 9., 0.5); p.bas.strack -= 0.03 * kryp; f = blanda(&f, "jatteglad", 0.7 * kryp);
    let mut l = lag(x, (blinka(f, t), p)); l.filt = Some(k);
    // armarna pekar uppåt bakom filten, bara klövarna syns över kanten
    let q = &mut l.fp.1.bas; q.fram = [1.; 2]; q.armar = [-232.; 2];
    let y = filt_topp(k); hander(&mut l, [[x + 126., y - 12.], [x - 126., y - 12.]], [1.; 2]);
    l
}
const FILT_NARA: f64 = 1.5;       // s in i rad 30m: närbilden
pub fn filt_topp(k: f64) -> f64 { mix(800., 668., k) }

/// söndagen: hon lägger sig åt det håll hon gick (speglad som förut, så att svansen inte byter sida i klippet) och sover där
fn sondag(x: f64, t: f64) -> Lage {
    let a = t - (T("40") + LAGG);
    if a < 0. { return lag(x, (somn(0.8), p0())); }
    let (f, mut p) = bl((blinka(somn(1.), t), p0()), sover_pa_kudde(a), e(a, 0., 0.4));
    let k = mjuk(a - 1.4); if a > 1.4 { p.bas.fram[1] = 1.; p.bas.klapp = p.bas.klapp.max(0.01); p.hand2[1] -= 20. * (1. - k); }   // armen läggs framför kroppen redan vid sidan, inte mitt på magen
    let upp = puls(a, 0.05, 0.85); p.bas.strack -= 0.07 * puls(a, -0.15, 0.3) + 0.05 * puls(a, 0.7, 1.1); p.bas.ben_y = p.bas.ben_y.map(|v| v - 22. * upp);
    let ryck = puls(t - T("43"), 1.6, 2.0);
    p.bas.oron[0] += 26. * ryck; p.bas.oron[1] -= 10. * ryck;
    Lage { y: MARK - upp_pa_kudde(a), ..lag(V.kudde, bl((f, p), blinka_fp(st("glad", "neutral", 0., [0., 0.]), t), 1. - e(a, 0., 0.45))) }
}

// ---- veckoremsan (sången) ----
// Sången spelas på en egen plats på papperet högt över väggarna: sju smala väggar bredvid varandra, måndag till söndag, var och en med sitt
// märke och sitt namn, och älgen hoppar från dag till dag på orden. Efter söndagen går hon ut till höger och kommer in från vänster till
// måndagen: efter söndag kommer måndag. (Sanna 2026-12-25 om den förra bilden, en rad små märken över en tom röd vägg: "boring and not
// very balanced composition".)
/// RZ = sångens zoom · RCY = kamerans höjd · RBREDD = remsans bredd i bild · KOL = en dags bredd i världen · RTOPP, RGOLV = remsans över- och nederkant · RMARK = klövarna
pub const RZ: f64 = 0.6; pub const RCY: f64 = -1500.; pub const RBREDD: f64 = 1800.; pub const KOL: f64 = RBREDD / 7. / RZ;   // 60 px papper på var sida, så att älgen får plats i måndagen och söndagen
pub const RTOPP: f64 = RCY + (46. - 540.) / RZ; pub const RGOLV: f64 = RCY + (880. - 540.) / RZ; const RMARK: f64 = RGOLV + 150.;
/// dagens mitt i världen (0 = måndag)
pub fn kol(i: f64) -> f64 { V.kudde + (i - 3.) * KOL }
/// där älgen står i dagen: i måndagen och söndagen INAT av en dag innanför mitten, annars når armarna utanför bilden när hon pekar och vinkar
const INAT: f64 = 0.22;
fn star_i(c: f64) -> f64 { kol(c + INAT * (kl(0., 1., 1. - c) - kl(0., 1., c - 5.))) }
/// SANG_IN = sångens början i raden · SLAG = ett slag (orden ligger på vartannat, från 1,45)
pub const SANG_IN: f64 = 0.2;
const SLAG: f64 = 0.725;
/// hon landar i dagen på dess namn: (sångens sekund, dag). På versens första "Måndag" hoppar hon på stället
const LAND: [(f64, f64); 11] = [(2.9, 0.), (4.3, 1.), (5.8, 2.), (8.4, 3.), (9.0, 4.), (11.2, 5.), (11.8, 6.), (26.3, 0.), (27.7, 1.), (29.2, 2.), (30.45, 1.2)];
const LUFT: f64 = 0.42;   // så länge är hon i luften
/// glada hopp på stället: "sju!", "sång!", "sju!"
const HOPP: [f64; 3] = [13.2, 24.9, 37.0];
/// gångerna (sångens sekunder): in till måndagen · ut till höger efter "Söndag somnar" · in från vänster på "Måndag vaknar"
const FORST: [f64; 2] = [0.4, 2.2]; const UT: [f64; 2] = [20.8, 22.5]; const IN: [f64; 2] = [22.5, 24.2];
/// natten över remsan, 0–1: "Söndag somnar, natten lång", ljust igen på "Måndag vaknar"
pub fn natt(t: f64) -> f64 { let u = t - T("56s") - SANG_IN; e(u, 20.3, 21.3) * (1. - e(u, 22.4, 22.9)) }
/// Älgen i sången ([[flytande-dans-i-takt]]): hon hoppar till dagen som sjungs och landar på ordet, tittar upp på märket och pekar på det, och
/// gungar i takt däremellan (tyngden ner på slaget, foten som inte bär lyfts, öronen, hornen, armarna och svansen kommer efter).
/// "det blir sju!" armarna upp och ett hopp · vers 2 ser hon längs raden, gäspar på "Söndag somnar" och går · vers 3 armarna uppe hela vägen.
fn remsan(t: f64) -> Option<Lage> {
    let (u, s57) = (t - T("56s") - SANG_IN, t - T("57"));
    if u < FORST[0] || (u - UT[1]).abs() < 0.03 { return None; }   // utanför bild
    let ga = |[a, b]: [f64; 2], k0: f64, k1: f64, mjuk_in: f64, mjuk_ut: f64| { let (x, n, _, fp) = gang(u - a, -kol(k0), -kol(k1), b - a, mjuk_in, mjuk_ut, STEG, 1.); Lage { steg: Some(n), y: RMARK, ..lag(-x, fp) } };
    if u < FORST[1] { return Some(ga(FORST, -1.5, INAT, 0., 0.5)); }
    if (UT[0]..UT[1]).contains(&u) { let mut l = ga(UT, 6. - INAT, 7.5, 0.5, 0.); l.fp.0 = byt(l.fp.0, "somnig", 0.8); l.fp = gasp_fp(l.fp, gasp(u, 20.2, 21.4)); return Some(l); }
    if (IN[0]..IN[1]).contains(&u) { return Some(ga(IN, -1.5, INAT, 0., 0.5)); }
    // dagen hon står i, och hoppet dit: (dag, i luften 0–1, åt höger)
    let (c, luft, flytt) = match LAND.iter().rposition(|l| u >= l.0 - LUFT) {
        Some(k) if !(k == 6 && u >= IN[0]) => { let (a, till) = LAND[k]; let fran = if k % 7 == 0 { till } else { LAND[k - 1].1 }; let q = kl(0., 1., (u - a + LUFT) / LUFT); (mix(fran, till, q), 4. * q * (1. - q), if k % 7 == 0 { 0. } else { (till - fran).signum() }) }
        _ => (0., 0., 0.) };
    let b = |d: f64| (u - d - 1.45) / SLAG;
    let jubel = (stund(u, 12.5, 14.4, 0.3) + stund(u, 24.4, 25.9, 0.3) + stund(u, 35.9, 38.9, 0.3)).min(1.);
    let (trott, vers3, glad_) = (stund(u, 20.0, 21.6, 0.4), stund(u, 25.5, 30.3, 0.4), stund(u, 17.3, 20.1, 0.3));
    let hoppar = LAND.iter().map(|l| stund(u, l.0 - LUFT - 0.2, l.0 + 0.2, 0.15)).fold(0., f64::max);
    let gar = e(u, 20.3, 20.75) * (1. - e(u, IN[1], IN[1] + 0.5));   // stilla före och efter gången genom natten
    let styrka = e(u, FORST[1], FORST[1] + 0.6) * (1. - 0.6 * jubel) * (1. - 0.6 * trott) * (1. + 0.25 * vers3) * (1. - e(u, 37.7, 38.3)) * (1. - gar) * (1. - 0.8 * hoppar);
    // blicken: upp på märket som sjungs, hon står under det; i "Sju små märken på en rad" längs raden, från söndagen bort mot måndagen
    let rad_ = stund(u, 14.4, 17.5, 0.35); let (mut ser, hall) = (rad_, -rad_ * mix(0.3, 1., e(u, 14.7, 17.0)));
    let mut peka = [0f64; 2];   // en arm pekar upp på märket, varannan dag den andra
    for (i, d) in SANG.iter().enumerate() { for a in *d { ser += stund(u, a - 0.3, a + 0.8, 0.25); if u > 30.5 { continue; } peka[i % 2] = peka[i % 2].max(stund(u, a - 0.1, a + 1.0, 0.3)); } }
    let ser = ser.min(1.);
    let (mut f, mut p) = st("glad", "neutral", 0.4 * hall, [12. * hall, -8. * ser]);
    f = byt(byt(f, "jatteglad", jubel.max(glad_)), "somnig", trott);
    let q = &mut p.bas;
    q.upp += 0.3 * ser;
    gunga(&mut p, &b, styrka, (26. + 8. * vers3) * styrka, [0, 1].map(|j| (jubel + vers3).min(1.).max(peka[j]) * (1. - gar)));
    let q = &mut p.bas;
    for h in HOPP { q.lyft -= 80. * puls(u, h - 0.08, h + 0.4); q.strack -= 0.045 * puls(u, h - 0.32, h - 0.04) + 0.03 * puls(u, h + 0.36, h + 0.6); }
    // hoppet till nästa dag: hon hukar, lyfter med benen uppdragna och landar mjukt på ordet
    for (a, _) in LAND { q.strack -= 0.05 * puls(u, a - LUFT - 0.24, a - LUFT + 0.04) + 0.04 * puls(u, a - 0.03, a + 0.24); }
    q.lyft -= 105. * luft; q.strack += 0.03 * luft; q.ben_y = q.ben_y.map(|v| v - 20. * luft); q.oron = q.oron.map(|o| o + 6. * luft); q.rikt -= 0.3 * luft * flytt;
    let mut fp = gasp_fp((blinka(f, t), p), gasp(u, 20.2, 21.4));
    // hej då: står stilla i söndagen och vinkar på repliken, med hela veckan kvar i bild
    if s57 > 0. { let v = in_ut(s57 - 1.1, 2.9, 0.4); fp = bl(fp, blinka_fp(st("glad", "neutral", 0., [0., 0.]), t), e(s57, 0.2, 0.8)); if v > 0. { fp = vinka(fp, s57 - 1.1, v); } }
    Some(Lage { y: RMARK, ..lag(star_i(c), fp) })
}
/// Kompisarna i sången (Sanna 2026-12-28: "maybe more animals in second verse to make it more fun"): 0 kaninen, 1 lammet. De springer in på "Sju små
/// märken", dansar med, gäspar på "Söndag somnar", och när veckan sjungs en gång till hoppar var och en till sina dagar: älgen måndag–onsdag,
/// kaninen torsdag och fredag, lammet lördag och söndag. De står minst 1,3 dagar isär, så ingen går genom någon annan.
/// (börjar, framme, plats) i sångens sekunder, sedan hoppen (landar, dag)
const SANG_IN_K: [[f64; 3]; 2] = [[14.6, 16.7, 1.7], [13.9, 16.5, 3.7]];
const SANG_HOPP: [&[(f64, f64)]; 2] = [&[(23.93, 2.5), (24.65, 3.4), (31.8, 3.), (32.4, 4.), (33.35, 3.4)], &[(23.2, 4.6), (23.93, 5.4), (34.5, 5.), (35.2, 6. - INAT)]];
pub const SANG_Y: f64 = RMARK - 4.;
pub fn sangkompis(i: usize, t: f64) -> Option<Kompis> {
    let (u, s57) = (t - T("56s") - SANG_IN, t - T("57")); let [t0, t1, c0] = SANG_IN_K[i]; if u < t0 { return None; }
    let r: &Rigg = if i == 0 { &K } else { &LAMM }; let hoppen = SANG_HOPP[i];
    let b = |d: f64| (u - d - 1.45) / SLAG; let (sida, ner) = (|d: f64| (PI * b(d)).cos(), |d: f64| (1. + (2. * PI * b(d)).cos()) / 2.);
    // språnget in som på måndagen: kroppen lutar dit den springer, båda fötterna i golvet på varje helt steg
    let (x0, x1) = (kol(-1.2), kol(c0)); let x = fard(u - t0, x0, x1, t1 - t0, 0., 0.5); let amp = 1. - e(u, t1 - 0.35, t1);
    let (_, mut p) = r.steg((x - x0) / SPRANG * 0.4167, amp, amp, 0., &StegTal { luta: 4., boj: false });
    p.gang = 0.; p.lyft *= 3.2; p.boj = 5. * amp; p.rikt = 0.8 * amp; p.svans += 8. * p.sving; p.armar = [16. * amp + 14. * p.sving, 16. * amp - 14. * p.sving];
    // hoppet till nästa dag
    let (mut c, mut luft, mut hall, mut huk) = (c0, 0., 0., 0f64);
    for (k, &(a, till)) in hoppen.iter().enumerate() { let q = kl(0., 1., (u - a + LUFT) / LUFT); let fran = if k == 0 { c0 } else { hoppen[k - 1].1 };
        if q > 0. { c = mix(fran, till, q); luft = 4. * q * (1. - q); hall = (till - fran).signum() * luft; }
        huk = huk.max(puls(u, a - LUFT - 0.24, a - LUFT + 0.04)).max(0.8 * puls(u, a - 0.03, a + 0.24)); }
    let x = if u < t1 { x } else { kol(c) };
    let egen = SANG[if i == 0 { 3..5 } else { 5..7 }].iter().map(|d| stund(u, d[d.len() - 1] - 0.2, d[d.len() - 1] + 0.75, 0.25)).fold(0., f64::max);
    let jubel = (stund(u, 17.3, 19.9, 0.3) + stund(u, 35.9, 38.9, 0.3)).min(1.); let trott = stund(u, 20.2, 22.7, 0.4);
    let hoppar = hoppen.iter().map(|h| stund(u, h.0 - LUFT - 0.2, h.0 + 0.2, 0.15)).fold(0., f64::max);
    let styrka = e(u, t1, t1 + 0.6) * (1. - 0.75 * trott) * (1. - 0.8 * hoppar) * (1. - e(u, 37.7, 38.3));
    p.boj += 4. * styrka * sida(0.); p.luta += 2. * styrka * sida(0.02); p.strack += styrka * (0.012 - 0.042 * ner(0.)); p.bred += 0.024 * styrka * ner(0.);
    p.oron = [p.oron[0] + styrka * (5. * sida(0.12) + 4. * ner(0.08)), p.oron[1] + styrka * (4. * ner(0.08) - 5. * sida(0.12))]; p.svans += 8. * styrka * sida(0.14);
    let lyft = 24. * styrka; p.ben_y = [p.ben_y[0] - lyft * (PI * b(0.)).sin().max(0.), p.ben_y[1] - lyft * (-(PI * b(0.)).sin()).max(0.)];
    let (g, uppe) = (sida(0.08) * styrka, jubel.max(egen)); let h = ARMUPP[i];
    p.armar = [mix(p.armar[0] + 6. * styrka + 6. * g, h + 11. * g, uppe), mix(p.armar[1] + 6. * styrka - 6. * g, h - 11. * g, uppe)];
    p.strack -= 0.05 * huk; p.bred += 0.03 * huk; p.lyft -= 100. * luft; p.ben_y = p.ben_y.map(|v| v - 20. * luft); p.oron = p.oron.map(|o| o + 6. * luft); p.rikt += 0.3 * hall;
    let a = 37.0; p.lyft -= 80. * puls(u, a - 0.08, a + 0.4); p.strack -= 0.045 * puls(u, a - 0.32, a - 0.04) + 0.03 * puls(u, a + 0.36, a + 0.6);
    // blicken: upp på märket som sjungs
    let mut ser = [0f64; 2]; for (d, tider) in SANG.iter().enumerate() { for a in *tider { let k = stund(u, a - 0.3, a + 0.8, 0.25); if k > ser[1] { ser = [kl(-10., 10., 6. * (d as f64 - c)) * k, k]; } } }
    p.upp += 0.25 * ser[1]; p.rikt += 0.02 * ser[0];
    let glad = if (17.4..19.8).contains(&u) || (35.9..38.6).contains(&u) || egen > 0.5 { 1. } else { 0. };   // ögonen byter direkt
    let mut f = r.blanda(&r.uttryck("glad"), &r.uttryck("jatteglad"), glad); f = r.blanda(&f, &r.uttryck("somnig"), trott);
    f.titt = [ser[0] * (1. - trott), -7. * ser[1] * (1. - trott)]; f = r.blinka(&f, t + 1.3 * i as f64);
    if s57 > 0. { let a0 = p.armar[0]; (f, p) = rigg::vink(&f, &p, s57 - 1.3 - 0.3 * i as f64, 2.6, false); if i == 0 { p.armar[0] = a0 + 0.76 * (p.armar[0] - a0); } }
    Some(Kompis { x, p: liv(&f, &p, t + 1.1 * i as f64), f })
}
const ARMUPP: [f64; 2] = [76., 92.];   // så högt når armarna utan att lossna från axeln
/// remsan för ritningen: per dag [nedrullad 0–1, lyser 0–1 (dagen sjungs), namnet skrivet 0–1]
pub fn remsa(t: f64) -> Option<[[f64; 3]; 7]> {
    let s = t - T("56s"); if s < 0. { return None; } let u = s - SANG_IN;
    Some(std::array::from_fn(|i| { let j = i as f64; [e(s, 0.3 + 0.13 * j, 1.2 + 0.13 * j), sjungs(i, u), e(u, SANG[i][0], SANG[i][0] + 0.7)] }))
}
/// dagen sjungs: 1 från ordet tills nästa dag sjungs (högst en knapp sekund)
pub fn sjungs(i: usize, u: f64) -> f64 {
    if u <= 1. { return 0.; }
    SANG[i].iter().map(|a| { let nasta = SANG.iter().flat_map(|d| d.iter()).filter(|b| *b > a).fold(1e9, |m: f64, b| m.min(*b)); stund(u, a - 0.2, (a + 0.95).min(nasta + 0.02), 0.25) }).fold(0., f64::max)
}

// ---- kaninen ----
pub struct Kanin { pub f: rigg::Ansikte, pub p: rigg::Pose, pub spade: String, pub korn: Vec<[f64; 4]> }
static K: LazyLock<Rigg> = LazyLock::new(Rigg::kanel_sidan);
pub fn kaninen(t: f64) -> Option<Kanin> {
    if t < T("13") || t > T("22") { return None; }
    let r = rad_vid(t); let (id, s) = (r.id.as_str(), t - r.t);
    let c = ((t - T("13")) / 1.3).rem_euclid(1.);
    let min = |u: &str, titt: [f64; 2]| rigg::Ansikte { titt, ..K.uttryck(u) };
    // hejar: slutar gräva, ser älgen, vinkar med den fria tassen; i rad 14 till vänster, i rad 20 till höger
    let heja = |a: f64, b: f64, hall: f64| { let k = stund(t, a - 0.6, b + 0.4, 0.3); let (mut g, sp, korn) = kanel_grav::grav(&K, c, "glad", 1. - k);
        g = (K.blanda(&g.0, &K.blinka(&min("jatteglad", [8. * hall, 0.]), t), k), rigg::Pose { rikt: 0.35 * hall * k, ..g.1 });
        let v = in_ut(t - a, b - a, 0.35); if v > 0. { g = K.vinka(&g.0, &g.1, t - a, v, 0); } (g, sp, korn) };
    let (g, sp, korn) = match id {
        "14" => heja(T("14") + 4.3, T("14") + 6.4, -1.),
        "16" => { let (g, sp, _) = kanel_grav::grav(&K, c, "nyfiken", 1. - e(s, 0., 0.3)); ((rigg::Ansikte { titt: [-8., 0.], ..g.0 }, g.1), sp, -1.) }
        "17" => { let (mut g, sp, _) = kanel_grav::grav(&K, c, "nyfiken", 0.); let v = (2. * PI * 1.67 * (s - 0.1)).sin() * stund(s, 0.1, 1.6, 0.2); g = K.skaka_huvud(&g.0, &g.1, s - 0.1, 1.4, 2.); let o = &mut g.1.oron; *o = [o[0] + 8. + 16. * v, o[1] + 8. - 16. * v]; (g, sp, -1.) }
        "19s" => { let k = e(s, 0.1, 0.4); let (g, sp, korn) = kanel_grav::grav(&K, c, "glad", 1. - k); ((K.blanda(&g.0, &min("jatteglad", [-9., 0.]), k), rigg::Pose { rikt: -0.3 * k, ..g.1 }), sp, korn) }
        "20" => heja(T("20") + 0.6, T("20") + 2.8, 1.),
        _ => kanel_grav::grav(&K, c, "glad", 1.),
    };
    let (f, p, spade) = kanel_grav::spade(&K, &g.0, &g.1, sp[0], sp[1]);
    Some(Kanin { p: liv(&f, &p, t), f, spade, korn: kanel_grav::korn(korn, [V.sand + 410., SANDY - 115.]) })
}
/// älgens sandkorn (spaden tippar)
pub fn korn(l: &Lage) -> Vec<[f64; 4]> { if l.sak == Sak::Spade { sandkorn(l.fp.1.kast, [V.sand - 240., SANDY - 150.]) } else { vec![] } }

// ---- kameran ----
#[derive(Clone, Copy, Debug)] pub struct Kam { pub x: f64, pub y: f64, pub z: f64 }
/// x: Folj = så långt framför älgen · Vid = en fast plats
#[derive(Clone, Copy)] enum X { Folj(f64), Vid(f64) }
/// från t, på d s (0 = klipp): dit
struct Nyckel { t: f64, d: f64, x: X, y: f64, z: f64 }
const HEL: f64 = 0.78;
fn fot(z: f64, y: f64) -> f64 { MARK - (y - 540.) / z }   // kamerans y så att golvet hamnar på y i bild
static KAMERA: LazyLock<Vec<Nyckel>> = LazyLock::new(|| { use X::*;
    let v = &*V; let mut k: Vec<Nyckel> = vec![];
    let mut n = |rad: &str, s: f64, d: f64, x: X, y: f64, z: f64| k.push(Nyckel { t: T(rad) + s, d, x, y, z });
    let g1 = fot(1., 930.);
    n("00", 0., 0., Vid(960.), g1, 1.); n("02", 0., 0., Vid(790.), 545., 1.35); n("02s", 0., 1.6, Folj(60.), g1, 1.);
    for (i, (_, _, r)) in DAGAR.iter().enumerate() { n(r, ANK[i] - 1.3, 1.3, Folj(26.), fot(1.1, 940.), 1.1); }
    // måndag
    n("04", 0.3, 1.4, Folj(140.), g1, 1.); n("04", 4.2, 1.5, Folj(60.), g1, 1.); n("05", 0., 0., Folj(60.), fot(HEL, 930.), HEL); n("06", 0.3, 1.5, Folj(420.), fot(0.9, 935.), 0.9); n("06s", 0., 0., Folj(-125.), 590., 1.5); n("06k", 0., 0., Vid(v.krok + 650.), fot(0.95, 935.), 0.95); n("07", 0., 1.4, Folj(0.), g1, 1.);
    // tisdag
    n("09", 0.5, 2.0, Vid(v.mala + 200.), fot(0.95, 940.), 0.95); n("10", 0., 0., Vid(v.mala + 60.), 545., 1.3); n("11", 0., 0., Vid(v.mala + HJARTA[0] + 140.), HJARTA[1] + 6., 3.2); n("11", 3.5, 0., Vid(v.mala + 220.), fot(0.85, 940.), 0.85); n("11s", 0., 0., Vid(v.mala + 60.), 560., 1.55); n("12", 0., 0., Vid(v.mala + 200.), fot(0.95, 940.), 0.95); n("12", 2.0, 1.8, Folj(0.), g1, 1.);
    // onsdag
    let (sh, sn) = (fot(0.8, 930.), fot(0.95, 925.));   // sandlådans helbild och halvbild: lådans framkant (1013) ryms under klövarna
    n("14", 0.5, 2.6, Vid(v.sand - 430.), sh, 0.8); n("14", 5.5, 0., Vid(v.sand + 230.), SANDY - 370., 1.9); n("15", 0., 0., Vid(v.sand - 250.), sh, 0.8); n("16", 0., 0., Vid(v.sand - 190.), SANDY - 250., 1.15); n("17", 0., 0., Vid(v.sand - 120.), sn, 0.95); n("18", 0., 0., Vid(v.sand - 250.), sh, 0.8);
    n("19", 0., 0., Vid(v.sand - 490.), SANDY - 60., 2.6); n("19", 2.5, 0., Vid(v.sand - 120.), sn, 0.95); n("20", 0., 0., Vid(v.sand + 230.), SANDY - 370., 1.9); n("20", 1.6, 0., Vid(v.sand + 580.), sh, 0.8); n("21", 0., 1.8, Folj(0.), g1, 1.);
    // torsdag
    n("23", 0.5, 2.0, Folj(180.), fot(0.95, 940.), 0.95); n("24", 0., 0., Vid(v.pall + 120.), 560., 1.4); n("25", 0., 0., Vid(v.pall + 135.), 575., 1.85); n("25", 4.0, 0., Vid(v.pall + 200.), fot(0.85, 940.), 0.85); n("25s", 0., 0., Vid(v.pall + 90.), 580., 1.35); n("26", 0., 1.6, Folj(0.), g1, 1.);
    // fredag
    n("28", 0.5, 2.0, Vid(v.filt + 110.), fot(0.95, 940.), 0.95); n("29", 0., 0., Vid(v.filt + 60.), 560., 1.25); n("30", 0., 0., Vid(v.filt + 40.), fot(0.95, 940.), 0.95);
    n("30m", 0., 0., Vid(v.filt + FILTX + 120.), 620., 1.3); n("30m", FILT_NARA, 0., Vid(v.filt + FILTX), 580., 2.); n("30s", 0., 0., Vid(v.filt + FILTX + 60.), 620., 1.3); n("31", 0., 0., Vid(v.filt + 150.), fot(0.9, 940.), 0.9); n("31", 1.9, 1.8, Folj(0.), g1, 1.);
    // lördag
    n("33", 0.5, 2.0, Vid(v.bad - 160.), fot(HEL, 950.), HEL); n("34", 0., 0., Vid(v.bad), 520., 1.35); n("36", 0., 0., Vid(v.bad + 60.), fot(0.85, 950.), 0.85); n("37", 0., 0., Vid(v.bad - 90.), 520., 1.6); n("37s", 0., 0., Vid(v.bad + 330.), fot(HEL, 950.), HEL); n("38", 0., 1.6, Folj(0.), g1, 1.);
    // söndag
    let sov = [v.kudde + 22., 591.];
    n("40", 0.5, 2.6, Folj(60.), g1, 1.); n("40", LAGG, 0., Vid(v.kudde), fot(HEL, 930.), HEL); n("41", 0., 0., Vid(sov[0] + 90.), sov[1] - 40., 1.2); n("42", 0., 0., Vid(sov[0] + 130.), sov[1], 1.8); n("43", 0., 0., Vid(v.kudde), fot(HEL, 930.), HEL);
    // arket: upp över väggens överkant till tomt papper · sången: veckoremsan (ett byte på tomt papper, syns inte) · hej då: samma bild, hela veckan står kvar
    n("44", 0.1, 2.2, Vid(v.kudde), -1080., HEL); n("56s", 0., 0., Vid(v.kudde), RCY, RZ);
    k.sort_by(|a, b| a.t.total_cmp(&b.t)); k });
pub fn kamera(t: f64) -> Kam {
    let ax = algen_rad(t).map_or(760., |l| l.x);
    let mal = |n: &Nyckel| Kam { x: match n.x { X::Folj(d) => ax + d, X::Vid(x) => x }, y: n.y, z: n.z };
    let i = KAMERA.iter().rposition(|n| n.t <= t + 1e-9).unwrap_or(0);
    let mut k = mal(&KAMERA[i]); let (mut j, mut vikt) = (i, 1. - if KAMERA[i].d > 0. { e(t, KAMERA[i].t, KAMERA[i].t + KAMERA[i].d) } else { 1. });
    while vikt > 1e-6 && j > 0 { j -= 1; let n = &KAMERA[j]; let a = mal(n); let r = if n.d > 0. { e(t, n.t, n.t + n.d) } else { 1. };   // en rörelse som inte hunnit klart blandas vidare
        let a = if r < 1. && j > 0 { let b = mal(&KAMERA[j - 1]); Kam { x: mix(b.x, a.x, r), y: mix(b.y, a.y, r), z: mix(b.z, a.z, r) } } else { a };
        k = Kam { x: mix(k.x, a.x, vikt), y: mix(k.y, a.y, vikt), z: mix(k.z, a.z, vikt) }; vikt = 0.; }
    k
}

// ---- text och klistermärken ----
pub fn titel(t: f64) -> f64 { e(t, 0.3, 0.7) * (1. - e(t, 2.6, 3.0)) }
/// namnet på väggen: (dag, skrivet 0–1, täckning)
pub fn namnet(t: f64) -> Option<(usize, f64, f64)> {
    (0..7).find_map(|i| { let a = T(DAGAR[i].2) + rad(DAGAR[i].2).malin.unwrap(); let slut = T(DAGAR[i].2) + rad(DAGAR[i].2).d + 0.4;   // står kvar tills hon går mot saken
        (t >= a && t < slut + 0.6).then(|| (i, e(t, a, a + 0.9), 1. - e(t, slut, slut + 0.6))) })
}
#[derive(Clone, Copy)] pub struct Marke { pub i: usize, pub t0: f64, pub t1: f64, pub x: f64, pub y: f64, pub d: f64, pub tilt: f64, pub gnistor: bool }
/// märket i dagen: (rad, s in då det landar efter repliken, x, y, d)
const DAGMARKE: [(&str, f64, f64, f64); 7] = [("05", 1.05, 1530., 250.), ("10", 1.1, 270., 250.), ("18", 0.75, 340., 250.), ("24", 1.05, 1540., 250.), ("29", 1.1, 1540., 260.), ("36", 0.75, 1560., 250.), ("41", 1.15, 1500., 250.)];
const TILT: [f64; 7] = [-6., 5., -4., 6., -5., 4., -3.];
/// sången: när varje dag sjungs (s från sångens början, suno.md), och när alla sju gungar
const SANG: [&[f64]; 7] = [&[2.9, 22.9, 26.3], &[4.3, 27.7], &[5.8, 29.2], &[8.4, 31.8], &[9.0, 32.4], &[11.2, 34.5], &[11.8, 20.1, 35.2]];
const GUNG: [[f64; 2]; 3] = [[12.6, 14.2], [14.5, 19.8], [36.0, 37.9]];
pub fn marken(t: f64) -> Vec<Marke> {
    let r = rad_vid(t);
    if let Some(i) = DAGMARKE.iter().position(|m| m.0 == r.id) { let (_, a, x, y) = DAGMARKE[i];
        return vec![Marke { i, t0: r.t + 0.2 + a - 0.2, t1: r.t + r.d, x, y, d: 340., tilt: TILT[i], gnistor: i != 6 }]; }
    let t44 = T("44"); if t < t44 { return vec![]; }
    let sang = T("56s"); let u = t - sang - SANG_IN;
    let mut ut: Vec<(f64, Marke)> = (0..7).map(|i| {
        let j = i as f64; let sen = if i < 4 { 0. } else { 0.7 }; let rada = e(t, sang + sen, sang + sen + 1.5);   // den övre raden först, så att märkena inte möts
        let ark = if i < 4 { [390. + 380. * j, 330.] } else { [580. + 380. * (j - 4.), 745.] };
        let [_, mut y] = mix2(ark, [0., 360.], rada); let at = if i < 4 { rada } else { e(t, sang + 0.3, sang + 1.3) }; let x = mix(ark[0], 960. + (j - 3.) * RBREDD / 7., at); let mut d = mix(330., 228., at);   // i sången: mitt i sin dag på remsan
        // studsarna: ramsan, svaren och sången. Märket lyfter före ordet och landar på det
        let mut slag = vec![t44 + 2.0 + 0.16 * j, T(["45", "46", "47", "48", "49", "50", "51"][i]) + 0.45];
        if i == 3 { slag.push(T("53") + 0.35); } if i == 5 { slag.push(T("55") + 0.35); }
        slag.push(T("56") + 0.5 + 0.07 * j);
        slag.extend(SANG[i].iter().map(|a| sang + SANG_IN + a + 0.05));
        let n = slag.iter().rposition(|a| *a <= t).unwrap_or(0);
        let lyft = slag.get(n + 1).filter(|_| t >= slag[0] + 0.3).map_or(0., |b| mjuk((t - b + 0.32) / 0.3));
        y -= 0.13 * d * lyft; let t0 = slag[n];
        let gung = GUNG.iter().map(|[a, b]| stund(u, *a, *b, 0.4)).sum::<f64>() * (2. * PI * u / 1.45).sin() + stund(t, T("56") + 0.9, T("56") + 3., 0.4) * (2. * PI * (t - T("56")) / 1.1).sin();
        let vila = if i == 6 { stund(u, 20.4, 23.0, 0.5) } else { 0. };   // "Söndag somnar": lutar sig och vilar
        // den dag som sjungs växer (nedåt, så att överkanten ligger still) och krymper när nästa ord kommer
        let sjungs = sjungs(i, u);
        y += 0.12 * d * sjungs; d *= 1. + 0.25 * sjungs;
        y += 10. * vila;
        (if t - t0 < 0.6 || lyft > 0. || sjungs > 0. { 1. } else { 0. }, Marke { i, t0, t1: 1e9, x, y, d, tilt: TILT[i] * (1. - vila) + 7. * gung + 16. * vila, gnistor: n < 1 || i == 3 && t0 == T("53") + 0.35 || i == 5 && t0 == T("55") + 0.35 })
    }).collect();
    ut.sort_by(|a, b| a.0.total_cmp(&b.0));
    ut.into_iter().map(|m| m.1).collect()
}

// ---- ljudet ----
/// effekterna per rad: (rad, s in, fil, styrka)
const EFFEKTER: &[(&str, f64, &str, f64)] = &[("00", 0.3, "glimt/glimt-1", 0.2), ("01", 4.6, "brum-glad/brum-glad-2", 0.3),
    ("04", 2.6, "prassel-tyg/prassel-tyg-1", 0.2), ("06", 2.65, "landa-mjuk/landa-mjuk-2", 0.25), ("06s", 0.3, "brum-glad/brum-glad-4", 0.3), ("06k", KOMPIS_IN[0][1] + KHOPP[0][0], "hopp-mjuk/hopp-mjuk-1", 0.12), ("06k", KOMPIS_IN[1][1] + KHOPP[0][0], "hopp-mjuk/hopp-mjuk-1", 0.1), ("06k", KOMPIS_IN[0][1] + KHOPP[0][0] + KHOPP[0][1], "landa-mjuk/landa-mjuk-4", 0.12), ("06k", KOMPIS_IN[1][1] + KHOPP[0][0] + KHOPP[0][1], "landa-mjuk/landa-mjuk-3", 0.1), ("06k", KOMPIS_IN[0][1] + KHOPP[1][0] + KHOPP[1][1], "landa-mjuk/landa-mjuk-4", 0.1), ("06k", KOMPIS_IN[1][1] + KHOPP[1][0] + KHOPP[1][1], "landa-mjuk/landa-mjuk-3", 0.08), ("06h", 0.7, "kanin-gullig/kanin-gullig-2", 0.26), ("06h", 1.7, "ba-gullig/ba-gullig-1", 0.24), ("06h", 2.3, "brum-glad/brum-glad-2", 0.26),
    ("09", 5.0, "pensel/pensel-2", 0.3), ("09", 6.95, "pensel/pensel-3", 0.3), ("10", 0.6, "pensel/pensel-1", 0.22), ("10", 1.6, "pensel/pensel-2", 0.2), ("11", 0.1, "pensel/pensel-3", 0.3), ("11", 1.2, "pensel/pensel-1", 0.3), ("11", 2.0, "pensel/pensel-2", 0.3), ("11s", 0.4, "brum-fniss/brum-fniss-2", 0.3), ("11s", TORKA + 0.45, "prassel-tyg/prassel-tyg-1", 0.12), ("12", 1.1, "landa-mjuk/landa-mjuk-3", 0.15),
    ("14", 0.9, "sand/sand-1", 0.25), ("14", 2.2, "sand/sand-3", 0.22), ("14", 6.1, "kanin-gullig/kanin-gullig-2", 0.28), ("15", 0.55, "grav/grav-1", 0.25), ("15", 2.75, "sand/sand-2", 0.25), ("15", 4.95, "grav/grav-1", 0.2),
    ("17", 1.2, "brum-fniss/brum-fniss-1", 0.28), ("17", 1.9, "kanin-gullig/kanin-gullig-3b", 0.25), ("18", 0.5, "sand/sand-3", 0.2), ("18", 2.45, "grav/grav-1", 0.22), ("19", 2.0, "sand/sand-2", 0.25), ("19s", 0.4, "brum-gullig/brum-gullig-2b", 0.3), ("20", 2.2, "kanin-gullig/kanin-gullig-2", 0.26),
    ("23", 6.8, "mums/mums-6", 0.3), ("24", 1.8, "mums/mums-5", 0.24), ("25", 2.6, "mums/mums-5", 0.3), ("25s", 0.4, "brum-gullig/brum-gullig-4", 0.3),
    ("28", RADIO_PA, "lampa-klick/lampa-klick-2", 0.3), ("28", RADIO_PA + 1.0, "brum-glad/brum-glad-2", 0.2), ("30m", 0.15, "prassel-tyg/prassel-tyg-1", 0.28), ("30m", 1.5, "brum-gullig/brum-gullig-2b", 0.24), ("30s", 0.3, "prassel-tyg/prassel-tyg-1", 0.14), ("30s", 0.7, "brum-gullig/brum-gullig-4", 0.28), ("31", 0.1, "prassel-tyg/prassel-tyg-1", 0.22),
    ("33", 2.65, "hopp-mjuk/hopp-mjuk-1", 0.2), ("33", 3.3, "landa-mjuk/landa-mjuk-4", 0.15), ("33", 4.1, "plask/plask-1", 0.3), ("33", 5.9, "badanka-pip/badanka-pip-1", 0.2), ("35", 1.2, "brum-fniss/brum-fniss-1", 0.28), ("37", 1.05, "badanka-pip/badanka-pip-2", 0.25), ("37", 2.6, "plask/plask-3", 0.12), ("37s", 0.5, "hopp-mjuk/hopp-mjuk-1", 0.2), ("37s", 1.05, "landa-mjuk/landa-mjuk-4", 0.15), ("37s", 1.98, "landa-mjuk/landa-mjuk-4", 0.25), ("37s", 2.2, "skaka-vatten/skaka-vatten-1", 0.28), ("37s", 3.3, "brum-glad/brum-glad-2", 0.26),
    ("39", ANK[6] + 0.1, "gaspning/gaspning-2", 0.3), ("40", LAGG + 0.2, "hopp-mjuk/hopp-mjuk-1", 0.14), ("40", LAGG + 0.9, "lagga-sig/lagga-sig-1", 0.25), ("42", 0.3, "brum-gullig/brum-gullig-4b", 0.22), ("57", 1.6, "brum-glad/brum-glad-2", 0.26),   // (sången har inga effekter)
    ("44", 0.3, "glimt/glimt-1", 0.2), ("46", 0.7, "pensel/pensel-1", 0.1), ("47", 0.7, "sand/sand-1", 0.1), ("48", 0.7, "mums/mums-5", 0.1), ("50", 0.7, "plask/plask-1", 0.08), ("53", 0.6, "mums/mums-5", 0.14), ("55", 0.6, "plask/plask-1", 0.12), ("56", 0.5, "glimt/glimt-2", 0.22),
    // älgens stämningsljud (verktyg/algljud.json), bara där inget läte redan ligger och Malin är tyst: på −27 LUFS i mixen, nära filmens andra läten (−31) och under Malin (−21)
    ("02", 2.35, "alg-hmm/alg-hmm-2", 0.50), ("28", 2.85, "alg-hmm/alg-hmm-1", 0.46), ("33", 7.4, "alg-hihi/alg-hihi-3", 0.89), ("40", LAGG + 0.8, "alg-suck/alg-suck-1", 0.44)];
/// hela ljudlistan: rösten, sången, musiken, effekterna, stegen (när en klöv sätts ner), kritan, penseln, märkena och plasket
pub fn ljud() -> Vec<serde_json::Value> {
    let mut ut: Vec<serde_json::Value> = rader::LJUD.to_vec();
    let mut l = |t: f64, fil: &str, vol: f64| { let topp = rader::TOPP.get(fil).unwrap_or_else(|| panic!("ljudet {fil} saknas i TOPP")); ut.push(serde_json::json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": (t * 1000.).round() / 1000., "vol": (vol * topp / 0.4 * 1e4).round() / 1e4 })); };
    for (r, s, fil, vol) in EFFEKTER { l(T(r) + s, fil, *vol); }
    for (_, _, r) in DAGAR { l(T(r) + rad(r).malin.unwrap(), "krita-ritar/krita-ritar-3", 0.16); }
    for (r, a, ..) in DAGMARKE { l(T(r) + a, "pop/pop-1", if r == "41" { 0.14 } else { 0.25 }); }
    for i in 0..7 { l(T("44") + 2.0 + 0.16 * i as f64, "pop/pop-1", 0.12); }
    for (i, (r, a, _)) in PLASK.iter().enumerate() { l(T(r) + a, &format!("plask/plask-{}", 2 + i % 2), 0.2); }
    let mut nr = 0;
    for b in &V.ben { let n = |t: f64| (fard(t - b.t0, b.x0, b.x1, b.t1 - b.t0, 0.5, 0.5) - b.x0) / STEG; let mut t = b.t0;
        while t < b.t1 { if n(t + 1. / 30.).floor() > n(t).floor() { nr += 1; l(t, &format!("steg/steg-{}", 1 + nr % 3), 0.2); } t += 1. / 30.; } }
    // kompisarnas steg när de springer in: på varje helt steg
    for i in 0..2 { let x = |t: f64| kompis(i, t).map(|q| ((q.x - V.krok - KOMPIS[i][0]) / SPRANG).ceil()); let mut t = T("06k") + KOMPIS_IN[i][0] + 0.02;
        while t < T("06k") + KOMPIS_IN[i][1] { if x(t + 1. / 30.) < x(t) { nr += 1; l(t, &format!("steg/steg-{}", 1 + nr % 3), 0.1); } t += 1. / 30.; } }
    ut
}

/// vad som ritas av älgen i två omgångar (filten och badkarets kant mellan dem)
pub fn delar(l: &Lage) -> [Option<Del>; 2] { if l.fram { [Some(Del::UtanFram), Some(Del::BaraFram)] } else { [Some(Del::Allt), None] } }

#[cfg(test)]
mod prov {
    use super::*;
    /// nästa dags vägg syns inte förrän älgen går dit: från dagens namn tills hon lämnar saken ligger nästa vägg utanför bilden
    /// måndagens kompisar står på måndagens vägg, med luft till skarven (väggens längd följer röstens tider)
    #[test]
    fn kompisarna_pa_mandagens_vagg() { assert!(V.krok + KOMPIS[1][0] + 260. < V.vagg[1], "lammet står {} px från skarven", V.vagg[1] - V.krok - KOMPIS[1][0]); }
    /// de springer in utanför bilden, krockar aldrig, står på sina platser när hoppen är klara och rör sig utan ryck
    #[test]
    fn kompisarna_springer_in() {
        let t0 = T("06k"); let k = kamera(t0 + 0.2); assert!(V.krok + KOMPIS[0][0] + INFRAN - 260. > k.x + 960. / k.z);
        let mut t = t0; while t < T("07") { t += 1. / 30.;
            let q = [kompis(0, t), kompis(1, t)]; let f = [kompis(0, t - 1. / 30.), kompis(1, t - 1. / 30.)];
            if let [Some(a), Some(b)] = &q { assert!(b.x - a.x > 420., "{:.2}: {:.0} px emellan", t - t0, b.x - a.x); }
            for (q, f) in q.iter().zip(&f) { if let (Some(q), Some(f)) = (q, f) { assert!((q.x - f.x).abs() < 26. && (q.p.lyft - f.p.lyft).abs() < 24. && (q.p.strack - f.p.strack).abs() < 0.05 && (q.p.armar[0] - f.p.armar[0]).abs() < 20., "ryck vid 06k+{:.2}", t - t0); assert!(q.p.lyft <= 0.01); } } }
        for i in 0..2 { assert!((kompis(i, T("06h")).unwrap().x - V.krok - KOMPIS[i][0]).abs() < 0.01); }
    }
    /// sången: ingen går genom någon annan, och kompisarna rör sig utan ryck
    #[test]
    fn sangens_djur() {
        let mut t = T("56s") + SANG_IN + 13.; while t < *crate::rader::LANGD - 0.1 { t += 1. / 30.; let u = t - T("56s") - SANG_IN;
            let [q, f] = [t, t - 1. / 30.].map(|t| [algen(t).map(|l| (l.x, 0., 0.)), sangkompis(0, t).map(|k| (k.x, k.p.lyft, k.p.armar[0])), sangkompis(1, t).map(|k| (k.x, k.p.lyft, k.p.armar[0]))]);
            for i in 0..3 { for j in 0..i { if let (Some(a), Some(b)) = (q[i], q[j]) { assert!((a.0 - b.0).abs() > 1.25 * KOL, "{i} och {j} för nära vid {u:.2}: {:.2} dagar", (a.0 - b.0).abs() / KOL); } }
                if let (true, Some(a), Some(b)) = (i > 0, q[i], f[i]) { assert!((a.0 - b.0).abs() < 50. && (a.1 - b.1).abs() < 40. && (a.2 - b.2).abs() < 20., "{i} rycker vid {u:.2}: {a:?} {b:?}"); } } }
    }
    #[test]
    fn nasta_vagg_gomd() {
        for i in 1..7 {
            let b = V.ben.iter().find(|b| (b.t1 - T(DAGAR[i].2) - ANK[i]).abs() < 1e-6).unwrap(); let mut t = T(DAGAR[i - 1].2) + ANK[i - 1];
            while t < b.t0 { let k = kamera(t); assert!(k.x + 960. / k.z < V.vagg[i] - 10., "{} syns {:.0} px för tidigt, {:.1} s före gången", DAGAR[i].0, k.x + 960. / k.z - V.vagg[i] + 10., b.t0 - t); t += 0.1; }
        }
    }
    /// inget hoppar mellan två bildrutor utom vid ett klipp: älgens plats, höjd, armar och lutning, kaninens lutning och kameran
    #[test]
    fn inga_hopp() {
        let n = (*crate::rader::LANGD * 30.) as usize; let mut fel = vec![];
        let klipp = |t: f64| KAMERA.iter().any(|k| k.d == 0. && k.t > t - 1. / 30. - 1e-6 && k.t <= t + 1e-6);
        let mal = |t: f64| { let mut v: Vec<(&str, f64, f64)> = vec![]; let k = kamera(t); v.push(("kamera x", k.x, 60.)); v.push(("kamera y", k.y, 60.)); v.push(("zoom", k.z, 0.06));
            if let Some(l) = algen(t) { let b = &l.fp.1.bas; let r = l.fp.1.rack;
                v.extend([("alg x", l.x, 40.), ("alg y", l.y + b.lyft * PLATTA, 60.), ("arm 0", b.armar[0], 22.), ("arm 1", b.armar[1], 22.), ("racker 0", r[0], 0.4), ("racker 1", r[1], 0.4), ("boj", b.boj, 6.), ("luta", b.luta, 9.), ("strack", b.strack, 0.12), ("rikt", b.rikt, 0.35)]); }
            v };
        let mut fore = mal(0.);
        for i in 1..n { let t = i as f64 / 30.; let nu = mal(t);
            if !klipp(t) && nu.len() == fore.len() { for (a, b) in nu.iter().zip(&fore) { if (a.1 - b.1).abs() > a.2 { fel.push(format!("{}+{:.2} {}: {:.2} -> {:.2}", rad_vid(t).id, t - rad_vid(t).t, a.0, b.1, a.1)); } } }
            fore = nu; }
        assert!(fel.is_empty(), "{} hopp:\n{}", fel.len(), fel.join("\n"));
    }
}
