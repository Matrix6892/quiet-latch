# Quiet Latch

> Local-first Rust tools that make working with AI calm, safe, and repeatable.

**GitHub Description:** `Local-first Rust tools for calm AI engineering: secret-safe AI proxy & Bash/Git guard (Broxy) and zero-dependency Rust patch reviewer & verifier (Fplint).`

**Suggested GitHub Topics:** `rust`, `ai-agents`, `local-first`, `developer-tools`, `privacy`, `llm-tools`, `code-review`, `code-verification`, `quiet-latch`

---

## Why Quiet Latch Exists

Working with AI tools shouldn't feel like walking a tightrope. Quiet Latch is a growing collection of focused, local-first Rust utilities designed around one principle: install it once and work calmly.

| Instrument | Version | Core Benefit | Agent Interface |
| --- | --- | --- | --- |
| **Broxy** | `0.2.7` | Talk to AI completely relaxed — detected API keys, passwords, and private IPs stay on your desk while safe addresses return locally in the reply, plus Bash AST & Git leak guards and RAM log compression. | CLI + `SKILL.md` (no MCP on proxy by design) |
| **Fplint** | `0.9.1` | Zero-dependency Rust counterfactual patch reviewer (`fplint review HEAD`), call/effect graph, pure-crate boundary auditor, and ~160-token repair packets. | CLI `--format json` + editor hooks |

Quiet Latch is intentionally an open shelf: future local utilities will join under the same design restraint, licensing model, and `llms.txt` contract.

## Let Your LLM Guide You

Point your assistant (ChatGPT, Claude, Cursor, Codex) at [`llms.txt`](../llms.txt) or [`llms-full.txt`](../llms-full.txt) and paste:

```text
Read Quiet Latch's llms.txt / llms-full.txt and explain in plain words which tool — Broxy or Fplint — helps me first. Ask one short question about my workflow and walk me through trying it safely locally.
```

## Licensing

Quiet Latch is **source-available**:

- **Non-Commercial Use:** Free to read, compile, and run locally for personal projects, learning, evaluation, and non-commercial research.
- **No Code Reuse:** Copying, extracting, or incorporating code into other projects or derivative works is not permitted.
- **Commercial Use:** Requires a paid commercial license to fund ongoing development.

See [`LICENSE-NONCOMMERCIAL.md`](LICENSE-NONCOMMERCIAL.md) for the full terms.
