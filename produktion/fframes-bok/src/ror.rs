//! Standardrörelserna ur verktyg/rigg-motor.js, samma tal som i JS: ROR (klappa, hoppa, ga, dansa …), delrörelserna
//! (gråta, sätta sig, lägga sig, trappa, stege, borsta, hålla, äta, plocka, klä), ARMROR, STUNDER och filmHjalp.
//!
//! ```ignore
//! let m = Ror::ny(&rigg, "kaninen-kanel");
//! let (f, p) = m.ror("klappa", t)?;          // som ROR.klappa(t); "ata-bulle", "kla-troja", "plocka" …
//! let (f, p) = m.rorelse("dansa", t)?;       // som rorelse(): uttryckets armar neutrala + liv
//! let (f, p) = m.stund("blyg", tl, None)?;   // STUNDER.blyg(tl)
//! let (f, p) = m.vinka(&f, &p, tl, 1.0, 1);  // ARMROR.vinka
//! ```
//!
//! Figurens RORELSE står inte i figurer/<mapp>.json och finns därför i Tal::figur (ändra där när uttryck.html ändras;
//! tests/ror.rs jämför med JS). ARMROR, ata, halla och plocka behöver HAND i JSON.
use crate::rigg::{Ansikte, Pose, Rigg, StegTal, kl, liv, mix, mix2, mjuk, puls};
use serde_json::{Value, json};
use std::f64::consts::PI;

pub type Fp = (Ansikte, Pose);

/// RORELSE.svans: vilsvansen ur t (Ingen = null)
#[derive(Clone, Copy, PartialEq)]
pub enum Svans { Std, Ingen, Noll, Vick, Odla }
/// RORELSE.hoppArm: armarna i luften ur l 0–1
#[derive(Clone, Copy)]
pub enum HoppArm { Std, Upp32, Lite4 }
#[derive(Clone, Copy)]
pub struct Hopp { pub h: f64, pub sy: f64, pub sx: f64, pub fot: f64, pub tryck: [f64; 2], pub ora: [f64; 2], pub vy: bool }
/// RORELSE.lagga (pose och vinkel)
#[derive(Clone, Copy)]
pub struct Lagga { pub armar: [f64; 2], pub klapp: f64, pub upp: f64, pub oron: [f64; 2], pub vinkel: f64, pub fram_hand_y: Option<([f64; 2], f64, f64)> }
/// RORELSE.flaxa
#[derive(Clone, Copy)]
pub struct Flaxa { pub h: f64, pub gung: f64, pub takt: f64, pub arm: [f64; 2], pub tryck: f64, pub fot: f64, pub ora: f64, pub ora_slag: f64, pub svans: f64, pub titt: f64, pub vinge: bool, pub surr: f64 }

/// Figurens inställningar: RORELSE (det som saknas = RORELSE0 och KROPPROR0) och några få andra tal ur uttryck.html
#[derive(Clone, Copy)]
pub struct Tal {
    pub svans: Svans, pub svans_nyckel: &'static str, /** None = 'vila' */ pub svans_gang: Option<f64>, pub svans_dans: f64,
    pub oron: bool, pub steg_luta: f64, pub boj: bool, pub hopp_arm: HoppArm, pub hopp: Hopp, /** dansArmar 26 ± 26 */ pub dans26: bool,
    /** RORELSE.kant [v, dv, in, din, ner], annars KLAPP */ pub kant: Option<[f64; 5]>, /** RORELSE.klappStart [v, in, ner] */ pub klapp_start: Option<[f64; 3]>,
    /** KLAPPTYP 'kant' */ pub kantklapp: bool, /** blandaPose med gom (Kanel) */ pub gom: bool, /** TANDMUN.antal */ pub tander: usize,
    pub lagga: Lagga, /** RORELSE.lagga.kropp */ pub kropp: [f64; 4], /** trappa [h, djup, takt] */ pub trappa: [f64; 3], pub stege_r: f64,
    /** PLOCKA(): sakens x */ pub plocka_x: f64, pub flaxa: Flaxa,
}

impl Default for Tal {
    fn default() -> Self {
        Self {
            svans: Svans::Std, svans_nyckel: "svans", svans_gang: Some(8.), svans_dans: 8., oron: true, steg_luta: 4., boj: false,
            hopp_arm: HoppArm::Std, hopp: Hopp { h: 220., sy: 0.1, sx: -0.075, fot: -30., tryck: [0.12, 0.1], ora: [25., 0.9], vy: true },
            dans26: false, kant: None, klapp_start: None, kantklapp: false, gom: false, tander: 4,
            lagga: Lagga { armar: [-30., -30.], klapp: 80., upp: -0.5, oron: [10., 10.], vinkel: -78., fram_hand_y: None },
            kropp: [512., 506., 290., 326.], trappa: [90., 340., 1.2], stege_r: 121., plocka_x: 180.,
            flaxa: Flaxa { h: 130., gung: 7., takt: 3.5, arm: [-6., 22.], tryck: 10., fot: -24., ora: 5., ora_slag: 1.5, svans: 0., titt: -3., vinge: false, surr: 8. },
        }
    }
}

impl Tal {
    /// Talen ur figurens uttryck.html (RORELSE och det som hör till). Okänd figur = motorns standard.
    pub fn figur(mapp: &str) -> Self {
        let d = Self { boj: true, ..Self::default() };
        // de första v2-figurerna: samma dans, hopparmar och kantklapp
        let kompis = Self { svans_gang: None, svans_dans: 14., dans26: true, hopp_arm: HoppArm::Upp32, kant: Some([-95., 26., 40., 16., 0.]), ..d };
        let utan = Self { svans: Svans::Ingen, oron: false, ..d };
        let citron = Self { hopp_arm: HoppArm::Lite4, ..utan };
        let doktor = Self { hopp: Hopp { h: 160., sy: 0.075, sx: -0.0625, fot: -24., tryck: [0.1, 0.08], ora: [25., 0.9], vy: false }, ..utan };
        let ora = |a, b| Hopp { ora: [a, b], ..d.hopp };
        let katt = Self { svans_gang: None, hopp_arm: HoppArm::Upp32, kant: Some([-130., 20., 70., 20., 0.]), ..d };
        let kropp = |t: Self, klapp, kropp, djup, stege_r| Self { lagga: Lagga { klapp, ..t.lagga }, kropp, trappa: [90., djup, 1.2], stege_r, ..t };
        match mapp {
            "algen-ella" => Self {
                svans: Svans::Noll, hopp: ora(12., 0.5), kropp: [511., 525., 268., 300.], trappa: [125., 312., 1.1],
                lagga: Lagga { armar: [0., -84.], klapp: 78., upp: -0.3, oron: [-14., 6.], vinkel: -90., fram_hand_y: Some(([0., 1.], 1., -6.)) }, ..d
            },
            "alligatorn-allie" => Self { oron: false, tander: 8, ..d },
            "alpackan-alma" | "lammet-ludde" => kropp(kompis, 115., [508., 506., 289., 325.], 354., 146.),
            "ankan-agda" => Self { steg_luta: 7., flaxa: Flaxa { h: 50., gung: 5., takt: 4., arm: [-4., 24.], fot: -20., ora: 0., ora_slag: 0., svans: 8., titt: -4., ..d.flaxa }, ..kompis },
            "asnan-ake" | "odlan-orjan" | "pandan-pim" | "quokkan-quinn" | "tvattbjornen-tilda" => Self { hopp: ora(12., 0.5), ..d },
            "bjornen-bulle" => Self { plocka_x: 215., klapp_start: Some([-95., 40., 0.]), ..kropp(Self { kant: Some([-135., 20., 170., 45., 0.]), ..kompis }, 80., [512., 522., 279., 304.], 342., 150.) },
            "igelkotten-igge" => Self { kant: Some([-135., 20., 170., 45., 0.]), klapp_start: Some([-95., 40., 0.]), ..kompis },
            "citronen-cilla" | "clownen-kalle" | "jordgubben-jossan" | "ormen-olle" => citron,
            "yllenystanet" => Self { svans: Svans::Std, ..citron },
            "dinon-bla" => Self { hopp: ora(8., 0.35), svans_gang: Some(4.), svans_dans: 4., ..d },
            "dinon-disa" => Self { oron: false, svans_gang: Some(6.), svans_dans: 6., ..d },
            "dinon-rod" => Self { hopp: ora(8., 0.35), svans_gang: Some(6.), svans_dans: 6., ..d },
            "dinon-tuta" => Self { hopp: ora(12., 0.5), svans_gang: Some(6.), svans_dans: 6., ..d },
            "doktorn-a" => Self { boj: false, steg_luta: 1.2, ..doktor },
            "doktorn-b" | "mamma-mor" => doktor,
            "farfar-katt" | "farmor-katt" | "katten-kaj" => katt,
            "fjarilen-fia" => Self::default(),
            "grisen-greta" => Self { svans: Svans::Vick, ..d },
            "grodan-gurra" | "humlan-humle" => kompis,
            "kycklingen-pip" => Self { flaxa: Flaxa { h: 42., gung: 5., takt: 4.5, arm: [-4., 26.], fot: -18., ora: 6., ora_slag: 2.5, titt: -4., ..d.flaxa }, ..kompis },
            "hasten-hulda" | "hunden-hugo" => kropp(kompis, 60., [510., 520., 288., 314.], 344., 132.),
            "kaninen-kanel" => Self { gom: true, ..kropp(Self { kant: Some([-160., 22., 192., 66., 0.]), ..kompis }, 80., [506., 512., 273., 316.], 332., 155.) },
            "lejonet-lage" => Self { oron: false, kant: Some([-160., 22., 192., 66., 0.]), ..kompis },
            "leoparden-lova" => Self { svans_gang: Some(14.), ..kropp(kompis, 80., [510., 506., 286., 323.], 356., 140.) },
            "musen-mille" => Self { svans_gang: Some(14.), kant: Some([-120., 34., 178., 120., 0.]), ..kompis },
            "nyckelpigan-nicke" => Self { svans_nyckel: "vick", svans_gang: Some(14.), svans_dans: 14.,
                flaxa: Flaxa { h: 110., takt: 3., arm: [-12., 4.], ora_slag: 2., titt: -4., vinge: true, ..d.flaxa }, ..d },
            "odlan" | "taxen" => Self { svans: Svans::Odla, ..d },
            "pojken-olle" => utan,
            "salen-selma" => Self { kantklapp: true, ..kropp(d, 80., [512., 553., 323., 367.], 348., 145.) },
            "valen-vilma" => Self { kantklapp: true, ..kropp(d, 80., [512., 540., 290., 360.], 348., 145.) },
            "wapitin-wille" => Self { kantklapp: true, ..kropp(d, 80., [507., 530., 280., 305.], 348., 145.) },
            "ugglan-ulla" => Self { svans: Svans::Ingen, ..kropp(d, 80., [508., 506., 290., 326.], 340., 121.) },
            "zebran-zebbe" => kropp(d, 80., [508., 468., 288., 361.], 348., 145.),
            _ => d,
        }
    }
}

