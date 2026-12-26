"use client";
import { useState } from "react";
import { agents, departments } from "@/data/agents";
import { AgentRows } from "./Directory";

export default function AgentSearch() {
  const [q, setQ] = useState("");
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = agents.filter((a) => { const t = `${a.name} ${a.short} ${a.does.join(" ")}`.toLowerCase(); return words.every((w) => t.includes(w)); });
  return (
    <>
      <label className="search">Find an agent by task<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="For example: invoice, interview, delivery" /></label>
      <p aria-live="polite" style={{ marginBottom: 8 }}>{q ? `${hit.length} ${hit.length === 1 ? "agent matches" : "agents match"}` : ""}</p>
      {hit.length === 0 && <p>No agent matches that task. Try another word, or tell us what you need and we can plan a custom agent.</p>}
      {departments.map((d) => {
        const list = hit.filter((a) => a.dept === d.slug);
        return list.length ? (
          <section key={d.slug} id={d.slug} style={{ marginBottom: 64 }}>
            <h2 style={{ fontSize: "1.7rem", marginBottom: 6 }}>{d.name}</h2>
            <p style={{ marginBottom: 18, color: "var(--mute)" }}>{d.blurb}</p>
            <AgentRows list={list} />
          </section>
        ) : null;
      })}
    </>
  );
}
