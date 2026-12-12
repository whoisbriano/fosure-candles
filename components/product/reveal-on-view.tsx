"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Setzt data-reveal="armed", solange der Inhalt noch unter dem sichtbaren
// Bereich liegt, und "shown", sobald er hineinscrollt. Die Bewegung selbst
// steht im CSS der Kinder (group-data-[reveal=armed]/…).
// Ohne JavaScript, bei reduzierter Bewegung oder wenn der Inhalt beim Laden
// schon zu sehen ist, bleibt alles unverändert sichtbar: Es wird nichts
// versteckt, was nicht sicher wieder erscheint.
export function RevealOnView({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.reveal = "armed";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.dataset.reveal = "shown";
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
