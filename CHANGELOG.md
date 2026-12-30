# Changelog

## v0.2 (Draft)

Based on [feedback from real projects](proposals/feedback-v0.1/design.md).

- Make `design.md` self-contained for approval, including all material decisions.
- Suggest splitting changes where reviewers can approve each part independently.
- Clarify who decides open questions, by when, and what assumptions and blockers apply.
- Keep experimental code and prototypes outside production source directories. Describe what the evidence establishes and what remains unproven.
- Allow optional implementation plans and designs in other repositories.
- Recommend independent review for changes with material or unclear impact.
- Require implementation review against the approved design.
- Define conformance against all applicable MUST requirements.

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
