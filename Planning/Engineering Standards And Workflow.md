# Engineering Standards and Workflow

**Project:** SimplifyUI
**Scope:** Public, free SimplifyUI monorepo
**Status:** Active engineering baseline
**Last updated:** 29 November 2026

---

## 1. Purpose

This document establishes the engineering standards, development practices and repository workflows for SimplifyUI.

Its purpose is to ensure the project is developed with consistency, maintainability, reliability, security and long-term scalability in mind.

These standards apply to all contributors, including solo development.

The project should favour straightforward, well-structured solutions over unnecessary complexity. Engineering discipline should support development rather than create unnecessary overhead.

### Guiding principles

- SOLID
- DRY – Don't Repeat Yourself
- KISS – Keep It Simple
- YAGNI – You Aren't Gonna Need It
- Composition over inheritance
- High cohesion and low coupling
- Immutability where practical
- Type safety
- Testability first
- Explicit dependencies and clear package boundaries
- Accessibility and performance as core requirements

The guiding principle is:

**Build the simplest solution that reliably meets the requirements, while preserving the ability to extend and maintain it.**

---

## 2. Project Scope and Package Structure

SimplifyUI is a public monorepo containing the free packages that form the core UI ecosystem.

The planned workspace structure is:

```text
apps/
├── simplify-desktop-gallery/
└── simplify-ui/

packages/
├── shared/
├── theme/
├── icons/
├── layout/
├── desktop/
└── web/
```

### Package responsibilities

| Package | Responsibility |
|---|---|
| `@simplify-ui/shared` | Framework-independent shared utilities, types and foundations |
| `@simplify-ui/theme` | SimplifyPalette, themes, design tokens and theme utilities |
| `@simplify-ui/icons` | Shared icon library |
| `@simplify-ui/layout` | Shared layout foundations and reusable layout functionality |
| `@simplify-ui/desktop` | Desktop-oriented UI components |
| `@simplify-ui/web` | Web-oriented UI components |

The applications have separate responsibilities:

| Application | Responsibility |
|---|---|
| `simplify-desktop-gallery` | Component showcase, playground and documentation experience |
| `simplify-ui` | Web application and web-facing SimplifyUI experience |

Package boundaries should be deliberate.

- Shared foundations must not depend on higher-level UI packages.
- Framework-independent logic should remain separate from React-specific functionality wherever practical.
- Packages should expose deliberate public entry points.
- Internal implementation details should not become public APIs accidentally.
- Circular dependencies must be avoided.
- Dependencies between packages must be explicit.
- Applications may consume packages but should not become dependencies of the package ecosystem.

### SimplifyUI Pro

SimplifyUI Pro will be developed in a completely separate monorepo.

The Pro ecosystem will install the published free SimplifyUI packages as dependencies.

Pro will extend the free ecosystem rather than duplicate or fork its implementation.

The free ecosystem must never depend on Pro.

Pro repository structure, engineering standards, release workflows and licensing arrangements are outside the scope of this document.

---

## 3. Development Toolchain

The project uses the following development tools.

| Tool | Purpose |
|---|---|
| pnpm | Package management and workspace management |
| Turborepo | Monorepo task orchestration and caching |
| TypeScript | Static typing and type safety |
| tsdown | Package building and bundling |
| Vitest | Unit and integration testing |
| React Testing Library | React component testing |
| Playwright | Browser and end-to-end testing |
| ESLint | Code quality and static analysis |
| Prettier | Consistent code formatting |
| Storybook | Isolated component development and documentation |
| Changesets | Package versioning and release management |

The tools above represent the selected development toolchain. Their configuration and integration will be introduced and validated as the relevant implementation phases progress.

### Package management

pnpm manages the monorepo and its workspaces.

The repository currently establishes:

- pnpm `12.23.0` as the package manager version.
- Node.js `26` as the repository development runtime version.
- A committed lockfile.
- A pnpm workspace covering `apps/*` and `packages/*`.

Standards:

- Use pnpm consistently.
- Commit the lockfile.
- Use frozen lockfile installation in CI.
- Avoid unnecessary dependencies.
- Prefer workspace dependencies for internal packages.
- Keep dependency versions controlled and consistent.
- Use the repository's declared package manager and runtime versions rather than relying on globally installed alternatives.

### Build system

tsdown is the selected package bundler.

It will be used to build distributable package outputs and TypeScript declarations where appropriate.

The initial implementation must validate:

