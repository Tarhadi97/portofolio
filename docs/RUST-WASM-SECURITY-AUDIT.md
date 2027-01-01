# Rust/WASM Buffer Security Audit

**Scope:** source-level review of `src/lib.rs`, `Cargo.toml`, and the documented WebAssembly integration in `README.md`.

**Review status:** static review only. This document is not a penetration test, formal verification, or independent security audit.

## Current design

The Rust module exposes three C ABI functions:

- `alloc_bus()` returns a mutable pointer to one process-global 256-byte buffer.
- `quantum_seal_and_sanitize(len, entropy)` processes at most 256 bytes and returns a rolling checksum.
- `purge_memory()` performs volatile zero writes across the buffer.

The implementation is explicitly not encryption, authentication, or post-quantum cryptography. The checksum is non-cryptographic, and the entropy argument only seeds its initial state.

## Findings

### 1. Global mutable buffer is shared state

`MEM_BUS` is a single `static mut` allocation. All callers receive access to the same bytes. Concurrent calls or overlapping reads/writes can cause data races or inconsistent results. The current API cannot enforce the documented caller-side serialization requirement.

**Severity:** high architectural risk if multiple callers or asynchronous operations can access the module concurrently. Actual exploitability depends on the runtime and caller behavior.

### 2. Raw pointer contract is caller-enforced

`alloc_bus()` returns a raw mutable pointer without a length-bearing handle or ownership protocol. Rust cannot verify that foreign callers stay within 0..256, avoid stale pointers, or avoid simultaneous access. The processing function clamps its own requested length, but that does not validate writes performed by the caller through the pointer.

**Severity:** high API-safety concern at the FFI boundary.

### 3. Processing length is bounded internally

`quantum_seal_and_sanitize` clamps its own processing length to the 256-byte capacity before creating a mutable slice. This reduces the risk of that function processing beyond the buffer, provided the global buffer is otherwise accessed according to the documented contract.

**Status:** positive control; not a complete solution to the raw-pointer risks above.

### 4. Memory purge has limited guarantees

`purge_memory()` uses volatile writes to overwrite the shared buffer. This does not prove that every copy of the data has been erased from the WebAssembly runtime, host memory, snapshots, or hardware.

**Status:** documentation already states this limitation. Do not describe this function as guaranteed secure erasure.

### 5. WebAssembly module is not integrated into the page

The repository README states that `index.html` does not load or call the WASM module. The current CI build proves that the module compiles; it does not prove that browser-facing callers use it safely.

**Status:** integration and runtime behavior remain unverified.

## Recommended engineering sequence

1. Inventory every external consumer of the exported ABI before changing symbols or memory layout.
2. Define a versioned FFI contract with explicit capacity, ownership, lifetime, and error behavior.
3. Prefer a caller-provided input/output pointer plus explicit length and capacity validation, or an opaque handle with controlled access, over returning a process-global mutable pointer.
4. If the global buffer must remain for compatibility, document it as single-threaded and non-reentrant, and add runtime-level serialization at the boundary. A documentation statement alone does not enforce this.
5. Add tests for FFI boundary behavior, including zero length, exact capacity, and over-capacity requests. Keep tests serialized if they touch shared global state.
6. Run browser/WASM integration tests only after an actual integration path is introduced.

## Decision

Do not silently replace `alloc_bus()` or rename exported symbols in this audit. Such changes may break consumers outside this repository. Treat the current API as a legacy compatibility surface until its consumers and migration path are known.
