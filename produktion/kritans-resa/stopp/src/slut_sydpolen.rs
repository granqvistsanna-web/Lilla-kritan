//! 119 Bussen till Sydpolen, slutet (STOPP=slut-sydpolen): återblicken, framme vid stolpen på Sydpolen och hej då, utsidan. Samma kamera, buss och takt som slut_polen.rs.
//! Tiderna skrivs av TIDER=<mapp> till slut-sydpolen.json. Replikernas längder: sydpolen_rader.rs.
use crate::{blink, bump, gulkrita, mjuk, paris::{defs, skugga, stall, Pose}, paris_matt::Bild, sydpolen::*, sydpolen_matt::*, sydpolen_rader::*, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// albatrossen, sjöelefanten, späckhuggaren, pingvinerna, huset på ben, den röda båten, stolpen: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.31;
/// bussen bromsar redan före "Och stolpen", så att den rullar sakta fram till stolpen medan ordet sägs och stannar vid den (Sanna 30/12: stolpen i stället för isgrottan)
const T_BROMS: f64 = ORD[6] - 0.3;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.1;
const T_TACK: f64 = T_FRAMME + R58 + 0.6;
const T_TUT: f64 = T_TACK + R59 + 0.2;
const K_NARA: f64 = T_TUT + 1.6;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + R60 + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + R61 + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + R62 + 0.15;
/// 0,01 s före bildrutan (35,39 s): mitt på rutan (35,400 s) fick nallens tabell helbildens storlek i en ruta
const K_NALLE: f64 = T_NICK + 1.69;
const T_HEJDA: f64 = K_NALLE + 0.51;
const T_IRIS: f64 = T_HEJDA + R63 + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m), som slut_paris.rs ----
const Z: f32 = -0.45;
/// huset på ben står långt bort, stolpen står där bussen stannar. Vikarna (späckhuggarens och båtens) ligger en bit bakom vägen, så att hela iskanten syns
/// ovanför bussens hjul och bussen aldrig kör över vattnet (inget går genom något)
fn ord_z(i: usize) -> f32 { match i { 2 | 5 => VIK_Z, 4 => -1.05, 6 => STOLPEN.0, _ => Z } }
const VIK_Z: f32 = -0.85;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: [f64; 7] = [1230., 1230., 1230., 1300., 1250., 1060., 1240.];
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 560.;
/// riggarnas höjd (m, hela 1000-riggen): albatrossen, sjöelefanten, späckhuggaren, pingvinen. Bussen är 0,22 m hög
const HOJD: [f64; 4] = [0.25, 0.32, 0.27, 0.215];
const FOT: [Djur; 4] = [Djur::Albatross, Djur::Sjoelefant, Djur::Spackhuggare, Djur::Pingvin];
/// pingvinernas plats på iskanten (m från mitten) och storlek, iskantens höjd
const PING: [(f64, f64); 3] = [(-0.15, 1.), (0.02, 0.91), (0.155, 0.62)]; const KANT_M: f64 = 0.095;
/// huset på ben och den röda båten: höjden (m). Båten ligger i en vik som är VIKEN m bred och sjunker SJUNKER av sin höjd under ytan
const HUS_M: f64 = 0.40; const BAT_M: f64 = 0.20; const VIKEN: f64 = 0.72; const SJUNKER: f64 = 0.1;
/// stolpen där bussen stannar: z, höjden (m), x från bussen. Samma stolpe poppar på sitt ord
const STOLPEN: (f32, f64, f64) = (-0.62, 0.42, 0.60);
/// hejdå-bilden, x från bussen (m) och z: de tre pingvinerna med den minsta i mitten, albatrossen, sjöelefanten, viken med späckhuggaren. Stolpen står mellan pingvinerna och albatrossen
const VID: [(f64, f32); 6] = [(0.30, -0.40), (0.52, -0.40), (0.41, -0.36), (0.76, -0.47), (1.03, -0.50), (1.52, -0.75)];

/// så mycket av himlen ligger ovanför bilden
const UPP: f64 = 250.;

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutSydpolen { ute: VagenIn, djur: [StoppFilm; 4], x: [f64; 7] }

