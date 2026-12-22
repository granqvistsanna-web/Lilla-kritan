//! Isens effekter till 106 Bussen till isen: snöfall, imma på rutan, valens stråle och snö som rasar. Rena funktioner av tiden.
//! STOPP=is visar alla fyra (IsProv). Utkast av Kimi 2026-12-22, granskat och rättat.
use crate::{droppe, mjuk, sl, HEIGHT, WIDTH};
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

pub fn strale<'a>(x: f64, y: f64, u: f64) -> Svgr<'a> {
    if !(0. ..2.4).contains(&u) { return Svgr::empty(); }
    let mut ut: Vec<Svgr<'a>> = vec![];
    for i in 0..70 { let i = i as f64;
        let Some((px, py)) = strale_droppe(x, y, i, u) else { continue };
        let t = u - 1.1 * sl(i + 1.);
        let tid = 0.9 + 0.35 * sl(i + 2.);
        let r = (7. + 13. * sl(i + 5.)) * (1. - 0.45 * mjuk((t / tid - 0.65) / 0.35));
        let op = mjuk(t / 0.1) * (1. - mjuk((t / tid - 0.7) / 0.3));
        ut.push(droppe(px, py, r, 1.2, op));
    }
    fframes::svgr!(<g>{ut}</g>)
}

/// snön rasar av en rygg: b = ryggens bredd, y = ryggens högsta punkt, u = s sedan start, klart efter 1,4 s
pub fn snoyr<'a>(x: f64, y: f64, b: f64, u: f64) -> Svgr<'a> {
    if !(0. ..1.4).contains(&u) { return Svgr::empty(); }
    let mut ut: Vec<Svgr<'a>> = vec![];
    for i in 0..44 { let i = i as f64;
        let w = u - 0.55 * sl(i + 9.); if w < 0. { continue; }   // klumparna släpper olika tidigt, annars faller de som ett band
        let k = 2. * ((i * 0.618) % 1.) - 1.;   // plats längs ryggen, -1..1
        let q = w / 0.85; if q >= 1. { continue; }
        let r = (8. + 16. * sl(i + 2.)) * mjuk(w / 0.08) * (1. - 0.45 * q);
        let cx = x + 0.5 * b * k + k * (40. + 50. * sl(i + 4.)) * q;
        let cy = y + 0.16 * b * k * k - 60. * sl(i + 5.) * q + (190. + 80. * sl(i + 3.)) * q * q;
        ut.push(fframes::svgr!(<circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#C9DCEB" stroke-width="2" opacity={1. - mjuk((q - 0.6) / 0.4)} />));
    }
    fframes::svgr!(<g>{ut}</g>)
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
        {snoyr(900., 480., 420., t - 1.0)}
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
