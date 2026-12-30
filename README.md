# Human in the Design (HITD)

**Design → Code.** The agent and the human agree on a change through a design written for human review. The agent implements the change only after the human approves that design and which revision they approved.

📖 **[Read the HITD v0.2 draft specification → SPEC.md](SPEC.md)**

## What is HITD?

HITD is a workflow for agent-assisted software development. Its central artifact is a human-readable `design.md` that lets a reviewer answer **“Is this what we want to build?”** without reconstructing intent from an implementation diff.

- **Design before code.** Research, questions, sketches, and prototypes can inform the design. Production implementation starts only after approval.
- **Built for human alignment.** The design covers goal and scope, intended behavior, key decisions and trade-offs, and open questions and risks. Prototypes, screenshots, diagrams, and proof-of-concept evidence can sit beside it.
- **Team review is design review.** Teams align on a higher-level artifact (intended behavior, decisions, trade-offs, evidence, open risks) rather than primarily reviewing an implementation diff. Implementation details are examined only where risks remain, evidence is missing, or the result diverges from the design.
- **Approval is traceable.** Approval identifies who approved which design revision. Material or unclear impact in a team needs a second approver.
- **Framework-agnostic.** HITD does not prescribe an agent runtime, ticket system, or repository layout. Existing review and merge rules still apply.
- **Reviewed against the design.** Implementation is judged against the approved design, starting with evidence that the agreed behavior works.

## Where it sits

HITD is a design-gated, spec-first workflow. In spec-driven development terms it is spec-first: the design guides one change and is archived once it ships, rather than maintained as living documentation alongside the code. It keeps one gate, on the design itself, and leaves implementation details to the agent. That makes it closer to an RFC or design-doc process (write a document, review it, then build) than to a multi-phase SDD pipeline, and the human gate is an approval of the design revision rather than in-loop steering of agent actions. It is also not human-centred design: HITD's human is the reviewer, not the end user.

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

`design.md` is the single review entry point and aims for about 100 lines, generally staying under 200. Supporting material sits beside it and is linked from the design. A separate build plan for agents is optional and not part of the human review. Approval and the approved revision are recorded in `design.md`, tied to Git history, or in a review that explicitly approves a specific revision. See [SPEC.md](SPEC.md) for the full requirements.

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
