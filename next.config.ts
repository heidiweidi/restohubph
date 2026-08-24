import type { NextConfig } from "next";

/* Static export: the whole site is client-rendered (React state + a
   localStorage-backed store, no API routes, no server actions, no cookies
   or dynamic rendering) so it needs no Node server at runtime. `output:
   "export"` makes `next build` emit plain HTML/CSS/JS into `out/`, which is
   exactly what Cloudflare Pages serves. `images.unoptimized` is required in
   export mode — there is no server present to run Next's image optimizer,
   so next/image falls back to serving the source file as-is. */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
