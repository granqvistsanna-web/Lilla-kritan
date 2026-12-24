//! 107 Bussen till djungeln: de fyra stoppen (grodan, apan, sengångaren, papegojan). Dockorna är gjorda med verktyg/djur_lager.py,
//! så de ritas av `lager_docka` här och inte av `StoppFilm::docka`; rörelserna är riggtestens (assets/rekvisita/<djur>/riggtest.py).
//! Riggens grader är moturs i riggtesten = minus här. Alla mått i fönstrets px, från djurets slutplats (`lag_x`).
use crate::{bump, droppe, fonster, gulkrita, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Groda, Apa, Sengangare, Papegoja }
use Djur::*;

pub const DJUNGELN: Land = Land { bakgrund: "djungel.jpg", nara: Some(("djungel-planta.png", 475. / 347.)),
    // djungelns horisont ligger lägre än savannens MARK, så mellanlagrets saker skulle sväva: de görs osynligt små och stoppen ställer ut sina egna
    saker: &[("djungel-planta.png", 475. / 347., 0.001, 0.)], liv: None };

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 1.8, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Djungel(Groda), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
// replikernas längder: assets/ljud/roster/bussen-till-djungeln/05–16 och 33–46
pub const GRODAN: Stopp = Stopp { djur: "groda", rigg: include_str!("../../../../assets/rekvisita/groda-tradgroda/groda-rigg.json"), fot: [365., 900.], nos_x: -8., hojd: 560., x: 1330., del: [300., 420.],
    kliv_d: 1.3, handling: Handling::Djungel(Groda), harmning: Harmning::Fnissar, repliker: [("", 1.82), ("", 1.14), ("", 2.01), ("", 2.03), ("", 1.12), ("", 1.03)], ..GRUND };
pub const APAN: Stopp = Stopp { djur: "apa", rigg: include_str!("../../../../assets/rekvisita/apa-brun/apa-rigg.json"), fot: [203., 184.], nos_x: 30., hojd: 600., x: 850., del: [650., 1130.],
    kliv_d: 2.4, handling: Handling::Djungel(Apa), repliker: [("", 3.09), ("", 1.12), ("", 1.75), ("", 2.0), ("", 1.07), ("", 1.06)], ..GRUND };
pub const SENGANGAREN: Stopp = Stopp { djur: "sengangare", rigg: include_str!("../../../../assets/rekvisita/sengangare/sengangare-rigg.json"), fot: [512., 292.], nos_x: 90., hojd: 620., x: 930., del: [0., 0.],
    kliv: 770., kliv_d: 2.6, forst: Some(("", 1.95)), handling: Handling::Djungel(Sengangare), repliker: [("", 2.92), ("", 1.43), ("", 3.22), ("", 2.99), ("", 1.61), ("", 1.14)], ..GRUND };
pub const PAPEGOJAN: Stopp = Stopp { djur: "papegoja", rigg: include_str!("../../../../assets/rekvisita/papegoja-rod/papegoja-rigg.json"), fot: [480., 602.], nos_x: 227., hojd: 620., x: 930., del: [560., 800.],
    kliv: 475., kliv_d: 2.4, forst: Some(("", 1.7)), handling: Handling::Djungel(Papegoja), harmning: Harmning::Fnissar, repliker: [("", 2.46), ("", 1.32), ("", 2.68), ("", 1.75), ("", 1.34), ("", 1.12)], ..GRUND };

/// grodans två blad: ytan där fötterna står, hoppet åt vänster (längd, höjd, start efter handl, tid) och hur djupt den sitter gömd
const BLAD_Y: f64 = 600.;
const HOPP: [f64; 4] = [-480., 235., 0.35, 1.2];
const GOMD: f64 = 205.;
/// handens och grenarnas höjd
const HAND_Y: f64 = 255.;
const GREN_S: f64 = 235.;
const GREN_P: f64 = 510.;
/// apan sänks så här långt ur kronan; svansen hänger ut först
const SANK: f64 = 700.;
/// lianens fäste ovanför bilden
const TOPP: f64 = -260.;
/// det närmsta trädet framför sengångaren och papegojan: mitt från slutplatsen, krona från y
const FRAM_DX: [f64; 2] = [830., 740.];

