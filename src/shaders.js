/* ---- 2. Shaders. One draw call for every bird, one for every shadow ---- */

// The page is the ground, seen from this height above the horizon. A bird in the air is drawn
// further up the page and its shadow stays where it is.
const VIEW_ELEVATION = (38 * Math.PI) / 180,
  SIN_VIEW = Math.sin(VIEW_ELEVATION),
  COS_VIEW = Math.cos(VIEW_ELEVATION);

const BIRD_VERTEX = `
precision highp float;
in vec4 aA, aB, aC, aD;
in vec4 i0, i1, i2, i3, i4, i5, i6, i7, i8, i9;   // i9: crest, body length, eye size, flat forehead
uniform vec4 uView;      // left, top, width, height of the canvas in page pixels
uniform vec2 uTilt;      // sine and cosine of the viewing elevation
out vec3 vLocal; out vec3 vNormal; out vec4 vTags; out vec3 vExtra;
flat out vec4 vBird; flat out vec4 vBird2;

vec3 turn(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 rotX(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
vec3 rotY(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
vec3 rotZ(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
vec2 dir2(float a) { return vec2(cos(a), sin(a)); }
float bodyRadius(float z) { float t = clamp((z + 0.6) / 1.08, 0.0, 1.0); return 0.285 * pow(max(sin(3.14159265 * pow(t, 1.35)), 0.0), 0.76); }

float alongBody(float z) { return 0.2 + (z - 0.2) * i9.y; }
const vec3 PIVOT = vec3(0.0, 0.09, 0.27);
vec3 headTurn(vec3 v, float w) { return rotX(rotY(rotX(rotZ(v, i2.z * w), i2.y * w), i2.x * w), i2.w * w); }

void main() {
  float part = aA.w, plump = i6.x * i4.w;
  vec3 p = vec3(0.0), n = vec3(0.0, 1.0, 0.0);
  vLocal = aA.xyz; vTags = vec4(0.0); vExtra = vec3(0.0);
  bool worldSpace = false;

  if (part < 2.5) {                                              // skin, beak, eyes
    float w = aB.w; vec3 c = vec3(0.0, 0.175, 0.43); vec3 q = aA.xyz; n = aB.xyz;
    if (part > 1.5) {
      vec3 e = normalize(vec3(aC.x * 0.80, 0.16, 0.50));
      q = c + e * vec3(0.182, 0.19, 0.203) + aA.xyz * i9.z; vLocal = aA.xyz; vTags.z = aC.x;
      vExtra = aA.xyz * vec3(aC.x, 1.0, 1.0);
    } else if (part > 0.5) {
      float hook = aA.z * aA.z * i6.w * (aC.x > 0.0 ? 0.75 : 0.15);
      q = c + vec3(aA.x * i6.w * 0.85, aA.y * i6.w * (aC.x > 0.0 ? 1.0 : 0.7) - 0.035 - hook, 0.165 + aA.z * i6.z);
      vTags.y = aA.z; vTags.z = aC.x;
    } else {
      vLocal = q; vTags.y = w;
      // A crest is the back of the crown drawn out to a point. A crow has a low, sloping forehead instead.
      vec3 h = (q - c) / 0.205; float up = dot(normalize(h), vec3(0.0, 0.88, -0.475)), peak = pow(smoothstep(0.30, 1.0, up), 1.5) * i9.x * w;
      q += vec3(0.0, 0.80, -0.60) * peak * 0.30; q.x *= 1.0 - 0.45 * min(peak * 1.6, 1.0); n = normalize(n + vec3(h.x * 2.2, 0.0, 0.0) * peak);
      q.y -= i9.w * 0.07 * smoothstep(0.1, 0.9, h.y) * w * smoothstep(-0.9, 0.4, h.z); vTags.x = peak;
    }
    q = c + (q - c) * mix(1.0, i6.y, w);
    q.xy *= mix(vec2(plump * 0.94, plump), vec2(1.0), w); q.z = mix(alongBody(q.z), q.z, w);
    vec3 v = headTurn(q - PIVOT, w);
    p = PIVOT + v + w * i8.x * vec3(0.0, -0.035, -0.10);
    n = headTurn(n, w);
  } else if (part < 3.5) {                                       // wing feathers
    float u = aA.x, v = aA.y, side = aC.z, fold = i3.x, scale = i7.y;
    float settle = smoothstep(0.55, 1.0, fold), closing = smoothstep(0.0, 1.0, fold);
    float sweep = i8.w;
    float a0 = mix(-0.21 - sweep * 0.4, -1.40, closing), a1 = mix(0.38 + sweep * 0.2, 1.26, closing), a2 = mix(-0.14 - sweep, -1.54, closing);
    vec2 elbow = 0.24 * dir2(a0), wrist = elbow + 0.34 * dir2(a1);
    vec2 root = aD.z < 0.5 ? elbow * aB.x : aD.z < 1.5 ? elbow + (wrist - elbow) * aB.x : wrist + 0.24 * dir2(a2) * aB.x;
    root += aD.xy * closing;
    float along = mix(aB.y - sweep * (aD.z > 1.5 ? 0.85 : 0.15), aB.z, closing);
    vec2 d = dir2(along), s = vec2(-d.y, d.x);
    float tip = aD.w < 0.5 ? 2.6 : 4.0;
    float outline = sqrt(max(1.0 - pow(u, tip), 0.0)) * (0.72 + 0.28 * smoothstep(0.0, 0.35, u));
    vec2 q = (root + d * u * aB.w + s * v * aC.x * outline) * scale;
    float lift = aC.y + v * 0.006 - v * v * 0.005;
    float bend = u * u * aB.w;

    // Open: the wing plane hinges at the shoulder and the hand lags behind the arm.
    float hinge = i3.y + i3.z * smoothstep(0.15, 1.15, q.x);
    float nOpen = lift - 0.10 * bend - 0.05 * q.x * q.x;
    float cs = cos(hinge), sn = sin(hinge), st = sin(i3.w), ct = cos(i3.w);
    vec3 open = vec3(q.x * cs - nOpen * sn, q.x * sn + nOpen * cs + q.y * st, q.y * ct);
    vec3 nO = normalize(vec3(-sn, cs * ct, -st) + vec3(0.0, 0.0, 0.10 * u) + vec3(s.x, 0.0, s.y) * v * 0.22);
    open.x += 0.155; open.y += 0.125; open.z += 0.17;
    // Closed: the same wing wraps around the flank.
    float z = 0.20 + q.y, arc = 0.62 + q.x / 0.29 * mix(1.0, 0.72, smoothstep(-0.1, -0.7, z));
    float r = max(bodyRadius(0.2 + (z - 0.2) / i9.y) * plump, 0.085 + 0.10 * smoothstep(-0.75, -0.35, z)) + 0.010 + lift * 0.42;
    vec3 shut = vec3(sin(arc) * r, cos(arc) * r - 0.005 + 0.03 * smoothstep(-0.3, -0.7, z), z);
    vec3 nS = normalize(vec3(sin(arc), cos(arc), 0.12) + vec3(cos(arc), -sin(arc), 0.0) * v * 0.22);
    p = mix(open, shut, settle); n = normalize(mix(nO, nS, settle));
    p.x *= side; n.x *= side;
    vLocal = vec3(u, v, aD.w); vTags = vec4(aC.w, 0.0, side, u * aB.w); vExtra = vec3(settle, aB.w, aB.x);
  } else if (part < 4.5) {                                       // tail
    float u = aA.x, v = aA.y, a = aB.y * i4.x;
    vec2 d = vec2(sin(a), -cos(a)), s = vec2(-d.y, d.x);
    float outline = sqrt(max(1.0 - pow(u, 5.0), 0.0)) * (0.7 + 0.3 * smoothstep(0.0, 0.5, u));
    vec2 q = vec2(aB.y * 0.032, 0.0) + (d * u * aB.w + s * v * aC.x * outline) * vec2(1.0, i7.x);
    vec3 t = vec3(q.x, 0.010 + aC.y - 0.05 * u * u - v * v * 0.004, q.y);
    p = rotX(t, i4.y) + vec3(0.0, 0.005, alongBody(-0.44));
    n = rotX(normalize(vec3(s.x * v * 0.2 + aB.y * 0.12, 1.0, 0.0)), i4.y);
    vLocal = vec3(u, v, 7.0); vTags = vec4(aC.w, 0.0, aC.z, u * aB.w); vExtra = vec3(1.0, aB.w, 0.0);
  } else {                                                       // legs and toes
    worldSpace = true;
    vec3 fw = turn(i1, vec3(0.0, 0.0, 1.0)); vec3 f = normalize(vec3(fw.x, 0.0, fw.z) + vec3(0.0, 0.0, 1e-4)); vec3 r = vec3(f.z, 0.0, -f.x);
    float side = aC.x, tuck = max(i4.z, 0.0), reach = max(-i4.z, 0.0);
    vec3 hip = turn(i1, vec3(side * 0.10, -0.17, -0.06));
    vec3 stand = r * side * 0.10 + f * 0.045 - vec3(0.0, i7.z, 0.0);
    vec3 foot = mix(stand, turn(i1, vec3(side * 0.09, -0.27, -0.30)), tuck);
    foot = mix(foot, turn(i1, vec3(side * 0.12, -0.50, 0.12)), reach);
    vec3 knee = mix(hip, foot, 0.45) - f * 0.10 * (1.0 - tuck);
    if (part < 5.5) {
      float u = aA.x; vec3 c = mix(mix(hip, knee, u), mix(knee, foot, u), u);
      vec3 axis = normalize(foot - hip); vec3 sx = normalize(cross(axis, f + vec3(0.0, 0.001, 0.0))); vec3 sy = cross(axis, sx);
      n = sx * cos(aA.y) + sy * sin(aA.y);
      p = c + n * (0.021 + 0.055 * pow(1.0 - u, 4.0)); vLocal = vec3(u, 0.0, 0.0);
    } else {
      float a = aA.z; vec3 d = f * cos(a) + r * sin(a); float grip = max(tuck, reach * 0.4);
      d = normalize(mix(d, d * 0.4 - vec3(0.0, 0.9, 0.0), grip)); vec3 sx = normalize(cross(d, vec3(0.0, 1.0, 0.02))); vec3 sy = cross(sx, d);
      n = sx * cos(aA.y) + sy * sin(aA.y);
      p = foot + d * aA.x * (a > 3.0 ? 0.09 : 0.14) + n * 0.018 * (1.15 - aA.x) + vec3(0.0, 0.012, 0.0); vLocal = vec3(1.0, 0.0, 0.0);
    }
  }
  if (!worldSpace) { p = turn(i1, p); n = turn(i1, n); }
  vec3 world = i0.xyz + p * i0.w;
  vNormal = n; vTags.w += 0.0;
  vBird = i5; vBird2 = vec4(part, i7.w, i8.y, i8.z);
  if (part < 2.5 || part > 4.5) vTags.w = world.y / i0.w; else vTags.y = world.y / i0.w;
  float sx = world.x - uView.x, sy = world.z * uTilt.x - world.y * uTilt.y - uView.y;
  float depth = (world.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + world.y * uTilt.x;
  gl_Position = vec4(sx / uView.z * 2.0 - 1.0, 1.0 - sy / uView.w * 2.0, -depth / 4000.0, 1.0);
}`;

