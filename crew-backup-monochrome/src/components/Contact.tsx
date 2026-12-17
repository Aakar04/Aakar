"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT, SITE } from "@/data/site";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";

function lisbonTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: CONTACT.zone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

/** Contact section with scroll-filled display type, clipboard copy, and live Lisbon clock. */
export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("--:--:--");

  useSceneBuild(root, { label: "Contact", layers: 40, count: 8, every: 0.04, fillEvery: 0.08 });

  useEffect(() => {
    const update = () => setTime(lisbonTime());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>(".ct-line .fill").forEach((fill, i) => {
        gsap.fromTo(
          fill,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: i === 0 ? "top 80%" : "top 68%",
              end: i === 0 ? "center 65%" : "bottom bottom",
              scrub: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors when blocked
    }
  };

  return (
    <footer className="contact" id="contact" ref={root} data-scene="" aria-label="Contact">
      <p className="mono-label" data-b="type" data-label="Label">
        <T s="(06) — Contact" />
      </p>

      <h2 className="ct-big">
        {CONTACT.big.map((line) => (
          <span className="ct-line" key={line} data-b="fade" data-label="Display">
            <span className="out" aria-hidden="true">
              {line}
            </span>
            <span className="fill">{line}</span>
          </span>
        ))}
      </h2>

      <div className="ct-row">
        <a className="ct-mail" href={`mailto:${CONTACT.email}`} data-b="type" data-label="Email">
          <T s={CONTACT.email} />
        </a>
        <button type="button" className="ct-copy" onClick={copy} data-b="fade" data-label="Button">
          {copied ? "Copied ✓" : "Copy email"}
        </button>
        <p className="ct-time" data-b="fade" data-label="Local time">
          <i aria-hidden="true" />
          Lisbon · <span>{time}</span>
        </p>
      </div>

      <div className="ct-foot">
        <span>
          {SITE.logo} {SITE.name.join(" ").replace(/\.$/, "")}
        </span>
        <nav aria-label="Social links">
          {CONTACT.socials.map(([label, href]) => (
            <a key={label} href={href}>
              {label} ↗
            </a>
          ))}
        </nav>
        <span>{SITE.version}</span>
      </div>
    </footer>
  );
}
