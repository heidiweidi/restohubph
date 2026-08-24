"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shell } from "@/components/Shell";
import { useStore } from "@/lib/store";
import type { BusinessType } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Corporate onboarding — four steps, one idea per step.              */
/*  Applications land as `pending` and are switched on by Restohub.    */
/* ------------------------------------------------------------------ */

const BUSINESS_TYPES: { id: BusinessType; label: string; hint: string }[] = [
  { id: "restaurant", label: "Restaurant / Café / Bar", hint: "Single site or a small group" },
  { id: "hotel", label: "Hotel / Resort / Catering", hint: "Banquet and F&B volume" },
  { id: "commissary", label: "Commissary / Central kitchen", hint: "You produce for other outlets" },
  { id: "retailer", label: "Retailer / Reseller", hint: "Grocery, convenience, online" },
  { id: "sme", label: "SME / Canteen / Food cart", hint: "Smaller volume, still welcome" },
  { id: "other", label: "Something else", hint: "Tell us in the notes" },
];

const SPEND = [
  "Under ₱50k",
  "₱50k – ₱200k",
  "₱200k – ₱500k",
  "Over ₱500k",
  "Not sure yet",
];

const STEPS = ["Business", "Contact", "Verification", "Review"];

type Form = {
  company: string;
  businessType: BusinessType | "";
  outlets: string;
  monthlySpend: string;
  contact: string;
  email: string;
  mobile: string;
  city: string;
  tin: string;
  permitRef: string;
};

const BLANK: Form = {
  company: "",
  businessType: "",
  outlets: "1",
  monthlySpend: "",
  contact: "",
  email: "",
  mobile: "",
  city: "",
  tin: "",
  permitRef: "",
};