/// Figurens egna rörelser (dess ROR ersätter motorns): porteras inte, ror() ger None
pub fn egen(mapp: &str, namn: &str) -> bool {
    match mapp {
        "algen-ella" => !matches!(namn, "ga" | "dansa"),   // medSvans lägger svansen ovanpå allt utom gången och dansen
        "citronen-cilla" | "clownen-kalle" | "jordgubben-jossan" | "ormen-olle" | "yllenystanet" => namn == "dansa",
        "humlan-humle" => matches!(namn, "hoppa" | "dansa"),
        "musen-mille" => matches!(namn, "dansa" | "klappaKant"),
        "dinon-bla" | "dinon-disa" | "dinon-rod" => matches!(namn, "hoppa" | "dansa"),
        "dinon-tuta" => matches!(namn, "hoppa" | "dansa" | "ga"),
        "doktorn-a" | "doktorn-b" => namn == "klappa",
        "fjarilen-fia" => true,
        "odlan" | "taxen" => matches!(namn, "klappa" | "hoppa" | "ga" | "dansa"),
        "ugglan-ulla" => namn == "flaxa",
        _ => false,
    }
}

/// Armbilden i mått (ARMROR.geo)
struct Geo { px: f64, py: f64, l: f64, vila: f64, s: f64 }
/// plockaDel:s o: fri [x, y, v] där saken ligger, hand 0/1, boj = böjposen {luta, boj, strack, bred, armar}, fram = från bordet, lyft
pub struct Plock { pub fri: [f64; 3], pub hand: usize, pub boj: Value, pub fram: bool, pub lyft: f64 }
struct Vag { armar: f64, fram: f64, klapp: f64, arm_y: f64, grepp: f64 }

fn tal(v: &Value) -> f64 { v.as_f64().unwrap_or(0.) }
fn par(v: &Value) -> [f64; 2] { [tal(&v[0]), tal(&v[1])] }
fn e(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }
fn k01(x: f64) -> f64 { kl(0., 1., x) }
fn halv_sin(x: f64) -> f64 { (PI * k01(x)).sin() }
fn satt_x(m: &mut serde_json::Map<String, Value>, k: &str, v: Value) { m.insert(k.to_string(), v); }
fn arr(i: usize, v: f64) -> [f64; 2] { if i == 1 { [0., v] } else { [v, 0.] } }
fn io(tl: f64, d: f64, a: f64, b: f64) -> f64 { mjuk(tl / a) * mjuk((d - tl) / b) }

/// En figurs rörelser: riggen, talen och mappnamnet
pub struct Ror<'a> { pub r: &'a Rigg, pub o: Tal, mapp: &'a str }

impl<'a> Ror<'a> {
    pub fn ny(r: &'a Rigg, mapp: &'a str) -> Self { Self { r, o: Tal::figur(mapp), mapp } }

    /// ROR[namn](t). Saker och kläder i namnet: ata-mugg | ata-sked | ata-bulle, kla-mossa | kla-troja | kla-stovlar, halla-…,
    /// plocka | plocka-bord. None: okänd rörelse, figuren saknar det den behöver eller har en egen (se egen()).
    pub fn ror(&self, namn: &str, t: f64) -> Option<Fp> {
        if egen(self.mapp, namn) { return None; }
        self.motor(namn, t)
    }
    /// rorelse(namn, t): uttryckets armar räknas inte, och figuren andas (liv)
    pub fn rorelse(&self, namn: &str, t: f64) -> Option<Fp> {
        let (mut f, p) = self.ror(namn, t)?;
        f.armar = self.r.neutral().armar;
        let p = liv(&f, &p, t);
        Some((f, p))
    }
    /// Motorns egen rörelse med figurens tal, också när figuren har en egen med samma namn
    pub fn motor(&self, namn: &str, t: f64) -> Option<Fp> {
        let har = |t: &str, n: &str| !self.r.d[t][n].is_null();
        let hand = |n: &str| !self.r.d["HAND"][n].is_null();
        Some(match namn {
            "klappa" => if self.o.kantklapp { self.klappa_kant(t) } else { self.klappa_ny(t) },
            "klappaKant" => self.klappa_kant(t),
            "hoppa" => self.hoppa(t),
            "ga" => self.ga(t),
            "dansa" => self.dansa(t),
            "sova" if har("POSER", "sover") => self.sova(t),
            "ligga" if har("POSER", "liggMage") => self.ligga(t),
            "skaka" => { let (f, p) = self.skaka_huvud(&self.bl("neutral", "ledsen", 0.7), &self.p0(), t % 3.4, 2.6, 2.5); (self.blinka(f, t), p) }
            "nicka" => { let (f, p) = self.nicka(&self.param("glad"), &self.p0(), t % 2.4, 1.6, 2.); (self.blinka(f, t), p) }
            "ledsen" => self.stilla_efter(t, 3.6, 3., |u| self.ledsen_del(u, 3.), true),
            "arg" => self.stilla_efter(t, 3.6, 3., |u| self.arg_del(u, 3.), true),
            "mumsa" if har("UTTRYCK", "mums") => self.stilla_efter(t, 2.8, 2.4, |u| self.mums_del(u, 2.4), true),
            "skratta" if har("UTTRYCK", "skrattar") => self.skratt_del(t),
            "usch" if har("UTTRYCK", "usch") => self.stilla_efter(t, 3., 2.4, |u| self.usch_del(u, 2.4), false),
            "grata" if har("UTTRYCK", "gratar") => { let (f, p) = self.grat_del(t); (self.blinka(f, t), p) }
            "stolt" if har("UTTRYCK", "stolt") && har("POSER", "stolt") => self.stilla_efter(t, 3.6, 3., |u| self.stolt_del(u, 3.), true),
            "satta" => self.satta_slinga(t),
            "lagga" => self.lagga_slinga(t, true),
            "laggaVila" => self.lagga_slinga(t, false),
            "trappa" => self.trappa_slinga(t),
            "klattra" => self.stege_slinga(t),
            "flaxa" => self.flaxa(t),
            "borsta" => self.borsta(t),
            "halla" | "halla-mugg" | "halla-sked" | "halla-bulle" => self.halla(t),
            "ata" | "ata-mugg" if hand("fram") => self.ata_slinga(t, "dricka", 12., -60.),
            "ata-sked" if hand("fram") => self.ata_slinga(t, "sked", 80., 0.),
            "ata-bulle" if hand("fram") => self.ata_slinga(t, "bit", 0., 0.),
            "plocka" if hand("golv") => self.plocka_slinga(t, &Plock { fri: [self.o.plocka_x, self.r.fotter, 0.], hand: 0, boj: self.r.d["HAND"]["golv"].clone(), fram: false, lyft: 0. }),
            "plocka-bord" if hand("bord") => self.plocka_slinga(t, &Plock { fri: [400., 700., 0.], hand: 0, boj: self.r.d["HAND"]["bord"].clone(), fram: true, lyft: -60. }),
            "kla" | "kla-mossa" => self.kla_slinga(t, "mossa"),
            "kla-troja" => self.kla_slinga(t, "troja"),
            "kla-stovlar" => self.kla_slinga(t, "stovlar"),
            _ => return None,
        })
    }

    // ---------- hjälpare ----------
    fn param(&self, n: &str) -> Ansikte { self.r.uttryck(n) }
    fn bl(&self, a: &str, b: &str, k: f64) -> Ansikte { self.r.blanda(&self.param(a), &self.param(b), k) }
    fn bln(&self, f: &Ansikte, b: &str, k: f64) -> Ansikte { self.r.blanda(f, &self.param(b), k) }
    fn p0(&self) -> Pose { self.r.pose0() }
    /// blandaPose
    fn bp(&self, a: &Pose, b: &Pose, k: f64) -> Pose { if self.o.gom { self.r.blanda_pose(a, b, k) } else { self.r.blanda_rak(a, b, k) } }
    /// blandaPose('neutral', namn, k)
    fn bpn(&self, namn: &str, k: f64) -> Pose { self.bp(&self.r.pose("neutral"), &self.r.pose(namn), k) }
    fn blinka(&self, f: Ansikte, t: f64) -> Ansikte { self.r.blinka(&f, t) }
    fn svans_t(&self, t: f64) -> f64 {
        match self.o.svans {
            Svans::Std => (t * 3.).sin() * 3.,
            Svans::Ingen | Svans::Noll => 0.,
            Svans::Vick => (t * 3.).sin() * 4. + if t % 3.2 > 2.5 && t % 3.2 < 3.1 { ((t % 3.2 - 2.5) / 0.6 * 6. * PI).sin() * 14. } else { 0. },
            Svans::Odla => 4. * (t * 2.1).sin(),
        }
    }
    /// svansen(o, v), oronen(o, v), bojen(o, v)
    fn svansen(&self, p: &mut Pose, v: f64) {
        if self.o.svans == Svans::Ingen { return; }
        if self.o.svans_nyckel == "svans" { p.svans = v; } else { satt_x(&mut p.ovrigt, self.o.svans_nyckel, json!(v)); }
    }
    fn oronen(&self, p: &mut Pose, v: [f64; 2]) { if self.o.oron { p.oron = v; } }
    fn bojen(&self, p: &mut Pose, v: f64) { if self.o.boj { p.boj = v; } }
    /// loopen som visar en stund och sedan står stilla (kanslorRorelser)
    fn stilla_efter(&self, t: f64, langd: f64, d: f64, del: impl Fn(f64) -> Fp, blink: bool) -> Fp {
        let u = t % langd;
        let (f, p) = if u < d { del(u) } else { (self.param("neutral"), self.p0()) };
        (if blink { self.blinka(f, t) } else { f }, p)
    }

