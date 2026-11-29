import Image from "next/image";
import Link from "next/link";
import { CalendarDays, CircleDollarSign, FileText, MapPin } from "lucide";
import { createElement } from "react";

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

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative aspect-[840/297] w-full overflow-hidden"
    >
      <Image
        src="/hero_image_desktop_v2.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 flex flex-col justify-start gap-8 px-32 pt-6 pb-6 text-deep-green md:gap-10 md:px-32 md:pt-8 md:pb-8 lg:px-32 lg:pt-24">
        <div>
          <h1
            id="hero-heading"
            className="max-w-2xl font-lora text-2xl leading-tight tracking-tight md:text-4xl lg:text-5xl"
          >
            Zadbaj o zdrowie
            <br />
            swojego układu nerwowego.
          </h1>
          <p className="mt-4 font-inter text-sm leading-snug md:mt-4 md:text-xl lg:text-2xl">
            Profesjonalna opieka neurologiczna
            <br />
            w przyjaznej atmosferze.
          </p>
        </div>

        <div className="flex items-center gap-2 font-inter text-xs md:gap-4 md:text-sm">
          <Link
            href="#kontakt"
            className="flex h-9 items-center gap-2 rounded-full bg-sage px-3 font-medium text-white transition-colors hover:bg-deep-green md:h-10 md:px-4"
          >
            <LucideIcon icon={CalendarDays} className="h-5 w-5 md:h-6 md:w-6" />
            <span>Umów wizytę</span>
          </Link>

          <Link
            href="#cennik"
            className="flex h-9 min-w-36 items-center gap-2 rounded-full bg-pale-sage px-3 font-medium text-sage transition-colors hover:bg-mint md:h-10 md:px-4"
          >
            <span className="relative flex h-5 w-5 items-center justify-center md:h-6 md:w-6">
              <LucideIcon
                icon={FileText}
                className="absolute inset-0 h-5 w-5 md:h-6 md:w-6"
              />
              <LucideIcon
                icon={CircleDollarSign}
                className="absolute -bottom-1 -right-1 h-3 w-3 bg-pale-sage md:h-3.5 md:w-3.5"
              />
            </span>
            <span>Cennik</span>
          </Link>

          <a
            href="https://maps.google.com/?q=Jelenia+G%C3%B3ra"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 px-1 font-medium text-sage transition-colors hover:text-deep-green md:gap-2 md:px-2"
          >
            <LucideIcon icon={MapPin} className="h-5 w-5 md:h-6 md:w-6" />
            <span>Jelenia Góra</span>
          </a>
        </div>
      </div>
    </section>
  );
}
