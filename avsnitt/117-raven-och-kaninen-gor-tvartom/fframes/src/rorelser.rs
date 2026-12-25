//! Rörelseprovet: var räven, kaninen och sakerna är vid tiden s i varje klipp. Bara tal, ingen ritning.
//! Världen: 1 px = 1 px i bild vid zoom 1, marken på MARK. Greppens mått kommer ur stillbilderna (../grepp/scener.mjs).
use kritan::rigg::{Ansikte, Pose, Rigg, StegTal, kl, liv, mix, mix2, mjuk};
use std::f64::consts::PI;
use std::sync::LazyLock;

pub const MARK: f64 = 930.;
pub const K: f64 = 0.78;
pub type P2 = [f64; 2];

/// 0 → 1 mjukt mellan a och b
pub fn e(t: f64, a: f64, b: f64) -> f64 { mjuk(kl(0., 1., (t - a) / (b - a))) }
/// 0 → 1 → 0: upp vid a, ner vid b, r s i kanterna
pub fn stund(t: f64, a: f64, b: f64, r: f64) -> f64 { e(t, a, a + r) * (1. - e(t, b - r, b)) }
pub fn sv(hz: f64, t: f64) -> f64 { (2. * PI * hz * t).sin() }
/// en fjäder som startar vid 0 och klingar av (0 → svänger → 0)
fn darr(t: f64, hz: f64, d: f64) -> f64 { if t < 0. { 0. } else { (-t * 5. / d).exp() * sv(hz, t) } }
/// 0 → 1 med en liten överslängning
fn plopp(t: f64) -> f64 { if t <= 0. { 0. } else { 1. - (-t * 9.).exp() * (2. * PI * 1.6 * t).cos() } }

pub static RAV: LazyLock<Rigg> = LazyLock::new(|| kritan::v2::rigg("raven-rut").expect("räven"));
pub static KANIN: LazyLock<Rigg> = LazyLock::new(Rigg::kanel_sidan);

/// tydligt ledsen (Sanna 2026-12-25: "be more clearly sad"): rak nedåtböjd mun, branta bryn, halvslutna ögon som tittar ner
fn mycket_ledsen(r: &Rigg) -> Ansikte { let mut f = r.uttryck("ledsen"); f.le = -1.15; f.le_bred = 1.; f.bryn_v = 42.; f.bryn_y = [-2., -2.]; f.titt = [3., 9.]; f.lock = [0.18, 0.18]; f }
#[derive(Clone)]
pub struct Fig { pub rav: bool, pub f: Ansikte, pub p: Pose, pub x: f64, pub y: f64 }
fn rigg(rav: bool) -> &'static Rigg { if rav { &RAV } else { &KANIN } }
impl Fig {
    /// uttrycken [(från s, namn)], varje byte tar 0,15 s
    fn ny(rav: bool, s: f64, x: f64, l: &[(f64, &str)]) -> Self {
        let r = rigg(rav);
        let u = |n: &str| if n == "ledsen+" { mycket_ledsen(r) } else if rav { r.uttryck(n) } else { kritan::kanel::ny_uttryck(r, n) };
        let f = l.iter().skip(1).fold(u(l[0].1), |f, (a, n)| { let k = e(s, *a, a + 0.15); if k <= 0. { f } else if k >= 1. { u(n) } else { r.blanda(&f, &u(n), k) } });
        let f = r.blinka(&f, s + if rav { 0. } else { 1.3 });
        let p = liv(&f, &r.pose0(), s + if rav { 0. } else { 0.9 });
        Fig { rav, f, p, x, y: MARK }
    }
    pub fn fot(&self) -> f64 { rigg(self.rav).fotter }
    /// lägger på gången från x0 till x1 (start t0, d s, mjuk start in s och stopp ut s). arm: 1 armarna pendlar, 0 de håller i något
    fn gar(&mut self, s: f64, t0: f64, d: f64, x0: f64, x1: f64, (inn, ut): (f64, f64), arm: f64) {
        let t = kl(0., d, s - t0);
        let v = 1. / (d - inn / 2. - ut / 2.);
        let vag = v * if t < inn { t * t / (2. * inn) } else if t < d - ut { t - inn / 2. } else { d - inn / 2. - ut / 2. - (d - t).powi(2) / (2. * ut) } * (x1 - x0);
        let amp = e(t, 0., inn) * (1. - e(t, d - ut, d));
        if t <= 0. || t >= d { self.x = if t <= 0. { x0 } else { x1 }; return; }
        let (sg, n) = ((x1 - x0).signum(), vag.abs() / 125.);
        let (_, g) = rigg(self.rav).steg(n * 0.4167, amp, sg * amp, (n * 2.).sin(), &StegTal { luta: if self.rav { 3. } else { 4. }, boj: true });
        let p = &mut self.p;
        p.rikt = mix(p.rikt, 0.8 * sg, amp * arm); p.gang = amp * arm; p.sving = g.sving;
        p.luta += g.luta; p.lyft += g.lyft; p.ben = g.ben; p.ben_y = g.ben_y; p.boj += 0.6 * g.boj;
        p.oron = [p.oron[0] + g.oron[0], p.oron[1] + g.oron[1]]; p.svans += 8. * (n * PI).sin() * amp;
        self.f.titt[0] += 5. * sg * amp;
        self.x = x0 + vag;
    }
    /// vänder sig åt sidan (−1 … 1) med båda armarna åt det hållet (bada)
    fn at(mut self, rikt: f64, bada: f64) -> Self { self.p.rikt = rikt; self.p.bada = bada; self }
    /// ett litet hopp: h px högt
    fn hopp(&mut self, s: f64, t0: f64, d: f64, h: f64) {
        let q = kl(0., 1., (s - t0) / d); let huk = stund(s, t0 - 0.25, t0 + 0.06, 0.15) + stund(s, t0 + d - 0.03, t0 + d + 0.28, 0.14); let l = (PI * q).sin();
        let p = &mut self.p;
        p.strack += 0.03 * l - 0.07 * huk; p.bred += 0.045 * huk; p.ben_y = p.ben_y.map(|v| v - 22. * l); p.lyft -= 4. * h / K * q * (1. - q);
        p.oron = p.oron.map(|o| o - 8. * (1. - 2. * q) * l);
    }
    fn skratt(&mut self, s: f64, a: f64, b: f64) { let k = stund(s, a, b, 0.3); self.p.lyft -= 7. * k * sv(1.7, s).abs(); self.p.strack += 0.012 * k * sv(3.4, s); self.p.luta += 1.2 * k * sv(0.85, s); }
}

