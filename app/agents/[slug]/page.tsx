import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallPanel from "@/components/CallPanel";
import { AgentRows } from "@/components/Directory";
import { Crumbs, Cta, Faq, Ld } from "@/components/Bits";
import { agentBySlug, agents, deptBySlug } from "@/data/agents";
import { industries } from "@/data/industries";
import { SITE } from "@/data/site";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => agents.map(({ slug }) => ({ slug }));
const ai = (n: string) => `AI ${n}`;
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = agentBySlug((await params).slug);
  if (!a) return {};
  return { title: ai(a.name), description: `${a.short} See an example call, the tasks it covers and what stays with your team.`, alternates: { canonical: `/agents/${a.slug}` } };
}
export default async function Page({ params }: P) {
  const a = agentBySlug((await params).slug);
  if (!a) notFound();
  const d = deptBySlug(a.dept);
  const used = industries.filter((i) => i.agents.includes(a.slug));
  const more = agents.filter((x) => x.dept === a.dept && x.slug !== a.slug).slice(0, 4);
  const lower = a.name.replace(/^(?!HR|IT)(.)/, (c) => c.toLowerCase());
  return (<>
    <section className="phead"><div className="wrap">
      <Crumbs items={[["/", "Home"], ["/agents", "Agents"], [`/agents/${a.slug}`, a.name]]} />
      <div className="grid"><div className="copy"><h1>{ai(a.name)}</h1><p className="lede">{a.short}</p><div className="btns"><Link className="btn p" href={`/contact?agent=${a.slug}`}>Plan this agent</Link><Link className="btn s" href="/agents">See all agents</Link></div></div><CallPanel agents={[a]} /></div>
    </div></section>
    <section className="sec"><div className="wrap two">
      <div><h2>What it takes care of</h2><ul className="ticks">{a.does.map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div><h2>What stays with people</h2><p className="lede" style={{ marginTop: 22 }}>{a.human}</p><h3 style={{ marginTop: 40 }}>Systems it can work with</h3><p style={{ marginTop: 8 }}>It is designed to connect with {d.systems}. We confirm your exact systems before quoting.</p>
        {used.length > 0 && <><h3 style={{ marginTop: 32 }}>Often chosen in</h3><p style={{ marginTop: 8 }}>{used.map((i, k) => <span key={i.slug}>{k > 0 && ", "}<Link className="link" href={`/industries/${i.slug}`}>{i.name}</Link></span>)}</p></>}</div>
    </div></section>
    <section className="sec ice"><div className="wrap two"><h2>About the {lower}</h2><Faq items={[
      { q: `What does an ${ai(lower)} do?`, a: `${a.short} Typical tasks: ${a.does.map((x) => x.toLowerCase().replace(/\bai\b/g, "AI").replace(/crm/g, "CRM").replace(/whatsapp/g, "WhatsApp").replace(/\bhr\b/g, "HR")).join("; ")}.` },
      { q: "Does it replace our staff?", a: `It takes over repeated work so people have time for decisions. ${a.human}` },
      { q: "How do we begin?", a: "Choose one task and share a few real examples. We set up a trial version, your team tests it, and it goes live once you approve the results." },
    ]} /></div></section>
    <section className="sec"><div className="wrap"><div className="head"><h2>Works well with</h2></div><AgentRows list={more} /></div></section>
    <Cta agent={a.slug} />
    <Ld data={{ "@context": "https://schema.org", "@type": "Service", name: ai(a.name), serviceType: "AI voice agent", description: a.short, url: `${SITE}/agents/${a.slug}`, provider: { "@id": `${SITE}/#org` } }} />
  </>);
}
