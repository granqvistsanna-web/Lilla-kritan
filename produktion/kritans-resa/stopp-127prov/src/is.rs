//! Isens effekter till 106 Bussen till isen: snöfall, imma på rutan, valens stråle och snö som rasar. Rena funktioner av tiden.
//! STOPP=is visar alla fyra (IsProv). Utkast av Kimi 2026-12-22, granskat och rättat.
use crate::{mjuk, sl, HEIGHT, WIDTH};
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use std::f64::consts::PI;

/// en flinga (x, y, r): går runt när den är helt under bilden, och börjar om helt ovanför
fn flinga(i: f64, t: f64) -> (f64, f64, f64) {
    let r = 5. + 10. * sl(i);
    let kant = r + 2.;   // med kritkanten
    let y = (t * (55. + 6.5 * (r - 5.)) + sl(i + 2.) * 9999.).rem_euclid(HEIGHT as f64 + 2. * kant) - kant;
    let x = sl(i + 3.) * WIDTH as f64 + (12. + 18. * sl(i + 4.)) * (2. * PI * t / (3. + 3. * sl(i + 5.)) + 6. * sl(i + 6.)).sin();
    (x, y, r)
}

pub fn snofall<'a>(t: f64, styrka: f64) -> Svgr<'a> {
    if styrka <= 0. { return Svgr::empty(); }
    let mut ut: Vec<Svgr<'a>> = vec![];
    for i in 0..60 { let i = i as f64;
        let (x, y, r) = flinga(i, t);
        ut.push(fframes::svgr!(<circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke="#C9DCEB" stroke-width="2" />));
    }
    fframes::svgr!(<g opacity={styrka}>{ut}</g>)
}

pub fn imma<'a>(x: f64, y: f64, r: f64, u: f64, kvar: f64) -> Svgr<'a> {
    if u <= 0. || kvar <= 0. { return Svgr::empty(); }
    // växer klart på 0,9 s; krymper inåt från kanten samtidigt som den tonas bort
    let rr = r * mjuk(u / 0.9) * (0.35 + 0.65 * kvar);
    // en enda mjuk toning: inga ringar och ingen hård kant mot mörka djur
    fframes::svgr!(<g opacity={0.72 * kvar}>
        <radialGradient id="imma"><stop offset="0" stop-color="#EEF6FB" stop-opacity="1" /><stop offset="0.45" stop-color="#EEF6FB" stop-opacity="0.82" /><stop offset="0.75" stop-color="#EEF6FB" stop-opacity="0.32" /><stop offset="1" stop-color="#EEF6FB" stop-opacity="0" /></radialGradient>
        <circle cx={x} cy={y} r={1.15 * rr} fill="url(#imma)" />
    </g>)
}

// ballistisk droppe: None före avfärd och efter landning, annan (x, y)
fn strale_droppe(x: f64, y: f64, i: f64, u: f64) -> Option<(f64, f64)> {
    let lt = 1.1 * sl(i + 1.);   // lämnar blåshålet under de första 1,1 s
    let t = u - lt;
    if t < 0. { return None; }
    let h = 300. + 80. * sl(i + 3.);
    let tid = 0.9 + 0.35 * sl(i + 2.);
    if t >= tid { return None; }
    // startfart och tyngd så att toppen blir h vid tid/2 och landningen vid tid
    let g = 8. * h / (tid * tid);
    let vy = 4. * h / tid;
    let dx = (2. * sl(i + 4.) - 1.) * 160. * (t / tid);
    let dy = vy * t - 0.5 * g * t * t;
    Some((x + dx, y - dy))
}

/// en droppe som pekar dit den far, rund när den vänder: ljus uppifrån, tunn kant
fn vattendroppe<'a>(x: f64, y: f64, r: f64, v: [f64; 2], op: f64) -> Svgr<'a> {
    let fart = (v[0].hypot(v[1]) / 900.).min(1.);
    let (h, vr) = (r * (1.05 + 0.75 * fart), (-v[0]).atan2(v[1]).to_degrees());
    let d = format!("M0 {:.1} C{:.1} {:.1} {r:.1} {:.1} {r:.1} 0 A{r:.1} {r:.1} 0 0 1 {:.1} 0 C{:.1} {:.1} {:.1} {:.1} 0 {:.1} Z", -h, 0.3 * r, -h, -0.6 * r, -r, -r, -0.6 * r, -0.3 * r, -h, -h);
    fframes::svgr!(<g opacity={op} transform={format!("translate({x:.1} {y:.1})")}>
        <path transform={format!("rotate({vr:.1})")} d={d} fill="#8FD6F2" stroke="#4BA9D3" stroke-width={(0.1 * r).max(1.4)} stroke-linejoin="round" />
        <ellipse cx={-0.3 * r} cy={-0.25 * r} rx={0.24 * r} ry={0.32 * r} fill="#FFFFFF" opacity="0.85" /></g>)
}

