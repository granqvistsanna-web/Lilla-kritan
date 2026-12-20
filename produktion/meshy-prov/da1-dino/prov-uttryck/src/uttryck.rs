//! DA-1-hjältens uttryck (2026-12-20): en tabell som fframes-cratena kan kopiera eller inkludera
//! (`#[path = "…/prov-uttryck/src/uttryck.rs"] mod uttryck;`). Ingen fframes-kod här, bara tal.
//!
//! Ett uttryck = ansiktet (ritas i 2D ovanpå) + kroppen (huvud, hals, svans, tryck). `levande()` lägger på det som rör sig
//! i uttrycket (fniss, nysning, tuggning …) utifrån tiden i uttrycket. `blanda()` går mellan två uttryck; ögonens lägenad som
//! inte kan blandas (glada bågar, hopknipta ögon) byter vid halva övergången, där en blinkning döljer bytet.

#[derive(Clone, Copy, Debug)]
pub struct Uttryck {
    // ---- ögonen ----
    /// 1 = öppet, 0 = stängt (blinkningar; håll aldrig halvöppet, se README)
    pub oppen: f64,
    /// ögonens storlek (1 = vanlig)
    pub stor: f64,
    /// > 0,5: glada bågar i stället för ögon
    pub glad: f64,
    /// > 0,5: hopknipta ögon (> <), nysning och anstränga sig
    pub knip: f64,
    /// blickens riktning i bild, x åt höger, y uppåt, −1..1
    pub blick: [f64; 2],
    // ---- ögonbrynen (bara när de behövs) ----
    /// hur mycket brynen syns, 0..1
    pub bryn: f64,
    /// brynen lyfts (förvånad, nyfiken)
    pub bryn_hojd: f64,
    /// inre änden upp (+, orolig, ledsen) eller ned (−, bestämd)
    pub bryn_lut: f64,
    /// bara det närmre brynet lyfts (tänker, hoppsan)
    pub bryn_sned: f64,
    // ---- munnen ----
    /// hur öppen munnen är
    pub mun: f64,
    /// öppningen bara mitt på (o-mun)
    pub smal: f64,
    /// ledsen: munnen böjs nedåt och brynens inre ände lyfts (som i ../fframes)
    pub ledsen: f64,
    /// leendets böj: 1 = vanligt, 0 = rakt streck, under 0 = nedåt
    pub le: f64,
    /// munnens bredd mot den vanliga
    pub bredd: f64,
    /// ena mungipan upp (snett leende)
    pub sned: f64,
    /// tungan ute (smakar), 0..1
    pub tunga: f64,
    /// var tungan är längs munnen, −1..1
    pub tunga_x: f64,
    // ---- kinder och hjärtan ----
    /// extra rodnad (blyg, kärlek)
    pub kind: f64,
    /// små hjärtan som stiger (kärlek), 0..1
    pub hjarta: f64,
    /// övre ögonlocket täcker ögat uppifrån (0..0,6; nöjd, ledsen), ritat som ett lock med en linje, aldrig en blandning
    pub lock: f64,
    /// lockets lutning: + inre änden högre (ledsen), − yttre änden högre
    pub lock_lut: f64,
    /// kinderna trycker upp ögats underkant i ett leende med öppna ögon (0..0,5)
    pub kindlyft: f64,
    /// > 0,5: avslappnat blundande, en mjuk båge nedåt (mys, smakar, solen i ansiktet)
    pub blund: f64,
    /// > 0,5: blinkar med det närmre ögat (glad båge), det andra öppet
    pub ett_oga: f64,
    /// darrig mun (orolig), 0..1
    pub vag: f64,
    /// spetsad mun / putmun, en liten rund mun åt sidan (> 0,5), munnen krymper mot den
    pub puss: f64,
    /// näsborrarna vidgas (+, vädrar, anstränger sig, nysning på väg) eller dras ihop (−), ca −0,5..1
    pub nasa: f64,
    // ---- kroppen ----
    /// huvudet nickar nedåt (+) / lyfts (−)
    pub nick: f64,
    /// huvudet vrids mot kameran (−) / bort (+)
    pub vrid: f64,
    /// huvudet lutar på sned
    pub luta: f64,
    /// halsen lyfts bakåt (−) / sjunker framåt (+)
    pub hals: f64,
    /// svansens vift (amplitud)
    pub svans: f64,
    /// svansens takt (Hz)
    pub svans_takt: f64,
    /// svansen lyfts (+) / hänger (−)
    pub svans_lyft: f64,
    /// svansen böjs in mot kroppen (blyg)
    pub svans_krok: f64,
    /// kroppen trycks ihop (+) / sträcks (−)
    pub tryck: f64,
    /// bröstet puffas ut (stolt)
    pub brost: f64,
}

