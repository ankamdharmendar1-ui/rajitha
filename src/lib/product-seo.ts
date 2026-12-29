export interface ProductSeoFaq {
  question: string;
  answer: string;
}

export interface ProductSeoProfile {
  teluguToEnglish: string;
  alsoKnownAs: string[];
  keywords: string[];
  ingredients: string;
  howToUse: string;
  shelfLifeAndStorage: string;
  faqs: ProductSeoFaq[];
}

function buildGgpProfile(
  packLabel: string,
  weightText: string,
  containerType: "stand-up pouch" | "airtight food-grade bottle",
): ProductSeoProfile {
  return {
    teluguToEnglish: "Allam Vellulli Paste = Ginger Garlic Paste",
    alsoKnownAs: [
      "Allam Vellulli Paste (Telugu)",
      "Ginger Garlic Paste (English)",
      "Adrak Lehsun Paste",
      "Homemade Ginger Garlic Paste",
      "Fresh Ground Ginger & Garlic Paste",
    ],
    keywords: [
      `best homemade ginger garlic paste ${weightText}`,
      `buy ginger garlic paste ${weightText} online`,
      `preservative free ginger garlic paste`,
      `ginger garlic paste without vinegar`,
      `allam vellulli paste ${weightText}`,
      `allam vellulli paste hyderabad`,
      `allam vellulli paste online`,
      `adrak lehsun paste ${weightText}`,
      `fresh ginger garlic paste ${containerType}`,
      `rajitha's kitchen ginger garlic paste`,
      `homemade ginger garlic paste telangana`,
      `homemade ginger garlic paste india`,
    ],
    ingredients:
      "Freshly peeled Indian ginger (allam), fresh garlic cloves (vellulli), and a pinch of natural rock salt. Zero acetic acid, zero citric acid, zero artificial thickeners, and zero chemical preservatives.",
    howToUse: `Ideal for biryani, curries, dals, tadka, non-veg marinades, and everyday South & North Indian cooking. Use 1 to 2 teaspoons from this ${packLabel} per dish for rich homemade aroma.`,
    shelfLifeAndStorage:
      "Because it contains zero chemical preservatives, refrigerate immediately upon delivery (3°C–5°C) and always use a clean, dry spoon. Stays fresh for up to 3 months refrigerated.",
    faqs: [
      {
        question: `Does Rajitha's Kitchen ${packLabel} Ginger Garlic Paste contain any preservatives or vinegar?`,
        answer:
          "No. It is 100% preservative-free (Allam Vellulli Paste / Ginger Garlic Paste), prepared in small batches in Chengicherla, Hyderabad using only fresh ginger and garlic with zero synthetic preservatives, fillers, or artificial colours.",
      },
      {
        question: `How should I store the ${packLabel} ${containerType} after delivery?`,
        answer:
          "Keep it refrigerated immediately after receiving your parcel and scoop with a clean, dry spoon to preserve natural freshness and aroma.",
      },
    ],
  };
}

