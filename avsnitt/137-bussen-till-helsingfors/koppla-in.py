#!/usr/bin/env python3
"""Engångsskript (137): lägger in Helsingfors rader i de fyra delade Rustfilerna, som 132:s koppla-in.py. python3 koppla-in.py [--prov], och --ur tar ut raderna igen om bygget stannar på 137 (--ur --prov provar bara).
Ankarna finns i filerna oavsett vilka andra städer som är inne. Lägger bara till, gör ingenting om raderna redan finns, och skriver inget alls om något ankare saknas. Ta bort när 137 bygger."""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2] / 'produktion/kritans-resa'; ut = {}
def bort(s, gammal, ny, namn):
    """tar bara bort det 137 lade till, även när en annan stad har skrivit på samma rad"""
    if s.count(ny) == 1: return s.replace(ny, gammal)
    i = next((i for i, (a, b) in enumerate(zip(gammal, ny)) if a != b), len(gammal)); kvar = gammal[i:]; nytt = ny[i:len(ny) - len(kvar)]
    assert ny == gammal[:i] + nytt + kvar, (namn, ny[:90])
    k = next((k for k in range(len(kvar) + 1) if s.count(nytt + kvar[:k]) == 1), None); assert k is not None, (namn, s.count(nytt), nytt[:90])
    return s.replace(nytt + kvar[:k], kvar[:k])
def ur(s, par, namn):
    for gammal, ny in reversed(par): s = bort(s, gammal, ny, namn)
    # introts gemensamma lista över städerna i norr (HEMMA_SYD) har alltid med Helsingfors
    assert not [r for r in s.splitlines() if re.search(r'[Hh]elsingfors|\bhelf\b', r) and 'HEMMA_SYD' not in r], (namn, 'rader kvar'); return s
def fil(namn, *par):
    f = R / namn; s = f.read_text(); inne = 'helsingfors' in s
    if '--ur' in sys.argv:
        if inne: ut[f] = ur(s, par, namn)
        else: print('inte inne:', namn)
        return
    if inne: print('redan inne:', namn); return
    for gammal, ny in par: assert s.count(gammal) == 1, (namn, s.count(gammal), gammal[:90]); s = s.replace(gammal, ny)
    assert ur(s, par, namn) == f.read_text(), (namn, 'fram och tillbaka blir inte samma fil'); ut[f] = s
if not {'--prov', '--ur'} & set(sys.argv): assert (R / 'stopp/media-c/helsingfors.jpg').exists(), 'först: python3 klipp-helsingfors.py'
efter = lambda a, b: (a, a + b); fore = lambda a, b: (a, b + a)
K = '        if let Handling::Kapstaden(d) = self.stopp.handling { return self.ka_'
fil('stopp/src/lib.rs',
    efter('pub mod slut_kapstaden;\n', 'pub mod helsingfors;\npub mod helsingfors_matt;\npub mod helsingfors_rader;\npub mod helsingfors_vag;\npub mod slut_helsingfors;\n'),
    efter('    Kapstaden(kapstaden::Djur),\n', '    /// 137: doppingen, kyrkan, uttern eller isbrytaren (src/helsingfors.rs)\n    Helsingfors(helsingfors::Djur),\n'),
    efter('        let t = if let Handling::Kapstaden(d) = stopp.handling { kapstaden::tider(d, &stopp) } else { t };\n', '        let t = if let Handling::Helsingfors(d) = stopp.handling { helsingfors::tider(d, &stopp) } else { t };\n'),
    efter('        if let Handling::Kapstaden(_) = stopp.handling { prov.land = kapstaden::KAPSTADEN; prov.bg_fas = kapstaden::BG_FAS; }\n', '        if let Handling::Helsingfors(_) = stopp.handling { prov.land = helsingfors::HELSINGFORS; prov.bg_fas = helsingfors::BG_FAS; }\n'),
    efter('            Handling::Kapstaden(_) => {}   // src/kapstaden.rs\n', '            Handling::Helsingfors(_) => {}   // src/helsingfors.rs\n'),
    efter(K + 'landskap(d, t, s, ctx); }\n', '        if let Handling::Helsingfors(d) = self.stopp.handling { return self.he_landskap(d, t, s, ctx); }\n'),
    efter(K + 'px(d, t, p); }\n', '        if let Handling::Helsingfors(d) = self.stopp.handling { return self.he_px(d, t, p); }\n'),
    efter('        let (c, z) = if let Handling::Kapstaden(d) = self.stopp.handling { self.ka_kamera(d, t) } else { (c, z) };\n', '        let (c, z) = if let Handling::Helsingfors(d) = self.stopp.handling { self.he_kamera(d, t) } else { (c, z) };\n'),
    efter('        if let Handling::Kapstaden(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n', '        if let Handling::Helsingfors(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n'))
