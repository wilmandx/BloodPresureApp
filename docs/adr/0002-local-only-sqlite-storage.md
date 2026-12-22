# ADR-0002: Local-only SQLite storage with no server, account, or backup

Status: Accepted

Date: 2026-12-22 | Decision makers: Project owner

## Context

**Readings** are personal health data. The [project brief](../../PROJECT_BRIEF.md) requires that data never leave the device, that the app make no network calls, and that there be no authentication. The **History** and **Trend** need date-ordered listing, **Period** filtering, and **Period averages** over up to about 4,000 **Readings**. The storage choice shapes every data access path and the privacy posture, so it is hard to reverse.

## Options considered

- **SQLite via `expo-sqlite`**: a relational store bundled with Expo. Date-range queries and averages are natural in SQL, and it scales well beyond the target volume. Schema migrations must be managed by hand.
- **Key-value store (AsyncStorage or MMKV) holding JSON**: the simplest API, but filtering and aggregation happen in memory and the data has no structure or migration story.
- **ORM on SQLite (Drizzle) or WatermelonDB**: typed queries and migrations, at the cost of extra dependencies and concepts that a single-entity app doesn't need.
- **Remote backend or cloud sync**: rejected by the brief's privacy and no-server constraints.

For data-loss protection, the options were Android Auto Backup, CSV export, or neither.

## Decision

- Store all data **only on the device** in **SQLite through `expo-sqlite`**, behind a small repository module, with simple versioned migrations.
- The app has **no server, account, or network access**.
- **Disable Android Auto Backup** (`allowBackup` set to false), so health data is never copied to the cloud by the OS.
- Provide **no export or import** in the MVP.
- Store the **Theme setting** locally on the device as well.

## Consequences

- Maximum privacy and a trivial trust boundary: the only data holder is the app sandbox, protected by the device lock.
- **Accepted risk**: losing, resetting, or replacing the phone permanently loses all **Readings**. CSV export is the first future possibility to reduce this risk.
- Schema changes need a migration step, which is tested against a database holding fictional **Readings**.
- `expo-sqlite` on the web target (used only for E2E tests, see [ADR-0003](0003-quality-tooling.md)) is experimental and needs specific browser support, so web storage behavior may differ from Android.
- Revisit if a sync, multi-device, or export requirement appears.
