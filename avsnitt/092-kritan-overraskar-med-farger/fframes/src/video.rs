//! 092 Kritan överraskar med färger (v2 "Picknickkorgen") i fframes: 2D-scenen ur scener/rummet/index.html porterad till Rust
//! (Sanna 2026-12-18: "rebuild in rust"). Samma rum, papper, korg, filt, saker, kanin, kritan och kamera; tiderna, replikerna
//! och händelserna ur storyboard/rader.mjs (node fframes/hamta.mjs → data/rader.json).
//!
//! Feedback 2026-12-18 på förhandsvisningen (renderad 00:51) inbyggd här:
//!   0:17 "lower music": ABC-bädden 0,22 → 0,11 (−6 dB).
//!   0:37 "better drawing": äpplets teckning ritad om efter bilden (rund kropp, stjälk, blad med mittnerv, glans) i stället för
//!        den taggiga konturen där stjälken och bladet var ett enda drag.
//!   0:46 "remove clock ticking": hemmaljudet (hemmaljud-1, där klockan tickar) är borta.
//!   0:52 "make the red color big first and then small in the row": färgmärket slås upp stort bredvid saken på färgordet,
//!        står 1 s och flyger sedan i en båge och krymper till sin plats i raden.
//!   0:54 "make basket much larger, and maybe things can go inside basket": korgen 1,45 × (förut 0,86), och sakerna sjunker
//!        ner i den så att de inte syns (de åker över kanten och ner, inte genom sidan). Grodan sitter kvar på kanten.
//!
//! Feedback 2026-12-18 på v3 (renderad 17:30):
//!   1:29 "lower music": ABC-bädden 0,11 → 0,05 (−7 dB till), i hela scenen (bädden är lika stark hela tiden, inget ställe sticker ut).
//!   1:53 "polish all drawings": banan, groda, glass, druvor och nalle ritade om efter bilderna (se drag()); alla åtta lagda ovanpå
//!        sina bilder och kontrollerade, nallens kontur ritad för hand (den spårade hade hack) och öronens ringar flyttade till öronen.
//!
//! Rendera (härifrån): bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../scener/rummet/rummet.mp4
//!   och cargo run --release -- audio render -o ../scener/rummet/rummet-effekter.wav   (samma filnamn som Playwright-scenen)
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::kanel;
use kritan::klistermarke;
use kritan::kritan_ritar::{self as kr, Drag, Tider};
use kritan::ljud::{self, Ljud};
use kritan::rigg::{Ansikte, Blinka, Pose, Rigg};
use serde_json::{Value, json};
use std::f64::consts::PI;

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
type P = [f64; 2];

// ---- små hjälpare (som i index.html) ----
fn kl(k: f64) -> f64 { k.clamp(0., 1.) }
fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
fn mjuk(k: f64) -> f64 { let k = kl(k); k * k * (3. - 2. * k) }
fn del(a: f64, b: f64, t: f64) -> f64 { mjuk((t - a) / (b - a)) }
fn bump(a: f64, b: f64, t: f64) -> f64 { if t <= a || t >= b { 0. } else { (PI * (t - a) / (b - a)).sin() } }
fn lerp2(a: P, b: P, k: f64) -> P { [lerp(a[0], b[0], k), lerp(a[1], b[1], k)] }
fn f1(x: f64) -> String { format!("{:.1}", x) }
fn f3(x: f64) -> String { format!("{:.3}", x) }
/// en ellips som fyra kurvor (kritan_ritar mäter inte bågkommandon): vänster → ner → höger → upp → vänster, som JS ring()
fn ring(x: f64, y: f64, rx: f64, ry: f64) -> String {
    let (kx, ky) = (0.5523 * rx, 0.5523 * ry);
    format!("M{} {y} C{} {} {} {} {x} {} C{} {} {} {} {} {y} C{} {} {} {} {x} {} C{} {} {} {} {} {y}",
        x - rx, x - rx, y + ky, x - kx, y + ry, y + ry, x + kx, y + ry, x + rx, y + ky, x + rx,
        x + rx, y - ky, x + kx, y - ry, y - ry, x - kx, y - ry, x - rx, y - ky, x - rx)
}
/// en halvcirkel över (x, y) som två kurvor, från vänster (medsols) eller från höger (motsols)
fn halv(x: f64, y: f64, r: f64, fran_vanster: bool) -> String {
    let k = 0.5523 * r;
    if fran_vanster { format!("C{} {} {} {} {x} {} C{} {} {} {} {} {y}", x - r, y - k, x - k, y - r, y - r, x + k, y - r, x + r, y - k, x + r) }
    else { format!("C{} {} {} {} {x} {} C{} {} {} {} {} {y}", x + r, y - k, x + k, y - r, y - r, x - k, y - r, x - r, y - k, x - r) }
}

// ---- mått (1920 × 1080) ----
const DS: f64 = 0.9;
const GOLV: f64 = 1012.;
const KAN0: P = [380., GOLV];
const KAN1: P = [430., GOLV + 6.];
const SVART: f64 = 0.6;
const PAP: (f64, f64, f64, f64) = (760., 110., 900., 580.);
const PAP_MITT: P = [PAP.0 + PAP.2 / 2., PAP.1 + PAP.3 * 0.52];
const SAK_STOR: f64 = 440.;
const VANT: P = [PAP.0 + PAP.2 - 60., PAP.1 + 80.];
const RAD_Y: f64 = 64.;
const RAD_D: f64 = 70.;
fn rad_x(i: usize) -> f64 { PAP.0 + 70. + i as f64 * 95. }
/// färgmärket stort först (feedback 0:52): uppe till vänster på papperet, bredvid saken
const STOR_MARKE: P = [868., 228.];
const STOR_D: f64 = 175.;
/// korgen (feedback 0:54: mycket större): botten mitt, skala
const KORG: P = [900., 1040.];
const KS: f64 = 1.45;
const KORG_W: f64 = 300. * KS;
const KORG_WB: f64 = 250. * KS;
const KORG_H: f64 = 150. * KS;
const KORG_RY: f64 = 28. * KS;
const KORG_TOPP: f64 = KORG[1] - KORG_H;
const FILT_GOLV: [P; 4] = [[200., 928.], [1360., 928.], [1430., 1074.], [130., 1074.]];
const FILT_PAP: [P; 4] = [[PAP_MITT[0] - 300., PAP_MITT[1] - 180.], [PAP_MITT[0] + 300., PAP_MITT[1] - 180.], [PAP_MITT[0] + 300., PAP_MITT[1] + 180.], [PAP_MITT[0] - 300., PAP_MITT[1] + 180.]];
const BAGE: [&str; 6] = ["#D9412B", "#EE8A2B", "#F2C230", "#5E9E3A", "#3C86D0", "#8A55B5"];
/// regnbågen till höger om kaninen (feedback 1:53 i v3: förut 960/700, då gick vänstra foten, linjen och kritan över kaninens ansikte)
const BX: f64 = 1270.;
const BY: f64 = 822.;
const BR: f64 = 580.;
const BB: f64 = 34.;
const BI: f64 = BR - 6. * BB;
const LINJE: &str = "#3a2c28";   // neutral kritlinje (godkänt avsteg: linjen får inte avslöja färgen)
const BRED: f64 = 12.;
/// nallen på filten och kritan på picknicken: till höger om den större korgen
const NALLE_FILT: P = [1262., GOLV - 104.];
const KRITA_FILT: P = [1432., 902.];
/// ABC-bädden (feedback 0:17: lägre, 0,22 → 0,11; feedback 1:29 i v3: ännu lägre, 0,11 → 0,05, −7 dB; bädden är jämn,
/// så hela scenen sänks, inte bara 1:29)
const BADD_VOL: f64 = 0.05;

