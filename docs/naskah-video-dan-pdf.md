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


---

## 4. Lampiran Referensi Kode `js/edge.js`

```javascript
/* =========================================================
   edge.js  |  PEMILIK: Anggota 4  |  Edge Detection (Pertemuan 9-10)
   Aturan: fungsi menerima ImageData, mengembalikan ImageData BARU.
   Masukan tidak diubah.
   ========================================================= */

const SOBEL_GX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]];
const SOBEL_GY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]];

const PREWITT_GX = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
const PREWITT_GY = [[-1, -1, -1], [0, 0, 0], [1, 1, 1]];

// Untuk panel info
function getSobelKernels() {
  return { gx: SOBEL_GX, gy: SOBEL_GY };
}

// Untuk panel info (operator pembanding)
function getPrewittKernels() {
  return { gx: PREWITT_GX, gy: PREWITT_GY };
}

/**
 * Konvolusi 3x3 pada satu piksel (x, y) dari citra abu-abu.
 * Citra abu-abu: R=G=B, sehingga cukup membaca kanal R.
 *
 * Penanganan piksel pinggir: DILEWATI. Piksel di baris/kolom paling luar
 * tidak punya 8 tetangga lengkap, jadi hasilnya dianggap 0.
 * Cara ini menghindari tepi palsu di pinggir gambar.
 *
 * @param {ImageData} gray
 * @param {number} x
 * @param {number} y
 * @param {number[][]} kernel  kernel 3x3
 * @returns {number} hasil penjumlahan kernel * tetangga
 */
function convolveAt(gray, x, y, kernel) {
  const w = gray.width;
  const h = gray.height;
  if (x < 1 || y < 1 || x > w - 2 || y > h - 2) return 0;

  const d = gray.data;
  let sum = 0;
  for (let ky = -1; ky <= 1; ky++) {
    for (let kx = -1; kx <= 1; kx++) {
      const i = ((y + ky) * w + (x + kx)) * 4;
      sum += d[i] * kernel[ky + 1][kx + 1];
    }
  }
  return sum;
}

/**
 * Pelacak tepi generik: magnitudo G = sqrt(gx^2 + gy^2).
 * G > thr -> 255 (tepi), selain itu 0.
 * @returns {ImageData} mask biner (R=G=B=0 atau 255, A=255)
 */
function gradientEdge(gray, thr, kx, ky) {
  const w = gray.width;
  const h = gray.height;
  const out = new ImageData(w, h);
  const d = out.data;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const gx = convolveAt(gray, x, y, kx);
      const gy = convolveAt(gray, x, y, ky);
      const mag = Math.sqrt(gx * gx + gy * gy);
      const v = mag > thr ? 255 : 0;
      const i = (y * w + x) * 4;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 255;
    }
  }
  return out;
}

/**
 * Sobel: magnitudo G = sqrt(gx^2 + gy^2). G > threshold -> 255 (tepi), selain itu 0.
 * @param {ImageData} gray  citra abu-abu (hasil toGrayscale)
 * @param {number} thr
 * @returns {ImageData} mask biner (R=G=B=0 atau 255, A=255), ukuran sama dengan masukan
 */
function sobelEdge(gray, thr) {
  return gradientEdge(gray, thr, SOBEL_GX, SOBEL_GY);
}

/**
 * OPSIONAL: Prewitt sebagai pembanding Sobel (bobot tengah 1, bukan 2).
 * @param {ImageData} gray
 * @param {number} thr
 * @returns {ImageData} mask biner
 */
function prewittEdge(gray, thr) {
  return gradientEdge(gray, thr, PREWITT_GX, PREWITT_GY);
}
```