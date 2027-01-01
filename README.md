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
│   └── workflows/
│       └── rust.yml   # Workflow build WebAssembly dan deploy GitHub Pages
├── src/
│   └── lib.rs         # Library Rust
├── Cargo.toml         # Metadata dan konfigurasi paket Rust
├── index.html         # Website portofolio (HTML, CSS, JavaScript)
├── README.md          # Dokumentasi repositori
└── COPYRIGHT.md      # Pemberitahuan hak cipta dan penggunaan
```

## Batasan modul Rust/WebAssembly

Modul Rust saat ini menyediakan buffer global 256 byte, penyaringan karakter,
checksum bergulir non-kriptografis, dan penimpaan buffer dengan nol. Nama
`quantum_seal_and_sanitize` adalah nama simbol API yang dipertahankan untuk
kompatibilitas; implementasinya **bukan enkripsi**, bukan autentikasi, dan
bukan algoritma post-quantum. Argumen `entropy` hanya menjadi nilai awal
checksum, bukan sumber entropi yang tervalidasi.

Buffer bersifat global dan dibagikan. Pemanggil wajib menserialisasi seluruh
akses dan tidak boleh mengakses indeks di luar 0–255. Fungsi pemrosesan
membatasi panjang input maksimal 256 byte. `purge_memory` melakukan
penimpaan volatile, tetapi tidak menjamin penghapusan seluruh salinan data
dari runtime, snapshot memori, atau perangkat keras.

**Integrasi:** halaman `index.html` saat ini tidak memuat atau memanggil
modul WebAssembly. Workflow membangun artefak WASM sebagai pemeriksaan/build,
bukan bukti bahwa fitur Rust digunakan oleh antarmuka website.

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

## Deployment

Workflow GitHub Actions berada di `.github/workflows/rust.yml`. Workflow tersebut dikonfigurasi untuk membangun artefak WebAssembly, menyiapkan `index.html`, lalu mengirim artefak ke GitHub Pages ketika ada push ke branch `main`.

Keberhasilan deployment bergantung pada konfigurasi GitHub Pages, izin workflow, dan status eksekusi GitHub Actions. Periksa tab **Actions** pada repositori untuk status build/deploy terbaru.

## Hak cipta dan penggunaan

Lihat [COPYRIGHT.md](COPYRIGHT.md) untuk pemberitahuan hak cipta dan [ASSET-LICENSES.md](ASSET-LICENSES.md) untuk inventaris aset serta lisensi pihak ketiga.

Repository portofolio ini menggunakan pendekatan **All Rights Reserved** untuk kode sumber, tulisan, dan elemen desain orisinal yang dibuat khusus untuk portofolio, kecuali jika suatu file menyatakan lain. Tidak ada izin umum untuk menyalin, memodifikasi, mendistribusikan, atau menggunakan materi orisinal tersebut tanpa izin tertulis dari pemegang hak yang bersangkutan, kecuali jika hukum yang berlaku menentukan lain.

Pemberitahuan lengkap tersedia di [`COPYRIGHT.md`](COPYRIGHT.md). Materi pihak ketiga—termasuk library, font, ikon, gambar, dan merek—tetap tunduk pada hak dan lisensi masing-masing pemiliknya. Status hak cipta repository ini tidak mengubah lisensi proyek lain yang ditautkan, termasuk AEGIS Zero.
