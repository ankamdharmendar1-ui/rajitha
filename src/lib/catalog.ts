export interface ProductDimensionsCm {
  length: number;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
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
    sku: "RK-KP-250",
    name: "Karvepaaku Karam Podi - 250g",
    category: "Karam Podi",
    priceInr: 145,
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
    sku: "RK-KP-500",
    name: "Karvepaaku Karam Podi - 500g",
    category: "Karam Podi",
    priceInr: 290,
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
    sku: "RK-ID-250",
    name: "Idli Karam Podi - 250g",
    category: "Karam Podi",
    priceInr: 190,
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
    id: "rk_ggp_250",
    sku: "RK-GG-250",
    name: "Ginger Garlic Paste - 250g (Pouch)",
    category: "Ginger Garlic Paste",
    priceInr: 100,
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
    sku: "RK-GG-500P",
    name: "Ginger Garlic Paste - 500g (Pouch)",
    category: "Ginger Garlic Paste",
    priceInr: 180,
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
    sku: "RK-GG-500B",
    name: "Ginger Garlic Paste - 500g (Bottle)",
    category: "Ginger Garlic Paste",
    priceInr: 200,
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
    sku: "RK-GG-1KGP",
    name: "Ginger Garlic Paste - 1kg (Pouch)",
    category: "Ginger Garlic Paste",
    priceInr: 340,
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
    sku: "RK-GG-1KGB",
    name: "Ginger Garlic Paste - 1kg (Bottle)",
    category: "Ginger Garlic Paste",
    priceInr: 370,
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
    sku: "RK-DH-250",
    name: "Dhaniya Powder - 250g",
    category: "Spice Powders",
    priceInr: 60,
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
    sku: "RK-TUR-100",
    name: "Pure Homemade Turmeric Powder - 100g",
    category: "Spice Powders",
    priceInr: 50,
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
  {
    id: "rk_demo_chocolate",
    sku: "RK-CHOC-50",
    name: "Homemade Chocolate Treat - 50g",
    category: "Spice Powders",
    priceInr: 1,
    weightGrams: 50,
    dimensionsCm: { length: 19, width: 14, height: 9 },
    imageUrl: "/products/karvepaaku-podi.jpg",
    description:
      "Bite-sized homemade chocolate treat crafted in small batches at Rajitha's Kitchen. Freshly packed and delivered across India.",
    badge: "Free Delivery",
    accentColor: "#7c2d12",
    inStock: true,
    rating: 5,
    reviewsCount: 1,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

const PAID_DELIVERY_PRODUCT_IDS = new Set([
  "rk_dhaniya_250",
  "rk_turmeric_100",
]);

/**
 * Server-side shipping fee calculation.
 * Dhaniya Powder - 250g and Pure Homemade Turmeric Powder - 100g carry a ₹45
 * delivery charge unless combined with any Free Delivery item.
 */
export function calculateShippingInr(
  items: Array<{ productId: string }>
): number {
  if (items.length === 0) return 0;
  const allPaidDeliveryOnly = items.every((item) =>
    PAID_DELIVERY_PRODUCT_IDS.has(item.productId)
  );
  return allPaidDeliveryOnly ? 45 : 0;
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
