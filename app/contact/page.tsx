import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";
import { Crumbs } from "@/components/Bits";
import { contacts, EMAIL } from "@/data/site";
export const metadata: Metadata = { title: "Plan Your AI Agents", description: "Tell AiVoicy which calls or tasks you want an AI agent to handle. Contact our teams by WhatsApp, phone or email.", alternates: { canonical: "/contact" } };
const list = contacts.filter((c) => !["Canada", "Another country", "Sri Lanka", "Maldives"].includes(c.country)).map((c) => c.country === "USA" ? { ...c, country: "USA and Canada" } : c.country === "Singapore" ? { ...c, country: "Singapore, Sri Lanka and Maldives" } : c);
export default function Page() {
  return (<>
    <section className="phead"><div className="wrap"><Crumbs items={[["/", "Home"], ["/contact", "Contact"]]} /><div className="copy" style={{ marginTop: 30 }}><h1>Tell us about the work</h1><p className="lede">A few lines are enough. We will reply with a suggested starting agent and the questions we need answered.</p></div></div></section>
    <section className="sec"><div className="wrap two"><Enquiry />
      <div><h2>Or call us</h2><ul className="phones" style={{ marginTop: 22 }}>{list.map((c) => <li key={c.country}><span>{c.country}</span><a href={`tel:${c.phone.replace(/\s/g, "")}`} style={{ flex: "none" }}>{c.phone}</a></li>)}</ul><p style={{ marginTop: 24 }}>Email <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div>
    </div></section>
  </>);
}