pub const LUGN: Uttryck = Uttryck {
    oppen: 1., stor: 1., glad: 0., knip: 0., blick: [0.12, 0.04],
    bryn: 0., bryn_hojd: 0., bryn_lut: 0., bryn_sned: 0.,
    mun: 0.05, smal: 0., ledsen: 0., le: 1., bredd: 1., sned: 0.12, tunga: 0., tunga_x: 0.,
    kind: 0., hjarta: 0., nasa: 0., lock: 0., lock_lut: 0., kindlyft: 0., blund: 0., ett_oga: 0., vag: 0., puss: 0.,
    nick: 0., vrid: -0.3, luta: 0.04, hals: 0., svans: 0.05, svans_takt: 0.4, svans_lyft: 0., svans_krok: 0., tryck: 0., brost: 0.,
};

macro_rules! ut { ($($k:ident: $v:expr),* $(,)?) => { Uttryck { $($k: $v,)* ..LUGN } }; }

/// Alla uttryck: namn, uttrycket (den stillastående delen) och var stillbilden tas (sekunder in i uttrycket).
/// De åtta första finns redan i `../fframes` (`posera()`); resten är nya 20/12.
pub const UTTRYCK: &[(&str, Uttryck, f64)] = &[
    ("lugn", LUGN, 1.0),
    ("glad", ut!(glad: 1., mun: 0.55, nick: -0.14, luta: 0.1, svans: 0.25, svans_takt: 2.0, kind: 0.2), 1.0),
    ("skrattar", ut!(glad: 1., mun: 0.9, nick: -0.1, luta: 0.06, svans: 0.25, svans_takt: 2.0, kind: 0.3), 1.0),
    ("forvanad", ut!(stor: 1.32, mun: 0.9, smal: 1., le: 0.4, bryn: 1., bryn_hojd: 1., nick: -0.12, tryck: -0.03, svans_lyft: 0.2), 1.0),
    ("nyfiken", ut!(stor: 1.12, mun: 0.4, smal: 1., le: 0.6, bryn: 0.6, bryn_hojd: 0.6, nick: 0.06, luta: -0.3, blick: [0.3, 0.1]), 1.2),
    ("ledsen", ut!(oppen: 1., ledsen: 1., le: 0.3, lock: 0.22, lock_lut: 0.6, vag: 0.25, nick: 0.12, hals: 0.15, luta: -0.06, svans: 0.02, svans_lyft: -0.25, tryck: 0.02, blick: [0., -0.5]), 1.2),
    ("pratar", ut!(mun: 0.3, nick: 0., svans: 0.08), 1.0),
    ("gaspar", ut!(nick: -0.1, smal: 0.75), 1.0),
    ("somnig", ut!(nick: 0.14, hals: 0.1, vrid: -0.18, luta: -0.08, svans: 0.02, svans_lyft: -0.2), 0.9),
    // ---- nya ----
    ("stolt", ut!(glad: 1., mun: 0.05, le: 1.15, nick: -0.12, hals: -0.12, brost: 1., tryck: -0.04, svans: 0.12, svans_takt: 1.2, svans_lyft: 0.35, kind: 0.25), 1.2),
    ("blyg", ut!(mun: 0.05, bredd: 0.7, le: 0.8, kind: 1., nick: 0.18, hals: 0.12, vrid: -0.05, luta: 0.22, blick: [-0.6, -0.6], tryck: 0.05, svans: 0.03, svans_krok: 1.), 1.2),
    ("tanker", ut!(mun: 0.05, bredd: 0.75, le: 0.3, sned: 0.8, bryn: 1., bryn_sned: 1., blick: [0.5, 0.8], nick: -0.06, luta: -0.18, svans: 0.06, svans_takt: 0.6), 1.3),
    ("kampar", ut!(mun: 0.05, bredd: 0.7, le: 0., bryn: 1., bryn_lut: -0.55, nick: 0.05, hals: 0.08, tryck: 0.05, svans_lyft: 0.15, blick: [0.2, 0.]), 1.2),
    ("kampar-knip", ut!(knip: 1., mun: 0.05, bredd: 0.6, le: -0.1, nick: -0.05, tryck: 0.06, svans_lyft: 0.2, kind: 0.4), 1.2),
    ("trott", ut!(mun: 0.05, le: 0.5, nick: 0.22, hals: 0.18, vrid: -0.2, svans: 0.02, svans_lyft: -0.3, tryck: 0.03, blick: [0., -0.4]), 1.35),
    ("orolig", ut!(stor: 1.06, mun: 0.05, bredd: 0.8, le: -0.15, vag: 0.8, lock: 0.08, lock_lut: 0.5, bryn: 1., bryn_lut: 0.6, nick: 0.05, svans: 0.02, svans_lyft: -0.15, svans_krok: 0.4, tryck: 0.03), 1.4),
    ("karlek", ut!(glad: 1., mun: 0.05, le: 1.15, kind: 1., hjarta: 1., nick: -0.08, luta: 0.2, svans: 0.18, svans_takt: 1.0), 1.4),
    ("fnissar", ut!(glad: 1., mun: 0.35, smal: 0.3, bredd: 0.85, kind: 0.5, nick: 0.04, luta: 0.12, svans: 0.2, svans_takt: 2.4), 0.8),
    ("hoppsan", ut!(stor: 1.2, mun: 0.45, smal: 1., sned: 0.6, le: 0.2, bryn: 1., bryn_hojd: 0.7, bryn_lut: 0.3, blick: [0., -0.6], nick: 0.04, tryck: 0.05, svans_lyft: 0.1), 0.55),
    ("nyser", ut!(nick: -0.1), 1.25),
    ("smakar", ut!(blund: 1., mun: 0.05, kind: 0.3, nick: -0.05, svans: 0.15, svans_takt: 1.4), 1.0),
    ("ropar", ut!(stor: 1.08, mun: 1.0, smal: 0.6, bryn: 0.7, bryn_lut: 0.35, nick: -0.18, hals: -0.15, vrid: -0.25, tryck: -0.04, svans_lyft: 0.15), 0.9),
    ("lyssnar", ut!(stor: 1.06, mun: 0.05, bredd: 0.8, le: 0.6, blick: [-0.7, 0.3], bryn: 0.5, bryn_hojd: 0.4, nick: -0.02, luta: 0.32, vrid: -0.18, svans: 0.0), 1.3),
    // ur Sannas referenser 20/12 (principer, inte teckningarna): lock, kinder som trycker upp ögat, blundande, blinkning, putmun
    ("lycklig", ut!(kindlyft: 0.42, mun: 0.75, le: 1.1, sned: 0.2, blick: [0.1, 0.45], nick: -0.12, luta: 0.12, kind: 0.55, svans: 0.25, svans_takt: 2.0), 1.0),
    ("nojd", ut!(lock: 0.42, lock_lut: -0.1, mun: 0.05, sned: 0.7, le: 1.0, blick: [0.55, 0.05], luta: 0.16, nick: -0.06, kind: 0.35, svans: 0.1, svans_takt: 1.), 1.2),
    // syskonens nöjd (Sanna 20/12: "tone down nöjd on the siblings so it doesn't look sly"): på de större ögonen läste halvlocket
    // och det sneda leendet som slugt. Lätt lock som sjunker lite mot yttre hörnet (aldrig inåt), runt jämnt leende, kinden lyfter
    ("nojd-mjuk", ut!(lock: 0.14, lock_lut: 0.08, kindlyft: 0.22, mun: 0.05, sned: 0.1, le: 1.35, blick: [0.2, 0.2], luta: 0.12, nick: -0.06, kind: 0.45, svans: 0.1, svans_takt: 1.), 1.2),
    ("mysblund", ut!(blund: 1., mun: 0.05, le: 1.1, sned: 0.25, kind: 0.55, luta: 0.16, nick: -0.07, svans: 0.08, svans_takt: 0.8), 1.2),
    ("blinkar", ut!(ett_oga: 1., kindlyft: 0.3, mun: 0.3, le: 1.1, sned: 0.6, kind: 0.4, luta: 0.18, nick: -0.06, svans: 0.15, svans_takt: 1.6), 1.0),
    ("putar", ut!(puss: 1., lock: 0.2, bryn: 0.8, bryn_lut: -0.25, blick: [0.6, 0.], kind: 0.4, nick: 0.04, luta: -0.12, vrid: -0.15, svans: 0.0, svans_lyft: -0.1, tryck: 0.02), 1.2),
    ("pussar", ut!(puss: 1., blund: 1., kind: 0.8, hjarta: 0.6, nick: -0.06, luta: 0.12, svans: 0.15, svans_takt: 1.2), 1.4),
    // blickens riktningar (ögonen först, huvudet efter, se levande())
    ("titta-vanster", ut!(blick: [-1., 0.], vrid: -0.15), 1.0),
    ("titta-hoger", ut!(blick: [1., 0.], vrid: -0.5), 1.0),
    ("titta-upp", ut!(blick: [0.2, 1.], nick: -0.15, stor: 1.05), 1.0),
    ("titta-ner", ut!(blick: [0., -1.], nick: 0.15), 1.0),
];