// ---- sakerna ----
/// [namn, bild i media/, w, h]
const SAKER: [(&str, &str, [f64; 2]); 8] = [
    ("applet", "applet-rott-v3-tunn.png", [729., 836.]), ("banan", "banan-v2-tunn.png", [1659., 1535.]), ("groda", "groda-abc.png", [785., 682.]),
    ("morot", "morot.png", [1024., 572.]), ("glass", "glass-rosa.png", [252., 427.]), ("druvor", "druvor-tunn.png", [752., 900.]),
    ("nalle", "nalle-v2-ljus-tunn.png", [848., 856.]), ("agg", "agg-abc.png", [620., 834.]),
];
/// konturen först, sedan 2–6 detaljstreck (kritan-ritar); grodan, moroten, glassen och druvorna ritas i delar (gissningen)
fn drag(n: &str, k: &str) -> Vec<String> {
    let s = |v: &[&str]| v.iter().map(|x| x.to_string()).collect::<Vec<_>>();
    match n {
        // feedback 0:37 "better drawing": kroppen, stjälken, bladet och mittnerven, glansen, mätta på bilden (röda kroppen x 36–692, y 184–792)
        "applet" => s(&["M368 230 C420 175 560 165 630 240 C690 300 700 420 680 520 C660 640 600 760 520 785 C470 795 430 790 400 775 C370 790 330 795 285 790 C180 770 90 680 55 560 C25 450 30 330 90 250 C150 175 300 170 368 230 Z",
            "M335 113 Q354 175 366 226", "M377 221 C408 117 477 58 547 40 C550 128 477 208 377 221 Z", "M388 206 Q456 142 529 60", "M131 361 Q146 292 211 273"]),
        // feedback 1:53 "polish all drawings": banan, groda, glass, druvor och nalle ritade om efter bilderna (rutnät på bilden, sedan
        // teckningen ovanpå bilden): en ren kontur i stället för den spårade, och detaljer som ligger på bildens delar
        "banan" => s(&["M1425 80 C1430 50 1460 42 1500 44 C1545 44 1562 58 1556 92 C1545 200 1530 300 1560 410 C1610 520 1615 700 1595 820 C1560 1020 1420 1230 1220 1360 C1030 1480 780 1510 620 1495 C420 1470 230 1340 120 1200 C80 1160 50 1140 40 1110 C30 1070 60 1020 110 1012 C300 1050 470 1060 620 1010 C820 940 1000 800 1120 640 C1220 500 1300 380 1380 340 C1410 320 1415 250 1420 150 C1422 120 1422 95 1425 80",
            "M1430 140 Q1490 128 1552 136", "M116 1016 Q100 1080 106 1148", "M1462 430 C1470 700 1380 960 1150 1130 C950 1260 700 1270 550 1272"]),
        // grodan: kroppen med ögonknölen, framtassarna och bakfoten i ett drag; ögat, magens kant, framtassen, låret och benet
        "groda" => { let mut v = s(&["M22 196 C30 140 100 100 206 76 C212 34 248 12 288 12 C330 12 352 40 357 96 C470 102 600 142 690 228 C752 296 776 420 764 510 C756 566 728 588 702 596 C716 620 706 646 668 648 L432 650 C398 650 392 622 422 612 L360 606 C362 636 340 652 296 652 C252 654 232 640 236 620 C238 606 252 604 262 606 C252 580 248 556 240 556 C232 556 229 575 229 594 C230 616 208 622 180 618 C146 614 142 588 166 580 L164 488 C120 380 60 290 22 196"]);
            v.push(ring(281., 88., 26., 28.));
            v.extend(s(&["M32 194 C160 186 236 244 258 334 C276 414 274 500 270 598", "M362 470 L357 600",
                "M692 410 C632 344 522 334 472 372 C430 404 426 488 446 546 C462 584 500 592 536 590", "M578 450 C640 490 688 542 700 594"])); v }
        "morot" => s(&["M218 250 Q160 188 108 205 Q98 236 218 262", "M218 282 Q130 255 78 282 Q120 312 218 292", "M218 306 Q150 320 112 352 Q170 362 218 322",
            "M222 285 C222 175 260 140 380 142 C560 146 800 205 940 278 C800 352 560 415 380 425 C260 428 222 395 222 285",
            "M342 152 Q348 200 338 256", "M478 158 Q482 195 470 228", "M415 322 Q420 375 426 425", "M760 322 Q768 350 765 372"]),
        // glassen bit för bit (rader.mjs: streck 0–4, 5, resten): struten med våffelmönstret (två streck åt var håll), kulans vågiga kant, kulan
        "glass" => s(&["M52 202 L125 405 L200 202", "M66 240 L150 330", "M112 206 L172 272", "M186 240 L102 330", "M140 206 L80 272",
            "M32 150 Q14 165 24 184 Q50 206 75 196 Q100 210 125 198 Q150 210 175 196 Q200 206 228 184 Q236 165 216 150",
            "M32 150 Q30 70 80 35 Q125 10 170 35 Q220 70 216 150"]),
        // druvorna bit för bit (rader.mjs: en ring, två, tre): de tre översta druvorna, sedan klasens ytterkant som bågar runt de nio yttre druvorna (mätta på bilden), stjälken, bladet med nerven och två skiljelinjer
        "druvor" => s(&["M209 295 C209 348.0208 251.9792 391 305 391 C358.0208 391 401 348.0208 401 295 C401 241.9792 358.0208 199 305 199 C251.9792 199 209 241.9792 209 295", "M388 294 C388 344.8116 429.1884 386 480 386 C530.8116 386 572 344.8116 572 294 C572 243.1884 530.8116 202 480 202 C429.1884 202 388 243.1884 388 294", "M288 464 C288 516.4685 330.5315 559 383 559 C435.4685 559 478 516.4685 478 464 C478 411.5315 435.4685 369 383 369 C330.5315 369 288 411.5315 288 464", "M141 388 C91 399 41 367 29 317 C17 267 47 216 97 203 C147 190 199 220 212 269 C224 230 259 201 300 199 C341 197 379 222 394 260 C408 227 440 204 476 202 C512 200 546 220 562 252 C586 215 635 201 675 221 C715 241 734 287 719 329 C704 371 660 396 617 386 C648 414 657 460 638 497 C618 535 576 554 535 544 C570 572 580 622 558 662 C536 702 488 719 446 703 C482 740 484 799 448 838 C413 876 354 881 314 848 C274 815 266 756 297 714 C256 720 217 697 202 659 C186 621 198 578 231 553 C186 569 137 551 114 509 C92 468 103 416 141 388", "M378 228 C372 170 360 120 340 82 Q358 62 385 70 C395 120 400 170 402 220", "M405 195 C430 100 540 35 648 42 C655 110 590 200 405 195", "M425 182 Q520 120 625 62", "M398 663 C380 632 382 594 403 564", "M307 703 C345 664 407 664 445 703"]),
        // nallen (feedback 1:53 i v3): konturen ritad för hand på rutnätet i stället för den spårade (som hade hack vid halsen, armarna och
        // fötterna), sedan öronen, nosen, ögonen, magen, armarnas innerkant och trampdynorna (lägen mätta på bilden)
        "nalle" => vec!["M418 70 C438.7 70 461 69.7 480 74 C499 78.3 519 97.3 532 96 C545 94.7 546.7 72.8 558 66 C569.3 59.2 586.3 54 600 55 C613.7 56 630.5 62.3 640 72 C649.5 81.7 656.2 100 657 113 C657.8 126 650.3 140.2 645 150 C639.7 159.8 626.2 161.7 625 172 C623.8 182.3 635.5 197 638 212 C640.5 227 641.3 244 640 262 C638.7 280 634.7 303.3 630 320 C625.3 336.7 617 351.3 612 362 C607 372.7 596.7 376.3 600 384 C603.3 391.7 620.7 399 632 408 C643.3 417 654.7 425 668 438 C681.3 451 700 469 712 486 C724 503 735 524.3 740 540 C745 555.7 744 569.3 742 580 C740 590.7 735.7 598 728 604 C720.3 610 704.7 611.3 696 616 C687.3 620.7 670.7 628.7 676 632 C681.3 635.3 711 633 728 636 C745 639 766 639.7 778 650 C790 660.3 798 681 800 698 C802 715 796.7 736.7 790 752 C783.3 767.3 774 782.3 760 790 C746 797.7 729.3 798.7 706 798 C682.7 797.3 651 789 620 786 C589 783 553.7 780.7 520 780 C486.3 779.3 452 782 418 782 C384 782 349.7 779.3 316 780 C282.3 780.7 245.3 782.7 216 786 C186.7 789.3 161.3 799.3 140 800 C118.7 800.7 101.7 798 88 790 C74.3 782 64 767.3 58 752 C52 736.7 50 714.7 52 698 C54 681.3 60.7 662.3 70 652 C79.3 641.7 93 638.7 108 636 C123 633.3 154 639.3 160 636 C166 632.7 152.3 622.3 144 616 C135.7 609.7 116.7 605.7 110 598 C103.3 590.3 104.7 579.7 104 570 C103.3 560.3 101 554 106 540 C111 526 122 503 134 486 C146 469 164.7 451 178 438 C191.3 425 203.7 417 214 408 C224.3 399 238 391.7 240 384 C242 376.3 231.3 372.7 226 362 C220.7 351.3 212.7 336.7 208 320 C203.3 303.3 199.3 280 198 262 C196.7 244 197.3 227 200 212 C202.7 197 215 182.3 214 172 C213 161.7 199 159.8 194 150 C189 140.2 183 126 184 113 C185 100 190.7 81.7 200 72 C209.3 62.3 226.3 56 240 55 C253.7 54 271 59.2 282 66 C293 72.8 293.7 94.7 306 96 C318.3 97.3 337.3 78.3 356 74 C374.7 69.7 397.3 70 418 70".into(), ring(254., 120., 32., 36.), ring(598., 118., 32., 36.), ring(425., 314., 70., 52.), ring(352., 246., 15., 20.), ring(498., 246., 15., 20.),
            ring(427., 590., 144., 140.), "M262 410 C225 470 215 540 222 610".into(), "M592 410 C630 470 640 540 634 610".into(), ring(120., 732., 34., 54.), ring(734., 734., 32., 42.)],
        "agg" => vec![k.to_string(), "M150 330 Q160 220 230 150".into()],
        _ => vec![],
    }
}
/// var i korgen sakerna ligger: [dx från korgens mitt, storlek, rot]; feedback 0:54: helt nere i korgen (toppen under framkanten)
const I_KORG: [(&str, f64, f64, f64); 5] = [("druvor", -80., 128., 8.), ("applet", 60., 116., -10.), ("glass", -10., 150., 16.), ("banan", 20., 190., -24.), ("agg", 90., 96., 12.)];
const I_ORDNING: [&str; 5] = ["druvor", "applet", "glass", "banan", "agg"];
const GLADA: [&str; 7] = ["glad", "jatteglad", "fnissig", "stolt", "kawaii", "skrattar", "ivrig"];

/// en ritning: dragen mätta som i webbläsaren, rutan och var varje drag slutar (andel av hela ritandet, med glidningarna)
struct Ritning { drag: Vec<Drag>, ruta: [f64; 4], gr: Vec<f64> }
impl Ritning {
    fn ny(d: &[String]) -> Self {
        let (drag, ruta) = kr::mat(d);
        let (mut acc, mut slut) = (0., vec![]);
        for i in 0..drag.len() {
            if i > 0 { let dist = (drag[i].a[0] - drag[i - 1].b[0]).hypot(drag[i].a[1] - drag[i - 1].b[1]); if dist > 4. { acc += 0.4 + dist / 700.; } }
            acc += drag[i].l / 300.; slut.push(acc);
        }
        Self { drag, ruta, gr: slut.iter().map(|x| x / acc).collect() }
    }
}
struct Sak { namn: &'static str, bild: &'static str, wh: [f64; 2], bbox: [f64; 4], rit: Ritning }

/// en sak i scenen: bildens px → scenen (sakT)
struct Tr { s: f64, cx: f64, cy: f64, mx: f64, my: f64, rot: f64 }
impl Tr {
    fn ny(b: [f64; 4], cx: f64, cy: f64, stor: f64, rot: f64) -> Self {
        Tr { s: stor / (b[2] - b[0]).max(b[3] - b[1]), cx, cy, mx: (b[0] + b[2]) / 2., my: (b[1] + b[3]) / 2., rot }
    }
    fn t(&self) -> String { format!("translate({} {}) rotate({}) scale({:.4}) translate({} {})", f1(self.cx), f1(self.cy), f1(self.rot), self.s, f1(-self.mx), f1(-self.my)) }
    fn i(&self, [px, py]: P) -> P {
        let (c, si) = (self.rot.to_radians().cos(), self.rot.to_radians().sin());
        [self.cx + self.s * ((px - self.mx) * c - (py - self.my) * si), self.cy + self.s * ((px - self.mx) * si + (py - self.my) * c)]
    }
}

#[derive(Default, Clone)]
struct Ev { rit: Vec<(f64, f64, i64)>, fyll: Vec<(f64, Option<String>)>, flytt: Vec<(f64, f64, String, f64)>, vanta: Option<f64>, ut: Option<f64> }
struct Rad { id: String, vy: String, s: f64, d: f64, sak: String, malin: Vec<(usize, f64)> }

/// fargLage: bas = senaste klara fyllningen, ny = den som växer just nu (färg, 0–1), forsta = första fyllningens förlopp
struct FargLage { bas: Option<String>, ny: Option<(String, f64)>, forsta: f64 }

