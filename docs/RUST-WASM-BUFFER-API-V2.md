# Rust/WASM Buffer API v2

The Rust module now exposes `sanitize_buffer_v2` as the preferred API for new
integrations. It operates on a caller-provided writable buffer and does not
use the legacy process-global `MEM_BUS` storage.

## C ABI

```c
int32_t sanitize_buffer_v2(
    uint8_t *buffer,
    size_t len,
    size_t capacity,
    uint64_t entropy,
    uint64_t *checksum_out
);
```

Return values:

| Value | Meaning |
|---:|---|
| `0` | Success |
| `-1` | `checksum_out` is null |
| `-2` | `len` exceeds the declared `capacity` |
| `-3` | `buffer` is null while `len` is non-zero |
| `-4` | `len` exceeds Rust's maximum supported slice length (`isize::MAX`) |

The caller must still provide valid writable memory, ensure the actual
allocation contains at least `len` bytes, provide a properly aligned writable
checksum pointer, and prevent concurrent access while the function runs.
Checking the declared capacity cannot validate an arbitrary foreign pointer.

The legacy exports `alloc_bus`, `sanitize_shared_buffer` (renamed because the
old name implied encryption), and `purge_memory` remain available. The legacy buffer is
still global, shared, and non-reentrant. New integrations should prefer v2.

This module only filters bytes and calculates a non-cryptographic rolling
checksum. It does not encrypt, authenticate, or provide post-quantum security.
