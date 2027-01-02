//! 126 Bussen till Köpenhamn, slutet (STOPP=slut-kopenhamn): återblicken, framme vid de färgade husen och hej då, utsidan. Samma kamera, buss och takt som slut_kopenhamn.rs.
//! Bussen kör på kajen, med vattnet och husen på andra sidan bakom sig. De färgade husen kommer in först när bussen är nästan framme. Tiderna skrivs av TIDER=<mapp> till slut-kopenhamn.json. Replikernas längder: kopenhamn_rader.rs.
use crate::{blink, bump, gulkrita, mjuk, kopenhamn::{bakrad, en_gang, flyter, husen, husrad, kajmur, GRON, KAJ_H, i_fonstret_med, krus, kvarn, ladcykel, vila, Djur, BG_FAS, MASEN, SVANEN}, kopenhamn_matt::*, kopenhamn_rader::*, paris::{defs, skugga, slag, stall}, paris_matt::Bild, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// måsen, cykeln, svanen, bron, wienerbrödet, prästkragen, väderkvarnen: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar vid husen strax efter väderkvarnen
const T_BROMS: f64 = ORD[6] + 2.4;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.1;
const T_TACK: f64 = T_FRAMME + R56 + 0.6;
const T_TUT: f64 = T_TACK + R57 + 0.2;
const K_NARA: f64 = T_TUT + 1.6;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + R58 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + R59 + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + R60 + 0.15;
const K_NALLE: f64 = T_NICK + 1.7;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R61 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m), som slut_paris.rs ----
const Z: f32 = -0.22;
const FORE: [f64; 2] = [0.27, 0.15];
/// svanen och bron ligger i vattnet, längre bort än kajen
const Z_VATTEN: f32 = -0.62;
/// kajkanten mot vattnet, och där husen på kajen står
const Z_KANT: f32 = -0.4;
const Z_HUS: f32 = -0.34;
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1330., 1330., 1330., 1330., 1130., 1130., 1130.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): måsen och svanen. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.125, 0.24];
/// hejdå-bilden: x från bussen (m): måsen, svanen, cykeln vid bageriets vägg
const VID: [f64; 3] = [0.34, 0.68, -0.47];
const CYKEL_H: f64 = 0.17;
const BAGERI_H: f64 = 0.46;
/// bageriet står så att fatet på disken (kopenhamn.rs, FATET_VID) hamnar på ordets plats: husets mitt från fatet, och fatets fot och höjd (m)
const KIOSK_DX: f64 = (0.5 - 420. / 1662.) * BAGERI_H * BAGERI_LITEN.1;
const FAT_LYFT: f64 = (1. - 1156. / 1341.) * BAGERI_H;
const FAT_H: f64 = 340. / 1341. * BAGERI_H / FATET_LITEN.1;
/// väderkvarnen på sin gröna kulle
const KVARN_H: f64 = 0.44;
/// brons höjd (m) i återblicken: halvornas körbana ligger `BRO_UPP` över vattnet
const BRO_L: f64 = 0.24;
const BRO_UPP: f64 = 0.05;
/// husen på andra sidan: så många px de glider per meter, höjden och foten (helbildens px), och de färgades vänsterkant när bussen är framme
const HUS_M: f64 = 600.;
const HUS_PX: [f64; 2] = [390., 676.];
const FARGADE_X: f64 = 880.;
/// så långt går husraden in bakom de färgade husen (minus: ingen glipa i raden, Sanna 28/12)
const LUCKA: f64 = -4.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutKopenhamn { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutKopenhamn {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - match i { 2 | 3 => Z_VATTEN, 4 | 6 => Z_HUS, _ => Z }) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutKopenhamn { x, djur: [ny("masliten", MASEN), ny("svanliten", SVANEN)], ute }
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
    /// himlen och vattnet som i vägen in, husen på andra sidan och kajen bussen kör på
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("kopenhamn.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y="-132" href={im.href()} width={b + 5.} height="1216" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        // en obruten husrad på sin kaj fram till de färgade husen, och samma rad igen efter dem, utan glipa (28/12). Bakom ligger den bortre raden
        let [h, y] = HUS_PX; let sh = (kam_x(SLUT) - kam_x(t)) * HUS_M; let k1 = h / 400.; let (v, bf) = (FARGADE_X - LUCKA + sh, 1.12 * h * FARGADE_LITEN.1); let ho = FARGADE_X + bf + LUCKA + sh;
        let vanster = |i: i64| husrad(i.unsigned_abs() as usize); let hus = |a: f64, b: f64, id: &str, x0: f64| -> Svgr<'a> { if b < 0. || a > 1920. { return Svgr::empty(); } fframes::svgr!(<g><clipPath id={id.to_string()}><rect x={a} y="0" width={b - a} height={y - 5. * k1} /></clipPath><g clip-path={format!("url(#{id})")}>{husen(x0, y, k1, 1920., vanster, false, ctx)}</g></g>) };
        let fargade = ctx.get_image(FARGADE_LITEN.0).map(|im| fframes::svgr!(<image href={im.href()} x={FARGADE_X + sh} y={y - 1.12 * h} width={bf} height={1.12 * h} preserveAspectRatio="none" />));
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}{bakrad(sh * 0.72, y - 6., k1, 1920., ctx)}{kajmur(v, y, k1, 1920.)}{hus(-2000., v, "ko-husv", v)}{hus(ho, 4000., "ko-hush", ho)}{fargade}{krus(t, kam_x(t) * 900., y + KAJ_H * k1 + 12., 860., 1920., 1.)}</g>)
    }
    /// kajen: kantstenen mot vattnet, fogarna och några flata stenar, i bussens värld
    fn kajen<'a>(&self, k: Vec3) -> Svgr<'a> {
        let f = self.ute.f as f64; let p = |x: f64, z: f32| self.plats(k, x, z); let (_, y, m) = p(0., Z_KANT); let kant = 0.02 * m;
        let i0 = ((k.x as f64 - 1000. / m) / 0.21).floor() as i64; let fog: Vec<Svgr<'a>> = (i0..i0 + (2000. / m / 0.21) as i64 + 2).map(|i| { let q = p(i as f64 * 0.21, Z_KANT); fframes::svgr!(<rect x={q.0} y={y + 0.12 * kant} width={0.003 * m} height={0.76 * kant} rx="2" fill="#A9ABAC" opacity="0.8" />) }).collect();
        let sten: Vec<Svgr<'a>> = (i0 - 1..i0 + (2300. / m / 0.21) as i64 + 2).flat_map(|i| [(0.02, -0.25), (0.09, -0.12), (0.15, -0.02)].map(|(a, z)| { let q = p(i as f64 * 0.21 + a, z); (q.0, q.1, 0.052 * f / (k.z - z) as f64) })).filter(|q| q.1 < 1090.).map(|(x, y, w)| fframes::svgr!(<rect x={x} y={y} width={w} height={0.2 * w} rx={0.09 * w} fill="#B9B8B3" opacity="0.5" />)).collect();
        fframes::svgr!(<g><linearGradient id="ko-kaj" gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={y + 220.}><stop offset="0" stop-color="#D5D3CB" /><stop offset="1" stop-color="#C3C2BC" /></linearGradient><rect x="-20" y={y - 7.} width="1960" height="12" fill="#3F6C86" opacity="0.28" />
            <rect x="-20" y={y} width="1960" height={(1100. - y).max(1.)} fill="url(#ko-kaj)" /><rect x="-20" y={y} width="1960" height={kant} fill="#E6E4DC" /><rect x="-20" y={y + kant} width="1960" height={0.2 * kant} fill="#3C465C" opacity="0.16" />{fog}{sten}</g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// kafékvinnan i bageriets fönster, och fatet på disken (inte i återblicken: där ritas det av `sak_ord`)
    fn kiosken<'a>(&self, id: &str, t: f64, k: Vec3, x: f64, fat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, Z_HUS); if !(-900. ..2820.).contains(&sx) { return Svgr::empty(); } i_fonstret_med(id, t, sx, sy, BAGERI_H * m, true, fat, ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `bild` ritar den med foten i (0, 0) och höjden 1 × hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, z: f32, h: f64, bh: f64, sk: f64, lyft: f64, bild: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], z); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("ko-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild: 0 måsen, 1 svanen med ungarna på ryggen
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel, o) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL, ORD[2 * i]);
        let s = m * HOJD[i] / 1000.; let v = (if hel { fonster3(t, T_NICK + 0.15 * i as f64, 1.3) } else { fonster3(t, o + 0.05, 1.3) }) * (TAU * t / 1.1).sin();
        // svaret på ordet och på "Hej då, Köpenhamn!": båda nickar
        let mut p = vila([Djur::Mas, Djur::Svan][i], t + f); p.v.push(("huvud", if i == 0 { 9. } else { 7. } * v));
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, o - 0.25, 0.45) }; let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let g = if hel { [-1., 12.] } else { gul(2 * i, t, s) };
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].ko_fri(t, 1. - blink(t, &blinkar), g, 1., &p, ctx)}</g>)
    }
    fn masen<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); fframes::svgr!(<g>{skugga(sx + 0.05 * HOJD[0] * m, sy, 0.3 * HOJD[0] * m, 1.)}{self.djuret(0, t, sx, sy, m, ctx)}</g>) }
    /// svanen simmar i vattnet mellan kajerna
    fn svanen<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, Z_VATTEN); if !(-450. ..2370.).contains(&sx) { return Svgr::empty(); } let g = 1.5 * (TAU * t / 3.2).sin(); flyter("slut-svan", t, sx, sy, 0.33 * HOJD[1] * m, 0.05 * m, self.djuret(1, t, sx, sy + g, m, ctx)) }
    /// bron: båda halvorna nere mellan två tegeltorn, med vattnet på y 0. hp: hela höjden
    fn bron<'a>(hp: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let m = hp / BRO_L; let y = -BRO_UPP * m; let (kw, kh) = (0.2 * m, 0.2 * m / BROKLAFF.1); let torn = |x: f64| { let (h, w) = (BRO_L * m, BRO_L * m * BROTORN.1); ctx.get_image(BROTORN_LITEN.0).map(|im| fframes::svgr!(<g><rect x={x - 0.55 * w} y={y - 2.} width={1.1 * w} height={-y + 2.} rx="3" fill="#A9ABAC" /><image href={im.href()} x={x - w / 2.} y={y - h * 0.79 + 1.} width={w} height={0.79 * h} preserveAspectRatio="none" /></g>)) };
        let klaff = |sx: i32| ctx.get_image(BROKLAFF_LITEN.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({:.1} {y:.1}) scale({sx} 1)", -sx as f64 * kw)} x="0" y={-BRO_YTA * kh} width={kw + 1.} height={kh} preserveAspectRatio="none" />));
        fframes::svgr!(<g>{torn(-0.225 * m)}{torn(0.225 * m)}{klaff(1)}{klaff(-1)}</g>)
    }
    /// återblickens djur och saker. Först det i vattnet, sedan kajen och det som står på den
    /// kvarnen glider lite extra åt vänster medan bussen bromsar, annars sticker vingarna in i bildkanten när den står
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, z: f32, h: f64| self.sak(t, k, b, self.x[i] + dx, z, h, false, ctx);
        let bild = |(fil, bh): Bild, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        let bro = { let (x, y, m) = self.plats(k, self.x[3], Z_VATTEN); if (-600. ..2520.).contains(&x) { fframes::svgr!(<g><ellipse cx={x} cy={y + 2.} rx={0.27 * m} ry={0.018 * m} fill="#5F8FAA" opacity="0.4" />{self.sak_ord(3, t, k, Z_VATTEN, BRO_L, 2.2, 0., 0., |hp| Self::bron(hp, ctx))}</g>) } else { Svgr::empty() } };
        // vallen som väderkvarnen står på
        let kulle = { let (x, y, m) = self.plats(k, self.x[6], Z_HUS); if (-900. ..2820.).contains(&x) { fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({m:.3})")}><path d="M-0.40 0.012 C-0.30 0.008 -0.24 -0.045 -0.12 -0.045 L0.12 -0.045 C0.24 -0.045 0.30 0.008 0.40 0.012 Z" fill={GRON} /><path d="M-0.40 0.012 C-0.30 0.008 -0.24 -0.014 -0.10 -0.012 C0.05 -0.010 0.2 -0.02 0.40 0.012 Z" fill="#7FAE4C" opacity="0.6" /></g>) } else { Svgr::empty() } };
        fframes::svgr!(<g>{runt(VASS_LAG_LITEN, 2, -0.34, -0.72, 0.13)}{runt(VASS_HOG_LITEN, 2, 0.36, -0.7, 0.24)}{bro}{self.svanen(t, k, self.x[2], ctx)}{self.kajen(k)}
            {runt(LYKTA, 0, -0.27, Z_HUS, 0.42)}{runt(LYKTA, 3, -0.36, Z_HUS, 0.42)}{runt(LYKTA, 6, 0.42, Z_HUS, 0.42)}{runt(TUVA_BLOM, 0, 0.16, Z - 0.04, 0.06)}{runt(TUVA, 2, 0.1, Z_HUS, 0.035)}{runt(BAGERI_LITEN, 4, KIOSK_DX, Z_HUS, BAGERI_H)}{self.kiosken("ko-kiosk", en_gang(t, ORD[4] - 0.9), k, self.x[4] + KIOSK_DX, false, ctx)}{self.sak_ord(4, t, k, Z_HUS, FAT_H, FATET_LITEN.1, 0., FAT_LYFT, |hp| bild(FATET_LITEN, hp))}{kulle}{self.sak_ord(6, t, k, Z_HUS, 1.4 * KVARN_H, 0.8, 0., 0.035, |hp| kvarn(-0.13 * hp * (1. - fart(t)), 0., hp / 1.4, 40. * t, true, ctx))}
            {self.masen(t, k, self.x[0], Z, ctx)}
            {self.sak_ord(1, t, k, Z, CYKEL_H, LADCYKEL.1, 0.44, 0., |hp| ladcykel(0., 0., hp, 0.35 * (t - ORD[1]).max(-3.), 0.6 * (TAU * t / 2.3).sin(), true, ctx))}
            {runt(TUVA, 5, 0.03, Z - 0.02, 0.04)}{self.sak_ord(5, t, k, Z, 0.17, KRAGE_LITEN.1, 0.25, 0., |hp| bild(KRAGE_LITEN, hp))}</g>)
    }
    /// framme vid de färgade husen: en lykta på kajen, och i hejdå-bilden djuren, cykeln mot bageriets vägg och bron en bit bort
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let s = |b: Bild, dx: f64, z: f32, h: f64| self.sak(t, k, b, xb + dx, z, h, false, ctx);
        if !(K_HEL..K_NALLE).contains(&t) { return s(LYKTA, 0.29, Z_HUS, 0.42); }
        let (x, y, m) = self.plats(k, xb + VID[2], Z); let (bx, by, bm) = self.plats(k, xb + 1.02, -1.5); let bro = fframes::svgr!(<g transform={format!("translate({bx:.1} {by:.1})")}><ellipse cx="0" cy="2" rx={0.27 * bm} ry={0.018 * bm} fill="#5F8FAA" opacity="0.4" />{Self::bron(1.1 * BRO_L * bm, ctx)}</g>);
        fframes::svgr!(<g>{bro}{self.svanen(t, k, xb + VID[1], ctx)}{self.kajen(k)}{s(BAGERI_LITEN, -0.62, Z_HUS, BAGERI_H)}{self.kiosken("ko-kiosk-2", en_gang(t, T_PLATS), k, xb - 0.62, true, ctx)}{s(LYKTA, 0.22, Z_HUS, 0.42)}{s(TUVA_BLOM, 0.95, Z_HUS, 0.07)}{skugga(x, y, 0.44 * CYKEL_H * LADCYKEL.1 * m, 1.)}{ladcykel(x, y, CYKEL_H * m, 0., 0.6 * (TAU * t / 2.3).sin(), true, ctx)}{self.masen(t, k, xb + VID[0], Z_KANT + 0.03, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-kopenhamn.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-kopenhamn.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-kopenhamn.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-kopenhamn.txt"), rader.join("\n") + "\n").expect("lage-slut-kopenhamn.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutKopenhamn {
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
            <defs>{tona_in()}{defs()}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {self.bakgrund(t, k, ctx)}
            <g filter="url(#boil-slut)">{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}{if t < K_NALLE { self.framme(t, k, ctx) } else { self.kajen(k) }}</g>
            {buss}
            {iris}
        </svg>)
    }
}
