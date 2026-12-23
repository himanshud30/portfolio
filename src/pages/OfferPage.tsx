import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Header } from "../components/Frame";
import { OfferDetail } from "../components/Offers";
import { offerBySlug } from "../data/offers";
import { useTitle } from "../lib";
import { NotFound } from "./NotFound";

export function OfferPage() {
  const { slug } = useParams();
  const offer = offerBySlug(slug);
  useTitle(offer ? `${offer.name} | Himanshu Dadhich` : "Page not found | Himanshu Dadhich");
  if (!offer) return <NotFound />;
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[800px] px-5 pb-20 pt-6 md:px-8">
        <Link to="/#offers" className="mb-6 inline-flex items-center gap-2 py-2 text-soft hover:text-ink"><ArrowLeft className="h-4 w-4" /> All offers</Link>
        <OfferDetail offer={offer} heading="h1" />
      </main>
    </>
  );
}
