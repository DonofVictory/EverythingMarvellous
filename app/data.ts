export const brand = {
  name: "EverythingMarvellous",
  owner: "Marvellous",
  city: "Lagos",
  phoneDisplay: "+234 807 865 9688",
  whatsappNumber: "2348078659688",
  instagram: {
    handle: "@marvellous_the_graduate",
    url: "https://www.instagram.com/marvellous_the_graduate",
  },
  tiktok: {
    handle: "@ogenemuzapheme",
    url: "https://www.tiktok.com/@ogenemuzapheme",
  },
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${brand.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export type RatePackage = {
  tier?: string;
  name: string;
  price: string;
  /** Top of the range, when the price isn't fixed. */
  priceTo?: string;
  /** Booking link text, when "Book {name}" would be too long. */
  bookLabel?: string;
  popular?: boolean;
  includes: string[];
};

export type RateGroup = {
  id: string;
  title: string;
  /** Shorter tab name for phones. */
  shortTitle?: string;
  blurb: string;
  packages: RatePackage[];
};

export const rateGroups: RateGroup[] = [
  {
    id: "wedding",
    title: "Wedding content",
    shortTitle: "Wedding",
    blurb: "Your day, captured for the feed and for the memories.",
    packages: [
      {
        tier: "Starter",
        name: "Essential Coverage",
        price: "₦150k",
        includes: [
          "Bride and groom details",
          "Candid moments and guest interactions",
          "1 edited wedding highlight video (30–60 seconds)",
          "3 transition and content videos",
        ],
      },
      {
        tier: "Standard",
        name: "Highlight + Content",
        price: "₦300k",
        popular: true,
        includes: [
          "Bridal preparation",
          "Bride and groom details",
          "Couple moments and guest interactions",
          "Wedding B-roll collection",
          "2 edited highlight videos",
          "5 transition and content videos",
        ],
      },
      {
        tier: "Premium",
        name: "Full Premium Experience",
        price: "₦400k",
        includes: [
          "Bridal and groom preparation",
          "Couple details, portraits and romantic moments",
          "Guest interactions",
          "Wedding B-roll collection",
          "3 professionally edited highlight videos",
          "10 transition and content videos",
        ],
      },
    ],
  },
  {
    id: "brand",
    title: "Brand shoot",
    shortTitle: "Brand",
    blurb: "Scroll-stopping videos to keep your page busy.",
    packages: [
      {
        tier: "Events",
        name: "Brand events and launches",
        price: "₦100k",
        bookLabel: "Book for a brand event or launch",
        includes: [
          "Product and venue details",
          "Brand activations",
          "Guest experiences",
          "BTS and promotional content",
          "Vlog (social media recap video)",
        ],
      },
      {
        tier: "Starter",
        name: "Brand Essentials",
        price: "₦150k",
        includes: [
          "Creative content planning",
          "Product/service videography",
          "5 edited promotional videos",
          "4 B-roll clips",
          "1 Behind-the-scenes footage",
        ],
      },
      {
        tier: "Growth",
        name: "Brand Boost",
        price: "₦250k",
        popular: true,
        includes: [
          "Creative direction and planning",
          "Extensive product footage",
          "10 edited promotional videos",
          "6 B-roll clips",
          "1 Behind-the-scenes video",
          "1 promotional teaser",
        ],
      },
      {
        tier: "Scale",
        name: "Content Machine",
        price: "₦400k",
        includes: [
          "Full brand/product coverage",
          "15 edited promotional videos",
          "Extensive B-roll collection (10 clips)",
          "2 behind-the-scenes videos",
          "1 promotional teaser",
        ],
      },
    ],
  },
  {
    id: "others",
    title: "Others",
    blurb: "For every other occasion worth filming.",
    packages: [
      {
        name: "Conferences and seminars",
        price: "₦100k",
        priceTo: "₦150k",
        bookLabel: "Book for a conference or seminar",
        includes: [
          "All speaker highlights",
          "Audience reactions",
          "Networking moments",
          "Venue and event details",
          "Conference recap",
        ],
      },
      {
        name: "Birthdays, hangouts, proposals and private celebrations",
        price: "₦80k",
        priceTo: "₦130k",
        bookLabel: "Book for a celebration",
        includes: [
          "Décor and details",
          "Birthday celebrant/core moment highlights",
          "Guest interactions",
          "Celebration recap",
        ],
      },
    ],
  },
];


/** The three reels of the "Reel idea machine". Each spin picks one from each. */
export const reelIdeas = {
  shots: ["Slow-mo", "Outfit transition", "Behind the scenes", "360° spin", "POV", "Before & after"],
  moments: ["Grand entrance", "Getting ready", "First dance", "Product reveal", "Confetti toss", "Cake cutting"],
  vibes: ["Golden hour", "Afrobeats", "Soft life", "One take", "Plot twist", "With the squad"],
};

/** The note on the back of her photo in the footer. */
export const footerNote = {
  message: "Thanks for stopping by! Can't wait to film your story.",
  signature: "Marvellous",
};

export const notes = [
  "At least 70% booking fee upfront",
  "All packages cover a single shoot day. Additional shoot days are charged separately.",
  "Travel outside Lagos is not included and will be quoted separately.",
];


export type CoveredEvent = {
  title: string;
  length: string;
  video: string;
  poster: string;
};

export const coveredEvents: CoveredEvent[] = [
  {
    title: "Wedding day",
    length: "1:25",
    video: "/wedding%20cover.mp4",
    poster: "/posters/wedding.jpg",
  },
  {
    title: "Venue & décor",
    length: "0:39",
    video: "/new%20decor%20video.mp4",
    poster: "/posters/venue-decor.jpg",
  },
  {
    title: "Conference coverage",
    length: "1:01",
    video: "/setpom-event-coverage.mp4",
    poster: "/posters/setpom.jpg",
  },
  {
    title: "Guest reactions",
    length: "0:30",
    video: "/softlife-event.mp4",
    poster: "/posters/guest-reactions.jpg",
  },
  {
    title: "Event coverage",
    length: "1:24",
    video: "/softlife-event-cover.mp4",
    poster: "/posters/event-coverage.jpg",
  },
];

export const clips = {
  reveal: { video: "/Em-Mp4-Reveal.mp4", poster: "/posters/reveal.jpg" },
  workshot: { video: "/new-work-shot.mp4", poster: "/posters/work-shot.jpg" },
};
