import { useState } from "react";
import { Link } from "react-router-dom";
import { cases, background } from "../data/work";
import { clip } from "../lib";
import { Cover } from "./Cover";

const views = ["Gallery", "Table", "Timeline"] as const;
type View = (typeof views)[number];

export function Work() {
  const [view, setView] = useState<View>("Gallery");

  return (
    <section id="work" data-clip="Work" className="wrap py-20 md:py-28">
      <h2 className="text-4xl md:text-5xl">Work</h2>
      <p className="mt-4 max-w-[58ch] text-lg text-soft">
        Six projects: a studio, a brand, a film, a channel, a set of explainers and a series of my own. Switch the view to see them the way I'd plan them or the way I'd cut them.
      </p>

      <div className="mt-8 flex gap-1 border-b border-rule" role="group" aria-label="Choose a view">
        {views.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={`-mb-px min-h-[44px] border-b-2 px-3 font-semibold transition-colors ${view === v ? "border-ink text-ink" : "border-transparent text-soft hover:text-ink"}`}
          >
            {v}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {view === "Gallery" && <Gallery />}
        {view === "Table" && <Table />}
        {view === "Timeline" && <Timeline />}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {cases.map((c) => (
        <li key={c.slug}>
          <Link to={`/work/${c.slug}`} className="group block">
            <Cover slug={c.slug} className="rounded-lg transition-transform duration-300 group-hover:-translate-y-1" />
            <h3 className="mt-4 text-[1.3rem] underline-offset-4 group-hover:underline">{c.title}</h3>
            <p className="mt-2 text-soft">{c.line}</p>
            <p className="mt-3"><span className={`tag ${clip[c.tone]}`}>{c.type}</span></p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Table() {
  return (
    <div className="scroller -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
      <table className="w-full min-w-[760px] text-left">
        <thead>
          <tr className="border-b border-rule text-soft">
            {["Project", "Client", "Type", "My role", "When"].map((h) => <th key={h} className="py-2.5 pr-5 font-normal">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {cases.map((c) => (
            <tr key={c.slug} className="border-b border-rule align-top hover:bg-wash">
              <td className="py-3.5 pr-5"><Link to={`/work/${c.slug}`} className="link font-semibold">{c.title}</Link></td>
              <td className="py-3.5 pr-5">{c.client}</td>
              <td className="py-3.5 pr-5"><span className={`tag ${clip[c.tone]}`}>{c.type}</span></td>
              <td className="py-3.5 pr-5">{c.role}</td>
              <td className="whitespace-nowrap py-3.5">{c.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FROM = 2019.5;
const TO = 2027;
const pos = ([a, b]: [number, number]) => ({ left: `${((a - FROM) / (TO - FROM)) * 100}%`, width: `${((b - a) / (TO - FROM)) * 100}%` });

function Timeline() {
  const rows = [...cases].sort((a, b) => a.span[0] - b.span[0]);
  return (
    <div className="scroller overflow-x-auto rounded-lg border border-groove bg-panel text-chalk">
      <div className="min-w-[820px] px-4 pb-5">
        <div className="num relative h-10 border-b border-groove text-[0.95rem] text-dim">
          {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => (
            <span key={y} className="absolute top-2 border-l border-groove pl-2" style={{ left: pos([y, y]).left }}>{y}</span>
          ))}
        </div>
        <div className="relative mt-3 h-11">
          {background.map((b) => (
            <span key={b.label} style={pos(b.span)} className="absolute inset-y-0 flex items-center overflow-hidden rounded-[3px] border-r-2 border-panel bg-groove px-3 font-semibold text-chalk">
              <span className="truncate">{b.label}</span>
            </span>
          ))}
        </div>
        {rows.map((c) => {
          // Clips that are too short for their name carry it on the left.
          const short = c.span[1] - c.span[0] < 2.5;
          return (
            <Link key={c.slug} to={`/work/${c.slug}`} className="group relative mt-1.5 block h-11">
              <span style={pos(c.span)} className={`absolute inset-y-0 flex items-center rounded-[3px] px-3 font-semibold group-hover:brightness-110 ${clip[c.tone]}`}>
                {!short && <span className="truncate">{c.title}</span>}
              </span>
              {short && (
                <span className="absolute inset-y-0 flex items-center pr-3 font-semibold underline-offset-4 group-hover:underline" style={{ right: `${100 - parseFloat(pos(c.span).left)}%` }}>
                  {c.title}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
