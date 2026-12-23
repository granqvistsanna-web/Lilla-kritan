//! Discot (golvet, ljuset, kulan) och slutet i lila där versalen och gemenen dansar på klossarna.
use crate::bild::*;
use crate::film::*;
use crate::lage::*;
use crate::lek::{self, SLAG};
use crate::tid::*;
use abc_klossar::{Kam, Kloss};
use fframes::{FFramesContext, Svgr, svgr};
use std::f64::consts::PI;

const LJUSF: [&str; 6] = ["#FFC2D9", "#FFE19A", "#C4E0FF", "#DCC8FF", "#C6EFD3", "#FFD2B8"];
const GOLVF: [&str; 6] = ["#F7A6C4", "#FFD36E", "#9CC8F5", "#C3A8F2", "#9EDDB3", "#FFB98F"];
/// ljusfläckarna: [x, y, rx, ry, svep, period, fas]
const FLACK: [[f64; 7]; 6] = [[330., 320., 160., 115., 220., 11., 0.], [1580., 300., 150., 110., 200., 13., 2.], [960., 470., 180., 100., 380., 15., 4.],
    [420., 900., 260., 60., 260., 12., 1.], [1450., 910., 270., 62., 280., 14., 3.], [960., 990., 300., 56., 420., 16., 5.]];
fn hex(c: &str) -> [f64; 3] { [1, 3, 5].map(|i| u8::from_str_radix(&c[i..i + 2], 16).unwrap() as f64) }
fn blanda(a: [f64; 3], b: [f64; 3], k: f64) -> [f64; 3] { std::array::from_fn(|i| lerp(a[i], b[i], k).round()) }
fn rgb(c: [f64; 3]) -> String { format!("rgb({},{},{})", c[0], c[1], c[2]) }

