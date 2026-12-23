//! 106 Bussen till isen, stopp 4, det stora ögonblicket: en nos och ett öga i en snödriva, snön rasar av, isbjörnen kliver fram,
//! går lugnt till bussen och sätter nosen på rutan. Nallen sätter sin nos på samma ställe inifrån (`nos` i ../nalle-flow/lagg-pa.py).
//! Björnen är utanför glaset och nallen innanför: nosspetsarna möts i KONTAKT, så att ingen av dem går genom den andra.
use crate::{bump, fonster, is, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider, MARK};
use fframes::{FFramesContext, Svgr};
use kresa_savann::Prov;
use std::f64::consts::{PI, TAU};

pub const ISBJORNEN: Stopp = Stopp {
    djur: "isbjorn", spegel: false, rigg: include_str!("../../../../assets/rekvisita/isbjorn-fyra/isbjorn-rigg.json"), rigg_h: 532., fot: [490., 960.], nos_x: 25.,
    hojd: 340., x: 1110., del: [128., 650.], kliv: 0., kliv_d: 2.5, kryp: 0., saker: &[],
    hela: &["ben-1", "ben-3", "body", "ben-2", "ben-4", "ora-1", "ora-2", "huvud"], nyckel: "0 0 -6 1 4.6", gom_huvud: 0., forst: Some(("35-nu-snoar-det.m4a", 1.81)),
    handling: Handling::NosMotNos, harmning: Harmning::Nos, avsked: Avsked::Nick,
    ljud: [("", 0.); 5],   // ljudet läggs i ../nalle-flow/ljud/bygg-is.py
    repliker: [("36-en-nos-vem-ar-det.m4a", 2.03), ("37-en-isbjorn.m4a", 1.43), ("39-isbjornen-nosen.m4a", 2.15), ("40-nos-mot-nos.m4a", 2.75), ("41-hej-da-isbjornen.m4a", 1.22), ("42-nu-aker-vi-6.m4a", 1.06)],
};
/// "En björn, precis som nallen!" (38) kommer mellan namnet och handlingen
const LIKA: f64 = 2.36;

/// där nosarna möts på rutan (bildens px, helbild). Samma tal i lagg-pa.py
pub const KONTAKT: [f64; 2] = [770., 556.];
/// nosspetsen och huvudets vridpunkt i riggen
const NOS: [f64; 2] = [31., 672.];
const HALS: [f64; 2] = [333., 680.];
/// björnens höjd (fönstrets px) vid rutan och när den har backat, och hur mycket huvudet lyfts vid rutan (grader)
const H_RUTA: f64 = 560.;
const H_BACK: f64 = 470.;
const LYFT: f64 = 10.;
/// drivan: mitten från björnens plats, bredd, höjd, hur långt nedanför marken; full och när snön rasat
const FULL: [f64; 4] = [350., 880., 452., 38.];   // täcker hela björnen, öronen också (mätt mot dockans kontur: minst 860 × 440)
const RASAD: [f64; 4] = [600., 540., 140., 38.];
/// efter tt.kliv[0]: snön börjar rasa, har rasat, björnen börjar gå. Efter tt.handl: nosen når rutan. Efter tt.harm: nallens nos når rutan
const RAS: [f64; 2] = [0.3, 1.15];
const GAR: f64 = 0.95;
const FRAM: f64 = 2.1;
const MOTS: f64 = 1.0;

pub(crate) fn tider(r: &[(&str, f64); 6], kliv_d: f64) -> Tider {
    let vem = 5.35;
    let giss = vem + r[0].1;
    let kliv = [giss + 0.3, giss + 0.3 + kliv_d];
    let pop = giss + 3.3;                       // står still minst 0,5 s
    let namn = pop + 0.7;
    let lika = namn + r[1].1 + 1.0;             // de tittar på varandra, paus 1 s
    let handl = lika + LIKA + 0.3;
    let m_handl = handl + 0.6;                  // "sätter nosen" sägs när nosen når rutan
    let k2 = m_handl + r[2].1 + 0.6;
    let harm = k2 + 0.3;
    let m_harm = harm + MOTS + 1.5;             // nos mot nos, båda blundar till, paus 1,5 s
    let k3 = m_harm + r[3].1 + 0.4;
    let nick = k3 + 1.1;                        // backar ett steg först
    let hejda = nick + 0.6;
    let tut = hejda + r[4].1 + 0.4;
    let aker = tut + 0.7;
    if std::env::var("TIDER").is_ok() { eprintln!("isbjorn lika {lika:.2} m_handl {m_handl:.2} pa rutan {:.2} nos mot nos {:.2} m_harm {m_harm:.2} aker {aker:.2}", handl + FRAM, harm + MOTS); }
    Tider { broms: [3., 5.], k1: 5., vem, kliv, pop, namn, handl, m_handl, k2, harm, m_harm, k3, nick, hejda, tut, gas: [tut + 0.1, tut + 1.6], aker,
        slut: aker + r[5].1 + 4.4, rull: [handl - 0.1, k3 + 0.2], rull_v: 0., plask: f64::INFINITY }
}

