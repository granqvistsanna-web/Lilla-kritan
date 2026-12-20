// Scenprov för manus 5 (Sanna 20/12: "make it look more like a cartoon for kids and not a game graphic", fem referensbilder i
// ../referens/bakgrund-platt/): de sex kameralägena A–F som stillbilder med platta bakgrundslager ritade i kod.
// Allt här gäller bara när SCEN är satt i miljön (a, b, c, d, e, e2, f); utan SCEN ritas utkast 5 som förut.
//   SCEN_KAM="k,kamy,x,y,z[,kamz]"   zoom (1 = grundvyn), kamerans höjd (m), målet i världen (m) och kameran i sidled (m)
//   SCEN_FIG=i                målet räknas från figur i:s huvud (x, y, z blir förskjutning)
//   SCEN_BUSKE="x,z"          flyttar 3D-busken (och visar den oavsett tid)
//   SCEN_DOLJ="i,j"           figurer som tas ur bild
//   SCEN_ORM="ybas,langd"     ormbunksväggen i rutans px (e bakom figurerna, e2 framför)
// Bilderna görs med scenprov.sh.

fn scen() -> Option<&'static str> {
    static S: std::sync::OnceLock<Option<String>> = std::sync::OnceLock::new();
    S.get_or_init(|| std::env::var("SCEN").ok().filter(|s| !s.is_empty())).as_deref()
}
fn scen_tal(namn: &str) -> Vec<f64> {
    std::env::var(namn).map(|v| v.split(',').filter_map(|x| x.trim().parse().ok()).collect()).unwrap_or_default()
}
/// (zoom, kamerans höjd, mål eller förskjutning, figur, kameran i sidled)
fn scen_kam() -> Option<(f64, f32, Vec3, Option<usize>, f32)> {
    scen()?;
    let v = scen_tal("SCEN_KAM");
    if v.len() < 5 { return None; }
    Some((v[0], v[1] as f32, vec3(v[2] as f32, v[3] as f32, v[4] as f32), scen_tal("SCEN_FIG").first().map(|&i| i as usize), v.get(5).copied().unwrap_or(0.) as f32))
}

const SC_HZ: f64 = HORISONT as f64;

/// ett platt moln: rak botten, tre mjuka pucklar
fn sc_moln<'a>(x: f64, y: f64, w: f64) -> Svgr<'a> {
    let h = w * 0.16;
    let d = format!("M{:.0} {y:.0} C{:.0} {:.0} {:.0} {:.0} {:.0} {:.0} C{:.0} {:.0} {:.0} {:.0} {:.0} {:.0} C{:.0} {:.0} {:.0} {:.0} {:.0} {:.0} C{:.0} {:.0} {:.0} {:.0} {:.0} {y:.0} Z",
        x - w / 2.,
        x - w * 0.42, y - h * 0.7, x - w * 0.3, y - h * 0.9, x - w * 0.2, y - h * 0.6,
        x - w * 0.12, y - h * 1.5, x + w * 0.1, y - h * 1.5, x + w * 0.16, y - h * 0.75,
        x + w * 0.24, y - h * 1.05, x + w * 0.36, y - h * 0.8, x + w * 0.4, y - h * 0.3,
        x + w * 0.46, y - h * 0.2, x + w * 0.5, y - h * 0.05, x + w / 2.);
    fframes::svgr!(<path d={d} fill="#FFFBF2" opacity="0.96" />)
}

/// en rad rundade buskar: cirklar längs raden och en fylld bas under dem
fn sc_buskrad<'a>(y: f64, r0: f64, r1: f64, steg: f64, farg: &str, fro: u32, hal: Option<(f64, f64)>) -> Svgr<'a> {
    let mut d = String::new();
    let mut x = -2600.;
    let mut i = 0u32;
    while x < 4500. {
        let s = slump(i, fro) as f64;
        let mut r = r0 + (r1 - r0) * s;
        // gläntan framför vattenfallet: buskarna är lägre där
        if let Some((hx, hb)) = hal { r *= 1. - 0.6 * (1. - ((x - hx).abs() / hb).min(1.)).powi(2); }
        let cy = y - r * 0.45 + 10. * (slump(i, fro + 7) as f64 - 0.5);
        d += &format!("M{:.0} {:.0}a{r:.0} {r:.0} 0 1 0 {:.0} 0a{r:.0} {r:.0} 0 1 0 {:.0} 0Z", x - r, cy, 2. * r, -2. * r);
        x += steg * (0.7 + 0.6 * slump(i, fro + 3) as f64);
        i += 1;
    }
    fframes::svgr!(<g fill={farg.to_string()}><path d={d} /><rect x="-2600" y={y - r0 * 0.5} width="7100" height={r0 * 0.5 + 60.} /></g>)
}

/// dalen i platta lager, i grundvyns px (ritas i ängens bild, oändligt långt bort): himmel, moln, blå kullar, vattenfallets berg,
/// en teal kulle, två buskrader och marken som ett platt band
fn scen_varld<'a>() -> Svgr<'a> {
    let hz = SC_HZ;
    let kulle = |pts: &[(f64, f64)], farg: &str| {
        let mut d = format!("M-2600 {:.0}L-2600 {:.0}", hz + 40., hz - pts[0].1);
        let n = pts.len();
        for k in 0..n {
            let (x, y) = pts[k];
            let (px, py) = if k == 0 { (-2600., pts[0].1) } else { pts[k - 1] };
            d += &format!("C{:.0} {:.0} {:.0} {:.0} {x:.0} {:.0}", px + (x - px) * 0.5, hz - py, px + (x - px) * 0.5, hz - y, hz - y);
        }
        d += &format!("L4500 {:.0}Z", hz + 40.);
        fframes::svgr!(<path d={d} fill={farg.to_string()} />)
    };
    // vattenfallets berg: en rund topp med en lägre axel till höger, fallet som ett vitt band ner till en ljus damm
    let (bx, topp) = (1157., hz - 300.);
    let berg = format!("M{:.0} {hz:.0}C{:.0} {:.0} {:.0} {:.0} {bx:.0} {topp:.0}C{:.0} {:.0} {:.0} {:.0} {:.0} {:.0}C{:.0} {:.0} {:.0} {:.0} {:.0} {hz:.0}Z",
        bx - 330., bx - 190., hz - 60., bx - 120., topp, bx + 110., topp, bx + 130., hz - 170., bx + 230., hz - 190., bx + 320., hz - 205., bx + 420., hz - 90., bx + 500.);
    let fall = format!("M{:.0} {:.0}C{:.0} {:.0} {:.0} {:.0} {:.0} {:.0}L{:.0} {:.0}C{:.0} {:.0} {:.0} {:.0} {:.0} {:.0}Z",
        bx - 11., topp + 30., bx - 15., topp + 120., bx - 20., hz - 120., bx - 26., hz - 34., bx + 26., hz - 34., bx + 20., hz - 120., bx + 15., topp + 120., bx + 11., topp + 30.);
    fframes::svgr!(<g>
        <defs>
            <linearGradient id="sc-himmel" x1="0" y1="-270" x2="0" y2={hz} gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FAD3AE" /><stop offset="0.6" stop-color="#FCE6C6" /><stop offset="1" stop-color="#FEF4E0" /></linearGradient>
            <linearGradient id="sc-mark" x1="0" y1={hz} x2="0" y2="1350" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#B4D986" /><stop offset="0.3" stop-color="#A3CF7A" /><stop offset="1" stop-color="#8FC272" /></linearGradient>
        </defs>
        <rect x="-2600" y="-1500" width="7100" height={hz + 1560.} fill="url(#sc-himmel)" />
        {sc_moln(520., 150., 620.)}{sc_moln(1500., 235., 420.)}{sc_moln(-60., 300., 380.)}{sc_moln(2100., 110., 460.)}{sc_moln(2900., 260., 520.)}{sc_moln(3600., 140., 400.)}{sc_moln(-900., 170., 560.)}{sc_moln(-1700., 280., 420.)}
        {kulle(&[(-2100., 110.), (-1600., 160.), (-1100., 90.), (-600., 130.), (-200., 150.), (120., 95.), (420., 165.), (760., 80.), (1000., 120.), (1500., 90.), (1840., 170.), (2140., 100.), (2500., 150.), (2900., 90.), (3400., 160.), (3900., 100.), (4500., 130.)], "#B9BCE6")}
        <path d={berg} fill="#A9A4DC" />
        <path d={fall} fill="#FFFFFF" />
        {kulle(&[(-2000., 60.), (-1500., 100.), (-1000., 55.), (-500., 90.), (-100., 70.), (300., 110.), (700., 55.), (1010., 50.), (1320., 48.), (1700., 100.), (2100., 60.), (2500., 95.), (3000., 60.), (3500., 105.), (4000., 70.), (4500., 90.)], "#8FB6C4")}
        <ellipse cx={bx} cy={hz - 26.} rx="86" ry="15" fill="#D8F3F0" />
        {sc_buskrad(hz + 4., 58., 100., 104., "#5FA07C", 11, Some((bx, 210.)))}
        {sc_buskrad(hz + 26., 38., 66., 76., "#4C8D6A", 23, Some((bx, 150.)))}
        <rect x="-2600" y={hz + 30.} width="7100" height="3000" fill="#8FC272" /><rect x="-2600" y={hz + 30.} width="7100" height={1350. - hz} fill="url(#sc-mark)" />
        <rect x="-2600" y={hz + 30.} width="7100" height="9" fill="#C4E394" />
        <path d={format!("M-2600 {:.0}C-1400 {:.0} 300 {:.0} 760 {:.0}S1500 {:.0} 1900 {:.0}S3300 {:.0} 4500 {:.0}V1400H-2600Z", hz + 205., hz + 180., hz + 225., hz + 200., hz + 175., hz + 215., hz + 190., hz + 200.)} fill="#97C873" opacity="0.6" />
    </g>)
}