- ESM and CommonJS requirements.
- TypeScript declaration generation.
- Multiple package entry points.
- External dependencies and React peer dependencies.
- CSS handling.
- Tree-shaking.
- Compatibility with the intended package structure.

The first package build will act as the validation point. Configuration can be refined based on practical results.

### Runtime versions

Runtime and package manager versions must be explicitly controlled.

The current repository configuration establishes:

| Setting | Current value |
|---|---|
| Node.js runtime | `26` |
| Node.js engine requirement | `>=26.0.0` |
| pnpm | `12.23.0` |
| pnpm engine requirement | `>=12.23.0` |
| Package manager declaration | `pnpm@12.23.0` |

The `.node-version` file provides the repository's Node.js version reference.

CI must use the agreed versions consistently.

---

## 4. Coding Standards

Production code must be clear, concise, predictable and maintainable.

### General requirements

- Use TypeScript throughout the project.
- Prefer explicit types where they improve clarity and API safety.
- Avoid unnecessary abstractions and premature generalisation.
- Avoid duplicated logic where a shared implementation is justified.
- Prefer composition over inheritance.
- Avoid magic numbers and unexplained constants.
- Keep functions and modules focused.
- Avoid unnecessary state and side effects.
- Handle errors deliberately.
- Avoid circular dependencies.
- Keep public APIs intentional and stable.
- Prefer pure functions where practical.
- Make dependencies explicit rather than hiding them behind unnecessary global state.

### Package architecture

- Keep package responsibilities clearly defined.
- Separate framework-independent logic from framework-specific integration.
- Keep internal implementation details private.
- Expose functionality through deliberate public entry points.
- Avoid exposing internal types unless they are part of the intended public API.
- Prefer explicit dependency relationships.
- Avoid introducing dependencies between packages without a clear architectural reason.
- Keep shared foundations independent of higher-level packages.

### TypeScript

TypeScript is the standard language for application and package implementation.

The repository uses a shared TypeScript configuration as the foundation for consistent compiler behaviour.

#### Configuration inheritance

The root `tsconfig.base.json` must remain framework-neutral.

Every workspace package and application should extend the shared base configuration rather than independently redefining common compiler settings.

Project-specific configuration should be introduced only where required.

- React-specific compiler settings belong in React projects.
- JSX configuration belongs in projects that compile JSX.
- DOM libraries and browser types should only be included where browser APIs are required.
- Node.js types should only be included where Node.js APIs are required.
- Package and application configurations should define their own appropriate `include`, `exclude` and other project-specific settings.
- Shared strictness must be preserved unless a justified exception is documented.

The root `tsconfig.json` is a repository-level configuration. It must not unintentionally compile every workspace project as one application.

Separate build-specific TypeScript configurations should only be introduced when a genuine requirement justifies them.

#### TypeScript conventions

- Avoid `any` unless there is a documented and justified reason.
- Prefer `unknown` when the type is genuinely unknown.
- Use readonly types where appropriate.
- Prefer discriminated unions for state-dependent behaviour.
- Keep public types and interfaces documented.
- Avoid unnecessary type complexity.
- Prefer inference where it improves readability without reducing API clarity.
- Keep compiler checks consistent across workspace projects.

Type checking should use a consistent command convention across packages and applications. The exact root and package-level commands will be established as the workspace tooling is implemented.

Declaration generation is part of the package build strategy and will be validated through tsdown rather than assumed to be the responsibility of ordinary type-checking commands.

### React components

- Components should have clear responsibilities.
- Prefer composition and reusable primitives.
- Avoid excessive prop complexity.
- Keep hooks focused on specific behaviour.
- Keep business logic outside rendering components where practical.
- Consider accessibility, keyboard interaction and focus management.
- Avoid unnecessary rendering and state updates.
- Keep React-specific implementation out of framework-independent packages.

### Performance

Performance is an important design consideration throughout SimplifyUI.

- Avoid unnecessary allocations and calculations.
- Use virtualisation where appropriate for large datasets.
- Avoid unnecessary React rendering.
- Keep expensive operations out of rendering paths.
- Use profiling and measurement before introducing optimisation complexity.
- Prefer predictable performance characteristics over premature optimisation.

Performance-critical Pro functionality will require additional validation in its own development process.

---

## 5. Documentation Standards

Documentation is part of production quality, not an optional finishing step.

### Code documentation

Public types, interfaces and APIs must include appropriate documentation.

Documentation should explain:

- Purpose and responsibilities.
- Parameters and properties.
- Return values.
- Constraints and expected behaviour.
- Important defaults.
- Complex or non-obvious implementation decisions.

