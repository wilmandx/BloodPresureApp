# Project brief: BP Tracker

Last reviewed: 2026-12-22

## Problem and context

An adult who monitors their blood pressure at home takes cuff measurements regularly but has no convenient, private place to keep them. Paper notes and the cuff's own memory are hard to review over time, and many existing apps require an account, send data to a server, or add clinical features that aren't wanted. BP Tracker is a personal tool: a simple app that keeps every **Reading** on the phone and makes the **History** and **Trend** easy to see.

## Vision and success criteria

This proof of concept must show that a small, private, offline app is useful enough to replace the current ad-hoc tracking. It answers one question: is the tool worth continuing, for example by adding export or an iPhone build?

| Outcome | Baseline | Target | How and when to measure |
| --- | --- | --- | --- |
| App runs on the owner's phone | No app | Installed on the owner's Android phone from an EAS Build APK | Manual check at the first release |
| Recording a **Reading** is fast | Paper or cuff memory | Under 30 seconds from opening the app to a saved **Reading** | Timed manual check on the device |
| Data persists locally | N/A | All **Readings** still present after an app restart and a device reboot | Manual and E2E check at each release |
| Tool is actually used | N/A | **Readings** recorded regularly over 4 consecutive weeks | Owner review of the **History** after 4 weeks |

## Users and journeys

**Single home user**: one adult per device, with no profiles, no sharing, and no sign-in.

- **Record a Reading**: after measuring with the cuff, the user opens the app, enters the **Systolic**, **Diastolic**, and optional **Pulse** and note, adjusts the date and time if needed, and saves. Values outside the **Plausible range** are rejected with an explanation.
- **Review the History**: the user scrolls the reverse-chronological **History** and edits or deletes a **Reading** entered by mistake.
- **Check the Trend**: the user picks a **Period** (7 days, 30 days, 90 days, or All) and sees the chart and the **Period averages**.
- **Change the appearance**: the user switches the **Theme setting** between System, Light, and Dark. The choice persists.

## Scope

- Essential for the first demonstration: adding, editing, and deleting **Readings**; the **History**; the **Trend** with **Period averages**; the **Theme setting** (System, Light, Dark); **Plausible range** validation; a visible "not a medical device" disclaimer.
- Explicitly out of scope: authentication and accounts; any server, cloud sync, or network calls; clinical classification (for example guideline categories) and alerts; data export and import; multiple profiles or caregiver sharing; localization (the UI is English only); iOS builds and distribution; reminders and notifications.
- Future possibilities, not commitments: CSV export through the share sheet (first candidate); an iPhone build; guideline-based categories; measurement reminders; localization.

## Constraints

- Budget, timeline, dependencies, and mandatory technologies: personal project with no budget. Android is the only verified platform, and the codebase must stay iOS-compatible so an iPhone build remains possible. Developed on Windows. No paid services are required.
- Privacy, security, data handling, and applicable obligations: health data never leaves the device. The app makes zero network calls (no analytics, crash reporting, or ads), and OS-level backup (Android Auto Backup) is disabled. Protection relies on the device screen lock, with no in-app PIN or encryption. The app is not a medical device and makes no diagnosis or recommendation, and it says so in the UI. Use only fictional data in examples, tests, and screenshots.
- Accessibility, performance, and reliability targets: supports OS font scaling and screen readers (every control labelled), with WCAG AA contrast in both Light and Dark themes. Cold start under 2 seconds, and the **History** and **Trend** stay responsive with 5 years of data (about 4,000 **Readings**) on a mid-range Android phone. Units are fixed to mmHg and bpm, and dates and numbers follow the device locale.

## Assumptions and risks

| Assumption or risk | Impact if wrong | How to test or mitigate | Owner |
| --- | --- | --- | --- |
| Accepted risk: a lost, reset, or replaced phone permanently loses all **Readings** (no export, no OS backup) | Full loss of the tracking history | Accepted for the PoC. CSV export is the first future possibility. | Owner |
| The E2E tests run Playwright against the Expo web build rather than the native Android app | Native-only defects (storage, gestures, OS theme) go uncaught by E2E | Add a manual Android smoke check to every release. Revisit the E2E tool if native defects slip through. See [ADR-0003](docs/adr/0003-quality-tooling.md). | Owner |
| iOS compatibility is assumed but never built or verified | Extra work when an iPhone build is wanted | Avoid Android-only APIs. Verify when the Apple account question is resolved. | Owner |
| A manual-entry app is used consistently enough to be worth it | The PoC is abandoned | Four-week usage check (see success criteria) | Owner |

## Open questions

- [ ] Get a paid Apple Developer account to install on iPhone? (owner; decide after the 4-week usage check)
- [ ] Exact **Plausible range** bounds. Starting proposal: Systolic 50–300, Diastolic 30–200, Pulse 30–250, Systolic greater than Diastolic. (owner; define in the [data model](docs/data-model.md))
