"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Person, { type Look } from "./Person";
import Voiceprint from "./Voiceprint";

const scenes: { look: Look; who: string; say: string; slug: string; agent: string; done: string }[] = [
  { look: "patient", who: "Patient", say: "I need to move my appointment, I am away on Monday.", slug: "ai-appointment-booking", agent: "Appointment Booking Agent", done: "Moved to Thursday, 10:00" },
  { look: "supplier", who: "Supplier", say: "Has invoice 2048 been approved yet?", slug: "ai-accounts-payable", agent: "Accounts Payable Agent", done: "Status given, approver reminded" },
  { look: "worker", who: "Night-shift worker", say: "I have a fever, I cannot come in tonight.", slug: "ai-leave-attendance", agent: "Leave and Attendance Agent", done: "Absence recorded, cover suggested" },
  { look: "driver", who: "Delivery driver", say: "The road is blocked. I will be thirty minutes late.", slug: "ai-dispatch", agent: "Dispatch Agent", done: "Next customers informed" },
  { look: "owner", who: "Business owner", say: "What is still open before we close the month?", slug: "ai-accounting-agent", agent: "Accounting Agent", done: "Open items listed, documents chased" },
];
const LEN = 7, IN0 = 0.7, IN1 = 2.3, OUT0 = 3.1, OUT1 = 4.6;
type Pt = [number, number];
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => v * v * (3 - 2 * v);

