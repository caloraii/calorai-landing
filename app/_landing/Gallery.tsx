"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";

const SCREENS = [
  { src: "IMG_9784.webp", label: "Daily overview" },
  { src: "IMG_9781.webp", label: "Food scanner" },
  { src: "IMG_9780.webp", label: "Scan results" },
  { src: "IMG_9783.webp", label: "AI meal planner" },
  { src: "IMG_9782.webp", label: "Food diary" },
  { src: "IMG_9786.webp", label: "Exercise log" },
  { src: "IMG_9787.webp", label: "Challenges & badges" },
];

export default function Gallery() {
  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateGallery = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft < 2);
    setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    updateGallery();
    rail.addEventListener("scroll", updateGallery, { passive: true });
    window.addEventListener("resize", updateGallery);
    return () => {
      rail.removeEventListener("scroll", updateGallery);
      window.removeEventListener("resize", updateGallery);
    };
  }, [updateGallery]);

  const moveGallery = (direction: number) => {
    const rail = railRef.current;
    if (!rail || rail.children.length < 2) return;
    const first = rail.children[0] as HTMLElement;
    const second = rail.children[1] as HTMLElement;
    const step = second.offsetLeft - first.offsetLeft;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * step, behavior: reduce ? "instant" : "smooth" });
  };

  return (
    <section id="screens" className="screens">
      <div className="screenhead">
        <div>
          <div className="eyebrow">APP SCREENS</div>
          <h2>
            Inside <em>Calor AI.</em>
          </h2>
        </div>
        <div className="controls">
          <button type="button" aria-label="Previous screenshot" disabled={atStart} onClick={() => moveGallery(-1)}>
            ←
          </button>
          <button type="button" aria-label="Next screenshot" disabled={atEnd} onClick={() => moveGallery(1)}>
            →
          </button>
        </div>
      </div>
      <div className="rail" ref={railRef} tabIndex={0} role="region" aria-label="App screenshots">
        {SCREENS.map((screen) => (
          <figure key={screen.src}>
            <img
              loading="lazy"
              src={`/v2-assets/${screen.src}`}
              width={598}
              height={1300}
              alt={`Calor AI ${screen.label.toLowerCase()} screen`}
            />
            <figcaption>{screen.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
