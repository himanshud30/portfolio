import type { ReactNode } from "react";

/**
 * Drawn covers, one per case study. Each picture comes from the project itself
 * (its shot count, its chessboard, its twelve words) instead of stock photos.
 * Sizes are in cqw, so a cover looks the same in a table row or a full page.
 */
export function Cover({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <div className={`cover ${className}`} aria-hidden="true">
      {art[slug]}
    </div>
  );
}

const TOTAL_SHOTS = 1086;
const COLS = 54;
/** Storyboarded shots, from the production sheet on 23 December 2026. */
const DONE = 631;

function cells(from: number, to: number) {
  let d = "";
  for (let i = from; i < to; i++) d += `M${(i % COLS) * 10} ${Math.floor(i / COLS) * 10}h8v8h-8z`;
  return d;
}
const doneCells = cells(0, DONE);
const todoCells = cells(DONE, TOTAL_SHOTS);

const words = ["Movement", "Routine", "Time", "Outside", "Food", "Familiar", "Radius", "Traffic", "Independence", "Opportunity", "Money", "Place"];

const art: Record<string, ReactNode> = {
  "startup-stories": (
    <>
      <div className="inset-0 bg-[#eda935]" />
      <p className="left-[6cqw] top-[7cqw] w-[80cqw] text-[13.5cqw] font-extrabold leading-[0.92] tracking-[-0.05em] text-[#2b1a02]">
        What happened to Dunzo?
      </p>
      <div className="inset-x-[6cqw] bottom-[7cqw] h-[1.1cqw] rounded-full bg-[#2b1a02]/25">
        <div className="relative h-full w-[34%] rounded-full bg-[#2b1a02]">
          <span className="absolute -right-[1.4cqw] top-1/2 h-[2.8cqw] w-[2.8cqw] -translate-y-1/2 rounded-full bg-[#2b1a02]" />
        </div>
      </div>
      <p className="num bottom-[10.5cqw] right-[6cqw] text-[3.6cqw] font-semibold text-[#2b1a02]">7:59</p>
    </>
  ),
  "product-explainers": (
    <>
      <div className="inset-0 bg-[#11635a]" />
      <p className="left-[6cqw] top-[8cqw] text-[25cqw] font-extrabold leading-[0.8] tracking-[-0.06em] text-[#c9f2ea]">60</p>
      <p className="left-[7cqw] top-[31cqw] text-[5cqw] font-semibold text-[#c9f2ea]">seconds to get it</p>
      {[
        ["CoinDCX", "right-[33cqw] top-[24cqw] bg-[#f2c25f]"],
        ["Finnable", "right-[17.5cqw] top-[14cqw] bg-[#f7f4ea]"],
        ["EatX", "right-[2cqw] top-[28cqw] bg-[#ff9d7a]"],
      ].map(([name, pos]) => (
        <div key={name} className={`h-[60cqw] w-[14cqw] rounded-[2.4cqw] border-[0.7cqw] border-[#082f2a] ${pos}`}>
          <span className="absolute left-1/2 top-[1.2cqw] h-[0.8cqw] w-[4cqw] -translate-x-1/2 rounded-full bg-[#082f2a]" />
          <span className="absolute left-1/2 top-[11cqw] -translate-x-1/2 border-y-[2.4cqw] border-l-[4cqw] border-y-transparent border-l-[#082f2a]" />
          <span className="absolute inset-x-0 top-[4.6cqw] text-center text-[2.3cqw] font-bold text-[#082f2a]">{name}</span>
        </div>
      ))}
    </>
  ),
  bluestone: (
    <>
      <div className="inset-0 bg-[#1c2f6b]" />
      <svg className="inset-0 h-full w-full" viewBox="0 0 160 100">
        <g fill="#2b4594">
          {Array.from({ length: 8 * 5 }, (_, i) => {
            const c = i % 8, r = Math.floor(i / 8);
            return (c + r) % 2 ? <rect key={i} x={c * 20} y={r * 20} width="20" height="20" /> : null;
          })}
        </g>
        <g fill="none" stroke="#dfe9ff" strokeWidth="1" strokeLinejoin="round">
          <path fill="#dfe9ff" fillOpacity=".14" d="M58 34h44l14 15-36 37-36-37z" />
          <path d="M44 49h72M58 34l8 15 14-15 14 15 8-15M66 49l14 37 14-37" />
        </g>
        <path d="M80 12v10M75 17h10M124 24v6M121 27h6M34 30v6M31 33h6" stroke="#f5c56a" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </>
  ),
  "tlr-studios": (
    <>
      <div className="inset-0 bg-[#d9d0fa]" />
      <p className="left-[6cqw] top-[6cqw] text-[7cqw] font-bold tracking-[-0.03em] text-[#35246f]">From ₹0</p>
      <p className="bottom-[5cqw] left-[4.5cqw] whitespace-nowrap text-[29cqw] font-extrabold leading-[0.78] tracking-[-0.07em] text-[#35246f]">₹70L+</p>
      <p className="right-[6cqw] top-[7cqw] text-right text-[3.6cqw] font-semibold leading-[1.35] text-[#35246f]">40+ brands<br />50M+ views</p>
    </>
  ),
  sundarkand: (
    <>
      <div className="inset-0 bg-[#2a0f0a]" />
      <svg className="inset-x-[5cqw] top-[5cqw] w-[90cqw]" viewBox="0 0 538 208">
        <path d={todoCells} fill="#552419" />
        <path d={doneCells} fill="#ea7a2e" />
      </svg>
      <p className="bottom-[3.5cqw] left-[5cqw] font-deva text-[12cqw] leading-none text-[#ffd9a8]">सुन्दरकाण्ड</p>
      <p className="num bottom-[5.6cqw] right-[5cqw] text-[4cqw] font-semibold text-[#ffd9a8]">1,086 shots</p>
    </>
  ),
  "how-we-live": (
    <>
      <div className="inset-0 bg-[#f6dbe1]" />
      <ol className="inset-x-[5.5cqw] inset-y-[5cqw] grid grid-cols-2 content-between gap-x-[4cqw] text-[6.1cqw] font-bold tracking-[-0.035em] text-[#c98f9d]">
        {words.map((w) => (
          <li key={w} className={w === "Familiar" ? "text-[#741d38]" : ""}>{w}</li>
        ))}
      </ol>
    </>
  ),
};
