import { useEffect, useRef } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { collections, find, frame, youtube } from "../data/videos";
import { clip, keep, tones } from "../lib";

export function Player() {
  const [params, set] = useSearchParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const hit = find(params.get("video"));
  const id = hit?.video.id;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (id && !d.open) d.showModal();
    if (!id && d.open) d.close();
    document.documentElement.style.overflow = id ? "hidden" : "";
    d.scrollTo({ top: 0 });
    return () => { document.documentElement.style.overflow = ""; };
  }, [id]);

  const close = () => {
    if ((state as { peek?: boolean } | null)?.peek) navigate(-1);
    else set((p) => { p.delete("video"); return p; }, { ...keep, replace: true });
  };
  const go = (next: string) => set((p) => { p.set("video", next); return p; }, { ...keep, replace: true, state: state ?? { keepScroll: true } });

  return (
    <dialog
      ref={dialog}
      className="peek"
      aria-label={hit?.video.title}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      {hit && (
        <div className="min-h-full px-5 pb-10 pt-3 md:px-8">
          <div className="flex items-center justify-between">
            <button type="button" onClick={close} className="-ml-3 inline-flex min-h-[44px] items-center gap-2 px-3 text-soft hover:text-ink"><X className="h-5 w-5" /> Close</button>
            <a href={youtube(hit.video.id)} target="_blank" rel="noreferrer" className="-mr-3 inline-flex min-h-[44px] items-center gap-1.5 px-3 text-soft hover:text-ink">Watch on YouTube <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-2 aspect-video overflow-hidden rounded-lg bg-desk">
            <iframe
              key={hit.video.id}
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${hit.video.id}?autoplay=1&rel=0`}
              title={hit.video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <h2 className="mt-6 text-2xl md:text-3xl">{hit.video.title}</h2>
          <dl className="mt-5 border-t border-rule">
            <div className="grid grid-cols-[7rem_1fr] border-b border-rule py-2.5">
              <dt className="text-soft">Collection</dt>
              <dd><span className={`tag ${clip[tones[collections.indexOf(hit.collection)]]}`}>{hit.collection.title}</span></dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] border-b border-rule py-2.5"><dt className="text-soft">Length</dt><dd className="num">{hit.video.length}</dd></div>
          </dl>
          <div className="mt-8 flex items-center justify-between">
            <h3 className="text-xl">In this collection</h3>
            <div className="flex">
              <button type="button" aria-label="Previous video" disabled={hit.index === 0} onClick={() => go(hit.collection.videos[hit.index - 1].id)} className="grid h-11 w-11 place-items-center disabled:opacity-30"><ChevronLeft /></button>
              <button type="button" aria-label="Next video" disabled={hit.index === hit.collection.videos.length - 1} onClick={() => go(hit.collection.videos[hit.index + 1].id)} className="grid h-11 w-11 place-items-center disabled:opacity-30"><ChevronRight /></button>
            </div>
          </div>
          <ol className="mt-2">
            {hit.collection.videos.map((v) => (
              <li key={v.id}>
                <button type="button" onClick={() => go(v.id)} aria-current={v.id === id} className={`-mx-2 flex w-[calc(100%+1rem)] items-center gap-4 rounded-md p-2 text-left ${v.id === id ? "bg-wash font-semibold" : "hover:bg-wash"}`}>
                  <img src={frame(v.id)} alt="" width={96} height={54} className="w-24 shrink-0 rounded" />
                  <span className="min-w-0 flex-1 leading-snug">{v.title}</span>
                  <span className="num font-normal text-soft">{v.length}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </dialog>
  );
}
