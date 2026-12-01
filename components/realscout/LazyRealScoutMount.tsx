"use client";

import { useEffect, useState, type ReactNode } from "react";

type LazyRealScoutMountProps = {
  children: ReactNode;
  /** Delay after idle before mounting widgets (ms). */
  timeoutMs?: number;
};

/**
 * Defers RealScout custom-element mounts until after first paint / idle so
 * listing-card images and the UMD do not contend with the hero LCP.
 */
export default function LazyRealScoutMount({
  children,
  timeoutMs = 2500,
}: LazyRealScoutMountProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const arm = () => {
      if (cancelled) return;
      setReady(true);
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
      const id = ric(arm, { timeout: timeoutMs });
      return () => {
        cancelled = true;
        window.cancelIdleCallback?.(id);
      };
    }

    const t = window.setTimeout(arm, timeoutMs);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [timeoutMs]);

  if (!ready) {
    return (
      <div
        className="min-h-[120px] w-full"
        aria-hidden
        data-realscout-placeholder
      />
    );
  }

  return <>{children}</>;
}
