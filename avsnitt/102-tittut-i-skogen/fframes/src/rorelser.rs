//! Steg 4 av grind 6: rörelserna mellan raderna. Raden ger läget (rader.mjs s); här rör sig lammet och fågeln dit från
//! förra radens slut, och det som manus säger händer i raden (kikar, gömmer sig, skuttar, smyger, nickar, flyger, hoppar).
//! Ljuden i raden styr små rörelser på sin tid: lamm-hihi fnissar, lamm-ja och lamm-ooo nickar, pop och pip vickar träden.
//! Regler: rörelsen först och Malin efter (repliken ligger 0,6–2,6 s in), lugna hopp, inga vändningar, ögon som sluts byts helt.
use kritan::rigg::{Ansikte, Pose, Rigg, kl, mix, mjuk};
use kritan::rader::e5;
use serde_json::Value;
use std::f64::consts::PI;

/// mjukt in vid a, mjukt ut vid b (r = rampen)
pub fn puls(a: f64, b: f64, t: f64, r: f64) -> f64 { mjuk((t - a) / r) * mjuk((b - t) / r) }
/// en båge 0 → 1 → 0 mellan a och b
pub fn bage(a: f64, b: f64, t: f64) -> f64 { if t <= a || t >= b { 0. } else { (PI * (t - a) / (b - a)).sin() } }

/// rader.mjs: lammet gömt bakom det stora trädet (GOMD), örat och tassen ute (KIK)
const GOMD: Plats = Plats { x: 0.5, y: 0., z: 0., rot: 0.25 };
const KIK: f64 = 0.36;

#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Plats { pub x: f64, pub y: f64, pub z: f64, pub rot: f64 }
impl Plats {
    fn mix(&self, b: &Plats, k: f64) -> Plats { Plats { x: mix(self.x, b.x, k), y: mix(self.y, b.y, k), z: mix(self.z, b.z, k), rot: mix(self.rot, b.rot, k) } }
    fn langd(&self, b: &Plats) -> f64 { ((b.x - self.x).powi(2) + (b.y - self.y).powi(2) + (b.z - self.z).powi(2)).sqrt() }
}

#[derive(Clone, Copy, Debug)]
pub enum Satt { Glid, Skutt(u32), Ga, Smyg, Flyg, Hopp }

/// en förflyttning i raden: från t0 (s in i raden) under dur s, till radens läge eller `till`
#[derive(Clone, Copy, Debug)]
struct Flytt { t0: f64, dur: f64, satt: Satt, till: Option<Plats> }
const fn fl(t0: f64, dur: f64, satt: Satt) -> Flytt { Flytt { t0, dur, satt, till: None } }

/// lammets förflyttningar per rad (rader.mjs bild-texterna). En rad utan förflyttning klipper till sitt läge.
fn lammets(id: &str) -> Vec<Flytt> {
    match id {
        // retas: halva huvudet ut, fniss, snabbt tillbaka till örat
        "02b" => vec![fl(0.1, 0.3, Satt::Glid), Flytt { t0: 1.2, dur: 0.3, satt: Satt::Glid, till: Some(Plats { x: KIK, y: 0., z: 0., rot: 0.25 }) }],
        "03" | "03b" => vec![fl(0.0, 0.4, Satt::Glid)],
        // gömmer sig bakom stammen och kommer fram på andra sidan när poppet låter (0,8 s)
        "04" => vec![fl(0.3, 0.5, Satt::Glid)],
        // kliver ut med två små skutt (hopp-mjuk 0,2 och 0,7 s)
        "05" => vec![fl(0.15, 1.0, Satt::Skutt(2))],
        "09" => vec![fl(0.0, 0.9, Satt::Ga)],
        // går till fel träd
        "11" => vec![fl(0.1, 1.7, Satt::Ga)],
        "12" => vec![fl(0.0, 0.8, Satt::Ga)],
        // smyger bakom det stora trädet
        "13" => vec![fl(0.1, 1.7, Satt::Smyg)],
        // hoppar fram (lamm-jippi 1,0 s)
        "13b" => vec![fl(0.6, 0.65, Satt::Skutt(1))],
        // två steg in under paraplyet med fågeln
        "19" => vec![fl(0.0, 0.8, Satt::Ga)],
        // skuttar bakom trädet (hopp-mjuk 0,2 s) och gömmer sig sedan helt (rad 26)
        "25" => vec![fl(0.2, 0.6, Satt::Skutt(1))],
        "26" => vec![fl(0.0, 0.4, Satt::Glid)],
        // tittar fram en sista gång (pop 0,2 s)
        "30" => vec![fl(0.1, 0.45, Satt::Glid)],
        _ => vec![],
    }
}

