//! 127 Bussen till Stockholm, slutet (STOPP=slut-stockholm): återblicken längs vattnet, framme vid Stadshuset, klippet till tornets topp och hej då. Samma kamera, buss och takt som slut_paris.rs.
//! Stadshuset glider in från höger när bussen bromsar, det syns inte innan. Tiderna skrivs av TIDER=<mapp> till slut-stockholm.json. Replikernas längder: stockholm_rader.rs.
use crate::{blink, bump, gulkrita, mjuk, paris::{defs, skugga, slag}, paris_matt::Bild, paris_vag::glimt, stockholm::*, stockholm_matt::*, stockholm_rader::*, stockholm_vag::{farjekontur, himmel_vatten}, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// koltrasten, Globen, bävern, färjan, kanelbullen, dalahästen, tåget: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
const T_BROMS: f64 = ORD[6] + 1.6;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.1;
/// klippet upp till tornets topp, och tillbaka till bussen
const K_TORN: f64 = T_FRAMME + R56 + 0.6;
const T_GULD: f64 = K_TORN + 0.4;
const K_BUSS: f64 = T_GULD + R56B + 0.9;
const T_TACK: f64 = K_BUSS + 0.4;
const T_TUT: f64 = T_TACK + R57 + 0.2;
const K_NARA: f64 = T_TUT + 1.6;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + R58 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + R59 + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + R60 + 0.15;
const K_NALLE: f64 = T_NICK + 1.9;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R61 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m), som slut_paris.rs. Kajen slutar i KANT_Z, bakom den är det vatten ----
const Z: f32 = -0.22;
const KANT_Z: f32 = -0.31;
/// djupet: koltrasten, Globen på andra sidan vattnet, bävern, färjan vid kajen, bullarna i kiosken, dalahästen i den röda kiosken, tåget
const ZI: [f32; 7] = [Z, -1.9, Z, -0.42, Z, Z, Z];
/// husraden på andra sidan
const HUS_Z: f32 = -1.72;
const FORE: [f64; 2] = [0.27, 0.15];
const ORD_X: [f64; 7] = [1290., 1300., 1330., 1290., 1180., 1180., 1180.];
const HEL_D: f32 = 2.35;
const HEL_X: f64 = 835.;
/// riggarnas höjd (m, hela 1000-riggen). Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.115, 0.2];
/// grenen koltrasten sitter på, över kajen, och hällen bävern sitter på
const GREN_M: f64 = 0.2;
const HALL_M: f64 = 0.05;
const GLOB_M: f64 = 0.52;
const FARJA_M: f64 = 0.72;
const HUS_M: f64 = 0.36;
/// kioskerna, och hur långt till vänster om maten de står (personen till vänster, maten till höger)
const KIOSK_M: f64 = 0.43;
const MAT_DX: f64 = 0.065;
/// Stadshuset: x från bussen, djupet, höjden
const STAD: (f64, f32, f64) = (0.4, -0.5, 0.62);
/// hejdå-bilden: x från bussen: koltrasten, bävern, färjan, Globen
const VID: [f64; 4] = [-0.40, -0.74, 0.98, -0.62];
const HOR: f64 = 680.;

fn buss_x(t: f64) -> f64 { let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.); FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4))) }
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }
fn torn(t: f64) -> bool { (K_TORN..K_BUSS).contains(&t) }
fn hel(t: f64) -> bool { (K_HEL..K_NALLE).contains(&t) }

