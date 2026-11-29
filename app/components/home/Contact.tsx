import Image from "next/image";
import {
  CalendarDays,
  MapPin,
  Phone,
} from "lucide";
import { createElement } from "react";
import PopupButton from "../ui/PopupButton";

type IconNode = typeof Phone;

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
      strokeWidth="1.7"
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

export default function Contact() {
  return (
    <section
      id="kontakt"
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden bg-mint text-deep-green"
    >
      <div className="relative z-10 grid w-full items-center gap-8 px-6 py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:px-12 md:py-16 lg:gap-20 lg:px-32 lg:py-20">
        <div>
          <p className="inline-flex rounded-full border border-sage/25 bg-white/70 px-3 py-1 font-inter text-xs font-medium uppercase tracking-[0.2em] text-sage md:text-sm">
            Umów wizytę
          </p>
          <h2
            id="contact-heading"
            className="mt-5 max-w-xl font-lora text-3xl leading-tight md:text-4xl lg:text-5xl"
          >
            Zapraszam do kontaktu
          </h2>
          <p className="mt-5 max-w-lg font-inter text-base leading-relaxed text-deep-green/80 md:text-lg">
            Jeśli potrzebujesz konsultacji neurologicznej, skontaktuj się ze
            mną, aby uzyskać informację na temat dostępnych terminów wizyt.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PopupButton
              popup="appointment"
              className="inline-flex h-10 min-w-40 items-center justify-center gap-2 rounded-full bg-sage px-4 font-inter text-sm font-medium text-white transition-colors hover:bg-deep-green"
            >
              <LucideIcon icon={CalendarDays} className="h-5 w-5" />
              Umów wizytę
            </PopupButton>
          </div>
        </div>

        <div className="relative z-10 rounded-3xl border border-pale-sage bg-white p-6 text-deep-green shadow-[0_16px_50px_rgba(38,54,51,0.08)] md:p-8 lg:p-10">
          <p className="font-inter text-xs font-semibold uppercase tracking-[0.18em] text-sage">
            Dane kontaktowe
          </p>
          <address className="mt-6 space-y-6 font-inter text-sm not-italic md:text-base">
            <a
              href="tel:+48667390831"
              className="group flex items-center gap-4 transition-colors hover:text-sage"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-sage transition-colors group-hover:bg-pale-sage">
                <LucideIcon icon={Phone} className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-xs text-sage">Telefon komórkowy</span>
                <span className="mt-1 block font-semibold text-deep-green">667 390 831</span>
              </span>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=ul.+Pi%C5%82sudskiego+35%2C+58-500+Jelenia+G%C3%B3ra"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 transition-colors hover:text-sage"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-sage transition-colors group-hover:bg-pale-sage">
                <LucideIcon icon={MapPin} className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-xs text-sage">Adres gabinetu</span>
                <span className="mt-1 block font-semibold text-deep-green">
                  ul. Piłsudskiego 35
                  <br />
                  58-500 Jelenia Góra
                </span>
              </span>
            </a>
          </address>
        </div>
      </div>
      <Image
        src="/kwiat.png"
        alt=""
        aria-hidden="true"
        width={335}
        height={463}
        className="pointer-events-none absolute bottom-0 right-0 z-20 w-36 max-w-none object-contain opacity-80 sm:w-40 md:bottom-auto md:top-1/2 md:w-[335px] md:-translate-y-1/2 md:opacity-90"
      />
    </section>
  );
}