impl StoppFilm {
    /// 0–1: framme vid rutan (går dit, står, backar ett steg till H_BACK)
    fn bjorn_fram(&self, t: f64) -> f64 { mjuk((t - self.t.handl) / FRAM) }
    fn bjorn_back(&self, t: f64) -> f64 { mjuk((t - self.t.k3 - 0.25) / 0.95) }
    fn bjorn_ut(&self, t: f64) -> f64 { let k = self.t.kliv; mjuk((t - k[0] - GAR) / (k[1] - k[0] - GAR)) }
    fn ras(&self, t: f64) -> f64 { mjuk((t - self.t.kliv[0] - RAS[0]) / (RAS[1] - RAS[0])) }

    pub(crate) fn bjorn_docka(&self, t: f64, bas: Lage) -> Lage {
        let tt = &self.t;
        let (ut, fram, back) = (self.bjorn_ut(t), self.bjorn_fram(t), self.bjorn_back(t));
        // tre lugna gångar: fram ur drivan, till rutan, ett steg bakåt. Benen lyfts parvis på diagonalen
        let g = |u: f64| (4. * u * (1. - u)).min(1.);
        let steg = |f: f64| { let s = |n: f64, u: f64, h: f64| h * (TAU * n * u + f).sin().max(0.) * g(u); s(2., ut, 24.) + s(2.5, fram, 24.) + s(1., 1. - back, 24.) };
        let vagg = (TAU * 4. * ut).sin() * g(ut) + (TAU * 5. * fram).sin() * g(fram);
        let vid = mjuk((t - tt.handl - 1.0) / (FRAM - 1.0)) * (1. - mjuk((t - tt.k3 - 0.25) / 0.6));   // vid rutan: huvudet lyft, stilla
        let nick = bump(t, tt.nick, 1.0);
        let motet = tt.harm + MOTS;
        let blund = fonster(t, motet + 0.35, motet + 1.1, 0.28);                                     // blundar till långsamt, samtidigt som nallen
        let blink = crate::blink(t, &[2.6, 4.2, 6.2, 7.1, 11.9, 14.6, 17.9, 26.8, 31.0]);
        Lage { bl: (1. - blink).min(1. - blund), gl: bas.gl, lock: blund, skala: bas.skala, andas: bas.andas * (1. - vid), ora: 3. * (TAU * t / 3.1).sin() - 8. * bump(t, tt.pop, 0.5) + 7. * bump(t, motet, 0.7),
            svans: 5. * (TAU * t / 2.4).sin() + 9. * (TAU * 2. * t).sin() * fonster(t, motet, motet + 1.6, 0.3),
            huvud: 2. * (TAU * t / 4.3).sin() * (1. - vid) * self.ras(t) + 4. * bump(t, tt.pop + 0.1, 0.6) + LYFT * vid - 11. * nick, ned: 4. * vagg * (1. - vid) + 8. * nick,
            ben: [steg(0.), steg(PI), steg(PI), steg(0.)], ..Default::default() }
    }
    /// fötternas mitt (fönstrets px) och skalan (riggens px → fönstrets)
    fn bjorn_plats(&self, t: f64) -> ([f64; 2], f64) {
        let (mx, fot) = (self.lag_x - self.s(t), self.stopp.fot);
        let (fram, back) = (self.bjorn_fram(t), self.bjorn_back(t));
        let sk = |h: f64| h / self.stopp.rigg_h;
        let start = [mx + FULL[0] * (1. - self.bjorn_ut(t)), MARK];
        // vid rutan: nosspetsen, med huvudet lyft, exakt i KONTAKT
        let v = LYFT.to_radians();
        let d = [NOS[0] - HALS[0], NOS[1] - HALS[1]];
        let nos = [HALS[0] + d[0] * v.cos() - d[1] * v.sin(), HALS[1] + d[0] * v.sin() + d[1] * v.cos()];
        let noll = Prov::i_bild([0., 0.]); let ett = Prov::i_bild([1., 0.])[0] - noll[0];
        let p = [(KONTAKT[0] - noll[0]) / ett - (self.s(t) - self.s(self.t.k3)), (KONTAKT[1] - noll[1]) / ett];
        let r1 = sk(H_RUTA);
        let ruta = [p[0] + (fot[0] - nos[0]) * r1, p[1] + (fot[1] - nos[1]) * r1];
        let r2 = sk(H_BACK);
        let bakat = [ruta[0] + 90., ruta[1] - 14.];
        let mel = |a: f64, b: f64, u: f64| a + (b - a) * u;
        ([mel(mel(start[0], ruta[0], fram), bakat[0], back), mel(mel(start[1], ruta[1], fram), bakat[1], back)], mel(mel(self.rs(), r1, fram), r2, back))
    }
    pub(crate) fn bjorn_px(&self, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (f, r) = self.bjorn_plats(t);
        Prov::i_bild([f[0] + (p[0] - self.stopp.fot[0]) * r, f[1] + (p[1] - self.stopp.fot[1]) * r])
    }
    /// detaljen på nosen och ögat, ut till helbild medan björnen kliver fram, närbilden på de två nosarna, helbild
    pub(crate) fn bjorn_kamera(&self, t: f64) -> ([f64; 2], f64) {
        let tt = &self.t;
        if t < tt.k1 || t >= tt.k3 { ([960., 540.], 1.) }
        else if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] - 0.1) / (tt.kliv[1] - tt.kliv[0] - 0.1));
            let del = self.bjorn_px(tt.k1, self.stopp.del);
            ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], 2.5 * (1.0_f64 / 2.5).powf(u))
        } else { ([KONTAKT[0] + 25., KONTAKT[1] - 25.], 1.6) }
    }

    pub(crate) fn bjorn_landskap<'a>(&self, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let tt = &self.t;
        let mx = self.lag_x - s;
        // snöfallet: samma flingor bakom och framför. De framför tonas bort över björnen när den går till rutan, för där finns ingen snö emellan
        let snofall = |styrka: f64| { let o = (0.45 * (s - self.s(0.))).rem_euclid(1920.);
            fframes::svgr!(<g><g transform={format!("translate({:.1} 0)", -o)}>{is::snofall(t, styrka)}</g><g transform={format!("translate({:.1} 0)", 1920. - o)}>{is::snofall(t, styrka)}</g></g>) };
        let snoar = mjuk(t / 1.6);
        if !(-1400. ..3400.).contains(&mx) { return snofall(snoar); }
        let sak = |fil: &str, x: f64, botten: f64, w: f64, h: f64| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={botten - h} width={w} height={h} preserveAspectRatio="none" />));
        let bak = [sak("isen-pelare.png", mx - 330., 556., 56., 156.), sak("isen-hog.png", mx + 120., 552., 150., 70.), sak("isen-block-2.png", mx + 1000., 566., 165., 120.)];
        let l = self.lage(t);
        let ([x, y], r) = self.bjorn_plats(t);
        let fot = self.stopp.fot;
        let k = r * l.skala;
        let tr = format!("translate({x:.1} {y:.1}) scale({k:.4} {:.4}) translate({} {})", k * (1. + l.andas), -fot[0], -fot[1]);
        // drivan: darrar lite, sedan rasar snön och drivan sjunker ihop bakom björnen
        let u = t - tt.kliv[0];
        let ras = self.ras(t);
        let m = |i: usize| FULL[i] + (RASAD[i] - FULL[i]) * ras;
        let darr = 2.5 * (TAU * 3.2 * u).sin() * fonster(u, 0., 0.75, 0.15);
        let (dx, db, dh, dn) = (mx + m(0) + darr, m(1), m(2), m(3));
        let driva = sak("isen-driva-hog.png", dx, MARK + dn, db, dh);
        // innan snön rasar finns bara en glugg i snön, där nosen och ögat syns, i björnens huvud på dess riktiga plats (riggens px, lutar som nosryggen)
        let (gc, gv) = ([122., 648.], (-17.0_f64).to_radians());
        let g = (0..=48).map(|i| { let v = TAU * i as f64 / 48.; let q = 1. + 0.035 * (3. * v + 1.).sin() + 0.025 * (5. * v + 2.).sin(); let (a, b) = (124. * q * v.cos(), 58. * q * v.sin());
            format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, gc[0] + a * gv.cos() - b * gv.sin(), gc[1] + a * gv.sin() + b * gv.cos()) }).collect::<String>() + " Z";
        let gluggar = if ras < 0.5 {
            let h = Lage { bara: "huvud", bl: l.bl, huvud: l.huvud, ned: l.ned, skala: 1., gl: 0., ..Default::default() };
            let kant = 1. - mjuk(ras / 0.3);
            fframes::svgr!(<g transform={tr.clone()}>
                <clipPath id="gluggen"><path d={g.clone()} /></clipPath>
                <path d={g.clone()} fill="#A9CEDD" opacity={kant} />
                <g clip-path="url(#gluggen)">{self.docka(&h, "glugg", ctx)}
                    <path d={g.clone()} fill="none" stroke="#7F9DB3" stroke-width="18" opacity={0.4 * kant} /></g>
                <path d={g} fill="none" stroke="#F4FBFD" stroke-width="11" stroke-linejoin="round" opacity={kant} />
            </g>) } else { Svgr::empty() };
        // björnen ritas först när snön rasar, bakom drivan
        let bjorn = if ras > 0. { fframes::svgr!(<g transform={tr}>{self.docka(&l, "djur", ctx)}</g>) } else { Svgr::empty() };
        let skugga = fframes::svgr!(<ellipse cx={x + 15. * r} cy={y - 3.} rx={400. * r} ry={22. * r} fill="#7FA6BF" opacity={0.6 * mjuk((ras - 0.6) / 0.4)} filter="url(#lkind)" />);
        // snön som rasar mjukt från drivans topp, två omgångar
        let topp = MARK + FULL[3] - FULL[2];
        let rasar = [is::snoyr(mx + FULL[0] - 30., topp + 30., 470., u - 0.2), is::snoyr(mx + FULL[0] + 40., topp + 70., 560., u - 0.5)];
        // tassavtryck där björnen gick, de ligger kvar
        let spar: Vec<Svgr<'a>> = (0..6).filter_map(|i| { let i = i as f64; let px = mx + 330. - 62. * i; if u < GAR || x > px - 40. { return None; }
            Some(fframes::svgr!(<ellipse cx={px} cy={MARK + 5. + 10. * (i % 2.)} rx={15. + 2. * sl(i)} ry="6" fill="#B4CFE0" opacity="0.8" />)) }).collect();
        // björnen går fram ur drivan och är sedan framför den. När den byter plats (handl) rör de inte varandra
        let bakom = if t < tt.handl { fframes::svgr!(<g>{skugga}{bjorn}{driva}</g>) } else { fframes::svgr!(<g>{driva}{skugga}{bjorn}</g>) };
        fframes::svgr!(<g>
            {bak.into_iter().flatten().collect::<Vec<_>>()}
            {snofall(snoar)}
            {spar}{bakom}{gluggar}{rasar.into_iter().collect::<Vec<_>>()}
            {snofall(snoar * (1. - mjuk((t - tt.handl) / 1.2)))}
        </g>)
    }

    /// imman där nosarna möts och nosavtrycket som blir kvar (bildens px, på glaset, bakom nallen)
    pub(crate) fn bjorn_imma<'a>(&self, t: f64) -> Svgr<'a> {
        let tt = &self.t;
        let kvar = 1. - mjuk((t - tt.tut) / 1.3);   // borta innan björnens ansikte glider förbi bakom det
        let u = t - tt.handl - FRAM;
        if u <= 0. || kvar <= 0. { return Svgr::empty(); }
        // svag medan nosen ligger mot rutan (den syns genom imman), tydlig när björnen har backat
        let ensam = mjuk((t - tt.k3 - 0.25) / 0.6);
        let r = (56. + 10. * mjuk((t - tt.harm - MOTS) / 1.0)) * mjuk(u / 0.9) * (0.5 + 0.5 * kvar);
        let [x, y] = KONTAKT;
        fframes::svgr!(<g opacity={kvar}>
            <radialGradient id="nosimma"><stop offset="0" stop-color="#F6FBFD" stop-opacity="1" /><stop offset="0.6" stop-color="#F6FBFD" stop-opacity="0.92" /><stop offset="1" stop-color="#F6FBFD" stop-opacity="0" /></radialGradient>
            <circle cx={x} cy={y} r={r} fill="url(#nosimma)" opacity={0.3 + 0.6 * ensam} />
            <path d={format!("M{:.1} {:.1} q24 -17 48 0 q8 16 -13 27 q-11 6 -22 0 q-21 -11 -13 -27 Z", x - 24., y - 11.)} fill="#6FA3BF" opacity={0.75 * ensam} />
        </g>)
    }
}