/* People speak, the voice flows through the AiVoicy ring, the right agent completes the task. */
export default function VoiceStage() {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState(2);
  const [paused, setPaused] = useState(false);
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const S = useRef({ n: 0, t: 0, phase: 2, paused: false });
  const pick = (i: number) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    Object.assign(S.current, { n: i, t: still || S.current.paused ? LEN - 1 : 0, phase: still || S.current.paused ? 2 : 0 });
    setN(i); setPhase(S.current.phase);
    box.current?.dispatchEvent(new Event("redraw"));
  };
  const toggle = () => { S.current.paused = !S.current.paused; setPaused(S.current.paused); box.current?.dispatchEvent(new Event("redraw")); };

  useEffect(() => {
    const el = box.current!, c = cv.current!, g = c.getContext("2d")!, s = S.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, hub: Pt = [0, 0], R = 100, from: Pt[] = [], to: Pt[] = [], wide = true, raf = 0, last = 0, clock = 0, seen = false, frame = 0;
    const measure = () => {
      const b = el.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      W = b.width; H = b.height; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
      const h = el.querySelector(".hub")!.getBoundingClientRect();
      hub = [h.left + h.width / 2 - b.left, h.top + h.height / 2 - b.top]; R = h.width / 2;
      const ppl = [...el.querySelectorAll(".ppl svg")].map((x) => x.getBoundingClientRect()), ags = [...el.querySelectorAll(".ags > li")].map((x) => x.getBoundingClientRect());
      wide = ags[0].left > h.right - 4;
      from = ppl.map((r) => wide ? [r.right - b.left + 4, r.top + r.height / 2 - b.top] : [r.left + r.width / 2 - b.left, r.bottom - b.top + 4]);
      to = ags.map((r) => wide ? [r.left - b.left - 4, r.top + r.height / 2 - b.top] : [r.left + r.width / 2 - b.left, r.top - b.top - 4]);
    };
    const bez = (a: Pt, b: Pt, u: number): Pt => {
      const v = 1 - u, m = wide ? (a[0] + b[0]) / 2 : (a[1] + b[1]) / 2;
      const p: Pt = wide ? [m, a[1]] : [a[0], m], q: Pt = wide ? [m, b[1]] : [b[0], m];
      return [0, 1].map((i) => v * v * v * a[i] + 3 * v * v * u * p[i] + 3 * v * u * u * q[i] + u * u * u * b[i]) as Pt;
    };
    const strand = (a: Pt, b: Pt, k: number, amp: number, col: string, w: number, u0 = 0, u1 = 1) => {
      if (u1 <= u0) return;
      g.beginPath(); g.strokeStyle = col; g.lineWidth = w;
      for (let i = 0; i <= 64; i++) {
        const u = u0 + (u1 - u0) * (i / 64), p = bez(a, b, u), q = bez(a, b, Math.min(1, u + 0.01)), o = bez(a, b, Math.max(0, u - 0.01));
        const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, env = Math.sin(Math.PI * u);
        const f = env * amp * (Math.sin(u * 17 - clock * 5 + k * 0.8) * 0.65 + Math.sin(u * 31 - clock * 8 + k * 1.7) * 0.35) + (k - 2) * 2.4 * env;
        const x = p[0] - (dy / l) * f, y = p[1] + (dx / l) * f;
        if (i) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.stroke();
    };
    const glow = (p: Pt, r: number, a: number) => { const q = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); q.addColorStop(0, `rgba(255,255,255,${a})`); q.addColorStop(0.2, `rgba(255,110,176,${a * 0.75})`); q.addColorStop(1, "rgba(255,92,165,0)"); g.fillStyle = q; g.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); };
    const ring = (front: boolean, power: number) => {
      const N = 84, tilt = 0.36, spin = clock * 0.22;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 + spin, z = Math.sin(a);
        if (z > 0 !== front) continue;
        const x = hub[0] + Math.cos(a) * R * (0.9 + z * 0.06), y = hub[1] + z * R * (front ? tilt + 0.1 : tilt);
        const v = Math.abs(Math.sin(i * 0.52 + clock * 2.1) * Math.sin(i * 0.19 - clock * 1.3));
        const h = R * (0.05 + v * (0.12 + power * 0.42 * (front ? 0.12 + Math.abs(Math.cos(a)) ** 2 : 1))) * (0.8 + z * 0.25), hot = i % 14 === 0;
        g.strokeStyle = hot ? `rgba(255,110,176,${0.55 + z * 0.42})` : `rgba(${150 + z * 60},${184 + z * 40},255,${0.5 + z * 0.42})`;
        g.lineWidth = Math.max(1.6, R * 0.024 * (1 + z * 0.35)); g.beginPath(); g.moveTo(x, y - h); g.lineTo(x, y + h * 0.55); g.stroke();
      }
    };
    const draw = () => {
      const t = s.t, a = from[s.n], b = to[s.n];
      g.clearRect(0, 0, W, H); g.lineCap = "round";
      const pin = ease(clamp((t - IN0) / (IN1 - IN0))), pout = ease(clamp((t - OUT0) / (OUT1 - OUT0))), end = 1 - clamp((t - LEN + 0.6) / 0.6);
      const power = clamp((t - IN1 + 0.4) / 0.5) * (1 - clamp((t - OUT1) / 1.2));
      const far = Math.min(R * 2, W / 2, hub[1], H - hub[1]), back = g.createRadialGradient(hub[0], hub[1], 0, hub[0], hub[1], far); back.addColorStop(0, `rgba(58,108,240,${0.38 + power * 0.22})`); back.addColorStop(1, "rgba(58,108,240,0)"); g.fillStyle = back; g.fillRect(hub[0] - R * 2, hub[1] - R * 2, R * 4, R * 4);
      from.forEach((p, i) => { for (let k = 1; k < 4; k++) strand(p, hub, k + i, 3, "rgba(140,170,240,.17)", 1); });
      to.forEach((p, i) => { if (wide || i === s.n) for (let k = 1; k < 4; k++) strand(hub, p, k + i, 3, "rgba(140,170,240,.17)", 1); });
      const cols = [[255, 92, 165], [255, 160, 205], [255, 255, 255], [150, 184, 255], [92, 138, 255]];
      cols.forEach((q, k) => {
        strand(a, hub, k, 15 * (1 - pout * 0.6), `rgba(${q},${0.85 * end * (1 - pout * 0.55)})`, k === 2 ? 1.2 : 1.9, 0, pin);
        strand(hub, b, k, 11, `rgba(${q},${0.85 * end})`, k === 2 ? 1.2 : 1.9, 0, pout);
      });
      ring(false, power);
      g.fillStyle = "#0b1f4b"; g.beginPath(); g.arc(hub[0], hub[1], R * 0.5, 0, 7); g.fill();
      g.strokeStyle = `rgba(160,190,255,${0.35 + power * 0.4})`; g.lineWidth = 1.5; g.stroke();
      const u = (R * 0.62) / 52;
      [[6, 18], [17, 29], [28, 30], [39, 29], [50, 18]].forEach(([x, h], i) => {
        const m = i === 2, k = 1 + power * 0.28 * Math.sin(clock * 9 + i * 1.4);
        g.fillStyle = m ? "#ff5ca5" : "#fff"; g.beginPath(); g.roundRect(hub[0] + (x - 32) * u, hub[1] + ((m ? 24 : 12) - 32) * u, 8 * u, h * u * k, 4 * u); g.fill();
      });
      g.fillStyle = "#ff5ca5"; g.beginPath(); g.arc(hub[0], hub[1] - 17 * u, 5 * u, 0, 7); g.fill();
      ring(true, power);
      if (pin > 0 && pin < 1) glow(bez(a, hub, pin), 34, 0.95);
      if (pout > 0 && pout < 1) glow(bez(hub, b, pout), 34, 0.95);
    };
    const tick = (ms: number) => {
      const dt = Math.min(0.05, (ms - last) / 1000); last = ms; clock += dt; s.t += dt;
      if (s.t >= LEN) { s.t = 0; s.n = (s.n + 1) % scenes.length; s.phase = 0; setN(s.n); setPhase(0); }
      const p = s.t < IN0 ? 0 : s.t < OUT1 ? 1 : 2;
      if (p !== s.phase) { s.phase = p; setPhase(p); }
      if (++frame % 30 === 0 && Math.abs(el.clientHeight - H) > 1) measure();
      draw();
      if (seen && !s.paused) raf = requestAnimationFrame(tick);
    };
    const go = () => { cancelAnimationFrame(raf); if (still || s.paused) { if (still) s.t = LEN - 1; draw(); } else if (seen) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    measure();
    if (!still) s.t = 0; else s.t = LEN - 1;
    const ro = new ResizeObserver(() => { measure(); go(); }); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }, { threshold: 0.15 }); io.observe(el);
    el.addEventListener("redraw", go);
    return () => { seen = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener("redraw", go); };
  }, []);

  const a = scenes[n];
  return (
    <div className="stage" ref={box}>
      <canvas ref={cv} aria-hidden="true" />
      <ul className="ppl" aria-label="Choose a caller">
        {scenes.map((x, i) => <li key={x.who}><button aria-pressed={i === n} onClick={() => pick(i)}><Person look={x.look} /><span>{x.who}</span></button></li>)}
      </ul>
      <div className="mid">
        <p className="quote" key={n}>{a.say}</p>
        <div className="hub" />
        <button className="pause" onClick={toggle}>{paused ? "Play animation" : "Pause animation"}</button>
      </div>
      <ul className="ags">
        {scenes.map((x, i) => (
          <li key={x.slug} className={i === n ? (phase === 2 ? "on ok" : "on") : ""}>
            <Link href={`/agents/${x.slug}`}><Voiceprint id={x.slug} /><span><b>{x.agent}</b><em>{x.done}</em></span></Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
