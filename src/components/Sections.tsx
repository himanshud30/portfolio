import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { facts, weeks } from "../data/lab";
import { site, whatsapp } from "../data/site";
import { clip } from "../lib";
import { WhatsAppIcon } from "./WhatsApp";

/** The four weeks as clips on a track. */
export function Weeks() {
  return (
    <ol className="grid gap-[3px] rounded-lg bg-desk p-3 sm:grid-cols-2 lg:grid-cols-4">
      {weeks.map((w, i) => (
        <li key={w.title} className={`rounded-[4px] p-4 lg:min-h-[130px] ${clip[w.tone]}`}>
          <span className="block">Week {i + 1}</span>
          <span className="mt-1 block text-lg font-semibold leading-snug">{w.theme}</span>
        </li>
      ))}
    </ol>
  );
}

export function Lab() {
  return (
    <section id="lab" data-clip="Creative Lab" className="bg-[#a5dcd3] py-20 text-[#082f2a] md:py-28">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <p className="font-semibold">Cohort 01, applications open</p>
            <h2 className="mt-2 text-4xl md:text-6xl">TLR Creative Lab.</h2>
            <p className="mt-5 max-w-[54ch] text-lg">A 4-week live cohort for early-stage creators and filmmakers. Develop your voice, sharpen your craft, and build a more focused creative practice. Limited to 15 creators.</p>
          </div>
          <dl className="border-t border-[#082f2a]/25">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[7.5rem_1fr] border-b border-[#082f2a]/25 py-2.5"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>)}
          </dl>
        </div>
        <div className="mt-10"><Weeks /></div>
        <Link to="/creative-lab" className="btn mt-8 bg-[#082f2a] text-white hover:bg-desk">Explore Cohort 01 <ArrowRight className="h-5 w-5" /></Link>
      </div>
    </section>
  );
}

export function Studio() {
  return (
    <section id="studio" data-clip="TLR Studios" className="wrap grid items-center gap-10 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
      <img src="/assets/tlr-logo.webp" alt="TLR" width={539} height={319} loading="lazy" className="w-full max-w-[460px]" />
      <div>
        <h2 className="text-4xl md:text-5xl">For your next project, meet TLR Studios.</h2>
        <p className="mt-5 max-w-[54ch] text-lg">TLR Studios is the agency I co-founded. We provide end-to-end content solutions, from strategy and scripting to production, editing, and delivery. Visit TLR to explore our services and discuss your project.</p>
        <a href={site.tlr} target="_blank" rel="noreferrer" className="btn btn-play mt-7">Explore TLR services <ArrowUpRight className="h-5 w-5" /></a>
        <p className="mt-4 text-soft">Service enquiries and production briefs go through TLR Studios.</p>
      </div>
    </section>
  );
}

const channels = [
  ["Instagram", "@himanshud30", "See what I’m sharing", site.instagram, "bg-[#f4c0cd] text-[#5b1730]"],
  ["YouTube", "@himanshudadhich2785", "Watch my videos", site.youtube, "bg-[#f5cf8e] text-[#4a2f05]"],
];

export function Channels() {
  return (
    <section id="channels" data-clip="My channels" className="border-t border-rule">
      <div className="wrap grid gap-6 py-16 md:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
        <h2 className="text-4xl md:text-6xl">I create for<br />myself, too.</h2>
        <p className="max-w-[46ch] text-lg text-soft">This portfolio is a record of my work. Instagram and YouTube are where I share my own content. Come take a look.</p>
      </div>
      <div className="grid md:grid-cols-2">
        {channels.map(([name, handle, line, href, tone]) => (
          <a key={name} href={href} target="_blank" rel="noreferrer" className={`group flex min-h-[230px] flex-col justify-between gap-8 p-6 md:min-h-[290px] md:p-10 ${tone}`}>
            <span className="flex items-start justify-between text-4xl font-semibold tracking-[-0.022em] md:text-5xl">{name}<ArrowUpRight className="h-9 w-9 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></span>
            <span className="text-lg"><span className="block font-semibold">{handle}</span>{line}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" data-clip="Contact" className="bg-desk pb-[110px] pt-20 text-chalk md:pt-28">
      <div className="wrap">
        <h2 className="text-5xl md:text-7xl">Let’s stay in touch.</h2>
        <p className="mt-5 max-w-[50ch] text-lg text-dim">For creator collaborations, conversations, or just to say hello, you can reach me here.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.calendly} target="_blank" rel="noreferrer" className="btn btn-play">Book a call</a>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-dark"><WhatsAppIcon /> WhatsApp</a>
        </div>
        <a href={`mailto:${site.email}`} className="mt-10 inline-block break-all text-2xl font-semibold tracking-[-0.02em] text-[#8fc0ff] underline-offset-8 hover:underline md:text-4xl">{site.email}</a>
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-groove pt-5 text-dim">
          <p>© 2026 Himanshu Dadhich</p>
          <ul className="flex flex-wrap gap-x-6">
            {[["Instagram", site.instagram], ["YouTube", site.youtube], ["LinkedIn", site.linkedin], ["TLR Studios", site.tlr]].map(([k, v]) => (
              <li key={k}><a href={v} target="_blank" rel="noreferrer" className="inline-block py-2.5 hover:text-chalk">{k}</a></li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
}
