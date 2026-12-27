"""lägger in Brasilia i de delade filerna (stopp/lib.rs, main.rs, fika/main.rs, intro/lib.rs). Kör: python3 koppla-in.py stopp|fika|intro|alla [ut] [torr]. ut tar bort Brasilia igen"""
import sys
R='/Users/sannagranqvist/Documents/Lilla-kritan/produktion/kritans-resa/'
def in_(s,par,p):
    for a,b in par:
        assert s.count(a)==1,(p,s.count(a),a[:100]); s=s.replace(a,b)
    return s
def ut_(s,par,p):
    """tar bara bort det 131 lade till, även om någon annan har ändrat raden bredvid"""
    for a,b in reversed(par):
        if b.startswith(a): b,a=b[len(a):],''
        elif b.endswith(a): b,a=b[:-len(a)],''
        assert s.count(b)==1,(p,s.count(b),b[:100]); s=s.replace(b,a)
    return s
def fore(a,b): return (a,b+a)
def efter(a,b): return (a,a+b)
STOPP=[('stopp/src/lib.rs',[
  efter('pub mod slut_tokyo;\n','pub mod brasilia;\npub mod brasilia_matt;\npub mod brasilia_rader;\npub mod brasilia_vag;\npub mod slut_brasilia;\n'),
  efter('    Tokyo(tokyo::Djur),\n','    /// 131: tukanen, katedralen, bron eller kapybaran (src/brasilia.rs)\n    Brasilia(brasilia::Djur),\n'),
  efter('        let t = if let Handling::Tokyo(d) = stopp.handling { tokyo::tider(d, &stopp) } else { t };\n','        let t = if let Handling::Brasilia(d) = stopp.handling { brasilia::tider(d, &stopp) } else { t };\n'),
  efter('        if let Handling::Tokyo(_) = stopp.handling { prov.land = tokyo::TOKYO; prov.bg_fas = tokyo::BG_FAS; }\n','        if let Handling::Brasilia(_) = stopp.handling { prov.land = brasilia::BRASILIA; prov.bg_fas = brasilia::BG_FAS; }\n'),
  efter('            Handling::Tokyo(_) => {}   // src/tokyo.rs\n','            Handling::Brasilia(_) => {}   // src/brasilia.rs\n'),
  efter('        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_landskap(d, t, s, ctx); }\n','        if let Handling::Brasilia(d) = self.stopp.handling { return self.br_landskap(d, t, s, ctx); }\n'),
  efter('        if let Handling::Tokyo(d) = self.stopp.handling { return self.to_px(d, t, p); }\n','        if let Handling::Brasilia(d) = self.stopp.handling { return self.br_px(d, t, p); }\n'),
  efter('        let (c, z) = if let Handling::Tokyo(d) = self.stopp.handling { self.to_kamera(d, t) } else { (c, z) };\n','        let (c, z) = if let Handling::Brasilia(d) = self.stopp.handling { self.br_kamera(d, t) } else { (c, z) };\n'),
  efter('        if let Handling::Tokyo(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n','        if let Handling::Brasilia(_) = self.stopp.handling { return AudioMap::from(vec![]); }\n')]),
 ('stopp/src/main.rs',[fore('    // 129, src/tokyo_vag.rs\n','''    // 131, src/brasilia_vag.rs
    if let Some(i) = ["tukanen", "katedralen", "trebagsbron", "kapybaran"].iter().position(|n| *n == val) { return kor(&kresa_stopp::brasilia_vag::Brasilia::new(i)); }
    if val == "vagen-in-brasilia" { return kor(&kresa_stopp::brasilia_vag::VagenInBrasilia::new()); }
    if val == "slut-brasilia" { let f = kresa_stopp::slut_brasilia::SlutBrasilia::new(); if let Ok(m) = std::env::var("TIDER") { f.skriv(&m); } return kor(&f); }
''')])]
FIKA=[('nalle-flow/fika/src/main.rs',[
  efter('mod tokyo;\n','mod brasilia;\n'),(' }\npub struct Sak {',', Ostbrod, Mango, Bagar }\npub struct Sak {'),
  ('let is = wash || ','let bra = plats == "brasilia"; let is = bra || wash || '),
  ('= if wash { &washington::SAKER }','= if bra { &brasilia::SAKER } else if wash { &washington::SAKER }'),('= if wash { washington::LANGD }','= if bra { brasilia::LANGD } else if wash { washington::LANGD }'),
  ('Liv::Svanbo => kopenhamn::FRAMME, ','Liv::Svanbo => kopenhamn::FRAMME, Liv::Bagar => brasilia::FRAMME, '),
  ('sth || be { 1.7 }','sth || be || bra { 1.7 }'),
  ('= if wash { kresa_stopp::washington_vag::stoppen() }','= if bra { kresa_stopp::brasilia_vag::stoppen() } else if wash { kresa_stopp::washington_vag::stoppen() }'),
  ('if is { if wash { f.prov.bg_fas','if is { if bra { f.prov.bg_fas = kresa_stopp::brasilia::BG_FAS; } if wash { f.prov.bg_fas'),
  ('f.prov.land = if wash {','f.prov.land = if bra { kresa_stopp::brasilia::BRASILIA } else if wash {'),
  ('(if wash { kresa_stopp::washington_vag::FIKA }','(if bra { kresa_stopp::brasilia_vag::FIKA } else if wash { kresa_stopp::washington_vag::FIKA }'),
  efter('            Liv::Sylt | Liv::Sparvar => {}\n','            Liv::Mango => vrid = brasilia::gunga(u),\n            Liv::Ostbrod | Liv::Bagar => {}\n'),
  ('match k.liv { Liv::Gungar => 0.955 * h,','match k.liv { Liv::Mango => 0.05 * h, Liv::Gungar => 0.955 * h,'),
  ('let namn = if std::ptr::eq(self.saker, &washington::SAKER)','let namn = if std::ptr::eq(self.saker, &brasilia::SAKER) { "fika-brasilia" } else if std::ptr::eq(self.saker, &washington::SAKER)'),
  ('let ovan = match k.liv { ','let ovan = match k.liv { Liv::Ostbrod => brasilia::anga(t, self.tid[i].liv), Liv::Bagar => brasilia::bagar(t, self.tid[i].liv), ')])]
INTRO=[('nalle-flow/intro/src/lib.rs',[fore('const HEMMA_SYD: [f32; 2]','''/// Brasilia (131): katedralen med de vita bågarna, mitt i Brasilien (avsnitt/131-bussen-till-brasilia/intro/bygg.py)
pub const BRASILIA: Plats = Plats { namn: "Brasilia", ikon: include_bytes!("../media/katedral.png"), ikon_hb: KATEDRAL_HB, karta: [0.3375, 0.70], skugga: None };
const KATEDRAL_HB: f32 = 900. / 928.;
'''),('"berlin" => BERLIN,','"berlin" => BERLIN, "brasilia" => BRASILIA,')])]
v=sys.argv[1]; torr='torr' in sys.argv; ut='ut' in sys.argv; nya={}
for n,l in (('stopp',STOPP),('fika',FIKA),('intro',INTRO)):
    if v not in (n,'alla'): continue
    for p,par in l:
        s=open(R+p).read(); inne='brasilia' in s.lower()
        if inne!=ut: print('redan',p); continue
        t=(ut_ if ut else in_)(s,par,p)
        assert (in_ if ut else ut_)(t,par,p)==s,('fram och tillbaka blir inte samma fil',p)
        nya[p]=t; print('ok',p)
if not torr:   # allt eller inget: skrivs först när alla filer har gått igenom
    for p,t in nya.items(): open(R+p,'w').write(t)
