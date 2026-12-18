//! Fordonen (storyboard/uppslaget.js byggLekplatsen FORDON): delarna ur assets/rekvisita/<f>/<f>-rigg.json lagda i radens pose på en duk
//! (2048 + 2 · PAD bred, 2048 + PAD hög), med fönstret, ögon, kinder och glad mun i kod (format/regler.md), som SVG → kortets textur.
//! Delarna ligger i media/ som fordon-<f>-<fil>.png, nerskalade till 1536 px men ritade i 2048-filens px.
//! Skillnad mot JS: kinderna ritades utan PAD i three.js (de hamnade utanför fordonet); här sitter de bredvid munnen, som det var tänkt.
use crate::tider::{PX, SIDA};
use fframes::{FFramesContext, Svgr};
use std::f64::consts::PI;

pub const PAD: f64 = 900.;
pub const DW: f64 = 2048. + 2. * PAD;
pub const DH: f64 = 2048. + PAD;
/// dukens skala i texturen (DW · SKALA px bred)
pub const SKALA: f64 = 0.4;

#[derive(Clone, Copy, Debug, Default)]
pub struct Pose { pub arm: f64, pub skopa: f64, pub gafflar: f64, pub flak: f64, pub bom: f64, pub ned: f64, pub hjul: f64, pub blunda: bool,
    pub jord: f64, pub smulor: Option<f64>, pub dy: f64, pub sand: f64, pub tid: f64,
    /// sanden på flaket (1 = fullt lass, 0 = tomt)
    pub last: f64 }

#[derive(Clone, Copy, Debug)]
pub struct Hjul { pub cx: f64, pub cy: f64, pub r: f64, fil: usize }
#[derive(Clone, Debug)]
struct Del { fil: String, vrid: [f64; 2] }

/// fönstret (krämvitt bakom karossen), ögonen och munnen, i 2048-filens px
struct Ansikte { fonster: Option<[f64; 4]>, ogon: [[f64; 2]; 2], mun: [f64; 2] }
fn ansikte(namn: &str) -> Ansikte {
    match namn {
        "gravskopa" => Ansikte { fonster: Some([500., 670., 835., 965.]), ogon: [[630., 805.], [735., 805.]], mun: [682., 1058.] },
        "tippbil" => Ansikte { fonster: Some([1255., 790., 1505., 990.]), ogon: [[1338., 885.], [1428., 885.]], mun: [1388., 1052.] },
        "kran" => Ansikte { fonster: None, ogon: [[1302., 1080.], [1398., 1080.]], mun: [1350., 1290.] },
        _ => Ansikte { fonster: None, ogon: [[812., 850.], [912., 850.]], mun: [862., 958.] },
    }
}

pub struct Rigg {
    pub namn: &'static str,
    kaross: String,
    delar: Vec<(String, Del)>,
    pub hjul: Vec<Hjul>,
    hjulfil: Vec<String>,
    rep: Option<([f64; 2], String, f64)>,
    /// hjulens underkant (px), hjulradien i världen
    pub fot: f64,
    pub r: f64,
    /// fordonets storlek mot filen (grävskopan 1,25: Sanna 2026-12-18 "make grävskopan larger"); kortet skalas från hjulens underkant
    pub k: f64,
}

/// vridP: punkten p vriden a grader kring c (duken: y nedåt, positiv a moturs i bild)
pub fn vrid_p(p: [f64; 2], c: [f64; 2], a: f64) -> [f64; 2] { let r = -a * PI / 180.; let (dx, dy) = (p[0] - c[0], p[1] - c[1]); [c[0] + dx * r.cos() - dy * r.sin(), c[1] + dx * r.sin() + dy * r.cos()] }
fn f1(x: f64) -> String { format!("{x:.1}") }

