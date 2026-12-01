"use client";

import CalendlyButton from "@/components/calendly/CalendlyButton";
import { openContactModal } from "@/components/luxury/ContactModal";
import { CTA_PHONE, CTA_TEL } from "@/lib/luxury";

/** Primary conversion row for the homepage hero (below browse links). */
export default function HeroEngagementCtas() {
  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
      <a
        href={CTA_TEL}
        className="lp-btn lp-btn-light min-h-11"
        aria-label={`Call Dr. Jan Duffy at ${CTA_PHONE}`}
      >
        Call {CTA_PHONE}
      </a>
      <CalendlyButton
        text="Book a Consultation"
        className="lp-btn lp-btn-light min-h-11 border border-white/40 bg-transparent"
        ariaLabel="Book a consultation with Dr. Jan Duffy"
      />
      <button
        type="button"
        onClick={openContactModal}
        className="lp-btn lp-btn-light min-h-11 border border-transparent bg-white/10"
      >
        Message
      </button>
    </div>
  );
}
