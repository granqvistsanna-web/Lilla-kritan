//! En sak i figurens hand (sakIn/sakBild/sakKod/sakRita i verktyg/rigg-motor.js), det 102 behöver: paraplyet i lammets högra tass.
//! Saken sitter fast i handen (posens hall [v, h] > 0) och följer armens vridning (folj 0 = står upprätt, 1 = vrids med armen);
//! handens plats räknas ur armens egen transform, som rita() just gav den. Lagret följer armen: bakom kroppen (armen bakom,
//! `Lager::Bak`, före armarna) eller framför (armen framför, `Lager::Fram`, före främre armens bild).
//! Med flit utelämnat (används inte): saken fri på marken (sakFri, rack), till munnen (mun, bett), på kroppen (pa), greppet
//! framför magen (greppFram, vFram), spegel, bytet mellan lagren med tona (hand + fram mellan 0 och 1) och den vita kanten
//! runt saken (kant, fot): här finns bara saker vars inbakade kant är minst figurens (HAND.kant 10 px; paraplyet har 8 × 1,6).
//! En figurs rita() tar `Option<&Sak>` i sitt Tillagg; ludde.rs är den som använder den.
//!
//! Så används den i ett avsnitt (102: paraplyet i högra tassen; bilden och konturen kritan ritar):
//! ```ignore
//! let para = Sak::bild("paraply-skog.png", 702., 670., [350., 650.], 1.6, -13.);          // PARA i scen.js, bilden i media/
//! let kontur = Sak::kontur(&kontur_json_d, langd, 0.55, [350., 650.], 1.6, -13.);          // konturen ur paraply-skog-kontur.json, k 0–1 ritad
//! // posen: p.hall = [0., 1.]; p.armar[1] += 95.; sedan ludde::rita(…, &Tillagg { sak: Some(&para), .. })
//! ```
use fframes::{FFramesContext, Svgr};

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Lager { Bak, Fram }

pub enum Innehall {
    /// en bild ur media/ (sakBild): bildens px
    Bild { fil: String, w: f64, h: f64 },
    /// konturen kritan ritar (sakKod med en path): k 0–1 av längden ritad, langd = path:ens längd (getTotalLength i JS)
    Kontur { d: String, langd: f64, k: f64 },
    /// konturen fylls inifrån (kritan-ritar fyllning): bilden visas i en cirkel som växer från bildens mitt (k 0–1),
    /// konturlinjen ovanpå tonas bort (linje_opacitet)
    Fyll { fil: String, w: f64, h: f64, d: String, k: f64 },
    /// bilden klippt av banan d (det som är kvar av maten), bettkanten ovanpå i färgen farg (092: moroten)
    Biten { fil: String, w: f64, h: f64, d: String, bett: String, farg: &'static str },
}

pub struct Sak {
    pub innehall: Innehall,
    /// där handen tar tag, sakens egna px
    pub grepp: [f64; 2],
    /// sakens px → figurens px
    pub skala: f64,
    /// 0–1 hur mycket saken vrids med armen
    pub folj: f64,
    /// grundvinkel i grader (paraplyet lutar in över huvudet: -13)
    pub v: f64,
}

impl Sak {
    pub fn bild(fil: &str, w: f64, h: f64, grepp: [f64; 2], skala: f64, v: f64) -> Self {
        Self { innehall: Innehall::Bild { fil: fil.to_string(), w, h }, grepp, skala, folj: 0., v }
    }
    pub fn kontur(d: &str, langd: f64, k: f64, grepp: [f64; 2], skala: f64, v: f64) -> Self {
        Self { innehall: Innehall::Kontur { d: d.to_string(), langd, k }, grepp, skala, folj: 0., v }
    }

    pub fn fyll(fil: &str, w: f64, h: f64, d: &str, k: f64, grepp: [f64; 2], skala: f64, v: f64) -> Self {
        Self { innehall: Innehall::Fyll { fil: fil.to_string(), w, h, d: d.to_string(), k }, grepp, skala, folj: 0., v }
    }

    /// sakens transform i figurens ruta: handens plats (x, y) och armens vridning (grader), `sak_v` = posens sakV
    pub fn transform(&self, (x, y): (f64, f64), arm_grader: f64, sak_v: f64) -> String {
        let (s, b) = arm_grader.to_radians().sin_cos();
        let v = self.v + self.folj * s.atan2(b).to_degrees() + sak_v;
        format!("translate({:.3} {:.3}) rotate({:.3}) scale({} {}) translate({} {})", x, y, v, self.skala, self.skala, -self.grepp[0], -self.grepp[1])
    }

    /// själva saken (ritas en gång per bildruta, i det lager som armen väljer)
    pub fn svg<'a>(&self, ctx: &FFramesContext<'a, '_>, tr: String) -> Svgr<'a> {
        match &self.innehall {
            Innehall::Bild { fil, w, h } => match ctx.get_image(fil) {
                Some(im) => fframes::svgr!(<g transform={tr}><image href={im.href()} width={*w} height={*h} /></g>),
                None => Svgr::empty(),
            },
            // konturens streck: 102:s #3a3330, 9 px, avrundade ändar; dasharray ritar k av längden
            Innehall::Kontur { d, langd, k } => {
                let streck = format!("{:.1} {:.1}", langd * k, langd);
                fframes::svgr!(<g transform={tr}><path d={d.clone()} fill="none" stroke="#3a3330" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray={streck} /></g>)
            }
            Innehall::Biten { fil, w, h, d, bett, farg } => match ctx.get_image(fil) {
                Some(im) => fframes::svgr!(<g transform={tr}><clipPath id="sakbiten"><path d={d.clone()} /></clipPath>
                    <g clip-path="url(#sakbiten)"><image href={im.href()} width={*w} height={*h} /></g>
                    <path d={bett.clone()} fill="none" stroke={*farg} stroke-width="16" stroke-linecap="round" stroke-linejoin="round" /></g>),
                None => Svgr::empty(),
            },
            Innehall::Fyll { fil, w, h, d, k } => match ctx.get_image(fil) {
                Some(im) => {
                    let r = crate::rigg::mjuk(*k) * 0.5 * w.hypot(*h) + 0.5;
                    let linje = crate::kritan_ritar::linje_opacitet(*k);
                    fframes::svgr!(<g transform={tr}>
                        <defs><clipPath id="sakfyll"><circle cx={w / 2.} cy={h / 2.} r={r} /></clipPath></defs>
                        <g clip-path="url(#sakfyll)"><image href={im.href()} width={*w} height={*h} /></g>
                        <path d={d.clone()} fill="none" stroke="#3a3330" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity={linje} />
                    </g>)
                }
                None => Svgr::empty(),
            },
        }
    }
}
