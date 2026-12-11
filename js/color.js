/* =========================================================
   color.js  |  PEMILIK: Anggota 3  |  Konversi Warna & Binerisasi (P3) + Operasi Piksel (P5)
   ========================================================= */

// Daftar palet [R,G,B]. Dibaca dropdown (A1) dan panel info (A5).
// Tambah/ubah warna sesuai selera. Referensi: lospec.com/palette-list
const PALETTES = {
  gameboy: [[15, 56, 15], [48, 98, 48], [139, 172, 15], [155, 188, 15]],
  mono:    [[0, 0, 0], [255, 255, 255]],
  nes:     [[0, 0, 0], [255, 255, 255], [188, 188, 188], [124, 124, 124],
            [228, 0, 88], [0, 88, 248], [0, 168, 0], [248, 184, 0]], // TODO: sesuaikan
  sepia:   [[44, 28, 16], [112, 75, 45], [184, 140, 96], [236, 214, 176]] // TODO: sesuaikan
};

// Batasi nilai ke rentang 0-255
function clamp(v) {
  return Math.max(0, Math.min(255, v));
}

/**
 * Grayscale rumus Luminance: Y = 0.299R + 0.587G + 0.114B
 * @param {ImageData} src
 * @returns {ImageData} (R=G=B=Y, A tetap)
 * TODO (A3)
 */
function toGrayscale(src) {
  return src; // STUB
}

/**
 * Brightness & Contrast: hasil = (nilai - 128) * contrast + 128 + brightness, lalu clamp.
 * TODO (A3)
 */
function adjustBrightnessContrast(src, brightness, contrast) {
  return src; // STUB
}

/**
 * Ganti tiap piksel dengan warna palet terdekat (jarak Euclidean kuadrat).
 * @param {ImageData} src
 * @param {number[][]} palette  contoh PALETTES.gameboy
 * TODO (A3)
 */
function quantizePalette(src, palette) {
  return src; // STUB
}

/**
 * Thresholding: nilai abu >= T jadi 255, selain itu 0.
 * TODO (A3)
 */
function threshold(src, T) {
  return src; // STUB
}

// OPSIONAL (A3): ditherBayer4x4(src, palette)
