// Utseendeprovet 20/12 (Sanna: "please improve the waterfall mountain in bg and consider other improvements of scene",
// "consider use of color and characters and light and how we can make it more beutiful"). Varje del har en egen flagga i miljön,
// ALLT=1 slår på alla. Utan flaggor är filmen oförändrad. Stilen: format/dinoaventyr-bildstil.md ("Dis och motljus").
//   BERG     vattenfallet rör sig (banden, skum, ringar, glitter), aura bakom berget, glimten när mamma svarar, lite parallax;
//            media/berg.png (Flow, urklippt) läggs som bergets bas när den finns
//   STALL    mamman och trädet ur bergets väg i helbilderna (14 och 30 s), trädet längre åt höger
//   SPAR     fotspåren i par på bäckens kant, inte tvärs över vattnet
//   MARK     markens valörer: varma solfläckar nära och åt solen, svalare åt höger, ljusare teal mot gräsbandet
//   TRAD     trädet ljusare mot plattans gröna, skuggsidan teal, varmare stam
//   BLOMMOR  några vita blommor med gul mitt längst fram vid kanterna
//   LJUS     motljus: varm ljuskant på solsidan ur figurens mask, svagt sken bakom, skuggsidan en aning svalare
//   SKUGGOR  långa mjuka slagskuggor åt höger och lite mot kameran (figurerna, trädet, stenarna)
//   LUFT     solglöd, långsamma svaga strålar, tre långsamma moln, frön i ljuset
//   DIS      figurer långt bak tar lite av disets färg, grå vinjett 0,13
//   KORN     samma svaga kritkorn i texturen på mamman och syskonen som på hjälten (farg/korn-*.jpg, korn-textur.py)
//   NARA     något närmare bild på familjen och mötet med triceratopsen (bildutsnitt.md)
//   KANT     hjälten är helt inne i bild vid 14 s (går in tidigare)
//   MAMMAROSA (inte i ALLT) förslag: mamman en aning varmare och rosare lila

/// en del av utseendeprovet påslagen (eller ALLT=1)
fn pa(n: &str) -> bool { std::env::var_os(n).is_some() || std::env::var_os("ALLT").is_some() }

/// berget glimtar när mamma svarar (rad 12) och när fotspåren visar vägen (34–35)
fn glimt_berg(t: f64) -> f64 { fonster(t, r("12") + 0.4, r("12") + 3.8, 0.6).max(fonster(t, r("34"), r("36") - 0.4, 0.8)) }

/// grundvyns bildpunkt i mitten av rutan för kamerans riktning d (som kamera() räknar den)
fn bas_px(d: Vec3) -> (f64, f64) {
    let f0 = (Vec3::from(KAM_MAL) - Vec3::from(KAM_POS)).normalize();
    let r0 = f0.cross(Vec3::Y).normalize();
    let u0 = r0.cross(f0);
    let h = (KAM_FOV / 2.).to_radians().tan();
    let w = h * WIDTH as f64 / HEIGHT as f64;
    let fz = d.dot(f0) as f64;
    (960. + 960. * (d.dot(r0) as f64 / fz) / w, 540. - 540. * (d.dot(u0) as f64 / fz) / h)
}

/// bergets lager i ängens bild (grundvyns px): aura, basen (Flow-bilden om den finns), vattenfallet. Med en egen bas lite
/// parallax: berget följer kameran 6 % (det står längre bort än gräsbandet). Utan bas ingen parallax: då syns plattans målade
/// fall bredvid det rörliga
fn berg_lager<'a>(t: f64, kam_d: Vec3, bas: Option<Svgr<'a>>) -> Svgr<'a> {
    let g = glimt_berg(t);
    let (px, py) = bas_px(kam_d);
    let p = if bas.is_some() { 0.06 } else { 0. };
    let bas = bas.unwrap_or(Svgr::empty());
    let tr = format!("translate({:.1} {:.1})", p * (px - 960.), p * (py - 540.));
    let aura = 0.42 + 0.06 * (t * 0.4).sin() + 0.4 * g;
    if platta2() {
        // gras-2-bred: berget är målat skarpt med fallet; auran ligger bakom, diset över foten så att berget står långt bort
        return fframes::svgr!(<g transform={tr}>
            <clipPath id="bergklipp"><rect x="0" y="-400" width="2400" height="1040" /></clipPath>
            <ellipse cx="1165" cy="450" rx="340" ry="250" fill="url(#aura)" opacity={0.7 * aura} />
            <g clip-path="url(#bergklipp)">{bas}{vattenfall2(t, g)}</g>
            <ellipse cx="1165" cy="560" rx="330" ry="55" fill="url(#bergdis)" />
        </g>);
    }
    fframes::svgr!(<g transform={tr}>
        <clipPath id="bergklipp"><rect x="0" y="-400" width="2400" height="1036" /></clipPath>
        <ellipse cx="1232" cy="470" rx="460" ry="330" fill="url(#aura)" opacity={aura} />
        <g clip-path="url(#bergklipp)">{bas}{vattenfall(t, g)}</g>
    </g>)
}

