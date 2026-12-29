//! 124 Bussen till Paris, slutet (STOPP=slut-paris): återblicken, framme vid tornet och hej då, utsidan. Samma kamera, buss och takt som slut_madagaskar.rs.
//! Tornet står långt bort hela vägen och kommer närmare. Tiderna skrivs av TIDER=<mapp> till slut-paris.json. Replikernas längder: paris_rader.rs.
use crate::{blink, bump, gulkrita, mjuk, paris::{defs, dis, kafeet, karusell, sitter, skugga, slag, stall, tornet, varv, vila, Djur, BG_FAS, DUVAN, KATTEN, SITT}, paris_matt::*, paris_rader::*, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// duvan, katten, karusellen, tornet, croissanten, flodbåten, baskern: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
/// bussen stannar vid tornet strax efter baskern
const T_BROMS: f64 = ORD[6] + 1.6;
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

// ---- platserna (m), som slut_madagaskar.rs ----
const Z: f32 = -0.22;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs (tornet står i bakgrunden, se `torn_px`)
const ORD_X: [f64; 7] = [1330., 1330., 1330., 1330., 1130., 1230., 1130.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen). Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.115, 0.21];
/// hejdå-bilden: x från bussen (m): duvan, katten i blomlådan, karusellen
const VID: [f64; 3] = [0.33, -0.4, 0.86];
/// blomlådan, lika stor mot katten som i stoppet, och jorden i den (del av höjden)
const LADA_H: f64 = 0.105;
const JORD: f64 = 0.57;
const KAR_H: f64 = 0.4;
/// tornet i bakgrunden: höjden i bild (px) när bussen åker och när den är framme, och foten
const TORN_PX: [f64; 2] = [420., 660.];
/// husraden på andra sidan floden (z, höjd i m), utan avbrott, och öppningen i den där tornet står när bussen är framme (m från bussen). Sannas krav 3, 28/12
const HUS_VID: (f32, f64) = (-1.1, 0.27);
const OPPNING: [f64; 2] = [0.31, 0.84];
/// floden mellan kajerna: bortre och närmare kanten, och var flodbåten ligger
const FLOD: [f32; 2] = [-0.98, -0.4];
const Z_BAT: f32 = -0.56;
/// kaféet i återblicken (m)
const KAFE_M: f64 = 0.4;
/// båtens höjd (m)
const BAT_H: f64 = 0.105;
/// var horisonten ligger i bild (bakgrundens trädrand)
const HOR: f64 = 687.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutParis { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutParis {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - Z) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutParis { x, djur: [ny("duvaliten", DUVAN), ny("kattliten", KATTEN)], ute }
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
    /// tornet (x, fot, höjd) i helbildens px: närmar sig med vägen, geometriskt som något man åker mot
    fn torn_px(t: f64) -> [f64; 3] { let u = (buss_x(t) / buss_x(SLUT)).clamp(0., 1.); let v = u.powf(1.6); [if t >= K_HEL { 1262. } else { 1660. - 262. * u.powi(4) }, HOR + 4. + 4. * v, TORN_PX[0] * (TORN_PX[1] / TORN_PX[0]).powf(v)] }
    /// himlen och gatan som i vägen in, med tornet, och husen vid horisonten
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("paris.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y="-132" href={im.href()} width={b + 5.} height="1216" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        let w = 4. * b / 14.; let h = w / GATA_LANGT.1;   // utan avbrott, som i fönstret (paris::gata), och samma varv som bakgrunden
        let langt: Vec<Svgr<'a>> = (0..14).filter_map(|i| { let mut x = (i as f64 * w / 2. - bx).rem_euclid(2. * b); if x > 2. * b - w { x -= 2. * b; } if x > 2020. { return None; } let (w, h) = (w / 2., h / 2.);
            ctx.get_image(GATA_LANGT.0).map(|im| fframes::svgr!(<image href={im.href()} x={x - 0.012 * w} y={HOR + 4. - h} width={1.024 * w} height={h} preserveAspectRatio="none" />)) }).collect();
        let [tx, ty, th] = Self::torn_px(t); let g = gul(3, t, 1.); let pop = 1. + 0.05 * bump(t, ORD[3] - 0.25, 0.45);
        // långt bort ligger det i dis, som husen vid horisonten, och klarnar när bussen kommer närmare
        let u = (buss_x(t) / buss_x(SLUT)).clamp(0., 1.);
        let kontur = if g[0] > 0. && t < T_TUT { gulkrita::kontur("paris-ord3", vec![tornet(tx, ty, th, true, ctx)], g[0], 12., [tx, ty - th / 2.], [tx - 0.4 * th - 30., ty - th - 30., 0.8 * th + 60., th + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{dis("tdis", 0.42 * (1. - u) + 0.06)}{plattor}{langt}{slag(tx, ty - 2., [0.2, 0.06], tornet(0., 0., th, true, ctx))}{skugga(tx, ty, 0.3 * th, 0.8)}<g transform={format!("translate({tx:.1} {ty:.1}) scale({pop:.4}) translate({:.1} {:.1})", -tx, -ty)}>{kontur}<g filter="url(#tdis)">{tornet(tx, ty, th, true, ctx)}</g></g></g>)
    }
    /// husen på andra sidan floden, kajen, och floden med sin kant mot gatan. Husraden har en öppning där tornet står
    fn staden<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (z, hm) = HUS_VID; let (xb, y, m) = self.plats(k, buss_x(SLUT), z); let h = hm * m; let w = h * GATA.1 * 0.995; let (a, b) = (xb + OPPNING[0] * m, xb + OPPNING[1] * m);
        let hus: Vec<Svgr<'a>> = (0..14).map(|i| a - w * (i + 1) as f64).chain((0..3).map(|i| b + w * i as f64)).filter(|x| (-w - 20. ..1940.).contains(x)).filter_map(|x| ctx.get_image(GATA.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - h} width={w / 0.995} height={h} preserveAspectRatio="none" filter="url(#pdis)" />))).collect();
        let (y0, y1) = (self.plats(k, 0., FLOD[0]).1, self.plats(k, 0., FLOD[1]).1); let d = y1 - y0;
        let strack: Vec<Svgr<'a>> = (0..26).filter_map(|i| { let x = self.plats(k, i as f64 * 0.31 - 0.6, Z_BAT).0 + 7. * (TAU * t / 4.2 + i as f64).sin(); if !(-120. ..2000.).contains(&x) { return None; } Some(fframes::svgr!(<path d={format!("M{x:.1} {:.1} h{}", y0 + d * [0.3, 0.68, 0.48, 0.82][i % 4], [70, 46, 90, 58][i % 4])} stroke="#CFEBFA" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />)) }).collect();
        fframes::svgr!(<g>{hus}<rect x="-20" y={y - 2.} width="1960" height={y0 - y + 4.} fill="#DDD8CE" /><rect x="-20" y={y - 2.} width="1960" height={0.7 * (y0 - y)} fill="url(#pner)" />
            <rect x="-20" y={y0} width="1960" height={d} fill="#5FA5D2" /><rect x="-20" y={y0} width="1960" height="7" fill="#A9A79F" /><rect x="-20" y={y0 + 7.} width="1960" height={0.35 * d} fill="url(#pner)" />{strack}<rect x="-20" y={y1 - 1.} width="1960" height="8" fill="#ECE7DC" /><rect x="-20" y={y1 + 7.} width="1960" height="5" fill="#B3B4BA" /></g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `bild` ritar den med foten i (0, 0) och höjden 1 × hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, bh: f64, sk: f64, lyft: f64, bild: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], if i == 5 { Z_BAT } else { Z }); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("paris-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL);
        let djur = [Djur::Duva, Djur::Katt][i];
        let s = m * HOJD[i] / 1000.;
        let v = (if hel { fonster3(t, T_NICK + 0.15 * i as f64, 1.3) } else { fonster3(t, ORD[i] + 0.05, 1.3) }) * (TAU * t / 1.1).sin();
        let mut p = vila(djur, t + f); let mut dy = 0.;
        // svaret på ordet och på "Hej då, Paris!": båda nickar
        p.v.push(("huvud", if i == 0 { 9. } else { 6. } * v)); if djur == Djur::Katt { sitter(&mut p, 1.); dy = SITT[4] * s; } else { p.glid.push(("huvud", [-24. * v.abs(), 14. * v.abs()])); }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[i] - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let g = if hel { [-1., 12.] } else { gul(i, t, s) };
        fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({:.4}) translate({} {})", y + dy, s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].pa_fri(1. - blink(t, &blinkar), g, &p, ctx)}</g>)
    }
    fn duvan<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); fframes::svgr!(<g>{skugga(sx + 0.05 * HOJD[0] * m, sy, 0.32 * HOJD[0] * m, 1.)}{self.djuret(0, t, sx, sy, m, ctx)}</g>) }
    /// katten sitter i en blomlåda, bakom blommorna, som i stoppet
    fn katten<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, Z); fframes::svgr!(<g>{self.djuret(1, t, sx, sy - JORD * LADA_H * m, m, ctx)}{self.sak(t, k, LADA_LITEN, x, Z, LADA_H, false, ctx)}</g>) }
    /// kaféet med kvinnan: croissanten på disken står vid sitt ord, hon vinkar en gång
    fn kafeet<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, self.x[4] - (PA_DISKEN[0] - 0.5) * KAFE_M * KAFE.1, Z); kafeet("sl-kafe", t, ORD[4] - 0.9, sx, sy, KAFE_M * m, false, ctx) }
    /// flodbåten ligger i floden och guppar, bakom allt på gatan
    fn baten<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let bild = |hp: f64| -> Svgr<'a> { ctx.get_image(FLODBAT_LITEN.0).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * FLODBAT_LITEN.1 / 2.} y={-hp} width={hp * FLODBAT_LITEN.1} height={hp} preserveAspectRatio="none" />)).into() };
        let (sx, sy, m) = self.plats(k, self.x[5], Z_BAT); let w = BAT_H * m * FLODBAT_LITEN.1; let dy = 1.5 * (TAU * t / 2.6).sin();
        fframes::svgr!(<g><g transform={format!("translate(0 {dy:.2})")}>{self.sak_ord(5, t, k, BAT_H, FLODBAT_LITEN.1, 0., 0., bild)}</g><rect x={sx - 0.5 * w} y={sy - 0.012 * m} width={w} height={0.02 * m} rx={0.01 * m} fill="#5FA5D2" opacity="0.85" /></g>)
    }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, false, ctx);
        let bild = |(fil, bh): Bild, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        fframes::svgr!(<g>{runt(LYKTA, 0, -0.3, 0.42)}{runt(LYKTA, 1, 0.3, 0.42)}{runt(PARKTRAD, 2, 0.45, 0.42)}{runt(HACK, 3, -0.1, 0.07)}
            {self.duvan(t, k, self.x[0], Z, ctx)}{self.katten(t, k, self.x[1], ctx)}
            {self.sak_ord(2, t, k, KAR_H, 0.95, 0.46, 0., |hp| karusell(0., 0., hp, varv(t, ORD[2] - 2.6, ORD[2] + 5.), true, ctx))}
            {self.kafeet(t, k, ctx)}{self.sak_ord(4, t, k, PA_DISKEN[2] * KAFE_M, CROISSANT_LITEN.1, 0., (1. - PA_DISKEN[1]) * KAFE_M, |hp| bild(CROISSANT_LITEN, hp))}
            {runt(LYKTA, 5, 0.25, 0.42)}
            {runt(STOL2, 6, -0.15, 0.2)}{runt(BORD_TOMT, 6, 0., 0.17)}{self.sak_ord(6, t, k, 0.076, BASKER_LITEN.1, 0., 0.163, |hp| bild(BASKER_LITEN, hp))}</g>)
    }
    /// framme: lyktor och träd vid tornet, och i hejdå-bilden djuren och karusellen
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let s = |b: Bild, dx: f64, h: f64| self.sak(t, k, b, xb + dx, Z - 0.05, h, false, ctx);
        if !(K_HEL..K_NALLE).contains(&t) { return fframes::svgr!(<g>{s(PARKTRAD, 0.7, 0.4)}{s(LYKTA, 0.27, 0.42)}</g>); }
        let (x, y, m) = self.plats(k, xb + VID[2], Z - 0.05);
        fframes::svgr!(<g>{s(LYKTA, -0.72, 0.42)}{s(PARKTRAD, -0.62, 0.4)}{s(HACK, 0.48, 0.07)}{slag(x, y - 2., [0.4, 0.13], karusell(0., 0., KAR_H * m, varv(t, K_HEL - 1.2, T_NICK + 1.4), true, ctx))}{skugga(x, y, 0.46 * KAR_H * m, 1.)}{karusell(x, y, KAR_H * m, varv(t, K_HEL - 1.2, T_NICK + 1.4), true, ctx)}{self.katten(t, k, xb + VID[1], ctx)}{self.duvan(t, k, xb + VID[0], Z + 0.2, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-paris.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-paris.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-paris.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-paris.txt"), rader.join("\n") + "\n").expect("lage-slut-paris.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutParis {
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
            <g filter="url(#boil-slut)">{self.staden(t, k, ctx)}{if t < K_HEL { self.baten(t, k, ctx) } else { Svgr::empty() }}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.framme(t, k, ctx)}</g>
            {buss}
            {iris}
        </svg>)
    }
}
