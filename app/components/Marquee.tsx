export function Marquee({ items }: { items: string[] }) {
  const track = [...items, ...items];
  return (
    <div className="group relative overflow-hidden border-y border-white/10 bg-plum-black py-4">
      <div className="animate-marquee flex w-max gap-10 group-hover:[animation-play-state:paused]">
        {track.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-xl uppercase tracking-wide text-ivory/40 md:text-2xl"
          >
            {item}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
