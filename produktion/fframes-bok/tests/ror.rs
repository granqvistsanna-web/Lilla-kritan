//! Rörelserna i src/ror.rs mot JS, bara tal:
//!  1. provbänkens facit (prov/figur/fall/<mapp>.json och -tat.json): ror() mot ROR[namn](t)
//!  2. ett tätare facit ur motorn själv (node, skriptet nedan) för allt, även det som bänken inte har (ARMROR, STUNDER, filmHjalp)
//! Ett värde som saknas på ena sidan räknas som NEUTRAL/POSE0-värdet, annars 0.
use kritan::rigg::{Ansikte, Pose, Rigg, in_ut, liv};
use kritan::ror::{Fp, Ror, egen};
use serde_json::{Value, json};
use std::collections::{BTreeMap, BTreeSet};

const SKRIPT: &str = r#"
const fs = require('fs');
const bas = fs.readFileSync('verktyg/blinka.js', 'utf8') + fs.readFileSync('verktyg/rigg-motor.js', 'utf8');
const TIDER = Array.from({ length: 16 }, (_, i) => i * 0.79 + 0.03);
const KOR = `
const ut = [], f0 = () => blanda('neutral', 'glad', 0.5), S = { ...kanslorRorelser(), ...rorelser() };
const H = typeof HAND === 'undefined' ? {} : HAND;
// en rörelse som figuren inte har det den behöver till (t.ex. tungan) hoppas över
const fall = (n, fn) => { try { const r = TIDER.map(t => { const [f, p] = fn(t); return [n, t, f, p]; }); ut.push(...r); } catch (e) {} };
for (const n in S) fall('m:' + n, S[n]);
for (const [n, fn] of Object.entries({ satta: sattaSlinga, lagga: t => laggaSlinga(t), laggaVila: t => laggaSlinga(t, false), trappa: trappaSlinga, klattra: stegeSlinga, flaxa, borsta })) fall('m:' + n, fn);
if (H.fram) { fall('m:halla', hallaSak); fall('m:ata-mugg', t => ataSlinga(t, 'dricka', { vinkel: 12, lyft: -60 })); fall('m:ata-sked', t => ataSlinga(t, 'sked', { vinkel: 80, lyft: 0 })); fall('m:ata-bulle', t => ataSlinga(t, 'bit', { vinkel: 0, lyft: 0 })); }
if (H.golv) fall('m:plocka', t => plockaSlinga(t, { fri: [MAPP === 'bjornen-bulle' ? 215 : 180, FOTTER, 0], boj: H.golv }));
if (H.bord) fall('m:plocka-bord', t => plockaSlinga(t, { fri: [400, 700, 0], boj: H.bord, fram: true, lyft: -60 }));
for (const s of ['mossa', 'troja', 'stovlar']) fall('m:kla-' + s, t => klaSlinga(t, s, {}));
for (const n in STUNDER) if (n !== 'ansikte') fall('s:' + n, t => STUNDER[n](t * 0.4));
fall('s:lyssnar<', t => STUNDER.lyssnar(t * 0.4, undefined, -1)); fall('s:lutaHuvud<', t => STUNDER.lutaHuvud(t * 0.4, undefined, -1));
const F = filmHjalp({});
fall('f:gang', t => F.gang(0, 600, 13)(t)); fall('f:vinka', t => F.vinka(3)(t * 0.3)); fall('f:stilla', t => F.stilla('glad', 'neutral')(t)); fall('f:vila', t => vila(f0(), P(), t * 5));
if (H.l && H.r) {
  const A = ARMROR;
  fall('a:vinka1', t => A.vinka(f0(), P(), t, 1)); fall('a:vinka0', t => A.vinka(f0(), P(), t, 0.6, { hand: 0 }));
  fall('a:peka-l', t => A.peka(f0(), P(), [100, 300 + 40 * t], 1)); fall('a:peka-r', t => A.peka(f0(), P(), [900, 900 - 60 * t], 0.7));
  fall('a:rakna', t => A.rakna(f0(), P(), t * 0.3, [[150, 700], [300, 750], [200, 800]], 1));
  fall('a:bara', t => A.bara(f0(), P(), Math.min(1, t / 8))); fall('a:barafram', t => A.bara(f0(), P(), Math.min(1, t / 12), { hand: 1, fram: true }));
  fall('a:upp', t => A.plockaUpp(t * 0.18, 2.2, { fri: [800, 940, 0] })); fall('a:ner', t => A.laggaNer(t * 0.18, 2.2, { fri: [300, 700, 0], fram: true }));
}
return ut;`;
for (const fil of fs.readdirSync('produktion/fframes-bok/figurer').filter(f => f.endsWith('.json')).sort()) {
  const mapp = fil.slice(0, -5), rader = fs.readFileSync(`assets/karaktarer/${mapp}/${mapp === 'lejonet-lage' ? 'premium-v3' : 'premium'}/uttryck.html`, 'utf8').split('\n');
  if (mapp === 'fjarilen-fia') continue;   // Fia har egen kod
  const a = rader.findIndex(r => r.startsWith('const RIGG') || r.startsWith('const GOM')), r0 = rader.findIndex(r => r.startsWith('const ROR ='));
  const b = rader.findIndex((r, i) => i > r0 && r.startsWith('};')) + 1;
  try {
    const fall = new Function('location', 'document', 'window', 'MAPP', 'TIDER', `${bas}\n${rader.slice(a, b).join('\n')}\n${KOR}`)(
      { search: '' }, { querySelector: () => null, querySelectorAll: () => [], getElementById: () => null }, {}, mapp, TIDER);
    console.log(JSON.stringify({ mapp, fro: +(rader.join('\n').match(/skapaBlinka\((\d+)\)/)?.[1] || 62), fall }));
  } catch (e) { console.log(JSON.stringify({ mapp, fel: e.message })); }
}
"#;

