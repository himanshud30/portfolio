import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack } from "lucide-react";
import { collections, frame, still } from "../data/videos";
import { clip, timecode, tones, useOpenVideo } from "../lib";

/** How long each video stays on the monitor, in seconds. */
const HOLD = 1.6;
const shots = collections.flatMap((c, n) => c.videos.map((v) => ({ ...v, collection: c.title, tone: tones[n] })));
const TOTAL = shots.length * HOLD;
const at = (t: number) => Math.min(shots.length - 1, Math.floor(t / HOLD));

/** A fixed waveform, so it looks the same on every visit. */
const wave = Array.from({ length: 150 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.23 + 1) + 0.45 * Math.sin(i * 2.7));
  return `M${i * 4 + 1} ${(12 - v * 8).toFixed(1)}V${(12 + v * 8 + 0.6).toFixed(1)}`;
}).join("");

/** Every video as one sequence: a monitor, the person who made it, and a timeline to drag. */
export function Edit({ intro }: { intro: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const open = useOpenVideo();
  const time = useRef(0);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const code = useRef<HTMLSpanElement>(null);

  const seek = useCallback((t: number) => {
    const next = Math.min(TOTAL - 0.04, Math.max(0, t));
    time.current = next;
    if (head.current) head.current.style.left = `${(next / TOTAL) * 100}%`;
    if (code.current) code.current.textContent = timecode(next);
    const i = at(next);
    setIndex(i);
    track.current?.setAttribute("aria-valuenow", next.toFixed(1));
    track.current?.setAttribute("aria-valuetext", shots[i].title);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (root.current) io.observe(root.current);
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (visible && !document.querySelector("dialog[open]")) seek(time.current + dt >= TOTAL - 0.05 ? 0 : time.current + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [playing, seek]);

  // Have the next two stills ready before the playhead gets there.
  useEffect(() => {
    for (const s of shots.slice(index + 1, index + 3)) new Image().src = still(s.id);
  }, [index]);

  const drag = (e: React.PointerEvent) => {
    const box = track.current?.getBoundingClientRect();
    if (box) seek(((e.clientX - box.left) / box.width) * TOTAL);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: HOLD, ArrowUp: HOLD, ArrowLeft: -HOLD, ArrowDown: -HOLD }[e.key];
    if (step) seek(time.current + step);
    else if (e.key === "Home") seek(0);
    else if (e.key === "End") seek(TOTAL);
    else if (e.key === "Enter") open(shot.id);
    else return;
    e.preventDefault();
    setPlaying(false);
  };

  const shot = shots[index];

  return (
    <div ref={root}>
      <div className="wrap-wide relative lg:h-[clamp(430px,calc(100svh-330px),580px)]">
        <div className="relative z-20 pt-4 lg:w-[43%] lg:pt-[clamp(0.5rem,4vh,3rem)]">{intro}</div>

        <div className="relative mt-8 h-[78vw] sm:h-[62vw] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
          <button
            type="button"
            onClick={() => open(shot.id)}
            aria-label={`Watch ${shot.title}`}
            className="group absolute bottom-6 right-0 aspect-video w-[74%] overflow-hidden rounded-lg border-[6px] border-desk bg-desk shadow-[0_24px_50px_-18px_rgb(21_41_92/0.55)] lg:bottom-auto lg:right-8 lg:top-[clamp(0.5rem,4vh,3rem)] lg:w-[45%]"
          >
            <img src={frame(shot.id)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <img key={shot.id} src={still(shot.id)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-play text-white transition-transform group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            </span>
          </button>
          <img
            src="/assets/himanshu.webp"
            width={781}
            height={1200}
            alt="Himanshu in a black polo shirt, one hand resting on a chair"
            className="pointer-events-none absolute bottom-0 left-[-3%] z-10 h-full w-auto max-w-none lg:left-[36.5%] lg:h-[97%]"
          />
        </div>
      </div>

      <div className="relative z-20 bg-desk text-chalk">
        <div className="wrap-wide pb-6 pt-1">
          <div className="flex min-h-[56px] items-center gap-1">
            <button type="button" onClick={() => seek(0)} aria-label="Back to start" className="-ml-3 hidden h-11 w-11 place-items-center text-dim hover:text-chalk sm:grid">
              <SkipBack className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"} className="-ml-3 grid h-11 w-11 shrink-0 place-items-center sm:ml-0">
              {playing ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="h-5 w-5" fill="currentColor" />}
            </button>
            <span ref={code} className="tc hidden shrink-0 font-semibold text-[#8fc0ff] sm:inline">00:00:00:00</span>
            <span className="min-w-0 flex-1 truncate sm:pl-4">{shot.title}</span>
            <button type="button" onClick={() => open(shot.id)} className="shrink-0 px-2 py-2.5 font-semibold text-[#8fc0ff] underline-offset-4 hover:underline">Watch</button>
          </div>

          <div
            ref={track}
            role="slider"
            tabIndex={0}
            aria-label="Scrub through all the videos"
            aria-valuemin={0}
            aria-valuemax={TOTAL}
            aria-valuenow={0}
            aria-valuetext={shots[0].title}
            onKeyDown={onKey}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setPlaying(false);
              drag(e);
            }}
            onPointerMove={(e) => { if (e.buttons) drag(e); }}
            className="relative cursor-ew-resize touch-pan-y select-none pt-5"
          >
            <div className="absolute inset-x-0 top-0 h-4 border-b border-groove [background:repeating-linear-gradient(90deg,theme(colors.groove)_0_1px,transparent_1px_2.381%)]" />
            <div className="flex gap-[3px]">
              {collections.map((c, n) => (
                <div key={c.id} style={{ flex: `${c.videos.length} 0 0` }} className={`min-w-0 overflow-hidden rounded-[4px] ${clip[tones[n]]}`}>
                  <p className="hidden h-6 truncate px-2 text-[0.85rem] font-semibold leading-6 md:block">{c.title}</p>
                  <div className="flex h-12 border-2 border-current md:border-t-0">
                    {c.videos.map((v) => (
                      <img key={v.id} src={frame(v.id)} alt="" draggable={false} className={`h-full min-w-0 flex-1 object-cover transition-opacity ${v.id === shot.id ? "" : "opacity-70"}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <svg viewBox="0 0 600 24" preserveAspectRatio="none" className="mt-[3px] h-6 w-full rounded-[4px] bg-[#1d3b36]" aria-hidden="true">
              <path d={wave} stroke="#5fc4b1" strokeWidth="1.6" />
            </svg>
            <div ref={head} className="pointer-events-none absolute bottom-0 left-0 top-0 w-[2px] -translate-x-1/2 bg-playlit">
              <span className="absolute -left-[6px] top-0 h-4 w-[14px] rounded-b-[7px] rounded-t-[2px] bg-playlit" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
