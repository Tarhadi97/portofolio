# Tarhadi — Systems Engineering & Sovereign Security Portfolio

Repositori resmi portofolio rekayasa perangkat lunak, arsitektur keamanan kriptografi tingkat lanjut, dan pengembangan sistem berkinerja tinggi berbasis **Rust**, **ATS2 (Applied Type System)**, dan **Web Technologies**.

---

## Live Portfolio Website
Akses halaman portofolio interaktif secara langsung melalui **GitHub Pages**:
**[https://github.io](https://github.io "Tarhadi GitHub Pages Portfolio")**

---

## Sorotan Proyek Keamanan Utama
* **[AEGIS-ABSOLUTE Core](https://github.com "Tarhadi97 aegis-absolute-core"):** *Post-Quantum & Information-Theoretic Security Engine* berbasis **Rust** dengan jaminan *memory-safety* tingkat kompilator untuk perlindungan data perbankan dan dokumen sensitif.
* **[AEGIS Sovereign Vault](https://github.com "Tarhadi97 aegis-overeign-vault"):** Brankas kriptografi terverifikasi matematis (*Formal Verification*) menggunakan bahasa **ATS2** dan **C** dengan fitur *Information-Theoretic One-Time Pad*, *3-Way Sovereign Key Splitting*, dan *Zero-Trace RAM Shredding*.

---

## Struktur Repositori

```text
portofolio/
├── .github/workflows/   # Otomatisasi build Rust & deployment GitHub Pages
├── src/                 # Modul kode sumber Rust (Memory Management & Core Logic)
├── Cargo.toml           # Konfigurasi paket dan dependensi Rust
├── index.html           # Antarmuka utama halaman web portofolio
└── README.md            # Dokumentasi repositori
```

---

## Menjalankan Modul Rust Secara Lokal

```bash
# 1. Clone repositori
git clone https://github.com
cd portofolio

# 2. Kompilasi dan jalankan
cargo run --release
```
