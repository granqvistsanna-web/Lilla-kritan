#!/usr/bin/env python3
"""Engångsskript (130): lägger in Washingtons rader i de fyra delade Rustfilerna, bredvid Tokyos. Körs när byggena är släppta och bilderna finns: python3 koppla-in.py [--prov], och --ur tar ut raderna igen om bygget stannar på 130 (--ur --prov provar bara).
Lägger bara till, läser filerna precis före, gör ingenting om raderna redan finns, och skriver inget alls om något ankare saknas. Ta bort när 130 bygger."""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2] / 'produktion/kritans-resa'; ut = {}
def bort(s, gammal, ny, namn):
    """tar bara bort det 130 lade till, även när 131 har skrivit på samma rad"""
    if s.count(ny) == 1: return s.replace(ny, gammal)
    i = next((i for i, (a, b) in enumerate(zip(gammal, ny)) if a != b), len(gammal)); kvar = gammal[i:]; nytt = ny[i:len(ny) - len(kvar)]
    assert ny == gammal[:i] + nytt + kvar, (namn, ny[:90])
    k = next((k for k in range(len(kvar) + 1) if s.count(nytt + kvar[:k]) == 1), None); assert k is not None, (namn, s.count(nytt), nytt[:90])
    return s.replace(nytt + kvar[:k], kvar[:k])
def fil(namn, *par):
    f = R / namn; s = f.read_text()
    if '--ur' in sys.argv:
        for gammal, ny in reversed(par): s = bort(s, gammal, ny, namn)
        assert not re.search(r'washington|Washington|\bwash\b', s), namn; ut[f] = s; return
    if 'washington' in s: print('redan inne:', namn); return
    for gammal, ny in par: assert s.count(gammal) == 1, (namn, s.count(gammal), gammal[:90]); s = s.replace(gammal, ny)
    ut[f] = s
if '--prov' not in sys.argv: assert (R / 'stopp/media-b/washington.jpg').exists(), 'först, när byggena är släppta: python3 klipp-washington.py --media'
efter = lambda a, b: (a, a + b); fore = lambda a, b: (a, b + a)
T = '        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_'
fil('stopp/src/lib.rs',
    efter('pub mod slut_tokyo;\n', 'pub mod washington;\npub mod washington_matt;\npub mod washington_rader;\npub mod washington_vag;\npub mod slut_washington;\n'),
    efter('    Tokyo(tokyo::Djur),\n', '    /// 130: tvättbjörnen, Vita huset, gåsen eller tornet (src/washington.rs)\n    Washington(washington::Djur),\n'),
    efter('        let t = if let Handling::Tokyo(d) = stopp.handling { tokyo::tider(d, &stopp) } else { t };\n', '        let t = if let Handling::Washington(d) = stopp.handling { washington::tider(d, &stopp) } else { t };\n'),
    efter('        if let Handling::Tokyo(_) = stopp.handling { prov.land = tokyo::TOKYO; prov.bg_fas = tokyo::BG_FAS; }\n', '        if let Handling::Washington(_) = stopp.handling { prov.land = washington::WASHINGTON; prov.bg_fas = washington::BG_FAS; }\n'),
    efter('            Handling::Tokyo(_) => {}   // src/tokyo.rs\n', '            Handling::Washington(_) => {}   // src/washington.rs\n'),
    efter(T + 'landskap(d, t, s, ctx); }\n', '        if let Handling::Washington(d) = self.stopp.handling { return self.wa_landskap(d, t, s, ctx); }\n'),
    efter(T + 'px(d, t, p); }\n', '        if let Handling::Washington(d) = self.stopp.handling { return self.wa_px(d, t, p); }\n'),
    efter('        let (c, z) = if let Handling::Tokyo(d) = self.stopp.handling { self.to_kamera(d, t) } else { (c, z) };\n', '        let (c, z) = if let Handling::Washington(d) = self.stopp.handling { self.wa_kamera(d, t) } else { (c, z) };\n'),
    efter('        if let Handling::Tokyo(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n', '        if let Handling::Washington(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n'))
