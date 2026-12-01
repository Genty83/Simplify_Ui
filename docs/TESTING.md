# Testing Standards

## Testing Framework

Vitest is the primary framework for unit and integration testing.

React Testing Library is used for testing React components. DOM-based tests use jsdom where required.

End-to-end testing will be introduced when application development begins. Playwright is deferred until there is an application and a meaningful E2E testing strategy.

## Test Organisation

Tests should generally be colocated with the source code they cover.

Naming conventions:

- `*.test.ts` — unit tests.
- `*.test.tsx` — React component tests.
- `*.integration.test.ts` — integration tests.

Tests should be organised around the functionality they verify rather than mirroring implementation details.

## Test Design

- Test observable behaviour rather than internal implementation.
- Prefer isolated, deterministic tests.
- Avoid unnecessary mocking.
- Use React Testing Library for user-facing component behaviour.
- Keep tests independent of execution order.
- Introduce shared testing utilities only when repetition justifies them.

## Testing Environments

- Node is the default Vitest environment.
- jsdom is used for DOM-dependent tests.
- React-specific setup belongs in React testing configurations.
- Package-specific configuration should remain local where practical.

## Coverage

Coverage is measured using Vitest's V8 provider.

Available reports:

- Terminal text.
- HTML.
- LCOV.

Coverage expectations should reflect risk, complexity and importance.

Critical functionality, shared utilities, accessibility behaviour and complex state transitions warrant stronger coverage than trivial implementation details.

Coverage percentages are diagnostic indicators, not standalone measures of quality. No universal minimum percentage is imposed.

## End-to-End Testing

Playwright and other application-level E2E infrastructure are deferred until application development begins.

The testing strategy will be reviewed when the first application is available.

## Continuous Integration

Testing must run through the repository's CI workflow.

A successful command with no discovered tests validates configuration and execution only; it does not establish application test coverage.
