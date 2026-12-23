/**
 * Everything about you that appears in more than one place.
 * Change it here and the whole site follows.
 */
export const site = {
  name: "Himanshu Dadhich",
  role: "Creative strategist and video producer",
  email: "himanshud30@gmail.com",
  /** Country code first, digits only. Used for every WhatsApp button. */
  whatsapp: "919829882745",
  socials: {
    LinkedIn: "https://www.linkedin.com/in/himanshudadhich30/",
    YouTube: "https://www.youtube.com/@himanshudhich",
    Instagram: "https://www.instagram.com/himanshud30",
  },
  booking: {
    /**
     * Optional. Paste a Cal.com, Calendly or Google appointment link here and
     * the booking section sends people there instead of using the slot picker.
     */
    externalUrl: "",
    /** Start times you are open to, in India time (24h). */
    slots: ["11:00", "13:00", "16:00", "18:00", "20:00"],
    /** Days you take calls. 0 is Sunday. */
    weekdays: [1, 2, 3, 4, 5],
    /** How many bookable days to show. */
    daysShown: 10,
    minutes: 30,
  },
} as const;

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const clients = [
  "BlueStone", "CoinDCX", "VFS Global", "Plivo", "Finnable", "EatX",
  "Rishihood University", "The Sham Sharma Show", "Backstage with Millionaires",
  "Happy Wagon", "100GB", "P2P.me",
];

export const experience = [
  { when: "2026", what: "BlueStone Jewellery", role: "Creative Marketing Associate" },
  { when: "2023 to now", what: "TLR Studios", role: "Co-founder, Head of Creative Strategy" },
  { when: "2022 to 2023", what: "Capabl", role: "Video Producer, then Design Team Lead" },
  { when: "2019 to 2022", what: "The Lecture Room", role: "Creative Head" },
  { when: "2015 to 2019", what: "JIET, Jodhpur", role: "B.Tech, Computer Science" },
];

export const skills: { group: string; tone: Tone; items: string[] }[] = [
  { group: "Plan", tone: "blue", items: ["Brand positioning", "Audience research", "Content strategy", "Campaign strategy"] },
  { group: "Write", tone: "mango", items: ["Hooks", "Scripts", "Series formats", "Narrative development"] },
  { group: "Make", tone: "teal", items: ["Shoot direction", "Edit reviews", "YouTube", "Short-form video"] },
  { group: "Run", tone: "violet", items: ["Creator programmes", "Team leadership", "Notion workflows", "AI video systems"] },
];

/** Named after the clip label colours in an edit. */
export type Tone = "blue" | "mango" | "teal" | "violet" | "rose" | "saffron";
