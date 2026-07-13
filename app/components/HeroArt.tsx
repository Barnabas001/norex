import { KeyMark } from "./KeyMark";

export function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md md:mx-0">
      {/* Abstract key-art panel: stands in for photography until real brand
          assets land, using the brief's own "linework system" direction. */}
      <div
        className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10"
        style={{
          background:
            "linear-gradient(155deg, var(--norex-plum) 0%, var(--plum-black) 60%, var(--plum-black) 100%)",
        }}
      >
        <div
          className="absolute -left-10 -top-10 h-64 w-64 rounded-full opacity-50 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--plum-accent), transparent 70%)" }}
        />
        <KeyMark
          className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 opacity-90"
          accent="var(--gold)"
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.15]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--champagne)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating proof-stat card */}
      <div className="absolute -bottom-6 -left-6 w-48 rounded-xl border border-white/10 bg-plum-black p-4 shadow-2xl shadow-black/50 md:-left-10">
        <p className="text-[11px] uppercase tracking-wide text-ivory/40">Client result</p>
        <p className="mt-1 font-display text-2xl text-ivory">
          18 <span className="text-gold">&rarr;</span> 47
        </p>
        <p className="mt-0.5 text-xs text-ivory/50">bookings / month</p>
      </div>
    </div>
  );
}
