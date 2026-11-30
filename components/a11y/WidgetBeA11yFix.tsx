"use client";

import { useEffect } from "react";

/**
 * WidgetBe injects an untitled iframe (name=widgetCta). PSI Accessibility
 * flags it — set a title when/if it appears.
 */
export default function WidgetBeA11yFix() {
  useEffect(() => {
    const apply = () => {
      document
        .querySelectorAll<HTMLIFrameElement>(
          'iframe[name="widgetCta"]:not([title])',
        )
        .forEach((frame) => {
          frame.title = "Chat and contact widget";
        });
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, []);

  return null;
}