impl Ritare {
    /// (hur mycket disco 0–1, det bakom klossarna, kulan)
    pub fn disco<'a>(&self, ctx: &FFramesContext<'a, '_>, f: &Film, t: f64) -> (f64, Svgr<'a>, Svgr<'a>) {
        let d0 = f.disco.start + 0.1; let ner = kl((t - f.disco.kula) / 1.1);
        if f.disco.start == 0. || (t < d0 - 0.3 && ner <= 0.) { return (0., Svgr::empty(), Svgr::empty()); }
        let inn = in_ut(del([d0 - 0.3, d0 + 0.9], t)); let [lut, ky] = kula_vid(f, t);
        // golvets rutor byter färg varje takt, några lyser upp mot vitt i en mjuk båge
        let d = t - f.disco.start + 32. * SLAG; let takt = (d / (4. * SLAG)).floor(); let kb = kl((d - takt * 4. * SLAG) / 0.6); let bg = (PI * (d / (4. * SLAG) - takt)).sin().powi(2); let takt = takt as i64;
        let farg = |l: &[&str; 6], i: i64| blanda(hex(l[i.rem_euclid(6) as usize]), hex(l[(i + 1).rem_euclid(6) as usize]), kb);
        let rad = |j: f64| GOLV + 4. + (1100. - GOLV) * (1.5f64.powf(j) - 1.) / (1.5f64.powi(4) - 1.);
        let at = |xb: f64, y: f64| 960. + (xb - 960.) * (y - (GOLV - 1500.)) / (1080. - (GOLV - 1500.));
        let mut rutor: Vec<Svgr<'a>> = vec![]; let mut n = 0;
        for j in 0..4i64 { for i in -6..6i64 {
            let (y0, y1, xa) = (rad(j as f64), rad(j as f64 + 1.), 960. + i as f64 * 250.); let xb = xa + 250.;
            if at(xb, y0) < -60. || at(xa, y0) > 1980. { continue; }
            let tand = ((i + 6) * 3 + j * 5 + takt * 4) % 5 == 0; let c = farg(&GOLVF, n + takt); n += 1;
            let c = if tand { blanda(c, [255.; 3], 0.45 * bg) } else { c };
            rutor.push(svgr!(<path d={format!("M{} {a}L{} {a}L{} {b}L{} {b}Z", at(xa, y0) + 3., at(xb, y0) - 3., at(xb, y1) - 4., at(xa, y1) + 4., a = y0 + 2., b = y1 - 3.)} fill={rgb(c)} opacity={(0.72 + if tand { 0.28 * bg } else { 0. }) * inn} />));
        } }
        let kaglor: Vec<Svgr<'a>> = [-50., -25., 0., 25., 50.].iter().enumerate().map(|(i, v)| svgr!(<path d="M-16 0L16 0L230 1150L-230 1150Z" fill={["url(#kagla-g0)", "url(#kagla-g1)", "url(#kagla-g2)"][i % 3]}
            transform={format!("translate(960 {ky:.1}) rotate({:.2})", v + 9. * (2. * PI * t / 12. + i as f64 * 1.7).sin())} />)).collect();
        let flackar: Vec<Svgr<'a>> = FLACK.iter().enumerate().map(|(i, [x, y, rx, ry, sv, per, fas])| svgr!(<ellipse cx={x + sv * (2. * PI * t / per + fas).sin()} cy={y + 0.15 * sv * (2. * PI * t / (per * 0.7) + fas).sin()} rx={*rx} ry={*ry}
            fill={rgb(farg(&LJUSF, i as i64 + takt - 1))} filter="url(#ljus)" opacity={0.85 * inn} />)).collect();
        // kulans ljusprickar sveper lugnt över väggen
        let prickar: Vec<Svgr<'a>> = (0..26).filter_map(|i| { let fi = i as f64; let a = 2. * PI * fi / 26. + 2. * PI * (t - d0) / 24.; let r = 300. + ((i * 197) % 640) as f64; let y = 430. + 0.32 * r * a.cos();
            let k = inn * kl((GOLV - 20. - y) / 60.) * (0.7 + 0.25 * (t * 1.3 + fi).sin());
            (k > 0.).then(|| svgr!(<circle cx={960. + r * a.sin()} cy={y} r={14. + ((i * 7) % 12) as f64} fill={if i % 3 > 0 { "#FFFFFF" } else { LJUSF[i % 6] }} filter="url(#mjuk)" opacity={k} />)) }).collect();
        let bak = if inn > 0. { svgr!(<g>
            <defs>
                <filter id="ljus" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="30" /></filter>
                <filter id="rutsken" x="-0.2" y="-0.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="1.2" /></filter>
                <filter id="kaglasken" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="10" /></filter>
                <linearGradient id="kagla-g0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB3CF" stop-opacity=".8" /><stop offset=".6" stop-color="#FFB3CF" stop-opacity=".35" /><stop offset="1" stop-color="#FFB3CF" stop-opacity="0" /></linearGradient>
                <linearGradient id="kagla-g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A" stop-opacity=".8" /><stop offset=".6" stop-color="#FFE08A" stop-opacity=".35" /><stop offset="1" stop-color="#FFE08A" stop-opacity="0" /></linearGradient>
                <linearGradient id="kagla-g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D2FF" stop-opacity=".8" /><stop offset=".6" stop-color="#A9D2FF" stop-opacity=".35" /><stop offset="1" stop-color="#A9D2FF" stop-opacity="0" /></linearGradient>
            </defs>
            <g filter="url(#rutsken)"><rect y="752" width="1920" height="330" fill="#4A3F4F" opacity={0.55 * inn} />{rutor}</g>
            <g filter="url(#kaglasken)" opacity={0.6 * inn}>{kaglor}</g>
            {flackar}{prickar}
        </g>) } else { Svgr::empty() };
        (inn, bak, if ner > 0. { self.kula(ctx, t - f.disco.kula, lut, ky) } else { Svgr::empty() })
    }

    /// silverkulan på sitt snöre: rutorna ligger på en sfär som snurrar ett lugnt varv på 18 slag
    fn kula<'a>(&self, ctx: &FFramesContext<'a, '_>, u: f64, lut: f64, y: f64) -> Svgr<'a> {
        const R: f64 = 293.;
        let Some(im) = ctx.get_image("discokula.png") else { return Svgr::empty() };
        let a = 2. * PI * u / (18. * SLAG); let (dl, h) = (2. * PI / 24., PI / 11.);
        let rutor: Vec<Svgr<'a>> = (0..11 * 24).filter_map(|n| { let (i, j) = ((n / 24) as f64, (n % 24) as f64); let m = j * dl + a + dl / 2.; let q = m.sin().atan2(m.cos());
            if q.abs() >= PI / 2. + dl / 2. { return None; }
            let (v0, v1, vm) = (i * h + 0.06 * h, (i + 1.) * h - 0.06 * h, (i + 0.5) * h); let x = |v: f64, k: f64| R * v.sin() * (q + (k - 0.5) * dl).clamp(-PI / 2., PI / 2.).sin(); let y = |v: f64| -R * v.cos();
            let slump = ((i * 12.9898 + j * 78.233).sin() * 43758.5453).abs().fract();
            let d = format!("M{:.1} {:.1}L{:.1} {:.1}L{:.1} {:.1}L{:.1} {:.1}L{:.1} {:.1}L{:.1} {:.1}Z", x(v0, 0.06), y(v0), x(v0, 0.94), y(v0), x(vm, 0.94), y(vm), x(v1, 0.94), y(v1), x(v1, 0.06), y(v1), x(vm, 0.06), y(vm));
            Some(svgr!(<path d={d} fill={["#D6DAEE", "#E4E7F8", "#BFC4D8", "#F8F8FF", "#CDD2E8"][(slump * 5.) as usize]} />)) }).collect();
        svgr!(<g transform={format!("rotate({lut:.2} 960 -200) translate(960 {y:.1})")}>
            <defs>
                <filter id="silver" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".38 .75 .12 0 .02  .38 .75 .12 0 .04  .4 .78 .13 0 .08  0 0 0 1 0" /></filter>
                <radialGradient id="kulskugga-g" cx=".4" cy=".36" r=".68"><stop offset=".45" stop-color="#8F96B8" stop-opacity="0" /><stop offset="1" stop-color="#7F86AC" stop-opacity=".42" /></radialGradient>
            </defs>
            <path d="M0 -800L0 -217.8" stroke="#A6A6A6" stroke-width="4" stroke-linecap="round" />
            <image href={im.href()} width="1024" height="1024" transform="scale(0.44) translate(-513 -583)" filter="url(#silver)" />
            <g transform="scale(0.44)">
                <circle r="296" fill="#ABB0C6" />
                <g filter="url(#boil)">{rutor}</g>
                <circle r="296" fill="url(#kulskugga-g)" />
                <g stroke="#fff" stroke-width="7" stroke-linejoin="round" fill="none">
                    <path d="M0 -46 Q6 -8 34 0 Q6 8 0 46 Q-6 8 -34 0 Q-6 -8 0 -46Z" transform="translate(-139 -165) scale(1.15)" fill="#fff" />
                    <path d="M0 -46 Q6 -8 34 0 Q6 8 0 46 Q-6 8 -34 0 Q-6 -8 0 -46Z" transform="translate(149 -152) scale(0.95)" />
                    <path d="M0 -46 Q6 -8 34 0 Q6 8 0 46 Q-6 8 -34 0 Q-6 -8 0 -46Z" transform="translate(-190 60) scale(0.9)" />
                    <path d="M0 -46 Q6 -8 34 0 Q6 8 0 46 Q-6 8 -34 0 Q-6 -8 0 -46Z" transform="translate(162 150) scale(1.05)" />
                </g>
            </g>
        </g>)
    }

    /// Från "Bokstaven": hela bilden i lila med lugna strålar. Versalen och gemenen dansar, hoppar upp på de tre klossarna på sista tonen och säger hej då
    pub fn fdans<'a>(&'a self, ctx: &FFramesContext<'a, '_>, f: &'a Film, t: f64) -> Svgr<'a> {
        let u = t - f.disco.start; if f.disco.start == 0. || u < lek::LILA { return Svgr::empty(); }
        let oppen = 1. - (1. - kl((u - lek::LILA) / 0.6)).powi(2);   // in som en rund öppning
        let stralar: Vec<Svgr<'a>> = (0..12).map(|i| svgr!(<path d="M0 0L-170 -1400L170 -1400Z" transform={format!("rotate({})", i * 30)} />)).collect();
        let k = u - lek::GEMEN;
        let gn: Vec<Svgr<'a>> = [[-1., -0.85, 1.1], [1., -0.95, 1.4], [0.95, 0.2, 0.9]].iter().enumerate().filter_map(|(i, [dx, dy, sk])| { let k = k - 0.08 - i as f64 * 0.07; let p = sk * in_ut(kl(k / 0.18)) * (1. - in_ut(kl((k - 0.45) / 0.35)));
            (p > 0.001).then(|| stjarna([1330. + dx * 230., 660. + dy * 210.], k, p, "#FFF3C4")) }).collect();
        let inne = svgr!(<g>
            <defs><radialGradient id="fd-g"><stop offset="0" stop-color="#fff" stop-opacity=".55" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></radialGradient></defs>
            <rect width="1920" height="1080" fill="#C9B2F4" />
            <g fill="#fff" opacity=".2" transform={format!("translate(960 560) rotate({:.2})", 6. * u)}>{stralar}</g>
            <circle cx="960" cy="560" r={620. + 34. * (2. * PI * u / SLAG).cos()} fill="url(#fd-g)" />
            <ellipse cx="960" cy="950" rx="1080" ry="190" fill="#fff" opacity=".2" />
            <rect width="1920" height="1080" filter="url(#korn)" />
            {self.van(ctx, f, u, t)}
            {self.fd_figur(ctx, f, 0, t)}{self.fd_figur(ctx, f, 1, t)}
            {gn}
            {self.kritiris(f, t)}
        </g>);
        if oppen >= 1. { inne } else { svgr!(<g><clipPath id="fd-oppen"><circle cx="960" cy="583.2" r={(0.76 * oppen * (1920f64.powi(2) + 1080f64.powi(2)).sqrt() / 2f64.sqrt()).max(0.5)} /></clipPath><g clip-path="url(#fd-oppen)">{inne}</g></g>) }
    }

    /// de tre klossarna åker upp underifrån som en scen, med sakerna på plattorna
    fn van<'a>(&'a self, ctx: &FFramesContext<'a, '_>, f: &'a Film, u: f64, t: f64) -> Svgr<'a> {
        let k = u - lek::SIST; if k <= 0. { return Svgr::empty(); }
        let hel = [960., 540., 1.]; let inn = slat(k / 1.3); let sv = (PI * k / SLAG).sin();
        let mut o = vec![Kloss { syns: false, ..Default::default() }; f.s.iter().map(|s| s.ki).max().unwrap() + 1];
        for (s, x) in f.disco.van.iter().zip(VAN_X) { o[f.s[*s].ki] = Kloss { x, y: VAN_Y, s: VAN_S, rx: RX, ..Default::default() }; }
        let saker: Vec<Svgr<'a>> = f.disco.van.iter().enumerate().filter(|(_, s)| !self.dold(f.s[**s].namn)).map(|(n, &i)| { let s = &f.s[i];
            let inne = if n == 1 { self.van_kompis(ctx, f, k, t) } else { let tr = if n == 0 { format!("translate(0 250) scale({} {}) translate(0 -250)", 1. + 0.02 * sv, 1. - 0.035 * sv) } else { format!("rotate({} 0 260)", 3. * sv) }; svgr!(<g transform={tr}>{bilden(ctx, f, s, t)}</g>) };
            svgr!(<g transform={mat(&pa_platta(&o[s.ki], hel, s.platta, s.van))}>{inne}</g>) }).collect();
        let skuggor: Vec<Svgr<'a>> = VAN_X.iter().map(|x| svgr!(<ellipse cx={*x} cy={VAN_Y + 0.62 * VAN_S} rx="205" ry="26" fill="url(#sakskugga-g)" opacity={0.8 * inn.powi(4)} />)).collect();
        svgr!(<g>{skuggor}<g transform={format!("translate(0 {:.1})", van_dy(u))}>{self.klossar.rita(ctx, &o, &Kam::default())}{saker}</g></g>)
    }
    fn van_kompis<'a>(&'a self, ctx: &FFramesContext<'a, '_>, f: &'a Film, k: f64, t: f64) -> Svgr<'a> {
        let r = &f.kompis.rigg; let p = r.blanda_pose(&r.pose0(), &r.vinka(k), in_ut(kl((k - 1.2) / 0.4)));
        figur(ctx, f, &r.blinka(&r.uttryck("jatteglad"), t), &p)
    }

    /// n = 0 versalen, 1 gemenen: dansar med tyngden på slaget, hoppar på orden och in över sin kloss på sista tonen
    fn fd_figur<'a>(&self, ctx: &FFramesContext<'a, '_>, f: &Film, n: usize, t: f64) -> Svgr<'a> {
        let Some(im) = ctx.get_image(&format!("{}-{}.png", f.b.id, ["stor", "liten"][n])) else { return Svgr::empty() };
        let Some((tr, [cx, cy, rx, ry, op], u)) = fd_transform(f, n, t) else { return Svgr::empty() };
        let [hx, hy, r, hh] = f.b.huvud[n]; let i = n as f64;
        let q = 660. / 0.78; let blundar = (u + 1. + i * 0.4) % 2.6 > 2.44;
        let ogon: Vec<Svgr<'a>> = [-1., 1.].iter().map(|s| { let x = hx + s * hh;
            let oga = if blundar { svgr!(<path d={format!("M{} {}q{r} {} {} 0", x - r, hy + 0.3 * r, -1.1 * r, 2. * r)} fill="none" stroke="#231A16" stroke-width={0.34 * r} stroke-linecap="round" />) }
                else { svgr!(<g><ellipse cx={x} cy={hy} rx={r} ry={r} fill="#231A16" /><circle cx={x - 0.32 * r} cy={hy - 0.35 * r} r={0.4 * r} fill="#fff" /></g>) };
            svgr!(<g>{oga}<ellipse cx={x + s * 0.45 * r} cy={hy + 1.25 * r} rx={0.5 * r} ry={0.3 * r} fill="#FF8FA3" opacity="0.75" /></g>) }).collect();
        let oo = mun(f, t); let smil = format!("M{} {a} Q{hx} {} {} {a}", hx - 0.95 * r, hy + 2.92 * r, hx + 0.95 * r, a = hy + 1.92 * r);
        svgr!(<g>
            <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#sakskugga-g)" opacity={op} />
            <g transform={tr}>
                <image href={im.href()} x={-q / 2.} y={-q / 2.} width={q} height={q} />
                {ogon}{munnen(hx, hy + 1.8 * r, r, oo, smil)}
            </g>
        </g>)
    }

    /// svart utanför en vinglig krämvit ring som stänger sig runt versalens ansikte
    fn kritiris<'a>(&self, f: &Film, t: f64) -> Svgr<'a> {
        let i = f.disco.iris; if t < i[0] { return Svgr::empty(); }
        let m = |k: f64| { let k = kl(k); k * k * (3. - 2. * k) };
        let r = if t < i[2] { lerp(1400., 250., m((t - i[0]) / (i[1] - i[0]))) } else { lerp(250., 0., m((t - i[2]) / (i[3] - i[2]))) };
        let [hx, hy, ..] = f.b.huvud[0]; let s = f.b.van_skala[0]; let (cx, cy) = (VAN_X[0] + s * (hx - (f.b.fot[0][0] + f.b.fot[0][1]) / 2.), VAN_TOPP + s * (hy - FD_FOT));
        if r <= 1. { return svgr!(<rect width="1920" height="1080" fill="#101010" />); }
        let ring = (0..=144).map(|j| { let a = j as f64 / 144. * 2. * PI; let rr = r * (1. + 0.07 * (9. * a + t * 0.8).sin()); format!("{}{:.1} {:.1}", if j == 0 { 'M' } else { 'L' }, cx + rr * a.cos(), cy + rr * a.sin()) }).collect::<String>() + "Z";
        svgr!(<g><path d={format!("M-50 -50H1970V1130H-50Z {ring}")} fill="#101010" fill-rule="evenodd" /><path d={ring} fill="none" stroke="#fff8e0" stroke-width={(r / 4.).min(14.)} stroke-linejoin="round" /></g>)
    }
}
const FD_FOT: f64 = 346.;   // bokstavens underkant med kanten
const VAN_S: f64 = 290.;
const VAN_X: [f64; 3] = [654., 960., 1266.];
const VAN_Y: f64 = 852.;
const VAN_TOPP: f64 = VAN_Y - 0.48 * VAN_S;
fn van_dy(u: f64) -> f64 { 480. * (1. - slat((u - lek::SIST) / 1.3)) }

