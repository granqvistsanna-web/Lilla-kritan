//! Kritans bok i fframes: det som är gemensamt för bokavsnitten, porterat ur three.js-koden (se PLAN.md).
//! bok: pärmen och korten · kamera: vyerna · rigg: rörelsemotorn för v2-riggarna · kanel: kaninen ritad som SVG · disa: lila dinon ritad som SVG
//! hugo: hunden Hugo ritad som SVG (091, med Plats::SistIKropp för bygghjälmen)
//! pip: kycklingen Pip ritad som SVG (097, med Plats::FramArm för glassen i vingen)
//! ludde: lammet Ludde ritat som SVG (102, med saken i tassen: sak)
//! ella: älgen Ella ritad som SVG (109, med äpplet och spaden; ansiktet och posen kommer ur JS-scenens lagen.json)
//! ella_ror: älgens rörelser (109, 115)
//! rader: radernas tider · uppslag: bok.glb in i scenen · ljus: ljuset + graderingen · bild: renderaren, ramen, skärpan, kritirisen
//! v2: de övriga v2-figurerna (en modul och en cargo-feature per figur, se v2/mod.rs och prov/figur/)
//! figur: en figur på ett kort · ljud: effektljudet · varld: en hel three.js-scen utan bok (exportera-scen.mjs)
pub mod bild;
pub mod bok;
pub mod disa;
pub mod ella;
pub mod ella_ror;
pub mod elsa;
pub mod fagel;
pub mod figur;
pub mod fyrben;
pub mod hugo;
pub mod kamera;
pub mod kanel;
pub mod kanel_grav;
pub mod klistermarke;
pub mod kritan_ritar;
pub mod ljud;
pub mod ljus;
pub mod ludde;
pub mod pip;
pub mod rader;
pub mod rigg;
pub mod ror;
pub mod sak;
pub mod uppslag;
pub mod v2;
pub mod varld;
