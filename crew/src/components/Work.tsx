"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FILTERS, WORK, WORK_PAGE, type Project } from "@/data/site";
import { asset } from "@/lib/asset";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";
import { tag } from "@/lib/label";

/** Selected work grid with category filters. Renders nothing until WORK has approved projects. */
export function Work({ num }: { num?: string }) {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState("All");
  const items = filter === "All" ? WORK : WORK.filter((w) => w.kind === filter);

  useSceneBuild(root, { label: "Work", layers: 80, count: 8, every: 0.05, fillEvery: 0.09 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [filter]);

  if (!WORK.length) return null;

  return (
    <section className="work" id="work" ref={root} data-scene="" aria-label="Selected work">
      <div className="wk-head">
        <p className="mono-label" data-b="type" data-label="Label">
          <T s={tag(num, WORK_PAGE.eyebrow)} />
        </p>
        <h2 className="sec-title">
          <span className="st-a" data-b="type" data-label="Heading">
            <T s={WORK_PAGE.title[0]} />
          </span>{" "}
          <span className="st-b" data-b="stroke" data-label="Heading">
            {WORK_PAGE.title[1]}
          </span>
        </h2>
        <div className="filters" role="tablist" aria-label="Filter projects" data-b="fade" data-label="Filters">
          {FILTERS.map((f) => {
            const count = f === "All" ? WORK.length : WORK.filter((w) => w.kind === f).length;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
                <sup>{count}</sup>
              </button>
            );
          })}
        </div>
      </div>

      <div className="wk-grid">
        {items.map((w, i) => (
          <WorkCard key={w.id} project={w} index={i} number={WORK.indexOf(w) + 1} />
        ))}
      </div>
    </section>
  );
}

function WorkCard({ project: w, index, number }: { project: Project; index: number; number: number }) {
  const card = useRef<HTMLAnchorElement>(null);
  const chip = useRef<HTMLDivElement>(null);
  const wide = index % 3 === 0;

  useSceneBuild(card, { label: w.name, layers: 36, count: 6, every: 0.04, fillEvery: 0.08 }, [wide]);

  const moveChip = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!chip.current || !matchMedia("(pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(chip.current, {
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      xPercent: -50,
      yPercent: -50,
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <a className={`wk-card${wide ? " wide" : ""}`} href={`#${w.id}`} ref={card} data-scene="">
      <div className="wk-media" onPointerMove={moveChip}>
        <div className="wk-frame" data-b="scan" data-label={`Image · ${wide ? "21:9" : "16:10"}`}>
          {w.img ? (
            // eslint-disable-next-line @next/next/no-img-element -- external demo image shown as is
            <img src={asset(w.img)} alt={w.name} />
          ) : (
            <div className="wk-stand">
              <span className="ws-big">{w.name}</span>
              <span className="ws-meta">
                {w.kind} · {w.year}
              </span>
              <span className="ws-what">{w.what}</span>
            </div>
          )}
        </div>
        <div className="wk-chip" ref={chip} aria-hidden="true">
          <b>View case ↗</b>
        </div>
      </div>

      <div className="wk-cap">
        <span className="wk-n" data-b="fade" data-label="Index">
          {String(number).padStart(2, "0")}
        </span>
        <h3 data-b="type" data-label="Title">
          <T s={w.name} />
        </h3>
        <p data-b="fade" data-label="Summary">
          {w.what}
        </p>
        <span className="wk-meta" data-b="type" data-label="Meta">
          <T s={`${w.kind} · ${w.role} · ${w.year}`} />
        </span>
      </div>
    </a>
  );
}
