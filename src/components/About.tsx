import { clients, experience, skills } from "../data/site";
import { clip } from "../lib";

const numbers: [string, string][] = [
  ["6+ years", "making content for brands, startups and creators"],
  ["50M+ views", "across YouTube, Instagram and campaigns"],
  ["40+ clients", "from funded startups to creators"],
  ["₹70L+ a year", "in revenue at TLR Studios, which I co-founded"],
];

export function About() {
  return (
    <section id="about" data-clip="About" className="wrap py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <h2 className="text-4xl md:text-5xl">Hi, I'm Himanshu.</h2>
          <div className="mt-6 max-w-[60ch] space-y-4 text-lg">
            <p>I studied computer science in Jodhpur, organised a 24-hour hackathon for 300+ people, and then moved into video. I've been making content for a living since 2019.</p>
            <p>I've run a studio, led teams, and worked inside a brand. That's why I care about both halves of the job: the document where an idea gets clear, and the timeline where it either holds up or doesn't.</p>
            <p>Most of my work now is with consumer brands and founders who have something good to say and need a steady way to say it.</p>
          </div>
          <dl className="mt-10 border-t border-rule">
            {numbers.map(([k, v]) => (
              <div key={k} className="grid gap-x-4 border-b border-rule py-3.5 sm:grid-cols-[10rem_1fr]">
                <dt className="num font-semibold">{k}</dt><dd className="text-soft">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <img src="/assets/desk.webp" width={1300} height={1032} loading="lazy" alt="Himanshu writing in a notebook, with a script open on one screen and Premiere Pro on the other" className="h-full max-h-[640px] w-full rounded-lg object-cover object-left" />
      </div>

      <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="text-2xl">Where I've worked</h3>
          <ul className="mt-5 border-t border-rule">
            {experience.map((e) => (
              <li key={e.what} className="grid gap-x-4 border-b border-rule py-3.5 sm:grid-cols-[8.5rem_1fr]">
                <span className="num text-soft">{e.when}</span>
                <span><span className="font-semibold">{e.what}</span><span className="block text-soft">{e.role}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl">What I'm good at</h3>
          <dl className="mt-5 border-t border-rule">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-x-4 gap-y-2 border-b border-rule py-3.5 sm:grid-cols-[4.5rem_1fr]">
                <dt className="text-soft">{s.group}</dt>
                <dd className="flex flex-wrap gap-1.5">{s.items.map((i) => <span key={i} className={`tag ${clip[s.tone]}`}>{i}</span>)}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-12 text-2xl">Who I've made things for</h3>
          <p className="mt-4 text-lg leading-relaxed">{clients.join(", ")}.</p>
        </div>
      </div>
    </section>
  );
}
