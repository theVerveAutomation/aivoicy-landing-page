"use client";
import { useEffect, useState } from "react";
import { agents, departments } from "@/data/agents";
import { contacts } from "@/data/site";
export default function Enquiry() {
  const [f, setF] = useState({ name: "", company: "", country: "", agent: "", msg: "" });
  const [err, setErr] = useState("");
  useEffect(() => {
    const a = agents.find((x) => x.slug === new URLSearchParams(location.search).get("agent"));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (a) setF((o) => ({ ...o, agent: a.name }));
  }, []);
  const up = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const send = (by: "wa" | "mail") => {
    if (!f.name.trim() || !f.country) return setErr("Add your name and choose a country, then send again.");
    setErr("");
    const c = contacts.find((x) => x.country === f.country)!;
    const text = [`AiVoicy enquiry`, `Name: ${f.name}`, f.company && `Company: ${f.company}`, `Country: ${f.country}`, f.agent && `Agent: ${f.agent}`, f.msg && `\n${f.msg}`].filter(Boolean).join("\n");
    if (by === "wa") window.open(`https://wa.me/${c.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else location.href = `mailto:${c.email}?subject=${encodeURIComponent("AiVoicy enquiry")}&body=${encodeURIComponent(text)}`;
  };
  return (
    <form className="enq" onSubmit={(e) => { e.preventDefault(); send("wa"); }}>
      <label>Your name<input autoComplete="name" value={f.name} onChange={up("name")} /></label>
      <label>Company<input autoComplete="organization" value={f.company} onChange={up("company")} /></label>
      <label>Country<select value={f.country} onChange={up("country")}><option value="">Choose a country</option>{contacts.map((c) => <option key={c.country}>{c.country}</option>)}</select></label>
      <label>Agent you are interested in<select value={f.agent} onChange={up("agent")}><option value="">Not sure yet</option>{departments.map((d) => <optgroup key={d.slug} label={d.name}>{agents.filter((a) => a.dept === d.slug).map((a) => <option key={a.slug}>{a.name}</option>)}</optgroup>)}</select></label>
      <label>What should the agent take care of?<textarea value={f.msg} onChange={up("msg")} /></label>
      {err && <p className="err" role="alert">{err}</p>}
      <div className="btns"><button className="btn p" type="submit">Send by WhatsApp</button><button className="btn s" type="button" onClick={() => send("mail")}>Send by email</button></div>
      <p style={{ color: "var(--mute)", fontSize: "1rem" }}>Your message opens in WhatsApp or your email app, ready to send. This website does not store it.</p>
    </form>
  );
}