    // ---------- standardrörelserna (rorelser()) ----------
    fn klappa_ny(&self, t: f64) -> Fp {
        let (k, kn) = (&self.r.d["KLAPP"], &self.r.d["KLAPPNY"]);
        let [kv, kin, kner] = self.o.klapp_start.unwrap_or([tal(&k["v"]), tal(&k["in"]), tal(&k["ner"])]);
        let tt = t % 3.;
        let in_ = mjuk(tt / 0.4) * mjuk((3. - tt) / 0.4);
        let mot = mjuk((tt - 0.4) / 0.35) * mjuk((2.6 - tt) / 0.35);
        let c = if tt > 0.75 && tt < 2.25 { (PI * (tt - 0.75) / 0.5).cos().abs() } else { 1. };
        let tc = 1. + 0.5 * ((tt - 1.) / 0.5).floor();
        let gl = (tt - tc) / 0.25;
        let a = mix2(par(&kn["kontakt"]), par(&kn["oppen"]), c);
        let v = mix(kv, a[0], mot);
        let smack = in_ * mot * (1. - c).powi(4);
        let mut p = self.p0();
        p.fram = [in_, in_]; p.hand = 1.; p.armar = [v * in_, v * in_]; p.klapp = in_ * mix(kin, a[1], mot);
        p.arm_y = in_ * mix(kner, tal(&kn["y"]), mot); p.gnista = if tt >= 1. && tc <= 2. && gl < 1. { gl } else { 0. };
        p.strack = -0.025 * smack; p.bred = 0.02 * smack; p.lyft = 6. * smack;
        self.oronen(&mut p, [4. * smack, 4. * smack]); self.svansen(&mut p, self.svans_t(t));
        (self.blinka(self.bl("glad", "jatteglad", in_), t), p)
    }
    fn klappa_kant(&self, t: f64) -> Fp {
        let k = &self.r.d["KLAPP"];
        let [kv, dv, kin, din, ner] = self.o.kant.unwrap_or_else(|| ["v", "dv", "in", "din", "ner"].map(|n| tal(&k[n])));
        let tt = t % 3.;
        let in_ = mjuk(tt / 0.4) * mjuk((3. - tt) / 0.4);
        let c = 1. - (1. - (PI * (tt - 0.4) / 0.36).sin().abs()) * mjuk((tt - 0.4) / 0.15) * mjuk((2.6 - tt) / 0.15);
        let smack = in_ * (1. - c).powi(4);
        let v = kv + dv * c;
        let mut p = self.p0();
        p.fram = [in_, in_]; p.armar = [v * in_, v * in_]; p.klapp = in_ * (kin - din * c); p.arm_y = in_ * ner;
        p.strack = -0.025 * smack; p.bred = 0.02 * smack; p.lyft = 6. * smack;
        self.oronen(&mut p, [4. * smack, 4. * smack]); self.svansen(&mut p, self.svans_t(t));
        (self.blinka(self.bl("glad", "jatteglad", in_), t), p)
    }
    fn hoppa(&self, t: f64) -> Fp {
        let (h, k) = (self.o.hopp, t % 2.4);
        let (mut lyft, mut vy, mut fot, mut glad) = (0., 0., 0., 0.);
        let (sy, sx, arm) = if k > 0.35 && k < 1.35 {
            let l = k - 0.35;
            let kant = mjuk(l / 0.1) * mjuk((1. - l) / 0.1);
            let fart = (1. - 2. * l).abs() * kant;
            lyft = -4. * h.h * l * (1. - l);
            if h.vy { vy = -4. * h.h * (1. - 2. * l) / 30. * kant; }
            fot = h.fot * kant; glad = kant;
            let a = match self.o.hopp_arm { HoppArm::Std => 16. * (PI * l).sin(), HoppArm::Upp32 => 32., HoppArm::Lite4 => 4. * (PI * l).sin() };
            (h.sy * fart, h.sx * fart, a * kant)
        } else {
            let tryck = if k <= 0.35 { (k / 0.35 * PI).sin() } else { halv_sin((k - 1.35) / 0.3) };
            (-h.tryck[0] * tryck, h.tryck[1] * tryck, -12. * tryck)
        };
        let ora = kl(-h.ora[0], h.ora[0], vy * h.ora[1]);
        let mut p = self.p0();
        p.lyft = lyft; p.strack = sy; p.bred = sx; p.armar = [arm, arm]; p.ben_y = [fot, fot];
        if h.vy { self.oronen(&mut p, [ora, ora]); }
        self.svansen(&mut p, self.svans_t(t));
        (self.blinka(self.bl("glad", "jatteglad", glad), t), p)
    }
    /// steg(t, amp, rikt, fl)
    fn steg(&self, t: f64, amp: f64, rikt: f64, fl: f64) -> Fp {
        let (f, mut p) = self.r.steg(t, amp, rikt, fl, &StegTal { luta: self.o.steg_luta, boj: self.o.boj });
        if !self.o.oron { p.oron = self.p0().oron; }
        (f, p)
    }
    fn ga(&self, t: f64) -> Fp {
        let (tt, w) = (t % 8., PI / 4.);
        let u = w * tt;
        let k = (u / PI + 0.5).floor();
        let fart = u.cos();
        let vag = (2. * k + (if k % 2. != 0. { -1. } else { 1. }) * u.sin()) / w;
        let c = (0.5 * tt + 0.5 * (PI / 2.) * vag) * 2.5 / 2.4;
        let amp = (fart.abs() * 1.6).min(1.);
        let (f, mut p) = self.steg(c, amp, kl(-1., 1., fart * 1.6), (tt * 1.5 * PI).sin());
        let sv = match self.o.svans_gang { None => self.svans_t(t), Some(g) => g * (c * 2.4 * PI).sin() * amp };
        p.x = 520. * u.sin();
        self.svansen(&mut p, sv);
        (self.blinka(f, t), p)
    }
    fn sova(&self, t: f64) -> Fp {
        let a = (1. - (2. * PI * t / 4.).cos()) / 2.;
        let mut p = self.bpn("sover", 1.);
        p.strack = -0.03 + 0.02 * a; p.bred = 0.04 + 0.012 * a; p.oron = [10. - 3. * a, 10. - 3. * a]; p.upp = -0.6 + 0.08 * a;
        (self.param("sover"), p)
    }
    fn ligga(&self, t: f64) -> Fp {
        let a = (1. - (2. * PI * t / 4.).cos()) / 2.;
        let mut p = self.bpn("liggMage", 1.);
        p.strack = -0.3 + 0.02 * a; p.bred = 0.18 + 0.015 * a;
        (self.param("sover"), p)
    }
    fn dansa(&self, t: f64) -> Fp {
        let tt = t % 4.;
        let in_ = mjuk(tt / 0.4) * mjuk((4. - tt) / 0.4);
        let fi = 2. * PI * tt;
        let s = fi.sin() * in_;
        let studs = fi.sin().abs() * in_;
        let eft = (fi - 0.8).sin() * in_;
        let hopp = if (2.5..3.).contains(&tt) { 1. } else { 0. };
        let mut p = self.p0();
        p.luta = if self.o.boj { 2. } else { 5. } * s;
        self.bojen(&mut p, 3.5 * s);
        p.lyft = -(14. + 26. * hopp) * studs; p.strack = (0.02 + 0.03 * hopp) * studs;
        p.armar = if self.o.dans26 { [in_ * 26. + 26. * s, in_ * 26. - 26. * s] } else { [in_ * (8. + 10. * s), in_ * (8. - 10. * s)] };
        p.ben_y = [-18. * s.max(0.), -18. * (-s).max(0.)]; p.ben = [6. * s.max(0.), 6. * (-s).max(0.)];
        self.oronen(&mut p, [6. * eft, -6. * eft]); self.svansen(&mut p, self.o.svans_dans * (2. * fi).sin() * in_);
        (self.blinka(self.bl("glad", "jatteglad", in_), t), p)
    }

    // ---------- skaka, nicka, vila ----------
    /// skakaHuvud(f, p, tl, d, varv): standard d 2,6, varv 2,5
    pub fn skaka_huvud(&self, f: &Ansikte, p: &Pose, tl: f64, d: f64, varv: f64) -> Fp {
        let (f, mut q) = self.r.skaka_huvud(f, p, tl, d, varv);
        if !self.o.oron { q.oron = p.oron; }
        (f, q)
    }
    /// nicka(f, p, tl, d, ggr): standard d 1,6, ggr 2
    pub fn nicka(&self, f: &Ansikte, p: &Pose, tl: f64, d: f64, ggr: f64) -> Fp {
        let (f, mut q) = self.r.nicka(f, p, tl, d, ggr);
        if !self.o.oron { q.oron = p.oron; }
        (f, q)
    }
    /// vila(f, p, t) (Rigg::vila, men öronen och böjen bara när figuren har dem)
    pub fn vila(&self, f: &Ansikte, p: &Pose, t: f64) -> Fp {
        let (f, mut q) = self.r.vila(f, p, t);
        if !self.o.oron { q.oron = p.oron; }
        if !self.o.boj { q.boj = p.boj; }
        (f, q)
    }

    // ---------- känslor ----------
    pub fn ledsen_del(&self, tl: f64, d: f64) -> Fp {
        let k = mjuk(tl / 0.5) * mjuk((d - tl) / 0.5);
        let suck = halv_sin((tl - 0.9) / 0.7);
        let ner = mjuk((tl - 1.5) / 0.7) * mjuk((d - 0.5 - tl) / 0.5);
        let mut p = self.bpn("ner", 0.7 * k);
        p.strack = 0.02 * suck - 0.035 * ner; p.bred = 0.015 * ner;
        (self.bl("neutral", "ledsen", k), p)
    }
    pub fn arg_del(&self, tl: f64, d: f64) -> Fp {
        let st = |u: f64| halv_sin(u);
        let k = mjuk(tl / 0.4) * mjuk((d - tl) / 0.5);
        let lyft = st((tl - 0.9) / 0.4) + st((tl - 1.5) / 0.4);
        let ner = st((tl - 1.25) / 0.25) + st((tl - 1.85) / 0.25);
        let mut p = self.bpn("stampar", lyft);
        p.strack = -0.02 * ner; p.bred = 0.015 * ner;
        (self.bl("neutral", "arg", k), p)
    }
    pub fn mums_del(&self, tl: f64, d: f64) -> Fp {
        let k = mjuk(tl / 0.4) * mjuk((d - tl) / 0.45);
        let (u1, u2) = (k01((tl - 0.55) / 0.55), k01((tl - 1.3) / 0.55));
        let l = (PI * u1).sin() + (PI * u2).sin();
        let mut f = self.bl("neutral", "mums", k);
        f.tungan = [k * l, f.tungan[1], k * (100. + 60. * (PI * if u1 < 1. { u1 } else { u2 }).sin())];
        self.nicka(&f, &self.p0(), tl, d, 2.)
    }
    pub fn skratt_del(&self, t: f64) -> Fp {
        let tt = t % 1.6;
        let b = (1. - (2. * PI * 3. * tt / 1.6).cos()) / 2.;
        let mut f = self.bl("neutral", "skrattar", 1.);
        f.mun = [f.mun[0] * (0.92 + 0.12 * b), f.mun[1] * (0.9 + 0.2 * b), f.mun[2], f.mun[3]];
        let mut p = self.p0();
        p.strack = 0.014 * b; p.bred = -0.006 * b; p.armar = [3. * b, 3. * b]; p.luta = 0.7 * (2. * PI * 1.5 * tt / 1.6).sin();
        self.oronen(&mut p, [-2. * b, -2. * b]);
        (f, p)
    }
    pub fn usch_del(&self, tl: f64, d: f64) -> Fp {
        let k = mjuk(tl / 0.3) * mjuk((d - tl) / 0.4);
        let mut f = self.bl("neutral", "usch", k);
        f.tungan = [f.tungan[0], 0., f.tungan[2] + 10. * k * (2. * PI * 2.5 * tl).sin()];
        self.skaka_huvud(&f, &self.p0(), tl, d, 2.)
    }
    pub fn grat_del(&self, t: f64) -> Fp {
        let tt = t % 4.;
        let mut f = self.bl("neutral", "gratar", 1.);
        let v = (2. * PI * 2.25 * t).sin();
        let sn = |t0: f64| halv_sin((tt - t0) / 0.5);
        let s = sn(0.7).max(sn(1.9)).max(sn(3.1));
        f.le += 0.13 * v; f.le_bred += 0.05 * (2. * PI * 2.25 * t + 1.).sin();
        satt_x(&mut f.ovrigt, "tar", json!([1., t / 2.]));
        let mut p = self.p0();
        p.nick = [0.5 * s, 0.4 * s]; p.strack = 0.012 * s - 0.02 * s * s;
        self.oronen(&mut p, [2. * s, 2. * s]);
        (f, p)
    }
    pub fn stolt_del(&self, tl: f64, d: f64) -> Fp {
        let k = mjuk(tl / 0.5) * mjuk((d - tl) / 0.5);
        (self.bl("neutral", "stolt", k), self.bpn("stolt", k))
    }

