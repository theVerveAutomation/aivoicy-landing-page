import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallPanel from "@/components/CallPanel";
import { AgentRows } from "@/components/Directory";
import { Crumbs, Cta, Ld } from "@/components/Bits";
import { agentBySlug } from "@/data/agents";
import { industries, industryBySlug } from "@/data/industries";
import { SITE } from "@/data/site";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const i = industryBySlug((await params).slug);
  return i ? { title: i.h1, description: i.intro, alternates: { canonical: `/industries/${i.slug}` } } : {};
}
export default async function Page({ params }: P) {
  const i = industryBySlug((await params).slug);
  if (!i) notFound();
  const list = i.agents.map((s) => agentBySlug(s)!);
  return (<>
    <section className="phead"><div className="wrap">
      <Crumbs items={[["/", "Home"], ["/industries", "Industries"], [`/industries/${i.slug}`, i.name]]} />
      <div className="grid"><div className="copy"><h1>{i.h1}</h1><p className="lede">{i.intro}</p><div className="btns"><Link className="btn p" href="/contact">Plan your agents</Link></div></div><CallPanel agents={[{ ...list[0], name: i.demo.label, say: i.demo.say, reply: i.demo.reply, acts: i.demo.acts }]} /></div>
    </div></section>
    <section className="sec"><div className="wrap two">
      <div><h2>Calls to hand over first</h2><ul className="ticks">{i.calls.map((c) => <li key={c}>{c}</li>)}</ul></div>
      <div><h2>Handled with care</h2><p className="lede" style={{ marginTop: 22 }}>{i.care}</p></div>
    </div></section>
    <section className="sec ice"><div className="wrap"><div className="head"><h2>A good starting team</h2></div><AgentRows list={list} /></div></section>
    <Cta />
    <Ld data={{ "@context": "https://schema.org", "@type": "Service", name: i.h1, description: i.intro, url: `${SITE}/industries/${i.slug}`, provider: { "@id": `${SITE}/#org` }, audience: { "@type": "BusinessAudience", name: i.name } }} />
  </>);
}
