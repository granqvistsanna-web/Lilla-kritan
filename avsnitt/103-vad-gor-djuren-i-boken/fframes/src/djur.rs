//! 103 Vad gör djuren? Djurens plats, uttryck och pose per rad, ur storyboardens kort (rader.mjs: st.k = [[kort, x, z, y]]).
//! Varje kort blir ett djur och en handling (Akt). Handlingen pågår hela raden, så att barnet ser den under gisspausen.
//! Kaninen = kritan::kanel, lammet = kritan::ludde, kycklingen = kritan::pip, alla lika stora (FH, Sanna 21/12).
use kritan::rader::{Rad, bump};
use kritan::rigg::{Ansikte, Pose, Rigg, StegTal, mix, mjuk, vink};
use std::f64::consts::PI;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Djur { Kanin, Lamm, Kyc }

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Akt {
    /// hoppar på stället, höjden ur kortets y
    Hopp(f64), Land,
    Vinka, VinkaIn,
    Ga, Star,
    Springa,
    Klappa, KlappaSkratt,
    Dansa, DansaIn,
    Stege, Aka, Topp,
    Grav,
    Gommer, Tittar,
    Sitter,
    Glad, Jubel, Hej,
}

/// `fran` = [x, z] där djuret stod när raden började (fylls i video.rs, så att det går dit i stället för att hoppa)
#[derive(Clone, Copy, Debug)]
pub struct Fig { pub d: Djur, pub akt: Akt, pub x: f64, pub z: f64, pub y: f64, pub fran: [f64; 2] }

/// "En gång till" (44–53): samma bild som raden handlingen hade första gången, så att de andra djuren står där de stod då
pub fn samling(id: &str) -> Option<&'static str> {
    Some(match id { "44" => "03", "45" => "07", "46" => "11", "47" => "15", "48" => "19", "49" => "26", "50" => "28", "51" => "31", "52" => "37", "53" => "42", _ => return None })
}

/// varje djur har sin plats på lekplatsen och kameran glider mellan dem (Sanna 21/12 "try the animals at different spots with camera moves"):
/// kaninen framför trädet, kycklingen vid gungan, lammet går från stegen till mitten och dansar där, radion till höger om lammet
pub const KANIN_X: f64 = 0.3;
pub const KYC: [f64; 2] = [0.8, 0.22];
/// (22/12: börjar vid kanans slut i stället för vid stegen, så att det syns att lammet går någonstans)
pub const LAMM_GANG: [f64; 2] = [-0.28, 0.42];
/// radion [x, z]: till höger om lammet som dansar, kaninen dansar till vänster
pub const RADIO: [f64; 2] = [0.64, 0.17];
/// rutschkanan: toppen (kycklingen sitter där) och slutet (landar), [x, z, y över sidan]
pub const TOPP: [f64; 3] = [0.03, 0.09, 0.2];
pub const SLUT: [f64; 3] = [-0.37, 0.14, 0.0];
pub const STEGE_X: f64 = 0.06;
/// åket: 1,3 s från toppen till slutet
pub const AK: f64 = 1.3;
/// kaninen hoppar in i sandlådan (rad 31) på 1,5 s och börjar gräva sedan
pub const INN_SAND: f64 = 1.5;
/// kaninens fötter nere i sanden när den gräver: mitt på lådans sandyta i bilden, bakom sandhögen (video.rs SANDHOG) som döljer dem
/// (Sanna 22/12 "dig feet down in sand", "bunny placement inside looks bad")
pub const SAND_Y: f64 = 0.078;
/// strax framför sandlådans kort (z 0,1), så att lådan aldrig skär av kaninen
pub const SAND_Z: f64 = 0.105;
/// så långt ner lammet hukar när det gömmer sig (ner i gräset bakom busken, kan inte synas)
pub const GOMD: f64 = 0.0;
/// språnget går framför bollen och traktorn
pub const SPRING_Z: f64 = 0.36;
/// armen med spaden i vila: tassen lågt vid sidan, så att bladet står i sanden
pub const SPADARM: f64 = -10.;
/// fötterna dras upp bakom sandhögen, annars sticker deras vita kant fram på lådans kant
pub const SANDBEN: f64 = 30.;

