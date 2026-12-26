import type { Metadata } from "next";
import Link from "next/link";
import CallPanel from "@/components/CallPanel";
import Control from "@/components/Control";
import Directory from "@/components/Directory";
import VoiceField from "@/components/VoiceField";
import VoiceStage from "@/components/VoiceStage";
import { Cta, Faq } from "@/components/Bits";
import { agents, agentBySlug } from "@/data/agents";
import { industries } from "@/data/industries";
import { faqs } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const demo = ["ai-accounting-agent", "ai-hr-agent", "ai-telephone-receptionist", "ai-lead-qualification", "ai-it-helpdesk", "ai-dispatch"].map((s) => agentBySlug(s)!);
const rows = [
  ["Understands", "Button presses", "Typed questions", "Natural speech, including follow-ups"],
  ["Takes action", "Transfers the call", "Sends a link or an answer", "Updates records, books, chases and reports"],
  ["When stuck", "Repeats the menu", "Asks you to rephrase", "Hands over to a person with a summary"],
  ["Across departments", "One phone line", "One website", "Agents pass work to each other"],
];
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap grid">
          <div className="copy">
            <h1>AI agents that take the call and finish the work</h1>
            <p className="lede">AiVoicy gives every department its own voice agent, from accounting and HR to your telephone line. They listen, act in your systems and report back.</p>
            <div className="btns"><Link className="btn p" href="/contact">Plan your agents</Link><Link className="btn s" href="/agents">See all {agents.length} agents</Link></div>
          </div>
          <CallPanel agents={demo} labels={["Accounting", "HR", "Phone", "Sales", "IT", "Dispatch"]} />
        </div>
        <VoiceField />
      </section>

      <section className="navy people sec"><div className="wrap">
        <div className="head"><h2>People call with a need. An agent takes it from there.</h2><p className="lede">Choose a caller and follow their voice to the agent that finishes the job.</p></div>
        <VoiceStage />
        <p className="foot">Example calls, for illustration.</p>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="head"><h2>{agents.length} agents, eight departments</h2><p className="lede">Start with the one that would help most this month. Each is set up around your own rules, words and software.</p></div>
        <Directory />
        <p style={{ marginTop: 32 }}><Link className="link" href="/agents">Search all agents by task</Link></p>
      </div></section>

      <section className="navy sec"><div className="wrap">
        <div className="head"><h2>One call, start to finish</h2><p className="lede">A supplier rings to ask about payment. This is what happens next.</p></div>
        <ol className="steps">
          <li><b>1</b><h3>Listen</h3><p>The telephone agent answers and learns that it is about invoice 2048.</p></li>
          <li><b>2</b><h3>Pass on</h3><p>It brings in the accounts payable agent, along with the caller&apos;s details.</p></li>
          <li><b>3</b><h3>Act</h3><p>That agent finds the invoice, tells the supplier its status and reminds the approver.</p></li>
          <li><b>4</b><h3>Report</h3><p>Your finance team sees the call, the action and what still needs a decision.</p></li>
        </ol>
      </div></section>

      <section className="sec"><div className="wrap"><Control /></div></section>

      <section className="sec ice"><div className="wrap">
        <div className="head"><h2>How this differs from a phone menu or chatbot</h2></div>
        <div className="tw" tabIndex={0} role="region" aria-label="Comparison table"><table>
          <thead><tr><th scope="col">S.No.</th><th scope="col">What it does</th><th scope="col">Phone menu</th><th scope="col">Basic chatbot</th><th scope="col">AiVoicy agent</th></tr></thead>
          <tbody>{rows.map((r, i) => <tr key={r[0]}><td>{i + 1}</td><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td className="us">{r[3]}</td></tr>)}</tbody>
        </table></div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="head"><h2>Set up for your industry</h2></div>
        <div className="inds">{industries.map((i) => <Link key={i.slug} href={`/industries/${i.slug}`}><h3>{i.name}</h3><p>{i.calls[0]}. {i.calls[1]}.</p></Link>)}</div>
      </div></section>

      <section className="sec ice"><div className="wrap two">
        <div><h2>Questions we hear first</h2><p className="lede" style={{ marginTop: 18 }}>Something else on your mind? <Link className="link" href="/contact">Ask us directly</Link>.</p></div>
        <Faq items={faqs} />
      </div></section>
      <Cta />
    </>
  );
}
