//! Jordgubbsriggen (assets/karaktarer/jordgubben-jossan/premium/uttryck.html) i Rust: en frukt utan armar, ansiktet ritat i kod,
//! fötterna är benen. Figuren är data (figurer/*.json), uttrycken och poserna är riggens (rigg.json ur hamta.mjs).
//! Utelämnat: jackan, `fryser`, gången (bara armar), klappgnistan och riggens markskugga (ABC-scenen har en egen).
//! Den vita kanten är inbakad i bilderna, som i ABC-scenen: inget filter här, och ingen line boil.
use fframes::{FFramesContext, Svgr};
use kritan::rigg::{self, Blinka, Rigg, kl, mix, mix2, mjuk};
use serde_json::Value;
use std::f64::consts::PI;
use std::ops::{Deref, DerefMut};

pub const JORDGUBBEN: &str = include_str!("../figurer/jordgubben.json");
pub const QUICHEN: &str = include_str!("../figurer/quichen.json");
pub const WIENERBRODET: &str = include_str!("../figurer/wienerbrodet.json");
const RIGG: &str = include_str!("../rigg.json");

/// Riggens ansikte (alla fält nås direkt: f.lock …) och tårarna [styrka, fas], som kritans Ansikte saknar
#[derive(Clone, Debug)]
pub struct Ansikte { pub bas: rigg::Ansikte, pub tar: [f64; 2] }
impl Deref for Ansikte { type Target = rigg::Ansikte; fn deref(&self) -> &rigg::Ansikte { &self.bas } }
impl DerefMut for Ansikte { fn deref_mut(&mut self) -> &mut rigg::Ansikte { &mut self.bas } }

/// Riggens pose (alla fält nås direkt: p.luta …) och det nya `sitter` 0–1
#[derive(Clone, Debug)]
pub struct Pose { pub bas: rigg::Pose, pub sitter: f64 }
impl Deref for Pose { type Target = rigg::Pose; fn deref(&self) -> &rigg::Pose { &self.bas } }
impl DerefMut for Pose { fn deref_mut(&mut self) -> &mut rigg::Pose { &mut self.bas } }

struct Ben { bild: String, led: (f64, f64) }
/// hur figuren sitter vid sitter 1: kroppen ner (px), benen vridna utåt (grader), isär (px), deras höjd (px, + ner; sulorna
/// ska landa på golvet) och längd (1 = som stående, mindre = förkortade, pekar framåt)
struct Sitt { sank: f64, vrid: f64, ut: f64, y: f64, langd: f64 }

pub struct Frukt {
    rigg: Rigg,
    blink: Blinka,
    mitt: f64,
    pub fotter: f64,
    kropp: String,
    ben: [Ben; 2],
    sula: Option<String>,   // sittande: fotsulan mot tittaren (mitt i sin bild) i stället för benet, som annars visar sin rot
    ogon: [[f64; 2]; 2],
    kinder: [[f64; 2]; 2],
    mun_y: f64,
    mun_bredd: f64,
    sitt: Sitt,
    farg: [String; 4],   // LINJE, MUNLINJE, MUNFARG, KIND
}

fn tal(v: &Value) -> f64 { v.as_f64().expect("tal i figurens JSON") }
fn par(v: &Value) -> [f64; 2] { [tal(&v[0]), tal(&v[1])] }
fn text(v: &Value) -> String { v.as_str().expect("text i figurens JSON").to_string() }
fn f3(x: f64) -> String { format!("{:.3}", x) }

