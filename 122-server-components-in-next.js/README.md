# 122 - Server Components in Next.js

## Key Notes

- **Server Components by Default**: In the Next.js App Router, all components are React Server Components (RSC) by default. They run only on the server and are never bundled into client-side JavaScript.
- **Server-Only Capabilities**: Server Components can directly use Node.js APIs (like `fs/promises` in `app/page.js` to read `.gitignore`), access databases, and keep sensitive logic/keys off the client. `console.log()` in a Server Component prints in the **terminal**, not the browser console.
- **Client Components (`"use client"`)**: Add `"use client";` at the top of a file (as in `components/Navbar.js`) when you need browser interactivity, event handlers (`onClick`), or React hooks (`useState`, `useEffect`).
- **Composing Server & Client Components**: You can import and render a Client Component inside a Server Component (`<Navbar />` inside `app/page.js`).

---

## Project Structure

- `app/page.js` — Server Component that reads `.gitignore` with `fs/promises`, logs on the server, and renders `<Navbar />`.
- `components/Navbar.js` — Client Component marked with `"use client";`.
- `data.json` — Sample JSON data file in the project root.

---

## Getting Started

### 1. Open in VS Code & Start the Dev Server

```powershell
cd 122-server-components-in-next.js
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

### Available Scripts

- `npm run dev` — Starts the development server (`next dev`).
- `npm run build` — Builds the app for production (`next build`).
- `npm start` — Runs the built app in production mode (`next start`).
- `npm run lint` — Runs ESLint (`eslint`).
