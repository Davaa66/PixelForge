# Pengujian & Analisis Hasil — PixelForge: Retro Sprite Workshop

## 1. Identitas Tim Pengembang
| Anggota | Nama | NPM | Bagian |
|---|---|---|---|
| 1 | Farel Jonata | 2557051002 | UI/UX & Integrasi Pipeline (`index.html`, `css/style.css`, `js/main.js`) |
| 2 | Reza Juansyahputra | 2517051052 | Transformasi Geometri (`js/geometry.js`) |
| 3 | Reval Fillah Shahada | 2517051072 | Konversi Warna & Binerisasi (`js/color.js`) |
| 4 | Saffanda Azzahra | 2517051076 | Edge Detection Sobel (`js/edge.js`) |
| 5 | Dava Bagas Maryadi | 2517051085 | Morfologi, Info Panel, Pengujian & Dokumentasi (`js/morphology.js`, `js/info-panel.js`, `docs/`) |

---

## 2. Catatan Bug & Temuan (QA Log)

| No | Modul / File | Deskripsi Bug / Temuan | Penanggung Jawab | Status |
|---|---|---|---|---|
| 1 | `js/edge.js` | Sebelumnya baris `return 0; // STUB` pada `convolveAt()` dan `return out;` pada `sobelEdge()` masih tertinggal sehingga *outline* tidak muncul. | Anggota 4 (Saffanda Azzahra) | Sudah diperbaiki |
| 2 | `js/info-panel.js` | Pada fungsi `matrixToTable(m, 0)` (untuk Kernel Sobel `Gx` dan `Gy`), regex `.replace(/\.?0+$/, '')` ikut menghapus angka `0` bulat menjadi sel kosong pada kolom/baris tengah kernel. | Anggota 5 (Dava Bagas Maryadi) | Ditemukan saat pengujian |
| 3 | `js/color.js` / Pengujian foto gelap | Pada `adjustBrightnessContrast()`, rumus `(v - 128) * contrast + 128 + brightness` jika dipakai bersama `contrast > 1` (`1.4`) pada foto sangat gelap membuat piksel gelap makin mendekati `0`, sehingga kenaikan `brightness (+45)` kurang terlihat. | Anggota 3 (Reval Fillah Shahada) / Catatan Parameter | Catatan analisis (turunkan contrast ke `<= 1.0` atau naikkan brightness lebih tinggi) |
| 4 | `README.md` | Baris placeholder `_(nama)_` / `_(npm)_` lama masih tertinggal di tabel anggota akibat penggabungan edit. | Koordinator / Anggota 1 | Opsional dirapikan |

---

## 3. Tabel Uji Coba Kombinasi Parameter (6 Foto Uji)

