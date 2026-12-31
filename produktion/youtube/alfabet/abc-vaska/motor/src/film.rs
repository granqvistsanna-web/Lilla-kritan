//! Filmen som fframes-video, och programmet: `cargo run --release -- render …` som vanligt, och `-- tid a3+1.5 g6` för tider och kamera.
use crate::*;
use fframes::{AudioMap, Color, CombinedMediaProvider, Duration, EncoderOptions, Frame, MediaDirectory, MediaProvider, RenderOptions, Video, cli};
use fframes_dylib as _;
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::kritan_ritar::{self, Kritan, Ruta, Tider};
use kritan::ljud::{self, Ljud};
use std::process::ExitCode;

struct Filmen { m: M, ljud: Vec<Ljud>, kritan: Kritan<'static> }
impl Filmen {
    fn ny(m: M) -> Self {
        let mut kritan = Kritan::new();
        // bokstaven stort mitt i bilden (a3) och sak 5 framme (g3–g4)
        let a = m.t0("a3");
        kritan.teckning("bokstav", "bokstav.png", &kritan_ritar::kontur(m.f.kontur), Ruta { ox: 0., oy: 0., w: 512., h: 512., W: 512., H: 512. },
            |_| { let s = market::BILD * market::KORT_S / 512.; [s, 0., 0., s, market::KORT[0] - 256. * s, market::KORT[1] - 256. * s] },
            Tider { inn: [a + 0.2, a + 0.9], rit: [a + 0.9, a + 3.7], vanta: [a + 3.7, a + 4.9], ut: [a + 4.9, a + 5.7] }, [a + 3.8, a + 4.5], [470., -90.], m.f.linje);
        let (g, g4, r, [kx, ky, z]) = (m.t0("g3"), m.t0("g4"), &m.f.ritad, m.kamera(m.t0("g3")));
        let [w, h] = r.wh;
        let (s, x, y) = (z * r.skala, 960. + z * (r.x - w * r.skala / 2. - kx), 540. + z * (r.fot - h * r.skala - ky));
        kritan.teckning("sak5", r.bild, &kritan_ritar::kontur(r.kontur), Ruta { ox: 0., oy: 0., w, h, W: w, H: h }, move |_| [s, 0., 0., s, x, y],
            Tider { inn: [g + 0.2, g + 0.9], rit: [g + 0.9, g + 5.6], vanta: [g + 5.6, g4 + 0.9], ut: [g4 + 0.9, g4 + 1.7] }, [g4, g4 + 0.8], r.vanta, r.farg);
        Filmen { ljud: ljud::las(&serde_json::to_string(&m.ljudlista()).unwrap(), ROT), kritan, m }
    }
}
impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.m.langd as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (s, t) = (&self.m, (frame.seconds() as f64 * FPS as f64).round() / FPS as f64);
        let (vagg, golv, skugga) = (s.f.vagg, s.f.golv, s.f.skugga);
        let (sl, _) = s.slag_vid(t);
        let m = s.kam_m(t);
        let kam = format!("matrix({} 0 0 {} {:.2} {:.2})", m[0], m[3], m[4], m[5]);
        // bokstavskortet (a3, h1) ligger på arket, som också syns över slagen före och efter medan det dras ner och upp
        let varlden = match sl.vy { Uppifran => s.uppifran(ctx, t), Kort => Svgr::empty(), Sidan if s.ute(t) => s.framme(ctx, t), Sidan => s.hemma(ctx, t) };
        // botten: rummet (vägg och ljusare golv) eller platsen framme, fast i världen. Uppifrån bara golvet
        let botten = match sl.vy { Uppifran => svgr!(<rect width="1920" height="1080" fill={golv} />), Kort => svgr!(<rect width="1920" height="1080" fill={vagg} />),
            Sidan if s.ute(t) => svgr!(<g transform={kam.clone()}>{s.b.ute_bak(s, ctx, t)}</g>),
            Sidan => svgr!(<g transform={kam.clone()}>
                <rect x="-2000" y="-2000" width="6000" height={2000. + GOLVKANT} fill={vagg} />{tapet(m)}{s.b.pa_vaggen(s, ctx, t)}<rect x="-2000" y={GOLVKANT} width="6000" height="3000" fill={golv} />
                <path d={format!("M-2000 {GOLVKANT} H4000")} stroke={s.f.list} stroke-width="7" stroke-linecap="round" /></g>) };
        let textur = |y: f64| ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} y={y} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />));
        // arket i tre lager: skuggan under kanten och papperet, dess textur (ytterst i bilden, som bottnens, så att den blandas likadant),
        // och den vita kanten med det som ligger på kortet
        let ark_y = s.ark(t);
        let vag = |y: f64| format!("M-20 {y:.2} q245 -10 490 0 t490 0 t490 0 t490 0");      // underkanten: lätt vågig, som klippt för hand
        let ark_bak = ark_y.map(|y| svgr!(<g><rect y={y} width="1920" height="54" fill="url(#arkskugga)" /><rect y="-200" width="1920" height={y + 200.} fill={vagg} /></g>));
        let ark_textur = ark_y.and_then(|y| textur(y - 1920.));
        let ark_fram = ark_y.map(|y| svgr!(<g><path d={vag(y - 3.)} fill="none" stroke={vagg} stroke-width="16" /><path d={vag(y + 1.)} fill="none" stroke="#FFFFFF" stroke-width="10" /><g transform={format!("translate(0 {:.2})", y - ARK_NERE)}>{s.kortet(ctx, t)}</g></g>));
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                <filter id="boil-a" filterUnits="userSpaceOnUse" x="-600" y="-300" width="3200" height="1700">
                    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={(t * 6.).floor() % 50. + 1.} />
                    <feDisplacementMap in="SourceGraphic" scale={2.5 / m[0]} />
                </filter>
                <linearGradient id="arkskugga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color={skugga} stop-opacity="0.24" /><stop offset="100%" stop-color={skugga} stop-opacity="0" /></linearGradient>
                <radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%"><stop offset="55%" stop-color={skugga} stop-opacity="0" /><stop offset="100%" stop-color={skugga} stop-opacity="0.12" /></radialGradient>
            </defs>
            {botten}
            {textur(0.)}
            <g transform={kam}>{varlden}</g>
            {s.b.over(s, ctx, t)}
            {ark_bak}{ark_textur}{ark_fram}
            {s.market(ctx, t)}
            {self.kritan.rita(ctx, t)}
            {s.gnistor(t)}
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {s.remsa(t)}
        </svg>)
    }
}

