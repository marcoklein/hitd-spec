# Focus timer

**Status: Draft for review · HITD v0.2**

## Goal and scope

Help someone focus for 25 minutes and then take a five-minute break. The timer is for one person in one browser tab. Custom durations, session history, and notifications outside the tab are out of scope.

## Intended behavior

1. Select **Start focus** to begin. While time is running, **Pause** freezes the remaining time and **Resume** continues from there.
2. At zero, show **Focus complete**. Leave the timer there until the user chooses **Start break** or **Start another focus session**.
3. If the user starts a break, show a five-minute countdown. When it ends, show **Break complete** and wait for the user to start another focus session.

## Decision

**When should the break start?** We recommend starting the break manually so users get the full five minutes even if they miss the end of a focus session.

| Option | What happens when focus ends | Trade-off |
| --- | --- | --- |
| [A · Start the break manually](prototypes/manual-break/index.html) **(recommended)** | The timer waits on **Focus complete**. | The end of focus is unmistakable when you return, but starting the break takes a click. |
| [B · Start the break automatically](prototypes/automatic-break/index.html) | The timer immediately counts down the break. | The session flows into the break, but some or all of it may have elapsed before you notice. |

**Try both prototypes.** Open each demo and select **Start focus**. Look away for 16 seconds. The demos use 10 seconds of focus and 5 seconds of break. What can you do when you look back?

**Expected result.** A still offers **Start break**. B already shows **Break complete**. This comparison leaves background tab throttling and device sleep untested.

## Open questions and risks

**Before implementation:** The reviewer chooses A or B and decides whether to accept the risk that users miss the end-of-focus cue in a background tab. Until then, assume A and no background notification.

**Before release:** The implementer verifies the timer state and remaining time after a tab returns to the foreground or a device wakes up. Return six minutes after focus ends. With A, users must still see **Focus complete** and have the full break available. With B, they should see **Break complete**.

**Approval: Pending.** Update the intended behavior and risks to reflect the reviewer's decisions, then obtain approval of that revision.
