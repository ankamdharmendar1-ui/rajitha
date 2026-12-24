import crypto from "node:crypto";
import { calculateParcelDimensionsCm } from "./catalog";
import type { OrderRecord, ShipmentInfo, TrackingScan } from "./orders";

/**
 * Adds packaging weight for Delhivery One manifestation:
 * - 1 or 2 total items: +200g total box weight
 * - 3 or more total items: +200g per item
 */
function calculateDelhiveryGrossWeightGrams(
  netWeightGrams: number,
  totalQuantity: number
): number {
  const baseWeight = Math.max(100, netWeightGrams);
  const qty = Math.max(1, totalQuantity);
  const packingWeightGrams = qty <= 2 ? 200 : qty * 200;
  return baseWeight + packingWeightGrams;
}

function sanitizeDelhiveryText(value: string, maxLen = 200): string {
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[#&%;<>]/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, maxLen);
}

function getDelhiveryConfig() {
  return {
    baseUrl: process.env.DELHIVERY_BASE_URL?.trim() || "https://track.delhivery.com",
    originPin: process.env.DELHIVERY_ORIGIN_PIN?.trim() || "500092",
    pickupLocation:
      process.env.DELHIVERY_PICKUP_LOCATION?.trim() || "RAJITHA VEGETABLES B2C",
    pickupAdd:
      process.env.DELHIVERY_PICKUP_ADD?.trim() ||
      "H No 7-1-117C, Arvinda Enclave Street No. 6, Rajitha Vegetables, Chengicherla",
    pickupCity: process.env.DELHIVERY_PICKUP_CITY?.trim() || "Hyderabad",
    pickupState: process.env.DELHIVERY_PICKUP_STATE?.trim() || "Telangana",
    pickupPhone: process.env.DELHIVERY_PICKUP_PHONE?.trim() || "9121560613",
  };
}

export function isDelhiveryLiveConfigured(): boolean {
  return Boolean(process.env.DELHIVERY_API_TOKEN?.trim());
}

export interface ServiceabilityResult {
  pincode: string;
  serviceable: boolean;
  codAvailable: boolean;
  prepaidAvailable: boolean;
  estimatedDays: number;
  city?: string;
  state?: string;
  mode: "live" | "demo";
  message: string;
}

function estimateDaysFromPin(pincode: string): number {
  const firstDigit = Number(pincode[0]);
  if (firstDigit === 1 || firstDigit === 2) return 2;
  if (firstDigit === 3 || firstDigit === 4) return 3;
  if (firstDigit === 5 || firstDigit === 6) return 4;
  return 5;
}

function computeEstimatedDate(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Checks Delhivery One PIN code serviceability.
 */
export async function checkPincodeServiceability(
  pincode: string
): Promise<ServiceabilityResult> {
  if (!isDelhiveryLiveConfigured()) {
    const days = estimateDaysFromPin(pincode);
    return {
      pincode,
      serviceable: true,
      codAvailable: true,
      prepaidAvailable: true,
      estimatedDays: days,
      mode: "demo",
      message: `Delhivery One Express serviceable (Est. ${days}-${days + 1} business days)`,
    };
  }

  const cfg = getDelhiveryConfig();
  const token = process.env.DELHIVERY_API_TOKEN!.trim();
  const url = `${cfg.baseUrl}/c/api/pin-codes/json/?filter_codes=${encodeURIComponent(
    pincode
  )}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Token ${token}`,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) {
    throw new Error(`Delhivery serviceability check failed (${res.status})`);
  }

  const data = (await res.json()) as {
    delivery_codes?: Array<{
      postal_code?: {
        pin?: number;
        city?: string;
        state_code?: string;
        cod?: string;
        pre_paid?: string;
        pickup?: string;
        remarks?: string;
      };
    }>;
  };

  const postal = data.delivery_codes?.[0]?.postal_code;
  if (!postal) {
    return {
      pincode,
      serviceable: false,
      codAvailable: false,
      prepaidAvailable: false,
      estimatedDays: 0,
      mode: "live",
      message: "PIN code is currently not serviceable.",
    };
  }

  const codAvailable = postal.cod === "Y";
  const prepaidAvailable = postal.pre_paid === "Y";
  const serviceable = codAvailable || prepaidAvailable;
  const days = estimateDaysFromPin(pincode);

  return {
    pincode,
    serviceable,
    codAvailable,
    prepaidAvailable,
    estimatedDays: days,
    city: postal.city,
    state: postal.state_code,
    mode: "live",
    message: serviceable
      ? `Delivery available (${postal.city ?? pincode}) • Est. ${days}-${days + 1} days`
      : "PIN code is temporarily non-serviceable.",
  };
}

/**
 * Manifests a shipment in Delhivery One and returns an AWB Waybill.
 */
export async function createDelhiveryShipment(
  order: OrderRecord
): Promise<ShipmentInfo> {
  const days = estimateDaysFromPin(order.customer.pincode);
  const estimatedDelivery = computeEstimatedDate(days);
  const nowIso = new Date().toISOString();

  const cfg = getDelhiveryConfig();

  if (!isDelhiveryLiveConfigured()) {
    const waybill = `DLV${Date.now().toString().slice(-6)}${crypto
      .randomInt(1000, 9999)
      .toString()}`;

    const initialScans: TrackingScan[] = [
      {
        status: "Manifested",
        location: `${cfg.pickupLocation} (${cfg.originPin})`,
        timestamp: nowIso,
        instructions:
          "Shipment manifested with Delhivery One. Awaiting courier pickup.",
      },
    ];

    return {
      provider: "Delhivery One",
      mode: "demo",
      waybill,
      status: "Manifested",
      estimatedDelivery,
      originPin: cfg.originPin,
      destinationPin: order.customer.pincode,
      trackingUrl: `https://www.delhivery.com/track/package/${waybill}`,
      scans: initialScans,
    };
  }

  const token = process.env.DELHIVERY_API_TOKEN!.trim();

  // Safety guard: check Delhivery by ref_ids (orderId) before creating a new AWB
  try {
    const checkRes = await fetch(
      `${cfg.baseUrl}/api/v1/packages/json/?ref_ids=${encodeURIComponent(
        order.orderId
      )}`,
      {
        method: "GET",
        headers: {
          Authorization: `Token ${token}`,
          Accept: "application/json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      }
    );
    if (checkRes.ok) {
      const existingData = (await checkRes.json()) as {
        ShipmentData?: Array<{
          Shipment?: {
            AWB?: string;
            Status?: { Status?: string };
          };
        }>;
      };
      const existingShipment = existingData.ShipmentData?.find((item) => {
        const st = (item.Shipment?.Status?.Status || "").toLowerCase();
        return Boolean(item.Shipment?.AWB) && !st.includes("cancel");
      })?.Shipment;

      if (existingShipment?.AWB) {
        return {
          provider: "Delhivery One",
          mode: "live",
          waybill: existingShipment.AWB,
          status: "Manifested",
          estimatedDelivery,
          originPin: cfg.originPin,
          destinationPin: order.customer.pincode,
          trackingUrl: `https://www.delhivery.com/track/package/${existingShipment.AWB}`,
          scans: [],
        };
      }
    }
  } catch (dupErr) {
    console.warn("Delhivery duplicate ref_id check skipped:", dupErr);
  }

  const totalQuantity = order.items.reduce(
    (acc, item) => acc + item.quantity,
    0
  );
  const grossWeightGrams = calculateDelhiveryGrossWeightGrams(
    order.totalWeightGrams,
    totalQuantity
  );
  const dims = calculateParcelDimensionsCm(grossWeightGrams);
  const shipmentPayload: Record<string, string | number> = {
    name: sanitizeDelhiveryText(order.customer.name, 80),
    add: sanitizeDelhiveryText(
      `${order.customer.addressLine1} ${order.customer.addressLine2}`,
      220
    ),
    pin: order.customer.pincode,
    city: sanitizeDelhiveryText(order.customer.city, 60),
    state: sanitizeDelhiveryText(order.customer.state, 60),
    country: "India",
    phone: order.customer.phone,
    order: order.orderId,
    payment_mode: order.paymentMethod === "cod" ? "COD" : "Prepaid",
    products_desc: sanitizeDelhiveryText(
      order.items.map((i) => `${i.name} x${i.quantity}`).join(", "),
      200
    ),
    cod_amount: order.paymentMethod === "cod" ? String(order.totalInr) : "0",
    total_amount: String(order.totalInr),
    quantity: String(totalQuantity),
    pieces: 1,
    weight: grossWeightGrams,
    shipment_length: dims.length,
    shipment_width: dims.width,
    shipment_height: dims.height,
    shipping_mode: "Surface",
    return_pin: cfg.originPin,
    return_city: cfg.pickupCity,
    return_state: cfg.pickupState,
    return_country: "India",
    return_add: cfg.pickupAdd,
    return_phone: cfg.pickupPhone,
    seller_name: "Rajitha's Kitchen",
    seller_add: `${cfg.pickupAdd}, ${cfg.pickupCity}, ${cfg.pickupState}, India ${cfg.originPin}`,
  };

  const payload: Record<string, unknown> = {
    shipments: [shipmentPayload],
    pickup_location: {
      name: cfg.pickupLocation,
      add: cfg.pickupAdd,
      city: cfg.pickupCity,
      state: cfg.pickupState,
      pin: cfg.originPin,
      country: "India",
      phone: cfg.pickupPhone,
    },
  };

  const formBody = new URLSearchParams({
    format: "json",
    data: JSON.stringify(payload),
  });

  const res = await fetch(`${cfg.baseUrl}/api/cmu/create.json`, {
    method: "POST",
    headers: {
      Authorization: `Token ${token}`,
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: formBody.toString(),
  });

  const rawText = await res.text();
  let result: {
    success?: boolean;
    packages?: Array<{
      waybill?: string;
      status?: string;
      remarks?: string[];
    }>;
    rmk?: string;
  };
  try {
    result = JSON.parse(rawText);
  } catch {
    throw new Error(`Delhivery HTTP ${res.status}: ${rawText.slice(0, 120)}`);
  }

  const pkg = result.packages?.[0];
  if (!res.ok || !result.success || !pkg?.waybill) {
    throw new Error(
      result.rmk ||
        pkg?.remarks?.join(", ") ||
        `Delhivery HTTP ${res.status} shipment creation failed`
    );
  }

  return {
    provider: "Delhivery One",
    mode: "live",
    waybill: pkg.waybill,
    status: "Manifested",
    estimatedDelivery,
    originPin: cfg.originPin,
    destinationPin: order.customer.pincode,
    trackingUrl: `https://www.delhivery.com/track/package/${pkg.waybill}`,
    scans: [
      {
        status: pkg.status || "Manifested",
        location: `${cfg.pickupLocation} (${cfg.originPin})`,
        timestamp: nowIso,
        instructions: "Order manifested on Delhivery One.",
      },
    ],
  };
}

/**
 * Tracks a shipment on Delhivery One by Waybill (AWB).
 */
export async function trackDelhiveryShipment(
  waybill: string,
  storedShipment?: ShipmentInfo
): Promise<ShipmentInfo | null> {
  if (!isDelhiveryLiveConfigured() || waybill.startsWith("DLV")) {
    if (!storedShipment) return null;
    return storedShipment;
  }

  const cfg = getDelhiveryConfig();
  const token = process.env.DELHIVERY_API_TOKEN!.trim();
  const url = `${cfg.baseUrl}/api/v1/packages/json/?waybill=${encodeURIComponent(
    waybill
  )}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Token ${token}`,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) {
    return storedShipment ?? null;
  }

  const data = (await res.json()) as {
    ShipmentData?: Array<{
      Shipment?: {
        Status?: {
          Status?: string;
          StatusLocation?: string;
          StatusDateTime?: string;
          Instructions?: string;
        };
        Scans?: Array<{
          ScanDetail?: {
            Scan?: string;
            ScannedLocation?: string;
            ScanDateTime?: string;
            Instructions?: string;
          };
        }>;
      };
    }>;
  };

  const shipment = data.ShipmentData?.[0]?.Shipment;
  if (!shipment) {
    return storedShipment ?? null;
  }

  const scans: TrackingScan[] =
    shipment.Scans?.map((entry) => ({
      status: entry.ScanDetail?.Scan || "Update",
      location: entry.ScanDetail?.ScannedLocation || "Hub",
      timestamp: entry.ScanDetail?.ScanDateTime || new Date().toISOString(),
      instructions: entry.ScanDetail?.Instructions || "",
    })) ?? storedShipment?.scans ?? [];

  const liveStatus = shipment.Status?.Status || "In Transit";
  const normalizedStatus: ShipmentInfo["status"] =
    liveStatus.toLowerCase().includes("delivered")
      ? "Delivered"
      : liveStatus.toLowerCase().includes("out for delivery")
        ? "Out for Delivery"
        : liveStatus.toLowerCase().includes("manifest")
          ? "Manifested"
          : "In Transit";

  return {
    provider: "Delhivery One",
    mode: "live",
    waybill,
    status: normalizedStatus,
    estimatedDelivery: storedShipment?.estimatedDelivery || "In Transit",
    originPin: storedShipment?.originPin || cfg.originPin,
    destinationPin: storedShipment?.destinationPin || "",
    trackingUrl: `https://www.delhivery.com/track/package/${waybill}`,
    scans,
  };
}
