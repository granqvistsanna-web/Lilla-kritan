//! 125 Älgen dukar till fika. Stillbilderna före animatiken (grind 2): bildruta n är bild n ur manuset.
//! Från sidan är världen i älgens riggpx, marken på y 0 och y uppåt negativt. Uppifrån och arket är skärmens px.
//! Rendera: bash prov.sh
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir, svgr};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{ella, fagel, klistermarke::{self, Marke}, kritan_ritar, rigg::{Ansikte, Pose, Rigg}, v2};
use std::process::ExitCode;

include_media_dir!(pub struct Bilder, "media");
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;
const ANTAL: usize = 12;

/// Alla djur har samma kroppshöjd (fötterna till hjässan, format/bildutsnitt.md): älgens 695 riggpx är måttet.
#[derive(Clone, Copy, PartialEq)]
enum Djur { Rav, Gris, Alg }
use Djur::*;
impl Djur {
    /// (skala mot älgen, fötternas y i riggen, ansiktets mitt i riggen, underläggets färg)
    fn tal(self) -> (f64, f64, [f64; 2], &'static str) {
        match self { Rav => (695. / 740., 925., [510., 400.], "#9CCB8E"), Gris => (695. / 757., 937., [510., 410.], "#C9B6EC"), Alg => (1., ella::FOTTER, [511., 385.], "#8CB7E0") }
    }
}
/// från sidan: var djuren står (räven, grisen, älgen), helbilden och golvets saker
const X: [f64; 3] = [-620., 0., 620.];
const HEL: [f64; 3] = [0., -330., 0.62];
const FAGELGUL: &str = "#F2C14E";
/// uppifrån: underläggens mitt, brickornas rad, underläggens rad och raden med det som inte är utdelat
const OX: [f64; 4] = [590., 1000., 1410., 1735.];
const BY: f64 = 185.;
const UY: f64 = 550.;
const RY: f64 = 905.;

struct Fig { f: Ansikte, p: Pose, x: f64, y: f64 }
fn fig(r: &Rigg, min: &str, pose: &str, x: f64) -> Fig { Fig { f: r.uttryck(min), p: r.pose(pose), x, y: 0. } }

/// djuret med fötterna i (q.x, q.y), k gånger sin vanliga storlek
fn djur<'a>(c: C<'_, 'a, '_>, d: Djur, q: &Fig, k: f64, z: f64) -> S<'a> {
    let (s0, fot, ..) = d.tal(); let s = s0 * k;
    let inne = match d {
        Alg => ella::rita_med(c, &q.f, &q.p, s * z, 0., v2::VB, &Default::default()),
        Rav => v2::rita_med("raven-rut", c, &q.f, &q.p, s * z, 0., v2::VB, &Default::default()).expect("räven"),
        Gris => v2::rita_med("grisen-greta", c, &q.f, &q.p, s * z, 0., v2::VB, &Default::default()).expect("grisen"),
    };
    svgr!(<g transform={format!("translate({} {}) scale({s}) translate({} {})", q.x, q.y, v2::VB.0 - 512., v2::VB.1 - fot)}>{inne}</g>)
}
/// en bild: bildens punkt (px, py) på (x, y), vriden v grader, med vit kant
#[allow(clippy::too_many_arguments)]
fn sak<'a>(c: C<'_, 'a, '_>, id: &str, fil: &str, [px, py]: [f64; 2], [x, y]: [f64; 2], s: f64, v: f64, z: f64) -> S<'a> {
    let im = c.get_image(fil).unwrap_or_else(|| panic!("bilden saknas: {fil}"));
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    svgr!(<g transform={format!("translate({x} {y}) rotate({v}) scale({s}) translate({} {})", -160. - px, -160. - py)}>{v2::ram(id, (-160., -160., w + 320., h + 320.), s * z, 0., svgr!(<image href={im.href()} width={w} height={h} />))}</g>)
}
/// från sidan: tallriken (nederkanten i x, y; 300 bred), muggen (botten i x, y; 150 bred) och bullen (botten i x, y; 150 bred)
fn tallrik<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, z: f64) -> S<'a> { sak(c, id, "tallrik.png", [496., 545.], [x, y], 300. / 992., 0., z) }
fn mugg<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, v: f64, z: f64) -> S<'a> { sak(c, id, "muggen.png", [330., 655.], [x, y], 150. / 804., v, z) }
fn bulle<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, w: f64, z: f64) -> S<'a> { sak(c, id, "kanelbulle-v3.png", [403., 780.], [x, y], w / 807., 0., z) }
/// fågeln med fötterna i (x, y), näbben åt vänster, lutad v grader framåt
fn fageln<'a>(c: C<'_, 'a, '_>, x: f64, y: f64, s: f64, v: f64, blink: f64) -> S<'a> {
    svgr!(<g transform={format!("translate({x} {y}) rotate({}) scale({} {s}) translate(-400 -689)", -v, -s)}>{fagel::fagel(c, fagel::Farg::Rod, &fagel::Lage { blink, ..Default::default() })}</g>)
}

