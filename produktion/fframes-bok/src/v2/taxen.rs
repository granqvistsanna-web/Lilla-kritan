//! Taxen (från sidan, på fyra ben) ritad som SVG, rad för rad efter form(), natFn(), natRita(), figur() och rita() i
//! assets/karaktarer/taxen/premium/uttryck.html. Byggd som odlan.rs: hela hunden är EN bild (taxen-hel.png) på ett nät av trianglar
//! som rastreras till en bild (1200 × 900), ansiktet ritas som SVG ovanpå. Örat är två egna bilder: taxen-ora-kant.png bakom kroppen
//! och taxen-ora.png överst. Ingen arm, ingen klappgnista, ingen kropp. Utelämnat: skuggan.
use super::{Vb, f1};
use crate::rigg::{Ansikte, Pose, kl, mjuk};
use fframes::media::rendered_image;
use fframes::{FFramesContext, Svgr};
use std::sync::OnceLock;

pub const BLINK: u32 = 57;

// JS: RIGG.tail, RIGG['ear-l'], BEN [från x, till x, höften x, par], HOFT, N0, ND, HALS, OGA, KIND_P, NOS, MUN, NATBOX
const RIGG_TAIL: (f64, f64) = (128., 484.);
const RIGG_ORA: (f64, f64) = (672., 296.);
const BEN: [(f64, f64, f64, usize); 4] = [(120., 242.5, 192., 0), (242.5, 345., 280., 1), (560., 683., 628., 1), (683., 790., 722., 0)];
const HOFT: f64 = 690.;
const N0: (f64, f64) = (598., 592.);
const ND: (f64, f64) = (0.695, -0.719);
const HALS: f64 = 205.;
const OGA: (f64, f64) = (806., 322.);
const KIND_P: (f64, f64) = (758., 392.);
const NOS: (f64, f64) = (953., 373.);
const MUN: (f64, f64) = (905., 420.);
const NATBOX: (f64, f64, usize, usize) = (-60., 60., 1200, 900);
const LINJE: &str = "#2a1d1a";
const MUNFARG: &str = "#7a2a1c";
const KINDF: &str = "#f08a7e";
const MUNLINJE: &str = "#5a2c16";

fn stig(a: f64, b: f64, x: f64) -> f64 { mjuk(kl(0., 1., (x - a) / (b - a))) }

/// form(f, p): alla vinklar och mått ur ansiktet och posen
struct Form { huv: f64, dra: f64, pitch: f64, bug: f64, gung: f64, sy: f64, sx: f64, svans: f64, sboj: f64, ben: [f64; 2], ben_y: [f64; 2] }

fn form(f: &Ansikte, p: &Pose) -> Form {
    let r = kl(-1., 1., p.rikt);
    let t = |k: &str| super::tal(&p.ovrigt, k);
    Form {
        huv: kl(-26., 66., super::tal(&f.ovrigt, "huv") + t("huv") + 9. * -p.upp + 11. * p.nick[0] + 3. * p.skak[0].abs() + 3. * r + (p.luta + f.luta) * 0.8),
        dra: 10. * r, pitch: 6. * (p.luta + f.luta), bug: t("bug") + p.sank * 0.5, gung: 1.6 * p.boj, sy: f.strack + p.strack - 1., sx: p.bred,
        svans: p.svans, sboj: t("svansBoj"), ben: p.ben, ben_y: p.ben_y,
    }
}

impl Form {
    /// huvudet: jämn båge längs halsens axel, sedan rakt
    fn huvud(&self, x: f64, y: f64) -> (f64, f64) {
        let th = self.huv.to_radians();
        if th.abs() <= 1e-3 { return (x, y); }
        let n = (-ND.1, ND.0);
        let (vx, vy) = (x - N0.0, y - N0.1);
        let (s, w) = (vx * ND.0 + vy * ND.1, vx * n.0 + vy * n.1);
        if s <= 0. { return (x, y); }
        let u = kl(0., 1., s / HALS);
        let ex = (s - HALS).max(0.);
        let ph = th * u * u * (1.5 - 0.5 * u);
        const DEL: usize = 12;
        let (mut q, mut qn) = (0., 0.);
        for i in 0..DEL {
            let v = (i as f64 + 0.5) / DEL as f64 * u;
            let a = th * v * v * (1.5 - 0.5 * v);
            q += a.cos() * u * HALS / DEL as f64;
            qn += a.sin() * u * HALS / DEL as f64;
        }
        let (c, si) = (ph.cos(), ph.sin());
        let qd = q + ex * c - w * si;
        qn += ex * si + w * c;
        (N0.0 + qd * ND.0 + qn * n.0, N0.1 + qd * ND.1 + qn * n.1)
    }

