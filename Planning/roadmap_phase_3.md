# Phase 3 – Package Boilerplate

## Objective

Establish a consistent package structure and configuration across all SimplifyUI library packages.

The goal is to create the foundational boilerplate required for each package, including package metadata, TypeScript configuration and public source entry points.

The monorepo's root build configuration will be shared across all packages, avoiding unnecessary duplication of tooling configuration. All six packages (`shared`, `icons`, `layout`, `theme`, `desktop` and `web`) use React. React is declared as a peer dependency by every package and is centrally installed with `@types/react` as a root development dependency. All six package test scripts use `vitest.react.mts`.

This phase prepares the packages for independent development, building, testing and eventual distribution while maintaining consistent conventions across the ecosystem.

Existing implementation work in `@simplify-ui/shared` will be retained and recognised as completed. The remaining packages will receive their initial boilerplate without introducing application or library functionality.

## 3.1 Package Structure and Conventions

- [ ] Define the standard package directory structure.
- [ ] Establish package naming conventions using the `@simplify-ui/*` namespace.
- [ ] Define standard package metadata and scripts.
- [ ] Establish package-level TypeScript configuration conventions.
- [x] Establish a centralised root tsdown configuration.
- [ ] Define standard source entry-point conventions.
- [ ] Establish consistent build output and package export conventions.
- [ ] Establish package-specific testing configuration conventions.
- [ ] Document any package-specific configuration requirements.

### Standard Package Structure

All library packages follow this structure:

```text
packages/
└── package-name/
    ├── package.json
    ├── tsconfig.json
    └── src/
        └── index.ts
```

### Package Configuration

- `package.json` defines package metadata, exports and scripts.
- `tsconfig.json` extends the root TypeScript base configuration.
- `src/index.ts` provides the public package entry point.
- The root `tsdown.config.mts` provides the shared build configuration.
- Package-level tsdown configuration files are not required.

### Standard Package Metadata and Scripts

- ESM package format.
- `sideEffects: false`.
- Distribution files restricted to `dist`.
- Consistent TypeScript declaration and ESM exports.
- Standard build command using `tsdown`.
- Standard typecheck command using `tsc --noEmit`.
- Package-specific Vitest configuration.

### Testing Configuration

| Package                | Vitest configuration |
| ---------------------- | -------------------- |
| `@simplify-ui/shared`  | `vitest.react.mts`   |
| `@simplify-ui/icons`   | `vitest.react.mts`   |
| `@simplify-ui/layout`  | `vitest.react.mts`   |
| `@simplify-ui/theme`   | `vitest.react.mts`   |
| `@simplify-ui/desktop` | `vitest.react.mts`   |
| `@simplify-ui/web`     | `vitest.react.mts`   |

## 3.2 Shared Package – `@simplify-ui/shared`

### Completed Implementation

- [x] Create the shared package workspace.
- [x] Establish the package manifest (`package.json`).
- [x] Establish package TypeScript configuration.
- [x] Create the public source entry point (`src/index.ts`).
- [x] Implement the `clamp()` mathematical utility.
- [x] Implement the `cx()` class name utility.
- [x] Export public utilities through the package entry point.
- [x] Add unit tests for implemented utilities.
- [x] Achieve full test coverage for the implemented utilities.
- [x] Integrate the package with the root workspace tooling.
- [x] Validate TypeScript compilation.
- [x] Validate package build and declaration generation.
- [x] Validate linting and formatting.
- [x] Integrate package testing with the root test workflow.

### Package Standardisation

- [ ] Align the shared package manifest with the agreed standard package conventions.
- [ ] Verify consistency with the conventions established in Section 3.1.

## 3.3 Icons Package – `@simplify-ui/icons`

- [x] Create package directory structure.
- [x] Create `package.json`.
- [x] Create `tsconfig.json`.
- [x] Create `src/index.ts`.
- [x] Configure package metadata, scripts and exports.
- [x] Configure React-specific Vitest testing.
- [ ] Validate workspace recognition and package configuration.

## 3.4 Layout Package – `@simplify-ui/layout`

- [x] Create package directory structure.
- [x] Create `package.json`.
- [x] Create `tsconfig.json`.
- [x] Create `src/index.ts`.
- [x] Configure package metadata, scripts and exports.
- [x] Configure React-specific Vitest testing.
- [ ] Validate workspace recognition and package configuration.

## 3.5 Theme Package – `@simplify-ui/theme`

- [x] Create package directory structure.
- [x] Create `package.json`.
- [x] Create `tsconfig.json`.
- [x] Create `src/index.ts`.
- [x] Configure package metadata, scripts and exports.
- [x] Configure React-specific Vitest testing.
- [ ] Validate workspace recognition and package configuration.

## 3.6 Desktop Package – `@simplify-ui/desktop`

- [x] Create package directory structure.
- [x] Create `package.json`.
- [x] Create `tsconfig.json`.
- [x] Create `src/index.ts`.
- [x] Configure package metadata, scripts and exports.
- [x] Configure React-specific Vitest testing.
- [ ] Validate workspace recognition and package configuration.

## 3.7 Web Package – `@simplify-ui/web`

- [x] Create package directory structure.
- [x] Create `package.json`.
- [x] Create `tsconfig.json`.
- [x] Create `src/index.ts`.
- [x] Configure package metadata, scripts and exports.
- [x] Configure React-specific Vitest testing.
- [ ] Validate workspace recognition and package configuration.

## 3.8 Workspace Integration and Validation

- [ ] Verify all six packages are recognised by pnpm.
- [ ] Verify package names and workspace dependencies.
- [ ] Verify package-level TypeScript configurations.
- [ ] Verify compatibility with the root tsdown configuration.
- [ ] Verify package entry points and exports.
- [ ] Verify individual package build commands.
- [ ] Verify declaration generation.
- [ ] Verify root TypeScript, lint and formatting commands.
- [ ] Verify root test workflow.
- [ ] Verify root Turborepo build workflow.
- [ ] Resolve any package configuration or workspace integration issues.
- [ ] Confirm a clean CI run with all package configurations integrated.

## Completion Criteria

Phase 3 is complete when:

- [ ] All six library packages have an established directory structure.
- [ ] Every package contains its required package-level configuration files.
- [ ] Every package has a public source entry point.
- [ ] Package metadata, scripts and exports follow agreed conventions.
- [ ] All packages are recognised by the pnpm workspace.
- [ ] Package configurations are compatible with the root development infrastructure.
- [ ] All packages can be independently built and generate their expected declarations.
- [ ] Existing shared utilities and their tests remain functional.
- [ ] All relevant root validation and CI workflows pass.

No new library functionality or UI components are required as part of this phase.
