import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Work } from "@/components/Work";
import { Recognition } from "@/components/Recognition";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Quotes } from "@/components/Quotes";
import { Contact } from "@/components/Contact";
import { Smooth, FixedNav } from "@/components/Smooth";
import { Selection } from "@/components/Selection";

/**
 * CREW — a designer's portfolio whose hero is built live by a crowd of agent cursors.
 * In order: the hero, the clients strip, selected work, recognition, the process, about, kind words, contact.
 * All the words, projects and numbers are in src/data/site.ts.
 */
export default function Page() {
  return (
    <>
      <Smooth />
      <FixedNav />
      <main>
        <Hero />
        <Clients />
        <Work />
        <Recognition />
        <Process />
        <About />
        <Quotes />
        <Contact />
      </main>
      <Selection />
      <div className="status sec-status" aria-live="polite"><i /><span className="st-text" /><span className="st-bar"><b /></span></div>
    </>
  );
}
