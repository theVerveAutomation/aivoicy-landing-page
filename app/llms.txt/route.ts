import { agents, departments } from "@/data/agents";
import { industries } from "@/data/industries";
import { EMAIL, SITE } from "@/data/site";
export const dynamic = "force-static";
export function GET() {
  const t = [`# AiVoicy (aivoicy.com)`, `> AI voice agents that hold a conversation and complete the work in business systems. Built by Verve Automation Group of Companies.`, `Contact: ${EMAIL}, ${SITE}/contact`,
    ...departments.map((d) => `## ${d.name}\n${agents.filter((a) => a.dept === d.slug).map((a) => `- [AI ${a.name}](${SITE}/agents/${a.slug}): ${a.short}`).join("\n")}`),
    `## Industries\n${industries.map((i) => `- [${i.name}](${SITE}/industries/${i.slug})`).join("\n")}`].join("\n\n");
  return new Response(t, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