pub fn uttryck(namn: &str) -> Uttryck { UTTRYCK.iter().find(|u| u.0 == namn).map_or(LUGN, |u| u.1) }
pub fn topp(namn: &str) -> f64 { UTTRYCK.iter().find(|u| u.0 == namn).map_or(1.0, |u| u.2) }

fn mjuk(x: f64) -> f64 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
fn fonster(t: f64, a: f64, b: f64, d: f64) -> f64 { mjuk((t - a) / d) - mjuk((t - b) / d) }
const TAU: f64 = std::f64::consts::TAU;

/// Mellan två uttryck: allt blandas mjukt utom glada och hopknipta ögon, som byter vid f = 0,5 (lägg en blinkning där).
pub fn blanda(a: &Uttryck, b: &Uttryck, f: f64) -> Uttryck { blanda2(a, b, f, f) }

/// Kroppens övergång: ansats bakåt (ca 8 %) före rörelsen och en liten översväng (ca 6 %) som sätter sig (anticipation, follow-through)
pub fn kropp_kurva(f: f64) -> f64 {
    let f = f.clamp(0., 1.);
    let c2 = 0.9 * 1.525;
    if f < 0.5 { (2. * f).powi(2) * ((c2 + 1.) * 2. * f - c2) / 2. } else { ((2. * f - 2.).powi(2) * ((c2 + 1.) * (2. * f - 2.) + c2) + 2.) / 2. }
}

