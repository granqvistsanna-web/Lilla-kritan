//! Bondgårdens djur (108): dockorna ur assets/rekvisita/{ko,gris,hona,lamm}-fyra, ansiktet mot oss. Delarna har egen vit kant och läggs hela
//! ovanpå varandra med stoppens skugga (`hela` i ../../../stopp). Huvudet kan också sänkas (kon äter) och kroppen luta över benen (hönan pickar).
use crate::gulkrita;
use fframes::{FFramesContext, Svgr};
use serde_json::Value;

#[derive(Clone, Copy)]
pub struct Lage { pub andas: f64, pub skala: f64, pub huvud: f64, pub hdx: f64, pub hdy: f64, pub ora: f64, pub svans: f64, pub ben: [f64; 4], pub lut: f64, pub ned: f64,
    /// ögonen 1 öppna, 0 blundar
    pub bl: f64, pub glad: f64, pub gap: f64, pub mdx: f64,
    /// grästussen i munnen 0–1, leran på nosen 0–1
    pub tuss: f64, pub prick: f64,
    /// gul kritkontur på ordet: s sedan den började, och bredden i bildens px (../../../stopp/src/gulkrita.rs)
    pub gul: [f64; 2] }
impl Default for Lage { fn default() -> Self { Lage { andas: 0., skala: 1., huvud: 0., hdx: 0., hdy: 0., ora: 0., svans: 0., ben: [0.; 4], lut: 0., ned: 0., bl: 1., glad: 0., gap: 0., mdx: 0., tuss: 0., prick: 0., gul: [-1., 17.] } } }

pub struct Docka { pub namn: &'static str, rigg: Value,
    /// mitten mellan fötterna (riggens px), nosens vänsterkant och högerkanten, höjden över marken
    pub fot: [f64; 2], pub x0: f64, pub x1: f64, pub topp: f64, hoft: [f64; 2] }

