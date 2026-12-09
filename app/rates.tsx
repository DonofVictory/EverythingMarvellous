"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brand, rateGroups, whatsappLink, type RateGroup, type RatePackage } from "./data";
import { Sparkle } from "./doodles";
import { PriceSticker } from "./playful";

const booking = { target: "_blank", rel: "noopener noreferrer", "data-burst": "" } as const;

function priceText(pkg: RatePackage) {
  return pkg.priceTo ? `${pkg.price} to ${pkg.priceTo}` : pkg.price;
}

function bookingLink(group: RateGroup, pkg: RatePackage) {
  return whatsappLink(
    `Hi ${brand.owner}! I'd like to book the ${pkg.name} package (${group.title}, ${priceText(pkg)}).`,
  );
}

/** One tab per group: flip cards on wide screens, stacking cards on small ones. */
export function RateCard() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = rateGroups[active];

  function onKeyDown(e: React.KeyboardEvent) {
    const n = rateGroups.length;
    const next = {
      ArrowRight: (active + 1) % n,
      ArrowLeft: (active + n - 1) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="rc">
      <div className="rc-tabs" role="tablist" aria-label="Rate card" onKeyDown={onKeyDown}>
        {rateGroups.map((g, i) => (
          <button
            key={g.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`rc-tab-${g.id}`}
            aria-selected={i === active}
            aria-controls="rc-panel"
            tabIndex={i === active ? 0 : -1}
            className="rc-tab"
            onClick={() => setActive(i)}
          >
            <span className="rc-tab-long">{g.title}</span>
            <span className="rc-tab-short">{g.shortTitle ?? g.title}</span>
          </button>
        ))}
      </div>
      <div id="rc-panel" role="tabpanel" aria-labelledby={`rc-tab-${group.id}`}>
        <p className="rc-blurb">{group.blurb}</p>
        {/* Keyed on the group so every card starts face up after a tab change */}
        <ul className="rc-cards" key={group.id}>
          {group.packages.map((pkg) => (
            <RateFlip key={pkg.name} group={group} pkg={pkg} />
          ))}
        </ul>
        <RateStack key={`stack-${group.id}`} group={group} />
      </div>
    </div>
  );
}

/** One package: price on the front, what's included on the back. */
function RateFlip({ group, pkg }: { group: RateGroup; pkg: RatePackage }) {
  const [flipped, setFlipped] = useState(false);
  const moved = useRef(false);
  const open = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  // The hidden side can't hold focus, so it follows the flip.
  useEffect(() => {
    if (!moved.current) return;
    (flipped ? close : open).current?.focus({ preventScroll: true });
  }, [flipped]);

  function flip(e: React.MouseEvent) {
    if ((e.target as HTMLElement).closest("a")) return;
    moved.current = true;
    setFlipped(!flipped);
  }

  const look = pkg.popular ? " rc-popular" : "";

  return (
    <li className={flipped ? "rc-card is-flipped" : "rc-card"} onClick={flip}>
      <div className="rc-inner">
        <div className={`rc-face rc-front${look}`} inert={flipped}>
          {pkg.popular && (
            <span className="popular">
              <Sparkle className="popular-sparkle" /> Popular
            </span>
          )}
          <PriceSticker price={pkg.price} priceTo={pkg.priceTo} tier={pkg.tier} />
          <h3>{pkg.name}</h3>
          <button
            ref={open}
            type="button"
            className="text-btn"
            aria-label={`See what's included in ${pkg.name}`}
          >
            See what&rsquo;s included
          </button>
        </div>
        <div className={`rc-face rc-back${look}`} inert={!flipped}>
          <h3>
            {pkg.name} <span className="rc-price">{priceText(pkg)}</span>
          </h3>
          <ul className="includes">
            {pkg.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="rc-actions">
            <Link
              href={bookingLink(group, pkg)}
              className="btn btn-plum btn-small"
              aria-label={`Book this: ${pkg.name}`}
              {...booking}
            >
              Book this
            </Link>
            <button ref={close} type="button" className="text-btn" aria-label={`Flip ${pkg.name} back`}>
              Flip back
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}

/** Small screens: each package is a card that stacks as you scroll. */
function RateStack({ group }: { group: RateGroup }) {
  return (
    <ul className="packages">
      {group.packages.map((pkg, i) => (
        <li
          key={pkg.name}
          className={pkg.popular ? "package package-popular" : "package"}
          style={{ "--i": i } as React.CSSProperties}
        >
          {pkg.popular && (
            <span className="popular">
              <Sparkle className="popular-sparkle" /> Popular
            </span>
          )}
          <PriceSticker price={pkg.price} priceTo={pkg.priceTo} tier={pkg.tier} />
          <div className="package-body">
            <h3>{pkg.name}</h3>
            <ul className="includes">
              {pkg.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link
              href={bookingLink(group, pkg)}
              className="package-book"
              {...booking}
            >
              {pkg.bookLabel ?? `Book ${pkg.name}`}
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
