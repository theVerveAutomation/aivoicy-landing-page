"use client";
import { useEffect, useRef } from "react";

/* A field of voice bars drawn in 3D perspective. The raspberry bars are the call being handled. */
export default function VoiceField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, g = cv.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, W = 0, H = 0, seen = true;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    };
    const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`;
    const poly = (p: number[], c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
    const ICE = [238, 243, 251];
    const draw = (ms: number) => {
      const t = ms / 1000, rows = 9, f = H * 2.3;
      g.clearRect(0, 0, W, H);
      const P = (x: number, y: number, z: number) => { const s = f / (z + 5); return [W / 2 + x * s, H * 0.02 + (2.15 - y) * s * 0.92]; };
      const hot = Math.sin(t * 0.22) * Math.min(6, W / 210);
      for (let r = rows - 1; r >= 0; r--) {
        const z = r * 0.72, cols = Math.ceil((W / 2) / (f / (z + 5)) / 0.3) + 1, fade = r / rows;
        const order: number[] = [];
        for (let c = cols; c > 0; c--) order.push(-c, c);
        order.push(0);
        for (const c of order) {
          const x = c * 0.3, w = 0.075;
          const near = Math.exp(-((x - hot) ** 2) / 1.6 - ((r - 3) ** 2) / 9);
          const wave = Math.sin(x * 1.1 + t * 1.3 + r * 0.5) * Math.sin(x * 0.37 - t * 0.6) * 0.5 + 0.5;
          const h = 0.12 + wave * 0.72 + near * (0.55 + 0.35 * Math.sin(t * 5 + c * 1.7));
          const isHot = r === 3 && Math.abs(x - hot) < 0.7;
          const base = isHot ? [211, 20, 110] : [29, 79, 216], shade = isHot ? [150, 10, 78] : [14, 42, 110], top = isHot ? [255, 125, 184] : [150, 180, 245];
          const k = isHot ? 0 : 0.18 + fade * 0.72;
          const a = P(x - w, 0, z), b = P(x + w, 0, z), c1 = P(x + w, h, z), d = P(x - w, h, z), e = P(x - w, h, z + w * 2), i = P(x + w, h, z + w * 2);
          if (x < -0.2) { const q = P(x + w, 0, z + w * 2); poly([...b, ...q, ...i, ...c1], mix(shade, ICE, k)); }
          if (x > 0.2) { const q = P(x - w, 0, z + w * 2); poly([...a, ...q, ...e, ...d], mix(shade, ICE, k)); }
          poly([...d, ...c1, ...i, ...e], mix(top, ICE, k));
          poly([...a, ...b, ...c1, ...d], mix(base, ICE, k));
        }
      }
      if (!still && seen) raf = requestAnimationFrame(draw);
    };
    size();
    const start = () => { cancelAnimationFrame(raf); if (still) draw(2600); else raf = requestAnimationFrame(draw); };
    const ro = new ResizeObserver(() => { size(); start(); });
    ro.observe(cv);
    const io = new IntersectionObserver(([en]) => { seen = en.isIntersecting; if (seen) start(); });
    io.observe(cv);
    return () => { seen = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
