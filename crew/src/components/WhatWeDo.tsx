"use client";

import { useRef } from "react";
import { CAPABILITIES, EXPLORING_NOTE, OUTCOMES, POINT_OF_VIEW, WHAT_WE_DO_PAGE } from "@/data/site";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";
import { tag } from "@/lib/label";

/**
 * What we do: AAKAR's current service disciplines, the priority outcomes we help move forward,
 * and the emerging areas still under exploration — built live by agent cursors on scroll.
 */
export function WhatWeDo({ num }: { num?: string }) {
  const root = useRef<HTMLElement>(null);
  const outcomes = useRef<HTMLDivElement>(null);

  useSceneBuild(root, { label: "What we do", layers: 72, count: 8, every: 0.04, fillEvery: 0.08 });
  useSceneBuild(outcomes, { label: "Outcomes", layers: 44, count: 8, every: 0.04, fillEvery: 0.08 });

  return (
    <section className="wwd" id="what-we-do" ref={root} data-scene="" aria-label="What we do">
      <div className="wwd-head">
        <p className="mono-label" data-b="type" data-label="Label">
          <T s={tag(num, "What we do")} />
        </p>
        <h2 className="sec-title">
          <span className="st-a" data-b="type" data-label="Heading">
            <T s="Different disciplines." />
          </span>{" "}
          <span className="st-b" data-b="stroke" data-label="Heading">
            One connected approach.
          </span>
        </h2>
        <div className="wwd-meta">
          <p className="wwd-intro" data-b="fade" data-label="Paragraph">
            {CAPABILITIES.intro}
          </p>
          <p className="wwd-quote" data-b="fade" data-label="Point of view">
            {POINT_OF_VIEW.quote}
          </p>
        </div>
      </div>

      <div className="wwd-subhead">
        <p className="mono-label" data-b="type" data-label="Label">
          <T s={CAPABILITIES.currentLabel} />
        </p>
      </div>

      <div className="wwd-grid">
        {CAPABILITIES.current.map((c, i) => (
          <article className="pr-card wwd-card" key={c.id}>
            <span className="pr-n" data-b="stroke" data-label="Service">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 data-b="type" data-label="Title">
              <T s={c.title} />
            </h3>
            <p data-b="fade" data-label="Copy">
              {c.text}
            </p>
            <ul className="wwd-items" data-b="fade" data-label="Deliverables">
              {c.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="wwd-link" href="#contact">
              Discuss {c.title.toLowerCase()} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <div className="wwd-outcomes" ref={outcomes} data-scene="">
        <div className="wwd-out-head">
          <p className="mono-label" data-b="type" data-label="Label">
            <T s={OUTCOMES.eyebrow} />
          </p>
          <h3 className="wwd-h3" data-b="type" data-label="Heading">
            <T s={OUTCOMES.title} />
          </h3>
          <p className="wwd-intro" data-b="fade" data-label="Paragraph">
            {OUTCOMES.intro}
          </p>
        </div>

        <ul className="rc-list wwd-out-list">
          {OUTCOMES.cards.map((o) => (
            <li className="rc-row wwd-out-row" key={o.n}>
              <span className="rc-line" data-b="line" data-label="Rule" />
              <span className="wwd-on" data-b="fade" data-label="Index">
                {o.n}
              </span>
              <div className="wwd-ob" data-b="fade" data-label="Outcome">
                <b>{o.title}</b>
                <p>{o.text}</p>
                {o.note ? <span className="wwd-note">{o.note}</span> : null}
              </div>
              <a className="rc-proj wwd-ost" href="#contact" data-b="fade" data-label="Status">
                {o.status === "exploring" ? "Exploring" : o.status === "partial" ? "Partial" : "Current"} <i aria-hidden="true">↗</i>
              </a>
            </li>
          ))}
        </ul>

        <div className="wwd-explore">
          <div className="wwd-exp-head">
            <p className="mono-label" data-b="type" data-label="Label">
              <T s={CAPABILITIES.exploringLabel} />
            </p>
            <span className="wwd-exp-note" data-b="fade" data-label="Note">
              {EXPLORING_NOTE}
            </span>
          </div>

          <div className="wwd-exp-grid">
            {CAPABILITIES.exploring.map((item) => (
              <div className="wwd-exp-card" key={item.id} data-b="fade" data-label="Exploring">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="wwd-close" data-b="fade" data-label="Call to action">
          <div>
            <b>{WHAT_WE_DO_PAGE.closing.title}</b>
            <p>{WHAT_WE_DO_PAGE.closing.text}</p>
          </div>
          <a className="btn" href="#contact">
            {WHAT_WE_DO_PAGE.closing.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
