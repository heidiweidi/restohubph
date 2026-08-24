import type { Category, CategoryId, Product } from "./types";

/* ------------------------------------------------------------------ */
/*  Catalog — non-perishable only. Replace with a DB read later; the    */
/*  shape is all the rest of the app depends on.                       */
/* ------------------------------------------------------------------ */

export const CATEGORIES: Category[] = [
  {
    id: "spices",
    label: "Spices & Seasonings",
    blurb: "Whole, ground and blended. Foodservice pack sizes.",
  },
  {
    id: "condiments",
    label: "Condiments & Sauces",
    blurb: "Shelf-stable bases, vinegars, oils and pastes.",
  },
  {
    id: "dry-goods",
    label: "Dry Goods & Staples",
    blurb: "Flour, starch, noodles, sugar, canned and cured.",
  },
  {
    id: "supplies",
    label: "Restaurant Supplies",
    blurb: "Smallwares, service items and back-of-house consumables.",
  },
  {
    id: "packaging",
    label: "Packaging",
    blurb: "Takeout, delivery, portioning and labelling.",
  },
  {
    id: "cleaning",
    label: "Cleaning & Sanitation",
    blurb: "Food-safe chemicals and janitorial consumables.",
  },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.id] = c.label;
    return acc;
  },
  {} as Record<CategoryId, string>,
);

