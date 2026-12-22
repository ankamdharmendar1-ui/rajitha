export type AnalyticsEventType =
  | "page_view"
  | "category_click"
  | "product_click"
  | "add_to_cart"
  | "buy_now"
  | "checkout_start";

interface StoredEvent {
  type: AnalyticsEventType;
  label: string;
  ts: number;
}

export interface AnalyticsSnapshot {
  pageViews: {
    last60m: number;
    today: number;
    yesterday: number;
    last7d: number;
  };
  totalProductClicks: number;
  totalClicks: number;
  categoryClicks: Record<string, number>;
  productClicks: Record<string, number>;
  addToCartCount: number;
  buyNowCount: number;
  checkoutStartCount: number;
  recentEvents: Array<{
    type: AnalyticsEventType;
    label: string;
    timestamp: string;
  }>;
  since: string;
}

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const EIGHT_DAYS_MS = 8 * 24 * 60 * 60 * 1000;
const MAX_EVENTS = 10_000;

const eventLog: StoredEvent[] = [];
const startedAt = new Date().toISOString();

function getIstDayStartMs(utcMs: number): number {
  const istMs = utcMs + IST_OFFSET_MS;
  const d = new Date(istMs);
  const istMidnight = Date.UTC(
    d.getUTCFullYear(),
    d.getUTCMonth(),
    d.getUTCDate()
  );
  return istMidnight - IST_OFFSET_MS;
}

export function recordAnalyticsEvent(
  type: AnalyticsEventType,
  label = ""
): void {
  const now = Date.now();
  const cleanLabel = label.trim().slice(0, 80);

  eventLog.push({
    type,
    label: cleanLabel || type,
    ts: now,
  });

  // Prune events older than 8 days or beyond MAX_EVENTS
  const cutoff = now - EIGHT_DAYS_MS;
  while (
    eventLog.length > MAX_EVENTS ||
    (eventLog.length > 0 && eventLog[0].ts < cutoff)
  ) {
    eventLog.shift();
  }
}

export function getAnalyticsSnapshot(): AnalyticsSnapshot {
  const now = Date.now();
  const last60mCutoff = now - 60 * 60 * 1000;
  const todayStart = getIstDayStartMs(now);
  const yesterdayStart = todayStart - 24 * 60 * 60 * 1000;
  const last7dCutoff = todayStart - 6 * 24 * 60 * 60 * 1000;

  let views60m = 0;
  let viewsToday = 0;
  let viewsYesterday = 0;
  let views7d = 0;
  let totalProductClicks = 0;
  let totalClicks = 0;
  let addToCartCount = 0;
  let buyNowCount = 0;
  let checkoutStartCount = 0;

  const categoryClicks: Record<string, number> = {};
  const productClicks: Record<string, number> = {};

  for (const ev of eventLog) {
    if (ev.type === "page_view") {
      if (ev.ts >= last60mCutoff) views60m += 1;
      if (ev.ts >= todayStart) viewsToday += 1;
      else if (ev.ts >= yesterdayStart && ev.ts < todayStart) viewsYesterday += 1;
      if (ev.ts >= last7dCutoff) views7d += 1;
      continue;
    }

    if (ev.ts < last7dCutoff) continue;

    totalClicks += 1;
    if (ev.type === "category_click" && ev.label) {
      categoryClicks[ev.label] = (categoryClicks[ev.label] ?? 0) + 1;
    } else if (ev.type === "product_click") {
      totalProductClicks += 1;
      if (ev.label) {
        productClicks[ev.label] = (productClicks[ev.label] ?? 0) + 1;
      }
    } else if (ev.type === "add_to_cart") {
      addToCartCount += 1;
    } else if (ev.type === "buy_now") {
      buyNowCount += 1;
    } else if (ev.type === "checkout_start") {
      checkoutStartCount += 1;
    }
  }

  const recentEvents = eventLog
    .slice(-20)
    .reverse()
    .map((ev) => ({
      type: ev.type,
      label: ev.label,
      timestamp: new Date(ev.ts).toISOString(),
    }));

  return {
    pageViews: {
      last60m: views60m,
      today: viewsToday,
      yesterday: viewsYesterday,
      last7d: views7d,
    },
    totalProductClicks,
    totalClicks,
    categoryClicks,
    productClicks,
    addToCartCount,
    buyNowCount,
    checkoutStartCount,
    recentEvents,
    since: startedAt,
  };
}
