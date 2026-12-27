---
id: server-current-workflows-phased-feature-migration-cadence
title: Phased Feature Migration Cadence
category: workflows
confidence: high
stability: high
tags: [development, refactoring, workflow, migration]
dependencies: []
---
Rule
Large-scale functional migration must follow a strict, multi-stage workflow: Plan $\to$ Extract Contracts (DTOs/Schemas) $\to$ Isolate Business Logic $\to$ Refactor Calling Service $\to$ Refactor Calling Controller $\to$ Update Module Wiring $\to$ Validate Wiring $\to$ Merge.
Rationale
Provides a systematic, risk-mitigating approach for large-scale architectural changes and isolates risk at each stage to support incremental verification and rollback.
Applies to
All non-trivial, domain-level architectural refactoring.
Constraints
Each phase must be formally validated before proceeding to the next. The entire sequence must be validated before changes are considered complete or merged.
