//! Kartan och Gissa flaggan (format/kritans-resa-kartan.md), 2026-12-30: ett klipp per land och inslag.
//!   Kartan: hela världskartan → kritan ritar landet med gul krita → flaggan poppar upp, färgerna sägs en i taget →
//!           flaggan sätter sig på landet → hela kartan igen.
//!   Gissa flaggan: kritan ritar flaggan men lämnar ett fält tomt → tre färgklickar → gisspaus → kritan tar rätt färg och fyller.
//! Ingen musik i klippen (mellanrummets spår läggs på en gång). Kritan, linjerna, vaxfiltret, papperet och line boil är
//! som i ../../gissa-ljudet-v2/fframes. Landets kontur: data/<land>.json (prep.py). Rösten: rost/<land>/ (rost-<land>.txt);
//! en replik som inte är inspelad får en textremsa och en uppskattad längd.
use fframes::{AudioMap, AudioTimestamp::*, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video};
use std::f32::consts::PI;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..");
const HAR: &str = "produktion/youtube/mix/lander-mix/karta";
const KARTA: &str = "produktion/youtube/mix/lander-mix/karta/data/varldskarta-lander.jpg"; // 4096 × 2048: introts karta med Kuba inlagd (prep.py)
const FONT: &str = "avsnitt/109-vad-gor-algen/fframes/media/fredoka-600.ttf";

const UT: (f32, f32) = (1760., -40.); // strax utanför bild uppe till höger: härifrån kommer kritan, och hit flyger den
const LINJE: &str = "#6B3F1D"; // den mörka kritlinjen
const GUL: &str = "#F7C531"; // resans gula krita: pekar ut landet och färgen som sägs
const PAPPER: &str = "#FBF7EE";
const VIT: &str = "#FFFFFF";
const TOMT: f32 = 0.12;
const PAUS: f32 = 4.0; // gisspausen, aldrig kortare
const TONA: f32 = 0.5;

// ---------- Kartan ----------
/// hela kartan: höjden fyller bilden, 120 px hav klipps på var sida. [skala, x, y]
const VID: [f32; 3] = [1080. / 2048., -120., 0.];
const LAND_MAX: (f32, f32) = (500., 470.); // landets största bredd och höjd i det närmare utsnittet
const ZOOM: f32 = 4.; // närmare än så blir kartbilden suddig (Polen är 76 px brett på kartan)
const LAND_MITT: (f32, f32) = (620., 560.); // landets mitt i det närmare utsnittet
const FLAGGA_K: (f32, f32, f32) = (1370., 500., 400.); // den stora flaggan bredvid landet: mitt x, y och höjd
// ligger landet nära kartans högerkant (Australien) byter land och flagga sida, så att kartan räcker ut till bildens kant
const FLAGGA_LITEN: (f32, f32) = (120., 86.); // flaggans höjd på landet: närmare utsnittet, hela kartan

// ---------- Gissa flaggan ----------
const FLAGGA_G: (f32, f32, f32) = (960., 440., 460.);
const KLICK: ([f32; 3], f32, f32) = ([660., 960., 1260.], 900., 78.); // färgklickarnas x, y och radie
const VANTA: (f32, f32) = (1560., 360.); // kritan väntar till höger om flaggan

fn clamp(x: f32) -> f32 { x.clamp(0., 1.) }
fn lerp(a: f32, b: f32, k: f32) -> f32 { a + (b - a) * k }
fn del((a, b): (f32, f32), t: f32) -> f32 { if b <= a { if t >= a { 1. } else { 0. } } else { clamp((t - a) / (b - a)) } }
/// jämn fart med mjuk start och mjukt slut (fyllningens drag)
fn jamn(k: f32) -> f32 { let r = 0.12; let v = 1. / (1. - r); if k < r { v * k * k / (2. * r) } else if k > 1. - r { 1. - v * (1. - k).powi(2) / (2. * r) } else { v * (k - r / 2.) } }
fn in_ut(k: f32) -> f32 { if k < 0.5 { 2. * k * k } else { 1. - (-2. * k + 2.).powi(2) / 2. } }
/// poppar upp med en liten studs: 0 → 1
fn fjader(q: f32) -> f32 { if q <= 0. { 0. } else { 1. - (-q * 9.).exp() * (q * 20.).cos() } }
fn puls(a: f32, langd: f32, t: f32) -> f32 { (PI * del((a, a + langd), t)).sin() }

