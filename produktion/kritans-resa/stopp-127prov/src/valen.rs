//! 106 Bussen till isen, stopp 3: vatten sprutar upp ur havet, den enorma valen kommer upp, blåser en hög stråle och dyker.
//! Valen är klippt mot en vågig vattenlinje, så att den alltid är i vattnet och aldrig framför det. Större än rutan (Sanna 22/12: "Whale B").
use crate::{bump, droppe, fonster, is, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm};
use fframes::{FFramesContext, Svgr};
use kresa_savann::Prov;
use std::f64::consts::{PI, TAU};

pub const VALEN: Stopp = Stopp {
    djur: "val", spegel: false, rigg: include_str!("../../../../assets/rekvisita/val-bla/val-rigg.json"), rigg_h: 554., fot: [470., 560.], nos_x: 47.,
    hojd: 640., x: 1160., del: [288., 470.], kliv: 0., kliv_d: 2.3, kryp: 30., saker: &[],
    hela: &["body", "fena"], nyckel: "0 0 -6 1 4.6", gom_huvud: 0., forst: Some(("28-dar-ar-havet.m4a", 1.89)),
    handling: Handling::Blaser, harmning: Harmning::Imma, avsked: Avsked::Nick,
    ljud: [("", 0.); 5],   // ljudet läggs i ../nalle-flow/ljud/bygg-is.py
    repliker: [("29-vatten-vem-ar-det.m4a", 2.58), ("30-en-val.m4a", 1.07), ("31-valen-blaser-fakta.m4a", 5.55), ("32-nallen-blaser.m4a", 2.51), ("33-hej-da-valen.m4a", 1.01), ("34-nu-aker-vi-5.m4a", 1.07)],
};

/// vattenlinjen i fönstrets px, och i riggen när valen ligger still
const VATTEN: f64 = 770.;
const LINJE: f64 = 582.;
const BLAS: [f64; 2] = [288., 289.];
/// havet: vänsterkanten från valens mitt, överkant, bredd och höjd (fönstrets px)
const HAV: [f64; 4] = [-1130., 498., 3130., 376.];
/// när vattnet sprutar innan valen syns (stoppets klocka)
const SPRUT: [f64; 2] = [3.3, 5.7];

