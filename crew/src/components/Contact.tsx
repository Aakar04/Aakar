"use client";

import { useRef } from "react";
import { CONTACT, SITE, year } from "@/data/site";
import { asset } from "@/lib/asset";
import { useSceneBuild } from "@/lib/useSceneBuild";
import { T } from "@/components/T";
import { tag } from "@/lib/label";
import { useInquiry } from "@/components/InquiryModal";

/** Minimal Contact section with direct Phone/WhatsApp & Email cards and clean AAKAR footer. */
export function Contact({ num }: { num?: string }) {
  const { openInquiry } = useInquiry();
  const root = useRef<HTMLElement>(null);

  useSceneBuild(root, { label: "Contact", layers: 32, count: 6, every: 0.04, fillEvery: 0.08 });

  const mailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Starting a conversation with AAKAR")}`;

  return (
    <footer className="contact" id="contact" ref={root} data-scene="" aria-label="Contact">
      <div className="ct-head">
        <p className="mono-label" data-b="type" data-label="Label">
          <T s={tag(num, CONTACT.eyebrow)} />
        </p>

        <h2 className="ct-big">
          {CONTACT.big.map((line) => (
            <span className="ct-line" key={line} data-b="stroke" data-label="Heading">
              {line}
            </span>
          ))}
        </h2>

        <p className="ct-text" data-b="fade" data-label="Paragraph">
          {CONTACT.text}
        </p>

        <div className="ct-cta-wrap" data-b="fade" data-label="Button">
          <a
            className="btn ct-start"
            href="#inquiry"
            onClick={(e) => {
              e.preventDefault();
              openInquiry();
            }}
          >
            Start a Conversation <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="ct-cards">
        <article className="ct-card" data-b="fade" data-label="Phone & WhatsApp">
          <div className="ct-card-top">
            <span className="ct-icon" aria-hidden="true">
              <PhoneIcon />
            </span>
            <span className="mono-label">Phone / WhatsApp</span>
          </div>

          <a className="ct-val" href={`tel:${CONTACT.whatsappDisplay.replace(/\s+/g, "")}`}>
            {CONTACT.whatsappDisplay}
          </a>

          <a
            className="ct-action"
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span>Connect on WhatsApp</span>
            <i aria-hidden="true">↗</i>
          </a>
        </article>

        <article className="ct-card" data-b="fade" data-label="Email">
          <div className="ct-card-top">
            <span className="ct-icon" aria-hidden="true">
              <MailIcon />
            </span>
            <span className="mono-label">Email</span>
          </div>

          <a className="ct-val" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>

          <a className="ct-action" href={mailHref}>
            <MailIcon />
            <span>Send an Email</span>
            <i aria-hidden="true">↗</i>
          </a>
        </article>

        <article className="ct-card" data-b="fade" data-label="Instagram">
          <div className="ct-card-top">
            <span className="ct-icon" aria-hidden="true">
              <InstagramIcon />
            </span>
            <span className="mono-label">Instagram</span>
          </div>

          <a
            className="ct-val"
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {CONTACT.instagramHandle}
          </a>

          <a
            className="ct-action"
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            <span>Follow on Instagram</span>
            <i aria-hidden="true">↗</i>
          </a>
        </article>
      </div>

      <div className="ct-foot">
        <span className="ct-brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- transparent brand mark */}
          <img src={asset("/logo.png")} alt={SITE.logo} />
        </span>
        <span>© {year()} AAKAR</span>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.55 7.47L3 20.5l1.56-5.2A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.6 1.4c.1.2.1.4 0 .6l-.4.5c-.1.2-.1.4 0 .6.4.8 1.1 1.5 1.9 1.9.2.1.4.1.6 0l.5-.4c.2-.1.4-.1.6 0l1.4.6c.3.1.4.3.4.5v.4c0 .3 0 .5-.4.7-.5.3-1.4.5-2.6 0-1.6-.7-3.4-2.5-4.1-4.1-.5-1.2-.3-2.1 0-2.6z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
