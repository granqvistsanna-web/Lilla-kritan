//! Älgens steg som är lika i alla filmer, och byggstenarna som skämten använder.
use crate::*;

pub fn star_fp(rikt: f64, titt: [f64; 2], t: f64) -> Fp { lev(star("glad", "neutral", rikt, Some(titt)), t) }
/// byter uttryck. Bytet görs på en tredjedel av tiden: i en långsam blandning syns två munnar samtidigt
pub fn min(fp: Fp, u: &str, k: f64) -> Fp { (byt(fp.0, u, kl(0., 1., (k - 0.5) * 3. + 0.5)), fp.1) }
/// vänster arm (mot väskan och bokstaven) till höjden h grader över vågrätt, med saken i handen i vinkeln v.
/// Armen hålls över ca 38°: lägre ligger den bakom den runda kroppen och saken hamnar över ansiktet
pub fn haller(fp: Fp, h: f64, k: f64, v: f64) -> Fp {
    let (f, mut p) = bas(fp, |f, p| R.satt(f, p, 0, h, k));
    p.bas.hall[0] = 1.; p.sak_lager = 2.; p.sak_v = v;
    (f, p)
}
/// Greppet framför magen: armens vinkel och hur långt in axeln flyttas. Armens rot ligger på den bruna kroppen vid sidan av saken, så att
/// den växer ihop med kroppen, och bara klöven ligger på sakens kant (Sanna 2026-12-25: "polish arm and bulle"; förr låg hela armen på bullen)
pub const GREPP: [f64; 2] = [-135., 58.];
/// saken framför magen, lyft från y[0] till y[1] (upp 0–1). tva: båda klövarna håller, en på var sida. Annars bara vänster (höger vinkar)
pub fn fram_haller((f, mut p): Fp, y: [f64; 2], upp: f64, tva: bool) -> Fp {
    p.sak_grepp = 1.;
    let b = &mut p.bas;
    b.hall[0] = 1.; b.hand = 1.; b.klapp = GREPP[1]; b.arm_y = mix(y[0], y[1], upp);
    for i in 0..if tva { 2 } else { 1 } { b.fram[i] = 1.; b.armar[i] = GREPP[0] - f.armar[i]; }
    (f, p)
}
/// springer x0 → x1 på d s. hall: saken högt i vänster hand, i den vinkeln (armarna pendlar då inte)
pub fn springer(s: f64, x0: f64, x1: f64, d: f64, ut: f64, hall: Option<f64>, t: f64) -> (f64, Fp) {
    let g = gang(s, x0, x1, d, 0.25, ut, 150., 1.25);
    let (x, (f, mut p)) = (g.0, g.3);
    p.bas.luta += 5. * (x1 - x0).signum() * (1. - e(s, d - 0.5, d));   // framåtlutad i farten
    let Some(v) = hall else { return (x, (f, p)) };
    p.bas.gang = 0.;
    (x, haller((blinka(f, t), p), 44. + 3. * (2. * PI * 3. * s).sin(), 1., v))
}
/// den lilla glada dansen (1,4 s), seriens ritual efter landningen (i-slagen): båda armarna upp (över 45 grader, annars göms de bakom kroppen), och en gungning åt varje håll
pub fn gladdans(s: f64, t: f64) -> Fp {
    let (k, g) = (stund(s, 0.05, 1.5, 0.25), (2. * PI * 0.77 * (s - 0.1)).sin());
    let arm = |i: usize, h: f64| move |f: &ella::Ansikte, p: &kritan::rigg::Pose| R.satt(f, p, i, h, k);
    let (f, mut p) = bas(bas(min(star_fp(0., [0., 0.], t), "jatteglad", e(s, 0., 0.3)), arm(0, 62. + 12. * g)), arm(1, 62. - 12. * g));
    p.bas.luta += 6. * g * k; p.bas.lyft -= 20. * g.abs() * k; p.bas.strack += 0.02 * g.abs() * k;
    (f, p)
}
pub(crate) fn alg_f3(s: f64) -> f64 { if s < 0.8 { HEMMA } else { fard(s - 0.8, HEMMA, 2700., 3.6, 0.4, 0.) } }

