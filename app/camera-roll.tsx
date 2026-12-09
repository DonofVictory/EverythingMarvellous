"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brand, whatsappLink, type CoveredEvent } from "./data";
import { claimPlayback } from "./media";

/**
 * The events on small screens: her phone, open on its camera roll. The
 * thumbnails fill the screen two by two and scroll up a row at a time.
 * Tapping one opens a full-screen reel at that video; slide up for the next.
 */
export function CameraRoll({ events }: { events: CoveredEvent[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = useRef<number | null>(null);

  // Back on the roll, return focus to the thumbnail that was opened.
  useEffect(() => {
    if (open !== null) last.current = open;
    else if (last.current !== null) thumbs.current[last.current]?.focus();
  }, [open]);

  // An odd count leaves a gap in the grid; fill it with an invitation.
  const fillGap = events.length % 2 === 1;

  return (
    <div className="roll-phone">
      <div className="roll-notch" aria-hidden="true" />
      <div className="roll-screen">
        {open !== null ? (
          <Reel events={events} start={open} onClose={() => setOpen(null)} />
        ) : (
          <>
            <div className="roll-home" onScroll={() => setScrolled(true)}>
              <ul className="roll-grid">
                {events.map((e, i) => (
                  <li key={e.video}>
                    <button
                      ref={(el) => {
                        thumbs.current[i] = el;
                      }}
                      type="button"
                      className="roll-thumb"
                      onClick={() => setOpen(i)}
                      aria-label={`Play ${e.title} video, ${e.length}`}
                    >
                      <Image src={e.poster} alt="" fill sizes="45vw" className="roll-thumb-img" />
                      <span className="roll-len" aria-hidden="true">
                        <PlayGlyph />
                        {e.length}
                      </span>
                      <span className="roll-name" aria-hidden="true">
                        {e.title}
                      </span>
                    </button>
                  </li>
                ))}
                {fillGap && (
                  <li>
                    <Link
                      href={whatsappLink(`Hi ${brand.owner}! I'd like to book you for my event.`)}
                      className="roll-thumb roll-invite"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-burst=""
                    >
                      <span className="roll-invite-plus" aria-hidden="true">+</span>
                      Your event next?
                    </Link>
                  </li>
                )}
              </ul>
            </div>
            <span className="roll-label" aria-hidden="true">
              Recents · {events.length}
            </span>
            {events.length > 4 && !scrolled && (
              <span className="roll-more" aria-hidden="true">
                Swipe up for more
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/**
 * A vertical reel: one video per screen, snapping as you slide. The one on
 * screen plays with sound and loops; the rest pause. Tap to pause or play.
 */
function Reel({
  events,
  start,
  onClose,
}: {
  events: CoveredEvent[];
  start: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(start);
  const [paused, setPaused] = useState(false);
  const [silent, setSilent] = useState(false);
  const reel = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  // Open on the tapped video, with focus on the way back out.
  useEffect(() => {
    const el = reel.current;
    if (el) el.scrollTop = start * el.clientHeight;
    back.current?.focus();
  }, [start]);

  // Whichever slide is mostly on screen becomes the current one.
  useEffect(() => {
    const el = reel.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrent(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll(".reel-slide").forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  // Play the current video with sound and pause the others. If the browser
  // refuses sound without a fresh tap, play it muted and ask for a tap.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (v && i !== current) v.pause();
    });
    const v = videos.current[current];
    if (!v) return;
    claimPlayback(v);
    v.muted = false;
    queueMicrotask(() => {
      setPaused(false);
      setSilent(false);
    });
    v.play().catch(() => {
      v.muted = true;
      setSilent(true);
      v.play().catch(() => setPaused(true));
    });
  }, [current]);

  function tap(i: number) {
    const v = videos.current[i];
    if (!v) return;
    if (v.muted) {
      v.muted = false;
      setSilent(false);
      v.play().catch(() => {});
      return;
    }
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  function step(by: number) {
    const el = reel.current;
    if (el) el.scrollBy({ top: by * el.clientHeight, behavior: "smooth" });
  }

  return (
    <div
      className="roll-viewer"
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "PageDown") {
          e.preventDefault();
          step(1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          e.preventDefault();
          step(-1);
        } else if (e.key === "Escape") {
          onClose();
        }
      }}
    >
      <div ref={reel} className="roll-reel">
        {events.map((e, i) => {
          const isCurrent = i === current;
          return (
            <div className="reel-slide" data-index={i} key={e.video}>
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                src={e.video}
                poster={e.poster}
                aria-label={e.title}
                playsInline
                loop
                preload={Math.abs(i - current) <= 1 ? "auto" : "none"}
                className="reel-video"
                onTimeUpdate={(ev) => {
                  const v = ev.currentTarget;
                  const fill = v.parentElement?.querySelector<HTMLElement>(".reel-progress-fill");
                  if (fill && v.duration) fill.style.transform = `scaleX(${v.currentTime / v.duration})`;
                }}
              />
              <button
                type="button"
                className="reel-tap"
                onClick={() => tap(i)}
                onFocus={() => {
                  if (!isCurrent) videos.current[i]?.parentElement?.scrollIntoView({ block: "start" });
                }}
                aria-label={
                  isCurrent && silent
                    ? `Turn sound on for ${e.title}`
                    : `${isCurrent && !paused ? "Pause" : "Play"} ${e.title}`
                }
              >
                {isCurrent && paused && (
                  <span className="reel-paused" aria-hidden="true">
                    <PlayGlyph />
                  </span>
                )}
                {isCurrent && silent && (
                  <span className="reel-sound" aria-hidden="true">
                    Tap for sound
                  </span>
                )}
              </button>
              <div className="reel-info" aria-hidden="true">
                <span className="reel-title">{e.title}</span>
              </div>
              <span className="reel-progress" aria-hidden="true">
                <span className="reel-progress-fill" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="reel-top">
        <button ref={back} type="button" className="roll-link" onClick={onClose}>
          ‹ Recents
        </button>
        <span className="roll-now" aria-live="polite">
          {current + 1} of {events.length}
        </span>
      </div>

      {current === start && current < events.length - 1 && (
        <span className="reel-hint" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M3 10 L8 5 L13 10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Slide up
        </span>
      )}
    </div>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2.5 1.5 L8.5 5 L2.5 8.5 Z" fill="currentColor" />
    </svg>
  );
}
