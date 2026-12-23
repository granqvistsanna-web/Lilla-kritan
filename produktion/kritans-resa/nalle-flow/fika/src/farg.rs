//! Färgbytet mellan två teckningar (Sanna 23/12: "the transitions of colors in guessing could be softer"): den förra saken tonas bort, duken går via en
//! ljus gräddton till nästa färg, och plattan glider till sin nya form. Klart innan kritan sätter an.
use crate::mjuk;
/// s före och efter bytet
pub const FORE: f64 = 0.75;
pub const EFTER: f64 = 0.55;
/// 0 = förra färgen, 1 = nya
pub fn byte(t: f64, t0: f64) -> f64 { mjuk((t - t0 + FORE) / (FORE + EFTER)) }
/// förra saken är borta när den nya kan börja
pub fn kvar(t: f64, t0: f64) -> f64 { 1. - mjuk((t - t0 + FORE) / (FORE - 0.1)) }
/// a -> ljus gräddton med en aning av nästa färg -> b, så att det aldrig blir grått mitt i (blått till orange)
pub fn blanda(a: &str, b: &str, u: f64) -> String {
    let c = |s: &str, i: usize| i64::from_str_radix(&s[1 + 2 * i..3 + 2 * i], 16).expect("färg") as f64;
    let k = [255., 246., 232.];
    format!("#{}", (0..3).map(|i| { let (x, y) = (c(a, i), c(b, i)); let m = k[i] + (y - k[i]) * 0.28; let v = if u < 0.5 { x + (m - x) * 2. * u } else { m + (y - m) * (2. * u - 1.) };
        format!("{:02X}", v.round() as u8) }).collect::<String>())
}
