//! Fönsterdelarna i 108 Bussen till bondgården: kon, grisen, hönan, fikapausen och lammet bredvid nallen. Allt står i en enda värld (px längs vägen),
//! så att landskapet går vidare i de raka klippen. Bara plattan: nallen ur Flow läggs på med ../lagg-pa-gard.py och ljudet med ../ljud/bygg-gard.py,
//! båda ur tiderna som skrivs med TIDER=mapp (gard-<del>.json, kamera-gard-<del>.txt).
use crate::{docka::{self, Docka, Lage}, farg, gulkrita, l, bump, fonster, mjuk};
use fframes::{Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::{Land, Prov, Ute};
use kresa_utsidan::{HEIGHT, WIDTH};
use kritan::kritan_ritar::{self as kr, Kritan, Ruta, Tider as Rit};
use std::f64::consts::{PI, TAU};

pub const GARDEN: Land = Land { bakgrund: "gard.jpg", nara: Some(("gard-gras.png", 498. / 253.)),
    saker: &[("gard-trad.png", 408. / 595., 1.0, 0.12), ("gard-buske.png", 527. / 290., 0.36, 0.15), ("gard-trad.png", 408. / 595., 0.8, 0.1), ("gard-buske-2.png", 527. / 290., 0.42, 0.1)], liv: None };
const PX_PER: f64 = 300.;
/// marken där djuren står, i fönstrets px (1640 × 830)
const MARK: f64 = 776.;

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Del { Kon, Grisen, Honan, Fika, LammA, LammB }
use Del::*;
pub const DELAR: [Del; 6] = [Kon, Grisen, Honan, Fika, LammA, LammB];
impl Del { pub fn namn(self) -> &'static str { match self { Kon => "kon", Grisen => "grisen", Honan => "honan", Fika => "fika", LammA => "lamm-a", LammB => "lamm-b" } } }

/// ett stopps tider (s på delens egen klocka). Det som inte finns i delen är 1e9
#[derive(Clone, Copy)]
struct T { broms: [f64; 2], k1: f64, vem: f64, late: f64, kliv: [f64; 2], pop: f64, namn: f64, handl: f64, m_handl: f64, kyck: f64, /* närbilden på djuret med den sanna saken, och Malin där */ fakta: [f64; 2], m_fakta: f64, mamma: f64, k2: f64, m_harm: f64, k3: f64, nick: f64, hejda: f64, tut: f64, aker: f64, slut: f64 }
const INGEN: f64 = 1e9;

fn stopp(d: Del) -> T {
    let r: [&str; 6] = match d { Kon => ["05", "06", "07", "08", "09", "10"], Grisen => ["11", "12", "13", "14", "15", "16"], _ => ["33", "34", "35", "37", "38", "39"] };
    let vem = 5.35; let giss = vem + l(r[0]);
    let pop = giss + 3.3; let namn = pop + 0.55;
    // en sann sak i närbild efter namnet, som räven i 106 (Sanna 2026-12-24: "add more facts to these sections"). Den gula konturen är klar innan klippet
    let f0 = namn + l(r[1]) + 0.95; let m_fakta = f0 + 0.6; let fakta = [f0, m_fakta + l(match d { Kon => "06b", Grisen => "12b", _ => "34b" }) + 0.7]; let handl = fakta[1] + 0.7;
    // Malin efter handlingen: kon har fått gräset i munnen, grisen har landat, hönan har pickat en gång
    let m_handl = handl + match d { Kon => 1.95, Grisen => 1.05, _ => 0.7 };
    let kyck = if d == Honan { m_handl + l("35") + 0.9 } else { INGEN };
    let mamma = if d == Honan { kyck + 0.6 + l("36") + 1.2 } else { INGEN };
    let k2 = if d == Honan { mamma + l("36b") + 1.0 } else { m_handl + l(r[2]) + 0.8 };
    // hönan: ingen närbild på nallen (Sanna 2026-12-23: "nallen nickar med - this dont add much value"), helbilden går vidare till hejdå
    let (m_harm, k3) = if d == Honan { (INGEN, k2) } else { (k2 + 0.9, k2 + 0.9 + l(r[3]) + 1.0) };
    let nick = k3 + 0.9; let hejda = nick + 0.4; let tut = hejda + l(r[4]) + 0.75; let aker = tut + 0.7;
    T { broms: [3., 5.], k1: 5., vem, late: giss + 0.55, kliv: [giss + 1.2, giss + 2.75], pop, namn, handl, m_handl, kyck, fakta, m_fakta, mamma, k2, m_harm, k3, nick, hejda, tut, aker, slut: rut(aker + l(r[5]) + 3.6) }
}
fn rut(t: f64) -> f64 { (t * 30.).round() / 30. }

pub struct Sak { bild: &'static str, kontur: &'static str, wh: [f64; 2], s: f64, mitt: [f64; 2], botten: &'static str, platta: &'static str, plr: [f64; 2], linje: &'static str, rit: f64, vanta: [f64; 2], r: [&'static str; 3] }
const SAKER: [Sak; 3] = [
    Sak { bild: "form-hostack.png", kontur: include_str!("../data/hostack.json"), wh: [1100., 887.], s: 0.8, mitt: [1215., 520.], botten: "#3F86D4", platta: "#5F9FE0", plr: [600., 430.], linje: "hsl(32 75% 26%)", rit: 4.2, vanta: [375., -230.], r: ["21", "22", "23"] },
    Sak { bild: "form-morot.png", kontur: include_str!("../data/morot.json"), wh: [556., 937.], s: 0.8, mitt: [1215., 480.], botten: "#A9D46C", platta: "#C6E594", plr: [520., 430.], linje: "hsl(20 80% 27%)", rit: 4.4, vanta: [400., 60.], r: ["24", "25", "26"] },
    Sak { bild: "form-lada.png", kontur: include_str!("../data/lada.json"), wh: [890., 874.], s: 0.82, mitt: [1190., 498.], botten: "#4DB8B4", platta: "#7ACFC9", plr: [610., 430.], linje: "hsl(6 62% 27%)", rit: 4.8, vanta: [400., -200.], r: ["27", "28", "29"] },
];
/// dörröppningen i form-lada.png, innanför den vita karmen (bildens px)
const DORR: &str = "M259 461 L254 560 L253 650 L255 750 L259 836.5 L632 836 L637 740 L637 600 L633 480 L632 460 L600 460 L520 457.5 L445 456.5 L380 456.5 L300 460 Z";      // över- och nederkanten följer karmen, annars syns två vita rester av mittstolpen
struct Tid { t0: f64, inn: f64, rit: [f64; 2], fraga: f64, fyll: [f64; 2], pop: f64, namn: f64, liv: f64, fakta: f64, /* kon vid höstacken och ladan (kliver fram), nästa sanna sak, och moroten upp ur jorden */ ko: f64, mer: f64, upp: f64, mer2: f64, slut: f64 }
struct FikaT { tid: Vec<Tid>, paus: f64, vill: f64, brum: f64, kul: f64, ner: [f64; 2], klunk: f64, dricker: f64, mjolk: f64, tack: f64, upp: [f64; 2], aker: f64, tut: f64, slut: f64 }
fn fikan(kritan: &mut Kritan<'static>) -> FikaT {
    let paus = 2.9; let vill = paus + l("17") + 0.4; let brum = vill + l("18") + 0.15; let kul = brum + 1.15;
    let ner = [kul + l("19") + 0.2, kul + l("19") + 1.7];
    let (mut t0, mut tid) = (ner[1] - 0.35, vec![]);
    let (mut klunk, mut dricker, mut mjolk, mut tack) = (0., 0., 0., 0.);
    for (i, k) in SAKER.iter().enumerate() {
        let inn = t0 + if i == 0 { 0.55 } else { 0.15 };
        let rit = [inn + 0.5, inn + 0.5 + k.rit];
        let fraga = rit[1] + 0.4;
        let f0 = fraga + l(k.r[0]) + 3.0;
        let fyll = [f0, f0 + 0.8]; let pop = fyll[1] + 0.4; let namn = pop + 0.25;
        // ladan: kon ställer sig i dörren, sedan kommer kycklingen
        let dorr = namn + l("28") + 0.4;
        let liv = if i == 2 { dorr + 2.6 + l("28b") + 0.5 } else { namn + l(k.r[1]) + 0.3 };
        // Malin efter handlingen: höet ger efter, moroten är nere, kycklingen har lagt sig
        let fakta = liv + [0.7, 1.7, 3.0][i];
        let efter = fakta + l(k.r[2]);
        // höstacken: kon kommer fram och äter höet. Moroten: blasten vajar, sedan dras moroten upp
        let (ko, mer, upp, mer2, mut slut) = match i { 0 => (efter + 0.7, efter + 2.1, INGEN, INGEN, efter + 2.1 + l("23b") + 1.6),
            1 => { let mer = efter + 0.7; let upp = mer + l("26b") + 0.5; (INGEN, mer, upp, upp + 1.1, upp + 1.1 + l("26c") + 1.2) }
            _ => (dorr, dorr + 2.6, INGEN, INGEN, 0.) };
        if i == 2 { klunk = fakta + l(k.r[2]) + 1.5; dricker = klunk + 0.6; mjolk = dricker + l("30") + 0.6; tack = mjolk + l("30b") + 0.9; slut = 1e9; }
        let (s, [w, h], m) = (k.s, k.wh, k.mitt); let a = [s, 0., 0., s, m[0] - s * w / 2., m[1] - s * h / 2.];
        kritan.teckning(&format!("form{i}"), k.bild, &kr::kontur(k.kontur), Ruta { ox: 0., oy: 0., w, h, W: w, H: h }, move |_| a, Rit { inn: [inn, inn + 0.4], rit, vanta: [rit[1] + 0.1, rit[1] + 0.9], ut: [f0, f0 + 0.8] }, fyll, k.vanta, k.linje);
        tid.push(Tid { t0, inn, rit, fraga, fyll, pop, namn, liv, fakta, ko, mer, upp, mer2, slut });
        t0 = slut;
    }
    let upp = [tack + 1.4, tack + 2.7]; let aker = upp[1] + 0.4; let tut = aker + l("32") + 0.15;
    FikaT { tid, paus, vill, brum, kul, ner, klunk, dricker, mjolk, tack, upp, aker, tut, slut: rut(tut + 2.1) }
}

pub struct FonsterFilm { del: Del, prov: Prov, kritan: Kritan<'static>, fika: FikaT, t: Vec<T>, vag: Vec<Vec<f64>>, s0: Vec<f64>, ko: Docka, gris: Docka, hona: Docka, lamm: Docka }

/// lammet bredvid nallen: står i bussen, i bildens px (fötterna under bildkanten)
const LAMM_X: f64 = 1390.; const LAMM_Y: f64 = 1265.; const LAMM_S: f64 = 0.92;

impl FonsterFilm {
    pub fn new(del: Del) -> Self {
        let mut kritan = Kritan::new(); let fika = fikan(&mut kritan);
        let tomt = T { broms: [0.4, 2.4], k1: INGEN, vem: INGEN, late: INGEN, kliv: [INGEN; 2], pop: INGEN, namn: INGEN, handl: INGEN, m_handl: INGEN, kyck: INGEN, fakta: [INGEN; 2], m_fakta: INGEN, mamma: INGEN, k2: INGEN, m_harm: INGEN, k3: INGEN, nick: INGEN, hejda: INGEN, tut: INGEN, aker: INGEN, slut: 0. };
        // lammet: a = bussen bromsar och nallen blir häpen. b = står, närbild på nallen, sedan tut och iväg
        let k2 = 1.0 + l("45") + 1.3; let m_harm = k2 + 0.7; let k3 = m_harm + l("46") + 1.1; let tut = k3 + 0.5; let aker = tut + 0.7;
        let t: Vec<T> = DELAR.iter().map(|&d| match d {
            Fika => T { tut: fika.tut, aker: fika.aker, slut: fika.slut, ..tomt },
            LammA => T { broms: [1.2, 3.0], namn: 1.6, slut: 5.0, ..tomt },
            LammB => T { broms: [-2., -1.], pop: 0.15, namn: 1.0, k2, m_harm, k3, tut, aker, handl: aker + l("48") + 1.6, slut: rut(aker + l("48") + 1.6 + l("47") + 3.4), ..tomt },
            _ => stopp(d) }).collect();
        let mut prov = Prov::new(); prov.djur = false; prov.land = GARDEN;
        let mut f = FonsterFilm { del, s0: vec![prov.s_px(21.2)], prov, kritan, fika, t, vag: vec![], ko: docka::kon(), gris: docka::grisen(), hona: docka::honan(), lamm: docka::lammet() };
        for i in 0..DELAR.len() {
            let mut v = vec![0.]; for j in 1..(f.t[i].slut * 120.) as usize + 2 { v.push(v[j - 1] + PX_PER * f.fart_i(i, j as f64 / 120.) / 120.); }
            let n = f.s0[i] + v[(f.t[i].slut * 120.).round() as usize]; f.vag.push(v); f.s0.push(n);
        }
        f
    }
    fn i(&self) -> usize { self.del as usize }
    fn fart_i(&self, i: usize, t: f64) -> f64 { let q = &self.t[i]; if t < q.broms[1] { 1. - mjuk((t - q.broms[0]) / (q.broms[1] - q.broms[0])) } else { mjuk((t - q.tut - 0.1) / 1.5) } }
    pub fn fart(&self, t: f64) -> f64 { self.fart_i(self.i(), t) }
    fn s_i(&self, i: usize, t: f64) -> f64 { let v = &self.vag[i]; self.s0[i] + v[((t * 120.).round() as usize).min(v.len() - 1)] }
    fn s(&self, t: f64) -> f64 { self.s_i(self.i(), t) }
    /// var fönstret står vid stopp i
    fn s_stopp(&self, i: usize) -> f64 { self.s_i(i, self.t[i].broms[1].max(0.) + 0.1) }

    /// framkomsten: 0 bakom gömstället, 1 framme, och benen medan djuret går
    fn gang(&self, q: &T, t: f64, steg: f64, lyft: f64) -> (f64, [f64; 4], f64) {
        let u = (t - q.kliv[0] - 0.3) / (q.kliv[1] - q.kliv[0] - 0.3); let gar = mjuk(u / 0.12) * mjuk((1. - u) / 0.12);
        let b = |f: f64| lyft * gar * (TAU * steg * (t - q.kliv[0]) + f).sin().max(0.);
        (mjuk(u), [b(0.), b(PI), b(PI), b(0.)], -0.25 * lyft * gar * (TAU * steg * (t - q.kliv[0])).sin().abs())
    }
    fn bas(&self, q: &T, t: f64, f: f64) -> Lage {
        let blink = [q.kliv[1] + 0.25, q.pop + 1.6, q.pop + 4.7, q.kyck + 2.3, q.k3 + 0.5, q.tut + 0.4, q.tut + 3.1].iter().map(|&b| { let u = (t - b) / 0.2; if (0. ..=1.).contains(&u) { (PI * u).sin() } else { 0. } }).fold(0., f64::max);
        Lage { andas: 0.01 * (TAU * t / 2.7 + f).sin(), svans: 7. * (TAU * t / 2.2 + f).sin(), ora: 4. * (TAU * t / 3.1 + f).sin() + 10. * bump(t, q.pop, 0.5), skala: 1. + 0.07 * bump(t, q.pop, 0.45),
            bl: 1. - blink, glad: fonster(t, q.pop, q.handl, 0.3).max(mjuk((t - q.k3) / 0.3)), hdy: 34. * bump(t, q.nick, 0.6) + 26. * bump(t, q.nick + 0.65, 0.55), gul: [t - q.pop, 17.], ..Default::default() }
    }
    fn bild<'a>(&self, fil: &str, bh: f64, x: f64, y: f64, h: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - h * bh / 2.} y={y - h} width={h * bh} height={h} preserveAspectRatio="none" />)).into() }

    /// stopp 1: svansen vid buskens kant, kon går fram, tar en tuss gräs och tuggar
    fn kon<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let q = &self.t[0]; let (k, ben, ned) = self.gang(q, t, 1.5, 30.);
        let (x, s) = (1315. + (985. - 1315.) * k, 0.38 + 0.4 * k); let y = MARK - 26. * (1. - k);
        let u = t - q.handl; let ner = fonster(u, 0., 1.35, 0.75);
        let tugg = fonster(t, q.handl + 1.9, q.k3 - 0.5, 0.3); let v = TAU * 1.5 * t;
        let mut l = self.bas(q, t, 0.); l.ben = ben; l.ned = ned; l.hdy += 190. * ner; l.huvud = -7. * ner; l.mdx = 8. * tugg * v.sin(); l.gap = 0.8 * fonster(u, 0.7, 1.15, 0.2) + 0.3 * tugg * (0.5 - 0.5 * (2. * v).cos());
        let v = t - q.m_fakta; l.huvud += 4. * (TAU * 0.8 * v).sin() * fonster(v, 0.3, 1.5, 0.3); l.ora += 16. * (TAU * 1.3 * v).sin() * fonster(v, 1.8, 3.9, 0.25);      // hornen, sedan öronen
        l.tuss = fonster(u, 1.25, 1e3, 0.25) * (1. - mjuk((u - 2.6) / 2.8)); l.hdy += 5. * tugg * (2. * v).sin();
        let gomd = mjuk((t - q.kliv[0]) / 0.3);
        let djur = if t >= q.kliv[0] + 0.3 { self.ko.rita(&l, x, y, s, ctx) } else { self.rumpa(t, gomd, ctx) };
        // tuvan kon äter av: lägre när en tuss är borta
        let tuva = self.bild("gard-gras.png", 498. / 253., 805., MARK + 22., 96. - 26. * mjuk((u - 1.2) / 0.3), ctx);
        fframes::svgr!(<g>{djur}{self.bild("gard-buske-nara.png", 527. / 290., 1262., MARK + 14., 318., ctx)}{tuva}</g>)
    }
    /// kon bakom busken före svaret: rumpan sticker upp och svansen hänger i en båge med roten bakom kroppen (Sanna 27/12: "ko svans looks odd").
    /// gomd 0–1: hon duckar bakom busken innan hela kon tar över
    fn rumpa<'a>(&self, t: f64, gomd: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let sv = (TAU * t / 1.9).sin(); let b = 10. * (TAU * t / 1.9 - 0.9).sin();      // tofsen släpar efter
        let (x, y, s) = (1345. - 90. * gomd, MARK - 22. + 125. * gomd, 0.52);
        let d = format!("M0 0 C40 -14 66 14 70 62 C74 104 {:.1} 128 {:.1} 172", 66. + 0.4 * b, 80. + b); let (tx, ty) = (80. + b, 172.);
        let tofs = format!("M{:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} Z", tx, ty - 12., tx + 26., ty + 6., tx + 24., ty + 38., tx + 6., ty + 66., tx - 18., ty + 44., tx - 24., ty + 10., tx, ty - 12.);
        let tr = format!("translate({:.1} {:.1}) rotate({:.2}) scale(0.66)", x + 255. * s, y - 410. * s, -11. + 5. * sv);
        fframes::svgr!(<g clip-path="url(#bakom-busken)"><clipPath id="bakom-busken"><rect x="700" y="-200" width="1200" height={MARK - 45. + 200.} /></clipPath><g transform={tr} stroke-linecap="round" stroke-linejoin="round" fill="none">
            <path d={d.clone()} stroke="#FFFFFF" stroke-width="32" /><path d={tofs.clone()} stroke="#FFFFFF" stroke-width="13" fill="#FFFFFF" />
            <path d={d.clone()} stroke="#CDBBA6" stroke-width="20" /><path d={d} stroke="#EEDCC5" stroke-width="15" /><path d={tofs} fill="#2B2826" />
        </g>{self.ko.del("body", 0.8 * sv, x, y, s, ctx)}</g>)
    }
    fn gris_plats(&self, t: f64) -> (f64, f64, f64, f64) {      // x, höjd över marken, skala, gång
        let q = &self.t[1]; let (k, _, _) = self.gang(q, t, 1.9, 30.); let u = t - q.handl;
        let h = (u - 0.28) / 0.7; let h2 = (u - 1.75) / 0.5;
        let luft = if (0. ..1.).contains(&h) { 185. * 4. * h * (1. - h) } else if (0. ..1.).contains(&h2) { 80. * 4. * h2 * (1. - h2) } else { 0. };
        (1470. + (1205. - 1470.) * k - 275. * h.clamp(0., 1.), luft, 0.4 + 0.28 * k, k)
    }
    /// stopp 2: knorren bakom staketet, grisen går fram och hoppar i leran
    fn grisen<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let q = &self.t[1]; let (_, ben, ned) = self.gang(q, t, 1.9, 28.); let (x, luft, s, k) = self.gris_plats(t); let u = t - q.handl;
        let mut l = self.bas(q, t, 1.); l.ben = ben; l.ned = ned;
        let v = t - q.m_fakta; let sniff = fonster(v, 2.1, 3.5, 0.15); l.hdy += sniff * (10. * (TAU * 2.6 * v).sin() - 8.); l.huvud += 5. * sniff; l.ora += 9. * sniff;      // luktar i luften
        let lan = [0.98, 2.25]; let platt = bump(u, 0., 0.3) + bump(u, lan[0], 0.32) + 0.6 * bump(u, lan[1], 0.3);
        l.andas -= 0.12 * platt; l.ora += 0.09 * luft; l.prick = mjuk((u - lan[0] - 0.05) / 0.12); if u > lan[0] { l.glad = 1.; } l.gap = 0.8 * fonster(u, 0.35, 1.5, 0.15);
        let djur = if t >= q.kliv[0] + 0.3 { self.gris.rita(&l, x, MARK - 22. * (1. - k) - luft, s, ctx) }
            else { self.gris.del("svans-nara", 14. * (TAU * t / 0.9).sin() * fonster(t, 5.0, q.kliv[0], 0.3) + 4. * (TAU * t / 2.).sin(), 1455., MARK - 222. + 130. * mjuk((t - q.kliv[0]) / 0.35), 0.85, ctx) };
        let (lx, lw, lh) = (905., 640., 104.);
        let lera = |id: &str, y0: f64| ctx.get_image("gard-lera.png").map(|im| fframes::svgr!(<g><clipPath id={id.to_string()}><rect x="0" y={y0} width="1640" height="900" /></clipPath><g clip-path={format!("url(#{id})")}><image href={im.href()} x={lx - lw / 2.} y={MARK - lh / 2. - 4.} width={lw} height={lh} preserveAspectRatio="none" /></g></g>));
        // lerstänk åt sidorna, i en båge ner i pölen och gräset
        let stank: Vec<Svgr<'a>> = lan.iter().enumerate().flat_map(|(n, &a)| (0..12).filter_map(move |i| { let v = (u - a) / 0.62; if !(0. ..1.).contains(&v) { return None; }
            let g = i as f64; let sida = if i % 2 == 0 { -1. } else { 1. }; let bred = (170. + 26. * g) * if n == 0 { 1. } else { 0.6 }; let hog = (90. + 17. * ((g * 5.) % 7.)) * if n == 0 { 1. } else { 0.55 };
            Some(fframes::svgr!(<ellipse cx={930. + sida * (120. + bred * v)} cy={MARK - 6. - hog * 4. * v * (1. - v)} rx={(15. - 0.6 * g) * (1. - 0.3 * v)} ry={(12. - 0.4 * g) * (1. - 0.3 * v)} fill="#7B4526" />)) })).collect();
        fframes::svgr!(<g>{Svgr::from(lera("lera-hel", 0.))}{djur}
            {if u > lan[0] - 0.02 && luft < 5. { Svgr::from(lera("lera-fram", MARK - 9.)) } else { Svgr::empty() }}{stank}
            {self.bild("gard-buske-nara.png", 527. / 290., 1530., MARK + 4., 292., ctx)}{self.bild("gard-staket.png", 1231. / 324., 1668., MARK + 18., 226., ctx)}</g>)
    }
    /// stopp 3: kammen bakom korgen, hönan går fram och pickar tre gånger, och kycklingen tittar fram
    fn honan<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let q = &self.t[2]; let (k, ben, ned) = self.gang(q, t, 2.1, 46.); let u = t - q.handl;
        let (x, s) = (1440. + (985. - 1440.) * k, 0.31 + 0.24 * k);
        let mut l = self.bas(q, t, 2.); l.ben = ben; l.ned = ned; l.huvud += 5. * (TAU * 2.1 * t).sin() * fonster(t, q.kliv[0], q.kliv[1], 0.2);
        let v = t - q.m_fakta; l.huvud += 7. * (TAU * 1.5 * v).sin() * fonster(v, 0.5, 2.4, 0.25);      // kammen gungar
        let mam = fonster(t, q.mamma - 0.3, q.k2 - 0.2, 0.3); l.huvud += 9. * mam; l.hdx += 14. * mam; l.glad = l.glad.max(mam);      // lutar huvudet mot kycklingen
        let p: f64 = PICK.iter().map(|&a| fonster(u, a - 0.24, a + 0.1, 0.22)).sum::<f64>().min(1.);
        // kroppen lutar men sjunker inte: benen syns hela tiden, och huvudet når ner till gruset
        l.lut = 38. * p; l.huvud += 26. * p; l.hdx = -140. * p; l.hdy += 200. * p; l.svans += 8. * p;
        let gomd = mjuk((t - q.kliv[0]) / 0.35);
        // bara kammen över kanten: huvudet guppar upp och ner bakom korgen
        let djur = if t >= q.kliv[0] + 0.3 { self.hona.rita(&l, x, MARK - 20. * (1. - k), s, ctx) }
            else { self.hona.del("huvud", 4. * (TAU * t / 1.3).sin(), 1440., MARK - 180. - 26. * (TAU * t / 1.3).sin().max(-0.4) * mjuk((t - 1.) / 0.5) + 120. * gomd, 0.58, ctx) };
        let ku = t - q.kyck; let kv = mjuk((ku + 0.1) / 1.0); let vagg = 6. * (TAU * 2.6 * ku).sin() * bump(ku, 0., 0.95);
        let knick = 10. * bump(t, q.nick + 0.15, 0.5); let bl = 1. - bump(ku, 1.9, 0.2) - bump(t, q.k3 + 1.2, 0.2);
        let kyckling = if ku > -0.1 { docka::kyckling(1085. + 205. * kv, MARK + 12. - 10. * bump(ku, 0.95, 0.35) - 22. * bump(t, q.mamma + 1.1, 0.3) - 16. * bump(t, q.mamma + 1.45, 0.28), 172., vagg - knick, bl, ctx) } else { Svgr::empty() };
        let korg = self.bild("gard-korg.png", 314. / 158., 1440., MARK + 14., 285., ctx);
        let grus = ctx.get_image("gard-grus.png").map(|im| fframes::svgr!(<image href={im.href()} x="610" y={MARK - 34.} width="440" height="82" preserveAspectRatio="none" />));
        fframes::svgr!(<g>{self.bild("gard-hostack.png", 1100. / 887., -195., MARK - 34., 290., ctx)}{Svgr::from(grus)}{if ku > -0.1 { fframes::svgr!(<g>{korg}{kyckling}{djur}</g>) } else { fframes::svgr!(<g>{djur}{korg}</g>) }}</g>)
    }
    /// den röda traktorn långt bort på fältet, mellan grisen och hönan: möter bussen (kör åt vänster) och är borta innan Malin frågar.
    /// g = 0 i skarven mellan de två delarna
    fn traktorn<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let g = match self.del { Grisen => t - self.t[1].slut, Honan => t, _ => return Svgr::empty() };
        const S: f64 = 0.19; const FART: f64 = 200.; let x = 960. - FART * g; if !(-160. ..1800.).contains(&x) { return Svgr::empty(); }
        let hjul = |fil: &str, c: [f64; 2], r: f64| { let v = (FART * g / (r * S)).to_degrees(); ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("rotate({v:.1} {} {})", c[0], c[1])} width="1152" height="864" />)) };
        let skak = 5. * (TAU * 2.3 * g).sin();
        fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({} {S}) translate(-576 -776)", 505. + 3. * (TAU * g / 4.1).sin(), -S)}>
            <ellipse cx="600" cy="778" rx="430" ry="22" fill="#3F6B2A" opacity="0.35" />
            <g transform={format!("translate(0 {skak:.1})")}>{Svgr::from(ctx.get_image("gard-traktor-kropp.png").map(|im| fframes::svgr!(<image href={im.href()} width="1152" height="864" />)))}</g>
            {Svgr::from(hjul("gard-traktor-hjul-1.png", [336., 577.], 199.))}{Svgr::from(hjul("gard-traktor-hjul-2.png", [884.5, 644.5], 130.5))}
        </g>)
    }
    fn varld<'a>(&self, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let i = self.i(); let ut: Vec<Svgr<'a>> = (0..3).filter_map(|j| {
            let x = self.s_stopp(j) - s; if !(-1900. ..2300.).contains(&x) { return None; }
            let u = if j == i { t } else if j < i { self.t[j].slut } else { 0. };
            let d = match j { 0 => self.kon(u, ctx), 1 => self.grisen(u, ctx), _ => self.honan(u, ctx) };
            Some(fframes::svgr!(<g transform={format!("translate({x:.1} 0)")}>{d}</g>)) }).collect();
        fframes::svgr!(<g>{self.traktorn(t, ctx)}{ut}</g>)
    }

    /// kameran: (punkt, zoom), hålls inom plattan
    fn kamera(&self, t: f64) -> ([f64; 2], f64) {
        let q = &self.t[self.i()];
        let (c, z) = if t >= q.k2 && t < q.k3 {
            // närbild på nallen: utsnittet slutar före djuret (eller lammet bredvid)
            let v = match self.del { Kon => Prov::i_bild([985. - 499. * 0.78, 0.])[0] - 24., Grisen => Prov::i_bild([930. - 447. * 0.68, 0.])[0] - 24., Honan => Prov::i_bild([985. - 413. * 0.55, 0.])[0] - 24., _ => LAMM_X - 523. * LAMM_S - 20. };
            ([v / 2., 560.], 1920. / v)
        } else if t >= q.fakta[0] && t < q.fakta[1] {
            // den sanna saken: hornen och öronen, trynet, kammen
            (Prov::i_bild(match self.del { Kon => [815., 420.], Grisen => [1070., 520.], _ => [890., 400.] }), 2.1)
        } else if t >= q.mamma - 0.5 && t < q.k2 { (Prov::i_bild([1075., 560.]), 1.75)      // hönan och kycklingen
        } else if t >= q.k1 && t < q.k2 {
            let u = mjuk((t - q.kliv[0]) / (q.kliv[1] - q.kliv[0] - 0.1)); let d = Prov::i_bild(match self.del { Kon => [1500., MARK - 130.], Grisen => [1440., MARK - 220.], _ => [1440., MARK - 260.] });
            ([d[0] + (960. - d[0]) * u, d[1] + (540. - d[1]) * u], 2.0_f64.powf(1. - u))
        } else { ([960., 540.], 1.) };
        let (hx, hy) = (960. / z, 540. / z); ([c[0].clamp(hx, 1920. - hx), c[1].clamp(hy, 1080. - hy)], z)
    }

    fn gardin(&self, t: f64) -> f64 { let f = &self.fika; mjuk((t - f.ner[0]) / (f.ner[1] - f.ner[0])) - mjuk((t - f.upp[0]) / (f.upp[1] - f.upp[0])) }
    /// kon i fikapausen: går fram från höger (x0) till x, fötterna på y. Vid höstacken äter den, i ladans dörr tittar den ut
    fn fika_ko<'a>(&self, i: usize, t: f64, [x0, x]: [f64; 2], y: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (f, d) = (&self.fika, &self.fika.tid[i]); if t < d.ko { return Svgr::empty(); }
        let gul = if i == 2 { f.mjolk + 1.2 } else { INGEN };      // "… kommer från kon!"
        let q = T { kliv: [d.ko - 0.3, d.ko + if i == 0 { 1.4 } else { 1.6 }], pop: gul, k3: INGEN, tut: INGEN, ..self.t[3] };
        let (k, ben, ned) = self.gang(&q, t, 1.9, 30.); let mut l = self.bas(&q, t, 0.4); l.ben = ben; l.ned = ned;
        if i == 0 { let u = t - d.mer; let ner = mjuk((u - 1.3) / 0.6); let tugg = ner * mjuk((u - 1.9) / 0.3); let v = TAU * 1.5 * t; l.hdy += 150. * ner + 5. * tugg * (2. * v).sin(); l.huvud -= 5. * ner; l.mdx = 8. * tugg * v.sin(); l.gap = 0.3 * tugg * (0.5 - 0.5 * (2. * v).cos()); }
        else { l.hdy += 30. * bump(t, d.mer + 1.7, 0.6); l.glad = 1.; l.bl *= 1. - fonster(t, d.fakta, d.fakta + crate::l(SAKER[2].r[2]), 0.15); }      // blundar på "Här sover djuren"
        self.ko.rita(&l, x0 + (x - x0) * k, y, s, ctx)
    }
    /// saken när den är ifylld: höstacken ger efter mjukt, moroten sjunker ner i jorden, kycklingen lägger sig vid ladan
    fn sak<'a>(&self, i: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (k, d) = (&SAKER[i], &self.fika.tid[i]); if t < d.fyll[1] { return Svgr::empty(); }
        let u = t - d.liv; let s = k.s * (1. + 0.07 * bump(t, d.pop, 0.45)); let ([w, h], m) = (k.wh, k.mitt); let fot = m[1] + k.s * h / 2.;
        // gul kritkontur när barnet får svaret, bakom saken och i samma rörelse
        let bild = || ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} width={w} height={h} />));
        let bild = || fframes::svgr!(<g>{gulkrita::kontur("sak", bild().into_iter().collect(), t - d.pop, 17. / k.s, [w / 2., h / 2.], [0., 0., w, h])}{Svgr::from(bild())}</g>);
        match i {
            0 => { let e = mjuk(u / 0.4) * (0.5 - 0.5 * (TAU * u / 1.9).cos()) * 0.055;
                fframes::svgr!(<g><g transform={format!("translate({} {fot:.1}) scale({:.4} {:.4}) translate({} {})", m[0], s * (1. + 0.7 * e), s * (1. - e), -w / 2., -h)}>{bild()}</g>{self.fika_ko(0, t, [2150., 1645.], fot + 6., 0.5, ctx)}</g>) }
            1 => { // jorden kommer upp underifrån, sedan sjunker moroten: bara blasten syns. Allt under jordens överkant döljs av jorden
                let dra = mjuk((t - d.upp) / 0.7); let jord = mjuk(u / 0.6) * (1. - 0.42 * dra); let ner = mjuk((u - 0.55) / 1.1) * (1. - dra); let vaj = 5. * (TAU * 0.9 * (t - d.mer)).sin() * fonster(t, d.mer, d.upp, 0.4); let (jw, jh) = (1120., 425.); let jy = 936. - jh * jord + 60.;
                let y = m[1] + 322. * ner - 26. * bump(u, 0.35, 0.3);
                fframes::svgr!(<g><clipPath id="over-listen"><rect x="0" y="-100" width="1920" height="1042" /></clipPath><g clip-path="url(#over-listen)"><g transform={format!("translate({} {y:.1}) rotate({:.2}) scale({s:.4}) translate({} {})", m[0], vaj + 2.5 * (TAU * 2.2 * u).sin() * bump(u, 0.55, 1.1) + 3. * (TAU * 2.4 * (t - d.upp)).sin() * bump(t, d.upp, 0.9), -w / 2., -h / 2.)}>{bild()}</g>
                    {Svgr::from(ctx.get_image("gard-jord.png").map(|im| fframes::svgr!(<image href={im.href()} x={m[0] - jw / 2.} y={jy} width={jw} height={jh} opacity={if u > 0. { 1. } else { 0. }} preserveAspectRatio="none" />)))}</g></g>) }
            _ => { let v = (u / 1.9).clamp(0., 1.); let ner = mjuk((u - 2.0) / 0.6); let x = 1870. + (1560. - 1870.) * mjuk(v); let gar = if v < 1. && v > 0. { 1. } else { 0. };
                let y = fot + 22. - 12. * gar * (TAU * 2.4 * u).sin().abs() + 19. * ner; let bl = 1. - mjuk((u - 2.3) / 0.35);
                // dörrarna är bildens egna: varje halva glider in bakom väggen, och det är mörkt innanför. Kon kommer inifrån, bakom den högra dörrkarmen
                let upp = mjuk((t - d.ko) / 0.6); let karm = m[0] + (635. - w / 2.) * k.s;
                let halva = |id: &str, x: f64, bredd: f64, dx: f64| fframes::svgr!(<g transform={format!("translate({:.1} 0)", dx * upp)}><clipPath id={id.to_string()}><rect x={x} y="450" width={bredd} height="390" /></clipPath><g clip-path={format!("url(#{id})")}>{Svgr::from(ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} width={w} height={h} />)))}</g></g>);
                let dorr = if upp > 0. { fframes::svgr!(<g><clipPath id="dorren"><path d={DORR} /></clipPath><g clip-path="url(#dorren)"><path d={DORR} fill="#4A332B" />{halva("dorr-v", 250., 195., -195.)}{halva("dorr-h", 445., 195., 195.)}</g></g>) } else { Svgr::empty() };
                fframes::svgr!(<g><g transform={format!("translate({} {}) scale({s:.4}) translate({} {})", m[0], m[1], -w / 2., -h / 2.)}>{bild()}{dorr}</g>
                    <clipPath id="karmen"><rect x="0" y="0" width={karm} height="1080" /></clipPath><g clip-path="url(#karmen)">{self.fika_ko(2, t, [1580., 1331.], fot - 10., 0.4, ctx)}</g>
                    <clipPath id="pa-marken"><rect x="0" y="0" width="1920" height={fot + 24.} /></clipPath>
                    {if u > 0. { fframes::svgr!(<g clip-path="url(#pa-marken)">{docka::kyckling(x, y, /* liten bredvid kon */ 130. * (1. + 0.02 * ner * (TAU * u / 2.6).sin()), 5. * gar * (TAU * 2.4 * u).sin() - 5. * ner, bl, ctx)}</g>) } else { Svgr::empty() }}</g>) }
        }
    }
    fn fika_over<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (f, g) = (&self.fika, self.gardin(t)); if g <= 0. { return Svgr::empty(); }
        let i = f.tid.iter().rposition(|d| t >= d.t0).unwrap_or(0); let k = &SAKER[i]; let nere = t >= f.tid[0].t0; let dy = -922. * (1. - g);
        // mjukt färgbyte mellan sakerna, samma som i 104 och 106 (../../fika/src/farg.rs)
        let (fran, till, u, kvar) = if i + 1 < f.tid.len() && t > f.tid[i + 1].t0 - farg::FORE { let t0 = f.tid[i + 1].t0; (i, i + 1, farg::byte(t, t0), farg::kvar(t, t0)) }
            else if i > 0 && t < f.tid[i].t0 + farg::EFTER { (i - 1, i, farg::byte(t, f.tid[i].t0), 1.) } else { (i, i, 0., 1.) };
        let (a, b) = (&SAKER[fran], &SAKER[till]);
        let (botten, platta) = (farg::blanda(a.botten, b.botten, u), farg::blanda(a.platta, b.platta, u));
        let [cx, cy, rx, ry] = [[a.mitt[0], b.mitt[0]], [a.mitt[1], b.mitt[1]], [a.plr[0], b.plr[0]], [a.plr[1], b.plr[1]]].map(|[x, y]| x + (y - x) * u);
        let fonster = self.fonstret(ctx);
        let krita = if nere { fframes::svgr!(<g>{self.kritan.rita(ctx, t)}</g>) } else { Svgr::empty() };
        fframes::svgr!(<g>
            <clipPath id="gardinen"><rect x="36" y="30" width="1848" height="940" rx="60" /></clipPath>
            <g clip-path="url(#gardinen)"><g transform={format!("translate(0 {dy:.1})")}>
                <rect x="36" y="966" width="1848" height="12" fill="#5A3A22" opacity="0.16" />
                <rect x="36" y="-900" width="1848" height="1840" fill={botten} /><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={platta} />
                <g opacity={kvar}>{if nere { self.sak(i, t, ctx) } else { Svgr::empty() }}</g>
                <rect x="36" y="936" width="1848" height="30" fill="#E8CFA4" /><rect x="36" y="958" width="1848" height="8" fill="#CFAE7C" />
            </g></g>
            {fonster}{krita}
        </g>)
    }
    fn fonstret<'a>(&self, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image("buss-fonster-ny.png").map(|im| { let (fx, fy) = (1848. / 1661., 940. / 827.); fframes::svgr!(<image href={im.href()} x={36. - 129. * fx} y={30. - 125. * fy} width={1920. * fx} height={1080. * fy} preserveAspectRatio="none" />) }).into() }
    /// lammet står bredvid nallen, tittar på nallen och ut, och gungar mjukt med bussen
    fn lamm_over<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let q = &self.t[5]; let f = self.fart(t); let mut l = self.bas(q, t, 0.5);
        l.glad = 1.; l.huvud = -5. * fonster(t, 1.2, 3.2, 0.5) + 2.5 * (TAU * t / 3.4).sin() * (1. + f); l.ora += 5. * f * (TAU * 1.1 * t).sin(); l.svans *= 1.6;
        let vagg = 1.6 * f * (TAU * 0.55 * t).sin(); let y = LAMM_Y - 16. * bump(t, 0.55, 0.35) + 2.5 * f * (TAU * 1.7 * t).sin();
        fframes::svgr!(<g><g transform={format!("rotate({vagg:.2} {LAMM_X} {LAMM_Y})")}>{self.lamm.rita(&l, LAMM_X, y, LAMM_S, ctx)}</g></g>)
    }

    /// Malins repliker och effekterna (tid, fil, dB), bussens inbromsning och tut, och nallens tider: allt ljudet och nallen behöver
    pub fn skriv(&self, mapp: &str) {
        let i = self.i(); let q = &self.t[i]; let n = self.del.namn();
        let mut m: Vec<(f64, &str)> = vec![]; let mut e: Vec<(f64, &str, f64)> = vec![];
        let mut tid: Vec<(String, f64)> = vec![]; let f = &self.fika;
        match self.del {
            Fika => {
                m.extend([(f.paus, "17"), (f.vill, "18"), (f.kul, "19"), (f.tid[0].rit[0] + 0.3, "20"), (f.dricker, "30"), (f.mjolk, "30b"), (f.tid[0].mer, "23b"), (f.tid[1].mer, "26b"), (f.tid[1].mer2, "26c"), (f.tid[2].mer, "28b"), (f.tack, "31"), (f.aker, "32")]);
                e.extend([(f.brum, "nalle-glad/nalle-glad-1", -10.1), (f.ner[0], "prassel-tyg/prassel-tyg-1", -10.), (f.upp[0], "prassel-tyg/prassel-tyg-1", -10.), (f.klunk, "slurp/slurp-5", -14.), (f.tack + 1.0, "nalle-nojd/nalle-nojd-2", -14.), (f.tut, "leksakstut/leksakstut-2", -6.)]);
                for (j, d) in f.tid.iter().enumerate() {
                    m.extend([(d.fraga, SAKER[j].r[0]), (d.namn, SAKER[j].r[1]), (d.fakta, SAKER[j].r[2])]);
                    e.extend([(d.rit[0], ["krita-ritar/krita-ritar-1", "krita-ritar/krita-ritar-2", "krita-ritar/krita-ritar-3"][j], -7.), (d.fyll[0] + 0.2, "pling/pling-1", -12.), (d.pop, "pop/pop-2", -5.)]);
                    for (a, b) in [("t0", d.t0), ("inn", d.inn), ("rit0", d.rit[0]), ("rit1", d.rit[1]), ("fraga", d.fraga), ("fyll", d.fyll[0]), ("pop", d.pop), ("namn", d.namn), ("liv", d.liv), ("fakta", d.fakta), ("ko", d.ko), ("mer", d.mer), ("upp", d.upp), ("sakslut", d.slut)] { tid.push((format!("{a}_{j}"), b)); }
                }
                e.extend([(f.tid[0].fakta + 0.9, "nalle-nojd/nalle-nojd-1", -13.), (f.tid[1].liv + 1.5, "glimt/glimt-1", -10.), (f.tid[1].liv + 0.6, "prassel-tyg/prassel-tyg-1", -20.), (f.tid[0].mer + 1.8, "prassel-ho/prassel-ho-1", -14.), (f.tid[0].mer + 2.0, "triceratops-tugg/triceratops-tugg-1", -14.), (f.tid[1].mer + 0.2, "prassel-lov/prassel-lov-1", -18.), (f.tid[1].upp + 0.3, "plopp/plopp-1", -8.), (f.tid[1].mer2 + l("26c") + 0.1, "nalle-mums/nalle-mums-1", -13.), (f.mjolk + l("30b") + 0.05, "mu/mu-3", -13.), (f.tid[2].liv + 0.4, "pip/pip-1", -14.), (f.tid[2].liv + 1.4, "pip/pip-1", -17.)]);
                for (a, b) in [("paus", f.paus), ("vill", f.vill), ("brum", f.brum), ("kul", f.kul), ("ner0", f.ner[0]), ("ner1", f.ner[1]), ("klunk", f.klunk), ("dricker", f.dricker), ("mjolk", f.mjolk), ("tack", f.tack), ("upp0", f.upp[0]), ("upp1", f.upp[1]), ("aker", f.aker), ("tut", f.tut)] { tid.push((a.into(), b)); }
            }
            LammA => { m.push((q.namn, "40")); e.push((q.broms[1] - 0.5, "nalle-oj/nalle-oj-5", -13.)); }
            LammB => { m.extend([(q.namn, "45"), (q.m_harm, "46"), (q.aker, "48"), (q.handl, "47")]);
                e.extend([(q.pop, "pop/pop-2", -3.1), (q.pop + 0.25, "ba-fniss/ba-fniss-3", -12.), (q.m_harm + l("46") + 0.1, "nalle-nojd/nalle-nojd-2", -13.), (q.tut, "leksakstut/leksakstut-2", -6.), (q.handl + l("47") + 0.4, "ba-gullig/ba-gullig-2", -14.)]); }
            _ => {
                let r: [&str; 6] = match self.del { Kon => ["05", "06", "07", "08", "09", "10"], Grisen => ["11", "12", "13", "14", "15", "16"], _ => ["33", "34", "35", "37", "38", "39"] };
                m.extend([(q.vem, r[0]), (q.namn, r[1]), (q.m_handl, r[2]), (q.hejda, r[4]), (q.aker, r[5])]);
                e.extend([(q.pop, "pop/pop-2", -3.1), (q.pop + 0.05, "glimt/glimt-1", -7.), (q.hejda + l(r[4]) + 0.05, "brum-gullig/brum-gullig-8", -12.4), (q.tut, "leksakstut/leksakstut-2", -6.)]);
                if q.m_harm < INGEN { m.push((q.m_harm, r[3])); }
                m.push((q.m_fakta, match self.del { Kon => "06b", Grisen => "12b", _ => "34b" }));
                match self.del {
                    Kon => e.extend([(q.late, "mu/mu-1", -9.), (q.kliv[0] + 0.1, "prassel-lov/prassel-lov-1", -9.), (q.handl + 0.75, "prassel-gras/prassel-gras-1", -9.), (q.handl + 2.0, "triceratops-tugg/triceratops-tugg-1", -14.), (q.k2 + 0.2, "nalle-mums/nalle-mums-1", -11.), (q.m_harm + l("08") + 0.1, "nalle-mums/nalle-mums-1", -13.)]),
                    Grisen => e.extend([(q.m_fakta + 2.2, "nos/nos-2", -12.), (q.late, "noff-gullig/noff-gullig-3", -9.), (q.kliv[0] + 0.2, "prassel-gras/prassel-gras-1", -11.), (q.handl + 0.98, "lera/lera-1", -7.), (q.handl + 1.0, "plask/plask-3", -17.), (q.handl + 2.25, "lera/lera-2", -11.), (q.slut - 4.2, "tuff-tuff/tuff-tuff-3", -5.), (q.k2 + 0.8, "nalle-fniss/nalle-fniss-4", -13.)]),
                    _ => { m.extend([(q.kyck + 0.6, "36"), (q.mamma, "36b")]); e.push((q.mamma + 1.1, "pip/pip-1", -14.)); e.extend([(q.late, "kluck/kluck-2", -9.), (q.late + 0.8, "kluck/kluck-3", -9.), (q.handl + PICK[0] - 0.06, "pick/pick-1", -10.), (q.kyck, "pip/pip-1", -11.), (q.kyck + 0.35, "pop/pop-2", -7.), (q.nick + 0.2, "pip/pip-1", -15.)]); }
                }
            }
        }
        for (a, b) in [("vem", q.vem), ("kliv0", q.kliv[0]), ("kliv1", q.kliv[1]), ("pop", q.pop), ("namn", q.namn), ("handl", q.handl), ("fakta0", q.fakta[0]), ("fakta1", q.fakta[1]), ("mamma", q.mamma), ("kyck", q.kyck), ("k2", q.k2), ("m_harm", q.m_harm), ("k3", q.k3), ("hejda", q.hejda), ("tut", q.tut), ("slut", q.slut)] { if b < INGEN && !tid.iter().any(|x| x.0 == a) { tid.push((a.into(), b)); } }
        crate::skriv_json(mapp, n, q.slut, q.broms, q.tut, &m, &e, &tid);
        let r: Vec<String> = (0..(q.slut * 30.).round() as usize).map(|j| { let t = j as f64 / 30.; let (c, z) = self.kamera(t); format!("{t:.4} {:.2} {:.2} {z:.4} {:.3}", c[0], c[1], 2.5 * (TAU * 1.7 * t).sin() * self.fart(t)) }).collect();
        std::fs::write(format!("{mapp}/kamera-gard-{n}.txt"), r.join("\n")).expect("kamera");
    }
}
/// när näbben når gruset, från handlingens början
pub const PICK: [f64; 3] = [0.6, 1.25, 1.9];

