---
id: client-current-patterns-mirror-feature-structure
title: Mirror existing feature structure exactly when adding new features
category: patterns
confidence: high
stability: high
tags: [feature-development, structure, conventions]
dependencies: []
---
Rule: When introducing a new client feature that parallels an existing one, replicate the complete structural pattern: entity layer with domain types/API/cache keys, feature directory with components/hooks/index.ts, and route files under app/.
Rationale
Preserves module boundaries, ownership conventions, and dependency direction.
Applies to: Adding any new client feature that mirrors an existing feature structure
Constraints: Do not introduce new patterns or naming schemes without a concrete technical reason
