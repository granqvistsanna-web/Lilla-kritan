//! Gissa bokstaven (format/gissa-bokstaven.md): provet. Runda 1 för varje bokstav i BOKSTAVER, sedan runda 2 ("Var är B?").
//! Bokstavens bild och kontur är ABC väskans (alfabet/abc-vaska/<b>/media/bokstav.png, data/bokstav-kontur.json), kritan ritar den som
//! där (kritan::kritan_ritar), ansiktet är hörnmärkets (abc-vaska/motor/src/market.rs) och kompisen är filmens figur (kritan::v2).
//! Tiderna räknas ur röstfilernas längder. Rendera: bash ../prov.sh. Tiderna: cargo run --release -- tid
//! BOKSTAV=a ger bara runda 1 för den bokstaven, som inslag i en mix: bash ../inslag.sh a
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, Duration, EncoderOptions, FFramesContext, Frame, MediaDirectory, MediaProvider, RenderOptions, Svgr, Video, cli, svgr};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{kritan_ritar::{self, Drag, Kritan, Ruta, Tider}, ljud::{self, Ljud}, rigg::{Rigg, mix, mjuk, puls}, ror::{Fp, Ror}, v2};
use serde_json::{Value, json};
use std::{f64::consts::PI, process::ExitCode};

type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;
/// repots rot. HUVUD vid bygget: huvudmappen, när koden byggs i ett arbetsträd utan ljud och bilder
const ROT: &str = match option_env!("HUVUD") { Some(r) => r, None => concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..") };
const ALDRIG: f64 = 1e5;    // starten för de rundor som inte är med när BOKSTAV är satt
const ALF: &str = "assets/ljud/roster/alfabet";
const VASKA: &str = "produktion/youtube/alfabet/abc-vaska";
const VEM: &str = "assets/ljud/roster/vem-later-sa-1.m4a";     // "Vem låter så?"
const FRAGA: &str = "assets/ljud/roster/vad-blir-det-1.m4a";   // "Vad blir det?", tills "Vilken bokstav är det?" är inspelad
const PAPPER: &str = "#FBF7EE";
const BRUN: &str = "#6B3F1D";

// ---- måtten i bild (1920 × 1080) ----
const MARK: f64 = 905.;     // där kompisen står
const BY: f64 = 600.;       // bokstavens mitt
const BD: f64 = 720.;       // bokstavsbildens sida (512 px i filen): bokstaven blir ca 590 px hög, 55 % av bilden
const FS: f64 = 0.62;       // kompisen: riggpx → bild
const XV: f64 = 400.;       // kompisen bredvid bokstaven, till vänster
const UTE_V: f64 = -460.;   // utanför bild till vänster
const KIK: [f64; 2] = [2200., 1850.];   // kompisen kikar in från högerkanten: gömd, framme
const PAUS: f64 = 4.0;      // gisspausen, aldrig kortare
const KS: f64 = 0.4125;     // kritans skala (kritan_ritar KS)
// runda 2: märkena
const MX: [f64; 2] = [660., 1260.];
const MY: f64 = 530.;
const MR: f64 = 185.;
const RATT: usize = 1;      // "Var är B?": aldrig först i raden

/// en bokstav: mappen i abc-vaska, kritans linje, ansiktet (HUVUD_M), tonerna [ja, glad, undrar], Malins rader [nu ritar kritan, bokstaven X,
/// ordet, X börjar på bokstaven X], kompisen (mappen i assets/karaktarer, delarnas mapp där), kompisens läte (det barnet gissar på, utan ord) och fniss
struct B { b: &'static str, kontur: &'static str, linje: &'static str, huvud: [f64; 4], toner: [&'static str; 3], rader: [&'static str; 4], mapp: &'static str, delar: &'static str, lat: &'static str, fniss: &'static str }
const BOKSTAVER: [B; 2] = [
    B { b: "a", kontur: include_str!("../../../../alfabet/abc-vaska/a/data/bokstav-kontur.json"), linje: "#B3201C", huvud: [0., -95., 42., 52.],
        toner: ["abc-a-recept-3/a-ja", "abc-a-recept-3/a-glad", "abc-a-recept-3/a-undrar"],
        rader: ["abc-a-recept-3/n-nu-ritar", "abc-a-recept-3/p-bokstaven-a", "abc-a-recept-3/p-apa", "abc-a-recept-3/p-apa-a"],
        mapp: "apan-alfons", delar: "premium/cut", lat: "apa-1", fniss: "hej-babbel-3" },
    B { b: "b", kontur: include_str!("../../../../alfabet/abc-vaska/b/data/bokstav-kontur.json"), linje: "#1F5AA8", huvud: [-15., -150., 54., 68.],
        toner: ["abc-b-recept-3/x-ja", "abc-b-recept-3/x-glad", "abc-b-recept-3/x-undrar"],
        rader: ["abc-b-recept-3/n-nu-ritar", "abc-b-recept-3/p-bokstaven-b", "abc-b-recept-3/p-bjorn", "abc-b-recept-3/p-bjorn-b"],
        mapp: "bjornen-bulle", delar: "premium/cut-tunn", lat: "brum-glad-2", fniss: "brum-fniss-1" },
];
fn rost(n: &str) -> String { format!("{ALF}/{n}.m4a") }
fn langd(fil: &str) -> f64 { ljud::probe(&format!("{ROT}/{fil}")).0 }
fn fxfil(namn: &str) -> String { format!("assets/ljud/effekter/{}/{namn}.m4a", namn.rsplit_once('-').unwrap().0) }
fn fx(namn: &str, t: f64, vol: f64) -> Value { json!({ "fil": fxfil(namn), "t": t, "vol": vol }) }
/// ett läte, högst l s långt
fn lat(namn: &str, t: f64, vol: f64, l: f64) -> Value { json!({ "fil": fxfil(namn), "t": t, "vol": vol, "langd": l, "fade": 0.3 }) }
fn kl(x: f64) -> f64 { x.clamp(0., 1.) }

/// runda 1 i tid. Gissa bokstaven: kritan ritar, frågan, pausen, svaret, tonen, namnet. Gissa ljudet: kompisen hörs utanför bild, bokstaven
/// undrar, "Vem låter så?", pausen (med lätet en gång till), kompisen kikar in från höger och ordet sägs. Buset: bokstaven tittar kvar åt höger,
/// kompisen smyger in från vänster och hoppar fram med sitt läte (bu), de fnissar, raden, hoppet, ut åt vänster
struct R1 { t0: f64, nu: f64, rit: [f64; 2], fraga: f64, svar: f64, ton: f64, d_ton: f64, namn: f64, lat: [f64; 2], d_lat: f64, undrar: f64, vem: f64, kik: [f64; 2], ord: f64,
    smyg: [f64; 2], bu: f64, rad: f64, hopp: f64, ut: [f64; 2], slut: f64 }
impl R1 {
    fn ny(t0: f64, b: &B) -> R1 {
        let [d_nu, d_namn, d_ord, d_rad] = b.rader.map(|r| langd(&rost(r)));
        let (d_ton, d_lat) = (langd(&rost(b.toner[0])), langd(&fxfil(b.lat)).min(1.6));
        let nu = t0 + 0.5;
        let rit = [nu + d_nu - 0.4, nu + d_nu + 2.6];   // kritan börjar när repliken tar slut
        let fraga = rit[1] + 0.5;
        let svar = fraga + langd(FRAGA) + PAUS;
        let ton = svar + 0.8;
        let namn = ton + d_ton + 0.6;
        let lat1 = namn + d_namn + 0.8;
        let undrar = lat1 + d_lat + 0.1;
        let vem = undrar + 0.65;
        let paus = vem + langd(VEM);
        let ord = paus + PAUS + 0.9;                     // ordet när kompisen har kikat fram
        let kik = [paus + PAUS, ord + d_ord + 0.5];
        let smyg = [kik[1] + 0.6, kik[1] + 2.6];
        let bu = smyg[1] + 0.5;
        let rad = bu + 2.7;
        let hopp = rad + d_rad - 0.45;                   // hoppets topp på sista ordet
        let ut = [rad + d_rad + 0.9, rad + d_rad + 2.9];
        R1 { t0, nu, rit, fraga, svar, ton, d_ton, namn, lat: [lat1, paus + 1.4], d_lat, undrar, vem, kik, ord, smyg, bu, rad, hopp, ut, slut: ut[0] + 3.2 }
    }
    /// bokstaven när den lever: (x, hopp i px, blicken −1–1, munnen 0–1)
    fn bokstav(&self, t: f64) -> (f64, f64, f64, f64) {
        let ut = kl((t - self.ut[0] - 0.6) / 2.0);
        let skutt = if ut > 0. && ut < 1. { 46. * (PI * 5. * ut).sin().abs() } else { 0. };
        let hopp = 30. * puls(t, self.ton, self.ton + 0.4) + 50. * puls(t, self.bu + 0.15, self.bu + 0.6) + 34. * puls(t, self.hopp - 0.25, self.hopp + 0.25) + skutt;
        // den tittar dit det lät (höger) och märker inte kompisen bakom sig förrän den hoppar fram
        let blick = 0.8 * kl((t - self.lat[0] - 0.3) / 0.3) - 1.6 * kl((t - self.bu - 0.15) / 0.15);
        let mun = puls(t, self.ton - 0.04, self.ton + self.d_ton.min(0.7)).max(puls(t, self.undrar - 0.04, self.undrar + 0.35)).max(puls(t, self.bu + 0.15, self.bu + 1.0));
        (960. - (960. - UTE_V + 80.) * ut.powf(1.3), hopp, blick, mun)
    }
}
/// runda 2 i tid: märkena landar, frågan, pausen, kritans ring, tonen, "Där är den!", ut
struct R2 { t0: f64, m: [f64; 2], fraga: f64, d_fraga: f64, ring: [f64; 2], ton: f64, d_ton: f64, dar: f64, ut: f64, slut: f64 }
impl R2 {
    fn ny(t0: f64) -> R2 {
        let m = [t0 + 0.6, t0 + 1.9];
        let (fraga, d_fraga) = (m[1] + 1.6, 1.3);        // textremsa tills raden är inspelad
        let svar = fraga + d_fraga + PAUS;
        let ring = [svar + 0.8, svar + 2.0];
        let (ton, d_ton) = (ring[1] + 0.15, langd(&rost(BOKSTAVER[RATT].toner[1])));
        let dar = ton + d_ton + 0.6;
        let ut = dar + 2.0;
        R2 { t0, m, fraga, d_fraga, ring, ton, d_ton, dar, ut, slut: ut + 1.2 }
    }
}

struct Film { bara: Option<usize>, r1: Vec<R1>, r2: R2, rigg: Vec<Rigg>, kritan: Kritan<'static>, ring: (Vec<Drag>, [f64; 4]), ljud: Vec<Ljud> }
impl Film {
    fn ny() -> Film {
        let mut r1: Vec<R1> = vec![];
        let bara = std::env::var("BOKSTAV").ok().map(|v| BOKSTAVER.iter().position(|b| b.b == v).expect("BOKSTAV finns inte i BOKSTAVER"));
        for (i, b) in BOKSTAVER.iter().enumerate() {
            let t0 = match bara { Some(j) => if i == j { 0. } else { ALDRIG }, None => r1.last().map_or(0., |r| r.slut) };
            r1.push(R1::ny(t0, b));
        }
        let r2 = R2::ny(if bara.is_some() { ALDRIG } else { r1.last().unwrap().slut });
        // kritan ritar bokstavens kontur i ett drag och bilden fylls i inifrån på svaret
        let mut kritan = Kritan::new();
        let s = BD / 512.;
        for (r, b) in r1.iter().zip(&BOKSTAVER) {
            kritan.teckning(&format!("bokstav-{}", b.b), &format!("bokstav-{}.png", b.b), &kritan_ritar::kontur(b.kontur), Ruta { ox: 0., oy: 0., w: 512., h: 512., W: 512., H: 512. },
                move |_| [s, 0., 0., s, 960. - 256. * s, BY - 256. * s],
                Tider { inn: [r.rit[0] - 0.9, r.rit[0] - 0.1], rit: r.rit, vanta: [r.rit[1], r.rit[1] + 1.0], ut: [r.svar + 0.9, r.svar + 1.7] }, [r.svar, r.svar + 0.7], [520., -150.], b.linje);
        }
        // ringen runt rätt märke: en cirkel medurs från toppen
        let (cx, cy, r, k) = (MX[RATT], MY, MR + 48., (MR + 48.) * 0.5523);
        let ring = kritan_ritar::mat(&[format!("M{cx} {} C{} {} {} {} {} {cy} C{} {} {} {} {cx} {} C{} {} {} {} {} {cy} C{} {} {} {} {cx} {}",
            cy - r, cx + k, cy - r, cx + r, cy - k, cx + r, cx + r, cy + k, cx + k, cy + r, cy + r, cx - k, cy + r, cx - r, cy + k, cx - r, cx - r, cy - k, cx - k, cy - r, cy - r)]);
        let mut f = Film { rigg: BOKSTAVER.iter().map(|b| v2::rigg(b.mapp).expect("figurens feature")).collect(), ljud: vec![], bara, r1, r2, kritan, ring };
        f.ljud = ljud::las(&serde_json::to_string(&f.ljudlista()).unwrap(), ROT);
        for l in &mut f.ljud { l.namn = l.fil.replace('/', "_"); }   // A och B har röstfiler med samma namn
        f
    }
    fn langd(&self) -> f64 { self.bara.map_or(self.r2.slut, |i| self.r1[i].slut) }

    fn ljudlista(&self) -> Vec<Value> {
        let mut l = vec![json!({ "fil": "assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a", "t": 0., "vol": 0.12, "langd": self.langd(), "loop": true, "fade": 2.0 })];
        let tal = |fil: String, t: f64| json!({ "fil": fil, "t": t, "vol": 2.5 });
        let ton = |n: &str, t: f64| json!({ "fil": rost(n), "t": t, "vol": 1.6 });
        for (i, (r, b)) in self.r1.iter().zip(&BOKSTAVER).enumerate() {
            l.extend([tal(rost(b.rader[0]), r.nu), tal(rost(&format!("abc-{}-recept-3/p-hmm", b.b)), r.rit[0] + 1.0), tal(FRAGA.into(), r.fraga), tal(rost(b.rader[1]), r.namn), tal(rost(b.rader[3]), r.rad)]);
            l.push(json!({ "fil": format!("assets/ljud/effekter/krita-ritar/krita-ritar-{}.m4a", 1 + i % 2), "t": r.rit[0], "vol": 0.7, "langd": r.rit[1] - r.rit[0] }));
            l.extend([fx("pop-1", r.svar, 0.5), fx("ding-1", r.svar + 0.05, 0.6), ton(b.toner[0], r.ton)]);
            // gissa ljudet: lätet, bokstaven undrar, frågan, lätet igen i pausen, fnisset när kompisen kikar fram och ordet
            l.extend([lat(b.lat, r.lat[0], 0.8, r.d_lat), ton(b.toner[2], r.undrar), tal(VEM.into(), r.vem), lat(b.lat, r.lat[1], 0.7, r.d_lat), lat(b.fniss, r.kik[0] + 0.3, 0.6, 0.9), tal(rost(b.rader[2]), r.ord)]);
            // buset: tåsteg, lätet när den hoppar fram, bokstavens glada ton och fnisset
            let mut t = r.smyg[0] + 0.1; let mut n = 0; while t < r.smyg[1] - 0.2 { l.push(fx(&format!("smyg-{}", 1 + n % 5), t, 0.5)); n += 1; t += 0.33; }
            l.extend([lat(b.lat, r.bu, 0.9, 1.2), ton(b.toner[1], r.bu + 0.45), lat(b.fniss, r.bu + 1.3, 0.7, 1.2)]);
            let mut t = r.ut[0] + 0.15; let mut n = 0; while t < r.ut[1] - 0.3 { l.push(fx(&format!("steg-{}", 1 + n % 4), t, 0.4)); n += 1; t += 0.32; }
        }
        let r = &self.r2;
        for (i, b) in BOKSTAVER.iter().enumerate() { l.extend([fx(&format!("pop-{}", i + 1), r.m[i], 0.7), ton(b.toner[1], r.m[i] + 0.15)]); }
        l.push(json!({ "fil": "assets/ljud/effekter/krita-ritar/krita-ritar-2.m4a", "t": r.ring[0], "vol": 0.7, "langd": r.ring[1] - r.ring[0] }));
        l.extend([fx("ding-2", r.ring[1], 0.6), ton(BOKSTAVER[RATT].toner[1], r.ton), tal(rost(&format!("abc-{}-recept-3/n-dar-ar-den", BOKSTAVER[RATT].b)), r.dar)]);
        l.retain(|x| x["t"].as_f64().unwrap() < self.langd());
        l
    }

    /// kompisen i runda 1: var den står, hur den lutar (grader) och hur
    fn kompis(&self, i: usize, r: &R1, t: f64) -> Option<(f64, f64, Fp)> {
        let m = Ror::ny(&self.rigg[i], BOKSTAVER[i].mapp);
        if t >= r.kik[0] && t < r.kik[1] {   // kikar in från högerkanten, lutad in i bilden
            let k = mjuk(kl((t - r.kik[0]) / 0.45)) * mjuk(kl((r.kik[1] - t) / 0.45));
            return Some((mix(KIK[0], KIK[1], k), -9. * k, m.stilla("fnissig", "neutral", t)));
        }
        if t < r.smyg[0] || t >= r.ut[1] { return None; }
        let ga = |x0: f64, x1: f64, [a, e]: [f64; 2]| { let (f, mut p) = m.gang(x0, x1, e - a, t - a); let x = p.x; p.x = 0.; (x, (f, p)) };
        let hopp = |topp: f64| { let h = topp - 0.85; if t >= h && t < h + 1.65 { m.rorelse("hoppa", t - h) } else { None } };   // hoppa(): i luften 0,35–1,35 s in
        let (x, fp) = if t < r.smyg[1] { ga(UTE_V, XV, r.smyg) } else if t >= r.ut[0] { ga(XV, UTE_V, r.ut) }
            else if let Some(fp) = hopp(r.bu + 0.5).or_else(|| hopp(r.hopp)) { (XV, fp) }
            else if t >= r.bu + 1.3 && t < r.bu + 2.5 { (XV, m.rorelse("skratta", t - r.bu - 1.3).unwrap_or_else(|| m.stilla("jatteglad", "neutral", t))) }
            else { (XV, m.stilla(if t < r.bu { "fnissig" } else { "glad" }, "neutral", t)) };
        Some((x, 0., fp))
    }
    fn runda1<'a>(&self, c: C<'_, 'a, '_>, i: usize, t: f64) -> S<'a> {
        let (r, b) = (&self.r1[i], &BOKSTAVER[i]);
        let mut v: Vec<S<'a>> = vec![];
        if t >= r.svar + 0.7 {
            let (x, hopp, blick, mun) = r.bokstav(t);
            if x > UTE_V { v.extend([skugga(x, 897., 200. * (1. - hopp / 260.)), bokstav(c, b, x, BY - hopp, BD, 1.5 * (1.3 * t).sin(), blick, mun, t)]); }
        }
        if let Some((x, lut, (f, p))) = self.kompis(i, r, t) {
            let inne = v2::rita_med(b.mapp, c, &f, &p, FS, t, v2::VB, &Default::default()).expect("figurens feature");
            v.extend([skugga(x, MARK + 2., 170.), svgr!(<g transform={format!("translate({x:.2} {MARK}) rotate({lut:.2}) scale({FS}) translate({} {})", v2::VB.0 - 512., v2::VB.1 - self.rigg[i].fotter)}>{inne}</g>)]);
        }
        svgr!(<g>{v}</g>)
    }
    fn runda2<'a>(&self, c: C<'_, 'a, '_>, t: f64) -> S<'a> {
        let r = &self.r2;
        let op = 1. - kl((t - r.ut) / 0.3);
        let marken: Vec<S<'a>> = BOKSTAVER.iter().enumerate().map(|(i, b)| {
            let ratt = i == RATT;
            let hopp = if ratt { 34. * puls(t, r.ton - 0.05, r.ton + 0.4) + 22. * puls(t, r.dar + 0.2, r.dar + 0.6) } else { 0. };
            let blick = if ratt { 0. } else { 0.8 * kl((t - r.ring[0]) / 0.3) };   // det andra märket tittar dit kritan ritar
            let mun = puls(t, r.m[i] + 0.1, r.m[i] + 0.55).max(if ratt { puls(t, r.ton - 0.04, r.ton + r.d_ton.min(0.7)) } else { 0. });
            marke(c, b, MX[i], MY - hopp, t - r.m[i], [-4., 5.][i], blick, mun, t)
        }).collect();
        // ringen: kritan in uppifrån höger, ett varv, väntar och flyger ut
        let k = kritan_ritar::ritfart((t - r.ring[0]) / (r.ring[1] - r.ring[0]));
        let rb = kritan_ritar::bana("ring", &self.ring.0, self.ring.1, BOKSTAVER[RATT].linje, k, t, 14.);
        let tid = Tider { inn: [r.ring[0] - 0.8, r.ring[0]], rit: r.ring, vanta: [r.ring[1], r.ring[1] + 0.9], ut: [r.ut - 0.2, r.ut + 0.6] };
        let krita = kritan_ritar::krita_fas(t, &tid, rb.start, rb.spets, rb.slut, [MX[RATT] + 380., MY - 190.]).map(|f| kritan_ritar::krita_bild(c, f.x, f.y, f.v, KS));
        let ring = if k > 0. { rb.html } else { None };
        svgr!(<g><g opacity={op}>{marken}{ring}</g>{kritan_ritar::gnistor(MX[RATT], MY, MR + 90., t - r.ring[1], 4, 34.)}{krita}</g>)
    }
    /// textremsan för en replik som inte är inspelad än
    fn remsa<'a>(&self, t: f64) -> S<'a> {
        let (a, l, text) = (self.r2.fraga, self.r2.d_fraga, "Var är B?");
        if t < a || t > a + l + 0.5 { return Svgr::empty(); }
        let (k, b) = (kl((t - a) / 0.15) * (1. - kl((t - a - l - 0.3) / 0.2)), 80. + 23.5 * text.chars().count() as f64);
        svgr!(<g opacity={k}><rect x={960. - b / 2.} y="952" width={b} height="72" rx="36" fill="#FFFFFF" opacity="0.92" />
            <text x="960" y="1003" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill={BRUN}>{text}</text></g>)
    }
}

