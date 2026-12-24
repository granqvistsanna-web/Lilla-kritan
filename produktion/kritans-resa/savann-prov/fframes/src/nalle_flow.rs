//! Flow-nallen i samma rendering som plattan (2026-12-24), i stället för att ../../nalle-flow/lagg-pa.py lägger på den efteråt.
//! NALLE_TABELL=fil (nalle-tabell.py) slår på den, tillsammans med UTAN_NALLE=1 som tar bort 3D-nallen. Utan NALLE_TABELL går allt rakt igenom.
//! Inne i bussen ligger nallen överst i bilden. Utifrån ritar ../../utsidan den på fönstrets plats (i_rutan), bakom list, iris och tuvor.
use crate::nalle_bild::Tabell;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use std::{cell::RefCell, sync::OnceLock};

static TABELL: OnceLock<Option<Tabell>> = OnceLock::new();
fn tabell() -> Option<&'static Tabell> { TABELL.get_or_init(|| std::env::var("NALLE_TABELL").ok().map(|f| Tabell::las(&f))).as_ref() }
/// bilden kodas en gång i stället för två: samma inställning som lagg-pa.py när nallen är med, annars plattans egen
pub fn kodning(platta: &'static [(&'static str, &'static str)]) -> Option<&'static [(&'static str, &'static str)]> { Some(if std::env::var("NALLE_TABELL").is_ok() { &[("crf", "15"), ("preset", "fast")] } else { platta }) }

type Rutan = (fframes::media::ImageData<'static>, crate::nalle_bild::Bild);
thread_local! { static RUTAN: RefCell<Option<Rutan>> = const { RefCell::new(None) }; }
fn rita<'a>(r: &Rutan) -> Svgr<'a> { let (im, b) = r; fframes::svgr!(<image href={im.href()} x={b.x} y={b.y} width={b.w} height={b.h} />) }
/// nallen i den här bildrutan, i bildens px, när den sitter bakom bussens fönster
pub fn i_rutan<'a>() -> Svgr<'a> { RUTAN.with_borrow(|r| r.as_ref().map_or_else(Svgr::empty, rita)) }

/// lägger nallen på filmen. Ytterst, utanför EnTid: tabellen har en rad per färdig bildruta
pub struct MedNalle<'v, V: Video>(pub &'v V);
impl<V: Video> Video for MedNalle<'_, V> {
    const FPS: usize = V::FPS;
    const WIDTH: usize = V::WIDTH;
    const HEIGHT: usize = V::HEIGHT;
    const BACKGROUND_COLOR: fframes::Color = V::BACKGROUND_COLOR;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { self.0.audio() }
    fn define_scenes(&self) -> fframes::Scenes<'_> { self.0.define_scenes() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some(t) = tabell() else { return self.0.render_frame(frame, ctx) };
        let j = frame.index;
        let nalle: Option<Rutan> = t.bild(j).map(|mut b| (fframes::rendered_image(b.w as u32, b.h as u32, std::mem::take(&mut b.rgba)), b));
        if t.ute(j) {
            RUTAN.set(nalle);
            let ut = self.0.render_frame(frame, ctx);
            RUTAN.set(None);
            return ut;
        }
        let platta = self.0.render_frame(frame, ctx);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">{platta}{nalle.as_ref().map(rita)}</svg>)
    }
}
