//! 138 Bussen till Australien, slutet (STOPP=slut-australien): återblicken, framme vid den rosa sjön och hej då, utsidan. Samma kamera, buss och takt som slut_polen.rs.
//! Tiderna skrivs av TIDER=<mapp> till slut-australien.json. Replikernas längder: australien_rader.rs.
use crate::{australien::{kiosken, vila, Djur, KANGURUN, KOALAN, NABBDJURET, NERE, ORON, PA_DISKEN}, australien_matt::*, australien_rader::*, blink, bump, gulkrita, mjuk, paris::{defs, dis, skugga, slag, stall}, paris_matt::Bild, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// koalan, den rosa sjön, näbbdjuret, kängurun, kakan, blomman, bumerangen: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar strax efter bumerangen, med den rosa sjön bakom
const T_BROMS: f64 = ORD[6] + 2.2;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.1;
const T_TACK: f64 = T_FRAMME + R56 + 0.6;
const T_TUT: f64 = T_TACK + R57 + 0.2;
const K_NARA: f64 = T_TUT + 1.6;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + R58 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
/// 0,01 s före bildrutan (33,39 s): mitt på rutan (33,400 s) fick nallens tabell närbildens storlek i en ruta
const K_HEL: f64 = T_DA + R59 + 0.59;
const T_PLATS: f64 = K_HEL + 0.71;
const T_NICK: f64 = T_PLATS + R60 + 0.15;
const K_NALLE: f64 = T_NICK + 1.7;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R61 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m), som slut_polen.rs ----
/// sakerna står på gräset precis bakom vägen. Sjön i återblicken ligger lite längre in
/// bumerangen står närmare vägen: där glider den fortare förbi och är helt ute ur bild när bussen stannat
const Z: f32 = -0.45; const Z_SJO: f32 = -0.62; const Z_BUMERANG: f32 = -0.20;
fn ord_z(i: usize) -> f32 { match i { 1 => Z_SJO, 6 => Z_BUMERANG, _ => Z } }
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1230., 1230., 1230., 1150., 1130., 1130., 1130.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): koalan, näbbdjuret, kängurun. Bussen är 0,22 m hög
const HOJD: [f64; 3] = [0.24, 0.23, 0.30];
/// vilket ord djuret hör till
const DJUR_ORD: [usize; 3] = [0, 2, 3];
/// så högt på stammen sitter koalan (m)
const KOALA_UPP: f64 = 0.10;
const KIOSK_M: f64 = 0.42; const BUSKE_M: f64 = 0.16; const BUMERANG_M: f64 = 0.112;
/// återblickens sjö är introts bild, liggande i gräset: bredden (m). Bilden är sedd lite uppifrån, så den hålls så liten att bortre stranden hamnar under horisonten
const SJO_B: f64 = 0.62;
/// den rosa sjön när bussen är framme: sjöns vänstra ände når hit (x från bussen, m), och vattnet går från saltstranden bakom vägen bort till andra stranden (djupen).
/// Från bussens låga kamera blir en sjö med två stränder nära varandra bara ett smalt band, så vattnet fyller hela vägen bort, som vattnet i slut_stockholm.rs
const SJO_FRAMME: (f64, [f32; 2]) = (-2.2, [-0.62, -9.0]);
/// änden är en halv oval på marken: så långt in (m) börjar de raka stränderna. En rak kant i djupled blir en spetsig kil i bild
const SJO_RUND: f64 = 1.6;
/// hejdå-bilden: x från bussen (m): koalan, näbbdjuret, kängurun
const VID: [f64; 3] = [-0.62, 0.55, 1.02];
/// vägen som bussen kör på börjar här (z)
const GATA_Z: f32 = -0.13;

/// så mycket av himlen ligger ovanför bilden: horisonten i australien-skog.jpg hamnar i bildens mitt
const UPP: f64 = 274.; const BG_H: f64 = 1216.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutAustralien { ute: VagenIn, djur: [StoppFilm; 3], x: [f64; 7] }