/// korten i en rad → djuren (kort.html: fig(namn, dx, …))
pub fn ur_rad(st: &serde_json::Value, id: &str) -> Vec<Fig> {
    let mut ut = vec![];
    let Some(k) = st["k"].as_array() else { return ut };
    for c in k {
        let n = c[0].as_str().unwrap_or("");
        let g = |i: usize| c.get(i).and_then(|v| v.as_f64()).unwrap_or(0.);
        let (x, z, y) = (g(1), g(2), g(3));
        let f = |d, akt, dx: f64| Fig { d, akt, x: x + dx, z, y, fran: [x + dx, z] };
        let pa = |d, akt, px: f64, pz: f64| Fig { d, akt, x: px, z: pz, y, fran: [px, pz] };
        let l = LAMM_GANG[1];
        use Akt::*; use Djur::*;
        match n {
            "k-hopp" => ut.push(pa(Kanin, Hopp(y), KANIN_X, 0.24)),
            "k-land" => ut.push(pa(Kanin, Land, KANIN_X, 0.24)),
            "k-springer" | "k-springer-nara" => ut.push(f(Kanin, Springa, 0.)),
            // mitt i sanden, inte vid framkanten (Sanna 21/12 "place bunny more in sandbox")
            "k-grav" | "k-grav-sand" => { let mut g = f(Kanin, Grav, 0.); g.z = SAND_Z; g.fran[1] = SAND_Z; g.y = SAND_Y; ut.push(g); }
            "c-vinkar" => ut.push(pa(Kyc, Vinka, KYC[0], KYC[1])),
            // kaninen hoppar från sin plats bort till kycklingen och vinkar
            "c-vinkar-k" => { ut.push(pa(Kyc, Vinka, KYC[0], KYC[1])); ut.push(pa(Kanin, VinkaIn, KYC[0] - 0.22, 0.24)); }
            "c-klappar" => ut.push(pa(Kyc, Klappa, KYC[0], KYC[1])),
            "c-klappar-2" => ut.push(pa(Kyc, KlappaSkratt, KYC[0], KYC[1])),
            "c-stege" => ut.push(f(Kyc, Stege, 0.)),
            "c-sand" => ut.push(f(Kyc, Aka, 0.)),
            "c-topp" => ut.push(f(Kyc, Topp, 0.)),
            "c-sitter" => ut.push(f(Kyc, Sitter, 0.)),
            "l-gar" | "l-gar-2" => ut.push(pa(Lamm, if matches!(id, "22a" | "22b") { Star } else { Ga }, l, 0.24)),
            "l-dansar" => ut.push(pa(Lamm, Dansa, l, 0.24)),
            // i samlingen (49) dansar båda redan, utan att kaninen hoppar in
            "lk-dansar" => { ut.push(pa(Lamm, Dansa, l, 0.24)); ut.push(pa(Kanin, if id == "49" { Dansa } else { DansaIn }, l - 0.23, 0.24)); }
            "l-gommer" => ut.push(f(Lamm, Gommer, -0.025)),
            "l-tittar" => ut.push(f(Lamm, Tittar, 0.)),
            // 02: djuren poppar upp på sina egna platser och står kvar där (Sanna 21/12 "all animals vanish");
            // 43: alla står kvar där de var (inga kort, de vilar), 54: alla tillsammans
            "alla-hej" if id == "02" => { ut.push(pa(Kanin, Hej, KANIN_X, 0.24)); ut.push(pa(Lamm, Hej, LAMM_GANG[0], 0.24)); ut.push(pa(Kyc, Hej, KYC[0], KYC[1])); }
            "alla-glad" if id == "43" => {}
            "alla-glad" | "alla-hej" => {
                let a = if n == "alla-hej" { Hej } else if id == "54b" { Jubel } else { Glad };
                // 0,05 till vänster om storyboarden och kycklingen lite närmare, så att den inte skymmer radion (Sanna 21/12)
                ut.push(f(Kanin, a, -0.34)); ut.push(f(Lamm, a, -0.08)); ut.push(f(Kyc, a, 0.15));
            }
            _ => {}
        }
    }
    ut
}

/// det som är gemensamt för alla rader: musikens start (dansen i takt) och lammets gång
pub struct Tid {
    pub musik: f64,
    /// starten på 11, 12, 13, 14 och 15
    pub gang: [f64; 5],
}
impl Tid {
    /// lammets gång 11–14: [x, stegens fas]. Jämn takt till 14 ("går långsamt"), sedan halva farten
    fn gangen(&self, t: f64) -> [f64; 2] {
        const X: [f64; 5] = [LAMM_GANG[0], 0.0, 0.14, 0.31, LAMM_GANG[1]];
        let g = &self.gang;
        let i = (0..4).rposition(|i| t >= g[i]).unwrap_or(0);
        let k = ((t - g[i]) / (g[i + 1] - g[i])).clamp(0., 1.);
        [mix(X[i], X[i + 1], k), 0.7 * (t.min(g[3]) - g[0]) + 0.4 * (t - g[3]).max(0.)]
    }
    /// radions låt (stada-radion): första slaget 0,505 s in, 0,572 s mellan slagen (assets/ljud/musik/README.md)
    pub fn slag(&self, t: f64) -> f64 { (t - self.musik - 0.505) / 0.572 }
}