// ---------- länderna ----------
/// ett fält i flaggan: banan i flaggans enheter (höjden är 100). liten: stjärnor och kors, som får den gula konturen runt sig i stället för på sig
struct Falt { d: String, farg: &'static str, liten: bool }
/// kritan fyller fälten med ett drag: banan och dragets bredd i flaggans enheter, och hur länge det tar
struct Fyll { falt: Vec<usize>, linje: String, bredd: f32, sek: f32 }
/// b: flaggans bredd (höjden 100). falt: målas i ordning. ord: fälten som lyser för varje färgord Malin säger.
/// hjul: (x, y, radie, färg). fattas: fältet barnet gissar. klickar: de tre färgerna att välja på.
/// Gissa flaggan: kontur = linjerna inne i flaggan som kritan ritar efter ytterkanten, forst = det kritan fyller före frågan,
/// svar = fältet som fattas, streck = den streckade ramen i det tomma fältet, extra = orden som lyser i den extra repliken (flagga-6).
/// Vita fält som målas efter det som fattas (stjärnorna) syns först när färgen kommer.
struct Land { b: f32, falt: Vec<Falt>, ord: Vec<Vec<usize>>, hjul: Option<(f32, f32, f32, &'static str)>, fattas: usize, klickar: [&'static str; 3],
    kontur: String, forst: Vec<Fyll>, svar: Fyll, streck: String, extra: Option<usize> }

fn poly(p: &[(f32, f32)]) -> String { format!("M{}Z", p.iter().map(|q| format!("{:.2} {:.2}", q.0, q.1)).collect::<Vec<_>>().join("L")) }
fn rekt(r: [f32; 4]) -> String { poly(&[(r[0], r[1]), (r[0] + r[2], r[1]), (r[0] + r[2], r[1] + r[3]), (r[0], r[1] + r[3])]) }
/// stjärna med en udd rakt upp: n uddar, ytterradie och innerradie
fn stjarna(cx: f32, cy: f32, ry: f32, ri: f32, n: usize) -> String {
    poly(&(0..2 * n).map(|i| { let (v, r) = (PI * i as f32 / n as f32 - PI / 2., if i % 2 == 0 { ry } else { ri }); (cx + r * v.cos(), cy + r * v.sin()) }).collect::<Vec<_>>())
}
/// kritan fyller en rektangel med n drag fram och tillbaka
fn zick(falt: usize, r: [f32; 4], n: usize, sek: f32) -> Fyll {
    let rh = r[3] / n as f32;
    let linje = (0..n).map(|i| { let (y, (a, b)) = (r[1] + rh * (i as f32 + 0.5), (r[0] + rh / 2., r[0] + r[2] - rh / 2.)); let (a, b) = if i % 2 == 0 { (a, b) } else { (b, a) };
        format!("{}{a:.1} {y:.1}L{b:.1} {y:.1}", if i == 0 { "M" } else { "L" }) }).collect();
    Fyll { falt: vec![falt], linje, bredd: rh * 1.35, sek }
}

/// Flaggorna efter de riktiga måtten. Kontrollera mot landets egna mått om något ändras.
fn land(n: &str) -> Land {
    let f = |d: String, farg| Falt { d, farg, liten: false };
    let liten = |d: String, farg| Falt { d, farg, liten: true };
    let rander = |b: f32, farger: &[&'static str]| -> Vec<Falt> { let h = 100. / farger.len() as f32; farger.iter().enumerate().map(|(i, c)| f(rekt([0., h * i as f32, b, h]), *c)).collect() };
    let (gul, gron, bla) = ("#F7C531", "#2E9E4F", "#2F6FD0");   // färgklickarna som inte finns i flaggan
    match n {
        // 2:3, tre lika ränder, hjulet tre fjärdedelar av den vita randens höjd, 24 ekrar
        "indien" => Land { b: 150., falt: rander(150., &["#FF9933", VIT, "#138808"]), ord: vec![vec![0], vec![1], vec![2]], hjul: Some((75., 50., 12.5, "#1A237E")),
            fattas: 2, klickar: ["#9B6BD1", "#F29BBE", "#138808"], kontur: "M0 33.33L150 33.33M0 66.67L150 66.67".into(),
            forst: vec![zick(0, [0., 0., 150., 100. / 3.], 3, 1.8)], svar: zick(2, [0., 200. / 3., 150., 100. / 3.], 3, 2.0),
            streck: rekt([3.5, 200. / 3. + 3.5, 143., 100. / 3. - 7.]), extra: None },
        // 5:8, två lika ränder: vit över röd
        "polen" => Land { b: 160., falt: rander(160., &[VIT, "#DC143C"]), ord: vec![vec![0], vec![1]], hjul: None,
            fattas: 1, klickar: ["#DC143C", bla, gul], kontur: "M0 50L160 50".into(),
            forst: vec![], svar: zick(1, [0., 50., 160., 50.], 3, 2.0), streck: rekt([3.5, 53.5, 153., 43.]), extra: None },
        // 1:2, fem lika ränder (blå, vit, blå, vit, blå), liksidig röd trekant vid stången, vit femuddig stjärna i trekantens mitt
        // med en udd uppåt, inskriven i en cirkel med en tredjedel av flaggans höjd som diameter
        "kuba" => {
            let (bla, rod) = ("#002A8F", "#CF142B");
            let kant = |y: f32| 86.6 * (1. - (y - 50.).abs() / 50.);   // trekantens kant vid höjden y
            let mut falt: Vec<Falt> = (0..5).map(|i| { let (y0, y1) = (20. * i as f32, 20. * (i + 1) as f32);
                let mut p = vec![(kant(y0), y0), (200., y0), (200., y1), (kant(y1), y1)]; if i == 2 { p.push((86.6, 50.)); }
                f(poly(&p), if i % 2 == 0 { bla } else { VIT }) }).collect();
            falt.push(f(poly(&[(0., 0.), (86.6, 50.), (0., 100.)]), rod));
            falt.push(liten(stjarna(28.87, 50., 16.67, 16.67 * 0.382, 5), VIT));
            Land { b: 200., falt, ord: vec![vec![0, 2, 4], vec![1, 3, 6], vec![5]], hjul: None, fattas: 5, klickar: [gron, rod, gul],
                kontur: "M0 0L86.6 50L0 100M34.64 20L200 20M69.28 40L200 40M69.28 60L200 60M34.64 80L200 80".into(),
                forst: vec![Fyll { falt: vec![0, 2, 4], linje: "M16 10L190 10M190 50L88 50M16 90L190 90".into(), bredd: 27., sek: 2.6 }],
                svar: Fyll { falt: vec![5], linje: "M5 12L12 12L44 31L5 31L5 50L76 50L44 69L5 69L5 88L12 88".into(), bredd: 25.6, sek: 2.0 },
                streck: poly(&[(3.5, 6.06), (79.6, 50.), (3.5, 93.94)]), extra: None }
        }
        // 1:2. Hörnflaggan i övre vänstra fjärdedelen (måtten nedan i 60 × 30: vita snedkors 6, röda 2 och förskjutna, vitt kors 10, rött 6).
        // Den stora sjuuddiga stjärnan mitt under hörnflaggan, ytterdiameter 3/10 av höjden. Södra korset till höger: fyra sjuuddiga
        // (1/7 av höjden) och en femuddig (1/12). Innerdiametern är 4/9 av den yttre.
        // Det blå är lite ljusare än flaggans egna (#012169), som blir nästan svart som färgklick.
        "australien" => {
            let (bla, rod) = ("#17338C", "#E4002B");
            let u = |p: &[(f32, f32)]| poly(&p.iter().map(|q| (q.0 * 5. / 3., q.1 * 5. / 3.)).collect::<Vec<_>>());
            let mut falt = vec![f(rekt([0., 0., 200., 100.]), bla),
                f(u(&[(0., 0.), (6.708, 0.), (60., 26.646), (60., 30.), (53.292, 30.), (0., 3.354)]), VIT),
                f(u(&[(60., 0.), (53.292, 0.), (0., 26.646), (0., 30.), (6.708, 30.), (60., 3.354)]), VIT),
                f(u(&[(0., 0.), (30., 15.), (25.528, 15.), (0., 2.236)]), rod),
                f(u(&[(30., 15.), (60., 30.), (60., 27.764), (34.472, 15.)]), rod),
                f(u(&[(60., 0.), (30., 15.), (30., 12.764), (55.528, 0.)]), rod),
                f(u(&[(0., 30.), (30., 15.), (30., 17.236), (4.472, 30.)]), rod),
                f(u(&[(25., 0.), (35., 0.), (35., 10.), (60., 10.), (60., 20.), (35., 20.), (35., 30.), (25., 30.), (25., 20.), (0., 20.), (0., 10.), (25., 10.)]), VIT),
                liten(u(&[(27., 0.), (33., 0.), (33., 12.), (60., 12.), (60., 18.), (33., 18.), (33., 30.), (27., 30.), (27., 18.), (0., 18.), (0., 12.), (27., 12.)]), rod)];
            for (x, y, r, n) in [(50., 75., 15., 7), (150., 83.33, 7.143, 7), (125., 43.75, 7.143, 7), (150., 16.67, 7.143, 7), (172.22, 37.08, 7.143, 7), (160., 54.17, 4.167, 5)] {
                falt.push(liten(stjarna(x, y, r, r * 4. / 9., n), VIT));
            }
            Land { b: 200., falt, ord: vec![vec![0], (9..15).collect(), vec![8]], hjul: None, fattas: 0, klickar: [bla, gul, gron], kontur: String::new(),
                // det röda i hörnflaggan: kritan drar korset och de två snedstrecken
                forst: vec![Fyll { falt: vec![3, 4, 5, 6, 8], linje: "M3 25L97 25M50 3L50 47M5 2.5L95 47.5M95 2.5L5 47.5".into(), bredd: 13.5, sek: 2.6 }],
                svar: zick(0, [0., 0., 200., 100.], 3, 2.8),
                streck: poly(&[(103.5, 3.5), (196.5, 3.5), (196.5, 96.5), (3.5, 96.5), (3.5, 53.5), (103.5, 53.5)]), extra: Some(1) }
        }
        _ => panic!("okänt land {n}: lägg till flaggan i land() och konturen i prep.py"),
    }
}

/// vaxkritans korn och ojämna kant. ruta: [x, y, bredd, höjd] i bildens px, annars 15 % runt det som ritas
fn vax<'a>(id: &'static str, ruta: Option<[f32; 4]>) -> Svgr<'a> {
    let (enhet, r) = match ruta { Some(r) => ("userSpaceOnUse", r.map(|v| format!("{v:.1}"))), None => ("objectBoundingBox", ["-15%", "-15%", "130%", "130%"].map(String::from)) };
    let [x, y, b, h] = r;
    fframes::svgr!(<filter id={id} filterUnits={enhet} x={x} y={y} width={b} height={h}>
        <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="3" result="korn" />
        <feTurbulence type="fractalNoise" baseFrequency="0.035 0.55" numOctaves="2" seed="8" result="strak" />
        <feComposite in="korn" in2="strak" operator="arithmetic" k2="0.55" k3="0.45" result="mix" />
        <feColorMatrix in="mix" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -7 0 0 0 4.5" result="tand" />
        <feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll" />
        <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="5" result="kant" />
        <feDisplacementMap in="fyll" in2="kant" scale="5" xChannelSelector="R" yChannelSelector="G" />
    </filter>)
}

