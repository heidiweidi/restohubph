import {
  CATEGORIES,
  CATEGORY_LABEL,
  byCategory,
  searchProducts,
} from "./catalog";
import type { BusinessType, CategoryId, Product } from "./types";

/* ------------------------------------------------------------------ */
/*  Scripted sales agent                                               */
/*                                                                     */
/*  `respond()` is a pure function: (input, memory) -> (reply, memory). */
/*  Nothing here touches the network. To move to a real LLM later,      */
/*  keep this signature and have the implementation call an API route   */
/*  — every component downstream consumes `AgentReply` and nothing more.*/
/* ------------------------------------------------------------------ */

export interface Chip {
  label: string;
  /** What gets "said" when the chip is pressed. */
  send: string;
}

export interface AgentReply {
  /** One paragraph per string. */
  say: string[];
  chips?: Chip[];
  products?: Product[];
  link?: { label: string; href: string };
  /** Small mono footnote under the bubble. */
  meta?: string;
}

export interface AgentMemory {
  turns: number;
  businessType?: BusinessType;
  urgency?: "standard" | "urgent";
  lastCategory?: CategoryId;
  /** SKUs already shown, so we do not repeat ourselves. */
  shown: string[];
}

export const initialMemory: AgentMemory = { turns: 0, shown: [] };

/* ------------------------------------------------------------------ */

const has = (s: string, words: string[]) => words.some((w) => s.includes(w));

const BUSINESS_WORDS: Record<BusinessType, string[]> = {
  restaurant: ["restaurant", "resto", "cafe", "kitchen", "diner", "bar", "qsr"],
  hotel: ["hotel", "resort", "inn", "banquet", "catering"],
  commissary: ["commissary", "central kitchen", "production", "manufactur"],
  retailer: ["retail", "store", "sari", "grocery", "convenience", "reseller"],
  sme: ["sme", "small business", "startup", "food cart", "canteen", "carinderia"],
  other: [],
};

function detectBusiness(s: string): BusinessType | undefined {
  for (const [type, words] of Object.entries(BUSINESS_WORDS) as [
    BusinessType,
    string[],
  ][]) {
    if (words.length && has(s, words)) return type;
  }
  return undefined;
}

function detectCategory(s: string): CategoryId | undefined {
  if (has(s, ["spice", "seasoning", "pepper", "paminta", "herb", "rub", "pampalasa"]))
    return "spices";
  if (has(s, ["condiment", "sauce", "vinegar", "soy", "toyo", "oil", "mantika", "ketchup", "mayo"]))
    return "condiments";
  if (has(s, ["dry good", "staple", "flour", "sugar", "rice", "noodle", "pasta", "canned", "harina"]))
    return "dry-goods";
  if (has(s, ["supply", "supplies", "smallware", "equipment", "utensil", "glove", "apron", "pan"]))
    return "supplies";
  if (has(s, ["packaging", "packing", "container", "takeout", "take-out", "cup", "bag", "box", "label"]))
    return "packaging";
  if (has(s, ["clean", "sanit", "chemical", "janitorial", "degreaser", "dishwash", "trash"]))
    return "cleaning";
  return undefined;
}

const CATEGORY_CHIPS: Chip[] = CATEGORIES.map((c) => ({
  label: c.label,
  send: `Show me ${c.label.toLowerCase()}`,
}));

const HOME_CHIPS: Chip[] = [
  { label: "Restock my kitchen", send: "I need to restock my kitchen" },
  { label: "Urgent — supplier failed", send: "My supplier failed me, I need stock urgently" },
  { label: "What do you carry?", send: "What products do you carry?" },
  { label: "Open a corporate account", send: "How do I open a corporate account?" },
];

/* ------------------------------------------------------------------ */
/*  Opening line                                                       */
/* ------------------------------------------------------------------ */

export function greeting(): AgentReply {
  return {
    say: [
      "I am the Restohub desk. Tell me what you need and I will pull the right items, the pack sizes and the lead times.",
      "No forms first. Just say it the way you would say it to your supplier on the phone.",
    ],
    chips: HOME_CHIPS,
    meta: "Non-perishable supply · Philippines · Quote-only pricing",
  };
}

/* ------------------------------------------------------------------ */
/*  Main dispatch                                                      */
/* ------------------------------------------------------------------ */

