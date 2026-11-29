"use client";

import {
  CalendarDays,
  MapPin,
  Navigation as NavigationIcon,
  Phone,
  X,
} from "lucide";
import { createElement, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

type PopupType = "price" | "appointment";
type IconNode = typeof CalendarDays;

const prices = [
  { service: "Konsultacja neurologiczna", price: "123 zł" },
  { service: "Konsultacja neurologiczna", price: "123 zł" },
  { service: "Konsultacja neurologiczna", price: "123 zł" },
];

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

export default function PopupButton({
  popup,
  className,
  children,
}: {
  popup: PopupType;
  className: string;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const title = popup === "price" ? "Cennik usług medycznych" : "Gdzie mnie znajdziesz";

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <>
      <button type="button" className={className} onClick={() => setIsOpen(true)}>
        {children}
      </button>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/45 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-heading"
            className="my-auto w-full max-w-4xl rounded-lg bg-white px-7 py-5 text-deep-green shadow-2xl animate-[popup-enter_180ms_ease-out] md:px-8 md:py-6"
          >
            <header className="flex items-start justify-between gap-4 border-b border-pale-sage pb-3">
              <h2 id="popup-heading" className="font-lora text-xl md:text-2xl">
                {title}
              </h2>
              <button
                type="button"
                aria-label="Zamknij okno"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1 text-sage transition-colors hover:bg-mint"
              >
                <LucideIcon icon={X} className="h-5 w-5" />
              </button>
            </header>

            {popup === "price" ? (
              <ul className="divide-y divide-pale-sage">
                {prices.map(({ service, price }, index) => (
                  <li
                    key={`${service}-${index}`}
                    className="flex items-center justify-between gap-4 py-3 font-inter text-sm md:text-base"
                  >
                    <span>{service}</span>
                    <span className="shrink-0 font-lora font-semibold">{price}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="grid gap-5 pt-5 md:grid-cols-[0.8fr_1.4fr] md:items-center">
                <div className="space-y-4 font-inter text-base">
                  <div>
                    <p className="font-semibold">Gabinet neurologiczny</p>
                    <p className="mt-1 text-sage">lek. Izabela Stolarczyk</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <LucideIcon
                      icon={MapPin}
                      className="mt-0.5 h-5 w-5 shrink-0 text-sage"
                    />
                    <p>
                      <span className="font-medium">Adres gabinetu</span>
                      <br />
                      ul. Piłsudskiego 35
                      <br />
                      58-500 Jelenia Góra
                    </p>
                  </div>
                  <div>
                    <a
                      href="tel:+48667390831"
                      className="inline-flex items-center gap-2 font-semibold text-sage underline-offset-4 hover:underline"
                    >
                      <LucideIcon icon={Phone} className="h-5 w-5" />
                      667 390 831 (komórka)
                    </a>
                  </div>
                  <div>
                    <p className="font-semibold">Godziny przyjęć</p>
                    <p className="mt-1 text-sage">
                      Poniedziałki, środy i piątki
                      <br />
                      10:00–16:00
                    </p>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=ul.+Pi%C5%82sudskiego+35%2C+58-500+Jelenia+G%C3%B3ra"
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-fit items-center gap-2 rounded-full bg-sage px-4 py-2 text-white transition-colors hover:bg-deep-green"
                  >
                    <LucideIcon icon={NavigationIcon} className="h-4 w-4" />
                    Wyznacz trasę
                  </a>
                </div>

                <iframe
                  title="Mapa gabinetu przy ulicy Piłsudskiego 35 w Jeleniej Górze"
                  src="https://maps.google.com/maps?q=ul.+Pi%C5%82sudskiego+35%2C+58-500+Jelenia+G%C3%B3ra&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  className="h-64 w-full rounded-md border-0 bg-mint md:h-96"
                />
              </div>
            )}
          </section>
        </div>,
        document.body,
      )}
    </>
  );
}
