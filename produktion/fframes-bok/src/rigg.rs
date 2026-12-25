//! Rörelsemotorn för v2-riggarna, det 072 använder ur verktyg/rigg-motor.js och verktyg/blinka.js: blanda och blandaPose,
//! ARMROR.satt, nicka, vila (blickarna), klappa (klappNy), skapaBlinka och renaOgon (uppslag.js). Figurens egna tal
//! (uttryck, poser, mått) läses ur figurer/<figur>.json (figurer/hamta.mjs ur uttryck.html), så att samma tal gäller i JS och Rust.
//! Allt räknas i f64 som i JS, så att talen blir desamma som i facit.
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::f64::consts::PI;

pub fn kl(a: f64, b: f64, x: f64) -> f64 { x.clamp(a, b) }
pub fn mjuk(k: f64) -> f64 { let k = kl(0., 1., k); k * k * (3. - 2. * k) }
pub fn mix(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
pub fn mix2(a: [f64; 2], b: [f64; 2], k: f64) -> [f64; 2] { [mix(a[0], b[0], k), mix(a[1], b[1], k)] }

/// Ansiktet (uttryckets parametrar, NEUTRAL i uttryck.html). Bara det som Kanels rita() läser; tänderna, tungan och tårarna
/// är alltid av i bokavsnitten och finns inte här.
/// Det som saknas i figurens JSON blir 0, som i JS (katterna och lejonet har inget sov, fjärilen inga armar eller ben).
#[derive(Clone, Debug, Default, Deserialize, Serialize)]
#[serde(rename_all = "camelCase", default)]
pub struct Ansikte {
    pub ogon_s: [f64; 2], pub titt: [f64; 2], pub ogon_y: f64, pub glad: [f64; 2], pub lock: [f64; 2], pub bryn: f64,
    pub bryn_y: [f64; 2], pub bryn_v: f64, pub kind: f64, pub le: f64, pub le_bred: f64, pub le_x: f64, pub streck: f64,
    pub mun: [f64; 4], pub oron: [f64; 2], pub armar: [f64; 2], pub luta: f64, pub strack: f64, #[serde(default, deserialize_with = "tal_eller_par")] pub sov: f64,
    /// kawaii saknas hos Pip; glans (större glans i ögonen) och tungan [k, x, vinkel] bara hos Pip (kansloRita: tungan, inte tårarna)
    #[serde(default)] pub kawaii: f64, #[serde(default)] pub glans: f64, #[serde(default)] pub tungan: [f64; 3],
    /// nya stilen (rigg-nystil.js): brynen lutar var för sig (grader) och munnen dras på sned (px, + = höger mungipa upp).
    #[serde(default)] pub bryn_v2: [f64; 2], #[serde(default)] pub sned: f64,
    /// figurens övriga nycklar (tand, tar, morr, vingar …): följer med genom blandningarna, läses av figurens modul med v2::tal/v2::par
    #[serde(flatten)] pub ovrigt: serde_json::Map<String, Value>,
}

/// sned: leendets bana d dragen på sned, px (+ = höger mungipa upp, 0 på mitten), som i verktyg/rigg-nystil.js. Banan får bara ha absoluta koordinatpar.
pub fn sned(d: &str, px: f64) -> String {
    if px == 0. { return d.to_string(); }
    let mellan = d.chars().flat_map(|c| if c.is_ascii_alphabetic() { vec![' ', c, ' '] } else { vec![if c == ',' { ' ' } else { c }] }).collect::<String>();
    let ord: Vec<&str> = mellan.split_whitespace().collect();
    let xs: Vec<f64> = ord.iter().filter_map(|o| o.parse().ok()).step_by(2).collect();
    let (a, b) = xs.iter().fold((f64::MAX, f64::MIN), |(a, b), &x| (a.min(x), b.max(x)));
    if b <= a { return d.to_string(); }
    let (mut x, mut y_nu) = (0., false);
    ord.iter().map(|o| match o.parse::<f64>() {
        Err(_) => o.to_string(),
        Ok(v) if !y_nu => { x = v; y_nu = true; o.to_string() }
        Ok(v) => { y_nu = false; format!("{:.3}", v - px * (2. * (x - a) / (b - a) - 1.)) }
    }).collect::<Vec<_>>().join(" ")
}
#[test]
fn sned_lyfter_hoger_mungipa() { assert_eq!(sned("M0 10 Q50 20 100 10", 4.), "M 0 14.000 Q 50 20.000 100 6.000"); assert_eq!(sned("M0 1", 0.), "M0 1"); }

/// Posen (POSE0). Saker i handen, borsten, kläderna, ligga och golv finns inte här (används inte i bokavsnitten).
/// gom finns bara i Kanels POSE0 och vink/vinkUt bara i Disas; det som saknas i figurens JSON blir 0.
#[derive(Clone, Debug, Default, Deserialize, Serialize)]
#[serde(rename_all = "camelCase", default)]
pub struct Pose {
    pub luta: f64, pub rikt: f64, pub upp: f64, pub bred: f64, pub strack: f64, pub sank: f64, pub armar: [f64; 2], pub fram: [f64; 2],
    pub oron: [f64; 2], pub ben_fram: f64, pub ben: [f64; 2], pub ben_y: [f64; 2], pub ben_s: [f64; 2], pub lyft: f64, pub svans: f64,
    pub x: f64, pub klapp: f64, pub gang: f64, pub sving: f64, pub arm_y: f64, pub hand: f64, pub gnista: f64, #[serde(default)] pub gom: [f64; 2],
    pub skak: [f64; 2], pub nick: [f64; 2], pub boj: f64, pub bada: f64,
    #[serde(default)] pub vink: f64, #[serde(default)] pub vink_ut: f64,
    /// saken i handen [vänster, höger] 0–1 (bara Luddes rigg har den; ludde.rs/sak.rs läser den)
    #[serde(default)] pub hall: [f64; 2],
    /// figurens övriga nycklar (vinge, ligg, borste, armbage …), som Ansikte::ovrigt
    #[serde(flatten)] pub ovrigt: serde_json::Map<String, Value>,
}

/// sov är ett tal, hos grodan ett par [v, h] (alltid lika i uttrycken): paret blir det största av de två, som i verktyg/blinka.js
fn tal_eller_par<'d, D: serde::Deserializer<'d>>(d: D) -> Result<f64, D::Error> {
    let v = Value::deserialize(d)?;
    Ok(v.as_f64().unwrap_or_else(|| v.as_array().map_or(0., |a| a.iter().filter_map(Value::as_f64).fold(0., f64::max))))
}

fn mixv(a: &Value, b: &Value, k: f64) -> Value {
    match (a, b) {
        (Value::Number(x), Value::Number(y)) => Value::from(mix(x.as_f64().unwrap_or(0.), y.as_f64().unwrap_or(0.), k)),
        (Value::Array(x), Value::Array(y)) => Value::Array(x.iter().zip(y).map(|(p, q)| mixv(p, q, k)).collect()),
        // hela ansiktet/posen: fält för fält (utan den här grenen kom a tillbaka oblandat)
        (Value::Object(x), Value::Object(y)) => Value::Object(x.iter().map(|(n, p)| (n.clone(), y.get(n).map_or(p.clone(), |q| mixv(p, q, k)))).collect()),
        _ => a.clone(),
    }
}
fn till<T: Serialize>(v: &T) -> Value { serde_json::to_value(v).expect("serialiseras alltid") }
fn fran<T: for<'d> Deserialize<'d>>(v: Value) -> T { serde_json::from_value(v).expect("figurens JSON har alla fält") }
/// fyll(N, T, u) med u ett namn: { ...N, ...T[u] }
fn fyll(n: &Value, t: &Value, namn: &str) -> Value {
    let mut ut = n.clone();
    if let (Some(o), Some(d)) = (ut.as_object_mut(), t[namn].as_object()) { for (k, v) in d { if o.contains_key(k) { o.insert(k.clone(), v.clone()); } } }
    ut
}
fn par(v: &Value) -> [f64; 2] { [v[0].as_f64().unwrap_or(0.), v[1].as_f64().unwrap_or(0.)] }

/// skapaBlinka(fro) i verktyg/blinka.js
pub struct Blinka(Vec<f64>);
impl Blinka {
    pub fn new(fro: u32) -> Self {
        let mut s = (fro as f64 * 7919.) % 233280.;
        let mut slump = || { s = (s * 9301. + 49297.) % 233280.; s / 233280. };
        let (mut tider, mut t) = (vec![], 0.6 + 1.8 * slump());
        while t < 900. {
            tider.push(t);
            if slump() < 0.15 { t += 0.3; tider.push(t); }
            t += 2.4 + 2.6 * slump();
        }
        Self(tider)
    }
    pub fn bl(&self, f: &Ansikte, t: f64) -> Ansikte {
        let av = f.sov.max(f.glad[0]).max(f.glad[1]);
        let pa = ((0.55 - av) / 0.1).clamp(0., 1.);
        let d = self.0.iter().take_while(|&&b| b <= t).last().map_or(-1., |b| t - b);
        let kurva = if !(0. ..=0.25).contains(&d) { 0. } else if d < 0.067 { (d / 0.067).powi(2) } else if d < 0.1 { 1. } else { (1. - (d - 0.1) / 0.15).powi(2) };
        let k = kurva * pa;
        if k == 0. { return f.clone(); }
        Ansikte { lock: f.lock.map(|l| l + (1. - l) * k), ogon_s: [f.ogon_s[0] * (1. + 0.03 * k), f.ogon_s[1] * (1. - 0.06 * k)], ..f.clone() }
    }
}

/// RORELSE-talen som steg() läser (stegLuta, boj)
pub struct StegTal { pub luta: f64, pub boj: bool }

/// En figurs rigg: dess tal (figurer/<figur>.json), blinkningen (figurKort: skapaBlinka(62)) och blickarna (RORELSE.blick).
pub struct Rigg {
    pub d: Value,
    pub fotter: f64,
    /// kroppens ellips [cx, cy, rx, ry] (RORELSE.lagga.kropp, annars KROPPROR0): vinka läser den. Står inte i figurens JSON.
    pub kropp: [f64; 4],
    blink: Blinka,
    blickar: Vec<(f64, f64, f64, f64, bool)>,
}

impl Rigg {
    pub fn ny(json: &str, blink: u32) -> Self {
        let d: Value = serde_json::from_str(json).expect("figurens JSON");
        let fotter = d["FOTTER"].as_f64().unwrap_or(947.);
        let blickar = d["blick"].as_u64().map_or(vec![], |fro| {   // blickLista(fro)
            let mut s = (fro as f64 * 7919. + 101.) % 233280.;
            let mut sl = || { s = (s * 9301. + 49297.) % 233280.; s / 233280. };
            let (mut ut, mut t) = (vec![], 0.8);
            t += sl();
            while t < 900. {
                let h = 0.7 + 0.9 * sl();
                let dx = (if sl() < 0.5 { -1. } else { 1. }) * (6. + 3. * sl());
                let dy = -2. + 3. * sl();
                let ora = sl() < 0.4;
                ut.push((t, dx, dy, h, ora));
                t += h + 1.8 + 2.2 * sl();
            }
            ut
        });
        Self { d, fotter, kropp: [512., 506., 290., 326.], blink: Blinka::new(blink), blickar }
    }
    pub fn kanel() -> Self { Self { kropp: [506., 512., 273., 316.], ..Self::ny(include_str!("../figurer/kaninen-kanel.json"), 62) } }
    /// Kaninen med riggsidans eget blinkfrö (skapaBlinka(7)), för scener som körs i uttryck.html i stället för med figurKort (109)
    pub fn kanel_sidan() -> Self { Self { blink: Blinka::new(7), ..Self::kanel() } }
    /// Älgen Ella (109: riggsidans skapaBlinka(37)). Ellas blandaPose är rak (ingen gömning), och posen har fler fält (ella::Pose):
    /// använd pose_som, pa_som och blanda_som.
    pub fn ella() -> Self { Self { kropp: [511., 525., 268., 300.], ..Self::ny(include_str!("../figurer/algen-ella.json"), 37) } }
    /// Lila dinon (099: figurKort utan eget blink-frö, alltså 62 som Kanel). Disas blandaPose är rak (ingen gömning, se blanda_rak).
    pub fn disa() -> Self { Self::ny(include_str!("../figurer/dinon-disa.json"), 62) }
    /// Elefanten (Elsa; 097: figurKort blink 41, blickarna ur RORELSE.blick 17)
    pub fn elsa() -> Self { Self::ny(include_str!("../figurer/elefanten-elsa.json"), 41) }
    /// Hunden Hugo (091: figurKort utan eget blink-frö, alltså 62). Hugos blandaPose är rak (ingen gömning): använd blanda_rak.
    pub fn hugo() -> Self { Self::ny(include_str!("../figurer/hunden-hugo.json"), 62) }

    pub fn neutral(&self) -> Ansikte { fran(self.d["NEUTRAL"].clone()) }
    pub fn pose0(&self) -> Pose { fran(self.d["POSE0"].clone()) }
    /// param(namn): uttrycket helt
    pub fn uttryck(&self, namn: &str) -> Ansikte { fran(fyll(&self.d["NEUTRAL"], &self.d["UTTRYCK"], namn)) }
    pub fn pose(&self, namn: &str) -> Pose { fran(fyll(&self.d["POSE0"], &self.d["POSER"], namn)) }
    /// POSER[namn] lagt ovanpå p ({ ...p, ...POSER[namn] })
    pub fn pa(&self, p: &Pose, namn: &str) -> Pose { fran(fyll(&till(p), &self.d["POSER"], namn)) }

    /// pose(namn), pa() och blanda_rak() för en figur med en egen, större pose (ella::Pose)
    pub fn pose_som<T: for<'d> Deserialize<'d>>(&self, namn: &str) -> T { fran(fyll(&self.d["POSE0"], &self.d["POSER"], namn)) }
    pub fn pa_som<T: Serialize + for<'d> Deserialize<'d>>(&self, p: &T, namn: &str) -> T { fran(fyll(&till(p), &self.d["POSER"], namn)) }
    pub fn blanda_som<T: Serialize + for<'d> Deserialize<'d>>(&self, a: &T, b: &T, k: f64) -> T { fran(mixv(&till(a), &till(b), k.clamp(0., 1.))) }

    pub fn blanda(&self, a: &Ansikte, b: &Ansikte, k: f64) -> Ansikte { fran(mixv(&till(a), &till(b), k.clamp(0., 1.))) }
    pub fn blanda_rak(&self, a: &Pose, b: &Pose, k: f64) -> Pose { fran(mixv(&till(a), &till(b), k.clamp(0., 1.))) }
    /// blandaPose: en arm som ändras mer än 20° glider in bakom kroppen (gom) och byter vinkel medan den är gömd
    pub fn blanda_pose(&self, a: &Pose, b: &Pose, k: f64) -> Pose {
        let mut ut = self.blanda_rak(a, b, k);
        let kk = k.max(0.).min(1.);
        if [a.fram[0], a.fram[1], b.fram[0], b.fram[1], a.gang, b.gang].iter().cloned().fold(f64::MIN, f64::max) > 0. { return ut; }
        for i in 0..2 {
            let skillnad = (b.armar[i] - a.armar[i]).abs();
            if skillnad <= 20. { continue; }
            let v = if kk < 0.3 { 0. } else if kk > 0.7 { 1. } else { mjuk((kk - 0.3) / 0.4) };
            ut.armar[i] = a.armar[i] + (b.armar[i] - a.armar[i]) * v;
            ut.gom[i] = ut.gom[i].max((PI * kk).sin() * ((skillnad - 20.) / 30.).min(1.));
        }
        ut
    }

    /// Lammet Ludde (102: figurKort blink 37, blickarna ur RORELSE.blick 9). Luddes blandaPose är rak (ingen gömning): använd blanda_rak.
    pub fn ludde() -> Self { Self::ny(include_str!("../figurer/lammet-ludde.json"), 37) }

    /// Kycklingen Pip: 097 ger figurKort blink 29 (vilans blickar kommer ur RORELSE.blick i JSON)
    pub fn pip() -> Self { Self::ny(include_str!("../figurer/kycklingen-pip.json"), 29) }

    /// steg(t, amp, rikt, fl) i rigg-motor.js: ett steg i gången (riktningsposen, armarna pendlar via gang/sving, benen och lyftet).
    /// o = figurens RORELSE (stegLuta, boj). Pip: stegLuta 4, boj true.
    pub fn steg(&self, t: f64, amp: f64, rikt: f64, fl: f64, o: &StegTal) -> (Ansikte, Pose) {
        let fi = t * 2.4 * PI;
        let f = fi.sin() * amp;
        let vy = fi.cos() * (3. * fi.sin()).tanh() * 12. * amp;
        let ora = kl(-8., 8., vy * 0.3);
        let mut ans = self.blanda(&self.uttryck("neutral"), &self.uttryck("glad"), 0.6);
        ans.titt = [5. * (if rikt > 0. { 1. } else if rikt < 0. { -1. } else { 0. }) * amp, 0.];
        let mut p = self.pose0();
        p.rikt = rikt; p.luta = o.luta * f; p.lyft = -f.abs() * 12.;
        p.ben = [16. * f, 16. * f]; p.ben_y = [-40. * (-f).max(0.), -40. * f.max(0.)];
        p.gang = rikt.abs(); p.sving = f;
        p.oron = [ora + fl, ora - fl];
        if o.boj { p.boj = 3.5 * rikt; }
        (ans, p)
    }

    /// ARMROR.geo: armens vilovinkel i bild (grader) ur axeln och tassen
    fn vila_vinkel(&self, i: usize) -> f64 {
        let n = if i == 1 { "r" } else { "l" };
        let (p, h) = (par(&self.d["RIGG"][format!("arm-{n}")]), par(&self.d["HAND"][n]));
        (-(h[1] - p[1])).atan2((h[0] - p[0]).abs()).to_degrees()
    }
    /// ARMROR.satt(f, p, i, h, k): armen i till höjden h i bild (grader över vågrätt), blandat med k, bakom kroppen
    pub fn satt(&self, f: &Ansikte, p: &Pose, i: usize, h: f64, k: f64) -> (Ansikte, Pose) {
        let nn = self.neutral().armar[i];
        let (mut f, mut p) = (f.clone(), p.clone());
        let nu = f.armar[i] + p.armar[i];
        f.armar[i] = mix(f.armar[i], nn, k);
        p.armar[i] = mix(nu, h - self.vila_vinkel(i), k) - f.armar[i];
        p.fram[i] *= 1. - k;
        (f, p)
    }
    /// ARMROR.hojd: posens armvinkel A (f.armar + p.armar) → höjden i bild
    pub fn hojd(&self, i: usize, a: f64) -> f64 { a + self.vila_vinkel(i) }
    /// ARMROR.tass: tassens mitt i figurens ruta när armen i har höjden h
    pub fn tass(&self, i: usize, h: f64) -> [f64; 2] {
        let n = if i == 1 { "r" } else { "l" };
        let ([px, py], [hx, hy]) = (par(&self.d["RIGG"][format!("arm-{n}")]), par(&self.d["HAND"][n]));
        let (l, s, a) = ((hx - px).hypot(hy - py), if i == 1 { 1. } else { -1. }, h.to_radians());
        [px + s * l * a.cos(), py - l * a.sin()]
    }
    /// ARMROR.vinka(f, p, tl, k, { hand }): armen bakom kroppen, snett upp och ut förbi kanten (HAND.vinka, standard 30° ± 16°, 1,3 gånger/s),
    /// kroppen lutar lite med. hand 0 vänster, 1 höger (JS standard). k ur in_ut().
    pub fn vinka(&self, f: &Ansikte, p: &Pose, tl: f64, k: f64, hand: usize) -> (Ansikte, Pose) {
        let (h, sv) = self.vink_tal(hand);
        let s = (2. * PI * 1.3 * tl).sin();
        let (f, mut p) = self.satt(f, p, hand, h + sv * s, k);
        p.luta += (if hand == 1 { -1. } else { 1. }) * k * (1.5 + 1.2 * s);
        (f, p)
    }
    /// ARMROR.vinkTal med synlig, fri och zon: höjden sänks tills hela tassen syns utanför kroppen, och lyfts ur gömzonen (GOM)
    fn vink_tal(&self, i: usize) -> (f64, f64) {
        let (h0, sv) = self.d["HAND"]["vinka"].as_array().map_or((30., 16.), |a| (a[0].as_f64().unwrap_or(30.), a[1].as_f64().unwrap_or(16.)));
        let n = if i == 1 { "r" } else { "l" };
        let (a, t, [cx, cy, rx, ry]) = (par(&self.d["RIGG"][format!("arm-{n}")]), par(&self.d["HAND"][n]), self.kropp);
        let m = 0.3 * (t[0] - a[0]).hypot(t[1] - a[1]);
        let fri = |h: f64| { let [x, y] = self.tass(i, h); ((x - cx) / (rx + m)).powi(2) + ((y - cy) / (ry + m)).powi(2) >= 1. };
        let mut h = h0 + sv;
        while h > -10. && !fri(h) { h -= 2.; }
        h -= sv;
        if let Some(till) = self.d["GOM"]["till"].as_f64() { if h - sv - self.vila_vinkel(i) < till { h = till + self.vila_vinkel(i) + sv; } }
        (h, sv)
    }
    /// ROR.hoppa(t) i rigg-motor.js (slinga 2,4 s): huk 0,35 s, 1 s i luften, landning 0,3 s. hopp_arm = RORELSE.hoppArm: armarna i luften
    /// ur l 0–1 (Kanel, Hugo, Ludde, Pip |_| 32., standard |l| 16. * (PI * l).sin()). RORELSE0.hopp gäller (Ella har egna öron i hoppet).
    pub fn hoppa(&self, t: f64, hopp_arm: impl Fn(f64) -> f64) -> (Ansikte, Pose) {
        let k = t % 2.4;
        let (mut lyft, mut vy, mut fot, mut glad) = (0., 0., 0., 0.);
        let (sy, sx, arm) = if k > 0.35 && k < 1.35 {
            let l = k - 0.35;
            let kant = mjuk(l / 0.1) * mjuk((1. - l) / 0.1);
            let fart = (1. - 2. * l).abs() * kant;
            lyft = -4. * 220. * l * (1. - l); vy = -4. * 220. * (1. - 2. * l) / 30. * kant; fot = -30. * kant; glad = kant;
            (0.1 * fart, -0.075 * fart, hopp_arm(l) * kant)
        } else {
            let tryck = if k <= 0.35 { (k / 0.35 * PI).sin() } else { (kl(0., 1., (k - 1.35) / 0.3) * PI).sin() };
            (-0.12 * tryck, 0.1 * tryck, -12. * tryck)
        };
        let ora = kl(-25., 25., vy * 0.9);
        let mut p = self.pose0();
        p.lyft = lyft; p.strack = sy; p.bred = sx; p.armar = [arm, arm]; p.ben_y = [fot, fot]; p.oron = [ora, ora];
        p.svans = (t * 3.).sin() * 3.;   // RORELSE0.svans
        (self.blinka(&self.blanda(&self.uttryck("glad"), &self.uttryck("jatteglad"), glad), t), p)
    }
    /// ARMROR.bara vid sidan (k 1): armen HAND.bara (standard 10°) ut från vilan, saken i handen (hall)
    pub fn bara(&self, f: &Ansikte, p: &Pose, i: usize) -> (Ansikte, Pose) {
        let ut = self.d["HAND"]["bara"].as_f64().unwrap_or(10.);
        let (f, mut p) = self.satt(f, p, i, self.vila_vinkel(i) + self.neutral().armar[i] + ut, 1.);
        p.hall[i] = 1.;
        (f, p)
    }
    /// nicka(f, p, tl, d, ggr)
    pub fn nicka(&self, f: &Ansikte, p: &Pose, tl: f64, d: f64, ggr: f64) -> (Ansikte, Pose) {
        let ut = kl(0., 1., tl / d);
        let dipp = |u: f64| (1. - (2. * PI * ggr * u).cos()) / 2.;
        let (n, nl) = (dipp(ut), dipp(kl(0., 1., (ut - 0.1) / 0.9)));
        let mut f = f.clone(); f.titt[1] += 5. * n;
        let mut p = p.clone();
        p.nick = [n, nl]; p.strack -= 0.012 * n; p.bred += 0.006 * n; p.oron = [p.oron[0] + 8. * nl, p.oron[1] + 8. * nl];
        (f, p)
    }
    /// skakaHuvud(f, p, tl, d, varv) i rigg-motor.js: lugnt fram och tillbaka (standard 2,5 varv på 2,6 s), blicken följer,
    /// kroppen lutar högst 1,5°, öronen släpar 0,9 rad efter och lutar 6°
    pub fn skaka_huvud(&self, f: &Ansikte, p: &Pose, tl: f64, d: f64, varv: f64) -> (Ansikte, Pose) {
        let e = mjuk(kl(0., 1., tl / 0.35)) * mjuk(kl(0., 1., (d - tl) / 0.45));
        let fas = 2. * PI * varv * kl(0., d, tl) / d;
        let (sk, sl) = (e * fas.sin(), e * (fas - 0.9).sin());
        let mut f = f.clone(); f.titt = [f.titt[0] + 9. * sk, f.titt[1] + 2. * e];
        let mut p = p.clone();
        p.skak = [sk, sl]; p.luta += 1.5 * sk; p.oron = [p.oron[0] + 6. * sl, p.oron[1] - 6. * sl];
        (f, p)
    }
    /// ARMROR.peka(f, p, mal, k): armen på målets sida pekar mot mal (figurens ruta), höjden mellan HAND.peka (standard −30 … 40),
    /// blicken dit, figuren lutar 1,5° åt det hållet. ponytail: synlig()/gömzonen räknas inte (Kanel har ingen GOM och 092 pekar lågt).
    pub fn peka(&self, f: &Ansikte, p: &Pose, mal: [f64; 2], k: f64) -> (Ansikte, Pose) {
        let i = if mal[0] < 512. { 0 } else { 1 };
        let n = if i == 1 { "r" } else { "l" };
        let [px, py] = par(&self.d["RIGG"][format!("arm-{n}")]);
        let s = if i == 1 { 1. } else { -1. };
        let (lo, hi) = self.d["HAND"]["peka"].as_array().map_or((-30., 40.), |a| (a[0].as_f64().unwrap_or(-30.), a[1].as_f64().unwrap_or(40.)));
        let h = kl(lo, hi, (py - mal[1]).atan2((s * (mal[0] - px)).max(40.)).to_degrees());
        let mut f2 = f.clone();
        f2.titt = mix2(f.titt, [kl(-12., 12., (mal[0] - 512.) / 25.), kl(-6., 12., (mal[1] - 430.) / 25.)], k);
        let (f2, mut p2) = self.satt(&f2, p, i, h, k);
        p2.luta = p.luta + (if i == 1 { -1.5 } else { 1.5 }) * k;
        (f2, p2)
    }
    /// figurKort().nick: nicka 2 s från tl 0
    pub fn nick(&self, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
        if (0. ..2.).contains(&tl) { self.nicka(f, p, tl, 1.6, 2.) } else { (f.clone(), p.clone()) }
    }
    /// vila(f, p, t): blicken åt sidan var 3–5:e s, ansiktet och tyngden följer, ibland vippar ett öra (RORELSE.boj: Kanel har boj)
    pub fn vila(&self, f: &Ansikte, p: &Pose, t: f64) -> (Ansikte, Pose) {
        if self.blickar.is_empty() { return (f.clone(), p.clone()); }
        let w = (1. - (f.titt[0].hypot(f.titt[1]) / 10.).min(1.)) * (1. - f.sov.max(f.glad[0]).max(f.glad[1]));
        let puls = |t0: f64, h: f64, in_: f64, ut: f64| mjuk(kl(0., 1., (t - t0) / in_)) * mjuk(kl(0., 1., (t0 + h + ut - t) / ut));
        let (mut tx, mut ty, mut hv, mut or, mut tyngd, mut vipp) = (0., 0., 0., 0., 0., [0., 0.]);
        for &(t0, dx, dy, h, ora) in &self.blickar {
            if t0 - 0.5 > t { break; }
            if t > t0 + h + 1. { continue; }
            let (k, s, u) = (w * puls(t0, h, 0.18, 0.25), w * dx.signum(), (t - t0 + 0.35) / 0.3);
            tx += dx * k; ty += dy * k;
            hv += s * puls(t0 + 0.12, h, 0.3, 0.35); or += s * puls(t0 + 0.2, h, 0.3, 0.4); tyngd += s * puls(t0 + 0.1, h, 0.6, 0.6);
            if ora && u > 0. && u < 1. { vipp[if dx < 0. { 0 } else { 1 }] -= 8. * w * (PI * u).sin(); }
        }
        let mut f = f.clone(); f.titt = [f.titt[0] + tx, f.titt[1] + ty];
        let mut p = p.clone();
        p.skak = [p.skak[0] + 0.16 * hv, p.skak[1] + 0.12 * or];
        p.oron = [p.oron[0] + vipp[0], p.oron[1] + vipp[1]];
        p.boj += 1.2 * tyngd;
        (f, p)
    }
    /// ROR.klappa(t) (klappNy) som pose: armarna fram och händerna möts tre gånger på 3 s
    pub fn klappa(&self, t: f64) -> Pose {
        let (k, kn) = (&self.d["KLAPP"], &self.d["KLAPPNY"]);
        let g = |v: &Value| v.as_f64().unwrap_or(0.);
        let tt = t % 3.;
        let in_ = mjuk(kl(0., 1., tt / 0.4)) * mjuk(kl(0., 1., (3. - tt) / 0.4));
        let mot = mjuk(kl(0., 1., (tt - 0.4) / 0.35)) * mjuk(kl(0., 1., (2.6 - tt) / 0.35));
        let c = if tt > 0.75 && tt < 2.25 { (PI * (tt - 0.75) / 0.5).cos().abs() } else { 1. };
        let tc = 1. + 0.5 * ((tt - 1.) / 0.5).floor();
        let gl = (tt - tc) / 0.25;
        let gnista = if tt >= 1. && tc <= 2. && gl < 1. { gl } else { 0. };
        let a = mix2(par(&kn["kontakt"]), par(&kn["oppen"]), c);
        let v = mix(g(&k["v"]), a[0], mot);
        let smack = in_ * mot * (1. - c).powi(4);
        let mut p = self.pose0();
        p.fram = [in_, in_]; p.hand = 1.; p.armar = [v * in_, v * in_];
        p.klapp = in_ * mix(g(&k["in"]), a[1], mot); p.arm_y = in_ * mix(g(&k["ner"]), g(&kn["y"]), mot); p.gnista = gnista;
        p.strack = -0.025 * smack; p.bred = 0.02 * smack; p.lyft = 6. * smack; p.oron = [4. * smack, 4. * smack];
        p.svans = (t * 3.).sin() * 3.;   // RORELSE0.svans
        p
    }
    /// blinka(f, t): riggsidans skapaBlinka(frö)
    pub fn blinka(&self, f: &Ansikte, t: f64) -> Ansikte { self.blink.bl(f, t) }
    /// renaOgon(BL, f, t) i uppslag.js: ögonen byter direkt mellan öppna och slutna, blinkningen blir u-bågen
    pub fn rena_ogon(&self, f: &Ansikte, t: f64) -> Ansikte {
        let mut f = f.clone();
        f.sov = if f.sov > 0.5 { 1. } else { 0. };
        let g = self.blink.bl(&f, t);
        let blink = (0..2).any(|i| g.lock[i] > f.lock[i] + 0.05 && g.lock[i] > 0.3);
        Ansikte { lock: f.lock, sov: if blink { 1. } else { f.sov }, ..g }
    }
}

/// liv(f, p, t): andas (3,6 s per andetag), inte när den sover
pub fn liv(f: &Ansikte, p: &Pose, t: f64) -> Pose {
    let mut p = p.clone();
    if f.sov > 0.5 { return p; }
    let a = (1. - (2. * PI * t / 3.6).cos()) / 2.;
    p.strack += 0.012 * a; p.bred += 0.006 * a; p.oron = p.oron.map(|o| o - 2. * a);
    p
}
/// ARMROR.inUt(tl, d, r): 0 → 1 → 0, r s in och ut (JS standard 0,4)
pub fn in_ut(tl: f64, d: f64, r: f64) -> f64 { mjuk((tl / r).min((d - tl) / r)) }
/// puls(u, a, b): 0 → 1 → 0 mellan a och b
pub fn puls(u: f64, a: f64, b: f64) -> f64 { (PI * kl(0., 1., (u - a) / (b - a))).sin() }

/// vink(f, p, tl, d, stor) i uppslag.js: armen bakom kroppen men högt (86–133°, så att tassen och underarmen syns utanför kanten),
/// stor = hej då (högre, 1,5 varv/s). Före tl 0 och efter d är den av.
pub fn vink(f: &Ansikte, p: &Pose, tl: f64, d: f64, stor: bool) -> (Ansikte, Pose) {
    if tl < 0. || tl > d { return (f.clone(), p.clone()); }
    let upp = mjuk((tl / 0.4).min((d - tl) / 0.4));
    let s = (2. * PI * if stor { 1.5 } else { 1.3 } * tl).sin();
    let (a, b) = if stor { (115., 18.) } else { (100., 14.) };
    let mut p = p.clone();
    p.armar[0] += upp * (a + b * s);
    p.fram[0] = 0.;
    p.luta += upp * (1.5 + 1.2 * s);
    (f.clone(), p)
}

#[cfg(test)]
mod test {
    use super::*;
    #[test]
    fn tal_som_i_js() {
        let r = Rigg::kanel();
        assert!((r.vila_vinkel(0) - (-44.625523113277175)).abs() < 1e-12, "{}", r.vila_vinkel(0));
        let p = r.klappa(1.0);
        assert_eq!((p.armar[0].round(), p.klapp.round(), p.arm_y.round()), (-149., 163., -30.));
        let s = r.pa(&r.pose0(), "sitter");
        assert_eq!((s.sank, s.ben[0], s.armar[0]), (48., 40., 6.));
        assert!((r.blink.0[0] - (0.6 + 1.8 * ((((62. * 7919.) % 233280.) * 9301. + 49297.) % 233280.) / 233280.)).abs() < 1e-12);
    }
    #[test]
    fn disa_laser() {
        let r = Rigg::disa();
        assert_eq!(r.fotter, 921.);
        let (g, h) = (r.uttryck("jatteglad"), r.pa(&r.pose0(), "hurra"));
        assert_eq!((g.glad, g.armar, h.armar, h.vink), ([1., 1.], [20., 20.], [80., 80.], 0.));
        assert_eq!(r.blanda_rak(&r.pose0(), &r.pose("magen"), 0.5).klapp, 20.);
    }
}
