//! 136 Bussen till Oslo, slutet (STOPP=slut-oslo): återblicken, framme vid hoppbacken och hej då, utsidan i skymningen. Samma kamera, buss och takt som slut_kapstaden.rs.
//! Skymningen från stopp 4 ligger över himlen, fjorden, snön och backen, svagare över djuren och sakerna, och inte alls över bussen. Tiderna skrivs av TIDER=<mapp> till slut-oslo.json. Replikernas längder: oslo_rader.rs.
use crate::{blink, bump, gulkrita, kopenhamn::{bild, kvinnan}, mjuk, oslo::{andra_sidan, backe, burrar, fjorden, lampor, skeppet, skogsranden, skymning, vila, Djur, BG_FAS, DOMHERREN, RADJURET}, oslo_matt::*, oslo_rader::*, paris::{defs, skugga, slag, stall}, paris_matt::Bild, stockholm_matt::KIOSK, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// domherren, skeppet, rådjuret, hoppbacken, våfflan, tröjan, skidorna: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen stannar strax efter fågelbordet, med hoppbacken bakom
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
const K_NALLE: f64 = T_NICK + 1.7;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + R61 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m), som slut_paris.rs ----
const Z: f32 = -0.22;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1330., 1240., 1330., 1210., 1190., 1195., 1160.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 780.;
/// så långt bort börjar skogen
const KANT_Z: f32 = -0.75;
/// riggarnas höjd (m, hela 1000-riggen): domherren, rådjuret. Bussen är 0,22 m hög
const HOJD: [f64; 2] = [0.17, 0.33];
/// staketet domherren sitter på (m)
const STAKET_M: f64 = 0.10;
const LINA: [f64; 2] = [0.29, 0.40]; const TROJA_M: [f64; 2] = [0.30, 0.09]; const NYPA: f64 = 0.075;   // tröjan på torklinan: halva linan och dess höjd, tröjans höjd och luften under den, nypornas plats (m)
/// kiosken med kafékvinnan och våfflorna på disken (Sanna 28/12: "place waffles in kiosk with cafekvinna"): 129:s kiosk och 126:s kvinna. Höjden (m), och i kioskens px (490 × 520): fönstret (vänster, topp, höger, disken), kvinnan (vänster, topp, skala), fatet (mitten, foten, höjden)
const KIOSK_M: f64 = 0.50; const RUTA: [f64; 4] = [104., 238., 386., 372.]; const HON: [f64; 3] = [222., 243., 0.145]; const FATET: [f64; 3] = [178., 389., 92.];
/// skeppets skrov i återblicken och när vi säger hej då (bildens px), och hur långt ut skeppet ligger (z)
const SKEPP: [f64; 2] = [560., 430.]; const SKEPP_Z: f32 = -0.9;
/// backen i återblicken: z och bredd (m), på snön bakom vägen. När bussen är framme ligger den längre bort: z och bredd
const BACKE_ORD: (f32, f64) = (Z - 0.48, 1.16);
const BACKE_BORTA: (f32, f64) = (-2.6, 2.45);
/// hejdå-bilden: x från bussen (m): domherrens staket, rådjuret, backen. Skeppets x i bild
const VID: [f64; 3] = [0.40, 0.80, 0.66]; const VID_SKEPP: f64 = 270.;

/// så mycket av himlen ligger ovanför bilden: vattenlinjen hamnar på y ≈ 686, minst 45 px bakom allt som står på sanden (testet räknar)
const UPP: f64 = 250.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutOslo { ute: VagenIn, djur: [StoppFilm; 2], x: [f64; 7] }