/// ett ormbunksblad: mittnerv med parvisa småblad som blir mindre mot spetsen; från (0, 0) uppåt, längd l
fn sc_blad<'a>(l: f64, farg: &'static str, nerv: &'static str) -> Svgr<'a> {
    let mut d = String::new();
    let n = 15;
    for k in 0..n {
        let u = (k as f64 + 0.6) / n as f64;
        let (y, a, b) = (-l * u, l * 0.2 * (1. - 0.82 * u), l * 0.04 * (1. - 0.4 * u));
        // småbladet som en spetsig lins från nerven snett uppåt utåt
        for sida in [-1., 1.] {
            let (tx, ty) = (sida * a * 1.85, y - a * 0.75);
            d += &format!("M0 {y:.1}Q{:.1} {:.1} {tx:.1} {ty:.1}Q{:.1} {:.1} 0 {y:.1}Z", sida * a * 0.7, y - a * 0.75 - b * 2., sida * a * 1.1, y + b * 2. - a * 0.2);
        }
    }
    d += &format!("M{:.1} {:.1}Q0 {:.1} {:.1} {:.1}L0 {:.1}Z", -l * 0.05, -l * 0.86, -l * 1.02, l * 0.05, -l * 0.86, -l * 0.8);
    fframes::svgr!(<g><path d={d} fill={farg} /><path d={format!("M0 0V{:.1}", -l * 0.95)} stroke={nerv} stroke-width={l * 0.022} stroke-linecap="round" /></g>)
}

/// ormbunksväggen i rutans px: två rader solfjädrar av blad med foten på ybas, och en fylld bas så att inget syns mellan stjälkarna.
/// framme = väggen står framför figurerna och fyller bilden ner till kanten (bara huvuden och halsar syns över den)
fn scen_ormvagg<'a>(ybas: f64, l: f64, framme: bool) -> Svgr<'a> {
    let mut ut: Vec<Svgr<'a>> = vec![];
    for (rad, (farg, nerv, dy, sk)) in [("#3F8A70", "#33765F", -l * 0.3, 1.0), ("#4E9A78", "#3C8266", -l * 0.14, 0.95), ("#63AD72", "#4E9A62", 0., 0.86)].into_iter().enumerate() {
        let steg = l * 0.42;
        let mut x = -steg + rad as f64 * steg * 0.5;
        let mut i = 0u32;
        while x < 1920. + steg {
            for b in 0..5u32 {
                let v = -52. + 26. * b as f64 + 10. * (slump(i * 7 + b, 31 + rad as u32) as f64 - 0.5);
                let ll = l * sk * (0.78 + 0.3 * slump(i * 7 + b, 47 + rad as u32) as f64) * (1. - 0.12 * (b as f64 - 2.).abs());
                ut.push(fframes::svgr!(<g transform={format!("translate({x:.0} {:.0}) rotate({v:.1})", ybas + dy)}>{sc_blad(ll, farg, nerv)}</g>));
            }
            x += steg * (0.85 + 0.3 * slump(i, 5 + rad as u32) as f64);
            i += 1;
        }
        if rad == 0 { ut.push(fframes::svgr!(<rect x="0" y={ybas - l * 0.62} width="1920" height={l * 0.62 + 4.} fill="#3F8A70" />)); }
        if rad == 2 { ut.push(fframes::svgr!(<rect x="0" y={ybas - l * 0.2} width="1920" height={l * 0.2 + 2.} fill="#63AD72" />)); }
        if rad == 1 { ut.push(fframes::svgr!(<rect x="0" y={ybas - l * 0.42} width="1920" height={l * 0.42 + 4.} fill="#4E9A78" />)); }
    }
    if framme {
        ut.push(fframes::svgr!(<rect x="0" y={ybas - l * 0.3} width="1920" height={l * 0.3 + 2.} fill="#63AD72" />));
        ut.push(fframes::svgr!(<rect x="0" y={ybas} width="1920" height="1080" fill="#559E68" />));
    }
    fframes::svgr!(<g>{ut}</g>)
}

/// det som ritas i rutan bakom figurerna (över dalens lager)
fn scen_bak<'a>() -> Svgr<'a> {
    let orm = scen_tal("SCEN_ORM");
    let bild = match scen() {
        // B: ett mjukt, jämnt grönt fält med två stora oskarpa blad i kanterna
        Some("b") => fframes::svgr!(<g>
            <defs>
                <radialGradient id="sc-falt" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="#CBE8A6" /><stop offset="0.6" stop-color="#B2DB93" /><stop offset="1" stop-color="#98CB84" /></radialGradient>
                <filter id="sc-oskarp" x="-0.3" y="-0.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation="17" /></filter>
            </defs>
            <rect width="1920" height="1080" fill="url(#sc-falt)" />
            <g filter="url(#sc-oskarp)" opacity="0.9">
                <path d="M-80 -60C200 -40 520 60 640 330C420 330 120 260 -80 120Z" fill="#5FA07C" />
                <path d="M-80 20C160 80 420 190 600 322" stroke="#4C8D6A" stroke-width="10" fill="none" />
                <path d="M2000 1140C1720 1120 1400 1010 1300 760C1520 770 1820 840 2000 980Z" fill="#6DAE74" />
                <path d="M2000 1080C1780 1010 1500 900 1320 772" stroke="#559E68" stroke-width="10" fill="none" />
            </g>
        </g>),
        Some("a") => scen_dalen(),
        // E: ormbunksväggen bakom dinon
        Some("e") if orm.len() >= 2 => scen_ormvagg(orm[0], orm[1], false),
        // F: marken nära, en pöl med ringar
        Some("f") => {
            let ring = |r: f64, o: f64| fframes::svgr!(<ellipse cx="930" cy="560" rx={r} ry={r * 0.36} fill="none" stroke="#FFFFFF" stroke-width={3. + r * 0.02} opacity={o} />);
            let strå = |x: f64, y: f64, s: f64| fframes::svgr!(<g transform={format!("translate({x} {y}) scale({s})")} fill="#5FA07C">
                <path d="M0 0C-6 -40 -22 -70 -44 -92C-18 -78 4 -44 10 0Z" /><path d="M4 0C6 -50 10 -90 6 -128C22 -90 22 -44 16 0Z" /><path d="M12 0C22 -34 40 -58 62 -74C46 -50 34 -24 24 0Z" /></g>);
            fframes::svgr!(<g>
                <defs>
                    <linearGradient id="sc-nara" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B4D986" /><stop offset="1" stop-color="#95C674" /></linearGradient>
                    <linearGradient id="sc-vatten" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE4F2" /><stop offset="1" stop-color="#8CCBE6" /></linearGradient>
                </defs>
                <rect width="1920" height="1080" fill="url(#sc-nara)" />
                <path d="M0 250C400 210 800 280 1200 240S1700 220 1920 260V0H0Z" fill="#C4E394" opacity="0.55" />
                <path d="M0 880C500 840 900 900 1400 860S1800 850 1920 880V1080H0Z" fill="#88BC6C" opacity="0.5" />
                <path d="M330 575C330 425 600 345 950 350C1290 352 1560 430 1550 575C1545 715 1280 790 930 786C590 784 330 710 330 575Z" fill="#7FB868" />
                <path d="M356 566C356 430 610 356 948 360C1276 362 1530 436 1522 566C1516 692 1270 760 932 758C606 756 356 690 356 566Z" fill="url(#sc-vatten)" />
                <path d="M520 470C680 410 900 392 1100 402" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" fill="none" opacity="0.6" />
                {ring(70., 0.95)}{ring(170., 0.75)}{ring(285., 0.5)}{ring(400., 0.28)}
                {strå(270., 700., 1.5)}{strå(1570., 470., 1.2)}{strå(1380., 880., 1.7)}{strå(560., 300., 1.0)}
                <ellipse cx="1630" cy="760" rx="46" ry="26" fill="#C9C2DE" /><ellipse cx="1700" cy="790" rx="26" ry="15" fill="#B9B4D6" />
                <path d="M300 860C360 820 440 826 490 862C430 884 360 886 300 860Z" fill="#E9B04A" /><path d="M300 860C360 852 430 852 490 862" stroke="#C98F2E" stroke-width="4" fill="none" />
            </g>)
        }
        _ => Svgr::empty(),
    };
    // TUSCH: kornet läggs över efter tuschfiltret (lib.rs), annars blir varje korn en linje
    if scen() == Some("e2") || tusch() { bild } else { fframes::svgr!(<g>{bild}{sc_korn()}</g>) }
}