/// en kloss: mitten och vridningen
#[derive(Clone, Copy, Debug)]
pub struct Kloss { pub m: P2, pub v: f64 }
/// mössan: mitten nertill, bredden, vridningen, hur långt vart öra kommit upp ur hålet (0–1)
#[derive(Clone, Copy)]
pub struct Mossa { pub m: P2, pub w: f64, pub v: f64, pub ora: P2 }
/// det som finns i klippet utöver figurerna
#[derive(Clone, Default)]
pub struct Saker { pub lock: f64, pub mossa: Option<Mossa>, pub vagn: Option<P2>, pub snore: f64, pub klossar: Vec<Kloss>, pub sov: f64, pub kudde: f64, pub sov_s: P2, pub zt: f64 }
#[derive(Clone)]
pub struct Scen { pub rav: Fig, pub kan: Fig, pub s: Saker }

// ---- 1 går / stannar ----
fn gar_stannar(s: f64) -> Scen {
    let mut rav = Fig::ny(true, s, 420., &[(0., "glad"), (5.2, "nyfiken"), (8.2, "glad")]);
    if s < 5.6 { rav.gar(s, 0.3, 4.5, 420., 1540., (0.4, 0.45), 1.); } else { rav.gar(s, 5.8, 2.0, 1540., 1215., (0.4, 0.4), 1.); }
    rav.p.rikt -= 0.7 * stund(s, 5.0, 6.2, 0.3) * (1. - rav.p.gang);
    // kaninen stannar tvärt: 0,27 s, sedan gungar kroppen och öronen efter
    let mut kan = Fig::ny(false, s, -170., &[(0., "glad"), (3.7, "fnissig"), (5.6, "glad")]);
    kan.gar(s, 0.3, 3.1, -170., 590., (0.4, 0.27), 1.);
    let d = darr(s - 3.35, 1.5, 1.4);
    kan.p.boj += 5. * d; kan.p.oron = [kan.p.oron[0] - 12. * d, kan.p.oron[1] + 12. * d];
    kan.p.rikt += 0.5 * stund(s, 5.6, 8.6, 0.3);
    Scen { rav, kan, s: Saker::default() }
}

