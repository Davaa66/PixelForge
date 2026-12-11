/* =========================================================
   edge.js  |  PEMILIK: Anggota 4  |  Edge Detection (Pertemuan 9-10)
   ========================================================= */

const SOBEL_GX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]];
const SOBEL_GY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]];

// Untuk panel info
function getSobelKernels() {
  return { gx: SOBEL_GX, gy: SOBEL_GY };
}

/**
 * Konvolusi 3x3 pada satu piksel (x, y) dari citra abu-abu.
 * @returns {number} hasil penjumlahan kernel * tetangga
 * TODO (A4): tentukan penanganan piksel pinggir (lewati / anggap 0)
 */
function convolveAt(gray, x, y, kernel) {
  return 0; // STUB
}

/**
 * Sobel: magnitudo G = sqrt(gx^2 + gy^2). G > threshold -> 255 (tepi), selain itu 0.
 * @param {ImageData} gray  citra abu-abu (hasil toGrayscale)
 * @param {number} thr
 * @returns {ImageData} mask biner (R=G=B=0 atau 255, A=255), ukuran sama dengan masukan
 * TODO (A4)
 */
function sobelEdge(gray, thr) {
  // STUB: mask kosong (tanpa tepi) supaya aplikasi tetap jalan
  const out = new ImageData(gray.width, gray.height);
  for (let i = 3; i < out.data.length; i += 4) out.data[i] = 255;
  return out;
}

// OPSIONAL (A4): prewittEdge(gray, thr)
