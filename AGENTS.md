# Project instructions for AI agents

Treat TODO fields as unresolved questions, not approved requirements or executable commands.

## Which documents to consult

- Scope or priorities: read the [project brief](PROJECT_BRIEF.md).
- Behavior changes: check the [team workflow](docs/project-playbook.md) and relevant OpenSpec proposals and specifications when available.
- System boundaries or storage: check the [architecture](docs/architecture.md), [data model](docs/data-model.md), and relevant accepted decisions in `docs/adr/`.
- Terminology: consult the [glossary](docs/glossary.md).

## Development conventions

- This is an Expo/React Native app. Prioritize mobile-first patterns, performance, and cross-platform compatibility.
- Expo APIs can change between SDK versions. Check the installed Expo major version and its matching versioned documentation before using Expo, EAS, or React Native APIs; do not rely on remembered APIs.
- Use Expo Router for navigation. Routes live in `src/app/`; keep non-route code such as components, hooks, and utilities outside that directory.
- Use `npx expo install <package>` for Expo-compatible dependencies. If `bun.lock` is present, use `bunx` rather than `npx`.
- Native `ios/` and `android/` directories are generated. Configure native behavior through `app.json` and config plugins; do not hand-edit generated native projects.
- Run `npx expo-doctor` after changing Expo dependencies or configuration.

## Data handling

Use fictional data in examples and tests. Keep real health data and credentials out of the repository.

## Verification

Use the verified commands in the [README](README.md) when available. Report checks performed and any unverified behavior.

TODO: Specify additional checks required for particular types of changes.