// ---- 2 öppnar / stänger ----
fn kistan(s: f64) -> Scen {
    let (upp, ner) = (e(s, 0.9, 1.7), e(s, 5.3, 5.62));
    let mut rav = Fig::ny(true, s, 0., &[(0., "nyfiken"), (1.5, "glad"), (5.5, "forvanad"), (7.6, "fnissig")]);
    let hall = 1. - e(s, 4.8, 5.2);   // släpper taget och backar innan locket kommer
    rav.x = mix(440., 520., hall); rav = rav.at(1., hall);
    let tag = stund(s, 0.5, 1.9, 0.35);
    rav.p.strack += 0.05 * (upp * (1. - e(s, 1.9, 2.4))) - 0.05 * stund(s, 0.4, 1.1, 0.3); rav.p.luta += 2. * tag; rav.p.armar = [16. * upp * hall; 2];
    rav.p.nick[0] += 0.5 * stund(s, 2.4, 4.2, 0.4); rav.p.boj += 2. * stund(s, 2.4, 4.2, 0.5);
    let mut kan = Fig::ny(false, s, 1500., &[(0., "nyfiken"), (5.0, "fnissig"), (6.5, "glad"), (8.6, "fnissig")]);
    kan = kan.at(-1., e(s, 4.4, 4.8));
    if s < 5.1 { kan.gar(s, 4.0, 0.9, 1500., 1405., (0.2, 0.2), 0.); } else { kan.x = 1405.; }
    let fore = stund(s, 4.7, 5.6, 0.3);
    kan.p.armar = [34. * fore; 2]; kan.p.strack += 0.05 * fore - 0.06 * stund(s, 5.4, 6.0, 0.18); kan.p.luta -= 2.5 * stund(s, 5.25, 6.1, 0.25);
    let (f, p) = KANIN.skaka_huvud(&kan.f, &kan.p, s - 6.5, 2., 2.); kan.f = f; kan.p = p;
    rav.skratt(s, 7.7, 9.4); kan.skratt(s, 8.7, 9.6);
    let studs = 0.035 * darr(s - 1.7, 2.2, 0.8) + 0.06 * (darr(s - 5.62, 3., 0.5)).abs();
    Scen { rav, kan, s: Saker { lock: kl(0., 1.05, upp * (1. - ner) + studs), mossa: Some(Mossa { m: [960., 797.], w: 250., v: 0., ora: [0.; 2] }), ..Default::default() } }
}

