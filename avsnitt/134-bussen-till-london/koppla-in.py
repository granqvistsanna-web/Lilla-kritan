#!/usr/bin/env python3
"""Engångsskript (134): lägger in Londons rader i de fyra delade Rustfilerna, bredvid Tokyos. Körs när byggena är släppta och bilderna finns: python3 koppla-in.py [--prov], och --ur tar ut raderna igen om bygget stannar på 134 (--ur --prov provar bara).
Lägger bara till, läser filerna precis före, gör ingenting om raderna redan finns, och skriver inget alls om något ankare saknas. Ta bort när 134 bygger."""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2] / 'produktion/kritans-resa'; ut = {}
def bort(s, gammal, ny, namn):
    """tar bara bort det 134 lade till, även när en annan stad har skrivit på samma rad (som 130)"""
    if s.count(ny) == 1: return s.replace(ny, gammal)
    i = next((i for i, (a, b) in enumerate(zip(gammal, ny)) if a != b), len(gammal)); kvar = gammal[i:]; nytt = ny[i:len(ny) - len(kvar)]
    assert ny == gammal[:i] + nytt + kvar, (namn, ny[:90])
    k = next((k for k in range(len(kvar) + 1) if s.count(nytt + kvar[:k]) == 1), None); assert k is not None, (namn, s.count(nytt), nytt[:90])
    return s.replace(nytt + kvar[:k], kvar[:k])
def ur(s, par, namn):
    for gammal, ny in reversed(par): s = bort(s, gammal, ny, namn)
    assert not re.search(r'[Ll]ondon|LONDON|\blon\b', s.replace('"London", "Oslo"', '')), (namn, 'rader kvar'); return s          # introts lista över korta vägar har redan namnet
def fil(namn, *par):
    f = R / namn; s = f.read_text()
    if '--ur' in sys.argv:
        if 'london' in s: ut[f] = ur(s, par, namn)
        else: print('inte inne:', namn)
        return
    if 'london' in s: print('redan inne:', namn); return
    for gammal, ny in par: assert s.count(gammal) == 1, (namn, s.count(gammal), gammal[:90]); s = s.replace(gammal, ny)
    assert ur(s, par, namn) == f.read_text(), (namn, 'fram och tillbaka blir inte samma fil'); ut[f] = s
if not {'--prov', '--ur'} & set(sys.argv): assert (R / 'stopp/media-c/london.jpg').exists(), 'först, när byggena är släppta: python3 klipp-london.py'
efter = lambda a, b: (a, a + b); fore = lambda a, b: (a, b + a)
T = '        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_'
fil('stopp/src/lib.rs',
    efter('pub mod slut_tokyo;\n', 'pub mod london;\npub mod london_matt;\npub mod london_rader;\npub mod london_vag;\npub mod slut_london;\n'),
    efter('    Tokyo(tokyo::Djur),\n', '    /// 134: korpen, den röda bussen, pelikanen eller klocktornet (src/london.rs)\n    London(london::Djur),\n'),
    efter('        let t = if let Handling::Tokyo(d) = stopp.handling { tokyo::tider(d, &stopp) } else { t };\n', '        let t = if let Handling::London(d) = stopp.handling { london::tider(d, &stopp) } else { t };\n'),
    efter('        if let Handling::Tokyo(_) = stopp.handling { prov.land = tokyo::TOKYO; prov.bg_fas = tokyo::BG_FAS; }\n', '        if let Handling::London(_) = stopp.handling { prov.land = london::LONDON; prov.bg_fas = london::BG_FAS; }\n'),
    efter('            Handling::Tokyo(_) => {}   // src/tokyo.rs\n', '            Handling::London(_) => {}   // src/london.rs\n'),
    efter(T + 'landskap(d, t, s, ctx); }\n', '        if let Handling::London(d) = self.stopp.handling { return self.lo_landskap(d, t, s, ctx); }\n'),
    efter(T + 'px(d, t, p); }\n', '        if let Handling::London(d) = self.stopp.handling { return self.lo_px(d, t, p); }\n'),
    efter('        let (c, z) = if let Handling::Tokyo(d) = self.stopp.handling { self.to_kamera(d, t) } else { (c, z) };\n', '        let (c, z) = if let Handling::London(d) = self.stopp.handling { self.lo_kamera(d, t) } else { (c, z) };\n'),
    efter('        if let Handling::Tokyo(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n', '        if let Handling::London(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n'))