fn sc_korn<'a>() -> Svgr<'a> {
    fframes::svgr!(<g>
        <defs><filter id="sc-korn" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
            <feColorMatrix type="matrix" values="0.42 0 0 0 0.74  0.42 0 0 0 0.74  0.42 0 0 0 0.74  0 0 0 0 1" />
        </filter></defs>
        <g style="mix-blend-mode:multiply" opacity="0.5"><rect width="1920" height="1080" filter="url(#sc-korn)" /></g>
    </g>)
}

/// det som ritas i rutan framför figurerna: e2:s ormbunksvägg (med kornet över, eftersom väggen är bakgrund)
fn scen_fram<'a>() -> Svgr<'a> {
    if akvarell() { return Svgr::empty(); }   // AKVARELL: ormbunkarna är kort i 3D (akv_kort)
    let orm = scen_tal("SCEN_ORM");
    if scen() == Some("e2") && orm.len() >= 2 {
        if tusch() { return fframes::svgr!(<g><g filter="url(#tusch)">{scen_ormvagg(orm[0], orm[1], true)}</g>{sc_korn()}</g>); }
        return fframes::svgr!(<g>{scen_ormvagg(orm[0], orm[1], true)}{sc_korn()}</g>);
    }
    Svgr::empty()
}

/// ett stort ormbunksblad i förgrunden: en bred spetsig lins med ljus mittnerv, från (0, 0) uppåt
fn sc_storblad<'a>(x: f64, y: f64, v: f64, l: f64, farg: &'static str, nerv: &'static str) -> Svgr<'a> {
    let d = format!("M0 0C{:.0} {:.0} {:.0} {:.0} 0 {:.0}C{:.0} {:.0} {:.0} {:.0} 0 0Z", l * 0.22, -l * 0.28, l * 0.17, -l * 0.8, -l, -l * 0.17, -l * 0.8, -l * 0.22, -l * 0.28);
    fframes::svgr!(<g transform={format!("translate({x:.0} {y:.0}) rotate({v:.1})")}><path d={d} fill={farg} />
        <path d={format!("M0 {:.0}V{:.0}", -l * 0.06, -l * 0.9)} stroke={nerv} stroke-width={l * 0.02} stroke-linecap="round" /></g>)
}

/// ett platt träd: stam med en gren och en krona av runda lövmassor i två toner
fn sc_trad<'a>(x: f64, y: f64, s: f64, spegel: f64) -> Svgr<'a> {
    fframes::svgr!(<g transform={format!("translate({x} {y}) scale({} {s})", s * spegel)}>
        <path d="M-34 0C-26 -120 -30 -230 -44 -330L-150 -420L-128 -444L-30 -372C-24 -410 -20 -440 -22 -470H26C24 -430 30 -390 40 -350L130 -430L152 -408L52 -300C40 -200 44 -100 54 0Z" fill="#8A6248" />
        <g fill="#3F8A5E"><circle cx="-170" cy="-470" r="120" /><circle cx="20" cy="-560" r="150" /><circle cx="190" cy="-460" r="125" /><circle cx="-40" cy="-430" r="110" /></g>
        <g fill="#5BA468"><circle cx="-190" cy="-520" r="86" /><circle cx="0" cy="-620" r="110" /><circle cx="170" cy="-520" r="92" /></g>
    </g>)
}

/// A, dalen (referens 6, 20/12): vattenfallets berg mitt i bild med en damm, en sandstig som slingrar dit från förgrunden,
/// stora ormbunksblad på båda sidor, ett träd på var sida som ram, varm himmel med platta moln och en liten flygödla. Rutans px
fn scen_dalen<'a>() -> Svgr<'a> {
    let mut blad: Vec<Svgr<'a>> = vec![];
    // två rader bladknippen på var sida om stigen; den bakre mindre och mörkare
    for (rad, (y, l0, steg, farger)) in [(905., 210., 120., [("#3F8A70", "#33765F"), ("#4E9A78", "#3C8266")]), (1130., 400., 170., [("#4E9A78", "#3C8266"), ("#63AD72", "#4E9A62")])].into_iter().enumerate() {
        let mut x = -60.;
        let mut i = 0u32;
        while x < 1980. {
            // stigen hålls fri: den är bredare nära kameran
            let lucka = if rad == 0 { (850., 1110.) } else { (700., 1230.) };
            if x < lucka.0 || x > lucka.1 {
                for b in 0..5u32 {
                    let v = -50. + 25. * b as f64 + 12. * (slump(i * 5 + b, 61 + rad as u32) as f64 - 0.5);
                    let l = l0 * (0.75 + 0.4 * slump(i * 5 + b, 71 + rad as u32) as f64) * (1. - 0.1 * (b as f64 - 2.).abs());
                    let (f, n) = farger[((i + b) % 2) as usize];
                    blad.push(sc_storblad(x, y, v, l, f, n));
                }
            }
            x += steg * (0.8 + 0.4 * slump(i, 81 + rad as u32) as f64);
            i += 1;
        }
    }
    fframes::svgr!(<g>
        <defs>
            <linearGradient id="sc-a-himmel" x1="0" y1="0" x2="0" y2="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FAD3AE" /><stop offset="0.6" stop-color="#FCE6C6" /><stop offset="1" stop-color="#FEF4E0" /></linearGradient>
            <linearGradient id="sc-a-mark" x1="0" y1="680" x2="0" y2="1080" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#B4D986" /><stop offset="1" stop-color="#95C674" /></linearGradient>
        </defs>
        <rect width="1920" height="720" fill="url(#sc-a-himmel)" />
        {sc_moln(590., 330., 520.)}{sc_moln(1330., 240., 400.)}{sc_moln(160., 190., 300.)}
        <g transform="translate(1235 160) scale(1.5) rotate(-8)" fill="#8C7BA6"><path d="M-52 -10Q-28 -34 -4 -8Q22 -36 52 -14Q26 -18 8 4L-6 4Q-26 -16 -52 -10Z" /><path d="M-8 -2Q-2 -8 6 -4L30 0L6 6Q-2 8 -8 2Z" /><path d="M-6 0L-20 10L-4 5Z" /></g>
        <path d="M0 640C200 560 420 590 640 610S1300 560 1500 590S1800 570 1920 600V720H0Z" fill="#C9C2E6" />
        // berget: två ljusare axlar bakom, den höga toppen framför med fallet i en klyfta
        <path d="M600 690C610 600 680 540 760 545C830 550 860 620 870 690Z" fill="#B9B0E0" />
        <path d="M1060 690C1070 600 1130 520 1210 525C1290 530 1330 610 1340 690Z" fill="#B9B0E0" />
        <path d="M730 690C740 520 800 330 900 305C930 298 950 318 962 322C980 312 1010 296 1040 308C1130 340 1180 530 1200 690Z" fill="#9D8FD2" />
        <path d="M940 326C936 440 926 570 912 676H1012C998 570 990 440 984 326C972 318 952 318 940 326Z" fill="#FFFFFF" />
        <path d="M954 350C952 450 948 560 942 660M972 350C974 450 978 560 984 660" stroke="#CDE6F4" stroke-width="7" stroke-linecap="round" fill="none" />
        {sc_buskrad(676., 50., 86., 92., "#4C8D6A", 91, Some((960., 330.)))}
        <rect y="690" width="1920" height="390" fill="url(#sc-a-mark)" />
        <ellipse cx="962" cy="706" rx="250" ry="40" fill="#6FC4C4" /><ellipse cx="962" cy="700" rx="205" ry="26" fill="#9FDCD8" />
        <ellipse cx="930" cy="684" rx="46" ry="20" fill="#FFFFFF" /><ellipse cx="994" cy="684" rx="46" ry="20" fill="#FFFFFF" /><ellipse cx="962" cy="676" rx="40" ry="22" fill="#FFFFFF" />
        {sc_trad(250., 800., 1.0, 1.)}{sc_trad(1680., 780., 0.95, -1.)}
        <path d="M930 742C1010 770 1090 800 1070 850C1040 920 860 940 800 1010C780 1036 770 1060 766 1080H1150C1150 1040 1170 1000 1210 960C1280 890 1260 800 1150 760C1100 744 1050 740 1010 740Z" fill="#E9CC9E" />
        <path d="M930 742C1010 770 1090 800 1070 850C1040 920 860 940 800 1010C780 1036 770 1060 766 1080" stroke="#F4DFB9" stroke-width="10" fill="none" stroke-linecap="round" />
        {blad}
    </g>)
}