// ---- 3 tar på / tar av ----
const PA: P2 = [560., 504.];
const HOPP: f64 = 7.2; const TAG: f64 = 7.32;
fn mossan(s: f64) -> Scen {
    let (lyft, ner, upp) = (e(s, 0.7, 1.6), e(s, 1.7, 2.15), e(s, 3.5, 3.9));
    let mut rav = Fig::ny(true, s, PA[0], &[(0., "nyfiken"), (3.6, "glad"), (4.1, "jatteglad"), (5.2, "glad"), (7.45, "forvanad"), (9.8, "fnissig")]);
    let slapp = 1. - e(s, 0.7, 1.05);
    rav = rav.at(slapp, slapp);
    let armupp = e(s, 0.8, 1.3) * (1. - e(s, 4.0, 4.5));
    rav.p.armar = [92. * armupp; 2];
    rav.p.strack += 0.04 * stund(s, 0.9, 1.8, 0.3) - 0.04 * stund(s, 1.95, 2.6, 0.2) + 0.03 * stund(s, 3.5, 4.1, 0.2);
    rav.p.luta += 2.5 * sv(0.8, s) * stund(s, 2.4, 3.5, 0.3);   // ser ingenting: vaggar lite
    // öronen viks ut när mössan kommer ner och reser sig när den lyfts av
    let av = s - TAG - 0.1;
    let vik = e(s, 1.6, 1.95) * (1. - e(av, 0., 0.3)) - 0.25 * darr(av - 0.25, 1.6, 1.);
    rav.p.oron = [rav.p.oron[0] + 62. * vik, rav.p.oron[1] + 62. * vik];
    if s > 2.1 && s < TAG + 0.08 { rav.p.ovrigt.insert("utanOron".into(), 1.into()); }
    // kaninen kommer, hoppar bakåt med tassen i mössans kant (TAG = när tassen når dit) och tar ner mössan framför sig
    let kanin = |s: f64| { let mut k = Fig::ny(false, s, 1620., &[(0., "nyfiken"), (7.4, "fnissig")]);
        k.gar(s, 5.2, 1.5, 1620., 1060., (0.35, 0.3), 1.);
        k.hopp(s, HOPP, 0.8, 180.); k.x += 300. * e(s, HOPP + 0.08, HOPP + 0.95);
        k };
    let mut kan = kanin(s);
    let (vand, fram) = (e(s, 6.6, 6.95), e(s, 8.0, 8.5));
    kan.p.rikt = mix(kan.p.rikt, -1., vand); kan.p.bada = fram;
    kan.p.armar[0] += 55. * vand * (1. - fram);
    kan.skratt(s, 9.4, 11.);
    // mössan: ur tassen, i en båge upp över huvudet, ner över ögonen, upp till pannan; sedan följer den kaninens tass
    let p = mix2([PA[0] + 350., 730.], [PA[0], 330.], lyft);
    let mut m = [p[0], p[1] - 160. * lyft * (1. - lyft)];
    m[1] = mix(m[1], 562., ner); m[1] = mix(m[1], PA[1], upp) + 14. * darr(s - 3.9, 2.2, 0.6);
    let pa_tass = |s: f64| { let k = kanin(s); [k.x, MARK + K * k.p.lyft] };
    let (lutar, h) = (rav.f.luta + rav.p.luta, MARK - m[1]);   // på huvudet lutar och sträcker den sig med räven
    let m = if s < TAG { [m[0] + ner * h * lutar.to_radians().sin(), m[1] - ner * h * (rav.f.strack + rav.p.strack - 1.)] } else {
        let (a, b) = (pa_tass(TAG), pa_tass(s)); let sv = e(s, TAG, TAG + 0.25) * (1. - e(s, 7.7, 8.2));
        mix2([b[0] + PA[0] - a[0] + 78. * e(s, TAG, 7.75), b[1] + PA[1] - a[1] + 6. * sv], [kan.x - 365., 720. + K * kan.p.lyft], fram) };
    let tk = e(s, TAG, 8.3);
    let w = mix(mix(330., 392., lyft), 330., tk);
    let ora = [plopp(s - 4.0), plopp(s - 4.45)].map(|o| o * (1. - e(s, TAG, TAG + 0.08)));
    Scen { s: Saker { mossa: Some(Mossa { m, w, v: mix(mix(8., 0., lyft) + lutar * ner * (1. - tk), -8., tk), ora }), ..Default::default() }, rav, kan }
}

