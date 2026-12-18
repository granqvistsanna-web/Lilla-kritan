// Lilla Kritan: the depth pass of a cut out (a blended surface that writes depth). As
// three.js alphaTest, texels under the cutoff of the draw (attrs.w) throw no shadow.

struct ShadowPass {
    view_proj: mat4x4f,
}

// `Draw` in `scene.wgsl`.
struct Draw {
    model: mat4x4f,
    normal_matrix: mat4x4f,
    color: vec4f,
    emissive: vec4f,
    pbr: vec4f,
    flags: vec4f,
    maps: vec4f,
    attrs: vec4f,
    uv_transforms: array<vec4f, 5>,
}

@group(0) @binding(0) var<uniform> shadow_pass: ShadowPass;
@group(1) @binding(0) var<uniform> draw: Draw;
@group(1) @binding(1) var map_tex: texture_2d<f32>;
@group(1) @binding(4) var tex_sampler: sampler;

struct InstanceIn {
    @location(1) model_0: vec4f,
    @location(2) model_1: vec4f,
    @location(3) model_2: vec4f,
    @location(4) model_3: vec4f,
}

struct ShadowOut {
    @builtin(position) clip: vec4f,
    @location(0) depth: f32,
    @location(1) uv: vec2f,
}

@vertex
fn vs_shadow(@location(0) position: vec3f, @location(5) uv: vec2f, copy: InstanceIn) -> ShadowOut {
    let model = mat4x4f(copy.model_0, copy.model_1, copy.model_2, copy.model_3);
    let clip = shadow_pass.view_proj * (draw.model * (model * vec4f(position, 1.0)));
    var out: ShadowOut;
    out.clip = vec4f(clip.xy, 0.5 * clip.w, clip.w);
    out.depth = clip.z / clip.w;
    let t = draw.uv_transforms[0];
    out.uv = uv * t.xy + t.zw;
    return out;
}

@fragment
fn fs_shadow(in: ShadowOut) -> @builtin(frag_depth) f32 {
    var alpha = draw.color.a;
    if (draw.maps.x > 0.5) {
        alpha *= textureSampleLevel(map_tex, tex_sampler, in.uv, 0.0).a;
    }
    if (alpha < draw.attrs.w) {
        discard;
    }
    return clamp(in.depth, 0.0, 1.0);
}
