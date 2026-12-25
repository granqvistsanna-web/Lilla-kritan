//! Prenumerera-kortet (produktion/youtube/prenumerera) i sångintro v2:s värld, 6,7 s, ingen röst och ingen musik.
//! Kritirisen öppnar sig ur svart, kritan klottrar en röd knapp med djup (klottret utan ljus kant, som introts titel),
//! ordet poppar tecken för tecken, klockan poppar, Fia landar så att knappen trycks ner och klockan ringer,
//! blommorna poppar (eller temats enda sak) och kritirisen sluter sig runt Fias ansikte; sedan 0,4 s svart. In: KORT=sv|en|de|pl, LJUS och TEMA som introt.
use super::*;
use kritan::kritan_ritar::Under;

const LANGD: f64 = 6.7;
const FARG: &str = "#e2402f";
const GRADDE: &str = "#fff7e6";
const CX: f64 = 830.;    // knappens mitt; klockan och kritan får plats till höger
const KY: f64 = 560.;
const PX: f64 = 124.;
const HOJD: f64 = 58.;   // klottrets halva höjd
const LIN: f64 = 50.;    // kritstreckets bredd
/// den ljusa kanten runt knappen när klottret är klart (så mycket bredare än strecket): ingen på dagen, bara klottret som introts titel
/// (Sanna 2026-12-25), en tunn på kvällen som resten av världen. Kritans resa har kvar den breda, och KNAPPKANT=bred ger den (Gissa ljudet hemma)
fn ljuskant(v: &Varld) -> f64 { if resa().is_some() || std::env::var("KNAPPKANT").as_deref() == Ok("bred") { 34. } else if v.ljus.kvall { KVALLSKANT } else { 0. } }
const FIA_S: f64 = 0.4;
const T_OPPNA: P = [0., 0.7];
const T_KRITA: P = [0.55, 0.95];
const T_RITA: P = [0.95, 2.0];             // klottret; när det är klart poppar ordet
const T_KLOCKA: f64 = 2.45;
const T_FIA: P = [2.2, 3.15];
const T_TRYCK: f64 = 3.15;                 // Fia landar: knappen trycks ner, klockan ringer
const T_RESA: f64 = 4.46;                  // Kritans resa: klockan ringer på jingelns sista ackord
const T_BLOMMOR: [f64; 3] = [3.45, 3.7, 3.95];
const T_IRIS: [f64; 4] = [4.3, 5.4, 5.75, 6.25];   // irisen runt Fias ansikte: 1400 → 240, står, → 0; sedan svart
const KLOCKA: &str = "M-50 98 Q-52 20 -40 -2 Q-24 -28 0 -30 Q24 -28 40 -2 Q52 20 50 98 Q66 104 66 116 L-66 116 Q-66 104 -50 98Z";

pub struct Kort {
    varld: Varld, kant: f64, tecken: Vec<Tecken>, flack_d: String,
    drag: Vec<Drag>, ruta: [f64; 4], under: Under,
    mork: String, ljus: String, kritmatris: String,
    landa: P, klocka: P, vanta: P,
}

