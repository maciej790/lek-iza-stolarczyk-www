import Image from "next/image";
import {
  CalendarDays,
  CircleDollarSign,
  FileText,
  MapPin,
} from "lucide";
import { createElement } from "react";
import PopupButton from "../ui/PopupButton";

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
      className="relative aspect-[4/2.5] min-h-[300px] w-full overflow-hidden sm:min-h-[330px] md:aspect-[840/297] md:min-h-0"
    >
      <Image
        src="/hero_image_desktop_v2.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-center md:block"
      />

      <Image
        src="/91e25de2-3c54-4f95-b53a-ff86490e86a8.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover md:hidden"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent md:hidden"
      />

      <div className="absolute inset-x-0 top-[46%] flex -translate-y-1/2 flex-col justify-center gap-6 px-5 py-8 text-deep-green sm:px-8 md:inset-y-0 md:top-0 md:translate-y-0 md:gap-10 md:px-12 md:py-8 lg:px-32">
        <div>
          <h1
            id="hero-heading"
            className="max-w-2xl font-lora text-3xl leading-tight tracking-tight sm:text-4xl md:text-4xl lg:text-5xl"
          >
            Zadbaj o zdrowie
            <br />
            swojego układu nerwowego.
          </h1>
          <p className="mt-3 font-inter text-base leading-snug sm:text-lg md:mt-4 md:text-xl lg:text-2xl">
            Profesjonalna opieka neurologiczna
            <br />
            w przyjaznej atmosferze.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-inter text-xs sm:gap-3 md:gap-4 md:text-sm">
          <PopupButton
            popup="appointment"
            className="flex h-10 items-center gap-2 rounded-full bg-sage px-3 font-medium text-white shadow-sm transition-colors hover:bg-deep-green sm:px-4 md:h-10"
          >
            <LucideIcon icon={CalendarDays} className="h-5 w-5 md:h-6 md:w-6" />
            <span>Umów wizytę</span>
          </PopupButton>

          <PopupButton
            popup="price"
            className="flex h-10 min-w-32 items-center gap-2 rounded-full bg-pale-sage px-3 font-medium text-sage shadow-sm transition-colors hover:bg-mint sm:px-4 md:min-w-36"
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
          </PopupButton>

          <span className="flex items-center gap-1 px-1 pt-1 font-medium text-sage md:gap-2 md:px-2">
            <LucideIcon icon={MapPin} className="h-5 w-5 md:h-6 md:w-6" />
            <span>Jelenia Góra</span>
          </span>
        </div>
      </div>

    </section>
  );
}
