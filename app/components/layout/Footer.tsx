import Image from "next/image";
import { MapPin, Phone } from "lucide";
import { createElement } from "react";

type IconNode = typeof Phone;

function LucideIcon({ icon }: { icon: IconNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 md:h-5 md:w-5"
    >
      {icon.map(([tag, attrs], index) =>
        createElement(tag, { ...attrs, key: index }),
      )}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-deep-green text-white">
      <Image
        src="/brain.png"
        alt=""
        aria-hidden="true"
        width={240}
        height={240}
        className="pointer-events-none absolute right-4 top-[65%] z-0 h-24 w-24 -translate-y-1/2 object-contain opacity-35 md:hidden"
      />
      <div className="relative z-10 w-full px-6 pt-7 text-left md:px-12 md:pt-7 lg:px-32">
        <div className="grid gap-7 pb-7 md:grid-cols-[1.15fr_0.85fr_0.8fr] md:gap-0">
          <div className="md:pr-8">
            <p className="font-lora text-xl leading-tight text-sand md:text-2xl">
              Lek. Izabela Stolarczyk
            </p>
            <p className="mt-1.5 font-inter text-xs uppercase tracking-[0.18em] text-white">
              Gabinet neurologiczny
            </p>
            <p className="mt-4 max-w-xs font-inter text-xs text-white md:text-sm">
              Indywidualne podejście i profesjonalna opieka neurologiczna.
            </p>
          </div>

          <div className="border-t border-white/35 pt-5 md:border-l md:border-t-0 md:px-10 md:pt-0">
            <h2 className="font-lora text-xl leading-tight text-sand md:text-2xl">
              Kontakt
            </h2>
            <div className="mt-3 space-y-2 font-inter text-xs text-white md:text-sm">
              <a
                href="tel:+48667390831"
                className="flex items-center gap-2 transition-colors hover:text-sand"
              >
                <LucideIcon icon={Phone} />
                <span>667 390 831 (komórka)</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=ul.+Pi%C5%82sudskiego+35%2C+58-500+Jelenia+G%C3%B3ra"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 transition-colors hover:text-sand"
              >
                <LucideIcon icon={MapPin} />
                <span>
                  ul. Piłsudskiego 35
                  <br />
                  58-500 Jelenia Góra
                </span>
              </a>
            </div>
          </div>

          <div className="hidden items-center border-l border-white/35 md:flex md:pl-10">
            <Image
              src="/brain.png"
              alt=""
              aria-hidden="true"
              width={240}
              height={240}
              className="h-36 w-36 object-contain opacity-75"
            />
          </div>
        </div>

        <div className="border-t border-white/35 py-3">
          <p className="font-inter text-xs text-white/60">
            © 2026 Izabela Stolarczyk. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}