export const PRODUCT_SEO_PROFILES: Record<string, ProductSeoProfile> = {
  rk_ggp_1kg_pouch: buildGgpProfile("1kg Pouch", "1kg", "stand-up pouch"),
  rk_ggp_250: buildGgpProfile("250g Pouch", "250g", "stand-up pouch"),
  rk_ggp_500_pouch: buildGgpProfile("500g Pouch", "500g", "stand-up pouch"),
  rk_ggp_500_bottle: buildGgpProfile(
    "500g Bottle",
    "500g",
    "airtight food-grade bottle",
  ),
  rk_ggp_1kg_bottle: buildGgpProfile(
    "1kg Bottle",
    "1kg",
    "airtight food-grade bottle",
  ),

  rk_karvepaaku_250: {
    teluguToEnglish: "Karvepaku Karam Podi = Curry Leaf Spice Powder",
    alsoKnownAs: [
      "Karvepaku Karam Podi (Telugu)",
      "Karvepaaku / Karivepaku Podi",
      "Curry Leaf Powder (English)",
      "Curry Leaves Spice Powder for Rice",
      "Karuveppilai Podi",
    ],
    keywords: [
      "karvepaku karam podi 250g",
      "karvepaaku karam podi 250g",
      "karivepaku podi buy online",
      "curry leaf powder buy online",
      "curry leaves spice powder",
      "curry leaf karam podi hyderabad",
      "homemade karam podi telangana",
      "karuveppilai podi online india",
      "rajitha's kitchen karvepaku podi",
      "curry leaf powder for hot rice idli dosa",
      "no preservative karam podi",
    ],
    ingredients:
      "Shade-dried fresh curry leaves (karvepaku), roasted urad dal, chana dal, Guntur red chillies, coriander seeds, cumin, garlic, tamarind, and natural salt.",
    howToUse:
      "Mix 1–2 teaspoons with hot steamed rice and pure ghee/sesame oil, or serve alongside hot idli, dosa, pesarattu, and upma.",
    shelfLifeAndStorage:
      "Store in an airtight container in a cool, dry place away from moisture. Best consumed within 4 months of preparation.",
    faqs: [
      {
        question: "How is Karvepaku Karam Podi (Curry Leaf Powder) best enjoyed?",
        answer:
          "Toss 1 to 2 spoons with hot steamed rice and a drizzle of cow ghee or gingelly oil, or pair it as a side chutney powder with idli and dosa.",
      },
      {
        question: "Is shipping free for Karvepaku Karam Podi 250g?",
        answer:
          "Yes, shipping is free across Telangana and Andhra Pradesh. Delivery is ₹50 for Karnataka & Tamil Nadu and ₹100 for the rest of India.",
      },
    ],
  },

  rk_karvepaaku_500: {
    teluguToEnglish: "Karvepaku Karam Podi = Curry Leaf Spice Powder (500g)",
    alsoKnownAs: [
      "Karvepaku Karam Podi 500g (Telugu)",
      "Karvepaaku / Karivepaku Podi Half Kg",
      "Curry Leaf Powder 500g (English)",
      "Curry Leaves Spice Powder Family Pack",
      "Karuveppilai Podi 500g",
    ],
    keywords: [
      "karvepaku karam podi 500g",
      "karvepaaku karam podi 500g",
      "karivepaku podi half kg online",
      "curry leaf powder 500g buy online",
      "curry leaves spice powder 500g",
      "homemade karam podi family pack",
      "karvepaku podi price 500g",
      "rajitha's kitchen karam podi",
      "telugu karam podi online hyderabad",
    ],
    ingredients:
      "Shade-dried fresh curry leaves (karvepaku), slow-roasted urad dal, chana dal, sun-dried red chillies, coriander seeds, cumin, garlic, tamarind, and natural salt.",
    howToUse:
      "Great value 500g family pack for daily meals — mix with hot rice and ghee, sprinkle over dosa/uttapam, or stir into stir-fried vegetables.",
    shelfLifeAndStorage:
      "Keep tightly sealed in a cool, dry pantry away from humidity and direct sunlight. Always use a dry spoon. Stays aromatic for up to 4 months.",
    faqs: [
      {
        question: "Who is the 500g pack of Karvepaku Karam Podi (Curry Leaf Powder) ideal for?",
        answer:
          "The 500g family pack is ideal for regular household use or gifting, providing generous portions with the same small-batch freshness.",
      },
      {
        question: "Is Karvepaku Karam Podi 500g made with artificial colours?",
        answer:
          "No. Its rich natural green-spice hue comes purely from fresh shade-dried curry leaves and slow-roasted lentils.",
      },
    ],
  },

  rk_idli_podi_250: {
    teluguToEnglish: "Idli Karam Podi = Roasted Lentil & Sesame Idli Chutney Powder",
    alsoKnownAs: [
      "Idli Karam Podi / Nalla Karam (Telugu)",
      "Idli Chutney Powder (English)",
      "South Indian Gunpowder Podi",
      "Idli Dosa Spice Powder",
      "Idli Milagai Podi",
    ],
    keywords: [
      "idli karam podi 250g",
      "idli chutney powder buy online",
      "idli dosa spice powder",
      "idli milagai podi buy online",
      "homemade idli dosa podi",
      "south indian gunpowder podi",
      "idli karam podi hyderabad",
      "rajitha's kitchen idli podi",
      "traditional lentil chutney powder",
    ],
    ingredients:
      "Slow-roasted urad dal (minapappu / black gram), chana dal (senagapappu / Bengal gram), white sesame seeds (nuvvulu), Guntur red chillies, asafoetida (hing), curry leaves, and salt.",
    howToUse:
      "Mix with warm gingelly (sesame) oil or melted ghee to serve as a classic dip for hot idli, crispy dosa, vada, and pongal.",
    shelfLifeAndStorage:
      "Store in a dry, airtight jar at room temperature away from moisture. Keeps crisp aroma for up to 4 months.",
    faqs: [
      {
        question: "What oil tastes best with Idli Karam Podi (Idli Chutney Powder)?",
        answer:
          "Traditional cold-pressed sesame (gingelly) oil or warm cow ghee brings out the roasted lentil and sesame aroma best.",
      },
      {
        question: "How coarse is the texture of Rajitha's Kitchen Idli Karam Podi?",
        answer:
          "It is stone-style coarse ground — not overly fine — giving an authentic nutty crunch with idli and dosa.",
      },
    ],
  },

  rk_munagaku_250: {
    teluguToEnglish: "Munagaku Karam Podi = Moringa (Drumstick Leaf) Spice Powder",
    alsoKnownAs: [
      "Munagaku Karam Podi (Telugu)",
      "Moringa Leaf Spice Powder (English)",
      "Drumstick Leaf Powder (English)",
      "Moringa Karam Podi for Rice",
      "Murungai Keerai Podi",
    ],
    keywords: [
      "munagaku karam podi 250g",
      "moringa leaf powder buy online",
      "drumstick leaf spice powder",
      "moringa karam podi buy online",
      "drumstick leaf podi hyderabad",
      "homemade munagaku podi",
      "murungai keerai podi online",
      "rajitha's kitchen munagaku podi",
      "moringa leaf powder for rice",
    ],
    ingredients:
      "Clean, shade-dried tender moringa / drumstick leaves (munagaku), roasted urad dal, chana dal, coriander seeds, cumin, garlic, red chillies, tamarind, and salt.",
    howToUse:
      "Mix 1–2 teaspoons with hot steamed rice and ghee, or enjoy with idli, dosa, and jowar/wheat rotis.",
    shelfLifeAndStorage:
      "Store in a cool, dry airtight container away from moisture. Best within 4 months.",
    faqs: [
      {
        question: "How are the moringa leaves dried in Munagaku Karam Podi?",
        answer:
          "Fresh drumstick leaves (munagaku) are washed, air-dried in the shade to retain their natural green colour and aroma, and then blended with dry-roasted lentils and spices.",
      },
      {
        question: "Does Munagaku Karam Podi (Drumstick Leaf Powder) contain garlic?",
        answer:
          "Yes, freshly peeled garlic cloves are roasted with the spices for authentic Telugu household flavour.",
      },
    ],
  },

  rk_avisala_250: {
    teluguToEnglish: "Avisala Karam Podi = Flaxseed Spice Chutney Powder",
    alsoKnownAs: [
      "Avisala / Avise Ginjala Karam Podi (Telugu)",
      "Flaxseed Spice Powder (English)",
      "Flax Seed Chutney Powder (English)",
      "Alsi Karam Podi (Hindi)",
      "Roasted Flaxseed Podi for Rice",
    ],
    keywords: [
      "avisala karam podi 250g",
      "avise ginjala podi buy online",
      "flaxseed spice powder buy online",
      "flaxseed chutney powder",
      "flaxseed karam podi hyderabad",
      "homemade flax seed chutney powder",
      "alsi karam podi online india",
      "rajitha's kitchen avisala podi",
      "roasted flaxseed powder for rice",
    ],
    ingredients:
      "Dry-roasted flax seeds (avisalu / avise ginjalu), cumin, coriander seeds, Guntur red chillies, garlic cloves, curry leaves, tamarind, and salt.",
    howToUse:
      "Enjoy 1–2 teaspoons mixed with warm rice and ghee, or serve with dosa, idli, chapati, and curd rice.",
    shelfLifeAndStorage:
      "Because flax seeds are rich in natural oils, store tightly sealed in a cool, dry place (or refrigerate for extended freshness) for up to 3–4 months.",
    faqs: [
      {
        question: "What is Avisala Karam Podi (Flaxseed Spice Powder) made of?",
        answer:
          "It is prepared from dry-roasted flax seeds (avise ginjalu) blended with roasted garlic, red chillies, cumin, curry leaves, and natural spices.",
      },
      {
        question: "Is Avisala Karam Podi suitable for daily meals?",
        answer:
          "Yes, it is a traditional Telangana & Telugu pantry staple commonly eaten with the first morsel of hot rice and ghee or alongside idli and dosa.",
      },
    ],
  },

  rk_dhaniya_250: {
    teluguToEnglish: "Dhaniyala Podi = Pure Coriander Powder",
    alsoKnownAs: [
      "Dhaniyala Podi (Telugu)",
      "Pure Coriander Powder (English)",
      "Homemade Dhaniya Powder",
      "Freshly Milled Coriander Seed Masala",
    ],
    keywords: [
      "dhaniya powder 250g homemade",
      "pure coriander powder buy online",
      "coriander seed powder",
      "dhaniyala podi hyderabad",
      "dhaniyala podi online",
      "freshly milled dhaniya powder",
      "rajitha's kitchen dhaniya powder",
      "unadulterated coriander spice powder",
    ],
    ingredients:
      "100% pure, sun-dried whole coriander seeds (dhaniyalu / dhaniya), cleaned and freshly milled in small batches with zero fillers or starch.",
    howToUse:
      "Essential everyday Indian cooking spice for vegetable curries, sambar, rasam, dals, gravies, and marinades.",
    shelfLifeAndStorage:
      "Store in an airtight glass or steel container in a cool, dry kitchen cabinet. Retains fresh citrusy aroma for up to 6 months.",
    faqs: [
      {
        question: "Is Rajitha's Kitchen Dhaniya Powder (Coriander Powder) 100% pure without fillers?",
        answer:
          "Yes. Only cleaned whole coriander seeds (dhaniyalu) are milled—zero husk fillers, zero artificial aroma, and zero anti-caking agents.",
      },
      {
        question: "How is shipping charged on Dhaniya Powder?",
        answer:
          "Orders containing only spice powders carry ₹45 delivery in Telangana & AP (free when combined with any Karam Podi or Ginger Garlic Paste), ₹50 in KA/TN, and ₹100 in Rest of India.",
      },
    ],
  },

  rk_turmeric_100: {
    teluguToEnglish: "Pasupu Podi = Pure Homemade Turmeric Powder",
    alsoKnownAs: [
      "Pasupu Podi (Telugu)",
      "Pure Turmeric Powder (English)",
      "Haldi Powder (Hindi)",
      "Chemical-Free Natural Turmeric",
    ],
    keywords: [
      "homemade turmeric powder 100g",
      "pure turmeric powder buy online",
      "pure haldi powder buy online",
      "natural pasupu hyderabad",
      "pasupu podi online",
      "chemical free turmeric powder",
      "rajitha's kitchen haldi powder",
      "unpolished natural turmeric powder",
    ],
    ingredients:
      "100% pure dried turmeric fingers (pasupu kommulu / haldi), cleaned and freshly ground without artificial yellow dyes, lead chromate, or starch.",
    howToUse:
      "Use in daily tadka, dals, curries, pickles, and traditional warm turmeric milk.",
    shelfLifeAndStorage:
      "Keep tightly sealed in an airtight jar away from moisture and direct sunlight. Stays vibrant and aromatic for up to 9 months.",
    faqs: [
      {
        question: "Is this turmeric powder (Pasupu) free from artificial colour?",
        answer:
          "Yes. It is 100% natural, freshly ground turmeric root (pasupu) with zero artificial dyes or adulterants.",
      },
      {
        question: "Can I order Turmeric Powder along with Karam Podi for free shipping in TS & AP?",
        answer:
          "Yes! If you add any Karam Podi or Ginger Garlic Paste to your cart along with Turmeric Powder, delivery across Telangana & Andhra Pradesh becomes completely free.",
      },
    ],
  },
};

export function getProductSeoProfile(productId: string): ProductSeoProfile | null {
  return PRODUCT_SEO_PROFILES[productId] ?? null;
}