export function respond(
  raw: string,
  mem: AgentMemory,
): { reply: AgentReply; memory: AgentMemory } {
  const s = raw.toLowerCase().trim();
  const memory: AgentMemory = { ...mem, turns: mem.turns + 1, shown: [...mem.shown] };

  const biz = detectBusiness(s);
  if (biz) memory.businessType = biz;

  const reply = route(s, raw, memory);

  if (reply.products?.length) {
    for (const p of reply.products) {
      if (!memory.shown.includes(p.sku)) memory.shown.push(p.sku);
    }
  }

  return { reply, memory };
}

function route(s: string, raw: string, memory: AgentMemory): AgentReply {
  /* --- send the request --------------------------------------------- */
  if (has(s, ["send my request", "send the request", "submit my", "checkout", "check out", "finish", "done adding"])) {
    return {
      say: [
        "Take a last look at the sheet, set the quantities, and mark it urgent if the date is tight.",
        "You do not need an approved account to send a request — but approved accounts get contract pricing on the same list, so it is worth doing both.",
      ],
      link: { label: "Review and send", href: "/request" },
      chips: [{ label: "Open a corporate account", send: "How do I open a corporate account?" }],
    };
  }

  /* --- urgent sourcing: our differentiator, checked first ---------- */
  if (
    has(s, [
      "urgent",
      "asap",
      "rush",
      "emergency",
      "today",
      "tomorrow",
      "ran out",
      "run out",
      "out of stock",
      "no stock",
      "walang stock",
      "supplier failed",
      "failed me",
      "cannot deliver",
      "did not deliver",
      "backorder",
      "back order",
    ])
  ) {
    memory.urgency = "urgent";
    return {
      say: [
        "Understood — that is exactly the job we take. When your regular supplier drops an item, we source it.",
        "Tell me the item, the quantity and the date you need it in your commissary. If we do not stock it, we go find it and come back to you with a landed price and a realistic date — not a maybe.",
      ],
      chips: [
        { label: "It is a spice or seasoning", send: "The urgent item is a spice" },
        { label: "It is packaging", send: "The urgent item is packaging" },
        { label: "It is a dry good", send: "The urgent item is a dry good" },
        { label: "Log the urgent request", send: "I want to log an urgent sourcing request" },
      ],
      meta: "Urgent sourcing desk · we reply on same-day requests within 2 hours",
    };
  }

  if (has(s, ["log", "file", "submit"]) && has(s, ["urgent", "sourcing", "request"])) {
    return {
      say: [
        "Good. Build the list here and mark it urgent when you send it — that flags it to the sourcing desk instead of the standard queue.",
      ],
      link: { label: "Open the request sheet", href: "/request" },
      chips: CATEGORY_CHIPS.slice(0, 4),
    };
  }

  /* --- account / onboarding ---------------------------------------- */
  if (
    has(s, [
      "account",
      "sign up",
      "signup",
      "register",
      "onboard",
      "apply",
      "open an",
      "become a client",
      "credit line",
      "credit term",
    ])
  ) {
    return {
      say: [
        "Restohub is business-only, so accounts are reviewed before they go live. It takes about five minutes on your side.",
        "You give us the company name, TIN, a business permit reference and one contact person. We verify and switch the account on — usually within one working day. After that you get your contract pricing, repeat-order templates and terms.",
      ],
      link: { label: "Start the application", href: "/onboarding" },
      chips: [
        { label: "What do I need to prepare?", send: "What documents do I need to apply?" },
        { label: "What are your payment terms?", send: "What are your payment terms?" },
        { label: "Show me products first", send: "What products do you carry?" },
      ],
      meta: "Corporate accounts only · sole proprietors welcome",
    };
  }

  if (has(s, ["document", "requirement", "prepare", "need to submit", "tin", "permit", "dti", "sec"])) {
    return {
      say: [
        "Keep it simple. We ask for: registered company name, TIN, your BIR Certificate of Registration or Mayor's Permit number, the delivery address, and one authorised contact.",
        "Sole proprietors are fine — DTI registration works in place of SEC. You can start the application without the permit number and add it before your first delivery.",
      ],
      link: { label: "Start the application", href: "/onboarding" },
    };
  }

  /* --- pricing ------------------------------------------------------ */
  if (has(s, ["price", "pricing", "how much", "magkano", "cost", "quote", "quotation", "presyo", "rate"])) {
    return {
      say: [
        "We quote rather than list. Restaurant volume, hotel volume and a single retail outlet do not deserve the same number, and a published price would only be wrong for all three.",
        "Build your list, send it, and you get a written quote with unit price, pack size, MOQ and delivery date. Standard turnaround is within one working day; urgent lists come back the same day.",
      ],
      chips: [
        { label: "Build a list now", send: "What products do you carry?" },
        { label: "What are your payment terms?", send: "What are your payment terms?" },
        { label: "What is your MOQ?", send: "What is your minimum order?" },
      ],
      meta: "Quote-only · no list prices, no surprises at invoicing",
    };
  }

  /* --- terms / payment ---------------------------------------------- */
  if (has(s, ["payment", "terms", "cod", "cash on delivery", "invoice", "30 day", "45 day", "check", "bank transfer"])) {
    return {
      say: [
        "First order is against a proforma invoice — bank transfer or cheque on delivery.",
        "Once you have a short history with us, approved accounts move to 15 or 30 day terms depending on your monthly volume. Hotels and commissaries on standing orders usually land on 30.",
      ],
      chips: [
        { label: "Open a corporate account", send: "How do I open a corporate account?" },
        { label: "Delivery coverage?", send: "Where do you deliver?" },
      ],
    };
  }

  /* --- delivery ------------------------------------------------------ */
  if (has(s, ["deliver", "delivery", "ship", "shipping", "logistic", "lead time", "how long", "hatid", "coverage", "area"])) {
    return {
      say: [
        "Metro Manila and the surrounding provinces are on our own vehicles — most in-stock lists land in two to four working days.",
        "Cebu, Davao and the rest of Luzon go by freight partner, usually five to eight days. Anything imported or made to order is quoted with its true lead time, never an optimistic one.",
      ],
      chips: [
        { label: "I am outside Metro Manila", send: "I am in the province, can you still deliver?" },
        { label: "Show me products", send: "What products do you carry?" },
      ],
    };
  }

  if (has(s, ["province", "outside metro", "cebu", "davao", "visayas", "mindanao", "baguio", "iloilo"])) {
    return {
      say: [
        "Yes. Provincial orders go through our freight partners, consolidated so you are not paying for half-empty trips.",
        "Tell me your city and roughly how often you reorder and I will note it on your request — it changes how we route and how we price the freight.",
      ],
      link: { label: "Start the application", href: "/onboarding" },
    };
  }

  /* --- MOQ ------------------------------------------------------------ */
  if (has(s, ["moq", "minimum", "smallest order", "how many", "per piece", "retail"])) {
    return {
      say: [
        "Every item carries its own MOQ and it is printed on the item, not hidden until checkout. Most spices start at six packs, pails at one or two, packaging at two cases.",
        "There is no overall minimum order value. A small canteen ordering three lines is a real customer here.",
      ],
      chips: CATEGORY_CHIPS.slice(0, 4),
    };
  }

  /* --- perishables: an honest no --------------------------------------- */
  if (has(s, ["meat", "frozen", "chicken", "seafood", "vegetable", "gulay", "fresh", "dairy", "perishable", "chilled", "beef", "pork"])) {
    return {
      say: [
        "We do not carry perishables — no fresh, chilled or frozen. That is a deliberate line: cold chain done badly is worse than not doing it.",
        "Everything else on your order sheet, we can cover: seasonings, sauces, dry staples, smallwares, packaging and sanitation.",
      ],
      chips: CATEGORY_CHIPS.slice(0, 4),
      meta: "Ambient and shelf-stable only",
    };
  }

  /* --- about ------------------------------------------------------------ */
  if (has(s, ["who are you", "about", "what is restohub", "tell me about", "company", "why should", "background"])) {
    return {
      say: [
        "Restohub Trading Co. is a one-stop non-perishable supply house for restaurants, hotels, SMEs and retailers in the Philippines.",
        "Two things we do: we carry spices, condiments, dry goods, restaurant supplies, packaging and sanitation at competitive volume pricing — and when your own supplier cannot deliver, we source the item for you and get it to your commissary fast.",
      ],
      chips: [
        { label: "What do you carry?", send: "What products do you carry?" },
        { label: "Urgent sourcing", send: "My supplier failed me, I need stock urgently" },
        { label: "Open an account", send: "How do I open a corporate account?" },
      ],
    };
  }

  /* --- talk to a person -------------------------------------------------- */
  if (has(s, ["human", "person", "real person", "sales rep", "call me", "phone", "talk to someone", "agent"])) {
    return {
      say: [
        "Fair enough — some orders are faster spoken than typed.",
        "Send the list through with your mobile number on it and a rep calls you back, or apply for an account and you get a named account manager instead of a queue.",
      ],
      link: { label: "Start the application", href: "/onboarding" },
      chips: [{ label: "I would rather build a list", send: "What products do you carry?" }],
    };
  }

  /* --- restock / general need ------------------------------------------- */
  if (has(s, ["restock", "reorder", "re-order", "stock up", "replenish", "monthly order", "order sheet"])) {
    return {
      say: [
        "Let us build it. Pick where you want to start and I will show what we carry with the pack sizes — you can add anything to your request as we go.",
        memory.businessType
          ? `Noted that you are running a ${labelBusiness(memory.businessType)} — I will keep the pack sizes at the right scale.`
          : "If you tell me whether this is a restaurant, hotel, commissary or a retail outlet, I will size the packs correctly.",
      ],
      chips: CATEGORY_CHIPS,
    };
  }

  /* --- browse everything --------------------------------------------------- */
  if (
    has(s, [
      "what do you",
      "what products",
      "catalog",
      "catalogue",
      "carry",
      "sell",
      "available",
      "range",
      "list of",
      "browse",
      "everything",
      "options",
    ])
  ) {
    return {
      say: [
        "Six lines, all ambient and shelf-stable. Pick one and I will show you what moves fastest in it.",
        ...CATEGORIES.map((c) => `${c.label} — ${c.blurb}`),
      ],
      chips: CATEGORY_CHIPS,
      link: { label: "See the whole catalog", href: "/catalog" },
    };
  }

  /* --- a named category ------------------------------------------------------ */
  const cat = detectCategory(s);
  if (cat) {
    memory.lastCategory = cat;
    const all = byCategory(cat);
    const fresh = all.filter((p) => !memory.shown.includes(p.sku));
    const picks = (fresh.length >= 3 ? fresh : all).slice(0, 4);
    const meta = CATEGORIES.find((c) => c.id === cat);

    return {
      say: [
        `${CATEGORY_LABEL[cat]} — ${meta?.blurb ?? ""}`,
        "Here are the fastest movers. Add what you want to your request; quantities and brand preferences can be adjusted before you send it.",
      ],
      products: picks,
      chips: [
        { label: `All ${CATEGORY_LABEL[cat].toLowerCase()}`, send: `browse:${cat}` },
        { label: "Something else", send: "What products do you carry?" },
        { label: "How do you price?", send: "How much does it cost?" },
      ],
    };
  }

  /* --- free-text product search ---------------------------------------------- */
  const found = searchProducts(raw);
  if (found.length) {
    return {
      say: [
        found.length === 1
          ? "Found it. This is what we stock against that:"
          : `Found ${found.length} things that match. Closest first:`,
        "Add what fits. If the brand or spec matters, put it in the note on the line and we quote against your spec, not ours.",
      ],
      products: found,
      chips: [
        { label: "Not quite — show categories", send: "What products do you carry?" },
        { label: "I need this urgently", send: "I need this urgently" },
      ],
    };
  }

  /* --- fallback ---------------------------------------------------------------- */
  return {
    say: [
      "I did not catch a product in that. Try the item the way it is written on your order sheet — brand names, local names and misspellings are all fine.",
      "Or point me at one of these:",
    ],
    chips: [...HOME_CHIPS, ...CATEGORY_CHIPS.slice(0, 3)],
    meta: "Try: chili flakes · 20L soy sauce · takeout containers · gloves",
  };
}

function labelBusiness(b: BusinessType): string {
  const map: Record<BusinessType, string> = {
    restaurant: "restaurant",
    hotel: "hotel or resort",
    commissary: "commissary",
    retailer: "retail operation",
    sme: "small business",
    other: "business",
  };
  return map[b];
}

/** Handles the `browse:<category>` pseudo-command emitted by chips. */
export function isBrowseCommand(input: string): CategoryId | undefined {
  if (!input.startsWith("browse:")) return undefined;
  const id = input.slice(7) as CategoryId;
  return CATEGORIES.some((c) => c.id === id) ? id : undefined;
}

export function browseReply(id: CategoryId): AgentReply {
  const items = byCategory(id);
  return {
    say: [`Everything we carry in ${CATEGORY_LABEL[id].toLowerCase()} — ${items.length} lines.`],
    products: items,
    chips: [
      { label: "Another category", send: "What products do you carry?" },
      { label: "Send my request", send: "I want to send my request" },
    ],
  };
}
