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

async function readAllOrders(): Promise<Record<string, OrderRecord>> {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    return JSON.parse(raw) as Record<string, OrderRecord>;
  } catch {
    return {};
  }
}

async function writeAllOrders(orders: Record<string, OrderRecord>): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpFile = `${ORDERS_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(orders, null, 2), "utf8");
  await fs.rename(tmpFile, ORDERS_FILE);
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
