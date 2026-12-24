//! Radernas tider, rösten och ljudlistan ur scener/papperet/rader.json (bygg-rader.mjs), och scenens fasta tal ur index.html (S, HOPP37).
use serde::Deserialize;
use std::{collections::HashMap, sync::LazyLock};

#[derive(Deserialize)]
pub struct Rad { pub id: String, pub t: f64, pub d: f64,
    /// animatikens ljud: [fil, s in i raden, vol, { langd }]
    pub ljud: Vec<serde_json::Value> }
#[derive(Deserialize)] pub struct Marken { pub skiva: String, pub tilt: f64 }
#[derive(Deserialize)]
#[serde(rename_all = "UPPERCASE")]
struct Fil { langd: f64, rader: Vec<Rad>, ljud: Vec<serde_json::Value>, topp: HashMap<String, f64>, marken: HashMap<String, Marken> }

static FIL: LazyLock<Fil> = LazyLock::new(|| serde_json::from_str(include_str!("../../scener/papperet/rader.json")).expect("rader.json"));
pub static LANGD: LazyLock<f64> = LazyLock::new(|| FIL.langd);
pub static RADER: LazyLock<&[Rad]> = LazyLock::new(|| &FIL.rader);
/// rösten och musiken, färdiga poster { fil, t, vol, … }
pub static LJUD: LazyLock<&[serde_json::Value]> = LazyLock::new(|| &FIL.ljud);
/// effekternas förstärkning per fil (utan mapp och .m4a)
pub static TOPP: LazyLock<&HashMap<String, f64>> = LazyLock::new(|| &FIL.topp);
/// märkenas platta per ord (utan ordning: ordens ordning står i marken.rs)
pub static MARKEN: LazyLock<&HashMap<String, Marken>> = LazyLock::new(|| &FIL.marken);

/// Världen: marken på y 900, en plats per sak
pub struct Platser { pub apple: f64, pub kana: f64, pub gunga: f64, pub sand: f64, pub slut: f64 }
pub const S: Platser = Platser { apple: 3600., kana: 5900., gunga: 8500., sand: 11900., slut: 15700. };
/// sandens yta i lådan, där kaninen och älgen står (marken är 900)
pub const SANDY: f64 = 736.;
/// rad 37: älgen och kaninen lämnar marken samtidigt (s in i raden), 1 s i luften
pub const HOPP37: [f64; 2] = [0.7, 2.6];

pub fn rad(id: &str) -> &'static Rad { RADER.iter().find(|r| r.id == id).unwrap_or_else(|| panic!("rad {id} saknas")) }
/// radVid(t): raden som spelas i filmens sekund t
pub fn rad_vid(t: f64) -> &'static Rad { RADER.iter().rev().find(|r| r.t <= t + 1e-9).unwrap_or(&RADER[0]) }
