import Image from "next/image";
import {
  Award,
  ClipboardList,
  HandHeart,
  HeartHandshake,
} from "lucide";
import { createElement } from "react";

const benefits = [
  { label: "Indywidualne podejście", icon: HandHeart },
  { label: "Dokładna diagnostyka", icon: ClipboardList },
  { label: "Przyjazna atmosfera", icon: HeartHandshake },
  { label: "Profesjonalizm", icon: Award },
];

type IconNode = (typeof benefits)[number]["icon"];

function LucideIcon({ icon }: { icon: IconNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10 md:h-12 md:w-12"
    >
      {icon.map(([tag, attrs], index) =>
        createElement(tag, { ...attrs, key: index }),
      )}
    </svg>
  );
}

export default function WhyMe() {
  return (
    <section
      id="dlaczego-ja"
      aria-labelledby="why-me-heading"
      className="relative isolate overflow-hidden bg-mint text-deep-green"
    >
      <Image
        src="/brain.png"
        alt=""
        aria-hidden="true"
        width={800}
        height={800}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-64 -translate-x-1/2 -translate-y-1/2 opacity-100 md:w-96 lg:w-[30rem]"
      />

      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16 lg:py-20">
        <header className="text-center">
          <p className="mx-auto inline-flex rounded-full border border-sage/25 bg-pale-sage/50 px-3 py-1 font-inter text-xs font-medium uppercase tracking-[0.2em] text-sage md:text-sm">
            Dlaczego warto?
          </p>
          <h2
            id="why-me-heading"
            className="mt-3 font-lora text-2xl leading-tight md:text-3xl"
          >
            Indywidualne podejście i troska o pacjenta
          </h2>
        </header>

        <ul className="mt-10 grid grid-cols-2 md:mt-16 md:grid-cols-4">
          {benefits.map(({ label, icon }, index) => (
            <li
              key={label}
              className={`flex flex-col items-center border-sage/30 px-3 py-5 text-center ${
                index % 2 === 1 ? "border-l" : ""
              } ${
                index > 1 ? "border-t" : ""
              } md:border-0 md:px-5 md:py-0 ${
                index > 0 ? "md:border-l-2 md:border-sage/40" : ""
              }`}
            >
              <span className="flex h-12 items-center justify-center md:h-14">
                <LucideIcon icon={icon} />
              </span>
              <span className="mt-4 flex min-h-12 max-w-36 items-end justify-center font-inter text-sm leading-snug md:mt-5 md:min-h-12 md:text-base">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
