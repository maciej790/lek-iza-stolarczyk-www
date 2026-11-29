"use client";

import Link from "next/link";
import { CalendarDays } from "lucide";
import { createElement, useEffect, useState } from "react";

const links = [
  { label: "O mnie", href: "#o-mnie" },
  { label: "Konsultacje", href: "#konsultacje" },
  { label: "Gabinet", href: "#gabinet" },
];

function CalendarIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      {CalendarDays.map(([tag, attrs], index) =>
        createElement(tag, { ...attrs, key: index }),
      )}
    </svg>
  );
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled
          ? "border-pale-sage/50 bg-white/50 backdrop-blur-md"
          : "border-pale-sage bg-white"
      }`}
    >
      <nav
        aria-label="Nawigacja główna"
        className="mx-auto flex h-16 w-full items-center justify-between px-32 md:h-20"
      >
        <Link href="/" className="shrink-0 text-deep-green">
          <span className="block font-lora text-lg leading-none md:text-2xl">
            Lek. Izabela Stolarczyk
          </span>
          <span className="mt-1.5 block font-inter text-xs leading-none tracking-[0.2em]">
            LEKARZ NEUROLOG
          </span>
        </Link>

        <div className="flex items-center gap-3 md:gap-10">
          <ul className="flex items-center gap-3 md:gap-10">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-inter text-xs font-medium text-deep-green transition-colors hover:text-sage md:text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="#kontakt"
            className="flex h-9 items-center gap-1 rounded-full bg-sage px-2 font-inter text-xs font-medium text-white transition-colors hover:bg-deep-green md:h-10 md:gap-2 md:px-4 md:text-sm"
          >
            <CalendarIcon />
            <span>Umów wizytę</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}