export const PRODUCTS: Product[] = [
  /* --- Spices & seasonings ---------------------------------------- */
  {
    sku: "SPC-1001",
    name: "Black Pepper, Coarse Ground",
    category: "spices",
    pack: "1 kg foil pack",
    moq: 6,
    leadTime: "2–4 days",
    origin: "Vietnam / India",
    tags: ["paminta", "pepper", "grill", "steak", "seasoning", "rub"],
  },
  {
    sku: "SPC-1002",
    name: "Garlic Granules",
    category: "spices",
    pack: "1 kg foil pack",
    moq: 6,
    leadTime: "2–4 days",
    origin: "China",
    tags: ["bawang", "garlic", "powder", "dry rub", "marinade"],
  },
  {
    sku: "SPC-1003",
    name: "Smoked Paprika",
    category: "spices",
    pack: "500 g foil pack",
    moq: 6,
    leadTime: "3–6 days",
    origin: "Spain",
    tags: ["paprika", "pimenton", "smoky", "chorizo", "colour"],
  },
  {
    sku: "SPC-1004",
    name: "Chili Flakes, Crushed",
    category: "spices",
    pack: "1 kg foil pack",
    moq: 6,
    leadTime: "2–4 days",
    origin: "China",
    tags: ["sili", "chili", "spicy", "pizza", "hot"],
  },
  {
    sku: "SPC-1005",
    name: "Ground Cumin",
    category: "spices",
    pack: "500 g foil pack",
    moq: 6,
    leadTime: "3–6 days",
    origin: "India",
    tags: ["cumin", "kebab", "middle eastern", "curry"],
  },
  {
    sku: "SPC-1006",
    name: "All-Purpose Breading Mix",
    category: "spices",
    pack: "10 kg sack",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["breading", "fried chicken", "batter", "crispy", "coating"],
    note: "House blend. Custom seasoning ratio available at 50 sacks and up.",
  },
  {
    sku: "SPC-1007",
    name: "Bay Leaves, Whole",
    category: "spices",
    pack: "250 g pack",
    moq: 10,
    leadTime: "2–4 days",
    origin: "Turkey",
    tags: ["laurel", "bay leaf", "adobo", "stew", "menudo"],
  },
  {
    sku: "SPC-1008",
    name: "Star Anise, Whole",
    category: "spices",
    pack: "500 g pack",
    moq: 4,
    leadTime: "3–6 days",
    origin: "Vietnam",
    tags: ["anise", "pho", "broth", "braise", "asian"],
  },

  /* --- Condiments & sauces ----------------------------------------- */
  {
    sku: "CON-2001",
    name: "Soy Sauce, Foodservice Grade",
    category: "condiments",
    pack: "20 L pail",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["toyo", "soy", "adobo", "marinade", "bulk"],
  },
  {
    sku: "CON-2002",
    name: "Cane Vinegar",
    category: "condiments",
    pack: "20 L pail",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["suka", "vinegar", "adobo", "sawsawan", "pickling"],
  },
  {
    sku: "CON-2003",
    name: "Oyster Sauce",
    category: "condiments",
    pack: "2.27 kg tin × 6",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Thailand",
    tags: ["oyster", "stir fry", "chopsuey", "sauce", "wok"],
  },
  {
    sku: "CON-2004",
    name: "Palm Olein Cooking Oil",
    category: "condiments",
    pack: "17 kg tin",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Malaysia",
    tags: ["mantika", "oil", "frying", "deep fry", "cooking oil"],
    note: "High smoke point. Ask us about a used-oil pickup arrangement.",
  },
  {
    sku: "CON-2005",
    name: "Banana Ketchup, Foodservice",
    category: "condiments",
    pack: "3.5 kg pouch × 4",
    moq: 3,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["ketchup", "banana", "dip", "sauce", "sachet"],
  },
  {
    sku: "CON-2006",
    name: "Mayonnaise, Real",
    category: "condiments",
    pack: "3.5 kg pail × 4",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["mayo", "mayonnaise", "sandwich", "dressing", "spread"],
  },
  {
    sku: "CON-2007",
    name: "Sriracha-Style Hot Sauce",
    category: "condiments",
    pack: "1.9 L bottle × 6",
    moq: 2,
    leadTime: "3–6 days",
    origin: "Thailand",
    tags: ["sriracha", "hot sauce", "spicy", "dip", "wings"],
  },
  {
    sku: "CON-2008",
    name: "Tomato Paste, Double Concentrate",
    category: "condiments",
    pack: "3 kg tin × 6",
    moq: 2,
    leadTime: "3–6 days",
    origin: "Italy",
    tags: ["tomato", "paste", "pasta", "pizza", "sauce base"],
  },

  /* --- Dry goods ---------------------------------------------------- */
  {
    sku: "DRY-3001",
    name: "All-Purpose Flour",
    category: "dry-goods",
    pack: "25 kg sack",
    moq: 4,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["harina", "flour", "bakery", "bread", "batter"],
  },
  {
    sku: "DRY-3002",
    name: "Refined White Sugar",
    category: "dry-goods",
    pack: "50 kg sack",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["asukal", "sugar", "bakery", "beverage", "milk tea"],
  },
  {
    sku: "DRY-3003",
    name: "Cornstarch",
    category: "dry-goods",
    pack: "25 kg sack",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["cornstarch", "gawgaw", "thickener", "crispy", "slurry"],
  },
  {
    sku: "DRY-3004",
    name: "Tapioca Pearls, Black",
    category: "dry-goods",
    pack: "3 kg bag × 6",
    moq: 2,
    leadTime: "3–6 days",
    origin: "Taiwan",
    tags: ["sago", "pearls", "milk tea", "boba", "beverage"],
  },
  {
    sku: "DRY-3005",
    name: "Spaghetti, Long Cut",
    category: "dry-goods",
    pack: "1 kg × 20",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["pasta", "spaghetti", "noodles", "italian"],
  },
  {
    sku: "DRY-3006",
    name: "Canned Tuna Flakes in Oil",
    category: "dry-goods",
    pack: "1.85 kg tin × 6",
    moq: 2,
    leadTime: "3–6 days",
    origin: "Philippines",
    tags: ["tuna", "canned", "sandwich", "pasta", "shelf stable"],
  },
  {
    sku: "DRY-3007",
    name: "Iodized Fine Salt",
    category: "dry-goods",
    pack: "25 kg sack",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["asin", "salt", "seasoning", "brine", "cure"],
  },
  {
    sku: "DRY-3008",
    name: "Non-Dairy Creamer",
    category: "dry-goods",
    pack: "25 kg sack",
    moq: 1,
    leadTime: "3–6 days",
    origin: "Malaysia",
    tags: ["creamer", "milk tea", "coffee", "beverage", "powder"],
  },

  /* --- Restaurant supplies ------------------------------------------ */
  {
    sku: "SUP-4001",
    name: "Nitrile Gloves, Food-Safe",
    category: "supplies",
    pack: "100 pcs × 10 boxes",
    moq: 1,
    leadTime: "2–4 days",
    origin: "Malaysia",
    tags: ["gloves", "guantes", "food safety", "prep", "disposable"],
  },
  {
    sku: "SUP-4002",
    name: "Chef Apron, Heavy Cotton",
    category: "supplies",
    pack: "12 pcs",
    moq: 2,
    leadTime: "5–8 days",
    origin: "Philippines",
    tags: ["apron", "uniform", "kitchen", "chef", "linen"],
    note: "Logo embroidery available from 24 pcs.",
  },
  {
    sku: "SUP-4003",
    name: "Stainless Hotel Pan, 1/1 × 65 mm",
    category: "supplies",
    pack: "6 pcs",
    moq: 1,
    leadTime: "5–8 days",
    origin: "China",
    tags: ["gastronorm", "hotel pan", "buffet", "steam table", "stainless"],
  },
  {
    sku: "SUP-4004",
    name: "Colour-Coded Cutting Boards, Set of 6",
    category: "supplies",
    pack: "1 set",
    moq: 2,
    leadTime: "5–8 days",
    origin: "China",
    tags: ["cutting board", "haccp", "food safety", "prep", "colour coded"],
  },
  {
    sku: "SUP-4005",
    name: "Bar Blender, 2 L Commercial",
    category: "supplies",
    pack: "1 unit",
    moq: 1,
    leadTime: "7–12 days",
    origin: "China",
    tags: ["blender", "milk tea", "smoothie", "bar", "equipment"],
    note: "One-year parts warranty. Service partner in Metro Manila.",
  },
  {
    sku: "SUP-4006",
    name: "Microfibre Kitchen Cloth",
    category: "supplies",
    pack: "50 pcs",
    moq: 2,
    leadTime: "2–4 days",
    origin: "China",
    tags: ["cloth", "basahan", "wiping", "cleaning", "towel"],
  },

  /* --- Packaging ----------------------------------------------------- */
  {
    sku: "PKG-5001",
    name: "Kraft Rice Bowl with Lid, 750 ml",
    category: "packaging",
    pack: "300 sets",
    moq: 2,
    leadTime: "3–6 days",
    origin: "Philippines",
    tags: ["takeout", "delivery", "bowl", "kraft", "rice meal", "container"],
  },
  {
    sku: "PKG-5002",
    name: "Microwavable PP Container, 3-Compartment",
    category: "packaging",
    pack: "300 sets",
    moq: 2,
    leadTime: "3–6 days",
    origin: "Philippines",
    tags: ["container", "takeout", "delivery", "bento", "microwavable"],
  },
  {
    sku: "PKG-5003",
    name: "Sauce Cup with Lid, 2 oz",
    category: "packaging",
    pack: "1,000 sets",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["sauce cup", "dip", "sawsawan", "portion", "condiment"],
  },
  {
    sku: "PKG-5004",
    name: "PET Cold Cup, 16 oz + Flat Lid",
    category: "packaging",
    pack: "1,000 sets",
    moq: 2,
    leadTime: "3–6 days",
    origin: "Philippines",
    tags: ["cup", "milk tea", "cold drink", "beverage", "pet"],
    note: "Custom print from 20,000 pcs, ~14 days.",
  },
  {
    sku: "PKG-5005",
    name: "Kraft Paper Bag with Handle, Medium",
    category: "packaging",
    pack: "500 pcs",
    moq: 2,
    leadTime: "3–6 days",
    origin: "Philippines",
    tags: ["paper bag", "takeout", "carry", "kraft", "delivery"],
  },
  {
    sku: "PKG-5006",
    name: "Cling Film, 18 in Foodservice Roll",
    category: "packaging",
    pack: "6 rolls",
    moq: 2,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["cling wrap", "film", "prep", "storage", "wrap"],
  },
  {
    sku: "PKG-5007",
    name: "Day-Dot Food Rotation Labels",
    category: "packaging",
    pack: "7 rolls × 500",
    moq: 1,
    leadTime: "3–6 days",
    origin: "China",
    tags: ["labels", "fifo", "haccp", "rotation", "day dot", "food safety"],
  },

  /* --- Cleaning & sanitation ------------------------------------------ */
  {
    sku: "CLN-6001",
    name: "Degreaser, Kitchen Heavy-Duty",
    category: "cleaning",
    pack: "20 L pail",
    moq: 1,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["degreaser", "hood", "exhaust", "cleaning", "chemical"],
  },
  {
    sku: "CLN-6002",
    name: "Chlorine Sanitizer Concentrate",
    category: "cleaning",
    pack: "20 L pail",
    moq: 1,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["sanitizer", "chlorine", "haccp", "sanitation", "food safe"],
    note: "Comes with a free dilution chart and test strips on first order.",
  },
  {
    sku: "CLN-6003",
    name: "Dishwashing Liquid, Foodservice",
    category: "cleaning",
    pack: "20 L pail",
    moq: 1,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["dishwashing", "soap", "sink", "pot wash", "cleaning"],
  },
  {
    sku: "CLN-6004",
    name: "Trash Liner, XXL Heavy-Duty",
    category: "cleaning",
    pack: "100 pcs × 5",
    moq: 1,
    leadTime: "2–4 days",
    origin: "Philippines",
    tags: ["trash bag", "garbage", "liner", "janitorial", "waste"],
  },
];

