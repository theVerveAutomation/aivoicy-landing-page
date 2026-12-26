import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-text";
import "./globals.css";
import Header from "@/components/Header";
import { Ld } from "@/components/Bits";
import { departments } from "@/data/agents";
import { industries } from "@/data/industries";
import { EMAIL, SITE } from "@/data/site";

export const viewport: Viewport = { themeColor: "#ffffff" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "AiVoicy | AI Voice Agents for Every Department", template: "%s | AiVoicy" },
  description: "AI voice agents for phone, customer service, sales, accounting, HR, operations and IT. AiVoicy agents hold the conversation and complete the work in your systems.",
  openGraph: { siteName: "aivoicy.com", type: "website", locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "aivoicy.com, AI voice agents for every department" }] },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <footer className="ftr"><div className="wrap">
        <div className="cols">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div><img src="/logo-white.svg" alt="aivoicy.com" width={232} height={42} /><p style={{ maxWidth: "36ch" }}>AI voice agents that hold the conversation and complete the work.</p><p style={{ marginTop: 14 }}>Built by <a href="https://verveautomation.com/" style={{ textDecoration: "underline" }}>Verve Automation Group of Companies</a></p></div>
          <div><h2>Agents</h2><ul>{departments.map((d) => <li key={d.slug}><Link href={`/agents#${d.slug}`}>{d.name}</Link></li>)}</ul></div>
          <div><h2>Industries</h2><ul>{industries.map((d) => <li key={d.slug}><Link href={`/industries/${d.slug}`}>{d.name}</Link></li>)}</ul></div>
          <div><h2>Talk to us</h2><ul><li><Link href="/contact">Contact and phone numbers</Link></li><li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li><li><Link href="/how-it-works">How it works</Link></li><li><a href="https://linkedin.com/company/verveautomation">LinkedIn</a></li><li><a href="https://www.facebook.com/verveautomationglobal">Facebook</a></li></ul></div>
        </div>
        <div className="end"><span>© 2011–{new Date().getFullYear()} Verve Automation Group of Companies. All rights reserved.</span><a href="https://verveautomation.com/verve-privacy-policy/">Privacy policy</a></div>
      </div></footer>
      <a className="wa" href="https://wa.me/message/U7FDH3JOUNOLJ1" target="_blank" rel="noopener">WhatsApp</a>
      <Ld data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": `${SITE}/#org`, name: "AiVoicy", url: SITE, logo: `${SITE}/logo-mark.png`, email: EMAIL, parentOrganization: { "@type": "Organization", name: "Verve Automation Group of Companies", url: "https://verveautomation.com" } },
        { "@type": "WebSite", name: "AiVoicy", alternateName: "aivoicy.com", url: SITE, publisher: { "@id": `${SITE}/#org` } }] }} />
    </body></html>
  );
}
