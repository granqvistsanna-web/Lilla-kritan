// LAGER=1 (Sanna 20/12: "we need set motion to water fall", "new image bg with layers so we can move layers around for some depth"):
// ängen i djuplager i stället för en enda målning. Varje lager är en bild (Flow, urklippt, media/lager-*.png) i grundvyns px,
// lagd på ett plan i sitt eget djup framför KAM_POS. Djupet räknas ur raden där lagret står på marken (y = 0), så att grundvyn
// ser ut precis som förut och lagret står på marken var kameran än står; när kameran stiger (introt) eller sänks glider de
// nära lagren mer än de bortre. Himlen och molnen ligger oändligt långt bort, marken är jämn (ritad oändligt långt bort som
// förut, så att inget målat glider mot fötterna). Stigen ritas på marken i 3D. Vattenfallet: vattenfall2 flyttat till bergets fall.

/// standard sedan Sanna godkände 20/12 ("Yes, make default"); LAGER=0 ger tillbaka den gamla ängsbilden
fn lager_pa() -> bool { !std::env::var("LAGER").is_ok_and(|v| v == "0") }

/// avståndet längs grundvyns blickriktning till marken i grundvyns rad py (mitten av bilden)
fn djup_rad(py: f64) -> f32 {
    let d = bas_riktning(960., py);
    if d.y >= -1e-4 { return 5000.; }
    -KAM_POS[1] / d.y
}

/// grundvyns px på ett plan djup m bort, sett med kameran cam: affin som bild_matris, men planet står still i världen
fn lager_matris(cam: &Camera, kam_d: Vec3, djup: f32) -> String {
    let (cx, cy) = bas_px(kam_d);
    let o = Vec3::from(KAM_POS);
    let pr = |px: f64, py: f64| cam.project(o + bas_riktning(px, py) * djup, WIDTH as f32, HEIGHT as f32).map(|q| [q.x as f64, q.y as f64]).unwrap_or([0., 0.]);
    let (p, q, r_) = (pr(cx, cy), pr(cx + 100., cy), pr(cx, cy + 100.));
    let (a, b, c, d) = ((q[0] - p[0]) / 100., (q[1] - p[1]) / 100., (r_[0] - p[0]) / 100., (r_[1] - p[1]) / 100.);
    format!("matrix({:.5} {:.5} {:.5} {:.5} {:.2} {:.2})", a, b, c, d, p[0] - a * cx - c * cy, p[1] - b * cx - d * cy)
}

/// lagren: bild, ruta i grundvyns px (x, y, bredd, höjd) och raden där lagret står på marken (None = oändligt långt bort)
struct Lager { fil: &'static str, ruta: [f64; 4], fot: Option<f64> }
const L_HIMMEL: Lager = Lager { fil: "lager-himmel.jpg", ruta: [-480., -270., 2880., 1000.], fot: None };
const L_KULLAR: Lager = Lager { fil: "lager-kullar.png", ruta: [-480., 482., 2880., 174.], fot: Some(640.) };
const L_BERG: Lager = Lager { fil: "lager-berg.png", ruta: [912., 374., 502., 299.], fot: Some(644.) };
/// ormbunkarna i grundvyns skala som gras-2:s rad (ca 210 px hög); en speglad kopia till höger, skarven i luckan vid stigen
const L_ORMBUNKAR: Lager = Lager { fil: "lager-ormbunkar.png", ruta: [-252., 568., 1344., 242.], fot: Some(810.) };
/// en andra, lägre och disigare buskrad långt bort (ca 70 m), så att ängen mellan ormbunkarna och berget inte står tom när kameran
/// stiger i introt; samma bild, mindre och utdragen på bredden
const L_BUSKAR_LANGT: Lager = Lager { fil: "lager-ormbunkar.png", ruta: [-480., 572., 760., 120.], fot: Some(690.) };
/// mellanraden (ca 43 m), mellan ormbunkarna och den bortre raden
const L_BUSKAR_MITT: Lager = Lager { fil: "lager-ormbunkar.png", ruta: [-300., 580., 1000., 160.], fot: Some(738.) };
/// två rader till mellan de tre (Sanna 20/12: "no gaps between middle layer rows of ormbunkar gets seen on birdweye view"):
/// från flygbilden i introt syntes ljusa marksträngar mellan raderna; nu överlappar de
const L_BUSKAR_MELLAN1: Lager = Lager { fil: "lager-ormbunkar.png", ruta: [-390., 578., 880., 140.], fot: Some(714.) };
const L_BUSKAR_MELLAN2: Lager = Lager { fil: "lager-ormbunkar.png", ruta: [-276., 578., 1170., 200.], fot: Some(774.) };
const L_MARK: Lager = Lager { fil: "lager-mark.jpg", ruta: [-480., 600., 2880., 900.], fot: None };
/// molnen (Sanna 20/12: "make clouds more faint", sedan "a bit stronger"): 72 % och lite mjuka, så att de smälter in i himlen
/// molnen: bild, bredd i grundvyns px, höjd/bredd, startplats (x, y) och fart (px/s åt höger; 270 s ≈ 600–800 px)
const MOLN: [(&str, f64, f64, f64, f64, f64); 3] = [("lager-moln-1.png", 470., 0.394, 720., 40., 2.2), ("lager-moln-2.png", 330., 0.5, 1500., 110., 3.0), ("lager-moln-3.png", 230., 0.494, 2150., 200., 2.6)];
/// solen (Sanna 20/12: "the sun we can animate too"): egen bild, mitt (x, y) och radie i grundvyns px, oändligt långt bort
const SOL: (&str, f64, f64, f64) = ("lager-sol.png", 270., 330., 78.);
/// vattenfallet i bergets bild (grundvyns px): fallets vänstra och högra kant, läppen, foten och dammens mitt (x, y)
const FALL: [f64; 6] = [1133., 1182., 405., 604., 1157., 630.];
/// stigens bredd på marken (m) och färg
const STIG_BREDD: f32 = 1.3;

fn lager_bild<'a>(ctx: &FFramesContext<'a, '_>, l: &Lager, cam: &Camera, kam_d: Vec3, bm: &str, extra: Svgr<'a>, mask: Option<&str>) -> Svgr<'a> {
    let Some(b) = ctx.get_image(l.fil) else { return Svgr::empty() };
    let tr = match l.fot { Some(rad) => lager_matris(cam, kam_d, djup_rad(rad)), None => bm.to_string() };
    let bild = match mask {
        // med mask: ormbunksraderna, kopior bredvid varandra (varannan speglad, så att skarvarna möts) tills raden räcker åt höger
        Some(m) => {
            let mut v: Vec<Svgr<'a>> = vec![];
            let mut x = l.ruta[0];
            let mut k = 0;
            while x < 2500. {
                let bild = fframes::svgr!(<image href={b.href()} x={x} y={l.ruta[1]} width={l.ruta[2]} height={l.ruta[3]} preserveAspectRatio="none" />);
                v.push(if k % 2 == 0 { bild } else { fframes::svgr!(<g transform={format!("translate({:.1} 0) scale(-1 1)", 2. * x + l.ruta[2])}>{bild}</g>) });
                x += l.ruta[2];
                k += 1;
            }
            fframes::svgr!(<g mask={m.to_string()}>{v}</g>)
        }
        None => fframes::svgr!(<image href={b.href()} x={l.ruta[0]} y={l.ruta[1]} width={l.ruta[2]} height={l.ruta[3]} preserveAspectRatio="none" />),
    };
    fframes::svgr!(<g transform={tr}>{bild}{extra}</g>)
}

