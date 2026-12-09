"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Heart, Sparkle, Squiggle } from "./doodles";

/** A card whose doodle plays a little animation on hover (mouse) or tap. */
export function CraftCard({
  style,
  children,
}: {
  style: React.CSSProperties;
  children: React.ReactNode;
}) {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function play() {
    if (playing) return;
    setPlaying(true);
    timer.current = setTimeout(() => setPlaying(false), 1100);
  }

  return (
    <li
      className={playing ? "craft is-playing" : "craft"}
      style={style}
      onPointerEnter={(e) => e.pointerType === "mouse" && play()}
      onClick={play}
    >
      {children}
    </li>
  );
}

const sparkAngles = [-90, -30, 30, 90, 150, 210];

/** A price sticker that wobbles and throws off sparkles when hovered or tapped. */
export function PriceSticker({
  price,
  priceTo,
  tier,
}: {
  price: string;
  priceTo?: string;
  tier?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function play() {
    if (playing) return;
    setPlaying(true);
    timer.current = setTimeout(() => setPlaying(false), 800);
  }

  return (
    <div
      className={playing ? "price is-wobbling" : "price"}
      onPointerEnter={(e) => e.pointerType === "mouse" && play()}
      onClick={play}
    >
      <span className="price-amount">{price}</span>
      {priceTo && <span className="price-to">to {priceTo}</span>}
      {tier && <span className="price-tier">{tier}</span>}
      {playing &&
        sparkAngles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <span
              key={deg}
              className="price-spark"
              aria-hidden="true"
              style={
                {
                  "--dx": `${Math.cos(rad) * 70}px`,
                  "--dy": `${Math.sin(rad) * 70}px`,
                } as React.CSSProperties
              }
            >
              <Sparkle />
            </span>
          );
        })}
    </div>
  );
}

type Bit = { id: number; x: number; y: number; dx: number; dy: number; rot: number; heart: boolean; size: number };

/**
 * Listens for presses on any element marked data-burst and sprays hearts and
 * sparkles from the press point. Mount once per page.
 */
export function HeartBurst() {
  const [bits, setBits] = useState<Bit[]>([]);
  const next = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    function onPress(e: PointerEvent) {
      if (reduce.matches) return;
      const target = e.target instanceof Element ? e.target.closest("[data-burst]") : null;
      if (!target) return;

      const fresh: Bit[] = Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 50 + Math.random() * 60;
        return {
          id: next.current++,
          x: e.clientX,
          y: e.clientY,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 30,
          rot: Math.random() * 120 - 60,
          heart: i % 3 !== 0,
          size: 14 + Math.random() * 12,
        };
      });
      const ids = new Set(fresh.map((b) => b.id));
      setBits((prev) => [...prev, ...fresh]);
      setTimeout(() => setBits((prev) => prev.filter((b) => !ids.has(b.id))), 900);
    }

    document.addEventListener("pointerdown", onPress);
    return () => document.removeEventListener("pointerdown", onPress);
  }, []);

  return (
    <div className="bursts" aria-hidden="true">
      {bits.map((b) => (
        <span
          key={b.id}
          className="burst-bit"
          style={
            {
              left: b.x,
              top: b.y,
              width: b.size,
              "--dx": `${b.dx}px`,
              "--dy": `${b.dy}px`,
              "--rot": `${b.rot}deg`,
            } as React.CSSProperties
          }
        >
          {b.heart ? <Heart /> : <Sparkle />}
        </span>
      ))}
    </div>
  );
}

/**
 * A heading underline that draws itself, like a pen stroke, the first time it
 * scrolls into view. Without JavaScript, or with reduced motion, it is simply shown.
 */
export function DrawnSquiggle() {
  const wrap = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.armed = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.drawn = "";
          observer.disconnect();
        }
      },
      { threshold: 1, rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={wrap} className="squiggle-wrap">
      <Squiggle className="title-squiggle" />
    </span>
  );
}

/**
 * Her photo as an instant photo. Tapping flips it over to a handwritten-style
 * note on the back; tapping again flips it back.
 */
export function FlipPhoto({
  src,
  alt,
  message,
  signature,
}: {
  src: string;
  alt: string;
  message: string;
  signature: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={flipped ? "flip is-flipped" : "flip"}
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
    >
      <span className="flip-inner">
        <span className="flip-face flip-front" aria-hidden={flipped}>
          <span className="flip-photo">
            <Image src={src} alt={alt} fill sizes="240px" className="flip-img" />
          </span>
          <span className="flip-caption">Tap to flip</span>
        </span>
        <span className="flip-face flip-back" aria-hidden={!flipped}>
          <Heart className="flip-heart" />
          <span className="flip-note">{message}</span>
          <span className="flip-sign">{signature}</span>
        </span>
      </span>
    </button>
  );
}
