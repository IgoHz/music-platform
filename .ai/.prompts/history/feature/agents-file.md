# Task: Analyze the Repository and Generate AGENTS.md

Act as a Senior Software Architect and AI Coding Agent Configuration Specialist.

Your task is to thoroughly investigate the current repository and create a high-quality `AGENTS.md` file that provides AI coding agents (particularly GitHub Copilot) with accurate, actionable, and concise instructions for working within this project.

The document must reflect the **actual current state of the repository**, not an assumed or idealized architecture.

## 1. Repository Investigation

Before writing anything, inspect the repository systematically.

Investigate the following areas:

- Project structure and directory organization.
- Package manager, runtime, framework, and build tooling.
- `package.json` scripts and dependency configuration.
- TypeScript configuration and compiler constraints.
- Application architecture and architectural boundaries.
- Existing coding conventions and naming patterns.
- Component organization and composition patterns.
- State management and data-fetching approaches.
- API integration, backend communication, and error handling.
- Styling conventions, design system, and UI component libraries.
- Form handling and validation patterns.
- Testing frameworks, test organization, and testing conventions.
- Linting, formatting, type-checking, and quality gates.
- Build, deployment, CI/CD, and environment configuration.
- Existing documentation and project-specific instructions.
- Existing AI agent configuration files, including AGENTS.md, CLAUDE.md, .github/copilot-instructions.md, and relevant instruction files.

Use actual source files and configuration as evidence. Do not infer conventions solely from directory names.

## 2. Architecture Analysis

Identify and document:

- The actual architectural pattern used by the project.
- Main application layers and their responsibilities.
- Module boundaries and dependency direction.
- Shared code and reusable abstractions.
- Data flow between UI, application logic, and backend.
- Architectural exceptions and legacy areas.
- Existing patterns that should be preserved.
- Areas where architectural consistency is particularly important.

Distinguish between established conventions and isolated implementation choices.

Do not impose architectural patterns that the repository does not currently follow.

For example, do not introduce Feature-Sliced Design rules, Clean Architecture, repository patterns, or other architectural requirements unless they are demonstrably present or explicitly documented.

## 3. Development Workflow Analysis

Determine the actual commands and workflows used for:

- Installing dependencies.
- Starting development servers.
- Building the application.
- Running tests.
- Running tests in watch mode.
- Running linting and formatting.
- Type-checking.
- Running CI-equivalent validation.

Extract commands from existing configuration files. Never invent scripts or commands.

Identify any important prerequisites, environment requirements, or execution constraints.

## 4. Coding Standards and Best Practices

Document actionable project-specific rules covering:

- TypeScript usage and type safety.
- Component design and responsibilities.
- Hooks and state management.
- Async operations and side effects.
- API communication and data contracts.
- Error handling.
- Naming conventions.
- File and folder organization.
- Styling and responsive design.
- Accessibility.
- Testing expectations.
- Performance considerations.
- Dependency management.

Prioritize existing repository conventions over generic recommendations.

Avoid vague instructions such as "write clean code" or "follow best practices". Every instruction should be sufficiently specific to influence implementation decisions.

## 5. AI Agent Operating Instructions

Include explicit guidance for how AI coding agents should operate within this repository.

### Before implementation
- Inspect relevant source files and their dependencies before proposing changes.
- Identify existing abstractions and reuse them where appropriate.
- Understand the affected architectural boundaries.
- Check existing tests and implementation patterns.
- Clarify assumptions when repository evidence is insufficient.

### During implementation
- Prefer minimal, targeted changes over broad refactoring.
- Preserve existing public interfaces and behavior unless explicitly requested otherwise.
- Avoid unnecessary dependencies and abstractions.
- Follow established naming, formatting, and organizational conventions.
- Do not duplicate existing functionality.
- Avoid unrelated cleanup or opportunistic refactoring.
- Do not modify generated files, lockfiles, or configuration unnecessarily.
- Never introduce speculative compatibility layers or defensive code without a concrete requirement.

### After implementation
- Review the actual diff.
- Check for unintended changes.
- Run relevant tests, linting, and type-checking when applicable.
- Verify that new code follows existing architectural conventions.
- Report executed validation commands and any remaining limitations.

### Investigation discipline
- Use targeted file discovery rather than recursively reading the entire repository.
- Exclude generated output, dependencies, build artifacts, and irrelevant directories.
- Prefer configuration files and representative source implementations as evidence.
- Do not claim that a convention exists without verifying it.

## 6. AGENTS.md Structure

Create a concise, well-organized document using the following structure, adapting sections to the actual project:

1. Project Overview
2. Technology Stack
3. Repository Structure
4. Architecture and Design Principles
5. Coding Conventions
6. Application and Domain Patterns
7. State Management and Data Fetching
8. Styling and UI Guidelines
9. Testing Guidelines
10. Development Commands
11. Quality and Validation Requirements
12. AI Agent Working Guidelines
13. Important Constraints and Known Exceptions

Do not include empty or irrelevant sections.

## 7. Documentation Quality Requirements

The resulting AGENTS.md must:

- Be concise and optimized for AI agent consumption.
- Contain actionable instructions rather than generic documentation.
- Describe verified repository conventions.
- Use exact commands and paths.
- Explicitly distinguish mandatory rules from recommendations.
- Avoid duplicating information already maintained in dedicated documentation.
- Avoid documenting every implementation detail.
- Avoid speculative architectural decisions.
- Remain useful as the project evolves.

Prioritize high-value information that changes how an AI agent should implement code.

## 8. Scope and Output

1. Analyze the repository before creating the document.
2. Create or update the root-level `AGENTS.md`.
3. If an existing AGENTS.md is present, preserve valid instructions and improve or correct them based on current repository evidence.
4. Do not modify application source code or unrelated configuration files.
5. Do not create additional instruction files unless explicitly justified by repository complexity.
6. Do not make assumptions about missing information.

After creating the document, provide a short report containing:
- Key architectural findings.
- Important conventions identified.
- Development and validation commands.
- Any uncertainties or missing information.
- A summary of what was included in AGENTS.md.

**Important:** The objective is not to produce the longest possible instruction file. The objective is to produce the smallest sufficiently comprehensive set of accurate instructions that materially improves AI coding agent reliability and consistency.