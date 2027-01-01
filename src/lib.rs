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
use core::panic::PanicInfo;
use core::ptr::{addr_of_mut, write_volatile};

#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    loop {}
}

static mut MEM_BUS: [u8; 256] = [0; 256];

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
/// Allowed bytes are ASCII letters, digits, space, '@', '.', and '-';
/// other bytes are replaced with '*'. The `entropy` argument only seeds the
/// checksum and is not cryptographic entropy.
///
/// This function does not encrypt, authenticate, or securely erase data.
#[no_mangle]
pub extern "C" fn quantum_seal_and_sanitize(len: usize, entropy: u64) -> u64 {
    let limit = if len > 256 { 256 } else { len };
    let mut state: u64 = 0xcbf29ce484222325 ^ entropy;
    let ptr = addr_of_mut!(MEM_BUS) as *mut u8;

    unsafe {
        for i in 0..limit {
            let byte = *ptr.add(i);
            let safe = match byte {
                b'0'..=b'9' | b'A'..=b'Z' | b'a'..=b'z' | b' ' | b'@' | b'.' | b'-' => byte,
                _ => b'*',
            };
            write_volatile(ptr.add(i), safe);
            state ^= safe as u64;
            state = state.wrapping_mul(0x100000001b3);
            state = state.rotate_left(13);
        }
    }
    state
}

/// Overwrites all 256 bytes in the shared buffer with zero.
///
/// This is a best-effort volatile overwrite, not a guarantee of complete
/// secret erasure across compiler, runtime, memory snapshots, or hardware.
#[no_mangle]
pub extern "C" fn purge_memory() {
    let ptr = addr_of_mut!(MEM_BUS) as *mut u8;
    unsafe {
        for i in 0..256 {
            write_volatile(ptr.add(i), 0x00);
        }
    }
}