// TUSCH=1 (Sanna 20/12: hybridprovet, "2D feel to the 3D objects"): referensens grepp på DA-1. Bakgrunden målad och tuschad:
// en mörk, lite darrig linje på varje färggräns, tagen ur lokala färgen (mörkare där det är mörkt, ljusare långt bort i diset),
// ojämn gouache-yta och små grässtreck på marken. 3D-sakerna och figurerna får samma mörka tusch i konturskalet (ljusare()).
// Ljuset förblir platt: inga skuggor målas på bakgrunden, bara kontaktskuggan under figurerna.
fn tusch() -> bool { std::env::var_os("TUSCH").is_some() }

/// tuschfiltret för bakgrundsgruppen (skärmens px)
fn tusch_defs<'a>() -> Svgr<'a> {
    fframes::svgr!(<defs><filter id="tusch" x="0" y="0" width="1920" height="1080" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        // målad yta: stora mjuka fläckar och svaga liggande penseldrag, ± ca 8 %
        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves="3" seed="7" result="f1" />
        <feColorMatrix in="f1" type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1" result="g1" />
        <feComposite in="SourceGraphic" in2="g1" operator="arithmetic" k1="0.2" k2="0.9" k3="0" k4="0" result="m1" />
        <feTurbulence type="fractalNoise" baseFrequency="0.0015 0.05" numOctaves="2" seed="3" result="f2" />
        <feColorMatrix in="f2" type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1" result="g2" />
        <feComposite in="m1" in2="g2" operator="arithmetic" k1="0.06" k2="0.97" k3="0" k4="0" result="malad" />
        // tuschlinjen: kanterna mellan färgfälten (Laplace åt båda hållen), mjukad och tröskad, sedan lite darr
        <feConvolveMatrix in="SourceGraphic" order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" result="k1" />
        <feConvolveMatrix in="SourceGraphic" order="3" kernelMatrix="1 1 1 1 -8 1 1 1 1" preserveAlpha="true" result="k2" />
        <feComposite in="k1" in2="k2" operator="arithmetic" k2="1" k3="1" result="kant" />
        <feColorMatrix in="kant" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 1 1 0 0" result="ka" />
        <feGaussianBlur in="ka" stdDeviation="0.9" result="kb" />
        <feComponentTransfer in="kb" result="kc"><feFuncA type="linear" slope="5" intercept="-0.35" /></feComponentTransfer>
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="21" result="darr" />
        <feDisplacementMap in="kc" in2="darr" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="linje" />
        // linjens färg: den lokala färgen mörkad, med en varm brun ton
        <feColorMatrix in="SourceGraphic" type="matrix" values="0.3 0 0 0 0.06  0 0.27 0 0 0.04  0 0 0.26 0 0.03  0 0 0 1 0" result="mork" />
        <feComposite in="mork" in2="linje" operator="in" result="tusch" />
        <feMerge><feMergeNode in="malad" /><feMergeNode in="tusch" /></feMerge>
    </filter></defs>)
}

/// grässtreck på marken i grundvyns px: små v-formade tuschstreck, mindre och glesare mot horisonten (som i referensens ängar)
fn tusch_gras<'a>() -> Svgr<'a> {
    if !tusch() || !matches!(scen(), Some("c" | "d" | "e" | "e2")) { return Svgr::empty() }
    let mut d = String::new();
    let mut i = 0u32;
    let mut y = SC_HZ + 50.;
    while y < 1450. {
        let s = ((y - SC_HZ) / 420.).clamp(0.15, 1.6);
        let mut x = -2600. + 300. * slump(i, 3) as f64;
        while x < 4500. {
            let h = 9. * s * (0.7 + 0.6 * slump(i, 5) as f64);
            let (xx, yy) = (x + 40. * s * (slump(i, 9) as f64 - 0.5), y + 14. * s * (slump(i, 11) as f64 - 0.5));
            d += &format!("M{:.1} {:.1}l{:.1} {:.1}M{:.1} {:.1}l{:.1} {:.1}", xx - h * 0.5, yy - h, h * 0.45, h, xx + h * 0.15, yy - h * 1.1, -h * 0.2, h * 1.1);
            x += 520. * s * (0.5 + slump(i, 13) as f64);
            i += 1;
        }
        y += 60. * s;
    }
    fframes::svgr!(<path d={d} stroke="#5E8A4C" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.45" />)
}

// TUSCH_MALAD=1 (Sanna 20/12: "Yes, try Flow"): de kodritade bakgrunderna byts mot Flow-målningar i akvarell med tusch.
// media/tusch-dalen-bak.jpg är dalen sedd från ängen (bakom figurerna i C, D, E2), media/tusch-dalen-a.jpg är A i helbild.
fn malad() -> bool { tusch() && std::env::var_os("TUSCH_MALAD").is_some() }
/// Sannas lager (20/12, Flow, urklippta): himmel med bergets kant, äng, träd till vänster, buskar till höger, alla i en ram
/// på 2720 × 1530. Berget (Flow 20/12, klipp-vit.py) ligger över himlen, så att dess egen kant gäller och inte himlens hål.
/// Ramens bredd i grundvyns px (nära kameralägen, zoom 2–3) och ängens kant i ramens px
const MALAD_B: f64 = 1000.;
const MALAD_HZ: f64 = 985.;

/// dalen i djuplager, som lager.rs: himlen, berget och ängen oändligt långt bort (speglade kopior åt sidorna), buskarna och
/// träden på marken i sitt eget djup (raden där de står), så att de glider olika när kameran rör sig
fn malad_lager<'a>(ctx: &FFramesContext<'a, '_>, cam: &Camera, kam_d: Vec3, bm: &str) -> Svgr<'a> {
    let s = MALAD_B / 2720.;
    let (h, x0, y0) = (1530. * s, 960. - MALAD_B / 2., SC_HZ + 30. - MALAD_HZ * s);
    let lang = |fil: &'static str| Lager { fil, ruta: [x0 - 4. * MALAD_B, y0, MALAD_B, h], fot: None };
    // buskarna och träden också speglade åt sidorna, annars syns bildens kant som ett rakt snitt när kameran tittar åt sidan
    let en = |fil: &'static str, rad: f64| Lager { fil, ruta: [x0 - 4. * MALAD_B, y0, MALAD_B, h], fot: Some(y0 + rad * s) };
    let ingen = Svgr::empty;
    fframes::svgr!(<g>
        <g transform={bm.to_string()}>
            <rect x="-9000" y="-4000" width="20000" height={y0 + 4200.} fill="#F9DDBF" />
            <rect x="-9000" y={SC_HZ + 60.} width="20000" height="5000" fill="#C9E19A" />
        </g>
        {lager_bild(ctx, &lang("malad-himmel.png"), cam, kam_d, bm, ingen(), Some("none"))}
        {lager_bild(ctx, &lang("malad-berg.png"), cam, kam_d, bm, ingen(), Some("none"))}
        {lager_bild(ctx, &lang("malad-ang.png"), cam, kam_d, bm, ingen(), Some("none"))}
        {lager_bild(ctx, &en("malad-buskar-h.png", 1098.), cam, kam_d, bm, ingen(), Some("none"))}
        {lager_bild(ctx, &en("malad-trad-v.png", 1379.), cam, kam_d, bm, ingen(), Some("none"))}
    </g>)
}

/// A i helbild ur målningen (rutans px)
fn malad_a<'a>(ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let Some(b) = ctx.get_image("tusch-dalen-a.jpg") else { return scen_dalen() };
    fframes::svgr!(<image href={b.href()} x="0" y="0" width="1920" height="1080" preserveAspectRatio="xMidYMid slice" />)
}

