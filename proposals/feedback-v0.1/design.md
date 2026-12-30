# Feedback from real cases: HITD v0.1 to v0.2

**Status:** Incorporated into the v0.2 draft · Not part of the specification

## Goal and scope

A team used HITD v0.1 on a large, high-impact change: a new service, several
systems, and money and goods at stake. The change had 29 decisions and roughly
30 agent build steps. They finished the design and reviewed it with the
specification, but had not built it yet. That case prompted the original
proposals below. We then compared the draft with additional design and review
artifacts from three projects.

The resulting changes are in the v0.2 draft of `SPEC.md`, with a changelog
entry.

## What worked in the original case

- One `design.md` as the only entry point. It forced decisions out of the
  appendices: at one point 16 of 29 decisions were not in the document the
  human read.
- Reviewing decisions and trade-offs instead of code is the right level.
- Tying approval to a revision is needed. There was no approval step until the
  team compared its design with the specification.

## Original proposed changes, most important first

### 1. Say when to split a design

29 decisions did not fit in 200 lines; the design ended at 279 lines.

**Proposed:** Add a **SHOULD** in Section 2: split a design when a part is
useful on its own. Keep the 200-line target as a guideline.

### 2. Open questions need an owner, an assumption, and a deadline

"Blocking or not" is too coarse. The team needed to know who answers, what
they assume until then, and what the question blocks: build, merge, or
release.

**Proposed:** Extend the **Open questions and risks** row of the table in
Section 2 so a reviewer can tell who answers, what is assumed in the meantime,
and what the question blocks (build, merge, or release). Keep this as
description of what reviewers need, not as a mandatory form field. Section 5
can refer to these levels when it separates blocking issues from accepted
risks.

### 3. Name the plan for agents

The specification goes from design straight to code. Large changes need a
build plan in between.

**Proposed:** Add a **MAY** in Section 2 or Section 5: a change MAY have a
separate plan for agents. It is not part of the human review, and does not
need approval. If plan and design differ, the design applies.

### 4. Allow the design to live in another repository

"Same repository" does not fit changes across several repositories or a
separate knowledge repository.

**Proposed:** Relax the placement **MUST** in Section 4. The design may live in
another repository when the implementation pull request links to the approved
revision and that revision stays traceable. The current requirement stays the
default.

### 5. Recommend an independent check before approval

A second agent that did not know the first one's reasoning found 12 issues in
the design.

**Proposed:** Add a **SHOULD** in Section 3: before approval of a material
change, an independent reviewer or agent that did not take part in the design's
reasoning reviews the design.

### 6. Mark how sure a claim is

A reviewer cannot see the difference between a claim read in the code, a claim
that was reproduced, and an assumption.

**Proposed:** Add a **MAY** in Section 2: decisions or evidence may mark each
claim as read in the code, reproduced, or assumed.

## Original open question: prototype or implementation?

The team wants to let agents build the full plan once as a test, without
merging. The specification only allows small, disposable prototypes before
approval.

**Proposed discussion:** The boundary may be merge, not size. A prototype is
not merged and stays outside production source directories. A full build of
the plan that is not merged and not treated as production code would then be a
dry run or pre-production prototype. If this is accepted, it changes the
meaning of Section 2 and needs a changelog entry.

## Additional evidence from real projects

These observations come from existing design, review, and verification notes.
We did not rerun tests or audit every approval.

- [Product UI](product-ui.md): review UI decisions in context and verify the working behavior separately.
- [Operations software](operations-software.md): split the review and identify which stage each open issue blocks.
- [Server infrastructure](server-infrastructure.md): record what a prototype establishes and what remains unproven.

## What not to add

Mandatory sections for security, logging, or money. An optional checklist for
high-impact changes is enough; the strength of the specification is that it is
short.

## Decision

The [v0.2 draft](../../SPEC.md) adapts the feedback as follows:

- Splitting is a review suggestion. Teams decide which parts need a shared decision.
- Open questions include who decides, by when, interim assumptions, and any blocked stage.
- Agents can use a separate implementation plan. All material decisions stay in the design.
- Cross-repository designs retain a link to the approved revision.
- Independent review is recommended for changes with material or unclear impact. Evidence labels are optional.
- Small experiments test assumptions before approval, as in the [agent sandbox](../../examples/agent-sandbox/design.md). Experimental code and prototypes stay outside production source directories. An unmerged implementation still requires prior approval.
- No mandatory sections for security, logging, or money were added.
