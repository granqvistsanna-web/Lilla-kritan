#!/usr/bin/env python3
"""Engångsskript (136): lägger in Oslos rader i de fyra delade Rustfilerna, bredvid Kapstadens. Körs när byggena är släppta och bilderna finns: python3 koppla-in.py [--prov], och --ur tar ut raderna igen om bygget stannar på 136 (--ur --prov provar bara).
Lägger bara till, läser filerna precis före, gör ingenting om raderna redan finns, och skriver inget alls om något ankare saknas. Ta bort när 136 bygger."""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2] / 'produktion/kritans-resa'; ut = {}
def bort(s, gammal, ny, namn):
    """tar bara bort det 136 lade till, även när en annan stad har skrivit på samma rad (som 134, 135 och 137)"""
    if s.count(ny) == 1: return s.replace(ny, gammal)
    i = next((i for i, (a, b) in enumerate(zip(gammal, ny)) if a != b), len(gammal)); kvar = gammal[i:]; nytt = ny[i:len(ny) - len(kvar)]
    assert ny == gammal[:i] + nytt + kvar, (namn, ny[:90])
    k = next((k for k in range(len(kvar) + 1) if s.count(nytt + kvar[:k]) == 1), None); assert k is not None, (namn, s.count(nytt), nytt[:90])
    return s.replace(nytt + kvar[:k], kvar[:k])
def ur(s, par, namn):
    for gammal, ny in reversed(par): s = bort(s, gammal, ny, namn)
    assert not re.search(r'[Oo]slo', s.replace('"London", "Oslo"', '')), (namn, 'rader kvar'); return s
def fil(namn, *par):
    f = R / namn; s = f.read_text()
    if '--ur' in sys.argv:
        if 'oslo' in s: ut[f] = ur(s, par, namn)
        else: print('inte inne:', namn)
        return
    if 'oslo' in s: print('redan inne:', namn); return
    for gammal, ny in par: assert s.count(gammal) == 1, (namn, s.count(gammal), gammal[:90]); s = s.replace(gammal, ny)
    assert ur(s, par, namn) == f.read_text(), (namn, 'fram och tillbaka blir inte samma fil'); ut[f] = s
if not {'--prov', '--ur'} & set(sys.argv): assert (R / 'stopp/media-c/oslo.jpg').exists(), 'först, när byggena är släppta: python3 klipp-oslo.py'
efter = lambda a, b: (a, a + b); fore = lambda a, b: (a, b + a)
T = '        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_'
fil('stopp/src/lib.rs',
    efter('pub mod slut_tokyo;\n', 'pub mod oslo;\npub mod oslo_matt;\npub mod oslo_rader;\npub mod oslo_vag;\npub mod slut_oslo;\n'),
    efter('    Tokyo(tokyo::Djur),\n', '    /// 136: domherren, skeppet, rådjuret eller hoppbacken (src/oslo.rs)\n    Oslo(oslo::Djur),\n'),
    efter('        let t = if let Handling::Tokyo(d) = stopp.handling { tokyo::tider(d, &stopp) } else { t };\n', '        let t = if let Handling::Oslo(d) = stopp.handling { oslo::tider(d, &stopp) } else { t };\n'),
    efter('        if let Handling::Tokyo(_) = stopp.handling { prov.land = tokyo::TOKYO; prov.bg_fas = tokyo::BG_FAS; }\n', '        if let Handling::Oslo(_) = stopp.handling { prov.land = oslo::OSLO; prov.bg_fas = oslo::BG_FAS; }\n'),
    efter('            Handling::Tokyo(_) => {}   // src/tokyo.rs\n', '            Handling::Oslo(_) => {}   // src/oslo.rs\n'),
    efter(T + 'landskap(d, t, s, ctx); }\n', '        if let Handling::Oslo(d) = self.stopp.handling { return self.os_landskap(d, t, s, ctx); }\n'),
    efter(T + 'px(d, t, p); }\n', '        if let Handling::Oslo(d) = self.stopp.handling { return self.os_px(d, t, p); }\n'),
    efter('        let (c, z) = if let Handling::Tokyo(d) = self.stopp.handling { self.to_kamera(d, t) } else { (c, z) };\n', '        let (c, z) = if let Handling::Oslo(d) = self.stopp.handling { self.os_kamera(d, t) } else { (c, z) };\n'),
    efter('        if let Handling::Tokyo(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n', '        if let Handling::Oslo(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n'))
