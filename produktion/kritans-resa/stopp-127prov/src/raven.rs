//! 106 Bussen till isen, stopp 2: en yvig svans bakom en snödriva, räven tittar upp och kliver fram, hoppar högt och
//! dyker med nosen före ner i en snöhög. Svansen sticker upp, sedan huvudet med snö på nosen.
//! Högarna ritas framför räven och räven klipps vid marken, så att den är nere i snön och aldrig går genom marken.
use crate::{bump, fonster, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, MARK};
use fframes::{FFramesContext, Svgr};
use kresa_savann::Prov;
use std::f64::consts::{PI, TAU};

pub const RAVEN: Stopp = Stopp {
    djur: "rav", spegel: false, rigg: include_str!("../../../../assets/rekvisita/rav-vit-fyra/rav-rigg.json"), rigg_h: 568., fot: [495., 960.], nos_x: 25.,
    hojd: 270., x: 1140., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 0., saker: &[],
    hela: &["ben-1", "ben-3", "body", "ben-2", "ben-4", "ora-1", "ora-2", "huvud"], nyckel: "0 0 -6 1 4.6", gom_huvud: 0., forst: None,
    handling: Handling::Dyker, harmning: Harmning::Gungar, avsked: Avsked::Nick,
    ljud: [("", 0.); 5],   // ljudet läggs i ../nalle-flow/ljud/bygg-is.py
    repliker: [("11-vem-ar-det-2.m4a", 2.04), ("12-en-vit-rav.m4a", 1.24), ("13-raven-dyker.m4a", 2.55), ("14-nallen-hoppar.m4a", 1.76), ("15-hej-da-raven.m4a", 1.01), ("16-nu-aker-vi-3.m4a", 0.99)],
};

/// 12b "Räven fryser inte. Den har tjock, varm päls!" (s): närbild på pälsen, räven viftar med svansen och burrar upp sig
pub(crate) const FAKTA: f64 = 3.93;

/// kroppens mitt i riggen (vridpunkten i hoppet), svansens rot och halsen
const MITT: [f64; 2] = [490., 710.];
const ROT: [f64; 2] = [605., 688.];
const HALS: [f64; 2] = [318., 700.];
/// drivan räven gömmer sig bakom och högen den dyker i: mitten från rävens plats, bredd, höjd, hur långt nedanför marken (px)
const DRIVA: [f64; 4] = [380., 490., 200., 38.];
const HOG: [f64; 4] = [-385., 410., 212., 30.];
/// dyket efter tt.handl: hukar, i luften, svansen uppe, svansen ner, huvudet upp
const HUK: f64 = 0.4;
const LUFT: f64 = 1.0;
const SVANS_NER: f64 = 2.35;
const HUVUD_UPP: f64 = 2.62;
const HOPP_H: f64 = 235.;

impl StoppFilm {
    fn rav_ut(&self, t: f64) -> f64 { let k = self.t.kliv; mjuk((t - k[0] - 1.0) / (k[1] - k[0] - 1.0)) }
    pub(crate) fn rav_docka(&self, t: f64, bas: Lage) -> Lage {
        let tt = &self.t;
        let u = t - tt.handl;
        let q = ((u - HUK) / LUFT).clamp(0., 1.);
        let (luft, huk) = ((PI * q).sin(), bump(t, tt.handl, HUK + 0.12));
        let ut = self.rav_ut(t);
        // trav: benen lyfts parvis på diagonalen
        let steg = |f: f64| 30. * (TAU * 3.2 * ut + f).sin().max(0.) * (4. * ut * (1. - ut)).min(1.) + 34. * luft;
        let nick = bump(t, tt.nick, 1.1);
        let vift = 13. * (TAU * 1.1 * t).sin() * fonster(t, tt.vem - 1.6, tt.kliv[0], 0.3);
        let i_snon = fonster(t, tt.handl + HUK + LUFT, tt.handl + SVANS_NER, 0.15);
        let pals = fonster(t, tt.fakta[0] + 0.2, tt.fakta[1] + 0.1, 0.4);
        let burr = fonster(t, tt.fakta[0] + 2.0, tt.fakta[0] + 2.9, 0.25);      // på "tjock, varm päls": ruskar på sig
        Lage { bl: bas.bl, gl: bas.gl.max(pals).max(fonster(t, tt.handl + HUVUD_UPP + 0.5, tt.nick + 1.5, 0.15)), skala: bas.skala, andas: bas.andas - 0.05 * huk, ora: 4. * (TAU * t / 2.9).sin() + 14. * bump(t, tt.handl + HUVUD_UPP + 0.35, 0.5),
            huvud: 5. * (TAU * 2.6 * t).sin() * burr + 3. * (TAU * t / 4.1).sin() - 7. * huk - 11. * nick, ned: 16. * huk + 4. * (TAU * 6.4 * ut).sin() * (4. * ut * (1. - ut)).min(1.) + 8. * nick,
            svans: if t < tt.kliv[0] + 0.5 { 52. + 5. * (TAU * t / 2.6).sin() + vift } else { 6. * (TAU * t / 2.2).sin() + 16. * bump(t, tt.pop, 0.6) + 14. * huk + 12. * (TAU * 0.9 * t).sin() * pals + 15. * (TAU * 2.6 * u).sin() * i_snon },
            ben: [steg(0.), steg(PI), steg(PI), steg(0.)],
            bara: if t < tt.kliv[0] + 0.4 { "svans" } else if u > SVANS_NER + 0.22 { "huvud" } else { "" }, ..Default::default() }
    }
    /// bildens px: svansen innan räven kommer fram, högens vänsterkant efter dyket, annars riggens punkt där räven står
    pub(crate) fn rav_px(&self, t: f64, p: [f64; 2]) -> [f64; 2] {
        let mx = self.lag_x - self.s(t);
        Prov::i_bild(if t < self.t.kliv[0] { [mx + DRIVA[0] - 80., MARK + DRIVA[3] - DRIVA[2] - 40.] } else if t > self.t.handl { [mx + HOG[0] - HOG[1] / 2., p[1]] }
            else { [mx + (p[0] - self.stopp.fot[0]) * self.rs(), MARK + (p[1] - self.stopp.fot[1]) * self.rs()] })
    }

