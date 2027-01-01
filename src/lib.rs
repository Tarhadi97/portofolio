//! Minimal WebAssembly-facing byte-buffer utility for the portfolio.
//!
//! # Security contract
//!
//! This module is a demonstration utility, not an encryption implementation.
//! `quantum_seal_and_sanitize` filters bytes and computes a non-cryptographic
//! rolling checksum. It does not provide confidentiality, authentication,
//! key derivation, or post-quantum security.
//!
//! The legacy global buffer API is shared by all callers and must not be used
//! concurrently. New integrations should prefer `sanitize_buffer_v2`, which
//! operates on a caller-provided buffer and validates its declared capacity.
//! The caller remains responsible for passing valid, writable memory and for
//! exclusive access to that memory for the duration of the call.

#![no_std]

#[cfg(test)]
extern crate std;

#[cfg(not(test))]
use core::panic::PanicInfo;
use core::ptr::{addr_of_mut, write_volatile};

#[cfg(not(test))]
#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    loop {}
}

const BUFFER_CAPACITY: usize = 256;
const STATUS_OK: i32 = 0;
const STATUS_NULL_CHECKSUM: i32 = -1;
const STATUS_CAPACITY_EXCEEDED: i32 = -2;
const STATUS_NULL_BUFFER: i32 = -3;
const STATUS_LENGTH_TOO_LARGE: i32 = -4;

/// Sanitizes bytes in place and returns a non-cryptographic rolling checksum.
///
/// Allowed bytes are ASCII letters, digits, space, '@', '.', and '-';
/// other bytes are replaced with '*'. The `entropy` argument only seeds the
/// checksum and is not cryptographic entropy.
fn sanitize_and_checksum(bytes: &mut [u8], entropy: u64) -> u64 {
    let mut state: u64 = 0xcbf29ce484222325 ^ entropy;

    for byte in bytes {
        let safe = match *byte {
            b'0'..=b'9' | b'A'..=b'Z' | b'a'..=b'z' | b' ' | b'@' | b'.' | b'-' => *byte,
            _ => b'*',
        };
        *byte = safe;
        state ^= safe as u64;
        state = state.wrapping_mul(0x100000001b3);
        state = state.rotate_left(13);
    }

    state
}

/// Sanitizes a caller-owned buffer without using the legacy global buffer.
///
/// Returns 0 on success, -1 when `checksum_out` is null, -2 when `len`
/// exceeds `capacity`, -3 when a non-empty buffer pointer is null, and -4
/// when `len` exceeds Rust's maximum supported slice length (`isize::MAX`).
///
/// # Safety
///
/// When `len > 0`, `buffer` must point to at least `len` writable bytes and
/// `len` must not exceed `isize::MAX` (enforced by this function).
/// `checksum_out` must point to one writable, properly aligned `u64`.
/// The caller must ensure exclusive access to both memory regions for the
/// duration of the call. The declared capacity is checked but cannot prove
/// that a foreign pointer actually refers to an allocation of that size.
#[no_mangle]
pub unsafe extern "C" fn sanitize_buffer_v2(
    buffer: *mut u8,
    len: usize,
    capacity: usize,
    entropy: u64,
    checksum_out: *mut u64,
) -> i32 {
    if checksum_out.is_null() {
        return STATUS_NULL_CHECKSUM;
    }
    if len > capacity {
        return STATUS_CAPACITY_EXCEEDED;
    }
    if len > isize::MAX as usize {
        return STATUS_LENGTH_TOO_LARGE;
    }
    if len > 0 && buffer.is_null() {
        return STATUS_NULL_BUFFER;
    }

    let checksum = if len == 0 {
        sanitize_and_checksum(&mut [], entropy)
    } else {
        // SAFETY: The caller guarantees a valid writable allocation of len
        // bytes, and the null check above ensures a non-null pointer.
        let bytes = unsafe { core::slice::from_raw_parts_mut(buffer, len) };
        sanitize_and_checksum(bytes, entropy)
    };

    // SAFETY: The caller guarantees checksum_out points to writable u64.
    unsafe { checksum_out.write(checksum) };
    STATUS_OK
}

static mut MEM_BUS: [u8; BUFFER_CAPACITY] = [0; BUFFER_CAPACITY];

/// Returns a pointer to the shared legacy 256-byte buffer.
///
/// # Safety
///
/// The caller must ensure all accesses are within the buffer and must
/// serialize access against every other caller of this module. The pointer
/// must not be retained or used after the module's memory is unavailable.
#[no_mangle]
pub extern "C" fn alloc_bus() -> *mut u8 {
    addr_of_mut!(MEM_BUS) as *mut u8
}

