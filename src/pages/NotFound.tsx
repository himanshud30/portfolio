import { Link } from "react-router-dom";
import { Header } from "../components/Frame";

export function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap min-h-[60vh] py-20">
        <h1 className="text-4xl md:text-5xl">Media offline</h1>
        <p className="mt-4 text-lg text-soft">This page was moved or never made the cut.</p>
        <Link to="/#work" className="btn btn-play mt-8">See the work</Link>
      </main>
    </>
  );
}