impl Video for FonsterFilm {
    const FPS: usize = 30; const WIDTH: usize = WIDTH; const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.t[self.i()].slut as f32) }
    fn audio(&self) -> fframes::AudioMap<'_> { fframes::AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64; let s = self.s(t); let zoom = self.kamera(t);
        // och ingen buske där traktorn kör (mellan staketet och höstacken)
        let fri: Vec<(f64, f64)> = [0, 1, 2, 5].iter().map(|&j| (self.s_stopp(j) + 850., 930.))/* busken i vägen in står vid kons vänsterkant: den åker ut med landskapet i stället för att försvinna i skarven */.map(|(x, b)| if x < self.s_stopp(0) + 851. { (x + 70., b - 70.) } else { (x, b) }).chain([(self.s_stopp(2) - 470., 150.), (self.s_stopp(3) + 530., 330.)])   // den sista: inget träd bakom nallens huvud i fikapausen
            .collect();
        let over = match self.del { Fika => self.fika_over(t, ctx), LammB => self.lamm_over(t, ctx), _ => Svgr::empty() };
        let bild = self.prov.fonsterbild(t, s, self.fart(t), &fri, self.varld(t, s, ctx), Ute::default(), over, zoom, ctx);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.prov.defs_z(t, zoom.1)}<rect width="1920" height="1080" fill="#F6EFE4" />{bild}
        </svg>)
    }
}