/// Sanitizes up to 256 bytes in the shared legacy buffer and returns a
/// non-cryptographic rolling checksum. This function is retained for ABI
/// compatibility; new integrations should use `sanitize_buffer_v2`.
#[no_mangle]
pub extern "C" fn quantum_seal_and_sanitize(len: usize, entropy: u64) -> u64 {
    let limit = core::cmp::min(len, BUFFER_CAPACITY);
    let ptr = addr_of_mut!(MEM_BUS) as *mut u8;

    // SAFETY: MEM_BUS contains BUFFER_CAPACITY bytes and limit is clamped to
    // that capacity. Callers must serialize access as documented above.
    unsafe {
        let bytes = core::slice::from_raw_parts_mut(ptr, limit);
        sanitize_and_checksum(bytes, entropy)
    }
}

/// Best-effort volatile overwrite of the legacy global buffer.
/// This does not guarantee complete erasure of every data copy.
#[no_mangle]
pub extern "C" fn purge_memory() {
    let ptr = addr_of_mut!(MEM_BUS) as *mut u8;
    unsafe {
        for i in 0..BUFFER_CAPACITY {
            write_volatile(ptr.add(i), 0x00);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::{
        sanitize_and_checksum, sanitize_buffer_v2, STATUS_CAPACITY_EXCEEDED, STATUS_NULL_BUFFER,
        STATUS_LENGTH_TOO_LARGE, STATUS_NULL_CHECKSUM, STATUS_OK,
    };

    #[test]
    fn preserves_allowed_ascii_and_replaces_disallowed_bytes() {
        let mut input = *b"Az09 @.-_/\\n";
        let checksum = sanitize_and_checksum(&mut input, 7);

        assert_eq!(&input, b"Az09 @.-***n");
        assert_ne!(checksum, 0);
    }

    #[test]
    fn checksum_is_deterministic_for_same_input_and_seed() {
        let mut first = *b"Tarhadi-97";
        let mut second = *b"Tarhadi-97";

        let first_checksum = sanitize_and_checksum(&mut first, 123);
        let second_checksum = sanitize_and_checksum(&mut second, 123);

        assert_eq!(first, second);
        assert_eq!(first_checksum, second_checksum);
    }

    #[test]
    fn seed_changes_checksum_without_changing_sanitized_bytes() {
        let mut first = *b"portfolio";
        let mut second = *b"portfolio";

        let first_checksum = sanitize_and_checksum(&mut first, 1);
        let second_checksum = sanitize_and_checksum(&mut second, 2);

        assert_eq!(first, second);
        assert_ne!(first_checksum, second_checksum);
    }

    #[test]
    fn empty_input_returns_initial_state() {
        let mut input = [];
        let checksum = sanitize_and_checksum(&mut input, 0);

        assert_eq!(checksum, 0xcbf29ce484222325);
    }

    #[test]
    fn v2_sanitizes_valid_caller_buffer() {
        let mut input = *b"Safe_123";
        let mut checksum = 0;

        let status = unsafe {
            sanitize_buffer_v2(
                input.as_mut_ptr(),
                input.len(),
                input.len(),
                9,
                &mut checksum,
            )
        };

        assert_eq!(status, STATUS_OK);
        assert_eq!(&input, b"Safe*123");
        assert_ne!(checksum, 0);
    }

    #[test]
    fn v2_rejects_length_larger_than_capacity_without_writing() {
        let mut input = *b"safe";
        let mut checksum = 77;

        let status = unsafe { sanitize_buffer_v2(input.as_mut_ptr(), 5, 4, 0, &mut checksum) };

        assert_eq!(status, STATUS_CAPACITY_EXCEEDED);
        assert_eq!(&input, b"safe");
        assert_eq!(checksum, 77);
    }

    #[test]
    fn v2_rejects_length_larger_than_isize_max_without_dereferencing_buffer() {
        let mut checksum = 77;
        let oversized_len = (isize::MAX as usize).saturating_add(1);

        let status = unsafe {
            sanitize_buffer_v2(
                core::ptr::null_mut(),
                oversized_len,
                usize::MAX,
                0,
                &mut checksum,
            )
        };

        assert_eq!(status, STATUS_LENGTH_TOO_LARGE);
        assert_eq!(checksum, 77);
    }

    #[test]
    fn v2_rejects_null_nonempty_buffer() {
        let mut checksum = 77;
        let status = unsafe { sanitize_buffer_v2(core::ptr::null_mut(), 1, 1, 0, &mut checksum) };

        assert_eq!(status, STATUS_NULL_BUFFER);
        assert_eq!(checksum, 77);
    }

    #[test]
    fn v2_allows_empty_null_buffer() {
        let mut checksum = 0;
        let status = unsafe { sanitize_buffer_v2(core::ptr::null_mut(), 0, 0, 5, &mut checksum) };

        assert_eq!(status, STATUS_OK);
        assert_eq!(checksum, 0xcbf29ce484222320);
    }

    #[test]
    fn v2_rejects_null_checksum_output() {
        let mut input = *b"safe";
        let status = unsafe {
            sanitize_buffer_v2(
                input.as_mut_ptr(),
                input.len(),
                input.len(),
                0,
                core::ptr::null_mut(),
            )
        };

        assert_eq!(status, STATUS_NULL_CHECKSUM);
        assert_eq!(&input, b"safe");
    }
}
