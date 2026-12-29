//! 137 Bussen till Helsingfors, slutet (STOPP=slut-helsingfors): återblicken, framme vid isbrytaren och hej då, utsidan. Samma kamera, buss och takt som slut_kapstaden.rs.
//! Bussen kör på klippstranden, med havet bakom kanten (KANT_Z). Doppingen, utterns klippa, bryggan och fartyget ligger i vattnet; kyrkan, pirogen och bastun står på land. Staden ligger på sin kaj på andra sidan vattnet (`staden`).
//! Tiderna skrivs av TIDER=<mapp> till slut-helsingfors.json. Replikernas längder: helsingfors_rader.rs.
use crate::{blink, bump, gulkrita, helsingfors::{fartyget, kyrkan, marken, pa_magen, reser_tofsen, ringar, roken, rokpuff, vila, Djur, BG_FAS, DOPPINGEN, UTTERN}, helsingfors_matt::*, helsingfors_rader::*, helsingfors_vag::himmel_hav, kopenhamn::{bild, i_fonstret_med}, kopenhamn_matt::BAGERI_LITEN, mjuk, paris::{defs, skugga, stall}, paris_matt::Bild, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::PI;

/// doppingen, kyrkan, uttern, isbrytaren, pirogen, bastun, bryggan: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar strax efter bryggan, med fartyget bakom
const T_BROMS: f64 = ORD[6] + 2.2;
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
const K_NALLE: f64 = T_NICK + 2.1;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R61 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m) ----
const Z: f32 = -0.22;
/// klippans kant mot vattnet, och djuren i vattnet strax bakom
const KANT_Z: f32 = -0.33;
const VAT_Z: f32 = -0.44;
/// ordens djup: i vattnet eller på land
const ZI: [f32; 7] = [VAT_Z, -0.27, VAT_Z, -0.80, -0.27, Z, -0.60];
/// kiosken där kafékvinnan bjuder på pirogen (samma hus och kvinna som i 126, Sanna 28/12): höjden (m), och fatet på disken i husets px (1662 × 1341): mitten, foten, bredden
const KIOSK_M: f64 = 0.46;
const FAT: [f64; 3] = [446., 1146., 350.];
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1330., 1250., 1330., 1180., 1150., 1180., 1150.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// riggarnas höjd (m, hela 1000-riggen): doppingen, uttern. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.21, 0.20];
const KLIPPA_M: f64 = 0.105;
const KYRKA_M: f64 = 0.52;
/// fartyget: höjden i återblicken och när bussen är framme, och djupet där
const BAT_M: [f64; 2] = [0.58, 0.64];
const BAT_Z: f32 = -0.95;
/// hejdå-bilden: x från bussen (m): doppingen, utterns klippa, kyrkan, fartygets skorsten
const VID: [f64; 4] = [0.40, 0.86, -0.60, 0.42];
const HOR: f64 = 640.;
/// husraderna på andra sidan vattnet, utan avbrott: djup och höjd (m), och kajen de står på (djup). Sannas krav 3, 28/12
const HUS: [(f32, f64); 2] = [(-1.75, 0.33), (-1.5, 0.27)];
const KAJ: f32 = -1.38;
/// bastuns höjd (m)
const BASTU_M: f64 = 0.33;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn hel(t: f64) -> bool { (K_HEL..K_NALLE).contains(&t) }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutHelsingfors { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }
impl SlutHelsingfors {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - ZI[i]) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutHelsingfors { x, djur: [ny("doppingliten", DOPPINGEN), ny("utterliten", UTTERN)], ute }
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if hel(t) { vec3(hel_x(self.ute.f as f64) as f32, 0.22, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.215) }
        else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    /// foten på marken i bild och px per meter där
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }
    /// horisonten i bild: följer kamerans höjd, och hamnar alltid en bit ovanför klippans kant
    fn hor(&self, k: Vec3) -> f64 { (HOR + (self.ute.f * (k.y - K0[1]) / (k.z + 14.)) as f64).min(self.plats(k, 0., KANT_Z).1 - 110.) }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `rita` ritar den med foten i (0, 0), hp px hög; b: bredden i delar av höjden
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, bh: f64, sk: f64, lyft: f64, rita: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], ZI[i]); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{rita(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("helsingfors-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w - 30., sy - hp - 30., 2. * w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { skugga(sx, sy, sk * w, 1.) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// doppingen med ungarna, i vattnet bakom klippans kant
    fn doppingen<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, VAT_Z); if !(-450. ..2370.).contains(&sx) { return Svgr::empty(); }
        let st = &self.djur[0].stopp; let s = m * HOJD[0] / 1000.; let y = sy + 0.003 * m * (2. * t).sin(); let mut p = vila(Djur::Dopping, t); p.v.push(("tofs", 9. * bump(t, ORD[0] + 0.1, 0.9))); if hel(t) { reser_tofsen(&mut p, mjuk((t - T_NICK) / 0.3) * (1. - mjuk((t - T_NICK - 1.6) / 0.3))); }
        let skala = 1. + if hel(t) { 0. } else { 0.06 * bump(t, ORD[0] - 0.25, 0.45) }; let g = if hel(t) { [-1., 12.] } else { gul(0, t, s) };
        let ungar = |kontur: bool| self.djur[0].ungar(t, sx, sy, s * skala, [0., 0.], 0.35, 0., 1. - blink(t, &[3.1, 7.9, K_HEL + 1.1, K_HEL + 3.4]), [g[0], g[1] * s], kontur, ctx);
        fframes::svgr!(<g>{ringar(t, sx, sy + 2., 0.42 * HOJD[0] * m, 0.9)}{ungar(true)}<clipPath id="hel-yta-s"><path d={format!("M-900 -900H2900V{:.1}H-900Z", sy + 1.)} /></clipPath><g clip-path="url(#hel-yta-s)"><g transform={format!("translate({sx:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[0].he_fri(1. - blink(t, &[2.6, 7.3, K_HEL + 0.6, K_HEL + 3.]), g, &p, ctx)}</g></g>{ungar(false)}</g>)
    }
    /// uttern på magen på sin klippa i vattnet. x: klippans mitt
    fn uttern<'a>(&self, t: f64, k: Vec3, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, VAT_Z); if !(-650. ..2570.).contains(&sx) { return Svgr::empty(); }
        let st = &self.djur[1].stopp; let s = m * HOJD[1] / 1000.; let h = KLIPPA_M * m; let topp = sy + 0.08 * h - h * (1. - PROFIL[PROFIL.len() / 2]);
        let mut p = vila(Djur::Utter, t + 0.7); pa_magen(&mut p, 1.); let u = if hel(t) { t - T_NICK } else { t - ORD[2] }; let lyft = mjuk((u - 0.05) / 0.25) * (1. - mjuk((u - 1.3) / 0.3)); p.v.push(("huvud", 9. * lyft)); p.v.push(("svans", 7. * lyft * (9. * t).sin()));
        let skala = 1. + if hel(t) { 0. } else { 0.06 * bump(t, ORD[2] - 0.25, 0.45) }; let g = if hel(t) { [-1., 12.] } else { gul(2, t, s) };
        fframes::svgr!(<g>{ringar(t, sx, sy + 3., 0.5 * h * KLIPPA.1, 0.7)}{bild(KLIPPA_LITEN, sx, sy + 0.08 * h, h, false, ctx)}<ellipse cx={sx} cy={topp + 3.} rx={0.36 * HOJD[1] * m} ry="7" fill="url(#gatskugga)" /><g transform={format!("translate({sx:.1} {topp:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[1].he_fri(1. - blink(t, &[3.3, 8.6, K_HEL + 0.9, K_HEL + 3.3]), g, &p, ctx)}</g></g>)
    }
    /// fartyget i vattnet med skorstenens mitt på x. Ritas före klippan, som täcker vattenlinjen närmast
    #[allow(clippy::too_many_arguments)]
    fn skeppet<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, h: f64, puff: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z); let hp = h * m; let w = hp * BATBILD.1; if sx + w < 0. || sx - w > 1920. { return Svgr::empty(); } let y = sy + 0.004 * m * (1.25 * t).sin();
        fframes::svgr!(<g><ellipse cx={sx + (0.5 - SKORSTEN[0]) * w} cy={sy + 2.} rx={0.5 * w} ry={0.02 * w} fill="#2F6E8C" opacity="0.3" />{roken(t, sx, y - (1. - SKORSTEN[1]) * hp, hp / 620.)}{rokpuff(t - puff, sx, y - (1. - SKORSTEN[1]) * hp, 1.35 * hp / 620.)}{fartyget(sx, y, hp, true, ctx)}</g>)
    }
    /// kyrkan på sin trappa: på land, med staden bakom vattnet
    fn kyrkbilden<'a>(&self, k: Vec3, x: f64, rita: Svgr<'a>) -> Svgr<'a> { if (-1500. ..3400.).contains(&self.plats(k, x, ZI[1]).0) { rita } else { Svgr::empty() } }
    /// staden på andra sidan vattnet: två husrader på en kaj med synlig kant. Takfoten går in över nästa hus, som i fönstret (FOG i helsingfors.rs)
    fn staden<'a>(&self, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let rad = |(z, hm): (f32, f64), forst: f64, filter: &'static str| -> Vec<Svgr<'a>> { let (x0, y, m) = self.plats(k, forst, z); let h = hm * m; let w = h * HUSRAD_LANGT.1; let steg = w * (1. - 26. / 918.);
            (0..24).map(|i| x0 + steg * i as f64).filter(|x| (-w - 20. ..1940.).contains(x)).filter_map(|x| ctx.get_image(HUSRAD_LANGT.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - h} width={w} height={h} preserveAspectRatio="none" filter={filter} />))).collect() };
        let (y, y1) = (self.plats(k, 0., HUS[1].0).1, self.plats(k, 0., KAJ).1);
        fframes::svgr!(<g>{rad(HUS[0], -3.1, "url(#pdis)")}{rad(HUS[1], -2.8, "none")}<rect x="-20" y={y - 2.} width="1960" height={y1 - y + 3.} fill="#D9D3C8" /><rect x="-20" y={y1} width="1960" height="7" fill="#A9A79F" /></g>)
    }
    /// allt i vattnet i återblicken
    fn vattnet<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let s = |hp: f64| fartyget(0., 0., hp, true, ctx);
        let (rx, ry, rm) = self.plats(k, self.x[3], ZI[3]); let hp = BAT_M[0] * rm; let rok = roken(t, rx, ry + 0.01 * rm - (1. - SKORSTEN[1]) * hp, hp / 620.);
        let skepp = self.sak_ord(3, t, k, BAT_M[0], BATBILD.1, 0., -0.01, s);
        fframes::svgr!(<g>{rok}{skepp}{self.doppingen(t, k, self.x[0], ctx)}{self.uttern(t, k, self.x[2], ctx)}{self.sak_ord(6, t, k, 0.167, BRYGGA_LITEN.1, 0., 0., |hp| bild(BRYGGA_LITEN, 0., 0., hp, false, ctx))}</g>)
    }
    /// kiosken med kafékvinnan, ställd så att fatet på disken hamnar på ordets plats
    fn kiosken<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let x = self.x[4] + (0.5 * 1662. - FAT[0]) * KIOSK_M / 1341.; let (sx, sy, m) = self.plats(k, x, ZI[4]); if !(-900. ..2820.).contains(&sx) { return Svgr::empty(); } let h = KIOSK_M * m;
        fframes::svgr!(<g>{skugga(sx, sy, 0.5 * h * BAGERI_LITEN.1, 0.5)}{bild(BAGERI_LITEN, sx, sy, h, false, ctx)}{i_fonstret_med("he-kiosk", t, sx, sy, h, true, false, ctx)}</g>) }
    /// allt på land i återblicken
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (bx, by, bm) = self.plats(k, self.x[5], ZI[5]); let bh = BASTU_M * bm; let bastu_rok = roken(t, bx + (BASTU_SKORSTEN[0] - 0.5) * bh * BASTUN_LITEN.1, by - (1. - BASTU_SKORSTEN[1]) * bh + 4., bh / 800.);
        let kyrka = self.sak_ord(1, t, k, KYRKA_M, 0.8, 0., 0., |hp| kyrkan(0., 0., hp / 618., true, ctx));
        fframes::svgr!(<g>{self.kyrkbilden(k, self.x[1], kyrka)}{self.sak(t, k, TUVA, self.x[0] - 0.42, Z, 0.05, false, ctx)}{self.sak(t, k, STENAR, self.x[2] + 0.34, Z, 0.045, false, ctx)}
            {self.kiosken(t, k, ctx)}{self.sak_ord(4, t, k, FAT[2] * KIOSK_M / 1341. / PIROGEN_LITEN.1, PIROGEN_LITEN.1, 0., (1341. - FAT[1]) * KIOSK_M / 1341., |hp| bild(PIROGEN_LITEN, 0., 0., hp, false, ctx))}
            {bastu_rok}{self.sak_ord(5, t, k, BASTU_M, BASTUN_LITEN.1, 0.5, 0., |hp| bild(BASTUN_LITEN, 0., 0., hp, false, ctx))}{self.sak(t, k, TUVA, self.x[5] + 0.27, Z + 0.02, 0.05, false, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-helsingfors.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-helsingfors.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-helsingfors.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-helsingfors.txt"), rader.join("\n") + "\n").expect("lage-slut-helsingfors.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}

impl Video for SlutHelsingfors {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64 + 1e-4;   // avrundas annars nedåt på klippen
        let k = self.kamera(t); let xb = buss_x(t); let (hopp, nos) = gung(t); let xs = buss_x(SLUT);
        let buss = self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx);
        let c = self.ute.nalle_px(k, xb as f32);
        let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]);
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        let (nx, ky, m) = self.plats(k, 0., KANT_Z); let klippan = marken(-1300., 3300., ky, (1120. - ky).max(120.), 960. - nx, ctx); let _ = m;
        let i_vattnet = if hel(t) { fframes::svgr!(<g>{self.doppingen(t, k, xs + VID[0], ctx)}{self.uttern(t, k, xs + VID[1], ctx)}</g>) } else if t < K_NARA { self.vattnet(t, k, ctx) } else { Svgr::empty() };
        let pa_land = if hel(t) { let (sx, sy, m) = self.plats(k, xs + VID[2], ZI[1]); self.kyrkbilden(k, xs + VID[2], kyrkan(sx, sy, KYRKA_M * m / 618., true, ctx)) } else if t < K_NARA { self.vagen(t, k, ctx) } else { Svgr::empty() };
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {himmel_hav(t, self.hor(k), kam_x(t) * 240. + BG_FAS, ctx)}
            <g filter="url(#boil-slut)">{self.staden(k, ctx)}{self.skeppet(t, k, xs + VID[3], BAT_Z, BAT_M[1], T_NICK + 0.1, ctx)}{i_vattnet}{klippan}{pa_land}</g>
            {buss}
            {iris}
        </svg>)
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    /// det som ligger i vattnet står bakom klippans kant och nedanför horisonten, det som står på land framför kanten (Sanna 27/12, 127: inget hus flyter)
    #[test]
    fn slut_he_land_och_vatten() { let f = SlutHelsingfors::new(); for t in [ORD[0], ORD[3], K_HEL + 0.1] { let k = f.kamera(t); let y = |z| f.plats(k, 0., z).1; let kant = y(KANT_Z); eprintln!("hor {:.0} fartyg {:.0} vatten {:.0} kant {kant:.0} kyrka {:.0}", f.hor(k), y(BAT_Z), y(VAT_Z), y(ZI[1])); assert!(f.hor(k) < y(BAT_Z) && y(VAT_Z) < kant && y(ZI[1]) > kant + 8.); } }
}
