# Quiet Latch skills

Six short instructions for recurring moments in a coding project. Each directory contains one English `SKILL.md` file. The examples below illustrate the intended response. They are fictional.

## Try one

Open a skill and read its instructions. Give your assistant the instructions together with the material to review. If your client supports the `SKILL.md` format, select the corresponding directory using its skill loader. No scripts, accounts or services come with these files.

Start with **sharpen** for an unclear task, **catch-up** for an interrupted one or **fix-class** for a bug that keeps returning. Only provide material you are allowed to share. The instructions grant no access to your machine.

### [sharpen](sharpen/SKILL.md) · Turn a vague request into a testable brief

**Before**

Make search better.

**After**

Replay the failed queries. Compare the first useful result before and after the change. Flag searches that got worse.

### [ambitious](ambitious/SKILL.md) · Find a bigger gain worth testing

**Before**

Make the import progress bar clearer.

**After**

Could people start reviewing the first rows while the rest load? Measure time to the first useful edit and check what happens if the import fails.

### [plain](plain/SKILL.md) · Explain what changes for the reader

**Before**

The export hit the row limit.

**After**

The file stops at row 500. Export the remaining rows in a second file before you send the report.

### [catch-up](catch-up/SKILL.md) · Resume a task without repeating work

**Before**

The fix is nearly ready.

**After**

The patch is on the branch. Unit tests passed. The migration still needs a trial on a copy of the data. Start there.

### [fix-class](fix-class/SKILL.md) · Stop the same bug coming back

**Before**

Disable the order button after a click.

**After**

Replay the same order twice, including a retry after a timeout. Enforce one order per request ID and keep that test.

### [reflect](reflect/SKILL.md) · Turn repeated corrections into a better workflow

**Before**

I keep reminding the agent about broken links.

**After**

Three reviews caught missing links after handoff. Check local links before each handoff and remove the duplicate reminders once the check works.

[All tools](../README.md) · [CC BY 4.0 and example credit](LICENSE.md)
