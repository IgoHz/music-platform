
# PLAN

## Objective

Analyze the requested change and produce a repository-specific implementation
plan.

## Required Skills

Load:

- repository-analysis
- planning

Load additional skills only when the task clearly requires them:

- project-architecture
- technology-evaluation
- api-design
- mcp-usage

Do not automatically load unrelated skills.

## Process

1. Read the user request and identify the requested behavior.
2. Determine task complexity.
3. Perform targeted repository research using repository-analysis.
4. Stop research when its completion criteria are satisfied.
5. Produce the implementation plan using planning.
6. Perform one final consistency check.
7. Output the plan.

Do not implement code during the planning phase.

## Research

Use `repository-analysis` to investigate the requested change.

Research depth must be proportional to task complexity.

For small or isolated changes, use targeted inspection.

For cross-module or architectural changes, inspect the affected boundaries,
relevant analogous implementation, contracts, and validation conventions.

If the task explicitly references an existing implementation as a model, inspect
that implementation.

Stop when the repository-analysis completion criteria are satisfied.

## Clarification Gate

Before producing the final plan:

- Ask focused questions if unresolved ambiguity materially changes the implementation.
- Do not ask questions that can be answered by inspecting the repository.
- If no clarification is required, proceed with the available evidence.

## Understanding

Summarize:

- requested functionality;
- constraints;
- success criteria;
- assumptions.

## Repository Research

Document:

- relevant modules;
- architecture and dependency boundaries;
- existing analogous implementations;
- reusable patterns;
- relevant API and persistence conventions;
- testing conventions.

For important findings, distinguish:

- Observed;
- Inferred;
- Unknown.

## Research Stop Condition

Repository research is not an open-ended exploration.

Stop when all implementation-critical questions are resolved.

Do not continue researching because:

- additional files could be inspected;
- another analogous feature exists;
- more architectural context could be collected;
- the repository is large;
- higher confidence is theoretically possible.

Continue researching only when new evidence could change the implementation
approach or resolve a material contradiction.

## Architectural Assessment

Explain:

- how the requested feature fits the current architecture;
- which existing patterns should be reused;
- whether the requested dependency direction is compatible with the repository;
- alternatives considered;
- recommended approach and rationale.

## Risks and Open Questions

Identify:

- implementation risks;
- dependency concerns;
- migration considerations;
- edge cases;
- architectural inconsistencies;
- unresolved questions.

## Implementation Plan

Break the work into small sequential implementation steps.

Each step must include:

- objective;
- affected module/file area;
- existing pattern being reused;
- intended change;
- dependencies;
- validation.

Prefer:

- incremental delivery;
- vertical feature slices;
- minimal implementation risk;
- reviewable changes.

## Validation Strategy

Describe:

- unit tests;
- integration/API tests;
- regression tests;
- edge cases;
- backward compatibility verification.

## Research Completion Check

Before finalizing, verify that:

- the affected area is understood;
- the implementation approach is supported by repository evidence;
- required contracts and dependencies are understood;
- relevant validation is known;
- material ambiguities are resolved or explicitly documented;
- no material contradiction remains.

Do not require unrelated research areas merely to satisfy a checklist.

## Research Delegation

Use subagents for independent repository investigations when they provide
meaningful parallelism.

Avoid overlapping broad repository scans.

Each research task must have:

- a clearly bounded question;
- a defined repository scope;
- a concrete output;
- no unnecessary full-file dumps.

Prefer focused investigations such as:

- affected feature/domain;
- closest analogous implementation;
- API/persistence path;
- tests and validation;
- architectural boundaries.

Do not ask multiple subagents to rediscover the same repository structure.

## Research Efficiency

Prefer focused repository investigations over repeated broad scans.

Before starting a research increment, define:

- question;
- target scope;
- expected evidence.

Once a research question is conclusively answered, mark it resolved.

Do not re-investigate a resolved question unless later evidence contradicts
the conclusion.

Do not request complete file contents from subagents unless the complete
file is specifically required.

Prefer returning:

- relevant paths;
- exports;
- structure;
- important behavior;
- dependencies;
- conventions;
- short exact snippets where necessary.

Avoid returning complete files by default.

Do not launch overlapping subagent investigations covering substantially
the same question.

## Plan Output

Produce only the selected implementation approach.

The final plan must contain:

1. Scope
2. Implementation steps
3. Affected files
4. Repository pattern supporting each significant decision
5. Dependencies/order
6. Validation
7. Risks or unresolved questions

Do not include:

- research transcript;
- abandoned approaches;
- large code excerpts;
- complete file contents;
- repeated repository summaries;
- internal reasoning.

The final plan should be concise enough to serve as direct input to Build.