/// papegojans och bussens tut (bussen, papegojan, båda två gånger), efter handl och Malins replik
pub(crate) fn tut(t: &Tider, r2: f64) -> [(bool, f64); 6] {
    let (h, b) = (t.handl, t.m_handl + r2 + 0.5);
    [(true, h), (false, h + 1.35), (true, b), (true, b + 0.6), (false, b + 1.6), (false, b + 2.2)]
}

/// tiderna som inte är de vanliga: sengångaren vinkar en enda lång gång, och papegojan och bussen tutar i tur och ordning
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker;
    let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    let k2 = match djur { Groda | Apa => t.k2, Sengangare => t.handl + 4.9, Papegoja => { t.m_handl = t.handl + 2.35; tut(&t, r[2].1)[5].1 + 1.0 } };
    let d = k2 - t.k2;
    for v in [&mut t.k2, &mut t.harm, &mut t.m_harm, &mut t.k3, &mut t.nick, &mut t.hejda, &mut t.tut, &mut t.aker, &mut t.slut].into_iter().chain(&mut t.gas) { *v += d; }
    t
}

/// en del: extra vridning (grader moturs, som riggtestet) och förskjutning (riggens px)
type Delar<'b> = &'b [(&'static str, f64, [f64; 2])];

/// träden och buskarna på vägen mellan stoppen: fil, bredd/höjd, x från djurets slutplats, botten, höjd. De står i luckorna mellan stoppens egna träd
pub(crate) fn vagen(djur: Djur) -> &'static [(&'static str, f64, f64, f64, f64)] {
    const T: (&str, f64) = ("djungel-trad-stort.png", 569. / 665.); const P: (&str, f64) = ("djungel-planta.png", 475. / 347.); const B: (&str, f64) = ("djungel-bananklase.png", 377. / 324.);
    match djur {
        Groda => &[(P.0, P.1, -2050., 790., 230.), (T.0, T.1, -1560., 771., 831.)],
        Apa => &[(B.0, B.1, -1330., 505., 165.), (T.0, T.1, -1457., 765., 700.)],   // bananklasen under kronan glider förbi högt upp, ingen replik
        Sengangare => &[(P.0, P.1, -1499., 790., 230.), (T.0, T.1, -1069., 771., 831.), (P.0, P.1, 1681., 800., 230.), (T.0, T.1, 2131., 771., 831.)],
        Papegoja => &[(P.0, P.1, 1620., 800., 230.), (T.0, T.1, 2070., 771., 831.)],
    }
}

