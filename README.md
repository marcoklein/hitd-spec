# Human in the Design (HITD)

**Design → Code.** A human and an agent develop a design together. The agent starts implementation only after the human approves a specific design revision.

📖 **[Read the HITD v0.2 draft specification → SPEC.md](SPEC.md)**

## What is HITD?

HITD is a workflow for agent-assisted software development. Its central artifact is a human-readable `design.md` that lets a reviewer answer **“Is this what we want to build?”** without reconstructing intent from an implementation diff.

- **Design before code.** Research, questions, sketches, and prototypes can inform the design. Production implementation starts only after approval.
- **Design review.** Teams review goals, behavior, trade-offs, and risks. For material or unclear impact, HITD recommends an independent review by a human or agent.
- **Traceable approval.** The approval record identifies who approved which revision. In a team, changes with material or unclear impact require a second person's approval.
- **Framework-agnostic.** HITD does not prescribe an agent runtime, ticket system, or repository layout. Existing review and merge rules still apply.
- **Reviewed against the design.** Implementation is judged against the approved design, starting with evidence that the agreed behavior works.

## Where it sits

HITD is a spec-first workflow. Like an RFC, the design gives the team a chance to agree on the approach before implementation. The agent handles routine implementation decisions. Each design guides one change and can be archived once it ships.

## Start here

- **[Specification (v0.2 draft)](SPEC.md)**: the normative description of design artifacts, review, approval, versioning, and conformance.
- **[Focus timer example](examples/focus-timer/design.md)**: a short design with two interactive HTML prototypes comparing manual and automatic break starts. Open the prototypes directly in a browser:
  - [Manual break (Option A)](examples/focus-timer/prototypes/manual-break/index.html)
  - [Automatic break (Option B)](examples/focus-timer/prototypes/automatic-break/index.html)
- **[Agent sandbox example](examples/agent-sandbox/design.md)**: two small experiments show why a runtime that works on a server may still need additional isolation.
- **[Feedback from real cases](proposals/feedback-v0.1/design.md)**: the original v0.1 feedback, additional observations from real projects, and how they informed v0.2.
- **[Review workbench proposal](proposals/review-workbench/design.md)**: a draft design for a local `hitd` CLI that turns a design folder into an interactive browser review. A clickable mockup is in [proposals/review-workbench/prototypes/workbench/index.html](proposals/review-workbench/prototypes/workbench/index.html).

## A minimal HITD change

```text
hitd/<feature>/
  design.md
  assets/
  prototypes/
    <variant>/index.html
```

Only `design.md` is required in this layout. Aim for about 100 lines and keep all material decisions in the design. Reviewers can follow links or ask an agent for more detail. Agents can use a separate implementation plan without additional approval.

Record approval in `design.md` or in a review tied to a specific revision. See [SPEC.md](SPEC.md) for the full requirements.

## Repository layout

```text
SPEC.md                     HITD specification
README.md                   entry point and overview
CHANGELOG.md                version history of the specification
CONTRIBUTING.md             how to propose and review changes
examples/                   worked examples
proposals/                  designs, feedback notes, and prototypes (not part of the spec)
```

## Status

HITD is at **v0.2 draft**. The specification is not final; changes should keep it short, testable in practice, and grounded in real design reviews. See [CHANGELOG.md](CHANGELOG.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Apache-2.0. See [LICENSE](LICENSE).
