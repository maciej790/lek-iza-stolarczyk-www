"use client";

import { ChevronLeft, ChevronRight, CircleUserRound, Star } from "lucide";
import { createElement, useCallback, useEffect, useRef, useState } from "react";


const opinions = [
  {
    id: 1,
    quote: "Nie mogłam uwierzyć że istnieją tak rzetelni, wnikliwi neurolodzy w Jeleniej Górze. Po 3 latach wizyt , wykonania wszystkich badań, kilku pobytach na oddziałach szpitalnych- bez diagnozy !Jedna wizyta u pani Izy Stolarczyk i otrzymałam diagnozę, leki i od miesiąca żyję bez bólu głowy, kłaniam się nisko, dziękuję i polecam najlepszego neurologa w Jeleniej Górze !!!",
    author: "Opinia pacjenta",
  },
  {
    id: 2,
    quote: "Nie mogłam uwierzyć że istnieją tak rzetelni, wnikliwi neurolodzy w Jeleniej Górze. Po 3 latach wizyt , wykonania wszystkich badań, kilku pobytach na oddziałach szpitalnych- bez diagnozy !Jedna wizyta u pani Izy Stolarczyk i otrzymałam diagnozę, leki i od miesiąca żyję bez bólu głowy, kłaniam się nisko, dziękuję i polecam najlepszego neurologa w Jeleniej Górze !!!",
    author: "Opinia pacjenta",
  },
  {
    id: 3,
    quote: "Nie mogłam uwierzyć że istnieją tak rzetelni, wnikliwi neurolodzy w Jeleniej Górze. Po 3 latach wizyt , wykonania wszystkich badań, kilku pobytach na oddziałach szpitalnych- bez diagnozy !Jedna wizyta u pani Izy Stolarczyk i otrzymałam diagnozę, leki i od miesiąca żyję bez bólu głowy, kłaniam się nisko, dziękuję i polecam najlepszego neurologa w Jeleniej Górze !!!",
    author: "Opinia pacjenta",
  },
  {
    id: 4,
    quote: "Nie mogłam uwierzyć że istnieją tak rzetelni, wnikliwi neurolodzy w Jeleniej Górze. Po 3 latach wizyt , wykonania wszystkich badań, kilku pobytach na oddziałach szpitalnych- bez diagnozy !Jedna wizyta u pani Izy Stolarczyk i otrzymałam diagnozę, leki i od miesiąca żyję bez bólu głowy, kłaniam się nisko, dziękuję i polecam najlepszego neurologa w Jeleniej Górze !!!",
    author: "Opinia pacjenta",
  },
  {
    id: 5,
    quote: "Nie mogłam uwierzyć że istnieją tak rzetelni, wnikliwi neurolodzy w Jeleniej Górze. Po 3 latach wizyt , wykonania wszystkich badań, kilku pobytach na oddziałach szpitalnych- bez diagnozy !Jedna wizyta u pani Izy Stolarczyk i otrzymałam diagnozę, leki i od miesiąca żyję bez bólu głowy, kłaniam się nisko, dziękuję i polecam najlepszego neurologa w Jeleniej Górze !!!",
    author: "Opinia pacjenta",
  },
  {
    id: 6,
    quote: "Nie mogłam uwierzyć że istnieją tak rzetelni, wnikliwi neurolodzy w Jeleniej Górze. Po 3 latach wizyt , wykonania wszystkich badań, kilku pobytach na oddziałach szpitalnych- bez diagnozy !Jedna wizyta u pani Izy Stolarczyk i otrzymałam diagnozę, leki i od miesiąca żyję bez bólu głowy, kłaniam się nisko, dziękuję i polecam najlepszego neurologa w Jeleniej Górze !!!",
    author: "Opinia pacjenta",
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
      strokeWidth="2"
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

export default function PatientOpinions() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const carousel = carouselRef.current;
    const slides = carousel?.querySelectorAll<HTMLElement>("[data-opinion]");
    const centerIndex = Math.floor(opinions.length / 2);
    const centerSlide = slides?.[centerIndex];
    if (!carousel || !centerSlide) return;

    const carouselBox = carousel.getBoundingClientRect();
    const slideBox = centerSlide.getBoundingClientRect();
    carousel.scrollLeft +=
      slideBox.left -
      carouselBox.left -
      (carousel.clientWidth - centerSlide.clientWidth) / 2;
    setActiveIndex(centerIndex);
  }, []);

  useEffect(
    () => () => {
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
      }
    },
    [],
  );

  const scrollToOpinion = useCallback((index: number) => {
    const carousel = carouselRef.current;
    const slides = carousel?.querySelectorAll<HTMLElement>("[data-opinion]");
    const slide = slides?.[index];
    if (!carousel || !slide) return;

    const carouselBox = carousel.getBoundingClientRect();
    const slideBox = slide.getBoundingClientRect();
    const left =
      carousel.scrollLeft +
      slideBox.left -
      carouselBox.left -
      (carousel.clientWidth - slide.clientWidth) / 2;

    carousel.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (
      isFocused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      scrollToOpinion((activeIndex + 1) % opinions.length);
    }, 7000);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isFocused, scrollToOpinion]);

  function handleScroll() {
    if (scrollFrameRef.current !== null) {
      cancelAnimationFrame(scrollFrameRef.current);
    }

    scrollFrameRef.current = requestAnimationFrame(() => {
      const carousel = carouselRef.current;
      const slides = carousel?.querySelectorAll<HTMLElement>("[data-opinion]");
      if (!carousel || !slides?.length) return;

      const carouselCenter =
        carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      slides.forEach((slide, index) => {
        const slideCenter =
          slide.getBoundingClientRect().left + slide.clientWidth / 2;
        const distance = Math.abs(carouselCenter - slideCenter);
        if (distance < closestDistance) {
          closestIndex = index;
          closestDistance = distance;
        }
      });

      setActiveIndex((currentIndex) =>
        currentIndex === closestIndex ? currentIndex : closestIndex,
      );
    });
  }

  return (
    <section
      id="opinie"
      aria-labelledby="opinions-heading"
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      className="relative isolate overflow-hidden bg-white text-deep-green"
    >
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16 lg:py-20">
        <header className="text-center">
          <p className="mx-auto inline-flex rounded-full border border-sage/25 bg-white/70 px-3 py-1 font-inter text-xs font-medium uppercase tracking-[0.2em] text-sage md:text-sm">
            Opinie pacjentów
          </p>
          <h2
            id="opinions-heading"
            className="mt-3 font-lora text-2xl leading-tight md:text-3xl"
          >
            Co mówią moi Pacjenci
          </h2>
        </header>

        <div className="opinion-track relative mt-8 md:mt-12">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            aria-label="Opinie pacjentów"
            className="opinion-carousel flex snap-x snap-mandatory gap-6 overflow-x-auto px-2 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {opinions.map((opinion) => (
              <article
                key={opinion.id}
                data-opinion
                className={`opinion-card shrink-0 snap-center rounded-2xl border border-pale-sage/80 bg-white p-5 transition-[opacity,transform,box-shadow] duration-500 md:p-6 ${
                  activeIndex === opinion.id - 1
                    ? "scale-[1.035] opacity-100 shadow-[0_8px_0_rgba(83,107,96,0.16),0_18px_35px_rgba(38,54,51,0.16),inset_0_1px_0_rgba(255,255,255,0.9)]"
                    : "scale-[0.96] opacity-65 shadow-[0_3px_8px_rgba(38,54,51,0.06)]"
                }`}
              >
                <div
                  className="flex gap-1 text-sage"
                  aria-label="5 na 5 gwiazdek"
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <LucideIcon
                      key={index}
                      icon={Star}
                      className="h-5 w-5 fill-current"
                    />
                  ))}
                </div>
                <blockquote className="mt-3 font-inter text-sm leading-snug text-charcoal md:text-base">
                  “{opinion.quote}”
                </blockquote>
                <div className="mt-4 flex items-center gap-2 font-inter text-xs font-semibold tracking-[0.16em] text-deep-green md:text-sm">
                  <LucideIcon
                    icon={CircleUserRound}
                    className="h-7 w-7 text-sage"
                  />
                  <span>{opinion.author}</span>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Poprzednia opinia"
            onClick={() =>
              scrollToOpinion(
                (activeIndex - 1 + opinions.length) % opinions.length,
              )
            }
            className="absolute left-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sage shadow-sm transition-colors hover:bg-pale-sage md:left-[calc((100%-var(--opinion-card-width))/2-3.5rem)] md:h-12 md:w-12"
          >
            <LucideIcon icon={ChevronLeft} className="h-6 w-6 md:h-7 md:w-7" />
          </button>
          <button
            type="button"
            aria-label="Następna opinia"
            onClick={() =>
              scrollToOpinion((activeIndex + 1) % opinions.length)
            }
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sage shadow-sm transition-colors hover:bg-pale-sage md:right-[calc((100%-var(--opinion-card-width))/2-3.5rem)] md:h-12 md:w-12"
          >
            <LucideIcon icon={ChevronRight} className="h-6 w-6 md:h-7 md:w-7" />
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-3" aria-label="Wybierz opinię">
          {opinions.map((opinion, index) => (
            <button
              key={opinion.id}
              type="button"
              aria-label={`Pokaż opinię ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => scrollToOpinion(index)}
              className={`h-3 w-3 rounded-full transition-colors ${
                activeIndex === index ? "bg-sage" : "bg-warm-gray"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