export default function OnboardingPage() {
  const { account, ready, applyForAccount } = useStore();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(BLANK);

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setF((prev) => ({ ...prev, [k]: v }));

  /* --- already applied ------------------------------------------- */
  if (ready && account && account.status !== "none") {
    return (
      <Shell
        eyebrow="Application on file"
        title={
          account.status === "approved"
            ? "Your account is live."
            : "We have your application."
        }
        lede={
          account.status === "approved"
            ? "Contract pricing is switched on. Send a sheet and the quote comes back at your rates."
            : `Reference ${account.ref}. We verify and switch accounts on within one working day — you can keep sending requests in the meantime.`
        }
      >
        <Link href="/portal" className="btn btn-primary">
          Open the portal
        </Link>
      </Shell>
    );
  }

  const canAdvance = [
    f.company.trim() !== "" && f.businessType !== "",
    f.contact.trim() !== "" && f.email.trim() !== "" && f.mobile.trim() !== "",
    f.city.trim() !== "",
    true,
  ][step];

  function submit() {
    applyForAccount({
      company: f.company.trim(),
      contact: f.contact.trim(),
      email: f.email.trim(),
      mobile: f.mobile.trim(),
      businessType: (f.businessType || "other") as BusinessType,
      outlets: f.outlets,
      city: f.city.trim(),
      tin: f.tin.trim(),
      permitRef: f.permitRef.trim(),
      monthlySpend: f.monthlySpend || "Not sure yet",
    });
    router.push("/portal");
  }

  return (
    <Shell
      eyebrow="Corporate onboarding · business accounts only"
      title="Four questions, then we verify."
      lede="Restohub is not open to walk-in consumers. We check that you are a real operating business, switch the account on, and you get contract pricing, repeat-order templates and terms."
    >
      {/* progress ---------------------------------------------------- */}
      <ul className="steps steps-horizontal mb-10 w-full text-sm">
        {STEPS.map((s, i) => (
          <li
            key={s}
            data-content={i < step ? "✓" : String(i + 1)}
            className={`step ${i <= step ? "step-primary" : ""}`}
          >
            {s}
          </li>
        ))}
      </ul>

      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          {/* 01 business ------------------------------------------- */}
          {step === 0 && (
            <Fieldset legend="Who are we supplying?">
              <Field label="Registered company name" required>
                <input
                  className="input w-full"
                  value={f.company}
                  onChange={(e) => set("company", e.target.value)}
                  placeholder="e.g. Sampaguita Kitchen Corp."
                  autoFocus
                />
              </Field>

              <div>
                <p className="tag mb-3">What kind of operation?</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {BUSINESS_TYPES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => set("businessType", b.id)}
                      aria-pressed={f.businessType === b.id}
                      className={`rounded-box border p-3 text-left transition-colors ${
                        f.businessType === b.id
                          ? "border-primary bg-primary/10"
                          : "border-base-300 hover:border-primary/50"
                      }`}
                    >
                      <span className="block text-sm font-medium">
                        {b.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-base-content/55">
                        {b.hint}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="How many outlets?">
                  <input
                    className="input w-full"
                    type="number"
                    min={1}
                    value={f.outlets}
                    onChange={(e) => set("outlets", e.target.value)}
                  />
                </Field>
                <Field label="Rough monthly supply spend">
                  <select
                    className="select w-full"
                    value={f.monthlySpend}
                    onChange={(e) => set("monthlySpend", e.target.value)}
                  >
                    <option value="">Select…</option>
                    {SPEND.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </Fieldset>
          )}

          {/* 02 contact -------------------------------------------- */}
          {step === 1 && (
            <Fieldset legend="Who do we call?">
              <Field label="Authorised contact person" required>
                <input
                  className="input w-full"
                  value={f.contact}
                  onChange={(e) => set("contact", e.target.value)}
                  placeholder="Full name"
                  autoFocus
                />
              </Field>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Work email" required>
                  <input
                    className="input w-full"
                    type="email"
                    value={f.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="purchasing@company.ph"
                  />
                </Field>
                <Field label="Mobile" required>
                  <input
                    className="input w-full"
                    value={f.mobile}
                    onChange={(e) => set("mobile", e.target.value)}
                    placeholder="09XX XXX XXXX"
                  />
                </Field>
              </div>
              <p className="text-sm leading-relaxed text-base-content/70">
                This person can place and approve orders. You can add more users
                from the portal once the account is live.
              </p>
            </Fieldset>
          )}

          {/* 03 verification ---------------------------------------- */}
          {step === 2 && (
            <Fieldset legend="Where do we deliver, and how do we verify you?">
              <Field label="City / municipality of the delivery point" required>
                <input
                  className="input w-full"
                  value={f.city}
                  onChange={(e) => set("city", e.target.value)}
                  placeholder="e.g. Quezon City"
                  autoFocus
                />
              </Field>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="TIN">
                  <input
                    className="input w-full"
                    value={f.tin}
                    onChange={(e) => set("tin", e.target.value)}
                    placeholder="000-000-000-000"
                  />
                </Field>
                <Field label="BIR CoR or Mayor's Permit no.">
                  <input
                    className="input w-full"
                    value={f.permitRef}
                    onChange={(e) => set("permitRef", e.target.value)}
                    placeholder="Reference number"
                  />
                </Field>
              </div>
              <p className="text-sm leading-relaxed text-base-content/70">
                Both are optional right now. You can start ordering while
                verification is pending — we just need them on file before the
                first delivery. Sole proprietors: DTI registration is fine.
              </p>
            </Fieldset>
          )}

          {/* 04 review ---------------------------------------------- */}
          {step === 3 && (
            <Fieldset legend="Check it before it goes to the desk.">
              <dl className="grid grid-cols-[9rem_1fr] gap-x-6 gap-y-3 border-t border-base-300 pt-5 text-base">
                <Row k="Company" v={f.company} />
                <Row
                  k="Type"
                  v={
                    BUSINESS_TYPES.find((b) => b.id === f.businessType)?.label ??
                    "—"
                  }
                />
                <Row k="Outlets" v={f.outlets} />
                <Row k="Monthly spend" v={f.monthlySpend || "Not sure yet"} />
                <Row k="Contact" v={f.contact} />
                <Row k="Email" v={f.email} />
                <Row k="Mobile" v={f.mobile} />
                <Row k="City" v={f.city} />
                <Row k="TIN" v={f.tin || "To follow"} />
                <Row k="Permit" v={f.permitRef || "To follow"} />
              </dl>
              <p className="text-sm leading-relaxed text-base-content/70">
                Submitting creates a pending account. We verify and switch it on,
                usually within one working day.
              </p>
            </Fieldset>
          )}

          {/* nav ---------------------------------------------------- */}
          <div className="mt-10 flex items-center gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="btn btn-outline"
              >
                Back
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                disabled={!canAdvance}
                onClick={() => setStep((s) => s + 1)}
                className="btn btn-primary"
              >
                Continue
              </button>
            ) : (
              <button type="button" onClick={submit} className="btn btn-primary">
                Submit application
              </button>
            )}
          </div>
        </div>

        {/* aside ---------------------------------------------------- */}
        <aside className="card card-border h-fit border-base-300 bg-base-100">
          <div className="card-body p-6">
            <p className="tag">What approval gets you</p>
            <ul className="space-y-4 text-base leading-relaxed text-base-content/75">
              <li>
                <strong className="font-semibold text-base-content">Contract pricing.</strong>{" "}
                Your volume, your rate — applied to every quote automatically.
              </li>
              <li>
                <strong className="font-semibold text-base-content">Repeat sheets.</strong>{" "}
                Save a standing order and re-send it in one click each cycle.
              </li>
              <li>
                <strong className="font-semibold text-base-content">Terms.</strong> 15 or 30
                days once you have a short history with us.
              </li>
              <li>
                <strong className="font-semibold text-base-content">
                  Priority sourcing.
                </strong>{" "}
                Approved accounts jump the queue when a supplier fails you.
              </li>
            </ul>
            <p className="tag border-t border-base-300 pt-4">
              No consumer accounts · No perishables · Philippines only
            </p>
          </div>
        </aside>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */

function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-7">
      <legend className="mb-6 text-2xl font-semibold">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="tag">
        {label}
        {required && <span className="text-primary"> *</span>}
      </span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <>
      <dt className="tag pt-1">{k}</dt>
      <dd className="border-b border-base-300 pb-3">{v || "—"}</dd>
    </>
  );
}
