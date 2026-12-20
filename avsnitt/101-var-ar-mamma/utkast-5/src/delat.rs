/// samma med egen tjocklek (i modellens enheter: en uppskalad figur får en tunnare)
fn skal_tjock(g: &Geometry, tjock: f32) -> Geometry {
    let mut summa: HashMap<[i32; 3], Vec3> = HashMap::new();
    let nyckel = |p: Vec3| [(p.x * 1e4).round() as i32, (p.y * 1e4).round() as i32, (p.z * 1e4).round() as i32];
    for (p, n) in g.positions.iter().zip(&g.normals) { *summa.entry(nyckel(*p)).or_insert(Vec3::ZERO) += *n; }
    let mut h = g.clone();
    h.uvs = vec![Vec2::ZERO; g.positions.len()];
    for p in h.positions.iter_mut() {
        let n = summa[&nyckel(*p)].normalize_or_zero();
        let k = 0.75 + 0.25 * (p.x * 37. + p.y * 23.).sin() * (p.z * 31. - p.y * 17.).sin();
        *p += n * tjock * k;
    }
    h.update_bounds();
    h
}

/// en platt form på ytan: (x, y) i ytans eget plan → bildpunkt. u åt sidan, v uppåt längs ytan.
struct Yta { c: [f64; 2], u: [f64; 2], v: [f64; 2], synlig: bool }
impl Yta {
    fn ny(cam: &Camera, p: Vec3, n: Vec3, rx: f64, ry: f64) -> Self {
        let n = n.normalize();
        let u = if n.y.abs() < 0.95 { Vec3::Y.cross(n).normalize() } else { Vec3::X };
        let v = n.cross(u).normalize();
        let pr = |q: Vec3| cam.project(q, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]);
        let c = pr(p);
        let (a, b) = (pr(p + u * rx as f32), pr(p + v * ry as f32));
        let synlig = n.dot((cam.position - p).normalize()) > -0.22;   // lite bakom kanten syns också; ritas inom dinons form (mask)
        Yta { c, u: [a[0] - c[0], a[1] - c[1]], v: [b[0] - c[0], b[1] - c[1]], synlig }
    }
    fn pt(&self, x: f64, y: f64) -> [f64; 2] { [self.c[0] + x * self.u[0] + y * self.v[0], self.c[1] + x * self.u[1] + y * self.v[1]] }
    /// en ellips med halvaxlarna sx, sy kring (x, y)
    fn ellips(&self, x: f64, y: f64, sx: f64, sy: f64) -> String {
        let mut d = String::new();
        for i in 0..=28 { let a = i as f64 / 28. * std::f64::consts::TAU; let q = self.pt(x + sx * a.cos(), y + sy * a.sin());
            d += &format!("{}{:.1},{:.1}", if i == 0 { "M" } else { "L" }, q[0], q[1]); }
        d + "Z"
    }
}

/// ett 2D-ansikte på en figur: punkterna i huvudets rum (ur ansikte.json), färgerna per figur
#[derive(Clone)]
struct Ansikte {
    ogon: Vec<Punkt>,
    nos: Vec<Punkt>,
    kinder: Vec<Punkt>,
    mun: Vec<Vec3>,
    huvud: NodeId,
    s: f64,
    mun_storlek: f32,
    mun_farg: &'static str,
    kind_farg: &'static str,
    tunga: &'static str,
    /// klipp-id för munhålan (unikt per figur)
    mun_id: &'static str,
    /// tre ögonfransar vid ögats övre bakre kant (mamman)
    fransar: bool,
    /// skuggan under ögonen: färg och opacitet (ur ansikte.json, annars munnens färg och 0,22)
    skugga: (String, f64),
    /// ögonens storlek (?ogonstorlek i figurens provsida) och munlinjens tjocklek (?muntjock)
    ogon_storlek: f64,
    mun_tjock: f64,
}

