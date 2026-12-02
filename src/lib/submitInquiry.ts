import {
  CONTACT_EMAIL,
  WHATSAPP_URL,
  buildWhatsAppUrl,
} from "@/data/sjEventsData";

export type InquiryFormSource = "hero-quote" | "contact-consultation";

export interface InquiryInput {
  source: InquiryFormSource;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  location?: string;
  eventType?: string;
  serviceRequired?: string;
  teamSize?: string;
  budget?: string;
  preferredDate?: string;
  referralSource?: string;
}

export interface InquiryPayload {
  source: InquiryFormSource;
  referenceId: string;
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  eventType: string;
  serviceRequired: string;
  teamSize: string;
  budget: string;
  preferredDate: string;
  referralSource: string;
}

export const WEB3FORMS_API_URL = "https://api.web3forms.com/submit";

export interface InquirySubmissionResult {
  payload: InquiryPayload;
  delivered: boolean;
  errorMessage: string;
  web3FormsConfigured: boolean;
  endpoint: string;
  whatsappUrl: string;
  mailtoUrl: string;
  formattedSummary: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function normalizeIndianPhone(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return trimmed.startsWith("+") ? trimmed : `+91 ${trimmed}`;
}

/**
 * Splits a single email-or-phone input (used in the Hero quick quote card)
 * into structured `email` and `phone` fields.
 */
export function parseContactInput(rawContact: string): {
  email: string;
  phone: string;
} {
  const trimmed = rawContact.trim();
  if (!trimmed) return { email: "", phone: "" };
  if (trimmed.includes("@")) {
    return { email: trimmed, phone: "" };
  }
  return { email: "", phone: normalizeIndianPhone(trimmed) };
}

export function createInquiryPayload(input: InquiryInput): InquiryPayload {
  const timestamp = new Date().toISOString();
  const referenceId = `SJ-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;
  const service = (input.eventType || input.serviceRequired || "").trim();

  return {
    source: input.source,
    referenceId,
    timestamp,
    name: input.name.trim(),
    email: (input.email ?? "").trim(),
    phone: normalizeIndianPhone(input.phone ?? ""),
    company: (input.company ?? "").trim(),
    location: (input.location ?? "").trim(),
    eventType: service,
    serviceRequired: service,
    teamSize: (input.teamSize ?? "").trim(),
    budget: (input.budget ?? "").trim(),
    preferredDate: (input.preferredDate ?? "").trim(),
    referralSource: (input.referralSource ?? "").trim(),
  };
}

export function formatInquirySummary(fields: Partial<InquiryPayload>): string {
  const service = fields.eventType || fields.serviceRequired;
  const lines = [
    fields.referenceId ? `Reference ID: ${fields.referenceId}` : "",
    fields.name ? `Name: ${fields.name}` : "",
    fields.email ? `Email: ${fields.email}` : "",
    fields.phone ? `Phone: ${fields.phone}` : "",
    fields.company ? `Company: ${fields.company}` : "",
    fields.location ? `Location / Venue: ${fields.location}` : "",
    service ? `Event / Service: ${service}` : "",
    fields.teamSize ? `Team Size: ${fields.teamSize}` : "",
    fields.budget ? `Budget: ${fields.budget}` : "",
    fields.preferredDate ? `Preferred Date: ${fields.preferredDate}` : "",
    fields.referralSource ? `Referral Source: ${fields.referralSource}` : "",
  ].filter(Boolean);

  return lines.join("\n");
}

export function buildInquiryWhatsAppUrl(
  fields: Partial<InquiryPayload>
): string {
  const summary = formatInquirySummary(fields);
  if (!summary) return WHATSAPP_URL;
  return buildWhatsAppUrl(
    `Hi SJ Events, I would like to inquire about an event:\n${summary}`
  );
}

export function buildInquiryMailtoUrl(
  fields: Partial<InquiryPayload>
): string {
  const service =
    fields.eventType || fields.serviceRequired || "Event & Manpower Inquiry";
  const subjectParts = [
    "SJ Events Inquiry",
    fields.referenceId ? `[${fields.referenceId}]` : "",
    `- ${service}`,
    fields.name ? `(${fields.name})` : "",
  ].filter(Boolean);

  const summary = formatInquirySummary(fields);
  const bodyLines = [
    "Hi SJ Events Team,",
    "",
    "Please find my event inquiry details below:",
    "",
    summary,
    fields.timestamp ? `Submitted At: ${fields.timestamp}` : "",
  ].filter((line) => line !== undefined);

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subjectParts.join(" ")
  )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}

/**
 * Submits normalized inquiry payload automatically via Web3Forms (`https://api.web3forms.com/submit`)
 * using `process.env.NEXT_PUBLIC_WEB3FORMS_KEY`, records locally via `/api/inquiry` when available,
 * and returns direct WhatsApp + mailto fallback links plus any delivery error message.
 */
export async function submitInquiry(
  input: InquiryInput
): Promise<InquirySubmissionResult> {
  const payload = createInquiryPayload(input);
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || "";
  const web3FormsConfigured =
    accessKey.length > 0 && accessKey !== "YOUR_WEB3FORMS_ACCESS_KEY";
  const fallbackEndpoint =
    process.env.NEXT_PUBLIC_INQUIRY_WEBHOOK_URL?.trim() || "/api/inquiry";

  const whatsappUrl = buildInquiryWhatsAppUrl(payload);
  const mailtoUrl = buildInquiryMailtoUrl(payload);
  const formattedSummary = formatInquirySummary(payload);

  const web3FormsBody = {
    access_key: accessKey,
    subject: `New SJ Events Inquiry (${payload.referenceId}) from ${payload.name}`,
    from_name: "SJ Events Website",
    ...(payload.email ? { replyto: payload.email } : {}),
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    company: payload.company,
    location: payload.location,
    service: payload.serviceRequired,
    teamSize: payload.teamSize,
    budget: payload.budget,
    preferredDate: payload.preferredDate,
    referralSource: payload.referralSource,
    referenceId: payload.referenceId,
  };

  let delivered = false;
  let errorMessage = "";
  const endpoint = web3FormsConfigured ? WEB3FORMS_API_URL : fallbackEndpoint;

  const postJsonWithTimeout = async (url: string, body: unknown) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    try {
      return await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  if (!web3FormsConfigured) {
    errorMessage =
      "Automatic email delivery is not configured yet (NEXT_PUBLIC_WEB3FORMS_KEY is missing). Please click Send via Email or Send via WhatsApp below so your inquiry reaches our Chennai desk immediately.";
  } else {
    try {
      const response = await postJsonWithTimeout(
        WEB3FORMS_API_URL,
        web3FormsBody
      );
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (response.ok && data?.success) {
        delivered = true;
      } else {
        delivered = false;
        errorMessage =
          data?.message ||
          "We could not complete automatic email delivery right now. Please use Send via Email or Send via WhatsApp below.";
      }
    } catch {
      delivered = false;
      errorMessage =
        "Network error while sending automatic email. Please use Send via Email or Send via WhatsApp below.";
    }
  }

  // Record locally or forward to custom webhook if configured (non-blocking if static host)
  try {
    await postJsonWithTimeout(fallbackEndpoint, payload);
  } catch {
    // Expected on static-only hosts without route handlers
  }

  return {
    payload,
    delivered,
    errorMessage,
    web3FormsConfigured,
    endpoint,
    whatsappUrl,
    mailtoUrl,
    formattedSummary,
  };
}