/// hjulets ekrar och nav, i flaggans enheter (ringen ritas för sig)
fn ekrar<'a>(land: &Land) -> Svgr<'a> {
    let Some((x, y, r, farg)) = land.hjul else { return Svgr::empty() };
    let d: String = (0..24).map(|n| { let v = 2. * PI * n as f32 / 24.; format!("M{x} {y}L{:.2} {:.2}", x + r * v.cos(), y + r * v.sin()) }).collect();
    fframes::svgr!(<g><path d={d} fill="none" stroke={farg} stroke-width="0.5" /><circle cx={x} cy={y} r={r * 0.17} fill={farg} /></g>)
}

/// flaggan som klistermärke, i flaggans enheter (höjden 100, hörnet uppe till vänster i origo): mjuk skugga, vit kant,
/// fälten, svagt kritkorn och den gula kritkonturen runt fälten vars färg sägs (lyser: ordet och styrkan).
/// hojd: höjden i bild, för den vita kanten (3 px + 1 %)
fn dekal<'a>(land: &Land, hojd: f32, lyser: Option<(usize, f32)>) -> Svgr<'a> {
    let (b, k) = (land.b, hojd / 100.);
    let kant = (3. + 0.01 * hojd) / k;
    let (tanda, s) = lyser.map(|(w, s)| (land.ord[w].as_slice(), s)).unwrap_or((&[], 0.));
    let gul = |d: &str, bredd: f32| fframes::svgr!(<path d={d.to_string()} fill="none" stroke={GUL} stroke-width={bredd} stroke-linejoin="round" opacity={s} />);
    let mut falt: Vec<Svgr<'a>> = vec![];
    for (i, f) in land.falt.iter().enumerate() {
        if f.liten && tanda.contains(&i) { falt.push(gul(&f.d, 5.)); }
        falt.push(fframes::svgr!(<path d={f.d.clone()} fill={f.farg} stroke={f.farg} stroke-width="0.25" />));   // den tunna linjen täcker skarvarna
    }
    let over: Vec<Svgr<'a>> = tanda.iter().filter(|i| !land.falt[**i].liten).map(|i| gul(&land.falt[*i].d, 3.)).collect();
    let ring = land.hjul.map_or(Svgr::empty(), |(x, y, r, farg)| fframes::svgr!(<circle cx={x} cy={y} r={r - 0.7} fill="none" stroke={farg} stroke-width="1.4" />));
    fframes::svgr!(<g>
        <rect x={1.2 / k} y={5. / k} width={b} height="100" rx={kant} fill="rgba(70,45,20,0.28)" filter="url(#skugga)" />
        <rect x={-kant} y={-kant} width={b + 2. * kant} height={100. + 2. * kant} rx={kant * 1.3} fill="#fff" />
        {falt}{ring}{ekrar(land)}
        <rect width={b} height="100" filter="url(#kornf)" opacity="0.45" />
        {over}
    </g>)
}

// ---------- ett streck: polylinje som kan ritas fram till en andel (ur gissa-ljudet-v2) ----------
/// lyft[i]: kritan är lyft på väg till punkt i (nytt M i banan): inget streck, och den går dit tre gånger så fort
struct Linje { p: Vec<(f32, f32)>, s: Vec<f32>, lyft: Vec<bool> }
impl Linje {
    /// c: [skala, x, y], om banan står i andra enheter än den ska ritas i
    fn las(d: &str, c: [f32; 3]) -> Self {
        let mut tok: Vec<String> = vec![];
        let mut cur = String::new();
        for c in d.chars() {
            if c.is_ascii_alphabetic() || c == ' ' || c == ',' || (c == '-' && !cur.is_empty()) {
                if !cur.is_empty() { tok.push(std::mem::take(&mut cur)); }
                if c.is_ascii_alphabetic() { tok.push(c.to_string()); } else if c == '-' { cur.push(c); }
            } else { cur.push(c); }
        }
        if !cur.is_empty() { tok.push(cur); }
        let (mut p, mut i, mut cmd, mut start) = (vec![], 0, 'M', (0., 0.));
        let mut nya = vec![];   // var nya drag börjar
        let num = |i: &mut usize| -> f32 { *i += 1; tok.get(*i - 1).and_then(|x| x.parse().ok()).unwrap_or(0.) };
        while i < tok.len() {
            if tok[i].chars().next().is_some_and(|c| c.is_ascii_alphabetic()) { cmd = tok[i].chars().next().unwrap(); i += 1; }
            match cmd {
                'M' | 'L' => { let q = pa(c, (num(&mut i), num(&mut i))); if cmd == 'M' { start = q; cmd = 'L'; nya.push(p.len()); } p.push(q); }
                'Z' | 'z' => p.push(start),
                _ => i += 1,
            }
        }
        let mut s = vec![0.];
        let lyft: Vec<bool> = (0..p.len()).map(|i| i > 0 && nya.contains(&i)).collect();
        for (i, w) in p.windows(2).enumerate() { s.push(s.last().unwrap() + (w[1].0 - w[0].0).hypot(w[1].1 - w[0].1) * if lyft[i + 1] { 0.33 } else { 1. }); }
        Self { p, s, lyft }
    }
    fn langd(&self) -> f32 { *self.s.last().unwrap_or(&0.) }
    fn punkt(&self, k: f32) -> (f32, f32) {
        if self.p.len() < 2 { return self.p.first().copied().unwrap_or((0., 0.)); }
        let l = clamp(k) * self.langd();
        let i = self.s.partition_point(|&x| x < l).clamp(1, self.p.len() - 1);
        let u = if self.s[i] > self.s[i - 1] { (l - self.s[i - 1]) / (self.s[i] - self.s[i - 1]) } else { 1. };
        let bage = if self.lyft[i] { 0.18 * (self.p[i].0 - self.p[i - 1].0).hypot(self.p[i].1 - self.p[i - 1].1) * (PI * u).sin() } else { 0. };   // lyft: i en liten båge
        (lerp(self.p[i - 1].0, self.p[i].0, u), lerp(self.p[i - 1].1, self.p[i].1, u) - bage)
    }
    fn fram_till(&self, k: f32) -> String {
        let l = clamp(k) * self.langd();
        let mut d = format!("M{:.1} {:.1}", self.p[0].0, self.p[0].1);
        for i in 1..self.p.len() {
            if self.s[i] >= l { if !self.lyft[i] { let q = self.punkt(k); d += &format!("L{:.1} {:.1}", q.0, q.1); } break; }
            d += &format!("{}{:.1} {:.1}", if self.lyft[i] { "M" } else { "L" }, self.p[i].0, self.p[i].1);
        }
        d
    }
}