    /// svansen: en jämn båge från roten och utåt, bara svansen, inte rumpan
    fn svansen(&self, x: f64, y: f64) -> (f64, f64) {
        let (tx, ty) = RIGG_TAIL;
        let (vx, vy) = (x - tx, y - ty);
        let l = vx.hypot(vy);
        let k = stig(18., -26., vx + 0.55 * vy) * if vx < 40. && vy < 40. { 1. } else { 0. };
        if k == 0. { return (x, y); }
        let a = -(self.svans * k + self.sboj * kl(0., 1., l / 150.).powi(2) * k).to_radians();
        (tx + vx * a.cos() - vy * a.sin(), ty + vx * a.sin() + vy * a.cos())
    }

    /// natFn(m): en punkt i bilden till figurens px
    fn punkt(&self, x0: f64, y0: f64) -> (f64, f64) {
        let (mut x, mut y) = (x0, y0);
        if x0 < 170. && y0 < 520. { (x, y) = self.svansen(x0, y0); }
        let hals_k = stig(0., HALS, (x0 - N0.0) * ND.0 + (y0 - N0.1) * ND.1);
        if hals_k > 0. || (x0 > 560. && y0 < 700.) { (x, y) = self.huvud(x0, y0); }
        x += self.dra * hals_k;
        let (k, langs, hojd) = (1. - stig(664., 756., y0), stig(180., 640., x0), (790. - y).max(0.));
        y -= self.sy * hojd;
        x += self.sx * (x - 480.) * k;
        y += k * (self.bug * langs + self.pitch * (2. * langs - 0.8));
        x += self.gung * hojd / 100. * 2.;
        if y0 > HOFT - 30. {
            for (a, b, hx, par) in BEN {
                let g = |x: f64| if x == 242.5 || x == 683. { 3. } else { 9. };
                let v = stig(a - g(a), a + g(a), x0) * (1. - stig(b - g(b), b + g(b), x0));
                if v == 0. { continue; }
                let kk = v * stig(HOFT - 22., HOFT + 34., y0);
                let t = -(self.ben[par] * kk).to_radians();
                let (vx, vy) = (x0 - hx, y0 - HOFT);
                x += vx * t.cos() - vy * t.sin() - vx;
                y += vx * t.sin() + vy * t.cos() - vy + self.ben_y[par] * v * stig(HOFT - 10., HOFT + 95., y0);
            }
        }
        (x, y)
    }
}

/// NATX, NATY: tätare rutor kring svansen, benen och halsen; skarven mellan två ben ligger i glipan mellan tassarna
fn nat() -> (Vec<f64>, Vec<f64>) {
    let (mut xs, mut ys): (Vec<f64>, Vec<f64>) = (vec![], vec![]);
    let mut x = 16.;
    while x < 1012. { xs.push(x); x += if x < 150. { 14. } else if x < 350. { 12. } else if x < 545. { 40. } else if x < 800. { 12. } else { 28. }; }
    xs.push(1012.);
    for g in [[239., 246.], [680., 686.]] {
        xs.retain(|&x| !(x > g[0] - 5. && x < g[1] + 5.));
        xs.extend(g);
    }
    xs.sort_by(f64::total_cmp);
    let mut y = 200.;
    while y < 836. { ys.push(y); y += if y < 520. { 18. } else if y < 670. { 20. } else { 12. }; }
    ys.push(836.);
    (xs, ys)
}

/// de rutor som har något i sig (var 2:a px), från höger till vänster: det närmaste benet ligger överst
fn rutor(data: &[u8], w: usize, h: usize, xs: &[f64], ys: &[f64]) -> Vec<(usize, usize)> {
    let mut ut = vec![];
    for j in 0..ys.len() - 1 {
        for i in 0..xs.len() - 1 {
            let fylld = (ys[j] as usize..ys[j + 1] as usize).step_by(2)
                .any(|y| (xs[i] as usize..xs[i + 1] as usize).step_by(2).any(|x| x < w && y < h && data[(y * w + x) * 4 + 3] > 0));
            if fylld { ut.push((i, j)); }
        }
    }
    ut.sort_by(|a, b| b.0.cmp(&a.0).then(a.1.cmp(&b.1)));
    ut
}