impl Ansikte {
    /// hur mycket ansiktet vänds mot kameran: riktningen från ögonens mitt till näsborrarna (nosen) mot kameran.
    /// Framifrån > 0, profil ≈ 0, bakifrån < 0. Ögats egen normal räckte inte: med huvudet bakåtvänt och lyft pekade den
    /// uppåt (0,22) och ögat och ögonbrynet ritades på bakhuvudet (101 rad 16, granskningen 20/12). En stråle mot huden tog
    /// i stället bort ögonen när dinon ropar uppåt mot kameran (rad 11), så det är nosens riktning som avgör
    fn fram(&self, sc: &Scene, cam: &Camera) -> f64 {
        let w = |k: &Punkt| sc.world_matrix(k.ben).transform_point3(k.p);
        if self.ogon.is_empty() || self.nos.is_empty() { return 1.; }
        let o = self.ogon.iter().map(w).sum::<Vec3>() / self.ogon.len() as f32;
        let n = self.nos.iter().map(w).sum::<Vec3>() / self.nos.len() as f32;
        (n - o).normalize().dot((cam.position - o).normalize()) as f64
    }

    fn rita<'a>(&self, sc: &Scene, cam: &Camera, min: Min) -> Svgr<'a> {
        // hela ansiktet tonas bort när huvudet vänds bort från kameran: −0,55 (trekvart bakifrån, ögat syns vid kinden) till −0,75 (bakhuvudet)
        let syns = mjuk((self.fram(sc, cam) + 0.75) / 0.2);
        if syns < 0.01 { return Svgr::empty(); }
        let a = self.rita_ansikte(sc, cam, min);
        fframes::svgr!(<g opacity={syns}>{a}</g>)
    }

