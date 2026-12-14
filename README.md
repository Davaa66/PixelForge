# PixelForge: Retro Sprite Workshop

Aplikasi web murni (HTML5, CSS, Vanilla JavaScript) yang mengubah foto menjadi sprite pixel art 8-bit.
Semua pemrosesan dilakukan manual pada array piksel (ImageData). Tanpa library citra, tanpa `ctx.filter`, tanpa CSS filter.

## Cara menjalankan
Buka folder di VS Code, klik kanan `index.html`, pilih **Open with Live Server**.

## Pembagian tugas dan file

| Anggota | Tugas | File (hanya edit file milik sendiri) |
|---|---|---|
| 1 | UI/UX dan integrasi pipeline | `index.html`, `css/style.css`, `js/main.js` |
| 2 | Transformasi Geometri (P7) | `js/geometry.js` |
| 3 | Konversi Warna, Binerisasi, Operasi Piksel (P3, P5) | `js/color.js` |
| 4 | Edge Detection Sobel (P9-10) | `js/edge.js` |
| 5 | Morfologi (P11), panel info, pengujian, dokumentasi | `js/morphology.js`, `js/info-panel.js`, `docs/` |

Nama dan NPM anggota: 
| Anggota | Nama | NPM |
|---|---|---|
| 1 | Farel Jonata | 2557051002 |
| 2 | Reza Juansyahputra | 2517051052 |
| 3 | Reval Fillah Shahada | 2517051072 |
| 4 | Saffanah Azzahra | 2517051076 |
| 5 | Dava Bagas Maryadi | 2517051085 |

## Kontrak fungsi (jangan ubah nama/parameter tanpa diskusi)

| Fungsi | File | Masukan | Keluaran |
|---|---|---|---|
| `downscale(src, gridW)` | geometry.js | ImageData, lebar grid | ImageData kecil |
| `upscale(src, factor)` | geometry.js | ImageData, faktor bulat | ImageData besar |
| `getScaleMatrix(...)` | geometry.js | ukuran asli dan grid | matriks 3x3 |
| `toGrayscale(src)` | color.js | ImageData | ImageData abu-abu |
| `adjustBrightnessContrast(src, b, c)` | color.js | ImageData | ImageData |
| `quantizePalette(src, palette)` | color.js | ImageData, array warna | ImageData |
| `threshold(src, T)` | color.js | ImageData | ImageData biner |
| `sobelEdge(gray, thr)` | edge.js | ImageData abu-abu | mask biner (0/255) |
| `getSobelKernels()` | edge.js | - | `{gx, gy}` |
| `dilate(mask, size)` | morphology.js | mask, ukuran SE | mask baru |
| `renderInfoPanel(info)` | info-panel.js | objek info | menulis ke panel |

Aturan: fungsi menerima `ImageData` dan mengembalikan `ImageData` **baru**. Jangan mengubah masukan.
Semua fungsi saat ini masih **STUB** (mengembalikan masukan). Ganti isinya sesuai TODO di tiap file.

## Alur pipeline (ada di `main.js`)
foto asli, downscale (A2), brightness/contrast (A3), kuantisasi palet (A3),
grayscale (A3), Sobel (A4), dilate (A5), tempel outline, upscale (A2), tampil + panel info (A5).

## Aturan Git
1. `git pull` sebelum mulai kerja.
2. Edit hanya file milik sendiri.
3. Commit kecil dan sering, lalu push.