#[derive(Default)]
struct Lager<'a> { platta: Vec<Svgr<'a>>, papper: Vec<Svgr<'a>>, golv: Vec<Svgr<'a>>, figurer: Vec<Svgr<'a>>, korgbak: Vec<Svgr<'a>>, ikorg: Vec<Svgr<'a>>,
    korgfram: Vec<Svgr<'a>>, saker: Vec<Svgr<'a>>, krita: Vec<Svgr<'a>> }

#[derive(Clone, Copy, PartialEq)]
enum Lag { Saker, Ikorg }

/// tillval för en sak (sak() i index.html)
#[derive(Clone, Copy)]
struct SakOpt { rot: f64, sx: f64, sy: f64, linje: bool, klipp: Option<f64> }
const OPT: SakOpt = SakOpt { rot: 0., sx: 1., sy: 1., linje: false, klipp: None };

/// sakens läge: mitt, storlek, rot, var (plats eller "luft"), förloppet i luften, flygningens start- och målplats
struct Lage { x: f64, y: f64, stor: f64, rot: f64, var: String, u: f64, fran: String, dit: String }

struct Skutt { pos: P, luft: bool, u: f64, strack: f64 }

pub struct Rummet {
    rader: Vec<Rad>,
    rost: Vec<(String, f64)>,
    rostmapp: String,
    farger: Vec<(String, String)>,   // (sak, hex) i ordning
    saker: Vec<Sak>,
    filt_rit: Ritning,
    regn_rit: Ritning,
    ev: Vec<(String, Ev)>,
    t_nick: f64, t_rulla: f64, t_krita_filt: f64, t_filt_hopp: f64,
    duration: f64,
    rigg: Rigg,
    blink: Blinka,
    ljud: Vec<Ljud>,
}

impl Default for Rummet { fn default() -> Self { Self::new() } }

