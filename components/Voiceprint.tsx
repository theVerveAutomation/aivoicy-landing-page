/* Every agent has its own voiceprint, worked out from its name. */
export default function Voiceprint({ id }: { id: string }) {
  let h = 7;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (
    <span className="vp" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => {
        const v = (h >>> (i * 5)) & 31;
        return <i key={i} className={i === 2 ? "c" : ""} style={{ height: `${i === 2 ? 70 + v : 28 + v * 1.7}%` }} />;
      })}
    </span>
  );
}
