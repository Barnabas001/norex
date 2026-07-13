import type { Metadata } from "next";
import { KeyMark } from "../components/KeyMark";
import { Reveal } from "../components/Reveal";

export const metadata: Metadata = {
  title: "About — Norex Media",
  description: "The Master Key: Norex Media's vision, mission and the standard it holds itself to.",
};

const values = [
  { title: "Proof over promises", desc: "Results you can measure, not adjectives." },
  { title: "Range under one roof", desc: "Every service a growing brand needs, in one place." },
  { title: "Systems that scale", desc: "Built to work at 40 feet and inside a mobile app alike." },
  { title: "Culture meets corporate", desc: "Fluent in both boardrooms and timelines." },
];

const audiences = [
  {
    title: "Premium & corporate",
    who: "US beauty & lash brands scaling globally, ecommerce ecosystems, enterprises needing modernization.",
    feel: "Credible, global, safe to trust with real money.",
  },
  {
    title: "Culture & the masses",
    who: "African freelancers, creators and entrepreneurs buying courses and mentorship.",
    feel: "Aspirational — proof it's possible.",
  },
];

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:px-10 md:pt-28">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-gold">About Norex</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-ivory md:text-6xl">
            The Master Key.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/70">
            Norex Media is a Nigeria-built, globally-operating media group. Today, that means
            running full digital marketing for US beauty and lash businesses. The build is toward
            a full-stack conglomerate spanning creative, earned media, technology and education.
          </p>
        </Reveal>
      </section>

      <section className="border-t border-white/10 bg-norex-plum/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:px-10">
          <Reveal>
            <div className="h-full rounded-lg border border-white/10 bg-plum-black/60 p-8">
              <p className="text-xs uppercase tracking-wide text-gold">Vision</p>
              <p className="mt-3 font-display text-xl leading-snug text-ivory">
                An internationally-operating, all-in-one media group — built stage by stage.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="h-full rounded-lg border border-white/10 bg-plum-black/60 p-8">
              <p className="text-xs uppercase tracking-wide text-gold">Mission</p>
              <p className="mt-3 font-display text-xl leading-snug text-ivory">
                Give ambitious brands one place to get everything — strategy, content, ads,
                funnels, PR, outdoor, software and skilling — with results they can measure.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <KeyMark className="h-14 w-14 shrink-0" />
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gold">Where we sit</p>
              <p className="mt-4 max-w-2xl font-display text-2xl leading-snug text-ivory md:text-3xl">
                Between elite corporate strategy and aggressive digital culture — expensive, not
                loud; commanding, not aggressive.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
          <Reveal>
            <h2 className="font-display text-3xl text-ivory md:text-4xl">What we hold ourselves to</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-lg border border-white/10 p-6">
                  <p className="font-display text-lg text-champagne">{v.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/60">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-norex-plum/10">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
          <Reveal>
            <h2 className="font-display text-3xl text-ivory md:text-4xl">Who we serve</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.1}>
                <div className="h-full rounded-lg border border-white/10 bg-plum-black/60 p-8">
                  <p className="font-display text-xl text-ivory">{a.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/60">{a.who}</p>
                  <p className="mt-4 text-xs uppercase tracking-wide text-gold">Must feel</p>
                  <p className="mt-1 text-sm text-ivory/80">{a.feel}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <div className="keyline mb-16" />
        <Reveal>
          <h2 className="font-display text-3xl text-ivory md:text-4xl">Voice, in practice</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-lg border border-gold/30 bg-plum-black/60 p-8">
              <p className="text-xs uppercase tracking-wide text-gold">Do</p>
              <p className="mt-3 font-display text-lg leading-snug text-ivory">
                &ldquo;We took a lash studio from 18 to 47 bookings a month. Here&rsquo;s how we&rsquo;d
                do it for you.&rdquo;
              </p>
              <p className="mt-3 text-sm text-ivory/50">Specific, calm, outcome-led.</p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="h-full rounded-lg border border-white/10 bg-plum-black/60 p-8 opacity-70">
              <p className="text-xs uppercase tracking-wide text-ivory/40">Don&rsquo;t</p>
              <p className="mt-3 font-display text-lg leading-snug text-ivory/60">
                &ldquo;We&rsquo;re a passionate creative team that loves helping brands shine!&rdquo;
              </p>
              <p className="mt-3 text-sm text-ivory/40">Fluff, or hype with no proof.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