/// vattenfallet (Mat i trädets vattenfall(), ur utkast-3/varld.js) i dess egna enheter, lagt på det målade fallet i plattan:
/// toppen (690, 322) på (1232, 378), skala 0,486 (foten 605). Två trappsteg: ett smalt övre fall på en hylla med två runda
/// klippor, tre band som fläktar ut ner i dammen, blekblå strimmor som glider, skum, ringar, glitter (g: glimten när mamma svarar)
fn vattenfall<'a>(t: f64, g: f64) -> Svgr<'a> {
    let lerp = |a: f64, b: f64, u: f64| a + (b - a) * u;
    let (fx, ft, fb) = (690., 322., 790.);
    let hylla = ft + 0.42 * (fb - ft);
    let mut v: Vec<Svgr<'a>> = vec![];
    v.push(fframes::svgr!(<ellipse cx={fx} cy={fb + 14.} rx="180" ry="24" fill="#DAEFF2" />));
    for i in 0..3 {
        let u = (t * 0.16 + i as f64 / 3.).rem_euclid(1.);
        v.push(fframes::svgr!(<ellipse cx={fx} cy={fb + 14.} rx={70. + 110. * u} ry={7. + 15. * u} fill="none" stroke="#FFFFFF" stroke-width="4" opacity={0.75 * (PI * u).sin()} />));
    }
    // hyllans två runda klippor (solsidan ljusare)
    for &(dx, rr) in &[(-64., 34.), (60., 30.)] {
        v.push(fframes::svgr!(<ellipse cx={fx + dx} cy={hylla + 18.} rx={rr} ry={rr * 0.82} fill="#A898CC" />));
        v.push(fframes::svgr!(<ellipse cx={fx + dx - rr * 0.28} cy={hylla + 18. - rr * 0.3} rx={rr * 0.55} ry={rr * 0.4} fill="#CFC4E8" />));
    }
    let band = [(0., 0., ft, hylla + 8., 30., 46.), (0., 0., hylla, fb, 60., 100.), (-34., -116., hylla + 2., fb, 16., 42.), (32., 108., hylla + 6., fb, 14., 36.)];
    for (bi, &(x0, x1, y0, y1, w0, w1)) in band.iter().enumerate() {
        let m: Vec<[f64; 3]> = (0..=14).map(|i| { let u = i as f64 / 14.; [fx + lerp(x0, x1, u.powf(1.4)), lerp(y0, y1, u), lerp(w0, w1, u.sqrt())] }).collect();
        let mut d = format!("M{:.1},{:.1}", m[0][0] - m[0][2] / 2., m[0][1]);
        for p in m.iter().skip(1) { d += &format!(" L{:.1},{:.1}", p[0] - p[2] / 2., p[1]); }
        for p in m.iter().rev() { d += &format!(" L{:.1},{:.1}", p[0] + p[2] / 2., p[1]); }
        d += " Z";
        let linje = |s: f64| { let mut d = String::new(); for (i, p) in m.iter().enumerate().skip(1) { d += &format!("{}{:.1},{:.1}", if i == 1 { "M" } else { " L" }, p[0] + p[2] * s, p[1]); } d };
        v.push(fframes::svgr!(<path d={d} fill="#FFFFFF" />));
        v.push(fframes::svgr!(<circle cx={m[0][0]} cy={m[0][1]} r={m[0][2] / 2.} fill="#FFFFFF" />));
        // den blå skuggan längs bandets högra kant
        v.push(fframes::svgr!(<path d={linje(0.36)} fill="none" stroke="#B9DDE6" stroke-opacity="0.85" stroke-width={m[7][2] * 0.22} stroke-linecap="round" />));
        for (k, &(s, fa)) in [(-0.2, 0.), (0.12, 61.)].iter().enumerate() {
            if bi > 1 && k > 0 { continue; }
            let off = -(t * if bi > 0 { 120. } else { 96. } + fa + bi as f64 * 37.);
            v.push(fframes::svgr!(<path d={linje(s)} fill="none" stroke="#9FD3DD" stroke-opacity="0.7" stroke-width={(m[7][2] * 0.09).max(3.)} stroke-linecap="round" stroke-dasharray="54 82" stroke-dashoffset={off} />));
        }
    }
    let rund = |x: f64, y: f64, r: f64, a: f64, sy: f64| fframes::svgr!(<ellipse cx={x} cy={y} rx={r} ry={r * sy} fill="url(#skum)" opacity={a} />);
    for i in 0..4 { let i = i as f64; v.push(rund(fx + (i - 1.5) * 30., hylla + 8. - 4. * (t * 1.1 + i * 2.).sin(), 30. + 4. * (t * 0.9 + i).sin(), 0.9, 1.)); }
    for i in 0..7 { let i = i as f64; v.push(rund(fx + (i - 3.) * 40. + 8. * (t * 0.5 + i * 1.7).sin(), fb - 4. - 12. * (i % 2.) - 5. * (t * 0.4 + i).sin(), 44. + 10. * (t * 0.35 + i * 2.1).sin(), 0.9, 1.)); }
    v.push(rund(fx, fb - 30., 210., 0.28 + 0.07 * (t * 0.5).sin(), 0.5));
    for (i, &(dx, u)) in [(-4., 0.2), (8., 0.38), (-20., 0.62), (22., 0.78), (-96., 0.86), (92., 0.9), (-150., 1.06), (130., 1.05), (10., 1.07)].iter().enumerate() {
        let a = ((t * 2.1 + i as f64 * 1.9).sin().max(0.).powi(3) * (1. + 0.8 * g)).min(1.);
        if a < 0.02 { continue; }
        let (x, y, r) = (fx + dx, lerp(ft, fb, u), (12. + 5. * (i % 2) as f64) * (1. + 0.4 * g));
        let d = format!("M{x:.1},{:.1} Q{:.1},{:.1} {:.1},{y:.1} Q{:.1},{:.1} {x:.1},{:.1} Q{:.1},{:.1} {:.1},{y:.1} Q{:.1},{:.1} {x:.1},{:.1}",
            y - r, x + 0.16 * r, y - 0.16 * r, x + r, x + 0.16 * r, y + 0.16 * r, y + r, x - 0.16 * r, y + 0.16 * r, x - r, x - 0.16 * r, y - 0.16 * r, y - r);
        v.push(fframes::svgr!(<path d={d} fill="#FFFFFF" opacity={a} />));
    }
    let s = 0.486;
    let tr = format!("translate({:.1} {:.1}) scale({s})", 1232. - 690. * s, 378. - 322. * s);
    fframes::svgr!(<g transform={tr}>{v}</g>)
}

