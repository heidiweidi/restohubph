import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Rail, MobileBar } from "@/components/Rail";

export const metadata: Metadata = {
  title: "Restohub Trading Co. — tell us what you need",
  description:
    "One-stop non-perishable supply for restaurants, hotels, SMEs and retailers in the Philippines. Spices, condiments, dry goods, restaurant supplies and packaging — plus urgent commissary sourcing.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Poppins as a plain stylesheet link rather than next/font: the
            browser fetches it at runtime, so the build itself never needs
            network access. next/font tried to fetch Google's CDN during
            `next build`/`next dev` compile and failed behind a firewall/VPN —
            this has no build-time network dependency at all. Weights 400,
            500 and 600 are the only ones the design uses. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StoreProvider>
          <div className="flex min-h-dvh">
            <Rail />
            <div className="min-w-0 flex-1 pb-16 lg:pb-0">{children}</div>
          </div>
          <MobileBar />
        </StoreProvider>
      </body>
    </html>
  );
}