/// stigen på marken: mittlinjen ur grundvyns px (samma som fotspåren) till marken i 3D, en jämn bredd, projicerad med kameran
fn stig_svg<'a>(cam: &Camera, stig: &[(f64, f64)]) -> Svgr<'a> {
    let o = Vec3::from(KAM_POS);
    let mark = |px: f64, py: f64| { let d = bas_riktning(px, py); o + d * (-o.y / d.y) };
    // tätare punkter längs linjen (mjuk kurva genom stigens punkter)
    let mut m: Vec<Vec3> = vec![];
    for w in stig.windows(2) {
        for k in 0..8 { let u = k as f64 / 8.; m.push(mark(w[0].0 + (w[1].0 - w[0].0) * u, w[0].1 + (w[1].1 - w[0].1) * u)); }
    }
    let s = stig[stig.len() - 1];
    m.push(mark(s.0, s.1));
    let mut l: Vec<[f64; 2]> = vec![];
    let mut r: Vec<[f64; 2]> = vec![];
    for i in 0..m.len() {
        let a = m[i.saturating_sub(1)];
        let b = m[(i + 1).min(m.len() - 1)];
        let t = (b - a).normalize_or_zero();
        let n = vec3(-t.z, 0., t.x);
        // smalare mot dammen
        let bb = STIG_BREDD * (1. - 0.45 * i as f32 / m.len() as f32) / 2.;
        let pr = |p: Vec3| cam.project(p, WIDTH as f32, HEIGHT as f32).map(|q| [q.x as f64, q.y as f64]);
        if let (Some(p), Some(q)) = (pr(m[i] + n * bb), pr(m[i] - n * bb)) { l.push(p); r.push(q); }
    }
    if l.len() < 2 { return Svgr::empty(); }
    let mut d = format!("M{:.1} {:.1}", l[0][0], l[0][1]);
    for p in l.iter().skip(1) { d += &format!(" L{:.1} {:.1}", p[0], p[1]); }
    for p in r.iter().rev() { d += &format!(" L{:.1} {:.1}", p[0], p[1]); }
    d += " Z";
    // stigen tonar in från mynningen (där fotspåren på 3D-marken tar över), inget tvärt slut
    let k = 10.min(l.len() - 1);
    let (a0, a1) = ([(l[0][0] + r[0][0]) / 2., (l[0][1] + r[0][1]) / 2.], [(l[k][0] + r[k][0]) / 2., (l[k][1] + r[k][1]) / 2.]);
    fframes::svgr!(<g filter="url(#stigmjuk)">
        <linearGradient id="stigton" gradientUnits="userSpaceOnUse" x1={a0[0]} y1={a0[1]} x2={a1[0]} y2={a1[1]}><stop offset="0" stop-color="#E9CFA2" stop-opacity="0" /><stop offset="1" stop-color="#E9CFA2" /></linearGradient>
        <path d={d} fill="url(#stigton)" />
    </g>)
}

/// vattenfallet på bergets fall: vattenfall2 (gras-2:s fall x 1134–1181, läppen 367, foten 592, dammen 613) flyttat och skalat
fn fall_lager<'a>(t: f64) -> Svgr<'a> {
    let (x0, x1, yt, yb, _px, py) = (FALL[0], FALL[1], FALL[2], FALL[3], FALL[4], FALL[5]);
    let sx = (x1 - x0) / 47.;
    let sy = (yb - yt) / 225.;
    let s = (sx + sy) / 2.;
    let _ = py;
    let tr = format!("translate({:.2} {:.2}) scale({:.4} {:.4}) translate(-1134 -367)", x0, yt, sx, sy);
    let _ = s;
    let g = glimt_berg(t);
    fframes::svgr!(<g transform={tr}>{vattenfall2(t, g)}</g>)
}

/// hela bakgrunden i lager, i rutans px (ritas före figurerna i stället för ängens bild)
/// gras-2:s sandstig i grundvyns px (samma punkter som fotspåren i lib.rs), från mynningen på ängen upp till dammen
const STIG: [(f64, f64); 9] = [(1068., 855.), (1052., 820.), (1042., 795.), (1050., 770.), (1080., 750.), (1112., 730.), (1136., 710.), (1152., 690.), (1150., 645.)];

