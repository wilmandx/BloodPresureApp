# Document Mapping & Authoring Rules

Use this reference during **Step 4** of `project-kickoff` to place every global decision in its single authoritative file.

If a target file already exists in the workspace, preserve its headings and replace resolved `TODO` markers. If a target file does not exist yet, create it using the structure below.

---

## 1. `docs/glossary.md` — Ubiquitous Domain Language

**Owns:** Business and domain concepts unique to this project.
**Excludes:** Technical frameworks, database table schemas, general programming terms.

### Rules
- Define what each concept **is** in 1–2 sentences, not how it is implemented.
- **Bold** references to other glossary terms inside definitions.
- List rejected or ambiguous synonyms on an `_Avoid_:` line.

### Fallback Structure
```markdown
# Glossary: <Domain Name>

## Context

<1–2 sentences describing the business domain where these terms apply.>

## Language

**<Preferred Term>**

<1–2 sentence business definition referencing related **Terms** in bold.>

_Avoid_: <Comma-separated synonyms to avoid>
```

---

## 2. `PROJECT_BRIEF.md` — Product Vision & Scope

**Owns:** Why the project exists, who it serves, what is in/out of Project, business/privacy constraints, measurable success criteria, macro risks, and open product questions.
**Excludes:** Internal component design and non-mandated technology choices (those belong in `docs/architecture.md` and `docs/adr/`).

### Rules
- A technology appears in `PROJECT_BRIEF.md` **only** if it is an external mandate or hard business constraint. Team-selected stack choices go into `docs/architecture.md` and `docs/adr/`.
- Keep user journeys at the macro outcome level (trigger → main flow → outcome), not screen-by-screen wireframes or Given/When/Then specs.
- Record unresolved product questions under `## Open questions` as `- [ ]` items.

### Fallback Structure
```markdown
# Project brief: <Project Name>

Last reviewed: <YYYY-MM-DD>

## Problem and context

<Who experiences the problem, how they handle it today, and why a change matters.>

## Vision and success criteria

<What this Project must demonstrate and what decision it informs.>

| Outcome | Baseline | Target | How and when to measure |
| --- | --- | --- | --- |
| <Outcome> | <Baseline> | <Target> | <Measurement> |

## Users and journeys

<Target user groups and their high-level journeys using terms from docs/glossary.md.>

## Scope

- Essential for the first demonstration: <In-scope capabilities>
- Explicitly out of scope: <Excluded capabilities>
- Future possibilities, not commitments: <Later ideas>

## Constraints

- Budget, timeline, dependencies, and mandatory technologies: <Constraints>
- Privacy, security, data handling, and applicable obligations: <Rules>
- Accessibility, performance, and reliability targets: <Targets>

## Assumptions and risks

| Assumption or risk | Impact if wrong | How to test or mitigate | Owner |
| --- | --- | --- | --- |
| <Item> | <Impact> | <Mitigation> | <Owner or TODO> |

## Open questions

- [ ] <Open decision, owner, and target date if any>
```

---

## 3. `docs/adr/NNNN-<slug>.md` — Architectural Decision Records

**Owns:** Why a significant global technical or boundary trade-off was made.
**Excludes:** Obvious defaults, easily reversible library tweaks, or product scope statements.

### Qualification Bar (All 3 Required)
Create an ADR **only** when the decision is:
1. **Hard to reverse** once code is built around it.
2. **The result of a real trade-off** among viable alternatives discussed during the grill.
3. **Non-obvious without context** to a future contributor or agent.

Typical kickoff ADRs (usually 1 to 4 files): application platform/stack, local-first vs. cloud persistence strategy, authentication/privacy boundary, or external integration architecture.

### Numbering & Template Rules
- Scan `docs/adr/` for existing numbered files (`0001-...`, `0002-...`) and increment sequentially starting at `0001`.
- Never overwrite or delete `docs/adr/template.md`. Copy its section structure without its instructional banner line.

### Fallback Structure
```markdown
# ADR-NNNN: <Short decision title>

Status: Accepted

Date: <YYYY-MM-DD> | Decision makers: <Owner/Team>

## Context

<What global project need or constraint forced this choice now?>

## Options considered

- **Option A:** <Summary and main pros/cons>
- **Option B:** <Summary and main pros/cons>

## Decision

<Chosen option and why it outweighed the alternatives for this project.>

## Consequences

<Benefits, trade-offs accepted, follow-up constraints, and conditions that would trigger revisiting this decision.>
```

