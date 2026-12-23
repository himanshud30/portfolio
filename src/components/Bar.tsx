import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { whatsappLink } from "../data/site";
import type { Tone } from "../data/site";
import { clip } from "../lib";
import { WhatsAppIcon } from "./WhatsApp";

type Part = { id: string; label: string; size: number };
const tones: Tone[] = ["blue", "mango", "teal", "violet", "rose", "saffron"];

/**
 * The page as a sequence. Every element with `data-clip` becomes a clip as long
 * as its section, and the playhead follows the scroll position.
 */
export function Bar() {
  const { pathname } = useLocation();
  const [parts, setParts] = useState<Part[]>([]);
  const [hidden, setHidden] = useState(pathname === "/");
  const head = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let top = 0;
    let end = 1;
    const place = () => {
      const p = (window.scrollY + window.innerHeight * 0.4 - top) / (end - top);
      if (head.current) head.current.style.left = `${Math.min(1, Math.max(0, p)) * 100}%`;
      setHidden(pathname === "/" && window.scrollY + window.innerHeight * 0.6 < top);
    };
    const measure = () => {
      const els = [...document.querySelectorAll<HTMLElement>("[data-clip]")];
      if (els.length) {
        const y = els.map((el) => el.getBoundingClientRect().top + window.scrollY);
        const last = els[els.length - 1];
        top = y[0];
        end = y[y.length - 1] + last.offsetHeight;
        const next = els.map((el, i) => ({ id: el.id, label: el.dataset.clip ?? "", size: Math.round((y[i + 1] ?? end) - y[i]) }));
        setParts((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
      } else {
        setParts([]);
      }
      place();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", place);
    };
  }, [pathname]);

  return (
    <div
      inert={hidden}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-groove bg-panel text-chalk transition-transform duration-300 ${hidden ? "translate-y-full" : ""}`}
    >
      <div className="flex h-[60px] items-center gap-2 px-3 md:gap-4 md:px-5">
        <nav aria-label="Sections of this page" className="relative min-w-0 flex-1">
          <div className="flex gap-[2px]">
            {parts.map((p, i) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                aria-label={p.label}
                style={{ flex: `${p.size} 0 0` }}
                className={`flex h-10 min-w-0 items-center overflow-hidden rounded-[3px] px-2 text-[0.9rem] font-semibold opacity-90 hover:opacity-100 ${clip[tones[i % tones.length]]}`}
              >
                <span className="hidden truncate md:inline">{p.label}</span>
              </a>
            ))}
          </div>
          {!parts.length && <Link to="/#offers" className="inline-block py-2 text-dim hover:text-chalk">All five offers</Link>}
          <span ref={head} hidden={!parts.length} className="pointer-events-none absolute -bottom-1 -top-1 left-0 w-[2px] -translate-x-1/2 bg-playlit">
            <span className="absolute -left-[4px] -top-0.5 h-2.5 w-[10px] rounded-b-[5px] rounded-t-[1px] bg-playlit" />
          </span>
        </nav>
        <a href={whatsappLink("Hi Himanshu, I found you through your website.")} target="_blank" rel="noreferrer" className="btn btn-dark min-h-[44px] shrink-0 px-3" aria-label="Message on WhatsApp">
          <WhatsAppIcon />
          <span className="hidden lg:inline">WhatsApp</span>
        </a>
        <Link to="/#book" className="btn btn-play min-h-[44px] shrink-0 whitespace-nowrap px-4">Book a call</Link>
      </div>
    </div>
  );
}
