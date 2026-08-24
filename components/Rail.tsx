"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";

/* ------------------------------------------------------------------ */
/*  Sidebar navigation. The landing page is still conversation-first — */
/*  this is for people who already know where they are going.          */
/* ------------------------------------------------------------------ */

const LINKS = [
  { href: "/", label: "Desk" },
  { href: "/catalog", label: "Catalog" },
  { href: "/request", label: "Request sheet" },
  { href: "/onboarding", label: "Apply" },
  { href: "/portal", label: "Portal" },
];

function statusLabel(status: string | undefined) {
  if (status === "approved") return { text: "Approved", cls: "badge-success" };
  if (status === "pending") return { text: "Pending review", cls: "badge-warning" };
  return { text: "Guest", cls: "badge-ghost" };
}

export function Rail() {
  const pathname = usePathname();
  const { lineCount, account, ready } = useStore();
  const status = statusLabel(ready ? account?.status : undefined);

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col justify-between border-r border-base-300 bg-base-100 p-4 lg:flex"
    >
      <div>
        <Link
          href="/"
          className="mb-6 flex items-center gap-3 px-2"
          title="Restohub Trading Co."
        >
          <Image
            src="/logo.png"
            alt="Restohub"
            width={40}
            height={40}
            className="rounded-full ring-1 ring-base-300"
            priority
          />
          <span className="text-base font-semibold leading-tight">
            Restohub
          </span>
        </Link>

        <ul className="menu w-full gap-1 p-0">
          {LINKS.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between text-sm font-medium ${
                    active ? "menu-active" : ""
                  }`}
                >
                  {l.label}
                  {l.href === "/request" && ready && lineCount > 0 && (
                    <span className="badge badge-primary badge-sm">
                      {lineCount > 99 ? "99+" : lineCount}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-base-300 px-2 pt-4">
        <p className="text-xs text-base-content/55">Account status</p>
        <span className={`badge ${status.cls} badge-sm mt-2`}>
          {status.text}
        </span>
      </div>
    </nav>
  );
}

export function MobileBar() {
  const pathname = usePathname();
  const { lineCount, ready } = useStore();

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 flex items-stretch border-t border-base-300 bg-base-100 lg:hidden"
    >
      {LINKS.map((l) => {
        const active =
          l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex-1 py-3 text-center text-xs font-medium ${
              active ? "text-primary" : "text-base-content/60"
            }`}
          >
            {l.href === "/request" ? "Sheet" : l.label}
            {l.href === "/request" && ready && lineCount > 0 && (
              <span className="absolute right-3 top-1.5 h-2 w-2 rounded-full bg-primary" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
