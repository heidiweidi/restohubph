import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* Subtle background pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(5,_150,_105,_0.15)_0%,_transparent_70%)]" />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-5xl flex-col px-6 py-8 md:px-12">
        {/* ── Header ── */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Restohub"
              width={44}
              height={44}
              className="drop-shadow-[0_0_12px_rgba(5,150,105,0.3)]"
            />
            <span className="text-lg font-semibold tracking-tight text-emerald-400">
              Restohub
            </span>
          </div>
          <nav className="hidden gap-8 text-sm font-medium text-stone-400 md:flex">
            <a href="#about" className="transition-colors hover:text-emerald-400">
              About
            </a>
            <a href="#contact" className="transition-colors hover:text-emerald-400">
              Contact
            </a>
          </nav>
        </header>

        {/* ── Hero ── */}
        <main className="mt-auto flex flex-1 flex-col items-center justify-center pb-16 pt-12 text-center md:pb-24">
          <div className="mb-8 md:mb-10">
            <Image
              src="/logo.png"
              alt="Restohub"
              width={120}
              height={120}
              className="drop-shadow-[0_0_24px_rgba(5,150,105,0.25)] md:hidden"
            />
            <Image
              src="/logo.png"
              alt="Restohub"
              width={160}
              height={160}
              className="hidden drop-shadow-[0_0_32px_rgba(5,150,105,0.25)] md:block"
            />
          </div>

          <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-5xl md:leading-[1.1]">
            Your restaurant supplies
            <br />
            <span className="text-emerald-400">warehouse</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-400 md:text-lg">
            One-stop non-perishable supply for restaurants, hotels, SMEs and
            retailers across the Philippines.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="mailto:restohubph@gmail.com"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-emerald-600 px-7 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition-all hover:bg-emerald-500 active:scale-[0.97]"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              Email us
            </a>
            <a
              href="https://www.facebook.com/restohubph"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-stone-700 px-7 text-sm font-medium text-stone-300 transition-all hover:border-emerald-700 hover:text-emerald-400 active:scale-[0.97]"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
              Facebook
            </a>
          </div>
        </main>

        {/* ── About ── */}
        <section id="about" className="scroll-mt-16 border-t border-emerald-900/50 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
              About
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
              Serving the Philippine food industry
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-400 md:text-lg">
              Restohub Trading Co. is a trusted supplier of spices, condiments,
              dry goods, restaurant equipment, and packaging materials. We serve
              restaurants, cafes, hotels, commissaries, and retailers — from
              Metro Manila to the provinces.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                { label: "Products", value: "1,000+" },
                { label: "Years serving", value: "Since 2023" },
                { label: "Service area", value: "PH Nationwide" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-emerald-900/40 bg-emerald-900/20 px-4 py-6 backdrop-blur-sm"
                >
                  <p className="text-2xl font-bold text-emerald-400">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-stone-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section
          id="contact"
          className="scroll-mt-16 border-t border-emerald-900/50 py-16 md:py-20"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
              Contact
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
              Get in touch
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-400">
              Have questions about products, bulk orders, or delivery? Reach out
              and we&apos;ll get back to you.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {/* Location */}
              <div className="rounded-xl border border-emerald-900/40 bg-emerald-900/20 px-6 py-7 text-left backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-800/50">
                  <svg
                    className="h-5 w-5 text-emerald-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 font-semibold">Location</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">
                  345 Aguirre Avenue, Unit D RLV Building
                  <br />
                  BF Homes, Parañaque City 1720
                  <br />
                  Metro Manila, Philippines
                </p>
              </div>

              {/* Email */}
              <div className="rounded-xl border border-emerald-900/40 bg-emerald-900/20 px-6 py-7 text-left backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-800/50">
                  <svg
                    className="h-5 w-5 text-emerald-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 font-semibold">Email</h3>
                <a
                  href="mailto:restohubph@gmail.com"
                  className="mt-2 block text-sm text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  restohubph@gmail.com
                </a>
              </div>

              {/* Social */}
              <div className="rounded-xl border border-emerald-900/40 bg-emerald-900/20 px-6 py-7 text-left backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-800/50">
                  <svg
                    className="h-5 w-5 text-emerald-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </div>
                <h3 className="mt-4 font-semibold">Follow us</h3>
                <div className="mt-2 flex gap-4">
                  <a
                    href="https://www.facebook.com/restohubph"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/restohubph"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-emerald-900/50 py-8 text-center text-sm text-stone-600">
          <p>&copy; {new Date().getFullYear()} Restohub Trading Co. — Philippines</p>
        </footer>
      </div>
    </div>
  );
}