fil('stopp/src/main.rs', fore('    // 129, src/tokyo_vag.rs\n', """    // 137, src/helsingfors_vag.rs
    if let Some(i) = ["doppingen", "domkyrkan", "uttern", "isbrytaren"].iter().position(|n| *n == val) { return kor(&kresa_stopp::helsingfors_vag::Helsingfors::new(i)); }
    if val == "vagen-in-helsingfors" { return kor(&kresa_stopp::helsingfors_vag::VagenInHelsingfors::new()); }
    if val == "slut-helsingfors" { let f = kresa_stopp::slut_helsingfors::SlutHelsingfors::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
"""))
from PIL import Image
try: b, h = Image.open(R / 'nalle-flow/intro/media/isbrytare.png').size
except FileNotFoundError: b, h = 1300, 0; assert {'--prov', '--ur'} & set(sys.argv), 'ikonen saknas: python3 intro/bygg.py'
fil('nalle-flow/intro/src/lib.rs',
    fore('pub fn plats(namn: &str) -> Plats { match namn {', f'/// Helsingfors (137): isbrytaren, uppe i Finland (avsnitt/137-bussen-till-helsingfors/intro/bygg.py)\npub const HELSINGFORS: Plats = Plats {{ namn: "Helsingfors", ikon: include_bytes!("../media/isbrytare.png"), ikon_hb: {h}. / {b}., karta: [0.535, 0.275], skugga: None }};\n'),
    fore('"paris" => PARIS,', '"helsingfors" => HELSINGFORS, '))
# ankarna i fikan är början på varje val, så att de håller också när fler städer har lagts in före
fil('nalle-flow/fika/src/main.rs',
    efter('mod kapstaden;\n', 'mod helsingfors;\n'),
    efter('enum Liv { ', 'Angar, Darrar, Rullad, '),
    ('let kap = plats == "kapstaden";', 'let kap = plats == "kapstaden"; let helf = plats == "helsingfors";'),
    (' let is = ', ' let is = helf || '),
    ("let saker: &'static [Sak; 3] = if ", "let saker: &'static [Sak; 3] = if helf { &helsingfors::SAKER } else if "),
    ('let l = if ', 'let l = if helf { helsingfors::LANGD } else if '),
    ('let fakta = liv + match k.liv { ', 'let fakta = liv + match k.liv { Liv::Angar => 0.7, Liv::Darrar => 0.8, Liv::Rullad => 0.9, '),
    ('slut += if ', 'slut += if helf /* 137 */ || '),
    ('let [_, _, val, bjorn] = if ', 'let [_, _, val, bjorn] = if helf { kresa_stopp::helsingfors_vag::stoppen() } else if '),
    ('        if is { if ', '        if is { if helf { f.prov.bg_fas = kresa_stopp::helsingfors::BG_FAS; } if '),
    ('f.prov.land = if ', 'f.prov.land = if helf { kresa_stopp::helsingfors::HELSINGFORS } else if '),
    ('if is { let (k, n) = (if ', 'if is { let (k, n) = (if helf { kresa_stopp::helsingfors_vag::FIKA } else if '),
    efter('            Liv::Tussar | Liv::Under => {}\n', '            Liv::Darrar => skev = helsingfors::darrar(u),\n            Liv::Angar | Liv::Rullad => {}\n'),
    ('let fot = match k.liv { ', 'let fot = match k.liv { Liv::Darrar => 0.97 * h, '),
    ('let namn = if std::ptr::eq(self.saker, ', 'let namn = if std::ptr::eq(self.saker, &helsingfors::SAKER) { "fika-helsingfors" } else if std::ptr::eq(self.saker, '),
    ('let ovan = match k.liv { ', 'let ovan = match k.liv { Liv::Angar => helsingfors::anga(t, self.tid[i].liv), Liv::Rullad => helsingfors::rullad(t, self.tid[i].liv, ctx), '))
if '--prov' in sys.argv: print('alla ankare finns i', *[f.name for f in ut])
else: [f.write_text(s) for f, s in ut.items()]; print('skrev', *[str(f.relative_to(R)) for f in ut])
