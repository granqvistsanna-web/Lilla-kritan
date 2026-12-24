//! Radernas tider, rösten, sången och musiken ur src/rader.json (bygg-rader.mjs). Raderna utan inspelad röst har en uppskattad längd.
use serde::Deserialize;
use std::{collections::HashMap, sync::LazyLock};

#[derive(Deserialize)]
pub struct Rad { pub id: String, pub t: f64, pub d: f64, /// Malin börjar (s in i raden)
    pub malin: Option<f64> }
#[derive(Deserialize)]
#[serde(rename_all = "UPPERCASE")]
struct Fil { langd: f64, rader: Vec<Rad>, ljud: Vec<serde_json::Value>, topp: HashMap<String, f64> }

static FIL: LazyLock<Fil> = LazyLock::new(|| serde_json::from_str(include_str!("rader.json")).expect("rader.json"));
pub static LANGD: LazyLock<f64> = LazyLock::new(|| FIL.langd);
pub static RADER: LazyLock<&[Rad]> = LazyLock::new(|| &FIL.rader);
/// rösten, sången och musiken, färdiga poster { fil, t, vol, … }
pub static LJUD: LazyLock<&[serde_json::Value]> = LazyLock::new(|| &FIL.ljud);
/// effekternas förstärkning per fil (utan mapp och .m4a)
pub static TOPP: LazyLock<&HashMap<String, f64>> = LazyLock::new(|| &FIL.topp);

pub fn rad(id: &str) -> &'static Rad { RADER.iter().find(|r| r.id == id).unwrap_or_else(|| panic!("rad {id} saknas")) }
/// radens början i filmen
#[allow(non_snake_case)] pub fn T(id: &str) -> f64 { rad(id).t }
pub fn rad_vid(t: f64) -> &'static Rad { RADER.iter().rev().find(|r| r.t <= t + 1e-9).unwrap_or(&RADER[0]) }