/// motorrörelserna i bänkens fall (bänken har också egna fall: blink, mun, prata, vinka-film)
const PORTADE: [&str; 17] = ["klappa", "hoppa", "ga", "dansa", "nicka", "skaka", "grata", "satta", "lagga", "trappa", "klattra", "borsta", "halla", "ata", "plocka", "kla", "laggaVila"];

#[derive(Default)]
struct Rad { figurer: BTreeSet<String>, fall: usize, max: f64, var: String }

/// största skillnaden och var
fn skillnad(rust: &Value, js: &Value, noll: &Value, vag: &str, ut: &mut (f64, String)) {
    let tal = |v: &Value| v.as_f64().or(v.as_bool().map(|b| b as u8 as f64));
    if rust.is_object() || js.is_object() {
        let nycklar: BTreeSet<&String> = [rust, js].iter().filter_map(|v| v.as_object()).flat_map(|o| o.keys()).collect();
        for k in nycklar {
            // grodans sov är [v, h] i JS och det största av dem i Rust
            let max;
            let mut j = &js[k.as_str()];
            if k == "sov" { if let Some(a) = j.as_array() { max = json!(a.iter().filter_map(Value::as_f64).fold(0., f64::max)); j = &max; } }
            skillnad(&rust[k.as_str()], j, &noll[k.as_str()], &format!("{vag}.{k}"), ut);
        }
    } else if rust.is_array() || js.is_array() {
        let n = [rust, js].iter().filter_map(|v| v.as_array()).map(Vec::len).max().unwrap_or(0);
        for i in 0..n { skillnad(&rust[i], &js[i], &noll[i], &format!("{vag}[{i}]"), ut); }
    } else if tal(rust).is_some() || tal(js).is_some() {
        let v = |x: &Value| tal(x).or(tal(noll)).unwrap_or(0.);
        let d = (v(rust) - v(js)).abs();
        if d > ut.0 || d.is_nan() { *ut = (d, format!("{vag}: rust {} js {}", v(rust), v(js))); }
    }
}

