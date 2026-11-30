// Igelkotten, den godkända berättelsen: potta → is → igloo → tittut.
t = sag(t - 0.6, 'n-vad-ritar-nu') - 0.5;
gissning(igelkott, 'hoppa', 'vinka', 1.7, MITT, NARA);
t = flytta(igelkott, t + 0.3, ...KOMPIS, 1.4);
igelkott.levande.push([t - 1.4, 'ga', t], [t + 0.1, 'vinka', t + 0.6 + D['n-hej-igelkotten']]);
t = sag(t + 0.5, 'n-hej-igelkotten');
const I_TIDER = { igelkott: igelkott.svar };

// En koja att gömma sig bakom. Kritan väntar i bild och nickar på begäran.
{ const a = t + 0.3; kamTill(a, 520, 650, 1.55, 0.8);
  kanner(a, a + 2.5, 'tanker', 'lyssnar');
  t = sag(a + 0.5, 'n-vill-bygga') + 0.3;
  kanner(t, t + D['n-gomma-sig'] + 0.5, 'nyfiken', 'lutaH');
  t = sag(t, 'n-gomma-sig') + 0.3;
  kamTill(t, 960, 540, 1, 0.8); KVISA.push(t + 0.2);
  t = sag(t + 0.5, 'n-rita-koja') + 0.3; kSvar(t, 'hopp');
  kanner(t, t + 1 + D['n-vad-sa-du'], 'nyfiken', 'lutaH');
  t = sag(t + 0.6, 'n-vad-sa-du') + 0.3;
  t = sag(t, 'n-maste-i'); igelkott.levande.push([t, 'nicka']);
  t = sag(t + 1.0, 'n-kan-du-kritan') + 0.4; kSvar(t, 'ja'); }

// En potta! Samma röda potta som i bildbanken; ingen djurröst.
{ let a = ritaOchGissa(potta, RITA); I_TIDER.potta = potta.svar;
  potta.levande.push([potta.svar + 0.4, 'vicka', potta.svar + 2.1]);
  a = sag(a + 0.3, 'p-en-potta'); a = eTon(a + 0.2, 'x-undrar', 'x-nej');
  a = narbild(a + 0.1, { ansikte: 'forvanad', sek: 1.3 });
  KVISA.push([a - 0.4, a + D['n-busiga'] + 0.7]); kSvar(a + 0.2, 'busig');
  kanner(a, a + D['n-busiga'] + 0.3, 'skrattar');
  a = sag(a, 'n-busiga') + 0.3; a = sag(a, 'n-ingen-koja') + 0.3;
  a = sag(a, 'p-potta-inte') + 0.3;
  const b = flytta(potta, a, 2380, RITA[1], RITA[2], 2.4);
  igelkott.levande.push([a, 'vinka', b]); sag(a + 0.5, 'p-hej-da-pottan'); t = b + 0.2; }

// Tre isklossar. Närbilden visar att det är byggmaterial, och tassen närmar sig försiktigt.
t = sag(t + 0.2, 'p-engang'); t = sag(t + 0.3, 'n-nagot-pa-i') - 0.2;
gissning(is, 'vicka', 'gunga', 1.1);
I_TIDER.is = is.svar;
t = flytta(is, t + 0.3, 1060, 730, 0.84, 1.0);
{ const a = t + 0.2;
  flytta(igelkott, a, 550, KOMPIS[1], KOMPIS[2], 1.2);
  igelkott.levande.push([a, 'ga', a + 1.2]);
  kamTill(a + 0.3, 850, 720, 1.4, 0.9);
  kanner(a + 1.2, a + 2.6, 'nyfiken', 'pekar');
  I_TIDER.tass = a + 1.7;
  t = sag(a + 1.9, 'n-isen-kall') + 0.3;
  kanner(t, t + D['n-bygga-av-is'] + 0.4, 'tanker', 'lyssnar');
  t = sag(t, 'n-bygga-av-is') + 0.4;
  kamTill(t, 960, 540, 1, 0.8);
  const b = flytta(igelkott, t, ...KOMPIS, 1.2);
  igelkott.levande.push([t, 'ga', b]); t = b; }

// Igloon ritas stor. Isklossarna försvinner bakom huset när bilden fylls i.
KVISA.push(t + 0.2); t = sag(t + 0.4, 'n-rita-av-is') + 0.2; kSvar(t, 'ja');
gissning(igloo, 'vicka', 'gunga', 1.2, [1250, 590, 1.2], [1250, 590, 1.4]);
I_TIDER.igloo = igloo.svar;
const IS_BYGGE = igloo.svar + 0.5;
flytta(is, IS_BYGGE, 1250, 730, 0.84, 1.4);
const IGLOO_STAR = [1250, 590, 1.4];
t = flytta(igloo, t + 0.2, ...IGLOO_STAR, 0.8);
t = sag(t + 0.3, 'n-hus-av-is') + 0.3;
t = sag(t, 'n-varsagod') + 0.3;
t = sag(t, 'n-saga-tack') + 0.7; t = sag(t, 'n-tack') + 0.3;
igelkott.levande.push([t, 'nicka']);

// Riggad figur bakom hela igloon, aldrig ett avklippt ansikte i öppningen.
const GOMMER = t + 0.6;
const GOMD = flytta(igelkott, GOMMER, 1270, KOMPIS[1], KOMPIS[2], 3.0);
igelkott.levande.push([GOMMER, 'ga', GOMD]);
t = sag(GOMMER + 0.5, 'n-gommer-sig');
t = sag(Math.max(t + 0.3, GOMD + 0.5), 'n-var-ar-bakom');
const KIKA = t + 4.0;
// En långsam kamerarörelse håller liv i frågepausen utan att avslöja svaret.
kamTill(GOMD - 0.3, 1080, 640, 1.12, 3.8);
kamTill(KIKA - 0.3, 960, 540, 1, 1.5);
const FRAMME = flytta(igelkott, KIKA, 570, KOMPIS[1], KOMPIS[2], 1.5);
igelkott.levande.push([KIKA, 'ga', FRAMME], [FRAMME, 'vinka', FRAMME + D['n-tittut'] + 1]);
t = sag(FRAMME + 0.4, 'n-tittut') + 0.5;
I_TIDER.gomd = GOMD; I_TIDER.kika = FRAMME;
const TITTUT_GOMD = [GOMD, KIKA];
t = flytta(igelkott, t, ...KOMPIS, 1.1) + 0.3;