/// väggen (vaggen.py) efter sig själv i hela bilden och kritstrecket i nederkanten, som i 118
fn vaggen<'a>(c: C<'_, 'a, '_>, [cx, cy, z]: [f64; 3]) -> S<'a> {
    const W: f64 = 2664.;
    const H: f64 = 1888.;
    let im = c.get_image("vagg-gul.png").expect("väggen");
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    let (i0, i1) = (((cx - 960. / z) / W).floor() as i32, ((cx + 960. / z) / W).floor() as i32);
    let j1 = ((-70. - (cy - 540. / z)) / H).ceil().max(1.) as i32;
    let mut l: Vec<S<'a>> = vec![];
    for i in i0..=i1 { for j in (1..=j1).rev() { l.push(svgr!(<image href={im.href()} x={i as f64 * W} y={-70. - j as f64 * H} width={w} height={h} />)); } }
    let st = c.get_image("streck-gul.png").expect("strecket");
    for i in i0..=i1 { l.push(svgr!(<image href={st.href()} x={i as f64 * W} y="-128" width={st.metadata.width as f64} height={st.metadata.height as f64} />)); }
    svgr!(<g>{l}</g>)
}
/// duken på golvet (en randig oval) med ett underlägg framför varje djur, och djurens skuggor
fn duken<'a>(platser: usize) -> S<'a> {
    let rander: Vec<S<'a>> = (-9..=9).map(|i| svgr!(<rect x={i as f64 * 140. - 35.} y="-60" width="70" height="420" fill="#F3A68F" opacity="0.75" />)).collect();
    let under: Vec<S<'a>> = [Rav, Gris, Alg].iter().take(platser).enumerate().map(|(i, d)| svgr!(<g><rect x={X[i] - 205.} y="112" width="410" height="128" rx="34" fill={d.tal().3} />
        <rect x={X[i] - 190.} y="124" width="380" height="104" rx="26" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity="0.6" /></g>)).collect();
    let skuggor: Vec<S<'a>> = X.iter().map(|x| svgr!(<ellipse cx={*x} cy="-2" rx="215" ry="24" fill="#000" opacity="0.1" />)).collect();
    svgr!(<g><clipPath id="duk"><ellipse cx="0" cy="150" rx="1210" ry="186" /></clipPath>
        <g filter="url(#rugg)"><ellipse cx="0" cy="158" rx="1214" ry="188" fill="#000" opacity="0.07" /><ellipse cx="0" cy="150" rx="1210" ry="186" fill="#FFF6E4" />
            <g clip-path="url(#duk)">{rander}</g>{under}</g>{skuggor}</g>)
}

