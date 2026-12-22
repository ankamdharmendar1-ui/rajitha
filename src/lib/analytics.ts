export type AnalyticsEventType =
  | "page_view"
  | "category_click"
  | "product_click"
  | "add_to_cart"
  | "buy_now"
  | "checkout_start";

export interface AnalyticsSnapshot {
  totalPageViews: number;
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

const store: AnalyticsSnapshot = {
  totalPageViews: 0,
  totalClicks: 0,
  categoryClicks: {},
  productClicks: {},
  addToCartCount: 0,
  buyNowCount: 0,
  checkoutStartCount: 0,
  recentEvents: [],
  since: new Date().toISOString(),
};

export function recordAnalyticsEvent(
  type: AnalyticsEventType,
  label = ""
): void {
  const cleanLabel = label.trim().slice(0, 80);

  if (type === "page_view") {
    store.totalPageViews += 1;
  } else {
    store.totalClicks += 1;
    if (type === "category_click" && cleanLabel) {
      store.categoryClicks[cleanLabel] =
        (store.categoryClicks[cleanLabel] ?? 0) + 1;
    } else if (type === "product_click" && cleanLabel) {
      store.productClicks[cleanLabel] =
        (store.productClicks[cleanLabel] ?? 0) + 1;
    } else if (type === "add_to_cart") {
      store.addToCartCount += 1;
      if (cleanLabel) {
        store.productClicks[cleanLabel] =
          (store.productClicks[cleanLabel] ?? 0) + 1;
      }
    } else if (type === "buy_now") {
      store.buyNowCount += 1;
    } else if (type === "checkout_start") {
      store.checkoutStartCount += 1;
    }
  }

  store.recentEvents.unshift({
    type,
    label: cleanLabel || type,
    timestamp: new Date().toISOString(),
  });
  if (store.recentEvents.length > 40) {
    store.recentEvents.length = 40;
  }
}

export function getAnalyticsSnapshot(): AnalyticsSnapshot {
  return {
    ...store,
    categoryClicks: { ...store.categoryClicks },
    productClicks: { ...store.productClicks },
    recentEvents: [...store.recentEvents],
  };
}