fn las(namn: &'static str, json: &str, fot: [f64; 2], x0: f64, x1: f64, topp: f64, hoft: [f64; 2]) -> Docka { Docka { namn, rigg: serde_json::from_str(json).expect("rigg"), fot, x0, x1, topp, hoft } }
pub fn kon() -> Docka { las("ko", include_str!("../../../../../assets/rekvisita/ko-fyra/ko-rigg.json"), [517., 960.], 18., 907., 288., [517., 760.]) }
pub fn grisen() -> Docka { las("gris", include_str!("../../../../../assets/rekvisita/gris-fyra/gris-rigg.json"), [540., 960.], 93., 913., 341., [540., 760.]) }
pub fn honan() -> Docka { las("hona", include_str!("../../../../../assets/rekvisita/hona-fyra/hona-rigg.json"), [515., 925.], 102., 952., 85., [515., 700.]) }
pub fn lammet() -> Docka { las("lamm", include_str!("../../../../../assets/rekvisita/lamm-fyra/lamm-rigg.json"), [584., 895.], 61., 962., 136., [584., 640.]) }

impl Docka {
    /// höjden i riggens px
    pub fn h(&self) -> f64 { self.fot[1] - self.topp }
    fn vp(&self, d: &str) -> [f64; 2] { let v = &self.rigg["delar"][d]["vridpunkt"]; [v[0].as_f64().unwrap(), v[1].as_f64().unwrap()] }
    /// en ensam del med vridpunkten i (0, 0): svansen eller knorren som sticker fram före djuret
    pub fn del<'a>(&self, d: &str, vrid: f64, x: f64, y: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let p = if d == "body" { self.fot } else { self.vp(d.trim_end_matches("-nara")) };      // -nara: samma del med tunnare vit kant till närbilden
        let tr = format!("translate({x:.1} {y:.1}) rotate({vrid:.2}) scale({s:.4}) translate({} {})", -p[0], -p[1]);
        ctx.get_image(&format!("{}-{d}.png", self.namn)).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} width="1024" height="1024" />)).into()
    }
    /// djuret med fötterna i (x, y) och skalan s
    pub fn rita<'a>(&self, l: &Lage, x: f64, y: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let kropp = format!("translate(0 {:.2}) rotate({:.2} {} {})", l.ned, -l.lut, self.hoft[0], self.hoft[1]);
        let hv = self.vp("huvud");
        let huvud = format!("{kropp} translate({:.2} {:.2}) rotate({:.2} {} {})", l.hdx, l.hdy, l.huvud, hv[0], hv[1]);
        let lager: Vec<(String, String)> = self.rigg["lager"].as_array().unwrap().iter().map(|d| {
            let d = d.as_str().unwrap().to_string();
            let tr = if let Some(i) = d.strip_prefix("ben-") { format!("translate(0 {:.2})", -l.ben[i.parse::<usize>().unwrap() - 1]) }
                else if d == "huvud" { huvud.clone() }
                else if d.starts_with("ora") { let p = self.vp(&d); format!("{huvud} rotate({:.2} {} {})", if d == "ora-1" { l.ora } else { -l.ora }, p[0], p[1]) }
                else if d == "svans" { let p = self.vp("svans"); format!("{kropp} rotate({:.2} {} {})", l.svans, p[0], p[1]) }
                else { kropp.clone() };
            (d, tr)
        }).collect();
        let bild = |d: &str, tr: &str, f: &str| ctx.get_image(&format!("{}-{d}.png", self.namn)).map(|im| fframes::svgr!(<image href={im.href()} transform={tr.to_string()} width="1024" height="1024" filter={f.to_string()} />));
        let mid = format!("{}-mask", self.namn);
        let mask: Vec<Svgr<'a>> = lager.iter().filter_map(|(d, tr)| bild(d, tr, "")).collect();
        let mut delar: Vec<Svgr<'a>> = vec![gulkrita::kontur(self.namn, lager.iter().filter_map(|(d, tr)| bild(d, tr, "")).collect(), l.gul[0], l.gul[1] / s, [512., 560.], [0., 0., 1024., 1024.])];
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 && d != "vinge" { delar.push(fframes::svgr!(<g mask={format!("url(#{mid})")}>{bild(d, tr, "url(#lskugga)")}</g>)); }
            if let Some(b) = bild(d, tr, "") { delar.push(b); }
        }
        let tr = format!("translate({x:.1} {y:.1}) scale({:.4} {:.4}) translate({} {})", s * l.skala, s * l.skala * (1. + l.andas), -self.fot[0], -self.fot[1]);
        fframes::svgr!(<g transform={tr}>
            <mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-150" y="-150" width="1324" height="1324"><g filter="url(#vitt)">{mask}</g></mask>
            {delar}{self.ansikte(l, huvud, ctx)}
        </g>)
    }
    fn ansikte<'a>(&self, l: &Lage, tr: String, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let tal = |v: &Value| -> Vec<f64> { v.as_array().unwrap().iter().map(|x| x.as_f64().unwrap()).collect() };
        let r = &self.rigg;
        let kf = r["kind_farg"].as_str().unwrap_or("#F0909E").to_string();
        let kinder: Vec<Svgr<'a>> = r["kinder"].as_array().into_iter().flatten().map(|k| { let k = tal(k);
            // kinderna rundas i takt med tuggandet
            let g = 1. + 0.18 * l.mdx.abs() / 8.;
            fframes::svgr!(<ellipse cx={k[0]} cy={k[1]} rx={k[2] * 0.8 * g} ry={k[2] * 0.62 * g} fill={kf.clone()} opacity="0.67" filter="url(#lkind)" />) }).collect();
        let ogon: Vec<Svgr<'a>> = r["oga"].as_array().unwrap().iter().map(|o| { let o = tal(o); let (x, y, rr) = (o[0], o[1], o[2]);
            if l.bl < 0.22 { return fframes::svgr!(<path d={format!("M{:.1} {:.1} Q{x:.1} {:.1} {:.1} {:.1}", x - 1.15 * rr, y + 1., y + 0.9 * rr, x + 1.15 * rr, y + 1.)} stroke="#2B2523" stroke-width={0.3 * rr} stroke-linecap="round" fill="none" />); }
            let glans = if l.bl > 0.5 { fframes::svgr!(<circle cx={x - 0.3 * rr} cy={y - 0.4 * rr} r={0.32 * rr} fill="#FFFFFF" opacity="0.9" />) } else { Svgr::empty() };
            fframes::svgr!(<g><ellipse cx={x} cy={y} rx={rr} ry={1.12 * rr * l.bl} fill="#2B2523" />{glans}</g>) }).collect();
        let mun = r["mun"].as_array().map(|_| { let m = tal(&r["mun"]); let (x, y, w) = (m[0] + l.mdx, m[1], m[2] * (1. + 0.25 * l.glad));
            let tuss = if l.tuss > 0.02 { ctx.get_image("gard-gras.png").map(|im| fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) rotate({:.1}) scale({:.3})", y + 14., 180. + 1.5 * l.mdx, l.tuss)}><image href={im.href()} x="-62" y="-70" width="124" height="70" preserveAspectRatio="none" /></g>)) } else { None };
            if l.gap > 0.05 { fframes::svgr!(<g>{tuss}<ellipse cx={x} cy={y + 8. * l.gap} rx={0.34 * w} ry={0.36 * w * l.gap + 2.} fill="#7A3B2E" /></g>) }
            else { fframes::svgr!(<g>{tuss}<path d={format!("M{:.1} {y:.1} Q{x:.1} {:.1} {:.1} {y:.1}", x - w / 2., y + 14. + 9. * l.glad, x + w / 2.)} stroke="#5A3A2A" stroke-width="6" stroke-linecap="round" fill="none" /></g>) }
        });
        // leran på nosen (grisen): en liten prick strax till höger om mitten av trynet
        let prick = if l.prick > 0. { fframes::svgr!(<ellipse cx="372" cy="600" rx={25. * l.prick} ry={19. * l.prick} fill="#7B4526" />) } else { Svgr::empty() };
        fframes::svgr!(<g transform={tr}>{kinder}{ogon}{Svgr::from(mun)}{prick}</g>)
    }
}

/// kycklingen (kyckling-tre, 603 × 648): ett kort med ögonen i kod, fötterna i (x, y), höjden h, bl som ovan
pub fn kyckling<'a>(x: f64, y: f64, h: f64, vrid: f64, bl: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = h / 648.;
    let ogon: Vec<Svgr<'a>> = [[92., 176.], [176., 170.]].iter().map(|&[ox, oy]| if bl < 0.22 { fframes::svgr!(<path d={format!("M{:.1} {oy:.1} Q{ox:.1} {:.1} {:.1} {oy:.1}", ox - 15., oy + 13., ox + 15.)} stroke="#2B2523" stroke-width="6" stroke-linecap="round" fill="none" />) }
        else { fframes::svgr!(<g><ellipse cx={ox} cy={oy} rx="14" ry={16. * bl} fill="#2B2523" /><circle cx={ox - 4.} cy={oy - 6.} r="4.5" fill="#FFFFFF" /></g>) }).collect();
    ctx.get_image("kyckling.png").map(|im| fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({vrid:.2}) scale({s:.4}) translate(-330 -640)")}><image href={im.href()} width="603" height="648" />{ogon}</g>)).into()
}
