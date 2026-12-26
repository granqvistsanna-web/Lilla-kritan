//! ABC väska BOKSTAVEN, på den delade motorn (../motor, ../MOTORN-KLAR.md).
use abc_vaska::*;
use fframes::{FFramesContext, Svgr, svgr};

//                      bild        bildens mått   greppet     framför magen  storlek i handen
const ETT: SakTal = sak("ett.png", 420., 420., (210., 380.), (210., 380.), 0.62, None, &[]);
const TVA: SakTal = sak("tva.png", 420., 420., (210., 380.), (210., 380.), 0.62, None, &[]);
const TRE: SakTal = sak("tre.png", 420., 420., (210., 380.), (210., 380.), 0.62, None, &[]);
const FYRA: SakTal = sak("fyra.png", 420., 420., (210., 380.), (210., 380.), 0.62, None, &[]);
const FEM: SakTal = sak("fem.png", 420., 420., (210., 380.), (210., 380.), 0.62, None, &[]);

const SLAG: &[Slag] = &[
    slag("a1", Sidan, 5.2, &[(3.0, "Hej älgen!")]),
    slag("a2", Sidan, 5.4, &[(0.4, "Älgen ska …!"), (3.0, "Väskan är tom.")]),
    slag("a3", Kort, 8.6, &[(0.5, "Kritan ritar en bokstav."), (6.3, "Bokstaven BOKSTAVEN!")]),
    slag("a4", Sidan, 5.4, &[(0.5, "Bara saker på BOKSTAVEN får följa med.")]),
    // 1
    slag("1a", Sidan, 2.3, &[]),
    slag("1b", Sidan, 3.6, &[(0.2, "…")]),
    slag("1c", Sidan, 2.6, &[]),
    slag("1d", Sidan, 2.6, &[(0.4, "En ett!")]),
    slag("1e", Sidan, 6.2, &[(0.5, "Börjar ett på BOKSTAVEN?")]),
    slag("1f", Sidan, 2.6, &[(0.2, "Ja! …")]),
    slag("1g", Sidan, 1.5, &[]),
    slag("1h", Uppifran, 3.8, &[(1.5, "… ligger i väskan.")]),
    slag("1i", Sidan, 2.6, &[]),
    // 2
    slag("2a", Sidan, 2.3, &[]),
    slag("2b", Sidan, 3.6, &[]),
    slag("2c", Sidan, 2.6, &[]),
    slag("2d", Sidan, 2.6, &[]),
    slag("2e", Sidan, 5.2, &[]),
    slag("2f", Sidan, 2.8, &[]),
    slag("2g", Sidan, 1.5, &[]),
    slag("2h", Uppifran, 3.8, &[]),
    slag("2i", Sidan, 2.6, &[]),
    // 3, den som stannar hemma
    slag("3a", Sidan, 2.3, &[]),
    slag("3b", Sidan, 3.6, &[]),
    slag("3c", Sidan, 2.6, &[]),
    slag("3d", Sidan, 2.6, &[]),
    slag("3e", Sidan, 6.2, &[]),
    slag("3f", Sidan, 3.4, &[(0.3, "Nej. …")]),
    slag("3g", Sidan, 4.0, &[(0.3, "… får stanna hemma.")]),
    // 4
    slag("4q", Uppifran, 2.6, &[(0.5, "Vad fattas här?")]),
    slag("4r", Uppifran, 4.0, &[]),
    slag("4a", Sidan, 2.3, &[]),
    slag("4b", Sidan, 3.0, &[]),
    slag("4c", Sidan, 2.6, &[]),
    slag("4d", Sidan, 2.6, &[]),
    slag("4e", Sidan, 3.6, &[]),
    slag("4g", Sidan, 1.5, &[]),
    slag("4h", Uppifran, 3.8, &[]),
    slag("4i", Sidan, 2.6, &[]),
    // 5
    slag("5q", Uppifran, 4.6, &[(0.4, "Och vad fattas här?")]),
    slag("5a", Sidan, 2.3, &[]),
    slag("5b", Sidan, 3.0, &[]),
    slag("5c", Sidan, 2.6, &[]),
    slag("5d", Sidan, 2.6, &[]),
    slag("5e", Sidan, 3.6, &[]),
    slag("5g", Sidan, 1.5, &[]),
    slag("5h", Uppifran, 3.8, &[]),
    slag("5i", Sidan, 2.6, &[]),
    // full väska, vägen dit
    slag("f1", Uppifran, 9.4, &[(0.3, "Vad ligger i väskan?"), (2.4, "Ett."), (3.6, "Två."), (4.8, "Fyra."), (6.0, "Fem."), (7.3, "Alla börjar på BOKSTAVEN!")]),
    slag("f2", Sidan, 5.6, &[(0.3, "Väskan är full.")]),
    slag("f3", Sidan, 4.4, &[(0.6, "Nu går älgen till …")]),
    // framme
    slag("g1", Sidan, 5.2, &[(3.8, "Framme!")]),
    slag("g2", Sidan, 4.8, &[(0.5, "Men …?")]),
    slag("g3", Sidan, 7.4, &[(0.6, "Kritan ritar något på BOKSTAVEN."), (3.4, "Hmm."), (4.8, "Vad blir det?")]),
    slag("g4", Sidan, 5.6, &[(0.5, "En …!"), (2.2, "… börjar på BOKSTAVEN."), (4.0, "Tack, kritan!")]),
    slag("g6", Sidan, 5.4, &[(0.7, "Ett."), (2.0, "Två.")]),
    // helbilden och hej då
    slag("h1", Kort, 11.0, &[(0.5, "Bokstaven BOKSTAVEN."), (2.2, "Ett."), (3.4, "Två."), (4.6, "Fyra."), (5.8, "Fem."), (7.0, "Ritad."), (8.6, "Alla börjar på BOKSTAVEN!")]),
    slag("h2", Sidan, 6.2, &[(0.5, "Hej då, älgen!"), (2.8, "Hej då, BOKSTAVEN!")]),
];