const BIRD_FRAGMENT = `
precision highp float;
in vec3 vLocal; in vec3 vNormal; in vec4 vTags; in vec3 vExtra;
flat in vec4 vBird; flat in vec4 vBird2;
uniform vec2 uTilt; uniform float uNight; uniform vec3 uKey, uSky, uBounce;
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float step2(float e, float w, float x) { return smoothstep(e - w, e + w, x); }
vec3 srgb(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }

// h: position in the head (unit sphere), p: rest position, w: how much of this point is head.
vec3 skinColor(float sp, vec3 p, vec3 h, float w, float seed) {
  float streak = noise(vec2(atan(p.x, p.y + 0.2) * 16.0, p.z * 7.0 + seed));
  float back = step2(0.055, 0.07, p.y - 0.10 * (p.z + 0.1) + 0.02 * streak);
  float vent = step2(-0.24, 0.07, -p.z - 0.45);
  float head = step2(0.5, 0.25, w), face = step2(0.0, 0.15, h.z);
  vec3 c;
  if (sp < 0.5) {                                                // goldfinch
    c = mix(srgb(250., 206., 44.), srgb(224., 178., 34.), back);
    c = mix(c, srgb(250., 246., 232.), step2(0.36, 0.05, -p.z));
    float cap = step2(0.62, 0.07, h.y * 0.80 + h.z * 0.62) * head * step2(0.18, 0.08, h.y);
    c = mix(c, srgb(22., 20., 22.), cap);
  } else if (sp < 1.5) {                                         // robin
    vec3 breast = srgb(205., 84., 30.);
    c = mix(breast, srgb(112., 104., 96.), back);
    c = mix(c, srgb(240., 236., 228.), step2(0.27, 0.06, -p.z) * (1.0 - back));
    float hood = head * step2(-0.42, 0.12, h.y + h.z * 0.05);
    c = mix(c, srgb(48., 45., 46.), hood);
    float chin = head * step2(0.25, 0.12, h.z) * step2(0.40, 0.08, -h.y) * step2(0.55, 0.2, 1.0 - abs(h.x));
    c = mix(c, mix(srgb(230., 224., 214.), srgb(60., 52., 50.), smoothstep(0.35, 0.65, streak)), chin * 0.45);
  } else if (sp < 2.5) {                                         // chickadee
    vec3 buff = srgb(226., 190., 146.), white = srgb(248., 244., 236.);
    c = mix(white, buff, step2(0.13, 0.08, abs(p.x)) * step2(0.02, 0.12, -p.z));
    c = mix(c, srgb(142., 140., 130.), back);
    float cap = head * step2(0.30, 0.05, h.y + 0.10 * h.z - 0.02);
    float bib = 1.0 - step2(0.135, 0.015, length((p - vec3(0.0, 0.035, 0.56)) * vec3(0.95, 0.9, 0.62)));
    c = mix(c, white, head * (1.0 - cap));
    c = mix(c, srgb(20., 20., 22.), max(cap, bib));
  } else if (sp < 3.5) {                                         // bluebird
    vec3 blue = srgb(48., 100., 186.), rust = srgb(204., 100., 48.);
    c = mix(rust, srgb(244., 240., 234.), step2(0.12, 0.08, -p.z));
    c = mix(c, blue, back);
    c = mix(c, blue, head * step2(-0.22, 0.12, h.y - h.z * 0.12));
  } else if (sp < 4.5) {                                         // wren
    vec3 brown = srgb(146., 88., 46.), buff = srgb(228., 190., 140.);
    c = mix(buff, brown, back);
    c *= 1.0 - 0.22 * back * step(0.5, fract(p.z * 13.0));
    c = mix(c, mix(srgb(238., 220., 188.), brown, step2(-0.02, 0.12, h.y)), head);
    float brow = head * step2(0.36, 0.05, h.y) * (1.0 - step2(0.54, 0.05, h.y)) * step2(0.30, 0.1, abs(h.x));
    c = mix(c, srgb(250., 238., 214.), brow);
    c = mix(c, srgb(104., 58., 30.), head * step2(0.10, 0.05, h.y) * (1.0 - step2(0.30, 0.05, h.y)) * step2(0.45, 0.1, abs(h.x)));
  } else if (sp < 5.5) {                                         // house finch
    vec3 red = srgb(172., 54., 58.), brown = srgb(128., 98., 78.), pale = srgb(232., 218., 200.);
    float marks = step2(0.56, 0.10, streak);
    c = mix(mix(pale, srgb(122., 92., 72.), marks * 0.75 * step2(0.05, 0.1, abs(p.x))), brown * (1.0 - 0.35 * marks), back);
    c = mix(c, red, max(step2(0.10, 0.10, p.z) * (1.0 - back), head * (1.0 - 0.45 * step2(0.4, 0.1, abs(h.x)) * step2(0.2, 0.2, -h.z))));
    c = mix(c, red * 0.95, step2(0.34, 0.05, -p.z) * back);
  } else if (sp < 6.5) {                                         // crow
    c = srgb(19., 20., 27.);
  } else if (sp < 7.5) {                                         // blue jay
    vec3 blue = srgb(74., 118., 204.), pale = srgb(226., 228., 232.), black = srgb(22., 24., 34.);
    c = mix(mix(pale, srgb(186., 192., 204.), step2(0.10, 0.10, p.z) * 0.6), blue, back);
    float crown = head * step2(0.30, 0.07, h.y - 0.12 * h.z);
    c = mix(c, pale, head * (1.0 - crown) * step2(-0.62, 0.1, h.z)); c = mix(c, blue, crown);
    float collar = 0.473 * p.y + 0.882 * p.z - 0.412; c = mix(c, black, (1.0 - step2(0.030, 0.012, abs(collar))) * (1.0 - crown));
    c = mix(c, black, head * (1.0 - step2(0.10, 0.04, abs(h.y - 0.16))) * step2(0.30, 0.1, h.z) * (1.0 - step2(0.78, 0.05, abs(h.x))));
  } else if (sp < 8.5) {                                         // cardinal
    vec3 red = srgb(214., 30., 32.);
    c = mix(red, srgb(176., 38., 40.), back * (1.0 - head));
    c = mix(c, srgb(24., 18., 20.), head * (1.0 - step2(0.60, 0.05, length((h - vec3(0.0, -0.16, 0.98)) * vec3(0.92, 1.0, 1.0)))));
  } else if (sp < 9.5) {                                         // cardinal, female
    vec3 tan_ = srgb(206., 166., 122.), dusk = srgb(162., 126., 98.);
    c = mix(tan_, dusk, back * (1.0 - 0.6 * head)); c = mix(c, srgb(198., 78., 60.), head * step2(0.55, 0.12, h.y) * 0.75);
    c = mix(c, srgb(74., 60., 58.), head * (1.0 - step2(0.52, 0.06, length(h - vec3(0.0, -0.16, 0.98)))) * 0.85);
  } else if (sp < 10.5) {                                        // dark-eyed junco
    vec3 slate = srgb(74., 78., 90.);
    c = mix(srgb(248., 248., 248.), slate, max(back, step2(0.235, 0.022, p.z + 0.30 * abs(p.x) + 0.45 * p.y)));
    c = mix(c, srgb(58., 61., 72.), head * 0.7);
  } else if (sp < 11.5) {                                        // snow bunting
    vec3 white = srgb(252., 251., 249.), rust = srgb(206., 148., 94.);
    c = mix(white, mix(srgb(216., 182., 142.), srgb(86., 70., 60.), step2(0.52, 0.12, streak)), back * (1.0 - head) * 0.85);
    c = mix(c, rust, head * step2(0.50, 0.14, h.y - 0.1 * h.z) * 0.85);
    c = mix(c, rust, head * (1.0 - step2(0.34, 0.12, length(vec2(h.y + 0.12, h.z - 0.10)))) * step2(0.45, 0.1, abs(h.x)) * 0.8);
    c = mix(c, rust, (1.0 - step2(0.09, 0.05, abs(p.z - 0.26 + p.y * 0.4))) * (1.0 - back) * step2(0.08, 0.05, abs(p.x)) * 0.55);
  } else {                                                       // goldfinch, female
    c = mix(srgb(226., 204., 92.), srgb(156., 142., 82.), back); c = mix(c, srgb(246., 242., 224.), step2(0.32, 0.06, -p.z));
  }
  return c;
}

// The base, edge and tip colors of a feather. row: 0 primaries .. 6 scapulars, 7 tail.
void featherColor(float sp, float row, float order, out vec3 base, out vec3 edge, out vec3 tip) {
  bool flight = row < 1.5, greater = row > 1.5 && row < 2.5, median = row > 2.5 && row < 3.5, tertial = row > 4.5 && row < 5.5, tail = row > 6.5, small = !flight && !greater && !median && !tertial && !tail;
  if (sp < 0.5) { base = srgb(26., 25., 28.); edge = srgb(70., 68., 66.); tip = base;
    if (greater || median) tip = srgb(250., 248., 240.); if (tertial || row == 1.0) edge = srgb(222., 220., 210.);
    if (row > 5.5 && !tail) { base = srgb(240., 192., 22.); edge = base; tip = base; } if (tail) edge = srgb(236., 234., 226.); }
  else if (sp < 1.5) { base = srgb(78., 73., 69.); edge = srgb(142., 134., 124.); tip = base; if (small) { base = srgb(104., 97., 90.); edge = srgb(130., 122., 112.); tip = base; }
    if (tail) { base = srgb(48., 46., 47.); edge = srgb(74., 70., 70.); tip = order > 0.85 ? srgb(236., 234., 230.) : base; } }
  else if (sp < 2.5) { base = srgb(84., 86., 90.); edge = srgb(222., 224., 224.); tip = edge * 0.7; if (small) { base = srgb(134., 133., 126.); edge = srgb(150., 149., 142.); tip = base; } if (tail) { edge = srgb(186., 188., 190.); tip = base; } }
  else if (sp < 3.5) { base = srgb(44., 92., 178.); edge = srgb(104., 150., 218.); tip = base; if (row < 0.5) { base = srgb(38., 56., 98.); tip = srgb(30., 34., 50.); edge = srgb(62., 112., 196.); } }
  else if (sp < 4.5) { base = srgb(150., 92., 50.); edge = srgb(172., 112., 66.); tip = base; }
  else if (sp < 5.5) { base = srgb(100., 78., 64.); edge = srgb(196., 172., 148.); tip = base; if (greater || median) tip = srgb(226., 200., 178.); if (small) { base = srgb(128., 98., 78.); edge = srgb(158., 126., 104.); tip = base; } }
  else if (sp < 6.5) { base = srgb(17., 18., 25.); edge = srgb(38., 40., 55.); tip = srgb(12., 12., 17.); }
  else if (sp < 7.5) { base = srgb(48., 100., 204.); edge = srgb(86., 138., 224.); tip = greater || row == 1.0 || (tail && order > 0.4) || tertial ? srgb(248., 249., 252.) : base; if (small) { base = srgb(84., 122., 200.); edge = srgb(112., 148., 214.); tip = base; } }
  else if (sp < 8.5) { base = srgb(150., 28., 32.); edge = srgb(206., 46., 42.); tip = base; if (small || median) { base = srgb(182., 34., 36.); edge = srgb(204., 48., 46.); tip = base; } if (tail) { base = srgb(186., 26., 30.); edge = srgb(214., 48., 44.); } }
  else if (sp < 9.5) { base = srgb(150., 84., 66.); edge = srgb(200., 84., 60.); tip = base; if (small || median) { base = srgb(166., 128., 98.); edge = srgb(184., 146., 114.); tip = base; } if (tail) { base = srgb(168., 72., 56.); edge = srgb(204., 92., 68.); } }
  else if (sp < 10.5) { base = srgb(58., 61., 72.); edge = srgb(108., 112., 126.); tip = base; if (small) { base = srgb(74., 78., 90.); edge = srgb(88., 92., 106.); tip = base; } if (tail && order > 0.55) { base = srgb(246., 247., 250.); edge = base; tip = base; } }
  else if (sp < 11.5) { base = srgb(250., 250., 250.); edge = base; tip = base; if (row < 0.5) { base = srgb(40., 38., 42.); edge = srgb(120., 116., 114.); tip = base; } if (tertial || row > 5.5 && !tail) { base = srgb(70., 58., 52.); edge = srgb(214., 172., 126.); tip = edge; } if (tail && order < 0.6) { base = srgb(44., 42., 46.); edge = srgb(230., 226., 220.); tip = base; } }
  else { base = srgb(52., 50., 50.); edge = srgb(168., 160., 130.); tip = base; if (greater || median) tip = srgb(236., 216., 160.); if (small) { base = srgb(150., 138., 84.); edge = srgb(170., 158., 100.); tip = base; } if (tail) edge = srgb(210., 206., 190.); }
}

void main() {
  float part = vBird2.x, sp = vBird.x, seed = vBird.y, height;
  float doze = floor(vBird2.w + 0.5) * 0.01, peek = (vBird2.w - floor(vBird2.w + 0.5)) / 0.45;   // peek: one eye opens, -1 left, +1 right
  vec3 V = vec3(0.0, uTilt.x, uTilt.y), N = normalize(vNormal);
  bool under = dot(N, V) < 0.0; if (under) N = -N;
  bool crow = sp > 5.5 && sp < 6.5;
  vec3 albedo; float gloss = 0.0, ao = 1.0, sheenMask = 1.0, crisp = 1.0;   // crisp: feathers larger than a pixel
  if (part < 0.5) {
    height = vTags.w;
    vec3 h = (vLocal - vec3(0.0, 0.175, 0.43)) / 0.205;
    albedo = skinColor(sp, vLocal, h, vTags.y, seed);
    // Fine overlapping body feathers, faded out when they get smaller than a pixel.
    float angle = atan(vLocal.x, vLocal.y + 0.05), px = max(fwidth(vLocal.z) * 20.0, 1e-4), wobble = noise(vec2(angle * 3.0, vLocal.z * 9.0) + seed);
    vec2 g = vec2(angle * 7.0 + wobble, vLocal.z * 20.0 + wobble * 2.2);
    g.x += 0.5 * floor(mod(g.y, 2.0)); float sc = length(vec2(fract(g.x) - 0.5, fract(g.y) * 0.8));
    float down = noise(vec2(angle * 34.0, vLocal.z * 11.0 + seed)) - 0.5;
    float detail = 1.0 - smoothstep(0.25, 0.8, px);
    albedo *= 1.0 + ((0.14 * step2(0.55, 0.25, sc) - 0.09) * (1.0 - 0.7 * vTags.y) + 0.26 * down) * detail;
    N = normalize(N + vec3(down, sc - 0.5, -down) * 0.16 * detail);
    vec3 eyeDir = normalize(vec3(sign(h.x) * 0.80, 0.16, 0.50)); float ring = distance(normalize(h), eyeDir);
    if (vTags.y > 0.5) {
      if (sp > 0.5 && sp < 1.5) albedo = mix(albedo, srgb(240., 236., 228.), step2(0.44, 0.03, 0.68 - ring) * step2(0.07, 0.03, abs(normalize(h).y - eyeDir.y)));
      else albedo *= 1.0 - 0.35 * step2(0.42, 0.05, 0.72 - ring) * (crow ? 0.0 : 1.0);
    }
  } else if (part < 1.5) {
    height = vTags.w; gloss = 0.35; sheenMask = 0.4;
    albedo = sp < 0.5 ? srgb(238., 150., 92.) : sp < 1.5 ? srgb(238., 182., 50.) : sp < 2.5 ? srgb(34., 34., 38.) : sp < 3.5 ? srgb(40., 40., 46.) : sp < 4.5 ? srgb(122., 98., 78.) : sp < 5.5 ? srgb(150., 136., 122.) : sp < 6.5 ? srgb(38., 40., 50.) : sp < 7.5 ? srgb(34., 35., 42.) : sp < 9.5 ? srgb(240., 104., 52.) : sp < 10.5 ? srgb(244., 200., 190.) : sp < 11.5 ? srgb(238., 172., 70.) : srgb(222., 158., 116.);
    albedo *= mix(1.0, 0.72, step2(0.6, 0.3, vTags.y)); if (vTags.z < 0.0) albedo *= 0.75;
  } else if (part < 2.5) {
    height = vTags.w; float lid = 1.15 - 2.3 * max(vBird.z - max(peek * vTags.z, 0.0), 0.0);
    albedo = srgb(16., 12., 12.); gloss = 1.0; sheenMask = 0.0;
    if (vLocal.y > lid) { gloss = 0.0; albedo = skinColor(sp, vec3(0.1, 0.2, 0.5), vec3(vTags.z * 0.8, 0.16, 0.5), 1.0, seed) * 0.8 + 0.015; if (crow) albedo = srgb(86., 92., 114.); }
  } else if (part < 4.5) {
    height = vTags.y; float u = vLocal.x, v = vLocal.y, row = vLocal.z, dist = vTags.w, len = vExtra.y;
    vec3 base, edge, tip; featherColor(sp, row, vTags.x, base, edge, tip);
    albedo = mix(base, edge, smoothstep(0.52, 0.86, abs(v)) * (0.35 + 0.65 * smoothstep(0.1, 0.5, u)) * (v < 0.0 ? 0.55 : 1.0));
    albedo = mix(albedo, tip, smoothstep(0.62, 0.86, u));
    if (sp > 3.5 && sp < 4.5) albedo *= 1.0 - 0.45 * step2(0.5, 0.12, fract(dist * 14.0 + 0.2 * abs(v)));
    if (sp > 6.5 && sp < 7.5 && (row < 2.5 || row > 6.5)) albedo = mix(albedo, srgb(20., 26., 52.), 0.80 * step2(0.66, 0.08, fract(dist * 11.0)) * (1.0 - smoothstep(0.62, 0.8, u)));
    albedo *= 1.0 - 0.30 * smoothstep(0.10, 0.0, abs(v)) * smoothstep(1.0, 0.8, u);       // the quill
    crisp = mix(0.3, 1.0, 1.0 - smoothstep(0.02, 0.055, fwidth(dist)));
    float barb = sin((dist * 90.0 - abs(v) * 6.0) * 3.0); albedo *= 1.0 + 0.05 * barb * (1.0 - smoothstep(0.02, 0.05, fwidth(dist)));
    float covered = row < 1.5 ? 0.17 : row < 2.5 ? 0.095 : row < 3.5 ? 0.05 : row > 6.5 ? 0.10 : 0.0;
    ao = 1.0 - 0.45 * exp(-max(dist - covered, 0.0) * 26.0) * step(0.01, covered);
    ao *= 1.0 - 0.28 * smoothstep(0.75, 1.0, abs(v));
    if (under) { albedo = mix(albedo, vec3(dot(albedo, vec3(0.3, 0.6, 0.1))) * 1.2 + (crow ? 0.0 : 0.10), 0.45); }
  } else {
    height = vTags.w; sheenMask = 0.2; gloss = 0.1;
    albedo = sp < 0.5 ? srgb(196., 134., 104.) : sp < 1.5 ? srgb(110., 84., 60.) : sp < 3.5 ? srgb(56., 54., 58.) : sp < 5.5 ? srgb(138., 104., 82.) : sp < 7.5 ? srgb(38., 40., 50.) : sp < 9.5 ? srgb(126., 74., 66.) : sp < 10.5 ? srgb(150., 112., 104.) : srgb(66., 58., 58.);
  }

  // Birds in a disabled control keep their own colors, only softer. Unrated ones turn gray.
  float soft = dot(albedo, vec3(0.30, 0.60, 0.10));
  if (crow) albedo = mix(albedo, vec3(0.060, 0.066, 0.085), doze * 0.7); else albedo = mix(albedo, mix(vec3(soft), albedo, 0.76) * 0.86 + 0.09, doze);
  float gray = vBird.w, luma = dot(albedo, vec3(0.25, 0.65, 0.10));
  vec3 asleep = crow ? vec3(0.040, 0.043, 0.054) : vec3(0.30 + luma * 0.38);
  albedo = mix(albedo, asleep, gray);

  vec3 L = normalize(vec3(-0.46, 0.80, 0.06));
  float ndl = dot(N, L), ndv = max(dot(N, V), 0.0), facing = 1.0 - ndv;
  float wrap = pow(clamp(ndl * 0.56 + 0.44, 0.0, 1.0), 1.5);
  float ground = mix(0.34, 1.0, smoothstep(-0.05, 0.75, height)); ground = mix(1.0, ground, vBird2.z);
  vec3 key = uKey, sky = uSky, bounce = uBounce;
  vec3 ambient = mix(bounce, sky, N.y * 0.5 + 0.5) + sky * 0.35 * ndv;
  vec3 light = key * wrap * mix(0.75, 1.0, ground) + ambient * ground;
  vec3 color = albedo * light * ao;

  vec3 H = normalize(L + V); float nh = max(dot(N, H), 0.0);
  color += key * gloss * (0.9 * pow(nh, 70.0) + 0.06 * pow(nh, 8.0));
  // Soft fuzz of light along the outline of the down.
  if (!crow) { if (!under || part > 0.5) color += (albedo * 0.7 + 0.05) * sky * pow(facing, 3.0) * 0.8 * ground * (part < 0.5 ? 1.0 : 0.3); }
  else {
    float awake = 1.0 - max(0.72 * gray, 0.35 * doze), above = clamp(N.y * 0.70 - N.z * 0.30 - N.x * 0.45 + 0.30, 0.0, 1.0);
    vec3 sheen = mix(vec3(0.10, 0.24, 0.72), vec3(0.30, 0.18, 0.70), 0.5 + 0.5 * sin(N.x * 4.0 + N.y * 3.0 + vLocal.x * 2.0 + seed));
    float barbs = part > 2.5 && part < 4.5 ? 0.55 + 0.9 * smoothstep(0.9, 0.2, abs(vLocal.y - 0.25)) : 1.0;
    color += sheen * sheenMask * awake * ao * barbs * (0.15 * pow(nh, 7.0) + 0.03 * wrap * facing) * mix(1.0, 1.5, uNight);
    // Moonlight along the back, the crown and the edge of the wing draws the outline of the bird.
    vec3 rim = mix(vec3(0.62, 0.70, 0.86), vec3(0.58, 0.76, 1.16), uNight);
    if (part < 0.5 && under) above = 0.0;
    float edgeLight = pow(facing, 1.7) * above * (part < 1.5 ? 1.0 : 0.62) * mix(0.38, 1.0, crisp);
    color += rim * edgeLight * awake * mix(0.30, 1.5, uNight) * mix(0.6, 1.0, ground) * mix(1.5, 1.0, vBird2.z);
    if (part > 0.5 && part < 1.5 && vTags.z > 0.0) color += rim * 0.30 * smoothstep(0.35, 0.9, N.y) * mix(0.3, 1.0, uNight) * awake;   // the ridge of the beak
  }
  if (part > 1.5 && part < 2.5 && gloss > 0.5) {                // a clear glint in every open eye
    float glint = smoothstep(crow ? 0.70 : 0.86, crow ? 0.86 : 0.95, dot(N, normalize(vec3(-0.42, 0.72, 0.62)))); color = mix(color, vec3(1.0, 1.0, 1.0) * 0.95, glint);
    if (crow) color += vec3(0.05, 0.06, 0.09) * pow(facing, 1.5);
  }
  color = color / (1.0 + 0.10 * color);
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  outColor = vec4(color, 1.0) * vBird2.y;
}`;