/// bokstaven n (0 versalen, 1 gemenen) vid t: transformen, skuggan [cx, cy, rx, ry, opacitet] och sekunden i discot
pub fn fd_transform(f: &Film, n: usize, t: f64) -> Option<(String, [f64; 5], f64)> {
    let u = t - f.disco.start; let (i, fot) = (n as f64, f.b.fot[n]); let (fm, fb) = ((fot[0] + fot[1]) / 2., fot[1] - fot[0]);
    let fran = if n == 0 { 0. } else { lek::GEMEN }; let k = u - fran; let p = if n == 0 { 1. } else if k <= 0. { 0. } else { 1. - (-10. * k).exp() * (11. * k).cos() };
    if u < fran || p <= 0.02 { return None; }
    let ([mut x, mut x2], mut y, mut sk) = ([[960., 640.], [1330., 1330.]][n], 900., [1., 0.95][n]);
    if u > lek::SIST { let h = slat((u - lek::SIST) / 0.8); let s1 = f.b.van_skala[n]; x = lerp(if n == 0 { x2 } else { x }, VAN_X[2 * n] - s1 * fm, h); x2 = x; sk = lerp(sk, s1, h); y = f64::min(y, VAN_TOPP + van_dy(u)); }
    let d = u / SLAG - i * 0.1; let sp = 1. - 2. * i; let (tyngd, gung, efter) = ((2. * PI * d).cos(), sp * (PI * d).sin(), sp * (PI * (d - 0.24)).sin());
    let (mut hj, mut str_) = (0f64, 0.);
    for h in [lek::BOKSTAV, lek::HEJA[0], lek::SIST].iter().chain(&f.disco.hejda) { let k = u - h - i * 0.03; let b = bage((k + 0.12) / 0.46); hj = hj.max(b); str_ += 0.05 * b - 0.05 * bage((k + 0.28) / 0.16) - 0.06 * bage((k - 0.34) / 0.26); }
    hj *= 70. * sk; let px = lerp(x, x2, in_ut(kl((u - lek::BOKSTAV + 0.12) / 0.46))) + 26. * sk * gung; let luft = kl(1. - hj / 60.);
    let (sx, sy) = (sk * p * (1. + 0.025 * tyngd * luft - 0.5 * str_), sk * p * (1. - 0.035 * tyngd * luft + str_));
    Some((format!("translate({px:.1} {:.1}) rotate({:.2}) skewX({:.2}) scale({sx:.4} {sy:.4}) translate(0 {})", y - hj, 5. * gung, -4. * efter, -FD_FOT),
        [px + sk * p * fm, y + 4., sk * p * (170. + fb / 2.) * (1. - hj / 400.), 50. * sk * p, kl(1. - hj / 260.)], u))
}
/// kulan: snörets lutning i grader och kulans höjd
pub fn kula_vid(f: &Film, t: f64) -> P2 { let u = t - f.disco.kula; [1.6 * (2. * PI * u / (8. * SLAG)).sin(), lerp(-320., 90., in_ut(kl(u / 1.1)))] }