/// hjalp(L, t, andetag) som 097:s figurer.rs: uttrycket och posen som byggs upp
pub struct H<'r> { pub r: &'r Rigg, pub f: Ansikte, pub p: Pose, pub dingel: Option<[f64; 2]> }
impl<'r> H<'r> {
    pub fn ny(r: &'r Rigg, t: f64, andetag: f64) -> Self {
        let f = r.blanda(&r.neutral(), &r.uttryck("glad"), 0.6);
        let a = (1. - (2. * PI * t / andetag).cos()) / 2.;
        let (f, mut p) = r.vila(&f, &r.pose0(), t);
        p.strack += 0.012 * a; p.bred += 0.006 * a; p.oron = p.oron.map(|o| o - 2. * a);
        H { r, f, p, dingel: None }
    }
    pub fn min(&mut self, n: &str, k: f64) {
        if k > 0.001 { let kk = if n == "jatteglad" || n == "sover" { mjuk(k * 2. - 0.5) } else { k }; self.f = self.r.blanda(&self.f, &self.r.uttryck(n), kk); }
    }
    pub fn titt(&mut self, x: f64, y: f64, k: f64) { self.f.titt = [mix(self.f.titt[0], x, k), mix(self.f.titt[1], y, k)]; }
    pub fn posen(&mut self, n: &str, k: f64) { if k > 0.001 { let q = self.r.pa(&self.p, n); self.p = self.r.blanda_rak(&self.p, &q, k); } }
    fn steg(&mut self, fas: f64, amp: f64, rikt: f64) {
        let (_, ps) = self.r.steg(fas, amp, rikt, (fas * 5.).sin(), &StegTal { luta: 4., boj: true });
        self.p.ben = ps.ben; self.p.ben_y = ps.ben_y; self.p.lyft = ps.lyft; self.p.luta += ps.luta * 0.5;
        // armarna pendlar med stegen (riggens gang/sving), annars hänger de stilla (Sanna 21/12 "fix arms at walking")
        self.p.gang = ps.gang; self.p.sving = ps.sving;
        // bada är riktningsposens "båda armarna på samma sida": av när djuret går, så att det har en arm på var sida
        // (Sanna 22/12 "polish arms for walking, not both to one side")
        self.p.bada = 0.;
        // kaninens och lammets riggar har ingen gång i armarna: de hänger längs kroppen och pendlar växelvis med stegen. Kycklingen har riggens egen gång.
        if self.r.fotter != 950. { self.p.armar = [self.p.armar[0] - 20. + 12. * ps.sving, self.p.armar[1] - 20. - 12. * ps.sving]; }
    }
    fn vinka(&mut self, tl: f64, d: f64) { let (f, p) = vink(&self.f, &self.p, tl, d, true); self.f = f; self.p = p; }
    fn klappa(&mut self, tl: f64, k: f64) {
        let kp = self.r.klappa(tl);
        self.p.fram = [mix(self.p.fram[0], kp.fram[0], k), mix(self.p.fram[1], kp.fram[1], k)]; self.p.hand = mix(self.p.hand, kp.hand, k);
        self.p.armar = [mix(self.p.armar[0], kp.armar[0], k), mix(self.p.armar[1], kp.armar[1], k)]; self.p.klapp = mix(self.p.klapp, kp.klapp, k);
        self.p.arm_y = mix(self.p.arm_y, kp.arm_y, k); self.p.gnista = kp.gnista * k;
    }
    fn nick(&mut self, tl: f64) { let (f, p) = self.r.nick(&self.f, &self.p, tl); self.f = f; self.p = p; }
}

/// ett djur i en bildruta
pub struct Lage {
    /// [x, y över sidan, z]
    pub pos: [f64; 3],
    pub f: Ansikte, pub p: Pose,
    /// damm bakom fötterna (springer): farten i x (världsenheter/s), 0 inget
    pub damm: f64,
    /// spaden i tassen, och skopans fas 0–1 (sanden stänker kring 0,45)
    pub spade: Option<f64>,
    /// sitter på en kant: benens vinklar. video.rs ritar dem framför magen (låren och de hängande fötterna)
    pub dingel: Option<[f64; 2]>,
}

/// hoppen på stället: (höjden, perioden) ur kortets y
fn hopptal(y: f64) -> (f64, f64) { if y > 0.1 { (0.13, 1.1) } else if y < 0.04 { (0.055, 0.8) } else { (0.085, 0.9) } }

/// kaninens hopp i en rad, till ljudet: (perioden, antalet hopp). Varje avstamp och varje landning hörs (Sanna 22/12 "sound effect on jump")
pub fn hoppen(f: &Fig, d: f64) -> Option<(f64, usize)> {
    match f.akt {
        Akt::Hopp(y) => { let per = hopptal(y).1; Some((per, (d / per).ceil() as usize)) }
        Akt::VinkaIn => Some((0.5, 3)),
        Akt::DansaIn => Some((0.47, 3)),
        _ => None,
    }
}

/// hoppets fas: höjden 0–1 och u i hoppet
fn hopp(t: f64, period: f64) -> (f64, f64) { let u = (t / period).rem_euclid(1.); ((PI * u).sin().max(0.), u) }

