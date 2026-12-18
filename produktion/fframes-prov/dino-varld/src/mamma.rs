//! Kopia av 099:s mamma.rs (bara ritningen och ansiktet, utan 099:s tider): mamma långhals i kod, för kranen i provet.
//! v2: mamma långhals på nära håll (26g–33), helt i kod (Sanna 2026-12-18: "try to rebuild in code as a start").
//! En figur på ett kort (MX, MZ), sedd från sidan och vänd åt vänster: rund kropp, fyra korta tjocka ben med breda runda fötter och
//! tre ljusa tånaglar, kort rund svans, lång hals som ett jämnt rör som smalnar mot det lilla runda huvudet. Ansiktet som lila dinon
//! och de små: stort mörkt öga med glans, rosa kind, litet leende; blundar och sover. #7CC7BC, ljus mintmage och halsens undersida,
//! prickar #54A098, svagt mörkare kant och vit klistermärkeskant runt hela formen. Närbilderna (foten, ansiktet) är kameran på samma
//! figur. Allt i meter i kortets plan, origo under framfoten. Bilderna i assets/karaktarer/mamma-langhals är bara förlaga.
fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
use fframes::Svgr;

/// framfotens plats i dalen: till höger om raden, framför busken (växt 10) och ormbunken (växt 13)
#[allow(dead_code)] pub const MX: f64 = 1.95;
#[allow(dead_code)] pub const MZ: f64 = 0.10;
const FYLL: &str = "#7CC7BC";
const LJUS: &str = "#93D6CB";
const MORK: &str = "#6DB9AE";
const BAK: &str = "#69B3A8";
const KANT: &str = "#5DA497";
const MAGE: &str = "#C6ECE3";
const PRICK: &str = "#54A098";
const NAGEL: &str = "#F4ECD4";
/// kanten: mörk 0,005 m, vit 0,014 m utanför
const MK: f64 = 0.005;
const VK: f64 = 0.014;
/// benen: pelare 0,30 m breda, fötterna 0,42 × 0,16 m (framfoten stor i 26g)
const BENB: f64 = 0.20;   // smalare ben (Sanna 2026-12-18: "legs look too wide")
const FOTB: f64 = 0.42;
const FOTH: f64 = 0.16;
/// kortet: x −1,35…1,55, y −0,03…1,5 m, 800 px/m
const P: f64 = 800.;
const KX: [f64; 2] = [-1.35, 1.55];
const KY: [f64; 2] = [-0.03, 1.5];

/// mammas läge vid t: framfotens lyft och x, halsens slut J (där huvudet sitter) och huvudets vridning (grader, moturs), hur mycket hon ligger, om hon blundar
#[derive(Clone, Copy, Debug)]
pub struct Lage { pub lyft: f64, pub fx: f64, pub j: [f64; 2], pub rot: f64, pub ligg: f64, pub blund: bool, pub ans: Min }

/// mammas ansikte (riggprov 2026-12-18, Sanna: "more face expressions for mama dino"). Aldrig läskig: inga tänder, runda ögon,
/// rosa kinder. oga: ögats storlek, glad: glada ^-ögon, blund: slutna ögon (båda byts helt, aldrig halvt), lock: sömnigt ögonlock
/// 0–0,6, titt: blicken (m i huvudets ram), bryn: ögonbrynet (0–1) och hur högt det sitter (m), le: leendets storlek, mun: öppen
/// rund mun (0–1,6), kind: kindens styrka
#[derive(Clone, Copy, Debug)]
pub struct Min { pub oga: f64, pub glad: bool, pub blund: bool, pub lock: f64, pub titt: [f64; 2], pub bryn: f64, pub bryn_y: f64, pub le: f64, pub mun: f64, pub kind: f64 }

