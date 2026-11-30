"use client";

import { useEffect, useRef, useState } from "react";
import { signs } from "@/lib/signs";
import s from "./pencil-sign.module.css";

/** Wait for the pencil sign above the title to finish (its stroke, then lifting away). */
const DELAY = 2900;
const WRITE = 1400;
const AWAY = 700;
const RISE = 20;
/** The line's height in px; the pencil reaches up out of it. */
const H = 12;
/** The same ink weight as the pencil signs (9 units of a 924-wide sign drawn 320px wide). */
const STROKE = 3.1;

/** The pencil from the signs, its tip moved to 0,0 and drawn at the signs' size. */
const pen = signs.manifest.pen.replace(
  /^<g transform="[^"]*">/,
  '<g transform="scale(.21) translate(-118 -540)">',
);

/** Nearly straight, with the faintest wiggle: a few shallow, uneven waves across the width. */
const path = (w: number) => {
  const y = H / 2;
  const x = (f: number) => (3 + (w - 6) * f).toFixed(1);
  return (
    `M${x(0)} ${y}` +
    `C${x(0.08)} ${y - 2.2} ${x(0.17)} ${y - 2.4} ${x(0.26)} ${y - 0.4}` +
    `S${x(0.42)} ${y + 2.6} ${x(0.52)} ${y + 0.6}` +
    `S${x(0.68)} ${y - 2} ${x(0.79)} ${y - 0.2}` +
    `S${x(0.93)} ${y + 1.8} ${x(1)} ${y + 0.4}`
  );
};

/**
 * A hand-drawn horizontal rule in the same ink as the pencil signs. Once the
 * sign above the title is done, the pencil draws it in from the left, then
 * lifts away. Fully drawn without JavaScript or for reduced motion.
 */
export function DrawnRule() {
  const svg = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(1000);

  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry!.contentRect.width)));
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const root = svg.current;
    const line = root?.querySelector<SVGPathElement>("path");
    const tip = root?.querySelector<SVGGElement>("[data-pen]");
    if (!root || !line || !tip) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (root.dataset.drawn) return; // drawn once; a resize only reshapes it
    // the letter below shows at once if the reader scrolls, or the page opens scrolled down
    const written = () => {
      root.dataset.written = "";
    };
    if (window.scrollY > 0) written();
    window.addEventListener("scroll", written, { once: true, passive: true });
    // the line is reshaped once its width is measured, so its length is read each frame
    const hide = () => {
      const len = line.getTotalLength();
      line.style.strokeDasharray = `${len}`;
      line.style.strokeDashoffset = `${len}`;
    };
    hide();
    const ease = (k: number) => (1 - Math.cos(Math.PI * k)) / 2;
    const place = (x: number, y: number, o: number) => {
      tip.setAttribute("transform", `translate(${x} ${y})`);
      tip.style.opacity = `${o}`;
    };
    let start: number | undefined;
    let raf = 0;
    const frame = (now: number) => {
      start ??= now;
      const t = now - start - DELAY;
      if (t < 0) {
        hide();
        raf = requestAnimationFrame(frame);
        return;
      }
      const len = line.getTotalLength();
      line.style.strokeDasharray = `${len}`;
      if (t < WRITE) {
        const d = ease(t / WRITE) * len;
        const p = line.getPointAtLength(d);
        line.style.strokeDashoffset = `${len - d}`;
        place(p.x, p.y, 1);
      } else {
        line.style.strokeDashoffset = "0";
        root.dataset.written = "";
        const end = line.getPointAtLength(len);
        const e = ease(Math.min(1, (t - WRITE) / AWAY));
        place(end.x + RISE * e, end.y - RISE * e, 1 - e);
        if (e === 1) {
          root.dataset.drawn = "";
          return;
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", written);
      line.style.strokeDasharray = "";
      line.style.strokeDashoffset = "";
      tip.style.opacity = "0";
    };
  }, []);

  return (
    <svg
      ref={svg}
      className="my-2xl block h-sm w-full overflow-visible text-text md:my-4xl"
      viewBox={`0 0 ${width} ${H}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={path(width)} fill="none" stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" />
      {/* the pencil's own artwork, from lib/signs.ts (trusted, generated from the original site) */}
      <g data-pen className={s.pen} dangerouslySetInnerHTML={{ __html: pen }} />
    </svg>
  );
}
