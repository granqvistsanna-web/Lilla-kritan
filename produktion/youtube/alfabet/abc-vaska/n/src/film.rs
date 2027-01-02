//! ABC väska N – Älgen ska sova borta, på den delade motorn (../motor, ../MOTORN-KLAR.md). Manuset: ../../abc-vaska-n/manus.md.
//! Fem slingor (N suger på nappen och somnar, näsduken som täcke, ficklampan och skuggan, noshörningen bakom locket, den långa nudeln), sovrummet och nattlampan.
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

// Greppet ligger i sakens kant, så att armen syns hela vägen från kroppen och bara klöven ligger på saken. Längre in tonas armen ut mitt på saken
// och ser ut att gå igenom den (Sanna 2026-12-29: "arm goes through item")
const NAPP: SakTal = sak("napp.png", 460., 351., (408., 219.), (398., 200.), 0.42, None, &[]);
const DUK: SakTal = sak("nasduk.png", 556., 560., (582., 327.), (550., 335.), 0.5, None, &[]);
const LAMPA: SakTal = sak("ficklampa.png", 640., 415., (520., 305.), (520., 305.), 0.48, None, &[]);
const NOSH: SakTal = sak("noshorning.png", 586., 700., (500., 655.), (500., 655.), 0.42, None, &[]);
const SKAL: SakTal = sak("nudlar.png", 696., 700., (585., 546.), (585., 546.), 0.44, None, &[]);

