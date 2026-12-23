# Fplint (`0.9.1`)

> Zero-dependency Rust counterfactual patch reviewer & verifier for token-by-token AI coding agents. Part of the **Quiet Latch** suite.

**GitHub Description:** `Zero-dependency Rust counterfactual patch reviewer & verifier for AI coding agents: replays tests against base commits, maps call/effect graphs, enforces pure-crate boundaries, and emits ~160-token repair packets.`

**Suggested GitHub Topics:** `rust`, `linter`, `clippy`, `ai-agents`, `code-review`, `mutation-testing`, `static-analysis`, `developer-tools`, `quiet-latch`

---

## What Fplint Does

1. **Zero-config counterfactual patch review (`fplint review HEAD`):** Replays changed tests against the base revision to distinguish `confirmed-regression` (assertion or stdlib `prod-panic`) from `unchanged-behavior`, `inconclusive`, and `flaky`.
2. **Source-level call & effect graph (`fplint map`, `fplint graph`, `fplint context`):** Maps callers and effects honestly while preserving `UNKNOWN`.
3. **Compiler-enforced pure-crate boundaries (`fplint init --boundaries`, `pure_crate_allowlist`, `fplint doctor`):** Audits transitive `cargo metadata` dependencies, `clippy.toml`, and `#![forbid(...)]` / `[lints]` / `[workspace.lints]`.
4. **Compact repair signal (~160 tokens), sealed contracts (`fplint seal`), and mutation checks (`fplint verify --counterfactual --mutate`)** with **zero runtime dependencies** and honest exit codes (`0` / `1` / `2`).

## Benchmarks & Feedback

Real-world OSS Rust Stage 3 benchmark results are published in `eval/bc_pilot/REPORT_RUN3_REALWORLD.md`. Independent benchmarks, third-party checks, and candid feedback are warmly welcomed.

## License

Source-available under the **Quiet Latch Source-Available Non-Commercial License (No Code Reuse)**. See [`LICENSE-NONCOMMERCIAL.md`](LICENSE-NONCOMMERCIAL.md).
