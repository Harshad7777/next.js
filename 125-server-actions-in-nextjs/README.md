# Server Actions in Next.js

A Next.js App Router example demonstrating how to handle form submissions using **Server Actions** from a Client Component.

## Features

- Client-side form in `app/page.js` using `useRef` to reset inputs after submission
- Server Action (`submitAction`) in `actions/from.js` marked with `"use server"`
- Reads `name` and `add` from `FormData`, logs them on the server, and writes the submitted values to `harshad.txt` using `fs/promises`
- Styled with Tailwind CSS v4 and `next/font` (`Geist` & `Geist Mono`)

## Project Structure

```text
├── actions/
│   └── from.js        # Server Action (submitAction)
├── app/
│   ├── globals.css    # Tailwind CSS configuration
│   ├── layout.js      # Root layout and font setup
│   └── page.js        # Client Component form
├── next.config.ts     # Next.js configuration
└── package.json       # Scripts and dependencies
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser, enter a **Name** and **Address**, and click **Submit**.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
