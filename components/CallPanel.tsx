"use client";
import { useEffect, useRef, useState } from "react";
import type { Agent } from "@/data/agents";
import Voiceprint from "./Voiceprint";

const DONE = 6;
export default function CallPanel({ agents, labels }: { agents: Agent[]; labels?: string[] }) {
  const [n, setN] = useState(0);
  const [step, setStep] = useState(DONE);
  const timers = useRef<number[]>([]);
  const play = () => {
    timers.current.forEach(clearTimeout);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setStep(DONE);
    timers.current = [0, 200, 1700, 3000, 3600, 4200].map((t, i) => window.setTimeout(() => setStep(i === 5 ? DONE : i), t));
  };
  useEffect(() => {
    const first = window.setTimeout(play, 0);
    const t = timers;
    return () => { clearTimeout(first); t.current.forEach(clearTimeout); };
  }, []);
  const a = agents[n];
  const off = (at: number) => (step < at ? " off" : "");
  const move = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const k = (n + d + agents.length) % agents.length;
    setN(k); play();
    (e.currentTarget.children[k] as HTMLElement).focus();
  };
  return (
    <div className={`call${step < DONE ? " live" : ""}`}>
      {agents.length > 1 && (
        <div className="tabs" role="tablist" aria-label="Example calls" onKeyDown={move}>
          {agents.map((x, i) => (
            <button key={x.slug} role="tab" id={`tab-${i}`} aria-controls="call-body" aria-selected={i === n} tabIndex={i === n ? 0 : -1} onClick={() => { setN(i); play(); }}>
              {labels?.[i] ?? x.name}
            </button>
          ))}
        </div>
      )}
      <div className="body" id="call-body" {...(agents.length > 1 ? { role: "tabpanel", "aria-labelledby": `tab-${n}` } : {})}>
        <div className="who"><span>{a.name}</span><Voiceprint id={a.slug} /></div>
        <div className={`say${off(1)}`}><b>Caller</b><p>{a.say}</p></div>
        <div className={`say ag${off(2)}`}><b>Agent</b><p>{a.reply}</p></div>
        <ul className="acts" aria-label="What the agent did">
          {a.acts.map((t, i) => (
            <li key={t} className={off(3 + i).trim()}>
              <svg width="15" height="13" viewBox="0 0 15 13" aria-hidden="true"><path d="M1.5 7l4 4L13.5 1.5" fill="none" stroke="#ff7db8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {t}
            </li>
          ))}
        </ul>
        <p className="note">Example conversation, for illustration.</p>
      </div>
    </div>
  );
}