/// valens blåshål, i riggens px
pub fn blashal<'a>() -> Svgr<'a> {
    fframes::svgr!(<g transform="rotate(-2 290 292)"><ellipse cx="290" cy="294" rx="37" ry="13" fill="#7FA9C0" /><ellipse cx="290" cy="292" rx="31" ry="9" fill="#17354A" /></g>)
}

pub fn strale<'a>(x: f64, y: f64, u: f64) -> Svgr<'a> {
    if !(0. ..2.4).contains(&u) { return Svgr::empty(); }
    // själva strålen: mjuka band ur hålet som böjer sig utåt som en fontän, smalnar när den tar slut
    let kraft = mjuk(u / 0.25) * (1. - mjuk((u - 1.05) / 0.55));
    let band: Vec<Svgr<'a>> = [(-0.62, 0.86), (0.62, 0.86), (-0.3, 0.96), (0.3, 0.96), (0., 1.)].iter().enumerate().map(|(i, &(k, hh))| {
        let topp = 285. * hh * (0.25 + 0.75 * mjuk(u / 0.45)) * (0.35 + 0.65 * kraft) * (1. + 0.03 * (17. * u + 2. * i as f64).sin());
        let ut = 120. * k * (0.4 + 0.6 * mjuk(u / 0.5));
        let (b0, b1) = (11. * kraft, 24. * kraft);   // halva bredden vid hålet och uppe
        let f = if i == 4 { "strale3" } else if i > 1 { "strale2" } else { "strale1" };
        fframes::svgr!(<path d={format!("M{:.1} {y:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} A{b1:.1} {b1:.1} 0 0 1 {:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {y:.1} Z", x + 0.3 * ut - b0,
            x + 0.3 * ut - b0, y - 0.6 * topp, x + 0.55 * ut - b1, y - topp, x + ut - b1, y - topp, x + ut + b1, y - topp, x + 0.55 * ut + b1, y - 0.9 * topp, x + 0.3 * ut + b0, y - 0.5 * topp, x + 0.3 * ut + b0)} fill={format!("url(#{f})")} opacity={kraft} />)
    }).collect();
    let mut ut: Vec<Svgr<'a>> = vec![];
    for i in 0..70 { let i = i as f64;
        let Some((px, py)) = strale_droppe(x, y, i, u) else { continue };
        let Some((qx, qy)) = strale_droppe(x, y, i, u + 0.004).or(strale_droppe(x, y, i, u - 0.004).map(|(a, b)| (2. * px - a, 2. * py - b))) else { continue };
        let t = u - 1.1 * sl(i + 1.);
        let tid = 0.9 + 0.35 * sl(i + 2.);
        let r = (6. + 13. * sl(i + 5.).powi(2)) * (1. - 0.35 * mjuk((t / tid - 0.65) / 0.35));
        let op = mjuk((t / tid - 0.12) / 0.15) * (1. - mjuk((t / tid - 0.75) / 0.25));
        ut.push(vattendroppe(px, py, r, [(qx - px) / 0.004, (qy - py) / 0.004], op));
    }
    let (y0, y1) = (y - 290., y);
    let ton: Vec<Svgr<'a>> = [("strale1", "#8FD0EE"), ("strale2", "#A9DFF5"), ("strale3", "#DDF4FC")].iter().map(|&(id, f)| fframes::svgr!(<linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={y0} y2={y1}>
        <stop offset="0" stop-color={f} stop-opacity="0" /><stop offset="0.45" stop-color={f} stop-opacity="0.75" /><stop offset="1" stop-color={f} stop-opacity="0.95" /></linearGradient>)).collect();
    fframes::svgr!(<g>{ton}{band}{ut}</g>)
}

