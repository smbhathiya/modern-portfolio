import { SHEET_H, SHEET_W } from "./lattice";

export const RIPPLES = 10;
/** Camera distance: makes the viewport exactly 2 units tall at z = 0. */
export const CAMERA = 2.414;
export const TILT = 0.86;
export const YAW = -0.32;
export const LIFT = -0.12;

export const VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aVertex;

uniform float uTime, uAspect, uAssemble, uMorph, uPixel;
uniform vec4 uRing;              // centre x, centre y, radius, unused
uniform vec4 uRipple[${RIPPLES}]; // x, y, age (s), strength
uniform vec2 uPush[${RIPPLES}];   // direction the pointer was dragging

out vec3 vNormal;
out vec3 vView;
out float vHeight;
out float vFade;
out float vSpark;

const float W = ${SHEET_W.toFixed(3)};
const float H = ${SHEET_H.toFixed(3)};

// Slow, domain-warped swell plus the ripples visitors make.
float height(vec2 p) {
  float t = uTime;
  vec2 q = p;
  float h = 0.24 * sin(1.25 * q.x + 0.42 * t + 1.3 * sin(0.9 * q.y + 0.27 * t));
  h += 0.17 * sin(1.9 * q.y - 0.36 * t + 1.5 * sin(1.05 * q.x - 0.21 * t));
  h += 0.05 * sin(4.1 * q.x + 2.7 * q.y + 0.8 * t);
  h *= 1.1;
  for (int i = 0; i < ${RIPPLES}; i++) {
    vec4 r = uRipple[i];
    if (r.w <= 0.0) continue;
    float front = distance(p, r.xy) - r.z * 0.95;
    h += r.w * sin(front * 13.0) * exp(-front * front * 16.0) * exp(-r.z * 1.5);
  }
  return h;
}

// Drags nodes along with the pointer, like stirring a liquid, then lets them settle.
vec2 stir(vec2 p) {
  vec2 moved = vec2(0.0);
  for (int i = 0; i < ${RIPPLES}; i++) {
    vec4 r = uRipple[i];
    if (r.w <= 0.0) continue;
    vec2 d = p - r.xy;
    float swirl = exp(-dot(d, d) * 5.0) * exp(-r.z * 1.8) * smoothstep(0.0, 0.18, r.z);
    moved += swirl * (uPush[i] + 0.6 * vec2(-d.y, d.x) * length(uPush[i]));
  }
  return moved;
}

// Light carried on the front of each wave. Clicks are strong, so they flash.
float flash(vec2 p) {
  float sum = 0.0;
  for (int i = 0; i < ${RIPPLES}; i++) {
    vec4 r = uRipple[i];
    float front = distance(p, r.xy) - r.z * 0.95;
    sum += r.w * exp(-front * front * 60.0) * exp(-r.z * 1.1);
  }
  return sum;
}

vec3 tilt(vec3 v) {
  float cy = cos(${YAW.toFixed(3)}), sy = sin(${YAW.toFixed(3)});
  v.xy = vec2(cy * v.x - sy * v.y, sy * v.x + cy * v.y);
  float c = cos(${TILT.toFixed(3)}), s = sin(${TILT.toFixed(3)});
  return vec3(v.x, v.y * c + v.z * s, -v.y * s + v.z * c);
}

