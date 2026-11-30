# Fplint (`0.6.0`)

> Programming languages were built for human minds. AI thinks token by token. Fplint squeezes the maximum out of that difference for Rust. Part of the **Quiet Latch** suite.

**GitHub Description:** `Zero-dependency Rust verifier for token-by-token AI coding agents: ~160-token repair packets, sealed public contracts, and counterfactual mutation testing.`

**Suggested GitHub Topics:** `rust`, `linter`, `clippy`, `ai-agents`, `mutation-testing`, `static-analysis`, `developer-tools`, `code-quality`, `quiet-latch`

---

## Why Fplint Exists

Human programmers juggle abstractions non-linearly in their heads. AI coding models generate and repair code token by token. Standard compiler cascades flood an agent's context with dozens of lines, leading to reflex `.clone()` calls or silent API rewrites.

Fplint translates Rust verification into a straight, machine-friendly rail:

1. **Compact repair signal (~160-token budget):** Combines Clippy and fast local structural checks into one short diagnostic pinpointing the exact cause, borrow coordinates, and next move.
2. **Sealed public contracts (`fplint seal`):** Locks public signatures so an agent cannot quietly drop `Result` or change parameters just to turn green. Intentional changes require `fplint seal --reopen NAME --reason "..."`.
3. **Counterfactual mutation verification (`fplint verify`):** Proves new tests failed on base, pass on candidate, and actually catch injected mutations instead of passing blindly.
4. **Zero runtime dependencies:** `[dependencies]` is empty in `Cargo.toml` — compiles in seconds and runs completely offline.
5. **Honest exit codes:** `0` clean, `1` code or rule violation, `2` incomplete analysis (never misreported as green).

## Independent Benchmarks & Feedback Welcomed

Fplint is designed to deliver **lower context usage, fewer agent mistakes, and higher Rust code quality**. We treat that as an engineering hypothesis to be tested in the open — **independent benchmarks, third-party checks, and candid feedback are warmly welcomed**.

## Seven Principles (`P1–P7`)

- **P1 · Contract before body** (`fplint obligations --format json` tracks unfinished `todo!()`).
- **P2 · Failure is a value** (`Result` and `?` over `unwrap` and panics).
- **P3 · States visible in types** (exhaustive `match`, validated constructors).
- **P4 · Numbers have bounds** (`From` / `TryFrom` over silent numeric `as`).
- **P5 · Single data owner** (borrow-conflict coordinates over blind `.clone()`).
- **P6 · Decision separated from effect** (pure `domain/` and `core/`).
- **P7 · Functions read whole** (named stages over sprawling chains).

## Quick Start

```sh
rustup component add clippy
cargo install --path .
fplint init
fplint doctor

# Daily agent loop
fplint --no-clippy src/domain.rs
fplint check --format json
fplint seal --check
fplint verify --counterfactual --mutate --jobs 2 --base HEAD
```

Ready-made agent hooks are included in `hooks/codex-hook.md` and `hooks/cursor-rules.md`.

## License

Source-available under the **Quiet Latch Source-Available Non-Commercial License (No Code Reuse)**. Free to read, compile, and run locally for non-commercial use; no code reuse or redistribution; commercial use requires a paid commercial license. See [`LICENSE-NONCOMMERCIAL.md`](LICENSE-NONCOMMERCIAL.md).
