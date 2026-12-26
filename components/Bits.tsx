import Link from "next/link";
import { SITE } from "@/data/site";
export const Ld = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      <Ld data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </div>
  );
}
export function Crumbs({ items }: { items: [string, string][] }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      {items.map(([h, t], i) => i < items.length - 1 ? <span key={h}><Link href={h}>{t}</Link> /</span> : <span key={h} aria-current="page">{t}</span>)}
      <Ld data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([h, t], i) => ({ "@type": "ListItem", position: i + 1, name: t, item: SITE + h })) }} />
    </nav>
  );
}
export function Cta({ title = "Which call should we take off your desk first?", agent }: { title?: string; agent?: string }) {
  return (
    <section className="navy sec"><div className="wrap cta">
      <h2>{title}</h2>
      <p className="lede">Tell us the task, the language and the systems you use. We will suggest where to start and what it takes.</p>
      <div className="btns"><Link className="btn p" href={agent ? `/contact?agent=${agent}` : "/contact"}>Plan your agents</Link><Link className="btn s" href="/agents">See all agents</Link></div>
    </div></section>
  );
}
