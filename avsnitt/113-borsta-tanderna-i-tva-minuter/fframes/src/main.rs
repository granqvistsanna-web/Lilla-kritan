#[cfg(all(
    not(test),
    feature = "dynamic-linking",
    any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static"),
))]
use fframes_dylib as _;
use borsta113::{djuren::Bilder, video::{Filmen, HEIGHT, WIDTH}};
use fframes::{CombinedMediaProvider, EncoderOptions, MediaDirectory, MediaProvider, RenderOptions, cli};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConcurrencyPolicy, SkiaPipelineConfig, metal::SkiaMetalCtx};
use std::process::ExitCode;

fn main() -> ExitCode {
    let bilder = Bilder::new().expect("media");
    let video = Filmen::new();
    let ljudmapp = MediaDirectory::read_folder(video.ljudmapp()).expect("ljudmappen");
    let ljud = ljudmapp.process_media_source().expect("ljudet");
    let media = CombinedMediaProvider::from([&bilder as &dyn MediaProvider, &ljud]);
    let gpu = SkiaMetalCtx::new(WIDTH, HEIGHT).expect("GPU context");

    cli::new(&video, RenderOptions {
        media: Some(&media),
        video_encoder_options: EncoderOptions {
            preferred_encoder: Some("libx264"),
            codec_params: Some(&[("crf", "20"), ("preset", "medium"), ("tune", "animation")]),
            ..Default::default()
        },
        ..Default::default()
    })
    // En GPU-kontext (OnePipeline), inte MaxPerformance: med flera kontexter på en gång ritar renderaren enstaka rutor fel (en del
    // från en annan bild, en del som saknas; zebran med lejonets fot 2026-12-24). Tre hela renderingar med tre kontexter gav 4–15
    // felritade rutor var, med en kontext blev alla tre exakt lika. Det kostar tid (utkastet 85 s i stället för 50 s). Se kolla-rutor.py.
    .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig { concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline, ..Default::default() }).expect("skia renderer"))
    .run()
}
