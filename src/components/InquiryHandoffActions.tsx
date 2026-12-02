"use client";

import React from "react";
import { Mail, MessageCircle, RotateCcw } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "@/data/sjEventsData";

interface InquiryHandoffActionsProps {
  whatsappUrl: string;
  mailtoUrl: string;
  onReset: () => void;
  resetLabel: string;
  compact?: boolean;
  showEmailFallback?: boolean;
}

export default function InquiryHandoffActions({
  whatsappUrl,
  mailtoUrl,
  onReset,
  resetLabel,
  compact = false,
  showEmailFallback = true,
}: InquiryHandoffActionsProps) {
  return (
    <div
      className={
        compact
          ? "mt-4 flex flex-col gap-2"
          : "mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
      }
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-white font-bold shadow-sm transition-all duration-200 hover:bg-[#1fb857] ${
          compact ? "w-full px-4 py-2.5 text-xs" : "px-5 py-3 text-sm"
        }`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>Send via WhatsApp ({CONTACT_PHONE_DISPLAY})</span>
      </a>

      {showEmailFallback && (
        <a
          href={mailtoUrl}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[#2B3278]/20 bg-[#F7F6FB] font-semibold text-[#2B3278] transition-colors hover:border-[#4BB5C1] hover:bg-[#ECE9F6] ${
            compact ? "w-full px-4 py-2.5 text-xs" : "px-5 py-3 text-sm"
          }`}
        >
          <Mail className="h-4 w-4 shrink-0 text-[#4BB5C1]" />
          <span>Send via Email ({CONTACT_EMAIL})</span>
        </a>
      )}

      <button
        type="button"
        onClick={onReset}
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 font-bold text-[#0F172A] transition-colors hover:bg-slate-200 cursor-pointer ${
          compact ? "w-full px-4 py-2 text-xs" : "px-5 py-3 text-sm"
        }`}
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>{resetLabel}</span>
      </button>
    </div>
  );
}