/// fågelns förflyttningar per rad; `fran` = varifrån den kommer när den inte fanns i raden före (förskjutning från radens läge)
fn faglens(id: &str) -> (Vec<Flytt>, Option<[f64; 3]>) {
    match id {
        // hoppar ut på kanten av kronan (pip 0,3 s) ur bladen
        "07" => (vec![fl(0.15, 0.35, Satt::Hopp)], Some([0.08, -0.02, -0.14])),
        // flyger ner och landar på svampen
        "08" => (vec![fl(0.0, 1.5, Satt::Flyg)], None),
        // flyger bort mellan de tre träden, med kameran
        "09" => (vec![fl(0.0, 2.2, Satt::Flyg)], None),
        // hoppar fram ur bladen på det låga trädet (pip 0,2 s)
        "12" => (vec![fl(0.15, 0.35, Satt::Hopp)], Some([0.05, -0.05, -0.16])),
        "13b" => (vec![fl(0.1, 0.8, Satt::Flyg)], None),
        // hoppar upp på lammets huvud (hopp-mjuk 0,6 s)
        "19" => (vec![fl(0.6, 0.5, Satt::Hopp)], None),
        // lyfter när regnbågen är klar
        "22" => (vec![fl(0.2, 0.7, Satt::Flyg)], None),
        "23" => (vec![fl(0.0, 1.1, Satt::Flyg)], None),
        // flyger in från vänster och upp i kronan
        "26" => (vec![fl(0.0, 1.0, Satt::Flyg)], Some([-0.6, -0.35, 0.])),
        "27" => (vec![fl(0.0, 1.0, Satt::Flyg)], None),
        _ => (vec![], None),
    }
}

/// raderna där fågeln fladdrar när den står still (svävar), i de andra står flax för en stilla vinge
const SVAVAR: [&str; 5] = ["09", "13b", "22", "26", "27"];

/// ett spår: radens start, förflyttningar och mål (radens läge)
#[derive(Clone, Debug)]
struct Spar { start: Plats, mal: Plats, flytt: Vec<Flytt> }

impl Spar {
    /// läget u s in i raden, och den förflyttning som pågår: (sätt, k 0–1, s in i den, dur, från, till)
    fn vid(&self, u: f64) -> (Plats, Option<(Satt, f64, f64, f64, Plats, Plats)>) {
        let mut nu = self.start;
        for m in &self.flytt {
            let till = m.till.unwrap_or(self.mal);
            if u < m.t0 { return (nu, None); }
            if u < m.t0 + m.dur {
                let k = (u - m.t0) / m.dur;
                let e = match m.satt { Satt::Ga | Satt::Smyg => k, _ => e5(k) };
                return (nu.mix(&till, e), Some((m.satt, k, u - m.t0, m.dur, nu, till)));
            }
            nu = till;
        }
        (nu, None)
    }
    fn slut(&self) -> Plats { self.vid(1e9).0 }
    /// när raden börjar ändra uttryck och pose (första förflyttningen, annars direkt)
    fn t_byte(&self) -> f64 { self.flytt.first().map_or(0., |m| m.t0) }
}

fn spar(lagen: &[Option<Plats>], flytt: impl Fn(usize) -> (Vec<Flytt>, Option<[f64; 3]>)) -> Vec<Option<Spar>> {
    let mut ut: Vec<Option<Spar>> = Vec::new();
    for (i, l) in lagen.iter().enumerate() {
        let Some(mal) = *l else { ut.push(None); continue; };
        let (fl, fran) = flytt(i);
        let fore = if i > 0 { ut[i - 1].as_ref().map(|s| s.slut()) } else { None };
        let start = if fl.is_empty() { mal } else {
            match (fore, fran) {
                (Some(p), _) => p,
                (None, Some(d)) => Plats { x: mal.x + d[0], y: mal.y + d[1], z: mal.z + d[2], rot: mal.rot },
                (None, None) => GOMD,
            }
        };
        ut.push(Some(Spar { start, mal, flytt: fl }));
    }
    ut
}

