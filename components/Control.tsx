"use client";
import { useState } from "react";
const levels = [
  { t: "Answer only", s: "Gives information and takes messages.", r: [["Explain the refund policy", 1], ["Check the order", 1], ["Prepare the refund", 0], ["Approve the refund", 0], ["Tell the customer", 0]] },
  { t: "Prepare, then ask", s: "Does the work and waits for a person to approve.", r: [["Explain the refund policy", 1], ["Check the order", 1], ["Prepare the refund", 1], ["Approve the refund", 0], ["Tell the customer", 1]] },
  { t: "Complete within limits", s: "Finishes tasks under a limit you set. Asks above it.", r: [["Explain the refund policy", 1], ["Check the order", 1], ["Prepare the refund", 1], ["Approve up to your limit", 1], ["Approve above your limit", 0]] },
] as const;
export default function Control() {
  const [n, setN] = useState(1);
  return (
    <div className="ctl">
      <div>
        <h2>You decide how much each agent may do alone</h2>
        <p className="lede" style={{ marginTop: 18 }}>Choose a level for every task. Raise it when you are comfortable, lower it at any time.</p>
        <div className="seg" role="group" aria-label="Level of independence">
          {levels.map((l, i) => <button key={l.t} aria-pressed={i === n} onClick={() => setN(i)}><b>{l.t}</b><span>{l.s}</span></button>)}
        </div>
      </div>
      <div className="slip" aria-live="polite">
        <h3>A customer asks for a refund</h3>
        <ul>{levels[n].r.map(([t, ai]) => <li key={t}><span>{t}</span><span className={ai ? "ai" : "you"}>{ai ? "Agent" : "Your team"}</span></li>)}</ul>
      </div>
    </div>
  );
}