/// åket: u 0–1 längs rutschkanan → [x, y, z]
/// kanans ovankant i världen [x, y över sidan], mätt i rutschkana-rod-v2.png (röda pixlarnas överkant var 80:e px, kortet 0,26 högt vid RK x −0,12)
const KANA: [[f64; 2]; 11] = [[TOPP[0], TOPP[2]], [-0.03, 0.225], [-0.078, 0.222], [-0.114, 0.201], [-0.15, 0.157], [-0.186, 0.102], [-0.222, 0.065],
    [-0.258, 0.051], [-0.295, 0.049], [-0.33, 0.044], [SLUT[0], SLUT[2]]];
pub fn aka(u: f64) -> [f64; 3] {
    let u = u.clamp(0., 1.);
    let x = mix(TOPP[0], SLUT[0], u);
    let i = KANA.iter().rposition(|p| p[0] >= x).unwrap_or(0).min(KANA.len() - 2);
    let (a, b) = (KANA[i], KANA[i + 1]);
    let y = mix(a[1], b[1], ((x - a[0]) / (b[0] - a[0])).clamp(0., 1.));
    let fot = if i == 0 || i == KANA.len() - 2 { 0. } else { 0.015 };   // sitter i kanan, fötterna strax under kanten
    [x, (y - fot).max(0.), mix(TOPP[1], SLUT[1], u)]
}