const FILM: Film = Film {
    namn: "abc-vaska-x",
    vagg: "#FCEFBF", golv: "#FEF8E2", list: "#EBD594", skugga: "#6B4A12", farg: "#8B4A7E", linje: "#6E3763",
    toner: ["abc-x-recept-3/x-glad.m4a", "abc-x-recept-3/x-ja.m4a", "abc-x-recept-3/x-nej.m4a", "abc-x-recept-3/x-hejda.m4a"],
    huvud: [0., -200., 40., 50.],      // HUVUD_M, skrivs ut av bygg-bokstav.mjs
    kontur: include_str!("../data/bokstav-kontur.json"), matt: include_str!("../data/matt.json"),
    plagg: [290., 198., 443., 177.5], plagg_under: true,
    ting: [
        Ting { bild: "ett", wh: [420., 420.], ord: "ett", tal: &ETT, v: -12., ut: 1., hand: [950., 450.], slapp: [930., 440.] },
        Ting { bild: "tva", wh: [420., 420.], ord: "två", tal: &TVA, v: -12., ut: -1., hand: [950., 450.], slapp: [930., 440.] },
        Ting { bild: "tre", wh: [420., 420.], ord: "tre", tal: &TRE, v: -12., ut: 1., hand: [950., 450.], slapp: [930., 440.] },
        Ting { bild: "fyra", wh: [420., 420.], ord: "fyra", tal: &FYRA, v: -12., ut: -1., hand: [950., 450.], slapp: [930., 440.] },
        Ting { bild: "fem", wh: [420., 420.], ord: "fem", tal: &FEM, v: -12., ut: 1., hand: [950., 450.], slapp: [930., 440.] },
    ],
    slag: SLAG,
    ja_s: [5.0, 4.0, 5.0, 2.2, 2.2],
    broms: &[1, 2, 3, 4, 5],
    charm: true, bonk: true, ute_kam: [900., 480., 0.9], vaska_ute: 240., alg_ute: 780.,
    ritad: Ritad { bild: "ritad.png", wh: [1200., 800.], skala: 0.6, x: 1400., fot: MARK, ord: "ritad", kontur: include_str!("../data/ritad-kontur.json"), vanta: [-40., -330.], farg: "#5A3714" },
    hopp: &[Hopp { i: 1, slag: "g6", s: 0.6, mal: [1050., MARK], b: 165., hojd: 330. }, Hopp { i: 2, slag: "g6", s: 1.9, mal: [1700., MARK], b: 165., hojd: 330. }],
};

pub struct BOKSTAVEN;
impl Bokstav for BOKSTAVEN {
    fn film(&self) -> Film { FILM }

    /// skämten. None: motorns steg
    fn algen(&self, _m: &M, t: f64, id: &str, s: f64) -> Option<Option<Alg>> {
        Some(Some(match id {
            "1i" | "2i" | "4i" | "5i" => (HEMMA, gladdans(s, t), None),
            _ => return None,
        }))
    }

    fn ute_bak<'a>(&self, _m: &M, _ctx: &FFramesContext<'a, '_>, _t: f64) -> Svgr<'a> {
        svgr!(<g>
            <rect x="-2000" y="-2000" width="6000" height={2000. + GOLVKANT} fill="#CFE9F2" />
            <rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill="#DDF0D8" />
            <path d={format!("M-2000 {GOLVKANT} H4000")} stroke="#BCDDB8" stroke-width="7" stroke-linecap="round" />
        </g>)
    }

    fn ljud(&self, m: &M) -> Vec<Value> { vec![fx("skrammel-1", m.t0("1b") + 0.25, 0.7)] }
}