    // ---------- kroppsrörelser ----------
    /// sattaSig(f, p, tl, d, upp) (KROPPROR0.satta: huk 0,05, landa 0,025, stot 0,03)
    pub fn satta_sig(&self, f: &Ansikte, p: &Pose, tl: f64, d: f64, upp: bool) -> Fp {
        let u = 1.6 * kl(0., d, tl) / d;
        let (s, v, blick, ner, huk, landa) = if !upp {
            let x = k01((u - 0.3) / 0.85);
            (mjuk(x), 6. * x * (1. - x) / 1.5, mjuk(u / 0.25) * (1. - mjuk((u - 1.05) / 0.35)), 1., puls(u, 0.1, 0.6), puls(u, 1.0, 1.55))
        } else {
            let x = k01((u - 0.4) / 0.75);
            (1. - mjuk(x), -6. * x * (1. - x) / 1.5, mjuk(u / 0.25) * (1. - mjuk((u - 1.1) / 0.4)), -0.6, 0.7 * puls(u, 0.15, 0.6), -(0.03 / 0.025) * puls(u, 0.85, 1.45))
        };
        let mut q = self.bp(p, &self.r.pa(p, "sitter"), s);
        let mut f = f.clone();
        f.titt[1] += 7. * ner * blick;
        q.upp -= 0.25 * ner * blick; q.strack = q.strack - 0.05 * huk - 0.025 * landa; q.bred += 0.6 * (0.05 * huk + 0.025 * landa);
        q.armar = q.armar.map(|a| a + 8. * (PI * s).sin() * if upp { 0.5 } else { 1. });
        q.oron = q.oron.map(|o| o - 6. * v + 4. * landa.max(0.));
        (f, q)
    }
    fn satta_slinga(&self, t: f64) -> Fp {
        let tt = t % 7.;
        let (b, f0) = (self.p0(), self.bl("neutral", "glad", 0.5));
        let glad = self.bln(&f0, "glad", mjuk((tt - 1.8) / 0.5) * (1. - mjuk((tt - 4.4) / 0.5)));
        let (mut f, p) = if tt < 0.6 { (f0, b) } else if tt < 4.8 { self.satta_sig(&glad, &b, tt - 0.6, 1.6, false) } else { self.satta_sig(&glad, &b, tt - 4.8, 1.4, true) };
        f.titt[0] += 9. * puls(tt, 2.9, 4.1);
        (self.blinka(f, t), p)
    }
    /// laggaSig(f, p, tl, d, upp, sova): d None = 4 s ner, 3,6 s upp
    #[allow(clippy::too_many_arguments)]
    pub fn lagga_sig(&self, f: &Ansikte, p: &Pose, tl: f64, d: Option<f64>, upp: bool, sova: bool) -> Fp {
        let l = self.o.lagga;
        let bas = if upp { 3.6 } else { 4. };
        let u = bas * tl.max(0.) / d.unwrap_or(bas);
        let mut ligg = self.r.pa(p, "sitter");
        ligg.armar = l.armar; ligg.klapp = l.klapp; ligg.upp = l.upp; ligg.oron = l.oron;
        if let Some((fram, hand, y)) = l.fram_hand_y { ligg.fram = fram; ligg.hand = hand; ligg.arm_y = y; }
        let somn = |ff: Ansikte, k: f64| if sova { self.bln(&ff, "sover", k) } else { ff };
        let vrid = |x: f64| (mjuk(x), 6. * x * (1. - x));
        let (ff, mut qq, k, a, w) = if !upp {
            let start = if sova { self.bln(f, "somnig", mjuk((u - 0.2) / 1.0)) } else { f.clone() };
            let (ff, qq) = self.satta_sig(&start, p, u.min(1.6), 1.6, false);
            let (v, dv) = vrid(k01((u - 2.2) / 1.4));
            (somn(ff, mjuk((u - 1.9) / 0.5)), qq, mjuk((u - 1.4) / 1.0), v, dv / 1.4)
        } else {
            let (ff, mut qq) = self.satta_sig(f, p, if u < 1.9 { 0. } else { u - 1.9 }, 1.6, true);
            let (v, dv) = vrid(k01((u - 0.5) / 1.2));
            let tryck = puls(u, 0.3, 0.8);
            qq.strack -= 0.03 * tryck; qq.bred += 0.02 * tryck;
            (somn(ff, 1. - mjuk(u / 0.5)), qq, 1. - mjuk((u - 1.3) / 0.6), 1. - v, -dv / 1.2)
        };
        let and = if !sova { 0. } else if upp { (1. - (2. * PI * u / 4.).cos()) / 2. * (1. - mjuk((u - 0.3) / 0.8)) } else { (1. - (2. * PI * (u - 3.4).max(0.) / 4.).cos()) / 2. };
        qq = self.bp(&qq, &ligg, k);
        satt_x(&mut qq.ovrigt, "ligg", json!(l.vinkel * a));
        qq.strack += 0.02 * and; qq.bred += 0.012 * and;
        qq.oron = qq.oron.map(|o| o + 5. * w - 3. * and);
        (ff, qq)
    }
    fn lagga_slinga(&self, t: f64, sova: bool) -> Fp {
        let tt = t % 12.5;
        let (b, f0) = (self.p0(), self.bl("neutral", "glad", if sova { 0.3 } else { 0.6 }));
        let titt = if sova { 0. } else { 9. * puls(tt, 5.2, 6.6) };
        let (mut f, p) = if tt < 0.5 { (f0, b) } else if tt < 7.9 { self.lagga_sig(&f0, &b, tt - 0.5, Some(4.), false, sova) } else { self.lagga_sig(&f0, &b, tt - 7.9, Some(3.6), true, sova) };
        f.titt[0] += titt;
        (self.blinka(f, t), p)
    }
    /// trappa(f, p, tl, n, upp, dir), d = n × takt s
    #[allow(clippy::too_many_arguments)]
    pub fn trappa(&self, f: &Ansikte, p: &Pose, tl: f64, n: f64, upp: bool, dir: f64) -> Fp {
        let [h, djup, takt] = self.o.trappa;
        let (d, fot_lyft, luta) = (n * takt, 22., 3.);
        let tt = kl(0., d, tl);
        let k = (n - 1.).min((tt / takt).floor());
        let u = tt / takt - k;
        let s = if upp { 1. } else { -1. };
        let a = if upp { k } else { n - k } * h;
        let e_ = mjuk(tl / 0.3) * mjuk((d - tl) / 0.3);
        let d0 = if upp { 0.27 } else { 0.42 };
        let niva = |dd: f64| { let (l0, l1) = if upp { (0.08, 0.3) } else { (0.33, 0.5) }; a + s * h * mjuk((u - l0 - dd) / (l1 - l0)) };
        let fot = |dd: f64| (niva(dd) + fot_lyft * puls(u, 0.08 + dd, 0.5 + dd), puls(u, 0.08 + dd, 0.5 + dd));
        let ((hf, lf), (hb, lb)) = (fot(0.), fot(d0));
        let y = a + s * h * mjuk((u - if upp { 0.15 } else { 0.2 }) / 0.5);
        let fram = if dir > 0. { 1 } else { 0 };
        let (mut by, mut bv) = ([0., 0.], [0., 0.]);
        by[fram] = y - hf; by[1 - fram] = y - hb; bv[fram] = 8. * lf; bv[1 - fram] = 8. * lb;
        let res = puls(u, if upp { 0.15 } else { 0.2 }, if upp { 0.65 } else { 0.7 });
        let x = dir * djup * (k + mjuk(u));
        let (nf, nb) = (niva(0.), niva(d0));
        let bl = mjuk((d - tl) / 0.3);
        let mut f = f.clone();
        f.titt = [f.titt[0] + 5. * dir * bl, f.titt[1] + 6. * bl];
        let mut q = p.clone();
        q.x += x; q.ben_y = by; q.ben = bv; q.rikt = 0.5 * dir * e_; q.gang = e_; q.sving = (PI * tt / takt).sin() * e_; q.strack -= 0.015 * res;
        satt_x(&mut q.ovrigt, "golv", json!([y, nf.min(nb), 1. - (nf - nb).abs() / h]));
        self.bojen(&mut q, p.boj + dir * luta * (0.5 + 0.5 * res) * e_);
        self.oronen(&mut q, [p.oron[0] - 4. * res, p.oron[1] - 4. * res]);
        (f, q)
    }
    fn trappa_slinga(&self, t: f64) -> Fp {
        let [h, djup, takt] = self.o.trappa;
        let (tt, n) = (t % 10.4, 3.);
        let (x0, mitt) = (-djup / 2., (n - 1.) * djup / 2.);
        let f0 = self.bl("neutral", "glad", 0.5);
        let plats = |x: f64, golv: f64| { let mut p = self.p0(); p.x = x; satt_x(&mut p.ovrigt, "golv", json!([golv, golv, 1.])); p };
        let (b, topp) = (plats(x0 - mitt, 0.), plats(x0 + n * djup - mitt, n * h));
        let d = n * takt;
        let se = |t0: f64, dir: f64| { let mut f = f0.clone(); f.titt = [5. * dir * mjuk((tt - t0 + 0.3) / 0.3), 6. * mjuk((tt - t0 + 0.3) / 0.3)]; f };
        let (f, p) = if tt < 0.6 { (se(0.6, 1.), b) } else if tt < 0.6 + d { self.trappa(&f0, &b, tt - 0.6, n, true, 1.) }
            else if tt < 5.6 { (se(5.6, -1.), topp) } else if tt < 5.6 + d { self.trappa(&f0, &topp, tt - 5.6, n, false, -1.) } else { (f0, b) };
        (self.blinka(f, t), p)
    }
    /// klattraStege(f, p, tl, n, upp), d = n × takt s
    pub fn klattra_stege(&self, f: &Ansikte, p: &Pose, tl: f64, n: f64, upp: bool) -> Fp {
        let (r, s_upp, grepp, takt, fot_lyft) = (self.o.stege_r, 96., 82., 1.3, 18.);
        let d = n * takt;
        let tt = kl(0., d, tl);
        let k = (n - 1.).min((tt / takt).floor());
        let u = tt / takt - k;
        let sg = if upp { 1. } else { -1. };
        let a = if upp { k } else { n - k } * r;
        let (sida, sist) = ((k % 2.) as usize, k == n - 1.);
        let ram = |l0: f64, l1: f64| mjuk((u - l0) / (l1 - l0));
        let upp_a: [f64; 2] = std::array::from_fn(|j| {
            let nar = j == sida;
            let mut v = if nar { mix(if k > 1. { grepp } else { 0. }, s_upp, ram(0., 0.35)) } else if k > 0. { mix(s_upp, grepp, ram(0., 0.35)) } else { 0. };
            if sist { v *= 1. - if nar { ram(0.8, 1.) } else { ram(0.5, 0.72) }; }
            v
        });
        let niva = |l0: f64, l1: f64| a + sg * r * mjuk((u - l0) / (l1 - l0));
        let fot = 1 - sida;
        let hf = niva(0.25, 0.55) + fot_lyft * puls(u, 0.22, 0.6);
        let hb = niva(0.55, 0.8) + fot_lyft * puls(u, 0.52, 0.85);
        let y = if upp { niva(0.45, 0.9) } else { niva(0.2, 0.65) };
        let mut by = [0., 0.];
        by[fot] = y - hf; by[1 - fot] = y - hb;
        let sid = |j: usize| if j == 1 { 1. } else { -1. };
        let sd = mix(if k > 0. { sid(1 - sida) } else { 0. }, sid(sida), mjuk(u / 0.35)) * if sist { 1. - mjuk((u - 0.75) / 0.25) } else { 1. };
        let tryck = puls(u, 0.3, 0.5);
        let res = puls(u, if upp { 0.45 } else { 0.2 }, if upp { 0.9 } else { 0.65 });
        let bl = mjuk((d - tl) / 0.4);
        let vy = sg * res;
        let mut f = f.clone();
        f.titt = [f.titt[0] + 3. * sd, f.titt[1] + if upp { -8. } else { 6. } * bl];
        let mut q = p.clone();
        satt_x(&mut q.ovrigt, "golv", json!([y, 0., 1. - 0.5 * k01(y / (3. * r))]));
        q.ben_y = by; q.armar = [p.armar[0] + upp_a[0], p.armar[1] + upp_a[1]];
        q.strack = q.strack - 0.02 * tryck + 0.012 * res; q.bred += 0.015 * tryck;
        self.bojen(&mut q, p.boj + 1.5 * sd);
        self.oronen(&mut q, [p.oron[0] + 5. * vy, p.oron[1] + 5. * vy]);
        (f, q)
    }
    fn stege_slinga(&self, t: f64) -> Fp {
        let (tt, r, takt) = (t % 11., self.o.stege_r, 1.3);
        let d = 3. * takt;
        let f0 = self.bl("neutral", "glad", 0.5);
        let plats = |golv: f64, skugga: f64| { let mut p = self.p0(); satt_x(&mut p.ovrigt, "golv", json!([golv, 0., skugga])); p };
        let (b, topp) = (plats(0., 1.), plats(3. * r, 0.5));
        let glad = self.bln(&f0, "glad", puls(tt, 0.8 + d, 6.2));
        let se = |t0: f64, ner: bool| { let mut f = glad.clone(); f.titt = [0., if ner { 6. } else { -8. } * mjuk((tt - t0 + 0.3) / 0.3)]; f };
        let (f, p) = if tt < 0.8 { (se(0.8, false), b) } else if tt < 0.8 + d { self.klattra_stege(&f0, &b, tt - 0.8, 3., true) }
            else if tt < 6.2 { let mut f = se(6.2, true); f.titt[0] = 9. * puls(tt, 5.0, 5.9); (f, topp) }
            else if tt < 6.2 + d { self.klattra_stege(&f0, &topp, tt - 6.2, 3., false) } else { (f0.clone(), b) };
        (self.blinka(f, t), p)
    }
    fn flaxa(&self, t: f64) -> Fp {
        let (fx, tt) = (self.o.flaxa, t % 4.);
        let hojd = |x: f64| mjuk((x - 0.3) / 0.7) * mjuk((2.9 - x) / 0.7);
        let upp = hojd(tt);
        let fart = |x: f64| (hojd(x + 0.03) - hojd(x - 0.03)) / 0.06 / 2.14;
        let slag = mjuk((tt - 0.2) / 0.3) * mjuk((3.0 - tt) / 0.3);
        let fas = 2. * PI * fx.takt * tt;
        let tryck = halv_sin(tt / 0.35) + 0.7 * halv_sin((tt - 2.85) / 0.4);
        let v = fart(tt + 0.2);
        let ora = fx.ora * fart(tt) * 2.14 + fx.ora_slag * (fas - 1.).sin() * slag;
        let mut f = self.bl("neutral", "glad", 1.);
        let arm = mix(-fx.tryck * tryck, fx.arm[0] + fx.arm[1] * fas.sin(), slag);
        f.titt = [0., fx.titt * upp - 5. * v.max(0.) + 3. * (-v).max(0.)];
        let mut p = self.p0();
        p.lyft = -(fx.h + fx.gung * (fas - 1.2).sin()) * upp; p.strack = -0.08 * tryck + 0.03 * upp; p.bred = 0.06 * tryck;
        p.armar = [arm, arm]; p.ben_y = [fx.fot * upp, fx.fot * upp];
        self.oronen(&mut p, [ora, ora]);
        self.svansen(&mut p, self.svans_t(t) + fx.svans * (fas - 1.5).sin() * slag);
        if fx.vinge { satt_x(&mut p.ovrigt, "vinge", json!([slag, 10. * (2. * PI * fx.surr * tt).sin()])); }
        (self.blinka(f, t), p)
    }

