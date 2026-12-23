//! Leken med klossarna, muren där kritan släpper ner den udda, discot och slutet: samma i varje bokstav.
//! `UDDA` är alltid 1 (nere till höger, som Q och W): ord 3 väntar till höger tills den udda har landat och hoppar sedan upp på den.
use crate::film::*;
use crate::tid::*;

/// instrumentalen disco-funkig: 98,35 BPM, första slaget 0,10 s, 20,76 s. Slagen k → sekunder
pub const SB: f64 = 60. / 98.35;
pub const SLAG: f64 = SB / 2.;
const fn b(k: f64) -> f64 { ((0.1 + k * SB) * 1000. + 0.5) as i64 as f64 / 1000. }
pub const GUNGA: P2 = [b(8.), b(13.)];
pub const PAUSEN: f64 = b(15.);
const HOPP: [f64; 3] = [b(17.), b(18.), b(22.)];
pub const LILA: f64 = 0.1 + 48. * SLAG;            // här tar bokstäverna över bilden
pub const BOKSTAV: f64 = b(25.);
pub const GEMEN: f64 = b(26.);
pub const HEJA: [f64; 3] = [b(28.), b(30.), b(32.)];
pub const SIST: f64 = 20.13;
const LANGD: f64 = 20.76;
const BADD: &str = "assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a";

/// Discots tider: när musiken börjar, kulan kommer ner, hoppen på hej då (musikens sekunder), kritirisen och svart
#[derive(Default)]
pub struct Disco { pub start: f64, pub kula: f64, pub hejda: Vec<f64>, pub van: [usize; 3], pub iris: [f64; 4], pub ut: P2 }

/// Leken: vilka som är med och deras repliker
pub struct Lek {
    pub ord2: usize, pub ord3: usize, pub udda: usize,
    /// när varje kloss poppar fram (s efter att leken börjat), i ordningen [ord 3, ord 2, kompisen] från vänster, och när alla är på plats
    pub inn: [f64; 3], pub klart: f64,
    pub var_ar: &'static str,                      // "Var är … nu?"
    pub tre: &'static str, pub tre_ord: [f64; 3],  // de tre orden i ett svep, och när varje ord börjar (silencedetect)
    pub udda_lat: &'static str, pub kritan: &'static str,          // den uddas duns och "Kritan släppte ner …!"
    pub fraga: &'static str, pub inte: &'static str, pub hej_da: &'static str,   // "Vilken börjar inte på …?", "… börjar på …", "Hej då, …!"
    pub alla: &'static str, pub dansar: &'static str,              // "Alla tre börjar på …!", "Titta, … dansar!"
}

impl Film {
    /// "Nu leker vi med klossarna!" Ger när klossarna får komma
    pub fn nu_leker(&mut self) -> f64 { let n = self.t + 0.3; self.sag(n, "p-nuleker").max(n + 0.6) }