/// kritans väg, ett steg i taget: glider mellan två punkter (med en båge), ritar en linje (jämn fart för fyllningar;
/// [skala, x, y] för linjer i kartans px), eller väntar och svajar
enum Steg { Glid((f32, f32), (f32, f32), f32), Rita(usize, bool, [f32; 3]), Vanta((f32, f32)) }
const SKARM: [f32; 3] = [1., 0., 0.];
fn pa(c: [f32; 3], p: (f32, f32)) -> (f32, f32) { (c[1] + c[0] * p.0, c[2] + c[0] * p.1) }

/// en ljudbit: länkens namn i mediamappen, start, slut (None = filen ut), volym
struct Ljud { fil: String, t0: f32, t1: Option<f32>, vol: f32 }
#[derive(Default)]
struct Spar { ljud: Vec<Ljud>, filer: Vec<(String, String)>, remsor: Vec<(f32, f32, String)>, texter: Vec<(String, String)>, mapp: String, slag: &'static str }
impl Spar {
    /// Malins replik nr n vid t0: ljudet om det är inspelat, annars en textremsa. Ger längden.
    fn sag(&mut self, n: usize, t0: f32) -> f32 {
        let namn = format!("{}-{n}", self.slag);
        let fil = format!("{}/{namn}.m4a", self.mapp);
        if finns(&fil) { let d = probe(&fil); self.lagg(&fil, t0, None, 1.); return d; }
        let text = self.texter.iter().find(|x| x.0 == namn).map(|x| x.1.clone()).unwrap_or_else(|| panic!("{namn} saknas i rost-<land>.txt"));
        let d = 0.5 + 0.065 * text.chars().count() as f32;
        self.remsor.push((t0, d, text));
        d
    }
    fn fx(&mut self, namn: &str, t0: f32, langd: Option<f32>, vol: f32) { self.lagg(&format!("assets/ljud/effekter/{namn}/{namn}-1.m4a"), t0, langd, vol); }
    fn lagg(&mut self, fil: &str, t0: f32, langd: Option<f32>, vol: f32) {
        if !finns(fil) { eprintln!("ljudet saknas, hoppas över: {fil}"); return; }
        self.filer.push((lank(fil), fil.to_string()));
        self.ljud.push(Ljud { fil: lank(fil), t0, t1: langd.map(|l| t0 + l), vol });
    }
}
fn probe(fil: &str) -> f32 {
    let o = std::process::Command::new("ffprobe").args(["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", &format!("{ROT}/{fil}")]).output().expect("ffprobe");
    String::from_utf8_lossy(&o.stdout).trim().parse().unwrap_or(0.)
}
fn finns(fil: &str) -> bool { std::path::Path::new(&format!("{ROT}/{fil}")).exists() }
fn lank(fil: &str) -> String { fil.replace('/', "_") }

#[derive(Default)]
struct Tider {
    rit: (f32, f32), fyll: (f32, f32), hopp: f32, slut: f32,
    /// färgorden: (start, längd, ordets nummer i landets ord)
    lyser: Vec<(f32, f32, usize)>,
    // Kartan: klippet in, flaggan poppar, flaggan flyttar hem till landet, klippet ut
    klipp: f32, fl: f32, hem: (f32, f32), klipp2: f32,
    // Gissa flaggan: det kritan fyller först (linje, tid), hjulet (tid, linje), det streckade fältet, klickarna, kritan hämtar färgen, flaggan vajar och åker ut
    forst: Vec<(usize, (f32, f32))>, hj: (f32, f32), hj_linje: usize, streck: f32, klick: f32, svar: f32, vaj: f32, ut: (f32, f32),
}

pub struct Klipp {
    karta: bool,
    land: Land,
    namn: String,
    /// landet på kartan: konturen (kartans px), mitten, fyllningens största radie, det närmare utsnittet, den stora flaggans x
    kontur: String, mitt: (f32, f32), radie: f32, nara: [f32; 3], flx: f32,
    /// länderna vi redan har varit i: deras flaggor sitter kvar på hela kartan
    fore: Vec<(Land, (f32, f32))>,
    linjer: Vec<Linje>,
    bana: Vec<(f32, f32, Steg)>,
    /// kritans färg från en viss tid
    farger: Vec<(f32, String)>,
    t: Tider,
    spar: Spar,
}
impl std::fmt::Debug for Klipp {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Klipp") }
}

impl Klipp {
    /// fore: länderna som kommer före i mixen (bara Kartan)
    pub fn new(land_namn: &str, karta: bool, fore: &[String]) -> Self {
        let flagga = land;   // funktionen, innan namnet tas av landet
        let land = flagga(land_namn);
        let har = format!("{ROT}/{HAR}");
        // replikernas text (rost-<land>.txt: "namn  [tagg] Text"), till textremsorna
        let texter = std::fs::read_to_string(format!("{har}/rost-{land_namn}.txt")).expect("rost-<land>.txt").lines().filter_map(|l| {
            let (namn, rest) = l.trim().split_once(char::is_whitespace)?;
            Some((namn.to_string(), rest.trim().trim_start_matches(|c| c != ']').trim_start_matches(']').trim().to_string()))
        }).collect();
        let mut sp = Spar { texter, mapp: format!("{HAR}/rost/{land_namn}"), slag: if karta { "karta" } else { "flagga" }, ..Default::default() };
        let mut t = Tider::default();
        let (mut linjer, mut bana, mut farger) = (vec![], vec![], vec![]);
        let (mut kontur, mut mitt, mut radie, mut nara, mut flx) = (String::new(), (0., 0.), 0., SKARM, FLAGGA_K.0);
        let las = |n: &str| -> serde_json::Value { serde_json::from_str(&std::fs::read_to_string(format!("{har}/data/{n}.json")).expect("data/<land>.json: kör prep.py")).expect("data/<land>.json") };
        let tal = |v: &serde_json::Value, i: usize| v[i].as_f64().unwrap() as f32;
        let fore: Vec<(Land, (f32, f32))> = if karta { fore.iter().map(|n| { let d = las(n); (flagga(n), (tal(&d["mitt"], 0), tal(&d["mitt"], 1))) }).collect() } else { vec![] };

        if karta {
            let data = las(land_namn);
            let (x0, y0, x1, y1) = (tal(&data["bbox"], 0), tal(&data["bbox"], 1), tal(&data["bbox"], 2), tal(&data["bbox"], 3));
            kontur = data["kontur"].as_str().unwrap().to_string();
            mitt = (tal(&data["mitt"], 0), tal(&data["mitt"], 1));
            radie = 0.62 * (x1 - x0).hypot(y1 - y0);
            let s = (LAND_MAX.0 / (x1 - x0)).min(LAND_MAX.1 / (y1 - y0)).min(ZOOM);
            let spegel = LAND_MITT.0 + s * (4096. - (x0 + x1) / 2.) < 1920.;   // kartan tar slut före bildens högerkant
            let lx = if spegel { 1920. - LAND_MITT.0 } else { LAND_MITT.0 };
            if spegel { flx = 1920. - FLAGGA_K.0; }
            nara = [s, lx - s * (x0 + x1) / 2., LAND_MITT.1 - s * (y0 + y1) / 2.];
            let l = Linje::las(&kontur, SKARM);
            let start = l.punkt(0.);   // konturen börjar längst upp, och kritan väntar på samma ställe före och efter klippet
            linjer.push(l);

            let d1 = sp.sag(1, 0.5);                       // "Titta, kartan!"
            t.klipp = (0.5 + d1 + 0.5).max(2.8);
            t.rit = (t.klipp + 0.5, t.klipp + 3.1);
            t.fyll = (t.rit.1 + 0.15, t.rit.1 + 0.95);
            let t2 = t.fyll.1 + 0.3; let d2 = sp.sag(2, t2);   // "Här ligger Indien.", när landet är ritat
            t.fl = t2 + d2 + 0.6;                           // ett reaktionsslag, sedan flaggan
            let t3 = t.fl + 0.4; let d3 = sp.sag(3, t3);    // "Indiens flagga!"
            let mut a = t3 + d3 + 0.5;
            let ord = land.ord.len();
            for w in 0..ord { let d = sp.sag(4 + w, a); t.lyser.push((a, d, w)); a += d + 0.6; }   // färgerna en i taget
            t.hem = (a, a + 0.8);
            t.klipp2 = t.hem.1 + 0.5;
            let t7 = t.klipp2 + 0.3; let d7 = sp.sag(4 + ord, t7);   // "Nu åker vi till Indien!"
            t.hopp = t7 + d7 - 0.45;
            t.slut = t7 + d7 + 0.9;

            bana.push((0.9, 2.2, Steg::Glid(UT, pa(VID, start), 0.)));
            bana.push((2.2, t.klipp, Steg::Vanta(pa(VID, start))));
            bana.push((t.klipp, t.rit.0, Steg::Vanta(pa(nara, start))));
            bana.push((t.rit.0, t.rit.1, Steg::Rita(0, false, nara)));
            bana.push((t.rit.1, t.rit.1 + 1.0, Steg::Glid(pa(nara, start), UT, 0.)));
            farger.push((0., GUL.to_string()));
            sp.fx("skrrrrt-lang", t.rit.0, Some(t.rit.1 - t.rit.0), 1.2);
            sp.fx("pop", t.fyll.1, None, 0.28);
            sp.fx("pop", t.fl, None, 0.28);
            sp.fx("pling", t.fl + 0.1, None, 0.2);
            sp.lagg(KARTA, 0., None, 0.);
            sp.ljud.pop();   // kartan är en bild, inget ljud
        } else {
            let (cx, cy, h) = FLAGGA_G;
            let k = h / 100.;
            let (fx0, fy0) = (cx - land.b * k / 2., cy - h / 2.);
            let c = [k, fx0, fy0];   // flaggans enheter → bildens px
            // konturen: ytterkanten i ett drag, sedan linjerna inne i flaggan
            linjer.push(Linje::las(&format!("{}{}", rekt([0., 0., land.b, 100.]), land.kontur), c));
            t.rit = (1.4, 1.4 + (linjer[0].langd() / 1520.).clamp(2.2, 4.2));
            bana.push((TOMT, 1.3, Steg::Glid(UT, linjer[0].punkt(0.), 0.)));
            bana.push((1.3, t.rit.0, Steg::Vanta(linjer[0].punkt(0.))));
            bana.push((t.rit.0, t.rit.1, Steg::Rita(0, false, SKARM)));
            farger.push((0., LINJE.to_string()));
            sp.fx("skrrrrt-lang", t.rit.0, Some(t.rit.1 - t.rit.0), 1.2);
            // kritan fyller färgerna utom den som fattas (det vita tonar fram), sedan hjulet
            let (mut a, mut var) = (t.rit.1, linjer[0].punkt(1.));
            let steg = |a: &mut f32, var: &mut (f32, f32), l: Linje, sek: f32, jmn: bool, farg: &str, linjer: &mut Vec<Linje>, bana: &mut Vec<(f32, f32, Steg)>, farger: &mut Vec<(f32, String)>, sp: &mut Spar| {
                bana.push((*a, *a + 0.3, Steg::Glid(*var, l.punkt(0.), 20.)));
                farger.push((*a + 0.15, farg.to_string()));
                bana.push((*a + 0.3, *a + 0.3 + sek, Steg::Rita(linjer.len(), jmn, SKARM)));
                sp.fx("skrrrrt-lang", *a + 0.3, Some(sek), 1.2);
                *var = l.punkt(1.); linjer.push(l);
                let tid = (*a + 0.3, *a + 0.3 + sek); *a = tid.1; tid
            };
            for g in &land.forst {
                let n = linjer.len();
                let tid = steg(&mut a, &mut var, Linje::las(&g.linje, c), g.sek, true, land.falt[g.falt[0]].farg, &mut linjer, &mut bana, &mut farger, &mut sp);
                t.forst.push((n, tid));
            }
            if let Some((hx, hy, r, farg)) = land.hjul {
                let ring: Vec<String> = (0..=32).map(|n| { let v = 2. * PI * n as f32 / 32. - PI / 2.; format!("{:.1} {:.1}", fx0 + (hx + r * v.cos()) * k, fy0 + (hy + r * v.sin()) * k) }).collect();
                t.hj_linje = linjer.len();
                t.hj = steg(&mut a, &mut var, Linje::las(&format!("M{}", ring.join("L")), SKARM), 0.9, false, farg, &mut linjer, &mut bana, &mut farger, &mut sp);
            }
            bana.push((a, a + 0.8, Steg::Glid(var, VANTA, 40.)));
            let t1 = a + 0.3; let d1 = sp.sag(1, t1);       // "En flagga!"
            t.streck = t1 + d1 + 0.2;
            t.klick = t1 + d1 + 0.5;
            let t2 = t.klick + 0.6; let d2 = sp.sag(2, t2); // "Vilken färg fattas?"
            t.svar = t2 + d2 + PAUS;
            for i in 0..3 { sp.fx("pop", t.klick + 0.15 * i as f32, None, 0.2); }
            // kritan hämtar rätt färg och fyller fältet
            let ratt = land.klickar.iter().position(|c| *c == land.falt[land.fattas].farg).expect("rätt färg bland klickarna");
            let klick = (KLICK.0[ratt], KLICK.1 - 10.);
            let fyll = Linje::las(&land.svar.linje, c);
            t.fyll = (t.svar + 1.75, t.svar + 1.75 + land.svar.sek);
            bana.push((a + 0.8, t.svar, Steg::Vanta(VANTA)));
            bana.push((t.svar, t.svar + 0.8, Steg::Glid(VANTA, klick, 60.)));
            bana.push((t.svar + 0.8, t.svar + 1.15, Steg::Vanta(klick)));
            bana.push((t.svar + 1.15, t.fyll.0, Steg::Glid(klick, fyll.punkt(0.), 30.)));
            bana.push((t.fyll.0, t.fyll.1, Steg::Rita(linjer.len(), true, SKARM)));
            farger.push((t.svar + 0.95, land.falt[land.fattas].farg.to_string()));
            sp.fx("pop", t.svar + 0.9, None, 0.2);
            sp.fx("skrrrrt-lang", t.fyll.0, Some(land.svar.sek), 1.2);
            sp.fx("pop", t.fyll.1, None, 0.28);
            sp.fx("pling", t.fyll.1 + 0.1, None, 0.2);
            let t3 = t.fyll.1 + 0.15; let d3 = sp.sag(3, t3);   // "Grön!"
            t.vaj = t3 + d3 + 0.4;
            let mut t4 = t.vaj + 1.0;
            if let Some(w) = land.extra { let d = sp.sag(6, t4); t.lyser.push((t4, d, w)); sp.fx("pling", t4, None, 0.2); t4 += d + 0.6; }   // "Titta, stjärnor!"
            let d4 = sp.sag(4, t4);                             // "Orange, vit och grön."
            // färgorden i repliken, ungefär: ponytail: jämnt fördelade, mät med whisper om de hamnar fel
            let n = land.ord.len();
            for w in 0..n { t.lyser.push((t4 + d4 * w as f32 / n as f32, d4 / n as f32, w)); }
            let t5 = t4 + d4 + 0.5; let d5 = sp.sag(5, t5);     // "Det är Indiens flagga!"
            t.hopp = t5 + d5 - 0.45;
            t.ut = (t5 + d5 + 0.5, t5 + d5 + 1.6);
            t.slut = t.ut.1 + TOMT;
            bana.push((t.fyll.1, t.fyll.1 + 0.8, Steg::Glid(fyll.punkt(1.), VANTA, 40.)));
            bana.push((t.fyll.1 + 0.8, t4, Steg::Vanta(VANTA)));
            bana.push((t4, t4 + 0.9, Steg::Glid(VANTA, UT, 0.)));
            linjer.push(fyll);
        }
        if !sp.remsor.is_empty() { sp.filer.push(("fredoka-600.ttf".into(), FONT.into())); }
        sp.filer.sort(); sp.filer.dedup();
        Self { karta, land, namn: format!("lander-{}-{land_namn}", if karta { "karta" } else { "flagga" }), kontur, mitt, radie, nara, flx, fore, linjer, bana, farger, t, spar: sp }
    }