fn lager_bg<'a>(ctx: &FFramesContext<'a, '_>, cam: &Camera, kam_d: Vec3, bm: &str, t: f64) -> Svgr<'a> {
    let moln: Vec<Svgr<'a>> = MOLN.iter().filter_map(|&(fil, bredd, hb, x, y, fart)| {
        let b = ctx.get_image(fil)?;
        let x = (x + fart * t + 480.).rem_euclid(2880. + bredd) - 480. - bredd;
        Some(fframes::svgr!(<image href={b.href()} x={x} y={y} width={bredd} height={bredd * hb} preserveAspectRatio="none" />))
    }).collect();
    // solen: ett mjukt sken som andas långsamt (8 s), svaga strålar som vrider sig 1,2°/s, skivan själv lite levande
    let (sx, sy, sr) = (SOL.1, SOL.2, SOL.3);
    let andas = (t * TAU / 8.).sin();
    let stralar: Vec<Svgr<'a>> = (0..9).map(|i| {
        let a = (i as f64 * 40. + t * 1.2).to_radians();
        let (l, b) = (sr * (5.2 + 0.8 * (t * 0.5 + i as f64 * 1.7).sin()), 0.22);
        let p = |r: f64, v: f64| format!("{:.1} {:.1}", sx + r * (a + v).cos(), sy + r * (a + v).sin());
        fframes::svgr!(<path d={format!("M{} L{} L{} Z", p(sr * 0.8, 0.), p(l, b / 2.), p(l, -b / 2.))} fill="#FFE7AE" opacity={0.13 + 0.04 * (t * 0.7 + i as f64).sin()} />)
    }).collect();
    let skiva = match ctx.get_image(SOL.0) {
        Some(b) => fframes::svgr!(<image href={b.href()} x={sx - 1.4 * sr} y={sy - 1.4 * sr} width={2.8 * sr} height={2.8 * sr} clip-path="url(#solklipp)" />),
        None => Svgr::empty(),
    };
    // tydlig rund sol (Sanna 20/12: "shape of sun in sky is a bit unclear"): mättat varmgul skiva mot den ljusa persikohimlen,
    // ljusare mitt, nästan platt (en djup kant gjorde den till en boll), kanten mjukad 1,5 px (krita, inte klistermärke);
    // Flow-solens kritkorn (bara mitten av bilden, klippt till skivan) multipliceras in. Skenet är litet och svagt (r 2,4) och andas 8 s, bara strålarna når längre ut.
    let sol = fframes::svgr!(<g>
        <defs>
            <radialGradient id="solskiva"><stop offset="0" stop-color="#FFF4CC" /><stop offset="0.55" stop-color="#FFE7A2" /><stop offset="1" stop-color="#FFDC8C" /></radialGradient>
            <radialGradient id="solsken"><stop offset="0.38" stop-color="#FFE7A8" stop-opacity="0.8" /><stop offset="0.6" stop-color="#FFE7B0" stop-opacity="0.25" /><stop offset="1" stop-color="#FFEBC0" stop-opacity="0" /></radialGradient>
            <clipPath id="solklipp"><circle cx={sx} cy={sy} r={sr} /></clipPath>
            <filter id="solkant" x="-0.1" y="-0.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="1.5" /></filter>
        </defs>
        <circle cx={sx} cy={sy} r={sr * (3.6 + 0.2 * andas)} fill="url(#solglod)" opacity={0.28 + 0.06 * andas} />
        <g filter="url(#stralmjuk)">{stralar}</g>
        <circle cx={sx} cy={sy} r={sr * (2.4 + 0.1 * andas)} fill="url(#solsken)" opacity={0.6 + 0.1 * andas} />
        <g filter="url(#solkant)" transform={format!("translate({sx} {sy}) scale({:.4}) translate({} {})", 1. + 0.012 * andas, -sx, -sy)}>
            <circle cx={sx} cy={sy} r={sr} fill="url(#solskiva)" />
            <g opacity="0.9" style="mix-blend-mode:multiply">{skiva}</g>
        </g>
    </g>);
    let himmel = lager_bild(ctx, &L_HIMMEL, cam, kam_d, bm, fframes::svgr!(<g>{sol}<g opacity="0.72" filter="url(#molnmjuk2)">{moln}</g></g>), None);
    let kullar = lager_bild(ctx, &L_KULLAR, cam, kam_d, bm, Svgr::empty(), None);
    let berg = lager_bild(ctx, &L_BERG, cam, kam_d, bm, fall_lager(t), None);
    let mark = lager_bild(ctx, &L_MARK, cam, kam_d, bm, Svgr::empty(), None);
    // luckan i ormbunkarna där stigen går in (grundvyns px)
    let lucka = fframes::svgr!(<mask id="ormlucka" maskUnits="userSpaceOnUse" x="-480" y="0" width="2880" height="1200">
        <rect x="-480" y="0" width="2880" height="1200" fill="#fff" />
        <ellipse cx="1080" cy="790" rx="58" ry="150" fill="#000" filter="url(#luckmjuk)" transform="rotate(-22 1080 790)" />
        <ellipse cx="1150" cy="652" rx="230" ry="46" fill="#000" filter="url(#luckmjuk)" />
    </mask>);
    // markens fläckar under stigen och ormbunkarna, strecken, stenarna och löven framför (de ligger närmare än ormbunksraden)
    let (flackar, detaljer) = mark_detaljer(cam);
    let orm = lager_bild(ctx, &L_ORMBUNKAR, cam, kam_d, bm, Svgr::empty(), Some("url(#ormlucka)"));
    // den bortre raden: lucka för stigen och gläntan runt dammen
    let lucka2 = fframes::svgr!(<mask id="ormlucka2" maskUnits="userSpaceOnUse" x="-480" y="0" width="2880" height="1200">
        <rect x="-480" y="0" width="2880" height="1200" fill="#fff" />
        <ellipse cx="1152" cy="655" rx="150" ry="50" fill="#000" filter="url(#luckmjuk)" />
    </mask>);
    let langt = lager_bild(ctx, &L_BUSKAR_LANGT, cam, kam_d, bm, Svgr::empty(), Some("url(#ormlucka2)"));
    let lucka3 = fframes::svgr!(<mask id="ormlucka3" maskUnits="userSpaceOnUse" x="-480" y="0" width="2880" height="1200">
        <rect x="-480" y="0" width="2880" height="1200" fill="#fff" />
        <ellipse cx="1112" cy="728" rx="70" ry="90" fill="#000" filter="url(#luckmjuk)" />
    </mask>);
    let mitt = lager_bild(ctx, &L_BUSKAR_MITT, cam, kam_d, bm, Svgr::empty(), Some("url(#ormlucka3)"));
    // de nya mellanraderna: luckan följer stigen
    let stigd: String = STIG.iter().enumerate().map(|(i, p)| format!("{}{:.0} {:.0} ", if i == 0 { "M" } else { "L" }, p.0, p.1)).collect();
    let lucka4 = fframes::svgr!(<mask id="ormlucka4" maskUnits="userSpaceOnUse" x="-480" y="0" width="2880" height="1200">
        <rect x="-480" y="0" width="2880" height="1200" fill="#fff" />
        <path d={stigd} fill="none" stroke="#000" stroke-width="95" stroke-linecap="round" filter="url(#luckmjuk)" />
        <ellipse cx="1152" cy="655" rx="150" ry="50" fill="#000" filter="url(#luckmjuk)" />
    </mask>);
    let mellan1 = lager_bild(ctx, &L_BUSKAR_MELLAN1, cam, kam_d, bm, Svgr::empty(), Some("url(#ormlucka4)"));
    let mellan2 = lager_bild(ctx, &L_BUSKAR_MELLAN2, cam, kam_d, bm, Svgr::empty(), Some("url(#ormlucka4)"));
    fframes::svgr!(<g>
        <defs>
            <filter id="stigmjuk" x="-0.1" y="-0.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="1.6" /></filter>
            <filter id="luckmjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="14" /></filter>
            {lucka}{lucka2}{lucka3}{lucka4}
            <filter id="molnmjuk2" x="-0.3" y="-0.5" width="1.6" height="2"><feGaussianBlur stdDeviation="3.5" /></filter>
            <filter id="dis_langt" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.72 0 0 0 0.25  0 0.72 0 0 0.26  0 0 0.72 0 0.24  0 0 0 1 0" /></filter>
            <filter id="dis_mitt" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.85 0 0 0 0.14  0 0.85 0 0 0.15  0 0 0.85 0 0.13  0 0 0 1 0" /></filter>
        </defs>
        {himmel}{kullar}{mark}{flackar}{stig_svg(cam, &STIG)}{berg}<g filter="url(#dis_langt)">{langt}</g><g filter="url(#dis_langt)" opacity="0.97">{mellan1}</g><g filter="url(#dis_mitt)">{mitt}</g><g filter="url(#dis_mitt)">{mellan2}</g>{orm}{detaljer}
    </g>)
}