impl Rummet {
    pub fn new() -> Self {
        let j: Value = serde_json::from_str(include_str!("../data/rader.json")).expect("data/rader.json (node fframes/hamta.mjs)");
        let rost: Vec<(String, f64)> = j["ROST"].as_array().unwrap().iter().map(|r| (r[0].as_str().unwrap().to_string(), r[1].as_f64().unwrap())).collect();
        let mut acc = 0.;
        let mut rader = vec![];
        let mut ev: Vec<(String, Ev)> = vec![];
        let (mut t_nick, mut t_rulla, mut t_krita_filt) = (0., 1e9, 1e9);
        fn e<'e>(ev: &'e mut Vec<(String, Ev)>, n: &str) -> &'e mut Ev {
            if let Some(i) = ev.iter().position(|x| x.0 == n) { &mut ev[i].1 } else { ev.push((n.to_string(), Ev::default())); &mut ev.last_mut().unwrap().1 }
        }
        for r in j["RADER"].as_array().unwrap() {
            let (d, s) = (r["d"].as_f64().unwrap(), acc);
            acc += d;
            for x in r["ev"].as_array().unwrap() {
                let a = x.as_array().unwrap();
                let (typ, n) = (a[0].as_str().unwrap(), a[1].as_str().unwrap_or(""));
                let fl = |i: usize| a[i].as_f64().unwrap();
                match typ {
                    "rit" => e(&mut ev, n).rit.push((s + fl(2), s + fl(3), a[4].as_i64().unwrap())),
                    "fyll" => e(&mut ev, n).fyll.push((s + fl(2), a[3].as_str().map(String::from))),
                    "flytt" => e(&mut ev, n).flytt.push((s + fl(2), fl(3), a[4].as_str().unwrap().to_string(), fl(5))),
                    "vanta" => { let x = e(&mut ev, n); if x.vanta.is_none() { x.vanta = Some(s + fl(2)); } }
                    "ut" => { let x = e(&mut ev, n); if x.ut.is_none() { x.ut = Some(s + fl(2)); } }
                    "nick" => t_nick = s + fl(1),
                    "rulla" => t_rulla = s + fl(1),
                    "krita-filt" => t_krita_filt = s + fl(1),
                    _ => {}
                }
            }
            rader.push(Rad { id: r["id"].as_str().unwrap().into(), vy: r["vy"].as_str().unwrap_or("").into(), s, d, sak: r["sak"].as_str().unwrap_or("").into(),
                malin: r["malin"].as_array().unwrap().iter().map(|m| (m[0].as_u64().unwrap() as usize, m[1].as_f64().unwrap())).collect() });
        }
        let duration = acc + SVART;
        let t_filt_hopp = rader.iter().find(|r| r.id == "filt-ner").unwrap().s + 2.4 + 0.45;
        let saker = SAKER.iter().map(|&(namn, bild, wh)| {
            let k = &j["KONTUR"][namn];
            let bbox: Vec<f64> = k["bbox"].as_array().unwrap().iter().map(|v| v.as_f64().unwrap()).collect();
            Sak { namn, bild, wh, bbox: [bbox[0], bbox[1], bbox[2], bbox[3]], rit: Ritning::ny(&drag(namn, k["d"].as_str().unwrap())) }
        }).collect();
        let filt_rit = {
            let [a, b, c, d] = FILT_PAP;
            let p = |q: P| format!("{} {}", f1(q[0]), f1(q[1]));
            // feedback 1:53 i v3: rutorna ritas på filtens egna randkanter (åttondelar och femtedelar i filt()), inte på tredjedelar
            let lod = |u: f64| format!("M{} L{}", p(lerp2(a, b, u)), p(lerp2(d, c, u)));
            let vag = |v: f64| format!("M{} L{}", p(lerp2(a, d, v)), p(lerp2(b, c, v)));
            Ritning::ny(&[format!("M{} L{} L{} L{} Z", p(a), p(b), p(c), p(d)), lod(0.25), lod(0.5), lod(0.75), vag(0.4), vag(0.6)])
        };
        // regnbågen: ytterbågen och innerbågen i ett drag, sedan två randkanter (feedback 1:53 i v3) så att bågens band syns i teckningen
        let regn_rit = Ritning::ny(&[format!("M{} {BY} {} L{} {BY} {} Z", BX - BR, halv(BX, BY, BR, true), BX + BI, halv(BX, BY, BI, false)),
            format!("M{} {BY} {}", BX - (BR - 2. * BB), halv(BX, BY, BR - 2. * BB, true)), format!("M{} {BY} {}", BX + (BR - 4. * BB), halv(BX, BY, BR - 4. * BB, false))]);
        let farger = j["FARGER"].as_array().unwrap().iter().map(|f| (f["sak"].as_str().unwrap().to_string(), f["hex"].as_str().unwrap().to_string())).collect();
        let mut v = Rummet { rader, rost, rostmapp: j["ROSTMAPP"].as_str().unwrap().into(), farger, saker, filt_rit, regn_rit, ev, t_nick, t_rulla, t_krita_filt, t_filt_hopp,
            duration, rigg: Rigg::kanel(), blink: Blinka::new(92), ljud: vec![] };
        v.ljud = ljud::las(&v.ljudlista(), ROT);
        v
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "farger092") }

    // ---- ljudet (ljud() i index.html), utan hemmaljudet (feedback 0:46) och med bädden lägre (0:17) ----
    fn ljudlista(&self) -> String {
        let j: Value = serde_json::from_str(include_str!("../data/rader.json")).unwrap();
        let e = "assets/ljud/effekter/";
        let vol = |f: &str| { let n = f.rsplit('/').next().unwrap(); if n.starts_with("kanin-") || n.starts_with("glitter") || n.starts_with("pling") { 0.85 } else { 1. } };
        let mut ut = vec![];
        for (r, rj) in self.rader.iter().zip(j["RADER"].as_array().unwrap()) {
            for &(n, o) in &r.malin {
                let fil = &self.rost[n - 1].0;
                let fil = match fil.strip_prefix("../") { Some(x) => format!("assets/ljud/roster/{x}.m4a"), None => format!("assets/ljud/roster/{}/{fil}.m4a", self.rostmapp) };
                ut.push(json!({ "t": r.s + o, "fil": fil, "vol": 2.5 }));
            }
            for l in rj["ljud"].as_array().unwrap() {
                let f = l[0].as_str().unwrap();
                let k = l.get(2).and_then(|v| v.as_f64()).map_or(1., |v| v / 0.7);
                let mut x = json!({ "t": r.s + l[1].as_f64().unwrap(), "fil": format!("{e}{f}.m4a"), "vol": vol(f) * k });
                if let Some(langd) = l.get(3).and_then(|v| v.as_f64()) { x["langd"] = json!(langd); x["fade"] = json!(0.4); x["loop"] = json!(f.contains("krita-ritar")); }
                ut.push(x);
            }
        }
        ut.push(json!({ "t": 0, "fil": "assets/ljud/musik/abc-bad-lang.m4a", "vol": BADD_VOL / 0.7, "loop": true, "langd": self.duration - SVART, "fade": 2.0 }));
        ut.retain(|c| c["t"].as_f64().unwrap() < self.duration);
        serde_json::to_string(&ut).unwrap()
    }

    // ---- uppslag ----
    fn rr(&self, id: &str) -> &Rad { self.rader.iter().find(|r| r.id == id).unwrap_or_else(|| panic!("raden {id}")) }
    fn ln(&self, n: usize) -> f64 { self.rost[n - 1].1 }
    fn ev(&self, n: &str) -> Option<&Ev> { self.ev.iter().find(|x| x.0 == n).map(|x| &x.1) }
    fn sak_i(&self, n: &str) -> usize { self.saker.iter().position(|s| s.namn == n).unwrap() }
    fn hex(&self, sak: &str) -> Option<&str> { self.farger.iter().find(|f| f.0 == sak).map(|f| f.1.as_str()) }

    fn rit_k(&self, n: &str, gr: &[f64], t: f64) -> f64 {
        let Some(e) = self.ev(n) else { return 0. };
        if e.rit.is_empty() || t < e.rit[0].0 { return 0.; }
        let mut k0 = 0.;
        for &(a, b, till) in &e.rit {
            let k1 = if till < 0 { 1. } else { gr[till as usize] };
            if t < a { return k0; }
            if t < b { return lerp(k0, k1, kr::ritfart((t - a) / (b - a))); }
            k0 = k1;
        }
        k0
    }
    fn farg_lage(&self, n: &str, t: f64) -> FargLage {
        let f: Vec<&(f64, Option<String>)> = self.ev(n).map_or(vec![], |e| e.fyll.iter().filter(|x| t >= x.0).collect());
        let (mut bas, mut ny) = (None, None);
        for (a, fel) in &f { let k = (t - a) / 0.8; let farg = fel.clone().unwrap_or_else(|| "ratt".into()); if k >= 1. { bas = Some(farg); } else { ny = Some((farg, k)); } }
        FargLage { bas, ny, forsta: f.first().map_or(0., |x| kl((t - x.0) / 0.8)) }
    }
    fn krita_t(&self, n: &str) -> Tider {
        let e = self.ev(n).unwrap();
        let (r0, r1) = (e.rit[0].0, e.rit.last().unwrap().1);
        let v = e.vanta.unwrap_or(r1 + 0.2).max(r1 + 0.05);
        let u = e.ut.unwrap_or(1e9);
        Tider { inn: [r0 - 0.7, r0], rit: [r0, r1], vanta: [v, v + 0.8], ut: [u, u + 0.8] }
    }
    fn kan_pos(&self, t: f64) -> P { if t >= self.t_filt_hopp { KAN1 } else { KAN0 } }
    fn i_fig(&self, [x, fot]: P, [px, py]: P) -> P { [x + (px - 512.) * DS, fot + (py - kanel::FOTTER) * DS] }

    /// PLATS[var](sak): [mitt x, mitt y, storlek, rot]
    fn plats(&self, var: &str, n: &str, t: f64) -> [f64; 4] {
        match var {
            "korg" => { let &(_, dx, st, r) = I_KORG.iter().find(|x| x.0 == n).unwrap(); [KORG[0] + dx, KORG_TOPP + KORG_RY * 1.1 + st / 2., st, r] }
            "kant" => [KORG[0] + 0.36 * KORG_W, KORG_TOPP - 66., 150., 0.],
            "hand" => { let h = self.i_fig(self.kan_pos(t), [870., 600.]); [h[0] + 20., h[1] - 10., 230., -22.] }
            "famn" => { let k = self.kan_pos(t); [k[0] + 20., GOLV - 200., 240., 0.] }
            "filt" => [NALLE_FILT[0], NALLE_FILT[1], 210., 0.],
            "golv" => [780., 1000., 1., 0.],
            "visa" => { let h = self.i_fig(self.kan_pos(t), [880., 560.]); [h[0] + 60., h[1] - 40., if n == "banan" { 230. } else { 190. }, if n == "banan" { -20. } else { 0. }] }
            _ => [PAP_MITT[0], PAP_MITT[1], SAK_STOR, 0.],
        }
    }
    fn sak_lage(&self, n: &str, t: f64) -> Lage {
        let (mut var, mut fran) = ("papper".to_string(), self.plats("papper", n, t));
        for (a, d, dit, h) in self.ev(n).map_or(&[][..], |e| &e.flytt[..]) {
            if t < *a { break; }
            let mal = self.plats(dit, n, t);
            if t < a + d {   // lyfter (en femtedel av tiden: större) och flyger i en båge
                let u = (t - a) / d;
                let lyft = (u / 0.25).min(1.);
                let [x, y, s, r] = if u < 0.2 { [fran[0], fran[1] - 14. * lyft, fran[2] * (1. + 0.06 * lyft), fran[3] - 4. * lyft] } else {
                    let w = kl((u - 0.2) / 0.8); let m = 0.75 * w + 0.25 * mjuk(w);
                    [lerp(fran[0], mal[0], m), lerp(fran[1], mal[1], m) - h * (PI * w).sin(), lerp(fran[2], mal[2], m), lerp(fran[3], mal[3], m)] };
                return Lage { x, y, stor: s, rot: r, var: "luft".into(), u, fran: var, dit: dit.clone() };
            }
            var = dit.clone(); fran = mal;
        }
        Lage { x: fran[0], y: fran[1], stor: fran[2], rot: fran[3], var, u: 1., fran: String::new(), dit: String::new() }
    }
    fn landat(&self, n: &str, t: f64) -> f64 { let mut s = -1.; for (a, d, _, _) in self.ev(n).map_or(&[][..], |e| &e.flytt[..]) { if t >= a + d { s = a + d; } } s }

    // ---- kaninens rörelser ----
    fn ff(&self, n: &str) -> Ansikte { let mut f = self.rigg.uttryck(n); if GLADA.contains(&n) { f.glad = [0., 0.]; } f }
    fn fft(&self, n: &str, titt: P) -> Ansikte { let mut f = self.ff(n); f.titt = titt; f }
    fn pp(&self) -> Pose { self.rigg.pose0() }
    fn vink(&self, tl: f64, rikt: f64) -> Pose { let mut p = self.pp(); p.luta = -3.; p.rikt = rikt; p.armar = [0., 86. + 14. * (2. * PI * 1.1 * tl).sin()]; p }

    // ---- bilden ----
    fn rita<'a>(&'a self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let mut l = Lager::default();
        let r = &self.rader[self.rader.iter().rposition(|x| x.s <= t).unwrap_or(0)];
        let tl = t - r.s;
        let kan = self.kan_pos(t);

        // kameran: klipp mellan utsnitten, i väntan kryper den sakta in
        let pz = |z: f64| [z, PAP_MITT[0] + 70., PAP.1 + PAP.3 / 2.];
        let halv = [1.32, kan[0] + 300., GOLV - 380.];
        let nara = [1.95, kan[0] + 30., GOLV - 500.];
        let hel = [1., 960., 540.];
        let kam: [f64; 3] = match r.vy.as_str() {
            "hej" | "filt-ner" | "picknick" | "regn-ritar" | "regn-vanta" | "regn-fyll" | "hejda" => hel,
            "korg" | "nej" | "ge" | "pekar" | "kram" | "plocka" => halv,
            "tom" => [1.55, kan[0] + 260., GOLV - 330.],
            "kritan-kommer" | "in" => [1.04, 1000., 520.],
            "ritar" | "boll" | "vet-redan" => [1.08, 1010., 530.],
            "ritar-nara" | "fyll" | "fel" => pz(1.42),
            "vanta" => pz(lerp(1.42, 1.55, del(0., r.d, tl))),
            "fraga" => pz(lerp(1.42, 1.52, del(0., r.d, tl))),
            "namn" | "mmm" | "hejda-nara" => nara,
            "groda-hopp" => [1.04, 1000., 560.],
            "tillkorg" => [1.04, 990., 560.],
            "plocka-groda" => [1.6, KORG[0] + 0.3 * KORG_W, KORG_TOPP - 40.],
            "regn-tack" => [1.12, 1010., 560.],   // regnbågen flyttad åt höger (1:53 i v3): hela bågen och kaninen i bild
            _ => hel,
        };
        let zoom: f64 = kam[0];
        let tx = (1920. - 1920. * zoom).max((960. - kam[1] * zoom).min(0.));
        let ty = (1080. - 1080. * zoom).max((540. - kam[2] * zoom).min(0.));
        let ks = 0.33 / zoom.sqrt();   // kritaSkala
        let lw = BRED / zoom.sqrt();   // linjens bredd i scenens px

        self.rum(&mut l, t);

        // vilken sak som är på papperet nu: den senaste som börjat ritas och inte flyttat än
        let pa = self.ev.iter().filter(|(n, e)| n != "regn" && !e.rit.is_empty() && t >= e.rit[0].0 - 0.7 && self.sak_lage(n, t).var == "papper").map(|(n, _)| n.as_str()).last();
        self.papper(&mut l, t, pa);

        // färgmärkena: stort först bredvid saken, sedan litet i raden (feedback 0:52)
        for (i, (sak, hex)) in self.farger.iter().enumerate() {
            let Some(tf) = self.ev(sak).and_then(|e| e.fyll.iter().find(|x| x.1.is_none())).map(|x| x.0) else { continue };
            if t < tf + 0.6 { continue; }
            let t0 = tf + 0.9;
            let u = mjuk((t - t0 - 1.0) / 0.6);
            let (x, y, d) = (lerp(STOR_MARKE[0], rad_x(i), u), lerp(STOR_MARKE[1], RAD_Y, u) - 70. * (PI * u).sin(), lerp(STOR_D, RAD_D, u));
            l.krita.push(klistermarke::skiva(t, x, y, d, t0, 1e9, hex, [-5., 4., -4., 5.][i % 4], true));
        }

        // regnbågen på väggen
        if let Some(e) = self.ev("regn") { if t >= e.rit[0].0 {
            let k = self.rit_k("regn", &self.regn_rit.gr, t);
            let fl = self.farg_lage("regn", t);
            let fyll = fl.ny.as_ref().map_or(if fl.bas.is_some() { 1. } else { 0. }, |x| x.1);
            for (i, c) in BAGE.iter().enumerate() {
                let u = kl(fyll * 6. - i as f64 * 0.8); if u <= 0. { continue; }
                let rr = BR - BB / 2. - i as f64 * BB;
                let len = PI * rr;
                l.platta.push(svgr!(<path d={format!("M{} {BY} A{rr} {rr} 0 0 1 {} {BY}", BX - rr, BX + rr)} stroke-dasharray={format!("{:.1} {:.1}", mjuk(u) * len, 2. * len)}
                    fill="none" stroke={*c} stroke-width={BB + 1.} />));
            }
            if fyll >= 1. {
                l.platta.push(svgr!(<path d={format!("M{} {BY} A{} {} 0 0 1 {} {BY} M{} {BY} A{} {} 0 0 1 {} {BY}", BX - BR - 5., BR + 5., BR + 5., BX + BR + 5., BX - BI + 5., BI - 5., BI - 5., BX + BI - 5.)}
                    fill="none" stroke="#fff" stroke-width="9" />));
            }
            let tt = self.krita_t("regn");
            let mid = [BX - BR, BY];
            if k > 0. && fyll < 1. {
                let rb = kr::bana("regn", &self.regn_rit.drag, self.regn_rit.ruta, LINJE, k, t, lw);
                if let Some(h) = rb.html { l.krita.push(svgr!(<g opacity={format!("{:.2}", kr::linje_opacitet(fl.forsta))}>{h}</g>)); }
                self.krita(ctx, &mut l, t, &tt, rb.start, rb.spets, rb.slut, [1640., 240.], None, ks, 0.);
            } else if fyll >= 1. || k >= 1. {
                self.krita(ctx, &mut l, t, &tt, mid, mid, mid, [1640., 240.], None, ks, 0.);
            }
            if fyll > 0. { l.krita.push(kr::gnistor(BX, BY - 0.75 * BR, 0.9 * BR, t - e.fyll[0].0, 7, 54.)); }
        } }

        // filten: på papperet, i luften, sedan platt på golvet
        if let Some(e) = self.ev("filt") { if t >= e.rit[0].0 {
            let fl = self.farg_lage("filt", t);
            let fy = fl.ny.as_ref().map_or(if fl.bas.is_some() { 1. } else { 0. }, |x| x.1);
            let (a, d) = (e.flytt[0].0, e.flytt[0].1);
            if t < a {
                l.saker.push(filt(&FILT_PAP, fy));
                let k = self.rit_k("filt", &self.filt_rit.gr, t);
                let tt = self.krita_t("filt");
                if fl.forsta < 1. {
                    let rb = kr::bana("filt", &self.filt_rit.drag, self.filt_rit.ruta, LINJE, k, t, lw);
                    if let Some(h) = rb.html { l.krita.push(svgr!(<g opacity={format!("{:.2}", kr::linje_opacitet(fl.forsta))}>{h}</g>)); }
                    self.krita(ctx, &mut l, t, &tt, rb.start, rb.spets, rb.slut, VANT, None, ks, 0.);
                } else { self.krita(ctx, &mut l, t, &tt, VANT, FILT_PAP[3], FILT_PAP[3], VANT, None, ks, 0.); }
                if fl.ny.is_some() { l.krita.push(kr::gnistor(PAP_MITT[0], PAP_MITT[1], 300., t - e.fyll[0].0, 5, 44.)); }
            } else {
                let u = kl((t - a) / d); let m = mjuk(u); let lyft = 160. * (PI * u).sin();
                let c: Vec<P> = (0..4).map(|i| { let q = lerp2(FILT_PAP[i], FILT_GOLV[i], m); [q[0], q[1] - lyft * (1. - if i > 1 { 0.3 } else { 0. })] }).collect();
                if u >= 1. { l.golv.push(filt(&FILT_GOLV, 1.)); } else {
                    l.golv.push(svgr!(<ellipse cx="780" cy="1000" rx={f1(600. * m)} ry={f1(60. * m)} fill="#3a2a1a" opacity={f1(0.1 * m)} filter="url(#mjukskugga)" />));
                    l.saker.push(filt(&[c[0], c[1], c[2], c[3]], 1.));
                }
            }
        } }

        // korgen: studsar till när en sak landar i den och när kaninen visar den
        let t_korg = self.rr("i2").s + 0.5 + self.ln(2);
        let mut gung = [1., 1.];
        for n in I_ORDNING.iter().chain(["groda"].iter()) { let ld = self.landat(n, t); if ld > 0. && t - ld < 0.35 { let b = bump(ld, ld + 0.35, t); gung = [1. + 0.05 * b, 1. - 0.07 * b]; } }
        if t >= t_korg && t < t_korg + 0.5 { let b = bump(t_korg, t_korg + 0.5, t); gung = [1. + 0.04 * b, 1. + 0.08 * b]; }
        self.korg(&mut l, [KORG[0], KORG[1] - 26. * bump(t_korg, t_korg + 0.45, t)], gung, zoom);
        for n in I_ORDNING { let q = self.sak_lage(n, t); if q.var == "korg" { self.sak(ctx, &mut l, Lag::Ikorg, n, q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom); } }

        // kritan i introt: kommer in, nickar (ja!), står kvar tills äpplet börjar ritas
        let i4 = self.rr("i4").s;
        if r.vy == "kritan-kommer" || self.ev("applet").is_some_and(|e| t < e.rit[0].0 && t >= i4) {
            let a = i4 + 0.3 + self.ln(4) - 0.4;
            let nk = 16. * (bump(self.t_nick, self.t_nick + 0.35, t) + bump(self.t_nick + 0.4, self.t_nick + 0.75, t));
            let tt = Tider { inn: [a, a + 0.8], rit: [a + 0.8, a + 0.8], vanta: [a + 0.8, a + 0.81], ut: [1e9, 1e9] };
            self.krita(ctx, &mut l, t, &tt, VANT, VANT, VANT, VANT, None, ks, nk);
        }

        // saken på papperet (teckningen och färgen) och kritan; i famnen; i luften
        for s in &self.saker {
            let n = s.namn;
            let Some(e) = self.ev(n) else { continue };
            if e.rit.is_empty() || t < e.rit[0].0 - 0.7 { continue; }
            let q = self.sak_lage(n, t);
            match q.var.as_str() {
                "papper" => {
                    let pts = self.sak(ctx, &mut l, Lag::Saker, n, q.x, q.y, q.stor, SakOpt { linje: true, ..OPT }, t, zoom);
                    let tt = self.krita_t(n);
                    let fran = if n == "applet" { Some(VANT) } else { None };
                    if t < tt.ut[1] {
                        let [st, sp, sl] = pts.unwrap_or([VANT, VANT, VANT]);
                        self.krita(ctx, &mut l, t, &tt, st, sp, sl, VANT, fran, ks, 0.);
                    }
                    if let Some(tf) = e.fyll.iter().filter(|x| t >= x.0).last() { if t < tf.0 + 1.8 { l.krita.push(kr::gnistor(q.x, q.y, SAK_STOR * 0.55, t - tf.0, 5, 44.)); } }
                }
                "famn" => { self.sak(ctx, &mut l, Lag::Saker, n, q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom); }
                "luft" => {
                    // feedback 0:54: på väg ner i korgen (eller upp ur den) ritas saken bakom korgens framsida när den är under kanten,
                    // så att den åker över kanten och ner, aldrig genom sidan
                    let vid_korg = (q.dit == "korg" || q.fran == "korg") && (q.x - KORG[0]).abs() < KORG_W / 2. && q.y + q.stor / 2. > KORG_TOPP + KORG_RY;
                    if vid_korg { self.sak(ctx, &mut l, Lag::Ikorg, n, q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom); } else {
                        let lyft = (q.u / 0.25).min(1.);
                        l.saker.push(svgr!(<ellipse cx={f1(q.x + 18.)} cy={f1(q.y + 26.)} rx={f1(q.stor * 0.42)} ry={f1(q.stor * 0.46)} fill="#2a1a0a" opacity={f3(0.18 * lyft)} filter="url(#lyftskugga)" />));
                        self.sak(ctx, &mut l, Lag::Saker, n, q.x, q.y, q.stor, SakOpt { rot: q.rot, ..OPT }, t, zoom);
                    }
                }
                _ => {}
            }
        }
        // grodan på korgkanten (studsar när den kväkar i picknicken), nallen på filten, moroten i handen
        { let q = self.sak_lage("groda", t); if q.var == "kant" {
            let b = if r.vy == "plocka-groda" { bump(0.1, 0.5, tl) + bump(0.75, 1.15, tl) } else { 0. };
            let ld = self.landat("groda", t); let s2 = if ld > 0. { bump(ld, ld + 0.3, t) } else { 0. };
            self.sak(ctx, &mut l, Lag::Saker, "groda", q.x, q.y - 50. * b, q.stor, SakOpt { sx: 1. + 0.06 * s2, sy: 1. - 0.08 * s2 + 0.05 * b, ..OPT }, t, zoom);
        } }
        { let q = self.sak_lage("nalle", t); if q.var == "filt" {
            l.golv.push(skugga(q.x, q.y + q.stor / 2. - 4., q.stor * 0.4, 0.12));
            self.sak(ctx, &mut l, Lag::Saker, "nalle", q.x, q.y, q.stor, OPT, t, zoom);
        } }
        { let q = self.sak_lage("morot", t); if q.var == "hand" {
            let rm = self.rr("morot-ge"); let b0 = rm.s + 0.4 + self.ln(31) + 1.2;
            let st = |x: bool| if x { 1. } else { 0. };
            let kv = 1. - 0.3 * st(t > b0) - 0.3 * st(t > b0 + 1.2) - 0.4 * st(t > b0 + 2.3);
            if kv > 0.05 { self.sak(ctx, &mut l, Lag::Saker, "morot", q.x + 40. * (1. - kv), q.y, q.stor, SakOpt { rot: q.rot, klipp: Some(kv), ..OPT }, t, zoom); }
        } }

        // kaninen
        let (pos, f, p, luft) = self.kanin_vy(r, tl, t, kan);
        let p = if luft { p } else { liv(&p, t) };
        if !luft { l.golv.push(skugga(pos[0], pos[1], 300. * DS, 0.22)); }
        let f = self.blink.bl(&f, t);
        let fig = kanel::rita(ctx, &f, &p, DS * zoom, t, &kanel::Tillagg { lagg: &|_| Svgr::empty(), byt_ben: [false, false] });
        let ftr = format!("translate({} {}) scale({DS}) translate({} {})", f1(pos[0]), f1(pos[1]), -(512. - kanel::VB.0), -(kanel::FOTTER - kanel::VB.1));
        l.figurer.push(svgr!(<g transform={ftr}>{fig}</g>));

        // i picknicken: saken visas upp bredvid kaninen
        for n in I_ORDNING { let q = self.sak_lage(n, t); if q.var == "visa" {
            let ld = self.landat(n, t); let b = if ld > 0. { bump(ld, ld + 0.35, t) } else { 0. };
            self.sak(ctx, &mut l, Lag::Saker, n, q.x, q.y, q.stor, SakOpt { rot: q.rot + 4. * (t * 2.2).sin(), sx: 1. + 0.05 * b, sy: 1. - 0.06 * b, ..OPT }, t, zoom);
        } }
        // kritan får vara med på picknicken: den kommer in och står på filten bredvid korgen
        if t >= self.t_krita_filt {
            let a = self.t_krita_filt;
            let tt = Tider { inn: [a, a + 0.9], rit: [a + 0.9, a + 0.9], vanta: [a + 0.9, a + 0.91], ut: [1e9, 1e9] };
            self.krita(ctx, &mut l, t, &tt, KRITA_FILT, KRITA_FILT, KRITA_FILT, KRITA_FILT, None, ks, 0.);
        }
        // kritirisen runt kaninen sist
        if r.vy == "hejda" {
            let (a, cx, cy) = (r.d - 2.5, kan[0] + 40., GOLV - 330.);
            let u = tl - a;
            if u > 0. {
                let rr0 = if u < 1.5 { lerp(1500., 470., mjuk(u / 1.5)) } else if u < 1.9 { 470. } else { lerp(470., 0., mjuk((u - 1.9) / 0.6)) };
                let rg = format!("M{}Z", (0..145).map(|j| { let v = j as f64 / 144. * 2. * PI; let rr = rr0 * (1. + 0.07 * (9. * v + t * 0.8).sin()); format!("{} {}", f1(cx + rr * v.cos()), f1(cy + rr * v.sin())) }).collect::<Vec<_>>().join("L"));
                let svart = format!("M-50 -50H1970V1130H-50Z {}", if rr0 > 1. { rg.as_str() } else { "" });
                l.krita.push(svgr!(<path d={svart} fill="#101010" fill-rule="evenodd" />));
                if rr0 > 1. { l.krita.push(svgr!(<path d={rg} fill="none" stroke="#fff8e0" stroke-width={f1((rr0 / 4.).min(14.))} filter="url(#boil)" />)); }
            }
        }

        let kam_tr = format!("translate({} {}) scale({zoom})", f1(tx), f1(ty));
        let seed = (t * 6.).floor() as i64 % 50 + 1;
        let slut = if t > self.duration - SVART { Some(svgr!(<rect x="-50" y="-50" width="2020" height="1180" fill="#101010" />)) } else { None };
        let Lager { platta, papper, golv, figurer, korgbak, ikorg, korgfram, saker, krita } = l;
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs>
                <filter id="boil" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000">
                    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} />
                    <feDisplacementMap in="SourceGraphic" scale={format!("{:.2}", 2.5 / zoom)} />
                </filter>
                <filter id="mjukskugga" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="7" /></filter>
                <filter id="lyftskugga" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14" /></filter>
                <filter id="skugga" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="4" dy="6" stdDeviation="5" flood-color="#46301a" flood-opacity="0.2" /></filter>
                <radialGradient id="vinjett" cx="50%" cy="50%" r="75%"><stop offset="0.55" stop-color="#3a2410" stop-opacity="0" /><stop offset="1" stop-color="#3a2410" stop-opacity="0.14" /></radialGradient>
                <linearGradient id="vagg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B6D8F2" /><stop offset="1" stop-color="#9CC8EC" /></linearGradient>
                <linearGradient id="golvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EBCB94" /><stop offset="1" stop-color="#F4DDB0" /></linearGradient>
                <radialGradient id="sol" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0.55" /><stop offset="1" stop-color="#FFF6D8" stop-opacity="0" /></radialGradient>
                {tint("#3C86D0")}{tint("#5E9E3A")}
            </defs>
            <rect width="1920" height="1080" fill="#FAF8F2" />
            <g transform={kam_tr}>
                <g>{platta}</g>
                <g>{papper}</g>
                <g filter="url(#boil)"><g>{golv}</g></g>
                <g>{figurer}</g>
                <g filter="url(#boil)"><g>{korgbak}</g></g>
                <g filter="url(#boil)"><g>{ikorg}</g></g>
                <g filter="url(#boil)"><g>{korgfram}</g></g>
                <g filter="url(#boil)"><g>{saker}</g></g>
                <g>{krita}</g>
            </g>
            <rect x="-50" y="-50" width="2020" height="1180" fill="#FFB46A" opacity="0.07" style="mix-blend-mode:soft-light" />
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {slut}
        </svg>)
    }

    /// kritan: kritaFas + kritaBild (dy: nicken i introt)
    #[allow(clippy::too_many_arguments)]
    fn krita<'a>(&self, ctx: &FFramesContext<'a, '_>, l: &mut Lager<'a>, t: f64, tt: &Tider, start: P, spets: P, slut: P, vanta: P, fran: Option<P>, s: f64, dy: f64) {
        if let Some(k) = kr::krita_fas_fran(t, tt, start, spets, slut, vanta, fran.unwrap_or([2100., 60.])) { l.krita.push(kr::krita_bild(ctx, k.x, k.y + dy, k.v, s)); }
    }

    // ---- rummet: väggen, golvet, solfläcken och färgskenet bakom papperet ----
    fn rum<'a>(&self, l: &mut Lager<'a>, t: f64) {
        l.platta.push(svgr!(<g>
            <rect x="-100" y="-100" width="2120" height="920" fill="url(#vagg)" /><rect x="-100" y="820" width="2120" height="360" fill="url(#golvg)" />
            <rect x="-100" y="812" width="2120" height="10" fill="#fff" /><rect x="-100" y="821" width="2120" height="3" fill="#7fb0d8" opacity=".6" />
        </g>));
        l.platta.push(svgr!(<ellipse cx={f1(1450. + 20. * (t * 0.07).sin())} cy="960" rx="520" ry="95" fill="url(#sol)" />));
        for (sak, e) in &self.ev {
            if sak == "regn" { continue; }
            for (tf, fel) in &e.fyll {
                if fel.is_some() { continue; }
                let u = t - tf; if !(0. ..=4.5).contains(&u) { continue; }
                let op = 0.5 * mjuk(u / 0.5) * (1. - mjuk((u - 1.2) / 3.3));
                let Some(hex) = self.hex(sak) else { continue };
                let hex = if hex == "#FFFFFF" { "#FFF4D6" } else { hex };
                let id = format!("sken-{sak}");
                l.platta.push(svgr!(<g>
                    <radialGradient id={id.clone()}><stop offset="0" stop-color={hex.to_string()} stop-opacity={f3(op)} /><stop offset="1" stop-color={hex.to_string()} stop-opacity="0" /></radialGradient>
                    <ellipse cx={PAP_MITT[0]} cy={PAP_MITT[1]} rx={f1(560. + 120. * mjuk(u / 2.))} ry={f1(420. + 90. * mjuk(u / 2.))} fill={format!("url(#{id})")} />
                </g>));
            }
        }
    }

    /// papperet på väggen: ägget får ett ljusblått blad (godkänt avsteg); rullas upp i picknicken
    fn papper<'a>(&self, l: &mut Lager<'a>, t: f64, sak: Option<&str>) {
        let r = del(self.t_rulla, self.t_rulla + 0.9, t); if r >= 1. { return; }
        let (x, y, w) = (PAP.0, PAP.1, PAP.2);
        let h = PAP.3 * (1. - r);
        let fg = if sak == Some("agg") { "#CBE2F4" } else { "#FBF7EE" };
        let dy = if r > 0.6 { -260. * mjuk((t - self.t_rulla - 0.6) / 0.6) } else { 0. };
        let horn = format!("M{} {} Q{} {} {} {} L{} {} Z", x + w - 70., y + h, x + w - 20., y + h - 10., x + w, y + h - 46., x + w, y + h);
        let rulle = if r > 0. { Some(svgr!(<rect x={x - 6.} y={f1(y + h - 22.)} width={w + 12.} height="44" rx="22" fill="#F2ECDD" stroke="#e2d8c2" stroke-width="3" />)) } else { None };
        let mut tejper = vec![tejp(x + 8., y + 8., -38.), tejp(x + w - 8., y + 8., 38.)];
        if r < 0.05 { tejper.push(tejp(x + 8., y + PAP.3 - 8., 38.)); tejper.push(tejp(x + w - 8., y + PAP.3 - 8., -38.)); }
        l.papper.push(svgr!(<g transform={format!("translate(0 {})", f1(dy))}>
            <g filter="url(#skugga)"><rect x={x} y={y} width={w} height={f1(h)} rx="6" fill={fg} /><path d={horn} fill="#000" opacity={f1(0.05 * (1. - r))} /></g>
            {rulle}{tejper}
        </g>));
    }

    /// korgen i kod: bakre kanten och handtaget bakom sakerna, flätan framför (feedback 0:54: 1,45 × i stället för 0,86)
    fn korg<'a>(&self, l: &mut Lager<'a>, [cx, by]: P, [sx, sy]: [f64; 2], zoom: f64) {
        let (s, w, wb, h, ry) = (KS, KORG_W, KORG_WB, KORG_H, KORG_RY);
        let top = by - h;
        let tr = format!("translate({} {}) scale({:.3} {:.3}) translate({} {})", f1(cx), f1(by), sx, sy, f1(-cx), f1(-by));
        let handtag = format!("M{} {} Q{} {} {} {}", f1(cx - w / 2. + 18. * s), f1(top), f1(cx), f1(top - 175. * s), f1(cx + w / 2. - 18. * s), f1(top));
        // vita kanten (kant.js andel 0,006): 3 px + 0,6 % av höjden i bild, i scenens enheter
        let ru = (3. + 0.006 * h * zoom) / zoom;
        let kant = |id: &str| svgr!(<filter id={id.to_string()} x="-0.1" y="-0.2" width="1.2" height="1.4" color-interpolation-filters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius={f3(ru)} result="d" />
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="b" />
            <feDisplacementMap in="d" in2="b" scale={f3(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
            <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="1" seed="2" result="k" />
            <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
            <feComposite in="kk" in2="dd" operator="in" result="vit" />
            <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>);
        l.korgbak.push(svgr!(<g>{kant("kant-korgbak")}<g filter="url(#kant-korgbak)"><g transform={tr.clone()}>
            <ellipse cx={f1(cx)} cy={f1(top)} rx={f1(w / 2.)} ry={f1(ry)} fill="#8A5528" />
            <path d={handtag.clone()} fill="none" stroke="#B77A3E" stroke-width={f1(16. * s)} stroke-linecap="round" />
            <path d={handtag} fill="none" stroke="#D9A066" stroke-width={f1(5. * s)} stroke-dasharray={format!("{} {}", f1(14. * s), f1(10. * s))} />
        </g></g></g>));
        let mut fl: Vec<Svgr<'a>> = vec![];
        for i in 1..4 { let y = top + h * i as f64 / 4.; let hw = lerp(w, wb, i as f64 / 4.) / 2.;
            fl.push(svgr!(<path d={format!("M{} {} Q{} {} {} {}", f1(cx - hw), f1(y), f1(cx), f1(y + 16. * s), f1(cx + hw), f1(y))} fill="none" stroke="#9A6230" stroke-width={f1(4. * s)} opacity=".7" />)); }
        for i in 1..8 { let u = i as f64 / 8. - 0.5;
            fl.push(svgr!(<path d={format!("M{} {} L{} {}", f1(cx + u * w), f1(top + ry * 0.6), f1(cx + u * wb), f1(by - 4. * s))} stroke="#9A6230" stroke-width={f1(3.5 * s)} opacity=".55" />)); }
        let kropp = format!("M{} {} Q{} {} {} {} L{} {} Q{} {} {} {} Z", f1(cx - w / 2.), f1(top), f1(cx), f1(top + ry * 2.), f1(cx + w / 2.), f1(top), f1(cx + wb / 2.), f1(by - 10. * s), f1(cx), f1(by + 8. * s), f1(cx - wb / 2.), f1(by - 10. * s));
        let kant_d = format!("M{} {} Q{} {} {} {}", f1(cx - w / 2.), f1(top), f1(cx), f1(top + ry * 2.), f1(cx + w / 2.), f1(top));
        let kant2 = format!("M{} {} Q{} {} {} {}", f1(cx - w / 2. + 10. * s), f1(top - 2. * s), f1(cx), f1(top + ry * 2. - 4. * s), f1(cx + w / 2. - 10. * s), f1(top - 2. * s));
        l.korgfram.push(svgr!(<g>{kant("kant-korgfram")}<g filter="url(#kant-korgfram)"><g transform={tr}>
            <path d={kropp} fill="#C98B4B" />
            {fl}
            <path d={kant_d} fill="none" stroke="#E2AD6B" stroke-width={f1(14. * s)} stroke-linecap="round" />
            <path d={kant2} fill="none" stroke="#B77A3E" stroke-width={f1(3. * s)} stroke-dasharray={format!("{} {}", f1(12. * s), f1(9. * s))} />
        </g></g></g>));
        l.golv.push(svgr!(<ellipse cx={f1(cx)} cy={f1(by - 2.)} rx={f1(w * 0.52)} ry={f1(14. * s)} fill="#3a2a1a" opacity=".16" filter="url(#mjukskugga)" />));
    }

    /// en sak: bilden (med fel färg tonad, fyllningen inifrån), ansiktet, vita kanten; med linje = teckningen och kritans punkter
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&'a self, ctx: &FFramesContext<'a, '_>, l: &mut Lager<'a>, lag: Lag, n: &str, cx: f64, cy: f64, stor: f64, o: SakOpt, t: f64, zoom: f64) -> Option<[P; 3]> {
        let s = &self.saker[self.sak_i(n)];
        let [w, h] = s.wh;
        let [x0, y0, x1, y1] = s.bbox;
        let tr = Tr::ny(s.bbox, cx, cy, stor, o.rot);
        let rr = (x1 - x0).hypot(y1 - y0) / 2.;
        let fl = self.farg_lage(n, t);
        let im = ctx.get_image(s.bild);
        let bild = |farg: &str| -> Svgr<'a> {
            let Some(im) = im.as_ref() else { return Svgr::empty() };
            let ansikte = ansikte(n, blink_sak(t, n.len() as f64));
            if farg == "ratt" { svgr!(<g><image href={im.href()} width={w} height={h} />{ansikte}</g>) }
            else { svgr!(<g><g filter={format!("url(#tint{})", &farg[1..])}><image href={im.href()} width={w} height={h} /></g>{ansikte}</g>) }
        };
        let mut g: Vec<Svgr<'a>> = vec![];
        if let Some(b) = &fl.bas { g.push(bild(b)); }
        if let Some((farg, k)) = &fl.ny {
            let id = format!("fy{n}");
            g.push(svgr!(<g><clipPath id={id.clone()}><circle cx={f1((x0 + x1) / 2.)} cy={f1((y0 + y1) / 2.)} r={f1(rr * mjuk(*k).powf(1.2))} /></clipPath>
                <g clip-path={format!("url(#{id})")}>{bild(farg)}</g></g>));
        }
        if !g.is_empty() {
            let mut inne = svgr!(<g>{g}</g>);
            if let Some(k) = o.klipp {
                let id = format!("kl{n}");
                inne = svgr!(<g><clipPath id={id.clone()}><rect x={x0 - 20.} y={y0 - 20.} width={f1((x1 - x0 + 40.) * k)} height={y1 - y0 + 40.} /></clipPath><g clip-path={format!("url(#{id})")}>{inne}</g></g>);
            }
            // vita kanten (kant.js): 3 px + 1 % av höjden i bild; kornet och vågen räknas på sakens fasta skala (inget glitter när kameran åker)
            let sp = tr.s * zoom;
            let ru = (3. + 0.01 * (y1 - y0) * sp) / sp;
            let s0 = tr.s * 1.3;
            let kid = format!("kant-{n}");
            let st = if o.sx != 1. || o.sy != 1. { format!("translate({} {}) scale({:.3} {:.3}) translate({} {}) ", f1(cx), f1(cy + stor / 2.), o.sx, o.sy, f1(-cx), f1(-cy - stor / 2.)) } else { String::new() };
            let gtr = format!("{st}{}", tr.t());
            let el = svgr!(<g transform={gtr}>
                <filter id={kid.clone()} x="-0.15" y="-0.15" width="1.3" height="1.3" color-interpolation-filters="sRGB">
                    <feMorphology in="SourceAlpha" operator="dilate" radius={f3(ru)} result="d" />
                    <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.05 * s0)} numOctaves="2" seed="8" result="b" />
                    <feDisplacementMap in="d" in2="b" scale={f3(0.35 * ru)} xChannelSelector="R" yChannelSelector="G" result="dd" />
                    <feTurbulence type="fractalNoise" baseFrequency={format!("{:.5}", 0.35 * s0)} numOctaves="1" seed="2" result="k" />
                    <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk" />
                    <feComposite in="kk" in2="dd" operator="in" result="vit" />
                    <feMerge><feMergeNode in="vit" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <g filter={format!("url(#{kid})")}>{inne}</g>
            </g>);
            match lag { Lag::Saker => l.saker.push(el), Lag::Ikorg => l.ikorg.push(el) }
        }
        if !o.linje { return None; }
        let k = self.rit_k(n, &s.rit.gr, t);
        if fl.forsta >= 1. { return None; }
        let rb = kr::bana(n, &s.rit.drag, s.rit.ruta, LINJE, k, t, BRED / tr.s / zoom.sqrt());
        if let Some(hh) = rb.html { l.krita.push(svgr!(<g opacity={format!("{:.2}", kr::linje_opacitet(fl.forsta))}><g transform={tr.t()}>{hh}</g></g>)); }
        Some([tr.i(rb.start), tr.i(rb.spets), tr.i(rb.slut)])
    }

    /// kaninen per vy: (fötterna, ansiktet, posen, i luften)
    fn kanin_vy(&self, r: &Rad, tl: f64, t: f64, kan: P) -> (P, Ansikte, Pose, bool) {
        let pp = |rikt: f64| { let mut p = self.pp(); p.rikt = rikt; p };
        let titt_pap = [14., -8.];
        let ln = |n: usize| self.ln(n);
        match r.vy.as_str() {
            "hej" => {
                let s = hoppa(tl, &[[-300., GOLV], [-40., GOLV], [200., GOLV], KAN0], &[0.6, 1.05, 1.5], 0.42, 55.);
                let p = if tl > 1.9 { self.vink(tl - 1.9, 0.) } else { let mut p = pp(0.6); p.strack = s.strack; p.armar = [0., 30.]; hopp(&s, p) };
                (if tl > 1.5 { KAN0 } else { s.pos }, self.ff("jatteglad"), p, s.luft)
            }
            "korg" => { let k = mjuk(tl / 0.4) * (1. - del(r.d - 0.9, r.d - 0.4, tl)); let (f, p) = self.rigg.peka(&self.ff("stolt"), &self.pp(), [1000., 900.], k); (kan, f, p, false) }
            "tom" => {
                let f = if tl > 0.3 + ln(3) * 0.6 { self.fft("tanker", [12., 10.]) } else { self.fft("nyfiken", [12., 10.]) };
                let mut p = pp(0.5); p.luta = -4. * del(0., 0.6, tl); let o = 10. * del(1.5, 2.4, tl); p.oron = [o, o];
                (kan, f, p, false)
            }
            "kritan-kommer" => {
                let t5 = 0.3 + ln(4) + 1.4 + ln(5); let s = hippa(kan, tl, t5 + 0.5, 60.);
                let f = if tl > 0.3 + ln(4) + 0.6 { self.fft("jatteglad", [14., -14.]) } else { self.fft("nyfiken", [14., -14.]) };
                let mut p = pp(0.45); p.strack = s.strack;
                (s.pos, f, hopp(&s, p), s.luft)
            }
            "ritar" | "in" => {
                let perk = del(1.2, 1.8, tl);
                let mut p = pp(0.5); p.luta = 3. * (tl * 1.4).sin(); p.oron = [-8. * perk, -8. * perk];
                (kan, self.fft(if perk > 0.5 { "ivrig" } else { "nyfiken" }, titt_pap), p, false)
            }
            "boll" => { let mut p = pp(0.45); p.luta = 6. * (tl * 1.1).sin(); let a = 24. * del(0.3, 0.8, tl); p.armar = [a, a]; (kan, self.fft("tanker", [14., -8.]), p, false) }
            "vet-redan" => {
                let s = hoppa(tl, &[kan, kan, kan], &[2.35, 2.85], 0.38, 45.); let perk = del(1.5, 1.8, tl);
                let f = if tl > 2.0 { self.fft("jatteglad", titt_pap) } else { self.fft(if perk > 0. { "ivrig" } else { "nyfiken" }, titt_pap) };
                let mut p = pp(0.5); p.strack = s.strack; p.oron = [-12. * perk, -12. * perk];
                (s.pos, f, hopp(&s, p), s.luft)
            }
            "namn" => {
                let s = hippa(kan, tl, 0.2 + ln(r.malin[0].0) + 0.5, 42.);
                let mut p = pp(0.35); p.strack = s.strack;
                (s.pos, self.fft(if r.sak.len() % 2 == 1 { "kawaii" } else { "jatteglad" }, [14., -4.]), hopp(&s, p), s.luft)
            }
            "nej" => { let (f, p) = self.rigg.skaka_huvud(&self.fft("fnissig", [10., -4.]), &pp(0.3), tl - 0.2, 2.6, 2.5); (kan, f, p, false) }
            "pekar" => { let k = mjuk(tl / 0.5) * (1. - del(r.d - 1.2, r.d - 0.7, tl)); let (f, p) = self.rigg.peka(&self.fft("stolt", [4., 10.]), &self.pp(), [470., 700.], k); (kan, f, p, false) }
            "groda-hopp" => {
                let ld = self.landat("groda", t);
                let s = if ld > 0. { hippa(kan, t - ld, 0.55, 40.) } else { Skutt { pos: kan, luft: false, u: 0., strack: 0. } };
                let mut p = pp(0.4); p.strack = s.strack;
                (s.pos, self.fft(if ld > 0. { "skrattar" } else { "forvanad" }, [14., if ld > 0. { 4. } else { -4. }]), hopp(&s, p), s.luft)
            }
            "ge" => {
                let b0 = 0.4 + ln(31) + 1.2;
                let tugg = [b0, b0 + 1.2, b0 + 2.3].iter().any(|&b| tl > b && tl < b + 0.5);
                let f = if tugg { self.ff("mums") } else if tl > 0.9 { self.fft("jatteglad", [12., 4.]) } else { self.fft("ivrig", [14., -4.]) };
                let mut p = pp(0.3); p.armar = [6., if tl > 0.8 { 62. } else { 10. }];
                (kan, f, p, false)
            }
            "filt-ner" => {
                let a = 2.4; let s = hoppa(tl, &[KAN0, KAN1], &[a + 0.45], 0.45, 70.);
                let f = if tl > a { self.ff("jatteglad") } else { self.fft("forvanad", [10., 8.]) };
                let mut p = pp(0.3); p.strack = s.strack;
                (if tl > a + 0.45 { KAN1 } else { s.pos }, f, hopp(&s, p), s.luft)
            }
            "mmm" => { let mut f = self.ff("somnig"); f.le = 1.; f.lock = [0.55, 0.55]; let mut p = self.pp(); p.luta = 3. * (tl * 1.2).sin(); (kan, f, p, false) }
            "tillkorg" => {
                let ld = self.landat(&r.sak, t);
                let s = if ld > 0. { hippa(kan, t - ld, 0.5, 34.) } else { Skutt { pos: kan, luft: false, u: 0., strack: 0. } };
                let mut p = pp(0.4); p.strack = s.strack;
                (s.pos, self.fft(if ld > 0. { "fnissig" } else { "nyfiken" }, [14., if ld > 0. { 8. } else { -6. }]), hopp(&s, p), s.luft)
            }
            "kram" => {
                let e = self.ev("nalle").unwrap(); let (a, d, b) = (e.flytt[0].0, e.flytt[0].1, e.flytt[1].0);
                let k = del(a + d - 0.3, a + d, t) * (1. - del(b - 0.1, b + 0.3, t));
                let f = if k > 0.5 { let mut f = self.ff("somnig"); f.le = 1.; f.lock = [0.6, 0.6]; f } else { self.ff("jatteglad") };
                let mut p = self.pp(); p.armar = [80. * k, 80. * k];
                (kan, f, p, false)
            }
            "picknick" => { let s = hippa(kan, tl, 0.5 + ln(57) + 0.3, 60.); let mut p = self.pp(); p.strack = s.strack; (s.pos, self.ff("jatteglad"), hopp(&s, p), s.luft) }
            "plocka" => {
                let a = self.ev(&r.sak).and_then(|e| e.flytt.iter().find(|x| x.2 == "visa" && x.0 >= r.s)).map_or(1e9, |x| x.0);
                let vis = t >= a + 0.4;
                let mut p = pp(0.35); p.armar = [6., if vis { 64. } else { 10. }];
                (kan, if vis { self.fft("jatteglad", [14., -2.]) } else { self.fft("nyfiken", [14., 8.]) }, p, false)
            }
            "plocka-groda" => (kan, self.fft("skrattar", [14., 4.]), pp(0.45), false),
            "regn-ritar" | "regn-vanta" => (kan, self.fft("nyfiken", [8., -14.]), pp(0.2), false),
            "regn-fyll" => {
                let t1 = 1.1 + ln(69) + ln(70); let s = hoppa(tl, &[kan, kan, kan], &[t1 - 0.1, t1 + 0.4], 0.42, 70.);
                let mut p = pp(0.2); p.strack = s.strack;
                (s.pos, self.fft(if tl > 0.8 { "jatteglad" } else { "nyfiken" }, [8., -14.]), hopp(&s, p), s.luft)
            }
            "regn-tack" => (kan, self.fft("glad", [12., -12.]), self.vink(tl, 0.3), false),
            "hejda-nara" => {
                let n0 = 0.4 + ln(72);
                let (f, p) = if tl > n0 && tl < n0 + 1.2 { self.rigg.nicka(&self.ff("glad"), &self.pp(), tl - n0, 1.2, 2.) } else { (self.ff("glad"), self.pp()) };
                (kan, f, p, false)
            }
            "hejda" => (kan, self.ff("jatteglad"), if tl > 0.3 { self.vink(tl - 0.3, 0.) } else { self.pp() }, false),
            "vanta" | "fraga" | "fyll" | "fel" => (kan, self.fft("nyfiken", titt_pap), pp(0.45), false),
            _ => (kan, self.fft("glad", [14., -6.]), pp(0.45), false),
        }
    }
}

