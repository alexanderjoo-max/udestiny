export const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

/**
 * One shader draws every ribbon of light on the site.
 * v = 0 page background (opaque plum), 1 portrait card, 2 indigo, 3 rose, 4 gold,
 * 5 phone wallpaper. Variants 1-5 are drawn on black and composited with mix-blend-mode: screen.
 */
export const FRAG = `
precision highp float;
uniform vec2 r;
uniform float t;
uniform float v;
uniform float dim;

const vec3 GOLD = vec3(1.0, .69, .36);
const vec3 IVORY = vec3(1.0, .89, .72);
const vec3 INDIGO = vec3(.40, .33, .98);
const vec3 LILAC = vec3(.56, .44, .98);
const vec3 ROSE = vec3(.86, .42, .46);

float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

// A sheet of silk stretched between two curves. Where the curves meet, the
// same light is squeezed into less space, so the pinch glows.
vec3 sheet(vec2 p, float ph, float amp, float fr, vec3 a, vec3 b){
  float s = t * .16;
  float y1 = amp * sin(fr * p.x + ph + s) + .35 * amp * sin(fr * .53 * p.x - ph + s * .7);
  float y2 = .9 * amp * sin(fr * .82 * p.x + ph * 1.7 + 1.1 - s * .8) - .3 * amp * sin(fr * .4 * p.x + s);
  float w = y2 - y1;
  float aw = abs(w);
  float lo = min(y1, y2), hi = max(y1, y2);
  float u = clamp((p.y - y1) / (w + (w < 0. ? -.001 : .001)), 0., 1.);
  float e = .004 + .03 * aw;
  float inside = smoothstep(lo - e, lo + e, p.y) * (1. - smoothstep(hi - e, hi + e, p.y));
  float dens = .03 / (aw + .03);
  float folds = .72 + .28 * sin(u * 30. + p.x * 4.) * sin(u * 11. - p.x * 2.);
  float fill = inside * (.13 + .55 * dens) * (.3 + .7 * pow(abs(u - .5) * 2., 1.6)) * folds;
  float d1 = abs(p.y - y1), d2 = abs(p.y - y2);
  float mid = p.y - .5 * (y1 + y2);
  float squeeze = exp(-aw * 17.);
  float pinch = (exp(-mid * mid * 2600.) * .75 + exp(-abs(mid) * 26.) * .30) * squeeze;
  vec3 c = mix(a, b, smoothstep(.05, .95, u)) * fill;
  c += mix(a, IVORY, .35) * (exp(-d1 * 260.) * .55 + exp(-d1 * 30.) * .10);
  c += b * (exp(-d2 * 260.) * .34 + exp(-d2 * 26.) * .09);
  c += mix(a, IVORY, .45) * pinch;
  return c;
}

void main(){
  vec2 uv = gl_FragCoord.xy / r;
  float asp = r.x / r.y;
  vec2 p = (uv - .5) * vec2(asp, 1.);
  vec3 c = vec3(0.);

  if (v < .5) {
    c = mix(vec3(.086, .043, .098), vec3(.125, .070, .150), smoothstep(-.2, 1.1, uv.x * .5 + (1. - uv.y) * .6));
    c += vec3(.055, .022, .050) * exp(-dot(p - vec2(-asp * .5, -.35), p - vec2(-asp * .5, -.35)) * 3.);
    vec2 q = rot(-.30) * (p - vec2(asp * .34, .33));
    float m = smoothstep(-.62, .05, q.x);
    c += sheet(q, .4, .085, 3.6, GOLD, INDIGO) * m * dim;
    c += sheet(rot(.12) * q + vec2(.1, .015), 1.3, .10, 2.9, LILAC, GOLD) * m * .4 * dim;
    q = rot(.10) * (p - vec2(asp * .06, -.47));
    c += sheet(q, 2.5, .12, 2.5, GOLD, INDIGO) * .9 * dim;
  } else if (v < 1.5) {
    // Portrait: ribbons rise around the subject, light pools at its feet.
    bool tall = asp < .72;
    vec2 o = tall ? vec2(0., .5 - .30 * asp / .47) : vec2(asp * -.215, 0.);
    float z = tall ? 1.55 : 1.;
    vec2 q = (p - o) * z;
    float bodyGlow = exp(-pow(length(q * vec2(1.9, 1.0)), 2.) * 5.);
    c += mix(LILAC, GOLD, .55) * bodyGlow * .34;
    float m = exp(-pow(abs(q.x) * 2.1, 4.)) * (tall ? smoothstep(-.62, -.35, q.y) : 1.);
    c += sheet(vec2(q.y, q.x), .9, .19, 5.2, GOLD, INDIGO) * 1.25 * m;
    c += sheet(vec2(q.y + .2, -q.x - .02), 3.6, .16, 4.3, LILAC, INDIGO) * .75 * m;
    vec2 f = (q - vec2(0., -.415)) * vec2(2.5, 17.);
    c += mix(GOLD, IVORY, .4) * exp(-dot(f, f) * 2.4) * .8;
    f *= vec2(.5, .36);
    c += LILAC * exp(-dot(f, f) * 2.4) * .16;
  } else if (v > 4.5) {
    // Lucky Wallpaper: ribbons rise through a halo.
    vec2 q = p - vec2(0., -.03);
    c += mix(LILAC, GOLD, .6) * exp(-dot(q, q) * 16.) * .5;
    c += INDIGO * exp(-dot(p - vec2(.2, .5), p - vec2(.2, .5)) * 5.) * .4;
    c += sheet(vec2(q.y, q.x), 5.0, .12, 5.6, GOLD, INDIGO) * 1.1;
    c += sheet(vec2(q.y - .1, -q.x), 2.2, .10, 4.4, ROSE, LILAC) * .7;
  } else {
    vec3 a = v < 2.5 ? INDIGO : (v < 3.5 ? ROSE : GOLD);
    vec3 b = v < 2.5 ? LILAC : (v < 3.5 ? mix(GOLD, ROSE, .4) : mix(ROSE, GOLD, .5));
    float w = min(asp, 3.4);
    vec2 q = rot(-.34) * (p - vec2(asp * .5 - w * .22, -.34));
    float m = smoothstep(-w * .42, w * .18, q.x);
    c += sheet(q * .62, v * 1.3, .16, 3.4, a, b) * m * .85;
    c += a * exp(-dot(q, q) * 1.6) * .10;
  }

  c = 1. - exp(-c * 1.25);
  c += (hash(gl_FragCoord.xy) - .5) / 190.;
  gl_FragColor = vec4(c, 1.);
}
`;
