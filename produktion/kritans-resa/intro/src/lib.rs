//! Kritans resa: introt (format/kritans-resa.md), samma i varje avsnitt. Det enda ett avsnitt byter är `Plats` (PLATS=savannen|havet).
//! Lilla planeten (Sanna 21/12: "Only C"): ett klot med Flow-kartan rullar under träbussen (Sculta, produktion/sculta/resa-buss),
//! kritan ritar den streckade vägen framför bussen, platsens ikon poppar upp när bussen är framme
//! och kameran går in mot ikonen. De sista 0,9 s täcks av kritövergången (verktyg/kritovergang/skarv.sh) in i avsnittet.
//! Sanna 21/12: ljusblå botten ("light blue bg not white stark"), inget hus ("remove house from scene"), bussen som träleksak.
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Duration, FFramesContext, FontQuery, Frame, Svgr, Video};
use kritan::kritan_ritar as kr;
use std::f32::consts::{PI, TAU};

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
// texten som Kritans musiks titel (format/kritans-musik.md, titeln() i 081:s flykt.js; Sanna 21/12: "polish intro of text more like kritans musik"):
// Fredoka 700 (media/Fredoka-Bold.ttf, en 700-instans av variabla Fredoka), EN kritfärg med kritkorn, krämvit kant, ingen skugga
const FONT: &str = "Fredoka";
const KRAM: &str = "#FFFDF6";           // den krämvita kanten (KRAM i flykt.js)
const TITEL: &str = "Kritans resa";
const TITEL_FARG: &str = "#EE4B3B";     // samma röda som 082 och 087
const TS: f64 = 160.;                   // titelns teckenstorlek (px)
const TITEL_Y: f64 = 204.;              // titelns baslinje