impl SlutOslo {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - match i { 1 => SKEPP_Z, 3 => BACKE_ORD.0, _ => Z }) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutOslo { x, djur: [ny("domherreliten", DOMHERREN), ny("radjurliten", RADJURET)], ute }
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
    /// vattenlinjen i bild
    fn stranden(&self, k: Vec3) -> f64 { let (s, dy) = self.vy(k); (STRAND / 923. * 1262. - UPP - 540.) * s + 540. + dy }
    /// här börjar skogen: mellan skeppet och rådjuret i återblicken. När alla säger hej då ligger fjorden med skeppet till vänster och skogen med backen till höger
    fn kanten(&self, t: f64, k: Vec3) -> f64 { if (K_HEL..K_NALLE).contains(&t) { 610. } else { self.plats(k, 0.5 * (self.x[1] + self.x[2]) - 0.02, KANT_Z).0 } }
    /// skogsdungen där skogen börjar: gömmer kanten
    fn dungen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let x = self.kanten(t, k); if !(-700. ..2600.).contains(&x) { return Svgr::empty(); } let y = self.stranden(k) + 26.;
        let r: Vec<Svgr<'a>> = [(-150., 230., false, 0.), (-20., 330., true, 5.), (150., 380., false, 0.), (320., 270., true, 6.)].iter().map(|&(dx, h, v, ned)| stall(t, SKOG, x + dx, y + ned, h, v, 0., ctx)).collect(); fframes::svgr!(<g>{r}</g>) }
    /// himlen, fjorden och snön som i vägen in
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (s, dy) = self.vy(k); let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b); let y = |v: f64| v / 923. * 1262. - UPP; let ned = 1262. - UPP;
        let plattor: Vec<Svgr<'a>> = ctx.get_image("oslo.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y={-UPP} href={im.href()} width={b + 5.} height="1262" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}><linearGradient id="oslut" gradientUnits="userSpaceOnUse" x1="0" y1={ned - 170.} x2="0" y2={ned - 20.}><stop offset="0" stop-color={SNO_N} stop-opacity="0" /><stop offset="1" stop-color={SNO_N} /></linearGradient>
            {plattor}<rect x="-200" y={ned - 170.} width="2320" height="420" fill="url(#oslut)" />{fjorden(t, kam_x(t) * 300., y(HORISONT), y(STRAND), 1920.)}{if t < T_BROMS { andra_sidan(1500. - 300. * (kam_x(t) - kam_x(ORD[1])), y(HORISONT), 1.4, ctx) } else { andra_sidan(250., y(HORISONT), 1.2, ctx) }}<g transform={format!("translate(0 {:.2})", -UPP)}>{skogsranden("slutskog", bx, self.kanten(t, k), b, 1262., 1920., ctx)}</g></g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// saken med gul kritkontur på sitt ord, `lyft` m över marken. `bild` ritar den med foten i (0, 0) och höjden 1 × hp px
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, bh: f64, sk: f64, lyft: f64, bild: impl Fn(f64) -> Svgr<'a>) -> Svgr<'a> {
        let (sx, mark, m) = self.plats(k, self.x[i], Z); let sy = mark - lyft * m; let (hp, w) = (h * m, h * m * bh);
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = || fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{bild(hp)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("oslo-ord{i}"), vec![b()], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{if sk > 0. { fframes::svgr!(<g>{slag(sx, sy - 2., [0.4, 0.13], bild(hp))}{skugga(sx, sy, sk * w, 1.)}</g>) } else { Svgr::empty() }}{kontur}{b()}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild. i: 0 domherren, 1 rådjuret
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= K_HEL); let s = m * HOJD[i] / 1000.; let ord = ORD[2 * i];
        let mut p = vila([Djur::Domherre, Djur::Radjur][i], t + f); p.kring = st.fot; let mut b = 0.;
        // domherren burrar upp sig igen, rådjuret vickar på öronen och nickar
        if i == 0 { b = if hel { fonster3(t, T_NICK - 0.1, 2.4) } else { fonster3(t, ord + 0.1, 1.9) }; burrar(&mut p, b); }
        else { let v = if hel { fonster3(t, T_NICK - 0.3, 1.3) } else { fonster3(t, ord + 0.05, 1.3) }; p.v.push(("ora", 11. * v * (TAU * 1.8 * t).sin())); p.v.push(("ora-bort", -9. * v * (TAU * 1.8 * t + 0.8).sin())); p.v.push(("huvud", -9. * if hel { fonster3(t, T_NICK, 0.9) } else { 0. })); }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ord - 0.25, 0.45) };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let g = if hel { [-1., 12.] } else { gul(2 * i, t, s) };
        fframes::svgr!(<g>{if i == 1 { skugga(x, y, 0.07 * m, 1.) } else { Svgr::empty() }}<g transform={format!("translate({x:.1} {y:.1}) scale({:.4}) translate({} {})", s * skala, -st.fot[0], -st.fot[1])}>{self.djur[i].os_fri(1. - blink(t, &blinkar), g, &p, b, "", ctx)}</g></g>)
    }
    /// domherren på ett staket med snö. x: staketets mitt
    fn domherren<'a>(&self, t: f64, k: Vec3, x: f64, z: f32, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); fframes::svgr!(<g>{self.sak(t, k, STAKET, x - 0.93 * STAKET_M * STAKET.1, z, STAKET_M, false, ctx)}{self.sak(t, k, STAKET, x, z, STAKET_M, false, ctx)}{self.djuret(0, t, sx, sy - STAKET_M * STAKET_YTA * m, m, ctx)}</g>) }
    /// tröjans torklina: två stolpar i snön och en lina som hänger lite. Ett mått för båda: linans höjd vid x från mitten (m)
    fn lina_y(x: f64) -> f64 { LINA[1] - 0.022 * (1. - (x / LINA[0]).powi(2)) }
    fn linan<'a>(&self, t: f64, k: Vec3) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, self.x[5], Z - 0.01); if !(-0.5 * m..1920. + 0.5 * m).contains(&sx) { return Svgr::empty(); } let _ = t;
        let stolpe = |v: f64| { let (x, b, h) = (sx + v * LINA[0] * m, 0.02 * m, (LINA[1] + 0.03) * m); fframes::svgr!(<g>{skugga(x, sy, 0.05 * m, 1.)}<rect x={x - b / 2.} y={sy - h} width={b} height={h + 2.} rx={0.25 * b} fill="#9A6A42" /><rect x={x + 0.08 * b} y={sy - h} width={0.42 * b} height={h + 2.} rx={0.2 * b} fill="#855A37" />
            <ellipse cx={x} cy={sy - h} rx={0.95 * b} ry={0.55 * b} fill="#F4FAFE" /><ellipse cx={x} cy={sy + 0.1 * b} rx={1.7 * b} ry={0.5 * b} fill="#F4FAFE" /></g>) };
        fframes::svgr!(<g>{stolpe(-1.)}{stolpe(1.)}<path d={format!("M{:.1} {:.1} Q{sx:.1} {:.1} {:.1} {:.1}", sx - LINA[0] * m, sy - LINA[1] * m, sy - (LINA[1] - 0.044) * m, sx + LINA[0] * m, sy - LINA[1] * m)} fill="none" stroke="#F3E7CF" stroke-width={0.0075 * m} stroke-linecap="round" /></g>)
    }
    /// klädnyporna framför tröjan, på axlarna
    fn nyporna<'a>(&self, t: f64, k: Vec3) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, self.x[5], Z); if !(-0.5 * m..1920. + 0.5 * m).contains(&sx) { return Svgr::empty(); } let _ = t;
        let r: Vec<Svgr<'a>> = [-NYPA, NYPA].iter().map(|&v| { let (x, y, b, h) = (sx + v * m, sy - Self::lina_y(v) * m, 0.013 * m, 0.042 * m); fframes::svgr!(<g><rect x={x - b / 2.} y={y - 0.35 * h} width={b} height={h} rx={0.3 * b} fill="#F2B84B" /><rect x={x + 0.05 * b} y={y - 0.35 * h} width={0.4 * b} height={h} rx={0.2 * b} fill="#D99A33" /></g>) }).collect(); fframes::svgr!(<g>{r}</g>)
    }
    /// kiosken med snö på taket, ställd så att fatet på disken hamnar på ordets plats
    fn kiosken<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, self.x[4] + (245. - FATET[0]) * KIOSK_M / 520., Z - 0.02); let h = KIOSK_M * m; if !(-h..1920. + h).contains(&sx) { return Svgr::empty(); }
        let (fx, fy) = (FATET[0], FATET[1] - 3.);
        fframes::svgr!(<g>{skugga(sx, sy - 1., 0.42 * h, 1.)}{bild(KIOSK, sx, sy, h, false, ctx)}<g transform={format!("translate({:.2} {:.2}) scale({:.5})", sx - 0.5 * h * KIOSK.1, sy - h, h / 520.)}>{kvinnan("os-kiosk", t, RUTA, HON, true, ctx)}
            <path d="M245 20 C232 20 224 30 214 40 L62 138 C46 149 52 166 70 164 C86 162 92 150 108 152 C126 155 130 172 150 170 C170 168 172 146 192 148 C214 150 214 174 240 173 C264 172 264 149 286 149 C306 149 308 168 328 167 C348 166 350 148 368 149 C386 150 394 165 414 163 C432 161 440 148 426 138 L276 40 C266 30 258 20 245 20 Z" fill="#CFE0EE" />
            <path d="M245 18 C232 18 224 28 214 38 L62 134 C46 145 54 157 70 154 C86 151 92 141 108 143 C126 146 130 161 150 159 C170 157 172 137 192 139 C214 141 214 164 240 163 C264 162 264 140 286 140 C306 140 308 158 328 157 C348 156 350 139 368 140 C386 141 394 155 414 153 C432 151 440 144 426 134 L276 38 C266 28 258 18 245 18 Z" fill="#F4FAFE" />
            <ellipse cx={fx} cy={fy} rx="58" ry="5" fill="#7A4A18" opacity="0.35" /></g></g>)
    }
    /// skeppet på fjorden, med sin gula kontur på ordet
    fn skeppet<'a>(&self, id: &str, t: f64, k: Vec3, x: f64, w: f64, ord: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-w..1920. + w).contains(&x) { return Svgr::empty(); } let y = self.stranden(k) - 34.; let w = w * if ord { 1. + 0.05 * bump(t, ORD[1] - 0.25, 0.45) } else { 1. }; let [g, r] = gul(1, t, 1.);
        let kontur = if ord && g > 0. && t < T_TUT { gulkrita::kontur("oslo-ord1", vec![skeppet("sg-ord", t, x, y, w, 1., true, ctx)], g, r, [x, y - 0.3 * w], [x - 0.58 * w, y - 0.7 * w, 1.16 * w, 0.78 * w]) } else { Svgr::empty() };
        fframes::svgr!(<g>{kontur}{skeppet(id, t, x, y, w, 1., true, ctx)}</g>)
    }
    /// backen med foten på (x, y) i bild, och lamporna ovanpå skymningen: (backen, lamporna)
    fn backen_ord<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> (Svgr<'a>, Svgr<'a>) {
        let (z, b) = BACKE_ORD; let (sx, sy, m) = self.plats(k, self.x[3], z); let w = b * m; if sx + w < -100. || sx - w > 2020. { return (Svgr::empty(), Svgr::empty()); }
        let w = w * (1. + 0.04 * bump(t, ORD[3] - 0.25, 0.45)); let h = w / BACKE.1; let [g, r] = gul(3, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur("oslo-ord3", vec![backe(sx, sy, w, true, ctx)], g, r, [sx, sy - h / 2.], [sx - 0.55 * w, sy - 1.05 * h, 1.1 * w, 1.1 * h]) } else { Svgr::empty() };
        (backe(sx, sy, w, true, ctx), fframes::svgr!(<g>{kontur}{if g > 0. { backe(sx, sy, w, true, ctx) } else { Svgr::empty() }}{bild(DRIVA_LAG, sx - 0.2 * w, sy + 16., 38., false, ctx)}{bild(DRIVA_LAG, sx + 0.26 * w, sy + 15., 36., true, ctx)}{lampor("ol", 99., sx, sy, w)}</g>))
    }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, h: f64| self.sak(t, k, b, self.x[i] + dx, Z - 0.05, h, false, ctx);
        let bild = |(fil, bh): Bild, hp: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-hp * bh / 2.} y={-hp} width={hp * bh} height={hp} preserveAspectRatio="none" />)).into() };
        let (hx, hy, hm) = self.plats(k, self.x[2], Z); let (sx, _, _) = self.plats(k, self.x[1], SKEPP_Z);
        fframes::svgr!(<g>{self.skeppet("sk-ord", t, k, sx, SKEPP[0], true, ctx)}
            {runt(LYKTA, 0, 0.27, 0.27)}{runt(GRAN3, 0, 0.42, 0.20)}{self.domherren(t, k, self.x[0], Z, ctx)}
            {runt(GRAN1, 2, 0.36, 0.52)}{runt(GRAN2, 2, -0.36, 0.40)}{runt(BUSKE, 2, -0.30, 0.06)}{self.djuret(1, t, hx, hy, hm, ctx)}
            {self.kiosken(t, k, ctx)}{self.sak_ord(4, t, k, FATET[2] * KIOSK_M / 520., FAT_VAFFLOR.1, 0., (520. - FATET[1]) * KIOSK_M / 520., |hp| bild(FAT_VAFFLOR, hp))}
            {self.linan(t, k)}{self.sak_ord(5, t, k, TROJA_M[0], TROJAN_LITEN.1, 0., TROJA_M[1], |hp| bild(TROJAN_LITEN, hp))}{self.nyporna(t, k)}
            {self.sak_ord(6, t, k, 0.32, SKIDORNA_LITEN.1, 0., 0.016, |hp| bild(SKIDORNA_LITEN, hp))}{self.sak(t, k, DRIVA_LAG, self.x[6], Z + 0.01, 0.062, false, ctx)}{runt(BUSKE, 6, 0.3, 0.06)}</g>)
    }
    /// framme: hoppbacken bakom bussen, och i hejdå-bilden djuren och skeppet. (backen, det som ligger ovanpå skymningen)
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> (Svgr<'a>, Svgr<'a>) {
        let xb = buss_x(SLUT); let (z, b) = BACKE_BORTA; let (sx, _, m) = self.plats(k, xb + VID[2], z); let w = b * m;
        // foten står på snön innanför vattenlinjen, bakom en rad granar: inget får se ut att flyta på vattnet (Sanna 27/12, 127)
        let (backen, ljusen) = if sx - w / 2. > 1960. { (Svgr::empty(), Svgr::empty()) } else { let fot = self.stranden(k) + 0.02 * w; let sh = 0.13 * w; let sw = sh * SKOG_LITEN.1;
            (fframes::svgr!(<g>{backe(sx, fot, w, true, ctx)}{skugga(sx, fot + 2., 0.46 * w, 0.6)}{bild(DRIVA_LAG, sx - 0.1 * w, fot + 0.02 * w, 0.045 * w, false, ctx)}{bild(SKOG_LITEN, sx + 0.52 * w + 0.4 * sw, fot + 0.02 * w, sh, false, ctx)}{bild(SKOG_LITEN, sx - 0.52 * w - 0.2 * sw, fot + 0.016 * w, 0.86 * sh, true, ctx)}</g>), lampor("fl", 99., sx, fot, w)) };
        if !(K_HEL..K_NALLE).contains(&t) { return (backen, ljusen); }
        let (hx, hy, hm) = self.plats(k, xb + VID[1], Z + 0.1);
        (backen, fframes::svgr!(<g>{ljusen}{self.skeppet("sk-hej", t, k, VID_SKEPP + 6. * (t - K_HEL), SKEPP[1], false, ctx)}{self.sak(t, k, HARE_STAR, xb + 0.965, Z + 0.10, 0.155 * (1. + 0.05 * bump(t, T_NICK, 0.5)), false, ctx)}{self.djuret(1, t, hx, hy, hm, ctx)}{self.domherren(t, k, xb + VID[0], Z + 0.42, ctx)}</g>))
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-oslo.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R48), ("ord_l", R55)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-oslo.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-oslo.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-oslo.txt"), rader.join("\n") + "\n").expect("lage-slut-oslo.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutOslo {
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
        let (backen, framme) = (if t < K_HEL { self.backen_ord(t, k, ctx) } else { (Svgr::empty(), Svgr::empty()) }, self.framme(t, k, ctx));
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
            <g filter="url(#boil-slut)">{self.dungen(t, k, ctx)}{backen.0}{framme.0}</g>{skymning("slsk", 1., -20., 1960., 1080., self.stranden(k) - 90.)}
            <g filter="url(#boil-slut)">{backen.1}{framme.1}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}</g>{skymning("slsk2", 0.28, -20., 1960., 1080., self.stranden(k) - 90.)}
            {buss}
            {iris}
        </svg>)
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    /// inget står i vattnet (Sanna 27/12, 127): foten längst bak i varje kamera ligger på snön
    #[test]
    fn slut_os_pa_snon() { let f = SlutOslo::new(); for (t, z) in [(ORD[3], BACKE_ORD.0), (ORD[0], Z - 0.05), (K_HEL + 0.1, Z)] { let k = f.kamera(t); let (fot, vatten) = (f.plats(k, 0., z).1, f.stranden(k)); eprintln!("fot {fot:.0} vatten {vatten:.0}"); assert!(fot > vatten + 20.); } }
}