#[derive(Clone)]
pub struct Lamm { pub plats: Plats, pub f: String, pub pose: Option<String>, pub p: Value, pub vink: Option<bool> }

pub fn lamm_las(l: &Value) -> Option<Lamm> {
    if !l.is_object() { return None; }
    let g = |n: &str| l[n].as_f64().unwrap_or(0.);
    let vink = match &l["vink"] { Value::Null => None, Value::String(v) => Some(v == "stor"), _ => Some(false) };
    Some(Lamm { plats: Plats { x: g("x"), y: g("y"), z: g("z"), rot: g("rot") }, f: l["f"].as_str().unwrap_or("glad").into(), pose: l["pose"].as_str().map(Into::into), p: l["p"].clone(), vink })
}

#[derive(Clone, Copy)]
pub struct Fagel { pub plats: Plats, pub spegel: bool, pub vrid: f64, pub flax: f64 }

pub fn fagel_las(f: &Value) -> Option<Fagel> {
    if !f.is_object() { return None; }
    let g = |n: &str| f[n].as_f64().unwrap_or(0.);
    Some(Fagel { plats: Plats { x: g("x"), y: g("y"), z: g("z"), rot: 0. }, spegel: f["spegel"].as_bool().unwrap_or(false) || g("spegel") > 0., vrid: g("vrid"), flax: g("flax") })
}

/// en rad: id, längd, ljuden [(fil, s in)], vilka träd som vickar (rader.mjs vick)
pub struct RadInfo { pub id: String, pub d: f64, pub ljud: Vec<(String, f64)>, pub vick: Vec<usize> }

pub fn rad_las(r: &Value) -> RadInfo {
    let ljud = r["ljud"].as_array().map_or(vec![], |a| a.iter().filter_map(|l| Some((l[0].as_str()?.to_string(), l[1].as_f64()?))).collect());
    let vick = r["lage"]["vick"].as_array().map_or(vec![], |a| a.iter().filter_map(|n| n.as_u64().map(|n| n as usize)).collect());
    RadInfo { id: r["id"].as_str().unwrap_or("").into(), d: r["d"].as_f64().unwrap_or(1.), ljud, vick }
}

pub struct Rorelser {
    pub rad: Vec<RadInfo>,
    pub lamm: Vec<Option<Lamm>>,
    pub fagel: Vec<Option<Fagel>>,
    lspar: Vec<Option<Spar>>,
    fspar: Vec<Option<Spar>>,
}

/// lammet i en bild: läget, ansiktet och posen (före paraplyet, blinkningen och kortet)
pub struct LammNu { pub plats: Plats, pub f: Ansikte, pub p: Pose }
/// fågeln i en bild: läget, spegel, vridning (grader) och vingarnas skala (1 − 0,7 · flax)
pub struct FagelNu { pub plats: Plats, pub spegel: bool, pub vrid: f64, pub vinge: f64 }

impl Rorelser {
    pub fn las(rader: &[Value]) -> Self {
        let rad: Vec<RadInfo> = rader.iter().map(rad_las).collect();
        let lamm: Vec<Option<Lamm>> = rader.iter().map(|r| lamm_las(&r["lage"]["l"])).collect();
        let fagel: Vec<Option<Fagel>> = rader.iter().map(|r| fagel_las(&r["lage"]["f"])).collect();
        let lspar = spar(&lamm.iter().map(|l| l.as_ref().map(|l| l.plats)).collect::<Vec<_>>(), |i| (lammets(&rad[i].id), None));
        let fspar = spar(&fagel.iter().map(|f| f.map(|f| f.plats)).collect::<Vec<_>>(), |i| faglens(&rad[i].id));
        Rorelser { rad, lamm, fagel, lspar, fspar }
    }

