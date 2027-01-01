'use client';

import { useEffect, useRef } from 'react';

const vert = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

// Domain-warped noise in navy and electric blue, with a warm amber seam
// that follows the pointer. Cheap enough for integrated GPUs.
const frag = `
precision mediump float;
uniform vec2 r;
uniform float t;
uniform vec2 m;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1,0)), u.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * n(p); p = p * 2.02 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / r.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * r.xy) / r.y;
  vec2 mp = (m - 0.5) * vec2(r.x / r.y, 1.0);
  float tt = t * 0.045;
  vec2 q = vec2(fbm(p * 1.6 + tt), fbm(p * 1.6 - tt + 4.0));
  vec2 w = vec2(fbm(p * 1.4 + 2.0 * q + vec2(1.7, 9.2) + tt * 1.6), fbm(p * 1.4 + 2.0 * q + vec2(8.3, 2.8) - tt));
  float f = fbm(p * 1.2 + 2.4 * w);
  vec3 deep = vec3(0.020, 0.035, 0.070);
  vec3 navy = vec3(0.040, 0.110, 0.260);
  vec3 blue = vec3(0.180, 0.470, 1.000);
  vec3 amber = vec3(1.000, 0.700, 0.260);
  vec3 col = mix(deep, navy, smoothstep(0.15, 0.85, f));
  col = mix(col, blue, smoothstep(0.55, 1.05, f * length(w)) * 0.85);
  float d = length(p - mp);
  float seam = smoothstep(0.02, 0.0, abs(f - 0.58 + 0.05 * sin(t * 0.3))) * smoothstep(0.9, 0.0, d);
  col += amber * seam * 0.4;
  col += blue * 0.10 * smoothstep(0.6, 0.0, d);
  // vignette and a darker left side so the words stay readable
  col *= mix(0.4, 1.0, smoothstep(0.05, 0.8, uv.x));
  col *= 1.0 - 0.55 * pow(length(uv - 0.5) * 1.25, 2.0);
  col = mix(col, deep, smoothstep(0.75, 1.0, 1.0 - uv.y) * 0.6);
  gl_FragColor = vec4(col, 1.0);
}`;

export default function HeroShader() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = window.matchMedia('(min-width: 900px)').matches && !window.matchMedia('(pointer: coarse)').matches;
    if (reduce || !desktop) return; // the CSS ground stays as the fallback

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, vert);
    const fs = compile(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, 'r');
    const uT = gl.getUniformLocation(prog, 't');
    const uM = gl.getUniformLocation(prog, 'm');

    const mouse = { x: 0.7, y: 0.55, tx: 0.7, ty: 0.55 };
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - b.left) / b.width;
      mouse.ty = 1 - (e.clientY - b.top) / b.height;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr * 0.75);
      canvas.height = Math.round(canvas.clientHeight * dpr * 0.75);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    let raf = 0;
    const start = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, (performance.now() - start) / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    frame();
    canvas.classList.add('is-live');

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return <canvas ref={ref} className="hero__canvas" aria-hidden="true" />;
}
