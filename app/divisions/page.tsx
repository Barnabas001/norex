import type { Metadata } from "next";
import { KeyMark } from "../components/KeyMark";
import { Reveal } from "../components/Reveal";

export const metadata: Metadata = {
  title: "Divisions — Norex Media",
  description: "Norex Agency & Media, Norex Tech & AI, Norex Academy — one family, three divisions.",
};

const divisions = [
  {
    id: "agency",
    label: "NOREX / Agency & Media",
    name: "Agency & Media",
    focus: "Brand & market dominance",
    accent: "var(--gold)",
    accentName: "Warm gold-forward",
    now: [
      "Social, content & short-form video",
      "Creative direction & branding",
      "Influencer & talent management",
      "PR (white-label, building toward owned)",
      "Outdoor / OOH — ARCON-certified",
    ],
    next: ["Owned billboards across key markets"],
  },
  {
    id: "tech",
    label: "NOREX / Tech & AI",
    name: "Tech & AI",
    focus: "The digital frontier",
    accent: "var(--champagne)",
    accentName: "Cooler metallic / electric edge",
    now: [
      "Booking funnels & web",
      "Automated lead-gen",
      "Client campaign dashboards",
      "Public solution apps",
    ],
    next: ["Agent-ready, build-for-AI infrastructure", "The Norex master app"],
  },
  {
    id: "academy",
    label: "NOREX / Academy",
    name: "Academy",
    focus: "Skilling & digital products",
    accent: "var(--plum-accent)",
    accentName: "Lighter plum + champagne",
    now: ["Courses & mentorship", "Client-acquisition training", "Community"],
    next: ["Digital assets & productized offers (Selar model)"],
  },
];

export default function Divisions() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:px-10 md:pt-28">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-gold">Brand architecture</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-ivory md:text-6xl">
            One master brand.
            <br />
            Three visible siblings.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/70">
            Every division shares the same mark and typography, and is told apart by one subtle,
            consistent signal — never split into three unrelated identities.
          </p>
        </Reveal>
      </section>

      {divisions.map((d, i) => (
        <section
          key={d.id}
          id={d.id}
          className={`scroll-mt-20 border-t border-white/10 ${i % 2 === 1 ? "bg-norex-plum/10" : ""}`}
        >
          <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
            <Reveal>
            <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-start">
              <div>
                <div className="h-1 w-12 rounded-full" style={{ background: d.accent }} />
                <p className="mt-5 text-xs uppercase tracking-widest text-ivory/40">{d.label}</p>
                <h2 className="mt-3 font-display text-3xl text-ivory md:text-4xl">
                  Norex {d.name}
                </h2>
                <p className="mt-2 text-sm text-ivory/50">{d.focus}</p>
                <div className="mt-6 flex items-center gap-2 text-xs text-ivory/40">
                  <KeyMark className="h-4 w-4" accent={d.accent} />
                  <span>Accent direction: {d.accentName}</span>
                </div>
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-ivory/40">Today</p>
                  <ul className="mt-3 space-y-2.5 text-sm text-ivory/80">
                    {d.now.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: d.accent }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-ivory/40">Building toward</p>
                  <ul className="mt-3 space-y-2.5 text-sm text-ivory/60">
                    {d.next.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full border border-ivory/30" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}