Not every private variable or trivial function requires a comment.

Comments should explain why something exists or behaves in a particular way, rather than simply restating the code.

### Module documentation

Modules should include a concise header identifying their purpose and responsibilities.

Documentation should remain readable and proportionate to the complexity of the module.

Module documentation should describe the module's responsibilities rather than duplicate implementation details or internal file paths.

### Repository documentation

The repository must maintain:

- `README.md`
- `CONTRIBUTING.md`
- `CODE_OF_CONDUCT.md`
- `SECURITY.md`
- `LICENSE`

Additional documentation should cover:

- Architecture and package responsibilities.
- Installation and usage.
- Development setup.
- Testing and quality checks.
- Release procedures.

Package-level documentation should be provided where it materially improves discoverability and usability.

Planning and design decisions should be maintained in the repository's Obsidian documentation so that the project has a clear and accessible record of its direction.

---

## 6. Branching Strategy

SimplifyUI uses **GitHub Flow**.

The `main` branch represents the stable, validated state of the project.

Direct commits and pushes to `main` are prohibited.

All changes must enter `main` through pull requests.

This requirement applies even during solo development.

### Branch naming

Branches should use descriptive prefixes:

| Prefix | Purpose |
|---|---|
| `feat/` | New functionality |
| `fix/` | Bug fixes |
| `refactor/` | Code restructuring |
| `docs/` | Documentation changes |
| `chore/` | Maintenance and tooling |
| `test/` | Test-related changes |

Examples:

```text
feat/theme-tokens
fix/button-disabled-state
refactor/shared-utilities
docs/architecture
chore/update-dependencies
test/grid-responsive-layout
```

### Branch lifetime

Feature branches may remain open for extended periods where necessary.

This is acceptable for a solo developer working on substantial features.

Short-lived branches should be used for small fixes and documentation changes.

Long-running feature branches should:

- Regularly incorporate changes from `main`.
- Prefer merging `main` into the feature branch.
- Avoid rebasing shared branches.
- Resolve conflicts before submitting for final review.
- Rerun relevant checks after synchronisation.

---

## 7. Commit Conventions

All commits should follow **Conventional Commits**.

Format:

```text
type(scope): description
```

Examples:

```text
feat(theme): add semantic colour tokens
fix(button): correct disabled state styling
refactor(shared): simplify class utilities
test(grid): add responsive layout tests
docs: update architecture documentation
chore(tooling): establish TypeScript infrastructure
```

Commit types should be meaningful and consistent.

Scopes should identify the relevant package, application or area of work where appropriate.

Commits should represent logical changes rather than arbitrary editing sessions.

---

## 8. Pull Request Policy

All changes must be submitted through pull requests.

Pull requests are required regardless of whether the contributor is working alone or as part of a team.

This establishes a consistent development history and provides an opportunity to review changes before they enter `main`.

### Draft pull requests

Draft pull requests are encouraged for work in progress.

They allow:

- Early visibility of changes.
- Feedback before implementation is complete.
- CI validation during development.
- Discussion of architectural decisions.

Draft pull requests cannot be merged.

They must be marked as ready for review and satisfy all merge requirements before merging.

### Pull request requirements

A pull request should include:

1. Summary of the changes.
2. Reason for the changes.
3. Implementation details.
4. Testing performed.
5. Documentation updates.
6. Breaking changes, where applicable.

A pull request template provides a consistent structure.

### Pull request checklist

Before merging, contributors should confirm:

- Implementation is complete.
- Code follows project standards.
- Relevant tests have been added or updated.
- Formatting and linting pass.
- Type checks pass.
- Builds pass where applicable.
- Documentation is updated.
- No unintended breaking changes are introduced.
- All review conversations are resolved.

### Merging

**Squash and merge** is the preferred merging strategy.

This keeps the `main` branch history clean and makes each merged pull request a logical unit of change.

### Reviews

During solo development, an independent approval will not be required.

The pull request requirement remains mandatory.

When additional contributors join, at least one approval should be required before merging.

---

## 9. Pull Request Labels

The repository uses a consistent set of labels to communicate the purpose and impact of changes.

The label system includes:

- Change type.
- Priority.
- Development area.
- Relevant task or work classification.

Labels should make it easier to understand, organise and filter project work.

GitHub Projects provides the additional structured fields required to manage work, including status, priority, phase, area and task identifiers.

