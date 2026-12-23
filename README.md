# Quiet Latch

> Local-first Rust tools that make working with AI calm, safe, and repeatable.

- **Website:** https://matrix6892.github.io/quiet-latch/ ([Russian version](https://matrix6892.github.io/quiet-latch/ru.html))
- **LLM Reference:** [`llms.txt`](https://matrix6892.github.io/quiet-latch/llms.txt) · [`llms-full.txt`](https://matrix6892.github.io/quiet-latch/llms-full.txt)

## Instruments

| Instrument | Version | Repository | Core Benefit |
| --- | --- | --- | --- |
| **Broxy** | `0.2.7` | [Matrix6892/broxy](https://github.com/Matrix6892/broxy) | Talk to AI completely relaxed — detected API keys, passwords, and private IPs stay on your desk while safe addresses return locally in the reply, paired with Bash AST & Git leak guards and RAM-bounded log compression. |
| **Fplint** | `0.9.1` | [Matrix6892/fplint](https://github.com/Matrix6892/fplint) | Zero-dependency Rust counterfactual patch reviewer (`fplint review HEAD`), source-level call/effect graph, compiler-enforced pure-crate boundaries, and ~160-token repair packets for token-by-token AI coding agents. |

Quiet Latch is intentionally an open shelf: future local Rust utilities will join under the same calm design, shared license, and `llms.txt` contract.

## Let Your LLM Guide You

Point ChatGPT, Claude, Cursor, or Codex at `llms.txt` / `llms-full.txt` and paste:

```text
Read Quiet Latch's llms.txt / llms-full.txt and explain in plain words which tool — Broxy or Fplint — helps me first. Ask one short question about my workflow and walk me through trying it safely locally.
```

## Licensing

Source-available under the [**Quiet Latch Source-Available Non-Commercial License (No Code Reuse)**](LICENSE). Free to read, compile, and run locally for non-commercial use; no code reuse or redistribution; commercial use requires a paid commercial license.
