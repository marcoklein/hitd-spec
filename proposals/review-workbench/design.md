# Interactive design review workbench

**Status: Draft for review**

## Goal and scope

Make a HITD design pleasant and fast for a human to review, so alignment happens before code is written. The agent should only have to drop files into the design folder. The human should get a local, interactive surface that shows the design, prototypes, evidence, decisions, open risks, and whether they actually understood the proposal.

In scope: a local review surface, a simple folder contract for agents, a feedback file the agent reads, and an explain-it-back conversation that verifies understanding. Out of scope: a hosted service, replacing Git or pull-request review, prescribing an agent runtime, or approving on the human's behalf.

## Proposed experience

1. The agent works in `hitd/<slug>/` as the specification describes: `design.md` is the entry point, prototypes, evidence, and assets sit alongside it.
2. The human runs one command: `hitd` in a repository or `hitd hitd/<slug>`. The local workbench starts, prints its URL, and opens the browser.
3. The workbench turns the folder into an interactive review:
   - **Overview:** status, size, required sections, approval state, links to every artifact.
   - **Prototypes:** embedded sandboxed previews with a full-tab link and the decision each prototype informs.
   - **Evidence:** cards that separate what was tested from what remains unproven.
   - **Decisions:** options presented as comparable cards; the reviewer selects an option and leaves a comment.
   - **Risks and open questions:** mark each as accepted or blocking, with a note.
   - **Ask the agent:** a chat panel beside the design lets the reviewer ask why an option was chosen, challenge a trade-off, or request a change to the design or a prototype. The agent edits only the design folder; the page reloads when files change.
   - **Explain it back:** a separate design-only chat session receives only the design material (not the implementation) and asks the reviewer to explain who has the problem, why this approach fits, and how we will know it works. It points out gaps and records the reviewer's answers.
4. The workbench writes `review-notes.md` next to `design.md`. The agent reads it before revising the design. Approval remains an explicit human action tied to a Git revision; the workbench can prepare the approval text but never approves by itself.

A clickable mockup of the proposed workbench is in [prototypes/workbench/index.html](prototypes/workbench/index.html). **Look at** the navigation, how decisions and risks become interactive, and the explain-back panel. It uses the Focus timer example as sample data and does not write files. The mockup shows the proposed UI; it does not prove the agent-session integration, sandboxing, or file watching.

## Agent contract: drop files, no manifest

```text
hitd/<slug>/
  design.md                  # human review entry point
  review-notes.md            # written by the review tool; read by the agent
  prototypes/<variant>/index.html
  evidence/<item>.md         # what was tested / what remains unproven
  assets/
```

- File type and location determine how the workbench presents an artifact. No build step, database, or extra config file is required from the agent.
- `design.md` stays the single source of truth. Optional frontmatter (`status`, `approver`, `approved_revision`) can make state explicit, but the document remains readable without it.
- Section headings beginning with words like `Decision`, `Risk`, or `Open question` become interactive cards, and Markdown tables inside a decision section become option choices. Everything else still renders as a normal document with section comments.
- Feedback is Markdown in `review-notes.md` so both the human and the agent can read and version it.

## Simple command line shape

The tool is one small executable or script named `hitd`, started on demand and stopped with Ctrl+C. It has no daemon, database, build step, or configuration file, and reads the design folder directly.

```text
hitd                      # find designs in ./hitd/*/design.md; open the only one or a picker
hitd hitd/<slug>          # open one specific design
hitd --no-open            # print the local URL without launching a browser
```

- Serving files and rendering Markdown/HTML prototypes are the core. Everything else is optional on top.
- The tool writes only `review-notes.md` in the design folder; the user and agent handle Git commits.
- **Explain it back** starts a separate agent session from the workbench, or shows a copyable command if no supported agent is installed. It never shares the implementation context.
- First slice can stop after browser review and `review-notes.md`; prototype embedding and explain-back can land in follow-up slices without changing the folder contract.

## Decision for review: which review surface?

| Option | What it gives | Trade-off |
| --- | --- | --- |
| **A · Local CLI + browser workbench** (recommended) | Live folder discovery, embedded prototypes, interactive notes, launch explain-back. | Needs a running local process and a browser. |
| B · Static exported HTML | Easy to send to another reviewer; no setup. | Stale copy, cannot capture feedback or start a conversation. |
| C · Terminal/editor-only view | Stays in the developer's existing tool. | Weak for visual prototypes, annotations, and teach-back. |

## Decision for review: how explicit should the structure be?

| Option | What it gives | Trade-off |
| --- | --- | --- |
| **A · Conventions first** (recommended) | Agent simply drops files and writes readable headings; zero ceremony. | Unusual headings fall back to plain sections, so some cards are less structured. |
| B · Required manifest or frontmatter schema | Reliable parsing and richer controls. | More work for the agent and easy to get out of sync with the prose. |
| C · Convention first with optional frontmatter | Best of both when the agent wants explicit state. | Slightly more rules to document. |

## Decision for review: chatting with the agent

| Option | What it gives | Trade-off |
| --- | --- | --- |
| **A · Embedded chat via the existing local agent service** (recommended) | Ask questions and request design edits without leaving the workbench; replies stream beside the document and file changes reload live. | More integration work and coupling to one agent runtime; needs a fallback when no service is available. |
| B · Button opens a chat in a new terminal/Herdr tab | Almost no integration code; uses the full existing agent chat UI. | Leaves the design page; reviewer has to copy context back and forth. |
| C · Notes only, no chat | Simplest possible first slice; fully asynchronous. | Slow back-and-forth; not a conversation while reviewing. |

Both options run in a **separate design session**, not the implementing agent's session. The embedded chat is a thin client over the agent's existing local session API, not a second agent runtime. It opens or resumes one design session per design folder. During the design phase that session may edit only `hitd/<slug>/` (design, prototypes, evidence, notes), never production code. The separate Explain-it-back mode sees the design material only and does not edit files. Neither mode can record approval; approval stays an explicit human action. If no agent service is available, the workbench falls back to option B.

## Open questions and risks

- **Does explain-back become a gate or a reflection aid?** Proposal: it never blocks approval, but the reviewer's answers are stored so misunderstandings are visible. A blocking flag is set only by the reviewer.
- **Design session scope:** the chat opened by the workbench is separate from the implementing agent and may edit only the design folder. Proposal: one design session per design folder; Explain-it-back is its own read-only session.
- **Trust boundary:** prototypes are local HTML. The workbench should render them in a sandboxed frame without access to the workbench origin or local files.
- **Risk of false structure:** heading heuristics may misread an unusual design. The fallback is always the readable Markdown document; the workbench must never hide content it could not parse.

**Approval: Pending.** Confirm the three decisions above and whether explain-back should be part of the first slice before implementation.