// ---- 4 drar / stoppar ----
fn vagnen(s: f64) -> Scen {
    // vagnen rullar och stannar tvärt när kaninen fått tag (s 4.6). d: rycken när räven drar utan att komma någonstans
    let (t0, t1) = (0.5, 4.7);
    let t = kl(0., t1 - t0, s - t0); let v = 105.;
    let x = 60. + v * if t < 0.8 { t * t / 1.6 } else { t - 0.4 } - v * 0.12 * e(s, t1 - 0.24, t1);
    let ryck = (0..3).map(|i| stund(s, 5.1 + 0.75 * i as f64, 5.75 + 0.75 * i as f64, 0.28)).sum::<f64>();
    let vagn = x + 5. * ryck;
    let mut rav = Fig::ny(true, s, vagn + 1070., &[(0., "glad"), (4.75, "forvanad"), (7.6, "glad"), (8.0, "skrattar")]);
    rav = rav.at(-1., 1.);
    let gang = stund(s, t0, t1 + 0.1, 0.4); let n = (x - 60.) / 95.;
    let mut ga = Fig::ny(true, 0., 0., &[(0., "neutral")]); ga.p = RAV.steg(n * 0.4167, gang, 0.5 * gang, 0., &StegTal { luta: 3., boj: false }).1;
    rav.p.ben = ga.p.ben; rav.p.ben_y = ga.p.ben_y; rav.p.lyft += ga.p.lyft; rav.p.luta += ga.p.luta;
    let slapp = 1. - e(s, 7.5, 7.9);
    rav.p.luta += (3. + 4.5 * ryck) * slapp; rav.p.strack -= 0.03 * ryck; rav.x += 14. * ryck; rav.p.svans += 6. * ryck;
    rav.skratt(s, 8.1, 9.8);
    let mut kan = Fig::ny(false, s, 0., &[(0., "glad"), (4.7, "fnissig")]);

    let mal = x - 310.;
    if s < 4.5 { kan.gar(s, 1.9, 2.6, -760., 60. + v * 3.6 - 310., (0.3, 0.25), 1.); } else { kan.x = mix(60. + v * 3.6 - 310., mal, e(s, 4.5, 4.7)); }
    let h = e(s, 4.15, 4.5);
    kan.p.rikt = mix(kan.p.rikt, 1., h); kan.p.bada = h; kan.p.gang *= 1. - h;
    let emot = e(s, 4.55, 4.8) * (1. - e(s, 7.6, 8.));
    kan.p.luta -= (3.5 + 2. * ryck) * emot; kan.p.strack -= 0.04 * emot; kan.x += 5. * ryck;
    kan.p.oron = [kan.p.oron[0] + 10. * darr(s - 4.65, 1.6, 1.2), kan.p.oron[1] - 10. * darr(s - 4.65, 1.6, 1.2)];
    kan.skratt(s, 8.2, 9.8);
    // snöret är spänt när räven drar, annars hänger det lite
    let snore = mix(0.35, 1., (gang + ryck).min(1.)) * mix(0.3, 1., slapp);
    Scen { rav, kan, s: Saker { vagn: Some([vagn, x]), snore, ..Default::default() } }
}

