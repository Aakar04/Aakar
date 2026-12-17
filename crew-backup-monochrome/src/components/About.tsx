"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ABOUT, SITE } from "@/data/site";
import { asset } from "@/lib/asset";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";

/** About section with sticky portrait, bio, facts, and toolkit pills. */
export function About() {
  const root = useRef<HTMLElement>(null);
  const scan = useRef<HTMLDivElement>(null);

  useSceneBuild(root, { label: "About", layers: 60, count: 8, every: 0.04, fillEvery: 0.08 });

  useEffect(() => {
    if (!scan.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        scan.current,
        { top: "0%" },
        { top: "100%", duration: 3.4, ease: "sine.inOut", repeat: -1, yoyo: true }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={root} data-scene="" aria-label="About">
      <div className="ab-side">
        <p className="mono-label" data-b="type" data-label="Label">
          <T s="(04) — About" />
        </p>
        <div className="ab-photo" data-b="scan" data-label="Portrait">
          {SITE.portrait ? (
            // eslint-disable-next-line @next/next/no-img-element -- portrait asset shown as is
            <img src={asset(SITE.portrait)} alt={SITE.name.join(" ")} />
          ) : null}
          <div className="ab-scan" ref={scan} aria-hidden="true" />
          <span className="ab-tag">Noa · Lisbon · PT</span>
        </div>
      </div>

      <div>
        <p className="ab-lead" data-b="fade" data-label="Bio">
          {ABOUT.lead}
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
            <T s="Toolkit" />
          </p>
          <ul className="ab-tools">
            {ABOUT.tools.map((tool) => (
              <li key={tool} data-b="fade" data-label="Tool">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
