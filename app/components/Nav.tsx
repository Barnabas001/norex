import Link from "next/link";
import { KeyMark, Wordmark } from "./KeyMark";

const links = [
  { href: "/", label: "Home" },
  { href: "/divisions", label: "Divisions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-plum-black/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded">
          <KeyMark className="h-7 w-7" />
          <Wordmark className="text-xl text-ivory" />
        </Link>
        <ul className="flex items-center gap-1 md:gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="focus-ring rounded px-3 py-2 text-sm text-ivory/80 transition-colors hover:text-gold md:text-[15px]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
