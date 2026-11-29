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
    <footer className="mt-auto bg-deep-green text-white">
      <div className="w-full px-32 py-8 md:py-9">
        <div className="grid gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-lora text-xl leading-tight text-sand md:text-2xl">
              Lek. Izabela Stolarczyk
            </p>
            <p className="mt-1.5 font-inter text-xs uppercase tracking-[0.18em] text-white">
              Gabinet neurologiczny
            </p>
            <p className="mt-4 font-inter text-xs text-white md:text-sm">
              Indywidualne podejście i profesjonalna opieka neurologiczna.
            </p>
          </div>

          <div className="md:min-w-36">
            <h2 className="font-lora text-xl leading-tight text-sand md:text-2xl">
              Kontakt
            </h2>
            <div className="mt-3 space-y-2 font-inter text-xs text-white md:text-sm">
              <a
                href="tel:+48123456789"
                className="flex items-center gap-2 transition-colors hover:text-sand"
              >
                <LucideIcon icon={Phone} />
                <span>+48 123 456 789</span>
              </a>
              <a
                href="https://maps.google.com/?q=Jelenia+G%C3%B3ra"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 transition-colors hover:text-sand"
              >
                <LucideIcon icon={MapPin} />
                <span>
                  Jelenia Góra
                  <br />
                  ul. Nazwa ulicy, numer
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-7 border-t border-white/10 pt-4 md:mt-8">
          <p className="font-inter text-xs text-white/60">
            © 2026 Izabela Stolarczyk. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}