Labels and project fields should complement each other rather than duplicate the same information unnecessarily.

---

## 10. Code Quality and Testing

Quality checks must be automated wherever practical.

The project will use:

- Prettier for formatting.
- ESLint for code quality.
- TypeScript for static type checking.
- Vitest for unit and integration tests.
- React Testing Library for component behaviour.
- Playwright for browser and end-to-end testing.

### Testing principles

Tests should validate behaviour rather than implementation details.

Coverage expectations should reflect the responsibility and risk of each package.

| Area | Testing expectations |
|---|---|
| Shared utilities | Very high coverage |
| Theme and tokens | Comprehensive validation |
| Icons | Rendering and export validation |
| UI components | Behaviour, accessibility and interaction |
| Layout systems | Responsive and integration testing |
| Complex functionality | Performance and integration testing |

A single arbitrary coverage percentage will not be imposed across every package.

Code coverage should be measured and reported, with a coverage service considered if it provides sufficient value.

### Required quality checks

Pull requests must pass:

1. Formatting validation.
2. ESLint.
3. TypeScript type checking.
4. Relevant automated tests.
5. Relevant package builds.

Additional browser and end-to-end checks will be required when the relevant applications and testing infrastructure are introduced.

### Affected package execution

Turborepo will be used to execute tasks efficiently across the monorepo.

Where supported and correctly configured, CI should run checks only for affected packages and their dependants.

Changes to root configuration, workspace configuration, lockfiles or shared foundations may require broader validation.

The exact affected-package commands and dependency behaviour must be validated during implementation.

---

## 11. GitHub Actions

GitHub Actions automates quality checks, security checks and releases.

The workflow architecture should remain simple and maintainable.

The intended workflow responsibilities are separated into four areas.

### 11.1 Pull Request CI

**Essential from the outset.**

Runs when a pull request is opened, updated or marked ready for review.

Responsibilities:

- Install dependencies.
- Validate formatting.
- Run ESLint.
- Run TypeScript checks.
- Run relevant tests.
- Build affected packages.

Successful completion is required before merging.

The current reusable CI infrastructure provides a foundation for these checks. The remaining quality gates will be integrated as their tooling is established.

### 11.2 Main Branch Validation

**Essential from the outset.**

Runs after changes are merged into `main`.

Responsibilities:

- Validate the integrated repository.
- Run relevant quality checks.
- Confirm package builds.
- Detect integration issues.

The workflow should validate the committed state of the main branch independently of the pull request that introduced the changes.

### 11.3 Security and Dependency Checks

**Essential from the outset.**

Responsibilities:

- Dependency vulnerability checks.
- CodeQL analysis.
- Dependency security monitoring.
- GitHub security integrations.
- Workflow security validation.

Security checks should be configured to run independently of ordinary PR validation where appropriate.

Dependabot and repository security configuration have been established as part of the repository foundation.

### 11.4 Release and Publishing

**Introduced when package publishing begins.**

Responsibilities:

- Process Changesets.
- Prepare version updates.
- Generate changelogs.
- Build packages.
- Publish approved packages to npm.
- Create GitHub releases where appropriate.

Release publishing must remain separate from ordinary CI.

### Workflow standards

- Use GitHub-hosted runners initially.
- Use least-privilege workflow permissions.
- Default to read-only permissions where possible.
- Pin third-party GitHub Actions to full commit SHAs.
- Keep secrets restricted to trusted workflows.
- Avoid privileged workflows on untrusted pull requests.
- Avoid `pull_request_target` for ordinary build and test workflows.
- Use frozen lockfile installation.
- Control Node.js and pnpm versions.
- Cancel obsolete workflow runs where appropriate.
- Keep required status check names stable.
- Reuse workflow logic where it reduces duplication without adding unnecessary complexity.

Remote caching can be considered later when the benefits justify the additional configuration and maintenance.

---

## 12. Security Standards

Security is a core engineering requirement.

Since the SimplifyUI repository is public, GitHub's available security features will be used wherever practical.

### GitHub security features

The repository security baseline includes:

| Feature | Purpose |
|---|---|
| Dependabot alerts | Identify vulnerable dependencies |
| Dependabot security updates | Propose automated security fixes |
| Dependency graph | Track project dependencies |
| CodeQL | Analyse source code for security vulnerabilities |
| Secret scanning | Detect accidentally committed credentials |
| Push protection | Help prevent secrets being committed |

Repository security settings have been configured as part of the repository foundation.

### Additional security practices