// ---- 5 bygger, 6 river, 7 ger ----
/// klossens bredd i bild 210; mitten 105 över underkanten, nästa kloss 192 upp
pub const TX: f64 = 960.;
const M1: P2 = [TX, 825.]; const M2: P2 = [TX, 633.]; const TRE: P2 = [TX, 449.];
fn bygger(s: f64) -> Scen {
    let forsta = s < BYGG_KLIPP;
    let mut rav = Fig::ny(true, s, 0., &[(0., "glad"), (4.75, "jatteglad")]);
    rav = rav.at(1., if forsta { 1. - e(s, 2.0, 2.25) } else { 0. });
    let (b2, tri);
    if forsta {
        rav.gar(s, 0.1, 1.4, 270., 570., (0.35, 0.35), 0.);
        let ner = e(s, 1.6, 1.9);
        rav.p.luta += 1.5 * ner * (1. - e(s, 2., 2.2)); rav.p.strack += 0.03 * (1. - ner);
        b2 = [rav.x + 390., mix(M2[1] - 34. + rav.p.lyft * 0.6, M2[1], ner)]; tri = None;
    } else {
        rav.gar(s, BYGG_KLIPP + 0.1, 1.3, 285., 538., (0.35, 0.35), 0.);
        let (ner, sl) = (e(s, 4.1, 4.4), e(s, 4.5, 4.9));
        rav.p.armar[1] = 92. * (1. - sl); rav.p.strack += 0.03 * (1. - sl); rav.p.luta += 3. * (1. - sl);
        b2 = M2; tri = Some([rav.x + 422., mix(TRE[1] - 16. + rav.p.lyft * 0.6, TRE[1], ner)]);
        rav.skratt(s, 4.9, 6.);
    }
    let kan = Fig::ny(false, s, 1500., &[(0., "nyfiken")]).at(-1., 0.);
    let mut klossar = vec![Kloss { m: M1, v: 0. }, Kloss { m: b2, v: 0. }];
    if let Some(t) = tri { klossar.push(Kloss { m: t, v: 0. }); }
    Scen { rav, kan, s: Saker { klossar, ..Default::default() } }
}
pub const BYGG_KLIPP: f64 = 2.5;
/// Raset: den mittersta klossen skjuts ut över den understa, tippar runt dess kant och landar bredvid. Trekanten flyger av och landar längre bort.
fn raset(s: f64) -> [Kloss; 3] {
    let skjut = e(s, 1.9, 2.5) * 22. + e(s, 3.0, 3.35) * 88.;
    let u = kl(0., 1., (s - 3.3) / 0.5); let v = u * u;   // tippar allt fortare
    let (kant, th) = ([TX - 105., 731.], (-90. * v).to_radians());
    let rel = [M2[0] - skjut - kant[0], M2[1] - kant[1]];
    let mut m = [kant[0] + rel[0] * th.cos() - rel[1] * th.sin(), kant[1] + rel[0] * th.sin() + rel[1] * th.cos()];
    let f = kl(0., 1., (s - 3.8) / 0.12); m[1] = mix(m[1], M1[1], f * f) - 9. * (PI * kl(0., 1., (s - 3.92) / 0.18)).sin();
    m[0] -= 6. * f;
    let g = kl(0., 1., (s - 3.32) / 0.62); let st = kl(0., 1., (s - 3.94) / 0.25);
    let bx = TX - skjut;
    let mut t = [bx - 390. * g - 24. * mjuk(st), 0.]; let tv = -120. * mjuk(g);
    let luft = mix(TRE[1], golv_tre(-120.), g * g) - 280. * g * (1. - g) - 18. * (PI * st).sin();
    t[1] = luft.min(golv_tre(tv));
    [Kloss { m: M1, v: 0. }, Kloss { m, v: -90. * v }, Kloss { m: t, v: tv - 2.5 * stund(s, 1.9, 3.3, 0.3) }]
}
/// trekantens hörn kring mitten (bildens 411 × 380 i bredd 205) och mittens y när den står på golvet, vriden v grader
pub const TRE_HORN: [P2; 3] = [[0., -86.], [94., 84.], [-94., 84.]];
pub const FYR_HORN: [P2; 4] = [[-97., -97.], [97., -97.], [97., 97.], [-97., 97.]];
pub fn horn(k: Kloss, h: &[P2]) -> Vec<P2> { let (s, c) = k.v.to_radians().sin_cos(); h.iter().map(|[x, y]| [k.m[0] + x * c - y * s, k.m[1] + x * s + y * c]).collect() }
fn golv_tre(v: f64) -> f64 { MARK - 8. - horn(Kloss { m: [0., 0.], v }, &TRE_HORN).iter().map(|p| p[1]).fold(f64::MIN, f64::max) }
fn river(s: f64) -> Scen {
    let mut rav = Fig::ny(true, s, 30., &[(0., "glad"), (2.2, "forvanad"), (4.2, "ledsen+")]).at(0.8, 0.);
    let sjunk = e(s, 4.2, 4.8);   // sjunker ihop: öronen slokar, armarna hänger
    rav.p.oron = rav.p.oron.map(|o| o - 8. * sjunk); rav.p.strack -= 0.05 * sjunk; rav.p.bred += 0.03 * sjunk; rav.p.armar = rav.p.armar.map(|a| a - 14. * sjunk); rav.p.rikt = mix(0.8, 0.5, sjunk);
    rav.p.nick[0] += 0.5 * e(s, 4.3, 4.8);
    let mut kan = Fig::ny(false, s, 0., &[(0., "glad"), (1.9, "fnissig"), (3.6, "skrattar")]);
    let grepp = e(s, 1.3, 1.6) * (1. - e(s, 3.7, 4.1));
    kan = kan.at(-1., grepp);
    if s < 1.7 { kan.gar(s, 0., 1.6, 1640., 1322., (0.1, 0.35), 0.); } else if s < 3.7 { kan.x = 1322. - e(s, 1.9, 2.5) * 22. - e(s, 3.0, 3.35) * 88.; } else { kan.gar(s, 3.8, 0.9, 1212., 1330., (0.25, 0.25), 0.); }
    kan.p.rikt = mix(-1., -0.4, e(s, 3.8, 4.3));
    kan.p.luta -= 2.5 * stund(s, 1.8, 3.6, 0.3); kan.p.strack -= 0.04 * stund(s, 2.7, 3.15, 0.2);
    kan.skratt(s, 4.4, 6.6);
    Scen { rav, kan, s: Saker { klossar: raset(s).into(), ..Default::default() } }
}
fn ger(s: f64) -> Scen {
    let mut rav = Fig::ny(true, s, 560., &[(0., "ledsen+"), (1.3, "glad"), (2.2, "skrattar")]);
    let tar = e(s, 1.3, 1.6) * (1. - 0.);
    rav = rav.at(mix(0.5, 1., tar), tar); let sjunk = 1. - e(s, 1.3, 1.75);
    rav.p.oron = rav.p.oron.map(|o| o - 8. * sjunk); rav.p.strack -= 0.05 * sjunk; rav.p.bred += 0.03 * sjunk; rav.p.armar = rav.p.armar.map(|a| a - 14. * sjunk);
    let mut kan = Fig::ny(false, s, 0., &[(0., "glad"), (2.3, "skrattar")]).at(-1., 1. - e(s, 1.8, 2.1));
    kan.gar(s, 0., 1.1, 1470., 1248., (0.1, 0.35), 0.);
    let t = [mix(kan.x - 358., 890., e(s, 1.1, 1.3)), 668. + 0.6 * kan.p.lyft * (1. - tar)];
    rav.skratt(s, 2.3, 4.2); kan.skratt(s, 2.5, 4.2);
    Scen { rav, kan, s: Saker { klossar: vec![Kloss { m: t, v: 0. }], ..Default::default() } }
}

