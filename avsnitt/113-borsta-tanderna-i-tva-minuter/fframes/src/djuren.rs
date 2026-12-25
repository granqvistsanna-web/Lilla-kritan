//! 113:s djur: lejonet (roll 0), zebran (1) och alligatorn (2). Allt som hör till figurerna och inte till rollerna står här: måtten,
//! munnen, borstarmen, tassarna i tittut, kamerans läge vid just det djuret, bilderna och sången. 116 (bondgården) har samma film
//! med djuren i djuren_bondgard.rs (cargo-featuren `bondgard`). Rollernas logik ligger i video.rs.
use fframes::include_media_dir;
use kritan::{rigg::{Ansikte, Rigg}, v2};

// media-matt/ byggs ur media/ med bygg-media.py: varje bild har ett eget mått, annars kan lika stora bilder byta plats
include_media_dir!(pub struct Bilder, "media-matt");
/// ljudmappens namn och sången (repots rot)
pub const NAMN: &str = "borsta113";
pub const SANG: &str = "avsnitt/113-borsta-tanderna-i-tva-minuter/sang.m4a";
/// scenens tider på sången (scentid i video.rs): 113:s sång är måttet
pub const KARTA: &[[f64; 4]] = &[[0., 166.4, 0., 166.4]];

/// mapp, hjässans y utan öron (skalan blir KROPP / (fotlinjen − hjässan)), tänder per rad, platsen i rummet och munnen som figurens
/// modul räknar den till borsten: [mitten x, bredd ×, höjd ×, y +]
pub struct Djur { pub mapp: &'static str, pub topp: f64, pub n: usize, pub x: f64, pub mun: [f64; 4] }
pub const DJUR: [Djur; 3] = [
    Djur { mapp: "lejonet-lage", topp: 89., n: 4, x: 400., mun: [512., 1.2, 1.2, 47.] },
    Djur { mapp: "zebran-zebbe", topp: 107., n: 4, x: 1010., mun: [510., 1., 1., 82.] },
    Djur { mapp: "alligatorn-allie", topp: 147., n: 8, x: 1440., mun: [512., 2.6, 1., 14.] },
];
pub fn rigg(i: usize) -> Rigg { v2::rigg(DJUR[i].mapp).expect("figurens feature") }
/// munnen som den ritas, i figurens ruta: mitten x och [rx, ry, d, my]
pub fn mun(i: usize, f: &Ansikte) -> (f64, [f64; 4]) {
    let [cx, kx, ky, dy] = DJUR[i].mun;
    (cx + f.le_x * if i == 0 { kx } else { 1. }, [f.mun[0] * kx, f.mun[1] * ky, f.mun[2], f.mun[3] + dy])
}
/// munnen som figurens modul räknar borsten ur (delar::borst_mal); samma som mun() hos de här tre
pub fn borst_mun(i: usize, f: &Ansikte) -> (f64, [f64; 4]) { mun(i, f) }

/// Borstarmen, riggarnas tal (lage.rs, zebbe.rs, allie.rs) i figurens ruta: armens led RIGG_ARM[0], armens riktning i bilden
/// BORSTE.axel, längden till tassen 0,8 · BORSTE.l. FASTE = från leden till fästet på kroppens sida när tassen håller borsten.
pub const LED: [[f64; 2]; 3] = [[236., 574.], [220., 569.], [219., 560.]];
pub const ARM_V: [f64; 3] = [135., 130., 125.];
pub const ARM_L: [f64; 3] = [110.4, 96.8, 99.2];
pub const FASTE: [[f64; 2]; 3] = [[70., 40.]; 3];
/// armens riktning när tassen är nära fästet, [x, y, avståndet där den tonat ut] i figurens ruta (vinkel_uppe i video.rs): lejonets hela arm
/// ligger längs borsten med roten utanför sidan, alligatorns pekar uppåt
pub const NARA: [[f64; 3]; 3] = [[60., 0., 50.], [20., -8., 25.], [0., -80., 1e9]];
/// armbilden med tonad rot (-klapp): zebran och alligatorn, den hela armens rot har en prickig ljus kant i närbild
pub const HAND: [f64; 3] = [0., 1., 1.];
/// kastet: armens riktning i svingens topp och borstens vridning där
pub const KAST_V: [f64; 3] = [210., 210., 205.];
pub const KAST_BV: [f64; 3] = [-80., -80., -75.];

/// Tittut, per djur i figurens ruta: tassens mitt (sidled från munnens mitt, y) och armens riktning (grader, vänster arm; höger är
/// spegelvänd), och från leden till tassens mitt i bilden. Armbilderna, och högra armens led (vänstra står i LED).
pub const TASS: [[f64; 4]; 3] = [[43., 538., -72., 83.], [33., 544., -72., 79.], [41., 498., -72., 74.]];
pub const ARMBILD: [[&str; 2]; 3] = [["lage-arm-l-gang.png", "lage-arm-r-gang.png"], ["zebbe-arm-l.png", "zebbe-arm-r.png"], ["allie-arm-l-fram.png", "allie-arm-r-fram.png"]];
pub const LED_R: [[f64; 2]; 3] = [[786., 572.], [795., 568.], [796., 560.]];

/// hur långt ut den långa radens borste åker på "hit" och "dit" (1 = munnens kant)
pub const LANG_UT: f64 = 0.72;
/// Munbildernas zoom: lejonet och zebran har hela huvudet i bild (luft över manen och öronen, handfatet kapat i nederkant): 3,5 är det
/// närmaste där munnen ändå ryms. MUN_X flyttar kameran i sidled: lejonets man går fri från tandraden uppe till höger och muggen står
/// hel i bildens högerkant (tuben kapas mitt i), zebran har handfatet utanför bilden.
pub const MUN_Z: [f64; 3] = [3.5, 3.5, 3.5];
pub const MUN_X: [f64; 3] = [48., 10., 40.];
/// närbilden på tänderna när de blir vita ("Tand för tand blir ren och vit", en i varje runda): zoomen och kamerans mitt över munnens
pub const TAND_Z: [f64; 3] = [11., 11., 9.6];
pub const TAND_Y: [f64; 3] = [-6., -4., 0.];
/// ansiktsbilderna (halvnära): zoomen och kamerans förskjutning i sidled från djuret; SLUT_X = extra i slutet (51a–c): alligatorn slår
/// ut armarna, kameran lite åt vänster så att tassen ryms (tandraden är borta då)
pub const ANS_Z: [f64; 3] = [2.8; 3];
/// hur långt öronen sticker upp över hjässan i ansiktsbilden, i px vid zoom 1 (bara åsnans långa öron)
pub const ORON: [f64; 3] = [0.; 3];
pub const ANS_X: [f64; 3] = [57., -65., 137.];
pub const SLUT_X: [f64; 3] = [0., 0., -45.];
/// ljusare sken på väggen bakom djuret i närbilderna (den gröna alligatorn mot den gröna väggen)
pub const SKEN: [bool; 3] = [false, false, true];
/// svansens extra vinkel: lejonets lite lägre, så att tofsen inte ligger mot tassen i närbild
pub const SVANS: [f64; 3] = [20., 0., 0.];
/// baken i sittposen, i riggens px över fötterna
pub const SITS: [f64; 3] = [25.; 3];

/// de tre på rad står tätt, 330 px isär kring bildens mitt, med zebran främst: de överlappar lite som i provbild 40
pub const TRIO_D: f64 = 330.;
/// kameran för de tre på rad [zoom, x, y]: nära (djuren två tredjedelar av bildens höjd) med alla tre helt i bild, lejonets vänstra
/// tass och alligatorns svans ca 3 % från kanterna
pub const TRE: [f64; 3] = [1.65, 982., 725.];
/// samma tre på "Runt och runt" (1:52), men 27 px högre upp i rummet: tandraden uppe till höger går fri från alligatorns huvud
pub const RUNT: [f64; 3] = [1.65, 982., 698.];
/// vinkningens höjd (1 = riggens): hundens korta arm lyfts lägre, annars försvinner den bakom örat
pub const VINK: [f64; 3] = [1.; 3];