---

## 4. `docs/architecture.md` — High-Level System Design

**Owns:** System boundary, macro components and chosen stack, UI testing approach, convention enforcement, high-level request/data flow, trust & privacy boundaries, runtime/deployment model, and links to ADRs.
**Excludes:** Field-level entity schemas (leave for `docs/data-model.md`) and UI layout/tokens (leave for `docs/ui-ux.md` and `docs/design-system.md`).

### Rules
- Distinguish what is **chosen for the project** from what remains **open (`TODO`)**.
- Link directly to each created ADR (`adr/0001-...md`) instead of repeating the full options analysis.

### Fallback Structure
```markdown
# System architecture

## System boundary

<What the system owns, who interacts with it, and which external systems (if any) it depends on.>

## Components

| Component | Responsibility | Technology | Dependencies | Interface |
| --- | --- | --- | --- | --- |
| <Component> | <Macro responsibility> | <Chosen tech or TODO> | <Dependencies> | <User/API/storage boundary> |


## Quality tooling and conventions

| Concern | Tool and preset | Enforced at |
| --- | --- | --- |
| UI component tests | <Tool or TODO> | <CI> |
| UI end-to-end tests | <Tool or TODO> | <CI> |
| Linting | <Tool and preset or TODO> | <Editor, pre-commit, CI> |
| Formatting | <Tool or TODO> | <Editor, pre-commit, CI> |
| Type checking | <Tool or strict mode or TODO> | <Editor, CI> |


## Data flow and failure handling

<High-level path of a core action from input to storage/output, trust boundaries, and failure/offline behavior. Link to data-model.md if present.>

## Deployment and operations

<Target runtime/hosting model, configuration approach, and any backup/rollback expectations known at kickoff.>

## Security and quality constraints

<How the architecture satisfies the privacy, security, and quality constraints in ../PROJECT_BRIEF.md.>

## Decisions and open issues

- Accepted decisions: <Links to adr/NNNN-*.md>
- Open architectural questions: <Remaining TODOs>
```

---

## 5. `README.md` — Two-Minute Entry Point

**Owns:** Project title, concise two-sentence overview, current project stage, high-level capabilities vs. limitations, known prerequisites, setup/test placeholders, documentation index, and ownership/license.
**Excludes:** Detailed product rationale, domain definitions, and architectural trade-offs (link to the reference docs instead).

### Rules
- Set `Current stage` honestly (for example, `Concept / Architecture defined — implementation not started` when no code exists yet).
- Under `Working today`, distinguish implemented features (`None yet — pre-implementation`) from `Planned MVP scope` (linking to `PROJECT_BRIEF.md`).
- **Never invent unverified CLI commands.** Until the project is scaffolded and commands are tested, keep `Getting started` and `Testing` steps marked `TODO`.
- Verify every Markdown link in `## Documentation` points to an existing file in the repository.

### Fallback Structure
```markdown
# <Project Name>

<Two sentences describing the product, its target users, and the problem it solves.>

## Status and available features

- Current stage: <Current stage>
- Working today: <Implemented features, or "Documentation & global architecture defined (pre-implementation)" + brief pointer to planned MVP scope>
- Known limitations: <Current Project boundaries or exclusions>

## Prerequisites

<Known target platform/runtime prerequisites, or TODO if stack setup is pending.>

## Getting started

1. Install dependencies: TODO (add verified command once project is scaffolded).
2. Configure the environment: TODO (variable names only, never credentials).
3. Start the application: TODO (command and expected output).
4. Confirm it works: TODO (one action using fictional data and its expected result).

## Testing

TODO: Add verified commands for focused tests and the full suite once test tooling is initialized.

## Documentation

- [Project brief](PROJECT_BRIEF.md): goals, users, and Project scope.
- [Architecture](docs/architecture.md) and [ADRs](docs/adr/): system design and foundational trade-offs.
- [Glossary](docs/glossary.md): canonical domain terms.

## Ownership and license

<Maintainers, contact/support channel, and license or distribution terms (or TODO).>
```
