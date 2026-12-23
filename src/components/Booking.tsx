import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarPlus, Mail } from "lucide-react";
import { offerBySlug, offers } from "../data/offers";
import { site, whatsappLink } from "../data/site";
import { WhatsAppIcon } from "./WhatsApp";

const IST = "Asia/Kolkata";
const DAY = 86_400_000;
/** India has one offset all year: UTC+5:30. */
const instant = (day: string, slot: string) => new Date(`${day}T${slot}:00+05:30`);
const fmt = (d: Date, o: Intl.DateTimeFormatOptions, tz?: string) => new Intl.DateTimeFormat("en-GB", { ...o, timeZone: tz }).format(d);
const clock = (d: Date, tz?: string) => new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz }).format(d);

/** The next open days, starting tomorrow, as YYYY-MM-DD in India. */
function openDays() {
  const days: string[] = [];
  for (let i = 1; days.length < site.booking.daysShown; i++) {
    const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: IST, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(Date.now() + i * DAY));
    const weekday = new Date(`${ymd}T12:00:00Z`).getUTCDay();
    if ((site.booking.weekdays as readonly number[]).includes(weekday)) days.push(ymd);
  }
  return days;
}

export function Booking() {
  const [params, setParams] = useSearchParams();
  const offer = offerBySlug(params.get("offer"));
  const [days] = useState(openDays);
  const [day, setDay] = useState(days[0]);
  const [slot, setSlot] = useState<string>("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [note, setNote] = useState("");
  const [asked, setAsked] = useState(false);
  const [sent, setSent] = useState(false);

  const when = slot ? instant(day, slot) : null;
  const away = new Date().getTimezoneOffset() !== -330;
  const missing = !slot ? "Pick a time first." : !name.trim() ? "Add your name so I know who's writing." : "";

  const message = useMemo(() => [
    "Hi Himanshu, I'd like to book a call.",
    "",
    when && `When: ${fmt(when, { weekday: "short", day: "numeric", month: "short" }, IST)}, ${clock(when, IST)} IST`,
    `About: ${offer?.name ?? "Not sure yet, help me choose"}`,
    `From: ${[name.trim(), company.trim()].filter(Boolean).join(", ")}`,
    note.trim() ? `What's going on: ${note.trim()}` : null,
  ].filter((l): l is string => typeof l === "string").join("\n"), [when, offer, name, company, note]);

  const calendar = () => {
    if (!when) return "";
    const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const q = new URLSearchParams({
      action: "TEMPLATE",
      text: `Call with ${site.name}`,
      dates: `${stamp(when)}/${stamp(new Date(when.getTime() + site.booking.minutes * 60_000))}`,
      details: `About: ${offer?.name ?? "Choosing the right offer"}`,
      add: site.email,
    });
    return `https://calendar.google.com/calendar/render?${q}`;
  };

  const send = (e: React.MouseEvent) => {
    setAsked(true);
    if (missing) e.preventDefault();
    else setSent(true);
  };

  const mail = `mailto:${site.email}?subject=${encodeURIComponent("Booking a call")}&body=${encodeURIComponent(message)}`;

  return (
    <section id="book" data-clip="Book" className="border-t border-rule bg-wash py-20 md:py-28">
      <div className="wrap">
        <h2 className="text-4xl md:text-5xl">Book a call</h2>
        <p className="mt-4 max-w-[60ch] text-lg text-soft">
          {site.booking.minutes} minutes about your main problem and what you want to change in the next 90 days.
          {!site.booking.externalUrl && " Choose a time, send it to me, and I'll reply to confirm."}
        </p>

        {site.booking.externalUrl ? (
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-play" href={site.booking.externalUrl} target="_blank" rel="noreferrer">See open times</a>
            <a className="btn btn-quiet" href={whatsappLink("Hi Himanshu, I'd like to talk about my content.")} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp</a>
          </div>
        ) : (
          <div className="mt-10 grid overflow-hidden rounded-lg border border-rule bg-paper lg:grid-cols-[1.1fr_1fr]">
            <div className="border-b border-rule p-5 md:p-8 lg:border-b-0 lg:border-r">
              <fieldset>
                <legend className="font-semibold">Day</legend>
                <div className="mt-3 grid grid-cols-5 gap-1.5">
                  {days.map((d) => {
                    const date = instant(d, "12:00");
                    return (
                      <button key={d} type="button" aria-pressed={d === day} onClick={() => setDay(d)}
                        aria-label={fmt(date, { weekday: "long", day: "numeric", month: "long" }, IST)}
                        className={`num rounded-md border py-2 text-center leading-tight transition-colors ${d === day ? "border-play bg-play text-white" : "border-rule hover:border-play"}`}>
                        <span className="block text-[0.9rem]">{fmt(date, { weekday: "short" }, IST)}</span>
                        <span className="block text-xl font-semibold">{fmt(date, { day: "numeric" }, IST)}</span>
                        <span className="block text-[0.9rem]">{fmt(date, { month: "short" }, IST)}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <fieldset className="mt-7">
                <legend className="font-semibold">Time in India (IST){away && ", with your time below"}</legend>
                <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {site.booking.slots.map((s) => {
                    const d = instant(day, s);
                    return (
                      <button key={s} type="button" aria-pressed={s === slot} onClick={() => setSlot(s)}
                        className={`num min-h-[48px] rounded-md border px-2 py-2 font-semibold leading-tight transition-colors ${s === slot ? "border-play bg-play text-white" : "border-rule hover:border-play"}`}>
                        {clock(d, IST)}
                        {away && <span className="block text-[0.9rem] font-normal">{fmt(d, { weekday: "short" })} {clock(d)}</span>}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="grid content-start gap-5 p-5 md:p-8">
              <label className="block">
                <span className="font-semibold">What is it about?</span>
                <select className="field mt-2" value={offer?.slug ?? ""} onChange={(e) => {
                  const v = e.target.value;
                  setParams((p) => { if (v) p.set("offer", v); else p.delete("offer"); return p; }, { replace: true, state: { keepScroll: true } });
                }}>
                  <option value="">Not sure yet, help me choose</option>
                  {offers.map((o) => <option key={o.slug} value={o.slug}>{o.name}</option>)}
                </select>
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block"><span className="font-semibold">Your name</span>
                  <input className="field mt-2" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
                <label className="block"><span className="font-semibold">Company</span>
                  <input className="field mt-2" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} /></label>
              </div>
              <label className="block">
                <span className="font-semibold">What's going on?</span>
                <textarea className="field mt-2 resize-y" rows={3} maxLength={600} placeholder="We post every week but can't tell what's working." value={note} onChange={(e) => setNote(e.target.value)} />
              </label>

              <div>
                <a className="btn btn-play w-full" href={whatsappLink(message)} target="_blank" rel="noreferrer" onClick={send}>
                  <WhatsAppIcon /> {when ? `Send ${fmt(when, { weekday: "short", day: "numeric", month: "short" }, IST)}, ${clock(when, IST)} on WhatsApp` : "Send on WhatsApp"}
                </a>
                <a className="btn btn-quiet mt-2 w-full" href={mail} onClick={send}><Mail className="h-5 w-5" /> Send by email</a>
                <p role="status" className="mt-3">
                  {asked && missing ? <span className="font-semibold text-[#b3261e]">{missing}</span>
                    : sent ? <>Press send in the window that opened. Then you can{" "}
                      <a className="link inline-flex items-center gap-1 font-semibold" href={calendar()} target="_blank" rel="noreferrer"><CalendarPlus className="h-4 w-4" /> hold the time in Google Calendar</a>.</>
                    : null}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