- Keep dependencies updated.
- Review dependency update pull requests.
- Avoid unnecessary third-party dependencies.
- Never commit API keys, tokens or credentials.
- Use environment secrets appropriately.
- Apply least-privilege access.
- Review GitHub Actions permissions.
- Keep repository access restricted to trusted contributors.
- Maintain a `SECURITY.md` file explaining how to report vulnerabilities.

Security should be built into the development process rather than treated as a final release check.

---

## 13. Repository Protection

The `main` branch must be protected.

The repository's branch protection configuration should:

- Require pull requests before merging.
- Prevent direct pushes.
- Prevent force pushes.
- Require successful CI checks.
- Require resolved review conversations.
- Require approval when additional contributors join.
- Enforce the agreed merge strategy.

Linear history may be enabled if compatible with the chosen squash-merging configuration.

Branch protection must support solo development without introducing an approval requirement that cannot be satisfied.

Repository protection and the associated GitHub workflow have been established as part of the repository foundation.

---

## 14. Versioning and Release Management

SimplifyUI will use **Semantic Versioning (SemVer)**.

Version format:

```text
MAJOR.MINOR.PATCH
```

| Version change | Meaning |
|---|---|
| MAJOR | Breaking changes |
| MINOR | Backwards-compatible functionality |
| PATCH | Backwards-compatible fixes |

### Independent package versioning

Each package will have its own version.

For example:

```text
@simplify-ui/shared    1.2.0
@simplify-ui/theme     1.1.0
@simplify-ui/icons     1.0.2
@simplify-ui/layout    1.0.0
@simplify-ui/desktop   1.3.0
@simplify-ui/web       1.1.0
```

Packages should only receive new versions when their own changes require them.

This avoids unnecessary releases and allows packages to evolve independently.

### Changesets

Changesets will manage:

- Version updates.
- Release notes.
- Package changelogs.
- Release preparation.
- Package dependency version updates where required.

Changesets should be added when a pull request introduces a change that affects a published package.

Documentation-only or internal changes that do not affect published packages do not necessarily require a changeset.

### Publishing

The free SimplifyUI packages will be published publicly through npm.

Publishing will be automated through a dedicated GitHub Actions release workflow.

The workflow must:

- Process approved changesets.
- Determine package version changes.
- Build packages.
- Publish the appropriate packages.
- Preserve package dependency compatibility.
- Produce release records and changelogs.

The exact publishing permissions and authentication method will be finalised during implementation.

---

## 15. README and Repository Badges

The README should provide a clear introduction to SimplifyUI and communicate the project's status.

A compact horizontal badge row will appear directly below the project title and short description.

Planned badges:

- Build status.
- Test status.
- Code coverage.
- Licence.
- TypeScript.
- pnpm.

Shields.io will be used to provide badges.

Badges should link to meaningful project information where appropriate.

Their values should be generated from reliable sources rather than maintained manually.

Additional badges, such as Storybook or package versions, may be introduced when they provide useful information.

---

## 16. Repository Governance Files

The repository maintains the following governance files:

| File | Purpose |
|---|---|
| `README.md` | Project introduction and usage |
| `CONTRIBUTING.md` | Contribution and development instructions |
| `CODE_OF_CONDUCT.md` | Expected contributor behaviour |
| `SECURITY.md` | Security vulnerability reporting |
| `LICENSE` | Project licensing terms |

GitHub issue templates and pull request templates provide a consistent contribution workflow.

These files should be maintained as the project evolves.

The licensing arrangements for individual packages must be consistent with the intended free ecosystem distribution model.

Repository governance should remain proportionate to the project's size and contributor model. Additional process should only be introduced where it provides a clear benefit.

---

## 17. Implementation Priorities

The standards in this document define the agreed engineering baseline.

Implementation is being completed in controlled phases. Existing repository infrastructure should be treated as established where it has already been implemented and validated; remaining work should follow the current project roadmap.

### Repository foundation

The initial repository foundation has established:

- The pnpm workspace.
- The monorepo directory structure.
- Node.js and pnpm version requirements.
- Turborepo installation and root configuration.
- GitHub Flow and pull request workflow.
- Repository security configuration.
- GitHub Actions foundations.
- Repository governance and planning documentation.

### TypeScript infrastructure

The initial shared TypeScript infrastructure has been established.

The remaining work includes:

- Configure workspace packages and applications to extend the shared base configuration.
- Validate package-specific and application-specific compiler settings.
- Ensure TypeScript configurations support the planned tsdown build process.
- Establish consistent type-check commands.
- Validate the configuration against actual workspace projects.