    fn rita_ansikte<'a>(&self, sc: &Scene, cam: &Camera, min: Min) -> Svgr<'a> {
        let mut ut: Vec<Svgr<'a>> = vec![];
        let varld = |b: NodeId, p: Vec3, n: Vec3| { let m = sc.world_matrix(b); (m.transform_point3(p), m.transform_vector3(n)) };
        let s = self.s;
        for k in &self.kinder {
            let (p, n) = varld(k.ben, k.p, k.n); let y = Yta::ny(cam, p, n, 0.07 * s * k.r, 0.05 * s * k.r);
            let o = 0.42 + 0.25 * min.glad;
            if y.synlig && o > 0.01 { let d = y.ellips(0., 0., 1., 1.); ut.push(fframes::svgr!(<path d={d} fill={self.kind_farg} opacity={if akv() { 0.55 * o } else { o }} filter="url(#mjuk)" />)); }
        }
        // ögonen: svart oval med glans; glad = uppåtvänd båge; blink och sömnig trycker ihop ovalen nerifrån och upp
        for k in &self.nos {
            let (p, n) = varld(k.ben, k.p, k.n); let y = Yta::ny(cam, p, n, 0.017 * s * k.r, 0.011 * s * k.r);
            // tonas bort mot huvudets kant: en näsborre som vänts bort blev en fläck vid nosens kant (mamman framifrån, Sanna 20/12)
            let f = n.normalize().dot((cam.position - p).normalize()) as f64;
            let o = 0.85 * mjuk((f - 0.15) / 0.3);
            if y.synlig && o > 0.02 { let d = y.ellips(0., 0., 1., 1.); ut.push(fframes::svgr!(<path d={d} fill={self.mun_farg} opacity={o} />)); }
        }
        // ögonen: det bortre ögat (som vänder sig bort) flyttas lite in mot det andra, så att det inte klipps av huvudets kant
        // mammans ögon sitter på huvudets sidor (byggda för profil): när hon vänder ansiktet mot kameran blev det bortre ögat en
        // tunn kant med fransar (Sanna 20/12: "fix moms eye on front facing pose"). Ju mer framifrån huvudet syns, desto mer vrids
        // ögonens ovaler mot kameran, så båda ögonen läses som runda ögon; i profil som förut
        let fram = if self.fransar && self.ogon.len() == 2 {
            let (p0, n0) = varld(self.ogon[0].ben, self.ogon[0].p, self.ogon[0].n); let (_, n1) = varld(self.ogon[1].ben, self.ogon[1].p, self.ogon[1].n);
            let h = (n0.normalize() + n1.normalize()).normalize().dot((cam.position - p0).normalize()) as f64;
            0.85 * mjuk((h - 0.15) / 0.45)
        } else { 0. };
        let mut ytor: Vec<(Yta, f64)> = self.ogon.iter().map(|o| { let (p, n) = varld(o.ben, o.p, o.n);
            let n = n.normalize().lerp((cam.position - p).normalize(), fram as f32).normalize();
            (Yta::ny(cam, p, n, 0.055 * s * min.stor * self.ogon_storlek, 0.068 * s * min.stor * self.ogon_storlek), n.normalize().dot((cam.position - p).normalize()) as f64) }).collect();
        if ytor.len() == 2 {
            let (c0, c1) = (ytor[0].0.c, ytor[1].0.c);
            for (i, (y, f)) in ytor.iter_mut().enumerate() {
                let k = ((0.4 - *f) * 0.45).clamp(0., 0.22 + 0.12 * fram); let o = if i == 0 { c1 } else { c0 };
                y.c = [y.c[0] + (o[0] - y.c[0]) * k, y.c[1] + (o[1] - y.c[1]) * k];
            }
        }
        for (y, f) in &ytor {
            // ögat tonas bort mjukt när det vänds bort, i stället för att poppa (bortre ögat på nosen när huvudet lyfts)
            let tona = mjuk((*f + 0.22) / 0.3);
            // mammans stängda bortre öga syns från sidan som ett streck vid nosen: tonas bort tidigare
            let tona = if self.fransar { tona * mjuk((*f - 0.05) / 0.25) } else { tona };
            let mut oga: Vec<Svgr<'a>> = vec![];
            if !y.synlig || tona < 0.02 { continue; }
            // mjuk skugga under ögat (alla DA-1-figurer, Sanna 20/12): hud, så den står kvar när ögat blinkar eller blir en glad båge.
            // Tonal: figurens hud i skugga ur ansikte.json ("more tonal"). Tonas ut innan ögat når huvudets kant, så masken aldrig klipper den ("avoid them being clipped").
            let sk = y.ellips(0., -1.4, 1.3, 0.5);
            let skt = self.skugga.1 * mjuk((*f - 0.15) / 0.35);
            if skt > 0.01 { ut.push(fframes::svgr!(<path d={sk} fill={self.skugga.0.clone()} opacity={skt} filter="url(#mjuk)" />)); }
            if min.glad > 0.5 {
                let (a, b, c) = (y.pt(-1.0, -0.15), y.pt(0., 1.0), y.pt(1.0, -0.15));
                // mammans stora öga: tunnare båge i en mjukare mörklila (Sanna 20/12: det stängda ögat var för kraftigt)
                let (fw, farg) = if akv() { (if self.fransar { 0.24 } else { 0.19 }, "#4A3628") } else if self.fransar { (0.26, "#3A2148") } else { (0.19, "#4A2232") };
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * fw).max(2.);
                let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", a[0], a[1], b[0], b[1], c[0], c[1]);
                oga.push(fframes::svgr!(<path d={d} fill="none" stroke={farg} stroke-width={w} stroke-linecap="round" />));
            } else {
                let h = min.oppen.max(0.06);
                let d = y.ellips(0., -(1. - h), 1., h);
                oga.push(fframes::svgr!(<path d={d} fill={if akv() { "#3A2824" } else { "#24141A" }} />));
                // två glansprickar: en stor uppe mot ljuset, en liten nere på andra sidan
                if h > 0.45 {
                    let g = y.ellips(0.3, 0.38 - (1. - h), 0.33, 0.27); oga.push(fframes::svgr!(<path d={g} fill="#FFFFFF" opacity={if akv() { "0.6" } else { "1" }} />));
                    let g2 = y.ellips(-0.32, -0.42 - (1. - h) * 0.5, 0.13, 0.11); oga.push(fframes::svgr!(<path d={g2} fill="#FFFFFF" opacity={if akv() { "0.35" } else { "0.8" }} />));
                }
            }
            // ledsen: ett ögonbryn som lutar nedåt mot sidan, inre änden högre
            if min.ledsen > 0.05 {
                // inre änden = den som ligger närmast nosen i bild; den lyfts
                let nos = self.nos.first().map(|k| { let (p, _) = varld(k.ben, k.p, k.n); cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([0.; 2], |q| [q.x as f64, q.y as f64]) }).unwrap_or(y.c);
                let (e1, e2) = (y.pt(-0.9, 1.05), y.pt(0.9, 1.05));
                let inre = if (e1[0] - nos[0]).abs() < (e2[0] - nos[0]).abs() { -0.9 } else { 0.9 };
                let (a, b) = (y.pt(-inre, 1.05 - 0.05 * min.ledsen), y.pt(inre, 1.05 + 0.55 * min.ledsen));
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * 0.3).max(2.);
                let d = format!("M{:.1},{:.1} L{:.1},{:.1}", a[0], a[1], b[0], b[1]);
                oga.push(fframes::svgr!(<path d={d} fill="none" stroke="#1D1416" stroke-width={w} stroke-linecap="round" opacity={min.ledsen.min(1.)} />));
            }
            if self.fransar && min.glad > 0.5 {
                // stängt öga: två korta, tunna fransar som sitter på bågens bakre ände
                let nos = self.nos.first().map(|k| { let (p, _) = varld(k.ben, k.p, k.n); cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([0.; 2], |q| [q.x as f64, q.y as f64]) }).unwrap_or(y.c);
                let bak = if (y.pt(1., 0.)[0] - nos[0]).abs() > (y.pt(-1., 0.)[0] - nos[0]).abs() { 1. } else { -1. };
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * 0.15).max(1.3);
                let bage = |u: f64| { let (x0, y0, x1, y1, x2, y2) = (-bak, -0.15, 0., 1.0, bak, -0.15); let m = 1. - u;
                    (m * m * x0 + 2. * m * u * x1 + u * u * x2, m * m * y0 + 2. * m * u * y1 + u * u * y2) };
                for (u, a, l) in [(0.8f64, 0.75f64, 0.3), (0.93, 0.35, 0.28)] {
                    let (bx, by) = bage(u);
                    let (p0, p1) = (y.pt(bx, by), y.pt(bx + bak * a.cos() * l, by + a.sin() * l));
                    let d = format!("M{:.1},{:.1} L{:.1},{:.1}", p0[0], p0[1], p1[0], p1[1]);
                    oga.push(fframes::svgr!(<path d={d} fill="none" stroke={if akv() { "#4A3628" } else { "#3A2148" }} stroke-width={w} stroke-linecap="round" />));
                }
            } else if self.fransar {
                // bakre sidan = bort från nosen i bild
                let nos = self.nos.first().map(|k| { let (p, _) = varld(k.ben, k.p, k.n); cam.project(p, WIDTH as f32, HEIGHT as f32).map_or([0.; 2], |q| [q.x as f64, q.y as f64]) }).unwrap_or(y.c);
                let bak = if (y.pt(1., 0.)[0] - nos[0]).abs() > (y.pt(-1., 0.)[0] - nos[0]).abs() { 1. } else { -1. };
                let h = if min.glad > 0.5 { 1. } else { min.oppen.max(0.06) };
                let w = ((y.v[0].powi(2) + y.v[1].powi(2)).sqrt() * 0.22).max(1.6);
                for (a, l) in [(0.35f64, 0.42), (0.75, 0.5), (1.15, 0.4)] {
                    let (ca, sa) = (bak * a.cos(), a.sin());
                    let p0 = y.pt(ca * 0.95, (sa * 0.95) * h - (1. - h) + if min.glad > 0.5 { 0. } else { 0. });
                    let p1 = y.pt(ca * (0.95 + l), (sa * (0.95 + l)) * h - (1. - h));
                    let d = format!("M{:.1},{:.1} L{:.1},{:.1}", p0[0], p0[1], p1[0], p1[1]);
                    oga.push(fframes::svgr!(<path d={d} fill="none" stroke={if akv() { "#4A3628" } else { "#1D1416" }} stroke-width={w} stroke-linecap="round" />));
                }
            }
            ut.push(fframes::svgr!(<g opacity={tona}>{oga}</g>));
        }
        ut.push(self.munnen(sc, cam, min));
        fframes::svgr!(<g>{ut}</g>)
    }

    /// munnen: leendet ur ansikte.json (huvudets rum). Den bortre halvan döljs när huvudet syns från sidan.
    /// Öppen mun = en underläpp som sjunker nedåt i bild mitt på, fylld mörk med en ljusare tunga.
    fn munnen<'a>(&self, sc: &Scene, cam: &Camera, min: Min) -> Svgr<'a> {
        let m = sc.world_matrix(self.huvud);
        let (o0, o1) = (m.transform_point3(self.ogon[0].p), m.transform_point3(self.ogon[1].p));
        let (mitt, sida) = ((o0 + o1) * 0.5, (o0 - o1).normalize());
        let mot = cam.position - mitt;
        let c = sida.dot(mot) as f64 / mot.length() as f64;
        let mc = self.mun[self.mun.len() / 2];
        let pts: Vec<(f64, [f64; 2])> = self.mun.iter().map(|p| { let w = m.transform_point3(mc + (*p - mc) * self.mun_storlek);
            let q = cam.project(w, WIDTH as f32, HEIGHT as f32).map_or([-9999.; 2], |q| [q.x as f64, q.y as f64]); ((w - mitt).dot(sida) as f64, q) }).collect();
        let l = pts.iter().map(|(x, _)| x.abs()).fold(0., f64::max).max(1e-6);
        // synlig om punkten ligger på kamerans sida, eller hela munnen när huvudet syns framifrån
        // bortre änden kortas mjukt: där gränsen går mellan två punkter läggs en mellanpunkt, så munnen inte hoppar en punkt i taget när huvudet vrids
        let grans = -l * (1. - c.abs()) * 0.9;
        let sv = |x: f64| x * c.signum() - grans;
        let mut syn: Vec<[f64; 2]> = Vec::new();
        for (i, (x, q)) in pts.iter().enumerate() {
            if i > 0 {
                let (px_, pq) = pts[i - 1];
                let (a, b) = (sv(px_), sv(*x));
                if (a > 0.) != (b > 0.) { let u = a / (a - b); syn.push([pq[0] + (q[0] - pq[0]) * u, pq[1] + (q[1] - pq[1]) * u]); }
            }
            if sv(*x) > 0. { syn.push(*q); }
        }
        if syn.len() < 3 { return Svgr::empty(); }
        let px = cam.pixel_size(mitt, 1., HEIGHT as f32) as f64;
        let w = (0.012 * self.s * px * self.mun_tjock).max(2.);
        let mut syn = jamna(&syn);
        // ledsen: mitten lyfts så att leendet vänds till en liten nedåtböj
        let nn = syn.len() as f64 - 1.;
        let bojd = 0.075 * self.s * cam.pixel_size(mitt, 1., HEIGHT as f32) as f64 * min.ledsen;
        for (i, q) in syn.iter_mut().enumerate() { q[1] -= bojd * (std::f64::consts::PI * i as f64 / nn).sin(); }
        let n = syn.len() as f64;
        let ovre = mjuk_vag(&syn, true);
        // nästan i profil är den synliga munnen kort: då ingen öppning på bredden och inga smilgropar, annars blir den en knut vid nosspetsen
        let korda = ((syn[0][0] - syn[syn.len() - 1][0]).powi(2) + (syn[0][1] - syn[syn.len() - 1][1]).powi(2)).sqrt();
        let lang = (korda / (14. * w)).clamp(0., 1.);
        let min = Min { mun: 0.12 + (min.mun - 0.12).max(0.) * lang, glad: if lang < 0.8 { 0. } else { min.glad }, ..min };
        if min.mun < 0.12 { let gropar = self.gropar(&syn, w, min); return fframes::svgr!(<g><path d={ovre} fill="none" stroke={self.mun_farg} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />{gropar}</g>); }
        // underläppen: smal mun (förvånad) öppnar bara på mitten, bred (glad) längs nästan hela leendet
        let djup = 0.055 * (self.mun_storlek / 0.72).min(1.) as f64 * self.s * px * min.mun;   // öppningen krymper med en mindre mun (barnet 0,58)
        let under: Vec<[f64; 2]> = syn.iter().enumerate().rev().map(|(i, q)| {
            let t = i as f64 / (n - 1.);
            let form = (std::f64::consts::PI * t).sin().powf(1. + 3. * min.smal);
            [q[0], q[1] + djup * form]
        }).collect();
        let d = format!("{}{}Z", ovre, mjuk_vag(&under, false));
        let gropar = self.gropar(&syn, w, min);
        let mi = syn[syn.len() / 2];
        let (tx, ty, trx, tr_y) = (mi[0], mi[1] + djup * 0.62, (0.25 + 0.2 * (1. - min.smal)) * (syn[0][0] - syn[syn.len() - 1][0]).abs() * 0.5, djup * 0.32);
        let klipp = format!("url(#{})", self.mun_id);
        fframes::svgr!(<g>
            <clipPath id={self.mun_id}><path d={d.clone()} /></clipPath>
            <path d={d.clone()} fill={self.mun_farg} />
            <ellipse cx={tx} cy={ty} rx={trx} ry={tr_y} fill={self.tunga} clip-path={klipp} />
            <path d={d} fill="none" stroke={self.mun_farg} stroke-width={w} stroke-linejoin="round" />
            <path d={ovre} fill="none" stroke={self.mun_farg} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />
            {gropar}
        </g>)
    }
}