/// bilinjärt prov i den förmultiplicerade bilden (x, y i bildens px, pixelmitt vid ,5)
fn prov(data: &[u8], w: usize, h: usize, x: f64, y: f64) -> [f64; 4] {
    let (x, y) = (x - 0.5, y - 0.5);
    let (x0, y0) = (x.floor(), y.floor());
    let (ax, ay) = (x - x0, y - y0);
    let px = |dx: f64, dy: f64, k: usize| data[((y0 + dy).clamp(0., h as f64 - 1.) as usize * w + (x0 + dx).clamp(0., w as f64 - 1.) as usize) * 4 + k] as f64;
    std::array::from_fn(|k| (px(0., 0., k) * (1. - ax) + px(1., 0., k) * ax) * (1. - ay) + (px(0., 1., k) * (1. - ax) + px(1., 1., k) * ax) * ay)
}

/// natTri: klipp till målet (0,6 px större, inga sömmar, kantutjämnat) och avbilda källan affint dit (source-over)
fn tri(duk: &mut [u8], src: &[u8], sw: usize, sh: usize, s: [(f64, f64); 3], d: [(f64, f64); 3]) {
    let (bw, bh) = (NATBOX.2, NATBOX.3);
    let (cx, cy) = ((d[0].0 + d[1].0 + d[2].0) / 3., (d[0].1 + d[1].1 + d[2].1) / 3.);
    let ut = d.map(|(x, y)| {
        let l = (x - cx).hypot(y - cy);
        let l = if l == 0. { 1. } else { l };
        (x + 0.6 * (x - cx) / l, y + 0.6 * (y - cy) / l)
    });
    let u1 = (s[1].0 - s[0].0, s[1].1 - s[0].1);
    let u2 = (s[2].0 - s[0].0, s[2].1 - s[0].1);
    let v1 = (d[1].0 - d[0].0, d[1].1 - d[0].1);
    let v2 = (d[2].0 - d[0].0, d[2].1 - d[0].1);
    let det = v1.0 * v2.1 - v2.0 * v1.1;
    if det.abs() < 1e-9 { return; }
    let area = (ut[1].0 - ut[0].0) * (ut[2].1 - ut[0].1) - (ut[2].0 - ut[0].0) * (ut[1].1 - ut[0].1);
    // kanterna som (nx, ny, c): nx·x + ny·y + c = avståndet in i triangeln
    let kant: [(f64, f64, f64); 3] = std::array::from_fn(|i| {
        let (a, b) = (ut[i], ut[(i + 1) % 3]);
        let l = (b.0 - a.0).hypot(b.1 - a.1).max(1e-9);
        let t = if area < 0. { -1. } else { 1. };
        let (nx, ny) = (-(b.1 - a.1) / l * t, (b.0 - a.0) / l * t);
        (nx, ny, -(nx * a.0 + ny * a.1))
    });
    let inne = |x: f64, y: f64| kant.iter().fold(f64::MAX, |m, k| m.min(k.0 * x + k.1 * y + k.2));
    let grans = |k: usize, max: usize| {
        let (lo, hi) = ut.iter().fold((f64::MAX, f64::MIN), |(lo, hi), p| { let v = if k == 0 { p.0 } else { p.1 }; (lo.min(v), hi.max(v)) });
        (lo.floor().clamp(0., max as f64) as usize, hi.ceil().clamp(0., max as f64) as usize)
    };
    let ((x0, x1), (y0, y1)) = (grans(0, bw), grans(1, bh));
    for y in y0..y1 {
        for x in x0..x1 {
            let (px, py) = (x as f64 + 0.5, y as f64 + 0.5);
            let avst = inne(px, py);
            let tack = if avst >= 0.75 { 1. } else if avst <= -0.75 { 0. } else {
                (0..64).filter(|i| inne(x as f64 + (i % 8) as f64 / 8. + 0.0625, y as f64 + (i / 8) as f64 / 8. + 0.0625) >= 0.).count() as f64 / 64.
            };
            if tack == 0. { continue; }
            let (qx, qy) = (px - d[0].0, py - d[0].1);
            let (a, b) = ((qx * v2.1 - v2.0 * qy) / det, (v1.0 * qy - qx * v1.1) / det);
            let c = prov(src, sw, sh, s[0].0 + u1.0 * a + u2.0 * b, s[0].1 + u1.1 * a + u2.1 * b);
            if c[3] == 0. { continue; }
            let kvar = 1. - c[3] * tack / 255.;
            let o = (y * bw + x) * 4;
            for k in 0..4 { duk[o + k] = (c[k] * tack + duk[o + k] as f64 * kvar).round().min(255.) as u8; }
        }
    }
}

