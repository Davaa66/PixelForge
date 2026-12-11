/* =========================================================
   geometry.js  |  PEMILIK: Anggota 2  |  Transformasi Geometri (Pertemuan 7)
   Aturan: fungsi terima ImageData, kembalikan ImageData BARU.
   Jangan ubah ImageData masukan.
   ========================================================= */

// Indeks awal piksel (x, y) pada array RGBA. Dipakai semua anggota.
function pixelIndex(x, y, w) {
  return (y * w + x) * 4;
}

/**
 * Kecilkan gambar jadi grid sprite dengan inverse mapping.
 * @param {ImageData} src  citra asli
 * @param {number} gridW   lebar grid hasil (tinggi dihitung otomatis dari rasio)
 * @returns {ImageData}    citra kecil berukuran gridW x gridH
 * TODO (A2):
 *  1. gridH = Math.max(1, Math.round(gridW * src.height / src.width))
 *  2. sx = src.width / gridW, sy = src.height / gridH
 *  3. loop tiap piksel hasil (xb, yb) -> ambil dari (floor(xb*sx), floor(yb*sy))
 *  4. Versi bagus: rata-rata semua piksel dalam blok sx x sy
 */
function downscale(src, gridW) {
  return src; // STUB: ganti dengan implementasi
}

/**
 * Besarkan gambar dengan nearest neighbor (inverse mapping).
 * @param {ImageData} src
 * @param {number} factor  bilangan bulat >= 1
 * @returns {ImageData}    ukuran (src.width*factor) x (src.height*factor)
 * TODO (A2): tiap piksel hasil ambil dari (floor(xb/factor), floor(yb/factor))
 */
function upscale(src, factor) {
  return src; // STUB: ganti dengan implementasi
}

/**
 * Matriks skala 3x3 untuk panel info.
 * Bentuk: [[sx,0,0],[0,sy,0],[0,0,1]]
 */
function getScaleMatrix(srcW, srcH, gridW, gridH) {
  const sx = srcW / gridW, sy = srcH / gridH;
  return [[sx, 0, 0], [0, sy, 0], [0, 0, 1]];
}

// OPSIONAL (A2): flipHorizontal(src) memakai matriks refleksi