/// ormbunkskitet i 3D (Sculta, ../../../../produktion/sculta/da1-ormbunke; Sanna 20/12: "create another asset for ormbunksfält"):
/// e = väggen bakom dinon ur vagg-e.json, e2 = en rad framför familjen som döljer benen. Platta färger × kritkornet, ingen kontur.
/// Bara i provbilderna (SCEN=e/e2). Ger meshnoderna (för maskerna)
const SC_FOT_GRANS: f32 = 0.2;
fn scen_ormbunkar(farg: &mut Scene) -> Vec<NodeId> {
    if malad() || akvarell() { return vec![] }   // TUSCH_MALAD, AKVARELL: målade ormbunkskort i stället (malad_kort, akv_kort)
    let mut plan = orm_plan();
    // SCEN_ORM3D="skala": hela väggen större eller mindre
    if let Some(&k) = scen_tal("SCEN_ORM3D").first() { for p in &mut plan { p.4 *= k as f32; } }
    scen_ormbunkar_3d(farg, plan)
}

/// ormbunkarnas platser i provbilderna: (modell, x, z, vridning, skala)
fn orm_plan() -> Vec<(String, f32, f32, f32, f32)> {
    match scen() {
        Some("e") => serde_json::from_str::<Vec<(String, f32, f32, f32, f32)>>(include_str!("../../../../produktion/sculta/da1-ormbunke/vagg-e.json")).expect("vagg-e.json"),
        Some("e2") => (0..44u32).map(|i| {
            let rad = i % 2;
            (if (i / 2) % 3 == 0 { "ormbunke-liten.glb" } else { "ormbunke-mellan.glb" }.to_string(), 0.4 + 0.5 * rad as f32 + 0.2 * slump(i, 3), -1.5 + 0.62 * (i / 2) as f32 + 0.3 * rad as f32,
                6.28 * slump(i, 5), 0.88 + 0.16 * slump(i, 9))
        }).collect(),
        _ => vec![],
    }
}

fn scen_ormbunkar_3d(farg: &mut Scene, plan: Vec<(String, f32, f32, f32, f32)>) -> Vec<NodeId> {
    let korn = std::sync::Arc::new(Texture::decode(include_bytes!("../modeller/kritkorn.png")).expect("kritkorn"));
    let modeller = [("ormbunke-liten.glb", Model::from_gltf(include_bytes!("../modeller/ormbunke-liten.glb")).expect("ormbunke")),
        ("ormbunke-mellan.glb", Model::from_gltf(include_bytes!("../modeller/ormbunke-mellan.glb")).expect("ormbunke")),
        ("ormbunke-stor.glb", Model::from_gltf(include_bytes!("../modeller/ormbunke-stor.glb")).expect("ormbunke"))];
    let mut meshar = vec![];
    for (fil, x, z, v, sk) in plan {
        let Some((_, m)) = modeller.iter().find(|(n, _)| *n == fil) else { continue };
        let inst = m.add_to(farg, None);
        farg[inst.root].position = vec3(x, 0., z);
        farg[inst.root].rotation = Quat::from_rotation_y(v);
        farg[inst.root].scale = Vec3::splat(sk);
        for i in 0..inst.len {
            let g = NodeId(inst.offset + i);
            let Some(me) = farg[g].mesh_mut() else { continue };
            if std::env::var_os("SCEN_LOGG").is_some() { eprintln!("ORMFARG {:.3} {:.3} {:.3}", me.material.color.0.x, me.material.color.0.y, me.material.color.0.z); }
            // foten (den mörkaste delen) syntes som en mörk platta på den platta marken: den tas bort i provbilderna
            if me.material.color.0.y < SC_FOT_GRANS { farg[g].visible = false; continue; }
            let mut mat = Material::unlit(me.material.color).side(Side::Double); mat.map = Some(korn.clone());
            me.material = mat; me.cast_shadow = false;
            meshar.push(g);
        }
    }
    meshar
}

/// TUSCH_MALAD (Sanna 20/12: "make new trees and not use 3d trees"): målade urklipp (Flow, klipp-vit.py) som platta kort i 3D,
/// mot kameran som ormbunkskorten i lib.rs, så att figurerna kan gå bakom dem: träden där 3D-träden stod, bärbusken där
/// 3D-busken stod och ormbunkarna på väggens platser. Varje kort med sin vita kopia till maskerna (kort, vit bild)
fn malad_kort(farg: &mut Scene) -> Vec<(NodeId, std::sync::Arc<Texture>)> {
    if !malad() { return vec![] }
    let bild = |b: &[u8]| std::sync::Arc::new(Texture::decode(b).expect("malad kort"));
    let delar = [
        (bild(include_bytes!("../modeller/malad-trad.png")), bild(include_bytes!("../modeller/malad-trad-vit.png"))),
        (bild(include_bytes!("../modeller/malad-buske.png")), bild(include_bytes!("../modeller/malad-buske-vit.png"))),
        (bild(include_bytes!("../modeller/malad-orm.png")), bild(include_bytes!("../modeller/malad-orm-vit.png"))),
    ];
    // (del, x, z, höjd i m): träden lika höga som 3D-träden (6,9 m × skala), busken som 3D-busken (1,6 × 1,6 / 1,45)
    let mut plats: Vec<(usize, f32, f32, f32)> = SAKER.iter().filter(|s| s.del.is_empty()).map(|s| (0, s.x, sak_z(s), 6.9 * s.skala)).collect();
    let (bx, bz) = match scen_tal("SCEN_BUSKE").as_slice() { [x, z] => (*x as f32, *z as f32), _ => (BUSKE.0, BUSKE.1) };
    plats.push((1, bx, bz, 1.6 * BUSKE.2 / 1.45 * 1.1));
    for (_, x, z, v, sk) in orm_plan() { plats.push((2, x, z, (1.0 + 0.3 * (v / 6.28)) * sk)); }
    // bakifrån och fram (kameran tittar längs +x)
    plats.sort_by(|a, b| b.1.total_cmp(&a.1));
    let mut ut = vec![];
    for (k, (d, x, z, h)) in plats.into_iter().enumerate() {
        let (tex, vit) = &delar[d];
        let w = h * tex.width as f32 / tex.height as f32;
        let mut mat = Material::unlit(Rgb::WHITE).transparent().side(Side::Double); mat.map = Some(tex.clone()); mat.depth_write = true;
        let mut n = Node::mesh(Geometry::plane(w, h).translate(0., h / 2., 0.), mat);
        if let Some(m) = n.mesh_mut() { m.cast_shadow = false; m.receive_shadow = false; }
        n.position = vec3(x, 0., z);
        // varannan ormbunke speglad (baksidan mot kameran), så att väggen inte blir ett mönster
        n.rotation = Quat::from_rotation_y(-std::f32::consts::FRAC_PI_2 + if d == 2 && k % 2 == 1 { std::f32::consts::PI } else { 0. });
        ut.push((farg.add(n), vit.clone()));
    }
    ut
}

// AKVARELL=1 (Sanna 20/12, fyra akvarellbilder i ../referens/akvarell/): en andra uppsättning provbilder där bakgrunden är
// Sannas bilder i stället för de kodritade lagren. akvarell-klipp.py gör filmens bilder ur de fyra: A är hela dalen som den är,
// C/D/E/E2 är lagret med berg och buskar över en persikohimmel och en grön lavyr, med trädet, ormbunken och busken som platta
// kort i 3D (figurerna kan gå bakom dem); B och F är en ren grön lavyr. Inga 3D-träd, ingen 3D-buske, inget ormbunkskit.
//   SCEN_TRAD="x,z,höjd[,x,z,höjd…]"   trädkortens platser (annars 3D-trädens platser och höjder)
//   SCEN_BUSKE="x,z[,höjd]"            buskkortet (bara i C)
//   SCEN_ORM3D="skala"                 ormbunkskortens storlek
//   SCEN_VAGG="vägg,x,z,höjd,speglad,…"  målade ormbunksväggar i stället för ormbunkskorten (akv_kort)
//   SCEN_AKV="dx"                      dalens lager flyttat i sidled (grundvyns px)
// Bilderna görs med AKVARELL=1 scenprov.sh, till ../film/scenprov/akvarell/.
fn akvarell() -> bool { scen().is_some() && std::env::var_os("AKVARELL").is_some() }
/// AKVDINO=1 (med AKVARELL=1, förälderns kö: "make the dinos match the watercolour look … test on scene B first"): hjälten i
/// akvarell, mjuk slät lavyr (farg/dino-akv.py), tunn mörkbrun tusch, ljuset utan band, ingen ljuskant. Bara provbilderna.
fn akv_dino() -> bool { akvarell() && std::env::var_os("AKVDINO").is_some() }
/// tuschfärgen i akvarellstilen (trädens linjer): figurernas kontur, mun och fransar med AKVDINO (Sanna 20/12: "Take 2, rosier")
const AKV_TUSCH: &str = "#4A3628";

