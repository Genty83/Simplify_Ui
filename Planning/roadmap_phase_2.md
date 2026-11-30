# 2. Development Infrastructure

## Objective

Establish the development infrastructure required to build, test, validate and maintain SimplifyUI across the monorepo.

The goal is to create a consistent, reliable and maintainable development environment that supports all packages and applications while allowing individual projects to adopt configurations appropriate to their requirements.

This phase establishes the TypeScript configuration, build tooling, task orchestration, code quality standards, testing infrastructure and CI integration that will support future package development.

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

A standardised and validated build system that produces reliable package outputs and TypeScript declarations, handles external dependencies correctly and provides a foundation for future package distribution.

Detailed package APIs, responsibilities and dependency contracts will be established during Package Foundations.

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
- [ ] Validate ESLint and Prettier across the monorepo.

### Expected Outcome

Consistent code quality and formatting standards across the monorepo, supported by shared configuration and automated validation.

ESLint will focus on code quality and potential issues, while Prettier will handle formatting.

## 2.5 Testing Infrastructure

### Tasks

- [ ] Establish Vitest as the primary unit and integration testing framework.
- [ ] Configure shared Vitest conventions and TypeScript support.
- [ ] Define test discovery, naming and organisation conventions.
- [ ] Configure React Testing Library for React component testing.
- [ ] Establish suitable DOM testing environments.
- [ ] Create reusable testing utilities where justified.
- [ ] Establish Playwright for end-to-end browser testing.
- [ ] Configure Playwright browser projects and test execution.
- [ ] Define conventions for unit, integration and end-to-end tests.
- [ ] Configure test coverage reporting.
- [ ] Establish coverage expectations based on risk and importance rather than an arbitrary universal percentage.
- [ ] Integrate appropriate testing commands into the Turborepo task pipeline.
- [ ] Validate test execution locally and through CI.

### Expected Outcome

A testing foundation that supports framework-independent utilities, React components and complete application workflows.

Testing tools will be adopted according to individual package and application requirements rather than forcing every workspace project to use every testing tool.

Tests should focus on observable behaviour and user interactions rather than implementation details.

## 2.6 CI Integration

### Tasks

- [ ] Review the existing reusable CI workflow and identify the required changes.
- [ ] Integrate dependency installation and frozen lockfile validation.
- [ ] Integrate ESLint validation.
- [ ] Integrate Prettier formatting checks.
- [ ] Integrate TypeScript type checking.
- [ ] Integrate unit and integration testing.
- [ ] Integrate package build validation.
- [ ] Configure appropriate Playwright execution within CI.
- [ ] Ensure pull requests run the required development infrastructure checks.
- [ ] Ensure main branch validation runs the required checks.
- [ ] Integrate Turborepo commands rather than duplicating task execution logic in GitHub Actions.
- [ ] Configure appropriate dependency and task caching.
- [ ] Ensure validation failures are clearly reported and prevent unsuccessful changes from passing.
- [ ] Validate consistency between local development commands and CI execution.

### Expected Outcome

A fully integrated CI validation process that automatically checks code quality, type safety, tests and package builds before changes are merged into the main branch.

The existing reusable CI workflow will be extended rather than unnecessarily replaced.

Release publishing automation and package release workflows remain outside the scope of this phase and will be addressed during Release & Publishing.

## 2.7 Phase Completion Criteria

Development Infrastructure is complete when:

- [ ] Shared TypeScript configuration is established.
- [ ] Package and application TypeScript configuration conventions are established.
- [ ] Strict type checking is operational.
- [ ] Turborepo task orchestration is configured and validated.
- [ ] Dependency-aware task execution works correctly.
- [ ] Local task caching is operational.
- [ ] Standardised tsdown build configuration is established.
- [ ] Build outputs and TypeScript declarations are validated.
- [ ] ESM and any required additional module formats are supported.
- [ ] Shared ESLint configuration is operational.
- [ ] Shared Prettier configuration is operational.
- [ ] Standardised testing infrastructure is established.
- [ ] Unit, integration and end-to-end testing foundations are operational.
- [ ] Coverage reporting is configured.
- [ ] Required development infrastructure checks are integrated into GitHub Actions.
- [ ] Pull request validation successfully runs the required checks.
- [ ] Main branch validation successfully runs the required checks.
- [ ] All required local and CI validation commands run successfully.

## 2.8 Current Status

### Completed

- [x] Shared TypeScript configuration established.
- [x] Root TypeScript configuration established.
- [x] TypeScript conventions agreed for packages and applications.
- [x] Strict compiler settings and modern ESM configuration established.
- [x] Initial Turborepo task declarations established for build, development, linting, type checking and testing.

### Outstanding

- [ ] Configure individual packages and applications to extend the shared TypeScript configuration.
- [ ] Establish TypeScript build support and consistent type-checking commands.
- [ ] Complete and validate Turborepo task orchestration and caching.
- [ ] Establish tsdown build infrastructure.
- [ ] Configure ESLint and Prettier.
- [ ] Establish testing infrastructure.
- [ ] Integrate the development tooling into the existing CI workflows.

**Status:** Development Infrastructure is in progress.

### Outstanding Work

The remaining implementation tasks are tracked in sections 2.1–2.6.

The scope and intended outcomes for all six sections have been reviewed and agreed.

Initial TypeScript infrastructure and Turborepo task declarations have been established. The remaining work covers package-level configuration, task orchestration, build tooling, code quality, testing infrastructure and CI integration.

### Project Management

The GitHub Project board will be kept aligned with this roadmap.

Each actionable task should be represented by an appropriate GitHub Project issue and categorised using the established issue type, area and priority labels.

Tasks should be completed through the agreed GitHub Flow, using feature branches and pull requests.

The roadmap should be updated as work is completed, with the GitHub Project board reflecting the current implementation status.

The completed roadmap will provide a record of the development infrastructure established and the foundation for subsequent package development.

## Next Phase

Proceed to [Phase 3 – Package Foundations](roadmap_phase_3.md) once Development Infrastructure is complete.

## Final Phase Status

**Development Infrastructure is in progress.**

The scope and objectives for TypeScript configuration, monorepo task orchestration, build tooling, code quality, testing infrastructure and CI integration have been agreed.

Initial implementation has begun with the establishment of shared TypeScript configuration, root TypeScript settings and initial Turborepo task declarations.

The remaining tasks are organised in the GitHub Project board and will be completed through the agreed development workflow.
