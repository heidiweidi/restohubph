"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Account, QuoteLine, QuoteRequest } from "./types";

/* ------------------------------------------------------------------ */
/*  Client-side store                                                  */
/*                                                                     */
/*  Mock persistence via localStorage so the flow is fully walkable     */
/*  without a backend. Swap `useState + effect` for server actions and  */
/*  a real session when the DB lands — the context surface stays.       */
/* ------------------------------------------------------------------ */

const KEY = "restohub.v1";

interface Persisted {
  account: Account | null;
  lines: QuoteLine[];
  urgency: "standard" | "urgent";
  requests: QuoteRequest[];
}

const EMPTY: Persisted = {
  account: null,
  lines: [],
  urgency: "standard",
  requests: [],
};

interface StoreValue extends Persisted {
  ready: boolean;
  lineCount: number;
  addLine: (sku: string, qty?: number) => void;
  setQty: (sku: string, qty: number) => void;
  setNote: (sku: string, note: string) => void;
  removeLine: (sku: string) => void;
  clearLines: () => void;
  setUrgency: (u: "standard" | "urgent") => void;
  submitRequest: (message?: string) => QuoteRequest;
  applyForAccount: (a: Omit<Account, "status" | "submittedAt" | "ref">) => Account;
  /** Demo affordance: flips a pending account to approved. */
  simulateApproval: () => void;
  resetAll: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function makeRef(prefix: string) {
  const n = Math.floor(Math.random() * 9000) + 1000;
  const y = new Date().getFullYear().toString().slice(2);
  return `${prefix}-${y}${n}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Persisted>(EMPTY);
  const [ready, setReady] = useState(false);

  /* hydrate after mount so server and client markup match */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setState({ ...EMPTY, ...(JSON.parse(raw) as Persisted) });
    } catch {
      /* corrupted or unavailable storage — start clean */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* quota or private mode — the session still works in memory */
    }
  }, [state, ready]);

  const addLine = useCallback((sku: string, qty = 1) => {
    setState((s) => {
      const existing = s.lines.find((l) => l.sku === sku);
      const lines = existing
        ? s.lines.map((l) => (l.sku === sku ? { ...l, qty: l.qty + qty } : l))
        : [...s.lines, { sku, qty }];
      return { ...s, lines };
    });
  }, []);

  const setQty = useCallback((sku: string, qty: number) => {
    setState((s) => ({
      ...s,
      lines: s.lines.map((l) => (l.sku === sku ? { ...l, qty: Math.max(1, qty) } : l)),
    }));
  }, []);

  const setNote = useCallback((sku: string, note: string) => {
    setState((s) => ({
      ...s,
      lines: s.lines.map((l) => (l.sku === sku ? { ...l, note } : l)),
    }));
  }, []);

  const removeLine = useCallback((sku: string) => {
    setState((s) => ({ ...s, lines: s.lines.filter((l) => l.sku !== sku) }));
  }, []);

  const clearLines = useCallback(() => {
    setState((s) => ({ ...s, lines: [] }));
  }, []);

  const setUrgency = useCallback((urgency: "standard" | "urgent") => {
    setState((s) => ({ ...s, urgency }));
  }, []);

  const submitRequest = useCallback(
    (message?: string) => {
      const req: QuoteRequest = {
        ref: makeRef("RFQ"),
        lines: state.lines,
        urgency: state.urgency,
        createdAt: new Date().toISOString(),
        status: "submitted",
        message,
      };
      setState((s) => ({
        ...s,
        lines: [],
        urgency: "standard",
        requests: [req, ...s.requests],
      }));
      return req;
    },
    [state.lines, state.urgency],
  );

  const applyForAccount = useCallback(
    (a: Omit<Account, "status" | "submittedAt" | "ref">) => {
      const account: Account = {
        ...a,
        status: "pending",
        submittedAt: new Date().toISOString(),
        ref: makeRef("ACC"),
      };
      setState((s) => ({ ...s, account }));
      return account;
    },
    [],
  );

  const simulateApproval = useCallback(() => {
    setState((s) =>
      s.account ? { ...s, account: { ...s.account, status: "approved" } } : s,
    );
  }, []);

  const resetAll = useCallback(() => setState(EMPTY), []);

  const value = useMemo<StoreValue>(
    () => ({
      ...state,
      ready,
      lineCount: state.lines.reduce((n, l) => n + l.qty, 0),
      addLine,
      setQty,
      setNote,
      removeLine,
      clearLines,
      setUrgency,
      submitRequest,
      applyForAccount,
      simulateApproval,
      resetAll,
    }),
    [
      state,
      ready,
      addLine,
      setQty,
      setNote,
      removeLine,
      clearLines,
      setUrgency,
      submitRequest,
      applyForAccount,
      simulateApproval,
      resetAll,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
