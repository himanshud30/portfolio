/** The videos and collections, in the order they appear on the site. */
export type Video = { id: string; title: string; length: string };
export type Collection = { id: string; title: string; description: string; videos: Video[] };

export const collections: Collection[] = [
  {
    id: "business",
    title: "Business & startup stories",
    description: "Company stories, business explainers, and a closer look at how startups work.",
    videos: [
      { id: "rEOx2SDIv7c", title: "The TRUTH About Ola Electric - Startup Case Study", length: "9:33" },
      { id: "4vOrJewXBQ8", title: "The Decline of Dunzo! What Happened?", length: "7:59" },
      { id: "hbfksNX5sDk", title: "How OLA ELECTRIC became the Ultimate EV MARKET LEADER?", length: "6:09" },
      { id: "k0JrOj03Hec", title: "BYE-JU’S", length: "34:38" },
      { id: "isY4a634RIw", title: "Indian Startup News 195: PhysicsWallah Launches a School", length: "10:04" },
      { id: "AwcU3LSw7V4", title: "Free Cash Flow Yield - The #1 Valuation Multiple", length: "7:51" },
    ],
  },
  {
    id: "conversations",
    title: "Podcasts & conversations",
    description: "Longer conversations with founders, creators, and people sharing their experiences.",
    videos: [
      { id: "Qq4wWHlgncw", title: "How @FanCode Is Changing Sports Consumption in India?", length: "59:39" },
      { id: "vWW0MIXr__Y", title: "Innovating for a Greener India: Chara CEO Bhakta Keshavachar", length: "31:47" },
      { id: "bB_2Ov1pHew", title: "Abhi and Niyu Opens up on Veer Savarkar, India and Bharat", length: "1:40:00" },
      { id: "TI9JS2mHPjQ", title: "2024 Will Decide India’s Future", length: "1:34:28" },
      { id: "sjHbLpl7iUE", title: "EP-01 | Why he left Meta London & moved back to India!", length: "28:48" },
      { id: "fc0YGVc8Rg8", title: "Podcast Editing | The Lecture Room", length: "1:25" },
    ],
  },
  {
    id: "brand",
    title: "Brand & product films",
    description: "Campaigns, product introductions, customer guides, and films from live events.",
    videos: [
      { id: "CT9uUEg4Ep0", title: "GM Gukesh X Bluestone Jewellery X TLR Studios", length: "1:30" },
      { id: "N105xZHCHck", title: "VFS GLOBAL | HR Services", length: "4:13" },
      { id: "VPxs3SAJh2k", title: "CoinDCX In-App Videos", length: "4:18" },
      { id: "0pjOJZ_Dipo", title: "Finnable In-app Videos", length: "2:13" },
      { id: "PCvGW2p-gDA", title: "ReadyAssist Event Aftermovie", length: "1:11" },
      { id: "pV9OAafXrrM", title: "VizX - AI Chef Assistant", length: "1:08" },
      { id: "V3s53qf-VkM", title: "ScanX - QR based inventory tracking", length: "1:13" },
      { id: "w--BauI1g5U", title: "Elevate X: Transforming Ideas into Tomorrow’s Projects", length: "0:59" },
      { id: "tCligskSFbw", title: "Advertisement Editing | The Lecture Room", length: "0:17" },
      { id: "vsNFFPkLmZk", title: "Product Introduction | The Lecture Room", length: "0:25" },
      { id: "cpm2YtfOtEI", title: "Tribe Kombucha Event Aftermovie", length: "0:58" },
    ],
  },
  {
    id: "explainers",
    title: "Culture & explainers",
    description: "Videos exploring cinema, history, public affairs, and the context behind a story.",
    videos: [
      { id: "l7vIXb4d6mE", title: "HanuMan Vs Adipurush Teaser | Why Small Films Are Beating Bollywood!", length: "11:20" },
      { id: "uxcjLHjpRzE", title: "How Foreign Universities are Spreading the ANTI HINDU Agenda!", length: "23:31" },
      { id: "1V1-UU4NYJ8", title: "WTF Is \"South Asia\"?", length: "11:51" },
      { id: "agBxrOrzFa8", title: "Ambedkar they didn’t want you to Know", length: "10:25" },
      { id: "s6yp7yNpAEA", title: "How Indian Foreign Policy Went Into GIGACHAD Mode!", length: "14:02" },
      { id: "a_MANkTAvZM", title: "Explainer Video Editing | The Lecture Room", length: "1:06" },
    ],
  },
  {
    id: "learning",
    title: "Technology & learning",
    description: "Educational videos, career stories, and explainers about technology and work.",
    videos: [
      { id: "2BEoWYk4x8w", title: "5 Years @ Google: Learnings as a Software Engineer", length: "13:54" },
      { id: "Ac7r4zkCuyk", title: "I Spent a Day at Scaler School of Business and Found Out The TRUTH", length: "26:44" },
      { id: "n_-nSJlapaM", title: "Convey By Finnovationz | Talking Head Sample", length: "1:51" },
      { id: "vk3MkIdeN-0", title: "Is it worth learning Flutter in 2024 and Beyond?", length: "13:41" },
      { id: "rINK4Ce4gHQ", title: "Discord Tech Stack", length: "1:07" },
    ],
  },
  {
    id: "studio",
    title: "From the editing room",
    description: "A selection of studio samples, animation, short-form edits, music, and poetry.",
    videos: [
      { id: "dHF14BLoUkI", title: "Animation Editing | The Lecture Room", length: "1:12" },
      { id: "xEt0_TFvKqc", title: "The Lecture Room | A Company in making", length: "0:15" },
      { id: "yw5sLn-V4PA", title: "Documentary Production | The Lecture Room", length: "0:24" },
      { id: "LSKxE2QE4io", title: "Khatu Wale Shyam | खाटू वाले श्याम", length: "4:16" },
      { id: "7fnQ94Zglmk", title: "Logo Animation | The Lecture Room", length: "0:09" },
      { id: "FWyc9pgxcc8", title: "Social Media Package | The Lecture Room", length: "1:29" },
      { id: "5euZi4tn71k", title: "Shorts and Reels Editing | The Lecture Room", length: "0:21" },
      { id: "CR7KX2xP2Fc", title: "लड़के भी हारते हैं इश्क़ में (MenToo): Poetry by Jai Ojha", length: "2:57" },
    ],
  },
];

export const videoCount = collections.reduce((n, c) => n + c.videos.length, 0);
export const find = (id: string | null) => {
  for (const c of collections) {
    const i = c.videos.findIndex((v) => v.id === id);
    if (i >= 0) return { collection: c, index: i, video: c.videos[i] };
  }
};
export const still = (id: string) => `/assets/videos/${id}.webp`;
export const frame = (id: string) => `/assets/strip/${id}.webp`;
export const youtube = (id: string) => `https://youtu.be/${id}`;