impl Rigg {
    pub fn las(rot: &str, namn: &'static str) -> Self {
        let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{rot}/assets/rekvisita/{namn}/{namn}-rigg.json")).unwrap()).unwrap();
        let fil = |s: &str| format!("fordon-{namn}-{}", s.trim_start_matches("cut/"));
        let p2 = |v: &serde_json::Value| [v[0].as_f64().unwrap(), v[1].as_f64().unwrap()];
        let delar = j["delar"].as_object().unwrap().iter().map(|(k, d)| (k.clone(), Del { fil: fil(d["fil"].as_str().unwrap()), vrid: p2(&d["vrid"]) })).collect();
        let hjul: Vec<Hjul> = j["hjul"].as_array().unwrap().iter().enumerate().map(|(i, h)| Hjul { cx: h["cx"].as_f64().unwrap(), cy: h["cy"].as_f64().unwrap(), r: h["r"].as_f64().unwrap(), fil: i }).collect();
        let hjulfil = j["hjul"].as_array().unwrap().iter().map(|h| fil(h["fil"].as_str().unwrap())).collect();
        let rep = j.get("rep").map(|r| (p2(&r["fran"]), r["farg"].as_str().unwrap().to_string(), r["bredd"].as_f64().unwrap()));
        let fot = hjul.iter().map(|w| w.cy + w.r).fold(f64::MIN, f64::max) + j["kant_px"].as_f64().unwrap();
        let r = hjul[0].r * PX;
        Rigg { namn, kaross: fil(j["fil_kaross"].as_str().unwrap()), delar, hjul, hjulfil, rep, fot, r, k: 1. }
    }
    pub fn skala(mut self, k: f64) -> Self { self.r *= k / self.k; self.k = k; self }
    fn del(&self, n: &str) -> &Del { &self.delar.iter().find(|d| d.0 == n).unwrap().1 }
    /// kortets höjd och bredd i världen, och kortets y (foten)
    pub fn kort(&self) -> (f64, f64, f64) { (DW * PX * self.k, DH * PX * self.k, SIDA - (2048. - self.fot) * PX * self.k) }
    /// världens punkt för en px i filen, när fordonet står i x
    pub fn varld(&self, x: f64, p: [f64; 2]) -> [f64; 2] { [x + (p[0] - 1024.) * PX * self.k, SIDA + (self.fot - p[1]) * PX * self.k] }
    /// kranen: krokens underkant i världen
    pub fn krok(&self, x: f64, p: &Pose) -> [f64; 2] {
        let (fran, _, _) = self.rep.as_ref().unwrap(); let (bom, krok) = (self.del("bom"), self.del("krok"));
        let t = vrid_p(*fran, bom.vrid, p.bom);
        self.varld(x, [t[0], t[1] + (krok.vrid[1] - fran[1]) + p.ned + 110.])
    }
    /// flakets övre bakkant (lastbilen), i filens px
    pub fn flakkant(&self, flak: f64) -> [f64; 2] { let fv = self.del("flak").vrid; vrid_p([fv[0] - 20., fv[1] - 260.], fv, flak) }

