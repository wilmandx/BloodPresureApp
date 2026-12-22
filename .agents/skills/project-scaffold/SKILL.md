---
name: project-scaffold
description: 'Create application foundations progressively in any project. Use for project scaffolding, initial setup, design system integration, a home page, navigation, and quality tooling without business features. Explain and verify each step, then wait for confirmation before continuing.'
user-invocable: true
---

# Project Scaffold

Build a minimal, runnable foundation while helping the user understand each step. Adapt to the repository; do not assume a framework, platform, or toolchain.

Prerequisite: the repository already has an AGENTS.md file. Follow its instructions and document references.

## Steps

### 1. Confirm the Plan

Using the existing project decisions, propose the remaining foundation steps and ask for approval before any changes or installations. Do not repeat documentation discovery or reopen settled decisions.

### 2. Initialize the Application

Set up the agreed framework, dependencies, configuration, and smallest runnable entry point. Add only necessary structure. Verify that the application starts and that the compiler or type checker passes when applicable.

### 3. Configure Quality Tools

Configure the linting, formatting, type checking, and test tools specified by the project. Add consistent commands and one minimal startup or render test. Configure local hooks or CI only if required by the agreed workflow. Run the available checks.

### 4. Apply the Design System

Reuse the approved colors, typography, spacing, and essential shared components. Include themes only if required. Respect accessibility and platform conventions. If no design system exists, agree on a minimal visual foundation first. Verify rendering and relevant checks.

### 5. Add Home and Navigation

Create a minimal home page and the agreed menu using shared styles. Navigation may open empty destination shells, but must not implement their future features. Verify startup, navigation, layout, and accessibility with focused tests and visual inspection where available.

### 6. Verify and Hand Over

Run the configured foundation checks. Update the project's README with the current status, prerequisites, verified installation, startup and quality-check commands, and known limitations. Clearly distinguish working foundations from future features and flag anything unverified. Preserve unrelated README content. Summarize the result and how to run the application. Stop; feature implementation requires a new request.