pub fn lage(r: &Rigg, fig: &Fig, rad: &Rad, t: f64, td: &Tid) -> Lage {
    use Akt::*;
    let (tl, re) = (t - rad.s, rad.s + rad.d);
    let m = rad.s + rad.malin.first().map_or(0.6, |m| m.1);   // Malins replik börjar
    let mut h = H::ny(r, t, if fig.d == Djur::Kyc { 3.0 } else { 4.0 });
    let mut pos = [fig.x, fig.y.max(0.), fig.z];
    let (mut damm, mut spade) = (0., None);
    match fig.akt {
        Hopp(y) => {
            let (hog, per) = hopptal(y);
            let (k, u) = hopp(tl, per);
            pos[1] = hog * k;
            let tryck = bump(-0.12, 0.12, u.min(1. - u) * per, 0.06);   // hukar vid avstamp och landning
            h.min("jatteglad", 1.); h.posen("hurra", mjuk(k * 1.6));
            h.p.strack += 0.05 * k - 0.07 * tryck; h.p.bred += 0.04 * tryck;
            h.p.oron = h.p.oron.map(|o| o - 22. * (2. * PI * u).sin());   // öronen släpar efter
            // benen (Sanna 21/12 "polish leg animation on jump"): sträcks i avstampet, dras upp under kroppen i luften
            // (lite efter kroppen) och spretar och trycks ihop när fötterna tar emot landningen
            let luft = hopp(tl - 0.06, per).0;
            let ut = bump(0.02 * per, 0.22 * per, u * per, 0.05 * per);
            h.p.ben_y = h.p.ben_y.map(|b| b - 30. * luft);
            h.p.ben = h.p.ben.map(|b| b + 10. * luft - 6. * tryck);
            h.p.ben_s = h.p.ben_s.map(|b| b + 0.14 * ut - 0.12 * tryck - 0.1 * luft);
            // det höga hoppet: kaninen fnissar efter repliken (Sanna 21/12 "add some giggle", fniss-3 i raden)
            if y > 0.1 { let g = mjuk((tl - 2.0) / 0.25); h.min("skrattar", g); h.p.strack += 0.012 * g * (2. * PI * 7. * tl).sin(); }
        }
        Land => {
            let k = 1. - mjuk(tl / 0.35);
            pos[1] = 0.07 * k * k;
            let tryck = bump(0.3, 0.7, tl, 0.12);
            h.min("glad", 1.); h.min("jatteglad", tryck);
            h.p.strack -= 0.07 * tryck; h.p.bred += 0.04 * tryck; h.p.armar = h.p.armar.map(|a| a + 30. * mjuk(tl / 0.6));
        }
        Vinka => { h.min("glad", 1.); h.min("jatteglad", mjuk((tl - 0.3) / 0.4)); h.vinka(tl - 0.15, rad.d + 10.); h.titt(-4., 0., 1.); }
        VinkaIn => {
            // hoppar från sin plats (trädet, till vänster) bort till kycklingen (tre hopp) och vinkar tillbaka
            let ink = mjuk(tl / 1.5); pos[0] = mix(fig.fran[0], fig.x, ink);
            if tl < 1.5 { let (k, _) = hopp(tl, 0.5); pos[1] = 0.05 * k; h.posen("hoger", 1. - mjuk((tl - 1.2) / 0.3)); }
            h.min("jatteglad", 1.); h.titt(12., 0., 1.); h.vinka(tl - 1.55, rad.d + 10.);
        }
        Ga | Star => {
            if fig.akt == Ga {
                // lammet går åt höger genom rad 11–14, en lång väg i stället för fyra kort
                // i samlingen (46) går den en bit fram till mitten i stället för att gå på stället
                let [x, fas] = if t < td.gang[4] { td.gangen(t) } else { [mix(0.12, 0.3, tl / rad.d), 0.7 * tl] };
                pos[0] = x;
                // lugn takt (Sanna 22/12 "more slow walk") men tydliga steg: benen lyfts högre och kroppen gungar från ben till ben
                h.posen("hoger", 1.); h.steg(fas, 1.15, 0.6); h.min("glad", 1.);
                let s = (fas * 2.4 * PI).sin();
                h.p.ben = [26. * s, 26. * s]; h.p.lyft -= 10. * s.abs(); h.p.luta += 1.5 * s;
                h.p.boj += 3. * (fas * 1.2 * PI).sin();   // huvudet gungar
            } else {
                // 22a: tittar på kritan som ritar radion, 22b: glad när radion kommer
                h.titt(12., 4., 1.); h.min("nyfiken", if rad.id == "22a" { 1. } else { 1. - mjuk(tl / 0.4) });
                if rad.id == "22b" { h.min("jatteglad", mjuk((tl - 0.2) / 0.3)); }
            }
        }
        Springa => {
            // en sammanhängande väg genom 15–18: från platsen där den vinkade, åt vänster framför lammet (z 0,34, inte genom det),
            // hela vägen bort till sandlådan (15), vänder och springer tillbaka (16), vänder igen (17) och fort förbi sandlådan (18):
            // en längre väg i högre fart i stället för att nästan springa på stället (22/12). Samlingen (47) springer samma väg en bit.
            let (x0, x1, z) = match rad.id.as_str() {
                "15" => (fig.fran[0], -0.6, SPRING_Z), "16" => (-0.6, -0.08, SPRING_Z), "17" => (-0.08, -0.4, SPRING_Z), "18" => (-0.4, -0.98, SPRING_Z), _ => (0.12, -0.42, SPRING_Z) };
            // 15: fortast i början, så att den snabbt är förbi lammet
            pos[0] = mix(x0, x1, (tl / rad.d).max(0.).powf(if rad.id == "15" { 0.75 } else { 1. })); pos[2] = z;
            let s = if x1 < x0 { -1. } else { 1. };
            let (k, _) = hopp(t, 1. / (2.1 * 2.4)); pos[1] = 0.02 * k;   // svävar till i varje steg
            // mindre sving och benen lite uppdragna, så att rötterna inte sticker ut under magen (Sanna 21/12 "roots peek out on run")
            // i 16 och 17 vänder den: riktningen glider över på 0,3 s
            let v = if matches!(rad.id.as_str(), "16" | "17") { mix(-s, s, mjuk(tl / 0.3)) } else { s };
            h.steg(t * 2.1, 1.1, v); h.p.rikt = v; h.p.ben_y = h.p.ben_y.map(|b| b - 8.); h.p.luta += 8. * v; h.min("jatteglad", 1.); h.titt(10. * s, 0., 1.);
            // en arm på var sida som pendlar växelvis i samma takt som benen (steg: t · 2,1 · 2,4 · π)
            let sv = (t * 2.1 * 2.4 * PI).sin(); h.p.armar = [14. + 34. * sv, 14. - 34. * sv];
            // öronen blåser bakåt, bort från farten, och fladdrar lite
            let fl = 4. * (2. * PI * 3.1 * t).sin(); h.p.oron = [h.p.oron[0] + 6. + 26. * v + fl, h.p.oron[1] + 6. - 26. * v - fl];
            damm = (x1 - x0) / rad.d;
        }
        Klappa | KlappaSkratt => {
            h.min(if fig.akt == KlappaSkratt { "skrattar" } else { "jatteglad" }, 1.);
            h.klappa(tl + 0.6, bump(rad.s - 1., re + 1., t, 0.2));
        }
        Dansa | DansaIn => {
            // flytande dans (lk-figur 3c): tyngden åt sidan och ner på slaget, huvud, armar, öron och svans följer efter i samma gung
            let b = td.slag(t);
            let fas = |lag: f64| (PI * (b - lag)).sin();   // −1 … 1, byter håll varje slag
            let ner = (0.5 + 0.5 * (2. * PI * b).cos()).powf(1.5);   // mjuk sänkning på slaget
            let mut k = mjuk((t - td.musik - 0.3) / 0.6);
            if fig.akt == DansaIn {
                // hoppar in från vänster (inte förbi radion), sedan dansar i fas med lammet. Från sandlådan börjar hoppen
                // utanför bild (x − 0,45), annars där den stod
                let x0 = fig.fran[0].max(fig.x - 0.45);
                let ink = mjuk(tl / 1.4); pos[0] = mix(x0, fig.x, ink);
                if tl < 1.4 { let (kh, _) = hopp(tl, 0.47); pos[1] = 0.05 * kh; h.posen("hoger", 1. - ink); }
                k *= mjuk((tl - 1.3) / 0.3);
            }
            let sid = if fig.d == Djur::Kanin { -1. } else { 1. };
            h.min("jatteglad", 1.); h.posen("hurra", 0.8 * k);
            h.p.luta += 6. * fas(0.) * k * sid;
            h.p.strack -= 0.035 * ner * k; h.p.bred += 0.02 * ner * k;
            h.p.boj += 5. * fas(0.12) * k * sid;
            h.p.armar = [h.p.armar[0] + 16. * fas(0.25) * k, h.p.armar[1] - 16. * fas(0.25) * k];
            h.p.oron = [h.p.oron[0] + 9. * fas(0.3) * k, h.p.oron[1] + 9. * fas(0.3) * k];
            h.p.svans += 14. * fas(0.3) * k;
            pos[0] += 0.006 * fas(0.05) * k * sid;
            pos[1] += 0.006 * (1. - ner) * k;
        }
        Stege => {
            // klättrar upp, sitter en stund i toppen och åker ner
            let upp = mjuk((tl - 0.3) / 2.8);
            let a0 = rad.s + 3.9;
            if t < a0 {
                pos = [mix(STEGE_X, TOPP[0], mjuk((tl - 3.0) / 0.5)), mix(0., TOPP[2], upp), TOPP[1] + 0.005];
                let kl = 1. - mjuk((tl - 3.1) / 0.3);
                h.posen("nar", kl); h.posen("sitter", 1. - kl);
                h.p.armar = [h.p.armar[0] + 25. * (2. * PI * t / 0.7).sin() * kl, h.p.armar[1] - 25. * (2. * PI * t / 0.7).sin() * kl];
                h.p.ben_y = [-18. * (2. * PI * t / 0.7).sin().max(0.) * kl, -18. * (-(2. * PI * t / 0.7).sin()).max(0.) * kl];
                h.min("glad", 1.); h.titt(6., -10., kl); h.min("jatteglad", 1. - kl);
                dingla(&mut h, &mut pos, t, 1. - kl);
            } else { aket(&mut h, &mut pos, t - a0); }
        }
        Aka => aket(&mut h, &mut pos, tl - 0.15),
        Topp => {
            pos = [TOPP[0], TOPP[2], TOPP[1] + 0.005];
            h.posen("sitter", 1.); h.min("jatteglad", 1.);
            h.p.armar = h.p.armar.map(|a| a + 55. + 8. * (2. * PI * 1.5 * t).sin());
            h.p.luta += 3. * (2. * PI * 0.8 * t).sin();   // vickar i toppen
            dingla(&mut h, &mut pos, t, 1.);
        }
        Grav => {
            // 31: kommer från dansen (fran), så den hoppar in från höger (utanför bild vid x −0,2), framför traktorn och bollen
            // (z 0,32) bort till vänster om bollen och tar ett högt hopp över sandlådans framkant ner i sanden (Sanna 21/12)
            let inn = (fig.fran[0] - fig.x).hypot(fig.fran[1] - fig.z) > 0.1;
            let t0 = if inn { INN_SAND } else { 0. };
            let u = ((tl - t0) / 1.0).rem_euclid(1.);
            let skopa = if tl < t0 { 0. } else { (PI * u).sin() };
            if tl < t0 {
                const START: [f64; 2] = [-0.05, 0.32];
                const AV: f64 = -0.8;
                if tl < 1.0 {
                    let k = tl / 1.0;
                    let (hk, _) = hopp(tl, 0.3);
                    pos = [mix(START[0], AV, k), 0.045 * hk, START[1]];
                    h.posen("vanster", 1.); h.p.oron = h.p.oron.map(|o| o - 14. * hk);
                    h.p.ben_y = h.p.ben_y.map(|b| b - 22. * hk);
                } else {
                    // lågt hopp med toppen sent, över framkanten (0,086 hög vid z 0,16), så att den stannar i bild
                    let k = mjuk((tl - 1.0) / 0.5);
                    let hk = (PI * k.powf(1.6)).sin();
                    pos = [mix(AV, fig.x, k), mix(0., fig.y, k) + 0.09 * hk, mix(START[1], fig.z, k)];
                    h.posen("vanster", 1. - k); h.posen("hurra", hk);
                    h.p.oron = h.p.oron.map(|o| o - 22. * hk); h.p.ben_y = h.p.ben_y.map(|b| b - 28. * hk);
                }
                h.min("jatteglad", 1.); h.titt(-8., 0., 1.);
                spade = Some(0.);
            } else {
                h.posen("huka", mjuk((tl - t0) / 0.3)); h.p.rikt = 0.5; h.min("glad", 1.); h.min("jatteglad", bump(0.35, 0.75, u, 0.1)); h.titt(8., 14., 1.);
                h.p.armar[1] = mix(SPADARM, 34., skopa); h.p.ben_y = [-SANDBEN * mjuk((tl - t0) / 0.2); 2]; h.p.strack -= 0.02 * skopa; h.p.luta += 4. * skopa;
                spade = Some(u);
            }
        }
        Gommer => {
            // 35: går in bakom rutschkanan och hukar, öronen sticker upp; 37: svansen vickar
            // 35 går från där den dansade: först bakåt till höger om stegen (z −0,03), sedan bakom stegen och kanan (aldrig genom dem)
            let (a, in_) = if rad.id == "35" { (mjuk(tl / 1.0), mjuk((tl - 1.0) / 1.2)) } else { (1., 1.) };
            pos[0] = mix(mix(fig.fran[0], 0.24, a), fig.x, in_); pos[2] = mix(fig.fran[1], fig.z, a);
            if in_ < 1. { h.posen("vanster", 1.); h.steg(t * 0.9, 0.9 * (1. - in_), -0.6); }
            h.posen("huka", mjuk((in_ - 0.8) / 0.2)); h.min("fnissig", 1.); h.titt(0., 6., 1.);
            // hukar djupt bakom busken under kanan, så att bara öronen och ullen på huvudet sticker upp (22/12: hela lammet syntes)
            let ner = mjuk((in_ - 0.75) / 0.25); pos[1] -= GOMD * ner;
            // tittar upp en liten bit och dyker ner igen
            let kik = bump(0.7, 1.7, if rad.id == "35" { tl - 2.4 } else if rad.id == "37" { tl } else { -9. }, 0.25);
            pos[1] += 0.032 * kik * ner; h.min("glad", kik); h.titt(-6., 0., kik);
            h.p.armar = h.p.armar.map(|a| mix(a, -50., ner));   // tassarna in mot kroppen, annars syns de genom stegen
            h.p.oron = h.p.oron.map(|o| o + 14. * (2. * PI * 1.2 * t).sin());
            if matches!(rad.id.as_str(), "37" | "52") { h.p.svans += 18. * (2. * PI * 2.5 * t).sin(); }
        }
        Tittar => {
            // kliver fram från gömstället bakom kanan (fran) till höger om stegen, med små steg
            let ut = mjuk((tl - 0.3) / 0.8);
            pos[0] = mix(fig.fran[0], fig.x, ut); pos[2] = mix(fig.fran[1], fig.z, ut);
            if ut < 1. && (fig.fran[0] - fig.x).abs() > 0.02 { h.steg(t * 1.1, 0.8 * (1. - ut), 0.6); }
            h.posen("lutaH", ut); h.min("fnissig", 1. - ut); h.min("skrattar", ut); h.titt(-10., 0., 1.);
        }
        Sitter => {
            pos = [TOPP[0], TOPP[2], TOPP[1] + 0.005];
            // 39: står nere vid kanans slut efter åket, så den går dit (framför kanan, z 0,22), klättrar upp och sätter sig
            let klattra = (fig.fran[0] - TOPP[0]).hypot(fig.fran[1] - TOPP[1]) > 0.05;
            let sitt = if klattra { mjuk((tl - 2.6) / 0.3) } else { 1. };
            if klattra && tl < 2.9 {
                let (fram, ga, in_, upp) = (mjuk(tl / 0.3), mjuk((tl - 0.3) / 0.9), mjuk((tl - 1.2) / 0.2), mjuk((tl - 1.4) / 1.1));
                let x = mix(mix(fig.fran[0], STEGE_X, ga), TOPP[0], mjuk((tl - 2.4) / 0.3));
                let z = mix(mix(fig.fran[1], 0.22, fram), TOPP[1] + 0.005, in_);
                pos = [x, mix(0., TOPP[2], upp), z];
                let gar = 1. - in_; let kl = in_ * (1. - sitt);
                h.posen("hoger", gar); h.steg(t * 1.6, 1.1 * gar, 0.8);
                if gar < 0.99 { let (k, _) = hopp(t, 0.4); pos[1] += 0.008 * k * gar; }
                h.posen("nar", kl);
                h.p.armar = [h.p.armar[0] + 25. * (2. * PI * t / 0.7).sin() * kl, h.p.armar[1] - 25. * (2. * PI * t / 0.7).sin() * kl];
                h.p.ben_y = [h.p.ben_y[0] - 18. * (2. * PI * t / 0.7).sin().max(0.) * kl, h.p.ben_y[1] - 18. * (-(2. * PI * t / 0.7).sin()).max(0.) * kl];
                h.min("glad", 1.); h.titt(6., -10., kl);
            }
            h.posen("sitter", sitt); h.min("glad", 1.);
            // tittar ut över lekplatsen: från ena sidan till den andra
            let v = (2. * PI * t / 4.2).sin(); h.titt(10. * v, 8., sitt); h.p.rikt += 0.25 * v * sitt;
            dingla(&mut h, &mut pos, t, sitt);
        }
        Glad => { h.min("glad", 1.); h.titt(if fig.d == Djur::Kanin { 8. } else if fig.d == Djur::Kyc { -8. } else { 0. }, 0., 1.); }
        Jubel => {
            h.min("jatteglad", 1.); 
            // landar och tar ner armarna innan raden är slut, så att vinket (54c) börjar i samma läge (Sanna 22/12 "polish animation", 3:00)
            let slut = 1. - mjuk((tl - rad.d + 0.55) / 0.5);
            h.posen("hurra", mjuk((tl - 0.3) / 0.35) * slut);
            let fas = match fig.d { Djur::Kanin => 0., Djur::Lamm => 0.25, Djur::Kyc => 0.5 };
            let (k, _) = hopp(t + fas, 0.9); pos[1] = 0.04 * k * mjuk(tl / 0.4) * slut;
        }
        // vinkar en efter en och gungar lite i takt, i stället för att stå stilla med armen (Sanna 22/12 "polish animation", 3:00)
        Hej => {
            let fas = match fig.d { Djur::Kanin => 0., Djur::Lamm => 0.22, Djur::Kyc => 0.4 };
            h.min("jatteglad", 1.); h.vinka(tl - 0.4 - fas, rad.d + 10.);
            let g = (2. * PI * (t - fas) / 1.1).sin() * mjuk(tl / 0.5);
            h.p.luta += 4. * g; h.p.boj += 3. * g;
            let th = tl - 0.1 - fas; if (0. ..0.55).contains(&th) { pos[1] = 0.025 * hopp(th, 0.55).0; }
        }
    }
    // svar på Malins ord: ett litet nick strax efter repliken börjat (inte i åket eller hoppen)
    if matches!(fig.akt, Glad | Sitter | Star) { h.nick(t - m - 0.8); }
    Lage { pos, f: r.rena_ogon(&h.f, t), p: h.p, damm, spade, dingel: h.dingel }
}

