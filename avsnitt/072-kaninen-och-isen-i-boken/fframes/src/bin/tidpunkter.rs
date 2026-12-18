//! skriver 072:s viktiga tidpunkter (för att välja jämförelsebilder): cargo run --release --bin tidpunkter
use bok072::tider::Tider;
fn main() {
    let t = Tider::las(&std::fs::read_to_string(concat!(env!("CARGO_MANIFEST_DIR"), "/data/rader.json")).unwrap());
    let o = |k: &str| t.ord[k];
    println!("skr ritar {:.2}–{:.2}, fylls {:.2}", t.s("11") + 0.55, t.m("12") + t.ln("12") - 0.2, t.m("13") - 1.05);
    println!("ankskr ritar {:.2}–{:.2}, fylls {:.2}", t.s("29b") + 0.55, t.m("29b") + t.ln("29b") - 0.2, t.m("29c") - 1.05);
    println!("märken 04b {:.2} {:.2} · 15b {:.2} {:.2} · 29e {:.2} {:.2} · 31b {:.2} {:.2}", t.m("04b") + o("en04b"), t.m("04b") + o("tva04b"), t.pa_l + 0.05, t.pa_r + 0.05, t.apa[0] + 0.05, t.apa[1] + 0.05, t.m("31b") + o("kan31b"), t.m("31b") + o("fag31b"));
    println!("puff {:.2} · snöskak {:.2} · glans {:.2} {:.2} {:.2}", t.s("18") + 0.42, t.sv("19") - 0.05, t.s("03") + 1.0, t.s("35") + 1.2, t.m("41") + 0.9);
    for g in &t.gl { print!("glid {:.1}–{:.1}  ", g.a, g.b); } println!();
    for g in &t.agl { print!("fågelglid {:.1}–{:.1}  ", g.a, g.b); } println!("pick {:?}", t.pick);
    println!("slut {:.2}", t.s("slut"));
    println!("fågeln syns från {:.2}; ring {:.2}", (0..20000).map(|i| i as f64 * 0.01).find(|&x| t.ank_lage(x).syns).unwrap_or(-1.), t.m("33") + o("ring") - 0.1);
}