impl SlutAustralien {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - ord_z(i)) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutAustralien { x, djur: [ny("koalaliten", KOALAN), ny("nabbdjurliten", NABBDJURET), ny("kanguruliten", KANGURUN)], ute }
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if (K_HEL..K_NALLE).contains(&t) { vec3(hel_x(self.ute.f as f64) as f32, 0.22, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.215) }
        else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    /// foten på marken i bild och px per meter där
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }
    /// bakgrundens skala och höjdläge: horisonten i bild
    fn vy(&self, k: Vec3) -> (f64, f64) { let (d0, d) = (K0[2] + 14., k.z + 14.); ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64) }
    /// himlen, de blå kullarna och gräset som i vägen in, och sandvägen som bussen kör på
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (s, dy) = self.vy(k); let b = 2160.; let bx = (kam_x(t) * 300. + 450. * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("australien-skog.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y={-UPP} href={im.href()} width={b + 5.} height={BG_H} preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        let g = self.plats(k, 0., GATA_Z).1; let h = 0.012 * self.plats(k, 0., GATA_Z).2;
        let gata = if g > 1080. { Svgr::empty() } else { fframes::svgr!(<g><rect y={g - 1.6 * h} width="1920" height={1.6 * h} fill="#D9D2A8" /><rect y={g} width="1920" height={1090. - g} fill="#E4CFA4" /><rect y={g} width="1920" height={0.9 * h} fill="#8A6A3C" opacity="0.14" /></g>) };
        fframes::svgr!(<g><g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}><rect x="-200" y={BG_H - UPP - 10.} width="2320" height="420" fill="#CCD3AA" />{plattor}</g>{gata}</g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `bild` ritar den med foten i (0, 0) och höjden 1 × hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, bh: f64, sk: f64, lyft: f64, bild: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], ord_z(i)); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("au-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, z). i: 0 koalan på sin stam, 1 näbbdjuret, 2 kängurun med ungen
    fn djuret<'a>(&self, i: usize, t: f64, k: Vec3, x: f64, z: f32, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (x, mark, m) = self.plats(k, x, z); if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL); let s = m * HOJD[i] / 1000.; let ord = ORD[DJUR_ORD[i]];
        let mut p = vila([Djur::Koala, Djur::Nabbdjur, Djur::Kanguru][i], t + f); p.kring = st.fot; let a = if hel { T_NICK } else { ord + 0.05 }; let (u, nick) = (t - a, fonster3(t, a, 1.));
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let mut bl = 1. - blink(t, &blinkar); let mut till = 1.;
        match i {
            // koalan sover i hejdå-bilden och öppnar ögat när Malin sagt hej då
            0 => { p.v.push(("huvud", 5. * nick)); if hel { bl = mjuk((t - T_NICK) / 0.5); p.v.push(("huvud", -7. * (1. - bl))); } till = 0.; }
            // näbbdjuret vickar på näbben
            1 => p.v.push(("huvud", -5. * nick + 4. * (TAU * 2.1 * u).sin() * fonster3(t, a + 0.1, if hel { 1.5 } else { 0.9 }))),
            // kängurun nickar, och ungen tittar upp
            _ => { p.v.push(("huvud", -8. * nick)); let upp = mjuk((t - if hel { T_NICK + 0.25 } else { ord - 0.1 }) / 0.6); p.glid.push(("unge", [0., ORON * (1. - upp) + if hel { (NERE - ORON) * (1. - mjuk((t - T_NICK + 0.2) / 0.4)) } else { 0. }])); till = 1. - blink(t, &[ord + 1.4, K_HEL + 2.2]); }
        }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ord - 0.25, 0.45) }; let g = if hel { [-1., 12.] } else { gul(DJUR_ORD[i], t, s) };
        let y = if i == 0 { mark - KOALA_UPP * m } else { mark };
        let docka = |id: &str, grupp: std::ops::Range<usize>| fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].au_fri(bl, g, &p, id, grupp, till, ctx)}</g>);
        if i > 0 { return fframes::svgr!(<g>{skugga(x + if i == 1 { 0.01 * m } else { 0.03 * m }, mark, [0.12, 0.07][i - 1] * m, 1.)}{docka("", 0..if i == 1 { 7 } else { 8 })}</g>); }
        // stammen går upp ur bild, som i fönstret: tre varv av den långa stammen, och en gren med blad
        let w = (KOALA_STAM_H[0] - KOALA_STAM_V[0]) * s; let hh = 1.3 * w / STAM_LANG.1;
        let stam: Vec<Svgr<'a>> = ctx.get_image(STAM_LANG.0).map(|im| (0..3).map(|j| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={mark - hh * (j + 1) as f64} width={w} height={hh + 1.} preserveAspectRatio="none" />)).collect()).unwrap_or_default();
        let gh = 0.2 * m; let gren = ctx.get_image(GREN.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({:.1} {:.1}) rotate({:.2}) scale(-1 1)", x + 0.4 * w, mark - 0.62 * m, -0.8 * (TAU * t / 4.6).sin())} x={-gh * GREN.1} y="0" width={gh * GREN.1} height={gh} preserveAspectRatio="none" />));
        fframes::svgr!(<g>{skugga(x, mark, 0.9 * w, 1.)}{docka("", 0..2)}{stam}{gren}{docka("f", 2..7)}</g>)
    }
    /// den rosa sjön vid målet: saltkanten, det rosa vattnet med sina ljusa streck som driver sakta, och disiga träd på andra stranden
    fn sjon<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let (x0, [z0, z1]) = SJO_FRAMME; let (zm, hz) = ((z0 + z1) as f64 / 2., (z0 - z1) as f64 / 2.);
        // v = 0 är stranden närmast, v = π den bortre
        let rand: Vec<[f64; 2]> = (0..=24).map(|i| { let v = PI * i as f64 / 24.; let p = self.plats(k, xb + x0 + SJO_RUND * (1. - v.sin()), (zm + hz * v.cos()) as f32); [p.0, p.1] }).collect();
        let (a, d) = (rand[0], rand[24]); let r = a[1] - d[1]; let vx = rand.iter().map(|p| p[0]).fold(f64::MAX, f64::min); if vx > 1960. { return Svgr::empty(); }
        let hx = a[0].max(d[0]).max(2090.) + 10.;
        let form = format!("M{hx:.1} {:.1} L{} L{hx:.1} {:.1} Z", a[1], rand.iter().map(|p| format!("{:.1} {:.1}", p[0], p[1])).collect::<Vec<_>>().join(" L"), d[1]);
        let w = r * SJO_REMSA.1; let v0 = vx - 0.3 * w + 0.02 * w * (TAU * t / 9.).sin();
        let streck: Vec<Svgr<'a>> = ctx.get_image(SJO_REMSA.0).map(|im| (0..12).filter_map(|j| { let x = v0 + w * j as f64; if x > 1960. || x + w < -40. { return None; } Some(fframes::svgr!(<image href={im.href()} x={x} y={d[1]} width={w + 1.5} height={r} preserveAspectRatio="none" />)) }).collect()).unwrap_or_default();
        let trad: Vec<Svgr<'a>> = [(-1.6, EUKALYPTUS_2, 1.5), (0.3, EUKALYPTUS_1, 1.9), (2.0, EUKALYPTUS_2, 1.6), (3.9, EUKALYPTUS_1, 1.8), (5.6, EUKALYPTUS_2, 1.5), (7.4, EUKALYPTUS_1, 1.9), (9.3, EUKALYPTUS_2, 1.6)].iter().map(|&(dx, b, h)| self.sak(t, k, b, xb + dx, z1 - 0.4, h, false, ctx)).collect();
        fframes::svgr!(<g><g filter="url(#au-dis)">{trad}</g><clipPath id="au-sjon"><path d={form.clone()} /></clipPath><path d={form.clone()} fill="#FBF3E1" stroke="#FBF3E1" stroke-width={0.14 * r} stroke-linejoin="round" /><path d={form} fill="#F08E96" /><g clip-path="url(#au-sjon)">{streck}</g></g>)
    }
    /// kiosken med kafékvinnan, ställd så att kakfatet på disken hamnar på ordets plats
    fn matkiosken<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, self.x[4] + (0.5 - PA_DISKEN[0]) * KIOSK_M * KIOSK.1, Z); kiosken("au-slutkiosk", t, ORD[4] - 1.5, sx, sy, KIOSK_M * m, false, ctx) }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, dz: f32, h: f64| self.sak(t, k, b, self.x[i] + dx, Z + dz, h, false, ctx);
        let bild = |(fil, bh): Bild, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        fframes::svgr!(<g>{runt(EUKALYPTUS_1, 0, -0.52, -0.22, 0.70)}{runt(EUKALYPTUS_2, 1, 0.62, -1.2, 0.74)}{self.sak_ord(1, t, k, SJO_B / SJO_HEL_LITEN.1, SJO_HEL_LITEN.1, 0., 0., |hp| bild(SJO_HEL_LITEN, hp))}
            {self.djuret(0, t, k, self.x[0], Z, ctx)}{runt(GRAS_REMSA, 0, 0.02, 0.03, 0.035)}
            {runt(EUKALYPTUS_2, 2, 0.31, -0.24, 0.62)}{self.djuret(1, t, k, self.x[2], Z, ctx)}{self.djuret(2, t, k, self.x[3], Z, ctx)}
            {self.matkiosken(t, k, ctx)}{self.sak_ord(4, t, k, PA_DISKEN[2] * KIOSK_M, KAKA_HOG.1, 0., (1. - PA_DISKEN[1]) * KIOSK_M, |hp| bild(KAKA_HOG, hp))}
            {self.sak_ord(5, t, k, BUSKE_M, BLOMSTERBUSKE.1, 0.42, 0., |hp| bild(BLOMSTERBUSKE, hp))}
            {self.sak_ord(6, t, k, BUMERANG_M, BUMERANG_LITEN.1, 0.5, 0., |hp| bild(BUMERANG_LITEN, hp))}{runt(GRAS_REMSA, 6, 0.0, Z_BUMERANG - Z + 0.03, 0.030)}</g>)
    }
    /// framme: den rosa sjön, och i hejdå-bilden koalan i sitt träd, näbbdjuret vid stranden och kängurun
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let bort = self.sjon(t, k, ctx);
        if !(K_HEL..K_NALLE).contains(&t) { return bort; }
        fframes::svgr!(<g>{bort}{self.djuret(0, t, k, xb + VID[0], Z, ctx)}{self.djuret(1, t, k, xb + VID[1], Z - 0.08, ctx)}{self.djuret(2, t, k, xb + VID[2], Z + 0.05, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-australien.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-australien.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-australien.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-australien.txt"), rader.join("\n") + "\n").expect("lage-slut-australien.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutAustralien {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64 + 1e-4;   // avrundas annars nedåt på klippen
        let k = self.kamera(t);
        let xb = buss_x(t);
        let (hopp, nos) = gung(t);
        let buss = self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx);
        let c = self.ute.nalle_px(k, xb as f32);
        let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]);
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            <defs>{tona_in()}{defs()}{dis("au-dis", 0.3)}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {self.bakgrund(t, k, ctx)}
            <g filter="url(#boil-slut)">{self.framme(t, k, ctx)}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}</g>
            {buss}
            {iris}
        </svg>)
    }
}
