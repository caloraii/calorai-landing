"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";

// Sprite-sheet animations: 16 frames per sheet, laid out 4 × 4.
// "small" sheets are used on phones (as in the original design); "hd" sheets
// are 2× sharper and replace the ~57 MB of GIFs the desktop layout used to load.
const ANIMATIONS = {
  Running: { slug: "running", frames: 169, frameMs: 20, sheets: 11, small: [336, 373], hd: [672, 746] },
  Capture: { slug: "capture", frames: 73, frameMs: 40, sheets: 5, small: [336, 373], hd: [672, 746] },
  Mixing: { slug: "mixing", frames: 77, frameMs: 40, sheets: 5, small: [336, 336], hd: [672, 672] },
} as const;

export type MascotName = keyof typeof ANIMATIONS;

const ASSETS = "/v2-assets";

export default function Mascot({
  name,
  alt,
  imgClassName,
  lazy = true,
}: {
  name: MascotName;
  alt: string;
  imgClassName?: string;
  lazy?: boolean;
}) {
  const pictureRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const picture = pictureRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!picture || !canvas || !img) return;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return; // keep the still image

    const data = ANIMATIONS[name];
    const hd = !matchMedia("(max-width: 760px)").matches;
    const [w, h] = hd ? data.hd : data.small;
    canvas.width = w;
    canvas.height = h;
    const context = canvas.getContext("2d");
    if (!context) return;

    const sheets = new Map<number, Promise<HTMLImageElement>>();
    const load = (index: number) => {
      if (!sheets.has(index)) {
        sheets.set(
          index,
          new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = `${ASSETS}/${data.slug}${hd ? "-hd" : ""}-${index}.webp`;
          }),
        );
      }
      return sheets.get(index)!;
    };

    let frame = 0;
    let timer = 0;
    let visible = false;
    let generation = 0;
    let failed = false;

    const stop = () => {
      canvas.style.display = "none";
      picture.classList.remove("playing");
    };

    const update = () => {
      const token = ++generation;
      window.clearTimeout(timer);
      if (failed || !visible || document.hidden) return;

      const draw = async () => {
        const index = Math.floor(frame / 16);
        try {
          const image = await load(index);
          if (token !== generation) return;
          context.clearRect(0, 0, w, h);
          context.drawImage(image, (frame % 4) * w, Math.floor((frame % 16) / 4) * h, w, h, 0, 0, w, h);
          canvas.style.display = "block";
          picture.classList.add("playing");
          if (frame % 16 === 0) load((index + 1) % data.sheets).catch(() => {});
          frame = (frame + 1) % data.frames;
          timer = window.setTimeout(draw, Math.max(10, data.frameMs));
        } catch {
          // Sprite sheets failed: fall back to the lightweight animated WebP.
          failed = true;
          stop();
          img.src = `${ASSETS}/${data.slug}-loop.webp`;
        }
      };
      draw();
    };

    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      update();
    });
    observer.observe(picture.parentElement ?? picture);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pageshow", update);

    return () => {
      generation++;
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pageshow", update);
      stop();
    };
  }, [name]);

  return (
    <>
      <picture className="mascot" data-name={name} ref={pictureRef}>
        <img
          ref={imgRef}
          className={imgClassName}
          src={`${ASSETS}/${name}.webp`}
          alt={alt}
          loading={lazy ? "lazy" : "eager"}
          fetchPriority={lazy ? undefined : "high"}
        />
      </picture>
      <canvas ref={canvasRef} aria-hidden="true" style={{ display: "none" }} />
    </>
  );
}
