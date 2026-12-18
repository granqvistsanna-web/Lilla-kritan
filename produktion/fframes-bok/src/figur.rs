//! En figur på ett kort i boken (uppslag.js figurKort): origo i fötterna, ny textur ur riggens SVG varje bildruta,
//! baksidan av vitt papper som syns när kortet fallit vid stängningen. Gäller alla figurer; 072:s kanin är den första.
use crate::ljus::hex;
use fframes::Svgr;
use fframes::three_d::*;
use std::sync::Arc;

pub struct FigurKort { pub fram: NodeId, pub bak: NodeId, pub vb: (f64, f64, f64, f64) }

impl FigurKort {
    /// `vb` = riggens viewBox i 1024-rutan, `fotter` = fötternas y i rutan, `e` = meter per px, `ton` = kortets färg (FrontSide, emissive 0,3)
    pub fn ny(scen: &mut Scene, namn: &str, vb: (f64, f64, f64, f64), fotter: f64, e: f64, ton: Rgb) -> Self {
        let (bx, by, bw, bh) = (vb.0 as f32, vb.1 as f32, vb.2 as f32, vb.3 as f32);
        let en = e as f32;
        let geo = Geometry::plane(bw * en, bh * en).translate((bx + bw / 2. - 512.) * en, (fotter as f32 - (by + bh / 2.)) * en, 0.);
        let fram = scen.add(Node::mesh(geo.clone(), Material::standard(ton).roughness(1.).emissive(ton, 0.3).transparent()).named(namn));
        // baksidan: vitt papper (figurKort: färg svart, emissive #F4ECDD, alphaTest 0,5, BackSide)
        let mut bmat = Material::standard(Rgb::linear(0., 0., 0.)).roughness(1.).emissive(hex("#F4ECDD"), 1.).transparent();
        bmat.side = Side::Back; bmat.depth_write = true;
        let bak = scen.add_to(fram, Node::mesh(geo, bmat).named(&format!("{namn}-bak")));
        // ingen kastad skugga framifrån: figurKort är FrontSide, och three.js ritar då skuggan med baksidan (shadowSide), som solen framifrån aldrig ser
        if let Some(m) = scen[fram].mesh_mut() { m.cast_shadow = false; }
        FigurKort { fram, bak, vb }
    }

    /// kastad skugga bara när kortet fallit bakåt (`fallen` = fallningen e under 0,5): three.js ritar FrontSide-kortets skugga
    /// med baksidan, som vetter mot solen först då. Varje bildruta, även när figuren inte syns.
    pub fn skugga(&self, s: &mut Scene, fallen: f64) { if let Some(m) = s[self.bak].mesh_mut() { m.cast_shadow = fallen < 0.5; } }

    /// figurens SVG (riggens rita()) genom figurens tonmatris → kortets textur. `fallen` = fallningen e (skriver djup över 0,3)
    pub fn satt<'a>(&self, s: &mut Scene, ctx: &fframes::FFramesContext<'a, '_>, svg: Svgr<'a>, ton: &'a str, fallen: f64) {
        let (w, h) = (self.vb.2, self.vb.3);
        let svg = fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={w} height={h}>
            <defs><filter id="figurTon" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={ton} /></filter></defs>
            <g filter="url(#figurTon)">{svg}</g>
        </svg>);
        if let Some(im) = ctx.render_svgr(svg, w as u32, h as u32) {
            let tex = Arc::new(Texture::from_image(&im));
            if let Some(m) = s[self.bak].material_mut() { m.map = Some(tex.clone()); }
            if let Some(m) = s[self.fram].material_mut() { m.map = Some(tex.clone()); m.emissive_map = Some(tex); m.depth_write = fallen > 0.3; }
        }
    }
}