impl Kort {
    pub fn new(sprak: &str) -> Result<Self, String> {
        let text = match sprak { "sv" => "Prenumerera", "en" => "Subscribe", "de" => "Abonnieren", "pl" => "Subskrybuj",
            s => return Err(format!("KORT={s} finns inte. Välj sv, en, de eller pl")) };
        let typsnitt = rustybuzz::Face::from_slice(FREDOKA, 0).ok_or("fredoka-600.ttf går inte att läsa")?;
        let bredd_av = |text: &str| { let mut b = rustybuzz::UnicodeBuffer::new(); b.push_str(text);
            rustybuzz::shape(&typsnitt, &[], b).glyph_positions().iter().map(|g| g.x_advance as f64).sum::<f64>() * PX / typsnitt.units_per_em() as f64 };
        let tw = bredd_av(text);
        let w = tw + 150.;
        // klottret: fram och tillbaka, rundade ändar, lutar 1,5° som introts titel
        let (x0, x1, steg) = (-w / 2., w / 2., 23.);
        let n = ((x1 - x0) / steg).ceil() as usize;
        let (sn, cs) = (-1.5f64).to_radians().sin_cos();
        let fl: Vec<String> = (0..=n).map(|i| {
            let i_ = i as f64; let x = x0 + i_ * steg; let j = (i_ * 2.3).sin() * 9.;
            let r = 26. * (1. - kl((x - x0).min(x1 - x) / 75.).sqrt());
            let (px, py) = if i % 2 == 1 { (x + j * 0.5, HOJD - r + (i_ * 0.7).cos() * 5.) } else { (x + j * 0.5 - 26., -HOJD + r + (i_ * 0.9).sin() * 5.) };
            format!("{:.1} {:.1}", CX + px * cs - py * sn, KY + px * sn + py * cs)
        }).collect();
        let flack_d = format!("M{}", fl.join(" L"));
        let (drag, ruta) = kr::mat(std::slice::from_ref(&flack_d));
        let mut fore = 0.;
        let tecken = text.char_indices().enumerate().map(|(j, (ix, ch))| {
            let till = bredd_av(&text[..ix + ch.len_utf8()]);
            let o = Tecken { ch, x: -tw / 2. + (fore + till) / 2., t0: T_RITA[1] + j as f64 * 0.035 };
            fore = till; o
        }).collect();
        let varld = Varld { flingor: [-40., -270.], ..Varld::ny() };   // snöflingorna i himlen till vänster om Fia, annars hamnar de bakom knappen
        let kant = ljuskant(&varld);
        let topp = KY - HOJD - LIN / 2. - 17.;   // strax över knappens kant, så att Fia sitter på kanten och inte når ner till ordet
        Ok(Kort { varld, kant, tecken, flack_d, drag, ruta, under: Under { farg: FARG.into(), k: 0.9, op: 0.82, blur: 0.03 },
            mork: blanda(FARG, "#0a2238", 0.42), ljus: blanda(FARG, "#ffffff", 0.35), kritmatris: kritmatris(FARG),
            landa: [CX - w * 0.17, topp - 58. * FIA_S / 0.34 + 8.], klocka: [CX + w / 2. + 178., KY - 64.], vanta: [CX + w / 2. + 250., KY + 240.] })
    }