impl Frukt {
    /// `json`: figurens tal (figurer/jordgubben.json). `blink`: eget frö per figur för blinkningen och vilans blickar (ABC: 43).
    pub fn ny(json: &str, blink: u32) -> Self {
        let d: Value = serde_json::from_str(json).expect("figurens JSON");
        let mut r: Value = serde_json::from_str(RIGG).expect("rigg.json");
        r["blick"] = blink.into();
        let ben = |v: &Value| { let l = par(&v["led"]); Ben { bild: text(&v["bild"]), led: (l[0], l[1]) } };
        let s = &d["sitter"];
        Frukt {
            farg: ["LINJE", "MUNLINJE", "MUNFARG", "KIND"].map(|n| text(&r[n])),
            rigg: Rigg::ny(&r.to_string(), blink),
            blink: Blinka::new(blink),
            mitt: tal(&d["storlek"]) / 2.,
            fotter: tal(&d["fotter"]),
            kropp: text(&d["kropp"]),
            ben: [ben(&d["ben_v"]), ben(&d["ben_h"])],
            sula: d["sula"].as_str().map(String::from),
            ogon: [par(&d["ogon"][0]), par(&d["ogon"][1])],
            kinder: [par(&d["kinder"][0]), par(&d["kinder"][1])],
            mun_y: tal(&d["mun_y"]),
            mun_bredd: tal(&d["mun_bredd"]),
            sitt: Sitt { sank: tal(&s["sank"]), vrid: tal(&s["vrid"]), ut: tal(&s["ut"]), y: tal(&s["y"]), langd: tal(&s["langd"]) },
        }
    }

    // ---------- uttryck och poser ----------
    pub fn uttryck(&self, namn: &str) -> Ansikte {
        let tar = self.rigg.d["UTTRYCK"][namn].get("tar").unwrap_or(&self.rigg.d["NEUTRAL"]["tar"]);
        Ansikte { bas: self.rigg.uttryck(namn), tar: par(tar) }
    }
    pub fn pose0(&self) -> Pose { Pose { bas: self.rigg.pose0(), sitter: 0. } }
    pub fn pose(&self, namn: &str) -> Pose { Pose { bas: self.rigg.pose(namn), sitter: self.rigg.d["POSER"][namn]["sitter"].as_f64().unwrap_or(0.) } }
    pub fn blanda(&self, a: &Ansikte, b: &Ansikte, k: f64) -> Ansikte { Ansikte { bas: self.rigg.blanda(&a.bas, &b.bas, k), tar: mix2(a.tar, b.tar, kl(0., 1., k)) } }
    pub fn blanda_pose(&self, a: &Pose, b: &Pose, k: f64) -> Pose { Pose { bas: self.rigg.blanda_rak(&a.bas, &b.bas, k), sitter: mix(a.sitter, b.sitter, kl(0., 1., k)) } }
    pub fn blinka(&self, f: &Ansikte, t: f64) -> Ansikte { Ansikte { bas: self.blink.bl(&f.bas, t), tar: f.tar } }