/// en mjuk snöklump, lite ojämn, med blå undersida
fn klump<'a>(x: f64, y: f64, r: f64, i: f64, vr: f64, op: f64) -> Svgr<'a> {
    let d = (0..=20).map(|k| { let v = 2. * PI * k as f64 / 20.; let q = r * (1. + 0.09 * (3. * v + i).sin() + 0.06 * (5. * v + 2. * i).sin()); format!("{}{:.1} {:.1}", if k == 0 { "M" } else { "L" }, 1.12 * q * v.cos(), 0.88 * q * v.sin()) }).collect::<String>();
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1})")} opacity={op}>
        <path d={d.clone()} transform={format!("rotate({vr:.1})")} fill="#C6DDEB" /><path d={d} transform={format!("translate({:.1} {:.1}) rotate({vr:.1}) scale(0.86)", -0.05 * r, -0.13 * r)} fill="#FDFEFF" /></g>)
}
/// snön glider av drivan: klumpar som släpper från dess kant där den är just då, rullar utåt och faller till marken.
/// driva(u) = (mitten, bredden, toppen) u s efter start, golv = marken; klart efter 2,6 s
pub fn snoras<'a>(driva: impl Fn(f64) -> (f64, f64, f64), golv: f64, u: f64) -> Svgr<'a> {
    if !(0. ..2.6).contains(&u) { return Svgr::empty(); }
    let mut ut: Vec<Svgr<'a>> = vec![];
    for i in 0..46 { let i = i as f64;
        let k = 2. * ((i * 0.618) % 1.) - 1.;
        let fran = 1.35 * (0.35 * (1. - k.abs()) + 0.65 * sl(i + 9.));
        let w = u - fran; if w < 0. { continue; }
        let (x, b, topp) = driva(fran);
        let r = 9. + 17. * sl(i + 2.).powi(2);
        let y0 = (topp + (golv - topp) * k.powi(2) * 0.8 + 20.).min(golv - 0.5 * r);
        let tid = (2. * (golv - 0.5 * r - y0).max(1.) / 1150.).sqrt();
        let x1 = x + 0.5 * b * k + k * 120. * w.min(tid);
        ut.push(klump(x1, (y0 + 575. * w * w).min(golv - 0.5 * r + 8. * sl(i + 6.)), r * mjuk(w / 0.12), i, 200. * k * w.min(tid), 1. - mjuk((w - tid - 0.15) / 0.5)));
    }
    fframes::svgr!(<g>{ut}</g>)
}
/// björnen skakar av sig: små klumpar som far ut från huvudet och ryggen i bågar (1 s)
pub fn skaksno<'a>(x: f64, y: f64, b: f64, golv: f64, u: f64) -> Svgr<'a> {
    let ut: Vec<Svgr<'a>> = (0..26).filter_map(|i| { let i = i as f64; let w = u - 0.45 * sl(i + 9.); if !(0. ..0.85).contains(&w) { return None; }
        let k = 2. * ((i * 0.618) % 1.) - 1.;
        let (px, py) = (x + 0.5 * b * k + (230. * k + 60. * (sl(i + 4.) - 0.5)) * w, y + 0.12 * b * k * k - (170. + 150. * sl(i + 5.)) * w + 520. * w * w);
        if py > golv { return None; }
        Some(klump(px, py, (4. + 7. * sl(i + 2.)) * mjuk(w / 0.08), i, 260. * k * w, 1. - mjuk((w - 0.5) / 0.35))) }).collect();
    fframes::svgr!(<g>{ut}</g>)
}
/// pudersnö: mjuka vita moln som väller ut och tonas bort (1,1 s)
pub fn puder<'a>(x: f64, y: f64, b: f64, u: f64) -> Svgr<'a> {
    if !(0. ..1.1).contains(&u) { return Svgr::empty(); }
    let ut: Vec<Svgr<'a>> = (0..9).map(|i| { let i = i as f64; let k = (i - 4.) / 4.; let q = mjuk(u / 1.1).sqrt();
        fframes::svgr!(<circle cx={x + 0.5 * b * k * (0.75 + 0.35 * q)} cy={y - (14. + 30. * sl(i + 3.)) * q} r={(0.17 + 0.08 * sl(i)) * b * (0.55 + 0.6 * q)} fill="url(#puder)" />) }).collect();
    fframes::svgr!(<g opacity={0.95 * mjuk(u / 0.12) * (1. - mjuk((u - 0.3) / 0.8))}>
        <radialGradient id="puder"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95" /><stop offset="0.55" stop-color="#F7FBFD" stop-opacity="0.6" /><stop offset="1" stop-color="#F7FBFD" stop-opacity="0" /></radialGradient>{ut}</g>)
}

pub struct IsProv;

impl Video for IsProv {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(6.) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::from(vec![]) }
    fn render_frame<'a>(&'a self, frame: Frame, _ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let t = frame.seconds() as f64; fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill="#A9CDE6" />
        <rect y="760" width="1920" height="320" fill="#F4F8FB" />
        {snofall(t, 0.9)}
        {strale(1400., 700., t - 0.5)}
        {snoras(|_| (900., 420., 480.), 800., t - 1.0)}
        {imma(380., 520., 150., t - 0.8, 1. - mjuk((t - 4.) / 1.5))}
    </svg>) }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn strale_haller_sig_inom_granser() {
        for i in 0..70 { let i = i as f64;
            for k in 0..=2400 { let u = k as f64 * 0.001;
                if let Some((px, py)) = strale_droppe(1400., 700., i, u) {
                    assert!((px - 1400.).abs() <= 170.);
                    assert!(py >= 700. - 380. && py <= 700.);
                }
            }
            assert!(strale_droppe(1400., 700., i, 2.4).is_none());
        }
    }

    #[test]
    fn flingan_gar_runt_utanfor_bilden() {
        for i in 0..60 { let i = i as f64;
            let mut fore = flinga(i, 0.);
            for k in 1..4000 { let nu = flinga(i, k as f64 * 0.01);
                if nu.1 < fore.1 { assert!(fore.1 > HEIGHT as f64 + fore.2 && nu.1 < -nu.2, "flinga {i}: {} -> {}", fore.1, nu.1); }
                fore = nu;
            }
        }
    }
}