impl M {
    /// tittar upp mot bokstaven
    pub fn pa_market(&self, t: f64) -> Fp { star_fp(-0.4, [-12., -8.], t) }
    /// tittar ner i väskan, k 0–1
    pub fn pa_vaskan(&self, k: f64, t: f64) -> Fp { star_fp(-0.5 * k, [-13. * k, 4. * k], t) }
    /// motorns steg för slaget. Skämten ligger före, i Bokstav::algen
    pub fn steget(&self, t: f64, sl: &Slag, s: f64) -> Option<Alg> {
        let d = sl.d;
        if let Some((i, steg)) = slinga(sl.id) {
            let tg = &self.f.ting[i - 1];
            let sak = Some(tg.tal);
            let glad = |k: f64| min(star_fp(-0.15, [-9., -9.], t), "jatteglad", k);
            return Some(match (steg, i) {
                // a idén: ögonen åt sidan, klurig min, ett litet huk, och iväg
                (b'a', _) => if s < 0.9 { let (f, mut p) = min(star_fp(0.35 * tg.ut * e(s, 0.1, 0.5), [12. * tg.ut * e(s, 0.1, 0.4), -4.], t), "klurig", stund(s, 0.15, 0.9, 0.15));
                                p.bas.strack -= 0.06 * puls(s, 0.55, 0.9); (HEMMA, (f, p), None) }
                             else { let (x, fp) = springer(s - 0.9, HEMMA, if tg.ut > 0. { UTE_H } else { UTE_V }, 1.4, 0., None, t); (x, fp, None) },
                // b letar: tom bild
                (b'b', _) => return None,
                // c in med saken högt, alltid från vänster: bromsar med kroppen bakåt och gungar till
                // med charm kommer älgen från samma håll som den sprang ut åt
                (b'c', _) => if s < 1.7 { let hoger = self.f.charm && tg.ut > 0.; let (x, (f, mut p)) = springer(s, if hoger { UTE_H } else { UTE_V }, HEMMA, 1.7, 0.45, Some(tg.v), t);
                                p.bas.luta -= if hoger { -9. } else { 9. } * puls(s, 1.25, 1.75); p.bas.strack -= 0.05 * puls(s, 1.45, 1.9); (x, min((f, p), "jatteglad", e(s, 1.2, 1.5)), sak) }
                             else { let (f, mut p) = haller(glad(1.), 48. + 8. * puls(s, 1.7, 2.3), 1., tg.v); p.bas.strack += 0.03 * puls(s, 1.7, 2.2); (HEMMA, (f, p), sak) },
                (b'd', _) => (HEMMA, haller(glad(1. - e(s, d - 0.5, d - 0.2)), 50. + 2.5 * (2. * PI * 0.9 * s).sin(), 1., tg.v), sak),
                // e visar saken för bokstaven: tittar på saken, sedan upp, saken vickar i handen under pausen. Efter svaret: glad, eller tveksam (fel sak)
                (b'e', _) => { let j = self.f.ja_s[i - 1]; let pausen = stund(s, 1.4, j - 0.2, 0.3);
                    let (f, mut p) = haller(bl(star_fp(-0.2, [-9., -6.], t), self.pa_market(t), e(s, 0.9, 1.4)), 50. + 8. * e(s, 0.9, 1.4) + 4. * (2. * PI * 1.1 * s).sin() * pausen, 1., tg.v);
                    p.sak_v = tg.v + 9. * (2. * PI * 1.1 * s).sin() * pausen;
                    (HEMMA, min((f, p), if i == FEL { "skeptisk" } else { "jatteglad" }, e(s, j + 0.5, j + 0.8)), sak) }
                (b'f', FEL) => (HEMMA, bas(haller(min(star_fp(0., [0., 0.], t), "skeptisk", 1.), 50., 1., tg.v), |f, p| R.skaka_huvud(f, p, s - 0.9, 1.7, 2.)), sak),
                (b'f', _) => (HEMMA, haller(min(star_fp(0., [0., 0.], t), "jatteglad", 1.), 52., 1., tg.v), sak),
                // g kastet: ett litet huk med armen lite ner, sedan sträcker älgen på sig och armen far upp, handen släpper mitt i svingen
                (b'g', _) if i != FEL => { let h = 52. - 14. * e(s, 0.0, 0.4) + 46. * e(s, 0.45, 0.7);
                    let (f, mut p) = haller(star_fp(-0.35, [-12., -3. - 8. * e(s, 0.5, 0.8)], t), h, 1. - e(s, 0.95, 1.4), tg.v);
                    p.bas.luta += 4. * puls(s, 0.05, 0.5) - 6. * puls(s, 0.45, 1.1); p.bas.strack += -0.05 * puls(s, 0.1, 0.5) + 0.05 * puls(s, 0.45, 0.9); p.bas.lyft -= 26. * puls(s, 0.5, 0.85);
                    let har = s < SLAPP - 1e-6;
                    if !har { p.bas.hall[0] = 0.; }
                    (HEMMA, (f, p), har.then_some(tg.tal)) }
                (b'i', _) if self.f.charm => (HEMMA, gladdans(s - 0.2, t), None),
                (b'i', 2) => (HEMMA, mallig(s + 0.2), None),
                (b'i', 4) => (HEMMA, klurig(s + 0.1), None),
                (b'i', _) => { let (f, mut p) = gladhopp(s + 0.35); p.bas.lyft *= 0.6; (HEMMA, (f, p), None) }      // lägre: hornen når annars bildens överkant
                _ => (HEMMA, star_fp(0., [0., 0.], t), None),
            });
        }
        let ute = self.f.alg_ute;
        let (x, fp) = match sl.id {
            "a1" => if s < 2.6 { springer(s, UTE_H, HEMMA, 2.6, 0.5, None, t) } else { (HEMMA, vinka(star_fp(0., [0., 0.], t), s - 2.9, stund(s, 2.9, 5.0, 0.3))) },
            "a2" => (HEMMA, min(self.pa_vaskan(e(s, 1.6, 2.1), t), "jatteglad", stund(s, 0.4, 1.7, 0.3))),
            "a4" => (HEMMA, bas(min(self.pa_market(t), "jatteglad", stund(s, 2.4, 5.0, 0.3)), |f, p| R.nicka(f, p, s - 2.8, 1.3, 2.))),
            "f2" => (HEMMA, min(self.pa_vaskan(1., t), "jatteglad", e(s, 1.9, 2.2))),
            "f3" => if s < 0.8 { (HEMMA, star_fp(0.45, [12., 0.], t)) } else { (alg_f3(s), gang(s - 0.8, HEMMA, 2700., 3.6, 0.4, 0., 112.5, 1.).3) },
            "g1" => if s < 3.0 { (self.alg_g1(s), gang(s, -330., ute, 3.0, 0., 0.5, 112.5, 1.).3) }
                    else { let v = lin(s, &[(3.0, 0.), (3.4, 1.), (4.0, 1.), (4.5, -1.), (5.2, -1.)]); let (f, mut p) = min(star_fp(0.45 * v, [12. * v, -2.], t), "jatteglad", stund(s, 3.3, 5.6, 0.3));
                          if self.f.bonk { p.bas.lyft -= 34. * puls(s, BONK, BONK + 0.4); p.bas.luta += 4. * puls(s, BONK, BONK + 0.5); }
                          (ute, (f, p)) },
            "g2" => (ute, min(star_fp(0.4, [11., 1.], t), "klurig", stund(s, 0.5, 4.6, 0.4))),
            "g3" => (ute, min(star_fp(0.5, [13., 1.], t), "overraskad", stund(s, 0.9, 2.2, 0.2))),
            "g4" => (ute, min(star_fp(0.5, [13., 2.], t), "jatteglad", stund(s, 0.5, 5.4, 0.3))),
            "h2" => (ute, vinka(star_fp(0., [0., 0.], t), s - 0.5, stund(s, 0.5, 5.9, 0.4))),
            _ => (if self.ute(t) { ute } else { HEMMA }, star_fp(0., [0., 0.], t)),
        };
        Some((x, fp, None))
    }
}
