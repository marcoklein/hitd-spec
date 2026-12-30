# Human in the Design (HITD)

**Version 0.2 · Draft**

Human in the Design (HITD) is a workflow for agent-assisted software development: **Design → Code**. A human and an agent develop a design together. The agent implements the change once the human approves a specific design revision.

## Motivation

Many consequential decisions are made before anyone writes code. HITD brings human review to that point. A short design makes the intended behavior, trade-offs, and risks explicit while the approach is still easy to change.

## 1. Scope

HITD specifies what the human reviews, how approval is recorded, and which revision governs implementation. Each design covers one change. Research, sketches, and experiments are optional and need no separate artifacts.

HITD does not prescribe an agent runtime, ticket system, or repository layout. Existing code-review and merge requirements still apply.

In this specification, **MUST** marks a requirement, **SHOULD** marks a recommendation, and **MAY** marks an option.

## 2. Design artifact

**MUST** Each change has a single, human-readable review entry point: `design.md`.

**MUST** `design.md` stands on its own for approval. It explains the proposed change and its implications and summarizes the evidence the decision depends on.

**MUST** Cover all four topics below. If **Key decisions** or **Open questions and risks** does not apply, say so explicitly.

| Topic | What reviewers need to know |
| --- | --- |
| Goal and scope | What problem does the change solve, for whom, and what is out of scope? |
| Intended behavior | What changes for users or systems, and how will we know it works? |
| Key decisions | What approach is proposed, why, and which trade-offs or alternatives matter? |
| Open questions and risks | What remains uncertain? Who decides each open question, and by when? What do we assume until then? What blocks implementation, merge, or release? |

**SHOULD** Aim for 100 lines. Stay under 200 unless the change warrants more.

If a change is hard to review as a whole, consider splitting it where reviewers can approve each part independently.

**SHOULD** Use the topic names above as section headings. For a single decision, use **Decision** or **Key decisions**.

**MAY** The design links to supporting material such as diagrams, prototypes, or test results.

**MAY** Before approval, teams test assumptions with small, disposable experiments or prototypes.

**MUST** Keep experimental code and prototypes outside production source directories. A full implementation requires prior approval even if it is never merged.

**SHOULD** Describe what was tested, what was learned, and what remains unproven. For example, distinguish observations in code from test results and assumptions.

**MAY** Agents use a separate implementation plan. HITD requires no human review or approval of the plan.

**MUST** The design contains all material decisions. The approved design takes precedence over any implementation plan.

## 3. Design review

Design review is the primary team review in HITD. Reviewers assess the proposed behavior, decisions, trade-offs, and risks.

**SHOULD** The agent answers questions it can resolve through research or testing.

Bring judgment calls to the human with a recommendation and relevant trade-offs. Settle decisions that other choices depend on first. If discussion stalls, try a diagram, prototype, or experiment.

**SHOULD** Before approving, the reviewer can explain the design in their own words: **Who has the problem? Why does this approach fit? How will we know it works?**

**SHOULD** For changes with material or unclear impact, get an independent review of `design.md` before approval. The reviewer can be a human or agent who did not help develop the design.

**SHOULD** Record decisions from conversations and review comments in the design.

## 4. Placement and versioning

**MUST** The design is versioned. Each implementation pull request that does not contain the design links to the approved revision.

**MAY** The design lives in a separate pull request or repository.

One possible layout:

```text
hitd/<feature>/
  design.md
  assets/
  prototypes/
    <variant>/index.html
```

Directory names, ticket IDs, date prefixes, and templates are repository conventions.

**MAY** Teams host previews for review.

**MUST** Supporting material used for approval remains traceable to the approved design revision.

**MAY** Designs are archived or removed from the active tree once the change ships or is abandoned.

**MUST** Archiving keeps the approved revision traceable through Git history or the archive.

**SHOULD** Record decisions that outlive the change in long-term documentation, such as architecture decision records.

## 5. Approval and team collaboration

**MUST** Production implementation starts only after human approval.

**MUST** Approval identifies the approver and the approved design revision. Record approval in one of two ways:

- In `design.md`, with the approver and date. The commit recording approval identifies the revision.
- In a review that explicitly approves a specific design revision.

**MAY** For changes with low, well-understood impact, the person responsible for the change approves the design if team rules allow.

**MUST** For changes with material or unclear impact, teams obtain a second person's approval before implementation starts. An agent review cannot replace this approval.

**MAY** Reviewers approve a design with unresolved risks.

**MUST** The design distinguishes accepted risks from unresolved blockers and identifies the stage each blocker prevents: implementation, merge, or release.

**MUST** Before a blocked stage begins, the team resolves the issue or the designated decision-maker explicitly accepts the risk.

Routine implementation decisions stay with the agent as long as they fit the approved design.

**MAY** Teams make non-material edits without renewed approval if the approved revision remains identifiable.

**MUST** If the agreed behavior, scope, or basis for accepting a risk changes materially, obtain human approval of the revised design before affected work continues.

## 6. Implementation review

**MUST** The implementation is assessed against the approved design.

**SHOULD** Start with the approved design and evidence that the agreed behavior works, such as test results, screenshots, or a reproducible scenario.

Look at implementation details only where risks remain, evidence is missing, or the result diverges from the design.

## 7. Conformance

A change conforms to HITD v0.2 when it meets all applicable **MUST** requirements. Deviations from a **SHOULD** are acceptable when justified.

## See also

- [Open Knowledge Format (OKF)](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md): the inspiration for this specification's format.
- [Matt Pocock's `grill-me`](https://github.com/mattpocock/skills/blob/main/docs/productivity/grill-me.md): the questioning technique the design conversation draws on.
- [QRSPI](https://github.com/matanshavit/qrspi): the workflow whose design phase inspired HITD.
- [HumanLayer: Advanced Context Engineering for Coding Agents](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents): why early design decisions deserve close review.
- [HumanLayer: 12-Factor Agents](https://github.com/humanlayer/12-factor-agents): context engineering for agents.