    /// Från att klossarna poppar fram till muren är klar och den udda har åkt ut
    pub fn lek(&mut self, start: f64, l: &Lek) {
        let (kompis, o2, o3) = (self.kompis.sak, l.ord2, l.ord3);
        let rc = |i: usize| [610. + 350. * i as f64, golv_y(RS), 0.];
        // klossarna poppar fram, och sakerna hoppar in på sina plattor
        for (i, s) in [o3, o2, kompis].into_iter().enumerate() {
            let t0 = start + l.inn[i]; let k = &mut self.s[s].k;
            let [x, y, z] = rc(i); k.kk.push(Kk { t: 0., p: [x, y, z, RS], bage: 0., fall: false }); (k.kpop, k.ksyns) = (Some(t0), t0);
            self.s[s].pa = Some([t0 + 0.3, t0 + 1.1]);
            self.fx(t0, "duns", 0.45); self.fx(t0 + 1., "klistra", 0.8);
        }
        let mut u = start + l.klart;
        self.kam_till(u - 1., [960., 655., 1.35], 1.);
        // Titta noga: klossarna vänder ryggen till och blandas, tre byten mellan grannar. Kompisen slutar till vänster
        self.hopp(kompis, u - 0.4); u = self.sag(u - 0.3, "n-titta-noga-1") + 0.4;
        for s in [kompis, o2, o3] { self.s[s].k.vand = vec![u]; }
        self.fx(u, "swoosh", 0.4); u += VANDSEK + 0.6;
        const BYTSEK: f64 = 1.6;
        let mut rad = [o3, o2, kompis];
        for (p, q) in [(1, 2), (0, 1), (1, 2)] {
            self.flytta_k(rad[p], u, rc(q), RS, BYTSEK, 265.); self.flytta_k(rad[q], u, rc(p), RS, BYTSEK, 0.);
            for s in [rad[p], rad[q]] { self.s[s].k.spinn.push([u + 0.1, u + BYTSEK - 0.1]); }
            rad.swap(p, q);
            self.fx(u, "swoosh", 0.45); self.fx(u + BYTSEK - 0.02, "duns", 0.3); u += BYTSEK + 0.7;
        }
        // Var är den nu? Klossen vickar till två gånger i pausen, och vänder sig först
        u = self.sag(u + 0.3, l.var_ar);
        let [cx, cy, ..] = self.s[kompis].k.vid(u);
        self.kam_till(u + 0.2, [lerp(960., cx, 0.35), lerp(655., cy, 0.3), 1.42], 2.6);
        for (h, k) in [(u + 0.5, 1), (u + 1.9, 6)] { self.s[kompis].k.vick.push(h); self.brum(h, k, 0.55, 1.); }
        u += 2.8;
        self.s[kompis].k.vand.push(u); self.fx(u, "swoosh", 0.4); u += VANDSEK + 0.05;
        self.hopp(kompis, u); self.fx(u, "pling", 0.4); self.brum(u + 1.1, 3, 0.8, 1.2); u = self.sag(u + 0.1, "n-dar-ar-den") + 0.2;
        for s in [o2, o3] { self.s[s].k.vand.push(u - 0.6); }
        self.fx(u - 0.6, "swoosh", 0.3); self.hela(u - 0.2, 1.2);

        // Muren: ord 2 nere till vänster, kompisen ovanpå i en hög båge, ord 3 väntar på golvet till höger
        self.mur_tid[0] = u;
        let g = MS * 1.22; let bas = [960. - MS * 1.14 * RY.cos() / 2., golv_y(MS), 0.];
        let plats = |a: f64, b: f64| [bas[0] + a * g * RY.cos(), bas[1] - a * g * RY.sin() * RX.sin() - b * MS * RX.cos(), -a * g * RY.sin() * RX.cos() + b * MS * RX.sin()];
        let mur = [plats(0., 0.), plats(1., 0.), plats(0., 1.), plats(1., 1.)];
        let vantar = [mur[1][0] + 440., golv_y(MS), mur[1][2]];
        for (s, p, bage, dt, sek) in [(kompis, mur[2], 300., 0., 1.3), (o3, vantar, 40., 0.4, 0.8), (o2, mur[0], 40., 0.4, 0.8)] {
            let t0 = u + 0.3 + dt; self.flytta_k(s, t0, p, MS, sek, bage); self.fx(t0, "swoosh", 0.4); self.fx(t0 + sek - 0.05, "duns", 0.35);
        }
        self.s[kompis].k.topp.push([u + 1.6, f64::INFINITY]);
        let t0 = u + 1.9; self.tre(t0, l); u = self.sag(t0, l.tre) + 0.5;
        u = self.runda(u, l, mur);
        self.mur_tid[1] = u; self.t = u;
    }
    /// de tre orden: varje kloss hoppar på sitt
    fn tre(&mut self, t0: f64, l: &Lek) { for (s, dt) in [self.kompis.sak, l.ord2, l.ord3].into_iter().zip(l.tre_ord) { self.hopp(s, t0 + dt); } }