/// programmet för en bokstav (src/main.rs)
pub fn kor(b: impl Bokstav + 'static, bilder: &(impl for<'x> MediaProvider<'x> + 'static)) -> ExitCode {
    let m = M::ny(b);
    // `-- tid`: alla slag med start och längd · `-- tid a3+1.5 h1-0.2`: sekunden och kameran [x, y, zoom] för varje
    let arg: Vec<String> = std::env::args().skip(1).collect();
    if arg.first().is_some_and(|a| a == "tid") {
        if arg.len() == 1 { for sl in m.f.slag { println!("{} {:.2} {:.2}", sl.id, m.t0(sl.id), sl.d); } println!("slut {:.2} 0", m.langd); }
        for a in &arg[1..] { let (id, o) = a.split_at(a.find(['+', '-']).unwrap_or(a.len())); let t = m.t0(id) + if o.is_empty() { 0. } else { o.parse::<f64>().expect("sekunder") }; let [x, y, z] = m.kamera(t); println!("{a} {t:.4} {x} {y} {z}"); }
        return ExitCode::SUCCESS;
    }
    if arg.first().is_some_and(|a| a == "ljud") { for x in m.ljudlista() { println!("{x}"); } return ExitCode::SUCCESS; }      // `-- ljud`: hela ljudlistan, en rad per ljud
    if arg.first().is_some_and(|a| a == "saker") { for (i, t) in m.f.ting.iter().enumerate() { println!("{} {} {} {}", i + 1, t.bild, t.v, t.tal.skala); } return ExitCode::SUCCESS; }
    let film = Filmen::ny(m);
    let ljudmapp = MediaDirectory::read_folder(ljud::ljudmapp(&film.ljud, ROT, film.m.f.namn)).expect("ljudmappen");
    let ljud = ljudmapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([bilder as &dyn MediaProvider, &ljud]);
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");
    cli::new(&film, RenderOptions {
        media: Some(&media),
        video_encoder_options: EncoderOptions { preferred_encoder: Some("libx264"), codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]), ..Default::default() },
        ..Default::default()
    })
    // OnePipeline: flera GPU-sammanhang blandar ihop bilder i enstaka rutor (format/fframes.md, Fallgropar)
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia renderer"))
    .preview(fframes_native_player::cli_preview)
    .run()
}
