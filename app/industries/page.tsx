import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs, Cta } from "@/components/Bits";
import { industries } from "@/data/industries";
export const metadata: Metadata = { title: "AI Voice Agents by Industry", description: "AI voice agents for healthcare, hotels, restaurants, banking, insurance, real estate, retail, logistics, manufacturing, education, utilities and professional services.", alternates: { canonical: "/industries" } };
export default function Page() {
  return (<>
    <section className="phead"><div className="wrap"><Crumbs items={[["/", "Home"], ["/industries", "Industries"]]} /><div className="copy" style={{ marginTop: 30 }}><h1>Agents that know how your industry talks</h1><p className="lede">Each industry has its own calls, rules and words. Choose yours to see where agents help.</p></div></div></section>
    <section className="sec"><div className="wrap inds">{industries.map((i) => <Link key={i.slug} href={`/industries/${i.slug}`}><h2 style={{ fontSize: "1.45rem" }}>{i.name}</h2><p>{i.intro}</p></Link>)}</div></section>
    <Cta />
  </>);
}
