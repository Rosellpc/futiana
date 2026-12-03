"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ServiceList({ children }: { children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!list.current || !("IntersectionObserver" in window)) return;

    const cards = list.current.querySelectorAll<HTMLElement>(".service-card");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.2) continue;
        entry.target.removeAttribute("data-ribbon-pending");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2 });

    for (const card of cards) {
      card.setAttribute("data-ribbon-pending", "");
      observer.observe(card);
    }

    return () => {
      observer.disconnect();
      cards.forEach((card) => card.removeAttribute("data-ribbon-pending"));
    };
  }, []);

  return <div ref={list} className="mt-8 space-y-12 md:mt-12 md:space-y-16">{children}</div>;
}