const SHADOW_VERTEX = `
precision highp float;
in vec2 aA; in vec4 i0, i1;      // i0: ground x, ground y, size, blur;  i1: yaw, wing opening, strength, body length
uniform vec4 uView; uniform vec2 uTilt;
out vec2 vP; flat out vec4 vI;
void main() {
  vP = aA * (1.7 + i0.w); vI = vec4(i1.y, i0.w, i1.z, i1.w);
  float s = sin(i1.x), c = cos(i1.x); vec2 q = vec2(vP.x * c + vP.y * s, vP.y * c - vP.x * s) * i0.z;
  float sx = i0.x + q.x - uView.x, sy = i0.y + q.y * uTilt.x - uView.y;
  gl_Position = vec4(sx / uView.z * 2.0 - 1.0, 1.0 - sy / uView.w * 2.0, 0.0, 1.0);
}`;
const SHADOW_FRAGMENT = `
precision highp float;
in vec2 vP; flat in vec4 vI; uniform vec3 uShade; out vec4 outColor;
float ellipse(vec2 p, vec2 r, float blur) { float d = (length(p / r) - 1.0) * min(r.x, r.y); return 1.0 - smoothstep(-blur, blur, d); }
void main() {
  float blur = 0.10 + vI.y; vec2 p = vP;
  float body = ellipse(p - vec2(0.0, 0.05), vec2(0.30, 0.55), blur);
  float tail = ellipse(p - vec2(0.0, -0.62), vec2(0.12, 0.34), blur * 0.8);
  float x = abs(p.x); float wing = ellipse(vec2(x - 0.55 * vI.x, p.y - 0.12 + 0.18 * x), vec2(0.12 + 0.62 * vI.x, 0.16 + 0.10 * vI.x), blur) * smoothstep(0.05, 0.4, vI.x);
  float a = max(max(body, tail), wing) * vI.z / (1.0 + vI.y * 1.6);
  outColor = vec4(uShade * a, a);
}`;

