"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS } from "@/data/site";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";
import { tag } from "@/lib/label";

/**
 * How we work. With three or more steps the cards sit on a pinned horizontal track on desktop;
 * with one or two (AAKAR's two ways to work) they sit side by side and the section scrolls normally.
 */
export function Process({ num }: { num?: string }) {
  const fit = PROCESS.steps.length <= 2;
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);

  useSceneBuild(root, { label: "Process", layers: 48, count: 8, every: 0.04, fillEvery: 0.08 });

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    const prBar = bar.current;
    if (!el || !tr || !prBar) return;
    if (fit || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 761px)", () => {
      const dist = () => {
        const pad = parseFloat(getComputedStyle(el).paddingLeft) * 2;
        return Math.max(0, tr.scrollWidth - (el.clientWidth - pad));
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${Math.max(dist(), 600)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(tr, { x: () => -dist(), ease: "none" }, 0);
      tl.to(prBar, { scaleX: 1, ease: "none" }, 0);
    });

    return () => mm.revert();
  }, [fit]);

  return (
    <section className={`process${fit ? " fit" : ""}`} id="process" ref={root} data-scene="" aria-label="Process">
      <div className="pr-head">
        <p className="mono-label" data-b="type" data-label="Label">
          <T s={tag(num, PROCESS.label)} />
        </p>
        <h2 className="sec-title">
          <span className="st-a" data-b="type" data-label="Heading">
            <T s={PROCESS.title[0]} />
          </span>{" "}
          <span className="st-b" data-b="stroke" data-label="Heading">
            {PROCESS.title[1]}
          </span>
        </h2>
        <p className="pr-intro" data-b="fade" data-label="Paragraph">
          {PROCESS.intro}
        </p>
        <div className="pr-bar" data-b="fade" data-label="Progress">
          <b ref={bar} />
        </div>
      </div>

      <div className="pr-track" ref={track}>
        {PROCESS.steps.map((s) => (
          <article className="pr-card" key={s.n}>
            <span className="pr-n" data-b="stroke" data-label="Step">
              {s.n}
            </span>
            <h3 data-b="type" data-label="Title">
              <T s={s.title} />
            </h3>
            <p data-b="fade" data-label="Copy">
              {s.text}
            </p>
            <span className="pr-out" data-b="type" data-label="Deliverable">
              <T s={s.out} />
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