// ---- 8 somnar / vaknar ----
const SOVX: f64 = 680.; const SOVY: f64 = 905.;
pub const SOV: [f64; 2] = [2.6, 7.3];
fn sover(s: f64) -> Scen {
    let mut rav = Fig::ny(true, s, SOVX, &[(0., "glad"), (0.4, "gapar"), (1.5, "somnig"), (2.2, "sover"), (7.3, "neutral"), (8.1, "glad"), (8.6, "jatteglad")]);
    rav.y = SOVY;
    // ner i en hög, sovbilden tar över när räven är som plattast; upp samma väg
    let platt = e(s, 1.9, SOV[0]) * (1. - e(s, SOV[1], SOV[1] + 0.5) - 0.12 * darr(s - SOV[1] - 0.45, 1.8, 0.9));
    rav.p.strack -= 0.34 * platt; rav.p.bred += 0.16 * platt;
    rav.p.oron = [rav.p.oron[0] + 12. * platt, rav.p.oron[1] + 12. * platt];
    let gasp = stund(s, 0.4, 1.5, 0.3); rav.p.upp += 0.5 * gasp; rav.p.strack += 0.03 * gasp;
    if s > SOV[1] { let ett = 1. - e(s, 7.65, 7.75); rav.f.lock = [rav.f.lock[0].max(0.), rav.f.lock[1].max(ett)]; }   // först ett öga, sedan båda
    rav.hopp(s, 8.6, 0.55, 45.);
    let mut kan = Fig::ny(false, s, 0., &[(0., "glad"), (6.1, "nyfiken"), (7.6, "glad"), (8.6, "fnissig")]);
    kan.gar(s, 4.3, 1.7, 2330., 1500., (0.3, 0.35), 1.);
    if s > 6. { kan.p.rikt = mix(0., -0.8, e(s, 6., 6.3)); kan.p.luta -= 3. * stund(s, 6.3, 7.3, 0.3); kan.p.strack += 0.03 * stund(s, 6.6, 6.9, 0.12); }
    let and = 0.018 * sv(0.32, s - SOV[0]);
    let in_ = 0.10 * (1. - plopp(s - SOV[0])); let ut = 0.08 * e(s, 7.0, SOV[1]);
    Scen { rav, kan, s: Saker { sov: if (SOV[0]..SOV[1]).contains(&s) { 1. } else { 0. }, kudde: 0.03 * stund(s, 2.3, 7.5, 0.4) + 0.03 * stund(s, 9.1, 9.5, 0.15), sov_s: [1. + in_ + ut * 0.5 - and * 0.4, 1. - in_ + and - ut], zt: s - 3.2, ..Default::default() } }
}

/// klippen: ordet, längden, kameran [mitten x, y, zoom]
pub const KLIPP: [(&str, f64, [f64; 3]); 8] = [("1 går / stannar", 9., [800., 560., 0.86]), ("2 öppnar / stänger", 9.8, [950., 560., 1.05]), ("3 tar på / tar av", 11.2, [900., 520., 0.98]),
    ("4 drar / stoppar", 10., [830., 560., 0.86]), ("5 bygger", 6., [960., 590., 1.]), ("6 river", 6.8, [760., 580., 0.88]), ("7 vännerna", 4.4, [900., 560., 1.05]), ("8 somnar / vaknar", 10., [980., 580., 0.98])];
