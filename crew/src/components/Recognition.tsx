"use client";

import { useRef } from "react";
import { AWARDS } from "@/data/site";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";
import { tag } from "@/lib/label";

/** Recognition section with live award count-up and drawn table rules. */
export function Recognition({ num }: { num?: string }) {
  const root = useRef<HTMLElement>(null);
  useSceneBuild(root, { label: "Recognition", layers: 50, count: 8, every: 0.04, fillEvery: 0.08 });

  if (!AWARDS.list.length) return null;

  return (
    <section className="recog" ref={root} data-scene="" aria-label="Recognition">
      <div>
        <p className="mono-label" data-b="type" data-label="Label">
          <T s={tag(num, "Recognition")} />
        </p>
        <h2 className="rc-title">
          <span className="rc-t1" data-b="type" data-label="Heading">
            <T s={AWARDS.title[0]} />
          </span>
          <span className="rc-t2" data-b="stroke" data-label="Heading">
            {AWARDS.title[1]}
          </span>
        </h2>
        <p className="rc-line-text" data-b="fade" data-label="Copy">
          {AWARDS.line}
        </p>
        <div className="rc-num" data-b="count" data-label="Stat">
          <b data-n={AWARDS.total} data-pad="2">
            {String(AWARDS.total).padStart(2, "0")}
          </b>
          <span>Awards</span>
        </div>
      </div>

      <ul className="rc-list">
        {AWARDS.list.map((a) => (
          <li className="rc-row" key={`${a.year}-${a.project}`}>
            <span className="rc-line" data-b="line" data-label="Rule" />
            <span className="rc-year" data-b="fade" data-label="Year">
              {a.year}
            </span>
            <span className="rc-award" data-b="type" data-label="Award">
              <T s={a.award} />
            </span>
            <span className="rc-proj" data-b="fade" data-label="Project">
              {a.project} <i aria-hidden="true">↗</i>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
