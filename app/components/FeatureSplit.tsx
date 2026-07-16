import Link from "next/link";
import { KeyMark } from "./KeyMark";
import { Reveal } from "./Reveal";

const features = [
  { title: "Outcome-based reporting", desc: "Every engagement measured against revenue, bookings, or scale — not vanity metrics." },
  { title: "One point of contact", desc: "A single team across strategy, content, ads and tech, not three vendors to manage." },
];

export function FeatureSplit() {
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-28">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-norex-plum/20">
            <KeyMark
              className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 opacity-80"
              accent="var(--champagne)"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-sm uppercase tracking-[0.2em] text-gold">Why Norex</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ivory md:text-4xl">
            Choose the team built for <span className="text-gold">proof</span>, not promises.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/70">
            Most agencies sell you a slice — content, or ads, or a website — and leave the rest
            to guesswork. Norex runs the whole system, under one roof, held to numbers you can
            check.
          </p>

          <div className="mt-8 space-y-5">
            {features.map((f) => (
              <div key={f.title} className="flex gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold text-gold">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                    <path d="M5 12l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-medium text-ivory">{f.title}</p>
                  <p className="mt-0.5 text-sm text-ivory/50">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="btn-swipe focus-ring rounded border border-gold px-6 py-3 text-sm font-medium text-gold transition-colors hover:text-plum-black"
              style={{ ["--fill" as string]: "var(--gold)" }}
            >
              Contact us
            </Link>
            <div className="text-sm text-ivory/60">
              <span className="text-ivory/40">Talk to us &middot;</span> support@norexmedia.com
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
