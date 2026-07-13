import Link from "next/link";
import { KeyMark } from "./KeyMark";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-plum-black">
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <KeyMark className="h-6 w-6" />
              <span className="font-display text-lg text-ivory">NOREX MEDIA</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory/60">
              One key. Every door. Strategy, content, ads, funnels, PR, outdoor, software and
              skilling — under one roof, with results you can measure.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <div>
              <p className="font-display text-sm uppercase tracking-wide text-gold">Divisions</p>
              <ul className="mt-3 space-y-2 text-sm text-ivory/70">
                <li><Link className="focus-ring rounded hover:text-ivory" href="/divisions#agency">Agency &amp; Media</Link></li>
                <li><Link className="focus-ring rounded hover:text-ivory" href="/divisions#tech">Tech &amp; AI</Link></li>
                <li><Link className="focus-ring rounded hover:text-ivory" href="/divisions#academy">Academy</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-wide text-gold">Company</p>
              <ul className="mt-3 space-y-2 text-sm text-ivory/70">
                <li><Link className="focus-ring rounded hover:text-ivory" href="/about">About</Link></li>
                <li><Link className="focus-ring rounded hover:text-ivory" href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-wide text-gold">Legal</p>
              <ul className="mt-3 space-y-2 text-sm text-ivory/70">
                <li><Link className="focus-ring rounded hover:text-ivory" href="/terms">Terms of Service</Link></li>
                <li><Link className="focus-ring rounded hover:text-ivory" href="/privacy">Privacy Policy</Link></li>
                <li><Link className="focus-ring rounded hover:text-ivory" href="/refund-policy">Return &amp; Refund</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-wide text-gold">Based in</p>
              <p className="mt-3 text-sm text-ivory/70">Lagos, Nigeria<br />Operating globally</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ivory/40 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Norex Media. All rights reserved.</p>
          <p>Design the key that opens every door.</p>
        </div>
      </div>
    </footer>
  );
}