/// ett djur som inte är med i raden står kvar där det slutade sin senaste rad (`sist` i raden `src`) och tittar på den som gör något
/// (`mot` = dess x). Sitter, gömmer sig och tittar fram fortsätter som förut; i sandlådan hukar den med spaden.
pub fn vila(r: &Rigg, sist: &Fig, src: &Rad, t: f64, td: &Tid, mot: Option<f64>) -> Lage {
    use Akt::*;
    if matches!(sist.akt, Sitter | Topp | Gommer | Tittar) { let mut l = lage(r, sist, src, t, td); l.damm = 0.; return l; }
    let slut = lage(r, sist, src, src.s + src.d - 0.001, td).pos;
    let mut h = H::ny(r, t, if sist.d == Djur::Kyc { 3.0 } else { 4.0 });
    h.min("glad", 1.);
    if let Some(m) = mot { if (m - slut[0]).abs() > 0.03 { h.titt(10. * (m - slut[0]).signum(), 0., 1.); } }
    let (mut pos, mut spade) = ([slut[0], 0., slut[2]], None);
    if sist.akt == Grav { h.posen("huka", 1.); h.p.rikt = 0.5; h.p.armar[1] = SPADARM; h.p.ben_y = [-SANDBEN; 2]; pos[1] = slut[1]; spade = Some(0.); }
    Lage { pos, f: r.rena_ogon(&h.f, t), p: h.p, damm: 0., spade, dingel: h.dingel }
}

