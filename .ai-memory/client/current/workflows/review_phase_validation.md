---
id: client-current-workflows-review-phase-validation
title: Review phase catches correctness defects before final validation
category: workflows
confidence: high
stability: high
tags: [review, correctness]
dependencies: []
---
Rule: The review step should explicitly verify runtime behavior in addition to static checks; correctness issues like missing form fields may pass type-check, lint, format-check, and build but fail at runtime.
Rationale: Static validation cannot detect semantic omissions; human review of the implementation against requirements is essential.
Applies to: Code review phase before final completion
Constraints: Do not rely solely on automated checks for correctness verification