    fn ansikte_pose(&self, r: &Rigg, l: &Lamm) -> (Ansikte, Pose) {
        let f = r.uttryck(&l.f);
        let mut p = match &l.pose { Some(n) => r.pa(&r.pose0(), n), None => r.pose0() };
        if let Value::Object(o) = &l.p { let mut pv = serde_json::to_value(&p).unwrap(); for (k, x) in o { pv[k] = x.clone(); } p = serde_json::from_value(pv).unwrap_or(p); }
        (f, p)
    }

    /// lammet u s in i rad i (t = filmens tid, för andning och blick)
    pub fn lammet(&self, r: &Rigg, i: usize, u: f64, t: f64) -> Option<LammNu> {
        let l = self.lamm[i].as_ref()?;
        let sp = self.lspar[i].as_ref()?;
        let rad = &self.rad[i];
        let (mut plats, ror) = sp.vid(u);
        let (fm, pm) = self.ansikte_pose(r, l);
        // uttryck och pose glider över från förra raden när lammet står kvar eller flyttar sig (inte vid ett klipp till ett nytt ställe)
        let fore = if i > 0 { self.lamm[i - 1].as_ref() } else { None };
        let (mut f, mut p) = match fore {
            Some(lf) if !sp.flytt.is_empty() || lf.plats == l.plats => {
                let (ff, pf) = self.ansikte_pose(r, lf);
                let k = mjuk((u - sp.t_byte()) / 0.35);
                (uttryck_mot(r, &ff, &fm, k), r.blanda_rak(&pf, &pm, k))
            }
            _ => (fm, pm),
        };
        // andas och tittar åt sidan ibland (som 099 bas)
        let a = (2. * PI * t / 3.2).sin();
        p.strack += 0.008 * a; p.bred -= 0.004 * a;
        (f, p) = r.vila(&f, &p, t);
        // förflyttningen
        if let Some((satt, k, tl, dur, fran, till)) = ror {
            let dx = till.x - fran.x;
            let rikt = if dx.abs() > 0.05 { dx.signum() } else { 0. };
            match satt {
                Satt::Glid => {
                    // öronen släpar efter, kroppen lutar lite in i rörelsen
                    let b = (PI * k).sin();
                    p.oron[0] += 12. * b; p.oron[1] += 12. * b;
                    p.luta -= 2.5 * rikt * b;
                }
                Satt::Skutt(n) => {
                    let n = n as f64;
                    let luft = (PI * n * k).sin().abs();
                    plats.y += 0.07 * luft;
                    p.ben_y[0] -= 22. * luft; p.ben_y[1] -= 22. * luft;
                    p.strack += 0.04 * luft; p.bred -= 0.02 * luft;
                    p.oron[0] += 16. * luft; p.oron[1] += 16. * luft;
                    p.rikt += 0.3 * rikt * bage(0., 1., k);
                    // landar mjukt: lite ihoptryckt vid varje landning
                    let land = (1. - luft).powi(6) * puls(0., dur, tl, 0.08);
                    p.strack -= 0.03 * land; p.bred += 0.02 * land;
                }
                Satt::Ga | Satt::Smyg => {
                    let smyg = matches!(satt, Satt::Smyg);
                    let amp = puls(0., dur, tl, 0.2) * if smyg { 0.6 } else { 1. };
                    let fi = 2. * PI * tl * if smyg { 1.3 } else { 1.8 };
                    let s = fi.sin() * amp;
                    p.lyft -= 10. * s.abs(); p.ben = [p.ben[0] + 14. * s, p.ben[1] + 14. * s];
                    p.ben_y[0] -= 30. * (-s).max(0.); p.ben_y[1] -= 30. * s.max(0.);
                    p.luta += 2.5 * s; p.rikt += 0.3 * rikt * amp;
                    p.oron[0] += 5. * (fi - 0.8).sin() * amp; p.oron[1] -= 5. * (fi - 0.8).sin() * amp;
                    f.titt[0] += 5. * rikt * amp;
                    if smyg {
                        // hukar och smyger: lägre, blicken åt sidan
                        let h = puls(0., dur + 0.4, tl, 0.3);
                        p = r.blanda_rak(&p, &r.pa(&p, "huka"), 0.5 * h);
                    }
                }
                _ => {}
            }
        }
        self.lammets_stunder(r, &rad.id, rad.d, u, &mut f, &mut p);
        // ljuden: fniss, ja, ooo
        for (fil, s) in &rad.ljud {
            let tl = u - s;
            if fil.contains("lamm-hihi") && (0. ..0.7).contains(&tl) {
                let e = bage(0., 0.7, tl);
                p.strack += 0.02 * e * (2. * PI * 7. * tl).sin(); p.luta += 1.2 * e * (2. * PI * 5. * tl).sin();
                p.oron[0] += 6. * e; p.oron[1] += 6. * e;
            }
            if (fil.contains("lamm-ja") || fil.contains("lamm-ooo")) && (0. ..1.4).contains(&tl) {
                (f, p) = r.nicka(&f, &p, tl, 1.4, if fil.contains("lamm-ja") { 2. } else { 1. });
            }
        }
        // vinket: efter skutten i rad 05, hej då i rad 30
        if let Some(stor) = l.vink {
            let (a, d) = match rad.id.as_str() { "05" => (1.2, 1.6), "30" => (0.5, 2.4), _ => (0.25, 1.6) };
            (f, p) = kritan::rigg::vink(&f, &p, u - a, d, stor);
        }
        Some(LammNu { plats, f, p })
    }

