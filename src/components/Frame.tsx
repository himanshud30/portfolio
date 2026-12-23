import { Link } from "react-router-dom";
import { site } from "../data/site";

const nav = [["Videos", "/#work"], ["Offers", "/#offers"], ["About", "/#about"], ["Creative Lab", "/creative-lab"], ["Contact", "#contact"]];

export function Header() {
  return (
    <header className="relative z-30">
      <div className="wrap-wide flex min-h-[64px] flex-wrap items-center justify-between gap-x-4">
        <Link to="/" className="py-2 font-bold tracking-[-0.015em]">{site.name}</Link>
        <nav aria-label="Main" className="-mx-2 flex items-center">
          {nav.map(([label, to]) => <Link key={label} to={to} className={`px-2 py-2.5 underline-offset-4 hover:underline sm:px-3 ${label === "Contact" ? "max-sm:hidden" : ""}`}>{label}</Link>)}
          <a href={site.tlr} target="_blank" rel="noreferrer" className="hidden px-3 py-2.5 underline-offset-4 hover:underline sm:block">Services</a>
        </nav>
      </div>
    </header>
  );
}