struct Prov { rader: BTreeMap<String, Rad> }
impl Prov {
    fn jamfor(&mut self, grupp: &str, mapp: &str, fall: &str, r: &Rigg, rust: Option<Fp>, f: &Value, p: &Value) {
        let rad = self.rader.entry(grupp.to_string()).or_default();
        rad.figurer.insert(mapp.to_string()); rad.fall += 1;
        let Some((rf, rp)): Option<(Ansikte, Pose)> = rust else { rad.max = f64::INFINITY; rad.var = format!("{mapp} {fall}: None"); return };
        let mut ut = (0., String::new());
        skillnad(&serde_json::to_value(rf).unwrap(), f, &r.d["NEUTRAL"], "f", &mut ut);
        skillnad(&serde_json::to_value(rp).unwrap(), p, &r.d["POSE0"], "p", &mut ut);
        if ut.0 > rad.max || ut.0.is_nan() { rad.max = ut.0; rad.var = format!("{mapp} {fall} {}", ut.1); }
    }
    fn skriv(&self, rubrik: &str) -> Vec<String> {
        println!("\n== {rubrik}");
        for (n, r) in &self.rader { println!("{n:<18} figurer {:>2}  fall {:>5}  max {:.2e}  {}", r.figurer.len(), r.fall, r.max, if r.max > 1e-9 { &r.var } else { "" }); }
        self.rader.iter().filter(|(_, r)| !(r.max < 1e-6)).map(|(n, r)| format!("{rubrik} {n}: {:e} {}", r.max, r.var)).collect()
    }
}

fn las(fil: &std::path::Path) -> Option<String> { std::fs::read_to_string(fil).ok() }

#[test]
fn ror_som_bankens_facit() {
    let rot = std::path::Path::new(env!("CARGO_MANIFEST_DIR"));
    let (mut prov, mut hoppade, mut oportade) = (Prov { rader: BTreeMap::new() }, BTreeSet::new(), BTreeSet::new());
    let mut filer: Vec<_> = std::fs::read_dir(rot.join("figurer")).unwrap().flatten().map(|f| f.path()).filter(|f| f.extension().is_some_and(|x| x == "json")).collect();
    filer.sort();
    for fil in filer {
        let mapp = fil.file_stem().unwrap().to_string_lossy().to_string();
        let json = las(&fil).unwrap();
        for andelse in ["", "-tat"] {
            let Some(s) = las(&rot.join(format!("prov/figur/fall/{mapp}{andelse}.json"))) else { continue };
            let bank: Value = serde_json::from_str(&s).unwrap();
            let r = Rigg::ny(&json, bank["blink"].as_u64().unwrap_or(62) as u32);
            let m = Ror::ny(&r, &mapp);
            for c in bank["fall"].as_array().unwrap() {
                let n = c["n"].as_str().unwrap();
                let Some(rest) = n.strip_prefix("r-").or_else(|| n.strip_prefix("t-")) else { continue };
                let Some((namn, t)) = rest.rsplit_once('-') else { continue };
                // t- fallen är var sjättedels sekund, namnet avrundat till två decimaler
                let t: f64 = t.parse().unwrap();
                let t = if n.starts_with("t-") { (t * 6.).round() / 6. } else { t };
                if egen(&mapp, namn) { hoppade.insert(format!("{mapp}:{namn}")); continue; }
                // täta provet har också fyra motorfunktioner utanför ROR (figur.html): samma anrop här
                let glad = || { let mut f = r.uttryck("glad"); f.armar = r.neutral().armar; f };
                let rust = match namn {
                    "vinka" => Some(m.vinka(&glad(), &r.pose0(), t, in_ut(t, 3., 0.4), 1)),
                    "sattsig" => m.stund("satta", t, Some(1.6)),
                    "resa" => m.stund("resa", t, Some(1.6)),
                    "stilla" => { let (f, p) = m.vila(&r.neutral(), &r.pose0(), t); let p = liv(&f, &p, t); Some((f, p)) }
                    _ if PORTADE.contains(&namn.split('-').next().unwrap()) => m.ror(namn, t),
                    _ => { oportade.insert(namn.to_string()); continue; }
                };
                let rust = rust.map(|(mut f, p)| { f.armar = r.neutral().armar; (f, p) });
                prov.jamfor(namn, &mapp, n, &r, rust, &c["f"], &c["p"]);
            }
        }
    }
    let fel = prov.skriv("bänken");
    println!("överhoppade (figurens egna): {hoppade:?}\nbänkens egna fall, inga motorrörelser: {oportade:?}");
    assert!(fel.is_empty(), "{fel:#?}");
}

