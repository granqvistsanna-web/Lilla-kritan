//! En bildruta som SVG: rummet, klossarna (3D), sakerna, kritan, märkets ansikte. Discot, dansen i lila och slutet: disco.rs.
//! Lagren som i index.html: vägg och golv · discots golv och ljus · korn · quilten på golvet · skuggor · bildklossarna · kula, saker, gnistor,
//! smulor, krita · vinjett · bokstavsklossen · gnistor framför · ansiktet · dansen i lila.
use crate::film::*;
use crate::lage::*;
use crate::tid::*;
use abc_klossar::{Kloss, Klossar, skarm};
use fframes::{FFramesContext, Svgr, svgr};
use kritan::kritan_ritar::krita_bild;
use std::f64::consts::PI;

pub const GOLV: f64 = 750.;   // golvets kant mot väggen
/// bokstavens mått (660 = plattan, y nedåt) → klossens sidor, i märkets skala 0,72
pub const LM: f64 = 0.78 / 660. * 0.72;
const STJARNA: &str = "M0 -34 Q6 -6 34 0 Q6 6 0 34 Q-6 6 -34 0 Q-6 -6 0 -34Z";
pub fn mat(m: &M) -> String { format!("matrix({:.4} {:.4} {:.4} {:.4} {:.4} {:.4})", m[0], m[1], m[2], m[3], m[4], m[5]) }

/// Det som ritas med: klossarnas texturer, bokstavens drag och vilka som är dolda (DOLJ=namn,namn)
pub struct Ritare { pub klossar: Klossar, pub drag: Vec<[P2; 2]>, pub dolj: Vec<String> }

