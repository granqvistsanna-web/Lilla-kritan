#!/usr/bin/env python3
"""Engångsskript (135): lägger in Roms rader i de fyra delade Rustfilerna, bredvid Tokyos. Körs när byggena är släppta och bilderna finns: python3 koppla-in.py [--prov], och --ur tar ut raderna igen om bygget stannar på 135 (--ur --prov provar bara).
Lägger bara till, läser filerna precis före, gör ingenting om raderna redan finns, och skriver inget alls om något ankare saknas. Ta bort när 135 bygger."""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2] / 'produktion/kritans-resa'; ut = {}
def bort(s, gammal, ny, namn):
    """tar bara bort det 135 lade till, även när en annan stad har skrivit på samma rad (som 130)"""
    if s.count(ny) == 1: return s.replace(ny, gammal)
    i = next((i for i, (a, b) in enumerate(zip(gammal, ny)) if a != b), len(gammal)); kvar = gammal[i:]; nytt = ny[i:len(ny) - len(kvar)]
    assert ny == gammal[:i] + nytt + kvar, (namn, ny[:90])
    k = next((k for k in range(len(kvar) + 1) if s.count(nytt + kvar[:k]) == 1), None); assert k is not None, (namn, s.count(nytt), nytt[:90])
    return s.replace(nytt + kvar[:k], kvar[:k])
def ur(s, par, namn):
    for gammal, ny in reversed(par): s = bort(s, gammal, ny, namn)
    assert not re.search(r'\brom\b|\brom_|\bRom\b|\bROM\b', s), (namn, 'rader kvar'); return s
def fil(namn, inne, *par):          # inne: texten som visar att 135 redan ligger i filen
    f = R / namn; s = f.read_text()
    if '--ur' in sys.argv:
        if inne in s: ut[f] = ur(s, par, namn)
        else: print('inte inne:', namn)
        return
    if inne in s: print('redan inne:', namn); return
    for gammal, ny in par: assert s.count(gammal) == 1, (namn, s.count(gammal), gammal[:90]); s = s.replace(gammal, ny)
    assert ur(s, par, namn) == f.read_text(), (namn, 'fram och tillbaka blir inte samma fil'); ut[f] = s
if not {'--prov', '--ur'} & set(sys.argv): assert (R / 'stopp/media-c/rom.jpg').exists() and not (R / 'stopp/media-c/rom.jpg').is_symlink(), 'först: python3 klipp-rom.py'
efter = lambda a, b: (a, a + b); fore = lambda a, b: (a, b + a)
T = '        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_'
fil('stopp/src/lib.rs', 'pub mod rom;',
    efter('pub mod slut_tokyo;\n', 'pub mod rom;\npub mod rom_matt;\npub mod rom_rader;\npub mod rom_vag;\npub mod slut_rom;\n'),
    efter('    Tokyo(tokyo::Djur),\n', '    /// 135: svalan, fontänen, hägern eller Colosseum (src/rom.rs)\n    Rom(rom::Djur),\n'),
    efter('        let t = if let Handling::Tokyo(d) = stopp.handling { tokyo::tider(d, &stopp) } else { t };\n', '        let t = if let Handling::Rom(d) = stopp.handling { rom::tider(d, &stopp) } else { t };\n'),
    efter('        if let Handling::Tokyo(_) = stopp.handling { prov.land = tokyo::TOKYO; prov.bg_fas = tokyo::BG_FAS; }\n', '        if let Handling::Rom(_) = stopp.handling { prov.land = rom::ROM; prov.bg_fas = rom::BG_FAS; }\n'),
    efter('            Handling::Tokyo(_) => {}   // src/tokyo.rs\n', '            Handling::Rom(_) => {}   // src/rom.rs\n'),
    efter(T + 'landskap(d, t, s, ctx); }\n', '        if let Handling::Rom(d) = self.stopp.handling { return self.ro_landskap(d, t, s, ctx); }\n'),
    efter(T + 'px(d, t, p); }\n', '        if let Handling::Rom(d) = self.stopp.handling { return self.ro_px(d, t, p); }\n'),
    efter('        let (c, z) = if let Handling::Tokyo(d) = self.stopp.handling { self.to_kamera(d, t) } else { (c, z) };\n', '        let (c, z) = if let Handling::Rom(d) = self.stopp.handling { self.ro_kamera(d, t) } else { (c, z) };\n'),
    efter('        if let Handling::Tokyo(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n', '        if let Handling::Rom(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n'))
