"use client";

import { useState } from "react";
import { KeyMark } from "../components/KeyMark";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to your form backend of choice (Formspree, Resend, etc.)
    setStatus("sent");
  }

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:px-10 md:pt-28">
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-gold">Get in touch</p>
          <h1 className="mt-4 font-display text-4xl leading-tight text-ivory md:text-5xl">
            Tell us which door
            <br />
            you need opened.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/70">
            Brand, growth, tech or skilling — one message reaches the right division. Expect a
            response with a point of view, not a form letter.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <KeyMark className="h-8 w-8" />
            <div className="text-sm text-ivory/60">
              <p>support@norexmedia.com</p>
              <p>Lagos, Nigeria &middot; operating globally</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-norex-plum/10 p-8">
          {status === "sent" ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <KeyMark className="h-10 w-10" />
              <p className="mt-6 font-display text-2xl text-ivory">Message sent.</p>
              <p className="mt-2 text-sm text-ivory/60">
                We&rsquo;ll reply from the right division within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="text-xs uppercase tracking-wide text-ivory/50">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="focus-ring mt-2 w-full rounded border border-white/15 bg-plum-black px-4 py-3 text-sm text-ivory placeholder:text-ivory/30"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs uppercase tracking-wide text-ivory/50">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="focus-ring mt-2 w-full rounded border border-white/15 bg-plum-black px-4 py-3 text-sm text-ivory placeholder:text-ivory/30"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="division" className="text-xs uppercase tracking-wide text-ivory/50">
                  Which division?
                </label>
                <select
                  id="division"
                  name="division"
                  className="focus-ring mt-2 w-full rounded border border-white/15 bg-plum-black px-4 py-3 text-sm text-ivory"
                >
                  <option>Agency & Media</option>
                  <option>Tech & AI</option>
                  <option>Academy</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="text-xs uppercase tracking-wide text-ivory/50">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="focus-ring mt-2 w-full rounded border border-white/15 bg-plum-black px-4 py-3 text-sm text-ivory placeholder:text-ivory/30"
                  placeholder="What are you trying to get done?"
                />
              </div>
              <button
                type="submit"
                className="focus-ring w-full rounded bg-gold px-6 py-3.5 text-sm font-medium text-plum-black transition-opacity hover:opacity-90"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
