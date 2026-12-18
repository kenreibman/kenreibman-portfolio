"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const palettes = {
  blue: ["#0f2544", "#8c82fc", "#ff9270", "#ffc978"],
  midnight: ["#131f3b", "#a48cf5", "#ff846e", "#73b5ff"],
  cream: ["#fffdf5", "#c2b3ff", "#ffc5ad", "#8ccaff"],
};

// Convert the four constant sRGB colors once per context, outside the render loop.
function oklab(hex: string) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)!
    .map((pair) => {
      const c = parseInt(pair, 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
  const l = Math.cbrt(0.412221 * r + 0.536333 * g + 0.051446 * b);
  const m = Math.cbrt(0.211903 * r + 0.6807 * g + 0.107397 * b);
  const s = Math.cbrt(0.088302 * r + 0.281719 * g + 0.629979 * b);
  return [
    0.210454 * l + 0.793618 * m - 0.004072 * s,
    1.977998 * l - 2.428592 * m + 0.450594 * s,
    0.025904 * l + 0.782772 * m - 0.808676 * s,
  ];
}

const fragment = `
precision highp float;
uniform vec3 base, highlight, fill, reflection;
uniform vec2 size;
uniform float time;
const float WARM_K = 1.842;
const vec2 RIPPLE_DIR = vec2(0.5, 0.8660254);
const vec2 edge = vec2(1.089, 0.22);
const vec2 wave = vec2(0.0184 * 2.0, 26.5);
const vec2 ripple = vec2(0.213, 0.19);

vec3 srgb(vec3 lab) {
  vec3 v = mat3(1.,1.,1., .396338,-.105561,-.089484, .215804,-.063854,-1.291486)*lab;
  vec3 rgb = mat3(4.076742,-1.268438,-.004196, -3.307712,2.609757,-.703419, .230970,-.341319,1.707615)*(v*v*v);
  rgb = clamp(rgb,0.,1.);
  return mix(12.92*rgb,1.055*pow(rgb,vec3(1./2.4))-.055,step(vec3(.0031308),rgb));
}

float anchor(vec2 p, vec4 orbit, float phase) {
  float t = time * orbit.w * .25 + phase;
  vec2 center = orbit.xy + orbit.z * vec2(cos(t),sin(t*1.3));
  float d = length(p-center);
  return (1.-smoothstep(edge.y,edge.x,d))/(.2+9.*d*d);
}
void main() {
  vec2 uv = gl_FragCoord.xy/size;
  float aspect = size.x/max(1.,size.y);
  float scale = .8*min(1.,sqrt(aspect/1.1));
  vec2 p = (uv-vec2(.94,.5))*vec2(aspect,1.)/scale;
  p += RIPPLE_DIR * wave.x * sin(dot(p,RIPPLE_DIR)*wave.y + time*ripple.x) * ripple.y;
  float a = anchor(p,vec4(.08,.21,.12,.18),.7);
  float b = anchor(p,vec4(-.12,-.11,.09,.13),2.3);
  float c = anchor(p,vec4(.02,-.28,.12,.15),4.2);
  float d = anchor(p,vec4(-.18,.08,.10,.11),5.1);
  float sum = a+b+c+d;
  vec3 light = (highlight*a + fill*b + reflection*c + mix(fill,reflection,.46)*d)/max(.001,sum);
  // Keep the bright core to the side of centered copy.
  float strength = (1.-exp(-sum/WARM_K)) * mix(.26,.91,smoothstep(.68,1.,uv.x));
  vec3 lab = mix(base,light,strength);
  float chroma = length(lab.yz);
  float hue = atan(lab.z,lab.y);
  lab.yz = chroma*(1.+.14*strength)*vec2(cos(hue),sin(hue));
  gl_FragColor = vec4(srgb(lab),1.);
}`;

function renderer(gl: WebGLRenderingContext, colors: string[]) {
  const program = gl.createProgram()!;
  function attach(type: number, source: string) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, "attribute vec2 p; void main(){gl_Position=vec4(p,0.,1.);}");
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("Glow shader unavailable");
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  ["base", "highlight", "fill", "reflection"].forEach((key, i) => gl.uniform3fv(uniform(key), oklab(colors[i])));
  const size = uniform("size"),
    time = uniform("time");
  return (seconds: number) => {
    const { drawingBufferWidth: w, drawingBufferHeight: h } = gl;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(size, w, h);
    gl.uniform1f(time, seconds * 6);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

function mount(run: HTMLElement[]) {
  const first = run[0],
    parent = first.parentElement!;
  const theme = first.dataset.theme as keyof typeof palettes;
  const backdrop = document.createElement("div");
  backdrop.className = "glow-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  backdrop.dataset.theme = theme;
  backdrop.dataset.glowPosition = first.dataset.glowPosition ?? "right";
  const view = document.createElement("div");
  view.className = "glow-backdrop-view";
  const canvas = document.createElement("canvas");
  view.append(canvas);
  backdrop.append(view);
  parent.append(backdrop);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let gl: WebGLRenderingContext | null = null;
  let draw: ReturnType<typeof renderer> | undefined;
  let visible = false,
    disposed = false,
    frame = 0,
    dirty = true;
  function render(now: number) {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    try {
      if (!draw) {
        gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
        if (!gl) return dispose();
        draw = renderer(gl, palettes[theme]);
      }
      if (dirty) {
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * 0.5));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * 0.5));
        dirty = false;
      }
      draw(reduced.matches ? 0 : now / 1000);
      if (!view.hasAttribute("data-live")) {
        if (gl?.isContextLost() || gl?.getError()) return dispose();
        view.dataset.live = "";
        run.forEach((section) => (section.dataset.glowShared = ""));
      }
      if (!reduced.matches) frame = requestAnimationFrame(render);
    } catch {
      dispose();
    }
  }
  function schedule() {
    cancelAnimationFrame(frame);
    if (!disposed && visible && !document.hidden && (dirty || !reduced.matches))
      frame = requestAnimationFrame(render);
  }
  function resize() {
    const top = first.getBoundingClientRect().top;
    backdrop.style.top = top - parent.getBoundingClientRect().top - parent.clientTop + "px";
    backdrop.style.height = run[run.length - 1].getBoundingClientRect().bottom - top + "px";
    schedule();
  }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  const observer = new ResizeObserver(resize);
  observer.observe(parent);
  const surface = new ResizeObserver(() => {
    dirty = true;
    schedule();
  });
  surface.observe(canvas);
  run.forEach((section) => observer.observe(section));
  resize();
  intersection.observe(backdrop);
  document.addEventListener("visibilitychange", schedule);
  function changeMotion() {
    dirty = true;
    resize();
  }
  reduced.addEventListener("change", changeMotion);
  canvas.addEventListener("webglcontextlost", dispose);
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    intersection.disconnect();
    observer.disconnect();
    surface.disconnect();
    document.removeEventListener("visibilitychange", schedule);
    reduced.removeEventListener("change", changeMotion);
    canvas.removeEventListener("webglcontextlost", dispose);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    backdrop.remove();
    run.forEach((section) => delete section.dataset.glowShared);
  }
  return dispose;
}