fn skugga<'a>(x: f64, y: f64, rx: f64) -> S<'a> { svgr!(<ellipse cx={x} cy={y} rx={rx} ry={rx * 0.1} fill="#5A3714" opacity="0.10" />) }

/// bokstaven med ansikte, mitten i (x, y), bilden d px bred. Ansiktet som hörnmärket i ABC väska (motor/src/market.rs)
#[allow(clippy::too_many_arguments)]
fn bokstav<'a>(c: C<'_, 'a, '_>, b: &B, x: f64, y: f64, d: f64, vick: f64, blick: f64, mun: f64, t: f64) -> S<'a> {
    let bu = 0.78 * d / 660.;                                  // ett bokstavsmått i bild
    let [hx, hy, r, hh] = b.huvud.map(|v| v * bu);
    let blundar = (t * 0.3125).fract() > 0.953;
    let oga = |sida: f64| { let (ex, ey) = (hx + sida * hh + 0.22 * r * blick, hy);
        svgr!(<g><ellipse cx={ex + sida * 0.45 * r} cy={ey + 1.25 * r} rx={0.5 * r} ry={0.3 * r} fill="#FF8FA3" opacity="0.75" />
            <ellipse cx={ex} cy={ey} rx={r} ry={r * if blundar { 0.12 } else { 1. }} fill="#231A16" />
            <circle cx={ex - 0.32 * r * (1. - blick.abs()) + 0.4 * r * blick} cy={ey - 0.35 * r} r={0.4 * r} fill="#fff" opacity={if blundar { 0. } else { 1. }} /></g>) };
    // munnen: leendet, eller öppen med tunga när den säger sin ton
    let (mx, my) = (hx, hy + 2.1 * r);
    let munnen = if mun <= 0.05 { svgr!(<path d={format!("M{} {y} Q{mx} {} {} {y}", mx - 0.95 * r, my + 0.82 * r, mx + 0.95 * r, y = my - 0.18 * r)} fill="none" stroke="#231A16" stroke-linecap="round" stroke-width={0.36 * r} />) }
        else { let (top, h) = (my - 0.3 * r, (0.35 + 1.25 * mun) * r);
            svgr!(<g><path d={format!("M{} {top} Q{mx} {} {} {top} Q{} {b} {mx} {b} Q{} {b} {} {top}Z", mx - 1.15 * r, top + 0.15 * r, mx + 1.15 * r, mx + r, mx - r, mx - 1.15 * r, b = top + h)} fill="#231A16" />
                <ellipse cx={mx} cy={top + 0.72 * h} rx={0.55 * r} ry={0.3 * r} fill="#FF7E8E" /></g>) };
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({vick:.2})")}>
        {c.get_image(&format!("bokstav-{}.png", b.b)).map(|im| svgr!(<image href={im.href()} x={-d / 2.} y={-d / 2.} width={d} height={d} />))}
        {oga(-1.)}{oga(1.)}{munnen}</g>)
}

