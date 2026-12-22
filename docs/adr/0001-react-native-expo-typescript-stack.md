# ADR-0001: React Native with Expo and TypeScript as the application stack

Status: Accepted

Date: 2026-12-22 | Decision makers: Project owner

## Context

BP Tracker must run on Android now and stay buildable for iPhone later, as stated in the [project brief](../../PROJECT_BRIEF.md). It is a solo personal project developed on a Windows PC without a Mac, and it relies heavily on AI-agent-assisted development. Choosing a framework determines the language, the project structure, and the testing tools, so it is costly to change later.

## Options considered

- **React Native + Expo (TypeScript)**: one codebase for Android and iOS. Expo's managed workflow and EAS cloud builds remove the need for local native toolchains and for a Mac when iOS is wanted. The ecosystem is large and TypeScript tooling is strong. The JS bridge and runtime add some overhead, which is irrelevant at this scale.
- **Flutter (Dart)**: one codebase with excellent rendering consistency. Dart has a smaller ecosystem and less agent familiarity, and an iOS build still needs a Mac or a third-party CI.
- **Native Kotlin + Swift**: the best platform fidelity, but two codebases to write and maintain, and Swift development needs a Mac.
- **.NET MAUI (C#)**: one codebase, with a smaller mobile community and weaker charting and storage options. An iOS build needs a Mac.

## Decision

Use **React Native with Expo (managed workflow) and TypeScript**, with:

- **Expo Router** for file-based navigation.
- Light and dark themes built on React Navigation's theme support with project-owned color tokens and no third-party UI kit.
- **react-native-gifted-charts** for the **Trend** chart.

Android is the only platform built and verified for the PoC. The code must avoid Android-only APIs so an iOS build stays possible.

## Consequences

- One TypeScript codebase. Android release builds come from EAS Build (APK), with no local Android Studio build required.
- iOS stays an option. Installing on an iPhone still requires a paid Apple Developer account, which is tracked as an open question in the brief.
- Staying in the managed workflow limits the app to Expo-compatible libraries. Revisit if a required capability needs custom native code that a config plugin can't cover.
- Expo SDK upgrades become a recurring maintenance task.
