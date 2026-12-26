import Link from "next/link";
export default function NotFound() {
  return <section className="phead"><div className="wrap copy"><h1>This page has moved or does not exist</h1><p className="lede">Search the agents by task, or go back to the start.</p><div className="btns"><Link className="btn p" href="/agents">See all agents</Link><Link className="btn s" href="/">Go to the homepage</Link></div></div></section>;
}
