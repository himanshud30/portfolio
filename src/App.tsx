import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { Bar } from "./components/Bar";
import { CreativeLab } from "./pages/CreativeLab";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { OfferPage } from "./pages/OfferPage";

/** Goes to the #section in the URL, or to the top of a new page. */
function Scroll() {
  const { pathname, hash, key, state } = useLocation();
  const type = useNavigationType();
  const keep = Boolean((state as { keepScroll?: boolean } | null)?.keepScroll);
  useEffect(() => {
    if (keep) return;
    if (hash) {
      // Braces matter: newer Chrome returns a promise here, and React would try to call it as a cleanup.
      const go = (behavior: ScrollBehavior) => { document.getElementById(hash.slice(1))?.scrollIntoView({ behavior }); };
      if (document.fonts.status === "loaded") return go("auto");
      // First load: the page changes height when the fonts arrive, so aim again.
      let live = true;
      go("instant");
      void document.fonts.ready.then(() => { if (live) go("instant"); });
      return () => { live = false; };
    }
    if (type !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key, keep, type]);
  return null;
}

/** Old links to /content?series=… and /work still open the right collection. */
function ToVideos() {
  const { search } = useLocation();
  return <Navigate to={`/${search}#work`} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/creative-lab" element={<CreativeLab />} />
        <Route path="/offers" element={<Navigate to="/#offers" replace />} />
        <Route path="/offers/:slug" element={<OfferPage />} />
        <Route path="/content" element={<ToVideos />} />
        <Route path="/work/*" element={<ToVideos />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Bar />
      <Scroll />
    </BrowserRouter>
  );
}