/// förgrunden (Sanna 20/12: "consider what we can use for a fg element", referensbild: mörka grässtrån i siluett med fjäderlätta
/// vippor i bildkanten). Ritas i rutan, tätt mot kanterna (aldrig över dinorna), lite oskarp. Den står nära kameran: glider mer än
/// bakgrunden när kameran vrids och åker ut ur bild när kameran stiger i introt. Vajar långsamt. FORGRUND=0 stänger av
/// Förgrunden står i världen (Sanna 20/12: "the fg assets look lovely but the follow camera too much no?"): strånas teckning är i
/// grundvyns px, lagd på ett plan FG_DJUP m framför kameran (lager_matris), med stråna förlängda ner till marken. Panorering
/// flyttar dem som allt annat (så de lämnar bilden), inzoomning förstorar dem ut ur bilden, och när kameran sänks, höjs eller
/// åker framåt glider de förbi fortare än ängen. Från flygbilden i introt är de borta; de stiger in underifrån när kameran sjunker
const FG_DJUP: f32 = 4.0;
fn forgrund<'a>(t: f64, cam: &Camera, kam_d: Vec3, kam_y: f32) -> Svgr<'a> {
    if std::env::var("FORGRUND").is_ok_and(|v| v == "0") { return Svgr::empty(); }
    // borta i flygbilden (de skulle stå som mörka fläckar på ängen): från 1,6 m över grundhöjden har kameran redan lyft dem ur bild,
    // så de byts av och på utom synhåll; ingen toning (halvgenomskinliga strån såg ut som grönt glas)
    if kam_y - KAM_POS[1] > 1.6 { return Svgr::empty(); }
    // raden där planet når marken (grundvyns px): stråna ritas ända ner dit, så att inga svävar när kameran står högre
    let (mut lo, mut hi) = (640., 6000.);
    for _ in 0..40 { let m = (lo + hi) / 2.; if djup_rad(m) > FG_DJUP { lo = m } else { hi = m } }
    let yf = hi + 20.;
    let farg = "#22423B";
    // ett strå: (fot x, längd, lutning, bredd, fas); kurvan böjer sig mer i toppen
    let stra = |x0: f64, l: f64, lut: f64, b: f64, fas: f64| {
        let v = lut + 0.035 * (t * 0.8 + fas).sin() + 0.015 * (t * 1.9 + fas * 2.).sin();
        let (y0, mx, my) = (1090., x0 + l * 0.35 * v.sin(), 1090. - l * 0.55);
        let (tx, ty) = (x0 + l * (v * 1.9).sin(), 1090. - l * (v * 1.9).cos());
        format!("M{:.1} {yf:.1} L{:.1} {y0} Q{:.1} {:.1} {:.1} {:.1} Q{:.1} {:.1} {:.1} {y0} L{:.1} {yf:.1} Z", x0 - b, x0 - b, mx - b * 0.4, my, tx, ty, mx + b * 0.4, my, x0 + b, x0 + b)
    };
    // en vippa: tunna strålar i en solfjäder i toppen av ett strå
    let vippa = |x0: f64, l: f64, lut: f64, fas: f64| {
        let v = lut + 0.04 * (t * 0.7 + fas).sin();
        let (tx, ty) = (x0 + l * (v * 1.6).sin(), 1090. - l * (v * 1.6).cos());
        let stjalk = format!("M{x0:.1} {yf:.1} L{x0:.1} 1090 Q{:.1} {:.1} {tx:.1} {ty:.1}", x0 + l * 0.3 * v.sin(), 1090. - l * 0.5);
        let mut s = String::new();
        for i in 0..15 {
            let a = -1.25 + 2.5 * i as f64 / 14. + v + 0.03 * (t * 1.3 + i as f64 + fas).sin();
            let r = l * (0.17 + 0.05 * ((i * 7) % 5) as f64 / 4.);
            s += &format!("M{tx:.1} {ty:.1} Q{:.1} {:.1} {:.1} {:.1} ", tx + r * 0.5 * a.sin(), ty - r * 0.6 * a.cos(), tx + r * (a * 1.15).sin(), ty - r * (a * 0.9).cos() + r * 0.25);
        }
        fframes::svgr!(<g><path d={stjalk} fill="none" stroke={farg} stroke-width="3" /><path d={s} fill="none" stroke="#F6F0DE" stroke-width="3" stroke-linecap="round" opacity="0.9" /></g>)
    };
    // höger: den höga tuvan med vipporna; vänster: några låga strån
    let hoger = [(1900., 620., -0.25, 16., 0.), (1870., 520., -0.12, 14., 1.3), (1935., 700., -0.33, 18., 2.1), (1845., 380., -0.05, 13., 0.7),
        (1915., 460., -0.45, 15., 3.3), (1880., 300., 0.08, 12., 4.4), (1950., 560., -0.18, 16., 5.0), (1890., 410., -0.6, 14., 6.1),
        (1925., 350., 0.15, 13., 2.6), (1960., 640., -0.08, 16., 3.9)];
    let vanster = [(10., 300., 0.28, 15., 0.4), (40., 230., 0.15, 13., 1.9), (-10., 360., 0.38, 16., 2.8), (65., 170., 0.05, 12., 3.6), (25., 260., 0.5, 13., 4.7)];
    let mut d = String::new();
    for &(x, l, lut, b, f) in hoger.iter().chain(vanster.iter()) { d += &stra(x, l, lut, b, f); d += " "; }
    let vippor = fframes::svgr!(<g>{vippa(1858., 640., -0.2, 0.3)}{vippa(1905., 520., -0.32, 1.7)}{vippa(1820., 430., -0.1, 3.1)}</g>);
    fframes::svgr!(<g transform={lager_matris(cam, kam_d, FG_DJUP)} filter="url(#fgmjuk)">
        <defs><filter id="fgmjuk" x="-0.2" y="-0.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="1.6" /></filter></defs>
        {vippor}
        <path d={d} fill={farg} opacity="0.94" />
    </g>)
}

