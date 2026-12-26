"use client";
import Link from "next/link";
import { useState } from "react";
import { agents, departments, deptBySlug, type Agent } from "@/data/agents";
import Voiceprint from "./Voiceprint";

export function AgentRows({ list }: { list: Agent[] }) {
  return (
    <ul className="rows">
      {list.map((a) => (
        <li key={a.slug}><Link href={`/agents/${a.slug}`}><Voiceprint id={a.slug} /><h3>{a.name}</h3><p>{a.short}</p></Link></li>
      ))}
    </ul>
  );
}
export default function Directory() {
  const [d, setD] = useState("finance");
  const dept = deptBySlug(d);
  return (
    <div className="dir">
      <div className="depts" role="group" aria-label="Departments">
        {departments.map((x) => (
          <button key={x.slug} aria-pressed={x.slug === d} onClick={() => setD(x.slug)}>
            {x.name}<span>{agents.filter((a) => a.dept === x.slug).length}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className="top"><h3>{dept.name}</h3><p>{dept.blurb}</p></div>
        <AgentRows list={agents.filter((a) => a.dept === d)} />
      </div>
    </div>
  );
}
