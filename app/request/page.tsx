"use client";

import Link from "next/link";
import { useState } from "react";
import { Shell } from "@/components/Shell";
import { bySku, CATEGORY_LABEL } from "@/lib/catalog";
import { useStore } from "@/lib/store";

export default function RequestPage() {
  const {
    lines,
    urgency,
    account,
    ready,
    setQty,
    setNote,
    removeLine,
    clearLines,
    setUrgency,
    submitRequest,
  } = useStore();

  const [message, setMessage] = useState("");
  const [sentRef, setSentRef] = useState<string | null>(null);

  /* ---------------------------------------------------------------- */

  if (sentRef) {
    return (
      <Shell
        eyebrow="Request sent"
        title={`We have it. Reference ${sentRef}.`}
        lede={
          urgency === "urgent"
            ? "This one went to the sourcing desk, not the standard queue. Expect a call or a written quote within two hours during business hours."
            : "A written quote — unit price, pack size, MOQ and a delivery date — comes back within one working day."
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <NextStep
            n="01"
            title="Open a corporate account"
            body="Approved accounts get contract pricing on this exact sheet, repeat-order templates and payment terms. Roughly five minutes."
            href="/onboarding"
            cta="Apply now"
            done={ready && account?.status !== undefined && account?.status !== "none"}
          />
          <NextStep
            n="02"
            title="Add anything you forgot"
            body="Send a second sheet and we consolidate it into the same quote as long as it lands before we price it."
            href="/"
            cta="Back to the desk"
          />
        </div>
        <div className="mt-8">
          <Link href="/portal" className="btn btn-outline">
            View this request in the portal
          </Link>
        </div>
      </Shell>
    );
  }

  /* ---------------------------------------------------------------- */

  if (ready && lines.length === 0) {
    return (
      <Shell
        eyebrow="Request sheet"
        title="The sheet is empty."
        lede="Tell the desk what you need, or browse the catalog and add lines. Nothing here is priced until you send it."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Talk to the desk
          </Link>
          <Link href="/catalog" className="btn btn-outline">
            Browse the catalog
          </Link>
        </div>
      </Shell>
    );
  }

  return (
    <Shell
      eyebrow={`Request sheet · ${lines.length} ${lines.length === 1 ? "line" : "lines"}`}
      title="Check it, then send it."
      lede="Quantities are in packs. Put the brand or spec in the note and we quote against your spec instead of ours."
      aside={
        <button type="button" onClick={clearLines} className="tag hover:text-primary">
          Clear the sheet
        </button>
      }
    >
      {/* lines ------------------------------------------------------ */}
      <div className="border-t border-base-300">
        {lines.map((l) => {
          const p = bySku(l.sku);
          if (!p) return null;
          return (
            <div
              key={l.sku}
              className="grid gap-4 border-b border-base-300 py-5 md:grid-cols-[1fr_auto]"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <span className="mono text-base-content/50">
                    {p.sku}
                  </span>
                </div>
                <p className="tag mt-1">
                  {CATEGORY_LABEL[p.category]} · {p.pack} · MOQ {p.moq} · lead{" "}
                  {p.leadTime}
                </p>
                <input
                  value={l.note ?? ""}
                  onChange={(e) => setNote(l.sku, e.target.value)}
                  placeholder="Note — brand preference, spec, delivery date…"
                  aria-label={`Note for ${p.name}`}
                  className="input input-ghost mt-3 max-w-xl px-0 text-sm focus:outline-none"
                />
                {l.qty < p.moq && (
                  <p className="mt-2 text-xs font-medium text-warning">
                    Below MOQ of {p.moq} — we will quote it, but the unit price
                    will be higher.
                  </p>
                )}
              </div>

              <div className="flex items-start gap-4 md:justify-end">
                <div className="join">
                  <button
                    type="button"
                    onClick={() => setQty(l.sku, l.qty - 1)}
                    aria-label="Decrease"
                    className="btn btn-outline join-item btn-sm"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={l.qty}
                    onChange={(e) => setQty(l.sku, Number(e.target.value) || 1)}
                    aria-label={`Quantity of ${p.name} in packs`}
                    className="input join-item w-16 text-center text-sm font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setQty(l.sku, l.qty + 1)}
                    aria-label="Increase"
                    className="btn btn-outline join-item btn-sm"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeLine(l.sku)}
                  aria-label={`Remove ${p.name}`}
                  className="tag py-2 hover:text-error"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* send ------------------------------------------------------- */}
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="tag mb-3">How soon do you need it?</p>
          <div className="flex flex-wrap gap-3">
            <Urgency
              active={urgency === "standard"}
              onClick={() => setUrgency("standard")}
              title="Standard"
              body="Quote within one working day. Normal replenishment."
            />
            <Urgency
              active={urgency === "urgent"}
              onClick={() => setUrgency("urgent")}
              title="Urgent"
              body="Goes to the sourcing desk. Reply within two hours, business hours."
            />
          </div>

          <p className="tag mb-3 mt-8">Anything the desk should know?</p>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            placeholder="Delivery address, cut-off time, the outlet this is for, who to call…"
            aria-label="Message to the desk"
            className="textarea w-full text-base leading-relaxed"
          />
        </div>

        <aside className="card card-border border-base-300 bg-base-100">
          <div className="card-body gap-4 p-6">
            <p className="tag">Before you send</p>
            <ul className="space-y-3 text-base leading-relaxed text-base-content/75">
              <li>
                Nothing on this sheet is a commitment. You are asking for a price,
                not placing an order.
              </li>
              <li>
                You will get unit price, pack size, MOQ and a real delivery date —
                in writing.
              </li>
              <li>
                {ready && account?.status === "approved"
                  ? "Your account is approved, so this quote comes back at contract pricing."
                  : "Approved accounts get contract pricing on the same list. Worth applying while you wait."}
              </li>
            </ul>

            <button
              type="button"
              className="btn btn-primary mt-2 w-full"
              onClick={() => {
                const req = submitRequest(message.trim() || undefined);
                setSentRef(req.ref);
              }}
            >
              Send for quoting
            </button>

            {ready && (!account || account.status === "none") && (
              <Link href="/onboarding" className="btn btn-outline w-full">
                Apply for an account
              </Link>
            )}
          </div>
        </aside>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */

function Urgency({
  active,
  onClick,
  title,
  body,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  body: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`max-w-xs flex-1 rounded-box border p-4 text-left transition-colors ${
        active ? "border-primary bg-primary/10" : "border-base-300 hover:border-primary/50"
      }`}
    >
      <span className="text-sm font-semibold">
        {title}
      </span>
      <span className="mt-2 block text-sm leading-relaxed text-base-content/70">
        {body}
      </span>
    </button>
  );
}

function NextStep({
  n,
  title,
  body,
  href,
  cta,
  done,
}: {
  n: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  done?: boolean;
}) {
  return (
    <div className="card card-border border-base-300 bg-base-100">
      <div className="card-body p-6">
        <span className="text-xs font-semibold tracking-wider text-primary">
          {n}
        </span>
        <h3 className="mt-1 text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-base leading-relaxed text-base-content/70">
          {body}
        </p>
        <div className="card-actions mt-3">
          <Link href={href} className="btn btn-outline btn-sm">
            {done ? "Check status" : cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
