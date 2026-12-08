"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CoveredEvent } from "./data";

/**
 * A short silent clip that loops while it is on screen and pauses when it
 * scrolls away. With reduced motion it waits for the visitor to press play.
 */
export function WorkClip({
  video,
  poster,
  label,
  caption,
}: {
  video: string;
  poster: string;
  label: string;
  caption: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const fig = frame.current;
    if (!el || !fig) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      // Deferred so the state change happens outside the effect body.
      queueMicrotask(() => setReduced(true));
      return;
    }
    // Hide the clip until it scrolls into view, then pop it in.
    fig.dataset.armed = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          fig.dataset.shown = "";
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={frame} className="work-clip">
      <div className="work-clip-frame">
        <video
          ref={ref}
          src={video}
          poster={poster}
          aria-label={label}
          muted
          loop
          playsInline
          preload="metadata"
          controls={reduced}
          disablePictureInPicture
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Only one event video plays at a time.
let playing: HTMLVideoElement | null = null;

/**
 * An event polaroid that shows a still until tapped, then loads and plays the
 * video with sound and controls. Nothing downloads until the tap.
 */
export function EventReel({ event }: { event: CoveredEvent }) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!started) return;
    ref.current?.play().catch(() => {});
  }, [started]);

  function onPlay() {
    const el = ref.current;
    if (playing && playing !== el) playing.pause();
    playing = el;
  }

  return (
    <li className="polaroid polaroid-reel">
      <div className="polaroid-frame">
        {started ? (
          <video
            ref={ref}
            src={event.video}
            poster={event.poster}
            controls
            playsInline
            preload="auto"
            onPlay={onPlay}
            className="polaroid-video"
          />
        ) : (
          <button
            type="button"
            className="reel-start"
            onClick={() => setStarted(true)}
            aria-label={`Play ${event.title} video, ${event.length}`}
          >
            <Image
              src={event.poster}
              alt=""
              fill
              sizes="(max-width: 700px) 80vw, 260px"
              className="polaroid-photo"
            />
            <span className="reel-play" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="21" fill="var(--cherry)" stroke="var(--plum)" strokeWidth="3" />
                <path d="M19.5 15.5 L33 24 L19.5 32.5 Z" fill="#fff" stroke="var(--plum)" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M11 17 C12.5 13.5 15.5 10.8 19 9.8" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
              </svg>
            </span>
            <span className="reel-length">{event.length}</span>
          </button>
        )}
      </div>
      <p className="polaroid-caption">{event.title}</p>
    </li>
  );
}
