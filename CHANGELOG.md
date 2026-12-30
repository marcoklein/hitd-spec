# Changelog

## v0.2 (Draft)

- Incorporate [feedback from real cases](proposals/feedback-v0.1/design.md): the original v0.1 feedback and observations from product, operations, and infrastructure design work.
- `design.md` MUST stand on its own for approval. Linked material is available for deeper questions.

- Designs can be split when parts can be reviewed and approved independently.
- Open questions identify who decides, by when, what is assumed until then, and any blocked stage.
- Small experiments and prototypes can inform the design before approval. Prototypes MUST stay outside production source directories. Leaving a full implementation unmerged does not make it a prototype. Evidence SHOULD explain findings and limits.
- Optional agent plans need no separate approval. Material decisions belong in the design.
- For changes with material or unclear impact, a reviewer or agent who did not help develop the design SHOULD independently review `design.md` before approval.
- Designs may live in another repository when the implementation pull request points to the approved revision.
- A blocking issue is resolved or explicitly accepted by the designated decision-maker before the work it blocks (build, merge, or release) starts.
- Conformance covers all applicable MUSTs, including assessing the implementation against the approved design.

## v0.1 (Draft)

- Initial HITD specification: Design → Code, the `design.md` artifact, design review, placement and versioning, approval and team collaboration, implementation review, and conformance.
- Added the Focus timer example with manual- and automatic-break prototypes.
- Added a "Motivation" section: review sits above the code diff and above the implementation-heavy agentic plan.
- Tightened the prose across the specification.
- Moved the inspiration notes out of Conformance into a `See also` section and added QRSPI and HumanLayer's impact hierarchy.
- Normative sentences now lead with **MUST**, **SHOULD**, or **MAY**. Added the HumanLayer repositories to `See also`.
- Condensed Motivation to one paragraph.
- Added the review workbench proposal and interactive mockup under `proposals/`.
- Added the `Where it sits` section to the README and a one-sentence positioning in Scope: design-gated, spec-first, not in-loop steering or human-centred design.
- Spec recommends consistent section headings; conformance now states that only violated MUSTs are non-conformant.
- Review workbench proposal clarifies the design-session scope and what the mockup does and does not prove.