    // ---------- rörelser ----------
    /// ROR.hoppa: 2,4 s (huk, i luften 0,35–1,35, landning)
    pub fn hoppa(&self, t: f64) -> (Ansikte, Pose) {
        let k = t % 2.4;
        let l = if k > 0.35 && k < 1.35 { k - 0.35 } else { -1. };
        let (lyft, sy, sx, arm, fot, glad) = if l >= 0. {
            let kant = mjuk(kl(0., 1., l / 0.1)) * mjuk(kl(0., 1., (1. - l) / 0.1));
            let fart = (1. - 2. * l).abs() * kant;
            (-4. * 220. * l * (1. - l), 0.1 * fart, -0.075 * fart, 4. * (PI * l).sin() * kant, -30. * kant, kant)
        } else {
            let tryck = if k <= 0.35 { (k / 0.35 * PI).sin() } else { (kl(0., 1., (k - 1.35) / 0.3) * PI).sin() };
            (0., -0.12 * tryck, 0.1 * tryck, -12. * tryck, 0., 0.)
        };
        let mut p = self.pose0();
        p.lyft = lyft; p.strack = sy; p.bred = sx; p.armar = [arm, arm]; p.ben_y = [fot, fot];
        (self.blinka(&self.blanda(&self.uttryck("glad"), &self.uttryck("jatteglad"), glad), t), p)
    }
    /// ROR.dansa (jordgubbens): slinga 4 s, ett steg åt sidan per sekund, sista gungen ett litet hopp
    pub fn dansa(&self, t: f64) -> (Ansikte, Pose) {
        let tt = t % 4.;
        let in_ = mjuk(kl(0., 1., tt / 0.4)) * mjuk(kl(0., 1., (4. - tt) / 0.4));
        let fi = 2. * PI * tt;
        let (s, studs) = (fi.sin() * in_, fi.sin().abs() * in_);
        let hopp = if (2.5..3.).contains(&tt) { 1. } else { 0. };
        let eft = (fi - 0.9).sin() * in_;
        let mut p = self.pose0();
        p.x = 40. * s; p.luta = 5. * s; p.boj = 3. * s; p.lyft = -(16. + 34. * hopp) * studs;
        p.strack = (0.025 + 0.03 * hopp) * studs - 0.02 * (1. - studs) * in_;
        p.bred = 0.015 * (1. - studs) * in_;
        p.armar = [in_ * (-7. + 9. * eft), in_ * (-7. - 9. * eft)];
        p.ben_y = [-24. * (-s).max(0.), -24. * s.max(0.)];
        p.ben = [8. * (-s).max(0.), 8. * s.max(0.)];
        p.skak = [-0.45 * eft, 0.];
        p.nick = [0.35 * studs * (1. - hopp), 0.];
        (self.blinka(&self.blanda(&self.uttryck("glad"), &self.uttryck("jatteglad"), in_), t), p)
    }
    /// vinka hej utan armar (ABC-scenens levande): kroppen vickar. Scenen blandar in med k och ansiktet jatteglad.
    pub fn vinka(&self, tl: f64) -> Pose {
        let mut p = self.pose0();
        p.luta = 4. * (tl * 2. * PI * 1.1).sin();
        p.boj = 3. * (tl * 2. * PI * 1.1 - 0.6).sin();
        p
    }
    /// två nick, tl 0–1,6 s
    pub fn nicka(&self, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
        let (bas, pose) = self.rigg.nicka(&f.bas, &p.bas, tl, 1.6, 2.);
        (Ansikte { bas, tar: f.tar }, Pose { bas: pose, sitter: p.sitter })
    }
    /// skakar på huvudet, tl 0–2,6 s
    pub fn skaka_huvud(&self, f: &Ansikte, p: &Pose, tl: f64) -> (Ansikte, Pose) {
        let (bas, pose) = self.rigg.skaka_huvud(&f.bas, &p.bas, tl, 2.6, 2.5);
        (Ansikte { bas, tar: f.tar }, Pose { bas: pose, sitter: p.sitter })
    }
    /// liv i en figur som väntar: blickar åt sidan (t = scenens tid)
    pub fn vila(&self, f: &Ansikte, p: &Pose, t: f64) -> (Ansikte, Pose) {
        let (bas, pose) = self.rigg.vila(&f.bas, &p.bas, t);
        (Ansikte { bas, tar: f.tar }, Pose { bas: pose, sitter: p.sitter })
    }

    /// en punkt på ansiktet (riggens 1024-ruta) flyttad som ansiktet: samma led som `drag`, `kropp_tr` och `figuren` i `rita`, utan skak och nick
    pub fn punkt(&self, f: &Ansikte, p: &Pose, [x, y]: [f64; 2]) -> [f64; 2] {
        let vrid = |x: f64, y: f64, cx: f64, cy: f64, v: f64| { let (s, k) = v.to_radians().sin_cos(); (cx + (x - cx) * k - (y - cy) * s, cy + (x - cx) * s + (y - cy) * k) };
        let (c, r, sitt) = (self.mitt, p.rikt.clamp(-1., 1.), kl(0., 1., p.sitter));
        let (mx, my) = ((self.ogon[0][0] + self.ogon[1][0]) / 2., (self.ogon[0][1] + self.ogon[1][1]) / 2. + 20.);
        let (x, y) = vrid(mx + (x - mx) * (1. - 0.08 * r.abs()), y, mx, my, 5. * r); let (x, y) = (x + 30. * r, y + 4. * r.abs() - 10. * p.upp);
        let (x, y) = (c + (1. + p.bred) * (x - c), self.fotter + (f.strack + p.strack) * (y - self.fotter) + mix(p.sank, self.sitt.sank, sitt));
        let x = x - (y - self.fotter) * p.boj.to_radians().tan();
        let (x, y) = vrid(x, y, c, self.fotter, f.luta + p.luta + 2. * r);
        [x + p.x, y + p.lyft]
    }

