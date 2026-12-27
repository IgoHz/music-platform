---
id: client-current-pitfalls-transform-multipart-format
title: Server @Transform decorators expect specific multipart input formats
category: pitfalls
confidence: medium
stability: high
tags: [nestjs, transform, multipart]
dependencies: []
---
Rule: NestJS class-transformer @Transform on DTO fields receives the raw parsed body; for multipart/form-data, repeated field appends produce an array that the Transform must handle correctly.
Rationale: Understanding how Express/multer combines duplicate FormData keys into arrays prevents mismatches between client submission and server parsing.
Applies to: Server-side DTO validation with @Transform decorators receiving multipart input
Constraints: Do not assume single-value form fields when multiple appends may produce arrays
