"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Shell } from "@/components/Shell";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, searchProducts } from "@/lib/catalog";
import type { CategoryId } from "@/lib/types";
import { useStore } from "@/lib/store";

export default function CatalogPage() {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");
  const { lineCount, ready } = useStore();

  const results = useMemo(() => {
    const term = q.trim();
    const base = term ? searchProducts(term, 100) : PRODUCTS;
    return cat === "all" ? base : base.filter((p) => p.category === cat);
  }, [q, cat]);

  return (
    <Shell
      eyebrow={`Catalog · ${PRODUCTS.length} lines · non-perishable only`}
      title="Everything we keep on the shelf."
      lede="No prices here on purpose. A hotel group and a single canteen should not read the same number, so every line is quoted against your volume and your delivery point. Build a sheet and send it — a written quote comes back within one working day."
      aside={
        ready && lineCount > 0 ? (
          <Link href="/request" className="btn btn-primary">
            Review sheet ({lineCount})
          </Link>
        ) : null
      }
    >
      {/* controls -------------------------------------------------- */}
      <div className="mb-8 flex flex-col gap-5">
        <label className="input flex w-full items-center gap-3">
          <span className="text-lg text-base-content/40">⌕</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, local name or use — “sili”, “milk tea”, “takeout”"
            aria-label="Search the catalog"
            className="grow"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              className="tag hover:text-base-content"
            >
              Clear
            </button>
          )}
        </label>

        <div className="no-bar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <FilterChip active={cat === "all"} onClick={() => setCat("all")}>
            All
          </FilterChip>
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.id}
              active={cat === c.id}
              onClick={() => setCat(c.id)}
            >
              {c.label}
            </FilterChip>
          ))}
        </div>
      </div>

      {/* results --------------------------------------------------- */}
      <p className="tag mb-5">
        {results.length} {results.length === 1 ? "line" : "lines"}
        {cat !== "all" && ` · ${CATEGORIES.find((c) => c.id === cat)?.label}`}
      </p>

      {results.length === 0 ? (
        <div className="rounded-box border border-base-300 p-10 text-center">
          <p className="text-lg">Nothing matches that here.</p>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-base-content/70">
            If you know it exists, we will go find it. Sourcing items we do not
            stock is half of what this business does.
          </p>
          <Link href="/" className="btn btn-primary mt-6">
            Ask the desk to source it
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <ProductCard key={p.sku} product={p} />
          ))}
        </div>
      )}
    </Shell>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`btn btn-sm shrink-0 text-xs ${
        active ? "btn-primary" : "btn-outline"
      }`}
    >
      {children}
    </button>
  );
}
