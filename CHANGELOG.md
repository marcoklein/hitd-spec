# Changelog

## v0.2 (Draft)

- Incorporated feedback from a real case on v0.1 (`proposals/feedback-v0.1/design.md`):
- Designs SHOULD split when a part is useful on its own.
- Open questions state who answers, what is assumed until then, and what they block (build, merge, or release).
- Designs MAY mark how sure a claim is: read in the code, reproduced, or assumed.
- A full build of the plan as an unmerged test counts as a prototype.
- Changes MAY have a separate plan for agents; it is not part of human review, and the design applies if they differ.
- A reviewer or agent that did not take part in the design's reasoning SHOULD check material designs independently before approval.
- Designs may live in another repository when the implementation pull request points to the approved revision.
- A blocking issue is resolved or accepted before the work it blocks (build, merge, or release) starts.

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
