//! En fil per bokstav: `film()` bygger den. Ny bokstav (q.rs är mallen):
//! 1. klossar/bokstaver/<id>.mjs: drag, färg och plattor (kloss 0 = märket, sedan sakerna i den ordning som `Sak::ny(namn, ki, …)` säger), `node klossar/exportera.mjs <id>`.
//! 2. GEMEN i exportera.mjs, `node exportera.mjs <id>` (den dansande versalen och gemenen, och dragen som kritan följer).
//! 3. <id>.rs här: `Bokstav`, sakerna i ritordning, kompisen (`Frukt::ny`), `Lek`, och delarna 1–8 med orden i film.rs. Lägg till den i `film` nedan.
//! En sak utan kloss har ki 0 och ställs med `stall` (korgen) eller följer en annan med `folj` (wokens framkant). En skål i två lager: `bild` (baksidan), `inre` (det som rör sig i den) och `framkant`.
use crate::film::Film;
mod q;
mod w;

pub fn film(id: &str) -> Film {
    match id { "q" => q::film(), "w" => w::film(), _ => panic!("ingen bokstav {id} i src/bokstaver/") }
}