// ---- uppifrån ----
fn underlagg<'a>(x: f64, w: f64, h: f64, farg: &'static str) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><rect x={x - w / 2.} y={UY - h / 2. + 7.} width={w} height={h} rx="36" fill="#000" opacity="0.08" /><rect x={x - w / 2.} y={UY - h / 2.} width={w} height={h} rx="36" fill={farg} />
        <rect x={x - w / 2. + 16.} y={UY - h / 2. + 16.} width={w - 32.} height={h - 32.} rx="24" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity="0.6" /></g>)
}
fn tallrik_ovan<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><circle cx={x} cy={y + 6.} r={r + 8.} fill="#000" opacity="0.1" /><circle cx={x} cy={y} r={r + 8.} fill="#fff" /><circle cx={x} cy={y} r={r} fill="#8EC3E6" />
        <circle cx={x} cy={y} r={r * 0.87} fill="#FFF4E2" /><circle cx={x} cy={y} r={r * 0.56} fill="none" stroke="#EFE2C8" stroke-width="4" /></g>)
}
/// platsen där en tallrik fattas: en svag siluett
fn tallrik_sil<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    svgr!(<g filter="url(#rugg)"><circle cx={x} cy={y} r={r} fill="#FFF4E2" opacity="0.45" /><circle cx={x} cy={y} r={r * 0.93} fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 16" stroke-linecap="round" opacity="0.8" /></g>)
}
fn mugg_ovan<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    let ora = |extra: f64, farg: &'static str| svgr!(<rect x={x + r * 0.7 - extra} y={y - r * 0.27 - extra} width={r * 0.85 + 2. * extra} height={r * 0.54 + 2. * extra} rx={r * 0.22 + extra} fill={farg} />);
    svgr!(<g filter="url(#rugg)"><circle cx={x} cy={y + 5.} r={r + 7.} fill="#000" opacity="0.1" />{ora(7., "#fff")}<circle cx={x} cy={y} r={r + 7.} fill="#fff" />{ora(0., "#EE6F57")}
        <circle cx={x} cy={y} r={r} fill="#EE6F57" /><circle cx={x} cy={y} r={r * 0.74} fill="#D9573F" /><circle cx={x - r * 0.12} cy={y + r * 0.1} r={r * 0.6} fill="#F6E7D0" /></g>)
}
fn bulle_ovan<'a>(c: C<'_, 'a, '_>, id: &str, x: f64, y: f64, w: f64) -> S<'a> { sak(c, id, "kanelbulle-v3.png", [403., 398.], [x, y], w / 807., 0., 1.) }
/// djurets ansikte i en rund bricka; vick: brickan lutar och har små streck på var sida (den som blev utan)
fn bricka<'a>(c: C<'_, 'a, '_>, r: &[Rigg; 3], i: usize, vick: bool) -> S<'a> {
    let (x, rad) = (OX[i], 82.);
    let inne = if i == 3 { fageln(c, x + 4., BY + 52., 0.19, 0., 0.) } else {
        let d = [Rav, Gris, Alg][i]; let (s0, fot, [hx, hy], _) = d.tal(); let k = 0.3 / s0;
        let q = Fig { f: r[i].uttryck(if vick { "ledsen" } else { "glad" }), p: r[i].pose0(), x: x - (hx - 512.) * 0.3, y: BY - (hy - fot) * 0.3 };
        djur(c, d, &q, k, 1.) };
    let farg = if i == 3 { FAGELGUL } else { [Rav, Gris, Alg][i].tal().3 };
    let (id, url) = (format!("bricka{i}"), format!("url(#bricka{i})"));
    let streck = if vick { svgr!(<path d={format!("M{} {} q-14 22 0 44 M{} {} q-12 30 0 60 M{} {} q14 22 0 44 M{} {} q12 30 0 60", x - 106., BY - 22., x - 126., BY - 30., x + 106., BY - 22., x + 126., BY - 30.)}
        fill="none" stroke="#8A6A3A" stroke-width="6" stroke-linecap="round" opacity="0.75" />) } else { Svgr::empty() };
    svgr!(<g>{streck}<g transform={format!("rotate({} {x} {BY})", if vick { -7. } else { 0. })}><clipPath id={id}><circle cx={x} cy={BY} r={rad} /></clipPath>
        <circle cx={x} cy={BY + 5.} r={rad + 8.} fill="#000" opacity="0.1" /><circle cx={x} cy={BY} r={rad + 8.} fill="#fff" /><circle cx={x} cy={BY} r={rad} fill={farg} />
        <g clip-path={url}>{inne}</g></g></g>)
}
/// kritans streck från saken till brickan
fn streck<'a>(x: f64, fran: f64) -> S<'a> {
    let d = format!("M{} {} Q{} {} {} {}", x - 5., fran, x + 9., (fran + BY + 96.) / 2., x, BY + 96.);
    svgr!(<g fill="none" stroke-linecap="round" filter="url(#rugg)"><path d={d.clone()} stroke="#fff" stroke-width="17" opacity="0.85" /><path d={d} stroke="#5B3A29" stroke-width="9" /></g>)
}
fn marke<'a>(n: u8, x: f64, y: f64, d: f64, tilt: f64) -> S<'a> { klistermarke::klistermarke(9., &Marke { x, y, d, t0: 0., t1: 1e6, siffra: n, tilt, rit_fran: 0. }) }
/// det vända märket i gisspausen
fn fraga<'a>(x: f64, y: f64, d: f64) -> S<'a> {
    svgr!(<g>{klistermarke::skiva(9., x, y, d, 0., 1e6, "#F6DC94", 4., false)}
        <text x={x} y={y + d * 0.2} text-anchor="middle" font-family="Fredoka" font-weight="600" font-size={d * 0.58} fill="#6B3F1D" transform={format!("rotate(4 {x} {y})")}>{"?"}</text></g>)
}
/// uppifrån, grunden: underläggen med brickor (platser 3 eller 4), tallrikarna (vilka som ligger där) och märket för dem som fikar
fn bordet<'a>(c: C<'_, 'a, '_>, r: &[Rigg; 3], platser: usize, tallrikar: [bool; 3], vick: Option<usize>) -> Vec<S<'a>> {
    let mut l: Vec<S<'a>> = vec![];
    for i in 0..platser {
        if i == 3 { l.push(underlagg(OX[3], 210., 230., FAGELGUL)); } else { l.push(underlagg(OX[i], 350., 360., [Rav, Gris, Alg][i].tal().3)); }
        if i < 3 { l.push(if tallrikar[i] { tallrik_ovan(OX[i] - 30., UY + 26., 118.) } else { tallrik_sil(OX[i] - 30., UY + 26., 118.) }); }
        l.push(bricka(c, r, i, vick == Some(i)));
    }
    l.push(marke(platser as u8, 190., BY, 210., -5.));
    l
}