    /// det som manus säger att lammet gör i raden (utöver förflyttningen)
    fn lammets_stunder(&self, r: &Rigg, id: &str, d: f64, u: f64, f: &mut Ansikte, p: &mut Pose) {
        match id {
            // örat och tassen vickar bakom stammen, står stilla när Malin frågar (1,2 s)
            "02" | "03b" | "26" => {
                let e = puls(0., 1.15, u, 0.2);
                p.oron[0] += 10. * e * (2. * PI * 2.2 * u).sin(); p.oron[1] += 10. * e * (2. * PI * 2.2 * u + 0.6).sin();
                p.armar[0] += 8. * e * (2. * PI * 1.6 * u).sin();
            }
            "02b" => { let e = bage(1.2, 1.8, u); p.oron[0] += 12. * e; p.oron[1] += 12. * e; }
            // tittar upp och vrider på huvudet åt sidorna (letar)
            "10" => {
                let e = puls(0.3, d - 0.3, u, 0.4);
                let s = (2. * PI * (u - 0.3) / 2.6).sin() * e;
                p.skak[0] += 0.18 * s; p.skak[1] += 0.12 * s; f.titt[0] += 8. * s;
            }
            // snopet: öronen åker ner och upp
            "11" => { let e = bage(1.8, 3.6, u); p.oron[0] += 30. * e; p.oron[1] += 30. * e; *f = uttryck_mot(r, &r.uttryck("nyfiken"), f, mjuk((u - 1.6) / 0.15)); }
            // svansen och örat sticker ut och viftar medan barnet letar
            "13" => { let e = puls(2.0, d, u, 0.4); p.svans += 8. * e * (2. * PI * 1.4 * u).sin(); p.oron[1] += 6. * e * (2. * PI * 0.9 * u).sin(); }
            "13b" => { let e = puls(0., 0.7, u, 0.15); p.svans += 12. * e * (2. * PI * 3. * u).sin(); }
            // droppen landar på nosen (1,2 s): blinkar; skakar ullen (3,0–3,9 s)
            "14" => {
                if (1.2..1.35).contains(&u) { f.sov = 1.; }
                if (3.0..3.9).contains(&u) {
                    let (ff, pp) = r.skaka_huvud(f, p, u - 3.0, 0.9, 3.);
                    *f = ff; *p = pp;
                    let e = puls(3.0, 3.9, u, 0.1);
                    p.luta += 2. * e * (2. * PI * 9. * u).sin(); p.bred += 0.015 * e * (2. * PI * 11. * u).sin();
                }
            }
            // tittar upp mot regnet och sedan på oss
            "15" => { let e = puls(0., 1.2, u, 0.3); f.titt[1] -= 12. * e; p.upp += 0.6 * e; }
            // tittar på fågeln och sedan på oss
            "18" => { let e = 1. - mjuk((u - 1.2) / 0.4); f.titt[0] -= 9. * e; }
            // tittar mot det stora trädet och sedan på oss
            "24" => { let e = 1. - mjuk((u - 1.0) / 0.4); f.titt[0] += 9. * e; }
            _ => {}
        }
    }