// ---- kaninens hopp (skutt, hoppa, luftPose, hippa) och liv ----
fn skutt(a: P, b: P, tl: f64, t1: f64, d: f64, h: f64) -> Skutt {
    let u = kl((tl - (t1 - d)) / d); let x = 0.75 * u + 0.25 * mjuk(u); let luft = u > 0. && u < 1.;
    Skutt { pos: [lerp(a[0], b[0], x), lerp(a[1], b[1], x) - h * (PI * u).sin()], luft, u,
        strack: -0.06 * bump(t1 - d - 0.2, t1 - d + 0.02, tl) + if luft { 0.04 * (PI * u).sin() } else { 0. } - 0.05 * bump(t1 - 0.02, t1 + 0.28, tl) }
}
fn hoppa(tl: f64, pts: &[P], lands: &[f64], d: f64, h: f64) -> Skutt {
    let mut i = 0;
    for (k, &t1) in lands.iter().enumerate() { if k > 0 && tl >= lands[k - 1].max(t1 - d - 0.2) { i = k; } }
    let mut s = skutt(pts[i], pts[i + 1], tl, lands[i], d, h);
    if i > 0 { s.strack -= 0.05 * bump(lands[i - 1] - 0.02, lands[i - 1] + 0.28, tl); }
    s
}
fn hippa(kan: P, tl: f64, t1: f64, h: f64) -> Skutt { skutt(kan, kan, tl, t1, 0.42, h) }
fn hopp(s: &Skutt, p: Pose) -> Pose {
    if !s.luft { return p; }
    let u = s.u; let k = mjuk(kl(u / 0.15)) * mjuk(kl((1. - u) / 0.15)); let si = (PI * u).sin();
    let mut p = p;
    p.armar = p.armar.map(|a| a + 12. * si * k); p.ben_y = p.ben_y.map(|b| b - 22. * k); p.oron = p.oron.map(|o| o - 12. * (1. - 2. * u) * k);
    p
}
fn liv(p: &Pose, t: f64) -> Pose {
    let a = (1. - (2. * PI * t / 3.6).cos()) / 2.;
    let mut p = p.clone();
    p.strack += 0.012 * a;
    p.oron = [p.oron[0] - 1.5 * a + 1.2 * (t * 1.3).sin(), p.oron[1] - 1.5 * a - 1.2 * (t * 1.3 + 2.).sin()];
    p
}

