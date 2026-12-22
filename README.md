# BP Tracker

<img src="docs/bp-tracker-icon.svg" alt="BP Tracker app icon" width="240" height="240">

BP Tracker is a private Android app (iOS-compatible codebase) in which one adult records the blood pressure **Readings** they take at home, reviews their **History**, and follows their **Trend** over time. It keeps all data on the phone, with no account, no server, and no clinical interpretation, so home tracking stays simple and private.

## Status and available features

- Current stage: Concept and architecture defined. Implementation not started.
- Working today: none yet (pre-implementation). Planned MVP: add, edit, and delete Readings; History; Trend with Period averages; System/Light/Dark Theme setting. See the [project brief](PROJECT_BRIEF.md).
- Known limitations: Android only (iOS not built or verified); English UI only; no export or backup, so data is lost if the phone is lost or reset; not a medical device.

## Prerequisites

- Node.js LTS and npm. TODO: pin the versions once scaffolded.
- An Expo account for EAS Build (Android APK).
- An Android phone or emulator.
- A browser supported by Playwright for E2E tests.
- TODO: confirm the exact tool versions and any global CLIs once the project is scaffolded.

## Getting started

1. Install dependencies: TODO (add a verified command once the project is scaffolded).
2. Configure the environment: none expected. The app needs no environment variables or credentials.
3. Start the application: TODO (command and expected output).
4. Confirm it works: TODO (for example, add a fictional Reading of 120/80 with pulse 70 and see it at the top of the History).

## Testing

TODO: add verified commands for Jest component tests, Playwright E2E tests on the web build, linting, and type checking once the tooling is set up. Manual check: run an Android smoke test before every release.

## Documentation

- [Project brief](PROJECT_BRIEF.md): goals, users, and scope. Start here.
- [Project playbook](docs/project-playbook.md) and [agent instructions](AGENTS.md): how we work.
- [Architecture](docs/architecture.md) and [ADRs](docs/adr/): system design and foundational trade-offs ([decision template](docs/adr/template.md)).
- [Glossary](docs/glossary.md): canonical domain terms.
- [Data model](docs/data-model.md), [user experience](docs/ui-ux.md), and [design system](docs/design-system.md): shared references.

## Ownership and license

Maintained by the project owner as a personal project. Private repository, all rights reserved; no open-source license is granted.
