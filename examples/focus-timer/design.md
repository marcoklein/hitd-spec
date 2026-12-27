# Focus timer

**Status: Draft for review**

## Goal and scope

Help someone focus for 25 minutes and then take a five-minute break. The timer is for one person in one browser tab. Custom durations, session history, and notifications outside the tab are out of scope.

## Intended behavior

1. Select **Start focus** to begin. While time is running, **Pause** freezes the remaining time and **Resume** continues from there.
2. At zero, show **Focus complete**. Leave the timer there until the user chooses **Start break** or **Start another focus session**.
3. If the user starts a break, show a five-minute countdown. When it ends, show **Break complete** and wait for the user to start another focus session.

## Decision for review: When should the break start?

| Option | What happens when focus ends | Trade-off |
| --- | --- | --- |
| [A · Start the break manually](prototypes/manual-break/index.html) **(recommended)** | The timer waits on **Focus complete**. | The end of focus is unmistakable when you return, but starting the break takes a click. |
| [B · Start the break automatically](prototypes/automatic-break/index.html) | The timer immediately counts down the break. | The session flows into the break, but some or all of it may have elapsed before you notice. |

**Try both prototypes.** Open each `index.html` in a browser. Start focus, pause and resume once, then let focus finish. Wait a few seconds before interacting again. Can you tell that focus is over and whether the break has already started? The demos use 10 seconds for focus and 5 seconds for the break so the comparison is quick.

**What the prototypes show.** The controls, states, and transition into the break. They do not establish that the production timer behaves correctly while a background tab is throttled or the device is asleep.

## Open risk and acceptance

The user may miss the exact moment focus ends while the tab is in the background. Accept that missed cue for this release, but require the timer to show the correct state and remaining time when they return. For the recommended manual option, returning after the deadline must show **Focus complete**, with the break still waiting to start. Verify that behavior separately in the implementation.

**Approval: Pending.** Confirm the break-start option and the proposed handling of background tabs before implementing.