fil('stopp/src/main.rs', fore('    // 129, src/tokyo_vag.rs\n', """    // 136, src/oslo_vag.rs
    if let Some(i) = ["domherren", "skeppet", "radjuret", "hoppbacken"].iter().position(|n| *n == val) { return kor(&kresa_stopp::oslo_vag::Oslo::new(i)); }
    if val == "vagen-in-oslo" { return kor(&kresa_stopp::oslo_vag::VagenInOslo::new()); }
    if val == "slut-oslo" { let f = kresa_stopp::slut_oslo::SlutOslo::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
"""))
from PIL import Image
try: b, h = Image.open(R / 'nalle-flow/intro/media/hoppbacken.png').size
except FileNotFoundError: b, h = 900, 0; assert {'--prov', '--ur'} & set(sys.argv), 'ikonen saknas: python3 intro/bygg.py'
fil('nalle-flow/intro/src/lib.rs',
    fore('pub fn plats(namn: &str) -> Plats { match namn {', f'/// Oslo (136): hoppbacken, i södra Norge, strax till vänster om Stockholm (avsnitt/136-bussen-till-oslo/intro/bygg.py)\npub const OSLO: Plats = Plats {{ namn: "Oslo", ikon: include_bytes!("../media/hoppbacken.png"), ikon_hb: {h}. / {b}., karta: [0.4985, 0.281], skugga: None }};\n'),
    fore('"paris" => PARIS,', '"oslo" => OSLO, '))
# ankarna i fikan är början på varje val, så att de håller också när fler städer har lagts in före
fil('nalle-flow/fika/src/main.rs',
    efter('mod tokyo;\n', 'mod oslo;\n'),
    efter('enum Liv { ', 'Hjarta, Dras, Bord, '),
    ('let tokyo = plats == "tokyo";', 'let tokyo = plats == "tokyo"; let oslo = plats == "oslo";'),
    (' let is = ', ' let is = oslo || '),
    ("let saker: &'static [Sak; 3] = if ", "let saker: &'static [Sak; 3] = if oslo { &oslo::SAKER } else if "),
    ('let l = if ', 'let l = if oslo { oslo::LANGD } else if '),
    ('let fakta = liv + match k.liv { ', 'let fakta = liv + match k.liv { Liv::Hjarta => 0.8, Liv::Dras => oslo::FALLIT, Liv::Bord => oslo::FRAMME, '),
    ('slut += if ', 'slut += if oslo /* 136 */ || '),
    ('let [_, _, val, bjorn] = if ', 'let [_, _, val, bjorn] = if oslo { kresa_stopp::oslo_vag::stoppen() } else if '),
    ('let groda = if ', 'let groda = if oslo { Some(oslo::fageln()) } else if '),
    ('        if is { if ', '        if is { if oslo { f.prov.bg_fas = kresa_stopp::oslo::BG_FAS; } if '),
    ('f.prov.land = if ', 'f.prov.land = if oslo { kresa_stopp::oslo::OSLO } else if '),
    ('if is { let (k, n) = (if ', 'if is { let (k, n) = (if oslo { kresa_stopp::oslo_vag::FIKA } else if '),
    efter('            Liv::Tussar | Liv::Under => {}\n', '            Liv::Hjarta => if u >= 0. { return Svgr::empty(); },   // därefter ritar oslo::hjarta våfflan i två bitar\n            Liv::Dras => skev = oslo::vaj(u),\n            Liv::Bord => {}\n'),
    ('Liv::Smultron => h - 10., ', 'Liv::Smultron => h - 10., Liv::Dras => h - 12., '),
    ('let namn = if std::ptr::eq(self.saker, ', 'let namn = if std::ptr::eq(self.saker, &oslo::SAKER) { "fika-oslo" } else if std::ptr::eq(self.saker, '),
    ('let ovan = match k.liv { ', 'let ovan = match k.liv { Liv::Hjarta => oslo::hjarta(t, self.tid[i].liv, ctx), Liv::Dras => oslo::dras(t, self.tid[i].liv), Liv::Bord => oslo::ater(self.groda.as_ref(), t, self.tid[i].liv, ctx), '))
fil('nalle-flow/ljud/bygg-gard.py',
    fore("SPR=os.environ.get('EN')", """if os.environ.get('AVSNITT')=='oslo':      # 136 ur bygg-oslo.py, som 124
    q={'__name__':'oslo'}; exec(open('ljud/bygg-oslo.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['domherren','skeppet','radjuret','fika','hoppbacken','slut']; J={d:q['STOPP'][d] for d in DELAR}
"""),
    ("if os.environ['AVSNITT'] in (", "if os.environ['AVSNITT'] in ('oslo',"))
if '--prov' in sys.argv: print('alla ankare finns i', *[f.name for f in ut])
else: [f.write_text(s) for f, s in ut.items()]; print('skrev', *[str(f.relative_to(R)) for f in ut])
