"use client";

import type { AnalyticsEventType } from "@/lib/analytics";

export function trackStoreEvent(type: AnalyticsEventType, label = ""): void {
  if (typeof window === "undefined") return;
  try {
    const body = JSON.stringify({ type, label });
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/track", blob);
      return;
    }
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Non-blocking telemetry
  }
}
