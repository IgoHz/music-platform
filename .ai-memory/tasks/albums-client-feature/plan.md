# Task Plan: Client Albums Feature

## Objective
Implement a new `albums` client feature mirroring the existing tracks feature structure, connecting to the already-implemented server albums endpoints.

## Source of Truth (verified by research)
- Server `apps/server/src/albums/` has full AlbumsModule with controller/service/schema/DTOs:
  - GET /albums?count&offset&query -> { albums, pages, currentPage }
  - GET /albums/:id -> album populated with tracks
  - POST /albums (multipart picture) -> create album + attach trackIds
  - PATCH /albums/:id/tracks -> attach tracks
  - DELETE /albums/:id
- Client has NO albums entity/feature. Tracks feature is the model to mirror.
- Conventions verified from: features/tracks, entities/track, app routing (tracks/page.tsx, tracks/create/page.tsx, tracks/(details)/details/[id]/page.tsx, tracks/(details)/@modal/(.)details/[id]/page.tsx), track-creator accordion store pattern.

## Files to Create (all additive; no existing files modified)

### Entity
1. apps/client/src/entities/album/index.ts
2. apps/client/src/entities/album/api/albums-api.ts
3. apps/client/src/entities/album/model/album.ts
4. apps/client/src/entities/album/model/albums-data.ts
5. apps/client/src/entities/album/model/cache-keys-factory.ts

### Albums Listing Feature
6. apps/client/src/features/albums/index.ts
7. apps/client/src/features/albums/hooks/useAlbumsQuery.ts
8. apps/client/src/features/albums/components/albums.tsx
9. apps/client/src/features/albums/components/albums/album-list.tsx
10. apps/client/src/features/albums/components/albums/album-search.tsx
11. apps/client/src/features/albums/components/albums/album-list/album-list-item.tsx
12. apps/client/src/features/albums/components/albums/album-list/albums-pagination.tsx

### Album Details Feature
13. apps/client/src/features/album-details/index.ts
14. apps/client/src/features/album-details/hooks/useAlbumByIdQuery.ts
15. apps/client/src/features/album-details/components/album-details.tsx
16. apps/client/src/features/album-details/components/album-details/main-details.tsx

### Album Creation Feature
17. apps/client/src/features/album-creator/index.ts
18. apps/client/src/features/album-creator/model/album-creator-store.ts
19. apps/client/src/features/album-creator/model/accordion-sections-store.ts
20. apps/client/src/features/album-creator/hooks/useCreateAlbumMutation.ts
21. apps/client/src/features/album-creator/components/album-creator.tsx
22. apps/client/src/features/album-creator/components/album-creator/base-data-form.tsx
23. apps/client/src/features/album-creator/components/album-creator/picture-upload-form.tsx
24. apps/client/src/features/album-creator/components/album-creator/track-selector-form.tsx
25. apps/client/src/features/album-creator/components/album-creator/controls.tsx

### Routing
26. apps/client/src/app/albums/page.tsx
27. apps/client/src/app/albums/create/page.tsx
28. apps/client/src/app/albums/(details)/details/[id]/page.tsx
29. apps/client/src/app/albums/(details)/@modal/(.)details/[id]/page.tsx

## Implementation Steps (ordered)
1. Entity: album model, albums-data, cache-keys-factory
2. Entity API: albums-api.ts + index.ts exports
3. Albums listing feature: useAlbumsQuery, albums page component, album-list, album-search, list item, pagination
4. Album details feature: useAlbumByIdQuery, album-details (page+modal), main-details
5. Album creation feature: store, accordion-sections-store, mutation hook, creator components (base-data, picture, track-selector, controls)
6. Routing pages for /albums, /albums/create, details page + modal
7. Validation: type-check, lint, format-check, build

## Verification Strategy
- pnpm --filter client type-check
- pnpm --filter client lint
- pnpm --filter client format-check
- pnpm build (root)
- git diff review for unintended changes
