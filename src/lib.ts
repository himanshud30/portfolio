import { useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import type { Tone } from "./data/site";

/** Clip label colours. Text on each has at least 4.5:1 contrast. */
export const clip: Record<Tone, string> = {
  blue: "bg-[#b9cdf7] text-[#15295c]",
  mango: "bg-[#f5cf8e] text-[#4a2f05]",
  teal: "bg-[#a5dcd3] text-[#0b3d36]",
  violet: "bg-[#cfc4f3] text-[#2f2166]",
  rose: "bg-[#f4c0cd] text-[#5b1730]",
  saffron: "bg-[#f5bd9c] text-[#57230a]",
};

/** One label colour per collection, in order. */
export const tones: Tone[] = ["blue", "mango", "teal", "violet", "rose", "saffron"];

/** Frames per second used for every timecode on the site. */
export const FPS = 25;

export function timecode(seconds: number) {
  const f = Math.max(0, Math.floor(seconds * FPS));
  const p = (n: number) => String(n).padStart(2, "0");
  const s = Math.floor(f / FPS);
  return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(f % FPS)}`;
}

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

/** Navigation that stays at the current scroll position. `peek` marks that Back closes the peek. */
export const keep = { preventScrollReset: true, state: { keepScroll: true, peek: true } };

/** Opens a video in the side peek. The address becomes a link you can send. */
export function useOpenVideo() {
  const [, set] = useSearchParams();
  return useCallback((id: string) => set((p) => { p.set("video", id); return p; }, keep), [set]);
}
