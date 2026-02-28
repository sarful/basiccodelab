import Link from "next/link";
import clsx from "clsx";

const navLinks = [
  { href: "/lessons", label: "Lessons" },
  { href: "/simulator", label: "Simulator" },
  { href: "/about", label: "About" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-text/10 bg-bg/95 backdrop-blur">
      <nav className="container flex h-16 items-center justify-between" aria-label="Main">
        <Link
          href="/"
          className="focus-ring rounded-lg px-2 py-1 text-base font-semibold text-text"
        >
          ESP32 Learn
        </Link>

        <ul className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={clsx(
                  "focus-ring rounded-lg px-3 py-2 text-sm font-medium text-text/80 transition",
                  "hover:bg-primary/10 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
