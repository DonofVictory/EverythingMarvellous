"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brand, reelIdeas, whatsappLink } from "./data";

const reels = [reelIdeas.shots, reelIdeas.moments, reelIdeas.vibes];
const labels = ["Shot", "Moment", "Vibe"];
// Each reel spins a different number of laps for a different time, so they
// stop one after another, left to right.
const laps = [3, 4, 5];
const durations = [1100, 1500, 1900];
const strips = reels.map((items) => Array.from({ length: 7 }, () => items).flat());

export function ReelMachine() {
  const [pos, setPos] = useState([0, 0, 0]);
  const [instant, setInstant] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [pulled, setPulled] = useState(false);
  const [result, setResult] = useState<number[] | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function later(fn: () => void, ms: number) {
    timers.current.push(setTimeout(fn, ms));
  }

  function spin() {
    if (spinning) return;
    const picks = reels.map((items) => Math.floor(Math.random() * items.length));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInstant(true);
      setPos(picks);
      setResult(picks);
      return;
    }

    setSpinning(true);
    setPulled(true);
    later(() => setPulled(false), 450);

    // Jump back to the first lap without animating, then spin forward.
    setInstant(true);
    setPos((prev) => prev.map((p, i) => p % reels[i].length));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setInstant(false);
        setPos(picks.map((pick, i) => laps[i] * reels[i].length + pick));
      }),
    );
    later(() => {
      setSpinning(false);
      setResult(picks);
    }, durations[2] + 80);
  }

  const idea = result ? reels.map((items, i) => items[result[i]]).join(" + ") : null;

  return (
    <div className={spinning ? "machine is-spinning" : "machine"}>
      <div className="machine-top">
        <span className="bulbs" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="bulb" />
          ))}
        </span>
        <span className="machine-name">Reel idea machine</span>
      </div>

      <div className="machine-body">
        <div className="reels" aria-hidden="true">
          {strips.map((strip, i) => (
            <div className="reel" key={labels[i]}>
              <div
                className="reel-strip"
                style={{
                  transform: `translateY(calc(${pos[i]} * -1 * var(--item)))`,
                  transition: instant
                    ? "none"
                    : `transform ${durations[i]}ms cubic-bezier(0.15, 0.85, 0.25, 1.04)`,
                }}
              >
                {strip.map((text, j) => (
                  <span className="reel-item" key={j}>
                    {text}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="reel-labels" aria-hidden="true">
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <button
          type="button"
          className={pulled ? "lever is-pulled" : "lever"}
          onClick={spin}
          disabled={spinning}
          aria-label="Pull the lever for a reel idea"
        >
          <span className="lever-rod">
            <span className="lever-ball" />
          </span>
        </button>
      </div>

      <div className="idea-result" aria-live="polite">
        {idea ? (
          <>
            <p className="idea-label">Your reel idea</p>
            <p className="idea-text">{idea}</p>
            <div className="idea-actions">
              <Link
                href={whatsappLink(`Hi ${brand.owner}! I'd love a reel like this: ${idea}.`)}
                className="btn btn-plum"
                target="_blank"
                rel="noopener noreferrer"
                data-burst=""
              >
                Book this vibe
              </Link>
              <button type="button" className="text-btn" onClick={spin} disabled={spinning}>
                Spin again
              </button>
            </div>
          </>
        ) : (
          <p className="idea-hint">Pull the lever for a reel idea.</p>
        )}
      </div>
    </div>
  );
}