/// kroppens underkant över fötterna (riggens 850 → 950 px): så mycket lägre är figuren när den sitter
const SITT: f64 = 0.028;
/// sitter på kanten: kroppen nere på plankan och benen hänger ner framför den, dinglande växelvis (22/12: den såg ut att stå på rutschkanan)
fn dingla(h: &mut H, pos: &mut [f64; 3], t: f64, k: f64) {
    if k < 0.001 { return; }
    let s = |fas: f64| (2. * PI * (t / 1.3 + fas)).sin();
    h.p.sank = mix(h.p.sank, 0., k);
    // riggens egna ben göms bakom magen, de sittande ritas framför (video.rs)
    if k > 0.5 { h.dingel = Some([6. + 18. * s(0.), 6. + 18. * s(0.4)]); h.p.ben_y = [-135.; 2]; }
    h.p.strack -= 0.05 * k; h.p.bred += 0.03 * k;
    pos[1] -= SITT * k;
}

/// åket: tl sekunder in i åket. Före: sitter i toppen och tar sats; efter: landar och skrattar
fn aket(h: &mut H, pos: &mut [f64; 3], tl: f64) {
    let u = mjuk(tl / AK).powf(1.15);
    let p = aka(u); *pos = [p[0], p[1], p[2] + 0.005];
    h.posen("sitter", 1.);
    let ner = bump(0., AK, tl, 0.2);
    h.min("jatteglad", 1.); h.min("skrattar", mjuk((tl - AK + 0.1) / 0.3));
    h.p.armar = h.p.armar.map(|a| a + 60. * ner + 70. * mjuk((tl - AK) / 0.3));
    h.p.luta -= 6. * ner;   // lutar bakåt i farten
    h.p.oron = h.p.oron.map(|o| o - 20. * ner);
    dingla(h, pos, tl, 1. - mjuk((tl - AK + 0.25) / 0.25));   // sitter hela vägen ner och ställer sig på gräset
    let studs = bump(AK - 0.05, AK + 0.35, tl, 0.12); h.p.strack -= 0.05 * studs; h.p.bred += 0.03 * studs;
}
