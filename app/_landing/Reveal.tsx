"use client";

import { useEffect } from "react";

// Fades section headings and "how it works" steps in as they scroll into view.
export default function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 },
    );
    document.querySelectorAll(".cv2 h2, .cv2 .steps article").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