### Monorepo task orchestration

Turborepo is established at the repository root.

The remaining work includes:

- Review and validate root task configuration.
- Establish dependency-aware task execution.
- Configure task dependencies and execution order.
- Validate local caching and cache restoration.
- Define cacheable and always-run tasks.
- Establish persistent and concurrent development tasks where required.
- Define root-level commands and package filters.
- Validate task execution across the workspace.

### Build infrastructure

tsdown is the selected package bundler.

The implementation must establish and validate:

- Shared build conventions.
- Output formats and directory structure.
- ESM and CommonJS requirements.
- Declaration generation.
- External dependency handling.
- React peer dependency handling.
- Package entry points and exports.
- CSS bundling and distribution.
- Tree-shaking and package compatibility.

The first package build will act as the validation point.

### Code quality

The implementation must establish:

- Shared ESLint configuration.
- TypeScript and React-specific linting.
- Accessibility rules where appropriate.
- Prettier configuration.
- Formatting conventions.
- Generated-file and output exclusions.
- Root and package-level quality commands.
- CI formatting and lint validation.

### Testing infrastructure

The implementation must establish:

- Vitest configuration.
- Shared testing conventions.
- Test discovery and naming conventions.
- React Testing Library integration.
- Appropriate DOM test environments.
- Reusable test utilities where justified.
- Playwright configuration.
- Browser and end-to-end testing conventions.
- Coverage reporting and expectations.
- Turborepo integration.
- Local and CI validation.

### CI integration

The existing CI foundations will be extended to include the complete quality toolchain.

The intended validation pipeline includes:

- Frozen lockfile installation.
- Formatting validation.
- ESLint.
- TypeScript type checking.
- Automated tests.
- Package builds.
- Browser and end-to-end tests where applicable.
- Appropriate Turbo task execution and caching.

CI should provide clear failure information and maintain reasonable parity with local development commands.

### Release infrastructure

Release infrastructure will be introduced when package publishing begins.

This includes:

- Changesets.
- Independent package versioning.
- Changelog generation.
- npm publishing.
- Automated release workflows.
- README status badges.

### Validation

The first packages should be used to validate the architecture and tooling before applying the configuration across the entire monorepo.

In particular, the first package build should validate tsdown, declaration generation, package exports and dependency handling.

---

## 18. Decisions and Future Review

This document records the agreed engineering baseline for the free SimplifyUI ecosystem.

The following decisions have been established:

- The public SimplifyUI ecosystem uses a pnpm and Turborepo monorepo.
- Node.js 26 and pnpm 12.23.0 are the current repository toolchain versions.
- TypeScript is the standard implementation language.
- The shared TypeScript base configuration remains framework-neutral.
- Workspace projects extend the shared TypeScript base and introduce framework-specific settings only where required.
- tsdown is the selected package bundler.
- Vitest, React Testing Library and Playwright form the selected testing toolchain.
- ESLint and Prettier form the selected code quality and formatting toolchain.
- GitHub Flow and pull requests are mandatory.
- Squash merging is the preferred merge strategy.
- SimplifyUI Pro will be maintained in a separate monorepo.

The following details remain subject to implementation validation:

- Exact Turborepo task configuration.
- Package-specific TypeScript configuration.
- tsdown build configuration.
- ESM and CommonJS distribution requirements.
- Package export and declaration strategy.
- CSS bundling and distribution.
- ESLint rule configuration and overrides.
- Testing environments and Playwright browser configuration.
- Coverage reporting implementation.
- Exact GitHub Actions workflow triggers and job structure as quality gates are expanded.
- npm publishing authentication and permissions.
- Final package licensing details.

These are implementation decisions, not reasons to delay establishing the agreed architecture and workflow.

Standards may be revised when practical experience demonstrates a better approach.

Changes should be deliberate and documented rather than introduced inconsistently.

The current Obsidian phase roadmap and GitHub Project provide the implementation sequence and task-level tracking. This document defines the engineering standards those tasks should follow.

---

## 19. Final Guiding Principle

SimplifyUI should be engineered to a professional standard without becoming unnecessarily complicated.

The project should prioritise:

- Clear architecture.
- Small, focused implementations.
- Reliable behaviour.
- Strong testing.
- Consistent documentation.
- Secure development practices.
- Predictable releases.
- Maintainable package boundaries.

**Quality should come from good engineering decisions, not from adding complexity for its own sake.**