import { NextResponse } from "next/server";
import type { InquiryPayload } from "@/lib/submitInquiry";

export async function POST(request: Request) {
  let body: Partial<InquiryPayload>;
  try {
    body = (await request.json()) as Partial<InquiryPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";

  if (!name || (!email && !phone)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Name and at least one contact detail (email or phone) are required.",
      },
      { status: 400 }
    );
  }

  const record: InquiryPayload = {
    source: body.source === "hero-quote" ? "hero-quote" : "contact-consultation",
    referenceId:
      typeof body.referenceId === "string" && body.referenceId.trim()
        ? body.referenceId.trim()
        : `SJ-${new Date().getFullYear()}-${Math.floor(
            1000 + Math.random() * 9000
          )}`,
    timestamp:
      typeof body.timestamp === "string" && body.timestamp.trim()
        ? body.timestamp.trim()
        : new Date().toISOString(),
    name,
    email,
    phone,
    company: typeof body.company === "string" ? body.company.trim() : "",
    location: typeof body.location === "string" ? body.location.trim() : "",
    eventType: typeof body.eventType === "string" ? body.eventType.trim() : "",
    serviceRequired:
      typeof body.serviceRequired === "string"
        ? body.serviceRequired.trim()
        : "",
    teamSize: typeof body.teamSize === "string" ? body.teamSize.trim() : "",
    budget: typeof body.budget === "string" ? body.budget.trim() : "",
    preferredDate:
      typeof body.preferredDate === "string" ? body.preferredDate.trim() : "",
    referralSource:
      typeof body.referralSource === "string" ? body.referralSource.trim() : "",
  };

  console.info("[SJ Events Inquiry]", JSON.stringify(record));

  const upstreamWebhook = process.env.INQUIRY_WEBHOOK_URL?.trim();
  let forwarded = false;

  if (upstreamWebhook) {
    try {
      const upstreamRes = await fetch(upstreamWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      forwarded = upstreamRes.ok;
    } catch {
      forwarded = false;
    }
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId: record.referenceId,
      receivedAt: record.timestamp,
      forwarded,
    },
    { status: 200 }
  );
}
