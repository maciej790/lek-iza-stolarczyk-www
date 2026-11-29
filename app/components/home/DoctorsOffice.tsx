
"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide";
import { createElement, useEffect, useState } from "react";
import PopupButton from "../ui/PopupButton";

const officePhotos = [
  {
    id: "emg",
    src: "/0kFAn0GbIrtb31j7tgDCZ9ASv8qojji-pzGN93iQ25M8aNOhlUY6zoiAD2guu7G9qeo03iGHOAu8W2LuS4ahdZc1wamGZQWCbgoX8ixxm1DBDIo-HQ_ERInKXUsJCqlJTNpsnlb_M-YOfZ10Gfxlqld3tXB5WRTmSiKMpcVXsZirumhOIT_ZLyO7dOi19q4k.jpg",
    alt: "Aparatura do badań elektrofizjologicznych",
  },
  {
    id: "examination",
    src: "/KUlLC3Wkv-hKKV7kpTW3leC0DxxgGFLFrFGBLsfeoYXOfPeEpq6jkwg72cYYBdgAFQjOMlQvlLLSUhJFG538sPCA3a6gvkwW660p2R4rQ7SD9kq0gbEADPo-5Giw8fsx4Lbn5nL0SgwGI7QBj182NsOat5qU1AyEQOug-ZKb-Dc-ymJ8Ckz0YEFUp8ytnlDK.jpg",
    alt: "Przebieg badania elektrofizjologicznego",
  },
  {
    id: "office",
    src: "/office.png",
    alt: "Wnętrze gabinetu neurologicznego",
  },
];

type IconNode = typeof ChevronLeft;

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

export default function DoctorsOffice() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePhotoIndex((current) => (current + 1) % officePhotos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
      <section
          id="gabinet"
          aria-labelledby="office-heading"
          className="bg-white text-deep-green"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-6 py-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-8 md:px-10 md:py-16 lg:gap-10 lg:py-20">
          <div
              aria-roledescription="karuzela"
              aria-label="Zdjęcia gabinetu"
              className="w-full"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <div
                  className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
                  style={{ transform: `translateX(-${activePhotoIndex * 100}%)` }}
              >
                {officePhotos.map((photo, index) => (
                    <div
                        key={photo.id}
                        role="group"
                        aria-roledescription="slajd"
                        aria-label={`${index + 1} z ${officePhotos.length}: ${photo.alt}`}
                        aria-hidden={activePhotoIndex !== index}
                        className="relative aspect-[1.2/1] w-full shrink-0 overflow-hidden rounded-2xl"
                    >
                      <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          priority={index === 0}
                          sizes="(min-width: 768px) 40vw, 90vw"
                          className="object-cover"
                      />
                    </div>
                ))}
              </div>

              <button
                  type="button"
                  aria-label="Poprzednie zdjęcie"
                  onClick={() =>
                      setActivePhotoIndex(
                          (index) => (index - 1 + officePhotos.length) % officePhotos.length,
                      )
                  }
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-deep-green shadow transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage md:left-4 md:h-12 md:w-12"
              >
                <LucideIcon icon={ChevronLeft} className="h-6 w-6" />
              </button>

              <button
                  type="button"
                  aria-label="Następne zdjęcie"
                  onClick={() =>
                      setActivePhotoIndex((index) => (index + 1) % officePhotos.length)
                  }
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-deep-green shadow transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage md:right-4 md:h-12 md:w-12"
              >
                <LucideIcon icon={ChevronRight} className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-4 flex justify-center gap-2">
              {officePhotos.map((photo, index) => (
                  <button
                      key={photo.id}
                      type="button"
                      aria-label={`Pokaż zdjęcie ${index + 1}`}
                      aria-current={activePhotoIndex === index}
                      onClick={() => setActivePhotoIndex(index)}
                      className={`h-2.5 rounded-full transition-all ${
                          activePhotoIndex === index
                              ? "w-7 bg-sage"
                              : "w-2.5 bg-pale-sage hover:bg-sage/60"
                      }`}
                  />
              ))}
            </div>
          </div>

          <div>
            <p className="inline-flex rounded-full border border-sage/25 bg-pale-sage/50 px-3 py-1 font-inter text-xs font-medium uppercase tracking-[0.2em] text-sage md:text-sm">
              Gabinet
            </p>

            <h2
                id="office-heading"
                className="mt-2 font-lora text-2xl leading-tight md:text-3xl"
            >
              Gabinet w Jeleniej Górze
            </h2>

            <div className="mt-4 space-y-4 text-justify font-inter text-sm leading-relaxed md:text-base">
              <p>
                W gabinecie w Jeleniej Górze wykonuję specjalistyczne badania
                elektrofizjologiczne EMG i ENG, które pozwalają ocenić
                funkcjonowanie nerwów obwodowych oraz mięśni.
              </p>

              <p>
                Badanie ENG służy do oceny przewodnictwa impulsów nerwowych,
                natomiast EMG umożliwia analizę aktywności elektrycznej mięśni.
                Diagnostyka ta znajduje zastosowanie m.in. w przypadku
                drętwienia, mrowienia, osłabienia siły mięśniowej oraz podejrzenia
                uszkodzenia lub ucisku nerwów.
              </p>

              <p>
                Istotnym elementem diagnostyki jest nie tylko sam wynik badania,
                ale również jego interpretacja w odniesieniu do zgłaszanych
                dolegliwości i obrazu klinicznego. Dlatego każde badanie traktuję
                indywidualnie, dbając o spokojną atmosferę, dokładność oraz
                zrozumiałe omówienie uzyskanych wyników i dalszych zaleceń.
              </p>
            </div>

            <PopupButton
                popup="appointment"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-sage px-4 py-2 font-inter text-sm text-sage transition-colors hover:bg-sage hover:text-white md:mt-6 md:text-base"
            >
              Dowiedz się więcej
              <span aria-hidden="true">›</span>
            </PopupButton>
          </div>
        </div>
      </section>
  );
}
