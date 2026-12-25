# 121 - Introduction to Next.js & File-Based Routing

## Key Notes

- **File-Based Routing**: Routes are automatically created based on the folder and file structure inside the `app/` directory.
- **Same as React**: Uses React components, JSX, and standard React patterns.
- **Real-World Use Case**: Ideal for building production-style apps and clones (e.g., Netflix).
- **Import Alias (`@/`)**: `@/` points to the root (outer) project folder, making imports cleaner regardless of file depth.

---

## Project Setup

### 1. Create the Next.js App

```powershell
npx create-next-app@latest
```

Selected options during setup:

| Option | Selection |
| --- | --- |
| Project name | `121-introduction-to-nextjs-and-file-based-routing` |
| Recommended defaults | No (customized) |
| TypeScript | No |
| Linter | ESLint |
| React Compiler | No |
| Tailwind CSS | Yes |
| `src/` directory | No |
| Cache Components | No |
| Customize import alias (`@/*`) | No (default `@/*`) |
| Include `AGENTS.md` | Yes |
| Agent feedback (`experimental.agentFeedback`) | Yes |

### 2. Open in VS Code & Start the Dev Server

```powershell
code -r 121-introduction-to-nextjs-and-file-based-routing
cd 121-introduction-to-nextjs-and-file-based-routing
npm run dev
```

### Available Scripts

- `npm run dev` — Starts the development server.
- `npm run build` — Builds the app for production.
- `npm start` — Runs the built app in production mode.
