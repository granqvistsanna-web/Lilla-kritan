#!/usr/bin/env python3
"""Engångsskript (132): lägger in Kapstadens rader i de fyra delade Rustfilerna, bredvid Tokyos. Körs när byggena är släppta och bilderna finns: python3 koppla-in.py [--prov], och --ur tar ut raderna igen om bygget stannar på 132 (--ur --prov provar bara).
Lägger bara till, läser filerna precis före, gör ingenting om raderna redan finns, och skriver inget alls om något ankare saknas. Ta bort när 132 bygger."""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2] / 'produktion/kritans-resa'; ut = {}
def bort(s, gammal, ny, namn):
    """tar bara bort det 132 lade till, även när en annan stad har skrivit på samma rad (som 130)"""
    if s.count(ny) == 1: return s.replace(ny, gammal)
    i = next((i for i, (a, b) in enumerate(zip(gammal, ny)) if a != b), len(gammal)); kvar = gammal[i:]; nytt = ny[i:len(ny) - len(kvar)]
    assert ny == gammal[:i] + nytt + kvar, (namn, ny[:90])
    k = next((k for k in range(len(kvar) + 1) if s.count(nytt + kvar[:k]) == 1), None); assert k is not None, (namn, s.count(nytt), nytt[:90])
    return s.replace(nytt + kvar[:k], kvar[:k])
def ur(s, par, namn):
    for gammal, ny in reversed(par): s = bort(s, gammal, ny, namn)
    assert not re.search(r'[Kk]apstaden|\bkap\b', s), (namn, 'rader kvar'); return s
def fil(namn, *par):
    f = R / namn; s = f.read_text()
    if '--ur' in sys.argv:
        if 'kapstaden' in s: ut[f] = ur(s, par, namn)
        else: print('inte inne:', namn)
        return
    if 'kapstaden' in s: print('redan inne:', namn); return
    for gammal, ny in par: assert s.count(gammal) == 1, (namn, s.count(gammal), gammal[:90]); s = s.replace(gammal, ny)
    assert ur(s, par, namn) == f.read_text(), (namn, 'fram och tillbaka blir inte samma fil'); ut[f] = s
if not {'--prov', '--ur'} & set(sys.argv): assert (R / 'stopp/media-b/kapstaden.jpg').exists(), 'först, när byggena är släppta: python3 klipp-kapstaden.py'
efter = lambda a, b: (a, a + b); fore = lambda a, b: (a, b + a)
T = '        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_'
fil('stopp/src/lib.rs',
    efter('pub mod slut_tokyo;\n', 'pub mod kapstaden;\npub mod kapstaden_matt;\npub mod kapstaden_rader;\npub mod kapstaden_vag;\npub mod slut_kapstaden;\n'),
    efter('    Tokyo(tokyo::Djur),\n', '    /// 132: pärlhönan, fyren, klippgrävlingen eller Taffelberget (src/kapstaden.rs)\n    Kapstaden(kapstaden::Djur),\n'),
    efter('        let t = if let Handling::Tokyo(d) = stopp.handling { tokyo::tider(d, &stopp) } else { t };\n', '        let t = if let Handling::Kapstaden(d) = stopp.handling { kapstaden::tider(d, &stopp) } else { t };\n'),
    efter('        if let Handling::Tokyo(_) = stopp.handling { prov.land = tokyo::TOKYO; prov.bg_fas = tokyo::BG_FAS; }\n', '        if let Handling::Kapstaden(_) = stopp.handling { prov.land = kapstaden::KAPSTADEN; prov.bg_fas = kapstaden::BG_FAS; }\n'),
    efter('            Handling::Tokyo(_) => {}   // src/tokyo.rs\n', '            Handling::Kapstaden(_) => {}   // src/kapstaden.rs\n'),
    efter(T + 'landskap(d, t, s, ctx); }\n', '        if let Handling::Kapstaden(d) = self.stopp.handling { return self.ka_landskap(d, t, s, ctx); }\n'),
    efter(T + 'px(d, t, p); }\n', '        if let Handling::Kapstaden(d) = self.stopp.handling { return self.ka_px(d, t, p); }\n'),
    efter('        let (c, z) = if let Handling::Tokyo(d) = self.stopp.handling { self.to_kamera(d, t) } else { (c, z) };\n', '        let (c, z) = if let Handling::Kapstaden(d) = self.stopp.handling { self.ka_kamera(d, t) } else { (c, z) };\n'),
    efter('        if let Handling::Tokyo(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n', '        if let Handling::Kapstaden(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n'))
