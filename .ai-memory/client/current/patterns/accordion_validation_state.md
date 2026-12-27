---
id: client-current-patterns-accordion-validation-state
title: Accordion creation flows use section-based validation state
category: patterns
confidence: medium
stability: high
tags: [zustand, accordion, validation]
dependencies: []
---
Rule: Multi-step creation forms should track per-section validity status in a Zustand store, with the submit button disabled until all sections are valid. Each form section sets its own status to VALID on successful submission.
Rationale: Provides clear user feedback about which steps need completion and prevents incomplete submissions.
Applies to: Accordion-based multi-step creation flows
Constraints: Do not bypass per-section validation before enabling the submit button