#[test]
fn ror_som_motorn() {
    let rot = std::path::Path::new(env!("CARGO_MANIFEST_DIR"));
    let ut = std::process::Command::new("node").arg("-e").arg(SKRIPT).current_dir(rot.join("../..")).output().expect("node");
    assert!(ut.status.success(), "{}", String::from_utf8_lossy(&ut.stderr));
    let mut prov = Prov { rader: BTreeMap::new() };
    for rad in String::from_utf8(ut.stdout).unwrap().lines() {
        let d: Value = serde_json::from_str(rad).unwrap();
        let mapp = d["mapp"].as_str().unwrap();
        assert!(d["fel"].is_null(), "{mapp}: {}", d["fel"]);
        let r = Rigg::ny(&las(&rot.join(format!("figurer/{mapp}.json"))).unwrap(), d["fro"].as_u64().unwrap() as u32);
        let m = Ror::ny(&r, mapp);
        let (f0, p0) = (r.blanda(&r.neutral(), &r.uttryck("glad"), 0.5), r.pose0());
        for c in d["fall"].as_array().unwrap() {
            let (n, t) = (c[0].as_str().unwrap(), c[1].as_f64().unwrap());
            let (slag, namn) = n.split_once(':').unwrap();
            let rust = match slag {
                "m" => m.motor(namn, t),
                "s" => match namn.strip_suffix('<') { Some(n) => m.stund_sida(n, t * 0.4, None, -1.), None => m.stund(namn, t * 0.4, None) },
                "f" => Some(match namn {
                    "gang" => m.gang(0., 600., 13., t),
                    "vinka" => m.film_vinka([92., 12.], 3., 0., t * 0.3),
                    "stilla" => m.stilla("glad", "neutral", t),
                    _ => m.vila(&f0, &p0, t * 5.),
                }),
                _ => Some(match namn {
                    "vinka1" => m.vinka(&f0, &p0, t, 1., 1),
                    "vinka0" => m.vinka(&f0, &p0, t, 0.6, 0),
                    "peka-l" => m.peka(&f0, &p0, [100., 300. + 40. * t], 1., None),
                    "peka-r" => m.peka(&f0, &p0, [900., 900. - 60. * t], 0.7, None),
                    "rakna" => m.rakna(&f0, &p0, t * 0.3, &[[150., 700.], [300., 750.], [200., 800.]], 1., &[], None),
                    "bara" => m.bara(&f0, &p0, (t / 8.).min(1.), 0, false),
                    "barafram" => m.bara(&f0, &p0, (t / 12.).min(1.), 1, true),
                    "upp" => m.plocka_upp(t * 0.18, 2.2, [800., 940., 0.], false),
                    _ => m.lagga_ner(t * 0.18, 2.2, [300., 700., 0.], true),
                }),
            };
            prov.jamfor(n, mapp, &format!("t={t}"), &r, rust, &c[2], &c[3]);
        }
    }
    let fel = prov.skriv("motorn");
    assert!(fel.is_empty(), "{fel:#?}");
}
