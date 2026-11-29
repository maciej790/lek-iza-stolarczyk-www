"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ScrollReveal({
  children,
  revealOnMount = false,
}: {
  children: ReactNode;
  revealOnMount?: boolean;
}) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!element || reduceMotion) return;

    element.classList.add("scroll-reveal");
    if (revealOnMount) {
      const revealTimer = window.setTimeout(
        () => element.classList.add("is-revealed"),
        120,
      );
      return () => {
        window.clearTimeout(revealTimer);
        element.classList.remove("scroll-reveal", "is-revealed");
      };
    }

    let frameId = 0;
    const revealIfVisible = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.92 && bounds.bottom > 0) {
          element.classList.add("is-revealed");
          observer?.disconnect();
          window.removeEventListener("scroll", revealIfVisible);
          window.removeEventListener("resize", revealIfVisible);
        }
      });
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              if (!entry.isIntersecting) return;
              element.classList.add("is-revealed");
              observer?.unobserve(entry.target);
              window.removeEventListener("scroll", revealIfVisible);
              window.removeEventListener("resize", revealIfVisible);
            },
            { threshold: 0 },
          )
        : null;

    observer?.observe(element);
    window.addEventListener("scroll", revealIfVisible, { passive: true });
    window.addEventListener("resize", revealIfVisible);
    revealIfVisible();

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", revealIfVisible);
      window.removeEventListener("resize", revealIfVisible);
      element.classList.remove("scroll-reveal", "is-revealed");
    };
  }, [revealOnMount]);

  return (
    <div ref={elementRef}>{children}</div>
  );
}
