import type { Metadata } from "next";
import AgentSearch from "@/components/AgentSearch";
import { Crumbs, Cta } from "@/components/Bits";
import { agents } from "@/data/agents";
export const metadata: Metadata = { title: `${agents.length} AI Agents for Accounting, HR, Phone, Sales and IT`, description: "Browse every AiVoicy agent: telephone, customer service, sales, accounting, HR, operations, IT and office. See what each one does and what stays with your team.", alternates: { canonical: "/agents" } };
export default function Page() {
  return (<>
    <section className="phead"><div className="wrap"><Crumbs items={[["/", "Home"], ["/agents", "Agents"]]} /><div className="copy" style={{ marginTop: 30 }}><h1>Find the agent for the job</h1><p className="lede">{agents.length} agents across eight departments. If yours is not here, we can plan a custom one.</p></div></div></section>
    <section className="sec"><div className="wrap"><AgentSearch /></div></section>
    <Cta />
  </>);
}