/// Som `blanda`, men kroppen (huvud, hals, svans, tryck) med egen andel `k`: ansiktet leder, huvudet följer efter och sätter sig
pub fn blanda2(a: &Uttryck, b: &Uttryck, f: f64, k: f64) -> Uttryck {
    let l = |x: f64, y: f64| x + (y - x) * f;
    let lk = |x: f64, y: f64| x + (y - x) * k;
    let steg = |x: f64, y: f64| if f < 0.5 { x } else { y };
    Uttryck {
        oppen: l(a.oppen, b.oppen), stor: l(a.stor, b.stor), glad: steg(a.glad, b.glad), knip: steg(a.knip, b.knip),
        blick: [l(a.blick[0], b.blick[0]), l(a.blick[1], b.blick[1])],
        bryn: l(a.bryn, b.bryn), bryn_hojd: l(a.bryn_hojd, b.bryn_hojd), bryn_lut: l(a.bryn_lut, b.bryn_lut), bryn_sned: l(a.bryn_sned, b.bryn_sned),
        mun: l(a.mun, b.mun), smal: l(a.smal, b.smal), ledsen: l(a.ledsen, b.ledsen), le: l(a.le, b.le), bredd: l(a.bredd, b.bredd),
        sned: l(a.sned, b.sned), tunga: l(a.tunga, b.tunga), tunga_x: l(a.tunga_x, b.tunga_x), kind: l(a.kind, b.kind), hjarta: l(a.hjarta, b.hjarta), nasa: l(a.nasa, b.nasa), lock: l(a.lock, b.lock), lock_lut: l(a.lock_lut, b.lock_lut), kindlyft: l(a.kindlyft, b.kindlyft),
        blund: steg(a.blund, b.blund), ett_oga: steg(a.ett_oga, b.ett_oga), vag: l(a.vag, b.vag), puss: l(a.puss, b.puss),
        nick: lk(a.nick, b.nick), vrid: lk(a.vrid, b.vrid), luta: lk(a.luta, b.luta), hals: lk(a.hals, b.hals),
        svans: l(a.svans, b.svans), svans_takt: l(a.svans_takt, b.svans_takt), svans_lyft: lk(a.svans_lyft, b.svans_lyft), svans_krok: lk(a.svans_krok, b.svans_krok),
        tryck: lk(a.tryck, b.tryck), brost: lk(a.brost, b.brost),
    }
}