/// dalen bakom figurerna i grundvyns px (oändligt långt bort som scen_varld): himmel, äng och lagret med berg och buskar,
/// med speglade kopior åt sidorna så att kameran kan titta åt sidan. Lagrets marklinje ligger på horisonten (rad 648 × 0,96 = 622)
fn akv_lager<'a>(ctx: &FFramesContext<'a, '_>, bm: &str, t: f64) -> Svgr<'a> {
    // SCEN_AKV="dx": lagret flyttat i sidled (grundvyns px), så att varje bild får en hel kopia bakom sig och ingen spegelskarv
    let dx = scen_tal("SCEN_AKV").first().copied().unwrap_or(0.);
    // SCEN_AKVY="dy": lagret (berg, buskar, fallet) sänkt dy px, så att fallet inte klipps i rutans överkant (C, Sanna 20/12)
    let dy = scen_tal("SCEN_AKVY").first().copied().unwrap_or(0.);
    if std::env::var_os("SCEN_LOGG").is_some() { eprintln!("AKV bm {bm}"); }
    let rad = |fil: &str, y: f64, h: f64| -> Svgr<'a> {
        let Some(b) = ctx.get_image(fil) else { return Svgr::empty() };
        let v: Vec<Svgr<'a>> = (-3..=3).map(|k: i32| {
            let x = dx + 1920. * k as f64;
            let bild = fframes::svgr!(<image href={b.href()} x={x} y={y} width="1920" height={h} preserveAspectRatio="none" />);
            if k % 2 == 0 { bild } else { fframes::svgr!(<g transform={format!("translate({:.0} 0) scale(-1 1)", 2. * x + 1920.)}>{bild}</g>) }
        }).collect();
        fframes::svgr!(<g>{v}</g>)
    };
    fframes::svgr!(<g transform={bm.to_string()}>
        <rect x="-9000" y="-4000" width="20000" height="4002" fill="#FEE8D0" />
        <rect x="-9000" y="238" width="20000" height="500" fill="#FEEDD9" />
        {rad("akv-himmel.jpg", 0., 240.)}
        <rect x="-9000" y={SC_HZ - 6.} width="20000" height="6000" fill="#CBDA9A" />
        <rect x="-9000" y={SC_HZ + 400.} width="20000" height="6000" fill="#C7D895" />
        {rad("akv-ang.jpg", SC_HZ - 6., 420.)}
        {rad("akv-lager.png", 192. + dy, 480.)}
        // vattenfallet i lagret, i varje kopia (de udda är speglade som bilden)
        {(-3..=3).map(|k: i32| {
            let x = dx + 1920. * k as f64;
            let (tx, sx) = if k % 2 == 0 { (x, 0.96) } else { (x + 1920., -0.96) };
            fframes::svgr!(<g transform={format!("translate({tx:.1} {:.1}) scale({sx} 0.96)", 192. + dy)}>{fall(t, &FALL_LAGER, (1180., 330., 36.), (1180., 352., 70.), k)}</g>)
        }).collect::<Vec<_>>()}
    </g>)
}

/// vattenfallets kanter i bildens px: (y, vänster, höger)
const FALL_LAGER: [(f64, f64, f64); 9] = [(104., 1215., 1233.), (135., 1207., 1224.), (165., 1195., 1218.), (195., 1193., 1211.), (225., 1183., 1203.), (255., 1171., 1209.), (285., 1167., 1206.), (310., 1160., 1204.), (334., 1150., 1212.)];
const FALL_DALEN: [(f64, f64, f64); 7] = [(440., 875., 892.), (475., 883., 894.), (505., 880., 899.), (535., 886., 906.), (565., 887., 912.), (595., 892., 921.), (628., 888., 940.)];

/// vattenfallet rör sig (Sanna 20/12: "also need to animate the waterfall"): ljusa strimmor som rinner nedåt innanför fallets
/// kanter, skum som bubblar vid foten och ringar som glider ut i dammen; allt i bildens px, lugnt och mjukt
fn fall<'a>(t: f64, kant: &[(f64, f64, f64)], skum: (f64, f64, f64), damm: (f64, f64, f64), fro: i32) -> Svgr<'a> {
    let n = kant.len();
    let mut d = format!("M{} {}", kant[0].1, kant[0].0);
    for p in kant { d += &format!("L{} {}", p.1, p.0); }
    for p in kant.iter().rev() { d += &format!("L{} {}", p.2, p.0); }
    d += "Z";
    let id = format!("fall-{}-{}", n, fro + 3);
    let topp = kant[0].0; let botten = kant[n - 1].0;
    // strimmorna följer fallets mitt med en liten förskjutning var, och rinner nedåt (dashoffset)
    let strimmor: Vec<Svgr<'a>> = (0..6).map(|i| {
        let f = (i as f64 + 0.5) / 6.;
        let mut sd = String::new();
        for (j, p) in kant.iter().enumerate() { let x = p.1 + (p.2 - p.1) * f; sd += &format!("{}{x:.1} {:.1}", if j == 0 { "M" } else { "L" }, p.0); }
        let fart = 70. + 25. * slump(i as u32, 31) as f64;
        let streck = format!("{:.0} {:.0}", 10. + 14. * slump(i as u32, 32) as f64, 16. + 20. * slump(i as u32, 33) as f64);
        fframes::svgr!(<path d={sd} fill="none" stroke="#FFFFFF" stroke-width={1.6 + 1.4 * slump(i as u32, 34) as f64} stroke-linecap="round"
            stroke-dasharray={streck} stroke-dashoffset={format!("{:.1}", -t * fart - 40. * i as f64)} opacity={0.55 + 0.3 * slump(i as u32, 35) as f64} />)
    }).collect();
    // skummet: fem mjuka vita bubblor som växer och krymper i otakt
    let bubblor: Vec<Svgr<'a>> = (0..5).map(|i| {
        let fas = t * (2.2 + 0.5 * i as f64) + i as f64 * 1.7;
        let x = skum.0 + skum.2 * ((i as f64 / 4.) - 0.5) * 1.6;
        let r = skum.2 * (0.16 + 0.06 * fas.sin());
        fframes::svgr!(<ellipse cx={x} cy={skum.1 + 3. * (fas * 0.7).cos()} rx={r * 1.4} ry={r} fill="#FFFFFF" opacity={0.6 + 0.2 * (fas * 1.3).sin()} />)
    }).collect();
    // ringarna i dammen: tre i otakt, var 2,4 s
    let ringar: Vec<Svgr<'a>> = (0..3).map(|i| {
        let u = ((t / 2.4) + i as f64 / 3.).fract();
        fframes::svgr!(<ellipse cx={damm.0} cy={damm.1} rx={damm.2 * (0.25 + 0.75 * u)} ry={damm.2 * 0.16 * (0.25 + 0.75 * u)} fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity={0.7 * (1. - u)} />)
    }).collect();
    let _ = (topp, botten);
    fframes::svgr!(<g>
        <defs><clipPath id={id.clone()}><path d={d.clone()} /></clipPath><filter id={format!("{id}-mjuk")} x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="2.2" /></filter></defs>
        {ringar}
        <g clip-path={format!("url(#{id})")}>{strimmor}</g>
        <g filter={format!("url(#{id}-mjuk)")}>{bubblor}</g>
    </g>)
}

