"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

/** Legacy CDN path — currently 404s (PSI Best Practices). Probe before inject. */
const REALSCOUT_SCRIPT =
  "https://em.realscout.com/widgets/realscout-web-components.js";

/**
 * Loads RealScout web components only when the CDN responds 200.
 * Avoids console 404 noise that tanks Best Practices while the account
 * script URL is refreshed from Marketing → Widgets.
 */
export default function RealScoutScript() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = () => {
      // Only inject when CDN returns 200 — current path 404s and tanks BP score.
      // Refresh URL from RealScout Marketing → Widgets when available.
      fetch(REALSCOUT_SCRIPT, { method: "HEAD", mode: "cors" })
        .then((res) => {
          if (!cancelled && res.ok) setSrc(REALSCOUT_SCRIPT);
        })
        .catch(() => {
          /* CORS/network: leave unloaded rather than emit a 404 console error */
        });
    };

    const ric = (
      window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number },
        ) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;

    if (typeof ric === "function") {
      const id = ric(load, { timeout: 4000 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback?.(id);
      };
    }

    const t = window.setTimeout(load, 2000);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, []);

  if (!src) return null;

  return (
    <Script
      src={src}
      strategy="lazyOnload"
      onError={() => {
        setSrc(null);
      }}
    />
  );
}