/// Det som rör sig i uttrycket, `u` sekunder in i det. Blinkningar läggs på av den som anropar (`blinka`), utom där
/// uttrycket själv styr ögonen (trött: långsamma hela blinkningar).
pub fn levande(namn: &str, u: f64, mut x: Uttryck) -> Uttryck {
    let ner = |a: f64, b: f64| mjuk((u - a) / (b - a));
    match namn {
        "skrattar" => {
            let hi = 0.5 + 0.5 * (TAU * 4.5 * u).sin();
            x.mun = 0.7 + 0.35 * hi;
            x.nick += 0.05 * (TAU * 4.5 * u).sin();
        }
        "fnissar" => {
            // korta fniss i skurar: munnen och huvudet skakar lite, axlarna (trycket) med
            let skur = fonster(u, 0.2, 1.4, 0.15);
            let hi = 0.5 + 0.5 * (TAU * 6. * u).sin();
            x.mun = 0.15 + 0.3 * hi * skur;
            x.nick += 0.03 * (TAU * 6. * u).sin() * skur;
            x.tryck += 0.02 * hi * skur;
        }
        "pratar" => {
            let s = 0.5 + 0.5 * (TAU * 3.6 * u).sin() * (0.7 + 0.3 * (TAU * 1.1 * u).sin());
            x.mun = 0.1 + 0.6 * s;
            x.smal = 0.3;
            x.nick += 0.05 * (TAU * 1.8 * u).sin();
        }
        "gaspar" => {
            let gap = (std::f64::consts::PI * (u / 1.8).clamp(0., 1.)).sin().powf(0.7);
            x.mun = 0.05 + 1.8 * gap;
            x.nick += -0.18 * gap;
            x.tryck += -0.03 * gap;
            // ögonen stängs helt i gäspningens topp (en lång blinkning), aldrig halvt
            if gap > 0.75 { x.oppen = 0.06; }
        }
        "somnig" | "trott" => {
            // långsamma hela blinkningar: ögat stängs, är stängt en stund och öppnas (aldrig halvöppet)
            let tid = if namn == "trott" { [0.6, 1.9] } else { [0.4, 1.3] };
            for t0 in tid { if (u - t0) > 0. && (u - t0) < 0.55 { x.oppen = 0.06; } }
            x.nick += 0.04 * (TAU * u / 2.6).sin();
        }
        "nyfiken" | "lyssnar" => {
            // huvudet lutas långsamt mer, en liten hejdning
            x.luta *= 0.6 + 0.4 * ner(0., 0.8);
            if namn == "nyfiken" { x.nasa = 0.6 * fonster(u, 0.9, 1.6, 0.15) * (0.5 + 0.5 * (TAU * 5. * u).sin()); }
        }
        "tanker" => {
            // "hmm": blicken går upp, munnen åt sidan, ett långsamt gung
            x.blick[1] *= ner(0.1, 0.5);
            x.luta += 0.04 * (TAU * u / 2.4).sin();
        }
        "kampar" | "kampar-knip" => {
            // anstränger sig: ett litet darr i huvudet och kroppen
            let d = (TAU * 9. * u).sin() * fonster(u, 0.3, 1.7, 0.2);
            x.nick += 0.012 * d;
            x.tryck += 0.01 * d;
            x.nasa = 0.6 + 0.2 * d;
        }
        "orolig" => {
            // tittar åt sidan och tillbaka, lite osäkert
            x.blick = [0.5 * (TAU * u / 2.2).sin(), -0.1];
        }
        "karlek" => {
            // gungar sakta från sida till sida
            x.luta += 0.08 * (TAU * u / 2.0).sin();
        }
        "hoppsan" => {
            // "oj!": rycker till (ögonen stora, munnen o) och blir sedan generad (litet snett leende, rodnad)
            let genad = ner(0.9, 1.3);
            x.stor = 1.2 - 0.15 * genad;
            x.mun = 0.45 * (1. - genad) + 0.05;
            x.smal = 1. - genad;
            x.le = 0.2 + 0.8 * genad;
            x.kind += 0.6 * genad;
            x.bryn_lut += 0.3 * genad;
            x.nick += 0.06 * genad;
            x.luta += 0.12 * genad;
            x.tryck = 0.06 * fonster(u, 0., 0.5, 0.1) + 0.03 * genad;
        }
        "nyser" => {
            // a… a… (huvudet lyfts, ögonen kniper ihop) – atjo! (huvudet slår ned, munnen öppen, kroppen trycks) – skakar av sig och blir glad
            let a = mjuk(u / 0.9);
            let atjo = fonster(u, 1.0, 1.45, 0.08);
            let efter = ner(1.5, 1.8);
            x.nick = -0.22 * a * (1. - atjo) + 0.2 * atjo - 0.08 * efter;
            x.hals = -0.1 * a * (1. - atjo) + 0.12 * atjo;
            x.mun = 0.35 * a * (1. - atjo) + 0.9 * atjo;
            x.smal = 0.7;
            x.knip = if u > 0.6 && u < 1.5 { 1. } else { 0. };
            x.tryck = 0.07 * atjo - 0.02 * a * (1. - atjo);
            x.bryn = 0.8 * a * (1. - atjo);
            x.bryn_lut = 0.5;
            // näsan kittlar: näsborrarna fladdrar och vidgas, dras ihop i atjo
            x.nasa = (0.4 + 0.5 * a) * (1. - atjo) * (0.75 + 0.25 * (TAU * 7. * u).sin()) - 0.4 * atjo;
            // skakar på huvudet efteråt
            x.vrid += 0.1 * (TAU * 3.5 * u).sin() * fonster(u, 1.55, 2.0, 0.1);
            x.glad = if u > 1.9 { 1. } else { 0. };
            x.mun += 0.3 * mjuk((u - 1.9) / 0.2);
        }
        "smakar" => {
            // tuggar två gånger, slickar sig om munnen (tungan går från ena mungipan till den andra), mums
            let tugg = fonster(u, 0., 0.8, 0.1) * (0.5 - 0.5 * (TAU * 3. * u).cos());
            x.nasa = 0.4 * tugg;
            x.mun = 0.05 + 0.25 * tugg;
            x.smal = 0.4;
            x.nick += 0.03 * tugg;
            let slick = fonster(u, 0.85, 1.75, 0.12);
            x.tunga = slick;
            x.tunga_x = -0.6 + 1.2 * mjuk((u - 0.95) / 0.7);
        }
        "ropar" => {
            // "Mam-ma!": två stavelser, munnen öppnas, stängs lite och öppnas igen; halsen sträcks
            let s1 = fonster(u, 0.15, 0.45, 0.08);
            let s2 = fonster(u, 0.6, 1.15, 0.1);
            x.mun = 0.1 + 0.85 * s1 + 1.0 * s2;
            x.nasa = 0.5 * (s1 + s2).min(1.);
            x.hals -= 0.05 * s2;
        }
        "glad" => { x.nick += 0.02 * (TAU * u / 1.6).sin(); }
        "lugn" => {
            // nyfiken i vila: blicken hoppar (0,12 s) mellan små saker runt omkring, nosen lyfts lite ibland och vädrar
            const MAL: [[f64; 2]; 5] = [[0.12, 0.04], [-0.55, 0.25], [0.35, -0.2], [0.6, 0.35], [-0.2, -0.1]];
            let k = (u / 1.4).floor().max(0.) as usize;
            let (fr, till) = (MAL[k % 5], MAL[(k + 1) % 5]);
            let f = mjuk((u - (k as f64 + 1.) * 1.4 + 0.12) / 0.12);
            x.blick = [fr[0] + (till[0] - fr[0]) * f, fr[1] + (till[1] - fr[1]) * f];
            let vadra = fonster(u % 4.2, 2.2, 3.0, 0.3);
            x.nick -= 0.05 * vadra;
            x.nasa += 0.8 * vadra * (0.5 + 0.5 * (TAU * 5. * u).sin());
        }
        "glad-hopp" => {
            // jätteglad: två små studs (kroppen trycks ihop och sträcks), svansen viftar fort
            let st = (TAU * 2.2 * u).sin() * fonster(u, 0.0, 1.0, 0.15);
            x.tryck += 0.035 * st;
            x.nick -= 0.03 * st;
        }
        _ => {}
    }
    // blickriktningar: ögonen går först (0,15 s), huvudet följer efter (0,45 s)
    if namn.starts_with("titta-") {
        let ogon = ner(0., 0.15);
        let huvud = ner(0.15, 0.6);
        x.blick = [x.blick[0] * ogon, x.blick[1] * ogon];
        x.vrid = LUGN.vrid + (x.vrid - LUGN.vrid) * huvud;
        x.nick *= huvud;
    }
    x
}