/// bärbusken som de små dinorna äter ur i rad 05 (Sanna 20/12: "add a bush small dinos eat from", "one big bush"): en stor bred buske (media/lager-buske.png,
/// Flow) på marken under varje litet huvud, lite bakom i djupet så att munnen når ner i den. Ritas med bakgrunden (bakom figurerna),
/// står i ängen i akt 1 (till rad 10). (plats på marken, höjd m)
/// buskbildens bredd och höjd (px), sätts när bilden klipps
const BUSKE_STORLEK: (f64, f64) = (1674., 1059.);
fn buskar_svg<'a>(ctx: &FFramesContext<'a, '_>, cam: &Camera, buskar: &[(Vec3, f32, f32)]) -> Svgr<'a> {
    // busken själv är ett kort i 3D-scenen (buske_kort), så att mamma kan stå bakom den; här bara skuggan på marken
    if ctx.get_image("lager-buske.png").is_none() { return Svgr::empty() }
    let (bw, bh) = BUSKE_STORLEK;
    let mut v: Vec<(f32, Svgr<'a>)> = vec![];
    for &(p, h, bredd) in buskar {
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32);
        let (Some(a), Some(c)) = (pr(p), pr(p + vec3(0., h, 0.))) else { continue };
        let hp = (a.y - c.y) as f64;
        if hp < 2. { continue; }
        // bredden (m) ur två punkter på marken längs z; 0 = bildens egna proportioner
        let wp = match (bredd > 0., pr(p - vec3(0., 0., bredd / 2.)), pr(p + vec3(0., 0., bredd / 2.))) { (true, Some(l), Some(r)) => (r.x - l.x).abs() as f64, _ => hp * bw / bh };
        // skugga under busken
        v.push((a.z, fframes::svgr!(<g>
            <ellipse cx={a.x as f64} cy={a.y as f64 - hp * 0.04} rx={wp * 0.45} ry={hp * 0.09} fill={SKUGGA} opacity="0.35" filter="url(#mjuk)" />
        </g>)));
    }
    v.sort_by(|x, y| y.0.partial_cmp(&x.0).unwrap_or(std::cmp::Ordering::Equal));
    let v: Vec<Svgr<'a>> = v.into_iter().map(|x| x.1).collect();
    fframes::svgr!(<g>{v}</g>)
}

/// markens detaljer (Sanna 20/12: "consider details on ground to make it more real", "some assets around tree trunks, maybe drawn
/// code lines with crayon texture"). Allt ligger på 3D-marken (y = 0) och projiceras med kameran varje bildruta, så att det krymper
/// bort i perspektivet och står still under fötterna: mjuka ljusare och mörkare fläckar, korta låga kritstreck (inga tuvor:
/// Sanna 20/12 "dont use the grass tufts anymore"), och runt trädstammarna en mörkare rot-fläck, småsten, nedfallna löv och
/// fler streck. Krittexturen: strecken bryts upp och darrar en aning (#kritstreck). MARKDETALJ=0 stänger av
fn slump(i: u32, k: u32) -> f32 {
    let mut x = i.wrapping_mul(0x9E37_79B9) ^ k.wrapping_mul(0x85EB_CA6B);
    x ^= x >> 16; x = x.wrapping_mul(0x7FEB_352D); x ^= x >> 15; x = x.wrapping_mul(0x846C_A68B); x ^= x >> 16;
    (x & 0xFFFFFF) as f32 / 0xFFFFFF as f32
}

