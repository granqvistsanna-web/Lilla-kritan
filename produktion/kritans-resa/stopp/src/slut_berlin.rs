//! 128 Bussen till Berlin, slutet (STOPP=slut-berlin): återblicken längs gatan med spåren, framme vid Brandenburger Tor, klippet till hästarna på portens topp och hej då.
//! Samma kamera, buss och takt som slut_paris.rs. Porten glider in från höger när bussen bromsar. Tiderna skrivs av TIDER=<mapp> till slut-berlin.json. Replikernas längder: berlin_rader.rs.
use crate::{berlin::*, berlin_matt::*, berlin_rader::*, blink, bump, gulkrita, kopenhamn::bild, mjuk, paris::{defs, skugga, slag, stall}, paris_matt::Bild, paris_vag::glimt, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// sparven, spårvagnen, vildsvinet, stenbjörnen, munken, tornet, kringlan: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
/// vid boden saktar bussen in, så att munken, tornet och kringlan hinner nämnas medan samma bod syns: från, till, farten, och när den tar fart igen
const SAKTA: [f64; 5] = [11.1, 12.1, 0.35, ORD[6] + 0.7, ORD[6] + 1.5];
const T_BROMS: f64 = ORD[6] + 2.6;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.1;
/// klippet upp till portens topp (56b), och tillbaka till bussen
const K_TOPP: f64 = T_FRAMME + R56 + 0.6;
const T_HAST: f64 = K_TOPP + 0.5;
const K_BUSS: f64 = T_HAST + R56B + 1.;
const T_TACK: f64 = K_BUSS + 0.4;
const T_TUT: f64 = T_TACK + R57 + 0.2;
const K_NARA: f64 = T_TUT + 1.6;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + R58 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + R59 + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + R60 + 0.15;
const K_NALLE: f64 = T_NICK + 2.2;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R61 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m), som slut_paris.rs: bussen i z 0, sakerna på trottoaren bakom den, spåret bakom dem och porten längst bort ----
const Z: f32 = -0.22;
const Z_SPAR: f32 = -0.46;
const Z_PORT: f32 = -0.72;
/// husraden längs gatan, med en lucka för porten, och tv-tornet bakom taken
const Z_HUS: f32 = -0.98;
const HUS_M: f64 = 0.37;
const LUCKA: f64 = 0.64;
const Z_TORN: f32 = -1.2;
const TORN_M: f64 = 0.76;
const FORE: [f64; 2] = [0.27, 0.15];
/// munken och kringlan står på bodens disk, tornet bakom husen till höger om boden
const ORD_X: [f64; 7] = [1290., 1310., 1330., 1290., 1530., 1720., 1180.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 800.;
/// riggarnas höjd (m, hela 1000-riggen). Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.062, 0.235];
const VAGN_M: f64 = 0.27;
const BJORN_M: f64 = 0.215;
const BOD_M: f64 = 0.34;
/// porten: x från bussen, höjden med hästarna
const PORT_X: f64 = 0.40;
const PORT_M: f64 = 0.74;
/// hejdå-bilden: x från bussen: sparven, vildsvinet, stenbjörnen, spårvagnen
const VID: [f64; 4] = [0.27, -0.45, 0.62, -0.50];
/// var horisonten ligger i bild (bakgrundens trädrand)
const HOR: f64 = 687.;

/// farten (1 = FART), och sträckan: integralen av samma mjuka steg
fn fart(t: f64) -> f64 { 1. - (1. - SAKTA[2]) * (mjuk((t - SAKTA[0]) / (SAKTA[1] - SAKTA[0])) - mjuk((t - SAKTA[3]) / (SAKTA[4] - SAKTA[3]))) - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn buss_x(t: f64) -> f64 { let steg = |a: f64, b: f64| { let u = ((t - a) / (b - a)).clamp(0., 1.); (b - a) * (u.powi(3) - 0.5 * u.powi(4)) + (t - b).max(0.) }; FART * (t - (1. - SAKTA[2]) * (steg(SAKTA[0], SAKTA[1]) - steg(SAKTA[3], SAKTA[4])) - steg(T_BROMS, T_STOPP)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }
fn topp(t: f64) -> bool { (K_TOPP..K_BUSS).contains(&t) }
fn hel(t: f64) -> bool { (K_HEL..K_NALLE).contains(&t) }

pub struct SlutBerlin { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutBerlin {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let mut x: [f64; 7] = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - match i { 1 => Z_SPAR, 5 => Z_TORN, _ => Z }) as f64 / f);
        x[6] = x[4] + (KRINGLA_DISK[0] - DISK[0]) * BOD_M * BOD.1;   // på samma disk
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutBerlin { x, djur: [ny("sparvliten", SPARVEN), ny("vildsvinliten", VILDSVINET)], ute }
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if hel(t) { vec3(hel_x(self.ute.f as f64) as f32, 0.22, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.215) }
        else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    /// himlen, trädranden och gatan ur stadens bakgrund, och husen vid horisonten
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., k.z + 14.); let (s, dy) = ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64);
        let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("berlin.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y="-132" href={im.href()} width={b + 5.} height="1216" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        let langt: Vec<Svgr<'a>> = (0..13).filter_map(|i| { let (h, w) = (150., 4320. / 13. + 1.); let x = (300. + 4320. / 13. * i as f64 - bx).rem_euclid(4320.) - 500.;
            ctx.get_image(GATA_LANGT.0).map(|im| fframes::svgr!(<g><rect x={x + 1.} y={HOR + 4.} width={w - 2.} height="13" fill="url(#pner)" /><rect x={x + 2.} y={HOR + 4.} width={w - 2.} height="5" fill="url(#pner)" /><image href={im.href()} x={x} y={HOR + 6. - h} width={w} height={h} preserveAspectRatio="none" /></g>)) }).collect();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}{langt}</g>)
    }
    /// tornet på sitt ord, och framför det husraden på sin trottoar: hus vid hus längs hela gatan, med plats för porten
    fn staden<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let port = buss_x(SLUT) + PORT_X; let (w, wk) = (HUS_M * GATA.1, HUS_M * GATA_KORT.1); let (_, y, m) = self.plats(k, 0., Z_HUS); let px = |x: f64| self.plats(k, x, Z_HUS).0;
        let hus = |b: Bild, x: f64| { let (a, bb) = (px(x), px(x + HUS_M * b.1)); if bb < -10. || a > 1930. { return None; } ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={a} y={y - HUS_M * m} width={bb - a + 1.} height={HUS_M * m} preserveAspectRatio="none" filter="url(#pdis)" />)) };
        let mut rad: Vec<Svgr<'a>> = (0..12).filter_map(|i| hus(GATA, port - LUCKA - wk - w * (i + 1) as f64)).collect(); rad.extend(hus(GATA_KORT, port - LUCKA - wk)); rad.extend((0..3).filter_map(|i| hus(GATA, port + LUCKA + w * i as f64)));
        let trott = |a: f64, b: f64| { let (a, b) = (px(a).max(-30.), px(b).min(1950.)); if b <= a { return Svgr::empty(); } let w = b - a; fframes::svgr!(<g><rect x={a} y={y - 3.} width={w} height="20" rx="5" fill="#DDD8CE" /><rect x={a} y={y + 13.} width={w} height="6" rx="3" fill="#B3B4BA" /><rect x={a} y={y - 2.} width={w} height="15" fill="url(#pner)" /><rect x={a} y={y + 19.} width={w} height="11" fill="url(#pner)" opacity="0.7" /></g>) };
        fframes::svgr!(<g>{self.sak_ord(5, t, k, Z_TORN, TORN_M, TORN_LITEN.1, 0., 0., "none", |hp| bild(TORN_LITEN, 0., 0., hp, false, ctx))}{rad}{trott(-9., port - LUCKA + 0.02)}{trott(port + LUCKA - 0.02, 30.)}</g>)
    }
    /// foten på marken i bild och px per meter där
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, false, 0., ctx) }
    /// saken med kritkontur på sitt ord, `lyft` m över marken. `rita` ritar den med foten i (0, 0) och höjden hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, z: f32, h: f64, bh: f64, sk: f64, lyft: f64, filter: &str, rita: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], z); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh); if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{rita(hp)}</g>); let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < K_TOPP { fframes::svgr!(<g filter={filter.to_string()}>{gulkrita::kontur(&format!("be-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.])}</g>) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], rita(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med foten på marken: sparven och vildsvinet
    fn djuret<'a>(&self, i: usize, t: f64, k: Vec3, x: f64, z: f32, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); if !(-450. ..2370.).contains(&sx) { return Svgr::empty(); }
        let (st, f, hel, o) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL, [0, 2][i]); let s = m * HOJD[i] / 1000.;
        let v = (if hel { fonster3(t, T_NICK + 0.15 * i as f64, 1.3) } else { fonster3(t, ORD[o] + 0.05, 1.3) }) * (TAU * t / 1.1).sin();
        let mut p = vila([Djur::Sparv, Djur::Svin][i], t + f); p.v.push(("huvud", if i == 0 { -13. } else { -8. } * v.abs()));
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[o] - 0.25, 0.45) }; let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let g = if hel { [-1., 12.] } else { gul(o, t, s) };
        fframes::svgr!(<g>{skugga(sx + 0.05 * HOJD[i] * m, sy, [0.3, 0.4][i] * HOJD[i] * m, 1.)}<g transform={format!("translate({sx:.1} {sy:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].be_fri(1. - blink(t, &blinkar), g, &p, ctx)}</g></g>)
    }
    /// de två skenorna, raka längs hela gatan, den närmaste under spårvagnens hjul (utan boil: den gav prickar på de tunna linjerna)
    fn spar<'a>(&self, k: Vec3) -> Svgr<'a> {
        let r: Vec<Svgr<'a>> = [Z_SPAR - 0.065, Z_SPAR + 0.005].iter().map(|&z| { let (_, y, m) = self.plats(k, 0., z); let b = 0.0085 * m; fframes::svgr!(<g><rect x="-20" y={y - b * 0.6} width="1960" height={b * 1.5} fill="#6F7780" /><rect x="-20" y={y - b * 0.4} width="1960" height={b * 0.75} fill="#D5DBDF" /></g>) }).collect(); fframes::svgr!(<g>{r}{self.ledning(k)}</g>)
    }
    /// kontaktledningen över spåret, på bygelns höjd, och stolparna bakom spåret. Vid porten står inga stolpar
    fn ledning<'a>(&self, k: Vec3) -> Svgr<'a> {
        let port = buss_x(SLUT) + PORT_X; let hojd = (1. - BYGEL[1]) * VAGN_M; let z = Z_SPAR - 0.09;
        let st: Vec<Svgr<'a>> = (-1..9).map(|i| 0.55 + 0.97 * i as f64).filter(|x| (x - port).abs() > 0.62).filter_map(|x| { let (sx, sy, m) = self.plats(k, x, z); if !(-60. ..1980.).contains(&sx) { return None; } let (_, _, ms) = self.plats(k, x, Z_SPAR); let ty = self.ute.px(k, vec3(x as f32, hojd as f32, Z_SPAR))[1]; let b = 0.0085 * m; let topp = ty - 0.018 * ms;
            Some(fframes::svgr!(<g>{skugga(sx, sy, 0.014 * m, 0.8)}<rect x={sx - b / 2.} y={topp} width={b} height={sy - topp} rx={0.4 * b} fill="#4F6B62" /><rect x={sx - b / 2.} y={topp} width={0.38 * b} height={sy - topp} rx={0.19 * b} fill="#6F8C82" /><circle cx={sx} cy={topp} r={0.75 * b} fill="#4F6B62" /><rect x={sx - 0.8 * b} y={ty - 0.65 * b} width={1.6 * b} height={1.3 * b} rx={0.4 * b} fill="#D9D3C4" /></g>)) }).collect();
        let y = self.ute.px(k, vec3(0., hojd as f32, Z_SPAR))[1]; let (_, _, m) = self.plats(k, 0., Z_SPAR);
        fframes::svgr!(<g>{st}<rect x="-20" y={y - 0.0014 * m} width="1960" height={0.0028 * m} fill="#5B6670" /></g>)
    }
    /// stenbjörnen med lindbladet på huvudet: h px, foten i (0, 0)
    fn bjorn<'a>(hp: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let w = hp * STENBJORN.1; fframes::svgr!(<g>{bild(STENBJORN_LITEN, 0., 0., hp, false, ctx)}{blad_ligger((BJORN_TOPP[0] - 0.5) * w, -(1. - BJORN_TOPP[1]) * hp, hp * BLAD_H / 430., 0., 0., ctx)}</g>) }
    /// boden med kafékvinnan, ställd så att munkens plats på disken hamnar på ordets plats
    fn boden<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, self.x[4] - (DISK[0] - 0.5) * BOD_M * BOD.1, Z); if !(-600. ..2520.).contains(&sx) { return Svgr::empty(); } bod("be-bod", t, sx, sy, BOD_M * m, true, false, ctx) }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, ctx);
        let vagn = |hp: f64| sparvagn(0., 0., hp.min(319.), false, 0., ctx);
        fframes::svgr!(<g>{self.sak_ord(1, t, k, Z_SPAR, VAGN_M, SPARVAGN.1, 0., 0., "url(#vagnkontur)", vagn)}
            {runt(LYKTA, 0, -0.3, 0.42)}{runt(LIND, 0, 0.12, 0.44)}{self.djuret(0, t, k, self.x[0], Z, ctx)}
            {runt(EK, 2, 0.16, 0.46)}{self.djuret(1, t, k, self.x[2], Z, ctx)}{runt(LOVHOG, 2, -0.17, 0.05)}
            {self.sak_ord(3, t, k, Z, BJORN_M, STENBJORN.1, 0.5, 0., "none", |hp| Self::bjorn(hp, ctx))}{runt(LIND, 3, 0.26, 0.44)}
            {self.boden(t, k, ctx)}{self.sak_ord(4, t, k, Z, DISK_H * BOD_M, MUNK_LITEN.1, 0., BOD_M * (1. - DISK[1]), "none", |hp| bild(MUNK_LITEN, 0., 0., hp, false, ctx))}
            {self.sak_ord(6, t, k, Z, DISK_H * BOD_M, KRINGLA_LITEN.1, 0., BOD_M * (1. - KRINGLA_DISK[1]), "none", |hp| bild(KRINGLA_LITEN, 0., 0., hp, false, ctx))}{runt(LYKTA, 6, 0.62, 0.42)}</g>)
    }
    /// framme: porten på sin platta, och i hejdå-bilden djuren, spårvagnen och björnen
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let s = |b: Bild, dx: f64, h: f64| self.sak(t, k, b, xb + dx, Z - 0.05, h, ctx); if t < ORD[5] { return Svgr::empty(); }
        let (px, py, m) = self.plats(k, xb + PORT_X, Z_PORT); let w = PORT_M * m * PORT.1;
        let port = if px - w > 1980. { Svgr::empty() } else { fframes::svgr!(<g><rect x={px - 0.55 * w} y={py - 0.01 * m} width={1.1 * w} height={0.06 * m} rx={0.01 * m} fill="#DDD8CE" /><rect x={px - 0.55 * w} y={py + 0.038 * m} width={1.1 * w} height={0.014 * m} rx={0.006 * m} fill="#B3B4BA" />{skugga(px, py + 0.004 * m, 0.48 * w, 0.9)}{bild(PORT, px, py, PORT_M * m, false, ctx)}</g>) };
        if !hel(t) { return fframes::svgr!(<g>{port}{self.spar(k)}{if t >= K_BUSS { s(LIND, 0.98, 0.42) } else { Svgr::empty() }}</g>); }
        let (vx, vy, vm) = self.plats(k, xb + VID[3], Z_SPAR); let (bx, by, bm) = self.plats(k, xb + VID[2], Z);
        fframes::svgr!(<g>{port}{self.spar(k)}{sparvagn(vx, vy, (VAGN_M * vm).min(319.), false, 0., ctx)}{s(LIND, -0.62, 0.42)}{s(LIND, 0.9, 0.42)}
            <g>{slag(bx, by - 2., [0.4, 0.13], Self::bjorn(BJORN_M * bm, ctx))}{skugga(bx, by, 0.5 * BJORN_M * bm * STENBJORN.1, 1.)}<g transform={format!("translate({bx:.1} {by:.1})")}>{Self::bjorn(BJORN_M * bm, ctx)}</g></g>
            {self.djuret(1, t, k, xb + VID[1], Z, ctx)}{self.djuret(0, t, k, xb + VID[0], Z + 0.1, ctx)}</g>)
    }
    /// 56b: portens topp mot himlen, med de fyra hästarna, och solen som blänker till i kopparn
    fn toppen<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let u = t - K_TOPP; let dy = 5. * u; let w = 1180.; let h = w / HASTAR.1; let y = 800. + dy; let (kw, ky) = (w / 0.285, y - 14.);
        fframes::svgr!(<g><g>{Svgr::from(ctx.get_image("berlin.jpg").map(|im| fframes::svgr!(<image href={im.href()} x="-60" y="0" width="2040" height="2100" preserveAspectRatio="none" />)))}</g>
            {Svgr::from(ctx.get_image(PORT_TOPP.0).map(|im| fframes::svgr!(<image href={im.href()} x={960. - kw / 2.} y={ky} width={kw} height={kw / PORT_TOPP.1} preserveAspectRatio="none" />)))}
            <ellipse cx="975" cy={y + 4.} rx={0.47 * w} ry="15" fill="#5C4A36" opacity="0.28" />{bild(HASTAR, 960., y + 6., h, false, ctx)}{glimt(960. + (GLIMT[0] - 0.5) * w, y - (1. - GLIMT[1]) * h, 110., u - 1.1)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-berlin.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("topp", K_TOPP), ("hast", T_HAST), ("buss", K_BUSS), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-berlin.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-berlin.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning. Utanför bilden i klippet på portens topp
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; if topp(t + 1e-4) { return format!("{t:.4} -9000 -9000 10 0"); }
            let (k, xb, (hopp, nos)) = (self.kamera(t + 1e-4), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-berlin.txt"), rader.join("\n") + "\n").expect("lage-slut-berlin.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) { (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36)) }
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutBerlin {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64 + 1e-4;   // avrundas annars nedåt på klippen
        let k = self.kamera(t); let xb = buss_x(t); let (hopp, nos) = gung(t);
        let buss = if topp(t) { Svgr::empty() } else { self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx) };
        let c = self.ute.nalle_px(k, xb as f32); let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]); let fro = (t * 6.).floor() as i64 % 97 + 1;
        let varlden = if topp(t) { self.toppen(t, ctx) } else { fframes::svgr!(<g>{self.bakgrund(t, k, ctx)}{self.staden(t, k, ctx)}{if t < ORD[5] { self.spar(k) } else { Svgr::empty() }}<g filter="url(#boil-slut)">{self.framme(t, k, ctx)}{if t < K_TOPP { self.vagen(t, k, ctx) } else { Svgr::empty() }}</g></g>) };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            <defs>{tona_in()}{defs()}{vagnkontur()}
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