impl Min {
    pub fn ny(namn: &str) -> Min {
        let g = Min { oga: 1., glad: false, blund: false, lock: 0., titt: [0., 0.], bryn: 0., bryn_y: 0., le: 1., mun: 0., kind: 0.9 };
        match namn {
            "glad" => Min { le: 1.3, kind: 1., ..g },
            "forvanad" => Min { oga: 1.28, bryn: 1., bryn_y: 0.018, le: 0., mun: 0.7, kind: 0.75, ..g },
            "nyfiken" => Min { oga: 1.1, titt: [-0.008, -0.004], bryn: 0.8, bryn_y: 0.008, le: 0.7, ..g },
            "varm" => Min { glad: true, le: 1.5, kind: 1.05, ..g },
            "tacksam" => Min { glad: true, le: 1.7, kind: 1.25, bryn: 0.6, bryn_y: -0.004, ..g },
            "somnig" => Min { lock: 0.45, titt: [0., -0.004], le: 0.6, kind: 0.85, ..g },
            "sover" => Min { blund: true, le: 0.6, kind: 0.85, ..g },
            _ => g,
        }
    }
    /// blandar mot b med k; ögonen (glad, blund) byts helt vid halva
    pub fn mot(&self, b: &Min, k: f64) -> Min {
        let k = k.clamp(0., 1.); let l = |x: f64, y: f64| x + (y - x) * k;
        Min { oga: l(self.oga, b.oga), glad: if k >= 0.5 { b.glad } else { self.glad }, blund: if k >= 0.5 { b.blund } else { self.blund },
            lock: l(self.lock, b.lock), titt: [l(self.titt[0], b.titt[0]), l(self.titt[1], b.titt[1])], bryn: l(self.bryn, b.bryn),
            bryn_y: l(self.bryn_y, b.bryn_y), le: l(self.le, b.le), mun: l(self.mun, b.mun), kind: l(self.kind, b.kind) }
    }
}

const LAGG_J: [f64; 3] = [-0.39, 0.38, 14.];
const PUFF_J: [f64; 3] = [-0.74, 0.34, 22.];
const LIGG_J: [f64; 3] = [-0.16, 0.30, 18.];

fn huvud_pt(l: &Lage, q: [f64; 2]) -> [f64; 2] {
    let a = l.rot.to_radians(); [l.j[0] + q[0] * a.cos() - q[1] * a.sin(), l.j[1] + q[0] * a.sin() + q[1] * a.cos()]
}
fn bez(q: [[f64; 2]; 4], u: f64) -> [f64; 2] {
    let w = 1. - u; [0, 1].map(|k| w * w * w * q[0][k] + 3. * w * w * u * q[1][k] + 3. * w * u * u * q[2][k] + u * u * u * q[3][k])
}

