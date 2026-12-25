//! Fjärilen Fia, rad för rad efter figur() och rita() i assets/karaktarer/fjarilen-fia/premium/uttryck.html. Hon flyger: bara kropp,
//! två vingar (`vingar` i ansiktet och posen: upp i grader, `vinge` i posen: ihopfälld 0–1) och ansiktet, inga armar, ben eller klappgnista.
//! Huvudet skakar och nickar med sidans egen huvud() (bara ansiktsgruppen, ingen boj).
//! Utelämnat (som i de andra modulerna): skuggan.
use crate::rigg::{Ansikte, Pose};
use crate::v2::{Vb, bild, f1, par, ram};
use fframes::{FFramesContext, Svgr};

/// skapaBlinka(3)
pub const BLINK: u32 = 3;
const FOTTER: f64 = 800.;
const KROPP: f64 = 753.;
const RIGG_VINGE: [(f64, f64); 2] = [(440., 558.), (584., 551.)];
const OGON: [[f64; 2]; 2] = [[457., 411.], [566., 410.]];
const KINDER: [[f64; 2]; 2] = [[436., 453.], [587., 452.]];
const MUN: [f64; 2] = [514., 448.];
const LINJE: &str = "#2a1d1a";
const MUNLINJE: &str = "#2a1d1a";
const MUNFARG: &str = "#7a2a1c";
const KIND: &str = "#ec8f96";

pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a> {
    let r = p.rikt.clamp(-1., 1.);
    let a = r.abs();
    let (u, sx, sy, sank) = (p.upp, 1. + p.bred, f.strack + p.strack, p.sank);
    let (vinge, vingar, f_vingar) = (par(&p.ovrigt, "vinge"), par(&p.ovrigt, "vingar"), par(&f.ovrigt, "vingar"));
    let figuren = format!("translate({} {}) rotate({} 512 {FOTTER})", f1(p.x), f1(p.lyft), f1(f.luta + p.luta + 3. * r));
    let kropp_tr = format!("translate(0 {}) translate(512 {KROPP}) scale({} {}) translate(-512 {})", f1(sank), f1(sx), f1(sy), -KROPP);

    // vingarna: vrids upp kring roten och trycks ihop mot vridlinjen; i riktningsposen trycks den bortre ihop och den närmre lyfts
    let vinge_tr: [String; 2] = std::array::from_fn(|i| {
        let (x, y) = RIGG_VINGE[i];
        let sg = if i == 1 { -1. } else { 1. };
        let bort = (i == 0) == (r > 0.);
        let ihop = (vinge[i] + if bort { 0.3 * a } else { 0. }).min(0.92);
        let grader = sg * (f_vingar[i] + vingar[i] + if bort { 0. } else { 6. * a });
        let (dx, dy) = ((sx - 1.) * (x - 512.) + 14. * r, -(sy - 1.) * (KROPP - y) + sank);
        format!("translate({} {}) rotate({} {x} {y}) translate({x} {y}) scale({} {}) translate({} {})",
            f1(dx), f1(dy), f1(grader), f1(1. - ihop), f1(1. - 0.06 * ihop), -x, -y)
    });

    // ansiktet glider med riktningen och blicken; huvud(): skak och nick lägger sin förskjutning framför
    let (sk, ni) = (p.skak[0], p.nick[0]);
    let huvud = if sk != 0. || ni != 0. { format!("translate({} {}) rotate({} 512 430) ", f1(18. * sk), f1(14. * ni), f1(3. * sk)) } else { String::new() };
    let (fx, fy) = (18. * r, 3. * a - 8. * u);
    let drag_tr = format!("{huvud}translate({} {}) rotate({} 512 430) translate(512 430) scale({} 1) translate(-512 -430)", f1(fx), f1(fy), f1(5. * r), f1(1. - 0.08 * a));

    // ögonen
    let dy = f.ogon_y - 3. * u;
    let ogon: Vec<Svgr<'a>> = (0..2).map(|i| {
        let [x, y] = OGON[i];
        let oga_tr = format!("translate({} {}) scale({} {})", f1(x + f.titt[0]), f1(y + dy + f.titt[1]), f1(f.ogon_s[0]), f1(f.ogon_s[1]));
        let ly = -23. + f.lock[i] * 36.;
        let w = 15. * (1. - (ly / 22.).powi(2)).max(0.).sqrt();
        let klipp = format!("M-36 {} H{} Q0 {} {} {} H36 V50 H-36Z", f1(ly), f1(-w), f1(ly + 7.), f1(w), f1(ly));
        let lock = format!("M{} {} Q0 {} {} {}", f1(-w), f1(ly), f1(ly + 7.), f1(w), f1(ly));
        let sg = if i == 1 { 1. } else { -1. };
        let bryn_tr = format!("translate({} {}) rotate({})", f1(x + 0.8 * f.titt[0]), f1(y - 42. + f.bryn_y[i] + dy), f1(sg * (f.bryn_v + f.bryn_v2[i])));
        let id = format!("fia-lock-{i}");
        let url = format!("url(#fia-lock-{i})");
        let tr = format!("translate({} {})", f1(x), f1(y + dy));
        fframes::svgr!(<g>
            <g transform={oga_tr} opacity={(1. - f.glad[i]) * (1. - f.sov)}>
                <clipPath id={id}><path d={klipp} /></clipPath>
                <g clip-path={url}><ellipse rx="16" ry="22" fill={LINJE} /><circle cx="-5" cy="-9" r="5.5" fill="#fff" /></g>
                <path d={lock} fill="none" stroke={LINJE} stroke-width="5" stroke-linecap="round" opacity={(f.lock[i] * 8.).clamp(0., 1.)} />
            </g>
            <path d="M-17 5 Q0 -15 17 5" transform={tr.clone()} opacity={f.glad[i]} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />
            <path d="M-16 -2 Q0 12 16 -2" transform={tr} opacity={f.sov} fill="none" stroke={LINJE} stroke-width="5" stroke-linecap="round" />
            <path d="M-14 3 Q0 -5 14 3" transform={bryn_tr} opacity={f.bryn} fill="none" stroke={LINJE} stroke-width="5" stroke-linecap="round" />
        </g>)
    }).collect();
    let kinder: Vec<Svgr<'a>> = KINDER.iter().map(|&[x, y]|
        fframes::svgr!(<ellipse cx={x} cy={y} rx="24" ry="15" fill={KIND} opacity={f.kind} />)).collect();

    // munnen: bara en båge, och en öppen mun
    let (cx, b, le) = (MUN[0] + f.le_x, f.le_bred, f.le);
    let ey = MUN[1] - 8. * le;
    let le_d = format!("M{} {} Q{} {} {} {}", f1(cx - 24. * b), f1(ey), f1(cx), f1(ey + 28. * le), f1(cx + 24. * b), f1(ey));
    let [rx, ry, d, my] = f.mun;
    let h = ry * 4. / 3.;
    let topp = h * (1. - d);
    let mun_d = format!("M{} {} C{} {} {} {} {} {} C{} {} {} {} {} {}Z",
        f1(cx - rx), f1(my), f1(cx - rx), f1(my - topp), f1(cx + rx), f1(my - topp), f1(cx + rx), f1(my),
        f1(cx + rx), f1(my + h), f1(cx - rx), f1(my + h), f1(cx - rx), f1(my));

    ram("fia", vb, s, t, fframes::svgr!(<g transform={figuren}>
        {bild(ctx, "fia-wing-l.png", vinge_tr[0].clone(), 1.)}{bild(ctx, "fia-wing-r.png", vinge_tr[1].clone(), 1.)}
        <g transform={kropp_tr}>
            {bild(ctx, "fia-body.png", String::new(), 1.)}
            <g transform={drag_tr}>
                {kinder}
                {ogon}
                <g>
                    <path d={mun_d} fill={MUNFARG} />
                    <path d={crate::rigg::sned(&le_d, f.sned)} fill="none" stroke={MUNLINJE} stroke-width="5" stroke-linecap="round" opacity={f.streck} />
                </g>
            </g>
        </g>
    </g>))
}
