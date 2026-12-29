# Creating APIs in Next.js

A Next.js App Router project demonstrating how to create a backend API Route Handler and call it from a Client Component.

## What Was Built

- **API Route (`app/api/add/route.js`)**
  - Implements a `POST` handler using `NextResponse` from `next/server`.
  - Reads the incoming JSON request body (`await request.json()`), logs it on the server, and responds with `{ success: true, data }`.
- **Client Component (`app/page.js`)**
  - Marked with `"use client"` and renders a `"Click me"` button.
  - On click, sends a `POST` request to `/api/add` with `Content-Type: application/json` and payload `{ name: "Harshad", age: 30 }`, then logs the JSON response to the browser console.
- **Root Layout (`app/layout.js`)**
  - Loads `Geist` and `Geist_Mono` fonts via `next/font/google` and imports `app/globals.css`.

## Project Structure

```text
app/
├── api/
│   └── add/
│       └── route.js   # POST /api/add Route Handler
├── globals.css        # Global Tailwind CSS styles
├── layout.js          # Root layout & font configuration
└── page.js            # Home page with button calling /api/add
```

## Getting Started

1. Run the development server:

```bash
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000) in your browser.
3. Click **Click me** and check the browser console and terminal output to see the `POST /api/add` request and `{ success: true, data }` response.

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
