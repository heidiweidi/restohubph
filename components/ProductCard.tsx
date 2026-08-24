"use client";

import { useState } from "react";
import { CATEGORY_LABEL } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";

/* Quote-only: a card never shows a price. It shows the things a buyer
   actually needs to decide — pack, MOQ, lead time, origin. */

export function ProductCard({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  const { addLine, lines } = useStore();
  const [flash, setFlash] = useState(false);
  const inList = lines.some((l) => l.sku === product.sku);

  function add() {
    addLine(product.sku, product.moq);
    setFlash(true);
    window.setTimeout(() => setFlash(false), 1200);
  }

  return (
    <article className="card card-border h-full border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md">
      <div className="card-body gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="badge badge-ghost badge-sm">
            {CATEGORY_LABEL[product.category]}
          </span>
          <span className="mono text-base-content/50">{product.sku}</span>
        </div>

        <h3
          className={`leading-snug font-semibold ${compact ? "text-base" : "text-lg"}`}
        >
          {product.name}
        </h3>

        <dl className="grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-2 text-sm">
          <dt className="text-base-content/55">Pack</dt>
          <dd className="font-medium">{product.pack}</dd>
          <dt className="text-base-content/55">MOQ</dt>
          <dd className="font-medium">
            {product.moq} {product.moq === 1 ? "pack" : "packs"}
          </dd>
          <dt className="text-base-content/55">Lead time</dt>
          <dd className="font-medium">{product.leadTime}</dd>
          {!compact && (
            <>
              <dt className="text-base-content/55">Origin</dt>
              <dd className="font-medium">{product.origin}</dd>
            </>
          )}
        </dl>

        {product.note && !compact && (
          <p className="rounded-box bg-base-200 p-3 text-sm leading-relaxed text-base-content/75">
            {product.note}
          </p>
        )}

        <div className="card-actions mt-auto flex-col items-stretch gap-2 pt-2">
          <button
            type="button"
            onClick={add}
            className={`btn w-full ${flash ? "btn-success" : "btn-primary"}`}
          >
            {flash ? "Added to sheet" : inList ? "Add more" : "Add to request"}
          </button>
          <p className="text-center text-xs text-base-content/55">
            Quote on request
          </p>
        </div>
      </div>
    </article>
  );
}