/// dagens plats: ikonen (png med vit kant, höjd/bredd) och platsen på kartan (u, v i varldskarta.jpg). Inget namnmärke (Sanna 21/12: "remove the badge with name such as savannen").
/// Platsen ska ligga minst ca 1,2 rad (70°) från HEMMA, annars får bussen ingen väg att köra (new() säger ifrån).
pub struct Plats { pub ikon: &'static [u8], pub ikon_hb: f32, pub karta: [f32; 2] }
pub const SAVANNEN: Plats = Plats { ikon: include_bytes!("../media/akacia.png"), ikon_hb: 485. / 640., karta: [0.575, 0.70] };
pub const HAVET: Plats = Plats { ikon: include_bytes!("../media/vag.png"), ikon_hb: 454. / 640., karta: [0.70, 0.70] };
pub fn plats(namn: &str) -> Plats { match namn { "havet" => HAVET, _ => SAVANNEN } }
/// hemma: norra Europa, där bussen står när introt börjar
const HEMMA: [f32; 2] = [0.535, 0.23];

// tiderna, på jingelns slag (resa-jingel-c: 120 slag/min, första slaget 0,06 s i filen, 0,46 s i filmen)
const T_JINGEL: f64 = 0.40;             // jingeln börjar här, så att slagen hamnar på 0,46 / 0,96 …
const T_TITEL: f64 = 0.46;
// Jingelns slut, mätt med spektralflöde (onsets) i resa-jingel-c.m4a, i filmens tid (filen + 0,40): slutdelen börjar 7,41 s,
// ta-da:t (största klockslaget) 7,92 s, sista ackordet 8,42 s (klingar till ca 9,0 s). Alla ligger ca 0,04 s före slagen 7,46 / 7,96 / 8,46.
// Ikonen poppar på ta-da:t och bussen hoppar och tutar på sista ackordet (Sanna 21/12: "Re-time it"); förut 5,96 och 6,96 s.
const T_RIT: [f64; 2] = [0.96, 6.96];   // kritan ritar vägen (förut 0,96–5,46)
const T_KOR: [f64; 2] = [1.46, 7.46];   // bussen kör, framme ett slag före ta-da:t (förut 1,46–5,96)
const T_IKON: f64 = 7.96;               // ta-da:t (förut 5,96)
const T_TUT: f64 = 8.46;                // sista ackordet (förut 6,96)
const T_ZOOM: [f64; 2] = [8.46, 9.96];  // in mot ikonen, till största delen under kritövergången (förut 7,46–9,1)
const SLUT: f64 = 10.0;                 // 9,1–10,0 täcks av kritövergången; ikonen syns fri 7,96–9,1

const BS: f32 = 1.2;                    // bussens skala (0,32 lång i modellen)
const S0: f32 = 0.19 * BS;              // bussens mitt när den står hemma (rad längs vägen)
const S_RIT0: f32 = S0 + 0.16 * BS + 0.1;   // här börjar kritan rita: strax framför bussens nos
const KORT_H: f32 = 0.44;               // ikonens höjd
const STRECK: f32 = 0.05;               // ett vägstrecks längd

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn mjuk(x: f64) -> f64 { let x = kl(x); x * x * (3. - 2. * x) }
fn bump(t: f64, t0: f64, d: f64) -> f64 { let x = (t - t0) / d; if (0. ..=1.).contains(&x) { (std::f64::consts::PI * x).sin() } else { 0. } }
fn popp(t: f64, t0: f64) -> f64 { let u = t - t0; if u < 0. { 0. } else { 1. - (-7. * u).exp() * (11. * u).cos() } }
/// en bokstav som poppar fram med översläng (studs i Kritans musik, 0,4 s)
fn studs(k: f64) -> f64 { if k <= 0. { 0. } else if k >= 1. { 1. } else { 1. + 2.2 * (k - 1.).powi(3) + 1.2 * (k - 1.).powi(2) } }
fn mellan(a: Vec3, b: Vec3, k: f32) -> Vec3 { a + (b - a) * k }

/// punkten på enhetsklotet för (u, v) i kartbilden, samma som Geometry::sphere lägger bilden
fn punkt([u, v]: [f32; 2]) -> Vec3 { let (phi, th) = (u * TAU, v * PI); vec3(-phi.cos() * th.sin(), th.cos(), phi.sin() * th.sin()) }

/// vägen hemifrån till platsen längs klotet, s i rad från hemma (går att förlänga åt båda håll), med en mjuk S-sväng
struct Vag { a: Vec3, b: Vec3, l: f32 }
impl Vag {
    fn p(&self, s: f32) -> Vec3 {
        let k = s / self.l;
        let rak = (self.a * ((1. - k) * self.l).sin() + self.b * (k * self.l).sin()) / self.l.sin();
        (rak + self.a.cross(self.b).normalize() * (0.07 * (TAU * k).sin() * (PI * k.clamp(0., 1.)).sin())).normalize()
    }
    /// (punkt, framåt, uppåt)
    fn ram(&self, s: f32) -> (Vec3, Vec3, Vec3) { let p = self.p(s); let d = self.p(s + 0.01) - self.p(s - 0.01); (p, (d - p * d.dot(p)).normalize(), p) }
    /// vridningen som ställer något med +X framåt och +Y uppåt (bussen, strecken, ikonen) på vägen
    fn rot(&self, s: f32) -> Quat { let (_, t, n) = self.ram(s); Quat::from_mat3(&Mat3::from_cols(t, n, t.cross(n))) }
}

pub struct Intro {
    plats: Plats,
    scen: Scene,
    renderer: Renderer,
    vag: Vag,
    klot: NodeId,
    buss: NodeId,
    /// hjul och nav: noden, dess plats i modellen och hjulets mitt (vrids runt mitten)
    hjul: Vec<(NodeId, Vec3, Vec3)>,
    /// vägstrecken: noden och var på vägen strecket har sin mitt
    streck: Vec<(NodeId, f32)>,
    ikon: NodeId,
    /// vägens slut (rad från hemma): strax före ikonen, som står på platsens punkt
    slut: f32,
}

impl Intro {
    pub fn new(plats: Plats) -> Self {
        let mut sc = Scene::new();
        sc.add(Node::light(Light::hemisphere(Rgb::WHITE, Rgb::hex(0xF4EDE4), 2.3)));
        sc.add(Node::light(Light::sun(Rgb::hex(0xFFF6E6), 1.3, vec3(-2.5, 4.5, 3.5))));
        let (a, b) = (punkt(HEMMA), punkt(plats.karta));
        let vag = Vag { a, b, l: a.dot(b).clamp(-1., 1.).acos() };
        let klot = sc.add(Node::group());
        let karta = Texture::decode(include_bytes!("../media/varldskarta.jpg")).expect("varldskarta");
        sc.add_to(klot, Node::mesh(Geometry::sphere(1., 128, 80), Material::standard(Rgb::WHITE).map(karta).roughness(1.).metalness(0.)).shadows(false, true));
        // den streckade kritvägen: ljusa streck som kritan ritar; biten under bussen finns från början
        let vitt = Material::standard(Rgb::hex(0xFFFBF0)).roughness(1.).metalness(0.);
        let slut = vag.l - 0.06 - KORT_H / plats.ikon_hb / 2.;
        assert!(slut > S_RIT0 + 0.3, "platsen ligger för nära hemma: {:.2} rad", vag.l);
        let n = (slut / 0.085).round() as usize;
        let streck = (0..n).map(|i| {
            let s = slut * (i as f32 + 0.5) / n as f32;
            (sc.add_to(klot, Node::mesh(Geometry::rounded_box(STRECK, 0.008, 0.022, 0.004, 2), vitt.clone()).shadows(false, false)), s)
        }).collect();
        // platsens ikon står som ett kort på sin punkt på kartan, med foten på klotet
        let mut m = Material::unlit(Rgb::WHITE).map(Texture::decode(plats.ikon).expect("ikon")).transparent();
        m.depth_write = true;
        let ikon = sc.add_to(klot, Node::mesh(Geometry::plane(KORT_H / plats.ikon_hb, KORT_H).translate(0., KORT_H * 0.48, 0.), m).shadows(false, false));
        sc[ikon].position = vag.p(vag.l); sc[ikon].rotation = vag.rot(vag.l);
        // träbussen: målat trä med svag ådring (längs bussen), hjulen i ljust trä
        let adring = Texture::from_fn(256, 256, |u, v| { let g = 0.965 + 0.035 * (v * TAU * 17. + 2.5 * (u * 9. + v * 5.).sin()).sin() * (0.6 + 0.4 * (v * TAU * 3.3 + u * 4.).sin()); Rgb::linear(g, g, g) });
        let buss = Model::from_gltf(include_bytes!("../data/buss.glb")).expect("buss.glb").add_to(&mut sc, Some(klot));
        let rigg: Vec<Vec3> = [[0.092, 0.077], [0.092, -0.077], [-0.092, 0.077], [-0.092, -0.077]].iter().map(|[x, y]| vec3(*x, 0.05, -*y)).collect();   // rigg.json (x, y, z) → glTF (x, z, −y)
        let mut hjul = vec![];
        for i in 0..buss.len {
            let id = NodeId(buss.offset + i);
            let namn = sc[id].name.clone().map(|n| n.to_string()).unwrap_or_default();
            let Some(farg) = [("kropp", 0xF7C64F), ("rand", 0xEE6A55), ("nav", 0xEE6A55), ("lampor", 0xEBCB9C), ("hjul", 0xEBCB9C)].iter().find(|(n, _)| namn.starts_with(n)).map(|x| x.1) else { continue };
            if let Some(nr) = namn.rsplit('_').next().and_then(|s| s.parse::<usize>().ok()) { hjul.push((id, sc[id].position, rigg[nr])); }
            let m = sc[id].mesh_mut().expect("bussdel");
            let mut g = (*m.geometry).clone();
            g.uvs = g.positions.iter().map(|p| vec2(p.x * 2. + 0.5, p.y * 2. + p.z * 0.15 + 0.3)).collect();
            m.geometry = std::sync::Arc::new(g);
            m.material = Material::standard(Rgb::hex(farg)).map(adring.clone()).roughness(1.).metalness(0.);
            m.cast_shadow = true;
        }
        sc[buss.root].scale = Vec3::splat(BS);
        Intro { plats, scen: sc, renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).exposure(1.0), vag, klot, buss: buss.root, hjul, streck, ikon, slut }
    }

