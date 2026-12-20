# Tarhadi | Process Operator & Visionary

Portofolio resmi **Tarhadi** — Operator proses busa poliuretan (PU) untuk sektor manufaktur pendingin (*safety-first*) dengan visi menjembatani presisi lantai produksi dan rekayasa teknologi perangkat lunak serta keamanan siber.

---

## Live Portfolio Website
Akses halaman web portofolio interaktif (mendukung bahasa **Indonesia**, **English**, dan **中文**):
**[https://github.io](https://github.io "Tarhadi Portfolio GitHub Pages")**

---

## Fitur Utama Halaman Portofolio (`index.html`)
* **Dukungan 3 Bahasa (ID · EN · 中文):** Pengalih bahasa instan (*real-time*) tanpa memuat ulang halaman.
* **Desain Adaptif & Efek 3D Tilt:** Mendukung tema Gelap/Terang otomatis (*prefers-color-scheme*), bilah progres gulir, dan kartu interaktif 3D.
* **Keamanan Web Ketat:** Dilengkapi header *Content-Security-Policy (CSP)* tanpa dependensi skrip eksternal, serta modal kontak langsung (termasuk kode QR WeChat `Tarhadi97`).
* **Siap Cetak (*Print-Ready CV*):** Tata letak khusus saat dicetak atau disimpan sebagai dokumen PDF.

---

## Proyek Keamanan Siber Terkait
* **[AEGIS-ABSOLUTE Core](https://github.com "AEGIS-ABSOLUTE Core Repository"):** *Post-Quantum & Information-Theoretic Security Engine* berbasis **Rust** dengan jaminan *memory-safety* tingkat kompilator.
* **[AEGIS Sovereign Vault](https://github.com "AEGIS Sovereign Vault Repository"):** Brankas kriptografi terverifikasi matematis (*Formal Verification*) menggunakan bahasa **ATS2** dan **C** dengan *Information-Theoretic One-Time Pad* dan *Zero-Trace RAM Shredding*.

---

## Struktur Repositori

```text
portofolio/
├── .github/workflows/   # Otomatisasi build Rust & deployment GitHub Pages
├── src/                 # Modul kode sumber Rust (Memory Management & Core Logic)
├── Cargo.toml           # Konfigurasi paket dan dependensi Rust
├── index.html           # Halaman utama web portofolio (HTML5, CSS3, Vanilla JS)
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
