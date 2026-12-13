# Task: client-albums-feature

## Objective

Implement a new `albums` page in the client that behaves similarly to the existing `tracks` page, following current app architecture, routing conventions, and UI patterns. Connect it to the existing albums routes in the sibling `server` project.

## Required Functionality

1. Albums listing page at `/albums` with title, search UI, Create button.
2. Album search/filtering comparable to tracks search experience.
3. Album creation flow accessible from the albums page; accordion differs from track creator; allows choosing existing tracks during creation so they attach to the new album.
4. Album details support: open an album from list in modal or dedicated page; clear way back to list.
5. Reuse client patterns for data fetching, hydration, feature organization.
6. Connect to server albums endpoints as source of truth.

## Constraints

- Preserve Next.js app structure and route conventions.
- Preserve UI component library and styling patterns.
- Preserve API wrapper and TanStack Query usage.
- Preserve current tracks page behavior.
- Additive changes; mirror tracks feature structure; minimal duplication.

## Repository Findings (verified)

**Observed:**
- Server `apps/server/src/albums/` has complete NestJS module: controller, service, schema, DTOs. Endpoints: `GET /albums` (count/offset/query), `GET /albums/:id`, `POST /albums` (multipart picture), `PATCH /albums/:id/tracks` (attach tracks), `DELETE /albums/:id`.
- Client has NO existing `entities/albums/` layer.
- Tracks feature is closest analog: `apps/client/src/features/tracks/` with components (`tracks.tsx`, `track-list.tsx`, `track-search.tsx`) and hooks (`useTracksQuery.ts`).
- Entity layer pattern: `apps/client/src/entities/track/api/tracks-api.ts` (server actions using `apiFetch`), model files, cache keys factory.
- Route conventions: `/tracks` -> `app/tracks/page.tsx`; create at `/tracks/create`; details as page + modal under nested `(details)` group with `@modal`.
- Page pattern uses `dehydrate`/`HydrationBoundary`/QueryClient prefetch; list reads search params via `useSearchParams` and debounced `TrackSearch`.

## Implementation Steps

### Step 1 — Create the albums entity layer
Files: `apps/client/src/entities/albums/model/album.ts`, `model/albums-data.ts`, `model/cache-keys-factory.ts`, `api/albums-api.ts`, `index.ts`.
Pattern: Mirror `entities/track` exactly.
Change:
- `album.ts`: interface `{ _id, name, artist, coverImage, releaseDate, tracks }`
- `albums-data.ts`: `{ albums, pages, currentPage }`
- `cache-keys-factory.ts`: `albumCacheKeys.all() => ['albums']`, `detail(id)`; tags mirror.
- `albums-api.ts`: server actions `getAlbums({query, offset})`, `getAlbumById(id)`, `createAlbum(formData)` using `apiFetch` with revalidate tags.

### Step 2 — Create the albums listing feature
Files: `apps/client/src/features/albums/components/albums.tsx`, `components/albums/album-list.tsx`, `components/albums/album-search.tsx`, `hooks/useAlbumsQuery.ts`, `index.ts`.
Pattern: Mirror `features/tracks`.
Change: page prefetches `getAlbums`; list reads search params and renders album items + pagination.

### Step 3 — Create the album details feature
Files: `apps/client/src/features/album-details/components/album-details.tsx`, `hooks/useAlbumByIdQuery.ts`, `index.ts`; routes `app/albums/(details)/details/[id]/page.tsx` and `@modal/(.)details/[id]/page.tsx`.
Pattern: Mirror `features/track-details` + tracks detail route group.
Change: details component shows album name, artist, cover image, release date, attached tracks. Page variant has "Back to Albums" button; modal variant wraps in ModalWrapper with backUrl `/albums`.

### Step 4 — Create the album creation feature
Files: `apps/client/src/features/album-creator/` (components accordion + sections, model store/selectors, hooks useCreateAlbumMutation), route `app/albums/create/page.tsx`.
Pattern: Mirror `features/track-creator` but adapt for albums.
Change: sections — Base data (name, artist, releaseDate), Picture upload, Track selection (choose existing tracks). On create POST formData with name/artist/releaseDate/picture and trackIds; server attaches tracks. After success redirect to `/albums`.

### Step 5 — Wire routes
Files: `app/albums/page.tsx`, `app/albums/create/page.tsx`, nested `(details)` group routes.
Pattern: Mirror `app/tracks/*` route files with metadata via `buildPageMetadata`.

## Validation

- `pnpm --filter client type-check`
- `pnpm --filter client lint`
- `pnpm --filter client format-check`
- `pnpm --filter client build`