    /// var bussens mitt är på vägen
    fn s_buss(&self, t: f64) -> f32 { S0 + (self.slut - 2. * S0) * mjuk((t - T_KOR[0]) / (T_KOR[1] - T_KOR[0])) as f32 }
    /// var kritans spets är på vägen
    fn s_krita(&self, t: f64) -> f32 { S_RIT0 + (self.slut - S_RIT0) * mjuk((t - T_RIT[0]) / (T_RIT[1] - T_RIT[0])) as f32 }

    /// scenen och kameran vid tiden t
    fn stall(&self, t: f64) -> (Scene, Camera) {
        let (mut sc, v) = (self.scen.clone(), &self.vag);
        let (sb, sk, z) = (self.s_buss(t), self.s_krita(t), mjuk((t - T_ZOOM[0]) / (T_ZOOM[1] - T_ZOOM[0])).powf(1.3) as f32);
        // klotet rullas så att vägen går från vänster till höger över toppen, lutad 8° mot kameran. Mitt på toppen: lite framför bussen
        // medan den kör (mer ju närmare målet, så att ikonen får plats), och ikonen själv när kameran går in
        let framfor = 0.1 + 0.2 * mjuk((t - T_KOR[0]) / (T_KOR[1] - T_KOR[0])) as f32;
        let (_, ft, fnn) = v.ram(sb + framfor + (v.l - sb - framfor) * z);
        let f = vec3(0., deg(8.).cos(), deg(8.).sin());
        sc[self.klot].rotation = Quat::from_mat3(&(Mat3::from_cols(Vec3::X, f, Vec3::X.cross(f)) * Mat3::from_cols(ft, fnn, ft.cross(fnn)).transpose()));
        // vägstrecken växer fram ur kritans spets
        for &(id, s) in &self.streck {
            let k = if s < S_RIT0 { 1. } else { ((sk - (s - STRECK / 2.)) / STRECK).clamp(0., 1.) };
            let (p, tt, n) = v.ram(s);
            sc[id].visible = k > 0.02;
            sc[id].position = p + n * 0.003 - tt * (STRECK / 2. * (1. - k)); sc[id].rotation = v.rot(s); sc[id].scale = vec3(k.max(0.02), 1., 1.);
        }
        // bussen: små gupp när den kör, nosen upp när den startar och ner när den bromsar, ett glatt hopp när ikonen står där
        let fart = (self.s_buss(t + 0.02) - self.s_buss(t - 0.02)) / 0.04 / ((self.slut - 2. * S0) * 1.5 / (T_KOR[1] - T_KOR[0]) as f32);
        let hopp = 0.006 * fart * (TAU * 2. * t as f32).sin().abs() + 0.05 * bump(t, T_TUT, 0.42) as f32;
        let nos = 0.05 * bump(t, T_KOR[0], 0.7) as f32 - 0.045 * bump(t, T_KOR[1] - 0.55, 0.8) as f32 + 0.06 * bump(t, T_TUT, 0.42) as f32;
        let (p, _, n) = v.ram(sb);
        sc[self.buss].position = p + n * hopp; sc[self.buss].rotation = v.rot(sb) * Quat::from_rotation_z(nos);
        let varv = Quat::from_rotation_z(-(sb - S0) / (0.05 * BS));
        for &(id, p0, mitt) in &self.hjul { sc[id].position = mitt + varv * (p0 - mitt); sc[id].rotation = varv; }
        // ikonen poppar upp ur marken
        let ip = popp(t, T_IKON) as f32;
        sc[self.ikon].visible = ip > 0.; sc[self.ikon].scale = Vec3::splat(ip.max(0.001));
        // kameran: nära horisonten, och in mot ikonen på slutet
        let kam = Camera::perspective(28.).position(mellan(vec3(0.02, 1.34, 2.3), vec3(0.14, 1.33, 1.3), z)).look_at(mellan(vec3(0.12, 1.17, 0.), vec3(0.14, 1.23, 0.), z));
        (sc, kam)
    }

