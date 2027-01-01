# Tarhadi | Process Operator & Technology Enthusiast

Portofolio profesional **Tarhadi** yang menggabungkan pengalaman di lingkungan manufaktur proses busa poliuretan (PU) untuk sektor pendingin dengan minat dan pengembangan kemampuan di bidang rekayasa perangkat lunak serta keamanan siber.

## Live portfolio

**[Buka website portofolio](https://tarhadi97.github.io/portofolio/)**

Website menyediakan pilihan bahasa Indonesia, English, dan 中文. Halaman utamanya berada di `index.html`.

## Tentang portofolio

- **Pengalaman manufaktur:** fokus pada proses produksi PU foam dan budaya kerja yang mengutamakan keselamatan.
- **Minat teknologi:** pengembangan perangkat lunak, Rust, dan keamanan siber.
- **Tampilan responsif:** layout menyesuaikan perangkat desktop maupun mobile.
- **Multibahasa:** konten dapat ditampilkan dalam bahasa Indonesia, English, dan 中文.
- **Tema dan aksesibilitas:** mendukung preferensi tema sistem, navigasi keyboard, serta pengurangan animasi sesuai preferensi perangkat.
- **CV:** halaman menyediakan tata letak yang disiapkan untuk pencetakan.

## Proyek

### AEGIS Zero

[**Tarhadi97/aegis-Zero**](https://github.com/Tarhadi97/aegis-Zero) — proyek open-source terkait pengembangan secure-channel berbasis Rust dan eksplorasi rekayasa keamanan.

> Status, kemampuan, dan tingkat keamanan proyek harus dinilai berdasarkan kode, dokumentasi, serta hasil pengujian yang tersedia di repositorinya. Portofolio ini tidak menyatakan bahwa proyek telah memperoleh audit keamanan independen.

## Struktur repositori

```text
portofolio/
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       ├── quality.yml        # Pemeriksaan HTML, JavaScript, Rust, dan build WASM
│       ├── browser-smoke.yml  # Smoke test Chromium, Firefox, dan WebKit
│       └── rust.yml           # Build WASM dan deployment GitHub Pages
├── docs/
│   ├── ENGINEERING-BATCH-2027-01.md
│   ├── RUST-WASM-BUFFER-API-V2.md
│   ├── RUST-WASM-SECURITY-AUDIT.md
│   └── SECURITY-REVIEW-2027-01.md
├── scripts/
│   ├── main.js
│   ├── validate_html.py
│   ├── test_validate_html.py
│   ├── validate_inline_js.py
│   ├── validate_assets.py      # Validasi aset lokal HTML dan CSS
│   ├── test_validate_assets.py # Regression test validasi aset
│   ├── validate_assets.py     # Validasi aset lokal HTML dan CSS
│   ├── test_validate_assets.py # Regression test validasi aset
│   └── browser_smoke.cjs
├── styles/
│   └── main.css
├── src/
│   └── lib.rs
├── ASSET-LICENSES.md
├── Cargo.toml
├── Cargo.lock
├── COPYRIGHT.md
└── index.html
```

## API Rust/WebAssembly dan batasan keamanan

Library Rust menyediakan dua jalur API:

- **API v2 `sanitize_buffer_v2`:** menerima buffer milik pemanggil, panjang aktual yang akan diproses, kapasitas yang dideklarasikan, seed checksum, dan pointer keluaran checksum. API ini tidak memakai buffer global lama.
- **API legacy:** `alloc_bus`, `quantum_seal_and_sanitize`, dan `purge_memory` tetap tersedia untuk menjaga kompatibilitas ABI. Jalur legacy masih memakai buffer global 256 byte yang dibagi antar-pemanggil dan tidak reentrant.

Status hasil API v2:

| Kode | Arti |
|---:|---|
| `0` | Berhasil |
| `-1` | Pointer `checksum_out` null |
| `-2` | `len` melebihi kapasitas yang dideklarasikan |
| `-3` | Pointer buffer null ketika `len` tidak nol |
| `-4` | `len` melebihi batas maksimum panjang slice Rust (`isize::MAX`) |

**Batas keamanan FFI:** API v2 tetap merupakan fungsi `unsafe`. Pemanggil wajib memberikan buffer valid dan dapat ditulis sepanjang minimal `len` byte, pointer checksum yang valid serta sejajar untuk `u64`, dan akses eksklusif selama pemanggilan. Pemeriksaan `len <= capacity` hanya memeriksa angka kapasitas yang dikirim; pemeriksaan itu tidak dapat membuktikan bahwa pointer asing benar-benar menunjuk alokasi sebesar itu.

Algoritma hanya menyaring byte yang diizinkan dan menghitung rolling checksum non-kriptografis. Algoritma ini **bukan enkripsi, bukan autentikasi, dan bukan post-quantum cryptography**. Argumen `entropy` hanya menjadi seed checksum, bukan sumber entropi kriptografis. `purge_memory` melakukan penimpaan volatile best-effort pada buffer legacy, bukan jaminan penghapusan seluruh salinan data.

**Status integrasi:** halaman `index.html` saat ini belum memuat atau memanggil modul WebAssembly. Workflow membangun dan menerbitkan artefak WASM, tetapi itu belum membuktikan bahwa fitur Rust digunakan oleh antarmuka website. Dokumentasi ABI v2 tersedia di [docs/RUST-WASM-BUFFER-API-V2.md](docs/RUST-WASM-BUFFER-API-V2.md).

## Build modul Rust/WebAssembly secara lokal

Repositori ini bukan aplikasi server/CLI Rust. Karena itu, `cargo run` bukan perintah yang tepat untuk menjalankannya. Workflow yang ada membangun target WebAssembly `wasm32-unknown-unknown`.

Prasyarat:
- Rust toolchain (stable)
- Target WebAssembly

Tambahkan target dan jalankan build:

```bash
git clone https://github.com/Tarhadi97/portofolio.git
cd portofolio

rustup target add wasm32-unknown-unknown
cargo build --release --target wasm32-unknown-unknown
```

Hasil build berada di:

```text
target/wasm32-unknown-unknown/release/
```

## Deployment dan pemeriksaan otomatis

GitHub Actions menjalankan tiga workflow dengan tanggung jawab berbeda:

1. **Portfolio Quality Checks** (`.github/workflows/quality.yml`) — berjalan pada pull request ke `main` dan push ke `main`. Memeriksa struktur HTML, aturan CSP, metadata SEO dasar, regression test HTML/CSP, sintaks JavaScript inline, keberadaan aset lokal HTML/CSS, Python validation scripts, metadata Cargo, format Rust, seluruh target unit test, Clippy host/WASM, dan build WebAssembly.
2. **Browser smoke tests** (`.github/workflows/browser-smoke.yml`) — berjalan pada pull request ke `main` dan push ke `main`. Menjalankan smoke test pada Chromium, Firefox, dan WebKit, termasuk pemeriksaan reveal, clipboard, navigasi, dialog, delapan lebar viewport, serta pemeriksaan aksesibilitas otomatis yang tercakup dalam skrip browser.
3. **Deploy Rust Wasm** (`.github/workflows/rust.yml`) — berjalan ketika ada push ke `main`. Memastikan hanya satu artefak WASM yang dipaketkan, memvalidasi magic header WASM, menerbitkan hasil ke GitHub Pages, lalu memeriksa HTML, CSS, JavaScript, dan WASM pada website live.

Status workflow terbaru dapat diperiksa pada tab **Actions** di repositori. Status workflow yang berhasil merupakan bukti bahwa pemeriksaan otomatis yang didefinisikan telah lulus, bukan jaminan bahwa semua kemungkinan bug atau masalah keamanan telah ditemukan.

Rangkuman perubahan batch dan batasan validasi dicatat dalam [Engineering Batch 2027-01](docs/ENGINEERING-BATCH-2027-01.md).

## Hak cipta dan penggunaan

Lihat [COPYRIGHT.md](COPYRIGHT.md) untuk pemberitahuan hak cipta dan [ASSET-LICENSES.md](ASSET-LICENSES.md) untuk inventaris aset serta lisensi pihak ketiga.

Repository portofolio ini menggunakan pendekatan **All Rights Reserved** untuk kode sumber, tulisan, dan elemen desain orisinal yang dibuat khusus untuk portofolio, kecuali jika suatu file menyatakan lain. Tidak ada izin umum untuk menyalin, memodifikasi, mendistribusikan, atau menggunakan materi orisinal tersebut tanpa izin tertulis dari pemegang hak yang bersangkutan, kecuali jika hukum yang berlaku menentukan lain.

Pemberitahuan lengkap tersedia di [`COPYRIGHT.md`](COPYRIGHT.md). Materi pihak ketiga—termasuk library, font, ikon, gambar, dan merek—tetap tunduk pada hak dan lisensi masing-masing pemiliknya. Status hak cipta repository ini tidak mengubah lisensi proyek lain yang ditautkan, termasuk AEGIS Zero.
