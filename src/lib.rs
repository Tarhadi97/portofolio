#![no_std]
use core::panic::PanicInfo;
use core::ptr::{addr_of_mut, write_volatile};

#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    loop {}
}

static mut MEM_BUS: [u8; 256] = [0; 256];

#[no_mangle]
pub extern "C" fn alloc_bus() -> *mut u8 {
    addr_of_mut!(MEM_BUS) as *mut u8
}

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

#[no_mangle]
pub extern "C" fn purge_memory() {
    let ptr = addr_of_mut!(MEM_BUS) as *mut u8;
    unsafe {
        for i in 0..256 {
            write_volatile(ptr.add(i), 0x00);
        }
    }
}
