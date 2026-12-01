"use client";

import CalendlyButton from "@/components/calendly/CalendlyButton";
import { openContactModal } from "@/components/luxury/ContactModal";
import { CTA_PHONE, CTA_TEL } from "@/lib/luxury";

/**
 * Fixed mobile engagement bar — Call / Schedule / Message.
 * Desktop keeps the floating Contact pill in Navbar.
 */
export default function MobileActionBar() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-luxury-charcoal/95 text-white backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Quick contact actions"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-3">
        <li>
          <a
            href={CTA_TEL}
            className="flex min-h-14 flex-col items-center justify-center gap-0.5 px-2 py-2 font-sans text-[10px] uppercase tracking-luxury hover:opacity-100"
            aria-label={`Call Dr. Jan Duffy at ${CTA_PHONE}`}
          >
            <span className="text-luxury-gold">Call</span>
            <span className="truncate text-[9px] opacity-70">{CTA_PHONE}</span>
          </a>
        </li>
        <li>
          <CalendlyButton
            text="Schedule"
            className="flex min-h-14 w-full flex-col items-center justify-center gap-0.5 px-2 py-2 font-sans text-[10px] uppercase tracking-luxury text-white hover:opacity-100"
            ariaLabel="Schedule a consultation with Dr. Jan Duffy"
          />
        </li>
        <li>
          <button
            type="button"
            onClick={openContactModal}
            className="flex min-h-14 w-full flex-col items-center justify-center gap-0.5 px-2 py-2 font-sans text-[10px] uppercase tracking-luxury hover:opacity-100"
            aria-label="Send a message to Dr. Jan Duffy"
          >
            <span className="text-luxury-gold">Message</span>
            <span className="text-[9px] opacity-70">Contact form</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
