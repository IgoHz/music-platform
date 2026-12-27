---
id: client-current-pitfalls-missing-dto-fields
title: Missing DTO fields in multipart FormData construction
category: pitfalls
confidence: high
stability: high
tags: [formdata, dto, correctness]
dependencies: []
---
Rule: When building FormData from store state for server endpoints, ensure every field the server DTO expects is explicitly appended.
Rationale: Omitting a field silently drops it without type-check errors because FormData is untyped at runtime.
Applies to: Client-side form submission to server API endpoints
Constraints: Do not rely on implicit field inclusion in multipart FormData