/// En följd av uttryck, `d` sekunder vart, med 0,4 s mjuk övergång och en blinkning mitt i varje byte
/// (där glada och hopknipta ögon byter). Ger uttrycket vid tiden t och namnet som gäller.
pub fn folj(lista: &[&str], d: f64, t: f64) -> Uttryck {
    const OVER: f64 = 0.4;
    let n = lista.len().max(1);
    let i = ((t / d).floor().max(0.) as usize).min(n - 1);
    let u = t - i as f64 * d;
    let b = levande(lista[i], u, uttryck(lista[i]));
    let mut x = if i > 0 && u < OVER + 0.6 {
        let a = levande(lista[i - 1], u + d, uttryck(lista[i - 1]));
        blanda2(&a, &b, mjuk(u / OVER), kropp_kurva((u - 0.08) / 0.6))
    } else { b };
    // blinkning i bytet, och en vanlig blinkning ca 1,6 s in i långa uttryck (inte när ögonen är bågar eller knipta)
    let mut nar = vec![];
    if i > 0 { nar.push(i as f64 * d + OVER / 2.); }
    if d > 2.2 && x.glad < 0.5 && x.knip < 0.5 && !matches!(lista[i], "trott" | "somnig" | "gaspar") { nar.push(i as f64 * d + 1.7); }
    x.oppen = x.oppen.min(blink(t, &nar));
    x
}