impl Ritare {
    pub fn ny(id: &str) -> Ritare {
        let har = env!("CARGO_MANIFEST_DIR");
        let f = format!("{har}/data/{id}.json");
        let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(&f).unwrap_or_else(|e| panic!("{f}: {e} (node exportera.mjs {id})"))).expect("drag");
        Ritare { klossar: Klossar::ny(&format!("{har}/klossar/ut/{id}")), drag: serde_json::from_value(j["drag"].clone()).expect("drag"),
            dolj: std::env::var("DOLJ").unwrap_or_default().split(',').map(String::from).collect() }
    }
    pub fn dold(&self, namn: &str) -> bool { self.dolj.iter().any(|d| d == namn) }

    /// allt vid t, med märkets djup ur klossarnas definition
    pub fn ruta(&self, f: &Film, t: f64) -> Ruta { let mut r = f.ruta(t); let o = &mut r.kloss[0].o; o.sz = self.klossar.sz(0, o.tra); r }

    pub fn rita<'a>(&'a self, ctx: &FFramesContext<'a, '_>, f: &'a Film, t: f64) -> Svgr<'a> {
        let r = self.ruta(f, t); let [cx, cy, z] = r.kam;
        let kam = format!("translate(960 540) scale({z}) translate({} {})", -cx, -cy);
        // line boil: 2,5 px i bild i alla zoomar, ny brusbild 6 gånger/s
        let (fro, boil) = (1 + (t * 6.).floor() as i64 % 4, 2.5 / z);
        let lila = f.disco.start > 0. && t >= f.disco.start + crate::lek::LILA + 0.6;   // bokstäverna täcker hela bilden: resten syns inte
        let scen = if lila { Svgr::empty() } else { self.scen(ctx, f, &r, kam.clone()) };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
            <defs>
                <filter id="vax" x="-15%" y="-15%" width="130%" height="130%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="3" result="korn" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.035 0.55" numOctaves="2" seed="8" result="strak" />
                    <feComposite in="korn" in2="strak" operator="arithmetic" k2="0.55" k3="0.45" result="mix" />
                    <feColorMatrix in="mix" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -7 0 0 0 4.5" result="tand" />
                    <feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="5" result="kant" />
                    <feDisplacementMap in="fyll" in2="kant" scale="5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <filter id="korn" x="0" y="0" width="1" height="1">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  1.1 0 0 0 -0.47" />
                </filter>
                <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={fro} result="b" />
                    <feDisplacementMap in="SourceGraphic" in2="b" scale={boil} xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <filter id="mjuk" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12" /></filter>
                <radialGradient id="klosskugga-g"><stop offset="0" stop-color="#3b3431" stop-opacity=".26" /><stop offset=".45" stop-color="#3b3431" stop-opacity=".14" /><stop offset="1" stop-color="#3b3431" stop-opacity="0" /></radialGradient>
                <radialGradient id="sakskugga-g"><stop offset="0" stop-color="#4a3a2e" stop-opacity=".28" /><stop offset=".5" stop-color="#4a3a2e" stop-opacity=".15" /><stop offset="1" stop-color="#4a3a2e" stop-opacity="0" /></radialGradient>
                <radialGradient id="sakkarna-g"><stop offset="0" stop-color="#3b2e25" stop-opacity=".32" /><stop offset=".45" stop-color="#3b2e25" stop-opacity=".16" /><stop offset="1" stop-color="#3b2e25" stop-opacity="0" /></radialGradient>
                <radialGradient id="vinjett-g" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#6B4A2B" stop-opacity="0" /><stop offset="1" stop-color="#6B4A2B" stop-opacity=".13" /></radialGradient>
                <linearGradient id="golv-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAD5B2" /><stop offset="1" stop-color="#E0C397" /></linearGradient>
                <linearGradient id="golvkant-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A06E" stop-opacity="0" /><stop offset=".55" stop-color="#C9A06E" stop-opacity=".45" /><stop offset="1" stop-color="#D9B98A" stop-opacity="0" /></linearGradient>
            </defs>
            {scen}
            {self.fdans(ctx, f, t)}
        </svg>)
    }

    fn scen<'a>(&'a self, ctx: &FFramesContext<'a, '_>, f: &'a Film, r: &Ruta, kam: String) -> Svgr<'a> {
        let t = r.t; let k3 = kam3(r.kam);
        let o: Vec<Kloss> = r.kloss.iter().map(|k| k.o).collect();
        let mut bara_bild = o.clone(); bara_bild[0].syns = false;
        let bildklossar = if bara_bild.iter().any(|o| o.syns) { self.klossar.rita(ctx, &bara_bild, &k3) } else { Svgr::empty() };
        let market = if o[0].syns { self.klossar.rita(ctx, &o[..1], &k3) } else { Svgr::empty() };
        let (inn, bak, kula) = self.disco(ctx, f, t);
        let i_ordning = |matta: bool| -> Vec<Svgr<'a>> { f.s.iter().zip(&r.sak).enumerate().filter(|(_, (_, l))| l.syns && (l.matta > 0.) == matta).map(|(i, (s, l))| self.sak(ctx, f, i, s, l, t)).collect() };
        let mattskugga: Vec<Svgr<'a>> = f.s.iter().zip(&r.sak).filter(|(_, l)| l.matta > 0.).map(|(s, l)| { let g = s.matta.as_ref().unwrap().golv;
            svgr!(<path d={s.streck[0].d.clone()} fill="#4a3a2e" filter="url(#mjuk)" opacity={0.3 * l.matta} transform={mat(&[l.m[0], 0., 0., g[2] * PLATT, l.m[4], g[1] + 9.])} />) }).collect();
        let sakskuggor: Vec<Svgr<'a>> = f.s.iter().zip(&r.sak).filter(|(s, _)| !self.dold(s.namn)).flat_map(|(_, l)| l.mark.into_iter().zip(["url(#sakskugga-g)", "url(#sakkarna-g)"])).filter(|(m, _)| m[3] > 0.)
            .map(|([x, y, rx, op], g)| svgr!(<ellipse cx={x} cy={y} rx={rx} ry={rx * 0.2} fill={g} opacity={op} />)).collect();
        let klosskuggor: Vec<Svgr<'a>> = r.kloss[1..].iter().filter(|k| k.o.syns && k.luft < 260.).map(|k| {
            let (a, b) = (varld(r.kam, skarm(&k.o, &k3, -0.5, -0.5)), varld(r.kam, skarm(&k.o, &k3, 0.5, -0.5))); let w = (b[0] - a[0]).hypot(b[1] - a[1]);
            svgr!(<ellipse cx={(a[0] + b[0]) / 2.} cy={(a[1] + b[1]) / 2. + k.luft - w * 0.05} rx={w * 0.72} ry={w * 0.14} fill="url(#klosskugga-g)" opacity={kl(1. - k.luft / 260.).powi(2)} />) }).collect();
        let vaggskugga = if o[0].syns { let (a, b) = (varld(r.kam, skarm(&o[0], &k3, -0.5, 0.5)), varld(r.kam, skarm(&o[0], &k3, 0.5, -0.5))); let (w, h) = (b[0] - a[0], b[1] - a[1]);
            if w > 0.5 && h > 0.5 { svgr!(<rect x={a[0] + 8.} y={a[1] + 14.} width={w} height={h} rx={w * lerp(0.14, 0.5, o[0].form)} fill="#3b3431" filter="url(#mjuk)" opacity="0.22" />) } else { Svgr::empty() } } else { Svgr::empty() };
        let kr = &r.krita;
        let krita = if kr.syns { svgr!(<g filter="url(#boil)">{krita_bild(ctx, kr.p[0], kr.p[1], kr.v, kr.s.max(0.001))}</g>) } else { Svgr::empty() };
        let smulor = if kr.syns { kr.ritar.map(|c| smulor(t, kr.p, c)) } else { None };
        svgr!(<g>
            <g transform={kam.clone()}>
                <g>
                    <rect width="1920" height="1080" fill="#FBF7EE" />
                    <rect y="750" width="1920" height="330" fill="url(#golv-g)" /><rect y="736" width="1920" height="26" fill="url(#golvkant-g)" />
                </g>
                <path d="M-20 870 Q960 854 1940 872 M-20 1000 Q960 986 1940 1004" stroke="#C9A06E" stroke-opacity=".16" stroke-width="5" fill="none" filter="url(#boil)" />
                {bak}
                <rect width="1920" height="1080" filter="url(#korn)" />
                {mattskugga}{i_ordning(true)}
                {vaggskugga}{klosskuggor}{sakskuggor}
            </g>
            {bildklossar}
            <g transform={kam.clone()}>
                {kula}
                {i_ordning(false)}
                {gnistor(f, t, false)}
                {Svgr::from(smulor)}
                {krita}
                <rect width="1920" height="1080" fill="#FFB36B" opacity={0.05 + 0.03 * inn} style="mix-blend-mode:soft-light" />
                <rect width="1920" height="1080" fill="url(#vinjett-g)" />
            </g>
            {market}
            {self.klosskrita(ctx, f, &o[0], r.kam, t)}
            <g transform={kam}>{gnistor(f, t, true)}{ansikte(f, &o[0], r.kam, t)}</g>
        </g>)
    }

    /// en sak: strecken, och på svaret bilden som fylls i inifrån
    fn sak<'a>(&'a self, ctx: &FFramesContext<'a, '_>, f: &'a Film, i: usize, s: &'a Sak, l: &SakLage, t: f64) -> Svgr<'a> {
        if self.dold(s.namn) { return Svgr::empty(); }
        let drag: Vec<Svgr<'a>> = s.streck.iter().flat_map(|x| { let nu = in_ut(del(x.t, t)) * x.bana.l; x.bitar.iter().filter_map(move |(d, fran, langd)| { let k = kl((nu - fran) / langd);
            (k > 0. && l.linje > 0.).then(|| svgr!(<path d={d.clone()} fill="none" stroke={x.farg} stroke-width={x.bredd} stroke-linecap="round" stroke-linejoin="round" stroke-dasharray={format!("{langd} {}", langd + 1.)} stroke-dashoffset={langd * (1. - k)} />)) }) }).collect();
        let linje = if drag.is_empty() { Svgr::empty() } else { svgr!(<g opacity={l.linje} transform={format!("rotate({:.3} {:.1} {:.1})", l.vagga, s.mitt[0], s.mitt[1])}><g filter="url(#boil)"><g filter="url(#vax)">{drag}</g></g></g>) };
        let bild = if l.b <= 0. { Svgr::empty() } else {
            let inne = if i == f.kompis.sak { kompis(ctx, f, t) } else { svgr!(<g transform={l.liv.clone()}>{bilden(ctx, f, s, t)}</g>) };
            if l.b < 1. { let id = format!("fyll-{}", s.namn); svgr!(<g><clipPath id={id.clone()}><circle r={l.fyll.max(0.5)} /></clipPath><g clip-path={format!("url(#{id})")}>{inne}</g></g>) } else { inne } };
        svgr!(<g transform={mat(&l.m)} opacity={l.op}>{linje}{bild}</g>)
    }

    /// kritan på klossen medan bokstaven ritas, in uppifrån höger
    fn klosskrita<'a>(&self, ctx: &FFramesContext<'a, '_>, f: &Film, o: &Kloss, kam: [f64; 3], t: f64) -> Svgr<'a> {
        let [x, y] = match self.klosskrita_vid(f, o, kam, t) { Some(p) => p, None => return Svgr::empty() };
        krita_bild(ctx, x, y, 125., 0.4)
    }
    pub fn klosskrita_vid(&self, f: &Film, o: &Kloss, kam: [f64; 3], t: f64) -> Option<P2> {
        let [a, b] = f.a.rita; if t < a - 0.6 || t > b + 0.6 { return None; }
        let n = self.drag.len(); let k = del([a, b], t) * n as f64; let i = (k as usize).min(n - 1); let [p, q] = self.drag[i]; let u = k - i as f64;
        let [x, y] = skarm(o, &kam3(kam), LM * lerp(p[0], q[0], u), -LM * lerp(p[1], q[1], u)); let inn = fonster(t, a - 0.6, b + 0.6, 0.5, 0.5);
        Some([lerp(2200., x, inn), lerp(-300., y, inn)])
    }
}