/// det som ritas i rutans px bakom figurerna: A hela dalen, B en ren lavyr, F lavyren med pölen ritad i samma manér
/// (tunn mörk tuschlinje som darrar lite, ljus turkos lavyr som dammen i dalen)
fn akv_bak<'a>(ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
    let hel = |fil: &str| ctx.get_image(fil).map_or(Svgr::empty(), |b| fframes::svgr!(<image href={b.href()} x="0" y="0" width="1920" height="1080" preserveAspectRatio="xMidYMid slice" />));
    const TUSCH: &str = "#4A3628";
    match scen() {
        // A: bilden fyller rutan (slice, 2000 × 1116 → skala 0,968, 8 px utanför i sidled) och fallet läggs i samma skala
        // A byggs av samma lager som C, D, E och E2 (Sanna 20/12: "Yes, rebuild A"), så att berget och fallet är samma i alla bilder;
        // den gamla dalbilden (bild 3) bara med A_BILD3=1 (film/scenprov/akvarell/a-dalen-bild3.png)
        Some("a") if std::env::var_os("A_BILD3").is_none() => Svgr::empty(),
        Some("a") => fframes::svgr!(<g>{hel("akv-dalen-a.jpg")}<g transform="translate(-8 0) scale(0.968)">{fall(t, &FALL_DALEN, (912., 630., 30.), (912., 650., 60.), 9)}</g></g>),
        Some("b") => hel("akv-vask.jpg"),
        Some("f") => {
            let tuva = |x: f64, y: f64, s: f64| fframes::svgr!(<path transform={format!("translate({x} {y}) scale({s})")} d="M0 0C-3 -18 -10 -32 -20 -42M6 0C7 -22 8 -40 6 -58M12 0C16 -16 24 -28 34 -36" stroke={TUSCH} stroke-width={2.6 / s} stroke-linecap="round" fill="none" />);
            const POL: &str = "M362 592C338 506 428 424 556 402C640 388 704 370 806 364C896 359 958 388 1040 381C1162 371 1304 372 1424 424C1522 466 1562 536 1528 604C1502 656 1444 672 1384 708C1302 756 1182 774 1044 763C962 756 902 736 822 747C700 764 556 754 458 706C398 676 374 640 362 592Z";
            // en ring som inte är en perfekt ellips: åtta punkter med ojämn radie, mjukt sammanbundna
            let ring = |cx: f64, cy: f64, rx: f64, ry: f64, fro: u32, farg: &'static str, bredd: f64, o: f64| {
                let p: Vec<(f64, f64)> = (0..8u32).map(|i| { let v = i as f64 * std::f64::consts::FRAC_PI_4 + 0.3; let k = 0.9 + 0.2 * slump(i, fro) as f64; (cx + rx * k * v.cos(), cy + ry * k * v.sin()) }).collect();
                let m = |i: usize| ((p[i].0 + p[(i + 1) % 8].0) / 2., (p[i].1 + p[(i + 1) % 8].1) / 2.);
                let mut d = format!("M{:.1} {:.1}", m(7).0, m(7).1);
                for i in 0..8 { d += &format!("Q{:.1} {:.1} {:.1} {:.1}", p[i].0, p[i].1, m(i).0, m(i).1); }
                fframes::svgr!(<path d={d + "Z"} fill="none" stroke={farg} stroke-width={bredd} opacity={o} />)
            };
            fframes::svgr!(<g>
                <defs>
                    <filter id="akv-darr" x="-0.05" y="-0.05" width="1.1" height="1.1"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="7" /><feDisplacementMap in="SourceGraphic" scale="10" xChannelSelector="R" yChannelSelector="G" /></filter>
                    <filter id="akv-blot" x="-0.1" y="-0.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="9" /></filter>
                    <filter id="akv-blot2" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><feGaussianBlur stdDeviation="16" /></filter>
                    <radialGradient id="akv-vatten" cx="0.62" cy="0.3" r="0.85"><stop offset="0" stop-color="#D6F0EA" /><stop offset="0.5" stop-color="#B2DEDA" /><stop offset="1" stop-color="#7FC4C2" /></radialGradient>
                </defs>
                {hel("akv-vask.jpg")}
                <g filter="url(#akv-darr)">
                    // pölen (Sanna 20/12: "make water pubble a bit more organic"): en ojämn fläck med två grunda vikar och en bula,
                    // lavyren mörkare mot nedre vänstra kanten och lite utanför linjen, tuschlinjen olika tjock med två avbrott
                    <path d={POL} transform="translate(-10 12) scale(1.012)" fill="#B9D48A" opacity="0.7" filter="url(#akv-blot)" />
                    <path d={POL} transform="translate(7 6)" fill="url(#akv-vatten)" />
                    <path d="M400 640C470 716 640 744 820 738" stroke="#5FAFB0" stroke-width="44" stroke-linecap="round" fill="none" opacity="0.4" filter="url(#akv-blot2)" />
                    <path d={POL} fill="none" stroke={TUSCH} stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1050 30 1500 44 3000" />
                    <path d={POL} fill="none" stroke={TUSCH} stroke-width="5.2" stroke-linecap="round" stroke-dasharray="0 1700 620 5000" />
                    <path d={POL} fill="none" stroke={TUSCH} stroke-width="4.4" stroke-linecap="round" stroke-dasharray="0 420 330 5000" />
                    {ring(905., 572., 68., 24., 3, "#FFFFFF", 5., 0.9)}{ring(922., 566., 172., 60., 5, "#FFFFFF", 4.6, 0.7)}{ring(896., 574., 292., 101., 8, "#FFFFFF", 4., 0.45)}
                    <path d="M986 556C980 578 930 590 872 584M1090 548C1086 590 1040 614 990 622M662 536C690 492 780 466 880 462" stroke={TUSCH} stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.5" />
                    <path d="M540 478C660 430 790 410 900 408M960 410C1000 408 1040 408 1070 410" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" fill="none" opacity="0.7" />
                    {tuva(270., 720., 1.9)}{tuva(1590., 470., 1.5)}{tuva(1390., 900., 2.1)}{tuva(560., 290., 1.3)}{tuva(1730., 930., 1.2)}
                    <ellipse cx="1630" cy="760" rx="44" ry="25" fill="#D9D3EA" stroke={TUSCH} stroke-width="3" /><ellipse cx="1702" cy="792" rx="25" ry="14" fill="#CFC8E4" stroke={TUSCH} stroke-width="2.6" />
                    <path d="M300 862C360 822 440 828 490 864C430 886 360 888 300 862Z" fill="#EAC37A" stroke={TUSCH} stroke-width="3" stroke-linejoin="round" /><path d="M306 862C366 854 430 854 484 864" stroke={TUSCH} stroke-width="2.2" fill="none" />
                </g>
            </g>)
        }
        _ => Svgr::empty(),
    }
}

