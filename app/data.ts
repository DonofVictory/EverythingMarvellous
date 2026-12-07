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
  tier: string;
  name: string;
  price: string;
  popular?: boolean;
  includes: string[];
};

export type RateGroup = {
  id: string;
  title: string;
  blurb: string;
  packages: RatePackage[];
};

export const rateGroups: RateGroup[] = [
  {
    id: "wedding",
    title: "Wedding content",
    blurb: "Your day, captured for the feed and for the memories.",
    packages: [
      {
        tier: "Starter",
        name: "Essential Coverage",
        price: "₦150k",
        includes: [
          "6 content videos of your choice",
          "Transition videos, outfit details, décor shots & more",
        ],
      },
      {
        tier: "Standard",
        name: "Highlight + Content",
        price: "₦300k",
        popular: true,
        includes: [
          "Full wedding highlight video (1–2 mins)",
          "6 content videos of your choice",
        ],
      },
      {
        tier: "Premium",
        name: "Full Premium Experience",
        price: "₦400k",
        includes: [
          "Full wedding highlight video",
          "8–12 content videos of your choice",
        ],
      },
    ],
  },
  {
    id: "brand",
    title: "Brand shoot",
    blurb: "Scroll-stopping videos to keep your page busy.",
    packages: [
      {
        tier: "Starter",
        name: "Brand Essentials",
        price: "₦150k",
        includes: ["10 content videos"],
      },
      {
        tier: "Growth",
        name: "Brand Boost",
        price: "₦250k",
        popular: true,
        includes: ["20 content videos"],
      },
      {
        tier: "Scale",
        name: "Content Machine",
        price: "₦400k",
        includes: [
          "30 content videos",
          "Great for 2 months' worth of content",
        ],
      },
    ],
  },
];

/**
 * "Which package is right for me?" quiz.
 * The second question's answers line up with the packages in rateGroups:
 * answer 1 → first package, answer 2 → second, answer 3 → third.
 */
export const quiz = {
  first: {
    question: "What are we shooting?",
    options: [
      { label: "A wedding", group: "wedding" },
      { label: "Content for my brand", group: "brand" },
    ],
  },
  second: {
    wedding: {
      question: "What would you love to keep from the day?",
      options: [
        "Short videos for social media",
        "A highlight film plus short videos",
        "The highlight film and lots of short videos",
      ],
    },
    brand: {
      question: "How much content do you need?",
      options: [
        "A starter batch to test the waters",
        "About a month of posts",
        "Enough for two months",
      ],
    },
  } as Record<string, { question: string; options: string[] }>,
};

export const notes = [
  "All packages cover a single shoot day. Additional shoot days are charged separately.",
  "Logistics to Island locations and other far distances attract an additional logistics fee.",
  "Travel outside Lagos is not included and will be quoted separately.",
];

/**
 * Events she has covered. Add entries here and they appear on the page.
 * Put event photos in /public/events and set `image` to e.g. "/events/tolu-and-dami.jpg".
 */
export type CoveredEvent = {
  title: string;
  kind: string;
  image?: string;
};

export const coveredEvents: CoveredEvent[] = [];
