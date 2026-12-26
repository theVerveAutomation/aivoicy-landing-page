/* Simple original portraits for the homepage animation. */
export type Look = "patient" | "supplier" | "worker" | "driver" | "owner";
const L: Record<Look, { bg: string; skin: string; hair: string; top: string }> = {
  patient: { bg: "#f6c9dc", skin: "#c98a62", hair: "#2a1a18", top: "#c4126b" },
  supplier: { bg: "#c9dbff", skin: "#f0c3a0", hair: "#8a5a34", top: "#1d4fd8" },
  worker: { bg: "#ffe0ac", skin: "#8d5a3c", hair: "#1c1413", top: "#e08a1e" },
  driver: { bg: "#c6ecdf", skin: "#e2ab82", hair: "#33241f", top: "#1b7a5e" },
  owner: { bg: "#dcd6fa", skin: "#f3cfb3", hair: "#c9ccd8", top: "#26345f" },
};
export default function Person({ look }: { look: Look }) {
  const c = L[look], id = `p-${look}`;
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <clipPath id={id}><circle cx="40" cy="40" r="40" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width="80" height="80" fill={c.bg} />
        {look === "patient" && <path d="M22 38c0-15 8-23 18-23s18 8 18 23v18c-4 5-32 5-36 0z" fill={c.hair} />}
        <path d="M12 84c0-17 12-24 28-24s28 7 28 24z" fill={c.top} />
        {look === "owner" && <path d="M33 60l7 12 7-12-7-2z" fill="#fff" />}
        {look === "worker" && <path d="M22 63l6-2 3 23h-7zM58 63l-6-2-3 23h7z" fill="#ffe27a" />}
        <path d="M33 50h14v9c0 4-3 6.5-7 6.5s-7-2.5-7-6.5z" fill={c.skin} /><path d="M33 53c4 5 10 5 14 0v3c-4 4-10 4-14 0z" fill="#000" opacity=".12" />
        <ellipse cx="40" cy="39" rx="13" ry="15.5" fill={c.skin} />
        {look === "patient" && <path d="M26 38c0-12 6-18 14-18s14 6 14 18c-4-3-7-7-9-11-4 5-12 8-19 11z" fill={c.hair} />}
        {look === "supplier" && <path d="M26 37c-2-12 5-19 15-19 9 0 15 6 13 19-2-4-3-7-5-9-7 1-15 0-18-1-3 3-4 6-5 10z" fill={c.hair} />}
        {look === "owner" && <><path d="M26 37c-2-12 5-18 14-18s16 6 14 18c-1-5-3-8-6-10-5 1-11 1-16 0-3 2-5 5-6 10z" fill={c.hair} /><g fill="none" stroke="#26345f" strokeWidth="1.8"><rect x="28.5" y="35" width="9.5" height="7.5" rx="3.5" /><rect x="42" y="35" width="9.5" height="7.5" rx="3.5" /><path d="M38 38h4" /></g></>}
        {look === "worker" && <><path d="M24 33c0-11 7-18 16-18s16 7 16 18z" fill="#ffc21a" /><path d="M36.5 15h7v13h-7z" fill="#ffd966" /><rect x="21" y="31" width="38" height="4.5" rx="2.2" fill="#e8a600" /></>}
        {look === "driver" && <><path d="M26 33c0-10 5-16 14-16s14 6 14 16z" fill="#14503f" /><path d="M39 30h22c2 0 2 4 0 4H39z" fill="#0e3b2e" /><path d="M31 47c3 8 15 8 18 0 1 5-3 8.5-9 8.5S30 52 31 47z" fill={c.hair} opacity=".85" /></>}
        <g fill="#1c2036">{look !== "owner" && <><circle cx="34.5" cy="39.5" r="1.6" /><circle cx="45.5" cy="39.5" r="1.6" /></>}{look === "owner" && <><circle cx="33.3" cy="38.8" r="1.4" /><circle cx="46.7" cy="38.8" r="1.4" /></>}</g>
        <path d="M36 47c2.5 2.4 5.5 2.4 8 0" fill="none" stroke={look === "driver" ? "#fff" : "#7a3b32"} strokeWidth="1.9" strokeLinecap="round" />
      </g>
    </svg>
  );
}
