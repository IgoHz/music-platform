# AGENTS.md

## 1. Project Overview

This is a pnpm/Turborepo monorepo containing a Next.js 16 client and a NestJS 11 REST API. MongoDB/Mongoose provides persistence, and uploaded files are written to disk by the server.

- The client is at `apps/client/`.
- The server is at `apps/server/`.
- The repository currently has no authentication or authorization layer.
- Treat this as a prototype: do not assume production features such as upload quotas, CDN storage, file cleanup, auth, or database indexes.

## 2. Technology Stack

- Package manager: pnpm `10.28.2`; workspace packages are `apps/*`.
- Task orchestration: Turborepo 2.
- Client: Next.js 16 App Router, React 19, strict TypeScript.
- Client styling: Tailwind CSS 4, Radix/shadcn-style primitives, Phosphor icons.
- Client state/data: Zustand, TanStack React Query, React Hook Form, Zod.
- Client HTTP: server actions/functions backed by the native `fetch` wrapper in `apps/client/src/shared/api/api-wrapper.ts`. Do not assume Axios is configured; it is not a dependency.
- Server: NestJS 11, Mongoose 9, class-validator/class-transformer, Jest.
- Formatting: Prettier in both apps, with matching two-space/single-quote settings.
- Linting: Next ESLint configs in the client; typed ESLint configs in the server.

## 3. Repository Structure

- `apps/client/src/app/`: Next.js routes, layouts, and route metadata.
- `apps/client/src/entities/`: domain data/API models shared across features (currently `track` and `player`).
- `apps/client/src/features/`: user-facing track workflows (`track-creator`, `track-details`, `tracks`) and feature hooks.
- `apps/client/src/widgets/`: cross-feature UI compositions (currently `track-player`).
- `apps/client/src/shared/`: API wrapper, providers, primitives, hooks, utilities, and metadata.
- `apps/server/src/<domain>/`: NestJS module/controller/service/DTO/schema units.
- `apps/server/src/files/`: local filesystem upload handling.
- `apps/server/src/static/`: runtime uploads; generated data must not be committed or hand-edited.
- `docs/features/`: feature documentation when present. Keep dedicated docs authoritative; do not duplicate them into code instructions.

Use `@/` for client imports (`@/entities/...`, `@/features/...`, `@/shared/...`). Preserve public exports through each feature/entity `index.ts`.

## 4. Architecture and Design Principles

The client follows a lightweight feature-oriented layout, not a complete FSD or Clean Architecture. Preserve these boundaries:

- `app` composes route-level pages and layouts.
- `entities` owns domain types, API server functions, cache keys, and domain stores where appropriate.
- `features` owns workflows and feature-specific components/hooks.
- `widgets` composes reusable application-level UI.
- `shared` contains only genuinely reusable infrastructure and primitives.

On the server, preserve NestJS module boundaries:

- Controller: HTTP decorators, parameters, uploads, and forwarding to services.
- Service: Mongoose operations and application logic.
- DTO: transport shape and decorators.
- Schema: Mongoose document shape and relations.
- Module: dependency wiring and model registration.

Client API functions for mutations and server-side fetching live in entity `api/` modules and use `apiFetch`. Feature hooks invoke those functions. Prefer React Query mutations/queries for async client state and cache invalidation. The track detail route also uses parallel/intercepting routes: maintain the full page at `apps/client/src/app/tracks/(details)/details/[id]/page.tsx` and its modal counterpart under `@modal`.

Established exceptions/legacy areas:

- The top-level `README.md` describes Axios and older component paths that are not current; verify code instead.
- [apps/client/AGENTS.md](apps/client/AGENTS.md) contains an important Next.js version rule: read relevant docs under `node_modules/next/dist/docs/` before changing Next.js APIs.
- Server DTO declarations often do not use `class-validator` decorators. Preserve concrete validation behavior and do not silently broaden validation assumptions.
- Some existing server code uses `any` and disk uploads; do not copy these patterns unless a concrete local need requires it.

## 5. Coding Conventions

