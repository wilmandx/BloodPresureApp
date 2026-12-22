# System architecture

## System boundary

BP Tracker is a single, self-contained mobile app. It owns all of its data, which lives in the app's private storage on the device. Its only actor is the single home user described in the [project brief](../PROJECT_BRIEF.md). It depends on **no external systems**: no server, no account provider, no analytics, and no cloud backup. The app makes no network calls at runtime.

- **Current design:** an Android app built from a cross-platform Expo codebase ([ADR-0001](adr/0001-react-native-expo-typescript-stack.md)) with local SQLite storage ([ADR-0002](adr/0002-local-only-sqlite-storage.md)).
- **Kept possible, not verified:** an iOS build from the same codebase.
- **Test-only:** an Expo web build, used solely as the Playwright E2E harness ([ADR-0003](adr/0003-quality-tooling.md)) and never distributed.

## Components

| Component | Responsibility | Technology | Dependencies | Interface |
| --- | --- | --- | --- | --- |
| Screens and navigation | Reading form, **History**, **Trend**, settings, and the disclaimer | React Native, Expo Router | Reading domain, Theme | User (touch and screen reader) |
| Reading domain | **Reading** type, **Plausible range** validation, **Period** and **Period average** calculation | TypeScript (pure functions) | None | In-app module API |
| Reading repository | Create, read, update, and delete **Readings**, plus date-range and aggregate queries; runs schema migrations | `expo-sqlite` | SQLite database | In-app module API to the storage boundary |
| Settings store | Persist the **Theme setting** | `expo-sqlite` (same database). | SQLite database | In-app module API |

## Quality tooling and conventions

Rationale: [ADR-0003](adr/0003-quality-tooling.md).

| Concern | Tool and preset | Enforced at |
| --- | --- | --- |
| UI component tests | Jest (`jest-expo`) + React Native Testing Library | CI |
| UI end-to-end tests | Playwright against the Expo web build, plus a manual Android smoke check per release | Local Playwright command; Android check before release. CI not configured. |
| Linting | ESLint with `eslint-config-expo` (flat config) | Local and pre-commit (Husky + lint-staged). CI not configured. |
| Formatting | Prettier | Local and pre-commit (Husky + lint-staged). CI not configured. |
| Type checking | TypeScript `strict`, `tsc --noEmit` | Local check. CI not configured. |

GitHub Actions CI is not configured; adding it remains deferred.

## Data flow and failure handling

1. **Record:** the user fills in the Reading form, and the Reading domain validates required fields, the **Plausible range**, and that **Systolic** is greater than **Diastolic**. Invalid input stays on the form with an accessible error message and nothing is saved.
2. **Persist:** the repository writes the **Reading** to SQLite in a single statement or transaction. If a write fails, the user sees an error and the form keeps its values.
3. **Read:** the **History** queries **Readings** by date, newest first, using paging or virtualization for about 4,000 rows. The **Trend** queries one **Period** and computes the **Period averages**, either in SQL or in the domain layer.
4. **Startup:** the app opens the database and applies pending migrations before showing data. If a migration fails, the app shows an error state and never silently drops data.

There is no network, no sync, and no conflict handling. The trust boundary is the app sandbox, protected by the device lock. Field-level schema: [data model](data-model.md). TODO: populate it.

## Deployment and operations

- **Android:** EAS Build produces an APK that is sideloaded onto the owner's phone. TODO: confirm the build profile and signing setup.
- **iOS:** no build. Installing on an iPhone needs a paid Apple Developer account, which is an open question in the brief.
- **Web:** built only in CI and locally for Playwright, never deployed.
- **Configuration:** no runtime configuration or secrets. Android Auto Backup is disabled.
- **Monitoring:** none, since no telemetry is collected by design.
- **Backups:** none, which is an accepted risk (see the brief).
- **Rollback:** reinstall the previous APK. Database migrations must stay forward-compatible because downgrades aren't supported. TODO: confirm the policy.

## Security and quality constraints

- **No data leaves the device:** there is no network code or SDK that phones home, and Auto Backup is disabled ([ADR-0002](adr/0002-local-only-sqlite-storage.md)). TODO: verify, for example by reviewing the merged Android manifest and dependencies.
- **Not a medical device:** the domain layer performs no clinical classification, and the UI shows a disclaimer.
- **Accessibility:** OS font scaling, screen-reader labels on all controls, and WCAG AA contrast in both themes, checked during component tests and the manual smoke check.
- **Performance:** cold start under 2 seconds, and the **History** and **Trend** stay responsive with about 4,000 fictional **Readings**. TODO: define a seed-data check.
- **Test data:** fictional **Readings** only.

## Decisions and open issues

- Accepted decisions:
  - [ADR-0001: React Native with Expo and TypeScript as the application stack](adr/0001-react-native-expo-typescript-stack.md)
  - [ADR-0002: Local-only SQLite storage with no server, account, or backup](adr/0002-local-only-sqlite-storage.md)
  - [ADR-0003: Quality tooling with Jest, Playwright on the Expo web build, ESLint, Prettier, and strict TypeScript](adr/0003-quality-tooling.md)
- Open architectural questions:
  - TODO: Is `expo-sqlite` on the web target reliable enough for Playwright E2E, or does the web build need a storage fallback?
  - TODO: Exact **Plausible range** bounds and the migration strategy (see the [data model](data-model.md)).
