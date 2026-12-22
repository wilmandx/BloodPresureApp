# ADR-0003: Quality tooling with Jest, Playwright on the Expo web build, ESLint, Prettier, and strict TypeScript

Status: Accepted

Date: 2026-12-22 | Decision makers: Project owner

## Context

The project is built largely by AI agents, so conventions and regressions must be caught automatically rather than by memory. The test and lint tooling shapes the project layout, CI, and how features are specified. The stack is React Native with Expo ([ADR-0001](0001-react-native-expo-typescript-stack.md)).

## Options considered

UI end-to-end testing:

- **Maestro**: drives the real native app with YAML flows. It is the tool Expo recommends.
- **Detox**: drives the native app, but its setup is heavy and it is tightly coupled to native builds.
- **Appium + WebdriverIO**: drives the real native app with a TypeScript API, but is heavy to set up.
- **Playwright against the Expo web build**: the owner's preferred tool, with mature TypeScript authoring, tracing, and CI support. It tests the react-native-web rendering rather than the native Android app.

Component tests: Jest with `jest-expo` and React Native Testing Library is the standard choice for Expo, with no strong alternative.

Conventions: ESLint with `eslint-config-expo`, Prettier, and TypeScript `strict`, enforced in the editor only, or also at pre-commit and in CI.

## Decision

- **Component tests**: Jest (`jest-expo`) with React Native Testing Library.
- **End-to-end tests**: **Playwright** against the **Expo web build**. The web build is a test harness only, not a shipped product. Every release also gets a manual smoke check on Android.
- **Linting**: ESLint with `eslint-config-expo` (flat config).
- **Formatting**: Prettier.
- **Type checking**: TypeScript in `strict` mode, checked with `tsc --noEmit`.
- **Enforcement**: in the editor; at pre-commit with Husky and lint-staged (lint and format staged files); and in GitHub Actions CI as the hard gate (lint, type check, Jest, and Playwright on the web build).

## Consequences

- One TypeScript toolchain for every check. Playwright gives strong debugging (traces, screenshots) and runs easily in CI without an emulator.
- The app must keep a working Expo web target, including `expo-sqlite` on web, which is experimental and needs specific browser support. This adds web-compatibility work that the product itself doesn't need.
- E2E tests do not cover native-only behavior: Android storage, native gestures, OS theme switching, or the APK itself. The manual Android smoke check covers this gap.
- Revisit and consider Maestro if native-only defects reach a release, or if keeping the web target becomes costly.
- Individual lint rules and tool configuration files are implementation details, out of scope for this ADR.
