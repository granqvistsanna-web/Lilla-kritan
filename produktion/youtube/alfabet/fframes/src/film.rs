//! Filmen som data: allt som bokstavens fil bygger upp (repliker, ljud, kamera, saker, klossar, kritan), byggt en gång i `Ny`.
//! Förlaga: abc-q-recept-3/index.html (recept 3). Orden är de samma: sag, sagE, fx, fxf, kamTill, flytta, flyttaK, ritaOchGissa, gissning,
//! eTon, kanner, narbild, kSvar. Leken, muren, discot och slutet: lek.rs. Var allt är vid t: lage.rs. Bilden: bild.rs.
use crate::tid::*;
use abc_frukt::Frukt;
use fframes::Svgr;
use kritan::kritan_ritar::Bana;
use std::collections::HashMap;

pub const TEMPO: f64 = 0.8;
pub const MELLAN: f64 = 0.12;
pub const PAUS: f64 = 3.3;
pub const FYLL: f64 = 0.7;
pub const MITT: [f64; 3] = [960., 590., 1.2];      // där ord 1 ritas
pub const NARA: [f64; 3] = [960., 640., 1.35];
pub const GOLVF: f64 = 939.;                       // sakernas fötter på golvet
pub const GB: f64 = 875.;                          // klossarnas nederkant på golvet
pub const RX: f64 = 0.2;
pub const RY: f64 = -0.22;
pub const RS: f64 = 240.;
pub const MS: f64 = 300.;
pub const VANDSEK: f64 = 0.9;
pub const AV: [f64; 3] = [960., 500., 0.];         // bokstavsmärket i introt och i hörnet
pub const AS: f64 = 560.;
pub const AHORN: [f64; 3] = [195., 180., 0.];
pub const AHS: f64 = 210.;
pub fn golv_y(sd: f64) -> f64 { GB - sd / 2. }
/// platsen (x, y, skala) så att en sak står på golvet
pub fn pa_golv(x: f64, sk: f64) -> [f64; 3] { [x, GOLVF - 250. * sk, sk] }

/// Bokstavens egna tal
pub struct Bokstav {
    pub id: &'static str,                          // "q": rösternas mapp, texturerna (klossar/ut/q) och data/q-*
    pub farg: &'static str,
    pub huvud: [[f64; 4]; 2],                      // versalens och gemenens ansikte: [x, y, ögonradie, halvt ögonavstånd] i bokstavens mått
    pub fot: [P2; 2],                              // foten (x från, till): bokstaven står mitt över sin kloss
    pub van_skala: P2,                             // versalen och gemenen på klossarna i slutet
    pub rost: &'static str,                        // assets/ljud/roster/alfabet/<rost>/
    pub db: &'static [(&'static str, f64)],        // tysta repliker lyfts, starka sänks (dB från medianen)
    pub toner: &'static [(&'static str, [P2; 2])], // märkets två toner i varje x-fil (munnen); utan rad: munnen är öppen hela filen
}

