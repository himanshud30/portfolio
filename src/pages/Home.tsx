import { About } from "../components/About";
import { Booking } from "../components/Booking";
import { Edit } from "../components/Edit";
import { Header } from "../components/Frame";
import { Offers } from "../components/Offers";
import { WhatsAppIcon } from "../components/WhatsApp";
import { Work } from "../components/Work";
import { whatsappLink } from "../data/site";
import { useTitle } from "../lib";

export function Home() {
  useTitle("Himanshu Dadhich | Creative strategist and video producer");
  return (
    <>
      <div className="bg-desk pb-14 text-chalk md:pb-20">
        <Header dark />
        <main className="wrap pt-6 md:pt-8">
          <Edit
            intro={
              <>
                <h1 className="text-[2.6rem] leading-[1.04] sm:text-5xl xl:text-[3.6rem]">I plan the story, then make sure it survives the edit.</h1>
                <p className="mt-5 max-w-[46ch] text-lg text-dim">
                  I'm Himanshu, a creative strategist and video producer. I help brands and founders decide what to make, write it, and direct it to the final cut.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#book" className="btn btn-play">Book a call</a>
                  <a href={whatsappLink("Hi Himanshu, I found you through your website.")} target="_blank" rel="noreferrer" className="btn btn-dark"><WhatsAppIcon /> WhatsApp me</a>
                </div>
              </>
            }
          />
        </main>
      </div>
      <Work />
      <Offers />
      <About />
      <Booking />
    </>
  );
}
