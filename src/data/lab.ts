import { site } from "./site";
import type { Tone } from "./site";

export const weeks: { theme: string; title: string; body: string; focus: string[]; result: string; tone: Tone }[] = [
  {
    theme: "Find your point of view",
    title: "Positioning & creative voice",
    body: "Look closely at the work you make and the perspective behind it. Define a direction that feels specific to you, with enough room to keep exploring.",
    focus: ["Audit of your current work", "The Creative POV Matrix", "Finding stories in ordinary places"],
    result: "A clearer creative direction and a set of ideas to develop.",
    tone: "blue",
  },
  {
    theme: "Give the story structure",
    title: "Storytelling & scripting architecture",
    body: "Build a narrative that gives people a reason to keep watching. Work through the script, pacing, and emotional choices that carry an idea from the opening to the final frame.",
    focus: ["Scriptwriting for video", "Pacing and retention rhythm", "Emotional tone and soundscapes"],
    result: "A script and story structure ready to take into production.",
    tone: "mango",
  },
  {
    theme: "Make with what you have",
    title: "Lean production & editorial craft",
    body: "Make deliberate choices with accessible gear. Explore shot selection, lighting, editing rhythm, and the way colour and sound change the feeling of a film.",
    focus: ["Camera and lighting essentials", "The editorial edit workflow", "Colour grading and sound design"],
    result: "A production and editing workflow you can use on your next project.",
    tone: "teal",
  },
  {
    theme: "Build a practice that lasts",
    title: "Packaging, pricing & the creator business",
    body: "Work out how to explain the value of your craft, shape a clear offer, and have better conversations with clients. Discuss pricing, pitching, and protecting your creative scope.",
    focus: ["Structuring creative service packages", "Attracting and approaching clients", "Retainers and fixed-scope projects"],
    result: "A service offer, pricing approach, and plan for client conversations.",
    tone: "violet",
  },
];

export const facts: [string, string][] = [
  ["Format", "4 weeks live"],
  ["Cohort size", "Max 15 creators"],
  ["Sessions", "2 live sessions a week"],
  ["Outcome", "Your Creator OS"],
];

export const forYou = [
  "You make videos or films and want to develop a more focused creative practice.",
  "You want to build an audience and client relationships around the work you care about.",
  "You’re ready for direct feedback on your scripts, edits, and service offerings.",
  "You value craft and are willing to film, write, edit, and revise.",
];

export const notForYou = [
  "You’re looking for guaranteed virality, quick income, or automated content shortcuts.",
  "You want to watch the sessions without making or revising work of your own.",
  "You cannot set aside 4 to 5 hours each week for live sessions and assignments.",
];

const letter = `Hi Himanshu,

I’d like to apply for Cohort 01 at TLR Creative Lab.

Name:
Portfolio or social links:
Tell me about your current creative work:
What would you like to work on during the cohort?
Can you commit 4 to 5 hours each week?

Please share the start date, session timings, and fee details.

Thank you!`;
export const apply = `mailto:${site.email}?subject=${encodeURIComponent("TLR Creative Lab: Cohort 01 application")}&body=${encodeURIComponent(letter)}`;
