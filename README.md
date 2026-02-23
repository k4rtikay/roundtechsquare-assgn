# Todo Dashboard — RoundTechSquare Assignment

A clean, responsive todo dashboard built with **Next.js (App Router)** and **TanStack Query**.

Fetches todos from [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos) with paginated browsing, toggle completion, and local todo creation.

## Tech Stack

- **Next.js 15** (App Router)
- **TanStack Query** for data fetching & caching
- **shadcn/ui** components
- **Tailwind CSS** for styling
- **TypeScript**

## Features

- Paginated API fetching (10 items/page) with `keepPreviousData` for smooth transitions
- Toggle todo completion status
- Add new todos locally
- Loading & error state handling
- Responsive layout (mobile → desktop)

## Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd roundtechsquare-assgn

# Install dependencies
pnpm install

# Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with TanStack provider
│   └── page.tsx            # Main dashboard page
├── components/
│   ├── providers/
│   │   └── tanstack-provider.tsx
│   ├── ui/                 # shadcn/ui components
│   └── website/
│       ├── todo-item.tsx       # Individual todo row
│       ├── todo-form.tsx       # Add todo input form
│       └── pagination-footer.tsx # Page navigation controls
├── hooks/
│   └── useTodos.ts         # TanStack Query hook
└── lib/
    ├── api.ts              # API fetch function & types
    └── utils.ts
```