- Mandatory: client code is strict TypeScript; do not add `as any` or unrelated casts.
- Mandatory: follow existing semicolonless, two-space, 80-column Prettier style and single quotes.
- Mandatory: use `declare readonly`/`declare` for Nest DTO/schema fields where that pattern is already used.
- Use PascalCase for components/classes/types and camelCase for variables/functions.
- File names generally use kebab-case for directories and PascalCase or camelCase for source files to match their role; follow the nearest established pattern.
- Feature and entity exports must be explicit through local `index.ts` files.
- Reuse shared UI primitives from `apps/client/src/shared/components/ui/` and shadcn/Radix components before adding primitives.
- Prefer small components and hooks close to their feature. Keep route files responsible for composition, prefetching, and metadata.
- Use the `@/` alias for client cross-directory imports; keep server Nest imports consistent with existing `src/...` imports.
- Do not rename existing public functions, routes, DTO fields, cache keys, or store APIs unless the task explicitly requires it.

## 6. Application and Domain Patterns

- Track data is the main entity: list, detail, create, delete, listen count, and comments.
- `GET /tracks`, `GET /tracks/:id`, `POST /tracks`, `POST /tracks/listens/:id`, and `DELETE /tracks/:id` are track routes.
- Comments use `POST /comments`.
- Albums use `/albums` routes and attach track IDs through `PATCH /albums/:id/tracks`.
- Multipart fields are named `picture` and `audio` for tracks/albums. Reuse `FileFieldsInterceptor` and `Express.Multer.File[]` patterns.
- Files are stored as `picture/<uuid>.<ext>` or `audio/<uuid>.<ext>`; static URLs are built with `NEXT_PUBLIC_BACKEND_URL`.
- Mongoose relations use ObjectId refs and populated comments/tracks where needed.
- The server currently reads MongoDB from `mongodb://localhost:27017/music-platform`; preserve or deliberately change this only when requested.

## 7. State Management and Data Fetching

- Use TanStack React Query for server/cache state. Existing keys are factories in `apps/client/src/entities/track/model/cache-keys-factory.ts`.
- On server-rendered pages, prefetch with a new `QueryClient`, dehydrate it, and hydrate in `HydrationBoundary`.
- Revalidate Next server cache tags from mutations using `revalidateTag(..., 'max')`; preserve matching `trackCacheTags` keys.
- Use Zustand + `devtools` for local/global UI state. Use `persist` only for state that should survive reload (currently track-creator draft metadata and player volume).
- Preserve existing store action naming and selector modules; do not place server-fetching logic inside Zustand stores.
- Use React Hook Form plus Zod for forms. Schemas may remain local to the form unless reuse becomes demonstrably necessary.
- Mutation hooks should log a meaningful error and invalidate or optimistically update the correct query cache. Preserve the existing optimistic comment behavior when changing comments.

## 8. Styling and UI Guidelines

- Use Tailwind utility classes and global CSS variables in `apps/client/src/app/globals.css`.
- Reuse primitives under `apps/client/src/shared/components/ui/`; use `cn()` from `apps/client/src/shared/lib/utils.ts` for conditional class composition.
- Preserve theme tokens (`--background`, `--foreground`, `--primary`, etc.) and the light/dark CSS structure.
- Use `NextImage`/`ServerImage` for server-hosted images and `formatStaticResourcePath()` for backend static paths.
- Maintain accessible labels, form error elements, button types, dialog titles/descriptions, keyboard behavior, and visible focus.
- Radix/shadcn components and existing layouts take precedence over custom primitives.
- Do not add a new icon library or design system for a local UI change.

## 9. Testing Guidelines

No source test/spec files are currently present. Jest is configured only in the server package and the Jest root is `apps/server/src`.

- Add focused `.spec.ts` Jest tests when server behavior changes, especially services/controllers that currently lack coverage.
- Place server tests beside or under `apps/server/src/`; Jest `testRegex` is `.*\\.spec\\.ts$`.
- Do not claim test coverage for the client: it has no test script or Jest/Vitest setup.
- Use `pnpm --filter server test -- --runInBand <path>` for a targeted existing/new Jest test.
- For UI changes, at minimum run type-check, lint, format-check, and an applicable client build when dependencies are available.

