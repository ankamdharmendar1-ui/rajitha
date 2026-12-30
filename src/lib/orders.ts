import fs from "node:fs/promises";
import path from "node:path";

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  priceInr: number;
  quantity: number;
  weightGrams: number;
}

export interface TrackingScan {
  status: string;
  location: string;
  timestamp: string;
  instructions: string;
}

export interface ShipmentInfo {
  provider: "Delhivery One";
  mode: "live" | "demo";
  waybill: string;
  status: "Manifested" | "In Transit" | "Out for Delivery" | "Delivered" | "Pending";
  estimatedDelivery: string;
  originPin: string;
  destinationPin: string;
  trackingUrl: string;
  scans: TrackingScan[];
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  totalWeightGrams: number;
  dimensionsCm?: {
    length: number;
    width: number;
    height: number;
  };
  paymentMethod: "razorpay" | "cod";
  paymentStatus: "pending" | "paid" | "failed" | "cod_confirmed";
  integrationMode: "live" | "demo";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    pincode: string;
  };
  shipment?: ShipmentInfo;
}

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

// In-memory fallback for stateless/edge runtimes (e.g. Cloudflare Workers), capped to prevent unbounded growth
const MAX_MEMORY_ORDERS = 500;
const memoryOrders: Record<string, OrderRecord> = {};

function pruneMemoryOrders(): void {
  const keys = Object.keys(memoryOrders);
  if (keys.length <= MAX_MEMORY_ORDERS) return;
  const excess = keys.length - MAX_MEMORY_ORDERS;
  for (let i = 0; i < excess; i++) {
    delete memoryOrders[keys[i]];
  }
}

async function readAllOrders(): Promise<Record<string, OrderRecord>> {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Record<string, OrderRecord>;
    return { ...memoryOrders, ...parsed };
  } catch {
    return { ...memoryOrders };
  }
}

async function writeAllOrders(orders: Record<string, OrderRecord>): Promise<void> {
  Object.assign(memoryOrders, orders);
  pruneMemoryOrders();
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpFile = `${ORDERS_FILE}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(orders, null, 2), "utf8");
    await fs.rename(tmpFile, ORDERS_FILE);
  } catch {
    // Filesystem is read-only on Cloudflare Workers; memoryOrders already updated
  }
}

export async function saveOrder(order: OrderRecord): Promise<OrderRecord> {
  const orders = await readAllOrders();
  orders[order.orderId] = order;
  await writeAllOrders(orders);
  return order;
}

export async function getOrderById(orderId: string): Promise<OrderRecord | null> {
  const orders = await readAllOrders();
  return orders[orderId] ?? null;
}

export async function getOrderByRazorpayOrderId(
  razorpayOrderId: string
): Promise<OrderRecord | null> {
  const orders = await readAllOrders();
  return (
    Object.values(orders).find(
      (order) => order.razorpayOrderId === razorpayOrderId
    ) ?? null
  );
}

export async function getOrderByWaybill(
  waybill: string
): Promise<OrderRecord | null> {
  const orders = await readAllOrders();
  return (
    Object.values(orders).find((order) => order.shipment?.waybill === waybill) ??
    null
  );
}

export async function updateOrder(
  orderId: string,
  updater: (current: OrderRecord) => OrderRecord
): Promise<OrderRecord | null> {
  const orders = await readAllOrders();
  const existing = orders[orderId];
  if (!existing) return null;
  const updated = updater({
    ...existing,
    updatedAt: new Date().toISOString(),
  });
  orders[orderId] = updated;
  await writeAllOrders(orders);
  return updated;
}
