//! Ljudet till det som är lika i alla filmer. Letandets, skämtens och platsens ljud kommer ur Bokstav::ljud.
use crate::*;

/// en ljudeffekt: assets/ljud/effekter/<namn utan nummer>/<namn>.m4a
pub fn fx(namn: &str, t: f64, vol: f64) -> Value { json!({ "fil": format!("assets/ljud/effekter/{}/{namn}.m4a", namn.rsplit_once('-').unwrap().0), "t": t, "vol": vol }) }
/// ett längre ljud från t0 till t1 (om och om igen när filen tar slut), med toningar. fil: under assets/ljud/, med ändelse
pub fn matta(fil: &str, t0: f64, t1: f64, vol: f64, inn: f64, ut: f64) -> Value { json!({ "fil": format!("assets/ljud/{fil}"), "t": t0, "vol": vol, "langd": t1 - t0, "loop": true, "fadeIn": inn, "fade": ut }) }

/// bakgrundsmusikens styrka (0,24 till 2026-12-29, Sanna: "lower music in all abc väskan")
const MUSIK: f64 = 0.12;

impl M {
    pub(crate) fn ljudlista(&self) -> Vec<Value> {
        let mut l = vec![json!({ "fil": "assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a", "t": 0., "vol": MUSIK, "langd": self.langd, "loop": true, "fade": 2.0 })];
        for [fran, till] in self.b.tyst(self) {
            let sista = l.last_mut().unwrap(); sista["langd"] = json!(fran - sista["t"].as_f64().unwrap()); sista["fade"] = json!(0.15);
            let nasta = json!({ "fil": sista["fil"], "t": till, "vol": MUSIK, "langd": self.langd - till, "loop": true, "fadeIn": 0.4, "fade": 2.0 });
            l.push(nasta);
        }
        // stegen: snabba när älgen springer, vartannat när den går
        let (mut t, mut n) = (0.1, 0);
        while t < self.langd { if let (Some(a), Some(b)) = (self.algen(t - 0.05), self.algen(t + 0.05)) { let v = (b.0 - a.0).abs() / 0.1;
                if (500. ..4000.).contains(&v) || (v > 120. && v < 500. && n % 2 == 0) { l.push(fx(&format!("steg-{}", 1 + n % 4), t, if v > 500. { 0.55 } else { 0.4 })); } }
            n += 1; t += 0.2; }
        let at = |id: &str, s: f64| self.t0(id) + s;
        // öppningen: locket, kritan ritar bokstaven, märket flyger till hörnet. Arket: ner före bokstavskortet, upp efter det
        l.extend([fx("lampa-klick-1", at("a2", 2.1), 0.8), fx("ding-1", at("a3", 4.6), 0.6), fx("pop-1", at("a3", 4.55), 0.5), fx("swoosh-1", at("a4", -0.3), 0.4)]);
        l.extend([fx("swoosh-4", at("a3", -ARK_NER), 0.3), fx("swoosh-4", at("h1", -ARK_NER), 0.3), fx("swoosh-1", at("h2", -0.25), 0.35)]);
        l.push(json!({ "fil": "assets/ljud/effekter/krita-ritar/krita-ritar-1.m4a", "t": at("a3", 0.9), "vol": 0.7, "langd": 2.9 }));
        for &(tt, n, _) in &self.toner { l.push(json!({ "fil": format!("assets/ljud/roster/alfabet/{}", self.f.toner[n as usize - 1]), "t": tt, "vol": 1.6 })); }
        // slingorna: bromsen, kastet, dunsen i facket
        for &i in self.f.broms { l.extend([fx(&format!("skrrrrt-kort-{}", 1 + (i - 1) % 4), at(&format!("{i}c"), 1.2), 0.5), fx("pop-1", at(&format!("{i}c"), 1.75), 0.6)]); }
        for (k, i) in PACKAS.into_iter().enumerate() { l.extend([fx("swoosh-2", at(&format!("{i}g"), SLAPP), 0.5), fx(&format!("duns-{}", k + 1), self.landar(i), 0.9), { let (n, v) = self.b.landljud(self, i).map_or(if self.f.charm { (format!("xylofon-{}", ["c", "d", "e", "g"][k]), 0.16) } else { (format!("pling-{}", k + 1), 0.4) }, |(n, v)| (n.into(), v)); fx(&n, self.landar(i) + 0.55, v) }]); }
        l.extend([fx("jippi-4", at("1f", 0.1), 0.6), fx("jippi-4", at("1i", 0.5), 0.6), fx("jippi-4", at("5i", 0.5), 0.6)]);
        // en ton per sak, i musikens tonart (C-dur), och alla fyra i följd när väskan är full
        if self.f.charm { l.extend(["c", "d", "e", "g"].iter().enumerate().map(|(k, n)| fx(&format!("xylofon-{n}"), at("f2", 1.85 + 0.2 * k as f64), 0.16))); }
        // uppräkningen, locket, framme: kritan ritar, sakerna hoppar upp ur väskan
        if self.raknar() { for k in 0..4 { l.push(fx(&format!("pop-{}", k + 1), self.pop(k), 0.7)); } }
        l.extend([fx("lampa-klick-2", at("f2", 1.6), 0.9), fx("jippi-4", at("g1", 3.4), 0.5), fx("ding-2", at("g4", 0.1), 0.6)]);
        l.push(json!({ "fil": "assets/ljud/effekter/krita-ritar/krita-ritar-2.m4a", "t": at("g3", 0.9), "vol": 0.7, "langd": 4.7 }));
        if self.f.bonk { l.push(fx("duns-3", at("g1", BONK), 0.6)); }
        if let Some(h) = self.f.hopp.first() { l.push(fx("lampa-klick-3", self.hoppar(h) - 0.3, 0.7)); }
        for (k, h) in self.f.hopp.iter().enumerate() { let a = self.hoppar(h); l.extend([fx(&format!("boing-{}", 1 + k % 4), a, 0.5), fx(&format!("duns-{}", 1 + k % 4), a + 0.9, 0.5)]); }
        for k in 0..5 { l.push(fx(&format!("pop-{}", 1 + k % 4), at("h1", 2.2 + 1.2 * k as f64), 0.7)); }
        l.extend(self.b.ljud(self));
        // allt dubbelt så starkt: utan Malin låg B:s förhandsvisning på −34 LUFS. Vägs om mot rösten när den är inspelad
        // med Malins röst (Bokstav::rost) är ljudet i stället som det är skrivet, och rösten ligger över det, lika stark som i böckerna
        let (mapp, filer) = self.b.rost();
        if filer.is_empty() { for x in l.iter_mut() { x["vol"] = json!(x["vol"].as_f64().unwrap() * 2.); } return l; }
        let tider: Vec<f64> = self.f.slag.iter().flat_map(|s| s.text.iter().map(|x| self.t0(s.id) + x.0)).collect();
        assert_eq!(tider.len(), filer.len(), "rösten: {} repliker i slagen men {} filer i rost()", tider.len(), filer.len());
        l.extend(tider.iter().zip(filer).filter(|(_, f)| !f.is_empty()).map(|(t, f)| json!({ "fil": format!("assets/ljud/roster/{mapp}/{f}.m4a"), "t": t, "vol": 2.5 })));
        l.extend(self.b.algljud().iter().map(|&(id, s, fil, vol)| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": self.t0(id) + s, "vol": vol })));
        l
    }
}
