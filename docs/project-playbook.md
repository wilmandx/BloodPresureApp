# Project Playbook: Documenting and Evolving the Project

This internal guide explains where to find information, where to update it, and how to work with AI agents. It is for everyone on the team, including new contributors.

**Keep a single source of truth for each topic.** You can summarize information elsewhere, but link to the authoritative document for details. If two documents disagree, clarify the rule with the team before changing the product.

## What goes where?

| Question | Source of truth | What to include |
| --- | --- | --- |
| How do I get started and run the project? | `README.md` | Brief overview, project status, available features, prerequisites, setup, run and test commands, and useful links. |
| Why are we building this product, and for whom? | `PROJECT_BRIEF.md` | Problem, target users, goals, scope, and success criteria. |
| How does our team work? | `docs/project-playbook.md` | Documentation conventions, workflow, and pre-release checks. |
| What instructions should AI agents follow? | `AGENTS.md` | Which documents to read for each task, coding conventions, constraints, and required checks. |
| How should the product behave? | `openspec/specs/` | Current requirements and testable scenarios, grouped by feature. |
| What changes are we proposing? | `openspec/changes/` | Proposal, changes to existing specifications, design notes when needed, and implementation tasks. |
| How does the system work? | `docs/architecture.md` | Components, responsibilities, data flows, dependencies, and technical constraints. |
| Why did we make this technical decision? | `docs/adr/` | One architecture decision record (ADR) per significant decision: context, options, decision, consequences, and status. |

## Proposed project structure

This is a suggested layout, not a list of existing files. Create each document when you have useful information to put in it.

```text
/
├── README.md
├── PROJECT_BRIEF.md
├── AGENTS.md
├── docs/
│   ├── project-playbook.md
│   ├── architecture.md
│   ├── data-model.md
│   ├── DESIGN.md
│   ├── glossary.md
│   └── adr/
│       └── 0001-storage-choice.md
├── openspec/
│   ├── config.yaml
│   ├── specs/
│   └── changes/
├── src/
└── tests/
```

Start the project brief, then write a short README and instructions for AI agents. Document the architecture as decisions take shape. Add `data-model.md` for entities and relationships, `DESIGN.md` for interface conventions, and `glossary.md` for domain terms that need clarification.

## README or project brief?

The **README** should give a newcomer a two-minute overview of what works today and how to try it. Distinguish available features from future ideas. Include only commands you have verified. Link to the brief for the product vision and to the specifications for detailed rules.

The **project brief** helps the team decide whether a proposal addresses a real project need. Answer these questions when writing it:

1. **Context and problem:** What problem are we solving, and for whom?
2. **Vision and goals:** What improvement do we expect? How will we measure the success of the Project?
3. **Main user journeys:** What should each type of user be able to accomplish?
4. **Scope:** What must the first version demonstrate? What are we explicitly excluding?
5. **Constraints:** Which privacy, security, accessibility, or performance requirements shape the project?
6. **Uncertainties:** Which assumptions should we test, which risks should we monitor, and which questions remain open?
7. **Future opportunities:** What might we explore later without committing to it for the first version?

If a particular technology is mandatory, list it as a constraint in the brief. If the team chooses it, document it in the architecture and write an ADR if the decision is significant.

## How do we handle a change?

1. **Confirm the need.** Check the brief and scope. If the request expands the scope, get the team's approval and update the brief.
2. **Describe the expected behavior.** Read the relevant specifications. If using OpenSpec, prepare the change in `openspec/changes/` and define the scenarios that will verify it.
3. **Review technical decisions.** Consult the architecture and relevant ADRs. If a new decision has lasting implications, record the alternatives and consequences.
4. **Implement and test.** Make the change and verify the agreed scenarios. Report anything you could not test.
5. **Review and finalize.** Compare the result with the scenarios, update the affected documents, then sync the specifications and archive the change according to the team's OpenSpec workflow.

If the team adopts OpenSpec, avoid duplicating its requirements in `docs/requirements.md`. Without OpenSpec, that file can serve as the source of truth for requirements and acceptance criteria.

## How do we work with AI agents?

Use `AGENTS.md` to tell agents when to consult each document. For scope changes, read the brief. For behavior changes, review the specifications and the active change proposal. For storage changes, consult the data model and relevant ADRs.

When assigning a task to an agent, state the expected result, constraints, and checks. For example:

> After a user saves a valid reading, show it in the history with its date and time. Keep the existing storage format. Add a test for this scenario and report anything you could not verify.

The team remains responsible for approving business decisions and reviewing proposed changes.

## Example: Blood pressure history

This example shows where each piece of information belongs. It does not define the features or architecture of the project.

| Document | Example wording |
| --- | --- |
| README | Users can view their past blood pressure readings. |
| Project brief | Help people track how their blood pressure changes over time. |
| Specification | When a user saves a valid reading, it appears in the history with its date and time. |
| Architecture | A local storage service saves and retrieves readings. |
| Data model | Each reading includes an ID, systolic and diastolic pressure, pulse, and a timestamp. |
| Technical decision | The team chose local storage so users can view their readings offline. |
| Agent instructions | Run the persistence tests after any change to storage. |

## Before you finish

- [ ] Verify the expected scenarios or document any gaps in verification.
- [ ] Update the relevant reference documents to reflect the change.
- [ ] Check that the README is still accurate if commands or available features have changed.
- [ ] Use only fictional data in examples, never real health data.
- [ ] Check that the intended audience can access all newly linked documents.

Update this guide when the team changes how it works. If only the product changes, update the relevant reference document instead.