    pub(crate) fn rav_landskap<'a>(&self, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let tt = &self.t;
        let mx = self.lag_x - s;
        if !(-1400. ..3400.).contains(&mx) { return Svgr::empty(); }
        let sak = |fil: &str, x: f64, botten: f64, w: f64, h: f64| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={botten - h} width={w} height={h} preserveAspectRatio="none" />));
        let l = self.lage(t);
        let (rs, fot) = (self.rs(), self.stopp.fot);
        let u = t - tt.handl;
        let (dx, hx) = (mx + DRIVA[0], mx + HOG[0]);
        let (d_topp, h_topp) = (MARK + DRIVA[3] - DRIVA[2], MARK + HOG[3] - HOG[2]);
        let sist = tt.handl + HUK + LUFT;
        // var räven är: riggens punkt `ank` hamnar på (x, y), vriden lut grader (− = nosen ner)
        let (ank, x, y, lut) = if t < tt.kliv[0] + 0.4 {                    // bara svansen bakom drivan, duckar när räven vänder sig
            (ROT, dx - 80., d_topp + 66. + 200. * mjuk((t - tt.kliv[0]) / 0.36), 0.)
        } else if u < HUK {                                                 // tittar upp bakom drivan och kliver fram
            let upp = mjuk((t - tt.kliv[0] - 0.42) / 0.5);
            (fot, dx - 40. + (mx - dx + 40.) * self.rav_ut(t), MARK + 285. * (1. - upp), 0.)
        } else if u < SVANS_NER + 0.22 {                                    // hoppet och dyket: kroppens mitt i en båge, nosen vänder ner efter toppen
            let q = ((u - HUK) / LUFT).clamp(0., 1.);
            let (x0, y0) = (mx + (MITT[0] - fot[0]) * rs, MARK + (MITT[1] - fot[1]) * rs);
            let y1 = h_topp + 118.;
            let ner = 210. * mjuk((u - SVANS_NER) / 0.22);
            (MITT, x0 + (hx + 14. - x0) * mjuk(q / 0.86), y0 + (y1 - y0) * q * q - HOPP_H * 4. * q * (1. - q) + ner, 20. * bump(q, 0., 0.42) - 86. * mjuk((q - 0.3) / 0.55))
        } else {                                                            // bara huvudet, upp ur högen
            let upp = mjuk((u - HUVUD_UPP) / 0.32) + 0.07 * bump(u, HUVUD_UPP + 0.2, 0.35);
            (HALS, hx + 42., h_topp + 4. + 190. * (1. - upp), 0.)
        };
        let k = rs * l.skala;
        let y = y - (l.skala - 1. + l.andas) * (fot[1] - ank[1]) * rs;
        let tr = format!("translate({x:.1} {y:.1}) rotate({lut:.2}) scale({k:.4} {:.4}) translate({} {})", k * (1. + l.andas), -ank[0], -ank[1]);
        // snön på nosen och mellan öronen, i huvudets läge
        let sno_pa = if l.bara == "huvud" { fframes::svgr!(<g transform={format!("translate(0 {:.2}) rotate({:.2} {} {})", l.ned, l.huvud, HALS[0], HALS[1])} fill="#FFFFFF" stroke="#B9CFDF" stroke-width="5" stroke-linejoin="round">
            <path transform="translate(15 9)" d="M22 640 C14 616 34 600 50 608 C62 592 88 600 86 620 C98 634 84 648 68 644 C54 654 30 654 22 640 Z" />
            <path d="M166 482 C160 458 184 444 202 452 C214 434 246 438 252 456 C274 454 282 476 266 486 C236 478 196 476 166 482 Z" /></g>) } else { Svgr::empty() };
        let rav = fframes::svgr!(<g clip-path="url(#ravmark)"><g transform={tr}>{self.docka(&l, "djur", ctx)}{sno_pa}</g></g>);
        // skuggan på snön: följer räven och är svagare i luften
        let q = ((u - HUK) / LUFT).clamp(0., 1.);
        let fram = mjuk((t - tt.kliv[0] - 0.5) / 0.4) * (1. - mjuk((q - 0.45) / 0.3));
        let skugga = fframes::svgr!(<ellipse cx={if u < HUK { x } else { x + 4. }} cy={MARK - 3.} rx={165. * (1. - 0.35 * (PI * q).sin())} ry="12" fill="#7FA6BF" opacity={0.6 * fram * (1. - 0.4 * (PI * q).sin())} filter="url(#lkind)" />);
        // högen trycks ihop lite när räven landar och när huvudet kommer upp
        let tryck = 1. - 0.10 * bump(t, sist - 0.08, 0.4) + 0.05 * bump(t, tt.handl + HUVUD_UPP, 0.35);
        // snön som sprutar: mycket vid dyket, lite när huvudet kommer upp
        let sprut = |t0: f64, n: usize, kraft: f64, f0: f64| -> Vec<Svgr<'a>> { (0..n).filter_map(|i| { let i = i as f64 + f0; let u = t - t0 - 0.16 * sl(i + 2.); let tid = 0.6 + 0.45 * sl(i + 5.);
            if !(0. ..tid).contains(&u) { return None; }
            let v = u / tid; let h = kraft * (55. + 120. * sl(i + 7.)); let rikt = 2. * sl(i + 9.) - 1.;
            let (cx, cy) = (hx + 60. * rikt + kraft * 150. * rikt * v, h_topp + 22. - h * 4. * v * (1. - v) + 95. * v * v);
            Some(fframes::svgr!(<circle cx={cx} cy={cy} r={(6. + 10. * sl(i + 11.)) * (1. - 0.35 * v)} fill="#FFFFFF" stroke="#BFD6E6" stroke-width="2.5" opacity={mjuk(u / 0.05) * (1. - mjuk((v - 0.75) / 0.25))} />)) }).collect() };
        // tassavtryck där räven gick, de ligger kvar
        let spar: Vec<Svgr<'a>> = (0..7).filter_map(|i| { let i = i as f64; let px = dx - 190. - 44. * i; if t < tt.kliv[0] + 0.5 || x > px - 20. || px < mx - 100. { return None; }
            Some(fframes::svgr!(<ellipse cx={px} cy={MARK + 6. + 9. * (i % 2.)} rx="10" ry="4.5" fill="#B4CFE0" opacity="0.8" />)) }).collect();
        // nere i snön syns inget utanför högens form (öron och tassar), så räven är i högen och inte bakom den
        let ravklipp = if q > 0.6 { let y = h_topp + 16.; format!("M{:.1} -900 H{:.1} V{y:.1} H{:.1} V{:.1} H{:.1} V{y:.1} H{:.1} Z", mx - 1500., mx + 1500., hx + 84., MARK + 6., hx - 84., mx - 1500.) }
            else { format!("M{:.1} -900 H{:.1} V{:.1} H{:.1} Z", mx - 1500., mx + 1500., MARK + 6., mx - 1500.) };
        let bak = [sak("isen-block-1.png", mx + 660., 560., 150., 100.), sak("isen-hog.png", mx + 900., 556., 170., 82.), sak("isen-pelare.png", mx - 90., 552., 50., 140.)];
        fframes::svgr!(<g>
            <clipPath id="ravmark"><path d={ravklipp} /></clipPath>
            {bak.into_iter().flatten().collect::<Vec<_>>()}
            {spar}{skugga}{rav}
            {sak("isen-driva-lag.png", dx, MARK + DRIVA[3], DRIVA[1], DRIVA[2])}
            {sak("isen-driva-hog.png", hx, MARK + HOG[3], HOG[1] * (2. - tryck), HOG[2] * tryck)}
            {sprut(sist - 0.27, 60, 1., 0.)}{sprut(tt.handl + HUVUD_UPP, 14, 0.55, 70.)}
        </g>)
    }
}
