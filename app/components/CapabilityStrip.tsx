const capabilities = [
  {
    title: "Brand Strategy",
    desc: "Positioning, identity, and a story that travels.",
    icon: (
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3M6.3 6.3l2.1 2.1m7.2 7.2l2.1 2.1m0-11.4l-2.1 2.1M8.4 15.6l-2.1 2.1" strokeLinecap="round" />
    ),
  },
  {
    title: "Content & Video",
    desc: "Social, short-form, and creative direction that lands.",
    icon: <path d="M8 6l10 6-10 6V6z" strokeLinejoin="round" />,
  },
  {
    title: "Growth & Funnels",
    desc: "Booking funnels and lead-gen built to convert.",
    icon: <path d="M4 17l5-5 4 4 7-8M14 8h6v6" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Tech & Automation",
    desc: "Dashboards and agent-ready infrastructure.",
    icon: (
      <path
        d="M12 5a2 2 0 100 4 2 2 0 000-4zM5 15a2 2 0 100 4 2 2 0 000-4zM19 15a2 2 0 100 4 2 2 0 000-4zM12 9v3m0 0l-5.5 3M12 12l5.5 3"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "Proof & Reporting",
    desc: "Results you can measure, not adjectives.",
    icon: <path d="M5 4h14v13l-7 3-7-3V4zM9 11l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />,
  },
];

export function CapabilityStrip() {
  return (
    <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-6 md:-mt-20 md:px-10">
      <div className="grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-plum-black/95 p-4 shadow-2xl shadow-black/40 backdrop-blur sm:grid-cols-3 md:grid-cols-5 md:gap-6 md:p-6">
        {capabilities.map((c) => (
          <div key={c.title} className="flex flex-col items-start gap-3 p-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/40 text-gold">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
                {c.icon}
              </svg>
            </span>
            <div>
              <p className="font-display text-sm text-ivory md:text-base">{c.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/50">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
