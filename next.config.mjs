/**
 * Next.js config — set up for static export so the site can be deployed
 * to GitHub Pages (or any static host).
 *
 * `basePath` and `assetPrefix` are picked up from NEXT_PUBLIC_BASE_PATH at
 * build time. The GitHub Actions workflow sets this to "/<repo-name>" so
 * the same code works both locally (no prefix) and on GitHub Pages
 * (served at https://<user>.github.io/<repo-name>/).
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  // GitHub Pages serves URLs as folders (foo/index.html), so add the slash.
  trailingSlash: true,
  // We don't use next/image, but the optimizer is unavailable in static export.
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  // Make the basePath available to client-side code if we ever need it.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