export function GlowShaders() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.IntersectionObserver || !window.ResizeObserver) return;
    let sections: HTMLElement[] = [];
    let cleanups: (() => void)[] = [];
    function sync() {
      const next = Array.from(document.querySelectorAll<HTMLElement>("[data-glow]"));
      if (next.length === sections.length && next.every((s, i) => sections[i] === s)) return;
      cleanups.forEach((clean) => clean());
      sections = next;
      const runs: HTMLElement[][] = [];
      for (const section of sections) {
        const previous = runs.at(-1);
        if (
          previous &&
          previous.at(-1) === section.previousElementSibling &&
          previous[0].dataset.theme === section.dataset.theme
        )
          previous.push(section);
        else runs.push([section]);
      }
      cleanups = runs.map(mount);
    }
    sync();
    // App Router can stream in the page after the pathname has changed.
    const observer = new MutationObserver((records) => {
      if (
        records.some((record) =>
          [...record.addedNodes, ...record.removedNodes].some(
            (node) =>
              node instanceof Element && (node.matches("[data-glow]") || node.querySelector("[data-glow]")),
          ),
        )
      )
        sync();
    });
    observer.observe(document.body, { subtree: true, childList: true });
    return () => {
      observer.disconnect();
      cleanups.forEach((clean) => clean());
    };
  }, [pathname]);
  return null;
}
