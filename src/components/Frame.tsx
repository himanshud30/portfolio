import { Link } from "react-router-dom";
import { site } from "../data/site";

const nav = [["Work", "/#work"], ["Offers", "/#offers"], ["About", "/#about"]];

export function Header({ dark = false }: { dark?: boolean }) {
  return (
    <header className={dark ? "text-chalk" : "border-b border-rule"}>
      <div className="wrap flex min-h-[68px] items-center justify-between gap-4">
        <Link to="/" className="py-3 font-bold tracking-[-0.015em]">{site.name}</Link>
        <nav aria-label="Main" className="flex items-center">
          {nav.map(([label, to]) => (
            <Link key={label} to={to} className={`px-2 py-3 sm:px-3.5 ${dark ? "text-dim hover:text-chalk" : "text-soft hover:text-ink"}`}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-desk pb-[116px] pt-14 text-chalk">
      <div className="wrap flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="text-2xl font-semibold tracking-[-0.02em]">Prefer to write?</p>
          <a href={`mailto:${site.email}`} className="mt-1 inline-block py-1 text-lg text-[#8fc0ff] underline-offset-4 hover:underline">{site.email}</a>
        </div>
        <ul className="flex flex-wrap gap-x-6">
          {Object.entries(site.socials).map(([k, v]) => (
            <li key={k}><a href={v} target="_blank" rel="noreferrer" className="inline-block py-2.5 text-dim hover:text-chalk">{k}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
