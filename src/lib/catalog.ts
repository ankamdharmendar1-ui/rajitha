export interface ProductDimensionsCm {
  length: number;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  seoTitle: string;
  category: "Karam Podi" | "Ginger Garlic Paste" | "Spice Powders";
  priceInr: number;
  compareAtInr?: number;
  weightGrams: number;
  dimensionsCm: ProductDimensionsCm;
  description: string;
  imageUrl: string;
  badge?: string;
  accentColor: string;
  inStock: boolean;
  rating: number;
  reviewsCount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "rk_karvepaaku_250",
    slug: "karvepaaku-karam-podi-250g",
    sku: "RK-KP-250",
    name: "Karvepaaku Karam Podi - 250g",
    seoTitle:
      "Rajitha's Kitchen Karvepaaku Karam Podi (Curry Leaf Powder) - 250g | Homemade Andhra Podi",
    category: "Karam Podi",
    priceInr: 180,
    compareAtInr: 215,
    weightGrams: 250,
    dimensionsCm: { length: 16, width: 11, height: 4 },
    imageUrl: "/products/karvepaaku-podi.jpg",
    description:
      "Authentic homemade Andhra-style curry leaf spice powder roasted with red chillies, urad dal, chana dal, and garlic. Sealed fresh in a resealable pouch.",
    badge: "Free Delivery",
    accentColor: "#15803d",
    inStock: true,
    rating: 4.9,
    reviewsCount: 142,
  },
  {
    id: "rk_karvepaaku_500",
    slug: "karvepaaku-karam-podi-500g",
    sku: "RK-KP-500",
    name: "Karvepaaku Karam Podi - 500g",
    seoTitle:
      "Rajitha's Kitchen Karvepaaku Karam Podi (Curry Leaf Powder) - 500g | Homemade Andhra Podi",
    category: "Karam Podi",
    priceInr: 360,
    compareAtInr: 420,
    weightGrams: 500,
    dimensionsCm: { length: 20, width: 14, height: 6 },
    imageUrl: "/products/karvepaaku-podi.jpg",
    description:
      "Family value pack of our signature Karvepaaku (Curry Leaf) Karam Podi. Perfect with hot steamed rice, ghee, idli, and dosa.",
    badge: "Free Delivery",
    accentColor: "#166534",
    inStock: true,
    rating: 4.9,
    reviewsCount: 98,
  },
  {
    id: "rk_idli_podi_250",
    slug: "idli-karam-podi-250g",
    sku: "RK-ID-250",
    name: "Idli Karam Podi - 250g",
    seoTitle:
      "Rajitha's Kitchen Idli Karam Podi (Idli Dosa Podi / Milagai Podi) - 250g | Traditional",
    category: "Karam Podi",
    priceInr: 190,
    compareAtInr: 225,
    weightGrams: 250,
    dimensionsCm: { length: 16, width: 11, height: 4 },
    imageUrl: "/products/idli-podi.jpg",
    description:
      "Traditional stone-ground style Idli Karam Podi blended with roasted lentils, dry red chillies, and hing for an aromatic breakfast.",
    badge: "Free Delivery",
    accentColor: "#ea580c",
    inStock: true,
    rating: 4.8,
    reviewsCount: 115,
  },
  {
    id: "rk_munagaku_250",
    slug: "munagaku-karam-podi-250g",
    sku: "RK-MK-250",
    name: "Munagaku Karam Podi - 250g",
    seoTitle:
      "Rajitha's Kitchen Munagaku Karam Podi (Murungaaku / Moringa Leaf Powder) - 250g | Homemade Andhra Podi",
    category: "Karam Podi",
    priceInr: 180,
    compareAtInr: 215,
    weightGrams: 250,
    dimensionsCm: { length: 16, width: 11, height: 4 },
    imageUrl: "/products/munagaku-podi.jpg",
    description:
      "Authentic homemade Andhra-style Munagaku (Murungaaku / Moringa Leaf) Karam Podi roasted with lentils, red chillies, cumin, and garlic. Rich in nutrients with zero preservatives.",
    badge: "Free Delivery",
    accentColor: "#15803d",
    inStock: true,
    rating: 4.9,
    reviewsCount: 84,
  },
  {
    id: "rk_avisala_250",
    slug: "avisala-karam-podi-250g",
    sku: "RK-AV-250",
    name: "Avisala Karam Podi - 250g",
    seoTitle:
      "Rajitha's Kitchen Avisala Karam Podi (Flaxseed / Avisaginjala Spice Powder) - 250g | Homemade Andhra Podi",
    category: "Karam Podi",
    priceInr: 180,
    compareAtInr: 215,
    weightGrams: 250,
    dimensionsCm: { length: 16, width: 11, height: 4 },
    imageUrl: "/products/avisala-podi.jpg",
    description:
      "Traditional homemade Andhra Avisala (Flaxseed / Avisaginjala) Karam Podi roasted with red chillies, urad dal, chana dal, and garlic. Delicious with hot steamed rice, ghee, idli, and dosa.",
    badge: "Free Delivery",
    accentColor: "#9a3412",
    inStock: true,
    rating: 4.9,
    reviewsCount: 79,
  },
  {
    id: "rk_ggp_250",
    slug: "ginger-garlic-paste-250g-pouch",
    sku: "RK-GG-250",
    name: "Ginger Garlic Paste - 250g (Pouch)",
    seoTitle:
      "Rajitha's Kitchen Homemade Ginger Garlic Paste (Adrak Lehsun Paste) - 250g Pouch | Zero Preservatives",
    category: "Ginger Garlic Paste",
    priceInr: 100,
    compareAtInr: 120,
    weightGrams: 250,
    dimensionsCm: { length: 16, width: 11, height: 4 },
    imageUrl: "/products/ggp-pouch.jpg",
    description:
      "100% pure, fresh homemade ginger garlic paste with zero artificial preservatives or fillers. Hygienically packed in a spout pouch.",
    badge: "Free Delivery",
    accentColor: "#ca8a04",
    inStock: true,
    rating: 4.9,
    reviewsCount: 210,
  },
  {
    id: "rk_ggp_500_pouch",
    slug: "ginger-garlic-paste-500g-pouch",
    sku: "RK-GG-500P",
    name: "Ginger Garlic Paste - 500g (Pouch)",
    seoTitle:
      "Rajitha's Kitchen Homemade Ginger Garlic Paste (Adrak Lehsun Paste) - 500g | Zero Preservatives",
    category: "Ginger Garlic Paste",
    priceInr: 180,
    compareAtInr: 215,
    weightGrams: 500,
    dimensionsCm: { length: 20, width: 14, height: 6 },
    imageUrl: "/products/ggp-pouch.jpg",
    description:
      "Freshly ground ginger and garlic in a convenient 500g stand-up pouch. Rich aroma and thick homemade texture for everyday curries.",
    badge: "Free Delivery",
    accentColor: "#a16207",
    inStock: true,
    rating: 4.8,
    reviewsCount: 164,
  },
  {
    id: "rk_ggp_500_bottle",
    slug: "ginger-garlic-paste-500g-bottle",
    sku: "RK-GG-500B",
    name: "Ginger Garlic Paste - 500g (Bottle)",
    seoTitle:
      "Rajitha's Kitchen Homemade Ginger Garlic Paste (Adrak Lehsun Paste) - 500g Bottle | Zero Preservatives",
    category: "Ginger Garlic Paste",
    priceInr: 200,
    compareAtInr: 240,
    weightGrams: 500,
    dimensionsCm: { length: 11, width: 11, height: 15 },
    imageUrl: "/products/ggp-500g-bottle.jpg",
    description:
      "Half-kg food-grade jar of freshly ground homemade ginger garlic paste. Easy to scoop and store in your refrigerator.",
    badge: "Free Delivery",
    accentColor: "#b45309",
    inStock: true,
    rating: 4.9,
    reviewsCount: 129,
  },
  {
    id: "rk_ggp_1kg_pouch",
    slug: "ginger-garlic-paste-1kg-pouch",
    sku: "RK-GG-1KGP",
    name: "Ginger Garlic Paste - 1kg (Pouch)",
    seoTitle:
      "Rajitha's Kitchen Homemade Ginger Garlic Paste (Adrak Lehsun Paste) - 1kg Pouch | Zero Preservatives",
    category: "Ginger Garlic Paste",
    priceInr: 340,
    compareAtInr: 400,
    weightGrams: 1000,
    dimensionsCm: { length: 24, width: 17, height: 8 },
    imageUrl: "/products/ggp-pouch.jpg",
    description:
      "1kg value pouch of pure homemade ginger garlic paste for large families and regular cooking.",
    badge: "Free Delivery",
    accentColor: "#92400e",
    inStock: true,
    rating: 4.9,
    reviewsCount: 87,
  },
  {
    id: "rk_ggp_1kg_bottle",
    slug: "ginger-garlic-paste-1kg-bottle",
    sku: "RK-GG-1KGB",
    name: "Ginger Garlic Paste - 1kg (Bottle)",
    seoTitle:
      "Rajitha's Kitchen Homemade Ginger Garlic Paste (Adrak Lehsun Paste) - 1kg Bottle | Zero Preservatives",
    category: "Ginger Garlic Paste",
    priceInr: 370,
    compareAtInr: 440,
    weightGrams: 1000,
    dimensionsCm: { length: 13, width: 13, height: 19 },
    imageUrl: "/products/ggp-1kg-bottle.jpg",
    description:
      "1kg airtight bottle of pure, fresh homemade ginger garlic paste—crafted in small batches at Rajitha's Kitchen, Hyderabad.",
    badge: "Free Delivery",
    accentColor: "#78350f",
    inStock: true,
    rating: 4.9,
    reviewsCount: 76,
  },
  {
    id: "rk_dhaniya_250",
    slug: "dhaniya-powder-250g",
    sku: "RK-DH-250",
    name: "Dhaniya Powder - 250g",
    seoTitle:
      "Rajitha's Kitchen Pure Dhaniya Powder (Coriander Powder) - 250g | Freshly Milled",
    category: "Spice Powders",
    priceInr: 60,
    compareAtInr: 75,
    weightGrams: 250,
    dimensionsCm: { length: 16, width: 11, height: 4 },
    imageUrl: "/products/dhaniya-250g.jpg",
    description:
      "Freshly milled pure coriander (dhaniya) powder made from sun-dried whole coriander seeds for authentic aroma and flavor.",
    badge: "Pure & Fresh",
    accentColor: "#65a30d",
    inStock: true,
    rating: 4.7,
    reviewsCount: 64,
  },
  {
    id: "rk_turmeric_100",
    slug: "turmeric-powder-100g",
    sku: "RK-TUR-100",
    name: "Pure Homemade Turmeric Powder - 100g",
    seoTitle:
      "Rajitha's Kitchen Pure Homemade Turmeric Powder (Haldi Powder) - 100g | 100% Natural",
    category: "Spice Powders",
    priceInr: 50,
    compareAtInr: 65,
    weightGrams: 100,
    dimensionsCm: { length: 14, width: 10, height: 3 },
    imageUrl: "/products/turmeric-100g.jpg",
    description:
      "100% natural, chemical-free homemade turmeric (haldi) powder with zero preservatives. Rich aroma and vibrant natural color.",
    badge: "100% Natural",
    accentColor: "#d97706",
    inStock: true,
    rating: 4.9,
    reviewsCount: 91,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

const PAID_DELIVERY_PRODUCT_IDS = new Set([
  "rk_dhaniya_250",
  "rk_turmeric_100",
]);

export interface ShippingLocation {
  state?: string;
  city?: string;
  pincode?: string;
}

export function getShippingZoneNote(location?: ShippingLocation): string {
  const state = (location?.state || "").trim().toLowerCase();
  const city = (location?.city || "").trim().toLowerCase();
  const pin = (location?.pincode || "").trim();
  const hasValidPin = /^[1-9][0-9]{5}$/.test(pin);

  if (!state && !city && !hasValidPin) {
    return "Free in Telangana & AP • ₹50 Karnataka/TN • ₹100 Rest of India";
  }

  // If a valid 6-digit PIN is entered, determine zone strictly by PIN prefix
  // so buyers cannot bypass regional shipping by picking a different state.
  if (hasValidPin) {
    if (/^5[0-3]/.test(pin)) return "Telangana & Andhra Pradesh";
    if (/^5[6-9]/.test(pin)) return "Karnataka";
    if (/^6[0-4]/.test(pin)) return "Tamil Nadu";
    return "Rest of India";
  }

  const isTsOrApState =
    state.includes("telangana") ||
    state.includes("andhra") ||
    state === "ts" ||
    state === "tg" ||
    state === "ap";
  if (isTsOrApState) {
    return "Telangana & Andhra Pradesh";
  }

  const isKarnataka =
    state.includes("karnataka") ||
    state === "ka" ||
    city.includes("bengaluru") ||
    city.includes("bangalore");
  const isTamilNadu =
    state.includes("tamil nadu") ||
    state.includes("tamilnadu") ||
    state === "tn";
  if (isKarnataka || isTamilNadu) {
    return isKarnataka ? "Karnataka" : "Tamil Nadu";
  }

  return "Rest of India";
}

/**
 * Server-side & client-side shipping fee calculation:
 * - Telangana & Andhra Pradesh (PIN 50xxxx–53xxxx): Free (₹45 only if Dhaniya/Turmeric alone)
 * - Karnataka (PIN 56xxxx–59xxxx) & Tamil Nadu (PIN 60xxxx–64xxxx): ₹50
 * - Rest of India: ₹100
 */
export function calculateShippingInr(
  items: Array<{ productId: string }>,
  location?: ShippingLocation
): number {
  if (items.length === 0) return 0;

  const state = (location?.state || "").trim().toLowerCase();
  const city = (location?.city || "").trim().toLowerCase();
  const pin = (location?.pincode || "").trim();
  const hasValidPin = /^[1-9][0-9]{5}$/.test(pin);

  const paidOnlyFee = items.every((item) =>
    PAID_DELIVERY_PRODUCT_IDS.has(item.productId)
  )
    ? 45
    : 0;

  if (!state && !city && !hasValidPin) {
    return paidOnlyFee;
  }

  // Enforce PIN-first zone matching when a 6-digit PIN is available
  if (hasValidPin) {
    if (/^5[0-3]/.test(pin)) return paidOnlyFee;
    if (/^5[6-9]/.test(pin) || /^6[0-4]/.test(pin)) return 50;
    return 100;
  }

  const isTsOrApState =
    state.includes("telangana") ||
    state.includes("andhra") ||
    state === "ts" ||
    state === "tg" ||
    state === "ap";
  if (isTsOrApState) {
    return paidOnlyFee;
  }

  const isKarnataka =
    state.includes("karnataka") ||
    state === "ka" ||
    city.includes("bengaluru") ||
    city.includes("bangalore");
  const isTamilNadu =
    state.includes("tamil nadu") ||
    state.includes("tamilnadu") ||
    state === "tn";

  if (isKarnataka || isTamilNadu) {
    return 50;
  }

  return 100;
}

/**
 * Computes parcel box dimensions (in cm) by total parcel weight for Delhivery One:
 * - Under 1 kg (incl. <= 500g): 19 × 14 × 9 cm
 * - 1 kg to 1.5 kg: 14 × 14 × 20 cm
 * - Above 1.5 kg up to 2.25 kg (incl. 2 kg – 2.25 kg): 24 × 14 × 24 cm
 * - Above 2.25 kg: 24 × 14 × (24 + extra height) cm
 */
export function calculateParcelDimensionsCm(
  totalWeightGrams: number
): ProductDimensionsCm {
  if (totalWeightGrams < 1000) {
    return { length: 19, width: 14, height: 9 };
  }
  if (totalWeightGrams <= 1500) {
    return { length: 14, width: 14, height: 20 };
  }
  if (totalWeightGrams <= 2250) {
    return { length: 24, width: 14, height: 24 };
  }
  const extraHeight = Math.ceil((totalWeightGrams - 2250) / 1000) * 5;
  return { length: 24, width: 14, height: Math.min(60, 24 + extraHeight) };
}
