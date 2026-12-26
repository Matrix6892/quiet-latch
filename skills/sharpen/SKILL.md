---
name: sharpen
license: CC-BY-4.0
description: Turn a vague request into a testable brief. Use this when the user wants a more precise assignment.
---

# Turn a vague request into a testable brief

Use this when the user wants a more precise assignment. Keep the original goal, constraints and scope. Return a short diagnosis followed by a prompt the user can hand to someone else. Do not execute the brief.

1. Name the overlooked question a specialist would ask. Explain which decision it changes.
2. Identify the closest available evidence, such as original queries, traces or a failing example. Mark any missing input.
3. Choose a concrete method and an independent check. Define the baseline, expected signal and a case that would disprove the result.
4. Write the new prompt in the user's language. Ask for a small comparison where an experiment can decide. Leave value judgments to the user. Make the expected deliverable explicit.

## Example

> Make search better.

Replay the failed queries. Compare the first useful result before and after the change. Flag searches that got worse.

[Quiet Latch skills by Matrix6892](https://github.com/Matrix6892/quiet-latch/tree/main/skills) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