    pub fn fageln(&self, i: usize, u: f64) -> Option<FagelNu> {
        let fa = self.fagel[i]?;
        let sp = self.fspar[i].as_ref()?;
        let id = self.rad[i].id.as_str();
        let (mut plats, ror) = sp.vid(u);
        let mut flax = fa.flax;
        let mut vrid = fa.vrid;
        if SVAVAR.contains(&id) { flax = fa.flax * (0.5 + 0.5 * (2. * PI * 6. * u).sin()); }
        if let Some((satt, k, _, _, fran, till)) = ror {
            let dx = till.x - fran.x;
            match satt {
                Satt::Flyg => {
                    // en båge upp, vingarna slår 8 ggr/s, lutar in i flygriktningen; de sista 15 % bromsar den med vingarna
                    plats.y += (0.05 + 0.12 * fran.langd(&till)) * (PI * k).sin();
                    flax = 0.5 + 0.5 * (2. * PI * 8. * u).sin();
                    vrid -= 10. * dx.signum() * (PI * k).sin() * if fa.spegel { -1. } else { 1. };
                }
                Satt::Hopp => {
                    plats.y += 0.06 * (PI * k).sin();
                    flax = bage(0., 1., k);
                }
                _ => {}
            }
        }
        match id {
            // skakar sig i regnet
            "18" => { let e = puls(0.4, 1.3, u, 0.1); vrid += 6. * e * (2. * PI * 9. * u).sin(); flax = flax.max(0.6 * e); }
            // kurar i regnet: lite ihop och darrar
            "15" => { vrid += 1.5 * (2. * PI * 3. * u).sin(); }
            // piper (07, 12, 13b efter landningen): en liten studs på pipet
            _ => {}
        }
        for (fil, s) in &self.rad[i].ljud {
            if fil.contains("fagel-pip") || fil.contains("fagelkvitter") {
                let e = bage(*s, s + 0.3, u);
                if ror.is_none() { plats.y += 0.012 * e; vrid += 4. * e; }
            }
        }
        Some(FagelNu { plats, spegel: fa.spegel, vrid, vinge: 1. - 0.7 * kl(0., 1., flax) })
    }

    /// träden som vickar: radens vick-träd i tur och ordning på radens pop och pip (rad 09: 1, 2, 3; rad 10 och 12: pipet bakom det låga trädet).
    /// Ett vick är en dämpad svängning. Rad 29: alla träd vajar lite.
    pub fn vick(&self, i: usize, u: f64) -> Vec<(usize, f64)> {
        let rad = &self.rad[i];
        let tider: Vec<f64> = rad.ljud.iter().filter(|(f, _)| f.contains("pop") || f.contains("fagel-pip")).map(|l| l.1).collect();
        let mut ut: Vec<(usize, f64)> = rad.vick.iter().zip(tider).map(|(&n, s)| {
            let tl = u - s + 0.05;
            (n, if tl < 0. { 0. } else { (2. * PI * 2.2 * tl).sin() * (-2.2 * tl).exp() * 1.6 })
        }).collect();
        if rad.id == "29" {
            ut.extend((0..crate::skog::ANTAL).map(|n| (n, 0.35 * puls(0., rad.d, u, 0.6) * (2. * PI * u / 2.4 + n as f64 * 0.9).sin())));
        }
        ut
    }
}

/// uttrycket a → b med k. Ögon som sluts (jätteglad, fnissig, skrattar, sover) byts helt vid halva blandningen, aldrig halvt
pub fn uttryck_mot(l: &Rigg, a: &Ansikte, b: &Ansikte, k: f64) -> Ansikte {
    if k <= 0.001 { return a.clone(); }
    if k >= 0.999 { return b.clone(); }
    let mut ut = l.blanda(a, b, k);
    for i in 0..2 { if a.glad[i] > 0.5 || b.glad[i] > 0.5 { ut.glad[i] = if k >= 0.5 { b.glad[i] } else { a.glad[i] }; } }
    if a.sov > 0.5 || b.sov > 0.5 { ut.sov = if k >= 0.5 { b.sov } else { a.sov }; }
    ut
}