fil('stopp/src/main.rs', 'rom_vag::', fore('    // 129, src/tokyo_vag.rs\n', """    // 135, src/rom_vag.rs
    if let Some(i) = ["svalan", "fontanen", "hagern", "colosseum"].iter().position(|n| *n == val) { return kor(&kresa_stopp::rom_vag::Rom::new(i)); }
    if val == "vagen-in-rom" { return kor(&kresa_stopp::rom_vag::VagenInRom::new()); }
    if val == "slut-rom" { let f = kresa_stopp::slut_rom::SlutRom::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
"""))
from PIL import Image
try: b, h = Image.open(R / 'nalle-flow/intro/media/colosseum.png').size
except FileNotFoundError: b, h = 900, 0; assert {'--prov', '--ur'} & set(sys.argv), 'ikonen saknas: python3 intro/bygg.py'
fil('nalle-flow/intro/src/lib.rs', 'pub const ROM: Plats',
    fore('pub fn plats(namn: &str) -> Plats { match namn {', f'/// Rom (135): Colosseum, i Italien (avsnitt/135-bussen-till-rom/intro/bygg.py)\npub const ROM: Plats = Plats {{ namn: "Rom", ikon: include_bytes!("../media/colosseum.png"), ikon_hb: {h}. / {b}., karta: [0.509, 0.398], skugga: None }};\n'),
    ('punkt(if ["Paris",', 'punkt(if plats.namn == "Rom" { HEMMA_OST } else if ["Paris",'),          # Rom ligger för nära både HEMMA och HEMMA_SYD: bussen börjar i Asien
    fore('"paris" => PARIS,', '"rom" => ROM, '))
# ankarna i fikan är början på varje val, så att de håller också när fler städer har lagts in före
fil('nalle-flow/fika/src/main.rs', 'mod rom;',
    efter('mod tokyo;\n', 'mod rom;\n'),
    efter('enum Liv { ', 'Rinner, Bo, '),
    ('let tokyo = plats == "tokyo";', 'let tokyo = plats == "tokyo"; let rom = plats == "rom";'),
    (' let is = ', ' let is = rom || '),
    ("let saker: &'static [Sak; 3] = if ", "let saker: &'static [Sak; 3] = if rom { &rom::SAKER } else if "),
    ('let l = if ', 'let l = if rom { rom::LANGD } else if '),
    ('let fakta = liv + match k.liv { ', 'let fakta = liv + match k.liv { Liv::Rinner => rom::LANDAT + 0.2, Liv::Bo => rom::FRAMME + 0.3, '),
    ('slut += if ', 'slut += if rom || '),
    ('let [_, _, val, bjorn] = if ', 'let [_, _, val, bjorn] = if rom { kresa_stopp::rom_vag::stoppen() } else if '),
    ('let groda = if ', 'let groda = if rom { Some(rom::svalan()) } else if '),
    ('        if is { if ', '        if is { if rom { f.prov.bg_fas = kresa_stopp::rom::BG_FAS; } if '),
    ('f.prov.land = if ', 'f.prov.land = if rom { kresa_stopp::rom::ROM } else if '),
    ('if is { let (k, n) = (if ', 'if is { let (k, n) = (if rom { kresa_stopp::rom_vag::FIKA } else if '),
    efter('            Liv::Tussar | Liv::Under => {}\n', '            Liv::Rinner | Liv::Bo => {}   // rom::rinner och rom::landar\n'),
    ('let namn = if std::ptr::eq(self.saker, ', 'let namn = if std::ptr::eq(self.saker, &rom::SAKER) { "fika-rom" } else if std::ptr::eq(self.saker, '),
    ('let ovan = match k.liv { ', 'let ovan = match k.liv { Liv::Rinner => rom::rinner(t, self.tid[i].liv), Liv::Bo => rom::landar(self.groda.as_ref(), t, self.tid[i].liv, ctx), '))
if '--prov' in sys.argv: print('alla ankare finns i', *[f.name for f in ut])
else: [f.write_text(s) for f, s in ut.items()]; print('skrev', *[str(f.relative_to(R)) for f in ut])