// ---- småsaker ----
fn skugga<'a>(x: f64, fot: f64, rx: f64, op: f64) -> Svgr<'a> {
    svgr!(<ellipse cx={f1(x)} cy={f1(fot - 2.)} rx={f1(rx)} ry={f1(rx * 0.14)} fill="#3a2a1a" opacity={f3(op)} filter="url(#mjukskugga)" />)
}
fn tejp<'a>(tx: f64, ty: f64, v: f64) -> Svgr<'a> {
    svgr!(<rect x={tx - 46.} y={ty - 15.} width="92" height="30" rx="3" fill="#F3E3B5" opacity=".88" transform={format!("rotate({v} {tx} {ty})")} />)
}
/// kritan skojar med fel färg: bilden i gråskala, tonad (ett filter per färg)
fn tint<'a>(hex: &str) -> Svgr<'a> {
    let c = |i: usize| u8::from_str_radix(&hex[i..i + 2], 16).unwrap() as f64 / 255.;
    let rad = |c: f64| format!("{} {} {} 0 0", f1(c * 1.25 * 0.3), f1(c * 1.25 * 0.59), f1(c * 1.25 * 0.11));
    let v = format!("{} {} {} 0 0 0 1 0", rad(c(1)), rad(c(3)), rad(c(5)));
    svgr!(<filter id={format!("tint{}", &hex[1..])} color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={v} /></filter>)
}
/// filten i kod: rutig, kanterna mappas mellan fyra hörn (på papperet eller platt på golvet); f < 1 växer den ut från mitten
fn filt<'a>(c: &[P; 4], f: f64) -> Svgr<'a> {
    if f <= 0. { return Svgr::empty(); }
    let bil = |u: f64, v: f64| lerp2(lerp2(c[0], c[1], u), lerp2(c[3], c[2], u), v);
    let poly = |u0: f64, v0: f64, u1: f64, v1: f64| format!("M{}Z", [bil(u0, v0), bil(u1, v0), bil(u1, v1), bil(u0, v1)].iter().map(|p| format!("{} {}", f1(p[0]), f1(p[1]))).collect::<Vec<_>>().join(" L"));
    let mut s: Vec<Svgr<'a>> = vec![svgr!(<path d={poly(0., 0., 1., 1.)} fill="#3C86D0" />)];
    for i in (0..8).step_by(2) { s.push(svgr!(<path d={poly(i as f64 / 8., 0., (i + 1) as f64 / 8., 1.)} fill="#fff" opacity=".42" />)); }
    for j in (0..5).step_by(2) { s.push(svgr!(<path d={poly(0., j as f64 / 5., 1., (j + 1) as f64 / 5.)} fill="#fff" opacity=".42" />)); }
    s.push(svgr!(<path d={poly(0., 0., 1., 1.)} fill="none" stroke="#2A6AAE" stroke-width="6" stroke-linejoin="round" />));
    if f < 1. {
        let m = bil(0.5, 0.5);
        svgr!(<g><clipPath id="fyfilt"><circle cx={f1(m[0])} cy={f1(m[1])} r={f1(420. * mjuk(f).powf(1.2))} /></clipPath><g clip-path="url(#fyfilt)">{s}</g></g>)
    } else { svgr!(<g>{s}</g>) }
}
/// grodans och nallens ögon blinkar (blinkSak)
fn blink_sak(t: f64, fro: f64) -> f64 { let d = (t + fro) % 3.7; if d < 0.07 { d / 0.07 } else if d < 0.1 { 1. } else if d < 0.25 { 1. - (d - 0.1) / 0.15 } else { 0. } }
fn oga<'a>(x: f64, y: f64, rx: f64, ry: f64, b: f64, s: f64) -> Svgr<'a> {
    let glans = if b < 0.5 { Some(svgr!(<circle cx={-rx / 3.} cy={-ry / 2.6} r={rx / 2.8} fill="#fff" />)) } else { None };
    svgr!(<g transform={format!("translate({x} {y}) scale({s} {:.2})", 1. - 0.9 * b)}><ellipse rx={rx} ry={ry} fill="#140c08" stroke="#f3e6d6" stroke-width={rx / 5.} />{glans}</g>)
}
fn ansikte<'a>(n: &str, b: f64) -> Svgr<'a> {
    match n {
        "groda" => svgr!(<g>{oga(281., 88., 24., 28., b, 1.)}<path d="M24 197 Q72 190 118 202 Q150 210 166 188" fill="none" stroke="#3E6B2E" stroke-width="8" stroke-linecap="round" /></g>),
        "nalle" => svgr!(<g>
            <ellipse cx="425" cy="314" rx="70" ry="52" fill="#F1DFC1" /><ellipse cx="425" cy="300" rx="20" ry="14" fill="#3a1d12" />
            <path d="M425 312 L425 326" stroke="#3a2a22" stroke-width="5" stroke-linecap="round" />
            <ellipse cx="306" cy="304" rx="28" ry="17" fill="#ec8f96" opacity=".8" /><ellipse cx="544" cy="304" rx="28" ry="17" fill="#ec8f96" opacity=".8" />
            {oga(352., 246., 19., 26., b, 1.)}{oga(498., 246., 19., 26., b, 0.92)}
            <path d="M403 332 Q414 344 425 334 Q436 344 447 332" fill="none" stroke="#3a2a22" stroke-width="5" stroke-linecap="round" />
        </g>),
        _ => Svgr::empty(),
    }
}

impl Video for Rummet {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.rita(ctx, frame.seconds() as f64) }
}
