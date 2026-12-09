import Link from "next/link";
import {
  brand,
  clips,
  coveredEvents,
  footerNote,
  notes,
  rateGroups,
  whatsappLink,
  type RateGroup,
} from "./data";
import {
  Bow,
  CurlyArrow,
  Heart,
  IdeaBubble,
  InstagramMark,
  TikTokMark,
  WhatsAppMark,
  Mic,
  PhoneCam,
  Pin,
  Sparkle,
  VlogCam,
} from "./doodles";
import { BouncyTitle, HeroPhone } from "./hero-phone";
import { CraftCard, DrawnSquiggle, FlipPhoto, HeartBurst, PriceSticker } from "./playful";
import { ReelMachine } from "./reel-machine";
import { CameraRoll } from "./camera-roll";
import { EventReel, WorkClip } from "./media";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const booking = { ...external, "data-burst": "" } as const;

const crafts = [
  {
    Doodle: PhoneCam,
    title: "Mobile videography",
    text: "Cinematic reels shot on a phone: quick to set up, easy on your guests and made for social.",
    tint: "var(--soft-alt)",
  },
  {
    Doodle: VlogCam,
    title: "Vlogs",
    text: "Story-led videos that let your audience in on the moment, not just the highlights.",
    tint: "var(--highlight)",
  },
  {
    Doodle: Mic,
    title: "Voice-overs",
    text: "A warm, clear voice for ads, explainers, intros and narration.",
    tint: "var(--soft)",
  },
  {
    Doodle: IdeaBubble,
    title: "Content creation",
    text: "Ideas, scripts and edits shaped around your brand and your feed.",
    tint: "var(--fresh)",
  },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <Link href="/" className="wordmark" aria-label={`${brand.name} home`}>
          <Bow className="wordmark-bow" />
          <span>{brand.name}</span>
        </Link>
        <nav className="nav-links" aria-label="Sections">
          <Link href="#about">About</Link>
          <Link href="#rates">Rates</Link>
          <Link href="#events">Events</Link>
        </nav>
        <Link
          href={whatsappLink(`Hi ${brand.owner}! I'd like to book a shoot.`)}
          className="btn btn-plum btn-small"
          {...booking}
        >
          Book on WhatsApp
        </Link>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-hello">
              <Pin className="hero-pin" />
              <span>Mobile videographer in {brand.city}</span>
              <CurlyArrow className="hero-arrow" />
            </p>
            <BouncyTitle id="hero-title" lines={["Everything", "Marvellous"]} />
            <p className="hero-lede">
              Weddings, brands and every little moment in between, filmed on
              mobile and edited to be watched on repeat.
            </p>
            <div className="hero-actions">
              <Link href="#rates" className="btn btn-plum">
                See the rate card
              </Link>
              <Link
                href={whatsappLink(`Hi ${brand.owner}! I'd like to book a shoot.`)}
                className="btn btn-orchid"
                {...booking}
              >
                Chat on WhatsApp
              </Link>
            </div>
          </div>

          <div className="hero-stage">
            <HeroPhone
              alt={`${brand.owner}, the creator behind ${brand.name}, walking towards the camera with her filming gimbal`}
            />
            <Bow className="sticker sticker-bow" />
            <Heart className="sticker sticker-heart" />
            <Sparkle className="sticker sticker-sparkle-a" />
            <Sparkle className="sticker sticker-sparkle-b" />          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="about-intro">
            <div className="about-text">
              <h2 id="about-title" className="section-title">
                Hi, I&rsquo;m {brand.owner}
              </h2>
              <DrawnSquiggle />
              <p>
                I&rsquo;m the camera, the voice and the creative mind behind{" "}
                {brand.name}. I film on a phone, talk to the lens, lend my voice
                to scripts and turn everyday moments into content people stop
                scrolling for.
              </p>
              <p>
                Whether it&rsquo;s your wedding, your brand launch or your
                birthday, I&rsquo;ll make it look and sound marvellous.
              </p>
            </div>
            <WorkClip
              video={clips.workshot.video}
              poster={clips.workshot.poster}
              label={`${brand.owner} filming the entrance of an event on her phone`}
              caption="Me, at work"
            />
          </div>
          <ul className="crafts">
            {crafts.map(({ Doodle, title, text, tint }, i) => (
              <CraftCard
                key={title}
                style={{ "--tint": tint, "--i": i } as React.CSSProperties}
              >
                <Doodle className="craft-doodle" />
                <h3>{title}</h3>
                <p>{text}</p>
              </CraftCard>
            ))}
          </ul>
        </section>

        <section id="rates" className="rates" aria-labelledby="rates-title">
          <div className="rates-head">
            <h2 id="rates-title" className="section-title">
              Rate card
            </h2>
            <DrawnSquiggle />
            <p>
              Prices are per shoot day in {brand.city}. Pick a package and book
              it straight on WhatsApp.
            </p>
          </div>

          <div className="menus">
            {rateGroups.map((group) => (
              <RateMenu key={group.id} group={group} />
            ))}
          </div>

          <aside className="note" aria-labelledby="note-title">
            <h3 id="note-title">Good to know</h3>
            <ul>
              {notes.map((note) => (
                <li key={note}>
                  <Heart className="note-heart" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section id="events" className="events" aria-labelledby="events-title">
          <h2 id="events-title" className="section-title">
            Events I&rsquo;ve covered
          </h2>
          <DrawnSquiggle />
          {coveredEvents.length > 0 ? (
            <>
              <p className="events-lede">Tap a photo to watch the video.</p>
              {/* Polaroids on wide screens, her phone's camera roll on small ones */}
              <ul className="polaroids events-polaroids">
                {coveredEvents.map((event) => (
                  <EventReel key={event.title} event={event} />
                ))}
              </ul>
              <CameraRoll events={coveredEvents} />
              <p className="events-empty-text">Want your event here next?</p>
              <Link
                href={whatsappLink(`Hi ${brand.owner}! I'd like to book you for my event.`)}
                className="btn btn-plum"
                {...booking}
              >
                Book your date
              </Link>
            </>
          ) : (
            <div className="events-empty">
              <ul className="polaroids" aria-hidden="true">
                {[VlogCam, PhoneCam, Mic].map((Doodle, i) => (
                  <li key={i} className="polaroid polaroid-blank">
                    <div className="polaroid-frame">
                      <Doodle className="polaroid-doodle" />
                    </div>
                    <p className="polaroid-caption">Your event here</p>
                  </li>
                ))}
              </ul>
              <p className="events-empty-text">
                Event highlights are on their way. Want yours to be one of
                them?
              </p>
              <Link
                href={whatsappLink(`Hi ${brand.owner}! I'd like to book you for my event.`)}
                className="btn btn-plum"
                {...booking}
              >
                Book your date
              </Link>
            </div>
          )}
        </section>

        <section id="ideas" className="ideas" aria-labelledby="ideas-title">
          <h2 id="ideas-title" className="section-title">
            Need a reel idea?
          </h2>
          <DrawnSquiggle />
          <p className="ideas-lede">Pull the lever and I&rsquo;ll pitch you one.</p>
          <ReelMachine />
        </section>
      </main>

      <footer className="footer" aria-labelledby="footer-title">
        <Bow className="footer-bow" />
        <div className="footer-main">
          <FlipPhoto
            src="/Marveyyy.jpeg"
            alt={`${brand.owner} in a plum dress`}
            message={footerNote.message}
            signature={footerNote.signature}
          />
          <div className="footer-content">
            <h2 id="footer-title" className="footer-title">
              Let&rsquo;s make something marvellous
            </h2>
            <p className="footer-phone">
              WhatsApp <a href={whatsappLink()}>{brand.phoneDisplay}</a>
            </p>
            <div className="footer-links">
              <Link
                href={whatsappLink(`Hi ${brand.owner}! I'd like to book a shoot.`)}
                className="social social-whatsapp"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
                {...booking}
              >
                <WhatsAppMark className="social-mark" />
              </Link>
              <Link
                href={brand.instagram.url}
                className="social social-instagram"
                aria-label={`Instagram: ${brand.instagram.handle}`}
                title={`Instagram ${brand.instagram.handle}`}
                {...external}
              >
                <InstagramMark className="social-mark" />
              </Link>
              <Link
                href={brand.tiktok.url}
                className="social social-tiktok"
                aria-label={`TikTok: ${brand.tiktok.handle}`}
                title={`TikTok ${brand.tiktok.handle}`}
                {...external}
              >
                <TikTokMark className="social-mark" />
              </Link>
            </div>
          </div>
        </div>
        <p className="footer-small">&copy; {brand.name}, {brand.city}</p>
      </footer>
      <HeartBurst />
    </>
  );
}

function RateMenu({ group }: { group: RateGroup }) {
  return (
    <article className={`menu menu-${group.id}`} aria-labelledby={`menu-${group.id}`}>
      <header className="menu-head">
        <h3 id={`menu-${group.id}`}>{group.title}</h3>
        <p>{group.blurb}</p>
      </header>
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
            <PriceSticker price={pkg.price} tier={pkg.tier} />
            <div className="package-body">
              <h4>{pkg.name}</h4>
              <ul className="includes">
                {pkg.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                href={whatsappLink(
                  `Hi ${brand.owner}! I'd like to book the ${pkg.name} package (${group.title}, ${pkg.price}).`,
                )}
                className="package-book"
                {...booking}
              >
                Book {pkg.name}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}