fn png<'a>(ctx: &FFramesContext<'a, '_>, b: &Bild) -> Svgr<'a> {
    let Some(im) = ctx.get_image(&b.namn()) else { return Svgr::empty() }; let q = b.hojd / b.h;
    svgr!(<image href={im.href()} width={b.w} height={b.h} transform={format!("translate({} {}) scale({q})", -b.w * q / 2., b.botten - b.hojd)} />)
}
/// sakens bild i teckningens mått: bilden, det som rör sig i den och framkanten
pub fn bilden<'a>(ctx: &FFramesContext<'a, '_>, f: &Film, s: &Sak, t: f64) -> Svgr<'a> {
    let [bak, fram] = [&s.bild, &s.framkant].map(|b| Svgr::from(b.as_ref().map(|b| png(ctx, b))));
    svgr!(<g>{bak}{Svgr::from(s.inre.map(|e| e(f, t)))}{fram}</g>)
}
/// kompisen i teckningens mått, fötterna på marken
pub fn kompis<'a>(ctx: &FFramesContext<'a, '_>, f: &'a Film, t: f64) -> Svgr<'a> { let (a, p) = f.kompis_vid(t); figur(ctx, f, &a, &p) }
pub fn figur<'a>(ctx: &FFramesContext<'a, '_>, f: &'a Film, a: &abc_frukt::Ansikte, p: &abc_frukt::Pose) -> Svgr<'a> {
    let k = &f.kompis; svgr!(<g transform={format!("translate(0 252) scale({}) translate(-512 {})", k.skala, -k.rigg.fotter)}>{k.rigg.rita(ctx, a, p)}</g>)
}

