export const INQUIRY_SERVICES = [
  "Website Development",
  "UI/UX Design",
  "Graphic Design & Branding",
  "AI Automation & Tech Solutions",
  "Digital Products & Apps",
  "Other",
] as const;

export const INQUIRY_BUDGETS = [
  "Below ₹5,000",
  "₹5,000 – ₹15,000",
  "₹15,000 – ₹30,000",
  "₹30,000 – ₹50,000",
  "₹50,000+",
  "Not decided yet",
] as const;

export const INQUIRY_TIMELINES = [
  "Immediately",
  "Within 1–2 weeks",
  "Within a month",
  "Just exploring",
] as const;

export const INQUIRY_SOURCES = [
  "Instagram",
  "Google",
  "Referral",
  "Other",
] as const;

export type InquiryPayload = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  service: string;
  description: string;
  budget: string;
  timeline: string;
  source: string;
  /** Honeypot field — must stay empty */
  hp?: string;
  /** Client timestamp when form was opened */
  openedAt?: number;
};

export type InquiryField = keyof Omit<InquiryPayload, "hp" | "openedAt">;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanText(v: unknown, max = 2000): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export function isValidPhone(phone: string): boolean {
  if (!/^[+\d\s().-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidOptionalUrl(raw: string): boolean {
  if (!raw) return true;
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const u = new URL(candidate);
    return (u.protocol === "http:" || u.protocol === "https:") && u.hostname.includes(".");
  } catch {
    return false;
  }
}

export function validateInquiry(data: InquiryPayload): InquiryErrors {
  const errors: InquiryErrors = {};

  if (data.fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!EMAIL_RE.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.phone) {
    errors.phone = "Please enter your phone or WhatsApp number.";
  } else if (!isValidPhone(data.phone)) {
    errors.phone = "Please enter a valid phone or WhatsApp number (7–15 digits).";
  }

  if (data.website && !isValidOptionalUrl(data.website)) {
    errors.website = "Please enter a valid website or social link.";
  }

  if (!INQUIRY_SERVICES.includes(data.service as (typeof INQUIRY_SERVICES)[number])) {
    errors.service = "Please select a service you are interested in.";
  }

  if (data.description.length < 10) {
    errors.description = "Please share a brief description of your project (at least 10 characters).";
  }

  if (!INQUIRY_BUDGETS.includes(data.budget as (typeof INQUIRY_BUDGETS)[number])) {
    errors.budget = "Please select an estimated budget.";
  }

  if (!INQUIRY_TIMELINES.includes(data.timeline as (typeof INQUIRY_TIMELINES)[number])) {
    errors.timeline = "Please select when you would like to start.";
  }

  if (data.source && !INQUIRY_SOURCES.includes(data.source as (typeof INQUIRY_SOURCES)[number])) {
    errors.source = "Please select a valid option.";
  }

  return errors;
}