## 10. Development Commands

Run dependency operations from the repository root:

- Install: `pnpm install`
- Develop all apps: `pnpm dev`
- Develop client: `pnpm --filter client dev`
- Develop server: `pnpm --filter server dev`
- Start client: `pnpm --filter client start`
- Start server: `pnpm --filter server start` or `pnpm --filter server start:dev`

Build and validate:

- Full build: `pnpm build`
- Full lint: `pnpm lint`
- Full type-check: `pnpm type-check`
- Full format write: `pnpm format`
- Full format check: `pnpm format-check`
- Turbo test task: `pnpm test`
- Server unit tests: `pnpm --filter server test`
- Server watch tests: `pnpm --filter server test:watch`
- Server coverage: `pnpm --filter server test:cov`
- Server e2e: `pnpm --filter server test:e2e`

Prerequisites: pnpm, Node.js (the repository has no pinned engine), and MongoDB available at `mongodb://localhost:27017/music-platform`. The client expects `NEXT_PUBLIC_BACKEND_URL=http://localhost:4000/`; server defaults are port `4000` and CORS origin `http://localhost:3000`.

## 11. Quality and Validation Requirements

- Mandatory before finishing: inspect `git diff` and remove unintended changes.
- Run the smallest relevant validation for a focused change:
  - Client: `pnpm --filter client lint`, `pnpm --filter client type-check`, `pnpm --filter client format-check`.
  - Server: `pnpm --filter server lint`, `pnpm --filter server type-check`, `pnpm --filter server format-check`, plus relevant Jest tests.
- For root changes or mixed client/server changes, run `pnpm build`, `pnpm lint`, `pnpm type-check`, and `pnpm format-check`.
- The pre-commit hook runs `pnpm build && pnpm lint && pnpm type-check && pnpm format-check`.
- Formatting must be performed by the package scripts or Prettier configs; do not hand-rewrite formatting in bulk.

No GitHub Actions or other CI workflow is currently present, so report the pre-commit-equivalent commands as the CI equivalent.

## 12. AI Agent Working Guidelines

Before implementation:

- Read the relevant route/page, feature/entity, server module, DTO/schema, and existing tests/configuration affected.
- Search for an existing abstraction or export before creating a helper.
- Check nested instructions such as `apps/client/AGENTS.md` and repository documentation.
- Clarify assumptions only when source evidence is insufficient and the choice would materially affect behavior.

During implementation:

- Make the smallest targeted change preserving public interfaces and behavior.
- Prefer existing hooks/components/modules over new dependencies or abstraction layers.
- Do not modify `pnpm-lock.yaml`, generated output, `.next/`, `dist/`, `node_modules/`, `static/` uploads, or `tsconfig.tsbuildinfo` unless the task explicitly requires it.
- Do not add speculative compatibility code, auth, storage migration, or cleanup behavior without a concrete requirement.
- Avoid unrelated cleanup, refactoring, dependency upgrades, or formatting outside touched files.
- For Next.js changes, first inspect the matching guide under `apps/client/node_modules/next/dist/docs/` (and heed deprecation notices).
- Keep client/server contracts synchronized: update models, API functions, DTOs, and server routes together when a payload or response changes.

After implementation:

- Review the complete diff, including generated or lockfile changes.
- Run relevant format, lint, type-check, test, and build commands.
- Report exact validation commands and any unavailable prerequisite or test gap.

## 13. Important Constraints and Known Exceptions

- The server hardcodes MongoDB and serves uploads from `__dirname/static`; moving these requires explicit implementation and environment configuration.
- The client API wrapper hardcodes `http://localhost:4000` while static assets use `NEXT_PUBLIC_BACKEND_URL`; these are separate concerns and must remain intentionally configured.
- Track deletion currently does not remove associated files.
- The server does not have a complete HTTP exception strategy or comprehensive validation yet.
- There is no authentication/authorization, and album/comment UI support is not complete in the client.
- The existing `apps/client/README.md` is the default Next.js scaffold and is not authoritative for project architecture.
- `.env` is ignored by git despite the tracked working copy in this environment; do not expose or add secrets.
