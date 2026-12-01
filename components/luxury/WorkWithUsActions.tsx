"use client";

import Link from "next/link";
import CalendlyButton from "@/components/calendly/CalendlyButton";
import { CTA_PHONE, CTA_TEL } from "@/lib/luxury";

export default function WorkWithUsActions() {
  return (
    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
      <a href={CTA_TEL} className="lp-btn lp-btn-light min-h-11">
        Call {CTA_PHONE}
      </a>
      <CalendlyButton
        text="Schedule a Conversation"
        className="lp-btn lp-btn-light min-h-11 border border-white/40 bg-transparent"
        ariaLabel="Schedule a conversation with Dr. Jan Duffy"
      />
      <Link href="/contact" className="lp-btn lp-btn-light min-h-11 bg-white/10">
        Contact Page
      </Link>
    </div>
  );
}
