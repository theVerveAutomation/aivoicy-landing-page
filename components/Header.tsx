"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
const links = [["/agents", "Agents"], ["/industries", "Industries"], ["/how-it-works", "How it works"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  return (
    <header className="hdr"><div className="wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <Link href="/" onClick={close} aria-label="aivoicy.com home"><img src="/logo.svg" alt="aivoicy.com" width={210} height={38} /></Link>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="nav" className={open ? "open" : ""} aria-label="Main">
        {links.map(([h, t]) => <Link key={h} href={h} onClick={close} aria-current={path.startsWith(h) ? "page" : undefined}>{t}</Link>)}
        <Link className="btn p" href="/contact" onClick={close}>Plan your agents</Link>
      </nav>
    </div></header>
  );
}
