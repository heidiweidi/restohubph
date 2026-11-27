import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Restohub Trading Co. — Your restaurant supplies warehouse",
  description:
    "One-stop non-perishable supply for restaurants, hotels, SMEs and retailers in the Philippines. Spices, condiments, dry goods, restaurant supplies and packaging.",
};

export const viewport: Viewport = {
  themeColor: "#064e3b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-emerald-950 text-stone-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}