/* Seeds, water drops and husks: small shaded ovals, all in one draw call. */
const BIT = { millet: 0, sunflower: 1, corn: 2, peanut: 3, nyjer: 4, safflower: 5, drop: 6, husk: 7 };
const BIT_VERTEX = `
precision highp float;
in vec2 aA; in vec4 i0, i1;      // i0: place in the world, size;  i1: angle, kind, strength, stretch
uniform vec4 uView; uniform vec2 uTilt;
out vec2 vP; flat out vec4 vI; flat out vec2 vTurn;
void main() {
  float s = sin(i1.x), c = cos(i1.x); vec2 p = aA * vec2(1.8 * max(i1.w, 1.0), 1.8); vP = p; vI = i1; vTurn = vec2(s, c);
  vec2 q = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * i0.w;
  float sx = i0.x + q.x - uView.x, sy = i0.z * uTilt.x - i0.y * uTilt.y + q.y - uView.y;
  float depth = (i0.z + i0.w * 1.2 - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + i0.y * uTilt.x;
  gl_Position = vec4(sx / uView.z * 2.0 - 1.0, 1.0 - sy / uView.w * 2.0, -depth / 4000.0, 1.0);
}`;
const BIT_FRAGMENT = `
precision highp float;
in vec2 vP; flat in vec4 vI; flat in vec2 vTurn; uniform vec3 uKey, uSky, uShade, uPool; uniform float uNight, uFlat; out vec4 outColor;
vec3 srgb(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
// Distance to the outline: 0 in the middle, 1 on the edge.
float shape(vec2 p, float kind) {
  if (kind < 0.5) return length(p / vec2(0.62, 0.52));
  if (kind < 1.5) return length(p / vec2(1.0, 0.50 * (1.0 - 0.42 * p.x)));
  if (kind < 2.5) return pow(pow(abs(p.x / 0.86), 2.6) + pow(abs(p.y / (0.66 * (1.0 + 0.30 * p.x))), 2.6), 1.0 / 2.6);
  if (kind < 3.5) return length(vec2(p.x / 1.15, p.y / (0.56 - 0.17 * exp(-p.x * p.x * 9.0))));
  if (kind < 4.5) return length(p / vec2(0.95, 0.30));
  if (kind < 5.5) return length(p / vec2(0.86, 0.46 * (1.0 - 0.35 * p.x)));
  if (kind < 6.5) return length(p / vec2(0.55 * vI.w, 0.55));
  return length(p / vec2(0.7, 0.26));
}
void main() {
  float kind = vI.y, d = shape(vP, kind), px = max(fwidth(d), 1e-3), inside = 1.0 - smoothstep(1.0 - px, 1.0 + px, d);
  vec2 g = vP / max(d, 0.02) * min(d, 1.0) * min(d, 1.0); float up = sqrt(max(1.0 - min(d, 1.0) * min(d, 1.0), 0.0));
  vec2 slope = vec2(g.x * vTurn.y - g.y * vTurn.x, g.x * vTurn.x + g.y * vTurn.y); vec3 n = normalize(vec3(slope, up * 0.9 + 0.12));
  vec3 L = normalize(vec3(-0.46, -0.66, 0.60)); float light = max(dot(n, L), 0.0), shine = pow(max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 40.0);
  if (kind > 5.5 && kind < 6.5) {                                // water: clear in the middle, dark toward the edge, one bright glint
    vec3 body = mix(vec3(0.34, 0.52, 0.62), vec3(0.30, 0.42, 0.62), uNight); float a = inside * mix(0.30, 0.78, smoothstep(0.2, 1.0, d)) * vI.z;
    vec3 c = body * (uSky + uKey * 0.35) + vec3(1.0) * smoothstep(0.35, 1.0, light * light) * 0.65; float glint = smoothstep(0.78, 0.93, light) * inside * vI.z;
    a = max(a, glint); vec4 real = vec4(pow(clamp(mix(c, vec3(1.0), glint), 0.0, 1.0), vec3(1.0 / 2.2)) * a, a); float b = inside * vI.z;
    outColor = mix(real, vec4(mix(uPool, vec3(1.0), smoothstep(0.72, 0.6, d) * 0.45) * b, b), uFlat); return;
  }
  vec3 c = kind < 0.5 ? srgb(236., 186., 88.) : kind < 1.5 ? srgb(40., 37., 40.) : kind < 2.5 ? srgb(248., 190., 54.) : kind < 3.5 ? srgb(214., 168., 110.) : kind < 4.5 ? srgb(58., 48., 40.) : kind < 5.5 ? srgb(247., 240., 222.) : srgb(214., 190., 150.);
  if (kind > 0.5 && kind < 1.5) c = mix(c, srgb(236., 230., 216.), smoothstep(0.62, 0.86, abs(sin(vP.y * 7.2 / (1.0 - 0.4 * vP.x)))) * 0.92);
  if (kind > 1.5 && kind < 2.5) c = mix(c, srgb(255., 238., 180.), smoothstep(-0.25, -0.75, vP.x));
  if (kind > 2.5 && kind < 3.5) c *= 1.0 - 0.22 * smoothstep(0.4, 0.9, abs(sin(vP.x * 9.0) * sin(vP.y * 11.0)));
  vec3 color = c * (uKey * (0.18 + 0.82 * light) + uSky * 0.9) + uKey * shine * 0.22; color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  // A small soft shadow to the lower right.
  vec2 o = vec2(0.30, 0.38), back = vec2(o.x * vTurn.y + o.y * vTurn.x, o.y * vTurn.y - o.x * vTurn.x); float shade = (1.0 - smoothstep(0.55, 1.45, shape(vP - back, kind))) * 0.42 * (1.0 - inside);
  outColor = vec4(color * inside + uShade * shade, inside + shade) * vI.z;
}`;