/// bokstavsmärket (runda 2): filmens vita runda märke med bokstaven, slås upp som ett klistermärke. q: s sedan det landade
#[allow(clippy::too_many_arguments)]
fn marke<'a>(c: C<'_, 'a, '_>, b: &B, x: f64, y: f64, q: f64, tilt: f64, blick: f64, mun: f64, t: f64) -> S<'a> {
    if q < -0.18 { return Svgr::empty(); }
    let (dy, rot, sx, sy) = if q < 0. { let k = 1. + q / 0.18; (-46. * (1. - k * k), 10. * (1. - k), 1.15 - 0.15 * k, 1.15 - 0.15 * k) }
        else { let (s, g) = ((-q * 9.).exp() * (q * 28.).cos(), (1.9 * t + x * 0.01).sin()); (3. * g, 5. * (-q * 6.).exp() * (q * 26.).sin() + 1.2 * g, 1. + 0.12 * s, 1. - 0.14 * s) };
    let s = MR / 105.;
    svgr!(<g transform={format!("translate({x:.2} {:.2}) rotate({:.2}) scale({s:.4}) translate(0 105) scale({sx:.4} {sy:.4}) translate(0 -105)", y + dy * s, tilt + rot)}>
        <circle cy="5" r="108" fill="#5A3714" opacity="0.07" /><circle cy="3" r="106" fill="#5A3714" opacity="0.10" />
        <circle r="105" fill="#FFFFFF" /><circle r="100" fill="#FAF7F1" /><circle r="96" fill="none" stroke="#A06E3C" stroke-opacity="0.14" stroke-width="1.6" />
        {bokstav(c, b, 0., 0., 160., 0., blick, mun, t)}</g>)
}