fil('stopp/src/main.rs', fore('    // 129, src/tokyo_vag.rs\n', """    // 132, src/kapstaden_vag.rs
    if let Some(i) = ["parlhonan", "fyren", "klippgravlingen", "taffelberget"].iter().position(|n| *n == val) { return kor(&kresa_stopp::kapstaden_vag::Kapstaden::new(i)); }
    if val == "vagen-in-kapstaden" { return kor(&kresa_stopp::kapstaden_vag::VagenInKapstaden::new()); }
    if val == "slut-kapstaden" { let f = kresa_stopp::slut_kapstaden::SlutKapstaden::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
"""))
from PIL import Image
try: b, h = Image.open(R / 'nalle-flow/intro/media/taffelberget.png').size
except FileNotFoundError: b, h = 900, 0; assert {'--prov', '--ur'} & set(sys.argv), 'ikonen saknas: python3 intro/bygg.py'
fil('nalle-flow/intro/src/lib.rs',
    fore('pub fn plats(namn: &str) -> Plats { match namn {', f'/// Kapstaden (132): Taffelberget, längst ner i Afrika (avsnitt/132-bussen-till-kapstaden/intro/bygg.py)\npub const KAPSTADEN: Plats = Plats {{ namn: "Kapstaden", ikon: include_bytes!("../media/taffelberget.png"), ikon_hb: {h}. / {b}., karta: [0.535, 0.775], skugga: None }};\n'),
    fore('"paris" => PARIS,', '"kapstaden" => KAPSTADEN, '))
# ankarna i fikan är början på varje val, så att de håller också när fler städer har lagts in före
fil('nalle-flow/fika/src/main.rs',
    efter('mod tokyo;\n', 'mod kapstaden;\n'),
    efter('enum Liv { ', 'Knapr, Blommar, Solar, '),
    ('let tokyo = plats == "tokyo";', 'let tokyo = plats == "tokyo"; let kap = plats == "kapstaden";'),
    (' let is = ', ' let is = kap || '),
    ("let saker: &'static [Sak; 3] = if ", "let saker: &'static [Sak; 3] = if kap { &kapstaden::SAKER } else if "),
    ('let l = if ', 'let l = if kap { kapstaden::LANGD } else if '),
    ('let fakta = liv + match k.liv { ', 'let fakta = liv + match k.liv { Liv::Knapr => 1.0, Liv::Blommar => 0.7, Liv::Solar => kapstaden::FRAMME, '),
    ('slut += if ', 'slut += if kap /* 132 */ || '),
    ('let [_, _, val, bjorn] = if ', 'let [_, _, val, bjorn] = if kap { kresa_stopp::kapstaden_vag::stoppen() } else if '),
    ('let groda = if ', 'let groda = if kap { Some(kapstaden::klippis()) } else if '),
    ('        if is { if ', '        if is { if kap { f.prov.bg_fas = kresa_stopp::kapstaden::BG_FAS; } if '),
    ('f.prov.land = if ', 'f.prov.land = if kap { kresa_stopp::kapstaden::KAPSTADEN } else if '),
    ('if is { let (k, n) = (if ', 'if is { let (k, n) = (if kap { kresa_stopp::kapstaden_vag::FIKA } else if '),
    efter('            Liv::Tussar | Liv::Under => {}\n', '            Liv::Knapr => if u >= 0. { return Svgr::empty(); },   // därefter ritar kapstaden::knapr skorpan i två bitar\n            Liv::Blommar => s *= kapstaden::oppnar(u),\n            Liv::Solar => {}\n'),
    ('let namn = if std::ptr::eq(self.saker, ', 'let namn = if std::ptr::eq(self.saker, &kapstaden::SAKER) { "fika-kapstaden" } else if std::ptr::eq(self.saker, '),
    ('let extra = match k.liv { ', 'let extra = match k.liv { Liv::Blommar => kapstaden::krans(t, self.tid[i].liv, ctx), '),
    ('let ovan = match k.liv { ', 'let ovan = match k.liv { Liv::Knapr => kapstaden::knapr(t, self.tid[i].liv, ctx), Liv::Solar => kapstaden::solar(self.groda.as_ref(), t, self.tid[i].liv, ctx), '))
if '--prov' in sys.argv: print('alla ankare finns i', *[f.name for f in ut])
else: [f.write_text(s) for f, s in ut.items()]; print('skrev', *[str(f.relative_to(R)) for f in ut])