impl StoppFilm {
    /// det som syns av vägen före stoppet redan i vägen in (kresa_savann::Prov::extra): fil, bredd/höjd, x i lagret, botten, höjd
    pub fn dj_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> { vagen(djur).iter().map(|v| (v.0, v.1, self.lag_x + v.2, v.3, v.4)).collect() }
    /// var djuret är: riggens fast punkt (`fot`) i lagret
    fn dj_plats(&self, djur: Djur, t: f64) -> [f64; 2] {
        let tt = &self.t;
        let u = (t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]);
        match djur {
            Groda => {
                // upp bakom bladet, över kanten och ner på det; sedan det höga hoppet till nästa blad
                let (upp, ner) = (mjuk(u / 0.68), mjuk((u - 0.68) / 0.32));
                let h = self.hopp_u(t);
                [self.lag_x + HOPP[0] * h, BLAD_Y + GOMD - (GOMD + 75.) * upp + 75. * ner - HOPP[1] * 4. * h * (1. - h)]
            }
            Apa => [self.lag_x, HAND_Y - SANK * (1. - mjuk((u - 0.2) / 0.8))],
            // drar först in armen bakom bladen, glider sedan längs grenen
            Sengangare => [self.lag_x + self.stopp.kliv * (1. - mjuk((u - 0.12) / 0.88)), GREN_S],
            Papegoja => [self.lag_x + self.stopp.kliv * (1. - mjuk(u)), GREN_P - 9. * (PI * 5. * u.clamp(0., 1.)).sin().abs()],
        }
    }
    fn hopp_u(&self, t: f64) -> f64 { ((t - self.t.handl - HOPP[2]) / HOPP[3]).clamp(0., 1.) }
    /// lianens vinkel (grader moturs): lugna svängar, 2,8 s, stilla igen när helbilden kommer
    fn theta(&self, t: f64) -> f64 { let a = self.t.handl; 7.5 * fonster(t, a, self.t.k3 - 1.2, 1.1) * (TAU * (t - a) / 2.8).sin() }

    /// riggens punkt i bildens px (helbild)
    pub(crate) fn dj_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        // sengångarens arm sticker ut ur bladen: detaljen siktar på den i stället för på djuret
        if djur == Sengangare && p == self.stopp.del { return Prov::i_bild([self.lag_x + FRAM_DX[0] - 560. - self.s(t), GREN_S + 60.]); }
        let (q, rs) = (self.dj_plats(djur, t), self.rs());
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }

    /// dockan ur djur_lager.py: delarna i ordning, vridna kring sin vridpunkt och med den de sitter på, mjuk skugga på delarna under
    fn lager_docka<'a>(&self, l: &Lage, id: &str, delar: Delar, visa: impl Fn(&str) -> bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vrid = |d: &str| delar.iter().find(|x| x.0 == d).map(|x| { let p = |i: &str| self.rv(&["delar", d, "vridpunkt", i]);
            format!("translate({:.1} {:.1}) rotate({:.2} {} {})", x.2[0], x.2[1], -x.1, p("0"), p("1")) }).unwrap_or_default();
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).filter(|d| visa(d))
            .map(|d| (d, format!("{} {}", self.rigg["kopplad"][d].as_str().map(&vrid).unwrap_or_default(), vrid(d)))).collect();
        let bild = |d: &str, tr: &str, filter: &str| ctx.get_image(&format!("{}-{d}.png", self.stopp.djur)).map(|im|
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} width="1024" height="1024" filter={filter.to_string()} />));
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, lager.iter().filter_map(|(d, tr)| bild(d, tr, "")).collect(), l.gul[0], l.gul[1], [512.; 2], [0., 0., 1024., 1024.])];
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}");
                ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><g filter="url(#vitt)">{lager[..i].iter().filter_map(|(d, tr)| bild(d, tr, "")).collect::<Vec<_>>()}</g></mask>
                    <g mask={format!("url(#{mid})")}>{bild(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.extend(bild(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g>{ut}</g>)
    }

    /// djuret för sig, i slutet (slut_djungeln.rs) och grodan i fikapausen (små kopior av delarna: `Stopp::djur` = "<djur>liten"). Riggens px, fotpunkten i `Stopp::fot`.
    /// hopp: grodans hopp 0–1 (1 = sitter). svar 0–1: nickar, tutar. bara: "" = alla delar, "svans" eller "ej svans" (papegojan sitter på grenen med svansen bakom)
    pub fn dj_docka<'a>(&self, t: f64, hopp: f64, svar: f64, blinkar: &[f64], gul: [f64; 2], bara: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Handling::Djungel(djur) = self.stopp.handling else { return Svgr::empty() };
        let l = Lage { bl: 1. - crate::blink(t, blinkar), gl: 1., gul, ..Default::default() };
        let (lugn, luft) = ((TAU * t / 2.8).sin(), (PI * hopp).sin().max(0.));
        let i_luften = hopp > 0.1 && hopp < 0.86;
        let n = [0.; 2];
        let ror: Vec<(&'static str, f64, [f64; 2])> = match djur {
            Groda => vec![("huvud", 1.2 * lugn - 7. * luft + 9. * svar, n), ("arm", -52. * luft, n), ("arm-bort", -44. * luft, n), ("ben-ut", 10. * (2. * hopp - 1.), n), ("ben-ut-bort", 14. * (2. * hopp - 1.), n)],
            Apa => vec![("huvud", 1.5 * lugn + 8. * svar, n), ("arm", 2. * lugn + 4. * svar, n), ("ben", 1.6 * lugn, n), ("ben-bort", -1.6 * lugn, n), ("svans", 4. * (TAU * t / 2.4).sin(), n)],
            // vinkar fortfarande, jättesakta
            Sengangare => { let s = (TAU * t / 3.4).sin(); vec![("arm-bort", 55. + 13. * (TAU * t / 3.2).sin(), [-105., -8.]), ("huvud", 1.2 * s - 5. + 7. * svar, n), ("body", 0.5 * s, n)] }
            Papegoja => vec![("huvud", 1.2 * lugn - 6. * svar, n), ("nabb-under", 25. * svar, n), ("vinge", 0.8 * lugn + 5. * svar, n), ("svans", 2.5 * (TAU * t / 2.4).sin() - 4. * svar, n)],
        };
        self.lager_docka(&l, &format!("fri{bara}-{}", self.stopp.djur).replace(' ', ""), &ror, |d| match djur {
            Groda => if d.starts_with("ben-ut") { i_luften } else if d.starts_with("ben") { !i_luften } else { true },
            _ => bara.is_empty() || (d == "svans") == (bara == "svans"),
        }, ctx)
    }

    pub(crate) fn dj_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, rs, x0) = (&self.t, self.rs(), self.lag_x - s);
        if !(-3900. ..4300.).contains(&x0) { return Svgr::empty(); }
        let id = |n: &str| format!("dj{n}-{}", self.stopp.djur);   // grannstoppen ritas i samma bild
        // en sak: mitten nertill på (x, botten), höjd
        let sak = |fil: &str, bh: f64, x: f64, botten: f64, h: f64| ctx.get_image(fil).map(|im| { let w = h * bh;
            fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={botten - h} width={w} height={h} />) });
        let planta = |x: f64, botten: f64, h: f64| sak("djungel-planta.png", 475. / 347., x, botten, h);
        let trad = |x: f64, topp: f64, k: f64| sak("djungel-trad-stort.png", 569. / 665., x, topp + 665. * k, 665. * k);
        let l = self.lage(t);
        let q = self.dj_plats(djur, t);
        let (x, y) = (q[0] - s, q[1]);
        let fot = self.stopp.fot;
        let nick = bump(t, tt.nick, 1.0);
        let lugn = (TAU * t / 2.8).sin();
        let kring = |vrid: f64, sx: f64, sy: f64| format!("translate({x:.1} {y:.1}) rotate({:.2}) scale({:.4} {:.4}) translate({} {})", -vrid, rs * sx, rs * sy, -fot[0], -fot[1]);
        // djungeln på vägen till och från stoppet
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().filter_map(|v| sak(v.0, v.1, x0 + v.2, v.3, v.4)).collect();
        let syns = (-700. ..2400.).contains(&x);
        // floden ligger bakom vägens träd, så att de står på den närmsta stranden. Den börjar när apan är borta och tar slut före papegojan
        let flod = if djur == Sengangare { ctx.get_image("djungel-flod.png").map(|im| fframes::svgr!(<image href={im.href()} x={x0 - 1000.} y="528" width="3780" height="225" preserveAspectRatio="none" />)) } else { None };
        let scen = match djur {
            Groda => {
                let (h, x2) = (self.hopp_u(t), x0 + HOPP[0]);
                let (a, b) = (tt.handl + HOPP[2], tt.handl + HOPP[2] + HOPP[3]);
                let luft = (PI * h).sin();
                let i_luften = h > 0.1 && h < 0.86;
                // bladen gungar när grodan landar på dem eller lämnar dem
                let g = |t0: f64, k: f64| if t > t0 { k * (-3. * (t - t0)).exp() * (9. * (t - t0)).sin() } else { 0. };
                let (g1, g2) = (g(tt.kliv[1] - 0.12, 9.) - g(a, 9.), g(b, 14.));
                let blad = |x: f64, dy: f64| fframes::svgr!(<g transform={format!("translate(0 {dy:.1})")}>{sak("djungel-blad-platt.png", 417. / 231., x, 815., 254.)}</g>);
                let bakom = t < tt.kliv[0] + 0.68 * (tt.kliv[1] - tt.kliv[0]);
                let tryck = 0.13 * bump(t, a - 0.45, 0.55) + 0.14 * bump(t, b - 0.06, 0.45);
                let luta = if h > 0. && h < 1. { -20. * (PI * h).cos() * luft.sqrt() } else { 0. };
                let dy = if h <= 0. { g1 } else if h >= 1. { g2 } else { 0. };
                let ror = [("huvud", 1.2 * lugn - 7. * luft + 9. * nick + 3. * bump(t, tt.pop + 0.1, 0.6), [0.; 2]), ("arm", -52. * luft, [0.; 2]), ("arm-bort", -44. * luft, [0.; 2]),
                    ("ben-ut", 10. * (2. * h - 1.), [0.; 2]), ("ben-ut-bort", 14. * (2. * h - 1.), [0.; 2])];
                let docka = if !syns { Svgr::empty() } else { self.lager_docka(&l, &id(""), &ror, |d| if d.starts_with("ben-ut") { i_luften } else if d.starts_with("ben") { !i_luften } else { true }, ctx) };
                let groda = fframes::svgr!(<g transform={format!("translate(0 {dy:.1})")}><g transform={kring(luta, l.skala * (1. + tryck * 0.5), l.skala * (1. - tryck) * (1. + l.andas))}>{docka}</g></g>);
                let bakre = if bakom { fframes::svgr!(<g clip-path={format!("url(#{})", id("kant"))}>{groda.clone()}</g>) } else { Svgr::empty() };
                fframes::svgr!(<g>
                    <clipPath id={id("kant")}><rect x={x0 - 600.} y="-400" width="1200" height={BLAD_Y + 400. - 14.} /></clipPath>
                    {planta(x0 + 480., 800., 200.)}
                    {bakre}{blad(x2, g2)}{blad(x0, g1)}
                    {if bakom { Svgr::empty() } else { groda }}
                    {planta(x0 + 170., 850., 190.)}{planta(x2 - 215., 850., 180.)}
                </g>)
            }
            Apa => {
                let th = self.theta(t);
                let slap = |sen: f64, k: f64| k * (self.theta(t - sen) - th);
                let gomd = 1. - mjuk((t - tt.kliv[0]) / 0.35);
                let ror = [("huvud", 8. * nick + slap(0.18, 0.5) + 3. * bump(t, tt.pop + 0.1, 0.6), [0.; 2]), ("arm", 2. * lugn + slap(0.35, 1.4), [0.; 2]), ("ben", 1.2 * lugn + slap(0.28, 1.1), [0.; 2]),
                    ("ben-bort", -1.2 * lugn + slap(0.34, 1.1), [0.; 2]), ("svans", (3. + 9. * gomd) * (TAU * t / 2.4).sin() + slap(0.45, 1.6), [0., 330. * gomd])];
                let docka = if syns { self.lager_docka(&l, &id(""), &ror, |_| true, ctx) } else { Svgr::empty() };
                // lianen sänks med apan, så att handen håller samma ställe hela tiden
                let (topp, slut) = (TOPP - 700., y + 420.);
                let lian = format!("M{:.1} {topp} V{slut:.1} a9 9 0 0 0 18 0 V{topp} Z", x - 9.);
                fframes::svgr!(<g>
                    {planta(x0 + 420., 790., 170.)}
                    <g transform={format!("rotate({:.3} {x:.1} {TOPP})", -th)}>
                        <path d={lian} fill="#83A04C" />
                        <g transform={kring(slap(0.15, 0.5), l.skala, l.skala)}>{docka}</g>
                    </g>
                    {trad(x0 - 450., -510., 2.2)}{trad(x0 + 720., -560., 2.05)}
                </g>)
            }
            Sengangare => {
                // armen upp en gång och vinkar jättesakta; den vinkar fortfarande när bussen kör
                let a = tt.handl + 0.3;
                let upp = mjuk((t - a) / 1.5);
                let vink = 13. * (TAU * (t - a - 1.2) / 3.2).sin() * mjuk((t - a - 1.2) / 0.6);
                let ga = fonster(t, tt.kliv[0] + 0.3, tt.kliv[1], 0.3);
                let steg = 7. * (TAU * (t - tt.kliv[0]) / 1.3).sin() * ga;
                let sakta = (TAU * t / 3.4).sin();
                let ror = [("arm-bort", 55. * upp + vink * upp + steg, [-105. * upp, -8. * upp]), ("arm", -steg, [0.; 2]), ("ben", steg, [0.; 2]), ("ben-bort", -steg, [0.; 2]),
                    ("huvud", 1.2 * sakta - 5. * upp + 7. * nick, [0.; 2]), ("body", 0.5 * sakta, [0.; 2])];
                // i nallens närbild skulle bara den vinkande handen sticka in vid kanten
                let docka = if syns && x < 2000. && !(tt.k2..tt.k3).contains(&t) { self.lager_docka(&l, &id(""), &ror, |_| true, ctx) } else { Svgr::empty() };
                // den långa armen ur bladen: håller om grenen, två klor lyfts lite, dras sedan in
                let kant = x0 + FRAM_DX[0];
                let inne = mjuk((t - tt.kliv[0]) / 0.45);
                let arm = if inne < 1. { let v = 52. + 3. * (TAU * t / 3.2).sin() * mjuk((t - tt.k1) / 0.5);
                    let sk = [kant - 400. + 330. * inne, GREN_S + 200. * 52_f64.to_radians().cos()];
                    ctx.get_image("sengangare-arm.png").map(|im| fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={format!("translate({:.1} {:.1}) rotate({:.2}) scale({rs:.4}) translate(-490 -618)", sk[0], sk[1], -v)} />)) } else { None };
                fframes::svgr!(<g>
                    <clipPath id={id("gren")}><rect x={x0 - 400.} y="0" width={400. + FRAM_DX[0]} height="600" /></clipPath>
                    <g clip-path={format!("url(#{})", id("gren"))}>{sak("djungel-gren-bara.png", 800. / 60., x0 - 330. + 800., GREN_S + 60., 120.)}</g>
                    {planta(x0 + 330., 860., 200.)}
                    <g transform={kring(0., l.skala, l.skala)}>{docka}</g>
                    {arm}
                    {trad(kant, -95., 2.05)}
                </g>)
            }
            Papegoja => {
                let alla = tut(tt, self.stopp.repliker[2].1);
                let eget = alla.iter().filter(|a| !a.0).map(|a| bump(t, a.1, 0.5)).fold(bump(t, tt.nick + 0.1, 0.45), f64::max);
                // lyssnar med huvudet på sned från bussens tut tills den själv svarar
                let lyss = fonster(t, alla[0].1 + 0.25, alla[1].1 - 0.1, 0.35) + fonster(t, alla[2].1 + 0.2, alla[4].1 - 0.1, 0.35);
                let u = (t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]);
                let ga = fonster(t, tt.kliv[0], tt.kliv[1], 0.2);
                let f = |p: f64| [0., -16. * (PI * 5. * u.clamp(0., 1.) + p).sin().max(0.) * ga];
                let ror = [("huvud", 1.2 * lugn + 11. * lyss - 6. * eget + 9. * nick * (1. - eget), [0.; 2]), ("nabb-under", 25. * eget, [0.; 2]), ("vinge", 0.8 * lugn + 5. * eget, [0.; 2]),
                    ("svans", (2.5 + 3. * (1. - mjuk(u))) * (TAU * t / 2.4).sin() - 4. * eget, [0.; 2]), ("fot-1", 0., f(0.)), ("fot-2", 0., f(PI))];
                let tr = kring(0., l.skala, l.skala);
                let del = |id: &str, svans: bool| if syns { self.lager_docka(&l, id, &ror, |d| (d == "svans") == svans, ctx) } else { Svgr::empty() };
                // regnet: några stora, lugna droppar som slutar före detaljbilden
                let regn: Vec<Svgr<'a>> = (0..46).filter_map(|i| { let i = i as f64; let t0 = -0.6 + 4.6 * i / 46.; let v = (t - t0) / 1.25;
                    if !(0. ..1.).contains(&v) { return None; }
                    Some(droppe(1640. * ((i * 0.618) % 1.), -40. + 860. * v, 16. + 8. * sl(i + 3.), 1.45, 1. - mjuk((v - 0.9) / 0.1))) }).collect();
                fframes::svgr!(<g>
                    {planta(x0 + 260., 800., 230.)}
                    <g transform={tr.clone()}>{del(&id("s"), true)}</g>
                    <clipPath id={id("gren")}><rect x={x0 - 1600.} y="-900" width={1600. + FRAM_DX[1]} height="2200" /></clipPath>
                    <g clip-path={format!("url(#{})", id("gren"))}>{sak("djungel-gren-hoger.png", 1221. / 635., x0 - 470. + (1002. - 610.5) * 1.9, GREN_P + 277.5 * 1.9, 635. * 1.9)}</g>
                    <g transform={tr}>{del(&id(""), false)}</g>
                    {trad(x0 + FRAM_DX[1], -120., 2.05)}
                    {regn}
                </g>)
            }
        };
        fframes::svgr!(<g>{flod}{vag}{scen}</g>)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn tiderna_gar_framat() {
        for (d, s) in [(Groda, GRODAN), (Apa, APAN), (Sengangare, SENGANGAREN), (Papegoja, PAPEGOJAN)] {
            let t = tider(d, &s);
            let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] < w[1]), "{} {rad:?}", s.djur);
            assert!(t.pop - t.kliv[1] >= 0.09, "{}", s.djur);
        }
    }
}
