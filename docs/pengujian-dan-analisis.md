# Pengujian & Analisis Hasil — PixelForge: Retro Sprite Workshop

## 1. Identitas Tim Pengembang
| Anggota | Nama | NPM | Bagian |
|---|---|---|---|
| 1 | Farel Jonata | 2557051002 | UI/UX & Integrasi Pipeline (`index.html`, `css/style.css`, `js/main.js`) |
| 2 | Reza Juansyahputra | 2517051052 | Transformasi Geometri (`js/geometry.js`) |
| 3 | Reval Fillah Shahada | 2517051072 | Konversi Warna & Binerisasi (`js/color.js`) |
| 4 | Saffanah Azzahra | 2517051076 | Edge Detection Sobel (`js/edge.js`) |
| 5 | Dava Bagas Maryadi | 2517051085 | Morfologi, Info Panel, Pengujian & Dokumentasi (`js/morphology.js`, `js/info-panel.js`, `docs/`) |

---

## 2. Catatan Bug & Perbaikan (QA Log)

| No | Modul / File | Deskripsi Bug | Penanggung Jawab | Status |
|---|---|---|---|---|
| 1 | `js/edge.js` | Baris `return 0; // STUB` pada `convolveAt()` dan `return out;` pada `sobelEdge()` masih tertinggal di atas implementasi asli, sehingga mask tepi selalu hitam kosong dan *outline* tidak muncul. | Anggota 4 (Saffanda Azzahra) | Menunggu perbaikan |
| 2 | `README.md` | Baris placeholder `_(nama)_` / `_(npm)_` lama masih tertinggal di tabel anggota akibat penggabungan edit. | Koordinator / Anggota 1 | Opsional dirapikan |

---

## 3. Tabel Uji Coba Kombinasi Parameter (5–6 Foto Uji)
> Salin tabel ini ke **Google Spreadsheet**, lalu isi kolom hasil setelah `js/edge.js` selesai diperbaiki dan di-pull.

| No | Kategori Foto | Lebar Grid (`gridW`) | Palet (`paletteSelect`) | Brightness / Contrast | Threshold (`edgeThreshold`) | SE Outline (`seSize`) | Skala (`scale`) | Hasil Pengamatan | Bug / Catatan |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Potret wajah | 48 px | `gameboy` | 0 / 1.0 | 100 | `3×3` | 8× | *(isi setelah tes)* | |
| 2 | Hewan | 64 px | `nes` | 0 / 1.1 | 110 | `3×3` | 8× | *(isi setelah tes)* | |
| 3 | Pemandangan | 80 px | `pico8` | +10 / 1.2 | 140 | `1×1` | 6× | *(isi setelah tes)* | |
| 4 | Logo kontras tinggi | 32 px | `mono` | 0 / 1.3 | 80 | `3×3` | 10× | *(isi setelah tes)* | |
| 5 | Foto gelap / minim cahaya | 48 px | `sepia` | +45 / 1.4 | 75 | `3×3` | 8× | *(isi setelah tes)* | |
| 6 | Foto objek detail / ramai | 64 px | `nes` | 0 / 1.0 | 180 | `1×1` | 8× | *(isi setelah tes)* | |

---

## 4. Analisis Kelebihan & Keterbatasan Metode

### Kelebihan
1. **Proporsi & ketajaman terjaga**: `downscale` memakai rata-rata blok tertimbang alpha sehingga warna grid tidak kasar, sedangkan `upscale` memakai *nearest neighbor* dan CSS `image-rendering: pixelated` sehingga kotak piksel tetap tajam tanpa buram.
2. **Outline menyatu dengan grid sprite**: Deteksi tepi **Sobel** dan **Dilation** diterapkan pada citra hasil *downscale* (bukan citra beresolusi penuh), sehingga komputasi sangat ringan (real-time saat slider digeser) dan ketebalan *outline* mengikuti ukuran piksel sprite.
3. **Fleksibel untuk foto gelap**: Penyesuaian *brightness* & *contrast* dengan *clamping* `0–255` sebelum kuantisasi palet membuat detail warna pada foto gelap tetap terbaca dan tidak semuanya jatuh ke warna paling gelap.
4. **Transparansi parameter**: Panel **Info Teknis** menampilkan ukuran grid, matriks skala `3×3`, palet warna aktif, kernel Sobel `Gx/Gy`, serta nilai *threshold* dan ukuran *Structuring Element* secara langsung.

### Keterbatasan
1. **Foto bertekstur ramai / latar belakang penuh detail**: Perubahan intensitas antar piksel terlalu banyak membuat operator Sobel mendeteksi terlalu banyak tepi. Jika ditambah *dilation* `3×3` atau `5×5`, *outline* dapat menumpuk dan menutupi warna sprite (solusi: naikkan `Threshold tepi` atau turunkan SE ke `1×1`).
2. **Outline terlalu tebal pada grid sangat kecil**: Pada grid kecil (misal `16–32 px`), *Structuring Element* `5×5` akan melebarkan tepi hingga 2 piksel di tiap sisi sehingga bagian dalam objek ikut tertutup warna tergelap palet.
3. **Kuantisasi langsung tanpa dithering di pipeline utama**: Gradien halus (seperti langit atau bayangan wajah) menghasilkan batas warna yang tegas (*banding*), karena fungsi `ditherBayer4x4` di `color.js` belum disambungkan ke opsi kontrol di `main.js`.