    /// mappen med länkar till bilderna och ljuden (MediaDirectory läser en platt mapp)
    pub fn mediamapp(&self) -> std::path::PathBuf {
        let mapp = std::env::temp_dir().join(&self.namn);
        let _ = std::fs::remove_dir_all(&mapp);
        std::fs::create_dir_all(&mapp).expect("mediamappen");
        for (n, f) in &self.spar.filer { let _ = std::os::unix::fs::symlink(format!("{ROT}/{f}"), mapp.join(n)); }
        mapp
    }

    /// kritans spets i bildens px, eller None när den är utanför bild
    fn kritan(&self, t: f32) -> Option<(f32, f32)> {
        let (a, b, s) = self.bana.iter().find(|s| t >= s.0 && t < s.1)?;
        let k = del((*a, *b), t);
        Some(match s {
            Steg::Glid(p, q, bage) => { let u = in_ut(k); (lerp(p.0, q.0, u), lerp(p.1, q.1, u) - bage * (PI * u).sin()) }
            Steg::Rita(i, jmn, c) => pa(*c, self.linjer[*i].punkt(if *jmn { jamn(k) } else { in_ut(k) })),
            Steg::Vanta(p) => (p.0, p.1 - 5. * (1. - (t * 3.).cos()) * del((*a, a + 0.5), t).min(1. - del((b - 0.4, *b), t))),
        })
    }

