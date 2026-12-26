import type { Metadata } from "next";
import Control from "@/components/Control";
import { Crumbs, Cta, Faq } from "@/components/Bits";
import { departments } from "@/data/agents";
import { faqs } from "@/data/site";
export const metadata: Metadata = { title: "How AI Voice Agents Work", description: "How AiVoicy agents listen, act and hand over, which systems they connect to, how you stay in control and how a project runs from first task to launch.", alternates: { canonical: "/how-it-works" } };
export default function Page() {
  return (<>
    <section className="phead"><div className="wrap"><Crumbs items={[["/", "Home"], ["/how-it-works", "How it works"]]} /><div className="copy" style={{ marginTop: 30 }}><h1>From first task to working agent</h1><p className="lede">We begin with one job, prove it on real examples and grow from there.</p></div></div></section>
    <section className="sec"><div className="wrap"><ol className="steps">
      <li><b>1</b><h3>Choose the task</h3><p>Pick calls or requests that are frequent, clear and easy to check.</p></li>
      <li><b>2</b><h3>Connect and teach</h3><p>We link your systems, load your approved information and set the limits.</p></li>
      <li><b>3</b><h3>Test with your team</h3><p>Your staff try to catch it out, in each language you need. We fix what they find.</p></li>
      <li><b>4</b><h3>Launch and improve</h3><p>Start with a share of calls. Review results together before adding more.</p></li>
    </ol></div></section>
    <section className="sec ice"><div className="wrap">
      <div className="head"><h2>Systems each department can connect</h2><p className="lede">Agents work through APIs and standard phone connections. We confirm your exact products and versions first.</p></div>
      <div className="tw" tabIndex={0} role="region" aria-label="Systems by department"><table><thead><tr><th scope="col">S.No.</th><th scope="col">Department</th><th scope="col">Typical systems</th></tr></thead><tbody>{departments.map((d, i) => <tr key={d.slug}><td>{i + 1}</td><th scope="row">{d.name}</th><td>{d.systems.charAt(0).toUpperCase() + d.systems.slice(1)}</td></tr>)}</tbody></table></div>
    </div></section>
    <section className="sec"><div className="wrap"><Control /></div></section>
    <section className="navy sec"><div className="wrap two"><div><h2>Safeguards we plan with you</h2><p className="lede" style={{ marginTop: 18 }}>Agreed in writing before launch, not added afterwards.</p></div>
      <ul className="ticks" style={{ marginTop: 0 }}><li>The agent says it is an AI at the start of a call</li><li>Callers can reach a person at any time</li><li>Identity is checked before private details are shared</li><li>Each agent sees only the data its task needs</li><li>Actions are recorded so you can review them</li><li>Recording, storage and deletion follow your policy</li></ul></div></section>
    <section className="sec"><div className="wrap two"><h2>Common questions</h2><Faq items={faqs} /></div></section>
    <Cta />
  </>);
}
