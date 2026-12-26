---
name: fix-class
license: CC-BY-4.0
description: Stop the same bug coming back. Use this when similar failures recur.
---

# Stop the same bug coming back

Use this when similar failures recur. Keep changes within the user's authorization. For diagnosis alone, return the proposed test and fix.

1. Find the first point where invalid state becomes possible. If earlier fixes failed, state their shared assumption and test it directly.
2. Reproduce the failure with a small, isolated case using synthetic data. Identify at least one neighboring case that must continue to work.
3. State the invariant in one sentence. Prefer a type, schema constraint or single authoritative transition that enforces it. If that is impractical, automate a check with a regression or property test.
4. When authorized to implement, demonstrate the failure on the original and run the same check on the change. Include a counterexample and a normal case. Never report a proposed check as a passed test.
5. Summarize the cause, enforcement point, evidence and any remaining path around the check.

## Example

> Disable the order button after a click.

Replay the same order twice, including a retry after a timeout. Enforce one order per request ID and keep that test.

[Quiet Latch skills by Matrix6892](https://github.com/Matrix6892/quiet-latch/tree/main/skills) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