    /// textremsan: en replik som inte är inspelad än
    fn remsa<'a>(&self, t: f32) -> Svgr<'a> {
        let Some((a, l, text)) = self.spar.remsor.iter().find(|r| t >= r.0 && t < r.0 + r.1 + 0.5) else { return Svgr::empty() };
        let (k, b) = (del((*a, a + 0.15), t) * (1. - del((a + l + 0.3, a + l + 0.5), t)), 80. + 23.5 * text.chars().count() as f32);
        fframes::svgr!(<g opacity={k}>
            <rect x={960. - b / 2.} y="984" width={b} height="72" rx="36" fill="#FFFFFF" opacity="0.9" />
            <text x="960" y="1035" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill={LINJE}>{text.clone()}</text>
        </g>)
    }

    /// färgordet som sägs just nu: (ordets nummer, styrka)
    fn markerat(&self, t: f32) -> Option<(usize, f32)> {
        self.t.lyser.iter().find(|(a, d, _)| t >= *a && t < a + d).map(|&(a, d, w)| (w, del((a, a + 0.12), t) * (1. - del((a + d - 0.2, a + d), t))))
    }

    // ---------- Kartan ----------
    /// flaggans mitt och höjd i bild
    fn flagga_lage(&self, t: f32) -> (f32, f32, f32) {
        let tt = &self.t;
        if t >= tt.klipp2 { let p = pa(VID, self.mitt); return (p.0, p.1 - 22. * puls(tt.hopp, 0.45, t), FLAGGA_LITEN.1); }
        let (u, p) = (in_ut(del(tt.hem, t)), pa(self.nara, self.mitt));
        let h = FLAGGA_K.2 * fjader(t - tt.fl) * (1. + 0.03 * self.markerat(t).map_or(0., |m| m.1));
        (lerp(self.flx, p.0, u), lerp(FLAGGA_K.1, p.1, u) - 60. * (PI * u).sin(), lerp(h, FLAGGA_LITEN.0, u))
    }
    fn bild_karta<'a>(&'a self, ctx: &FFramesContext<'a, '_>, t: f32) -> (Svgr<'a>, f32) {
        let tt = &self.t;
        let hela = t < tt.klipp || t >= tt.klipp2;
        let c = if hela { VID } else { self.nara };
        let kam = format!("translate({:.2} {:.2}) scale({:.5})", c[1], c[2], c[0]);
        let karta = ctx.get_image(&lank(KARTA)).map_or(Svgr::empty(), |im| fframes::svgr!(<image href={im.href()} width="4096" height="2048" transform={kam.clone()} />));
        let (ritat, fyllt) = (in_ut(del(tt.rit, t)), in_ut(del(tt.fyll, t)));
        let linje = if ritat > 0. { fframes::svgr!(<g filter="url(#boil)"><g filter="url(#vax)"><g transform={kam.clone()}>
            <path d={self.linjer[0].fram_till(ritat)} fill="none" stroke={GUL} stroke-width={16. / c[0]} stroke-linecap="round" stroke-linejoin="round" /></g></g></g>) } else { Svgr::empty() };
        let (fx, fy, fh) = self.flagga_lage(t);
        let flagga = if t >= tt.fl && fh > 1. { fframes::svgr!(<g filter="url(#boil)"><g transform={format!("translate({:.2} {:.2}) scale({:.5})", fx - self.land.b * fh / 200., fy - fh / 2., fh / 100.)}>{dekal(&self.land, fh, self.markerat(t))}</g></g>) } else { Svgr::empty() };
        // flaggorna från länderna före sitter kvar på hela kartan
        let fore: Vec<Svgr<'a>> = self.fore.iter().filter(|_| hela).map(|(l, m)| { let (p, h) = (pa(VID, *m), FLAGGA_LITEN.1);
            fframes::svgr!(<g transform={format!("translate({:.2} {:.2}) scale({:.5})", p.0 - l.b * h / 200., p.1 - h / 2., h / 100.)}>{dekal(l, h, None)}</g>) }).collect();
        (fframes::svgr!(<g>
            <rect width="1920" height="1080" fill="#5DB7E4" />
            {karta}
            <g transform={kam}>
                <defs><clipPath id="land"><path d={self.kontur.as_str()} /></clipPath></defs>
                <g clip-path="url(#land)"><circle cx={self.mitt.0} cy={self.mitt.1} r={self.radie * fyllt} fill="#FFE46B" opacity={0.55 + 0.25 * puls(tt.fyll.1, 0.4, t)} /></g>
            </g>
            <g filter="url(#boil)">{fore}</g>
            {linje}{flagga}
        </g>), if fh > 1. { fh } else { FLAGGA_LITEN.1 } / 100.)
    }

    // ---------- Gissa flaggan ----------
    fn bild_flagga<'a>(&self, t: f32) -> (Svgr<'a>, f32) {
        let tt = &self.t;
        let (cx, cy, h) = FLAGGA_G;
        let k = h / 100.;
        let (fx0, fy0) = (cx - self.land.b * k / 2., cy - h / 2.);
        let i_bild = format!("translate({fx0:.2} {fy0:.2}) scale({k:.4})");
        let b = in_ut(del((tt.fyll.1, tt.fyll.1 + TONA), t));   // den ritade flaggan tonar över i klistermärket
        let ritad = if b < 1. && t >= tt.rit.0 {
            // det kritan fyller: färgen syns där dragen har gått, och hela fälten när kritan är framme. (namn, drag, linje, tid)
            let mut fyllen: Vec<(String, &Fyll, usize, (f32, f32))> = self.land.forst.iter().zip(&tt.forst).enumerate().map(|(n, (g, f))| (format!("m{n}"), g, f.0, f.1)).collect();
            fyllen.push(("ms".into(), &self.land.svar, self.linjer.len() - 1, tt.fyll));
            let masker: Vec<Svgr<'a>> = fyllen.iter().filter(|g| t > g.3.0).map(|(id, g, linje, tid)| fframes::svgr!(
                <mask id={id.clone()} maskUnits="userSpaceOnUse" x={fx0} y={fy0} width={self.land.b * k} height={h}>
                    <g filter="url(#kritkant)"><path d={self.linjer[*linje].fram_till(jamn(del(*tid, t)))} fill="none" stroke="#fff" stroke-width={g.bredd * k} stroke-linecap="round" stroke-linejoin="round" /></g>
                    <rect x={fx0} y={fy0} width={self.land.b * k} height={h} fill="#fff" opacity={del((tid.1 - 0.08, tid.1 + 0.12), t)} /></mask>)).collect();
            // fälten i sin ordning: de fyllda genom sitt drag, de vita tonar fram (de som ligger ovanpå det som fattas kommer genom samma drag som färgen)
            let falt: Vec<Svgr<'a>> = self.land.falt.iter().enumerate().map(|(i, f)| {
                let form = fframes::svgr!(<path d={f.d.clone()} fill={f.farg} stroke={f.farg} stroke-width="0.25" transform={i_bild.clone()} />);
                if let Some((id, _, _, tid)) = fyllen.iter().find(|g| g.1.falt.contains(&i)) {
                    if t > tid.0 { fframes::svgr!(<g mask={format!("url(#{id})")}>{form}</g>) } else { Svgr::empty() }
                } else if i > self.land.fattas { if t > tt.fyll.0 { fframes::svgr!(<g mask="url(#ms)">{form}</g>) } else { Svgr::empty() } }
                else { fframes::svgr!(<g opacity={del((tt.rit.1 - 0.5, tt.rit.1), t)}>{form}</g>) }
            }).collect();
            let hjul = self.land.hjul.filter(|_| t >= tt.hj.0).map_or(Svgr::empty(), |(.., farg)| fframes::svgr!(<g>
                <path d={self.linjer[tt.hj_linje].fram_till(in_ut(del(tt.hj, t)))} fill="none" stroke={farg} stroke-width={1.4 * k} stroke-linecap="round" />
                <g transform={i_bild.clone()} opacity={del((tt.hj.1 - 0.1, tt.hj.1 + 0.25), t)}>{ekrar(&self.land)}</g></g>));
            // det tomma fältet: streckad ram som andas svagt i gisspausen
            let streck = del((tt.streck, tt.streck + 0.3), t) * (1. - del((tt.fyll.0, tt.fyll.0 + 0.3), t)) * (0.8 + 0.2 * (t * 2.4).sin());
            fframes::svgr!(<g>
                <defs>{masker}</defs>
                {falt}{hjul}
                <path d={self.land.streck.clone()} transform={i_bild.clone()} fill="none" stroke="#A39379" stroke-width={6. / k} stroke-dasharray={format!("{:.2} {:.2}", 20. / k, 14. / k)} stroke-linecap="round" stroke-linejoin="round" opacity={streck} />
                <g filter="url(#vaxl)"><path d={self.linjer[0].fram_till(in_ut(del(tt.rit, t)))} fill="none" stroke={LINJE} stroke-width="9" stroke-linecap="round" stroke-linejoin="round" /></g>
            </g>)
        } else { Svgr::empty() };
        let dekal = if b > 0. { fframes::svgr!(<g opacity={b} transform={i_bild.clone()}>{dekal(&self.land, h, self.markerat(t))}</g>) } else { Svgr::empty() };
        // flaggan: poppar när fältet är fyllt, vajar en gång, hoppar på sista ordet och åker ut åt höger
        let q = t - tt.vaj;
        let vaj = if q > 0. { 4. * (-q * 2.2).exp() * (q * 7.).sin() } else { 0. };
        let u = in_ut(del(tt.ut, t));
        let hela = format!("translate({:.2} {:.2}) rotate({:.2}) scale({:.4}) translate({:.2} {:.2})",
            cx + 1750. * u * u, cy - 26. * puls(tt.hopp, 0.45, t), vaj + 5. * u, 1. + 0.07 * puls(tt.fyll.1, 0.5, t), -cx, -cy);
        // färgklickarna: poppar upp en i taget, gungar i tur och ordning i gisspausen; de felaktiga tonar bort när kritan väljer
        let ratt = self.land.klickar.iter().position(|c| *c == self.land.falt[self.land.fattas].farg).unwrap_or(0);
        let paus0 = tt.svar - PAUS;
        let klickar: Vec<Svgr<'a>> = self.land.klickar.iter().enumerate().map(|(i, farg)| {
            let s = fjader(t - tt.klick - 0.15 * i as f32) * (1. + 0.09 * puls(paus0 + 0.3 + 1.2 * i as f32, 0.7, t))
                * if i == ratt { 1. + 0.12 * puls(tt.svar + 0.8, 0.35, t) - del((tt.fyll.0, tt.fyll.0 + 0.7), t) } else { 1. };
            let op = if i == ratt { 1. } else { 1. - del((tt.svar + 0.3, tt.svar + 0.7), t) };
            if s <= 0.01 || op <= 0. { return Svgr::empty(); }
            fframes::svgr!(<g opacity={op} transform={format!("translate({} {}) scale({s:.4})", KLICK.0[i], KLICK.1)}>
                <g filter="url(#vax)"><g filter="url(#kritkant-liten)"><circle r={KLICK.2} fill={farg.to_string()} /></g></g></g>)
        }).collect();
        (fframes::svgr!(<g>
            <rect width="1920" height="1080" fill={PAPPER} />
            <rect width="1920" height="1080" filter="url(#korn)" />
            <g filter="url(#boil)"><g transform={hela}>{ritad}{dekal}</g></g>
            <g filter="url(#boil)">{klickar}</g>
        </g>), k)
    }
}

