"use client";

import Link from "next/link";
import { CalendarDays, Menu, X } from "lucide";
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

type IconNode = typeof CalendarDays;

function LucideIcon({
  icon,
  className,
}: {
  icon: IconNode;
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icon.map(([tag, attrs], index) =>
        createElement(tag, { ...attrs, key: index }),
      )}
    </svg>
  );
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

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
          ? isMenuOpen
            ? "border-pale-sage bg-white"
            : "border-pale-sage/50 bg-white/50 backdrop-blur-md"
          : "border-pale-sage bg-white"
      }`}
    >
      <nav
        aria-label="Nawigacja główna"
        className="relative mx-auto flex h-16 w-full items-center justify-between px-4 sm:px-6 md:h-20 md:px-12 lg:px-16 xl:px-32"
      >
        <Link href="/" className="shrink-0 text-deep-green">
          <span className="block font-lora text-base leading-none sm:text-lg md:text-2xl">
            Lek. Izabela Stolarczyk
          </span>
          <span className="mt-1.5 block font-inter text-[0.6rem] leading-none tracking-[0.16em] sm:text-xs sm:tracking-[0.2em]">
            LEKARZ NEUROLOG
          </span>
        </Link>

        <div className="hidden items-center gap-4 xl:flex 2xl:gap-10">
          <ul className="flex items-center gap-2 2xl:gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(event) => scrollToSection(event, link.href)}
                  aria-current={activeHref === link.href ? "location" : undefined}
                  className={`rounded-full px-3 py-2 font-inter text-sm transition-colors ${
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
            className="flex h-10 items-center gap-2 rounded-full bg-sage px-4 font-inter text-sm font-medium text-white transition-colors hover:bg-deep-green"
          >
            <LucideIcon icon={CalendarDays} className="h-5 w-5" />
            <span>Umów wizytę</span>
          </PopupButton>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <PopupButton
            popup="appointment"
            className="flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-sage px-3 font-inter text-xs font-medium text-white transition-colors hover:bg-deep-green sm:gap-2 sm:px-4 sm:text-sm"
          >
            <LucideIcon icon={CalendarDays} className="h-4 w-4 sm:h-5 sm:w-5" />
            <span>Umów wizytę</span>
          </PopupButton>
          <button
            type="button"
            aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-pale-sage text-deep-green transition-colors hover:bg-mint"
          >
            <LucideIcon
              icon={isMenuOpen ? X : Menu}
              className="h-5 w-5"
            />
          </button>
        </div>

        <div
          id="mobile-navigation"
          aria-hidden={!isMenuOpen}
          className={`absolute inset-x-0 top-full overflow-hidden border-b border-pale-sage bg-white shadow-lg transition-[max-height,opacity,visibility] duration-300 ease-in-out xl:hidden ${
            isMenuOpen
              ? "visible max-h-[28rem] opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col px-4 py-3 sm:px-6 md:px-12">
            {links.map((link, index) => (
              <li
                key={link.href}
                className="transition-[transform,opacity] duration-300 ease-out"
                style={{
                  transform: isMenuOpen ? "translateY(0)" : "translateY(-8px)",
                  opacity: isMenuOpen ? 1 : 0,
                  transitionDelay: isMenuOpen ? `${index * 30}ms` : "0ms",
                }}
              >
                <Link
                  href={link.href}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={(event) => {
                    scrollToSection(event, link.href);
                    setIsMenuOpen(false);
                  }}
                  aria-current={activeHref === link.href ? "location" : undefined}
                  className={`block rounded-xl px-4 py-3 font-inter text-sm transition-colors ${
                    activeHref === link.href
                      ? "bg-mint font-semibold text-sage"
                      : "font-medium text-deep-green hover:bg-mint/60"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}