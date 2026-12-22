# System architecture

## System boundary

TODO: Describe what the system owns, who interacts with it, and which external systems it relies on. Distinguish current design from proposals.

## Components

| Component | Responsibility | Technology | Dependencies | Interface |
| --- | --- | --- | --- | --- |
| TODO | TODO | TODO | TODO | TODO |

## Quality tooling and conventions

| Concern | Tool and preset | Enforced at |
| --- | --- | --- |
| UI component tests | <Tool or TODO> | <CI> |
| UI end-to-end tests | <Tool or TODO> | <CI> |
| Linting | <Tool and preset or TODO> | <Editor, pre-commit, CI> |
| Formatting | <Tool or TODO> | <Editor, pre-commit, CI> |
| Type checking | <Tool or strict mode or TODO> | <Editor, CI> |

## Data flow and failure handling

TODO: Trace a typical request from input to result. Identify validation, storage, trust boundaries, and recovery steps. Link to the [data model](data-model.md).

## Deployment and operations

TODO: Describe environments, runtime configuration, monitoring, backups, and rollback.

## Security and quality constraints

TODO: Explain how the design meets the [brief's constraints](../PROJECT_BRIEF.md) and how the team verifies them.

## Decisions and open issues

TODO: Link to relevant decision records and list unresolved trade-offs. Use the [ADR template](adr/template.md) for significant decisions.