impl Video for Klipp {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;

    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.t.slut) }

    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from(self.spar.ljud.iter().map(|l| {
            let r = match l.t1 { Some(e) => Second(l.t0)..Second(e), None => Second(l.t0)..Eof };
            let a = AudioTrack::new(&l.fil, r).volume(l.vol).fade_in(0.02);
            if l.t1.is_some() { a.fade_out(0.1) } else { a }
        }).collect::<Vec<_>>())
    }

    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds();
        let (bild, fk) = if self.karta { self.bild_karta(ctx, t) } else { self.bild_flagga(t) };
        let kritfarg = self.farger.iter().rev().find(|f| t >= f.0).map_or(LINJE.to_string(), |f| f.1.clone());
        let krita = if let Some((kx, ky)) = self.kritan(t) { fframes::svgr!(
            <g transform={format!("translate({kx:.1} {ky:.1}) rotate(38) scale(0.91)")}>
                <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z"
                    fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" />
                <g filter="url(#vax)">
                    <path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill={kritfarg} />
                    <path d="M-19 -78 Q0 -84 19 -78 L19 -232 Q0 -238 -19 -232 Z" fill="#fff" opacity="0.35" />
                </g>
            </g>
        ) } else { Svgr::empty() };
        // flaggans kontur och fyllningens drag (kritkant) i Gissa flaggan: första strecket är vågrätt och har ingen höjd, så filtret får en fast ruta runt flaggan
        // (med rutan i andelar av strecket hoppas filtret över, och strecket syns inte förrän linjen svänger)
        let vaxl = [FLAGGA_G.0 - self.land.b * FLAGGA_G.2 / 200. - 60., FLAGGA_G.1 - FLAGGA_G.2 / 2. - 60., self.land.b * FLAGGA_G.2 / 100. + 120., FLAGGA_G.2 + 120.];
        // line boil: 2,5 px i bild, ny brusbild 6 gånger/s
        let seed = (1 + (t * 6.) as i32 % 4).to_string();
        // kritkornet på flaggan ska vara lika fint i bild hur stor flaggan än är
        let kornf = format!("{:.3}", 0.8 * fk.max(0.05));
        fframes::svgr!(
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width={WIDTH} height={HEIGHT}>
                <defs>
                    {vax("vax", None)}{vax("vaxl", Some(vaxl))}
                    <filter id="kritkant" filterUnits="userSpaceOnUse" x={vaxl[0]} y={vaxl[1]} width={vaxl[2]} height={vaxl[3]}>
                        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="7" />
                        <feDisplacementMap in="SourceGraphic" scale="34" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <filter id="kritkant-liten" x="-25%" y="-25%" width="150%" height="150%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
                        <feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <filter id="korn" x="0" y="0" width="1" height="1">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  1.1 0 0 0 -0.47" />
                    </filter>
                    <filter id="kornf" x="0" y="0" width="1" height="1">
                        <feTurbulence type="fractalNoise" baseFrequency={kornf} numOctaves="3" seed="2" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  1.1 0 0 0 -0.47" />
                    </filter>
                    <filter id="skugga" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={format!("{:.3}", 5. / fk.max(0.05))} /></filter>
                    <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={seed} />
                        <feDisplacementMap in="SourceGraphic" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </defs>
                {bild}
                <g filter="url(#boil)">{krita}</g>
                {self.remsa(t)}
            </svg>
        )
    }
}
