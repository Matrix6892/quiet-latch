# Quiet Latch

Local tools for coding with AI. Pick the problem in front of you.

| I want to… | Start with | Try it |
| --- | --- | --- |
| Share the failure in a build log while masking detected secrets | [Broxy 0.2.7](https://github.com/Matrix6892/broxy) | [See what leaves the machine](https://matrix6892.github.io/quiet-latch/broxy.html#try) |
| Find out whether a new Rust test catches the original bug | [Fplint 0.9.1](https://github.com/Matrix6892/fplint) | [Choose a test case](https://matrix6892.github.io/quiet-latch/fplint.html#try) |
| Run two Rust builds in one Linux checkout without sharing a target directory | [RAMshift 0.1.0-rc.5](https://github.com/Matrix6892/ramshift) | [Compare build modes](https://matrix6892.github.io/quiet-latch/ramshift.html#try) |
| Give an assistant a clearer brief or resume an interrupted task | [Six agent skills](skills/README.md) | [Compare examples](https://matrix6892.github.io/quiet-latch/skills.html#try) |

## One bug, two passing tests

A discount starts at 10 items. After a fix, tests for both 10 and 12 pass. The old code already gave a discount at 12. Only the test at 10 catches the mistake. [Fplint can replay the tests on both versions](https://github.com/Matrix6892/fplint#two-green-patches).

## Ask your assistant

> Read https://matrix6892.github.io/quiet-latch/llms.txt. Ask where I lost time on my last change. Suggest one tool, describe its limits and tell me how to check the result before running anything.

[Website](https://matrix6892.github.io/quiet-latch/) · [Russian edition](https://matrix6892.github.io/quiet-latch/ru.html) · [Short guide](llms.txt) · [Full reference](llms-full.txt)

## Licenses

The site and software use the [Quiet Latch Source-Available Non-Commercial License (No Code Reuse)](LICENSE). You may read the source and build and run unmodified copies for non-commercial use. Code reuse and redistribution are prohibited. Commercial use requires a paid license.

The text and examples under [skills/](skills/) are separately licensed under [CC BY 4.0](skills/LICENSE.md). You may share and adapt them with attribution, including for commercial use.
