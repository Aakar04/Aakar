import { Hero } from "@/components/Hero";
import { WhatWeDo } from "@/components/WhatWeDo";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Smooth, FixedNav } from "@/components/Smooth";
import { Selection } from "@/components/Selection";
import { InquiryProvider } from "@/components/InquiryModal";
import { WORK } from "@/data/site";

/**
 * AAKAR — Strategy, Design & Technology Studio. Single-page flow, in order:
 * hero, what we do (services & outcomes), selected work (when approved), how we work, about, contact.
 * All copy lives in src/data/site.ts, and section numbers follow whatever is rendered.
 */
export default function Page() {
  let i = 0;
  const n = () => String(++i).padStart(2, "0");
  return (
    <InquiryProvider>
      <Smooth />
      <FixedNav />
      <main>
        <Hero />
        <WhatWeDo num={n()} />
        {WORK.length > 0 && <Work num={n()} />}
        <Process num={n()} />
        <About num={n()} />
        <Contact num={n()} />
      </main>
      <Selection />
      <div className="status sec-status" aria-live="polite"><i /><span className="st-text" /><span className="st-bar"><b /></span></div>
    </InquiryProvider>
  );
}
