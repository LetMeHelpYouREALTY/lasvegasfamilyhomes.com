"use client";

import "./types";

interface CalendlyButtonProps {
  url?: string;
  text?: string;
  className?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
}

/**
 * Opens Calendly popup. Relies on root-layout lazyOnload of widget.js —
 * do not load the script again here (PSI flagged duplicate third-party weight).
 */
export default function CalendlyButton({
  url = "https://calendly.com/drjanduffy/appointment",
  text = "Schedule time with me",
  className = "inline-flex min-h-11 items-center justify-center bg-luxury-charcoal px-6 py-3 font-sans text-[11px] uppercase tracking-luxury text-white transition hover:opacity-90",
  children,
  ariaLabel,
}: CalendlyButtonProps) {
  const handleClick = () => {
    if (typeof window !== "undefined" && window.Calendly) {
      window.Calendly.initPopupWidget({ url });
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel ?? text}
    >
      {children || text}
    </button>
  );
}