void main() {
  vec2 p = aVertex.xy;
  float rnd = aVertex.z;

  // Liquid sheet
  float h = height(p);
  const float e = 0.03;
  vec3 n = normalize(vec3(h - height(p + vec2(e, 0.0)), h - height(p + vec2(0.0, e)), e));
  vec3 sheet = tilt(vec3(p + stir(p), h)) + vec3(0.0, ${LIFT.toFixed(3)}, 0.0);
  vec3 sheetN = tilt(n);

  // Liquid ring around the portrait
  float lon = p.x / W * 3.14159265;
  float lat = p.y / H * 3.14159265 + uTime * 0.25;
  float tube = uRing.z * (0.2 + 0.07 * sin(3.0 * lon + uTime * 0.7) + 0.04 * sin(5.0 * lon - uTime * 0.9));
  vec2 dir = vec2(cos(lon), sin(lon));
  vec3 ringN = vec3(dir * cos(lat), sin(lat));
  vec3 ring = vec3(dir * uRing.z, 0.0) + ringN * tube;
  float rx = 0.42 + 0.08 * sin(uTime * 0.3);
  mat2 lean = mat2(cos(rx), sin(rx), -sin(rx), cos(rx));
  ring.xz = lean * ring.xz;
  ringN.xz = lean * ringN.xz;
  ring.xy += uRing.xy;

  float m = uMorph; // 0 = sheet, 1 = ring
  vec3 pos = mix(sheet, ring, m);
  vNormal = normalize(mix(sheetN, ringN, m));

  // Assemble on load: cells settle outwards from the middle.
  float settle = clamp(uAssemble * 2.6 - length(p) / W - rnd * 0.2, 0.0, 1.0);
  settle = 1.0 - pow(1.0 - settle, 3.0);
  pos += (1.0 - settle) * vec3((rnd - 0.5) * 0.5, 0.9 * fract(rnd * 17.0) - 0.2, 0.9 * fract(rnd * 31.0));

  vec3 view = pos - vec3(0.0, 0.0, ${CAMERA.toFixed(3)});
  float border = (1.0 - smoothstep(0.72, 1.0, abs(p.x) / W)) * (1.0 - smoothstep(0.7, 1.0, abs(p.y) / H));
  float fog = smoothstep(-7.2, -2.0, view.z);
  vFade = mix(border * fog, 0.5, m) * settle * smoothstep(0.25, 0.7, -view.z);
  vHeight = mix(h, 0.3 * sin(lon * 2.0 + uTime * 0.4), m);
  vView = view;

  // Pulses of light travelling through the net
  float band = sin(p.x * 1.7 + p.y * 2.3 - uTime * 0.9 + 2.0 * sin(p.y * 1.1));
  vSpark = smoothstep(0.86, 1.0, band) + 0.7 * step(0.965, rnd) + (1.0 - m) * 7.0 * flash(p);

  gl_Position = vec4(view.x * ${CAMERA.toFixed(3)} / uAspect, view.y * ${CAMERA.toFixed(3)}, 0.0, -view.z);
  gl_PointSize = uPixel * (1.6 + 2.6 * vSpark) * ${CAMERA.toFixed(3)} / max(0.6, -view.z);
}`;

export const FRAGMENT = `#version 300 es
precision highp float;

in vec3 vNormal;
in vec3 vView;
in float vHeight;
in float vFade;
in float vSpark;

uniform int uMode;      // 0 membrane, 1 bonds, 2 nodes
uniform float uLight;   // overall brightness
uniform vec3 uA, uB, uC;
uniform vec4 uQuiet;    // text block to keep calm: centre, half size (px)
uniform float uQuietOn;
uniform vec3 uPointer;  // x, y (px), strength
uniform float uReach;   // radius of the pointer light (px)

out vec4 color;

void main() {
  vec3 tint = mix(uB, uA, smoothstep(-0.3, 0.34, vHeight));
  float glow;

  if (uMode == 0) {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(-vView);
    float rim = pow(1.0 - abs(dot(n, v)), 3.0);
    float spec = pow(max(dot(reflect(-normalize(vec3(0.5, 0.8, 0.45)), n), v), 0.0), 14.0);
    glow = 0.05 + 0.3 * rim;
    // Thin-film colour: the membrane shifts hue with the viewing angle, like a soap bubble.
    vec3 film = 0.5 + 0.5 * cos(6.2832 * (vec3(0.0, 0.33, 0.62) + 1.4 * abs(dot(n, v)) + vHeight));
    tint = mix(mix(tint, tint * (0.5 + 1.1 * film), 0.7), uC, spec * 0.8);
    glow += spec * 0.16;
  } else if (uMode == 1) {
    glow = 0.27 + 0.6 * vSpark + 0.35 * smoothstep(0.1, 0.5, vHeight);
    tint = mix(tint, uC, 0.5 * clamp(vSpark, 0.0, 1.0));
  } else {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    glow = (1.0 - smoothstep(0.0, 1.0, d)) * (0.45 + 0.9 * vSpark);
    tint = mix(tint, uC, 0.65);
  }

  vec2 q = (gl_FragCoord.xy - uQuiet.xy) / max(uQuiet.zw, vec2(1.0));
  float quiet = mix(1.0, mix(0.16, 1.0, smoothstep(0.55, 1.75, length(q))), uQuietOn);

  // The net lights up around the pointer, wherever on the page it is.
  float near = 1.0 - smoothstep(0.0, uReach, distance(gl_FragCoord.xy, uPointer.xy));
  float level = max(uLight * quiet, near * near * uPointer.z) + near * near * uPointer.z * 0.35;

  color = vec4(tint * glow * vFade * level, 1.0);
}`;
