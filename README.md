# Iridium website

Marketing site for [Iridium](https://codeberg.org/iridium-projects/iridium-framework), a compile-time Java framework.

## Setup

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | What it does               |
| ------------------- | -------------------------- |
| `npm run dev`       | Dev server                 |
| `npm run build`     | Production build           |
| `npm run start`     | Serve the production build |
| `npm run lint`      | ESLint                     |
| `npm run typecheck` | TypeScript, no emit        |
| `npm run format`    | Prettier                   |

## Stack

Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, TypeScript.