/// vattenfallet i gras-2-bred (grundvyns px): plattans raka ridå från floden i skåran (x 1134–1181, läppen y 367, foten 592)
/// får rörelse ovanpå: blekblå och vita strimmor som glider nedåt (farten ur Mat i trädet), läppen som skimrar, skum vid foten,
/// ringar i den turkosa dammen (1157, 613), ett lågt dis och glitter (g: glimten när mamma svarar). Inget solfjäderband, ingen hylla
fn vattenfall2<'a>(t: f64, g: f64) -> Svgr<'a> {
    let (x0, x1, yt, yb, px, py) = (1134., 1181., 367., 592., 1157., 613.);
    let mut v: Vec<Svgr<'a>> = vec![];
    for i in 0..3 {
        let u = (t * 0.22 + i as f64 / 3.).rem_euclid(1.);
        v.push(fframes::svgr!(<ellipse cx={px} cy={py} rx={34. + 92. * u} ry={4. + 11. * u} fill="none" stroke="#FFFFFF" stroke-width="3" opacity={0.3 * (PI * u).sin()} />));
    }
    let mut ridå: Vec<Svgr<'a>> = vec![];
    for (k, &(f, farg, w, fa)) in [(0.14, "#FFFFFF", 3.2, 0.), (0.3, "#9FD3DD", 2.4, 31.), (0.46, "#FFFFFF", 3.6, 13.), (0.6, "#9FD3DD", 2.6, 52.), (0.76, "#FFFFFF", 3.0, 7.), (0.88, "#8FC4D6", 2.8, 40.)].iter().enumerate() {
        let x = x0 + f * (x1 - x0);
        let off = -(t * (52. + 6. * k as f64) + fa);
        ridå.push(fframes::svgr!(<line x1={x} y1={yt} x2={x + (f - 0.5) * 6.} y2={yb} stroke={farg} stroke-width={0.7 * w} stroke-linecap="round" stroke-dasharray="64 48" stroke-dashoffset={off} opacity="0.45" />));
    }
    v.push(fframes::svgr!(<g><clipPath id="ridaklipp"><path d={format!("M{x0} {yt} L{x1} {yt} L{} {yb} L{} {yb} Z", x1 + 4., x0 - 4.)} /></clipPath><g clip-path="url(#ridaklipp)">{ridå}</g></g>));
    v.push(fframes::svgr!(<ellipse cx={px} cy={yt + 2.} rx="24" ry="5" fill="#FFFFFF" opacity={0.45 + 0.25 * (t * 2.3).sin()} />));
    let rund = |x: f64, y: f64, r: f64, a: f64, sy: f64| fframes::svgr!(<ellipse cx={x} cy={y} rx={r} ry={r * sy} fill="url(#skum)" opacity={a} />);
    for i in 0..6 { let i = i as f64; v.push(rund(px + (i - 2.5) * 13. + 3. * (t * 0.5 + i * 1.7).sin(), yb - 2. - 5. * (i % 2.) - 2.5 * (t * 0.9 + i).sin(), 13. + 3. * (t * 0.7 + i * 2.1).sin(), 0.85, 0.8)); }
    v.push(rund(px, yb - 16., 80., 0.2 + 0.05 * (t * 0.5).sin(), 0.45));
    for (i, &(dx, u)) in [(-10., 0.2), (8., 0.42), (-14., 0.66), (12., 0.86)].iter().enumerate() {
        let a = ((t * 2.1 + i as f64 * 1.9).sin().max(0.).powi(3) * (1. + 0.8 * g)).min(1.);
        if a < 0.02 { continue; }
        let (x, y, r) = (px + dx, yt + u * (yb - yt), 6. * (1. + 0.4 * g));
        let d = format!("M{x:.1},{:.1} Q{:.1},{:.1} {:.1},{y:.1} Q{:.1},{:.1} {x:.1},{:.1} Q{:.1},{:.1} {:.1},{y:.1} Q{:.1},{:.1} {x:.1},{:.1}",
            y - r, x + 0.16 * r, y - 0.16 * r, x + r, x + 0.16 * r, y + 0.16 * r, y + r, x - 0.16 * r, y + 0.16 * r, x - r, x - 0.16 * r, y - 0.16 * r, y - r);
        v.push(fframes::svgr!(<path d={d} fill="#FFFFFF" opacity={a} />));
    }
    fframes::svgr!(<g>{v}</g>)
}