    // ---------- borsta tänderna ----------
    /// borstDel(del, tl, d, o): del 'upp' | 'skrubba' | 'uppe' | 'nere' | 'klar'; ner/at/glans standard 185, 0,55, 1,1
    #[allow(clippy::too_many_arguments)]
    pub fn borst_del(&self, del: &str, tl: f64, d: f64, ner: f64, at: f64, glans: f64) -> Fp {
        let u = k01(tl / d);
        let gn = (2. * PI * 2.6 * tl).sin();
        let n = self.o.tander;
        let rad = |v: f64| vec![v; n];
        let gap = |tander: Vec<f64>, titt: [f64; 2], blund: f64| {
            let mut f = self.param("gapar");
            satt_x(&mut f.ovrigt, "tander", json!(tander));
            f.titt = titt; f.glad = [blund, blund];
            f
        };
        let start = match del { "skrubba" => 0., "uppe" => 3.1, "nere" => 5.3, _ => 7.9 };
        let b = |x: f64, y: f64, v: f64, mer: &[(&str, Value)]| {
            let mut p = self.bpn("borstar", 1.);
            for (k, v) in [("borstX", json!(x)), ("borstY", json!(y)), ("borstV", json!(v))] { satt_x(&mut p.ovrigt, k, v); }
            for (k, v) in mer { satt_x(&mut p.ovrigt, k, v.clone()); }
            p
        };
        let bubb = |k: f64| json!({ "k": k, "t": tl + start });
        match del {
            "upp" => {
                let k = mjuk((tl - (d - 0.7)) / 0.6);
                (gap(vec![0.; 2 * n], [-0.8 * k, -4. + 5. * k], 0.), b(mix(at, -0.2, k), 0., 0., &[("borstNer", json!(ner * (1. - k)))]))
            }
            "skrubba" => {
                let ut = mjuk((d - tl) / 0.5);
                let fas = 2. * PI * (tl - 0.2).max(0.) / 2.8;
                let x = mix(-0.6375, -0.2 + 0.55 * fas.sin(), ut) * 1. + 0.05 * gn;
                let in_ = mjuk(tl / 0.2);
                (gap(vec![0.; 2 * n], [4. * x, 1.], mjuk((tl - 0.15) / 0.35)),
                 b(mix(-0.2, x, in_), 0., 1.5 * gn, &[("skum", json!(mix(0.6, mjuk((tl - 0.4) / 0.8), ut))), ("bubblor", bubb(mjuk((tl - 0.5) / 0.6)))]))
            }
            "uppe" | "nere" => {
                let upp = del == "uppe";
                let s = if upp { 1. } else { -1. };
                let k0 = mjuk(u / 0.12);
                let g = k01((u - 0.12) / 0.8);
                let x = if upp { mix(mix(-0.6375, -0.85, k0), 0.85, 0.7 * g + 0.3 * mjuk(g)) } else { mix(0.85, -0.85, 0.7 * g + 0.3 * mjuk(g)) };
                let xg = -s * 0.85 + s * 1.7 * (0.7 * g + 0.3 * mjuk(g));
                let tander: Vec<f64> = (0..n).map(|j| (j as f64 + 0.5 - n as f64 / 2.) * 1.7 / n as f64).map(|tx| mjuk(s * (xg - tx) / 0.16 + 0.5)).collect();
                let alla = if upp { [tander, rad(0.)].concat() } else { [rad(1.), tander].concat() };
                (gap(alla, [4. * x, if upp { mix(1., -2., k0) } else { mix(-2., 3., k0) }], 1.),
                 b(x + 0.03 * gn * mjuk(g / 0.08) * mjuk((1. - g) / 0.08), if upp { -k0 } else { mix(-1., 1., k0) }, 1.5 * gn, &[("skum", json!(0.6)), ("bubblor", bubb(1.))]))
            }
            _ => {
                let bort = k01(tl / 0.5);
                let le = mjuk((tl - 0.3) / 0.5);
                let gl = k01((tl - glans) / 0.7);
                let mut flin = self.param("flinar");
                satt_x(&mut flin.ovrigt, "tander", json!(vec![1.; 2 * n]));
                // blanda() i JS behåller bara NEUTRAL:s nycklar: en figur utan tander i NEUTRAL tappar dem
                let fran = self.r.blanda(&self.param("neutral"), &gap(vec![1.; 2 * n], [-3.4, 3.], 1.), 1.);
                let mut f = self.r.blanda(&fran, &flin, le);
                satt_x(&mut f.ovrigt, "glimt", json!(gl));
                (f, b(mix(-0.85, at, mjuk(bort)), 1., 0., &[("borstNer", json!(ner * bort * bort)), ("skum", json!(0.6 * (1. - mjuk(bort)))), ("bubblor", bubb(1. - mjuk(tl / 0.8)))]))
            }
        }
    }
    fn borsta(&self, t: f64) -> Fp {
        let mut tt = t % 13.;
        for (del, d) in [("upp", 1.5), ("skrubba", 3.4), ("uppe", 2.6), ("nere", 2.6), ("klar", 2.9)] {
            if tt < d || del == "klar" {
                let (f, p) = self.borst_del(del, tt, d, 185., 0.55, 1.1);
                let k = match del { "upp" => mjuk(tt / 0.4), "klar" => mjuk((d - tt) / 0.4), _ => 1. };
                if k >= 1. { return (f, p); }
                let mut ut = self.r.blanda(&self.param("neutral"), &f, k);
                satt_x(&mut ut.ovrigt, "tander", f.ovrigt.get("tander").cloned().unwrap_or(Value::Null));
                return (ut, p);
            }
            tt -= d;
        }
        (self.param("neutral"), self.p0())   // nås inte: "klar" tar resten
    }