    // ---------- bilden ----------
    /// Figuren i riggens 1024-ruta (fötterna i (512, fotter)), som en <g>. Bilderna hämtas ur videons media/ med filnamnen i JSON.
    pub fn rita<'a>(&'a self, ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose) -> Svgr<'a> {
        let [linje, munlinje, munfarg, kind]: [&'a str; 4] = [&self.farg[0], &self.farg[1], &self.farg[2], &self.farg[3]];
        let (c, fotter) = (self.mitt, self.fotter);
        let bild = |namn: &str, transform: String, opacity: f64| -> Svgr<'a> {
            match ctx.get_image(namn) {
                Some(im) if opacity > 0. => fframes::svgr!(<image href={im.href()} width={2. * c} height={2. * c} transform={transform} opacity={opacity} />),
                _ => Svgr::empty(),
            }
        };
        let r = p.rikt.clamp(-1., 1.);
        let (a, u, sx, sy) = (r.abs(), p.upp, 1. + p.bred, f.strack + p.strack);
        let sitt = kl(0., 1., p.sitter);
        let sank = mix(p.sank, self.sitt.sank, sitt);

        let boj = if p.boj != 0. { format!(" translate({c} {fotter}) skewX({}) translate({} {})", f3(-p.boj), -c, -fotter) } else { String::new() };
        let figuren = format!("translate({} {}) rotate({} {c} {fotter}){boj}", f3(p.x), f3(p.lyft), f3(f.luta + p.luta + 2. * r));
        let kropp_tr = format!("translate(0 {}) translate({c} {fotter}) scale({} {}) translate({} {})", f3(sank), f3(sx), f3(sy), -c, -fotter);

        // benen: bakom kroppen; sittande (och benFram) framför den. Bytet är ett klipp mitt i rörelsen: tonat blev benen genomskinliga
        let fram = if p.ben_fram > 0.5 || sitt >= 0.5 { 1. } else { 0. };
        let ben_tr = |i: usize| {
            let s = if i == 0 { 1. } else { -1. };
            let (x, y) = self.ben[i].led;
            let v = mix(s * p.ben[i], s * self.sitt.vrid, sitt);
            let dx = (sx - 1.) * (x - c) - s * self.sitt.ut * sitt;
            let dy = mix(p.sank + p.ben_y[i], self.sitt.y, sitt);
            let langd = (1. + p.ben_s[i]) * mix(1., self.sitt.langd, sitt);
            format!("translate({} {}) rotate({} {x} {y}) translate({x} {y}) scale(1 {}) translate({} {})", f3(dx), f3(dy), f3(v), f3(langd), -x, -y)
        };
        let ben = |i: usize, op: f64| match &self.sula {
            Some(n) if sitt >= 0.5 => {
                let s = if i == 0 { 1. } else { -1. };
                bild(n, format!("translate({} {}) rotate({} {c} {c})", f3(self.ben[i].led.0 - s * self.sitt.ut - c), f3(fotter - 82. - c), f3(-14. * s)), op)
            }
            _ => bild(&self.ben[i].bild, ben_tr(i), op),
        };
        let bak = 1. - fram;

        // ansiktet glider med riktningen och blicken; skak och nick (huvud() i rigg-motor.js) framför
        let mx = (self.ogon[0][0] + self.ogon[1][0]) / 2.;
        let my = (self.ogon[0][1] + self.ogon[1][1]) / 2. + 20.;
        let (sk, ni) = (p.skak[0], p.nick[0]);
        let huvud = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} {c} 430) ", f3(24. * sk), f3(20. * ni), f3(3. * sk)) } else { String::new() };
        let drag = format!("{huvud}translate({} {}) rotate({} {mx} {my}) translate({mx} {my}) scale({} 1) translate({} {})",
            f3(30. * r), f3(4. * a - 10. * u), f3(5. * r), f3(1. - 0.08 * a), -mx, -my);

        // kawaii: ögonen lite isär, större och lägre, kinderna lägre och längre ut
        let k = kl(0., 1., f.kawaii);
        let kinder: Vec<Svgr<'a>> = (0..2).map(|i| {
            let s = if i == 0 { -1. } else { 1. };
            let [x, y] = self.kinder[i];
            fframes::svgr!(<ellipse cx={x + 6. * s * k} cy={y + 6. * k} rx="29" ry="24" fill={kind} opacity={f.kind} />)
        }).collect();

        let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
            let s = if i == 0 { -1. } else { 1. };
            let (x, y) = (self.ogon[i][0] + 6. * s * k, self.ogon[i][1] + 6. * k);
            let os = [mix(1., 1.3, k), mix(1., 1.35, k)];
            let dy = f.ogon_y - 4. * u;
            let stang = f.glad[i].max(f.sov);
            let byt = stang >= 0.5;
            let kram = 1. - 0.5 * (stang / 0.5).min(1.);
            let oga = format!("translate({} {}) scale({} {})", f3(x + f.titt[0]), f3(y + dy + f.titt[1]), f3(f.ogon_s[0] * os[0]), f3(f.ogon_s[1] * os[1] * kram));
            let ly = -25. + f.lock[i] * 38.;
            let w = 16. * (1. - (ly / 24.).powi(2)).max(0.).sqrt();
            let klipp = format!("M-40 {} H{} Q0 {} {} {} H40 V60 H-40Z", f3(ly), f3(-w), f3(ly + 8.), f3(w), f3(ly));
            let lock = format!("M{} {} Q0 {} {} {}", f3(-w), f3(ly), f3(ly + 8.), f3(w), f3(ly));
            // id efter lockets läge: två figurer med samma id har då samma klippbana
            let (id, url) = (format!("frukt-lock-{}", f3(ly)), format!("url(#frukt-lock-{})", f3(ly)));
            let sov = format!("translate({} {}) scale({} {})", f3(x), f3(y + dy), f3(1. + 0.3 * k), f3(1. + 0.15 * k));
            let glad = format!("translate({} {}) scale({})", f3(x), f3(y + dy), f3(1. + 0.25 * k));
            let oy = f.ogon_s[1] * os[1];
            let bryn = format!("translate({} {}) rotate({})", f3(x + f.titt[0]), f3(y + dy + 0.5 * f.titt[1] - 44. - 30. * (oy - 1.) + f.bryn_y[i]), f3(s * f.bryn_v));
            fframes::svgr!(<g>
                <g transform={oga} opacity={if byt { 0. } else { 1. }}>
                    <clipPath id={id}><path d={klipp} /></clipPath>
                    <g clip-path={url}>
                        <ellipse rx="17" ry="25" fill={linje} />
                        <circle cx="-6" cy="-10" r="6" fill="#fff" opacity={1. - k} />
                        <g opacity={k}><circle cx="-5.3" cy="-9.9" r="7" fill="#fff" /><circle cx="5.6" cy="9.4" r="2.5" fill="#fff" /></g>
                    </g>
                    <path d={lock} fill="none" stroke={linje} stroke-width="6" stroke-linecap="round" opacity={(f.lock[i] * 8.).min(1.)} />
                </g>
                <path d="M-20 6 Q0 -18 20 6" transform={glad} opacity={if byt && f.glad[i] > f.sov { 1. } else { 0. }} fill="none" stroke={linje} stroke-width="7" stroke-linecap="round" />
                <path d="M-19 -2 Q0 14 19 -2" transform={sov} opacity={if byt && f.sov >= f.glad[i] { 1. } else { 0. }} fill="none" stroke={linje} stroke-width="6" stroke-linecap="round" />
                <path d="M-16 3 Q0 -6 16 3" transform={bryn} opacity={f.bryn} fill="none" stroke={linje} stroke-width="6" stroke-linecap="round" />
            </g>)
        }).collect();

        // munnen: leendet (strecket) och den öppna munnen
        let (cx, b, le) = (mx + f.le_x, f.le_bred, f.le);
        let (ey, styr) = (self.mun_y - 10. * le, self.mun_y - 10. + 28. * le);
        let le_d = format!("M{} {} Q{} {} {} {}", f3(cx - 24. * b), f3(ey), f3(cx), f3(styr), f3(cx + 24. * b), f3(ey));
        let [rx0, ry, d, my0] = f.mun;
        let (rx, m, h) = (rx0 * self.mun_bredd, my0 + self.mun_y - 464., ry * 4. / 3.);
        let topp = h * (1. - d);
        let mun_d = format!("M{x0} {m} C{x0} {t} {x1} {t} {x1} {m} C{x1} {n} {x0} {n} {x0} {m}Z",
            x0 = f3(cx - rx), x1 = f3(cx + rx), m = f3(m), t = f3(m - topp), n = f3(m + h));

        // tungan och tårarna (kansloRita). Tungan sitter på den öppna munnens ruta, annars leendets.
        let [tk, tx, tv] = f.tungan;
        let tunga: Svgr<'a> = if tk > 0.001 {
            let (px, py, mb) = if 2. * rx > 1. { let top = m - 0.75 * topp; (cx, top + (m + 0.75 * h - top) * 0.62, rx.max(10.)) }
                else if 48. * b > 1. { (cx, (ey + 0.5 * (ey + styr)) / 2., (24. * b).max(10.)) } else { (c, 462., 20.) };
            let (l, w) = (42. * kl(0., 1., tk), 11.);
            let dd = if l < 2. { String::new() } else { let h = (l - w).max(0.); format!("M{} -6 L{} {} A{w} {w} 0 0 0 {w} {} L{w} -6Z", -w, -w, f3(h), f3(h)) };
            let tr = format!("translate({} {}) rotate({})", f3(px + tx * mb * 0.8), f3(py), f3(-tv));
            fframes::svgr!(<path d={dd} transform={tr} opacity={kl(0., 1., tk * 5.)} fill="#f6a6b0" stroke="#d9707f" stroke-width="3" stroke-linejoin="round" />)
        } else { Svgr::empty() };
        let [ak, fas] = f.tar;
        let tarar: Vec<Svgr<'a>> = (0..if ak > 0.001 { 2 } else { 0 }).map(|i| {
            let s = if i == 0 { -1. } else { 1. };
            let [ox, oy] = self.ogon[i];
            let [kx, ky] = self.kinder[i];
            let ry = 25.;
            let (ex, ey) = (ox + f.titt[0], oy + f.ogon_y + f.titt[1] * 0.5 + ry * (f.ogon_s[1] - 1.));
            let pol = format!("M{} {} Q{} {} {} {}", f3(ex - 0.52 * ry), f3(ey + ry - 1.), f3(ex), f3(ey + ry + 8.), f3(ex + 0.52 * ry), f3(ey + ry - 1.));
            let u = (fas + 0.5 * i as f64).rem_euclid(1.);
            let y0 = ey + ry + 6.;
            let y1 = (y0 + 36.).max(ky + 28.);
            let (x0, x1) = (ex + s * 7., ex + (kx - ex) * 0.45 + s * 4.);
            let op = ak * kl(0., 1., u / 0.12) * kl(0., 1., (1. - u) / 0.3);
            let sk = (0.6 + 0.4 * kl(0., 1., u / 0.25)) * 1.3;
            let tr = format!("translate({} {}) scale({})", f3(x0 + (x1 - x0) * u), f3(y0 + (y1 - y0) * (0.55 * u + 0.45 * u * u)), f3(sk));
            fframes::svgr!(<g>
                <path d={pol} fill="none" stroke="#bfe7fb" stroke-width="7" stroke-linecap="round" opacity={kl(0., 1., ak * 3.)} />
                <g transform={tr} opacity={op}>
                    <path d="M0 -15 C7 -5 10 1 10 6 A10 10 0 0 1 -10 6 C-10 1 -7 -5 0 -15Z" fill="#bfe7fb" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" />
                    <path d="M-5 3 Q-6 8 -2 10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" />
                </g>
            </g>)
        }).collect();

        fframes::svgr!(<g transform={figuren}>
            {ben(0, bak)}{ben(1, bak)}
            <g transform={kropp_tr}>
                {bild(&self.kropp, String::new(), 1.)}
                <g transform={drag}>
                    {kinder}
                    {ogon}
                    <path d={mun_d} fill={munfarg} />
                    <path d={le_d} fill="none" stroke={munlinje} stroke-width="5" stroke-linecap="round" opacity={f.streck} />
                    {tunga}
                    {tarar}
                </g>
            </g>
            {ben(0, fram)}{ben(1, fram)}
        </g>)
    }
}
