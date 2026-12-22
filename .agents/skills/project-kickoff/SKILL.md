---
name: project-kickoff
description: 'Grill the user in structured rounds on global product, domain, and architecture decisions for a new project, then populate PROJECT_BRIEF.md, README.md, docs/glossary.md, docs/architecture.md, and foundational ADRs in docs/adr/. Use when starting, bootstrapping, or framing a new project from an initial idea and general features, or when asked to interview/grill the user to fill core project documentation.'
---

# Project Kickoff: Grill & Populate Core Docs

Turn an initial project idea and general feature list into aligned, non-duplicated foundational documentation by interviewing the user on **global decisions only**, then writing the agreed answers into `PROJECT_BRIEF.md`, `docs/glossary.md`, `docs/architecture.md`, `docs/adr/`, and `README.md`.

## Scope Boundary: Global Decisions Only

Keep every question and edit strictly at the **macro project level**:

- **Ask and record:** problem & context, target users, value proposition, Project goal and success criteria, in-scope vs. out-of-scope features, high-level user journeys, canonical domain terms, privacy/security/platform constraints, macro system components, programming language & framework, UI testing technology, lint/format/type-check tooling and how it is enforced, storage & integration choices, deployment model, and hard-to-reverse architectural trade-offs.
- **Keep out of this workflow:** UI tokens/styling details, field-by-field database schemas, endpoint payload shapes, granular acceptance scenarios, individual lint rules, tool configuration files, and implementation code. Leave unresolved implementation details and unverified commands as explicit `TODO` markers.

## Workflow

### Step 1: Inspect the Workspace Silently

Before asking your first question, check what already exists in the repository:

1. Read `PROJECT_BRIEF.md`, `README.md`, `docs/architecture.md`, `docs/glossary.md`, and `docs/adr/` (including `docs/adr/template.md` if present) when those files exist.
2. Note any decisions already settled and any `TODO` placeholders that remain open.
3. Never ask the user for facts already present in the repository.

**Completion criterion:** Existing templates, settled facts, and open global decision gaps are identified.

### Step 2: Grill the User in Frontier Rounds

Map the missing global decisions as a **decision tree** and work through it in **rounds**:

- **Seed the tree:** If the user has not yet shared the project idea and general features, make Round 1 capture the core problem, target audience, and headline capabilities.
- **Ask only the current frontier:** Ask 3 to 5 independent global questions per round whose prerequisites are already known. Hold downstream questions (for example, storage engine or auth model) until upstream choices (for example, offline vs. cloud, single-user vs. multi-user) are settled.
- **Challenge fuzzy terms immediately:** When the user uses an overloaded or ambiguous domain word, propose a single canonical term and list synonyms to avoid so `docs/glossary.md` stays sharp.
- **Format every question with an opinionated recommendation** phrased so a simple "yes" accepts it:

```markdown
❓ **Q1** - **<Short decision title>**: <Concise trade-off or choice, listing concrete options (A, B, C) when useful.>

➡️ **Recommended**: <Your recommended global decision and a one-sentence reason why.>

---

❓ **Q2** - **<Short decision title>**: <Question body>

➡️ **Recommended**: <Your recommended global decision.>
```

- **Pause after each round** and wait for the user's answers. Recompute the remaining frontier after every reply.

#### Global Decision Checklist

Ensure the rounds cover these six macro areas before closing the interview:

1. **Vision & Scope:** Core problem, target users, Project objective, measurable success criteria, must-have features vs. explicit exclusions.
2. **Domain Language:** Canonical business concepts and misleading synonyms to avoid.
3. **Constraints & Governance:** Mandatory tech/platforms, privacy/compliance rules (e.g., sensitive or health data handling), offline/performance expectations, ownership/licensing.
4. **System Shape:** Application form factor, macro components, external services, data ownership/storage strategy, and target runtime environment.
5. **Stack & Quality Tooling:** Programming language, framework, UI testing technology, linter, formatter, type checking, and enforcement points.
6. **Foundational Trade-offs (ADR candidates):** Choices with real alternatives that are costly to reverse later.

**Completion criterion:** Every branch of the global decision checklist is either answered by the user or intentionally deferred by the user as an open question.

### Step 3: Confirm the Global Decision Summary

Before touching any files, present a compact summary grouped by destination file:

- `PROJECT_BRIEF.md`: vision, users, MVP scope, exclusions, constraints, risks/open questions.
- `docs/glossary.md`: canonical domain terms to define.
- `docs/architecture.md`: system boundary, macro components, technology stack, UI testing approach, convention enforcement, data/storage flow, runtime target.
- `docs/adr/`: exact `NNNN-<slug>.md` files to create: the application stack, the quality tooling (UI testing and convention enforcement), and any other genuine, hard-to-reverse trade-off.
- `README.md`: project name, two-sentence pitch, current stage, high-level capabilities, known prerequisites.

Ask the user to confirm or adjust this summary before writing.

**Completion criterion:** The user explicitly approves writing the documents.

### Step 4: Populate the Documentation Set

Load [references/document-mapping.md](./references/document-mapping.md) and write the files in order:

1. `docs/glossary.md` first, establishing canonical terminology.
2. `PROJECT_BRIEF.md`, using canonical glossary terms.
3. `docs/adr/NNNN-<slug>.md` for each approved foundational ADR (keep `docs/adr/template.md` untouched).
4. `docs/architecture.md`, referencing the brief's constraints and linking to the created ADRs.
5. `README.md`, summarizing the project and linking to all reference docs.

Apply these invariants across every file:

- **Single source of truth:** Put each decision in its authoritative file; summarize and link elsewhere rather than duplicating paragraphs.
- **Honest `TODO`s:** Keep setup, build, run, and test commands in `README.md` as `TODO` until real runnable tooling exists and is verified.
- **Safe examples:** Use only fictional sample data; never write real personal, health, or secret data.
- **Language consistency:** Match the language already used in the repository templates (defaulting to English headings and prose unless the user requests another language).

**Completion criterion:** All five documentation targets are updated or created, internal Markdown links resolve, `docs/adr/template.md` is preserved if present, and any intentionally deferred items are listed as `TODO` or open questions.