/// markens valörer i ängens bild (under skuggorna): ljusare teal mot gräsbandet, varma gulgröna solfläckar nära och åt solen
/// (vänster), svalare och något mörkare åt höger
fn mark_lager<'a>() -> Svgr<'a> {
    let flackar: Vec<Svgr<'a>> = [(120., 1010., 760., 150., 0.42), (620., 880., 520., 70., 0.3), (-260., 1180., 640., 150., 0.38), (980., 1200., 420., 90., 0.22)].iter()
        .map(|&(x, y, rx, ry, o)| fframes::svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#F2F0A4" opacity={o} />)).collect();
    fframes::svgr!(<g>
        <rect x="-480" y={if platta2() { 800. } else { 668. }} width="2880" height="260" fill="url(#mark_teal)" />
        <g filter="url(#markmjuk)">{flackar}</g>
        <g style="mix-blend-mode:multiply"><rect x="-480" y="640" width="2880" height="710" fill="url(#mark_sval)" /></g>
    </g>)
}

/// några vita blommor med gul mitt längst fram, vid bildens nedre hörn (aldrig i rad), i ängens bild
fn blommor<'a>(t: f64) -> Svgr<'a> {
    // gras-2-bred har sina vita blommor målade i hörnen
    if platta2() { return Svgr::empty(); }
    let pl: [(f64, f64, f64); 9] = [(-120., 1150., 1.15), (-40., 1205., 1.3), (95., 1120., 0.95), (205., 1190., 1.2), (330., 1135., 0.85),
        (1640., 1160., 1.0), (1790., 1105., 0.9), (1905., 1200., 1.3), (2080., 1140., 1.05)];
    let v: Vec<Svgr<'a>> = pl.iter().enumerate().map(|(i, &(x, y, s))| {
        let sv = 2.5 * (t * 0.7 + i as f64 * 1.3).sin();
        let r = 11. * s;
        let blad: Vec<Svgr<'a>> = (0..5).map(|k| { let a = k as f64 * 72. + 17. * i as f64;
            fframes::svgr!(<ellipse cx="0" cy={-r * 0.62} rx={r * 0.42} ry={r * 0.62} fill="#FFFDF4" transform={format!("rotate({a:.0})")} />) }).collect();
        let tr = format!("translate({:.1} {:.1}) rotate({:.1})", x + sv, y - 26. * s, sv * 1.5);
        fframes::svgr!(<g>
            <path d={format!("M{x:.1},{y:.1} Q{:.1},{:.1} {:.1},{:.1}", x - 3. * s, y - 14. * s, x + sv, y - 26. * s)} fill="none" stroke="#4E9A76" stroke-width={2.4 * s} stroke-linecap="round" />
            <g transform={tr}>
                <ellipse cx="1.5" cy="2" rx={r * 1.15} ry={r * 1.0} fill="#2E7C6A" opacity="0.18" />
                {blad}
                <circle r={r * 0.34} fill="#F6C94A" />
            </g>
        </g>)
    }).collect();
    fframes::svgr!(<g>{v}</g>)
}