impl SlutSydpolen {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| if i == 6 { buss_x(SLUT) + STOLPEN.2 } else { kam_x(ORD[i]) + (ORD_X[i] - 960.) * (K0[2] - ord_z(i)) as f64 / f });
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutSydpolen { x, djur: [ny("albatrossliten", ALBATROSSEN), ny("sjoelefantliten", SJOELEFANTEN), ny("spackhuggareliten", SPACKHUGGAREN), ny("pingvinliten", PINGVINERNA)], ute }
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
    /// himlen, isbergen längst bort och snön som i vägen in
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (s, dy) = self.vy(k); let b = 2160.; let bx = (kam_x(t) * 300. + BG_FAS * b / 1640.).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("sydpolen.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<image transform={format!("translate({x:.1} 0) scale({sx} 1)")} y={-UPP} href={im.href()} width={b + 5.} height="1262" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g><g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}><rect x="-200" y={1262. - UPP - 10.} width="2320" height="420" fill="#DCEBF2" />{plattor}</g></g>)
    }
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, b: Bild, x: f64, z: f32, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); stall(t, b, sx, sy, h * m, vand, 0., ctx) }
    /// huset eller stolpen med gul kritkontur på sitt ord. Konturen ritas runt saken utan mark (ren), så att den inte går runt skuggan och snön vid foten
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, i: usize, t: f64, k: Vec3, h: f64, ren: Bild, stor: Bild, liten: Bild, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, self.x[i], ord_z(i)); let hp = h * m; let w = hp * ren.1; if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45); let b = |b: Bild| fframes::svgr!(<g transform={format!("translate({sx:.1} {sy:.1}) scale({s:.4})")}>{crate::kopenhamn::bild(b, 0., 0., hp, false, ctx)}</g>);
        let [g, r] = gul(i, t, 1.);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur(&format!("sydpolen-ord{i}"), vec![b(ren)], g, r, [sx, sy - hp / 2.], [sx - w / 2. - 30., sy - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{kontur}{b(if hp > 1.2 * 220. { stor } else { liten })}</g>)
    }
    /// den röda båten i sin vik: guppar lugnt, ligger en bit ner i vattnet, med ringar bakom och framför
    fn baten<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (x, y, m) = self.plats(k, self.x[5], VIK_Z); let hp = BAT_M * m; let w = hp * BAT.1; if x + 0.6 * VIKEN * m < -100. || x - 0.6 * VIKEN * m > 2020. { return Svgr::empty(); }
        let s = 1. + 0.05 * bump(t, ORD[5] - 0.25, 0.45); let (v, dy) = (1.3 * (TAU * t / 3.4).sin(), 0.012 * hp * (TAU * t / 2.6).sin());
        let b = || fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) rotate({v:.2}) scale({s:.4})", y + SJUNKER * hp + dy)}>{crate::kopenhamn::bild(BAT, 0., 0., hp, false, ctx)}</g>); let [g, r] = gul(5, t, 1.);
        let yta = || fframes::svgr!(<clipPath id="slut-baten"><rect x={x - w} y={y - 2. * hp} width={2. * w} height={2. * hp} /></clipPath>);
        let kontur = if g > 0. && t < T_TUT { gulkrita::kontur("sydpolen-ord5", vec![fframes::svgr!(<g clip-path="url(#slut-baten)">{b()}</g>)], g, r, [x, y - hp / 2.], [x - w / 2. - 30., y - hp - 30., w + 60., hp + 60.]) } else { Svgr::empty() };
        let ring = |fram: bool| ringar(if fram { "slut-brf" } else { "slut-brb" }, t, x, y, 0.56 * w, 0.8, fram);
        fframes::svgr!(<g>{self.vik(k, self.x[5], VIK_Z, VIKEN, ctx)}{yta()}{ring(false)}{kontur}<g clip-path="url(#slut-baten)">{b()}</g>{ring(true)}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild, m px per meter. i: 0 albatrossen, 1 sjöelefanten, 2 späckhuggaren (y = vattenytan), 3 pingvinen. st: storlek, ord: när det sägs, hej: när det nickar i hejdå-bilden
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, n: usize, t: f64, [x, y, m]: [f64; 3], st: f64, ord: f64, hej: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-500. ..2420.).contains(&x) { return Svgr::empty(); } let s0 = &self.djur[i].stopp; let (f, hel) = (i as f64 * 0.7 + n as f64 * 0.4, t >= K_HEL); let s = m * HOJD[i] * st / 1000.;
        let mut p: Pose = vila(FOT[i], t + f); p.kring = s0.fot; let nick = fonster3(t, if hel { hej } else { ord + 0.05 }, 1.); let mut e = Eget::default();
        match i { 0 => p.v.push(("huvud", -8. * nick)), 1 => { p.v.push(("huvud", 7. * nick)); e.gap = if hel { 0. } else { nick }; } 2 => { p.hel = 58. - 8. * nick; p.v.push(("fena", 10.)); p.v.push(("fena-bort", 14.)); } _ => p.v.push(("huvud", -11. * nick)) }
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ord - 0.25, 0.45) }; let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f]; let g = if hel { [-1., 12.] } else { [1.5 * (t - ord + 0.25), 12. / s] };
        let docka = |dy: f64| fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({:.4}) translate({} {})", y + dy, s * skala, -s0.fot[0], -s0.fot[1])}>{self.djur[i].sy_fri(1. - blink(t, &blinkar), g, &p, e, &format!("{n}"), ctx)}</g>);
        if i == 2 { let b = 260. * s; let vag = (0..=20).map(|j| { let a = x - 900. * s + 90. * s * j as f64; format!("{}{a:.1} {:.1}", if j == 0 { "" } else { " L" }, y + 5. * s * (a / (75. * s) + 1.7 * t).sin()) }).collect::<String>();
            return fframes::svgr!(<g><clipPath id={format!("slut-ytan{n}")}><path d={format!("M{vag} L{:.1} -900 L{:.1} -900 Z", x + 900. * s, x - 900. * s)} /></clipPath>{ringar(&format!("slut-rb{n}"), t, x - 60. * s, y + 3., 0.7 * b, 0.9, false)}<g clip-path={format!("url(#slut-ytan{n})")}>{docka(30. * s + 5. * s * (TAU * t / 3.2).sin())}</g>{ringar(&format!("slut-rf{n}"), t, x - 60. * s, y + 3., 0.7 * b, 0.9, true)}</g>); }
        fframes::svgr!(<g>{skugga(x, y, [160., 430., 0., 150.][i] * s, 1.)}{docka(0.)}</g>)
    }
    /// en vik i isen: mitten på marken, bredden (m)
    fn vik<'a>(&self, k: Vec3, x: f64, z: f32, b: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (sx, sy, m) = self.plats(k, x, z); let w = b * m; let h = w / VIK.1; let v = if w > 560. { VIK } else { VIK_LITEN };
        fframes::svgr!(<g><ellipse cx={sx} cy={sy} rx={0.515 * w} ry={0.56 * h} fill="#A9D3EE" />{crate::kopenhamn::bild(v, sx, sy + h / 2., h, false, ctx)}</g>) }
    /// återblickens djur och saker
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let runt = |b: Bild, i: usize, dx: f64, dz: f32, h: f64| self.sak(t, k, b, self.x[i] + dx, ord_z(i) + dz, h, false, ctx);
        let pa = |i: usize| { let (x, y, m) = self.plats(k, self.x[i], ord_z(i)); [x, y, m] }; let ps = pa(3); let kant = pa(3);
        let ping: Vec<Svgr<'a>> = PING.iter().enumerate().rev().map(|(n, &(dx, st))| self.djuret(3, n, t, [ps[0] + dx * ps[2], ps[1] - 0.72 * KANT_M * ps[2], ps[2]], st, ORD[3], 0., ctx)).collect();
        // längst bort först: huset och blocket bredvid det, sedan kullarna
        fframes::svgr!(<g>{self.sak_ord(4, t, k, HUS_M, HUS_REN, HUS, HUS_LITEN, ctx)}{runt(BLOCK_1_LITEN, 4, -0.5, 0.02, 0.12)}{runt(HOG_LITEN, 1, 0.42, -0.2, 0.10)}{runt(HOG_LITEN, 5, -0.95, 0.15, 0.09)}
            {runt(BLOCK_2, 0, 0.25, -0.1, 0.17)}{self.djuret(0, 0, t, pa(0), 1., ORD[0], 0., ctx)}{self.djuret(1, 0, t, pa(1), 1., ORD[1], 0., ctx)}{runt(DRIVA_LAG_LITEN, 1, 0.13, 0.03, 0.07)}
            {self.vik(k, self.x[2], VIK_Z, VIKEN, ctx)}{self.djuret(2, 0, t, pa(2), 1., ORD[2], 0., ctx)}
            {crate::kopenhamn::bild(ISKANT, kant[0], kant[1], KANT_M * kant[2], false, ctx)}{ping}
            {self.baten(t, k, ctx)}</g>)
    }
    /// framme: stolpen på Sydpolen, som poppar med gul kontur på sitt ord, och i hejdå-bilden alla djuren
    fn framme<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT); let stolpe = self.sak_ord(6, t, k, STOLPEN.1, STOLPE_REN, STOLPE, STOLPE_LITEN, ctx); let hog = |dx: f64, z: f32, h: f64| self.sak(t, k, HOG, xb + dx, z, h, false, ctx);
        if !(K_HEL..K_NALLE).contains(&t) { return fframes::svgr!(<g>{hog(1.35, -1.2, 0.16)}{stolpe}</g>); }
        let pa = |i: usize| { let (x, y, m) = self.plats(k, xb + VID[i].0, VID[i].1); [x, y, m] };
        fframes::svgr!(<g>{hog(-0.70, -0.9, 0.13)}{stolpe}{self.vik(k, xb + VID[5].0, VID[5].1, 0.50, ctx)}{self.djuret(2, 0, t, pa(5), 1., 0., T_NICK + 0.2, ctx)}{self.djuret(1, 0, t, pa(4), 1., 0., T_NICK + 0.1, ctx)}{self.djuret(0, 0, t, pa(3), 1., 0., T_NICK, ctx)}
            {self.djuret(3, 0, t, pa(0), 1., 0., T_NICK, ctx)}{self.djuret(3, 1, t, pa(1), 0.91, 0., T_NICK + 0.15, ctx)}{self.djuret(3, 2, t, pa(2), 0.62, 0., T_NICK + 0.4, ctx)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-sydpolen.py) och ljudet
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", R50), ("ord_l", R57)];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-sydpolen.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-sydpolen.json");
        // nallens läge per bildruta: tid, huvudets mitt, höjd och lutning
        let f = self.ute.f as f64; let n = (SLUT * 30.).ceil() as usize + 2;
        let rader: Vec<String> = (0..n).map(|j| { let t = j as f64 / 30.; let (k, xb, (hopp, nos)) = (self.kamera(t), buss_x(t), gung(t));
            let d = k.z as f64 - 0.02; let q = self.ute.nalle_px(k, xb as f32);
            let (lx, ly) = ((q[0] - 960.) * d / f + k.x as f64 - xb, (540. - q[1]) * d / f + k.y as f64);   // i bussens mått, vridet kring dess mitt på marken
            let (x, y) = (xb + lx * nos.cos() - ly * nos.sin(), hopp + lx * nos.sin() + ly * nos.cos());
            format!("{t:.4} {:.2} {:.2} {:.3} {:.3}", 960. + f * (x - k.x as f64) / d, 540. - f * (y - k.y as f64) / d, f / d * self.ute.nalle_h as f64, -nos.to_degrees()) }).collect();
        std::fs::write(format!("{mapp}/lage-slut-sydpolen.txt"), rader.join("\n") + "\n").expect("lage-slut-sydpolen.txt");
    }
}
/// bussens hopp (m) och nosens lutning (rad)
fn gung(t: f64) -> (f64, f64) {
    (0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36), -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36))
}
/// mjukt upp och ner under d s
fn fonster3(t: f64, a: f64, d: f64) -> f64 { mjuk((t - a) / 0.2) - mjuk((t - a - d + 0.2) / 0.2) }

impl Video for SlutSydpolen {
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
            <g filter="url(#boil-slut)">{self.framme(t, k, ctx)}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}</g>
            {buss}
            {iris}
        </svg>)
    }
}