fil('stopp/src/main.rs', fore('    // 129, src/tokyo_vag.rs\n', '''    // 130, src/washington_vag.rs
    if let Some(i) = ["tvattbjornen", "vitahuset", "gasen", "washingtontornet"].iter().position(|n| *n == val) { return kor(&kresa_stopp::washington_vag::Washington::new(i)); }
    if val == "vagen-in-washington" { return kor(&kresa_stopp::washington_vag::VagenInWashington::new()); }
    if val == "slut-washington" { let f = kresa_stopp::slut_washington::SlutWashington::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
'''))
from PIL import Image
try: b, h = Image.open(R / 'nalle-flow/intro/media/vita-huset.png').size
except FileNotFoundError: b, h = 900, 0; assert '--prov' in sys.argv, 'ikonen saknas: python3 intro/bygg.py'
fil('nalle-flow/intro/src/lib.rs',
    fore('pub fn plats(namn: &str) -> Plats { match namn {', f'/// Washington (130): Vita huset, på Nordamerikas östkust (avsnitt/130-bussen-till-washington/intro/bygg.py)\npub const WASHINGTON: Plats = Plats {{ namn: "Washington", ikon: include_bytes!("../media/vita-huset.png"), ikon_hb: {h}. / {b}., karta: [0.262, 0.42], skugga: None }};\n'),
    ('"paris" => PARIS,', '"washington" => WASHINGTON, "paris" => PARIS,'))
K = 'kresa_stopp::'
fil('nalle-flow/fika/src/main.rs',
    efter('mod tokyo;\n', 'mod washington;\n'),
    ('enum Liv { ', 'enum Liv { Sirap, Droppe, Hal, '),
    ('let is = be || ', 'let wash = plats == "washington"; let is = be || '),
    ('let is = be || ', 'let is = wash || be || '),
    ('if be { &berlin::SAKER }', 'if wash { &washington::SAKER } else if be { &berlin::SAKER }'),
    ('let l = if be { berlin::LANGD }', 'let l = if wash { washington::LANGD } else if be { berlin::LANGD }'),
    ('match k.liv { Liv::Vander => berlin::VANT,', 'match k.liv { Liv::Droppe => washington::FALLER + 0.5, Liv::Hal => washington::FRAMME, Liv::Vander => berlin::VANT,'),
    ('slut += if tokyo || ', 'slut += if wash || tokyo || '),
    ('if be { kresa_stopp::berlin_vag::stoppen() }', 'if wash { kresa_stopp::washington_vag::stoppen() } else if be { kresa_stopp::berlin_vag::stoppen() }'),
    ('let groda = if tokyo {', 'let groda = if wash { Some(washington::bjornen()) } else if tokyo {'),
    ('if is { if be { f.prov.bg_fas =', 'if is { if wash { f.prov.bg_fas = kresa_stopp::washington::BG_FAS; } if be { f.prov.bg_fas ='),
    ('f.prov.land = if be {', 'f.prov.land = if wash { kresa_stopp::washington::WASHINGTON } else if be {'),
    ('(if be { kresa_stopp::berlin_vag::FIKA }', '(if wash { kresa_stopp::washington_vag::FIKA } else if be { kresa_stopp::berlin_vag::FIKA }'),
    efter('            Liv::Tussar | Liv::Under => {}\n', '            Liv::Sirap | Liv::Droppe | Liv::Hal => {}\n'),
    ('let namn = if std::ptr::eq(self.saker, &berlin::SAKER)', 'let namn = if std::ptr::eq(self.saker, &washington::SAKER) { "fika-washington" } else if std::ptr::eq(self.saker, &berlin::SAKER)'),
    ('let ovan = match k.liv { ', 'let ovan = match k.liv { Liv::Sirap => fframes::svgr!(<g>{washington::sirap(t, self.tid[i].liv)}{washington::smor(t, self.tid[i].liv, ctx)}</g>), Liv::Droppe => washington::droppe(t, self.tid[i].liv), Liv::Hal => washington::halet(self.groda.as_ref(), t, self.tid[i].liv, ctx), '))
if '--prov' in sys.argv: print('alla ankare finns i', *[f.name for f in ut]); [(Path(d) / '-'.join(f.relative_to(R).parts)).write_text(s) for d in sys.argv[sys.argv.index('--prov') + 1:] for f, s in ut.items()]
else: [f.write_text(s) for f, s in ut.items()]; print('skrev', *[str(f.relative_to(R)) for f in ut])
