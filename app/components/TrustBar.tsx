const segments = [
  "US Beauty & Lash",
  "Ecommerce",
  "Creators & Coaches",
  "Enterprise",
  "Lagos & Global",
];

export function TrustBar() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-ivory/40 md:text-left">
        Built for brands that need proof, not promises
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
        {segments.map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-ivory/70 md:text-sm"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
