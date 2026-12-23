import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Cover } from "../components/Cover";
import { Header } from "../components/Frame";
import { List } from "../components/Offers";
import { offerBySlug } from "../data/offers";
import { cases } from "../data/work";
import { clip, useTitle } from "../lib";
import { NotFound } from "./NotFound";

const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function CaseStudy() {
  const { slug } = useParams();
  const i = cases.findIndex((c) => c.slug === slug);
  const c = cases[i];
  useTitle(c ? `${c.title} | Himanshu Dadhich` : "Page not found | Himanshu Dadhich");
  if (!c) return <NotFound />;
  const offer = offerBySlug(c.offer);
  const next = cases[(i + 1) % cases.length];

  return (
    <>
      <Header />
      <main className="wrap pb-20 pt-6">
        <Link to="/#work" className="inline-flex items-center gap-2 py-2 text-soft hover:text-ink"><ArrowLeft className="h-4 w-4" /> All work</Link>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div>
            <h1 className="text-4xl md:text-[3.25rem] md:leading-[1.05]">{c.title}</h1>
            <p className="mt-5 max-w-[50ch] text-lg text-soft">{c.line}</p>
          </div>
          <Cover slug={c.slug} className="rounded-lg" />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <aside className="self-start lg:sticky lg:top-8">
            <dl className="border-t border-rule">
              {([["Client", c.client], ["My role", c.role], ["When", c.year], ...c.facts] as [string, string][]).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-rule py-2.5"><dt className="text-soft">{k}</dt><dd className="num">{v}</dd></div>
              ))}
              <div className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5"><dt className="text-soft">Type</dt><dd><span className={`tag ${clip[c.tone]}`}>{c.type}</span></dd></div>
            </dl>
            {offer && (
              <div className="mt-6 rounded-lg bg-wash p-5">
                <p className="text-lg font-semibold leading-snug">{c.offerLine}</p>
                <p className="mt-2 text-soft">Start with the <Link className="link text-ink" to={`/offers/${offer.slug}`}>{offer.name}</Link>.</p>
                <Link to={`/?offer=${offer.slug}#book`} className="btn btn-play mt-4 w-full">Book a call</Link>
              </div>
            )}
          </aside>

          <div className="max-w-[64ch]">
            {c.sections.map((s) => (
              <section key={s.title} id={id(s.title)} data-clip={s.title} className="mb-11 scroll-mt-8">
                <h2 className="text-2xl md:text-[1.8rem]">{s.title}</h2>
                {s.body?.map((p) => <p key={p} className="mt-3 text-lg">{p}</p>)}
                {s.list && <div className="text-lg"><List items={s.list} /></div>}
              </section>
            ))}
            {c.watch && (
              <section id="watch" className="scroll-mt-8" data-clip="Watch">
                <h2 className="text-2xl md:text-[1.8rem]">Watch</h2>
                <ul className="mt-4 border-t border-rule">
                  {c.watch.map((w) => (
                    <li key={w.title} className="border-b border-rule">
                      <a href={w.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-3.5">
                        <span><span className="block font-semibold underline-offset-4 group-hover:underline">{w.title}</span><span className="num text-soft">{w.meta}</span></span>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-soft group-hover:text-play" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        <Link to={`/work/${next.slug}`} className="group mt-20 flex items-center justify-between gap-6 border-t border-rule pt-8">
          <span><span className="text-soft">Next project</span><span className="mt-1 block text-2xl font-semibold tracking-[-0.02em] underline-offset-4 group-hover:underline md:text-3xl">{next.title}</span></span>
          <ArrowRight className="h-7 w-7 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </main>
    </>
  );
}
