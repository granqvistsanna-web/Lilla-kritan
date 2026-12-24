//! Kaninen i 109 (gäst i rad 25s–38), ritad som riggsidan assets/karaktarer/kaninen-kanel/premium/uttryck.html ritar den i
//! scener/papperet/kanin.js: kanel::rita_naken (samma ritning som de äldre böckernas `rita`, inte nya stilen) och den röda spaden överst.
//! Ansiktet, posen och spadens läge är färdiga tal ur data/lagen.json (ruta.kanin.f, .p och .spade): ARMROR.satt och liv() är redan pålagda.
//! Den som anropar lägger på `plats`, `tr` och line boil. Sidan ritar ingen vit kant i kod (den sitter i bilderna).
//!
//! Bilderna (ctx.get_image: filnamn ← källa under assets/):
//!   kanel-{ear-l,ear-r,tail,leg-l,leg-r,arm-l,arm-r,body-tom,mage,nos}.png ← karaktarer/kaninen-kanel/premium/cut-tunn/ (samma namn)
//!   spade-rod-tunn.png ← rekvisita/spade-rod/cut/spade-rod-tunn.png
//!
//! Utelämnat, finns aldrig i filmens data: tänder, tunga, tårar, borsten, saker i handen (hall), kläder, ligga/golv och mesh-böjda delar.
//! Klappens händer (kanel-arm-{l,r}-klapp.png) ritas bara när posens hand är på, vilket inte heller händer.
use fframes::{FFramesContext, Svgr};
use kritan::kanel;
/// ruta.kanin.f och ruta.kanin.p läses rakt in i dem (serde, okända fält hoppas över)
pub use kritan::rigg::{Ansikte, Pose};

/// Det som ligger inne i figurens <g> (riggens 1024-ruta, fötterna på y 947): skuggan, kaninen och spaden (`spade` = dess transform, None = ingen).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, spade: Option<&str>) -> Svgr<'a> {
    let spaden = match spade.zip(ctx.get_image("spade-rod-tunn.png")) {
        Some((tr, im)) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={tr.to_string()} />),
        None => Svgr::empty(),
    };
    kanel::rita_naken(ctx, f, p, "kanin-", spaden)
}
