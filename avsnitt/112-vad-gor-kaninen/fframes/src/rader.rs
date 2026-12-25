//! Radernas tider, rösten och musiken ur src/rader.json (bygg-rader.mjs). Raderna utan inspelad röst har en uppskattad längd.
use serde::Deserialize;
use std::sync::LazyLock;

#[derive(Deserialize)]
pub struct Rad { pub id: String, pub t: f64, pub d: f64, /// när ordet (eller repliken) börjar, s in i raden
    pub ord: f64 }
#[derive(Deserialize)]
#[serde(rename_all = "UPPERCASE")]
struct Fil { langd: f64, rader: Vec<Rad>, ljud: Vec<serde_json::Value> }

static FIL: LazyLock<Fil> = LazyLock::new(|| serde_json::from_str(include_str!("rader.json")).expect("rader.json"));
pub static LANGD: LazyLock<f64> = LazyLock::new(|| FIL.langd);
/// rösten och musiken, färdiga poster { fil, t, vol, … }
pub static LJUD: LazyLock<&[serde_json::Value]> = LazyLock::new(|| &FIL.ljud);

pub fn rad(id: &str) -> &'static Rad { FIL.rader.iter().find(|r| r.id == id).unwrap_or_else(|| panic!("rad {id} saknas")) }
/// radens början i filmen
#[allow(non_snake_case)] pub fn T(id: &str) -> f64 { rad(id).t }
pub fn rad_vid(t: f64) -> &'static Rad { FIL.rader.iter().rev().find(|r| r.t <= t + 1e-9).unwrap_or(&FIL.rader[0]) }
