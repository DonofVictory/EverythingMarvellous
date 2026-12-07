// Hand-drawn doodles for EverythingMarvellous. Decorative unless a title is given.

type DoodleProps = { className?: string };

const ink = {
  stroke: "var(--plum)",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Bow({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 48 34" aria-hidden="true">
      <path {...ink} fill="var(--cherry)" d="M23 18 C21 23 18 27 14 31 L19 30 L20 33 C23 28 24 23 24.5 19Z" />
      <path {...ink} fill="var(--cherry)" d="M25 18 C27 23 30 27 34 31 L29 30 L28 33 C25 28 24 23 23.5 19Z" />
      <path {...ink} fill="var(--bubble)" d="M24 16 C18 5 5 1 3.5 9.5 C2 18 14 21.5 24 16Z" />
      <path {...ink} fill="var(--bubble)" d="M24 16 C30 5 43 1 44.5 9.5 C46 18 34 21.5 24 16Z" />
      <path {...ink} fill="none" d="M9 9 C12 9.5 15 11 17 13 M39 9 C36 9.5 33 11 31 13" />
      <ellipse {...ink} fill="var(--cherry)" cx="24" cy="16" rx="4.5" ry="5" />
    </svg>
  );
}

export function Sparkle({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path {...ink} strokeWidth={2} fill="var(--butter)" d="M12 1.5 C13 8 16 11 22.5 12 C16 13 13 16 12 22.5 C11 16 8 13 1.5 12 C8 11 11 8 12 1.5Z" />
    </svg>
  );
}

export function Heart({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path {...ink} strokeWidth={2} fill="var(--bubble)" d="M12 21 C5 15.5 2 11.5 2 7.8 C2 4.7 4.4 2.6 7 2.6 C9 2.6 11 3.9 12 5.7 C13 3.9 15 2.6 17 2.6 C19.6 2.6 22 4.7 22 7.8 C22 11.5 19 15.5 12 21Z" />
      <path stroke="#fff" strokeWidth={1.8} strokeLinecap="round" fill="none" d="M6 7 C6.3 6 7 5.4 8 5.2" />
    </svg>
  );
}

export function Pin({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 32 34" aria-hidden="true">
      <path {...ink} fill="var(--cherry)" d="M16 2 C9 2 4 7 4 13.5 C4 22 16 31 16 31 C16 31 28 22 28 13.5 C28 7 23 2 16 2Z" />
      <circle {...ink} fill="var(--milk)" cx="16" cy="13" r="4.5" />
    </svg>
  );
}

export function PhoneCam({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect {...ink} fill="var(--lilac)" x="17" y="5" width="30" height="54" rx="7" />
      <rect {...ink} fill="var(--milk)" x="21.5" y="12" width="21" height="38" rx="3" />
      <path className="d-play" {...ink} strokeWidth={2} fill="var(--cherry)" d="M28.5 24 L38 31 L28.5 38Z" />
      <circle fill="var(--cherry)" cx="39" cy="8.5" r="1.8" />
      <path {...ink} strokeWidth={2} fill="none" d="M29 54.5 H35" />
      <path className="d-twinkle" {...ink} strokeWidth={2} fill="var(--butter)" d="M54 10 C54.5 13 56 14.5 59 15 C56 15.5 54.5 17 54 20 C53.5 17 52 15.5 49 15 C52 14.5 53.5 13 54 10Z" />
    </svg>
  );
}

export function VlogCam({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path {...ink} fill="var(--bubble)" d="M44 28 L57 20.5 C58 20 59 20.6 59 21.8 V44.2 C59 45.4 58 46 57 45.5 L44 38Z" />
      <rect {...ink} fill="var(--butter)" x="6" y="20" width="39" height="28" rx="7" />
      <g className="d-lens">
        <circle {...ink} fill="var(--milk)" cx="25.5" cy="34" r="8.5" />
        <circle fill="var(--plum)" cx="25.5" cy="34" r="3.5" />
        <circle fill="#fff" cx="23.5" cy="31.5" r="1.4" />
      </g>
      <circle className="d-rec" fill="var(--cherry)" cx="12" cy="25.5" r="2.2" />
      <path className="d-float" {...ink} strokeWidth={2} fill="var(--bubble)" d="M30 15 C27 12.5 25.5 11 25.5 9.3 C25.5 7.9 26.6 7 27.8 7 C28.8 7 29.6 7.6 30 8.4 C30.4 7.6 31.2 7 32.2 7 C33.4 7 34.5 7.9 34.5 9.3 C34.5 11 33 12.5 30 15Z" />
    </svg>
  );
}

export function Mic({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path {...ink} fill="none" d="M18 28 C18 41 46 41 46 28" />
      <path {...ink} fill="none" d="M32 39 V51 M23 53 H41" />
      <rect className="d-mic" {...ink} fill="var(--bubble)" x="24" y="5" width="16" height="29" rx="8" />
      <path {...ink} strokeWidth={2} fill="none" d="M24.5 15 H32 M24.5 21 H32" />
      <path className="d-wave d-wave-r" {...ink} strokeWidth={2.2} fill="none" d="M51 13 C55 17.5 55 25.5 51 30 M56.5 9 C62.5 16 62.5 27 56.5 34" />
      <path className="d-wave d-wave-l" {...ink} strokeWidth={2.2} fill="none" d="M13 13 C9 17.5 9 25.5 13 30 M7.5 9 C1.5 16 1.5 27 7.5 34" />
    </svg>
  );
}

export function IdeaBubble({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path {...ink} fill="var(--mint)" d="M11 9 H53 C56.3 9 59 11.7 59 15 V38 C59 41.3 56.3 44 53 44 H29 L18 55 V44 H11 C7.7 44 5 41.3 5 38 V15 C5 11.7 7.7 9 11 9Z" />
      <path className="d-beat" {...ink} strokeWidth={2} fill="var(--bubble)" d="M25 35 C18.5 30 16 27 16 23.8 C16 21.2 18 19.4 20.3 19.4 C22.2 19.4 24 20.6 25 22.3 C26 20.6 27.8 19.4 29.7 19.4 C32 19.4 34 21.2 34 23.8 C34 27 31.5 30 25 35Z" />
      <path className="d-twinkle" {...ink} strokeWidth={2} fill="var(--butter)" d="M45 16 C45.6 20 47.5 22 51.5 22.5 C47.5 23 45.6 25 45 29 C44.4 25 42.5 23 38.5 22.5 C42.5 22 44.4 20 45 16Z" />
      <path {...ink} strokeWidth={2} fill="none" d="M40 35 H50" />
    </svg>
  );
}

export function CurlyArrow({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 64 48" aria-hidden="true">
      <path
        {...ink}
        strokeWidth={2.5}
        fill="none"
        d="M4 6 C20 2 34 6 36 16 C38 25 27 28 24 21 C21 14 34 10 42 18 C49 25 50 34 49 42"
      />
      <path {...ink} strokeWidth={2.5} fill="none" d="M42 36 L49 43 L55 35" />
    </svg>
  );
}

// Hand-drawn social marks, in the same cartoon ink style as the doodles above.

export function WhatsAppMark({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path {...ink} fill="var(--mint)" d="M24 6 C14 6 6 13.5 6 23 C6 26.6 7.2 29.9 9.2 32.6 L7 41 L15.8 38.4 C18.3 39.7 21.1 40.4 24 40.4 C34 40.4 42 32.9 42 23.2 C42 13.5 34 6 24 6Z" />
      <path {...ink} strokeWidth={2} fill="var(--plum)" d="M18.2 15.5 C16.8 15.6 15.8 17 16.1 18.5 C17.3 24.6 22 29.6 28.6 31.5 C30 31.9 31.4 30.9 31.5 29.5 L31.6 27.4 L27.8 25.6 L25.9 27.6 C23.1 26.4 21 24.3 19.8 21.6 L21.8 19.6 L20 15.8 Z" />
      <path stroke="#fff" strokeWidth={2} strokeLinecap="round" fill="none" d="M13 15 C14.2 12.8 16 11.2 18.2 10.3" />
    </svg>
  );
}

export function InstagramMark({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <rect {...ink} fill="var(--bubble)" x="7" y="7" width="34" height="34" rx="11" />
      <circle {...ink} fill="var(--milk)" cx="24" cy="24" r="8" />
      <circle fill="var(--plum)" cx="33.5" cy="14.5" r="2.4" />
      <path stroke="#fff" strokeWidth={2} strokeLinecap="round" fill="none" d="M12.5 19 C12.5 15.4 14.6 12.8 18 12.4" />
    </svg>
  );
}

export function TikTokMark({ className }: DoodleProps) {
  const note =
    "M23 7 H29 C29.6 11.5 32.6 14.4 37 14.8 V20.6 C33.8 20.6 31.2 19.6 29 18 V29 C29 35 24.3 39.5 18.6 39.5 C13 39.5 9 35.2 9 30 C9 24.2 13.8 20 19.6 20.6 V26.4 C17 25.9 14.8 27.7 14.8 30.1 C14.8 32.3 16.6 34 18.7 34 C21.2 34 23 32.2 23 29.2 Z";
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="var(--cherry)" transform="translate(2.2 1.8)" d={note} />
      <path {...ink} fill="var(--lilac)" d={note} />
    </svg>
  );
}

export function Squiggle({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 120 16" aria-hidden="true" preserveAspectRatio="none">
      <path {...ink} strokeWidth={3} fill="none" pathLength={1} d="M3 9 C13 1 18 15 28 8 C38 1 43 15 53 8 C63 1 68 15 78 8 C88 1 93 15 103 8 C109 4 113 6 117 9" />
    </svg>
  );
}
