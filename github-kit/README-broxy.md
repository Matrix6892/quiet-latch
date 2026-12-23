# Broxy (`0.2.7`)

> Talk to AI completely relaxed — detected API keys, passwords, and private IPs stay on your laptop while safe addresses return locally in the reply, backed by Bash AST & Git leak guards and RAM-bounded log compression. Part of the **Quiet Latch** suite.

**GitHub Description:** `Local-first Rust security gateway for AI clients & coding agents: keeps secrets and private IPs local, restores safe addresses, guards Bash AST & Git leaks, and compacts logs in RAM.`

**Suggested GitHub Topics:** `rust`, `ai-security`, `privacy`, `local-proxy`, `llm-tools`, `secret-scanning`, `bash-ast`, `developer-tools`, `quiet-latch`

---

## What Broxy Does

1. **Secrets stay home:** Detected API keys, database URLs, JWTs, PEM keys, passwords, and private IPs turn into `{{ref:...}}` handles before leaving your machine — even split across 1-byte TCP/SSE frames or JSON-escaped (`\u0073k-...`).
2. **Safe addresses snap back:** Internal IPs and hostnames (`env_*`) restore locally on your screen when the reply returns; tainted secrets (`sec_*`, `pem_*`, `jwt_*`) stay sealed in `mlock`ed, `zeroize`d daemon RAM.
3. **Noise stays small:** `broxy run` buffers up to **512 KiB per run in daemon RAM** (32 MiB shared budget, 30-min TTL) and returns compact error digests (`log triage`, `log slice`, `log grep`, plus `--raw` and compact 1-line JSON passthrough).
4. **Git leak gate & safe projections:** `broxy check` catches secrets before Git commits; `broxy scan --project` / `--handoff` projects safe cross-agent diagnostics.
5. **Bash AST guard, offline precision ops & atomic snapshots:** `tree-sitter-bash` blocks destructive/obfuscated shell commands, `verify-file`/`diff`/`eq`/`validate` stream in bounded RAM, and `snapshot`/`rollback` keep atomic backups outside Git.
6. **Measured latency (`0.2.7` static Linux musl `6.8 MiB` via `broxy bench`):** `0.043 ms` p50 scanner, `0.028 ms` p50 Bash AST, `0.251 ms` p50 HTTP e2e, `0.239 ms` p50 SSE stream.

## License

Source-available under the **Quiet Latch Source-Available Non-Commercial License (No Code Reuse)**. See [`LICENSE-NONCOMMERCIAL.md`](LICENSE-NONCOMMERCIAL.md).