/// luften i ängens bild: solglöden uppe till vänster, långsamma svaga strålar (screen), tre moln som nästan står still, frön i ljuset
fn luft<'a>(t: f64) -> Svgr<'a> {
    let (sx, sy) = (150., 300.);
    let stralar: Vec<Svgr<'a>> = [(9., 150., 0.07), (17., 230., 0.09), (26., 170., 0.06), (34., 260., 0.07)].iter().enumerate().map(|(i, &(a, w, o))| {
        let o = o * (0.75 + 0.25 * (t * 0.35 + i as f64 * 1.7).sin());
        let d = format!("M0,{:.0} L2600,{:.0} L2600,{:.0} L0,{:.0}Z", -w * 0.15, -w, w, w * 0.15);
        fframes::svgr!(<path d={d} fill="url(#stralg)" opacity={o} transform={format!("translate({sx} {sy}) rotate({a})")} />)
    }).collect();
    let moln: Vec<Svgr<'a>> = [(260., 70., 1.0), (1120., 30., 0.8), (1900., 95., 0.9)].iter().enumerate().map(|(i, &(x, y, s))| {
        let x = x + 2.2 * t - 40. * i as f64;
        let delar: Vec<Svgr<'a>> = [(-90., 10., 80., 34.), (-20., -16., 95., 52.), (70., 2., 85., 40.), (0., 22., 150., 26.)].iter()
            .map(|&(dx, dy, rx, ry)| fframes::svgr!(<ellipse cx={dx} cy={dy} rx={rx} ry={ry} fill="#FFFBF2" />)).collect();
        fframes::svgr!(<g transform={format!("translate({x:.1} {y}) scale({s})")}><ellipse cx="0" cy="30" rx="150" ry="20" fill="#F4DFC8" />{delar}</g>)
    }).collect();
    let fron: Vec<Svgr<'a>> = (0..18).map(|i| {
        let h = |k: u32| { let x = ((i as u32 * 7919 + k * 104729) % 1000) as f64 / 1000.; x };
        let x = ((h(1) * 2600. + t * (7. + 9. * h(3))) % 2600.) - 340.;
        let y = 380. + h(2) * 520. + 16. * (t * 0.6 + i as f64).sin();
        let r = 4. + 4. * h(4);
        fframes::svgr!(<circle cx={x} cy={y} r={r} fill="url(#fro)" opacity={0.5 + 0.35 * (t * 1.3 + i as f64 * 2.7).sin()} />)
    }).collect();
    fframes::svgr!(<g>
        <g style="mix-blend-mode:screen"><circle cx={sx} cy={sy} r="620" fill="url(#solglod)" opacity={0.32 + 0.04 * (t * 0.3).sin()} /></g>
        <g opacity="0.55" filter="url(#molnmjuk)">{moln}</g>
        <g style="mix-blend-mode:screen" filter="url(#stralmjuk)">{stralar}</g>
        {fron}
    </g>)
}