/// blinkning: ögat stängs 0,08 s, halvt 0,05 s på var sida (samma som ../fframes)
pub fn blink(t: f64, nar: &[f64]) -> f64 { nar.iter().fold(1., |m: f64, &b| { let d = (t - b).abs(); m.min(if d < 0.08 { 0.08 } else if d < 0.15 { 0.5 } else { 1. }) }) }

// ---------------- spelade stunder (Sanna 20/12: "personality, charming, anticipation, drama") ----------------
// En stund = nycklar. Varje nyckel börjar sin övergång vid t och är framme efter `over` s; sedan hålls den (lever med `levande`).
// Ansiktet leder (mjuk kurva), kroppen följer 0,08 s efter med ansats och översväng. Glada och knipta ögon byter med en
// blinkning mitt i övergången, utom när `blinka` är falskt (frysning, dubbeltagning: där är ett snabbt hopp själva poängen).

pub struct Nyckel { pub t: f64, pub over: f64, pub namn: &'static str, pub x: Uttryck, pub blinka: bool }

fn k(t: f64, over: f64, namn: &'static str, f: impl Fn(&mut Uttryck)) -> Nyckel {
    let mut x = uttryck(namn); f(&mut x); Nyckel { t, over, namn, x, blinka: true }
}
fn fryst(mut n: Nyckel) -> Nyckel { n.blinka = false; n }

pub const STUNDER: [(&str, f64); 6] = [("hor-mamma", 7.8), ("dubbeltagning", 5.8), ("ide", 6.0), ("ledsen-hopp", 8.0), ("klarade-det", 5.6), ("distraherad", 7.0)];

pub fn stund(namn: &str) -> Vec<Nyckel> {
    match namn {
        // hör mammas rop: fryser, ögonen stora → ögonen mot ljudet, huvudet efter → hoppfull → stort glatt leende
        "hor-mamma" => vec![
            k(0., 0., "lugn", |_| {}),
            fryst(k(1.7, 0.14, "lugn", |x| { x.stor = 1.22; x.bryn = 0.8; x.bryn_hojd = 0.8; x.le = 0.2; x.sned = 0.; x.blick = [0., 0.]; x.svans = 0.; x.tryck = -0.03; x.nick = -0.04; })),
            fryst(k(2.9, 0.15, "lugn", |x| { x.stor = 1.18; x.bryn = 0.7; x.bryn_hojd = 0.7; x.le = 0.3; x.blick = [-0.9, 0.35]; x.svans = 0.; x.tryck = -0.03; })),
            k(3.25, 0.55, "lyssnar", |x| { x.blick = [-0.8, 0.4]; x.luta = 0.28; x.nick = -0.08; x.vrid = -0.12; x.svans = 0.; }),
            k(4.5, 0.6, "lyssnar", |x| { x.blick = [-0.5, 0.35]; x.bryn = 0.7; x.bryn_lut = 0.4; x.bryn_hojd = 0.2; x.le = 1.0; x.sned = 0.25; x.stor = 1.12; x.luta = 0.18; x.vrid = -0.15; x.svans = 0.06; x.svans_takt = 1.; }),
            k(5.9, 0.4, "glad-hopp", |x| { *x = uttryck("glad"); x.mun = 0.9; x.kind = 0.6; x.nick = -0.18; x.svans = 0.32; x.svans_takt = 2.6; x.svans_lyft = 0.3; x.sned = 0.15; }),
        ],
        // tittar på något, tittar bort … och tillbaka! (dubbeltagning) → förtjust
        "dubbeltagning" => vec![
            k(0., 0., "lugn", |x| { x.blick = [0.3, 0.]; }),
            k(0.9, 0.35, "lugn", |x| { x.blick = [-0.8, -0.35]; x.vrid = -0.22; }),
            k(1.6, 0.4, "lugn", |x| { x.blick = [0.6, 0.1]; x.vrid = -0.42; x.luta = -0.04; }),
            fryst(k(2.45, 0.12, "forvanad", |x| { x.blick = [-0.85, -0.35]; x.vrid = -0.2; x.mun = 0.55; })),
            k(3.6, 0.45, "glad-hopp", |x| { *x = uttryck("glad"); x.mun = 0.75; x.kind = 0.5; x.luta = 0.14; x.svans = 0.3; x.svans_takt = 2.4; }),
        ],
        // en tanke (blicken upp åt sidan, "hmm") … och en idé: ögonen tänds, hakan upp, ett litet studs, glad
        "ide" => vec![
            k(0., 0., "lugn", |_| {}),
            k(0.7, 0.55, "tanker", |_| {}),
            fryst(k(2.9, 0.1, "lugn", |x| { x.stor = 1.3; x.bryn = 1.; x.bryn_hojd = 1.; x.blick = [0.1, 0.45]; x.nick = -0.16; x.mun = 0.45; x.smal = 1.; x.le = 0.5; x.sned = 0.; x.tryck = -0.04; x.svans = 0.; })),
            k(3.9, 0.4, "glad-hopp", |x| { *x = uttryck("glad"); x.mun = 0.85; x.nick = -0.16; x.svans = 0.3; x.svans_takt = 2.4; x.svans_lyft = 0.3; }),
        ],
        // ledsen … lyfter blicken (någon säger något snällt) → hoppfull → glad → stolt liten haka upp
        "ledsen-hopp" => vec![
            k(0., 0., "ledsen", |_| {}),
            k(2.2, 0.6, "ledsen", |x| { x.ledsen = 0.7; x.blick = [0.25, 0.5]; x.nick = 0.04; x.hals = 0.08; }),
            k(3.5, 0.7, "lugn", |x| { x.bryn = 0.6; x.bryn_lut = 0.35; x.le = 0.75; x.stor = 1.1; x.blick = [0.2, 0.3]; x.svans = 0.05; }),
            k(4.9, 0.4, "glad", |x| { x.mun = 0.6; x.svans = 0.22; }),
            k(6.3, 0.5, "stolt", |_| {}),
        ],
        // anstränger sig (knip, darr) → puh! → stolt
        "klarade-det" => vec![
            k(0., 0., "kampar", |_| {}),
            k(1.1, 0.25, "kampar-knip", |_| {}),
            k(2.5, 0.35, "lugn", |x| { x.mun = 0.35; x.smal = 0.8; x.le = 0.6; x.stor = 1.1; x.tryck = -0.02; x.nick = -0.04; }),
            k(3.4, 0.5, "stolt", |_| {}),
        ],
        // pratar, men blicken glider iväg … huvudet följer, nyfiken … kommer på sig själv (hoppsan) → generat litet leende
        "distraherad" => vec![
            k(0., 0., "pratar", |_| {}),
            k(1.8, 0.5, "lugn", |x| { x.blick = [-0.85, 0.4]; x.le = 0.7; }),
            k(2.6, 0.7, "nyfiken", |x| { x.blick = [-0.8, 0.4]; x.vrid = -0.08; x.luta = -0.3; }),
            fryst(k(4.2, 0.15, "lugn", |x| { x.blick = [0.15, 0.05]; x.stor = 1.18; x.bryn = 0.8; x.bryn_hojd = 0.6; x.mun = 0.35; x.smal = 1.; x.le = 0.3; x.sned = 0.; x.tryck = 0.03; })),
            k(5.0, 0.45, "blyg", |x| { x.blick = [0.3, -0.3]; x.vrid = -0.2; x.nick = 0.08; x.kind = 0.8; x.le = 1.0; x.sned = 0.35; x.bredd = 0.8; }),
        ],
        _ => vec![k(0., 0., "lugn", |_| {})],
    }
}

/// uttrycket vid tiden t i en spelad stund
pub fn spela(n: &[Nyckel], t: f64) -> Uttryck {
    let i = n.iter().rposition(|k| k.t <= t).unwrap_or(0);
    let b = &n[i];
    let lev = |k: &Nyckel| levande(k.namn, t - k.t, k.x);
    let mut x = if i > 0 {
        let a = &n[i - 1];
        let u = t - b.t;
        let ov = b.over.max(0.05);
        // kroppen tar längre tid än ansiktet (minst 0,45 s) och börjar 0,08 s efter
        blanda2(&lev(a), &lev(b), mjuk(u / ov), kropp_kurva((u - 0.08) / (ov * 1.3).max(0.45)))
    } else { lev(b) };
    // blinkningar: mitt i varje övergång som byter ögonläge (inte frysta), och en vanlig ca 1,5 s in i långa håll
    let mut nar = vec![];
    for (j, k) in n.iter().enumerate().skip(1) {
        let byter = (n[j - 1].x.glad > 0.5) != (k.x.glad > 0.5) || (n[j - 1].x.knip > 0.5) != (k.x.knip > 0.5);
        if byter || (k.blinka && k.over >= 0.4) { nar.push(k.t + k.over / 2.); }
        let slut = n.get(j + 1).map_or(f64::MAX, |m| m.t);
        if k.blinka && k.x.glad < 0.5 && k.x.knip < 0.5 && slut - k.t > 2.4 { nar.push(k.t + 1.6); }
    }
    if x.glad < 0.5 && x.knip < 0.5 { x.oppen = x.oppen.min(blink(t, &nar)); }
    x
}
