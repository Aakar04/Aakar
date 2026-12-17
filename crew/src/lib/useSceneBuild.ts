"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildScene, prepare } from "@/lib/build";

type SceneBuildOpts = {
  label: string;
  layers?: number;
  count?: number;
  every?: number;
  fillEvery?: number;
  start?: string;
};

/**
 * Prepares a [data-scene] element and runs buildScene once when it scrolls into view.
 */
export function useSceneBuild(
  ref: RefObject<HTMLElement | null>,
  { label, layers, count = 8, every = 0.04, fillEvery = 0.08, start = "top 82%" }: SceneBuildOpts,
  deps: unknown[] = []
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    let killed = false;
    let built = false;
    let ctx: gsap.Context | null = null;
    let layer: HTMLElement | null = null;
    let st: ScrollTrigger | null = null;

    prepare(el);

    const run = () => {
      if (killed || built) return;
      built = true;
      st?.kill();
      document.fonts.ready.then(() => {
        if (killed) return;
        const status = document.querySelector<HTMLElement>(".sec-status");
        if (status) gsap.killTweensOf(status);
        ctx = gsap.context(() => {
          const b = buildScene(el, {
            count,
            status,
            label,
            layers,
            every,
            fillEvery,
          });
          layer = b.layer;
        }, el);
      });
    };

    st = ScrollTrigger.create({
      trigger: el,
      start,
      onEnter: run,
      onEnterBack: run,
    });

    return () => {
      killed = true;
      st?.kill();
      ctx?.revert();
      layer?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
