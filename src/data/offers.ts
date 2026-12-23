import type { Tone } from "./site";

export type Offer = {
  slug: string;
  name: string;
  /** The visitor's situation, in their words. */
  situation: string;
  summary: string;
  price: string;
  per?: string;
  time: string;
  payment: string;
  tone: Tone;
  /** Drawn as clips. `span` is the relative length. */
  track: { when: string; what: string; span?: number }[];
  trackLabel: string;
  gets: string[];
  needs: string[];
  notIncluded: string;
  next?: { slug: string; when: string };
};

/** Source: "Service SOPs: five offers" and the matching proposals. */
export const offers: Offer[] = [
  {
    slug: "audit",
    name: "Content audit and plan",
    situation: "We post, but there's no plan.",
    summary: "In five working days you learn what to keep, stop and start, and get a 30-day plan your current team can run without me.",
    price: "₹25,000",
    time: "5 working days",
    payment: "100% upfront",
    tone: "mango",
    trackLabel: "The five days",
    track: [
      { when: "Day 1", what: "Collect your last 30 posts" },
      { when: "Day 2", what: "Find what the best ones share" },
      { when: "Day 3", what: "Review 3 competitors" },
      { when: "Day 4", what: "Write the plan and hooks" },
      { when: "Day 5", what: "Walk through it on a call" },
    ],
    gets: [
      "A review of your last 30 posts and 3 competitors",
      "What to keep, stop and start, each with a post as proof",
      "A 30-day plan with the date, idea, format, hook and goal for each post",
      "10 hooks written for your product",
      "One 60-minute call to go through everything",
    ],
    needs: ["Page access or data exports", "Your product list", "Your goal for the next 90 days", "Three competitors you watch"],
    notIncluded: "Shooting, editing and posting.",
    next: { slug: "sprint", when: "If the audit shows you have no clear themes or series" },
  },
  {
    slug: "sprint",
    name: "Content strategy sprint",
    situation: "We're about to hire for content, or scale it.",
    summary: "In two weeks you get a content system your first hire can run: a brand story, themes, two repeatable series and a weekly workflow.",
    price: "₹75,000",
    time: "2 weeks",
    payment: "50% to start, 50% on delivery",
    tone: "blue",
    trackLabel: "The ten days",
    track: [
      { when: "Day 1", what: "Kickoff" },
      { when: "Day 2", what: "Founder interview" },
      { when: "Day 3", what: "Your audience's own words" },
      { when: "Days 4 to 5", what: "Story, themes, two series", span: 2 },
      { when: "Days 6 to 7", what: "30 hooks", span: 2 },
      { when: "Days 8 to 9", what: "Scripts and workflow", span: 2 },
      { when: "Day 10", what: "Handover" },
    ],
    gets: [
      "Your brand story and a clear picture of your audience",
      "3 to 5 content themes, each tied to a customer question",
      "2 series, each with a name, promise, structure and 5 episode ideas",
      "30 hooks and 3 full scripts",
      "A weekly workflow in Notion, with stages, owners and deadlines",
    ],
    needs: ["A 60-minute founder interview", "Past results", "Brand files"],
    notIncluded: "Shooting, editing and paid ads.",
    next: { slug: "starter", when: "If you want the two series run for you" },
  },
  {
    slug: "starter",
    name: "Monthly creative strategist: Starter",
    situation: "Nobody is leading our content.",
    summary: "Every month I take 8 short videos from idea to approved edit. Your team shoots, edits and posts them.",
    price: "₹1,20,000",
    per: "a month",
    time: "3 months to start",
    payment: "Monthly, in advance",
    tone: "teal",
    trackLabel: "Every month",
    track: [
      { when: "Week 1", what: "Pick 8 ideas out of 12, script them all" },
      { when: "Week 2", what: "Shot lists and shoot direction" },
      { when: "Week 3", what: "Edit reviews" },
      { when: "Week 4", what: "Publish and report" },
    ],
    gets: [
      "8 short videos a month, led from idea to approved edit",
      "Full scripts with hook, shots, on-screen text and call to action",
      "A shot list and reference for each video, grouped into one or two shoot days",
      "One clear list of changes for every edit",
      "A one-page monthly report on what to repeat, stop and test",
    ],
    needs: ["Product samples", "Someone on camera", "An editor", "Feedback within 2 working days"],
    notIncluded: "Ad spend, studio hire, creator fees and travel.",
    next: { slug: "growth", when: "When you reliably shoot all 8 and want to post more" },
  },
  {
    slug: "growth",
    name: "Monthly creative strategist: Growth",
    situation: "We post 3 to 4 times a week and want to learn faster.",
    summary: "I lead 12 to 16 short videos a month and test hooks every week, so results decide what gets made next.",
    price: "₹2,00,000",
    per: "a month",
    time: "3 months to start",
    payment: "Monthly, in advance",
    tone: "violet",
    trackLabel: "Every week",
    track: [
      { when: "Mon", what: "Review results, approve ideas" },
      { when: "Tue", what: "Scripts, and two hooks to test" },
      { when: "Wed", what: "Creator briefs" },
      { when: "Thu", what: "Edit reviews" },
      { when: "Fri", what: "Log what we learned" },
    ],
    gets: [
      "12 to 16 short videos a month: ideas, scripts, shoot direction and edit reviews",
      "A weekly call",
      "A hook test every week, with the result recorded",
      "Briefs for any creators involved",
      "A monthly review against your last 90 days, and the next month's plan",
    ],
    needs: ["Everything in Starter", "Access to your page data", "A team that can shoot and edit 3 to 4 videos a week"],
    notIncluded: "Ad spend, studio hire, creator fees and travel.",
    next: { slug: "creators", when: "If your videos with creators do well" },
  },
  {
    slug: "creators",
    name: "Creator programme setup",
    situation: "We're launching something and need creators.",
    summary: "In four weeks you have 40 researched creators, the first 10 briefed, and a tracker your team can keep using.",
    price: "₹90,000",
    time: "4 weeks",
    payment: "50% to start, 50% on delivery",
    tone: "rose",
    trackLabel: "The four weeks",
    track: [
      { when: "Week 1", what: "Set the rules and budget" },
      { when: "Week 2", what: "Find 40, approve 20" },
      { when: "Week 3", what: "Reach out" },
      { when: "Week 4", what: "Brief 10 and hand over" },
    ],
    gets: [
      "Clear rules for choosing creators",
      "A list of 40, with typical views, city, topic and a fit score",
      "Outreach messages your team can reuse",
      "A creator brief template and a contract checklist",
      "A tracker for status, fees, due dates, links and results",
    ],
    needs: ["Your budget per creator", "Product for creators", "One person who gives legal approval"],
    notIncluded: "Creator fees, product cost and contract drafting. You pay creators directly.",
    next: { slug: "growth", when: "To brief creators and learn from results every month" },
  },
];

export const offerBySlug = (slug?: string | null) => offers.find((o) => o.slug === slug);

export const terms = [
  { q: "Will you promise me views or sales?", a: "No. I report results honestly and tell you what I would change. Anyone who promises a view count is guessing." },
  { q: "What happens after the call?", a: "If it's a fit, you get a proposal the same day with one offer, the delivery date and the price. It stays open for 14 days. If it isn't a fit, I'll say so on the call." },
  { q: "When does the work start?", a: "When the scope is agreed in writing, the first payment has arrived and I have everything I need from you. If something arrives late, the delivery date moves by the same number of days." },
  { q: "How many changes can we ask for?", a: "One round per item is included, sent as one list. Anything beyond that gets a separate price, which you approve first." },
  { q: "Do prices include GST?", a: "No. GST is added where it applies." },
  { q: "Do you shoot and edit too?", a: "These five offers cover strategy, scripts, direction and edit reviews, with your team on the shoot and the edit. If you need production as well, tell me on the call and I'll price it separately." },
];