    /// titeln "Kritans resa" som i Kritans musik: en bokstav i taget med översläng från T_TITEL (0,07 s isär, 0,4 s), sedan gungar
    /// bokstäverna i en våg på jingelns slag (gung och lutning som 087/089). Alla kanter först, sedan färgen, så att färgen ligger
    /// framför kanterna där bokstäverna möts. Åker upp ur bild när kameran går in.
    fn titel<'a>(&self, frame: &mut Frame, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        use std::f64::consts::PI;
        if t < T_TITEL { return Svgr::empty(); }
        let mut w = |s: &'a str| frame.text_width(ctx, FontQuery { family: FONT, size: TS as _, weight: 700, ..Default::default() }, s).unwrap_or(0) as f64;
        let luft = 0.07 * TS;   // lite extra luft mellan bokstäverna, så att de vita kanterna inte går ihop (luft i titeln())
        let tot = w(TITEL) + luft * (TITEL.chars().count() - 1) as f64;
        let (y0, slg, piv) = (TITEL_Y - 420. * mjuk((t - T_ZOOM[0]) / 0.7), (t - T_TITEL) * 2., 0.33 * TS);
        let (mut kanter, mut fyll, mut n) = (vec![], vec![], 0.);
        for (c, (i, ch)) in TITEL.char_indices().enumerate() {
            if ch == ' ' { continue; }
            let j = i + ch.len_utf8();
            let bok: &'a str = &TITEL[i..j];
            let wb = w(bok);
            let cx = w(&TITEL[..j]) - wb + luft * c as f64 + wb / 2. - tot / 2.;
            let e = studs((t - T_TITEL - 0.07 * n) / 0.4);
            let (dy, rot) = (-0.045 * TS * (PI * (slg - 0.18 * n)).sin(), 2. * (PI * (slg / 2. - 0.2 * n)).sin());
            n += 1.;
            if e < 0.01 { continue; }
            let tr = format!("translate({:.1} {:.1}) rotate({rot:.2}) scale({e:.3}) translate({:.1} {piv:.1})", 960. + cx, y0 + dy - piv, -wb / 2.);
            kanter.push(fframes::svgr!(<text transform={tr.clone()} x="0" y="0" font-family={FONT} font-size={TS} font-weight="700" fill={KRAM} stroke={KRAM} stroke-width={0.12 * TS} stroke-linejoin="round">{bok}</text>));
            fyll.push(fframes::svgr!(<g transform={tr}>
                <text x="0" y="0" font-family={FONT} font-size={TS} font-weight="700" fill={TITEL_FARG}>{bok}</text>
                <g transform="rotate(-28)" filter="url(#krita)" opacity="0.32"><text transform="rotate(28)" x="0" y="0" font-family={FONT} font-size={TS} font-weight="700" fill="#000">{bok}</text></g>
            </g>));
        }
        fframes::svgr!(<g>{kanter}{fyll}</g>)
    }

}

