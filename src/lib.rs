//! Minimal WebAssembly-facing byte-buffer utility for the portfolio.
//!
//! # Security contract
//!
//! This module is a demonstration utility, not an encryption implementation.
//! `quantum_seal_and_sanitize` filters bytes and computes a non-cryptographic
//! rolling checksum. It does not provide confidentiality, authentication,
//! key derivation, or post-quantum security.
//!
//! The single global buffer is shared by all callers. The exported raw pointer
//! is unsafe to use concurrently with either exported processing function.
//! Callers must serialize access and must not read or write outside 0..256.
//! The processing function clamps its requested length to the buffer capacity.

#![no_std]

#[cfg(test)]
extern crate std;

use core::panic::PanicInfo;
use core::ptr::{addr_of_mut, write_volatile};

#[cfg(not(test))]
#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    loop {}
}

const BUFFER_CAPACITY: usize = 256;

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

static mut MEM_BUS: [u8; BUFFER_CAPACITY] = [0; BUFFER_CAPACITY];

/// Returns a pointer to the shared 256-byte buffer.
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

/// Sanitizes up to 256 bytes and returns a non-cryptographic rolling checksum.
///
/// This function does not encrypt, authenticate, or securely erase data.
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

/// Overwrites all 256 bytes in the shared buffer with zero.
///
/// This is a best-effort volatile overwrite, not a guarantee of complete
/// secret erasure across compiler, runtime, memory snapshots, or hardware.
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
    use super::sanitize_and_checksum;

    #[test]
    fn preserves_allowed_ascii_and_replaces_disallowed_bytes() {
        let mut input = *b"Az09 @.-_/\n";
        let checksum = sanitize_and_checksum(&mut input, 7);

        assert_eq!(&input, b"Az09 @.-***");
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
}