    // ---------- saker i handen och kläder ----------
    fn fram_vag(&self, u: f64) -> Vag {
        let h = &self.r.d["HAND"];
        let [fv, fin, fner] = h["fram"].as_array().map_or([-124., 70., 40.], |a| std::array::from_fn(|i| tal(&a[i])));
        let [bin, bv] = if h["byte"].is_null() { [110., -73.] } else { par(&h["byte"]) };
        let (a, sw, b) = (mjuk(u / 0.4), mjuk((u - 0.36) / 0.18), mjuk((u - 0.54) / 0.46));
        if h["utanpa"].as_bool() == Some(true) {
            let w = mjuk(u);
            let f = if u > 0.04 { 1. } else { 0. };
            return Vag { armar: fv * w, fram: f, klapp: (fin * mjuk((u - 0.1) / 0.9)).max(0.01), arm_y: -20. * f + fner * w, grepp: mjuk((u - 0.25) / 0.6) };
        }
        Vag { armar: mix(bv * a, fv, b), fram: sw, klapp: mix(bin * a, fin, b).max(0.01), arm_y: -20. * sw + fner * b, grepp: mjuk((u - 0.2) / 0.22) }
    }
    fn halla(&self, t: f64) -> Fp {
        let tt = t % 8.;
        let ee = |a: f64, b: f64| e(tt, a, b);
        let visa = ee(1.0, 1.7) * (1. - ee(2.4, 3.1));
        let u = k01((tt - 3.1) / 1.0) * if tt < 5.9 { 1. } else { k01((6.9 - tt) / 1.0) };
        let v = self.fram_vag(u);
        let hl = k01((tt - 4.4) / 0.7);
        let luft = mjuk(hl / 0.1) * mjuk((1. - hl) / 0.1) * if hl > 0. && hl < 1. { 1. } else { 0. };
        let huk = halv_sin((tt - 4.15) / 0.25) + halv_sin((tt - 5.1) / 0.25);
        let titta = ee(0.3, 0.6) * (1. - ee(2.6, 2.9));
        let ner = ee(2.9, 3.4) * (1. - ee(6.2, 6.6));
        let lut = halv_sin((tt - 6.95) / 1.0);
        let mut f = self.bl("neutral", "glad", visa.max(mjuk(u)));
        f.titt = [-9. * titta - 2. * ner, 7. * titta + 9. * ner];
        let mut p = self.p0();
        p.hall = [1., 0.]; p.armar = [40. * visa + v.armar, 0.]; p.fram = [v.fram, 0.]; p.hand = 1.; p.klapp = v.klapp; p.arm_y = v.arm_y;
        satt_x(&mut p.ovrigt, "sakGrepp", json!(v.grepp));
        p.boj = -2.5 * visa + 3.5 * lut; p.lyft = -4. * 55. * hl * (1. - hl); p.strack = 0.04 * luft * (1. - 2. * hl).abs() - 0.06 * huk; p.bred = 0.04 * huk;
        p.oron = [6. * luft * (1. - 2. * hl), 6. * luft * (1. - 2. * hl)];
        (self.blinka(f, t), p)
    }
    /// ataDel(sort, tl, d, o) (d styr inget): sort 'dricka' | 'sked' | 'bit', o: hand, lyft, vinkel, bett (titt = mot saken framför magen)
    #[allow(clippy::too_many_arguments)]
    pub fn ata_del(&self, sort: &str, tl: f64, hand: usize, lyft: f64, vinkel: f64, bett: f64) -> Fp {
        let ee = |a: f64, b: f64| e(tl, a, b);
        let dr = sort == "dricka";
        let a = 1.2;
        let ner0 = if dr { a + 1.1 } else { a + 0.3 };
        let mums = ner0 + if dr { 0.5 } else { 1.3 };
        let upp = ee(0.3, a) * (1. - ee(ner0, ner0 + 0.8));
        let v = &self.r.d["HAND"]["fram"];
        let titt = [if hand == 1 { 6. } else { -6. }, 9.];
        let tugg = if tl > a && tl < mums { ((tl - a) * 2. * PI / ((mums - a) / 2.)).sin().abs() } else { 0. };
        let mut start = self.param("neutral"); start.titt = titt;
        let f = self.r.blanda(&self.param("neutral"), &start, ee(0., 0.25));
        let mut mot = f.clone();
        mot.titt = mix2(titt, [0., 4.], 0.6); mot.streck = 0.; mot.kind = 1.;
        if dr { mot.lock = [1., 1.]; mot.mun = [6., 7., 0., 468.]; }
        else { mot.mun = if tl < a { [15., 16., 0., 468.] } else { [12., 4. + 9. * tugg, 0., 468.] }; }
        let f = self.r.blanda(&f, &mot, ee(a - 0.45, a - 0.1) * (1. - ee(mums - 0.1, mums + 0.25)));
        let f = self.bln(&f, "jatteglad", ee(mums, mums + 0.35));
        let klunk = if dr { halv_sin((tl - a - 0.25) / 0.3) + halv_sin((tl - a - 0.7) / 0.3) } else { tugg * if tl > ner0 { 1. } else { 0. } };
        let glad = halv_sin((tl - mums) / 0.5);
        let mut p = self.p0();
        p.hall = arr(hand, 1.); p.fram = arr(hand, 1.); p.hand = 1.; p.klapp = tal(&v[1]); p.armar = arr(hand, tal(&v[0]) - 10. * upp); p.arm_y = tal(&v[2]) + lyft;
        for (k, x) in [("sakGrepp", 1.), ("sakMun", upp), ("sakV", vinkel * ee(0.3, a - 0.2) * (1. - ee(ner0, ner0 + 0.8))),
            ("sakBett", bett + if dr { 0. } else { ee(a + if sort == "sked" { 0.05 } else { 0.2 }, a + 0.4) })] { satt_x(&mut p.ovrigt, k, json!(x)); }
        p.strack = -0.015 * klunk + 0.02 * glad; p.bred = 0.012 * klunk; p.oron = [-6. * glad + 3. * upp, -6. * glad + 3. * upp];
        (self.blinka(f, tl), p)
    }
    fn ata_slinga(&self, t: f64, sort: &str, vinkel: f64, lyft: f64) -> Fp {
        let tt = t % 6.4;
        let d = if sort == "dricka" { 4.4 } else { 4.6 };
        let (f, mut p) = self.ata_del(sort, tt.min(d), 0, lyft, vinkel, 0.);
        let k = mjuk((tt - d - 0.3) / 0.8);
        let ater = mjuk((tt - 6.0) / 0.4);
        let bett = p.ovrigt.get("sakBett").map_or(0., tal);
        satt_x(&mut p.ovrigt, "sakBett", json!(bett * (1. - ater)));
        (self.r.blanda(&f, &self.param("neutral"), k), p)
    }
    /// plockaDel(del, tl, d, o): upp = 'upp', annars 'ner' (samma väg baklänges). d ca 2,2 s
    pub fn plocka_del(&self, upp: bool, tl: f64, d: f64, o: &Plock) -> Fp {
        let i = o.hand;
        let b = |n: &str| tal(&o.boj[n]);
        let [fx, fy, _] = o.fri;
        let tt = if upp { tl } else { d - tl };
        let ee = |a: f64, b: f64| e(tt, a, b);
        let kontakt = 0.46 * d;
        let ner = ee(0.18 * d, kontakt) * (1. - ee(kontakt + 0.1 * d, 0.92 * d));
        let rack = ee(0.26 * d, kontakt) * (1. - ee(kontakt + 0.12 * d, 0.9 * d));
        let fram = o.fram.then(|| self.fram_vag(ee(0.05 * d, 0.4 * d)));
        let hall = mjuk((tt - kontakt) / 0.15);
        let titt = ee(0., 0.12 * d);
        let mot = [kl(-10., 10., (fx - 512.) / 25.), kl(-4., 10., (fy - 430.) / 25.)];
        let mut f = self.bl("neutral", "glad", ee(0.6 * d, 0.85 * d));
        f.titt = mix2([0., 0.], mot, titt * (1. - 0.6 * ee(0.6 * d, 0.9 * d)));
        let mut p = self.p0();
        p.hall = arr(i, hall);
        satt_x(&mut p.ovrigt, "rack", json!(arr(i, rack)));
        satt_x(&mut p.ovrigt, "sakFri", json!(o.fri));
        satt_x(&mut p.ovrigt, "sakLager", json!(if o.fram { 1. } else { 0. }));
        p.luta = b("luta") * ner; p.boj = b("boj") * ner;
        p.strack = b("strack") * ner - 0.012 * halv_sin((tt - kontakt + 0.05) / 0.3); p.bred = b("bred") * ner;
        p.armar = arr(i, fram.as_ref().map_or(0., |v| v.armar) + b("armar") * ner);
        if let Some(v) = &fram {
            p.fram = arr(i, v.fram); p.hand = 1.; p.klapp = v.klapp; p.arm_y = v.arm_y + o.lyft * v.fram;
            satt_x(&mut p.ovrigt, "sakGrepp", json!(v.grepp));
        }
        p.oron = [4. * ner, 4. * ner];
        (f, p)
    }
    fn plocka_slinga(&self, t: f64, o: &Plock) -> Fp {
        let tt = t % 6.4;
        if tt < 2.2 { return self.plocka_del(true, tt, 2.2, o); }
        if tt >= 3.6 { return self.plocka_del(false, (tt - 3.6).min(2.2), 2.2, o); }
        let (mut f, mut p) = self.plocka_del(true, 2.2, 2.2, o);
        let h = (PI * (tt - 2.2) / 1.4).sin();
        f.titt = mix2(f.titt, [if o.hand == 1 { 7. } else { -7. }, if o.fram { 9. } else { 5. }], h);
        p.boj += if o.hand == 1 { 1.5 } else { -1.5 } * h;
        (f, p)
    }
    /// klaDel(sort, tl, d, o): sort mossa | troja | stovlar, av = baklänges. Talen i o är standard (upp 60, hurra 70, fot 45, hand 0)
    pub fn kla_del(&self, sort: &str, av: bool, tl: f64, d: f64) -> Fp {
        let tt = if av { d - tl } else { tl };
        let ee = |a: f64, b: f64| e(tt, a, b);
        let satt = |t0: f64| halv_sin((tt - t0 + 0.02) / 0.4);
        let titta = ee(0., 0.25);
        let med_titt = |titt: [f64; 2]| { let mut f = self.param("neutral"); f.titt = titt; f };
        let mut p = self.p0();
        match sort {
            "mossa" => {
                let upp = ee(0.3, 1.1) * (1. - ee(2.0, 2.8));
                let pa = ee(1.1, 2.1);
                let k = satt(2.1);
                let mut glad = self.param("glad"); glad.titt = [0., -8.];
                let f = self.r.blanda(&med_titt([-8., -2. - 6. * upp]), &glad, ee(1.6, 2.2));
                p.hall = arr(0, 1.); p.armar = arr(0, 60. * upp); p.boj = -2. * upp; p.strack = -0.035 * k; p.bred = 0.025 * k;
                satt_x(&mut p.ovrigt, "sakPa", json!(pa));
                p.oron = [-4. * k + 6. * pa, -4. * k + 6. * pa];
                (f, p)
            }
            "troja" => {
                let h = ee(0.4, 1.0) * (1. - ee(2.3, 2.9));
                let t = ee(0.8, 2.3);
                let ut = ee(1.75, 2.05);
                let k = satt(2.3);
                let mut blund = self.param("neutral"); blund.lock = [1., 1.]; blund.streck = 0.; blund.mun = [8., 8., 0., 468.];
                let f = self.r.blanda(&med_titt([0., -9. * titta]), &blund, ee(1.2, 1.4) * (1. - ut));
                let f = self.bln(&f, "jatteglad", ut);
                satt_x(&mut p.ovrigt, "troja", json!(t));
                p.armar = [70. * h, 70. * h]; p.strack = 0.02 * h - 0.035 * k; p.bred = 0.025 * k;
                let vipp = halv_sin((tt - 1.95) / 0.5);
                p.oron = [-8. * vipp - 4. * h, 8. * vipp - 4. * h];
                (f, p)
            }
            _ => {
                let fot = |a: f64| (ee(a, a + 0.35) * (1. - ee(a + 0.95, a + 1.25)), ee(a + 0.3, a + 1.0));
                let ((lv, sv), (lh, sh)) = (fot(0.3), fot(1.6));
                let (kv, kh) = (satt(1.55), satt(2.85));
                let f = self.bln(&med_titt([-8. * (1. - ee(1.5, 1.8)) + 8. * ee(1.5, 1.8), 10. * titta]), "glad", ee(2.6, 3.0));
                satt_x(&mut p.ovrigt, "stovlar", json!([sv, sh]));
                p.ben_y = [-45. * lv, -45. * lh]; p.luta = 2.5 * lv - 2.5 * lh; p.strack = -0.03 * (kv + kh); p.bred = 0.02 * (kv + kh);
                (f, p)
            }
        }
    }
    fn kla_slinga(&self, t: f64, sort: &str) -> Fp {
        let (tt, d) = (t % 8., 3.4);
        if tt < d { return self.kla_del(sort, false, tt, d); }
        if tt >= 4.6 { return self.kla_del(sort, true, (tt - 4.6).min(d), d); }
        let (f, mut p) = self.kla_del(sort, false, d, d);
        let h = (PI * (tt - d) / 1.2).sin();
        p.nick = [0.6 * h, 0.6 * h]; p.boj += 3. * h;
        (f, p)
    }

