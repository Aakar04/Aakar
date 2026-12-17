"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  INQUIRY_BUDGETS,
  INQUIRY_SERVICES,
  INQUIRY_SOURCES,
  INQUIRY_TIMELINES,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryPayload,
} from "@/lib/inquiry";

type InquiryContextValue = {
  openInquiry: () => void;
  closeInquiry: () => void;
};

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used within InquiryProvider");
  return ctx;
}

const INITIAL_FORM: InquiryPayload = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  website: "",
  service: "",
  description: "",
  budget: "",
  timeline: "",
  source: "",
};

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openInquiry = useCallback(() => setOpen(true), []);
  const closeInquiry = useCallback(() => setOpen(false), []);

  return (
    <InquiryContext.Provider value={{ openInquiry, closeInquiry }}>
      {children}
      {open ? <InquiryDialog onClose={closeInquiry} /> : null}
    </InquiryContext.Provider>
  );
}

function InquiryDialog({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<InquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const firstInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop?: () => void; start?: () => void } }).__lenis;
    lenis?.stop?.();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstInput.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    addEventListener("keydown", onKey);

    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start?.();
    };
  }, [onClose]);

  const setField = (field: InquiryField, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError("");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const trimmed: InquiryPayload = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      website: form.website.trim(),
      service: form.service.trim(),
      description: form.description.trim(),
      budget: form.budget.trim(),
      timeline: form.timeline.trim(),
      source: form.source.trim(),
    };

    const validationErrors = validateInquiry(trimmed);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError("Please complete all required fields accurately before submitting.");
      return;
    }

    setSubmitError("");
    setErrors({});
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setSubmitError("This form is not configured yet. Please try again later or contact us directly.");
      return;
    }

    setSubmitting(true);
    try {
      const submittedAt = new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }).format(new Date());
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: "aakarrr04@gmail.com",
          subject: "New Project Inquiry – AAKAR Website",
          full_name: trimmed.fullName,
          email: trimmed.email,
          phone: trimmed.phone,
          company: trimmed.company || "Not provided",
          website: trimmed.website || "Not provided",
          service: trimmed.service,
          description: trimmed.description,
          budget: trimmed.budget,
          timeline: trimmed.timeline,
          source: trimmed.source || "Not specified",
          submission_date: submittedAt,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setForm(INITIAL_FORM);
      setSubmitted(true);
    } catch {
      setSubmitError("We couldn’t send your inquiry right now. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="inq-backdrop"
      data-lenis-prevent=""
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="inq-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inq-title"
        data-lenis-prevent=""
      >
        <div className="inq-top">
          <div>
            <p className="mono-label">AAKAR · Client Inquiry</p>
            <h2 className="inq-title" id="inq-title">
              Start a Project
            </h2>
            <p className="inq-sub">
              Share a few details about what you&apos;re building or looking to solve.
            </p>
          </div>
          <button
            type="button"
            className="inq-close"
            onClick={onClose}
            aria-label="Close inquiry form"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="inq-success" role="status" aria-live="polite">
            <span className="inq-ok-badge">Inquiry Sent</span>
            <p>Thank you for reaching out. Your project inquiry has been sent to AAKAR, and we’ll be in touch soon.</p>
            <div className="inq-success-actions">
              <button
                type="button"
                className="inq-reset"
                onClick={() => setSubmitted(false)}
              >
                Send another inquiry
              </button>
              <button type="button" className="btn" onClick={onClose}>
                Back to website →
              </button>
            </div>
          </div>
        ) : (
          <form className="inq-form" onSubmit={onSubmit} noValidate>

            <fieldset className="inq-group">
              <legend>Basic Information</legend>
              <div className="inq-grid">
                <div className="inq-field">
                  <label htmlFor="inq-name">
                    Full Name <abbr title="required">*</abbr>
                  </label>
                  <input
                    ref={firstInput}
                    id="inq-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.fullName}
                    aria-invalid={!!errors.fullName}
                    onChange={(e) => setField("fullName", e.target.value)}
                  />
                  {errors.fullName ? <span className="inq-err">{errors.fullName}</span> : null}
                </div>

                <div className="inq-field">
                  <label htmlFor="inq-email">
                    Email Address <abbr title="required">*</abbr>
                  </label>
                  <input
                    id="inq-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    aria-invalid={!!errors.email}
                    onChange={(e) => setField("email", e.target.value)}
                  />
                  {errors.email ? <span className="inq-err">{errors.email}</span> : null}
                </div>

                <div className="inq-field">
                  <label htmlFor="inq-company">Company / Business Name (Optional)</label>
                  <input
                    id="inq-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your company or brand"
                    value={form.company}
                    onChange={(e) => setField("company", e.target.value)}
                  />
                </div>

                <div className="inq-field">
                  <label htmlFor="inq-website">Website or Social Media Link (Optional)</label>
                  <input
                    id="inq-website"
                    name="website"
                    type="url"
                    placeholder="https://yourwebsite.com or @handle link"
                    value={form.website}
                    aria-invalid={!!errors.website}
                    onChange={(e) => setField("website", e.target.value)}
                  />
                  {errors.website ? <span className="inq-err">{errors.website}</span> : null}
                </div>
              </div>
            </fieldset>

            <fieldset className="inq-group">
              <legend>Contact Number</legend>
              <div className="inq-grid">
                <div className="inq-field inq-full">
                  <label htmlFor="inq-phone">
                    Phone Number / WhatsApp Number <abbr title="required">*</abbr>
                  </label>
                  <input
                    id="inq-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    aria-invalid={!!errors.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                  />
                  <span className="inq-hint">
                    Used to connect with you directly by phone or WhatsApp (include country code if outside India).
                  </span>
                  {errors.phone ? <span className="inq-err">{errors.phone}</span> : null}
                </div>
              </div>
            </fieldset>

            <fieldset className="inq-group">
              <legend>Project Information</legend>
              <div className="inq-grid">
                <div className="inq-field inq-full">
                  <label htmlFor="inq-service">
                    What service are you interested in? <abbr title="required">*</abbr>
                  </label>
                  <select
                    id="inq-service"
                    name="service"
                    required
                    value={form.service}
                    aria-invalid={!!errors.service}
                    onChange={(e) => setField("service", e.target.value)}
                  >
                    <option value="">Select a service</option>
                    {INQUIRY_SERVICES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.service ? <span className="inq-err">{errors.service}</span> : null}
                </div>

                <div className="inq-field inq-full">
                  <label htmlFor="inq-desc">
                    Briefly describe your project or requirements. <abbr title="required">*</abbr>
                  </label>
                  <textarea
                    id="inq-desc"
                    name="description"
                    required
                    rows={4}
                    placeholder="Tell us what you're trying to achieve, your goals, or any context you already have..."
                    value={form.description}
                    aria-invalid={!!errors.description}
                    onChange={(e) => setField("description", e.target.value)}
                  />
                  {errors.description ? (
                    <span className="inq-err">{errors.description}</span>
                  ) : null}
                </div>

                <div className="inq-field">
                  <label htmlFor="inq-budget">
                    What is your estimated budget? <abbr title="required">*</abbr>
                  </label>
                  <select
                    id="inq-budget"
                    name="budget"
                    required
                    value={form.budget}
                    aria-invalid={!!errors.budget}
                    onChange={(e) => setField("budget", e.target.value)}
                  >
                    <option value="">Select estimated budget</option>
                    {INQUIRY_BUDGETS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.budget ? <span className="inq-err">{errors.budget}</span> : null}
                </div>

                <div className="inq-field">
                  <label htmlFor="inq-timeline">
                    When would you like to start? <abbr title="required">*</abbr>
                  </label>
                  <select
                    id="inq-timeline"
                    name="timeline"
                    required
                    value={form.timeline}
                    aria-invalid={!!errors.timeline}
                    onChange={(e) => setField("timeline", e.target.value)}
                  >
                    <option value="">Select timeline</option>
                    {INQUIRY_TIMELINES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.timeline ? <span className="inq-err">{errors.timeline}</span> : null}
                </div>

                <div className="inq-field inq-full">
                  <label htmlFor="inq-source">How did you hear about AAKAR? (Optional)</label>
                  <select
                    id="inq-source"
                    name="source"
                    value={form.source}
                    onChange={(e) => setField("source", e.target.value)}
                  >
                    <option value="">Select an option (optional)</option>
                    {INQUIRY_SOURCES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>

            {submitError ? (
              <p className="inq-banner-err" role="alert">
                {submitError}
              </p>
            ) : null}

            <div className="inq-foot">
              <p className="inq-privacy">
                Your details are used only to respond to your inquiry.
              </p>
              <button type="submit" className="btn inq-submit" disabled={submitting}>
                {submitting ? "Sending…" : "Submit Inquiry →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
