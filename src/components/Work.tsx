import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { collections, frame, still, videoCount } from "../data/videos";
import type { Video } from "../data/videos";
import { clip, tones, useOpenVideo } from "../lib";

const views = ["Gallery", "Board", "Table"] as const;
type View = (typeof views)[number];

export function Work() {
  const [view, setView] = useState<View>("Gallery");
  const [params, set] = useSearchParams();
  const open = useOpenVideo();
  const n = Math.max(0, collections.findIndex((c) => c.id === params.get("series")));
  const chosen = collections[n];

  return (
    <section id="work" data-clip="Videos" className="wrap py-20 md:py-28">
      <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <h2 className="text-4xl md:text-6xl">Different formats.<br />Plenty of stories.</h2>
        <p className="max-w-[52ch] text-lg text-soft">A catalogue of projects I’ve contributed to, grouped by subject and format. {collections.length} collections, {videoCount} videos.</p>
      </div>

      <div className="mt-10 flex gap-1 border-b border-rule" role="group" aria-label="Choose a view">
        {views.map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`-mb-px min-h-[44px] border-b-2 px-3 font-semibold transition-colors ${view === v ? "border-ink text-ink" : "border-transparent text-soft hover:text-ink"}`}>{v}</button>
        ))}
      </div>

      {view === "Gallery" && (
        <>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose a collection">
            {collections.map((c, i) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={i === n}
                onClick={() => set((p) => { p.set("series", c.id); return p; }, { replace: true, state: { keepScroll: true } })}
                className={`min-h-[44px] rounded-md px-3 font-semibold transition-colors ${i === n ? clip[tones[i]] : "bg-wash text-soft hover:text-ink"}`}
              >
                {c.title} <span className="num font-normal">{c.videos.length}</span>
              </button>
            ))}
          </div>
          <p className="mt-5 text-lg text-soft">{chosen.description}</p>
          <ul key={chosen.id} className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {chosen.videos.map((v, i) => (
              <li key={v.id} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}><Card v={v} big={i === 0} onOpen={open} /></li>
            ))}
          </ul>
        </>
      )}

      {view === "Board" && (
        <div className="scroller -mx-5 mt-6 flex gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Videos by collection">
          {collections.map((c, i) => (
            <div key={c.id} className="w-[260px] shrink-0 rounded-lg bg-wash p-3">
              <h3 className="flex items-center justify-between text-base"><span className={`tag ${clip[tones[i]]}`}>{c.title}</span><span className="num font-normal text-soft">{c.videos.length}</span></h3>
              <ul className="mt-3 space-y-2">
                {c.videos.map((v) => (
                  <li key={v.id}>
                    <button type="button" onClick={() => open(v.id)} className="w-full overflow-hidden rounded-md border border-rule bg-paper text-left transition-shadow hover:shadow-md">
                      <img src={still(v.id)} alt="" width={800} height={450} loading="lazy" className="w-full" />
                      <span className="block p-2.5 text-[0.95rem] font-semibold leading-snug">{v.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {view === "Table" && (
        <table className="mt-4 w-full text-left">
          <thead><tr className="border-b border-rule text-soft"><th className="py-2.5 font-normal">Video</th><th className="hidden py-2.5 font-normal md:table-cell">Collection</th><th className="py-2.5 text-right font-normal">Length</th></tr></thead>
          <tbody>
            {collections.flatMap((c, i) => c.videos.map((v) => (
              <tr key={v.id} className="border-b border-rule hover:bg-wash">
                <td className="py-2 pr-4">
                  <button type="button" onClick={() => open(v.id)} className="flex items-center gap-3 text-left font-semibold leading-snug underline-offset-4 hover:underline">
                    <img src={frame(v.id)} alt="" width={80} height={45} loading="lazy" className="w-16 shrink-0 rounded md:w-20" />{v.title}
                  </button>
                </td>
                <td className="hidden py-2 pr-4 md:table-cell"><span className={`tag ${clip[tones[i]]}`}>{c.title}</span></td>
                <td className="num py-2 text-right text-soft">{v.length}</td>
              </tr>
            )))}
          </tbody>
        </table>
      )}
    </section>
  );
}

function Card({ v, big, onOpen }: { v: Video; big: boolean; onOpen: (id: string) => void }) {
  return (
    <button type="button" onClick={() => onOpen(v.id)} className="group block w-full text-left">
      <span className="relative block overflow-hidden rounded-lg bg-wash">
        <img src={still(v.id)} alt="" width={800} height={450} loading="lazy" className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="tc absolute bottom-2.5 right-2.5 rounded bg-desk/90 px-1.5 text-[0.9rem] leading-6 text-chalk">{v.length}</span>
      </span>
      <span className={`mt-3 block font-semibold leading-snug tracking-[-0.01em] underline-offset-4 group-hover:underline ${big ? "text-2xl" : "text-lg"}`}>{v.title}</span>
    </button>
  );
}
