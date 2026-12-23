import { Check, X } from "lucide-react";
import { Header } from "../components/Frame";
import { Contact } from "../components/Sections";
import { apply, facts, forYou, notForYou, weeks } from "../data/lab";
import { site } from "../data/site";
import { clip, useTitle } from "../lib";

const system = ["Creative direction", "Story structure", "Production workflow", "Service offering"];

function Actions() {
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      <a href={apply} className="btn bg-[#082f2a] text-white hover:bg-desk">Apply for Cohort 01</a>
      <a href={site.calendly} target="_blank" rel="noreferrer" className="btn bg-white/60 text-[#082f2a] hover:bg-white">Book a call</a>
    </div>
  );
}

export function CreativeLab() {
  useTitle("TLR Creative Lab | Himanshu Dadhich");
  return (
    <main>
      <div className="bg-[#a5dcd3] text-[#082f2a]">
        <Header />
        <div className="wrap grid items-end gap-10 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <p className="font-semibold">TLR Creative Lab. Cohort 01 applications open</p>
            <h1 className="mt-4 text-[2.7rem] leading-[1.02] md:text-7xl">Learn the systems behind 7 years of creative experience.</h1>
            <p className="mt-6 max-w-[56ch] text-lg">A 4-week live cohort for early-stage creators and filmmakers who want to turn their creative practice into a focused, sustainable business. Real projects, a clear process, and direct feedback.</p>
            <Actions />
            <p className="mt-4">Limited to 15 creators. Applications open in your email app.</p>
          </div>
          <dl className="border-t border-[#082f2a]/25 text-lg">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[7.5rem_1fr] border-b border-[#082f2a]/25 py-3"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>)}
          </dl>
        </div>
      </div>

      <section id="curriculum" data-clip="Curriculum" className="wrap py-20 md:py-28">
        <h2 className="text-4xl md:text-6xl">Four weeks.<br />A stronger foundation.</h2>
        <p className="mt-5 max-w-[60ch] text-lg text-soft">Each week tackles a different part of your practice. Start with your point of view, develop the work, and finish with a clearer way to offer it to clients.</p>
        <ol className="mt-12 space-y-10">
          {weeks.map((w, i) => (
            <li key={w.title} className="grid gap-6 border-t border-rule pt-10 first:border-0 first:pt-0 lg:grid-cols-[15rem_1.3fr_1fr] lg:gap-10">
              <p className={`self-start rounded-lg p-5 lg:min-h-[150px] ${clip[w.tone]}`}><span className="block">Week {i + 1}</span><span className="mt-1 block text-xl font-semibold leading-snug">{w.theme}</span></p>
              <div>
                <h3 className="text-2xl md:text-3xl">{w.title}</h3>
                <p className="mt-3 max-w-[56ch] text-lg">{w.body}</p>
                <p className="mt-5 text-soft">What you’ll work towards</p>
                <p className="mt-1 text-lg font-semibold leading-snug">{w.result}</p>
              </div>
              <div>
                <h4 className="text-soft">Focus areas</h4>
                <ul className="mt-2 border-t border-rule">{w.focus.map((f) => <li key={f} className="border-b border-rule py-2.5">{f}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="creator-os" data-clip="Your Creator OS" className="bg-desk py-20 text-chalk md:py-28">
        <div className="wrap">
          <h2 className="text-4xl md:text-6xl">A working system.<br />Built around you.</h2>
          <div className="mt-8 grid gap-6 text-lg text-dim lg:grid-cols-2 lg:gap-16">
            <p>Your Creator OS is the set of decisions and working documents you develop through the cohort: your creative direction, a story structure, a production workflow, and a service offer.</p>
            <p>The aim is to leave with a process you can return to when you’re planning a film, reviewing an edit, or speaking with a potential client.</p>
          </div>
          <ul className="mt-10 grid gap-[3px] sm:grid-cols-2 lg:grid-cols-4">
            {system.map((s, i) => <li key={s} className={`rounded-[4px] px-4 py-6 text-lg font-semibold ${clip[weeks[i].tone]}`}>{s}</li>)}
          </ul>
        </div>
      </section>

      <section id="fit" data-clip="Is it a fit?" className="wrap py-20 md:py-28">
        <h2 className="text-4xl md:text-6xl">Bring your work.<br />Be ready to work on it.</h2>
        <p className="mt-5 max-w-[62ch] text-lg text-soft">Plan for 4 to 5 hours each week across live sessions and assignments. There’s space for feedback, but the progress comes from putting it into practice.</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {([["This is for you if:", forYou, Check, "text-[#1c7a6d]"], ["This may not be the right fit if:", notForYou, X, "text-[#b03355]"]] as const).map(([title, items, Icon, tone]) => (
            <div key={title}>
              <h3 className="text-xl">{title}</h3>
              <ul className="mt-3 border-t border-rule">{items.map((t) => <li key={t} className="flex gap-3 border-b border-rule py-3"><Icon aria-hidden="true" className={`mt-1 h-5 w-5 shrink-0 ${tone}`} />{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="guide" data-clip="Your guide" className="bg-wash">
        <div className="wrap grid items-center gap-10 py-20 md:py-28 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
          <img src="/assets/himanshu-studio.webp" alt="Himanshu in a black polo shirt, one hand resting on a chair" width={960} height={1200} loading="lazy" className="w-full rounded-lg" />
          <div>
            <h2 className="text-4xl md:text-6xl">Hi, I’m Himanshu.</h2>
            <div className="mt-6 max-w-[56ch] space-y-4 text-lg">
              <p>I’m a creative strategist, content creator, and co-founder of TLR Studios. This cohort brings together what I’ve learned through 7 years of working on stories, videos, and creative projects.</p>
              <p>We’ll work on the decisions behind the finished piece: what to say, how to make it, and how to build a practice around it. I’ll bring direct feedback to your scripts, edits, and the way you present your work.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" data-clip="Apply" className="bg-[#a5dcd3] py-20 text-[#082f2a] md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl">Ready to build your creative practice?</h2>
            <p className="mt-5 max-w-[56ch] text-lg">We review every application personally to keep the group small and make sure the cohort is a good fit. Share a little about your work, or book an intro call to talk it through.</p>
            <Actions />
            <p className="mt-4 max-w-[56ch]">Apply by email with a link to your work and what you’d like to learn. An application or call does not confirm a place.</p>
          </div>
          <div className="self-end border-t border-[#082f2a]/25 pt-5">
            <h3 className="text-xl">Before you commit</h3>
            <p className="mt-2 text-lg">The exact start date, session timings, and fee are still to be announced. Ask about these when you apply or book a call.</p>
          </div>
        </div>
      </section>
      <Contact />
    </main>
  );
}
