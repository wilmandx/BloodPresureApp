# User experience and interface guide

## Users and context

See the [primary journeys](../PROJECT_BRIEF.md). The app is mobile-first, for one adult user on Android; iOS compatibility is intended but unverified. The Expo web build is a test harness only. Support OS font scaling and screen readers, label controls, and meet WCAG AA contrast in both themes.

## Navigation

The app opens on **Home** and uses a three-item bottom tab bar:

| Destination | Purpose | Current state |
| --- | --- | --- |
| Home | Show the app purpose and medical-device disclaimer; start recording a Reading | Disclaimer and Add Reading action are present |
| History | Review saved Readings | Empty placeholder; storage and list are not implemented |
| Settings | Configure app preferences | Empty placeholder; theme selection is not implemented |

The Add Reading action opens a modal. Its Close button and the platform back action return to the previous screen. The modal is currently an empty shell; no form values or unfinished work exist to preserve.

## Screen: Home

Shows the BP Tracker title, a short description, the visible not-a-medical-device disclaimer, and the primary Add Reading action. See the [design system](DESIGN.md).

| State | What the user sees | Available action or recovery |
| --- | --- | --- |
| Empty | Purpose, disclaimer, and Add Reading action | Open the Add Reading shell |
| Loading | Bundled fonts load before the root navigator appears | Wait for local assets |
| Success | Home content and navigation | Use a tab or Add Reading |
| Error or offline | No network-dependent content; font loading errors do not block the root screen | Continue with system fallback fonts |

## Screen: History

The current shell contains an empty-state placeholder. Listing, editing, and deleting Readings are future behavior.

## Screen: Settings

The current shell contains an empty-state placeholder. System/Light/Dark appearance selection and persistence are future behavior.

## Screen: Add Reading

The current modal shell has a Close action and platform back navigation. The Reading form, validation, save behavior, and preservation of entered data on errors are not implemented.

## Visual and content conventions

Use the Stride palette, Barlow typography, 20px screen padding, 48px minimum touch targets, and rounded surfaces documented in [DESIGN.md](DESIGN.md). Dark is the current default; the setting to choose System, Light, or Dark is not implemented yet. Text/background pairs in the current palette meet WCAG AA contrast. The UI is English; units, dates, and locale formatting will follow the project brief when Reading features are implemented.

## Accessibility and responsive checks

Use native accessible controls and explicit labels for actions and tabs. Maintain screen-reader navigation, OS font scaling, visible keyboard focus on web, and layouts that fit narrow phone screens without horizontal scrolling. Check WCAG AA contrast for both color schemes; test on Android before a release. Automated navigation and web smoke coverage currently runs with Playwright, not on native Android.