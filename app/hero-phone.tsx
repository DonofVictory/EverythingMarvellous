"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clips } from "./data";
import { Sparkle } from "./doodles";

const captions = ["Marvellous!", "Say cheese", "That's a wrap", "Main character", "Content queen"];
const tilts = [-8, 6, -4, 9, -10];

type Shot = { id: number; caption: string; tilt: number; src: string };

/**
 * Grabs the frame the hero video is showing right now as a small JPEG, so each
 * instant photo matches the moment the shutter was pressed.
 */
function grabFrame(video: HTMLVideoElement | null): { src: string } | null {
  if (!video || video.readyState < 2 || !video.videoWidth) return null;
  const canvas = document.createElement("canvas");
  canvas.width = 240;
  canvas.height = Math.round((240 * video.videoHeight) / video.videoWidth);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  try {
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return { src: canvas.toDataURL("image/jpeg", 0.8) };
  } catch {
    return null;
  }
}

let audio: AudioContext | null = null;

/**
 * A short camera "click-clack", made in the browser with the Web Audio API so
 * no sound file is needed. Only ever called from a press, so browsers allow it.
 */
function playShutter() {
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  audio ??= new Ctx();
  if (audio.state === "suspended") void audio.resume();

  const now = audio.currentTime;
  // Two quick bursts of filtered noise: the shutter opening, then closing.
  [
    { at: 0, freq: 2600, length: 0.045, volume: 0.35 },
    { at: 0.075, freq: 1700, length: 0.06, volume: 0.28 },
  ].forEach(({ at, freq, length, volume }) => {
    const ctx = audio!;
    const frames = Math.floor(ctx.sampleRate * length);
    const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frames; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / frames, 3);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = 0.9;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start(now + at);
  });
}

function formatTime(total: number) {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export function HeroPhone({ alt }: { alt: string }) {
  const [revealed, setRevealed] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [shots, setShots] = useState<Shot[]>([]);
  const count = useRef(0);
  const clip = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!revealed) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [revealed]);

  function snap() {
    count.current += 1;
    const n = count.current;
    playShutter();
    setFlashKey(n);
    if (!revealed) {
      setRevealed(true);
      const video = clip.current;
      if (video) {
        video.muted = true;
        video.play().catch(() => {
          // If the browser refuses to play, the still poster stays on screen.
        });
      }
      return;
    }
    const i = (n - 2) % captions.length;
    const frame = grabFrame(clip.current) ?? { src: clips.reveal.poster };
    setShots((prev) => [
      ...prev.slice(-2),
      { id: n, caption: captions[i], tilt: tilts[i], ...frame },
    ]);
  }

  function removeShot(id: number) {
    setShots((prev) => prev.filter((shot) => shot.id !== id));
  }

  return (
    <div className={revealed ? "phone is-revealed" : "phone"}>
      <div className="phone-notch" />
      <div className="phone-screen">
        {/* Silent clip: muted with no sound control, as requested */}
        <video
          ref={clip}
          className="phone-photo"
          src={clips.reveal.video}
          poster={clips.reveal.poster}
          aria-label={alt}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
        />

        <button
          type="button"
          className="curtains"
          onClick={snap}
          tabIndex={revealed ? -1 : 0}
          aria-hidden={revealed}
        >
          <span className="curtain curtain-left" />
          <span className="curtain curtain-right" />
          <span className="reveal-badge">
            <Sparkle className="reveal-sparkle" />
            Click here to reveal me
          </span>
        </button>

        <span className="rec">
          <span className="rec-dot" />
          {revealed ? `REC ${formatTime(seconds)}` : "Ready"}
        </span>

        {flashKey > 0 && <span key={flashKey} className="flash" aria-hidden="true" />}

        <button
          type="button"
          className="shutter"
          onClick={snap}
          aria-label={revealed ? "Take a picture" : "Reveal me"}
        />
      </div>

      {shots.map((shot) => (
        <figure
          key={shot.id}
          className="snapshot"
          style={{ "--tilt": `${shot.tilt}deg` } as React.CSSProperties}
          onAnimationEnd={() => removeShot(shot.id)}
          aria-hidden="true"
        >
          <span className="snapshot-photo">
            <Image src={shot.src} alt="" fill sizes="120px" unoptimized className="snapshot-img" />
          </span>
          <figcaption>{shot.caption}</figcaption>
        </figure>
      ))}

      <p className="sr-only" aria-live="polite">
        {revealed ? "Video revealed. Press the shutter to take pictures." : ""}
      </p>
    </div>
  );
}

export function BouncyTitle({ id, lines }: { id: string; lines: string[] }) {
  return (
    <h1 id={id} className="hero-title" aria-label={lines.join("")}>
      {lines.map((line) => (
        <span key={line} className="title-line" aria-hidden="true">
          {[...line].map((ch, i) => (
            <Letter key={i} ch={ch} />
          ))}
        </span>
      ))}
    </h1>
  );
}

function Letter({ ch }: { ch: string }) {
  const [bouncing, setBouncing] = useState(false);
  return (
    <span
      className={bouncing ? "letter is-bouncing" : "letter"}
      onPointerEnter={() => setBouncing(true)}
      onAnimationEnd={() => setBouncing(false)}
    >
      {ch}
    </span>
  );
}