/* The birdbath: a stone bowl and the water in it, found by following each line of sight down to the stone.
   It writes its own depth, so the birds really stand in the water and behind the rim. */
const BATH = { radius: 78, height: 30, inner: 69 };
const bathFloor = r => {
  const u = Math.min(r / BATH.inner, 1);
  return 3 + 24 * (u - 0.05 * Math.sin(u * 6 * Math.PI));
};
const BATH_VERTEX = `
precision highp float;
in vec2 aA; uniform vec4 uView, uSpot; uniform vec2 uTilt; out vec2 vP;   // uSpot: center of the bowl on the page
void main() { vP = vec2(aA.x * 104.0, aA.y * 82.0); vec2 s = uSpot.xy + vP - uView.xy; gl_Position = vec4(s.x / uView.z * 2.0 - 1.0, 1.0 - s.y / uView.w * 2.0, 0.0, 1.0); }`;
const BATH_FRAGMENT = `
precision highp float;
in vec2 vP; uniform vec4 uView, uSpot, uWater; uniform vec2 uTilt; uniform vec4 uRings[8]; uniform float uNight, uSamples, uFlat; uniform vec3 uKey, uSky, uBounce, uShade, uStone, uFill, uLine, uPool;
out vec4 outColor;                                              // uWater: level, time, liveliness, spring in the middle
const float R = 78.0, H = 30.0, INNER = 69.0; const vec3 L = vec3(-0.497, 0.865, 0.065);
float hash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
// Height of the stone at a distance from the middle: a bowl with three shallow steps, a round rim and a small stone in the center.
float stone(float r) {
  float u = min(r / INNER, 1.0), bowl = 3.0 + 24.0 * (u - 0.05 * sin(u * 18.849556));
  float t = (r - 74.0) / 4.5, rim = H * (1.0 - 0.14 * t * t) ; float outside = H * 0.86 - (r - R) * 5.5;
  float h = r < INNER ? bowl : r < R ? mix(bowl, rim, smoothstep(INNER - 1.0, INNER + 2.5, r)) : outside;
  return max(h, 17.0 * (1.0 - smoothstep(3.2, 7.0, r)));
}
vec3 surface(vec3 p) { float r = length(p.xz), e = 0.6, d = (stone(r + e) - stone(r - e)) / (2.0 * e); vec2 o = p.xz / max(r, 0.01); return normalize(vec3(-o.x * d, 1.0, -o.y * d)); }
vec3 rock(vec3 p, float wet) {
  float coarse = noise(p * 0.10 + 3.0), fine = noise(p * 0.55), grain = noise(p * 1.9);
  vec3 c = uStone * (0.80 + 0.26 * coarse + 0.20 * fine + 0.16 * (grain - 0.5)); c = mix(c, c * vec3(0.80, 0.90, 0.72), smoothstep(0.55, 0.85, coarse) * 0.45);
  c *= 1.0 - 0.35 * smoothstep(0.70, 0.78, noise(p * 0.8 + 9.0)); return c * mix(1.0, 0.52, wet);
}
vec3 bump(vec3 p, vec3 n) { float e = 0.7, a = noise(p * 0.55); return normalize(n + 0.55 * vec3(a - noise((p + vec3(e, 0, 0)) * 0.55), a - noise((p + vec3(0, e, 0)) * 0.55), a - noise((p + vec3(0, 0, e)) * 0.55))); }
float lit(vec3 p) { float s = 1.0; for (int i = 1; i < 9; i++) { vec3 q = p + L * (float(i) * 3.4); s = min(s, 0.5 + (q.y - stone(length(q.xz))) * 0.22); } return clamp(s, 0.0, 1.0); }
vec3 shadeRock(vec3 p, float wet) {
  vec3 n = bump(p, surface(p)); float r = length(p.xz), depth = r < INNER ? smoothstep(0.0, H, p.y) : 1.0;
  float ao = mix(0.55, 1.0, depth) * (r > R ? mix(0.42, 1.0, smoothstep(-2.0, 22.0, p.y)) : 1.0), l = max(dot(n, L), 0.0) * lit(p + n * 0.8);
  return rock(p, wet) * (uKey * l + mix(uBounce, uSky, n.y * 0.5 + 0.5) * ao);
}
// Slope of the water: rings that run out from where something touched it, and a light shiver.
vec2 waves(vec2 p) {
  vec2 s = vec2(0.0); float t = uWater.y;
  for (int i = 0; i < 8; i++) { vec4 w = uRings[i]; vec2 d = p - w.xy; float r = length(d) + 0.01, front = w.z * 34.0, x = r - front; s += d / r * sin(x * 0.95) * exp(-x * x * 0.018) * w.w * exp(-w.z * 1.9) / (1.0 + r * 0.03); }
  float r = length(p) + 0.01; s += p / r * sin(r * 0.80 - t * 9.0) * uWater.w * 0.34 * exp(-r * 0.045);
  s += uWater.z * 0.075 * vec2(sin(p.x * 0.21 + p.y * 0.13 + t * 1.7) + sin(p.y * 0.33 - t * 2.3), cos(p.y * 0.19 - p.x * 0.16 + t * 1.5) + sin(p.x * 0.29 + t * 2.1));
  return s;
}
float caustic(vec2 p) { float t = uWater.y * 0.9; vec2 q = p * 0.115; float c = 0.0; for (int i = 0; i < 3; i++) { q += vec2(sin(q.y * 1.7 + t), cos(q.x * 1.6 - t * 0.8)) * 0.62; c += abs(sin(q.x * 1.3 + q.y)); q *= 1.25; } return pow(clamp(1.35 - c * 0.52, 0.0, 1.0), 3.0); }
// The clean style: what a line of sight meets, 0 nothing, 1 stone, 2 water, and how far the edge of the water is.
float met = 0.0, metDeep = 0.0, metOut = 0.0; vec2 metAt = vec2(0.0);
float oval(vec2 p, float y, float r) { p.y += y * uTilt.y; vec2 ab = vec2(r, r * uTilt.x); float f = length(p / ab), g = length(p / (ab * ab)); return f * (f - 1.0) / max(g, 1e-4); }
float pen(float d, float width) { return 1.0 - smoothstep(width * 0.5 - 0.35, width * 0.5 + 0.35, abs(d)); }
vec4 drawn(vec2 s) {
  vec4 c = vec4(0.0);
  if (met > 1.5) {
    float ring = 0.0, r = length(metAt) + 0.01; for (int i = 0; i < 8; i++) { vec4 w = uRings[i]; ring += pen(length(metAt - w.xy) - w.z * 34.0, 1.5) * w.w * exp(-w.z * 1.7); }
    ring += smoothstep(0.90, 0.985, sin(r * 0.42 - uWater.y * 5.0)) * uWater.w * exp(-r * 0.035);
    c = vec4(mix(uPool, vec3(1.0), clamp(ring, 0.0, 1.0) * 0.6), 1.0); c.rgb = mix(c.rgb, uLine, 1.0 - smoothstep(0.8, 1.7, metDeep));
  } else if (met > 0.5) c = vec4(mix(uFill, uLine, metOut < INNER ? 0.10 : 0.0), 1.0);
  float edge = 1e3; for (int i = 0; i < 7; i++) { float t = float(i) / 6.0; edge = min(edge, oval(s, H * t, mix(R + 4.6, R, t))); }
  float line = max(pen(edge + 0.9, 1.75), pen(oval(s, 27.5, INNER + 1.0), 1.4)); return mix(c, vec4(uLine, 1.0), line);
}
vec4 look(vec2 s, out float depthOut) {
  met = 0.0;
  float slope = uTilt.y / uTilt.x, z0 = s.y / uTilt.x; depthOut = 1.0; float level = uWater.x, y = H + 1.0; bool hit = false;
  // Down the line of sight, one pixel at a time, then closer in on the surface.
  for (int i = 0; i < 33; i++) { vec3 p = vec3(s.x, y, z0 + y * slope); if (y < stone(length(p.xz))) { hit = true; break; } y -= 1.0; if (y < 0.0) break; }
  if (hit) { float lo = y, hi = y + 1.0; for (int i = 0; i < 4; i++) { float m = 0.5 * (lo + hi); if (m < stone(length(vec2(s.x, z0 + m * slope)))) lo = m; else hi = m; } y = hi; }
  vec3 w = vec3(s.x, level, z0 + level * slope); float rw = length(w.xz);
  if (level > 3.2 && rw < INNER + 3.0 && stone(rw) < level && (!hit || y <= level + 0.02)) {
    float deep = level - stone(rw); met = 2.0; metDeep = deep / max(stone(rw + 0.5) - stone(rw - 0.5), 0.07); metAt = w.xz; if (uFlat > 0.999) { depthOut = 0.5 - ((uSpot.w + w.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + w.y * uTilt.x) / 8000.0; return vec4(0.0); }
    vec2 g = waves(w.xz) * smoothstep(0.0, 3.0, deep); vec3 n = normalize(vec3(-g.x, 2.4, -g.y)), v = vec3(0.0, uTilt.x, uTilt.y);
    // The bottom, seen through the bent line of sight.
    vec3 d = refract(-v, n, 0.752); d /= max(-d.y, 0.2); float h = level; vec3 b = w; for (int i = 0; i < 14; i++) { b = w + d * (level - h); if (h < stone(length(b.xz))) break; h -= 1.8; }
    b.y = max(stone(length(b.xz)), 2.0); float far = max(level - b.y, 0.0);
    vec3 bottom = shadeRock(b, 0.55) + uStone * uKey * caustic(b.xz + g * 5.0) * 0.55 * smoothstep(0.5, 5.0, far) * max(uWater.z, 0.35);
    vec3 tint = mix(vec3(0.10, 0.44, 0.56), vec3(0.05, 0.17, 0.42), uNight); vec3 c = mix(tint * (uSky * 0.9 + uKey * 0.18), bottom, exp(-far * vec3(0.150, 0.070, 0.050) - mix(vec3(0.42, 0.14, 0.06), vec3(0.75, 0.50, 0.25), uNight)));
    vec3 r = reflect(-v, n); float fresnel = 0.05 + 0.95 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
    vec3 sky = mix(mix(vec3(0.72, 0.80, 0.86), vec3(0.93, 0.97, 1.0), clamp(r.y, 0.0, 1.0)), mix(vec3(0.05, 0.07, 0.12), vec3(0.34, 0.44, 0.68), pow(clamp(0.5 - r.x * 0.9 - r.z * 0.3, 0.0, 1.0), 2.0)), uNight);
    c = mix(c, sky, clamp(fresnel * 1.9, 0.0, 0.85));
    float glint = pow(max(dot(r, normalize(vec3(-0.22, 0.66, -0.72))), 0.0), 180.0); c += mix(vec3(1.0), vec3(0.75, 0.88, 1.15), uNight) * glint * 1.3;
    c = mix(c, c + uSky * 0.55, 1.0 - smoothstep(0.0, 1.1, deep));                               // the bright line where water meets stone
    float foam = uWater.w * smoothstep(13.0, 3.0, rw) * smoothstep(0.42, 0.75, noise(vec3(w.xz * 0.55, uWater.y * 5.0))); c = mix(c, vec3(0.92, 0.96, 1.0) * (uSky + uKey * 0.5), foam * 0.8);
    float depth = (uSpot.w + w.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + w.y * uTilt.x; depthOut = 0.5 - depth / 8000.0; return vec4(c, 1.0);
  }
  if (!hit) { vec2 q = (s - vec2(9.0, 8.0)) / vec2(1.0, uTilt.x); float a = (1.0 - smoothstep(R - 14.0, R + 16.0, length(q))) * 0.42 + (1.0 - smoothstep(R - 3.0, R + 9.0, length((s - vec2(2.0, 2.0)) / vec2(1.0, uTilt.x)))) * 0.25; return vec4(uShade, -max(a, 1e-4)); }
  vec3 p = vec3(s.x, y, z0 + y * slope); float r = length(p.xz); met = 1.0; metOut = r; float wet = r < INNER + 2.0 ? 1.0 - smoothstep(level, level + 3.0, p.y + 1.5 * noise(p * 0.3)) : 0.0;
  float depth = (uSpot.w + p.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + p.y * uTilt.x; depthOut = 0.5 - depth / 8000.0;
  if (uFlat > 0.999) return vec4(0.0);
  return vec4(shadeRock(p, wet * 0.8), 1.0);
}
void main() {
  vec4 sum = vec4(0.0), flat_ = vec4(0.0); float depth = 1.0, near = 1.0; float e = 0.5 / uSpot.z;
  for (int i = 0; i < 4; i++) { if (float(i) >= uSamples) break; vec2 o = vec2(i == 0 ? -0.375 : i == 1 ? 0.125 : i == 2 ? 0.375 : -0.125, i == 0 ? -0.125 : i == 1 ? -0.375 : i == 2 ? 0.125 : 0.375) * 2.0 * e; float d; vec4 c = look(vP + o, d); near = min(near, d); if (uFlat > 0.0) flat_ += drawn(vP + o);
    sum += c.a < 0.0 ? vec4(c.rgb * -c.a, -c.a) : vec4(pow(clamp(c.rgb / (1.0 + 0.10 * c.rgb), 0.0, 1.0), vec3(1.0 / 2.2)), 1.0); }
  if (uFlat > 0.0) sum = mix(sum, flat_, uFlat); if (sum.a < 0.004) discard; outColor = sum / uSamples; gl_FragDepth = near;
}`;

export {
  BATH,
  BATH_FRAGMENT,
  BATH_VERTEX,
  BIRD_FRAGMENT,
  BIRD_VERTEX,
  BIT,
  BIT_FRAGMENT,
  BIT_VERTEX,
  COS_VIEW,
  SHADOW_FRAGMENT,
  SHADOW_VERTEX,
  SIN_VIEW,
  bathFloor,
};
