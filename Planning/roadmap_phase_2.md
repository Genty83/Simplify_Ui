# 2. Development Infrastructure

## Objective

Establish the development infrastructure required to build, test, validate and maintain SimplifyUI across the monorepo.

The goal is to create a consistent, reliable and maintainable development environment that supports all packages and applications while allowing individual projects to adopt configurations appropriate to their requirements.

This phase establishes the TypeScript configuration, build tooling, task orchestration, code quality standards, testing infrastructure and CI integration that will support future package development.

The infrastructure should favour consistency and maintainability without introducing unnecessary complexity. Shared tooling and conventions should be established at the repository level, while package-specific requirements should be handled locally where appropriate.

---

## 2.1 TypeScript Infrastructure

### Tasks

- [x] Create a shared root `tsconfig.base.json` configuration.
- [x] Establish a root `tsconfig.json` for repository-level TypeScript tooling where required.
- [x] Define conventions for individual package and application TypeScript configurations.
- [ ] Configure packages and applications to extend the shared base configuration.
- [x] Enable strict TypeScript checking.
- [x] Evaluate additional compiler checks, including `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and `noImplicitOverride`.
- [x] Establish modern ESM-oriented TypeScript module and resolution settings.
- [ ] Ensure TypeScript configurations support the planned tsdown build process.
- [ ] Establish consistent TypeScript type-checking commands.

### Expected Outcome

A consistent TypeScript configuration that provides strong type safety across the monorepo while allowing individual packages and applications to introduce justified configuration differences.

The shared configuration will remain framework-neutral. Framework-specific compiler settings, such as React, DOM and Node requirements, will be defined by the individual packages and applications that need them.

The root TypeScript infrastructure has been established and locally validated. Package-level adoption, type-checking commands and integration with the build process remain outstanding and will be validated as workspace packages are introduced.

---

## 2.2 Monorepo Task Orchestration

### Tasks

- [x] Review and configure the root `turbo.json` task pipeline.
- [x] Define the `build`, `dev`, `lint`, `typecheck` and `test` tasks.
- [x] Configure dependency-aware task execution.
- [x] Establish appropriate task dependencies and execution ordering.
- [x] Configure local task caching.
- [x] Define which tasks are cacheable and which require execution on every run.
- [x] Define task outputs and cache restoration behaviour.
- [x] Configure persistent and concurrent development tasks where appropriate.
- [x] Establish consistent root-level commands for running monorepo tasks.
- [x] Establish conventions for targeting individual packages and applications using Turborepo filters.
- [ ] Validate task execution and caching across the workspace.

### Expected Outcome

A reliable Turborepo configuration that coordinates development tasks across the monorepo, respects workspace dependencies, supports caching and provides consistent commands for local development and CI.

The configuration should allow individual packages and applications to participate in the shared task pipeline through their own package scripts.

Initial task definitions, caching conventions and root-level commands have been established. Final validation of dependency-aware execution and caching will take place as actual workspace packages are introduced.

---

## 2.3 Build Infrastructure

### Tasks

- [x] Establish tsdown as the standard package build tool.
- [x] Define shared build configuration conventions.
- [x] Establish standard build output directories and file naming conventions.
- [x] Validate ESM output requirements.
- [x] Evaluate whether CommonJS output is required.
- [ ] Configure TypeScript declaration generation.
- [ ] Validate generated declaration files.
- [x] Establish external dependency handling and bundling conventions.
- [x] Define how React and other peer dependencies should be handled.
- [x] Establish package entry-point and export conventions.
- [x] Evaluate CSS bundling, output and distribution requirements.
- [ ] Validate the build configuration using an initial package before applying it across the monorepo.

### Expected Outcome

A standardised build system that produces reliable package outputs and TypeScript declarations, handles external dependencies correctly and provides a foundation for future package distribution.

The shared build conventions should provide consistency without preventing individual packages from introducing justified build-specific configuration.

Declaration generation and the complete build process will be validated against an initial real package before the conventions are adopted across the workspace.

Detailed package APIs, responsibilities and dependency contracts will be established during Package Foundations.

---

## 2.4 Code Quality

### Tasks

- [x] Establish a shared root ESLint configuration.
- [x] Configure ESLint for TypeScript.
- [x] Configure appropriate React and React Hooks linting rules.
- [x] Evaluate accessibility-related linting rules.
- [x] Establish a shared root Prettier configuration.
- [x] Define consistent formatting rules across supported file types.
- [x] Configure exclusions for generated files, build outputs and other appropriate directories.
- [x] Establish consistent root-level lint and format commands.
- [x] Configure formatting validation suitable for CI.
- [x] Allow justified package-specific configuration overrides where necessary.
- [ ] Validate ESLint and Prettier across the monorepo as workspace packages and applications are introduced.

### Expected Outcome

Consistent code quality and formatting standards across the monorepo, supported by shared configuration and automated validation.

ESLint will focus on code quality and potential issues, while Prettier will handle formatting.

Root-level linting and formatting commands have been established and successfully validated against the current repository. Further validation will take place as workspace packages and applications are introduced.

---

## 2.5 Testing Infrastructure

### Tasks

- [x] Establish Vitest as the primary unit and integration testing framework.
- [x] Configure shared Vitest conventions and TypeScript support.
- [x] Define test discovery, naming and organisation conventions.
- [x] Configure React Testing Library for React component testing.
- [x] Establish suitable DOM testing environments.
- [x] Assess reusable testing utilities; none are justified before package tests exist.
- [ ] Establish Playwright for end-to-end browser testing (deferred until application development).
- [ ] Configure Playwright browser projects and test execution (deferred until application development).
- [x] Define conventions for unit, integration and end-to-end tests.
- [x] Configure test coverage reporting.
- [x] Establish coverage expectations based on risk and importance rather than an arbitrary universal percentage.
- [x] Integrate appropriate testing commands into the Turborepo task pipeline.
- [x] Validate test execution locally and through CI.

### Expected Outcome

A testing foundation that supports framework-independent utilities, React components and complete application workflows.

Vitest provides the primary unit and integration testing framework, with React Testing Library supporting component testing and jsdom providing a suitable DOM environment.

Testing tools will be adopted according to individual package and application requirements rather than forcing every workspace project to use every testing tool.

Tests should focus on observable behaviour and user interactions rather than implementation details. Test coverage expectations should reflect the risk and importance of the code being tested rather than an arbitrary universal percentage.

The initial testing infrastructure has been implemented and validated. Root-level commands for unit tests, React tests, coverage and the combined test workflow execute successfully. Testing has also been integrated into the reusable CI workflow and successfully validated through pull request CI. No reusable test utilities are justified yet because the workspace contains no packages or test suites.

No application or package test suites have been introduced yet. The current validation confirms that the infrastructure and commands execute successfully; it does not represent application test coverage.

Playwright will be introduced when application development begins and meaningful end-to-end testing can be established.

The testing infrastructure has been validated locally and through CI. As no workspace packages or test files currently exist, this confirms the testing commands and integration rather than actual application test coverage. Test coverage will be established as packages and applications are developed.

---

## 2.6 CI Integration

### Tasks

- [x] Review the existing reusable CI workflow and identify the required changes.
- [x] Integrate dependency installation and frozen lockfile validation.
- [x] Integrate ESLint validation.
- [x] Integrate Prettier formatting checks.
- [x] Integrate TypeScript type checking.
- [x] Integrate unit and integration testing.
- [x] Integrate package build validation.
- [ ] Configure appropriate Playwright execution within CI when end-to-end testing is introduced.
- [x] Ensure pull requests run the required development infrastructure checks.
- [x] Ensure main branch validation runs the required checks.
- [x] Integrate Turborepo commands rather than duplicating task execution logic in GitHub Actions.
- [x] Configure appropriate dependency and task caching.
- [x] Ensure validation failures are clearly reported and prevent unsuccessful changes from passing.
- [x] Validate consistency between local development commands and CI execution.

### Expected Outcome

A fully integrated CI validation process that automatically checks code quality, type safety, tests and package builds before changes are merged into the main branch.

The existing reusable CI workflow will be extended rather than unnecessarily replaced.

CI should use the same root-level commands and Turborepo task orchestration established for local development wherever practical.

The test command was added to the reusable CI workflow and successfully executed through pull request CI. The workflow has since been expanded to include the other root-level checks, and all four required checks passed on PR #36. The corresponding main branch run remains to be confirmed.

The reusable CI workflow now runs lint, formatting, type-check, tests and build after a frozen-lockfile install. It restores and saves the local Turborepo cache. Both pull request and main branch workflows call this reusable workflow. Root-level checks pass locally, and the expanded workflow passed all four required checks on PR #36. The main branch run remains to be confirmed. Package-specific build and cache behaviour await workspace packages.

Playwright execution will be incorporated when the application testing infrastructure is introduced.

Release publishing automation and package release workflows remain outside the scope of this phase and will be addressed during Release & Publishing.

---

## 2.7 Phase Completion Criteria

Development Infrastructure is complete when:

- [x] Shared TypeScript configuration is established.
- [x] Package and application TypeScript configuration conventions are established.
- [x] Strict type checking is operational.
- [ ] Package-level TypeScript configurations adopt the shared base where appropriate.
- [ ] Turborepo task orchestration is configured and validated.
- [ ] Dependency-aware task execution works correctly.
- [ ] Local task caching is operational.
- [ ] Standardised tsdown build configuration is established.
- [ ] Build outputs and TypeScript declarations are validated against an initial package.
- [ ] ESM and any required additional module formats are supported.
- [x] Shared ESLint configuration is operational.
- [x] Shared Prettier configuration is operational.
- [x] Standardised testing infrastructure is established.
- [x] Unit and integration testing foundations are operational.
- [x] End-to-end testing requirements and implementation approach are established for application development.
- [x] Coverage reporting is configured.
- [x] Required development infrastructure checks are integrated into GitHub Actions.
- [x] Pull request validation successfully runs the complete required infrastructure checks (PR #36).
- [ ] Main branch validation successfully runs the required checks.
- [ ] All required local and CI validation commands run successfully.

---

## 2.8 Current Status

### Completed

- [x] Shared TypeScript configuration established.
- [x] Root TypeScript configuration established.
- [x] TypeScript conventions agreed for packages and applications.
- [x] Strict compiler settings and modern ESM configuration established.
- [x] Initial Turborepo task pipeline established.
- [x] Dependency-aware task execution, caching and task conventions configured.
- [x] Standardised tsdown build tooling established.
- [x] Shared ESLint configuration established.
- [x] Shared Prettier configuration established.
- [x] Root-level lint and formatting commands established and locally validated.
- [x] Vitest unit and integration testing infrastructure established.
- [x] React Testing Library and jsdom testing configuration established.
- [x] Shared testing conventions and test discovery established.
- [x] V8 coverage reporting configured.
- [x] Root testing commands integrated with Turborepo.
- [x] Testing documentation established.
- [x] Local unit, React and coverage test commands successfully validated.
- [x] Testing integrated into the reusable CI workflow.
- [x] Pull request CI successfully validated through PR #35.
- [x] Lint, formatting, type-check, test and build commands integrated into reusable CI.
- [x] Pull request and main branch workflows configured to run the reusable CI workflow.
- [x] Turborepo cache restore and save configured in CI.
- [x] Root type-check, lint, formatting, test and build commands successfully run locally.
- [x] Expanded pull request CI passed all four required checks through PR #36.
- [x] End-to-end testing approach established: introduce Playwright when application development begins.
- [x] Reusable test utility need assessed; defer utilities until package tests provide a concrete reuse case.

### Outstanding

- [ ] Configure individual packages and applications to extend the shared TypeScript configuration.
- [ ] Complete TypeScript build support and establish consistent package-level type-checking commands.
- [ ] Validate Turborepo task execution and caching across actual workspace packages.
- [ ] Configure and validate TypeScript declaration generation.
- [ ] Validate tsdown build output using an initial package.
- [ ] Validate ESLint and Prettier across actual workspace packages and applications.
- [x] Validate the expanded CI workflow successfully on pull request #36.
- [ ] Validate the expanded CI workflow successfully on the main branch.
- [ ] Validate complete testing execution locally and through CI as workspace packages and tests are introduced.
- [ ] Validate package builds and type checking through CI.
- [ ] Validate main branch CI coverage against the expanded workflow.

### Deferred Work

- [ ] Introduce Playwright when application development begins.
- [ ] Configure browser projects and end-to-end test execution when an application and meaningful end-to-end testing requirements exist.

**Status:** Development Infrastructure is in progress.

### Outstanding Work

The remaining implementation tasks are tracked in sections 2.1–2.6.

The foundational tooling has been established across TypeScript, monorepo task orchestration, build tooling, code quality and testing.

The initial testing infrastructure has been implemented, documented and validated locally and through pull request CI. Root-level type-checking, lint, formatting, test and build commands now pass locally, and the reusable CI workflow is configured to run them for pull requests and main branch pushes. The expanded pull request workflow passed all four required checks in PR #36. Main branch execution remains to be confirmed. Playwright is planned for application development, and reusable testing utilities will be added when package tests establish a concrete need.

Further validation is required against actual workspace packages, generated build outputs, package-level TypeScript configurations, cache behaviour with package tasks and a successful main branch run of the expanded CI workflow.

Some validation tasks will naturally be completed as the first packages and applications are introduced. Deferred application-level testing work will be addressed when it becomes relevant.

### Project Management

The GitHub Project board will remain aligned with this roadmap.

Each actionable task should be represented by an appropriate GitHub Project issue and categorised using the established issue type, area and priority labels.

Tasks should be completed through the agreed GitHub Flow, using feature branches and pull requests.

The roadmap should be updated as work is completed, with the GitHub Project board reflecting the current implementation status.

The completed roadmap will provide a record of the development infrastructure established and the foundation for subsequent package development.

---

## Next Phase

Proceed to [Phase 3 – Package Foundations](roadmap_phase_3.md) once Development Infrastructure is complete.

---

## Final Phase Status

**Development Infrastructure is in progress.**

The foundational development tooling has been established across TypeScript, monorepo task orchestration, build tooling, code quality and testing.

The initial testing infrastructure has been successfully integrated into the reusable CI workflow and validated through pull request CI. The broader infrastructure checks have now been added to the same workflow and pass locally at the root level.

The remaining work focuses on package-level adoption, validating real build and task execution, and confirming the expanded workflow on the main branch. The workspace package and application directories are currently empty, so declaration generation, package builds, package-level type checking and dependency-aware Turbo caching await the first real workspace package.

Playwright and browser-based end-to-end testing will be introduced when application development begins.

The remaining tasks are organised in the GitHub Project board and will be completed through the agreed development workflow.