    // ---------- ARMROR (armen i 0 vänster, 1 höger; höjd = grader över vågrätt) ----------
    fn geo(&self, i: usize) -> Geo {
        let n = if i == 1 { "r" } else { "l" };
        let ([px, py], [hx, hy]) = (par(&self.r.d["RIGG"][format!("arm-{n}")]), par(&self.r.d["HAND"][n]));
        let (dx, dy) = (hx - px, hy - py);
        Geo { px, py, l: dx.hypot(dy), vila: (-dy).atan2(dx.abs()) * 180. / PI, s: if i == 1 { 1. } else { -1. } }
    }
    /// ARMROR.fri: syns hela tassen utanför kroppen?
    pub fn fri(&self, i: usize, h: f64) -> bool {
        let ([cx, cy, rx, ry], m, [x, y]) = (self.o.kropp, 0.3 * self.geo(i).l, self.r.tass(i, h));
        ((x - cx) / (rx + m)).powi(2) + ((y - cy) / (ry + m)).powi(2) >= 1.
    }
    fn synlig(&self, i: usize, mut h: f64) -> f64 { while h > -10. && !self.fri(i, h) { h -= 2.; } h }
    /// GOM { fran, till }: gömzonen i posens armvinkel
    fn zon(&self) -> Option<[f64; 2]> { let g = &self.r.d["GOM"]; (tal(&g["till"]) != 0.).then(|| [tal(&g["fran"]), tal(&g["till"])]) }
    fn utanfor_zon(&self, i: usize, h: f64) -> f64 {
        let Some([fran, till]) = self.zon() else { return h };
        let vila = self.geo(i).vila;
        let a = h - vila;
        if a > fran && a < till { (if a - fran < till - a { fran } else { till }) + vila } else { h }
    }
    /// ARMROR.vinkTal: [höjd, sving]
    pub fn vink_tal(&self, i: usize) -> [f64; 2] {
        let v = &self.r.d["HAND"]["vinka"];
        let [h0, sv] = if v.is_null() { [30., 16.] } else { par(v) };
        let mut h = self.synlig(i, h0 + sv) - sv;
        if let Some([_, till]) = self.zon() { if h - sv - self.geo(i).vila < till { h = till + self.geo(i).vila + sv; } }
        [h, sv]
    }
    /// ARMROR.vinka(f, p, tl, k, { hand }) (standard hand 1)
    pub fn vinka(&self, f: &Ansikte, p: &Pose, tl: f64, k: f64, hand: usize) -> Fp {
        let [h, sv] = self.vink_tal(hand);
        let s = (2. * PI * 1.3 * tl).sin();
        let (f, mut q) = self.r.satt(f, p, hand, h + sv * s, k);
        q.luta = p.luta + if hand == 1 { -1. } else { 1. } * k * (1.5 + 1.2 * s);
        (f, q)
    }
    /// ARMROR.peka(f, p, mal, k, { hand }) (hand None: armen på målets sida)
    pub fn peka(&self, f: &Ansikte, p: &Pose, mal: [f64; 2], k: f64, hand: Option<usize>) -> Fp {
        let i = hand.unwrap_or(if mal[0] < 512. { 0 } else { 1 });
        let g = self.geo(i);
        let v = &self.r.d["HAND"]["peka"];
        let [lo, hi] = if v.is_null() { [-30., 40.] } else { par(v) };
        let h = lo.max(hi.min(self.synlig(i, hi)).min((g.py - mal[1]).atan2((g.s * (mal[0] - g.px)).max(40.)) * 180. / PI));
        let mut f2 = f.clone();
        f2.titt = mix2(f.titt, [kl(-12., 12., (mal[0] - 512.) / 25.), kl(-6., 12., (mal[1] - 430.) / 25.)], k);
        let (f2, mut q) = self.r.satt(&f2, p, i, self.utanfor_zon(i, h), k);
        q.luta = p.luta + if i == 1 { -1.5 } else { 1.5 } * k;
        (f2, q)
    }
    /// ARMROR.rakna(f, p, tl, mal, k, { tider, hand }): tider tom = 0,4 s + 1 s per sak. Tom mal: oförändrat.
    #[allow(clippy::too_many_arguments)]
    pub fn rakna(&self, f: &Ansikte, p: &Pose, tl: f64, mal: &[[f64; 2]], k: f64, tider: &[f64], hand: Option<usize>) -> Fp {
        if mal.is_empty() { return (f.clone(), p.clone()); }
        let tid = |j: usize| tider.get(j).copied().unwrap_or(0.4 + j as f64);
        let mut j = 0;
        while j + 1 < mal.len() && tl >= tid(j + 1) - 0.35 { j += 1; }
        let u = if j > 0 { mjuk((tl - tid(j) + 0.35) / 0.35) } else { 1. };
        let m = mix2(mal[j.saturating_sub(1)], mal[j], u);
        let slag = halv_sin((tl - tid(j)) / 0.4) * if tl >= tid(j) { 1. } else { 0. };
        // JS skickar hela punkten till vilkenHand (mal[0] < 512 blir alltid falskt): höger hand om inget annat sägs
        let i = hand.unwrap_or(1);
        let (f2, mut q) = self.peka(f, p, m, k, Some(i));
        q.armar[i] -= 6. * slag * k;
        q.nick = [p.nick[0] + 0.6 * slag * k, p.nick[1] + 0.6 * slag * k];
        (f2, q)
    }
    /// ARMROR.plockaTal: handen efter sakens sida, böjposen ur HAND.golv / .bord
    pub fn plocka_tal(&self, fri: [f64; 3], fram: bool) -> Plock {
        let boj = &self.r.d["HAND"][if fram { "bord" } else { "golv" }];
        let boj = if !boj.is_null() { boj.clone() }
            else if fram { json!({ "luta": -1.5, "boj": -2.5, "strack": -0.03, "bred": 0.02, "armar": 0 }) }
            else { json!({ "luta": -4, "boj": -6, "strack": -0.08, "bred": 0.05, "armar": -25 }) };
        Plock { fri, hand: if fri[0] < 512. { 0 } else { 1 }, boj, fram, lyft: 0. }
    }
    /// ARMROR.plockaUpp / laggaNer
    pub fn plocka_upp(&self, tl: f64, d: f64, fri: [f64; 3], fram: bool) -> Fp { self.plocka_del(true, tl, d, &self.plocka_tal(fri, fram)) }
    pub fn lagga_ner(&self, tl: f64, d: f64, fri: [f64; 3], fram: bool) -> Fp { self.plocka_del(false, tl, d, &self.plocka_tal(fri, fram)) }
    /// ARMROR.bara(f, p, k, { hand, fram }) (standard hand 0): saken i handen vid sidan eller framför magen
    pub fn bara(&self, f: &Ansikte, p: &Pose, k: f64, hand: usize, fram: bool) -> Fp {
        let mut hall = p.hall;
        hall[hand] = 1.;
        if fram {
            let v = self.fram_vag(k);
            let mut q = p.clone();
            q.hall = hall; q.armar[hand] = v.armar; q.fram[hand] = v.fram; q.hand = 1.; q.klapp = v.klapp; q.arm_y = v.arm_y;
            satt_x(&mut q.ovrigt, "sakGrepp", json!(v.grepp));
            return (f.clone(), q);
        }
        let ut = self.r.d["HAND"]["bara"].as_f64().unwrap_or(10.);
        let (f, mut q) = self.r.satt(f, p, hand, self.geo(hand).vila + self.r.neutral().armar[hand] + ut, k);
        q.hall = hall;
        (f, q)
    }