const SLAG: &[Slag] = &[
    slag("a1", Sidan, 8.4, &[(3.5, "Hej, älgen!"), (6.7, "Vart ska älgen?")]),
    slag("a2", Sidan, 5.0, &[(0.5, "Älgen ska sova borta!")]),
    slag("a3", Kort, 8.2, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven N!")]),
    slag("a4", Sidan, 5.0, &[(0.5, "Bara saker på N får följa med.")]),
    // 1 nappen: N somnar
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.6, &[(1.3, "Vad är det som smackar?")]),
    slag("1c", Sidan, 2.6, &[]),
    slag("1d", Sidan, 2.4, &[(0.4, "En napp!")]),
    slag("1x", Sidan, 4.2, &[(0.8, "Vem ska ha nappen?")]),
    slag("1y", Sidan, 6.8, &[(2.8, "Hoppsan! N somnade.")]),
    slag("1z", Sidan, 2.6, &[]),
    slag("1e", Sidan, 6.0, &[(0.5, "Börjar napp på N?")]),
    slag("1f", Sidan, 3.0, &[(0.2, "Ja! Napp börjar på N.")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.4, "Nu ligger nappen i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2 näsduken är ett täcke
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 4.2, &[(1.9, "Vem är det som gäspar?")]),
    slag("2x", Sidan, 13.4, &[(8.9, "Är det ett täcke?")]),
    slag("2d", Sidan, 2.6, &[(0.4, "Det är ju en näsduk!")]),
    slag("2e", Sidan, 5.2, &[(0.4, "Börjar näsduk på N?")]),
    slag("2f", Sidan, 3.2, &[(0.2, "Ja! Näsduk börjar också på N.")]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.8, &[(1.4, "Näsduken ligger i väskan.")]),
    slag("2i", Sidan, 2.6, &[]),
    // 3 ficklampan: skuggan vinkar tillbaka
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 3.2, &[(1.0, "Vad hämtar älgen nu?")]),
    slag("3c", Sidan, 2.4, &[]),
    slag("3x", Sidan, 10.4, &[(3.5, "Nämen! Vem är det?"), (6.9, "Det är älgens skugga!")]),
    slag("3d", Sidan, 2.4, &[(0.4, "En ficklampa!")]),
    slag("3e", Sidan, 6.2, &[(0.5, "Börjar ficklampa på N?")]),
    slag("3f", Sidan, 3.4, &[(0.3, "Nej. Ficklampa börjar på F.")]),
    slag("3g", Sidan, 5.6, &[(2.6, "Ficklampan får stanna hemma.")]),
    // 4 noshörningen tittar fram bakom locket
    slag("4q", Uppifran, 2.4, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 3.4, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 4.6, &[(2.0, "Vem är det som tittar fram?")]),
    slag("4x", Sidan, 9.4, &[]),
    slag("4d", Sidan, 2.4, &[(0.4, "En noshörning!")]),
    slag("4e", Sidan, 3.6, &[(0.4, "Noshörning börjar på N.")]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 4.0, &[(1.4, "Noshörningen ligger i väskan.")]),
    slag("4i", Sidan, 2.6, &[]),
    // 5 en enda lång nudel
    slag("5q", Uppifran, 4.4, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 4.1, &[(1.7, "Vad är det som slurpar?")]),
    slag("5x", Sidan, 9.2, &[(4.6, "Noshörningen vill också ha!")]),
    slag("5d", Sidan, 2.4, &[(0.4, "Nudlar!")]),
    slag("5e", Sidan, 3.6, &[(0.4, "Nudlar börjar på N.")]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.8, &[(1.4, "Nudlarna ligger i väskan.")]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska: noshörningen har tagit nappen, och ficklampan står kvar
    slag("f1", Uppifran, 9.6, &[(0.3, "Vad ligger i väskan?"), (2.4, "Napp."), (3.6, "Näsduk."), (4.8, "Noshörning."), (6.0, "Nudlar."), (7.6, "Alla börjar på N!")]),
    slag("f2", Sidan, 6.4, &[(3.0, "Titta! Den har nappen!")]),
    slag("f3", Sidan, 5.4, &[(0.6, "Nu går älgen i väg.")]),
    // sovrummet
    slag("g1", Sidan, 5.4, &[(4.0, "Framme!")]),
    slag("g2", Sidan, 6.2, &[(0.8, "Det är mörkt här."), (3.6, "Ficklampan är ju hemma.")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på N."), (3.4, "Hmm."), (5.1, "Vad blir det?")]),
    slag("g4", Sidan, 6.4, &[(0.7, "En nattlampa!"), (2.4, "Nattlampa börjar på N."), (4.8, "Tack, kritan!")]),
    slag("g5", Sidan, 7.4, &[(1.3, "Nudlar."), (3.2, "Och en noshörning!"), (5.6, "Napp.")]),
    slag("g6", Sidan, 8.4, &[(1.2, "Näsduk."), (3.0, "Nu är näsduken ett täcke!"), (6.0, "Sov gott, noshörningen.")]),
    slag("g7", Sidan, 10.4, &[(7.1, "Sov gott, älgen.")]),      // här klipps filmen i en mix
    slag("h1", Kort, 10.8, &[(0.3, "Bokstaven N."), (2.2, "Napp."), (3.4, "Näsduk."), (4.6, "Noshörning."), (5.8, "Nudlar."), (7.0, "Nattlampa."), (8.7, "Alla börjar på N!")]),
    slag("h2", Sidan, 7.0, &[(0.9, "Hej då, älgen!"), (2.9, "Hej då, N!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-n",
    vagg: "#DDDAF5", golv: "#F0EEFB", list: "#BDB8E3", skugga: "#2E2A66", farg: "#E86AA0", linje: "#C24A80",      // ljust indigo, en ljus ton av väskan
    toner: ["abc-n-recept-3/x-glad.m4a", "abc-n-recept-3/x-ja.m4a", "abc-n-recept-3/x-nej.m4a", "abc-n-recept-3/x-hejda.m4a"],
    huvud: [-175., -150., 38., 40.],
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [332.7, 59.4, 512.5, 291.1], plagg_under: true,
    ting: [
        Ting { bild: "napp", wh: [460., 351.], ord: "napp", tal: &NAPP, v: 0., ut: 1., hand: [896., 527.], slapp: [878., 519.] },
        Ting { bild: "nasduk", wh: [556., 560.], ord: "näsduk", tal: &DUK, v: 0., ut: -1., hand: [793., 511.], slapp: [779., 511.] },
        Ting { bild: "ficklampa", wh: [640., 415.], ord: "ficklampa", tal: &LAMPA, v: 12., ut: 1., hand: [888., 486.], slapp: [835., 414.] },
        Ting { bild: "noshorning", wh: [586., 700.], ord: "noshörning", tal: &NOSH, v: -4., ut: 1., hand: [867., 452.], slapp: [848., 445.] },
        Ting { bild: "nudlar", wh: [696., 700.], ord: "nudlar", tal: &SKAL, v: 0., ut: 1., hand: [870., 468.], slapp: [846., 459.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[],
    charm: true, bonk: true, ute_kam: [1170., 500., 0.8], vaska_ute: 160., alg_ute: AX,
    ritad: Ritad { bild: "nattlampa.png", wh: [570., 824.], skala: 0.38, x: LX, fot: BORD_Y, ord: "nattlampa", kontur: include_str!("../data/nattlampa-kontur.json"), vanta: [-300., -120.], farg: "#FFF1D6" },
    hopp: &[Hopp { i: 5, slag: "g5", s: 0.8, mal: [1300., BORD_Y + 8.], b: 128., hojd: 620. }],
};

// ---- måtten hemma ----
const LIGGX: f64 = 1420.;                 // 2x: där älgen lägger sig
const PA_MAGEN: [f64; 2] = [1585., 650.]; // näsduken på magen och på fötterna: mitten
const PA_FOTTERNA: [f64; 2] = [1760., 700.];
const DUK_B: f64 = 178.;                  // näsdukens bredd på magen; i handen är den större, och bredden glider däremellan
const SLAPPT: f64 = 2.9;                  // s in i 2x: näsduken släpps, älgen börjar lägga sig, den landar på magen, hoppar till fötterna, sparkas upp i handen
const LANDAT: f64 = 5.7;
const PUFF: [f64; 2] = [7.5, 8.3];
const SPARK: [f64; 2] = [11.5, 12.8];
const LB: f64 = 262.;                     // ficklampans bredd, och var den står: vid väskan i 3x, och hemma för alltid efter 3g
const VID_VASKAN: [f64; 2] = [1040., 806.];
const STAR_KVAR: [f64; 2] = [1700., 806.];
const STEG_UT: f64 = 1390.;               // älgen bredvid lampan
const NER: [f64; 2] = [0.85, 1.3];        // s in i 3x: lampan ner på golvet, tänds, släcks, upp i handen igen
const TAND: f64 = 1.65;
const SLACK: f64 = 8.9;
const UPP: [f64; 2] = [9.1, 9.6];
const RUND: [f64; 3] = [2060., 452., 345.];      // ljuset på väggen
const NB: f64 = 236.;                     // noshörningens bredd hemma
const LOCK_Y: f64 = 410.;                 // det uppfällda lockets överkant
const HOPPAR: [f64; 2] = [7.5, 8.3];      // s in i 4x: noshörningen hoppar till handen
const NOSH_X: f64 = 540.;                 // i väskan i 5x
const NOSH_FOT: f64 = 826.;
const VAKNAR: f64 = 5.5;                  // s in i 1y: N vaknar och nappen åker ut
const STANG: f64 = 5.3;                   // s in i f2: glipan stängs, när Malin har sagt "nappen"
const PLOPP: f64 = 7.2;                   // s in i 5x: nudeln tar slut
// ---- sovrummet ----
const AX: f64 = 730.;
const BORD: [f64; 2] = [1215., 340.];     // sängbordet: mitten x, bredden
const BORD_Y: f64 = 650.;                 // mitt på dess skiva
const LX: f64 = 1150.;                    // nattlampan
const SANG: [f64; 3] = [2000., 1200., 502.];      // sängen: mitten x, bredden, höjden. Benen är kortade och bilden lite ihoptryckt: en låg barnsäng
const SANG_FOT: f64 = 902.;
const PB: f64 = 248.;                     // madrassen över golvet
const NX: f64 = 1630.;                    // noshörningen i sängen: mitten x, bredden
const NS: f64 = 190.;
const SOVX: f64 = 2060.;                  // älgen i sängen
const LAGGER: f64 = 3.6;                  // s in i g7: börjar lägga sig, täcket kommer
const TACKET: [f64; 2] = [5.5, 6.5];

fn sv(t: f64, hz: f64) -> f64 { (2. * PI * hz * t).sin() }
fn bage(s: f64, a: f64, b: f64) -> f64 { let u = kl(0., 1., (s - a) / (b - a)); 4. * u * (1. - u) }
fn ser((mut f, p): Fp, [x, y]: [f64; 2], k: f64) -> Fp { f.titt = [mix(f.titt[0], x, k), mix(f.titt[1], y, k)]; (f, p) }
fn kurva(a: [f64; 2], b: [f64; 2], u: f64, h: f64) -> [f64; 2] { [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4. * h * u * (1. - u)] }
fn arm(fp: Fp, i: usize, h: f64, k: f64) -> Fp { bas(fp, move |f, p| R.satt(f, p, i, h, k)) }
/// mellan nycklarna med mjuk start och mjukt stopp
fn nyckel(s: f64, n: &[(f64, f64)]) -> f64 { let i = n.iter().rposition(|q| s >= q.0).unwrap_or(0); if i + 1 >= n.len() { return n[i].1; } mix(n[i].1, n[i + 1].1, e(s, n[i].0, n[i + 1].0)) }
/// små steg ur hur långt och hur fort älgen har gått
fn stegar((f, mut p): Fp, x: f64, fart: f64, px: f64, vagga: f64) -> Fp {
    let (n, k) = (x / px, kl(0., 1., fart.abs() / 220.)); for i in 0..2 { p.bas.ben_y[i] -= 30. * (PI * (n + i as f64)).sin().max(0.) * k; }
    p.bas.lyft -= 10. * (PI * n).sin().abs() * k; p.bas.luta += vagga * (PI * n).sin() * k; (f, p)
}
/// en väg genom nycklarna: x och farten
fn vagen(s: f64, n: &[(f64, f64)]) -> (f64, f64) { let x = nyckel(s, n); (x, (nyckel(s + 0.05, n) - nyckel(s - 0.05, n)) / 0.1) }
/// tar saken i handen igen: armen upp innan den är framme (har: den är i handen)
fn tar(fp: Fp, k: f64, har: bool, v: f64) -> Fp { let (f, mut p) = haller(fp, 50., k, v); if !har { p.bas.hall[0] = 0.; } (f, p) }
/// sover helt på sidan (som i K: motorns ligg stannar på 76 grader)
fn sover(tl: f64) -> Fp { let (f, mut p) = sover_pa_kudde(tl); p.ligg *= 1.24; (f, p) }
/// armarna stannar bakom kroppen: framför syns deras vita rot ovanför täcket
fn i_sangen((f, mut p): Fp, lyft: f64) -> Fp { p.bas.fram = [0., 0.]; p.golv = vec![lyft / ES, PB / ES, 0.35]; (f, p) }
/// mulen i världen när älgen står i x
fn mun(x: f64, (f, p): &Fp) -> [f64; 2] { let b = &p.bas; let (si, co) = (f.luta + b.luta + 2. * b.rikt).to_radians().sin_cos(); let (mx, my) = (36. * b.rikt, (470. - ella::FOTTER) * (f.strack + b.strack) + b.sank);
    [x + ES * (b.x + mx * co - my * si), MARK + ES * (b.lyft + mx * si + my * co)] }

/// noshörningen: mitten x, foten y, bredden, vriden v kring mitten av foten och hoptryckt sy. var: "" glad, "-h" tittar åt höger, "-o" sugande mun, "-napp" med nappen, "-sover"
fn nosh<'a>(ctx: &FFramesContext<'a, '_>, m: &M, var: &str, x: f64, fot: f64, b: f64, v: f64, sy: f64) -> Svgr<'a> { let tg = &m.f.ting[3]; let h = b * tg.wh[1] / tg.wh[0];
    svgr!(<g transform={format!("rotate({v:.2} {x:.2} {fot:.2})")}>{bild(ctx, &format!("noshorning{var}.png"), tg.wh, x, fot - h * sy / 2., b, 0., [1. + 0.5 * (1. - sy), sy], 1.)}</g>) }
/// nudeln: vit kant, mörkare kant, gul. slak: hur mycket den hänger, fas: vågen som vandrar längs den
fn nudel<'a>(a: [f64; 2], b: [f64; 2], slak: f64, fas: f64, vag: f64) -> Svgr<'a> {
    let d: String = (0..=28).map(|i| { let u = i as f64 / 28.; let k = 4. * u * (1. - u); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { " L" }, mix(a[0], b[0], u), mix(a[1], b[1], u) + slak * k + vag * k.sqrt() * (2. * PI * (3. * u + fas)).sin()) }).collect();
    let l: Vec<Svgr<'a>> = [(34., "#FFFFFF"), (27., "#D59B2B"), (19., "#F7CB55")].into_iter().map(|(w, f)| svgr!(<path d={d.clone()} fill="none" stroke={f} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />)).collect(); svgr!(<g>{l}</g>)
}
/// ficklampan med mitten i (x, y). at: 1 glaset åt vänster som i handen, −1 åt höger
fn lampan<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], v: f64, at: f64, tand: f64) -> Svgr<'a> {
    let sken = (tand > 0.).then(|| svgr!(<g opacity={tand}><ellipse cx={x - at * 104.} cy={y} rx="19" ry="52" fill="#FFF7C4" /><ellipse cx={x - at * 104.} cy={y} rx="46" ry="80" fill="#FFE98A" opacity="0.35" /></g>));
    svgr!(<g>{bild(ctx, "ficklampa.png", LAMPA_WH, x, y, LB, v, [at, 1.], 1.)}{sken}</g>)
}
const LAMPA_WH: [f64; 2] = [640., 415.];

/// ficklampan utanför älgens hand: mitten, vinkeln, hållet, tänd
fn lampan_vid(m: &M, id: &str, s: f64) -> Option<([f64; 2], f64, f64, f64)> {
    let [hx, hy] = m.f.ting[2].hand; let v = m.f.ting[2].v;
    match id {
        "3x" if (NER[0]..UPP[1]).contains(&s) => {
            let (ner, upp) = (kl(0., 1., (s - NER[0]) / (NER[1] - NER[0])), e(s, UPP[0], UPP[1])); let i_hand = [hx + STEG_UT - HEMMA, hy];
            let p = if s < UPP[0] { let u = ner * ner; [mix(i_hand[0], VID_VASKAN[0], u), mix(i_hand[1], VID_VASKAN[1], u) - 16. * bage(s, NER[1], NER[1] + 0.25)] } else { kurva(VID_VASKAN, i_hand, upp, 60.) };
            let at = if s < UPP[0] { (PI * e(ner, 0.1, 0.9)).cos() } else { -(PI * e(upp, 0.1, 0.9)).cos() };
            Some((p, v * if s < UPP[0] { 1. - ner } else { upp }, at, e(s, TAND, TAND + 0.06) * (1. - e(s, SLACK, SLACK + 0.06))))
        }
        "3g" if s >= 1.95 => { let u = kl(0., 1., (s - 1.95) / 0.45); let u = u * u; Some(([mix(hx + 2070. - HEMMA, STAR_KVAR[0], u), mix(hy, STAR_KVAR[1], u) - 14. * bage(s, 2.4, 2.62)], v * (1. - u), 1., 0.)) }
        _ => None,
    }
}
/// näsduken utanför handen i 2x: mitten, vinkeln, hur platt den är
fn duken(m: &M, s: f64) -> Option<([f64; 2], f64, f64)> {
    if !(SLAPPT..SPARK[1]).contains(&s) { return None; }
    let [hx, hy] = m.f.ting[1].hand; let hand = [hx + LIGGX - HEMMA, hy];
    let andas = 5. * (PI * e(s, PUFF[0] - 0.5, PUFF[0])).sin();
    Some(if s < LANDAT { // upp ur handen, och så singlar den ner medan älgen lägger sig
            let (upp, ner) = (e(s, SLAPPT, SLAPPT + 0.7), kl(0., 1., (s - SLAPPT - 0.7) / (LANDAT - SLAPPT - 0.7))); let sving = (2. * PI * 0.75 * (s - SLAPPT)).sin() * (1. - ner * ner) * upp;
            let hogt = [LIGGX - 60., 170.]; ([mix(mix(hand[0], hogt[0], upp), PA_MAGEN[0], ner) + 95. * sving, mix(mix(hand[1], hogt[1], upp), PA_MAGEN[1], ner * ner * 0.5 + ner * 0.5)], 16. * sving + 6. * ner, 1.) }
        else if s < PUFF[0] { ([PA_MAGEN[0], PA_MAGEN[1] - andas], 6., 1.) }
        else if s < PUFF[1] { let u = (s - PUFF[0]) / (PUFF[1] - PUFF[0]); (kurva(PA_MAGEN, PA_FOTTERNA, u, 150.), mix(6., 14., u) + 24. * (PI * u).sin(), 1.) }
        else if s < SPARK[0] { (PA_FOTTERNA, 14., 1.) }
        else { let u = kl(0., 1., (s - SPARK[0]) / (SPARK[1] - SPARK[0])); (kurva(PA_FOTTERNA, hand, u, 330.), mix(14., 0., u) - 40. * (PI * u).sin(), 1.) })
}

/// N i närbild (1y), i skärmens mått: nappen flyger in, N suger, somnar och vaknar
fn n_nara<'a>(m: &M, ctx: &FFramesContext<'a, '_>, s: f64) -> Svgr<'a> {
    const K: f64 = 5.5; const BU: f64 = 0.78 * 512. / 660. * 160. / 512.;
    let h = m.f.huvud; let (r, hh, hx, hy) = (h[2] * BU, h[3] * BU, h[0] * BU, h[1] * BU); let my = hy + 2.1 * r;
    let inne = s >= 0.4 && s < VAKNAR; let suger = stund(s, 0.4, 2.3, 0.2); let sover = e(s, 1.7, 2.3) * (1. - e(s, VAKNAR, VAKNAR + 0.08)); let vaken = e(s, VAKNAR, VAKNAR + 0.1);
    let and = 0.5 - 0.5 * (2. * PI * (s - 2.2).max(0.) / 2.4).cos(); let hopp = 7. * bage(s, VAKNAR + 0.02, VAKNAR + 0.35); let tryck = 1. + 0.012 * and * sover;
    let stort = 1. + 0.22 * puls(s, VAKNAR, VAKNAR + 0.8);      // ögonen blir stora när den vaknar
    let oga = |sida: f64| { let (ex, ey) = (hx + sida * hh, hy); let op = 1. - e(sover, 0., 0.7); svgr!(<g><ellipse cx={ex + sida * 0.45 * r} cy={ey + 1.25 * r} rx={0.5 * r} ry={0.3 * r} fill="#FF8FA3" opacity="0.75" />
        {if sover > 0.6 { svgr!(<path d={format!("M{} {ey} Q{ex} {} {} {ey}", ex - 0.9 * r, ey + 0.95 * r, ex + 0.9 * r)} fill="none" stroke="#231A16" stroke-width={0.34 * r} stroke-linecap="round" />) } else { svgr!(<g><ellipse cx={ex} cy={ey} rx={r * stort} ry={r * stort * op.max(0.14)} fill="#231A16" /><circle cx={ex - 0.32 * r} cy={ey - 0.35 * r} r={0.4 * r} fill="#fff" opacity={e(op, 0.5, 0.8)} /></g>) }}</g>) };
    let gap = (1. - e(s, 0.32, 0.42)).max(puls(s, VAKNAR, VAKNAR + 0.6)); let (top, gh) = (my - 0.3 * r, (0.35 + 1.25 * gap) * r);
    let munnen = if gap > 0.05 { svgr!(<g><path d={format!("M{} {top} Q{hx} {} {} {top} Q{} {b} {hx} {b} Q{} {b} {} {top}Z", hx - 1.15 * r, top + 0.15 * r, hx + 1.15 * r, hx + r, hx - r, hx - 1.15 * r, b = top + gh)} fill="#231A16" /><ellipse cx={hx} cy={top + 0.72 * gh} rx={0.55 * r} ry={0.3 * r} fill="#FF7E8E" /></g>) }
        else { svgr!(<path d={format!("M{} {y} Q{hx} {} {} {y}", hx - 0.95 * r, my + 0.82 * r, hx + 0.95 * r, y = my - 0.18 * r)} fill="none" stroke="#231A16" stroke-linecap="round" stroke-width={0.36 * r} />) };
    // nappen: in nerifrån höger, i munnen, och ut igen
    let sug = 1. + 0.09 * sv(s, 2.6) * suger; let i_mun = [hx, my + 1.1 * r];
    let (p, v, b) = if s < 0.4 { let u = s / 0.4; (kurva([150., 60.], i_mun, u, 14.), 200. * (1. - u), 29.) } else if inne { ([i_mun[0], i_mun[1] + 1.2 * e(s, VAKNAR - 0.5, VAKNAR)], 5. * sv(s, 0.42) * sover, 29. * sug) } else { let u = (s - VAKNAR) / 0.8; ([i_mun[0] + 46. * u, i_mun[1] - 60. * u + 190. * u * u], 150. * u, 29.) };
    svgr!(<g transform="translate(-195 -180)"><rect width="1920" height="1080" fill={m.f.vagg} />
        <g transform={format!("translate({:.2} {:.2}) scale({:.4})", 960., 492. - K * hopp, K * tryck)}>
            <circle cy="4" r="108" fill="#5A3714" opacity="0.09" /><circle r="105" fill="#FFFFFF" /><circle r="100" fill="#FAF7F1" />
            {ctx.get_image("bokstav.png").map(|im| svgr!(<image href={im.href()} x="-80" y="-80" width="160" height="160" />))}
            {oga(-1.)}{oga(1.)}{munnen}{(s < 5.6).then(|| bild(ctx, "napp-fram.png", NAPP_FRAM, p[0], p[1], b, v, [1., 1.], 1.))}</g></g>)
}
const NAPP_FRAM: [f64; 2] = [404., 355.];

/// noshörningen bakom locket: hur många px som syns ovanför kanten
fn kikar(id: &str, s: f64) -> f64 { match id {
    "4b" => nyckel(s, &[(0.5, 0.), (0.9, 74.), (1.5, 74.), (1.9, 196.), (3.7, 196.), (3.9, 0.)]),
    "4x" => nyckel(s, &[(1.9, 0.), (2.15, 196.), (3.0, 196.), (3.2, 0.), (4.3, 0.), (4.55, 196.), (5.4, 196.), (5.6, 0.), (6.3, 0.), (6.7, 206.)]), _ => 0. } }

/// det kritan ritade, större i samlingen (h1), som i D, F, L och R
fn storre<'a>(m: &M, ctx: &FFramesContext<'a, '_>, t: f64, bild: &str, wh: [f64; 2], h: f64, y: f64) -> Svgr<'a> {
    let s = t - m.t0("h1"); let a = s - 7.0; let slut = m.t0("h2") - m.t0("h1"); if a < 0. || s >= slut { return Svgr::empty(); }
    let ton = |c: f64| 34. * (puls(s, c, c + 0.4) + 0.6 * puls(s, c + 0.45, c + 0.8)); let hopp = ton(0.9) + ton(8.9) + (0..5).map(|k| 16. * puls(s - 2.2 - 1.2 * k as f64, 0., 0.35)).sum::<f64>();
    let ut = e(s, slut - 0.7, slut - 0.35); let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5)); let h = mix(h, 165., ut) * sk; let b = h * wh[0] / wh[1]; let y = mix(y, 118., ut) + 3. * (2. * PI * 0.4 * t + 4.).sin();
    ctx.get_image(bild).map(|im| svgr!(<g transform={format!("scale({:.6}) rotate({:.4}) translate(-960 {:.3})", 1. / 2.3, -2. * (1.3 * t).sin(), -(570. - 1.6 * hopp))} opacity={1. - e(s, slut - 0.45, slut - 0.32)}>
        <image href={im.href()} x={960. - b / 2.} y={y - h / 2.} width={b} height={h} preserveAspectRatio="none" /></g>)).unwrap_or_else(Svgr::empty)
}

pub struct N;
impl N {
    fn skamt(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        let v = slinga(id).map_or(0., |(i, _)| m.f.ting[i - 1].v);
        let (x, fp, sak): Alg = match id {
            // lufsar in sömnigt, vinkar och gäspar så stort att tofsen åker med
            "a1" => { let (x, fart) = vagen(s, &[(-0.9, UTE_H + 150.), (3.0, HEMMA)]); let fp = min(min(star_fp(-0.35 * (1. - e(s, 2.6, 3.0)), [0., 0.], t), "somnig", 1. - e(s, 3.0, 3.15)), "somnig", stund(s, 4.7, 6.7, 0.1));
                let (f, mut p) = gasp_fp(arm(stegar(fp, x, fart, 118., 5.), 0, 60. + 13. * sv(s - 3.3, 1.3), stund(s, 3.2, 4.7, 0.25)), gasp(s, 4.9, 6.4)); p.bas.luta -= 3. * stund(s, 4.9, 6.4, 0.4); (x, (f, p), None) }
            // vem ska ha nappen? N gapar redan
            "1x" => { let upp = e(s, 1.6, 1.8); let kast = 3.2; let fp = bl(star_fp(-0.15, [-11., -4.], t), m.pa_market(t), upp); let fp = min(min(fp, "klurig", stund(s, 2.0, kast, 0.12)), "jatteglad", e(s, kast, kast + 0.12));
                let h = 50. - 12. * e(s, 2.7, 3.0) + 44. * e(s, 3.05, 3.25); let (f, mut p) = haller(fp, h, 1. - e(s, 3.6, 4.0), v); p.bas.strack += -0.05 * puls(s, 2.7, 3.1) + 0.05 * puls(s, 3.05, 3.5); let har = s < kast; if !har { p.bas.hall[0] = 0.; } (HEMMA, (f, p), har.then_some(&NAPP)) }
            // och där kommer den tillbaka
            "1z" => { let har = s >= 0.7; let fp = min(min(m.pa_market(t), "overraskad", 1. - e(s, 0.7, 0.8)), "jatteglad", e(s, 0.75, 0.87)); let (f, mut p) = haller(fp, 52. - 7. * puls(s, 0.68, 1.0), 1., v); if !har { p.bas.hall[0] = 0.; } fniss(&mut p, s, stund(s, 1.1, 2.3, 0.15)); (HEMMA, (f, p), har.then_some(&NAPP)) }
            // näsduken är ett täcke, tycker älgen
            "2x" => { if s < SLAPPT { let (x, fp) = springer(s, UTE_V, LIGGX, 2.0, 0.45, Some(v), t); return Some(Some((x, min(min(fp, "jatteglad", 1. - e(s, 1.9, 2.0)), "mallig", e(s, 1.9, 2.05)), Some(&DUK)))); }
                let (tl, upp) = ((s - SLAPPT) * 1.35, e(s, 11.35, 12.5)); let tl = if s < 11.35 { tl } else { mix(3.6, 0., upp) };
                let vaken = min(star_fp(0., [0., 0.], t), "mallig", 1. - e(s, 11.3, 11.4)); let (f, mut p) = bl(vaken, sover(tl), e(tl, 0., 0.35));
                let kik = stund(s, 8.4, 11.35, 0.12); let fp = min(min((f, p.clone()), "somnig", stund(s, 3.1, 5.0, 0.1)), "sover", stund(s, 5.0, 8.5, 0.12)); let fp = ser(min(fp, "glad", kik), [0., 0.], kik); let (mut f, p2) = min(fp, "jatteglad", e(s, 11.35, 11.5)); p = p2;
                let blas = stund(s, PUFF[0] - 0.15, PUFF[1] + 0.1, 0.1); f.mun = std::array::from_fn(|i| mix(f.mun[i], [13., 15., 0., 468.][i], blas)); f.streck *= 1. - blas;      // blåser
                let fryser = stund(s, 6.0, 7.3, 0.2); for i in 0..2 { p.bas.ben[i] += 13. * sv(s + 0.12 * i as f64, 3.1) * fryser; } p.bas.strack += 0.05 * puls(s, PUFF[0] - 0.6, PUFF[0] + 0.15);
                if s > SPARK[1] - 0.4 { let har = s >= SPARK[1]; return Some(Some((LIGGX, tar((f, p), e(s, SPARK[1] - 0.35, SPARK[1]), har, v), har.then_some(&DUK)))); } (LIGGX, (f, p), None) }
            "2d" => { let x = mix(LIGGX, HEMMA, 1.); (x, haller(ser(min(star_fp(-0.2, [0., 0.], t), "jatteglad", e(s, 0.5, 0.62)), [-12., 0.], 1. - e(s, 1.9, 2.1)), 50. + 1.5 * sv(s, 0.9), 1., v), Some(&DUK)) }
            // lampan ner på golvet, klick, och där står en älg till
            "3x" => { let (x, fart) = vagen(s, &[(0., HEMMA), (0.8, STEG_UT), (9.65, STEG_UT), (10.3, HEMMA)]); let (oj, vink) = (stund(s, 2.5, 4.6, 0.1), stund(s, 4.7, 6.5, 0.25)); let skratt = e(s, 6.7, 6.8);
                let at = lin(s, &[(1.9, -0.45), (2.3, 0.5), (8.4, 0.5), (8.8, -0.45)]); let fp = min(min(min(star_fp(at, [26. * at, if at < 0. { 8. } else { 0. }], t), "klurig", 1. - e(s, 2.4, 2.5)), "overraskad", oj), "jatteglad", skratt);
                let (f, mut p) = stegar(arm(fp, 0, 62. + 14. * sv(s - 4.7, 1.3), vink), x, fart, 90., 0.); p.bas.strack += 0.05 * puls(s, 2.5, 2.9); p.bas.lyft -= 26. * bage(s, 2.5, 2.8); fniss(&mut p, s, stund(s, 6.9, 8.6, 0.2)); let boj = puls(s, UPP[0] - 0.25, UPP[1]) + 0.6 * puls(s, NER[0] - 0.1, NER[1] + 0.2); p.bas.luta -= 6. * boj; p.bas.strack -= 0.05 * boj;
                let (f, p) = arm((f, p), 0, 62., stund(s, 7.0, 8.4, 0.25)); let (f, p) = arm((f, p), 1, 62., stund(s, 7.0, 8.4, 0.25));      // båda armarna upp, och skuggan gör likadant
                if s < NER[0] { (x, haller((f, p), 50., 1., v), Some(&LAMPA)) } else if s < NER[1] + 0.3 { (x, arm((f, p), 0, 50., 1. - e(s, NER[0], NER[1] + 0.3)), None) } else if s > UPP[0] - 0.1 { let har = s >= UPP[1]; (x, tar((f, p), e(s, UPP[0] - 0.1, UPP[1]), har, v), har.then_some(&LAMPA)) } else { (x, (f, p), None) } }
            // ställer den vid väggen och går tillbaka förbi den
            "3g" => { let (x, fart) = vagen(s, &[(0.1, HEMMA), (1.8, 2070.), (3.4, 2070.), (5.1, HEMMA)]); let ner = s >= 1.95; let hej = stund(s, 2.5, 3.6, 0.12);
                let at = if s < 1.9 { 0.45 } else { -0.45 }; let fp = min(min(star_fp(mix(at, -0.4, e(s, 1.7, 1.95)), [26. * at, 0.], t), "ledsen", 1. - e(s, 3.4, 3.5)), "jatteglad", e(s, 3.4, 3.55)); let fp = stegar(ser(fp, [-12., 9.], hej), x, fart, 104., 2.);
                if ner { (x, arm(fp, 0, 50., 1. - e(s, 1.95, 2.4)), None) } else { (x, haller(fp, 50., 1., v), Some(&LAMPA)) } }
            // letar åt fel håll två gånger, och lurar den den tredje
            "4x" => { let (x, fart) = vagen(s, &[(-0.2, UTE_H), (1.6, HEMMA + 20.), (6.0, HEMMA + 20.), (7.0, HEMMA)]); let at = lin(s, &[(1.7, 0.), (1.95, 0.6), (2.95, 0.6), (3.2, -0.55), (4.1, -0.55), (4.35, 0.6), (5.35, 0.6), (5.6, -0.55), (6.1, -0.55), (6.4, 0.5), (6.9, 0.5), (7.15, -0.45)]);
                let fuskar = stund(s, 6.7, 7.3, 0.1); let sag = e(s, 7.15, 7.25); let fp = min(min(min(star_fp(at, [22. * at, 0.], t), "nyfiken", stund(s, 1.6, 6.2, 0.12)), "klurig", stund(s, 6.2, 7.15, 0.1)), "jatteglad", sag); let fp = stegar(ser(fp, [-14., 0.], fuskar.max(stund(s, 7.15, 8.3, 0.1))), x, fart, 100., 2.);
                if s > HOPPAR[0] { let har = s >= HOPPAR[1]; let (f, mut p) = tar(fp, e(s, HOPPAR[0], HOPPAR[1] - 0.1), har, v); p.bas.strack -= 0.05 * puls(s, HOPPAR[1] - 0.05, HOPPAR[1] + 0.35); (x, (f, p), har.then_some(&NOSH)) } else { (x, fp, None) } }
            // dras in av sin egen nudel, drar emot, och där sitter någon i andra änden
            "5x" => { let (x, fart) = vagen(s, &[(-0.2, UTE_H + 120.), (2.2, HEMMA + 40.), (2.5, HEMMA + 40.), (3.3, HEMMA + 95.), (7.5, HEMMA + 95.), (8.3, HEMMA)]); let drar = stund(s, 2.5, 3.6, 0.2); let oj = stund(s, 3.7, 5.3, 0.1); let sug = stund(s, 5.5, PLOPP, 0.2);
                let fp = min(min(min(star_fp(-0.35, [-12., 3.], t), "klurig", 1. - e(s, 3.6, 3.7)), "overraskad", oj), "jatteglad", e(s, PLOPP + 0.15, PLOPP + 0.3)); let (mut f, mut p) = haller(stegar(fp, x, fart, 74., 0.), 52. + 2. * sv(s, 0.8), 1., v); if s < PLOPP + 0.1 { f.mun = [13., 14., 0., 472.]; f.streck = 0.; }      // munnen rund om nudeln
               
                p.bas.luta += -7. * (1. - e(s, 2.0, 2.4)) + 7. * drar + 1.2 * sv(s, 3.) * sug; p.bas.strack += 0.04 * puls(s, PLOPP, PLOPP + 0.4) + 0.012 * sv(s, 6.) * sug; (x, (f, p), Some(&SKAL)) }
            "f2" => { let ser_ = stund(s, 5.0, 6.4, 0.12); (HEMMA, ser(min(min(m.pa_vaskan(1. - 0.9 * stund(s, 2.0, 4.9, 0.2), t), "jatteglad", stund(s, 1.9, 4.9, 0.15)), "overraskad", 0.), [-13., 3.], ser_), None) }
            // sovrummet: ser sig om i mörkret
            "g2" => { let at = lin(s, &[(0.3, 0.), (0.7, 0.6), (1.6, 0.6), (2.1, -0.5), (2.9, -0.5), (3.3, 0.)]); let minns = stund(s, 3.3, 6.2, 0.12); (AX, min(min(star_fp(at, [22. * at, -2.], t), "nyfiken", 1. - e(s, 3.3, 3.4)), "ledsen", minns), None) }
            "g5" => { let k = [0.8, 2.6, 4.8].iter().map(|a| stund(s, *a + 0.4, *a + 1.6, 0.2)).sum::<f64>().min(1.); let hogt = stund(s, 6.5, 7.6, 0.2); let at = mix(-0.4, 0.45, k); (AX, ser(min(star_fp(at, [26. * at, -3.], t), "jatteglad", e(s, 0.9, 1.05)), [-6., -13.], hogt), None) }
            // hoppar upp i sängen, gäspar, lägger sig och blundar
            "g7" => { if s < 1.3 { let g = gang(s, 1230., 1770., 1.3, 0., 0.3, 100., 1.); return Some(Some((g.0, min(g.3, "somnig", 1.), None))); }
                let u = kl(0., 1., (s - 1.55) / 0.7); let tl = (s - LAGGER).max(0.) * 1.35; let hopp = star_fp(0.4 * (1. - e(s, 1.9, 2.3)), [0., 2.], t); let (f, sitter) = satta_sig(&param("glad"), &p0(), 9., 0.9, false);
                // gäspningen först: gasp_fp öppnar ögonen igen när den är klar. sover() börjar stående, så den tar över när den också sitter
                let fp = gasp_fp(min(bl(hopp, (blinka(f, t), sitter), e(s, 1.9, 2.3)), "somnig", 1.), gasp(s, 2.7, 4.1)); let fp = bl(fp, sover(tl), e(tl, 1.0, 1.3)); let fp = if tl > 1. { min(min(fp, "somnig", 1. - e(tl, 2.5, 2.6)), "sover", e(tl, 2.4, 2.6)) } else { fp }; let (f, mut p) = fp;
                p.bas.strack -= 0.07 * puls(s, 1.25, 1.65) + 0.05 * puls(s, 2.2, 2.55); let (f, mut p) = i_sangen((f, p), PB * u + 4. * 110. * u * (1. - u)); p.golv[1] *= e(u, 0.35, 0.7); p.golv[2] = mix(1., 0.35, u); (mix(1770., SOVX, u), (f, p), None) }
            // öppnar ögonen, ler och viftar på örat, och somnar om
            "h2" => { let vaken = stund(s, 0.5, 4.3, 0.12); let k = stund(s, 0.9, 3.9, 0.3); let (f, mut p) = ser(min(min(sover(s + 9.), "glad", vaken), "sover", 1. - vaken), [-5., 0.], vaken); p.bas.oron[0] += 14. * sv(s - 0.9, 1.1) * k; p.bas.luta += 2.5 * k; (SOVX, i_sangen((f, p), PB), None) }
            _ => return None,
        };
        Some(Some((x, fp, sak)))
    }
    /// täcket: 0 hopvikt vid fotändan, 1 uppdraget över älgen
    fn tacket(&self, m: &M, t: f64) -> f64 { if t < m.t0("g7") { 0. } else { e(t - m.t0("g7"), TACKET[0], TACKET[1]) } }
    /// (spetsen, tofsen): grader från vilan. Släpar efter kroppen, åker med i gäspningen och faller neråt när älgen ligger
    fn tofsen(&self, m: &M, t: f64) -> (f64, f64) {
        let id = m.slag_vid(t).0.id; let q = |t: f64| m.algen(t).filter(|_| m.slag_vid(t).0.id == id).map(|(x, (f, p), _)| (x, p.bas.luta + f.luta, p.bas.lyft, p.ligg));
        let slap = |d: f64| { let (a, b) = (q(t - d - 0.1), q(t - d)); let (vx, vy) = match (a, b) { (Some(a), Some(b)) => ((b.0 - a.0) / 0.1, (b.2 - a.2) / 0.1), _ => (0., 0.) }; let (luta, ligg) = b.map_or((0., 0.), |b| (b.1, b.3));
            (0.022 * vx - 0.7 * luta - 0.02 * kl(-300., 300., vy)) * (1. - ligg.abs().min(60.) / 60.) + 14. * (ligg.abs() / 90.).min(1.) };
        (kl(-15., 16., slap(0.05)) + 2. * sv(t, 0.42), kl(-26., 26., 1.2 * slap(0.14)) + 4. * sv(t - 0.3, 0.42)) }
}

/// älgens stämningsljud, aldrig över Malins röst (motor/rost-tider.py föreslår)
const ALG: &[(&str, f64, &str, f64)] = &[("1a", 0.3, "alg-aha/alg-aha-2", 1.11), ("2i", 0.5, "alg-hihi/alg-hihi-2", 1.01), ("3a", 0.3, "alg-hmm/alg-hmm-2", 1.00), ("4i", 0.5, "alg-hihi/alg-hihi-3", 1.76)];

/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)
const ROST: &[&str] = &["01-hej-algen", "02-vart-ska-algen", "03-algen-ska-sova-borta", "04-kritan-ritar-en-bokstav", "05-bokstaven-enn", "06-bara-saker-pa-enn-far-folja", "07-vad-ar-det-som-smackar", "08-en-napp", "09-vem-ska-ha-nappen", "10-hoppsan-enn-somnade", "11-borjar-napp-pa-enn", "12-ja-napp-borjar-pa-enn", "13-nu-ligger-nappen-i-vaskan", "14-vem-ar-det-som-gaspar", "15-ar-det-ett-tacke", "16-det-ar-ju-en-nasduk", "17-borjar-nasduk-pa-enn", "18-ja-nasduk-borjar-ocksa-pa", "19-nasduken-ligger-i-vaskan", "20-vad-hamtar-algen-nu", "21-namen-vem-ar-det", "22-det-ar-algens-skugga", "23-en-ficklampa", "24-borjar-ficklampa-pa-enn", "25-nej-ficklampa-borjar-pa-eff", "26-ficklampan-far-stanna-hemma", "27-vad-fattas-har", "28-vem-ar-det-som-tittar-fram", "29-en-noshorning", "30-noshorning-borjar-pa-enn", "31-noshorningen-ligger-i-vaskan", "32-och-vad-fattas-har", "33-vad-ar-det-som-slurpar", "34-noshorningen-vill-ocksa-ha", "35-nudlar", "36-nudlar-borjar-pa-enn", "37-nudlarna-ligger-i-vaskan", "38-vad-ligger-i-vaskan", "39-napp", "40-nasduk", "41-noshorning", "42-nudlar-ord", "44-alla-borjar-pa-enn", "45-titta-den-har-nappen", "46-nu-gar-algen-i-vag", "47-framme", "48-det-ar-morkt-har", "49-ficklampan-ar-ju-hemma", "50-kritan-ritar-nagot-pa-enn", "51-hmm", "52-vad-blir-det", "53-en-nattlampa", "54-nattlampa-borjar-pa-enn", "55-tack-kritan", "35-nudlar", "56-och-en-noshorning", "39-napp", "40-nasduk", "57-nu-ar-nasduken-ett-tacke", "58-sov-gott-noshorningen", "59-sov-gott-algen", "60-bokstaven-enn", "39-napp", "40-nasduk", "41-noshorning", "35-nudlar", "43-nattlampa", "44-alla-borjar-pa-enn", "61-hej-da-algen", "62-hej-da-enn"];

// ---- filten: ligger i världens mått men ritas i älgens rigg, ovanpå kroppen och under mössans spets ----
type Mat = [f64; 6];
fn mul(a: Mat, b: Mat) -> Mat { [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]] }
fn kring([a, b, c, d]: [f64; 4], x: f64, y: f64) -> Mat { [a, b, c, d, x - a * x - c * y, y - b * x - d * y] }
fn vrid(g: f64) -> [f64; 4] { let (s, c) = g.to_radians().sin_cos(); [c, s, -s, c] }
fn invers(m: Mat) -> Mat { let d = m[0] * m[3] - m[1] * m[2]; let [a, b, c, e] = [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d]; [a, b, c, e, -a * m[4] - c * m[5], -b * m[4] - e * m[5]] }
/// älgens hela figur → världen: samma räkning som `figuren` i ella.rs (lutningen, liggandet, golvet, tyngden), och älgens plats i bild
fn figuren(x: f64, f: &ella::Ansikte, p: &Pose) -> Mat {
    let b = &p.bas; let fot = ella::FOTTER; let (sx, sy) = (1. + b.bred, f.strack + b.strack); let l = mjuk((p.ligg.abs() / 90. - 0.45) / 0.55);
    let mut m = mul([1., 0., 0., 1., b.x, b.lyft], kring(vrid(f.luta + b.luta + 2. * b.rikt), 512., fot));
    if p.ligg != 0. { let ([cx, cy, rx, ry], v) = ([511., 525., 268., 300.], p.ligg.to_radians()); let my = cy - (sy - 1.) * (fot - cy) + b.sank; let dy = ry * sy - (rx * sx * v.sin()).hypot(ry * sy * v.cos());
        m = mul([1., 0., 0., 1., 0., dy], mul(kring(vrid(p.ligg), cx + b.x, my + b.lyft), m)); }
    m = mul([1., 0., 0., 1., 0., -p.golv.first().copied().unwrap_or(0.)], m);
    if l > 0. { m = mul(kring([1. + 0.04 * l, 0., 0., 1. - 0.1 * l], 512. + b.x, 909.), m); }
    m = mul(m, kring([1., 0., (-b.boj).to_radians().tan(), 1.], 512., fot));
    mul([ES, 0., 0., ES, x - 512. * ES, MARK - fot * ES], m)
}

impl Bokstav for N {
    fn film(&self) -> Film { FILM }
    fn rost(&self) -> (&'static str, &'static [&'static str]) { ("alfabet/abc-vaska-n", ROST) }
    fn algljud(&self) -> &'static [(&'static str, f64, &'static str, f64)] { ALG }
    fn algen(&self, m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        // raka lock ser arga ut: sömnig är här ett ihopklämt runt öga med glansen kvar. Svansen viks in under täcket
        let mut a = self.skamt(m, t, id, s); if let Some(Some((_, (f, p), _))) = &mut a { p.bas.svans += 70. * self.tacket(m, t); f.ogon_s[1] *= 1. - 0.62 * f.lock[0].max(f.lock[1]); f.lock = [0., 0.]; } a }
    fn plagget<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, plagg: Svgr<'a>) -> Svgr<'a> {
        let (v, w) = self.tofsen(m, t); let del = |namn: &str, [x, y, b, h]: [f64; 4]| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} x={x} y={y} width={b} height={h} />));
        // hornen en gång till, framför kullen men bakom kanten: riggens egna ligger bakom kroppen. Samma plats som i ella.rs, räknat genom ansiktets och kroppens transform
        let horn = m.algen(t).map(|(_, (f, p), _)| { let b = &p.bas; let (r, a) = (b.rikt, b.rikt.abs()); let (sx, sy) = (1. + b.bred, f.strack + b.strack); let kna = (45. * (-b.strack).max(0.)).min(3.5) * (1. - kl(0., 1., (p.ligg.abs() / 20.).max(-b.ben_y[0] / 40.).max(-b.ben_y[1] / 40.))); let sank = b.sank + kna; let l = mjuk((p.ligg.abs() / 90. - 0.45) / 0.55); let hy = 4. * a - 10. * b.upp;
            let ut = format!("rotate({:.4} 512 430) translate(512 430) scale({:.5} 1) translate(-512 -430) rotate({:.4} 512 430) translate({:.3} {:.3}) rotate({:.4} 512 430) translate({:.3} 0) translate(512 {FOT}) scale({:.6} {:.6}) translate(-512 -{FOT}) translate(0 {:.4})", -SOV_ANSIKTE * l, 1. / (1. - 0.08 * a), -5. * r, -36. * r, -hy, -3. * b.skak[0], -24. * b.skak[0], 1. / sx, 1. / sy, -sank, FOT = ella::FOTTER);
            let del = |namn: &str, x: f64, y: f64, g: f64, dx: f64| { let tr = format!("translate({:.3} {:.3}) rotate({g:.3} {x} {y})", (sx - 1.) * (x - 512.) + 18. * r + dx, -(sy - 1.) * (ella::FOTTER - y) + sank + 4. * a - 6. * b.upp); ctx.get_image(namn).map(|im| svgr!(<g transform={tr}><g clip-path="url(#hornen)"><image href={im.href()} width="1024" height="1024" /></g></g>)) };
            svgr!(<g transform={ut}><clipPath id="hornen"><rect x="0" y="0" width="1024" height="272" /></clipPath><g>{del("ella-horn-l.png", 392., 262., 4. * r - p.horn[0], 0.)}{del("ella-horn-r.png", 628., 262., 4. * r + p.horn[1], 0.)}</g></g>) });
        // täcket: i världens mått, därför tillbaka genom ansiktet, kroppen och figuren. När älgen viftar på örat (h2) följer det med kroppen
        let u = self.tacket(m, t);
        let filt = (u > 0.).then(|| m.algen(t)).flatten().and_then(|(x, (f, p), _)| { let (id, s) = { let (sl, s) = m.slag_vid(t); (sl.id, s) };
            let nu = if id == "h2" { let (f, p) = i_sangen(sover(s + 9.), PB); figuren(x, &f, &p) } else { figuren(x, &f, &p) };
            let b = &p.bas; let (sx, sy) = (1. + b.bred, f.strack + b.strack); let l = mjuk((p.ligg.abs() / 90. - 0.45) / 0.55);
            let ut = mul(kring(vrid(-SOV_ANSIKTE * l), 512., 430.), mul(kring([1. / sx, 0., 0., 1. / sy], 512., ella::FOTTER), [1., 0., 0., 1., 0., -b.sank])); let k = 24. * u / OVER[3]; let i = mul(mul(ut, invers(nu)), [1., 0., k, 1., -k * (OVER[1] + OVER[3]), 0.]);      // övre hörnet lite åt vänster, så att ryggen inte skymtar bakom mössan
            let [x, y, w, h] = std::array::from_fn(|i| mix(VIKT[i], OVER[i], u)); let and = 1. + 0.012 * (2. * PI * t / 4.).sin() * u;
            ctx.get_image("tacke-over.png").map(|im| svgr!(<g transform={format!("matrix({:.6} {:.6} {:.6} {:.6} {:.4} {:.4})", i[0], i[1], i[2], i[3], i[4], i[5])}><image href={im.href()} x={x} y={y + h * (1. - and)} width={w} height={h * and} opacity={kl(0., 1., u / 0.06)} preserveAspectRatio="none" /></g>)) });
        svgr!(<g>{filt}<g transform={format!("rotate({v:.2} {} {})", SPETS_FASTE[0], SPETS_FASTE[1])}><g transform={format!("rotate({w:.2} {} {})", TOFS_FASTE[0], TOFS_FASTE[1])}>{del("mossa-tofs.png", TOFS)}</g>{del("mossa-spets.png", SPETS)}</g>{plagg}{horn}{del("mossa-kant.png", KANT)}</g>)
    }
    fn kamera(&self, _m: &M, id: &str) -> Option<[f64; 3]> { match id { "3x" | "3g" => Some([1270., 470., 0.84]), "f2" => Some([820., 560., 1.25]), "5q" => Some([1354., 770., 2.3]), "g3" | "g4" => Some([1090., 510., 1.02]), "g6" => Some([1650., 590., 1.7]), "g7" | "h2" => Some([1930., 500., 0.98]), _ => None } }
    fn lock(&self, m: &M, t: f64) -> f64 { m.lock(t) }
    fn glip(&self, m: &M, t: f64) -> f64 { let s = t - m.t0("f2"); 2.8 * e(s, 2.2, 2.6) * (1. - e(s, STANG, STANG + 0.25)) }
    fn small(&self, m: &M) -> Vec<f64> { vec![m.t0("f2") + STANG + 0.25, m.t0("3x") + NER[1], m.t0("3g") + 2.4] }
    /// väskan i älgens takt hela vägen ut: motorns stannar i bildkanten när slaget är längre än 4,4 s
    fn vaskan_x(&self, m: &M, t: f64) -> f64 { let (sl, s) = m.slag_vid(t); if sl.id == "f2" && self.glip(m, t) > 0. { VX - 3000. } else if sl.id == "f3" { fard(s - 0.8, VX, VX + 2130., 4.8, 0.4, 0.) } else { m.vaskan_x(t) } }
    fn kast(&self, _m: &M, i: usize, u: f64) -> [f64; 3] { match i { 2 => [70. * sv(u, 1.) * (1. - u), -60. * (PI * u).sin(), 170. * u + 22. * sv(u, 1.)], 4 => [0., -70. * (PI * u).sin(), 170. * u - 14. * (PI * u).sin()], 5 => [0., 0., 170. * u + 12. * sv(u, 1.)], _ => [0.; 3] } }
    fn i_facket(&self, _m: &M, i: usize, s: f64) -> [f64; 3] { if s < 0. { return match i { 2 => [40. * sv(s, 0.9), 0., 20. * sv(s, 0.9)], _ => [0.; 3] }; } match i { 1 => [0., 0., 9. * sv(s, 1.6) * (-1.3 * s).exp()], 4 => [0., -26. * bage(s, 0.9, 1.25), 5. * sv(s, 1.4) * stund(s, 0.9, 2.4, 0.3)], 5 => [0., 0., 4. * sv(s, 1.2) * (-1. * s).exp()], _ => [0.; 3] } }
    fn landljud(&self, _m: &M, i: usize) -> Option<(&'static str, f64)> { match i { 1 => Some(("slurp-6", 0.22)), 4 => Some(("noshorning-puff-1", 0.4)), 5 => Some(("slurp-4", 0.25)), _ => None } }
    fn toner(&self, m: &M) -> Vec<(f64, u8, bool)> { vec![(m.t0("1y") + VAKNAR + 0.05, 1, false)] }
    fn market(&self, m: &M, t: f64, id: &str, s: f64) -> Min {
        let lugn = -2. * (1.3 * t).sin();      // märkets egen vickning bort, så att närbilden står still
        match id { "1x" => Min { hopp: 12. * bage(s, 2.0, 2.3) + 12. * bage(s, 2.4, 2.7), ..Min::default() }, "1y" => Min { vick: lugn, ..Min::default() },
            "4b" => Min { blick: Some(0.5), ..Min::default() }, "g7" => Min { blundar: s > 8.6, kisar: e(s, 7.9, 8.5), ..Min::default() }, "h2" => Min { blundar: s > 5.6, kisar: e(s, 5.0, 5.5), ..Min::default() }, _ => { let _ = m; Min::default() } }
    }
    fn pa_market<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> { let (sl, s) = m.slag_vid(t); if sl.id == "1y" { n_nara(m, ctx, s) } else { storre(m, ctx, t, "nattlampa.png", m.f.ritad.wh, 200., 109.) } }

    /// 3x: ljuset på väggen, och skuggan mitt i det, som gör precis som älgen
    fn pa_vaggen<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = m.slag_vid(t); if sl.id != "3x" { return Svgr::empty(); }
        let k = e(s, TAND, TAND + 0.18) * (1. - e(s, SLACK, SLACK + 0.08)); if k <= 0. { return Svgr::empty(); }
        let [cx, cy, r] = RUND; let r = r * (0.9 + 0.1 * k); let lins = [VID_VASKAN[0] + 104., VID_VASKAN[1]];
        svgr!(<g opacity={k}>
            <filter id="platt" filterUnits="userSpaceOnUse" x="-600" y="-300" width="3200" height="1700"><feFlood flood-color="#8D84C6" result="f" /><feComposite in="f" in2="SourceAlpha" operator="in" /></filter>
            <clipPath id="rund"><circle cx={cx} cy={cy} r={r} /></clipPath>
            <path d={format!("M{} {} L{cx} {} L{cx} {} L{} {}Z", lins[0], lins[1] - 44., cy - r, cy + r, lins[0], lins[1] - 6.)} fill="#FFF3B8" opacity="0.3" />
            <circle cx={cx} cy={cy} r={r + 16.} fill="#FFF3B8" opacity="0.55" /><circle cx={cx} cy={cy} r={r} fill="#FFF6C9" />
            <g clip-path="url(#rund)"><g transform={format!("translate({cx} 846) scale(0.84) translate({} {})", -m.algen(t).map_or(HEMMA, |a| a.0), -MARK)} filter="url(#platt)">{m.rita_algen(ctx, t)}</g></g></g>)
    }
    fn hemma<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let mut l = Lager::default(); let hand = |i: usize| m.f.ting[i - 1].hand;
        if t >= m.t0("4q") && id != "f2" { l.bak.push(svgr!(<g>{m.skugga(STAR_KVAR[0], 893., 128., 9., 0.13)}{lampan(ctx, STAR_KVAR, 0., 1., 0.)}</g>)); }
        if let Some((p, v, at, tand)) = lampan_vid(m, id, s) { let nere = kl(0., 1., (p[1] - 600.) / 206.); l.bak.push(m.skugga(p[0], 893., 128. * nere, 9., 0.13 * nere)); l.mellan.push(lampan(ctx, p, v, at, tand)); }
        match id {
            "1x" if s >= 3.2 => { let u = (s - 3.2) / 0.75; let p = kurva(m.f.ting[0].slapp, [150., -90.], u, 120.); l.fram.push(sakbild(ctx, &m.f.ting[0], p[0], p[1], NAPP.w * NAPP.skala * ES, -300. * u, [1., 1.])); }
            "1z" if s < 0.7 => { let u = s / 0.7; let p = kurva([330., -60.], hand(1), u, 150.); l.fram.push(sakbild(ctx, &m.f.ting[0], p[0], p[1], NAPP.w * NAPP.skala * ES, -260. * (1. - u), [1., 1.])); }
            "2x" => if let Some((p, v, k)) = duken(m, s) { l.fram.push(bild(ctx, "nasduk.png", m.f.ting[1].wh, p[0], p[1], mix(DUK.w * DUK.skala * ES, DUK_B, e(s, SLAPPT, SLAPPT + 0.7) * (1. - e(s, SPARK[0], SPARK[1]))), v, [1., k], 1.)); }
            "4b" | "4x" => { let h = NB * m.f.ting[3].wh[1] / m.f.ting[3].wh[0]; let k = kikar(id, s);
                if id == "4x" && s >= HOPPAR[0] { let u = kl(0., 1., (s - HOPPAR[0]) / (HOPPAR[1] - HOPPAR[0])); if u < 1. { let p = kurva([VX, LOCK_Y - k + h / 2.], hand(4), u, 190.); let b = nosh(ctx, m, "-h", p[0], p[1] + h / 2., mix(NB, NOSH.w * NOSH.skala * ES, u), m.f.ting[3].v * u, 1. + 0.05 * (PI * u).sin()); if u < 0.22 { l.bak.push(b); } else { l.fram.push(b); } } }
                else if k > 0.5 { l.bak.push(nosh(ctx, m, "-h", VX, LOCK_Y - k + h, NB, 4. * sv(s, 0.7), 1. - 0.05 * puls(s, HOPPAR[0] - 0.3, HOPPAR[0]) * f64::from(id == "4x"))); } }
            // nudeln: från väskan ut åt höger, och sedan mellan noshörningens och älgens mun
            "5b" => { let in_ = e(s, 0.35, 0.95); let rycker = stund(s, 1.2, 4.3, 0.2); let spets = kurva([2120., 330.], [NOSH_X + 60., 724.], in_, 150.); l.mellan.push(nudel(spets, [2120., 540.], 40. + 60. * (1. - in_) - 20. * rycker, 1.6 * s * rycker, 9. * rycker + 5.)); }
            "5x" => { let h = NB * m.f.ting[3].wh[1] / m.f.ting[3].wh[0]; let upp = e(s, 3.35, 3.65) * (1. - e(s, 8.2, 8.5)); let fot = NOSH_FOT + h * (1. - upp); let nm = [NOSH_X + 0.02 * NB, fot - h * (1. - NOSH_MUN[1])]; let sug = stund(s, 5.5, PLOPP, 0.2);
                if upp > 0. { l.i_vaskan.push(nosh(ctx, m, if s < PLOPP { "-o" } else { "-h" }, NOSH_X, fot, NB, 2. * sv(s, 3.) * sug, 1. + 0.03 * sv(s, 6.) * sug - 0.05 * puls(s, 3.6, 3.9))); }
                if s < PLOPP + 0.22 { let a = m.algen(t).map(|(x, fp, _)| mun(x, &fp)).unwrap_or([2300., 530.]); let i_mun = [mix(NOSH_X + 60., nm[0] + 6., upp), mix(724., nm[1], upp)]; let slak = nyckel(s, &[(0., 26.), (2.4, 44.), (3.2, 6.), (4.4, 60.), (5.5, 60.), (PLOPP, -4.)]); let vag = 5. + 4. * sug + 4. * (1. - e(s, 2.0, 2.4));
                    if s < PLOPP { l.fram.push(nudel(i_mun, a, slak, 1.6 * s, vag)); } else { let u = (s - PLOPP) / 0.22; let mitt = [(i_mun[0] + a[0]) / 2., (i_mun[1] + a[1]) / 2.]; l.fram.push(nudel(i_mun, [mix(mitt[0], i_mun[0], u), mix(mitt[1], i_mun[1], u)], 0., 0., 4.)); l.fram.push(nudel([mix(mitt[0], a[0], u), mix(mitt[1], a[1], u)], a, 0., 0., 4.)); } } }
            // locket glipar: väskan ritas här, för motorns glipa har en lös napp i sig (motorns väska står utanför bild så länge)
            "f2" => { let g = self.glip(m, t); if g > 0. { let v = 5.5 * g; let kant = |x: f64| SKARV - (x - 70.) * v.to_radians().tan(); let h = 230. / VS * m.f.ting[3].wh[1] / m.f.ting[3].wh[0]; let del = |namn: &str| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} width="1000" height="722" />));
                let oppning = format!("M70 {SKARV} L962 {} Q978 {:.1} 946 {:.1}Z", SKARV + 6., (SKARV + kant(950.)) / 2., kant(946.));
                l.mellan.push(svgr!(<g>{m.skugga(VX + 10., V_MARK + 4., 500. * VS * 0.9, 12., 0.13)}<g transform={format!("translate({:.2} {:.2}) scale({VS})", VX - 500. * VS, V_MARK - V_FOT * VS)}><clipPath id="gap"><path d={oppning.clone()} /></clipPath>
                    <path d={oppning} fill="#C9B184" /><g clip-path="url(#gap)">{nosh(ctx, m, "-napp", 735. + 14. * sv(s, 0.6), SKARV + h * (1. - NOSH_MUN[1]) - 34. + 40. * (1. - e(s, 2.3, 2.7)), 230. / VS, 3. * sv(s, 0.6), 1.)}</g>
                    {del("vaska-bas.png")}<g transform={format!("rotate({:.2} 70 {SKARV})", -v)}>{del("vaska-lock-ut.png")}</g></g></g>)); } }
            _ => {}
        }
        l
    }

    fn ute_bak<'a>(&self, _m: &M, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        const F: [f64; 4] = [150., 20., 420., 400.];      // fönstret
        let stjarnor: Vec<Svgr<'a>> = [[270., 90., 7.], [300., 300., 6.], [335., 160., 5.], [465., 290., 7.], [400., 350., 5.]].iter().enumerate().map(|(i, [x, y, r])| svgr!(<circle cx={*x} cy={*y} r={*r} fill="#FFF3C2" opacity={0.8 + 0.2 * (1.5 * t + i as f64).sin()} />)).collect();
        svgr!(<g>
            <rect x="-2000" y="-2000" width="7000" height={2000. + GOLVKANT} fill="#F0A7B2" /><rect x="-2000" y={GOLVKANT} width="7000" height="3000" fill="#F2D3A6" />
            <rect x="-2000" y={GOLVKANT - 26.} width="7000" height="26" fill="#FBE6DC" /><path d={format!("M-2000 {GOLVKANT} H5000")} stroke="#D9A98A" stroke-width="6" />
            <rect x={F[0] - 22.} y={F[1] - 22.} width={F[2] + 44.} height={F[3] + 44.} rx="30" fill="#FFF6EA" /><rect x={F[0]} y={F[1]} width={F[2]} height={F[3]} rx="14" fill="#5B70C4" />
            {stjarnor}{bild(ctx, "mane.png", [400., 400.], 465., 128., 128., 0., [1., 1.], 1.)}
            <path d={format!("M{} {} v{} M{} {} h{}", F[0] + F[2] / 2., F[1], F[3], F[0], F[1] + F[3] / 2., F[2])} stroke="#FFF6EA" stroke-width="16" fill="none" />
            {bild(ctx, "gardiner.png", [1314., 695.], 360., 216., 760., 0., [1., 1.3], 1.)}
            <ellipse cx="1240" cy="1010" rx="900" ry="120" fill="#8FC7BE" /><ellipse cx="1240" cy="1010" rx="800" ry="96" fill="#A9D8CF" />
        </g>)
    }
    fn ute<'a>(&self, m: &M, ctx: &FFramesContext<'a, '_>, t: f64, id: &str, s: f64) -> Lager<'a> {
        let [sx, sb, sh] = SANG; let mut l = Lager::default();
        l.bak.push(svgr!(<g>{m.skugga(BORD[0], MARK - 8., 170., 11., 0.16)}{star_bild(ctx, "sangbord.png", BORD_WH, BORD[0], MARK - 10., BORD[1])}{m.skugga(sx, SANG_FOT + 2., sb * 0.49, 13., 0.16)}
            {ctx.get_image("sangen.png").map(|im| svgr!(<image href={im.href()} x={sx - sb / 2.} y={SANG_FOT - sh} width={sb} height={sh} preserveAspectRatio="none" />))}
            {bild(ctx, "kudde.png", [600., 465.], 1690., MARK - PB - 52., 340., -4., [1., 0.5], 1.)}</g>));
        // noshörningen, nappen och näsduken, var för sig ur väskan
        let vx = self.vaskan_x(m, t); let ur = [vx, MARK - 105.]; let nh = NS * m.f.ting[3].wh[1] / m.f.ting[3].wh[0]; let fot = MARK - PB + 8.; let mun_ = [NX, fot - nh * (1. - NOSH_MUN[1])];
        let g5 = if id == "g5" { s } else if t < m.t0("g5") { -9. } else { 99. }; let g6 = t - m.t0("g6");
        let a = g5 - 2.6; if a >= 0. { let u = kl(0., 1., a / 0.95); let duns = puls(a, 0.92, 1.3); let har = g5 > 5.75; let sover_ = g6 > 5.2; let and = 0.012 * (2. * PI * t / 3.2).sin() * f64::from(sover_);
            if u < 1. { let p = kurva(ur, [NX, fot - nh / 2.], u, 640.); let k = 0.85 + 0.15 * u; let b = nosh(ctx, m, "", p[0], p[1] + nh * k / 2., NS * k, 0., 1.); if u < 0.2 { l.i_vaskan.push(b); } else { l.mellan.push(b); } }
            else { l.mellan.push(m.skugga(NX, fot - 2., NS * 0.42, 8., 0.14)); l.mellan.push(nosh(ctx, m, if sover_ { "-sover" } else if har { "-napp" } else { "" }, NX, fot, NS, 1.2 * sv(t, 0.3) * f64::from(!sover_), 1. - 0.12 * duns + and - 0.05 * puls(g5, 5.72, 6.05))); } }
        let a = g5 - 4.8; if (0. ..0.95).contains(&a) { let u = a / 0.95; let p = kurva(ur, mun_, u, 640.); let b = bild(ctx, "napp-fram.png", NAPP_FRAM, p[0], p[1], NS * NAPP_DEL, 360. * (1. - u), [1., 1.], 1.); if u < 0.2 { l.i_vaskan.push(b); } else { l.mellan.push(b); } }
        let db = NS * 1.12; let dy = fot - nh * 0.13;      // under hakan, så att nappen syns
         let dukb = |x: f64, y: f64, v: f64, op: f64| bild(ctx, "nasduk.png", m.f.ting[1].wh, x, y, db, v, [1., 0.5], op);
        let a = g5 - 6.4; if (0. ..1.).contains(&a) { let b = dukb(ur[0] + 260. * a, ur[1] - 1150. * a, 14. * sv(a, 1.), 1.); if a < 0.3 { l.i_vaskan.push(b); } else { l.mellan.push(b); } }
        if g6 >= 0. { let u = kl(0., 1., (g6 - 0.2) / 1.9); let sving = sv(g6, 0.62) * (1. - u * u); l.mellan.push(dukb(NX + 90. * sving, mix(170., dy, u), 15. * sving, 1.)); }
        // täcket: hopvikt vid fotändan. Uppdraget över älgen ritas det i plagget(), och då sticker klövarna ut här, bakom det och på madrassen
        let u = self.tacket(m, t);
        if t >= m.t0("g1") && u < 0.14 { l.mellan.push(ctx.get_image("tacke.png").map(|im| svgr!(<image href={im.href()} x={VIKT[0]} y={VIKT[1]} width={VIKT[2]} height={VIKT[3]} opacity={1. - kl(0., 1., (u - 0.05) / 0.09)} preserveAspectRatio="none" />)).unwrap_or_else(Svgr::empty)); }
        if u > 0.9 { let k = if id == "g7" { e(s, TACKET[1] - 0.05, TACKET[1] + 0.45) } else { 1. };
            for (namn, [fx, fy], [x, y], v) in KLOVAR { l.mellan.push(ctx.get_image(namn).map(|im| svgr!(<g transform={format!("translate({:.2} {y}) rotate({v}) scale({ES}) translate(-{fx} -{fy})", x - 70. * (1. - k))}><image href={im.href()} width="1024" height="1024" /></g>)).unwrap_or_else(Svgr::empty)); } }
        l
    }
    /// kvällen: mjukt dämpad tills nattlampan tänds, sedan varm kring lampan
    fn over<'a>(&self, m: &M, _ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, _) = m.slag_vid(t); if sl.vy != Sidan || !m.ute(t) { return Svgr::empty(); }
        let k = e(t, m.t0("g4") + 0.55, m.t0("g4") + 0.85); let z = m.kamera(t)[2]; let [x, y] = m.skarm(t, [LX, BORD_Y - 215.]);
        svgr!(<g>
            <radialGradient id="varmt" gradientUnits="userSpaceOnUse" cx={x} cy={y} r={1500. * z}><stop offset="0%" stop-color="#FFFFFF" /><stop offset="28%" stop-color="#FFF4E2" /><stop offset="62%" stop-color="#DDD0E8" /><stop offset="100%" stop-color="#ADA3DA" /></radialGradient>
            <radialGradient id="sken" gradientUnits="userSpaceOnUse" cx={x} cy={y} r={430. * z}><stop offset="0%" stop-color="#FFE9A0" stop-opacity="0.75" /><stop offset="35%" stop-color="#FFE08A" stop-opacity="0.34" /><stop offset="100%" stop-color="#FFE08A" stop-opacity="0" /></radialGradient>
            {(k < 1.).then(|| svgr!(<rect width="1920" height="1080" fill="#B0A8DF" opacity={1. - k} style="mix-blend-mode:multiply" />))}
            {(k > 0.).then(|| svgr!(<g><rect width="1920" height="1080" fill="url(#varmt)" opacity={k} style="mix-blend-mode:multiply" /><rect width="1920" height="1080" fill="url(#sken)" opacity={k} /></g>))}</g>)
    }

    fn ljud(&self, m: &M) -> Vec<Value> {
        let at = |id: &str, s: f64| m.t0(id) + s; let kort = |fil: &str, t: f64, vol: f64, langd: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}"), "t": t, "vol": vol, "langd": langd, "fade": 0.2 });
        let mut l = vec![fx("alg-gasp-1", at("a1", 4.95), 0.6)];
        // nappen
        l.extend([0.0, 0.55, 2.9].map(|s| fx("slurp-6", at("1b", s), 0.35))); l.extend([fx("swoosh-3", at("1x", 3.2), 0.4), fx("pop-2", at("1y", 0.4), 0.5)]); l.extend([0.6, 1.0, 1.4, 1.8].map(|s| fx("slurp-5", at("1y", s), 0.3)));
        l.extend([kort("snark-pip/snark-pip-2.m4a", at("1y", 2.3), 0.15, 3.0), fx("plopp-1", at("1y", VAKNAR), 0.8), fx("pop-1", at("1z", 0.7), 0.5), fx("alg-hihi-1", at("1z", 1.1), 0.5)]);
        // näsduken
        l.extend([fx("alg-gasp-2", at("2b", 0.1), 0.7), fx("klad-sus-1", at("2x", SLAPPT), 0.4), fx("landa-mjuk-2", at("2x", 5.0), 0.5), fx("puff-2", at("2x", PUFF[0]), 0.5), fx("klad-sus-1", at("2x", SPARK[0]), 0.4), fx("boing-2", at("2x", SPARK[0]), 0.3)]);
        // ficklampan och skuggan
        l.extend([fx("lampa-klick-4", at("3b", 0.5), 0.9), fx("landa-mjuk-1", at("3x", NER[1]), 0.6), fx("lampa-klick-4", at("3x", TAND), 1.0), fx("alg-oj-1", at("3x", 2.5), 0.5), fx("alg-hihi-1", at("3x", 5.5), 0.5), fx("lampa-klick-4", at("3x", SLACK), 0.8), fx("landa-mjuk-1", at("3g", 2.4), 0.5)]);
        // noshörningen kikar upp och dyker
        l.extend([("4b", 0.55), ("4b", 1.6), ("4x", 1.95), ("4x", 4.35), ("4x", 6.4)].map(|(id, s)| fx("pop-3", at(id, s), 0.45))); l.extend([("4b", 3.75), ("4x", 3.05), ("4x", 5.45)].map(|(id, s)| fx("swoosh-3", at(id, s), 0.2))); l.extend([fx("alg-hmm-1", at("4x", 1.7), 0.5), fx("boing-1", at("4x", HOPPAR[0]), 0.4), fx("noshorning-puff-1", at("4x", HOPPAR[1]), 0.5), fx("noshorning-puff-2", at("4d", 1.85), 0.4)]);
        // nudeln
        l.extend([fx("swoosh-1", at("5b", 0.35), 0.35), fx("slurp-3", at("5b", 0.75), 0.6), fx("slurp-4", at("5b", 3.3), 0.6), fx("slurp-5", at("5x", 0.6), 0.5), fx("pop-3", at("5x", 3.4), 0.5), fx("alg-oj-1", at("5x", 3.75), 0.4), fx("slurp-3", at("5x", 5.6), 0.2), fx("slurp-4", at("5x", 6.65), 0.5), fx("plopp-1", at("5x", PLOPP), 0.8)]);
        // glipan
        l.extend([fx("pop-1", at("f2", 2.3), 0.4), fx("slurp-6", at("f2", 2.4), 0.35), fx("lampa-klick-2", at("f2", STANG + 0.22), 0.6), fx("fniss-4", at("f2", 5.6), 0.3)]);
        // sovrummet
        l.extend([fx("lampa-klick-4", at("g4", 0.55), 1.0), fx("tindra-3", at("g4", 0.75), 0.3), fx("boing-2", at("g5", 2.6), 0.4), fx("noshorning-puff-1", at("g5", 3.55), 0.15), fx("boing-3", at("g5", 4.8), 0.4), fx("slurp-6", at("g5", 6.45), 0.35), fx("klad-sus-1", at("g5", 6.4), 0.4), fx("klad-sus-1", at("g6", 0.3), 0.35)]);
        l.extend([fx("alg-gasp-2", at("g7", 2.75), 0.6), fx("landa-mjuk-2", at("g7", 2.2), 0.4), fx("lagga-sig-1", at("g7", 4.8), 0.4), fx("slurp-6", at("g7", 9.5), 0.25), kort("snark-pip/snark-pip-2.m4a", at("g7", 8.6), 0.3, 1.8), fx("godnatt-pling-1", at("h2", 4.6), 0.35)]);
        l
    }
}
const NOSH_MUN: [f64; 2] = [0.49, 0.55];   // munnen i noshörningens bild, som del av bredden och höjden
const NAPP_DEL: f64 = 0.36;               // nappens bredd i dess mun, som del av noshörningens
const BORD_WH: [f64; 2] = [700., 586.];
const VIKT: [f64; 4] = [2335., MARK - PB - 90., 230., 96.];      // täcket hopvikt vid fotändan: [x, y, bredd, höjd]
const OVER: [f64; 4] = [1878.7, 249.3, 602., 572.];      // täcket över älgen, ur Flow-bilden av scenen (n/filt.py)
const KLOVAR: [(&str, [f64; 2], [f64; 2], f64); 2] = [("ella-leg-r.png", [603., 900.], [2504., 606.], -98.), ("ella-leg-l.png", [434., 900.], [2482., 652.], -84.)];      // klövarna under täckets ände: bild, klöven i den, plats, vinkel
// nattmössans lösa delar i riggen: rutorna och var de sitter fast (n/matt.py)
const KANT: [f64; 4] = [332.7, 187.5, 379.8, 136.3];
const SPETS: [f64; 4] = [685.3, 195.2, 232.7, 431.0];
const TOFS: [f64; 4] = [837.5, 602.6, 106.1, 147.6];
const SPETS_FASTE: [f64; 2] = [763.0, 272.5];
const TOFS_FASTE: [f64; 2] = [893.9, 611.9];
const SOV_ANSIKTE: f64 = 34.;      // samma som i ella.rs
