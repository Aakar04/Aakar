"use client";

import { useRef } from "react";
import { CLIENTS } from "@/data/site";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";

/** Moving strip of teams under the hero, built live on scroll. */
export function Clients() {
  const root = useRef<HTMLElement>(null);
  useSceneBuild(root, { label: "Clients", layers: 20, count: 6, every: 0.04, fillEvery: 0.1 });

  if (!CLIENTS.length) return null;

  return (
    <section className="clients" ref={root} data-scene="" aria-label="Clients">
      <p className="mono-label" data-b="type" data-label="Label">
        <T s="Trusted by teams at" />
      </p>
      <div className="marquee" data-b="fade" data-label="Marquee">
        <div className="mq-track">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span key={`${c}-${i}`} aria-hidden={i >= CLIENTS.length || undefined}>
              {c}
              <i>+</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
