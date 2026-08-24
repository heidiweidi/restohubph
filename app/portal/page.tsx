"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { bySku } from "@/lib/catalog";
import { useStore } from "@/lib/store";

export default function PortalPage() {
  const { account, requests, ready, simulateApproval, addLine, resetAll } =
    useStore();

  if (!ready) {
    return (
      <Shell eyebrow="Portal" title="Loading your account…">
        <p className="tag">One moment.</p>
      </Shell>
    );
  }

  /* --- no account yet -------------------------------------------- */
  if (!account || account.status === "none") {
    return (
      <Shell
        eyebrow="Portal · corporate accounts"
        title="You are browsing as a guest."
        lede="Guests can talk to the desk, build a sheet and request a quote. Contract pricing, saved repeat orders and payment terms need an approved corporate account."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/onboarding" className="btn btn-primary">
            Apply for an account
          </Link>
          <Link href="/" className="btn btn-outline">
            Keep talking to the desk
          </Link>
        </div>

        {requests.length > 0 && (
          <div className="mt-14">
            <p className="tag mb-4">Requests sent from this device</p>
            <RequestList />
          </div>
        )}
      </Shell>
    );
  }

  const pending = account.status === "pending";

  return (
    <Shell
      eyebrow={`Portal · ${account.ref}`}
      title={account.company}
      lede={
        pending
          ? "Verification in progress. You can keep sending requests — they will be re-priced at contract rates the moment the account goes live."
          : "Account is live. Contract pricing is applied to every quote automatically."
      }
      aside={
        <span
          className={`badge gap-2 ${
            pending ? "badge-warning" : "badge-success"
          }`}
        >
          {pending ? "Pending review" : "Approved"}
        </span>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
        <div>
          {/* what unlocks --------------------------------------- */}
          <section>
            <p className="tag mb-4">Account access</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Unlock
                title="Quote requests"
                body="Send a sheet, get a written quote."
                open
              />
              <Unlock
                title="Urgent sourcing"
                body={
                  pending
                    ? "Available now; priority queue opens on approval."
                    : "Priority queue. Two-hour response in business hours."
                }
                open
              />
              <Unlock
                title="Contract pricing"
                body="Your volume rate, applied automatically."
                open={!pending}
              />
              <Unlock
                title="Payment terms"
                body="15 or 30 days after a short order history."
                open={!pending}
              />
            </div>
          </section>

          {/* requests ------------------------------------------- */}
          <section className="mt-14">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <p className="tag">Quote requests</p>
              <Link
                href="/catalog"
                className="link link-hover text-sm font-medium text-base-content/60 hover:text-primary"
              >
                New sheet →
              </Link>
            </div>
            {requests.length === 0 ? (
              <div className="rounded-box border border-base-300 p-8">
                <p className="text-base leading-relaxed text-base-content/70">
                  Nothing sent yet. Build a sheet from the catalog, or just tell
                  the desk what you need.
                </p>
                <Link href="/" className="btn btn-primary mt-5">
                  Talk to the desk
                </Link>
              </div>
            ) : (
              <RequestList reorder={addLine} />
            )}
          </section>
        </div>

        {/* company card --------------------------------------------- */}
        <aside className="card card-border h-fit border-base-300 bg-base-100">
          <div className="card-body p-6">
            <p className="tag">Company on file</p>
            <dl className="space-y-3 text-sm">
              <Detail k="Contact" v={account.contact} />
              <Detail k="Email" v={account.email} />
              <Detail k="Mobile" v={account.mobile} />
              <Detail k="City" v={account.city} />
              <Detail k="Outlets" v={account.outlets} />
              <Detail k="Monthly spend" v={account.monthlySpend} />
              <Detail k="TIN" v={account.tin || "To follow"} />
              <Detail k="Permit" v={account.permitRef || "To follow"} />
            </dl>

            {pending && (
              <div className="border-t border-base-300 pt-5">
                <p className="tag">Demo control</p>
                <p className="mt-2 text-sm leading-relaxed text-base-content/70">
                  Approval is a back-office action. Trigger it here to see the
                  approved state.
                </p>
                <button
                  type="button"
                  onClick={simulateApproval}
                  className="btn btn-outline mt-3 w-full"
                >
                  Simulate approval
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={resetAll}
              className="tag mt-2 text-left hover:text-error"
            >
              Reset this device
            </button>
          </div>
        </aside>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */

function RequestList({ reorder }: { reorder?: (sku: string, qty: number) => void }) {
  const { requests } = useStore();

  return (
    <div className="border-t border-base-300">
      {requests.map((r) => (
        <div key={r.ref} className="border-b border-base-300 py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <span className="mono text-sm font-medium">{r.ref}</span>
              {r.urgency === "urgent" && (
                <span className="badge badge-primary badge-sm">
                  Urgent
                </span>
              )}
            </div>
            <span className="tag">
              {new Date(r.createdAt).toLocaleDateString("en-PH", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}{" "}
              · awaiting quote
            </span>
          </div>

          <ul className="mt-3 space-y-1 text-sm text-base-content/75">
            {r.lines.map((l) => {
              const p = bySku(l.sku);
              return (
                <li key={l.sku} className="flex gap-3">
                  <span className="mono text-base-content/55">
                    ×{l.qty}
                  </span>
                  <span>{p?.name ?? l.sku}</span>
                  {l.note && (
                    <span className="text-base-content/50">— {l.note}</span>
                  )}
                </li>
              );
            })}
          </ul>

          {r.message && (
            <p className="mt-3 border-l-2 border-base-300 pl-3 text-sm text-base-content/55">
              {r.message}
            </p>
          )}

          {reorder && (
            <button
              type="button"
              onClick={() => r.lines.forEach((l) => reorder(l.sku, l.qty))}
              className="tag mt-3 hover:text-primary"
            >
              Copy to a new sheet →
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function Unlock({
  title,
  body,
  open,
}: {
  title: string;
  body: string;
  open: boolean;
}) {
  return (
    <div
      className={`rounded-box border p-4 ${open ? "border-base-300" : "border-dashed border-base-300 opacity-60"}`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-base font-medium">{title}</span>
        <span
          className={`text-xs font-medium uppercase tracking-wider ${
            open ? "text-success" : "text-base-content/45"
          }`}
        >
          {open ? "On" : "Locked"}
        </span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-base-content/70">{body}</p>
    </div>
  );
}

function Detail({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-base-300 pb-2">
      <dt className="tag">{k}</dt>
      <dd className="text-right">{v || "—"}</dd>
    </div>
  );
}