pub fn klipp(t: f64) -> (usize, f64) { let mut a = 0.; for (i, k) in KLIPP.iter().enumerate() { if t < a + k.1 { return (i, t - a); } a += k.1; } (KLIPP.len() - 1, KLIPP[KLIPP.len() - 1].1 - 1e-3) }
pub fn scen(n: usize, s: f64) -> Scen { [gar_stannar, kistan, mossan, vagnen, bygger, river, ger, sover][n](s) }

#[cfg(test)]
mod test {
    use super::*;
    /// inget hoppar mellan två bildrutor
    #[test]
    fn mjukt() {
        let mut fel = vec![];
        for (n, (ord, d, _)) in KLIPP.iter().enumerate() {
            let tal = |s: f64| { let c = scen(n, s); let mut l = vec![];
                for (namn, q) in [("räv", &c.rav), ("kanin", &c.kan)] { let p = &q.p; l.extend([(namn, "x", q.x, 26.), (namn, "lyft", K * p.lyft, 30.), (namn, "luta", q.f.luta + p.luta, 2.5), (namn, "boj", p.boj, 3.), (namn, "strack", q.f.strack + p.strack, 0.05),
                    (namn, "rikt", p.rikt, 0.2), (namn, "bada", p.bada, 0.35), (namn, "arm v", p.armar[0] + q.f.armar[0], 16.), (namn, "arm h", p.armar[1] + q.f.armar[1], 16.), (namn, "ora", p.oron[0] + q.f.oron[0], 18.)]); }
                if let Some(m) = c.s.mossa { l.extend([("mössan", "x", m.m[0], 45.), ("mössan", "y", m.m[1], 45.)]); }
                if let Some(v) = c.s.vagn { l.push(("vagnen", "x", v[0], 8.)); }
                for k in &c.s.klossar { l.extend([("kloss", "x", k.m[0], 50.), ("kloss", "y", k.m[1], 60.), ("kloss", "v", k.v, 16.)]); }
                l };
            for i in 1..(d * 30.) as usize { let s = i as f64 / 30.;
                if n == 4 && (s - BYGG_KLIPP).abs() < 0.04 { continue; }   // rakt klipp
                for (a, b) in tal(s - 1. / 30.).iter().zip(tal(s)) { if (a.2 - b.2).abs() > b.3 { fel.push(format!("{ord} {s:.2}: {} {} {:.1} → {:.1}", b.0, b.1, a.2, b.2)); } } }
        }
        assert!(fel.is_empty(), "{}", fel.join("\n"));
    }
    /// hur djupt två konvexa former går in i varandra (0 = inte alls), separerande axlar
    fn djup(a: &[P2], b: &[P2]) -> f64 {
        let mut minst = f64::MAX;
        for l in [a, b] { for i in 0..l.len() { let (p, q) = (l[i], l[(i + 1) % l.len()]); let n = [q[1] - p[1], p[0] - q[0]]; let h = n[0].hypot(n[1]);
            let pr = |l: &[P2]| l.iter().map(|v| (v[0] * n[0] + v[1] * n[1]) / h).fold((f64::MAX, f64::MIN), |m, x| (m.0.min(x), m.1.max(x)));
            let (x, y) = (pr(a), pr(b)); minst = minst.min(x.1.min(y.1) - x.0.max(y.0)); } }
        minst.max(0.)
    }
    /// klossarna går inte genom varandra eller golvet i raset, och landar före räven
    #[test]
    fn raset_ar_rent() {
        let mut fel = vec![];
        for i in 0..204 { let s = i as f64 / 30.; let [a, b, c] = raset(s); let (ha, hb, hc) = (horn(a, &FYR_HORN), horn(b, &FYR_HORN), horn(c, &TRE_HORN));
            for (n, d) in [("under/mitten", djup(&ha, &hb)), ("mitten/tre", djup(&hb, &hc)), ("under/tre", djup(&ha, &hc))] { if d > 6. { fel.push(format!("{s:.2}: {n} {d:.0} px")); } }
            for p in hb.iter().chain(&hc) { if p[1] > MARK + 2. { fel.push(format!("{s:.2}: genom golvet {:.0}", p[1])); } } }
        assert!(fel.is_empty(), "{}", fel.join("\n"));
    }
}
