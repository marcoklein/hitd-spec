# Human in the Design (HITD)

**Version 0.2 · Draft**

Human in the Design (HITD) is a workflow for agent-assisted software development: **Design → Code**. The agent develops a design with the human, who reviews and shapes the proposed change. After the human approves the design, the agent implements it in production code.

## Motivation

Reviewing an agent's code diff asks whether the implementation is correct. The risky choices are made earlier, so HITD moves the review up to a short design that states the goal, intended behavior, decisions and risks, and makes human approval of that design the gate for implementation. Code is the solved part: once the design is agreed, the agent can write it. The same higher-level artifact makes team alignment easier. A team agrees on the design the way it already agrees on architecture or UI, and the details are handled by the agentic system.

## 1. Scope

HITD specifies what the human reviews, how the design is approved, and which revision governs the implementation. Research, questions, sketches, and experiments can inform the design. They are optional and do not need separate artifacts.

HITD does not prescribe an agent runtime, ticket system, or repository layout. Existing code-review and merge requirements still apply.

HITD is a design-gated, spec-first workflow: the design guides one change and is archived once it ships, and the human gate is approval of a design revision before implementation begins.

In this specification, **MUST** marks a requirement, **SHOULD** marks a recommendation, and **MAY** marks an option.

## 2. Design artifact

**MUST** A HITD change has a single review entry point named `design.md`. It is written for human readability.

**MUST** A reviewer can understand the proposed change and its implications from `design.md` and the material it links, without reading an implementation diff or production code.

**MUST** The design makes clear:

| Topic | What reviewers need to know |
| --- | --- |
| Goal and scope | What problem does the change solve, for whom, and what is out of scope? |
| Intended behavior | What changes for users or systems, and how will we know it works? |
| Key decisions | What approach is proposed, why, and which trade-offs or alternatives matter? |
| Open questions and risks | What still needs a decision, who answers it, what do we assume until then, and what does it block (build, merge, or release)? What remains uncertain? |

**MUST** The design states **Goal and scope** and **Intended behavior**. For **Key decisions** and **Open questions and risks**, it either states the relevant content or says that none apply.

**SHOULD** The design is about 100 lines and stays under 200 unless the decision needs more. Supporting material sits next to the document, and the design points reviewers to the parts that matter. When a part of the change is useful on its own, split it into a separate design.

**MAY** The design marks how sure a claim is: read in the code, reproduced, or assumed.

**SHOULD** Section headings use these names: **Goal and scope**, **Intended behavior**, **Decision** (or **Key decisions**), and **Open questions and risks**. Readers, agents, and tools can then find them reliably.

**MAY** The design uses user flows, diagrams, screenshots, interactive prototypes, or proof-of-concept evidence. For each supporting artifact, it says what the reviewer should look at and which decision it informs.

**SHOULD** Proof-of-concept evidence says what was tested and what remains unproven.

**MAY** Prototypes are built before approval. They stay small, disposable, and outside production source directories. A full build of the plan as a test, without merging it, counts as a prototype.

**MAY** A change has a separate plan for agents, describing the build steps. It is not part of the human review and needs no approval. If the plan and the design differ, the design applies.

Approving a design informed by a prototype does not make the prototype production code.

## 3. Design review

Design review is the primary team review in HITD. Reviewers align on behavior, decisions, trade-offs, and risks at the level of the design, not through line-level review of the implementation.

**SHOULD** The agent resolves anything it can look up or test.

Decisions that require judgment go to the human, with a recommendation and the trade-off where useful. Resolve decisions that other choices depend on first. When talking through a question cannot settle it, a small prototype, diagram, or experiment gives the human something concrete to review.

**SHOULD** Before approving, the reviewer can explain the design in their own words: **Who has the problem? Why does this approach fit? How will we know it works?**

**SHOULD** Before a material change is approved, a reviewer or agent that did not take part in the design's reasoning checks the design independently.

**SHOULD** Decisions reached in conversation or review comments are recorded in the design, so the approved version stands on its own.

## 4. Placement and versioning

**MUST** The design is versioned. It is committed to the pull request that will later contain the implementation, submitted as a separate design pull request, or kept in another repository. Unless the design lives in the implementation pull request, the implementation pull request points to the approved revision.

One possible layout:

```text
hitd/<feature>/
  design.md
  assets/
  prototypes/
    <variant>/index.html
```

Directory names, ticket IDs, date prefixes, and templates are repository conventions.

**MAY** Hosted previews make review easier.

**MUST** The material the approval depends on remains traceable to the versioned design.

**MAY** Designs are archived or removed from the active tree once the change ships or is abandoned.

**MUST** Archiving keeps the approved revision traceable through Git history or the archive.

A design is not a system specification, so link to it from the work item or pull request instead of maintaining it as reference documentation.

**SHOULD** Decisions that outlive the change go into the team's lasting docs, such as architecture decision records.

## 5. Approval and team collaboration

**MUST** Production implementation starts only after human approval.

**MUST** The approval identifies who approved the design and which revision they approved. It is recorded in `design.md` with the approver and date, where the commit recording the approval identifies the revision, or in a review that explicitly approves the design at a specific revision.

- **Low and well-understood impact: MAY** The person responsible for the change approves it if team rules allow. The team can then review the implementation starting from the approved design.
- **Material or unclear impact in a team: MUST** A second person approves the design before implementation starts.

**MAY** Open risks remain at approval.

**MUST** The design separates risks the approver accepts from issues that still block implementation, and says for each blocking issue what it blocks: build, merge, or release.

**MUST** A blocking issue is resolved or explicitly accepted before the work it blocks starts.

Routine implementation decisions stay with the agent as long as they fit the approved design.

**MAY** Non-material edits to the design go without a new approval, as long as the approved revision stays identifiable.

**MUST** If implementation reveals a material change to the agreed behavior, scope, or basis for accepting a risk, the revised design is approved before affected work continues.

## 6. Implementation review

The approved design is the reference for judging the result.

**SHOULD** Implementation review starts from the design and from evidence that the agreed behavior works: a test result, a screenshot, a reproducible scenario.

Look at implementation details only where risks remain, evidence is missing, or the result diverges from the design.

## 7. Conformance

A change conforms to HITD v0.2 when its design artifact meets the requirements in Section 2, the design is versioned, human approval is tied to a specific design revision before production implementation, and any material design change is approved before affected work resumes. The implementation is assessed against that approved design.

A change is non-conformant when a **MUST** in Section 2 is violated or approval is not tied to a specific revision. Deviations from a **SHOULD** are acceptable when justified.

## See also

- [Open Knowledge Format (OKF)](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md): the spec format that inspired this document. It defines a Markdown-and-frontmatter format for agent-maintained knowledge; HITD uses the same document shape for a different kind of artifact and leaves the schema to the team.
- [Matt Pocock's `grill-me`](https://github.com/mattpocock/skills/blob/main/docs/productivity/grill-me.md): the questioning technique the design conversation draws on.
- [QRSPI](https://github.com/matanshavit/qrspi): the flow that broke agent work into Questions, Research, Structure, Plan, Implement. HITD is the design phase of that flow, pulled out and made the review gate.
- [HumanLayer: Advanced Context Engineering for Coding Agents](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents): the source of the impact hierarchy behind that choice. A bad line in a design costs far more than a bad line of code, so review belongs where it has the most leverage.
- [HumanLayer: 12-Factor Agents](https://github.com/humanlayer/12-factor-agents): the article that first framed agents around context engineering.