impl Video for Intro {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from([
            // jingeln: resa-jingel-c (ElevenLabs Music, vald av Sanna 21/12), tonas ut under kritövergången
            AudioTrack::new("resa-jingel-c.m4a", Second(T_JINGEL as f32)..Second(SLUT as f32)).volume(0.55).fade_out(1.2),
            AudioTrack::new("krita-ritar-1.m4a", Second(T_RIT[0] as f32)..Second(T_RIT[0] as f32 + 2.5)).volume(0.45).fade_in(0.2).fade_out(0.4),
            AudioTrack::new("krita-ritar-1.m4a", Second(T_RIT[0] as f32 + 2.2)..Second(T_RIT[1] as f32)).volume(0.45).fade_in(0.3).fade_out(0.4),
            AudioTrack::new("buss-brum.m4a", Second(T_KOR[0] as f32 - 0.3)..Second(T_KOR[1] as f32 + 0.4)).volume(0.3).fade_in(0.4).fade_out(0.6),
            AudioTrack::new("pop-2.m4a", Second(T_TITEL as f32)..Eof).volume(0.4),
            AudioTrack::new("pop-2.m4a", Second(T_IKON as f32)..Eof).volume(0.7),
            AudioTrack::new("glimt-1.m4a", Second(T_IKON as f32 + 0.05)..Eof).volume(0.5),
            AudioTrack::new("leksakstut-2.m4a", Second(T_TUT as f32)..Eof).volume(0.5),
        ])
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let mut frame = frame;
        let t = frame.seconds() as f64;
        let (sc, kam) = self.stall(t);
        let bild = self.renderer.render(&sc, &kam);
        // en punkt på klotet (eller på ikonen) i bildens px
        let skarm = |nod: NodeId, p: Vec3| kam.project(sc.local_to_world(nod, p), WIDTH as f32, HEIGHT as f32).map_or([2100., 60.], |q| [q.x as f64, q.y as f64]);
        let pa_vag = |s: f32| skarm(self.klot, self.vag.p(s) * 1.004);
        // kritan: in uppifrån höger, spetsen i vägens ände medan den ritar, sedan väntar den på fri yta till höger och flyger ut
        let tider = kr::Tider { inn: [T_RIT[0] - 0.45, T_RIT[0]], rit: T_RIT, vanta: [T_RIT[1], T_RIT[1] + 0.8], ut: [T_TUT + 0.1, T_TUT + 0.9] };
        let kritan = kr::krita_fas_fran(t, &tider, pa_vag(S_RIT0), pa_vag(self.s_krita(t)), pa_vag(self.slut), [1700., 330.], [2100., 60.])
            .map(|f| kr::krita_bild(ctx, f.x, f.y, f.v, 0.36));
        let mitt = skarm(self.ikon, vec3(0., KORT_H * 0.5, 0.));
        let titel = self.titel(&mut frame, ctx, t);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE3F6" /><stop offset="1" stop-color="#E4F4FB" /></linearGradient>
                <filter id="korn" x="0" y="0" width="1" height="1">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="5" />
                    <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 0.9" />
                </filter>
                // kritkorn i titeln (som kritYta i Kritans musiks titel): ljusa och mörka streck, bara där det finns färg
                <filter id="krita" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.55 0.06" numOctaves="2" seed="4" result="n" />
                    <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.96  3.5 0 0 0 -1.95" result="ljus" />
                    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.1  0 0 0 0 0.05  0 -3.5 0 0 1.3" result="mork" />
                    <feMerge result="m"><feMergeNode in="ljus" /><feMergeNode in="mork" /></feMerge>
                    <feComposite in="m" in2="SourceAlpha" operator="in" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="url(#himmel)" />
            <rect width="1920" height="1080" filter="url(#korn)" opacity="0.16" />
            <image href={bild.href()} x="0" y="0" width="1920" height="1080" />
            {kr::glimt(t, T_IKON, mitt, 190., 6, 40.)}
            {titel}
            {Svgr::from(kritan)}
        </svg>)
    }
}