pub fn stjarna<'a>(p: P2, d: f64, k: f64, farg: &'static str) -> Svgr<'a> {
    svgr!(<path d={STJARNA} fill={farg} stroke="#fff" stroke-width="8" stroke-linejoin="round" paint-order="stroke" transform={format!("translate({} {}) rotate({:.1}) scale({k:.3})", p[0], p[1], 12. * (d * 3.).sin())} />)
}
/// krit-gnistor: fyra stjärnor runt en punkt poppar fram en i taget
fn gnistor<'a>(f: &Film, t: f64, fram: bool) -> Vec<Svgr<'a>> {
    f.gn.iter().filter(|g| g.fram == fram && t >= g.t && t <= g.t + 1.8).flat_map(|g| [[-1., -0.75, 1.5], [1., -0.9, 1.2], [-0.95, 0.7, 1.1], [0.9, 0.6, 1.6]].into_iter().enumerate().filter_map(move |(i, [dx, dy, sk])| {
        let d = t - g.t - i as f64 * 0.12; let k = sk * in_ut(kl(d / 0.22)) * (1. - in_ut(kl((d - 0.95) / 0.45)));
        (k > 0.001).then(|| stjarna([g.p[0] + dx * g.r[0], g.p[1] + dy * g.r[1]], d, k, "#FFD23F"))
    })).collect()
}
/// några kritsmulor i taget faller från spetsen, samma varje gång för samma tid
fn smulor<'a>(t: f64, [x, y]: P2, farg: &'static str) -> Svgr<'a> {
    let slump = |x: f64| { let v = (x * 127.1).sin() * 43758.5453; v - v.floor() };
    let v: Vec<Svgr<'a>> = (0..6).filter_map(|j| { let b = (t * 8.).floor() - j as f64; let age = t - b / 8.; let (r, r2) = (slump(b * 7.13), slump(b * 3.31 + 1.7)); let op = 0.5 - age * 0.7;
        (op > 0.).then(|| svgr!(<circle cx={x + (r - 0.5) * (30. + age * 24.)} cy={y + 6. + age * age * 110. + r2 * 8.} r={2. + 2.5 * r2} fill={farg} opacity={op} />)) }).collect();
    svgr!(<g>{v}</g>)
}

