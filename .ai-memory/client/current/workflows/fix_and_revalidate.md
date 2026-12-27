---
id: client-current-workflows-fix-and-revalidate
title: Fix mode applies smallest correct change then re-validates all checks
category: workflows
confidence: high
stability: high
tags: [fix, validation]
dependencies: []
---
Rule: When a correctness defect is found during review, apply the minimal fix without refactoring, then re-run the full validation suite.
Rationale: Prevents introducing new issues while fixing existing ones and ensures the final state is fully validated.
Applies to: Correctness defects identified during code review
Constraints: Do not perform unrelated refactoring during a fix