    /// ordet: varje tecken kommer upp underifrån och sätter sig (som introts titel)
    fn ord<'a>(&'a self, t: f64) -> Svgr<'a> {
        let v: Vec<Svgr<'a>> = self.tecken.iter().filter(|o| t > o.t0).map(|o| {
            let k = (t - o.t0) / 0.38; let e = ut_ease(k);
            let tr = format!("translate({} {}) translate(0 {}) rotate({}) scale({}) translate(0 38)", f1(o.x), PX * 0.34, f2(30. * (1. - e) - 38.), f2(-6. * (1. - e)), f4(back(k, 1.7).max(0.01)));
            svgr!(<g transform={tr}>
                <text x="0" y="7" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size={PX} fill={self.mork.as_str()} opacity="0.75">{o.ch.to_string()}</text>
                <text x="0" y="0" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size={PX} fill={GRADDE}>{o.ch.to_string()}</text>
            </g>)
        }).collect();
        svgr!(<g filter="url(#boil)"><g transform={format!("translate({CX} {KY}) rotate(-1.5)")}>{v}</g></g>)
    }

    /// knappen: klottret, och när det är klart skugga och djup under (och ljus kant, se ljuskant). `tryck` trycker ytan ner mot djupet
    fn knapp<'a>(&'a self, t: f64, rit: Option<Svgr<'a>>, tryck: f64) -> Svgr<'a> {
        let tu = back((t - T_RITA[1]) / 0.32, 1.4);
        let bred = f1(lerp(LIN, LIN + self.kant, tu));
        let streck_b = |farg: &'a str, bred: String| svgr!(<path d={self.flack_d.as_str()} fill="none" stroke={farg} stroke-width={bred} stroke-linecap="round" stroke-linejoin="round" />);
        let streck = |farg: &'a str| streck_b(farg, bred.clone());
        let klar = t > T_RITA[1];
        let tunn = self.kant == KVALLSKANT;   // kvällen: en tunn kant runt hela knappen, ytan och djupet, som på bokstäverna i introt
        let platt = if self.kant > KVALLSKANT { 0.05 } else { 0.015 };   // utan bred kant: mer än så och djupet sticker upp ovanför ytan när Fia landar
        let yta = format!("translate({CX} {KY}) translate({} {}) scale({} {}) translate({} {})", f2(3. * tryck), f2(9. * tryck), f4(1. + 0.02 * tryck), f4(1. - platt * tryck), -CX, -KY);
        let djup = format!("translate({} {})", f2(4. * kl(tu)), f2(13. * kl(tu)));
        let under = klar.then(|| svgr!(<g>
            <g filter="url(#sk-mjuk)" opacity="0.32" transform="translate(10 22)">{streck("#0b2a55")}</g>
            {Svgr::from(tunn.then(|| svgr!(<g><g transform={djup.clone()}>{streck(&self.ljus)}</g><g transform={yta.clone()}>{streck(&self.ljus)}</g></g>)))}
            <g transform={djup.clone()}>{streck_b(&self.mork, if tunn { f1(LIN) } else { bred.clone() })}</g>
        </g>));
        svgr!(<g>
            {Svgr::from(under)}
            <g transform={yta}>{Svgr::from((klar && self.kant > KVALLSKANT).then(|| streck(&self.ljus)))}{Svgr::from(rit)}{self.ord(t)}</g>
        </g>)
    }

    /// klockan: ett gult klistermärke med gräddvit kant och djup, hänger i knoppen och svänger när den ringer
    fn klocka<'a>(&self, t: f64, e: f64) -> Svgr<'a> {
        let k = (t - T_KLOCKA) / 0.45;
        if k <= 0. { return Svgr::empty(); }
        let sv = if e > 0. { 22. * (-e * 2.6).exp() * (e * 15.).sin() } else { 0. };
        let form = |farg: &'static str, tr: &'static str| svgr!(<g transform={tr} fill={farg} stroke={farg} stroke-width="20" stroke-linejoin="round"><circle cx="0" cy="-38" r="7" /><path d={KLOCKA} /></g>);
        let tr = format!("translate({} {}) translate(0 40) rotate({}) scale({}) translate(0 -40) translate(0 -38) rotate({}) translate(0 38)",
            f1(self.klocka[0]), f1(self.klocka[1]), f2(8. * (1. - ut_ease(k))), f4(pop(k)), f2(sv));
        svgr!(<g filter="url(#boil)"><g filter="url(#sk-sak)"><g transform={tr}>
            {form("#b56a10", "translate(4 12)")}
            <circle cx={f2(-0.9 * sv)} cy="124" r="15" fill="#d98a12" stroke={GRADDE} stroke-width="9" paint-order="stroke" />
            {form(GRADDE, "translate(0 0)")}
            <circle cx="0" cy="-38" r="8" fill="#d98a12" /><path d={KLOCKA} fill="#f9cd5a" />
            <path d={KLOCKA} fill="#f6b81f" filter="url(#krita)" />
            <path d="M-64 103 L64 103 Q66 110 66 116 L-66 116 Q-66 110 -64 103Z" fill="#d98a12" opacity="0.85" />
            <path d="M-26 70 Q-30 20 -12 -6" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="0.5" />
        </g></g></g>)
    }

    /// kritirisen (som avsnittens slut): svart utanför, gräddvit vinglig ring
    fn iris<'a>(&self, t: f64) -> Svgr<'a> {
        let [i0, i1, i2, i3] = T_IRIS;
        let (r, [cx, cy]) = if t < T_OPPNA[1] { (1400. * mjuk(del(T_OPPNA, t)), [CX, KY]) } else {
            (if t < i0 { 1400. } else if t < i2 { lerp(1400., 240., mjuk(del([i0, i1], t))) } else { lerp(240., 0., mjuk(del([i2, i3], t))) }, [self.landa[0], self.landa[1] - 30.]) };
        if r >= 1400. { return Svgr::empty(); }
        if r <= 1. { return svgr!(<rect x="-50" y="-50" width="2020" height="1180" fill="#101010" />); }
        let ring = format!("M{}Z", (0..145).map(|j| { let a = j as f64 / 144. * 2. * PI; let rr = r * (1. + 0.07 * (9. * a + t * 0.8).sin());
            format!("{:.1} {:.1}", cx + rr * a.cos(), cy + rr * a.sin()) }).collect::<Vec<_>>().join("L"));
        svgr!(<g>
            <path d={format!("M-50 -50H1970V1130H-50Z {ring}")} fill="#101010" fill-rule="evenodd" />
            <path d={ring} fill="none" stroke="#fff8e0" stroke-width={f1((r / 4.).min(14.))} stroke-linejoin="round" filter="url(#boil-svep)" />
        </g>)
    }
}