fn mark_detaljer<'a>(cam: &Camera) -> (Svgr<'a>, Svgr<'a>) {
    if std::env::var("MARKDETALJ").is_ok_and(|v| v == "0") { return (Svgr::empty(), Svgr::empty()); }
    let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).filter(|p| p.z > 0.3).map(|p| [p.x as f64, p.y as f64]);
    let inne = |p: [f64; 2], m: f64| p[0] > -m && p[0] < 1920. + m && p[1] > -m && p[1] < 1080. + m;
    // en fläck på marken: ellips (mitt x z, radier), som polygon i perspektiv
    let flack = |x: f32, z: f32, rx: f32, rz: f32| -> Option<String> {
        let mut d = String::new();
        let mut syns = false;
        for k in 0..20 {
            let a = k as f32 / 20. * std::f32::consts::TAU;
            let p = pr(vec3(x + rx * a.cos(), 0., z + rz * a.sin()))?;
            syns |= inne(p, 200.);
            d += &format!("{}{:.1} {:.1}", if k == 0 { "M" } else { " L" }, p[0], p[1]);
        }
        if syns { Some(d + " Z") } else { None }
    };
    let trad: Vec<(f32, f32)> = SAKER.iter().filter(|s| s.del.is_empty()).map(|s| (s.x, sak_z(s))).collect();
    // fläckarna
    let mut ljusa = String::new();
    let mut morka = String::new();
    for i in 0..34u32 {
        let (x, z) = (-3. + 22. * slump(i, 1), -18. + 36. * slump(i, 2));
        let r = 1.4 + 2.6 * slump(i, 3);
        if let Some(d) = flack(x, z, r, r * (0.6 + 0.5 * slump(i, 4))) { if i % 2 == 0 { ljusa += &d; } else { morka += &d; } }
    }
    let mut rotter = String::new();
    for &(x, z) in &trad { if let Some(d) = flack(x, z, 1.25, 1.0) { rotter += &d; } }
    // kritstrecken: korta låga streck i små grupper; tätare kring stammarna
    let mut mork_streck = String::new();
    let mut ljus_streck = String::new();
    let mut bredd_sum = 0.;
    let mut n_streck: f64 = 0.;
    let mut streck = |bas: Vec3, h: f32, lut: f32, ljus: bool| {
        let (Some(a), Some(b)) = (pr(bas), pr(bas + vec3(0., h, lut * h))) else { return };
        let hp = (a[1] - b[1]).abs();
        if hp < 1.6 || !inne(a, 20.) { return; }
        let d = format!("M{:.1} {:.1} Q{:.1} {:.1} {:.1} {:.1} ", a[0], a[1], a[0] + (b[0] - a[0]) * 0.2, (a[1] + b[1]) / 2., b[0], b[1]);
        if ljus { ljus_streck += &d } else { mork_streck += &d }
        bredd_sum += hp; n_streck += 1.;
    };
    for g in 0..190u32 {
        let (x, z) = (-4. + 13.5 * slump(g, 11), -16. + 32. * slump(g, 12));
        for k in 0..3u32 {
            let s = g * 7 + k;
            let p = vec3(x + 0.18 * (slump(s, 13) - 0.5), 0., z + 0.25 * (slump(s, 14) - 0.5));
            streck(p, 0.05 + 0.08 * slump(s, 15), 0.6 * (slump(s, 16) - 0.5), slump(s, 17) < 0.22);
        }
    }
    // gräs i krita vid trädens fot (Sanna 20/12: "on ground focus some small grasscraypn strokes around tree trunks"): små
    // solfjädrar om 3–5 strån i en lös ring tätt kring stammen, mörkare och ljusare gröna, lite böjda; bara 0,3–1,0 m från stammen,
    // utanför familjens vägar
    let mut gras_mork = String::new();
    let mut gras_ljus = String::new();
    let mut gras_hp = 0.;
    let mut gras_n: f64 = 0.;
    for (ti, &(tx, tz)) in trad.iter().enumerate() {
        let ti = ti as u32 * 1000 + 500;
        for g in 0..30u32 {
            // fler på framsidan (mot kameran, −x), där de syns; bakom skymmer stammen dem
            let a = std::f32::consts::PI + (slump(ti + g, 51) - 0.5) * if g % 3 == 0 { std::f32::consts::TAU } else { 3.4 };
            let r = 0.3 + 0.7 * slump(ti + g, 52).powf(1.5);
            let (bx, bz) = (tx + r * a.cos(), tz + r * a.sin());
            let h = (0.2 + 0.18 * slump(ti + g, 53)) * (1.1 - 0.35 * (r - 0.3));
            let n = 3 + (slump(ti + g, 54) * 3.) as u32;
            let ljus = slump(ti + g, 55) < 0.3;
            for k in 0..n {
                let u = if n > 1 { k as f32 / (n - 1) as f32 - 0.5 } else { 0. };
                let lut = 1.1 * u + 0.25 * (slump(ti + g * 9 + k, 56) - 0.5);
                let hk = h * (0.75 + 0.35 * slump(ti + g * 9 + k, 57)) * (1. - 0.3 * u.abs());
                let bas = vec3(bx + 0.02 * (slump(ti + g * 9 + k, 58) - 0.5), 0., bz + 0.05 * u);
                let (Some(p0), Some(p1)) = (pr(bas), pr(bas + vec3(0., hk, lut * hk))) else { continue };
                let hp = (p0[1] - p1[1]).abs();
                if hp < 2. || !inne(p0, 30.) { continue; }
                // böjd: mitten lutar mindre än toppen, så strået svänger ut
                let d = format!("M{:.1} {:.1} Q{:.1} {:.1} {:.1} {:.1} ", p0[0], p0[1], p0[0] + (p1[0] - p0[0]) * 0.15, (p0[1] + p1[1]) / 2., p1[0], p1[1]);
                if ljus { gras_ljus += &d } else { gras_mork += &d }
                gras_hp += hp; gras_n += 1.;
            }
        }
    }
    let gras_bredd = format!("{:.2}", (0.16 * gras_hp / gras_n.max(1.)).clamp(1.3, 3.4));
    let mut sten = String::new();
    let mut sten_ljus = String::new();
    let mut lov_gul = String::new();
    let mut lov_grön = String::new();
    for (ti, &(tx, tz)) in trad.iter().enumerate() {
        let ti = ti as u32 * 1000;
        for g in 0..40u32 {
            let a = slump(ti + g, 21) * std::f32::consts::TAU;
            let r = 0.45 + 1.3 * slump(ti + g, 22);
            let p = vec3(tx + r * a.cos(), 0., tz + r * a.sin());
            streck(p, 0.06 + 0.1 * slump(ti + g, 23), 0.6 * (slump(ti + g, 24) - 0.5), slump(ti + g, 25) < 0.25);
        }
        // småsten och löv
        for g in 0..7u32 {
            let a = slump(ti + g, 31) * std::f32::consts::TAU;
            let r = 0.5 + 1.1 * slump(ti + g, 32);
            let (x, z) = (tx + r * a.cos(), tz + r * a.sin());
            let s = 0.09 + 0.1 * slump(ti + g, 33);
            if let Some(d) = flack(x, z, s, s * 1.3) { sten += &d; }
            if let Some(d) = flack(x - s * 0.25, z - s * 0.3, s * 0.45, s * 0.6) { sten_ljus += &d; }
        }
        for g in 0..10u32 {
            let a = slump(ti + g, 41) * std::f32::consts::TAU;
            let r = 0.4 + 1.6 * slump(ti + g, 42);
            let (x, z) = (tx + r * a.cos(), tz + r * a.sin());
            if let Some(d) = flack(x, z, 0.09, 0.19) { if slump(ti + g, 43) < 0.45 { lov_gul += &d } else { lov_grön += &d } }
        }
    }
    let bredd = format!("{:.2}", (0.22 * bredd_sum / n_streck.max(1.)).clamp(1.2, 3.2));
    let flackar = fframes::svgr!(<g>
        <defs><filter id="markflack" x="-0.3" y="-0.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation="14" /></filter></defs>
        <g filter="url(#markflack)"><path d={ljusa} fill="#E2F0BE" opacity="0.32" /><path d={morka} fill="#6FA97E" opacity="0.2" /></g>
    </g>);
    let resten = fframes::svgr!(<g>
        <defs>
            <filter id="rotmjuk" x="-0.3" y="-0.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation="6" /></filter>
            // krita: kanten darrar lite och strecket bryts upp av korn
            <filter id="kritstreck" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="d" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.6 -0.75" result="korn" />
                <feComposite in="d" in2="korn" operator="in" />
            </filter>
        </defs>
        <path d={rotter} fill="#4E8A66" opacity="0.4" filter="url(#rotmjuk)" />
        <g filter="url(#kritstreck)">
            <path d={mork_streck} fill="none" stroke="#5C9670" stroke-width={bredd.clone()} stroke-linecap="round" opacity="0.75" />
            <path d={ljus_streck} fill="none" stroke="#E6F1C6" stroke-width={bredd} stroke-linecap="round" opacity="0.5" />
            <path d={gras_mork} fill="none" stroke="#4A8560" stroke-width={gras_bredd.clone()} stroke-linecap="round" opacity="0.8" />
            <path d={gras_ljus} fill="none" stroke="#DCEDB6" stroke-width={gras_bredd} stroke-linecap="round" opacity="0.6" />
            <path d={lov_grön} fill="#7DB36F" opacity="0.9" />
            <path d={lov_gul} fill="#E9C766" opacity="0.9" />
            <path d={sten} fill="#A99CC2" />
            <path d={sten_ljus} fill="#D8D0E8" />
        </g>
    </g>);
    (flackar, resten)
}