/// Vad en sak eller kompisen gör en stund. Hoppa–Still är sakernas, resten kompisens (Hoppa är bådas).
#[derive(Clone, Copy, Debug)]
pub enum G {
    Hoppa, Svava, Vicka, Gunga, Still,
    /// woken skakar om det som ligger i den: ett varv i sekunden, ±5,5°
    Skumpa,
    Nicka, Skaka, Vinka, Gnugga, Dansa,
    /// uttryck, pose
    Reagera(&'static str, &'static str),
    /// uttryck, riktning (−1 … 1), upp (−1 … 1)
    Titta(&'static str, f64, f64),
}
#[derive(Clone, Copy)]
pub struct Liv { pub t0: f64, pub g: G, pub t1: Option<f64> }

/// klossens nyckelruta: mitten i px, z mot kameran, sidan; båge = lyft på vägen dit, fall = faller dit
#[derive(Clone, Copy)]
pub struct Kk { pub t: f64, pub p: [f64; 4], pub bage: f64, pub fall: bool }
/// En kloss i tiden (bokstavsmärket och sakernas klossar)
#[derive(Clone, Default)]
pub struct Spar { pub kk: Vec<Kk>, pub kpop: Option<f64>, pub ksyns: f64, pub hopp: Vec<f64>, pub fram: Vec<P2>, pub landa: Vec<f64>, pub vick: Vec<f64>,
    pub spinn: Vec<P2>, pub vand: Vec<f64>, pub topp: Vec<P2>, pub snett: f64, pub slut_vrid: f64, pub slut_av: Option<P2> }
impl Spar {
    pub fn vid(&self, t: f64) -> [f64; 4] {
        let (a, b, d) = mellan(&self.kk, |k| k.t, t);
        const LYFT: f64 = 0.2;   // med båge: lyft först, flytta sedan, sätt ner sist, så att klossen aldrig glider snett in i en granne
        let k = if b.bage != 0. { in_ut(kl((d - LYFT) / (1. - 2. * LYFT))) } else if b.fall { d * d } else { in_ut(d) };
        let mut v = std::array::from_fn(|j| lerp(a.p[j], b.p[j], k));
        if b.bage != 0. { v[1] -= b.bage * (bage(d) / (std::f64::consts::PI * LYFT).sin()).min(1.); }
        v
    }
}

/// ett streck: id, bana i teckningens mått, färg, bredd, sekunder
pub struct Streck { pub id: &'static str, pub d: String, pub farg: &'static str, pub bredd: f64, pub sek: f64, pub bana: Bana, pub t: P2,
    pub bitar: Vec<(String, f64, f64)> }           // banans delar mellan varje M: [bana, var i strecket den börjar, längd]

pub fn streck(id: &'static str, d: String, farg: &'static str, bredd: f64, sek: f64) -> Streck {
    let mut l = 0.; let bitar = d.split('M').filter(|x| !x.trim().is_empty()).map(|x| { let (b, a) = (format!("M{x}"), l); let n = Bana::ny(&b).l; l += n; (b, a, n) }).collect();
    Streck { id, bana: Bana::ny(&d), d, farg, bredd, sek, t: [f64::INFINITY; 2], bitar }
}

/// Quilten som fladdrar ner och ligger platt på golvet, och lyfts igen inför leken
pub struct Matta { pub golv: [f64; 3], pub lagg: P2, pub lyfts: P2, pub puff: Vec<f64> }
pub const PLATT: f64 = 0.68;

/// Något bokstaven ritar själv i en saks egna mått (kornen i skålen)
pub type Eget = fn(&Film, f64) -> Svgr<'static>;

pub struct Sak {
    pub namn: &'static str,                        // också för DOLJ
    pub ki: usize,                                 // klossens nummer i klossar/bokstaver/<id>.mjs (0 = ingen kloss)
    pub platta: [f64; 3],                          // saken på plattan: mitten y och höjden i teckningens mått, och hur snett klossen står
    pub van: f64,                                  // andel av klossen i slutet
    pub streck: Vec<Streck>, pub fraga_vid: &'static str, pub fraga: &'static str,
    pub lang: &'static str, pub berom: &'static str, pub mur: &'static str,   // svaret, "… börjar på Q", ordet i muren
    pub lat: (&'static str, f64),                  // sakens eget ljud (effektfil, volym)
    pub bild: Option<Bild>,
    pub inre: Option<Eget>, pub framkant: Option<Bild>,   // en skål: bilden, det som rör sig i den, framkanten ovanpå
    pub tempo: f64, pub skugga: f64,               // ritfarten, skuggans halva bredd (0 = ingen)
    pub kf: Vec<(f64, [f64; 3])>, pub bagar: Vec<[f64; 3]>, pub liv: Vec<Liv>,
    pub syns: f64, pub svar: Option<f64>, pub vagga: P2, pub mitt: P2,
    pub pa: Option<P2>, pub av: Option<[f64; 4]>, // [från, till] in på sin platta; ur klossen och tillbaka i discot
    pub matta: Option<Matta>,
    pub folj: Option<usize>,                       // framkanten av en annan sak (woken): ligger som den, framför det som är i den
    pub i_kar: Option<(usize, f64)>,               // ligger i den saken från t och gungar med den
    pub bort: P2,                                  // tonar bort
    pub k: Spar,
}
impl Sak {
    pub fn ny(namn: &'static str, ki: usize, platta: [f64; 3], bild: Option<Bild>) -> Sak {
        Sak { namn, ki, platta, van: 0.66, streck: vec![], fraga_vid: "", fraga: "p-vad-blir", lang: "", berom: "", mur: "", lat: ("", 0.), bild, inre: None, framkant: None, tempo: TEMPO, skugga: 150.,
            kf: vec![], bagar: vec![], liv: vec![], syns: f64::INFINITY, svar: None, vagga: [f64::INFINITY; 2], mitt: [0.; 2], pa: None, av: None, matta: None, folj: None, i_kar: None, bort: [f64::INFINITY; 2], k: Spar { snett: platta[2], ..Default::default() } }
    }
    /// svaret, "… börjar på Q", ordet i muren
    pub fn ord(mut self, lang: &'static str, berom: &'static str, mur: &'static str) -> Sak { (self.lang, self.berom, self.mur) = (lang, berom, mur); self }
    /// strecken i ordning; frågan kommer när `vid` ritas
    pub fn streck(mut self, tempo: f64, fraga: &'static str, vid: &'static str, s: Vec<Streck>) -> Sak {
        let mut r = [f64::MAX, f64::MAX, f64::MIN];   // mitten i underkanten av teckningen: där den vaggar
        for b in s.iter().map(|s| &s.bana) { for i in 0..=400 { let p = b.punkt(b.l * i as f64 / 400.); r = [r[0].min(p[0]), r[1].min(-p[0]), r[2].max(p[1])]; } }
        self.mitt = [(r[0] - r[1]) / 2., r[2]];
        (self.tempo, self.fraga, self.fraga_vid, self.streck) = (tempo, fraga, vid, s); self
    }
    pub fn lat(mut self, fil: &'static str, vol: f64) -> Sak { self.lat = (fil, vol); self }
    pub fn skugga(mut self, b: f64) -> Sak { self.skugga = b; self }
    pub fn van(mut self, andel: f64) -> Sak { self.van = andel; self }
    /// quilten: platsen på golvet
    pub fn matta(mut self, golv: [f64; 3]) -> Sak { self.matta = Some(Matta { golv, lagg: [f64::INFINITY; 2], lyfts: [f64::INFINITY; 2], puff: vec![] }); self.skugga = 0.; self }
    /// platsen utan att röra sig (JS lageKf)
    pub fn plats(&self, t: f64) -> [f64; 3] { let i = self.kf.iter().position(|k| k.0 > t); (match i { None => self.kf[self.kf.len() - 1], Some(i) => self.kf[i.max(1) - 1] }).1 }
}

/// Kompisen (ord 1): frukt-riggen, skalan i teckningens mått, dess glada läte (mapp/namn utan nummer, första numret, antal)
pub struct Kompis { pub sak: usize, pub rigg: Frukt, pub skala: f64, pub lat: (&'static str, usize, usize), pub sitt: Vec<P2> }

/// Bokstavsmärket: klossen och ansiktet
#[derive(Default)]
pub struct Marke { pub k: Spar, pub rita: P2, pub vrid: f64, pub mun: Vec<P2>, pub ansikten: Vec<P2>, pub blick: Vec<[f64; 4]> }

#[derive(Clone, Copy)]
pub enum Svar { Ja, Hopp, Busig }
#[derive(Clone, Copy)]
pub struct Besok { pub t0: f64, pub t1: Option<f64>, pub plats: P2 }
pub const KFRAM: P2 = [1330., 400.];               // där kritan väntar i bild

/// en rad i ljudlistan, som JS LJUD
#[derive(Clone, Default)]
pub struct Rad { pub t: f64, pub fil: String, pub vol: f64, pub langd: Option<f64>, pub fade: Option<f64>, pub fade_in: Option<f64>, pub slinga: bool }
pub struct Gnista { pub t: f64, pub p: P2, pub r: P2, pub fram: bool }

pub struct Film {
    pub b: Bokstav,
    pub t: f64,                                    // tidslinjens penna: där nästa sak händer
    pub s: Vec<Sak>, pub kompis: Kompis, pub a: Marke,
    pub ljud: Vec<Rad>, pub kam: Vec<(f64, [f64; 3])>, pub gn: Vec<Gnista>, pub kvisa: Vec<Besok>, pub ksvar: Vec<(f64, Svar)>,
    pub drag: Vec<(usize, usize)>,                 // alla streck i tidsordning (sak, streck), för kritan
    pub mur_tid: P2, pub disco: crate::lek::Disco, pub slut: f64,
    pub delar: Vec<(&'static str, f64)>,
    pub tider: HashMap<&'static str, f64>,         // bokstavens egna händelser, för det den ritar själv (`inre`)
    langder: HashMap<&'static str, f64>,
}

impl Film {
    /// saker i ritordning (bakifrån)
    pub fn ny(b: Bokstav, s: Vec<Sak>, kompis: Kompis) -> Film {
        Film { b, t: 0., s, kompis, a: Marke::default(), ljud: vec![], kam: vec![(0., [960., 540., 1.])], gn: vec![], kvisa: vec![], ksvar: vec![], drag: vec![],
            mur_tid: [f64::INFINITY; 2], disco: Default::default(), slut: 0., delar: vec![], tider: HashMap::new(), langder: HashMap::new() }
    }
    /// här börjar en del av filmen
    pub fn del(&mut self, namn: &'static str) { self.delar.push((namn, self.t)); }
    /// när händelsen är, aldrig om den inte är satt
    pub fn nar(&self, n: &str) -> f64 { self.tider.get(n).copied().unwrap_or(f64::INFINITY) }

    // ---------- ljudet ----------
    /// replikens längd, 1,5 s tills den är inspelad
    pub fn d(&mut self, n: &'static str) -> f64 { let f = format!("{}/{}", crate::ROT, self.rostfil(n)); *self.langder.entry(n).or_insert_with(|| langd(&f).unwrap_or(1.5)) }
    fn rostfil(&self, n: &str) -> String { format!("assets/ljud/roster/alfabet/{}/{n}.m4a", self.b.rost) }
    /// repliken n vid t; ger när den är slut
    pub fn sag(&mut self, t: f64, n: &'static str) -> f64 {
        let db = self.b.db.iter().find(|x| x.0 == n).map_or(0., |x| x.1);
        self.ljud.push(Rad { t, fil: self.rostfil(n), vol: 2.5 * 10f64.powf(db / 20.), ..Default::default() });
        t + self.d(n)
    }
    /// märket säger något: munnen rör sig
    pub fn sag_e(&mut self, u: f64, n: &'static str, paus: f64) -> f64 {
        match self.toner(n) { Some(p) => self.a.mun.extend(p.map(|p| p.map(|x| u + x))), None => { let d = self.d(n); self.a.mun.push([u, u + d]); } }
        self.sag(u, n) + paus
    }
    pub fn toner(&self, n: &str) -> Option<[P2; 2]> { self.b.toner.iter().find(|x| x.0 == n).map(|x| x.1) }
    /// när de två tonerna i x-ja börjar (märket hoppar på dem), annars 0,05 s och `andra`
    fn ja(&self, andra: f64) -> P2 { self.toner("x-ja").map_or([0.05, andra], |p| p.map(|x| x[0])) }
    /// en effekt: "pop" är pop/pop-1, "mapp/fil" är filen själv
    pub fn fx(&mut self, t: f64, n: &str, vol: f64) { self.fx_rad(t, n, vol, Rad::default()); }
    /// effekten klippt till langd och uttonad de sista `fade` s
    pub fn fxl(&mut self, t: f64, n: &str, vol: f64, langd: f64, fade: f64) { self.fx_rad(t, n, vol, Rad { langd: Some(langd), fade: Some(fade), ..Default::default() }); }
    pub fn fx_rad(&mut self, t: f64, n: &str, vol: f64, mer: Rad) {
        let f = if n.contains('/') { n.to_string() } else { format!("{n}/{n}-{}", if n == "jippi" { 4 } else { 1 }) };
        self.ljud.push(Rad { t, fil: format!("assets/ljud/effekter/{f}.m4a"), vol, ..mer });
    }
    /// kompisens läte nr k
    pub fn brum(&mut self, t: f64, k: usize, vol: f64, langd: f64) { self.brum_fade(t, k, vol, langd, 0.3); }
    pub fn brum_fade(&mut self, t: f64, k: usize, vol: f64, langd: f64, fade: f64) { let (f, a, n) = self.kompis.lat; self.fxl(t, &format!("{f}{}", (k - 1) % n + a), vol, langd, fade); }
    pub fn lat(&mut self, s: usize, t: f64, langd: f64) { let (f, v) = self.s[s].lat; self.fxl(t, f, v, langd, 0.25); }

    // ---------- kameran, sakerna, klossarna ----------
    pub fn kam_vid(&self, t: f64) -> [f64; 3] { let (a, b, d) = mellan(&self.kam, |k| k.0, t); std::array::from_fn(|j| lerp(a.1[j], b.1[j], in_ut(d))) }
    pub fn kam_till(&mut self, t0: f64, [x, y, z]: [f64; 3], sek: f64) {
        let nu = self.kam_vid(t0);
        self.kam.extend([(t0, nu), (t0 + sek, [x.max(960. / z).min(1920. - 960. / z), y.max(540. / z).min(1080. - 540. / z), z])]);
    }
    pub fn hela(&mut self, t0: f64, sek: f64) { self.kam_till(t0, [960., 540., 1.], sek); }
    pub fn flytta(&mut self, s: usize, t: f64, till: [f64; 3], sek: f64) -> f64 { let s = &mut self.s[s]; let nu = s.plats(t); s.kf.extend([(t, nu), (t + sek, till)]); t + sek }
    /// i n hopp till platsen, h px höga. Ger när den landar sist
    pub fn skutta(&mut self, s: usize, mut t: f64, till: [f64; 3], n: usize, sek: f64, h: f64, ljud: &str) -> f64 {
        let a = self.s[s].plats(t);
        for i in 1..=n { let u = self.flytta(s, t, std::array::from_fn(|j| lerp(a[j], till[j], i as f64 / n as f64)), sek); self.s[s].bagar.push([t, u, h]); self.fx(u - 0.05, ljud, 0.35); t = u + 0.08; }
        t - 0.08
    }
    /// en sak som inte ritas av kritan: står på sin plats från t
    pub fn stall(&mut self, s: usize, t: f64, plats: [f64; 3]) { let s = &mut self.s[s]; s.kf.push((0., plats)); (s.syns, s.svar) = (t, Some(t - 2.)); }
    /// quilten fladdrar ner från a och ligger på golvet vid b, lyfts igen, ger efter när någon kliver på
    pub fn lagg_ner(&mut self, s: usize, a: f64, b: f64) { let q = self.s[s].matta.as_mut().expect("matta"); q.lagg = [a, b]; q.puff.push(b); let g = q.golv; self.liv(s, a, G::Still, None); self.flytta(s, a, g, b - a); }
    pub fn lyft_upp(&mut self, s: usize, a: f64, b: f64, till: [f64; 3]) { self.s[s].matta.as_mut().expect("matta").lyfts = [a, b]; self.flytta(s, a, till, b - a); }
    pub fn puff(&mut self, s: usize, t: f64) { self.s[s].matta.as_mut().expect("matta").puff.push(t); }
    pub fn flytta_k(&mut self, s: usize, t: f64, p: [f64; 3], sd: f64, sek: f64, bage: f64) -> f64 { flytta_spar(&mut self.s[s].k, t, p, sd, sek, bage) }
    pub fn flytta_a(&mut self, t: f64, p: [f64; 3], sd: f64, sek: f64) { flytta_spar(&mut self.a.k, t, p, sd, sek, 0.); }
    pub fn liv(&mut self, s: usize, t0: f64, g: G, t1: impl Into<Option<f64>>) { self.s[s].liv.push(Liv { t0, g, t1: t1.into() }); }
    pub fn hopp(&mut self, s: usize, t: f64) { self.s[s].k.hopp.push(t); }
    pub fn gnista(&mut self, t: f64, x: f64, y: f64, rx: f64, ry: f64) { self.gn.push(Gnista { t, p: [x, y], r: [rx, ry], fram: false }); }

    // ---------- kritan ----------
    /// kritan kommer fram och väntar i bild: tills nästa streck (t1 None) eller ett kort besök
    pub fn besok(&mut self, t0: f64, t1: impl Into<Option<f64>>, plats: P2) { self.kvisa.push(Besok { t0, t1: t1.into(), plats }); }
    /// kritan svarar utan ord
    pub fn k_svar(&mut self, t0: f64, s: Svar) { self.ksvar.push((t0, s)); self.fxl(t0 + 0.05, "krita-ritar/krita-ritar-3", 0.45, if matches!(s, Svar::Busig) { 0.8 } else { 0.4 }, 0.15); }
    fn rita_sak(&mut self, s: usize, mut t: f64, lage: [f64; 3]) -> f64 {
        let s = &mut self.s[s];
        s.kf.push((0., lage)); s.syns = t - 0.1;
        for x in &mut s.streck { x.t = [t, t + x.sek * s.tempo]; t = x.t[1] + MELLAN; }
        t - MELLAN
    }
    /// kritan ritar, "Hmm …", frågan, pausen och svaret: teckningen blir bilden. Ger när ordet är sagt
    pub fn rita_och_gissa(&mut self, s: usize, rit: [f64; 3]) -> f64 {
        let start = self.t + 0.6;
        let klar = self.rita_sak(s, start, rit);
        let hmm = self.sag(start + 0.8, "p-hmm");
        let x = &self.s[s];
        let (fraga, lang) = (x.streck.iter().find(|k| k.id == x.fraga_vid).expect("fraga_vid").t[0].max(hmm + 0.4), x.lang);
        let tyst = klar.max({ let f = self.s[s].fraga; self.sag(fraga, f) }) + 0.3;
        let svar = tyst + PAUS;
        self.s[s].svar = Some(svar); self.s[s].vagga = [klar.max(tyst - 1.), svar];
        self.fx(svar, "pop", 0.7); self.fx(svar + 0.1, "pling", 0.5); self.gnista(svar + 0.15, rit[0], rit[1], 400., 300.);
        self.sag(svar, lang)
    }
    /// en hel gissning: ritas i `rit`, gör sitt (`gor`, i `sek` s), kliver fram till `nara`, märket säger ja, "… börjar på Q". Flyttar t
    pub fn gissning(&mut self, s: usize, gor: G, vanta: G, sek: f64, rit: [f64; 3], nara: [f64; 3]) {
        let u = self.rita_och_gissa(s, rit);
        let svar = self.s[s].svar.unwrap();
        self.a.k.hopp.push(svar + 0.2);
        self.liv(s, svar + 0.4, gor, None);
        let u = self.flytta(s, u.max(svar + 0.4 + sek) + 0.2, nara, 0.35);
        self.liv(s, u + 0.2, vanta, u + 1.5);
        let k = s == self.kompis.sak;
        if k { self.brum(u + 0.4, 1, 0.9, 1.4) } else { self.lat(s, u + 0.4, 1.1) }
        let u = self.e_ton(u + 1.6, &["x-ja"]) + 0.1;
        self.fx(u + 0.1, "jippi", 0.5);
        if k { self.liv(s, u + 0.1, G::Hoppa, None) } else { self.hopp(s, u + 0.1) }
        self.t = { let b = self.s[s].berom; self.sag(u + 0.6, b) };
    }

    // ---------- bokstavsmärket ----------
    /// märket i hörnet växer, får ansikte, säger sina toner och krymper igen. Ger när det har sagt sitt
    pub fn e_ton(&mut self, a: f64, toner: &[&'static str]) -> f64 {
        self.fx(a, "pop", 0.3); self.stort_marke(a - 0.25, 0.45);
        let mut u = a + 0.35;
        for n in toner { if *n == "x-ja" { let j = self.ja(0.5); self.a.k.hopp.extend(j.map(|x| u + x)); } else { self.a.k.vick.push(u); } u = self.sag_e(u, n, 0.25); }
        self.a.ansikten.push([a, u + 0.2]); self.flytta_a(u + 0.2, AHORN, AHS, 0.5);
        u
    }
    pub fn stort_marke(&mut self, t: f64, sek: f64) { self.flytta_a(t, [AHORN[0] + 45., AHORN[1] + 40., 0.], AHS * 1.45, sek); }

    // ---------- kompisen ----------
    pub fn kanner(&mut self, t0: f64, t1: f64, ansikte: &'static str, pose: &'static str) { self.liv(self.kompis.sak, t0, G::Reagera(ansikte, pose), t1); }
    /// kompisen i närbild där den står (ljud: läte nr, 0 = inget)
    pub fn narbild(&mut self, t0: f64, ansikte: &'static str, pose: &'static str, ljud: usize, sek: f64) -> f64 {
        let k = self.kompis.sak; let [x, y, _] = self.s[k].plats(t0);
        self.kam_till(t0, [x + 60., y - 40., 1.7], 0.6);
        self.kanner(t0 + 0.4, t0 + sek, ansikte, pose); self.hopp(k, t0 + 0.55);
        if ljud > 0 { self.brum(t0 + 0.55, ljud, 0.9, 1.7); }
        self.hela(t0 + sek, 0.8);
        t0 + sek + 0.8
    }

    /// ett hopp (G::Hoppa) som hörs
    pub fn hopp_ljud(&mut self, t: f64) { self.fx(t + 0.35, "hopp-mjuk", 0.45); self.fx(t + 1.35, "dunk", 0.35); }
    /// ord 1 är kompisen: "Vad ritar kritan nu?" medan märket flyger, och kompisen ritas mitt i bild. Flyttar t
    pub fn kompis_ritas(&mut self) {
        self.t = self.sag(self.t - 0.6, "n-vad-ritar-nu") - 0.5; let k = self.kompis.sak;
        self.gissning(k, G::Hoppa, G::Vinka, 1.7, MITT, NARA); let s = self.s[k].svar.unwrap(); self.hopp_ljud(s + 0.4);
    }
    /// kompisen lutar sig fram och "viskar": "Vad säger du?" "Ska det börja på …?" Ja! "Hörde du det, kritan?" Ger när kritan har nickat
    pub fn viskar(&mut self, t: f64, maste: &'static str) -> f64 {
        let k = self.kompis.sak; let [x, y, _] = self.s[k].plats(t); let d = self.d("n-vad-sa-du");
        self.kanner(t, t + 2.1 + d, "nyfiken", "lyssnar"); self.kam_till(t - 0.2, [x + 140., y - 40., 1.5], 0.9); self.brum(t + 0.35, 3, 0.5, 1.2);
        let t = self.sag(t + 1.7, "n-vad-sa-du") + 0.5; let t = self.sag(t, maste);
        self.liv(k, t, G::Hoppa, None); self.hopp_ljud(t); self.brum(t + 0.3, 4, 0.7, 1.2); self.hela(t + 0.9, 0.9);
        let t = self.sag(t + 1.8, "n-kan-du-kritan") + 0.3; self.k_svar(t - 0.1, Svar::Ja); t + 0.5
    }
    /// "Ha ha! Busiga kritan!" Kompisen skrattar i närbild, kritan vickar
    pub fn busig(&mut self, u: f64) -> f64 {
        let d = self.d("n-busiga"); self.kanner(u, u + d + 0.3, "skrattar", "neutral"); self.brum(u, 2, 0.5, 1.4);
        self.besok(u - 0.6, u + d + 1.4, [1560., 330.]); self.k_svar(u + d - 0.3, Svar::Busig); self.sag(u + 0.4, "n-busiga") + 0.4
    }
    /// "Tack, kritan!" Kompisen nickar, kritan nickar två gånger. Ger när den är klar
    pub fn tack(&mut self, t: f64) -> f64 {
        let d = self.d("n-tack"); self.besok(t, t + 2.3 + d, [1610., 420.]); let k = self.kompis.sak; self.liv(k, t + 0.3, G::Nicka, None);
        let t = self.sag(t + 0.7, "n-tack") + 0.2; self.k_svar(t, Svar::Ja); t + 1.3
    }

    // ---------- 1. introt, samma i varje film ----------
    /// Klossen snurrar in, "Hej hej!", kritan ritar bokstaven. drag_ljud: när varje drag börjar och slutar (0–1). Flyttar t till när den är klar (+ 0,2)
    pub fn intro(&mut self, drag_ljud: &[P2]) {
        self.a.k.kk.push(Kk { t: 0., p: [AV[0], AV[1], AV[2], AS], bage: 0., fall: false });
        (self.a.k.kpop, self.a.k.ksyns) = (Some(0.3), 0.3);
        self.fx(0.3, "swoosh", 0.5); self.fx(SNURR[1] - 0.12, "pop", 0.9);
        let l = self.sag(1.3, "p-hej-hej-kort") + 0.4; self.a.k.hopp.push(1.4);
        self.sag(l, "p-kritan-ritar");
        let r = [l + 0.15, l + 2.95]; self.a.rita = r;
        for [a, b] in drag_ljud { self.fx_rad(lerp(r[0], r[1], *a), "skrrrrt-lang", 3., Rad { slinga: true, langd: Some((b - a) * (r[1] - r[0])), fade: Some(0.1), ..Default::default() }); }
        let svar = r[1] + 0.4; self.fx(svar, "pling", 0.5); self.a.k.hopp.push(svar + 0.1);
        self.gnista(svar, AV[0], AV[1] - 20., 460., 350.);
        self.t = svar + 0.2;
    }
    /// Samtalet med bokstaven från t: den puffar upp, får ansikte och svarar bara med sina toner. Sedan flyger den upp i hörnet
    pub fn intro_samtal(&mut self, hej: &'static str) {
        let a = self.t - 0.1;
        self.fx(a, "pop", 0.6); self.flytta_a(a, AV, AS * 1.25, 0.45); self.a.k.hopp.push(a + 0.4);
        let mut u = self.sag_e(a + 0.6, "x-glad", 0.3);
        u = self.sag(u, hej) + 0.25;
        self.a.k.vick.push(u); u = self.sag_e(u, "x-halsar", 0.3);
        u = self.sag(u, "n-ska-vi-leka") + 0.25;
        for x in self.ja(0.55) { self.a.k.hopp.push(u + x); self.fx(u + x + 0.1, "dunk", 0.35); }
        u = self.sag_e(u, "x-ja", 0.2);
        let t = self.sag(u, "n-ja-vad-kul") + 0.1;
        self.a.ansikten.push([a + 0.3, t + 1.2]);
        self.a.vrid = t + 0.3; self.hela(t - 0.4, 1.2);
        flytta_spar(&mut self.a.k, t + 0.3, AHORN, AHS, 1., 40.); self.t = t + 1.3; self.fx(self.t - 1., "swoosh", 0.6);
    }

    /// sist: strecken i tidsordning och deras kritljud
    pub fn klar(mut self) -> Film {
        self.drag = self.s.iter().enumerate().flat_map(|(i, s)| (0..s.streck.len()).map(move |j| (i, j))).filter(|&(i, j)| self.s[i].streck[j].t[0].is_finite()).collect();
        self.drag.sort_by(|a, b| self.s[a.0].streck[a.1].t[0].total_cmp(&self.s[b.0].streck[b.1].t[0]));
        for (i, j) in self.drag.clone() {
            let [a, b] = self.s[i].streck[j].t;
            self.fxl(a, "krita-ritar/krita-ritar-1", 1.6, (b - a).min(3.4), 0.5);
            if b - a > 3.4 { self.fx_rad(a + 2.9, "krita-ritar/krita-ritar-2", 1.6, Rad { langd: Some(b - a - 2.9), fade: Some(0.3), fade_in: Some(0.5), ..Default::default() }); }
        }
        self
    }
}
pub const SNURR: P2 = [0.3, 1.45];   // klossen snurrar in ett varv

fn flytta_spar(x: &mut Spar, t: f64, [a, b, c]: [f64; 3], sd: f64, sek: f64, bage: f64) -> f64 {
    let nu = x.vid(t);
    x.kk.extend([Kk { t, p: nu, bage: 0., fall: false }, Kk { t: t + sek, p: [a, b, c, sd], bage, fall: false }]);
    t + sek
}
