# MyUangGwe (Client) - Gemini Context

This project is the frontend client for **MyUangGwe**, a modern finance management application built with Svelte 5. It manages personal and business finances through multi-tenant organizations.

## Project Overview

- **Framework**: [Svelte 5](https://svelte.dev/) (using Runes: `$state`, `$props`, etc.) and [SvelteKit](https://kit.svelte.dev/).
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) with `shadcn-svelte` inspired UI components.
- **State Management**: [TanStack Query v6](https://tanstack.com/query/latest) for server state and Svelte Runes for local state.
- **Forms & Validation**: [TanStack Form](https://tanstack.com/form/latest) and [Zod](https://zod.dev/).
- **Authentication**: [Better Auth](https://www.better-auth.com/) (Client side).
- **API Communication**: Standard `fetch` API.
- **DTOs**: Class-based Data Transfer Objects for type-safe responses.
- **Icons**: [Lucide Svelte](https://lucide.dev/).

## Key Directories

- `src/lib/components/ui`: Atomic UI components (Buttons, Inputs, Dialogs, etc.).
- `src/lib/components/forms`: Feature-specific form components.
- `src/lib/components/layout`: Global layout components like Header and Sidebar.
- `src/lib/schemas.ts`: Centralized Zod schemas for data validation.
- `src/routes/(auth-only)`: Protected routes requiring authentication (Dashboard, Transactions, etc.).
- `src/routes/(auth)`: Authentication routes (Login, Register).
- `src/types`: TypeScript declarations and auto-generated imports.

## Development Workflow

### Commands

- `bun run dev`: Starts the Vite development server.
- `bun run build`: Builds the application for production (using `@sveltejs/adapter-vercel`).
- `bun run check`: Runs `svelte-check` for type and syntax validation.
- `bun run lint`: Runs Prettier and ESLint.
- `bun run test:e2e`: Executes Playwright end-to-end tests.

### Conventions

- **Svelte 5 Runes**: Always prefer Runes over the legacy Svelte 4 syntax. Use `$props()` for component inputs and `$state()` for reactive variables.
- **Auto-Imports**: The project uses `unplugin-auto-import` and `unplugin-svelte-components`. Many UI components and utilities are available globally without explicit imports. Check `vite.config.ts` for mappings.
- **Type Safety**: Use Zod schemas from `src/lib/schemas.ts` for all form validations and API interactions.
- **Styling**: Use the `cn()` utility from `$lib/utils` for merging Tailwind classes.
- **Data Fetching**: Use TanStack Query hooks for managing server-side data to benefit from caching and optimistic updates.

## Technical Details

- **Adapter**: Configured for Vercel deployment.
- **Auto-Imports**:
  - Components from `src/lib/components/ui` and `src/lib/components/utils` are auto-imported.
  - Composables from `src/lib/composables` and utilities from `src/lib/utils` are auto-imported.
- **Server Hooks**: `src/hooks.server.ts` handles session validation and route protection.