/// en lång mjuk slagskugga på marken (höjd y) från foten c: åt höger och lite mot kameran (solen lågt uppe till vänster)
fn lang_skugga<'a>(cam: &Camera, c: Vec3, h: f32, y: f32, o: f64) -> Svgr<'a> {
    let dir = vec3(-0.35, 0., 1.).normalize();
    let tv = vec3(dir.z, 0., -dir.x);
    let (l, b) = (0.95 * h, 0.3 * h);
    let m = vec3(c.x, y, c.z) + dir * (0.42 * l);
    let pts: Vec<String> = (0..28).filter_map(|k| { let a = k as f32 / 28. * std::f32::consts::TAU;
        cam.project(m + dir * (0.58 * l * a.cos()) + tv * (b * a.sin()), WIDTH as f32, HEIGHT as f32).map(|q| format!("{:.1},{:.1}", q.x, q.y)) }).collect();
    if pts.len() < 20 { return Svgr::empty(); }
    fframes::svgr!(<path d={format!("M{}Z", pts.join(" L"))} fill={SKUGGA} opacity={o} filter="url(#langmjuk)" />)
}

/// filtren och toningarna för utseendeprovet (d: ljuskantens bredd i px)
fn utseende_defs<'a>(d: f64) -> Svgr<'a> {
    let ut = format!("{:.1}", d);
    let ut_y = format!("{:.1}", 0.6 * d);
    let sv = format!("{:.1}", -5. * d);
    let sv_y = format!("{:.1}", -3. * d);
    let gl = format!("{:.1}", 3. * d);
    let gl_y = format!("{:.1}", 1.8 * d);
    fframes::svgr!(<g>
        <radialGradient id="bergdis"><stop offset="0" stop-color="#F4ECF2" stop-opacity="0.32" /><stop offset="0.6" stop-color="#F4ECF2" stop-opacity="0.18" /><stop offset="1" stop-color="#F4ECF2" stop-opacity="0" /></radialGradient>
        <radialGradient id="aura"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9" /><stop offset="0.45" stop-color="#FBF3E4" stop-opacity="0.55" /><stop offset="1" stop-color="#FBF3E4" stop-opacity="0" /></radialGradient>
        <radialGradient id="skum"><stop offset="0" stop-color="#FFFFFF" /><stop offset="0.6" stop-color="#FFFFFF" stop-opacity="0.8" /><stop offset="1" stop-color="#FFFFFF" stop-opacity="0" /></radialGradient>
        <radialGradient id="solglod"><stop offset="0" stop-color="#FFE9BC" /><stop offset="0.35" stop-color="#FFE9BC" stop-opacity="0.55" /><stop offset="1" stop-color="#FFE9BC" stop-opacity="0" /></radialGradient>
        <radialGradient id="fro"><stop offset="0" stop-color="#FFFBEA" /><stop offset="1" stop-color="#FFF1C4" stop-opacity="0" /></radialGradient>
        <linearGradient id="stralg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE6B0" /><stop offset="0.55" stop-color="#FFE6B0" stop-opacity="0.45" /><stop offset="1" stop-color="#FFE6B0" stop-opacity="0" /></linearGradient>
        <linearGradient id="mark_teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEBDD" stop-opacity="0" /><stop offset="0.25" stop-color="#CDEBDD" stop-opacity="0.45" /><stop offset="1" stop-color="#CDEBDD" stop-opacity="0" /></linearGradient>
        <linearGradient id="mark_sval" x1="0" y1="0" x2="1" y2="0"><stop offset="0.38" stop-color="#FFFFFF" /><stop offset="1" stop-color="#9CC8B6" /></linearGradient>
        <radialGradient id="vinj" cx="50%" cy="50%" r="72%"><stop offset="0.62" stop-color="#5A5A5A" stop-opacity="0" /><stop offset="1" stop-color="#5A5A5A" stop-opacity="0.13" /></radialGradient>
        <filter id="markmjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="45" /></filter>
        <filter id="molnmjuk" x="-0.3" y="-0.5" width="1.6" height="2"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="stralmjuk" x="-0.2" y="-0.5" width="1.4" height="2"><feGaussianBlur stdDeviation="22" /></filter>
        <filter id="langmjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="9" /></filter>
        // figurernas mask ur ID-bilden (alfa = figur), varm ljuskant där masken tar slut mot solen
        <filter id="rim" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
            <feComponentTransfer><feFuncR type="discrete" tableValues="0 1 1 1 1 1 1 1 0" /></feComponentTransfer>
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.945  0 0 0 0 0.77  1 0 0 0 0" result="m" />
            <feOffset in="m" dx={ut} dy={ut_y} result="o" />
            <feComposite in="m" in2="o" operator="out" result="r" />
            <feGaussianBlur in="r" stdDeviation="0.9" />
        </filter>
        // skuggsidan: bort från solen, mjuk, svalare
        <filter id="svalsida" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
            <feComponentTransfer><feFuncR type="discrete" tableValues="0 1 1 1 1 1 1 1 0" /></feComponentTransfer>
            <feColorMatrix type="matrix" values="0 0 0 0 0.275  0 0 0 0 0.243  0 0 0 0 0.376  1 0 0 0 0" result="m" />
            <feOffset in="m" dx={sv} dy={sv_y} result="o" />
            <feComposite in="m" in2="o" operator="out" />
            <feGaussianBlur stdDeviation={format!("{:.1}", 2.5 * d)} />
            <feComposite in2="m" operator="in" />
        </filter>
        // svagt sken bakom solsidan, utanför figuren
        <filter id="glod" x="-0.05" y="-0.05" width="1.1" height="1.1" color-interpolation-filters="sRGB">
            <feComponentTransfer><feFuncR type="discrete" tableValues="0 1 1 1 1 1 1 1 0" /></feComponentTransfer>
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.914  0 0 0 0 0.737  1 0 0 0 0" result="m" />
            <feGaussianBlur in="m" stdDeviation={format!("{:.1}", 1.6 * d)} result="b" />
            <feOffset in="m" dx={gl} dy={gl_y} result="o" />
            <feComposite in="b" in2="o" operator="out" result="c" />
            <feComposite in="c" in2="m" operator="out" />
        </filter>
        // sakernas toonband med teal skuggsida (TRAD)
        <filter id="toon_teal" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
            <feComponentTransfer>
                <feFuncR type="discrete" tableValues="0.7 0.86 1 1" />
                <feFuncG type="discrete" tableValues="0.86 0.94 0.99 0.99" />
                <feFuncB type="discrete" tableValues="0.86 0.93 0.97 0.97" />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="3.2" />
        </filter>
    </g>)
}

/// bergets bas ur Flow (media/berg.png, urklippt) i ängens bild: x, y, bredd, höjd. Justeras när bilden finns
const BERG_RUTA: [f64; 4] = [905., 250., 660., 400.];
