"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CoveredEvent } from "./data";

/** A hand-drawn speaker: sound waves when on, a little cross when muted. */
function SoundMark({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="sound-mark">
      <path
        d="M5 12.5 H10 L17 6.5 V25.5 L10 19.5 H5 Z"
        fill="var(--highlight)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {muted ? (
        <path d="M21.5 12.5 L28 19 M28 12.5 L21.5 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M21 12 C23 14 23 18 21 20" />
          <path d="M24.5 8.5 C28.5 12.5 28.5 19.5 24.5 23.5" />
        </g>
      )}
    </svg>
  );
}

/**
 * A short clip that loops while it is on screen and pauses when it scrolls
 * away. Browsers only autoplay muted video, so it starts silent with a
 * button to turn the sound on. With reduced motion it waits for the visitor
 * to press play and uses the native controls instead.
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
  const [muted, setMuted] = useState(true);

  function toggleSound() {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) el.play().catch(() => {});
  }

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
        {!reduced && (
          <button
            type="button"
            className="sound-toggle"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label="Sound"
          >
            <SoundMark muted={muted} />
            <span aria-hidden="true">{muted ? "Tap for sound" : "Mute"}</span>
          </button>
        )}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Only one event video plays at a time.
let playing: HTMLVideoElement | null = null;

export function claimPlayback(el: HTMLVideoElement | null) {
  if (playing && playing !== el) playing.pause();
  playing = el;
}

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
            onPlay={() => claimPlayback(ref.current)}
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
                <circle cx="24" cy="24" r="21" fill="var(--accent)" stroke="var(--ink)" strokeWidth="3" />
                <path d="M19.5 15.5 L33 24 L19.5 32.5 Z" fill="#fff" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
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
