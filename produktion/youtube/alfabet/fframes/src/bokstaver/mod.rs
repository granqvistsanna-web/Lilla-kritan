//! En fil per bokstav: `film(starter)` bygger den.
use crate::film::Film;
use std::collections::HashMap;
mod q;

pub fn film(id: &str, starter: HashMap<String, f64>) -> Film {
    match id { "q" => q::film(starter), _ => panic!("ingen bokstav {id} i src/bokstaver/") }
}