    /// Kritan släpper ner den udda i muren, Malin säger alla orden och frågar, och den udda åker ut
    fn runda(&mut self, mut u: f64, l: &Lek, mur: [[f64; 3]; 4]) -> f64 {
        let (kompis, s, o3, [x3, y3, z3]) = (self.kompis.sak, l.udda, l.ord3, mur[1]);
        const KVID: P2 = [1420., 540.];
        let kv0 = u - 0.9; u = self.sag(u - 0.2, "n-vad-gor-kritan") + 0.5; self.k_svar(u - 0.5, Svar::Hopp);
        let kd = u; let k = |t: f64, p: [f64; 3], fall: bool| Kk { t, p: [p[0], p[1], p[2], MS], bage: 0., fall };
        self.s[s].pa = Some([u - 0.46, u - 0.45]);
        let x = &mut self.s[s].k; x.ksyns = u - 0.45; x.landa.push(u);
        x.kk.extend([k(0., [x3, -300., z3], false), k(u - 0.45, [x3, -300., z3], false), k(u, [x3, y3, z3], true)]);
        self.fx(u, "duns", 1.); self.fx(u + 0.35, l.udda_lat, 1.);
        u = self.reaktion(u + 0.7, "forvanad", "neutral", 5, Some(mur[1]));
        // ord 3 hoppar upp på den udda
        self.flytta_k(o3, u, mur[3], MS, 1.2, 220.); self.fx(u, "swoosh", 0.4); self.fx(u + 1.15, "duns", 0.4);
        self.s[o3].k.landa.push(u + 1.2); self.s[o3].k.topp.push([u + 1.2, f64::INFINITY]); self.kam_till(u + 1.2, [960., 600., 1.3], 1.); u += 1.4;
        let dk = self.d(l.kritan);
        self.besok(kv0, kd + 2.6, KVID); self.besok(u - 0.2, u + dk + 1.2, KVID); self.k_svar(u + dk - 0.3, Svar::Busig); u = self.sag(u + 0.1, l.kritan) + 0.7;
        // alla ord, ett i taget: klossen nickar fram, märket tittar dit och kompisen också
        let blick0 = u - 0.5; self.stort_marke(blick0, 0.5);
        let ordning = [kompis, l.ord2, o3, s];
        for a in ordning {
            let n = self.s[a].mur; let d = self.d(n);
            self.blick_mot(a, u - 0.2, u + d + 0.8);
            self.s[a].k.fram.push([u - 0.2, u + d + if a == s { 0.5 } else { 0.3 }]); self.hopp(a, u);
            if a != s { self.a.k.hopp.push(u + 0.15); }
            if a == kompis { self.kanner(u - 0.1, u + d + 0.4, "jatteglad", "hurra"); } else { self.titta_mot(a, u - 0.2, u + d + 0.6, if a == s { "forvanad" } else { "nyfiken" }); }
            u = self.sag(u, n); self.lat(a, u + 0.05, 0.85); self.hopp(a, u + 0.1); u += 0.9;
        }
        // gissningspausen: kompisen och märket ser på en kloss i taget, och den nickar fram
        let t0 = u; u = self.sag(u, l.fraga) + PAUS;
        let steg = (u - 0.5 - t0) / 3.;
        for (i, a) in ordning[1..].iter().enumerate() {
            let ta = t0 + i as f64 * steg;
            self.blick_mot(*a, ta, ta + steg - 0.2); self.titta_mot(*a, ta, ta + steg - 0.45, "tanker"); self.s[*a].k.fram.push([ta + 0.25, ta + steg - 0.35]);
        }
        self.kam_till(u - PAUS, [960., 590., 1.42], PAUS - 0.3);
        self.a.ansikten.push([blick0 + 0.2, u - 0.5]); self.flytta_a(u - 0.5, AHORN, AHS, 0.5);
        // svaret
        self.fx(u, "pling", 0.6); self.s[s].k.fram.push([u - 0.1, u + 2.]); self.hopp(s, u + 0.05);
        u = self.e_ton(u + 0.3, &["x-nej"]) + 0.1; u = self.sag(u, l.inte) + 0.3;
        self.fx(u, l.udda_lat, 1.2); self.hopp(s, u); self.hela(u - 0.2, 1.);
        // den udda glider ut åt höger under ord 3, som hoppar till och landar på golvet
        let (ut0, ut1) = (u + 0.9, u + 3.7);
        self.s[o3].k.topp.last_mut().unwrap()[1] = ut0; self.flytta_k(o3, ut0, mur[1], MS, 2.2, 160.); self.s[o3].k.landa.push(ut0 + 2.2); self.fx(ut0 + 2.15, "duns", 0.5);
        self.s[s].k.kk.extend([k(ut0 + 0.2, [x3, y3, z3], false), k(ut0 + 1., [x3 + 440., y3, z3], false), k(ut1, [2400., y3, z3], false)]);
        self.liv(kompis, ut0 + 0.9, G::Vinka, ut1 + 0.3); self.s[kompis].k.fram.push([ut0 + 0.8, ut1 + 0.3]);
        u = self.sag(ut0 + 1.5, l.hej_da).max(ut1) + 0.2;
        for a in [kompis, l.ord2, o3] { self.hopp(a, u); }
        self.a.k.hopp.push(u + 0.1); self.fx(u, "jippi", 0.5); self.gnista(u, 960., 590., 500., 360.);
        self.reaktion(u + 1.2, "jatteglad", "hurra", 2, None) + 0.1
    }
    /// kompisen i närbild på sin kloss
    fn reaktion(&mut self, t0: f64, ansikte: &'static str, pose: &'static str, ljud: usize, mot: Option<[f64; 3]>) -> f64 {
        let k = self.kompis.sak; let [x, y, ..] = self.s[k].k.vid(t0 + 0.6);
        let [cx, cy] = mot.map_or([x, y], |m| [lerp(x, m[0], 0.3), lerp(y, m[1], 0.3)]);
        self.kam_till(t0, [cx, cy, 1.9], 0.6);
        self.kanner(t0 + 0.4, t0 + 1.9, ansikte, pose); self.hopp(k, t0 + 0.55); self.brum(t0 + 0.55, ljud, 0.9, 1.7);
        self.hela(t0 + 1.9, 0.8);
        t0 + 2.7
    }
    fn titta_mot(&mut self, a: usize, t0: f64, t1: f64, ansikte: &'static str) {
        let (e, m) = (self.s[self.kompis.sak].k.vid(t0), self.s[a].k.vid(t0)); let (dx, dy) = (m[0] - e[0], m[1] - e[1]);
        let g = G::Titta(ansikte, if dx.abs() > 60. { dx.signum() } else { 0. }, if dy > 60. { -1. } else if dy < -60. { 1. } else { 0. });
        self.liv(self.kompis.sak, t0, g, t1);
    }
    fn blick_mot(&mut self, a: usize, t0: f64, t1: f64) {
        let [x, y, ..] = self.s[a].k.vid(t0); let (dx, dy) = (x - (960. + (AHORN[0] - 960.) / 1.3), y - (600. + (AHORN[1] - 540.) / 1.3)); let h = dx.hypot(dy);
        self.a.blick.push([t0, t1, dx / h, dy / h]);
    }