fil('stopp/src/main.rs', fore('    // 129, src/tokyo_vag.rs\n', """    // 134, src/london_vag.rs
    if let Some(i) = ["korpen", "roda-bussen", "pelikanen", "klocktornet"].iter().position(|n| *n == val) { return kor(&kresa_stopp::london_vag::London::new(i)); }
    if val == "vagen-in-london" { return kor(&kresa_stopp::london_vag::VagenInLondon::new()); }
    if val == "slut-london" { let f = kresa_stopp::slut_london::SlutLondon::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
"""))
from PIL import Image
try: b, h = Image.open(R / 'nalle-flow/intro/media/klocktornet.png').size
except FileNotFoundError: b, h = 900, 0; assert {'--prov', '--ur'} & set(sys.argv), 'ikonen saknas: python3 intro/bygg.py'
fil('nalle-flow/intro/src/lib.rs',
    fore('pub fn plats(namn: &str) -> Plats { match namn {', f'/// London (134): klocktornet, i England (avsnitt/134-bussen-till-london/intro/bygg.py)\npub const LONDON: Plats = Plats {{ namn: "London", ikon: include_bytes!("../media/klocktornet.png"), ikon_hb: {h}. / {b}., karta: [0.497, 0.335], skugga: None }};\n'),
    fore('"paris" => PARIS,', '"london" => LONDON, '))
# ankarna i fikan är början på varje val, så att de håller också när fler städer har lagts in före
fil('nalle-flow/fika/src/main.rs',
    efter('mod tokyo;\n', 'mod london;\n'),
    efter('enum Liv { ', 'Gurka, Ros, Bank, '),
    ('let tokyo = plats == "tokyo";', 'let tokyo = plats == "tokyo"; let lon = plats == "london";'),
    (' let is = ', ' let is = lon || '),
    ("let saker: &'static [Sak; 3] = if ", "let saker: &'static [Sak; 3] = if lon { &london::SAKER } else if "),
    ('let l = if ', 'let l = if lon { london::LANGD } else if '),
    ('let fakta = liv + match k.liv { ', 'let fakta = liv + match k.liv { Liv::Gurka => 1.0, Liv::Ros => 0.8, Liv::Bank => london::FRAMME, '),
    ('slut += if ', 'slut += if lon /* 134 */ || '),
    ('let [_, _, val, bjorn] = if ', 'let [_, _, val, bjorn] = if lon { kresa_stopp::london_vag::stoppen() } else if '),
    ('let groda = if ', 'let groda = if lon { Some(london::pelikanen()) } else if '),
    ('        if is { if ', '        if is { if lon { f.prov.bg_fas = kresa_stopp::london::BG_FAS; } if '),
    ('f.prov.land = if ', 'f.prov.land = if lon { kresa_stopp::london::LONDON } else if '),
    ('if is { let (k, n) = (if ', 'if is { let (k, n) = (if lon { kresa_stopp::london_vag::FIKA } else if '),
    efter('            Liv::Tussar | Liv::Under => {}\n', '            Liv::Gurka => if u >= 0. { return Svgr::empty(); },   // därefter ritar london::glider smörgåsen och gurkskivan var för sig\n            Liv::Ros | Liv::Bank => {}\n'),
    ('let namn = if std::ptr::eq(self.saker, ', 'let namn = if std::ptr::eq(self.saker, &london::SAKER) { "fika-london" } else if std::ptr::eq(self.saker, '),
    ('let ovan = match k.liv { ', 'let ovan = match k.liv { Liv::Gurka => london::glider(t, self.tid[i].liv, ctx), Liv::Ros => london::slar_ut(t, self.tid[i].liv, ctx), Liv::Bank => london::vilande(self.groda.as_ref(), t, self.tid[i].liv, ctx), '))
if '--prov' in sys.argv: print('alla ankare finns i', *[f.name for f in ut])
else: [f.write_text(s) for f, s in ut.items()]; print('skrev', *[str(f.relative_to(R)) for f in ut])
