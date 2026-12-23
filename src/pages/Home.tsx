import { About } from "../components/About";
import { Edit } from "../components/Edit";
import { Header } from "../components/Frame";
import { Offers } from "../components/Offers";
import { Player } from "../components/Player";
import { Channels, Contact, Lab, Studio } from "../components/Sections";
import { WhatsAppIcon } from "../components/WhatsApp";
import { Work } from "../components/Work";
import { site, whatsapp } from "../data/site";
import { useTitle } from "../lib";

export function Home() {
  useTitle("Himanshu Dadhich | Creative Strategist & Content Creator");
  return (
    <>
      <main>
        <div className="overflow-hidden bg-stage text-[#111c3a]">
          <Header />
          <Edit
            intro={
              <>
                <h1 className="text-[clamp(3.4rem,15.5vw,5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] lg:text-[clamp(4rem,6.5vw,5.25rem)]">Himanshu<br />Dadhich.</h1>
                <p className="mt-5 text-xl font-semibold tracking-[-0.015em]">Creative strategist & content creator</p>
                <p className="mt-2 max-w-[36ch] text-lg leading-normal lg:max-w-[29ch] xl:max-w-[36ch]">Here you’ll find my work, my videos, and the projects I’ve been part of.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={site.calendly} target="_blank" rel="noreferrer" className="btn bg-[#111c3a] text-white hover:bg-black">Book a call</a>
                  <a href={whatsapp} target="_blank" rel="noreferrer" className="btn bg-white/70 text-[#111c3a] hover:bg-white"><WhatsAppIcon /> WhatsApp</a>
                </div>
              </>
            }
          />
        </div>
        <Work />
        <Offers />
        <About />
        <Lab />
        <Studio />
        <Channels />
        <Contact />
      </main>
      <Player />
    </>
  );
}
