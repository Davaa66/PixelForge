# Naskah Video Demo OBS, Kerangka PDF, & Checklist ZIP — PixelForge

## 1. Pembagian Naskah Video Demo (OBS)

### Urutan Giliran Bicara
1. **Anggota 1 — Farel Jonata (2557051002)**
   - Pembukaan: perkenalan kelompok, judul proyek *PixelForge: Retro Sprite Workshop*, dan tujuan aplikasi.
   - Demo UI & alur kerja di browser: unggah gambar / tombol *Pakai gambar contoh*, perbandingan Canvas Asli vs Hasil, geser slider real-time, panel Info Teknis, tombol *Reset*, dan *Unduh PNG*.
2. **Anggota 2 — Reza Juansyahputra (2517051052)**
   - Penjelasan `js/geometry.js`: konsep transformasi geometri Pertemuan 7, matriks skala 3×3, *inverse mapping* pada `downscale` (rata-rata blok) dan `upscale` (*nearest neighbor* tanpa buram), serta fitur opsional `flipHorizontal`.
3. **Anggota 3 — Reval Fillah Shahada (2517051072)**
   - Penjelasan `js/color.js`: rumus luminance `grayscale` (`0.299R + 0.587G + 0.114B`), `adjustBrightnessContrast` beserta *clamping* `0–255`, dan `quantizePalette` memakai jarak warna Euclidean kuadrat ke palet retro (Game Boy, NES, Sepia, Monokrom, PICO-8).
4. **Anggota 4 — Saffanda Azzahra (2517051076)**
   - Penjelasan `js/edge.js`: konsep konvolusi 3×3 Pertemuan 9–10, kernel Sobel `Gx` dan `Gy`, perhitungan magnitudo gradien, penanganan piksel pinggir, dan pengaruh slider `Threshold tepi` (bisa tunjukkan mode tampilan *Peta tepi Sobel*).
5. **Anggota 5 — Dava Bagas Maryadi (2517051085) [BAGIAN KAMU]**
   - **Tampilkan mode**: *Peta tepi + dilation* lalu *Sprite akhir*, sambil menggeser slider **Ketebalan outline (SE)** dari `1×1`, `3×3`, ke `5×5`.
   - **Contoh teks yang bisa kamu baca di rekaman:**
     > *"Selanjutnya masuk ke tahap morfologi di file `js/morphology.js`. Setelah peta tepi biner didapatkan dari operator Sobel, kita gunakan operasi **Dilation** untuk menebalkan outline sprite sesuai slider ukuran Structuring Element: `1×1`, `3×3`, atau `5×5`. Prinsipnya, untuk setiap piksel, kita memeriksa tetangganya di dalam kotak Structuring Element; jika ada minimal satu tetangga yang bernilai tepi (`255`), maka piksel pusat ikut menjadi tepi. Selain `dilate`, modul ini juga menyediakan fungsi opsional `erode`, `opening` untuk membersihkan bintik noise, dan `closing` untuk menyambung celah kecil pada garis tepi.*
     >
     > *Semua parameter dari tiap tahap—mulai dari ukuran grid, matriks skala `3×3`, kotak warna dan kode HEX palet aktif, kernel Sobel `Gx/Gy`, nilai threshold, hingga ukuran Structuring Element—ditampilkan secara real-time di panel **Info Teknis** melalui `js/info-panel.js`.*
     >
     > *Dari hasil pengujian kami pada beberapa kategori foto (logo, potret, hewan, pemandangan, dan foto gelap), metode ini bekerja paling optimal pada objek dengan latar kontras tegas dan untuk foto gelap sangat terbantu oleh pengaturan brightness dan contrast sebelum kuantisasi. Keterbatasannya, foto yang terlalu ramai detail menghasilkan terlalu banyak tepi Sobel sehingga outline tampak penuh apabila menggunakan SE besar; hal ini bisa diatasi dengan menaikkan threshold tepi atau memakai SE `1×1`.*
     >
     > *Sekian presentasi proyek UAP Pengolahan Citra Digital kelompok kami, terima kasih."*

---

## 2. Kerangka PDF Ringkasan (Simpan di `docs/`)
Susun di Google Docs / Word lalu export ke PDF dengan urutan halaman:
1. **Judul Proyek**: *PixelForge: Retro Sprite Workshop*
2. **Identitas Kelompok**: Tabel Nama, NPM, dan Pembagian Tugas seluruh 5 anggota.
3. **Link Video YouTube**: Pastikan visibilitas video **Unlisted** atau **Public** (jangan Private), dan judul/deskripsi sesuai ketentuan modul UAP.
4. **Screenshot Aplikasi**:
   - Tampilan awal & hasil konversi (Canvas Asli vs Hasil + Info Teknis)
   - Perbandingan mode *Grayscale*, *Peta tepi Sobel*, *Peta tepi + dilation*, dan *Sprite akhir*
   - Contoh variasi palet (misal Game Boy vs NES)
5. **Ringkasan Pengujian & Analisis**: Tempel ringkasan tabel uji coba 5–6 foto + poin kelebihan & keterbatasan.

---

## 3. Checklist Pengumpulan Akhir
- [ ] Seluruh kode modul (`geometry.js`, `color.js`, `edge.js`, `morphology.js`, `info-panel.js`, `main.js`) bebas STUB dan sudah dites di Live Server.
- [ ] Tabel uji coba 5–6 foto sudah diisi di Google Spreadsheet.
- [ ] Rekaman video OBS selesai, diunggah ke YouTube (**Unlisted** / **Public**), dan link sudah dimasukkan ke PDF.
- [ ] PDF ringkasan sudah disimpan di folder `docs/`.
- [ ] Arsip ZIP dikemas sesuai format: `UAP_PCD2026_[Kelas]_[NamaKelompok].zip`.