impl Ansikte {
    /// smilgropar: små böjda streck i mungiporna när dinon är glad
    fn gropar<'a>(&self, syn: &[[f64; 2]], w: f64, min: Min) -> Svgr<'a> {
        if min.glad < 0.2 || syn.len() < 3 { return Svgr::empty(); }
        let n = syn.len();
        let streck: Vec<Svgr<'a>> = [(syn[0], syn[1]), (syn[n - 1], syn[n - 2])].iter().map(|(a, b)| {
            let (dx, dy) = (a[0] - b[0], a[1] - b[1]); let l = (dx * dx + dy * dy).sqrt().max(1e-6); let (tx, ty) = (dx / l, dy / l);
            let k = 4.2 * w;   // längd
            let (p0, p1, p2) = ([a[0] + tx * 0.3 * w - ty * 0.6 * k * 0.5, a[1] + ty * 0.3 * w + tx * 0.6 * k * 0.5], [a[0] + tx * 1.2 * w, a[1] + ty * 1.2 * w], [a[0] + tx * 0.3 * w + ty * 0.6 * k * 0.5, a[1] + ty * 0.3 * w - tx * 0.6 * k * 0.5]);
            let d = format!("M{:.1},{:.1} Q{:.1},{:.1} {:.1},{:.1}", p0[0], p0[1], p1[0], p1[1], p2[0], p2[1]);
            fframes::svgr!(<path d={d} fill="none" stroke={self.mun_farg} stroke-width={0.8 * w} stroke-linecap="round" opacity={min.glad.min(1.)} />)
        }).collect();
        fframes::svgr!(<g>{streck}</g>)
    }
}
/// munlinjen i bild: utjämnad (tre pass [1 2 1], ändarna kvar) och omsamplad till jämna steg längs linjen,
/// så att projektionen inte ger knyckar eller tätare punkter på den bortre sidan
fn jamna(p: &[[f64; 2]]) -> Vec<[f64; 2]> {
    let mut a = p.to_vec();
    for _ in 0..3 {
        let b = a.clone();
        for i in 1..a.len() - 1 { for k in 0..2 { a[i][k] = (b[i - 1][k] + 2. * b[i][k] + b[i + 1][k]) / 4.; } }
    }
    let mut s = vec![0.];
    for i in 1..a.len() { s.push(s[i - 1] + ((a[i][0] - a[i - 1][0]).powi(2) + (a[i][1] - a[i - 1][1]).powi(2)).sqrt()); }
    let (l, n) = (*s.last().unwrap(), 20);
    let r = (0..=n).map(|j| {
        let m = l * j as f64 / n as f64;
        let i = s.iter().position(|&x| x >= m).unwrap_or(a.len() - 1).max(1);
        let f = ((m - s[i - 1]) / (s[i] - s[i - 1]).max(1e-9)).clamp(0., 1.);
        [a[i - 1][0] + (a[i][0] - a[i - 1][0]) * f, a[i - 1][1] + (a[i][1] - a[i - 1][1]) * f]
    }).collect::<Vec<_>>();
    // en ren båge: avståndet från linjen mellan mungiporna anpassas till u(1-u) plus en sned del u(1-u)(2u-1) (minsta kvadrat),
    // så att nätets ojämna punkter inte ger bulor i munnen
    let (p0, p1) = (r[0], r[n]);
    let (dx, dy) = (p1[0] - p0[0], p1[1] - p0[1]);
    let ll = (dx * dx + dy * dy).max(1e-9);
    let nv = [-dy / ll.sqrt(), dx / ll.sqrt()];
    let (mut saa, mut sab, mut sbb, mut sav, mut sbv) = (0., 0., 0., 0., 0.);
    for q in &r {
        let (x, y) = (q[0] - p0[0], q[1] - p0[1]);
        let u = (x * dx + y * dy) / ll;
        let v = x * nv[0] + y * nv[1];
        let (fa, fb) = (u * (1. - u), u * (1. - u) * (2. * u - 1.));
        saa += fa * fa; sab += fa * fb; sbb += fb * fb; sav += fa * v; sbv += fb * v;
    }
    let det = (saa * sbb - sab * sab).max(1e-12);
    let (ka, kb) = ((sav * sbb - sbv * sab) / det, (sbv * saa - sav * sab) / det);
    (0..=n).map(|j| {
        let u = j as f64 / n as f64;
        let v = ka * u * (1. - u) + kb * u * (1. - u) * (2. * u - 1.);
        [p0[0] + dx * u + nv[0] * v, p0[1] + dy * u + nv[1] * v]
    }).collect()
}

/// en mjuk väg genom punkterna: kvadratiska kurvor mellan mittpunkterna. `borja` = börja med M, annars L till första punkten.
fn mjuk_vag(p: &[[f64; 2]], borja: bool) -> String {
    let mut d = format!("{}{:.1},{:.1}", if borja { "M" } else { "L" }, p[0][0], p[0][1]);
    for i in 1..p.len() - 1 {
        let m = [(p[i][0] + p[i + 1][0]) / 2., (p[i][1] + p[i + 1][1]) / 2.];
        d += &format!(" Q{:.1},{:.1} {:.1},{:.1}", p[i][0], p[i][1], if i == p.len() - 2 { p[i + 1][0] } else { m[0] }, if i == p.len() - 2 { p[i + 1][1] } else { m[1] });
    }
    d
}

/// akvarellstilen på figurerna (AKVARELL=1 AKVDINO=1, Sanna 20/12: "Take 2, rosier"): fransar och stängda ögon i tusch,
/// ögat mjukare och mindre blankt, kinderna en svag lavyr
fn akv() -> bool { std::env::var_os("AKVARELL").is_some() && std::env::var_os("AKVDINO").is_some() }
