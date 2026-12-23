import { useEffect, useRef } from "react";

const lists: [string, string[]][] = [
  ["What matters to me", ["A clear brief", "Care in the details", "Honest feedback"]],
  ["What I bring", ["YouTube and long-form video", "Script and story development", "Creative direction", "Production planning", "Team coordination"]],
];

export function About() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) void el.play().catch(() => {}); else el.pause(); });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" data-clip="About" className="border-t border-rule bg-wash">
      <div className="wrap py-20 md:py-28">
        <h2 className="text-4xl md:text-6xl">The person<br />behind the work.</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="max-w-[58ch] space-y-4 text-lg md:text-xl md:leading-relaxed">
            <p>I’m Himanshu, a creative strategist, content creator, and co-founder of TLR Studios. I’ve spent seven years working across storytelling and video.</p>
            <p>I like getting close to a subject, finding the story, and working out how to tell it on screen. Here, I keep a record of the projects I’ve contributed to and make space for my own creative work.</p>
            <p>I share my own content on Instagram and YouTube. For content strategy and production services, my agency, TLR Studios, brings the team and the process together.</p>
          </div>
          <div className="grid content-start gap-8 sm:grid-cols-2">
            {lists.map(([title, items]) => (
              <div key={title}>
                <h3 className="text-lg">{title}</h3>
                <ul className="mt-3 border-t border-rule">{items.map((i) => <li key={i} className="border-b border-rule py-2.5">{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden bg-black text-chalk">
        <video ref={video} src="/assets/himanshuvideo.mp4" poster="/assets/himanshuvideo.jpg" muted loop playsInline preload="none" aria-label="Himanshu editing at night at a desk with two screens" className="aspect-video w-full object-cover md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[68%]" />
        <div className="absolute inset-y-0 left-[32%] hidden w-1/4 bg-gradient-to-r from-black to-transparent md:block" />
        <div className="wrap relative flex flex-col justify-center py-12 md:min-h-[600px]">
          <h2 className="max-w-[13ch] text-4xl md:text-5xl">Strategy is my work. Creating is part of who I am.</h2>
          <p className="mt-6 max-w-[38ch] text-lg text-dim">My work takes me across ideas, scripts, shoots, and edits. Alongside the projects I work on with others, I create and share content of my own. This site brings those parts of my work together.</p>
        </div>
      </div>
    </section>
  );
}
