import Link from "next/link";
import { KeyMark } from "./components/KeyMark";
import { Marquee } from "./components/Marquee";
import { Reveal } from "./components/Reveal";
import { HeroGlow } from "./components/HeroGlow";
import { HeroHeadline } from "./components/HeroHeadline";
import { HeroArt } from "./components/HeroArt";
import { CapabilityStrip } from "./components/CapabilityStrip";
import { TrustBar } from "./components/TrustBar";
import { FeatureSplit } from "./components/FeatureSplit";

const divisions = [
  {
    id: "agency",
    name: "Agency & Media",
    focus: "Brand & market dominance",
    desc: "Social, content, short-form video, creative direction, branding, influencer & talent management, PR, outdoor.",
    accent: "var(--gold)",
  },
  {
    id: "tech",
    name: "Tech & AI",
    focus: "The digital frontier",
    desc: "Booking funnels, automated lead-gen, client dashboards, agent-ready infrastructure, the Norex master app.",
    accent: "var(--champagne)",
  },
  {
    id: "academy",
    name: "Academy",
    focus: "Skilling & digital products",
    desc: "Courses, mentorship, client-acquisition training, community, digital assets.",
    accent: "var(--plum-accent)",
  },
];

const ticker = ["Strategy", "Content", "Ads", "Funnels", "PR", "Outdoor", "Software", "Skilling"];

export default function Home() {
  return (
    <>
      {/* Hero — split layout: kinetic copy left, abstract key-art + proof stat right */}
      <HeroGlow>
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 0%, rgba(75,28,70,0.55) 0%, rgba(20,16,26,0) 70%)",
            }}
          />
          <div
            className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(110,44,100,0.9) 0%, rgba(110,44,100,0) 70%)",
              animation: "drift 14s ease-in-out infinite alternate",
            }}
          />
          <div className="relative mx-auto grid max-w-6xl gap-16 px-6 pb-16 pt-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-10 md:pb-20 md:pt-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs uppercase tracking-wide text-gold">
                <KeyMark className="h-3.5 w-3.5" />
                We are a global media group
              </span>
              <div className="mt-6">
                <HeroHeadline lines={["One key.", "Every door."]} />
              </div>
              <Reveal delay={0.5}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/70 md:text-xl">
                  Every service an ambitious brand needs to win, under one roof, delivered to a
                  standard you can prove. Strategy, content, ads, funnels, PR, outdoor, software
                  and skilling.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="btn-swipe focus-ring rounded border border-gold px-7 py-3.5 text-sm font-medium text-gold transition-colors hover:text-plum-black"
                    style={{ ["--fill" as string]: "var(--gold)" }}
                  >
                    Start a project
                  </Link>
                  <Link
                    href="/divisions"
                    className="btn-swipe focus-ring rounded border border-ivory/25 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:text-plum-black"
                    style={{ ["--fill" as string]: "var(--ivory)" }}
                  >
                    See the divisions
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <HeroArt />
            </Reveal>
          </div>
        </section>
      </HeroGlow>

      <CapabilityStrip />
      <TrustBar />
      <Marquee items={ticker} />

      {/* Proof — big pull quote */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="font-display text-3xl leading-[1.2] text-ivory md:text-5xl">
            &ldquo;We took a lash studio from 18 to 47 bookings a month.
            <span className="text-gold"> Here&rsquo;s how we&rsquo;d do it for you.&rdquo;</span>
          </p>
          <p className="mt-6 max-w-2xl text-sm text-ivory/50">
            Proof over promises &mdash; the standard every Norex engagement is held to.
          </p>
        </Reveal>
      </section>

      <FeatureSplit />

      {/* Divisions preview */}
      <section className="border-t border-white/10 bg-norex-plum/10">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-gold">Brand architecture</p>
                <h2 className="mt-3 font-display text-3xl text-ivory md:text-4xl">
                  One master brand. Three divisions.
                </h2>
              </div>
              <Link
                href="/divisions"
                className="focus-ring hidden shrink-0 rounded text-sm text-ivory/70 underline decoration-gold/50 underline-offset-4 hover:text-gold md:block"
              >
                View all divisions →
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {divisions.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.1}>
                <Link
                  href={`/divisions#${d.id}`}
                  className="focus-ring group relative block h-full overflow-hidden rounded-lg border border-white/10 bg-plum-black/60 p-7 transition-colors hover:border-white/25"
                >
                  <div
                    className="h-1 w-10 rounded-full transition-all duration-500 group-hover:w-16"
                    style={{ background: d.accent }}
                    aria-hidden="true"
                  />
                  <p className="mt-5 font-display text-xl text-ivory">Norex {d.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-ivory/40">{d.focus}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/60">{d.desc}</p>
                  <div
                    className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ background: d.accent }}
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Positioning statement */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:px-10">
        <Reveal>
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
            <KeyMark className="h-16 w-16 shrink-0 opacity-90" />
            <p className="font-display text-2xl leading-snug text-ivory md:text-4xl">
              Bold like the biggest holding companies. Culturally fluent like the sharpest
              creative shops. Infrastructure-serious about the work behind the scenes.{" "}
              <span className="text-ivory/50">More tech-forward than any of them.</span>
            </p>
          </div>
        </Reveal>
      </section>

      {/* CTA band */}
      <section className="border-t border-white/10 bg-gradient-to-b from-norex-plum/20 to-transparent">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center md:px-10">
          <Reveal>
            <h2 className="font-display text-3xl text-ivory md:text-5xl">
              Ready to get the results you can prove?
            </h2>
            <Link
              href="/contact"
              className="btn-swipe focus-ring mt-8 inline-block rounded border border-gold px-8 py-4 text-sm font-medium text-gold transition-colors hover:text-plum-black"
              style={{ ["--fill" as string]: "var(--gold)" }}
            >
              Talk to Norex
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
