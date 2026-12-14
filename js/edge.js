/* =========================================================
   edge.js  |  PEMILIK: Anggota 4  |  Edge Detection (Pertemuan 9-10)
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