impl Video for Kort {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Frames((LANGD * 30.).round() as usize) }

    /// bara effekter, på samma nivå som introts (0,4 × vol)
    fn audio(&self) -> AudioMap<'_> {
        let ljud = |fil, fran: f64, till: f64, vol: f64, tona_ut: f32| AudioTrack::new(fil, Second(fran as f32)..if till > 0. { Second(till as f32) } else { Eof })
            .volume(0.4 * vol as f32).fade_in(0.02).fade_out(tona_ut).fade_curve(FadeCurve::Linear);
        if resa().is_some() { return AudioMap::from(vec![ljud("swoosh-1.m4a", T_KRITA[0], T_KRITA[0] + 0.5, 0.5, 0.2), ljud("krita-ritar-1.m4a", T_RITA[0], T_RITA[1], 0.8, 0.2), ljud("tindra-1.m4a", T_RITA[1], 0., 0.6, 0.),
            ljud("pop-2.m4a", T_KLOCKA, 0., 0.6, 0.), ljud("ringklocka-1.m4a", T_RESA, T_RESA + 1.2, 0.55, 0.4)]); }
        let mut v = vec![
            ljud("swoosh-1.m4a", T_KRITA[0], T_KRITA[0] + 0.5, 0.5, 0.2),
            ljud("krita-ritar-1.m4a", T_RITA[0], T_RITA[1], 0.8, 0.2),
            ljud("tindra-1.m4a", T_RITA[1], 0., 0.6, 0.),
            ljud("pop-2.m4a", T_KLOCKA, 0., 0.6, 0.),
            ljud("vingflax-1.m4a", T_FIA[0], T_FIA[0] + 0.9, 0.5, 0.3),
            ljud("ringklocka-1.m4a", T_TRYCK, T_TRYCK + 1.2, 0.55, 0.4),
            ljud("glitter-1.m4a", T_TRYCK + 0.05, 0., 0.45, 0.),
        ];
        v.extend(T_BLOMMOR.iter().take(if tema().is_some() { 1 } else { 3 }).enumerate().map(|(i, t)| ljud("plopp-1.m4a", t + 0.05, 0., 0.5 - i as f64 * 0.08, 0.)));
        AudioMap::from(v)
    }

    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.index as f64 / 30.;
        let pa_resa = resa().is_some();
        let e = t - if pa_resa { T_RESA } else { T_TRYCK };
        let tryck = if e > 0. { (-e * 6.).exp() * (e * 14.).cos() } else { 0. };

        let rit = kr::bana_under("knapp", &self.drag, self.ruta, FARG, del(T_RITA, t), t, LIN, Some(&self.under));
        // kritan klottrar och lägger sig sedan på väntplatsen till höger, där den svajar tills irisen sluter sig
        let tider = Tider { inn: T_KRITA, rit: T_RITA, vanta: [T_RITA[1], T_RITA[1] + 0.8], ut: [99., 100.] };
        let krita = kr::krita_fas(t, &tider, rit.start, rit.spets, rit.slut, self.vanta)
            .map(|f| svgr!(<g filter="url(#sk-sak)">{kr::krita_bild(ctx, f.x, f.y, f.v, 0.5)}</g>));

        // Fia: flyger in från vänster, landar på knappen, tittar på klockan som ringer och sedan på tittaren
        let landa = self.landa;
        let fia = if t < T_TRYCK {
            let k = in_ut(del(T_FIA, t));
            let p = kurva(&[[-260., 640.], [160., 280.], [landa[0] - 110., landa[1] - 90.], landa], k);
            fia_bild(ctx, [p[0], p[1] + 7. * (t * 2. * PI * 1.4).sin() * (1. - k)], FIA_S, 10. * (1. - k), 0.6 + 0.4 * (t * 2. * PI * 2.8).cos(), false, false, [5., 3.])
        } else {
            let glad = (e > 0.15 && e < 0.9) || t > T_IRIS[1];   // glad igen när irisen stannar runt ansiktet
            fia_bild(ctx, [landa[0] + 3. * tryck, landa[1] + 9. * tryck], FIA_S, 0., 0.78 + 0.22 * (e * 4.2).cos(), glad, e > 1.25 && e < 1.37, if e < 0.9 { [6., 1.] } else { [0., 0.] })
        };
        let fia = if pa_resa { Svgr::empty() } else { fia };
        let gnistor = if e > 0.05 { kr::gnistor(self.klocka[0], self.klocka[1] + 40., 150., e - 0.05, 5, 30.) } else { Svgr::empty() };

        let seed = 1 + (frame.index as i64 / 5 - ((LANGD * 30. - 1.) / 5.) as i64).rem_euclid(50);
        let mitt = svgr!(<g>{self.knapp(t, rit.html, tryck)}{self.klocka(t, e)}{gnistor}{fia}{Svgr::from(krita)}</g>);
        self.varld.bild(ctx, t, LANGD, seed, &self.kritmatris, T_BLOMMOR, mitt, if pa_resa { Svgr::empty() } else { self.iris(t) })
    }
}