/// hur öppen märkets mun är (0–1)
pub fn mun(f: &Film, t: f64) -> f64 { f.a.mun.iter().map(|&[a, b]| (PI * kl((t - a + 0.04) / (b - a + 0.08))).sin()).fold(0., f64::max) }
/// munnen under ögonen: leendet, eller öppen med tunga. (mx, top) = mitten på överläppen, r = ögonradien
pub fn munnen<'a>(mx: f64, top: f64, r: f64, o: f64, smil: String) -> Svgr<'a> {
    if o <= 0.05 { return svgr!(<path d={smil} fill="none" stroke="#231A16" stroke-linecap="round" stroke-width={0.36 * r} />); }
    let h = (0.35 + 1.25 * o) * r;
    let d = format!("M{} {top} Q{mx} {} {} {top} Q{} {b} {mx} {b} Q{} {b} {} {top}Z", mx - 1.15 * r, top + 0.15 * r, mx + 1.15 * r, mx + r, mx - r, mx - 1.15 * r, b = top + h);
    svgr!(<g><path d={d} fill="#231A16" /><ellipse cx={mx} cy={top + 0.72 * h} rx={0.55 * r} ry={0.3 * r} fill="#FF7E8E" /></g>)
}
/// märkets två ögon [cx, cy, rx, ry] där ansiktet syns
pub fn ogon_vid(f: &Film, o: &Kloss, kam: [f64; 3], t: f64) -> Option<[[f64; 4]; 2]> { ansikte_vid(f, o, kam, t).map(|a| a.p.map(|q| [q[0] + 0.22 * a.r * a.blick[0], q[1] + 0.22 * a.r * a.blick[1], a.r, a.r * if a.blundar { 0.12 } else { 1. }])) }
struct Ansiktslage { p: [P2; 2], r: f64, e: P2, blick: P2, blundar: bool }
fn ansikte_vid(f: &Film, o: &Kloss, kam: [f64; 3], t: f64) -> Option<Ansiktslage> {
    let &[a0, a1] = f.a.ansikten.iter().find(|a| t >= a[0] && t < a[1] + 0.3)?;
    let pt = |x: f64, y: f64| varld(kam, skarm(o, &kam3(kam), LM * x, -LM * y)); let (a, b) = (pt(-0.5 / LM, 0.), pt(0.5 / LM, 0.));
    let pop = (in_ut(kl((t - a0) / 0.3)) + 0.15 * bage((t - a0 - 0.2) / 0.3)) * (1. - in_ut(kl((t - a1) / 0.3)));
    let [hx, hy, rr, hh] = f.b.huvud[0]; let r = rr * LM * (b[0] - a[0]).hypot(b[1] - a[1]) * pop;
    let p = [pt(hx - hh, hy), pt(hx + hh, hy)]; let (dx, dy) = (p[1][0] - p[0][0], p[1][1] - p[0][1]); let l = dx.hypot(dy).max(1e-9);
    Some(Ansiktslage { p, r, e: [dx / l, dy / l], blick: f.blick(t), blundar: (t - a0) % 3.2 > 3.05 })
}
/// märkets ansikte: pärlögon som ser åt det håll den tittar, kinder och mun, i bokstavens huvud
fn ansikte<'a>(f: &Film, o: &Kloss, kam: [f64; 3], t: f64) -> Svgr<'a> {
    let Some(Ansiktslage { p, r, e: [ex, ey], blick: [bx, by], blundar }) = ansikte_vid(f, o, kam, t).filter(|a| a.r >= 0.5) else { return Svgr::empty() };
    let bl = 1. - bx.hypot(by);
    let ogon: Vec<Svgr<'a>> = p.iter().zip([-1., 1.]).map(|(q, s)| { let (x, y) = (q[0] + 0.22 * r * bx, q[1] + 0.22 * r * by); let glans = if blundar { 0. } else { 1. };
        svgr!(<g><ellipse cx={x + s * 0.45 * r - ey * 1.25 * r} cy={y + ex * 1.25 * r} rx={0.5 * r} ry={0.3 * r} fill="#FF8FA3" opacity="0.75" />
            <ellipse cx={x} cy={y} rx={r} ry={r * if blundar { 0.12 } else { 1. }} fill="#231A16" />
            <circle cx={x - 0.32 * r * bl + 0.4 * r * bx} cy={y - 0.35 * r * bl + 0.4 * r * by} r={0.4 * r} fill="#fff" opacity={glans} /></g>) }).collect();
    let (mx, my) = ((p[0][0] + p[1][0]) / 2. - ey * 2.1 * r, (p[0][1] + p[1][1]) / 2. + ex * 2.1 * r); let w = 0.95 * r;
    let smil = format!("M{} {y} Q{mx} {} {} {y}", mx - w, my + 0.82 * r, mx + w, y = my - 0.18 * r);
    svgr!(<g>{ogon}{munnen(mx, my - 0.3 * r, r, mun(f, t), smil)}</g>)
}
