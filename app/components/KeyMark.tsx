export function KeyMark({ className = "", accent = "var(--gold)" }: { className?: string; accent?: string }) {
  // A geometric master-key motif built from angular cuts, not a literal key clipart.
  // Reads as a rotated bit with a single notch — legible from favicon to billboard scale.
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 4 L44 24 L24 44 L4 24 Z"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinejoin="miter"
      />
      <path d="M24 14 L34 24 L24 34" stroke={accent} strokeWidth="2.5" strokeLinejoin="miter" />
      <path d="M14 24 L24 24" stroke={accent} strokeWidth="2.5" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display tracking-tight ${className}`}>
      NOREX<span className="text-gold">.</span>
    </span>
  );
}
