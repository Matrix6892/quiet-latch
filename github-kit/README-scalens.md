# Scalens (`v2`)

> The same mistake never works twice — a living memory of mistakes and strong moves tailored to your models and tasks, backed by product alignment, isolated worktrees, and cross-model QA. Part of the **Quiet Latch** suite.

**GitHub Description:** `Rust-backed multi-agent orchestrator and MCP server: accumulates per-model mistake & strong-move memory, enforces product alignment before code, isolates git worktrees, and requires cross-model QA.`

**Suggested GitHub Topics:** `rust`, `mcp`, `ai-agents`, `orchestration`, `multi-agent`, `git-worktree`, `code-review`, `developer-tools`, `quiet-latch`

---

## Why Scalens Exists

When one AI model manages another, hard-won experience normally vanishes the moment the chat closes — and next week a fresh run steps into the exact same trap. Meanwhile, naive parallel orchestrators let agents clobber the same checkout and grade their own homework.

Scalens moves discipline into a deterministic Rust runtime (CLI + built-in MCP server):

1. **Living memory tailored to your models (`memory record` / `memory compress`):** Proven failure classes and strong moves accumulate specifically for your models and tasks so known mistakes stop repeating.
2. **Product alignment before code:** A lead Root agent surfaces real product forks and refuses a bare "yes" until you explicitly pick a direction and freeze a scoped brief (`scalens-v2 brief lint`).
3. **Single-writer isolation:** Workers edit inside isolated git worktrees with explicit write boundaries and durable local `job_id` tracking.
4. **Independent cross-model QA with receipts:** Edits from one model family are reviewed by an independent model with recorded receipts (model, outcome, timing) before Root accepts them.

## Working Today vs Roadmap

- **Working today:** Rust CLI and built-in MCP server, brief linting, isolated git worktrees and write scopes, durable local `job_id` tracking, receipts, bounded local `p00` delivery to a verified local commit, and cross-project failure-class & strong-move memory (`memory record` / `memory compress`).
- **On the roadmap:** Full unattended remote Git/PR autopilot, cross-host routing, and automatic prompt promotion remain planned; final acceptance and push/PR stay with Root and the user.

## Quick Check

```sh
scalens doctor
scalens models status
scalens-v2 brief lint brief.md
```

Enable the `scalens` skill (`$scalens`) in Claude Code, Codex, or T3 Code to guide tasks through alignment, frozen briefs, independent QA, and memory recording.

## License

Source-available under the **Quiet Latch Source-Available Non-Commercial License (No Code Reuse)**. Free to read, compile, and run locally for non-commercial use; no code reuse or redistribution; commercial use requires a paid commercial license. See [`LICENSE-NONCOMMERCIAL.md`](LICENSE-NONCOMMERCIAL.md).
