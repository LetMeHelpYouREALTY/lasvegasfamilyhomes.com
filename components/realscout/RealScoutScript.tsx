"use client";

import Script from "next/script";

/** Current RealScout widget bundle (Marketing → Widgets head snippet). */
export const REALSCOUT_WIDGET_SCRIPT =
  "https://em.realscout.com/widgets/realscout-web-components.umd.js";

/**
 * Load RealScout web components once, after window load, so the ~207 KiB
 * UMD does not compete with LCP (PSI mobile LCP spiked when this was
 * afterInteractive).
 */
export default function RealScoutScript() {
  return (
    <Script
      id="realscout-web-components"
      src={REALSCOUT_WIDGET_SCRIPT}
      type="module"
      strategy="lazyOnload"
    />
  );
}
