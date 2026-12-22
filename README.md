# BP Tracker

<img src="docs/bp-tracker-icon.svg" alt="BP Tracker app icon" width="240" height="240">

BP Tracker is a private Android app (iOS-compatible codebase) in which one adult records the blood pressure **Readings** they take at home, reviews their **History**, and follows their **Trend** over time. It keeps all data on the phone, with no account, no server, and no clinical interpretation, so home tracking stays simple and private.

## Status and available features

- Current stage: Runnable application foundation. The Home screen, History and Settings tabs, an Add Reading modal shell, the design tokens, and quality tooling are implemented.
- Working today: navigation and visual foundation only. Reading storage and form behavior, populated History, Trend, persisted theme settings, and other MVP features are not implemented yet. See the [project brief](PROJECT_BRIEF.md).
- Known limitations: Android only (iOS not built or verified); English UI only; no export or backup, so data is lost if the phone is lost or reset; not a medical device.

## Prerequisites

- Node.js 22 or newer and npm. The scaffold was verified with Node.js 24.13.0 and npm 11.6.2.
- For Android device testing: Expo Go and an Android phone, or an Android emulator.
- For end-to-end tests: Playwright Chromium (`npx playwright install chromium`).

## Getting started

1. Install dependencies: `npm ci`.
2. Start the Expo development server: `npm start`. Open the app in Expo Go or an emulator; use `npm run web` to start the web version.
3. No environment variables or credentials are required.

## Testing

Run `npm run check` for ESLint, Prettier, TypeScript, and Jest component/navigation tests. Run `npx playwright install chromium` once, then `npm run test:e2e` for Playwright tests against the Expo web build. `npx expo-doctor` checks Expo configuration and dependency compatibility.

The Android bundle was verified with `npx expo export --platform android`; a real Android device/emulator smoke test has not yet been performed. GitHub Actions CI is not configured.

## Foundation details

- The interface uses the Stride design tokens from `docs/DESIGN.md`. Barlow fonts are bundled locally; no runtime font download is needed.
- Dark appearance is the current default. The System/Light/Dark setting and persistence are not implemented.
- Android Auto Backup is disabled in the Expo app configuration.
- The three bottom tabs are Home, History, and Settings. The Add Reading button opens an empty modal shell.

## Documentation

- [Project brief](PROJECT_BRIEF.md): goals, users, and scope. Start here.
- [Project playbook](docs/project-playbook.md) and [agent instructions](AGENTS.md): how we work.
- [Architecture](docs/architecture.md) and [ADRs](docs/adr/): system design and foundational trade-offs ([decision template](docs/adr/template.md)).
- [Glossary](docs/glossary.md): canonical domain terms.
- [Data model](docs/data-model.md) and [design system](docs/DESIGN.md): shared references.

## Ownership and license

Maintained by the project owner as a personal project. Private repository, all rights reserved; no open-source license is granted.