impl StoppFilm {
    /// halva bredden utan träd runt havet, och havets mitt från valens
    pub(crate) fn hav_fri(&self) -> (f64, f64) { (self.lag_x + HAV[0] + HAV[2] / 2., HAV[2] / 2. + 120.) }
    /// hur djupt valen ligger (px) och lutningen (grader, + = nosen upp)
    fn val_djup(&self, t: f64) -> (f64, f64) {
        let tt = &self.t;
        let upp = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]));
        let rak = mjuk((t - tt.kliv[0] - 0.35) / (tt.kliv[1] - tt.kliv[0]));
        let d = tt.nick + 0.45;
        let (ner, tipp) = (mjuk((t - d - 0.45) / 2.0), mjuk((t - d) / 1.7));
        (640. * (1. - upp) + 820. * ner + 6. * (TAU * t / 3.2).sin(), 24. * (1. - rak) - 50. * tipp)
    }
    pub(crate) fn val_docka(&self, t: f64, bas: Lage) -> Lage {
        let tt = &self.t;
        // vinkar med stjärten: lugnt hela tiden, mer när den poppar och när den säger hej då
        let blas = fonster(t, tt.handl, tt.k2, 0.25);
        Lage { bl: bas.bl.min(1. - fonster(t, tt.handl - 0.05, tt.handl + 0.5, 0.12)), gl: bas.gl.max(blas), skala: 1. + 0.4 * (bas.skala - 1.) - 0.012 * bump(t, tt.handl - 0.25, 0.5),
            svans: 5. * (TAU * t / 2.8).sin() + 11. * bump(t, tt.pop, 0.7) - 12. * bump(t, tt.nick - 0.1, 0.7),
            ben: [0., -8. * (TAU * t / 3.6).sin(), 0., 0.], ..Default::default() }
    }
    /// riggens punkt i bildens px, när valen ligger still (helbild)
    pub(crate) fn val_px(&self, t: f64, p: [f64; 2]) -> [f64; 2] {
        Prov::i_bild([self.lag_x - self.s(t) + (p[0] - self.stopp.fot[0]) * self.rs(), VATTEN + (p[1] - LINJE) * self.rs()])
    }

    pub(crate) fn val_landskap<'a>(&self, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let tt = &self.t;
        let mx = self.lag_x - s;
        let bild = |fil: &str, x: f64, y: f64, w: f64, h: f64| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />));
        let gupp = |f: f64| 4. * (TAU * t / 3.4 + f).sin();
        let l = self.lage(t);
        let (djup, lut) = self.val_djup(t);
        let rs = self.rs() * l.skala;
        let fot = self.stopp.fot;
        let tr = format!("translate({mx:.1} {:.1}) rotate({lut:.2}) scale({rs:.4}) translate({} {})", VATTEN + (fot[1] - LINJE) * rs + djup, -fot[0], -fot[1]);
        // vattenlinjen: en lugn våg som rör sig
        let vag = |dy: f64| (0..=60).map(|i| { let x = mx - 1000. + 40. * i as f64; format!("{}{x:.1} {:.1}", if i == 0 { "" } else { " L" }, VATTEN + dy + 4.5 * (x / 62. + 1.7 * t).sin() + 2.5 * (x / 27. - 1.1 * t).sin()) }).collect::<String>();
        let (vh, vv) = (mx + 1400., mx - 1000.);
        let klipp = format!("M{} L{vh:.1} -900 L{vv:.1} -900 Z", vag(0.));
        let band = format!("M{} L{vh:.1} {:.1} L{vv:.1} {:.1} Z", vag(-9.), VATTEN + 60., VATTEN + 60.);
        let syns = djup < 639.;
        let val = if syns && mx > -1200. && mx < 2700. { let d = |id: &str| self.docka(&l, id, ctx);
            // skummet: valens egen form i ett smalt vitt band längs vattenlinjen
            fframes::svgr!(<g clip-path="url(#vattenlinje)"><g transform={tr.clone()}>{d("djur")}</g>
                <g clip-path="url(#skumband)" opacity="0.85"><g filter="url(#vitt)"><g transform={tr}>{d("skum")}</g></g></g></g>) } else { Svgr::empty() };
        let hal = [mx + (BLAS[0] - fot[0]) * self.rs(), VATTEN + (BLAS[1] - LINJE) * self.rs() + djup];
        let mut vatten: Vec<Svgr<'a>> = SPRUT.iter().map(|&t0| is::strale(hal[0], VATTEN, t - t0)).collect();
        for d in [0.1, 1.1, 4.5] { vatten.push(is::strale(hal[0], hal[1], t - tt.handl - d)); }   // den sista på "hål, högst upp"
        // ringar på vattnet där det sprutar, tills valen är uppe
        let ring = fonster(t, SPRUT[0], tt.kliv[0] + 0.6, 0.4);
        let ringar: Vec<Svgr<'a>> = (0..4).map(|k| { let u = (t / 2.6 + k as f64 / 4.).fract(); let r = 40. + 190. * u;
            fframes::svgr!(<ellipse cx={hal[0]} cy={VATTEN + 4.} rx={r} ry={r * 0.13} fill="none" stroke="#C9F0F2" stroke-width="4" opacity={0.8 * ring * (PI * u).sin()} />) }).collect();
        // stänk längs vattenlinjen när valen bryter ytan och när den dyker
        let stank: Vec<Svgr<'a>> = [(tt.kliv[0] + 0.35, 640., -60.), (tt.nick + 1.0, 560., -40.)].iter().enumerate().flat_map(|(n, &(t0, b, dx))| (0..34).filter_map(move |i| { let i = i as f64 + 50. * n as f64;
            let u = t - t0 - 0.9 * sl(i + 2.); let tid = 0.6 + 0.35 * sl(i + 5.); if !(0. ..tid).contains(&u) { return None; }
            let (v, k) = (u / tid, 2. * sl(i + 9.) - 1.); let h = 50. + 110. * sl(i + 7.);
            Some(droppe(mx + dx + 0.5 * b * k + 40. * k * v, VATTEN - h * 4. * v * (1. - v), 7. + 9. * sl(i + 11.), 1.2, mjuk(u / 0.06) * (1. - mjuk((v - 0.8) / 0.2)))) })).collect();
        fframes::svgr!(<g>
            <clipPath id="vattenlinje"><path d={klipp} /></clipPath>
            <clipPath id="skumband"><path d={band} /></clipPath>
            {bild("isen-hav.png", mx + HAV[0], HAV[1], HAV[2], HAV[3])}
            {bild("isen-flak.png", mx - 960., 628. + gupp(0.), 300., 99.)}
            {bild("isen-flak.png", mx + 1130., 606. + gupp(2.), 210., 69.)}
            {ringar}{val}{vatten}{stank}
        </g>)
    }

    /// imman på rutan (bildens px, på glaset bakom nallen): två pustar, samma plats vid nallens mun i närbilden och helbilden
    pub(crate) fn val_imma<'a>(&self, t: f64) -> Svgr<'a> {
        let tt = &self.t;
        let u = t - tt.harm - 0.35;
        let kvar = 1. - mjuk((t - tt.k3 - 0.3) / 2.4);
        let (c, z) = self.kamera(t);
        let r = 0.62 + 0.38 * mjuk((u - 1.1) / 0.9);
        if t < tt.k3 { is::imma(c[0] + (1400. - 960.) / z, c[1] + (520. - 540.) / z, 250. * r / z, u, 1.) } else { is::imma(797., 542., 169. * r, u, kvar) }
    }
}
