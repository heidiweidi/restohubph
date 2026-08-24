"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  browseReply,
  greeting,
  initialMemory,
  isBrowseCommand,
  respond,
  type AgentMemory,
  type AgentReply,
  type Chip,
} from "@/lib/agent";
import { ProductCard } from "./ProductCard";
import { CATEGORY_LABEL } from "@/lib/catalog";
import { useStore } from "@/lib/store";

type Message =
  | { id: number; role: "agent"; reply: AgentReply }
  | { id: number; role: "user"; text: string };

let seq = 0;
const nextId = () => ++seq;

export function Agent() {
  const [messages, setMessages] = useState<Message[]>([]);
  /* Conversation memory is a ref, not state: it is read inside an async
     callback and must never trigger a re-render on its own. */
  const memoryRef = useRef<AgentMemory>(initialMemory);
  const [thinking, setThinking] = useState(false);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { lineCount, ready } = useStore();

  /* opening line */
  useEffect(() => {
    setMessages([{ id: nextId(), role: "agent", reply: greeting() }]);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking]);

  const send = useCallback(
    (text: string) => {
      const value = text.trim();
      if (!value || thinking) return;

      const browse = isBrowseCommand(value);
      const shownText = browse
        ? `Show me everything in ${CATEGORY_LABEL[browse].toLowerCase()}`
        : value;

      setMessages((m) => [...m, { id: nextId(), role: "user", text: shownText }]);
      setDraft("");
      setThinking(true);

      /* A short beat so the exchange reads like a conversation rather
         than an instant lookup. Replace with a real await when this is
         wired to a model. */
      window.setTimeout(
        () => {
          let reply: AgentReply;
          if (browse) {
            reply = browseReply(browse);
          } else {
            const result = respond(value, memoryRef.current);
            memoryRef.current = result.memory;
            reply = result.reply;
          }
          setMessages((m) => [...m, { id: nextId(), role: "agent", reply }]);
          setThinking(false);
          inputRef.current?.focus();
        },
        420 + Math.random() * 280,
      );
    },
    [thinking],
  );

  return (
    <div className="flex h-dvh flex-col">
      {/* header ------------------------------------------------------ */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-base-300 bg-base-100 px-5 py-4 md:px-10 md:py-5">
        <div>
          <h1 className="text-lg font-semibold leading-tight">
            Restohub Trading Co.
          </h1>
          <p className="mt-0.5 flex items-center gap-2 text-sm text-base-content/60">
            <span className="inline-block h-2 w-2 rounded-full bg-success" />
            The desk is open
          </p>
        </div>
        {ready && lineCount > 0 && (
          <Link href="/request" className="btn btn-outline btn-sm">
            {lineCount} on the sheet
            <span className="badge badge-primary badge-sm">→</span>
          </Link>
        )}
      </header>

      {/* conversation ------------------------------------------------ */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5 md:px-10">
        <div className="mx-auto max-w-3xl py-8 md:py-12">
          {messages.map((m) =>
            m.role === "user" ? (
              <UserLine key={m.id} text={m.text} />
            ) : (
              <AgentLine key={m.id} reply={m.reply} onChip={send} />
            ),
          )}
          {thinking && <Thinking />}
          <div ref={endRef} />
        </div>
      </div>

      {/* composer ---------------------------------------------------- */}
      <div className="shrink-0 border-t border-base-300 bg-base-100 px-5 py-4 md:px-10 md:py-5">
        <form
          className="mx-auto flex max-w-3xl items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type it the way you would say it — “20L soy sauce and takeout bowls, need Friday”"
            aria-label="Tell the Restohub desk what you need"
            className="input input-lg flex-1 text-base"
            autoComplete="off"
          />
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={!draft.trim() || thinking}
          >
            Send
          </button>
        </form>
        <p className="mx-auto mt-3 max-w-3xl text-xs text-base-content/55">
          Non-perishable only · Quote-only pricing · Corporate accounts reviewed
          within one working day
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function UserLine({ text }: { text: string }) {
  return (
    <div className="rise mb-8 flex justify-end">
      <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-5 py-3 text-base leading-relaxed text-primary-content">
        {text}
      </p>
    </div>
  );
}

function AgentLine({
  reply,
  onChip,
}: {
  reply: AgentReply;
  onChip: (s: string) => void;
}) {
  return (
    <div className="rise mb-10">
      <p className="tag mb-3">Restohub desk</p>

      <div className="space-y-3 rounded-2xl rounded-tl-md bg-base-100 p-5 shadow-sm">
        {reply.say.map((line, i) => (
          <p
            key={i}
            className={`leading-relaxed ${
              i === 0
                ? "text-lg font-medium"
                : "text-base text-base-content/75"
            }`}
          >
            {line}
          </p>
        ))}
        {reply.meta && (
          <p className="border-t border-base-300 pt-3 text-xs text-base-content/55">
            {reply.meta}
          </p>
        )}
      </div>

      {reply.products && reply.products.length > 0 && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reply.products.map((p) => (
            <ProductCard key={p.sku} product={p} compact />
          ))}
        </div>
      )}

      {reply.link && (
        <div className="mt-4">
          <Link href={reply.link.href} className="btn btn-primary">
            {reply.link.label}
          </Link>
        </div>
      )}

      {reply.chips && reply.chips.length > 0 && (
        <div className="no-bar mt-4 flex flex-wrap gap-2">
          {reply.chips.map((c: Chip) => (
            <button
              key={c.label}
              type="button"
              onClick={() => onChip(c.send)}
              className="btn btn-outline btn-sm"
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Thinking() {
  return (
    <div className="mb-10">
      <p className="tag mb-3">Restohub desk</p>
      <p className="inline-flex items-center gap-2 rounded-2xl rounded-tl-md bg-base-100 px-5 py-4 text-base text-base-content/60 shadow-sm">
        <span className="loading loading-dots loading-sm text-primary" />
        checking the shelf
      </p>
    </div>
  );
}
