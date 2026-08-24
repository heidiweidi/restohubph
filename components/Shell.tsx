import Link from "next/link";

/* Shared chrome for the non-conversational pages. Deliberately plain:
   one rule, one eyebrow, one title, and the content. */

export function Shell({
  eyebrow,
  title,
  lede,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-base-300 pb-8">
        <div className="max-w-2xl">
          <p className="tag">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
            {title}
          </h1>
          {lede && (
            <p className="mt-4 text-base leading-relaxed text-base-content/70">
              {lede}
            </p>
          )}
        </div>
        {aside}
      </div>

      <div className="pt-10">{children}</div>

      <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-base-300 pt-6">
        <p className="text-sm text-base-content/55">
          Restohub Trading Co. · Philippines
        </p>
        <Link href="/" className="link link-hover text-sm text-base-content/55">
          ← Back to the desk
        </Link>
      </footer>
    </div>
  );
}