    /// rita(pose): hela duken som SVG (DW × DH), i samma ordning som uppslaget.js
    pub fn rita<'a>(&self, ctx: &FFramesContext<'a, '_>, p: &Pose) -> Svgr<'a> {
        let mut ut: Vec<Svgr<'a>> = vec![];
        let bild = |fil: &str, tr: String| -> Svgr<'a> { match ctx.get_image(fil) {
            Some(im) => fframes::svgr!(<image href={im.href()} width="2048" height="2048" transform={tr} />), None => Svgr::empty() } };
        // lagg(im, v, a, dit): bilden vriden a grader kring v, med v i dit
        let lagg = |d: &Del, a: f64, dit: [f64; 2]| bild(&d.fil, format!("translate({} {}) rotate({:.3}) translate({} {})", f1(dit[0] + PAD), f1(dit[1] + PAD), -a, f1(-d.vrid[0]), f1(-d.vrid[1])));
        let a = ansikte(self.namn);
        if let Some([x0, y0, x1, y1]) = a.fonster { ut.push(fframes::svgr!(<rect x={f1(x0 + PAD)} y={f1(y0 + PAD)} width={f1(x1 - x0)} height={f1(y1 - y0)} fill="#FBF3E1" />)); }
        ut.push(bild(&self.kaross, format!("translate({PAD} {PAD})")));
        // ansiktet: rosa kinder, ögon med glans (eller blink), glad mun
        for s in [-1., 1.] { ut.push(fframes::svgr!(<ellipse cx={f1(a.mun[0] + s * 92. + PAD)} cy={f1(a.mun[1] - 28. + PAD)} rx="30" ry="16" fill="rgba(246,128,160,0.55)" />)); }
        let bage = |cx: f64, cy: f64, r: f64, a0: f64, a1: f64| format!("M{} {} A{r} {r} 0 0 1 {} {}", f1(cx + r * (a0 * PI).cos()), f1(cy + r * (a0 * PI).sin()), f1(cx + r * (a1 * PI).cos()), f1(cy + r * (a1 * PI).sin()));
        for [x, y] in a.ogon {
            if p.blunda { ut.push(fframes::svgr!(<path d={bage(x + PAD, y + PAD - 12., 22., 0.2, 0.8)} fill="none" stroke="#2a1d1a" stroke-width="11" stroke-linecap="round" />)); continue; }
            ut.push(fframes::svgr!(<ellipse cx={f1(x + PAD)} cy={f1(y + PAD)} rx="24" ry="30" fill="#2a1d1a" />));
            ut.push(fframes::svgr!(<circle cx={f1(x + PAD - 8.)} cy={f1(y + PAD - 13.)} r="8" fill="#fff" />));
        }
        ut.push(fframes::svgr!(<path d={bage(a.mun[0] + PAD, a.mun[1] + PAD - 26., 42., 0.22, 0.78)} fill="none" stroke="#3A2414" stroke-width="13" stroke-linecap="round" />));
        match self.namn {
            "gravskopa" => {
                let (arm, sk) = (self.del("arm"), self.del("skopa"));
                let sv = vrid_p(sk.vrid, arm.vrid, p.arm);
                ut.push(lagg(arm, p.arm, arm.vrid)); ut.push(lagg(sk, p.arm + p.skopa, sv));
                // jorden i skopan: en brun kulle i skopans öppning som följer skopan, och smulor som faller när den tömmer
                let jp = |q: [f64; 2]| { let v = vrid_p(q, sk.vrid, p.arm + p.skopa); [v[0] - sk.vrid[0] + sv[0] + PAD, v[1] - sk.vrid[1] + sv[1] + PAD] };
                if p.jord > 0.02 { let [x, y] = jp([1500., 1120.]); let k = p.jord;
                    ut.push(fframes::svgr!(<g transform={format!("translate({} {}) rotate({:.3})", f1(x), f1(y), -(p.arm + p.skopa))}>
                        <ellipse rx={f1(112. * k + 14.)} ry={f1(92. * k + 14.)} fill="#FFFDF6" />
                        <ellipse rx={f1(112. * k)} ry={f1(92. * k)} fill="#7A4E2E" />
                        <ellipse cx={f1(-30. * k)} cy={f1(-32. * k)} rx={f1(44. * k)} ry={f1(24. * k)} transform={format!("rotate({:.2} {} {})", -0.4 * 180. / PI, f1(-30. * k), f1(-32. * k))} fill="#946240" />
                    </g>)); }
                if let Some(u) = p.smulor.filter(|u| *u < 1.) { let [x0, y0] = jp([1480., 1180.]);
                    for i in 0..9 { let fi = i as f64; let d = (fi * 0.07) % 0.35; let w = (u - d).max(0.) / (1. - d); if w <= 0. || w >= 1. { continue; }
                        let r = 18. + ((i * 7) % 16) as f64; let fill = if i % 3 != 0 { "#7A4E2E" } else { "#946240" };
                        ut.push(fframes::svgr!(<circle cx={f1(x0 + (fi - 4.) * 26. + 40. * w * ((i % 2) as f64 - 0.5))} cy={f1(y0 + 900. * w * w + 40. * w)} r={f1(r)} fill={fill} opacity={format!("{:.3}", 1. - w * w)} />)); } }
            }
            "gaffeltruck" => { let g = self.del("gafflar"); ut.push(lagg(g, 0., [g.vrid[0], g.vrid[1] - p.gafflar])); }
            "tippbil" => {
                let fl = self.del("flak"); let fv = fl.vrid; let a = p.flak;
                if a > 0.5 { let fast = [fv[0] + 640., fv[1] + 40.]; let under = vrid_p([fv[0] + 600., fv[1] - 60.], fv, a);
                    ut.push(fframes::svgr!(<path d={format!("M{} {}L{} {}", f1(fast[0] + PAD), f1(fast[1] + PAD), f1(under[0] + PAD), f1(under[1] + PAD))} stroke="#5a5a58" stroke-width="40" fill="none" />)); }
                if p.sand > 0.02 {   // sanden rinner ur flakets bakkant (i kortet; strålen framför ramen ritas i video.rs)
                    let kant = vrid_p([fv[0] - 20., fv[1] - 260.], fv, a); let k = p.sand; let (x, y, b, w) = (kant[0] + PAD, kant[1] + PAD, self.fot + PAD - 30., 250. * k);
                    let d1 = format!("M{} {}Q{} {} {} {}L{} {}Q{} {} {} {}Z", f1(x + 20.), f1(y), f1(x - 120.), f1(y + 200.), f1(x - 80. - 0.2 * w), f1(b), f1(x - 80. - w), f1(b), f1(x - 40. - 0.6 * w), f1(y + 120.), f1(x - 40.), f1(y - 40.));
                    let d2 = format!("M{} {}Q{} {} {} {}L{} {}Q{} {} {} {}Z", f1(x + 4.), f1(y - 10.), f1(x - 90.), f1(y + 190.), f1(x - 90. - 0.3 * w), f1(b), f1(x - 90. - 0.45 * w), f1(b), f1(x - 40. - 0.3 * w), f1(y + 120.), f1(x - 26.), f1(y - 26.));
                    ut.push(fframes::svgr!(<path d={d1} fill="#E8C77E" />)); ut.push(fframes::svgr!(<path d={d2} fill="#F2D69A" />));
                    for i in 0..14 { let fi = i as f64; let f = (p.tid * 1.7 + fi / 14.) % 1.; let cx = x - 30. - (i % 4) as f64 * 0.28 * w - 140. * f; let cy = y + f * (b - y);
                        let fill = if i % 3 != 0 { "#D9B66A" } else { "#F2D69A" };
                        ut.push(fframes::svgr!(<circle cx={f1(cx)} cy={f1(cy)} r={f1(10. + (i % 3) as f64 * 5.)} fill={fill} opacity={format!("{k:.3}")} />)); }
                }
                if p.last > 0.02 { let k = p.last; let (cx, top, rx) = (700. - 190. * (1. - k), 668., 150. + 330. * k); let h = 40. + 150. * k;
                    let d = format!("M{} {top}C{} {} {} {} {} {}S{} {} {} {top}Z", f1(cx - rx), f1(cx - 0.72 * rx), f1(top - 0.55 * h), f1(cx - 0.35 * rx), f1(top - 1.05 * h), f1(cx - 0.02 * rx), f1(top - h),
                        f1(cx + 0.78 * rx), f1(top - 0.45 * h), f1(cx + rx));
                    let glans = format!("M{} {}Q{} {} {} {}", f1(cx - 0.5 * rx), f1(top - 0.62 * h), f1(cx - 0.25 * rx), f1(top - 0.95 * h), f1(cx + 0.1 * rx), f1(top - 0.86 * h));
                    ut.push(fframes::svgr!(<g transform={format!("translate({} {}) rotate({:.3}) translate({} {})", f1(fv[0] + PAD), f1(fv[1] + PAD), -a, f1(-fv[0]), f1(-fv[1]))}>
                        <path d={d.clone()} fill="#FFFDF6" stroke="#FFFDF6" stroke-width="44" stroke-linejoin="round" />
                        <path d={d} fill="#EBCB85" />
                        <path d={glans} fill="none" stroke="#F7E3B0" stroke-width="26" stroke-linecap="round" />
                    </g>)); }
                ut.push(lagg(fl, a, fv));
            }
            "kran" => {
                let (bom, krok) = (self.del("bom"), self.del("krok")); let (fran, farg, bredd) = self.rep.clone().unwrap();
                let topp = vrid_p(fran, bom.vrid, p.bom); let kp = [topp[0], topp[1] + (krok.vrid[1] - fran[1]) + p.ned];
                ut.push(lagg(bom, p.bom, bom.vrid));
                ut.push(fframes::svgr!(<path d={format!("M{} {}L{} {}", f1(topp[0] + PAD), f1(topp[1] + PAD), f1(kp[0] + PAD), f1(kp[1] + PAD + 12.))} stroke={farg} stroke-width={bredd} stroke-linecap="round" fill="none" />));
                ut.push(lagg(krok, 0., kp));
            }
            _ => {}
        }
        // hjulen rullar: pose.hjul = sträckan / radien. Bilden ligger kvar still under (vita kanten och karossens flik i urklippet står still),
        // däcket inuti klipps till en cirkel och vrids, med fem muttrar på navet så att det syns att hjulet rullar
        // (Sanna 2026-12-18 2:34 "improve wheels spinning": hjulen är runda, så förut syntes bara flikarna snurra)
        for (i, w) in self.hjul.iter().enumerate() {
            let (cx, cy, fil) = (w.cx + PAD, w.cy + PAD, &self.hjulfil[w.fil]);
            let id = format!("hjul-{}-{i}", self.namn);
            let muttrar: Vec<Svgr<'a>> = (0..5).map(|k| { let a = 2. * PI * k as f64 / 5.;
                fframes::svgr!(<circle cx={f1(cx + 0.21 * w.r * a.cos())} cy={f1(cy + 0.21 * w.r * a.sin())} r={f1(0.055 * w.r)} fill="#8E8E8E" />) }).collect();
            ut.push(bild(fil, format!("translate({PAD} {PAD})")));
            ut.push(fframes::svgr!(<g>
                <defs><clipPath id={id.clone()}><circle cx={f1(cx)} cy={f1(cy)} r={f1(0.93 * w.r)} /></clipPath></defs>
                <g clip-path={format!("url(#{id})")}><g transform={format!("rotate({:.3} {} {})", p.hjul * 180. / PI, f1(cx), f1(cy))}>
                    {bild(fil, format!("translate({PAD} {PAD})"))}
                    {muttrar}
                    <circle cx={f1(cx)} cy={f1(cy)} r={f1(0.07 * w.r)} fill="#A6A6A6" />
                </g></g>
            </g>));
        }
        let (w, h) = ((DW * SKALA).round(), (DH * SKALA).round());
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={w} height={h} viewBox={format!("0 0 {DW} {DH}")}>{ut}</svg>)
    }
}
