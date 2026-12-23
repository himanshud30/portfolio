import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play, SkipBack } from "lucide-react";
import { Cover } from "./Cover";
import type { Tone } from "../data/site";
import { clip, timecode } from "../lib";

type Shot = {
  label: string;
  len: number;
  tone: Tone;
  caption: string;
  /** Case study to show, or one of the two camera clips. */
  slug?: string;
  camera?: "desk" | "portrait";
};

/** The sequence that plays in the hero. The captions are the process, in order. */
const shots: Shot[] = [
  { label: "desk.mp4", len: 4.5, tone: "blue", caption: "First, I find the story.", camera: "desk" },
  { label: "Startup stories", len: 4, tone: "mango", slug: "startup-stories", caption: "I open with the question people already have." },
  { label: "Explainers", len: 4, tone: "teal", slug: "product-explainers", caption: "I write a script your team can shoot." },
  { label: "BlueStone", len: 3.5, tone: "blue", slug: "bluestone", caption: "I direct it, from the brief to the last check." },
  { label: "Sundarkand", len: 5, tone: "saffron", slug: "sundarkand", caption: "Shot by shot, even when there are 1,086." },
  { label: "you_and_me.mp4", len: 4, tone: "rose", camera: "portrait", caption: "Now, what are we making?" },
];
const starts = shots.map((_, i) => shots.slice(0, i).reduce((a, s) => a + s.len, 0));
const TOTAL = shots.reduce((a, s) => a + s.len, 0);
const at = (t: number) => {
  for (let i = shots.length - 1; i >= 0; i--) if (t >= starts[i]) return i;
  return 0;
};

/** A fixed waveform, so it looks the same on every visit. */
const wave = Array.from({ length: 150 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.23 + 1) + 0.45 * Math.sin(i * 2.7));
  return `M${i * 4 + 1} ${(12 - v * 8).toFixed(1)}V${(12 + v * 8 + 0.6).toFixed(1)}`;
}).join("");

export function Edit({ intro }: { intro: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const time = useRef(0);
  const track = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const code = useRef<HTMLSpanElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const seek = useCallback((t: number) => {
    const next = Math.min(TOTAL - 0.04, Math.max(0, t));
    time.current = next;
    if (head.current) head.current.style.left = `${(next / TOTAL) * 100}%`;
    if (code.current) code.current.textContent = timecode(next);
    const i = at(next);
    setIndex(i);
    if (track.current) {
      track.current.setAttribute("aria-valuenow", next.toFixed(1));
      track.current.setAttribute("aria-valuetext", `${timecode(next)}, ${shots[i].label}`);
    }
  }, []);

  useEffect(() => {
    if (!playing) {
      video.current?.pause();
      return;
    }
    void video.current?.play().catch(() => {});
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (root.current) io.observe(root.current);
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (visible) seek(time.current + dt >= TOTAL - 0.05 ? 0 : time.current + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [playing, seek]);

  const drag = (e: React.PointerEvent) => {
    const box = track.current?.getBoundingClientRect();
    if (box) seek(((e.clientX - box.left) / box.width) * TOTAL);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5 }[e.key];
    if (step) seek(time.current + step);
    else if (e.key === "Home") seek(0);
    else if (e.key === "End") seek(TOTAL);
    else return;
    e.preventDefault();
    setPlaying(false);
  };

  const shot = shots[index];

  return (
    <div ref={root}>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.12fr] lg:gap-12">
        <div>{intro}</div>

        {/* Program monitor */}
        <figure className="overflow-hidden rounded-lg border border-groove bg-black">
          <div className="relative aspect-[16/10]">
            {shots.map((s, i) => (
              <div key={s.label} className={`absolute inset-0 ${i === index ? "" : "invisible"}`}>
                {s.slug && <Cover slug={s.slug} className="h-full w-full" />}
                {s.camera === "desk" && (
                  <video ref={video} className="h-full w-full object-cover" src="/assets/desk.mp4" poster="/assets/desk-poster.jpg" muted loop playsInline preload="auto" aria-label="Himanshu working at a desk with two screens at night" />
                )}
                {s.camera === "portrait" && (
                  <img className="h-full w-full object-cover" src="/assets/portrait-wide.webp" alt="Himanshu in sunglasses in front of a sandstone wall" />
                )}
              </div>
            ))}
          </div>
          <figcaption className="flex min-h-[3.5rem] items-center justify-between gap-4 border-t border-groove bg-panel px-4 py-2 text-[1rem] leading-snug text-chalk">
            <span>{shot.caption}</span>
            {shot.slug && (
              <Link to={`/work/${shot.slug}`} className="shrink-0 whitespace-nowrap py-2 font-semibold text-[#8fc0ff] underline-offset-4 hover:underline">
                See the project
              </Link>
            )}
          </figcaption>
        </figure>
      </div>

      {/* Timeline */}
      <div className="mt-8 overflow-hidden rounded-lg border border-groove bg-panel">
        <div className="flex items-center gap-1 border-b border-groove px-2">
          <button type="button" onClick={() => seek(0)} aria-label="Back to start" className="grid h-11 w-11 place-items-center text-dim hover:text-chalk">
            <SkipBack className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"} className="grid h-11 w-11 place-items-center text-chalk">
            {playing ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="h-5 w-5" fill="currentColor" />}
          </button>
          <span ref={code} className="tc ml-1 font-semibold text-[#8fc0ff]">00:00:00:00</span>
          <span className="ml-auto hidden pr-2 text-[0.95rem] text-dim sm:inline">Drag the playhead</span>
        </div>

        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label="Scrub through the reel"
          aria-valuemin={0}
          aria-valuemax={TOTAL}
          aria-valuenow={0}
          onKeyDown={onKey}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setPlaying(false);
            drag(e);
          }}
          onPointerMove={(e) => { if (e.buttons) drag(e); }}
          className="relative mx-3 cursor-ew-resize focus-visible:outline-offset-[-2px] touch-pan-y select-none pb-3 pt-6 md:mx-4"
        >
          <div className="absolute inset-x-0 top-0 h-5 border-b border-groove [background:repeating-linear-gradient(90deg,theme(colors.groove)_0_1px,transparent_1px_4%)]" />
          <div className="flex gap-[2px]">
            {shots.map((s, i) => (
              <div key={s.label} style={{ flex: `${s.len} 0 0` }} className="min-w-0">
                <div className={`flex h-12 items-center overflow-hidden rounded-[3px] px-2 text-[0.9rem] font-semibold md:h-14 ${clip[s.tone]} ${i === index ? "" : "opacity-60"}`}>
                  <span className="hidden truncate md:inline">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 600 24" preserveAspectRatio="none" className="mt-[3px] h-8 w-full rounded-[3px] bg-[#1d3b36]" aria-hidden="true">
            <path d={wave} stroke="#5fc4b1" strokeWidth="1.6" />
          </svg>
          <div ref={head} className="pointer-events-none absolute bottom-0 left-0 top-0 w-[2px] -translate-x-1/2 bg-playlit">
            <span className="absolute -left-[6px] top-0 h-4 w-[14px] rounded-b-[7px] rounded-t-[2px] bg-playlit" />
          </div>
        </div>
      </div>
    </div>
  );
}