| No | Kategori Foto | File Uji | Ukuran Grid | Skala Tampilan | Palet | Brightness / Contrast | Outline Hitam | Threshold Sobel | SE (`seSize`) | Hasil Pengamatan | Catatan / Saran Parameter |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hewan | `rabbit.jpg` | 64×64 px | 8× | `nes` (16 warna) | 0 / 1.1 | Ya | 110 | 3×3 | Siluet kelinci putih, telinga persik, dan bayangan abu-abu terbaca jelas; namun tekstur rumput hijau & area mata/hidung terisi banyak blok hitam pekat. | Gunakan SE `1×1` atau naikkan `Threshold` ke `150–180` agar rumput tidak berubah menjadi blok outline. |
| 2 | Potret wajah | `ahy biru.jpg` | 48×60 px | 8× | `gameboy` (4 warna) | 0 / 1 | Ya | 100 | 3×3 | Bentuk tudung jaket dan baju putih masih terlihat dalam 4 tingkat hijau Game Boy, tetapi detail wajah (mata, hidung, bibir) tertutup warna tergelap oleh outline `3×3`. | Untuk potret di grid `48 px`, pakai SE `1×1` dan naikkan `Threshold` (`140–170`) atau besarkan `gridW` ke `64–80 px`. |
| 3 | Foto objek detail / ramai | `crowded.jpg` | 64×43 px | 8× | `nes` (16 warna) | 0 / 1 | Ya | 180 | 1×1 | Warna langit, gedung, jaket hijau, dan kios merah tetap tampak karena `SE 1×1` & `Threshold 180` menahan penebalan berlebih; namun kerumunan orang tetap melebur karena resolusi grid kecil. | Sesuai keterbatasan metode: foto dengan banyak objek kecil sulit dipisahkan di grid `64 px`. |
| 4 | Pemandangan | `view.jpg` | 80×53 px | 6× | `pico8` (16 warna) | +10 / 1.2 | Ya | 140 | 1×1 | **Hasil paling seimbang**: pantulan matahari di air, gradasi oranye-kuning PICO-8, dan siluet pohon terbaca rapi; hanya sedikit bintik tepi hitam di area rumput berbunga. | Grid `80 px` + `SE 1×1` + `Threshold 140` cocok untuk foto pemandangan. |
| 5 | Logo kontras tinggi | `unila.jpg` | 32×32 px | 10× | `mono` (2 warna) | 0 / 1.3 | Ya | 80 | 3×3 | Bentuk luar perisai masih terlihat, tetapi seluruh isi logo (tulisan, obor, sayap kuning) tertutup blok hitam pekat. | Grid `32×32` terlalu rapat untuk `SE 3×3` + `Threshold 80` (dilasi menyatukan seluruh tepi huruf/simbol), dan palet `mono` memetakan warna biru/kuning cukup gelap ke hitam. Coba `gridW 64 px`, `SE 1×1`, atau matikan outline / pakai `nes`. |
| 6 | Foto gelap / minim cahaya | `dark photo.jpg` | 48×36 px | 8× | `sepia` (4 warna) | +45 / 1.4 | Ya | 75 | 3×3 | Hampir seluruh canvas menjadi coklat tergelap (`#2C1C10`), hanya 3 titik terang lampu jalan yang tersisa. | `Contrast 1.4` mempergelap nilai di bawah `128` sebelum ditambah `Brightness +45`, dan `SE 3×3` menutup tepi kecil. Turunkan `Contrast` ke `0.8–1.0`, naikkan `Brightness` ke `+70..+100`, dan pakai `SE 1×1`. |

---

## 4. Analisis Kelebihan & Keterbatasan Metode

### Kelebihan
1. **Proporsi & ketajaman terjaga**: `downscale` memakai rata-rata blok tertimbang alpha sehingga warna grid tetap akurat, sedangkan `upscale` memakai *nearest neighbor* dan CSS `image-rendering: pixelated` sehingga kotak piksel tampak tegas tanpa buram (terlihat jelas pada `view.jpg` dan `rabbit.jpg`).
2. **Eksekusi sangat cepat (real-time)**: Karena Sobel dan Dilation dijalankan pada citra kecil hasil *downscale* (misal `48×36` sampai `80×53` px), waktu proses hanya berkisar **4–8 ms** (tercatat di status bar: `crowded` 8 ms, `view` 5 ms, `dark photo` 4 ms).
3. **Palet retro ekspresif & panel info transparan**: Palet seperti `pico8` dan `nes` mampu mempertahankan identitas warna foto, sementara panel **Info Teknis** menampilkan grid sprite, matriks skala 3×3, daftar warna palet, kernel Sobel, dan parameter aktif secara langsung.

### Keterbatasan
1. **Sensitif terhadap kombinasi grid kecil + `SE 3×3` + `Threshold` rendah**: Pada `unila.jpg` (`32×32`, `Threshold 80`, `SE 3×3`), `rabbit.jpg`, dan `ahy biru.jpg`, operasi *dilation* `3×3` melebarkan tepi hingga 1 piksel ke segala arah sehingga detail berdekatan (mata, hidung, teks logo, rumput) tertutup blok warna gelap. Solusi: gunakan `SE 1×1` (tanpa penebalan tambahan) atau naikkan `Threshold` (`140–180`) dan perbesar `gridW`.
2. **Foto bertekstur ramai (`crowded.jpg`)**: Banyaknya objek kecil dan perubahan intensitas menghasilkan terlalu banyak tepi pada resolusi grid sprite sehingga siluet individu sulit dibedakan.
3. **Foto sangat gelap dengan `Contrast > 1` (`dark photo.jpg`)**: Karena penyesuaian kontras berpusat di `128` (`(v - 128) * contrast + 128 + brightness`), menaikkan `contrast` ke `1.4` justru menarik piksel gelap semakin turun sebelum ditambah `brightness`, sehingga detail bayangan hilang.
4. **Bug tampilan angka `0` pada tabel Kernel Sobel (`info-panel.js`)**: Angka `0` pada matriks kernel dengan `digits = 0` terhapus oleh regex `.replace(/\.?0+$/, '')` sehingga kolom/baris tengah kernel tampak kosong di panel Info Teknis.