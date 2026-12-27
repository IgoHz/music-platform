---
id: client-current-patterns-parallel-intercepting-routes
title: Parallel intercepting routes for page + modal views
category: patterns
confidence: high
stability: high
tags: [nextjs, routing, modal, app-router]
dependencies: []
---
Rule: When a resource needs both a full page and a modal overlay, implement the canonical page route plus a parallel intercepting route in a dedicated slot layout so the same data-aware component renders in both contexts with consistent back navigation.
Rationale: Preserves deep-linkable URLs and usable page navigation while enabling richer overlay experiences without duplicating the underlying data flow.
Applies to: Any Next.js App Router feature that must support both a standard page and a modal presentation for the same route
Constraints: Do not split modal behavior into a separate feature implementation unless the UX intentionally differs. Keep the modal and page paths aligned through shared components and consistent back navigation.
