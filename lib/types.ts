/* ------------------------------------------------------------------ */
/*  Domain types                                                       */
/* ------------------------------------------------------------------ */

export type CategoryId =
  | "spices"
  | "condiments"
  | "dry-goods"
  | "supplies"
  | "packaging"
  | "cleaning";

export interface Category {
  id: CategoryId;
  label: string;
  blurb: string;
}

export interface Product {
  sku: string;
  name: string;
  category: CategoryId;
  /** e.g. "1 kg foil pack", "20 L pail" */
  pack: string;
  /** Minimum order quantity, in packs. */
  moq: number;
  /** Typical fulfilment window once the quote is accepted. */
  leadTime: string;
  origin: string;
  /** Free-text search terms: local names, aliases, use-cases. */
  tags: string[];
  note?: string;
}

/** Quote-only: we never carry a price on the product. */
export interface QuoteLine {
  sku: string;
  qty: number;
  /** Free-text note from the buyer: brand preference, spec, urgency. */
  note?: string;
}

export type BusinessType =
  | "restaurant"
  | "hotel"
  | "commissary"
  | "retailer"
  | "sme"
  | "other";

export type AccountStatus = "none" | "pending" | "approved";

export interface Account {
  status: AccountStatus;
  company: string;
  contact: string;
  email: string;
  mobile: string;
  businessType: BusinessType;
  outlets: string;
  city: string;
  tin: string;
  permitRef: string;
  monthlySpend: string;
  submittedAt?: string;
  /** Reference shown back to the applicant. */
  ref?: string;
}

export type QuoteStatus = "draft" | "submitted" | "priced";

export interface QuoteRequest {
  ref: string;
  lines: QuoteLine[];
  urgency: "standard" | "urgent";
  createdAt: string;
  status: QuoteStatus;
  message?: string;
}