    /// Alla tre på rad, "Nu ska vi dansa!", discot på instrumentalen, bokstäverna i lila, hej då och kritirisen
    pub fn disco(&mut self, l: &Lek) {
        let (kompis, lb, c1) = (self.kompis.sak, l.ord2, l.ord3);
        let mut t = self.t;
        (self.s[kompis].k.slut_vrid, self.s[lb].k.slut_vrid, self.s[c1].k.slut_vrid) = (0.3, -0.16, 0.38);
        const SS: f64 = 290.;
        self.flytta_k(lb, t, [585., golv_y(SS), 0.], SS, 0.8, 0.); self.flytta_k(c1, t, [1335., golv_y(SS), 0.], SS, 0.8, 0.); self.fx(t, "swoosh", 0.6);
        self.flytta_k(kompis, t + 0.8, [960., golv_y(SS), 0.], SS, 0.9, 230.); self.s[kompis].k.topp.last_mut().unwrap()[1] = t + 0.8; self.s[kompis].k.landa.push(t + 1.7);
        self.fx(t + 0.8, "swoosh", 0.5); self.fx(t + 1.68, "duns", 0.4); t += 1.9;
        self.kam_till(t, [960., 600., 1.12], 1.6);
        self.tre(t, l); t = self.sag(t, l.tre) + 0.3;
        let d = self.d(l.alla); self.a.k.hopp.extend([t + 0.2, t + d - 1.]); t = self.sag(t, l.alla) + 0.4;
        let raden = [lb, kompis, c1];
        for s in raden { self.hopp(s, t); }
        self.hela(t, 1.2);
        self.disco.kula = t + 0.2; let lekslut = t + 0.3;
        self.fx(t + 1., "disco-skimmer/disco-skimmer-1", 0.7); t = self.sag(t + 0.3, "p-nu-dansar") + 0.1;
        let md = t + 0.25; self.disco.start = md; self.disco.van = raden;
        let (sang, slag) = (|x: f64| md + x, |k: f64| md + 0.1 + k * SLAG);

        // raden glider isär, kompisen hoppar ur sin kloss och dansar mitt på golvet, klossarna bygger ett torn och sedan en pyramid
        const PS: f64 = 230.; const G_: f64 = PS * 1.3;
        let torn = |x: f64, k: f64| [x, golv_y(PS) - k * PS * RX.cos(), k * PS * RX.sin()];
        let pp = |a: f64, b: f64| [960. + (a - 1.) * G_ * RY.cos(), golv_y(PS) - a * G_ * RY.sin() * RX.sin() - b * PS * RX.cos(), -a * G_ * RY.sin() * RX.cos() + b * PS * RX.sin()];
        const LX: f64 = 330.; const RX0: f64 = 1400.;
        for (s, x, bg) in [(lb, LX, 0.), (kompis, RX0, 330.), (c1, 1700., 0.)] { self.s[s].k.slut_av = Some([slag(1.), slag(1.) + 0.9]); self.flytta_k(s, slag(1.), torn(x, 0.), PS, 0.9, bg); }
        self.fx(slag(1.), "swoosh", 0.5);
        let (ur, inn) = ([slag(0.), slag(1.)], [sang(HOPP[1]) - 0.6, sang(HOPP[1])]);
        let nu = self.s[kompis].plats(ur[0]); self.s[kompis].av = Some([ur[0], ur[1], inn[0], inn[1]]); self.s[kompis].kf.extend([(ur[0] - 0.01, nu), (ur[0], [960., 694., 1.15])]);
        self.fxl(ur[0] - 0.1, "nalle-hopp", 0.7, 1.4, 0.4); self.brum_fade(ur[0], 2, 0.9, 0.7, 0.25);
        self.liv(kompis, ur[1], G::Dansa, inn[0] - 0.2); self.kam_till(slag(4.), [960., 620., 1.15], 2.4); self.hela(sang(b(7.)), 0.5);
        self.sag(ur[1] + 0.1, l.dansar);
        let snurr = |f: &mut Film, s: usize, t0: f64, mal: [f64; 3]| { f.flytta_k(s, t0, mal, PS, 0.9, if s == c1 { 240. } else { 130. }); f.s[s].k.spinn.push([t0, t0 + 0.9]); f.s[s].k.landa.push(t0 + 0.9); };
        let t0 = slag(10.) - 0.45; snurr(self, c1, t0, torn(RX0, 1.)); self.lat(c1, t0 + 0.15, 0.85); self.fx(t0 + 0.9, "duns", 0.35);
        let [a, e] = GUNGA.map(sang); self.kam_till(a, [960., 690., 1.5], 0.8); self.hela(e - 0.3, 0.8);
        self.gnista(a + 1.2, 960., 640., 300., 250.); self.gnista(e - 0.9, 960., 640., 300., 250.);
        snurr(self, lb, sang(PAUSEN) - 1., torn(LX, 0.)); snurr(self, c1, sang(PAUSEN), torn(RX0, 1.));
        for s in [lb, c1] { self.hopp(s, sang(HOPP[0]) - 0.2); }
        self.fxl(inn[0] - 0.1, "nalle-hopp", 0.6, 1.4, 0.4); self.fx(inn[1], "klistra", 0.8); self.hopp(kompis, inn[1]); self.hopp(c1, inn[1]);
        for (j, s) in [lb, c1, kompis].into_iter().enumerate() {
            let t0 = sang(HOPP[2]) - 0.9 - (2 - j) as f64 * 2. * SLAG - if j < 2 { 0.15 } else { 0. };
            if s == kompis {   // rakt upp, över, ner: en båge nuddade discokulan
                let (m, [x0, _, z0]) = (pp(1., 1.), torn(RX0, 0.));
                self.flytta_k(s, t0, [x0, 400., z0], PS, 0.3, 0.); self.flytta_k(s, t0 + 0.3, [m[0], 400., m[2]], PS, 0.35, 0.); self.flytta_k(s, t0 + 0.65, m, PS, 0.25, 0.);
            } else { self.flytta_k(s, t0, pp(0.5 + j as f64, 0.), PS, 0.9, 110. * (j + 1) as f64); }
            self.s[s].k.landa.push(t0 + 0.9); self.fx(t0, "swoosh", 0.3); self.fx(t0 + 0.88, "duns", 0.4);
        }
        self.fxl(sang(HOPP[2]) - 0.8, "nalle-hopp", 0.5, 1.4, 0.4);
        let [x, y, _] = pp(1., 1.); self.gnista(sang(HOPP[2]) + 0.1, x, y, 200., 150.); self.fx(sang(HOPP[2]) + 0.1, "pling", 0.4);
        self.hopp(kompis, sang(HOPP[2] + 2. * SLAG) - 0.2);
        self.kam_till(sang(HOPP[2]) + 0.4, [960., 640., 1.18], 2.2); self.hela(sang(48. * SLAG), 0.6);
        for k in [0., 8., 24., 38.] { self.gnista(slag(k), 960., 150., 210., 110.); }
        let (e0, e1) = (sang(b(8.)) - 0.7, sang(HEJA[2]) + 0.9);
        self.stort_marke(e0, 0.45); self.a.ansikten.push([e0 + 0.25, e1]); self.flytta_a(e1, AHORN, AHS, 0.5);
        for x in [b(8.), b(16.), HEJA[0], HEJA[1], HEJA[2]] { self.a.k.hopp.push(sang(x) - 0.1); }
        for s in [lb, c1] { self.liv(s, slag(0.), G::Gunga, slag(((HEJA[2] + 1.) / SLAG).ceil())); }

        // slutet: hej då, märket svarar, kritirisen och svart
        let a = self.sag(sang(LANGD) + 0.1, "p-hej-da-slut"); let u = self.sag(a + 0.1, "x-hejda") + 0.3;
        for m in self.toner("x-hejda").unwrap_or([[0.05, 0.5], [0.7, 1.2]]) { self.a.mun.push(m.map(|x| a + 0.1 + x)); self.disco.hejda.push(a + m[0] + 0.14 - md); }
        self.fx(u + 0.1, "jippi", 0.4);
        let t = u + 1.; self.disco.iris = [t, t + 1.1, t + 1.45, t + 1.95]; self.disco.ut = [t + 1.95, t + 2.35]; self.slut = t + 2.35;
        // ett spår från introt genom leken, instrumentalen i discot, och bädden lågt under hej då
        let m = |t, vol, langd, fade, fade_in, slinga, fil: &str| Rad { t, fil: fil.into(), vol, langd: Some(langd), fade: Some(fade), fade_in, slinga };
        let t0 = md + LANGD - 0.6;
        self.ljud.extend([m(0., 0.52, lekslut, 1.8, None, true, BADD), m(md, 0.55, LANGD, 0.6, Some(0.12), false, "assets/ljud/musik/disco-funkig.m4a"), m(t0, 0.3, self.slut - t0, 2.2, Some(1.), true, BADD)]);
        self.fx(sang(GEMEN), "pop", 0.35);
    }
}
