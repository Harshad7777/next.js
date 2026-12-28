# Next.js Script, Link, Image & Metadata Demo

A Next.js App Router practice project demonstrating built-in Next.js components and per-page metadata.

## Key Concepts Covered

- **`next/link` (`Link` component)** — Enables client-side navigation between routes (`/`, `/about`, `/contact`) without a full page reload. Used in `components/Navbar.js` and `components/Footer.js`.
- **`metadata` export** — Page-level and layout-level `metadata` objects can be exported from any Server Component (`app/layout.js`, `app/contact/page.js`) to set page titles and descriptions.
- **`next/script` (`Script` component)** — Used to inject and load third-party or inline JavaScript cleanly in Next.js (inline scripts require an `id` attribute, e.g. `<Script id="contact-alert">` in `app/contact/page.js`).
- **`next/image` (`Image` component)** — Optimizes images automatically (lazy loading, resizing, modern formats). Remote image hostnames must be allowed under `images.remotePatterns` in `next.config.mjs` (e.g., `https://images.pexels.com` for `app/page.js`).

## Project Structure

- `app/layout.js` — Root layout with `Navbar`, `Footer`, and default `metadata`
- `app/page.js` — Home page demonstrating `next/image`
- `app/about/page.js` — About page
- `app/contact/page.js` — Contact page demonstrating `next/script` and page-specific `metadata`
- `components/Navbar.js` & `components/Footer.js` — Shared navigation using `next/link`
- `next.config.mjs` — Next.js configuration with `images.remotePatterns`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
