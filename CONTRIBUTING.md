# Contributing to HITD

HITD is a small, framework-agnostic specification. Contributions are welcome—especially examples that show where the workflow helps and where it creates friction.

## Proposing a change

- **Small clarifications and typo fixes:** open a pull request directly.
- **Changes to requirements or meaning:** start with an issue or a short design note (for example under `proposals/`) that explains the problem, the proposed change, and the trade-off. Link it from the pull request.
- **Examples and prototypes:** keep them small and disposable, and put them beside the design they support, not in production source directories.
- **Tooling:** keep implementations and UI prototypes separate from the normative specification. The spec should stay useful without any particular tool.

## Editing the specification

- `SPEC.md` is the single source of truth. Keep normative requirements in it and avoid duplicating them in other files.
- Use **MUST**, **SHOULD**, and **MAY** deliberately as defined in Section 1.
- Keep the specification concise. Prefer moving details into examples or proposals when they do not need to be requirements.
- Update `CHANGELOG.md` when a change affects the meaning of the specification.
- Keep examples and links working when files move.

## Review

Review changes to the specification for:

- whether the change solves a real alignment or review problem;
- whether it adds ceremony without a clear benefit;
- whether it stays independent of a specific agent runtime, ticket system, or repository layout;
- whether examples and links still match the text.
