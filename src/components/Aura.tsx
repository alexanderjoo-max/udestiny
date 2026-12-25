import { useEffect, useRef } from "react";
import { FRAG, VERT } from "./aura.glsl";

const VARIANTS = { page: 0, portrait: 1, indigo: 2, rose: 3, gold: 4, wallpaper: 5 } as const;
export type AuraVariant = keyof typeof VARIANTS;

type Renderer = {
  canvas: HTMLCanvasElement;
  draw: (variant: number, w: number, h: number, time: number, dim: number) => void;
};

let shared: Renderer | null | undefined;

/** One WebGL context is shared by every ribbon canvas on the page. */
function getRenderer(): Renderer | null {
  if (shared !== undefined) return shared;
  shared = null;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
  if (!gl) return shared;

  const program = gl.createProgram();
  if (!program) return shared;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return shared;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      return shared;
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return shared;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "a");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const [r, t, v, d] = [u("r"), u("t"), u("v"), u("dim")];

  shared = {
    canvas,
    draw(variant, w, h, time, dim) {
      // Only ever grow: resizing on every draw would reallocate the buffer each frame.
      if (canvas.width < w) canvas.width = w;
      if (canvas.height < h) canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(r, w, h);
      gl.uniform1f(t, time);
      gl.uniform1f(v, variant);
      gl.uniform1f(d, dim);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
  return shared;
}

/** Ribbons soften behind the reading sections so text stays clear. */
const pageDim = () => 1 - 0.55 * Math.min(1, window.scrollY / (window.innerHeight * 0.8));

export default function Aura({ variant, animate = false }: { variant: AuraVariant; animate?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const renderer = getRenderer();
    const ctx = el?.getContext("2d");
    if (!el || !renderer || !ctx) return;

    const id = VARIANTS[variant];
    const still = !animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;
    let visible = true;

    const paint = (time: number) => {
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const scale = Math.min(1.25, window.devicePixelRatio, 1300 / Math.max(box.width, box.height));
      const w = Math.round(box.width * scale);
      const h = Math.round(box.height * scale);
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
      }
      renderer.draw(id, w, h, time, id === 0 ? pageDim() : 1);
      // WebGL draws from the bottom-left corner of the shared canvas.
      ctx.drawImage(renderer.canvas, 0, renderer.canvas.height - h, w, h, 0, 0, w, h);
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 32) return;
      last = now;
      paint(now / 1000);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (visible && !still && !document.hidden) frame = requestAnimationFrame(loop);
    };

    paint(0);
    el.classList.add("on");
    start();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(el);
    const ro = new ResizeObserver(() => still && paint(0));
    ro.observe(el);
    const onScroll = () => still && id === 0 && paint(0);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", start);
    };
  }, [variant, animate]);

  return <canvas ref={ref} className={`aura aura-${variant}`} aria-hidden="true" />;
}
