//! SVG som text → Svgr i körningen (fframes egna svgr! läser bara SVG som skrivs i Rust-koden). `href="bild:<hash>"` byts mot bilden.
use fframes::usvgr::svgtree::{AId, Attribute, EId, NestedNodeData, NestedNodeKind, NestedSvgDocument, SvgAttributeValue, roxmltree};
use fframes::{Svgr, media::ImageData};

/// en bild med eget mått (fframes bildcache skiljer bilder på adress + mått): `matt` = bildens riktiga px, resten är utfyllnad
pub struct Bild { pub data: ImageData<'static>, pub matt: [f64; 2] }

pub fn tolka<'a>(text: &str, bild: &dyn Fn(&str) -> Option<&'a Bild>) -> Svgr<'static> {
    let hel = format!("<g xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">{text}</g>");
    let doc = match roxmltree::Document::parse(&hel) { Ok(d) => d, Err(e) => { eprintln!("svg: {e}: {}", text.chars().take(200).collect::<String>()); return Svgr::empty(); } };
    Svgr { svg_tree: NestedSvgDocument::from_nodes(doc.root_element().children().map(|c| nod(c, bild)).filter(Option::is_some).collect()) }
}

fn nod<'a>(n: roxmltree::Node, bild: &dyn Fn(&str) -> Option<&'a Bild>) -> Option<NestedNodeData<'static>> {
    if n.is_text() { let t = n.text()?; if t.trim().is_empty() { return None; }
        return Some(NestedNodeData { kind: NestedNodeKind::Text(roxmltree::StringStorage::new_owned(t)), attrs: Box::new([]), children: vec![], static_hash: None }); }
    if !n.is_element() { return None; }
    let tag = EId::from_str(n.tag_name().name())?;
    let b = (tag == EId::Image).then(|| n.attributes().find(|a| a.name() == "href").and_then(|a| a.value().strip_prefix("bild:")).and_then(bild)).flatten();
    let mut attrs: Vec<Attribute<'static>> = n.attributes().filter_map(|a| {
        let name = AId::from_str(a.name())?;
        if let Some(b) = b { match name {
            AId::Href => return Some(Attribute { name, value: SvgAttributeValue::ImageData(b.data.href()) }),
            AId::Width | AId::Height => return None, _ => {} } }
        Some(Attribute { name, value: a.value().to_string().into() }) }).collect();
    if let Some(b) = b {   // utfyllnaden ligger till höger och nederst: rutan växer lika mycket, så bilden hamnar exakt som förut
        let m = &b.data.metadata;
        for (name, a, px, hel) in [(AId::Width, "width", b.matt[0], m.width), (AId::Height, "height", b.matt[1], m.height)] {
            let v = n.attribute(a).and_then(|v| v.parse::<f64>().ok()).unwrap_or(px); attrs.push(Attribute { name, value: format!("{:.4}", v * hel as f64 / px).into() }); }
        attrs.retain(|a| a.name != AId::PreserveAspectRatio); attrs.push(Attribute { name: AId::PreserveAspectRatio, value: "none".into() });
    }
    Some(NestedNodeData { kind: NestedNodeKind::Element { tag_name: tag }, attrs: attrs.into(), children: n.children().map(|c| nod(c, bild)).collect::<Vec<_>>().into_iter().filter(Option::is_some).collect(), static_hash: None })
}
