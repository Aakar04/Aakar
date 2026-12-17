"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { QUOTES } from "@/data/site";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";
import { tag } from "@/lib/label";

/** Testimonials carousel with word-by-word GSAP transitions. */
export function Quotes({ num }: { num?: string }) {
  const root = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLQuoteElement>(null);
  const [idx, setIdx] = useState(0);
  const didMount = useRef(false);

  useSceneBuild(root, { label: "Kind words", layers: 30, count: 6, every: 0.04, fillEvery: 0.08 });

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    if (!textRef.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = textRef.current.querySelectorAll(".qw");
    gsap.fromTo(
      words,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.02, ease: "power3.out", clearProps: "transform" }
    );
  }, [idx]);

  const quote = QUOTES[idx];
  if (!quote) return null;
  const words = `“${quote.text}”`.split(" ");
  const step = (delta: number) => setIdx((i) => (i + delta + QUOTES.length) % QUOTES.length);

  return (
    <section className="quotes" ref={root} data-scene="" aria-label="Kind words">
      <p className="mono-label" data-b="type" data-label="Label">
        <T s={tag(num, "Kind words")} />
      </p>

      <blockquote className="q-text" ref={textRef} data-b="fade" data-label="Quote">
        {words.map((w, i) => (
          <span className="qw" key={`${idx}-${i}`}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </blockquote>

      <div className="q-foot">
        <div className="q-who" data-b="fade" data-label="Author">
          <b>{quote.who}</b>
          <span>{quote.role}</span>
        </div>

        <div className="q-nav" data-b="fade" data-label="Controls">
          <span className="q-count">
            {String(idx + 1).padStart(2, "0")} / {String(QUOTES.length).padStart(2, "0")}
          </span>
          <button type="button" aria-label="Previous quote" onClick={() => step(-1)}>
            ←
          </button>
          <button type="button" aria-label="Next quote" onClick={() => step(1)}>
            →
          </button>
        </div>
      </div>
    </section>
  );
}