    // ---------- STUNDER ----------
    fn vifta(&self, mut fp: Fp, tl: f64, k: f64) -> Fp {
        let s = if self.o.svans_dans != 0. { self.o.svans_dans } else { 8. };
        self.svansen(&mut fp.1, s * (2. * PI * 2. * tl).sin() * k);
        fp
    }
    /// STUNDER.ansikte(n): blyg, fundersam, ledsenLite eller ett uttryck
    pub fn stund_ansikte(&self, n: &str) -> Ansikte {
        match n {
            "blyg" => { let mut f = self.bl("neutral", "glad", 0.55); f.titt = [-9., 9.]; f.lock = [0.3, 0.3]; f.kind = 1.; f.luta = -4.; f }
            "fundersam" => self.param("tanker"),
            "ledsenLite" => self.bl("neutral", "ledsen", 0.5),
            _ => self.param(n),
        }
    }
    /// STUNDER[namn](tl, d); d None = stundens standardlängd. lyssnar och lutaHuvud: stund_sida för vänster.
    pub fn stund(&self, namn: &str, tl: f64, d: Option<f64>) -> Option<Fp> { self.stund_sida(namn, tl, d, 1.) }
    /// sida 1 höger, −1 vänster
    pub fn stund_sida(&self, namn: &str, tl: f64, d: Option<f64>, sida: f64) -> Option<Fp> {
        let nl = |b: &str, k: f64| self.bl("neutral", b, k);
        let blend = |f: &Ansikte, k: f64| self.r.blanda(&self.param("neutral"), f, k);
        let d = d.unwrap_or(match namn {
            "somnig" | "letar" => 3.6, "jublar" => 2.6, "trostad" => 4., "gaspar" => 3.2, "blinkar" => 2.2, "nicka" | "satta" | "resa" => 1.6, "studs" => 2.,
            "mums" | "usch" | "oj" | "nej" | "tack" => 2.4, _ => 3.,
        });
        let mut p = self.p0();
        Some(match namn {
            "glad" => { let k = io(tl, d, 0.45, 0.5); p.strack = 0.015 * k; self.vifta(self.nicka(&nl("glad", k), &p, tl - 0.5, 1.2, 1.), tl, k) }
            "forvanad" => { let (k, r) = (io(tl, d, 0.25, 0.5), puls(tl, 0., 0.5)); p.strack = 0.03 * k + 0.02 * r; p.sank = -6. * r; self.oronen(&mut p, [-8. * k, -8. * k]); (nl("forvanad", k), p) }
            "nyfiken" => { let k = io(tl, d, 0.45, 0.5); (nl("nyfiken", k), self.bpn("lutaH", 0.8 * k)) }
            "fundersam" => { let k = io(tl, d, 0.45, 0.5); let h = (2. * PI * 0.4 * tl).sin() * k; let mut f = nl("tanker", k); f.luta -= 2. * h; (f, self.bpn("lutaV", 0.6 * k + 0.15 * h)) }
            "blyg" => {
                let k = io(tl, d, 0.6, 0.5);
                let sv = (2. * PI * 0.5 * tl).sin() * k;
                let mut p = self.bpn("blyg", 0.8 * k);
                p.luta = (-1.5 * 0.8 + 1.5 * sv) * k; p.boj = -3. * k + 2. * sv;
                (blend(&self.stund_ansikte("blyg"), k), p)
            }
            "ledsenLite" => {
                let (k, suck) = (io(tl, d, 0.6, 0.5), puls(tl, 1.0, 1.8));
                let mut p = self.bpn("ner", 0.35 * k);
                p.strack = 0.012 * suck - 0.015 * k;
                (blend(&self.stund_ansikte("ledsenLite"), k), p)
            }
            "fnissig" => { let k = io(tl, d, 0.3, 0.5); let sk = (2. * PI * 4. * tl).sin() * puls(tl, 0.4, d - 0.4); p.strack = 0.008 * sk; p.luta = 1.5 * k; self.oronen(&mut p, [3. * sk, -3. * sk]); (nl("fnissig", k), p) }
            "somnig" => { let (k, dropp) = (io(tl, d, 0.6, 0.5), puls(tl, 0.8, 2.6)); p.nick = [1.2 * dropp, 1.2 * dropp]; p.strack = -0.02 * k; p.sank = 4. * k; self.oronen(&mut p, [6. * k, 6. * k]); (nl("somnig", k), p) }
            "jublar" => {
                let (k, l) = (io(tl, d, 0.35, 0.5), puls(tl, 0.5, 1.1));
                let mut p = self.bpn("hurra", k);
                p.lyft = -16. * l; p.strack = 0.03 * k + 0.015 * l;
                self.vifta((nl("jatteglad", k), p), tl, k)
            }
            "ivrig" => {
                let k = io(tl, d, 0.35, 0.5);
                let g = (1. - (2. * PI * 1.6 * tl).cos()) / 2. * k;
                p.lyft = -8. * g; p.strack = 0.01 * g; p.boj = 2. * k; p.upp = 0.2 * k; self.oronen(&mut p, [-6. * k, -6. * k]);
                self.vifta((nl("ivrig", k), p), tl, k)
            }
            "ah" => {
                let k = io(tl, d, 0.5, 0.5);
                let sv = (2. * PI * 0.5 * tl).sin() * k;
                let mut p = self.bpn("magen", 0.8 * k);
                p.luta = 1.5 * sv;
                self.vifta((nl("kawaii", k), p), tl, 0.6 * k)
            }
            "skrattar" => { let k = io(tl, d, 0.3, 0.5); let (f, p) = self.skratt_del(tl); self.vifta((blend(&f, k), self.bp(&self.r.pose("neutral"), &p, k)), tl, k) }
            "mums" => self.vifta(self.mums_del(tl, d), tl, io(tl, d, 0.45, 0.5)),
            "usch" => self.usch_del(tl, d),
            "stolt" => self.stolt_del(tl, d),
            "oj" => {
                let (k, h) = (io(tl, d, 0.2, 0.6), puls(tl, 0.05, 0.45));
                p.lyft = -12. * h; p.strack = 0.035 * h + 0.01 * k; p.boj = -3. * k; p.upp = 0.25 * k; self.oronen(&mut p, [-10. * k, -10. * k]);
                (nl("forvanad", k), p)
            }
            "gaspar" => {
                let (k, g) = (io(tl, d, 0.5, 0.5), puls(tl, 0.5, 2.3));
                let ff = self.param("forvanad");
                let mut f = nl("somnig", k);
                f.lock = [f.lock[0].max(0.85 * g), f.lock[1].max(0.85 * g)];
                let stor = [ff.mun[0] * 1.7, ff.mun[1] * 2.3, ff.mun[2], ff.mun[3]];
                f.mun = std::array::from_fn(|i| mix(f.mun[i], stor[i], g));
                p.strack = 0.04 * g; p.upp = 0.3 * g; p.armar = [14. * g, 14. * g]; self.oronen(&mut p, [-6. * g, -6. * g]);
                (f, p)
            }
            "blinkar" => {
                let (k, b) = (io(tl, d, 0.3, 0.4), puls(tl, 0.5, 1.3));
                let mut f = self.bln(&nl("glad", k), "blinkar", b);
                f.luta -= 4. * k; p.luta = -1.5 * k;
                self.vifta((f, p), tl, 0.6 * k)
            }
            "lyssnar" => {
                let k = io(tl, d, 0.5, 0.5);
                let mut f = nl("nyfiken", 0.6 * k);
                f.titt = [9. * sida * k, -2. * k];
                let mut p = self.bpn("lyssnar", k);
                if sida <= 0. { p.luta = -p.luta; p.boj = -p.boj; p.oron = [p.oron[1], p.oron[0]]; }
                (f, p)
            }
            "nej" => self.skaka_huvud(&nl("tanker", 0.4), &p, tl, d, 2.),
            "tack" => {
                let (k, b) = (io(tl, d, 0.35, 0.5), puls(tl, 0.4, 1.6));
                let mut f = nl("glad", k);
                f.titt = [0., 8. * b]; p.upp = -0.4 * b; p.nick = [1.2 * b, 1.2 * b]; p.sank = 6. * b; p.strack = -0.02 * b;
                self.vifta((f, p), tl, k)
            }
            "letar" => {
                let k = io(tl, d, 0.4, 0.5);
                let x = (2. * PI * tl / 2.4).sin() * k;
                let xl = (2. * PI * (tl - 0.25) / 2.4).sin() * k;
                let mut f = nl("nyfiken", 0.5 * k);
                f.titt = [12. * x, -2. * k]; f.luta = 4. * xl; p.luta = 1.5 * xl; p.upp = 0.1 * k;
                (f, p)
            }
            "trostad" => {
                let k = io(tl, d, 0.5, 0.5);
                let g = mjuk((tl - 1.8) / 0.8);
                let f = self.bln(&blend(&self.stund_ansikte("ledsenLite"), k), "glad", g * k);
                let suck = puls(tl, 0.6, 1.4);
                let mut p = self.bpn("ner", 0.35 * k * (1. - g));
                p.strack = 0.012 * suck + 0.015 * g * k;
                self.vifta((f, p), tl, g * k)
            }
            "nicka" => self.nicka(&self.param("glad"), &p, tl, d, 2.),
            "lutaHuvud" => {
                let k = io(tl, d, 0.45, 0.5);
                let mut f = nl("nyfiken", 0.6 * k);
                f.luta = 6. * sida * k;
                (f, self.bpn(if sida > 0. { "lutaH" } else { "lutaV" }, k))
            }
            "titta" => {
                let k = io(tl, d, 0.6, 0.5);
                let mut f = nl("nyfiken", 0.7 * k);
                f.titt = mix2([0., 0.], [4., 12.], k);
                p.boj = 4. * k; p.luta = 2. * k; p.upp = -0.35 * k; p.strack = -0.02 * k; self.oronen(&mut p, [-4. * k, -4. * k]);
                (f, p)
            }
            "studs" => {
                let k = io(tl, d, 0.3, 0.3);
                let l = puls(tl, 0.35, 0.85) + puls(tl, 1.05, 1.55);
                let t1 = puls(tl, 0.2, 0.4) + puls(tl, 0.9, 1.1);
                p.lyft = -18. * l; p.strack = 0.02 * l - 0.03 * t1; p.bred = 0.02 * t1; p.armar = [8. * l, 8. * l]; self.oronen(&mut p, [-5. * l, -5. * l]);
                self.vifta((nl("glad", k), p), tl, k)
            }
            "satta" => self.satta_sig(&self.param("glad"), &p, tl, d, false),
            "resa" => self.satta_sig(&self.param("glad"), &p, tl, d, true),
            _ => return None,
        })
    }

    // ---------- filmHjalp ----------
    /// gang(x0, x1, d)(tl): går på d s, saktar in och vänder sig mot tittaren i början och slutet
    pub fn gang(&self, x0: f64, x1: f64, d: f64, tl: f64) -> Fp {
        let kant = tl.min(d - tl);
        let rs = if x1 > x0 { 1. } else if x1 < x0 { -1. } else { 0. };
        let k2 = kant - 0.2;
        let c = 0.5 * tl + 0.5 * d * mjuk(tl / d);
        let (mut f, mut p) = self.steg(c, mjuk(k2 / 0.3), rs * mjuk(k2 / 0.5), (c * 5.).sin());
        let sv = match self.o.svans_gang { None => self.svans_t(tl), Some(g) => g * (tl * 2.4 * PI).sin() * mjuk(kant / 0.3) };
        self.svansen(&mut p, sv);
        f.titt = [5. * rs * mjuk(kant / 0.2), 0.];
        p.x = x0 + (x1 - x0) * mjuk(tl / d);
        self.bojen(&mut p, 3.5 * rs * mjuk(kant / 0.35));
        (f, p)
    }
    /// filmHjalp().vinka(d, kaw)(tl): höger arm upp; vink_arm [bas, sving] (standard 92, 12); kaw > 0 = kawaii-ögon (Bulle, Igge)
    pub fn film_vinka(&self, vink_arm: [f64; 2], d: f64, kaw: f64, tl: f64) -> Fp {
        let upp = mjuk((tl / 0.4).min((d - tl) / 0.4));
        let prat = if kaw == 0. && tl > 0.5 && tl < 1.1 { ((tl - 0.5) / 0.6 * PI).sin() } else { 0. };
        let mut f = self.bl("glad", "jatteglad", prat);
        if kaw != 0. { f.kawaii = kaw * upp; }
        let mut p = self.p0();
        p.armar = [0., upp * (vink_arm[0] + vink_arm[1] * (tl * 13.).sin())]; p.luta = (tl * 7.).sin() * 2. * upp;
        self.oronen(&mut p, [-3. * upp, 3. * (tl * 6.).sin() * upp]); self.svansen(&mut p, self.svans_t(tl));
        (f, p)
    }
    /// filmHjalp().stilla(uttryck, pose)(tl)
    pub fn stilla(&self, uttryck: &str, pose: &str, tl: f64) -> Fp {
        let mut p = self.bpn(pose, 1.);
        self.svansen(&mut p, self.svans_t(tl));
        self.vila(&self.bl("neutral", uttryck, 1.), &p, tl)
    }
}