impl Video for Film {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.langd() as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, c: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = (frame.seconds() as f64 * 30.).round() / 30.;
        let rundor: Vec<S<'a>> = (0..self.r1.len()).filter(|&i| t >= self.r1[i].t0 && t < self.r1[i].slut).map(|i| self.runda1(c, i, t)).collect();
        let tva = if t >= self.r2.t0 { self.runda2(c, t) } else { Svgr::empty() };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs><radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%"><stop offset="55%" stop-color={BRUN} stop-opacity="0" /><stop offset="100%" stop-color={BRUN} stop-opacity="0.10" /></radialGradient></defs>
            <rect width="1920" height="1080" fill={PAPPER} />
            {c.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}
            {rundor}{tva}
            {self.kritan.rita(c, t)}
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {self.remsa(t)}
        </svg>)
    }
}

fn main() -> ExitCode {
    let film = Film::ny();
    // `tid`: när varje steg börjar, för stillbilder och manuset
    if std::env::args().nth(1).as_deref() == Some("tid") {
        for (r, b) in film.r1.iter().zip(&BOKSTAVER) { println!("{}: start {:.2} rit {:.2}-{:.2} fraga {:.2} svar {:.2} ton {:.2} namn {:.2} lat {:.2} vem {:.2} lat {:.2} kik {:.2}-{:.2} ord {:.2} smyg {:.2}-{:.2} bu {:.2} rad {:.2} hopp {:.2} ut {:.2} slut {:.2}",
            b.b, r.t0, r.rit[0], r.rit[1], r.fraga, r.svar, r.ton, r.namn, r.lat[0], r.vem, r.lat[1], r.kik[0], r.kik[1], r.ord, r.smyg[0], r.smyg[1], r.bu, r.rad, r.hopp, r.ut[0], r.slut); }
        let r = &film.r2;
        println!("2: start {:.2} marken {:.2} {:.2} fraga {:.2} ring {:.2}-{:.2} ton {:.2} dar {:.2} ut {:.2} slut {:.2}", r.t0, r.m[0], r.m[1], r.fraga, r.ring[0], r.ring[1], r.ton, r.dar, r.ut, r.slut);
        return ExitCode::SUCCESS;
    }
    // `provtider`: en stillbild ur varje steg i första rundan 1 och i runda 2, till `frame`
    if std::env::args().nth(1).as_deref() == Some("provtider") {
        let (r, q) = (&film.r1[film.bara.unwrap_or(0)], &film.r2);
        let tider = [r.rit[0] + 1.5, r.svar - 2., r.svar + 0.4, r.ton + 0.3, r.undrar + 0.15, r.kik[0] + 1.0, r.smyg[0] + 1.2, r.bu - 0.1, r.bu + 0.5, r.bu + 1.8, r.hopp, r.ut[0] + 1.2,
            q.m[1] + 0.6, q.fraga + 3., q.ring[0] + 0.6, q.ton + 0.3, q.dar + 0.3];
        println!("{}", tider.iter().filter(|&&t| t < film.langd()).map(|t| format!("{t:.2}s")).collect::<Vec<_>>().join(","));
        return ExitCode::SUCCESS;
    }
    // bilderna länkas in i ljudmappen (MediaDirectory läser en platt mapp)
    let mapp = ljud::ljudmapp(&film.ljud, ROT, "gissa-bokstaven");
    let lank = |fran: String, namn: &str| { let _ = std::os::unix::fs::symlink(format!("{ROT}/{fran}"), mapp.join(namn)); };
    lank("assets/rekvisita/krita-rod/cut/krita-rod-tunn.png".into(), "krita-rod-tunn.png");
    lank(format!("{VASKA}/a/media/papper-textur.png"), "papper-textur.png");
    lank(format!("{VASKA}/a/media/fredoka-600.ttf"), "fredoka-600.ttf");
    for b in &BOKSTAVER {
        lank(format!("{VASKA}/{}/media/bokstav.png", b.b), &format!("bokstav-{}.png", b.b));
        let delar = format!("assets/karaktarer/{}/{}", b.mapp, b.delar);
        for f in std::fs::read_dir(format!("{ROT}/{delar}")).expect("figurens delar").flatten() { let n = f.file_name().to_string_lossy().to_string(); if n.ends_with(".png") { lank(format!("{delar}/{n}"), &n); } }
    }
    let mediamapp = MediaDirectory::read_folder(mapp).expect("mediamappen");
    let media = mediamapp.process_media_source().expect("media");
    let gpu = SkiaMetalCtx::new(Film::WIDTH, Film::HEIGHT).expect("GPU");
    cli::new(&film, RenderOptions { media: Some(&media as &dyn MediaProvider),
        video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"), codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() },
        ..Default::default() })
        // OnePipeline: MaxPerformance ger enstaka fel bildrutor, se format/fframes.md
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia"))
        .run()
}
