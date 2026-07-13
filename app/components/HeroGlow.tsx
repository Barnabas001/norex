"use client";

import { useRef } from "react";

export function HeroGlow({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className="relative overflow-hidden"
      style={{ ["--x" as string]: "50%", ["--y" as string]: "20%" }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(500px circle at var(--x) var(--y), rgba(184,137,59,0.16), transparent 70%)",
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