/// bärbusken mitt i bild i rad 05 (Sanna 20/12: "put in the middle, a bit larger then animate all dinos so they go to eat from it.
/// mama dont eat"): plats på marken (x, z) och höjd (m); bredden ur bildens proportioner
const BUSKE: (f32, f32, f32) = (1.6, -1.6, 1.6);
/// bärbusken i 3D (Sanna 20/12: "position mam behind the big bush", "create 3d bush"): Sculta-modellen
/// ../../../../produktion/sculta/da1-buske, olyst i sina egna färger med kronornas kritlöv (lövmassorna) och kritkornet (bären),
/// och ett konturskal som träden. Den skymmer figurerna i rätt djup, så mamma kan stå bakom och de små framför.
/// Ger (roten, meshar, skal)
struct Buske { rot: NodeId, meshar: Vec<NodeId>, skal: Vec<NodeId> }
fn buske_3d(farg: &mut Scene) -> Option<Buske> {
    if !lager_pa() { return None; }
    let lov = std::sync::Arc::new(Texture::decode(include_bytes!("../modeller/lov.png")).expect("lov"));
    let korn = std::sync::Arc::new(Texture::decode(include_bytes!("../modeller/kritkorn.png")).expect("kritkorn"));
    let inst = Model::from_gltf(include_bytes!("../modeller/buske.glb")).expect("buske glb").add_to(farg, None);
    farg[inst.root].position = vec3(BUSKE.0, 0., BUSKE.1);
    // modellen är bred längs Scultas x; vriden så att bredden går längs z (tvärs över bilden)
    farg[inst.root].rotation = Quat::from_rotation_y(std::f32::consts::FRAC_PI_2);
    farg[inst.root].scale = Vec3::splat(BUSKE.2 / 1.45);
    let (mut meshar, mut skal) = (vec![], vec![]);
    for i in 0..inst.len {
        let g = NodeId(inst.offset + i);
        let Some(m) = farg[g].mesh_mut() else { continue };
        let (geo, c) = (m.geometry.clone(), m.material.color);
        let bar = c.0.x > c.0.y;
        let mut mat = Material::unlit(c); mat.map = Some(if bar { korn.clone() } else { lov.clone() }); m.material = mat; m.cast_shadow = false;
        let kontur = if bar { 0x8A2A30 } else { 0x1F5A4A };
        let mut sk = Node::mesh(skal_tjock(&geo, if bar { 0.012 } else if tusch() { 0.014 } else { 0.03 }), Material::unlit(ljusare(kontur, 0.22)).side(Side::Back));
        if let Some(x) = sk.mesh_mut() { x.cast_shadow = false; x.receive_shadow = false; }
        skal.push(farg.add_to(g, sk));
        meshar.push(g);
    }
    Some(Buske { rot: inst.root, meshar, skal })
}
/// busken i maskerna som träden: vit i ljusmasken (platt), lyst av solen i sakmasken, svart i ID-bilden (skymmer ansikten
/// bakom sig); skalen syns bara i färgbilden
fn buske_masker(b: &Option<Buske>, mask: &mut Scene, smask: &mut Scene, id: &mut Scene) {
    let Some(b) = b else { return };
    for &m in &b.meshar {
        if let Some(x) = mask[m].mesh_mut() { x.material = Material::unlit(Rgb::WHITE); }
        if let Some(x) = smask[m].mesh_mut() { x.material = Material::standard(Rgb::WHITE).roughness(1.).metalness(0.); }
        if let Some(x) = id[m].mesh_mut() { x.material = Material::unlit(Rgb::hex(0)); }
    }
    for &s in &b.skal { mask[s].visible = false; smask[s].visible = false; id[s].visible = false; }
}

