//! Radernas tider ur data/rader.json (bokens RAD, ROST, ORD, DURATION), som `s`, `m`, `ln`, `sv` i boken.js.
//! Avsnittets egna vägar och tider bygger på det här (072: tider.rs, som når de här genom Deref).
use crate::rigg::{kl, mjuk};
use serde_json::Value;
use std::collections::HashMap;

pub struct Rad { pub id: String, pub s: f64, pub d: f64, pub malin: Vec<(usize, f64)> }

pub struct Rader {
    pub rad: Vec<Rad>,
    rr: HashMap<String, usize>,
    rost: Vec<f64>,
    pub ord: HashMap<String, f64>,
    pub duration: f64,
}

impl Rader {
    pub fn las(json: &str) -> Self {
        let v: Value = serde_json::from_str(json).expect("rader.json");
        let rad: Vec<Rad> = v["RAD"].as_array().unwrap().iter().map(|r| Rad {
            id: r["id"].as_str().unwrap().into(),
            s: r["s"].as_f64().unwrap(),
            d: r["d"].as_f64().unwrap(),
            malin: r["malin"].as_array().into_iter().flatten().map(|m| (m[0].as_u64().unwrap() as usize, m[1].as_f64().unwrap())).collect(),
        }).collect();
        let rr = rad.iter().enumerate().map(|(i, r)| (r.id.clone(), i)).collect();
        let rost = v["ROST"].as_array().unwrap().iter().map(|r| r[1].as_f64().unwrap()).collect();
        let ord = v["ORD"].as_object().into_iter().flatten().map(|(k, x)| (k.clone(), x.as_f64().unwrap())).collect();
        Rader { rad, rr, rost, ord, duration: v["DURATION"].as_f64().unwrap() }
    }
    pub fn rr(&self, id: &str) -> &Rad { &self.rad[*self.rr.get(id).unwrap_or_else(|| panic!("okänd rad {id}"))] }
    /// när raden börjar
    pub fn s(&self, id: &str) -> f64 { self.rr(id).s }
    /// när Malin börjar (tysta rader: 0,25 s in)
    pub fn m(&self, id: &str) -> f64 { let r = self.rr(id); r.s + r.malin.first().map_or(0.25, |m| m.1) }
    /// replikens längd
    pub fn ln(&self, id: &str) -> f64 { self.rr(id).malin.first().map_or(0., |m| self.rost[m.0 - 1]) }
    /// svaret: 0,2 s efter repliken
    pub fn sv(&self, id: &str) -> f64 { self.m(id) + self.ln(id) + 0.2 }
    pub fn rad_vid(&self, t: f64) -> &Rad { &self.rad[self.rad.iter().rposition(|r| r.s <= t).unwrap_or(0)] }
}

/// mjukstegen som boken.js använder överallt
pub fn e5(u: f64) -> f64 { let u = kl(0., 1., u); u * u * u * (u * (u * 6. - 15.) + 10.) }
pub fn e(t: f64, a: f64, b: f64) -> f64 { e5((t - a) / (b - a)) }
pub fn bump(a: f64, b: f64, t: f64, r: f64) -> f64 { mjuk((t - a) / r) * mjuk((b - t) / r) }
pub fn gate(t: f64, a: f64, b: f64) -> f64 { bump(a, b, t, 0.28) }
pub fn gatek(t: f64, a: f64, b: f64, k: f64) -> f64 { bump(a, b, t, k) }
