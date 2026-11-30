"use client";

import Script from "next/script";

/** Current RealScout widget bundle (Marketing → Widgets head snippet). */
export const REALSCOUT_WIDGET_SCRIPT =
  "https://em.realscout.com/widgets/realscout-web-components.umd.js";

/**
 * Load RealScout web components once globally.
 * Script is only required once even when embedding multiple widgets.
 */
export default function RealScoutScript() {
  return (
    <Script
      src={REALSCOUT_WIDGET_SCRIPT}
      type="module"
      strategy="afterInteractive"
    />
  );
}