/* ------------------------------------------------------------------ */
/*  Lookups                                                            */
/* ------------------------------------------------------------------ */

export function bySku(sku: string): Product | undefined {
  return PRODUCTS.find((p) => p.sku === sku);
}

export function byCategory(id: CategoryId): Product[] {
  return PRODUCTS.filter((p) => p.category === id);
}

/* Words that carry no signal in a supply request. */
const STOPWORDS = new Set([
  "the", "and", "for", "you", "your", "our", "with", "have", "has", "need",
  "want", "looking", "some", "any", "all", "can", "get", "buy", "order",
  "please", "show", "give", "there", "here", "this", "that", "kailangan",
  "meron", "ang", "yung", "mga", "para", "sa",
]);

/**
 * Weighted keyword search over sku, name, tags and category.
 * Matching is whole-word (with a prefix allowance for plurals) so that
 * "tea" does not match "steak".
 */
export function searchProducts(query: string, limit = 6): Product[] {
  const terms = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOPWORDS.has(t));

  if (terms.length === 0) return [];

  /** Whole word, or the word plus a plural/adjectival suffix. */
  const wordHit = (haystack: string, term: string) =>
    new RegExp(`\\b${term}(s|es)?\\b`).test(haystack);

  const scored = PRODUCTS.map((p) => {
    const name = p.name.toLowerCase();
    const tags = p.tags.join(" ");
    const cat = CATEGORY_LABEL[p.category].toLowerCase();
    let score = 0;

    for (const t of terms) {
      if (p.sku.toLowerCase() === t) score += 20;
      if (wordHit(name, t)) score += 5;
      if (wordHit(tags, t)) score += 3;
      if (wordHit(cat, t)) score += 2;
    }

    /* Reward products that match more than one term — "milk tea cups"
       should beat something that only matches "cups". */
    const hits = terms.filter(
      (t) => wordHit(name, t) || wordHit(tags, t) || wordHit(cat, t),
    ).length;
    if (hits > 1) score += hits * 4;

    return { p, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.p.sku.localeCompare(b.p.sku));

  return scored.slice(0, limit).map((r) => r.p);
}
