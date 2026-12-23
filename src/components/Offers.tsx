import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ChevronRight, Maximize2, X } from "lucide-react";
import { offerBySlug, offers, terms } from "../data/offers";
import type { Offer } from "../data/offers";
import { site, whatsappLink } from "../data/site";
import { clip, keep } from "../lib";
import { WhatsAppIcon } from "./WhatsApp";

export function Offers() {
  const [params, setParams] = useSearchParams();
  const open = offerBySlug(params.get("open"));

  const navigate = useNavigate();
  const { state } = useLocation();

  const show = (slug: string) => setParams((p) => { p.set("open", slug); return p; }, keep);
  const close = () => {
    if ((state as { peek?: boolean } | null)?.peek) navigate(-1);
    else setParams((p) => { p.delete("open"); return p; }, { ...keep, replace: true });
  };

  return (
    <section id="offers" data-clip="Offers" className="bg-stage py-20 text-[#111c3a] md:py-28">
      <div className="wrap">
        <h2 className="text-4xl md:text-6xl">Which one sounds like you?</h2>
        <p className="mt-4 max-w-[58ch] text-lg">
          Five ways to work with me, each with a fixed scope and price. Open one to see what happens day by day.
        </p>

        <ul className="mt-10 overflow-hidden rounded-lg bg-paper text-ink">
          {offers.map((o) => (
            <li key={o.slug} className="border-b border-rule last:border-0">
              <button
                type="button"
                onClick={() => show(o.slug)}
                className="group grid w-full gap-x-6 gap-y-3 px-5 py-6 text-left transition-colors hover:bg-[#f2f7ff] md:grid-cols-[1fr_auto_1.5rem] md:items-center md:px-7"
              >
                <span>
                  <span className="block text-[1.35rem] font-semibold leading-snug tracking-[-0.015em]">“{o.situation}”</span>
                  <span className={`tag mt-2.5 whitespace-normal font-semibold ${clip[o.tone]}`}>{o.name}</span>
                </span>
                <span className="flex flex-wrap items-baseline gap-x-3 md:block md:text-right">
                  <span className="num whitespace-nowrap font-semibold">{o.price}{o.per && ` ${o.per}`}</span>
                  <span className="text-soft md:block">{o.time}</span>
                </span>
                <ChevronRight className="hidden h-5 w-5 text-soft transition-transform group-hover:translate-x-1 group-hover:text-play md:block" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4">Prices are before GST. Not sure which one? <a href={site.calendly} target="_blank" rel="noreferrer" className="link font-semibold">Book a call</a> and we'll work it out.</p>

        <h3 className="mt-20 text-2xl md:text-3xl">Before you ask</h3>
        <div className="mt-5 max-w-3xl">
          {terms.map((t) => (
            <details key={t.q} className="group border-b border-[#111c3a]/25">
              <summary className="flex min-h-[56px] items-center gap-3 py-3 text-lg font-semibold">
                <ChevronRight className="h-5 w-5 shrink-0 transition-transform group-open:rotate-90" />
                {t.q}
              </summary>
              <p className="max-w-[60ch] pb-5 pl-8">{t.a}</p>
            </details>
          ))}
        </div>
      </div>

      <Peek offer={open} onClose={close} />
    </section>
  );
}

function Peek({ offer, onClose }: { offer?: Offer; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const slug = offer?.slug;

  useEffect(() => {
    const d = ref.current;
    if (!d || !slug) return;
    d.showModal();
    d.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      d.close();
    };
  }, [slug]);

  return (
    <dialog
      ref={ref}
      className="peek"
      aria-label={offer?.name}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {offer && (
        <div className="min-h-full">
          <div className="sticky top-0 z-10 flex items-center gap-1 border-b border-rule bg-paper px-3 py-1.5">
            <button type="button" onClick={onClose} className="btn px-3 text-soft hover:bg-wash hover:text-ink">
              <X className="h-5 w-5" /> Close
            </button>
            <Link to={`/offers/${offer.slug}`} className="btn px-3 text-soft hover:bg-wash hover:text-ink">
              <Maximize2 className="h-4 w-4" /> Open as page
            </Link>
          </div>
          <div className="px-5 py-8 md:px-10"><OfferDetail offer={offer} heading="h2" /></div>
        </div>
      )}
    </dialog>
  );
}

/** Splits a track into rows of five days, so two weeks read as two weeks. */
function weeks(track: Offer["track"]) {
  const rows: Offer["track"][] = [[]];
  let used = 0;
  for (const c of track) {
    if (used >= 5) {
      rows.push([]);
      used = 0;
    }
    rows[rows.length - 1].push(c);
    used += c.span ?? 1;
  }
  return rows;
}

export function OfferDetail({ offer: o, heading: H }: { offer: Offer; heading: "h1" | "h2" }) {
  const next = offerBySlug(o.next?.slug);
  const facts: [string, string][] = [
    ["Price", `${o.price}${o.per ? ` ${o.per}` : ""}, before GST`],
    ["Time", o.time],
    ["Payment", o.payment],
    ["Not included", o.notIncluded],
  ];
  return (
    <article>
      <p className="text-lg text-soft">“{o.situation}”</p>
      <H className="mt-2 text-3xl md:text-[2.5rem]">{o.name}</H>
      <p className="mt-4 max-w-[56ch] text-lg">{o.summary}</p>

      <dl className="mt-7 grid gap-y-2.5 border-y border-rule py-5">
        {facts.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3"><dt className="text-soft">{k}</dt><dd className="num">{v}</dd></div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={site.calendly} target="_blank" rel="noreferrer" className="btn btn-play">Book a call about this</a>
        <a className="btn btn-quiet" target="_blank" rel="noreferrer" href={whatsappLink(`Hi Himanshu, I'd like to know more about the ${o.name}.`)}>
          <WhatsAppIcon /> Ask on WhatsApp
        </a>
      </div>

      <h3 className="mt-10 text-xl">{o.trackLabel}</h3>
      <div className="mt-3 grid gap-[3px] rounded-lg bg-panel p-3">
      {weeks(o.track).map((week) => (
      <ol key={week[0].when} className="grid gap-[3px] text-[1rem] leading-snug sm:flex sm:min-h-[6.5rem]">
        {week.map((c) => (
          <li key={c.when} style={{ flex: `${c.span ?? 1} 1 0` }} className={`min-w-0 rounded-[3px] px-2.5 py-2.5 ${clip[o.tone]} max-sm:flex max-sm:gap-3`}>
            <span className="block shrink-0 font-bold max-sm:w-24">{c.when}</span>
            <span className="block sm:mt-1.5 sm:text-[0.9rem]">{c.what}</span>
          </li>
        ))}
      </ol>
      ))}
      </div>

      <h3 className="mt-10 text-xl">What you get</h3>
      <List items={o.gets} />
      <h3 className="mt-10 text-xl">What I need from you</h3>
      <List items={o.needs} />

      {next && o.next && (
        <p className="mt-10 rounded-md bg-wash px-4 py-3.5">
          {o.next.when}, the next step is the <Link to={`/offers/${next.slug}`} className="link font-semibold">{next.name}</Link>.
        </p>
      )}
    </article>
  );
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 max-w-[62ch] list-disc space-y-2 pl-5 marker:text-soft">
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  );
}