/// hur mycket senare de små börjar äta (s): först går de fram till busken
fn busk_fordrojning() -> f64 { if lager_pa() { 1.4 } else { 0. } }
/// 1 om mamman äter i rad 05 (som förut), 0 med busken
fn mamma_ater_05() -> f64 { if lager_pa() { 0. } else { 1. } }

/// vägarna till busken (LAGER=1): de tre små går fram till busken i början av rad 05 och vänder sig mot den, och går därifrån till
/// mamma i 06b som förut. Det blå syskonet kommer in till höger om busken (z 0,6) i stället för mitt i den; det gula går framför
/// busken på väg till mamma (busken är ett platt kort bakom figurerna, så ingen får gå bakom den)
fn till_busken(v: &mut [Vag; 5]) {
    if !lager_pa() { return; }
    let satt = |vag: &mut Vag, t: f64, p: Vec3| { for k in vag.k.iter_mut() { if (k.0 - t).abs() < 1e-6 { k.1 = p; } } };
    let lagg = |vag: &mut Vag, t: f64, p: Vec3| { let i = vag.k.iter().position(|k| k.0 > t).unwrap_or(vag.k.len()); vag.k.insert(i, (t, p)); };
    let (a, b) = (r("05") + 0.2, r("05") + 1.4);
    // hjälten: från sin plats till vänster om busken, vänd åt höger
    let d = &mut v[DINO];
    let p0 = d.pos(a);
    lagg(d, a, p0);
    lagg(d, b, vec3(-0.3, 0., -3.35));
    satt(d, r("06b") + 1.0, vec3(-0.3, 0., -3.35));
    d.v.push((b, 0.35));
    // det blå: in till höger om busken, sedan ett steg fram och vänd åt vänster
    let bl = &mut v[BLA];
    satt(bl, 21.0, vec3(0.8, 0., 0.6));
    lagg(bl, a, vec3(0.8, 0., 0.6));
    lagg(bl, b, vec3(0.5, 0., 0.0));
    satt(bl, r("06b") + 0.8, vec3(0.5, 0., 0.0));
    bl.v.push((b, PI));
    // det gula: kommer in framför busken till vänster (busken skymmer allt bakom sig, mamma står där), ett litet steg fram;
    // till mamma framför busken
    let g = &mut v[GUL];
    satt(g, 21.0, vec3(-0.1, 0., -2.4));
    lagg(g, a, vec3(-0.1, 0., -2.4));
    lagg(g, b, vec3(0.2, 0., -2.2));
    satt(g, r("06b") + 0.95, vec3(0.2, 0., -2.2));
    lagg(g, r("06b") + 2.0, vec3(0.0, 0., -1.5));
    satt(g, r("06b") + 3.0, vec3(2.3, 0., 0.4));
    for k in g.k.iter_mut() { if (k.0 - (r("06b") + 3.0)).abs() < 1e-6 { k.0 = r("06b") + 3.6; } }
    g.v.push((b, 0.));
    // mamma: går in bakom busken i början av rad 05 (huvudet och ryggen över den), och därifrån till kottepalmen i 06
    let m = &mut v[MAMMA];
    let bakom = vec3(3.2, 0., -1.5);
    let p0 = m.pos(a);
    lagg(m, a, p0);
    lagg(m, r("05") + 1.8, bakom);
    satt(m, r("06") + 0.1, bakom);
    for k in m.k.iter_mut() { if (k.0 - (r("06") + 0.1)).abs() < 1e-6 { k.0 = r("06") - 0.6; } }
    m.v.push((r("05") + 1.8, -1.0));
}

/// manus 4 (Sanna 20/12: "maybe leafs cover and move and reveal the mama"): när kameran sjunker ner i ängen i rad 03 kommer stora,
/// oskarpa ormbunksblad upp framför kameran, täcker bilden och glider isär åt sidorna så att mamma syns. BLAD=0 stänger av
fn blad_rida<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    if std::env::var("BLAD").is_ok_and(|v| v == "0") { return Svgr::empty(); }
    let t0 = r("03");
    let (upp, isar) = (mjuk((t - (t0 - 0.9)) / 1.2), mjuk((t - (t0 + 0.6)) / 1.5));
    if upp <= 0. || isar >= 1. { return Svgr::empty(); }
    let (Some(a), Some(b)) = (ctx.get_image("lager-blad-1.png"), ctx.get_image("lager-blad-2.png")) else { return Svgr::empty() };
    // (bild, mitt x, bredd, sida −1/+1, lutning, fas): tuvorna i rad tvärs över bilden; vänster halva glider åt vänster, höger åt höger
    let tuvor = [(&a, 180., 1150., -1., -0.12, 0.), (&b, 620., 1250., -1., 0.05, 1.1), (&a, 1000., 1200., 1., -0.04, 2.3), (&b, 1380., 1250., 1., 0.1, 0.6), (&a, 1800., 1150., 1., 0.14, 1.7)];
    let v: Vec<Svgr<'a>> = tuvor.iter().map(|&(im, x, w, sida, lut, fas)| {
        let h = w * 1.25;
        let y = 1080. + 120. - h * upp - 60. * isar;
        let dx = sida * (1150. * isar + 120. * isar * isar);
        let vrid = (lut + sida * 0.25 * isar + 0.02 * (t * 1.3 + fas).sin()).to_degrees();
        fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({:.2})", x + dx, y + h, vrid)}>
            <image href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />
        </g>)
    }).collect();
    fframes::svgr!(<g filter="url(#bladmjuk)">
        <defs><filter id="bladmjuk" x="-0.2" y="-0.2" width="1.4" height="1.4" color-interpolation-filters="sRGB">
            <feGaussianBlur stdDeviation="5" /><feColorMatrix type="matrix" values="0.82 0 0 0 0  0 0.86 0 0 0  0 0 0.84 0 0  0 0 0 1 0" />
        </filter></defs>
        {v}
    </g>)
}