/// mamma i kod. Lager: de bortre benen, svansen, de närmre benen (var och en med egen vit kant, som de smås ben), sedan kroppen,
/// halsen och huvudet som en form med gemensam kant, så att kroppens kant korsar benens överdel. Över allt ett svagt vaxkorn
/// (ljusare fläckar och fina mörka korn) som figurernas målade korn.
pub fn rita<'a>(l: &Lage) -> Svgr<'a> {
    let px = |x: f64| (x - KX[0]) * P; let py = |y: f64| (KY[1] - y) * P; let m = |v: f64| v * P;
    let f = |v: f64| format!("{v:.1}");
    let pt = |p: [f64; 2]| format!("{} {}", f(px(p[0])), f(py(p[1])));
    let g = l.ligg;
    // kroppen
    let (bx, by, rx, ry) = (lerp(0.4, 0.44, g), lerp(0.62, 0.3, g), lerp(0.55, 0.6, g), lerp(0.28, 0.27, g));
    let ell = |cx: f64, cy: f64, ax: f64, ay: f64| format!("M{} {} a{} {} 0 1 0 {} 0 a{} {} 0 1 0 {} 0 Z", f(px(cx - ax)), f(py(cy)), f(m(ax)), f(m(ay)), f(m(2. * ax)), f(m(ax)), f(m(ay)), f(m(-2. * ax)));
    let kropp = ell(bx, by, rx, ry);
    // halsen: en jämn kurva från kroppens framkant in under huvudets bakkant (ingen krok); liggande nästan vågrät
    let a = l.rot.to_radians(); let rv = |q: [f64; 2]| [q[0] * a.cos() - q[1] * a.sin(), q[0] * a.sin() + q[1] * a.cos()];
    let hb = huvud_pt(l, [-0.11, 0.05]);
    let d0 = [lerp(-0.35, -1., g), lerp(1., 0.12, g)]; let dl = d0[0].hypot(d0[1]); let d = rv([d0[0] / dl, d0[1] / dl]);
    let n0 = [bx - rx * 0.62, by + ry * 0.45];
    let up = [lerp(-0.06, -0.14, g), lerp(0.18, 0.0, g)];
    let kurva = [n0, [n0[0] + up[0], n0[1] + up[1]], [hb[0] - 0.2 * d[0], hb[1] - 0.2 * d[1]], hb];
    let mitt: Vec<[f64; 2]> = (0..=28).map(|i| bez(kurva, i as f64 / 28.)).collect();
    let n = mitt.len();
    let normal = |i: usize| { let (p, q) = (mitt[i.saturating_sub(1)], mitt[(i + 1).min(n - 1)]); let (tx, ty) = (q[0] - p[0], q[1] - p[1]); let ln = tx.hypot(ty).max(1e-9); [-ty / ln, tx / ln] };
    let bredd = |i: usize| lerp(0.2, 0.13, i as f64 / (n - 1) as f64);
    let sida = |k: f64| (0..n).map(|i| { let (c, nn, w) = (mitt[i], normal(i), bredd(i) / 2. * k); pt([c[0] + nn[0] * w, c[1] + nn[1] * w]) }).collect::<Vec<_>>();
    let hals = { let mut v = sida(1.); let mut h = sida(-1.); h.reverse(); v.extend(h); format!("M{} Z", v.join(" L")) };
    // huvudet: runt, med en rund nos framåt-nedåt, i huvudets ram
    let hp = |q: [f64; 2]| { let p = huvud_pt(l, q); [px(p[0]), py(p[1])] };
    let hc = hp([-0.17, 0.08]); let nos = hp([-0.27, 0.02]);
    let rot_svg = -l.rot;
    let huv = |fyll: &str, extra: f64| fframes::svgr!(<g>
        <circle cx={f(hc[0])} cy={f(hc[1])} r={f(m(0.125 + extra))} fill={fyll.to_string()} />
        <ellipse cx={f(nos[0])} cy={f(nos[1])} rx={f(m(0.1 + extra))} ry={f(m(0.078 + extra))} fill={fyll.to_string()} transform={format!("rotate({rot_svg:.1} {:.1} {:.1})", nos[0], nos[1])} />
    </g>);
    // benen: runda pelare som vidgas lite mot foten, rund tåbula framåt (vänster) och häl; [x, storlek]. Liggande viks de in och de
    // närmre fötterna tittar fram framför kroppen
    let ben_x = [(lerp(0.15, 0.25, g), 0.85), (lerp(0.86, 0.8, g), 0.85), (lerp(l.fx, -0.1, g), 1.0), (lerp(0.72, 0.95, g), 0.85)];
    let ben = |i: usize| { let (x, k) = ben_x[i]; let y = if i == 2 { l.lyft } else if i < 2 { 0.012 } else { 0. }; let w = BENB / 2.;
        let top = by.max(y + 0.2); let knae = lerp(y + 0.2, top, 0.5);
        let q = |dx: f64, dy: f64| pt([x + dx * k, y + dy * k]);
        let ab = |xx: f64, yy: f64| pt([xx, yy]);
        format!("M{} C{} {} {} C{} {} {} L{} C{} {} {} C{} {} {} Z",
            ab(x - w * k, top),
            ab(x - w * k * 1.06, knae), q(-w * 0.95, 0.2), q(-w * 1.25, 0.13),
            q(-w * 1.8, 0.09), q(-w * 1.85, 0.0), q(-w * 1.2, 0.0),
            q(w * 0.85, 0.0),
            q(w * 1.35, 0.0), q(w * 1.35, 0.1), q(w * 1.0, 0.14),
            ab(x + w * k * 0.98, knae), ab(x + w * k, top), ab(x + w * k, top)) };
    let naglar = |i: usize| { let (x, k) = ben_x[i]; let y = if i == 2 { l.lyft } else { 0. }; let w = BENB / 2.;
        [-1.6, -1.15, -0.7].iter().map(|dx| fframes::svgr!(<ellipse cx={f(px(x + dx * w * k))} cy={f(py(y + 0.028 * k))} rx={f(m(0.024 * k))} ry={f(m(0.03 * k))} fill={NAGEL} />)).collect::<Vec<_>>() };
    let benprickar = |i: usize| { let (x, k) = ben_x[i]; let y = if i == 2 { l.lyft } else { 0. };
        [(0.02, 0.3, 0.022), (-0.03, 0.42, 0.016), (0.03, 0.2, 0.014)].iter().filter(|q| y + q.1 < by - 0.05).map(|&(dx, dy, r)| fframes::svgr!(<circle cx={f(px(x + dx * k))} cy={f(py(y + dy))} r={f(m(r * k))} fill={PRICK} />)).collect::<Vec<_>>() };
    // svansen: kort och rund; liggande ringlar den sig fram längs marken runt kroppen
    let svans = { let v = 0.02 * (l.j[0] * 3.).sin(); let b0 = [bx + rx * 0.85, by + 0.04];
        let st = [b0, [b0[0] + 0.25, by], [b0[0] + 0.45, 0.25 + v], [bx + rx + 0.5, 0.12 + v]];
        let li = [b0, [bx + rx + 0.3, by - 0.05], [bx + rx + 0.28, 0.03], [bx + rx * 0.45, 0.05]];
        let c: [[f64; 2]; 4] = [0, 1, 2, 3].map(|i| [lerp(st[i][0], li[i][0], g), lerp(st[i][1], li[i][1], g)]);
        let pts: Vec<[f64; 2]> = (0..=16).map(|i| bez(c, i as f64 / 16.)).collect();
        let mut upp = vec![]; let mut ner = vec![];
        for i in 0..=16usize { let u = i as f64 / 16.; let (p, q) = (pts[i.saturating_sub(1)], pts[(i + 1).min(16)]); let (tx, ty) = (q[0] - p[0], q[1] - p[1]); let ln = tx.hypot(ty).max(1e-9);
            let nn = [-ty / ln, tx / ln]; let w = 0.085 * (1. - u) + 0.028; let c = pts[i];
            upp.push(pt([c[0] + nn[0] * w, c[1] + nn[1] * w])); ner.push(pt([c[0] - nn[0] * w, c[1] - nn[1] * w])); }
        ner.reverse(); format!("M{} L{} Z", upp.join(" L"), ner.join(" L")) };
    let bit = |d: &String, fyll: &'static str| fframes::svgr!(<g>
        <path d={d.clone()} fill="#FFFFFF" stroke="#FFFFFF" stroke-width={f(m(2. * (MK + VK)))} stroke-linejoin="round" />
        <path d={d.clone()} fill={fyll} stroke={KANT} stroke-width={f(m(2. * MK))} stroke-linejoin="round" />
    </g>);
    let streck = |d: &String, w: f64, farg: &'static str| fframes::svgr!(<path d={d.clone()} fill={farg} stroke={farg} stroke-width={f(m(w))} stroke-linejoin="round" />);
    let fyll = |d: &String, farg: &'static str| fframes::svgr!(<path d={d.clone()} fill={farg} />);
    // prickar på kroppen och halsen
    let mut prickar = vec![];
    for (dx, dy, r) in [(0.05, 0.55, 0.05), (0.35, 0.7, 0.04), (0.6, 0.35, 0.055), (0.25, 0.25, 0.035), (0.8, 0.0, 0.03), (0.5, 0.75, 0.03), (-0.2, 0.2, 0.03)] {
        prickar.push(fframes::svgr!(<circle cx={f(px(bx + dx * rx))} cy={f(py(by + dy * ry))} r={f(m(r))} fill={PRICK} />)); }
    for (i, sid, r) in [(4usize, -0.22, 0.026), (9, 0.25, 0.022), (14, -0.25, 0.021), (19, 0.22, 0.018), (24, -0.2, 0.016)] {
        let (c, nn, w) = (mitt[i], normal(i), bredd(i)); prickar.push(fframes::svgr!(<circle cx={f(px(c[0] + nn[0] * w * sid))} cy={f(py(c[1] + nn[1] * w * sid))} r={f(m(r))} fill={PRICK} />)); }
    // magen: ett smalt ljusare band längs kroppens underkant
    let mage = ell(bx - rx * 0.12, by - ry * 0.62, rx * 0.62, ry * 0.2);
    // ansiktet
    let oga = hp([-0.19, 0.1]); let glans = hp([-0.177, 0.118]); let kind = hp([-0.115, 0.045]); let nasa = hp([-0.345, 0.045]);
    let blund = [hp([-0.225, 0.095]), hp([-0.19, 0.075]), hp([-0.155, 0.095])];
    let a = l.ans;
    let bage = |q: [[f64; 2]; 3], w: f64| fframes::svgr!(<path d={format!("M{} {} Q{} {} {} {}", f(q[0][0]), f(q[0][1]), f(q[1][0]), f(q[1][1]), f(q[2][0]), f(q[2][1]))} fill="none" stroke="#2E2220" stroke-width={f(m(w))} stroke-linecap="round" />);
    let ansikte = if l.blund { bage(blund, 0.012) }
        else if a.glad { bage([hp([-0.222, 0.092]), hp([-0.19, 0.13]), hp([-0.158, 0.092])], 0.012) }
        else {
            // ögat (storlek, blick) med glans, och ett sömnigt ögonlock i huvudets färg ovanpå
            let r = 0.034 * a.oga; let (ox, oy) = (-0.19 + a.titt[0], 0.1 + a.titt[1]);
            let oc = hp([ox, oy]); let gl = hp([ox + 0.013 * a.oga, oy + 0.018 * a.oga - 0.06 * a.lock]);
            // ögonlocket: en rund lockform ovanifrån, vars underkant buktar nedåt som ett tungt, nöjt lock (en rak kant såg arg ut)
            let lock = if a.lock > 0.01 { let rl = r * 1.25; let c = hp([ox, oy + r + rl - 2. * r * a.lock.min(0.9)]);
                fframes::svgr!(<g clip-path="url(#mamma-oga)"><circle cx={f(c[0])} cy={f(c[1])} r={f(m(rl))} fill={FYLL} stroke="#2E2220" stroke-width={f(m(0.018))} /></g>) }
                else { Svgr::empty() };
            let klipp = fframes::svgr!(<clipPath id="mamma-oga"><circle cx={f(oc[0])} cy={f(oc[1])} r={f(m(r + 0.006))} /></clipPath>);
            fframes::svgr!(<g>{klipp}<circle cx={f(oc[0])} cy={f(oc[1])} r={f(m(r))} fill="#2A1E1A" /><circle cx={f(gl[0])} cy={f(gl[1])} r={f(m((0.012 - 0.006 * a.lock) * a.oga))} fill="#FFFFFF" />{lock}</g>) };
    let _ = (oga, glans);
    let bryn = if a.bryn > 0.01 { let y = 0.158 + a.bryn_y; let q = [hp([-0.218, y - 0.006]), hp([-0.19, y + 0.008]), hp([-0.162, y - 0.006])];
        fframes::svgr!(<g opacity={f(a.bryn)}>{bage(q, 0.009)}</g>) } else { Svgr::empty() };
    // leendet (le: storlek) eller den öppna runda munnen (förvånad, gäspar), aldrig tänder
    let lek = a.le.max(0.);
    let le = [hp([-0.3 - 0.03 * (0.6 + 0.4 * lek), -0.02 - 0.004 * lek]), hp([-0.3, -0.025 - 0.02 * lek]), hp([-0.3 + 0.04 * (0.6 + 0.4 * lek), -0.03 - 0.004 * lek])];
    let le_op = (1. - (a.mun - 0.2) / 0.3).clamp(0., 1.) * lek.min(1.).max(0.15);
    let munnen = if a.mun > 0.05 { let c = hp([-0.3, -0.04]); fframes::svgr!(<ellipse cx={f(c[0])} cy={f(c[1])} rx={f(m(0.012 * a.mun))} ry={f(m(0.016 * a.mun))} fill="#7A3A32" transform={format!("rotate({:.1} {:.1} {:.1})", -l.rot, c[0], c[1])} />) } else { Svgr::empty() };
    let (w, h) = ((KX[1] - KX[0]) * P, (KY[1] - KY[0]) * P);
    let glans_k = ell(bx - rx * 0.3, by + ry * 0.5, rx * 0.5, ry * 0.3);
    let skugga_k = ell(bx + rx * 0.1, by - ry * 0.8, rx * 0.95, ry * 0.4);
    let enda = [kropp.clone(), hals.clone()];
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={format!("{w:.0}")} height={format!("{h:.0}")}>
        <defs>
            <clipPath id="kropp"><path d={kropp.clone()} /></clipPath>
            <filter id="mamma-korn" filterUnits="userSpaceOnUse" x="0" y="0" width={format!("{w:.0}")} height={format!("{h:.0}")} color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="3" result="b" />
                <feColorMatrix in="b" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.45 0 0 0 -0.2" result="ljus" />
                <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="1" seed="5" result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.35  0 0 0 0 0.32  0.6 0 0 0 -0.3" result="mork" />
                <feMerge result="m"><feMergeNode in="SourceGraphic" /><feMergeNode in="ljus" /><feMergeNode in="mork" /></feMerge>
                <feComposite in="m" in2="SourceAlpha" operator="in" />
            </filter>
        </defs>
        <g filter="url(#mamma-korn)">
            {bit(&ben(0), BAK)}{bit(&ben(1), BAK)}
            {bit(&svans, FYLL)}
            {bit(&ben(3), FYLL)}{naglar(3)}{benprickar(3)}
            {bit(&ben(2), FYLL)}{naglar(2)}{benprickar(2)}
            // kroppen, halsen och huvudet: en form
            {enda.iter().map(|d| streck(d, 2. * (MK + VK), "#FFFFFF")).collect::<Vec<_>>()}
            {huv("#FFFFFF", MK + VK)}
            {enda.iter().map(|d| streck(d, 2. * MK, KANT)).collect::<Vec<_>>()}
            {huv(KANT, MK)}
            {fyll(&kropp, FYLL)}
            <g clip-path="url(#kropp)">
                <path d={skugga_k} fill={MORK} opacity="0.6" />
                <path d={glans_k} fill={LJUS} opacity="0.6" />
                <path d={mage} fill={MAGE} opacity="0.55" />
            </g>
            {fyll(&hals, FYLL)}
            {prickar}
            {huv(FYLL, 0.)}
            <ellipse cx={f(kind[0])} cy={f(kind[1])} rx={f(m(0.034 * (0.85 + 0.15 * a.kind)))} ry={f(m(0.024 * (0.85 + 0.15 * a.kind)))} fill="#F4A3A6" opacity={f(a.kind.min(1.))} />
            <circle cx={f(nasa[0])} cy={f(nasa[1])} r={f(m(0.008))} fill="#3B6E66" />
            <path d={format!("M{} {} Q{} {} {} {}", f(le[0][0]), f(le[0][1]), f(le[1][0]), f(le[1][1]), f(le[2][0]), f(le[2][1]))} fill="none" stroke="#2E2220" stroke-width={f(m(0.009))} stroke-linecap="round" opacity={f(le_op)} />
            {munnen}
            {ansikte}{bryn}
        </g>
    </svg>)
}

/// kortets viewBox (1024-rutan som FigurKort vill ha), fötterna i y 1000 och meter per px
pub const KORT_VB: (f64, f64, f64, f64) = (512. + KX[0] * P, 1000. - KY[1] * P, (KX[1] - KX[0]) * P, (KY[1] - KY[0]) * P);
pub const KORT_E: f64 = 1. / P;
/// en punkt i huvudets ram (m, origo J) → mammas kort (m, origo under framfoten)
pub fn huvud_lokal(l: &Lage, q: [f64; 2]) -> [f64; 2] { huvud_pt(l, q) }
/// stående och glad, som i 099 (STA), med andning och blink
pub fn staende(t: f64, lyft: f64) -> Lage {
    let mut ans = Min::ny("glad");
    ans.blund = (t + 1.3) % 4.2 < 0.13;
    Lage { lyft, fx: 0., j: [-0.12 + 0.01 * (t * 0.8).sin(), 1.12 + 0.008 * (t * 1.1).sin()], rot: 0., ligg: 0., blund: ans.blund, ans }
}
