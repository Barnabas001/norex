import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function LegalDoc({
  eyebrow,
  title,
  updated,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-24 pt-20 md:px-10 md:pt-28">
      <Reveal>
        <p className="text-sm uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-ivory md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm text-ivory/40">Last updated: {updated}</p>
        {intro && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/70">{intro}</p>
        )}
      </Reveal>

      <Reveal delay={0.1}>
        <div
          className="legal-doc mt-12 space-y-10 border-t border-white/10 pt-12 text-[15px] leading-relaxed text-ivory/70
          [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-ivory [&_h2]:mb-3
          [&_p]:mb-4 [&_p:last-child]:mb-0
          [&_ul]:mt-3 [&_ul]:space-y-2 [&_ul]:list-none
          [&_li]:flex [&_li]:gap-2.5
          [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-champagne"
        >
          {children}
        </div>
      </Reveal>
    </section>
  );
}

export function Bullet({ children }: { children: ReactNode }) {
  return (
    <li>
      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
      <span>{children}</span>
    </li>
  );
}

export function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div>
      <h2>{heading}</h2>
      {children}
    </div>
  );
}
