# Task: Migrate Existing Repository to Turborepo

You are a senior software engineer specializing in JavaScript/TypeScript monorepos, package management, build tooling, and Turborepo.

Your task is to migrate the current repository from its existing structure to a properly configured **Turborepo monorepo**, following modern best practices while preserving existing application behavior.

## 1. Repository Analysis

Before making any changes, thoroughly inspect the repository.

Identify:

- Existing applications, packages, and directory structure.
- Package manager and lockfile.
- Root and application-level `package.json` files.
- Build, development, testing, linting, and type-checking scripts.
- TypeScript configurations and path aliases.
- Internal dependencies and shared code.
- Environment variables and configuration files.
- Existing tooling, including bundlers, linters, formatters, and test runners.
- CI/CD workflows, deployment configurations, and Dockerfiles, if present.
- Dependencies on relative paths, working directories, or execution order.

Do not assume any specific framework, package manager, or project structure.

Use the existing repository as the source of truth.

## 2. Migration Strategy

Design a minimal, maintainable Turborepo architecture based on the findings.

Prefer the following structure when appropriate:

```text
/
├── apps/
│   ├── client/
│   └── server/
├── packages/             # Only if genuinely needed
├── package.json
├── turbo.json
├── <workspace-config>     # If required by package manager
└── <lockfile>
```

Follow these principles:

- Preserve existing application boundaries and responsibilities.
- Move applications into `apps/` when appropriate.
- Introduce `packages/` only when there are genuine shared dependencies or reusable configurations.
- Do not extract shared packages speculatively.
- Preserve the existing package manager unless migration is explicitly required.
- Use the package manager's native workspace support.
- Prefer a single root lockfile when supported.
- Preserve existing dependency versions unless changes are necessary for compatibility.
- Avoid unrelated architectural refactoring.
- Keep changes small, focused, and reversible.

If an alternative structure is more appropriate, explain why before implementing it.

## 3. Turborepo Configuration

Configure Turborepo using the conventions supported by the installed version.

Requirements:

- Install and configure `turbo` at the workspace root.
- Define appropriate root scripts for common development tasks.
- Configure task dependencies using `dependsOn` where necessary.
- Configure build outputs accurately for each application.
- Configure caching only for deterministic tasks.
- Handle persistent development processes correctly.
- Declare relevant environment variables and environment modes for cache correctness.
- Configure task inputs and outputs where needed.
- Avoid caching tasks that produce side effects or depend on undeclared external state.
- Ensure applications can be executed independently using workspace filtering.

Consider tasks such as:

```text
dev
build
lint
typecheck
test
clean
```

Only configure tasks that actually exist or are genuinely required.

Use modern Turborepo configuration syntax. Avoid deprecated options and unnecessary complexity.

## 4. Workspace Dependencies

Review dependency ownership and workspace relationships.

- Keep application-specific dependencies within their respective applications.
- Keep root dependencies limited to workspace-level tooling where practical.
- Use workspace dependencies for genuine internal packages.
- Preserve runtime dependency correctness.
- Avoid circular dependencies.
- Update import paths only when required by the migration.
- Preserve existing module resolution behavior.
- Do not introduce shared TypeScript, ESLint, or other configuration packages unless they provide a clear benefit.

Do not consolidate dependencies simply because they appear in multiple applications.

## 5. Application Compatibility

Ensure the migration preserves existing functionality.

Pay particular attention to:

- Development servers and hot reload.
- Frontend/backend communication.
- API URLs, proxies, and CORS configuration.
- TypeScript aliases and module resolution.
- Environment variable loading.
- Static assets and public directories.
- Build output locations.
- Runtime entry points.
- Application startup order and working directories.
- Docker and deployment build contexts.

Avoid modifying application source code unless required to restore compatibility.

## 6. CI/CD and Tooling

Inspect existing automation and update it only where necessary.

Ensure that:

- Existing CI workflows continue to work.
- Installation commands use the workspace package manager correctly.
- Build and test commands work from the repository root.
- Deployment scripts target the correct applications.
- Docker contexts and file paths remain valid.
- Lockfile and workspace configuration are consistent.
- Git ignore rules cover generated outputs and local cache directories.

Do not introduce new CI/CD infrastructure or deployment strategies without justification.

## 7. Implementation Rules

Follow this workflow:

1. Inspect the repository and relevant configuration files.
2. Produce a concise migration plan identifying affected files and potential risks.
3. Implement the migration incrementally.
4. Update workspace and Turborepo configuration.
5. Adjust application scripts, paths, and dependencies as required.
6. Update existing automation where affected.
7. Run available validation commands.
8. Review the final diff for unnecessary changes.

Additional constraints:

- Read files before modifying them.
- Do not overwrite existing configuration without understanding its purpose.
- Do not introduce unrelated dependencies or frameworks.
- Do not rewrite working application logic.
- Do not silently change package managers.
- Do not perform broad dependency upgrades.
- Do not remove existing scripts without accounting for their usage.
- Do not create placeholder packages or unused configuration.
- Preserve the repository's existing formatting and naming conventions.
- Prefer straightforward configurations over elaborate abstractions.
- Do not claim successful validation unless the corresponding command actually completed.

## 8. Validation

Run all applicable checks supported by the repository.

At minimum, verify:

- Workspace dependencies install successfully.
- The package manager recognizes all workspaces.
- Turborepo recognizes the expected packages and tasks.
- Individual applications can be built.
- Root-level build orchestration works.
- Existing lint, test, and type-check commands still work.
- Development scripts can launch correctly, where practical.
- Internal dependencies resolve correctly.
- Environment-dependent tasks have appropriate cache behavior.
- Existing deployment paths remain valid.

For each validation failure, distinguish between:

- Issues introduced by the migration.
- Pre-existing repository issues.
- Environment or tooling limitations.

Fix migration-related failures without expanding the task into unrelated refactoring.

## 9. Final Review

After implementation, provide a concise report containing:

### Architecture
- Final directory structure.
- Workspace organization.
- Turborepo task configuration.

### Changes
- Files created, moved, or modified.
- Dependency and script changes.
- CI/CD adjustments, if any.

### Validation
- Commands executed.
- Successful checks.
- Failed or unverified checks.

### Follow-up
- Remaining migration risks.
- Optional improvements that were deliberately excluded.

## Acceptance Criteria

The migration is complete when:

1. The repository operates as a valid Turborepo workspace.
2. Existing applications retain their original functionality.
3. Root-level scripts orchestrate the appropriate workspace tasks.
4. Each application remains independently executable.
5. Build and development workflows remain functional.
6. Existing tests, linting, and type-checking are preserved.
7. No unnecessary refactoring or speculative abstractions have been introduced.

**Primary objective:** Achieve a clean, reliable, minimal Turborepo migration—not a wholesale redesign of the repository.