enum Bak { Rum([f64; 3]), Duk, Papper }
struct Prov { r: [Rigg; 3] }
impl Prov {
    /// bild n: bakgrunden, världens lager bakifrån och fram, och det som sitter på skärmen
    fn prov<'a>(&self, c: C<'_, 'a, '_>, n: usize) -> (Bak, Vec<S<'a>>, Vec<S<'a>>) {
        let r = &self.r;
        let (rr, rg, ra) = (&r[0], &r[1], &r[2]);
        // de tre på rad; min: uttrycken, titt: gästernas blick
        let trion = |z: f64, min: [&str; 3], titt: [f64; 2]| -> (Fig, Fig, Fig) {
            let (mut a, mut b, e) = (fig(rr, min[0], "neutral", X[0]), fig(rg, min[1], "neutral", X[1]), fig(ra, min[2], "neutral", X[2]));
            a.f.titt = titt; b.f.titt = titt; let _ = z; (a, b, e) };
        let dukat = |z: f64, tallrikar: usize, muggar: usize, bullar: usize| -> Vec<S<'a>> {
            let mut l = vec![];
            for i in 0..3 {
                if i < tallrikar { l.push(tallrik(c, &format!("t{i}"), X[i] - 30., 226., z)); }
                if i < bullar { l.push(bulle(c, &format!("b{i}"), X[i] - 30., 206., 150., z)); }
                if i < muggar { l.push(mugg(c, &format!("m{i}"), X[i] + 128., 222., 0., z)); }
            }
            l };
        match n {
            0 => { let z = HEL[2];   // a4: tre djur
                let (a, b, e) = trion(z, ["glad", "glad", "jatteglad"], [0., 0.]);
                (Bak::Rum(HEL), vec![duken(3), djur(c, Rav, &a, 1., z), djur(c, Gris, &b, 1., z), djur(c, Alg, &e, 1., z)], vec![marke(3, 190., 175., 230., -5.)]) }
            1 => { let z = HEL[2];   // 1c: älgen kommer in med två tallrikar
                let (a, b, mut e) = trion(z, ["nyfiken", "glad", "mallig"], [9., 0.]);
                (e.f, e.p) = ra.satt(&e.f, &e.p, 0, 50., 1.); e.x = X[2] + 60.;
                let h = ra.tass(0, 50.); let (hx, hy) = (e.x + h[0] - 512., h[1] - ella::FOTTER - 22.);
                (Bak::Rum(HEL), vec![duken(3), djur(c, Rav, &a, 1., z), djur(c, Gris, &b, 1., z), djur(c, Alg, &e, 1., z),
                    tallrik(c, "s1", hx - 6., hy, z), tallrik(c, "s2", hx + 5., hy - 34., z)], vec![marke(3, 190., 175., 230., -5.)]) }
            2 => { let mut l = bordet(c, r, 3, [true, true, false], None);   // 1q: räcker tallrikarna? (gisspaus)
                l.push(fraga(190., UY, 210.)); (Bak::Duk, vec![], l) }
            3 => { let mut l = bordet(c, r, 3, [true, true, false], Some(2));   // 1r: två tallrikar, det räcker inte
                l.push(streck(OX[0] - 30., UY - 96.)); l.push(streck(OX[1] - 30., UY - 96.)); l.push(marke(2, 190., UY, 210., 4.));
                l.push(kritan_ritar::krita_bild(c, OX[1] - 30., BY + 96., 125., 0.62)); (Bak::Duk, vec![], l) }
            4 => { let z = 0.9;   // 1x: älgen har ingen tallrik
                let (_, mut b, mut e) = trion(z, ["glad", "glad", "overraskad"], [10., 2.]); e.f.titt = [-3., 13.]; b.f.titt = [10., 6.];
                let mut l = vec![duken(3), djur(c, Gris, &b, 1., z), djur(c, Alg, &e, 1., z)]; l.extend(dukat(z, 2, 0, 0));
                (Bak::Rum([470., -330., z]), l, vec![]) }
            5 => { let z = HEL[2];   // 2c: muggarna hänger på hornen
                let (a, b, mut e) = trion(z, ["overraskad", "overraskad", "stolt"], [10., -9.]); e.f.titt = [-6., -4.];
                let hy = -ella::FOTTER;
                let mut l = vec![duken(3), djur(c, Rav, &a, 1., z), djur(c, Gris, &b, 1., z), djur(c, Alg, &e, 1., z)];
                for (i, (x, y, v)) in [(318., 300., -14.), (512., 250., 4.), (706., 300., 14.)].iter().enumerate() { l.push(mugg(c, &format!("h{i}"), e.x + x - 512., hy + y, *v, z)); }
                l.extend(dukat(z, 3, 0, 0));
                (Bak::Rum(HEL), l, vec![marke(3, 190., 175., 230., -5.)]) }
            6 => { let mut l = bordet(c, r, 3, [true; 3], None);   // 2r: tre muggar, en till var och en
                for i in 0..3 { l.push(streck(OX[i] + 118., RY - 64.)); l.push(mugg_ovan(OX[i] + 104., RY, 52.)); }
                l.push(marke(3, 190., UY, 210., 4.)); (Bak::Duk, vec![], l) }
            7 => { let mut l = bordet(c, r, 3, [true; 3], None);   // 3r: fyra bullar, en över
                for i in 0..3 { l.push(mugg_ovan(OX[i] + 108., UY - 112., 46.)); l.push(bulle_ovan(c, &format!("b{i}"), OX[i] - 30., UY + 26., 150.)); l.push(streck(OX[i] - 30., UY - 62.)); }
                l.push(tallrik_ovan(OX[3] - 20., RY - 60., 112.)); l.push(bulle_ovan(c, "b3", OX[3] - 20., RY - 60., 150.));
                l.push(svgr!(<path d={format!("M{} {} q-16 34 0 68 M{} {} q16 34 0 68", OX[3] - 152., RY - 94., OX[3] + 112., RY - 94.)} fill="none" stroke="#8A6A3A" stroke-width="6" stroke-linecap="round" opacity="0.75" />));
                l.push(marke(4, 190., UY, 210., 4.)); (Bak::Duk, vec![], l) }
            8 | 9 => { let z = if n == 8 { HEL[2] } else { 1.5 };   // v2: en liten fågel, och v3: fågeln blir lite ledsen
                let (mut a, mut b, mut e) = trion(z, ["glad", "glad", "overraskad"], [10., -8.]); e.f.titt = [7., -13.]; e.p.upp = 0.5;
                if n == 9 { e.f = Ansikte { titt: [7., -13.], ..ra.uttryck("nyfiken") }; a.f.titt = [10., -4.]; b.f.titt = [10., -4.]; }
                let mut l = vec![duken(3), djur(c, Rav, &a, 1., z), djur(c, Gris, &b, 1., z), djur(c, Alg, &e, 1., z)];
                l.push(fageln(c, e.x + 196., -ella::FOTTER + 158., 0.2, if n == 9 { 16. } else { 0. }, if n == 9 { 0.45 } else { 0. }));
                l.extend(dukat(z, 3, 3, 3)); l.push(tallrik(c, "fat", 1010., 150., z)); l.push(bulle(c, "sista", 1010., 130., 150., z));
                (Bak::Rum(if n == 8 { HEL } else { [760., -560., z] }), l, if n == 8 { vec![marke(3, 190., 175., 230., -5.)] } else { vec![] }) }
            10 => { let mut l = bordet(c, r, 4, [true; 3], None);   // v6: fyra bullar, fyra som fikar
                for i in 0..3 { l.push(mugg_ovan(OX[i] + 108., UY - 112., 46.)); l.push(bulle_ovan(c, &format!("b{i}"), OX[i] - 30., UY + 26., 150.)); l.push(streck(OX[i] - 30., UY - 62.)); }
                l.push(bulle_ovan(c, "b3", OX[3], UY + 10., 150.)); l.push(streck(OX[3], UY - 78.));
                l.push(marke(4, 190., UY, 210., 4.)); (Bak::Duk, vec![], l) }
            _ => { let mut l: Vec<S<'a>> = vec![];   // s1: arket
                for (i, x) in [480., 960., 1440.].iter().enumerate() {
                    l.push(klistermarke::skiva(9., *x, 430., 400., 0., 1e6, ["#BFE0D2", "#F6C9BD", "#F7D98B"][i], [-3., 2., -2.][i], false));
                    let p: &[(f64, f64)] = if i == 2 { &[(-72., -66.), (72., -66.), (-72., 74.), (72., 74.)] } else { &[(-78., -52.), (78., -52.), (0., 78.)] };
                    for (j, (dx, dy)) in p.iter().enumerate() { l.push(match i { 0 => tallrik_ovan(x + dx, 430. + dy, 62.), 1 => mugg_ovan(x + dx - 12., 430. + dy, 48.), _ => bulle_ovan(c, &format!("a{j}"), x + dx, 430. + dy, 124.) }); }
                    l.push(marke([3, 3, 4][i], *x, 770., 170., [4., -4., 3.][i]));
                }
                (Bak::Papper, vec![], l) }
        }
    }
}
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }
impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(ANTAL) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (bak, varld, skarm) = self.prov(ctx, frame.index);
        let textur = ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />));
        let botten = match bak {
            Bak::Rum([cx, cy, z]) => svgr!(<g transform={format!("translate(960 540) scale({z}) translate({} {})", -cx, -cy)}>{vaggen(ctx, [cx, cy, z])}{varld}</g>),
            // uppifrån: en ljus ton av väggens gula med svaga ränder, som en duk
            Bak::Duk => { let rander: Vec<Svgr<'a>> = (0..14).map(|i| svgr!(<rect x={i as f64 * 150. - 30.} y="0" width="75" height="1080" fill="#F8E0A2" opacity="0.6" />)).collect();
                svgr!(<g><rect width="1920" height="1080" fill="#FBEBC2" />{rander}</g>) }
            Bak::Papper => Svgr::empty(),
        };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            <defs><filter id="rugg" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5" /><feDisplacementMap in="SourceGraphic" scale="4" /></filter></defs>
            <rect width="1920" height="1080" fill="#FAF8F2" />{botten}{textur}{skarm}
        </svg>)
    }
}

fn main() -> ExitCode {
    let bilder = Bilder::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    let r = [v2::rigg("raven-rut").expect("rävens rigg"), v2::rigg("grisen-greta").expect("grisens rigg"), Rigg::ella()];
    cli::new(&Prov { r }, RenderOptions { media: Some(&bilder), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