/// trädet, busken och ormbunken som platta kort i 3D, vända mot kameran, bakifrån och fram (som malad_kort, med egna bilder,
/// spegling och en ton per kort): (kort, vit bild till maskerna)
fn akv_kort(farg: &mut Scene) -> Vec<(NodeId, std::sync::Arc<Texture>)> {
    if !akvarell() || !matches!(scen(), Some("c" | "d" | "e" | "e2")) { return vec![] }
    let bild = |b: &[u8]| std::sync::Arc::new(Texture::decode(b).expect("akvarellkort"));
    let delar = [
        (bild(include_bytes!("../modeller/akv-trad.png")), bild(include_bytes!("../modeller/akv-trad-vit.png"))),
        (bild(include_bytes!("../modeller/akv-buske.png")), bild(include_bytes!("../modeller/akv-buske-vit.png"))),
        (bild(include_bytes!("../modeller/akv-orm.png")), bild(include_bytes!("../modeller/akv-orm-vit.png"))),
        (bild(include_bytes!("../modeller/akv-ormfalt.png")), bild(include_bytes!("../modeller/akv-ormfalt-vit.png"))),
        (bild(include_bytes!("../modeller/akv-djungel.png")), bild(include_bytes!("../modeller/akv-djungel-vit.png"))),
        (bild(include_bytes!("../modeller/akv-ormfalt-slut.png")), bild(include_bytes!("../modeller/akv-ormfalt-slut-vit.png"))),
        (bild(include_bytes!("../modeller/akv-kulle.png")), bild(include_bytes!("../modeller/akv-kulle-vit.png"))),
        (bild(include_bytes!("../modeller/akv-kullar.png")), bild(include_bytes!("../modeller/akv-kullar-vit.png"))),
        (bild(include_bytes!("../modeller/akv-pol.png")), bild(include_bytes!("../modeller/akv-pol-vit.png"))),
        // ormbunksväggarna i stort format (Sanna: "Yes, try the walls"): 7 = ljusgrön (bild 8), 8 = gulgrön (bild 10), 9 = mörk bakre (bild 9)
        (bild(include_bytes!("../modeller/akv-vagg8.png")), bild(include_bytes!("../modeller/akv-vagg8-vit.png"))),
        (bild(include_bytes!("../modeller/akv-vagg10.png")), bild(include_bytes!("../modeller/akv-vagg10-vit.png"))),
        (bild(include_bytes!("../modeller/akv-vagg9.png")), bild(include_bytes!("../modeller/akv-vagg9-vit.png"))),
    ];
    // (del, x, z, höjd i m, speglad, ton)
    let mut plats: Vec<(usize, f32, f32, f32, bool, f32)> = vec![];
    let trad = scen_tal("SCEN_TRAD");
    if trad.len() >= 3 { for (i, t) in trad.chunks_exact(3).enumerate() { plats.push((0, t[0] as f32, t[1] as f32, t[2] as f32, i % 2 == 1, 1.)); } }
    else { for (i, s) in SAKER.iter().filter(|s| s.del.is_empty()).enumerate() { plats.push((0, s.x, sak_z(s), 6.9 * s.skala, i % 2 == 1, 1.)); } }
    if scen() == Some("c") {
        let b = scen_tal("SCEN_BUSKE");
        if b.len() >= 2 { plats.push((1, b[0] as f32, b[1] as f32, b.get(2).copied().unwrap_or(1.5) as f32, false, 1.)); }
    }
    // SCEN_VAGG="vägg,x,z,höjd,speglad, …": Sannas målade ormbunksväggar (0 = ormbunksfältet, 1 = djungelkanten som slutar åt höger, 2 = en ensam ormbunke, 3 = fältets ände som sjunker mot marken, 4 = kullen, 5 = två kullar längre bort, 6 = pölen från F, platt på marken (höjd = djup i m), 7/8/9 = de stora ormbunksväggarna (ljus, gulgrön, mörk bakre); negativt värde = lite mörkare, för en bakre rad)
    // som breda kort, z är kortets mitt; då ritas inga enskilda ormbunkskort
    let vagg = scen_tal("SCEN_VAGG");
    // en ensam ormbunke (bild 1) i samma storlek står framför fältets ände, som annars är rakt avklippt; speglad 2 eller 3 = mörkare rad
    for v in vagg.chunks_exact(5) {
        let (d, ton) = match v[0].abs() as usize { 0 => (3, 1.), 1 => (4, 1.), 3 => (5, 1.), 4 => (6, 1.), 5 => (7, 1.), 6 => (8, 1.), 7 => (9, 1.), 8 => (10, 1.), 9 => (11, 1.), _ => (2, 1.) };
        let ton = if v[0] < 0. || v[4] > 1.5 { 0.9 } else { ton };
        // för pölen är femte talet lutningen i grader mot kameran (kameran står lågt, så en helt platt pöl blir ett streck)
        let ton = if d == 8 { -(v[4] as f32) } else { ton };
        plats.push((d, v[1] as f32, v[2] as f32, v[3] as f32, d != 8 && v[4] as i32 % 2 == 1, ton));
    }
    let k = scen_tal("SCEN_ORM3D").first().copied().unwrap_or(1.) as f32;
    let plan = if vagg.is_empty() { orm_plan() } else { vec![] };
    let (x0, x1) = plan.iter().fold((f32::MAX, f32::MIN), |(a, b), p| (a.min(p.1), b.max(p.1)));
    for (i, (fil, x, z, _, sk)) in plan.into_iter().enumerate() {
        let h = if fil.contains("liten") { 0.6 } else if fil.contains("mellan") { 1.2 } else { 2.0 };
        // de bortre raderna lite mörkare, så att väggen får djup
        plats.push((2, x, z, h * sk * k, slump(i as u32, 7) > 0.5, 1. - 0.2 * ((x - x0) / (x1 - x0).max(0.01))));
    }
    plats.sort_by(|a, b| b.1.total_cmp(&a.1));
    let mut ut = vec![];
    for (d, x, z, h, spegel, ton) in plats {
        let (tex, vit) = &delar[d];
        let w = h * tex.width as f32 / tex.height as f32;
        let (ton, lut) = if d == 8 { (1., -ton) } else { (ton, 0.) };
        let mut mat = Material::unlit(Rgb(vec3(ton, ton, ton))).transparent().side(Side::Double); mat.map = Some(tex.clone()); mat.depth_write = true;
        let platt = d == 8;
        let mut n = Node::mesh(if platt { Geometry::plane(w, h) } else { Geometry::plane(w, h).translate(0., h / 2., 0.) }, mat);
        if let Some(m) = n.mesh_mut() { m.cast_shadow = false; m.receive_shadow = false; }
        n.position = vec3(x, if platt { 0.004 + h / 2. * lut.to_radians().sin() } else { 0. }, z);
        // pölen ligger på marken: bildens bredd i sidled (z), höjden bort från kameran (x), framsidan uppåt
        n.rotation = if platt { Quat::from_rotation_y(-std::f32::consts::FRAC_PI_2) * Quat::from_rotation_x(-std::f32::consts::FRAC_PI_2 + lut.to_radians()) } else { Quat::from_rotation_y(-std::f32::consts::FRAC_PI_2) };
        if spegel { n.scale = vec3(-1., 1., 1.); }
        ut.push((farg.add(n), vit.clone()));
    }
    ut
}

/// ljuset i akvarellbilderna (Sanna 20/12: "add nice light effect to sky a bit haze and fireflies"): ett varmt sken uppe till
/// höger, ett tunt dis över horisonten och tolv små eldflugor som svävar och glöder i otakt över ängen; i skärmens px, ovanpå allt
/// bak = true: himlens färg och diset bakom figurerna (annars blir figurerna mjölkiga); false: solskenet och eldflugorna framför
pub(crate) fn akv_luft<'a>(t: f64, bak: bool) -> Svgr<'a> {
    let flugor: Vec<Svgr<'a>> = (0..12u32).map(|i| {
        let (s1, s2, s3) = (slump(i, 41) as f64, slump(i, 42) as f64, slump(i, 43) as f64);
        let x = 120. + 1680. * s1 + 40. * (t * (0.23 + 0.1 * s2) + 6. * s3).sin();
        let y = 470. + 420. * s2 + 26. * (t * (0.31 + 0.1 * s3) + 6. * s1).cos() - 8. * (t * 0.7 + i as f64).sin();
        let glod = (0.5 + 0.5 * (t * (0.9 + 0.6 * s3) + 7. * s2).sin()).powf(1.6);
        fframes::svgr!(<g opacity={format!("{:.3}", 0.25 + 0.75 * glod)}>
            <circle cx={x} cy={y} r="16" fill="url(#luft-fluga)" />
            <circle cx={x} cy={y} r="2.6" fill="#FFFBE0" />
        </g>)
    }).collect();
    // diset (Sanna 20/12: "make haze more dreamy close to ground"): mjuka slöjor som ligger lågt över ängen och glider sakta
    let _slojor: Vec<Svgr<'a>> = (0..5u32).map(|i| {
        let (s1, s2) = (slump(i, 51) as f64, slump(i, 52) as f64);
        let x = -200. + 2300. * ((s1 + t * (0.006 + 0.004 * s2)) % 1.);
        fframes::svgr!(<ellipse cx={x} cy={620. + 150. * s2} rx={520. + 300. * s1} ry={70. + 40. * s2} fill="url(#luft-slöja)" />)
    }).collect();
    fframes::svgr!(<g style="pointer-events:none">
        <defs>
            <radialGradient id="luft-slöja"><stop offset="0" stop-color="#FFF6EC" stop-opacity="0.5" /><stop offset="0.6" stop-color="#FFF1E4" stop-opacity="0.2" /><stop offset="1" stop-color="#FFF1E4" stop-opacity="0" /></radialGradient>
            <linearGradient id="luft-topp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB27A" stop-opacity="0.55" /><stop offset="0.6" stop-color="#FFC690" stop-opacity="0.2" /><stop offset="1" stop-color="#FFC690" stop-opacity="0" /></linearGradient>
            <radialGradient id="luft-sol" cx="0.78" cy="0.02" r="0.62"><stop offset="0" stop-color="#FFF6DC" stop-opacity="0.75" /><stop offset="0.45" stop-color="#FFE9C4" stop-opacity="0.28" /><stop offset="1" stop-color="#FFE9C4" stop-opacity="0" /></radialGradient>
            <linearGradient id="luft-dis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4E6" stop-opacity="0" /><stop offset="0.45" stop-color="#FFF4E6" stop-opacity="0.28" /><stop offset="1" stop-color="#FFF4E6" stop-opacity="0" /></linearGradient>
            <radialGradient id="luft-fluga"><stop offset="0" stop-color="#FFF3A6" stop-opacity="0.9" /><stop offset="0.35" stop-color="#FFE27A" stop-opacity="0.35" /><stop offset="1" stop-color="#FFE27A" stop-opacity="0" /></radialGradient>
        </defs>
        {if bak { fframes::svgr!(<g>
        // himlen orangare upptill (Sanna 20/12: "make sky top more orange")
        <rect width="1920" height="340" fill="url(#luft-topp)" />
        // diset borttaget (Sanna 20/12: "remove haze")
        </g>) } else { fframes::svgr!(<g>
        <rect width="1920" height="1080" fill="url(#luft-sol)" style="mix-blend-mode:screen" />
        {flugor}</g>) }}
    </g>)
}
