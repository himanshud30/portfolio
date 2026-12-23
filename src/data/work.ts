import type { Tone } from "./site";

export type Case = {
  slug: string;
  title: string;
  client: string;
  role: string;
  type: string;
  year: string;
  /** Start and end as decimal years, for the Timeline view. */
  span: [number, number];
  tone: Tone;
  line: string;
  facts: [string, string][];
  sections: { title: string; body?: string[]; list?: string[] }[];
  watch?: { title: string; meta: string; url: string }[];
  offer: string;
  offerLine: string;
};

const search = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const cases: Case[] = [
  {
    slug: "startup-stories",
    title: "Startup stories people finish",
    client: "Backstage with Millionaires",
    role: "Strategy and production",
    type: "YouTube",
    year: "2023 to 2025",
    span: [2023.9, 2025.4],
    tone: "mango",
    line: "Case studies and founder interviews about Indian startups. The one on Dunzo passed 480K views.",
    facts: [
      ["Most watched", "The Decline of Dunzo, 480K views"],
      ["Formats", "Case study, founder interview, campus visit"],
      ["Lengths", "8 minutes to an hour"],
    ],
    sections: [
      { title: "The brief", body: ["Backstage with Millionaires tells the stories of Indian startups. By the time a story reaches a case study, most viewers have already seen the headline. The video has to give them the part the headline left out."] },
      { title: "One question per video", body: ["The two most watched videos here each open with a single question. What happened to Dunzo? What is the truth about Ola Electric? Both stay under ten minutes."] },
      { title: "Three formats, one audience", list: [
        "Case studies of 8 to 10 minutes, for a story people have half heard",
        "Founder interviews of 30 to 60 minutes, for people who want the detail",
        "A day on campus at Scaler School of Business, for a claim you have to see to judge",
      ] },
      { title: "How it shapes my work now", body: ["In a strategy sprint, hooks come before scripts for the same reason. If the question isn't worth asking, a better script won't save the video."] },
    ],
    watch: [
      { title: "The Decline of Dunzo!... What Happened?", meta: "480K views, 7:59", url: search("The Decline of Dunzo What Happened Startup Case Study Backstage with Millionaires") },
      { title: "The TRUTH About Ola Electric", meta: "73K views, 9:33", url: search("The TRUTH About Ola Electric Startup Case Study Backstage with Millionaires") },
      { title: "How FanCode Is Changing Sports Consumption in India", meta: "12K views, 59:30", url: search("How FanCode Is Changing Sports Consumption in India Backstage with Millionaires") },
      { title: "I Spent a Day at Scaler School of Business", meta: "3.5K views, 26:44", url: search("I Spent a Day at Scaler School of Business and Found Out The TRUTH") },
    ],
    offer: "sprint",
    offerLine: "Want a series built around the questions your customers ask?",
  },
  {
    slug: "product-explainers",
    title: "Explaining the product in sixty seconds",
    client: "CoinDCX, Finnable, VFS Global, EatX, P2P.me",
    role: "Creative strategy, via TLR Studios",
    type: "Explainers",
    year: "2023 to 2025",
    span: [2023.3, 2025.5],
    tone: "teal",
    line: "In-app explainers, app walkthroughs and HR films for products that are hard to describe in one line.",
    facts: [
      ["Made for", "Crypto, lending, visa services, AI cooking"],
      ["Formats", "In-app explainers, 60-second cuts, internal films"],
      ["Studio", "TLR Studios"],
    ],
    sections: [
      { title: "The brief", body: ["A crypto exchange, a loan app, a visa company and an AI chef have one thing in common: the next step isn't obvious to someone new. Each of them needed short films that carry people through it."] },
      { title: "What we made", list: [
        "CoinDCX: explainers that play inside the app",
        "Finnable: an app explainer, cut down to 60 seconds",
        "VFS Global: explainers for the HR department",
        "EatX: the film for VizX, an AI chef assistant",
        "P2P.me: videos and an ad made for X",
      ] },
      { title: "Where the film plays decides the script", body: ["Someone watching inside an app has already signed up. They need the step, not the pitch. Someone scrolling X needs a reason to stop first. The product can be the same, but the first three seconds can't be."] },
    ],
    watch: [
      { title: "P2P.me ad", meta: "On X", url: "https://x.com/P2Pdotme/status/1905284467859558486" },
      { title: "P2P.me video", meta: "On X", url: "https://x.com/i/status/1933719628787954094" },
    ],
    offer: "starter",
    offerLine: "Have a product that takes too long to explain?",
  },
  {
    slug: "bluestone",
    title: "Making fine jewellery feel everyday",
    client: "BlueStone Jewellery",
    role: "Creative Marketing Associate",
    type: "Brand and creators",
    year: "2026",
    span: [2026.17, 2026.97],
    tone: "blue",
    line: "Social content, creator visits and campaigns for one of India's leading jewellery brands.",
    facts: [
      ["Covered", "Social, creators, campaigns"],
      ["Started as", "A TLR Studios client"],
      ["Worked with", "Content, design, production and creator teams"],
    ],
    sections: [
      { title: "The brief", body: ["BlueStone was a client of my studio first, on work that included a piece with chess champion Gukesh D. In March 2026 I joined the brand to work on its content from the inside."] },
      { title: "What I looked after", list: [
        "Social content, from the first idea and brief to the final check before publishing",
        "Creator programmes, including visits to BlueStone stores",
        "Creative for campaigns, both organic and paid",
        "AI-assisted workflows that let the team make and test more ideas",
      ] },
      { title: "How it shapes my work now", body: ["A creator visit involves the creator, the store, the people who approve and the people who publish. That is why my creator programme setup comes with rules, a brief, a tracker and a named approver, and not only a list of creators."] },
    ],
    offer: "creators",
    offerLine: "Opening a store or launching a product?",
  },
  {
    slug: "tlr-studios",
    title: "Building a studio from zero",
    client: "TLR Studios",
    role: "Co-founder, Head of Creative Strategy",
    type: "Company",
    year: "2023 to now",
    span: [2023, 2026.97],
    tone: "violet",
    line: "From zero to ₹70L+ in yearly revenue, with 40+ brands and creators on the way.",
    facts: [
      ["Revenue", "₹70L+ a year"],
      ["Clients", "40+ brands and creators"],
      ["Views", "50M+ across all work"],
      ["Production budgets", "₹40L+ managed"],
    ],
    sections: [
      { title: "The start", body: ["From 2019 I was creative head of The Lecture Room, making videos for creators and businesses in India, the UK, the US and Europe. In 2023 I co-founded TLR Studios, a full creative studio for consumer brands, funded startups and creators."] },
      { title: "What I ran", list: [
        "Strategy and creative direction across 40+ clients",
        "A team of editors, designers, writers and strategists",
        "The whole client journey, from positioning to delivery and reporting",
        "AI-assisted production, to shorten the time from idea to finished film",
      ] },
      { title: "How it shapes my work now", body: ["Running the whole journey, from positioning to the final report, is why my offers start before the shoot. First we decide what is worth making. Then we make it."] },
    ],
    offer: "growth",
    offerLine: "Want someone to lead content like it's their own company?",
  },
  {
    slug: "sundarkand",
    title: "A 2.5-hour film, made verse by verse",
    client: "Independent film",
    role: "Creator and producer",
    type: "AI film",
    year: "In production",
    span: [2026.05, 2026.97],
    tone: "saffron",
    line: "A devotional film of the Sundarkand from the Ramcharitmanas, planned in Notion and made with AI.",
    facts: [
      ["Verses", "358"],
      ["Shots planned", "1,086"],
      ["Characters", "18"],
      ["Locations", "22"],
      ["Status", "In production, December 2026"],
    ],
    sections: [
      { title: "Why this film", body: ["The Sundarkand is the part of the Ramcharitmanas where Hanuman crosses the ocean to find Sita. Many families know it by heart. I'm making it as an act of devotion, and I want the images to be worthy of the words."] },
      { title: "The hard part is consistency", body: ["An AI model can make one beautiful frame. A film needs Hanuman to have the same face in shot 12 and shot 900. So before any video, I built a library in Notion: 18 characters with fixed visual traits, and 22 locations with their mood and light."] },
      { title: "How a verse becomes a scene", list: [
        "Each of the 358 verses has its Awadhi text and Hindi meaning in one database",
        "Every verse is broken into shots, linked to its characters and location",
        "Each shot gets a storyboard image before it gets any motion",
        "A production sheet tracks every shot from to-do to done",
      ] },
      { title: "Where it is now", body: ["More than half of the 1,086 shots have a storyboard image. Turning them into moving shots has begun."] },
    ],
    offer: "sprint",
    offerLine: "Curious what this kind of system could do for your content?",
  },
  {
    slug: "how-we-live",
    title: "Twelve words about ordinary life",
    client: "Personal series",
    role: "Writer and creator",
    type: "Short-form series",
    year: "2026",
    span: [2026.7, 2026.97],
    tone: "rose",
    line: "How We Live: twelve short films in Hinglish, each built from a single word.",
    facts: [
      ["Episodes", "12, plus a long film"],
      ["Language", "Hinglish"],
      ["Next in the set", "How We Work"],
    ],
    sections: [
      { title: "The question", body: ["How much of the life we think we chose was quietly shaped by the world around us? How We Live looks for an answer in familiar things: the road you take, the food you order, the shopkeeper who knows your face."] },
      { title: "One word at a time", body: ["Each episode takes one word: Movement, Routine, Time, Outside, Food, Familiar, Radius, Traffic, Independence, Opportunity, Money, Place. The first opens a question, every episode changes what that question means, and the last one comes back to it."] },
      { title: "Why I make it", body: ["It's where I practise what I offer. A series that can run for twelve episodes without forcing an idea needs a strong premise and a simple structure. I use the same test on the series I write for clients."] },
    ],
    watch: [{ title: "Follow the series", meta: "@himanshud30 on Instagram", url: "https://www.instagram.com/himanshud30" }],
    offer: "sprint",
    offerLine: "Want a series your team can repeat every week?",
  },
];

/** Earlier roles, shown as audio-track clips in the Timeline view. */
export const background: { label: string; span: [number, number] }[] = [
  { label: "The Lecture Room", span: [2019.6, 2022.45] },
  { label: "Capabl", span: [2022.45, 2023.3] },
];