pub struct SlutStockholm { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutStockholm {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - ZI[i]) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutStockholm { x, djur: [ny("koltrastliten", KOLTRASTEN), ny("baverliten", BAVERN)], ute }
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if hel(t) { vec3(hel_x(self.ute.f as f64) as f32, 0.31, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.215) }
        else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    /// foten på marken i bild och px per meter där
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, false, ctx) }
    /// som `sak` men utan skugga: det som ligger i vattnet eller på andra sidan
    fn platt<'a>(&self, k: Vec3, (fil, bh): Bild, x: f64, z: f32, h: f64, ner: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); let (w, h) = (h * m * bh, h * m); if sx + w < 0. || sx - w > 1920. { return Svgr::empty(); } ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={sx - w / 2.} y={sy + ner * m - h} width={w} height={h} preserveAspectRatio="none" />)).into() }
    /// saken med kritkontur på sitt ord, `lyft` m över marken
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, (fil, bh): Bild, h: f64, sk: f64, lyft: f64, filter: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], ZI[i]); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let bild = || -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />)).into() };
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild()}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < K_TORN { fframes::svgr!(<g filter={filter.to_string()}>{gulkrita::kontur(&format!("sth-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.])}</g>) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild())}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL);
        let djur = [Djur::Koltrast, Djur::Baver][i]; let s = m * HOJD[i] / 1000.;
        let v = (if hel { fonster3(t, T_NICK + 0.15 * i as f64, 1.3) } else { fonster3(t, ORD[i * 2] + 0.05, 1.3) }) * (TAU * t / 1.1).sin();
        let mut p = vila(djur, t + f); p.v.push(("huvud", if i == 0 { -9. } else { 5. } * v.abs()));
        if i == 1 { sitter(&mut p, 1.); } else if hel { sjunger(&mut p, t, fonster3(t, T_NICK, 1.7)); } else { sjunger(&mut p, t, fonster3(t, ORD[0] + R49, 0.9)); }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[i * 2] - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let g = if hel { [-1., 12.] } else { gul(i * 2, t, s) };
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].sth_fri(1. - blink(t, &blinkar), g, &p, i == 1, ctx)}</g>)
    }
    /// koltrasten på björkens gren
    fn koltrasten<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); let gw = 0.3 * m; let gh = gw / GREN.1; let gy = sy - GREN_M * m;
        fframes::svgr!(<g>{self.sak(t, k, BJORK, x + 0.17, Z - 0.03, 0.44, ctx)}{Svgr::from(ctx.get_image(GREN_LITEN.0).map(|im| fframes::svgr!(<image href={im.href()} x={sx - 0.1 * m} y={gy - GREN_TOPP * gh} width={gw} height={gh} preserveAspectRatio="none" />)))}{fotskugga(sx, gy, m * HOJD[0] / 1000.)}{self.djuret(0, t, sx, gy, m, ctx)}</g>)
    }
    /// bävern sitter på en häll vid kajkanten och gnager
    fn bavern<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, Z); let (w, h) = (0.30 * m, HALL_M * m / STRAND_TOPP);
        fframes::svgr!(<g>{skugga(sx, sy + 2., 0.5 * w, 1.)}{Svgr::from(ctx.get_image(STRAND_LITEN.0).map(|im| fframes::svgr!(<image href={im.href()} x={sx - w / 2.} y={sy - HALL_M * m} width={w} height={h} preserveAspectRatio="none" />)))}{self.djuret(1, t, sx, sy - 0.95 * HALL_M * m, m, ctx)}</g>)
    }
    /// himlen och vattnet, husen på andra sidan och Globen över taken
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        // samma strand under husen som i fönstret (stockholm.rs): 270 px hus = HUS_M
        let (sx, sy, m) = self.plats(k, 0., HUS_Z); let q = HUS_M * m / 270.; let strand = |b: Bild, y: f64| remsa(b, -8..24, sx, sy + y * q, q, ctx);
        // husen är en rad på två djup hela vägen, med en enda lucka där Globen syns
        let xg = if hel(t) { buss_x(SLUT) + VID[3] } else { self.x[1] }; let gx = sx + m * (k.x as f64 + (xg - k.x as f64) * (k.z - HUS_Z) as f64 / (k.z - ZI[1]) as f64); let hus = |a: f64, b: f64| husen(gx + a * m, gx + b * m, sy, q, true, ctx);
        let bakom = self.platt(k, GATA_LANGT, xg, ZI[1] - 0.05, 0.22, 0., ctx);
        let glob = if hel(t) { let x = buss_x(SLUT) + VID[3]; self.platt(k, GLOB_LITEN, x, ZI[1], GLOB_M, 0., ctx) } else if t < K_TORN { self.sak_ord(1, t, k, GLOB_LITEN, GLOB_M, 0., 0., "none", ctx) } else { Svgr::empty() };
        fframes::svgr!(<g>{himmel_vatten(HOR, k.x as f64 * 60. + 700., t, ctx)}{bakom}{glob}{strand(STADSGRONT_LITEN, 4. - 820. / STADSGRONT_LITEN.1)}{hus(-8., -0.27)}{hus(0.27, 8.)}<rect x="-60" y={sy + 32. * q} width="2040" height={18. * q} fill="#2F6E8C" opacity="0.26" />{strand(STADSKAJ_LITEN, -8.)}</g>)
    }
    /// kajen bussen kör på
    fn kajen<'a>(&self, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, y, _) = self.plats(k, 0., KANT_Z); if y > 1070. { return Svgr::empty(); } kaj_bit(-400., 2400., y, 1100. - y, 960. - sx, ctx) }
    /// det i vattnet vid kajen (bakom kajkanten): färjan
    fn vattnet<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let gung = 0.004 * (TAU * t / 4.).sin(); let h = FARJA_M / FARJA_LITEN.1;
        if hel(t) { return self.platt(k, FARJA_LITEN, buss_x(SLUT) + VID[2], ZI[3], h, 0.02 + gung, ctx); }
        if t >= K_NARA { return Svgr::empty(); }
        self.sak_ord(3, t, k, FARJA_LITEN, h, 0., -0.02 - gung, "url(#farjekontur)", ctx)
    }
    /// återblickens djur och saker på kajen
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.04, h, ctx);
        let kiosk = |i: usize, rod: bool| -> Svgr<'a> { let (sx, sy, m) = self.plats(k, self.x[i] - MAT_DX - if rod { 0.02 } else { 0. }, Z); if !(-500. ..2420.).contains(&sx) { return Svgr::empty(); } kiosken(&format!("sth-kiosk{i}"), vinka(t, ORD[i] - 0.5), sx, sy, KIOSK_M * m, rod, true, false, ctx) };
        fframes::svgr!(<g>{runt(LYKTA, 0, -0.42, 0.42)}{self.koltrasten(t, k, self.x[0], ctx)}{runt(LYKTA, 1, 0.16, 0.42)}{self.bavern(t, k, self.x[2], ctx)}
            {kiosk(4, false)}{self.sak_ord(4, t, k, BULLFAT, 0.054, 0., KIOSK_M * DISK, "none", ctx)}
            {kiosk(5, true)}{self.sak_ord(5, t, k, DALAHAST_LITEN, 0.094, 0., KIOSK_M * DISK, "none", ctx)}{runt(LYKTA, 6, 0.32, 0.42)}{self.sak_ord(6, t, k, TAG_LITEN, 0.23, 0.42, 0., "none", ctx)}</g>)
    }
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let s = |b: Bild, dx: f64, h: f64| self.sak(t, k, b, xb + dx, Z - 0.05, h, ctx);
        if !hel(t) { return fframes::svgr!(<g>{s(LYKTA, 0.72, 0.42)}</g>); }
        fframes::svgr!(<g>{s(LYKTA, 0.66, 0.42)}{self.koltrasten(t, k, xb + VID[0], ctx)}{self.bavern(t, k, xb + VID[1], ctx)}</g>)
    }
    /// Stadshuset står på samma kaj, en bit bakom bussen, med en slät platta framför sig
    fn stadshuset<'a>(&self, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (x, z, h) = STAD; let (sx, sy, m) = self.plats(k, buss_x(SLUT) + x, z); let w = h * m * STADSHUS.1; if sx - w > 1960. { return Svgr::empty(); }
        fframes::svgr!(<g><rect x={sx - w / 2. - 0.05 * m} y={sy - 0.012 * m} width={w + 0.1 * m} height={0.12 * m} rx={0.012 * m} fill="#CFC9BC" /><rect x={sx - w / 2. - 0.05 * m} y={sy + 0.045 * m} width={w + 0.1 * m} height={0.06 * m} fill="#A9A59C" opacity="0.5" />{skugga(sx, sy, 0.47 * w, 0.8)}{self.platt(k, STADSHUS, buss_x(SLUT) + x, z, h, 0., ctx)}</g>)
    }
    /// 56b: tornets topp med de tre kronorna mot himlen, som blänker en i taget
    fn toppen<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let u = t - K_TORN; let h = 4300.; let w = h * STADSHUS.1; let y = 235. - KRONOR[1][1] * h + 5. * u; let x = 960. - KRONOR[1][0] * w;
        fframes::svgr!(<g>{himmel_vatten(1720., 300. + 5. * u, t, ctx)}{Svgr::from(ctx.get_image(STADSHUS.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />)))}
            {KRONOR.iter().enumerate().map(|(i, q)| glimt(x + q[0] * w - 26., y + q[1] * h - 14., 92., u - 0.7 - 0.55 * i as f64)).collect::<Vec<_>>()}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-stockholm.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("torn", K_TORN), ("guld", T_GULD), ("buss", K_BUSS), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-stockholm.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-stockholm.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning. Utanför bilden i klippet på tornet
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; if torn(t + 1e-4) { return format!("{t:.4} -9000 -9000 10 0"); }
            let (k, xb, (hopp, nos)) = (self.kamera(t + 1e-4), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-stockholm.txt"), rader.join("\n") + "\n").expect("lage-slut-stockholm.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) { (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36)) }
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutStockholm {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64 + 1e-4;   // avrundas annars nedåt på klippen
        let k = self.kamera(t); let xb = buss_x(t); let (hopp, nos) = gung(t); let topp = torn(t);
        let buss = if topp { Svgr::empty() } else { self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx) };
        let c = self.ute.nalle_px(k, xb as f32); let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]);
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        let varlden = if topp { self.toppen(t, ctx) } else { fframes::svgr!(<g>{self.bakgrund(t, k, ctx)}<g filter="url(#boil-slut)">{self.vattnet(t, k, ctx)}{if t > ORD[5] { self.stadshuset(k, ctx) } else { Svgr::empty() }}{self.kajen(k, ctx)}{if t < K_NARA { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.framme(t, k, ctx)}</g></g>) };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            <defs>{tona_in()}{defs()}{farjekontur()}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {varlden}
            {buss}
            {iris}
        </svg>)
    }
}