/// natRita: hela nätet till en bild i NATBOX
fn nat_rita<'a>(ctx: &FFramesContext<'a, '_>, m: &Form) -> Svgr<'a> {
    static RUTOR: OnceLock<Vec<(usize, usize)>> = OnceLock::new();
    let Some(kalla) = ctx.get_image("taxen-hel.png") else { return Svgr::empty() };
    let im = kalla.href();
    let (src, sw, sh): (&[u8], usize, usize) = (&im.data, im.width as usize, im.height as usize);
    let (xs, ys) = nat();
    let (bx, by, bw, bh) = NATBOX;
    let v: Vec<Vec<(f64, f64)>> = ys.iter().map(|&y| xs.iter().map(|&x| { let (u, w) = m.punkt(x, y); (u - bx, w - by) }).collect()).collect();
    let mut duk = vec![0u8; bw * bh * 4];
    for &(i, j) in RUTOR.get_or_init(|| rutor(src, sw, sh, &xs, &ys)) {
        let s = |a: usize, b: usize| (xs[i + a], ys[j + b]);
        let d = |a: usize, b: usize| v[j + b][i + a];
        tri(&mut duk, src, sw, sh, [s(0, 0), s(1, 0), s(1, 1)], [d(0, 0), d(1, 0), d(1, 1)]);
        tri(&mut duk, src, sw, sh, [s(0, 0), s(1, 1), s(0, 1)], [d(0, 0), d(1, 1), d(0, 1)]);
    }
    let bild = rendered_image(bw as u32, bh as u32, duk);
    fframes::svgr!(<image href={bild.href()} x={bx} y={by} width={bw} height={bh} />)
}

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let m = form(f, p);
    let nat = nat_rita(ctx, &m);

    // huvudet är stelt bortom halsen: samma vridning och läge som nätet ger där
    let (ax, ay) = m.punkt(OGA.0, OGA.1);
    let (bx, by) = m.punkt(NOS.0 - 30., NOS.1);
    let v0 = (NOS.1 - OGA.1).atan2(NOS.0 - 30. - OGA.0);
    let v = ((by - ay).atan2(bx - ax) - v0).to_degrees();
    let stel = format!("translate({} {}) rotate({}) translate({} {})", f1(ax), f1(ay), f1(v), -OGA.0, -OGA.1);

    let kw = kl(0., 1., f.kawaii);
    let os = [1. + 0.35 * kw, 1. + 0.42 * kw];
    let (tx, ty) = (f.titt[0] + 3. * p.skak[0], f.titt[1] - 3. * p.upp);
    // örat hänger i huvudet, men tyngden drar det mot lodrätt när huvudet böjs, och det släpar efter (oron, skak)
    let (ex, ey) = RIGG_ORA;
    let (ux, uy) = m.punkt(ex, ey);
    let ov = 0.62 * m.huv - (f.oron[0] + p.oron[0]) * -1. + 9. * p.skak[1] + 5. * p.nick[1];
    let ora_tr = format!("translate({} {}) rotate({}) translate({} {})", f1(ux), f1(uy), f1(ov), -ex, -ey);
    let stang = f.glad[0].max(f.sov);
    let byt = stang >= 0.5;
    let kram = 1. - 0.5 * (stang / 0.5).min(1.);
    let ((x, y), dy) = (OGA, f.ogon_y);
    let oga_tr = format!("translate({} {}) scale({} {})", f1(x + 0.8 * tx), f1(y + dy + 0.8 * ty), f1(f.ogon_s[0] * os[0]), f1(f.ogon_s[1] * os[1] * kram));
    let bage_tr = format!("translate({} {})", f1(x), f1(y + dy));
    let glad_op = if byt && f.glad[0] >= f.sov { 1. } else { 0. };
    let sov_op = if byt && f.sov > f.glad[0] { 1. } else { 0. };
    let ly = -26. + f.lock[0] * 40.;
    let w = 18. * (1. - (ly / 25.5).powi(2)).max(0.).sqrt();
    let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f1(ly), f1(-w), f1(ly + 8.), f1(w), f1(ly));
    let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 8.), f1(w), f1(ly));
    let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 4. + 0.5 * tx), f1(y + dy - 46. - 26. * (f.ogon_s[1] * os[1] - 1.) + f.bryn_y[0]), f1(-(f.bryn_v + f.bryn_v2[0])));

    // munnen från sidan: linjen går från under nosen bakåt längs mulen; öppen: underkäken släpper, med tunga
    let ((mx, my), b, le) = (MUN, f.le_bred, f.le);
    let le_d = format!("M{} {} Q{} {} {} {} Q{} {} {} {}", f1(mx + 42.), f1(my - 9.), f1(mx + 26.), f1(my + 11.), f1(mx + 2.), f1(my + 9.),
        f1(mx - 26. * b), f1(my + 8.), f1(mx - 42. * b), f1(my + 2. - 17. * le));
    let (rx, ry, d) = (f.mun[0], f.mun[1], f.mun[2]);
    let rund = 1. - d;
    let (cx, cy) = (mx - 6. + 14. * rund, my + 1.);
    let mun_d = format!("M{} {} Q{} {} {} {} C{} {} {} {} {} {}Z", f1(cx - rx), f1(cy - 7. * d), f1(cx), f1(cy + 7. * d - 2. * ry * rund), f1(cx + rx), f1(cy - 5. * d),
        f1(cx + rx), f1(cy + ry * 1.25), f1(cx - 0.75 * rx), f1(cy + ry * 1.45), f1(cx - rx), f1(cy - 7. * d));
    let mun_klipp = mun_d.clone();

    let inne = fframes::svgr!(<g transform={format!("translate({} {})", f1(p.x), f1(p.lyft))}>
        {super::bild(ctx, "taxen-ora-kant.png", ora_tr.clone(), 1.)}
        {nat}
        <g transform={stel}>
            <ellipse cx={KIND_P.0} cy={KIND_P.1} rx="27" ry="18" fill={KINDF} opacity={f.kind} />
            <clipPath id="taxen-lock"><path d={klipp} /></clipPath>
            <g transform={oga_tr} opacity={if byt { 0. } else { 1. }}>
                <g clip-path="url(#taxen-lock)"><ellipse rx="19" ry="26" fill={LINJE} /><circle cx="-5" cy="-10" r="6.5" fill="#fff" /><circle cx="6" cy="9" r="3" fill="#fff" opacity={kw} /></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" opacity={(f.lock[0] * 8.).min(1.)} />
            </g>
            <path d="M-21 7 Q0 -19 21 7" transform={bage_tr.clone()} opacity={glad_op} fill="none" stroke={LINJE} stroke-width="7.5" stroke-linecap="round" />
            <path d="M-20 -3 Q0 15 20 -3" transform={bage_tr} opacity={sov_op} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            <path d="M-17 3 Q0 -7 17 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={MUNLINJE} stroke-width="7" stroke-linecap="round" />
            <g>
                <clipPath id="taxen-mun"><path d={mun_klipp} /></clipPath>
                <path d={mun_d} fill={MUNFARG} opacity={if ry > 1. { 1. } else { 0. }} />
                <ellipse cx={cx - 2.} cy={cy + ry * 0.95} rx={rx * 0.62} ry={ry * 0.42} opacity={if ry > 8. { d } else { 0. }} fill="#f08c92" clip-path="url(#taxen-mun)" />
                <path d={crate::rigg::sned(&le_d, f.sned)} opacity={f.streck} fill="none" stroke={MUNLINJE} stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
            </g>
        </g>
        {super::bild(ctx, "taxen-ora.png", ora_tr, 1.)}
    </g>);
    super::ram("taxen", vb, s, t, inne)
}
