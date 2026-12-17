"use client";

import { useRef } from "react";
import { ABOUT, CAPABILITIES, FOUNDER } from "@/data/site";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";
import { tag } from "@/lib/label";

/** About section: editorial studio story, founder card, background facts and focus areas. */
export function About({ num }: { num?: string }) {
  const root = useRef<HTMLElement>(null);

  useSceneBuild(root, { label: "About", layers: 60, count: 8, every: 0.04, fillEvery: 0.08 });

  return (
    <section className="about" id="about" ref={root} data-scene="" aria-label="About">
      <div className="ab-side">
        <p className="mono-label" data-b="type" data-label="Label">
          <T s={tag(num, ABOUT.label)} />
        </p>

        <h2 className="ab-title" data-b="type" data-label="Heading">
          <T s={ABOUT.title} />
        </h2>

        <div className="ab-founder" data-b="fade" data-label="Founder card">
          <span className="ab-founder-k">Founder</span>
          <b className="ab-founder-name">{FOUNDER.name}</b>
          <span className="ab-founder-role">{FOUNDER.role}</span>
          <span className="ab-founder-focus">{FOUNDER.focus}</span>
        </div>
      </div>

      <div className="ab-main">
        <p className="ab-lead" data-b="fade" data-label="Bio">
          {ABOUT.lead}
        </p>
        <p className="ab-body" data-b="fade" data-label="Paragraph">
          {ABOUT.body}
        </p>

        <div className="ab-facts">
          {ABOUT.facts.map(([k, v]) => (
            <div key={k} data-b="fade" data-label="Fact">
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>

        <div className="ab-tl">
          <p className="mono-label" data-b="type" data-label="Label">
            <T s={CAPABILITIES.currentLabel} />
          </p>
          <ul className="ab-tools">
            {CAPABILITIES.current.map((c) => (
              <li key={c.id} data-b="fade" data-label="Focus area">
                {c.title}
              </li>
            ))}
          </ul>
        </div>

        <div className="ab-tl">
          <p className="mono-label" data-b="type" data-label="Label">
            <T s={CAPABILITIES.exploringLabel} />
          </p>
          <ul className="ab-tools explore">
            {CAPABILITIES.exploring.map((c) => (
              <li key={c.id} data-b="fade" data-label="Exploring">
                {c.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
