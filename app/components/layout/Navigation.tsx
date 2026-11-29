"use client";

import Link from "next/link";
import { CalendarDays } from "lucide";
import { createElement, useEffect, useRef, useState } from "react";
import PopupButton from "../ui/PopupButton";

const links = [
  { label: "O mnie", href: "#o-mnie" },
  { label: "Konsultacje", href: "#konsultacje" },
  { label: "Gabinet", href: "#gabinet" },
  { label: "Dlaczego warto", href: "#dlaczego-ja" },
  { label: "Opinie", href: "#opinie" },
  { label: "Kontakt", href: "#kontakt" },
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
      className="h-5 w-5 md:h-6 md:w-6"
    >
      {CalendarDays.map(([tag, attrs], index) =>
        createElement(tag, { ...attrs, key: index }),
      )}
    </svg>
  );
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const headerRef = useRef<HTMLElement>(null);

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const target = document.querySelector(href);
    if (!(target instanceof HTMLElement)) return;

    event.preventDefault();
    const headerHeight =
      document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: window.scrollY + target.getBoundingClientRect().top - headerHeight - 16,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", href);
    setActiveHref(href);
  };

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    let frameId = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const activationPoint =
          (headerRef.current?.getBoundingClientRect().bottom ?? 0) + 32;
        const currentSection = [...links].reverse().find((link) => {
          const section = document.querySelector<HTMLElement>(link.href);
          return section && section.getBoundingClientRect().top <= activationPoint;
        });

        setActiveHref(currentSection?.href ?? "");
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header
      ref={headerRef}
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
                  onClick={(event) => scrollToSection(event, link.href)}
                  aria-current={activeHref === link.href ? "location" : undefined}
                  className={`rounded-full px-3 py-2 font-inter text-xs transition-colors md:text-sm ${
                    activeHref === link.href
                    ? "bg-mint font-semibold text-sage"
                    : "font-medium text-deep-green hover:bg-mint/60 hover:text-sage"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <PopupButton
            popup="appointment"
            className="flex h-9 items-center gap-1 rounded-full bg-sage px-2 font-inter text-xs font-medium text-white transition-colors hover:bg-deep-green md:h-10 md:gap-2 md:px-4 md:text-sm"
          >
            <CalendarIcon />
            <span>Umów wizytę</span>
          </PopupButton>
        </div>
      </nav>
    </header>
  );
}